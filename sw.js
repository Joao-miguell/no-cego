// guarda o jogo no aparelho: abre sem internet e atualiza por trás
const C = 'nocego-31b60f17';
const ARQ = ['./', 'three.min.js', 'lilita.woff2', 'rubik-500.woff2', 'rubik-700.woff2', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(ARQ.map(u => new Request(u, { cache: 'reload' }))))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nocego-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
