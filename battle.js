'use strict';
function lifeBar(hp,max,hero){
 const bottle=hero&&S.revive&&b.mode==='quest'?relicIcon(13,'有復活果露'):'';
 return `<div class="meter ${hero?'heroBar':''}" aria-label="體力 ${hp} / ${max}">${icon('heart')}<div><i style="width:${100*hp/max}%"></i><b>${hp} / ${max}</b></div>${bottle}</div>`
}
function skillPlan(){
 const heavy=b.strikes%2===0;
 const damage=(b.hard?3:2);
 return {heavy,name:heavy?'夜翼重擊':'吸星術',damage,heal:heavy?0:8}
}
function damageAfterEarth(damage){
 return Math.max(0,damage-power(3))
}
function showIntent(){
 const root=$('intent');
 root.className='cue';
 if(b.mode!=='quest'){root.innerHTML='<span class="warning">練習不扣血</span>';return}
 const soon=b.clock===1;
 let main=soon?'這回合會攻擊！':'再 '+b.clock+' 回合攻擊';
 let sub=b.shield?'護盾能擋下這一擊':soon?(b.hard?'答對扣 1，答錯扣 2':'攻擊扣 1 點'):'答錯會提早攻擊';
 if(boss(b.stage)){
 const plan=skillPlan();
 main=(soon?'這回合':'再'+b.clock+'回合')+'・'+plan.name;
 sub=b.shield?'護盾能擋下技能':soon?'答對扣 1，答錯扣 '+plan.damage:plan.heavy?'答錯會被反擊':'吸星術能幫首領回血';
 }
 if(!b.shield&&power(3)){
  const onMiss=damageAfterEarth(soon&&boss(b.stage)?skillPlan().damage:b.hard?2:1);
  sub=soon?(onMiss?'答對不扣，答錯扣 '+onMiss:'土系守護，不扣心'):(onMiss?'答錯反擊扣 '+onMiss+' 點':'土系擋住反擊')
 }
 root.classList.toggle('bigCast',boss(b.stage));
 root.innerHTML=`<div class="warning ${soon?'danger':''}"><strong>${main}</strong><small>${sub}</small></div>`
}
function counter(ok){
 const isBoss=boss(b.stage),plan=skillPlan();
 b.clock--;
 const skill=isBoss&&b.clock===0;
 if(ok&&b.clock>0)return {};
 const blocked=b.shield;b.shield=false;
 if(skill)b.strikes++;
 if(!isBoss||skill)b.clock=2;
 const raw=ok?1:skill?plan.damage:b.hard?2:1;
 const reduced=blocked?0:raw-damageAfterEarth(raw);
 const loss=blocked?0:Math.min(b.hp,raw-reduced);
 const drain=skill&&!ok&&!blocked?Math.min(b.total-b.mp,plan.heal):0;
 b.hp-=loss;b.mp+=drain;
 const revived=!b.hp&&!!S.revive;
 if(revived){S.revive=false;b.hp=b.max}
 return {blocked,reduced,loss,revived,drain,skill:skill?plan.name:''}
}
function reportAnswer(i,ok,end,revived){
 const right='ABCD'[q.choices.indexOf(q.a)],picked='ABCD'[i];
 const note=q.draw?(ok?'畫對了！':'再看看橘色格子'):(ok?'✓ 答對了！':'<em>✕ 你選了 '+picked+'</em>　✓ ')+'答案是 '+right;
 const text=revived?'滿血復活！'+q.why:q.why;
 const go=end?'看結果':q.draw&&paint.retry?'再試一次':'下一題';
 $('feedback').innerHTML=`<div class="explain"><strong>${note}</strong><span>${text}</span></div><button data-act="continue">${go} ›</button>`;
 document.querySelectorAll('.answers button').forEach((el,k)=>{
 if(k!==i&&q.choices[k]!==q.a)return;
 const isRight=q.choices[k]===q.a;
 el.querySelector('small').textContent='ABCD'[k]+(isRight?'✓':'✕');
 el.setAttribute('aria-label',el.getAttribute('aria-label')+(isRight?'，正確答案':'，你選的答案，答錯了'))
 });
 $('question').classList.add('answered')
}


