// Guarda la app en el teléfono para abrirla sin señal. Los esquemas y las calles no pasan por acá.
// La huella cambia con cada versión: así el teléfono se da cuenta de que hay una nueva.
const CAJA="esquemas-mt-289dacd69778", PIEZAS=["./","app.webmanifest","icono-180.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
    const c=await caches.open(CAJA);
    await c.addAll(PIEZAS.map(p=>new Request(p,{ cache:"reload" })));
    await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
    for (const k of await caches.keys()) if (k.startsWith("esquemas-mt-") && k!==CAJA) await caches.delete(k);
    await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
    const u=new URL(e.request.url);
    if (e.request.method!=="GET" || u.origin!==location.origin) return;
    e.respondWith((async()=>{
        const c=await caches.open(CAJA);
        return await c.match(e.request.mode==="navigate" ? "./" : e.request,{ ignoreSearch:true }) || fetch(e.request);
    })());
});
