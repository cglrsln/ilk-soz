const AD='ilk-soz-web-489e20ffa3',KULAK='ilk-soz-kulak-f122a20e1a',MEDYA='ilk-soz-medya',LISTE='liste.json?v=ea7c889214';   // Söyleyiş motoru büyük: uygulama yenilense de bir daha inmez.
const KOK=new URL('./',location.href).pathname;let tablo=null;
const damga=()=>tablo||=caches.match(LISTE).then(r=>r||fetch(LISTE)).then(r=>r.json()).catch(()=>{tablo=null;return {};});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>c.addAll(["./","liste.json?v=ea7c889214","icerik.js?v=489e20ffa3","stil.css?v=489e20ffa3","ses.js?v=489e20ffa3","agiz.js?v=489e20ffa3","kulak.js?v=489e20ffa3","mikrofon.js?v=489e20ffa3","indir.js?v=489e20ffa3","ders.js?v=489e20ffa3","atolye.js?v=489e20ffa3","uygulama.js?v=489e20ffa3","serbest.js?v=489e20ffa3"])));});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if((k.startsWith('ilk-soz-web-')||k.startsWith('ilk-soz-kulak-'))&&k!==AD&&k!==KULAK)await caches.delete(k);
  await clients.claim();
  const t=await damga(),c=await caches.open(MEDYA);if(Object.keys(t).length)for(const r of await c.keys()){const u=new URL(r.url),d=t[decodeURIComponent(u.pathname.slice(KOK.length))];if(!d||u.search!=='?h='+d[0])await c.delete(r);}
})()));
async function medya(e,r,u){
  const d=(await damga())[decodeURIComponent(u.pathname.slice(KOK.length))];if(!d)return fetch(r);
  const c=await caches.open(MEDYA),a=u.pathname+'?h='+d[0],v=await c.match(a);if(v)return v;
  const y=await fetch(a);if(y.status===200)e.waitUntil(c.put(a,y.clone()).catch(()=>{}));return y;
}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||u.searchParams.has('h'))return;
  if(/^(ses|medya)\//.test(u.pathname.slice(KOK.length))){e.respondWith(medya(e,r,u));return;}
  const sakla=y=>{if(y.status===200){const k=y.clone();e.waitUntil(caches.open(u.pathname.includes('/kulak/')?KULAK:AD).then(c=>c.put(r,k)).catch(()=>{}));}return y;};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(sakla).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||caches.match('./'))));
  else e.respondWith(caches.match(r).then(y=>y||fetch(r).then(sakla)));});
