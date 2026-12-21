'use strict';
const trophy82=(()=>{
 const skill=['單字星','數學星','推理星','創作星','觀察星','書寫星'];
 const date=d=>d>1?new Date(d*86400000).toISOString().slice(0,10).replaceAll('-','/'):'';
 const time=d=>d===1?'已解鎖 · 無日期紀錄':'獲得於 '+date(d);
 const weekOf=d=>Math.floor((d+3)/7);
 function history(state=S){
  const rows=new Map((state.weekLog82||[]).map(row=>[row[0],row]));
  // Older saves hold only the most recent award per subject. Do not invent missing dates.
  (state.themes81||[]).forEach((d,s)=>{
   if(d>1&&!rows.has(weekOf(d)))rows.set(weekOf(d),[weekOf(d),s,d])
  });
  return [...rows.values()].sort((a,b)=>b[0]-a[0])
 }
 function medal(img,unlocked){
  return '<span class="medal82 '+(unlocked?'gold82':'')+'">'+img+'</span>'
 }
 function banner(img,name,points,when){
  return '<div class="won82">'+medal(img,true)+'<div><small>成就達成　＋'+points+' 點</small><strong>'+name+'</strong><small>'+time(when)+'</small></div></div>'
 }
 const levels=[10,100,1000,10000];
 const challenges=[['三日探險家',0,3],['七日勇士',0,7],['三十日傳奇',0,30],['連擊高手',1,20],['百題不敗',1,100],['超級連擊王',1,300]];
 function track(ok){
  const d=study81.day(),state=S.streak83??=[0,0,0,0,0];
  if(d>state[0]){state[1]=state[0]===d-1?state[1]+1:1;state[0]=d}
  state[2]=ok?state[2]+1:0;
  state[3]=Math.max(state[3],state[1]);state[4]=Math.max(state[4],state[2]);
  const award=(k,name,img,points)=>{
   if(S.dates83?.[k])return;
   (S.dates83??={})[k]=d;
   b.note83=(b.note83||'')+banner(img,name,points,d)
  };
  const n=(S.count81?.[subject]||0)+1;
  if(ok&&levels.includes(n))award('L'+subject+'N'+n,subjects[subject]+'答對 '+n+' 題',tile(subject),10);
  challenges.forEach(([name,which,target],i)=>{if(state[3+which]>=target)award('C'+i,name,pic83(8),30)})
 }
 function earn(won){
  const d=study81.day(),s=b.subject;
  let notes=b.note83||'';
  if(b.mode==='theme'){
   const {unlocked,note,team}=post83.complete(b.task83,d);
   if(unlocked)notes+=banner(team.id?pic83(team.k+9):pic83(1),post83.esc(team.title)+'章',20,d);
   notes+=note
  }
  if(b.mode==='quest'&&won&&boss(b.stage)&&!S.boss82?.[b.world]&&!b.priorBoss82){
   (S.boss82??=[])[b.world]=d;
   notes+=banner(wildArt(b.stage),worlds[b.world][0]+'勇士',15,d)
  }
  return notes
 }
 function book(state=S){
  const all=!!data.fullUnlock,legacy=[];
  // Milestones keep independent dates and points. Each series occupies a single card.
  function series(name,img,targets,amount,readDate,word,points,best=amount){
   const log=targets.map((target,i)=>({target,name:word(target),d:readDate(i,target)||(all||best>=target?1:0),points}));
   const past=log.filter(v=>v.d);
   const next=log.find(v=>!v.d),goal=next||log.at(-1);
   return {name,img,log:past,desc:goal.name,points,n:next?Math.min(amount,goal.target):goal.target,
    max:goal.target,d:next?0:goal.d,step:next?past.length+1:targets.length,steps:targets.length}
  }
  const stars=subjects.map((label,i)=>{
   if(state.stamps81?.[i]>1)legacy.push({name:skill[i],d:state.stamps81[i],points:10});
   return series(label,tile(i),levels,state.count81?.[i]||0,(_,n)=>state.dates83?.['L'+i+'N'+n],n=>'累積答對 '+n+' 題',10)
  });
  const streak=state.streak83||[0,0,0,0,0],days=study81.day()-streak[0]>1?0:streak[1];
  const special=[0,1].map(kind=>{
   const off=kind*3;
   const v=series(kind?'連擊高手':'天天探險家',kind?pic83(8):pic83(6),challenges.slice(off,off+3).map(c=>c[2]),
    kind?streak[2]:days,i=>state.dates83?.['C'+(off+i)],n=>kind?'連續答對 '+n+' 題':'連續學習 '+n+' 天',30,streak[3+kind]);
   v.best=streak[3+kind];v.unit=kind?'題':'天';return v
  });
  const bosses=worlds.map(([name],i)=>{
   const stage=i*6+5,done=subjects.some((_,s)=>(s===0?state:state.tracks?.[s])?.stars?.[stage]>0);
   return {name:name+'勇士',img:wildArt(stage),desc:'任一科通過 '+(i+1)+'-6 首領戰',d:state.boss82?.[i]||(done||all?1:0),points:15}
  });
  const themes=post83.groups(true,state).map(t=>({name:t.title+'章',id:t.id,img:t.id?pic83(t.k+9):pic83(1),
   last:Math.max(...t.tasks.map(x=>x.d)),desc:'完成全部 '+t.tasks.length+' 項任務',n:t.n,max:t.tasks.length,d:t.d,points:20,archived:t.archived}));
  for(const [,s,d] of history(state))legacy.push({name:study81.topics[s]+'紀念章',d,points:20});
  for(const i of state.legacy84||[]){
   const d=state.theme83?.[i]?.[2];if(d)legacy.push({name:study81.topics[i]+'紀念章',d,points:20})
  }
  const sets=[themes,stars,bosses,special];
  const earned=sets.flat().flatMap(v=>v.log?v.log.map(r=>({...r,name:v.name+' · '+r.name})):(v.d?[v]:[]));
  const points=[...earned,...legacy].reduce((n,v)=>n+v.points,0);
  return {sets,legacy,earned,points,count:earned.length,total:sets.flat().reduce((n,v)=>n+(v.steps||1),0)}
 }
 function summary(){
  const {points,count,total}=book();return {points,count,total}
 }
 function records(rows){
  return rows.map(v=>'<div class="record84"><b>'+post83.esc(v.name)+'</b><span>+'+v.points+' 點</span><small>'+time(v.d)+'</small></div>').join('')
 }
 function card(v,multiple){
  const done=!!v.d,log=v.log||[],theme=v.id!==undefined;
  const tag=v.steps?'<span class="rank84">第 '+v.step+' 階</span>':'';
  const progress=v.max&&!done?'<div class="meter84"><progress value="'+v.n+'" max="'+v.max+'"></progress><strong>'+v.n+' / '+v.max+'</strong></div>':'';
  const details=done?'<strong>✓ '+(v.steps?'全部達成':'已達成')+(v.d>1?' · '+time(v.d):'')+'</strong>':
   v.last>1?'<small>最近完成任務　'+date(v.last)+'</small>':v.unit?'<small>最佳紀錄 '+v.best+' '+v.unit+'</small>':!v.max?'<small>還沒達成</small>':'';
  const more=log.length?'<details><summary>已達成 '+log.length+' 階　共 '+log.length*v.points+' 點</summary>'+records(log)+'</details>':'';
  const go=multiple&&theme&&!done&&!v.archived?action('event84','查看任務 ›',v.id,'go84'):'';
  return '<article class="'+(done?'earned82':'locked82')+'"><div class="award84">'+medal(v.img,done||log.length)+'<div><b>'+post83.esc(v.name)+'</b>'+tag+'<small>'+v.desc+'</small></div><em>'+v.points+' 點</em></div>'+progress+details+more+go+'</article>'
 }
 function show(page=0){
  const {sets,legacy,earned,points,count,total}=book(),names=['主題','學習','冒險','特別'];
  const tabs=names.map((name,i)=>action(i?'awards82':'weeklyList82',name,i,i===page?'selected':'')).join('');
  const recent=[...earned,...legacy].sort((a,b)=>b.d-a.d);
  const archive=recent.length?'<details class="archive84"><summary>獲得紀錄'+(legacy.length?' · 含舊版紀念章':'')+'</summary>'+records(recent)+'</details>':'';
  const score='<div class="score82"><b>'+grades[g]+'　'+points+' 成就點</b><span>達成 '+count+' / '+total+'</span><progress max="'+total+'" value="'+count+'"></progress></div>';
  const foot=page===0?action('weekly81','主題任務','','primary'):action('map','選擇關卡','','primary');
  panel('成就','<section class="awards82 shelf84">'+score+action('awShop86','成就商店　'+reward86.tally().points+' 點 ›',page,'link86')+archive+'<div class="tabs">'+tabs+'</div>'+sets[page].map(v=>card(v,sets[page].length>1)).join('')+'</section><div class="bottomActions">'+action('vBooks','回收集冊')+foot+'</div>')
 }
 return {book,show,summary,earn,track}
})();
