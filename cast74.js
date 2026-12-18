'use strict';
const royalSpirit=new Image();royalSpirit.src='dragon75.webp';
const spirits76=new Image(),relics76=new Image();
spirits76.src='soul76.webp';relics76.src='relics48.webp';
// Coordinates follow the two actors. The skill preview calls this same renderer.
function cast74(cv,k,n,armed,ms,box,alive=()=>true){
 const ctx=cv.getContext('2d'),start=performance.now(),stamp=cv.stamp=Symbol();
 const [x,y,u,v]=box||[294,206,623,211],length=Math.max(1,u-x),angle=Math.atan2(v-y,length),size=Math.hypot(length,v-y)/390;
 const pi=Math.PI,tau=2*pi,clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>1-(1-clamp(t))**3;
 const [dark,mid,light]=[['#073694','#0496ff','#8affff'],['#402179','#888dff','#ffeaa0'],['#025340','#30c66d','#d6ff71'],['#74230a','#ea8119','#ffe698'],['#980c4b','#ff4d16','#ffdf49']][k];
 const gold=n===4?'#ffd76c':light;
 const col=(a,b,c,r)=>{const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,a);g.addColorStop(.44,b);g.addColorStop(1,c);return g};
 const at=(x,y,r,fn)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);fn();ctx.restore()};
 const oval=(x,y,w,h,c,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(0,w),Math.max(0,h),r,0,tau);ctx.fillStyle=c;ctx.fill()};
 const aura=(x,y,w,h,c)=>at(x,y,0,()=>{ctx.scale(1,Math.max(.01,h/w));oval(0,0,w,w,col('#ffffffdc',c+'9c',c+'00',w))});
 const stroke=(w,c)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()};
 const line=(pts,w,c)=>{ctx.beginPath();ctx.moveTo(...pts[0]);pts.slice(1).forEach(a=>ctx.lineTo(...a));stroke(w,c)};
 const poly=(p,c)=>{ctx.beginPath();p.forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 const ring=(x,y,rx,ry,w,c,rot=0,from=0,span=tau)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,from,from+span);stroke(w,c)};
 function regal(t){
  const launch=clamp((t-.12)/.46),speed=launch*launch*(3-2*launch),hit=clamp((t-.55)/.45);
  const head=90+343*speed,alt=[-34,0,-50,32,-76][k]*Math.sin(pi*speed);
  const palette=['#38dfff','#d1b9ff','#76ed9e','#ffd76c','#ff673b'];
  const fade=alpha=>ctx.globalAlpha*=clamp(alpha);
  const slash=(x,y,rotation,progress)=>{
   at(x,y,rotation,()=>{
    ctx.save();fade((1-progress)*2);
    for(const [radius,width,tint] of [[195,32,'#ffb02c52'],[195,17,'#ffbb39'],[196,7,'#fff9ca'],[209,2,'white']]){
     const arc=Math.min(1,progress*3)*1.94;
     ring(-188,0,radius,radius, width*(1-progress*.5),tint,0,-1+progress*.28,arc)
    }
    ctx.restore()
   })
  };
  ctx.save();
  fade((.39-t)*6);fade(t*9);
  spirit(k,87+77*t,-17,0,224);
  ctx.restore();
  ctx.save();fade((.46-t)*4);
  aura(36,4,95,95,mid);
  const r=65+33*Math.sin(pi*t*2);
  for(let i=0;i<5;i++){
   const theta=t*9+i*tau/5;
   ring(36,4,r,r,3,gold,0,theta+.12,tau/5-.24);
   at(36+Math.cos(theta)*r,4+Math.sin(theta)*r,theta,()=>{
    poly([[-14,0],[0,-11],[14,0],[0,11]],'#ffec86');
    poly([[-9,0],[0,-8],[9,0],[0,8]],palette[i]);line([[-4,0],[0,-4],[5,0]],2,'white')
   })
  }
  ctx.restore();
  ctx.save();fade((t-.095)*8);fade((.73-t)*7);
  for(let j=0;j<5;j++){
   const pts=Array.from({length:29},(_,m)=>{
    const z=m/28,a=t*13+j*tau/5+z*4;
    return [z*head,(1-z)*Math.sin(a)*87+z*alt+12*Math.sin(pi*z)]
   });
   line(pts,10,'#ffc14245');line(pts,j===k?5:2.3,j===k?light:'#ffed96')
  }
  at(head,alt,Math.sin((speed-.44)*pi)*.14,()=>{
   const width=armed?412:448;
   aura(-98,2,161,87,'#ffb526');
   if(royalSpirit.naturalWidth)ctx.drawImage(royalSpirit,-width,-width/3,width,width*2/3);
   else ring(-100,0,70,65,9,gold);
   ctx.globalCompositeOperation='screen';aura(-40,14,48,34,'#ffc83b')
  });
  ctx.restore();
  if(armed&&t>.35&&t<.8){
   const p=clamp((t-.36)/.34),s=p*p*(3-2*p);
   ctx.save();fade((t-.35)*10);fade((.8-t)*7);
   at(166+83*s,-58+70*s,-1.27+2.16*s,()=>{
    aura(100,0,212,50,'#ffc039');
    if(kingBlade.naturalWidth)ctx.drawImage(kingBlade,-70,-56,334,112)
   });
   ctx.restore()
  }
  if(t>.49)slash(380,0,-.65,clamp((t-.49)/.42));
  if(armed&&t>.56)slash(397,0,.82,clamp((t-.56)/.4));
  if(hit>0){
   const rad=145*ease(hit);
   ctx.save();ctx.globalCompositeOperation='screen';
   aura(390,0,165*(1-hit)+1,141*(1-hit)+1,gold);
   ring(390,0,rad,rad,5*(1-hit),light);
   for(let i=0;i<39;i++)at(390,0,i*2.4,()=>{
    const d=rad*(.43+(i*61%100)/107);
    oval(d,(i%3-1)*6,(1-hit)*(8+i%20),2.3,i%4===0?light:'#ffe9a5')
   });
   ctx.restore()
  }
 }
 // Local coordinates: launch at 0, target at 390. Contact coincides with animateTurn at 57%.
 const white='#fffdf2',sin=Math.sin,cos=Math.cos;
 const fade=a=>ctx.globalAlpha*=clamp(a);
 const ramp=(x,l,h)=>clamp((x-l)/(h-l));
 const sample=(f,num=31)=>Array.from({length:num},(_,i)=>f(i/(num-1)));
 const ink=(pts,w,c=mid,h=light)=>{
  line(pts,w*1.45,dark+'88');line(pts,w,c);line(pts,w*.54,h);line(pts,w*.17,white)
 };
 function relic(index,x,y,r,d,mirror=false){
  if(!relics76.naturalWidth)return;
  at(x,y,r,()=>{
   if(mirror)ctx.scale(-1,1);
   ctx.drawImage(relics76,192*(index%4)+2,192*Math.floor(index/4)+2,188,188,-d/2,-d/2,d,d)
  })
 }
 function spirit(index,x,y,r,w){
  if(!spirits76.naturalWidth)return;
  const [sx,sy,sw,sh]=[[0,21,603,350],[620,20,634,356],[0,396,617,399],[620,424,634,360],[0,819,632,393],[630,814,624,395]][index];
  const scale=spirits76.naturalWidth/1254,h=w*sh/sw;
  at(x,y,r,()=>ctx.drawImage(spirits76,sx*scale,sy*scale,sw*scale,sh*scale,-w/2,-h/2,w,h))
 }
 function leaf(x,y,r,d){
  at(x,y,r,()=>{
   ctx.scale(d,d);
   ctx.beginPath();ctx.moveTo(-28,0);ctx.quadraticCurveTo(-7,-27,28,0);ctx.quadraticCurveTo(-7,26,-28,0);ctx.fillStyle='#18be56';ctx.fill();stroke(2,'#075944');
   ctx.beginPath();ctx.moveTo(-28,0);ctx.quadraticCurveTo(-7,-24,28,0);ctx.fillStyle='#b2fb4c';ctx.fill();
   line([[-23,0],[17,0]],2,'#faffc5')
  })
 }
 function crystal(x,y,r,w,h){
  at(x,y,r,()=>{
   const a=[0,-h],b=[w,-h*.39],c=[w*.55,0],d=[-w*.76,0],e=[-w,-h*.67],f=[-w*.14,-h*.51];
   poly([a,b,c,d,e],dark);poly([a,b,f],'#ffe688');poly([a,f,e],'#ffa10c');poly([d,e,f],'#b94900');poly([d,f,c],'#ff7b0d');
   line([e,a,b],3,'#fff5af');line([a,f,d],2,'#ffd53b')
  })
 }
 function bubble(x,y,r){
  at(x,y,0,()=>{
   oval(0,0,r,r,col('#c2ffff6e','#40d8ffab','#0579e8',r));
   ring(0,0,r,r,2,light);ring(0,0,r*.76,r*.76,Math.max(2,r*.12),white,0,-2.8,1.3);
   oval(r*.42,r*.49,r*.28,r*.13,light,-.6)
  })
 }
 function bolt(x,y,u,v,seed){
  ink(sample(f=>[x+(u-x)*f,y+(v-y)*f+sin(pi*f)*sin(f*54+seed)*23],17),9,'#7532ed','#f7ecff')
 }
 // Paired quadratic curves create a pointed slash with a hot leading edge.
 function cut(x,y,r,d,c=mid,h=light){
  at(x,y,r,()=>{
   ctx.scale(d,d);
   for(const [w,color] of [[59,dark+'af'],[51,c],[30,h],[13,white]]){
    ctx.beginPath();ctx.moveTo(-77,-126);ctx.quadraticCurveTo(125,0,-77,126);
    ctx.quadraticCurveTo(125-w,0,-77,-126);ctx.fillStyle=color;ctx.fill()
   }
  })
 }
 function ember(x,y,r,d){
  at(x,y,r,()=>{
   ctx.scale(d,d);
   for(const [sz,c] of [[1,'#c41324'],[.82,'#ff6814'],[.54,'#ffcf24'],[.32,white]]){
    ctx.save();ctx.scale(sz,sz);ctx.beginPath();ctx.moveTo(-92,0);
    ctx.bezierCurveTo(-37,6,-5,-54,22,-7);ctx.bezierCurveTo(38,34,-43,21,-92,0);
    ctx.fillStyle=c;ctx.fill();ctx.restore()
   }
  })
 }
 function debris(t,force){
  for(let j=0;j<25;j++){
   const a=j*2.4,d=(57+(j*47%108))*force*ease(t),x=390+d*cos(a),y=d*sin(a)*.78+60*t*t;
   const s=(1-t)*(.29+(j%6)*.085);
   if(k===0)bubble(x,y,16*s);
   if(k===1)at(x,y,a,()=>poly([[-69*s,0],[0,-5*s],[18*s,0],[0,5*s]],j%2?light:white));
   if(k===2)leaf(x,y,a+t*8,s);
   if(k===3)crystal(x,y,a+4*t,12*s,35*s);
   if(k===4)ember(x,y,a,s*.59)
  }
 }
 function pillars(t,count,h){
  for(let j=0;j<count;j++){
   const f=(j+1)/count,v=ease((t-f+.19)/.19);
   if(v)crystal(f*390,90+12*sin(j*5),.32+.24*sin(j*9),36+12*f,(h*(.38+.62*f)+27*sin(j*2))*v)
  }
 }
 function vine(x,y,span,amp,t){
  const path=f=>[x*f,y*f+sin(pi*f)*(span+amp*sin(f*8-t*11))];
  ink(sample(path),16,'#036132','#8fe437');
  for(let j=1;j<=5;j++)leaf(...path(j/6),j%2?-.8:.72,.55+sin(j+t*8)*.22)
 }
 function gears(x,y,r,t){
  at(x,y,t*9,()=>{
   ring(0,0,r,r,13,'#37276b');ring(0,0,r,r,8,'#fdd76b');ring(0,0,r*.7,r*.7,3,white);
   for(let i=0;i<8;i++)at(0,0,i*pi/4,()=>{
    poly([[0,0],[r,-r*.18],[r*1.41,r*.32],[r*.86,r*.18]],'#482886');
    poly([[r,-r*.16],[r*1.4,r*.31],[r*.85,0]],'#fff1a6')
   });
   aura(0,0,r*.78,r*.78,'#7d59ff')
  })
 }
 function jets(x,y,arc,w,t){
  const path=f=>[x*f,y*f+arc*4*f*(1-f)];
  ink(sample(path),w,'#007be2','#49e5ff');
  for(let j=0;j<12;j++){
   const f=(j/12+t*2)%1,[a,b]=path(f);
   bubble(a,b+(j%2?1:-1)*(w*.42+13*sin(j+t*15)),3+j%6)
  }
 }
 function hatchling(t,p,x,arch){
  if(k===0){
   if(!armed){
    for(let j=0;j<5;j++){
     const f=Math.max(.01,p-j*.09);
     bubble(390*f,-83*sin(pi*f)+17*sin(j*3.7),41-j*7)
    }
   }else{
    jets(x,0,0,19,t);
    for(let j=0;j<4;j++){
     const d=x-j*48;if(d<0)continue;
     const r=68-j*11;
     for(let l=0;l<3;l++)ring(d,0,r*.58,r,9-l*3,['#0367c3',light,white][l],-.28,t*16+l*2,4.2)
    }
    bubble(x,0,30)
   }
  }else if(k===1){
   for(const j of [-1,1,0]){
    const y=j*(54-35*p)+arch*.4;
    if(armed)bolt(0,j*17,x,y,t*20+j);
    at(x,y,-j*.22,()=>{
     const len=armed?166:89;
     poly([[-len,-18],[14,0],[-len,18],[-len*.68,0]],'#48387a');
     poly([[-len,-15],[14,0],[-len*.7,0]],'#fff6bb');
     poly([[-len*.7,0],[14,0],[-len,15]],armed?'#ffab14':'#a4bfff');
     if(armed)ring(-len*.72,0,11,26,5,light)
    })
   }
   if(armed)gears(x-104,arch*.4,58,t)
  }else if(k===2){
   if(!armed)vine(x,0,0,42,t);
   else for(let i=0;i<3;i++){
    const r=t*11+i*tau/3,dy=sin(r)*66*(1-p*.68);
    const a=x+cos(r)*25;
    ink(sample(f=>[f*a,dy*f+sin(pi*f)*(i-1)*60]),7);
    at(a,dy,r,()=>{for(let j=0;j<4;j++)leaf(24*cos(j*pi/2),24*sin(j*pi/2),j*pi/2,.96);aura(0,0,28,28,light)})
   }
  }else if(k===3){
   if(!armed)pillars(p,5,135);
   else at(x,arch*.64,t*13,()=>{
    oval(0,0,53,53,col('#fff05c',mid,dark,54));
    for(let j=0;j<10;j++)at(0,0,j*tau/10,()=>crystal(0,-31,.14,21,40+j%2*15));
    ring(0,0,38,38,4,light);aura(0,0,29,29,mid)
   })
  }else{
   if(!armed)for(const j of [-1,0,1])ember(x-Math.abs(j)*27,j*54*sin(pi*p),j*cos(pi*p)*.53,1.25);
   else{
    for(let j=0;j<2;j++){
     const s=j?1:-1;
     ink(sample(f=>[x*f,s*63*sin(f*p*2*pi)]),13);
     ember(x,s*63*sin(p*2*pi),s*.77*cos(p*2*pi),1.6)
    }
    if(t>.43)cut(x,0,t*11,1)
   }
  }
 }
 function vehicle(t,p,x,arch){
  if(k===0){
   if(!armed){
    jets(x,arch,-95*p*p,22,t);
    bubble(x,arch,24)
   }else{
    jets(x,0,0,53,t);
    for(const side of [-1,1]){
     const path=sample(f=>[x*f,side*sin(f*11*p-t*14)*39]);
     ink(path,10,'#0655e0',light)
    }
    relic(0,45,0,0,115,true);
    for(let j=0;j<5;j++){const d=(j*76+t*740)%390;if(d<x)ring(d,0,13,49,3,white,-.23)}
   }
  }else if(k===1){
   const y=armed?0:53-49*p;
   if(!armed){
    for(let j=0;j<5;j++){
     const d=x-56*j;if(d<0)continue;
     crystal(d,78,t*9+j,14,39)
    }
    at(x,y,0,()=>{for(let j=4;j>=1;j--){
     const len=j*24;
     poly([[-len,-j*12],[18-len+24,0],[-len,j*12]],'#463975');
     poly([[-len,-j*11],[42-len,0],[-len,3]],'#fcf3c1');
     ring(-len,0,7,j*11,4,'#afacff',0,t*25+j,pi)
    }})
   }else{
    for(const s of [-1,1]){
     bolt(0,s*31,x,0,t*35+s);
     ink(sample(f=>[x*f,s*53*sin(13*f*p-t*21)]),8,'#935bff',light)
    }
    relic(1,x-38,0,-.74,163,true)
   }
  }else if(k===2){
   if(!armed){
    for(const s of [-1,1])vine(x,0,s*64,20,t);
    for(let i=0;i<3;i++)ring(x-12*i,0,41+i*8,62-i*6,8,i%2?light:'#25862f',t*6+i,0,4.9)
   }else{
    const y=-87+92*ramp(t,.38,.57);
    vine(x,y,-32,19,t);
    relic(2,x,y,0,152);
    for(let s of [-1,1])cut(x+s*51,y+21,s>0?0:pi,.51,'#25c65a',light)
   }
  }else if(k===3){
   if(!armed){
    for(let j=2;j>=0;j--){
     const f=clamp(p-j*.095);
     at(f*390,-(105-j*37)*sin(pi*f),7*t+j,()=>{
      for(let a=0;a<5;a++)at(0,0,a*tau/5,()=>crystal(0,5,0,25-j*4,51-j*7))
     })
    }
   }else{
    pillars(p,7,174);
    relic(3,x-43,10,-.15-.57*p,158,true);
    cut(x,0,-.52,.83)
   }
  }else if(!armed){
   for(let j=-2;j<=2;j++){
    const y=j*(39+18*sin(p*pi))*(1-p);
    const f=Math.max(0,x-109);
    line([[f,y*1.22],[x,y]],8,'#ffab48');
    ember(x,y,-j*.18,.93)
   }
  }else{
   for(let s of [-1,1])ink(sample(f=>[x*f,arch*f+s*57*sin(pi*f)]),18);
   relic(4,x-50,arch,0,177);
   for(let j=-1;j<=1;j++)ember(x,arch+j*16,.5*p,1.13)
  }
 }
 function mecha(t,p,x,arch){
  const y=[arch*.33,0,arch*.54,37*(1-p),arch][k];
  if(k===0){
   if(armed){
    jets(x,0,0,68,t);
    for(let j=0;j<3;j++)ink(sample(f=>[x*f,52*sin(t*17-f*9+j*tau/3)]),9);
    relic(5,48,0,-t*7,163)
   }else{
    for(let j=0;j<6;j++){
     const r=32+j*8,d=x-j*43;
     if(d>0){ring(d,y,17,r,12,'#107de6',-.23);ring(d,y,20,r,5,light,-.23)}
    }
   }
  }else if(k===1){
   if(armed){
    for(const s of [-1,1])bolt(0,53*s,x,0,24*t+s)
   }else{
    for(const s of [-1,1])gears(x-50,57*s,46,s*t);
    gears(x,0,63,t)
   }
  }else if(k===2){
   for(let j=-1;j<2;j++)vine(x,y,j*85,26,t);
   if(!armed)for(let i=0;i<9;i++){
    const a=i*tau/9+t*6;
    leaf(x+cos(a)*60,y+sin(a)*60,a+.95,1.37)
   }
  }else if(k===3){
   pillars(p,6,armed?146:186);
   if(!armed)for(let i=0;i<3;i++){
    const d=x-i*67;
    if(d>0)crystal(d,74,.68,42-i*7,171-31*i)
   }
  }else{
   for(let j=-2;j<=2;j++){
    const h=y+j*40*sin(pi*p);
    ember(x-Math.abs(j)*14,h,.57*p-j*.28,1.56)
   }
   if(!armed)for(const s of [-1,1])cut(x-35,y,s*.86,.82)
  }
  if(!armed)return;
  // The relic opens the path and the summoned partner follows through the point of impact.
  ctx.save();fade((t-.13)*7);fade((.79-t)*7);
  const w=318+34*p,tilt=[-.21,0,-.26,.14,-.52][k]*cos(pi*p);
  const cx=x-w*.35+66*ease((t-.55)*4);
  aura(cx,y,192,84,mid);spirit(k,cx,y,tilt,w);ctx.restore();
  const sweep=ramp(t,.35,.66);
  if(t>.32){
   ctx.save();fade((t-.4)*8);
   if(k===1)relic(6,x+23,21+35*sweep,-.7,128,true);
   if(k===2){
    relic(7,x+31,18+46*sweep,-.49,122,true);
    for(let j=-1;j<2;j++)cut(x+j*26,-83+110*sweep,.34,.61)
   }
   if(k===3)relic(8,x+34,54-12*sweep,-.42+.4*sweep,134);
   if(k===4){
    relic(9,x+23,y+57,-.47+sweep*.82,124);
    for(const s of [-1,1])cut(x,y,s*(1.47-.77*sweep),.91)
   }
   ctx.restore()
  }
 }
 function finale(t){
  const p=ease((t-.48)/.25);
  ctx.save();fade((t-.47)*9);fade((1-t)*4);
  // Each leader leaves a different elemental signature behind the golden dragon.
  if(k===0){
   for(let j=0;j<4;j++){
    ring(387,83-45*j,132*p,36*p,10,'#058df0',-.16,t*12+j,5);
    ring(387,82-45*j,132*p,36*p,5,light,-.16,t*12+j,5)
   }
   for(let i=0;i<12;i++)bubble(390+cos(i*7)*p*112,60-sin(t*3+i)*50-p*90,7+i%5)
  }
  if(k===1){
   for(let j=-1;j<=1;j++)bolt(390+j*126,-144,390+j*24,39*p,t*39+j);
   gears(390,0,94*p,t)
  }
  if(k===2){
   at(390,105,-pi/2,()=>{for(const s of [-1,1])vine(213*p,0,s*91,25,t)});
   for(let j=0;j<10;j++){
    const a=t*3+j*tau/10;
    leaf(390+cos(a)*106*p,sin(a)*101*p,a,1.25)
   }
  }
  if(k===3){
   for(let j=-2;j<=2;j++)crystal(390+j*47,98,j*.24,36,(226-44*Math.abs(j))*p);
   ring(390,86,173*p,37*p,7,light)
  }
  if(k===4)for(let j=0;j<9;j++){
   const a=t*9+j*tau/9;
   ember(390+cos(a)*92*p,sin(a)*92*p,a+1.86,1.38)
  }
  if(armed&&t>.61)cut(379,0,-.78,.99,'#ffb425',white);
  ctx.restore()
 }
 function elemental(t){
  const p=ramp(t,.145,.57),x=p*390,arch=-95*4*p*(1-p),hit=ramp(t,.57,1);
  if(t<.46){
  ctx.save();
  fade((.46-t)*5);
  const r=(29+8*n)*(.53+sin(7*t));
  aura(0,0,r*2,r*2,mid);
  for(let j=0;j<10;j++){
   const a=t*9+j*tau/10;
   at(0,0,a,()=>{
    const d=r+(armed?24:5);
    if(k===0)bubble(d,0,6+j%4);
    if(k===1)line([[d,0],[d+14,-9],[d+17,1]],4,light);
    if(k===2)leaf(d,0,1,.48);
    if(k===3)crystal(d,0,1.6,7,23);
    if(k===4)ember(d,0,2,.42)
   })
  }
  ctx.restore();
  }
  if(t>.145&&t<.81){
   ctx.save();fade((t-.145)*11);fade((.81-t)*5);
   if(n===1)hatchling(t,p,x,arch);
   if(n===2)vehicle(t,p,x,arch);
   if(n===3)mecha(t,p,x,arch);
   ctx.restore()
  }
  if(hit>0){
   const r=ease(hit)*(90+12*n);
   aura(390,0,128*(1-hit)+1,113*(1-hit)+1,mid);
   ring(390,0,r,r*.85,7*(1-hit),light);
   if(armed)cut(390,0,hit*1.9-.9,.66+hit*.42);
   debris(hit,.72+.1*n)
  }
 }
 function frame(now){
  if(cv.stamp!==stamp||!cv.isConnected||!alive())return;
  const t=clamp((now-start)/ms);
  ctx.clearRect(0,0,cv.width,cv.height);
  if(t>=1){if(box)cv.remove();return}
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);ctx.lineCap='round';ctx.lineJoin='round';
  ctx.globalAlpha=clamp(t*10)*clamp((1-t)*4);
  ctx.save();fade(.59*sin(pi*t));ctx.scale(1,.46);
  const shade=ctx.createRadialGradient(208,0,12,208,0,317);
  shade.addColorStop(0,'#081124');shade.addColorStop(.69,'#061231bb');shade.addColorStop(1,'#09153700');
  oval(208,0,317,317,shade);ctx.restore();
  if(n===4){regal(t);finale(t)}else elemental(t);
  ctx.restore();requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}

