'use strict';
const insight73=(()=>{
 const version=73;
 const topics=['題目看不懂','答案可能有誤','圖文不符','朗讀或注音','太難','太簡單','操作或畫面','存檔問題','希望有新恐龍','希望有新家具','希望有新關卡','希望有新題型'];
 const nonce=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
 let pending=[],sending=false,session='',sequence=0;
 const key=()=>syncAgent?.current?'share73-'+syncAgent.identity+'-'+syncAgent.current.slot:'';
 const alias=()=>{try{return key()&&!data.fullUnlock&&!data.test73&&localStorage.getItem(key())||''}catch{return ''}};
 const meta=()=>({version,g,s:subject,stage:b?.stage??track.stage,hard:+!!(b?.hard??S.hard),qid:b&&q&&!b.finished?q.id:''});
 const eligible=()=>!!alias()&&syncAgent.signedIn;
 async function flush(){
  if(sending||!pending.length)return;
  if(session!==alias()||!eligible()){pending=[];return}
  const rows=pending.splice(0,20),id=session;
  sending=true;
  try{await syncAgent.api('measure',{slot:syncAgent.current.slot,alias:id,consent:true,rows})}
  catch{if(session===id&&id===alias())pending=[...rows,...pending].slice(-40)}
  finally{sending=false}
 }
 function record(kind,correct=0,amount=0,option=9,item){
  if(!eligible())return;
  if(session!==alias()){session=alias();pending=[]}
  const answer=[0,5].includes(kind);
  const row={...meta(),kind,hero:S.hero,form:S.form,correct:+correct,option,amount,nonce:nonce(12),duration:answer?Math.min(120,Math.round(b.elapsed73||0)):0,repeats:answer?Math.min(99,b.repeat73||0):0};
  if(!answer&&kind!==3)row.qid='';
  if(item!=null)row.stage=item;
  pending.push(row);
  if(!answer||pending.length>=5)void flush()
 }
 function consent(){
  if(!key())return familyPanel();
  const enabled=!!localStorage.getItem(key());
  panel('家長・協助改善題庫','<div class="page73"><h3>'+escapeName(currentPlayer().name)+' · '+(enabled?'已同意':'尚未同意')+'</h3><p>只套用這台裝置的目前雲端檔案。開啟後用隨機代號統計關卡、題號、答題結果與秒數、重聽、恐龍、獎勵和消費。測試檔不列入。</p><p>不傳姓名、畫作或錄音。統計採最近 30 天，伺服器收到新資料時清理舊紀錄。隨時可關閉，不影響遊戲與存檔。</p></div><div class="bottomActions">'+action('family','返回')+action('vConsent',enabled?'停止分享':'家長同意分享',+!enabled,'primary')+'</div>')
 }
 function toggle(on){
  const k=key();if(!k)return;
  pending=[];session='';
  if(on)localStorage.setItem(k,nonce(16));else localStorage.removeItem(k);
  familyPanel();notice(on?'已開啟這份檔案的統計。':'已停止分享。')
 }
 function feedback(){
  const current=meta(),start=current.qid?0:6;
  panel(current.qid?'回報這一題':'問題回報與許願','<div class="page73"><strong>'+grades[g]+' · '+subjects[subject]+' '+stageName(current.stage)+' · '+(current.hard?'進階':'一般')+'</strong><p>'+(current.qid?'題號 '+escapeName(current.qid)+' · ':'')+'v7.3</p><div class="grid">'+topics.map((name,i)=>i>=start?action('vReason',name,i):'').join('')+'</div><p>下一步可確認資料，不會送出姓名、畫作或錄音。</p></div>'+action('close',b?'回到挑戰':'取消'))
 }
 const summary=(m,i)=>'v7.3 · '+grades[m.g]+' · '+subjects[m.s]+' '+stageName(m.stage)+' · '+(m.hard?'進階':'一般')+' '+m.qid+' · '+topics[i];
 async function send(i,go){
  const m=meta(),msg=summary(m,i);
  if(!go)return panel('確認回報','<p>'+escapeName(msg)+'</p><p>'+(syncAgent?.signedIn?'只送出以上資料給開發者，最多保留最近 90 天的紀錄。':'目前未登入，請複製這段內容交給家長。登入後也能直接送出回報。')+'</p><div class="bottomActions">'+action('vFeedback','返回')+action('vSend',syncAgent?.signedIn?'送出回報':'複製內容',i,'primary')+'</div>');
  if(!syncAgent?.signedIn){await navigator.clipboard.writeText(msg);return notice('已複製回報內容。')}
  await syncAgent.api('feedback',{...m,category:i,slot:syncAgent.current?.slot??0});
  panel('收到囉！','<p>謝謝你幫恐龍小隊改善遊戲。</p>'+action('close',b?'回到挑戰':'完成','','primary'))
 }
 const pct=(n,d)=>d?Math.round(n*100/d)+'%':'—';
 const title=t=>grades[t.g]+' '+subjects[t.s]+(t.hard?'＋':'');
 const row=(label,val)=>'<div class="stat73"><span>'+escapeName(String(label))+'</span><b>'+escapeName(String(val))+'</b></div>';
 const empty='<p>尚無符合條件的資料。</p>';
 const table=a=>a.join('')||empty;
 let page=0,days=7,report;
 function login(){
  if(!syncAgent?.signedIn)return panel('開發者中心','<p>先用家長帳號登入，再使用管理金鑰。</p>'+action('family','家庭檔案'));
  panel('開發者中心','<p>管理金鑰只用於本次操作階段，切換檔案或重整後需重新輸入。</p><label>管理金鑰<input id="admin73" type="password" autocomplete="off" maxlength="48"></label><div class="bottomActions">'+action('settings','取消')+action('vUnlock','驗證','','primary')+'</div>')
 }
 function quality(t){
  const why=[],bad=Math.max(t.wrong0,t.wrong1,t.wrong2,t.wrong3);
  if(t.n>=10&&t.ok/t.n<.45)why.push('答對偏低');
  if(t.n>=10&&bad/t.n>=.4)why.push('錯選集中');
  if(t.n>=5&&t.repeats/t.n>=1)why.push('常重播');
  if(t.n>=5&&t.seconds/t.n>45)why.push('作答較久');
  if(t.exits>=2)why.push('中途退出 '+t.exits+' 次');
  return why.join('、')
 }
 function show(){
  const {totals:t,visits:v,daily,heroes,stages,skills,questions,spending,feedback}=report;
  let body='';
  if(page===0)body=row('活躍代號',t.players)+row('至少兩天參與',pct(v.returningCount,v.total))+row('平均累積答題時間',t.players?Math.round(t.seconds/t.players/60)+' 分':'—')+row('通關 / 戰敗 / 離開',[t.wins,t.losses,t.exits].map(x=>x||0).join(' / '))+row('冒險金幣 / 花費',(t.earned||0)+' / '+(t.spent||0))+row('小屋使用',t.rooms||0)+'<h3>日期 · 活躍代號 / 作答 / 答對率</h3>'+table(daily.map(x=>row(new Date(x.day*86400000).toISOString().slice(5),x.players+' / '+x.answers+' / '+pct(x.correct,x.answers))));
  if(page===1)body='<h3>學習 · 題數 / 答對率 / 平均秒數</h3>'+table(skills.map(x=>row(title(x)+(x.kind===5?' 複習':''),x.n+' / '+pct(x.ok,x.n)+' / '+Math.round(x.seconds/x.n)+' 秒')))+'<h3>關卡 · 通關 / 戰敗 / 離開</h3>'+table(stages.map(x=>row(title(x)+' '+stageName(x.stage),x.wins+' / '+x.losses+' / '+x.exits)));
  if(page===2)body='<h3>出動次數</h3>'+table(heroes.map(x=>row(crew[x.hero][1]+' · '+formName(x.hero,x.form),x.n)))+'<h3>消費 · 次數 / 金幣</h3>'+table(spending.map(x=>row(['裝備','升級','進化','小屋','果露'][x.type]+(x.type===0?' #'+x.item:''),x.n+' / '+x.spent)));
  if(page===3)body='<p>低於 45% 或同一錯選達 40% 至少須 10 次作答。平均超過 45 秒或每題重聽一次須 5 次。標記供人工查核。</p>'+table(questions.map((x,i)=>quality(x)?action('vInspect',title(x)+' · '+escapeName(x.qid)+'<br>'+quality(x)+' · '+x.n+' 題 '+pct(x.ok,x.n),i):''))+'<h3>相似題檢視</h3><p>檢查同年級同模式中只調換選項的相同題幹及圖像。</p>'+action('vDuplicates','檢查目前年級和科目');
  if(page===4)body='<p>近 90 天 · 待處理優先</p>'+table(feedback.map((x,i)=>'<section>'+row(title(x)+' '+stageName(x.stage),topics[x.category])+row(new Date(x.day*86400000).toISOString().slice(0,10),'v'+x.version/10+' '+x.qid)+(x.qid?action('vInspect','看題目',i+1000):'')+action('vResolve',x.closed?'重新開啟':'標記已處理',i)+'</section>'));
  panel('開發者中心','<div class="page73 stats73"><div class="row">'+[1,7,30].map(n=>action('vDays',n===1?'今天':n+' 天',n,n===days?'selected':'')).join('')+'</div><div class="row">'+['總覽','學習','遊戲','題庫','回報'].map((n,i)=>action('vStats',n,i,i===page?'primary':'')).join('')+'</div><small>限同意分享的雲端檔案 · 同一孩子換裝置會分開計算</small>'+body+'</div><div class="bottomActions">'+action('vLock','退出管理')+action('vDays','更新',days,'primary')+'</div>')
 }
 function inspect(i){
  const x=i>=1000?report.feedback[i-1000]:report.questions[i];
  const t=lesson(x.qid,x.g);
  if(!t?.a)throw Error();
  panel('題目檢查','<div class="page73">'+row(title(x),x.qid)+'<p>'+escapeName(t.prompt||t.mode||t.topic||'')+'</p><p>'+escapeName((t.line||[]).map(n=>n?namesForPics[n-1]:'？').join(' '))+'</p><p>'+t.choices.map(escapeName).join(' ／ ')+'</p>'+row('答案',t.a)+'<p>'+escapeName(t.why||'')+'</p></div>'+action('vStats','返回',page))
 }
 function duplicates(){
  const all=library(subject,g,S.hard).concat(S.hard?worlds.flatMap((_,w)=>bridgeRows(subject,g,w)):[]);
  const map=new Map();
  for(const t of all){
   const sig=JSON.stringify([t.prompt,t.mode,t.model,t.seedGrid,t.line,t.listen,t.photo,t.look,t.sequence,t.split,t.remove,t.a]);
   if(!map.has(sig))map.set(sig,[]);
   map.get(sig).push(t.id)
  }
  const dup=[...map.values()].filter(v=>v.length>1);
  panel('相似題候選',row(grades[g]+subjects[subject]+(S.hard?'進階':'一般'),dup.length+' 組')+table(dup.slice(0,40).map(ids=>row(ids.slice(0,3).join('、'),ids.length+' 題')))+action('vStats','返回',3))
 }
 async function admin(a,i){
  const step=++sequence;
  if(a==='vAdmin'&&!syncAgent?.admin)return login();
  if(a==='vLock'){syncAgent.lock();report=null;return settings()}
  if(a==='vUnlock')await syncAgent.unlock($('admin73').value.trim());
  if(!syncAgent.admin)return login();
  if(a==='vStats'){page=i;return show()}
  if(a==='vInspect')return inspect(i);
  if(a==='vDuplicates')return duplicates();
  if(a==='vResolve'){const x=report.feedback[i];await syncAgent.api('resolve',{id:x.id,closed:+!x.closed})}
  if(a==='vDays')days=i;
  const el=pop.querySelector('.inside');
  const result=await syncAgent.api('admin',{days});
  if(step===sequence&&syncAgent.admin&&pop.open&&pop.querySelector('.inside')===el){report=result;show()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)void flush()});
 return {record,consent,toggle,feedback,send,admin,flush,clear(){pending=[];session='';report=null;sequence++}}
})();

