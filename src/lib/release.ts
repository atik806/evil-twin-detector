/** Everything about the current app version. For a new version, change only this file. */
export const release = {
  version: "1.2.1",
  /** Must be the same as versionCode in the APK. The app compares it to find updates. */
  versionCode: 5,
  date: "28 December 2026",
  /** Set to false after this version has given the right answers on a real phone. */
  beta: true,
  size: "50.8 MB",
  android: "Android 7.0 or newer",
  sha256: "e2d49b05657ae0b6f44ea11f10be2cc2ccfa3bc252b5893bf0b7ecea9f1d3d6a",
  fileName: "EvilTwinDetector.apk",
  apkUrl: "https://github.com/atik806/evil-twin-detector/releases/latest/download/EvilTwinDetector.apk",
  releasesUrl: "https://github.com/atik806/evil-twin-detector/releases",
  changes: [
    "Fewer false alarms: a second router from the same maker, for example in a mesh or on a campus, is no longer called an evil twin.",
    "New yellow answer, \"New router, not confirmed\", when the lock and maker match but the router was not here before.",
    "Routers that the first scans missed can still be added by the app for 10 minutes.",
    "Two routers with an unknown maker are now compared by their router IDs.",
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
