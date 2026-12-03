/* Offline cache for the app shell. Bump CACHE_NAME whenever a file in ASSETS changes,
   otherwise returning visitors keep the old cached files. */
const CACHE_NAME = 'nclex-prep-v8';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './admin.css',
  './dist/questions.js',
  './hypotheticals.js',
  './cases.js',
  './progress.js',
  './dashboard.js',
  './game.js',
  './admin.js',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
