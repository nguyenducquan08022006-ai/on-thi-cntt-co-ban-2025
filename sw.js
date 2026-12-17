const CACHE_NAME = "bk-cntt-2025-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./data/questions.js",
  "./data/practical_guides.js",
  "./js/app.js",
  "./assets/favicon.svg",
  "./assets/icon-192.png",
  "./assets/questions/q55.png",
  "./assets/questions/q71.png",
  "./assets/questions/q72.png",
  "./assets/questions/q73.png",
  "./assets/questions/q89.png",
  "./assets/questions/q90.png",
  "./assets/questions/q193.png",
  "./assets/questions/q194.png",
  "./assets/questions/q195.png",
  "./assets/questions/q211.png",
  "./assets/questions/q215.png",
  "./assets/questions/q216.png",
  "./assets/questions/q217.png",
  "./assets/questions/q228.png",
  "./assets/questions/q246.png",
  "./assets/questions/q272.png",
  "./assets/questions/q279.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Network-first with cache fallback so updates arrive immediately while still working 100% offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match("./index.html"))
      )
  );
});
