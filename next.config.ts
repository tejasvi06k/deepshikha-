import type { NextConfig } from "next";

/**
 * English lives at "/" and Hindi at "/hi". Pages are built once per language under
 * app/[lang]; these rewrites serve English from the clean URLs, and the redirect keeps
 * "/en/..." from becoming a duplicate of "/...".
 */
const EN_PATHS = [
  "enquire",
  "early-signs",
  "volunteer",
  "feedback",
  "poster",
  "privacy",
  "learn",
  "learn/:sheet",
  "donate/thank-you",
  "our-journey",
  "survey",
  "survey-results",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // hide the Next.js "N" dev-tools badge (it only ever shows in `npm run dev`)
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        ...EN_PATHS.map((p) => ({ source: `/${p}`, destination: `/en/${p}` })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // Keep the verification documents out of search engines (they stay reachable by link).
  async headers() {
    return [
      {
        source: "/verification/:file*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
