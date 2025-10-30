const CACHE_NAME = 'calcetto-v1';
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    // Includi qui i percorsi di tutte le tue icone
    './icons/icon-192x192.png' 
];

// Installa il Service Worker e memorizza la cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Intercetta le richieste e usa la cache
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Ritorna la risorsa dalla cache se presente
        if (response) {
          return response;
        }
        // Altrimenti fetch dalla rete
        return fetch(event.request);
      }
    )
  );
});