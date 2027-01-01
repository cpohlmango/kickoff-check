/* Kickoff Check service worker: keeps the app itself available offline and picks up new versions.
   Live data (Sleeper, ESPN) is never cached here; the app keeps its own last check. */
const CACHE = "kickoff-check-v15";
const SHELL = ["./", "index.html", "manifest.webmanifest", "taxi-evidence.json", "icon-192.png?v=5", "icon-512.png?v=5", "icon-maskable-512.png?v=5", "apple-touch-icon.png?v=5", "favicon.ico?v=5"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if(e.request.method !== "GET" || u.origin !== location.origin) return;   // Sleeper and ESPN go straight to the network
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
