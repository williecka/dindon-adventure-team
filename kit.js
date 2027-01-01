'use strict';
// Slots 0–14 hold three specialties per partner, followed by the shared king, armor and charm.
// Inventory values are 0 missing, 1 stored, 2 equipped.
const specialty=(i=S.hero,n=S.form)=>n<1?-1:n===4?15:3*i+n-1;
const houseId=()=>S.form===4?5:S.hero;
const homeScene=i=>(i===5?'team':crew[i][0])+'-arena.webp';
const partner=()=>S.form===4?'五龍王':H[1];
// Pairs are the base move and its specialty-equipped version, in playable form order.
const moves76=[
 [['跳跳水泡','波紋連環擊'],['飛瀑水柱','浪潮螺旋炮'],['激流脈衝','海龍咆哮炮'],['擎天龍王拳・潮','擎天龍王斬・潮']],
 [['三角突刺','雷角穿雲'],['鑽地突襲','星環雷光鑽'],['鋼輪三連擊','星核破山鑽'],['擎天龍王拳・雷','擎天龍王斬・雷']],
 [['萌芽藤鞭','幸運葉飛輪'],['藤蔓纏繞','翠藤龍爪夾'],['千葉旋風','森龍裂空爪'],['擎天龍王拳・森','擎天龍王斬・森']],
 [['岩尾震地','琥珀滾石'],['飛岩連投','龍牙翻山鏟'],['岩晶地裂','地龍鎮岳擊'],['擎天龍王拳・岩','擎天龍王斬・岩']],
 [['飛火三羽','雙焰迴旋'],['流星火雨','鳳翼俯衝'],['烈焰翼斬','鳳凰十字斬'],['擎天龍王拳・焰','擎天龍王斬・焰']]
];
const moveName=(i,n,on)=>moves76[i][n-1][Number(!!on)];
const activeSkill=()=>legend87(S.hero,S.form,worn(specialty()))||moveName(S.hero,S.form,worn(specialty()));
const worn=(id)=>S.kit[id]===2;
const dinoNames=['湧泉波紋鎧','金角星鑽鎧','翠葉幸運鎧','琥珀岩盾鎧','焰羽鳳凰鎧'];
const vehicleNames=['海龍浪潮炮','星環螺旋鑽','翠藤龍爪','琥珀龍牙鏟','赤焰鳳凰翼'];
// Columns are egg, dinosaur, vehicle, mecha and the shared dragon king.
const innate=[
 [0,1,2,3,4], // water: every third correct answer, including interrupted runs
 [0,1,2,3,4], // metal: extra damage per answer
 [0,1,2,3,4], // wood: extra coins per answer
 [0,1,2,3,4], // earth: damage reduction per hit
 [0,3,6,8,11] // fire: consecutive pairs
];
// The sword follows the team leader. Only the matching innate ability is doubled.
const power=i=>S.hero===i?innate[i][S.form]*(worn(specialty())?2:1):0;
const bonusText=(i,v)=>['每答對 3 題回復 '+v+' 顆心','答對多打 '+v+' 點','答對多得 '+v+' 枚金幣','每次受傷少扣 '+v+' 點','每連對 2 題多打 '+v+' 點'][i];
function initKit(state=S){
 if(!state.kit){
 const legacy=k=>state.slot===k?2:state.items.includes(k)?1:0;
 state.kit=[...Array(16).fill(legacy(3)),legacy(0),legacy(2)];
 state.slot=-1
 }
 // Retired dinosaur equipment used these slots before the new armor was introduced.
 if(!state.dinoArmor){
  for(let id=0;id<15;id+=3){
   if(state.kit[id]&&!state.items.includes(3))state.coins+=30;
   state.kit[id]=0
  }
  state.dinoArmor=true
 }
 state.gardens[5]??=[];state.ownedDecor[5]??=[]
}
function special(i=S.hero,n=S.form){
 if(n<1)return null;
 const v=innate[i][n];
 return {id:specialty(i,n),title:n===4?'五行擎天劍':n===3?crew[i][8]:n===2?vehicleNames[i]:dinoNames[i],price:[0,30,55,90,150][n],
 desc:crew[i][3]+'系加倍 · '+bonusText(i,v*2)}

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
// Specialties belong to a form. Achievement looks are shared by the child's collection.
function outfit91(i,n,party=false){
 if(n<1||n>maxForm(i))return '';
 const {id,title}=special(i,n),looks=reward86.gearFor(n);
 if(!party&&!looks.length)return '';
 function row(label,name,on,a,k,caption){
  const title=caption||(on?'卸下':'穿戴');
  if(!party&&looks.length>1)return action(a,'<b>'+name+'</b><span>'+title+'</span>',k,on?'selected':'primary').replace('<button','<button aria-pressed="'+on+'" aria-label="'+title+' '+name+'"');
  const btn=action(a,title,k,on?'selected':'primary').replace('<button','<button aria-label="'+title+' '+name+'" aria-pressed="'+on+'"');
  return '<div class="gearRow91"><span>'+label+'</span><b>'+name+'</b>'+btn+'</div>'
 }
 let html=party?row('專屬',title,worn(id),'teamKit91',id,!S.kit[id]?'去商店':''):'';
 for(const v of looks){
  const core=n===2&&!worn(id);
  html+=row('成就',v.name,v.on,'look91',v.id,!v.on&&core?(S.kit[id]?'一起穿戴':'去商店'):'')
 }
 if(!party&&looks.length>1)html='<div class="lookPair91"><span>成就</span>'+html+'</div>';
 let note='';
 if(looks.length){
  note=n===4?'五龍王共用造型，不改變能力。':'成就造型由同型態的夥伴共用。';
  if(n===2&&!worn(id))note=(!S.kit[id]?'先購買':looks[0].on?'已套用，穿上':'一起穿上')+title+'，晶核武器才會出現。';
  if(n===1&&looks.some(v=>v.id===2&&v.on)&&worn(id))note+='探險服會蓋住專屬裝備，能力仍有效。'
 }
 return '<section class="outfit91" data-party="'+party+'" aria-label="穿戴裝備">'+html+(note?'<small>'+note+'</small>':'')+'</section>'
}
function swap91(a,k){
 const panel91=pop.querySelector('.outfit91');
 if(b||!pop.open||!panel91)return;
 const party=panel91.dataset.party==='true';
 const {i,n}=party?candidate:fitting;
 if(n<1||n>maxForm(i))return;
 const id=specialty(i,n),v=reward86.gearFor(n).find(x=>x.id===k);
 const gear=a==='teamKit91';
 if(gear?(!party||id!==k):!v)return;
 const pair=!gear&&!v.on&&n===2;
 if((gear||pair)&&!S.kit[id]){
  fitting={i,n,fromTeam:party};return shop(0,0,true)
 }
 const old=S.kit[id],saved=structuredClone(data.prizes86);
 try{
  if(gear)S.kit[id]=old===2?1:2;
  else{
   if(pair)S.kit[id]=2;
   reward86.toggleLook(k)
  }
  persistPlayer(data)
 }catch{
  S.kit[id]=old;data.prizes86=saved;
  return notice('無法儲存，請再試一次。')
 }
 const top=pop.scrollTop,inside=pop.querySelector('.inside').scrollTop;
 const slot=Number(pop.querySelector('.kitCard')?.dataset.slot||0);
 home();
 if(party)team(i,n);
 else{delete fitting.trial;shop(0,slot,true)}
 pop.scrollTop=top;pop.querySelector('.inside').scrollTop=inside;
 pop.querySelector('[data-act="'+a+'"][data-i="'+k+'"]')?.focus({preventScroll:true})
}
function kitView(key){
 const {i,n}=fitting,hero=crew[i],scene=homeScene(n===4?5:i);

 const {id,title,price,desc}=slotTypes[key].item(i,n),eq=worn(id),owned=!!S.kit[id];
 const heads=crew.map((r,k)=>fittingButton('fitHero',k,art(k,maxForm(k)?1:0)+r[1],k===i,!maxForm(k))).join('');
 const forms=[1,2,3,4].map(k=>fittingButton('fitForm',k,formName(i,k),n===k,k>maxForm(i))).join('');
 const slots=slotTypes.map(({label,item},k)=>{

 const gear=item(i,n),equipped=worn(gear.id);
 return action('showSlot',kitIcon(k,i,n)+'<span><strong>'+label+'</strong><small>'+(equipped?'✓ 已穿戴':S.kit[gear.id]?'已收起':'未購買')+'</small></span>',k,'kitSlot '+(k===key?'selected ':'')+(equipped?'equipped':''))
 }).join('');
 if(key)delete fitting.trial;
 const flags=fitting.trial??=[worn(specialty(i,n)),worn(16),worn(17)];
 const control=key?'<strong>'+title+' · '+(eq?'已生效':'能力裝備')+'</strong>':'<div class="trySwitch" role="group" aria-label="'+title+'試穿">'+['穿戴前','穿戴後'].map((name,k)=>'<button data-act="tryOn" data-i="'+k+'" aria-pressed="'+(k===Number(flags[key]))+'">'+name+'</button>').join('')+'</div>';
 const preview='<div class="kitCard" data-slot="'+key+'" style="background-image:url('+scene+')">'+medallion(n===4?5:i)+control+trialNote(flags,i,n)+dressed(i,n,flags[0],false,flags[1],flags[2])+'</div>';
 return '<div class="fitHeads">'+heads+'</div><div class="fitForms">'+forms+'</div><div class="fitPreview">'+preview+'</div>'+outfit91(i,n)+'<div class="slots">'+slots+'</div>'+
 '<div class="gearInfo"><div><strong>裝備效果</strong><small>'+desc+'</small></div></div>'+
 '<p class="kitHint">試穿不扣金幣。'+(n===1&&data.prizes86?.wear?.includes(2)?'卸下小小探險家就能看見專屬裝備。':'')+''+(n===4?'擎天劍讓帶隊恐龍的特性加倍。':'專屬裝備只給'+crew[i][1]+'的'+formName(i,n)+'型態使用。')+'護甲和飾品跨型態生效，不會遮住角色。</p>'+
 '<div class="item"><span>'+relicIcon(13,'復活果露')+'</span><div><b>復活果露</b><small>體力用完時自動回滿一次。</small></div>'+(S.revive?'<b>已帶 1 瓶</b>':action('potion','購買<br>'+icon('coin')+'45',1))+'</div>'
}
function kitFooter(key){
 const {i,n}=fitting,{id,title,price}=slotTypes[key].item(i,n);
 const offer=action('kit',worn(id)?'卸下':S.kit[id]?'穿戴':'購買 '+icon('coin')+price,key,'primary');
 return '<div class="pay81"><b>'+title+'<small>持有 '+icon('coin')+' '+S.coins+'</small></b>'+offer+'</div><div class="row">'+(fitting.fromTeam?action('backTeam91','回小隊'):action('close','回小屋'))+(i===S.hero&&n===S.form?'':action('fitDeploy','確認出動','','primary'))+'</div>'
}
function changeKit(key,confirmed=false){
 const {i,n}=fitting;
 if(!slotTypes[key]||n>maxForm(i)||n<1)return;
 const {id,title,price,desc}=slotTypes[key].item(i,n),owned=!!S.kit[id];
 if(!owned&&S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(!owned&&!confirmed)return panel('購買並穿戴','<div class="kitConfirm">'+kitIcon(key,i,n)+'</div><h3>'+title+'</h3><p>'+(key?'所有型態共用':n===4?'五龍王專屬':crew[i][1]+'的'+formName(i,n)+'專屬')+'<br>'+desc+'</p><p>花 '+price+' 枚金幣，還剩 '+(S.coins-price)+' 枚。</p><div class="bottomActions">'+action('showSlot','取消',key)+action('acceptKit','確認購買',key,'primary')+'</div>');
 const prev=S.kit[id];
 if(!owned)S.coins-=price;
 S.kit[id]=prev===2?1:2;
 try{persistPlayer(data)}catch{S.kit[id]=prev;if(!owned)S.coins+=price;return notice('無法儲存，請再試一次。')}
 if(!owned)insight73.record(4,0,price,0,id);delete fitting.trial;home();shop(0,key,true);
 if(worn(id))reveal(key)
}
const cabinArt=i=>'house'+i+'.webp';



