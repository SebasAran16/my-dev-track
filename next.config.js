const path = require("path");
const { i18n } = require("./next-i18next.config");

const DAY = 60 * 60 * 24;

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  i18n,
  // Lets the first render on server and client agree on "today".
  env: { BUILD_DATE: new Date().toISOString().slice(0, 10) },
  // Lets every module stylesheet `@use "mixins"` without relative paths.
  sassOptions: { includePaths: [path.join(__dirname, "src/styles")] },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 480, 640, 828, 1080, 1200, 1440, 1920],
    minimumCacheTTL: 30 * DAY,
  },
  async headers() {
    return [
      { source: "/:path*", locale: false, headers: securityHeaders },
      {
        // File names in /public carry no content hash, so never `immutable`:
        // a replaced file has to reach returning visitors.
        source: "/:file*.(svg|jpg|jpeg|png|webp|avif|ico|pdf)",
        locale: false,
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${DAY}, stale-while-revalidate=${30 * DAY}`,
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
