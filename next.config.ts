import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 blocks dev resources (including the hydration/HMR socket) from
  // origins it does not know. The preview is opened over localhost and the
  // LAN address, so both must be trusted in development.
  allowedDevOrigins: ["localhost", "127.0.0.1", "10.100.108.208"],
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
