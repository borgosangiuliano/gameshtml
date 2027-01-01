// GamesHTML.it - Service Worker (PWA)
// Aggiunto 01/01/2027: serve solo a rendere il sito installabile come app
// (Android/Chrome) e a dare un minimo di resilienza offline alla "shell"
// del sito (nav, css, icone). NON mette mai in cache le pagine dei giochi
// (/giochi/ e /play/): quelle devono sempre arrivare fresche dalla rete,
// così un aggiornamento a un gioco si vede subito, senza cache vecchie.

const CACHE_NAME = 'gameshtml-shell-v1';
const SHELL_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/assets/img/icon-192.png',
  '/assets/img/icon-512.png'
];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_ASSETS).catch(function () {
        // non bloccante se un asset non si riesce a precaricare
      });
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Mai toccare le pagine di gioco o dati dinamici: solo rete diretta.
  if (url.pathname.startsWith('/giochi/') || url.pathname.startsWith('/play/')) return;

  event.respondWith(
    caches.match(req).then(function (cached) {
      var fetchPromise = fetch(req)
        .then(function (res) {
          if (res && res.status === 200 && res.type === 'basic') {
            var resClone = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, resClone); });
          }
          return res;
        })
        .catch(function () { return cached; });
      return cached || fetchPromise;
    })
  );
});
