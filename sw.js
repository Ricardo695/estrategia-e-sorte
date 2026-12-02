/* Service worker do Estratégia e Sorte.
   Estratégia "sempre online": tudo é buscado da internet a cada abertura,
   então as mudanças que você publicar chegam na hora para todos.
   Sem internet, mostra apenas a página offline.html. */
const CACHE = 'es-offline-v1';
const OFFLINE = ['offline.html', 'icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(OFFLINE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // APIs de resultados e fontes: direto da internet

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
      .catch(() => caches.match('offline.html')));
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => caches.match(req).then(r => r || Response.error())));
});
