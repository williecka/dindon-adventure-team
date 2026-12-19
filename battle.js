'use strict';
function lifeBar(hp,max,hero){
 const bottle=hero&&S.revive&&b.mode==='quest'?relicIcon(13,'有復活果露'):'';
 return `<div class="meter ${hero?'heroBar':''}" aria-label="體力 ${hp} / ${max}">${icon('heart')}<div><i style="width:${100*hp/max}%"></i><b>${hp} / ${max}</b></div>${bottle}</div>`
}
// Enemy strength grows within a region as well as between regions.
// Correct answers reduce damage but cannot erase progression.
const bossArts=[
 {name:'夜翼重擊',hint:'答錯加重傷害'},
 {name:'森靈回春',hint:'答錯首領回血',heal:8},
 {name:'冰晶護壁',hint:'答錯下次少打 4 點',guard:4},
 {name:'獅吼追擊',hint:'答錯下回合再攻',quick:true},
 {name:'紫晶蓄力',hint:'答錯下次反擊加 2',charge:2},
 {name:'熔岩護甲',hint:'答錯回血又減傷',heal:6,guard:6},
 {name:'星蝕風暴',hint:'答錯回血又追擊',heal:10,quick:true}
];
// Attack and life come from the current partner, never from the opponent.
const formHP=[0,0,3,9,16],formHit=[0,0,2,5,10];
const levelGain=lv=>Math.min(levelLimit,lv)-1;
function lifeAt(i,n){return (g<2?6:4)+(worn(16)?2:0)+formHP[n]+levelGain(level(i))}
function baseAt(i,n){return 10+formHit[n]+levelGain(level(i))}
function strike(combo){
 return baseAt(S.hero,S.form)+power(1)+(combo%2===0?power(4):0)+(combo%3===0?3:0)
}
function enemyStats(stage,j,hard,art=false){
 const world=Math.floor(stage/6),step=stage%6,elite=step===5;
 const ordinary=(j<2?30:40)+world*12+step*2;
 const hp=elite?(art?[30,44,60,80,104,130,158][world]:ordinary+16+5*world)+(hard?10+4*world:0):
  (art?10+world*5+step*2+(hard?10:0):ordinary+(hard?10+world*2:0));
 const attack=[1,2,2,3,3,4,5][world]+Number(hard);
 const hit=[1,1,1,1,2,2,3][world]+Number(hard&&world>=2);
 const cast=[1,1,2,2,3,4,5][world]+Number(hard&&world>=1);
 const skill=elite?2+world+Number(hard)*(world>=4?2:1):0;
 return {hp,attack,hit,cast,skill}
}
function damageFrom(stats,ok,skill,charge=0){
 const raw=(ok?(skill?stats.cast:stats.hit):(skill?stats.skill:stats.attack))+charge;
 const reduced=Math.min(raw,power(3));
 return {raw,reduced,damage:raw-reduced}
}
function skillPlan(){
 // Each region opens with its own move. Alternate it with earlier moves.
 const index=b.strikes%2===0?b.world:b.world<2?1-b.world:Math.floor(b.strikes/2)%b.world;
 return bossArts[index]
}
function incoming(ok,skill){return damageFrom(b.stats,ok,skill,b.charge||0)}
function showIntent(){
 const root=$('intent');
 root.className='cue';
 if(b.mode!=='quest'){root.innerHTML='<span class="warning">練習不扣血</span>';return}
 const soon=b.clock===1,elite=boss(b.stage),plan=skillPlan();
 const main=elite?(soon?'這回合':'再 '+b.clock+' 回合')+'・'+plan.name:soon?'這回合會攻擊！':'再 '+b.clock+' 回合攻擊';
 const miss=incoming(false,soon&&elite).damage,hit=incoming(true,soon&&elite).damage;
 let sub=soon?'答對扣 '+hit+'，答錯扣 '+miss:'答錯反擊扣 '+miss+' 點';
 if(elite&&!soon)sub=plan.hint;
 if(b.charge)sub=soon?'答對扣 '+hit+'，答錯扣 '+miss:'蓄力中，答錯扣 '+miss+' 點';
 if(!miss)sub=soon?'土系守護，不扣心':'土系擋住反擊';
 if(b.guard)$('heroAction').innerHTML='<span class="warning resultText">護壁擋 '+b.guard+' 點</span>';
 root.classList.toggle('bigCast',elite);
 root.innerHTML='<div class="warning '+(soon?'danger':'')+'"><strong>'+main+'</strong><small>'+sub+'</small></div>'
}
function counter(ok){
 const elite=boss(b.stage),plan=skillPlan();
 b.clock--;
 const cast=elite&&b.clock===0;
 if(ok&&b.clock>0)return {};

 if(cast)b.strikes++;
 if(!elite||cast)b.clock=2;
 const {damage,reduced}=incoming(ok,cast);
 // A charged attack is spent even when deflected.
 b.charge=0;
 const loss=Math.min(b.hp,damage);
 const proc=cast&&!ok;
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
 return {reduced,loss,revived,drain,effect,skill:cast?plan.name:''}
}

function reportAnswer(i,ok,end,revived){
 if(q.writing)return writing78.result(ok,end,revived);
 const right='ABCD'[q.choices.indexOf(q.a)],picked='ABCD'[i];
 const answerText=describe(q.a);
 const note=q.draw?(ok?'畫對了！':'看看橘色格子'):(ok?'✓ 答對了！':'<em>✕ 選了 '+picked+'</em>　')+'答案 '+right+' · '+answerText;
 const hint=q.explain|| (q.word&&q.a===q.word?q.zhWord:q.word&&q.a===q.zhWord?q.word:q.why);
 const text=(revived?'滿血復活！':'')+(q.draw&&ok?q.tip||'':hint);
 const go=end?'看結果':q.draw&&paint.retry?'再試一次':'下一題';
 $('feedback').innerHTML=(q.listen&&(!q.draw||junior64())?'<button data-act="sayAgain" aria-label="再聽答案">'+icon('sound')+'</button>':'')+`<div class="explain"><strong>${note}</strong><span>${text}</span></div><button data-act="continue">${go} ›</button>`;
 document.querySelectorAll('.answers button').forEach((el,k)=>{
 if(k!==i&&q.choices[k]!==q.a)return;
 const isRight=q.choices[k]===q.a;
 el.querySelector('small').textContent='ABCD'[k]+(isRight?'✓':'✕');
 el.setAttribute('aria-label',el.getAttribute('aria-label')+(isRight?'，正確答案':'，你選的答案，答錯了'))
 });
 $('question').classList.add('answered');mark64($('feedback').querySelector('.explain'));fit64()
}



