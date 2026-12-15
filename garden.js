'use strict';
// Original miniature props. Each SVG is self-contained so shop and garden use the same art.
const badge=(()=>{
 const cache=new Map();
 const classic={2:7,14:9,20:5,21:6,23:8};
 function paint(h,k){
 const colors=[
 ['#92fffc','#11bee3','#1147ab'],['#fff8ad','#ffbd18','#b74e04'],['#ddff80','#69be2b','#146835'],
 ['#ffde80','#dc8532','#813a23'],['#ffba38','#ff5427','#a41239'],['#fff5ff','#bd72ff','#4323ac']][h];
 const palettes={c:colors,g:['#fffec2','#ffbd22','#ad4b0b'],b:['#a0fcff','#37c2f2','#1148a1'],w:['#fff','#ffe6ff','#ab8adc'],s:['#f6faff','#98adc8','#3d4261'],r:['#ffcc99','#ff6755','#ae1734'],p:['#fff1bc','#b3602d','#5d2924'],v:['#efff7e','#78be2f','#1e6837'],l:['#fff','#fff486','#ff8d14']};
 const defs=Object.entries(palettes).map(([id,[a,b,c]])=>'<radialGradient id="'+id+'" cx="34%" cy="20%" r="83%"><stop stop-color="'+a+'"/><stop offset=".53" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient>').join('');
 const svgDefs='<defs>'+defs+'</defs>';
 const tag=(t,z,c,sw=2.2)=>'<'+t+' '+z+' fill="'+(c.length===1?'url(#'+c+')':c)+'" stroke="#582741" stroke-opacity=".55" stroke-width="'+sw+'"/>';
 const path=(d,c,sw)=>tag('path','d="'+d+'"',c,sw);
 const oval=(x,y,a,b,c,sw)=>tag('ellipse','cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"',c,sw);
 const box=(x,y,w,t,r,c)=>tag('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+t+'" rx="'+r+'"',c);
 const turn=(deg,x,y,html)=>'<g transform="rotate('+deg+' '+x+' '+y+')">'+html+'</g>';
 const shine=(x,y)=>'<path transform="translate('+x+' '+y+')" d="M0 -10Q1 0 8 0Q1 0 0 10Q-1 0 -8 0Q-1 0 0 -10" fill="white"/>';
 const gem=(x,y,z,c)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+path('M-18 -7L-9 -16H9L18 -7L0 16Z',c)+path('M-18 -7H18L0 16L-7 -7L0 -16L8 -7L0 16','none',1)+path('M-17 -7L-9 -15L-6 -7Z','#fff',0)+'</g>';
 const base=oval(50,88,39,9,'p')+oval(50,83,38,9,'g');
 const pot=path('M21 57H79L70 89Q50 99 30 89Z','c')+box(17,51,66,14,6,'g')+gem(50,76,.55,'w');
 const crystal=(x,y,deg,c)=>turn(deg,x,y,path('M'+(x-11)+' '+y+'v-29l11 -15l11 15v29Z',c)+path('M'+x+' '+y+'v-44l-10 15Z','#ffffff99',0));
 const geode=crystal(39,67,-34,'g')+crystal(62,66,33,'b')+crystal(51,50,4,'b')+gem(40,63,1,'b')+gem(65,67,.85,'g');
 const flame=path('M48 64C14 63 17 28 34 21Q31 32 41 33Q56 22 48 3Q71 11 65 35Q74 30 74 24C91 50 70 68 48 64Z','r')+path('M50 62Q31 54 45 37L50 45L59 25Q75 56 50 62Z','l');
 const star=path('M50 41L57 54L72 56L61 67L64 81L50 74L36 81L39 67L28 56L43 54Z','g');
 if(k===3){
 const light=[
 oval(50,37,29,28,'b')+oval(38,27,8,5,'white',0)+oval(59,45,10,10,'w')+oval(83,14,7,7,'c')+oval(14,37,7,7,'b'),
 path('M18 29L30 9H70L82 29L67 61H33Z','g')+gem(50,34,1.55,'b'),
 '',
 path('M20 41L33 11L60 7L79 28L73 56L54 67L25 56Z','g')+path('M30 38L41 19L60 17L68 33L60 53L37 51Z','l')+path('M45 50Q34 37 57 23Q62 47 45 50Z','p'),
 flame,oval(50,32,25,25,"c")+gem(50,30,1,"l")][h];
 return svgDefs+base+box(39,44,22,41,6,h===1?'s':'p')+light+box(26,56,48,12,5,'g')+gem(50,66,.48,'c')+shine(31,21)
 }
 if(k===4){
 if(h===2)return svgDefs+base+path('M51 24Q104 43 51 92Q-3 48 51 24Z','p')+path('M17 42Q9 12 47 14L55 4L66 7L60 16Q87 19 83 42Q55 52 17 42Z','v')+gem(50,47,.72,'g')+shine(32,24);
 const wings=[1,-1].map(s=>'<g transform="translate('+(s<0?100:0)+' 0) scale('+s+' 1)">'+path('M34 43Q19 34 3 8Q1 26 10 34L3 31Q6 46 19 51L10 50Q19 64 33 63Z','c')+'</g>').join('');
 const edge=h===3?'p':'g';
 return svgDefs+(h===4?wings:'')+box(12,34,76,57,8,edge)+box(17,26,66,61,12,'c')+box(14,52,72,9,3,edge)+box(22,26,9,59,3,edge)+box(69,26,9,59,3,edge)+(h===5?path('M24 44L38 52L50 34L62 52L76 44L67 73H33Z','g'):h===0?star:gem(50,59,1,h===3?'g':'l'))+shine(26,29)
 }
 const props={
 50:()=>crystal(28,68,-19,'c')+crystal(70,62,19,'b')+crystal(50,49,0,'c')+pot+shine(46,17),
 51:()=>oval(50,51,43,43,'g')+oval(50,51,36,36,'c')+path('M19 33L35 43L50 21L65 43L81 33L72 68H28Z','g')+gem(50,50,.65,'b'),
 52:()=>base+box(23,42,54,42,6,'c')+path('M12 43L50 5L88 43Z','g')+gem(50,39,.79,'b')+box(40,56,20,28,9,'g')+shine(48,10),
 0:()=>path('M43 65L37 45Q7 44 10 22Q15 12 21 26Q24 35 38 34L36 9Q42 0 49 9L52 27Q62 28 62 14Q71 4 74 18Q75 36 53 39L55 49Q76 47 78 31Q89 24 90 36Q85 58 60 61Z','r')+pot+shine(44,18),
 1:()=>[ -56,-28,0,28,56].map(a=>turn(a,50,75,oval(50,44,15,36,a?'w':'r'))).join('')+oval(50,75,44,17,'c')+oval(50,59,23,23,'w')+shine(42,47),
 10:()=>base+geode+shine(45,21),
 11:()=>Array.from({length:8},(_,n)=>turn(45*n,50,50,box(41,4,18,24,4,'g'))).join('')+oval(50,50,36,36,'g')+oval(50,50,25,25,'s')+gem(50,50,1,'b')+shine(29,26),
 12:()=>geode+path('M10 46H90L78 79H22Z','s')+box(7,41,86,11,4,'g')+gem(50,60,.69,'b')+[29,71].map(x=>oval(x,82,13,13,'p')+oval(x,82,6,6,'g')).join(''),
 22:()=>base+box(26,20,14,67,5,'p')+box(54,30,4,44,2,'g')+box(80,30,4,44,2,'g')+box(48,69,42,9,3,'p')+oval(29,31,26,22,'v')+oval(71,27,26,19,'v')+oval(48,20,25,18,'v')+oval(72,34,6,6,'r')+oval(25,24,6,6,'r'),
 30:()=>box(37,7,26,60,12,'v')+turn(-22,30,44,oval(28,38,12,21,'v'))+turn(30,68,43,oval(71,38,11,18,'v'))+oval(52,9,11,7,'r')+pot+shine(43,23),
 31:()=>oval(50,51,44,43,'p')+oval(50,48,39,37,'c')+'<path d="M79 79C43 92 13 67 23 37S80 8 79 44S34 74 39 44Q44 27 59 41Q66 52 53 52" fill="none" stroke="#ffeaac" stroke-width="8"/>'+shine(26,25),
 32:()=>base+oval(50,74,39,13,'p')+turn(9,50,56,oval(50,56,29,13,'c'))+turn(-10,47,40,oval(47,37,22,12,'p'))+gem(51,18,.86,'g')+shine(46,12),
 40:()=>[-48,-25,0,25,48].map(a=>turn(a,50,62,path('M50 63Q20 45 50 7Q80 45 50 63Z',a?'c':'l'))).join('')+pot+shine(52,29),
 41:()=>base+path('M50 7C24 7 0 84 50 85C100 84 76 7 50 7Z','c')+path('M18 58L29 47L38 57L50 34L61 56L73 45L81 57L66 68L51 54L36 69Z','l')+shine(43,23),
 42:()=>flame+path('M5 86L32 35H68L95 86Q52 100 5 86Z','p')+path('M15 67L32 34H68L84 67L67 55L64 72L49 52L36 82L33 55Z','c')+oval(50,35,19,5,'l')+oval(14,32,6,6,'r')+oval(84,14,5,5,'g')
 };
 return svgDefs+props[h*10+k]()
 }
 return (h,k)=>{
 const key=h*10+k;
 if(key in classic)return tile(classic[key]);
 if(!cache.has(key)){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke-linejoin="round">'+paint(h,k)+'</svg>';
 cache.set(key,'<img alt="" src="data:image/svg+xml,'+encodeURIComponent(svg)+'">')
 }
 return cache.get(key)
 }
})();
