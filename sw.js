const CACHE_NAME = 'darenwu-v1-013b';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/figures.js',
  './assets/icon.svg',
  './assets/001-kushim/portrait.jpg',
  './assets/001-kushim/tablet.jpg',
  './assets/002-narmer/portrait.jpg',
  './assets/002-narmer/palette.jpg',
  './assets/003-imhotep/portrait.jpg',
  './assets/003-imhotep/pyramid.jpg',
  './assets/004-khufu/portrait.jpg',
  './assets/004-khufu/papyrus_log.jpg',
  './assets/005-urukagina/portrait.jpg',
  './assets/005-urukagina/reform_cone.jpg',
  './assets/006-sargon/portrait.jpg',
  './assets/006-sargon/bronze_head.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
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
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
