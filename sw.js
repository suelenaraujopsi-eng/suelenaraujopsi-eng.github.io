// Guarda o app no aparelho para abrir sem internet. Os dados não passam por aqui.
const C='suelen-app-v1',ARQ=['./','manifest.webmanifest','icone-192.png','icone-512.png','aviso-96.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('suelen-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/^(fonts\.g\w+\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'Sua agenda',{body:d.b||'',icon:'icone-192.png',badge:'aviso-96.png',lang:'pt-BR',data:d.u||'',...(d.g?{tag:d.g,silent:true,requireInteraction:true}:{})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./'+(e.notification.data||''),self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const j=l.find(x=>x.url.startsWith(self.registration.scope));return j?j.focus().then(x=>x.navigate?x.navigate(u):x).catch(()=>{}):clients.openWindow(u)}))});
