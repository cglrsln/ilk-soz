'use strict';
// Dersleri tamamlayan çalışmalar: küçük sırlar, ses köşeleri, cümle kurma, harfler, hikâyeler, sözlük, sağlık kartı, başarılar.
// uygulama.js ortak araçları (ekran, ses, düğme) verir; buradaki hiçbir çalışma ders kaydını değiştirmez, yalnızca tamamlandığını yazar.
window.Atolye=function(U){
const {$,$$,IC,ekran,soyle,dg,ana,svg,resim,dosya,K,sessiz,okunusKutu,heceler,az,zamanla,devamBekle,kutucuk,rozetli,kacis,enId,sadeUst,geriUst,sigdir,parlat,noktalar,kisi,simge,afis}=U;
const D=()=>U.D,S=()=>U.S,C=IC.cumleler;
const karistir=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sure=id=>((window.SES_LISTESI||{})[id]||{}).sure||1.5;
const yol=(i,n)=>`<span class="orta konYol"><i style="width:${Math.round(i/n*100)}%"></i></span>`;
const sagBos='<span class="ust-dg bosluk"></span>';

// ---------- Renkli parçalar ----------
// Her İngilizce parçanın altında Türkçesi durur; aynı görev hep aynı renktedir. Böylece sıra farkı gözle görülür.
const parcalar=(k,{bos=false,tek=''}={})=>`<div class="parcalar${bos?' bos':''} ${tek}">${D().parca[k].map(([e,t,r],i)=>`<span class="parca p-${r}" data-i="${i}"><b lang="en-US">${bos?'&nbsp;':e}</b><small>${t}</small></span>`).join('')}</div>`;
// İngilizcesi çalarken parçalar sırayla parlar.
function parcaOynat(k){
  if(U.sakin())return;const l=$$('.parcalar .parca'),p=D().parca[k],top=p.reduce((a,x)=>a+x[0].length+1,0),s=sure(enId(k))*1000;let t=0;
  l.forEach((x,i)=>{const d=s*(p[i][0].length+1)/top;zamanla(t,()=>{l.forEach(y=>y.classList.remove('simdiki'));x.classList.add('simdiki');});t+=d;});zamanla(t+150,()=>l.forEach(y=>y.classList.remove('simdiki')));
}
U.sesBasladi=(id=>{const k=S().parcaK;if(k&&id===enId(k)&&$('.parcalar'))parcaOynat(k);});

// ---------- Cümleyi kur: parçalara sırasıyla dokun ----------
let kr=null;
function kurEkran(k,{ust,bas=[],son}){
  const p=D().parca[k];let sira=karistir(p.map((_,i)=>i));if(p.length>1&&sira.every((x,i)=>x===i))sira.push(sira.shift());
  kr={k,n:0,son,yardim:false};
  ekran('cumleKur',{ust,icerik:`<div class="foto kucukF">${resim(k)}</div><p class="kurTr">${K(k).tr}</p>${parcalar(k,{bos:true,tek:'yuva'})}<div class="kurSec">${sira.map(i=>`<button type="button" class="parcaDg p-${p[i][2]}" data-is="parcaSec" data-i="${i}" lang="en-US">${p[i][0]}</button>`).join('')}</div>`,
    alt:`<div class="uclu alt2">${sessiz()?'':dg('kurDinle','Cümleyi dinle','ses','yan')}${dg('kurYardim','Yardım et','ipucu','yan')}</div>`});
  S().k=k;S().parcaK=k;$('.yuva .parca').classList.add('sirada');soyle([...bas,'tr.'+k+'.ad',350,enId(k)]);
}
function parcaSec(b){
  const p=D().parca[kr.k],i=+b.dataset.i;if(S().bitti)return;
  if(p[i][0]!==p[kr.n][0]){b.classList.remove('salla');void b.offsetWidth;b.classList.add('salla');kurYardim(true);return;}
  $$('.parcaDg').forEach(x=>x.classList.remove('isik'));b.classList.add('kondu');b.disabled=true;
  const y=$$('.yuva .parca')[kr.n];$('b',y).textContent=p[i][0];y.classList.remove('sirada');y.classList.add('dolu');kr.n++;
  const s=$$('.yuva .parca')[kr.n];if(s){s.classList.add('sirada');return;}
  S().bitti=true;if(!sessiz())Ses.tin();if(!kr.yardim)D().cumleBildi(kr.k);
  $('.kurSec').outerHTML=okunusKutu(kr.k);$('.parcalar').classList.remove('bos');U.altYaz(ana('kurIleri','Devam et'));
  soyle([500,enId(kr.k),800,...az('tr.kose_kur_dogru',2)],{sonra:devamBekle});
}
function kurYardim(sessizce){
  if(S().bitti)return;kr.yardim=true;const p=D().parca[kr.k];$$('.parcaDg').forEach(x=>x.classList.toggle('isik',!x.disabled&&p[+x.dataset.i][0]===p[kr.n][0]));
  soyle(sessizce===true?az('tr.kose_kur_yardim',3):['tr.kose_kur_yardim'],{zorla:sessizce!==true});
}

// ---------- Köşeler ----------
// Ağız çizimleri: karşıdan görünüş. Yalnızca dudak, diş ve dilin yeri anlatılır.
const AGIZ={
 dil:'<path d="M30 78Q110 14 190 78Q200 92 190 106Q110 176 30 106Q20 92 30 78Z" fill="#d9606e"/><path d="M52 82Q110 42 168 82Q172 92 168 100Q110 140 52 100Q48 92 52 82Z" fill="#6b1f2c"/><path d="M62 74Q110 48 158 74L156 90H64Z" fill="#fff"/><path d="M72 112Q110 128 148 112L146 102H74Z" fill="#fff"/><path d="M78 88Q110 78 142 88Q150 118 110 126Q70 118 78 88Z" fill="#f28b98"/><path d="M110 92V114" stroke="#d9606e" stroke-width="4" stroke-linecap="round"/>',
 yuvarlak:'<ellipse cx="110" cy="92" rx="52" ry="56" fill="#d9606e"/><ellipse cx="110" cy="92" rx="22" ry="25" fill="#6b1f2c"/><path d="M76 60Q92 44 110 44M144 124Q128 140 110 140" stroke="#eb8f9a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M34 60q-14 32 0 64M186 60q14 32 0 64" stroke="#e6a742" stroke-width="7" stroke-linecap="round" fill="none"/>',
 gulumse:'<path d="M14 70Q110 50 206 70Q196 134 110 138Q24 134 14 70Z" fill="#d9606e"/><path d="M34 80Q110 64 186 80Q174 118 110 122Q46 118 34 80Z" fill="#6b1f2c"/><path d="M40 82Q110 68 180 82Q176 96 110 98Q44 96 40 82Z" fill="#fff"/><path d="M4 60l-2-14M4 60l14-4M216 60l2-14M216 60l-14-4" stroke="#e6a742" stroke-width="7" stroke-linecap="round"/>',
 gevsek:'<path d="M44 80Q78 54 110 68Q142 54 176 80Q186 92 176 102Q110 142 44 102Q34 92 44 80Z" fill="#d9606e"/><path d="M62 88Q110 76 158 88Q152 106 110 110Q68 106 62 88Z" fill="#6b1f2c"/><path d="M72 88Q110 80 148 88Q140 94 110 95Q80 94 72 88Z" fill="#fff"/>',
 acik:'<ellipse cx="110" cy="94" rx="76" ry="72" fill="#d9606e"/><ellipse cx="110" cy="94" rx="56" ry="52" fill="#6b1f2c"/><path d="M62 68Q110 34 158 68L152 80Q110 66 68 80Z" fill="#fff"/><path d="M70 122Q110 96 150 122Q136 146 110 146Q84 146 70 122Z" fill="#f28b98"/><path d="M110 8v-6M110 180v6" stroke="#e6a742" stroke-width="7" stroke-linecap="round"/>',
 arka:'<ellipse cx="110" cy="92" rx="62" ry="54" fill="#d9606e"/><ellipse cx="110" cy="92" rx="40" ry="33" fill="#6b1f2c"/><path d="M84 112Q90 78 110 78Q130 78 136 112Q110 126 84 112Z" fill="#f28b98"/><path d="M110 96q-2-16 14-14" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M148 88l-20-6 4 14" stroke="#ffc453" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'};
const agiz=a=>`<div class="agiz" role="img" aria-label="Ağız çizimi"><svg viewBox="-8 -8 236 200" aria-hidden="true">${AGIZ[a]}</svg></div>`;
let ks=null;
const koseBul=id=>D().koseler.find(q=>q.id===id);
function koseBasla(id){const q=koseBul(id);ks={q,i:0,c:0,l:q.adimlar.filter(a=>!(sessiz()&&(a.t==='e'||a.t==='m')))};kose();}
const koseUst=()=>geriUst.replace('<span class="orta"></span>','')+yol(ks.i,ks.l.length)+sagBos;
function kose(){
  const {q,i}=ks,a=ks.l[i],ad='kose';if(!a){koseSon();return;}
  const sesA='tr.kose.'+q.id+'.'+q.adimlar.indexOf(a),bas=i?[]:['tr.kose.'+q.id+'.ad',450],ust=koseUst();
  const alt=ana('koseIleri','Devam et','ileri',sessiz()?'':'disabled data-bekle')+(sessiz()?'':dg('koseTekrar','Bir daha dinle','ses','ikincil'));
  const cal=l=>{S().liste=l;soyle([...bas,...l],{sonra:()=>{$$('[data-bekle]').forEach(b=>{b.disabled=false;});devamBekle();}});};
  if(a.t==='a'){
    ekran(ad,{ust,icerik:`<h1>${q.ad}</h1><div class="foto kucukF">${resim(a.k)}</div><p class="kurTr">${K(a.k).tr}</p>${parcaVar(a.k)?parcalar(a.k):`<div class="buyukSoz" lang="en-US">${K(a.k).en}</div>`}<p class="satir anlatim">${a.metin}</p>`,alt});
    S().k=a.k;S().parcaK=a.k;cal([sesA,450,enId(a.k),700,enId(a.k,true)]);return;
  }
  if(a.t==='k'){const onceki=ks.l[i-1];kurEkran(a.k,{ust,bas:onceki&&onceki.t==='k'?[]:az('tr.kose_kur',3,400),son:koseIleri});return;}
  if(a.t==='m'){ekran(ad,{ust,icerik:`<h1>${q.ad}</h1>${agiz(a.agiz)}<p class="satir anlatim">${a.metin}</p>`,alt});cal([sesA]);return;}
  if(a.t==='w'){
    ekran(ad,{ust,icerik:`<h1>${q.ad}</h1><p class="satir anlatim">${a.metin}</p><div class="sesSozler">${a.l.map(k=>`<button type="button" class="sesSoz" data-is="koseSoz" data-k="${k}">${resim(k)}<span><b lang="en-US">${K(k).en}</b><i>${heceler(K(k).yaklasik)}</i><small>${K(k).tr}</small></span>${svg('ses')}</button>`).join('')}</div>`,alt});
    cal([sesA,...a.l.flatMap(k=>[600,enId(k)])]);return;
  }
  if(a.t==='v'){
    ekran(ad,{ust,icerik:`<h1>${q.ad}</h1><p class="satir anlatim">${a.metin}</p><div class="sesSozler">${a.l.map(([k,n])=>`<button type="button" class="sesSoz vurguSoz" data-is="koseSoz" data-k="${k}">${resim(k)}<span><b>${heceler(K(k).yaklasik).split('-').map((h,j)=>j===n?`<em>${h.toLocaleUpperCase('tr')}</em>`:h).join('·')}</b><small>${K(k).tr}</small></span>${svg('ses')}</button>`).join('')}</div>`,alt});
    cal([sesA,...a.l.flatMap(([k])=>[600,enId(k),300,enId(k,true)])]);return;
  }
  // Aynı mı, farklı mı? Kelimeyi bilmek gerekmez, yalnızca kulak çalışır. Yanlış diye bir şey söylenmez.
  const [x,y]=a.c[ks.c],l=['en.c_'+x+'.normal',750,'en.c_'+y+'.normal'];
  ekran('ayni',{ust,icerik:`<h1>Aynı mı, farklı mı?</h1><button type="button" class="buyukSes" data-is="koseTekrar">${svg('ses')}<span>Dinle</span></button><div class="ayniSec"><button type="button" data-is="ayniSec" data-d="1"><i class="cift"><u></u><u></u></i><b>Aynı</b></button><button type="button" data-is="ayniSec" data-d="0"><i class="cift farkli"><u></u><u></u></i><b>Farklı</b></button></div><div id="ayniSonuc" role="status"></div>`,alt:''});
  S().liste=l;S().cift=[x,y];soyle([...bas,...(ks.c?[]:az('tr.kose_ayni',3,400)),...l]);
}
function ayniSec(b){
  if(S().bitti)return;S().bitti=true;const [x,y]=S().cift,ayni=x===y,d=(b.dataset.d==='1')===ayni,buyuk=w=>w[0].toUpperCase()+w.slice(1);
  $$('.ayniSec button').forEach(z=>{z.disabled=true;z.classList.toggle('dogru',(z.dataset.d==='1')===ayni);});
  $('#ayniSonuc').innerHTML=(ayni?[x]:[x,y]).map(w=>`<span class="ciftSoz"><b lang="en-US">${buyuk(w)}</b><small>${IC.cift[w]}</small></span>`).join('');
  U.altYaz(ana('ayniIleri','Devam et'));if(d&&!sessiz())Ses.tin();
  soyle(d?[500,...az('tr.kose_ayni_dogru',2,300),...S().liste]:[ayni?'tr.kose_aynisi':'tr.kose_farkli',350,...S().liste],{sonra:devamBekle});
}
function ayniIleri(){if(ks.c+1<ks.l[ks.i].c.length){ks.c++;kose();}else koseIleri();}
function koseIleri(){ks.i++;ks.c=0;kose();}
function koseGeri(){if(ks.c){ks.c--;kose();return true;}if(ks.i){ks.i--;kose();return true;}return false;}
function koseSon(){
  const q=ks.q,l=[...new Set(q.adimlar.flatMap(a=>a.k?[a.k]:a.t==='w'?a.l:a.t==='v'?a.l.map(x=>x[0]):[]))];D().koseBitti(q.id);
  ekran('koseSon',{ust:'<span class="orta"></span>',icerik:`<span class="sirRozet buyuk">${svg(q.tur==='ses'?'kulak':'ampul')}</span><h1>Güzel çalıştın.</h1><p class="satir">Dinlemek için resme dokun.</p><div class="ikili n3">${l.map(k=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${k}">${resim(k)}<span lang="en-US">${K(k).en}</span></button>`).join('')}</div>`,
    alt:ana('koseTamam','Tamam','tamam')+dg('koseBasla','Bir daha bak','tekrar','ikincil',`data-g="${q.id}"`)});
  soyle(['tr.kose_bitti']);
}
const parcaVar=k=>!!D().parca[k];
// Açılanlar önce gelir; kilitlilerden yalnızca sıradaki iki tanesi görünür. Sayfa uzayıp gitmez.
const acikSira=(l,hazir)=>{const a=l.filter(hazir),k=l.filter(x=>!hazir(x));return {a,k:k.slice(0,2),kalan:Math.max(0,k.length-2)};};
const resimKutu=(is,x,acik,not,tamam)=>`<button type="button" class="kutucuk genisR" data-is="${is}" data-g="${x.id}" ${acik?'':'disabled'}><span class="kutuResim">${resim(x.resim)}${tamam?`<i class="rozet">${svg('tamam')}</i>`:acik?'':`<i class="rozet kilitli">${svg('kilit')}</i>`}</span><b>${x.ad}</b>${not?`<small>${not}</small>`:''}</button>`;
const sonraAcilir=x=>`“${D().bolumler.find(b=>b.id===D().G(x.sonra).bolum).ad}” bölümünde açılır`;
const kutuDizi=(is,l,hazir,bitti)=>{const {a,k,kalan}=acikSira(l,hazir);return `<div class="kutular">${a.map(x=>resimKutu(is,x,true,'',bitti(x))).join('')}${k.map(x=>resimKutu(is,x,false,sonraAcilir(x))).join('')}</div>${kalan?`<p class="satir">Yolda ilerledikçe ${kalan} tane daha açılacak.</p>`:''}`;};
function koseListe(tur){
  const l=D().koseler.filter(q=>q.tur===tur);koseListe.tur=tur;
  ekran('koseListe',{ust:geriUst,icerik:`${tur==='ses'?afis('Ses köşesi','sayilar'):afis('Küçük sırlar','mutfak')}<p class="satir">${tur==='ses'?'Türkçede olmayan sesleri burada çalışırız.':'İngilizce cümle nasıl kurulur, azar azar.'}</p>${kutuDizi('koseBasla',l,q=>D().koseHazir(q),q=>!!D().v.kose[q.id])}`});
}
const satir=(is,ek,gorsel,ad,not='',tamam=false,kilit=false)=>`<button type="button" class="satirDg${kilit?' kilit':''}" ${is?`data-is="${is}"`:''} ${ek} ${kilit?'disabled':''}><span class="satirRes">${gorsel}${tamam?`<i class="rozet">${svg('tamam')}</i>`:''}</span><span class="satirYazi"><b>${ad}</b>${not?`<small>${not}</small>`:''}</span>${svg(kilit?'kilit':'ok')}</button>`;

// ---------- Sayıları duyma: fiyat, saat, oda numarası için ----------
const SAYI={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,fifteen:15,twenty:20,thirty:30,forty:40,fifty:50,hundred:100,sixty:60,seventy:70,eighty:80,ninety:90,thousand:1000,thirteen:13,fourteen:14,sixteen:16,seventeen:17,eighteen:18,nineteen:19},BENZER={thirteen:'thirty',fourteen:'forty',sixteen:'sixty',sixty:'sixteen',seventeen:'seventy',seventy:'seventeen',eighteen:'eighty',eighty:'eighteen',nineteen:'ninety',ninety:'nineteen',thousand:'hundred',fifteen:'fifty',fifty:'fifteen',four:'forty',forty:'four',three:'thirty',thirty:'three',twelve:'twenty',twenty:'twelve',seven:'eleven',eleven:'seven',one:'hundred'};
const bilinenSayi=()=>Object.keys(SAYI).filter(k=>D().biliyor(k));
let sy=null;
function sayiCalis(){
  const b=bilinenSayi();if(b.length<3||sessiz()){U.git('calisma');return;}
  sy={i:0,l:karistir(b).slice(0,6).map(k=>{const y=karistir(b.filter(x=>x!==k)),z=BENZER[k];if(b.includes(z))y.sort((p,q)=>(q===z)-(p===z));return {k,s:karistir([k,...y.slice(0,2)])};})};sayi();
}
function sayi(){
  const q=sy.l[sy.i];
  if(!q){ekran('sayiSon',{ust:'<span class="orta"></span>',icerik:`<h1>Güzel çalıştın.</h1><p class="satir">Dinlemek için resme dokun.</p><div class="ikili n3">${sy.l.map(({k})=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${k}">${resim(k)}<span lang="en-US">${K(k).en}</span></button>`).join('')}</div>`,alt:ana('calisma','Tamam','tamam')+dg('sayiCalis','Bir daha','tekrar','ikincil')});soyle(['tr.kose_bitti']);return;}
  ekran('sayi',{ust:dg('geri','Geri','geri','ust-dg')+noktalar(sy.i,sy.l.length)+sagBos,icerik:`<h1>Hangi sayıyı duydun?</h1>${dg('sayiDinle','Dinle','ses','buyukSes')}<div class="sayiSec">${q.s.map(k=>`<button type="button" data-is="sayiSec" data-k="${k}"${SAYI[k]>999?' class="uzun"':''}>${SAYI[k]}</button>`).join('')}</div><div id="sayiSonuc"></div>`,alt:''});
  S().liste=[enId(q.k),900,enId(q.k)];soyle([...(sy.i?[]:['tr.sayi_duy',400]),...S().liste]);
}
function sayiSec(b){
  const q=sy.l[sy.i];if(S().bitti)return;
  if(b.dataset.k!==q.k){b.classList.add('salla');$(`.sayiSec [data-k="${q.k}"]`).classList.add('isik');soyle(['tr.'+q.k+'.yardim',350,enId(q.k)],{zorla:true});return;}
  S().bitti=true;b.classList.remove('isik');b.classList.add('dogru');$$('.sayiSec button').forEach(x=>{x.disabled=true;});$('#sayiSonuc').innerHTML=`<span class="ciftSoz"><b lang="en-US">${K(q.k).en}</b></span>`+okunusKutu(q.k);
  U.altYaz(ana('sayiIleri','Devam et'));Ses.tin();soyle([500,enId(q.k)],{sonra:devamBekle});
}

// ---------- Cümle kurma çalışması ----------
let cl=null;
function cumleCalis(){cl={l:D().cumleSorulari(5),i:0};if(cl.l.length<1){U.git('calisma');return;}cumle();}
function cumle(){
  const k=cl.l[cl.i];
  if(!k){D().gunYaz('cumle');D().kaydet();ekran('cumleSon',{ust:sadeUst(),icerik:`<h1>Cümleleri kurdun.</h1><div class="satirlar">${cl.l.map(x=>satir('albumDinle',`data-k="${x}"`,resim(x),`<span lang="en-US">${K(x).en}</span>`,K(x).tr)).join('')}</div>`,alt:ana('calisma','Tamam','tamam')+dg('cumleCalis','Bir daha','tekrar','ikincil')});soyle(['tr.cumle_bitti']);return;}
  kurEkran(k,{ust:dg('geri','Geri','geri','ust-dg')+noktalar(cl.i,cl.l.length)+sagBos,bas:cl.i?[]:az('tr.cumle',2,400),son(){cl.i++;cumle();}});kr.cumle=true;
}

// ---------- Harfler ----------
function harfler(){
  ekran('harfler',{ust:geriUst,icerik:`${afis('Harfler','gezide')}<div class="harfUst" id="harfUst"><p class="satir">Harfe dokun. İngilizce adını dinle.</p></div><div class="harfler">${IC.harfler.map(h=>`<button type="button" data-is="harf" data-h="${h.h}" aria-label="${h.h}, okunuşu ${h.o}">${h.h}</button>`).join('')}</div>`,
    alt:ana('harfAd','Adımı harf harf söyle','konus')});
  soyle(az('tr.harf',2));
}
function harf(b){
  const h=IC.harfler.find(x=>x.h===b.dataset.h),k=h.k&&D().biliyor(h.k)?h.k:null;$$('.harfler .secili').forEach(x=>x.classList.remove('secili'));b.classList.add('secili');
  $('#harfUst').innerHTML=`<b class="harfBuyuk" lang="en-US">${h.h}</b><span class="harfOkunus"><small>Okunuşu</small><b>${h.o}</b></span>${k?`<span class="harfOrnek">${resim(k)}<b lang="en-US">${K(k).en}</b></span>`:''}`;
  $('#ana').scrollTop=0;soyle([hId(h.h),500,hId(h.h),...(k?[500,enId(k)]:[])],{zorla:true});
}
const hId=h=>'en.h_'+h.toLowerCase()+'.normal';
const RAKAM=['zero','one','two','three','four','five','six','seven','eight','nine'];
// Türkçe harfler İngilizcedeki en yakın harfe çevrilir; pasaportta da böyle yazılır.
const sadeAd=s=>s.toLocaleUpperCase('tr').replace(/[ÇĞIİÖŞÜÂÎÛ]/g,c=>({Ç:'C',Ğ:'G',I:'I',İ:'I',Ö:'O',Ş:'S',Ü:'U',Â:'A',Î:'I',Û:'U'}[c]));
function harfAd(){
  ekran('harfAd',{ust:geriUst,icerik:`${afis('Harf harf söyle','telefon')}<label class="buyukAlan"><span>Adın, soyadın veya telefon numaran</span><input id="harfGir" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" value="${kacis(D().v.kart.ad||'')}"></label><div class="harfSira" id="harfSira" aria-live="polite"></div><p class="satir" id="harfNot"></p>`,
    alt:ana('harfOku','Harf harf oku','ses')});
  $('#harfGir').addEventListener('input',harfCiz);harfCiz();soyle(az('tr.harf_ad',2));
}
function harfCiz(){
  const ham=$('#harfGir').value,s=sadeAd(ham);
  $('#harfSira').innerHTML=[...s].map(c=>/[A-Z]/.test(c)?`<span data-ses="${hId(c)}"><b>${c}</b><small>${IC.harfler.find(h=>h.h===c).o}</small></span>`:/\d/.test(c)?`<span data-ses="${c==='0'?'en.zero.normal':enId(RAKAM[c])}"><b>${c}</b><small>${c==='0'?'zirou':K(RAKAM[c]).yaklasik}</small></span>`:c===' '?'<i></i>':'').join('');
  $('#harfNot').textContent=/[çğıöşüÇĞİÖŞÜ]/.test(ham)?'Türkçe harfler İngilizcede en yakın harfle söylenir.':'';
}
async function harfOku(){
  const i=$('#harfGir');i.blur();const l=$$('#harfSira span');if(!l.length){i.focus();return;}
  if(!/\d/.test(i.value)){D().v.kart.ad=i.value.trim();D().kaydet();}
  const n=S();if(sessiz())return;
  for(const x of l){if(S()!==n)return;l.forEach(y=>y.classList.remove('okunan'));x.classList.add('okunan');x.scrollIntoView({block:'nearest'});const r=await Ses.cal([x.dataset.ses,260]);if(!r.ok){if(!r.kesildi&&S()===n)U.sesSorunu();return;}}
  l.forEach(y=>y.classList.remove('okunan'));if(S()===n)soyle(az('tr.harf_son',2));
}

// ---------- Hikâyeler: resimli kitap. Soru yok; yalnızca dinlenir. ----------
let hk=null;
function hikayeler(){
  ekran('hikayeler',{ust:geriUst,icerik:`${afis('Kısa hikâyeler','aksam')}${kutuDizi('hikayeAc',D().hikayeler,c=>D().hikayeHazir(c),c=>!!D().v.hikaye[c.id])}`});
  soyle(az('tr.hik',2));
}
const hikId=(c,i)=>`en.hik_${c.id}_${i}.normal`;
function hikayeAc(id){hk={c:D().hikayeler.find(x=>x.id===id),i:0};U.resimAc(hk.c.satirlar.map(s=>s.k+'-1'));hikaye();}
function hikaye(){
  const {c,i}=hk,s=c.satirlar[i];if(!s){hikayeSon();return;}
  ekran('hikaye',{ust:dg('geri','Geri','geri','ust-dg')+noktalar(i,c.satirlar.length)+sagBos,icerik:`${i?'':`<h1>${c.ad}</h1>`}<article class="kitap"><div class="foto">${resim(s.k)}</div><p class="hikEn" lang="en-US" data-dil="en">${s.en}</p><p class="hikOk">${s.o}</p><p class="hikTr" data-dil="tr">${s.tr}</p></article>`,
    alt:ana('hikIleri',i+1<c.satirlar.length?'Sayfayı çevir':'Bitir')+(sessiz()?'':dg('hikDinle','Bir daha dinle','ses','ikincil'))});
  S().liste=[hikId(c,i),700,`tr.hik.${c.id}.${i}`,600,hikId(c,i)];
  soyle([...(i?[]:['tr.hik.'+c.id+'.ad',600]),...S().liste],{sonra:devamBekle});
}
function hikayeSon(){
  const c=hk.c;D().hikayeBitti(c.id);
  ekran('hikayeSon',{ust:'<span class="orta"></span>',icerik:`<h1>${c.ad}</h1><div class="balonlar hepsi">${c.satirlar.map((s,i)=>`<button type="button" class="soz" data-is="konSoz" data-ses="${hikId(c,i)}"><b lang="en-US">${s.en}</b><small>${s.tr}</small></button>`).join('')}</div>`,
    alt:ana('hikTamam','Tamam','tamam')+dg('konBastan','Baştan dinle','ses','ikincil')});
  soyle(['tr.hik_bitti']);
}

// ---------- Lazım olunca ----------
const KONU=[['acil','Acil durum',['acil','cokacil','acil3','acil2']],['doktor','Doktorda',['agri','hastalik','ilaclarim','ihtiyac']],['anlama','Anlamadım',['anlama','turkce','sorular']],['kibar','Kibar sözler',['selam','kibar','gunaydin','guzel']],['lokanta','Lokanta',['masa_iste','yemem','rica','yemek_son']],['yol','Yol sormak',['nerede','yon','konum2']],['taksi','Taksi, otobüs',['takside','otobuste']],['alis','Alışveriş',['alisveris','bakiyorum','odeme']],['ucak','Havaalanı',['pasaport','kayip']],['otel','Otelde',['resepsiyon','ariza']],['tel','Telefon',['telefonda','goruntulu','internet']],['tanis','Tanışmak',['tanisma','kendim','otur','yas','nereli','evlat','es']]];
const KONU_TABLO={'acil':'yardim','doktor':'doktorda','anlama':'anlasma','kibar':'ilk','lokanta':'lokanta','yol':'yolda','taksi':'taksi','alis':'carsida','ucak':'havaalani','otel':'otelde','tel':'telefon','tanis':'tanis2'};
function lazim(){
  const s=D().v.sevdigim.length;
  ekran('lazim',{ust:sadeUst(),icerik:`${afis('Lazım olunca','sayilar2')}<div class="ikiKart">${dg('sevdigim',s?`Yıldızlı sözlerim <small>${s} söz</small>`:'Yıldızlı sözlerim','','genisKart r-altin').replace('<span>',simge('yildiz')+'<span>')}${dg('kart','Sağlık kartım','','genisKart r-gul').replace('<span>',simge('saglik')+'<span>')}</div><div class="kutular">${KONU.map(([id,ad,g])=>kutucuk('lazimKonu',`data-g="${id}"`,resim(D().G(g[0]).kelimeler[0].id),ad)).join('')}</div>`});
  soyle(az('tr.lazim',2));
}
const sozSatir=k=>satir('lazimSec',`data-k="${k}"`,resim(k),K(k).tr,`<span lang="en-US">${K(k).en}</span>`);
function lazimKonu(id){
  const c=KONU.find(x=>x[0]===id);lazimKonu.son=id;
  ekran('lazimKonu',{ust:geriUst,icerik:`${afis(c[1],KONU_TABLO[id])}<div class="satirlar">${c[2].flatMap(g=>D().G(g).kelimeler).map(w=>sozSatir(w.id)).join('')}</div>`});
}
function sevdigim(){
  const l=D().v.sevdigim.filter(K);lazimKonu.son='sevdigim';
  ekran('sevdigim',{ust:geriUst,icerik:`${afis('Yıldızlı sözlerim','renkler')}${l.length?`<div class="satirlar">${l.map(sozSatir).join('')}</div>`:`<p class="satir">Bir sözü açıp yıldıza dokun. O söz hep burada durur.</p><div class="ornekYildiz">${svg('yildiz')}</div>`}`,alt:l.length?'':ana('sozluk','Söz ara','ara')});
  soyle(az('tr.sevdigim',2));
}
// Bir sözün büyük sayfası: göster, dinlet, yavaş söyle, parçalarına bak.
function lazimSec(k,nereden){
  const w=K(k),y=D().v.sevdigim.includes(k);lazimSec.nereden=nereden||lazimSec.nereden;
  ekran('lazimBir',{ust:dg('geri','Geri','geri','ust-dg')+dg('yildizla',y?'Eklendi':'Ekle','yildiz','ust-dg yildizla'+(y?' dolu':''),`aria-pressed="${y}" aria-label="Yıldızlı sözlerime ekle"`),icerik:`<div class="buyukSoz" lang="en-US">${w.en}</div>${okunusKutu(k)}<p class="satir trSoz">${w.tr}</p>${parcaVar(k)?parcalar(k):''}<div class="foto kucukF">${resim(k)}</div>`,alt:`<p class="satir">Karşındaki kişiye gösterebilirsin.</p>`+ana('lazimSoyle','İngilizcesini söyle','ses')+(U.mikVar()?`<div class="ikiDg">${dg('yavas','Yavaş','yavas','ikincil')}${dg('soyletBir','Ben söyleyeyim','mikrofon','ikincil')}</div>`:dg('yavas','Yavaş söyle','yavas','ikincil'))});
  S().k=k;S().parcaK=k;soyle([enId(k)],{zorla:true});
}
function yildizla(b){const a=D().sevdigim(S().k);b.classList.toggle('dolu',a);b.setAttribute('aria-pressed',a);$('span',b).textContent=a?'Eklendi':'Ekle';}

// ---------- Sözlük ----------
const kucult=s=>s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N} ]/gu,'');
const duzle=s=>kucult(s).replace(/[çğıöşüâî]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i'}[c]));
function sozluk(){
  ekran('sozluk',{ust:geriUst,icerik:`${afis('Sözlük','anlasma')}<label class="buyukAlan"><span>Türkçe yaz</span><input id="ara" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" value="${kacis(sozluk.son||'')}" placeholder="Örneğin, su"></label><div class="satirlar" id="araSonuc"></div>`});
  $('#ara').addEventListener('input',e=>{sozluk.son=e.target.value;araCiz();});araCiz();soyle(az('tr.sozluk',2));
}
function araCiz(){
  const q=duzle($('#ara').value).trim(),h=D().gruplar.flatMap(g=>g.kelimeler);let l;
  if(q){const p=w=>{const t=duzle(w.tr),e=duzle(w.en);return t===q?0:t.startsWith(q)?1:t.split(' ').some(x=>x.startsWith(q))?2:e.startsWith(q)?3:9;};l=h.map(w=>[p(w),w]).filter(([n])=>n<9).sort((a,b)=>a[0]-b[0]||a[1].tr.localeCompare(b[1].tr,'tr')).map(x=>x[1]).slice(0,30);}
  else l=h.filter(w=>D().biliyor(w.id)).sort((a,b)=>a.tr.localeCompare(b.tr,'tr'));
  $('#araSonuc').innerHTML=l.length?l.map(w=>sozSatir(w.id)).join(''):`<p class="satir">${q?'Bu kelime burada yok. Başka bir kelime dene.':'Öğrendiğin sözler burada sıralanır.'}</p>`;
}

// ---------- Sağlık kartım: yalnızca bu telefonda durur ----------
const KART=[['ad','Adım soyadım','My name'],['yakin','Yakınımın adı','Emergency contact'],['tel','Yakınımın telefonu','Phone'],['kan','Kan grubum','Blood type'],['ilac','Kullandığım ilaçlar','My medicines'],['alerji','Alerjim','Allergies'],['adres','Kaldığım adres','My address']];
const DURUM=[['seker','Şeker hastasıyım','I have diabetes'],['tansiyon','Tansiyonum yüksek','I have high blood pressure'],['kalp','Kalp hastasıyım','I have a heart condition'],['kulak','Zor duyuyorum','I am hard of hearing']];
function kart(){
  const v=D().v.kart,dolu=KART.some(([k])=>v[k])||DURUM.some(([k])=>v['d_'+k]);if(!dolu){kartYaz();return;}
  ekran('saglikKart',{ust:geriUst,icerik:`<article class="saglik" lang="en-US"><header>${svg('kalp')}<h1>My health card</h1></header><p class="dil">I speak Turkish.</p>${DURUM.filter(([k])=>v['d_'+k]).map(([,t,e])=>`<p class="durum"><b>${e}</b><small lang="tr">${t}</small></p>`).join('')}<dl>${KART.filter(([k])=>v[k]).map(([k,t,e])=>`<dt>${e} <small lang="tr">${t}</small></dt><dd>${kacis(v[k])}</dd>`).join('')}</dl></article>`,
    alt:`<p class="satir">Bu ekranı doktora gösterebilirsin.</p>`+dg('kartYaz','Kartımı düzenle','yazi','ikincil')});
}
function kartYaz(){
  const v=D().v.kart;
  ekran('kartYaz',{ust:geriUst,icerik:`${afis('Sağlık kartım','doktorda')}<p class="satir">Yalnızca bu telefonda durur. Hiçbir yere gönderilmez. İstemediğin yeri boş bırak.</p>${DURUM.map(([k,t])=>`<button type="button" class="anahtar kutu" role="switch" aria-checked="${!!v['d_'+k]}" data-is="kartDurum" data-k="${k}"><span><b>${t}</b></span><i></i></button>`).join('')}${KART.map(([k,t])=>`<label class="buyukAlan"><span>${t}</span><input data-kart="${k}" maxlength="90" autocomplete="off" ${k==='tel'?'inputmode="tel"':''} value="${kacis(v[k]||'')}"></label>`).join('')}`,alt:ana('kartKaydet','Kaydet','tamam')});
  soyle(az('tr.kart',2));
}
function kartDurum(b){const k='d_'+b.dataset.k,v=D().v.kart;v[k]=!v[k];b.setAttribute('aria-checked',v[k]);D().kaydet();}
function kartKaydet(){kartAl();const v=D().v.kart;if(KART.some(([k])=>v[k])||DURUM.some(([k])=>v['d_'+k]))kart();else U.git('lazim');}
function kartAl(){const l=$$('[data-kart]');if(!l.length)return;l.forEach(x=>{D().v.kart[x.dataset.kart]=x.value.trim();});D().kaydet();}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.kart)kartAl();});

