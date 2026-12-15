const scope = new URL(self.registration.scope);
const PREFIX = 'italian-academy-v6-' + scope.pathname + ':';
const CACHE = PREFIX + 'studio-3';
const SHELL = ['./index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './apple-touch-icon.png', './progress.js', './academy.js', './cefr-lessons.js', './a1-lessons.js', './lesson-workshop.js', './studio.js', './studio.css', './academy-rome.jpg'];
const assets = new Set(SHELL.map(file => new URL(file, scope).pathname));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name !== CACHE && (name.startsWith(PREFIX) || ['italian-academy-v6-use-1', 'italian-academy-v6-dev-2'].includes(name)))
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin) return;
  const entry = url.pathname === scope.pathname || url.pathname === new URL('./index.html', scope).pathname;
  if (entry && event.request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(cache => cache.match('./index.html')));
    return;
  }
  if (assets.has(url.pathname)) {
    event.respondWith(caches.open(CACHE).then(async cache =>
      await cache.match(url.pathname) || fetch(event.request)));
  }
});
