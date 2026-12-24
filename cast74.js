'use strict';
// The same art, timing and weapon anchors drive the book and actual battles.
const paint77=src=>{const img=new Image();img.src=src;return img};
const spirits76=paint77('soul76.webp'),royalSpirit=paint77('dragon75.webp'),relics76=paint77('relics48.webp'),atlas77=paint77('fx77.webp');
const cells77=[
 [[19,13,267,235],[300,62,363,153],[679,10,333,239]],
 [[21,257,262,234],[294,285,369,168],[675,255,335,235]],
 [[20,500,263,233],[294,537,371,167],[675,494,336,237]],
 [[23,739,257,240],[292,772,370,156],[670,731,338,247]],
 [[20,988,262,245],[292,1016,371,162],[670,980,339,256]],
 [[20,1242,261,250],[290,1277,374,180],[668,1239,343,269]]
];
const spiritCells77=[[0,21,603,350],[620,20,634,356],[0,396,617,399],[620,424,634,360],[0,819,632,393]];
const titles87=[['鯨鯊雙潮炮','飛碟雙雷鑽','螳螂翠刃夾','晶龜裂地波','鳳凰流星翼'],['日輪海嘯','日輪雷暴','日輪森之爪','日輪山崩','日輪焰翼斬']];
function legend87(i,n,on,wear=data.prizes86?.wear||[]){
 return n===2&&on&&wear.includes(4)?titles87[0][i]:n===3&&wear.includes(5)?titles87[1][i]:''
}
let sun87,wing87,spear87;
function cast74(cv,k,n,armed,ms,box,alive=()=>true,exclusive=box&&legend87(k,n,armed)){
 if(exclusive){sun87??=paint77(dawn86[6]);wing87??=paint77(core86[6]);spear87??=paint77(armed86[6]);cv.dataset.legend=exclusive}
 score77(k,n,armed,ms,!!box);
 const c=cv.getContext('2d'),start=performance.now(),stamp=cv.stamp=Symbol(),royal=n===4;
 const [x,y,u,v]=box||[300,204,619,202],angle=Math.atan2(v-y,u-x),unit=Math.hypot(u-x,v-y)/390;
 const {PI:pi,cos,sin}=Math,clamp=x=>Math.min(1,Math.max(0,x)),out=x=>1-(1-clamp(x))**3;
 const span=(t,a,b)=>clamp((t-a)/(b-a)),windowAt=(t,a,b,r=.08)=>span(t,a,a+r)*span(t,b,b-r);
 const hues=['#029fff','#9935ff','#2eeb49','#ff9114','#ff3d0b','#ffc229'];
 const highlights=['#a5ffff','#efc9ff','#daff96','#fff296','#ffe75b','#fff4aa'];
 const row=royal?5:k;
 const place=(a,b,r,opacity,draw)=>{
  if(opacity<=0)return;
  c.save();c.translate(a,b);c.rotate(r);c.globalAlpha*=clamp(opacity);draw();c.restore()
 };
 function glow(x,y,w,h,color=row,alpha=1){
  if(w<1||h<1)return;
  place(x,y,0,alpha,()=>{
   c.scale(w,h);c.globalCompositeOperation='screen';
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,'#ffffeb');g.addColorStop(.18,highlights[color]);g.addColorStop(.52,hues[color]+'99');g.addColorStop(1,hues[color]+'00');
   c.fillStyle=g;c.fillRect(-1,-1,2,2)
  })
 }
 function image(img,cell,x,y,r,w,h,alpha=1){
  if(!img.naturalWidth||w<=0||h<=0)return;
  place(x,y,r,alpha,()=>c.drawImage(img,...cell,-w/2,-h/2,w,h))
 }
 function fx(id,x,y,r,w,h,opacity=1,i=row){
  if(!atlas77.naturalWidth){glow(x,y,w*.48,h*.48,i,opacity);return}
  image(atlas77,cells77[i][id],x,y,r,w,h,opacity)
 }
 // Tapered streaks inherit the shot's direction. No flat symbols on the character.
 function streak(x,y,r,w,h,col,a){
  place(x,y,r,a,()=>{
   const g=c.createLinearGradient(-w,0,0,0);
   g.addColorStop(0,col+'00');g.addColorStop(.65,col+'aa');g.addColorStop(1,'#ffffe6');
   c.fillStyle=g;c.beginPath();c.moveTo(-w,0);c.lineTo(-h,-h);c.lineTo(0,0);c.lineTo(-h,h);c.fill()
  })
 }
 function charge(t){
  const wind=windowAt(t,0,.41,.14),b=out(t/.28),d=b*(armed?166:121);
  if(!wind)return;
  glow(12,0,d,d,row,wind*.86);
  for(let j=0;j<13;j++){
   const a=j*2.4+t*3,dist=116*(1-(t*3.2+j*.618)%1);
   streak(12+cos(a)*dist,sin(a)*dist,a+pi,14+j%3*10,1.7,highlights[row],wind)
  }
  fx(0,12,0,t*8,d,d,wind);
  glow(12,0,170,11,row,wind*b)
 }
 function shoot(t,delay,bend,size,shape=1,cycles=0,tilt=0){
  const a=.20+delay,b=.57+delay,p=span(t,a,b),opacity=windowAt(t,a-.025,b+.135,.083);
  if(!opacity)return;
  const arc=s=>bend*(cycles?sin(s*cycles*pi):4*s*(1-s));
  const x=390*p,y=arc(p),r=Math.atan2(y-arc(p-.03),11.7)+tilt;
  const w=size*(.5+.5*out(p*2.6)),h=w*(shape===0?.96:.41);
  const cx=x-cos(r)*w*(shape?.34:0),cy=y-sin(r)*w*(shape?.34:0);
  place(cx,cy,r,opacity,()=>{
   streak(-18,0,0,Math.min(x*.56,145),h*.31,hues[k],.85);
   glow(0,0,w*.81,h*.91,k,.82);
   fx(shape,0,0,shape===0?t*(k%2?-9:9):0,w,h,1,k);
   if(shape)glow(w*.42,0,w*.14,h*.38,k,.87)
  })
 }
 function lance(t,bend,w,swing=0){
  // Curved stream of textured energy with overlapping segments, twisting around a white core.
  const p=span(t,.175,.57),on=windowAt(t,.17,.735,.12);if(!on)return;
  for(let j=0;j<=9;j++){
   const f=(j+1)*p/10,theta=f*pi;
   const y=sin(theta)*(bend+swing*sin(f*10-t*21)),size=(.36+.64*out(p*1.8))*(1+.11*sin(j*2-t*23));
   fx(1,390*f-28,y,cos(theta)*bend*.007,137*size,w*size,on*(.54+.05*j),k)
  }
  glow(390*p,0,64,29,k,on)
 }
 function quake(t,up){
  for(let j=0;j<6;j++){
   const p=span(t,.18+j*.067,.31+j*.067);
   if(!p)continue;
   const x=101+57*j,h=out(p)*(81+18*j),alpha=windowAt(t,.18+j*.067,.55+j*.065);
   fx(1,x,85-h*.43,up?-.99:-1.49+.12*sin(j*3),h,73+j*8,alpha,3);
   fx(2,x,78,t*.4,117,52,alpha,3)
  }
 }
 function sweep(t,delay,side,id=k){
  const p=span(t,.34+delay,.70+delay),fade=windowAt(t,.34+delay,.81+delay,.13);
  if(!fade)return;
  place(357,0,side*.61,fade,()=>{
   for(let i=9;i>=0;i--){
    const f=p-i*.051;
    if(f<0)continue;
    const a=-1.41+2.62*f;
    fx(1,cos(a)*149-110,side*sin(a)*147,side*(a+pi/2),117,46-i*3,1-i*.091,id)
   }
  })
 }
 function basic(t){
  if(k===0){
   if(armed){lance(t,0,73,16);for(let i=0;i<3;i++)shoot(t,i*.05,0,95-i*15,0)}
   else for(let i=2;i>=0;i--)shoot(t,i*.053,-88+i*22,106-21*i,0)
  }
  if(k===1){
   for(let i=-1;i<=1;i++)shoot(t,.045*Math.abs(i),i*(armed?91:46),armed?204:139);
   if(armed)lance(t,0,69,14)
  }
  if(k===2){
   if(armed)for(let j=-1;j<=1;j++)shoot(t,.035*Math.abs(j),j*73,104,0,2);
   else lance(t,-14,75,42)
  }
  if(k===3){
   if(armed)shoot(t,0,-66,165,0);else quake(t,false)
  }
  if(k===4){
   for(const s of [-1,1])shoot(t,0,s*68,armed?212:137,1,armed?2:1);
   if(armed)sweep(t,.04,-1);else shoot(t,.055,0,159)
  }
 }
 function machine(t){
  if(k===0){
   if(!armed){lance(t,-101,94);shoot(t,0,-101,166)}
   else{
    lance(t,0,124,9);
    for(const j of [-1,1])shoot(t,.018,j*51,205,1,2)
   }
  }
  if(k===1){
   if(armed){
    lance(t,0,113,5);shoot(t,0,0,290);
    for(let i=0;i<4;i++){
     const p=span(t,.2+i*.042,.57+i*.042);
     fx(0,365*p,0,t*2,41,134-13*i,windowAt(t,.2+i*.042,.69+i*.042)*.87)
    }
   }else{
    for(let i=0;i<5;i++){
     const a=.20+i*.074;
     fx(2,75+i*66,62,0,136,84,windowAt(t,a,a+.185))
    }
    shoot(t,0,51,202)
   }
  }
  if(k===2){
   if(!armed){for(const j of [-1,1])lance(t,j*57,66,19)}
   else{
    for(const s of [-1,1]){shoot(t,.02,s*106,192);sweep(t,0,s)}
   }
  }
  if(k===3){
   if(!armed)for(let j=0;j<3;j++)shoot(t,j*.051,-112+j*36,100-j*15,0);
   else{quake(t,true);sweep(t,0,-1)}
  }
  if(k===4){
   if(!armed)for(let j=0;j<5;j++)shoot(t,.027*j,-132+30*j,146);
   else{lance(t,-90,106);shoot(t,0,-90,244);sweep(t,.025,1)}
  }
 }
 function robot(t){
  if(!armed){
   if(k===0){lance(t,0,125);for(let j=0;j<3;j++)shoot(t,.053*j,0,125,0)}
   if(k===1)for(let j=-1;j<=1;j++)shoot(t,.042*(j+1),j*85,141,0);
   if(k===2){lance(t,0,114,26);for(const s of [-1,1])shoot(t,.027,s*81,190,1,2)}
   if(k===3){quake(t,true);shoot(t,.03,14,231)}
   if(k===4){for(const s of [-1,1]){lance(t,56*s,80);sweep(t,s===1?.04:0,s)}}
   return
  }
  // Each summoned beast gets a distinct path. Draw the head above the wake and keep its face clear.
  const p=span(t,.18,.57),v=p*p*(2-p),a=windowAt(t,.12,.718,.13);
  const bend=[-42,0,-69,32,-89][k],w=288+92*out(p/.74);
  const x=-25+291*v+91*out((t-.57)*6),y=sin(v*pi)*bend+[0,0,11,17,0][k];
  if(a){
   const crop=spiritCells77[k].map(z=>z*spirits76.naturalWidth/1254);
   const r=cos(pi*v)*bend*.005;
   for(let j=-1;j<=1;j++)fx(1,x-118,y+j*36,r-j*.14,266,84,a*.68);
   glow(x,y,224,123,k,a);
   image(spirits76,crop,x,y,r,w,w*spiritCells77[k][3]/spiritCells77[k][2],a)
  }
  if(k===0&&t>.49)lance(t,0,119,11);
  if(k===1&&t>.512)shoot(t,.097,32,222);
  if(k===2)for(let j=0;j<3;j++)sweep(t,.098+j*.039,-1);
  if(k===3)for(let j=-1;j<=1;j++)fx(1,384+54*j,21,-pi/2+j*.39,236*out((t-.49)*6),99,windowAt(t,.5,.84));
  if(k===4)for(const s of [-1,1])sweep(t,.085,s)
 }
 function king(t){
  const p=span(t,.11,.565),a=windowAt(t,.08,.704,.132);
  const rise=[-52,0,-74,32,-87][k],x=22+225*p+102*out((t-.545)*6),y=rise*sin(pi*p);
  if(a){
   fx(1,x-101,y,0,365,157,a*.85,k);
   glow(x,y,236,122,5,a);
   image(royalSpirit,[0,0,royalSpirit.naturalWidth,royalSpirit.naturalHeight],x,y,.12*cos(pi*p),427,285,a)
  }
  if(armed){
   const f=span(t,.343,.678),rot=-1.38+2.41*f*f;
   place(164+110*f,-16,rot,windowAt(t,.325,.736,.09),()=>{
    glow(92,0,220,64,k,.96);
    image(kingBlade,[0,0,kingBlade.naturalWidth,kingBlade.naturalHeight],97,0,0,385,129)
   });
   sweep(t,.063,1,5)
  }
  if(t>.47){
   if(k===0)for(let j=0;j<3;j++)fx(0,384,78-63*j,t*.19,225,78,windowAt(t,.47+.04*j,.91),k);
   if(k===1||k===4)for(let j=-1;j<2;j++)fx(1,390+68*j,-154+188*out((t-.48-.034*Math.abs(j))*7),pi/2+j*.48,206,84,windowAt(t,.48,.86),k);
   if(k===2)for(let s of [-1,1])sweep(t,.109,s,k);
   if(k===3)for(let j=-1;j<=1;j++)fx(1,390+66*j,87-100*out((t-.49)*7),-pi/2+j*.46,224,89,windowAt(t,.47,.86),k)
  }
 }
 function impact(t){
  if(t<.552)return;
  const p=span(t,.552,1),r=out(p*2.3),d=(220+n*26+(armed?39:0))*r,a=1-span(p,.37,1);
  const id=royal?k:row;
  // A short bright contact, debris following a ballistic arc and a dispersing shock front.
  fx(2,390,0,p*.2,d,d*.85,a,id);
  if(royal)fx(2,390,0,-p*.6,d*.67,d*.59,a*.9,5);
  glow(390,0,180,118,row,1-span(p,0,.45));
  glow(390,0,260,10,5,windowAt(p,0,.4));
  for(let j=0;j<22;j++){
   const theta=2.4*j,travel=(110+((j*59)%128))*out(p),x=390+travel*cos(theta),y=travel*sin(theta)*.8+p*p*71;
   streak(x,y,theta,(1-p)*(16+j%6*10),2+j%4,highlights[id],a)
  }
 }
 // Collectible casts share the combat coordinate system and impact frame.
 function legend(t){
  const mech=n===3,p=span(t,.185,.565),travel=390*p;
  const crest=(img,x,y,r,size,a)=>image(img,[0,0,img.naturalWidth,img.naturalHeight],x,y,r,size,size,a);
  const shine=windowAt(t,.025,.68,.13);
  crest(mech?sun87:wing87,12,0,mech?t*4:0,(mech?198:112)*out(t*5),shine);
  if(mech){
   const radius=armed?96:65;
   // Converging sun lances bank toward the impact point.
   for(const s of [-1,1]){
    const arc=radius*sin(p*pi)*s,theta=Math.atan2(radius*pi*cos(p*pi)*s,390);
    streak(travel,arc,theta,135,19,highlights[k],shine);
    crest(spear87,travel,arc,theta+pi/2,armed?83:54,windowAt(t,.18,.62))
   }
   crest(sun87,390,0,-t*5,240*out(span(t,.34,.72)),windowAt(t,.34,.97,.14))
  }
  if(k===0){
   for(const s of [-1,1])lance(t,s*(mech?52:25),mech?55:36,12);
   for(let j=0;j<4;j++)shoot(t,j*.026,(j%2?-1:1)*42,48,0,2)
  }else if(k===1){
   for(const s of [-1,1])for(let i=0;i<14;i++){
    const f=i*p/13,phase=15*f-25*t,x=f*390,y=s*sin(phase)*(18+30*sin(f*pi));
    fx(1,x,y,s*cos(phase)*.7,85,26,shine*(.37+.63*i/13))
   }
   shoot(t,0,0,mech?210:138)
  }else if(k===2){
   for(const s of [-1,1]){
    shoot(t,0,80*s,105,0);sweep(t,0,s);
    for(let j=1;j<10;j++)fx(1,39*j,s*78*sin(j*pi/10),s*cos(j*pi/10),76,31,windowAt(t,j*.033,.68))
   }
  }else if(k===3){
   quake(t,true);
   for(let j=0;j<6;j++){
    const z=span(t,.16+j*.047,.35+j*.047);
    fx(1,60+j*63,86-70*z,-1.18,175*z,78,windowAt(t,.15+j*.047,.8,.12))
   }
   shoot(t,0,-99,137,0)
  }else{
   for(const s of [-1,1]){
    for(let j=0;j<6;j++)fx(1,travel-17*j,s*(19+j*12)*sin(pi*p),-s*(.23+j*.11),132-j*9,44,windowAt(t,.16,.61));
    sweep(t,.02,s)
   }
   lance(t,0,54)
  }
  if(!mech)crest(wing87,travel,0,0,72,windowAt(t,.17,.59));
  const hit=span(t,.55,.9);
  for(let j=0;j<12;j++){
   const a=j*pi/6+t*.5,d=out(hit)*149;
   streak(390+d*cos(a),d*sin(a),a,50,8,'#ffc254',sin(hit*pi))
  }
 }

 function frame(now){
  if(cv.stamp!==stamp||!cv.isConnected||!alive())return;
  const t=clamp((now-start)/ms);
  c.clearRect(0,0,cv.width,cv.height);
  if(t>=1){if(box)cv.remove();return}
  c.save();c.translate(x,y);c.rotate(angle);c.scale(unit,unit);
  place(197,0,0,.62*windowAt(t,0,.98,.17),()=>{
   c.scale(1,.52);const g=c.createRadialGradient(0,0,0,0,0,343);
   g.addColorStop(0,'#071332');g.addColorStop(.6,'#121832ce');g.addColorStop(1,'#0b1e3400');
   c.fillStyle=g;c.fillRect(-344,-344,688,688)
  });
  charge(t);
  if(t>.19&&t<.61)for(let j=0;j<12;j++){
   const dx=(t*950+101*j)%458,dy=(j%2?1:-1)*(47+(j*47)%55);
   streak(dx,dy,0,29+3*j,1.3,highlights[row],.47*windowAt(t,.19,.61))
  }
  if(exclusive)legend(t);else [null,basic,machine,robot,king][n](t);
  impact(t);
  c.restore();requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}


