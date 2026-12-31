'use strict';
// Söyleyişi değerlendirme kuralı. Mikrofon ve motordan bağımsızdır; testler aynı kodu kullanır.
// Motora "her şeyi yaz" denmez: beklenen söz ile ona benzeyen ve benzemeyen sözler verilir, hangisini duyduğu sorulur.
(function(kok){
const sade=s=>s.toLowerCase().replace(/[^a-z' ]/g,' ').split(' ').filter(Boolean).join(' ');
const KUCUK=new Set("a an the i am is are my me it to of at in on for by do does you your please can not and we our be".split(' '));
function uzak(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(p[j]+1,n[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=n;}return p[b.length]/Math.max(a.length,b.length,1);}
// kelimeler: [{en,yaklasik}]. Aynı söz için liste hep aynıdır.
function dagarcik(hedef,kelimeler){
  const t=sade(hedef.en),n=t.split(' ').length,var_=new Set([t]),l=[];
  for(const w of kelimeler){const s=sade(w.en);if(var_.has(s))continue;var_.add(s);const m=s.split(' ').length;if(n===1?m!==1:m<2)continue;l.push([uzak(hedef.yaklasik,w.yaklasik),s]);}
  l.sort((a,b)=>a[0]-b[0]||(a[1]<b[1]?-1:1));
  const yakin=l.slice(0,8),kalan=l.slice(8),adim=Math.max(1,kalan.length/14),uzaklar=[];for(let i=adim/2;i<kalan.length&&uzaklar.length<14;i+=adim)uzaklar.push(kalan[Math.floor(i)]);
  return {siki:[t,...yakin.map(x=>x[1]),...uzaklar.map(x=>x[1]),'[unk]'],genis:[t,'[unk]']};
}
const SORU=new Set("where what who how when".split(' '));   // Türk ağzında "w" ile başlayan soru sözü zor seçilir: tek başına söyleyişi bozmaz.
function olcu(hedef,duyulan){
  const t=sade(hedef).split(' '),kalan=sade(duyulan.replace(/\[unk\]/g,' ')).split(' ').filter(Boolean),d=kalan.length;
  const var_=t.map(x=>{const i=kalan.indexOf(x);if(i<0)return false;kalan.splice(i,1);return true;});
  const oran=var_.filter(Boolean).length/t.length,oz=t.map((x,i)=>[x,var_[i]]).filter(([x])=>!KUCUK.has(x)),ana=oz.filter(([x])=>!SORU.has(x));
  if(t.length===1)return {tam:var_[0]&&d<=2,az:var_[0]&&d<=2};
  const tam=oz.length?oz.every(([,v])=>v)&&oran>=.5&&kalan.length<=Math.max(1,t.length/2):oran>=.75;
  return {tam,az:tam||(ana.length?ana.every(([,v])=>v)&&oran>=.3:oran>=.5)};
}
// siki: benzer sözler arasından duyulan. genis: yalnız bu söz varken duyulan. Sonuç: 'dogru' | 'yakin' | 'olmadi' | 'sessiz'
function karar(hedef,siki,genis,liste=[]){
  const t=sade(hedef),s=sade(siki.replace(/\[unk\]/g,' ')),baska=s!==t&&liste.some(x=>x!=='[unk]'&&x===s);
  if(!baska&&olcu(hedef,siki).tam)return 'dogru';
  const g=olcu(hedef,genis);
  if(!s&&g.tam)return 'dogru';                                   // Başka bir söze benzemedi, bu söze benzedi.
  if(baska&&t.split(' ').length>1&&s.split(' ').some(x=>!KUCUK.has(x)&&!t.split(' ').includes(x))&&!t.split(' ').every(x=>sade(genis).split(' ').includes(x)))return 'olmadi';
  if(g.az||olcu(hedef,siki).az)return 'yakin';
  return siki||genis?'olmadi':'sessiz';
}
// ---------- Ses hazırlığı ----------
function birlestir(l){let n=0;for(const x of l)n+=x.length;const y=new Float32Array(n);n=0;for(const x of l){y.set(x,n);n+=x.length;}return y;}
// Telefonun hızından (44100, 48000…) 16000'e indirir. Önce tiz kesilir, yoksa "s" ve "ş" bozulur.
function onAltiya(x,oran){
  if(oran===16000)return x;const adim=oran/16000,kes=Math.min(1,1/adim)*.94,Y=Math.ceil(12*Math.max(1,adim)),n=Math.floor(x.length/adim),y=new Float32Array(n);
  for(let i=0;i<n;i++){const m=i*adim,b=Math.max(0,Math.ceil(m-Y)),s=Math.min(x.length-1,Math.floor(m+Y));let t=0,g=0;
    for(let j=b;j<=s;j++){const d=m-j,a=Math.PI*kes*d,h=(d===0?1:Math.sin(a)/a)*(.5+.5*Math.cos(Math.PI*d/(Y+1)));t+=x[j]*h;g+=h;}y[i]=g?t/g:0;}
  return y;
}
const guc=x=>{let t=0;for(let i=0;i<x.length;i++)t+=x[i]*x[i];return Math.sqrt(t/(x.length||1));};
// Sözün başını ve sonunu bulur. Yavaş konuşan beklenir: iki kelime arasındaki kısa duruşta kesmez.
function ucBul(oran,enUzun=9){
  let gecen=0,taban=null,konusma=0,sessizlik=0,konustu=false;
  return {get konustu(){return konustu;},ekle(x){
    const s=x.length/oran,g=guc(x);gecen+=s;taban=taban===null?Math.min(g,.02):g<taban?taban*.7+g*.3:taban*.995+Math.min(g,taban*3)*.005;
    const esik=Math.max(.008,taban*3.2),var_=g>esik;
    if(var_){konusma+=s;sessizlik=0;if(konusma>.14)konustu=true;}else{sessizlik+=s;if(!konustu&&sessizlik>.35)konusma=0;}
    return {seviye:Math.min(1,g/.16),bitti:(konustu&&sessizlik>1.15)||(!konustu&&gecen>6.5)||gecen>enUzun};
  }};
}
// Baştaki ve sondaki uzun sessizliği atar, kısık sesi yükseltir.
function kirp(x){
  const n=320,g=[];for(let i=0;i+n<=x.length;i+=n)g.push(guc(x.subarray(i,i+n)));if(!g.length)return x;
  const en=Math.max(...g),es=Math.max(.004,en*.06);let a=g.findIndex(v=>v>es),b=g.length-1;while(b>a&&g[b]<=es)b--;if(a<0)return x;
  const y=x.slice(Math.max(0,(a-15)*n),Math.min(x.length,(b+20)*n));let tepe=0;for(const v of y)tepe=Math.max(tepe,Math.abs(v));const k=tepe>0?Math.min(8,.7/tepe):1;return k>1?y.map(v=>v*k):y;
}
const api={birlestir,onAltiya,guc,ucBul,kirp,sade,dagarcik,olcu,karar};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else kok.Kulak=api;
})(typeof window!=='undefined'?window:globalThis);
