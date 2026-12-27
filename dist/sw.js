const cache='legacy-01'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./sim.js','./map.js','./ui.js','./manifest.webmanifest','./icon.svg'])))
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
