// Offline-Cache für die gehostete Variante. Netz zuerst, damit Updates sofort ankommen.
const CACHE = "spanisch-coach-5";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => {
  // Nur eigene Dateien cachen, nie Antworten der GitHub-API
  const url = new URL(e.request.url);
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (e.request.method !== "GET" || (url.origin !== location.origin && !font)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
