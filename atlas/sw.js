// Atlas: no guarda nada, solo evita que otra app de este mismo sitio conteste por él
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
