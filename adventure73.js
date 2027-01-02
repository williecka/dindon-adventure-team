'use strict';
const adventure73=(()=>{
 const quests=[
 ['第一次冒險','跟我去選關卡，贏一場吧！',10,'map'],
 ['認識夥伴','到冒險小隊看看新夥伴！',5,'team'],
 ['變得更強','到商店幫恐龍升一次級。',10,'growHero'],
 ['打造小屋','放一件家具，點「放這裡」。',0,'rmEnter'],
 ['學習高手','到自由學習練習錯題，或完成小測驗。',10,'review'],
 ['打贏首領','挑戰第六關，拿到首領勳章！',0,'map']
 ];
 const done=i=>!!((S.tasks73||0)&1<<i);
 function grant(i){
  if(done(i))return '';
  const prev=S.tasks73,cash=S.coins,n=S.house.copies.length;
  S.tasks73=(prev||0)|1<<i;S.coins+=quests[i][2];
  if(i===3&&!S.house.copies.includes(99)){
   S.house.copies.push(99);S.house.placed.push(-1);S.house.turn.push(false)
  }
  try{persistPlayer(data)}catch{
   S.tasks73=prev;S.coins=cash;
   if(n!==S.house.copies.length){S.house.copies.pop();S.house.placed.pop();S.house.turn.pop()}
   return ''
  }
  const msg='新手任務 · '+quests[i][0]+'　'+prize(i);
  if(!b){bar();notice(msg)}
  return '<p class="logWin">'+msg+'</p>'
 }
 const prize=i=>i===3?'星月夜燈':i===5?'首領勳章':'＋'+quests[i][2]+' 金幣';
 const next=()=>quests.findIndex((_,i)=>!done(i));
 function guide(){
  const i=next();
  const cards=quests.map(([name,tip],j)=>'<section class="task73 '+(done(j)?'got':'')+'"><span>'+icon(done(j)?'star':['map','grade','coin','shop','book','star'][j])+'</span><div><b>'+name+'</b><small>'+prize(j)+'</small></div>'+(done(j)?'<b>已完成</b>':action('vGo','出發',j,i===j?'primary':''))+'</section>').join('');
  panel('沃特帶路 · '+quests.filter((_,k)=>done(k)).length+' / 6','<div class="page73"><div class="wato73">'+art(0,1)+'<b>'+(i<0?'六個任務都完成了！':quests[i][1])+'</b>'+action('vSay',icon('sound'),i)+'</div>'+cards+'</div><div class="bottomActions">'+action('vSkip',(data.skip74||S.skip73)?'恢復提示':'略過提示')+action('close','回小屋','','primary')+'</div>')
 }
 function speakTip(i,manual=false){
  if((!manual&&!data.voice)||!('speechSynthesis' in window))return;
  const u=new SpeechSynthesisUtterance(i<0?'你完成了全部任務！':quests[i][1]);
  u.lang='zh-TW';u.rate=data.slow?.78:.97;
  const v=speechSynthesis.getVoices().find(v=>/^zh[-_]TW/i.test(v.lang));if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u)
 }
 function go(i){
  if(b)return;
  const [name,tip,,a]=quests[i];
  if(i===3&&!S.house.placed.some(x=>x!==-2)){shop(2);return notice('挑一件喜歡的家具，買好再擺放。')}
  if(a==='team'){team();grant(1)}
  if(a==='growHero')shop(1);
  if(a==='rmEnter')house.open();
  if(a==='review')review();
  if(a==='map')mapPanel();
  pop.querySelector('[data-act="launch"],[data-act="levelUp"],[data-act="practice"],[data-act="exam"],[data-act="rmThing"]')?.classList.add('glow73');
  speakTip(i)
 }
 function coach(bubble){
  const i=next();
  if(i<0||data.skip74||S.skip73||data.fullUnlock||S.tasks73==null&&S.clears>1)return;
  const a=quests[i][3];
  bubble.innerHTML='<button class="tip73" data-act="vGuide">沃特帶路 · '+quests[i][0]+' ›</button>';
  document.querySelector(a==='map'?'.go':a==='growHero'?'nav [data-act=shop]':'nav [data-act="'+a+'"]')?.classList.add('glow73')
 }
 const key=(stage,hard)=>Math.floor(stage/6)+7*Number(!!hard);
 function bossState(path,stage,h){
  return path.boss73?.[key(stage,h)]||[0,0]
 }
 function focus(){
  if(b.mode!=='quest'||!boss(b.stage))return;
  const [cursor]=bossState(track,b.stage,b.hard);
  b.focus73=cursor%5;
  b.extra73=b.hard&&(subject!==0||g>=2)&&cursor===5;
  b.count73=!b.extra73;
  if(b.extra73)return 5;
  return nextSet68(subject,g,b.hard,b.stage,b.focus73)
 }
 function record(ok){
  if(b.mode!=='quest'||!boss(b.stage))return '';
  const slot=key(b.stage,b.hard),[cursor,mask]=bossState(track,b.stage,b.hard);
  const total=b.hard&&(subject!==0||g>=2)?6:5;
  track.boss73??={};
  track.boss73[slot]=[(cursor+1)%total,mask|(ok&&b.count73?1<<b.focus73:0)];
  if(!ok||!b.mp)return '';
  if(b.mp<=b.total*.3&&b.phase73!==2){
   const extra=b.hard?4:2;
   b.phase73=2;b.money+=extra;return '解封 · 金幣 +'+extra
  }
  if(b.mp<=b.total*.65&&!b.phase73){
   b.phase73=1;b.break73=2;return '破甲 · 下次答對多打 2 點'
  }
  return ''
 }
 function stamps(stage){
  const [,mask]=bossState(track,stage,S.hard);
  const labels=chapter68.titles(subject,g,S.hard,Math.floor(stage/6));
  return '<div class="seals73" role="group" aria-label="首領答對紀錄">'+labels.slice(0,5).map((v,i)=>'<span class="'+(mask&1<<i?'lit':'')+'">'+(mask&1<<i?'✓ ':'')+v+'</span>').join('')+'</div>'
 }
 function finish(won){
  if(b.mode!=='quest')return b.correct?grant(4):'';
  let notes=won?grant(0):'';
  if(boss(b.stage)){
   if(won)notes+=grant(5);
   notes+='<p>答對就蓋章，下次接著挑戰！</p>'+stamps(b.stage)
  }
  return notes
 }
 function dex(i=0,n=1,on=false,core=false){
  const id=n===4?5:i,c=crew[i],item=special(i,n);
  const cards=crew.map((p,k)=>action('vDino','<img alt="" src="'+asset(k,1,false)+'">'+p[1],k,k===i?'selected':'')).join('');
  const forms=[1,2,3,4].map(k=>action('vForm',formName(i,k),10*i+k,n===k?'selected':'')).join('');
  const label=n===4?'五龍擎天王 · '+c[1]+'帶隊':c[1]+' · '+c[3]+'系'+formName(i,n);
  const title=core?titles87[n-2][i]:moveName(i,n,on);
  const trial=n===3?action('vCore907',core?'換回專屬':'試穿曙光',Number(!core),core?'selected':''):n===2&&i>0?action('vCore907',core?'換回專屬':'試穿晶核',Number(!core),core?'selected':''):'';
  const gear=core?(n===3?'曙光裝甲':'晶核武器'):item.title;
  panel('恐龍圖鑑','<div class="tabs pets">'+cards+'</div><div class="tabs forms73">'+forms+'</div><div class="demo73" style="background-image:url('+homeScene(id)+')"><div>'+dressed(i,n,on,false,false,false,core?[n+2]:[])+'</div><canvas width="760" height="360" aria-hidden="true"></canvas><b>'+title+'</b></div><div class="details75"><b>'+label+'</b><p>'+bonusText(i,innate[i][n]*(on?2:1))+'</p><div>'+kitIcon(0,i,n)+'<span>'+gear+' · '+(on?'已試穿':'未穿戴')+'</span></div></div><div class="bottomActions">'+trial+action('vEquip75',trial?(on?'卸下':'穿戴專屬'):(on?'卸下裝備':'穿戴裝備'),Number(!on))+action('vDemo',trial?'播放':'播放招式',0,'primary')+'</div>');
  if(data.motion)demo()
 }
 function demo(){
  const cv=pop.querySelector('.demo73 canvas');if(!cv)return;
  const code=+pop.querySelector('.forms73 .selected').dataset.i;
  const i=Math.floor(code/10),n=code%10,on=pop.querySelector('[data-act=vEquip75]').dataset.i==='0';
  partnerVoice76.move(i,n,on);
  const fallback=()=>cast74(cv,i,n,on,code%10===4?2100:code%10===3?1900:1650,undefined,()=>pop.open);
  if(n===2&&!pop.querySelector('[data-act=vCore907][data-i="0"]'))mecha6.preview(cv,i,on?2:1,2,fallback);
  else if(n===1)mecha6.preview(cv,i,on?2:1,true,fallback);
  else if(n===3||n===4&&!on)mecha6.preview(cv,n===4?5:i,!on?1:pop.querySelector('[data-act=vCore907][data-i="0"]')?3:2,fallback);
  else if(pop.querySelector('[data-act=vCore907][data-i="0"]'))riders907.preview(cv,i,fallback);
  else fallback()
 }
 async function act(a,i,el){
  if(a==='vGuide'){guide();speakTip(next());return}
  if(a==='vGo')return go(i);
  if(a==='vSay')return speakTip(i,true);
  if(a==='vSkip'){data.skip74=!(data.skip74||S.skip73);S.skip73=false;save();return home()}
  if(a==='vNews')return launch74.news();
  if(a==='vDex')return dex();
  if(a==='vDino'){
   const stage=pop.querySelector('.forms73 .selected')?.dataset.i;
   return dex(i,stage?Number(stage)%10:el?.classList.contains('fromTeam83')?candidate?.n||1:1)
  }
  if(a==='vForm')return dex(Math.floor(i/10),i%10);
  if(a==='vCore907'){
   const code=+pop.querySelector('.forms73 .selected').dataset.i;
   return dex(Math.floor(code/10),code%10,true,!!i)
  }
  if(a==='vEquip75'){
   const code=+pop.querySelector('.forms73 .selected').dataset.i;
   return dex(Math.floor(code/10),code%10,!!i)
  }
  if(a==='vDemo')return demo();
  
  
  
  if(a==='vPrivacy')return insight73.consent();
  if(a==='vConsent')return insight73.toggle(i);
  if(a==='vFeedback')return insight73.feedback();
  if(a==='vSend'||a==='vReason')return insight73.send(i,a==='vSend');
  return
 }
 function click(a,i,el){
  if(b&&!['vFeedback','vSend','vReason'].includes(a))return;
  el.disabled=true;
  act(a,i,el).catch(e=>notice(({401:'請重新登入。',403:'請重新登入家長帳號。',409:'進度已變動，請重新整理後確認。',422:'這份進度無法讀取，已保留原檔。',429:'今天已達回報上限。'})[e.code]||'暫時無法完成，請稍後再試。')).finally(()=>el.disabled=false)
 }
 return {coach,grant,focus,record,stamps,finish,click,done}
})();
