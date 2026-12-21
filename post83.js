'use strict';
const post83=(()=>{
 const gifts=['魔法故事書','彩珠算盤','智慧拼方','彩虹畫架','迷你森林','羽毛筆座','聖誕小樹','迎春花燈','月兔擺飾'];
 const esc=v=>String(v).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
 let child=null,items=[],issue='',loading=null,skew=0,last=0;
 const clock=()=>Date.now()+skew;
 const live=()=>syncAgent?.signedIn&&child&&child===syncAgent.current?items.filter(v=>v.ends>clock()):[];
 const gift=(state,k)=>{
  const h=state.house;
  if(h.placed.length>=500)return false;
  h.copies.push(100+k);h.placed.push(-1);h.turn.push(false);return true
 };
 function migrate(state,all){
  // Only pre-8.4 individual task awards are grandfathered. New tasks never give separate points.
  state.legacy84??=Object.keys(state.theme83||{}).map(Number).filter(id=>id>=0&&id<6&&state.theme83[id]?.[2]);
  while(state.pending83?.length&&gift(state,state.pending83[0]))state.pending83.shift();
  const old=new Set((state.weekLog82||[]).map(r=>r[1]));
  (state.themes81||[]).forEach((d,i)=>{if(d)old.add(i)});
  for(let i=0;i<9;i++)if((all||old.has(i))&&!state.house.copies.includes(100+i))gift(state,i)
 }
 function badge(){
  const el=$('mail83');if(!el)return;
  const unread=live().some(x=>!x.seen||x.course<0&&(x.coins||x.prop>=0)&&!x.claimed);
  el.classList.toggle('new83',unread);el.setAttribute('aria-label',unread?'信箱，有新信或獎勵':'信箱')
 }
 async function refresh(force=false){
  const who=syncAgent?.current;
  if(who!==child){child=who;items=[];loading=null;last=0;issue=''}
  badge();if(!who||!syncAgent.signedIn)return;
  if(loading)return loading;
  if(!force&&Date.now()-last<60000)return;
  last=Date.now();
  loading=syncAgent.api('mail',{slot:who.slot}).then(r=>{
   if(child!==who)return;
   items=r.items;skew=r.now-Date.now();issue=''
  }).catch(()=>{if(child===who)issue='信箱連線暫停，請稍後重試。'}).finally(()=>{if(child===who){loading=null;badge()}});
  return loading
 }
 const expires=m=>new Date(m.ends-1+28800000).toISOString().slice(0,16).replace('T',' ');
 function rewards(m){
  return (m.coins?'金幣 × '+m.coins+'　':'')+(m.prop>=0?gifts[m.prop]:'')
 }
 async function box(){
  if(!syncAgent?.current||!syncAgent.signedIn)return panel('信箱','<div class="post83">'+pic83(4)+'<h3>小隊長的信箱</h3><p>登入 Google 並選擇雲端小孩檔案，就能收信、領禮物。</p></div><div class="bottomActions">'+action('close','回小屋')+action('family','家庭檔案','','primary')+'</div>');
  const who=syncAgent.current;
  panel('信箱','<p id="pending83">正在收信…</p>');
  const el=$('pending83');await refresh(true);if(!el.isConnected||!pop.open||who!==syncAgent.current)return;
  const letters=live().map(m=>action('letter83',pic83(m.course>=0?1:4)+'<span>'+esc(m.title)+'<small>'+(!m.seen?'未讀 · ':'')+(m.course>=0?'主題任務':m.claimed?'已領取':rewards(m)?'待領取':'通知')+'</small></span>',m.id,'row83')).join('');
  panel('信箱','<div class="post83">'+(issue?'<p>'+issue+'</p>':'')+(letters||(!issue?pic83(4)+'<p>目前沒有信件。</p>':''))+'</div><div class="bottomActions">'+action('close','回小屋')+action('mail83','重新收信','','primary')+'</div>')
 }
 function letter(id){
  const m=live().find(x=>x.id===id);if(!m)return box();
  const who=child;
  if(!m.seen)syncAgent.api('mailRead',{slot:who.slot,id}).then(r=>{if(who===child){m.seen=r.seen;badge()}}).catch(()=>{});
  const go=m.course>=0?action('event84','查看任務',id+1000,'primary'):rewards(m)&&!m.claimed?action('claim83','領取獎勵',id,'primary'):'';
  panel('小隊來信','<div class="post83">'+pic83(m.prop>=0?m.prop+9:4)+'<h3>'+esc(m.title)+'</h3><p class="letter83">'+esc(m.note)+'</p><b>'+(m.course>=0?'完成三項任務可得 ':m.claimed?'已領取 ':'')+rewards(m)+'</b><p>台灣時間 '+expires(m)+' 截止</p>'+(go&&m.course<0?'<small>每份小孩檔案限領一次，放入目前的'+grades[g]+'進度。</small>':'')+'</div><div class="bottomActions">'+action('mail83','回信箱')+go+'</div>')
 }
 async function claim(id){
  const who=child,m=live().find(x=>x.id===id);if(!m||m.claimed||who!==syncAgent.current)return;
  try{
   await syncAgent.claim83(id);m.claimed=Date.now();badge();letter(id);notice('已收到 '+rewards(m))
  }catch(e){notice(e.code===409?'進度或領取狀態已更新，請重新整理。':e.code===422?'請檢查家具及金幣容量。':'未確認領取結果，請重新收信。')}
 }
 function group(id,title,s,k,expires='',state=S){
  const event=id!==0,old=event&&state.theme83?.[id]?.[2],record=state.events84?.[id];
  const courses=event?season84(s):[0,1,2,3,4,5];
  const tasks=courses.map((subject,i)=>({
   key:event?id*10+i:subject,s:subject,title:study81.topics[subject],
   d:(event?(old||record?.days[i]):state.theme83?.[subject]?.[2])||(data.fullUnlock?1:0)
  }));
  const n=tasks.filter(t=>t.d).length;
  return {id,title,s,k,expires,tasks,n,d:n===tasks.length?Math.max(...tasks.map(t=>t.d)):0}
 }
 function groups(history=false,state=S){
  const list=live().filter(m=>m.course>=0).map(m=>group(m.id+1000,m.title,m.course,m.prop,expires(m),state));
  list.push(group(0,'小島尋寶隊',0,-1,'',state));
  if(history){
   const ids=new Set([...Object.keys(state.events84||{}),...Object.keys(state.theme83||{})].map(Number));
   for(const id of ids){
    if(id<1000||list.some(t=>t.id===id))continue;
    const old=state.theme83?.[id],r=state.events84?.[id],s=r?.s??old?.[0],k=r?.k??old?.[1];
    if(!season84(s)||!gifts[k])continue;
    const saved=group(id,gifts[k]+'活動',s,k,'',state);
    if(saved.d)list.push({...saved,archived:true})
   }
  }
  return list
 }
 function themes(focus){
  const list=groups();
  if(focus!=null)list.sort((a,b)=>Number(b.id===focus)-Number(a.id===focus));
  const rows=list.map(t=>{
   const title=esc(t.title),reward='每項送一件家具';
   const info=t.d?'已獲得主題章':t.id?'全部完成可得主題章和'+gifts[t.k]:reward+'，全部完成得主題章';
   const buttons=t.tasks.map(v=>action('weekGo81',(t.id?tile(v.s):pic83(v.s+9))+'<span>'+v.title+'<small>'+subjects[v.s]+(t.id?' · 5 題':' · '+gifts[v.s])+'</small></span><em>'+(v.d?'✓ 再練':'出發')+'</em>',v.key,'row83'+(v.d?' done84':''))).join('');
   return '<section class="set84"><div class="head84"><b>'+title+'</b><span>'+t.n+' / '+t.tasks.length+'</span></div><small>'+info+(t.expires?'<br>'+t.expires+' 截止':'')+'</small>'+buttons+'</section>'
  }).join('');
  panel('主題任務','<div class="post83"><p>每項練習 5 題，不扣血。可以一天玩一項！</p>'+rows+'</div><div class="bottomActions">'+action('vTasks','回任務')+action('cabinet81','看成就','','primary')+'</div>')
 }
 function startTask(key){
  for(const team of groups()){
   const task=team.tasks.find(t=>t.key===key);if(!task)continue;
   selectSubject(task.s);start(track.stage,'theme',study81.weekIds(task.s,g,S.hard,Math.floor(track.stage/6)));
   b.task83={...task,id:team.id,k:team.k,course:team.s,theme:team.title};return
  }
  themes();notice('這個任務已結束。')
 }
 function complete(task,d){
  const {id,key,s,k,course,theme}=task;
  const current=group(id,theme,course,k);
  const replay=current.tasks.find(t=>t.key===key).d;
  if(!replay){
   if(!id)(S.theme83??={})[key]=[s,s,d];
   else{
    const event=(S.events84??={})[id]??={s:course,k,days:[0,0,0]};
    event.days[key%10]=d
   }
  }
  const next=group(id,theme,course,k),unlocked=!replay&&!!next.d;
  let note='<p>'+esc(theme)+'　'+next.n+' / '+next.tasks.length+' 項完成</p>';
  if(!replay&&(!id||unlocked)){
   const item=id?k:s,got=gift(S,item);
   if(!got)(S.pending83??=[]).push(item);
   note+='<p>'+pic83(item+9)+gifts[item]+(got?'已放進我的家具！':'待領取，請先騰出家具空間。')+'</p>'
  }
  if(replay)note+='<p>這一項已經完成囉！</p>';
  return {unlocked,note,team:next}
 }
 function act(a,i){
  if(a==='event84')themes(i);else if(a==='mail83')box();else if(a==='letter83')letter(i);else if(a==='claim83')claim(i);else return false;
  return true
 }
 setInterval(()=>{if(!document.hidden&&!b)refresh()},90000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!b)refresh()});
 return {gifts,gift,migrate,refresh,act,groups,complete,themes,startTask,esc}
})();
