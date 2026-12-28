'use strict';
// Hazır kayıtları sırayla çalar. Dil ve konuşmacı metinden tahmin edilmez, kayıt kimliğinden gelir.
// Cihazın konuşma motoru hiç kullanılmaz; bu yüzden Türkçe metni İngilizce ses okuyamaz.
window.Ses=(function(){
  let ctx=null,tur=0,suan=null,bekleme=null,odakta=false;
  const tampon=new Map(),dinleyen=new Set();
  const kayitlar=()=>window.SES_LISTESI||{};
  const dil=id=>{const k=kayitlar()[id];return k?k.dil:null;};
  const haber=(o,x)=>dinleyen.forEach(f=>{try{f(o,x);}catch{}});
  function ac(){
    try{
      if(navigator.audioSession)navigator.audioSession.type='playback';     // iPhone sessiz tuşundayken de ders sesi duyulsun.
      if(!ctx||ctx.state==='closed')ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state!=='running')Promise.resolve(ctx.resume()).catch(()=>{});
    }catch{}
  }
  const adres=id=>window.PAKET&&window.PAKET.ses[id]?'data:audio/mpeg;base64,'+window.PAKET.ses[id]:'ses/'+encodeURIComponent(id)+'.mp3';
  async function ham(id){
    if(window.PAKET&&window.PAKET.ses[id]){const s=atob(window.PAKET.ses[id]),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b.buffer;}
    const r=await fetch(adres(id));if(!r.ok)throw Error('dosya');return r.arrayBuffer();
  }
  async function coz(id){
    if(tampon.has(id))return tampon.get(id);
    const h=await ham(id);
    const b=await new Promise((e,r)=>{const p=ctx.decodeAudioData(h,e,r);if(p&&p.then)p.then(e,r);});
    if(tampon.size>40)tampon.delete(tampon.keys().next().value);
    tampon.set(id,b);return b;
  }
  function sus(){
    tur++;
    if(suan){const s=suan;suan=null;s();}
    if(bekleme){clearTimeout(bekleme.z);const b=bekleme;bekleme=null;b.bit();}
    odak(false);document.body.removeAttribute('data-calan');haber('sus');
  }
  function odak(a){
    if(a===odakta)return;odakta=a;
    try{if(window.IlkSes&&window.IlkSes.odak)window.IlkSes.odak(a);}catch{}
  }
  const bekle=ms=>new Promise(bit=>{bekleme={bit,z:setTimeout(()=>{bekleme=null;bit();},ms)};});
  function webCal(b,t){
    return new Promise(bit=>{
      let bitti=false;const s=ctx.createBufferSource(),bas=ctx.currentTime;
      const son=ok=>{if(bitti)return;bitti=true;clearTimeout(z);clearTimeout(z2);s.onended=null;try{s.stop();}catch{}try{s.disconnect();}catch{}if(suan===kes)suan=null;bit(ok&&t===tur);};
      const kes=()=>son(false);
      s.buffer=b;s.connect(ctx.destination);s.onended=()=>son(ctx.currentTime-bas>b.duration*.8);suan=kes;
      const z=setTimeout(()=>son(false),b.duration*1000+3500);
      const z2=setTimeout(()=>{if(ctx.currentTime<=bas)son(null);},900);      // Saat ilerlemiyorsa ses çıkmıyordur.
      s.start();
    });
  }
  let oge=null;
  function ogeCal(id,t){
    return new Promise(bit=>{
      let bitti=false;oge=oge||new Audio();
      const son=ok=>{if(bitti)return;bitti=true;clearTimeout(z);oge.onended=oge.onerror=null;try{oge.pause();}catch{}if(suan===kes)suan=null;bit(ok&&t===tur);};
      const kes=()=>son(false),z=setTimeout(()=>son(false),((kayitlar()[id]||{}).sure||5)*1000+4500);
      suan=kes;oge.onended=()=>son(true);oge.onerror=()=>son(false);
      try{oge.src=adres(id);Promise.resolve(oge.play()).catch(()=>son(false));}catch{son(false);}
    });
  }
  async function tek(id,t){
    if(!dil(id))return false;
    if(ctx){
      try{
        const b=await coz(id);if(t!==tur)return false;
        if(ctx.state!=='running')await Promise.race([Promise.resolve(ctx.resume()).catch(()=>{}),new Promise(r=>setTimeout(r,700))]);
        if(t!==tur)return false;
        if(ctx.state==='running'){const r=await webCal(b,t);if(r||t!==tur)return !!r;}
      }catch{}
    }
    return t===tur?ogeCal(id,t):false;
  }
  // liste: kayıt kimliği veya milisaniye. Sonuç: {ok, dinlenen:[kimlikler], kesildi}
  async function cal(liste){
    sus();ac();const t=tur,dinlenen=[];odak(true);
    for(const x of liste){if(typeof x==='string'&&ctx)coz(x).catch(()=>{});}
    for(const x of liste){
      if(typeof x==='number'){await bekle(x);if(t!==tur)return {ok:false,kesildi:true,dinlenen};continue;}
      document.body.setAttribute('data-calan',dil(x)||'');haber('basla',x);
      const ok=await tek(x,t);
      if(t!==tur)return {ok:false,kesildi:true,dinlenen};
      document.body.removeAttribute('data-calan');
      if(!ok){odak(false);haber('hata',x);return {ok:false,kesildi:false,hatali:x,dinlenen};}
      dinlenen.push(x);haber('bitti',x);
    }
    odak(false);haber('son');return {ok:true,kesildi:false,dinlenen};
  }
  // Doğru cevapta söz yerine kısa ve yumuşak iki nota.
  function tin(){
    try{
      if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime;
      [[660,0],[880,.11]].forEach(([f,a])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t+a);g.gain.linearRampToValueAtTime(.09,t+a+.015);g.gain.exponentialRampToValueAtTime(.0008,t+a+.32);o.connect(g);g.connect(ctx.destination);o.start(t+a);o.stop(t+a+.34);});
    }catch{}
  }
  // Arama, ekranın kapanması veya başka uygulama sesi yarıda keserse sayfaya haber verilir; sayfa nasıl sürdürüleceğini gösterir.
  function kes(){const c=odakta;sus();if(c)haber('kesildi');}
  window.addEventListener('pagehide',sus);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;kes();try{if(ctx&&ctx.state==='running')ctx.suspend();}catch{}});
  window.sesKes=kes;                     // Android: telefon çaldığında ses odağı kaybolur.
  return {cal,sus,ac,dil,tin,dinle:f=>dinleyen.add(f),get calan(){return !!suan||!!bekleme;}};
})();
