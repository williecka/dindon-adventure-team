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
 function earn(won){
  const d=study81.day(),s=b.subject,log=history();
  let notes='';
  if(b.mode==='theme'){
   const k=b.themeWeek81,old=log.find(r=>r[0]===k);
   S.week81=[k,5];
   if(!old){
    log.unshift([k,s,d]);S.weekLog82=log;
    (S.themes81??=[])[s]=d;
    notes+=banner(tile(s),study81.topics[s]+'章',20,d)
   }else notes+='<p>本週的「'+study81.topics[s]+'章」已於 '+date(old[2])+' 獲得。</p>'
  }
  if(b.skill82)notes+=banner(tile(s),skill[s],10,d);
  if(b.mode==='quest'&&won&&boss(b.stage)&&!S.boss82?.[b.world]&&!b.priorBoss82){
   (S.boss82??=[])[b.world]=d;
   notes+=banner(wildArt(b.stage),worlds[b.world][0]+'勇士',15,d)
  }
  return notes
 }
 function rows(){
  const all=!!data.fullUnlock;
  const stars=skill.map((name,i)=>({name,img:tile(i),desc:subjects[i]+'累積答對 5 題',d:S.stamps81?.[i]||0,progress:Math.min(5,S.count81?.[i]||0)+' / 5',points:10}));
  const bosses=worlds.map(([name],i)=>{
   const stage=i*6+5,done=subjects.some((_,s)=>pathFor(s).stars[stage]>0);
   return {name:name+'勇士',img:wildArt(stage),desc:'任一科通過 '+(i+1)+'-6 首領戰',d:S.boss82?.[i]||(done||all?1:0),points:15}
  });
  const log=history(),wk=study81.week(),current=study81.topic();
  const weeks=log.map(([k,s,d])=>({name:study81.topics[s]+'章',img:tile(s),desc:k===wk?'本週主題':'挑戰週 '+date(k*7-3),d,points:20}));
  if(!log.some(r=>r[0]===wk))weeks.unshift({name:study81.topics[current]+'章',img:tile(current),desc:'本週主題 · 完成 5 題',d:study81.weekly()===5?1:0,points:20});
  if(all)study81.topics.forEach((name,i)=>{if(!weeks.some(r=>r.name===name+'章'))weeks.push({name:name+'章',img:tile(i),desc:'測試收藏',d:1,points:20})});
  return [weeks,stars,bosses]
 }
 function summary(){
  const list=rows().flat(),got=list.filter(v=>v.d);
  return {count:got.length,total:list.length,points:got.reduce((sum,v)=>sum+v.points,0)}
 }
 function show(page=0){
  const {count,total,points}=summary(),sets=rows(),names=['每週主題','學習','冒險'];
  const tabs=names.map((name,i)=>action(i?'awards82':'weeklyList82',name+'<small>'+sets[i].filter(v=>v.d).length+' / '+sets[i].length+'</small>',i,i===page?'selected':'')).join('');
  const cards=sets[page].map(({name,img,d,points,desc,progress})=>'<article class="'+(d?'earned82':'locked82')+'">'+medal(img,d)+'<div><b>'+name+'</b><small>'+desc+'</small><strong>'+(d?time(d):'未達成'+(progress?' · '+progress:''))+'</strong></div><em>'+points+' 點</em></article>').join('');
  panel('成就','<section class="awards82"><div class="score82"><b>'+grades[g]+'　'+points+' 成就點</b><span>已收集 '+count+' / '+total+'</span><progress max="'+total+'" value="'+count+'"></progress></div><div class="tabs">'+tabs+'</div>'+cards+'</section><div class="bottomActions">'+action('vBooks','回收集冊')+(page===0?action('weekly81','本週挑戰','','primary'):action('map','選擇關卡','','primary'))+'</div>')
 }
 return {show,summary,earn}
})();
