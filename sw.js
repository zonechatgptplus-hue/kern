// Установленная игра открывается и без интернета. Есть сеть: всегда берём свежую версию, копия нужна только на случай, когда сети нет.
const C = 'kern-1', CORE = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kern-') && k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
const save = async (key, r) => { if (r.status === 200) { const c = await caches.open(C); await c.put(key, r.clone()); } return r; };
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return;
  const u = new URL(q.url), own = u.origin === location.origin, font = /(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);
  if (q.mode === 'navigate' && own) {
    // страница: сеть, а если её нет или она молчит восемь секунд, последняя копия
    e.respondWith((async () => {
      const old = await caches.match('./'), net = fetch(q).then(r => save('./', r));
      if (!old) return net;
      return Promise.race([net.catch(() => old), new Promise(r => setTimeout(() => r(old), 8000))]);
    })());
  } else if (font || own && /\.(mp3|png|webmanifest)$/.test(u.pathname)) {
    e.respondWith(caches.match(q).then(r => r || fetch(q).then(r => save(q, r))));
  }
});
