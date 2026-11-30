// TD Audio Designer service worker (same method as TD LED Wall Designer).
// VERSION must always match APP_VERSION in index.html.
const VERSION = '1.07';
const CACHE = 'tdaudiodesigner-' + VERSION;
const PAGE_TIMEOUT_MS = 3000;

// Files saved for offline use at install time. The app uses system fonts and no outside libraries.
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // remove older versions of this app, and the cache names used before v1.05
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('tdaudiodesigner-') && k !== CACHE) || k.startsWith('tdaudio-')).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request) {
  return request.mode === 'navigate' ||
    (request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html'));
}

// The page: try the network first (so updates arrive), but give up after a short wait
// and use the saved copy, because show-site Wi-Fi is often slow or missing.
async function pageNetworkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), PAGE_TIMEOUT_MS))
    ]);
    if (response && response.ok) cache.put(request.url.split('?')[0], response.clone());
    return response;
  } catch (err) {
    const plain = request.url.split('?')[0];
    return (await cache.match(plain, { ignoreSearch: true })) || (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
  }
}

// Everything else: use the saved copy first, fetch and save it if we don't have it yet.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith(isPageRequest(request) ? pageNetworkFirst(request) : cacheFirst(request));
});
