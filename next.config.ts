import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Services renamed/removed by marketing (Dec 2026); keep old links alive.
  async redirects() {
    return [
      { source: "/services/co-loading", destination: "/services/distribution", permanent: true },
      { source: "/services/customized-solutions", destination: "/services", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75, 85],
  },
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
