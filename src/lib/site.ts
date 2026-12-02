/**
 * Shared public path helpers for assets that are referenced outside
 * `next/link` (service worker, web manifest, etc.).
 *
 * GitHub Pages serves this project from a repository subpath in production;
 * local development keeps the root path.
 */
export const BASE_PATH = "/isalipls-beauty-experience";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://T0b0i7.github.io/isalipls-beauty-experience";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
