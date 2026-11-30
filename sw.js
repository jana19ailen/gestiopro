/* GestioPro service worker · versión 20261130030120 */
const VERSION = 'gestiopro-20261130030120';
const PRECACHE = ["./Montserrat-Bold.ttf","./Montserrat-Regular.ttf","./apple-touch-icon.png","./favicon-64.png","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null)))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Firebase, Google, fuentes externas: van directo a la red
  const isNavigation = req.mode === 'navigate';
  event.respondWith(
    caches.match(isNavigation ? './index.html' : req).then((cached) => {
      const fetchPromise = fetch(req).then((res) => {
        // También refresca la copia de la página: así la próxima vez que se abre ya es la última versión subida.
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(isNavigation ? './index.html' : req, copy)).catch(() => {}); }
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
