'use strict';
const boss411=(()=>{
 const clips=[
 {"key": "01","x": 70,"cols": 5,"count": 20,"ms": 100,"hit": 1000},
 {"key": "02","x": 70,"cols": 5,"count": 20,"ms": 100,"hit": 1000},
 {"key": "03","x": 16,"cols": 5,"count": 20,"ms": 100,"hit": 1000},
 {"key": "03s","x": 16,"cols": 4,"count": 12,"ms": 100,"hit": 100},
 {"key": "04","x": 70,"cols": 5,"count": 20,"ms": 100,"hit": 1000},
 {"key": "05","x": 70,"cols": 5,"count": 20,"ms": 100,"hit": 1200},
 {"key": "06","x": 70,"cols": 5,"count": 20,"ms": 100,"hit": 900},
 // Muse R4.5 boss_view, native 720-wide cell aligned to the right. Replace with R4.12 after review.
 {key:'07',x:12,cols:5,count:20,ms:100,hit:1000,left:240,width:720,
  shift:[0,0,0,0,0,-10,-26,-50,-74,-98,-120,-120,-120,-120,-120,-120,-120,-120,-120,-120]}
 ];
 // R4.11. Coordinates are already corrected in the manifest.
 const cache=new Map();
 const primary=zone=>clips.find(s=>s.key==='0'+(zone+1));
 function load(s){
  if(cache.has(s))return cache.get(s);
  const images=['body','fx'].map(part=>{
   const img=new Image();img.src='boss411/'+s.key+part+'.webp'+(s.key==='07'?'?v=910':'');return img
  });
  const entry={images,ready:false};
  entry.loaded=Promise.all(images.map(i=>i.decode())).then(()=>entry.ready=true,()=>{
   if(cache.get(s)===entry)cache.delete(s);
   return false
  });
  cache.set(s,entry);return entry
 }
 function prepare(zone){
  const main=primary(zone);
  const group=main?(zone===2?[main,clips[3]]:[main]):[];
  for(const k of cache.keys())if(!group.includes(k))cache.delete(k);
  return group.map(load)
 }
 function stage(parent,album){
  const box=document.createElement('div');
  box.className='scene411';
  box.innerHTML=dressed(S.hero,S.form)+'<canvas width="960" height="540" aria-hidden="true"></canvas>';
  parent.append(box);
  if(!album){
   const fit=()=>{
    const stat=$('enemy').querySelector('.stat');
    const top=stat.getBoundingClientRect().bottom-parent.getBoundingClientRect().top+3;
    const h=Math.max(1,parent.clientHeight-top);
    box.style.width=Math.min(parent.clientWidth,h*960/540)+'px'
   };
   fit();const ro=new ResizeObserver(fit);ro.observe(parent);
   box.dispose=()=>ro.disconnect();
   parent.classList.add('playing411')
  }
  return box
 }
 function remove(box){
  box.dispose?.();box.parentElement?.classList.remove('playing411');box.remove()
 }
 function draw(box,s,f){
  const ctx=box.lastChild.getContext('2d');
  box.firstChild.style.left=s.x/9.6+'%';
  ctx.clearRect(0,0,960,540);
  for(const [layer,image] of cache.get(s).images.entries())
   ctx.drawImage(image,(f%s.cols)*720,Math.floor(f/s.cols)*540,720,540,(s.left||0)+(layer?s.shift?.[f]||0:0),0,s.width||960,540);
  box.dataset.clip=s.key;box.dataset.frame=f
 }
 function play(box,s,alive,impact,done){
  const start=performance.now();let last=-1,applied=false;
  function tick(){
   if(!box.isConnected||!alive()||!cache.get(s)?.ready){remove(box);return}
   const ms=performance.now()-start,f=Math.min(s.count-1,Math.floor(ms/s.ms));
   if(last!==f){draw(box,s,f);last=f}
   if(!applied&&ms>=s.hit){
    applied=true;impact();
    if(['01','04','07'].includes(s.key)){
     const weight=S.form===4?3:S.form>=2?5:9;
     box.firstChild.animate(
     [{transform:'translateX(0)'},{transform:'translateX(-'+weight+'%) rotate(-'+weight*.6+'deg)'},{transform:'translateX(0)'}],
     {duration:300})
    }
   }
   if(ms>=s.count*s.ms)done();else requestAnimationFrame(tick)
  }
  tick()
 }
 function battle(zone,shatter,token,impact,done){
  const s=shatter?clips[3]:primary(zone);
  if(!s||!cache.get(s)?.ready)return false;
  const box=stage($('enemy').parentElement,false);
  play(box,s,()=>token===fxToken,impact,()=>{remove(box);done()});
  return true
 }
 function card(pick){
  const zone=Math.floor(pick/6);
  if(!boss(pick)||!primary(zone)||!S.album[pick])return '';
  return '<div class="preview411" style="background-image:url('+worlds[zone][1]+'.webp)"></div>'+action('museReplay','▶ 看招式',pick,'primary replay411')
 }
 async function replay(pick){
  const zone=Math.floor(pick/6),host=pop.querySelector('.preview411'),button=pop.querySelector('.replay411');
  if(!host||!button||+button.dataset.i!==pick||button.disabled||!card(pick))return;
  button.disabled=true;button.textContent='招式準備中…';
  const ok=await Promise.all(prepare(zone).map(e=>e.loaded));
  if(!host.isConnected||!pop.open)return;
  if(!ok.every(Boolean)){button.textContent='載入失敗，點我重試';button.disabled=false;return}
  host.replaceChildren();
  host.dataset.title=wilds[pick][0]+' · '+bossArts[zone].name;
  const box=stage(host,true),alive=()=>pop.open&&host.isConnected;
  host.scrollIntoView({block:'nearest'});
  const finish=()=>{button.disabled=false;button.textContent='↻ 再看一次'};
  const run=s=>{
   button.textContent=s.key==='03s'?'冰牆破裂':bossArts[zone].name;
   play(box,s,alive,()=>{},()=>s.key==='03'?run(clips[3]):finish())
  };
  run(primary(zone))
 }
 function clear(keepZone){
  document.querySelectorAll('.field>.scene411').forEach(remove);
  for(const s of cache.keys())if(s!==primary(keepZone)&&!(keepZone===2&&s.key==='03s'))cache.delete(s)
 }
 function status(hero=true){
  const phase=b.phase73||0;
  $('enemy').dataset.phase=phase;
  if(phase)$('enemy').querySelector('.name small').textContent=phase===1?'破甲':'解封';
  if(!hero)return;
  const low=b.mode==='quest'&&b.hp>0&&b.hp*4<=b.max;
  $('hero').classList.toggle('low91',low);
  $('hero').querySelector('.name small').textContent=low?'小心':'Lv.'+level()
 }
 return {prepare,battle,card,replay,clear,status}
})();
