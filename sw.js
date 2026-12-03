/* 快取名稱必須獨立，不可同校內其他開放日遊戲共用或互相清除。
 * 啟動時只清理本遊戲（此前綴）舊版快取，絕不可刪走其他遊戲嘅 cache。 */
const CACHE = "openday-millionaire-2026-v4";
const PREFIX = "openday-millionaire-2026-";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/questions.js",
  "./js/i18n.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./manifest-en.webmanifest",
  "./assets/school-logo.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.svg",
  "./icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(PREFIX) && k !== CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        const copy = res.clone();
        if (res.ok && new URL(req.url).origin === self.location.origin) {
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
