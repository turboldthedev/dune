// Dune Archive service worker.
// Pages: network first, last good copy when offline. Hashed build assets: cache first.
const VERSION = 'v2';
const PAGES = `dune-pages-${VERSION}`;
const ASSETS = `dune-assets-${VERSION}`;
const MAX_PAGES = 40;
const MAX_ASSETS = 150;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(['/saga'])).catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Build assets have content hashes in their names, so a cached copy never goes stale.
  if (url.pathname.startsWith('/_next/static/')) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(ASSETS).then((c) => c.put(req, copy)).then(() => trim(ASSETS, MAX_ASSETS)); }
        return res;
      })),
    );
    return;
  }

  // Only full page loads are kept for offline use; client navigation data is never cached.
  if (req.mode !== 'navigate') return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy)).then(() => trim(PAGES, MAX_PAGES));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('/saga'))),
  );
});
