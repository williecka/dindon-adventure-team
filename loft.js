'use strict';
// A single diamond floor, viewed from the front corner. Unit coordinates are in floor tiles.
const loft=(()=>{
 const tile=(x,y,n)=>[500+460*(x-y)/n,265+242*(x+y)/n];
 const path=(x,y,w,h,n)=>[tile(x,y,n),tile(x+w,y,n),tile(x+w,y+h,n),tile(x,y+h,n)].join(' ');
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
 function wall(right,frame){
  const rails=seq(16,i=>rect(i*29,0,2,229,'#9b46252b')+rect(i*29+2,0,2,229,'#fff9c66b'));
  const wood=rect(0,167,460,65,'#aa592f')+seq(10,i=>rect(3+i*46,171,40,52,'#ca7643',4))+rect(-2,159,464,12,'#854529',3)+rect(-2,159,464,4,'#ffd177');
  const window=`<g transform="translate(98 29)">
    ${rect(-9,-7,224,136,'#8d472e',9)}${rect(-4,-3,214,125,'#ffdc90',6)}
    <image href="meadow.webp" width="206" height="116" preserveAspectRatio="xMidYMid slice"/>
    <path d="M103 0V118 M0 51H207" stroke="#fff4cd" stroke-width="8"/>
    <path d="M-6 -5H66Q42 58 17 69L42 115H-8Z M212 -5H140Q164 58 189 69L165 115H214Z" fill="#149c9e" stroke="#086775" stroke-width="4"/>
    <path d="M7 -2Q41 56 65 -3M141 -3Q165 56 198 -2" fill="#60d8bd"/>
    ${rect(-16,119,238,10,'#854425',3)}${rect(-16,113,238,10,'#ffe294',3)}</g>`;
  const artwork=frame===null?'':`<g transform="translate(128 32)" role="button" tabindex="0" aria-label="選擇掛畫" data-act="rmGallery">
   ${rect(-12,-13,209,150,'#713622',9)}${rect(-7,-9,199,140,'#ffbb4a',7)}${rect(0,0,185,122,'#fff6cf',3)}
   ${frame?`<image x="5" y="4" width="175" height="114" href="${frame}"/>`:`<image x="5" y="4" width="175" height="114" href="meadow.webp" preserveAspectRatio="xMidYMid slice"/>${seq(5,i=>`<image href="${asset(i,1)}" x="${[53,10,103,87,20][i]}" y="${[58,62,27,73,8][i]}" width="${[60,48,71,53,60][i]}" height="${[60,48,71,42,60][i]}"/>`)}`}</g>`;
  const light=x=>`<g transform="translate(${x} 0)"><path d="M0 0V54" stroke="#693925" stroke-width="5"/><circle cy="67" r="51" fill="url(#shine)"/><circle cy="74" r="15" fill="#ffffb3"/><path d="M-26 68Q0 17 26 68Z" fill="#ef8b26" stroke="#96421f" stroke-width="4"/>${rect(-27,65,54,6,'#ffdf68',3)}</g>`;
  return `<g transform="matrix(1 ${right?.526087:-.526087} 0 1 ${right?500:40} ${right?31:273})">
   ${rect(0,0,460,234,right?'#ebad66':'#ffcf85')}${rails}${wood}
   ${rect(-6,-9,472,20,'#8c4628',4)}${rect(-6,-12,472,8,'#ffd16e',3)}
   ${rect(0,215,460,20,'#894122')}${rect(0,215,460,4,'#e89d56')}
   ${right?artwork:window}
   <path d="M12 9Q72 64 134 9" fill="none" stroke="#8e4b22" stroke-width="3"/>
   ${seq(5,i=>`<path d="M${17+i*22} ${[16,29,35,31,21][i]}l18 1 -9 24Z" fill="${['#d75036','#2382a5','#f59018','#378c74','#df4a3e'][i]}" stroke="#fff1c5" stroke-width="1.4"/>`)}${light(right?377:380)}
   ${rect(-9,-9,21,244,'#93472a',4)}${rect(-6,-9,6,236,'#df9151',2)}
   ${right?rect(450,-8,20,250,'#864226',5)+rect(451,-8,5,244,'#df9151',2):''}
  </g>`
 }
 function shell(n,frame){
  return `<defs>
   <radialGradient id="shine"><stop stop-color="#fff8aa"/><stop offset="1" stop-color="#fff597" stop-opacity="0"/></radialGradient>
   <linearGradient id="day" x2=".4" y2="1"><stop stop-color="#8c4215" stop-opacity=".28"/><stop offset=".47" stop-color="#ffe195" stop-opacity=".18"/><stop offset="1" stop-color="#ffae42" stop-opacity=".15"/></linearGradient>
   <radialGradient id="shadow"><stop stop-color="#51200f" stop-opacity=".67"/><stop offset="1" stop-color="#582809" stop-opacity="0"/></radialGradient>
   </defs>
   <path d="M33 502L500 733 967 502V546L500 794 33 546Z" fill="#864529" stroke="#5e3223" stroke-width="8" stroke-linejoin="round"/>
   <path d="M500 759L967 505V543L500 790Z" fill="#602f24"/>
   ${wall(false)}${wall(true,frame)}
   <polygon points="${path(0,0,n,n,n)}" fill="#f2ad60" stroke="#ffc975" stroke-width="16" stroke-linejoin="round"/>
   ${seq(n*n,k=>{
    let x=k%n,y=Math.floor(k/n);
    return `<polygon points="${path(x,y,1,1,n)}" fill="${['#f9c583','#efaf62','#fcc983','#f4bb73','#f9c379'][(x*3+y*7+x*y)%5]}" stroke="#ce8548" stroke-width="2"/>`
   })}
   <polygon points="${path(0,0,n,n,n)}" fill="url(#day)"/>
   <path d="M127 462l87 -46 238 112 -87 46Z M223 411l99 -53 238 112 -99 53Z" fill="#fffddd" opacity=".2" pointer-events="none"/>
   <path d="M40 508L500 750 960 508" fill="none" stroke="#ffe3a3" stroke-width="7"/>`
 }
 // Keep the same projection for the tappable footprint, soft contact shadow and the item's feet.
 function tiles(o,n,ok){
  const {x,y,w,h}=o,color=ok?'#087345':'#ad102a';
  return '<g class="footprint" pointer-events="none" data-ok="'+ok+'">'+seq(w*h,i=>'<polygon points="'+path(x+i%w,y+Math.floor(i/w),1,1,n)+'" fill="'+(ok?'#45fb86':'#ff4258')+'" fill-opacity=".83" stroke="white" stroke-width="3"/>')+
   '<polygon points="'+path(x,y,w,h,n)+'" stroke="'+color+'" stroke-width="6" fill="none"/></g>'
 }
 function scene({n,list,draft,frame,hero,zoom}){
  let items='',cells='';
  const inEdit=!!draft,u=920/n;
  for(let j=0;j<n*n;j++){
   const x=j%n,y=Math.floor(j/n);
   cells+=`<polygon class="tile50" points="${path(x,y,1,1,n)}" data-act="rmCell" data-i="${y*32+x}"/>`
  }
  const draw=o=>{
   const {x,y,w,h,id,pic,name,turn}=o;
   const [cx,cy]=tile(x+w/2,y+h/2,n);
   const size=u*(w+h)/2,top=cy+size*.241;
   const scale=o.kind===0?.94:o.kind===1?1.02:o.kind===13?.92:1;
   const width=size*scale,height=size*([0,1,2,13,15].includes(o.kind)?.92:1.14);
   return `<g class="prop50" pointer-events="none">
    <polygon points="${path(x,y,w,h,n)}" fill="transparent"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${size*.55}" ry="${size*.27}" fill="url(#shadow)"/>
    <g class="art60" data-unit="${size}" transform="translate(${cx} ${top}) scale(${turn?-1:1} 1)">
     <svg x="${-width/2}" y="${-height}" width="${width}" height="${height}">${pic}</svg>
    </g>
    ${inEdit&&o!==draft?'':`<g data-drag="${id}" ${inEdit?'':'data-act="rmPick" role="button" tabindex="0"'} data-i="${id}" aria-label="${name}" pointer-events="all" fill="transparent">
     <polygon points="${path(x,y,w,h,n)}"/>
     <ellipse cx="${cx}" cy="${top-height*.45}" rx="${width*.38}" ry="${height*.42}"/></g>`}</g>`
  };
  list.sort((a,b)=>a.x+a.y+(a.w+a.h)/2-(b.x+b.y+(b.w+b.h)/2));
  items+=list.map(draw).join('');
  if(draft){
   items+=tiles(draft,n,draft.ok)+`<g class="ghost50" opacity=".9" pointer-events="none">${draw(draft)}</g>`
  }
  if(!inEdit)items+=`<g class="roomPet" pointer-events="none" aria-label="${crew[hero][1]}"><ellipse rx="54" ry="19" fill="url(#shadow)"/>${reward86.walker(hero)}</g>`;
  return `<div class="isoViewport ${zoom?'zoomed':''}"><svg class="loft50 ${inEdit?'editing':''}" viewBox="0 0 1000 819" aria-label="共用小屋，${n} 乘 ${n} 格">${shell(n,frame)}${cells}${items}</svg><span hidden class="petChat"></span></div>`
 }
 // Walk only between adjacent floor tiles. Pick the largest connected area so
 // a bed or a row of cabinets cannot trap a new resident in an isolated gap.
 function paths(n,list){
  const free=new Set(Array.from({length:n*n},(_,i)=>i));
  for(const o of list)for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++)free.delete(y*n+x);
  const links=new Map();
  for(const i of free){
   const side=i%n;
   links.set(i,[i-n,i+n,side?i-1:-1,side<n-1?i+1:-1].filter(v=>free.has(v)))
  }
  let area=[];
  for(const start of free){
   const group=[start];free.delete(start);
   for(const i of group)for(const v of links.get(i))if(free.delete(v))group.push(v);
   if(group.length>area.length)area=group
  }
  return {area,links}
 }
 const chatter=[
  ['踏踏踏，我來巡邏！','一起去找水花吧！','我聞到點心的味道！','我會踮腳走喔！'],
  ['看我的三根角！','咚咚，我走得穩！','找到亮晶晶的石頭了！','要跟我一起探險嗎？'],
  ['高處的葉子好香！','我看得到窗外！','伸長脖子找找看！','這裡好適合種花！'],
  ['慢慢爬也會到！','我的背甲硬邦邦！','地板好涼快喔！','小心我的大尾巴！'],
  ['呼，我在低空飛！','翅膀搧起微風囉！','我看見一朵小雲！','想跟我去兜風嗎？']
 ];
 const interactions=[
  ['睡覺','呼嚕嚕，做個好夢。'],['坐沙發','好軟，休息一下！'],['喝茶','來喝一杯果汁吧！'],['讀故事','下一頁有什麼呢？'],
  ['看電視','快看！恐龍節目開始了！'],['拿點心','冰冰的水果最好吃！'],['洗衣服','泡泡轉呀轉！'],['跳舞','跟我一起跳舞！'],
  ['餵魚','小魚，吃飯囉！'],['看星星','找到一顆亮星星！'],['澆水','小樹，快快長大！'],['取暖','烤得暖呼呼的！'],
  ['騎木馬','搖啊搖，出發！'],['寫作業','今天學到好多！'],['開燈','屋子亮起來了！'],['坐一坐','一起坐著聊聊天！']
 ];
 for(const k of [110,120])Object.assign(interactions,{[k]:['欣賞獎盃','我的第一枚成就！'],[k+1]:['賞魚','小魚游過來囉！'],[k+2]:['看地圖','七座島我都去過！'],[k+3]:['讀書','今天來讀哪一本呢？']});
 // Normalized contact points relative to each item's base. Reflect the whole
 // assembly on rotation, including the rider, the foreground and the pivot.
 const seats={
  0:[9,-35,40,-1,-18],1:[-1,-31,38,-1,-5],
  12:[6,-48,48,-1,2],13:[-18,-25,39,1,5],15:[0,-30,70,1,-5]
 };
 // Trace the near side of the artwork so quilts, armrests and wings are in front.
 const fronts={
  0:'M-47-35 Q-23-57-11-51 L8-45 Q20-41 21-32 L22-6 H-47Z M15-52 L28-58 38-59 45-3 20-4Z',
  1:'M10-33 Q10-39 24-46 Q37-48 40-37 V0 H10Z M-45-50 Q-35-58-30-45 L-30-15 H-45Z',
  12:'M-46-51 L-35-66 -18-69 -15-57 -7-52 -7-34 -1-33 4-46 Q21-70 43-62 L46-25 32-20 12-23 8-28 -1-23 -25-24Z',
  13:'M-4-51 L33-46 36-36 16-27 -4-35Z'
 };
 function playScene(prop,k,hero,pet,animate){
  const wrap=prop.querySelector('.art60'),unit=+wrap.dataset.unit;
  const mount=document.createElementNS('http://www.w3.org/2000/svg','g');
  mount.setAttribute('class','useMark activity60');mount.setAttribute('transform','scale('+unit/100+')');
  mount.style.cssText="stroke:none;fill:none;animation:none";mount.setAttribute('pointer-events','none');wrap.append(mount);
  const dot=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const group=(html,dx,dy,s=1)=>'<g transform="translate('+dx+' '+dy+') scale('+s+')">'+html+'</g>';
  const pulse=(html,from,to,sec)=>'<g transform="translate('+from+')">'+html+(animate?'<animateTransform attributeName="transform" type="translate" values="'+from+';'+to+';'+from+'" dur="'+sec+'s" repeatCount="indefinite"/>':'')+'</g>';
  const halo=(x,y,r)=>dot(x,y,r,'url(#shine)');
  const book='<path d="M-18-8 Q-10-12 0-5 Q10-12 18-8 L17 5 Q7 3 0 9 Q-10 4-17 5Z" fill="#fff6c9" stroke="#9c5226" stroke-width="2"/><path d="M0-5V8M-14-4L-4-1M4-1L13-4M-14 0L-4 3M4 3L13 0" stroke="#a3673b" stroke-width="1.3"/>';
  const steam=seq(3,i=>pulse('<path d="M0 0q-4-5 0-10t0-10" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" opacity=".85"/>',(i*5-5)+' 0',(i*5-4)+' -6',1.3+i*.25));
  const bubbles=seq(5,i=>pulse(dot(0,0,2+i%3,'#baf7ffff')+dot(-.8,-1,1,'white'),(-17+i*7)+' -30',(-19+i*7)+' '+(-42-i*5),1.2+i*.27));
  let effects='';
  if(k===0)effects=pulse('<text x="22" y="-73" font-size="11" fill="#21477c" stroke="white" stroke-width="2" paint-order="stroke">Z z</text>','0 0','3 -5',2);
  if(k===2)effects=group(steam,11,-45,.85);
  if(k===3||k===113||k===123)effects=group(pulse(book,'0 0','0 -3',1.3),-27,-29,1.12);
  if(k===4)effects=halo(-5,-42,30)+group(bubbles,0,-11,.67)+pulse('<path d="M-7-43l-7-5v10Z" fill="#e55713"/><ellipse rx="8" ry="5" cy="-43" fill="#ff9827"/>'+dot(4,-44,1.5,'#212a3e'),'-12 0','9 5',2.4);
  if(k===5)effects='<path d="M-30-74L8-65V-41L-30-49Z" fill="#bff5ff" stroke="#21877b" stroke-width="3"/><path d="M-31-75L-49-62V-34L-31-49Z" fill="#7edcc6" stroke="#307968" stroke-width="3"/>'+group(dot(-6,0,6,'#f35532')+dot(7,2,6,'#ffb325')+dot(-4,-6,3,'#209748'),-10,-55);
  if(k===6)effects=group(bubbles,-6,-3,.92);
  if(k===7)effects=seq(3,i=>pulse('<text fill="#5926a8" stroke="white" stroke-width="3" paint-order="stroke" font-size="18">♪</text>',(-31+i*19)+' -90',(-28+i*19)+' -105',1.4+i*.35));
  if(k===8)effects=seq(5,i=>pulse(dot(0,0,2,'#aa5026'),(i*4-8)+' -91',(i*5-10)+' -72',1.2+i/4))+group(bubbles,0,-8,.85);
  if(k===9)effects=halo(-29,-65,21);
  if(k===10)effects='<path d="M19-94L40-89L37-70L16-74Z M19-84L2-94L15-78Z" fill="#329cca" stroke="#19648a" stroke-width="2"/><path d="M40-86Q57-79 37-74" fill="none" stroke="#19648a" stroke-width="4"/>'+seq(4,i=>pulse(dot(0,0,2,'#0097f4'),(i*2)+' -92',(i*4-8)+' -68',.6+i/6));
  if(k===11)effects=halo(-2,-33,41)+pulse('<path d="M-7-22Q-15-29-6-40L-4-32 1-46Q12-32 3-22Z" fill="#ffdc47"/>','0 0','0 -4',.55);
  if(k===13)effects=group(pulse('<path d="M0 0L9-19" stroke="#954222" stroke-width="3"/><path d="M1-2L8-16" stroke="#ffc74c" stroke-width="2"/>','0 0','7 2',.6),3,-39);
  if(k===14)effects=halo(0,-76,70)+halo(0,-74,32);
  const seat=seats[k];
  if(seat){
   const [x,y,w,d]=seat;
   mount.innerHTML='<ellipse cx="'+x+'" cy="'+(y-1)+'" rx="'+(w*.49)+'" ry="5" fill="url(#shadow)"/>';
   mount.append(pet);pet.querySelector('ellipse').setAttribute('visibility','hidden');
   if(fronts[k]){
    const front=wrap.querySelector('svg').cloneNode(true);
    front.setAttribute('transform','scale('+(100/unit)+')');
    const layer=document.createElementNS(mount.namespaceURI,'g');
    layer.innerHTML='<clipPath id="near60"><path d="'+fronts[k]+'"/></clipPath><g clip-path="url(#near60)"></g>';
    layer.lastChild.append(front);mount.append(layer)
   }
  }
  mount.insertAdjacentHTML('beforeend',effects);
  const orig=wrap.getAttribute('transform');
  return {seat,unit,wrap,orig,mount}
 }


 function roam(view,n,list,hero,animate,requested){
  const svg=view.querySelector('.loft50'),pet=svg.querySelector('.roomPet');
  if(!pet)return;
  const {area,links}=paths(n,list);
  if(!area.length){pet.remove();if(requested!=null)notice('先留一格空位給夥伴吧！');return}
  const u=920/n,center=i=>tile(i%n+.5,Math.floor(i/n)+.5,n);
  const near=i=>Math.abs(i%n-n/2)+Math.abs(Math.floor(i/n)-n/2);
  let at=area.reduce((a,b)=>near(a)<near(b)?a:b),prev=-1,next=at,face=1;
  let elapsed=0,steps=0,last=0,pause=550,say=1800,talk=0,sentence=-1;
  const period=[540,750,885,1020,610][hero],body=pet.querySelector('.walker86')||pet.querySelector('image'),bubble=view.querySelector('.petChat');
  // Approach only reachable edges. Occupied tiles never become walking nodes.
  let scene60,route=[],goal=null,using=null,rest=0,auto=4800,previous=-1;
  const usable=list.filter(o=>interactions[o.kind]);
  function approach(o){
   const end=i=>{
    const x=i%n,y=Math.floor(i/n);
    return Math.max(0,o.x-x,x-o.x-o.w+1)+Math.max(0,o.y-y,y-o.y-o.h+1)===1
   };
   const pending=[at],parent=new Map([[at,null]]),target=tile(o.x+o.w/2,o.y+o.h/2,n);let dest=null,best=-Infinity;
   for(let i of pending){
    if(end(i)){
     const [x,y]=center(i);
     const side=(x-target[0])*(o.turn?-1:1);
     const wanted=o.kind===9?1:-1;
     const score=Math.abs(side)+wanted*side*.22+(y-target[1])*.37;
     if(score>best){best=score;dest=i}
     if(seats[o.kind])break
    }
    for(const j of links.get(i))if(!parent.has(j)){parent.set(j,i);pending.push(j)}
   }
   if(dest==null)return false;
   route=[];while(dest!==at){route.unshift(dest);dest=parent.get(dest)}
   goal=o;pause=0;say=20000;talk=0;bubble.hidden=true;return true
  }
  function use(){
   const note=pop.querySelector('.roomNote');if(note?.dataset.visiting)note.textContent=crew[hero][1]+'正在'+interactions[goal.kind][0]+'。';
   using=goal;goal=null;previous=using.id;
   const k=using.kind,prop=svg.querySelector('[data-drag="'+using.id+'"]').closest('.prop50');
   prop.classList.add('playing56');prop.dataset.kind=k;
   const [x,y]=tile(using.x+using.w/2,using.y+using.h/2,n);
   face=x>=center(at)[0]?1:-1;
   pet.dataset.doing=k;
   const label=k===110||k===120?reward86.first():interactions[k][1];
   bubble.textContent=label;bubble.hidden=false;rest=talk=5000;say=8500;
   scene60=playScene(prop,k,hero,pet,animate);
  }
  function release(){
   const note=pop.querySelector('.roomNote');if(note?.dataset.visiting)note.textContent='點家具讓夥伴使用，或按住拖曳。';
   if(scene60){
    if(scene60.seat){svg.append(pet);pet.querySelector('ellipse').removeAttribute('visibility')}
    scene60.wrap.setAttribute('transform',scene60.orig);scene60.mount.remove();scene60=null
   }
   using=null;delete pet.dataset.doing;auto=6500+Math.random()*4000;
   svg.querySelector('.playing56')?.classList.remove('playing56');
   svg.querySelector('.useMark')?.remove();bubble.hidden=true;talk=0
  }
  if(requested!=null){
   const note=pop.querySelector('.roomNote');if(note)note.dataset.visiting='yes';
   const target=usable.find(o=>o.id===requested);
   if(!target||!approach(target)){if(note)note.textContent='走不到那裡，請在家具旁邊留一條路。'}
   else if(!animate){at=next=route.at(-1)??at;route=[]}
   else{bubble.textContent='我來啦！';bubble.hidden=false;talk=1500}
  }

  function draw(t){
   const [ax,ay]=center(at),[bx,by]=center(next);
   const gait=[.084,.065,.045,.075,0][hero];
   const f=t-Math.sin(2*Math.PI*t)*gait;
   let x=ax+(bx-ax)*f,y=ay+(by-ay)*f;
   const phase=elapsed/period*Math.PI*2,wave=hero===4?Math.sin(phase):Math.sin(t*Math.PI*2),step=t>0?Math.sin(Math.PI*t):0;
   let rise=[step*13,step*5,step*7,step*1.5,34+wave*7][hero];
   let tilt=[5*wave,3*wave,-4*wave,1.5*wave,-4*wave][hero];
   let scale=1;
   if(using){
    const k=using.kind,[cx,cy]=tile(using.x+using.w/2,using.y+using.h/2,n);
    const pulse=animate?Math.sin(elapsed/300):0;
    const {seat,unit,wrap,orig}=scene60;
    if(seat){
     const [px,py,w,d,angle]=seat;
     const arc=k===12?pulse*10:0;
     const breath=k===0?1+pulse*.019:1;
     wrap.setAttribute('transform',orig+' rotate('+arc+' 0 '+(-.075*unit)+')');
     face=d;tilt=angle+(k===13?pulse*4:0);rise=0;
     scale=w/114*breath;
     pet.setAttribute('transform','translate('+px+' '+py+') scale('+scale+')');
     x=cx+(using.turn?-px:px)*unit/100;
     y=cy+unit*(.241+py/100-.12);
    }else{
     const dir=ax===cx?(using.turn?1:-1):(ax>cx?1:-1);
     const extent=unit/u;
     const offset=k===9?.74:Math.max(.81,extent*.43+.38);
     // Stay on the accessible side, keeping both the pet and the prop visible.
     x=ax+dir*Math.min(.27*u,Math.max(0,u*offset-Math.abs(ax-cx)));y=ay+.10*u;face=-dir;scale=.78;
     rise=hero===4?18+wave*4:0;
     if(k===7){rise+=Math.abs(pulse)*17;tilt=pulse*11}
     else if(k===4||k===11||k===14){tilt=-5+2*pulse}
     else{tilt=6+4*pulse;rise+=pulse*2}
    }
   }
   if(!scene60?.seat)pet.setAttribute('transform','translate('+x+' '+y+') scale('+(scale*u/100)+')');
   body.setAttribute('transform','translate(0 '+(-rise)+') scale('+face+' 1) rotate('+tilt+')');
   pet.dataset.cell=at;pet.dataset.next=next;
   if(talk>0){
    const left=svg.clientWidth*x/1000,top=svg.clientHeight*y/819-(scene60?.seat?(scene60.unit*(seats[using.kind][2]/100+.04)):(rise+[125,115,125,84,84][hero])*u/100)*svg.clientWidth/1000;
    const offset=Math.min(view.clientWidth-bubble.offsetWidth/2-3,Math.max(bubble.offsetWidth/2+3,left-view.scrollLeft));
    bubble.style.left=(offset+view.scrollLeft)+'px';
    bubble.style.top=Math.max(view.scrollTop+bubble.offsetHeight+2,top)+'px';
    bubble.style.visibility=left<view.scrollLeft||left>view.scrollLeft+view.clientWidth||top+35<view.scrollTop?'hidden':'visible'
   }
  }
  function frame(now){
   if(!view.isConnected||!view.closest('dialog')?.open)return;
   const dt=last?Math.min(65,now-last):0;last=now;
   if(!svg.classList.contains('moving')){
    if(animate)elapsed+=dt;say-=dt;talk-=dt;
    if(using){rest-=dt;if(rest<=0)release()}
    if(!using&&!goal&&animate&&usable.length&&(auto-=dt)<=0&&at===next){
     auto=6000;
     const options=usable.filter(o=>o.id!==previous);
     for(const o of mix(options.length?options:usable))if(approach(o))break
    }
    if(goal&&!route.length&&at===next)use();
    if(say<=0&&!goal&&!using){
     const lines=chatter[hero];
     sentence=sentence<0?Math.floor(Math.random()*lines.length):(sentence+1+Math.floor(Math.random()*(lines.length-1)))%lines.length;
     bubble.textContent=lines[sentence];bubble.hidden=false;
     talk=2650;say=7000+Math.random()*4900
    }else if(talk<=0)bubble.hidden=true;
    if(!using&&animate&&pause<=0&&links.get(at).length){
     if(at===next){
      const neighbors=links.get(at),options=neighbors.length>1?neighbors.filter(v=>v!==prev):neighbors;
      next=route.shift()??options[Math.floor(Math.random()*options.length)];
      face=center(next)[0]>center(at)[0]?1:-1
     }
     steps+=dt;
     if(steps>=period){
      prev=at;at=next;steps=0;
      if(Math.random()<.27)pause=450+Math.random()*1050
     }
    }else pause-=dt;
    draw(steps/period)
   }
   requestAnimationFrame(frame)
  }
  draw(0);requestAnimationFrame(frame)
 }

 return {scene,tiles,roam,paths,interactions}
})();
