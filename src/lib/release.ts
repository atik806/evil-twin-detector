/** Everything about the current app version. For a new version, change only this file. */
export const release = {
  version: "1.1.0",
  /** Must be the same as versionCode in the APK. The app compares it to find updates. */
  versionCode: 3,
  date: "27 December 2026",
  /** Set to false after the app has been tested on a real phone. */
  beta: true,
  size: "50.7 MB",
  android: "Android 7.0 or newer",
  sha256: "2587bc93ac28447d3314bff3c4142404820e3b76812e1aa535ac5f917be9cc0d",
  fileName: "EvilTwinDetector.apk",
  apkUrl: "https://github.com/atik806/evil-twin-detector/releases/latest/download/EvilTwinDetector.apk",
  releasesUrl: "https://github.com/atik806/evil-twin-detector/releases",
  changes: [
    "New design with tabs and a 3D picture of the scan. Each router on it is a real result: green, red or not checked yet.",
    "One tap on Scan is enough. The app learns the networks around you by itself and says good or bad.",
    "Tap a card to see every check of Algorithm 1: what the app sees now, what it saw before, and if they match.",
    "A new router with a known name stays red, however often you scan it. You can add it if you are sure it is real.",
    "New Settings screen: check for a new version, then download and install it from the app.",
  ],
} as const;

export const site = {
  name: "Evil Twin Detector",
  url: "https://evil-twin-detector.vercel.app",
  downloadPath: "/download/android",
  repoUrl: "https://github.com/atik806/evil-twin-detector",
  issuesUrl: "https://github.com/atik806/evil-twin-detector/issues",
  author: "Atik Shahriar",
  authorUrl: "https://github.com/atik806",
} as const;
