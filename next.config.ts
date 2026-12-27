import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // evyaparsarthi.in forwards to the main .com address
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "evyaparsarthi.in" }], destination: "https://evyaparsarthi.com/:path*", permanent: true },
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
