'use strict';
const house=(()=>{
 const goods=['水波小床','暖橘沙發','午茶小桌','故事書櫃','泡泡電視','薄荷冰箱','滾筒洗衣機','黃金唱機','金魚缸','星空望遠鏡','幸運小樹','琥珀壁爐','翼龍搖搖馬','閱讀書桌','暖光立燈','星星坐墊',...decor.flat()];
 const costs=[28,24,12,22,38,28,24,28,20,20,14,30,18,22,12,9];
 const fees=[0,60,120,180,240,300,360];
 const films=['沃特數泡泡','法亞追雲朵'],groups=['家具','家電','擺飾'];
 const size=(room=S.house)=>8+room.level*2;
 const span=(i,flip=false)=>{
  const dims=({0:[2,3],1:[3,1],3:[2,1],4:[2,1],11:[2,1],12:[2,1],13:[2,2],18:[2,2],23:[2,1],28:[2,2],38:[2,2],43:[2,2]})[i]||[1,1];
  return flip?dims.reverse():dims
 };
 const picture=i=>{
  if(i>=100&&i<109)return '<svg class="prop" viewBox="0 0 100 100" role="img" aria-label="'+post83.gifts[i-100]+'"><image width="100" height="100" href="'+art83[i-91]+'"/></svg>';
  if(i===99)return '<svg class="prop" viewBox="0 0 100 100" role="img" aria-label="星月夜燈"><image width="100" height="100" href="'+moon82+'"/></svg>';
  if(i>=16)return badge(Math.floor((i-16)/5),(i-16)%5);
  const row=i>>2,cut=[0,322,630,933,1254],y=cut[row],x=[0,317,632,939,1254][i%4];
  return sprite('props50.webp',x,y,[317,632,939,1254][i%4]-x,cut[row+1]-y,1254,1254,goods[i],'prop')
 };
 let shop,category,stock,confirming,scroll,draft,zoom,focus;
 const zoneName=z=>z===5?'五龍王':crew[z][1];
 const pack=(x,y)=>y*32+x;
 function item(id,p,turn){
  const [w,h]=spanOf(id,turn);
  return {id,x:p%32,y:Math.floor(p/32),turn,w,h}
 }
 function placed(except=-1,room=S.house){
  return room.placed.flatMap((p,i)=>p<0||i===except?[]:[item(i,p,room.turn[i])])
 }
 function fits(o,list=placed(o.id),limit=size()){
  return o.x>=0&&o.y>=0&&o.x+o.w<=limit&&o.y+o.h<=limit&&!list.some(a=>o.x<a.x+a.w&&o.x+o.w>a.x&&o.y<a.y+a.h&&o.y+o.h>a.y)
 }
 function find(id,turn,px=0,py=0,room=S.house){
  const list=placed(id,room),n=size(room);
  if(id<0&&fits(item(id,pack(px,py),turn),list,n))return {x:px,y:py};
  let best,dist=Infinity;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const o=item(id,pack(x,y),turn),d=(px-x)**2+(py-y)**2;
   if(d<dist&&fits(o,list,n)){best=o;dist=d;if(!d)return best}
  }
  return best
 }
 function init(state=S){
  const old=state.house;
  if(old?.layout===2){old.copies??=[];return}
  // Keep each child's existing ownership, including stored decorations and previously paid upgrades.
  const prev=old?.placed.slice()||goods.map(()=>-2);
  if(!old){
   for(let z=0;z<6;z++)for(let k=0;k<5;k++){
    const i=16+z*5+k,p=state.gardens[z].indexOf(k);
    if(p>=0)prev[i]=z*100+p;
    else if(state.ownedDecor[z].includes(k))prev[i]=-1
   }
   for(const i of [8,9,10,11,12,15])prev[i]=-1
  }
  state.house={layout:2,copies:[],level:old?.level||0,films:old?.films||[false,false],placed:prev.map(p=>p===-2?-2:-1),turn:goods.map(()=>false),frame:state.drawings.some(Boolean)?state.drawings.findIndex(Boolean):-2};
  const n=size(state.house),spots={0:[n-2,1],1:[0,1],3:[2,0],4:[0,n-3],8:[1,2],9:[0,n-2],10:[0,0],11:[3,0],12:[n-2,3],15:[n-3,n-2]};
  const ids=goods.map((_,i)=>i).filter(i=>prev[i]>=0).sort((a,b)=>span(b).reduce((x,y)=>x*y)-span(a).reduce((x,y)=>x*y));
  for(const id of ids){
   const p=prev[id],zone=Math.floor(p/100);
   const [x,y]=spots[id]||[zone%3*3+p%10,Math.floor(zone/3)*5+Math.floor(p%100/10)];
   const o=find(id,id===12,x,y,state.house)||find(id,id!==12,x,y,state.house);
   if(o){state.house.placed[id]=pack(o.x,o.y);state.house.turn[id]=o.turn}
  }
 }
 function open(store=false){
  shop=store;stock=false;category=-1;confirming=draft=null;scroll=0;zoom=1;focus=-1;
  
  render()
 }
 const describe=o=>({...o,pic:picture(base(o.id)),kind:base(o.id),name:labelOf(o.id)});
 function scene(){
  const n=size(),list=placed(draft?.id);
  const filled=placed().reduce((s,o)=>s+o.w*o.h,0);
  return `<div class="roomInfo"><b>${n} × ${n} 格</b><span>空位 ${n*n-filled} 格</span>${action('rmGallery','掛畫')}<div class="zoom85"><button class="action" data-act="rmZoom" data-i="-1" aria-label="縮小">−</button><output aria-label="縮放比例"></output><button class="action" data-act="rmZoom" data-i="1" aria-label="放大">＋</button>${action('rmZoom','全屋',0)}</div></div>`+
   loft.scene({n,list:list.map(describe),draft:draft&&{...describe(draft),ok:fits(draft)},frame:S.house.frame===-2?null:S.drawings[S.house.frame],hero:S.hero,zoom:zoom>1})
 }
 function roomTools(){
  if(shop||draft)return '';
  const next=S.house.level+1,n=size()+2;
  const extend=fees[next]?action('rmExtend','擴建 '+n+' × '+n+'　'+icon('coin')+fees[next],next,'primary'):'<b>已擴建到最大</b>';
  const clear=action('rmClear','全部清空','','putAll');
  return '<div class="roomTools">'+extend+clear+'</div>'
 }
 function askClear(){
  const count=placed().length,framed=S.house.frame!==-2;
  if(!count&&!framed)return notice('已經全部收好了！');
  scroll=pop.scrollTop;confirming={kind:'clear'};
  const list=[count?count+' 件物品':'',framed?'牆上的畫':''].filter(Boolean).join('和');
  panel('要全部收起來嗎？','<div class="roomConfirm">'+art(S.hero,1)+'<p>要把'+list+'都收起來嗎？</p><p>物品和畫作都會保留，之後可以重新布置。</p><div class="row">'+action('rmNo','取消')+action('rmClearYes','確定收起','','primary')+'</div></div>')
 }
 function controls(note){
  if(!draft)return '<div class="roomNote" role="status">'+(note||'雙指或滾輪縮放，拖曳空地看四周。點家具可使用，按住可移動。')+'</div>';
  const {id,w,h}=draft,ok=fits(draft);
  return `<div class="roomMove">
    <b>${labelOf(id)}　${w} × ${h}</b>
    <div role="status" class="${ok?'valid50':'bad50'}">${ok?'拖曳到綠格後放開，或點地板選位置。':'這裡有東西，請選別的位置。'}</div>
    <div class="nudges">${['↖','↗','↙','↘'].map((a,k)=>action('rmNudge',a,k).replace('<button','<button aria-label="往'+['左上','右上','左下','右下'][k]+'一格"')).join('')}${action('rmTurn','轉向')}</div>
    ${S.house.placed[id]>=0&&loft.interactions[base(id)]?action('rmUse','讓'+crew[S.hero][1]+loft.interactions[base(id)][0],id,'use56'):''}
    <div class="placeRow">${action('rmCancel','取消')}${S.house.placed[id]>=0?action('rmStore','收起',id):''}${base(id)===4&&S.house.placed[id]>=0&&S.house.films?.some(Boolean)?action('rmCinema','播放'):''}${action('rmPlace','放這裡','','primary').replace('<button',ok?'<button':'<button disabled')}</div></div>`
 }
 const base=id=>id<goods.length?id:S.house.copies[id-goods.length];
 const labelOf=id=>base(id)===99?'星月夜燈':base(id)>=100?post83.gifts[base(id)-100]:goods[base(id)];
 const spanOf=(i,turn)=>span(base(i),turn);
 const priceOf=i=>i<16?costs[i]:prices[(i-16)%5];
 function card(id){
  const p=S.house.placed[id];
  return '<div class="furnCard">'+picture(base(id))+'<b>'+labelOf(id)+'</b><small>'+spanOf(id,S.house.turn[id]).join(' × ')+' 格</small>'+action('rmThing',p<0?'擺放':'移動',id,p<0?'primary':'')+(p>=0?action('rmStore','收起',id):'')+'</div>'
 }
 function shelf(){
  const ids=S.house.placed.map((p,i)=>p!==-2?i:-1).filter(i=>i>=0).sort((a,b)=>S.house.placed[a]-S.house.placed[b]);
  return '<h3>我的家具</h3>'+(ids.length?'<div class="roomCards">'+ids.map(card).join('')+'</div>':'<p>還沒有家具，去商店看看吧！</p>')
 }
 function owned(kind){
  return S.house.placed.flatMap((p,i)=>p!==-2&&base(i)===kind?[i]:[]).sort((a,b)=>S.house.placed[a]-S.house.placed[b])
 }
 function product(kind){
  const ids=owned(kind),price=priceOf(kind),count=ids.length;
  const buy=count?(S.house.copies.length<400?action('rmAgain','再買 '+icon('coin')+price,kind):''):action('rmThing','買 '+icon('coin')+price,kind,'primary');
  return '<div class="furnCard">'+picture(kind)+'<b>'+goods[kind]+'</b><small>'+span(kind).join(' × ')+' 格'+(count?' · '+count+' 件':'')+'</small>'+buy+(count?action('rmSell','賣回 '+icon('coin')+price,kind):'')+'</div>'
 }
 function catalog(tabs,note,restore){
  const kinds=['全部',...groups].map((name,k)=>action('rmKind',name,k-1,k-1===category?'selected':'')).join('');
  const types=[[0,1,2,3,13,15,12],[4,5,6,7,11,14],[8,9,10,...goods.slice(16).map((_,k)=>k+16)]];
  const ids=(category<0?types.flat():types[category]).filter(k=>focus<0||k>=16&&Math.floor((k-16)/5)===focus);
  const filter=category===2||category<0?'<div class="decorTabs">'+['全部',...decor.map((_,i)=>zoneName(i))].map((t,i)=>action('rmFilter',t,i-1,i-1===focus?'selected':'')).join('')+'</div>':'';
  const sections=['未購買','已購買'].map((title,k)=>{
   const list=ids.filter(i=>Number(owned(i).length>0)===k);
   return '<h3>'+title+' · '+list.length+'</h3>'+(list.length?'<div class="roomCards">'+list.map(product).join('')+'</div>':'<p>'+(k?'還沒有買過這類物品。':'這一類都收集到了！')+'</p>')
  }).join('');
  panel('商店　'+icon('coin')+S.coins,'<div class="houseUI catalog82">'+tabs+'<div class="roomKinds">'+kinds+'</div>'+filter+sections+'<div class="bottomActions">'+action('close','完成')+action('rmToggle','回恐龍小屋','','primary')+'</div></div>');
  pop.scrollTop=restore;
  if(note)notice(note)
 }
 function offerSale(kind){
  const id=owned(kind)[0];
  if(!shop||!goods[kind]||id==null)return;
  const cost=priceOf(kind);
  scroll=pop.scrollTop;confirming={kind:'sale',id,cost,item:kind};
  panel('確認賣回','<div class="roomConfirm">'+picture(kind)+'<h3>'+goods[kind]+'</h3><p>'+(S.house.placed[id]>=0?'這一件正在屋內，賣回後會從原位移除。':'賣回庫存中的一件。')+'</p><p>拿回 '+cost+' 枚金幣，會有 '+(S.coins+cost)+' 枚。</p><div class="row">'+action('rmNo','取消')+action('rmYes','確定賣回','','primary')+'</div></div>')
 }
 function sell({item:kind,id,cost}){
  if(!shop||!goods[kind]||priceOf(kind)!==cost||owned(kind)[0]!==id)return render();
  if(S.coins+cost>99999999)return notice('金幣已達上限，請先使用一些金幣。');
  return commit(()=>{
   const r=S.house;
   // Preserve the permanent base slot and keep the matching position, rotation and copy arrays aligned.
   let remove=id;
   if(id===kind){
    const copy=r.copies.indexOf(kind);
    if(copy<0){
     r.placed[id]=-2;r.turn[id]=false;
     if(data.fullUnlock)(r.sold82??=[])[id]=true
    }else{
     remove=goods.length+copy;r.placed[id]=r.placed[remove];r.turn[id]=r.turn[remove]
    }
   }
   if(remove>=goods.length){
    r.copies.splice(remove-goods.length,1);r.placed.splice(remove,1);r.turn.splice(remove,1)
   }
   S.coins+=cost
  },'已賣回'+goods[kind]+'，拿回 '+cost+' 枚金幣。',scroll)
 }

 function render(note='',restore=0,keep=false,requested){
  const view=pop.querySelector('.isoViewport'),sx=view?.scrollLeft,sy=view?.scrollTop;
  const tabs=shop&&!draft?'<div class="tabs store">'+['裝備','升級進化','小屋裝飾'].map((t,k)=>action('shopTab',t,k,k===2?'selected':'')).join('')+'</div>':'';
  if(shop)return catalog(tabs,note,restore);
  const menu=action('rmStock',stock?'關閉家具':'我的家具')+action('rmToggle','買家具','','primary');
  panel('恐龍小屋'+'　'+icon('coin')+S.coins,'<div class="houseUI">'+tabs+scene()+controls(note)+roomTools()+
    (stock&&!draft?shelf():'')+(draft?'':'<div class="bottomActions">'+action('close','回屋外')+menu+'</div>')+'</div>');
  camera(pop.querySelector('.isoViewport'));
  if(zoom>1){
   const el=pop.querySelector('.isoViewport');
   el.scrollLeft=view&&sx!=null?sx:(el.scrollWidth-el.clientWidth)/2;
   el.scrollTop=view&&sy!=null?sy:(el.scrollHeight-el.clientHeight)*.67
  }
  if(!draft)loft.roam(pop.querySelector(".isoViewport"),size(),placed().map(o=>({...o,kind:base(o.id)})),S.hero,data.motion,requested);
  pop.scrollTop=restore
 }
 function commit(fn,note,restore=0,keep=false){
  const before=S.house,cash=S.coins;
  S.house=structuredClone(before);
  try{fn();persistPlayer(data)}catch{S.house=before;S.coins=cash;notice('無法儲存，這次沒有變動。');return}
  if(S.coins<cash)insight73.record(4,0,cash-S.coins,3,0);
  if(S.house.placed.some((p,i)=>p>=0&&before.placed[i]!==p))adventure73.grant(3);
  draft=confirming=null;bar();render(note,restore,keep);sound()
 }
 function confirmBuy(kind,id,cost,label,pic){
  if(cost>S.coins)return notice('還差 '+(cost-S.coins)+' 枚金幣。');
  scroll=pop.scrollTop;confirming={kind,id,cost};
  const room=kind==='thing'||kind==='copy'?'大小 '+span(id).join(' × ')+' 格。買好後到「恐龍小屋」的「我的家具」擺放。':'';
  panel('確認購買','<div class="roomConfirm">'+pic+'<h3>'+label+'</h3><p>'+room+'</p><p>花 '+cost+' 枚金幣，還剩 '+(S.coins-cost)+' 枚。</p><div class="row">'+action('rmNo','取消')+action('rmYes','確定購買','','primary')+'</div></div>')
 }
 function purchase(){
  if(!confirming)return;
  const pending=confirming,{kind,id,cost}=confirming;
  confirming=null;
  if(kind==='sale')return sell(pending);
  if(S.coins<cost)return render('金幣不夠。');
  if(kind==='extend'&&id===S.house.level+1)return commit(()=>{S.coins-=cost;S.house.level=id},'擴建完成！現在有 '+(8+id*2)**2+' 格。',scroll);
  if(kind==='copy'&&owned(id).length&&S.house.placed.length<goods.length+400)return commit(()=>{S.coins-=cost;S.house.copies.push(id);S.house.placed.push(-1);S.house.turn.push(false)},goods[id]+'已加入我的家具。',scroll);
  if(kind==='thing'&&S.house.placed[id]===-2)return commit(()=>{S.coins-=cost;S.house.placed[id]=-1;if(S.house.sold82)S.house.sold82[id]=false},goods[id]+'已加入我的家具。',scroll);
  render()
 }
 function pick(id){
  const p=S.house.placed[id],turn=S.house.turn[id];
  if(p===-2)return confirmBuy('thing',id,priceOf(id),goods[id],picture(id));
  scroll=pop.scrollTop;
  const center=Math.floor(size()/2)-1;
  draft=p>=0?item(id,p,turn):find(id,turn,center,center)||find(id,!turn,center,center);
  if(!draft)return notice('連在一起的空格不夠，請先收起家具或擴建。');
  render('',0,true);
  centerView()
 }
 // Use the same SVG coordinate system as furniture hits, without re-rendering
 // the walking dinosaur or losing furniture edits when the camera changes.
 const maxZoom=4;
 function setZoom(view,value){
  zoom=Math.min(maxZoom,Math.max(1,value));
  view.classList.toggle('zoomed',zoom>1);
  view.style.setProperty('--room-width',zoom*100+'%');
  const bar=view.previousElementSibling;
  bar.querySelector('output').textContent=Math.round(zoom*100)+'%';
  bar.querySelector('[data-i="-1"]').disabled=zoom===1;
  bar.querySelector('[data-i="1"]').disabled=zoom===maxZoom
 }
 function zoomAt(view,value,x=view.clientWidth/2,y=view.clientHeight/2,dx=0,dy=0){
  const px=(view.scrollLeft+x-dx)/zoom,py=(view.scrollTop+y-dy)/zoom;
  setZoom(view,value);
  view.scrollLeft=px*zoom-x;view.scrollTop=py*zoom-y
 }
 function camera(view){
  setZoom(view,zoom);
  const points=new Map();
  let origin=null,pair=null,moved=false,block=false;
  const local=e=>{
   const box=view.getBoundingClientRect();
   return {x:e.clientX-box.left-view.clientLeft,y:e.clientY-box.top-view.clientTop}
  };
  const two=()=>{
   const [a,b]=points.values();
   return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,length:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
  };
  view.addEventListener('wheel',e=>{
   if(!e.deltaY)return;
   e.preventDefault();
   if(drag||points.size)return;
   const {x,y}=local(e),delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?view.clientHeight:1);
   zoomAt(view,zoom*Math.exp(-Math.max(-400,Math.min(400,delta))*.0018),x,y)
  },{passive:false});
  view.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   const p=local(e);
   points.set(e.pointerId,p);
   if(points.size===1){
    block=moved=false;pair=null;
    origin={...p,sx:view.scrollLeft,sy:view.scrollTop};
    if(!e.target.closest('[data-drag]'))e.target.setPointerCapture(e.pointerId)
   }else{
    // A second finger always cancels a pending lift, even on a green cell.
    finish(null,true);block=true;origin=null;
    pair=two();view.setPointerCapture(e.pointerId);
    e.stopPropagation()
   }
  });
  view.addEventListener('pointermove',e=>{
   if(!points.has(e.pointerId))return;
   const p=local(e);points.set(e.pointerId,p);
   if(points.size>=2){
    const now=two();
    zoomAt(view,zoom*now.length/pair.length,now.x,now.y,now.x-pair.x,now.y-pair.y);
    pair=now;return
   }
   if(!origin||drag)return;
   const dx=p.x-origin.x,dy=p.y-origin.y;
   if(!moved&&Math.hypot(dx,dy)<6)return;
   moved=block=true;
   if(zoom>1){view.scrollLeft=origin.sx-dx;view.scrollTop=origin.sy-dy}
   else if(e.pointerType==='touch')pop.scrollTop-=e.clientY-(origin.lastY??(e.clientY-dy));
   origin.lastY=e.clientY
  });
  const release=e=>{
   if(!points.delete(e.pointerId))return;
   if(points.size>=2)pair=two();
   if(!points.size){origin=pair=null}
  };
  for(const name of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(name,release);
  view.addEventListener('click',e=>{
   if(block&&e.detail){e.stopPropagation();e.preventDefault()}
  },true);
  view.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
 }

 function centerView(){
  const view=pop.querySelector('.zoomed');
  if(view){
   view.scrollLeft=view.scrollWidth*(.5+.46*(draft.x-draft.y+(draft.w-draft.h)/2)/size())-view.clientWidth/2;
   view.scrollTop=view.scrollHeight*(265+242*(draft.x+draft.y+(draft.w+draft.h)/2)/size())/819-view.clientHeight/2
  }
 }
 function move(x,y){
  const clamp=(v,d)=>Math.max(0,Math.min(size()-d,v));
  draft.x=clamp(x,draft.w);draft.y=clamp(y,draft.h);
  render('',pop.scrollTop,true);
  const el=pop.querySelector('.zoomed');
  if(el){
   const bounds=el.getBoundingClientRect(),spot=el.querySelector('.editing .footprint polygon:last-of-type').getBoundingClientRect();
   if(spot.left<bounds.left||spot.right>bounds.right||spot.top<bounds.top||spot.bottom>bounds.bottom)centerView()
  }
 }
 function gallery(){
  panel('共用小屋的掛畫','<p>選一幅畫掛到牆上，或挑一位夥伴一起畫。</p><div class="roomCards">'+decor.map((_,i)=>`<div class="furnCard">${S.drawings[i]?'<img src="'+S.drawings[i]+'" alt="畫作">':formPreview(i===5?S.hero:i,i===5?4:1)}<b>${zoneName(i)}</b>${S.drawings[i]?action('rmFrame',S.house.frame===i?'取下':'掛上',i,S.house.frame===i?'selected':'primary'):''}${action('rmDraw','畫畫',i)}</div>`).join('')+'</div>'+action('rmBack','回小屋'))
 }
 function act(a,i){
  if(a==='rmEnter'){insight73.record(7);return open()}
  if(a==='rmToggle'){shop=!shop;category=focus=-1;draft=null;stock=false;return render()}
  if(a==='rmFilter'){focus=i;return render()}
  if(a==='rmKind'){category=i;focus=-1;return render()}
  if(a==='rmStock'){stock=!stock;render();if(stock)pop.querySelector('.roomCards')?.scrollIntoView({block:'nearest'});return}
  if(a==='rmZoom'){const view=pop.querySelector('.isoViewport');if(view&&!drag)zoomAt(view,i?zoom+i*.25:1);return}
  if(a==='rmGallery')return draft?notice('請先放好家具或取消。'):gallery();
  if(a==='rmFrame'&&S.drawings[i]){
   const remove=S.house.frame===i;
   return commit(()=>{S.house.frame=remove?-2:i},remove?'已取下，作品留在掛畫裡。':'掛好了！')
  }
  if(a==='rmClear'&&!draft&&!shop)return askClear();
  if(a==='rmClearYes'&&confirming?.kind==='clear')return commit(()=>{
   S.house.placed=S.house.placed.map(p=>p>=0?-1:p);
   S.house.frame=-2
  },'收好了！從「我的家具」或「掛畫」重新布置。');
  if(a==='rmDraw')return studio(i);
  if(a==='rmBack')return render();
  if(a==='rmCell'){
   const x=i%32,y=Math.floor(i/32);
   if(draft)return move(x-Math.floor((draft.w-1)/2),y-Math.floor((draft.h-1)/2));
   if(!shop&&!stock)return act('rmStock');
   return pop.querySelector('.roomKinds,.roomCards')?.scrollIntoView({block:'nearest'})
  }
  if(a==='rmUse'&&draft?.id===i&&S.house.placed[i]>=0){
   draft=null;stock=false;shop=false;return render('夥伴要來用家具囉！',0,true,i)
  }
  if(a==='rmCancel'){draft=null;return render('',scroll)}
  if(a==='rmStore')return commit(()=>{S.house.placed[i]=-1},labelOf(i)+'已收好。',draft?scroll:pop.scrollTop);
  if(a==='rmSell')return offerSale(i);
  if(a==='rmAgain'&&i>=0&&i<goods.length&&owned(i).length)return confirmBuy('copy',i,priceOf(i),'再買一件'+goods[i],picture(i));
  if(a==='rmThing'||a==='rmPick')return pick(i);
  if(a==='rmTurn'&&draft){
   draft.turn=!draft.turn;[draft.w,draft.h]=[draft.h,draft.w];return move(draft.x,draft.y)
  }
  if(a==='rmNudge'&&draft)return move(draft.x+[-1,0,0,1][i],draft.y+[0,-1,1,0][i]);
  if(a==='rmPlace'&&draft&&fits(draft))return commit(()=>{
   const {id,x,y,turn}=draft;S.house.placed[id]=pack(x,y);S.house.turn[id]=turn
  },'擺好了，已自動儲存。',scroll);
  if(a==='rmExtend'&&i===S.house.level+1&&fees[i])return confirmBuy('extend',i,fees[i],'擴建到 '+(8+i*2)+' × '+(8+i*2)+' 格',art(2,1));
  if(a==='rmNo'){confirming=null;return render('',scroll)}
  if(a==='rmYes')return purchase();
  if(a==='rmCinema'&&!shop){
   draft=null;
   return panel('我的影片',films.map((name,i)=>S.house.films?.[i]?action('rmMovie',name,i):'').join('')+action('rmBack','回小屋'))
  }
  if(a==='rmMovie'&&!shop&&S.house.films?.[i])panel(films[i],'<video class="roomVideo" muted playsinline controls loop autoplay src="show49-'+i+'.webm"></video>'+action('rmBack','回小屋','','primary'))
 }
 const dialog=document.querySelector('#pop');
 dialog.addEventListener('close',()=>document.querySelector('.roomVideo')?.pause());
 // Capture the touched furniture, preserving the grab offset even on tall items.
 let drag=null;
 const floorPoint=(svg,e)=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 function preview(e){
  const d=drag;
  if(!d||e.pointerId!==d.pointer||!d.svg.isConnected)return;
  if(!d.active){
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<5)return;
   d.active=true;d.note.style.minHeight=d.note.offsetHeight+'px';
   d.svg.classList.add('moving');
   d.clone=d.prop.cloneNode(true);
   d.clone.classList.add('lifted');
   d.prop.style.opacity=0;
   d.layer=document.createElementNS(d.svg.namespaceURI,'g');
   d.layer.setAttribute('pointer-events','none');
   d.svg.append(d.layer,d.clone);
   d.svg.querySelector('.footprint')?.setAttribute('visibility','hidden')
  }
  const p=floorPoint(d.svg,e),dx=p.x-d.from.x,dy=p.y-d.from.y;
  const {x,y}=d.origin,n=size();
  const tx=Math.round((dx/460+dy/242)*n/2),ty=Math.round((dy/242-dx/460)*n/2);
  const o={...d.origin,x:x+tx,y:y+ty},box=d.svg.parentNode.getBoundingClientRect();
  const ok=fits(o,d.others,n)&&e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom;
  d.clone.setAttribute('transform','translate('+dx+' '+(dy-42)+')');
  if(d.dest?.x===o.x&&d.dest.y===o.y&&ok===d.ok)return;
  d.dest=o;d.ok=ok;
  d.layer.innerHTML=loft.tiles(o,n,ok);
  d.note.className=(d.noteClass==='roomNote'?'roomNote ':'')+(ok?'valid50':'bad50');
  d.note.textContent=ok?'綠格可以放，放開就擺好！':'紅格不能放，請換個位置。'
 }
 function finish(e,cancel=false){
  const d=drag;
  if(!d||(e&&e.pointerId!==d.pointer))return;
  if(!cancel)preview(e);
  drag=null;
  if(!d.active||!d.svg.isConnected)return;
  d.clone.remove();
  d.prop.style.opacity='';
  if(!cancel){
   const block=click=>{if(click.detail){click.preventDefault();click.stopImmediatePropagation()}};
   document.addEventListener('click',block,true);
   setTimeout(()=>document.removeEventListener('click',block,true),0)
  }
  d.svg.classList.remove('moving');
  d.layer.remove();
  d.svg.querySelector('.footprint')?.removeAttribute('visibility');
  d.note.style.minHeight='';d.note.className=d.noteClass;
  d.note.textContent=d.message;
  if(cancel||d.room!==S.house)return;
  if(!d.ok){d.note.textContent='這裡放不下，已回到原位。';return}
  const {id,x,y,turn}=d.dest;
  commit(()=>{S.house.placed[id]=pack(x,y);S.house.turn[id]=turn},'擺好了，已自動儲存。',draft?scroll:pop.scrollTop,true)
 }
 dialog.addEventListener('pointerdown',e=>{
  const hit=e.target.closest('.loft50 [data-drag]');
  if(!hit||drag||!e.isPrimary||e.button!==0)return;
  const id=+hit.dataset.drag,svg=hit.closest('.loft50'),prop=hit.closest('.ghost50')||hit.closest('.prop50');
  const note=dialog.querySelector('.houseUI [role=status]');
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,svg,from:floorPoint(svg,e),prop,
    room:S.house,origin:draft||item(id,S.house.placed[id],S.house.turn[id]),others:placed(id),
    note,message:note.textContent,noteClass:note.className};
  hit.setPointerCapture(e.pointerId)
 });
 dialog.addEventListener('touchmove',e=>{if(drag&&e.cancelable)e.preventDefault()},{passive:false});
 dialog.addEventListener('pointermove',preview);
 dialog.addEventListener('pointerup',e=>finish(e));
 for(const type of ['pointercancel','lostpointercapture'])dialog.addEventListener(type,e=>finish(e,true));
 window.addEventListener('blur',()=>finish(null,true));
 dialog.addEventListener('close',()=>finish(null,true));
 dialog.addEventListener('contextmenu',e=>{if(e.target.closest('[data-drag]'))e.preventDefault()});

 dialog.addEventListener('keydown',e=>{
  if(!dialog.querySelector('.loft50'))return;
  if(drag){if(e.key==='Escape'){e.preventDefault();finish(null,true)}return}
  if(e.target.closest('svg [role=button][data-act]')&&[' ','Enter'].includes(e.key)){e.preventDefault();const el=e.target.closest('[data-act]');act(el.dataset.act,+el.dataset.i)}
  if(!draft)return;
  const k=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.key);
  if(k>=0){e.preventDefault();act('rmNudge',k)}
 });
 function unlockItems(state){
  init(state);
  // Missing furniture goes into storage, preserving existing positions, rotations and duplicates.
  const room=state.house,start=room.placed.length-room.copies.length;
  if(start<goods.length){
   room.placed.splice(start,0,...Array(goods.length-start).fill(-1));
   room.turn.splice(start,0,...Array(goods.length-start).fill(false))
  }
  room.placed=room.placed.map((p,i)=>p===-2&&!room.sold82?.[i]?-1:p);
  state.house.level=fees.length-1;
  
 }
 return {init,open,act,unlockItems}
})();


