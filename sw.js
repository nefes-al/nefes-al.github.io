// Önce internetten günceli alır (tarayıcının 10 dakikalık kopyasına bakmadan), internet yoksa saklanan kopyayı açar.
const C='nefes-v5',F=['./','index.html','manifest.webmanifest','rubik.woff2','rubik-ext.woff2','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nefes-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r})
  .catch(async()=>{const c=await caches.open(C);return await c.match(q,{ignoreSearch:true})||(q.mode==='navigate'&&await c.match('./'))||Response.error()}))});
