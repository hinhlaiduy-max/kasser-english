const CACHE_NAME = 'kasser-english-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/tokens.css',
  './css/base.css',
  './css/layout.css',
  './css/views.css',
  './js/app.js',
  './js/audio.js',
  './js/router.js',
  './js/store.js',
  './js/components/header.js',
  './js/components/mascots.js',
  './js/components/modals.js',
  './js/components/sidebars.js',
  './js/data/activities.js',
  './js/data/curriculum.js',
  './js/data/games.js',
  './js/data/themes.js',
  './js/views/dict.js',
  './js/views/economy.js',
  './js/views/exams.js',
  './js/views/games.js',
  './js/views/home.js',
  './js/views/lesson.js',
  './js/views/skills.js',
  './js/views/srs.js',
  './js/views/system.js'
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
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
