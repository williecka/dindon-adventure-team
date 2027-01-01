'use strict';
// Show the bonus that was actually applied, including equipment and advanced coin multipliers.
function elementMessage(ok,healed,reduced){
 if(reduced)return '土元素 · 減傷 '+reduced+' 點';
 if(!ok)return '';
 if(S.hero===2)return '木元素 · 答對多拿 '+power(2)*(b.mode==='quest'&&b.hard?2:1)+' 金幣';
 if(S.hero===0&&b.correct%3===0)return '水元素 · 答對 3 題，'+(healed?'恢復 '+healed+' 顆心':'已滿血');
 if(b.mode!=='quest')return '';
 if(S.hero===1)return '金元素 · 答對多打 '+power(1)+' 點';
 if(S.hero===4&&b.combo%2===0)return '火元素 · 連對 2 題，多打 '+power(4)+' 點';
 return ''
}
// A turn may contain two sequential casts. A new screen cancels the previous turn.
function animateTurn({hit,shatter,loss,bonus,reduced,revived,skill,drain,effect}){
 const token=++fxToken,root=$('fx'),back=loss||reduced;
 const nextButton=$('question').querySelector('[data-act=continue]');
 const frames=data.motion?1:0;
 const speed=hit&&S.form===4?(back?1480:1790):hit&&S.form===3?(back?1210:1510):hit&&back?930:1170;
 const wait=(t,f)=>{if(!frames)f();else setTimeout(()=>{if(token===fxToken)f()},t)};
 flight=true;nextButton.disabled=true;
 $('intent').replaceChildren();
 function report(text,enemy=false){
 const cue=$(enemy?'intent':'heroAction');
 if(!enemy){
  const title=$('question').querySelector('.ribbon');
  if(title&&!title.contains(cue)){title.replaceChildren(cue);title.classList.add('castTitle')}
 }
 cue.innerHTML='<span class="warning resultText">'+text+'</span>'
 }
 const update=()=>{
 $('hero').querySelector('.heroBar').outerHTML=lifeBar(b.hp,b.max,true);
 const bar=$('enemy').querySelector('.meter div');bar.parentElement.setAttribute('aria-label','體力 '+b.mp+' / '+b.total);bar.firstChild.style.width=b.mp/b.total*100+'%';bar.lastChild.textContent=b.mp+' / '+b.total
 };
 function cast(retaliation,done){
 const source=retaliation?'enemy':'hero',target=retaliation?'hero':'enemy';
 $(source).classList.remove('ouch');
 if(retaliation)report(skill||wilds[b.enemy][1],true);
 const impact=()=>{
 $(source).classList.remove('attack');
 if(!retaliation||loss)$(target).classList.add('ouch');
 let num=document.createElement('b');num.className=retaliation?'bad':'';num.textContent=retaliation?(loss?'−'+loss:'擋'):'−'+hit;root.append(num);
 if(retaliation){
 const move=skill||wilds[b.enemy][1];
 report(move+(loss?' −'+loss+' ♥':' · 不扣心')+(drain||effect?'<br>':'')+(drain?'回血 '+drain+' ':'')+(effect||''),true);
 if(reduced)report(bonus);
 if(revived)report((reduced?bonus+' · ':'')+'滿血復活！');
 sound(!loss||revived);
 }else report(bonus||activeSkill());
 const finalImpact=retaliation||!back;
 if(finalImpact)update();
 boss411.status(finalImpact);
 if(!retaliation&&!b.mp&&boss(b.stage)&&b.mode==='quest'){
  report('打敗首領了！',true);
  if(frames){
   $('enemy').classList.add('defeated91');
   $('hero').querySelector('.actor').animate([{translate:'0 0'},{translate:'0 -8%'},{translate:'0 0'}],{duration:400})
  }
 }
 if(!finalImpact){const fill=$('enemy').querySelector('.meter div');fill.parentElement.setAttribute('aria-label','體力 '+b.mp+' / '+b.total);fill.firstChild.style.width=b.mp/b.total*100+'%';fill.lastChild.textContent=b.mp+' / '+b.total}
 };
 const duration=retaliation&&hit?930:speed;
 const standard=(allowMecha=true)=>{
  if(allowMecha&&frames&&!retaliation&&mecha6.attack(token,impact,done,()=>standard(false)))return;
  if(frames&&!retaliation&&riders907.attack(token,impact,done))return;
  $(source).classList.add('attack');
  if(frames)burst(root,retaliation?5+wilds[b.enemy][2]:S.hero,duration,token,retaliation?skill:null);
  wait(retaliation&&hit?530:speed*.57,impact);
  wait(duration,done)
 };
 // Borrowed skills retain the current opponent instead of swapping its body.
 if(frames&&(retaliation?skill===bossArts[b.world].name&&(!hit||[0,3,6].includes(b.world)):shatter)){
  const assets=boss411.prepare(b.world);
  const begin=()=>{
   if(token!==fxToken)return;
   report(retaliation?skill:activeSkill(),retaliation);
   if(!boss411.battle(b.world,!retaliation,token,impact,done))standard()
  };
  if(assets.every(e=>e.ready))begin();
  else{
   report('招式準備中…',retaliation);
   let timer;
   const limit=new Promise(resolve=>{timer=setTimeout(resolve,5000)});
   Promise.race([Promise.all(assets.map(e=>e.loaded)),limit]).then(()=>{clearTimeout(timer);begin()})
  }
 }else standard()
 }
 const finishTurn=()=>{flight=false;nextButton.disabled=false;if(!pop.open)nextButton.focus({preventScroll:true})};
 const respond=()=>back?cast(true,finishTurn):finishTurn();
 if(hit){report(activeSkill());cast(false,respond)}
 else if(back)respond();
 else{report('再試試看！');wait(speed,finishTurn)}
}

