# JKL Trekker

Record, publish, import and follow GPS trails in Jammu & Kashmir and Ladakh. Photo uploading has been removed.

## Run the trail server

Install Node.js 24, then run

```bash
npm install
npm run serve
```

Open `http://localhost:8000` on the server computer. The server serves the web app and stores published trails in `server/data/trails.sqlite`. Set the `PORT` environment variable to use another port.

For phones, run the server on a host reachable by those phones. A public deployment needs a persistent Node host and an HTTPS address. GitHub Pages and Firebase static hosting alone cannot run this server. The existing live website has not been redeployed.

On Android, enter the server address under **Settings**. The web app uses the server that hosts it. Anyone who can reach this server can view and publish trails. Publishing asks for confirmation because a trail can reveal location and timestamps.

## Use the app

1. Turn on device location. Open **Track**, grant location permission and start recording.
2. Stop recording, then save, share as GPX or publish the trail.
3. On another device, open **Trails**, refresh the community list or import a GPX file, then select **Live follow**.
4. Choose a destination on the map or select a peak. Trails ending within 1 km are ranked by total length.

Live guidance shows distance remaining, bearing to the next point and distance off the recorded trail. The shortest result covers the available trails, not every possible route. Check conditions independently before setting out.

## Android builds

Two builds are included. See [BUILD_ANDROID.md](BUILD_ANDROID.md).

- Android 4.0–6.0 uses `android-legacy/`, a native coordinate map with offline peaks and GPS trails.
- Android 7.0 and newer uses `android/`, with terrain, satellite and street maps and offline caching.

The legacy map is a coordinate plot without terrain tiles. Android 4 devices may have limited compatibility with current HTTPS servers and file-sharing apps.

## Tests

```bash
npm test
node tests/browser.cjs
```

The browser test uses Chrome on Windows by default. Set `CHROME_PATH` for another installation.
