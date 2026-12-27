package com.refeat.app.notify;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * 재방문 · 근처 알림 설정과 하루 기록 — 이 기기의 SharedPreferences 에만 둔다 (서버로 보내지 않는다).
 * 앱이 꺼져 있어도 수신기(GeofenceReceiver · BootReceiver)가 읽을 수 있게 네이티브 쪽에 따로 보관한다.
 */
final class NotifyStore {
    private static final String FILE = "refeat_notify";
    private final SharedPreferences sp;

    NotifyStore(Context ctx) {
        sp = ctx.getApplicationContext().getSharedPreferences(FILE, Context.MODE_PRIVATE);
    }

    boolean revisitOn() { return sp.getBoolean("revisit", false); }
    boolean nearbyOn() { return sp.getBoolean("nearby", false); }

    void setFlags(boolean revisit, boolean nearby) {
        sp.edit().putBoolean("revisit", revisit).putBoolean("nearby", nearby).apply();
    }

    JSONArray places() {
        try {
            return new JSONArray(sp.getString("places", "[]"));
        } catch (JSONException e) {
            return new JSONArray();
        }
    }

    void setPlaces(JSONArray arr) { sp.edit().putString("places", arr.toString()).apply(); }

    JSONObject place(String id) {
        JSONArray arr = places();
        for (int i = 0; i < arr.length(); i++) {
            JSONObject o = arr.optJSONObject(i);
            if (o != null && id.equals(o.optString("id"))) return o;
        }
        return null;
    }

    /** 글자 — 채널 이름 · 알림 머리 종류 글. 앱 화면 문구(content.json)를 앱이 켜져 있을 때 받아 둔다 */
    void setLabels(JSONObject labels) { sp.edit().putString("labels", labels.toString()).apply(); }

    String label(String key) {
        try {
            return new JSONObject(sp.getString("labels", "{}")).optString(key, "");
        } catch (JSONException e) {
            return "";
        }
    }

    void setCenter(double lat, double lng) {
        sp.edit().putString("centerLat", Double.toString(lat)).putString("centerLng", Double.toString(lng)).apply();
    }

    double[] center() {
        String a = sp.getString("centerLat", null);
        String b = sp.getString("centerLng", null);
        if (a == null || b == null) return null;
        try {
            return new double[] { Double.parseDouble(a), Double.parseDouble(b) };
        } catch (NumberFormatException e) {
            return null;
        }
    }

    // ── 하루 기록 (식당마다 · 근처 알림 개수) ──
    String sentDay(String placeId) { return sp.getString("sentDay." + placeId, ""); }
    String sentKind(String placeId) { return sp.getString("sentKind." + placeId, ""); }

    void markSent(String placeId, String day, String kind) {
        sp.edit().putString("sentDay." + placeId, day).putString("sentKind." + placeId, kind).apply();
    }

    int nearbyCount(String day) { return day.equals(sp.getString("nearbyDay", "")) ? sp.getInt("nearbyCount", 0) : 0; }

    void addNearbyCount(String day) {
        int n = nearbyCount(day) + 1;
        sp.edit().putString("nearbyDay", day).putInt("nearbyCount", n).apply();
    }

    void clearAll() { sp.edit().clear().apply(); }
}
