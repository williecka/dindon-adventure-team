'use strict';
const royalSpirit=new Image();royalSpirit.src='dragon75.webp';
// Coordinates follow the two actors. The skill preview calls this same renderer.
function cast74(cv,k,n,armed,ms,box,alive=()=>true){
 const ctx=cv.getContext('2d'),start=performance.now(),stamp=cv.stamp=Symbol();
 const [x,y,u,v]=box||[246,166,606,179],length=Math.max(1,u-x),angle=Math.atan2(v-y,length),size=Math.hypot(length,v-y)/390;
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
  const head=90+343*speed,alt=-39*Math.sin(pi*speed);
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
  const shade=ctx.createRadialGradient(204,0,12,204,0,306);shade.addColorStop(0,'#091331');shade.addColorStop(.62,'#091331ba');shade.addColorStop(1,'#09133100');
  ctx.fillStyle=shade;fade(.62*clamp(t*8)*clamp((1-t)*4));ctx.scale(1,.48);ctx.fillRect(-110,-310,640,620);ctx.restore();
  ctx.save();fade((.46-t)*4);
  aura(36,4,154,154,'#ffbb32');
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
 function frame(now){
  if(cv.stamp!==stamp||!cv.isConnected||!alive())return;
  const t=clamp((now-start)/ms),p=ease((t-.19)/.39),hit=clamp((t-.55)/.45),a=clamp(t/.1)*clamp((1-t)/.26);
  ctx.clearRect(0,0,cv.width,cv.height);
  if(t>=1){if(box)cv.remove();return}
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=a;
  if(n===4){regal(t);ctx.restore();requestAnimationFrame(frame);return}
  const z=390*p,boost=1+.06*n+(armed?.13:0);
  // Cast wind-up and nested rotating weapon seals
  const r=(27+n*6)*(1+Math.sin(t*pi*1.3)*.5);
  ctx.save();ctx.globalAlpha*=clamp((.59-t)*3.5);
  aura(0,0,100,100,mid);
  for(let j=0;j<(armed?3:1);j++){
   const rr=r+j*10;
   ring(0,0,rr*.57,rr,3,j===1?'white':gold,-.24);
   for(let i=0;i<6;i++){
    const th=t*6*(j===1?-1:1)+i*pi/3;
    ring(0,0,rr*.57+5,rr+7,4,light,-.24,th,.48)
   }
  }
  for(let i=0;i<15;i++){
   const d=95*((i*.38197-t*2+3)%1);
   at(0,0,i*2.4+t,()=>oval(d,0,8,1.7,light))
  }
  ctx.restore();
  if(t>.17){
   ctx.save();ctx.globalAlpha*=clamp((.87-t)*6);ctx.scale(1,boost);
   // Focus the light behind the shot and draw streaks in the weapon's direction.
   ctx.save();ctx.globalCompositeOperation='screen';
   aura(z*.68,0,Math.max(1,z*.72),50+9*n,n===4?'#ffc843':mid);
   ctx.globalAlpha*=.62;for(let i=0;i<18;i++){
    const d=(i*61+t*790)%400,dy=(i%2?1:-1)*(17+(i*29)%58);
    if(d<z)line([[Math.max(0,d-15-i*2),dy],[d,dy*.88]],1+i%3,gold)
   }ctx.restore();
   ctx.shadowColor=mid;ctx.shadowBlur=5;
   if(n===1&&k!==3){
    // Hatchlings carry a single elemental crest. Fitted armor releases a second ring.
    at(z,Math.sin(pi*p)*-37,t*10,()=>{
     aura(0,0,84,84,mid);
     for(let j=0;j<(armed?2:1);j++)ring(0,0,39+j*14,39+j*14,4,light);
     for(let j=0;j<6;j++)at(0,0,j*pi/3,()=>{
      if(k===1){
       poly([[8,0],[34,-16],[53,5],[30,2]],'#7443b6');
       poly([[8,0],[34,-16],[53,5],[32,-6]],'#fff5aa')
      }else if(k===0)ring(0,0,36,36,9,'#c9fcff',0,0,.86);
      else if(k===2){poly([[0,0],[23,-15],[53,0],[22,6]],'#24b94a');line([[0,0],[49,0]],4,light)}
      else {poly([[0,0],[17,-20],[56,-6],[27,0],[18,10]],'#ff6421');oval(24,0,20,4,'#ffe467')}
     });
     aura(0,0,27,27,light)
    });
    for(let i=0;i<24;i++){
     const d=Math.max(0,z-(i*31+t*250)%205),yy=-37*Math.sin(pi*d/390)+Math.sin(i)*16;
     if(d>0)oval(d,yy,3+i%7,3,light,i)
    }
   }else if(k===0){
    const thick=n*5+(armed?15:5);
    for(const [w,c] of [[thick*2.4,'#006cca70'],[thick*1.7,mid],[thick,light],[thick*.48,'#ffffff']])line([[0,0],[z,0]],w,c);
    for(let j=0;j<2;j++){
     const pts=Array.from({length:60},(_,i)=>[z*i/59,Math.sin(i*.14-t*15+j*pi)*thick*.78*Math.sin(pi*i/59)]);
     line(pts,9,'#1475dd');line(pts,5,light);line(pts,2,'white')
    }
    if(n>1)for(let i=0;i<n;i++){const d=(i*89+t*650)%390;if(d<z)ring(d,0,11,thick*1.5,3,'#ddffff',-.24)}
    aura(z,0,68,52,light);
    for(let i=0;i<12;i++){const d=i*17%80;ring(z-d,Math.sin(i+now*.01)*37,5+i%4,4+i%4,2,'white')}
   }else if(k===1){
    const radius=armed?58:35;
    for(let j=0;j<3;j++)line([[0,(j-1)*15],[z,0]],j===1?12:4,j===1?mid:light);
    at(z,0,0,()=>{
     for(let i=6;i>=0;i--){
      const d=-i*16,r=radius*(i+1)/7;
      poly([[d-22,-r],[d+17,0],[d-22,r]],dark);
      const g=ctx.createLinearGradient(0,-r,0,r);['#393470','#c6d5ff','#fff7c6','#9383d1','#292467'].forEach((v,j)=>g.addColorStop(j/4,v));
      poly([[d-19,-r],[d+17,0],[d-19,r]],g);
      ring(d-14,0,7,r,4,light,-.08,t*39+i*.4,pi)
     }
    })
   }else if(k===2){
    for(let j=-1;j<=1;j++){
     const pts=Array.from({length:32},(_,i)=>[z*i/31,(j*56+Math.sin(i*.32+t*10)*23)*Math.sin(pi*i/31)]);
     line(pts,14,dark);line(pts,8,mid);line(pts,2,light);
     for(let i=4;i<30;i+=5)at(...pts[i],j*.85+Math.sin(i+t*10),()=>{
      poly([[0,0],[12,-9],[29,-2],[11,6]],light);poly([[0,0],[29,-2],[11,6]],'#179447')
     })
    }
    for(const sign of [-1,1])at(z,0,sign*(1-p)*.6,()=>{
     ctx.scale(1,sign);
     for(let i=0;i<(armed?3:1);i++){
      const x=-70+23*i;
      ctx.beginPath();ctx.moveTo(x,-28);ctx.quadraticCurveTo(x+78,-91,x+90,-2);ctx.quadraticCurveTo(x+65,-55,x+8,-7);ctx.closePath();ctx.fillStyle='#22734d';ctx.fill();stroke(4,light)
     }
    })
   }else if(k===3){
    const count=n+3;
    for(let i=0;i<count;i++){
     const f=ease((p-i/count)*count),x=(i+1)*390/count;
     if(!f)continue;
     const h=(77+19*Math.sin(i*8.4)+8*i)*f;
     at(x,118-13*Math.sin(i),-.26+.11*Math.cos(i*4),()=>{
      poly([[-53,0],[-28,-h*.81],[0,-h],[23,-h*.93],[43,-h*.37],[47,0]],dark);
      poly([[-48,0],[-26,-h*.78],[1,-h],[8,-h*.61],[-3,0]],mid);
      poly([[-26,-h*.78],[1,-h],[18,-h*.91],[8,-h*.61]],light);
      line([[-14,0],[-5,-h*.32],[-14,-h*.54],[5,-h*.85]],5,light)
     })
    }
    if(n===2&&armed){at(z,36,-.38,()=>{poly([[-84,-61],[-21,-42],[28,12],[62,16],[24,38],[-56,38]],'#7d370d');line([[-84,-61],[-21,-42],[28,12],[62,16]],10,light)})}if(n===3){
     at(z,0,-.22,()=>{for(let j=0;j<3;j++){
      const r=56-j*16,pts=Array.from({length:6},(_,i)=>[r*.56*Math.cos(i*pi/3),r*Math.sin(i*pi/3)]);
      poly(pts,j%2?mid:dark);line([...pts,pts[0]],5,light)
     }})
    }
   }else{
    for(let i=0;i<15;i++){
     const dy=Math.sin(i*4+t*16)*38;
     const trail=Math.min(z,60+(i*77)%210);
     poly([[z,0],[z-trail,dy*1.72],[z-trail*.43,dy*.27]],i%3===1?light:mid)
    }
    for(const side of [-1,1]){
     at(z,0,0,()=>{
      ctx.scale(1,side*(1.15+Math.sin(14*t)*.2));
      for(let j=0;j<7;j++){
       ctx.beginPath();ctx.moveTo(15,0);ctx.quadraticCurveTo(-20,-58+j*6,-123+j*10,-105+j*13);ctx.quadraticCurveTo(-93,-24+j*5,1,10);
       ctx.fillStyle=j%2?'#ff5021':'#ff9820';ctx.fill();stroke(3,light)
      }
      if(armed&&n===3)ring(-21,0,72,50,10,'#fff0a7',-.1,t*12,pi*1.4)
     })
    }
    aura(z,0,93,54,'#ffb10b');oval(z,0,32,10,'white')
   }
   ctx.restore();
   if(hit>0){
    const h=ease(hit),r=113*h;
    aura(390,0,145*(1-hit)+1,128*(1-hit)+1,gold);
    for(let i=0;i<3;i++)ring(390,0,r*(1-i*.21),r*(1-i*.21),Math.max(.3,8*(1-hit)),i===0?'white':gold,0,t*8+i*2,4.8);
    for(let j=0;j<30;j++)at(390,0,j*2.4,()=>{
     const d=(.4+(j*71%100)/105)*r;
     if(k===2||k===3)poly([[d,0],[d+12,-5],[d+24,0],[d+9,6]],j%2?gold:mid);
     else oval(d,0,6+(1-hit)*19,2.6,j%3===0?'#fff':gold)
    })
   }
  }
  ctx.restore();requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
