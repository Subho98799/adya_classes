import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 blocks dev resources (including the hydration/HMR socket) from
  // origins it does not know. The preview is opened over localhost and the
  // LAN address, so both must be trusted in development.
  allowedDevOrigins: ["localhost", "127.0.0.1", "10.100.108.208", "10.115.245.19"],
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Gallery photos and reels are content-hashed by name and never edited
        // in place, so browsers and the Vercel CDN can cache them for a year.
        source: "/gallery/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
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
