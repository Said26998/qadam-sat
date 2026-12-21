// Replaces Qadam's old offline copy at said26998.github.io/qadam-sat/.
// Phones that installed the app there keep its saved copy until a new sw.js arrives; this one deletes the saved
// copy, removes itself, and reloads any open Qadam window, so the forwarding page (carry.js) runs and moves it to the
// new address together with the progress saved in this browser.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    // Reload the page here, now without the old copy: the forwarding page then takes this browser's saved progress along.
    c.navigate(c.url).catch(() => {});
  }
})()));
