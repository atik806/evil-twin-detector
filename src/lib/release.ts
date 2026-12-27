/** Everything about the current app version. For a new version, change only this file. */
export const release = {
  version: "1.0.1",
  date: "27 December 2026",
  /** Set to false after the app has been tested on a real phone. */
  beta: true,
  size: "48.6 MB",
  android: "Android 7.0 or newer",
  sha256: "576497b08de345ca95183c54bc584788186eca1dace3418ff079af7ad7c93fb6",
  fileName: "EvilTwinDetector.apk",
  apkUrl: "https://github.com/atik806/evil-twin-detector/releases/latest/download/EvilTwinDetector.apk",
  releasesUrl: "https://github.com/atik806/evil-twin-detector/releases",
  changes: [
    "During Update, each new router is listed on its own and starts unticked, so a nearby fake is not trusted by accident.",
    "Results older than 2 minutes show a warning.",
    "The screen stays on while the app learns a place.",
    "Android's cloud backup is turned off for the app.",
    "Wi-Fi names with unusual characters open correctly.",
    "Cards show how many differences were found.",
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
