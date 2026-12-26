// esta dirección ya solo lleva a drmas.app: se quita del aparato lo que quedaba de la versión anterior
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
