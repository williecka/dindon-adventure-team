'use strict';
const launch74=(()=>{
 const completed=()=>[0,1,2,3,4,5].every(adventure73.done);
 const flag=()=>data.guided74||data.fullUnlock||completed()||S.clears||S.tasks73;
 function welcome(){
  if(!S||b||game.inert||pop.open||flag()||syncAgent?.restoring||unreadable67.has(profileKey())||data.limit?.until<=Date.now())return;
  panel('歡迎加入龍咚冒險隊！','<div class="welcome74">'+art(0,1)+'<h3>我是沃特！要我帶你玩嗎？</h3><p>我會帶你選第一關、認識夥伴，還能一起布置小屋。之後也能從「任務」找到我。</p></div><div class="bottomActions">'+action('vNo74','先自己玩')+action('vYes74','請沃特帶路','','primary')+'</div>',true)
 }
 const tile=(a,img,name,caption,k)=>action(a,'<span>'+img+'</span><span><b>'+name+'</b><small>'+caption+'</small></span><em>›</em>',k,'tile74');
 function menu(tasks){
  const tile81=()=>pic83(1);
  const count=journal.values(journal.daily()).filter((n,i)=>n>=journal.targets[i]).length;
  const left=6-[0,1,2,3,4,5].filter(adventure73.done).length;
  const score=tasks?null:trophy82.summary();
  const content=tasks?((left?tile('vGuide',pic83(6),'新手任務','跟沃特出發 · 已完成 '+(6-left)+' / 6',0):'')+tile('weekly81',tile81(),'主題任務','集滿任務，獲得主題章',0)+tile('bookPage',pic83(2),'每日任務','今天已完成 '+count+' / 3',0)):
   tile('bookPage',pic83(7),'怪物圖鑑','已發現 '+S.album.filter(Boolean).length+' / '+S.album.length,1)+tile('vDex',art(S.hero,1),'恐龍圖鑑','全型態試穿與招式預覽',0)+tile('cabinet81',pic83(3),'成就','已收集 '+score.count+' / '+score.total+' · '+score.points+' 點',0);
  panel(tasks?'任務':'收集冊','<div class="menu74">'+content+'</div>'+action('close','回小屋'))
 }
 const updates=[
 ['9.4','五台座駕，十種新招！','到收集冊的恐龍圖鑑，選一台座駕試試新招。穿上專屬裝備，再看看招式哪裡不一樣。','伍迪能用藤蔓纏住怪物，法亞能展開鳳凰翼俯衝。選好夥伴，就去冒險吧！'],
 ['9.3','五隻恐龍，十種新招！','打開收集冊裡的恐龍圖鑑，選一隻恐龍，看看牠怎麼出招。','試穿專屬裝備，再看一次！沃特能打出水環，厄提會用尾槌擊出琥珀球。'],
 ['9.2','出發前，招式先準備！','選好機甲或徒手的五龍擎天王，夥伴會先準備好招式。','挑戰首領時，看看擎天龍王拳打中了哪裡！'],
 ['9.1','機甲出招，挑戰天翼白虎','打開收集冊的恐龍圖鑑，選機甲，試試徒手、穿戴專屬和曙光裝甲的招式。圖鑑試穿不會改變出動裝備。','五龍擎天王卸下劍就能使出擎天龍王拳。','在商店或冒險小隊，直接穿戴或卸下專屬裝備和已收藏的成就造型。','到第七區挑戰星蝕風暴，也能在怪物圖鑑重播。','首領血條旁會顯示破甲和解封。自己的體力剩四分之一時，血條會變橘色。'],
 ['9.0.8','猜謎線索排排站','標題旁的問號格會顯示你揭開的字。三條線索會留在左邊。按右邊的「下一條」看新線索，看完可以按「重聽」，也可以按「說答案」。','摺疊手機展開時，題框會變矮，讓你看清楚對戰的夥伴和怪物。'],
 ['9.0.7','晶核座駕出招！','梅透、伍迪、厄提和法亞有了新的晶核招式。到收集冊的恐龍圖鑑，選交通工具，再按「試穿晶核」就能看。','想在戰鬥中使用，請穿戴晶核武器和座駕的專屬裝備。圖鑑試穿不會改變出戰裝備。'],
 ['9.0.6','黑影猜猜看','猜謎換上問號圖示，關閉地圖後也會記住你的選擇。','題目右邊會告訴你答案有幾個字。點「黑影」看大圖，回來後還能按「再看」，同一題只用一張卡。'],
 ['9.0.5','線索排排看','從冒險地圖上方選擇猜謎。按「下一條」，先前的線索會留在上方。','點數字能重聽那一條，集滿三條也能全部重聽。猜謎時，船、小船或帆船都能答對。'],
 ['9.0.4','猜謎島開放了！','在冒險地圖選「猜謎冒險」，挑戰七章共 42 關。每次聽一條線索，注音卡只提示一部分。','到自由學習選類別和難度，可用語音填入答案。中班、大班也能選圖。六科冒險增加新的練習。'],
 ['9.0.3','猜猜我是誰？','冒險地圖勾選「加入猜謎」，每三題就有一題猜謎！','聽三條線索，用中文或注音寫出答案。首字、隨機字、注音、黑影四張提示卡，每場各用一次。到「自由學習」選「自由猜謎」，可以一直試，不扣血。'],
 ['9.0.2','回來就能接著玩！','重新開啟遊戲時，會回到上次選的小孩檔案。','同一個瀏覽器會保留登入 30 天，連上雲端後會自動延長。共用裝置玩完後，請到「選項設定」的「家庭檔案」登出。也修正了角色頭像擠到名字的問題。'],
 ['9.0','首領亮出絕招！','前六區首領有了專屬招式動畫。','留意碧海龍王的冰牆，答對就能打破它！到收集冊的怪物圖鑑，選擇已發現的首領，按「看招式」就能重播。'],
 ['8.9','一起寫完整數字','自由練字本會把整個數字排在一起。','跟著藍框從左到右寫。寫完一位會自動接到下一位，全部寫好再按「下一個」。'],
 ['8.8','一起寫到 100！','在自由學習打開自由練字本，就能練習 0 到 100。','跟著箭頭從左到右寫。也可以選依序練習或隨機練習。'],
 ['8.7','晶核座駕與曙光騎士','到成就商店試乘鯨鯊、飛碟、螳螂、巨龜和鳳凰。試穿時按招式名稱就能預覽。','曙光裝甲有了金色日輪和元素披風。套用造型後，戰鬥會自動換上專屬招式，能力和點數不變。'],
 ['8.6','成就商店開張了！','從收集冊的成就或商店進來。累積 10 點就能領第一座獎盃。換年級也能接著收集，同一項成就只算一次。','試穿探險披風、曙光裝甲和日冕王者。領獎不用花點數，造型不影響戰鬥。打敗七區首領、六科各答對十題，還有特別家具！'],
 ['8.5','數字練習和小屋放大鏡','到自由練字本選數字，就能跟著筆順寫 0 到 9。聲調搬到注音下面囉！','在恐龍小屋內，用兩指或滑鼠滾輪縮放。放大後拖曳空地，就能看看不同角落。按「全屋」回到原來的大小。'],
 ['8.4','集滿任務，贏得主題章！','小島尋寶隊有六項任務，每完成一項就能拿到家具，集滿六項再獲得一個主題章。節慶活動要完成三項任務才有主題章和家具。','學習和特別成就一次只顯示眼前的目標。達成後，點「已達成」就能回顧過去的紀錄。','舊版紀念章的點數和日期會保留。'], 
 ['8.3','主題任務和小隊信箱','打開任務，選擇喜歡的主題，收集專屬家具。節慶任務會在活動期間開放。','收集冊新增分階段學習成就和連續挑戰。自由練字本可選依序練習或隨機練習。','使用雲端小孩檔案就能收信。金幣旁的信封出現驚嘆號時，記得看看信箱！'],
 ['8.2','一起收集成就章！','自由學習有獨立的自由練字本。錯題練習、學習報告、統計與隱私也都在這裡。','在收集冊看成就點數和獲得日期。','商店的小屋裝飾會先列未購買的家具，買過的可以按原價賣回。布置與擴建請到恐龍小屋。','戰鬥統一使用標準強度。一般和進階仍可切換題目難度。'],
 ['8.1','一起練字，收集學習星！','到自由學習選自由練字本，不用打怪也能一筆筆寫。手指不小心離開，可以從橘點接著寫。','任務新增每週主題。','自由學習會安排錯題再練，家長能看到需要多練的題型和字。筆跡不會存檔。'],
 ['7.9','跟著筆順，一筆一筆寫！','寫字格變大了！按「筆順」看示範，按「停止」就能接著寫。','中班、大班從綠點開始，沿紅線跟著箭頭描。紅線沒換時，只要再試這一筆。小一以上看完示範，在空格裡自己寫。'],
 ['7.8','寫字冒險開課了！','打開冒險地圖，選「寫字」。中班、大班沿著紅線描注音和英文字母。小一開始，請看範字，在旁邊的空格自己寫。','每次寫一格，按「寫好了」就能檢查。第一次沒寫好可以重試，已經寫好的部分會保留。寫字在這台裝置上比對，筆跡不會上傳。'],
 ['7.7','聽聲音，猜猜是誰出招！','點小屋前的夥伴，聽聽六位夥伴的新聲音。到「聲音」可以單獨開關角色語音。','在「圖鑑」打開恐龍圖鑑，挑一種型態，試試穿戴裝備前後的招式。仔細看看，水炮掀起的浪和法亞的火焰有什麼不同？','家長可以在「選項設定」的「家庭檔案」切換 Google 帳號或登出。登入後會在原分頁回到冒險隊。'],
 ['7.6','五龍開口，試穿變招！','點首頁的恐龍，聽聽夥伴的聲音！五隻恐龍各有自己的聲音，合體後換五龍擎天王說話。可到「聲音」單獨開關角色語音。','進入恐龍圖鑑，選好恐龍和型態，按「穿戴裝備」試試另一招。切換夥伴會保留預覽型態，從未穿戴開始。','沃特用水炮喚來海龍，梅透用雷鑽突破岩石，伍迪揮出森龍爪，厄提舉盾衝鋒，法亞使出鳳凰十字斬。','五龍擎天王也會跟著帶隊夥伴變招。穿上五行擎天劍，試試潮、雷、森、岩、焰五種龍王斬！'],
 ['7.5','金龍破曉，擎天龍王斬','恐龍圖鑑可以欣賞全部型態。先試試五龍擎天王的金龍破曉，再穿戴五行擎天劍，看看擎天龍王斬。圖鑑試穿不會改變冒險小隊。','打開自由學習，切換練習、學習報告及統計與隱私。每一科的待複習題數都會標在圖示旁。','家庭檔案會標出正在遊玩的小孩。重置與刪除移到管理檔案中。'],
 ['7.4','新的任務與圖鑑','第一次出發可以請沃特帶路，也能自己探索。六個新手任務完成後，任務選單只保留每日任務。','恐龍和怪物各有一本圖鑑。恐龍圖鑑能試播武器招式，五龍王的巨劍會跟著帶隊元素變化。','需要幫忙時，點小旗或到設定回報。家長可以加入說明和一張截圖。雲端自動同步，刪除小孩檔案需要家長再次確認。'],
 ['7.3','恐龍技能圖鑑','點選夥伴，再挑選恐龍、交通工具、機甲或五龍王。新版圖鑑已開放全部型態供預覽。','比較天生能力與專屬裝備。招式預覽不會扣金幣，也不會改變出動夥伴。'],
 ['7.1','沃特帶路','贏得第一場、認識夥伴、升級、布置小屋、複習和擊敗首領，每個任務都能獲得一次獎勵。','布置小屋能拿到星月夜燈。擊敗首領可以獲得首領勳章。'],
 ['7.0','回報與學習統計','答題畫面右上角的小旗可以回報題號、圖片、選項或朗讀問題。','家長可在自由學習決定是否分享這台裝置的學習統計。預設關閉，遊戲進度仍會自動同步。'],
 ['6.9','首領的五枚印記','前五關各有不同主題，首領會依序考驗五種能力。答對就能蓋章，下次從下一種主題接著挑戰。','破甲後下次答對多打 2 點。解封能獲得 2 枚金幣，進階模式獲得 4 枚。']
 ];
 function news(){
  panel('冒險快報','<div class="news74">'+updates.map(([v,t,...notes],i)=>'<details '+(!i?'open':'')+'><summary><b>v'+v+'</b> '+t+'</summary>'+notes.map(n=>'<p>'+n+'</p>').join('')+'</details>').join('')+'</div><div class="bottomActions">'+action('close','看完了','','primary')+'</div>')
 }
 const localTools=()=>'<details class="erase74"><summary>刪除本機小孩檔案</summary>'+family.players.map((p,i)=>action('vErase74','刪除 '+escapeName(p.name),i)).join('')+'</details>';
 const warning=n=>'<p>將永久刪除「<b>'+escapeName(n)+'</b>」所有年級的進度、畫作和備份。其他小孩的進度會保留。</p><label>輸入完整暱稱確認<input class="toolInput" maxlength="12" autocomplete="off" id="remove74"></label>'+action('family','取消');
 function erase(i,yes){
  if(syncAgent?.signedIn||b||!family.players[i])return;
  const p=family.players[i];
  if(!yes)return panel('刪除本機檔案',warning(p.name)+action('vDelete74','確定永久刪除',i,'caution'));
  if($('remove74')?.value!==p.name)return notice('請輸入完整暱稱。');
  const k=profileKey(i),players=family.players.map((v,j)=>({...v,slot74:v.slot74??j})).filter((_,j)=>j!==i);
  if(!players.length)players.push({name:'小隊員',icon:0,storage:crypto.randomUUID()});
  const next={players,current:i===family.current?0:family.current-Number(i<family.current)};
  changePlayer(next);
  if(family!==next)return;
  localStorage.removeItem(k);localStorage.removeItem(k+'-recovery73');unreadable67.delete(k);
  notice('已刪除指定的本機檔案。')
 }
 function act(a,i){
  if(b)return false;
  if(a==='vNo74'||a==='vYes74'){
   data.guided74=true;data.skip74=a==='vNo74';save();home();
   if(!data.skip74)document.querySelector('.tip73')?.click()
  }else if(a==='vTasks'||a==='vBooks')menu(a==='vTasks');
  else if(a==='vErase74'||a==='vDelete74')erase(i,a==='vDelete74');
  else return false;
  return true
 }
 let draft;
 function feedback(m,topics){
  const d=draft={...m,category:m.qid?0:6,photo:'',note:'',topics};
  editor(d)
 }
 function editor(d){
  panel(d.qid?'回報這一題':'回報與許願','<div class="report74"><strong>'+grades[d.g]+' · '+subjects[d.s]+' '+stageName(d.stage)+' · '+(d.hard?'進階':'一般')+(d.qid?' · '+escapeName(d.qid):'')+'</strong><label>想告訴我們什麼？<select id="topic74">'+d.topics.map((v,i)=>'<option value="'+i+'" '+(i===d.category?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>意見或想法<textarea rows="4" maxlength="600" id="note74" placeholder="例如：我選了紅色的蘋果，但語音說是香蕉。"></textarea></label><small id="count74"></small><label class="file74">＋ 附一張圖片<input type="file" accept="image/png,image/jpeg,image/webp" id="file74"></label><div id="preview74"></div><p>請家長一起檢查，避免出現真實姓名、臉部、學校或聯絡資料。圖片只會在確認送出後上傳。</p><p id="err74" role="status"></p></div><div class="bottomActions">'+action('close','取消')+action('vReason','預覽回報',1,'primary')+'</div>');
  const update=()=>{d.note=$('note74').value;$('count74').textContent=d.note.length+' / 600'};
  $('note74').value=d.note;update();$('note74').oninput=update;
  $('topic74').onchange=e=>d.category=+e.target.value;
  const preview=()=>{
   const div=$('preview74');div.replaceChildren();
   if(!d.photo)return;
   const image=new Image(),remove=document.createElement('button');image.src=d.photo;image.alt='附圖預覽';remove.className='action';remove.textContent='移除圖片';
   remove.onclick=()=>{d.photo='';$('file74').value='';preview()};div.append(image,remove)
  };preview();
  $('file74').onchange=async e=>{
   const file=e.target.files[0],err=$('err74');if(!file)return;
   d.busy=true;err.textContent='正在處理圖片…';d.photo='';preview();
   try{
    if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>12*1024*1024)throw Error();
    const img=await createImageBitmap(file);
    const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
    for(const size of [1200,960,720,540]){
     let s=Math.min(1,size/Math.max(img.width,img.height));cv.width=Math.max(1,Math.round(img.width*s));cv.height=Math.max(1,Math.round(img.height*s));
     ctx.fillStyle='white';ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0,cv.width,cv.height);
     const url=cv.toDataURL('image/jpeg',.8);if(url.length<355000){d.photo=url;break}
    }
    img.close();if(!d.photo)throw Error();
    if(err.isConnected){preview();err.textContent=''}
   }catch{err.textContent='請改選 12 MB 以內的 JPG、PNG 或 WebP 圖片。'}finally{d.busy=false}
  }
 }
 async function send(i,go){
  const d=draft;if(!d||d.busy)return;
  if(!go&&i===0)return editor(d);
  const text='v8.7 · '+grades[d.g]+' · '+subjects[d.s]+' '+stageName(d.stage)+' '+(d.hard?'進階':'一般')+' '+d.qid+' · '+d.topics[d.category]+'\n'+d.note;
  const signed=syncAgent?.signedIn;
  if(!go)return panel('確認回報','<div class="report74"><p class="message74">'+escapeName(text)+'</p>'+(d.photo?'<img src="'+d.photo+'" alt="附圖">':'')+'<p>'+(signed?'只有管理員能查看內容。保留最多 90 天。':'需要登入家長 Google 帳號才能上傳。可先複製文字，附圖不會傳送。')+'</p></div><div class="bottomActions">'+action('vReason','繼續編輯',0)+action('vSend',signed?'確認送出':'複製文字',0,'primary')+'</div>');
  if(!signed){await navigator.clipboard.writeText(text);return notice('已複製文字。')}
  const {topics,busy,...body}=d;
  await syncAgent.api('feedback',{...body,slot:syncAgent.current?.slot??0});
  draft=null;
  if(pop.open&&pop.querySelector('[data-act=vSend]'))panel('收到囉！','<p>已送到管理中心，謝謝你告訴我們！</p>'+action('close',b?'回到挑戰':'完成','','primary'))
 }
 return {news,welcome,act,feedback,send,localTools,warning}
})();
window.inspect74=x=>{
 if(x.qid){
 const t=lesson(x.qid,x.g);
 if(t?.writing)return [t.id,t.label,t.meaning,'範字　'+t.prompt,x.g<2?'描紅':'空格書寫'].join('\n');
 return t?[x.qid,t.prompt||t.mode||t.topic,(t.line||[]).map(n=>n?namesForPics[n-1]:'？').join(' '),(t.choices||[]).join(' ／ '),'答案 '+t.a,t.why].filter(Boolean).join('\n'):'這個版本找不到該題。'
 }
 const all=library(x.s,x.g,!!x.hard).concat(x.hard?worlds.flatMap((_,w)=>bridgeRows(x.s,x.g,w)):[]);
 const map=new Map();
 for(const t of all){
 const sig=JSON.stringify([t.prompt,t.mode,t.model,t.seedGrid,t.line,t.listen,t.photo,t.look,t.sequence,t.split,t.remove,t.a]);
 if(!map.has(sig))map.set(sig,[]);map.get(sig).push(t.id)
 }
 const dup=[...map.values()].filter(v=>v.length>1);
 return '相似題候選 '+dup.length+' 組\n'+dup.slice(0,80).map(ids=>ids.join('、')).join('\n')
};
