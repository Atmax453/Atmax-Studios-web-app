// Keeps the app's own files on the phone, so it still opens with no signal.
// Map pictures, new routes and chat still need internet.
const CACHE = "gate-to-gate-v35";
const FILES = ["", "rider/", "office/", "core.css?v=35", "core.js?v=35", "office.js?v=35", "rider.js?v=35", "customer.js?v=35", "supabase.js", "places/winneba.json?v=35", "logo.svg", "logo-light.svg", "icon.svg", "fonts/overpass.woff2", "fonts/overpass-ext.woff2"];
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
