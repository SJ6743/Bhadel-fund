// Bhadela fund service worker: keeps the app working offline.
// Bump VERSION whenever you upload changed files, so phones pick up the update.
const VERSION = 'bhadela-fund-v6';
const FILES = ['./', './index.html', './manifest.json', './lib/chart.umd.min.js', './lib/exceljs.min.js', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('bhadela-fund-') || k.startsWith('savings-pool-')) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Serve from the cache straight away, and refresh the cache in the background when online.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const network = fetch(e.request).then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; }).catch(() => cached);
    return cached || network;
  }));
});
