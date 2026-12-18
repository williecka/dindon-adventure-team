'use strict';
const insight73=(()=>{
 const version=74;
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
 const feedback=()=>launch74.feedback(meta(),topics);
 const send=(i,go)=>launch74.send(i,go);
 return {record,consent,toggle,feedback,send,admin(){},flush,clear(){pending=[];session='';sequence++}}
})();