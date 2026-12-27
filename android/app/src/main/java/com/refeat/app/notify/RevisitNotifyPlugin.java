package com.refeat.app.notify;

import android.Manifest;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * 재방문 · 근처 알림 Capacitor 플러그인 (자체 제작 · Google Play 서비스 GeofencingClient).
 * 앱 화면(JS)은 알림 문구와 식당 목록을 넘기고, 위치 감시 · 알림은 네이티브가 맡는다. 위치는 JS 로도 서버로도 나가지 않는다.
 */
@CapacitorPlugin(
    name = "RevisitNotify",
    permissions = {
        @Permission(strings = { Manifest.permission.POST_NOTIFICATIONS }, alias = "notifications"),
        @Permission(strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION }, alias = "location"),
        @Permission(strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION, Manifest.permission.ACCESS_BACKGROUND_LOCATION }, alias = "locationAlways")
    }
)
public class RevisitNotifyPlugin extends Plugin {

    @Override
    public void load() {
        NotifyStore store = new NotifyStore(getContext());
        NotifyEngine.ensureChannels(getContext(), store);
        if (getActivity() != null) emitOpen(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        emitOpen(intent);
    }

    /** 알림을 눌러 열렸으면 JS 에 알린다 (앱이 막 켜지는 중이면 JS 가 듣기 시작할 때까지 보관) */
    private void emitOpen(Intent intent) {
        if (intent == null) return;
        String place = intent.getStringExtra(NotifyEngine.EXTRA_PLACE);
        if (place == null) return;
        JSObject o = new JSObject();
        o.put("placeId", place);
        o.put("visitId", intent.getStringExtra(NotifyEngine.EXTRA_VISIT));
        intent.removeExtra(NotifyEngine.EXTRA_PLACE);
        intent.removeExtra(NotifyEngine.EXTRA_VISIT);
        notifyListeners("notificationOpen", o, true);
    }

    private JSObject status() {
        JSObject o = new JSObject();
        o.put("supported", NotifyEngine.supported(getContext()));
        o.put("notification", NotifyEngine.notificationsAllowed(getContext()));
        o.put("location", NotifyEngine.locationLevel(getContext()));
        o.put("precise", NotifyEngine.fineGranted(getContext()));
        o.put("channelRevisit", NotifyEngine.channelOn(getContext(), NotifyEngine.CH_REVISIT));
        o.put("channelNearby", NotifyEngine.channelOn(getContext(), NotifyEngine.CH_NEARBY));
        return o;
    }

    @PluginMethod
    public void getStatus(PluginCall call) {
        call.resolve(status());
    }

    /** 글자(채널 이름 · 알림 머리 종류 글)를 받아 두고 채널을 만든다 */
    @PluginMethod
    public void configure(PluginCall call) {
        NotifyStore store = new NotifyStore(getContext());
        JSObject labels = call.getObject("labels");
        if (labels != null) store.setLabels(labels);
        NotifyEngine.ensureChannels(getContext(), store);
        call.resolve(status());
    }

    /** step: notifications | location — 시스템 권한 창. 사전 고지에 동의한 뒤에만 JS 가 부른다 */
    @PluginMethod
    public void requestStep(PluginCall call) {
        String step = call.getString("step", "");
        if ("notifications".equals(step)) {
            if (Build.VERSION.SDK_INT < 33 || NotifyEngine.has(getContext(), Manifest.permission.POST_NOTIFICATIONS)) {
                call.resolve(status());
                return;
            }
            requestPermissionForAlias("notifications", call, "stepDone");
        } else if ("location".equals(step)) {
            if (NotifyEngine.fineGranted(getContext())) {
                call.resolve(status());
                return;
            }
            // 안드로이드 10 은 한 창에서 「항상 허용」까지 고를 수 있다 · 11 이상은 「사용 중에만」까지만 앱 안 창이 뜬다
            requestPermissionForAlias(Build.VERSION.SDK_INT == 29 ? "locationAlways" : "location", call, "stepDone");
        } else {
            call.reject("unknown step");
        }
    }

    @PermissionCallback
    private void stepDone(PluginCall call) {
        call.resolve(status());
    }

    @PluginMethod
    public void openAppSettings(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }

    /**
     * 켠 종류 · 식당 목록을 저장하고 감시를 다시 건다.
     * places: [{id, name, lat, lng, visitId, nearbyText, revisitText}]
     */
    @PluginMethod
    public void sync(PluginCall call) {
        NotifyStore store = new NotifyStore(getContext());
        store.setFlags(Boolean.TRUE.equals(call.getBoolean("revisit", false)), Boolean.TRUE.equals(call.getBoolean("nearby", false)));
        JSObject labels = call.getObject("labels");
        if (labels != null) store.setLabels(labels);
        JSArray arr = call.getArray("places");
        JSONArray places = new JSONArray();
        if (arr != null) {
            try {
                for (int i = 0; i < arr.length(); i++) {
                    JSONObject o = arr.getJSONObject(i);
                    if (o.has("id") && o.has("lat") && o.has("lng")) places.put(o);
                }
            } catch (JSONException e) {
                call.reject("bad places");
                return;
            }
        }
        store.setPlaces(places);
        NotifyEngine.reregister(getContext(), (count, error) -> {
            if (error != null && !"no-location".equals(error)) {
                call.reject(error);
                return;
            }
            JSObject r = status();
            r.put("registered", count);
            call.resolve(r);
        });
    }
}
