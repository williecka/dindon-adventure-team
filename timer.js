'use strict';
const parentTimer=(()=>{
 const box=document.createElement('dialog');
 box.id='parentTimer';box.setAttribute('aria-labelledby','timerTitle');document.body.append(box);
 let holder,forced=false,busy=false,started=false;
 const due=()=>started&&!syncAgent?.restoring&&Number.isFinite(data.limit?.until)&&Date.now()>=data.limit.until;
 const ongoing=()=>b&&!b.finished&&b.startedAt<data.limit?.until;
 const status=()=>!data.limit?'尚未開啟':due()?'這一場結束後休息':'剩下 '+Math.ceil((data.limit.until-Date.now())/60000)+' 分鐘';
 const settingsRow=()=>'<button class="timerEntry" data-act="timeSetup">'+icon('lock')+'<span>家長時間鎖<small id="limitState">'+status()+'</small></span><b>設定 ›</b></button>';
 const password=(id,label)=>'<label>'+label+'<input id="'+id+'" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="4 至 8 位數字" required></label>';
 function open(must){
  if(box.open&&holder===data&&forced===must)return;
  holder=data;forced=must;
  const cfg=data.limit;
  stopAudio();
  box.innerHTML='<form id="timerForm"><h2 id="timerTitle">'+icon('lock')+(must?'時間到，休息一下':'家長時間鎖')+'</h2><div class="timerContent">'+
   '<b>'+escapeName(currentPlayer().name)+' · '+(must?'請家長輸入密碼':status())+'</b>'+
   (must&&b?.finished?'<p>本場已結算，答對 '+b.correct+' 題，獲得 '+b.earned+' 枚金幣。</p>':'')+
   '<p>儲存後開始倒數，離開網頁也會計時。時間到可以完成這場挑戰。</p>'+
   '<label>遊玩時間（分鐘）<input id="limitMinutes" type="number" inputmode="numeric" min="1" max="720" value="'+(cfg?.minutes||20)+'" required></label>'+
   '<div class="quickTime">'+[10,20,30,60].map(n=>'<button type="button" data-min="'+n+'">'+n+' 分</button>').join('')+'</div>'+
   password('parentCode',cfg?'家長密碼':'設定家長密碼')+(cfg?'':password('parentAgain','再輸入一次')+'<p>請記好密碼，忘記後無法代為找回。</p>')+
   '<div id="timerError" role="alert"></div><button class="action primary" type="submit" value="save">'+(cfg?'解鎖並重新計時':'儲存並開始計時')+'</button>'+
   '<div class="row">'+(must?'':'<button type="button" class="action" id="cancelTimer">取消</button>')+(cfg?'<button class="action" type="submit" value="off" formnovalidate>關閉時間鎖</button>':'')+'</div></div></form>';
  box.querySelectorAll('[data-min]').forEach(btn=>btn.onclick=()=>{$('limitMinutes').value=btn.dataset.min});
  if(!must)$('cancelTimer').onclick=()=>box.close();
  $('timerForm').onsubmit=submit;
  if(!box.open)box.showModal();
  box.scrollTop=0;
  $('timerTitle').tabIndex=-1;$('timerTitle').focus({preventScroll:true})
 }
 async function digest(value,salt){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
  return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt),iterations:310000,hash:'SHA-256'},key,256)))
 }
 async function submit(event){
  event.preventDefault();
  if(busy||holder!==data)return;
  const form=event.target,minutes=Number($('limitMinutes').value),off=event.submitter?.value==='off';
  const pin=$('parentCode').value,cfg=data.limit,err=$('timerError');
  if(!/^\d{4,8}$/.test(pin)){err.textContent='請輸入 4 至 8 位數字。';return}
  if(!cfg&&pin!==$('parentAgain').value){err.textContent='兩次密碼不同，請再試一次。';return}
  if(!off&&(!Number.isInteger(minutes)||minutes<1||minutes>720)){err.textContent='請輸入 1 至 720 的整數。';return}
  if(cfg?.wait>Date.now()){err.textContent='請稍候 '+Math.ceil((cfg.wait-Date.now())/1000)+' 秒再試。';return}
  if(!forced&&(!persistent||syncAgent?.current&&!syncAgent.canChange)){err.textContent='無法儲存，請先確認連線和儲存權限。';return}
  busy=true;
  try{
   const salt=cfg?.salt||Array.from(crypto.getRandomValues(new Uint8Array(16)));
   const code=await digest(pin,salt);
   if(holder!==data||form!==$('timerForm')||!box.open||cfg!==data.limit)return;
   if(cfg&&!code.every((v,i)=>v===cfg.code[i])){
    cfg.fails=(cfg.fails||0)+1;
    if(cfg.fails%5===0)cfg.wait=Date.now()+30000;
    save();$('parentCode').value='';err.textContent=cfg.wait>Date.now()?'請等 30 秒再試。':'密碼不正確，請再試一次。';return
   }
   const limit=off?undefined:{minutes,until:Date.now()+minutes*60000,salt,code};
   persistPlayer({...data,limit});data.limit=limit;
   box.close();box.replaceChildren();
   if(pop.querySelector('#limitState')&&pop.open)settings();
   notice(off?'時間鎖已關閉':'已開始計時，可以玩 '+minutes+' 分鐘。')
  }catch{err.textContent='儲存失敗，請確認網站儲存權限。'}finally{busy=false}
 }
 function check(){
  if(!started||syncAgent?.restoring)return;
  if(box.open&&holder!==data)box.close();
  const el=$('limitState');if(el)el.textContent=status();
  if(!due())return;
  if(ongoing()){
   if(!b.warned){b.warned=true;notice('時間到了，完成這場就休息喔！')}
   return
  }
  open(true)
 }
 box.addEventListener('cancel',e=>{if(forced||busy)e.preventDefault()});
 box.addEventListener('close',()=>{if(!box.open)box.replaceChildren()});
 function guard(e){
  if(!started||syncAgent?.restoring){e.preventDefault();e.stopImmediatePropagation();return}
  if(box.contains(e.target))return;
  if(due()&&ongoing()&&e.target.closest?.('[data-act="leave"]')){
   e.preventDefault();e.stopImmediatePropagation();home();check();return
  }
  check();
  if(box.open){e.stopImmediatePropagation();e.preventDefault()}
 }
 for(const name of ['click','keydown','pointerdown'])document.addEventListener(name,guard,true);
 setInterval(check,750);
 window.addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',check);
 return {settingsRow,check,start(){started=true;check()},setup:()=>open(false)}
})();
