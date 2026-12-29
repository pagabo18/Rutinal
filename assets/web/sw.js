// Service worker de Rutinal (PWA): app shell offline-first.
// Sube la versión del caché en cada release para forzar actualización.
const CACHE = 'rutinal-v2.9.6';
const SHELL = [
  './',
  './index.html',
  './i18n_extra.js',
  './i18n.js',
  './pro.js',
  './food_db.js',
  './recipes.js',
  './rt_import.js',
  './ex3d.js',
  './ex3d_map.js',
  './gym_db.js',
  './gym_steps.js',
  './gym_names_es.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './privacy.html',
  './img/ph-gym.jpg',
  './img/ph-squat.jpg',
  './img/ph-deadlift.jpg',
  './img/ph-bench.jpg',
  './img/ph-pullup.jpg',
  './img/tpl-diet-cut.svg',
  './img/tpl-diet-bulk.svg',
  './img/tpl-diet-maint.svg',
  './img/tpl-diet-lowcarb.svg',
  './img/tpl-targets.svg',
  './img/tpl-note.svg',
  './img/tpl-goal.svg',
  './img/tpl-phase.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== 'rutinal-gym-img' && k !== 'rutinal-ex3d').map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Imágenes de ejercicios (free-exercise-db en GitHub): caché primero, para verlas sin conexión
  if (url.hostname === 'raw.githubusercontent.com' && url.pathname.startsWith('/yuhonas/free-exercise-db/')) {
    e.respondWith(caches.open('rutinal-gym-img').then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok || res.type === 'opaque') c.put(e.request, res.clone());
      return res;
    }))));
    return;
  }
  // Ejercicios en 3D (movimientos, cuerpo y máquinas, de un commit fijo en GitHub; la copia propia o,
  // en apps sin actualizar, el repo original): caché primero.
  // Son archivos que no cambian; se guardan los últimos 150 para no llenar el teléfono.
  if (url.hostname === 'raw.githubusercontent.com' && /^\/(pagabo18|cihataykas)\/talktofit-3d-exercises\//.test(url.pathname)) {
    e.respondWith(caches.open('rutinal-ex3d').then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) c.put(e.request, res.clone()).then(() => c.keys()).then((ks) => Promise.all(ks.slice(0, Math.max(0, ks.length - 150)).map((k) => c.delete(k)))).catch(() => {});
      return res;
    }))));
    return;
  }
  // APIs externas (USDA / Open Food Facts): siempre red, sin caché
  if (url.origin !== self.location.origin) return;
  // App shell: red primero (para tomar updates) con caché como respaldo offline
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html')))
  );
});
