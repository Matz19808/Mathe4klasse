const C="mathe4-v2",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r};
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
  e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q)))});
