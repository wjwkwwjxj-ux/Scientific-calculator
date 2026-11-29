const CACHE_NAME = 'calc-991-v1';
const ASSETS = [
  '/Scientific-calculator/',
  '/Scientific-calculator/index.html',
  '/Scientific-calculator/manifest.json',
  '/Scientific-calculator/icon-192.png',
  '/Scientific-calculator/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
