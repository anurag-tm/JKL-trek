package com.jktrek.legacy;

import android.content.Context;
import android.content.SharedPreferences;
import android.location.Location;
import android.util.Xml;
import java.io.InputStream;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;
import org.xmlpull.v1.XmlPullParser;

final class Trails {
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("trails", Context.MODE_PRIVATE); }
    static JSONArray array(String s) {
        try { return new JSONArray(s == null ? "[]" : s); } catch (Exception e) { return new JSONArray(); }
    }
    static JSONObject object(String s) {
        try { return new JSONObject(s == null ? "{}" : s); } catch (Exception e) { return new JSONObject(); }
    }
    static void put(JSONObject o, String key, Object value) {
        try { o.put(key, value); } catch (Exception e) { throw new IllegalArgumentException(e); }
    }
    static boolean valid(double lat, double lng) {
        return !Double.isNaN(lat) && !Double.isNaN(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
    }
    static double distance(double a, double b, double c, double d) {
        double r = Math.PI / 180, x = Math.sin((c-a)*r/2), y = Math.sin((d-b)*r/2);
        double h = x*x + Math.cos(a*r)*Math.cos(c*r)*y*y;
        return 12742000 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
    }
    static double length(JSONArray points) {
        double total = 0;
        for (int i=1; i<points.length(); i++) {
            JSONObject a=points.optJSONObject(i-1), b=points.optJSONObject(i);
            if (a != null && b != null) total += distance(a.optDouble("lat"), a.optDouble("lng"), b.optDouble("lat"), b.optDouble("lng"));
        }
        return total;
    }
    static JSONArray sample(JSONArray points, int max) {
        if (points.length()<=max) return points;
        JSONArray result=new JSONArray();
        for (int i=0; i<max; i++) result.put(points.optJSONObject((int)Math.round(i*(points.length()-1.0)/(max-1))));
        return result;
    }
    static JSONObject point(Location l) {
        JSONObject p = new JSONObject();
        put(p, "lat", l.getLatitude()); put(p, "lng", l.getLongitude());
        put(p, "ele", l.hasAltitude() ? l.getAltitude() : JSONObject.NULL);
        put(p, "time", l.getTime());
        return p;
    }
    static JSONObject route(String name, JSONArray points) {
        JSONObject r = new JSONObject(); put(r, "name", name); put(r, "points", points); return r;
    }
    static String km(double meters) { return String.format(Locale.US, "%.2f km", meters / 1000); }
    static String iso(long time) {
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US);
        f.setTimeZone(TimeZone.getTimeZone("UTC")); return f.format(new Date(time));
    }
    static long parseTime(String text) {
        String[] formats = {"yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", "yyyy-MM-dd'T'HH:mm:ss'Z'"};
        for (String format : formats) try {
            SimpleDateFormat f = new SimpleDateFormat(format, Locale.US);
            f.setTimeZone(TimeZone.getTimeZone("UTC")); return f.parse(text).getTime();
        } catch (Exception ignored) {}
        return 0;
    }
    static JSONArray readGpx(InputStream input) throws Exception {
        XmlPullParser p = Xml.newPullParser(); p.setInput(input, "UTF-8");
        JSONArray points = new JSONArray(); JSONObject current = null;
        int segments = 0, routes = 0, event = p.getEventType();
        while (event != XmlPullParser.END_DOCUMENT) {
            String tag = p.getName();
            if (event == XmlPullParser.START_TAG) {
                if ("trkseg".equals(tag)) segments++;
                if ("rte".equals(tag)) routes++;
                if ("trkpt".equals(tag) || "rtept".equals(tag)) {
                    double lat = Double.parseDouble(p.getAttributeValue(null, "lat"));
                    double lng = Double.parseDouble(p.getAttributeValue(null, "lon"));
                    if (!valid(lat, lng)) throw new IllegalArgumentException("Invalid coordinates");
                    current = new JSONObject(); put(current, "lat", lat); put(current, "lng", lng);
                } else if (current != null && "ele".equals(tag)) {
                    try { put(current, "ele", Double.parseDouble(p.nextText())); } catch (NumberFormatException ignored) {}
                } else if (current != null && "time".equals(tag)) put(current, "time", parseTime(p.nextText()));
            } else if (event == XmlPullParser.END_TAG && current != null &&
                    ("trkpt".equals(tag) || "rtept".equals(tag))) {
                points.put(current); current = null;
            }
            event = p.next();
        }
        if (segments > 1 || routes > 1 || points.length() < 2) throw new IllegalArgumentException("Use one continuous GPX trail");
        return points;
    }
    static String escape(String s) { return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"); }
    static String gpx(String name, JSONArray points) {
        StringBuilder b = new StringBuilder("<?xml version=\"1.0\" encoding=\"UTF-8\"?><gpx version=\"1.1\" creator=\"JKL Trekker\" xmlns=\"http://www.topografix.com/GPX/1/1\"><trk><name>");
        b.append(escape(name)).append("</name><trkseg>");
        for (int i=0; i<points.length(); i++) {
            JSONObject p = points.optJSONObject(i); if (p == null) continue;
            b.append("<trkpt lat=\"").append(p.optDouble("lat")).append("\" lon=\"").append(p.optDouble("lng")).append("\">");
            if (!p.isNull("ele")) b.append("<ele>").append(p.optDouble("ele")).append("</ele>");
            if (p.optLong("time") > 0) b.append("<time>").append(iso(p.optLong("time"))).append("</time>");
            b.append("</trkpt>");
        }
        return b.append("</trkseg></trk></gpx>").toString();
    }
    static String guidance(JSONArray points, double lat, double lng) {
        double nearest = Double.MAX_VALUE, walked = 0, at = 0;
        int next = 1;
        double rad = Math.PI/180, scale = Math.cos(lat*rad);
        for (int i=1; i<points.length(); i++) {
            JSONObject a=points.optJSONObject(i-1), b=points.optJSONObject(i);
            if (a == null || b == null) continue;
            double ax=(a.optDouble("lng")-lng)*rad*6371000*scale, ay=(a.optDouble("lat")-lat)*rad*6371000;
            double bx=(b.optDouble("lng")-lng)*rad*6371000*scale, by=(b.optDouble("lat")-lat)*rad*6371000;
            double dx=bx-ax, dy=by-ay, den=dx*dx+dy*dy;
            double t=den == 0 ? 0 : Math.max(0, Math.min(1, -(ax*dx+ay*dy)/den));
            double away=Math.hypot(ax+t*dx, ay+t*dy);
            double segment=distance(a.optDouble("lat"), a.optDouble("lng"), b.optDouble("lat"), b.optDouble("lng"));
            if (away < nearest) { nearest=away; at=walked+t*segment; next=i; }
            walked += segment;
        }
        JSONObject b=points.optJSONObject(next);
        double heading = 0;
        if (b != null) {
            double d=(b.optDouble("lng")-lng)*rad;
            heading=(Math.atan2(Math.sin(d)*Math.cos(b.optDouble("lat")*rad),
                Math.cos(lat*rad)*Math.sin(b.optDouble("lat")*rad)-Math.sin(lat*rad)*Math.cos(b.optDouble("lat")*rad)*Math.cos(d))/rad+360)%360;
        }
        return (nearest > 50 ? "Off route: " + Math.round(nearest) + " m · " : "On route · ") +
            km(Math.max(0, walked-at)) + " remaining · next " + Math.round(heading) + "°";
    }
}
