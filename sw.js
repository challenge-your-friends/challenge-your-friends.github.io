// CYF Service Worker – macht die Seite als echte App installierbar (eigenes Fenster statt Browser-Tab).
// Bewusst ohne Seiten-Cache: alles kommt immer frisch vom Server (ohne Internet zählt eh nichts).
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request))});
// Push (17.12.2026): Die Nachricht selbst ist leer, den Text holt das Handy vom Server
self.addEventListener("push",e=>e.waitUntil((async()=>{
  let t="💪 CYF Challenge",b="Denk an dein Workout heute!";
  try{const c=await caches.open("cyf-auth"),m=await c.match("auth"),a=m&&await m.json();
    if(a){const r=await Promise.race([fetch(a.api,{method:"POST",body:JSON.stringify({a:"pushtext",token:a.token,av:a.av})}).then(x=>x.json()),new Promise((_,j)=>setTimeout(()=>j(new Error("langsam")),12000))]);
      if(r&&r.ok&&r.t){t=r.t;b=r.b||""}}}catch(x){}
  await self.registration.showNotification(t,{body:b,icon:"icon-192.png",badge:"badge-96.png",tag:"cyf",renotify:true});
})()));
self.addEventListener("notificationclick",e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(w=>{for(const x of w)if("focus"in x)return x.focus();return clients.openWindow("./")}))});
