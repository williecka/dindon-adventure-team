'use strict';
function lifeBar(hp,max,hero){
 const bottle=hero&&S.revive&&b.mode==='quest'?relicIcon(13,'有復活果露'):'';
 return `<div class="meter ${hero?'heroBar':''}" aria-label="體力 ${hp} / ${max}">${icon('heart')}<div><i style="width:${100*hp/max}%"></i><b>${hp} / ${max}</b></div>${bottle}</div>`
}
// Enemy strength grows within a region as well as between regions.
// A perfect run can always win with starting health, even without items.
const bossArts=[
 {name:'夜翼重擊',hint:'答錯加重傷害'},
 {name:'吸星術',hint:'答錯首領回血',heal:8},
 {name:'水晶護壁',hint:'答錯下次少打 4 點',guard:4},
 {name:'疾風追擊',hint:'答錯下回合再攻',quick:true},
 {name:'星核蓄力',hint:'答錯下次反擊加 2',charge:2},
 {name:'熔岩護甲',hint:'答錯回血又減傷',heal:6,guard:6},
 {name:'星蝕風暴',hint:'答錯回血又追擊',heal:10,quick:true}
];
function enemyStats(stage,j,hard,art=false){
 const world=Math.floor(stage/6),step=stage%6,elite=step===5;
 const hp=art?10+world*5+step*2+(elite?10:0)+(hard?10:0):
  (j<2?30:40)+world*12+step*2+(elite?16:0)+(hard?10+world*2:0);
 const attack=1+Math.floor(stage/11)+Number(hard);
 return {hp,attack,skill:elite?attack+1+Math.floor(world/3)+Number(world===6&&hard):0}
}
function skillPlan(){
 // Each region opens with its own move. Alternate it with earlier moves.
 const index=b.strikes%2===0?b.world:b.world<2?1-b.world:Math.floor(b.strikes/2)%b.world;
 return bossArts[index]
}
function incoming(ok,skill){
 const raw=ok?1:(skill?b.stats.skill:b.stats.attack)+(b.charge||0);
 const reduced=Math.min(raw,power(3));
 return {raw,reduced,damage:raw-reduced}
}
function showIntent(){
 const root=$('intent');
 root.className='cue';
 if(b.mode!=='quest'){root.innerHTML='<span class="warning">練習不扣血</span>';return}
 const soon=b.clock===1,elite=boss(b.stage),plan=skillPlan();
 const main=elite?(soon?'這回合':'再 '+b.clock+' 回合')+'・'+plan.name:soon?'這回合會攻擊！':'再 '+b.clock+' 回合攻擊';
 const miss=incoming(false,soon&&elite).damage,hit=incoming(true,false).damage;
 let sub=soon?'答對扣 '+hit+'，答錯扣 '+miss:'答錯反擊扣 '+miss+' 點';
 if(elite&&!soon)sub=plan.hint;
 if(!miss)sub=soon?'土系守護，不扣心':'土系擋住反擊';
 if(b.shield)sub='護盾能擋下這一擊';
 if(b.guard)$('heroAction').innerHTML='<span class="warning resultText">護壁擋 '+b.guard+' 點</span>';
 root.classList.toggle('bigCast',elite);
 root.innerHTML='<div class="warning '+(soon?'danger':'')+'"><strong>'+main+'</strong><small>'+sub+'</small></div>'
}
function counter(ok){
 const elite=boss(b.stage),plan=skillPlan();
 b.clock--;
 const cast=elite&&b.clock===0;
 if(ok&&b.clock>0)return {};
 const blocked=b.shield;b.shield=false;
 if(cast)b.strikes++;
 if(!elite||cast)b.clock=2;
 const {damage,reduced}=incoming(ok,cast);
 // A charged attack is spent even when deflected.
 b.charge=0;
 const loss=blocked?0:Math.min(b.hp,damage);
 const proc=cast&&!ok&&!blocked;
 const drain=proc?Math.min(b.total-b.mp,plan.heal||0):0;
 let effect='';
 if(proc){
  if(plan.quick){b.clock=1;effect='下回合追擊'}
  if(plan.guard){b.guard=plan.guard;effect='護壁 +'+plan.guard}
  if(plan.charge){b.charge=plan.charge;effect='下次反擊 +'+plan.charge}
 }
 b.hp-=loss;b.mp+=drain;
 const revived=!b.hp&&!!S.revive;
 if(revived){S.revive=false;b.hp=b.max}
 return {blocked,reduced:blocked?0:reduced,loss,revived,drain,effect,skill:cast?plan.name:''}
}

function reportAnswer(i,ok,end,revived){
 const right='ABCD'[q.choices.indexOf(q.a)],picked='ABCD'[i];
 const answerText=describe(q.a);
 const note=q.draw?(ok?'畫對了！':'看看橘色格子'):(ok?'✓ 答對了！':'<em>✕ 選了 '+picked+'</em>　')+'答案 '+right+' · '+answerText;
 const hint=q.word&&q.a===q.word?q.zhWord:q.word&&q.a===q.zhWord?q.word:q.why;
 const text=(revived?'滿血復活！':'')+(q.draw&&ok?'':hint);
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


