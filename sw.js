/* Service worker: guarda la app en el celular para que funcione sin internet.
   Cambia VERSION cada vez que publiques cambios para que los celulares se actualicen. */
const VERSION = 'acs-1.1.0';
const ARCHIVOS = ['./', './index.html', './estilos.css', './config.js', './contenido.js', './comun.js', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if(req.method !== 'GET' || url.origin !== self.location.origin) return;      // Supabase y otros: directo a la red
  if(url.pathname.includes('/rest/v1/') || url.pathname.includes('/auth/v1/')) return;
  if(url.pathname.endsWith('/admin.html') || url.pathname.endsWith('/admin.js')) return; // el panel no se guarda offline
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(resp => {
      if(resp.ok){ const copia = resp.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
      return resp;
    }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : undefined))
  );
});
