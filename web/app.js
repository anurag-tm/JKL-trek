    'use strict';

    const CFG = window.APP_CONFIG;
    const $ = id => document.getElementById(id);
    const TRACK_KEY = 'jkl_track_v2';

    // Running inside the Android app (Capacitor)? Then use native plugins when present.
    const NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
    // The app has no bundler, so @capacitor/core's registerPlugin is usually missing. Fall back to the
    // plugin objects Capacitor Android injects, and make every method return a Promise.
    const nativePlugin = name => {
        if (!NATIVE || !Capacitor.isPluginAvailable(name)) return null;
        if (typeof Capacitor.registerPlugin === 'function') return Capacitor.registerPlugin(name);
        const target = Capacitor.Plugins && Capacitor.Plugins[name];
        if (!target) return null;
        const wrapper = {};
        Object.keys(target).forEach(key => {
            const fn = target[key];
            wrapper[key] = typeof fn !== 'function' ? fn : (...args) => {
                try { return Promise.resolve(fn.apply(target, args)); } catch (e) { return Promise.reject(e); }
            };
        });
        return wrapper;
    };
    const BgGeo = nativePlugin('BackgroundGeolocation');          // GPS that keeps running with the screen off

    /* ---------- small helpers ---------- */
    function el(tag, props = {}, children = []) {
        const node = document.createElement(tag);
        for (const [k, v] of Object.entries(props)) {
            if (k === 'class') node.className = v;
            else if (k === 'text') node.textContent = v;
            else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
            else node.setAttribute(k, v);
        }
        for (const c of [].concat(children)) if (c) node.append(c);
        return node;
    }
    const fmtInt = n => Math.round(n).toLocaleString('en-IN');
    function haversine(a, b) {
        const R = 6371e3, rad = Math.PI / 180;
        const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
        const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
        return 2 * R * Math.asin(Math.sqrt(h));
    }
    function fmtDuration(ms) {
        const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
        return h ? `${h}:${String(m).padStart(2, '0')}` : `${m}:${String(s % 60).padStart(2, '0')}`;
    }
    function getPosition(timeout = 15000) {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) return reject(new Error('GPS not supported'));
            navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout, maximumAge: 60000 });
        });
    }

    class JKTrekApp {
        constructor() {
            this.peaks = [];
            this.peakLayer = null;
            this.markersById = new Map();
            this.boundaryLayer = null;
            this.track = { points: [], startedAt: null, elapsedMs: 0, recording: false, drawing: false, watchId: null };
            this.recordSession = 0;
            this.wakeLock = null;
            this.meMarker = null;
            this.meCircle = null;
        }

        async init() {
            try {
                this.setupUI();
                this.initMaps();
                this.setupTrails();
                await this.loadData();
                this.restoreTrack();
                this.updateNetStatus();
                this.registerServiceWorker();
            } catch (e) {
                console.error(e);
                this.toast('Something went wrong while loading: ' + e.message, 'danger');
            } finally {
                $('loading').style.display = 'none';
                this.map && this.map.invalidateSize();
            }
        }

        /* ---------- UI wiring ---------- */
        setupUI() {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => this.switchTab(btn.dataset.tab)));
            $('gps-btn').onclick = () => this.centerOnLocation();
            $('district-select').onchange = () => this.applyFilters(true);
            $('elev-min-slider').oninput = () => this.applyFilters(false);

            $('record-btn').onclick = () => this.track.recording ? this.stopRecording() : this.startRecording();
            $('draw-btn').onclick = () => this.toggleDrawing();
            $('undo-btn').onclick = () => this.undoPoint();
            $('clear-btn').onclick = () => this.clearTrack();
            $('gpx-btn').onclick = () => this.exportGPX();

            window.addEventListener('online', () => { this.updateNetStatus(); this.toast('Back online'); });
            window.addEventListener('offline', () => { this.updateNetStatus(); this.toast('Offline — map, peaks and tracking still work', 'muted'); });
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible' && (this.track.recording || this.followRoute)) this.requestWakeLock();
            });
        }

        switchTab(name) {
            document.querySelectorAll('.tab-content, .tab-btn').forEach(n => n.classList.remove('active'));
            $(`${name}-tab`).classList.add('active');
            document.querySelector(`[data-tab="${name}"]`).classList.add('active');
            requestAnimationFrame(() => {
                this.map.invalidateSize();
                this.mapTrail.invalidateSize();
                // A hidden map has no size, so set the Track view the first time it is shown.
                if (name === 'trail' && !this.trailViewSet) {
                    this.trailViewSet = true;
                    if (this.track.points.length > 1) this.mapTrail.fitBounds(this.trackLine.getBounds(), { padding: [40, 40] });
                    else if (this.regionBounds) this.mapTrail.fitBounds(this.regionBounds);
                }
            });
            if (name === 'community') { this.renderRoutes(); this.loadCommunityRoutes(); }
        }

        toast(msg, type = 'accent') {
            const t = el('div', { class: `toast ${type}`, text: msg });
            $('toast-container').append(t);
            setTimeout(() => t.remove(), 4000);
        }

        updateNetStatus() {
            $('net-dot').classList.toggle('off', !navigator.onLine);
            $('net-dot').title = navigator.onLine ? 'Online' : 'Offline';
        }

        /* ---------- maps ---------- */
        baseLayers() {
            return {
                'Satellite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                    maxZoom: 18, attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics'
                }),
                'Topo': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
                    maxZoom: 17, subdomains: 'abc',
                    attribution: '&copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)'
                }),
                'Streets': L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
                })
            };
        }

        initMaps() {
            const view = [CFG.mapCenter, CFG.mapZoom];

            const base = this.baseLayers();
            this.map = L.map('map', { zoomControl: false }).setView(...view);
            base['Topo'].addTo(this.map);
            this.watchTopo(this.map, base);
            L.control.zoom({ position: 'topleft' }).addTo(this.map);
            L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(this.map);
            this.peakLayer = L.layerGroup().addTo(this.map);
            this.layerControl = L.control.layers(base, { 'Peaks': this.peakLayer }, { position: 'topright' }).addTo(this.map);

            const baseTrail = this.baseLayers();
            this.mapTrail = L.map('map-trail', { zoomControl: false }).setView(...view);
            baseTrail['Topo'].addTo(this.mapTrail);
            this.watchTopo(this.mapTrail, baseTrail);
            L.control.layers(baseTrail, null, { position: 'topright' }).addTo(this.mapTrail);
            L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(this.mapTrail);
            this.trackLine = L.polyline([], { color: '#10b981', weight: 4 }).addTo(this.mapTrail);
            this.trackEnd = L.circleMarker([0, 0], { radius: 6, color: '#fff', weight: 2, fillColor: '#10b981', fillOpacity: 1 });
            this.mapTrail.on('click', e => {
                if (this.track.drawing) this.addPoint({ lat: e.latlng.lat, lng: e.latlng.lng, ele: null, time: null });
            });
        }

        watchTopo(map, layers) {
            let loaded = false, errors = 0;
            const topo = layers['Topo'];
            const fallback = () => {
                if (loaded || !map.hasLayer(topo)) return;
                map.removeLayer(topo);
                layers['Streets'].addTo(map);
                this.toast('Terrain tiles are slow. Trying street maps.', 'muted');
            };
            topo.on('tileload', () => { loaded = true; });
            topo.on('tileerror', () => { if (++errors >= 3) fallback(); });
            setTimeout(fallback, 10000);
        }

        async loadData() {
            const getData = url => Promise.race([
                fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
                new Promise((resolve, reject) => setTimeout(() => reject(new Error('Data loading timed out')), 8000))
            ]);
            const [peaksRes, bRes] = await Promise.allSettled([
                getData('data/peaks.json'),
                getData('data/boundaries.json')
            ]);

            if (bRes.status === 'fulfilled') {
                this.boundaryLayer = L.geoJSON(bRes.value, {
                    style: { color: '#10b981', weight: 1.5, fillOpacity: 0, opacity: 0.8 },
                    onEachFeature: (f, layer) => layer.bindTooltip(f.properties.name, { sticky: true })
                }).addTo(this.map);
                this.boundaryLayer.bringToBack();
                this.regionBounds = this.boundaryLayer.getBounds();
                this.map.fitBounds(this.regionBounds);
                this.layerControl.addOverlay(this.boundaryLayer, 'Districts');
                const names = bRes.value.features.map(f => f.properties.name).sort();
                names.forEach(n => $('district-select').add(new Option(n, n)));
            } else {
                this.toast('District boundaries could not be loaded', 'danger');
            }

            if (peaksRes.status === 'fulfilled') {
                this.peaks = peaksRes.value.filter(p =>
                    Number.isFinite(p.latitude) && Math.abs(p.latitude) <= 90 &&
                    Number.isFinite(p.longitude) && Math.abs(p.longitude) <= 180);
            } else {
                this.toast('Peak data could not be loaded', 'danger');
            }
            this.applyFilters(false);
        }

        applyFilters(zoomToDistrict) {
            const district = $('district-select').value;
            const minElev = Number($('elev-min-slider').value);
            $('elev-val').textContent = `${fmtInt(minElev)} m+`;

            if (this.boundaryLayer) {
                this.boundaryLayer.eachLayer(layer => {
                    const sel = layer.feature.properties.name === district;
                    layer.setStyle(!district ? { weight: 1.5, opacity: 0.8, fillOpacity: 0 }
                        : sel ? { weight: 3, opacity: 1, fillOpacity: 0.08, fillColor: '#10b981' }
                              : { weight: 1, opacity: 0.25, fillOpacity: 0 });
                    if (sel && zoomToDistrict) this.map.fitBounds(layer.getBounds(), { padding: [20, 20] });
                });
                if (!district && zoomToDistrict) this.map.fitBounds(this.regionBounds);
            }

            const list = this.peaks
                .filter(p => (!district || p.district === district) && p.elevation >= minElev)
                .sort((a, b) => b.elevation - a.elevation);
            this.renderPeaks(list);
        }

        popupFor(p) {
            const nav = `https://www.google.com/maps/dir/?api=1&destination=${p.latitude},${p.longitude}`;
            const box = el('div', {}, [
                el('div', { class: 'popup-title', text: p.name }),
                ...[['Elevation', `${fmtInt(p.elevation)} m`], ['District', p.district],
                    ['Altitude class', p.difficulty], ['Best season', p.season],
                    ['Coordinates', `${p.latitude.toFixed(4)}, ${p.longitude.toFixed(4)}`]]
                    .map(([k, v]) => el('div', { class: 'detail-line' }, [el('span', { text: k }), el('span', { text: v })])),
                el('div', { class: 'popup-actions' }, [
                    el('a', NATIVE ? { href: nav, text: 'Directions' } : { href: nav, target: '_blank', rel: 'noopener', text: 'Directions' }),
                    el('button', { class: 'secondary', text: 'Find trails', onclick: () => { this.map.closePopup(); this.setDestination(p.latitude, p.longitude); } })
                ])
            ]);
            return box;
        }

        renderPeaks(peaks) {
            this.peakLayer.clearLayers();
            this.markersById.clear();
            for (const p of peaks) {
                const m = L.circleMarker([p.latitude, p.longitude], {
                    radius: 7, color: '#020617', weight: 1.5, fillColor: '#10b981', fillOpacity: 0.95
                }).bindPopup(() => this.popupFor(p))
                  .bindTooltip(`${fmtInt(p.elevation)} m`, { permanent: false, direction: 'right', className: 'peak-label' });
                m.addTo(this.peakLayer);
                this.markersById.set(p.id, m);
            }

            $('peaks-count').textContent = `${peaks.length} peak${peaks.length === 1 ? '' : 's'}`;
            const list = $('peaks-list');
            list.replaceChildren(...peaks.map(p => el('button', { class: 'peak-card', onclick: () => this.showPeak(p) }, [
                el('div', { class: 'peak-name', text: p.name }),
                el('div', { class: 'peak-meta' }, [
                    el('span', { text: `🏔️ ${fmtInt(p.elevation)} m` }),
                    el('span', { text: `📍 ${p.district}` }),
                    el('span', { text: p.difficulty })
                ])
            ])));
            if (!peaks.length) list.append(el('p', { class: 'muted', text: 'No peaks match these filters. Try a lower elevation.' }));
        }

        showPeak(p) {
            this.switchTab('map');
            // Wait until the map tab is visible and sized, then jump straight to the summit.
            setTimeout(() => {
                const map = this.map, ll = [p.latitude, p.longitude];
                map.invalidateSize();
                map.setView(ll, 13, { animate: false });
                if (this.selectedPeakMarker) map.removeLayer(this.selectedPeakMarker);
                this.selectedPeakMarker = L.marker(ll, {
                    icon: L.divIcon({ className: 'sel-peak', html: '<div class="sel-peak-pin"></div>', iconSize: [28, 28], iconAnchor: [14, 14] }),
                    zIndexOffset: 1000
                }).addTo(map);
                this.selectedPeakMarker.bindTooltip(fmtInt(p.elevation) + ' m',
                    { permanent: true, direction: 'bottom', offset: [0, 14], className: 'sel-peak-label' });
                const m = this.markersById.get(p.id);
                if (m) m.openPopup(); else L.popup().setLatLng(ll).setContent(this.popupFor(p)).openOn(map);
            }, 120);
        }

        centerOnLocation() {
            this.toast('Finding your location…');
            getPosition().then(pos => {
                const ll = [pos.coords.latitude, pos.coords.longitude];
                if (!this.meMarker) {
                    this.meCircle = L.circle(ll, { radius: pos.coords.accuracy, color: '#3b82f6', weight: 1, fillOpacity: 0.15 }).addTo(this.map);
                    this.meMarker = L.circleMarker(ll, { radius: 7, color: '#fff', weight: 2, fillColor: '#3b82f6', fillOpacity: 1 }).addTo(this.map);
                } else {
                    this.meMarker.setLatLng(ll);
                    this.meCircle.setLatLng(ll).setRadius(pos.coords.accuracy);
                }
                this.map.flyTo(ll, 13);
                const alt = pos.coords.altitude != null ? ` · ${fmtInt(pos.coords.altitude)} m` : '';
                this.meMarker.bindPopup(`You are here (±${fmtInt(pos.coords.accuracy)} m${alt})`).openPopup();
            }).catch(e => this.toast(e.code === 1 ? 'Location permission denied' : 'Could not get your location', 'danger'));
        }

        /* ---------- track recording ---------- */
        startRecording() {
            if (!BgGeo && !navigator.geolocation) return this.toast('GPS not supported on this device', 'danger');
            this.stopFollowing();
            if (this.track.drawing) this.toggleDrawing();
            this.track.recording = true;
            this.track.startedAt = Date.now();
            const session = ++this.recordSession;
            $('record-btn').textContent = '■ Stop';
            $('record-btn').classList.add('recording');
            this.timer = setInterval(() => this.updateStats(), 1000);

            if (BgGeo) {
                BgGeo.addWatcher({
                    backgroundTitle: 'JKL Trekker is recording your track',
                    backgroundMessage: 'Tap to open the app. Stop recording to end tracking.',
                    requestPermissions: true,
                    stale: false,
                    distanceFilter: 5
                }, (loc, err) => {
                    if (session !== this.recordSession) return;
                    if (err) return this.onNativeGpsError(err);
                    this.onGpsFix({
                        coords: { latitude: loc.latitude, longitude: loc.longitude, accuracy: loc.accuracy, altitude: loc.altitude },
                        timestamp: loc.time || Date.now()
                    });
                }).then(id => {
                    if (session !== this.recordSession) BgGeo.removeWatcher({ id }).catch(() => {});
                    else this.track.watchId = id;
                }).catch(() => {
                    if (session === this.recordSession) {
                        this.stopRecording();
                        this.toast('Could not start GPS recording', 'danger');
                    }
                });
                this.toast('Recording — keeps going with the screen off or in other apps.');
                return;
            }

            this.track.watchId = navigator.geolocation.watchPosition(
                pos => this.onGpsFix(pos),
                err => this.onGpsError(err),
                { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 }
            );
            this.requestWakeLock();
            this.toast('Recording. Keep the screen on — phones pause GPS in background browser tabs.');
        }

        onGpsError(err) {
            if (err.code === 1) { this.toast('Location permission denied', 'danger'); return this.stopRecording(); }
            const now = Date.now();
            if (now - (this.lastGpsWarn || 0) > 30000) { this.lastGpsWarn = now; this.toast('Weak GPS signal — still trying…', 'muted'); }
        }

        onNativeGpsError(err) {
            if (err.code === 'NOT_AUTHORIZED') {
                this.stopRecording();
                if (confirm('JKL Trekker needs location permission to record tracks. Open settings now?')) BgGeo.openSettings();
            } else {
                this.onGpsError({ code: 2 });
            }
        }

        stopRecording() {
            this.recordSession++;
            if (this.track.recording && this.track.startedAt)
                this.track.elapsedMs += Date.now() - this.track.startedAt;
            this.track.startedAt = null;
            if (BgGeo) { if (this.track.watchId != null) BgGeo.removeWatcher({ id: this.track.watchId }); }
            else navigator.geolocation.clearWatch(this.track.watchId);
            this.track.watchId = null;
            clearInterval(this.timer);
            this.track.recording = false;
            $('record-btn').textContent = '● Record GPS';
            $('record-btn').classList.remove('recording');
            if (this.wakeLock) { this.wakeLock.release().catch(() => {}); this.wakeLock = null; }
            this.saveTrack();
            this.toast('Recording stopped and saved on this device');
        }

        async requestWakeLock() {
            try { if ('wakeLock' in navigator) this.wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* not critical */ }
        }

        onGpsFix(pos) {
            if (!this.track.recording) return;
            const c = pos.coords;
            if (c.accuracy > 50) return; // ignore poor fixes
            const pt = { lat: c.latitude, lng: c.longitude, ele: c.altitude, time: pos.timestamp };
            const last = this.track.points[this.track.points.length - 1];
            if (last && haversine(last, pt) < Math.max(5, c.accuracy / 2)) return; // jitter
            if (!last || this.mapTrail.getZoom() < 13) this.mapTrail.setView([pt.lat, pt.lng], 15);
            this.addPoint(pt, true);
        }

        toggleDrawing() {
            if (this.track.recording) return this.toast('Stop GPS recording first', 'muted');
            this.track.drawing = !this.track.drawing;
            $('draw-btn').classList.toggle('on', this.track.drawing);
            this.toast(this.track.drawing ? 'Draw mode: tap the map to add points' : 'Draw mode off');
            if (!this.track.drawing) this.saveTrack();
        }

        addPoint(pt, follow = false) {
            this.track.points.push(pt);
            this.redrawTrack();
            if (follow) this.mapTrail.panTo([pt.lat, pt.lng]);
            this.saveTrack();
        }

        undoPoint() {
            if (!this.track.points.length) return;
            this.track.points.pop();
            this.redrawTrack();
            this.saveTrack();
        }

        clearTrack() {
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

        redrawTrack() {
            const pts = this.track.points;
            this.trackLine.setLatLngs(pts.map(p => [p.lat, p.lng]));
            if (pts.length) {
                this.trackEnd.setLatLng([pts[pts.length - 1].lat, pts[pts.length - 1].lng]).addTo(this.mapTrail);
            } else {
                this.trackEnd.remove();
            }
            this.updateStats();
        }

        trackStats() {
            const pts = this.track.points;
            let dist = 0, gain = 0, lastEle = null;
            for (let i = 0; i < pts.length; i++) {
                if (i) dist += haversine(pts[i - 1], pts[i]);
                const e = pts[i].ele;
                if (e != null) {
                    if (lastEle != null && e - lastEle > 3) gain += e - lastEle; // 3 m threshold against GPS noise
                    if (lastEle == null || Math.abs(e - lastEle) > 3) lastEle = e;
                }
            }
            const last = pts[pts.length - 1];
            return { dist, gain, alt: last && last.ele != null ? last.ele : null };
        }

        updateStats() {
            const s = this.trackStats();
            $('st-dist').textContent = (s.dist / 1000).toFixed(2);
            $('st-gain').textContent = fmtInt(s.gain);
            $('st-alt').textContent = s.alt != null ? fmtInt(s.alt) : '–';
            const elapsed = this.track.elapsedMs + (this.track.startedAt && this.track.recording
                ? Date.now() - this.track.startedAt : 0);
            $('st-time').textContent = fmtDuration(Math.max(0, elapsed));
        }

        saveTrack() {
            try {
                const elapsedMs = this.track.elapsedMs + (this.track.startedAt && this.track.recording
                    ? Date.now() - this.track.startedAt : 0);
                localStorage.setItem(TRACK_KEY, JSON.stringify({ points: this.track.points, elapsedMs }));
            } catch (e) { this.toast('Could not save track: storage full', 'danger'); }
        }

        restoreTrack() {
            try {
                const saved = JSON.parse(localStorage.getItem(TRACK_KEY) || 'null');
                if (saved && Array.isArray(saved.points) && saved.points.length) {
                    this.track.points = saved.points;
                    this.track.elapsedMs = Number.isFinite(saved.elapsedMs) ? saved.elapsedMs : 0;
                    this.redrawTrack();
                }
            } catch (e) { /* corrupt data: ignore */ }
        }

        exportGPX() {
            const pts = this.track.points;
            if (pts.length < 2) return this.toast('Record or draw a track first', 'muted');
            const name = `JKL track ${new Date().toISOString().slice(0, 10)}`;
            const trkpts = pts.map(p => {
                let s = `      <trkpt lat="${p.lat.toFixed(6)}" lon="${p.lng.toFixed(6)}">`;
                if (p.ele != null) s += `<ele>${p.ele.toFixed(1)}</ele>`;
                if (p.time) s += `<time>${new Date(p.time).toISOString()}</time>`;
                return s + '</trkpt>';
            }).join('\n');
            const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="JKL Trekker" xmlns="http://www.topografix.com/GPX/1/1">
  <trk><name>${name}</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>`;
            const a = el('a', { href: URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' })), download: name.replace(/\s+/g, '_') + '.gpx' });
            document.body.append(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }

        registerServiceWorker() {
            if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
            navigator.serviceWorker.register('service-worker.js').then(reg => {
                reg.addEventListener('updatefound', () => {
                    const nw = reg.installing;
                    nw && nw.addEventListener('statechange', () => {
                        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                            this.toast('A new version is ready — reopen the app to update');
                        }
                    });
                });
            }).catch(e => console.warn('Service worker not registered', e));
        }
    }

    Object.assign(JKTrekApp.prototype, TrailUI);

    window.addEventListener('DOMContentLoaded', () => {
        if (typeof L === 'undefined') {
            $('loading').querySelector('p').textContent = 'Map library failed to load. Please reload.';
            return;
        }
        window.app = new JKTrekApp();
        window.app.init();
    });
