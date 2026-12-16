'use strict';
// Form licences are separate from levels. Preserve everything earned before v5.5.
const growthGoals=[0,0,6,18,0],growthPrices=[0,0,90,210,450];
function initGrowth(state){
 if(state.forms)return;
 const king=state.form===4||state.xp.every(v=>v>=5);
 state.forms=state.xp.map((v,i)=>king?4:Math.max(i===state.hero?state.form:1,v>=5?3:v>=2?2:1))
}
function maxForm(i){
 const form=S.forms[i];
 return i===0||S.clears>=i||form>1?form:0
}
function fusionProgress(){
 const pending=crew.flatMap((c,i)=>maxForm(i)<3?[c[1]]:[]);
 return '機甲 '+(crew.length-pending.length)+' / 5　'+(pending.length?'還差'+pending.join('、')+'。':'全員到齊！')
}
function readyFor(i,n){
 return n>=2&&n<=4&&maxForm(i)===n-1&&(n===4?S.forms.every(v=>v>=3):S.xp[i]>=growthGoals[n]&&journal.trial(i,n).done)
}
function requirement(i,n){
 if(n===4)return fusionProgress()+' 全員有機甲後，花 450 枚金幣合體。';
 const need=Math.max(0,growthGoals[n]-S.xp[i]),trial=journal.trial(i,n);
 return (n===3&&maxForm(i)<2?'先解鎖載具。':'')+(!trial.done?trial.text+'。':'')+(need?'還要贏 '+need+' 場，':trial.done?'已達標，':'任務完成後，')+'花 '+growthPrices[n]+' 枚金幣升級。'
}
function growthShop(i=S.hero){
 const heads=crew.map((c,k)=>'<button data-act="growHero" data-i="'+k+'" class="action '+(k===i?'selected':'')+'" '+(!maxForm(k)?'disabled':'')+'>'+art(k,maxForm(k)?1:0)+c[1]+'</button>').join('');
 const cards=[2,3,4].map(n=>{
  const owned=n<=maxForm(i),ready=readyFor(i,n),price=growthPrices[n];
  const count=n===4?S.forms.filter(f=>f>=3).length:S.xp[i],goal=n===4?5:growthGoals[n];
  const quest=journal.trial(i,n);
  const tip=owned?'已解鎖':n===4?'集滿 5 台機甲':n===3&&maxForm(i)<2?'先買載具，再累積到 18 勝':count>=goal?'完成專屬任務':'還差 '+(goal-count)+' 勝';
  const buy=action('evolve',(n===4?'合體':'升級')+'<br>'+icon('coin')+price,i*10+n,ready?'primary':'').replace('<button',ready?'<button':'<button disabled');
  return '<div class="growthCard">'+formPreview(i,n)+'<div><b>'+formName(i,n)+'</b><small>'+(ready?'已達標！':tip)+'</small><progress max="'+goal+'" value="'+(owned?goal:Math.min(count,goal))+'"></progress><small>'+(n===4?'機甲 ':'勝場 ')+Math.min(count,goal)+' / ' +goal+'</small>'+(!owned&&quest?'<small class="trial56">'+(quest.done?'✓ ':'')+quest.text+'</small>':'')+'</div>'+ (owned?action('useForm','出動',i*10+n):buy)+'</div>'
 }).join('');
 return '<div class="tabs pets">'+heads+'</div><p>'+crew[i][1]+'　累積 '+S.xp[i]+' 勝 · Lv.'+level(i)+'</p>'+cards+'<p class="growTip">' +crew[i][1]+'的任務 · '+journal.trial(i,2).hint+'。勝場和任務進度只在贏得冒險後累積。重玩也算，複習和小測驗不計。每 3 勝升一級。每升 2 級多 1 顆心，每升 3 級攻擊多 1 點，最多加到 Lv.13。</p>'
}
function growthAction(a,k){
 const i=Math.floor(k/10),n=k%10;
 if(!crew[i]||!maxForm(i)||n<2||n>4)return;
 if(a==='useForm'){
  if(n<=maxForm(i)){candidate={i,n};approveDeploy()}
  return
 }
 if(!readyFor(i,n))return;
 const price=growthPrices[n],name=n===4?'五龍王':crew[i][1]+'的'+formName(i,n);
 if(S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(a==='evolve')return panel('確認升級','<div class="result">'+formPreview(i,n)+'<h3>'+name+'</h3><p>花 '+price+' 枚金幣解鎖並出動，還剩 '+(S.coins-price)+' 枚。累積勝場會保留。</p></div><div class="bottomActions">'+action('growHero','取消',i)+action('approveGrowth','確認升級',k,'primary')+'</div>');
 if(a!=='approveGrowth')return;
 const before={coins:S.coins,forms:S.forms,hero:S.hero,form:S.form};
 S.coins-=price;S.forms=S.forms.map((f,j)=>n===4||i===j?n:f);S.hero=i;S.form=n;
 try{persistPlayer(data)}catch{Object.assign(S,before);return notice('儲存失敗，金幣已退回。')}
 H=crew[i];home();sound();notice(name+'已出動！')
}
