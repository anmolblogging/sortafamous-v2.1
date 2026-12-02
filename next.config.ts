import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cms.sortafamous.in' },
    ],
  },
  // Pin Turbopack's workspace root to this project. A stray lockfile in a
  // parent dir otherwise makes Next infer `~/` as the root and crash trying
  // to scan sibling dirs macOS blocks (e.g. ~/Documents).
  turbopack: {
    root: __dirname,
  },
  // The WordPress CMS is on shared hosting that returns 508 when a build hits
  // it with many parallel requests, so pages are generated a few at a time.
  experimental: {
    staticGenerationMaxConcurrency: 2,
    staticGenerationMinPagesPerWorker: 100,
    staticGenerationRetryCount: 2,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Browsers must not guess file types (blocks MIME-sniffing attacks).
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Other sites see only the domain, not the full page address, in referrals.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // The site can't be embedded in another site's frame (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // The site never needs these device features.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // One canonical host: www.sortafamous.in otherwise serves a duplicate copy.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sortafamous.in" }],
        destination: "https://sortafamous.in/:path*",
        permanent: true,
      },
      // Old contact URL from the previous site; Google still lists it.
      { source: "/get-in-touch", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
