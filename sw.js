const scope = new URL(self.registration.scope);
const PREFIX = 'italian-academy-v6-' + scope.pathname + ':';
const CACHE = PREFIX + 'studio-62';
const SHELL = ['./index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './apple-touch-icon.png', './progress.js', './academy.js', './cefr-lessons.js', './a1-lessons.js', './lesson-workshop.js', './studio.js', './studio.css', './academy-rome.jpg',
  './lessons-a1.js', './lessons-a2.js', './lessons-b1.js', './lessons-b2.js', './lessons-c1.js', './lessons-c2.js',
  './lesson-standard.js', './finals.js', './finals-a1.js', './finals-a2.js', './finals-b1.js', './finals-b2.js', './finals-c1.js', './finals-c2.js',
  './corrections-en.js', './grammar-notes.js', './verb-notes.js', './cheatsheet.js', './quiz-endings.js', './helpers.js', './pronouns.js', './word-order.js', './translate.js', './verb-stories-1.js', './verb-stories-2.js', './verb-stories-3.js', './verb-stories-4.js', './tenses.js', './learn-path.js', './learn-path.css', './journey.js', './prepositions.js', './native-talk.js', './pictures.js', './visuals.js', './gym-words.js', './farm-words.js', './tools-words.js', './life-words.js', './fast-words.js', './search-all.js', './effects.js', './words.js', './word-colors.js', './words.css', './motion.js', './motion.css', './layout.js', './layout.css', './tino/icons/actions.webp', './tino/icons/book.webp', './tino/icons/car.webp', './tino/icons/cards.webp', './tino/icons/coach.webp', './tino/icons/doctor.webp', './tino/icons/exams.webp', './tino/icons/farm.webp', './tino/icons/gym.webp', './tino/icons/home.webp', './tino/icons/listen.webp', './tino/icons/market.webp', './tino/icons/mistakes.webp', './tino/icons/pen.webp', './tino/icons/phrases.webp', './tino/icons/quick.webp', './tino/icons/quiz.webp', './tino/icons/sentences.webp', './tino/icons/star.webp', './tino/icons/talks.webp', './tino/icons/tools.webp', './tino/icons/words.webp', './tino/icons/work.webp', './opening.js', './my-words.js', './my-words.css', './jobs.js', './jobs.css', './craft.css', './memory.js', './tino-live.js', './tino/b-still.webp',
  './family.js', './family-find.js', './family/index.html', './family/family.js', './family/face-family.jpg', './family/face-nina.jpg', './family/face-beppe.jpg', './family/face-karim.jpg', './family/face-pina.jpg', './family/face-marco.jpg', './family/face-giulia.jpg', './family/face-ferri.jpg', './family/face-rita.jpg', './family/face-rossi.jpg', './family/face-sofia.jpg', './family/face-pepe.jpg', './family/face-micio.jpg', './strict.js', './coach-brain.js', './translator.js', './translator.css', './translator/worker.js', './translator/bergamot-translator-worker.js', './coach.js', './coach.css', './families.js', './endings.js', './word-quiz.js', './past.js', './families.css', './coach-words.txt', './journey.css', './fonts/bricolage.woff2', './fonts/figtree.woff2'];
/* Recorded voices. They are large and rarely change, so they live in their own cache and are not downloaded again with every update.
   After changing a recording, raise the number in VOICES. */
