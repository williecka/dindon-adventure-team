'use strict';
// Each child's grade owns 10 elemental pieces (the 5 retired dinosaur slots stay reserved), one shared fusion and two universal slots.
// Inventory values are 0 missing, 1 stored, 2 equipped.
const specialty=(i=S.hero,n=S.form)=>n<2?-1:n===4?15:3*i+n-1;
const houseId=()=>S.form===4?5:S.hero;
const homeScene=i=>(i===5?'team':crew[i][0])+'-arena.webp';
const partner=()=>S.form===4?'五龍王':H[1];
const activeSkill=()=>S.form===4?'五行星光':skills[S.hero];
const worn=(id)=>S.kit[id]===2;
const elementalPower=(i)=>worn(specialty())&&(S.form===4||S.hero===i)?S.form:0;
const vehicleNames=['滄瀾水炮','星環鋼鑽','翠藤巨爪','地脈晶鏟','赤焰翼炮'];
const fireBonus=tier=>[0,0,10,14,18][tier];
const elementalText=(i,n)=>['每連對 2 題多回復 '+n+' 點體力','答對多打 '+(n+1)+' 點','答對多得 '+n+' 枚金幣','體力上限再加 '+n+' 點','每連對 2 題多打 '+fireBonus(n)+' 點'][i];
function initKit(){
 if(!S.kit){
 const legacy=k=>S.slot===k?2:S.items.includes(k)?1:0;
 S.kit=[...Array(16).fill(legacy(3)),legacy(0),legacy(2)];
 S.slot=-1
 }
 // Imported legacy unlocks were free. Refund actual v4.4 dinosaur purchases once.
 for(let id=0;id<15;id+=3){
  if(S.kit[id]&&!S.items.includes(3))S.coins+=30;
  S.kit[id]=0
 }
 S.gardens[5]??=[];S.ownedDecor[5]??=[]
}
function special(i=S.hero,n=S.form){
 if(n<2)return null;
 return {id:specialty(i,n),title:n===4?'五行王冠':n===2?vehicleNames[i]:crew[i][8],price:[0,0,55,90,150][n],
 desc:n===4?'體力 +4。答對多打 5 點、多得 4 枚金幣。每連對 2 題再多打 '+fireBonus(n)+' 點、多回復 4 點體力。':elementalText(i,n)}
}
const slotTypes=[
 {label:'專屬',item:special},
 {label:'護甲',item:()=>({id:16,title:'龍鱗胸甲',price:20,desc:'每場多 2 點體力，各型態共用。'})},
 {label:'飾品',item:()=>({id:17,title:'幸運金幣',price:40,desc:'過關多得 10 枚金幣，各型態共用。'})}
];
const gearColors=['#06b8ff','#c0dbfa','#6eda46','#ffb431','#ff5327'];
function crown(){
 return '<path d="M-22 -9L-10 -2L0 -16L10 -2L22 -9L16 10H-16Z" fill="#ffb114" stroke="#713616" stroke-width="2"/><path d="M-19 -5L-10 1L0 -12L10 1L19 -5M-15 7H15" fill="none" stroke="#fff59e" stroke-width="3"/>'+gearColors.map((c,k)=>'<circle cx="'+(k-2)*7+'" cy="3" r="3.4" fill="'+c+'" stroke="#6c300c"/>').join('')
}
function kitIcon(key,i,n){
 if(key===1)return '<img alt="龍鱗胸甲" src="scale-armor.webp">';
 if(key===2)return icon('coin');
 if(n===4)return '<svg viewBox="-25 -20 50 40" aria-hidden="true">'+crown()+'</svg>';
 return sprite(n===3?'mecha45.webp':'vehicles45.webp',0,180*i,180,180,180,900)
}
// Both states use the union of their rendered bounds. Switching gear preserves scale.
const pairBounds=[[[600,500],[502,600]],[[600,527],[472,600]],[[600,435],[500,600]],[[600,406],[600,580]],[[600,410],[414,600]]];
// Pixel bounds of the unarmed mecha in the lower left cell, excluding empty space reserved for gear.
const homeMecha=[[103,676,450,524],[188,728,348,472],[183,695,368,505],[91,620,510,580],[133,800,315,400]];
function dressed(i,n,on=n>=2&&worn(specialty(i,n)),homeView=false){
 if(!n)return art(i,0);
 const title=n===4?'五龍王':crew[i][1]+'・'+formName(i,n);
 const label=title+(on?'，已穿戴'+special(i,n).title:'');
 if(n===2||n===3){
 const src='forms-'+crew[i][0]+'.webp';
 if(homeView&&n===3&&!on)return sprite(src,...homeMecha[i],1200,1200,label,'dressed','data-form="3" data-equipped="false"');
 const [w,h]=pairBounds[i][n-2];
 return sprite(src,(on?600:0)+(600-w)/2,(n-1)*600-h,w,h,1200,1200,label,'dressed'+(on?' mounted':''),'data-form="'+n+'" data-equipped="'+on+'"')
 }
 const king=n===4,w=king?91.4:100,h=king?100:90,extra=king&&(!homeView||on)?10:0;
 return '<svg class="dressed" data-form="'+n+'" data-equipped="'+on+'" viewBox="0 '+(-extra)+' '+w+' '+(h+extra)+'" preserveAspectRatio="xMidYMax meet" role="img" aria-label="'+label+'"><image width="'+w+'" height="'+h+'" href="'+asset(i,n)+'"/>'+(king&&on?crownLayer():'')+'</svg>'
}
const crownLayer=()=>'<g class="mounted" transform="translate(46 0) scale(.55)">'+crown()+'</g>';
let fitting;
function tryOn(on){
 const {i,n}=fitting,view=pop.querySelector('.kitCard .dressed');
 if(!view||n<2||view.dataset.equipped===String(on))return;
 if(n===4){
  if(on)view.insertAdjacentHTML('beforeend',crownLayer());
  else view.querySelector('.mounted')?.remove()
 }else{
  const [w]=pairBounds[i][n-2];
  view.querySelector('image').setAttribute('x',-((on?600:0)+(600-w)/2));
  view.classList.toggle('mounted',on)
 }
 view.dataset.equipped=on;
 view.setAttribute('aria-label',formName(i,n)+(on?'，試穿'+special(i,n).title:'，穿戴前'));
 pop.querySelectorAll('.trySwitch button').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.i)===Number(on)))
}
function fittingButton(a,k,label,selected,locked){
 return '<button class="action '+(selected?'selected':'')+'" data-act="'+a+'" data-i="'+k+'" aria-pressed="'+selected+'" '+(locked?'disabled':'')+'>'+label+(locked?icon('lock'):'')+'</button>'
}
function fittingAction(a,k){
 if(a==='fitHero'){
 if(!crew[k]||!maxForm(k))return;
 fitting={i:k,n:Math.min(fitting.n,maxForm(k))}
 }else if(a==='fitForm'){
 if(!Number.isInteger(k)||k<1||k>maxForm(fitting.i))return;
 fitting.n=k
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
 const on=worn(specialty(i,n));
 const control=n===1?'<strong>'+hero[1]+' · '+formName(i,n)+'</strong>':
 '<div class="trySwitch" role="group" aria-label="專屬裝備預覽">'+['穿戴前','穿戴後'].map((name,k)=>'<button data-act="tryOn" data-i="'+k+'" aria-pressed="'+(k===Number(on))+'">'+name+'</button>').join('')+'</div>';
 const preview='<div class="kitCard" style="background-image:url('+scene+')">'+control+dressed(i,n,on)+'</div>';
 return '<div class="fitHeads">'+heads+'</div><div class="fitForms">'+forms+'</div><div class="fitPreview">'+preview+'</div><div class="slots">'+slots+'</div>'+
 '<div class="gearInfo"><div><strong>'+title+'</strong><small>'+desc+'</small></div>'+action('kit',eq?'卸下':owned?'穿戴':'購買<br>'+icon('coin')+price,key,eq?'':'primary')+'</div>'+
 '<p class="kitHint">'+(n===1?'恐龍不需要專屬裝備。':n===4?'五位夥伴共用一頂五行王冠。':'專屬裝備只給這台'+formName(i,n)+'使用。')+'護甲和飾品可跨型態共用。</p>'+
 '<div class="item"><span>'+token(170,'復活果露')+'</span><div><b>復活果露</b><small>體力用完時自動回滿一次。</small></div>'+(S.revive?'<b>已帶 1 瓶</b>':action('potion','購買<br>'+icon('coin')+'45',1))+'</div>'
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
 home();shop(0,key,true)
}
const cabinArt=i=>'house'+i+'.webp';

