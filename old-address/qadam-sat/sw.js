// Replaces Qadam's old offline copy at said26998.github.io/qadam-sat/.
// Phones that installed the app there keep its saved copy until a new sw.js arrives; this one deletes the saved
// copy, removes itself, and sends any open Qadam window to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    const u = new URL(c.url);
    c.navigate('https://qadam-sat.github.io/' + u.pathname.replace(/^\/qadam-sat\/?/, '') + u.search + u.hash).catch(() => {});
  }
})()));
