# Build JKL Trekker for Android

## Android 4.0–6.0

Open `android-legacy/` in Android Studio. Install Android SDK 36 and Build Tools 36, then build the debug APK, or run

```powershell
cd android-legacy
.\gradlew.bat :app:assembleDebug
```

The APK is `app/build/outputs/apk/debug/app-debug.apk`. Its minimum API level is 14. The app uses native Android views and a coordinate map. On Android 6, grant location permission when prompted.

## Android 7.0 and newer

Install Node.js 24, Android SDK 36, Build Tools 35 and 36, and JDK 21. From the project root run

```powershell
npm install
npm run android:sync
cd android
.\gradlew.bat :app:assembleDebug
```

The APK is `app/build/outputs/apk/debug/app-debug.apk`. The minimum API level is 24. Grant location and notification permissions when requested for background GPS.

## Using either build

Enter the reachable trail server address in **Settings**. The server must be running for community publishing and refresh. GPX files and locally saved trails work without the server.

These builds share the application ID and are intended for different Android versions. Install the appropriate one. Debug APKs are for testing. GPS and sharing have not been tested on physical Android devices.
