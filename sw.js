const CACHE_NAME = 'disc-app-v1';
const ASSETS = [
  'index.html',
  'evaluation-core.html',
  'css/styles.css',
  'js/app.js',
  'js/security.js',
  'icon.svg',
  'manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
