'use strict';
// A 5 x 4 sheet contains twenty 960 x 540 poses. Retain only the last requested sheet.
const riders907=(()=>{
 let recent;
 const eligible=()=>data.motion&&S.hero>0&&S.form===2&&worn(specialty())&&data.prizes86?.wear?.includes(4);
 const distance=()=>$('fx').clientWidth>=600?'far':'near';
 function load(i,d){
  const key=i+d;
  if(recent?.key===key)return recent;
  const im=new Image(), item={key,im};
  im.src='riders907/'+key+'.webp';
  item.loaded=im.decode().then(()=>{
   if(im.naturalWidth!==4800||im.naturalHeight!==2160)throw Error('atlas');
   item.ready=true;return true
  }).catch(()=>{if(recent===item)recent=null;return false});
  return recent=item
 }
 function prepare(){if(eligible())load(S.hero,distance())}
 function ready(){return !!(recent?.ready&&recent.key===S.hero+distance())}
 function play(cv,im,target,ms,layout,alive,end,hit){
  const ctx=cv.getContext('2d'),stamp=cv.stamp=Symbol(),start=performance.now();
  let frame=-1,landed=false;
  const previous=target.style.visibility;
  target.style.visibility='hidden';
  cv.dataset.rider=im.src.split('/').pop();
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
    ctx.drawImage(im,(f%5)*960,Math.floor(f/5)*540,960,540,x+offset,y,960*s,540*s);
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
 function attack(token,impact,done){
  if(!eligible())return false;
  if(!ready()){prepare();return false}
  const root=$('fx'),target=$('hero').querySelector('.actor'),rect=root.getBoundingClientRect();
  const a=target.getBoundingClientRect(),b=$('enemy').querySelector('.actor').getBoundingClientRect();
  const gap=distance()==='far'?400:280,span=b.left+b.width*.16-a.left-a.width*.5;
  const s=Math.min(span/gap,(b.bottom-$('hero').querySelector('.heroBar').getBoundingClientRect().bottom-14)/310);
  if(!(s>0&&rect.width&&rect.height))return false;
  const cv=document.createElement('canvas'),k=Math.min(2,devicePixelRatio,1800/rect.width);
  cv.width=Math.round(rect.width*k);cv.height=Math.round(rect.height*k);
  cv.setAttribute('aria-hidden','true');root.append(cv);
  const x=b.left+b.width*(S.hero===2?.10:.16)-rect.left-(gap+195)*s,y=b.bottom-rect.top-470*s;
  score77(S.hero,2,true,2000,true);
  play(cv,recent.im,target,2000,[x*k,y*k,s*k,(a.left+a.width*.5-rect.left-195*s-x)*k],()=>token===fxToken,live=>{
   cv.remove();if(live)done()
  },impact);
  return true
 }
 function preview(cv,i,fallback){
  const box=cv.parentElement,target=box.querySelector('div,svg');
  if(!target||!i)return fallback();
  if(cv.dataset.rider||cv.dataset.pending)return;
  const item=load(i,'near');
  cv.dataset.pending='1';
  const valid=()=>pop.open&&cv.isConnected;
  let timeout;
  Promise.race([item.loaded,new Promise(resolve=>{timeout=setTimeout(()=>resolve(false),3000)})]).then(ok=>{
   clearTimeout(timeout);delete cv.dataset.pending;
   if(!valid())return;
   if(!ok||!cv.clientWidth){fallback();return}
   cv.width=760;cv.height=Math.round(760*cv.clientHeight/cv.clientWidth);
   const s=Math.min(cv.width/610,cv.height/365);
   score77(i,2,true,2000,false);
   play(cv,item.im,target,2000,[(cv.width-610*s)/2,(cv.height-670*s)/2,s],valid,()=>{if(box.classList.contains('preview86')){box.classList.remove('casting87');cv.remove()}})
  })
 }
 return {prepare,ready,attack,preview}
})();
