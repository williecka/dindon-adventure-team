'use strict';
// One floor plan per grade and child. A stored item occupies -1, an unowned item -2.
// Fixed row stride keeps all existing furniture in place after each extension.
const house=(()=>{
 const zones=['海洋房','星鑽房','森林房','琥珀房','暖陽房','星光廳'];
 const levels=[[4,2,0],[4,3,60],[5,4,120]];
 const goods=['水波小床','暖橘沙發','午茶小桌','故事書櫃','泡泡電視','薄荷冰箱','滾筒洗衣機','黃金唱機','金魚缸','星空望遠鏡','幸運小樹','琥珀壁爐','翼龍搖搖馬','閱讀書桌','暖光立燈','星星坐墊',...decor.flat()];
 const costs=[28,24,12,22,38,28,24,28,20,20,14,30,18,22,12,9];
 const films=['沃特數泡泡','法亞追雲朵'];
 const groups=['家具','家電','擺飾','影片','擴建'];
 const picture=id=>id<16?sprite('furnish49.webp',id%4*174,Math.floor(id/4)*174,174,174,696,696,goods[id],'prop'):badge(Math.floor((id-16)/5),(id-16)%5);
 let zone,shopping,category,selected,stock,confirming,scroll;
 function init(){
  if(S.house)return;
  const placed=goods.map(()=>-2);
  for(let z=0;z<6;z++){
   for(let k=0;k<5;k++){
    const id=16+z*5+k,p=S.gardens[z].indexOf(k);
    if(p>=0)placed[id]=z*100+Math.floor(p/4)*10+p%4;
    else if(S.ownedDecor[z].includes(k))placed[id]=-1
   }
  }
  // Welcome gifts, one for every room, away from migrated decorations.
  [8,9,10,11,12,15].forEach((id,z)=>placed[id]=z*100+13);
  S.house={level:0,placed,films:[false,false]}
 }
 const plan=()=>levels[S.house.level];
 const zoneOf=p=>Math.floor(p/100);
 function cells(){
  const [cols,rows]=plan();
  return Array.from({length:cols*rows},(_,n)=>zone*100+Math.floor(n/cols)*10+n%cols)
 }
 function open(shop=false,z=houseId()){
  zone=z;shopping=shop;category=0;selected=-1;stock=false;confirming=null;scroll=0;render()
 }
 function title(z){return z===5?'大家的星光廳':crew[z][1]+'的'+zones[z]}
 function zonesBar(){
  return '<div class="roomZones">'+zones.map((name,z)=>'<button data-act="rmZone" data-i="'+z+'" aria-pressed="'+(zone===z)+'" aria-label="'+title(z)+'">'+(z<5?art(z,1):medallion(5))+'<span>'+(z===5?'客廳':crew[z][1])+'</span></button>').join('')+'</div>'
 }
 function scene(){
  const [cols,rows]=plan(),pic=S.drawings[zone],items=S.house.placed;
  const frame=pic?'<img src="'+pic+'" alt="我的畫作">':'＋ 掛畫';
  return '<div class="roomName">'+title(zone)+' <small>'+cols+' × '+rows+' 格</small></div><div class="roomScene" style="--cols:'+cols+';--wall:url(room49-'+zone+'.webp)">'+
   '<div class="roomWall"><button class="artWall" data-act="rmDraw" aria-label="畫畫並掛在這裡">'+frame+'</button></div>'+
   '<div class="roomFloor '+(selected>=0?'placing':'')+'">'+cells().map((pos,index)=>{
    const id=items.indexOf(pos),here=selected===id&&id>=0;
    return '<button class="floorSpace '+(here?'picked':'')+'" data-act="rmCell" data-i="'+pos+'" aria-label="第 '+(index+1)+' 格，'+(id<0?'空位':goods[id])+'">'+(id<0?'<i>＋</i>':picture(id))+'</button>'
   }).join('')+'</div></div>'
 }
 function controls(note){
  const p=S.house.placed[selected],local=p>=0&&zoneOf(p)===zone;
  if(selected>=0)return '<div class="roomMove"><b>'+goods[selected]+'</b>　點空位擺放，點家具可對調<div class="row">'+(selected===4&&local?action('rmCinema','看影片','','primary'):'')+(p>=0?action('rmStore','收起',selected):'')+action('rmCancel','取消')+'</div></div>';
  return '<div class="roomNote" role="status">'+(note||'點家具移動或收起，點空位選家具。')+'</div>'
 }
 function card(id,closet){
  const p=S.house.placed[id],z=zoneOf(p),price=id<16?costs[id]:prices[(id-16)%5];
  const text=p===-2?'購買 '+icon('coin')+price:p===-1?'擺放':z===zone?'收起':'搬過來';
  return '<div class="furnCard">'+picture(id)+'<b>'+goods[id]+'</b>'+(closet?'<small>'+(p<0?'收納中':zones[z])+'</small>':'')+action('rmThing',text,id,p===-2?'primary':'')+'</div>'
 }
 function shelf(){
  const {placed,level}=S.house;
  if(!shopping){
   const at=placed.map((p,i)=>p!==-2&&zoneOf(p)!==zone?i:-1).filter(i=>i>=0);
   return '<h3>共用收納箱</h3>'+(at.length?'<div class="roomCards">'+at.map(i=>card(i,true)).join('')+'</div>':'<p>收納箱裡沒有家具，去商店挑一件吧！</p>')
  }
  const tabs='<div class="roomKinds">'+groups.map((t,k)=>action('rmKind',t,k,k===category?'selected':'')).join('')+'</div>';
  if(category===4){
   const next=levels[level+1];
   return tabs+'<div class="addition"><b>全屋一起擴建</b><p>五間房和客廳各有 '+plan()[0]*plan()[1]+' 格，家具會留在原位。</p>'+(next?action('rmExtend','每間擴到 '+next[0]*next[1]+' 格　'+icon('coin')+next[2],level+1,'primary'):'已經是最大的小屋囉！')+'</div>'
  }
  if(category===3)return tabs+movies();
  const ids=category===0?[0,1,2,3,13,15,12]:category===1?[4,5,6,7,11,14]:[8,9,10,...prices.map((_,k)=>16+zone*5+k)];
  return tabs+'<div class="roomCards">'+ids.map(i=>card(i,false)).join('')+'</div>'
 }
 function movies(){
  return '<p>購買後可隨時重播，也能從屋內的電視播放。</p><div class="movieShelf">'+films.map((name,i)=>'<div>'+art(i*4,1)+'<b>'+name+'</b>'+action('rmMovie',S.house.films[i]?'播放':'購買 '+icon('coin')+16,i,'primary')+'</div>').join('')+'</div>'
 }
 function render(note='',restore=0){
  const heading=shopping?'小島商店':'恐龍之家';
  const tabs=shopping?'<div class="tabs store">'+['裝備','升級進化','小屋裝飾'].map((t,k)=>action('shopTab',t,k,k===2?'selected':'')).join('')+'</div>':'';
  const menu=shopping?action('rmToggle','進屋布置','','primary'):action('rmStock',stock?'關閉收納箱':'收納箱')+action('rmToggle','買家具','','primary');
  panel(heading+'　'+icon('coin')+S.coins,'<div class="houseUI">'+tabs+zonesBar()+scene()+controls(note)+
    ((shopping||stock)&&selected<0?shelf():'')+'<div class="bottomActions">'+action('close','回屋外')+menu+'</div></div>');
  pop.scrollTop=restore
 }
 function commit(fn,note,restore=0){
  const before=S.house,cash=S.coins;
  S.house=structuredClone(before);
  try{fn();persistPlayer(data)}catch{S.house=before;S.coins=cash;notice('無法儲存，這次沒有變動。');return}
  selected=-1;confirming=null;bar();render(note,restore);sound()
 }
 function confirmBuy(kind,id,cost,label,pic){
  if(cost>S.coins)return notice('還差 '+(cost-S.coins)+' 枚金幣。');
  scroll=pop.scrollTop;confirming={kind,id,cost};
  const room=kind==='thing'?(cells().some(pos=>!S.house.placed.includes(pos))?'買好會放在'+title(zone)+'，可以再移動。':'房間已滿，買好會放進收納箱。'):'';
  panel('確認購買','<div class="roomConfirm">'+pic+'<h3>'+label+'</h3><p>'+room+'</p><p>花 '+cost+' 枚金幣，還剩 '+(S.coins-cost)+' 枚。</p><div class="row">'+action('rmNo','取消')+action('rmYes','確定購買','','primary')+'</div></div>')
 }
 function purchase(){
  if(!confirming)return;
  const {kind,id,cost}=confirming;
  confirming=null;
  if(S.coins<cost)return render('金幣不夠。');
  if(kind==='extend'&&id===S.house.level+1)return commit(()=>{S.coins-=cost;S.house.level=id},'擴建完成！每間都有 '+levels[id][0]*levels[id][1]+' 格。',scroll);
  if(kind==='film'&&!S.house.films[id])return commit(()=>{S.coins-=cost;S.house.films[id]=true},'已收藏，點播放看影片。',scroll);
  if(kind==='thing'&&S.house.placed[id]===-2){
   const empty=cells().find(pos=>!S.house.placed.includes(pos));
   return commit(()=>{S.coins-=cost;S.house.placed[id]=empty??-1},goods[id]+(empty==null?'已放進收納箱。':'已放進房間。'),scroll)
  }
  render()
 }
 function pick(id){
  const p=S.house.placed[id];
  if(p===-2)return confirmBuy('thing',id,id<16?costs[id]:prices[(id-16)%5],goods[id],picture(id));
  if(p>=0&&zoneOf(p)===zone)return putAway(id);
  if(!cells().some(pos=>!S.house.placed.includes(pos)))return notice('房間滿了，先收起一件家具或擴建吧！');
  scroll=pop.scrollTop;selected=id;render()
 }
 function putAway(id){
  const pos=selected<0?pop.scrollTop:scroll;
  commit(()=>{S.house.placed[id]=-1},goods[id]+'已收好。',pos)
 }
 function move(pos){
  const items=S.house.placed,other=items.indexOf(pos);
  if(selected<0){
   if(other<0){stock=true;scroll=pop.scrollTop;render('選好家具後，再點想放的位置。');pop.querySelector('.roomCards,.roomKinds,.addition,.movieShelf')?.scrollIntoView({block:'nearest'});return}
   selected=other;scroll=pop.scrollTop;return render()
  }
  if(selected===other){selected=-1;return render('',scroll)}
  const old=items[selected];
  if(other>=0&&zoneOf(old)!==zone)return notice('請點空位，才不會把原來的家具搬走。');
  commit(()=>{if(other>=0)S.house.placed[other]=old;S.house.placed[selected]=pos},'已擺好，自動儲存了！',scroll)
 }
 function act(a,i){
  if(a==='rmEnter')return open();
  if(a==='rmToggle'){shopping=!shopping;selected=-1;stock=false;return render()}
  if(a==='rmZone'){zone=i;scroll=0;return render()}
  if(a==='rmKind'){category=i;return render()}
  if(a==='rmStock'){stock=!stock;selected=-1;render();if(stock)pop.querySelector('.roomCards')?.scrollIntoView({block:'nearest'});return}
  if(a==='rmDraw')return studio(zone);
  if(a==='rmCell')return move(i);
  if(a==='rmCancel'){selected=-1;return render('',scroll)}
  if(a==='rmStore')return putAway(i);
  if(a==='rmThing')return pick(i);
  if(a==='rmExtend')return confirmBuy('extend',i,levels[i][2],'擴建全部房間',art(2,1));
  if(a==='rmNo'){confirming=null;return render('',scroll)}
  if(a==='rmYes')return purchase();
  if(a==='rmCinema'){selected=-1;shopping=true;category=3;render();pop.querySelector('.movieShelf').scrollIntoView({block:'nearest'});return}
  if(a==='rmMovie'){
   if(!S.house.films[i])return confirmBuy('film',i,16,films[i],art(i*4,1));
   scroll=pop.scrollTop;panel(films[i],'<video class="roomVideo" muted playsinline controls loop autoplay src="show49-'+i+'.webm"></video>'+action('rmNo','回到影片','','primary'))
  }
 }
 document.querySelector('#pop').addEventListener('close',()=>document.querySelector('.roomVideo')?.pause());
 return {init,open,act}
})();
