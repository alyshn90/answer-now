// Sürüm değiştirince (v1 → v2) eski önbellek silinir. Dosyaları güncelledikten sonra numarayı artırmanız yeterli.
const V = 'answer-now-v7';
const FILES = ['./', 'index.html', 'sonuc.html', 'ogrenci.html', 'coktan.html', 'manifest.webmanifest', 'data/topics.js', 'data/students.example.js',
  'data/students.js', 'lib/qrcode.js', 'peerjs.min.js', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  // students.js yoksa (gizlilik için yüklenmediyse) kurulum bozulmasın
  e.waitUntil(caches.open(V).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// İnternet varsa her zaman en yeni dosya; yoksa önbellekten (çevrimdışı çalışır)
self.addEventListener('fetch', e => {
  const r = e.request;
  if(r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => { if(res.ok){ const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
