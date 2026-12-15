const scope = new URL(self.registration.scope);
const PREFIX = 'italian-academy-v6-' + scope.pathname + ':';
const CACHE = PREFIX + 'studio-10';
const SHELL = ['./index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './apple-touch-icon.png', './progress.js', './academy.js', './cefr-lessons.js', './a1-lessons.js', './lesson-workshop.js', './studio.js', './studio.css', './academy-rome.jpg',
  './lessons-a1.js', './lessons-a2.js', './lessons-b1.js', './lessons-b2.js', './lessons-c1.js', './lessons-c2.js',
  './lesson-standard.js', './finals.js', './finals-a1.js', './finals-a2.js', './finals-b1.js', './finals-b2.js', './finals-c1.js', './finals-c2.js',
  './corrections-en.js', './learn-path.js', './learn-path.css'];
const assets = new Set(SHELL.map(file => new URL(file, scope).pathname));

self.addEventListener('install', event => {
  // cache: 'reload' bypasses the HTTP cache so a new release never stores an older copy of a file.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(file => new Request(file, {cache: 'reload'})))));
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
