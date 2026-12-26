# Android 7 and newer

Capacitor Android build with terrain, satellite and street maps, GPS recording, live following and trail publishing.

Install the debug APK in `downloads/` on Android 7+. Build from `android/` using `BUILD_ANDROID.md` (run `npm run build:web` first).

### Friends group (no server needed)

Settings → Friends group: one person taps **Create new group** and shares the code (e.g. `JKL-7K3QX9PM`); friends enter it and tap **Join group**. **Publish** on the Track tab sends the trail to the group, and everyone sees it in the Trails tab. Trails are stored in the `jkl-trekker` Firestore under `groups/{code}/trails`, so publish `firestore.rules` once (Firebase console → Firestore → Rules, or `firebase deploy --only firestore`). Anyone with the code can read and add trails; nobody can list groups, edit or delete trails from the app.

### Voice guidance

Live follow announces bends about 60 m ahead, off-trail (>50 m) and arrival, in Hindi or English (Settings → Voice guidance). The prompts are offline clips in `web/audio/`; rebuild them with `python tools/make_voice_clips.py` (needs `pip install espeakng-loader` and ffmpeg). Turn detection is `TrailRoutes.turns()` in `web/route-core.js`.

The trail server below is still supported: enter its address under Settings → Own trail server.

## Android 4.0–6.0

Native Android build with GPS recording, live following, GPX sharing and trail publishing.

Install the debug APK in `downloads/` on Android 4–6. The map uses an offline coordinate plot. Enter the trail server address in Settings. Build from `android-legacy/` using the instructions in `BUILD_ANDROID.md`.
