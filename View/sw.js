// Bhadela fund members' app service worker: keeps the app working offline.
// Bump VERSION whenever you upload changed files in this folder.
const VERSION = 'bhadela-view-v1';
const FILES = ['./', './index.html', './manifest.json', '../lib/chart.umd.min.js', '../icon-192.png', '../icon-512.png', '../icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bhadela-view-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// App files: serve from cache and refresh in the background. Fund data from GitHub is never cached here;
// the app keeps its own copy of the last figures it opened.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const network = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || network;
  }));
});
