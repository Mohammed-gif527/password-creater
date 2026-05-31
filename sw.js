const CACHE = 'pwapp-v2';
const FILES = ['./','./index.html','./manifest.json'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
    self.skipWaiting();
});

self.addEventListener('fetch', e => {
    e.respondWith(
        fetch(e.request).then(res => {
            if (e.request.method === 'GET') {
                caches.open(CACHE).then(c => c.put(e.request, res.clone()));
            }
            return res;
        }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    );
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE ? caches.delete(k) : null))));
    self.clients.claim();
});