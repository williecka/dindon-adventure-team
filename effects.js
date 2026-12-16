'use strict';
// A turn may contain two sequential casts. A new screen cancels the previous turn.
function animateTurn({hit,loss,healed,blocked,reduced,revived,skill,drain,effect}){
 const token=++fxToken,root=$('fx'),back=loss||blocked||reduced;
 const nextButton=$('feedback').querySelector('button');
 const frames=data.motion?1:0;
 const speed=hit&&back?565:680;
 const wait=(t,f)=>{if(!frames)f();else setTimeout(()=>{if(token===fxToken)f()},t)};
 flight=true;nextButton.disabled=true;
 $('intent').replaceChildren();
 function report(text,enemy=false){
 const cue=$(enemy?'intent':'heroAction');
 cue.innerHTML='<span class="warning resultText">'+text+'</span>'
 }
 const update=()=>{
 $('hero').querySelector('.heroBar').outerHTML=lifeBar(b.hp,b.max,true);
 const bar=$('enemy').querySelector('.meter div');bar.firstChild.style.width=b.mp/b.total*100+'%';bar.lastChild.textContent=b.mp+' / '+b.total
 };
 function cast(retaliation){
 const source=retaliation?'enemy':'hero',target=retaliation?'hero':'enemy';
 $(source).classList.remove('ouch');$(source).classList.add('attack');
 if(frames&&skill&&retaliation)root.classList.add('bossCast');
 if(frames)burst(root,retaliation?5+b.enemy:S.hero,speed,token);
 wait(speed*.57,()=>{
 $(source).classList.remove('attack');
 if(!retaliation||loss)$(target).classList.add('ouch');
 let num=document.createElement('b');num.className=retaliation?'bad':'';num.textContent=retaliation?(blocked?'盾':loss?'−'+loss:'擋'):'−'+hit;root.append(num);
 if(retaliation){
 const move=skill||['果凍彈','蝶翼旋風','晶石衝擊','暗夜波'][b.enemy];
 report(move+(blocked?' · 被擋下':loss?' −'+loss+' ♥':' · 不扣心')+(drain||effect?'<br>':'')+(drain?'回血 '+drain+' ':'')+(effect||''),true);
 if(reduced&&!revived)report('土系減傷 '+reduced+' 點');
 if(revived||blocked)report(revived?'復活果露 · 滿心！':'護盾格擋！');
 sound(!loss||revived);
 }else report(activeSkill()+(healed?' +'+healed+' ♥':b.shield?' ＋護盾':''));
 if(retaliation||!back)update();
 else{const fill=$('enemy').querySelector('.meter div');fill.firstChild.style.width=b.mp/b.total*100+'%';fill.lastChild.textContent=b.mp+' / '+b.total}
 })
 }
 if(hit)cast(false);
 if(back)wait(hit?speed:0,()=>cast(true));
 if(!back&&!hit)report('再試試看！');
 wait(speed*(Number(!!hit)+Number(!!back)),()=>{flight=false;nextButton.disabled=false;if(!pop.open)nextButton.focus({preventScroll:true})})
}
function burst(root,k,ms,token){
 const cv=document.createElement('canvas'),rect=root.getBoundingClientRect(),w=rect.width,h=rect.height,ratio=Math.min(devicePixelRatio,2);
 cv.width=w*ratio;cv.height=h*ratio;root.append(cv);
 const c=cv.getContext('2d');c.scale(ratio,ratio);
 const r=Math.min(w/12,h/4,76),right=k<5;
 const empowered=right&&worn(specialty()),fusion=S.form===4;
 if(!right){c.translate(w,0);c.scale(-1,1)}
 const colors=['#2adaff','#d9f3ff','#6fdf36','#f6af34','#ff5c16','#ad5bff','#ff90cf','#1cd9bb','#7838da'],tint=right&&fusion?(empowered?'#d8caff':'#ffd982'):colors[k];
 const circle=(x,y,d,color,edge)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,Math.max(.1,d),0,Math.PI*2);c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.7;c.stroke()}};
 function leaf(x,y,size,rot){
 c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo(-size,0);c.quadraticCurveTo(0,-size,size,0);c.quadraticCurveTo(0,size,-size,0);c.fillStyle='#84ed38';c.fill();c.strokeStyle='#218340';c.lineWidth=2;c.stroke();c.restore()
 }
 const begin=performance.now();
 function draw(time){
 if(token!==fxToken)return;
 const t=Math.min(1,(time-begin)/ms),v=Math.min(1,t/.64),x=w*(.22+.56*v),y=h*(.68-.13*Math.sin(v*Math.PI)),tail=(1-t);
 c.clearRect(0,0,w,h);c.save();c.lineCap='round';c.shadowColor=tint;c.shadowBlur=10;c.globalAlpha=Math.min(1,(1-t)*4);
 if(right&&S.form===4){
 c.save();c.shadowColor=empowered?'#c8acff':'#ffda73';c.shadowBlur=12;
 const trail=c.createLinearGradient(w*.22,y,x,y);trail.addColorStop(0,'#ffc44400');trail.addColorStop(1,empowered?'#fafaff':'#fff2b9');
 c.strokeStyle=trail;c.lineWidth=r*.14;c.beginPath();c.moveTo(w*.22,h*.68);c.quadraticCurveTo((x+w*.22)/2,y-r*.48,x,y);c.stroke();c.restore()
 }else if(k===0){
 for(let j=0;j<20;j++){let a=v-j*.018;if(a<0)break;let u=w*(.22+.56*a),z=h*(.68-.13*Math.sin(a*Math.PI))+Math.sin(a*21-t*10)*r*.18;circle(u,z,(20-j)*r*.019,'#119ae9');circle(u,z-r*.08,(20-j)*r*.013,'#76f4ff');if(j%3===0)circle(u,z+r*.55*Math.sin(j),r*.09,'#27dfff','#efffff')}
 circle(x,y,r*.4,'#43dffc','#fff');circle(x-r*.11,y-r*.17,r*.11,'white')
 }else if(k===1){
 for(let i=0;i<3;i++){c.save();c.translate(x-i*r*.65,y);c.rotate(18*t);for(let z=0;z<8;z++){c.rotate(Math.PI/4);c.fillStyle='#e6f2ff';c.fillRect(-r*.08,-r*.54,r*.16,r*.22)}circle(0,0,r*.41,'#8aa0bb','white');circle(0,0,r*.26,'#ffcc55','#614019');circle(0,0,r*.13,'white');c.restore()}
 }else if(k===2){
 for(let l=0;l<2;l++){
 c.strokeStyle=l?'#72d427':'#258133';c.lineWidth=r*.145;c.beginPath();
 for(let i=0;i<=60*v;i++){let u=i/60,xx=w*(.22+.56*u),yy=h*.65+Math.sin(u*13+3*l+t*3)*r*.5;c.lineTo(xx,yy)}c.stroke()
 }
 for(let j=0;j<=14*v;j++)leaf(w*(.22+.56*j/14),h*.65+Math.sin(j*.9+t*3)*r*.59,r*.35,j*.9+t)
 }else if(k===3){
 for(let i=0;i<6;i++){
 let u=Math.min(1,Math.max(0,(t-i*.092)*7));if(!u)continue;
 let left=w*(.24+i*.102),bottom=h*.89,d=r*(.85+i*.14)*u;
 c.beginPath();c.moveTo(left-r*.3,bottom);c.lineTo(left-r*.19,bottom-d*.8);c.lineTo(left+r*.14,bottom-d);c.lineTo(left+r*.38,bottom);c.closePath();c.fillStyle='#c37629';c.fill();c.strokeStyle='#ffdf77';c.lineWidth=3;c.stroke();
 c.beginPath();c.moveTo(left,bottom);c.lineTo(left+r*.14,bottom-d);c.lineTo(left+r*.38,bottom);c.fillStyle='#ffc84d';c.fill()
 }
 }else{
 for(let i=18;i>=0;i--){
 const a=v-i*.014;if(a<0)continue;
 circle(w*(.22+.56*a),h*(.68-.13*Math.sin(a*Math.PI))+Math.sin(i+time/70)*r*i/55,(19-i)*r*.025,i%2?'#fff4a8':tint)
 }
 circle(x,y,r*.32,k===4?'#ffcc36':tint,'white');circle(x,y,r*.16,'#fff9c4');
 if(k===4)for(let i=0;i<12;i++)circle(x-i*r*.12,y-r*.8*Math.abs(Math.sin(i+t*6)),r*.07,'#ffb235')
 }
 if(empowered)relicStrike(c,fusion?5:k,S.form,x,y,r,t,v);
 if(t>.56)for(let i=0;i<20;i++){let a=i*2.4,dist=r*(t-.56)*(2+i%4);circle(w*.78+Math.cos(a)*dist,h*.65+Math.sin(a)*dist,r*tail*.23,i%2?'white':tint)}
 c.restore();if(t<1)requestAnimationFrame(draw);else cv.remove()
 }
 requestAnimationFrame(draw)
}