// ---------- Başardıklarım ----------
const GUN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
const haftaSerit=()=>`<span class="hafta" role="img" aria-label="Bu hafta ${D().hafta().filter(g=>g.dolu).length} gün çalıştın">${D().hafta().map(g=>`<span class="${g.dolu?'dolu':''}${g.bugun?' bugun':''}"><i>${g.dolu?svg('tamam'):''}</i><small>${GUN[g.gun]}</small></span>`).join('')}</span>`;
const bolumBitti=b=>D().gruplar.filter(g=>g.bolum===b).every(D().grupTamam);
const kisimBitti=k=>k.bolumler.every(bolumBitti);
function basardim(){
  const v=D().v,n=Object.keys(v.kelime).filter(K).length,g=Object.keys(v.gunler).length,k=Object.keys(v.konusma).length+Object.keys(v.hikaye).length;
  ekran('basardim',{ust:geriUst,icerik:`${afis('Başardıklarım','sabah')}<div class="sayilar"><span><b>${n}</b><small>söz</small></span><span><b>${g}</b><small>gün</small></span><span><b>${k}</b><small>konuşma ve hikâye</small></span></div><section class="kutu haftaKutu"><h2>Bu hafta</h2>${haftaSerit()}</section>
    ${IC.kisimlar.map(x=>{const t=kisimBitti(x)||!!D().v.belge[x.id],b=x.bolumler.filter(bolumBitti).length;return `<section class="kutu kisim${t?' tamam':''}"><header><h2>${x.ad}</h2>${t?dg('belge','Belgem','kupa','belgeDg',`data-g="${x.id}"`):`<small>${b} / ${x.bolumler.length}</small>`}</header><ul>${x.bolumler.map(y=>{const d=bolumBitti(y);return `<li class="${d?'tamam':''}"><i>${d?svg('tamam'):''}</i>${IC.yap[y]}</li>`;}).join('')}</ul></section>`;}).join('')}`});
  soyle(az('tr.yapabil',2));
}
function belge(id){
  const x=IC.kisimlar.find(k=>k.id===id),ad=D().v.kart.ad,n=D().gruplar.filter(g=>x.bolumler.includes(g.bolum)&&D().grupTamam(g)).length*3;D().v.belge[id]=D().v.belge[id]||D().saat();D().kaydet();
  ekran('belgeSayfa',{ust:geriUst,icerik:`<article class="belge"><img src="${dosya('rozet-kupa.webp')}" alt=""><small>Başarı belgesi</small><h1>${x.ad}</h1>${ad?`<p class="belgeAd">${kacis(ad)}</p>`:''}<p>${n} söz öğrendi. ${x.bolumler.filter(bolumBitti).length} bölümü tamamladı.</p><time>${new Date(D().v.belge[id]).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}</time><span class="belgeImza">İlk Söz</span></article>`,alt:(ad?'':dg('kartYaz','Adımı ekle','yazi','ikincil'))+(basilir()?dg('belgeBas','Kâğıda bas','yazici','ikincil'):'')});
  soyle(['tr.belge']);
}
const yeniBelge=b=>{const x=IC.kisimlar.find(k=>k.bolumler.includes(b));return x&&kisimBitti(x)&&!D().v.belge[x.id]?x.id:'';};

