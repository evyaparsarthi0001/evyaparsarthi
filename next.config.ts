import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // The other addresses forward to the main .in address, so Google sees one site
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "evyaparsarthi.com" }], destination: "https://evyaparsarthi.in/:path*", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "evyaparsarthi.vercel.app" }], destination: "https://evyaparsarthi.in/:path*", permanent: true },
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
