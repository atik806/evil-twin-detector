# Evil Twin Detector

An Android app that scans nearby Wi-Fi and says which networks match your trusted list and which may be fake copies ("evil twins"). This repository holds the **website** and the **app releases**.

- **Website and manual:** https://evil-twin-detector.vercel.app
- **Download the app:** https://evil-twin-detector.vercel.app/download/android

The app is a Beta. Wi-Fi scanning has not been proven on a real phone yet.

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

1. Create a release with the APK. Keep the file name `EvilTwinDetector.apk`, and do not mark it as a pre-release, because the download button uses the latest normal release.
2. Update the version, size, date, SHA-256 and changes in `src/lib/release.ts`, then push.
