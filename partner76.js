'use strict';
// Only load the selected partner's voice. Never send nicknames or answers to a speech service.
const castVoices76=[],partnerVoice76=(()=>{
 const lines=[["嘿，我是沃特！一起去衝浪吧！","聽聽看，泡泡在唱歌呢！","水花，飛起來吧！","太棒了！我們衝過去啦！","呼，換口氣，再來一次吧！"],["我是梅透！開路就交給我！","叩叩！嘿，我找到線索了！","跟緊我，衝啊！","成功啦！擊掌！","別灰心，我們換個方法吧！"],["哈囉，我叫伍迪！小芽冒出來了！","你聽，樹葉在跟你打招呼呢！","小芽，快快長大吧！","太好啦！我們又長大了！","沒關係，小樹也要慢慢長。"],["我是厄提。別急，我陪你走。","咚，咚！猜猜看，是誰的腳步聲？","站穩了，出發！","到了！你看，我們成功了！","累了嗎？我們先休息一下吧。"],["咻！我是法亞！快跟我飛吧！","雲朵好像棉花糖喔！","準備好了嗎？起飛！","耶！我們飛過去啦！","來，轉個彎，再飛一次！"],["我是五龍擎天王！一起守護小島！","五種力量，一條心！","五龍合體，出發！","我們做到了！這是大家的勝利！","別怕，我們都在你身邊。"]];
 const loading=[],turn=Array(6).fill(0);
 let ticket=0,playing=false;
 function load(id){
  if(castVoices76[id])return Promise.resolve(true);
  return loading[id]??=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src='calls76/'+id+'.js?v=77';
   script.onload=script.onerror=()=>{script.remove();loading[id]=null;resolve(!!castVoices76[id])};
   document.head.append(script)
  })
 }
 function cancel(){
  ticket++;
  if(playing){
   playing=false;player.onended=player.onerror=null;player.pause()
  }
 }
 function say(id,index){
  if(!voiceReady||!data.actorVoice||document.hidden)return;
  stopAudio();
  const current=++ticket;
  const play=()=>{
   if(current!==ticket||!data.actorVoice||document.hidden)return;
   const clip=castVoices76[id]?.[index];if(!clip)return;
   playing=true;
   player.src='data:audio/mpeg;base64,'+clip;
   player.playbackRate=1;
   const finish=()=>{if(ticket===current)playing=false};
   player.onended=player.onerror=finish;
   player.play().catch(finish)
  };
  if(castVoices76[id])play();else load(id).then(play)
 }
 function move(i,n,on){
  say(n===4?5:i,5+(n===4?i:n-1)*2+Number(!!on))
 }
 function chat(id){
  const j=turn[id]++%3;
  say(id,j);return lines[id][j]
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 return {say,move,chat,cancel,lines,load}
})();
