'use strict';
(()=>{
 if(window.top!==window.self)return;
 const $=q=>document.querySelector(q),server='https://dinodonislands.com',labels=['營運總覽','每日報告','回報與許願','學習分析','遊戲分析','題庫檢查','信件與活動'];
 const topics=['題目看不懂','答案可能有誤','圖文不符','朗讀或注音','太難','太簡單','操作或畫面','存檔問題','希望有新恐龍','希望有新家具','希望有新關卡','希望有新題型'];
 const grades=['中班','大班','小一','小二','小三','小四','小五','小六'],subjects=['英語','數學','邏輯','畫圖','自然','寫字'];
 let ticket='',popup,report,days=[],page=0,expiry,filter='all',seq=0,catalog;
 const msg=s=>$('#alert').textContent=s;
 const esc=v=>String(v??0).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const date=v=>new Date(v*86400000).toISOString().slice(0,10),pct=(a,n)=>n?Math.round(a*100/n)+'%':'—';
 const title=x=>grades[x.g]+' '+subjects[x.s]+(x.hard?' 進階':' 一般');
 const stage=x=>title(x)+' '+(1+Math.floor(x.stage/6))+'-'+(x.stage%6+1);
 const btn=(act,name,i=0)=>'<button data-a="'+act+'" data-i="'+i+'">'+name+'</button>';
 const grid=rows=>'<div class="grid">'+rows.map(([k,v])=>'<div class="card"><small>'+k+'</small><b>'+esc(v)+'</b></div>').join('')+'</div>';
 const table=(name,head,rows)=>'<h2>'+name+'</h2><div class="panel"><table><thead><tr>'+head.split('/').map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+(rows.map(row=>'<tr>'+row.map(v=>'<td>'+(v??0)+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="8">沒有符合條件的紀錄。</td></tr>')+'</tbody></table></div>';
 function leave(reason=''){
  ticket='';draft83=null;seq++;report=null;days=[];clearTimeout(expiry);$('#board').hidden=$('#logout').hidden=true;$('#login').hidden=false;$('#content').replaceChildren();$('dialog').close();$('dialog article').replaceChildren();msg(reason)
 }
 async function api(a,body={}){
  const token=ticket,r=await fetch(server+'/quest/'+a,{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000),cache:'no-store',credentials:'omit',redirect:'error'});
  if(!ticket||ticket!==token)throw Error('請重新登入。');
  if([401,403].includes(r.status)){leave();throw Error('管理授權已到期或權限不足，請重新登入。')}
  if(!r.ok)throw Error('資料暫時無法取得，請稍後重試。');
  return r.json()
 }
 const stats=t=>grid([['活躍裝置代號',t.players],['答題次數',t.answers],['答對率',pct(t.ok,t.answers)],['通關場次',t.wins],['戰敗場次',t.losses],['中途離開',t.exits],['獲得金幣',t.earned],['消費金幣',t.spent]]);
 const stages=rows=>table('關卡表現','年級與關卡/通關/戰敗/中途離開',rows.map(x=>[stage(x),x.wins,x.losses,x.exits]));
 function daily(i=0){
  if(!days.length)return '<article>每天台灣時間早上 8 點彙整前一天的資料。第一份報告產生後會顯示在這裡。</article>';
  const {stats:t,prior,feedback,stuck,questions}=JSON.parse(days[i].summary);
  return '<select id="day" aria-label="報告日期">'+days.map((x,k)=>'<option value="'+k+'" '+(k===i?'selected':'')+'>'+date(x.day)+'</option>').join('')+'</select><p>每天 08:00 產生前一日報告，保留 90 天。</p>'+stats(t)+'<article><b>與前一天比較</b><p>活躍裝置代號 '+prior.players+' → '+t.players+'，答題 '+prior.answers+' → '+t.answers+' 次。當日收到 '+feedback+' 則回報。</p><p>'+(stuck.length?'優先檢查 '+stage(stuck[0])+' 的難度與引導。':'當日沒有記錄到戰敗或中途離開。')+'</p></article>'+stages(stuck)+table('答對率低於 45% 且至少作答 10 次','課程/題號/作答/答對率',questions.map(x=>[title(x),esc(x.qid),x.n,pct(x.ok,x.n)]))
 }
 function inbox(){
  return '<div class="line">'+['全部','待處理','已處理'].map((n,i)=>btn('filter',n,i)).join('')+'</div><p>最近 90 天，最多顯示 200 則，待處理優先。</p>'+(report.feedback.map((x,i)=>filter===1&&x.closed||filter===2&&!x.closed?'':'<article><div class="line"><span class="tag '+(x.closed?'done':'')+'">'+(x.closed?'已處理':'待處理')+'</span><strong>'+topics[x.category]+'</strong><time>'+date(x.day)+' · v'+x.version/10+' · '+stage(x)+'</time></div><p>'+esc(x.note||'未填寫補充說明')+'</p><div class="line">'+(x.hasPhoto?btn('photo','查看附圖',i):'')+(x.qid?btn('read','檢視 '+esc(x.qid),i):'')+btn('resolve',x.closed?'重新開啟':'標記已處理',i)+'</div></article>').join('')||'<article>沒有符合條件的回報。</article>')
 }
 function quality(){
  const rows=[];
  report.questions.forEach((x,i)=>{
   const flags=[];
   if(x.n>=10&&x.ok/x.n<.45)flags.push('答對率低');
   if(x.n>=10&&Math.max(x.wrong0,x.wrong1,x.wrong2,x.wrong3)/x.n>=.4)flags.push('錯選集中');
   if(x.n>=5&&x.repeats>=x.n)flags.push('常重聽');
   if(x.n>=5&&x.seconds>x.n*45)flags.push('超過 45 秒');
   if(x.exits>=2)flags.push('中途離開');
   if(flags.length)rows.push([title(x),btn('inspect',esc(x.qid),i),x.n,pct(x.ok,x.n),flags.join('、')])
  });
  const sel=(k,opts)=>'<select id="'+k+'">'+opts.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>';
  return '<div class="line">'+sel('g',grades)+sel('s',subjects)+sel('h',['一般','進階'])+btn('duplicates','檢查相似題')+'</div>'+table('待查核題目','課程/題號/作答/答對率/原因',rows)
 }
 const prizes=['魔法故事書','彩珠算盤','智慧拼方','彩虹畫架','迷你森林','羽毛筆座','聖誕小樹','迎春花燈','月兔擺飾'];
 const local83=t=>new Date(t+28800000).toISOString().slice(0,16);
 const stamp83=t=>local83(t).replace('T',' ');
 let draft83=null;
 function compose83(){
  const list=(a,first)=>'<option value="-1">'+first+'</option>'+a.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('');
  return '<section id="postForm"><h2>新增信件或節慶活動</h2><p>對象為所有雲端小孩檔案。起訖時間使用台灣時間，留空開始時間即可立即發送。</p>'+
   '<label>主旨<input id="title83" maxlength="36" placeholder="例如　新年尋寶趣"></label><label>內文<textarea id="note83" rows="4" maxlength="600"></textarea></label>'+
   '<div class="grid"><label>發送方式<select id="course83">'+list(subjects.map((s,i)=>'主題 · '+season84(i).map(n=>subjects[n]).join('、')),'一般信件')+'</select></label><label>家具<select id="prop83">'+list(prizes,'不附家具')+'</select></label><label>金幣<input id="coins83" type="number" value="0" min="0" max="999"></label></div>'+
   '<p id="rule83">每份小孩檔案可領一次，獎勵放入領取時的年級進度。</p><div class="grid"><label>開始時間<input type="datetime-local" id="starts83"></label><label>截止時間<input type="datetime-local" id="ends83" value="'+local83(Date.now()+14*86400000)+'"></label></div>'+
   '<button data-a="preview83">預覽與確認</button><p id="error83" role="status"></p></section><h2>最近發送與排程</h2><div id="outbox83">讀取中…</div>'
 }
 async function history83(){
  const el=$('#outbox83');if(!el)return;
  const field=$('#course83');
  field.onchange=()=>{const task=+field.value>=0;$('#coins83').disabled=task;
   $('#rule83').textContent=task?'活動在信箱和主題任務中顯示。每項 5 題。每個年級完成全部三項後，獲得一件家具和一個主題章。':'每份小孩檔案可領一次，獎勵放入領取時的年級進度。'};
  try{
   const {items}=await api('dispatches');if(!el.isConnected)return;
   const now=Date.now();
   el.innerHTML=table('發送紀錄','主旨/內容/開始與截止/狀態/管理',items.map(m=>[esc(m.title),esc(details83(m)),stamp83(m.starts)+'<br>'+stamp83(m.ends),m.disabled?'已下架':m.ends<=now?'已截止':m.starts>now?'已排程':'發送中',m.disabled||m.ends<=now?'':btn('revoke83','下架',m.id)]))
  }catch{el.textContent='目前無法讀取發送紀錄。'}
 }
 function details83(m){
  return (m.course>=0?'主題任務 · '+season84(m.course).map(i=>subjects[i]).join('、'):'一般信件')+(m.coins?' · '+m.coins+' 金幣':'')+(m.prop>=0?' · '+prizes[m.prop]:'')
 }
 function preview83(){
  const field=id=>$('#'+id+'83').value.trim(),now=Date.now(),time=t=>Date.parse(t+':00+08:00');
  const course=+field('course'),starts=field('starts')?time(field('starts')):now,ends=time(field('ends'));
  const d={title:field('title'),note:field('note'),coins:course<0?+field('coins'):0,prop:+field('prop'),course,starts,ends};
  const err=t=>$('#error83').textContent=t;
  if(!d.title||!d.note)return err('請填寫主旨和內文。');
  if(course>=0&&d.prop<0)return err('主題任務需要選擇一件家具。');
  if(!Number.isInteger(d.coins)||d.coins<0||d.coins>999)return err('金幣請填 0 到 999 的整數。');
  if(!(starts>=now-86400000&&starts<=now+366*86400000&&ends>Math.max(starts,now)&&ends<=starts+180*86400000))return err('請確認起訖時間，最長可發送 180 天。');
  err('');draft83={...d,nonce:crypto.randomUUID().replaceAll('-','')};
  $('dialog article').innerHTML='<h2>'+esc(d.title)+'</h2><p>'+esc(d.note)+'</p><b>'+esc(details83(d))+'</b><p>'+stamp83(starts)+' 至 '+stamp83(ends)+'（台灣時間）</p><p>發送對象為所有雲端小孩。下架後，已領獎勵仍會保留。</p>'+btn('send83',starts>now?'確認排程':'確認發送')+'<p id="sendError83"></p>';
  $('dialog').showModal()
 }
 async function submit83(el){
  if(!draft83||el.disabled)return;
  el.disabled=true;$('#close').disabled=true;
  const d=draft83;
  try{
   await api('dispatch',d);draft83=null;$('dialog').close();render();msg(d.starts>Date.now()?'已加入排程。':'已發送。')
  }catch(e){if($('#sendError83'))$('#sendError83').textContent='尚未確認發送結果。可按原按鈕重試，系統會避免重複發送。';el.disabled=false}
  finally{$('#close').disabled=false}
 }

 function render(){
  const {totals:t,visits,daily:d,skills,heroes,spending}=report;
  $('#days').hidden=page===1||page===2||page===6;
  $('.heading h1').textContent=labels[page];
  $('nav').innerHTML=labels.map((name,i)=>btn('page',name,i)).join('');
  $('nav').children[page].className='on';
  const views=[
   ()=>stats({...t,ok:d.reduce((sum,x)=>sum+x.correct,0)})+'<p>至少兩天參與 '+pct(visits.returningCount,visits.total)+'　平均累積答題 '+(t.players?Math.round(t.seconds/t.players/60):0)+' 分鐘</p>'+table('每日趨勢','日期/活躍代號/答題次數/答對率',d.map(x=>[date(x.day),x.players,x.answers,pct(x.correct,x.answers)])),
   daily,inbox,
   ()=>table('作答表現','課程/作答/答對率/平均秒數/重聽次數',skills.map(x=>[title(x)+(x.kind===5?' 複習':''),x.n,pct(x.ok,x.n),Math.round(x.seconds/x.n),x.repeats]))+stages(report.stages),
   ()=>table('夥伴出動','恐龍/型態/次數',heroes.map(x=>[['沃特','梅透','伍迪','厄提','法亞'][x.hero],['蛋','恐龍','交通工具','機甲','五龍王'][x.form],x.n]))+table('商店消費','項目/次數/金幣',spending.map(x=>[(['裝備','升級','進化','小屋','果露'][x.type]||'其他')+' #'+x.item,x.n,x.spent])),
   quality,compose83];
  $('#content').innerHTML=views[page]();if(page===6)history83();
  if($('#day'))$('#day').onchange=e=>{const v=+e.target.value;$('#content').innerHTML=daily(v);$('#day').onchange=e.target.onchange}
 }
 async function load(){
  const n=++seq;msg('正在取得資料…');
  const [r,d]=await Promise.all([api('admin',{days:+$('#days').value}),api('reports')]);if(n!==seq)return;
  report=r;days=d.items;$('#board').hidden=$('#logout').hidden=false;$('#login').hidden=true;msg('');render()
 }
 async function inspect(x){
  if(!catalog)catalog=new Promise((resolve,reject)=>{
   const f=document.createElement('iframe');f.hidden=true;f.src='index.html?catalog74';f.onload=()=>f.contentWindow.inspect74?resolve(f.contentWindow.inspect74):reject(Error('請更新網頁再試。'));document.body.append(f)
  });
  const read=await catalog;if(!ticket)return;
  $('dialog article').textContent=read(x);$('dialog article').style.whiteSpace='pre-wrap';$('dialog').showModal()
 }
 const safe=fn=>async e=>{try{await fn(e)}catch(err){msg(err.message)}};
 $('#enter').onclick=()=>{popup=window.open(server+'/quest/connect?purpose=manage','_blank','popup,width=500,height=670');msg(popup?'請在登入視窗確認 Google 帳號。':'請允許登入視窗後重試。')};
 window.addEventListener('message',safe(async e=>{
  if(!popup||e.source!==popup||e.origin!==server||e.data?.type!=='quest-sign-in'||e.data.purpose!=='manage'||!/^[a-f0-9]{64}$/.test(e.data.token))return;
  popup=null;ticket=e.data.token;expiry=setTimeout(()=>leave('請重新登入。'),1800000);await load()
 }));
 $('#logout').onclick=safe(async()=>{try{await api('endAdmin')}finally{leave()}});
 $('#close').onclick=()=>$('dialog').close();$('dialog').onclose=()=>{draft83=null;$('dialog article').replaceChildren()};$('dialog').oncancel=e=>{if($('#close').disabled)e.preventDefault()};
 $('#reload').onclick=$('#days').onchange=safe(load);
 window.addEventListener('pagehide',()=>leave());
 document.addEventListener('click',safe(async e=>{
  const el=e.target.closest('[data-a]');if(!el||!ticket||!report)return;
  const a=el.dataset.a,i=+el.dataset.i,x=report.feedback[i];
  if(a==='preview83')return preview83();
  if(a==='send83')return submit83(el);
  if(a==='revoke83'){if(confirm('確定下架「'+el.closest('tr').cells[0].textContent+'」？已領獎勵仍會保留。')){await api('unpublish',{id:i});await history83();msg('已下架。')}return}
  if(a==='page'){page=i;return render()}
  if(a==='filter'){filter=i;return render()}
  if(a==='resolve'){await api('resolve',{id:x.id,closed:+!x.closed});return load()}
  if(a==='photo'){
   const r=await api('attachment',{id:x.id});if(!/^data:image\/jpeg;base64,/.test(r.photo))throw Error('無法顯示這張圖。');
   const photo=new Image();photo.src=r.photo;photo.alt='回報附圖';$('dialog article').replaceChildren(photo);$('dialog').showModal()
  }
  if(a==='read'||a==='inspect')return inspect(a==='read'?x:report.questions[i]);
  if(a==='duplicates')return inspect({g:+$('#g').value,s:+$('#s').value,hard:+$('#h').value})
 }))
})();
