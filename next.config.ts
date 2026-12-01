import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  skipProxyUrlNormalize: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};
export default nextConfig;
