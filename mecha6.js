'use strict';
// A 5 x 4 sheet contains twenty 960 x 540 poses. Retain only the last requested sheet.
const mecha6=(()=>{
 let recent;
 const hero=()=>S.form===4?5:S.hero;
 const mode=()=>S.form===3&&data.prizes86?.wear?.includes(5)?3:worn(specialty())?2:1;
 const eligible=()=>data.motion&&((S.form===2&&!legend87(S.hero,2,worn(specialty())))||S.form===1||S.form===3||(S.form===4&&!worn(specialty())));
 const distance=()=>($('fx').clientWidth||game.clientWidth)>=600?'far':'near';
 // Near and far king frames are pixel-identical after a 122px translation.
 const keyFor=(h,i,d,dino=false)=>(dino===2?'v':dino?'d':'')+h+'-'+i+(h===5?'near':d);
 const selected=()=>keyFor(hero(),mode(),distance(),S.form===2?2:S.form===1);
 function release(){
  if(recent?.pending)recent.pending.removeAttribute('src');
  recent=null
 }
 async function unpack(item,key,mask=false){
  const im=item.pending=new Image();
  const packed=dino93[key];
  im.src=(packed?'dino93/':'mecha6/')+key+'.webp';
  try{
   await im.decode();
   if(item!==recent)return null;
   if(packed){
    if(im.naturalWidth!==2048||im.naturalHeight!==packed[0])return null;
    function tile([x,y,w,h,sx,sy]){
     const canvas=document.createElement('canvas');
     canvas.width=w;canvas.height=h;
     canvas.getContext('2d').drawImage(im,sx,sy,w,h,0,0,w,h);
     return {canvas,x,y}
    }
    return packed[1].map(([main,extra])=>({...tile(main),extra:extra&&tile(extra)}))
   }
   if(im.naturalWidth!==4800||im.naturalHeight!==2160)return null;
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
    const part=item.frames[f],layer=part?.extra;
    // Keep Meto's arc attached at the horn and extend the lower edge toward the enemy.
    if(layer&&item.key.startsWith('d1-2')){
     const tip=[323,316,305,295][f-10],stretch=hit?1.45:1;
     ctx.drawImage(layer.canvas,x+offset+layer.x*s,y+(tip+(layer.y-tip)*stretch)*s,layer.canvas.width*s,layer.canvas.height*stretch*s)
    }
    if(part)ctx.drawImage(part.canvas,x+offset+part.x*s,y+part.y*s,part.canvas.width*s,part.canvas.height*s);
    if(layer&&(item.key.startsWith('d0-1')||(!front&&item.key.startsWith('v')))){
     const lift=(layout[4]||0)*Math.min(1,Math.max(0,(f-7)/3));
     ctx.drawImage(layer.canvas,x+offset+layer.x*s,y+(layer.y+lift)*s,layer.canvas.width*s,layer.canvas.height*s)
    }
    if(front){
     const scale=cv.clientWidth/cv.width;
     paintFront(front,item.key.startsWith('v')?layer:item.fist?.[f],(x+offset)*scale,y*scale,s*scale)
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
 // Per-pose contact positions in the original 960 x 540 composition.
 function dinoLayout(rect,a,opponent,isBoss,gap,s,k){
  const h=S.hero,m=mode()-1;
  const vehicle=S.form===2;
  const point=vehicle?(h===2&&m===1?.28:(isBoss?[.12,.15,.31,.31,.31]:[.075,.11,.46,.46,.46])[h]):(isBoss?[[.22,.14],[.13,.13],[.14,.04],[.22,.08],[.135,.14]]:
    [[.33,.14],[.165,.165],[.11,-.012],[.25,.055],[.10,.12]])[h][m];
  const reach=(vehicle?[[452,440],[505,538],[555,510],[555,555],[548,520]]:
    [[482,462],[523,518],[478,445],[505,408],[485,500]])[h][m]+(gap===400?122:0);
  const anchor=opponent.left+opponent.width*.5+Math.min(opponent.width,opponent.height*(isBoss?1.90:1.04))*(point-.5)-rect.left;
  const center=a.left+a.width*.5-rect.left;
  const scale=Math.min(s,opponent.height*(isBoss?.00435:.00465),(anchor-4)/reach,(center-4)/195);
  const dx=anchor-reach*scale,dy=opponent.bottom-rect.top-470*scale;
  return [dx*k,dy*k,scale*k,(center-195*scale-dx)*k,140-opponent.height*(isBoss?.58:.61)/scale]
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
  const oldZ=enemy.style.zIndex;enemy.style.zIndex=S.form===1?"3":"5";score77(S.hero,S.form,worn(specialty()),2000,true);
  const front=(S.form===2&&S.hero>=2)||(king&&isBoss)?document.createElement('canvas'):null;
  if(front){
   front.className='contact92';front.hidden=true;front.setAttribute('aria-hidden','true');
   root.after(front)
  }
  play(cv,recent,target,2000,S.form<=2?dinoLayout(rect,a,opponent,isBoss,gap,s,k):[x*k,y*k,s*k,(a.left+a.width*.5-rect.left-195*s-x)*k],()=>token===fxToken,live=>{
   front?.remove();cv.remove();if(live){enemy.style.zIndex=oldZ;done()}
  },impact,front);
  return true
 }
 function preview(cv,h,i,...args){
  const fallback=args.at(-1),dino=args[0]===2?2:args[0]===true;
  const box=cv.parentElement,target=box.querySelector('div,svg');
  if(!target||!i)return fallback();
  if(cv.dataset.rider||cv.dataset.pending)return;
  const item=load(keyFor(h,i,'near',dino));
  cv.dataset.pending='1';
  const valid=()=>pop.open&&cv.isConnected;
  let timeout;
  Promise.race([item.loaded,new Promise(resolve=>{timeout=setTimeout(()=>resolve(false),3000)})]).then(ok=>{
   clearTimeout(timeout);delete cv.dataset.pending;
   if(!valid())return;
   if(!ok||!cv.clientWidth){fallback();return}
   cv.width=760;cv.height=Math.round(760*cv.clientHeight/cv.clientWidth);
   if(dino)cv.style.zIndex='5';
   const king=h===5,width=dino?697:610,s=Math.min(cv.width/width,cv.height/(king?535:365));
   score77(king?S.hero:h,king?4:dino===2?2:dino?1:3,i!==1,2000,false);
   play(cv,item,target,2000,[(cv.width-width*s)/2-(king?cv.width*.14:0),(cv.height-(king?540:670)*s)/2,s],valid,()=>{if(box.classList.contains('preview86')){box.classList.remove('casting87');cv.remove()}})
  })
 }
 return {prepare,ready,attack,preview}
})();
