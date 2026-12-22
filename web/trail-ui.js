/* Trail library, GPX exchange, destination ranking and live GPS guidance. */
window.TrailUI = {
    setupTrails() {
        this.routes = [];
        this.communityRoutes = [];
        this.destination = null;
        this.followWatch = null;
        this.followNative = false;
        this.followSession = 0;
        this.followRoute = null;
        this.routeLine = L.polyline([], { color: '#38bdf8', weight: 5 }).addTo(this.mapTrail);
        this.followMarker = L.circleMarker([0, 0], {
            radius: 8, color: '#fff', weight: 2, fillColor: '#38bdf8', fillOpacity: 1
        });
        try {
            const saved = JSON.parse(localStorage.getItem('jkl_routes_v1') || '[]');
            if (Array.isArray(saved)) this.routes = saved.filter(r =>
                r && typeof r.id === 'string' && typeof r.name === 'string' &&
                Array.isArray(r.points) && r.points.length > 1 && r.points.every(TrailRoutes.validPoint));
        } catch (e) { this.toast('Could not read saved trails', 'danger'); }
        $('save-route-btn').onclick = () => this.saveCurrentRoute();
        $('share-track-btn').onclick = () => this.shareCurrentRoute();
        $('import-route-btn').onclick = () => $('gpx-input').click();
        $('gpx-input').onchange = async e => {
            const file = e.target.files[0];
            e.target.value = '';
            if (file) await this.importRoute(file);
        };
        $('choose-destination-btn').onclick = () => {
            this.choosingDestination = true;
            this.switchTab('map');
            this.toast('Tap the map to choose a destination');
        };
        $('clear-destination-btn').onclick = () => {
            this.destination = null;
            this.choosingDestination = false;
            this.renderRoutes();
        };
        $('refresh-routes-btn').onclick = () => this.loadCommunityRoutes(true);
        $('publish-track-btn').onclick = () => this.publishCurrentRoute();
        $('stop-follow-btn').onclick = () => this.stopFollowing();
        $('server-url').value = localStorage.getItem('jkl_server_url') || '';
        $('save-server-btn').onclick = () => {
            const value = $('server-url').value.trim().replace(/\/+$/, '');
            try {
                const url = new URL(value);
                if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
                localStorage.setItem('jkl_server_url', value);
                this.toast('Trail server saved');
            } catch (e) { this.toast('Enter a full server URL', 'danger'); }
        };
        this.map.on('click', e => {
            if (!this.choosingDestination) return;
            this.setDestination(e.latlng.lat, e.latlng.lng);
        });
        this.renderRoutes();
    },

    setDestination(lat, lng) {
        this.destination = { lat, lng };
        this.choosingDestination = false;
        this.switchTab('community');
        this.renderRoutes();
    },

    persistRoutes() {
        try {
            localStorage.setItem('jkl_routes_v1', JSON.stringify(this.routes));
            return true;
        } catch (e) {
            this.toast('Device storage is full. Trail could not be saved.', 'danger');
            return false;
        }
    },

    makeRoute(name, points) {
        return {
            id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10),
            name: name.trim().slice(0, 80) || 'Untitled trail',
            points: points.map(p => ({
                lat: p.lat, lng: p.lng,
                ele: Number.isFinite(p.ele) ? p.ele : null,
                time: Number.isFinite(p.time) ? p.time : null
            })),
            createdAt: Date.now()
        };
    },

    addLocalRoute(route) {
        this.routes.unshift(route);
        if (!this.persistRoutes()) { this.routes.shift(); return false; }
        this.renderRoutes();
        return true;
    },

    saveCurrentRoute() {
        if (this.track.recording) return this.toast('Stop recording before saving a trail', 'muted');
        if (this.track.points.length < 2) return this.toast('Record or draw a trail first', 'muted');
        const name = prompt('Trail name', 'My trail');
        if (name === null) return;
        if (this.addLocalRoute(this.makeRoute(name, this.track.points))) this.toast('Trail saved on this device');
    },

    routeGpx(route) {
        const points = route.points.map(p => {
            let s = '<trkpt lat="' + p.lat.toFixed(7) + '" lon="' + p.lng.toFixed(7) + '">';
            if (Number.isFinite(p.ele)) s += '<ele>' + p.ele.toFixed(1) + '</ele>';
            if (Number.isFinite(p.time) && !isNaN(new Date(p.time).getTime()))
                s += '<time>' + new Date(p.time).toISOString() + '</time>';
            return s + '</trkpt>';
        }).join('\n');
        const name = route.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<gpx version="1.1" creator="JKL Trekker" xmlns="http://www.topografix.com/GPX/1/1">' +
            '<trk><name>' + name + '</name><trkseg>' + points + '</trkseg></trk></gpx>';
    },

    async shareCurrentRoute() {
        if (this.track.recording) return this.toast('Stop recording before sharing', 'muted');
        if (this.track.points.length < 2) return this.toast('Record or draw a trail first', 'muted');
        const name = prompt('Trail name', 'My trail');
        if (name === null) return;
        await this.shareRoute(this.makeRoute(name, this.track.points));
    },

    async shareRoute(route) {
        const gpx = this.routeGpx(route);
        const filename = (route.name.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 60) || 'trail') + '.gpx';
        try {
            if (NATIVE) {
                const fs = nativePlugin('Filesystem'), share = nativePlugin('Share');
                if (fs && share) {
                    const result = await fs.writeFile({
                        path: 'shared-trails/' + Date.now() + '-' + filename,
                        data: gpx, directory: 'CACHE', encoding: 'utf8', recursive: true
                    });
                    await share.share({ title: route.name, url: result.uri, dialogTitle: 'Share trail' });
                    return;
                }
            }
            const file = new File([gpx], filename, { type: 'application/gpx+xml' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: route.name });
                return;
            }
            const url = URL.createObjectURL(file);
            const a = el('a', { href: url, download: filename });
            document.body.append(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            this.toast('GPX downloaded. Send the file to another user.');
        } catch (e) {
            if (!/cancel|dismiss/i.test(String(e.message || e))) this.toast('Could not share trail: ' + (e.message || e), 'danger');
        }
    },

    async importRoute(file) {
        try {
            if (file.size > 15 * 1024 * 1024) throw new Error('GPX file is too large');
            const doc = new DOMParser().parseFromString(await file.text(), 'application/xml');
            if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'gpx')
                throw new Error('Choose a valid GPX file');
            const segments = Array.from(doc.getElementsByTagNameNS('*', 'trkseg'));
            const routes = Array.from(doc.getElementsByTagNameNS('*', 'rte'));
            const groups = segments.length ? segments : routes;
            if (groups.length !== 1) throw new Error('Choose a GPX with one continuous track or route');
            const nodes = Array.from(groups[0].getElementsByTagNameNS('*', segments.length ? 'trkpt' : 'rtept'));
            const points = nodes.map(n => {
                const lat = n.getAttribute('lat'), lng = n.getAttribute('lon');
                const child = name => Array.from(n.children).find(c => c.localName === name);
                const ele = child('ele'), time = child('time');
                const h = ele ? Number(ele.textContent) : NaN;
                const t = time ? Date.parse(time.textContent) : NaN;
                return { lat: lat === null ? NaN : Number(lat), lng: lng === null ? NaN : Number(lng),
                    ele: Number.isFinite(h) ? h : null, time: Number.isFinite(t) ? t : null };
            });
            if (points.length < 2 || !points.every(TrailRoutes.validPoint)) throw new Error('GPX needs at least two valid points');
            const name = prompt('Trail name', file.name.replace(/\.gpx$/i, ''));
            if (name === null) return;
            if (this.addLocalRoute(this.makeRoute(name, points))) {
                this.toast('Trail imported');
                this.switchTab('community');
            }
        } catch (e) { this.toast('Import failed: ' + (e.message || e), 'danger'); }
    },

    renderRoutes() {
        const label = $('destination-label');
        label.textContent = this.destination
            ? 'Destination: ' + this.destination.lat.toFixed(4) + ', ' + this.destination.lng.toFixed(4) + ' (within 1 km)'
            : 'All trails, shortest first. Choose a destination to filter.';
        const all = this.routes.map(r => ({ ...r, source: 'Saved' }))
            .concat(this.communityRoutes.map(r => ({ ...r, source: 'Community' })));
        const ranked = TrailRoutes.nearby(all, this.destination);
        const list = $('route-list');
        list.replaceChildren();
        if (!ranked.length) {
            list.append(el('p', { class: 'muted', text: 'No matching trails. Import a GPX, save a recording, or refresh community trails.' }));
            return;
        }
        ranked.forEach(({ route: r, meters }, i) => {
            const card = el('div', { class: 'card-section' }, [
                el('div', { class: 'peak-name', text: r.name }),
                el('p', { class: 'muted', text: (i === 0 && this.destination ? 'Shortest matching trail · ' : '') +
                    (meters / 1000).toFixed(2) + ' km · ' + r.source })
            ]);
            const actions = el('div', { class: 'route-actions' });
            const button = (title, action) => el('button', { class: 'hud-btn', text: title, onclick: action });
            actions.append(button('Live follow', () => this.startFollowing(r)),
                button('Share GPX', () => this.shareRoute(r)));
            if (r.source === 'Community') actions.append(button('Save', () => {
                if (this.addLocalRoute(this.makeRoute(r.name, r.points))) this.toast('Trail saved');
            }));
            else actions.append(button('Delete', () => {
                if (!confirm('Delete this saved trail?')) return;
                const old = this.routes;
                this.routes = this.routes.filter(x => x.id !== r.id);
                if (!this.persistRoutes()) this.routes = old;
                this.renderRoutes();
            }));
            card.append(actions);
            list.append(card);
        });
    },

    trailApiUrl() {
        if (NATIVE) {
            const base = localStorage.getItem('jkl_server_url');
            if (!base) throw new Error('Set the trail server address in Settings first');
            return base + '/api/trails';
        }
        return new URL('api/trails', location.href).href;
    },

    async trailRequest(method, data) {
        const url = this.trailApiUrl();
        if (NATIVE) {
            const http = nativePlugin('CapacitorHttp');
            if (!http) throw new Error('Native network support is unavailable');
            const response = await http.request({
                url, method, data, headers: { 'Content-Type': 'application/json' }, responseType: 'json'
            });
            if (response.status < 200 || response.status >= 300) throw new Error('Server returned ' + response.status);
            return response.data;
        }
        const response = await fetch(url, {
            method, headers: { 'Content-Type': 'application/json' },
            body: data === undefined ? undefined : JSON.stringify(data)
        });
        if (!response.ok) throw new Error('Server returned ' + response.status);
        return response.json();
    },

    async publishCurrentRoute() {
        if (this.track.recording || this.track.points.length < 2)
            return this.toast('Stop recording and create a trail first', 'muted');
        const name = prompt('Public trail name', 'My trail');
        if (name === null) return;
        if (!confirm('Publish this trail, GPS coordinates and timestamps to the community?')) return;
        const route = this.makeRoute(name, TrailRoutes.sample(this.track.points));
        try {
            await this.trailRequest('POST', { name: route.name, points: route.points });
            this.toast('Trail published');
            this.switchTab('community');
        } catch (e) {
            this.toast('Publish failed: ' + (e.message || e), 'danger');
        }
    },

    async loadCommunityRoutes(notify = false) {
        try {
            const rows = await this.trailRequest('GET');
            if (!Array.isArray(rows)) throw new Error('Unexpected server response');
            this.communityRoutes = rows
                .filter(r => typeof r.name === 'string' && Array.isArray(r.points) &&
                    r.points.length > 1 && r.points.every(TrailRoutes.validPoint));
            this.renderRoutes();
            if (notify) this.toast('Community trails refreshed');
        } catch (e) {
            if (notify) this.toast('Community trails are unavailable on this server', 'muted');
        }
    },

    startFollowing(route) {
        if (this.track.recording) return this.toast('Stop recording before following a trail', 'muted');
        if (!BgGeo && !navigator.geolocation) return this.toast('GPS is unavailable', 'danger');
        this.stopFollowing();
        this.followRoute = route;
        this.routeLine.setLatLngs(route.points.map(p => [p.lat, p.lng]));
        this.switchTab('trail');
        $('follow-panel').hidden = false;
        $('follow-status').textContent = 'Waiting for GPS…';
        requestAnimationFrame(() => {
            this.mapTrail.invalidateSize();
            if (this.followRoute === route)
                this.mapTrail.fitBounds(this.routeLine.getBounds(), { padding: [35, 70] });
        });
        const update = pos => {
            if (!this.followRoute) return;
            const fix = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            if (!TrailRoutes.validPoint(fix)) return;
            this.followMarker.setLatLng([fix.lat, fix.lng]).addTo(this.mapTrail);
            this.mapTrail.panTo([fix.lat, fix.lng]);
            const p = TrailRoutes.progress(route.points, fix);
            if (!p) return;
            const heading = Math.round(TrailRoutes.bearing(fix, p.next)) % 360;
            $('follow-status').textContent = (p.offRoute > 50 ? 'Off route · ' + Math.round(p.offRoute) + ' m away · ' : 'On route · ') +
                (p.remaining / 1000).toFixed(2) + ' km remaining · next ' + heading + '°';
        };
        const onError = err => {
            $('follow-status').textContent = err.code === 1 ? 'Location permission denied' : 'Waiting for a GPS fix…';
            if (err.code === 1) this.stopFollowing(false);
        };
        if (BgGeo) {
            const session = ++this.followSession;
            this.followNative = true;
            BgGeo.addWatcher({
                backgroundTitle: 'JKL Trekker is following a trail',
                backgroundMessage: 'Open the app for live trail guidance.',
                requestPermissions: true, stale: false, distanceFilter: 5
            }, (loc, err) => {
                if (session !== this.followSession) return;
                if (err) return onError({ code: err.code === 'NOT_AUTHORIZED' ? 1 : 2 });
                update({ coords: { latitude: loc.latitude, longitude: loc.longitude } });
            }).then(id => {
                if (session !== this.followSession) BgGeo.removeWatcher({ id });
                else this.followWatch = id;
            }).catch(() => {
                if (session === this.followSession) {
                    this.stopFollowing();
                    this.toast('Could not start GPS guidance', 'danger');
                }
            });
        } else {
            this.followWatch = navigator.geolocation.watchPosition(update, onError,
                { enableHighAccuracy: true, maximumAge: 3000, timeout: 30000 });
        }
        this.requestWakeLock();
    },

    stopFollowing(hide = true) {
        this.followSession++;
        if (this.followWatch !== null) {
            if (this.followNative) BgGeo.removeWatcher({ id: this.followWatch }).catch(() => {});
            else navigator.geolocation.clearWatch(this.followWatch);
        }
        this.followWatch = null;
        this.followNative = false;
        this.followRoute = null;
        if (this.routeLine) this.routeLine.setLatLngs([]);
        if (this.followMarker) this.followMarker.remove();
        if (hide) $('follow-panel').hidden = true;
        if (this.wakeLock && !this.track.recording) {
            this.wakeLock.release().catch(() => {});
            this.wakeLock = null;
        }
    }
};
