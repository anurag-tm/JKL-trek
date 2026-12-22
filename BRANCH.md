# Trail server and Android builds

Run `npm install` and `npm run serve` with Node.js 24. The web app and trail API are served on port 8000 by default. Android clients use the server address entered in Settings.

The SQLite database is stored in `server/data/`. A public deployment needs a persistent Node host. Anyone with access to the server can view and publish trails.

## Android 7 and newer

Capacitor Android build with terrain, satellite and street maps, GPS recording, live following and trail publishing.

Install the debug APK in `downloads/` on Android 7+. Enter the trail server address in Settings. Build from `android/` using `BUILD_ANDROID.md`.

## Android 4.0–6.0

Native Android build with GPS recording, live following, GPX sharing and trail publishing.

Install the debug APK in `downloads/` on Android 4–6. The map uses an offline coordinate plot. Enter the trail server address in Settings. Build from `android-legacy/` using the instructions in `BUILD_ANDROID.md`.
