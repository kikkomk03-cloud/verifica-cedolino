// Service worker: tiene in cache l'app per usarla anche senza rete.
// Cambia VERSIONE a ogni pubblicazione, così i telefoni scaricano i file nuovi.
const VERSIONE = 'vc-1.0.1';
const FILE = ['./', 'index.html', 'motore.js', 'pdf.min.js', 'pdf.worker.min.js', 'manifest.webmanifest',
  'icone/icona-192.png', 'icone/icona-512.png', 'icone/apple-touch-icon.png', 'icone/icona-maskable-512.png', 'privacy.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
