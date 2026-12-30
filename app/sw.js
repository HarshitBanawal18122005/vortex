/* Vortex service worker — generated at build time (see vite.config.js). */
const VERSION = 'myahourt';
const CACHE = `idea-vortex-${VERSION}`;
const PRECACHE = [
  "./",
  "./assets/index-CXa6Jqpf.css",
  "./assets/index-DesMyIgT.js",
  "./assets/layout.worker-C1aJZByD.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    // 'reload' skips the HTTP cache, so a new version never stores stale files
    caches.open(CACHE)
      .then((c) => c.addAll(PRECACHE.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('idea-vortex-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Pages: network first (fresh when online), saved app when offline or when the
  // site itself is gone (404/500), so an installed app keeps opening.
  if (req.mode === 'navigate') {
    const page = url.origin + url.pathname;
    const isApp = page === self.registration.scope || page === self.registration.scope + 'index.html';
    const saved = () => caches.match('./');
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (isApp && res.status >= 400) return saved().then((hit) => hit || res);
          if (isApp && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./', copy));
          }
          return res;
        })
        .catch(() => saved().then((hit) => hit || Response.error()))
    );
    return;
  }

  // Hashed assets & icons: cache first, fill cache on miss.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});
