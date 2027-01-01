'use strict';
(function(){
const $=(s,k=document)=>k.querySelector(s), $$=(s,k=document)=>[...k.querySelectorAll(s)];
const IC=window.ICERIK;
const gercekDepo={oku:k=>localStorage.getItem(k),yaz:(k,x)=>localStorage.setItem(k,x)};
let D=Ders.kur(IC,gercekDepo);
const gercekD=D;
let deneme=null;                       // Deneme odası: ayrı bellek, ayrı saat. Gerçek kayda dokunmaz.

// ---------- Parçalar ----------
const ikon={
 ses:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>',
 yavas:'<path d="M3 16a7.500 7.500 0 0 1 15 0zM18 15.500l1.500-3.500a1.900 1.900 0 1 1 2.500 1.500L20.500 16H18M6 16l-1 3h2.500l1-3M13 16l1 3h2.500l-.5-3M10.500 8.500 8 12l2.500 4L13 12z"/>',
 ileri:'<path d="M4 12h15m-6-6 6 6-6 6"/>',geri:'<path d="m15 5-7 7 7 7"/>',tamam:'<path d="m4 12 5 5L20 6"/>',
 tekrar:'<path d="M4 10a8.200 8.200 0 1 1 1 7M4 4v6h6"/>',ipucu:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM10 21h4"/>',
 resim:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.300"/><path d="m4 18 5-5 3 3 4-5 5 5"/>',
 ev:'<path d="M3 10l9-7 9 7v10H3zM10 20v-7h4v7"/>',oynat:'<path d="M7 4v16l13-8z" fill="currentColor"/>',
 mola:'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 3v2M12 3v2M4 22h14"/>',
 album:'<rect x="3" y="3" width="7.500" height="7.500" rx="2"/><rect x="13.500" y="3" width="7.500" height="7.500" rx="2"/><rect x="3" y="13.500" width="7.500" height="7.500" rx="2"/><rect x="13.500" y="13.500" width="7.500" height="7.500" rx="2"/>',
 ayar:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>',
 radyo:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.500" height="7" rx="2"/><rect x="16.500" y="13" width="4.500" height="7" rx="2"/>',yazi:'<path d="M4 19 9 5l5 14M6 14h6M17 11v8M21 15a3 3 0 1 1-4-2.800 3 3 0 0 1 4 2.800z"/>',
 yardim:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.400c-.8.400-1.200.900-1.200 1.800M12 17h.01"/>',
 mikrofon:'<rect x="8.500" y="2.500" width="7" height="12" rx="3.500"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500v3M8.500 21.500h7"/>',
 yildiz:'<path d="M12 2.800l2.800 5.900 6.500.900-4.800 4.500 1.200 6.500L12 17.400l-5.700 3.200 1.200-6.500L2.700 9.600l6.500-.900z" fill="currentColor"/>',kilit:'<rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',konum:'<path d="M12 21s7-6.500 7-11.500a7 7 0 1 0-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.400"/>',
 sessiz:'<path d="M3 9h4l5-4v14l-5-4H3zM17 9l5 6M22 9l-5 6"/>',konus:'<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>',
 defter:'<path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM6 3v18M10 8h5M10 12h5M3.500 7H6M3.500 12H6M3.500 17H6"/>',yazici:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',kisi:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.5-4.500 3.500-7 8-7s7.500 2.500 8 7"/>',arti:'<path d="M12 5v14M5 12h14"/>',dur:'<path d="M9 5v14M15 5v14"/>',eksi:'<path d="M5 12h14"/>',sayi:'<path d="M4 8l3-2v12M11 9a3 3 0 0 1 6 0c0 3-6 5-6 9h6M20 7v0"/>',ampul:'<path d="M9 18h6M10 21h4M8.500 15c-1.700-1.300-2.500-3-2.500-5a6 6 0 1 1 12 0c0 2-.8 3.700-2.500 5z"/><path d="M12 15v-4"/>',kulak:'<path d="M7 9a5.500 5.500 0 1 1 11 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.500"/><path d="M10 9.500a2.500 2.500 0 1 1 4 2c-.8.6-1.500 1-1.500 2"/>',kitap:'<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',dizi:'<rect x="2.500" y="8" width="5.500" height="8" rx="1.500"/><rect x="9.300" y="8" width="5.500" height="8" rx="1.500"/><rect x="16" y="8" width="5.500" height="8" rx="1.500"/>',harf:'<path d="M3 18 7.500 6 12 18M4.500 14h6M15 6v12M15 6h3a3 3 0 0 1 0 6h-3 3.500a3 3 0 0 1 0 6H15"/>',ara:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',kupa:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 14v4M8 21h8M9.500 18h5"/>',kalp:'<path d="M12 20S3.500 15 3.500 8.800A4.600 4.600 0 0 1 12 6.500a4.600 4.600 0 0 1 8.500 2.300C20.500 15 12 20 12 20z"/>',ok:'<path d="m9 5 7 7-7 7"/>',
 el:'<path d="M9 11V4.500a1.700 1.700 0 0 1 3.400 0V10l5 1.200c1.700.4 2.600 1.700 2.300 3.400l-.8 4c-.3 1.500-1.300 2.400-2.900 2.400h-4c-1.200 0-2-.4-2.700-1.400L5.500 14.500c-.9-1.400.9-2.900 2.200-1.700L9 14z" fill="#fff"/>'
};
const svg=(n,c='')=>`<svg class="ik ${c}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${ikon[n]}</svg>`;
const logo=`<span class="logo"><svg aria-hidden="true" viewBox="0 0 52 52" fill="none"><path d="M4 30Q4 7 26 6Q50 6 48 29Q46 47 24 45L12 50L13 42Q4 38 4 30" fill="#0b5a47"/><path d="M12 31h28M16 36h17" stroke="#fff5cf" stroke-width="2.800" stroke-linecap="round"/><path d="M16 28a10 10 0 0 1 20 0z" fill="#f0be55"/><path d="M26 12v3m-11 2 2 2m20-2-2 2M11 25h2m26 0h2" stroke="#f0be55" stroke-width="2.800" stroke-linecap="round"/></svg>İlk Söz</span>`;
const dosya=n=>window.PAKET?window.PAKET.medya[n]:'medya/'+n;
const kacis=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dg=(is,yazi,ik,sinif='',ek='')=>`<button type="button" class="${sinif}" data-is="${is}" ${ek}>${ik?svg(ik):''}<span>${yazi}</span></button>`;
const ana=(is,yazi,ik='ileri',ek='')=>dg(is,yazi,ik,'ana'+(ik==='ileri'?' ters':''),ek);
const K=k=>D.kelimeler[k];
const resim=(k,n=1)=>`<img src="${dosya(k+'-'+n+'.webp')}" alt="" decoding="sync" draggable="false">`;
const kes=k=>`<img src="${dosya(k+'-kes.webp')}" alt="" draggable="false">`;
const enId=(k,yavas)=>`en.${k}.${yavas?'yavas':'normal'}`;
const sessiz=()=>D.v.sessiz;
const grup=k=>D.grubu[k], soz=k=>grup(k)&&grup(k).tur==='soz', yazili=k=>!!(grup(k)&&grup(k).yazili);
// Yönerge öğrenilene kadar n kez söylenir, sonra susar. Sayaç yalnızca cümle sonuna kadar duyulunca artar.
const az=(id,n,ara=400)=>D.v.ayar.cok||(D.v.duyulan[id]||0)<n?[id,ara]:[];
const heceler=m=>m.split(' ').map(x=>{const p=x.match(/[^aeıioöuü]*[aeıioöuü]+/gi);if(!p)return x;const son=x.slice(p.join('').length);
  for(let i=1;i<p.length;i++){const c=p[i].match(/^[^aeıioöuü]*/i)[0].length;if(c>1){p[i-1]+=p[i].slice(0,c-1);p[i]=p[i].slice(c-1);}}
  p[p.length-1]+=son;return p.join('-');}).join(' ');
const okunusKutu=(k,acik=true)=>`<button type="button" class="okunus" data-is="okunusDinle" ${acik?'':'hidden'} aria-label="Okunuşu: ${K(k).yaklasik}. Yavaş dinlemek için dokun."><small>Okunuşu</small><b>${heceler(K(k).yaklasik).split(' ').map(x=>`<span>${x}</span>`).join(' ')}</b></button>`;
const uyanik=a=>{try{window.IlkSes&&window.IlkSes.uyanik&&window.IlkSes.uyanik(a);}catch{}if(a&&navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{uyanik.k=k;}).catch(()=>{});else if(!a&&uyanik.k){uyanik.k.release().catch(()=>{});uyanik.k=null;}};

// ---------- Ekran çatısı ----------
let sayfa='',S={},sayac=[],sonListe=null;
const MANZARALI=new Set(['karsila','tanit','goster','geriBak','soru','soyle','soylet','soyletSon','mikDene','mola2','zormola','kapanis','quizSon','tekrarSon','yazi','kose','koseSon','hikaye','hikayeSon','konusmaSon','cumleKur','ayni',
  'quizSayfasi','bolumAc','dersSayfasi','konSayfasi','konusma','bolumSon','ara','radyo','dinlet','dinletSon','lazimBir','sayi','sayiSon','cumleSon','yaziSon','deneme']);
function zamanla(ms,f){const n=S;sayac.push(setTimeout(()=>{if(S===n)f();},ms));}
function sayaciSil(){sayac.forEach(clearTimeout);sayac=[];}
function ekran(ad,{ust='',icerik,alt='',sinif='',tablo}){          // tablo: başka bir bölümün manzarası istenirse
  yardimKapat();Ses.sus();Mikrofon.dur();mikDinlen(ad);sayaciSil();if(['radyo','dinlet'].includes(sayfa)&&ad!==sayfa)uyanik(false);sayfa=ad;S={ad,dinledi:new Set(),uyari:0};
  document.body.dataset.sayfa=ad;
  $('#ust').innerHTML=ust;$('#ana').className=sinif||ad;$('#ana').innerHTML=icerik;hazirKoy();$('#alt').innerHTML=alt;
  $('#duyuru').textContent='';
  // Ders ekranlarının tepesinde bölümün tablosu durur; aşağı doğru zemine karışır.
  const tb=(MANZARALI.has(ad)||ad==='ev'&&tablo)&&(tablo||D.G(D.v.grup)?.bolum);document.body.classList.toggle('tablolu',!!tb);document.body.style.setProperty('--tablo',tb?`url("${dosya('manzara-'+tb+'.webp')}")`:'none');
  $$('.buyukSes .ik').forEach(x=>x.insertAdjacentHTML('afterend',`<i class="dalga" aria-hidden="true">${'<i></i>'.repeat(5)}</i>`));   // İngilizce çalarken hoparlörün yerinde oynar.
  const kay=$('#ana');kay.scrollTop=0;window.scrollTo(0,0);kay.focus({preventScroll:true});
  serit();albumSigdir();
}
// Küçük resimlerin altındaki uzun kelime (Süpermarket) ortadan bölünmez: yazı biraz küçülür, yetmezse iki sütuna geçilir.
function albumSigdir(){
  for(const l of $$('.ikili')){
    const y=[...l.querySelectorAll('.albumKart>b,.albumKart>span')];l.classList.remove('genis');y.forEach(e=>e.style.fontSize='');if(!y.length)continue;
    const oran=()=>{l.classList.add('olc');const o=Math.min(1,...y.map(e=>{const k=e.parentNode,c=getComputedStyle(k);return (k.clientWidth-1-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))/e.getBoundingClientRect().width;}));l.classList.remove('olc');return o;};
    let o=oran();if(o<1&&Math.min(...y.map(e=>parseFloat(getComputedStyle(e).fontSize)))*o<13.6){l.classList.add('genis');o=oran();}
    for(let i=0;o<1&&i<4;i++,o=oran())y.forEach(e=>e.style.fontSize=Math.floor(parseFloat(getComputedStyle(e).fontSize)*Math.min(o,.995)*10)/10+'px'); // yazı küçülünce harf aralığı değişir: sığana dek yeniden ölç
  }
}
// Dokunulan düğme kapanınca ekran okuyucu sayfanın başına dönmesin: sıradaki yeşil düğmeye geçer.
function altYaz(h){$('#alt').innerHTML=h;$('#alt .ana')?.focus({preventScroll:true});mikSigdir();}
const dersUst=(orta='')=>dg('geri','Geri','geri','ust-dg')+`<span class="orta">${orta}</span>`+dg('ara','Ara ver','mola','ust-dg');
const sadeUst=()=>dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>';
function serit(){
  const s=$('#serit');s.hidden=!deneme;
  if(deneme)s.innerHTML=`<span>Deneme · ${deneme.gun} gün ileri · Gerçek kayıt değişmez</span>${dg('denemeOdasi','Deneme odası','','kucuk')}`;
}

// ---------- Ses ----------
function etkin(id,acik){
  $$('.vurgu').forEach(x=>x.classList.remove('vurgu'));
  if(!acik)return;
  $$(Ses.dil(id)==='en'?'[data-dil=en]':'[data-dil=tr]').forEach(x=>x.classList.add('vurgu'));
}
let sesBasladi=null;
Ses.dinle((olay,id)=>{
  if(olay==='basla'){etkin(id,true);if(sesBasladi)sesBasladi(id);if(id.startsWith('en.')&&sayfa!=='soyle'){const y=$('.ingilizce');if(y)y.classList.add('acik');}}
  if(olay==='bitti'){etkin(id,false);S.dinledi&&S.dinledi.add(id);if(id.startsWith('tr.')&&id.split('.').length===2&&(D.v.duyulan[id]||0)<9){D.v.duyulan[id]=(D.v.duyulan[id]||0)+1;D.kaydet();}if(/^en\d?\./.test(id))ingilizceBitti(id.split('.')[1]);}
  if(olay==='sus'||olay==='hata')etkin('',false);
  if(olay==='basla')$$('.kaldigi').forEach(x=>x.classList.remove('kaldigi'));
  if(olay==='kesildi')kesinti();
  if(olay==='hata'){D.v.sesHata=(D.v.sesHata||0)+1;D.kaydet();}
});
// Ses yarıda kesildi (telefon çaldı, ekran kapandı). Kendiliğinden çalmaya başlamaz; nereye dokunulacağı ışıklanır.
const DINLET=['soruDinle','sesTekrar','koseTekrar','konDinle','hikDinle','sayiDinle','enDinle','soruYavas'].map(x=>`[data-is=${x}]`).join();
function kesinti(){
  if(sayfa==='dinlet'){A.dinletKesildi();return;}
  if(sayfa==='radyo'){uyanik(false);$('#alt').innerHTML=ana('bolumDinle','Devam ettir','oynat',`data-b="${radyo.b}" data-i="${S.sira||0}"`)+dg('radyoDur','Bitir','tamam','ikincil');return;}
  const x=$(DINLET);if(x&&!x.disabled)x.classList.add('kaldigi');
}
function ingilizceBitti(k){
  if(S.bekleyen){$$('[data-bekle]').forEach(b=>{b.disabled=false;});}
  if(sayfa==='soru'&&S.k===k){S.hazir=true;$('#ana').classList.add('hazir');}
}
// zorla: öğrenci kendisi dokundu. Otomatik seslendirme kapalıysa yalnızca o zaman çalar.
async function soyle(liste,{zorla=false,sonra}={}){
  if(sessiz()&&sayfa!=='ayar'){if(sonra)sonra({ok:true,sessiz:true});return;}
  if(S.dinliyor)return;                 // Mikrofon açıkken öğretmen konuşmaz: kendi sesini öğrencinin sanmasın.
  sonListe=liste;
  if(!zorla&&!D.v.ayar.oto){$$('[data-bekle]').forEach(b=>{b.disabled=false;});return;}
  const n=S,r=await Ses.cal(liste);
  if(S!==n||r.kesildi)return;
  if(!r.ok){sesSorunu();return;}
  if(sonra)sonra(r);
}
function sesSorunu(){
  $$('[data-bekle]').forEach(b=>{b.disabled=false;});
  if($('#sorun'))return;
  const d=document.createElement('div');d.id='sorun';d.setAttribute('role','alert');
  const ag=window.CANLI&&navigator.onLine===false;
  d.innerHTML=`<b>${ag?'İnternet yok.':'Ses çalınamadı.'}</b><p>${ag?'Bu ses daha telefonuna inmemiş. İnternet gelince bir daha dokun.':'Bir daha deneyelim.'}</p>${ana('sorunTekrar','Tekrar dinle','ses')}${dg('sorunResim','Resimlerle devam et','resim','ikincil')}`;
  $('#kabuk').append(d);$('.ana',d).focus();
}
function sorunuKapat(){const d=$('#sorun');if(d)d.remove();}

// ---------- Ana ekran ----------
const kapakResim=g=>`<span class="kapakUc">${g.kelimeler.map(w=>resim(w.id)).join('')}</span>`;
const bolumGrup=b=>D.gruplar.filter(g=>g.bolum===b), bolumKon=b=>D.konusmalar.filter(c=>!c.gun&&D.G(c.sonra).bolum===b), bolumNo=b=>D.bolumler.findIndex(x=>x.id===b)+1;
const dersTamam=g=>{const x=D.v.gruplar[g.id];return !!(x&&(x.bitti||x.gorselBitti));};
const bolumTamam=b=>bolumGrup(b).every(dersTamam)&&bolumKon(b).every(c=>D.v.konusma[c.id]);
// Bölümün adımları: küçük resimler. Biten işaretlenir, sıradaki parlar.
const adimlar=(b,simdi)=>`<div class="adimlar" role="img" aria-label="${bolumNo(b)}. bölümde ${bolumGrup(b).length} dersten ${bolumGrup(b).filter(dersTamam).length} tanesi tamam">${bolumGrup(b).map(g=>`<span class="adim${dersTamam(g)?' tamam':''}${g.id===simdi?' simdi':''}">${resim(g.kelimeler[0].id)}${dersTamam(g)?`<i class="rozet">${svg('tamam')}</i>`:''}</span>`).join('')}${bolumKon(b).map(c=>`<span class="adim${v_kon(c)?' tamam':''}${c.id===simdi?' simdi':''}">${kisi(c)}${v_kon(c)?`<i class="rozet">${svg('tamam')}</i>`:''}</span>`).join('')}</div>`;
const v_kon=c=>!!D.v.konusma[c.id];
function ev(){
  if(D.v.aktif)D.birak();
  const v=D.v,acik=D.acik(),gelen=D.zamaniGelen(),sirada=D.siradakiGrup(),kose=D.siradakiKose(),kon=kose?null:D.siradakiKonusma(),hik=kose||kon?null:D.siradakiHikaye(),quiz=kose||kon||hik?null:D.siradakiQuiz(),gun=kose||kon||hik||quiz?null:D.siradakiGun();
  const tekrarOnce=gelen.length>0&&(D.tekrarSirasi()||!(kose||kon||hik||quiz||gun||sirada));let is,yazi,ik='oynat',g,ust='',ikinci='';
  if(acik&&acik!=='tekrar'){is='devam';yazi='Devam et';g=D.G(acik);ust='Kaldığın yer';if(gelen.length&&!D.uzunAra())ikinci=dg('tekrarla','Tekrar et','tekrar','ikincil');
    if(D.uzunAra()&&gelen.length){is='tekrarla';yazi='Tekrar et';ik='tekrar';g=D.grubu[gelen[0]];ust='Tanıdık bir kelime';ikinci=dg('devam','Derse devam et','oynat','ikincil');}}
  else if(acik==='tekrar'){is='devamTekrar';yazi='Devam et';g=D.G(v.oturumlar.tekrar.grup);ust='Tekrar';}
  else if(tekrarOnce){is='tekrarla';yazi='Tekrar et';ik='tekrar';g=D.grubu[gelen[0]];ust='Tekrar zamanı';}
  else if(kose){is='koseBasla';yazi='Bakalım';g=D.G(kose.sonra);ust=kose.tur==='ses'?'Ses köşesi':'Küçük bir sır';if(sirada)ikinci=dg('basla','Yeni derse geç','oynat','ikincil',`data-g="${sirada.id}"`);}
  else if(kon){is='konusma';yazi='Konuşmaya başla';g=D.G(kon.sonra);ust='Kısa konuşma';}
  else if(hik){is='hikayeAc';yazi='Dinle';g=D.G(hik.sonra);ust='Kısa hikâye';if(sirada)ikinci=dg('basla','Yeni derse geç','oynat','ikincil',`data-g="${sirada.id}"`);}
  else if(quiz){is='quizAc';yazi='Teste başla';ik='yildiz';g=bolumGrup(quiz.bolum)[0];ust='Test zamanı';if(sirada)ikinci=dg('basla','Yeni derse geç','oynat','ikincil',`data-g="${sirada.id}"`);}
  else if(gun){is='konAc';yazi=D.v.gunYer[gun.id]?'Devam et':'Bakalım';g=D.G(gun.sonra);ust='Hayattan bir gün';if(sirada)ikinci=dg('basla','Yeni derse geç','oynat','ikincil',`data-g="${sirada.id}"`);}
  else if(sirada){is='basla';yazi='Başla';g=sirada;ust='';}
  else{is='basla';yazi='Yeniden dinle';ik='tekrar';g=D.G(v.grup);ust='Hepsini tamamladın';}
  if(gelen.length&&!ikinci&&!acik&&!tekrarOnce)ikinci=dg('tekrarla','Tekrar et','tekrar','ikincil');
  const ilk=!Object.keys(v.kelime).length&&!v.dokundu;
  const bitti=v.gruplar[v.grup]&&v.gruplar[v.grup].bitti&&!gelen.length&&!acik;
  const kk=is==='konusma'?kon:null,uu=is==='konAc'?gun:null,qq=is==='quizAc'?quiz:null,ss=is==='koseBasla'?kose:null,hh=is==='hikayeAc'?hik:null,B=D.bolumler.find(b=>b.id===g.bolum);
  const tamam=bitti&&sirada&&!kon&&!quiz&&!uu&&!ss&&!hh,ad=uu?uu.ad:ss?ss.ad:hh?hh.ad:kk?kk.ad:qq?'Neler hatırlıyorsun?':g.ad;if(tamam)yazi='Yeni ders';
  ekran('ev',{ust:logo+`<span class="ustIki">${dg('yardimEv','Yardım','yardim','ust-dg sade')}${dg('ayar','Ayarlar','ayar','ust-dg sade')}</span>`,
    icerik:`${ilk?'<p class="hosgeldin">Hoş geldin</p>':selamla()}<article class="kapak"><button type="button" class="sahneDg" data-is="evResim" aria-label="${ad}. ${yazi}.">${kk?`<span class="konKapak">${kisiYer(kk,B.id)}</span>`:uu?gunResim(uu):qq?quizResim(qq):ss?`<span class="konKapak">${A.sirResim(ss)}</span>`:hh?`<span class="konKapak hikKapak">${resim(hh.resim)}</span>`:kapakResim(g)}</button>
      <div class="kapakYazi">${tamam?`<span class="etiket tamamEt">${svg('tamam')}Bugünlük tamam</span>`:`<span class="etiket">${ust||bolumNo(B.id)+'. bölüm · '+B.ad}</span>`}<h1>${ad}</h1>${ilk?'':adimlar(B.id,(kk||qq||uu||g).id)}${ana(is,yazi,ik,`data-g="${(ss||kk||uu||hh||qq||g).id}"`)}${ikinci}</div></article>${ilk?'':`<button type="button" class="haftaDg" data-is="basardim" aria-label="Başardıklarım">${A.haftaSerit()}${svg('kupa')}</button>`+evKutulari()}${v.sessiz&&ilk?'<p class="not">Resimlerle çalışıyorsun. Ses kapalı.</p>':''}${D.kayitli?'':'<p class="not">Bu cihazda ilerleme kaydedilemiyor.</p>'}`,
    alt:eklenebilir()&&(ilk?elma:!elma&&bitti)?dg('telefonaEkle','Telefonuma ekle','resim','ikincil'):'',sinif:'ev'+(ilk?' ilk':'')+(ikinci?' iki':''),tablo:ilk?'ilk':''});
  setTimeout(()=>Indir.hazirla(B.id),2500);
}
const afis=(ad,r)=>`<header class="afis"><img src="${dosya((['sabah','gunduz','aksam'].includes(r)?'selam-':'manzara-')+r+'.webp')}" alt="" draggable="false"><h1>${ad}</h1></header>`; // panoramalı sayfa başlığı
const simge=n=>`<img src="${dosya('simge-'+n+'.webp')}" alt="" draggable="false">`;
function selamla(){                      // Günün saatine göre selam; yalnızca yüksek ekranda görünür.
  const t=new Date(D.saat()),s=t.getHours(),[y,r]=s>=5&&s<11?['Günaydın','sabah']:s>=11&&s<18?['İyi günler','gunduz']:['İyi akşamlar','aksam'];
  return `<div class="selamla"><p><small>${t.toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})}</small><b>${y}</b></p><img src="${dosya('selam-'+r+'.webp')}" alt="" draggable="false"></div>`;
}
// Dört kutunun yeri hiç değişmez; henüz açılmayan kutu yerinde durur ve ne zaman açılacağını söyler.
function evKutulari(){
  const n=Object.keys(D.v.kelime).length;
  const kutu=(is,ad,renk,acik=true,not='')=>`<button type="button" class="evKutu r-${renk}" data-is="${is}" ${acik?'':'disabled'}><span class="evIk">${simge(is)}</span><span class="evAd"><b>${ad}</b>${acik?'':`<small>${not}</small>`}</span></button>`;
  return `<nav class="evKutular" aria-label="Diğer çalışmalar">${kutu('lazim','Lazım olunca','kiremit')}${kutu('radyo','Yalnızca dinle','mavi',n>2&&!sessiz(),sessiz()?'Ses kapalı':'Üç kelime sonra')}${kutu('bolumler','Bölümler','yesil')}${kutu('calisma','Çalışmalar','altin')}</nav>`;
}
// Yardım: öğretmen ana ekranı sırayla gezdirir. Anlatılan yer ışıklanır, cümle ekranda da yazar.
function yardimEv(){
  yardimKapat();
  const l=[['ev_basla','.kapakYazi .ana'],['ev_lazim','[data-is=lazim]'],['ev_dinle','[data-is=radyo]'],['ev_bolumler','[data-is=bolumler]'],['ev_calisma','[data-is=calisma]'],['ev_hafta','.haftaDg']].filter(([,x])=>$(x)&&!$(x).disabled&&$(x).offsetParent);
  const kutu=document.createElement('div');kutu.id='anlat';kutu.innerHTML=`<p role="status"></p>${dg('yardimKapat','Kapat','tamam','ikincil')}`;$('#kabuk').append(kutu);
  const adim=i=>{
    if(!kutu.isConnected)return;$$('.anlatilan').forEach(x=>x.classList.remove('anlatilan'));
    if(i>=l.length){yardimKapat();return;}
    const x=$(l[i][1]);x.classList.add('anlatilan');x.scrollIntoView({block:'center'});$('p',kutu).textContent=IC.cumleler[l[i][0]];
    const r=x.getBoundingClientRect();kutu.classList.toggle('altta',r.top+r.height/2<innerHeight/2);
    soyle(['tr.'+l[i][0]],{zorla:true,sonra:s=>zamanla(s.sessiz?5000:700,()=>adim(i+1))});
  };
  adim(0);
}
function yardimKapat(){const k=$('#anlat');if(!k)return;k.remove();$$('.anlatilan').forEach(x=>x.classList.remove('anlatilan'));sayaciSil();Ses.sus();$('#ana').scrollTop=0;}

// ---------- İlk dokunuş ----------
function dokun(){
  ekran('dokun',{ust:sadeUst(),icerik:`<button type="button" class="nesne ilkResim parla" data-is="dokundu" aria-label="Işıklı resim. Dokun.">${resim(D.gruplar[0].kelimeler[0].id)}${svg('el','el')}</button>`,alt:''});
  const d=()=>soyle(['tr.dokun_sade']);
  soyle(['tr.merhaba'],{sonra:()=>{zamanla(8000,()=>{soyle(['tr.dokun_sade'],{sonra:()=>zamanla(25000,d)});});}});
  if(sessiz())$('#ana').insertAdjacentHTML('beforeend','<p class="satir">Işıklı resme dokun.</p>');
}
function dokundu(){
  D.v.dokundu=true;D.kaydet();
  const b=$('.nesne');b.classList.remove('parla');b.classList.add('ziplat');b.disabled=true;
  altYaz(ana('ilkDers','Devam et'));soyle(['tr.dokundun'],{sonra:devamBekle});
}

// ---------- Geri ----------
// Geri her yerde bir önceki adıma döner. Derste bakılan kelimeler sırayla geri açılır; ilk adımda öğrencinin geldiği yere çıkılır.
let gelis=['ev',''],gecmis=[];
const KOKLER=['ev','bolum','dersSayfasi','konSayfasi','quizSayfasi','konusmalar','koseListe','hikayeler','deneme'],YOLDAN=['bolum','dersSayfasi','konSayfasi','quizSayfasi'];
function gelisYaz(b){if(!KOKLER.includes(sayfa))return;gelis=[sayfa,sayfa==='bolum'?b.dataset.a||'':YOLDAN.includes(sayfa)?bolum.yer:''];gecmis=[];}
function cik(){
  const [p,x]=gelis;if(D.v.aktif)D.birak();
  if(p==='bolum'){bolum.yer=x;bolum(null,true);}else if(p==='koseListe')isler[A.kose&&A.kose.q.tur==='ses'?'sesler':'sirlar']();
  else if(p==='konusmalar')konusmalar();else if(p==='hikayeler')isler.hikayeler();else if(p==='deneme'&&deneme)denemeOdasi();
  else if(YOLDAN.includes(p)&&x)({d:dersSayfasi,k:konSayfasi,q:quizSayfasi})[x[0]](x.slice(2));
  else ev();
}
function adimKelime(s){return s.goster||(s.soyle&&s.soyle.k)||(s.soru&&s.soru.k)||(s.asama.startsWith('tanit')?D.G(s.grup).kelimeler[+s.asama[5]].id:null);}
function dersGeri(){const i=sayfa==='geriBak'?S.i-1:gecmis.length-1;if(i<0)cik();else geriBak(i);}
function geriBak(i){                     // Önceki kelimeye yeniden bakma. Kayıt değişmez; sorulan kelimeye bakmak yardım almak sayılır.
  const k=gecmis[i],s=D.o(),q=s&&s.soru;if(q&&!q.yanit&&q.k===k)D.yardim();
  ekran('geriBak',{ust:dersUst(),icerik:kart(k,{okunus:sessiz()})+dinleSatiri(),alt:ana('ileriBak','Devam et')});
  S.k=k;S.i=i;$('.ingilizce').classList.add('acik');soyle([enId(k)]);
}
// Cevaptan sonra uygulama kendiliğinden ilerlemez. Uzun süre dokunulmazsa düğme ışıklanır ve bir kez hatırlatılır.
function devamBekle(){zamanla(8000,()=>parlat('.ana'));zamanla(25000,()=>{parlat('.ana');soyle(['tr.hazirsan']);});}

// ---------- Ders yönlendirme ----------
// Dersin resimleri önceden açılır; soru ekranında kutular boş görünmesin.
// Safari her yeni kutuda dosyayı yeniden sorar; bu yüzden açılmış resmin kendisi ekrana konur.
let hazirResim=new Map();
function resimAc(l){hazirResim=new Map([...new Set(l)].map(n=>{const u=dosya(n+'.webp'),i=new Image();i.decoding='sync';i.src=u;i.decode?.().catch(()=>{});return [u,i];}));}
function hazirKoy(){
  if(hazirResim.size)for(const x of $$('#ana img')){const i=hazirResim.get(x.getAttribute('src'));if(!i||!i.complete||!i.naturalWidth||i.isConnected)continue;
    for(const a of [...i.attributes])if(a.name!=='src')i.removeAttribute(a.name);for(const a of x.attributes)if(a.name!=='src')i.setAttribute(a.name,a.value);x.replaceWith(i);}
}
function resimHazirla(s){
  resimAc([...(s.kelimeler||[]),...(D.G(s.grup)?.kelimeler||[]).map(w=>w.id),...(s.kuyruk||[]).map(n=>n.k||n),...(s.soru?s.soru.secenek:[])].filter(k=>D.kelimeler[k]).flatMap(k=>[k+'-1',k+'-2']));
}
function ders(){
  const s=D.o();if(!s){ev();return;}
  if(gecmis.s!==s){gecmis=[];gecmis.s=s;resimHazirla(s);}
  if(D.sizinti().length&&!s.goster)throw Error('Tanıtılmamış kelime soruda: '+D.sizinti());
  if(s.quiz&&s.asama==='tekrarSon'){quizSon();return;}
  if(s.zorMola){zorMola(s.zorMola);return;}
  if(s.goster){goster(s.goster);return;}
  if((s.soru&&s.soru.yanit)||(s.soyle&&s.soyle.bitti)){ilerle();return;}   // Cevaplanıp bırakılmış adım yeniden sorulmaz.
  if(s.soyle){soyleme(s.soyle);return;}
  if(s.soru){soru();return;}
  if(s.asama.startsWith('tanit')){tanit();return;}
  if(s.asama==='mola2'){mola2();return;}
  if(s.asama==='kapanis'||s.asama==='tekrarSon'){kapanis();return;}
  ev();
}
function kart(k,{okunus=false}={}){
  const w=K(k),ses=!sessiz();
  const ok=okunus||D.v.ayar.okunus;
  return `<article class="kart${ok?' okAcik':''}${w.en.length>11||w.tr.length>13?' uzun':''}"><button type="button" class="foto" data-is="nesneDinle" aria-label="${w.tr} resmi.${ses?' İngilizcesini dinlemek için dokun.':''}">${resim(k)}</button>
    ${dosyaVar(k+'.mp4')?dg('izle','İzle','oynat','izle','aria-label="Kısa videoyu izle"'):''}
    <div class="adlar"><button type="button" class="ad" data-is="trDinle" data-dil="tr" lang="tr">${w.tr}</button><button type="button" class="ad ingilizce${ok?' acik':''}" data-is="enDinle" data-dil="en" lang="en-US">${w.en}</button></div>
    ${okunusKutu(k,ok)}</article>`;
}
const dosyaVar=n=>(window.MEDYA_LISTESI||[]).includes(n);
const dinleSatiri=()=>sessiz()?'':`<div class="uclu daireler">${dg('enDinle','Dinle','ses','yan')}${dg('yavas','Yavaş dinle','yavas','yan')}${dg('okunus','Okunuşu','konus','yan'+(D.v.ayar.okunus?' secili':''),`aria-pressed="${!!D.v.ayar.okunus}"`)}</div>`;

function tanit(){
  const s=D.o(),i=+s.asama[5],w=D.G(s.grup).kelimeler[i],k=w.id;
  const denetim=!D.v.sesOnay&&!sessiz();
  ekran('tanit',{ust:dersUst(noktalar(i)),icerik:kart(k,{okunus:sessiz()})+(denetim?'<p class="satir" id="netmi" hidden>İki sesi de net duyuyor musun?</p>':dinleSatiri()),
    alt:denetim?`<div id="denetim">${ana('duydum','Evet, duydum','tamam','disabled data-bekle')}<div class="uclu alt2">${dg('sesTekrar','Bir daha dinle','ses','yan')}${dg('sesGelmiyor','Ses gelmiyor','sessiz','yan')}</div></div>`
      :ana('ilerle','Hazırım','ileri',sessiz()?'':'disabled data-bekle')});
  S.k=k;S.bekleyen=true;D.kelimeGoruldu();
  if(sessiz()){$('.ingilizce').classList.add('acik');return;}
  if(denetim)denetimCal();
  else soyle(['tr.'+k+'.bu',500,enId(k),900,...az('tr.istersen',2,350),enId(k,true),1000,enId(k),900,...az('tr.hazirsan',2)],{sonra:()=>zamanla(25000,()=>{parlat('.ana');soyle(['tr.hazirsan']);})});
}
function denetimCal(zorla){
  soyle(['tr.'+S.k+'.tanit',550,enId(S.k),700,'tr.net_mi'],{zorla,sonra:()=>zamanla(20000,()=>{parlat('.ana');soyle(['tr.net_mi']);})});
  $('#netmi').hidden=false;sigdir();
}
function duydum(){
  // İki dil de bu ekranda gerçekten sonuna kadar çalmış olmalı.
  const tr=[...S.dinledi].some(x=>x.startsWith('tr.')),en=[...S.dinledi].some(x=>x.startsWith('en.'));
  if(!tr||!en){denetimCal(true);return;}
  D.v.sesOnay=true;D.kaydet();
  const k=S.k;
  $('#netmi').remove();$('.foto').style.width='';$('.kart').insertAdjacentHTML('afterend',dinleSatiri());altYaz(ana('ilerle','Hazırım'));
  soyle(['tr.istersen',350,enId(k),1500,'tr.hazirsan'],{sonra:()=>zamanla(25000,()=>{parlat('.ana');soyle(['tr.hazirsan']);})});
}
function sesGelmiyor(){
  ekran('sesyok',{ust:sadeUst(),icerik:`<h1>Sesi açalım</h1><div class="telefon" aria-hidden="true"><svg viewBox="0 0 220 230" fill="none"><rect x="62" y="12" width="104" height="206" rx="18" fill="#fff" stroke="#183834" stroke-width="6"/><rect x="74" y="30" width="80" height="166" rx="6" fill="#e2f3e9"/><path d="M98 104h13l17-14v46l-17-14H98z" fill="#076857"/><path d="M137 100c7 7 7 19 0 26" stroke="#076857" stroke-width="6" stroke-linecap="round"/><rect x="165" y="62" width="11" height="26" rx="5" fill="#ffc453" stroke="#183834" stroke-width="4"/><rect x="165" y="94" width="11" height="26" rx="5" fill="#fff" stroke="#183834" stroke-width="4"/><path d="M212 75h-24m9-9-9 9 9 9" stroke="#985218" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
     <p class="satir">Telefonun yanındaki üst düğmeye birkaç kez bas. Sonra yeniden dinle.</p>`,
    alt:ana('sesYeniden','Tekrar dinle','ses')+dg('resimle','Resimlerle devam et','resim','ikincil')});
  soyle(['tr.ses_yardim']);
}
const noktalar=(n,top=3)=>`<span class="noktalar" role="img" aria-label="${top} adımdan ${n+1}. adım">${Array.from({length:top},(_,i)=>`<i class="${i<=n?'dolu':''}"></i>`).join('')}</span>`;

function goster(k){                    // Tek başına yeniden gösterme: ipuçlu hatırlatma veya karıştırma sonrası.
  const s=D.o(),tekrar=s.tur==='tekrar',ilk=tekrar&&!s.selam;
  ekran('goster',{ust:dersUst(),icerik:kart(k,{okunus:sessiz()})+dinleSatiri(),alt:ana('ilerle','Hazırım','ileri',sessiz()?'':'disabled data-bekle')});
  S.k=k;S.bekleyen=true;
  if(sessiz()){$('.ingilizce').classList.add('acik');return;}
  const bas=ilk?[s.tekli?'tr.hosgeldin_hafta':'tr.hosgeldin',400]:tekrar?[]:['tr.zor',350];s.selam=true;
  soyle([...bas,'tr.'+k+'.bu',500,enId(k),900,enId(k,true),700,...az('tr.hazirsan',2)]);
}

// ---------- Sorular ----------
function soru(){
  const s=D.o(),q=s.soru,k=q.k,kurma=s.asama==='kur'||s.asama==='bul',ses=!sessiz();
  const ilkSoru=soru.sonAsama!==s.asama+s.grup;soru.sonAsama=s.asama+s.grup;
  const w=K(k);
  const bas=ses?`<button type="button" class="buyukSes" data-is="soruDinle" aria-label="Bir daha dinle">${svg('ses')}<span>Dinle</span></button>`:`<div class="kelimeSor"><b lang="en-US">${w.en}</b><small>${w.yaklasik}</small></div>`;
  let govde;
  if(kurma){
    const tepsi=s.asama==='kur'?s.tepsi.filter(x=>!s.konan.includes(x)):[],masada=s.asama==='kur'?s.konan:s.yerler,g=D.G(s.grup);
    govde=`<div class="masa z-${g.zemin}"><img class="zemin" src="${dosya('zemin-'+g.zemin+'.webp')}" alt="">
      ${masada.map(x=>nesneDg(x,s.yerler.indexOf(x),'masada')).join('')}</div>${s.asama==='kur'?`<div class="tepsi">${tepsi.map(x=>nesneDg(x,0,'tepside')).join('')}</div>`:''}`;
  }else govde=`<div class="secenekler n${q.secenek.length}${q.secenek.some(yazili)?' yazili':''}">${q.secenek.map(x=>`<button type="button" class="secenek" data-is="sec" data-k="${x}" aria-label="${K(x).tr} resmi">${resim(x,q.resim)}${yazili(x)?`<span class="alt${/\S{11,}/.test(K(x).tr)?' uzunSoz':''}">${K(x).tr}</span>`:''}</button>`).join('')}</div>`;
  ekran('soru',{ust:dersUst(s.quiz?`<b class="quizSayi" aria-label="${D.QUIZ} sorudan ${D.QUIZ-s.kuyruk.length}.">${D.QUIZ-s.kuyruk.length} / ${D.QUIZ}</b>`:''),icerik:bas+govde+'<p class="satir" id="sonuc" aria-live="off"></p>',sinif:'soru a-'+s.asama,
    alt:`<div class="uclu alt2">${ses?dg('soruYavas','Yavaş dinle','yavas','yan'):''}${dg('yardim','Yardım et','ipucu','yan')}</div>`});
  if(innerWidth<480&&$('#ana .uzunSoz'))$('#ana').classList.add('dar3');      // Uzun söz dar kutuda bölünmesin: seçenekler alt alta.
  S.k=k;S.hazir=!ses;if(!ses)$('#ana').classList.add('hazir');
  if(!ses){$('#sonuc').textContent=kurma?'Kelimeyi masada bul.':'Kelimenin resmine dokun.';}
  if(q.ipucu){ipucuGoster(true);return;}
  const once=[];
  if(s.tur==='tekrar'&&!s.selam){once.push(s.tekli?'tr.hosgeldin_hafta':'tr.hosgeldin',450);s.selam=true;if(s.tekli)D.v.duyulan['tr.hangisi']=2;} // Uzun aradan sonra yönerge bir kez hatırlatılır.
  if(ilkSoru){
    const g=D.G(s.grup);
    if(s.asama==='kur')once.push(...az('tr.kur_'+g.tamam,2,500));
    if(s.asama==='bul')once.push(...az('tr.bul',2));
    if(s.asama==='baska')once.push(...az('tr.baska',2));
  }else if(soru.yardimdan===k)once.push(...az('tr.yardimsiz',3));
  soru.yardimdan=null;
  S.sorSon=kurma?'tr.kur_soru':'tr.hangisi';
  const yol=az(S.sorSon,kurma?1:3);            // Yönerge bilinince soru yalnızca İngilizce kelimedir.
  soyle([...once,...az('tr.once',1),enId(k),...(yol.length?[500,...yol]:[1500,enId(k)])],{sonra:bekleyis});
}
function nesneDg(x,yer,tur){return `<button type="button" class="nesne ${tur} n-${x}" data-is="sec" data-k="${x}" style="--yer:${yer}" aria-label="${K(x).tr}">${kes(x)}</button>`;}
function bekleyis(){                   // Hareketsiz kalan öğrenciye iki kez, giderek daha sade yardım.
  if(sayfa!=='soru'||S.bitti)return;
  const n=S.bekle=(S.bekle||0)+1;
  if(n===1)zamanla(14000,()=>soyle(['tr.bekle',300,enId(S.k),500,D.o().soru.ipucu?'tr.isikli':S.sorSon||'tr.hangi'],{sonra:bekleyis}));
  if(n===2)zamanla(28000,()=>{parlat('.buyukSes');soyle(['tr.dugme']);});
}
function parlat(s){const x=$(s);if(x){x.classList.remove('dikkat');void x.offsetWidth;x.classList.add('dikkat');}}
function soruDinle(yavas){
  const s=D.o(),k=S.k;if(!s||!s.soru)return;
  sayaciSil();S.bekle=Math.min(S.bekle||0,1);
  S.basti=(S.basti||0)+1;                       // Üst üste dinleyen öğrenci takılmış olabilir: yönergeyi o zaman söyle.
  soyle(s.soru.yanit?[enId(k,yavas)]:s.soru.ipucu?[enId(k,yavas),400,'tr.isikli']:[enId(k,yavas),...(S.basti%3?[]:[500,S.sorSon||'tr.hangi'])],{zorla:true,sonra:s.soru.yanit?null:bekleyis});
}
function sec(k,dugme){
  const s=D.o();if(!s||!s.soru||s.soru.yanit)return;
  if(!S.hazir&&!s.soru.ipucu){       // Ses henüz bitmedi: ceza yok, yalnızca dinlemeye yönlendir.
    parlat('.buyukSes');if(!Ses.calan)soruDinle();return;
  }
  const r=D.sec(k,S.dinledi.has(enId(s.soru.k))||S.dinledi.has(enId(s.soru.k,true)));
  if(r==='yardim'){dugme.classList.add('salla');ipucuGoster();return;}
  if(r==='isikli'){soyle(['tr.isikli'],{zorla:true});return;}
  if(!r)return;
  sayaciSil();S.bitti=true;
  // Yönerge bitmeden kendisi bulan öğrenci ne yapacağını zaten biliyor.
  if(r==='dogru'&&S.sorSon&&!S.dinledi.has(S.sorSon)&&(D.v.duyulan[S.sorSon]||0)<9)D.v.duyulan[S.sorSon]=(D.v.duyulan[S.sorSon]||0)+1;
  if(s.asama==='kur'&&dugme.classList.contains('tepside'))yerineGit(k,dugme);
  else dugme.classList.remove('isik');
  const b=$(`[data-k="${k}"]`);b.classList.add('dogru');b.insertAdjacentHTML('beforeend',`<i class="rozet">${svg('tamam')}</i>`);
  $$('[data-is=sec]').forEach(x=>{x.disabled=true;});
  yaz(k);if(r==='birlikte')soru.yardimdan=k;
  altYaz(ana('ilerle','Devam et'));
  const bitti=s.asama==='kur'&&s.konan.length===3?[500,...az('tr.bitti_'+D.G(s.grup).tamam,2)]:[];
  // Sözlü "doğru bildin" yalnızca bölümün son sorusunda; diğerlerinde kısa onay sesi.
  const ovgu=r==='dogru'&&(s.asama==='uclu'||s.tur==='tekrar')&&!s.kuyruk.length;
  if(!sessiz()&&r==='dogru'&&!ovgu)Ses.tin();
  soyle([...(r==='birlikte'?['tr.birlikte',350]:ovgu?['tr.'+k+'.dogru',350]:[550]),enId(k),...bitti],{sonra:devamBekle});
}
// Doğru cevaptan sonra söz, okunuşu ve Türkçesi birlikte görünür. Resmin altında zaten yazıyorsa Türkçesi yinelenmez.
function yaz(k){
  const w=K(k),n=$('#sonuc');n.classList.add('dolu');
  n.innerHTML=`<b class="ing" data-dil="en" lang="en-US">${w.en}</b><b class="oku">${w.yaklasik}</b>${yazili(k)&&!sessiz()?'':`<b class="trk" data-dil="tr">${w.tr}</b>`}`;
  requestAnimationFrame(()=>{const a=$('#ana'),r=n.getBoundingClientRect(),b=a.getBoundingClientRect();if(r.bottom>b.bottom)a.scrollTop+=r.bottom-b.bottom+6;});
}
function yerineGit(k,dugme){           // Nesne yerine kendisi gider; sürükleme yok.
  const a=dugme.getBoundingClientRect(),m=$('.masa'),s=D.o();
  dugme.remove();m.insertAdjacentHTML('beforeend',nesneDg(k,s.yerler.indexOf(k),'masada'));
  const y=$(`.masa [data-k="${k}"]`),b=y.getBoundingClientRect();
  if(!sakin()&&y.animate)y.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width})`},{transform:'translate(0,-14px) scale(1.060)',offset:.8},{transform:'none'}],{duration:850,easing:'cubic-bezier(.3,.7,.3,1)'});
}
const sakin=()=>D.v.ayar.sakin||matchMedia('(prefers-reduced-motion: reduce)').matches;
function ipucuGoster(yeniden){
  const s=D.o(),q=s.soru,k=q.k;sayaciSil();S.hazir=true;S.bekle=1;
  $$('[data-is=sec]').forEach(x=>{x.classList.toggle('isik',x.dataset.k===k);x.classList.toggle('soluk',x.dataset.k!==k);if(x.dataset.k===k&&!$('.rozet',x))x.insertAdjacentHTML('beforeend',`<i class="rozet">${svg('ipucu')}</i>`);});
  yaz(k);const y=$('[data-is=yardim]');if(y)y.hidden=true;
  soyle(['tr.'+k+(yeniden?'.bu':'.yardim'),400,enId(k),450,...az('tr.isikli',3)],{zorla:!yeniden,sonra:bekleyis});
}
function ilerle(){
  const s=D.o(),k=s&&!s.zorMola&&adimKelime(s);if(k&&gecmis[gecmis.length-1]!==k)gecmis.push(k);
  D.ilerle();ders();
}

// ---------- Mola ve kapanış ----------
function ikili(ids){return `<div class="ikili n${ids.length}">${ids.map(k=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${k}">${resim(k)}<b>${K(k).tr}</b><span lang="en-US">${K(k).en}</span></button>`).join('')}</div>`;}
function mola2(){
  const s=D.o(),ids=D.G(s.grup).kelimeler.slice(0,2).map(w=>w.id),kendi=ids.every(k=>s.kendi.includes(k))||sessiz();
  ekran('mola2',{ust:dersUst(),icerik:`<h1>${kendi?'İkisini de buldun.':soz(ids[0])?'İkisine de baktık.':'İki kelimeye de baktık.'}</h1>${ikili(ids)}<p class="satir">${soz(ids[0])?'Bir tane':'Bir kelime'} daha öğrenelim mi?</p>`,
    alt:ana('ilerle','Devam et')+dg('ikisiniTekrarla','İkisini tekrarla','tekrar','ikincil')+dg('ara','Ara ver','mola','ikincil')});
  const m=soz(ids[0])?'tr.mola2_soz':kendi?'tr.mola2':'tr.mola2_yardim',l=[...az(m,2,600),...az('tr.mola_yol',2)];
  const n=()=>zamanla(12000,()=>soyle([m]));if(l.length)soyle(l);else if(!sessiz())n();
}
function zorMola(k){
  ekran('zormola',{ust:dersUst(),icerik:`<h1>Sonra yine bakarız.</h1>${ikili([k])}<p class="satir">Acelemiz yok. İstersen biraz ara ver.</p>`,alt:ana('ilerle','Devam et')+dg('ara','Ara ver','mola','ikincil')});
  soyle(['tr.mola_zor']);
}
function kapanis(sus){
  const s=D.o(),ids=D.ozetKelimeler(),n=Math.min(5,s.kendi.length),g=D.G(s.grup),tekrar=s.tur==='tekrar',sayi=['','bir','iki','üç','dört','beş'][n];
  const daha=tekrar&&D.tekrarSirasi(),yeni=tekrar&&!daha&&!s.tekli&&!D.acik()&&(D.siradakiKose()||D.siradakiKonusma()||D.siradakiHikaye()||D.siradakiGrup());
  const x=bolumGrup(g.bolum).reduce((t,y)=>{const v=y.id!==g.id&&D.v.gruplar[y.id];return t+(v?v.bitti+v.gorselBitti:0);},0)+(D.v.gruplar[g.id]?D.v.gruplar[g.id].bitti+D.v.gruplar[g.id].gorselBitti:0);
  const tb=!tekrar&&x<2&&IC.galeri.find(t=>t.b===g.bolum);   // Bölümün ilk dersi bitti: tablosu galeriye geldi.
  const govde=tekrar||!g.tamam?ikili(ids):`<div class="masa z-${g.zemin}"><img class="zemin" src="${dosya('zemin-'+g.zemin+'.webp')}" alt="">${g.kelimeler.map((w,i)=>`<button type="button" class="nesne masada n-${w.id}" data-is="albumDinle" data-k="${w.id}" style="--yer:${i}" aria-label="${w.tr}. Dinlemek için dokun.">${kes(w.id)}</button>`).join('')}</div><div class="kelimeSerit">${ids.map(k=>`<span><b>${K(k).tr}</b><i lang="en-US">${K(k).en}</i></span>`).join('')}</div>`;
  ekran('kapanis',{ust:'<span class="orta"></span>',icerik:`<svg class="halka" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="40"/><circle class="dol" cx="48" cy="48" r="40" transform="rotate(-90 48 48)"/><path d="m32 49 11 11 21-23"/></svg><h1>${sessiz()||s.gorseldi?'Resimlerle çalıştın.':n?`Bugün ${sayi} kelimeyi kendin buldun.`:'Bugünkü çalışma bitti.'}</h1>${govde}<p class="satir">${sessiz()||s.gorseldi?'İstersen sesleri açıp dinleyerek de dene.':'Dinlemek için resme dokun.'}</p>${tb?`<button type="button" class="yeniTablo" data-is="tablo" data-b="${tb.b}"><img src="${dosya('tablo-'+tb.b+'.webp')}" alt="" draggable="false"><span><small>Galerine yeni tablo geldi</small><b>${tb.tr}</b></span>${svg('ileri')}</button>`:''}`,
    alt:ana('bitir','Bugünlük yeter','tamam')+(daha?dg('birazDaha','Biraz daha','ileri','ikincil'):yeni?dg('yeniDers','Yeni derse geç','ileri','ikincil'):dg('hepsiniDinle','Bir daha dinle','ses','ikincil'))});
  S.ids=ids;if(sus===true)return;
  const o=ids.length===3&&!tekrar?[g.tur==='soz'?'tr.bugun_soz':`tr.grup.${g.id}.ozet3`,400]:tekrar?['tr.tekrar_bitti',400]:[];
  soyle([...o,...(!o.length&&n&&n<4?['tr.bugun'+n,400]:[]),...az(daha?'tr.biraz_daha':yeni?'tr.yeni_ders':'tr.yarin',3),...az('tr.kapanis_yol',2)]);
}
function ara(){
  const a=D.v.aktif,s=D.o();if(!s){ev();return;}
  const k=S.k&&D.biliyor(S.k)?S.k:Object.keys(D.v.kelime).slice(-1)[0];
  D.v.sonKelime=k;D.birak();
  ekran('ara',{ust:logo,icerik:`<h1>Kaldığın yer duruyor.</h1>${k?`<div class="ikili n1"><span class="albumKart">${resim(k)}</span></div>`:''}<p class="satir">İstediğin zaman devam ederiz.</p>`,
    alt:ana(a==='tekrar'?'devamTekrar':'devamHemen','Devam et','oynat')+(YOLDAN.includes(gelis[0])?dg('bolumler','Bölümlere dön','album','ikincil'):dg('ev','Ana ekran','ev','ikincil'))});
  S.a=a;soyle(['tr.ara']);
}
function karsila(a){                   // Uygulama kapanıp açıldıktan sonra tanıdık bir kelimeyle dönüş.
  const s=D.v.oturumlar[a],g=D.G(s.grup),bilinen=g.kelimeler.filter(w=>D.biliyor(w.id)).map(w=>w.id);
  const k=bilinen.includes(D.v.sonKelime)?D.v.sonKelime:bilinen[bilinen.length-1];
  if(!k){D.devam(a);ders();return;}
  ekran('karsila',{ust:sadeUst(),icerik:kart(k)+'<p class="satir">Bir daha dinleyelim mi?</p>',alt:ana('derseDon','Devam et')+dg('enDinle','Bir daha dinle','ses','ikincil')});
  S.k=k;S.a=a;$('.ingilizce').classList.add('acik');
  soyle([`tr.${k}.gecen`,600,enId(k)]);
}

// ---------- Bölümler ----------
// Bütün bölümler tek bir yoldur ve aşağıdan yukarıya çıkar: ilk bölüm en alttadır, her bölümün adı girişinde (altında) durur. Duraklar ders, konuşma veya quizdir; ışıklı durak sıradaki iştir.
// Ders ve konuşma aynı adı taşıyabilir (tanisma); durak anahtarı bu yüzden türüyle başlar: d ders, k konuşma, q quiz.
function siradakiDurak(){
  const a=D.acik();if(a&&a!=='tekrar')return 'd:'+a;
  const s=D.siradakiKose(),c=D.siradakiKonusma(),h=c?null:D.siradakiHikaye(),q=c||h?null:D.siradakiQuiz(),u=c||h||q?null:D.siradakiGun(),g=D.siradakiGrup();return s?'s:'+s.id:c?'k:'+c.id:h?'h:'+h.id:q?'q:'+q.id:u?'k:'+u.id:g?'d:'+g.id:'';
}
function simdikiBolum(){const x=siradakiDurak(),id=x.slice(2);if(x[0]==='s')return D.G(D.koseler.find(q=>q.id===id).sonra).bolum;if(x[0]==='h')return D.G(D.hikayeler.find(q=>q.id===id).sonra).bolum;return x[0]==='q'?D.Q(id).bolum:(x[0]==='k'?D.G(D.konusmalar.find(c=>c.id===id).sonra):D.G(id)||D.G(D.v.grup)).bolum;}
const yildizlar=(n,c='')=>`<span class="yildizlar ${c}" role="img" aria-label="Üç yıldızdan ${n}">${[1,2,3].map(i=>`<svg class="${i<=n?'dolu':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.100 6.700.900-4.900 4.600 1.200 6.700L12 17.600l-5.900 3.200 1.200-6.700L2.400 9.500l6.700-.900z"/></svg>`).join('')}</span>`;
const quizAd=q=>q.eski?'Eskileri hatırla':'Test';
const quizResim=q=>`<span class="quizYuz${q.eski?' eski':''}"><img src="${dosya(q.eski?'rozet-kupa.webp':'rozet-test.webp')}" alt="" draggable="false"></span>`;
const kutucuk=(is,ek,gorsel,ad,not='',sinif='')=>`<button type="button" class="kutucuk ${sinif}" data-is="${is}" ${ek}><span class="kutuResim">${gorsel}</span><b>${ad}</b>${not?`<small>${not}</small>`:''}</button>`;
const rozetli=x=>x?`<i class="rozet">${svg('tamam')}</i>`:'';
function bolum(b,sessizce){
  if(D.v.aktif)D.birak();
  const yer=bolum.yer,simdi=siradakiDurak(),gelen=D.zamaniGelen(),yarim=D.acik();bolum.yer=null;b=b||simdikiBolum();bolum.son=b;
  const durak=(x,i)=>`<button type="button" class="durak ${i%2?'sag':'solda'} ${x.tamam?'tamam':''} ${x.a===simdi?'simdi':''} ${x.kilit?'kilit':''} ${x.sinif||''}" data-is="${x.is}" data-g="${x.id}" data-a="${x.a}"${x.a===simdi?' aria-current="step"':''}>
      <span class="durakResim">${x.gorsel}${x.tamam&&x.a!==simdi?`<i class="rozet">${svg('tamam')}</i>`:x.kilit?`<i class="rozet kilitli">${svg('kilit')}</i>`:''}</span>
      <span class="durakYazi"><b>${x.ad}</b>${x.a===simdi?`<span class="durakBasla">${svg('oynat')}${x.yarim?'Devam et':'Başla'}</span>`:x.not?`<small>${x.not}</small>`:''}${x.yildiz?yildizlar(x.yildiz):''}</span></button>`;
  const cizgi=l=>{                      // Yol üç kat: kenar, asfalt, kesik orta çizgi.
    const n=l.length,X=i=>i%2?78:22,Y=i=>(n-1-i)*100+50,p=l.slice(1).map((_,i)=>[l[i].tamam,`M${X(i)} ${Y(i)}C${X(i)} ${Y(i)-68} ${X(i+1)} ${Y(i)-32} ${X(i+1)} ${Y(i)-100}`]);
    p.unshift([l[0].tamam||l[0].a===simdi,`M50 ${n*100+40}C50 ${n*100-10} 22 ${n*100+10} 22 ${Y(0)}`]);p.push([l[n-1].tamam,`M${X(n-1)} 50C${X(n-1)} 5 50 20 50 -14`]);   // Bölüm adından gelir, manzaraya çıkar.
    return `<svg class="yolCizgi" aria-hidden="true" viewBox="0 0 100 ${l.length*100}" preserveAspectRatio="none">${['kenar','yuz','orta'].map(k=>p.map(([t,d])=>`<path class="${k}${t?' gecti':''}" d="${d}"/>`).join('')).join('')}</svg>`;};
  ekran('bolum',{ust:dg('geri','Geri','geri','ust-dg')+dg('yerimeDon','Yerime dön','konum','ust-dg'),icerik:D.bolumler.map((B,n)=>{
    const G=bolumGrup(B.id),l=[...G.flatMap(g=>[g,...D.koseler.filter(q=>q.sonra===g.id),...D.hikayeler.filter(q=>q.sonra===g.id)]).map(g=>{if(g.satirlar){const h=D.hikayeHazir(g),t=!!D.v.hikaye[g.id];return {id:h?g.id:g.sonra,a:'h:'+g.id,is:h?'hikayeAc':'dersAc',ad:g.ad,gorsel:resim(g.resim),tamam:t,kilit:!h,not:'Kısa hikâye',sinif:'hikD'};}if(g.adimlar){const h=D.koseHazir(g),t=!!D.v.kose[g.id];return {id:h?g.id:g.sonra,a:'s:'+g.id,is:h?'koseBasla':'dersAc',ad:g.ad,gorsel:A.sirResim(g),tamam:t,kilit:!h&&!t,not:g.tur==='ses'?'Ses köşesi':'Küçük sır',sinif:'sirD'};}const t=dersTamam(g),y=yarim===g.id;return {id:g.id,a:'d:'+g.id,is:'d:'+g.id===simdi?(y?'devam':'basla'):'dersAc',ad:g.ad,gorsel:resim(g.kelimeler[0].id),tamam:t,yarim:y,kilit:!t&&!y&&!D.acikMi(g),not:y?'Yarım kaldı':t&&g.kelimeler.some(w=>gelen.includes(w.id))?'Tekrar zamanı':!t&&D.v.bolumBitti[B.id]?'Yeni eklendi':''};}),
      ...bolumKon(B.id).map(c=>({id:c.id,a:'k:'+c.id,is:'k:'+c.id===simdi?'konusma':'konAc',ad:c.ad,gorsel:`<span class="konResim">${kisi(c)}</span>`,tamam:v_kon(c),kilit:!v_kon(c)&&!D.konusmaHazir(c),not:'Kısa konuşma'})),
      ...D.quizler.filter(q=>q.bolum===B.id).map(q=>{const x=D.v.quiz[q.id];return {id:q.id,a:'q:'+q.id,is:'quizAc',ad:quizAd(q),gorsel:quizResim(q),tamam:!!x,yildiz:x?x.yildiz:0,yarim:D.quizYarim(q.id),kilit:!x&&!D.quizHazir(q),not:x?'':D.quizYarim(q.id)?'Yarım kaldı':q.eski?'Bütün eski sözlerden':'Bu bölümden altı soru',sinif:'quizD'};}),
      ...D.konusmalar.filter(c=>c.gun&&D.G(c.sonra).bolum===B.id).map(c=>{const y=!!D.v.gunYer[c.id];return {id:c.id,a:'k:'+c.id,is:'konAc',ad:c.ad,gorsel:gunResim(c),tamam:v_kon(c),yarim:y,kilit:!v_kon(c)&&!D.konusmaHazir(c),not:y?'Yarım kaldı':'Hayattan bir gün',sinif:'gunD'};})];
    const biten=l.filter(x=>x.tamam).length,sus=SUS[n%SUS.length];
    return `<section class="yolBolum" data-b="${B.id}" style="--z:${ZEMIN[B.id]};--o:${ZEMIN[(D.bolumler[n+1]||B).id]}" aria-label="${n+1}. bölüm, ${B.ad}"><img class="manzara" src="${dosya('manzara-'+B.id+'.webp')}" alt="" draggable="false"><div class="duraklar" style="--n:${l.length}">${cizgi(l)}${l.slice(1).map((_,i)=>`<img class="sus ${(l.length-i)%2?'susSag':'susSol'}" style="--i:${i+1}" src="${dosya('sus-'+sus[i%sus.length]+'.webp')}" alt="" draggable="false">`).join('')}${l.map(durak).reverse().join('')}</div><header class="yolBas"><span class="yolNo">${n+1}. bölüm</span><h2>${B.ad}</h2><div class="yolSayac${biten===l.length?' bitti':''}" role="img" aria-label="${l.length} duraktan ${biten} tanesi tamam"><i><u style="width:${biten/l.length*100}%"></u></i><b>${biten===l.length?svg('tamam'):biten+' / '+l.length}</b></div>${G.some(g=>g.kelimeler.some(w=>D.biliyor(w.id)))?dg('bolumSon','Öğrendiklerim','album','yolAlbum',`data-b="${B.id}"`):`<p>${amac(B.id)}</p>`}</header>${kisimBasi(B.id)}</section>`;}).reverse().join('')});
  const hedef=yer&&$(`.durak[data-a="${yer}"]`)||(b===simdikiBolum()&&$('.durak.simdi'))||$(`.yolBolum[data-b="${b}"]`);
  yolaGit(hedef);
  if(!sessizce)soyle(['tr.bolum.'+b,500,...az('tr.yol',2)]);
}
const kisimBasi=b=>{const i=IC.kisimlar.findIndex(k=>k.bolumler[0]===b);return i<0?'':`<div class="yolKisim">${i+1}. kısım · ${IC.kisimlar[i].ad}</div>`;};
// Zemin renkleri manzaraların alt rengiyle aynıdır (araclar/manzara_uret.py).
const ZEMIN={'kolay':'#f3dcc3','yakinlar':'#c9e7dd','sayilar2':'#c6d9f4','dunyarin':'#f6dcb9','aylar':'#d0e6b4','tanis2':'#c3dff2','gunler':'#bfe5d8','hastane':'#f7ccc7','ilk':'#cdebc2','yardim':'#fae2bd','yolda':'#cbe1f5','anlasma':'#f9d9ca','sofrada':'#f9e6ae','pazarda':'#c8e8b6','ailem':'#e0d1f4','sayilar':'#b5e2e4','carsida':'#f8cfdb','gezide':'#f4e6bd','evde':'#e2d8b8','renkler':'#d5d8f6','doga':'#b7e0b6','ben':'#d3e6f7','lokanta':'#f6d9b4','mutfak':'#f5ecb4','torun':'#f7d3e4','zaman':'#cdd8f3','para':'#c3e9dc','taksi':'#f8e6a4','havaalani':'#c9dfec','otelde':'#dccff0','doktorda':'#c3e8ea','karsit':'#f7dcb8','konum':'#d6eab4','gunum':'#f8dcc0','mevsim':'#c6e7cf','telefon':'#d0daf5','sohbet':'#f6cfc7','tabela':'#d5dde4'};
const SUS=[['lale','kirmizilale','papatya'],['gul','kiraz','manolya'],['lavanta','kelebek','gelincik'],['aycicegi','yaprak','lale'],['papatya','pembe','lavanta'],['aycicegi','gelincik','papatya'],['manolya','kirmizilale','kelebek'],['yaprak','gul','lavanta'],['kiraz','papatya','pembe'],['lale','aycicegi','manolya'],['gelincik','lavanta','kiraz'],['kelebek','pembe','aycicegi'],['gul','yaprak','kelebek']];
// Yol önce biten durağı gösterir, sonra sıradaki durağa kayar.
function yoldaIlerle(yer){
  bolum.yer=yer;bolum(null,true);const y=$('#ana').scrollTop;
  zamanla(1300,()=>{if(Math.abs($('#ana').scrollTop-y)<4)yolaGit($('.durak.simdi'),true);});
}
function yolaGit(x,yumusak){if(!x)return;const a=$('#ana'),r=x.getBoundingClientRect(),m=a.getBoundingClientRect(),bas=x.matches('section');a.scrollTo({top:a.scrollTop+(bas?r.bottom-m.bottom:r.top-m.top-(m.height-r.height)/2),behavior:yumusak&&!sakin()?'smooth':'instant'});}

// ---------- Test (kayıtta ve kodda adı quiz) ----------
function quizSayfasi(id){
  const q=D.Q(id),h=D.quizHazir(q),x=D.v.quiz[id],B=D.bolumler[q.no],y=D.quizYarim(id);bolum.yer='q:'+id;bolum.son=q.bolum;
  ekran('quizSayfasi',{tablo:q.bolum,ust:dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:`<div class="bolumBas"><span class="etiket">${q.eski?'Hatırlama durağı':`${q.no+1}. bölüm · ${B.ad}`}</span><h1>${quizAd(q)}</h1></div>${quizResim(q)}${x?yildizlar(x.yildiz,'buyuk'):''}<p class="satir gorev">${h?'Altı kısa soru. Süre yok, acele etme.':'Bu bölümün derslerini bitirince burası açılır.'}</p>`,
    alt:h?ana('quizBasla',y?'Devam et':x?'Bir daha dene':'Başla',x&&!y?'tekrar':'oynat',`data-g="${id}"`):ana('bolum','Derslere dön','geri',`data-b="${q.bolum}"`)});
  soyle([h?(q.eski?'tr.quiz_eski':'tr.quiz_basla'):'tr.quiz_sonra']);
}
function quizSon(){
  const s=D.o(),q=D.Q(s.quiz),n=D.yildiz(s),bak=s.kelimeler.filter(k=>s.yardimli.includes(k));
  ekran('quizSon',{ust:'<span class="orta"></span>',icerik:`${yildizlar(n,'buyuk kutla')}<h1>${s.dogru===D.QUIZ?'Hepsini kendin bildin!':s.dogru?`Altı sorudan ${['','birini','ikisini','üçünü','dördünü','beşini'][s.dogru]} kendin bildin.`:'Hepsine birlikte baktık.'}</h1>${bak.length?'<p class="satir">Bunları bir daha dinleyelim. Resme dokun.</p>':'<p class="satir">Dinlemek için resme dokun.</p>'}${ikili(bak.length?bak:s.kelimeler)}`,
    alt:ana('quizTamam','Tamam','tamam',`data-g="${q.id}"`)+dg('quizYeniden','Bir daha dene','tekrar','ikincil',`data-g="${q.id}"`)});
  if(!sessiz())soyle([s.dogru===D.QUIZ?'tr.quiz_hepsi':'tr.quiz_bitti',400,...(bak.length?az('tr.quiz_bak',3):[])]);
}
// Yeni bölümün kapısı: ne işe yarayacağını tek cümleyle söyler. Her bölümde bir kez görünür.
const amac=b=>IC.cumleler['amac_'+b];
function dersBasla(g){
  const b=g.bolum,G=bolumGrup(b);D.v.dokundu=true;
  if(b!==D.bolumler[0].id&&!D.v.bolumAcildi[b]&&!G.some(dersTamam)&&!G.some(x=>D.v.oturumlar[x.id])){bolumAc(b,g.id);return;}
  D.basla(g.id);ders();
}
function bolumAc(b,g){
  const B=D.bolumler[bolumNo(b)-1];D.v.bolumAcildi[b]=1;D.kaydet();
  ekran('bolumAc',{tablo:b,ust:sadeUst(),icerik:`<div class="bolumBas"><span class="etiket">Yeni bölüm</span><h1>${B.ad}</h1></div><p class="satir gorev">${amac(b)}</p><div class="kapiResim">${bolumGrup(b).map(x=>resim(x.kelimeler[0].id)).slice(0,4).join('')}</div>`,
    alt:ana('basla','Başlayalım','oynat',`data-g="${g}"`)});
  soyle(['tr.bolum.'+b,450,'tr.amac_'+b]);
}
function dersSayfasi(id){                 // Bir dersin üç resmi ve tek düğmesi.
  bolum.yer='d:'+id;dersSayfasi.once='';
  const g=D.G(id),t=dersTamam(g),yarim=D.acik()===id,gelen=t&&g.kelimeler.some(w=>D.zamaniGelen().includes(w.id));
  const eksik=t||D.acikMi(g)?null:grup(g.onkosul.find(k=>!D.biliyor(k)));
  ekran('dersSayfasi',{tablo:g.bolum,ust:dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:`<h1>${g.ad}</h1>${eksik?`<p class="satir gorev">Önce “${eksik.ad}” dersini çalışalım.</p>`:''}<div class="kutular tekli">${g.kelimeler.map(w=>D.biliyor(w.id)?kutucuk('albumDinle',`data-k="${w.id}"`,resim(w.id),w.tr,`<span lang="en-US">${w.en}</span>`,'bilinen'):`<span class="kutucuk yeni"><span class="kutuResim">${resim(w.id)}</span><b>${w.tr}</b></span>`).join('')}</div>${t?'<p class="satir">Dinlemek için resme dokun.</p>':''}`,
    alt:eksik?ana('dersAc','O derse git','ileri',`data-g="${eksik.id}"`):gelen?ana('tekrarla','Tekrar et','tekrar'):ana(yarim?'devam':'basla',yarim?'Devam et':t?'Baştan çalış':'Başla',t&&!yarim?'tekrar':'oynat',`data-g="${id}"`)});
  soyle(['tr.grup.'+id+'.ad']);
}
function konSayfasi(id){
  bolum.yer='k:'+id;
  const c=D.konusmalar.find(x=>x.id===id);if(c.gun){gunSayfasi(c);return;}
  const b=D.G(c.sonra).bolum,h=D.konusmaHazir(c);bolum.son=b;
  ekran('konSayfasi',{tablo:b,ust:dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:`<h1>${c.ad}</h1><span class="konKapak sayfaK">${kisiYer(c,b)}</span><p class="satir">${h?'Öğrendiklerinle kısa bir konuşma.':'Bu bölümün derslerini bitirince burada konuşacağız.'}</p>`,
    alt:h?ana('konusma',v_kon(c)?'Yeniden konuş':'Konuşmaya başla','konus',`data-g="${id}"`):ana('bolum','Derslere dön','geri',`data-b="${b}"`)});
  soyle(['tr.kon.'+id+'.ad']);
}
// ---------- Hayattan bir gün ----------
// Kısmın sonunda dört yerden geçen uzun konuşma. Yeni söz yoktur; her yerin başı kaydedilir, istenirse orada bırakılır.
const sahneResim=(t,c='',m='manzara')=>`<span class="sahneR ${c}"><img class="manz" src="${dosya(m+'-'+t.yer+'.webp')}" alt="" draggable="false">${kisi(t)}</span>`;
const gunResim=c=>sahneResim(c.turlar[0]);
function gunSayfasi(c){
  const b=D.G(c.sonra).bolum,h=D.konusmaHazir(c),yer=D.v.gunYer[c.id]||0,t=v_kon(c);bolum.son=b;
  ekran('konSayfasi',{tablo:b,ust:sadeUst(),icerik:`<div class="bolumBas"><span class="etiket">Hayattan bir gün</span><h1>${c.ad}</h1></div><div class="gunYerler">${c.turlar.map((x,i)=>x.yer?`<span class="gunYer${yer>i||t&&!yer?' gecti':yer&&yer===i?' simdiki':''}">${sahneResim(x)}<b>${x.ad}</b>${yer>i||t&&!yer?`<i class="rozet">${svg('tamam')}</i>`:''}</span>`:'').join('')}</div><p class="satir">${h?'Dört yere gideceksin. Bildiğin sözler yetecek.':'Bu kısmın derslerini bitirince burası açılır.'}</p>`,
    alt:h?ana('konusma',yer?'Devam et':t?'Yeniden yaşa':'Başla','oynat',`data-g="${c.id}"`)+(yer?dg('gunBastan','Baştan başla','tekrar','ikincil',`data-g="${c.id}"`):''):ana('bolum','Derslere dön','geri',`data-b="${b}"`)});
  soyle(['tr.kon.'+c.id+'.ad',...(h?yer?[400,'tr.gun_devam']:[400,...az('tr.gun_basla',3)]:[400,'tr.gun_sonra'])]);
}
function gunSahne(t,l,ust){               // Yeni yer: manzara, kişi ve tek cümlelik anlatım.
  if(!kon.rol)D.gunKaydet(kon.c.id,kon.i);
  ekran('konusma',{ust,sinif:'konusma perde',tablo:t.yer,icerik:`${sahneResim(t,'buyukS')}<h1>${t.ad}</h1><p class="satir gorev">${t.tr}</p>`,
    alt:ana('konIleri','Devam et')+(l2=>l2.length>1?`<div class="altIki">${l2.join('')}</div>`:l2.join(''))([sessiz()?'':dg('konDinle','Bir daha dinle','ses','ikincil'),kon.i&&!kon.rol?dg('gunAra','Ara ver','mola','ikincil'):''].filter(Boolean))});
  sigdir();S.liste=[l];soyle([l],{sonra:devamBekle});
}
function bolumSon(b,kutla){bolum.son=b; // Bölüm bitince: öğrenilen her şey tek ekranda, dokununca konuşur.
  const B=D.bolumler.find(x=>x.id===b),i=bolumNo(b),l=bolumGrup(b).flatMap(g=>g.kelimeler.map(w=>w.id)).filter(D.biliyor);
  ekran('bolumSon',{tablo:b,ust:kutla?'<span class="orta"></span>':dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:`<div class="bolumBas"><span class="etiket">${i}. bölüm${kutla?' tamam':''}</span><h1>${B.ad}</h1></div><div class="ikili n3">${l.map(k=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${k}">${resim(k)}<span lang="en-US">${K(k).en}</span></button>`).join('')}</div>${l.length&&IC.galeri.some(t=>t.b===b)?dg('tablo','Bölümün tablosuna bak','resim','ikincil',`data-b="${b}"`):''}`,
    alt:(kutla?(A.yeniBelge(b)?dg('belge','Belgeni al','kupa','ikincil belgeAl',`data-g="${A.yeniBelge(b)}"`):'')+ana(YOLDAN.includes(gelis[0])?'yolaDon':'ev','Tamam','tamam'):'')+(sessiz()?'':dg('bolumDinle','Hepsini dinle','radyo',kutla?'ikincil':'ana',`data-b="${b}"`))});
  if(kutla)soyle(['tr.bolum_bitti']);
}
// Ders veya konuşma bitince: bölüm de bittiyse bir kez kutla, değilse ana ekran.
function bitince(b){
  const x=D.v.bolumBitti;if(b&&!x[b]&&bolumTamam(b)){x[b]=1;D.kaydet();bolumSon(b,true);}else if(YOLDAN.includes(gelis[0]))yoldaIlerle(gelis[1]);else ev();
}

// ---------- Kendin söyle ----------
// Mikrofon varsa söyleneni telefon dinler; istemeyen veya izin vermeyen eskisi gibi kendi kendine çalışır.
const mikVar=()=>Mikrofon.destek()&&!sessiz()&&D.v.ayar.mik!==false;
let mikUyku=null;
// Söyleyiş ekranlarından çıkıldıktan bir süre sonra motor kapanır, telefonun belleği boşalır.
function mikDinlen(ad){clearTimeout(mikUyku);if(!['soyle','soylet'].includes(ad)&&Mikrofon.yuklu)mikUyku=setTimeout(()=>Mikrofon.kapat(),90000);}
const mikDugme=(yazi='Söyle, dinleyeyim')=>dg('mikBasla',yazi,'mikrofon','ana mik');
function soyleme(x){
  const k=x.k,s=D.o();
  ekran('soyle',{ust:dersUst(),icerik:`<h1>Kendin söyle</h1><div class="foto">${resim(k,2)}</div><p class="soyleAd"><b lang="tr">${K(k).tr}</b><b class="ingilizce ${x.acik?'acik':''}" lang="en-US" data-dil="en">${K(k).en}</b></p><div id="mikYer" role="status"></div>`,alt:''});
  S.k=k;S.deneme=0;if(x.acik){soyleSonuc();return;}
  const m=mikVar();if(m&&D.v.ayar.mik)Mikrofon.hazirla().catch(()=>{});
  altYaz(m?mikDugme()+dg('soyledim','Mikrofonsuz devam et','ses','ikincil'):ana('soyledim','Söyledim, dinleyelim','ses')+dg('soyledim','Aklıma gelmedi, dinleyelim','ipucu','ikincil'));
  const bas=s.tur==='tekrar'&&!s.selam?[s.tekli?'tr.hosgeldin_hafta':'tr.hosgeldin',400]:[];s.selam=true;
  const yol=az('tr.soyle',2,600);soyle([...bas,...(yol.length?yol:['tr.'+k+'.ad',400]),...az(m?'tr.mik_simdi':'tr.soyle_yol',2)]);
}
// Söylerken Okunuşu hep görünür: yer azalınca önce fotoğraf küçülür, sonra kalkar, en son yazılar yan yana gelir.
function mikSigdir(){
  if(!['soyle','soylet','mikDene'].includes(sayfa))return;
  const a=$('#ana'),f=$('#ana .foto'),fazla=()=>a.scrollHeight-a.clientHeight;if(!f)return;
  a.classList.remove('mikKisa','mikKisa2');f.style.width='';let n=fazla();if(n<=0)return;
  if(f.offsetHeight-n>=84){f.style.width=f.offsetWidth-n-2+'px';if(fazla()<=0)return;}
  a.classList.add('mikKisa');if(fazla()>0)a.classList.add('mikKisa2');
}
function sozAc(){const y=$('.ingilizce');if(y)y.classList.add('acik');if(!$('.okunus'))$('.soyleAd').insertAdjacentHTML('afterend',okunusKutu(S.k));}
function soyleSonuc(zorla){
  sozAc();$('#mikYer').innerHTML='';
  altYaz(`<p class="satir">Aklına gelmiş miydi?</p>`+ana('soyleIyi','Evet, geldi','tamam')+dg('soyleOlsun','Henüz değil','tekrar','ikincil'));
  soyle([enId(S.k),900,enId(S.k,true),700,...az('tr.soyle_nasil',2)],{zorla});
}
function soyleBitir(iyi){
  D.soyledi(iyi);altYaz(ana('ilerle','Devam et'));
  if(iyi&&!sessiz())Ses.tin();
  soyle([...(iyi?[550]:az('tr.soyle_olsun',3)),enId(S.k)],{sonra:devamBekle});
}
// Bir sözü mikrofonla çalışma: çalışmalardan ve söz kartlarından açılır. İngilizcesi ve okunuşu hep görünür.
function soyletEkran(k,{ust,sira=''}={}){
  ekran('soylet',{ust:ust||sadeUst(),icerik:`${sira}<div class="foto">${resim(k)}</div><p class="soyleAd"><b lang="tr">${K(k).tr}</b><b class="ingilizce acik" lang="en-US" data-dil="en">${K(k).en}</b></p>${okunusKutu(k)}<div id="mikYer" role="status"></div>`,alt:''});
  S.k=k;S.deneme=0;if(D.v.ayar.mik)Mikrofon.hazirla().catch(()=>{});
  altYaz(mikDugme()+`<div class="ikiDg">${dg('enDinle','Dinle','ses','ikincil')}${dg('mikGec','Geç','ileri','ikincil')}</div>`);
  soyle([...az('tr.mik_calis',2),enId(k),700,enId(k,true)],{sonra:()=>parlat('.mik')});
}
// İlk kullanımda ne olacağı düz sözlerle anlatılır; telefonun izin sorusu ancak ondan sonra gelir.
function mikSor(){
  $('#ana').classList.add('mikDar');
  altYaz(`<div class="mikIzin"><span class="mikTop">${svg('mikrofon')}</span><b>Seni dinleyeyim mi?</b><p>Telefon mikrofon izni soracak. ${/Android/.test(navigator.userAgent)?'En üstteki düğmeye dokun.':'“İzin Ver” yazısına dokun.'}</p><p class="guven">${svg('kilit')}<span>Sesin bu telefonda kalır. Kaydedilmez, kimseye gönderilmez.</span></p>${window.CANLI?'<p>İlk seferde 30 MB iner. Wi-Fi varsa daha iyi olur.</p>':''}</div>`+ana('mikKabul','Tamam, dinle','mikrofon')+dg('mikRed','Mikrofonsuz devam et','ses','ikincil'));
  soyle(['tr.mik_davet'],{zorla:true});
}
// Ayarlar → Mikrofon: telefon beni duyuyor mu? Söz değerlendirilmez, kayıt değişmez, motor yüklenmez.
function mikDene(){
  ekran('mikDene',{tablo:'evde',ust:sadeUst(),icerik:`<h1>Mikrofonu dene</h1><div class="foto">${resim('hello')}</div><p class="soyleAd"><b lang="tr">Düğmeye dokun, sonra “merhaba” de.</b></p><div id="mikYer" role="status"></div>`,alt:mikDugme('Mikrofonu dene')+dg('mikDeneBitir','Ayarlara dön','geri','ikincil')});
  S.k='hello';mikSigdir();soyle(['tr.mikd_basla'],{zorla:true,sonra:()=>parlat('.mik')});
}
const MIKD={iyi:['iyi','tamam','Seni çok iyi duyuyorum.',''],az:['yakin','ses','Sesin az geliyor.','Telefonu biraz yaklaştır.'],gurultu:['yakin','kulak','Seni duyuyorum.','Ama burası gürültülü. Sessiz bir yer daha iyi olur.'],sessiz:['','mikrofon','Sesini duyamadım.','Telefonu biraz yaklaştır.']};
function mikDeneSonuc(r){
  const a=!r.konustu?'sessiz':r.ortam.gurultulu?'gurultu':r.ortam.az?'az':'iyi',[c,ik,b,not]=MIKD[a];S.sonuc=a;$('.soyleAd')?.remove();$('#ana').classList.add('mikDar');
  $('#mikYer').innerHTML=`<div class="mikSonuc ${c}">${svg(ik)}<b>${b}</b>${not?`<span>${not}</span>`:''}</div>`;
  altYaz(a==='iyi'?ana('mikDeneBitir','Tamam','tamam')+dg('mikBasla','Bir daha dene','mikrofon','ikincil'):mikDugme('Bir daha dene')+dg('mikDeneBitir','Ayarlara dön','geri','ikincil'));
  if(a==='iyi')Ses.tin();soyle([...(a==='iyi'?[450]:[]),a==='sessiz'?'tr.mik_sessiz':'tr.mikd_'+a],{zorla:true});mikSigdir();
}
async function mikBasla(){
  if(S.dinliyor)return;
  if(D.v.ayar.mik===undefined){mikSor();return;}
  Ses.sus();const n=S,k=S.k,alt=$('#alt').innerHTML,yer=$('#mikYer');S.dinliyor=true;$('#ana').inert=true;$('#ana').classList.add('mikDar');document.body.dataset.dinler='1';
  const birak=()=>{if(S===n){$('#ana').inert=false;$('#ana').classList.remove('mikDar');}n.dinliyor=false;delete document.body.dataset.dinler;};
  yer.innerHTML='';
  const durum=(yazi,dugme='')=>{if(S!==n)return;$('#alt').innerHTML=`<div class="mikDinler"><div class="mikSira">${dugme?DALGA:''}<span class="mikTop"><i></i>${svg('mikrofon')}</span>${dugme?DALGA:''}</div><b role="status">${yazi}</b></div>${dugme}`;mikSigdir();};
  const dene=sayfa==='mikDene';
  try{
    durum('Hazırlanıyor…');
    const yuk=dene?0:Mikrofon.hazirla(y=>{if(S===n&&!S.duyuyor){const b=$('.mikDinler b');if(b)b.textContent=`Hazırlanıyor… yüzde ${y}`;}});
    await yuk;if(S!==n)return birak();durum('Mikrofon açılıyor…');
    const soz=!dene&&K(k).en.includes(' '),iz=Array(6).fill(0);
    const r=await Mikrofon.dinle({soz,
      basladi(){n.duyuyor=true;durum('Seni dinliyorum. Şimdi söyle.',dg('mikBitti','Söyledim','tamam','ikincil'));},
      seviye(x,duydu){                       // Dalga büyüdükçe ve yazı değişince öğrenci duyulduğunu görür.
        if(S!==n)return;const i=$('.mikTop i');if(!i)return;const g=Math.sqrt(x);i.style.transform=`scale(${(1+g*.6).toFixed(2)})`;iz.unshift(g);iz.pop();
        $$('.mikDalga').forEach((d,y)=>[...d.children].forEach((c,j)=>c.style.transform=`scaleY(${Math.max(.12,Math.min(1,iz[y?j:5-j]*1.15)).toFixed(2)})`));
        if(duydu&&!n.duydu){n.duydu=true;const b=$('.mikDinler b');b.textContent='Seni duyuyorum.';b.classList.add('duydu');}}});
    n.duyuyor=n.duydu=false;if(S!==n)return birak();
    if(dene){birak();mikDeneSonuc(r);return;}
    n.gurultulu=!!r.ortam?.gurultulu;if(!r.konustu){birak();mikSonuc('sessiz');return;}
    durum('Bakıyorum…');const c=await Mikrofon.degerlendir(r.ses,K(k),D.gruplar.flatMap(g=>g.kelimeler));
    birak();if(S===n){S.duyulan=c;mikSonuc(c.karar);}
  }catch(h){
    n.duyuyor=n.duydu=false;birak();if(S!==n)return;
    if(/iptal/.test(h.message)){$('#alt').innerHTML=alt;mikSigdir();return;}
    const izin=/NotAllowed|Permission|Security/.test(h.name),yok=/NotFound|NotReadable|Overconstrained/.test(h.name);
    yer.innerHTML=`<div class="mikSonuc">${svg('mikrofon')}<b>${izin?'Mikrofon izni kapalı.':yok?'Mikrofon açılamadı.':'Dinleme şu an açılamadı.'}</b><span>${izin?`Telefonun ayarlarından açabilirsin. ${dene?'':'Şimdi mikrofonsuz devam edelim.'}`:dene?'Biraz sonra yine dene.':'Mikrofonsuz devam edelim. Sonra yine deneriz.'}</span></div>`;
    $('#ana').classList.add('mikDar');if(izin){delete D.v.ayar.mik;D.kaydet();}
    altYaz(dene?ana('mikDeneBitir','Ayarlara dön','geri'):sayfa==='soyle'?ana('soyledim','Devam et'):ana('mikGec','Devam et'));mikSigdir();
  }
}
const DALGA='<span class="mikDalga" aria-hidden="true">'+'<i></i>'.repeat(6)+'</span>';
const MIK={dogru:['iyi','tamam','Doğru söyledin!',''],yakin:['yakin','tekrar','Çok yaklaştın.','Bir daha dinle, sonra yine söyle.'],olmadi:['','kulak','Tam anlayamadım.','Önce birlikte dinleyelim.'],sessiz:['','mikrofon','Sesini duyamadım.','Telefonu biraz yaklaştır.']};
// Kalıpta duyulan kelimeler işaretlenir. Dönen: işaret kondu mu?
function kelimeIsaretle(k,duyulan){
  const y=$('.soyleAd .ingilizce'),w=K(k).en.split(' ');y.textContent=K(k).en;if(!duyulan||w.length<2||!duyulan.some(Boolean)||duyulan.every(Boolean))return false;
  let i=0;y.innerHTML=w.map(x=>{const n=Kulak.sade(x).split(' ').length,v=duyulan.slice(i,i+n).every(Boolean);i+=n;return v?`<span class="duyuldu">${x}${svg('tamam')}</span>`:`<span>${x}</span>`;}).join(' ');return true;
}
function mikSonuc(r){
  const k=S.k,ders=sayfa==='soyle',[c,ik,b,not]=MIK[r];if(r!=='sessiz')S.deneme++;
  const yeter=r!=='dogru'&&S.deneme>=3;sozAc();                   // Üç denemeden sonra ısrar edilmez.
  const isaret=kelimeIsaretle(k,r==='yakin'||r==='olmadi'?S.duyulan?.kelime:null),gurultu=!isaret&&!yeter&&S.gurultulu&&(r==='olmadi'||r==='yakin');
  $('#mikYer').innerHTML=`<div class="mikSonuc ${c}">${svg(ik)}<b>${isaret?'Bir kısmını duydum.':b}</b>${not?`<span>${yeter?'Güzel çalıştın. Sonra yine deneriz.':isaret?'İşaretli kelimeleri duydum. Hepsini bir daha dinle.':gurultu?'Burası biraz gürültülü. Telefonu ağzına yaklaştır.':not}</span>`:''}</div>`;
  D.agizdan(k,r==='dogru');S.sonuc=r;if(r!=='dogru')$('#ana').classList.add('mikDar');
  if(r==='dogru'){
    if(ders)D.soyledi(true);Ses.tin();altYaz(ana(ders?'ilerle':'mikGec','Devam et'));
    soyle([450,...((D.v.duyulan['tr.mik_dogru']||0)<4?az('tr.mik_dogru',4,350):az('tr.mik_dogru2',9,350)),enId(k)],{zorla:true,sonra:devamBekle});
  }else{
    const ileri=ders?'mikBirak':'mikGec';
    altYaz(yeter?ana(ileri,'Devam et')+dg('mikBasla','Bir daha söyle','mikrofon','ikincil'):mikDugme('Bir daha söyle')+dg(ileri,'Devam et','ileri','ikincil'));
    soyle(r==='sessiz'?['tr.mik_sessiz']:yeter?['tr.mik_yeter',400,enId(k)]:[isaret?'tr.mik_isaret':gurultu?'tr.mik_gurultu':'tr.mik_'+r,350,enId(k),700,enId(k,true)],{zorla:true,sonra:()=>yeter?devamBekle():parlat('.mik')});
  }
  mikSigdir();$('#mikYer').scrollIntoView({block:'nearest'});
}

// ---------- Kısa konuşmalar ----------
// Kişi, bulunduğu bölümün bulanık manzarası önünde.
const kisiYer=(c,b)=>sahneResim({yer:c.yer||b,kisi:c.kisi},'','arka');
const kisi=c=>`<img src="${dosya('kisi-'+c.kisi+'.webp')}" alt="" draggable="false">`;
const KADIN=['kadin','komsu','resepsiyon','doktor','nine','torun'];
const enKisi=t=>`en${KADIN.includes(t.kisi||kon.c.kisi)?3:2}.${t.o}.${t.soru?'soru':t.yavas?'yavas':'normal'}`;
let kon=null;
const konYer=()=>{for(let i=kon.i;i>=0;i--)if(kon.c.turlar[i]?.yer)return kon.c.turlar[i].yer;return D.G(kon.c.sonra).bolum;};
function konusmaBasla(id,rol){kon={c:D.konusmalar.find(x=>x.id===id),i:0,yardim:0,rol};if(kon.c.gun&&!rol)kon.i=D.v.gunYer[id]||0;
  resimAc([...new Set(['arka-'+konYer(),...kon.c.turlar.filter(t=>t.yer).map(t=>'arka-'+t.yer)]),...kon.c.turlar.flatMap(t=>[...(t.yer?['manzara-'+t.yer]:[]),'kisi-'+(t.kisi||kon.c.kisi),...[t.sen,t.anla,t.yanlis].filter(Boolean).map(k=>k+'-1')])]);konusma(true);}
function balonlar(n){let b=n;while(b&&!kon.c.turlar[b-1].yer)b--;return kon.c.turlar.slice(b,n).filter(t=>t.o||t.sen).slice(-1).map(t=>{const k=t.o||t.sen;return `<div class="soz ${t.o?'':'ben'}"><b lang="en-US">${K(k).en}${t.soru?'?':''}</b><small>${K(k).tr}</small></div>`;}).join('');}
function konusma(ilk){
  const c=kon.c,t=c.turlar[kon.i];
  if(!t){konusmaSon();return;}
  if(kon.rol&&t.anla){kon.i++;konusma();return;}
  const l='tr.kon.'+c.id+'.'+kon.i,bas=ilk&&!t.yer?az(kon.rol?'tr.rol_basla':'tr.kon_basla',2):[],ust=dg('geri','Geri','geri','ust-dg')+`<span class="orta konYol"><i style="width:${Math.round(kon.i/c.turlar.length*100)}%"></i></span>`+'<span class="ust-dg bosluk"></span>';
  if(t.yer){gunSahne(t,l,ust);return;}
  const kim=t.kisi?t:c;
  if(t.o){
    ekran('konusma',{ust,tablo:konYer(),icerik:`<div class="konKisi">${kisiYer(kim,konYer())}</div><div class="balonlar">${balonlar(kon.i)}<div class="soz yeniSoz"><b lang="en-US" data-dil="en">${K(t.o).en}${t.soru?'?':''}</b><small hidden>${K(t.o).tr}</small></div></div><p class="satir">${t.tr}</p>`,
      alt:ana('konIleri','Devam et','ileri',sessiz()?'':'disabled data-bekle')+dg('konDinle','Bir daha dinle','ses','ikincil')});
    S.bekleyen=true;S.liste=[enKisi(t),500];
    const sonraki=c.turlar[kon.i+1];if(!(sonraki&&sonraki.anla))$('.yeniSoz small').hidden=false;else $('.yeniSoz b').textContent='…';
    soyle([...bas,l,500,enKisi(t),900,enKisi(t)],{sonra:()=>{$$('[data-bekle]').forEach(b=>{b.disabled=false;});devamBekle();}});
    if(sessiz()&&sonraki&&sonraki.anla){$('.yeniSoz b').textContent=K(t.o).en;}
    return;
  }
  if(kon.rol){                          // Rol yapma: seçenek yok. Önce kendin söylersin, sonra doğrusunu dinlersin. Ölçüm yok.
    ekran('konusma',{ust,tablo:konYer(),icerik:`<div class="konKisi kucukK">${kisiYer(kim,konYer())}</div><div class="balonlar">${balonlar(kon.i)}<div class="soz ben rolSoz"><b lang="en-US" data-dil="en">Sıra sende</b><small>${K(t.sen).tr}</small></div></div><p class="satir gorev">${t.tr}</p>`,
      alt:ana('rolAc','Söyledim, dinleyelim','ses')+dg('rolAc','Hatırlat','ipucu','ikincil')});
    S.k=t.sen;S.liste=[l];soyle([...bas,l]);return;
  }
  const dogru=t.sen||t.anla,sec=(kon.sira&&kon.siraI===kon.i)?kon.sira:Math.random()<.5?[dogru,t.yanlis]:[t.yanlis,dogru];kon.sira=sec;kon.siraI=kon.i;
  ekran('konusma',{ust,tablo:konYer(),icerik:`<div class="konKisi kucukK">${kisiYer(kim,konYer())}</div><div class="balonlar">${t.anla?'':balonlar(kon.i)}</div><p class="satir gorev">${t.tr}</p><div class="secenekler n2 yazili">${sec.map(k=>`<button type="button" class="secenek" data-is="konSec" data-k="${k}">${resim(k)}<span class="alt">${K(k).tr}</span></button>`).join('')}</div>`,
    alt:`<div class="uclu alt2">${sessiz()?'':dg('konDinle',t.anla?'Bir daha dinle':'Yeniden anlat','ses','yan')}${dg('konYardim','Yardım et','ipucu','yan')}</div>`});
  sigdir();const once=c.turlar[kon.i-1];S.liste=t.anla?[enKisi(once),500,l]:[l];
  soyle([...bas,l,...(t.sen&&!kon.anlatildi?[400,...az('tr.kon_sec',2)]:[])]);if(t.sen)kon.anlatildi=true;
}
// Küçük ekran veya büyük yazı: seçenekler kaydırmadan görünsün diye süsler sırayla çekilir.
function sigdir(){
  const a=$('#ana'),r=a.querySelector('.buyukS');
  if(r){r.style.height='';r.hidden=false;const t=a.scrollHeight-a.clientHeight;if(t>0){const y=r.offsetHeight-t-2;if(y<56)r.hidden=true;else r.style.height=y+'px';}return;}   // Anlatım hep tam okunsun.
  if(['dinlet','radyo'].includes(sayfa)||$('#netmi')){       // Okunuş ve İngilizcesi yarım kalmasın: yer yetmezse resim küçülür.
    const f=a.querySelector('.foto'),fazla=()=>a.scrollHeight-a.clientHeight;if(!f)return;a.classList.remove('sik','sik2');f.style.width='';
    for(const c of sayfa==='tanit'?['']:['','sik','sik2']){if(c)a.classList.add(c);f.style.width='';const t=fazla();if(t<=0)return;f.style.width=Math.max(64,f.offsetWidth-t-2)+'px';if(fazla()<=0)return;}return;
  }
  for(const c of ['dar1','dar2','dar3','dar4']){const b=$$('[data-is=konSec],[data-is=yaziSec]').pop();if(!b||b.getBoundingClientRect().bottom<=a.getBoundingClientRect().bottom)return;a.classList.add(c);}
}
function rolAc(){
  const k=S.k;$('.rolSoz b').textContent=K(k).en;$('.rolSoz').classList.add('acildi');$('.rolSoz').insertAdjacentHTML('afterend',okunusKutu(k));$('.gorev').remove();altYaz(ana('konIleri','Devam et'));soyle([enId(k),900,enId(k)],{zorla:true,sonra:devamBekle});
}
function konIleri(){kon.i++;konusma();}
function konYardim(sallanan){
  const t=kon.c.turlar[kon.i],k=t.sen||t.anla;if(S.bitti)return;kon.yardim++;if(sallanan)sallanan.classList.add('salla');
  $$('[data-is=konSec]').forEach(x=>{x.classList.toggle('isik',x.dataset.k===k);x.classList.toggle('soluk',x.dataset.k!==k);});
  soyle(['tr.'+k+'.yardim',350,enId(k),400,'tr.kon_isikli'],{zorla:true});
}
function konSec(k,b){
  const t=kon.c.turlar[kon.i],d=t.sen||t.anla;if(S.bitti)return;
  if(k!==d){konYardim(b);return;}
  S.bitti=true;b.classList.remove('isik');b.classList.add('dogru');b.insertAdjacentHTML('beforeend',`<i class="rozet">${svg('tamam')}</i>`);$$('[data-is=konSec]').forEach(x=>{x.disabled=true;});
  altYaz(ana('konIleri','Devam et'));
  if(!sessiz()&&t.sen)Ses.tin();
  soyle(t.sen?[500,enId(k),900,...(kon.soyledi?[]:az('tr.kon_sen',2,500)),enId(k),1100]:['tr.'+k+'.dogru',350,enId(k)],{sonra:devamBekle});kon.soyledi=true;
}
function konusmaSon(){
  const c=kon.c;D.konusmaBitti(c.id);
  ekran('konusmaSon',{ust:'<span class="orta"></span>',icerik:`<h1>${c.gun?'Koca bir gün geçirdin.':'Konuşmayı tamamladın.'}</h1>${c.gun?'<p class="satir">Bunların hepsini sen söyledin.</p>':`<div class="konKisi kucukK">${kisi(c)}</div>`}<div class="balonlar hepsi">${c.turlar.filter(t=>(t.o&&!c.gun)||t.sen).map((t,i)=>{const k=t.o||t.sen;return `<button type="button" class="soz ${t.o?'':'ben'}" data-is="konSoz" data-ses="${t.o?enKisi(t):enId(k)}"><b lang="en-US">${K(k).en}${t.soru?'?':''}</b><small>${K(k).tr}</small></button>`;}).join('')}</div>`,
    alt:ana('konTamam','Tamam','tamam')+`<div class="altIki">${kon.rol||sessiz()?'':dg('konRol','Şimdi sen konuş','konus','ikincil')}${dg('konBastan','Baştan dinle','ses','ikincil')}</div>`});
  soyle([kon.rol?'tr.rol_bitti':c.gun?'tr.gun_bitti':'tr.kon_bitti',...(kon.rol?[]:[400,...az('tr.rol_davet',2)])]);
}
async function konBastan(){
  const n=S;$$('.soz').forEach(x=>x.classList.remove('okunan'));
  for(const b of $$('.hepsi .soz')){if(S!==n)return;b.classList.add('okunan');b.scrollIntoView({block:'nearest'});const r=await Ses.cal([b.dataset.ses,500]);b.classList.remove('okunan');if(!r.ok){if(!r.kesildi&&S===n)sesSorunu();return;}}
}

// ---------- Başka çalışmalar ----------
function konusmalar(){
  const l=D.konusmalar.filter(c=>D.konusmaHazir(c)),yer=c=>D.G(c.sonra).bolum;
  const kutu=c=>`<button type="button" class="konKart${c.gun?' gunKart':''}" data-is="${c.gun?'konAc':'konusma'}" data-g="${c.id}"><img class="konManzara" src="${dosya('manzara-'+yer(c)+'.webp')}" alt="" loading="lazy" draggable="false"><span class="konYuz">${kisi(c)}</span>${rozetli(v_kon(c))}<b>${c.gun?'<small>Hayattan bir gün</small>':''}${c.ad}</b></button>`;
  ekran('konusmalar',{ust:dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:`${afis('Konuşmalar','gunduz')}${IC.kisimlar.map(k=>{const x=l.filter(c=>k.bolumler.includes(yer(c)));return x.length?`<section class="calKisim"><h2>${k.ad}</h2><div class="konKartlar">${x.map(kutu).join('')}</div></section>`:'';}).join('')}`});
}
// b verilirse yalnızca o bölümün öğrenilmiş sözleri çalar.
async function radyo(b,bas=0){
  const l=b?bolumGrup(b).flatMap(g=>g.kelimeler.map(w=>w.id)).filter(D.biliyor):D.dinlenecek(10),don=b?['bolum',`data-b="${b}"`]:['ev',''];radyo.b=b;
  if(l.length<1){isler[don[0]]({dataset:{b}});return;}
  ekran('radyo',{tablo:b,ust:dg('geri','Geri','geri','ust-dg')+'<span class="orta"></span>',icerik:'<div id="rad"></div>',alt:ana('radyoDur','Durdur','sessiz')});
  const n=S;uyanik(true);S.duruyor=false;
  const goster=k=>{const d=$('#rad');if(d)d.innerHTML=`<div class="foto">${resim(k,Math.random()<.5?1:2)}</div><p class="soyleAd"><b>${K(k).tr}</b><b class="ingilizce acik" lang="en-US" data-dil="en">${K(k).en}</b></p>`;sigdir();};
  goster(l[bas]||l[0]);S.sira=bas;const cal=async x=>{const r=await Ses.cal(x);if(S!==n)return false;if(!r.ok&&!r.kesildi)sesSorunu();return r.ok;};
  if(!await cal([...(bas?[]:az('tr.radyo',2,800)),300]))return;
  for(const [i,k] of l.entries()){if(i<bas)continue;S.sira=i;goster(k);if(!await cal(['tr.'+k+'.ad',900,enId(k),2200,enId(k,true),1800,enId(k),1500]))return;}
  uyanik(false);$('#alt').innerHTML=(b?ana('bolumDinle','Bir daha dinle','oynat',don[1]):ana('radyo','Bir daha dinle','oynat'))+dg('ev','Ana ekran','ev','ikincil');
  cal(['tr.radyo_bitti']);
}
let yz=null;
function yaziCalis(){yz={l:D.yaziSorulari(),i:0};if(!yz.l.length){isler.calisma();return;}yazi();}
function yazi(){
  const q=yz.l[yz.i];
  if(!q){ekran('yaziSon',{ust:sadeUst(),icerik:`<h1>Yazılara baktık.</h1><div class="ikili n3">${yz.l.map(x=>x.k).slice(0,6).map(k=>`<button type="button" class="albumKart" data-is="albumDinle" data-k="${k}">${resim(k)}<span lang="en-US">${K(k).en}</span></button>`).join('')}</div>`,alt:ana('ev','Tamam','tamam')+dg('yaziCalis','Bir daha','tekrar','ikincil')});soyle(['tr.yazi_bitti']);return;}
  ekran('yazi',{ust:dg('geri','Geri','geri','ust-dg')+noktalar(yz.i,yz.l.length)+'<span class="ust-dg bosluk"></span>',icerik:`<div class="foto orta">${resim(q.k)}</div><div class="yazilar">${q.secenek.map(k=>`<button type="button" class="yaziSec" data-is="yaziSec" data-k="${k}" lang="en-US">${K(k).en}</button>`).join('')}</div>`,alt:sessiz()?'':dg('yaziDinle','Bir daha dinle','ses','ikincil')});
  sigdir();S.k=q.k;soyle([...(yz.i?[]:az('tr.yazi',2)),enId(q.k)]);
}
function yaziSec(k,b){
  const q=yz.l[yz.i];if(S.bitti)return;
  if(k!==q.k){S.yardim=true;b.classList.add('salla');$(`[data-k="${q.k}"]`).classList.add('isik');soyle(['tr.yazi_yardim',300,enId(q.k)],{zorla:true});return;}
  S.bitti=true;b.classList.remove('isik');b.classList.add('dogru');$$('.yaziSec').forEach(x=>{x.disabled=true;});if(!S.yardim&&!q.bildi){q.bildi=true;D.yaziBildi(k);}
  altYaz(ana('yaziIleri','Devam et'));if(!sessiz())Ses.tin();soyle([...az('tr.yazi_dogru',1),500,enId(k)],{sonra:devamBekle});
}

// ---------- Telefona ekleme (yalnızca canlı adreste) ----------
// iPhone'da Safari uzun süre açılmayan sitelerin kaydını silebilir; ana ekrana eklenen uygulamada bu olmaz.
const elma=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const telefon=elma||/Android/.test(navigator.userAgent);
const eklenebilir=()=>!!window.CANLI&&telefon&&!deneme&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches;
let kurSor=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();kurSor=e;});
function telefonaEkle(){
  const adim=elma?[['<path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/>','Paylaş düğmesine dokun. Göremezsen önce üç noktaya dokun.'],['<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>','“Ana Ekrana Ekle” yazısına dokun.'],['<path d="m4 12 5 5L20 6"/>','Sağ üstteki “Ekle” yazısına dokun.']]
    :[['<circle cx="12" cy="5" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="12" cy="19" r="1.500"/>','Sağ üstteki üç noktaya dokun.'],['<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>','“Ana ekrana ekle” yazısına dokun.'],['<path d="m4 12 5 5L20 6"/>','“Yükle” veya “Ekle” yazısına dokun.']];
  ekran('telefonaEkle',{ust:sadeUst(),icerik:`${afis('Telefonuna ekle','telefon')}<p class="satir">Sonra resmine dokunup açarsın.</p>${kurSor?'':`<ol class="ekleAdim">${adim.map(([i,y],n)=>`<li><span class="calIk"><svg class="ik" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${i}</svg></span><b>${n+1}. ${y}</b></li>`).join('')}</ol>`}${elma&&Object.keys(D.v.kelime).length?'<p class="satir">Eklenen uygulama baştan başlar. Buradaki kayıt burada kalır.</p>':''}`,
    alt:kurSor?ana('ekleSimdi','Telefonuma ekle','tamam'):ana('ev','Tamam','tamam')});
}
async function ekleSimdi(){const k=kurSor;kurSor=null;if(k){try{await k.prompt();await k.userChoice;}catch{}}ev();}

// ---------- Ayarlar ----------
const AYIK={mik:['mikrofon','#0b5a47'],sessiz:['resim','#2f6fd0'],oto:['konus','#006f56'],cok:['tekrar','#b4530a'],sakin:['yavas','#6b48c0'],kontrast:['ampul','#3a3a3f']};
function anahtar(ad,yazi,acik,not=''){return `<button type="button" class="anahtar" role="switch" aria-checked="${acik}" data-is="ayarDegis" data-ad="${ad}">${AYIK[ad]?`<span class="ayIk" style="--a:${AYIK[ad][1]}">${svg(AYIK[ad][0])}</span>`:''}<span><b>${yazi}</b>${not?`<small>${not}</small>`:''}</span><i></i></button>`;}
function ayar(){
  const a=D.v.ayar;
  ekran('ayar',{ust:sadeUst(),icerik:`${afis('Ayarlar','evde')}
    <section class="kutu"><h2>Sesleri dene</h2><div class="uclu">${dg('denemeTr','Türkçe','ses','yan')}${dg('denemeEn','İngilizce','ses','yan')}${Mikrofon.destek()?dg('mikDene','Mikrofon','mikrofon','yan'):''}</div><p id="ayarSonuc" role="status"></p></section>
    <section class="kutu"><h2>Yazı boyutu</h2><div class="uclu" role="group">${[[1,'Normal'],[1.2,'Büyük'],[1.4,'Çok büyük']].map(([n,y])=>dg('yazi',y,'','yan'+(a.yazi===n?' secili':''),`data-n="${n}" aria-pressed="${a.yazi===n}"`)).join('')}</div></section>
    <section class="kutu">${anahtar('sessiz','Resimlerle çalış',D.v.sessiz,'Ses çalmaz. Dinleme çalışması ayrıca saklanır.')}${anahtar('oto','Öğretmen kendiliğinden konuşsun',a.oto,'Ekran okuyucu kullanıyorsan kapatabilirsin.')}${Mikrofon.destek()?anahtar('mik','Söyleyişimi dinle',a.mik!==false,'Mikrofonla. Sesin bu telefonda kalır, kaydedilmez.'):''}${anahtar('cok','Her seferinde anlat',a.cok,'Öğretmen ne yapacağını her soruda yeniden söyler.')}${anahtar('sakin','Hareketleri azalt',a.sakin)}${anahtar('kontrast','Daha belirgin renkler',a.kontrast)}</section>
    ${Indir.var()?'<section class="kutu" id="indirYer" aria-live="polite"></section>':''}
    ${eklenebilir()?dg('telefonaEkle','Telefonuma ekle','resim','ikincil'):''}
    ${deneme?'':dg('tasi','Kaydımı başka telefona taşı','ileri','ikincil')}
    <details class="kutu"><summary>Kendi cümleni dinle</summary><p>Hazır cümlelerden birini dinle.</p>${[1,2,3].map(n=>dg('ornek',IC.cumleler['ornek'+n],'ses','ikincil',`data-n="${n}"`)).join('')}
      <label for="cumle">Kendi cümleni de yazabilirsin. Bu araç ilk kullanımda internetten ek ses motoru indirir. Dersler internetsiz çalışır.</label><textarea id="cumle" rows="2" maxlength="130" lang="tr" placeholder="Örneğin, bugün neler öğrendik?"></textarea>${dg('cumleDinle','Cümlemi dinle','ses','ikincil')}<p id="cumleSonuc" role="status"></p><progress id="cumleYol" max="100" hidden></progress></details>
    <details class="kutu"><summary>Sesler hakkında</summary><p>Dört ses de (Türkçe öğretmen, İngilizce öğretmen, konuşmalardaki erkek ve kadın) yapay zekâ ile önceden hazırlandı ve uygulamanın içinde. İnternet veya telefonun kendi sesi gerekmez.</p><p>Türkçe öğretmen: EMA Lightning, Canberk Aslan. ONNX uyarlaması ozcancelik. Apache 2.0.</p><p>Amerikan İngilizcesi: Kokoro-82M, hexgrad. ONNX uyarlaması onnx-community. Apache 2.0.</p><p>Yazdığın cümle cihazında kalır. İsteğe bağlı araç: ONNX Runtime Web 1.24.3, Microsoft, MIT.</p></details>
    <details class="kutu"><summary>Söyleyiş dinleme hakkında</summary><p>Söylediğini telefonun içindeki bir program dinler. Ses internete çıkmaz ve saklanmaz. Sonuç bir öğretmenin kulağı kadar kesin değildir; bazen yanılabilir.</p><p>Program: Vosk ve Kaldi, Alpha Cephei. Tarayıcı uyarlaması vosk-browser, Ciaran O'Reilly. İngilizce model: vosk-model-small-en-us-0.15. Hepsi Apache 2.0. Motor ve model bu uygulama için uyarlandı.</p></details>
    <details class="kutu"><summary>Resimler hakkında</summary><p>Uygulamadaki tablolar ünlü ressamların eserleri. Chicago Sanat Enstitüsü bunları herkesin kullanımına açtı.</p><ul class="kaynakList">${IC.kaynaklar.tablo.map(([e,k,y])=>`<li>${kacis(k)}, ${kacis(e)}, ${kacis(y)}</li>`).join('')}</ul><p>Fotoğraflar Wikimedia Commons'tan alındı. Kare biçimde kesildi, bazılarının ışığı ayarlandı. CC BY-SA lisanslı olanların kesilmiş hâli de aynı lisansla paylaşılır. Her fotoğrafın sayfası commons.wikimedia.org adresinde, aşağıdaki adıyla bulunur.</p><ul class="kaynakList">${IC.kaynaklar.foto.map(([a,k,l,u,lu])=>`<li>${kacis(a)}, ${kacis(k)}, ${kacis(l)}${lu?` (${kacis(lu.replace(/^https?:\/\/|\/(deed.*)?$/g,''))})`:''}</li>`).join('')}</ul><p>İnsan, el ve işaret çizimleri: Microsoft Fluent Emoji, MIT.</p></details>
    <details class="kutu"><summary>Uygulamayı deneyen kişi için</summary><p>Beş çalışmayı ve ertesi günü tek tek aç. Gerçek öğrenci kaydı değişmez.</p>${dg('denemeOdasi','Deneme odasını aç','ileri','ikincil')}<p>Uygulama nasıl gidiyor? Kısa bir özet hazırlar. Kendin göndermezsen hiçbir yere gitmez.</p>${dg('ozet','Deneme özetini göster','ileri','ikincil')}</details>`});
  indirYaz();
}
// Canlı adreste: bütün dersleri bir kerede telefona indirir. Ana ekranda bir bölüm sonrası zaten kendiliğinden iner.
let indirOlcu=null;
async function indirYaz(taze=true){
  const y=$('#indirYer');if(!y)return;const d=Indir.durum,mb=b=>Math.max(1,Math.round(b/1e6));
  if(d.tur==='hepsi'||d.tur==='motor'){
    const t=d.tur==='motor'?99:d.top?Math.floor(d.inen/d.top*98):0;
    if(!$('progress',y))y.innerHTML=`<h2>İnternetsiz kullan</h2><p>Dersler telefonuna iniyor. Bu sırada çalışmaya devam edebilirsin.</p><progress max="100"></progress><p class="indirSay"></p>${dg('indirDur','Durdur','dur','ikincil')}`;
    $('progress',y).value=t;const s=`Yüzde ${t}`;if($('.indirSay',y).textContent!==s)$('.indirSay',y).textContent=s;return;}
  if(taze||!indirOlcu){try{indirOlcu=await Indir.bak();}catch{indirOlcu=null;}if(!$('#indirYer')||['hepsi','motor'].includes(Indir.durum.tur))return;}
  const o=indirOlcu,z=$('#indirYer');
  z.innerHTML=`<h2>İnternetsiz kullan</h2>`+(o&&o.tamam?`<p class="indirTamam">${svg('tamam')}<b>Bütün dersler telefonunda.</b></p><p>İnternet kesilse de çalışır.</p>`:
    `<p>${d.hata==='yer'?'Telefonda yer kalmadı. İnen dersler duruyor.':d.hata?'İnternet kesildi. İnen dersler duruyor, kaldığı yerden devam eder.':`Bütün dersleri telefonuna indir, internet kesilse de çalışsın.${o?` ${mb(o.bayt)} MB. Evdeki internetle indirmen iyi olur.`:''}`}</p>${dg('indirHepsi',d.hata?'İndirmeye devam et':'Bütün dersleri indir','ileri','ikincil')}`);
}
Indir.dinle(d=>{if(sayfa==='ayar'&&(d.tur!=='sessiz'))indirYaz(d.tur==='');});
function gorunum(){
  const a=gercekD.v.ayar,r=document.documentElement;
  r.style.setProperty('--olcek',a.yazi);r.classList.toggle('iri',parseFloat(getComputedStyle(r).fontSize)>22);     // Telefonun kendi büyük yazı ayarı da sayılır.
  r.classList.toggle('sakin',!!a.sakin);r.classList.toggle('kontrast',!!a.kontrast);
}
async function cumleDinle(){
  const m=$('#cumle').value.normalize('NFC').replace(/\s+/g,' ').trim(),s=$('#cumleSonuc');
  if(!/[a-zçğıöşüİ]/i.test(m)||/[^a-zA-ZçğıöşüÇĞİÖŞÜ ,.!?'’\-]/.test(m)){s.textContent='Türkçe bir cümle yaz. Sayıları harflerle yazabilirsin.';return;}
  Ses.sus();const M=window.CustomTurkishModel;M.unlock();s.textContent='Hazırlanıyor…';
  const n=S,ok=await M.say(m,.93);if(S!==n)return;
  s.textContent=ok?'Cümlen okundu.':(M.lastError()||'Bu cümle okunamadı.')+' Dersler çalışmaya devam eder.';
}
window.addEventListener('modelstatus',e=>{const y=$('#cumleYol');if(y){y.hidden=!e.detail.msg;y.value=e.detail.progress;}});

// ---------- Deneme odası ----------
function denemeAc(){
  if(!deneme){
    const bellek={};deneme={gun:0};
    deneme.kur=()=>Ders.kur(IC,{oku:k=>bellek[k]??null,yaz:(k,x)=>{bellek[k]=x;}},()=>Date.now()+deneme.gun*86400000);
    D=deneme.kur();D.v.sesOnay=true;D.v.dokundu=true;D.v.ayar=Object.assign({},gercekD.v.ayar);
  }
  if(D.v.aktif)D.birak();denemeOdasi();
}
function ogret(g,n=3){D.G(g).kelimeler.slice(0,n).forEach(w=>{if(!D.v.kelime[w.id]){D.v.kelime[w.id]={goruldu:D.saat(),duzey:0,zaman:new Date(new Date(D.saat()+86400000).setHours(0,0,0,0)).getTime(),zor:0,kendi:1,gorsel:0,yardim:0,sonGun:new Date(D.saat()).setHours(0,0,0,0)};}});}
function denemeOdasi(){
  const g=deneme.grup||'kahvalti';
  ekran('deneme',{ust:dg('denemeKapat','Denemeden çık','geri','ust-dg')+'<span class="orta"></span>',icerik:`<h1>Deneme odası</h1><p>Burada yaptıkların gerçek kayda yazılmaz.</p>
    <label class="secim">Grup <select id="dGrup">${D.gruplar.map(x=>`<option value="${x.id}" ${x.id===g?'selected':''}>${x.ad}</option>`).join('')}</select></label>
    <section class="kutu"><h2>Beş çalışma</h2>${[['dokunus','İlk dokunuş alıştırması'],['tanit0','1. Dokun ve dinle'],['cift','2. İkisini ayırt et'],['kur','3. Masayı hazırla'],['baska','4. Başka resimde tanı'],['soyle','Kendin söyle'],['ertesi','5. Bir gün sonra hatırla']].map(([a,y])=>dg('dAc',y,'oynat','ikincil sol',`data-a="${a}"`)).join('')}</section>
    <section class="kutu"><h2>Konuşmalar ve diğer çalışmalar</h2>${dg('dHepsi','Bütün kelimeleri öğrenilmiş say','tamam','ikincil sol')}${D.konusmalar.map(c=>dg('dKon',c.ad,'konus','ikincil sol',`data-g="${c.id}"`)).join('')}${dg('calisma','Başka çalışma ekranı','radyo','ikincil sol')}</section>
    <section class="kutu"><h2>Test saati: ${new Date(D.saat()).toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})}</h2><div class="uclu">${[1,3,7].map(n=>dg('dGun','+'+n+' gün','','yan',`data-n="${n}"`)).join('')}</div>${dg('ev','Bu saatle ana ekranı aç','ev','ikincil')}${dg('dSifir','Denemeyi sıfırla','tekrar','ikincil')}</section>
    <section class="kutu"><h2>Kelime durumu</h2><table><tr><th>Kelime</th><th>Kendi</th><th>Yardım</th><th>Zor</th><th>Tekrar</th></tr>${Object.entries(D.v.kelime).map(([k,w])=>`<tr><td>${K(k).tr}</td><td>${w.kendi}</td><td>${w.yardim}</td><td>${w.zor}</td><td>${new Date(w.zaman).toLocaleDateString('tr-TR',{day:'numeric',month:'short'})}</td></tr>`).join('')||'<tr><td colspan="5">Henüz kelime yok</td></tr>'}</table></section>`});
}
function dAc(a){
  const g=deneme.grup||'kahvalti';soru.sonAsama='';
  if(a==='dokunus'){dokun();return;}
  if(a==='ertesi'){ogret(g);const z=D.v.kelime[D.G(g).kelimeler[1].id];z.zor=2;z.yardim=2;z.kendi=0;deneme.gun++;Object.values(D.v.kelime).forEach(w=>{w.zaman=Math.min(w.zaman,D.saat());});D.v.son=D.saat()-86400000;D.tekrarBasla(false);ders();return;}
  D.G(g).onkosul.forEach(k=>ogret(grup(k).id));if(['kur','bul'].includes(a)&&!D.G(g).tamam)a='uclu';
  delete D.v.oturumlar[g];D.basla(g);ogret(g,a==='tanit0'?0:a==='cift'?2:3);D.asamaAc(a);ders();
}

// ---------- Olaylar ----------
let ilkDonus=true,nereden='';
// Test ve gün sayfası ana ekrandan da açılır: Geri, gelinen yere döner.
function sayfadanCik(){if(nereden==='ev')ev();else if(nereden==='konusmalar')konusmalar();else bolum(bolum.son);}
function derseGir(a){
  const s=D.v.oturumlar[a],bekledi=ilkDonus||D.saat()-D.v.son>30*60000;ilkDonus=false;
  if(a!=='tekrar'&&s&&bekledi&&!sessiz()&&Object.keys(D.v.kelime).length&&s.asama!=='tanit0'){karsila(a);return;}
  D.devam(a);ders();
}
const isler={
  ev(){ev();},ara(){ara();},bolumler(){bolum.yer=null;bolum();},yerimeDon(){yolaGit($('.durak.simdi'),true);if($('.durak.simdi'))parlat('.durak.simdi .durakResim');},quizAc(b){nereden=sayfa;quizSayfasi(b.dataset.g);},quizBasla(b){soru.sonAsama='';if(D.quizBasla(b.dataset.g))ders();else ev();},quizYeniden(b){D.kapat();isler.quizBasla(b);},quizTamam(b){const g=b.dataset.g;D.kapat();yoldaIlerle('q:'+g);},dersAc(b){const x=sayfa==='dersSayfasi'?bolum.yer.slice(2):'';dersSayfasi(b.dataset.g);dersSayfasi.once=x;},konAc(b){nereden=sayfa;konSayfasi(b.dataset.g);},gunBastan(b){D.gunKaydet(b.dataset.g,0);konusmaBasla(b.dataset.g);},gunAra(){if(YOLDAN.includes(gelis[0])&&nereden==='bolum'){bolum.yer='k:'+kon.c.id;bolum(null,true);}else ev();},bolumSon(b){bolumSon(b.dataset.b);},konTamam(){bitince(D.G(kon.c.sonra).bolum);},ayar(){ayar();},ayarDegis(b){
    const a=b.dataset.ad;if(a==='sessiz')D.sessizMod(!D.v.sessiz);else if(a==='mik'){if(D.v.ayar.mik===false)delete D.v.ayar.mik;else D.v.ayar.mik=false;}else D.v.ayar[a]=!D.v.ayar[a];
    if(D!==gercekD&&a!=='sessiz')gercekD.v.ayar[a]=D.v.ayar[a],gercekD.kaydet();
    D.kaydet();gorunum();b.setAttribute('aria-checked',a==='sessiz'?D.v.sessiz:a==='mik'?D.v.ayar.mik!==false:D.v.ayar[a]);},
  yazi(b){D.v.ayar.yazi=gercekD.v.ayar.yazi=+b.dataset.n;D.kaydet();gercekD.kaydet();gorunum();$$('[data-is=yazi]').forEach(x=>{x.classList.toggle('secili',x===b);x.setAttribute('aria-pressed',x===b);});},
  evResim(){$('.ana').click();},yardimEv,yardimKapat,
  basla(b){ilkDonus=false;const g=b.dataset.g;if(!D.v.dokundu&&g===D.gruplar[0].id){dokun();return;}dersBasla(D.G(g));},
  devam(b){derseGir(b.dataset.g&&D.v.oturumlar[b.dataset.g]?b.dataset.g:D.acik());},
  devamHemen(){D.devam(S.a);ders();},devamTekrar(){ilkDonus=false;D.devam('tekrar');ders();},derseDon(){D.devam(S.a);ders();},
  tekrarla(){ilkDonus=false;if(D.tekrarBasla())ders();else ev();},birazDaha(){D.kapat();if(D.tekrarBasla(false))ders();else ev();},
  bolum(b){bolum(b.dataset.b);},konusmalar,radyo(){isler.dinletBasla();},bolumDinle(b){radyo(b.dataset.b,+b.dataset.i||0);},radyoDur(){Ses.sus();if(radyo.b)bolumSon(radyo.b);else ev();},telefonaEkle,ekleSimdi,lazimSoyle(){soyle([enId(S.k)],{zorla:true});},
  konusma(b){konusmaBasla(b.dataset.g);},konIleri,konDinle(){soyle(S.liste,{zorla:true});},konYardim(){konYardim();},konSec(b){konSec(b.dataset.k,b);},konSoz(b){soyle([b.dataset.ses],{zorla:true});},konBastan,konRol(){konusmaBasla(kon.c.id,true);},rolAc,
  yaziCalis,yaziSec(b){yaziSec(b.dataset.k,b);},yaziDinle(){soyle([enId(S.k)],{zorla:true});},yaziIleri(){yz.i++;yazi();},
  soyledim(){D.soyleAc();soyleSonuc(true);},mikBasla(){mikBasla();},mikKabul(){D.v.ayar.mik=true;D.kaydet();mikBasla();},mikRed(){D.v.ayar.mik=false;D.kaydet();if(sayfa==='soyle')isler.soyledim();else geri();},mikBitti(){Mikrofon.bitir();},mikDene,mikDeneBitir(){ayar();},indirHepsi(){Indir.hepsi();indirYaz();},indirDur(){Indir.dur();},mikBirak(){D.soyledi(false);ilerle();},mikGec(){A.soyletIleri();},soyleIyi(){soyleBitir(true);},soyleOlsun(){soyleBitir(false);},
  yeniDers(){D.kapat();const q=D.siradakiKose(),c=D.siradakiKonusma(),h=D.siradakiHikaye(),g=D.siradakiGrup();if(q)A.koseBasla(q.id);else if(c)konusmaBasla(c.id);else if(h)isler.hikayeAc({dataset:{g:h.id}});else if(g)dersBasla(g);else ev();},
  geri(){geri();},ileriBak(){if(S.i+1<gecmis.length)geriBak(S.i+1);else ders();},ilkDers(){D.basla(D.gruplar[0].id);ders();},yolaDon(){yoldaIlerle(gelis[1]);},
  dokundu,ilerle,duydum,sesTekrar(){denetimCal(true);},sesGelmiyor,sesYeniden(){ders();},resimle(){D.sessizMod(true);ders();},
  sorunTekrar(){sorunuKapat();if(sonListe)soyle(sonListe,{zorla:true,sonra:sayfa==='soru'?bekleyis:null});},sorunResim(){sorunuKapat();D.sessizMod(true);if(D.o())ders();else ev();},
  nesneDinle(){const f=$('.foto');f.classList.remove('buharli');void f.offsetWidth;f.classList.add('buharli');if(!sessiz())soyle([enId(S.k)],{zorla:true});},
  trDinle(){soyle(['tr.'+S.k+'.ad'],{zorla:true});},enDinle(){soyle([enId(S.k)],{zorla:true});},yavas(){soyle([enId(S.k,true)],{zorla:true});},
  okunus(b){                             // Bir kez açılınca sonraki kelimelerde de açık kalır.
    const o=$('.okunus'),acik=o.hidden;o.hidden=!acik;$('.kart').classList.toggle('okAcik',acik);if(acik)$('.ingilizce').classList.add('acik');D.v.ayar.okunus=acik;D.kaydet();b.classList.toggle('secili',acik);b.setAttribute('aria-pressed',acik);
    if(acik){o.scrollIntoView({block:'nearest'});soyle(['tr.'+S.k+'.ipucu',400,enId(S.k),500,enId(S.k,true)],{zorla:true});}},
  okunusDinle(){if(!sessiz())soyle([enId(S.k,true)],{zorla:true});},
  async izle(){
    const f=$('.foto'),e=$('video',f);if(e)e.remove();
    const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('aria-hidden','true');
    let u=dosya(S.k+'.mp4');if(!window.PAKET)try{u=URL.createObjectURL(await(await fetch(u)).blob());}catch{}
    v.src=u;v.onended=()=>setTimeout(()=>v.remove(),1200);v.onerror=()=>v.remove();f.append(v);v.play().catch(()=>v.remove());},
  sec(b){sec(b.dataset.k,b);},soruDinle(){soruDinle();},soruYavas(){soruDinle(true);},yardim(){if(!D.o().soru)return;D.yardim();ipucuGoster();},
  ikisiniTekrarla(){D.asamaAc('cift');ders();},bitir(){const s=D.o(),b=s&&s.tur!=='tekrar'?D.G(s.grup).bolum:null;D.kapat();bitince(b);},
  hepsiniDinle(){soyle(S.ids.flatMap(k=>['tr.'+k+'.ad',350,enId(k),700]),{zorla:true});},
  albumDinle(b){const k=b.dataset.k;b.classList.remove('dikkat');void b.offsetWidth;b.classList.add('dikkat');soyle(['tr.'+k+'.ad',350,enId(k)],{zorla:true});},
  denemeTr(){ayarSes(['tr.ornek1'],'Türkçe ses çaldı.');},denemeEn(){ayarSes(['en.hello.normal',500,'en.water.normal'],'İngilizce ses çaldı.');},
  ornek(b){ayarSes(['tr.ornek'+b.dataset.n],'');},cumleDinle,
  denemeOdasi:denemeAc,denemeKapat(){D=gercekD;deneme=null;ev();},dAc(b){dAc(b.dataset.a);},dGun(b){deneme.gun+=+b.dataset.n;denemeOdasi();},
  dHepsi(){D.gruplar.forEach(g=>{ogret(g.id);D.v.gruplar[g.id]=D.v.gruplar[g.id]||{bitti:1,gorselBitti:0};});D.kaydet();denemeOdasi();},dKon(b){D.gruplar.forEach(g=>ogret(g.id));konusmaBasla(b.dataset.g);},
  dSifir(){const g=deneme.grup;deneme=null;denemeAc();deneme.grup=g;denemeOdasi();}
};
async function ayarSes(l,m){const s=$('#ayarSonuc');s.textContent='';window.CustomTurkishModel&&CustomTurkishModel.stop();const r=await Ses.cal(l);if(r.kesildi||!s.isConnected)return;s.textContent=r.ok?m:'Ses çalınamadı. Telefonun ses düzeyini aç ve yeniden dokun.';}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-is]');
  if(b){if(b.disabled)return;Ses.ac();if(b.dataset.is!=='sorunTekrar')sorunuKapat();gelisYaz(b);isler[b.dataset.is](b);return;}
  if(!e.target.closest('#ana,#alt')||e.target.closest('input,select,textarea,details,label'))return;
  // Boşa dokunma: sakin ve en çok bir kez yönlendir.
  if(sayfa==='dokun'&&!Ses.calan&&!$('.nesne').disabled){Ses.ac();soyle(['tr.dokun_sade'],{zorla:true});}
  if(sayfa==='soru'&&!S.bitti&&!S.uyari&&!Ses.calan){S.uyari=1;parlat('.buyukSes');soyle(['tr.dugme'],{zorla:true,sonra:bekleyis});}
});
document.addEventListener('change',e=>{if(e.target.id==='dGrup')deneme.grup=e.target.value;});
// ---------- Atölye: dersleri tamamlayan çalışmalar ----------
const A=window.Atolye({get D(){return D;},get S(){return S;},get sayfa(){return sayfa;},get isler(){return isler;},set sesBasladi(f){sesBasladi=f;},$,$$,IC,ekran,soyle,dg,ana,svg,resim,dosya,K:k=>D.kelimeler[k],sessiz,okunusKutu,heceler,az,zamanla,devamBekle,kutucuk,rozetli,kacis,enId,sadeUst,geriUst:sadeUst(),sigdir,altYaz,parlat,noktalar,kisi,afis,simge,sakin,cik,resimAc,sesSorunu,uyanik,mikVar,soyletEkran,kapanis,git:x=>isler[x]({dataset:{}})});
Object.assign(isler,A.isler,{koseTamam(){const q=A.kose.q;if(YOLDAN.includes(gelis[0]))yoldaIlerle('s:'+q.id);else if(gelis[0]==='koseListe')isler[q.tur==='ses'?'sesler':'sirlar']();else ev();},hikTamam(){if(YOLDAN.includes(gelis[0]))yoldaIlerle('h:'+A.hik.id);else if(gelis[0]==='hikayeler')isler.hikayeler();else ev();}});
function geri(){
  if($('#sorun')){sorunuKapat();return true;}
  if($('#anlat')){yardimKapat();return true;}
  if(sayfa==='ev'){if(deneme){denemeOdasi();return true;}return false;}
  const yap={
    tanit:dersGeri,goster:dersGeri,soru:dersGeri,soyle:dersGeri,mola2:dersGeri,zormola:dersGeri,geriBak:dersGeri,
    dokun:cik,bolumAc:cik,karsila:cik,sesyok:ders,ara(){D.devam(S.a);ders();},deneme:isler.denemeKapat,
    kapanis:isler.bitir,quizSon(){isler.quizTamam($('[data-is=quizTamam]'));},konusmaSon:isler.konTamam,
    konusma(){if(kon.i){kon.i--;if(kon.rol&&kon.i&&kon.c.turlar[kon.i].anla)kon.i--;konusma();}else cik();},yazi(){if(yz.i){yz.i--;yazi();}else isler.calisma();},
    dersSayfasi(){if(dersSayfasi.once)dersSayfasi(dersSayfasi.once);else bolum(bolum.son);},konSayfasi:sayfadanCik,quizSayfasi:sayfadanCik,bolumSon(){bolum(bolum.son);},
    mikDene:ayar,radyo:isler.radyoDur,konusmalar:isler.calisma,yaziSon:isler.calisma,...A.geri
  }[sayfa];if(yap){yap();return true;}
  ev();return true;
}
window.geriDon=geri;
window.addEventListener('offline',()=>{if(sayfa==='ayar')indirYaz();});
window.addEventListener('resize',()=>{gorunum();$('#ana').classList.remove('dar1','dar2','dar3');sigdir();albumSigdir();mikSigdir();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&geri())e.preventDefault();});
gorunum();ev();
if(window.CANLI&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if(location.hash==='#deneme')denemeAc();
window.IlkSoz={get D(){return D;},get S(){return S;},get sayfa(){return sayfa;},ev};
})();
