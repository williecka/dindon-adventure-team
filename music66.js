'use strict';
const themeNames66=['水滴圓舞曲','星鑽小工坊','樹梢捉迷藏','琥珀慢慢走','火翼飛行賽','五龍王的凱旋'];
const themes66=(()=>{
 // Exact loop lengths from the score, excluding MP3 encoder padding.
 const frames=[1001739,1107027,869434,1462857,1024000,1293474];
 let context,track=null,pending=null,gesture=false,duckTimer,until=0,hidden=false;
 const cache=new Map();
 const target=()=>!hidden&&!document.hidden&&data.music&&game.classList.contains('atHome')&&!b&&
  !document.querySelector('#parentTimer[open]')&&(!pop.open||pop.querySelector('.options65'))?houseId():-1;
 function fade(gain,level,seconds){
  const now=context.currentTime,v=gain.value;
  gain.cancelScheduledValues(now);gain.setValueAtTime(v,now);gain.linearRampToValueAtTime(level,now+seconds)
 }
 function retire(immediate=false){
  if(!track)return;
  const {source,gain}=track;track=null;
  const duration=immediate?0:.34;
  fade(gain.gain,0,duration);source.stop(context.currentTime+duration+.01)
 }
 function duck(ms=0){
  clearTimeout(duckTimer);
  if(!track)return;
  if(ms)until=performance.now()+ms;
  const quiet=performance.now()<until||!player.paused||window.speechSynthesis?.speaking;
  fade(track.gain.gain,quiet?.042:.225,quiet?.09:.55);
  if(quiet)duckTimer=setTimeout(()=>duck(),250)
 }
 async function sync(){
  const id=target();
  if(track?.id===id)return;
  retire(hidden||document.hidden||!data.music);
  if(id<0||!gesture){pending=null;return}
  if(pending?.id===id)return;
  const job=pending={id};
  try{
   context??=new (window.AudioContext||window.webkitAudioContext)();
   if(context.state!=='running')await context.resume();
   if(job!==pending)return;
   let buffer=cache.get(id);
   if(!buffer){
    const response=await fetch('cabin66-'+id+'.mp3');
    if(!response.ok)throw Error('audio');
    buffer=await context.decodeAudioData(await response.arrayBuffer());
    if(cache.size>=2)cache.delete(cache.keys().next().value);
    cache.set(id,buffer)
   }
   if(job!==pending||id!==target())return;
   const source=context.createBufferSource(),gain=context.createGain();
   const duration=frames[id]/32000;
   source.buffer=buffer;source.loop=true;
   source.loopStart=Math.min(1105/32000,Math.max(0,buffer.duration-duration));
   source.loopEnd=Math.min(buffer.duration,source.loopStart+duration);
   source.connect(gain).connect(context.destination);gain.gain.value=0;
   source.onended=()=>{source.disconnect();gain.disconnect()};
   track={id,source,gain};source.start(0,source.loopStart);duck()
  }catch{
   if(job===pending&&id===target())notice('主題曲暫時無法播放，請再試一次。')
  }finally{if(job===pending)pending=null}
 }
 function unlock(){
  gesture=true;
  if(context&&context.state!=='running'&&target()>=0)context.resume().catch(()=>{});
  queueMicrotask(sync)
 }
 function init(){
  for(const type of ['click','keydown','touchend'])document.addEventListener(type,unlock,true);
  player.addEventListener('playing',()=>duck());
  player.addEventListener('pause',()=>duck());
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{hidden=true;sync()});
  window.addEventListener('pageshow',()=>{hidden=false;sync()});
  const observer=new MutationObserver(sync);
  observer.observe(game,{attributes:true,attributeFilter:['class']});
  observer.observe(pop,{attributes:true,attributeFilter:['open'],childList:true});
  observer.observe($('parentTimer'),{attributes:true,attributeFilter:['open']})
 }
 return {init,sync,duck,get current(){return track?.id??-1}}
})();

