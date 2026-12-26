/* Offline voice prompts (pre-recorded clips) and vibration for trail guidance. */
window.TrailVoice = {
    audio: null,
    queue: [],
    lang() {
        const v = localStorage.getItem('jkl_voice_lang');
        return v === 'en' || v === 'off' ? v : 'hi';
    },
    vibrate(pattern) {
        try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* not supported */ }
    },
    say(key) {
        const lang = this.lang();
        this.vibrate(key === 'off_route' ? [300, 150, 300] : 180);
        if (lang === 'off') return;
        if (!this.audio) {
            this.audio = new Audio();
            this.audio.preload = 'auto';
            this.audio.addEventListener('ended', () => this.next());
            this.audio.addEventListener('error', () => this.next());
        }
        this.queue.push('audio/' + lang + '/' + key + '.mp3');
        if (this.queue.length > 2) this.queue.splice(0, this.queue.length - 2);  // keep it current
        if (this.audio.paused || this.audio.ended) this.next();
    },
    next() {
        const src = this.queue.shift();
        if (!src) return;
        this.audio.src = src;
        const played = this.audio.play();
        if (played && played.catch) played.catch(() => this.next());
    },
    stop() {
        this.queue = [];
        if (this.audio) { this.audio.pause(); this.audio.removeAttribute('src'); }
    }
};

/* Turn and off-route announcements while following a trail. */
window.TrailGuide = {
    create(points) {
        return { cues: TrailRoutes.turns(points), next: 0, off: false, offSince: 0, offSaid: 0, arrived: false, fixes: 0 };
    },
    cueKey(c) { return c.kind === 'turn' ? c.dir : c.kind + '_' + c.dir; },
    cueText(c) {
        const hi = TrailVoice.lang() === 'hi';
        const words = hi
            ? { left: 'बाएँ मुड़िए', right: 'दाएँ मुड़िए', slight_left: 'हल्का बाएँ', slight_right: 'हल्का दाएँ', sharp_left: 'तेज़ बाएँ मोड़', sharp_right: 'तेज़ दाएँ मोड़' }
            : { left: 'Turn left', right: 'Turn right', slight_left: 'Bear left', slight_right: 'Bear right', sharp_left: 'Sharp left', sharp_right: 'Sharp right' };
        return (c.dir === 'left' ? '↰ ' : '↱ ') + words[this.cueKey(c)];
    },
    // Called on every GPS fix with TrailRoutes.progress(); returns text for the panel.
    update(g, p, now) {
        g.fixes++;
        const OFF = 50, BACK = 30, AHEAD = 60;
        if (!g.off && p.offRoute > OFF && g.fixes > 1) {
            g.off = true; g.offSince = now; g.offSaid = now;
            TrailVoice.say('off_route');
        } else if (g.off && p.offRoute < BACK) {
            g.off = false;
            TrailVoice.say('back_on_route');
        } else if (g.off && now - g.offSaid > 60000) {
            g.offSaid = now;
            TrailVoice.say('off_route');
        }
        if (g.off) return { text: (TrailVoice.lang() === 'hi' ? 'रास्ते से ' : 'Off trail by ') + Math.round(p.offRoute) + ' m', warn: true };
        // Skip bends already behind us (for example when starting mid-trail).
        while (g.next < g.cues.length && g.cues[g.next].at < p.traveled - 10) g.next++;
        const cue = g.cues[g.next];
        if (!g.arrived && p.remaining < 25) {
            g.arrived = true;
            TrailVoice.say('arrived');
        }
        if (g.arrived) return { text: TrailVoice.lang() === 'hi' ? '🏁 मंज़िल पर पहुँच गए' : '🏁 Arrived', warn: false };
        if (!cue) return { text: '', warn: false };
        const ahead = Math.max(0, cue.at - p.traveled);
        if (ahead <= AHEAD && !cue.said) {
            cue.said = true;
            TrailVoice.say(this.cueKey(cue));
        }
        if (cue.said && ahead < 8) g.next++;
        return ahead <= 400 ? { text: this.cueText(cue) + ' · ' + Math.round(ahead) + ' m', warn: false } : { text: '', warn: false };
    }
};

