const CACHE_NAME = "school-time-table-time-v25";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./timetable.json", "./icon-180.png", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(async (cache) => {
    await cache.addAll(["./", "./index.html", "./manifest.webmanifest", "./timetable.json"]);
    // A missing icon must not stop offline setup.
    await Promise.allSettled(APP_SHELL.filter((f) => f.endsWith(".png")).map((f) => cache.add(f)));
  }));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("school-time-table-") && k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/timetable.json")) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: "no-store" });
        if (fresh.ok) (await caches.open(CACHE_NAME)).put("./timetable.json", fresh.clone());
        return fresh;
      } catch (_) {
        return (await caches.match("./timetable.json")) || new Response(JSON.stringify({ updated_at: "", data: {} }), { headers: { "Content-Type": "application/json" } });
      }
    })());
    return;
  }

  if (req.mode === "navigate" || url.pathname.endsWith("/index.html")) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: "no-cache" });
        if (fresh.ok) (await caches.open(CACHE_NAME)).put("./index.html", fresh.clone());
        return fresh;
      } catch (_) {
        return caches.match("./index.html");
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(req);
    const network = fetch(req).then((res) => {
      if (res.ok) caches.open(CACHE_NAME).then((c) => c.put(req, res.clone()));
      return res;
    }).catch(() => cached);
    return cached || network;
  })());
});
