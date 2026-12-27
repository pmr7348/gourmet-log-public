package com.refeat.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.refeat.app.notify.RevisitNotifyPlugin;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // 재방문 · 근처 알림 (자체 플러그인) — super.onCreate 전에 등록
        registerPlugin(RevisitNotifyPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
    }
}