// The building rush and the impact use the same clock as the atlas.
// Keep the centre of the voice band clear and duck the mix under lesson audio.
let stopRush77=()=>{},noise77;
function score77(k,n,armed,ms,inBattle){
 stopRush77();
 if(!data.effects||!voiceReady||document.hidden)return;
 try{
  ctx=ctx||new AudioContext();ctx.resume();
  const t=ctx.currentTime+.008,span=ms/1000,impact=t+span*.56;
  const bus=ctx.createGain(),sources=[];
  bus.gain.value=(inBattle&&data.voice ? .32:.67)*(1+.05*n+(armed ? .12:0));
  bus.connect(ctx.destination);
  stopRush77=()=>{
   bus.disconnect();for(const src of sources)src.stop();stopRush77=()=>{}
  };
  if(!noise77){
   noise77=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
   const pcm=noise77.getChannelData(0);
   for(let j=0;j<pcm.length;j++)pcm[j]=Math.random()*2-1
  }
  function cue(at,from,to,len,gain,type){
   const src=type?ctx.createOscillator():ctx.createBufferSource(),amp=ctx.createGain();
   let pitch;
   if(type){src.type=type;pitch=src.frequency;src.connect(amp)}
   else{
    const f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=.85;pitch=f.frequency;
    src.buffer=noise77;src.connect(f);f.connect(amp)
   }
   pitch.setValueAtTime(from,at);pitch.exponentialRampToValueAtTime(to,at+len);
   amp.gain.setValueAtTime(.0001,at);amp.gain.exponentialRampToValueAtTime(gain,at+Math.min(.016,len*.15));
   amp.gain.exponentialRampToValueAtTime(.0001,at+len);
   amp.connect(bus);sources.push(src);src.start(at);src.stop(at+len)
  }
  const [lo,hi,tone]=[[240,1420,320],[680,4560,890],[180,2360,497],[78,590,115],[350,3250,208]][k];
  cue(t+span*.24,lo,hi,span*.32,.17);
  cue(t+span*.44,hi,lo,span*.19,.24);
  cue(impact,hi,lo,.3,.28);
  cue(impact,n===4?180:140,52,.32,.18,'sine');
  for(let j=0;j<3;j++){
   const f=tone*[1,1.5,2][j];
   cue(impact+j*.045,f,k===0?f*2:k===1?f*.98:k===2?f*.62:f*.28,.12+.07*n,.043,k===1?'sine':'triangle')
  }
  if(n===4)for(const f of [392,587,784])cue(impact+.04,f,f,.62,.036,'sine')
 }catch{/* Visual playback remains available without Web Audio. */}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopRush77()});

