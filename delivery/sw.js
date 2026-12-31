const CACHE = "gate-to-gate-v42";
const FILES = ["", "rider/", "office/", "core.css?v=42", "core.js?v=42", "office.js?v=42", "rider.js?v=42", "customer.js?v=42", "supabase.js", "places/winneba.json?v=42", "voice.json?v=42", "logo.svg", "logo-light.svg", "icon.svg", "fonts/overpass.woff2", "fonts/overpass-ext.woff2"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => self.registration.scope + f))).catch(() => {
  }));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("gate-to-gate-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === "navigate" ? u.origin + u.pathname : u.href;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) await cache.put(key, res.clone());
      return res;
    } catch (err) {
      return await cache.match(key) || Response.error();
    }
  })());
});

/* alerts from the send_push function: t title, b text, u page to open, g group (a newer one replaces the older), s stay on screen */
self.addEventListener("push", (e) => e.waitUntil((async () => {
  let m = {};
  try {
    m = e.data.json();
  } catch (x) {
  }
  const url = new URL(m.u || "./", self.registration.scope), ios = /iPhone|iPad|Macintosh/.test(self.navigator.userAgent);
  // the page already shows this with its own sound. iPhone wants a notification every time
  if (!ios && m.g !== "test") for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) if (c.focused && c.url.split("?")[0] === url.href || c.focused && !url.hash && new URL(c.url).pathname === url.pathname) return;
  const calling = /^call/.test(m.g || "") && m.s;
  await self.registration.showNotification(m.t || "Dropin", { body: m.b || "Tap to open Dropin.", tag: m.g || "dropin", renotify: true, requireInteraction: !!m.s, icon: self.registration.scope + "icon-512.png", badge: self.registration.scope + "badge.png", vibrate: calling ? [600, 300, 600, 300, 600, 300, 600] : [200, 100, 200], data: { url: url.href } });
})()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = e.notification.data && e.notification.data.url || self.registration.scope, u = new URL(url);
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true }), same = all.find((c) => c.url === url) || all.find((c) => new URL(c.url).pathname === u.pathname);
    if (same) try {
      const c = await same.focus();
      if (u.hash && c.url !== url) await c.navigate(url);
      return;
    } catch (x) {
    }
    await self.clients.openWindow(url);
  })());
});
