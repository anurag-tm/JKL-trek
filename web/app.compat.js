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
window.TrailVoice = {
  audio: null,
  queue: [],
  lang: function lang() {
    var v = localStorage.getItem('jkl_voice_lang');
    return v === 'en' || v === 'off' ? v : 'hi';
  },
  vibrate: function vibrate(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (e) {}
  },
  say: function say(key) {
    var _this = this;
    var lang = this.lang();
    this.vibrate(key === 'off_route' ? [300, 150, 300] : 180);
    if (lang === 'off') return;
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.preload = 'auto';
      this.audio.addEventListener('ended', function () {
        return _this.next();
      });
      this.audio.addEventListener('error', function () {
        return _this.next();
      });
    }
    this.queue.push('audio/' + lang + '/' + key + '.mp3');
    if (this.queue.length > 2) this.queue.splice(0, this.queue.length - 2);
    if (this.audio.paused || this.audio.ended) this.next();
  },
  next: function next() {
    var _this2 = this;
    var src = this.queue.shift();
    if (!src) return;
    this.audio.src = src;
    var played = this.audio.play();
    if (played && played.catch) played.catch(function () {
      return _this2.next();
    });
  },
  stop: function stop() {
    this.queue = [];
    if (this.audio) {
      this.audio.pause();
      this.audio.removeAttribute('src');
    }
  }
};
window.TrailGuide = {
  create: function create(points) {
    return {
      cues: TrailRoutes.turns(points),
      next: 0,
      off: false,
      offSince: 0,
      offSaid: 0,
      arrived: false,
      fixes: 0
    };
  },
  cueKey: function cueKey(c) {
    return c.kind === 'turn' ? c.dir : c.kind + '_' + c.dir;
  },
  cueText: function cueText(c) {
    var hi = TrailVoice.lang() === 'hi';
    var words = hi ? {
      left: 'बाएँ मुड़िए',
      right: 'दाएँ मुड़िए',
      slight_left: 'हल्का बाएँ',
      slight_right: 'हल्का दाएँ',
      sharp_left: 'तेज़ बाएँ मोड़',
      sharp_right: 'तेज़ दाएँ मोड़'
    } : {
      left: 'Turn left',
      right: 'Turn right',
      slight_left: 'Bear left',
      slight_right: 'Bear right',
      sharp_left: 'Sharp left',
      sharp_right: 'Sharp right'
    };
    return (c.dir === 'left' ? '↰ ' : '↱ ') + words[this.cueKey(c)];
  },
  update: function update(g, p, now) {
    g.fixes++;
    var OFF = 50,
      BACK = 30,
      AHEAD = 60;
    if (!g.off && p.offRoute > OFF && g.fixes > 1) {
      g.off = true;
      g.offSince = now;
      g.offSaid = now;
      TrailVoice.say('off_route');
    } else if (g.off && p.offRoute < BACK) {
      g.off = false;
      TrailVoice.say('back_on_route');
    } else if (g.off && now - g.offSaid > 60000) {
      g.offSaid = now;
      TrailVoice.say('off_route');
    }
    if (g.off) return {
      text: (TrailVoice.lang() === 'hi' ? 'रास्ते से ' : 'Off trail by ') + Math.round(p.offRoute) + ' m',
      warn: true
    };
    while (g.next < g.cues.length && g.cues[g.next].at < p.traveled - 10) g.next++;
    var cue = g.cues[g.next];
    if (!g.arrived && p.remaining < 25) {
      g.arrived = true;
      TrailVoice.say('arrived');
    }
    if (g.arrived) return {
      text: TrailVoice.lang() === 'hi' ? '🏁 मंज़िल पर पहुँच गए' : '🏁 Arrived',
      warn: false
    };
    if (!cue) return {
      text: '',
      warn: false
    };
    var ahead = Math.max(0, cue.at - p.traveled);
    if (ahead <= AHEAD && !cue.said) {
      cue.said = true;
      TrailVoice.say(this.cueKey(cue));
    }
    if (cue.said && ahead < 8) g.next++;
    return ahead <= 400 ? {
      text: this.cueText(cue) + ' · ' + Math.round(ahead) + ' m',
      warn: false
    } : {
      text: '',
      warn: false
    };
  }
};
window.TrailGroups = {
  alphabet: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
  normalize: function normalize(code) {
    return String(code || '').toUpperCase().replace(/[^A-Z0-9-]/g, '');
  },
  valid: function valid(code) {
    return /^[A-Z0-9-]{8,40}$/.test(code);
  },
  generate: function generate() {
    var _this3 = this;
    var bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    return 'JKL-' + Array.from(bytes, function (b) {
      return _this3.alphabet[b % _this3.alphabet.length];
    }).join('');
  },
  url: function url(code, query) {
    var fb = (window.APP_CONFIG || {}).firebase || {};
    return 'https://firestore.googleapis.com/v1/projects/' + fb.projectId + '/databases/(default)/documents/groups/' + encodeURIComponent(code) + '/trails?' + (query ? query + '&' : '') + 'key=' + encodeURIComponent(fb.apiKey);
  },
  request: function request(url, options) {
    return _asyncToGenerator(_regenerator().m(function _callee() {
      var response, msg, j, _t, _t2;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return fetch(url, options);
          case 1:
            response = _context.v;
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            throw new Error('No internet connection');
          case 3:
            if (response.ok) {
              _context.n = 8;
              break;
            }
            msg = 'Server returned ' + response.status;
            _context.p = 4;
            _context.n = 5;
            return response.json();
          case 5:
            j = _context.v;
            if (j.error && j.error.message) msg = j.error.message;
            _context.n = 7;
            break;
          case 6:
            _context.p = 6;
            _t2 = _context.v;
          case 7:
            if (response.status === 403) msg = 'The group database is locked. Publish the Firestore rules (see README).';
            throw new Error(msg);
          case 8:
            return _context.a(2, response.json());
        }
      }, _callee, null, [[4, 6], [0, 2]]);
    }))();
  },
  list: function list(code) {
    var _this4 = this;
    return _asyncToGenerator(_regenerator().m(function _callee2() {
      var data;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return _this4.request(_this4.url(code, 'pageSize=100&orderBy=createdAt%20desc'));
          case 1:
            data = _context2.v;
            return _context2.a(2, (data.documents || []).map(function (doc) {
              var f = doc.fields || {};
              var pts = [];
              try {
                pts = JSON.parse(f.points.stringValue).map(function (a) {
                  return {
                    lat: a[0],
                    lng: a[1],
                    ele: a[2] == null ? null : a[2],
                    time: null
                  };
                });
              } catch (e) {
                pts = [];
              }
              return {
                id: doc.name.split('/').pop(),
                name: f.name ? f.name.stringValue : 'Trail',
                author: f.author ? f.author.stringValue : '',
                createdAt: f.createdAt ? Number(f.createdAt.integerValue) : 0,
                points: pts
              };
            }));
        }
      }, _callee2);
    }))();
  },
  publish: function publish(code, route, author) {
    var _this5 = this;
    return _asyncToGenerator(_regenerator().m(function _callee3() {
      var pts, body;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            pts = route.points.map(function (p) {
              return [Math.round(p.lat * 1e6) / 1e6, Math.round(p.lng * 1e6) / 1e6, Number.isFinite(p.ele) ? Math.round(p.ele * 10) / 10 : null];
            });
            body = {
              fields: {
                name: {
                  stringValue: route.name
                },
                points: {
                  stringValue: JSON.stringify(pts)
                },
                createdAt: {
                  integerValue: String(Date.now())
                },
                author: {
                  stringValue: (author || 'Trekker').slice(0, 40)
                }
              }
            };
            return _context3.a(2, _this5.request(_this5.url(code), {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify(body)
            }));
        }
      }, _callee3);
    }))();
  }
};
window.TrailUI = {
  setupTrails: function setupTrails() {
    var _this6 = this;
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
      return _this6.saveCurrentRoute();
    };
    $('share-track-btn').onclick = function () {
      return _this6.shareCurrentRoute();
    };
    $('import-route-btn').onclick = function () {
      return $('gpx-input').click();
    };
    $('gpx-input').onchange = function () {
      var _ref = _asyncToGenerator(_regenerator().m(function _callee4(e) {
        var file;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              file = e.target.files[0];
              e.target.value = '';
              if (!file) {
                _context4.n = 1;
                break;
              }
              _context4.n = 1;
              return _this6.importRoute(file);
            case 1:
              return _context4.a(2);
          }
        }, _callee4);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }();
    $('choose-destination-btn').onclick = function () {
      _this6.choosingDestination = true;
      _this6.switchTab('map');
      _this6.toast('Tap the map to choose a destination');
    };
    $('clear-destination-btn').onclick = function () {
      _this6.destination = null;
      _this6.choosingDestination = false;
      _this6.renderRoutes();
    };
    $('refresh-routes-btn').onclick = function () {
      return _this6.loadCommunityRoutes(true);
    };
    $('publish-track-btn').onclick = function () {
      return _this6.publishCurrentRoute();
    };
    $('stop-follow-btn').onclick = function () {
      return _this6.stopFollowing();
    };
    $('server-url').value = localStorage.getItem('jkl_server_url') || '';
    $('save-server-btn').onclick = function () {
      var value = $('server-url').value.trim().replace(/\/+$/, '');
      try {
        var url = new URL(value);
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
        localStorage.setItem('jkl_server_url', value);
        _this6.toast('Trail server saved');
      } catch (e) {
        _this6.toast('Enter a full server URL', 'danger');
      }
    };
    $('author-name').value = localStorage.getItem('jkl_author') || '';
    $('author-name').onchange = function () {
      return localStorage.setItem('jkl_author', $('author-name').value.trim().slice(0, 40));
    };
    $('group-code').value = localStorage.getItem('jkl_group') || '';
    var setGroup = function setGroup(code) {
      if (code) localStorage.setItem('jkl_group', code);else localStorage.removeItem('jkl_group');
      $('group-code').value = code || '';
      _this6.renderGroupStatus();
      _this6.communityRoutes = [];
      _this6.renderRoutes();
      if (code) _this6.loadCommunityRoutes(true);
    };
    $('join-group-btn').onclick = function () {
      var code = TrailGroups.normalize($('group-code').value);
      if (!TrailGroups.valid(code)) return _this6.toast('Enter the group code your friend shared, e.g. JKL-7K3QX9PM', 'danger');
      setGroup(code);
      _this6.toast('Joined group ' + code);
    };
    $('new-group-btn').onclick = function () {
      if (_this6.groupCode() && !confirm('Leave the current group and create a new one?')) return;
      setGroup(TrailGroups.generate());
      _this6.toast('New group created. Share the code with your friends.');
    };
    $('leave-group-btn').onclick = function () {
      if (!_this6.groupCode() || !confirm('Leave this group? Your saved trails stay on this phone.')) return;
      setGroup('');
    };
    $('share-group-btn').onclick = function () {
      return _this6.shareGroupCode();
    };
    $('voice-lang').value = TrailVoice.lang();
    $('voice-lang').onchange = function () {
      return localStorage.setItem('jkl_voice_lang', $('voice-lang').value);
    };
    $('voice-test-btn').onclick = function () {
      return TrailVoice.say('left');
    };
    this.renderGroupStatus();
    this.map.on('click', function (e) {
      if (!_this6.choosingDestination) return;
      _this6.setDestination(e.latlng.lat, e.latlng.lng);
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
    var _this7 = this;
    return _asyncToGenerator(_regenerator().m(function _callee5() {
      var name;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            if (!_this7.track.recording) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2, _this7.toast('Stop recording before sharing', 'muted'));
          case 1:
            if (!(_this7.track.points.length < 2)) {
              _context5.n = 2;
              break;
            }
            return _context5.a(2, _this7.toast('Record or draw a trail first', 'muted'));
          case 2:
            name = prompt('Trail name', 'My trail');
            if (!(name === null)) {
              _context5.n = 3;
              break;
            }
            return _context5.a(2);
          case 3:
            _context5.n = 4;
            return _this7.shareRoute(_this7.makeRoute(name, _this7.track.points));
          case 4:
            return _context5.a(2);
        }
      }, _callee5);
    }))();
  },
  shareRoute: function shareRoute(route) {
    var _this8 = this;
    return _asyncToGenerator(_regenerator().m(function _callee6() {
      var gpx, filename, fs, share, result, file, url, a, _t3;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            gpx = _this8.routeGpx(route);
            filename = (route.name.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 60) || 'trail') + '.gpx';
            _context6.p = 1;
            if (!NATIVE) {
              _context6.n = 4;
              break;
            }
            fs = nativePlugin('Filesystem'), share = nativePlugin('Share');
            if (!(fs && share)) {
              _context6.n = 4;
              break;
            }
            _context6.n = 2;
            return fs.writeFile({
              path: 'shared-trails/' + Date.now() + '-' + filename,
              data: gpx,
              directory: 'CACHE',
              encoding: 'utf8',
              recursive: true
            });
          case 2:
            result = _context6.v;
            _context6.n = 3;
            return share.share({
              title: route.name,
              url: result.uri,
              dialogTitle: 'Share trail'
            });
          case 3:
            return _context6.a(2);
          case 4:
            file = new File([gpx], filename, {
              type: 'application/gpx+xml'
            });
            if (!(navigator.canShare && navigator.canShare({
              files: [file]
            }))) {
              _context6.n = 6;
              break;
            }
            _context6.n = 5;
            return navigator.share({
              files: [file],
              title: route.name
            });
          case 5:
            return _context6.a(2);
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
            _this8.toast('GPX downloaded. Send the file to another user.');
            _context6.n = 8;
            break;
          case 7:
            _context6.p = 7;
            _t3 = _context6.v;
            if (!/cancel|dismiss/i.test(String(_t3.message || _t3))) _this8.toast('Could not share trail: ' + (_t3.message || _t3), 'danger');
          case 8:
            return _context6.a(2);
        }
      }, _callee6, null, [[1, 7]]);
    }))();
  },
  importRoute: function importRoute(file) {
    var _this9 = this;
    return _asyncToGenerator(_regenerator().m(function _callee7() {
      var doc, segments, routes, groups, nodes, points, name, _t4, _t5;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            _context7.p = 0;
            if (!(file.size > 15 * 1024 * 1024)) {
              _context7.n = 1;
              break;
            }
            throw new Error('GPX file is too large');
          case 1:
            _t4 = new DOMParser();
            _context7.n = 2;
            return file.text();
          case 2:
            doc = _t4.parseFromString.call(_t4, _context7.v, 'application/xml');
            if (!(doc.querySelector('parsererror') || doc.documentElement.localName !== 'gpx')) {
              _context7.n = 3;
              break;
            }
            throw new Error('Choose a valid GPX file');
          case 3:
            segments = Array.from(doc.getElementsByTagNameNS('*', 'trkseg'));
            routes = Array.from(doc.getElementsByTagNameNS('*', 'rte'));
            groups = segments.length ? segments : routes;
            if (!(groups.length !== 1)) {
              _context7.n = 4;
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
              _context7.n = 5;
              break;
            }
            throw new Error('GPX needs at least two valid points');
          case 5:
            name = prompt('Trail name', file.name.replace(/\.gpx$/i, ''));
            if (!(name === null)) {
              _context7.n = 6;
              break;
            }
            return _context7.a(2);
          case 6:
            if (_this9.addLocalRoute(_this9.makeRoute(name, points))) {
              _this9.toast('Trail imported');
              _this9.switchTab('community');
            }
            _context7.n = 8;
            break;
          case 7:
            _context7.p = 7;
            _t5 = _context7.v;
            _this9.toast('Import failed: ' + (_t5.message || _t5), 'danger');
          case 8:
            return _context7.a(2);
        }
      }, _callee7, null, [[0, 7]]);
    }))();
  },
  renderRoutes: function renderRoutes() {
    var _this0 = this;
    var label = $('destination-label');
    label.textContent = this.destination ? 'Destination: ' + this.destination.lat.toFixed(4) + ', ' + this.destination.lng.toFixed(4) + ' (within 1 km)' : 'All trails, shortest first. Choose a destination to filter.';
    var all = this.routes.map(function (r) {
      return _objectSpread(_objectSpread({}, r), {}, {
        source: 'Saved'
      });
    }).concat(this.communityRoutes.map(function (r) {
      return _objectSpread(_objectSpread({}, r), {}, {
        source: _this0.groupCode() ? 'Group' : 'Community'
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
        text: (i === 0 && _this0.destination ? 'Shortest matching trail · ' : '') + (meters / 1000).toFixed(2) + ' km · ' + (r.author ? 'by ' + r.author : r.source)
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
        return _this0.startFollowing(r);
      }), button('Share GPX', function () {
        return _this0.shareRoute(r);
      }));
      if (r.source !== 'Saved') actions.append(button('Save', function () {
        if (_this0.addLocalRoute(_this0.makeRoute(r.name, r.points))) _this0.toast('Trail saved');
      }));else actions.append(button('Delete', function () {
        if (!confirm('Delete this saved trail?')) return;
        var old = _this0.routes;
        _this0.routes = _this0.routes.filter(function (x) {
          return x.id !== r.id;
        });
        if (!_this0.persistRoutes()) _this0.routes = old;
        _this0.renderRoutes();
      }));
      card.append(actions);
      list.append(card);
    });
  },
  groupCode: function groupCode() {
    var code = TrailGroups.normalize(localStorage.getItem('jkl_group'));
    return TrailGroups.valid(code) ? code : '';
  },
  renderGroupStatus: function renderGroupStatus() {
    var code = this.groupCode();
    $('group-status').textContent = code ? 'In group ' + code + '. Publish puts your trail here for your friends.' : 'Not in a group. Create one and share the code, or join with a friend\'s code.';
  },
  shareGroupCode: function shareGroupCode() {
    var _this1 = this;
    return _asyncToGenerator(_regenerator().m(function _callee8() {
      var code, text, share, _t6;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            code = _this1.groupCode();
            if (code) {
              _context8.n = 1;
              break;
            }
            return _context8.a(2, _this1.toast('Create or join a group first', 'muted'));
          case 1:
            text = 'Join my JKL Trekker group: open Settings → Friends group, enter ' + code + ' and tap Join group.';
            share = nativePlugin('Share');
            _context8.p = 2;
            if (!share) {
              _context8.n = 4;
              break;
            }
            _context8.n = 3;
            return share.share({
              title: 'JKL Trekker group',
              text: text,
              dialogTitle: 'Share group code'
            });
          case 3:
            _context8.n = 8;
            break;
          case 4:
            if (!navigator.share) {
              _context8.n = 6;
              break;
            }
            _context8.n = 5;
            return navigator.share({
              title: 'JKL Trekker group',
              text: text
            });
          case 5:
            _context8.n = 8;
            break;
          case 6:
            _context8.n = 7;
            return navigator.clipboard.writeText(code);
          case 7:
            _this1.toast('Group code copied');
          case 8:
            _context8.n = 10;
            break;
          case 9:
            _context8.p = 9;
            _t6 = _context8.v;
          case 10:
            return _context8.a(2);
        }
      }, _callee8, null, [[2, 9]]);
    }))();
  },
  trailApiUrl: function trailApiUrl() {
    if (NATIVE) {
      var base = localStorage.getItem('jkl_server_url');
      if (!base) throw new Error('Join a friends group in Settings first');
      return base + '/api/trails';
    }
    return new URL('api/trails', location.href).href;
  },
  trailRequest: function trailRequest(method, data) {
    var _this10 = this;
    return _asyncToGenerator(_regenerator().m(function _callee9() {
      var url, http, _response, response;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            url = _this10.trailApiUrl();
            if (!NATIVE) {
              _context9.n = 4;
              break;
            }
            http = nativePlugin('CapacitorHttp');
            if (http) {
              _context9.n = 1;
              break;
            }
            throw new Error('Native network support is unavailable');
          case 1:
            _context9.n = 2;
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
            _response = _context9.v;
            if (!(_response.status < 200 || _response.status >= 300)) {
              _context9.n = 3;
              break;
            }
            throw new Error('Server returned ' + _response.status);
          case 3:
            return _context9.a(2, _response.data);
          case 4:
            _context9.n = 5;
            return fetch(url, {
              method: method,
              headers: {
                'Content-Type': 'application/json'
              },
              body: data === undefined ? undefined : JSON.stringify(data)
            });
          case 5:
            response = _context9.v;
            if (response.ok) {
              _context9.n = 6;
              break;
            }
            throw new Error('Server returned ' + response.status);
          case 6:
            return _context9.a(2, response.json());
        }
      }, _callee9);
    }))();
  },
  publishCurrentRoute: function publishCurrentRoute() {
    var _this11 = this;
    return _asyncToGenerator(_regenerator().m(function _callee0() {
      var group, name, route, _t7;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            if (!(_this11.track.recording || _this11.track.points.length < 2)) {
              _context0.n = 1;
              break;
            }
            return _context0.a(2, _this11.toast('Stop recording and create a trail first', 'muted'));
          case 1:
            group = _this11.groupCode();
            if (!(!group && !localStorage.getItem('jkl_server_url') && NATIVE)) {
              _context0.n = 2;
              break;
            }
            _this11.toast('Join or create a friends group in Settings first', 'muted');
            return _context0.a(2, _this11.switchTab('profile'));
          case 2:
            name = prompt('Trail name for your friends', 'My trail');
            if (!(name === null)) {
              _context0.n = 3;
              break;
            }
            return _context0.a(2);
          case 3:
            if (confirm('Publish this trail with its GPS coordinates to ' + (group ? 'group ' + group : 'the trail server') + '?')) {
              _context0.n = 4;
              break;
            }
            return _context0.a(2);
          case 4:
            route = _this11.makeRoute(name, TrailRoutes.sample(_this11.track.points));
            _context0.p = 5;
            if (!group) {
              _context0.n = 7;
              break;
            }
            _context0.n = 6;
            return TrailGroups.publish(group, route, localStorage.getItem('jkl_author'));
          case 6:
            _context0.n = 8;
            break;
          case 7:
            _context0.n = 8;
            return _this11.trailRequest('POST', {
              name: route.name,
              points: route.points
            });
          case 8:
            _this11.toast('Trail published');
            _this11.switchTab('community');
            _this11.loadCommunityRoutes();
            _context0.n = 10;
            break;
          case 9:
            _context0.p = 9;
            _t7 = _context0.v;
            _this11.toast('Publish failed: ' + (_t7.message || _t7), 'danger');
          case 10:
            return _context0.a(2);
        }
      }, _callee0, null, [[5, 9]]);
    }))();
  },
  loadCommunityRoutes: function loadCommunityRoutes() {
    var _arguments = arguments,
      _this12 = this;
    return _asyncToGenerator(_regenerator().m(function _callee1() {
      var notify, group, rows, _t8;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            notify = _arguments.length > 0 && _arguments[0] !== undefined ? _arguments[0] : false;
            _context1.p = 1;
            group = _this12.groupCode();
            if (!group) {
              _context1.n = 3;
              break;
            }
            _context1.n = 2;
            return TrailGroups.list(group);
          case 2:
            rows = _context1.v;
            _context1.n = 6;
            break;
          case 3:
            if (!(!NATIVE || localStorage.getItem('jkl_server_url'))) {
              _context1.n = 5;
              break;
            }
            _context1.n = 4;
            return _this12.trailRequest('GET');
          case 4:
            rows = _context1.v;
            _context1.n = 6;
            break;
          case 5:
            return _context1.a(2);
          case 6:
            if (Array.isArray(rows)) {
              _context1.n = 7;
              break;
            }
            throw new Error('Unexpected server response');
          case 7:
            _this12.communityRoutes = rows.filter(function (r) {
              return typeof r.name === 'string' && Array.isArray(r.points) && r.points.length > 1 && r.points.every(TrailRoutes.validPoint);
            });
            _this12.renderRoutes();
            if (notify) _this12.toast(group ? _this12.communityRoutes.length + (_this12.communityRoutes.length === 1 ? ' trail' : ' trails') + ' in your group' : 'Community trails refreshed');
            _context1.n = 9;
            break;
          case 8:
            _context1.p = 8;
            _t8 = _context1.v;
            if (notify) _this12.toast('Could not load group trails: ' + (_t8.message || _t8), 'muted');
          case 9:
            return _context1.a(2);
        }
      }, _callee1, null, [[1, 8]]);
    }))();
  },
  startFollowing: function startFollowing(route) {
    var _this13 = this;
    if (this.track.recording) return this.toast('Stop recording before following a trail', 'muted');
    if (!BgGeo && !navigator.geolocation) return this.toast('GPS is unavailable', 'danger');
    this.stopFollowing();
    this.followRoute = route;
    this.guide = TrailGuide.create(route.points);
    TrailVoice.say('start');
    this.routeLine.setLatLngs(route.points.map(function (p) {
      return [p.lat, p.lng];
    }));
    this.switchTab('trail');
    $('follow-panel').hidden = false;
    $('follow-status').textContent = 'Waiting for GPS…';
    $('follow-next').textContent = '';
    requestAnimationFrame(function () {
      var hud = document.querySelector('#trail-tab .trail-hud');
      if (hud) $('follow-panel').style.top = hud.offsetTop + hud.offsetHeight + 8 + 'px';
      _this13.mapTrail.invalidateSize();
      if (_this13.followRoute === route) _this13.mapTrail.fitBounds(_this13.routeLine.getBounds(), {
        padding: [35, 70]
      });
    });
    var update = function update(pos) {
      if (!_this13.followRoute) return;
      var fix = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      if (!TrailRoutes.validPoint(fix)) return;
      _this13.followMarker.setLatLng([fix.lat, fix.lng]).addTo(_this13.mapTrail);
      _this13.mapTrail.panTo([fix.lat, fix.lng]);
      var p = TrailRoutes.progress(route.points, fix);
      if (!p) return;
      var heading = Math.round(TrailRoutes.bearing(fix, p.next)) % 360;
      var cue = TrailGuide.update(_this13.guide, p, Date.now());
      $('follow-next').textContent = cue.text;
      $('follow-next').classList.toggle('warn', cue.warn);
      $('follow-status').textContent = (p.offRoute > 50 ? 'Off route · ' + Math.round(p.offRoute) + ' m away · ' : 'On route · ') + (p.remaining / 1000).toFixed(2) + ' km remaining · heading ' + heading + '°';
    };
    var onError = function onError(err) {
      $('follow-status').textContent = err.code === 1 ? 'Location permission denied' : 'Waiting for a GPS fix…';
      if (err.code === 1) _this13.stopFollowing(false);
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
        if (session !== _this13.followSession) return;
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
        if (session !== _this13.followSession) BgGeo.removeWatcher({
          id: id
        });else _this13.followWatch = id;
      }).catch(function () {
        if (session === _this13.followSession) {
          _this13.stopFollowing();
          _this13.toast('Could not start GPS guidance', 'danger');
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
    this.guide = null;
    TrailVoice.stop();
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
  if (!NATIVE || !Capacitor.isPluginAvailable(name)) return null;
  if (typeof Capacitor.registerPlugin === 'function') return Capacitor.registerPlugin(name);
  var target = Capacitor.Plugins && Capacitor.Plugins[name];
  if (!target) return null;
  var wrapper = {};
  Object.keys(target).forEach(function (key) {
    var fn = target[key];
    wrapper[key] = typeof fn !== 'function' ? fn : function () {
      try {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        return Promise.resolve(fn.apply(target, args));
      } catch (e) {
        return Promise.reject(e);
      }
    };
  });
  return wrapper;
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
      var _init = _asyncToGenerator(_regenerator().m(function _callee10() {
        var _t9;
        return _regenerator().w(function (_context10) {
          while (1) switch (_context10.p = _context10.n) {
            case 0:
              _context10.p = 0;
              this.setupUI();
              this.initMaps();
              this.setupTrails();
              _context10.n = 1;
              return this.loadData();
            case 1:
              this.restoreTrack();
              this.updateNetStatus();
              this.registerServiceWorker();
              _context10.n = 3;
              break;
            case 2:
              _context10.p = 2;
              _t9 = _context10.v;
              console.error(_t9);
              this.toast('Something went wrong while loading: ' + _t9.message, 'danger');
            case 3:
              _context10.p = 3;
              $('loading').style.display = 'none';
              this.map && this.map.invalidateSize();
              return _context10.f(3);
            case 4:
              return _context10.a(2);
          }
        }, _callee10, this, [[0, 2, 3, 4]]);
      }));
      function init() {
        return _init.apply(this, arguments);
      }
      return init;
    }()
  }, {
    key: "setupUI",
    value: function setupUI() {
      var _this14 = this;
      document.querySelectorAll('.tab-btn').forEach(function (btn) {
        return btn.addEventListener('click', function () {
          return _this14.switchTab(btn.dataset.tab);
        });
      });
      $('gps-btn').onclick = function () {
        return _this14.centerOnLocation();
      };
      $('district-select').onchange = function () {
        return _this14.applyFilters(true);
      };
      $('elev-min-slider').oninput = function () {
        return _this14.applyFilters(false);
      };
      $('record-btn').onclick = function () {
        return _this14.track.recording ? _this14.stopRecording() : _this14.startRecording();
      };
      $('draw-btn').onclick = function () {
        return _this14.toggleDrawing();
      };
      $('undo-btn').onclick = function () {
        return _this14.undoPoint();
      };
      $('clear-btn').onclick = function () {
        return _this14.clearTrack();
      };
      $('gpx-btn').onclick = function () {
        return _this14.exportGPX();
      };
      window.addEventListener('online', function () {
        _this14.updateNetStatus();
        _this14.toast('Back online');
      });
      window.addEventListener('offline', function () {
        _this14.updateNetStatus();
        _this14.toast('Offline — map, peaks and tracking still work', 'muted');
      });
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && (_this14.track.recording || _this14.followRoute)) _this14.requestWakeLock();
      });
    }
  }, {
    key: "switchTab",
    value: function switchTab(name) {
      var _this15 = this;
      document.querySelectorAll('.tab-content, .tab-btn').forEach(function (n) {
        return n.classList.remove('active');
      });
      $("".concat(name, "-tab")).classList.add('active');
      document.querySelector("[data-tab=\"".concat(name, "\"]")).classList.add('active');
      requestAnimationFrame(function () {
        _this15.map.invalidateSize();
        _this15.mapTrail.invalidateSize();
        if (name === 'trail' && !_this15.trailViewSet) {
          _this15.trailViewSet = true;
          if (_this15.track.points.length > 1) _this15.mapTrail.fitBounds(_this15.trackLine.getBounds(), {
            padding: [40, 40]
          });else if (_this15.regionBounds) _this15.mapTrail.fitBounds(_this15.regionBounds);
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
        _this16 = this;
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
        if (_this16.track.drawing) _this16.addPoint({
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
      var _this17 = this;
      var loaded = false,
        errors = 0;
      var topo = layers['Topo'];
      var fallback = function fallback() {
        if (loaded || !map.hasLayer(topo)) return;
        map.removeLayer(topo);
        layers['Streets'].addTo(map);
        _this17.toast('Terrain tiles are slow. Trying street maps.', 'muted');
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
      var _loadData = _asyncToGenerator(_regenerator().m(function _callee11() {
        var getData, _yield$Promise$allSet, _yield$Promise$allSet2, peaksRes, bRes, names;
        return _regenerator().w(function (_context11) {
          while (1) switch (_context11.n) {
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
              _context11.n = 1;
              return Promise.allSettled([getData('data/peaks.json'), getData('data/boundaries.json')]);
            case 1:
              _yield$Promise$allSet = _context11.v;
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
              return _context11.a(2);
          }
        }, _callee11, this);
      }));
      function loadData() {
        return _loadData.apply(this, arguments);
      }
      return loadData;
    }()
  }, {
    key: "applyFilters",
    value: function applyFilters(zoomToDistrict) {
      var _this18 = this;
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
          if (sel && zoomToDistrict) _this18.map.fitBounds(layer.getBounds(), {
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
      var _this19 = this;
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
          _this19.map.closePopup();
          _this19.setDestination(p.latitude, p.longitude);
        }
      })])]));
      return box;
    }
  }, {
    key: "renderPeaks",
    value: function renderPeaks(peaks) {
      var _this20 = this;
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
            return _this20.popupFor(p);
          }).bindTooltip("".concat(fmtInt(p.elevation), " m"), {
            permanent: false,
            direction: 'right',
            className: 'peak-label'
          });
          m.addTo(_this20.peakLayer);
          _this20.markersById.set(p.id, m);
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
            return _this20.showPeak(p);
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
      var _this21 = this;
      this.switchTab('map');
      setTimeout(function () {
        var map = _this21.map,
          ll = [p.latitude, p.longitude];
        map.invalidateSize();
        map.setView(ll, 13, {
          animate: false
        });
        if (_this21.selectedPeakMarker) map.removeLayer(_this21.selectedPeakMarker);
        _this21.selectedPeakMarker = L.marker(ll, {
          icon: L.divIcon({
            className: 'sel-peak',
            html: '<div class="sel-peak-pin"></div>',
            iconSize: [28, 28],
            iconAnchor: [14, 14]
          }),
          zIndexOffset: 1000
        }).addTo(map);
        _this21.selectedPeakMarker.bindTooltip(fmtInt(p.elevation) + ' m', {
          permanent: true,
          direction: 'bottom',
          offset: [0, 14],
          className: 'sel-peak-label'
        });
        var m = _this21.markersById.get(p.id);
        if (m) m.openPopup();else L.popup().setLatLng(ll).setContent(_this21.popupFor(p)).openOn(map);
      }, 120);
    }
  }, {
    key: "centerOnLocation",
    value: function centerOnLocation() {
      var _this22 = this;
      this.toast('Finding your location…');
      getPosition().then(function (pos) {
        var ll = [pos.coords.latitude, pos.coords.longitude];
        if (!_this22.meMarker) {
          _this22.meCircle = L.circle(ll, {
            radius: pos.coords.accuracy,
            color: '#3b82f6',
            weight: 1,
            fillOpacity: 0.15
          }).addTo(_this22.map);
          _this22.meMarker = L.circleMarker(ll, {
            radius: 7,
            color: '#fff',
            weight: 2,
            fillColor: '#3b82f6',
            fillOpacity: 1
          }).addTo(_this22.map);
        } else {
          _this22.meMarker.setLatLng(ll);
          _this22.meCircle.setLatLng(ll).setRadius(pos.coords.accuracy);
        }
        _this22.map.flyTo(ll, 13);
        var alt = pos.coords.altitude != null ? " \xB7 ".concat(fmtInt(pos.coords.altitude), " m") : '';
        _this22.meMarker.bindPopup("You are here (\xB1".concat(fmtInt(pos.coords.accuracy), " m").concat(alt, ")")).openPopup();
      }).catch(function (e) {
        return _this22.toast(e.code === 1 ? 'Location permission denied' : 'Could not get your location', 'danger');
      });
    }
  }, {
    key: "startRecording",
    value: function startRecording() {
      var _this23 = this;
      if (!BgGeo && !navigator.geolocation) return this.toast('GPS not supported on this device', 'danger');
      this.stopFollowing();
      if (this.track.drawing) this.toggleDrawing();
      this.track.recording = true;
      this.track.startedAt = Date.now();
      var session = ++this.recordSession;
      $('record-btn').textContent = '■ Stop';
      $('record-btn').classList.add('recording');
      this.timer = setInterval(function () {
        return _this23.updateStats();
      }, 1000);
      if (BgGeo) {
        BgGeo.addWatcher({
          backgroundTitle: 'JKL Trekker is recording your track',
          backgroundMessage: 'Tap to open the app. Stop recording to end tracking.',
          requestPermissions: true,
          stale: false,
          distanceFilter: 5
        }, function (loc, err) {
          if (session !== _this23.recordSession) return;
          if (err) return _this23.onNativeGpsError(err);
          _this23.onGpsFix({
            coords: {
              latitude: loc.latitude,
              longitude: loc.longitude,
              accuracy: loc.accuracy,
              altitude: loc.altitude
            },
            timestamp: loc.time || Date.now()
          });
        }).then(function (id) {
          if (session !== _this23.recordSession) BgGeo.removeWatcher({
            id: id
          }).catch(function () {});else _this23.track.watchId = id;
        }).catch(function () {
          if (session === _this23.recordSession) {
            _this23.stopRecording();
            _this23.toast('Could not start GPS recording', 'danger');
          }
        });
        this.toast('Recording — keeps going with the screen off or in other apps.');
        return;
      }
      this.track.watchId = navigator.geolocation.watchPosition(function (pos) {
        return _this23.onGpsFix(pos);
      }, function (err) {
        return _this23.onGpsError(err);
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
      var _requestWakeLock = _asyncToGenerator(_regenerator().m(function _callee12() {
        var _t0;
        return _regenerator().w(function (_context12) {
          while (1) switch (_context12.p = _context12.n) {
            case 0:
              _context12.p = 0;
              if (!('wakeLock' in navigator)) {
                _context12.n = 2;
                break;
              }
              _context12.n = 1;
              return navigator.wakeLock.request('screen');
            case 1:
              this.wakeLock = _context12.v;
            case 2:
              _context12.n = 4;
              break;
            case 3:
              _context12.p = 3;
              _t0 = _context12.v;
            case 4:
              return _context12.a(2);
          }
        }, _callee12, this, [[0, 3]]);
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
      var _this24 = this;
      if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
      navigator.serviceWorker.register('service-worker.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          nw && nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              _this24.toast('A new version is ready — reopen the app to update');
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