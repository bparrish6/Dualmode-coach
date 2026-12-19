const CACHE = 'dualmode-pwa-allplans-v4';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './hybrid-plan.html', './hybrid-plan.js', './nutrition.html', './nutrition.js','./meals.js','./exercise-collection.html','./exercise-collection.js','./progression.html','./progression.js','./progression-engine.js'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) { const clone = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, clone)); }
    return response;
  }).catch(() => caches.match(event.request)));
});
