const CACHE = 'wanwan-v1';
const ASSETS = [
  '/wanwan/',
  '/wanwan/index.html',
  '/wanwan/manifest.json',
  '/wanwan/icon-192.png',
  '/wanwan/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
