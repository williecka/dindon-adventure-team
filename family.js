'use strict';
const householdKey='dinodon-quest-players-v1';
let family={current:0,players:[{name:'小隊員',icon:0}]},syncAgent=null;
const profileKey=(i=family.current,f=family)=>f.players[i]?.storage ? key+'-kid-'+f.players[i].storage : (f.players[i]?.slot74??i)?key+'-child-'+(f.players[i]?.slot74??i):key;
const unreadable67=new Set();
function readPlayer(fallback){
 family=JSON.parse(localStorage.getItem(householdKey))||family;
 const slot=profileKey();
 try{
  const raw=localStorage.getItem(slot);
  const profile=raw===null?fallback:profiles67.read(raw);
  unreadable67.delete(slot);return profile
 }catch(error){unreadable67.add(slot);throw error}
}
function persistPlayer(state){
 const value=profiles67.encode(state),slot=profileKey();
 if(syncAgent?.current)return syncAgent.changed(slot,value);
 if(unreadable67.has(slot))throw {code:'profile'};
 if(localStorage.getItem(slot)===value)return;
 try{recovery73.keep(slot)}catch{}
 localStorage.setItem(slot,value);
 syncAgent?.changed(slot,value)
}
function currentPlayer(){
 const remote=syncAgent?.current;
 return remote?{icon:remote.avatar,name:remote.nickname}:family.players[family.current]
}
function captainName(){
 const name=currentPlayer().name.trim();
 if(!name||name==='小隊員')return '小隊長';
 return name.endsWith('隊長')?name:name+' 隊長'
}
function drawFamilyButton(){
 const kid=currentPlayer();
 $('help').title=kid.name+' · 選項設定'
}
const escapeName=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function profile75(iconId,name,info,selected,button){
 return '<div class="kid75'+(selected?' current75':'')+'"><img alt="" src="'+asset(iconId,1,false)+'"><div><b>'+escapeName(name)+'</b>'+info+'</div>'+button+'</div>'
}
function familyPanel(){
 if(syncAgent?.current||syncAgent?.signedIn)return syncAgent.panelCloud();
 const rows=family.players.map(({name,icon},n)=>{
  const now=n===family.current,state=now?data:localPlayer(n);
  const info='<small>'+(now?'<strong>遊玩中</strong> · ':'')+grades[state.grade]+' · '+(state.saves[state.grade]?.coins||0)+' 金幣</small>';
  return profile75(icon,name,info,now,action(now?'rename':'take',now?'編輯':'切換',n))
 }).join('');
 optionsFrame65('family','<div class="family75"><h3>這台裝置的小孩檔案 <small>'+family.players.length+' / 3</small></h3>'+rows+
 (family.players.length<3?action('addPlayer','＋ 新增小孩檔案','','newKid75'):'')+
 '<section id="cloudBox"></section>'+manage75(launch74.localTools(),true)+'</div>');
 if(syncAgent)syncAgent.render();else $('cloudBox').textContent='目前保存在這台裝置。'
}
function manage75(erase,reset){
 return '<details class="manage75"><summary>管理檔案</summary><p>刪除會移除所選小孩的所有年級進度。</p>'+(reset?playerTools():'')+erase+'</details>'
}
function localPlayer(n){
 try{return profiles67.read(localStorage.getItem(profileKey(n)))}catch{return {grade:0,saves:[]}}
}
function changePlayer(next){
 try{
 const slot=profileKey(next.current,next),raw=localStorage.getItem(slot);
 const profile=raw===null?profiles67.freshProfile(data.motion):profiles67.read(raw);
 const previous={data,family};
 try{
  family=next;data=profile;loadGrade(data.grade,false);
  localStorage.setItem(householdKey,JSON.stringify(next))
 }catch(err){
  ({data,family}=previous);loadGrade(data.grade,false);throw err
 }
 unreadable67.delete(slot);save();
 notice('換 '+family.players[family.current].name+' 出發！')
 }catch{notice('無法切換，已保留原本的檔案。')}
}
function familyAction(a,i,el){
 if(a==='family')familyPanel();
 else if(a==='addPlayer'||a==='rename'){
 const n=a==='rename'?family.current:family.players.length;
 if(n>=3)return true;
 const p=family.players[n];
 panel(p?'編輯小孩檔案':'新增小孩檔案',`<p>${p?'改名會保留原本的進度。':'新檔案從第一關開始。'}請用暱稱，別填真實姓名。</p><label>暱稱 <input id="kidName" value="${p?escapeName(p.name):''}" placeholder="例如小藍" maxlength="12" autocomplete="off"></label><div class="tabs pets avatars">${crew.map((c,k)=>action('avatar',art(k,1)+c[1],k,k===(p?.icon??n)?'selected':'')).join('')}</div><div class="bottomActions">${action('family','取消')}${action('storePlayer',p?'儲存':'新增並切換',n,'primary')}</div>`)
 }else if(a==='avatar'){
 pop.querySelectorAll('.avatars button').forEach(e=>e.classList.toggle('selected',e===el))
 }else if(a==='storePlayer'){
 const name=$('kidName').value.trim();
 if(!name||family.players.some((p,k)=>p.name===name&&i!==k)){notice('請取一個不同的暱稱。');return true}
 const players=family.players.slice();players[i]={...(players[i]||{storage:crypto.randomUUID()}),name,icon:+pop.querySelector('.avatars .selected').dataset.i};
 changePlayer({players,current:i});syncAgent?.profileChanged(i)
 }else if(a==='take'){
 panel('切換小孩檔案','<p>換成「'+escapeName(family.players[i].name)+'」繼續玩嗎？<br>原本的進度會保留。</p><div class="bottomActions">'+action('family','取消')+action('confirmTake','確定切換',i,'primary')+'</div>')
 }else if(a==='confirmTake')changePlayer({...family,current:i});
 else return false;
 return true
}
function initFamily(){
 if(window.startQuestSync)syncAgent=window.startQuestSync();
 window.addEventListener('storage',event=>{
 if(syncAgent?.current)return;
 if(event.key===householdKey||event.key===profileKey()){
 game.inert=true;
 panel('另一個分頁更新了進度','<p>請重新載入再繼續，避免蓋掉另一份進度。</p><button class="action primary" id="reloadGame">重新載入</button>',true);
 $('reloadGame').onclick=()=>location.reload()
 }
 })
}

