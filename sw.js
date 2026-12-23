// Incrémenter VERSION à chaque mise à jour des fichiers pour vider l'ancien cache.
const VERSION = 'guitare-v17';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'tete.png'];
// skipWaiting + claim : la nouvelle version prend la main sans attendre la fermeture de l'appli.
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Réseau d'abord (version à jour), cache en secours hors ligne.
self.addEventListener('fetch', e => e.respondWith(fetch(e.request).then(r => { if (r.ok && e.request.method === 'GET') { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request))));
