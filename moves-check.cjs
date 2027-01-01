const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({...(process.env.BROWSER_CHANNEL ? {channel:process.env.BROWSER_CHANNEL} : process.platform==='win32' ? {channel:'msedge'} : {})});try{
 const p=await br.newPage({viewport:{width:390,height:744}}),ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(9000);
 const base=process.argv[2]||require('url').pathToFileURL(require('path').resolve(__dirname,'index.html')).href;
 await p.goto(base);
 const tap=a=>p.locator('[data-act="'+a+'"]').first().click();

 await tap('vNo74');await ev('data.motion=data.voice=data.effects=false;home()');
 await ev("Promise.all([atlas77,spirits76,royalSpirit,kingBlade,relics76].map(image=>image.decode()))");
 assert(await ev("atlas77.naturalWidth===1024&&atlas77.src.includes('/fx77.webp')"),'Missing painted effect sheet');
 // Check the actual R6 player before separately exercising every procedural fallback.
 await ev("data.motion=true;data.fullUnlock=true;grantTestContent(data,true);home()");
 const originalData=await ev('JSON.stringify(data)');
 await tap('vBooks');await tap('vDex');
 for(let hero=0;hero<=5;hero++){
  const k=hero%5,form=hero===5?4:3;
  await p.click('[data-act=vDino][data-i="'+k+'"]');
  await p.click('[data-act=vForm][data-i="'+(k*10+form)+'"]');
  for(let mode=1;mode<=(hero===5?1:3);mode++){
   if(mode>1)await tap(mode===2?'vEquip75':'vCore907');
   await p.waitForSelector('.demo73 canvas[data-rider="'+hero+'-'+mode+'near.webp"]');
   await p.waitForFunction(()=>Number(document.querySelector('.demo73 canvas')?.dataset.frame)>=2);
  }
 }
 await tap('close');assert.equal(await ev('JSON.stringify(data)'),originalData);
 for(const [hero,form,mode] of [[0,3,1],[1,3,2],[4,3,3],[0,4,1]]){
  await p.evaluate(([hero,form,mode])=>{
   home();S.hero=hero;H=crew[hero];S.form=form;S.kit[specialty()]=mode===1?1:2;
   data.prizes86={claimed:[5],wear:mode===3?[5]:[]};start(0);
   window.impacts=[];
   const el=$('enemy').querySelector('.meter div').lastChild;
   new MutationObserver(()=>{
    const cv=$('fx').querySelector('canvas');
    impacts.push([cv?.dataset.rider,cv?.dataset.frame]);
   }).observe(el,{childList:true,subtree:true,characterData:true});
  },[hero,form,mode]);
  await p.waitForFunction(()=>mecha6.ready());
  await ev('answer(q.choices.indexOf(q.a))');
  await p.waitForFunction(()=>!flight);
  assert.deepEqual(await ev('impacts'),[[(form===4?5:hero)+'-'+mode+'near.webp','10']]);
  assert(await ev('!$("fx").querySelector("canvas")&&$("hero").querySelector(".actor").style.visibility===""'));
 }
 await ev('home();data.motion=false;data.prizes86={claimed:[],wear:[]}');
 console.log('16 R6 previews and four representative combat paths passed.');
 // Exercise the legacy renderer in isolation without changing the original frame assertions.
 await ev("for(const renderer of [riders907,mecha6]){renderer.prepare=()=>{};renderer.attack=()=>false;renderer.preview=(...args)=>args.at(-1)()}");
 const before=await ev('JSON.stringify(data)');
 await tap('vBooks');await tap('vDex');
 const names=new Set(),renders=new Set();
 await ev(`window.playFrames=(go)=>{
  const original=window.requestAnimationFrame,run=cast74;
  let next,call;
  try{
   window.requestAnimationFrame=fn=>{if(fn.name==='frame')next=fn;else return original(fn)};
   cast74=(...args)=>{call=args;run(...args)};
   go();
   if(!call||!next)throw Error('Missing animation');
   const [cv,i,n,on,ms]=call,ctx=cv.getContext('2d'),start=performance.now();
   let hash=0,draws=0,painted=0;
   for(const key of ['drawImage','fill','stroke','translate','rotate','lineTo','ellipse']){
    const fn=ctx[key].bind(ctx);
    ctx[key]=(...args)=>{
     draws++;if(key==='drawImage'&&args[0].src?.includes('fx77.webp'))painted++;
     for(const num of args)if(typeof num==='number'){
      if(!Number.isFinite(num))throw Error('Nonfinite path');
      hash=((hash<<5)-hash+Math.round(num*10))|0
     }
     return fn(...args)
    }
   }
   for(let j=1;j<20;j++)next(start+ms*j/20);
   next(start+ms+10);
   if(!painted)throw Error('no painted effect');return {i,n,on,draws,hash}
  }finally{cast74=run;window.requestAnimationFrame=original}
 }`);
 const sizes=[[320,568],[390,844],[768,1024],[1280,800]];
 for(let n=1;n<=4;n++){
  const [width,height]=sizes[n-1];await p.setViewportSize({width,height});
  await ev("pop.querySelector('[data-act=vForm][data-i=\""+(n===1?1:40+n)+"\"]').click()");
  for(let i=0;i<5;i++){
   await ev("pop.querySelector('[data-act=vDino][data-i=\""+i+"\"]').click()");
   for(let on of [false,true]){
    if(on)await ev("pop.querySelector('[data-act=vEquip75]').click()");
    const res=await ev(`({...playFrames(()=>pop.querySelector('[data-act=vDemo]').click()),title:pop.querySelector('.demo73 b').textContent,fit:pop.querySelector('.inside').scrollWidth<=pop.querySelector('.inside').clientWidth+2})`);
    assert.deepEqual([res.i,res.n,res.on],[i,n,on]);
    assert(res.fit&&res.draws>100,res.title);
    names.add(res.title);renders.add(res.hash)
   }
  }
 }
 assert.equal(names.size,40);assert.equal(renders.size,40);
 await tap('close');assert.equal(await ev('JSON.stringify(data)'),before);
 await ev('data.motion=true;data.fullUnlock=true;grantTestContent(data,true)');
 for(let n=1;n<=4;n++){
  const [width,height]=sizes[4-n];await p.setViewportSize({width,height});
  for(let i=0;i<5;i++)for(let on of [false,true]){
   const res=await ev(`(()=>{
    home();S.hero=${i};H=crew[S.hero];S.form=${n};S.kit[specialty()]=${on?2:1};start(0);
    const result=playFrames(()=>answer(q.choices.indexOf(q.a)));
    return {...result,title:$('heroAction').textContent,skill:moveName(S.hero,S.form,${on}),done:!$('fx').querySelector('canvas')}
   })()`);
   assert.deepEqual([res.i,res.n,res.on],[i,n,on]);
   assert(res.draws>100&&res.done&&names.has(res.title));assert.equal(res.title,res.skill)
  }
 }
 const unique87=new Set();
 await ev("data.prizes86={claimed:[],wear:[4,5]};Promise.all([sun87=paint77(dawn86[6]),wing87=paint77(core86[6]),spear87=paint77(armed86[6])].map(img=>img.decode()))");
 for(const n of [2,3])for(const i of [0,1,2,3,4])for(const on of [false,true]){
  const r=await p.evaluate(([i,n,on])=>{
   home();S.hero=i;H=crew[i];S.form=n;S.kit[specialty()]=on?2:1;start(0);
   const result=playFrames(()=>answer(q.choices.indexOf(q.a)));
   return {...result,title:$('heroAction').textContent,done:!$('fx').querySelector('canvas')}
  },[i,n,on]);
  assert(r.done&&r.draws>100);
  if(n===2&&!on)assert(names.has(r.title));else{assert(!names.has(r.title));unique87.add(r.hash)}
 }
 assert.equal(unique87.size,15);
 await ev('home();data.motion=false;start(0);answer(q.choices.indexOf(q.a))');
 assert(await ev("!flight&&!$('fx').querySelector('canvas')"));
 console.log('15 legendary variants, 40 moves, distinct titles & trajectories, 40 combat casts, 4 sizes, no preview writes, motion off OK.');
assert.deepEqual(errors,[])
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})



