self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => clients.forEach((c) => {
        try {
          const u = new URL(c.url);
          const p = u.pathname.replace(/^\/muhasabati/, '') || '/';
          c.navigate('https://muhasabati.github.io' + (p === '/index.html' ? '/' : p) + u.search + u.hash);
        } catch (_) {}
      }))
  );
});
