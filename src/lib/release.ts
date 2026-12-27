/** Everything about the current app version. For a new version, change only this file. */
export const release = {
  version: "1.2.0",
  /** Must be the same as versionCode in the APK. The app compares it to find updates. */
  versionCode: 4,
  date: "27 December 2026",
  /** Set to false after the app has been tested on a real phone. */
  beta: true,
  size: "50.8 MB",
  android: "Android 7.0 or newer",
  sha256: "084e879c08b3879813940bc2e1842210d53ab9aec6f78261a772ca1c90ce3c00",
  fileName: "EvilTwinDetector.apk",
  apkUrl: "https://github.com/atik806/evil-twin-detector/releases/latest/download/EvilTwinDetector.apk",
  releasesUrl: "https://github.com/atik806/evil-twin-detector/releases",
  changes: [
    "New look: softer cards, clearer headings, a new app icon, and one set of professional icons on every screen.",
    "The 3D picture has a real-looking phone that shows the answer. The top of the screen turns red when a possible evil twin is found.",
    "Results are in groups, with networks you should not join at the top.",
    "Details compares each check side by side, now and before, with a bar that shows how many match.",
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
