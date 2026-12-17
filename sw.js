// Lyngdalstreffet – service worker: gjør appen tilgjengelig uten nett.
// Øk versjonsnummeret når filene endres.
const CACHE = 'lyngdalstreffet-v5';
const FILES = ['./', 'index.html', 'manifest.json', 'logo.png', 'fonts/orbitron.woff2', 'fonts/rajdhani-600.woff2', 'fonts/rajdhani-700.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || req.destination === 'document';
  if (isPage) {
    // Nett først for selve appen (så oppdateringer kommer med en gang), lagret kopi uten nett
    e.respondWith(fetch(req, {cache: 'no-store'}).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); }
      return res;
    }).catch(() => caches.match('index.html', {ignoreSearch: true}).then(r => r || caches.match('./'))));
    return;
  }
  // Bilder, font osv.: lagret kopi først
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
