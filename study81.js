'use strict';
// Only numeric counters, dates and existing question IDs are saved. No paths or transcripts.
const study81=(()=>{
 const abc=Object.keys(pen78.glyphs),day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
 const week=()=>Math.floor((day()+3)/7);
 const topics=['單字尋寶','數字探險','線索偵探','彩色拼圖','自然觀察','書寫挑戰'];
 const topic=()=>week()%topics.length;
 const weekly=()=>S.week81?.[0]===week()?S.week81[1]:0;
 const badgeNames=['單字星','數學星','推理星','創作星','觀察星','書寫星'];
 const favorites=()=>S.fav81??=[];
 const stamps=()=>S.stamps81||[];
 const traced=()=>Object.entries(S.trace81||{}).filter(([i,v])=>abc[i]&&v[0]>0).sort((a,b)=>b[1][0]-a[1][0]);
 function trace(c,failed=false){
  const i=abc.indexOf(c);if(i<0)return;
  const v=(S.trace81??={})[i]??=[0,0,0];
  if(failed){v[0]=Math.min(99,v[0]+1);v[1]=day()}
  else v[2]=Math.min(999,v[2]+1);
  save()
 }
 function free(page=0){
  stopAudio();
  const options=['注音','大寫','小寫','聲調'],start=[0,37,63,89,93],focus=traced().filter(([,v])=>v[1]===day()).slice(0,5);
  const key=i=>action('choose81',abc[i],i);
  panel('自由練字本','<div class="free81">'+(favorites().length?'<div class="again81">想再練 '+favorites().map(key).join('')+'</div>':'')+(focus.length?'<div class="again81">今天重描 '+focus.map(([i])=>key(+i)).join('')+'</div>':'')+
    '<div class="tabs">'+options.map((t,i)=>action('letters81',t,i,page===i?'selected':'')).join('')+'</div>'+
    '<p>選一個字，跟著箭頭寫。不限次數，不扣血。</p><div class="abc81">'+abc.slice(start[page],start[page+1]).map((_,i)=>key(start[page]+i)).join('')+'</div></div><div class="bottomActions">'+action('review','複習本')+action('mapWrite81','寫字關卡','','primary')+'</div>')
 }
 function write(i){
  if(!abc[i])return;
  stopAudio();
  const c=abc[i],hint=i<37?'注音':i<63?'大寫':i<89?'小寫':['二聲','三聲','四聲','輕聲'][i-89];
  panel('自由練字本　'+c,'<div id="pad81"></div><div class="row">'+action('free81','選字')+action('fav81',favorites().includes(i)?'取消收藏':'想再練',i)+action('buddy81',partner()+'陪我')+'</div>');
  const before=S.trace81?.[i]?.[0]||0,cue=i<37?writing78.cue[c]:null;
  writing78.open({a:c,prompt:c,meaning:hint,label:'跟著紅線寫',voice:[cue||(/[a-z]/i.test(c)?c.toUpperCase():hint)]},$('pad81'),()=>{
   const v=S.trace81[i];if(v&&v[0]===before)v[0]=0;
   save();write(i==36?0:i==62?37:i==88?63:i==92?89:i+1)
  });
 }
 const schedule=s=>pathFor(s).spaced81||[];
 function due(s){
  const ids=schedule(s).filter(v=>v[1]<=day()).sort((a,b)=>a[1]-b[1]||b[3]-a[3]).map(v=>v[0]);
  return [...new Set([...ids,...pathFor(s).miss])].slice(0,10)
 }
 function record(ok){
  const rows=track.spaced81??=[],k=rows.findIndex(x=>x[0]===q.id),old=k<0?null:rows.splice(k,1)[0];
  if(!ok)rows.unshift([q.id,day(),0,Math.min(99,(old?.[3]||0)+1)]);
  else if(old||track.miss.includes(q.id)){
   const n=old?.[2]||0;
   if(n<3)rows.unshift([q.id,day()+[1,3,7][n],n+1,old?.[3]||1])
  }
  rows.length=Math.min(rows.length,60);
  if(ok){
   const counts=S.count81??=Array(6).fill(0);
   counts[subject]=Math.min(99999,counts[subject]+1);
   if(counts[subject]===5)(S.stamps81??=[])[subject]=day()
  }
 }
 function book(s){
  const n=due(s).length,next=schedule(s).filter(v=>v[1]>day()).map(v=>v[1]-day());
  const hint=next.length?'下次練習在 '+Math.min(...next)+' 天後':'答錯的題目會安排在這裡。';
  return '<div class="plan81">'+action('free81','自由練字本')+(n?action('smart81','智慧複習 '+n+' 題',s,'primary'):'')+'</div><small class="hint81">'+(n?'優先練到期和常錯的題目。':hint)+'</small>'
 }
 function report(){
  const weak=[];
  for(let s=0;s<subjects.length;s++){
   const kinds=new Map();
   for(const [id,,n,times] of schedule(s)){
    const t=lesson(id,g),name=t?.kind||t?.label||subjects[s];
    kinds.set(name,(kinds.get(name)||0)+times)
   }
   const top=[...kinds.entries()].sort((a,b)=>b[1]-a[1])[0];
   if(top)weak.push('<p>'+subjects[s]+' · '+escapeName(top[0])+'　'+top[1]+' 次錯誤 '+(due(s).length?action('smart81','去練習',s):'已排複習')+'</p>')
  }
  const chars=traced().slice(0,6);
  return '<section class="coach81"><b>'+grades[g]+' · 目前需要多練習</b>'+(weak.join('')||'<p>目前沒有待追蹤的錯題。</p>')+(chars.length?'<p>曾經重描，點字再練</p>'+chars.map(([i,v])=>action('choose81',abc[i]+' × '+v[0],i)).join(' '):'')+'<small>依目前年級各科最近 60 筆追蹤題目統計，與上方週報分開。答對後隔 1、3、7 天再練。只保存題號、字形編號、次數與日期。</small></section>'
 }
 function weeklyPage(){
  const s=topic();
  panel('每週主題冒險','<div class="coach81">'+tile(s)+'<h3>'+topics[s]+'</h3><p>'+grades[g]+' · '+subjects[s]+'　五種練習各一題</p><p>挑戰時不扣血。答完五題就能收藏本週紀念章。每週一換主題。</p><b>本週 '+(weekly()===5?'已完成':'尚未完成')+'</b></div><div class="bottomActions">'+action('vTasks','回任務')+action('weekGo81','開始挑戰','','primary')+'</div>')
 }
 function weekIds(s,j,h,w){
  const rows=library(s,j,h);
  return chapterSet68(s,j,h,w).map((pool,i)=>{
   // The counting lane for advanced preschool English comes from cross-subject tasks.
   const choices=pool.length?pool:bridgeRows(s,j,w),k=choices[(week()+i)%choices.length];
   return (pool.length?rows[k]:k).id
  })
 }
 function startWeek(){
  const s=topic();selectSubject(s);
  start(track.stage,'theme',weekIds(s,g,S.hard,Math.floor(track.stage/6)));b.themeWeek81=week()
 }
 function finish(){
  let text='';
  if(b.mode==='theme'){
   S.week81=[b.themeWeek81,5];(S.themes81??=[])[subject]=day();text='<p>本週紀念章 · '+topics[subject]+'</p>'
  }
  const log=S.diary81??=[];
  log.unshift([day(),subject,b.correct,b.wrong,b.stage,Number(b.mode==='quest')]);log.length=Math.min(10,log.length);
  return text
 }
 function cabinet(){
  const rows=(S.diary81||[]).map(([d,s,c,w,k,quest])=>'<p>'+new Date(d*864e5).toISOString().slice(5,10).replace('-','/')+'　'+subjects[s]+(quest?' '+stageName(k).split('　')[0]:' 練習')+'　答對 '+c+' / '+(c+w)+'</p>');
  const gallery=S.drawings.filter(Boolean).map(url=>'<img class="mini81" alt="我的畫作" src="'+url+'">').join('');
  panel('小屋展示櫃','<div class="coach81"><b>'+partner()+'的成就收藏冊</b><p>'+grades[g]+' · 每科累積答對五題，收集一顆星。</p><div class="badges81">'+badgeNames.map((t,i)=>'<div>'+tile(i)+t+'<br>'+(stamps()[i]?icon('star'):Math.min(5,S.count81?.[i]||0)+' / 5')+'</div>').join('')+'</div><p>本週紀念章 · '+(weekly()===5?topics[topic()]:'還沒拿到')+'</p><small>已收藏 '+(topics.filter((_,i)=>S.themes81?.[i]).join('、')||'0 枚')+'</small>'+(gallery?'<h3>我的畫作</h3>'+gallery:'')+'<h3>成長日記</h3>'+(rows.join('')||'完成冒險後就會留下紀錄。')+'</div><div class="bottomActions">'+action('rmEnter','回小屋')+action('weekly81','本週挑戰','','primary')+'</div>')
 }
 function act(a,i){
  if(b||!a.endsWith('81'))return false;
  if($('pad81')&&a!=='fav81'&&a!=='buddy81')stopAudio();
  if(a==='fav81'&&abc[i]){
   const stars=favorites(),idx=stars.indexOf(i);
   if(idx<0)stars.push(i);else stars.splice(idx,1);
   save();pop.querySelector('[data-act=fav81]').textContent=idx<0?'取消收藏':'想再練'
  }else if(a==='buddy81'){
   const id=houseId(),j=$('send78').disabled?4:3;
   stopAudio();notice(partnerVoice76.lines[id][j]);partnerVoice76.say(id,j)
  }else if(a==='free81')free();else if(a==='letters81')free(i);else if(a==='choose81')write(i);
  else if(a==='weekGo81')startWeek();else if(a==='weekly81')weeklyPage();else if(a==='cabinet81')cabinet();
  else if(a==='smart81'){const ids=due(i);if(ids.length){selectSubject(i);start(track.stage,'review',ids)}}
  else if(a==='mapWrite81'){selectSubject(5);mapPanel()}
  else if(a==='gentle81'){S.gentle81=!S.gentle81;save();mapPanel(worldChoice,stepChoice)}
  else if(a==='readMap81')play63([subjects[subject],chapter68.titles(subject,g,S.hard,worldChoice)[stepChoice%6],'按出發冒險，開始挑戰。'],true);
  else return false;
  return true
 }
 return {weekIds,week,book,write,act,trace,day,record,finish,report,topics,weekly,topic}
})();
