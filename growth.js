'use strict';
// Wins (xp) record achievements. Only convert them to levels on the first load of a legacy save.
const growthGoals=[0,0,3,7,10],growthPrices=[0,0,90,210,450],levelLimit=13;
const level=(i=S.hero)=>S.levels[i];
const levelCost=lv=>20+(lv-1)*10;
function initGrowth(state){
 state.levels??=crew.map((_,i)=>1+Math.floor((state.xp[i]||0)/3));
 if(state.forms)return;
 const king=state.form===4||state.xp.every(v=>v>=5);
 state.forms=state.xp.map((v,i)=>king?4:Math.max(i===state.hero?state.form:1,v>=5?3:v>=2?2:1))
}
function maxForm(i){
 const form=S.forms[i];
 return i===0||S.clears>=i||form>1?form:0
}
function evolutionTask(i,n){
 if(n!==4)return journal.trial(i,n);
 const missing=crew.filter((_,j)=>maxForm(j)<3);
 return {done:!missing.length,text:'機甲 '+(crew.length-missing.length)+' / '+crew.length,hint:missing.length?'還差'+missing.map(c=>c[1]).join('、')+'的機甲':'全員到齊'}
}
function readyFor(i,n){
 return n>=2&&n<=4&&maxForm(i)===n-1&&level(i)>=growthGoals[n]&&evolutionTask(i,n).done
}
function requirement(i,n){
 const task=evolutionTask(i,n);
 const pre=n>maxForm(i)+1?'先解鎖'+formName(i,n-1)+'。':'';
 const goal=n===4?'帶隊夥伴':'';
 return pre+goal+'Lv.'+growthGoals[n]+' · '+task.text+' · '+growthPrices[n]+' 金幣'+(readyFor(i,n)?'，可到商店'+(n===4?'合體':'進化')+'！':'。')
}
function statPreview(i,n,gain){
 const value=(label,x)=>'<span>'+label+' <b>'+x+'</b>'+(gain?' → <strong>'+(x+1)+'</strong>':'')+'</span>';
 return '<div class="stat59">'+value('體力',lifeAt(i,n))+value('攻擊',baseAt(i,n))+'</div>'
}
function levelCard(i){
 const lv=level(i),price=levelCost(lv),can=lv<levelLimit,n=i===S.hero?S.form:Math.min(3,maxForm(i));
 const label=crew[i][1]+' · '+formName(i,n);
 const button=can?action('levelUp','升級<br>'+icon('coin')+price,i,S.coins>=price?'primary':''):'<strong>已滿級</strong>';
 return '<section class="train59"><div><b>'+label+'</b>　Lv.'+lv+(can?' → <strong>Lv.'+(lv+1)+'</strong>':'')+statPreview(i,n,can)+'</div>'+button+'<small>'+(can&&S.coins<price?'還差 '+(price-S.coins)+' 枚金幣 · ':'')+'同一隻夥伴的所有型態共用等級</small></section>'
}
function growthShop(i=S.hero){
 const heads=crew.map((c,k)=>'<button data-act="growHero" data-i="'+k+'" class="action '+(k===i?'selected':'')+'" aria-pressed="'+(k===i)+'" '+(!maxForm(k)?'disabled':'')+'>'+art(k,maxForm(k)?1:0)+c[1]+'</button>').join('');
 const cards=[2,3,4].map(n=>{
  const owned=n<=maxForm(i),ready=readyFor(i,n),price=growthPrices[n],goal=growthGoals[n],task=evolutionTask(i,n);
  const tip=owned?'已解鎖':ready?(S.coins<price?'還差 '+(price-S.coins)+' 金幣':'已達標！'):maxForm(i)<n-1?'先解鎖'+formName(i,n-1):level(i)<goal?'升到 Lv.'+goal:task.done?'已達標':'完成下方任務';
  const buy=action('evolve',(n===4?'合體':'進化')+'<br>'+icon('coin')+price,i*10+n,ready&&S.coins>=price?'primary':'').replace('<button',ready?'<button':'<button disabled');
  const progress=owned?'':'<small>'+ (level(i)>=goal?'✓ ':'')+'Lv.'+level(i)+' / '+goal+'</small><small class="'+(task.done?'trial56':'')+'">'+(task.done?'✓ ':'')+task.text+'</small>';
  return '<div class="growthCard">'+formPreview(i,n)+'<div><b>'+formName(i,n)+'</b><small>'+tip+'</small>'+progress+'</div>'+ (owned?action('useForm','出動',i*10+n):buy)+'</div>'
 }).join('');
 return '<div class="tabs pets">'+heads+'</div>'+levelCard(i)+cards+'<p class="growTip">'+crew[i][1]+'的任務 · '+journal.trial(i,2).hint+'。<br>只有獲勝的冒險會累積任務，重玩也算。<br>帶隊夥伴達到 Lv.'+growthGoals[4]+'，集滿 5 台機甲就能付費合體。</p>'
}
function levelAction(a,i,el){
 if(!crew[i]||!maxForm(i))return;
 const lv=level(i),price=levelCost(lv),name=crew[i][1];
 if(lv>=levelLimit)return;
 if(S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(a==='levelUp'){
  const n=i===S.hero?S.form:Math.min(3,maxForm(i));
  panel('確認升級','<div class="result up59">'+formPreview(i,n)+'<h3>'+name+' · Lv.'+lv+' → Lv.'+(lv+1)+'</h3>'+statPreview(i,n,true)+'<p>花 '+price+' 枚金幣，還剩 '+(S.coins-price)+' 枚。<br>所有型態的體力和攻擊各加 1 點。</p></div><div class="bottomActions">'+action('growHero','取消',i)+action('approveLevel','確認升級',i,'primary').replace('<button','<button data-from="'+lv+'"')+'</div>');
  return
 }
 if(a!=='approveLevel'||!el||!pop.contains(el)||+el.dataset.from!==lv)return;
 const before=S.coins;
 S.coins-=price;S.levels[i]++;
 try{persistPlayer(data)}catch{S.coins=before;S.levels[i]=lv;return notice('儲存失敗，金幣已退回。')}
 insight73.record(4,0,price,1,i);adventure73.grant(2);home();shop(1,0,false,i);sound();notice(name+' 升到 Lv.'+level(i)+'！體力 +1，攻擊 +1')
}
function growthAction(a,k){
 const i=Math.floor(k/10),n=k%10;
 if(!crew[i]||!maxForm(i)||n<2||n>4)return;
 if(a==='useForm'){
  if(n<=maxForm(i)){candidate={i,n};approveDeploy()}
  return
 }
 if(!readyFor(i,n))return;
 const price=growthPrices[n],name=n===4?'五龍王':crew[i][1]+'的'+formName(i,n),verb=n===4?'合體':'進化';
 if(S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(a==='evolve')return panel('確認'+verb,'<div class="result">'+formPreview(i,n)+'<h3>'+name+'</h3><p>花 '+price+' 枚金幣解鎖並出動，還剩 '+(S.coins-price)+' 枚。等級和任務進度都會保留。</p></div><div class="bottomActions">'+action('growHero','取消',i)+action('approveGrowth','確認'+verb,k,'primary')+'</div>');
 if(a!=='approveGrowth')return;
 const before={coins:S.coins,forms:S.forms,hero:S.hero,form:S.form};
 S.coins-=price;S.forms=S.forms.map((f,j)=>n===4||i===j?n:f);S.hero=i;S.form=n;
 try{persistPlayer(data)}catch{Object.assign(S,before);return notice('儲存失敗，金幣已退回。')}
 insight73.record(4,0,price,2,i);H=crew[i];home();sound();notice(name+'已出動！')
}
