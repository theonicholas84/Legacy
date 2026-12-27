const cache = "legacy-02";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(cache)
      .then((c) =>
        c.addAll([
          "./",
          "./sim.js",
          "./geo.js",
          "./map.js",
          "./tips.js",
          "./style.css",
          "./ui.js",
          "./manifest.webmanifest",
          "./icon.svg",
        ]),
      ),
  );
self.onfetch = (e) =>
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
