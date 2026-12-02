import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    const assetCacheControl =
      "public, max-age=14400, stale-while-revalidate=86400";

    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: assetCacheControl }],
      },
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: assetCacheControl }],
      },
      {
        source: "/shareicon.png",
        headers: [{ key: "Cache-Control", value: assetCacheControl }],
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
