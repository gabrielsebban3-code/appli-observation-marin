/*
 * Service worker : met l'appli en cache pour qu'elle marche sans réseau.
 * Quand vous modifiez un fichier de l'appli, augmentez CACHE_VERSION
 * pour que les téléphones téléchargent la nouvelle version.
 */
const CACHE_VERSION = "v1.23.0";
const PREFIX = "obs-marines-";
const CACHE = `${PREFIX}${CACHE_VERSION}`;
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
  "js/exif.js",
  "js/backup.js",
  "js/conseils.js",
  "js/mascot.js",
  "fonts/fraunces-latin-soft-normal.woff2",
  "fonts/fraunces-latin-soft-italic.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "fonts/patrick-hand-latin-400-normal.woff2",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

// À l'installation, chaque fichier est redemandé au serveur (cache: "reload").
// Sans ça, le navigateur pouvait reprendre une copie de moins de 10 minutes
// gardée par GitHub Pages, donc l'ANCIENNE version, et l'appli restait
// bloquée dessus jusqu'à la version suivante (vu le 2026-12-02).
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      // Ne supprimer QUE nos anciens caches : l'adresse github.io est partagée
      // avec d'autres sites du même compte, qui ont leurs propres caches.
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k === "photos-v1" /* ancien nom, v1.8 */ || (k.startsWith(PREFIX) && k !== CACHE && k !== PHOTO_CACHE))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Photos de référence Wikimedia : gardées dans un cache à part, pour rester
// disponibles en mer une fois vues (ou téléchargées depuis les Réglages).
// Requêtes en mode CORS (Wikimedia l'autorise) : réponses lisibles, donc on
// peut vérifier qu'elles sont bonnes, et elles ne gonflent pas le quota
// comme les réponses « opaques ».
const PHOTO_CACHE = "obs-marines-photos-v2";
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.hostname === "upload.wikimedia.org") {
    event.respondWith(
      caches.open(PHOTO_CACHE).then((c) =>
        c.match(event.request, { ignoreVary: true }).then(
          (hit) =>
            hit ||
            fetch(event.request).then((res) => {
              if (res.ok) c.put(event.request, res.clone());
              return res;
            })
        )
      )
    );
    return;
  }
  event.respondWith(
    caches.open(CACHE).then((c) => c.match(event.request, { ignoreSearch: true })).then(
      (cached) =>
        cached ||
        fetch(event.request).catch(() =>
          event.request.mode === "navigate" ? caches.open(CACHE).then((c) => c.match("index.html")) : Response.error()
        )
    )
  );
});
