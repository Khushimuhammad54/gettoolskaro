/* GetToolKaro service worker — makes the PWA installable and usable offline.
   Version: toolkaro-v3. Code files (JS/CSS/pages) are network-first so fixes
   reach visitors immediately; only images are cache-first. */
const CACHE_NAME = 'toolkaro-v3';
const PRECACHE = [
  '/',
  '/dashboard/',
  '/style.css',
  '/tools.js',
  '/logo.png',
  '/logo.webp',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const isImage = /\.(png|jpg|jpeg|gif|svg|webp|ico)$/i.test(new URL(req.url).pathname);
  if (isImage) {
    // Images: cache first (they rarely change), refresh in background.
    event.respondWith(
      caches.match(req).then((hit) => {
        const net = fetch(req).then((res) => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }
  // Pages, JS and CSS: network first so updates arrive immediately; cache is the offline fallback.
  event.respondWith(
    fetch(req).then((res) => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('/') : undefined)))
  );
});