// ---------- Kendimi tanıtıyorum: öğrencinin kendi bilgileriyle kısa bir tanışma ----------
const BENSAY=[['yas','Kaç yaşındasın?',40,99,60],['cocuk','Kaç çocuğun var?',0,10,0],['torun','Kaç torunun var?',0,10,0]];
function benCumle(){
  const b=D().v.ben,l=[],w=(k)=>({id:enId(k),en:K(k).en+(/[.?]$/.test(K(k).en)?'':'.'),o:K(k).yaklasik,tr:K(k).tr+'.'});
  if(b.ad)l.push({id:'en.ben_ad.normal',en:`My name is <u>${kacis(b.ad)}</u>.`,o:'may neym iz …',tr:`Adım ${kacis(b.ad)}.`,sen:'tr.ben_ad'});
  l.push(w('from_tr'));
  if(b.sehir)l.push({id:'en.ben_sehir.normal',en:`I live in <u>${kacis(b.sehir)}</u>.`,o:'ay liv in …',tr:`${kacis(b.sehir)} şehrinde oturuyorum.`,sen:'tr.ben_sehir'});
  if(b.yas)l.push({id:`en.ben_yas_${b.yas}.normal`,...IC.ben.yas[b.yas]});
  if(b.evli)l.push(w('married'));if(b.emekli)l.push(w('retired'));
  for(const t of ['cocuk','torun'])if(b[t]>0)l.push({id:`en.ben_${t}_${b[t]}.normal`,...IC.ben[t][b[t]]});
  l.push({id:'en.ben_ogren.normal',en:'I am learning English.',o:'ay em lörnin ingliş',tr:'İngilizce öğreniyorum.'});return l;
}
let bn=[];
function ben(){
  if(!D().v.ben.tamam){benYaz();return;}bn=benCumle();
  ekran('benKart',{ust:geriUst,icerik:`${afis('Kendimi tanıtıyorum','ben')}<div class="benListe">${bn.map((s,i)=>`<button type="button" class="benSoz" data-is="benDinle" data-i="${i}"><b lang="en-US">${s.en}</b><em>${s.o}</em><small>${s.tr}</small></button>`).join('')}</div>`,
    alt:sessiz()?dg('benYaz','Bilgilerimi değiştir','yazi','ikincil'):`<div class="uclu alt2">${dg('benHepsi','Hepsini dinle','ses','yan')}${dg('benYaz','Değiştir','yazi','yan')}</div>`});
  soyle(az('tr.ben_kart',2));
}
const benSes=s=>[s.id,...(s.sen?[250,s.sen]:[])];
function benDinle(b){const i=+b.dataset.i;$$('.benSoz').forEach((x,j)=>x.classList.toggle('secili',i===j));soyle(benSes(bn[i]),{zorla:true});}
function benHepsi(){
  const n=S(),adim=i=>{if(S()!==n)return;$$('.benSoz').forEach((x,j)=>x.classList.toggle('secili',i===j));if(!bn[i])return;$$('.benSoz')[i].scrollIntoView({block:'nearest',behavior:U.sakin()?'auto':'smooth'});soyle([...benSes(bn[i]),bn[i].sen?1800:900],{zorla:true,sonra:()=>adim(i+1)});};adim(0);
}
function benYaz(){
  const b=D().v.ben;
  ekran('benYaz',{ust:geriUst,icerik:`${afis('Kendini anlat','ben')}<p class="satir">Yazdıkların yalnızca bu telefonda durur. İstemediğin yeri boş bırak.</p>
    <label class="buyukAlan"><span>Adın</span><input data-ben="ad" maxlength="24" autocomplete="off" value="${kacis(b.ad||'')}"></label><label class="buyukAlan"><span>Oturduğun şehir</span><input data-ben="sehir" maxlength="24" autocomplete="off" value="${kacis(b.sehir||'')}"></label>
    ${BENSAY.map(([k,s])=>`<div class="kutu sayac"><b>${s}</b><div>${dg('benSay','','eksi','yuvar',`data-k="${k}" data-y="-1" aria-label="${s} Azalt"`)}<output id="say_${k}" aria-live="polite">${b[k]||'–'}</output>${dg('benSay','','arti','yuvar',`data-k="${k}" data-y="1" aria-label="${s} Artır"`)}</div></div>`).join('')}
    ${[['evli','Evliyim'],['emekli','Emekliyim']].map(([k,t])=>`<button type="button" class="anahtar kutu" role="switch" aria-checked="${!!b[k]}" data-is="benDurum" data-k="${k}"><span><b>${t}</b></span><i></i></button>`).join('')}`,alt:ana('benKaydet','Cümlelerimi göster','tamam')});
  soyle(az('tr.ben_yaz',2));
}
function benAl(){const l=$$('[data-ben]');if(!l.length)return;l.forEach(x=>{D().v.ben[x.dataset.ben]=x.value.replace(/\s+/g,' ').trim();});D().kaydet();}
function benSay(b){
  const [k,,az_,cok,ilk]=BENSAY.find(x=>x[0]===b.dataset.k),v=D().v.ben,y=+b.dataset.y;let n=v[k];
  if(!n)n=k==='yas'?ilk:Math.max(0,y);else n+=y;if(k==='yas'&&n<az_)n=0;v[k]=Math.min(cok,Math.max(0,n));$('#say_'+k).textContent=v[k]||'–';D().kaydet();
}
function benDurum(b){const v=D().v.ben,k=b.dataset.k;v[k]=!v[k];b.setAttribute('aria-checked',v[k]);D().kaydet();}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.ben)benAl();});

