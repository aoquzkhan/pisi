// Çevrimdışı açılış için sayfa dosyalarını saklar. Veri istekleri hiç saklanmaz, her zaman en güncel veri gelir.
const SURUM = "pisi-v1";
const DOSYALAR = ["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  // önce ağ, olmazsa saklanan kopya
  e.respondWith(fetch(e.request).then(r => {
    const kopya = r.clone();
    caches.open(SURUM).then(c => c.put(e.request, kopya));
    return r;
  }).catch(() => caches.match(e.request)));
});
