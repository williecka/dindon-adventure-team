'use strict';
// Each child's grade owns 10 elemental pieces (the 5 retired dinosaur slots stay reserved), one shared fusion and two universal slots.
// Inventory values are 0 missing, 1 stored, 2 equipped.
const specialty=(i=S.hero,n=S.form)=>n<2?-1:n===4?15:3*i+n-1;
const houseId=()=>S.form===4?5:S.hero;
const homeScene=i=>(i===5?'team':crew[i][0])+'-arena.webp';
const partner=()=>S.form===4?'五龍王':H[1];
const activeSkill=()=>worn(specialty())?special().title:S.form===4?'五行星光':skills[S.hero];
const worn=(id)=>S.kit[id]===2;
const elementalPower=(i)=>worn(specialty())&&(S.form===4||S.hero===i)?S.form:0;
const vehicleNames=['海龍浪潮炮','星環螺旋鑽','翠藤龍爪','琥珀龍牙鏟','赤焰鳳凰翼'];
// Columns are egg, dinosaur, vehicle, mecha and the shared dragon king.
const innate=[
 [0,1,2,3,4], // recovery per two correct answers
 [0,2,3,4,5], // extra damage per answer
 [0,2,3,4,5], // coins
 [0,2,3,4,5], // health
 [0,5,6,7,8]  // extra damage per two correct answers
];
const fireBonus=tier=>[0,0,8,11,15][tier];
const equipmentBonus=(i,tier)=>!tier?0:i===4?fireBonus(tier):tier+Number(i===1);
const power=i=>(S.hero===i?innate[i][S.form]:0)+equipmentBonus(i,elementalPower(i));
const bonusText=(i,v)=>['每連對 2 題回復 '+v+' 點體力','答對多打 '+v+' 點','答對多得 '+v+' 枚金幣','體力上限增加 '+v+' 點','每連對 2 題多打 '+v+' 點'][i];
const elementalText=(i,n)=>bonusText(i,equipmentBonus(i,n));
function initKit(state=S){
 if(!state.kit){
 const legacy=k=>state.slot===k?2:state.items.includes(k)?1:0;
 state.kit=[...Array(16).fill(legacy(3)),legacy(0),legacy(2)];
 state.slot=-1
 }
 // Imported legacy unlocks were free. Refund actual v4.4 dinosaur purchases once.
 for(let id=0;id<15;id+=3){
  if(state.kit[id]&&!state.items.includes(3))state.coins+=30;
  state.kit[id]=0
 }
 state.gardens[5]??=[];state.ownedDecor[5]??=[]
}
function special(i=S.hero,n=S.form){
 if(n<2)return null;
 return {id:specialty(i,n),title:n===4?'五行擎天劍':n===2?vehicleNames[i]:crew[i][8],price:[0,0,55,90,150][n],
 desc:n===4?'體力 +4。答對多打 5 點、多得 4 枚金幣。每連對 2 題再多打 '+fireBonus(n)+' 點、多回復 4 點體力。':elementalText(i,n)}
}
const slotTypes=[
 {label:'專屬',item:special},
 {label:'護甲',item:()=>({id:16,title:'飛翼龍鱗甲',price:20,desc:'每場多 2 點體力，各型態共用。'})},
 {label:'飾品',item:()=>({id:17,title:'幸運星羅盤',price:40,desc:'過關多得 10 枚金幣，各型態共用。'})}
];
let fitting;
function fittingButton(a,k,label,selected,locked){
 return '<button class="action '+(selected?'selected':'')+'" data-act="'+a+'" data-i="'+k+'" aria-pressed="'+selected+'" '+(locked?'disabled':'')+'>'+label+(locked?icon('lock'):'')+'</button>'
}
function fittingAction(a,k){
 if(a==='fitHero'){
 if(!crew[k]||!maxForm(k))return;
 fitting={i:k,n:Math.min(fitting.n,maxForm(k))}
 }else if(a==='fitForm'){
 if(!Number.isInteger(k)||k<1||k>maxForm(fitting.i))return;
 fitting.n=k;delete fitting.trial
 }else if(a==='fitDeploy'){
 if(fitting.n<=maxForm(fitting.i)){candidate={...fitting};approveDeploy()}
 return
 }
 shop(0,0,true)
}
function kitView(key){
 const {i,n}=fitting,hero=crew[i],scene=homeScene(n===4?5:i);
 if(n===1&&!key)key=1;
 const {id,title,price,desc}=slotTypes[key].item(i,n),eq=worn(id),owned=!!S.kit[id];
 const heads=crew.map((r,k)=>fittingButton('fitHero',k,art(k,maxForm(k)?1:0)+r[1],k===i,!maxForm(k))).join('');
 const forms=[1,2,3,4].map(k=>fittingButton('fitForm',k,formName(i,k),n===k,k>maxForm(i))).join('');
 const slots=slotTypes.map(({label,item},k)=>{
 if(!k&&n===1)return '';
 const gear=item(i,n),equipped=worn(gear.id);
 return action('showSlot',kitIcon(k,i,n)+'<span><strong>'+label+'</strong><small>'+(equipped?'✓ 已穿戴':S.kit[gear.id]?'已收起':'未購買')+'</small></span>',k,'kitSlot '+(k===key?'selected ':'')+(equipped?'equipped':''))
 }).join('');
 if(key)delete fitting.trial;
 const flags=fitting.trial??=[worn(specialty(i,n)),worn(16),worn(17)];
 const control=key?'<strong>'+title+' · '+(eq?'已生效':'能力裝備')+'</strong>':'<div class="trySwitch" role="group" aria-label="'+title+'試穿">'+['穿戴前','穿戴後'].map((name,k)=>'<button data-act="tryOn" data-i="'+k+'" aria-pressed="'+(k===Number(flags[key]))+'">'+name+'</button>').join('')+'</div>';
 const preview='<div class="kitCard" data-slot="'+key+'" style="background-image:url('+scene+')">'+medallion(n===4?5:i)+control+trialNote(flags,i,n)+dressed(i,n,flags[0],false,flags[1],flags[2])+'</div>';
 return '<div class="fitHeads">'+heads+'</div><div class="fitForms">'+forms+'</div><div class="fitPreview">'+preview+'</div><div class="slots">'+slots+'</div>'+
 '<div class="gearInfo"><div><strong>'+title+'</strong><small>'+desc+'</small></div>'+action('kit',eq?'卸下':owned?'穿戴':'購買<br>'+icon('coin')+price,key,eq?'':'primary')+'</div>'+
 '<p class="kitHint">試穿不扣金幣。'+(n===1?'恐龍不需要專屬裝備。':n===4?'五色星光合在一起，點亮擎天劍！':'專屬裝備只給這台'+formName(i,n)+'使用。')+'護甲和飾品跨型態生效，不會遮住角色。</p>'+
 '<div class="item"><span>'+relicIcon(13,'復活果露')+'</span><div><b>復活果露</b><small>體力用完時自動回滿一次。</small></div>'+(S.revive?'<b>已帶 1 瓶</b>':action('potion','購買<br>'+icon('coin')+'45',1))+'</div>'
}
function kitFooter(){
 const {i,n}=fitting;
 return i===S.hero&&n===S.form?action('close','完成，回小屋','','primary'):action('close','回小屋')+action('fitDeploy','選擇出動','','primary')
}
function changeKit(key,confirmed=false){
 const {i,n}=fitting;
 if(!slotTypes[key]||n>maxForm(i)||n<1||(!key&&n===1))return;
 const {id,title,price,desc}=slotTypes[key].item(i,n),owned=!!S.kit[id];
 if(!owned&&S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(!owned&&!confirmed)return panel('購買並穿戴','<div class="kitConfirm">'+kitIcon(key,i,n)+'</div><h3>'+title+'</h3><p>'+(key?'所有型態共用':n===4?'五龍王專屬':crew[i][1]+'的'+formName(i,n)+'專屬')+'<br>'+desc+'</p><p>花 '+price+' 枚金幣，還剩 '+(S.coins-price)+' 枚。</p><div class="bottomActions">'+action('showSlot','取消',key)+action('acceptKit','確認購買',key,'primary')+'</div>');
 const prev=S.kit[id];
 if(!owned)S.coins-=price;
 S.kit[id]=prev===2?1:2;
 try{persistPlayer(data)}catch{S.kit[id]=prev;if(!owned)S.coins+=price;return notice('無法儲存，請再試一次。')}
 delete fitting.trial;home();shop(0,key,true);
 if(worn(id))reveal(key)
}
const cabinArt=i=>'house'+i+'.webp';



