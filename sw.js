// 자동 생성(scripts/write-sw.mjs). 고치지 말 것.
const CACHE = 'eng-dd3c8aa2412d';
const FILES = ["./","assets/index-AoPmdV_L.js","assets/index-BY7qIWAz.css","course.json","course.version","delete-account.html","drill.json","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","phones.txt","voice/clips.json"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('eng-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))));
});
