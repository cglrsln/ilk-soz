const AD='ilk-soz-web-444deccb5d';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(["./","icerik.js?v=444deccb5d","stil.css?v=444deccb5d","ses.js?v=444deccb5d","ders.js?v=444deccb5d","atolye.js?v=444deccb5d","uygulama.js?v=444deccb5d","serbest.js?v=444deccb5d"])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('ilk-soz-web-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  const sakla=y=>{if(y.status===200){const k=y.clone();e.waitUntil(caches.open(AD).then(c=>c.put(r,k)).catch(()=>{}));}return y;};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(sakla).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||caches.match('./'))));
  else e.respondWith(caches.match(r).then(y=>y||fetch(r).then(sakla)));});
