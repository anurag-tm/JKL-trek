/* Geometry and route helpers shared by the app and the Node tests. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TrailRoutes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const R = 6371000;
  const rad = Math.PI / 180;
  function validPoint(p) {
    return p && Number.isFinite(p.lat) && Math.abs(p.lat) <= 90 &&
      Number.isFinite(p.lng) && Math.abs(p.lng) <= 180;
  }
  function distance(a, b) {
    const x = Math.sin((b.lat - a.lat) * rad / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) *
      Math.sin((b.lng - a.lng) * rad / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(Math.min(1, Math.max(0, x))));
  }
  function length(points) {
    let total = 0;
    for (let i = 1; i < points.length; i++) total += distance(points[i - 1], points[i]);
    return total;
  }
  function bearing(a, b) {
    const d = (b.lng - a.lng) * rad;
    const y = Math.sin(d) * Math.cos(b.lat * rad);
    const x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) -
      Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos(d);
    return (Math.atan2(y, x) / rad + 360) % 360;
  }
  // Project onto each segment in a local tangent plane around the GPS fix.
  function progress(points, fix) {
    let best = null, walked = 0;
    const scale = Math.cos(fix.lat * rad);
    const xy = p => {
      const dl = ((p.lng - fix.lng + 540) % 360) - 180;
      return [dl * rad * R * scale, (p.lat - fix.lat) * rad * R];
    };
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], seg = distance(a, b);
      const [ax, ay] = xy(a), [bx, by] = xy(b);
      const dx = bx - ax, dy = by - ay, denom = dx * dx + dy * dy;
      const t = denom ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / denom)) : 0;
      const away = Math.hypot(ax + t * dx, ay + t * dy);
      if (!best || away < best.offRoute) {
        best = { offRoute: away, traveled: walked + t * seg, nextIndex: i, next: b };
      }
      walked += seg;
    }
    if (best) best.remaining = Math.max(0, walked - best.traveled);
    return best;
  }
  // Keep endpoints when reducing a long track for sharing.
  function sample(points, max = 4000) {
    if (points.length <= max) return points.slice();
    return Array.from({ length: max }, (_, i) => points[Math.round(i * (points.length - 1) / (max - 1))]);
  }
  function nearby(routes, destination, radius = 1000) {
    return routes.filter(r => r.points.length > 1 &&
      (!destination || distance(r.points[r.points.length - 1], destination) <= radius))
      .map(r => ({ route: r, meters: length(r.points) }))
      .sort((a, b) => a.meters - b.meters);
  }
  // Points every `step` metres along the route, with distance from the start in `d`.
  function resample(points, step) {
    const out = [];
    if (!points.length) return out;
    out.push({ lat: points[0].lat, lng: points[0].lng, d: 0 });
    let walked = 0, next = step;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i], seg = distance(a, b);
      while (seg > 0 && next <= walked + seg) {
        const t = (next - walked) / seg;
        out.push({ lat: a.lat + (b.lat - a.lat) * t, lng: a.lng + (b.lng - a.lng) * t, d: next });
        next += step;
      }
      walked += seg;
    }
    const last = points[points.length - 1];
    if (walked - out[out.length - 1].d > step / 3) out.push({ lat: last.lat, lng: last.lng, d: walked });
    return out;
  }
  // Turn cues for voice guidance: where the trail bends, which way and how sharply.
  // angle > 0 is a right turn, < 0 a left turn (degrees).
  function turns(points, opts) {
    const o = Object.assign({ step: 10, look: 30, minAngle: 35, merge: 50 }, opts || {});
    const s = resample(points, o.step);
    const k = Math.max(1, Math.round(o.look / o.step));
    if (s.length < 2 * k + 1) return [];
    const cands = [];
    for (let i = k; i < s.length - k; i++) {
      const before = bearing(s[i - k], s[i]), after = bearing(s[i], s[i + k]);
      const angle = ((after - before + 540) % 360) - 180;
      if (Math.abs(angle) >= o.minAngle) cands.push({ i, angle });
    }
    const out = [];
    let group = [];
    const flush = () => {
      if (!group.length) return;
      const best = group.reduce((m, c) => Math.abs(c.angle) > Math.abs(m.angle) ? c : m);
      const a = Math.abs(best.angle), p = s[best.i];
      out.push({
        at: p.d, lat: p.lat, lng: p.lng, angle: Math.round(best.angle),
        dir: best.angle > 0 ? 'right' : 'left',
        kind: a < 60 ? 'slight' : a < 135 ? 'turn' : 'sharp'
      });
      group = [];
    };
    for (const c of cands) {
      if (group.length && s[c.i].d - s[group[group.length - 1].i].d > o.merge) flush();
      // A bend in the other direction straight after is a separate cue.
      if (group.length && Math.sign(c.angle) !== Math.sign(group[0].angle)) flush();
      group.push(c);
    }
    flush();
    return out.filter(t => t.at >= 20);
  }
  return { validPoint, distance, length, bearing, progress, sample, nearby, resample, turns };
});
