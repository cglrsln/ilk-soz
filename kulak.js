'use strict';
// Söyleyişi değerlendirme kuralı. Mikrofon ve motordan bağımsızdır; testler aynı kodu kullanır.
// Motora "her şeyi yaz" denmez: beklenen söz ile ona benzeyen ve benzemeyen sözler verilir, hangisini duyduğu sorulur.
(function(kok){
const sade=s=>s.toLowerCase().replace(/[^a-z' ]/g,' ').split(' ').filter(Boolean).join(' ');
const KUCUK=new Set("a an the i am is are my me it to of at in on for by do does you your please can not and we our be".split(' '));
function uzak(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(p[j]+1,n[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=n;}return p[b.length]/Math.max(a.length,b.length,1);}
const AGIZ=typeof module!=='undefined'&&module.exports?require('./agiz.js'):kok.Agiz;
const agiz=k=>(AGIZ[k]||'|').split('|').map(x=>x.split(' ').filter(Boolean));
// Bu sözün Türk ağzıyla söylenince motorun duyabileceği hâlleri: [tek ses değişmiş, iki ses değişmiş].
function agizlar(t){
  const w=t.split(' '),n=w.length===1?[6,6]:w.length<4?[3,1]:[2,0],y=[[],[]];
  w.forEach((k,i)=>agiz(k).forEach((l,d)=>l.slice(0,n[d]).forEach(x=>y[d].push(w.map((z,j)=>j===i?x:z).join(' ')))));return y;
}
// Duyulan sözdeki Türk ağzı hâllerini istenen kelimeye çevirir: "tree please" → "three please". uzakta: iki ses değişmişse de çevir.
function cevir(t,duyulan,uzakta){
  const w=t.split(' '),k=sade(duyulan).split(' ').filter(Boolean),eksik=w.filter(x=>!k.includes(x));
  return k.map(x=>{if(w.includes(x))return x;const i=eksik.findIndex(e=>{const [a,b]=agiz(e);return a.includes(x)||uzakta&&b.includes(x);});return i<0?x:eksik.splice(i,1)[0];}).join(' ');
}
// kelimeler: [{en,yaklasik}]. Aynı söz için liste hep aynıdır.
// es: duyulan söz → 'ayni' (istenen sözün kendisi sayılır) veya 'sor' (yalnız ikinci dinleme de onaylarsa sayılır).
function dagarcik(hedef,kelimeler){
  const t=sade(hedef.en),n=t.split(' ').length,var_=new Set([t]),l=[],es={},[bir,iki]=agizlar(t);
  for(const w of kelimeler){const s=sade(w.en);if(var_.has(s))continue;var_.add(s);
    if(w.yaklasik===hedef.yaklasik)es[s]='ayni';else if(bir.includes(s)||iki.includes(s))es[s]='sor';   // Okunuşu aynı öğretilen sözler ayrılmaz.
    const m=s.split(' ').length;if(n===1?m!==1:m<2)continue;l.push([uzak(hedef.yaklasik,w.yaklasik),s]);}
  l.sort((a,b)=>a[0]-b[0]||(a[1]<b[1]?-1:1));
  const ek=[];for(const [y,d] of [[bir,'ayni'],[iki,'sor']])for(const s of y)if(!var_.has(s)){var_.add(s);es[s]=d;ek.push(s);}
  const yakin=l.slice(0,8),kalan=l.slice(8),adim=Math.max(1,kalan.length/14),uzaklar=[];for(let i=adim/2;i<kalan.length&&uzaklar.length<14;i+=adim)uzaklar.push(kalan[Math.floor(i)]);
  return {siki:[t,...yakin.map(x=>x[1]),...uzaklar.map(x=>x[1]),...ek,'[unk]'],genis:[t,...(n===1?bir.filter(x=>es[x]==='ayni').slice(0,4):[]),'[unk]'],es};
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
// Söz birkaç kez söylenmişse ("water, water, water") veya yarım kalıp baştan alınmışsa en iyi söyleyiş seçilir.
function tekle(t,s){
  const w=t.split(' '),k=s.split(' ').filter(Boolean);
  if(w.length===1){if(k.length<3)return s;const n={};for(const x of k)n[x]=(n[x]||0)+1;const e=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];return n[e]>k.length/2?e:s;}
  const say=(l,x)=>l.filter(y=>y===x).length;if(k.length<w.length+2||!w.some(x=>!KUCUK.has(x)&&say(k,x)>say(w,x)||KUCUK.has(x)&&say(k,x)>say(w,x)+1))return s;
  let en=s,puan=-1;for(let i=0;i<k.length;i++)for(let n=w.length;n<=w.length+1&&i+n<=k.length;n++){const p=k.slice(i,i+n),v=w.filter((x,j)=>p[j]===x).length+w.filter(x=>p.includes(x)).length-(n-w.length);if(v>=puan){puan=v;en=p.join(' ');}}   // Eşitse sonuncusu: insan kendini düzelterek söyler.
  return en;
}
// siki: benzer sözler arasından duyulan. genis: yalnız bu söz varken duyulan. Sonuç: 'dogru' | 'yakin' | 'olmadi' | 'sessiz'
function karar(hedef,siki,genis,liste=[],es={}){
  const t=sade(hedef),top=x=>tekle(t,sade(x.replace(/\[unk\]/g,' '))),ses=!!(siki||genis);siki=top(siki);genis=top(genis);const tek=!t.includes(' '),h=sade(siki.replace(/\[unk\]/g,' ')),gz=cevir(t,genis.replace(/\[unk\]/g,' '),false),g=olcu(hedef,gz);
  const s=es[h]==='ayni'||es[h]==='sor'&&g.tam?t:h===t?t:tek&&es[h]?h:!tek||!liste.includes(h)?cevir(t,h,g.tam):h,baska=s!==t&&liste.some(x=>x!=='[unk]'&&x===s);
  if(!baska&&olcu(hedef,s).tam)return 'dogru';
  if(!s&&g.tam)return 'dogru';                                   // Başka bir söze benzemedi, bu söze benzedi.
  if(!tek&&!baska&&g.tam&&t.split(' ').filter(x=>!SORU.has(x)).every(x=>gz.split(' ').includes(x)))return 'dogru';   // Kalıbın bütün kelimeleri duyuldu.
  if(baska&&t.split(' ').length>1&&s.split(' ').some(x=>!KUCUK.has(x)&&!t.split(' ').includes(x))&&!t.split(' ').every(x=>gz.split(' ').includes(x)))return 'olmadi';
  if(g.az||olcu(hedef,s).az)return 'yakin';
  return ses?'olmadi':'sessiz';
}
// Kalıbın hangi kelimeleri duyuldu? Ekranda duyulanlar işaretlenir.
function duyulanlar(hedef,siki,genis){const t=sade(hedef),v=new Set((cevir(t,siki.replace(/\[unk\]/g,' '),true)+' '+cevir(t,genis.replace(/\[unk\]/g,' '),true)).split(' '));return t.split(' ').map(x=>v.has(x));}
// Tek kelime ilk dinleyişte onaylanmazsa aynı kayıt biraz yavaş ve biraz hızlı da dinlenir (kalın, ince veya aceleci sesler için).
// kararlar: [asıl, yavaş, hızlı]. "Çok yaklaştın" ise birinin, "anlayamadım" ise ikisinin de onayı gerekir.
const HIZLAR=[.9,1.12];
function birlik([ilk,...ek]){const n=ek.filter(x=>x==='dogru').length;return ilk==='dogru'||ilk==='yakin'&&n>0||n>1?'dogru':ilk;}
function hizla(x,k){const n=Math.floor(x.length/k),y=new Float32Array(n);for(let i=0;i<n;i++){const m=i*k,a=Math.floor(m),f=m-a;y[i]=x[a]*(1-f)+(x[a+1]||0)*f;}return y;}
// Okunuşu yazısını heceleyerek söyleyenler için: söz içindeki duruşları kısaltır ("vo … tır" → "votır"). Duruş yoksa null döner. x: 16 kHz
function bitistir(x,kal=3){
  const n=320,g=[];for(let i=0;i+n<=x.length;i+=n)g.push(guc(x.subarray(i,i+n)));if(!g.length)return null;
  const es=Math.max(.004,Math.max(...g)*.08),a=g.findIndex(v=>v>es);let b=g.length-1;while(b>a&&g[b]<=es)b--;if(a<0)return null;
  const l=[];let s=0,atilan=0;g.forEach((v,i)=>{s=v>es?0:s+1;if(i<a||i>b||s<=kal)l.push(x.subarray(i*n,(i+1)*n));else atilan++;});
  return atilan<4?null:hizla(birlestir(l),1.15);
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
// Sözün başını ve sonunu bulur. Yavaş konuşan beklenir: iki kelime arasındaki kısa duruşta kesmez; kalıpta daha uzun bekler.
// Uğultu (120 Hz altı) ve tiz hışırtı (3500 Hz üstü) hesaba katılmaz: kısık ses gürültüden böyle ayrılır.
function ucBul(oran,{soz=false,enUzun=soz?12:9}={}){
  let gecen=0,taban=null,konusma=0,sessizlik=0,konustu=false,birsey=0,h=0,o=0,l=0,l2=0;const H=Math.exp(-2*Math.PI*120/oran),L=1-Math.exp(-2*Math.PI*3500/oran),bekle=soz?1.7:1.2;
  const suz=x=>{let t=0;for(let i=0;i<x.length;i++){h=H*(h+x[i]-o);o=x[i];l+=L*(h-l);l2+=L*(l-l2);t+=l2*l2;}return Math.sqrt(t/(x.length||1));};
  return {get konustu(){return konustu;},get birsey(){return birsey>.12;},ekle(x){
    const s=x.length/oran,g=suz(x);gecen+=s;taban=taban===null?Math.min(g,.02):g<taban?taban*.7+g*.3:konustu?taban*.995+Math.min(g,taban*3)*.005:taban*.975+Math.min(g,taban*3)*.025;
    const var_=g>Math.max(.0022,taban*2.5);if(g>Math.max(.0012,taban*1.8))birsey+=s;
    if(var_){konusma+=s;sessizlik=0;if(konusma>.14)konustu=true;}else{sessizlik+=s;if(!konustu&&sessizlik>.35)konusma=0;}
    return {seviye:Math.min(1,g/.12),bitti:(konustu&&sessizlik>bekle)||(!konustu&&gecen>8)||gecen>enUzun};
  }};
}
// ---------- Gürültü ----------
function fft(re,im){
  const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
  for(let u=2;u<=n;u<<=1){const a=-2*Math.PI/u,h=u>>1;for(let k=0;k<h;k++){const c=Math.cos(a*k),s=Math.sin(a*k);for(let i=k;i<n;i+=u){const j=i+h,x=re[j]*c-im[j]*s,y=re[j]*s+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y;}}}
}
// Televizyon, trafik, vantilatör gibi süren gürültüyü azaltır. Gürültünün ne olduğunu kaydın en sessiz beşte birinden öğrenir. x: 16 kHz
function temizle(x){
  const N=512,H=128,M=N/2+1,F=Math.floor((x.length-N)/H)+1,TABAN=.2;if(F<20)return x;
  const w=Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N)),R=[],J=[],P=[],top=[];
  for(let f=0;f<F;f++){const r=new Float32Array(N),j=new Float32Array(N),p=new Float32Array(M);let t=0;for(let i=0;i<N;i++)r[i]=x[f*H+i]*w[i];fft(r,j);for(let k=0;k<M;k++)t+=p[k]=r[k]*r[k]+j[k]*j[k];R.push(r);J.push(j);P.push(p);top.push([t,f]);}
  const az=top.sort((a,b)=>a[0]-b[0]).slice(0,Math.max(8,Math.floor(F*.2))),g=new Float32Array(M);for(const [,f] of az)for(let k=0;k<M;k++)g[k]+=P[f][k]/az.length;
  const y=new Float32Array(x.length),t=new Float32Array(x.length);let once=new Float32Array(M);
  for(let f=0;f<F;f++){const r=R[f],j=J[f],p=P[f],e=new Float32Array(M);
    for(let k=0;k<M;k++){const q=g[k]*1.5+1e-12,s=.94*once[k]/q+.06*Math.max(0,p[k]/q-1),G=Math.max(TABAN,s/(1+s));e[k]=G*G*p[k];r[k]*=G;j[k]*=G;if(k&&k<N/2){r[N-k]=r[k];j[N-k]=-j[k];}}
    once=e;for(let i=0;i<N;i++)j[i]=-j[i];fft(r,j);for(let i=0;i<N;i++){y[f*H+i]+=r[i]/N*w[i];t[f*H+i]+=w[i]*w[i];}}
  for(let i=0;i<y.length;i++)y[i]=t[i]>.05?y[i]/t[i]:0;return y;
}
// Kaydın durumu. fark: sözün gürültüden kaç dB yüksek olduğu; duzey: sözün kendi gücü. Öğrenciye ne yapacağını söylemek için.
function ortam(x,oran=16000){
  let h=0,o=0,l=0,l2=0;const H=Math.exp(-2*Math.PI*120/oran),L=1-Math.exp(-2*Math.PI*3500/oran),n=Math.round(oran/50),g=[];
  for(let i=0;i+n<=x.length;i+=n){let t=0;for(let j=i;j<i+n;j++){h=H*(h+x[j]-o);o=x[j];l+=L*(h-l);l2+=L*(l-l2);t+=l2*l2;}g.push(Math.sqrt(t/n));}
  if(!g.length)return {fark:0,duzey:0,gurultulu:false,az:true};g.sort((a,b)=>a-b);const s=g[Math.floor(g.length*.95)],t=g[Math.floor(g.length*.2)],fark=20*Math.log10((s+1e-6)/(t+1e-6));
  return {fark,duzey:s,gurultulu:fark<18&&t>.002,az:s<.012};
}
// Baştaki ve sondaki uzun sessizliği atar, kısık sesi yükseltir.
function kirp(x){
  const n=320,g=[];for(let i=0;i+n<=x.length;i+=n)g.push(guc(x.subarray(i,i+n)));if(!g.length)return x;
  const en=Math.max(...g),es=Math.max(.004,en*.06);let a=g.findIndex(v=>v>es),b=g.length-1;while(b>a&&g[b]<=es)b--;if(a<0)return x;
  const y=x.slice(Math.max(0,(a-15)*n),Math.min(x.length,(b+20)*n));let tepe=0;for(const v of y)tepe=Math.max(tepe,Math.abs(v));const k=tepe>0?Math.min(8,.7/tepe):1;return k>1?y.map(v=>v*k):y;
}
const api={bitistir,tekle,temizle,ortam,agizlar,duyulanlar,cevir,HIZLAR,birlik,hizla,birlestir,onAltiya,guc,ucBul,kirp,sade,dagarcik,olcu,karar};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else kok.Kulak=api;
})(typeof window!=='undefined'?window:globalThis);
