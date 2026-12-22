// Qadam offline copy. Covers all courses (SAT at ./, IELTS at ielts/, General English at english/).
// The app's own files open straight from the saved copy (no waiting on the network), and each open checks for a newer
// version in the background. When a course page has changed, the open page is told, and boot.js offers a reload.
// Firebase's library files and the fonts have the version in their address, so once saved they never need the network.
const C = 'qadam-v9', LIB = 'qadam-lib-v1';
const CORE = ['./', 'index.html', 'config.js', 'boot.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'ai-tutor.html', 'ielts/', 'english/', 'english/content/index.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== LIB && /^qadam-(lib-)?v\d+$/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// A course page is saved under its folder ('/', '/ielts/', '/english/'), whatever query or index.html the address had.
const pageKey = u => new Request(u.origin + u.pathname.replace(/index\.html$/, ''));
const same = (a, b) => { const h = r => [r.headers.get('etag'), r.headers.get('last-modified'), r.headers.get('content-length')].join('|'); return h(a) === h(b); };
const tell = () => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => c.postMessage({ type: 'qadam-updated' })));

self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (u.origin === location.origin && u.searchParams.has('fresh')) return; // "Check my duels" asks the network for the newest page itself
  if (u.origin !== location.origin) {
    // Firebase library (versioned) and Google Fonts files: saved once, then served from the device.
    if ((u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) || u.hostname === 'fonts.gstatic.com' || u.hostname === 'fonts.googleapis.com')
      e.respondWith(caches.open(LIB).then(c => c.match(req).then(hit => {
        const net = () => fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; });
        // The fonts list (fonts.googleapis.com) has no version in its address, so it is refreshed in the background.
        if (hit && u.hostname === 'fonts.googleapis.com') e.waitUntil(net().catch(() => {}));
        return hit || net();
      })));
    return;
  }
  if (/[?&]v=/.test(u.search) && !/\.json$/.test(u.pathname)) {
    // Versioned files (boot.js?v=…): the address changes with the content, so a saved copy is always right.
    e.respondWith(caches.open(C).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  const nav = req.mode === 'navigate';
  const key = nav ? pageKey(u) : req;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(key) || (nav ? await c.match(req, { ignoreSearch: true }) : null);
    // Always check the network too (a quick "not modified" when nothing changed), and save what comes back.
    const net = fetch(req, { cache: 'no-cache' }).then(r => {
      if (r.ok && r.type === 'basic') {
        const changed = nav && hit && !same(hit, r);
        c.put(key, r.clone()).then(() => { if (changed) return tell(); });
      }
      return r;
    });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => c.match(/\/ielts\//.test(u.pathname) ? 'ielts/' : /\/english\//.test(u.pathname) ? 'english/' : './'));
  }));
});
