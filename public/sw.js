/*
 * ISALIPLS Beauty Experience — service worker.
 *
 * Caches the app shell and static assets so the experience can reopen offline.
 * It NEVER caches or intercepts user photos: selfies are data URLs held in
 * sessionStorage by the page, and no upload request is ever made.
 */
const VERSION = "isalipls-v3-shorts";
const SHELL_CACHE = `${VERSION}-shell`;
const ASSET_CACHE = `${VERSION}-assets`;
const MODEL_CACHE = `${VERSION}-models`;

const PRECACHE = [
  "/",
  "/experience",
  "/selfie",
  "/catalog",
  "/try-on",
  "/comparison",
  "/app",
  "/app/selfie",
  "/app/catalog",
  "/app/try-on",
  "/app/comparison",
  "/offline",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/branding/isalipls-logo.jpg",
  "/branding/isa-logo.jpg",
  "/products/collection.jpg",
];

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

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/branding/") ||
    url.pathname.startsWith("/products/") ||
    (url.pathname.startsWith("/videos/") && url.pathname.endsWith(".jpg")) ||
    url.pathname.startsWith("/_next/image")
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
  if (url.pathname.startsWith("/models/")) {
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
            (await caches.match(request)) || (await caches.match("/offline"));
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
