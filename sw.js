/* Keeps Rwendo working offline. Tries the network first so updates arrive,
   then falls back to the saved copy. Never touches other apps' caches. */
const PREFIX = "rwendo-";
const CACHE = PREFIX + "4.1.0";
const FILES = ["./", "./index.html", "./bricolage.woff2", "./privacy.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
// Nice to have offline. A missing picture must never stop an update.
const EXTRAS = ["./icon-maskable.png", "./icon-apple.png", "./logo.svg"];
self.addEventListener("install", e => { e.waitUntil((async () => {
    const c = await caches.open(CACHE), get = f => new Request(f, { cache: "reload" });
    await c.addAll(FILES.map(get));
    await Promise.allSettled(EXTRAS.map(f => c.add(get(f))));
    await self.skipWaiting();
  })()); });
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(n => n !== CACHE && n.startsWith(PREFIX));
    await Promise.all(old.map(n => caches.delete(n)));
    await self.clients.claim();
    if (!old.length) return;
    // Refresh screens left open on an older version, but only where nothing is being typed.
    for (const c of await self.clients.matchAll({ type: "window" }))
      if (/^#(home|menu|journey|milestones|progress|days)?$/.test(new URL(c.url).hash || "#")) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match(r, { ignoreSearch: true });
    const fresh = fetch(r.url, { cache: "no-cache" }).then(x => { if (x.ok) c.put(r, x.clone()); return x; });
    if (!saved) return fresh;
    // On a slow connection, open from the saved copy after two seconds.
    fresh.catch(() => {});
    return Promise.race([fresh.catch(() => saved), new Promise(done => setTimeout(() => done(saved), 2000))]);
  }));
});
