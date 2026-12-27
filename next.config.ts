import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // evyaparsarthi.com forwards to the main .in address
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "evyaparsarthi.com" }], destination: "https://evyaparsarthi.in/:path*", permanent: true },
    ];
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
