/* Service Worker: App-Shell und Bibliotheken offline verfügbar machen.
   Version kommt aus config.js. Bei neuer Version: neue Caches anlegen, alte löschen, die App zeigt „Neue Version verfügbar“. */
// VERSION: 1.0.0
importScripts('config.js');
const V = self.APP_CONFIG.VERSION;
const SHELL = 'lvlfin-shell-' + V;
const OCR = 'lvlfin-ocr-t7'; // Tesseract (ca. 5 MB) wird erst beim ersten Scan geladen und bleibt über Updates hinweg erhalten
const ASSETS = [
  './', 'index.html', 'app.js', 'styles.css', 'config.js', 'manifest.webmanifest', 'datenschutz.html', 'impressum.html',
  'fonts/outfit-latin-wght-normal.woff2', 'fonts/outfit-latin-ext-wght-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon.svg',
  'lib/jspdf/jspdf.umd.min.js', 'lib/pdfjs/pdf.min.js', 'lib/pdfjs/pdf.worker.min.js',
  'lib/tesseract/tesseract.min.js', 'lib/tesseract/worker.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('lvlfin-shell-') && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // keine externen Aufrufe
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html', { cacheName: SHELL }).then(r => r || fetch(req)));
    return;
  }
  if (url.pathname.includes('/lib/tesseract/core/') || url.pathname.includes('/lib/tesseract/lang/')) {
    e.respondWith(caches.open(OCR).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