/* Friends-group trails stored in Firestore under groups/{code}/trails (REST API, no sign-in). */
window.TrailGroups = {
    alphabet: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
    normalize(code) { return String(code || '').toUpperCase().replace(/[^A-Z0-9-]/g, ''); },
    valid(code) { return /^[A-Z0-9-]{8,40}$/.test(code); },
    generate() {
        const bytes = new Uint8Array(8);
        crypto.getRandomValues(bytes);
        return 'JKL-' + Array.from(bytes, b => this.alphabet[b % this.alphabet.length]).join('');
    },
    url(code, query) {
        const fb = (window.APP_CONFIG || {}).firebase || {};
        return 'https://firestore.googleapis.com/v1/projects/' + fb.projectId + '/databases/(default)/documents/groups/' +
            encodeURIComponent(code) + '/trails?' + (query ? query + '&' : '') + 'key=' + encodeURIComponent(fb.apiKey);
    },
    async request(url, options) {
        let response;
        try { response = await fetch(url, options); }
        catch (e) { throw new Error('No internet connection'); }
        if (!response.ok) {
            let msg = 'Server returned ' + response.status;
            try { const j = await response.json(); if (j.error && j.error.message) msg = j.error.message; } catch (e) { /* keep status */ }
            if (response.status === 403) msg = 'The group database is locked. Publish the Firestore rules (see README).';
            throw new Error(msg);
        }
        return response.json();
    },
    async list(code) {
        const data = await this.request(this.url(code, 'pageSize=100&orderBy=createdAt%20desc'));
        return (data.documents || []).map(doc => {
            const f = doc.fields || {};
            let pts = [];
            try {
                pts = JSON.parse(f.points.stringValue).map(a => ({
                    lat: a[0], lng: a[1], ele: a[2] == null ? null : a[2], time: null
                }));
            } catch (e) { pts = []; }
            return {
                id: doc.name.split('/').pop(),
                name: f.name ? f.name.stringValue : 'Trail',
                author: f.author ? f.author.stringValue : '',
                createdAt: f.createdAt ? Number(f.createdAt.integerValue) : 0,
                points: pts
            };
        });
    },
    async publish(code, route, author) {
        const pts = route.points.map(p => [
            Math.round(p.lat * 1e6) / 1e6, Math.round(p.lng * 1e6) / 1e6,
            Number.isFinite(p.ele) ? Math.round(p.ele * 10) / 10 : null
        ]);
        const body = { fields: {
            name: { stringValue: route.name },
            points: { stringValue: JSON.stringify(pts) },
            createdAt: { integerValue: String(Date.now()) },
            author: { stringValue: (author || 'Trekker').slice(0, 40) }
        } };
        return this.request(this.url(code), {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
        });
    }
};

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
        $('author-name').value = localStorage.getItem('jkl_author') || '';
        $('author-name').onchange = () => localStorage.setItem('jkl_author', $('author-name').value.trim().slice(0, 40));
        $('group-code').value = localStorage.getItem('jkl_group') || '';
        const setGroup = code => {
            if (code) localStorage.setItem('jkl_group', code); else localStorage.removeItem('jkl_group');
            $('group-code').value = code || '';
            this.renderGroupStatus();
            this.communityRoutes = [];
            this.renderRoutes();
            if (code) this.loadCommunityRoutes(true);
        };
        $('join-group-btn').onclick = () => {
            const code = TrailGroups.normalize($('group-code').value);
            if (!TrailGroups.valid(code)) return this.toast('Enter the group code your friend shared, e.g. JKL-7K3QX9PM', 'danger');
            setGroup(code);
            this.toast('Joined group ' + code);
        };
        $('new-group-btn').onclick = () => {
            if (this.groupCode() && !confirm('Leave the current group and create a new one?')) return;
            setGroup(TrailGroups.generate());
            this.toast('New group created. Share the code with your friends.');
        };
        $('leave-group-btn').onclick = () => {
            if (!this.groupCode() || !confirm('Leave this group? Your saved trails stay on this phone.')) return;
            setGroup('');
        };
        $('share-group-btn').onclick = () => this.shareGroupCode();
        $('voice-lang').value = TrailVoice.lang();
        $('voice-lang').onchange = () => localStorage.setItem('jkl_voice_lang', $('voice-lang').value);
        $('voice-test-btn').onclick = () => TrailVoice.say('left');
        this.renderGroupStatus();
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
            .concat(this.communityRoutes.map(r => ({ ...r, source: this.groupCode() ? 'Group' : 'Community' })));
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
                    (meters / 1000).toFixed(2) + ' km · ' + (r.author ? 'by ' + r.author : r.source) })
            ]);
            const actions = el('div', { class: 'route-actions' });
            const button = (title, action) => el('button', { class: 'hud-btn', text: title, onclick: action });
            actions.append(button('Live follow', () => this.startFollowing(r)),
                button('Share GPX', () => this.shareRoute(r)));
            if (r.source !== 'Saved') actions.append(button('Save', () => {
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

    groupCode() {
        const code = TrailGroups.normalize(localStorage.getItem('jkl_group'));
        return TrailGroups.valid(code) ? code : '';
    },

    renderGroupStatus() {
        const code = this.groupCode();
        $('group-status').textContent = code
            ? 'In group ' + code + '. Publish puts your trail here for your friends.'
            : 'Not in a group. Create one and share the code, or join with a friend\'s code.';
    },

    async shareGroupCode() {
        const code = this.groupCode();
        if (!code) return this.toast('Create or join a group first', 'muted');
        const text = 'Join my JKL Trekker group: open Settings → Friends group, enter ' + code + ' and tap Join group.';
        const share = nativePlugin('Share');
        try {
            if (share) await share.share({ title: 'JKL Trekker group', text, dialogTitle: 'Share group code' });
            else if (navigator.share) await navigator.share({ title: 'JKL Trekker group', text });
            else { await navigator.clipboard.writeText(code); this.toast('Group code copied'); }
        } catch (e) { /* share sheet closed */ }
    },

    trailApiUrl() {
        if (NATIVE) {
            const base = localStorage.getItem('jkl_server_url');
            if (!base) throw new Error('Join a friends group in Settings first');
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
        const group = this.groupCode();
        if (!group && !localStorage.getItem('jkl_server_url') && NATIVE) {
            this.toast('Join or create a friends group in Settings first', 'muted');
            return this.switchTab('profile');
        }
        const name = prompt('Trail name for your friends', 'My trail');
        if (name === null) return;
        if (!confirm('Publish this trail with its GPS coordinates to ' + (group ? 'group ' + group : 'the trail server') + '?')) return;
        const route = this.makeRoute(name, TrailRoutes.sample(this.track.points));
        try {
            if (group) await TrailGroups.publish(group, route, localStorage.getItem('jkl_author'));
            else await this.trailRequest('POST', { name: route.name, points: route.points });
            this.toast('Trail published');
            this.switchTab('community');
            this.loadCommunityRoutes();
        } catch (e) {
            this.toast('Publish failed: ' + (e.message || e), 'danger');
        }
    },

    async loadCommunityRoutes(notify = false) {
        try {
            const group = this.groupCode();
            let rows;
            if (group) rows = await TrailGroups.list(group);
            else if (!NATIVE || localStorage.getItem('jkl_server_url')) rows = await this.trailRequest('GET');
            else return;
            if (!Array.isArray(rows)) throw new Error('Unexpected server response');
            this.communityRoutes = rows
                .filter(r => typeof r.name === 'string' && Array.isArray(r.points) &&
                    r.points.length > 1 && r.points.every(TrailRoutes.validPoint));
            this.renderRoutes();
            if (notify) this.toast(group ? this.communityRoutes.length + (this.communityRoutes.length === 1 ? ' trail' : ' trails') + ' in your group' : 'Community trails refreshed');
        } catch (e) {
            if (notify) this.toast('Could not load group trails: ' + (e.message || e), 'muted');
        }
    },

    startFollowing(route) {
        if (this.track.recording) return this.toast('Stop recording before following a trail', 'muted');
        if (!BgGeo && !navigator.geolocation) return this.toast('GPS is unavailable', 'danger');
        this.stopFollowing();
        this.followRoute = route;
        this.guide = TrailGuide.create(route.points);
        TrailVoice.say('start');   // inside the tap, so the phone allows audio afterwards
        this.routeLine.setLatLngs(route.points.map(p => [p.lat, p.lng]));
        this.switchTab('trail');
        $('follow-panel').hidden = false;
        $('follow-status').textContent = 'Waiting for GPS…';
        $('follow-next').textContent = '';
        requestAnimationFrame(() => {
            // Sit just below the button rows, however many rows they wrap into.
            const hud = document.querySelector('#trail-tab .trail-hud');
            if (hud) $('follow-panel').style.top = (hud.offsetTop + hud.offsetHeight + 8) + 'px';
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
            const cue = TrailGuide.update(this.guide, p, Date.now());
            $('follow-next').textContent = cue.text;
            $('follow-next').classList.toggle('warn', cue.warn);
            $('follow-status').textContent = (p.offRoute > 50 ? 'Off route · ' + Math.round(p.offRoute) + ' m away · ' : 'On route · ') +
                (p.remaining / 1000).toFixed(2) + ' km remaining · heading ' + heading + '°';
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
        this.guide = null;
        TrailVoice.stop();
        if (this.routeLine) this.routeLine.setLatLngs([]);
        if (this.followMarker) this.followMarker.remove();
        if (hide) $('follow-panel').hidden = true;
        if (this.wakeLock && !this.track.recording) {
            this.wakeLock.release().catch(() => {});
            this.wakeLock = null;
        }
    }
};
