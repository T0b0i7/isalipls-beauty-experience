/*
 * ISALIPLS Beauty Experience — service worker.
 *
 * Caches the app shell and static assets so the experience can reopen offline.
 * It NEVER caches or intercepts user photos: selfies are data URLs held in
 * sessionStorage by the page, and no upload request is ever made.
 */
const VERSION = "isalipls-v4-gh-pages";
const SHELL_CACHE = `${VERSION}-shell`;
const ASSET_CACHE = `${VERSION}-assets`;
const MODEL_CACHE = `${VERSION}-models`;

// The worker is served from the repository subpath on GitHub Pages.
const BASE_PATH = self.location.pathname.replace(/\/sw\.js$/, "");
const withBase = (path) =>
  `${BASE_PATH}${path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`}`;

const PRECACHE = [
  "/",
  "/experience/",
  "/selfie/",
  "/catalog/",
  "/try-on/",
  "/comparison/",
  "/app/",
  "/app/selfie/",
  "/app/catalog/",
  "/app/try-on/",
  "/app/comparison/",
  "/offline/",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/branding/isalipls-logo.jpg",
  "/branding/isa-logo.jpg",
  "/products/collection.jpg",
].map(withBase);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(PRECACHE.map((url) => cache.add(url))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("isalipls-") && !key.startsWith(VERSION))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function localPath(pathname) {
  if (!BASE_PATH) return pathname;
  if (pathname === BASE_PATH) return "/";
  if (pathname.startsWith(`${BASE_PATH}/`)) {
    return pathname.slice(BASE_PATH.length) || "/";
  }
  return pathname;
}

function isStaticAsset(url) {
  const pathname = localPath(url.pathname);
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/icons/") ||
    pathname.startsWith("/branding/") ||
    pathname.startsWith("/products/") ||
    (pathname.startsWith("/videos/") && pathname.endsWith(".jpg"))
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never touch photos or camera blobs.
  if (request.destination === "image" && request.url.startsWith("data:")) return;
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Local AI model + WASM: cache-first once downloaded.
  if (localPath(url.pathname).startsWith("/models/")) {
    event.respondWith(
      caches.open(MODEL_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(SHELL_CACHE);
          cache.put(request, response.clone());
          return response;
        } catch {
          const cached =
            (await caches.match(request)) ||
            (await caches.match(withBase("/offline/")));
          return (
            cached ||
            new Response("Hors ligne", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        }
      })(),
    );
  }
});
