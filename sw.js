// Service worker — cache-first para funcionar sin internet.
// IMPORTANTE: subir la versión de CACHE en cada cambio para que el iPhone actualice.
const CACHE = 'numen-v1.0.0';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css',
  './js/app.js',
  './js/storage.js',
  './js/curriculum.js',
  './js/generator.js',
  './js/engine.js',
  './js/srs.js',
  './js/gamification.js',
  './js/daily.js',
  './js/stats.js',
  './js/ui/icons.js',
  './js/ui/home.js',
  './js/ui/map.js',
  './js/ui/lesson.js',
  './js/ui/game.js',
  './js/ui/results.js',
  './js/ui/profile.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached =>
      cached ||
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
    )
  );
});
