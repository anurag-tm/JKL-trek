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
  return { validPoint, distance, length, bearing, progress, sample, nearby };
});
