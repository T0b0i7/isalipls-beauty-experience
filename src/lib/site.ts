/**
 * Shared public path helpers for assets referenced outside `next/link`
 * (service worker, web manifest, MediaPipe, product films).
 *
 * GitHub Pages serves this project from a repository subpath; Vercel and
 * local development serve it from the root.
 */
const isGitHubPages =
  process.env.NEXT_PUBLIC_DEPLOY_TARGET === "github-pages";

export const BASE_PATH = isGitHubPages
  ? "/isalipls-beauty-experience"
  : "";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : isGitHubPages
      ? "https://T0b0i7.github.io/isalipls-beauty-experience"
      : "http://localhost:3000");

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
