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
 function scene({n,list,draft,frame,hero,clear,zoom}){
  let items='',cells='';
  const inEdit=!!draft,u=920/n;
  for(let j=0;j<n*n;j++){
   const x=j%n,y=Math.floor(j/n);
   cells+=`<polygon class="tile50" points="${path(x,y,1,1,n)}" data-act="rmCell" data-i="${y*32+x}"/>`
  }
  if(!inEdit&&clear){
   const [x,y]=tile(clear[0]+.5,clear[1]+.5,n);
   items+=`<g pointer-events="none" transform="translate(${x} ${y}) scale(${u/100})">
   <ellipse ry="47" rx="93" fill="#905236"/><ellipse ry="43" rx="90" cy="-5" fill="#1f9294" stroke="#ffd865" stroke-width="5"/>
   <ellipse ry="33" rx="77" cy="-5" fill="#67d3bc" stroke="#fff4a8" stroke-dasharray="8 6" stroke-width="3"/>
   <image href="${asset(hero,1)}" x="-63" y="-126" width="126" height="142" preserveAspectRatio="xMidYMax meet"/></g>`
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
    <g transform="translate(${cx} ${top}) scale(${turn?-1:1} 1)">
     <svg x="${-width/2}" y="${-height}" width="${width}" height="${height}">${pic}</svg>
    </g>
    ${inEdit?'':`<g data-act="rmPick" data-i="${id}" role="button" aria-label="${name}" tabindex="0" pointer-events="all" fill="transparent">
     <polygon points="${path(x,y,w,h,n)}"/>
     <ellipse cx="${cx}" cy="${top-height*.45}" rx="${width*.38}" ry="${height*.42}"/></g>`}</g>`
  };
  list.sort((a,b)=>a.x+a.y+(a.w+a.h)/2-(b.x+b.y+(b.w+b.h)/2));
  items+=list.map(draw).join('');
  if(draft){
   const {x,y,w,h,ok}=draft,c=ok?'#058255':'#bd253b';
   cells+=`<polygon points="${path(x,y,w,h,n)}" stroke="${c}" stroke-width="8" fill="${ok?'#72ffad':'#ff6b79'}" fill-opacity=".8" pointer-events="none"/>`;
   items+=`<g class="ghost50" opacity=".9" pointer-events="none">${draw(draft)}</g>`
  }
  return `<div class="isoViewport ${zoom?'zoomed':''}"><svg class="loft50 ${inEdit?'editing':''}" viewBox="0 0 1000 819" aria-label="共用小屋，${n} 乘 ${n} 格">${shell(n,frame)}${cells}${items}</svg></div>`
 }
 return {scene}
})();
