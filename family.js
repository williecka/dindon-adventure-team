'use strict';
const householdKey='dinodon-quest-players-v1';
let family={current:0,players:[{name:'小隊員',icon:0}]},syncAgent=null;
const profileKey=(i=family.current)=>i?key+'-child-'+i:key;
function readPlayer(fallback){
 family=JSON.parse(localStorage.getItem(householdKey))||family;
 return JSON.parse(localStorage.getItem(profileKey()))||fallback
}
function persistPlayer(state){
 const value=JSON.stringify(state),slot=profileKey();
 if(syncAgent?.current)return syncAgent.changed(slot,value);
 if(localStorage.getItem(slot)===value)return;
 localStorage.setItem(slot,value);
 syncAgent?.changed(slot,value)
}
function drawFamilyButton(){
 const remote=syncAgent?.current,p=remote?{icon:remote.avatar,name:remote.nickname}:family.players[family.current];
 $('family').innerHTML=art(p.icon,1);
 $('family').setAttribute('aria-label','小孩檔案，'+p.name);
 $('family').title=p.name+' · 小孩檔案'
}
const escapeName=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function familyPanel(){
 if(syncAgent?.current||syncAgent?.signedIn)return syncAgent.panelCloud();
 const rows=family.players.map(({name,icon:i},n)=>{
 const state=n===family.current?data:localPlayer(n);
 const summary=grades[state.grade]+' · '+(state.saves[state.grade]?.coins||0)+' 金幣';
 return `<div class="player">${art(i,1)}<div><b>${escapeName(name)}</b><small>${summary}</small></div>${action(n===family.current?'rename':'take',n===family.current?'編輯暱稱':'切換檔案',n,n===family.current?'selected':'')}</div>`
 }).join('');
 panel('家庭與孩子',`<h3>正在遊玩 · ${escapeName(family.players[family.current].name)}</h3><p>每位小孩的金幣、恐龍、關卡和畫作各自保存。</p>${rows}<div class="row">${family.players.length<3?action('addPlayer','＋ 新增小孩檔案','','primary'):''}</div><section id="cloudBox"></section><div class="bottomActions">${action('close','完成')}</div>`);
 if(syncAgent)syncAgent.render();else $('cloudBox').textContent='目前保存在這台裝置。'
}
function localPlayer(n){
 return JSON.parse(localStorage.getItem(profileKey(n)))||{grade:0,saves:[]}
}
function changePlayer(next){
 try{
 localStorage.setItem(householdKey,JSON.stringify(next));
 family=next;data=readPlayer({grade:0,saves:[],slow:data.slow,sound:data.sound,motion:data.motion});
 loadGrade(data.grade);
 notice('換 '+family.players[family.current].name+' 出發！')
 }catch{notice('無法切換，請確認瀏覽器允許儲存。')}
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
 const players=family.players.slice();players[i]={...players[i],name,icon:+pop.querySelector('.avatars .selected').dataset.i};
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
