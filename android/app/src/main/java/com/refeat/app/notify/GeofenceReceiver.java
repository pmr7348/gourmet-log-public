package com.refeat.app.notify;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;
import com.google.android.gms.location.Geofence;
import com.google.android.gms.location.GeofencingEvent;
import java.util.List;

/** 지오펜스 전환(ENTER · DWELL · EXIT)을 받는다 — 앱이 꺼져 있어도 불린다 */
public class GeofenceReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        GeofencingEvent event = GeofencingEvent.fromIntent(intent);
        if (event == null || event.hasError()) {
            Log.w(NotifyEngine.TAG, "geofence event error " + (event == null ? "null" : event.getErrorCode()));
            return;
        }
        int type = event.getGeofenceTransition();
        List<Geofence> fences = event.getTriggeringGeofences();
        if (fences == null) return;
        final PendingResult pr = goAsync();
        boolean redo = false;
        try {
            for (Geofence g : fences) {
                String id = g.getRequestId();
                if (NotifyEngine.ANCHOR.equals(id)) {
                    if (type == Geofence.GEOFENCE_TRANSITION_EXIT) redo = true;
                    continue;
                }
                if (type == Geofence.GEOFENCE_TRANSITION_ENTER) NotifyEngine.onTransition(context, id, false);
                else if (type == Geofence.GEOFENCE_TRANSITION_DWELL) NotifyEngine.onTransition(context, id, true);
            }
        } catch (RuntimeException e) {
            Log.w(NotifyEngine.TAG, "transition failed", e);
        }
        if (redo) NotifyEngine.reregister(context, (count, error) -> pr.finish());
        else pr.finish();
    }
}
