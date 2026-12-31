'use strict';
// Öğrenme mantığı. Ekran, ses ve gerçek saatten bağımsızdır; testler ve deneme odası aynı kodu kullanır.
(function(kok){
const ANAHTAR='ilk-soz-v5', ESKI='ilk-soz-grup-v4', ARALIK=[1,3,7,14,30,60,120], GUN=86400000;
const ASAMALAR=['tanit0','tanit1','cift','mola2','tanit2','uclu','kur','bul','baska','soyle','kapanis'];
const TASINAN=['acil','gunaydin','esya','turkce','cocuklar','kisa','yeter','yanima','tuzbal'];
const SAHNE=['kur','bul'], SORULU=['cift','uclu','kur','bul','baska','soyle'];
// Bardak ile içindeki sıvı aynı soruda karışmasın.
const KARISIR=[['glass','milk'],['glass','tea'],['glass','water'],['woman','mother'],['man','father'],['child','baby'],['tea','tea_p'],['water','water_p'],['coffee','coffee_p'],
  ['cat','two_cats'],['cat','three_cats'],['dog','two_dogs'],['apple','red_apple'],['apple','green_apple'],['bag','red_bag'],['hotel','where_hotel'],['bank','where_bank'],['restroom','where_restroom'],['doctor','medicine'],['doctor','hospital'],['two','two_cats'],['red','red_apple'],['doctor','need_doctor'],['sick','need_doctor'],['water','thirsty'],['drink','thirsty'],['eat','hungry'],['ambulance','hospital'],['ambulance','help'],['boy','child'],['girl','child'],['boy','man'],['girl','woman'],['baby','family'],['mother','family'],['father','family'],['child','family'],['wait','stop'],['wait','wait_p'],['come','come_in'],['go','straight'],['go','bye'],['okay','yes'],['okay','fine'],['more','tea'],['more','more_tea'],['enough','i_full'],['museum','bank'],['money','how_much'],['watch','what_time'],['television','watch_tv'],['umbrella','rain'],['umbrella','its_raining']];
function kur(icerik,depo,saat=()=>Date.now(),rast=Math.random){
  const gruplar=icerik.gruplar, konusmalar=icerik.konusmalar||[], kelimeler={}, grubu={};
  for(const g of gruplar)for(const w of g.kelimeler){kelimeler[w.id]=w;grubu[w.id]=g;}
  const G=id=>gruplar.find(g=>g.id===id);
  const gunBasi=(t,n=0)=>{const d=new Date(t);d.setDate(d.getDate()+n);d.setHours(0,0,0,0);return d.getTime();};
  const bos=()=>({surum:5,sesOnay:false,sessiz:false,dokundu:false,ayar:{yazi:1,sakin:false,kontrast:false,oto:true,okunus:false,cok:false},grup:gruplar[0].id,aktif:null,kelime:{},gruplar:{},oturumlar:{},konusma:{},duyulan:{},bolumBitti:{},bolumAcildi:{},quiz:{},kose:{},hikaye:{},sevdigim:[],gunler:{},kart:{},ben:{},belge:{},gunYer:{},son:0});
  const yeniKelime=t=>({goruldu:t,duzey:0,zaman:gunBasi(t,1),zor:0,kendi:0,gorsel:0,yardim:0,sonGun:gunBasi(t)});
  let v=bos(), kayitli=true;

  function eskiyiTasi(e){
    // 1.3.0 kaydı sıra numarasıyla tutuluyordu. Kalıcı kimliklere taşınır; eski kayıt silinmez.
    const y=bos(), t=saat(), sira=['kahvalti','meyve','hayvan','esya','gok','sofra'];
    if(!e||!Array.isArray(e.units)||e.units.length!==6)return null;
    y.sessiz=!!e.visual;y.sesOnay=!!e.soundOK&&!e.visual;y.grup=sira[e.index]||sira[0];
    e.units.forEach((u,i)=>{
      const g=G(sira[i]),s=u&&u.session;if(!g||!s)return;
      const bitti=u.completed>0||s.step==='done', adim=s.step, basladi=!!s.started||bitti;
      if(!basladi)return;
      y.dokundu=true;
      const n=bitti?3:({intro:s.word+1,pair:2,pause:2,trio:3,scene:3,done:3})[adim]||1;
      g.kelimeler.slice(0,n).forEach((w,j)=>{
        const k=y.kelime[w.id]=yeniKelime(t),zor=Math.max(0,Number((u.weak||[])[j])||0);
        k.zor=Math.min(3,zor);k.yardim=zor;k.sonGun=0;
        if(u.completed>0){k.duzey=zor?0:Math.max(0,Math.min(2,Number(u.level)||0));k.zaman=Number(u.due)||t;k.kendi=1;}
        else k.zaman=t;
      });
      y.gruplar[g.id]={bitti:Number(u.completed)||0,gorselBitti:(adim==='done'&&s.roundVisual)?1:0};
      if(adim!=='done'){
        const as=adim==='intro'?'tanit'+s.word:({pair:'cift',pause:'mola2',trio:'uclu',scene:'kur'})[adim];
        y.oturumlar[g.id]=yeniOturum(g.id,as,y);
      }
    });
    return y;
  }
  function yeniOturum(grup,asama='tanit0'){
    return {tur:'ders',grup,asama,kuyruk:null,soru:null,goster:null,hata:{},birakilan:[],kendi:[],yardimli:[],gorseldi:false,zorMola:null,sonYer:-1,sonK:null};
  }
  function gecerli(d){
    return d&&d.surum===5&&d.kelime&&d.gruplar&&d.oturumlar&&d.ayar&&typeof d.kelime==='object'&&G(d.grup)
      &&Object.values(d.oturumlar).every(o=>o&&(o.tur==='tekrar'||(o.tur==='ders'&&G(o.grup)&&ASAMALAR.includes(o.asama))));
  }
  function yukle(){
    let ham=null;
    try{ham=depo.oku(ANAHTAR);}catch{}
    if(ham){
      try{const d=JSON.parse(ham);if(gecerli(d)){v=Object.assign(bos(),d);v.ayar=Object.assign(bos().ayar,d.ayar);
        // İçerikten çıkarılmış bir kelime kayıtta kalır ama yeni soruya giremez.
        for(const [a,o] of Object.entries(v.oturumlar))if(o.soru&&[o.soru.k,...o.soru.secenek].some(k=>!kelimeler[k]))delete v.oturumlar[a];
        if(v.aktif&&!v.oturumlar[v.aktif])v.aktif=null;
        // Yarım kalan günün sahneleri sürümle kaymış olabilir: en yakın sahne başından sürer.
        for(const [id,i] of Object.entries(v.gunYer)){const c=konusmalar.find(c=>c.id===id),l=c?c.turlar.flatMap((t,j)=>t.yer?[j]:[]):[];if(!l.includes(i)){const y=l.sort((a,b)=>Math.abs(a-i)-Math.abs(b-i))[0];if(y)v.gunYer[id]=y;else delete v.gunYer[id];}}
        return;}}catch{}
      try{depo.yaz(ANAHTAR+'-yedek',ham);}catch{}
    }
    try{const y=eskiyiTasi(JSON.parse(depo.oku(ESKI)));if(y)v=y;}catch{}
  }
  function kaydet(){try{depo.yaz(ANAHTAR,JSON.stringify(v));kayitli=true;}catch{kayitli=false;}}
  const karistir=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rast()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const biliyor=k=>!!v.kelime[k];
  const o=()=>v.aktif?v.oturumlar[v.aktif]:null;
  const taninan=g=>g.kelimeler.filter(w=>biliyor(w.id)).map(w=>w.id);

  function tanit(k){if(!v.kelime[k])v.kelime[k]=yeniKelime(saat());}
  function asamaAc(a){
    const s=o(),g=G(s.grup),ids=g.kelimeler.map(w=>w.id);
    s.asama=a;s.soru=null;s.goster=null;s.soyle=null;s.kuyruk=null;s.hata={};
    const once=(l)=>karistir(l).sort((x,y)=>(v.kelime[y].zor||0)-(v.kelime[x].zor||0));
    let l=null;
    if(a==='cift')l=karistir(ids.slice(0,2));
    if(a==='uclu')l=once(ids);
    if(a==='kur'){l=karistir(ids);s.yerler=karistir(ids);s.tepsi=karistir(ids);s.konan=[];}
    if(a==='bul'){l=once(ids).slice(0,1);let y=karistir(ids);if(s.yerler&&y.join()===s.yerler.join())y=[y[1],y[2],y[0]];s.yerler=y;}
    if(a==='baska')l=once(ids).slice(0,2);
    if(a==='soyle'&&!v.sessiz){s.kuyruk=once(ids.filter(k=>!s.birakilan.includes(k))).slice(0,2).map(k=>({t:'soyle',k}));sonraki();}
    if(l){
      l=l.filter(k=>!s.birakilan.includes(k)||a==='kur');
      s.kuyruk=l.map(k=>({t:'soru',k}));sonraki();
    }
    kaydet();
  }
  function secenekler(k,sade){
    const s=o(),g=grubu[k];
    if(s.tur==='ders'){
      const hep=s.asama==='cift'?g.kelimeler.slice(0,2).map(w=>w.id):g.kelimeler.map(w=>w.id);
      if(sade&&hep.length>2&&!['kur','bul'].includes(s.asama))return [k,karistir(hep.filter(x=>x!==k))[0]];
      return hep;
    }
    // Yalnızca öğrencinin tanıdığı kelimeler seçenek olabilir.
    let d=taninan(g).filter(x=>x!==k);
    if(!d.length)d=Object.keys(v.kelime).filter(x=>kelimeler[x]&&x!==k&&!KARISIR.some(p=>p.includes(x)&&p.includes(k)));
    d=karistir(d);
    return [k,...d.slice(0,sade||v.kelime[k].zor?1:2)];
  }
  function sonraki(){
    const s=o();s.goster=null;s.soru=null;s.soyle=null;
    const n=s.kuyruk&&s.kuyruk.shift();
    if(!n)return false;
    if(n.t==='goster'){s.goster=n.k;return true;}
    if(n.t==='soyle'){s.soyle={k:n.k,acik:false};return true;}
    let sec=karistir(secenekler(n.k,n.sade));
    if(sec.length<2){s.goster=n.k;return true;}
    if(sec.indexOf(n.k)===s.sonYer&&(sec.length>2||rast()<.5))sec.push(sec.shift());
    s.sonYer=sec.indexOf(n.k);
    // Aynı sorudaki bütün resimler aynı türden: farklı duran resim cevabı ele vermesin.
    s.soru={k:n.k,secenek:sec,resim:(s.asama==='baska'||s.tur==='tekrar')?2:1,ipucu:false,yanit:false};
    return true;
  }
  function yardim(){
    const s=o(),q=s&&s.soru;if(!q||q.yanit||q.ipucu)return;
    q.ipucu=true;s.hata[q.k]=(s.hata[q.k]||0)+1;
    if(!s.yardimli.includes(q.k))s.yardimli.push(q.k);
    const w=v.kelime[q.k];w.yardim++;w.zor=Math.min(3,w.zor+1);
    if(!v.sessiz&&s.tur==='tekrar'){w.duzey=Math.max(0,w.duzey-1);w.zaman=gunBasi(saat(),1);w.sonGun=gunBasi(saat());}
    kaydet();
  }
  function basari(k,dinledi){
    const w=v.kelime[k],s=o();
    if(!dinledi){w.gorsel++;s.gorseldi=true;return;}
    w.kendi++;if(!s.kendi.includes(k))s.kendi.push(k);
    if(w.zor>0&&s.yardimli.includes(k)===false)w.zor--;
    const bugun=gunBasi(saat());
    if(bugun>w.sonGun&&w.zaman<=saat()){           // Aynı günkü tekrar, aralığı büyütmez.
      const zorluydu=s.hatirlatilan&&s.hatirlatilan.includes(k);
      if(!zorluydu)w.duzey=Math.min(ARALIK.length-1,w.duzey+1);
      w.zaman=gunBasi(saat(),ARALIK[w.duzey]);w.sonGun=bugun;
    }
  }
  // dinledi: İngilizce ses bu soruda gerçekten sonuna kadar çalındı mı?
  function sec(k,dinledi){
    const s=o(),q=s&&s.soru;if(!q||q.yanit||!q.secenek.includes(k))return null;
    if(k!==q.k){if(q.ipucu)return 'isikli';yardim();return 'yardim';}
    q.yanit=true;
    let tek=false;
    if(s.asama==='kur'){tek=s.tepsi.filter(x=>!s.konan.includes(x)).length===1;s.konan.push(k);}
    if(!q.ipucu&&s.quiz)s.dogru++;
    if(!q.ipucu&&!tek)basari(k,!!dinledi&&!v.sessiz);
    else if(v.sessiz)s.gorseldi=true;
    kaydet();
    return q.ipucu?'birlikte':'dogru';
  }
  function ilerle(){
    const s=o();if(!s)return;
    if(s.quiz){if(s.soru&&!s.soru.yanit)return;if(!sonraki())bitir();kaydet();return;}   // Quiz hep aynı uzunlukta: yardım alınan soru uzatmaz.
    if(s.zorMola){s.zorMola=null;if(!sonraki())bitir();kaydet();return;}
    if(s.soyle){if(!sonraki())bitir();kaydet();return;}
    if(s.goster){
      if(s.tur==='tekrar'){
        const w=v.kelime[s.goster];
        if(!s.kuyruk.some(x=>x.k===s.goster)&&w.zaman<=saat()){w.zaman=gunBasi(saat(),1);}
      }
      if(!sonraki())bitir();kaydet();return;
    }
    if(s.soru){
      if(!s.soru.yanit)return;
      const {k,ipucu}=s.soru,n=s.hata[k]||0;
      if(ipucu&&s.asama!=='kur'){
        if(n>=3){                                    // Sonsuz sınav yok: kelime bırakılır, mola önerilir.
          s.birakilan.push(k);s.kuyruk=s.kuyruk.filter(x=>x.k!==k);s.zorMola=k;s.soru=null;kaydet();return;
        }
        const ek=n>=2?[{t:'goster',k},{t:'soru',k,sade:true}]:[{t:'soru',k}];
        let i=s.kuyruk.findIndex(x=>x.k!==k&&x.t==='soru');
        if(i<0){                                     // Araya tanıdık başka bir soru koy.
          const d=secenekler(k).filter(x=>x!==k&&!s.birakilan.includes(x));
          if(d.length)s.kuyruk.unshift({t:'soru',k:d[Math.floor(rast()*d.length)]});
          i=d.length?0:-1;
        }
        s.kuyruk.splice(i+1,0,...ek);
      }
      if(!sonraki())bitir();kaydet();return;
    }
    if(s.asama.startsWith('tanit')){sonrakiAsama();return;}
    if(s.asama==='mola2'){asamaAc('tanit2');return;}
  }
  function sonrakiAsama(){
    const s=o();let i=ASAMALAR.indexOf(s.asama)+1;
    if(!G(s.grup).tamam)while(SAHNE.includes(ASAMALAR[i]))i++;       // Sahnesi olmayan gruplarda yerleştirme oyunu yok.
    asamaAc(ASAMALAR[i]);
    if(SORULU.includes(s.asama)&&!s.soru&&!s.goster&&!s.soyle)sonrakiAsama();
  }
  function bitir(){
    const s=o();
    if(s.quiz){s.asama='tekrarSon';gunYaz('test');const x=v.quiz[s.quiz]=v.quiz[s.quiz]||{kez:0,yildiz:0};x.kez++;x.yildiz=Math.max(x.yildiz,yildiz(s));return;}
    if(s.tur==='tekrar'){s.asama='tekrarSon';v.ustUste=(v.ustUste||0)+1;gunYaz('tekrar');return;}
    sonrakiAsama();
    if(s.asama==='kapanis'){
      const g=v.gruplar[s.grup]=v.gruplar[s.grup]||{bitti:0,gorselBitti:0};
      if(s.gorseldi)g.gorselBitti++;else g.bitti++;const dk=s.bas?Math.max(1,Math.round((saat()-s.bas)/60000)):0;if(dk&&dk<90&&!g.dk)g.dk=dk;gunYaz('ders');
    }
  }
  function kelimeGoruldu(){            // Ses veya resim gerçekten sunulduğunda çağrılır.
    const s=o();if(s&&s.asama&&s.asama.startsWith('tanit')){tanit(G(s.grup).kelimeler[+s.asama[5]].id);kaydet();}
  }
  function basla(grup){
    v.grup=grup;v.aktif=grup;
    if(!v.oturumlar[grup]||v.oturumlar[grup].asama==='kapanis'){v.oturumlar[grup]=yeniOturum(grup);v.oturumlar[grup].bas=saat();}
    const s=v.oturumlar[grup];
    if(s.kuyruk===null&&SORULU.includes(s.asama))asamaAc(s.asama);
    v.son=saat();kaydet();return s;
  }
  function zamaniGelen(){
    const t=saat();
    return Object.keys(v.kelime).filter(k=>kelimeler[k]&&v.kelime[k].zaman<=t)
      .sort((a,b)=>v.kelime[b].zor-v.kelime[a].zor||v.kelime[a].zaman-v.kelime[b].zaman);
  }
  // Tekrar ile yeni adım sırayla gelir: öğrenci tekrara takılıp günlerce yeni ders görmeden kalmaz.
  // Çok söz birikmişse iki, daha da çoksa üç tekrar üst üste gelir; dördüncüsü önerilmez. Uzun aradan sonra hep tanıdık sözle başlanır.
  function tekrarSirasi(){const n=zamaniGelen().length;return n>0&&(uzunAra()||(v.ustUste||0)<(n>20?3:n>10?2:1));}
  function uzunAra(){return v.son>0&&saat()-v.son>=7*GUN;}
  function tekrarBasla(tekli=uzunAra()){
    let l=zamaniGelen();if(!l.length)return null;
    // Zorlanılan sözler bütün tekrarı kaplamaz: en çok ikisi gelir, kalan yer uzun süredir bekleyenlerin.
    const fazla=l.filter(k=>v.kelime[k].zor>0).slice(2),ilk=l.filter(k=>!fazla.includes(k));
    if(tekli)l=[l.slice().sort((a,b)=>v.kelime[a].zor-v.kelime[b].zor||v.kelime[b].kendi-v.kelime[a].kendi)[0]];
    else{const g=grubu[l[0]].id;l=[...ilk.filter(k=>grubu[k].id===g),...ilk.filter(k=>grubu[k].id!==g),...fazla].slice(0,5);}
    const s=v.oturumlar.tekrar={tur:'tekrar',grup:grubu[l[0]].id,asama:'hatirla',tekli,kuyruk:[],soru:null,goster:null,hata:{},birakilan:[],kendi:[],yardimli:[],hatirlatilan:[],gorseldi:false,zorMola:null,sonYer:-1,kelimeler:l};
    v.aktif='tekrar';
    const zor=l.filter(k=>v.kelime[k].zor>0),kolay=l.filter(k=>!v.kelime[k].zor),q=s.kuyruk;
    zor.forEach((k,i)=>{                 // Önce ipucuyla hatırlat, araya tanıdık soru koy, sonra ipucusuz sor.
      s.hatirlatilan.push(k);q.push({t:'goster',k});
      const ara=kolay.shift()||taninan(grubu[k]).find(x=>x!==k&&!zor.slice(0,i+1).includes(x));
      if(ara)q.push({t:'soru',k:ara});
      q.push({t:'soru',k});
    });
    kolay.forEach(k=>q.push({t:'soru',k}));
    // En iyi bilinen kelimeyi bir de kendisi söylemeyi denesin.
    const iyi=l.filter(k=>!v.kelime[k].zor&&v.kelime[k].kendi>0).sort((a,b)=>v.kelime[b].duzey-v.kelime[a].duzey)[0];
    if(iyi&&!tekli&&!v.sessiz)q.push({t:'soyle',k:iyi});
    v.son=saat();sonraki();kaydet();return s;
  }
  // ---------- Quiz: öğrenilenleri hatırlama durağı ----------
  // Sorular tekrar sorularıyla aynıdır: duyduğunu iki veya üç resimden seç. Süre yok, ders kilitlemez, hep altı soru.
  const bolumler=icerik.bolumler||[], QUIZ=6;
  // Eski sözlerin hatırlandığı duraklar. İlk dördünün kimliği 2.x kayıtlarından gelir, değişmez.
  const DURAK={yolda:'eski_3',pazarda:'eski_6',torun:'eski_torun',carsida:'eski_9',hastane:'eski_hastane',gunum:'eski_gunum',doga:'eski_13',tabela:'eski_tabela'};
  const quizler=bolumler.flatMap((b,i)=>[{id:'q_'+b.id,bolum:b.id,no:i},...(DURAK[b.id]?[{id:DURAK[b.id],bolum:b.id,no:i,eski:true}]:[])]);
  const grupTamam=g=>{const x=v.gruplar[g.id];return !!(x&&(x.bitti||x.gorselBitti));};
  const Q=id=>quizler.find(q=>q.id===id);
  // Bir kez açılmış test açık kalır: bölüme sonradan taşınan ders, kazanılmış yıldızları kilitlemez.
  const quizHazir=q=>(!!v.quiz[q.id]||gruplar.filter(g=>g.bolum===q.bolum).every(grupTamam))&&taninanlar(q).length>=QUIZ;
  function taninanlar(q){const l=bolumler.slice(0,q.no+1).map(b=>b.id);return Object.keys(v.kelime).filter(k=>grubu[k]&&(q.eski?l.includes(grubu[k].bolum):grubu[k].bolum===q.bolum));}
  const yildiz=s=>s.dogru>=QUIZ?3:s.dogru>=QUIZ/2?2:1;
  // Her dersten sırayla birer kelime; zorlananlar ve uzun süredir sorulmayanlar öne gelir.
  function dagit(l,n){
    const d={};karistir(l).sort((a,b)=>v.kelime[b].zor-v.kelime[a].zor||v.kelime[a].sonGun-v.kelime[b].sonGun).forEach(k=>(d[grubu[k].id]=d[grubu[k].id]||[]).push(k));
    const r=[],s=Object.values(d);while(r.length<n&&s.some(x=>x.length))for(const x of s)if(x.length&&r.length<n)r.push(x.shift());return r;
  }
  function quizBasla(id){
    const q=Q(id),yarim=v.oturumlar.quiz;if(!q||!quizHazir(q))return null;
    v.aktif='quiz';
    if(!(yarim&&yarim.quiz===id&&yarim.asama==='hatirla')){
      const eski=q.eski?[]:Object.keys(v.kelime).filter(k=>grubu[k]&&bolumler.findIndex(b=>b.id===grubu[k].bolum)<q.no);
      const e=dagit(eski,2),l=karistir([...dagit(taninanlar(q),QUIZ-e.length),...e]);
      v.oturumlar.quiz={tur:'tekrar',quiz:id,grup:grubu[l[0]].id,asama:'hatirla',tekli:false,selam:true,dogru:0,kuyruk:l.map(k=>({t:'soru',k})),soru:null,goster:null,hata:{},birakilan:[],kendi:[],yardimli:[],hatirlatilan:[],gorseldi:false,zorMola:null,sonYer:-1,kelimeler:l};
      sonraki();
    }
    v.son=saat();kaydet();return o();
  }
  const quizYarim=id=>{const s=v.oturumlar.quiz;return !!(s&&s.quiz===id&&s.asama==='hatirla');};
  // Yalnızca yeni bitirilen bölümün quizi önerilir; atlanırsa bir daha araya girmez, yolda durur.
  function siradakiQuiz(){
    const b=G(v.grup).bolum;if(konusmalar.some(c=>!c.gun&&G(c.sonra).bolum===b&&!v.konusma[c.id]&&konusmaHazir(c)))return null;
    return quizler.find(q=>q.bolum===b&&!v.quiz[q.id]&&quizHazir(q))||null;
  }
  function birak(){v.aktif=null;v.son=saat();kaydet();}
  function kapat(){const a=v.aktif;if(a){delete v.oturumlar[a];v.aktif=null;}v.son=saat();kaydet();}
  function acik(){                        // Yarım kalmış ders
    const l=Object.entries(v.oturumlar).filter(([a,s])=>a!=='quiz'&&s.asama!=='kapanis'&&s.asama!=='tekrarSon');
    return (l.find(([a])=>a===v.grup)||l[0]||[null])[0];
  }
  // Kendi kendine söyleme: öğrencinin kendi beyanı dinleme başarısına karışmaz.
  function soyledi(hatirladi){
    const s=o();if(!s||!s.soyle||s.soyle.bitti)return;s.soyle.bitti=true;const w=v.kelime[s.soyle.k];
    w.soyle=(w.soyle||0)+1;if(hatirladi)w.soyleIyi=(w.soyleIyi||0)+1;kaydet();
  }
  // Mikrofonla söyleyiş ayrı sayılır: tekrar aralığını ve test sonucunu değiştirmez, çünkü telefonun kulağı yanılabilir.
  function agizdan(k,oldu){const w=v.kelime[k];if(!w)return;w.agiz=(w.agiz||0)+1;if(oldu)w.agizIyi=(w.agizIyi||0)+1;kaydet();}
  // Söyleyiş çalışması: yalnız bilinen sözler, önce hiç doğru söylenmemiş kısa olanlar.
  function soyletilecek(n=5){return karistir(Object.keys(v.kelime).filter(k=>kelimeler[k])).sort((a,b)=>(v.kelime[a].agizIyi||0)-(v.kelime[b].agizIyi||0)||kelimeler[a].en.split(' ').length-kelimeler[b].en.split(' ').length).slice(0,n);}
  function soyleAc(){const s=o();if(s&&s.soyle){s.soyle.acik=true;kaydet();}}
  const konusmaKelime=c=>[...new Set(c.turlar.flatMap(t=>[t.o,t.sen,t.anla,t.yanlis].filter(Boolean)))];
  const konusmaHazir=c=>konusmaKelime(c).every(biliyor);
  function siradakiKonusma(){
    return konusmalar.find(c=>!c.gun&&!v.konusma[c.id]&&v.gruplar[c.sonra]&&v.gruplar[c.sonra].bitti&&konusmaHazir(c))||null;
  }
  // Hayattan bir gün: kısmın son bölümü bitince önerilir; atlanırsa yolda durur. Sahne başları kaydedilir, yarım kalan gün oradan sürer.
  function siradakiGun(){const b=G(v.grup).bolum;return konusmalar.find(c=>c.gun&&!v.konusma[c.id]&&G(c.sonra).bolum===b&&grupTamam(G(c.sonra))&&konusmaHazir(c))||null;}
  function gunKaydet(id,i){if(i)v.gunYer[id]=i;else delete v.gunYer[id];kaydet();}
  function konusmaBitti(id){delete v.gunYer[id];v.konusma[id]=(v.konusma[id]||0)+1;v.son=saat();gunYaz('konusma');kaydet();}
  // ---------- Küçük sırlar ve ses köşeleri ----------
  const koseler=icerik.koseler||[], hikayeler=icerik.hikayeler||[], parca=icerik.parca||{};
  const koseKelime=q=>q.adimlar.flatMap(a=>a.k?[a.k]:a.t==='w'?a.l:a.t==='v'?a.l.map(x=>x[0]):[]);
  const koseHazir=q=>koseKelime(q).every(biliyor);
  // Yalnızca çalışılan bölümün köşesi önerilir; atlanırsa yolda bekler, dersi kilitlemez.
  function siradakiKose(){const b=G(v.grup).bolum;return koseler.find(q=>!v.kose[q.id]&&G(q.sonra).bolum===b&&grupTamam(G(q.sonra))&&koseHazir(q)&&!(v.sessiz&&q.tur==='ses'))||null;}
  function koseBitti(id){v.kose[id]=(v.kose[id]||0)+1;v.son=saat();gunYaz('kose');kaydet();}
  const hikayeHazir=c=>!!v.hikaye[c.id]||grupTamam(G(c.sonra));
  // Hikâye, dersi bitince bir kez önerilir; atlanırsa yolda durur. Sesle dinlendiği için sessiz çalışmada önerilmez.
  function siradakiHikaye(){const b=G(v.grup).bolum;return v.sessiz?null:hikayeler.find(c=>!v.hikaye[c.id]&&G(c.sonra).bolum===b&&grupTamam(G(c.sonra)))||null;}
  function hikayeBitti(id){v.hikaye[id]=(v.hikaye[id]||0)+1;v.son=saat();gunYaz('hikaye');kaydet();}
  const cumleler=()=>Object.keys(parca).filter(k=>biliyor(k));
  function cumleSorulari(n=5){return karistir(cumleler()).sort((a,b)=>(v.kelime[a].cumle||0)-(v.kelime[b].cumle||0)).slice(0,n);}
  function cumleBildi(k){if(v.kelime[k]){v.kelime[k].cumle=(v.kelime[k].cumle||0)+1;kaydet();}}
  // Çalışılan günler: yalnızca sevindirmek için. Kaçırılan gün hiçbir yerde eksik olarak gösterilmez.
  const gunAnahtar=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  function gunYaz(is){if(['ders','test','konusma','kose','hikaye'].includes(is))v.ustUste=0;const g=gunAnahtar(saat());(v.gunler[g]=v.gunler[g]||{})[is]=(v.gunler[g][is]||0)+1;}
  const bugun=()=>v.gunler[gunAnahtar(saat())]||{};
  function hafta(){const d=new Date(saat());d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return [0,1,2,3,4,5,6].map(i=>{const x=new Date(d);x.setDate(d.getDate()+i);const a=gunAnahtar(x);return {gun:i,dolu:!!v.gunler[a],bugun:a===gunAnahtar(saat())};});}
  function sevdigim(k){const i=v.sevdigim.indexOf(k);if(i<0)v.sevdigim.unshift(k);else v.sevdigim.splice(i,1);kaydet();return i<0;}
  // Yalnızca dinleme ve yazı çalışması için: önce zamanı yaklaşanlar.
  function dinlenecek(n=10){return Object.keys(v.kelime).filter(k=>kelimeler[k]).sort((a,b)=>v.kelime[a].zaman-v.kelime[b].zaman||v.kelime[b].zor-v.kelime[a].zor).slice(0,n);}
  function yaziSorulari(n=5){
    const hepsi=Object.keys(v.kelime).filter(k=>kelimeler[k]&&!kelimeler[k].en.includes(' '));if(hepsi.length<3)return [];
    return karistir(hepsi).sort((a,b)=>(v.kelime[a].yazi||0)-(v.kelime[b].yazi||0)).slice(0,n)
      .map((k,i)=>({k,secenek:karistir([k,...karistir(hepsi.filter(x=>x!==k&&kelimeler[x].en[0]!==kelimeler[k].en[0]||x!==k&&(v.kelime[k].yazi||0)>1)).slice(0,(v.kelime[k].yazi||0)>1?2:1)])})).filter(q=>q.secenek.length>1);
  }
  function yaziBildi(k){v.kelime[k].yazi=(v.kelime[k].yazi||0)+1;kaydet();}
  const acikMi=g=>g.onkosul.every(biliyor);
  const deneyim=()=>Object.values(v.gruplar).filter(g=>g.bitti).length;     // Uygulamaya alışan öğrenciye daha kısa yönerge.
  // Bitmiş bir bölüme sonradan eklenen ders öğrenciyi geri çekmez: önce süren yol, o ders en sonda gelir. Yolda her zaman açıktır.
  // 3.7.0'da başka bölüme taşınan dersler bunun dışındadır: hiç görülmemişse sırası gelince önerilir, sona kalmaz.
  function siradakiGrup(){const l=gruplar.filter(g=>!(v.gruplar[g.id]&&v.gruplar[g.id].bitti)&&g.onkosul.every(biliyor));return l.find(g=>!v.bolumBitti[g.bolum]||TASINAN.includes(g.id))||l[0]||null;}
  function devam(a){v.aktif=a;const s=o();if(a!=='tekrar'&&a!=='quiz'){v.grup=a;return basla(a);}v.son=saat();kaydet();return s;}
  // Soru ekranına girecek bütün İngilizce daha önce tanıtılmış mı? Test ve ekran bunu denetler.
  function sizinti(){
    const s=o();if(!s)return [];
    const l=[...(s.soru?[s.soru.k,...s.soru.secenek]:[]),...(s.goster?[s.goster]:[]),...(s.soyle?[s.soyle.k]:[])];
    return l.filter(k=>!biliyor(k));
  }
  yukle();
  // Kaydı başka telefona taşıma: sağlık kartı ve kişisel bilgiler dışarı çıkmaz, gelen kayıt da onları değiştirmez.
  function disari(){const d=JSON.parse(JSON.stringify(v));d.kart={};d.ben={};d.aktif=null;d.oturumlar={};return JSON.stringify(d);}
  function gelenOku(ham){try{const d=JSON.parse(ham);return gecerli(d)?{d,soz:Object.keys(d.kelime).filter(k=>kelimeler[k]).length,gun:Object.keys(d.gunler||{}).length}:null;}catch{return null;}}
  function iceri(ham){
    const g=gelenOku(ham);if(!g)return false;const eski=JSON.stringify(v);
    try{depo.yaz(ANAHTAR+'-onceki',eski);}catch{return false;}
    v=Object.assign(bos(),g.d);v.ayar=Object.assign(bos().ayar,JSON.parse(eski).ayar);const e=JSON.parse(eski);v.kart=e.kart||{};v.ben=e.ben||{};v.aktif=null;v.oturumlar={};kaydet();return true;
  }
  return {get v(){return v;},disari,gelenOku,iceri,get kayitli(){return kayitli;},o,G,kelimeler,grubu,gruplar,kaydet,basla,devam,birak,kapat,ilerle,sec,yardim,kelimeGoruldu,
    zamaniGelen,tekrarSirasi,uzunAra,tekrarBasla,acik,siradakiGrup,sizinti,biliyor,asamaAc,saat,konusmalar,bolumler,quizler,Q,quizHazir,quizBasla,quizYarim,siradakiQuiz,yildiz,QUIZ,soyledi,soyleAc,agizdan,soyletilecek,konusmaKelime,konusmaHazir,siradakiKonusma,siradakiGun,gunKaydet,konusmaBitti,koseler,koseHazir,siradakiKose,koseBitti,hikayeler,hikayeHazir,siradakiHikaye,hikayeBitti,parca,cumleler,cumleSorulari,cumleBildi,bugun,hafta,gunYaz,sevdigim,grupTamam,dinlenecek,yaziSorulari,yaziBildi,acikMi,deneyim,
    ozetKelimeler(){const s=o();return s.tur==='tekrar'?s.kelimeler:G(s.grup).kelimeler.filter(w=>biliyor(w.id)).map(w=>w.id);},
    sessizMod(a){v.sessiz=!!a;kaydet();}};
}
const api={kur,ANAHTAR,ESKI,ARALIK,ASAMALAR,KARISIR};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else kok.Ders=api;
})(typeof window!=='undefined'?window:globalThis);
