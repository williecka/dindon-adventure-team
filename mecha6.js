'use strict';
// A 5 x 4 sheet contains twenty 960 x 540 poses. Retain only the last requested sheet.
const mecha6=(()=>{
 let recent;
 const hero=()=>S.form===4?5:S.hero;
 const mode=()=>S.form===3&&data.prizes86?.wear?.includes(5)?3:worn(specialty())?2:1;
 const eligible=()=>data.motion&&(S.form===3||(S.form===4&&!worn(specialty())));
 const distance=()=>($('fx').clientWidth||game.clientWidth)>=600?'far':'near';
 // Near and far king frames are pixel-identical after a 122px translation.
 const keyFor=(h,i,d)=>h+'-'+i+(h===5?'near':d);
 const selected=()=>keyFor(hero(),mode(),distance());
 function release(){
  if(recent?.pending)recent.pending.removeAttribute('src');
  recent=null
 }
 async function unpack(item,key,mask=false){
  const im=item.pending=new Image();
  im.src='mecha6/'+key+'.webp';
  try{
   await im.decode();
   if(item!==recent||im.naturalWidth!==4800||im.naturalHeight!==2160)return null;
   return bounds92[key].map((box,f)=>{
    if(!box)return null;
    const [x,y,w,h]=box,canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext('2d');
    if(mask){
     const body=item.frames[f];
     ctx.drawImage(body.canvas,body.x-x,body.y-y);
     ctx.globalCompositeOperation='destination-in'
    }
    ctx.drawImage(im,f%5*960+x,Math.floor(f/5)*540+y,w,h,0,0,w,h);
    return {canvas,x,y}
   })
  }finally{
   im.removeAttribute('src');
   if(item.pending===im)item.pending=null
  }
 }
 function load(key){
  if(recent?.key===key)return recent;
  release();
  const item=recent={key};
  item.loaded=unpack(item,key).then(frames=>{
   if(!frames)throw Error('atlas unavailable');
   item.frames=frames;
   return true
  }).catch(()=>{if(recent===item)release();return false});
  return item
 }
 function contact(item){
  if(item.maskJob)return;
  item.maskJob=item.loaded.then(async ok=>{
   if(ok&&item===recent)item.fist=await unpack(item,'fist',true)
  }).catch(()=>{item.maskJob=null})
 }
 function prepare(){
  if(!eligible()){release();return}
  const item=load(selected());
  if(hero()===5&&b&&boss(b.stage))contact(item)
 }
 function ready(){return !!(recent?.frames&&recent.key===selected())}
 function paintFront(front,part,x,y,s){
  front.hidden=!part;
  if(!part)return;
  const {canvas}=part;
  front.width=canvas.width;front.height=canvas.height;
  front.style.cssText='position:absolute;pointer-events:none;z-index:6;left:'+(x+part.x*s)+'px;top:'+(y+part.y*s)+'px;width:'+canvas.width*s+'px;height:'+canvas.height*s+'px';
  front.getContext('2d').drawImage(canvas,0,0)
 }
 function play(cv,item,target,ms,layout,alive,end,hit,front){
  const ctx=cv.getContext('2d'),stamp=cv.stamp=Symbol(),start=performance.now();
  let frame=-1,landed=false;
  const previous=target.style.visibility;
  target.style.visibility='hidden';
  cv.dataset.rider=item.key+'.webp';
  function step(now){
   if(stamp!==cv.stamp)return;
   const t=Math.min(1,Math.max(0,(now-start)/ms)),live=cv.isConnected&&alive();
   // A suspended tab may skip the impact frame. Paint it once before committing damage.
   const f=t>=.5&&!landed?10:Math.min(19,Math.floor(t*20));
   if(live&&f!==frame){
    const [x,y,s,shift=0]=layout;
    // Ease into striking range on wide screens and return to the original anchor.
    const u=Math.max(0,1-Math.min(f,19-f)/6);
    const offset=shift*u*u*(3-2*u);
    ctx.clearRect(0,0,cv.width,cv.height);
    const part=item.frames[f];
    if(part)ctx.drawImage(part.canvas,x+offset+part.x*s,y+part.y*s,part.canvas.width*s,part.canvas.height*s);
    if(front){
     const scale=cv.clientWidth/cv.width;
     paintFront(front,item.fist?.[f],(x+offset)*scale,y*scale,s*scale)
    }
    frame=f;cv.dataset.frame=f;
    if(f===10&&!landed){landed=true;hit?.();requestAnimationFrame(step);return}
   }
   if(live&&t<1){requestAnimationFrame(step);return}
   target.style.visibility=previous;
   delete cv.dataset.rider;
   ctx.clearRect(0,0,cv.width,cv.height);
   end(live)
  }
  step(start)
 }
 function attack(token,impact,done,fallback){
  if(!eligible())return false;
  if(!ready()){
   const item=load(selected());
   let timer;
   Promise.race([item.loaded,new Promise(resolve=>{timer=setTimeout(resolve,1500)})]).then(ok=>{
    clearTimeout(timer);
    if(token!==fxToken)return;
    if(!ok||!ready()||!attack(token,impact,done,fallback))fallback()
   });
   return true
  }
  const king=hero()===5;
  const root=$('fx'),target=$('hero').querySelector('.actor'),rect=root.getBoundingClientRect();
  const a=target.getBoundingClientRect(),opponent=$('enemy').querySelector('.actor').getBoundingClientRect();
  const gap=distance()==='far'?400:280,span=opponent.left+opponent.width*.16-a.left-a.width*.5;
  const s=Math.min(span/gap,(opponent.bottom-$('hero').querySelector('.heroBar').getBoundingClientRect().bottom-14)/(king?490:310));
  if(!(s>0&&rect.width&&rect.height))return false;
  const cv=document.createElement('canvas'),k=Math.min(2,devicePixelRatio,1800/rect.width);
  cv.width=Math.round(rect.width*k);cv.height=Math.round(rect.height*k);
  cv.setAttribute('aria-hidden','true');root.append(cv);
  // A boss's wings extend much farther than its face. Approach the leading edge
  // so the forearm stays attached and the fist does not cover the eyes.
  const enemy=$('enemy'),isBoss=enemy.classList.contains('boss');
  const normalPoint=rect.width<355 ? .27 : gap===400&&rect.width>=950 ? .33 : .15;
  const contactX=rect.width>=950 ? [.23,.22,.15,.18,.15,.24,.15][b.world]??.15 : .15;
  const point=king ? (isBoss ? contactX : normalPoint) : (mode()===3 ? .32 : .34);
  const reach=king?478:(S.hero===1?[0,475,470,542]:[0,475,485,525])[mode()];
  const x=opponent.left+opponent.width*point-rect.left-(reach+(gap===400&&!king?122:0))*s;
  const y=opponent.bottom-rect.top-(king?508:470)*s;
  const oldZ=enemy.style.zIndex;enemy.style.zIndex="5";score77(S.hero,S.form,worn(specialty()),2000,true);
  const front=king&&isBoss?document.createElement('canvas'):null;
  if(front){
   front.className='contact92';front.hidden=true;front.setAttribute('aria-hidden','true');
   root.after(front)
  }
  play(cv,recent,target,2000,[x*k,y*k,s*k,(a.left+a.width*.5-rect.left-195*s-x)*k],()=>token===fxToken,live=>{
   front?.remove();cv.remove();if(live){enemy.style.zIndex=oldZ;done()}
  },impact,front);
  return true
 }
 function preview(cv,h,i,fallback){
  const box=cv.parentElement,target=box.querySelector('div,svg');
  if(!target||!i)return fallback();
  if(cv.dataset.rider||cv.dataset.pending)return;
  const item=load(keyFor(h,i,'near'));
  cv.dataset.pending='1';
  const valid=()=>pop.open&&cv.isConnected;
  let timeout;
  Promise.race([item.loaded,new Promise(resolve=>{timeout=setTimeout(()=>resolve(false),3000)})]).then(ok=>{
   clearTimeout(timeout);delete cv.dataset.pending;
   if(!valid())return;
   if(!ok||!cv.clientWidth){fallback();return}
   cv.width=760;cv.height=Math.round(760*cv.clientHeight/cv.clientWidth);
   const king=h===5,s=Math.min(cv.width/610,cv.height/(king?535:365));
   score77(king?S.hero:h,king?4:3,i!==1,2000,false);
   play(cv,item,target,2000,[(cv.width-610*s)/2-(king?cv.width*.14:0),(cv.height-(king?540:670)*s)/2,s],valid,()=>{if(box.classList.contains('preview86')){box.classList.remove('casting87');cv.remove()}})
  })
 }
 return {prepare,ready,attack,preview}
})();
