'use strict';
// Only numeric counters, dates and existing question IDs are saved. No paths or transcripts.
const study81=(()=>{
 const abc=[...Object.keys(pen78.glyphs),...'0123456789ˉ'],day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
 const week=()=>Math.floor((day()+3)/7);
 const topics=['單字尋寶','數字探險','線索偵探','彩色拼圖','自然觀察','書寫挑戰'];
 const topic=()=>0;
 const weekly=()=>S.week81?.[0]===week()?S.week81[1]:0;
 const favorites=()=>S.fav81??=[];
 const traced=()=>Object.entries(S.trace81||{}).filter(([i,v])=>abc[i]&&v[0]>0).sort((a,b)=>b[1][0]-a[1][0]);
 function trace(c,failed=false){
  const i=abc.indexOf(c);if(i<0)return;
  const v=(S.trace81??={})[i]??=[0,0,0];
  if(failed){v[0]=Math.min(99,v[0]+1);v[1]=day()}
  else v[2]=Math.min(999,v[2]+1);
  save()
 }
 const tones={'ˉ':'一聲','ˊ':'二聲','ˇ':'三聲','ˋ':'四聲','˙':'輕聲'};
 const range=(a,n)=>Array.from({length:n},(_,i)=>a+i);
 // Append multi-digit entries after the saved glyph IDs (including first tone).
 const more=range(10,91).map(String),first=abc.length;
 abc.push(...more);
 const pages=[[...range(0,37),103,89,90,91,92],range(37,26),range(63,26),[...range(93,10),...range(first,more.length)]];
 const options=['注音','大寫','小寫','數字'];

 let deck=[],shuffle=false;
 function begin(page,random){
  if(!pages[page])return;
  shuffle=random;deck=pages[page].slice();if(shuffle)deck=mix(deck);
  write(deck.shift(),true)
 }
 function free(page=0){
  stopAudio();
  if(!pages[page])page=0;
  const focus=traced().filter(([,v])=>v[1]===day()).slice(0,5);
  const key=i=>action('choose81',tones[abc[i]]?'<b>'+abc[i]+'</b><small>'+tones[abc[i]]+'</small>':abc[i],i,tones[abc[i]]?'tone85':'');
  const grid=ids=>'<div class="abc81">'+ids.map(key).join('')+'</div>';
  const content=page?grid(pages[page]):grid(pages[0].slice(0,37))+
   '<section class="tones85"><h3>聲調</h3><div>'+pages[0].slice(37).map(key).join('')+'</div><small>一聲通常不標，這裡可以練習短橫。</small></section>';
  notebook75(3,'<div class="free81">'+(favorites().length?'<div class="again81">想再練 '+favorites().map(key).join('')+'</div>':'')+(focus.length?'<div class="again81">今天重描 '+focus.map(([i])=>key(+i)).join('')+'</div>':'')+
    '<div class="tabs">'+options.map((t,i)=>action('letters81',t,i,page===i?'selected':'')).join('')+'</div>'+
    '<p>一起來練習，跟著箭頭寫。</p>'+content+'</div>',action('order83','依序練習',page,'primary')+action('random83','隨機練習',page))
 }
 function write(i,running=false){
  if(!running){deck=[];shuffle=false}
  if(!abc[i])return;
  stopAudio();
  const c=abc[i],page=pages.findIndex(ids=>ids.includes(i)),hint=tones[c]||options[page];
  panel('自由練字本　'+c,'<div id="pad81"></div><div class="row">'+action('free81','選字',page)+action('fav81',favorites().includes(i)?'取消收藏':'想再練',i)+action('buddy81',partner()+'陪我')+'</div>');
  const before=S.trace81?.[i]?.[0]||0,cue=page===3?number64(Number(c)):i<37?writing78.cue[c]:null;
  writing78.open({a:c,prompt:c,meaning:hint,label:'跟著紅線寫',voice:[cue||(/[a-z]/i.test(c)?c.toUpperCase():hint)]},$('pad81'),()=>{
   const v=S.trace81?.[i];if(v&&v[0]===before)v[0]=0;
   save();if(!running){const ids=pages[page];return write(ids[(ids.indexOf(i)+1)%ids.length])}
   if(deck.length)return write(deck.shift(),true);
   free(page);notice('這一組練完了！')
  });
 }
 const schedule=s=>pathFor(s).spaced81||[];
 function due(s){
  const ids=schedule(s).filter(v=>v[1]<=day()).sort((a,b)=>a[1]-b[1]||b[3]-a[3]).map(v=>v[0]);
  return [...new Set([...ids,...pathFor(s).miss])].slice(0,10)
 }
 function record(ok){
  trophy82.track(ok);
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
   
  }
 }
 function book(s){
  const n=due(s).length,next=schedule(s).filter(v=>v[1]>day()).map(v=>v[1]-day());
  const hint=next.length?'下次練習在 '+Math.min(...next)+' 天後':'答錯的題目會安排在這裡。';
  return (n?'<div class="plan81">'+action('smart81','智慧複習 '+n+' 題',s,'primary')+'</div>':'')+'<small class="hint81">'+(n?'優先練到期和常錯的題目。':hint)+'</small>'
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
 function weekIds(s,j,h,w){
  const rows=library(s,j,h);
  return chapterSet68(s,j,h,w).map((pool,i)=>{
   // The counting lane for advanced preschool English comes from cross-subject tasks.
   const choices=pool.length?pool:bridgeRows(s,j,w),k=choices[(Math.floor(Math.random()*choices.length)+i)%choices.length];
   return (pool.length?rows[k]:k).id
  })
 }
 function finish(won){
  const text=trophy82.earn(won);
  const log=S.diary81??=[];
  log.unshift([day(),subject,b.correct,b.wrong,b.stage,Number(b.mode==='quest')]);log.length=Math.min(10,log.length);
  return text
 }
 function diary(){
  const rows=(S.diary81||[]).map(([d,s,c,w,k,quest])=>'<p>'+new Date(d*864e5).toISOString().slice(5,10).replace('-','/')+'　'+subjects[s]+(quest?' '+stageName(k).split('　')[0]:' 練習')+'　答對 '+c+' / '+(c+w)+'</p>');
  return '<section class="coach81"><b>'+grades[g]+' · 成長日記</b>'+(rows.join('')||'<p>完成冒險後就會留下紀錄。</p>')+'</section>'
 }
 function act(a,i){
  if(b)return false;
  if(a==='awards82'||a==='weeklyList82'){trophy82.show(i||0);return true}
  if(a==='order83'||a==='random83'){begin(i,a==='random83');return true}
  if(!a.endsWith('81'))return false;
  if($('pad81')&&a!=='fav81'&&a!=='buddy81')stopAudio();
  if(a==='fav81'&&abc[i]){
   const stars=favorites(),idx=stars.indexOf(i);
   if(idx<0)stars.push(i);else stars.splice(idx,1);
   save();pop.querySelector('[data-act=fav81]').textContent=idx<0?'取消收藏':'想再練'
  }else if(a==='buddy81'){
   const id=houseId(),j=$('send78').disabled?4:3;
   stopAudio();notice(partnerVoice76.lines[id][j]);partnerVoice76.say(id,j)
  }else if(a==='free81')free(i);else if(a==='letters81')free(i);else if(a==='choose81')write(i);
  else if(a==='weekGo81')post83.startTask(i??0);else if(a==='weekly81')post83.themes();else if(a==='cabinet81')trophy82.show();
  else if(a==='smart81'){const ids=due(i);if(ids.length){selectSubject(i);start(track.stage,'review',ids)}}
  else if(a==='mapWrite81'){selectSubject(5);mapPanel()}
  else if(a==='readMap81')play63([subjects[subject],chapter68.titles(subject,g,S.hard,worldChoice)[stepChoice%6],'按出發冒險，開始挑戰。'],true);
  else return false;
  return true
 }
 return {diary,weekIds,week,book,write,act,trace,day,record,finish,report,topics,weekly,topic}
})();
