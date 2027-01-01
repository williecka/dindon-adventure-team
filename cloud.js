'use strict';
/* The parent login runs on the island domain. Never import island game state. */
window.startQuestSync=function(){
 const server='https://dinodonislands.com',sessionKey='quest-parent-token-v1',activeKey='quest-current-child';
 let ticket=sessionStorage.getItem(sessionKey),popup,account='',players=[],active=null,dirty=false,busy=null,delay,status='',blocked=false;
 const handoffKey='quest-return-77';
 const callback=new URLSearchParams(location.hash.slice(1)),resume=callback.has('quest77');
 const code=callback.get('code'),verifier=sessionStorage.getItem(handoffKey);
 if(resume)history.replaceState(null,'',location.pathname+location.search);
 // Only the play session persists. The login verifier and parent approval stay transient.
 const marker='quest-device-902',slotKey=id=>marker+'-child-'+id;
 const currentId=()=>{try{return localStorage.getItem(marker)}catch{return null}};
 let device=resume?null:currentId(),temporary=false;
 if(device||resume){ticket=null;sessionStorage.removeItem(sessionKey)}
 function vault(mode,op){
  return new Promise((resolve,reject)=>{
   const req=indexedDB.open('dinodon-quest-login',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('play');
   req.onerror=req.onblocked=()=>reject(new Error('無法開啟裝置儲存空間'));
   req.onsuccess=()=>{
    const db=req.result;
    try{
     const tx=db.transaction('play',mode),result=op(tx.objectStore('play'));
     tx.oncomplete=()=>resolve(result.result);
     tx.onabort=()=>reject(tx.error)
    }catch(e){reject(e)}finally{db.close()}
   }
  })
 }
 function discard(id){
  if(!id)return;
  try{
   if(currentId()===id)localStorage.removeItem(marker);
   localStorage.removeItem(slotKey(id))
  }catch{}
  vault('readwrite',s=>s.delete(id)).catch(()=>{})
 }
 function forget(){
  const old=device;device=null;ticket=null;temporary=false;
  sessionStorage.removeItem(sessionKey);sessionStorage.removeItem(activeKey);
  discard(old)
 }
 async function remember(){
  if(device||!ticket||!(/^[a-f0-9]{64}$/.test(ticket)))return;
  const old=currentId(),id=toHex(crypto.getRandomValues(new Uint8Array(16))),value=ticket;
  try{
   const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(value));
   await vault('readwrite',s=>s.put({key,iv,sealed},id));
   if(ticket!==value||currentId()!==old){discard(id);return}
   const last=sessionStorage.getItem(activeKey);
   if(last!==null)localStorage.setItem(slotKey(id),last);
   localStorage.setItem(marker,id);device=id;temporary=false;
   sessionStorage.removeItem(sessionKey);discard(old)
  }catch{discard(id);temporary=true}
 }
 async function restore(){
  if(resume){await resumeLogin();await remember();return}
  if(!device)return;
  const record=await vault('readonly',s=>s.get(device));
  if(!record)throw {code:401};
  const {key,iv,sealed}=record;
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,sealed);
  if(currentId()!==device)throw {code:401};
  ticket=new TextDecoder().decode(raw);
  if(!/^[a-f0-9]{64}$/.test(ticket))throw {code:401}
 }
 function checkDevice(){
  if(device&&currentId()!==device){
   game.inert=true;document.body.hidden=true;
   forget();location.reload()
  }
 }
 window.addEventListener('storage',e=>{if(e.key===marker||e.key===null)checkDevice()});
 window.addEventListener('pageshow',checkDevice);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDevice()});
 const toHex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
 async function chooseAccount(){
  const proof=toHex(crypto.getRandomValues(new Uint8Array(32)));
  const challenge=toHex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(proof)));
  sessionStorage.setItem(handoffKey,proof);sessionStorage.removeItem(activeKey);
  const form=document.createElement('form'),field=document.createElement('input');
  form.method='post';form.action=server+'/quest/begin';form.target='_self';form.hidden=true;
  field.name='challenge';field.value=challenge;form.append(field);document.body.append(form);
  form.submit();form.remove()
 }
 async function resumeLogin(){
  if(!resume||ticket)return;
  sessionStorage.removeItem(handoffKey);
  if(!/^[a-f0-9]{64}$/.test(code)||!/^[a-f0-9]{64}$/.test(verifier))throw {code:401};
  const r=await call('exchange',{code,verifier});
  if(!/^[a-f0-9]{64}$/.test(r.token))throw {code:401};
  ticket=r.token;sessionStorage.setItem(sessionKey,ticket);sessionStorage.removeItem(activeKey)
 }
 let canTest=false,checkpoint=false,removing=null;
 const lock=()=>insight73.clear();
 const api=call;
 async function claim83(id){
  if(!active||!ticket||blocked||switching||b)throw {code:409};
  const who=active;switching=true;const prior=game.inert;game.inert=true;pop.inert=true;
  try{
   persistPlayer(data);await flush();
   if(dirty||blocked||active!==who||!ticket)throw {code:409};
   const r=await call('mailClaim',{slot:who.slot,revision:who.revision,id});
   if(active!==who||r.revision!==who.revision+1||dirty)throw {code:409};
   const next=decode(r.snapshot);
   Object.assign(who,r);data=next;loadGrade(data.grade,false);
   rememberTime(who.slot,r.updated);paint('已同步到雲端')
  }finally{switching=false;game.inert=prior;pop.inert=false}
 }
 const draftKey=slot=>'quest-draft-'+account+'-'+slot;
 const dateFormat=new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const syncTime=value=>value?dateFormat.format(value):'尚未同步';
 function rememberTime(slot,updated){
 const p=players.find(item=>item.slot===slot);if(p&&active?.slot===slot)p.revision=active.revision;
 if(!p||!updated||p.updated>updated)return;
 p.updated=updated;
 const stamp=$('syncTime'+slot);
 if(stamp)stamp.textContent=syncTime(updated)
 }
 let retryPlayer=null;
 function retryAvailable(){
  return !!(ticket&&active&&active===retryPlayer&&dirty&&!blocked)
 }
 function paint(msg){
 status=msg;$('help').classList.toggle('cloudOn',!!active);
 $('help').classList.toggle('cloudWait',!!active&&dirty);
 if($('syncStatus'))$('syncStatus').textContent=msg;
 const retry=$('cloudBox')?.querySelector('[data-sync="retrySave"]');
 if(retry&&!retryAvailable())retry.remove();
 if(active)$('help').title=active.nickname+' · '+msg
 }
 async function call(action,body={}){
 const response=await fetch(server+'/quest/'+action,{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json','Authorization':'Bearer '+ticket},body:JSON.stringify(body)});
 if(!response.ok)throw Object.assign(new Error('同步失敗'),{code:response.status});
 return response.json()
 }
 function fail(err){
 if(err.code===401)forget();
 if(active&&dirty&&(err.code===409||err.code===413))blocked=true;
 const msg=err.code===422?'進度檢查未通過，已保留原檔與草稿。':err.code===403?'測試功能需要管理者驗證。':err.code==='newer'?'這份進度來自較新版本，請重新整理後再試。':err.code==='draft'?'本機草稿需要備份，請先騰出儲存空間。':err.code==='profile'?'這份進度的格式無法讀取，原檔已保留。請更新網頁後重試。':err.code===409?'另一台裝置已更新，已停止上傳。這台的進度保留在本機。':err.code===401?'登入已過期，請重新登入。':err.code===413?'畫作與進度超過雲端容量，已保留在本機。':'連線暫停，請稍後再試。';
 const feedback=retryAvailable()?'進度已留在這台裝置。連線恢復後可重試同步。':msg;
 paint(feedback);if($('cloudBox')&&pop.open)render();notice(feedback)
 }
 function draft(){
 if(active&&dirty)localStorage.setItem(draftKey(active.slot),JSON.stringify({revision:active.revision,snapshot:active.snapshot}))
 }
 async function flush(){
 clearTimeout(delay);
 if(busy)return busy;
 if(!active||!dirty||blocked||!ticket)return;
 retryPlayer=null;
 busy=(async()=>{
 try{
 while(dirty){
 const sent=active.snapshot;decode(sent);const mark=checkpoint;const res=await call('save',{...active,snapshot:sent,checkpoint:mark});if(mark)checkpoint=false;
 active.revision=res.revision;
 rememberTime(active.slot,res.updated);
 dirty=active.snapshot!==sent;
 if(dirty)draft();else localStorage.removeItem(draftKey(active.slot))
 }
 paint('已同步到雲端')
 }catch(e){
 if(e.name==='TypeError'||e.name==='TimeoutError'||[408,429,500,502,503,504].includes(e.code))retryPlayer=active;
 fail(e)
 }finally{busy=null}
 })();
 return busy
 }
 function changed(slot,value){
 if(!active||value===active.snapshot)return;
 const last=active.snapshot,wasDirty=dirty;active.snapshot=value;dirty=true;try{draft()}catch(e){active.snapshot=last;dirty=wasDirty;throw e}paint(blocked?'兩台裝置進度不同，暫存在本機':'正在存檔…');
 clearTimeout(delay);delay=setTimeout(flush,480)
 }
 async function list(){
 const r=await call('list');
 if(active&&account!==r.owner)throw {code:401};
 if(!device&&!temporary)await remember();
 account=r.owner;players=r.players;canTest=!!r.canTest
 }
 const btn=(a,label,idx='',primary=false)=>`<button class="action ${primary?'primary':''}" data-sync="${a}" data-num="${idx}">${label}</button>`;
 function render(){
 const box=$('cloudBox');if(!box)return;
 const expanded=box.querySelector('.manage75')?.open;
 const auth=box.querySelector('.erase74')?.open;
 const hint='<div id="syncStatus" role="status"></div>';
 if(!ticket&&!device){
  box.innerHTML='<div class="auth75"><b>家長登入</b><p>'+(active?'請重新登入原帳號，以繼續同步。':'選擇小孩檔案後，進度會自動同步。')+'</p><p>這台裝置會保留登入 30 天，每次連線會延長。共用裝置用完請登出。</p>'+btn('login','使用 Google 登入','',true)+hint+'</div>';paint(status);return
 }
 const identity='<div class="exit75"><strong>Google 帳號</strong><span>'+btn('switchParent','切換帳號')+btn('logout','登出')+'</span></div>'+(temporary?'<p>瀏覽器無法保留登入，關閉分頁後請重新登入。</p>':'');
 if(!account){box.innerHTML=identity+hint+btn('refresh','重新連線',0,true);paint(status);return}
 const cards=players.map(p=>{
  const current=p.slot===active?.slot;
  const time='<small><time id="syncTime'+p.slot+'">'+syncTime(p.updated)+'</time></small>';
  return profile75(p.avatar,p.nickname,time,current,current?'<strong>遊玩中</strong>':btn('load','切換',p.slot))
 }).join('');
 const erase=players.length?'<details class="erase74"><summary>刪除小孩檔案</summary>'+players.map(p=>btn('erase','刪除 '+escapeName(p.nickname),p.slot)).join('')+'</details>':'';
 box.innerHTML=identity+'<h3>雲端小孩檔案 <small>'+players.length+' / 3</small></h3>'+hint+
 (blocked?btn('conflict','保留備份或讀取雲端'):'')+
 (retryAvailable()?btn('retrySave','重試同步',active.slot,true):'')+
 (active?'':players.length?'<p>選一份檔案繼續玩。</p>':'<p>先建立第一份雲端檔案，也可以複製目前的本機進度。</p>')+cards+
 (players.length<3?'<div class="add75">'+btn('new','＋ 新增小孩檔案','',true)+(!active?btn('copy','複製本機進度'):'')+'</div>':'')+
 (players.length?manage75(erase,!!active):'');
 if(expanded&&box.querySelector('.manage75'))box.querySelector('.manage75').open=true;
 if(auth&&box.querySelector('.erase74'))box.querySelector('.erase74').open=true;
 paint(status)
 }
 function panelCloud(){
 optionsFrame65('family','<div class="family75"><section id="cloudBox"></section></div>');
 render();
 if(account&&ticket){
 const parent=account,box=$('cloudBox');
 call('list').then(r=>{
 if(parent!==account||r.owner!==parent||box!==$('cloudBox'))return;
 if(!dirty&&!switching&&JSON.stringify(players)!==JSON.stringify(r.players)){players=r.players;render()}
 }).catch(e=>{if(e.code===401&&parent===account)fail(e)})
 }
 }
 const decode=profiles67.read;
 async function openSlot(slot,discard=false){
 const r=await call('load',{slot});
 const key=draftKey(slot),raw=localStorage.getItem(key);
 let saved=null,recovered=false;
 if(raw&&!discard){
  try{
   saved=JSON.parse(raw);
   if(!Number.isSafeInteger(saved.revision)||typeof saved.snapshot!=='string')throw Error();
   decode(saved.snapshot)
  }catch(e){
   if(e.code==='newer')throw e;
   // An unreadable draft must not hide or replace a valid server copy.
   saved=null;recovered=true
  }
 }
 const pending=saved&&saved.snapshot!==r.snapshot;
 const remote=decode(r.snapshot);
 const next=pending?decode(saved.snapshot):remote;
 if(recovered){
  try{localStorage.setItem(key+'-recovery-'+Date.now(),raw)}catch{throw {code:'draft'}}
 }
 // Until initialization succeeds keep the previous child, revision and queued edits intact.
 const old={active,dirty,blocked,data};
 active={...r,slot,snapshot:pending?saved.snapshot:r.snapshot};
 dirty=!!pending;blocked=!!pending&&saved.revision!==r.revision;
 if(blocked)active.revision=saved.revision;
 try{
  data=next;loadGrade(data.grade,false);profiles67.encode(data);
  sessionStorage.setItem(activeKey,String(slot))
 }catch(err){
  ({active,dirty,blocked,data}=old);loadGrade(data.grade,false);
  throw {code:'profile'}
 }
 if(device)try{localStorage.setItem(slotKey(device),String(slot))}catch{}
 lock();if(raw&&!pending&&localStorage.getItem(key)===raw)localStorage.removeItem(key);
 rememberTime(slot,r.updated);
 drawFamilyButton();
 if(blocked){fail({code:409});panelCloud()}
 else if(dirty)await flush();
 else{
  paint('已同步到雲端');
  if(recovered||!restoring)notice(recovered?'未同步草稿無法讀取，已在本機另存備份。已開啟雲端進度。':'換 '+r.nickname+' 出發！')
 }
 }
 async function connect(){
 if(!ticket&&device)await restore();
 await list();
 if(active){await flush();if(!dirty)paint('進度會自動同步到雲端');panelCloud();return}
 const last=device?localStorage.getItem(slotKey(device)):sessionStorage.getItem(activeKey);
 if(last!==null&&!active&&players.some(p=>String(p.slot)===last))await openSlot(+last);
 else{if(restoring)loadGrade(data.grade,false);paint('');familyPanel()}
 }
 function detach(){
 if(device)localStorage.removeItem(slotKey(device));
 lock();active=null;dirty=blocked=false;clearTimeout(delay);sessionStorage.removeItem(activeKey);
 data=profiles67.freshProfile(true);try{data=readPlayer(data)}catch{persistent=false}loadGrade(data.grade)
 }
 async function act(a,i){
 if(a==='retrySave'){
  if(!retryAvailable()||active.slot!==i||busy)return;
  retryPlayer=null;paint('正在重試同步…');await flush();render();return
 }
 if(a==='refresh')return connect();
 if(a==='login'){if(active&&dirty)draft();return chooseAccount()}
 if(a==='conflict'){
 panel('保留哪份進度？','<p>雲端有另一台裝置的新進度。可先下載本機備份，再使用雲端版本。</p>'+btn('download','下載這台的備份')+btn('discard','放棄未同步變更，讀取雲端'));
 return
 }
 if(a==='download'){
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([active.snapshot],{type:'application/json'}));link.download='quest-backup.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);return
 }
 if(a==='discard'){
 if(!confirm('確定要放棄這台裝置未上傳的變更嗎？'))return;
 return openSlot(active.slot,true)
 }
 await flush();if(dirty)return notice('請先完成存檔，或處理進度差異。');
 if(a==='erase'){
  const p=players.find(p=>p.slot===i);
  if(!p||localStorage.getItem(draftKey(i)))return notice('這份檔案還有未同步的進度。');
  removing={...p,owner:account};
  return panel('刪除雲端小孩檔案',launch74.warning(p.nickname)+btn('authorizeRemoval','請家長確認刪除',i))
 }
 if(a==='authorizeRemoval'){
  if(!removing||removing.slot!==i||$('remove74')?.value!==removing.nickname)return notice('請輸入完整暱稱。');
  popup=window.open(server+'/quest/connect?purpose=remove','_blank','popup,width=500,height=670');
  if(!popup)notice('請允許登入視窗。');
  return
 }
 if(a==='load')return openSlot(i);
 if(a==='copy'||a==='new'){
 const copy=a==='copy';
 panel('新增小孩檔案','<p>'+(copy?'將目前小孩的遊戲進度和畫作複製到雲端，本機原檔會保留。':'從第一關開始，不會複製其他檔案。')+'之後會自動同步進度。</p><label>暱稱 <input id="kidName" maxlength="12" autocomplete="off" value="'+(copy?escapeName(family.players[family.current].name):'')+'"></label><div class="bottomActions">'+action('family','取消')+btn(copy?'transfer':'create','確認新增',0,true)+'</div>');
 }else if(a==='transfer'||a==='create'){
 const nickname=$('kidName').value.trim();
 if(!nickname||players.some(p=>p.nickname===nickname))return notice('請取一個不同的暱稱。');
 const slot=[0,1,2].find(n=>!players.some(p=>p.slot===n));
 const snapshot=profiles67.encode(a==='transfer'?data:profiles67.freshProfile(data.motion));
 decode(snapshot);
 await call('save',{slot,nickname,avatar:slot,snapshot,revision:0});await list();await openSlot(slot)
 }else if(a==='logout'||a==='switchParent'){
 let online=true;
 if(ticket)try{await call('logout')}catch(e){online=e.code===401}
 forget();sessionStorage.removeItem(handoffKey);
 players=[];account='';popup=null;removing=null;canTest=false;detach();paint(online?'已登出冒險隊':'這台裝置已登出，無法連線確認伺服器登出。');familyPanel();
 if(a==='switchParent')return chooseAccount()
 }
 }
 let switching=false;
 window.addEventListener('message',async e=>{
 if(!popup||e.origin!==server||e.source!==popup||e.data?.type!=='quest-sign-in'||!(/^[0-9a-f]{64}$/).test(e.data.token))return;
 if(e.data.purpose==='remove'){
  popup=null;
  const p=removing;removing=null;
  if(!p||account!==p.owner||dirty||b||!pop.open||$('remove74')?.value!==p.nickname||localStorage.getItem(draftKey(p.slot)))return;
  switching=true;game.inert=true;
  try{
   await call('remove',{slot:p.slot,nickname:p.nickname,revision:p.revision,proof:e.data.token});
   if(active?.slot===p.slot)detach();
   localStorage.removeItem('share73-'+account+'-'+p.slot);
   players=players.filter(k=>k.slot!==p.slot);
   paint('已刪除指定的小孩檔案。');familyPanel()
  }catch(e){fail(e);familyPanel()}finally{switching=false;game.inert=false}
  return
 }
 // Player sign-in uses the same tab. The old message channel is only for deletion proof.
 });
 document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-sync]');if(!el||switching)return;
 switching=true;el.disabled=true;
 const controls=pop.querySelectorAll('.pophead button,.switch65 button,.options65 [data-act]');controls.forEach(c=>c.disabled=true);
 const before=game.inert;game.inert=true;
 try{await act(el.dataset.sync,+el.dataset.num)}catch(err){fail(err);if(!ticket)familyPanel()}finally{game.inert=before;switching=false;el.disabled=false;controls.forEach(c=>c.disabled=false)}
 });
 pop.addEventListener('cancel',e=>{if(switching)e.preventDefault()});
 window.addEventListener('online',flush);window.addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 let restoring=!!ticket||!!device||resume;
 if(restoring){
  game.inert=true;
  $('boot68').querySelector('span').textContent='正在讀取雲端進度…';
  queueMicrotask(()=>restore().then(connect).catch(err=>{
   if(!active)loadGrade(data.grade,false);
   fail(err);familyPanel()
  }).finally(()=>{
   restoring=false;game.inert=false;ready68()
  }))
 }
 return {api,claim83,lock,kid(slot){return players.find(p=>p.slot===slot)?.nickname||'小隊員'},get identity(){return account},get admin(){return canTest&&!!ticket},checkpoint(){checkpoint=true},get restoring(){return restoring},changed,render,panelCloud,get canChange(){return !!ticket&&!blocked&&!switching},get signedIn(){return !!ticket},get current(){return active},profileChanged(){}}
};
