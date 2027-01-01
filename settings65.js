'use strict';
function optionsFrame65(page,body){
 const list=[['settings','一般'],['audio66','聲音'],['family','家庭檔案'],['how65','玩法']];
 const tabs=list.map(([key,title])=>'<button data-act="'+key+'"'+(page===key?' aria-current="page"':'')+'>'+title+'</button>').join('');
 panel('選項設定','<div class="options65"><div class="switch65" role="group" aria-label="設定分類">'+tabs+'</div>'+body+
  '<div class="bottomActions">'+action('close','完成','','primary')+'</div></div>')
}
function audioSettings66(){
 const options=[['music','首頁音樂'],['effects','遊戲音效'],['actorVoice','角色語音'],['voice','自動朗讀'],['slow','慢速朗讀'],['natural81','優先用裝置台灣語音']];
 const rows=options.map(([key,title])=>'<button class="toggle65" role="switch" aria-checked="'+!!data[key]+'" data-act="channel66" data-channel="'+key+'"><span>'+title+'</span><b>'+(data[key]?'開':'關')+'</b></button>').join('');
 const id=houseId();
 optionsFrame65('audio66','<div class="tune66">'+'<img src="'+asset(id===5?0:id,id===5?4:1)+'" alt="">'+'<div><small>'+cabinNames[id]+'</small>《'+themeNames66[id]+'》</div></div><div class="toggles65">'+rows+'</div><div class="tools81">'+action('hear81','試聽朗讀')+'<small>'+(data.natural81&&localVoice81()?'使用裝置的台灣華語':'使用遊戲內建示範')+'</small></div><p class="hint65">裝置有合適的台灣語音時，會用來讀中文整句。角色聲音不受影響。</p>')
}
function settings(){
 const kid=currentPlayer();
 const toggle=(key,title,on)=>'<button class="toggle65" role="switch" aria-checked="'+!!on+'" data-act="'+key+'"><span>'+title+'</span><b>'+(on?'開':'關')+'</b></button>';
 const status=syncAgent?.current?'雲端檔案':syncAgent?.signedIn?'選擇檔案':'家長登入';
 const profile='<button class="profile65" data-act="family">'+art(kid.icon,1)+'<span>'+escapeName(kid.name)+'<small>'+grades[g]+' · '+(syncAgent?.current?'雲端':'本機')+'</small></span><b>'+status+' ›</b></button>';
 optionsFrame65('settings',profile+'<div class="toggles65">'+'<button class="toggle65" data-act="audio66"><span>音樂、音效與朗讀</span><strong>設定 ›</strong></button>'+toggle('motion','戰鬥動畫',data.motion)+(!b?toggle('adaptive','智慧難度',!data.fixed):'')+'</div>'+
 (b?'':'<p class="hint65">智慧難度會依最近 10 題的表現調整練習。</p>')+
 parentTimer.settingsRow()+
 (b?action('vFeedback','回報這一題'):'<div class="quick75">'+action('coupon','兌換碼')+action('vNews','冒險快報')+action('vFeedback','回報與許願')+'</div>')+
 (persistent?'':'<p role="alert" class="hint65">目前無法儲存進度</p>'))
}
function how65(){
 optionsFrame65('how65','<div class="guide65">'+
 '<h3>選關出發</h3><p>點「開始冒險」或「選擇關卡」，選好年級、科目和關卡，再按「出發冒險」。點「繼續冒險」會從顯示的關卡重新開始。每章前五關練不同本領，第六關的首領會輪流出題。越後面的章節，越常需要換方法解題。進階模式有跨科題，金幣加倍。</p>'+
 '<h3>聽題與作答</h3><p>開啟自動朗讀後，中班到小二會先念題目，再依序念選項。點喇叭可重聽。小一、小二的中文附注音。鍵盤可按 A 到 D 作答，按 Enter 繼續。</p>'+
 '<h3>打敗怪物</h3><p>答對就出招，答錯會讓怪物提早反擊。愛心用完時，復活果露會自動補滿愛心。複習和測驗不扣愛心。</p>'+
 '<h3>升級與進化</h3><p>在商店花金幣升級，每級體力和攻擊各加 1 點。達到指定等級並完成任務就能購買進化。穿上專屬裝備，元素能力加倍。</p>'+
 '<h3>智慧難度</h3><p>依年級、科目和模式分開計算。累積 10 題後，最近 10 題答對 9～10 題就加深練習，6～8 題維持，0～5 題加強基礎。只在同一區調整，敵人與獎勵不變。</p>'+
 '<h3>保存進度</h3><p>各年級分開存檔，同年級共用恐龍和金幣。清除瀏覽器資料會移除本機進度。到「家庭檔案」登入並選好小孩檔案，就能自動同步。</p></div>'+
 '<p>龍咚冒險隊<br><span lang="en">Dinodon Adventure Team</span><br><a href="credits.html" target="_blank" rel="noopener">圖卡與製作</a></p>')
}
