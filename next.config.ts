import type { NextConfig } from "next";

/**
 * GitHub Pages serves the repository from a subpath. Vercel and local
 * development serve from the root. Set NEXT_PUBLIC_DEPLOY_TARGET=github-pages
 * only in the Pages workflow.
 */
const isGitHubPages = process.env.NEXT_PUBLIC_DEPLOY_TARGET === "github-pages";
const basePath = isGitHubPages ? "/isalipls-beauty-experience" : "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isGitHubPages ? "export" : undefined,
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