// Draw the effect in the free space between the actors, in units of the available sprite height.
const kingBlade=new Image();kingBlade.src='blade491.webp';
function burst(root,k,ms,token,skill=''){
 const cv=document.createElement('canvas'),rect=root.getBoundingClientRect(),w=rect.width,h=rect.height;
 if(!w||!h)return;
 const side=k>=5;
 if(!side){
  const pos=id=>$(id).querySelector('.actor').getBoundingClientRect(),a=pos('hero'),d=pos('enemy');
  root.append(cv);cv.setAttribute('aria-hidden','true');
  const scale=Math.min(2,devicePixelRatio,1800/w);
  cv.width=Math.round(w*scale);cv.height=Math.round(h*scale);
  cast74(cv,S.hero,S.form,worn(specialty()),ms,[(a.left+a.width*.71-rect.left)*scale,(a.top+a.height*.5-rect.top)*scale,(d.left+d.width*.5-rect.left)*scale,(d.top+d.height*.52-rect.top)*scale],()=>token===fxToken);
  return
 }
 if(side)k-=5;
 const king=!side&&S.form===4,armed=!side&&worn(specialty());
 const box=id=>$(id).querySelector('.actor').getBoundingClientRect();
 const src=box(side?'enemy':'hero'),dst=box(side?'hero':'enemy');
 const px=b=>b.left-rect.left+b.width/2;
 const x0=side?w-px(src):px(src),end=side?w-px(dst):px(dst);
 const top=Math.max(src.top,dst.top)-rect.top,ground=dst.bottom-rect.top;
 const r=Math.max(13,Math.min((ground-top)*.39,(end-x0)*.245,136));
 const y0=ground-r*1.03,x1=x0+r*.49,len=end-x1;
 const scale=Math.min(devicePixelRatio,2,1600/w);
 cv.width=Math.round(w*scale);cv.height=Math.round(h*scale);cv.setAttribute('aria-hidden','true');
 const c=cv.getContext('2d');if(!c)return;
 root.append(cv);c.scale(scale,scale);
 if(side){c.translate(w,0);c.scale(-1,1)}
 const spell=bossArts.findIndex(m=>m.name===skill);
 const palettes=[
 ['#033485','#008ffb','#47f5ff','#efffff'],['#192362','#477ca7','#ffcc4d','#ffffe8'],
 ['#064e48','#159945','#b4f441','#f6ffc0'],['#632710','#d5761e','#ffcb47','#fff3a0'],
 ['#97133e','#ff4422','#ffb214','#fff9bb'],['#6020ae','#a755ff','#ed8fff','#fff3ff'],
 ['#751251','#db3e99','#ff99dd','#fff4ff'],['#064166','#069fa0','#55ffde','#eaffff'],
 ['#2e105c','#6527c4','#d28dff','#fff8ff'],['#352191','#8d71ff','#ffd05c','#ffffe9']
 ];
 const palette=palettes[king?9:side?wilds[b.enemy][3]:k];
 const [dark,mid,light,white]=palette,pi=Math.PI,tau=pi*2;
 const cut=v=>Math.max(0,Math.min(1,v)),out=v=>1-(1-cut(v))**3;
 const at=(x,y,s,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()};
 function paint(fill,edge,line=.018){
  if(fill){c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=line;c.stroke()}
 }
 function poly(points,fill,edge,line){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();paint(fill,edge,line)
 }
 function oval(x,y,rx,ry,fill,edge,line,angle=0){
  c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),angle,0,tau);paint(fill,edge,line)
 }
 function grad(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
 }
 function glow(x,y,d,color){
  if(d<=0)return;
  const g=c.createRadialGradient(x,y,0,x,y,d);
  g.addColorStop(0,white);g.addColorStop(.19,color+'c0');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-d,y-d,2*d,2*d)
 }
 function arc(radius,theta,span,width,color){
  c.beginPath();c.arc(0,0,radius,theta,theta+span);paint(null,color,width)
 }
 function petal(x,y,s,a){
  at(x,y,s,a,()=>{
   c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.48,-.83,1,0);c.quadraticCurveTo(.13,.77,-1,0);
   paint(grad(0,-.42,0,.4,white,light,mid),dark,.045);
   poly([[-.9,0],[.05,-.06],[.96,0]],white)
  })
 }
 // Taper each strip to a point, with a separate highlight along the leading edge.
 function ribbon(fn,width,color,segments=38){
  const upper=[],lower=[];
  for(let i=0;i<=segments;i++){
   const u=i/segments,[x,y]=fn(u),[nx,ny]=fn(u+.001),a=Math.atan2(ny-y,nx-x);
   const d=width*Math.sin(pi*u)**.63;
   upper.push([x-d*Math.sin(a),y+d*Math.cos(a)]);lower.push([x+d*Math.sin(a),y-d*Math.cos(a)])
  }
  poly(upper.concat(lower.reverse()),color)
 }
 function crystal(x,y,s,a){
  at(x,y,s,a,()=>{
   poly([[-.25,.1],[-.19,-.74],[.04,-1.28],[.3,-.62],[.31,0]],dark,light,.026);
   poly([[-.19,-.74],[.04,-1.28],[-.02,-.53],[-.25,.1]],light);
   poly([[.04,-1.28],[.3,-.62],[-.02,-.53]],white);
   poly([[-.02,-.53],[.3,-.62],[.31,0],[.05,.07]],mid);
   poly([[.04,-1.28],[.08,-.68],[-.02,-.53]],light)
  })
 }
 function wing(t,flame){
  for(let sign of [-1,1]){
   c.save();c.scale(1,sign);
   for(let i=4;i>=0;i--){
    const end=-1.26+i*.085,up=(1.07-i*.15)*(.81+.22*Math.sin(t*17+i*.4));
    c.beginPath();c.moveTo(.27,0);c.bezierCurveTo(-.18,-.24,-.14,-up,-.7,-up*.89);
    c.quadraticCurveTo(-.93,-up*.82,end,-up*1.19);
    c.quadraticCurveTo(-.87,-up*.29,-.53,-up*.34);
    c.quadraticCurveTo(-.22,.05,.27,0);
    paint(grad(0,0,end,-up,white,light,mid,i===4?dark:mid),flame?light:dark,.021)
   }
   c.restore()
  }
  c.beginPath();c.moveTo(-.9,0);c.quadraticCurveTo(-.2,-.09,.14,-.32);
  c.lineTo(.06,-.16);c.quadraticCurveTo(.44,-.26,.59,.02);
  c.lineTo(.35,.005);c.quadraticCurveTo(.05,.28,-.9,0);
  paint(grad(.2,-.2,-.26,.22,white,light,mid),white,.025);
  oval(.29,-.082,.052,.03,dark)
 }
 function render(t){
  c.clearRect(0,0,w,h);c.save();c.lineCap='round';c.lineJoin='round';
  const charge=cut(t/.22),go=cut((t-.19)/.4),p=go*go*(3-2*go),hit=cut((t-.57)/.43),boom=out(hit);
  const x=x1+len*p,y=y0-r*Math.sin(pi*p)*.29;
  const strength=(armed?1.09:.88)*(king?1.14:1);
  const shade=grad(0,top-r*.32,0,ground+8,'#0b1c4000','#09113674','#070d308a','#291f3300');
  c.globalAlpha=Math.min(1,t*10,(1-t)*3.8);c.fillStyle=shade;c.fillRect(0,0,w,h);
  c.save();c.globalCompositeOperation='destination-in';c.globalAlpha=1;
  c.fillStyle=grad(0,0,w,0,'#0000','#000','#000','#000','#000','#000','#000','#000','#0000');c.fillRect(0,0,w,h);c.restore();
  c.save();c.globalAlpha*=cut(1-hit*2.6);
  glow(x1,y0,r*(.2+charge),mid);
  at(x1,y0,r*charge*.7,t*3,()=>{
   for(let i=0;i<3;i++){
    arc(.89,i*tau/3,1.68,.043,light);arc(.77,i*tau/3+.08,1.37,.02,white)
   }
   if(armed)for(let i=0;i<6;i++){c.rotate(pi/3);poly([[0,-1.07],[.065,-.9],[0,-.76],[-.065,-.9]],white)}
   for(let i=0;i<13;i++){c.rotate(2.4);const v=(i*.47+t*3)%1;oval(1.44-v*1.27,0,.092,.021,white)}
  });
  c.restore();
  if(t>.18){
   c.save();c.globalAlpha*=cut(1-hit*1.8);
   const d=r*strength*(.36+.64*cut(go*4));
   glow(x,y,d*.95,light);
   const track=u=>[x1+(x-x1)*u,y0-r*.29*Math.sin(pi*p*u)];
   const streak=grad(x1,0,x+1,0,mid+'00',mid,light,white);
   if(king){
    // Royal arc. A single indigo edge and gold filigree echo the equipped artwork.
    const a=-1.36+p*2.15;
    for(let m=0;m<3;m++){
     const sweep=u=>{
      const angle=a-1.52*(1-u),radius=d*(1.49-m*.16);
      return [x-radius*.76+radius*Math.cos(angle),y+radius*Math.sin(angle)*.92]
     };
     ribbon(sweep,d*(m===0?.19:.044),[grad(x-d,y-d,x,y+d,mid+'00',mid,white),light,white][m])
    }
    if(armed&&kingBlade.naturalWidth)at(x,y,d,a,()=>{c.drawImage(kingBlade,-1.77,-.38,2.28,.76)});
    else at(x,y,d,a,()=>poly([[-1.5,0],[-.32,-.13],[.41,0],[-.32,.13]],white,light,.04))
   }else if(k===0){
    for(let i=0;i<5;i++){
     const jet=u=>{const [a,b]=track(u);return [a,b+d*(.22+i*.023)*Math.sin(u*10+i*1.34-t*15)]};
     ribbon(jet,d*(i===0?.29:i===1?.17:.045),[dark,mid,light,streak,white][i])
    }
    at(x,y,d,t*8,()=>{
     for(let i=0;i<3;i++){
      c.rotate(tau/3);ribbon(u=>[Math.cos(u*3)*(.74-.6*u),Math.sin(u*3)*(.74-.6*u)],.127,grad(-.2,0,.7,.2,white,light,mid));
      arc(.66,.17,.72,.028,white)
     }
    });
    for(let i=0;i<13;i++){const u=(t*2.1+i*.41)%1,[a,b]=track(u);oval(a,b+d*Math.sin(i*43+u)*.56,d*.053,d*.076,light,white,1,.65)}
   }else if(k===1){
    ribbon(track,d*.21,streak);
    if(armed&&S.form>=2){
     at(x,y,d,0,()=>{
      const silver=grad(0,-.65,0,.64,'#213769','#8fbcf2','#fff','#98cbff','#25396b','#eceffa');
      poly([[-1.29,-.69],[.71,0],[-1.29,.69]],silver,dark,.035);
      for(let i=0;i<6;i++){
       const v=(i+t*7)%6,u=v/6,h=.68*(1-u),a=-1.29+u*1.99;
       c.beginPath();c.moveTo(a,-h);c.bezierCurveTo(a-h*.53,-h*.65,a+h*.48,h*.58,a,h);paint(null,dark,.071);
       c.beginPath();c.moveTo(a,-h);c.bezierCurveTo(a-h*.53,-h*.65,a+h*.48,h*.58,a,h);paint(null,light,.037)
      }
      oval(-1.28,0,.19,.67,dark,light,.052);glow(-1.28,0,.39,light);
      for(let i=0;i<4;i++){
       const v=(i*.25+t*2)%1;
       oval(-1.25+v*1.82,0,.14*(1-v),.86*(1-v),null,white,.025,.16)
      }
     })
    }else at(x,y,d,t*17,()=>{
     for(let i=0;i<9;i++){
      c.rotate(tau/9);
      poly([[.24,-.24],[.92,-.19],[.63,-.03],[.36,.32]],grad(.2,0,.73,0,mid,white,'#84ceff'),dark,.028);
      poly([[.42,-.12],[.92,-.19],[.6,-.04]],light)
     }
     oval(0,0,.43,.43,dark,white,.035);arc(.34,0,tau,.073,light);
     for(let i=0;i<3;i++){c.rotate(tau/3);poly([[.03,-.08],[.29,0],[.03,.08]],white)}
     glow(0,0,.24,light)
    })
   }else if(k===2){
    for(let i=0;i<3;i++){
     const vine=u=>{const [a,b]=track(u);return [a,b+d*.42*Math.sin(10*u+i*2+t*6)*(1-u*.72)]};
     ribbon(vine,d*.13,dark);ribbon(vine,d*.078,i===2?light:mid);
     for(let j=1;j<5;j++){const [a,b]=vine(j/5);petal(a,b,d*.24,(i+j)%2?-.85:.85)}
    }
    at(x,y,d,t*8,()=>{for(let i=0;i<5;i++){c.rotate(tau/5);petal(.36,0,.51,.55)}glow(0,0,.35,light)})
   }else if(k===3||k===7||spell===2){
    for(let i=0;i<7;i++){
     const up=out((go-i*.112)*3.8),a=x1+i/6*len;
     if(!up)continue;
     glow(a,ground-r*.13,d*.56,light);
     crystal(a,ground-3,d*up*(.65+i*.107),.24+(i%2)*.14);
     crystal(a-d*.17,ground-1,d*up*.56,-.15)
    }
   }else if(k===4||spell===0||spell===5){
    for(let i=0;i<6;i++){
     ribbon(u=>{const [a,b]=track(u);return [a,b+(1-u)*d*.6*Math.sin(u*6+i*2+t*11)]},d*(.19-i*.027),i===5?white:i>2?light:streak)
    }
    at(x,y,d,-.1,()=>wing(t,k===4))
   }else{
    const count=k===6?5:spell===6?7:3;
    for(let i=0;i<count;i++){
     const path=u=>{const [a,b]=track(u);return [a,b+d*Math.sin(pi*u)*(spell===3?1.15:.8)*Math.cos(i*tau/count+u*(spell===3?14:6)+t*9)]};
     if(spell===4)for(let j=0;j<3;j++)at(x,y,d,t*5+j*2.1,()=>arc(1.03,0,1.5,.056,light));
     ribbon(path,d*.084,streak);
     const [a,b]=path(1-i*.056);
     at(a,b,d*(i?.23:.46),i+t*9,()=>{
      if(k===6){for(let s of [-1,1])oval(0,.6*s,.66,.91,light,white,.06,s*.5)}
      else {oval(0,0,.86,.86,grad(-.5,-.7,0,.76,white,mid,dark),light,.07);arc(.57,.4,2.08,.08,white)}
     })
    }
   }
   c.restore()
  }
  if(spell===1&&hit>0){
   for(let i=0;i<4;i++){
    const u=(hit+i*.08)%1;glow(end-u*len,y0-r*Math.sin(u*pi)*(.28+i*.18),r*.25,light)
   }
  }
  if(hit>0){
   const radius=r*(king||skill?1.37:1)*strength;
   glow(end,y0,radius*1.44*(1-hit*.7),light);
   at(end,y0,radius,0,()=>{
    {
     for(let i=0;i<3;i++){
      const a=i*tau/3+t*4;arc(.12+boom*.94,a,1.64,.092*(1-hit),white)
     }
     if(king||k===1)for(let sign of [-1,1])ribbon(u=>[(u-.5)*1.91,sign*(u-.5)*2.32],.092*(1-hit),white);
     if(k===2)for(let i=0;i<9;i++){const a=i*tau/9;petal(Math.cos(a)*boom*.85,Math.sin(a)*boom*.85,.27,a+hit*2)}
    }
    for(let i=0;i<29;i++){
     const a=i*2.4,v=.45+(i*37%19)/19,dist=boom*v;
     const x=dist*Math.cos(a),y=dist*Math.sin(a)+.38*hit**2;
     at(x,y,(1-hit*.76)*(.49+(i%5)/6),a,()=>{
      if(k===0||k===5)oval(0,0,.121,.049,light,white,.013);
      else poly([[-.24,0],[0,-.036],[.16,0],[.04,.041]],i%3===0?white:light)
     })
    }
   })
  }
  c.restore()
 }
 const start=performance.now();
 function step(now){
  if(token!==fxToken||!cv.isConnected)return;
  const t=cut((now-start)/ms);render(t);
  if(t<1)requestAnimationFrame(step);else cv.remove()
 }
 requestAnimationFrame(step)
}
