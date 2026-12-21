'use strict';
const trophy82=(()=>{
 const skill=['單字星','數學星','推理星','創作星','觀察星','書寫星'];
 const date=d=>d>1?new Date(d*86400000).toISOString().slice(0,10).replaceAll('-','/'):'';
 const time=d=>d===1?'已解鎖 · 無日期紀錄':'獲得於 '+date(d);
 const weekOf=d=>Math.floor((d+3)/7);
 function history(){
  const rows=new Map((S.weekLog82||[]).map(row=>[row[0],row]));
  // Older saves hold only the most recent award per subject. Do not invent missing dates.
  (S.themes81||[]).forEach((d,s)=>{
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
   const {id,k,title}=b.task83;
   if(!S.theme83?.[id]){
    (S.theme83??={})[id]=[s,k,d];
    const got=post83.gift(S,k);
    if(!got)(S.pending83??=[]).push(k);
    notes+=banner(pic83(9+k),post83.esc(title)+'章',20,d)+'<p>'+post83.gifts[k]+(got?'已放進我的家具！':'待領取，請先騰出家具空間。')+'</p>'
   }else notes+='<p>這個主題已獲得成就章與家具。</p>'
  }
  if(b.mode==='quest'&&won&&boss(b.stage)&&!S.boss82?.[b.world]&&!b.priorBoss82){
   (S.boss82??=[])[b.world]=d;
   notes+=banner(wildArt(b.stage),worlds[b.world][0]+'勇士',15,d)
  }
  return notes
 }
 function rows(){
  const all=!!data.fullUnlock;
  const stars=levels.flatMap((n,j)=>skill.map((name,i)=>{
   const score=S.count81?.[i]||0;
   return {name:subjects[i]+' · '+['小新手','小達人','大師','傳奇'][j],img:tile(i),desc:'累積答對 '+n+' 題',d:S.dates83?.['L'+i+'N'+n]||(all||score>=n?1:0),progress:Math.min(n,score)+' / '+n,points:10}
  }));
  skill.forEach((name,i)=>{if(S.stamps81?.[i]>1)stars.push({name,desc:'紀念章 · 累積答對 5 題',img:tile(i),d:S.stamps81[i],points:10})});
  const special=challenges.map(([name,kind,target],i)=>({name,img:pic83(8),desc:kind?'連續答對 '+target+' 題':'連續 '+target+' 天每天作答',d:S.dates83?.['C'+i]||(all?1:0),progress:Math.min(target,S.streak83?.[kind+1]||0)+' / '+target,points:30}));
  const bosses=worlds.map(([name],i)=>{
   const stage=i*6+5,done=subjects.some((_,s)=>pathFor(s).stars[stage]>0);
   return {name:name+'勇士',img:wildArt(stage),desc:'任一科通過 '+(i+1)+'-6 首領戰',d:S.boss82?.[i]||(done||all?1:0),points:15}
  });
  const tasks=post83.tasks();
  for(const [id,[s,k]] of Object.entries(S.theme83||{}))if(!tasks.some(x=>x.id===+id))tasks.push({id:+id,title:post83.gifts[k],k,s});
  const themes=tasks.map(({id,title,k,s})=>({name:post83.esc(title)+'章',img:pic83(k+9),desc:subjects[s]+' · 完成五題',d:S.theme83?.[id]?.[2]||(all?1:0),points:20}));
  for(const [,s,d] of history())themes.push({name:study81.topics[s]+'紀念章',img:pic83(s+9),desc:'歷年活動',d,points:20});
  return [themes,stars,bosses,special]
 }
 function summary(){
  const list=rows().flat(),got=list.filter(v=>v.d);
  return {count:got.length,total:list.length,points:got.reduce((sum,v)=>sum+v.points,0)}
 }
 function show(page=0){
  const {count,total,points}=summary(),sets=rows(),names=['主題','學習','冒險','特別'];
  const tabs=names.map((name,i)=>action(i?'awards82':'weeklyList82',name+'<small>'+sets[i].filter(v=>v.d).length+' / '+sets[i].length+'</small>',i,i===page?'selected':'')).join('');
  const cards=sets[page].map(({name,img,d,points,desc,progress})=>'<article class="'+(d?'earned82':'locked82')+'">'+medal(img,d)+'<div><b>'+name+'</b><small>'+desc+'</small><strong>'+(d?time(d):'未達成'+(progress?' · '+progress:''))+'</strong></div><em>'+points+' 點</em></article>').join('');
  panel('成就','<section class="awards82"><div class="score82"><b>'+grades[g]+'　'+points+' 成就點</b><span>已收集 '+count+' / '+total+'</span><progress max="'+total+'" value="'+count+'"></progress></div><div class="tabs">'+tabs+'</div>'+cards+'</section><div class="bottomActions">'+action('vBooks','回收集冊')+(page===0?action('weekly81','主題任務','','primary'):action('map','選擇關卡','','primary'))+'</div>')
 }
 return {show,summary,earn,track}
})();
