// Französisch-Trainer: App-Installation und Offline-Start.
// Immer zuerst die neueste Fassung aus dem Netz holen (Updates kommen sofort an); ohne Netz die zuletzt geladene.
// Der Lernstand liegt NICHT hier, sondern im Speicher des Browsers – ein Update ändert ihn nicht.
const CACHE = 'fr-trainer-app';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
    .catch(() => caches.match(req).then(r => r || caches.match('./'))));
});
