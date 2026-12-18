'use strict';
const recovery73=(()=>{
 const name=k=>k+'-recovery73';
 let pending=null;
 function list(k){
  const val=JSON.parse(localStorage.getItem(name(k))||'[]');
  if(!Array.isArray(val))throw Error();
  return val
 }
 function keep(k,force=false){
  const text=localStorage.getItem(k);
  if(!text)return;
  const entries=list(k);
  if(!force&&entries[0]?.updated>Date.now()-900000||entries[0]?.snapshot===text)return;
  profiles67.read(text);
  const entry={updated:Date.now(),reason:+force,revision:Date.now(),snapshot:text};
  const keep=[entry,...entries].slice(0,4);
  localStorage.setItem(name(k),JSON.stringify(keep))
 }
 function beforeReset(){
  if(!syncAgent?.current)keep(profileKey(),true)
 }
 const date=n=>new Date(n).toLocaleString('zh-TW',{hour12:false});
 async function open(slot=-1){
  const remote=slot>=0,owner=remote?syncAgent.identity:profileKey();
  const items=remote?(await syncAgent.api('history',{slot})).items:list(owner);
  if(owner!==(remote?syncAgent.identity:profileKey()))return;
  pending={slot,owner,items,remote};
  const rows=items.map((e,i)=>action('vPoint',date(e.updated)+'<br><small>'+['自動備份','重置前','還原前'][e.reason]+'</small>',i)).join('');
  panel('進度復原 · '+escapeName(remote?syncAgent.kid(slot):currentPlayer().name),'<div class="page73"><p>只還原這份檔案，保留目前的時間鎖。選日期先預覽。</p><div class="history73">'+(rows||'尚無復原點。')+'</div><p>遊玩並存檔時，約每 15 分鐘保留一份。'+(remote?'雲端保留最近 5 份自動備份，另保留 3 份重置或還原前的紀錄。':'本機最多保留 4 份。')+'</p></div>'+action('family','返回'))
 }
 async function preview(i){
  const {slot,remote,items}=pending;
  const e=items[i],point=e.revision;
  const r=remote?await syncAgent.api('preview',{slot,point}):e;
  const next=profiles67.read(r.snapshot),s=next.saves[next.grade];
  pending.selected={...r,point};
  panel('確認還原','<div class="page73"><h3>'+escapeName(remote?syncAgent.kid(slot):currentPlayer().name)+'</h3><p>'+date(e.updated)+'</p>'+(s?art(s.hero,s.form):'')+'<p>'+grades[next.grade]+' · '+(s?.coins||0)+' 金幣 · '+(s?.clears||0)+' 勝</p><p>會用這個時間點的所有年級進度取代目前進度。輸入「還原」確認。</p><input id="recover73" autocomplete="off" maxlength="2" aria-label="輸入還原"></div><div class="bottomActions">'+action('vHistory','取消',slot)+action('vRestore','還原進度','','primary')+'</div>')
 }
 async function restore(){
  if($('recover73')?.value!=='還原')return notice('請輸入「還原」確認。');
  const {remote,slot,selected,owner}=pending;
  if(b||!selected||owner!==(remote?syncAgent.identity:profileKey()))return;
  if(remote)return syncAgent.restore(slot,selected);
  if(syncAgent?.current)return;
  const next=profiles67.read(selected.snapshot);
  next.limit=data.limit;
  const prev=data;
  keep(owner,true);
  try{data=next;loadGrade(next.grade,false);persistPlayer(data)}catch(e){data=prev;loadGrade(prev.grade,false);throw e}
  notice('進度已還原。')
 }
 return {keep,beforeReset,open,preview,restore}
})();
