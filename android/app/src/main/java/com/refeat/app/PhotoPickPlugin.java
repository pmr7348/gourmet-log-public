package com.refeat.app;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** 「사진 속 위치 읽기」를 웹에서 다루는 문 — 실제 동작은 PhotoChromeClient · PhotoLocation (웹 쪽은 src/lib/photo-pick.ts) */
@CapacitorPlugin(name = "PhotoPick")
public class PhotoPickPlugin extends Plugin {

    private PhotoChromeClient chrome() {
        return getActivity() instanceof MainActivity ? ((MainActivity) getActivity()).photoChrome() : null;
    }

    @PluginMethod
    public void getState(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            JSObject o = new JSObject();
            o.put("state", PhotoLocation.state(getActivity()));
            o.put("lastAnswer", PhotoLocation.lastAnswer(getContext()));
            call.resolve(o);
        });
    }

    @PluginMethod
    public void arm(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (chrome() != null) chrome().arm();
            call.resolve();
        });
    }

    @PluginMethod
    public void getLastPick(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            PhotoChromeClient chrome = chrome();
            JSObject o = new JSObject();
            o.put("readLocation", chrome != null && chrome.lastReadLocation());
            o.put("answer", chrome != null ? chrome.lastPickAnswer() : PhotoLocation.NONE);
            call.resolve(o);
        });
    }

    @PluginMethod
    public void requestLocation(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (chrome() == null) {
                resolveAnswer(call, PhotoLocation.NONE);
                return;
            }
            chrome().requestLocation((answer) -> resolveAnswer(call, answer));
        });
    }

    private static void resolveAnswer(PluginCall call, String answer) {
        JSObject o = new JSObject();
        o.put("answer", answer);
        call.resolve(o);
    }

    @PluginMethod
    public void openSettings(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getContext().getPackageName()));
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }
}
