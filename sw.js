// Network pehle (update turant milein), internet na ho to cache se chale.
const CACHE = 'bijli-v1';
const TAILWIND = 'https://cdn.tailwindcss.com/';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg',
  'extra-levels.js?v=7', 'extra-levels2.js?v=4', 'extra-levels3.js?v=1', 'extra-levels4.js?v=3',
  'extra-levels5.js?v=3', 'extra-levels6.js?v=1', 'rating.js?v=2', 'parts3d.js?v=1',
  'effects.js?v=2', 'features.js?v=1'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES);
    try { await c.put(TAILWIND, await fetch(TAILWIND, { mode: 'no-cors' })); } catch (err) {}
  }));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || (url.origin !== location.origin && url.href !== TAILWIND)) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
    }
    return res;
  }).catch(async () =>
    (await caches.match(req)) ||
    (await caches.match(req, { ignoreSearch: true })) ||
    (req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
