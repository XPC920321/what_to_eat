// 離線快取：App 本體先從快取開，背景再更新；地圖和店家查詢一律走網路。
const CACHE = "eat-what-9f8d0d5c68";
// 菜單辨識的模型（約 36MB）放在自己的快取，App 改版時不用重新下載；換模型時改這個名字
const OCR = "eat-what-ocr-43d2516c";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "img/food/bread.png", "img/food/noodle.png", "img/food/plate.png", "img/food/rice.png", "img/food/soup.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== OCR).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 跨來源隔離：頁面加上這兩個標頭，菜單辨識才能同時用多個 CPU 核心（GitHub Pages 不能自己設標頭，由這裡補）。
// credentialless：外部字型、地圖照常載入，只是不帶 cookie。
const isolate = r => {
  if (!r || r.type === "opaque" || r.status === 0) return r;
  const h = new Headers(r.headers);
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("Cross-Origin-Embedder-Policy", "credentialless");
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
};
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (u.pathname.includes("/ocr/")) {   // first use downloads it once, then it is always read from the phone
    e.respondWith(caches.open(OCR).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  const page = e.request.mode === "navigate";
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; }).catch(() => hit);
    return hit || net;
  }).then(r => page ? isolate(r) : r));
});
