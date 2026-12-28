package com.refeat.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.SystemClock;
import android.util.Log;
import android.webkit.ValueCallback;
import android.webkit.WebView;
import androidx.activity.result.ActivityResult;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeWebChromeClient;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.Consumer;

/**
 * 사진 고르기 — 기본은 Capacitor 그대로(ACTION_GET_CONTENT · 권한을 묻지 않음)인데, 이 선택기는 사진 속 위치를 0 으로 지워 넘긴다.
 * 웹이 arm() 한 바로 다음 이미지 고르기 한 번만 「사진 속 위치 읽기」(ACCESS_MEDIA_LOCATION)를 묻고, 허용되면
 * ACTION_OPEN_DOCUMENT 로 연다(받은 주소를 그대로 읽어도 위치가 남는다 · 안드로이드 17 에뮬레이터 실측).
 * 거절 · 닫음이면 예전 선택기. 촬영(capture)과 그 밖의 요청은 늘 Capacitor 기본 동작.
 * 고른 이미지는 어느 선택기든 앱 캐시의 복사본으로 넘긴다(PickedCopy — 첫 고르기에서 읽지 못하는 일).
 */
public class PhotoChromeClient extends BridgeWebChromeClient {

    private static final String TAG = "PhotoPick";

    /** arm 이 고르기로 이어지지 않았을 때(웹의 click 이 막힘 등) 다음 고르기에 새지 않게 — 웹의 사용자 동작 유효 시간(5초)과 같게 */
    private static final long ARM_TTL_MS = 5000;

    private final Bridge bridge;
    private final ActivityResultLauncher<String> permissionLauncher;
    private final ActivityResultLauncher<Intent> pickLauncher;

    private final ExecutorService copier = Executors.newSingleThreadExecutor();

    private long armedAt;

    /** 위치 읽기 방식에서 웹이 기다리는 응답 — take() 로만 꺼낸다(정확히 한 번 호출) */
    private ValueCallback<Uri[]> pending;
    private WebView pendingView;
    private FileChooserParams pendingParams;

    /** 시스템 창의 답을 기다리는 중 */
    private boolean requesting;
    private boolean rationaleBefore;
    private long requestedAt;
    private Consumer<String> pendingAnswer;

    private boolean lastReadLocation;
    private String lastPickAnswer = PhotoLocation.NONE;

