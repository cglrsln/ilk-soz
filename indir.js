'use strict';
// Canlı adreste dersleri telefona indirir. Android uygulamasında ve tek dosyalık sürümde her şey zaten içeridedir; orada bu dosya hiçbir şey yapmaz.
// liste.json her ses ve resmin içerik damgasını taşır: uygulama yenilenince yalnız değis_en dosyalar yeniden iner.
window.Indir=(function(){
  const DEPO='ilk-soz-medya',var_=()=>!!(window.CANLI&&window.CANLI_LISTE&&'caches' in window&&navigator.serviceWorker);
  let L=null,bol=null,calisan=null;const dinleyen=new Set();
  const durum={tur:'',inen:0,top:0,hata:''};
  const haber=()=>dinleyen.forEach(f=>{try{f(durum);}catch{}});
  const anahtar=f=>f.split('/').map(encodeURIComponent).join('/')+'?h='+L[f][0];
  // Hangi dosya hangi bölümün? Tanınmayan her şey "ortak" olur; böylece hiçbir dosya unutulmaz.
  function bolumle(l,IC){
    const soz={},grup={},kon={},hik={},kose={},blm={};for(const x of IC.bolumler)blm[x.id]=x.id;
    for(const g of IC.gruplar){grup[g.id]=g.bolum;for(const w of g.kelimeler)soz[w.id]??=g.bolum;}
    for(const c of IC.konusmalar)kon[c.id]=grup[c.sonra];for(const h of IC.hikayeler)hik[h.id]=grup[h.sonra];for(const k of IC.koseler)kose[k.id]=grup[k.sonra];
    const r={ortak:[]};
    for(const f of Object.keys(l)){
      const ad=f.slice(f.indexOf('/')+1),p=ad.split('.');let b;
      if(f.startsWith('ses/'))b=p[1]==='grup'?grup[p[2]]:p[1]==='kon'?kon[p[2]]:p[1]==='hik'?hik[p[2]]:p[1]==='kose'?kose[p[2]]:p[1]==='yap'||p[1]==='bolum'?blm[p[2]]:/^amac_/.test(p[1])?blm[p[1].slice(5)]:/^hik_/.test(p[1])?hik[p[1].replace(/^hik_|_\d+$/g,'')]:/^ben_/.test(p[1])?'ben':soz[p[1]];
      else{const m=ad.match(/^(manzara|arka|tablo)-(\w+)\.webp$/);b=m?(IC.bolumler.some(x=>x.id===m[2])?m[2]:undefined):soz[ad.replace(/(-\d)?\.\w+$/,'')];}
      (r[b||'ortak']??=[]).push(f);
    }
    return r;
  }
  async function ac(){
    if(!var_())throw Error('yok');
    if(!L){const r=await fetch(window.CANLI_LISTE);if(!r.ok)throw Error('liste');const l=await r.json();bol=bolumle(l,window.ICERIK);L=l;}
    return caches.open(DEPO);
  }
  const eksik=async(c,l)=>{const v=new Set((await c.keys()).map(r=>r.url));return l.filter(f=>!v.has(new URL(anahtar(f),location.href).href));};
  async function indir(l,tur,es){
    const c=await ac(),is_=calisan={dur:false},e=await eksik(c,l);
    Object.assign(durum,{tur,inen:0,top:e.reduce((t,f)=>t+L[f][1],0),hata:''});haber();
    let i=0,hata='';
    const kol=async()=>{while(i<e.length&&!is_.dur&&!hata){const f=e[i++];
      try{const a=anahtar(f),r=await fetch(a);if(!r.ok)throw Error('dosya');await c.put(a,r);if(calisan===is_){durum.inen+=L[f][1];haber();}}
      catch(x){hata=x&&x.name==='QuotaExceededError'?'yer':'ag';}}};
    await Promise.all(Array.from({length:es},kol));
    if(calisan===is_){calisan=null;Object.assign(durum,{tur:'',hata:is_.dur?'':hata});haber();}
    return !hata&&!is_.dur;
  }
  // Sessizce: içinde olunan bölüm, sonraki bölüm ve ortak sesler. Veri tasarrufu açıksa hiç inmez.
  let sonBolum='';
  async function hazirla(b){
    if(!var_()||calisan||sonBolum===b||navigator.onLine===false||navigator.connection?.saveData)return;
    sonBolum=b;
    try{await ac();if(calisan)return;const s=window.ICERIK.bolumler.map(x=>x.id),n=s[s.indexOf(b)+1];
      if(!await indir([...(bol[b]||[]),...bol.ortak,...(n&&bol[n]||[])],'sessiz',2))sonBolum='';}catch{sonBolum='';}
  }
  const motor=()=>['isci.js','model.bin'].map(f=>'kulak/'+f+(window.CANLI_KULAK?'?v='+window.CANLI_KULAK:''));
  const motorVar=async()=>{for(const u of motor())if(!await caches.match(u))return false;return true;};
  async function hepsi(){
    if(calisan)calisan.dur=true;
    try{await ac();
      const ok=await indir(Object.keys(L),'hepsi',6);if(!ok)return false;
      Object.assign(durum,{tur:'motor'});haber();
      for(const u of motor())if(!await caches.match(u)){const r=await fetch(u);if(!r.ok)throw Error('motor');await (await caches.open('ilk-soz-kulak-'+window.CANLI_KULAK)).put(u,r);}
      Object.assign(durum,{tur:'',hata:''});haber();return true;
    }catch{Object.assign(durum,{tur:'',hata:'ag'});haber();return false;}
  }
  async function bak(){const c=await ac(),e=await eksik(c,Object.keys(L)),m=await motorVar();return {kalan:e.length,bayt:e.reduce((t,f)=>t+L[f][1],0)+(m?0:+(window.KULAK_BOY||0)),tamam:!e.length&&m};}
  return {var:var_,hazirla,hepsi,bak,dur(){if(calisan)calisan.dur=true;},durum,dinle(f){dinleyen.add(f);return()=>dinleyen.delete(f);},bolumle};
})();