function playerTools(){
 if(b)return '<p>回小屋後，可以輸入兌換碼或重置進度。</p>';
 return '<details class="reset65"><summary>重置進度</summary><p>只會清除「'+escapeName(currentPlayer().name)+'」的遊戲進度。</p>'+action('resetChild','重置帳號','','caution')+'</details>'
}
// Idempotent content grants, applied on load to opted-in profiles. Never add
// currency or refill a consumable here. New gated systems register their own grant.
const testContent=new Map([
 ['study81',state=>{state.stamps81=subjects.map((_,k)=>state.stamps81?.[k]||1);state.themes81=subjects.map((_,k)=>state.themes81?.[k]||1);state.week81=[study81.week(),5]}],
 ['forms',state=>{state.forms=crew.map(()=>growthGoals.length-1)}],
 ['map',state=>{
  const last=worlds.length*6-1;
  state.stage=last;
  state.tracks=subjects.map((_,i)=>({...blankPath(),...state.tracks?.[i],stage:last}))
 }],
 ['album',state=>{
  initAlbum(state);
  state.album=wilds.map((_,i)=>state.album[i]||1)
 }],
 ['gear',state=>{
  initKit(state);
  crew.forEach((_,i)=>{
   for(let n=1;n<=state.forms[i];n++)for(const slot of slotTypes){
    const gear=slot.item(i,n);if(gear)state.kit[gear.id]||=1
   }
  })
 }],
 ['house',state=>{house.unlockItems(state);post83.migrate(state,true)}],
 ['rewards86',state=>reward86.sync(state,{fullUnlock:true})],
 ['newcomer',state=>{
  state.tasks73=63;
  const room=state.house;
  if(!room.copies.includes(99)){room.copies.push(99);room.placed.push(-1);room.turn.push(false)}
 }]
]);
function grantTestContent(profile,redeem=false){
 if(!profile.fullUnlock)return;
 grades.forEach((_,j)=>{
  const state=profile.saves[j]??=fresh();
  state.gardens??=crew.map(()=>[]);
  state.ownedDecor??=crew.map(()=>[]);
  state.drawings??=[];
  if(redeem&&state.house)delete state.house.sold82;
   for(const grant of testContent.values())grant(state,j);
  if(redeem){state.coins=9999;state.revive=true}
 })
}

