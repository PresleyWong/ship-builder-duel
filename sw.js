/* Ship Builder Duel service worker: precaches the whole game so it plays offline.
   The cache name comes from version.js: bump SBD_VERSION there whenever any file changes,
   so players get the update. */
importScripts('./version.js');
const VERSION = 'sbd-' + self.SBD_VERSION;
const PRECACHE = [
  './', './index.html', './version.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './vendor/three/three.min.js', './vendor/three/CopyShader.js', './vendor/three/LuminosityHighPassShader.js',
  './vendor/three/GammaCorrectionShader.js', './vendor/three/EffectComposer.js', './vendor/three/RenderPass.js',
  './vendor/three/ShaderPass.js', './vendor/three/UnrealBloomPass.js', './vendor/three/OrbitControls.js',
  './vendor/three/RoomEnvironment.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(PRECACHE)));
});
// A new version waits until the player taps "Reload" in the update banner.
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: serve from cache, refresh in the background (falls back to system fonts offline)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Pages: network first so updates arrive, cached copy when offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { caches.open(VERSION).then(c => c.put('./index.html', r.clone())); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Everything else: cache first
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
