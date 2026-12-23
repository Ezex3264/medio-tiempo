// Guarda la app para usarla sin internet. Con conexión, busca siempre la última versión.
const C = 'medio-tiempo-1', A = ['./', 'app.bin', 'manifest.json', 'icono-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(A))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const save = r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; };
  e.respondWith(u.pathname.includes('/lector/') ? caches.match(e.request).then(r => r || fetch(e.request).then(save)) : fetch(e.request).then(save).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