function childToolsAction(a){
 if(b||!['coupon','redeem','resetChild','confirmReset'].includes(a))return false;
 const name=escapeName(currentPlayer().name);
 if(a==='coupon'){
 panel('輸入兌換碼','<p>'+name+' · '+grades[g]+'</p><label>兌換碼 <input class="toolInput" id="coupon" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40"></label><div class="bottomActions">'+action('settings','取消')+action('redeem','確認兌換','','primary')+'</div>');
 $('coupon').focus();
 $('coupon').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();childToolsAction('redeem')}};
 return true
 }
 if(a==='resetChild'){
 const where=syncAgent?.current?'這個雲端檔案會同步重置，其他裝置也會更新。':'只會重置這台裝置上的這份本機檔案。';
 panel('重置帳號','<h3>要讓「'+name+'」重新開始嗎？</h3><p>這會清除這位小孩所有年級的關卡、複習紀錄、金幣、恐龍成長、裝備、裝飾和畫作。保留暱稱和頭像，其他小孩不受影響。</p><p>'+where+'</p><p class="warningText">重置前會保留一份復原點。</p><label>請輸入「重置」<input id="resetText" class="toolInput" maxlength="2" autocomplete="off"></label><div class="bottomActions">'+action('settings','取消','','primary')+action('confirmReset','確定重置','','resetDanger')+'</div>');
 const confirmButton=pop.querySelector('[data-act="confirmReset"]');
 confirmButton.disabled=true;
 $('resetText').oninput=()=>{confirmButton.disabled=$('resetText').value!=='重置'};
 return true
 }
 const reset=a==='confirmReset';
 if(reset&&$('resetText')?.value!=='重置')return true;
 const code=$('coupon')?.value.trim().toLowerCase();
 if(!reset&&!['test123','money9999'].includes(code)){notice('兌換碼不正確，請再檢查一次。');return true}
 if(!reset&&!syncAgent?.admin){notice('請先用最高管理者的 Google 帳號登入。');return true}
 if(syncAgent?.current&&!syncAgent.canChange){notice('請先在小孩檔案重新登入或處理同步問題。');return true}
 const next={...data,saves:reset?[]:data.saves.slice()};
 let message;
 if(reset){
 try{recovery73.beforeReset()}catch{notice('無法建立復原點，已取消重置。');return true}
 delete next.prizes86;delete next.test73;delete next.fullUnlock;delete next.today;delete next.study;next.grade=0;message='已重置「'+name+'」的遊戲進度。'
 }else if(code==='test123'){
 next.fullUnlock=true;
 next.saves=structuredClone(data.saves);
 grantTestContent(next,true);
 message='所有年級的關卡、恐龍、裝備和怪物圖鑑（'+wilds.length+' / '+wilds.length+'）全開！<br>小屋擴到最大，家具、裝飾、成就和成就商店全開。<br>每個年級設為 9,999 金幣，補滿復活果露。<br>之後新增的收藏也會自動解鎖。勝場和星星不變。'
 }else{
 next.saves[g]={...S,coins:S.coins+9999};
 message=grades[g]+'獲得 9,999 枚金幣！<br>現在有 '+next.saves[g].coins.toLocaleString('zh-TW')+' 枚。'
 }
 if(!reset)next.test73=true;
 try{persistPlayer(next);if(reset&&syncAgent?.current)syncAgent.checkpoint()}catch{notice('無法儲存，這次變更沒有生效。');return true}
 data=next;loadGrade(data.grade);
 panel(reset?'重置完成':'兌換成功','<div class="result">'+art(S.hero,1)+'<p>'+message+'</p></div><div class="bottomActions">'+(code==='test123'?action('team','冒險小隊','','primary'):code==='money9999'?action('shop','逛商店','','primary'):'')+action('close','回小屋')+'</div>');
 return true
}
