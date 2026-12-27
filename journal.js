'use strict';
// History contains only counts, local calendar days and numeric choices. No raw answers.
function initAlbum(state){
 if(state.album?.length===wilds.length)return;
 const legacy=state.album||[];
 state.album=wilds.map(()=>0);
 legacy.forEach((count,i)=>{
  const k=legacy.length===10&&i>=3?(i-3)*6+5:i;
  if(count&&k<wilds.length)state.album[k]=count
 });
 for(const track of [state,...(state.tracks||[]).slice(1)])for(const [k,v] of Object.entries(track?.stars||{}))if(v>0&&k>=0&&k<wilds.length)state.album[k]||=1
}
const journal=(()=>{
 const day=(now=new Date())=>Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000;
 const shortDate=d=>{const t=new Date(d*86400000);return (t.getUTCMonth()+1)+'/'+t.getUTCDate()};
 const zeros=n=>Array(n).fill(0);
 function init(){
  // Imported wins already earned eligibility for the next purchase.
  if(!S.trials)S.trials=S.xp.map((v,i)=>v>=18?(i===2?15:goals[i][1]):v>=6?(i===2?3:goals[i][0]):0);
  initAlbum(S);
 }
 function range(s=subject,hard=S.hard){
  const list=pathFor(s)[hard?'recentPlus':'recentBasic']||[];
  const correct=list.reduce((a,n)=>a+n,0);
  const shift=data.fixed||list.length<10?0:correct>=9?6:correct<=5?-6:0;
  return {shift,correct,count:list.length,label:data.fixed?'固定難度':list.length<10?'觀察中':shift>0?'加深練習':shift<0?'打穩基礎':'穩定練習'}
 }
 function stage(n){return n+range().shift}
 let since=null,spent=0;
 function stop(){
  if(since!==null)spent+=Math.max(0,performance.now()-since);
  since=null
 }
 function resume(){
  if(since===null&&b&&!locked&&!b.finished&&!pop.open&&!document.hidden&&!$('parentTimer').open)since=performance.now()
 }
 document.addEventListener('visibilitychange',()=>document.hidden?stop():resume());
 for(const el of [document.getElementById('pop'),document.getElementById('parentTimer')])new MutationObserver(()=>el.open?stop():resume()).observe(el,{attributes:true,attributeFilter:['open']});
 function begin(){spent=0;since=null;resume()}
 function record(ok){
  stop();b.elapsed73=spent/1000;
  const d=day(),book=data.study??={};
  for(const date of Object.keys(book))if(+date<d-13)delete book[date];
  const row=book[d]??={};
  const stat=row[subject===5?40+g:g*5+subject]??=[0,0,0];
  stat[0]++;stat[1]+=Number(ok);stat[2]+=Math.min(120000,Math.round(spent));
  if(b.mode==='quest'){
   const key=b.hard?'recentPlus':'recentBasic';
   track[key]=[...(track[key]||[]).slice(-9),Number(ok)]
  }
 }
 const tasks=['答對 5 題','挑戰 2 個不同主題','贏得 2 場冒險'],targets=[5,2,2],coins=[5,8,10];
 const countBits=v=>v.toString(2).split('1').length-1;
 function daily(){return data.today?.date===day()?data.today:{date:day(),ok:0,topics:0,wins:0}}
 const values=t=>[t.ok,countBits(t.topics),t.wins];
 function settled(won){
  if(b.mode!=='quest')return '';
  const t=data.today=daily(),before=values(t);
  t.ok+=b.correct;t.topics|=1<<subject;t.wins+=Number(won);
  let bonus=0,notes='';
  values(t).forEach((v,i)=>{if(v>=targets[i]&&before[i]<targets[i])bonus+=coins[i]});
  if(bonus){S.coins+=bonus;notes='<p class="logWin">每日任務完成！ '+icon('coin')+' +'+bonus+'</p>'}
  if(!won)return notes;
  const i=S.hero,k=b.stage;
  if(S.album[k]++===0)notes+='<p class="logWin">'+icon('book')+' 新圖鑑 · '+title(k)+'</p>';
  const was=trial(i,maxForm(i)+1);
  if(i===2)S.trials[i]|=1<<subject;
  else S.trials[i]+=[Math.floor(b.correct/3),b.correct,0,b.savesMade||0,b.pairs||0][i];
  const now=trial(i,maxForm(i)+1);
  if(now&&!was.done&&now.done)notes+='<p>完成「'+labels[i]+'」！</p>';
  return notes
 }
 const goals=[[3,10],[12,40],[2,4],[4,12],[4,14]];
 const labels=['湧泉療癒','金角出擊','森林嚮導','堅岩守護','雙焰連擊'];
 function trial(i,n){
  if(n!==2&&n!==3)return null;
  const v=i===2?countBits(S.trials[i]):S.trials[i],target=goals[i][n-2];
  const hint=['每場每答對 3 題算一次，滿血也算','累積答對題數','用不同科目通關','發動減傷的次數','每連對 2 題算一次'][i];
  return {done:v>=target,text:labels[i]+' '+Math.min(v,target)+' / '+target,hint}
 }
 const title=i=>wilds[i][0];
 function index(page,body,foot){
  if(page===2)return notebook75(1,'<section class="journal report75">'+body+'</section>',action('review','回到練習','','primary'));
  panel(['每日冒險','怪物圖鑑','家長學習報告'][page],'<section class="journal">'+body+'</section><div class="bottomActions">'+action('close','回小屋')+foot+'</div>')
 }
 function questPage(){
  const t=daily(),a=values(t),n=Math.min(3,maxForm(S.hero)+1),ch=trial(S.hero,n);
  const cards=tasks.map((name,i)=>{
   const done=a[i]>=targets[i];
   return '<div class="dailyRow '+(done?'complete':'')+'">'+[icon('star'),icon('map'),icon('grade')][i]+'<div><b>'+name+'</b><progress max="'+targets[i]+'" value="'+Math.min(a[i],targets[i])+'"></progress></div><strong>'+(done?'✓ 已領':a[i]+' / '+targets[i])+'<small>'+icon('coin')+' '+coins[i]+'</small></strong></div>'
  }).join('');
  const i=S.hero,mission=maxForm(i)<3?'<div class="featured">'+art(i,1)+'<div><b>'+crew[i][1]+'的進化任務</b><br>'+ch.text+'<br><small>'+ch.hint+'，只計勝場。</small></div></div>':'';
  index(0,'<p><b>'+shortDate(day())+'　完成 '+a.filter((v,i)=>v>=targets[i]).length+' / 3</b></p>'+cards+'<p class="logHint">冒險結束自動發獎。各年級一起累積，每天午夜更新。</p>'+mission,action('growHero','進化',i)+action('map','選關卡','','primary'))
 }
 function album(pick,zone){
  const list=S.album,total=list.filter(Boolean).length;
  if(zone==null)zone=Math.floor((pick??track.stage)/6);
  const start=zone*6,local=list.slice(start,start+6);
  if(pick==null)pick=start+Math.max(0,local.findIndex(Boolean));
  const known=list[pick]>0,level=n=>(zone+1)+'-'+(n%6+1);
  const prev=(zone+6)%7,next=(zone+1)%7;
  const heading='<div class="area57">'+action('region57','‹',prev).replace('<button','<button aria-label="上一區"')+'<div><b>'+(zone+1)+' · '+worlds[zone][0]+'</b><small>本區 '+local.filter(Boolean).length+' / 6　全部 '+total+' / '+wilds.length+'</small></div>'+action('region57','›',next).replace('<button','<button aria-label="下一區"')+'</div>';
  const special=boss(pick)?bossArts[zone].name:wilds[pick][1];
  const lead='<div class="field57" style="background-image:url('+worlds[zone][1]+'.webp)">'+wildArt(pick,!known)+'<div><b>'+(known?title(pick):level(pick)+' · '+(boss(pick)?'神祕首領':'神祕怪物'))+'</b><small>'+(known?special+' · '+level(pick):'打贏這一關就能發現牠！')+'</small></div></div>';
  const note=known?wilds[pick][4]:'在任一科通過 '+level(pick)+'，就能看到牠的模樣和小知識。';
  const cards=local.map((count,j)=>{
   const i=start+j;
   return '<button data-act="specimen" data-i="'+i+'" aria-pressed="'+(i===pick)+'" class="action '+(i===pick?'selected ':'')+(boss(i)?'elite57':'')+'">'+wildArt(i,!count)+'<small>'+(count?title(i):level(i)+(boss(i)?' 首領':' 解鎖'))+'</small></button>'
  }).join('');
  index(1,heading+lead+boss411.card(pick)+'<div class="fieldNote note57">'+note+'</div><div class="specimens">'+cards+'</div>',action('trace57',pick<=track.stage?'前往 '+level(pick):'看冒險地圖',pick,'primary'))
 }

 const percent=(t,r)=>t?Math.round(100*r/t)+'%':'—';
 function report(older=false){
  const end=day()-(older?7:0),rows=subjects.map(()=>[0,0,0]),bars=[];
  let total=0,correct=0,ms=0;
  for(let d=end-6;d<=end;d++){
   let answers=0;
   for(const [k,[t,r,m]] of Object.entries(data.study?.[d]||{})){
    const row=rows[k>=40?5:k%5];
    row[0]+=t;row[1]+=r;row[2]+=m;
    total+=t;correct+=r;ms+=m;answers+=t
   }
   bars.push([shortDate(d),answers])
  }
  const top=Math.max(1,...bars.map(v=>v[1]));
  const mini=bars.map(([date,v])=>'<div><b>'+v+'</b><i style="height:'+Math.round(v/top*52)+'px"></i>'+date+'</div>').join('');
  const weak=rows.map(([t,r],i)=>({t,i,r})).filter(a=>a.t>=5&&a.r/a.t<.8).sort((a,b)=>a.r/a.t-b.r/b.t)[0];
  const tip=weak?'先練'+subjects[weak.i]+'，這科有 '+(weak.t-weak.r)+' 次答錯。可以從自由學習挑幾題一起解。':total?'每科作答滿 5 題後，會在這裡提醒你哪些科目需要多練習。':'還沒有答題紀錄。完成第一題就會開始統計。';
  const mins=ms<60000&&total?'不到 1 分':Math.round(ms/60000)+' 分';
  index(2,'<p><b>'+escapeName(currentPlayer().name)+' · 全年級</b><br>'+shortDate(end-6)+' ～ '+shortDate(end)+'　'+action('prevWeek',older?'近七天':'前七天',Number(!older))+'</p><div class="stats56"><b>'+mins+'<small>答題時間</small></b><b>'+total+'<small>作答次數</small></b><b>'+percent(total,correct)+'<small>正確率</small></b></div><div class="activity">'+mini+'</div><div class="fieldNote">'+tip+'</div>'+rows.map(([t,r],i)=>'<div class="subjectRow">'+tile(i)+'<b>'+subjects[i]+'</b><span>答對 '+r+' / '+t+'</span><strong>'+percent(t,r)+'</strong></div>').join('')+study81.report()+study81.diary()+'<p class="logHint">含冒險、複習、測驗與重試。每題最多計時 2 分鐘，保留 14 天。</p>',action('review','看自由學習','','primary'))
 }
 function act(a,i){
  if(a==='museReplay'&&!b){boss411.replay(i);return true}
  if(!['bookPage','prevWeek','specimen','adaptive','region57','trace57'].includes(a)||b)return false;
  if(a==='adaptive'){data.fixed=!data.fixed;save();settings()}
  if(a==='bookPage')[questPage,album,report][i]();
  if(a==='prevWeek')report(!!i);
  if(a==='specimen')album(i);
  if(a==='region57')album(null,i);
  if(a==='trace57')mapPanel(Math.floor(i/6),i);
  return true
 }
 return {init,range,stage,trial,record,begin,stop,settled,act,values,daily,targets}
})();

