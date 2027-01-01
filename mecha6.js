'use strict';
// A 5 x 4 sheet contains twenty 960 x 540 poses. Retain only the last requested sheet.
const mecha6=(()=>{
 let recent;
 const hero=()=>S.form===4?5:S.hero;
 const mode=()=>S.form===3&&data.prizes86?.wear?.includes(5)?3:worn(specialty())?2:1;
 const eligible=()=>data.motion&&(S.form===3||(S.form===4&&!worn(specialty())));
 const distance=()=>$('fx').clientWidth>=600?'far':'near';
 function load(i,d){
  const key=i+d;
  if(recent?.key===key)return recent;
  const im=new Image(), item={key,im};
  im.src='mecha6/'+key+'.webp';
  item.loaded=im.decode().then(()=>{
   if(im.naturalWidth!==4800||im.naturalHeight!==2160)throw Error('atlas');
   item.ready=true;return true
  }).catch(()=>{if(recent===item)recent=null;return false});
  return recent=item
 }
 function prepare(){if(eligible())load(hero()+'-'+mode(),distance())}
 function ready(){return !!(recent?.ready&&recent.key===hero()+'-'+mode()+distance())}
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
 function attack(token,impact,done,fallback){
  if(!eligible())return false;
  if(!ready()){
   const item=load(hero()+'-'+mode(),distance());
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
  const a=target.getBoundingClientRect(),b=$('enemy').querySelector('.actor').getBoundingClientRect();
  const gap=distance()==='far'?400:280,span=b.left+b.width*.16-a.left-a.width*.5;
  const s=Math.min(span/gap,(b.bottom-$('hero').querySelector('.heroBar').getBoundingClientRect().bottom-14)/(king?490:310));
  if(!(s>0&&rect.width&&rect.height))return false;
  const cv=document.createElement('canvas'),k=Math.min(2,devicePixelRatio,1800/rect.width);
  cv.width=Math.round(rect.width*k);cv.height=Math.round(rect.height*k);
  cv.setAttribute('aria-hidden','true');root.append(cv);
  const point=king?(rect.width<355?.27:gap===400&&rect.width>=950?.33:.15):(mode()===3?.32:.34);
  const reach=king?478:(S.hero===1?[0,475,470,542]:[0,475,485,525])[mode()];
  const x=b.left+b.width*point-rect.left-(reach+(gap===400?122:0))*s;
  const y=b.bottom-rect.top-(king?508:470)*s;
  const enemy=$("enemy"),oldZ=enemy.style.zIndex;enemy.style.zIndex="5";score77(S.hero,S.form,worn(specialty()),2000,true);
  play(cv,recent.im,target,2000,[x*k,y*k,s*k,(a.left+a.width*.5-rect.left-195*s-x)*k],()=>token===fxToken,live=>{
   enemy.style.zIndex=oldZ;cv.remove();if(live)done()
  },impact);
  return true
 }
 function preview(cv,h,i,fallback){
  const box=cv.parentElement,target=box.querySelector('div,svg');
  if(!target||!i)return fallback();
  if(cv.dataset.rider||cv.dataset.pending)return;
  const item=load(h+'-'+i,'near');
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
   play(cv,item.im,target,2000,[(cv.width-610*s)/2-(king?cv.width*.14:0),(cv.height-(king?540:670)*s)/2,s],valid,()=>{if(box.classList.contains('preview86')){box.classList.remove('casting87');cv.remove()}})
  })
 }
 return {prepare,ready,attack,preview}
})();
