const CACHE='crystal-studio-7.1-r4-focus-overlay';
const CORE=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('crystal-studio-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.includes('/api/')||e.request.headers.has('X-Crystal-Token'))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok)return r;return caches.match('./index.html').then(c=>c||r)}).catch(()=>caches.match('./index.html')));return}if(CORE.some(p=>new URL(p,self.location.href).pathname===u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) });
