// Keeps a copy of the game on the phone so it opens fast and works without a connection.
// Pages and code: newest first, saved copy if there is no signal. Pictures and music: saved copy first.
const V = 'takeover-24';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'index.html', 'text.js', 'actors.js', 'riders.js', 'props.js', 'maps.js', 'story.js', 'city.js', 'favours.js', 'sound.js', 'game.js']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const save = r => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(V).then(q => q.put(e.request, c)); } return r; };
  e.respondWith(/\.(webp|mp3|woff2|png|jpg)$/.test(u.pathname) ? caches.match(e.request).then(h => h || fetch(e.request).then(save)) : fetch(e.request, { cache: 'no-cache' }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('./'))));
});
