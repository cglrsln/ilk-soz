'use strict';
// Local inference for EMA Lightning (Canberk Aslan), ONNX conversion by ozcancelik.
// Only for optional, user-typed text outside the packaged course. Model weights and
// runtime code are fetched. Inference and the playback queue run on device.
(function(){
  if(window.CustomTurkishModel)return;
  const native=!!window.IlkSes;
  const rev='13c431db0356b2f7fafb1247cd823ec0d777c820';
  const base=native?location.origin+'/neural/':'https://huggingface.co/ozcancelik/ema-lightning-onnx/resolve/'+rev+'/';
  const ortRoot=native?base:'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/';
  const hashes={
    text:'ad5d4885b5d218f63d976a6e562334ea0194aec54847a6c6482d328e784089f0',
    sound:'958364217360cecaa92dc5ff2170d19f3c9f6995fd5e61241ea4068971a46a59',
    decoder:'396c06a8e5711fd40bfd2c3f4f33851feb2ad07a86485833844e0ae8ff637b17'
  };
  let model=null,loading=null,error='',ctx,playing=null,sequence=0,queue=Promise.resolve();
  const cache=new Map();
  let showProgress=false;
  const status=(msg,progress=0)=>{
    if(showProgress||!msg)window.dispatchEvent(new CustomEvent('modelstatus',{detail:{msg,progress}}));
  };
  const limit=async(p,ms)=>{
    let t;
    try{return await Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(Error('timeout')),ms)})]);}
    finally{clearTimeout(t)}
  };
  async function valid(b,hash){
    if(!b||b.byteLength<64)return false;
    if(!hash){
      try{
        const m=JSON.parse(new TextDecoder().decode(b));
        return m.sample_rate===48000&&m.hop===1920&&m.latent_dim===64&&
          Array.isArray(m.times)&&m.times.length===4&&Array.isArray(m.vocab)&&
          [...'abcçdefgğhıijklmnoöprsştuüvyz ?.!'].every(c=>m.vocab.includes(c));
      }catch(e){return false}
    }
    if(native)return true; // Android verifies all three graph digests before serving them.
    if(!window.crypto||!crypto.subtle)throw Error('secure');
    const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',b));
    return Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join('')===hash;
  }
  async function download(url,hash){
    let store;
    if(!native)try{
      store=await caches.open('ilksoz-ema-'+rev);
      const hit=await store.match(url);
      if(hit){
        const b=await hit.arrayBuffer();
        if(await valid(b,hash))return b;
        await store.delete(url);
      }
    }catch(e){}
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),75000);
    try{
      const r=await fetch(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
      if(!r.ok)throw Error('network');
      const bytes=await r.arrayBuffer();
      if(!(await valid(bytes,hash)))throw Error('invalid');
      if(store)try{await store.put(url,new Response(bytes))}catch(e){}
      return bytes;
    }finally{clearTimeout(timer)}
  }
  async function create(){
    if(typeof WebAssembly==='undefined'||typeof BigInt64Array==='undefined')throw Error('unsupported');
    status('Yazdığın cümle hazırlanıyor…',4);
    const rt=await limit(import(ortRoot+'ort.wasm.min.mjs'),40000);
    rt.env.wasm.numThreads=1;
    rt.env.wasm.proxy=false;
    rt.env.wasm.wasmPaths=ortRoot;
    const meta=JSON.parse(new TextDecoder().decode(await download(base+'meta.json')));
    const net={rt,vocab:new Map(meta.vocab.map((c,i)=>[c,i]))};
    try{
      const tasks=['text','sound','decoder'];
      for(let i=0;i<tasks.length;i++){
        const k=tasks[i];
        status('Yazdığın cümle hazırlanıyor…', [13,44,75][i]);
        const bytes=await download(base+k+'.onnx',hashes[k]);
        net[k]=await limit(rt.InferenceSession.create(new Uint8Array(bytes),
           {executionProviders:['wasm'],graphOptimizationLevel:'all'}),45000);
      }
      status('Öğretmen sesi deneniyor…',96);
      return net;
    }catch(e){
      for(const k of ['text','sound','decoder'])try{if(net[k])await net[k].release()}catch(_){}
      throw e;
    }
  }
  function init(){
    if(model)return Promise.resolve(model);
    if(!loading){
      loading=create().then(net=>{model=net;return net;}).finally(()=>{loading=null});
    }
    return loading;
  }
  function align(sentence,durations,rate){
    // The aligner needs the word index and the position on a shared letter axis
    // for every character and every predicted 40 ms frame.
    const cw=[],fw=[],cg=[],fg=[];
    let offset=0,word=0;
    for(const part of sentence.match(/\S+\s*/g)||[]){
      const width=part.length;
      const seconds=Array.from(durations.slice(offset,offset+width),x=>Math.max(.0001,Number(x)/rate));
      const total=seconds.reduce((a,b)=>a+b,0);
      if(!Number.isFinite(total))throw Error('output');
      const count=Math.max(1,Math.min(250,Math.round(total)));
      let left=0;
      for(const n of seconds){
        cw.push(word);
        cg.push(offset+width*(left+n/2)/total);
        left+=n;
      }
      for(let j=0;j<count;j++){fw.push(word);fg.push(offset+width*j/count)}
      offset+=width;word++;
    }
    if(offset!==sentence.length||!fw.length||fw.length>525)throw Error('output');
    return {cw,fw,cg,fg};
  }
  function normal(n){
    const noise=new Float32Array(n);
    let state=749103;
    const rnd=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return (state+.5)/4294967296};
    for(let i=0;i<n;i+=2){
      const angle=Math.PI*2*rnd(),r=Math.sqrt(-2*Math.log(rnd()));
      noise[i]=r*Math.cos(angle);noise[i+1]=r*Math.sin(angle);
    }
    return noise;
  }
  function prepare(raw,vocab){
    const s=String(raw).normalize('NFC').toLocaleLowerCase('tr-TR')
      .replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim();
    if(!s||s.length>158||!/[a-zçğıöşü]/.test(s)||[...s].some(c=>!vocab.has(c)))throw Error('text');
    return /[?!.]$/.test(s)?s:s+'.';
  }
  async function infer(net,raw,rate,cancelled){
    const s=prepare(raw,net.vocab);
    const used=[];
    const tensor=(type,data,dims)=>{
      const t=new net.rt.Tensor(type,data,dims);used.push(t);return t;
    };
    const ints=x=>tensor('int64',BigInt64Array.from(x,i=>BigInt(i)),[1,x.length]);
    const floats=(x,dims=[1,x.length])=>tensor('float32',x instanceof Float32Array?x:new Float32Array(x),dims);
    const run=async(key,inputs)=>{
      if(cancelled())throw Error('stop');
      const result=await net[key].run(inputs);
      used.push(...Object.values(result));return result;
    };
    try{
      const {h,dur}=await run('text',{ids:ints([...s].map(c=>net.vocab.get(c)))});
      const {cw,fw,cg,fg}=align(s,await dur.getData(),rate);
      const frames=fw.length;
      const {latents}=await run('sound',{h,cw:ints(cw),fw:ints(fw),cg:floats(cg),fg:floats(fg),
        noise:floats(normal(256*frames),[1,4,frames,64])});
      const src=await latents.getData();
      if(src.length!==frames*64)throw Error('output');
      const samples=new Float32Array(1920*frames);
      for(let from=0;from<frames;from+=95){
        const to=Math.min(frames,from+95),a=Math.max(0,from-8),b=Math.min(frames,to+8),size=b-a;
        const channels=new Float32Array(64*size);
        for(let i=a;i<b;i++)for(let ch=0;ch<64;ch++)channels[ch*size+i-a]=src[64*i+ch];
        const out=await run('decoder',{z:floats(channels,[1,64,size])});
        const y=await out.audio.getData();
        if(y.length!==size*1920)throw Error('output');
        samples.set(y.subarray((from-a)*1920,(to-a)*1920),from*1920);
      }
      let peak=0,power=0;
      for(const v of samples){peak=Math.max(peak,Math.abs(v));power+=v*v;}
      if(!Number.isFinite(peak)||power/samples.length<.0000005||samples.length<4800)throw Error('output');
      const gain=Math.min(.93/peak,1.8);
      for(let j=0;j<samples.length;j++)samples[j]*=gain*Math.min(1,j/120,(samples.length-j)/300);
      return samples;
    }finally{for(const x of used)try{x.dispose()}catch(e){}}
  }
  function unlock(){
    try{
      if(!ctx||ctx.state==='closed')ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      return true;
    }catch(e){return false}
  }
  function stop(){
    sequence++;
    showProgress=false;
    if(playing)playing.stop();
    status('');
  }
  function output(samples){
    return new Promise(resolve=>{
      const b=ctx.createBuffer(1,samples.length,48000);b.copyToChannel(samples,0);
      const src=ctx.createBufferSource();src.buffer=b;src.connect(ctx.destination);
      let done=false;
      const finish=ok=>{
        if(done)return;
        done=true;clearTimeout(timer);src.onended=null;
        try{if(!ok)src.stop();src.disconnect()}catch(e){}
        playing=null;resolve(ok);
      };
      const timer=setTimeout(()=>finish(false),Math.ceil(b.duration*1000)+5000);
      playing={stop:()=>finish(false)};
      src.onended=()=>finish(true);
      try{src.start()}catch(e){finish(false)}
    });
  }
  function say(text,rate=.94){
    const ticket=++sequence;
    showProgress=true;
    if(loading)status('Yazdığın cümle hazırlanıyor…',5);
    if(playing)playing.stop();
    error='';
    if(!unlock()){error='Bu cihazda ses açılamadı.';return Promise.resolve(false)}
    const stopped=()=>ticket!==sequence;
    const job=async()=>{
      if(stopped())return false;
      try{
        const net=await init();
        if(stopped())return false;
        const key=text+'|'+rate;
        let samples=cache.get(key);
        if(!samples){
          const slow=setTimeout(()=>{if(!stopped())status('Ses hazırlanıyor…',98)},600);
          try{samples=await infer(net,text,rate,stopped)}finally{clearTimeout(slow)}
          if(stopped())return false;
          if(cache.size>=12)cache.delete(cache.keys().next().value);
          cache.set(key,samples);
        }
        if(ctx.state!=='running')await limit(ctx.resume(),2500);
        if(stopped())return false;
        status('');
        const played=await output(samples);
        if(!played&&!stopped())error='Sesi açmak için yeniden dokun.';
        return played;
      }catch(e){
        if(!stopped()){
          status('');
          error=({unsupported:'Güncel bir tarayıcı gerekiyor.',secure:'Dosyayı güncel Chrome veya Safari ile aç.',
            invalid:'Ses paketi doğrulanamadı. Yeniden dene.',text:'Bu cümle okunamadı.',output:'Ses oluşturulamadı.'})[e.message]||
            (model?'Ses açılamadı. Dinle düğmesine dokun.':'Yazdığın cümle için ses motoru açılamadı. Hazır dersleri dinleyebilirsin.');
        }
        return false;
      }
    };
    queue=queue.then(job,job);return queue;
  }
  window.CustomTurkishModel=Object.freeze({unlock,stop,say,ready:()=>!!model,lastError:()=>error});
})();