// ---------- Dinleyerek alış: dokunmadan, öğrenilen sözler sırayla çalar ----------
let dn=null;
function dinletBasla(){
  const l=D().dinlenecek(12);if(sessiz()||!l.length){U.git('ev');return;}
  dn={i:0,oyun:true,l};dinlet(true);
}
function dinlet(ilk){
  const k=dn.l[dn.i];U.uyanik(dn.oyun&&!!k);
  if(!k){D().gunYaz('dinle');D().kaydet();ekran('dinletSon',{ust:sadeUst(),icerik:`<h1>Dinleme bitti.</h1><p class="satir">${dn.l.length} söz dinledin.</p><div class="ikili n3">${dn.l.slice(0,6).map(x=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${x}">${resim(x)}<span lang="en-US">${K(x).en}</span></button>`).join('')}</div>`,alt:ana('ev','Tamam','tamam')+dg('radyo','Bir daha','tekrar','ikincil')});soyle(['tr.dinlet_bitti']);return;}
  ekran('dinlet',{ust:dg('geri','Geri','geri','ust-dg')+yol(dn.i+1,dn.l.length)+sagBos,icerik:`<div class="foto">${resim(k)}</div><p class="kurTr">${K(k).tr}</p><div class="buyukSoz" lang="en-US">${K(k).en}</div>${okunusKutu(k)}`,
    alt:ana('dinletDur',dn.oyun?'Durdur':'Devam ettir',dn.oyun?'dur':'oynat')+`<div class="uclu alt2">${dg('dinletGit','Önceki','geri','yan',`data-y="-1" ${dn.i?'':'disabled'}`)}${dg('dinletGit','Sonraki','ok','yan','data-y="1"')}</div>`});
  U.sigdir();S().k=k;if(dn.oyun)soyle([...(ilk?az('tr.dinlet',2,700):[400]),'tr.'+k+'.ad',600,enId(k),1300,enId(k,true),1300,enId(k),1100],{zorla:true,sonra(){dn.i++;dinlet();}});
}

// ---------- Defterim: öğrenilen sözler bölüm bölüm, istenirse kâğıtta ----------
const defterSoz=b=>D().gruplar.filter(g=>g.bolum===b).flatMap(g=>g.kelimeler).filter(w=>D().biliyor(w.id));
const bolumSira=()=>D().bolumler.map((b,i)=>({...b,no:i+1,l:defterSoz(b.id)})).filter(b=>b.l.length);
const basilir=()=>!window.IlkSes||!!window.IlkSes.yazdir;
function defter(){
  const l=bolumSira();
  ekran('defter',{ust:geriUst,icerik:`${afis('Defterim','zaman')}<p class="satir">Öğrendiğin sözler bölüm bölüm burada.</p><div class="kutular">${l.map(b=>`<button type="button" class="kutucuk genisR" data-is="defterAc" data-b="${b.id}"><span class="kutuResim">${resim(b.l[0].id)}</span><b>${b.ad}</b><small>${b.l.length} söz</small></button>`).join('')}</div>`,alt:basilir()?dg('defterBas','Hepsini kâğıda bas','yazici','ikincil'):''});
  soyle(az('tr.defter',2));
}
function defterAc(b){
  const x=bolumSira().find(q=>q.id===b);if(!x){defter();return;}
  ekran('defterSayfa',{ust:geriUst,icerik:`${afis(x.ad,b)}<div class="defterYaprak">${x.l.map(w=>`<button type="button" class="defterSatir" data-is="defterDinle" data-k="${w.id}"><img src="${dosya(w.id+'-1.webp')}" alt="" loading="lazy" draggable="false"><b lang="en-US">${w.en}</b><em>${w.yaklasik}</em><small>${w.tr}</small></button>`).join('')}</div>`,alt:basilir()?dg('defterBas','Bu sayfayı kâğıda bas','yazici','ikincil',`data-b="${b}"`):''});
}
// ---------- Galerim ----------
// Bölümlerin manzarası olan tablolar, bütün hâliyle. Bölümde bir ders bitince o bölümün tablosu açılır; soru sorulmaz.
const tabloAcik=b=>D().gruplar.some(g=>g.bolum===b&&(x=>x&&(x.bitti||x.gorselBitti))(D().v.gruplar[g.id]));
function galeri(){
  const l=IC.galeri.filter(t=>tabloAcik(t.b)),kalan=IC.galeri.length-l.length;
  ekran('galeri',{ust:geriUst,icerik:`${afis('Galerim',l.length?l[l.length-1].b:'ilk')}<p class="satir">${l.length?'Bir tabloya dokun, büyüsün.':'İlk dersini bitir, ilk tablon buraya gelsin.'}</p><div class="galeri">${l.map(t=>`<button type="button" class="tabloDg" data-is="tablo" data-b="${t.b}"><img src="${dosya('tablo-'+t.b+'.webp')}" alt="" loading="lazy" draggable="false"><b>${t.tr}</b></button>`).join('')}${kalan&&l.length?`<p class="tabloDg bosCer"><span>${svg('kilit')}</span><b>Yeni bölüme geçince yeni tablo gelir</b></p>`:''}</div>${l.length?`<p class="not">${IC.galeri.length} tablodan ${l.length} tanesi sende.</p>`:''}`});
  if(l.length)soyle(az('tr.galeri',2));
}
function tablo(b,don){
  const t=IC.galeri.find(x=>x.b===b),B=D().bolumler.find(x=>x.id===b);tablo.don=don;
  ekran('tablo',{ust:geriUst,icerik:`<figure class="buyukTablo"><img src="${dosya('tablo-'+b+'.webp')}" alt="${t.tr}" draggable="false"></figure><h1>${t.tr}</h1><p class="satir">${t.sanatci}, ${t.yil}</p><p class="not">“${B.ad}” bölümünün tablosu. Aslı Chicago Sanat Enstitüsü'nde.</p>`});
}
function kagit(ic){
  let k=$('#kagit');if(!k){k=document.createElement('div');k.id='kagit';document.body.append(k);}k.innerHTML=ic;Ses.sus();
  if(window.IlkSes&&window.IlkSes.yazdir)window.IlkSes.yazdir();else window.print();
}
function defterBas(b){
  kagit(bolumSira().filter(x=>!b||x.id===b).map(x=>`<section><h2>${x.no}. ${x.ad}</h2><table><thead><tr><th>İngilizcesi</th><th>Okunuşu</th><th>Türkçesi</th></tr></thead><tbody>${x.l.map(w=>`<tr><td lang="en-US">${w.en}</td><td>${w.yaklasik}</td><td>${w.tr}</td></tr>`).join('')}</tbody></table></section>`).join('')+'<footer>İlk Söz defterim</footer>');
}

// ---------- Kaydımı taşı ----------
const TASI='ILKSOZ1:',b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);};
const boru=async(u,t)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
async function kodla(m){let u=new TextEncoder().encode(m),z='0';if(window.CompressionStream)try{u=await boru(u,new CompressionStream('gzip'));z='1';}catch{}return TASI+z+b64(u);}
async function coz(m){
  const i=m.indexOf(TASI);if(i<0)return null;const g=m.slice(i+TASI.length).replace(/\s+/g,'').match(/^([01])([A-Za-z0-9+/=]+)/);if(!g)return null;
  try{let u=Uint8Array.from(atob(g[2]),c=>c.charCodeAt(0));if(g[1]==='1')u=await boru(u,new DecompressionStream('gzip'));return new TextDecoder().decode(u);}catch{return null;}
}
let ts='',gelen=null;
function tasi(){
  const n=Object.keys(D().v.kelime).filter(K).length;ts='';gelen=null;
  ekran('tasi',{ust:geriUst,icerik:`${afis('Kaydımı taşı','gezide')}<section class="kutu"><h2>1. Eski telefonda</h2><p>Bu telefonda ${n} söz var. Kaydını kopyala, kendine mesaj olarak gönder.</p>${navigator.share?dg('tasiPaylas','Kaydımı gönder','ileri','ikincil'):''}${dg('tasiKopya','Kaydımı kopyala','dizi','ikincil')}<p id="tasiSonuc" role="status"></p></section>
    <section class="kutu"><h2>2. Yeni telefonda</h2><p>Gelen mesajın tamamını kopyala, buraya yapıştır.</p><label class="buyukAlan"><span>Kayıt yazısı</span><textarea id="tasiAlan" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label>${dg('tasiBak','Kaydı getir','tamam','ikincil')}<div id="tasiBak" role="status"></div></section><p class="satir">Sağlık kartın ve kişisel bilgilerin taşınmaz. Onları yeni telefonda yeniden yazarsın.</p>`});
  kodla(D().disari()).then(x=>{ts=x;});
}
async function kopyala(m){
  try{await navigator.clipboard.writeText(m);return true;}catch{}
  const t=document.createElement('textarea');let ok=false;t.value=m;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();try{ok=document.execCommand('copy');}catch{}t.remove();return ok;
}
// ---------- Deneme özeti: uzaktaki denemeciden bilgi almak için. Ad, sağlık kartı ve kişisel bilgi içermez; kendisi göndermezse cihazda kalır. ----------
const SURUM='4.7.0';
let oz='';
function ozetYaz(){
  const d=D(),v=d.v,W=Object.entries(v.kelime).filter(([k])=>K(k)),top=a=>W.reduce((n,[,w])=>n+(w[a]||0),0),biten=d.gruplar.filter(g=>v.gruplar[g.id]&&v.gruplar[g.id].bitti),a=d.acik();
  const zor=W.filter(([,w])=>w.yardim).sort((x,y)=>y[1].yardim-x[1].yardim).slice(0,8).map(([k,w])=>`${K(k).en} (${w.yardim})`).join(', '),sure=biten.filter(g=>v.gruplar[g.id].dk).slice(0,8).map(g=>`${g.ad} ${v.gruplar[g.id].dk} dk`).join(', ');
  return ['İlk Söz deneme özeti, sürüm '+SURUM,`Çalışılan gün: ${Object.keys(v.gunler).length}`,`Biten ders: ${biten.length} / ${d.gruplar.length}`,`Görülen söz: ${W.length}`,`Kendi bulduğu cevap: ${top('kendi')}`,`Yardımla bulduğu cevap: ${top('yardim')}`,'Yardım istenen sözler: '+(zor||'yok'),'Ders süreleri: '+(sure||'henüz yok'),'Yarım kalan: '+(a?a==='tekrar'?'tekrar':d.G(a).ad:'yok'),`Biten test: ${Object.keys(v.quiz).length}, konuşma: ${Object.keys(v.konusma).length}, hikâye: ${Object.keys(v.hikaye).length}`,`Çalınamayan ses: ${v.sesHata||0}`,`Ses: ${v.sessiz?'kapalı':'açık'}, yazı: ${Math.round(parseFloat(getComputedStyle(document.documentElement).fontSize)*5)}%, ekran: ${innerWidth}x${innerHeight}`,`Nerede: ${window.IlkSes?'Android uygulaması':/iPhone|iPad/.test(navigator.userAgent)?'iPhone, internet sayfası':/Android/.test(navigator.userAgent)?'Android, internet sayfası':'bilgisayar'}`].join('\n');
}
function ozet(){
  oz=ozetYaz();
  ekran('ozet',{ust:geriUst,icerik:`${afis('Deneme özeti','gunum')}<p class="satir">Adın ve sağlık bilgilerin burada yok. Göndermezsen bu telefonda kalır.</p><section class="kutu ozetKutu">${oz.split('\n').slice(1).map(x=>{const i=x.indexOf(': ');return `<p><b>${x.slice(0,i)}</b><span>${x.slice(i+2)}</span></p>`;}).join('')}</section><p id="ozetSonuc" role="status"></p>`,
    alt:(navigator.share?dg('ozetGonder','Özeti gönder','ileri','ikincil'):'')+dg('ozetKopya','Özeti kopyala','dizi','ikincil')});
}
async function ozetKopya(){const s=$('#ozetSonuc'),ok=await kopyala(oz);if(s.isConnected){s.textContent=ok?'Kopyalandı. Şimdi mesaj uygulamanı aç ve yapıştır.':'Kopyalanamadı. Bir daha dokun.';s.scrollIntoView({block:'nearest'});}}
async function ozetGonder(){try{await navigator.share({title:'İlk Söz deneme özeti',text:oz});}catch(e){if(e&&e.name!=='AbortError')ozetKopya();}}
async function tasiKopya(){
  const s=$('#tasiSonuc');if(!ts)ts=await kodla(D().disari());
  const ok=await kopyala(ts);
  if(s.isConnected)s.textContent=ok?'Kopyalandı. Şimdi mesaj uygulamanı aç, yapıştır ve kendine gönder.':'Kopyalanamadı. Bir daha dokun.';
}
async function tasiPaylas(){try{await navigator.share({title:'İlk Söz kaydım',text:ts});}catch(e){if(e&&e.name!=='AbortError')tasiKopya();}}
async function tasiBak(){
  const m=await coz($('#tasiAlan').value),k=$('#tasiBak');if(!k)return;const g=m&&D().gelenOku(m);gelen=g?m:null;
  if(!g){k.innerHTML='<p>Bu yazı bir İlk Söz kaydı değil ya da eksik. Mesajın tamamını kopyalayıp yeniden dene.</p>';return;}
  const n=Object.keys(D().v.kelime).filter(K).length;k.innerHTML=`<p><b>Gelen kayıtta ${g.soz} söz var.</b> ${n?`Bu telefonda ${n} söz var. Gelen kayıt onun yerine geçer.`:''}</p>${ana('tasiAl','Gelen kaydı kullan','tamam')}`;k.scrollIntoView({block:'center'});
}
function tasiAl(){
  if(!gelen||!D().iceri(gelen))return;
  ekran('tasiSon',{ust:'<span class="orta"></span>',icerik:'<h1>Kaydın geldi.</h1><p class="satir">Kaldığın yerden devam edebilirsin.</p>',alt:ana('tasiBitti','Devam et')});
}

