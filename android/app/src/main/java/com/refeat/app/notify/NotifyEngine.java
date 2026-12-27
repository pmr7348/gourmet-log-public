package com.refeat.app.notify;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.location.Location;
import android.os.Build;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;
import com.google.android.gms.location.Geofence;
import com.google.android.gms.location.GeofencingClient;
import com.google.android.gms.location.GeofencingRequest;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;
import com.refeat.app.MainActivity;
import com.refeat.app.R;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * 재방문 · 근처 알림 엔진 — Google Play 서비스 GeofencingClient 로 기록한 식당 반경을 지킨다 (유료 라이브러리 없음).
 *  - 반경 안으로 들어오면(ENTER) 근처 알림 · 이어 머물면(DWELL) 재방문 알림. 근처 알림이 아직 떠 있으면 같은 알림을 재방문 모양으로 조용히 바꿔 단다
 *  - 같은 식당 하루 1번 · 근처 알림은 하루 최대 3개(재방문은 상한 밖) · 오후 10시~오전 8시 건너뜀 · 종류별 끄기
 *  - 위치는 이 기기 안에서만 쓴다: 이 파일은 네트워크를 쓰지 않는다 (위치 판정은 기기의 Google Play 서비스가 한다)
 */
public final class NotifyEngine {
    static final String TAG = "RefeatNotify";
    public static final String ACTION_GEOFENCE = "com.refeat.app.GEOFENCE_EVENT";
    public static final String EXTRA_PLACE = "rn_place";
    public static final String EXTRA_VISIT = "rn_visit";
    static final String CH_REVISIT = "revisit";
    static final String CH_NEARBY = "nearby";
    static final String ANCHOR = "__anchor__";
    /** 기기 한도는 앱 하나에 100곳 — 식당 99곳 + 위치가 크게 바뀌면 다시 고르는 기준 1곳 */
    static final int MAX_PLACES = 99;
    static final float RADIUS_M = 150f;
    static final int DWELL_MS = 5 * 60 * 1000;
    static final float ANCHOR_RADIUS_M = 1500f;
    static final int NEARBY_DAILY_LIMIT = 3;

    private NotifyEngine() {}

    // ── 상태 ──
    public static boolean supported(Context ctx) {
        return GoogleApiAvailability.getInstance().isGooglePlayServicesAvailable(ctx) == ConnectionResult.SUCCESS;
    }

    static boolean has(Context ctx, String perm) {
        return ContextCompat.checkSelfPermission(ctx, perm) == PackageManager.PERMISSION_GRANTED;
    }

    public static boolean notificationsAllowed(Context ctx) {
        boolean perm = Build.VERSION.SDK_INT < 33 || has(ctx, Manifest.permission.POST_NOTIFICATIONS);
        return perm && NotificationManagerCompat.from(ctx).areNotificationsEnabled();
    }

    public static boolean fineGranted(Context ctx) { return has(ctx, Manifest.permission.ACCESS_FINE_LOCATION); }
    public static boolean coarseGranted(Context ctx) { return has(ctx, Manifest.permission.ACCESS_COARSE_LOCATION); }

    /** none · while-in-use · always */
    public static String locationLevel(Context ctx) {
        if (!fineGranted(ctx) && !coarseGranted(ctx)) return "none";
        if (Build.VERSION.SDK_INT >= 29 && !has(ctx, Manifest.permission.ACCESS_BACKGROUND_LOCATION)) return "while-in-use";
        return "always";
    }

    public static boolean channelOn(Context ctx, String id) {
        if (Build.VERSION.SDK_INT < 26) return true;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        NotificationChannel ch = nm.getNotificationChannel(id);
        return ch == null || ch.getImportance() != NotificationManager.IMPORTANCE_NONE;
    }

    static boolean canWatch(Context ctx) {
        return fineGranted(ctx) && locationLevel(ctx).equals("always");
    }

