package com.refeat.app;

import android.Manifest;
import android.app.Activity;
import android.app.AppOpsManager;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Process;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

/**
 * 「사진 속 위치 읽기」(ACCESS_MEDIA_LOCATION) 상태와 시스템 창의 답 — 안드로이드 10 이상에만 있는 권한이다.
 *
 * 시스템은 「어떤 버튼을 눌렀는지」를 알려주지 않아 실제 권한 값 · shouldShowRequestPermissionRationale(이하 rationale) ·
 * 창이 떠 있던 시간으로 가른다. 가를 수 없는 경우는 「다시 자동으로 묻지 않는」 쪽 답을 준다:
 * - 안드로이드 10: 「거부」와 창 닫음(둘 다 rationale true → true)을 가를 수 없어 denied.
 * - 허용했던 것이 만료된 것과 설정에서 「매번 묻기」로 바꾼 것은 모두 askable (마지막 답으로 웹이 가른다).
 * - blocked 를 적어 둔 뒤 설정에서 「매번 묻기」로 바꾸면 창이 한 번 다시 뜰 때까지 blocked 로 남는다.
 */
final class PhotoLocation {

    static final String PERMISSION = Manifest.permission.ACCESS_MEDIA_LOCATION;

    static final String GRANTED = "granted";
    static final String ASKABLE = "askable";
    static final String BLOCKED = "blocked";
    static final String UNSUPPORTED = "unsupported";

    static final String ALL = "all";
    static final String LIMITED = "limited";
    static final String DENIED = "denied";
    static final String DISMISSED = "dismissed";
    static final String NONE = "none";

    /** 이보다 빨리 돌아온 답은 창이 뜨지 않은 것으로 본다 (사람이 창을 읽고 누를 수 없는 시간) */
    private static final long NO_WINDOW_MS = 500;

    private static final String PREFS = "gl.photopick";
    private static final String LAST_ANSWER = "lastAnswer";
    private static final String BLOCKED_FLAG = "blocked";
    private static final String WINDOW_SEEN = "windowSeen";
    /** 안드로이드 10 ~ 12 에서 창 한 번 없이 거절됨 — 이 앱은 저장소 읽기 권한을 넣지 않아 물을 수 없는 기기 */
    private static final String CANNOT_ASK = "cannotAsk";
    private static final String INSTALLED_AT = "installedAt";

    private PhotoLocation() {}

    static boolean exists() {
        return Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q;
    }

    static boolean granted(Context context) {
        return exists() && has(context, PERMISSION);
    }

    static String state(Activity activity) {
        if (!exists()) return UNSUPPORTED;
        SharedPreferences prefs = prefs(activity);
        if (granted(activity)) {
            prefs.edit().remove(BLOCKED_FLAG).remove(CANNOT_ASK).apply();
            return GRANTED;
        }
        if (prefs.getBoolean(CANNOT_ASK, false)) return UNSUPPORTED;
        if (rationale(activity)) {
            prefs.edit().remove(BLOCKED_FLAG).apply();
            return ASKABLE;
        }
        return prefs.getBoolean(BLOCKED_FLAG, false) ? BLOCKED : ASKABLE;
    }

    /** 마지막으로 뜬 시스템 창의 답 (뜬 적 없으면 none) */
    static String lastAnswer(Context context) {
        return prefs(context).getString(LAST_ANSWER, NONE);
    }

    static boolean rationale(Activity activity) {
        return ActivityCompat.shouldShowRequestPermissionRationale(activity, PERMISSION);
    }

    /**
     * 요청 결과를 답으로 바꾸고 적어 둔다.
     * @param before 요청하기 전의 rationale
     * @param elapsed 요청부터 결과까지 걸린 시간(ms)
     */
    static String record(Activity activity, boolean granted, boolean before, long elapsed) {
        boolean after = rationale(activity);
        boolean shown = elapsed >= NO_WINDOW_MS;
        SharedPreferences prefs = prefs(activity);
        SharedPreferences.Editor edit = prefs.edit();
        String answer;
        if (granted) {
            edit.remove(BLOCKED_FLAG).remove(CANNOT_ASK);
            answer = !shown ? NONE : isLimited(activity) ? LIMITED : ALL;
        } else if (before != after) {
            // false → true 첫 거절 · true → false 두 번째 거절(더 묻지 않음)
            answer = DENIED;
            if (after) edit.remove(BLOCKED_FLAG);
            else edit.putBoolean(BLOCKED_FLAG, true);
        } else if (before) {
            // true → true: 11 이상은 거절이면 false 가 되므로 닫은 것
            answer = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R ? DISMISSED : DENIED;
        } else if (shown) {
            answer = DISMISSED;
        } else {
            // 창 없이 거절 — 사용자의 「거절」이 아니다
            answer = NONE;
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU && !prefs.getBoolean(WINDOW_SEEN, false)) {
                edit.putBoolean(CANNOT_ASK, true);
            } else {
                edit.putBoolean(BLOCKED_FLAG, true);
            }
        }
        if (!NONE.equals(answer)) edit.putString(LAST_ANSWER, answer).putBoolean(WINDOW_SEEN, true);
        edit.apply();
        return answer;
    }

    /**
     * 안드로이드 14 이상의 「제한된 접근」인가. 권한 값은 「모두 허용」과 똑같이 granted 라 앱 작업(app op)으로 가른다 —
     * 제한된 접근의 한 번짜리 허용은 작업이 ignore 로 남는다(안드로이드 17 에뮬레이터 실측 · 문서에 없는 동작이라
     * 다른 버전 · 기기에서 다르면 all 로 온다. 웹은 all · limited 를 같게 다시 묻고, 결과 화면의 안내 한 줄만 달라진다).
     */
    private static boolean isLimited(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.UPSIDE_DOWN_CAKE) return false;
        AppOpsManager ops = context.getSystemService(AppOpsManager.class);
        String op = AppOpsManager.permissionToOp(PERMISSION);
        if (ops == null || op == null) return false;
        return ops.unsafeCheckOpNoThrow(op, Process.myUid(), context.getPackageName()) == AppOpsManager.MODE_IGNORED;
    }

    private static boolean has(Context context, String permission) {
        return ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED;
    }

    /** 백업으로 다른 설치에 옮겨 온 기록(막힘 · 마지막 답)은 버린다 */
    private static SharedPreferences prefs(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        long installedAt;
        try {
            installedAt = context.getPackageManager().getPackageInfo(context.getPackageName(), 0).firstInstallTime;
        } catch (PackageManager.NameNotFoundException e) {
            return prefs;
        }
        if (prefs.getLong(INSTALLED_AT, 0) != installedAt) {
            prefs.edit().clear().putLong(INSTALLED_AT, installedAt).commit();
        }
        return prefs;
    }
}