// Alternate arcs, facets and flight paths are drawn in field coordinates, independent of the pose.
function relicStrike(c,element,form,x,y,r,t,v){
 const blade=(a,length,color)=>{
  c.save();c.rotate(a);c.fillStyle=color;c.strokeStyle='#ffffe9';c.lineWidth=.038;
  c.beginPath();c.moveTo(-length,-.06);c.quadraticCurveTo(-.18,-.33,length,.04);
  c.quadraticCurveTo(0,-.08,-length,-.06);c.fill();c.stroke();c.restore()
 };
 const color=elementLight[element],impact=Math.min(1,Math.max(0,(t-.52)*4));
 c.save();c.translate(x,y);
 const size=r*(form===2?.78:1.06)*(1+impact*.5);
 c.scale(size,size);c.lineWidth=.065;c.shadowColor=color;c.shadowBlur=9;
 c.strokeStyle=color;c.fillStyle=color;
 switch(element){
 case 0:
  for(let a=0;a<3;a++){
   c.rotate(Math.PI*2/3);c.beginPath();c.arc(0,0,.56+t*.1,t*9,t*9+1.71);c.stroke();
   blade(t*9,.48,'#9fffff')
  }break;
 case 1:
  for(let j=0;j<3;j++){
   c.beginPath();c.ellipse(-.54+j*.46,0,.18,.8-.2*j,.24,0,Math.PI*2);c.stroke();
   blade(t*10+j,.41,'#ffe949')
  }break;
 case 2:
  for(let j=-1;j<=1;j++){
   c.save();c.translate(0,j*(.45-.2*v));blade(-.62+j*.17,.94,'#b2ff3d');c.restore()
  }break;
 case 3:
  for(let j=0;j<2;j++){
   c.rotate(Math.PI/6);c.beginPath();
   for(let m=0;m<=6;m++)c.lineTo((.63+j*.19)*Math.cos(m*Math.PI/3),(.63+j*.19)*Math.sin(m*Math.PI/3));
   c.stroke()
  }break;
 case 4:
  for(let s of [-1,1])blade(s*(1.32-.64*v),1.16,'#ff9b14');
  break;
 case 5:
  c.rotate(-1.35+.86*impact);c.shadowColor='#b995ff';c.shadowBlur=19;
  blade(0,1.52,'#d4c5ff');blade(.03,1.44,'#ffffff');
  break;
 }
 c.restore()
}
