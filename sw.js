// BALEDI : réseau d'abord, copie locale si pas d'Internet
const C='baledi-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const cle=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const k=r.clone(); caches.open(C).then(c=>c.put(cle,k)); } return r; }).catch(()=>caches.match(cle)));
});
