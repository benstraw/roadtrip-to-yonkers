// Saves the whole guide on the device so it works without signal.
// Pages are served from the saved copy first and refreshed in the background.
const CACHE = 'guide-__VERSION__';
const ASSETS = __ASSETS__;

// "/days/day-1.html", "/days/day-1" and "/index.html" -> one key each, so the
// cache matches whether or not the host drops the .html extension.
const keyFor = (url) => {
  const u = new URL(url, self.location.origin);
  let p = u.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  return u.origin + (p || '/');
};

// Store a fresh copy of the response (a redirected response can't be replayed
// for a page load).
async function store(cache, key, res) {
  if (!res || !res.ok) return;
  const body = await res.blob();
  await cache.put(key, new Response(body, { status: 200, headers: res.headers }));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const queue = ASSETS.slice();
    const worker = async () => {
      while (queue.length) {
        const path = queue.shift();
        try { await store(cache, keyFor(path), await fetch(path, { cache: 'no-cache' })); } catch { /* retried at next update */ }
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('guide-') && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = keyFor(req.url);
    const saved = await cache.match(key);
    const network = fetch(req).then(async (res) => {
      if (res.ok) await store(cache, key, res.clone());
      return res;
    });
    if (saved) {
      event.waitUntil(network.catch(() => {}));
      return saved;
    }
    try {
      return await network;
    } catch {
      return (await cache.match(keyFor('/404.html'))) ||
        new Response('Offline, and this page was not saved.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    }
  })());
});