const VOICES = 'italian-academy-voices-1:' + scope.pathname;
const SOUND = ['./family/voice-nina.json', './family/voice-beppe.json', './family/voice-karim.json', './family/voice-pina.json', './family/voice-marco.json', './family/voice-giulia.json',
  './family/voice-rita.json', './family/voice-rossi.json', './family/voice-sofia.json', './family/voice-pepe.json', './family/voice-micio.json', './family/voice-acts.json', './tino/b-idle.webp', './family/talk-a1-nina.json',
  './family/talk-a1-beppe.json', './family/talk-a1-rita.json', './family/talk-a1-sofia.json', './family/talk-a2-karim.json', './family/talk-a2-giulia.json', './family/talk-a2-rossi.json',
  './family/talk-a2-pina.json', './family/talk-b1-marco.json', './family/talk-b1-karim.json', './family/talk-b1-nina.json', './family/talk-b1-pepe.json', './family/talk-b2-rossi.json',
  './family/talk-b2-giulia.json', './family/talk-b2-beppe.json', './family/talk-b2-marco.json', './family/talk-c1-pina.json', './family/talk-c1-rita.json', './family/talk-c1-karim.json',
  './family/talk-c1-micio.json', './family/talk-c2-pina.json', './family/talk-c2-beppe.json', './family/talk-c2-rossi.json', './family/talk-c2-pepe.json',
  './family/talk-a1-karim-2.json', './family/talk-a1-nina-2.json', './family/talk-a1-rita-2.json', './family/talk-a1-beppe-2.json', './family/talk-a2-marco-2.json', './family/talk-a2-giulia-2.json',
  './family/talk-a2-nina-3.json', './family/talk-a2-sofia-2.json', './family/talk-a2-karim-3.json', './family/talk-a2-rossi-2.json', './family/talk-b1-beppe-3.json', './family/talk-b1-rita-3.json',
  './family/talk-b1-marco-3.json', './family/talk-b1-giulia-3.json', './family/talk-b1-karim-4.json', './family/talk-b1-nina-4.json', './family/talk-b2-rossi-3.json', './family/talk-b2-pina-3.json',
  './family/talk-b2-beppe-4.json', './family/talk-b2-rita-4.json',
  './family/voice-jobs.json', './family/talk-a2-ferri-job1.json', './family/talk-a2-marco-job2.json', './family/talk-b1-rossi-job3.json', './family/talk-b1-ferri-job4.json', './family/talk-b1-rossi-job5.json', './family/talk-b1-ferri-job6.json', './family/talk-b2-rossi-job7.json', './family/talk-b2-ferri-job8.json', './family/talk-b1-ferri-job9.json', './family/talk-a2-marco-job10.json'];
const sounds = new Set(SOUND.map(file => new URL(file, scope).pathname));
const saveVoices = async () => {
  for (const name of await caches.keys()) if (name.startsWith('italian-academy-voices-') && name.endsWith(':' + scope.pathname) && name !== VOICES) await caches.delete(name);
  const cache = await caches.open(VOICES);
  for (const old of await cache.keys()) if (!sounds.has(new URL(old.url).pathname)) await cache.delete(old);
  for (const file of sounds) if (!await cache.match(file)) { try { await cache.add(new Request(file, {cache: 'reload'})); } catch (err) { return; } }
};
self.addEventListener('message', event => { if (event.data === 'voices') event.waitUntil(saveVoices()); });

const assets = new Set(SHELL.map(file => new URL(file, scope).pathname));

self.addEventListener('install', event => {
  // cache: 'reload' bypasses the HTTP cache so a new release never stores an older copy of a file.
  // skipWaiting: a new version takes over at once instead of waiting until every tab is closed
  // (a Home Screen app on iPhone is almost never fully closed, so users stayed on old versions).
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(file => new Request(file, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const upgraded = names.some(name => name !== CACHE && name.startsWith(PREFIX));
    await Promise.all(names.filter(name => name !== CACHE && (name.startsWith(PREFIX) || ['italian-academy-v6-use-1', 'italian-academy-v6-dev-2'].includes(name)))
      .map(name => caches.delete(name)));
    await self.clients.claim();
    // On an upgrade, reload the open pages once so they show the new version straight away.
    if (upgraded) {
      const open = await self.clients.matchAll({type: 'window'});
      open.forEach(client => { try { client.navigate(client.url); } catch (err) { /* ignore */ } });
    }
  })());
});

const offline = () => new Response('Offline: open Italian Academy once with internet so the lessons can be saved to this device.',
  {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});

// Re-download the app shell if the browser (e.g. iOS Safari) has cleared the cache.
const refill = cache => Promise.allSettled(SHELL.map(file => cache.add(new Request(file, {cache: 'reload'}))));

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin) return;
  const entry = url.pathname === scope.pathname || url.pathname === new URL('./index.html', scope).pathname;
  if (entry && event.request.mode === 'navigate') {
    // Always answer with a real Response. Cache first (offline), then network, then a plain message.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(new URL('./index.html', scope).pathname);
      if (cached) return cached;
      let res;
      try { res = await fetch(event.request); } catch (err) { return offline(); }
      try { event.waitUntil(refill(cache)); } catch (err) { /* refill is best effort */ }
      return res;
    })());
    return;
  }
  if (sounds.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(VOICES), cached = await cache.match(url.pathname);
      if (cached) return cached;
      try { const res = await fetch(event.request); if (res.ok) event.waitUntil(cache.put(url.pathname, res.clone())); return res; } catch (err) { return offline(); }
    })());
    return;
  }
  if (assets.has(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(url.pathname);
      if (cached) return cached;
      try { return await fetch(event.request); } catch (err) { return offline(); }
    })());
  }
});
