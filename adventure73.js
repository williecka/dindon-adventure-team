'use strict';
const adventure73=(()=>{
 const quests=[
 ['第一次冒險','跟我去選關卡，贏一場吧！',10,'map'],
 ['認識夥伴','到冒險小隊看看新夥伴！',5,'team'],
 ['變得更強','到商店幫恐龍升一次級。',10,'growHero'],
 ['打造小屋','放一件家具，點「放這裡」。',0,'rmEnter'],
 ['學習高手','到複習本練習錯題，或完成小測驗。',10,'review'],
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
  panel('沃特帶路 · '+quests.filter((_,k)=>done(k)).length+' / 6','<div class="page73"><div class="wato73">'+art(0,1)+'<b>'+(i<0?'六個任務都完成了！':quests[i][1])+'</b>'+action('vSay',icon('sound'),i)+'</div>'+cards+'</div><div class="bottomActions">'+action('vSkip',S.skip73?'恢復提示':'略過提示')+action('close','回小屋','','primary')+'</div>')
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
  if(i<0||S.skip73||data.fullUnlock||S.tasks73==null&&S.clears>1)return;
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
 function dex(i=S.hero,n=Math.max(1,Math.min(4,maxForm(i)))){
  const id=n===4?5:i,c=crew[i],open=maxForm(i)>=n,item=special(i,n);
  const cards=crew.map((c,k)=>action('vDino',art(k,maxForm(k)?1:0)+c[1],k,k===i?'selected':'')).join('');
  const forms=[1,2,3,4].map(k=>action('vForm',formName(i,k),10*i+k,n===k?'selected':'')).join('');
  panel('恐龍技能圖鑑','<div class="tabs pets">'+cards+'</div><div class="tabs forms73">'+forms+'</div><div class="demo73" style="background-image:url('+homeScene(id)+')"><div>'+formPreview(i,n)+'</div><canvas width="760" height="360" aria-hidden="true"></canvas><b>'+(open?(id===5?'五行星光':skills[i]):'尚未解鎖')+'</b></div><div class="desc73"><b>'+c[1]+' · '+c[3]+'系'+formName(i,n)+'</b><p>'+bonusText(i,innate[i][n])+'</p><p>'+item.title+' · '+item.desc+'</p><small>'+unlockText(i,n)+'</small></div><div class="bottomActions">'+action('team','冒險小隊')+(open?action('vDemo','播放招式',id,'primary'):action('growHero','升級進化',maxForm(i)?i:S.hero,'primary'))+'</div>');
  if(open&&data.motion)demo(id)
 }
 function demo(id){
  const canvas=pop.querySelector('.demo73 canvas');if(!canvas)return;
  const ctx=canvas.getContext('2d'),time=performance.now();
  canvas.start=time;
  const color=['#28d6ff','#c3d4ff','#91ee38','#ffc24b','#ff5809','#ffc31f'][id];
  const line=(points,w,c,glow=0)=>{
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(const p of points.slice(1))ctx.lineTo(...p);
   ctx.lineWidth=w;ctx.strokeStyle=c;ctx.shadowColor=color;ctx.shadowBlur=glow;ctx.stroke()
  };
  function frame(now){
   if(!canvas.isConnected||!pop.open||canvas.start!==time)return;
   const t=(now-time)/1550;
   ctx.clearRect(0,0,760,360);if(t>=1)return;
   const run=Math.max(0,Math.min(1,(t-.18)*2)),x=254+run*353;
   ctx.save();ctx.globalAlpha=Math.min(1,t*6,(1-t)*4);ctx.lineCap='round';
   const arc=(x,y,r,c,w)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()};
   if(t<.48)arc(254,173,90*(1-t*2),color,7);
   if(id===3){
    for(let i=0;i<6;i++){
     const tx=300+i*61,k=Math.min(1,Math.max(0,run*6-i)),top=310-(115+25*i)*k;
     if(!k)continue;
     ctx.fillStyle='#a35020';ctx.beginPath();ctx.moveTo(tx-32,310);ctx.lineTo(tx-18,top+33);ctx.lineTo(tx+13,top);ctx.lineTo(tx+32,310);ctx.fill();
     line([[tx-32,310],[tx-18,top+33],[tx+13,top],[tx+20,top+80]],6,color,12)
    }
   }else if(id===5||id===1){
    const from=id===5?720:410;
    for(let i=0;i<(id===5?1:3);i++){
     const a=i*78;
     const p=[[from-a,22],[from-a+(id===5?-254:145)*run,23+295*run]];
     line(p,34,color,35);line(p,11,'#fffbea',9)
    }
   }else{
    for(let k=0;k<3;k++){
     const curve=Array.from({length:46},(_,i)=>{
      let r=i/45,y=Math.sin(r*10-t*15+k*2.1)*r;
      return [250+(x-250)*r,177+y*(id===2?66:32)+(id===4?-45*r:0)]
     });
     line(curve,id===2?11:23,color,19);line(curve,4,id===4?'#fff196':'#f4ffff',7)
    }
   }
   for(let i=0;i<28;i++){
    const a=i*2.4+run,r=(.5+(i%6)*.1)*(t>.65?(t-.65)*445:42);
    const px=x+Math.cos(a)*r,py=173+Math.sin(a)*r;
    ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=i%2?color:'#fff8c2';ctx.beginPath();
    ctx.ellipse(0,0,id===2?16:9,4,0,0,Math.PI*2);ctx.fill();ctx.restore()
   }
   if(t>.65)arc(607,173,Math.max(1,370*(t-.65)),'#fff8db',5);
   ctx.restore();requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 function news(){
  panel('冒險快報 · v7.3','<div class="page73 news73"><div class="wato73">'+art(0,1)+'<b>沃特帶路，一起收集首領印記！</b></div>'+[
  ['7.3','恐龍技能圖鑑','看看每種型態的招式和專屬裝備。'],
  ['7.1','跟著沃特出發','新手任務送金幣、星月夜燈和勳章。'],
  ['7.0','一起改善題目','答題時點小旗回報。家長可以選擇分享統計。'],
  ['6.9','首領記得上次的挑戰','不必重頭答。家庭檔案可預覽及復原進度。']].map(([v,t,p])=>'<section><b>v'+v+'　'+t+'</b><p>'+p+'</p></section>').join('')+'</div><div class="bottomActions">'+action('vGuide','新手任務')+action('vDex','技能圖鑑','','primary')+'</div>')
 }
 async function act(a,i,el){
  if(a==='vGuide'){guide();speakTip(next());return}
  if(a==='vGo')return go(i);
  if(a==='vSay')return speakTip(i,true);
  if(a==='vSkip'){S.skip73=!S.skip73;save();return home()}
  if(a==='vNews')return news();
  if(a==='vDex')return dex(S.hero,S.form);
  if(a==='vDino')return dex(i);
  if(a==='vForm')return dex(Math.floor(i/10),i%10);
  if(a==='vDemo')return demo(i);
  if(a==='vHistory')return recovery73.open(i);
  if(a==='vPoint')return recovery73.preview(i);
  if(a==='vRestore')return recovery73.restore();
  if(a==='vPrivacy')return insight73.consent();
  if(a==='vConsent')return insight73.toggle(i);
  if(a==='vFeedback')return insight73.feedback();
  if(a==='vSend'||a==='vReason')return insight73.send(i,a==='vSend');
  return insight73.admin(a,i)
 }
 function click(a,i,el){
  if(b&&!['vFeedback','vSend','vReason'].includes(a))return;
  el.disabled=true;
  act(a,i,el).catch(e=>notice(({401:'請重新登入。',403:'請檢查管理金鑰。',409:'進度已變動，請重新整理後確認。',422:'這份進度無法讀取，已保留原檔。',429:'今天已達回報上限。'})[e.code]||'暫時無法完成，請稍後再試。')).finally(()=>el.disabled=false)
 }
 return {coach,grant,focus,record,stamps,finish,click,done}
})();
