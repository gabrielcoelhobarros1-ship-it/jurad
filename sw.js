// Service worker do JuRad: guarda o app no aparelho para abrir sem internet.
const CACHE = 'jurad-ae1aa50db8';
const ASSETS = ["./", "./apple-touch-icon.png", "./banco.js", "./biblioteca.js", "./desenhos.js", "./favicon-48.png", "./icon-192.png", "./icon-512.png", "./index.html", "./licoes.js", "./manifest.webmanifest", "./marca.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonte = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonte) return;
  e.respondWith(caches.match(req, {ignoreSearch: url.origin === location.origin}).then(hit => {
    const rede = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    return hit || rede;
  }));
});
