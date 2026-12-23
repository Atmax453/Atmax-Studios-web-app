// Keeps the app's own files on the phone, so it still opens with no signal.
// Map pictures, new routes and chat still need internet.
const CACHE = "gate-to-gate-v10";
const FILES = ["", "rider/", "customer/", "core.css?v=10", "core.js?v=10", "office.js?v=10", "rider.js?v=10", "customer.js?v=10", "fonts/bricolage.woff2", "fonts/bricolage-ext.woff2"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => self.registration.scope + f))).catch(() => {}));
});
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("gate-to-gate-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === "navigate" ? u.origin + u.pathname : u.href;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try { const res = await fetch(e.request); if (res.ok) await cache.put(key, res.clone()); return res; }
    catch (err) { return (await cache.match(key)) || Response.error(); }
  })());
});
