const AD='ilk-soz-web-4fea9bb0e1',KULAK='ilk-soz-kulak-f122a20e1a';   // Söyleyiş motoru büyük: uygulama yenilense de bir daha inmez.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(["./","icerik.js?v=4fea9bb0e1","stil.css?v=4fea9bb0e1","ses.js?v=4fea9bb0e1","agiz.js?v=4fea9bb0e1","kulak.js?v=4fea9bb0e1","mikrofon.js?v=4fea9bb0e1","ders.js?v=4fea9bb0e1","atolye.js?v=4fea9bb0e1","uygulama.js?v=4fea9bb0e1","serbest.js?v=4fea9bb0e1"])));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>(k.startsWith('ilk-soz-web-')||k.startsWith('ilk-soz-kulak-'))&&k!==AD&&k!==KULAK).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  const sakla=y=>{if(y.status===200){const k=y.clone();e.waitUntil(caches.open(u.pathname.includes('/kulak/')?KULAK:AD).then(c=>c.put(r,k)).catch(()=>{}));}return y;};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(sakla).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||caches.match('./'))));
  else e.respondWith(caches.match(r).then(y=>y||fetch(r).then(sakla)));});