    // ── 채널 ──
    public static void ensureChannels(Context ctx, NotifyStore store) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        String rv = store.label("channelRevisit");
        String nb = store.label("channelNearby");
        if (!rv.isEmpty()) nm.createNotificationChannel(new NotificationChannel(CH_REVISIT, rv, NotificationManager.IMPORTANCE_DEFAULT));
        if (!nb.isEmpty()) nm.createNotificationChannel(new NotificationChannel(CH_NEARBY, nb, NotificationManager.IMPORTANCE_DEFAULT));
    }

    // ── 지오펜스 ──
    static PendingIntent geofenceIntent(Context ctx) {
        Intent i = new Intent(ctx, GeofenceReceiver.class).setAction(ACTION_GEOFENCE);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
        return PendingIntent.getBroadcast(ctx, 0, i, flags);
    }

    public interface Done {
        /** count = 등록한 식당 수 · error = null 이면 성공 */
        void finish(int count, String error);
    }

    /** 감시를 모두 걷는다 */
    public static void unregisterAll(Context ctx, Done done) {
        try {
            LocationServices.getGeofencingClient(ctx).removeGeofences(geofenceIntent(ctx)).addOnCompleteListener(task -> {
                if (done != null) done.finish(0, task.isSuccessful() ? null : "remove-failed");
            });
        } catch (RuntimeException e) {
            if (done != null) done.finish(0, "remove-failed");
        }
    }

    /**
     * 감시를 다시 건다 — 지금 위치에서 가까운 99곳을 고르고 기준 1곳을 더한다.
     * 켜 둔 종류가 없거나 권한이 모자라면 걷기만 한다 (권한 모자람은 오류가 아니다 — 설정 화면이 알린다)
     */
    @SuppressLint("MissingPermission")
    public static void reregister(Context ctx, Done done) {
        final Context app = ctx.getApplicationContext();
        final NotifyStore store = new NotifyStore(app);
        ensureChannels(app, store);
        if (!supported(app)) {
            if (done != null) done.finish(0, "unsupported");
            return;
        }
        if ((!store.revisitOn() && !store.nearbyOn()) || !canWatch(app) || store.places().length() == 0) {
            unregisterAll(app, (c, e) -> {
                if (done != null) done.finish(0, null);
            });
            return;
        }
        final com.google.android.gms.location.FusedLocationProviderClient fused = LocationServices.getFusedLocationProviderClient(app);
        try {
            fused.getCurrentLocation(Priority.PRIORITY_BALANCED_POWER_ACCURACY, null).addOnCompleteListener(t1 -> {
                Location loc = t1.isSuccessful() ? t1.getResult() : null;
                if (loc != null) {
                    place(app, store, loc.getLatitude(), loc.getLongitude(), done);
                    return;
                }
                fused.getLastLocation().addOnCompleteListener(t2 -> {
                    Location last = t2.isSuccessful() ? t2.getResult() : null;
                    if (last != null) {
                        place(app, store, last.getLatitude(), last.getLongitude(), done);
                        return;
                    }
                    double[] c = store.center();
                    if (c != null) place(app, store, c[0], c[1], done);
                    else if (done != null) done.finish(0, "no-location");
                });
            });
        } catch (SecurityException e) {
            if (done != null) done.finish(0, null);
        }
    }

    private static double meters(double lat1, double lng1, double lat2, double lng2) {
        float[] out = new float[1];
        Location.distanceBetween(lat1, lng1, lat2, lng2, out);
        return out[0];
    }

    @SuppressLint("MissingPermission")
    private static void place(Context app, NotifyStore store, double lat, double lng, Done done) {
        store.setCenter(lat, lng);
        JSONArray all = store.places();
        List<JSONObject> list = new ArrayList<>();
        for (int i = 0; i < all.length(); i++) {
            JSONObject o = all.optJSONObject(i);
            if (o != null) list.add(o);
        }
        final double clat = lat, clng = lng;
        Collections.sort(list, (a, b) -> Double.compare(meters(clat, clng, a.optDouble("lat"), a.optDouble("lng")), meters(clat, clng, b.optDouble("lat"), b.optDouble("lng"))));
        if (list.size() > MAX_PLACES) list = list.subList(0, MAX_PLACES);

        List<Geofence> fences = new ArrayList<>();
        for (JSONObject o : list) {
            fences.add(new Geofence.Builder()
                .setRequestId(o.optString("id"))
                .setCircularRegion(o.optDouble("lat"), o.optDouble("lng"), RADIUS_M)
                .setExpirationDuration(Geofence.NEVER_EXPIRE)
                .setTransitionTypes(Geofence.GEOFENCE_TRANSITION_ENTER | Geofence.GEOFENCE_TRANSITION_DWELL)
                .setLoiteringDelay(DWELL_MS)
                .build());
        }
        // 기준 1곳 — 이 반경을 벗어나면(크게 이동) 가까운 식당을 다시 고른다
        fences.add(new Geofence.Builder()
            .setRequestId(ANCHOR)
            .setCircularRegion(lat, lng, ANCHOR_RADIUS_M)
            .setExpirationDuration(Geofence.NEVER_EXPIRE)
            .setTransitionTypes(Geofence.GEOFENCE_TRANSITION_EXIT)
            .build());
        final int count = list.size();
        final GeofencingClient client = LocationServices.getGeofencingClient(app);
        final GeofencingRequest request = new GeofencingRequest.Builder().setInitialTrigger(GeofencingRequest.INITIAL_TRIGGER_ENTER).addGeofences(fences).build();
        client.removeGeofences(geofenceIntent(app)).addOnCompleteListener(r -> {
            try {
                client.addGeofences(request, geofenceIntent(app)).addOnCompleteListener(task -> {
                    if (task.isSuccessful()) {
                        if (done != null) done.finish(count, null);
                    } else {
                        Log.w(TAG, "addGeofences failed", task.getException());
                        if (done != null) done.finish(0, "register-failed");
                    }
                });
            } catch (SecurityException e) {
                if (done != null) done.finish(0, null);
            }
        });
    }

    // ── 전환 처리 ──
    static String today() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    static int notificationId(String placeId) { return 0x4000 | (placeId.hashCode() & 0x3fff); }

    private static boolean isShowing(Context ctx, int id) {
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        for (android.service.notification.StatusBarNotification n : nm.getActiveNotifications()) if (n.getId() == id) return true;
        return false;
    }

    /** ENTER = 근처 알림 · DWELL = 재방문 알림 (근처 알림이 떠 있으면 같은 알림을 재방문으로 바꿔 달기) */
    static void onTransition(Context ctx, String placeId, boolean dwell) {
        NotifyStore store = new NotifyStore(ctx);
        if (!notificationsAllowed(ctx)) return;
        JSONObject p = store.place(placeId);
        if (p == null) return;
        ensureChannels(ctx, store);
        String day = today();
        String sentDay = store.sentDay(placeId);
        String sentKind = store.sentKind(placeId);
        int id = notificationId(placeId);

        if (!dwell) {
            if (!store.nearbyOn() || !channelOn(ctx, CH_NEARBY)) return;
            if (day.equals(sentDay)) return; // 같은 식당 하루 1번 (재방문 · 근처 합쳐)
            if (store.nearbyCount(day) >= NEARBY_DAILY_LIMIT) return;
            post(ctx, store, p, "nearby", false);
            store.markSent(placeId, day, "nearby");
            store.addNearbyCount(day);
            return;
        }
        if (!store.revisitOn() || !channelOn(ctx, CH_REVISIT)) return; // 끈 종류의 내용이 근처 알림을 타고 가지 않는다
        if (!day.equals(sentDay)) {
            post(ctx, store, p, "revisit", false); // 재방문만 켠 사람 · 근처가 막힌 날 — 처음 보내는 재방문 (근처 개수와 무관)
            store.markSent(placeId, day, "revisit");
            return;
        }
        if ("nearby".equals(sentKind) && isShowing(ctx, id)) {
            post(ctx, store, p, "revisit", true); // 같은 알림 자리를 재방문 모양으로 — 횟수는 늘지 않는다
            store.markSent(placeId, day, "revisit");
        }
        // 이미 열었거나 밀어 지웠으면 다시 띄우지 않는다
    }

    private static void post(Context ctx, NotifyStore store, JSONObject p, String kind, boolean update) {
        String placeId = p.optString("id");
        int id = notificationId(placeId);
        boolean revisit = "revisit".equals(kind) || update;
        String text = p.optString(revisit ? "revisitText" : "nearbyText");
        String sub = store.label(revisit ? "kindRevisit" : "kindNearby");
        Intent open = new Intent(ctx, MainActivity.class)
            .setAction(Intent.ACTION_MAIN)
            .addCategory(Intent.CATEGORY_LAUNCHER)
            .setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP)
            .putExtra(EXTRA_PLACE, placeId)
            .putExtra(EXTRA_VISIT, p.optString("visitId"));
        PendingIntent pi = PendingIntent.getActivity(ctx, id, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        // 갱신해도 채널은 처음 나간 근처 채널 그대로다 (종류는 알림 안 보조 글이 밝힌다)
        String channel = update ? CH_NEARBY : (revisit ? CH_REVISIT : CH_NEARBY);
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, channel)
            .setSmallIcon(R.drawable.ic_stat_bowl)
            .setColor(0xFFB93901)
            .setContentTitle(p.optString("name"))
            .setContentText(text)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
            .setSubText(sub.isEmpty() ? null : sub)
            .setCategory(NotificationCompat.CATEGORY_RECOMMENDATION)
            .setAutoCancel(true)
            .setOnlyAlertOnce(update)
            .setContentIntent(pi);
        try {
            NotificationManagerCompat.from(ctx).notify(id, b.build());
        } catch (SecurityException e) {
            Log.w(TAG, "notify denied", e);
        }
    }
}
