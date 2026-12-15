'use strict';
// Each child's grade owns 15 elemental pieces, one shared fusion and two universal slots.
// Inventory values are 0 missing, 1 stored, 2 equipped.
const specialty=(i=S.hero,n=S.form)=>n===4?15:3*i+n-1;
const houseId=()=>S.form===4?5:S.hero;
const homeScene=i=>(i===5?'team':crew[i][0])+'-arena.webp';
const partner=()=>S.form===4?'五龍王':H[1];
const activeSkill=()=>S.form===4?'五行星光':skills[S.hero];
const worn=(id)=>S.kit[id]===2;
const elementalPower=(i)=>worn(specialty())&&(S.form===4||S.hero===i)?S.form:0;
const singleNames=[
 ['水滴護符','湧泉水晶','水龍滄瀾炮'],
 ['鋼角徽章','星鑽引擎','金龍裂地鑽'],
 ['嫩芽胸針','藤蔓寶石','木龍擎天爪'],
 ['岩心護符','琥珀晶核','地脈晶鏟'],
 ['火羽徽章','烈焰引擎','火龍雙焰刀']
];
const elementalText=(i,n)=>['每連對 2 題多回復 '+n+' 點體力','答對多打 '+(n+1)+' 點','答對多得 '+n+' 枚金幣','體力上限再加 '+n+' 點','每連對 2 題多打 '+(3*n)+' 點'][i];
function initKit(){
 if(!S.kit){
 const legacy=k=>S.slot===k?2:S.items.includes(k)?1:0;
 S.kit=[...Array(16).fill(legacy(3)),legacy(0),legacy(2)];
 S.slot=-1
 }
 S.gardens[5]??=[];S.ownedDecor[5]??=[]
}
function special(i=S.hero,n=S.form){
 return {id:specialty(i,n),title:n===4?'五行王冠':singleNames[i][n-1],price:[0,30,55,90,150][n],
 desc:n===4?'五行一起發動！體力 +4，答對多打 5 點、多得 4 枚金幣。每連對 2 題再多打 12 點、多回復 4 點體力。':elementalText(i,n)}
}
const slotTypes=[
 {label:'專屬',item:()=>special()},
 {label:'護甲',item:()=>({id:16,title:'守護蛋殼',price:20,desc:'每場多 2 點體力，各型態共用。'})},
 {label:'飾品',item:()=>({id:17,title:'幸運金幣',price:40,desc:'過關多得 10 枚金幣，各型態共用。'})}
];
const gearColors=['#06b8ff','#c0dbfa','#6eda46','#ffb431','#ff5327'];
function crest(i,n){
 const color=gearColors[i],symbol=[
 'M0 -7Q-9 3 0 6Q9 3 0 -7Z','M-6 5L-5 -4L-2 0L0 -7L2 0L6 -4L6 5Z',
 'M-5 6Q-6 -5 6 -6Q8 3 -3 5L3 -2Z','M-7 4L-2 -6L0 -2L3 -4L7 4Z',
 'M-1 -7Q5 -3 2 1L6 -2Q7 6 0 6Q-8 5 -4 -3L-2 0Z'][i];
 if(n===4)return '<path d="M-22 -9L-10 -2L0 -16L10 -2L22 -9L16 10H-16Z" fill="#ffb114" stroke="#713616" stroke-width="2"/><path d="M-19 -5L-10 1L0 -12L10 1L19 -5M-15 7H15" fill="none" stroke="#fff59e" stroke-width="3"/>'+gearColors.map((c,k)=>'<circle cx="'+(k-2)*7+'" cy="3" r="3.4" fill="'+c+'" stroke="#6c300c"/>').join('');
 const shape=n===2?'M-19 -5L-10 -11L0 -8L10 -11L19 -5L15 3L0 12L-15 3Z':'M0 -13L12 -6L10 6L0 14L-10 6L-12 -6Z';
 return '<path d="'+shape+'" fill="#ffb621" stroke="#65301d" stroke-width="1.8"/><path d="'+shape+'" transform="scale(.87)" fill="#75432a" stroke="#fff3a0" stroke-width="1.5"/><circle r="8.7" fill="'+color+'" stroke="#fcda61"/><path d="'+symbol+'" fill="#fff" stroke="#17385c" stroke-width=".6"/><path d="M-6 -5L-3 -7" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
}
function kitIcon(key){
 if(key===1)return art(S.hero,0);
 if(key===2)return icon('coin');
 if(S.form===3)return '<img src="'+H[0]+'-gear.webp" alt="">';
 return '<svg viewBox="-25 -20 50 40" aria-hidden="true">'+crest(S.hero,S.form)+'</svg>'
}
// Anchors are in illustration coordinates, so they follow the body at any scale.
const sockets=[
 [[58,56],[43,62],[61,55],[47,55],[52,58]],
 [[47,59],[47,54],[49,58],[47,56],[55,38]],
 [[6,21],[9,26],[7,25],[6,25],[7,22]]
];
function dressed(i,n){
 if(!n)return art(i,0);
 const w=n===4?91.4:100,h=n===1?90:n===2?(i===4?66.72:89.84):100;
 const title=n===4?'五龍王':crew[i][1]+'・'+formName(i,n);
 const item=special(i,n),on=worn(item.id);
 let layer='';
 if(on){
 if(n===4)layer='<g transform="translate(46 0) scale(.55)">'+crest(i,n)+'</g>';
 else{
 const [x,y]=sockets[n-1][i];
 layer=n===3?'<image href="'+crew[i][0]+'-gear.webp" x="'+x+'" y="'+y+'" width="35" height="36"/>':'<g transform="translate('+x+' '+y+') scale('+(n===1 ? .64 : .68)+')">'+crest(i,n)+'</g>'
 }
 }
 const extra=n===4&&on?10:0;
 return '<svg class="dressed" data-form="'+n+'" viewBox="0 '+(-extra)+' '+w+' '+(h+extra)+'" preserveAspectRatio="xMidYMax meet" role="img" aria-label="'+title+(on?'，已穿戴'+item.title:'')+'"><image width="'+w+'" height="'+h+'" href="'+asset(i,n)+'"/>'+(on?'<g class="mounted">'+layer+'</g>':'')+'</svg>'
}
function kitView(key=0){
 const {id,title,price,desc}=slotTypes[key].item(),eq=worn(id),owned=!!S.kit[id];
 const label=S.form===4?'五龍王':H[1]+' · '+formName(S.hero,S.form);
 const slots=slotTypes.map(({label,item},k)=>{
 const gear=item(),equipped=worn(gear.id);
 return action('showSlot','<strong>'+label+'</strong>'+kitIcon(k)+'<small>'+(equipped?'✓ 已穿戴':S.kit[gear.id]?'已收起':'未購買')+'</small>',k,'kitSlot '+(k===key?'selected ':'')+(equipped?'equipped':''))
 }).join('');
 return '<div class="outfit"><div class="mannequin" style="background-image:url('+homeScene(houseId())+')">'+dressed(S.hero,S.form)+'<strong>'+label+'</strong></div><div class="slots">'+slots+'</div></div>'+
 '<div class="gearInfo"><div><strong>'+title+'</strong><small>'+desc+'</small></div>'+action('kit',eq?'卸下':owned?'穿戴':'購買<br>'+icon('coin')+price,key,eq?'':'primary')+'</div>'+
 '<p class="kitHint">三個位置可以一起穿戴。專屬裝備依恐龍和型態分開購買，切換時會自動換裝。</p>'+
 '<div class="item"><span>'+token(170,'復活果露')+'</span><div><b>復活果露</b><small>體力用完時自動回滿一次。</small></div>'+(S.revive?'<b>已帶 1 瓶</b>':action('potion','購買<br>'+icon('coin')+'45',1))+'</div>'
}
function changeKit(key,confirmed=false){
 const {id,title,price,desc}=slotTypes[key].item(),owned=!!S.kit[id];
 if(!owned&&S.coins<price)return notice('還差 '+(price-S.coins)+' 枚金幣，先去冒險吧！');
 if(!owned&&!confirmed)return panel('購買並穿戴','<div class="kitConfirm">'+kitIcon(key)+'</div><h3>'+title+'</h3><p>'+(key?'所有型態共用':S.form===4?'五龍王專屬':H[1]+'的'+formName(S.hero,S.form)+'專屬')+'<br>'+desc+'</p><p>花 '+price+' 枚金幣，還剩 '+(S.coins-price)+' 枚。</p><div class="bottomActions">'+action('showSlot','取消',key)+action('acceptKit','確認購買',key,'primary')+'</div>');
 const prev=S.kit[id];
 if(!owned)S.coins-=price;
 S.kit[id]=prev===2?1:2;
 try{persistPlayer(data)}catch{S.kit[id]=prev;if(!owned)S.coins+=price;return notice('無法儲存，請再試一次。')}
 home();shop(0,key)
}
const cabinArt=i=>i===5?'palace.svg':'house'+i+'.webp';

