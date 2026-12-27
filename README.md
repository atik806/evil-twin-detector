# Evil Twin Detector

An Android app that scans nearby Wi-Fi and says which networks look good, which have a new router, and which could be a fake copy (an "evil twin"). This repository holds the **website** and the **app releases**.

- **Website and manual:** https://evil-twin-detector.vercel.app
- **Download the app:** https://evil-twin-detector.vercel.app/download/android

The app is a Beta. Version 1.2.0 ran on one real phone, where it showed red for networks that were most likely real. Version 1.2.1 has new rules for this and passed a test on an Android emulator, but not on a real phone yet.

## Run the website

You need Node.js 22 or newer.

| Command | What it does |
|---|---|
| `npm install` | Install packages |
| `npm run dev` | Start the website on http://localhost:3000 |
| `npm test` | Test the demo rules |
| `npm run typecheck` and `npm run lint` | Check the code |
| `npm run build` | Build the website |

Every push to `main` updates the live website.

## Publish a new app version

1. Create the release first, because the app offers the new version as soon as the website is updated. Create it with the APK. Keep the file name `EvilTwinDetector.apk`, and do not mark it as a pre-release, because the download button uses the latest normal release.
2. Update the version, version code, size, date, SHA-256 and changes in `src/lib/release.ts`, then push.
