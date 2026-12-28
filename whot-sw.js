const CACHE = 'whot-v1';
const FILES = [
  'whot.html',
  'whot-manifest.json',
  'IMG-20261228-WA7134.jpg',
  'IMG-20261228-WA1985.jpg',
  'IMG-20261228-WA6244.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('whot-') && k !== CACHE)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() =>
        caches.match(e.request, {ignoreSearch: true})
          .then(hit => hit || caches.match('whot.html'))
      )
  );
});
