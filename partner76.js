'use strict';
// Only load the selected partner's voice. Never send nicknames or answers to a speech service.
const castVoices76=[],partnerVoice76=(()=>{
 const lines=[["我是沃特，跟我跳進水裡吧！","聽，泡泡在唱歌呢！","水花飛起來了，出發！","我們游過去了！","換口氣，再試試！"],["我是梅透，讓我來開路！","叩叩！發現線索了！","跟緊我，向前衝！","太好了，打通了！","一起找找新方法！"],["我是伍迪，快來看小芽！","猜猜看，樹上有什麼？","跟著葉子走吧！","又長大一點了！","小芽也要慢慢長喔！"],["我是厄提，我陪你慢慢走。","咚，咚，跟著我走。","站穩囉，出發！","一步一步，我們到了！","別急，我陪你再試一次。"],["我是法亞，一起飛吧！","咻！飛到雲朵上囉！","展開翅膀，起飛！","耶！飛過去了！","轉個彎，再飛一次！"],["我是五龍擎天王，一起守護小島！","五種力量，一條心！","五龍合體，出發！","我們一起做到了！","別怕，我們都在你身邊。"]];
 const loading=[],turn=Array(6).fill(0);
 let ticket=0,playing=false;
 function load(id){
  if(castVoices76[id])return Promise.resolve(true);
  return loading[id]??=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src='calls76/'+id+'.js?v=76';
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
