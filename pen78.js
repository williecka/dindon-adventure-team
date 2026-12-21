'use strict';
// Centre lines in a 100-unit writing square. Latin baseline 76, x-height 37.
const pen78=(()=>{
 // Each M begins a new pen-down. Bopomofo uses the MOE handbook's
 // four-stroke forms for ㄓ and ㄖ. Letters use separate manuscript strokes.
 const glyphs={};
 function alphabet(chars,paths){
  paths=paths.trim().split('\n');
  if(paths.length!==chars.length)throw Error('writing paths '+chars);
  [...chars].forEach((c,i)=>glyphs[c]=paths[i])
 }
 alphabet('ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ',`
M36 14L21 42L78 37Q73 69 59 86L49 79
M36 14L21 42L78 37Q57 73 20 86M36 54Q61 66 78 84
M21 22V80M21 22H79V80
M20 24H80M20 24V77H80
M37 13L20 42L80 36Q74 68 59 86L49 79M47 40Q42 64 20 81
M17 46L83 40M54 13Q49 44 23 80L71 70M62 58L82 80
M23 18H56L38 44L75 39Q71 70 53 85L43 79
M27 22L17 48L78 38Q75 69 60 85L51 79M50 13Q46 59 18 84
M40 15L19 50L40 85M79 15L58 50L79 85
M14 20H86M43 20L32 44L73 40Q69 72 54 85L44 80
M25 24H82M25 24Q25 60 12 82
M28 20V65L68 49M68 13V86
M66 14Q51 33 32 50Q50 61 68 85
M15 23H85M50 23V84
M25 29V57L75 53M75 27V53M50 16V78M17 78H83
M63 12Q52 32 28 44M69 36Q55 55 25 68M53 54V86
M26 20H76V42M26 42H76M26 42Q25 71 14 84
M24 20V81M24 20H76V81M42 40L57 58M24 81H76
M17 23H79Q79 47 68 58L58 53M34 23V83
M17 40L84 34M50 14L44 57L75 54Q65 73 45 86
M54 14Q42 44 17 78L75 69M66 57L83 79
M22 16L50 46M78 16L50 46M50 46V84
M14 22H86M52 22V43C16 36 16 81 50 81Q70 81 78 68
M16 37L84 31M51 14V52C21 45 20 84 52 84Q70 84 77 72
M14 45L85 39M65 17V65M32 21V67Q32 81 47 81H79
M15 21H82M27 22L21 51L74 45Q71 65 58 84M49 21Q50 61 19 85
M15 25L42 17Q53 58 82 82
M46 16L25 44L50 52M68 29L22 81L72 72M62 62L80 82
M22 27L77 18Q61 64 16 83M26 46Q59 57 80 79
M21 22L74 15L65 34M34 22L22 49L77 44Q72 68 52 85
M29 16L21 52L78 45Q69 66 52 84
M16 45L82 39M52 13Q49 62 16 83M53 43V72Q53 83 64 83H83
M52 17L18 76L82 70
M32 18Q34 63 12 81M56 16V72Q56 82 68 82H85
M15 50H85
M66 15Q55 62 17 84M22 33Q58 51 79 81
M22 23V76H78M78 23V76`)
 alphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ',`
M50 15L20 76M50 15L80 76M32 52H68
M28 15V76M28 15H51C80 15 80 44 51 44H28M28 44H51C83 44 83 76 51 76H28
M77 25C55 0 21 17 21 46C21 74 55 92 77 66
M27 15V76M27 15H43C87 15 87 76 43 76H27
M29 15V76M29 15H73M29 45H65M29 76H73
M30 15V76M30 15H74M30 45H66
M76 24C51 0 20 19 20 46C20 72 49 89 76 69V49H53
M24 15V76M76 15V76M24 45H76
M50 15V76M31 15H69M31 76H69
M61 15V58C61 82 27 82 27 60M32 15H72
M26 15V76M73 15L26 50M44 37L76 76
M29 15V76M29 76H74
M17 15V76M17 15L50 55M50 55L83 15M83 15V76
M24 15V76M24 15L76 76M76 76V15
M50 15C10 15 10 76 50 76C90 76 90 15 50 15
M29 15V76M29 15H52C84 15 84 49 52 49H29
M50 15C10 15 10 76 50 76C90 76 90 15 50 15M55 56L82 83
M28 15V76M28 15H52C82 15 82 46 52 46H28M49 46L75 76
M71 24C51 3 15 21 34 38C41 46 72 44 72 61C72 79 43 84 26 67
M50 15V76M19 15H81
M25 15V53C25 85 75 85 75 53V15
M19 15L50 76M50 76L81 15
M10 15L30 76L50 26L70 76L90 15
M23 15L77 76M77 15L23 76
M21 15L50 46M79 15L50 46M50 46V76
M23 15H77L23 76H77`)
 alphabet('abcdefghijklmnopqrstuvwxyz',`
M68 54C68 29 31 30 31 56C31 83 68 82 68 56M68 37V76
M32 15V76M32 56C32 30 70 30 70 56C70 82 32 82 32 56
M67 42C45 26 31 43 31 56C31 72 49 85 67 70
M68 56C68 30 30 30 30 56C30 82 68 82 68 56M68 15V76
M31 55H69C69 31 31 29 31 56C31 77 53 81 67 70
M67 17Q48 9 48 29V76M33 38H65
M68 55C68 31 32 31 32 55C32 79 68 79 68 55M68 37V76Q68 99 34 88
M32 15V76M32 52C35 33 68 29 68 52V76
M50 38V76M50 21V22
M54 38V78Q54 96 38 90M54 21V22
M32 15V76M66 37L32 61M46 51L69 76
M50 15V76
M19 37V76M19 53C21 32 50 32 50 51V76M50 53C52 32 81 32 81 51V76
M32 37V76M32 52C35 33 68 29 68 52V76
M50 37C24 37 24 76 50 76C76 76 76 37 50 37
M32 37V92M32 56C32 30 70 30 70 56C70 82 32 82 32 56
M68 56C68 30 30 30 30 56C30 82 68 82 68 56M68 37V92
M37 37V76M37 54Q42 34 66 37
M65 42C51 30 25 41 40 53C45 57 66 56 66 66C66 78 44 81 33 70
M46 20V66Q46 80 64 74M31 37H64
M32 37V61C32 84 64 80 68 59M68 37V76
M29 37L50 76M50 76L71 37
M17 37L33 76L50 42L67 76L83 37
M32 37L68 76M68 37L32 76
M29 37L50 75M71 37L40 92
M33 37H67L33 76H67`)
 Object.assign(glyphs,{'ˊ':'M30 68L70 30','ˇ':'M24 36L50 64L76 36','ˋ':'M30 30L70 68','˙':'M50 49V51'})
 // Free notebook only. Numeric object keys sort first in JS. Never insert
 // digits into glyphs: its order is part of saved favorites and practice logs.
 const extra={
  '0':'M50 14C20 14 20 86 50 86C80 86 80 14 50 14',
  '1':'M50 14V86',
  '2':'M28 32C30 7 72 7 72 32Q72 45 57 58L27 85H74',
  '3':'M29 26C36 6 72 11 70 31Q69 45 48 48C81 47 80 86 49 86Q33 86 26 72',
  '4':'M54 14L21 62H79M64 34V86',
  '5':'M35 15L30 46C43 37 72 39 72 62C72 88 40 94 27 74M35 15H71',
  '6':'M66 14Q29 31 29 62C29 95 73 92 73 63C73 36 33 36 29 61',
  '7':'M25 15H76L40 86',
  '8':'M50 14C26 14 20 36 50 49C81 62 78 86 50 86C22 86 19 62 50 49C80 36 74 14 50 14',
  '9':'M71 36C71 6 27 6 27 36C27 64 71 64 71 36Q71 68 36 86',
  'ˉ':'M26 50H74'
 };
 const path=c=>glyphs[c]||extra[c];
 // Local k-NN. Learn a small labelled set of slanted, wide and narrow
 // variants. Score both ink precision and model coverage, then consult rivals.
 const samples=new Map(),prototypes=[];
 const size=points=>{
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys);
  const w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  return {x:x+w/2,y:y+h/2,w,h,d:Math.max(1,w,h)}
 }
 const distance=([a,b],[c,d])=>Math.hypot(a-c,b-d);
 function length(lines){return lines.reduce((n,line)=>n+line.slice(1).reduce((d,p,i)=>d+distance(p,line[i]),0),0)}
 function model(c){
  if(!samples.has(c)){
   const node=document.createElementNS('http://www.w3.org/2000/svg','path');
   const lines=path(c).slice(1).split('M').map(s=>{
    node.setAttribute('d','M'+s);
    const d=node.getTotalLength(),n=Math.max(1,Math.ceil(d/2));
    return Array.from({length:n+1},(_,k)=>{const p=node.getPointAtLength(k*d/n);return [p.x,p.y]})
   });
   samples.set(c,lines)
  }
  return samples.get(c)
 }
 function normal(points,b,ratio=1,lean=0){
  const out=new Uint8Array(24*24),indexes=[];
  for(const [x,y] of points){
   const u=Math.round(11.5+18*((x-b.x)*ratio+(y-b.y)*lean)/b.d),v=Math.round(11.5+18*(y-b.y)/b.d);
   const k=v*24+u;
   if(!out[k])indexes.push(k);
   out[k]=1
  }
  return {indexes,ratio:(b.w-b.h)/b.d}
 }
 // Truncated distance field. Only close neighbours need to be evaluated.
 function field({indexes}){
  const a=new Uint8Array(576);
  for(const k of indexes)for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){
   if(k%24+x<0||k%24+x>=24)continue;
   const v=100-5*(x*x+y*y),i=k+y*24+x;
   if(v>a[i])a[i]=v
  }
  return a
 }
 function fit(a,b){let v=0;for(const k of a.indexes)v+=b.field[k];return v/a.indexes.length}
 function train(){
  for(const c of Object.keys(glyphs)){
   const pts=model(c).flat(),box=size(pts);
   for(const [w,k] of [[1,0],[1,.16],[1,-.16],[.78,0],[1.18,0],[.82,-.12],[1.13,.12]]){
    const sample=normal(pts,box,w,k);
    sample.field=field(sample);sample.c=c;prototypes.push(sample)
   }
  }
 }
 function grade(c,lines,trace,hard=false){
  const goal=model(c),box=size(goal.flat()),pts=lines.flat();
  const pass=trace?(hard?69:61):(hard?76:70);
  const result=n=>({score:Math.max(0,Math.min(100,Math.round(n))),pass,ok:Math.round(n)>=pass});
  if(!pts.length)return result(0);
  const b=size(pts),len=length(lines);
  if(c==='˙')return result(b.d<=15&&len<30&&distance([b.x,b.y],[50,50])<24?100:0);
  if(b.d<box.d*(trace?.48:.36)||len<8||lines.length>goal.length+5||pts.length>2400)return result(0);
  const ratio=len/b.d/(length(goal)/box.d);
  if(ratio>1.85||ratio<.42)return result(0);
  if(trace){
   const near=(a,p)=>a.some(q=>distance(p,q)<(hard?8:10));
   const ref=goal.flat(),hit=ref.filter(p=>near(pts,p)).length/ref.length,precision=pts.filter(p=>near(ref,p)).length/pts.length;
   return result(Math.min(hit,precision)*100-Math.max(0,ratio-1.3)*36)
  }
  if(!prototypes.length)train();
  const test=normal(pts,b);test.field=field(test);
  const labels=new Map();
  for(const s of prototypes){
   const v=(fit(s,test)+fit(test,s))/2-10*Math.abs(s.ratio-test.ratio);
   let row=labels.get(s.c);if(!row){row=[];labels.set(s.c,row)}
   row.push(v)
  }
  let best=0,target=0;
  for(const [letter,row] of labels){
   row.sort((a,b)=>b-a);
   const score=.6*row[0]+.25*row[1]+.15*row[2];
   // X and x have the same crossings. After normalization, only the
   // original baseline and height distinguish their cases.
   if((c==='x'&&letter==='X'||c==='X'&&letter==='x')&&Math.abs(b.h-box.h)<11)continue;
   if(letter===c)target=score;
   else if(letter!==c&&!(c==='l'&&letter==='i'&&lines.length===1))best=Math.max(best,score)
  }
  const off=Math.abs(b.y-box.y),height=Math.abs(b.h-box.h);
  const placement=/[a-zA-Z]/.test(c)?Math.max(0,off-7)*1.6+Math.max(0,height-10)*1.36:0;
  const penalty=Math.max(0,best-target-1)*2.8+Math.max(0,ratio-1.24)*65+Math.max(0,.8-ratio)*55;
  const dot=/^[ij]$/.test(c)&&!lines.some(line=>size(line).d<14&&line[0][1]<34&&Math.abs(line[0][0]-b.x)<15);
  const splitStem=c==='l'&&lines.length>1&&lines.some(a=>size(a).d<12&&a[0][1]<33);
  const caseSize=/^[CcKkOoPpSsUuVvWwXxYyZz]$/.test(c)&&(height>18||Math.abs(b.y-box.y)>15);
  return result(Math.min(dot||splitStem||caseSize||best-target>4||best>97&&best-target>.45?59:100,target-penalty-placement))
 }
 return {model,grade,glyphs,path}
})()

