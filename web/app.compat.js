function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _regenerator() { var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
window.TrailUI = {
  setupTrails: function setupTrails() {
    var _this = this;
    this.routes = [];
    this.communityRoutes = [];
    this.destination = null;
    this.followWatch = null;
    this.followNative = false;
    this.followSession = 0;
    this.followRoute = null;
    this.routeLine = L.polyline([], {
      color: '#38bdf8',
      weight: 5
    }).addTo(this.mapTrail);
    this.followMarker = L.circleMarker([0, 0], {
      radius: 8,
      color: '#fff',
      weight: 2,
      fillColor: '#38bdf8',
      fillOpacity: 1
    });
    try {
      var saved = JSON.parse(localStorage.getItem('jkl_routes_v1') || '[]');
      if (Array.isArray(saved)) this.routes = saved.filter(function (r) {
        return r && typeof r.id === 'string' && typeof r.name === 'string' && Array.isArray(r.points) && r.points.length > 1 && r.points.every(TrailRoutes.validPoint);
      });
    } catch (e) {
      this.toast('Could not read saved trails', 'danger');
    }
    $('save-route-btn').onclick = function () {
      return _this.saveCurrentRoute();
    };
    $('share-track-btn').onclick = function () {
      return _this.shareCurrentRoute();
    };
    $('import-route-btn').onclick = function () {
      return $('gpx-input').click();
    };
    $('gpx-input').onchange = function () {
      var _ref = _asyncToGenerator(_regenerator().m(function _callee(e) {
        var file;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              file = e.target.files[0];
              e.target.value = '';
              if (!file) {
                _context.n = 1;
                break;
              }
              _context.n = 1;
              return _this.importRoute(file);
            case 1:
              return _context.a(2);
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }();
    $('choose-destination-btn').onclick = function () {
      _this.choosingDestination = true;
      _this.switchTab('map');
      _this.toast('Tap the map to choose a destination');
    };
    $('clear-destination-btn').onclick = function () {
      _this.destination = null;
      _this.choosingDestination = false;
      _this.renderRoutes();
    };
    $('refresh-routes-btn').onclick = function () {
      return _this.loadCommunityRoutes(true);
    };
    $('publish-track-btn').onclick = function () {
      return _this.publishCurrentRoute();
    };
    $('stop-follow-btn').onclick = function () {
      return _this.stopFollowing();
    };
    $('server-url').value = localStorage.getItem('jkl_server_url') || '';
    $('save-server-btn').onclick = function () {
      var value = $('server-url').value.trim().replace(/\/+$/, '');
      try {
        var url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
        localStorage.setItem('jkl_server_url', value);
        _this.toast('Trail server saved');
      } catch (e) {
        _this.toast('Enter a full server URL', 'danger');
      }
    };
    this.map.on('click', function (e) {
      if (!_this.choosingDestination) return;
      _this.setDestination(e.latlng.lat, e.latlng.lng);
    });
    this.renderRoutes();
  },
  setDestination: function setDestination(lat, lng) {
    this.destination = {
      lat: lat,
      lng: lng
    };
    this.choosingDestination = false;
    this.switchTab('community');
    this.renderRoutes();
  },
  persistRoutes: function persistRoutes() {
    try {
      localStorage.setItem('jkl_routes_v1', JSON.stringify(this.routes));
      return true;
    } catch (e) {
      this.toast('Device storage is full. Trail could not be saved.', 'danger');
      return false;
    }
  },
  makeRoute: function makeRoute(name, points) {
    return {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10),
      name: name.trim().slice(0, 80) || 'Untitled trail',
      points: points.map(function (p) {
        return {
          lat: p.lat,
          lng: p.lng,
          ele: Number.isFinite(p.ele) ? p.ele : null,
          time: Number.isFinite(p.time) ? p.time : null
        };
      }),
      createdAt: Date.now()
    };
  },
  addLocalRoute: function addLocalRoute(route) {
    this.routes.unshift(route);
    if (!this.persistRoutes()) {
      this.routes.shift();
      return false;
    }
    this.renderRoutes();
    return true;
  },
  saveCurrentRoute: function saveCurrentRoute() {
    if (this.track.recording) return this.toast('Stop recording before saving a trail', 'muted');
    if (this.track.points.length < 2) return this.toast('Record or draw a trail first', 'muted');
    var name = prompt('Trail name', 'My trail');
    if (name === null) return;
    if (this.addLocalRoute(this.makeRoute(name, this.track.points))) this.toast('Trail saved on this device');
  },
  routeGpx: function routeGpx(route) {
    var points = route.points.map(function (p) {
      var s = '<trkpt lat="' + p.lat.toFixed(7) + '" lon="' + p.lng.toFixed(7) + '">';
      if (Number.isFinite(p.ele)) s += '<ele>' + p.ele.toFixed(1) + '</ele>';
      if (Number.isFinite(p.time) && !isNaN(new Date(p.time).getTime())) s += '<time>' + new Date(p.time).toISOString() + '</time>';
      return s + '</trkpt>';
    }).join('\n');
    var name = route.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + '<gpx version="1.1" creator="JKL Trekker" xmlns="http://www.topografix.com/GPX/1/1">' + '<trk><name>' + name + '</name><trkseg>' + points + '</trkseg></trk></gpx>';
  },
  shareCurrentRoute: function shareCurrentRoute() {
    var _this2 = this;
    return _asyncToGenerator(_regenerator().m(function _callee2() {
      var name;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!_this2.track.recording) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, _this2.toast('Stop recording before sharing', 'muted'));
          case 1:
            if (!(_this2.track.points.length < 2)) {
              _context2.n = 2;
              break;
            }
            return _context2.a(2, _this2.toast('Record or draw a trail first', 'muted'));
          case 2:
            name = prompt('Trail name', 'My trail');
            if (!(name === null)) {
              _context2.n = 3;
              break;
            }
            return _context2.a(2);
          case 3:
            _context2.n = 4;
            return _this2.shareRoute(_this2.makeRoute(name, _this2.track.points));
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }))();
  },
  shareRoute: function shareRoute(route) {
    var _this3 = this;
    return _asyncToGenerator(_regenerator().m(function _callee3() {
      var gpx, filename, fs, share, result, file, url, a, _t;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            gpx = _this3.routeGpx(route);
            filename = (route.name.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 60) || 'trail') + '.gpx';
            _context3.p = 1;
            if (!NATIVE) {
              _context3.n = 4;
              break;
            }
            fs = nativePlugin('Filesystem'), share = nativePlugin('Share');
            if (!(fs && share)) {
              _context3.n = 4;
              break;
            }
            _context3.n = 2;
            return fs.writeFile({
              path: 'shared-trails/' + Date.now() + '-' + filename,
              data: gpx,
              directory: 'CACHE',
              encoding: 'utf8',
              recursive: true
            });
          case 2:
            result = _context3.v;
            _context3.n = 3;
            return share.share({
              title: route.name,
              url: result.uri,
              dialogTitle: 'Share trail'
            });
          case 3:
            return _context3.a(2);
          case 4:
            file = new File([gpx], filename, {
              type: 'application/gpx+xml'
            });
            if (!(navigator.canShare && navigator.canShare({
              files: [file]
            }))) {
              _context3.n = 6;
              break;
            }
            _context3.n = 5;
            return navigator.share({
              files: [file],
              title: route.name
            });
          case 5:
            return _context3.a(2);
          case 6:
            url = URL.createObjectURL(file);
            a = el('a', {
              href: url,
              download: filename
            });
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(function () {
              return URL.revokeObjectURL(url);
            }, 1000);
            _this3.toast('GPX downloaded. Send the file to another user.');
            _context3.n = 8;
            break;
          case 7:
            _context3.p = 7;
            _t = _context3.v;
            if (!/cancel|dismiss/i.test(String(_t.message || _t))) _this3.toast('Could not share trail: ' + (_t.message || _t), 'danger');
          case 8:
            return _context3.a(2);
        }
      }, _callee3, null, [[1, 7]]);
    }))();
  },
  importRoute: function importRoute(file) {
    var _this4 = this;
    return _asyncToGenerator(_regenerator().m(function _callee4() {
      var doc, segments, routes, groups, nodes, points, name, _t2, _t3;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            _context4.p = 0;
            if (!(file.size > 15 * 1024 * 1024)) {
              _context4.n = 1;
              break;
            }
            throw new Error('GPX file is too large');
          case 1:
            _t2 = new DOMParser();
            _context4.n = 2;
            return file.text();
          case 2:
            doc = _t2.parseFromString.call(_t2, _context4.v, 'application/xml');
            if (!(doc.querySelector('parsererror') || doc.documentElement.localName !== 'gpx')) {
              _context4.n = 3;
              break;
            }
            throw new Error('Choose a valid GPX file');
          case 3:
            segments = Array.from(doc.getElementsByTagNameNS('*', 'trkseg'));
            routes = Array.from(doc.getElementsByTagNameNS('*', 'rte'));
            groups = segments.length ? segments : routes;
            if (!(groups.length !== 1)) {
              _context4.n = 4;
              break;
            }
            throw new Error('Choose a GPX with one continuous track or route');
          case 4:
            nodes = Array.from(groups[0].getElementsByTagNameNS('*', segments.length ? 'trkpt' : 'rtept'));
            points = nodes.map(function (n) {
              var lat = n.getAttribute('lat'),
                lng = n.getAttribute('lon');
              var child = function child(name) {
                return Array.from(n.children).find(function (c) {
                  return c.localName === name;
                });
              };
              var ele = child('ele'),
                time = child('time');
              var h = ele ? Number(ele.textContent) : NaN;
              var t = time ? Date.parse(time.textContent) : NaN;
              return {
                lat: lat === null ? NaN : Number(lat),
                lng: lng === null ? NaN : Number(lng),
                ele: Number.isFinite(h) ? h : null,
                time: Number.isFinite(t) ? t : null
              };
            });
            if (!(points.length < 2 || !points.every(TrailRoutes.validPoint))) {
              _context4.n = 5;
              break;
            }
            throw new Error('GPX needs at least two valid points');
          case 5:
            name = prompt('Trail name', file.name.replace(/\.gpx$/i, ''));
            if (!(name === null)) {
              _context4.n = 6;
              break;
            }
            return _context4.a(2);
          case 6:
            if (_this4.addLocalRoute(_this4.makeRoute(name, points))) {
              _this4.toast('Trail imported');
              _this4.switchTab('community');
            }
            _context4.n = 8;
            break;
          case 7:
            _context4.p = 7;
            _t3 = _context4.v;
            _this4.toast('Import failed: ' + (_t3.message || _t3), 'danger');
          case 8:
            return _context4.a(2);
        }
      }, _callee4, null, [[0, 7]]);
    }))();
  },
  renderRoutes: function renderRoutes() {
    var _this5 = this;
    var label = $('destination-label');
    label.textContent = this.destination ? 'Destination: ' + this.destination.lat.toFixed(4) + ', ' + this.destination.lng.toFixed(4) + ' (within 1 km)' : 'All trails, shortest first. Choose a destination to filter.';
    var all = this.routes.map(function (r) {
      return _objectSpread(_objectSpread({}, r), {}, {
        source: 'Saved'
      });
    }).concat(this.communityRoutes.map(function (r) {
      return _objectSpread(_objectSpread({}, r), {}, {
        source: 'Community'
      });
    }));
    var ranked = TrailRoutes.nearby(all, this.destination);
    var list = $('route-list');
    list.replaceChildren();
    if (!ranked.length) {
      list.append(el('p', {
        class: 'muted',
        text: 'No matching trails. Import a GPX, save a recording, or refresh community trails.'
      }));
      return;
    }
    ranked.forEach(function (_ref2, i) {
      var r = _ref2.route,
        meters = _ref2.meters;
      var card = el('div', {
        class: 'card-section'
      }, [el('div', {
        class: 'peak-name',
        text: r.name
      }), el('p', {
        class: 'muted',
        text: (i === 0 && _this5.destination ? 'Shortest matching trail · ' : '') + (meters / 1000).toFixed(2) + ' km · ' + r.source
      })]);
      var actions = el('div', {
        class: 'route-actions'
      });
      var button = function button(title, action) {
        return el('button', {
          class: 'hud-btn',
          text: title,
          onclick: action
        });
      };
      actions.append(button('Live follow', function () {
        return _this5.startFollowing(r);
      }), button('Share GPX', function () {
        return _this5.shareRoute(r);
      }));
      if (r.source === 'Community') actions.append(button('Save', function () {
        if (_this5.addLocalRoute(_this5.makeRoute(r.name, r.points))) _this5.toast('Trail saved');
      }));else actions.append(button('Delete', function () {
        if (!confirm('Delete this saved trail?')) return;
        var old = _this5.routes;
        _this5.routes = _this5.routes.filter(function (x) {
          return x.id !== r.id;
        });
        if (!_this5.persistRoutes()) _this5.routes = old;
        _this5.renderRoutes();
      }));
      card.append(actions);
      list.append(card);
    });
  },
  trailApiUrl: function trailApiUrl() {
    if (NATIVE) {
      var base = localStorage.getItem('jkl_server_url');
      if (!base) throw new Error('Set the trail server address in Settings first');
      return base + '/api/trails';
    }
    return new URL('api/trails', location.href).href;
  },
  trailRequest: function trailRequest(method, data) {
    var _this6 = this;
    return _asyncToGenerator(_regenerator().m(function _callee5() {
      var url, http, _response, response;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            url = _this6.trailApiUrl();
            if (!NATIVE) {
              _context5.n = 4;
              break;
            }
            http = nativePlugin('CapacitorHttp');
            if (http) {
              _context5.n = 1;
              break;
            }
            throw new Error('Native network support is unavailable');
          case 1:
            _context5.n = 2;
            return http.request({
              url: url,
              method: method,
              data: data,
              headers: {
                'Content-Type': 'application/json'
              },
              responseType: 'json'
            });
          case 2:
            _response = _context5.v;
            if (!(_response.status < 200 || _response.status >= 300)) {
              _context5.n = 3;
              break;
            }
            throw new Error('Server returned ' + _response.status);
          case 3:
            return _context5.a(2, _response.data);
          case 4:
            _context5.n = 5;
            return fetch(url, {
              method: method,
              headers: {
                'Content-Type': 'application/json'
              },
              body: data === undefined ? undefined : JSON.stringify(data)
            });
          case 5:
            response = _context5.v;
            if (response.ok) {
              _context5.n = 6;
              break;
            }
            throw new Error('Server returned ' + response.status);
          case 6:
            return _context5.a(2, response.json());
        }
      }, _callee5);
    }))();
  },
  publishCurrentRoute: function publishCurrentRoute() {
    var _this7 = this;
    return _asyncToGenerator(_regenerator().m(function _callee6() {
      var name, route, _t4;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            if (!(_this7.track.recording || _this7.track.points.length < 2)) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2, _this7.toast('Stop recording and create a trail first', 'muted'));
          case 1:
            name = prompt('Public trail name', 'My trail');
            if (!(name === null)) {
              _context6.n = 2;
              break;
            }
            return _context6.a(2);
          case 2:
            if (confirm('Publish this trail, GPS coordinates and timestamps to the community?')) {
              _context6.n = 3;
              break;
            }
            return _context6.a(2);
          case 3:
            route = _this7.makeRoute(name, TrailRoutes.sample(_this7.track.points));
            _context6.p = 4;
            _context6.n = 5;
            return _this7.trailRequest('POST', {
              name: route.name,
              points: route.points
            });
          case 5:
            _this7.toast('Trail published');
            _this7.switchTab('community');
            _context6.n = 7;
            break;
          case 6:
            _context6.p = 6;
            _t4 = _context6.v;
            _this7.toast('Publish failed: ' + (_t4.message || _t4), 'danger');
          case 7:
            return _context6.a(2);
        }
      }, _callee6, null, [[4, 6]]);
    }))();
  },
  loadCommunityRoutes: function loadCommunityRoutes() {
    var _arguments = arguments,
      _this8 = this;
    return _asyncToGenerator(_regenerator().m(function _callee7() {
      var notify, rows, _t5;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            notify = _arguments.length > 0 && _arguments[0] !== undefined ? _arguments[0] : false;
            _context7.p = 1;
            _context7.n = 2;
            return _this8.trailRequest('GET');
          case 2:
            rows = _context7.v;
            if (Array.isArray(rows)) {
              _context7.n = 3;
              break;
            }
            throw new Error('Unexpected server response');
          case 3:
            _this8.communityRoutes = rows.filter(function (r) {
              return typeof r.name === 'string' && Array.isArray(r.points) && r.points.length > 1 && r.points.every(TrailRoutes.validPoint);
            });
            _this8.renderRoutes();
            if (notify) _this8.toast('Community trails refreshed');
            _context7.n = 5;
            break;
          case 4:
            _context7.p = 4;
            _t5 = _context7.v;
            if (notify) _this8.toast('Community trails are unavailable on this server', 'muted');
          case 5:
            return _context7.a(2);
        }
      }, _callee7, null, [[1, 4]]);
    }))();
  },
  startFollowing: function startFollowing(route) {
    var _this9 = this;
    if (this.track.recording) return this.toast('Stop recording before following a trail', 'muted');
    if (!BgGeo && !navigator.geolocation) return this.toast('GPS is unavailable', 'danger');
    this.stopFollowing();
    this.followRoute = route;
    this.routeLine.setLatLngs(route.points.map(function (p) {
      return [p.lat, p.lng];
    }));
    this.switchTab('trail');
    $('follow-panel').hidden = false;
    $('follow-status').textContent = 'Waiting for GPS…';
    requestAnimationFrame(function () {
      _this9.mapTrail.invalidateSize();
      if (_this9.followRoute === route) _this9.mapTrail.fitBounds(_this9.routeLine.getBounds(), {
        padding: [35, 70]
      });
    });
    var update = function update(pos) {
      if (!_this9.followRoute) return;
      var fix = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      if (!TrailRoutes.validPoint(fix)) return;
      _this9.followMarker.setLatLng([fix.lat, fix.lng]).addTo(_this9.mapTrail);
      _this9.mapTrail.panTo([fix.lat, fix.lng]);
      var p = TrailRoutes.progress(route.points, fix);
      if (!p) return;
      var heading = Math.round(TrailRoutes.bearing(fix, p.next)) % 360;
      $('follow-status').textContent = (p.offRoute > 50 ? 'Off route · ' + Math.round(p.offRoute) + ' m away · ' : 'On route · ') + (p.remaining / 1000).toFixed(2) + ' km remaining · next ' + heading + '°';
    };
    var onError = function onError(err) {
      $('follow-status').textContent = err.code === 1 ? 'Location permission denied' : 'Waiting for a GPS fix…';
      if (err.code === 1) _this9.stopFollowing(false);
    };
    if (BgGeo) {
      var session = ++this.followSession;
      this.followNative = true;
      BgGeo.addWatcher({
        backgroundTitle: 'JKL Trekker is following a trail',
        backgroundMessage: 'Open the app for live trail guidance.',
        requestPermissions: true,
        stale: false,
        distanceFilter: 5
      }, function (loc, err) {
        if (session !== _this9.followSession) return;
        if (err) return onError({
          code: err.code === 'NOT_AUTHORIZED' ? 1 : 2
        });
        update({
          coords: {
            latitude: loc.latitude,
            longitude: loc.longitude
          }
        });
      }).then(function (id) {
        if (session !== _this9.followSession) BgGeo.removeWatcher({
          id: id
        });else _this9.followWatch = id;
      }).catch(function () {
        if (session === _this9.followSession) {
          _this9.stopFollowing();
          _this9.toast('Could not start GPS guidance', 'danger');
        }
      });
    } else {
      this.followWatch = navigator.geolocation.watchPosition(update, onError, {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 30000
      });
    }
    this.requestWakeLock();
  },
  stopFollowing: function stopFollowing() {
    var hide = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
    this.followSession++;
    if (this.followWatch !== null) {
      if (this.followNative) BgGeo.removeWatcher({
        id: this.followWatch
      }).catch(function () {});else navigator.geolocation.clearWatch(this.followWatch);
    }
    this.followWatch = null;
    this.followNative = false;
    this.followRoute = null;
    if (this.routeLine) this.routeLine.setLatLngs([]);
    if (this.followMarker) this.followMarker.remove();
    if (hide) $('follow-panel').hidden = true;
    if (this.wakeLock && !this.track.recording) {
      this.wakeLock.release().catch(function () {});
      this.wakeLock = null;
    }
  }
};
'use strict';
var CFG = window.APP_CONFIG;
var $ = function $(id) {
  return document.getElementById(id);
};
var TRACK_KEY = 'jkl_track_v2';
var NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
var nativePlugin = function nativePlugin(name) {
  return NATIVE && Capacitor.isPluginAvailable(name) ? Capacitor.registerPlugin(name) : null;
};
var BgGeo = nativePlugin('BackgroundGeolocation');
function el(tag) {
  var props = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var children = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var node = document.createElement(tag);
  for (var _i = 0, _Object$entries = Object.entries(props); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      k = _Object$entries$_i[0],
      v = _Object$entries$_i[1];
    if (k === 'class') node.className = v;else if (k === 'text') node.textContent = v;else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);else node.setAttribute(k, v);
  }
  var _iterator = _createForOfIteratorHelper([].concat(children)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var c = _step.value;
      if (c) node.append(c);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return node;
}
var fmtInt = function fmtInt(n) {
  return Math.round(n).toLocaleString('en-IN');
};
function haversine(a, b) {
  var R = 6371e3,
    rad = Math.PI / 180;
  var dLat = (b.lat - a.lat) * rad,
    dLng = (b.lng - a.lng) * rad;
  var h = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.pow(Math.sin(dLng / 2), 2);
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDuration(ms) {
  var s = Math.floor(ms / 1000),
    h = Math.floor(s / 3600),
    m = Math.floor(s % 3600 / 60);
  return h ? "".concat(h, ":").concat(String(m).padStart(2, '0')) : "".concat(m, ":").concat(String(s % 60).padStart(2, '0'));
}
function getPosition() {
  var timeout = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 15000;
  return new Promise(function (resolve, reject) {
    if (!navigator.geolocation) return reject(new Error('GPS not supported'));
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: timeout,
      maximumAge: 60000
    });
  });
}
var JKTrekApp = function () {
  "use strict";

  function JKTrekApp() {
    _classCallCheck(this, JKTrekApp);
    this.peaks = [];
    this.peakLayer = null;
    this.markersById = new Map();
    this.boundaryLayer = null;
    this.track = {
      points: [],
      startedAt: null,
      elapsedMs: 0,
      recording: false,
      drawing: false,
      watchId: null
    };
    this.recordSession = 0;
    this.wakeLock = null;
    this.meMarker = null;
    this.meCircle = null;
  }
  return _createClass(JKTrekApp, [{
    key: "init",
    value: function () {
      var _init = _asyncToGenerator(_regenerator().m(function _callee8() {
        var _t6;
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.p = _context8.n) {
            case 0:
              _context8.p = 0;
              this.setupUI();
              this.initMaps();
              this.setupTrails();
              _context8.n = 1;
              return this.loadData();
            case 1:
              this.restoreTrack();
              this.updateNetStatus();
              this.registerServiceWorker();
              _context8.n = 3;
              break;
            case 2:
              _context8.p = 2;
              _t6 = _context8.v;
              console.error(_t6);
              this.toast('Something went wrong while loading: ' + _t6.message, 'danger');
            case 3:
              _context8.p = 3;
              $('loading').style.display = 'none';
              this.map && this.map.invalidateSize();
              return _context8.f(3);
            case 4:
              return _context8.a(2);
          }
        }, _callee8, this, [[0, 2, 3, 4]]);
      }));
      function init() {
        return _init.apply(this, arguments);
      }
      return init;
    }()
  }, {
    key: "setupUI",
    value: function setupUI() {
      var _this0 = this;
      document.querySelectorAll('.tab-btn').forEach(function (btn) {
        return btn.addEventListener('click', function () {
          return _this0.switchTab(btn.dataset.tab);
        });
      });
      $('gps-btn').onclick = function () {
        return _this0.centerOnLocation();
      };
      $('district-select').onchange = function () {
        return _this0.applyFilters(true);
      };
      $('elev-min-slider').oninput = function () {
        return _this0.applyFilters(false);
      };
      $('record-btn').onclick = function () {
        return _this0.track.recording ? _this0.stopRecording() : _this0.startRecording();
      };
      $('draw-btn').onclick = function () {
        return _this0.toggleDrawing();
      };
      $('undo-btn').onclick = function () {
        return _this0.undoPoint();
      };
      $('clear-btn').onclick = function () {
        return _this0.clearTrack();
      };
      $('gpx-btn').onclick = function () {
        return _this0.exportGPX();
      };
      window.addEventListener('online', function () {
        _this0.updateNetStatus();
        _this0.toast('Back online');
      });
      window.addEventListener('offline', function () {
        _this0.updateNetStatus();
        _this0.toast('Offline — map, peaks and tracking still work', 'muted');
      });
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && (_this0.track.recording || _this0.followRoute)) _this0.requestWakeLock();
      });
    }
  }, {
    key: "switchTab",
    value: function switchTab(name) {
      var _this1 = this;
      document.querySelectorAll('.tab-content, .tab-btn').forEach(function (n) {
        return n.classList.remove('active');
      });
      $("".concat(name, "-tab")).classList.add('active');
      document.querySelector("[data-tab=\"".concat(name, "\"]")).classList.add('active');
      requestAnimationFrame(function () {
        _this1.map.invalidateSize();
        _this1.mapTrail.invalidateSize();
        if (name === 'trail' && !_this1.trailViewSet) {
          _this1.trailViewSet = true;
          if (_this1.track.points.length > 1) _this1.mapTrail.fitBounds(_this1.trackLine.getBounds(), {
            padding: [40, 40]
          });else if (_this1.regionBounds) _this1.mapTrail.fitBounds(_this1.regionBounds);
        }
      });
      if (name === 'community') {
        this.renderRoutes();
        this.loadCommunityRoutes();
      }
    }
  }, {
    key: "toast",
    value: function toast(msg) {
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'accent';
      var t = el('div', {
        class: "toast ".concat(type),
        text: msg
      });
      $('toast-container').append(t);
      setTimeout(function () {
        return t.remove();
      }, 4000);
    }
  }, {
    key: "updateNetStatus",
    value: function updateNetStatus() {
      $('net-dot').classList.toggle('off', !navigator.onLine);
      $('net-dot').title = navigator.onLine ? 'Online' : 'Offline';
    }
  }, {
    key: "baseLayers",
    value: function baseLayers() {
      return {
        'Satellite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          maxZoom: 18,
          attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics'
        }),
        'Topo': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
          maxZoom: 17,
          subdomains: 'abc',
          attribution: '&copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)'
        }),
        'Streets': L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors'
        })
      };
    }
  }, {
    key: "initMaps",
    value: function initMaps() {
      var _L$map,
        _L$map2,
        _this10 = this;
      var view = [CFG.mapCenter, CFG.mapZoom];
      var base = this.baseLayers();
      this.map = (_L$map = L.map('map', {
        zoomControl: false
      })).setView.apply(_L$map, view);
      base['Topo'].addTo(this.map);
      this.watchTopo(this.map, base);
      L.control.zoom({
        position: 'topleft'
      }).addTo(this.map);
      L.control.scale({
        imperial: false,
        position: 'bottomleft'
      }).addTo(this.map);
      this.peakLayer = L.layerGroup().addTo(this.map);
      this.layerControl = L.control.layers(base, {
        'Peaks': this.peakLayer
      }, {
        position: 'topright'
      }).addTo(this.map);
      var baseTrail = this.baseLayers();
      this.mapTrail = (_L$map2 = L.map('map-trail', {
        zoomControl: false
      })).setView.apply(_L$map2, view);
      baseTrail['Topo'].addTo(this.mapTrail);
      this.watchTopo(this.mapTrail, baseTrail);
      L.control.layers(baseTrail, null, {
        position: 'topright'
      }).addTo(this.mapTrail);
      L.control.scale({
        imperial: false,
        position: 'bottomleft'
      }).addTo(this.mapTrail);
      this.trackLine = L.polyline([], {
        color: '#10b981',
        weight: 4
      }).addTo(this.mapTrail);
      this.trackEnd = L.circleMarker([0, 0], {
        radius: 6,
        color: '#fff',
        weight: 2,
        fillColor: '#10b981',
        fillOpacity: 1
      });
      this.mapTrail.on('click', function (e) {
        if (_this10.track.drawing) _this10.addPoint({
          lat: e.latlng.lat,
          lng: e.latlng.lng,
          ele: null,
          time: null
        });
      });
    }
  }, {
    key: "watchTopo",
    value: function watchTopo(map, layers) {
      var _this11 = this;
      var loaded = false,
        errors = 0;
      var topo = layers['Topo'];
      var fallback = function fallback() {
        if (loaded || !map.hasLayer(topo)) return;
        map.removeLayer(topo);
        layers['Streets'].addTo(map);
        _this11.toast('Terrain tiles are slow. Trying street maps.', 'muted');
      };
      topo.on('tileload', function () {
        loaded = true;
      });
      topo.on('tileerror', function () {
        if (++errors >= 3) fallback();
      });
      setTimeout(fallback, 10000);
    }
  }, {
    key: "loadData",
    value: function () {
      var _loadData = _asyncToGenerator(_regenerator().m(function _callee9() {
        var getData, _yield$Promise$allSet, _yield$Promise$allSet2, peaksRes, bRes, names;
        return _regenerator().w(function (_context9) {
          while (1) switch (_context9.n) {
            case 0:
              getData = function getData(url) {
                return Promise.race([fetch(url).then(function (r) {
                  if (!r.ok) throw new Error(r.status);
                  return r.json();
                }), new Promise(function (resolve, reject) {
                  return setTimeout(function () {
                    return reject(new Error('Data loading timed out'));
                  }, 8000);
                })]);
              };
              _context9.n = 1;
              return Promise.allSettled([getData('data/peaks.json'), getData('data/boundaries.json')]);
            case 1:
              _yield$Promise$allSet = _context9.v;
              _yield$Promise$allSet2 = _slicedToArray(_yield$Promise$allSet, 2);
              peaksRes = _yield$Promise$allSet2[0];
              bRes = _yield$Promise$allSet2[1];
              if (bRes.status === 'fulfilled') {
                this.boundaryLayer = L.geoJSON(bRes.value, {
                  style: {
                    color: '#10b981',
                    weight: 1.5,
                    fillOpacity: 0,
                    opacity: 0.8
                  },
                  onEachFeature: function onEachFeature(f, layer) {
                    return layer.bindTooltip(f.properties.name, {
                      sticky: true
                    });
                  }
                }).addTo(this.map);
                this.boundaryLayer.bringToBack();
                this.regionBounds = this.boundaryLayer.getBounds();
                this.map.fitBounds(this.regionBounds);
                this.layerControl.addOverlay(this.boundaryLayer, 'Districts');
                names = bRes.value.features.map(function (f) {
                  return f.properties.name;
                }).sort();
                names.forEach(function (n) {
                  return $('district-select').add(new Option(n, n));
                });
              } else {
                this.toast('District boundaries could not be loaded', 'danger');
              }
              if (peaksRes.status === 'fulfilled') {
                this.peaks = peaksRes.value.filter(function (p) {
                  return Number.isFinite(p.latitude) && Math.abs(p.latitude) <= 90 && Number.isFinite(p.longitude) && Math.abs(p.longitude) <= 180;
                });
              } else {
                this.toast('Peak data could not be loaded', 'danger');
              }
              this.applyFilters(false);
            case 2:
              return _context9.a(2);
          }
        }, _callee9, this);
      }));
      function loadData() {
        return _loadData.apply(this, arguments);
      }
      return loadData;
    }()
  }, {
    key: "applyFilters",
    value: function applyFilters(zoomToDistrict) {
      var _this12 = this;
      var district = $('district-select').value;
      var minElev = Number($('elev-min-slider').value);
      $('elev-val').textContent = "".concat(fmtInt(minElev), " m+");
      if (this.boundaryLayer) {
        this.boundaryLayer.eachLayer(function (layer) {
          var sel = layer.feature.properties.name === district;
          layer.setStyle(!district ? {
            weight: 1.5,
            opacity: 0.8,
            fillOpacity: 0
          } : sel ? {
            weight: 3,
            opacity: 1,
            fillOpacity: 0.08,
            fillColor: '#10b981'
          } : {
            weight: 1,
            opacity: 0.25,
            fillOpacity: 0
          });
          if (sel && zoomToDistrict) _this12.map.fitBounds(layer.getBounds(), {
            padding: [20, 20]
          });
        });
        if (!district && zoomToDistrict) this.map.fitBounds(this.regionBounds);
      }
      var list = this.peaks.filter(function (p) {
        return (!district || p.district === district) && p.elevation >= minElev;
      }).sort(function (a, b) {
        return b.elevation - a.elevation;
      });
      this.renderPeaks(list);
    }
  }, {
    key: "popupFor",
    value: function popupFor(p) {
      var _this13 = this;
      var nav = "https://www.google.com/maps/dir/?api=1&destination=".concat(p.latitude, ",").concat(p.longitude);
      var box = el('div', {}, [el('div', {
        class: 'popup-title',
        text: p.name
      })].concat(_toConsumableArray([['Elevation', "".concat(fmtInt(p.elevation), " m")], ['District', p.district], ['Altitude class', p.difficulty], ['Best season', p.season], ['Coordinates', "".concat(p.latitude.toFixed(4), ", ").concat(p.longitude.toFixed(4))]].map(function (_ref3) {
        var _ref4 = _slicedToArray(_ref3, 2),
          k = _ref4[0],
          v = _ref4[1];
        return el('div', {
          class: 'detail-line'
        }, [el('span', {
          text: k
        }), el('span', {
          text: v
        })]);
      })), [el('div', {
        class: 'popup-actions'
      }, [el('a', NATIVE ? {
        href: nav,
        text: 'Directions'
      } : {
        href: nav,
        target: '_blank',
        rel: 'noopener',
        text: 'Directions'
      }), el('button', {
        class: 'secondary',
        text: 'Find trails',
        onclick: function onclick() {
          _this13.map.closePopup();
          _this13.setDestination(p.latitude, p.longitude);
        }
      })])]));
      return box;
    }
  }, {
    key: "renderPeaks",
    value: function renderPeaks(peaks) {
      var _this14 = this;
      this.peakLayer.clearLayers();
      this.markersById.clear();
      var _iterator2 = _createForOfIteratorHelper(peaks),
        _step2;
      try {
        var _loop = function _loop() {
          var p = _step2.value;
          var m = L.circleMarker([p.latitude, p.longitude], {
            radius: 7,
            color: '#020617',
            weight: 1.5,
            fillColor: '#10b981',
            fillOpacity: 0.95
          }).bindPopup(function () {
            return _this14.popupFor(p);
          }).bindTooltip("".concat(fmtInt(p.elevation), " m"), {
            permanent: false,
            direction: 'right',
            className: 'peak-label'
          });
          m.addTo(_this14.peakLayer);
          _this14.markersById.set(p.id, m);
        };
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      $('peaks-count').textContent = "".concat(peaks.length, " peak").concat(peaks.length === 1 ? '' : 's');
      var list = $('peaks-list');
      _callSpread(list.replaceChildren, list, _toConsumableArray(peaks.map(function (p) {
        return el('button', {
          class: 'peak-card',
          onclick: function onclick() {
            return _this14.showPeak(p);
          }
        }, [el('div', {
          class: 'peak-name',
          text: p.name
        }), el('div', {
          class: 'peak-meta'
        }, [el('span', {
          text: "\uD83C\uDFD4\uFE0F ".concat(fmtInt(p.elevation), " m")
        }), el('span', {
          text: "\uD83D\uDCCD ".concat(p.district)
        }), el('span', {
          text: p.difficulty
        })])]);
      })));
      if (!peaks.length) list.append(el('p', {
        class: 'muted',
        text: 'No peaks match these filters. Try a lower elevation.'
      }));
    }
  }, {
    key: "showPeak",
    value: function showPeak(p) {
      var _this15 = this;
      this.switchTab('map');
      setTimeout(function () {
        _this15.map.flyTo([p.latitude, p.longitude], 12, {
          duration: 0.8
        });
        _this15.map.once('moveend', function () {
          var m = _this15.markersById.get(p.id);
          m && m.openPopup();
        });
      }, 50);
    }
  }, {
    key: "centerOnLocation",
    value: function centerOnLocation() {
      var _this16 = this;
      this.toast('Finding your location…');
      getPosition().then(function (pos) {
        var ll = [pos.coords.latitude, pos.coords.longitude];
        if (!_this16.meMarker) {
          _this16.meCircle = L.circle(ll, {
            radius: pos.coords.accuracy,
            color: '#3b82f6',
            weight: 1,
            fillOpacity: 0.15
          }).addTo(_this16.map);
          _this16.meMarker = L.circleMarker(ll, {
            radius: 7,
            color: '#fff',
            weight: 2,
            fillColor: '#3b82f6',
            fillOpacity: 1
          }).addTo(_this16.map);
        } else {
          _this16.meMarker.setLatLng(ll);
          _this16.meCircle.setLatLng(ll).setRadius(pos.coords.accuracy);
        }
        _this16.map.flyTo(ll, 13);
        var alt = pos.coords.altitude != null ? " \xB7 ".concat(fmtInt(pos.coords.altitude), " m") : '';
        _this16.meMarker.bindPopup("You are here (\xB1".concat(fmtInt(pos.coords.accuracy), " m").concat(alt, ")")).openPopup();
      }).catch(function (e) {
        return _this16.toast(e.code === 1 ? 'Location permission denied' : 'Could not get your location', 'danger');
      });
    }
  }, {
    key: "startRecording",
    value: function startRecording() {
      var _this17 = this;
      if (!BgGeo && !navigator.geolocation) return this.toast('GPS not supported on this device', 'danger');
      this.stopFollowing();
      if (this.track.drawing) this.toggleDrawing();
      this.track.recording = true;
      this.track.startedAt = Date.now();
      var session = ++this.recordSession;
      $('record-btn').textContent = '■ Stop';
      $('record-btn').classList.add('recording');
      this.timer = setInterval(function () {
        return _this17.updateStats();
      }, 1000);
      if (BgGeo) {
        BgGeo.addWatcher({
          backgroundTitle: 'JKL Trekker is recording your track',
          backgroundMessage: 'Tap to open the app. Stop recording to end tracking.',
          requestPermissions: true,
          stale: false,
          distanceFilter: 5
        }, function (loc, err) {
          if (session !== _this17.recordSession) return;
          if (err) return _this17.onNativeGpsError(err);
          _this17.onGpsFix({
            coords: {
              latitude: loc.latitude,
              longitude: loc.longitude,
              accuracy: loc.accuracy,
              altitude: loc.altitude
            },
            timestamp: loc.time || Date.now()
          });
        }).then(function (id) {
          if (session !== _this17.recordSession) BgGeo.removeWatcher({
            id: id
          }).catch(function () {});else _this17.track.watchId = id;
        }).catch(function () {
          if (session === _this17.recordSession) {
            _this17.stopRecording();
            _this17.toast('Could not start GPS recording', 'danger');
          }
        });
        this.toast('Recording — keeps going with the screen off or in other apps.');
        return;
      }
      this.track.watchId = navigator.geolocation.watchPosition(function (pos) {
        return _this17.onGpsFix(pos);
      }, function (err) {
        return _this17.onGpsError(err);
      }, {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 30000
      });
      this.requestWakeLock();
      this.toast('Recording. Keep the screen on — phones pause GPS in background browser tabs.');
    }
  }, {
    key: "onGpsError",
    value: function onGpsError(err) {
      if (err.code === 1) {
        this.toast('Location permission denied', 'danger');
        return this.stopRecording();
      }
      var now = Date.now();
      if (now - (this.lastGpsWarn || 0) > 30000) {
        this.lastGpsWarn = now;
        this.toast('Weak GPS signal — still trying…', 'muted');
      }
    }
  }, {
    key: "onNativeGpsError",
    value: function onNativeGpsError(err) {
      if (err.code === 'NOT_AUTHORIZED') {
        this.stopRecording();
        if (confirm('JKL Trekker needs location permission to record tracks. Open settings now?')) BgGeo.openSettings();
      } else {
        this.onGpsError({
          code: 2
        });
      }
    }
  }, {
    key: "stopRecording",
    value: function stopRecording() {
      this.recordSession++;
      if (this.track.recording && this.track.startedAt) this.track.elapsedMs += Date.now() - this.track.startedAt;
      this.track.startedAt = null;
      if (BgGeo) {
        if (this.track.watchId != null) BgGeo.removeWatcher({
          id: this.track.watchId
        });
      } else navigator.geolocation.clearWatch(this.track.watchId);
      this.track.watchId = null;
      clearInterval(this.timer);
      this.track.recording = false;
      $('record-btn').textContent = '● Record GPS';
      $('record-btn').classList.remove('recording');
      if (this.wakeLock) {
        this.wakeLock.release().catch(function () {});
        this.wakeLock = null;
      }
      this.saveTrack();
      this.toast('Recording stopped and saved on this device');
    }
  }, {
    key: "requestWakeLock",
    value: function () {
      var _requestWakeLock = _asyncToGenerator(_regenerator().m(function _callee0() {
        var _t7;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.p = _context0.n) {
            case 0:
              _context0.p = 0;
              if (!('wakeLock' in navigator)) {
                _context0.n = 2;
                break;
              }
              _context0.n = 1;
              return navigator.wakeLock.request('screen');
            case 1:
              this.wakeLock = _context0.v;
            case 2:
              _context0.n = 4;
              break;
            case 3:
              _context0.p = 3;
              _t7 = _context0.v;
            case 4:
              return _context0.a(2);
          }
        }, _callee0, this, [[0, 3]]);
      }));
      function requestWakeLock() {
        return _requestWakeLock.apply(this, arguments);
      }
      return requestWakeLock;
    }()
  }, {
    key: "onGpsFix",
    value: function onGpsFix(pos) {
      if (!this.track.recording) return;
      var c = pos.coords;
      if (c.accuracy > 50) return;
      var pt = {
        lat: c.latitude,
        lng: c.longitude,
        ele: c.altitude,
        time: pos.timestamp
      };
      var last = this.track.points[this.track.points.length - 1];
      if (last && haversine(last, pt) < Math.max(5, c.accuracy / 2)) return;
      if (!last || this.mapTrail.getZoom() < 13) this.mapTrail.setView([pt.lat, pt.lng], 15);
      this.addPoint(pt, true);
    }
  }, {
    key: "toggleDrawing",
    value: function toggleDrawing() {
      if (this.track.recording) return this.toast('Stop GPS recording first', 'muted');
      this.track.drawing = !this.track.drawing;
      $('draw-btn').classList.toggle('on', this.track.drawing);
      this.toast(this.track.drawing ? 'Draw mode: tap the map to add points' : 'Draw mode off');
      if (!this.track.drawing) this.saveTrack();
    }
  }, {
    key: "addPoint",
    value: function addPoint(pt) {
      var follow = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      this.track.points.push(pt);
      this.redrawTrack();
      if (follow) this.mapTrail.panTo([pt.lat, pt.lng]);
      this.saveTrack();
    }
  }, {
    key: "undoPoint",
    value: function undoPoint() {
      if (!this.track.points.length) return;
      this.track.points.pop();
      this.redrawTrack();
      this.saveTrack();
    }
  }, {
    key: "clearTrack",
    value: function clearTrack() {
      if (!this.track.points.length) return;
      if (!confirm('Delete the current track?')) return;
      if (this.track.recording) this.stopRecording();
      this.track.points = [];
      this.track.startedAt = null;
      this.track.elapsedMs = 0;
      this.redrawTrack();
      this.saveTrack();
      this.toast('Track cleared');
    }
  }, {
    key: "redrawTrack",
    value: function redrawTrack() {
      var pts = this.track.points;
      this.trackLine.setLatLngs(pts.map(function (p) {
        return [p.lat, p.lng];
      }));
      if (pts.length) {
        this.trackEnd.setLatLng([pts[pts.length - 1].lat, pts[pts.length - 1].lng]).addTo(this.mapTrail);
      } else {
        this.trackEnd.remove();
      }
      this.updateStats();
    }
  }, {
    key: "trackStats",
    value: function trackStats() {
      var pts = this.track.points;
      var dist = 0,
        gain = 0,
        lastEle = null;
      for (var i = 0; i < pts.length; i++) {
        if (i) dist += haversine(pts[i - 1], pts[i]);
        var e = pts[i].ele;
        if (e != null) {
          if (lastEle != null && e - lastEle > 3) gain += e - lastEle;
          if (lastEle == null || Math.abs(e - lastEle) > 3) lastEle = e;
        }
      }
      var last = pts[pts.length - 1];
      return {
        dist: dist,
        gain: gain,
        alt: last && last.ele != null ? last.ele : null
      };
    }
  }, {
    key: "updateStats",
    value: function updateStats() {
      var s = this.trackStats();
      $('st-dist').textContent = (s.dist / 1000).toFixed(2);
      $('st-gain').textContent = fmtInt(s.gain);
      $('st-alt').textContent = s.alt != null ? fmtInt(s.alt) : '–';
      var elapsed = this.track.elapsedMs + (this.track.startedAt && this.track.recording ? Date.now() - this.track.startedAt : 0);
      $('st-time').textContent = fmtDuration(Math.max(0, elapsed));
    }
  }, {
    key: "saveTrack",
    value: function saveTrack() {
      try {
        var elapsedMs = this.track.elapsedMs + (this.track.startedAt && this.track.recording ? Date.now() - this.track.startedAt : 0);
        localStorage.setItem(TRACK_KEY, JSON.stringify({
          points: this.track.points,
          elapsedMs: elapsedMs
        }));
      } catch (e) {
        this.toast('Could not save track: storage full', 'danger');
      }
    }
  }, {
    key: "restoreTrack",
    value: function restoreTrack() {
      try {
        var saved = JSON.parse(localStorage.getItem(TRACK_KEY) || 'null');
        if (saved && Array.isArray(saved.points) && saved.points.length) {
          this.track.points = saved.points;
          this.track.elapsedMs = Number.isFinite(saved.elapsedMs) ? saved.elapsedMs : 0;
          this.redrawTrack();
        }
      } catch (e) {}
    }
  }, {
    key: "exportGPX",
    value: function exportGPX() {
      var pts = this.track.points;
      if (pts.length < 2) return this.toast('Record or draw a track first', 'muted');
      var name = "JKL track ".concat(new Date().toISOString().slice(0, 10));
      var trkpts = pts.map(function (p) {
        var s = "      <trkpt lat=\"".concat(p.lat.toFixed(6), "\" lon=\"").concat(p.lng.toFixed(6), "\">");
        if (p.ele != null) s += "<ele>".concat(p.ele.toFixed(1), "</ele>");
        if (p.time) s += "<time>".concat(new Date(p.time).toISOString(), "</time>");
        return s + '</trkpt>';
      }).join('\n');
      var gpx = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<gpx version=\"1.1\" creator=\"JKL Trekker\" xmlns=\"http://www.topografix.com/GPX/1/1\">\n  <trk><name>".concat(name, "</name>\n    <trkseg>\n").concat(trkpts, "\n    </trkseg>\n  </trk>\n</gpx>");
      var a = el('a', {
        href: URL.createObjectURL(new Blob([gpx], {
          type: 'application/gpx+xml'
        })),
        download: name.replace(/\s+/g, '_') + '.gpx'
      });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(function () {
        return URL.revokeObjectURL(a.href);
      }, 1000);
    }
  }, {
    key: "registerServiceWorker",
    value: function registerServiceWorker() {
      var _this18 = this;
      if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
      navigator.serviceWorker.register('service-worker.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          nw && nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              _this18.toast('A new version is ready — reopen the app to update');
            }
          });
        });
      }).catch(function (e) {
        return console.warn('Service worker not registered', e);
      });
    }
  }]);
}();
Object.assign(JKTrekApp.prototype, TrailUI);
window.addEventListener('DOMContentLoaded', function () {
  if (typeof L === 'undefined') {
    $('loading').querySelector('p').textContent = 'Map library failed to load. Please reload.';
    return;
  }
  window.app = new JKTrekApp();
  window.app.init();
});