    public PhotoChromeClient(Bridge bridge) {
        super(bridge);
        this.bridge = bridge;
        // 등록 순서를 바꾸지 말 것 — 액티비티가 다시 만들어질 때 결과가 순서로 이어진다
        permissionLauncher = bridge.registerForActivityResult(new ActivityResultContracts.RequestPermission(), this::onPermission);
        pickLauncher = bridge.registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), this::onPicked);
    }

    /** 바로 다음 이미지 고르기 한 번만 위치 읽기 방식으로 */
    void arm() {
        armedAt = SystemClock.elapsedRealtime();
    }

    boolean lastReadLocation() {
        return lastReadLocation;
    }

    String lastPickAnswer() {
        return lastPickAnswer;
    }

    /** 사진을 고르지 않고 권한만 묻는다. 창을 띄울 일이 없으면 none */
    void requestLocation(Consumer<String> done) {
        if (requesting || !canAsk()) {
            done.accept(PhotoLocation.NONE);
            return;
        }
        pendingAnswer = done;
        launchRequest();
    }

    @Override
    public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback, FileChooserParams params) {
        // 어떤 고르기든 열리면 arm 은 풀린다
        boolean armed = armedAt != 0 && SystemClock.elapsedRealtime() - armedAt <= ARM_TTL_MS;
        armedAt = 0;
        cancelPending();
        if (params.isCaptureEnabled() || !imagesOnly(params.getAcceptTypes())) {
            return super.onShowFileChooser(webView, filePathCallback, params);
        }
        lastReadLocation = false;
        lastPickAnswer = PhotoLocation.NONE;
        ValueCallback<Uri[]> deliver = (uris) -> deliverCopies(filePathCallback, uris);
        if (!armed || !PhotoLocation.exists()) {
            return super.onShowFileChooser(webView, deliver, params);
        }
        boolean granted = PhotoLocation.granted(bridge.getContext());
        if (!granted && (requesting || !canAsk())) {
            return super.onShowFileChooser(webView, deliver, params);
        }
        pending = deliver;
        pendingView = webView;
        pendingParams = params;
        if (granted) {
            openDocument();
        } else {
            launchRequest();
        }
        return true;
    }

    /** 기다리는 요청이 있으면 「고른 것 없음」으로 끝낸다 (새 요청 · 액티비티가 없어질 때) */
    public void cancelPending() {
        ValueCallback<Uri[]> callback = take();
        if (callback != null) callback.onReceiveValue(null);
    }

    /** 복사는 화면 밖 스레드에서 하고 웹에는 화면 스레드에서 답한다 */
    private void deliverCopies(ValueCallback<Uri[]> callback, Uri[] uris) {
        if (uris == null || uris.length == 0) {
            callback.onReceiveValue(uris);
            return;
        }
        copier.execute(() -> {
            Uri[] copies = PickedCopy.copy(bridge.getContext(), uris);
            bridge.getActivity().runOnUiThread(() -> callback.onReceiveValue(copies));
        });
    }

    private boolean canAsk() {
        String state = PhotoLocation.state(bridge.getActivity());
        // blocked 여도 실제로 물어 본다(설정에서 바뀌었을 수 있고, 막혔으면 창 없이 바로 돌아온다)
        return !PhotoLocation.GRANTED.equals(state) && !PhotoLocation.UNSUPPORTED.equals(state);
    }

    private void launchRequest() {
        requesting = true;
        rationaleBefore = PhotoLocation.rationale(bridge.getActivity());
        requestedAt = SystemClock.elapsedRealtime();
        try {
            permissionLauncher.launch(PhotoLocation.PERMISSION);
        } catch (RuntimeException e) {
            Log.w(TAG, "권한 창을 열지 못함", e);
            requesting = false;
            answered(PhotoLocation.NONE);
        }
    }

    private void onPermission(Boolean granted) {
        if (!requesting) {
            // 창이 떠 있는 동안 액티비티가 다시 만들어짐 — 기다리던 웹은 새로 떴고, 창의 답만 적어 둔다
            PhotoLocation.record(bridge.getActivity(), granted, false, Long.MAX_VALUE);
            return;
        }
        requesting = false;
        long elapsed = SystemClock.elapsedRealtime() - requestedAt;
        String answer = PhotoLocation.record(bridge.getActivity(), granted, rationaleBefore, elapsed);
        Log.d(TAG, "answer=" + answer + " granted=" + granted + " elapsed=" + elapsed);
        answered(answer);
    }

    private void answered(String answer) {
        Consumer<String> done = pendingAnswer;
        pendingAnswer = null;
        if (done != null) done.accept(answer);
        if (pending == null) return;
        lastPickAnswer = answer;
        if (PhotoLocation.granted(bridge.getContext())) {
            openDocument();
        } else {
            openDefault();
        }
    }

    private void openDocument() {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType("image/*")
            .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, pendingParams.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
        try {
            pickLauncher.launch(intent);
            lastReadLocation = true;
        } catch (RuntimeException e) {
            Log.w(TAG, "고르기 창을 열지 못함", e);
            openDefault();
        }
    }

    /** 위치 읽기 방식을 그만두고 예전 선택기로 — 응답 책임도 Capacitor 로 넘긴다 */
    private void openDefault() {
        WebView view = pendingView;
        FileChooserParams params = pendingParams;
        ValueCallback<Uri[]> callback = take();
        if (callback != null) super.onShowFileChooser(view, callback, params);
    }

    private void onPicked(ActivityResult result) {
        ValueCallback<Uri[]> callback = take();
        if (callback == null) return;
        Intent data = result.getData();
        Uri[] uris = null;
        if (result.getResultCode() == Activity.RESULT_OK && data != null) {
            if (data.getClipData() != null) {
                uris = new Uri[data.getClipData().getItemCount()];
                for (int i = 0; i < uris.length; i++) uris[i] = data.getClipData().getItemAt(i).getUri();
            } else if (data.getData() != null) {
                uris = new Uri[] { data.getData() };
            }
        }
        callback.onReceiveValue(uris);
    }

    private ValueCallback<Uri[]> take() {
        ValueCallback<Uri[]> callback = pending;
        pending = null;
        pendingView = null;
        pendingParams = null;
        return callback;
    }

    private static boolean imagesOnly(String[] types) {
        if (types == null || types.length == 0) return false;
        for (String type : types) {
            if (!type.startsWith("image/")) return false;
        }
        return true;
    }
}
