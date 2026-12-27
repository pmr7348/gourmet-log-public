package com.refeat.app.notify;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** 기기를 다시 켠 뒤 · 앱을 업데이트한 뒤에는 지오펜스가 사라지므로 감시를 다시 건다 */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String a = intent.getAction();
        if (!Intent.ACTION_BOOT_COMPLETED.equals(a) && !Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)) return;
        final PendingResult pr = goAsync();
        NotifyEngine.reregister(context, (count, error) -> pr.finish());
    }
}
