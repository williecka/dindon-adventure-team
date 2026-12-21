'use strict';
const insight73=(()=>{
 const version=81;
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
  const active=!!key()&&syncAgent.signedIn,enabled=active&&!!localStorage.getItem(key());
  const current='<div class="privacy75"><div class="focus75"><b>'+escapeName(currentPlayer().name)+'</b><strong>'+(enabled?'分享中':'未分享')+'</strong></div>';
  const tip=active?'只適用於這台裝置目前的小孩檔案。可隨時停止分享。':'登入家長 Google 帳號並選擇雲端檔案後，家長可決定是否分享。';
  const text='<h3>家長選擇 · 協助改善題庫</h3><p>'+tip+'</p><p>無論是否分享，都能查看學習報告，也不影響存檔。</p><h3>分享哪些資料？</h3><p>用隨機代號記錄關卡、題號、答題結果與時間、重聽次數、恐龍和金幣收支。</p><p>統計保留 30 天，不含姓名、畫作或錄音。測試檔不會列入。</p></div>';
  notebook75(2,current+text,active?action('vConsent',enabled?'停止分享':'家長同意分享',+!enabled,enabled?'':'primary'):action('family','前往家庭檔案','','primary'))
 }
 function toggle(on){
  const k=key();if(!k||!syncAgent.signedIn)return;
  pending=[];session='';
  if(on)localStorage.setItem(k,nonce(16));else localStorage.removeItem(k);
  consent();notice(on?'已開啟這份檔案的統計。':'已停止分享。')
 }
 const feedback=()=>launch74.feedback(meta(),topics);
 const send=(i,go)=>launch74.send(i,go);
 return {record,consent,toggle,feedback,send,admin(){},flush,clear(){pending=[];session='';sequence++}}
})();