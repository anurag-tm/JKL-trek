package com.jktrek.legacy;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.view.MotionEvent;
import android.view.View;
import org.json.JSONArray;
import org.json.JSONObject;

final class TrailMap extends View {
    interface Listener { void destination(double lat, double lng); }
    Listener listener;
    double lat=34.1, lng=76.5, span=3;
    JSONArray peaks=new JSONArray(), line=new JSONArray();
    JSONObject fix, destination;
    boolean selecting;
    private final Paint paint=new Paint(1);
    private float downX, downY, lastX, lastY;
    private boolean moved;
    TrailMap(Context c) { super(c); }
    void zoom(double factor) { span=Math.max(.002, Math.min(60, span*factor)); invalidate(); }
    void center(double a, double b, double s) { lat=a; lng=b; span=s; invalidate(); }
    private double unit() { return span / Math.max(1, getWidth()); }
    private double lonUnit() { return unit() / Math.max(.1, Math.cos(Math.toRadians(lat))); }
    private float x(double v) { return (float)(getWidth()/2.0 + (v-lng)/lonUnit()); }
    private float y(double v) { return (float)(getHeight()/2.0 - (v-lat)/unit()); }
    private void color(int c, float width) { paint.setColor(c); paint.setStrokeWidth(width); paint.setStyle(Paint.Style.FILL); }
    @Override protected void onDraw(Canvas c) {
        c.drawColor(0xff101e2c);
        double grid=Math.pow(10, Math.floor(Math.log10(span/5)));
        if (span/5/grid > 5) grid*=5; else if (span/5/grid > 2) grid*=2;
        color(0xff30475b, 1); paint.setTextSize(11);
        double left=lng-getWidth()/2.0*lonUnit(), right=lng+getWidth()/2.0*lonUnit();
        double bottom=lat-getHeight()/2.0*unit(), top=lat+getHeight()/2.0*unit();
        int count=0;
        for (double a=Math.ceil(bottom/grid)*grid; a<=top && count++<100; a+=grid) {
            c.drawLine(0,y(a),getWidth(),y(a),paint); c.drawText(String.format(java.util.Locale.US,"%.3f",a),3,y(a)-2,paint);
        }
        count=0;
        for (double b=Math.ceil(left/grid)*grid; b<=right && count++<100; b+=grid) {
            c.drawLine(x(b),0,x(b),getHeight(),paint); c.drawText(String.format(java.util.Locale.US,"%.3f",b),x(b)+2,12,paint);
        }
        color(0xff10b981, 4);
        Path path=new Path(); boolean first=true;
        for (int i=0;i<line.length();i++) {
            JSONObject p=line.optJSONObject(i); if (p==null) continue;
            float xx=x(p.optDouble("lng")), yy=y(p.optDouble("lat"));
            if (first) { path.moveTo(xx,yy); first=false; } else path.lineTo(xx,yy);
        }
        paint.setStyle(Paint.Style.STROKE); c.drawPath(path,paint);
        color(0xfff5b942, 1); paint.setTextSize(12);
        for (int i=0;i<peaks.length();i++) {
            JSONObject p=peaks.optJSONObject(i); if (p==null) continue;
            float xx=x(p.optDouble("longitude")), yy=y(p.optDouble("latitude"));
            if (xx<0 || yy<0 || xx>getWidth() || yy>getHeight()) continue;
            c.drawCircle(xx,yy,4,paint);
            if (span<.3) c.drawText(p.optInt("elevation")+" m",xx+6,yy,paint);
        }
        if (destination!=null) {
            color(0xfff59e0b, 1);
            c.drawCircle(x(destination.optDouble("lng")),y(destination.optDouble("lat")),8,paint);
        }
        if (fix!=null) {
            color(Color.WHITE, 1); c.drawCircle(x(fix.optDouble("lng")),y(fix.optDouble("lat")),8,paint);
            color(0xff38bdf8, 1); c.drawCircle(x(fix.optDouble("lng")),y(fix.optDouble("lat")),6,paint);
        }
    }
    @Override public boolean onTouchEvent(MotionEvent e) {
        float xx=e.getX(), yy=e.getY();
        switch (e.getAction()) {
            case MotionEvent.ACTION_DOWN:
                downX=lastX=xx; downY=lastY=yy; moved=false; return true;
            case MotionEvent.ACTION_MOVE:
                if (Math.hypot(xx-downX, yy-downY)>8) moved=true;
                if (moved) {
                    lng-=(xx-lastX)*lonUnit(); lat+=(yy-lastY)*unit();
                    lat=Math.max(-89,Math.min(89,lat)); lng=Math.max(-180,Math.min(180,lng));
                    lastX=xx; lastY=yy; invalidate();
                }
                return true;
            case MotionEvent.ACTION_UP:
                if (!moved && selecting && listener!=null) {
                    listener.destination(lat-(yy-getHeight()/2.0)*unit(), lng+(xx-getWidth()/2.0)*lonUnit());
                }
                return true;
            default: return true;
        }
    }
}
