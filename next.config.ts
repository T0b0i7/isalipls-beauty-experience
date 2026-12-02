import type { NextConfig } from "next";

/**
 * GitHub Pages serves this project from the repository subpath.
 * Keeping the same basePath in development avoids broken absolute asset
 * references (fonts, service worker, MediaPipe model).
 */
const basePath = "/isalipls-beauty-experience";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
