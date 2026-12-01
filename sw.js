/* La copia se prepara cuando la persona pulsa Guardar para usar sin internet. */
'use strict';
const prefijo = 'evacua-demo-' + encodeURIComponent(self.registration.scope) + '-';
const cacheActual = prefijo + 'v1';
const archivos = [
  './index.html', './css/estilos.css', './css/rutas.css', './css/modulos.css',
  './js/menu.js', './js/app.js', './js/rutas.js', './js/modulos.js',
  './imagenes/marca.png', './imagenes/escudo.png', './imagenes/portada.png',
  './imagenes/sello.png', './imagenes/iconos.svg'
];
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  // Conserva la última copia terminada hasta que el usuario actualice la descarga.
  event.waitUntil(self.clients.claim());
});
self.addEventListener('message', event => {
  if (event.data?.tipo !== 'GUARDAR_APLICACION' || !event.ports[0]) return;
  const respuesta = event.ports[0];
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(cacheActual);
      // addAll solo confirma si cada archivo está disponible.
      const peticiones = archivos.map(ruta => new Request(new URL(ruta,self.registration.scope),{cache:'reload'}));
      await cache.addAll(peticiones);
      const anteriores = (await caches.keys()).filter(k => k.startsWith(prefijo) && k !== cacheActual);
      await Promise.all(anteriores.map(k => caches.delete(k)));
      respuesta.postMessage({ok:true});
    } catch { respuesta.postMessage({ok:false}); }
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    try { return await fetch(event.request); }
    catch {
      const llave = event.request.mode === 'navigate' ? new URL('index.html',self.registration.scope).href : event.request;
      const versiones = (await caches.keys()).filter(k => k.startsWith(prefijo)).reverse();
      for (const nombre of versiones) {
        const copia = await (await caches.open(nombre)).match(llave);
        if (copia) return copia;
      }
      return new Response('Este recurso no está descargado para uso sin conexión.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
self.addEventListener('notificationclick', event => {
  if (event.notification.data?.aviso !== 'tsunami') return;
  event.notification.close();
  event.waitUntil((async () => {
    const ventanas = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const abierta = ventanas.find(ventana => ventana.url.startsWith(self.registration.scope));
    if (abierta) { await abierta.focus(); abierta.postMessage({tipo:'ABRIR_AVISO_DEMO'}); }
    else { await self.clients.openWindow(new URL('index.html?aviso=tsunami#alertas',self.registration.scope)); }
  })());
});
