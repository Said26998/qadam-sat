// Network first, falling back to the cached copy so the app opens offline. Covers all courses (SAT at ./, IELTS at ielts/, General English at english/).
const C = 'qadam-v7';
const CORE = ['./', 'index.html', 'config.js', 'boot.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'ai-tutor.html', 'ielts/', 'english/', 'english/content/index.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && /^qadam-v\d+$/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match(/\/ielts\//.test(u.pathname) ? 'ielts/' : /\/english\//.test(u.pathname) ? 'english/' : 'index.html'))));
});