// ---------- Bütün çalışmalar ----------
// Söyleyiş çalışması: beş bilinen söz. Önce dinlenir, sonra söylenir; geçmek her zaman serbesttir.
let st=null;
function soyletCalis(){st={l:D().soyletilecek(5),i:0,iyi:[]};soyletSira();}
function soyletSira(){
  const k=st.l[st.i];
  if(!k){D().gunYaz('soylet');D().kaydet();const n=st.iyi.length;ekran('soyletSon',{ust:sadeUst(),icerik:`<h1>Bugün İngilizce konuştun.</h1><p class="satir">${n?`Telefon ${n===st.l.length?'hepsini':n+' sözü'} ilk duyuşta anladı.`:'Söyledikçe dilin alışır.'}</p><div class="ikili n3">${st.l.map(x=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${x}">${resim(x)}${st.iyi.includes(x)?`<i class="rozet">${svg('tamam')}</i>`:''}<span lang="en-US">${K(x).en}</span></button>`).join('')}</div>`,alt:ana('calisma','Tamam','tamam')+dg('soyletCalis','Bir daha','tekrar','ikincil')});soyle(['tr.mik_bitti']);return;}
  U.soyletEkran(k,{ust:dg('geri','Geri','geri','ust-dg')+`<span class="orta">${noktalar(st.i,st.l.length)}</span>`});
}
function soyletBir(){const k=S().k;st={bir:k,l:[k],i:0,iyi:[]};U.soyletEkran(k);}
function soyletIleri(){if(st.bir){lazimSec(st.bir);return;}if(S().sonuc==='dogru'&&S().deneme===1)st.iyi.push(st.l[st.i]);st.i++;soyletSira();}
const SIMGE={sayiCalis:'sayilar',cumleCalis:'cumle',yaziCalis:'yazi'};
function calisma(){
  const d=D(),n=Object.keys(d.v.kelime).length,kon=d.konusmalar.some(c=>d.konusmaHazir(c)),hik=d.hikayeler.some(c=>d.hikayeHazir(c)),cum=d.cumleler().length;
  const kutu=(is,ad,renk,acik=true,not='')=>`<button type="button" class="calKutu r-${renk}" data-is="${is}" ${acik?'':'disabled'}><span class="evIk">${simge(SIMGE[is]||is)}</span><b>${ad}</b>${acik?'':`<small>${not}</small>`}</button>`;
  const kisim=(ad,...k)=>`<section class="calKisim"><h2>${ad}</h2><div class="calKutular">${k.join('')}</div></section>`;
  ekran('calisma',{ust:sadeUst(),icerik:`${afis('Çalışmalar','gunduz')}${kisim('Dinle ve konuş',...(U.mikVar()?[kutu('soyletCalis','Söyle, dinleyeyim','yesil',n>2,'İlk dersten sonra')]:[]),kutu('konusmalar','Konuşmalar','kiremit',kon,'Biraz sonra'),kutu('hikayeler','Hikâyeler','mavi',hik,'Biraz sonra'),kutu('sesler','Ses köşesi','mor',!sessiz(),'Ses kapalı'),kutu('sayiCalis','Sayıları duy','turkuaz',!sessiz()&&bilinenSayi().length>2,sessiz()?'Ses kapalı':'Biraz sonra'))}${kisim('Oku ve kur',kutu('cumleCalis','Cümle kur','yesil',cum>2,'Biraz sonra'),kutu('sirlar','Küçük sırlar','altin'),kutu('harfler','Harfler','turkuaz'),kutu('yaziCalis','Yazıları tanı','gul',n>4,'Beş kelime sonra'))}${kisim('Bana özel',kutu('ben','Kendimi tanıtıyorum','mavi'),kutu('defter','Defterim','kiremit',n>0,'İlk dersten sonra'),kutu('sozluk','Sözlük','gri'),kutu('basardim','Başardıklarım','altin'),kutu('galeri','Galerim','mor'))}`});
  soyle(az('tr.calisma2',2));
}
const geri={galeri:calisma,tablo(){if(tablo.don==='kapanis')U.kapanis(true);else if(tablo.don==='bolumSon')U.isler.bolumSon({dataset:{b:S().b}});else galeri();},soylet(){if(st.bir)lazimSec(st.bir);else if(st.i){st.i--;soyletSira();}else calisma();},soyletSon:calisma,cumleKur(){if(kr&&kr.cumle){if(cl.i){cl.i--;cumle();}else calisma();return;}if(!koseGeri())U.cik();},kose(){if(!koseGeri())U.cik();},ayni(){if(!koseGeri())U.cik();},koseSon(){U.isler.koseTamam();},koseListe:calisma,cumleSon:calisma,harfler:calisma,harfAd:harfler,hikayeler:calisma,hikaye(){if(hk.i){hk.i--;hikaye();}else U.cik();},hikayeSon(){U.isler.hikTamam();},
  lazimKonu:lazim,sayi(){if(sy.i){sy.i--;sayi();}else calisma();},sayiSon:calisma,sevdigim:lazim,saglikKart:lazim,kartYaz(){kartAl();if(kartYaz.don==='belge')basardim();else lazim();},lazimBir(){if(lazimSec.nereden==='sozluk')sozluk();else if(lazimKonu.son==='sevdigim')sevdigim();else if(lazimKonu.son)lazimKonu(lazimKonu.son);else lazim();},sozluk:calisma,belgeSayfa:basardim,benKart:calisma,benYaz(){benAl();if(D().v.ben.tamam)ben();else calisma();},dinlet(){if(dn.i){dn.i--;dinlet();}else U.git('ev');},dinletSon(){U.git('ev');},ozet(){U.git('ayar');},defter:calisma,defterSayfa:defter,tasi(){U.git('ayar');}};
const isler={galeri,tablo(b){const x=U.sayfa;tablo(b.dataset.b,x);S().b=b.dataset.b;},soyletCalis,soyletBir,parcaSec,kurDinle(){soyle([enId(kr.k)],{zorla:true});},kurYardim(){kurYardim();},kurIleri(){kr.son();},
  koseBasla(b){koseBasla(b.dataset.g);},koseIleri,koseTekrar(){soyle(S().liste,{zorla:true,sonra:()=>$$('[data-bekle]').forEach(b=>{b.disabled=false;})});},koseSoz(b){soyle([enId(b.dataset.k)],{zorla:true});},ayniSec,ayniIleri,
  sirlar(){koseListe('sir');},sesler(){koseListe('ses');},cumleCalis,sayiCalis,sayiSec,sayiDinle(){soyle(S().liste,{zorla:true});},sayiIleri(){sy.i++;sayi();},harfler,harf,harfAd,harfOku,hikayeler,hikayeAc(b){hikayeAc(b.dataset.g);},hikIleri(){hk.i++;hikaye();},hikDinle(){soyle(S().liste,{zorla:true});},
  ben,benYaz,benDinle,benHepsi,benSay,benDurum,benKaydet(){benAl();D().v.ben.tamam=true;D().kaydet();ben();},dinletBasla,dinletDur(){dn.oyun=!dn.oyun;Ses.sus();dinlet();},dinletGit(b){dn.i=Math.max(0,dn.i+ +b.dataset.y);dinlet();},tasi,tasiKopya,tasiPaylas,tasiBak,tasiAl,tasiBitti(){location.reload();},ozet,ozetKopya,ozetGonder,defter,defterAc(b){defterAc(b.dataset.b);},defterDinle(b){$$('.defterSatir').forEach(x=>x.classList.toggle('secili',x===b));soyle([enId(b.dataset.k),700,enId(b.dataset.k)],{zorla:true});},defterBas(b){defterBas(b.dataset.b);},belgeBas(){kagit($('.belge').outerHTML);},lazim,lazimKonu(b){lazimKonu(b.dataset.g);},sevdigim,lazimSec(b){lazimSec(b.dataset.k,U.sayfa==='sozluk'?'sozluk':'lazim');},yildizla,sozluk,kart,kartYaz(){kartYaz.don=U.sayfa==='belgeSayfa'?'belge':'';kartYaz();},kartDurum,kartKaydet(){if(kartYaz.don==='belge'){kartAl();basardim();}else kartKaydet();},basardim,belge(b){belge(b.dataset.g);},calisma};
return {isler,geri,soyletIleri,koseBasla,haftaSerit,yeniBelge,kisimBitti,belge,sirResim:q=>`<span class="sirYuz ${q.tur}">${resim(q.resim)}<i class="sirRozet">${svg(q.tur==='ses'?'kulak':'ampul')}</i></span>`,get kose(){return ks;},get hik(){return hk.c;},dinletKesildi(){if(dn&&dn.oyun&&dn.l[dn.i]){dn.oyun=false;dinlet();}}};
};
