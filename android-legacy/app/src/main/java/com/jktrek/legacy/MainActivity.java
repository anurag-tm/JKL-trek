package com.jktrek.legacy;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.view.View;
import android.widget.*;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import org.json.JSONArray;
import org.json.JSONObject;

public class MainActivity extends Activity implements TrailMap.Listener {
    private SharedPreferences prefs;
    private LinearLayout root, body;
    private TrailMap map;
    private TextView status;
    private String page="map", pending="";
    private JSONArray peaks=new JSONArray(), remote=new JSONArray();
    private JSONObject destination;
    private final Handler handler=new Handler();
    private final Runnable tick=new Runnable() {
        public void run() { updateMap(); handler.postDelayed(this, 1000); }
    };
    private int dp(int n) { return (int)(n*getResources().getDisplayMetrics().density+.5f); }
    private LinearLayout column() { LinearLayout v=new LinearLayout(this); v.setOrientation(LinearLayout.VERTICAL); return v; }
    private LinearLayout row() { LinearLayout v=new LinearLayout(this); v.setOrientation(LinearLayout.HORIZONTAL); return v; }
    private TextView label(String text) { TextView t=new TextView(this); t.setText(text); t.setPadding(dp(6),dp(5),dp(6),dp(5)); return t; }
    private void button(LinearLayout parent, String text, final Runnable action) {
        Button b=new Button(this); b.setText(text); b.setTextSize(12);
        parent.addView(b, new LinearLayout.LayoutParams(0, -2, 1));
        b.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { action.run(); } });
    }
    private void message(String s) { Toast.makeText(this, s, Toast.LENGTH_LONG).show(); }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state); prefs=Trails.prefs(this);
        try { InputStream in=getAssets().open("peaks.json"); peaks=Trails.array(read(in)); in.close(); } catch (Exception ignored) {}
        root=column(); setContentView(root);
        LinearLayout tabs=row(); root.addView(tabs);
        button(tabs,"Map",new Runnable(){public void run(){show("map");}});
        button(tabs,"Track",new Runnable(){public void run(){show("track");}});
        button(tabs,"Trails",new Runnable(){public void run(){show("trails");}});
        button(tabs,"Settings",new Runnable(){public void run(){show("settings");}});
        body=column(); root.addView(body,new LinearLayout.LayoutParams(-1,0,1));
        show("map");
    }
    @Override protected void onResume() { super.onResume(); handler.post(tick); }
    @Override protected void onPause() { handler.removeCallbacks(tick); super.onPause(); }
    private void show(String name) {
        page=name; body.removeAllViews(); map=null; status=null;
        if ("map".equals(name) || "track".equals(name)) {
            LinearLayout controls=row(); body.addView(controls);
            if ("map".equals(name)) {
                button(controls,"Peaks",new Runnable(){public void run(){choosePeak();}});
                button(controls,"Destination",new Runnable(){public void run(){map.selecting=true; message("Tap the map for a destination");}});
            } else {
                button(controls,"Record",new Runnable(){public void run(){record();}});
                button(controls,"Stop",new Runnable(){public void run(){stopGps();}});
                button(controls,"Save",new Runnable(){public void run(){nameCurrent("save");}});
            }
            LinearLayout zoom=row(); body.addView(zoom);
            button(zoom,"+",new Runnable(){public void run(){map.zoom(.5);}});
            button(zoom,"−",new Runnable(){public void run(){map.zoom(2);}});
            button(zoom,"GPS",new Runnable(){public void run(){centerFix();}});
            if ("track".equals(name)) {
                LinearLayout share=row(); body.addView(share);
                button(share,"Share GPX",new Runnable(){public void run(){nameCurrent("share");}});
                button(share,"Publish",new Runnable(){public void run(){nameCurrent("publish");}});
                button(share,"Clear",new Runnable(){public void run(){clearTrack();}});
            }
            status=label(""); body.addView(status);
            map=new TrailMap(this); map.peaks=peaks; map.listener=this; map.destination=destination;
            body.addView(map,new LinearLayout.LayoutParams(-1,0,1)); updateMap();
        } else if ("trails".equals(name)) showTrails();
        else showSettings();
    }
    private void updateMap() {
        if (map==null) return;
        JSONObject fix=Trails.object(prefs.getString("fix","{}"));
        if (fix.has("lat")) map.fix=fix;
        String mode=prefs.getString("mode","");
        if ("follow".equals(mode)) {
            JSONObject selected=Trails.object(prefs.getString("selected","{}"));
            map.line=selected.optJSONArray("points"); if (map.line==null) map.line=new JSONArray();
            if (map.fix!=null) {
                map.lat=map.fix.optDouble("lat"); map.lng=map.fix.optDouble("lng"); map.span=.04;
                status.setText(Trails.guidance(map.line,map.lat,map.lng));
            } else status.setText("Waiting for GPS");
        } else if ("track".equals(page)) {
            map.line=Trails.array(prefs.getString("current","[]"));
            if ("record".equals(mode) && map.fix!=null) {
                map.lat=map.fix.optDouble("lat"); map.lng=map.fix.optDouble("lng"); map.span=.04;
            }
            status.setText(("record".equals(mode) ? "Recording · " : "")+Trails.km(Trails.length(map.line)));
        } else {
            status.setText(map.selecting ? "Tap a destination" : "Coordinate map · drag to pan");
        }
        map.invalidate();
    }
    private void centerFix() {
        needLocation("center");
    }
    @Override public void destination(double lat,double lng) {
        if (!Trails.valid(lat,lng)) return;
        destination=new JSONObject(); Trails.put(destination,"lat",lat); Trails.put(destination,"lng",lng);
        show("trails");
    }
    private void choosePeak() {
        final String[] names=new String[peaks.length()];
        for (int i=0;i<names.length;i++) names[i]=peaks.optJSONObject(i).optString("name");
        new AlertDialog.Builder(this).setTitle("Choose a peak").setItems(names,
            new android.content.DialogInterface.OnClickListener() {
                public void onClick(android.content.DialogInterface d,int i) {
                    JSONObject p=peaks.optJSONObject(i);
                    destination(p.optDouble("latitude"),p.optDouble("longitude"));
                }
            }).show();
    }
    private void needLocation(String action) {
        if (checkCallingOrSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)==PackageManager.PERMISSION_GRANTED) {
            startGps(action); return;
        }
        pending=action;
        if (Build.VERSION.SDK_INT>=23) {
            try {
                Activity.class.getMethod("requestPermissions",String[].class,Integer.TYPE)
                    .invoke(this,new Object[]{new String[]{Manifest.permission.ACCESS_FINE_LOCATION,
                        Manifest.permission.ACCESS_COARSE_LOCATION},10});
            } catch (Exception e) { message("Location permission required"); }
        } else message("Location permission required");
    }
    public void onRequestPermissionsResult(int request,String[] permissions,int[] results) {
        if (request==10 && results.length>0 && results[0]==PackageManager.PERMISSION_GRANTED) startGps(pending);
        else if (request==10) message("Location permission required");
        else if (request==11 && results.length>0 && results[0]==PackageManager.PERMISSION_GRANTED) sharePending();
    }
    private void startGps(String mode) {
        if ("center".equals(mode)) { locateOnce(); return; }
        if ("record".equals(mode)) {
            stopGps();
            prefs.edit().putString("current","[]").apply();
        }
        prefs.edit().putString("status","Waiting for GPS").apply();
        Intent i=new Intent(this,GpsService.class); i.putExtra("mode",mode); startService(i);
        show("track");
    }
    private void locateOnce() {
        final android.location.LocationManager manager=(android.location.LocationManager)getSystemService(LOCATION_SERVICE);
        try {
            manager.requestSingleUpdate(android.location.LocationManager.GPS_PROVIDER,
                new android.location.LocationListener() {
                    public void onLocationChanged(android.location.Location location) {
                        JSONObject fix=Trails.point(location);
                        prefs.edit().putString("fix",fix.toString()).apply();
                        if (map!=null) map.center(location.getLatitude(),location.getLongitude(),.04);
                    }
                    public void onStatusChanged(String p,int s,Bundle e) {}
                    public void onProviderEnabled(String p) {}
                    public void onProviderDisabled(String p) { message("Turn on GPS location"); }
                },getMainLooper());
            message("Waiting for GPS");
        } catch (Exception e) { message("Turn on GPS and grant location permission"); }
    }
    private void stopGps() {
        stopService(new Intent(this,GpsService.class)); prefs.edit().remove("mode").apply();
        updateMap();
    }
    private void record() {
        if (Trails.array(prefs.getString("current","[]")).length()>0) {
            new AlertDialog.Builder(this).setMessage("Start a new recording and replace the current track?")
                .setNegativeButton("Cancel",null).setPositiveButton("Start",new android.content.DialogInterface.OnClickListener(){
                    public void onClick(android.content.DialogInterface d,int w) { beginRecord(); }
                }).show();
        } else beginRecord();
    }
    private void beginRecord() { needLocation("record"); }
    private void clearTrack() {
        new AlertDialog.Builder(this).setMessage("Clear the current track?").setNegativeButton("Cancel",null)
            .setPositiveButton("Clear",new android.content.DialogInterface.OnClickListener(){
                public void onClick(android.content.DialogInterface d,int w) {
                    stopGps(); prefs.edit().putString("current","[]").apply(); updateMap();
                }
            }).show();
    }
    private void nameCurrent(final String action) {
        if ("record".equals(prefs.getString("mode",""))) { message("Stop recording first"); return; }
        final JSONArray points=Trails.array(prefs.getString("current","[]"));
        if (points.length()<2) { message("Record a trail first"); return; }
        final EditText name=new EditText(this); name.setSingleLine(true); name.setText("My trail");
        new AlertDialog.Builder(this).setTitle("Trail name").setView(name).setNegativeButton("Cancel",null)
            .setPositiveButton("Continue",new android.content.DialogInterface.OnClickListener(){
                public void onClick(android.content.DialogInterface d,int w) {
                    String n=name.getText().toString().trim();
                    if (n.length()==0 || n.length()>80) { message("Use a name of 1 to 80 characters"); return; }
                    JSONObject r=Trails.route(n,"publish".equals(action) ? Trails.sample(points,4000) : points);
                    if ("save".equals(action)) saveRoute(r);
                    else if ("share".equals(action)) share(r);
                    else new AlertDialog.Builder(MainActivity.this).setMessage("Publish this trail, GPS coordinates and timestamps to the community?")
                        .setNegativeButton("Cancel",null).setPositiveButton("Publish",new android.content.DialogInterface.OnClickListener(){
                            public void onClick(android.content.DialogInterface d,int w) { request("POST",r); }
                        }).show();
                }
            }).show();
    }
    private void saveRoute(JSONObject route) {
        JSONArray a=Trails.array(prefs.getString("library","[]")); a.put(route);
        prefs.edit().putString("library",a.toString()).apply(); message("Trail saved");
    }
    private JSONObject pendingShare;
    private void share(JSONObject route) {
        if (Build.VERSION.SDK_INT<19 && checkCallingOrSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE)!=PackageManager.PERMISSION_GRANTED) {
            pendingShare=route; message("External storage permission is required on this Android version"); return;
        }
        pendingShare=route; sharePending();
    }
    private void sharePending() {
        if (pendingShare==null) return;
        try {
            File dir=getExternalFilesDir(null); if (dir==null) throw new IOException("Storage unavailable");
            String name=pendingShare.optString("name","trail").replaceAll("[^a-zA-Z0-9_-]+","_");
            File f=new File(dir,name+".gpx");
            FileOutputStream out=new FileOutputStream(f);
            out.write(Trails.gpx(pendingShare.optString("name"),pendingShare.optJSONArray("points")).getBytes("UTF-8")); out.close();
            Intent send=new Intent(Intent.ACTION_SEND); send.setType("application/gpx+xml");
            send.putExtra(Intent.EXTRA_STREAM,Uri.fromFile(f)); send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(send,"Share trail")); pendingShare=null;
        } catch (Exception e) { message("Could not share trail: "+e.getMessage()); }
    }
    private void importGpx() {
        Intent i=new Intent(Intent.ACTION_GET_CONTENT); i.setType("*/*"); i.addCategory(Intent.CATEGORY_OPENABLE);
        try { startActivityForResult(i,20); } catch (Exception e) { message("No file picker available"); }
    }
    @Override protected void onActivityResult(int request,int result,Intent data) {
        super.onActivityResult(request,result,data);
        if (request==20 && result==RESULT_OK && data!=null && data.getData()!=null) try {
            InputStream in=getContentResolver().openInputStream(data.getData());
            JSONArray points=Trails.readGpx(in); in.close(); saveRoute(Trails.route("Imported trail",points)); show("trails");
        } catch (Exception e) { message("Import failed: "+e.getMessage()); }
    }
    private void showTrails() {
        LinearLayout controls=row(); body.addView(controls);
        button(controls,"Import GPX",new Runnable(){public void run(){importGpx();}});
        button(controls,"Refresh",new Runnable(){public void run(){request("GET",null);}});
        button(controls,"All trails",new Runnable(){public void run(){destination=null; show("trails");}});
        body.addView(label(destination==null ? "Trails, shortest first" : "Trails ending within 1 km, shortest first"));
        ScrollView scroll=new ScrollView(this); body.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
        LinearLayout list=column(); scroll.addView(list);
        ArrayList<JSONObject> all=new ArrayList<JSONObject>();
        JSONArray local=Trails.array(prefs.getString("library","[]"));
        for (int i=0;i<local.length();i++) all.add(local.optJSONObject(i));
        for (int i=0;i<remote.length();i++) all.add(remote.optJSONObject(i));
        Collections.sort(all,new Comparator<JSONObject>() {
            public int compare(JSONObject a,JSONObject b) { return Double.compare(Trails.length(a.optJSONArray("points")),Trails.length(b.optJSONArray("points"))); }
        });
        for (final JSONObject route:all) {
            if (route==null) continue;
            JSONArray pts=route.optJSONArray("points"); if (pts==null || pts.length()<2) continue;
            JSONObject end=pts.optJSONObject(pts.length()-1);
            if (destination!=null && Trails.distance(destination.optDouble("lat"),destination.optDouble("lng"),end.optDouble("lat"),end.optDouble("lng"))>1000) continue;
            list.addView(label(route.optString("name")+" · "+Trails.km(Trails.length(pts))));
            LinearLayout row=row(); list.addView(row);
            button(row,"Follow",new Runnable(){public void run(){
                stopGps(); prefs.edit().putString("selected",route.toString()).apply(); needLocation("follow");
            }});
            button(row,"Share",new Runnable(){public void run(){share(route);}});
            button(row,"Save",new Runnable(){public void run(){saveRoute(route);}});
        }
    }
    private void showSettings() {
        body.addView(label("Trail server address"));
        final EditText url=new EditText(this); url.setSingleLine(true); url.setText(prefs.getString("server","")); body.addView(url);
        LinearLayout row=row(); body.addView(row);
        button(row,"Save server",new Runnable(){public void run(){
            String value=url.getText().toString().trim().replaceAll("/+$","");
            if (value.startsWith("https://") || value.startsWith("http://")) {
                prefs.edit().putString("server",value).apply(); message("Server saved");
            } else message("Enter a full server address");
        }});
    }
    private static String read(InputStream in) throws IOException {
        ByteArrayOutputStream b=new ByteArrayOutputStream(); byte[] buf=new byte[4096]; int n;
        while ((n=in.read(buf))!=-1) b.write(buf,0,n); return b.toString("UTF-8");
    }
    private void request(final String method,final JSONObject data) {
        final String base=prefs.getString("server","");
        if (base.length()==0) { message("Set the trail server in Settings first"); return; }
        new Thread(new Runnable(){public void run(){
            HttpURLConnection conn=null;
            try {
                conn=(HttpURLConnection)new URL(base+"/api/trails").openConnection();
                conn.setConnectTimeout(15000); conn.setReadTimeout(20000); conn.setRequestMethod(method);
                if (data!=null) {
                    conn.setDoOutput(true); conn.setRequestProperty("Content-Type","application/json");
                    OutputStream out=conn.getOutputStream(); out.write(data.toString().getBytes("UTF-8")); out.close();
                }
                int code=conn.getResponseCode(); if (code<200 || code>=300) throw new IOException("Server returned "+code);
                InputStream in=conn.getInputStream(); final String text=read(in); in.close();
                runOnUiThread(new Runnable(){public void run(){
                    if ("GET".equals(method)) { remote=Trails.array(text); show("trails"); }
                    else { message("Trail published"); request("GET",null); }
                }});
            } catch (final Exception e) {
                runOnUiThread(new Runnable(){public void run(){message("Trail request failed: "+e.getMessage());}});
            } finally { if (conn!=null) conn.disconnect(); }
        }}).start();
    }
}
