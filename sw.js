const CACHE = "unlockenglish-v6";
const STATIC = ["./", "index.html", "css/styles.css", "manifest.webmanifest", "assets/logo.svg", "assets/study.svg", "assets/talk.svg", "assets/icon-192.png", "assets/icon-512.png"];

async function precache() {
  const html = await (await fetch("index.html", { cache: "reload" })).text();
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(([, src]) => src);
  const cache = await caches.open(CACHE);
  await cache.addAll([...STATIC, ...scripts].map((url) => new Request(url, { cache: "reload" })));
  await self.skipWaiting();
}

async function removeOldCaches() {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name)));
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener("install", (event) => event.waitUntil(precache()));
self.addEventListener("activate", (event) => event.waitUntil(removeOldCaches()));
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method === "GET" && new URL(request.url).origin === self.location.origin) {
    event.respondWith(networkFirst(request));
  }
});
