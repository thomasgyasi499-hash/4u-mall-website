// 4-U Mall Service Worker
const CACHE_NAME = '4u-mall-v3';
const URLS_TO_CACHE = ['/'];

self.addEventListener('install', function(event) {
  console.log('SW: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(URLS_TO_CACHE);
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(event) {
  console.log('SW: Activating...');
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.filter(function(name) {
          return name !== CACHE_NAME;
        }).map(function(name) {
          return caches.delete(name);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event) {
  // Only handle navigation requests
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(function(response) {
          // Cache successful responses
          var responseClone = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(event.request, responseClone);
          });
          return response;
        })
        .catch(function() {
          // If offline, return cached version
          return caches.match('/').then(function(cached) {
            return cached || new Response('<h1>You are offline</h1><p>Please check your internet connection and try again.</p>', {
              headers: {'Content-Type': 'text/html'}
            });
          });
        })
    );
  }
});
