function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
(function (root, factory) {
  var api = factory();
  if ((typeof module === "undefined" ? "undefined" : _typeof(module)) === 'object' && module.exports) module.exports = api;else root.TrailRoutes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var R = 6371000;
  var rad = Math.PI / 180;
  function validPoint(p) {
    return p && Number.isFinite(p.lat) && Math.abs(p.lat) <= 90 && Number.isFinite(p.lng) && Math.abs(p.lng) <= 180;
  }
  function distance(a, b) {
    var x = Math.pow(Math.sin((b.lat - a.lat) * rad / 2), 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.pow(Math.sin((b.lng - a.lng) * rad / 2), 2);
    return 2 * R * Math.asin(Math.sqrt(Math.min(1, Math.max(0, x))));
  }
  function length(points) {
    var total = 0;
    for (var i = 1; i < points.length; i++) total += distance(points[i - 1], points[i]);
    return total;
  }
  function bearing(a, b) {
    var d = (b.lng - a.lng) * rad;
    var y = Math.sin(d) * Math.cos(b.lat * rad);
    var x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos(d);
    return (Math.atan2(y, x) / rad + 360) % 360;
  }
  function progress(points, fix) {
    var best = null,
      walked = 0;
    var scale = Math.cos(fix.lat * rad);
    var xy = function xy(p) {
      var dl = (p.lng - fix.lng + 540) % 360 - 180;
      return [dl * rad * R * scale, (p.lat - fix.lat) * rad * R];
    };
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1],
        b = points[i],
        seg = distance(a, b);
      var _xy = xy(a),
        _xy2 = _slicedToArray(_xy, 2),
        ax = _xy2[0],
        ay = _xy2[1],
        _xy3 = xy(b),
        _xy4 = _slicedToArray(_xy3, 2),
        bx = _xy4[0],
        by = _xy4[1];
      var dx = bx - ax,
        dy = by - ay,
        denom = dx * dx + dy * dy;
      var t = denom ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / denom)) : 0;
      var away = Math.hypot(ax + t * dx, ay + t * dy);
      if (!best || away < best.offRoute) {
        best = {
          offRoute: away,
          traveled: walked + t * seg,
          nextIndex: i,
          next: b
        };
      }
      walked += seg;
    }
    if (best) best.remaining = Math.max(0, walked - best.traveled);
    return best;
  }
  function sample(points) {
    var max = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 4000;
    if (points.length <= max) return points.slice();
    return Array.from({
      length: max
    }, function (_, i) {
      return points[Math.round(i * (points.length - 1) / (max - 1))];
    });
  }
  function nearby(routes, destination) {
    var radius = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1000;
    return routes.filter(function (r) {
      return r.points.length > 1 && (!destination || distance(r.points[r.points.length - 1], destination) <= radius);
    }).map(function (r) {
      return {
        route: r,
        meters: length(r.points)
      };
    }).sort(function (a, b) {
      return a.meters - b.meters;
    });
  }
  function resample(points, step) {
    var out = [];
    if (!points.length) return out;
    out.push({
      lat: points[0].lat,
      lng: points[0].lng,
      d: 0
    });
    var walked = 0,
      next = step;
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1],
        b = points[i],
        seg = distance(a, b);
      while (seg > 0 && next <= walked + seg) {
        var t = (next - walked) / seg;
        out.push({
          lat: a.lat + (b.lat - a.lat) * t,
          lng: a.lng + (b.lng - a.lng) * t,
          d: next
        });
        next += step;
      }
      walked += seg;
    }
    var last = points[points.length - 1];
    if (walked - out[out.length - 1].d > step / 3) out.push({
      lat: last.lat,
      lng: last.lng,
      d: walked
    });
    return out;
  }
  function turns(points, opts) {
    var o = Object.assign({
      step: 10,
      look: 30,
      minAngle: 35,
      merge: 50
    }, opts || {});
    var s = resample(points, o.step);
    var k = Math.max(1, Math.round(o.look / o.step));
    if (s.length < 2 * k + 1) return [];
    var cands = [];
    for (var i = k; i < s.length - k; i++) {
      var before = bearing(s[i - k], s[i]),
        after = bearing(s[i], s[i + k]);
      var angle = (after - before + 540) % 360 - 180;
      if (Math.abs(angle) >= o.minAngle) cands.push({
        i: i,
        angle: angle
      });
    }
    var out = [];
    var group = [];
    var flush = function flush() {
      if (!group.length) return;
      var best = group.reduce(function (m, c) {
        return Math.abs(c.angle) > Math.abs(m.angle) ? c : m;
      });
      var a = Math.abs(best.angle),
        p = s[best.i];
      out.push({
        at: p.d,
        lat: p.lat,
        lng: p.lng,
        angle: Math.round(best.angle),
        dir: best.angle > 0 ? 'right' : 'left',
        kind: a < 60 ? 'slight' : a < 135 ? 'turn' : 'sharp'
      });
      group = [];
    };
    for (var _i = 0, _cands = cands; _i < _cands.length; _i++) {
      var c = _cands[_i];
      if (group.length && s[c.i].d - s[group[group.length - 1].i].d > o.merge) flush();
      if (group.length && Math.sign(c.angle) !== Math.sign(group[0].angle)) flush();
      group.push(c);
    }
    flush();
    return out.filter(function (t) {
      return t.at >= 20;
    });
  }
  return {
    validPoint: validPoint,
    distance: distance,
    length: length,
    bearing: bearing,
    progress: progress,
    sample: sample,
    nearby: nearby,
    resample: resample,
    turns: turns
  };
});