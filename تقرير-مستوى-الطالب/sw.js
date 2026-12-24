const C='level-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','logo.js','manifest.json','icon.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('level-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||/github(usercontent)?\.com$/.test(new URL(q.url).hostname))return;e.respondWith((q.mode==='navigate'?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(k=>k.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))});
