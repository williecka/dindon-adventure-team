'use strict';
const reward86=(()=>{
 // Numeric IDs are permanent. 110–113 belong to the collection, 120–123 are paid copies.
 const goods=[
  {name:'第一座獎盃',goal:10,f:0,size:[1,1],cost:35,text:'把獎盃擺進小屋，點一下，看看最早有紀錄的成就。'},
  {name:'探險披風',goal:40,form:1,text:'五隻恐龍各有一件元素披風，走動時會輕輕飄起。'},
  {name:'小小探險家',goal:80,form:1,text:'戴上探險帽，和五隻恐龍一起出發找寶藏！'},
  {name:'五行水族箱',goal:150,f:1,size:[2,1],cost:60,text:'換一隻恐龍，水景也會變色。用手指在魚缸上滑動，帶小魚一起游。'},
  {name:'晶核武器',goal:250,form:2,text:'鯨鯊、飛碟、螳螂、巨龜、鳳凰。穿戴交通工具專屬裝備，就能變身！'},
  {name:'曙光裝甲',goal:350,form:3,text:'日輪升起，五位曙光騎士披上元素披風。穿戴武器，召喚雙重光矛！'},
  {name:'日冕王者',goal:450,form:4,text:'五龍擎天王展開金色翼甲。裝上擎天劍，看看深藍大劍上的五行寶石！'},
  {name:'七島浮雕地圖',goal:0,f:2,size:[2,2],cost:70,text:'打敗七區的首領，和夥伴在地圖上重溫冒險。'},
  {name:'六科小書櫃',goal:0,f:3,size:[2,1],cost:45,text:'六科各達成第一階成就，每科在任一年級答對 10 題。'}
 ];
 const furniture=goods.filter(v=>v.size);
 const propFor=k=>k>=110&&k<130?furniture[k%10]:null;
 const dim=k=>propFor(k)?.size.slice(),label=k=>propFor(k)?.name;
 function tally(){
  const awards=new Map(),dated=[];
  let floor=0;
  // Reuse the grade book without loading or rewriting another grade.
  for(const state of data.saves){
   if(!state)continue;
   const {sets,points,earned,legacy}=trophy82.book(state);
   floor=Math.max(floor,points);
   dated.push(...earned,...legacy);
   sets.forEach((list,c)=>list.forEach((v,i)=>{
    for(const row of v.log||[v])if(row.d)awards.set([c,v.id??i,row.target||0].join('/'),row.points)
   }))
  }
  const points=Math.max(floor,[...awards.values()].reduce((a,n)=>a+n,0));
  const count=(rows,c,target)=>rows.filter((_,i)=>awards.has([c,i,target].join('/'))).length;
  const boss=count(worlds,2,0),study=count(subjects,1,10);
  const ready=goods.map(v=>!!data.fullUnlock||(v.goal?points>=v.goal:v.f===2?boss===7:study===6));
  return {points,ready,boss,study,oldest:dated.filter(v=>v.d>1).sort((a,b)=>a.d-b.d)[0]||dated[0]}
 }
 function first(){
  const old=tally().oldest;
  return !old||data.fullUnlock?'我的第一枚成就！':old.name+(old.d>1?' · '+new Date(old.d*86400000).toISOString().slice(0,10).replaceAll('-','/'):'')
 }
 const owned=(i,d=data)=>d.fullUnlock||!!d.prizes86?.claimed?.includes(i);
 function add(h,k){h.copies.push(k);h.placed.push(-1);h.turn.push(false)}
 function sync(state,d){
  const h=state.house;
  goods.forEach((v,i)=>{if(v.size&&owned(i,d)&&!h.copies.includes(110+v.f))add(h,110+v.f)})
 }
 let hero,back,showing,trial,chosen;
 const btn=(a,l,i='',c='')=>action(a+'86',l,i,c);
 const waiting=()=>tally().ready.filter((yes,i)=>yes&&!owned(i)).length;
 const tabs=(tab=3)=>'<div class="tabs store">'+['裝備','升級進化','小屋裝飾','成就商店'].map((t,k)=>action('shopTab',t,k,k===tab?'selected':k===3&&waiting()?'has86':'')).join('')+'</div>';
 const req=(v,r)=>v.goal?v.goal+' 點':v.f===2?'首領 '+r.boss+' / 7':'科目 '+r.study+' / 6';
 const foot=()=>'<div class="bottomActions">'+action('awards82','看成就',back)+action('close','回小屋','','primary')+'</div>';
 function open(page=1){
  back=page;hero=S.hero;chosen=-1;
  showing=true;
  const r=tally(),next=goods.find((v,i)=>v.goal&&!r.ready[i]);
  const available=goods.filter((v,i)=>r.ready[i]&&!owned(i)).length;
  const soon=subjects.map((s,i)=>({s,n:S.count81?.[i]||0,i})).filter(v=>v.n<10&&!data.saves.some(t=>t?.count81?.[v.i]>=10||t?.dates83?.['L'+v.i+'N10'])).sort((a,b)=>b.n-a.n)[0];
  let body='<section class="rewards86">'+tabs()+'<div class="bank86"><strong>商店累積　'+r.points+' 點</strong><span>'+(next?'再 '+(next.goal-r.points)+' 點就能領'+next.name:'點數獎勵全部開放！')+'</span>'+(next?'<progress max="'+next.goal+'" value="'+r.points+'"></progress>':'')+'</div>';
  body+='<div class="guide86">'+(available?'有 '+available+' 件可以免費領取':'領獎不扣成就點數')+'<details><summary>點數怎麼算？</summary>同一位小孩各年級一起算，同一階只算一次。舊版各年級最高分也會保留。收集冊顯示本年級的紀錄。領到的獎勵各年級都能用。</details></div>';
  if(soon&&!data.fullUnlock)body+=btn('go',soon.s+'再答對 '+(10-soon.n)+' 題，拿 10 點 ›',soon.i,'goal86');
  body+='<div class="grid86">';
  goods.forEach((v,i)=>{
   if(i===7)body+='<h3>特別獎勵</h3>';
   const status=owned(i)?data.prizes86?.wear?.includes(i)?'已套用':'已收藏':r.ready[i]?'免費領取':v.size?'看家具':'試穿';
   body+=btn('prize','<small>'+req(v,r)+'</small>'+preview(i,true)+'<b>'+v.name+'</b><em>'+status+'</em>',i,'card86 '+(r.ready[i]&&!owned(i)?'claim86':''))
  });
  panel('成就商店',body+'</div></section>'+foot())
 }
 function preview(i,after){
  const v=goods[i];
  if(v.size)return prop(110+v.f);
  return dressed(hero,v.form,v.form===2||showing&&v.form>=3,false,false,false,after?[i]:[])
 }
 function detail(i,note=''){
  const v=goods[i],r=tally(),got=owned(i),equipped=data.prizes86?.wear?.includes(i);
  const need=!!v.form&&maxForm(hero)<v.form;
  const trigger=v.form===2&&!S.kit[specialty(hero,2)];
  const eligible=r.ready[i]&&!got;
  let body='<section class="rewards86 detail86"><div class="bank86"><strong>'+v.name+'</strong><span>'+req(v,r)+(v.goal?'　已累積 '+r.points+' 點':'')+'</span></div>';
  if(v.form&&v.form!==4)body+='<div class="heroes86">'+crew.map((c,j)=>btn('hero','<img src="'+asset(j,1)+'" alt="">'+c[1],j,j===hero?'selected':'')).join('')+'</div>';
  body+='<div class="preview86" style="background-image:url('+homeScene(v.form===4?5:hero)+')">'+preview(i,trial)+'</div>';
  if((i===4||i===5)&&trial&&data.motion)body+=action('cast87','▶ '+titles87[i-4][hero],i,'legendPlay');
  if(v.form)body+='<div class="row">'+btn('try','原造型',0,trial?'':'selected')+btn('try','試穿',1,trial?'selected':'')+(v.form>=3?btn('gear',showing?'卸下武器':'裝上武器'):'')+'</div>';
  if(v.form===2&&got&&!need&&!trigger&&!worn(specialty(hero,2)))body+=btn('kit','去穿戴'+vehicleNames[hero]);
  body+='<p>'+v.text+'</p>';
  if(v.size)body+='<b>'+v.size.join(' × ')+' 格　首件免費，永久收藏</b>';
  else body+='<small>全系列共用，能力不變。'+(need?'先解鎖'+(v.form===4?'五龍擎天王':crew[hero][1]+'的'+formName(hero,v.form))+'才能使用。':trigger?'先取得對應的專屬裝備。':'')+'</small>';
  if(note)body+='<b role="status">'+note+'</b>';
  let main=btn('check','看成就');
  if(eligible)main=btn('claim','免費領取',i,'primary');
  else if(got&&v.form)main=equipped?btn('wear','卸下造型',i):need?btn('grow','升級進化'):trigger?btn('kit','穿戴裝備'):btn('wear','套用系列',i,'primary');
  else if(got){
   const count=S.house.copies.filter(k=>k===120+v.f).length;
   body+='<small>另購 '+count+' 件　現有 '+S.coins+' 枚金幣</small><div class="row">'+btn('buy','加購 '+v.cost+' 金幣',i)+(count?btn('sell','賣回 '+v.cost+' 金幣',i):'')+'</div>';
   main=btn('room','去小屋',i,'primary')
  }else if(v.goal)body+='<b>再集 '+(v.goal-r.points)+' 點就能領取！</b>';
  panel('成就商店',body+'</section><div class="bottomActions">'+btn('list','回商店')+main+'</div>')
 }
 function trade(i,buy,ok=false){
  const v=goods[i],h=S.house;
  if(!owned(i)||!v.size)return;
  const off=h.placed.length-h.copies.length;
  const index=h.copies.findIndex((k,j)=>k===120+v.f&&h.placed[j+off]===-1);
  if(buy&&(h.copies.length>=400||S.coins<v.cost))return detail(i,h.copies.length>=400?'家具已滿囉！':'金幣還不夠喔！');
  if(!buy&&index<0)return detail(i,'請先收起要賣回的副本。');
  if(!ok)return panel(buy?'確認加購':'確認賣回','<div class="roomConfirm">'+prop(110+v.f)+'<h3>'+v.name+'</h3><p>'+(buy?'花費':'拿回')+v.cost+' 枚金幣，還有 '+(S.coins+(buy?-1:1)*v.cost)+' 枚。</p><div class="row">'+btn('cancel','取消',i)+btn(buy?'pay':'refund','確定',i,'primary')+'</div></div>');
  write(i,()=>{
   if(buy){S.coins-=v.cost;add(h,120+v.f)}
   else{S.coins+=v.cost;h.copies.splice(index,1);h.placed.splice(index+off,1);h.turn.splice(index+off,1)}
  },buy?'已加入我的家具':'已原價賣回')
 }
 function gearFor(n){
  return goods.flatMap((v,id)=>n>0&&v.form===n&&owned(id)?[{id,name:v.name,on:!!data.prizes86?.wear?.includes(id)}]:[])
 }
 function toggleLook(id){
  const set=data.prizes86??={claimed:[],wear:[]};
  set.wear=set.wear.includes(id)?set.wear.filter(x=>x!==id):[...set.wear,id]
 }
 function write(i,fn,msg){
  const old=structuredClone({house:S.house,cash:S.coins,prizes:data.prizes86});
  try{fn();persistPlayer(data)}catch{
   S.house=old.house;S.coins=old.cash;data.prizes86=old.prizes;
   return detail(i,'無法儲存，這次沒有變動。')
  }
  home();sound();detail(i,msg)
 }
 function act(a,i){
  if(a==='cast87'&&chosen===i&&trial&&data.motion){
   const box=pop.querySelector('.preview86'),n=goods[i].form;
   box.classList.add('casting87');
   let cv=box.querySelector('canvas');
   if(!cv){cv=document.createElement('canvas');cv.width=760;cv.height=380;box.append(cv)}
   const fallback=()=>{
    cast74(cv,hero,n,i===4||showing,1850,[231,205,581,205],()=>pop.open,titles87[i-4][hero]);
   const stamp=cv.stamp;
   setTimeout(()=>{if(cv.stamp===stamp){box.classList.remove('casting87');cv.remove()}},1900);
   };
   if(i===5)mecha6.preview(cv,hero,3,fallback);
   else if(i===4&&hero)riders907.preview(cv,hero,fallback);
   else fallback();
   return true
  }
  if(!a.endsWith('86'))return false;
  switch(a){
   case 'awShop86':open(i);break;
   case 'list86':{const id=chosen;open(back);pop.querySelector('[data-act=prize86][data-i="'+id+'"]')?.scrollIntoView({block:'center'});break}
   case 'check86':trophy82.show(back);break;
   case 'go86':selectSubject(i);mapPanel();break;
   case 'room86':house.open();house.act('rmStock');break;
   case 'grow86':shop(1,0,false,hero);break;
   case 'kit86':fitting={i:hero,n:2};shop(0,0,true);break;
   case 'prize86':chosen=i;showing=trial=true;detail(i);break;
   case 'hero86':hero=i;detail(chosen);break;
   case 'try86':trial=!!i;detail(chosen);break;
   case 'gear86':showing=!showing;detail(chosen);break;
   case 'cancel86':detail(i);break;
   case 'buy86':case 'sell86':case 'pay86':case 'refund86':if(i===chosen)trade(i,a==='buy86'||a==='pay86',a==='pay86'||a==='refund86');break;
   case 'claim86':
    if(i===chosen&&!owned(i)&&tally().ready[i])write(i,()=>{
     (data.prizes86??={claimed:[],wear:[]}).claimed.push(i);sync(S,data)
    },'已收藏，點數全都保留！');
    break;
   case 'wear86':{
    const v=goods[i],active=data.prizes86?.wear?.includes(i);
    if(i!==chosen||!owned(i)||!v.form||!active&&(maxForm(hero)<v.form||v.form===2&&!S.kit[specialty(hero,2)]))break;
    write(i,()=>toggleLook(i),active?'已卸下':'已套用到對應的型態');break
   }
   default:return false
  }
  return true
 }
 function costume(i,n,on,wear=[],W,H){
  const cape=n===1&&wear.includes(1),scout=n===1&&wear.includes(2);
  const source=scout?scout86[i]:cape?asset(i,1,on):n===2&&on&&wear.includes(4)?core86[i]:
   (n===3&&wear.includes(5)||n===4&&wear.includes(6))?(on?armed86:dawn86)[n===4?5:i]:null;
  if(!source)return '';
  const dx=cape?W*.15:0;
  // Rotate the blue cloth only. The gold embroidery and clasp keep their warm highlights.
  const mask='cloth86'+(++enamelId);
  const dye=!cape||!i?'':'<defs><filter id="'+mask+'" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 4 0 0" result="blue"/><feColorMatrix in="SourceGraphic" type="hueRotate" values="'+[0,52,-110,165,132][i]+'"/><feComposite in2="blue" operator="in"/><feComposite in2="SourceGraphic" operator="over"/></filter></defs>';
  const art='<image x="'+dx+'" y="0" width="'+(W-dx)+'" height="'+H+'" href="'+source+'" preserveAspectRatio="xMidYMax meet"/>';
  const cloak=cape?dye+'<g transform="translate('+(i===2?W*.12:0)+' '+(H*[.39,.46,.44,.28,.43][i])+')"><image class="'+(data.motion?'cape86':'')+'" filter="'+(dye?'url(#'+mask+')':'none')+'" width="'+W*.57+'" height="'+H*.49+'" href="'+scout86[5]+'"/></g>':'';
  return cloak+art.replace('<image ','<image class="bodyArt" ')+polish(art,[0,H*.24,W,H*.65],elementLight[n===4?5:i])
 }
 function walker(hero){
  const art=costume(hero,1,false,data.prizes86?.wear,114,129);
  return art?'<g class="walker86"><g transform="translate(-57 -122)">'+art+'</g></g>':'<image href="'+asset(hero,1)+'" x="-57" y="-122" width="114" height="129" preserveAspectRatio="xMidYMax meet"/>'
 }
 function prop(k){
  const v=propFor(k),f=v.f,art='<image width="100" height="100" href="'+furn86[f]+'"/>';
  let extra='';
  if(f===1){
   const water=elementLight[houseId()];
   extra='<path fill="'+water+'" opacity=".18" d="M7 30L80 36L96 28V69L80 78L7 68Z"/>';
   if(data.motion){
    const id='fish86'+(++enamelId);
    extra+='<defs><clipPath id="'+id+'"><ellipse cx="27" cy="42" rx="9.4" ry="6.1"/></clipPath></defs><g class="fish86"><g transform="translate(30 40) scale(.60) translate(-27 -42)" clip-path="url(#'+id+')">'+art+'</g></g>';
    for(let i=0;i<4;i++)extra+='<circle cx="'+(12+18*i)+'" cy="58" r="1.3" fill="none" stroke="white" stroke-width=".55"><animate attributeName="cy" values="58;35" begin="-'+i*.6+'s" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.95;0" begin="-'+i*.6+'s" dur="2.6s" repeatCount="indefinite"/></circle>'
   }
  }
  return '<svg class="prop gift86" viewBox="0 0 100 100" role="img" aria-label="'+v.name+'">'+art+extra+polish(art,[0,15,100,61],f===1?'#78edff':'#fff0b7')+'</svg>'
 }
 function follow(e){
  if(!data.motion||!e.target.closest)return;
  const el=e.target.closest?.('.prop50,.preview86')?.querySelector('.fish86');
  if(!el)return;
  const m=el.ownerSVGElement.getScreenCTM();
  if(!m)return;
  const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  el.style.transform='translate('+Math.min(42,Math.max(-14,x-30))+'px,'+Math.min(20,Math.max(0,y-40))+'px)'
 }
 document.addEventListener('pointermove',follow);
 document.addEventListener('pointerdown',follow);
 return {gearFor,toggleLook,open,act,tabs,waiting,sync,tally,dim,label,prop,costume,walker,first}
})();
