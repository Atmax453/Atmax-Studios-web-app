// Keeps the page itself on the rider's phone, so it still opens with no signal.
// Map pictures and routes still need internet.
const CACHE = "gate-to-gate-v1";
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const page = self.registration.scope, res = await fetch(page);
    if (res.ok) await (await caches.open(CACHE)).put(new URL(page).pathname, res);
  })().catch(() => {}));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), key = new URL(e.request.url).pathname;
    try {
      const res = await fetch(e.request);
      if (res.ok) await cache.put(key, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
