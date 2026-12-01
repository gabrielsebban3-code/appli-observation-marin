/*
 * Service worker : met l'appli en cache pour qu'elle marche sans réseau.
 * Quand vous modifiez un fichier de l'appli, augmentez CACHE_VERSION
 * pour que les téléphones téléchargent la nouvelle version.
 */
const CACHE_VERSION = "v1.6.0";
const CACHE = `obs-marines-${CACHE_VERSION}`;
const FILES = [
  "./",
  "index.html",
  "css/style.css",
  "js/species.js",
  "js/db.js",
  "js/scoring.js",
  "js/export.js",
  "js/drawings.js",
  "js/photos.js",
  "fonts/fraunces-latin-soft-normal.woff2",
  "fonts/fraunces-latin-soft-italic.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== PHOTO_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Photos de référence Wikimedia : gardées dans un cache à part, pour rester
// disponibles en mer une fois vues (ou téléchargées depuis les Réglages).
const PHOTO_CACHE = "photos-v1";
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.hostname === "upload.wikimedia.org") {
    event.respondWith(
      caches.open(PHOTO_CACHE).then((c) =>
        c.match(event.request).then(
          (hit) =>
            hit ||
            fetch(event.request).then((res) => {
              if (res.ok || res.type === "opaque") c.put(event.request, res.clone());
              return res;
            })
        )
      )
    );
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(
      (cached) =>
        cached ||
        fetch(event.request).catch(() =>
          event.request.mode === "navigate" ? caches.match("index.html") : Response.error()
        )
    )
  );
});
