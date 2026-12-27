const CACHE="dashidai-war-v35";
const ASSETS=["./","index.html","roster.js","portraits.js","map.js","terrain.js","units.js","manifest.webmanifest","icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.mode=="navigate"){e.respondWith(Promise.race([fetch(e.request).then(r=>{let c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}),new Promise(res=>setTimeout(()=>res(caches.match("index.html")),2500))]).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(e.request).then(hit=>{let net=fetch(e.request).then(r=>{let c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>hit);return hit||net}));
});
