package com.jktrek.legacy;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.SharedPreferences;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Bundle;
import android.os.IBinder;
import org.json.JSONArray;
import org.json.JSONObject;

public class GpsService extends Service implements LocationListener {
    private LocationManager manager;
    private String mode;
    private Location previous;

    @Override public IBinder onBind(Intent intent) { return null; }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        SharedPreferences p = Trails.prefs(this);
        mode = intent == null ? p.getString("mode", "") : intent.getStringExtra("mode");
        if (mode == null || mode.length() == 0) { stopSelf(); return START_NOT_STICKY; }
        p.edit().putString("mode", mode).apply();
        Intent open = new Intent(this, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pending = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_UPDATE_CURRENT);
        Notification notification = new Notification.Builder(this)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setContentTitle("JKL Trekker")
            .setContentText("record".equals(mode) ? "Recording GPS trail" : "Following GPS trail")
            .setContentIntent(pending).setOngoing(true).getNotification();
        startForeground(42, notification);
        manager = (LocationManager)getSystemService(LOCATION_SERVICE);
        try {
            manager.removeUpdates(this);
            if (!manager.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                fail("Turn on GPS location"); return START_NOT_STICKY;
            }
            manager.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000, 5, this);
        } catch (Exception e) { fail("Location permission is required"); return START_NOT_STICKY; }
        return START_STICKY;
    }

    private void fail(String message) {
        Trails.prefs(this).edit().putString("status", message).remove("mode").apply();
        stopSelf();
    }

    @Override public void onLocationChanged(Location location) {
        if (location.hasAccuracy() && location.getAccuracy() > 50) return;
        SharedPreferences p = Trails.prefs(this);
        JSONObject fix = Trails.point(location);
        SharedPreferences.Editor edit = p.edit().putString("fix", fix.toString()).putString("status", "GPS active");
        if ("record".equals(mode) && (previous == null || previous.distanceTo(location) >= 5)) {
            JSONArray points = Trails.array(p.getString("current", "[]"));
            points.put(fix);
            edit.putString("current", points.toString());
            previous = new Location(location);
        }
        edit.apply();
    }
    @Override public void onStatusChanged(String provider, int status, Bundle extras) {}
    @Override public void onProviderEnabled(String provider) {}
    @Override public void onProviderDisabled(String provider) { fail("GPS was turned off"); }
    @Override public void onDestroy() {
        if (manager != null) try { manager.removeUpdates(this); } catch (Exception ignored) {}
        stopForeground(true);
        Trails.prefs(this).edit().remove("mode").apply();
        super.onDestroy();
    }
}
