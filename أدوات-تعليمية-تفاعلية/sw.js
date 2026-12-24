const C='edu-tools-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('edu-tools-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(k=>k.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
