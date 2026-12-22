const C='meu-mundo-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icone-192.png','icone-512.png']))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const x=n.clone();caches.open(C).then(c=>c.put(r,x));}return n;}).catch(()=>caches.match(r)));});
