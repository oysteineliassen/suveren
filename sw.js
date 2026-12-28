// Lagrer hele spillet på telefonen. Ny versjon hentes i bakgrunnen og brukes neste gang spillet åpnes.
const V = 'suveren-b61be02c0b', F = ["./", "./index.html", "./three.module.min.js", "./farge.webp", "./relieff.webp", "./figurer.json", "./lyd.mp3", "./anybody.woff2", "./archivo.woff2", "./manifest.webmanifest", "./ikon-192.png", "./ikon-512.png", "./ikon-maske.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('suveren-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request))); });
