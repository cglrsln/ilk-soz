'use strict';
// Öğrencinin sesini yalnız bu telefonda dinler. Ses bellekte birkaç saniye durur, dosyaya yazılmaz, ağa verilmez; değerlendirme bitince silinir.
window.Mikrofon=(function(){
  let isci=null,hazir=null,sira=0,oturum=null;const bekleyen=new Map();
  const destek=()=>!!(!window.PAKET&&window.Worker&&window.WebAssembly&&window.isSecureContext&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
  // Motor yalnızca ilk kez söyleyiş denetimi açılınca yüklenir. Yüklenemezse bir sonraki denemede yeniden dener.
  let yol=null;
  // Model ilk seferde iner; yüzde kaçının geldiği gösterilir.
  async function indir(){
    const r=await fetch('kulak/model.bin'+(window.CANLI_KULAK?'?v='+window.CANLI_KULAK:''));if(!r.ok)throw Error('model');
    const top=+r.headers.get('Content-Length')||+(window.KULAK_BOY||0);if(!r.body||!top)return URL.createObjectURL(await r.blob());
    const o=r.body.getReader(),l=[];let n=0;for(;;){const {done,value}=await o.read();if(done)break;l.push(value);n+=value.length;if(yol)yol(Math.min(99,Math.round(n/top*100)));}
    return URL.createObjectURL(new Blob(l));
  }
  function hazirla(f){
    if(f)yol=f;if(hazir)return hazir;
    hazir=new Promise((bit,red)=>{
      const z=setTimeout(()=>red(Error('gec')),300000),son=(f,x)=>{clearTimeout(z);f(x);};
      isci=new Worker('kulak/isci.js'+(window.CANLI_KULAK?'?v='+window.CANLI_KULAK:''));const bu=isci;let adres=null;
      isci.onerror=()=>{son(red,Error('isci'));for(const b of bekleyen.values())b.red(Error('isci'));bekleyen.clear();kapat();};
      isci.onmessage=e=>{const m=e.data;if(!m)return;
        if(m.event==='load'){if(adres)URL.revokeObjectURL(adres);yol=null;son(m.result?bit:red,m.result?true:Error('model'));return;}
        if(m.event==='error'&&!m.recognizerId){son(red,Error(m.error));return;}
        const b=bekleyen.get(m.recognizerId);if(!b)return;
        if(m.event==='error'){bekleyen.delete(m.recognizerId);b.red(Error(m.error));}
        else if(m.event==='result'){if(m.result&&m.result.text)b.metin.push(m.result.text);if(b.son&&--b.son===0){bekleyen.delete(m.recognizerId);b.bit(b.metin.join(' ').trim());}}
      };
      isci.postMessage({action:'set',key:'logLevel',value:-1});indir().then(u=>{adres=u;bu.postMessage({action:'load',modelUrl:u});}).catch(h=>son(red,h));
    });
    hazir.catch(()=>kapat());return hazir;
  }
  function kapat(){if(isci){isci.terminate();isci=null;}hazir=null;}
  function tani(ses,sozler){
    return new Promise((bit,red)=>{
      const id='t'+(++sira),P=(m,t)=>isci.postMessage(m,t),b={bit,red,metin:[],son:0};bekleyen.set(id,b);
      P({action:'create',recognizerId:id,sampleRate:16000,grammar:JSON.stringify(sozler)});
      const d=ses.map(x=>x*32768);P({action:'audioChunk',recognizerId:id,data:d,sampleRate:16000},[d.buffer]);
      // Parça yanıtından sonra kesin sonuç gelsin diye 'remove' beklenir: yanıtı da "result" olarak gelir.
      const eski=isci.onmessage;P({action:'remove',recognizerId:id});b.parca=0;
      isci.onmessage=e=>{const m=e.data;if(m&&m.recognizerId===id&&(m.event==='partialresult'||m.event==='result')&&!b.parca){b.parca=1;b.son=1;if(m.event==='result'&&m.result&&m.result.text)b.metin.push(m.result.text);return;}eski(e);if(!bekleyen.has(id))isci&&(isci.onmessage=eski);};
    });
  }
  async function degerlendir(ses,hedef,kelimeler){
    await hazirla();const d=Kulak.dagarcik(hedef,kelimeler),bak=async x=>{
      const siki=await tani(x,d.siki);if(Kulak.karar(hedef.en,siki,'',d.siki,d.es)==='dogru')return {karar:'dogru',siki,genis:''};
      const genis=await tani(x,d.genis);return {karar:Kulak.karar(hedef.en,siki,genis,d.siki,d.es),siki,genis,kelime:Kulak.duyulanlar(hedef.en,siki,genis)};};
    const ilk=await bak(ses);if(ilk.karar==='dogru'||ilk.karar==='sessiz')return ilk;
    if(!Kulak.sade(hedef.en).includes(' ')){const l=[ilk.karar];
      for(const k of Kulak.HIZLAR){l.push((await bak(Kulak.hizla(ses,k))).karar);if(Kulak.birlik(l)==='dogru'||ilk.karar!=='yakin'&&l[1]!=='dogru')break;}
      if(Kulak.birlik(l)==='dogru')return {...ilk,karar:'dogru'};}
    // Heceleyerek söylendiyse duruşlar kısaltılıp bir kez daha dinlenir.
    const b=Kulak.bitistir(ses);if(b&&(await bak(b)).karar==='dogru')return {...ilk,karar:'dogru'};
    return ilk;
  }
  // Dinler; söz bitince, "Bitti"ye dokununca veya süre dolunca durur. Sonuç: {ses:16 kHz, konustu}. seviye(0..1) dalga için.
  async function dinle({seviye=()=>{},basladi=()=>{},soz=false}={}){const enUzun=soz?12:9;
    dur(true);const o=oturum={};let akis,ctx,dugum,kaynak;
    const sesTuru=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t;}catch{}};
    const temizle=()=>{try{dugum&&(dugum.onaudioprocess=null,dugum.disconnect());kaynak&&kaynak.disconnect();}catch{}akis&&akis.getTracks().forEach(t=>t.stop());ctx&&ctx.close().catch(()=>{});sesTuru('playback');if(oturum===o)oturum=null;};
    try{
      sesTuru('play-and-record');
      akis=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      if(o.iptal)throw Error('iptal');
      ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')await Promise.race([ctx.resume(),new Promise(r=>setTimeout(r,1500))]);
      if(o.iptal)throw Error('iptal');if(ctx.state!=='running')throw Error('ses');
      kaynak=ctx.createMediaStreamSource(akis);dugum=ctx.createScriptProcessor(2048,1,1);const sus=ctx.createGain();sus.gain.value=0;
      const uc=Kulak.ucBul(ctx.sampleRate,{soz,enUzun}),parca=[];
      const sonuc=await new Promise((bit,red)=>{
        o.bitir=()=>bit(uc.konustu||uc.birsey);o.red=red;const bekci=setTimeout(()=>bit(uc.konustu),(enUzun+4)*1000);o.bekci=bekci;
        akis.getAudioTracks()[0].onended=()=>red(Error('ses'));
        dugum.onaudioprocess=e=>{const x=new Float32Array(e.inputBuffer.getChannelData(0));parca.push(x);const r=uc.ekle(x);seviye(r.seviye,uc.konustu);if(r.bitti)bit(uc.konustu);};
        kaynak.connect(dugum);dugum.connect(sus);sus.connect(ctx.destination);basladi();
      });
      clearTimeout(o.bekci);const oran=ctx.sampleRate;temizle();
      const ses=Kulak.onAltiya(Kulak.birlestir(parca),oran);parca.length=0;
      return {ses:sonuc?Kulak.kirp(Kulak.temizle(ses)):ses,konustu:sonuc,ortam:Kulak.ortam(ses)};
    }catch(h){clearTimeout(o.bekci);temizle();throw h;}
  }
  function bitir(){if(oturum&&oturum.bitir)oturum.bitir();}
  function dur(){const o=oturum;if(o){o.iptal=true;if(o.red)o.red(Error('iptal'));}}
  window.addEventListener('pagehide',dur);document.addEventListener('visibilitychange',()=>{if(document.hidden&&oturum&&oturum.red)dur();});
  return {destek,hazirla,kapat,dinle,bitir,dur,degerlendir,tani,get acik(){return !!oturum;},get yuklu(){return !!hazir;}};
})();
