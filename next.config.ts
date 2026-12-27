import type { NextConfig } from "next";

import { release } from "./src/lib/release.ts";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // The button address never changes. GitHub always answers with the newest release.
      { source: "/download/android", destination: release.apkUrl, permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
