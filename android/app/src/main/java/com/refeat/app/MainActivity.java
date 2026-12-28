package com.refeat.app;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.refeat.app.notify.RevisitNotifyPlugin;

public class MainActivity extends BridgeActivity {

    private PhotoChromeClient photoChrome;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // 재방문 · 근처 알림 (자체 플러그인) — super.onCreate 전에 등록
        registerPlugin(RevisitNotifyPlugin.class);
        // 사진 속 위치 읽기 (자체 플러그인)
        registerPlugin(PhotoPickPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // 식당을 찾는 사진 고르기에서 사진 속 위치가 지워지지 않게 (PhotoChromeClient)
        if (getBridge() != null) {
            photoChrome = new PhotoChromeClient(getBridge());
            getBridge().getWebView().setWebChromeClient(photoChrome);
        }
    }

    PhotoChromeClient photoChrome() {
        return photoChrome;
    }

    @Override
    public void onDestroy() {
        if (photoChrome != null) photoChrome.cancelPending();
        super.onDestroy();
    }
}
