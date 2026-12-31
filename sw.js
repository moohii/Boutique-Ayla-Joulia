// Service Worker for Boutique Ayla & Joulia PWA
// Enable offline caching and push notifications

const CACHE_NAME = 'boutique-pwa-v1';
const PRECACHE_URLS = [
  '/index.html',
  '/products.js',
  '/images/logo.png',
  '/styles.css', // if you have a separate CSS file
];

// Install service worker and cache essential files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

// Activate service worker and clean up old caches
self.addEventListener('activate', event => {
  const currentCachNames = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return cacheNames.filter(cacheName => !currentCachNames.includes(cacheName));
    }).then(cacheNamesToDelete => {
      return Promise.all(
        cacheNamesToDelete.map(cacheName => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: serve cached resources first, then network
self.addEventListener('fetch', event => {
  // Skip cross-origin requests (like FormSubmit, Instagram, etc.)
  if (event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request);
      })
    );
  }
});