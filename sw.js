const AD='ilk-soz-web-21e30911ac',KULAK='ilk-soz-kulak-f122a20e1a';   // Söyleyiş motoru büyük: uygulama yenilense de bir daha inmez.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(["./","icerik.js?v=21e30911ac","stil.css?v=21e30911ac","ses.js?v=21e30911ac","agiz.js?v=21e30911ac","kulak.js?v=21e30911ac","mikrofon.js?v=21e30911ac","ders.js?v=21e30911ac","atolye.js?v=21e30911ac","uygulama.js?v=21e30911ac","serbest.js?v=21e30911ac"])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>(k.startsWith('ilk-soz-web-')||k.startsWith('ilk-soz-kulak-'))&&k!==AD&&k!==KULAK).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  const sakla=y=>{if(y.status===200){const k=y.clone();e.waitUntil(caches.open(u.pathname.includes('/kulak/')?KULAK:AD).then(c=>c.put(r,k)).catch(()=>{}));}return y;};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(sakla).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||caches.match('./'))));
  else e.respondWith(caches.match(r).then(y=>y||fetch(r).then(sakla)));});
