/* GAINZ service worker: keeps the app working without internet.

   The app is served from the cache straight away, so it opens instantly
   and offline. When there is a connection, the newest index.html is fetched
   in the background; if it differs, the app offers a reload the next time
   it asks (on start and whenever it comes back to the front). So a normal code change needs no edit here.

   Change CACHE only when you add, rename or remove a file in SHELL. */
const CACHE = "gainz-shell-1";
const SHELL = [
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png",
  "./icons/icon-512.png",
  "./fonts/oswald-latin-400-normal.woff2",
  "./fonts/oswald-latin-500-normal.woff2",
  "./fonts/oswald-latin-600-normal.woff2",
  "./fonts/ibm-plex-sans-latin-400-normal.woff2",
  "./fonts/ibm-plex-sans-latin-500-normal.woff2",
  "./fonts/ibm-plex-sans-latin-600-normal.woff2",
  "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  "./fonts/ibm-plex-mono-latin-500-normal.woff2",
  "./fonts/ibm-plex-mono-latin-600-normal.woff2"
];
const PAGE = new URL("./index.html", self.registration.scope).href;
const FLAG = new URL("./__update-ready", self.registration.scope).href;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"})))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

/* fetch the page again; tell open windows when it changed */
async function refreshPage(cache, cached){
  try {
    const res = await fetch(PAGE, {cache: "no-cache"});
    if (!res.ok) return;
    const fresh = await res.clone().text();
    /* never swap a working app for a half upload or some other page */
    if (!fresh.includes("<title>GAINZ</title>") || !fresh.trimEnd().endsWith("</html>")) return;
    const old = cached ? await cached.clone().text() : null;
    if (fresh === old) return;
    await cache.put(PAGE, res);
    /* leave a note; the open app asks for it once it has started */
    if (old !== null) await cache.put(FLAG, new Response(String(Date.now())));
  } catch (e) { /* offline: keep what we have */ }
}

/* the app sends "check" when it starts or comes back to the front */
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "check") return;
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await refreshPage(cache, await cache.match(PAGE));
    if (await cache.match(FLAG)){
      await cache.delete(FLAG);
      if (e.source) e.source.postMessage({type: "updated"});
    }
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate"){
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(PAGE);
      if (cached){ e.waitUntil(refreshPage(cache, cached)); return cached; }
      try { const res = await fetch(req); if (res.ok) cache.put(PAGE, res.clone()); return res; }
      catch (err) { return new Response("GAINZ is nog niet offline beschikbaar. Open de app één keer met internet.", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}}); }
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, {ignoreSearch: true});
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  })());
});
