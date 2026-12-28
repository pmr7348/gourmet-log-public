package com.refeat.app;

import android.content.ContentResolver;
import android.content.Context;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import android.util.Log;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * 고른 사진을 앱 캐시에 복사해 그 복사본의 주소를 웹에 넘긴다 (fr-09).
 * 사진 선택기의 주소를 그대로 넘기면, 선택기가 처음 켜진 직후처럼 파일 정보(수정 시각 등)가 뒤늦게 바뀌는 때에
 * WebView 가 그 파일을 끝까지 읽지 못한다(NotReadableError · 같은 파일 객체로는 다시 읽어도 같음). 복사본은 바뀌지 않는다.
 * 바이트는 앱이 읽을 수 있는 그대로다(위치 읽기 허용 여부에 따른 지움도 같다). 복사에 실패한 것은 원래 주소를 넘긴다.
 */
final class PickedCopy {

    private static final String TAG = "PhotoPick";
    private static final String DIR = "picked";
    /** 「다시 읽기」가 들고 있을 수 있어 바로 지우지 않고, 다음에 고를 때 하루 지난 것만 지운다 */
    private static final long KEEP_MS = 24L * 60 * 60 * 1000;

    private PickedCopy() {}

    static Uri[] copy(Context context, Uri[] uris) {
        File root = new File(context.getCacheDir(), DIR);
        prune(root);
        File batch = new File(root, String.valueOf(System.currentTimeMillis()));
        Uri[] out = new Uri[uris.length];
        for (int i = 0; i < uris.length; i++) {
            out[i] = copyOne(context, uris[i], new File(batch, String.valueOf(i)));
        }
        return out;
    }

    private static Uri copyOne(Context context, Uri uri, File dir) {
        ContentResolver resolver = context.getContentResolver();
        File file = null;
        try {
            String name = null;
            long modified = 0;
            try (Cursor c = resolver.query(uri, null, null, null, null)) {
                if (c != null && c.moveToFirst()) {
                    name = text(c, OpenableColumns.DISPLAY_NAME);
                    modified = number(c, "last_modified");
                    if (modified <= 0) modified = number(c, "date_taken");
                    if (modified <= 0) modified = number(c, "datetaken");
                    if (modified <= 0) modified = number(c, "date_modified") * 1000;
                }
            }
            if (name == null || name.isEmpty()) name = uri.getLastPathSegment();
            if (name == null || name.isEmpty()) return uri;
            name = name.replace('/', '_');
            if (!dir.isDirectory() && !dir.mkdirs()) return uri;
            file = new File(dir, name);
            try (InputStream in = resolver.openInputStream(uri); OutputStream to = new FileOutputStream(file)) {
                if (in == null) throw new IOException("no stream");
                byte[] buf = new byte[65536];
                for (int n = in.read(buf); n >= 0; n = in.read(buf)) to.write(buf, 0, n);
            }
            if (modified > 0 && !file.setLastModified(modified)) Log.w(TAG, "수정 시각을 옮기지 못함");
            return FileProvider.getUriForFile(context, context.getPackageName() + ".fileprovider", file);
        } catch (IOException | RuntimeException e) {
            Log.w(TAG, "고른 사진을 복사하지 못해 원래 주소를 넘김", e);
            if (file != null) file.delete();
            return uri;
        }
    }

    private static String text(Cursor c, String column) {
        int i = c.getColumnIndex(column);
        return i < 0 || c.isNull(i) ? null : c.getString(i);
    }

    private static long number(Cursor c, String column) {
        int i = c.getColumnIndex(column);
        return i < 0 || c.isNull(i) ? 0 : c.getLong(i);
    }

    private static void prune(File root) {
        File[] batches = root.listFiles();
        if (batches == null) return;
        long before = System.currentTimeMillis() - KEEP_MS;
        for (File batch : batches) {
            if (batch.lastModified() < before) delete(batch);
        }
    }

    private static void delete(File f) {
        File[] children = f.listFiles();
        if (children != null) for (File child : children) delete(child);
        f.delete();
    }
}
