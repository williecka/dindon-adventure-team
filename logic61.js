function puzzles({j,h,w,rows,R,num,ask,shuffle}){
 const route=[
  ['up down line day order cycle alt','up gap pos day order cycle alt'],
  ['gap day turn order cycle alt back','gap day turn order cycle inc back'],
  ['cycle turn day order inc stick back','cycle turn day exclude inc stick back'],
  ['inc cycle day exclude stick sure times','alt cycle day exclude stick sure times'],
  ['alt day cycle exclude times sure back','inc day cycle exclude times sure back']
 ][j-3][+h].split(' ')[w];
 const dyes=['紅','黃','藍','綠','紫','白'],days=[...'一二三四五六日'].map(x=>'星期'+x);
 for(let i=0;i<220&&rows.length<72;i++){
  const a=2+R(j===3?9:j*4),b=2+R(j===3?(h?6:3):j+3),c=1+R(b-1),d=2+R(4);
  const who=shuffle(['小青','小紅','小美','小米','小白','阿福','小天','阿樂']).slice(0,4),[x,y,z,u]=who;
  const colors=shuffle(dyes).slice(0,4),[red,blue,green,yellow]=colors;
  const calc=(p,v,f)=>num(p,v,f+' ＝ '+v+'。');
  switch(route){
  case 'line':calc(x+'左邊有 '+a+' 人，右邊有 '+b+' 人。連自己共幾人？',a+b+1,a+' ＋ 1 ＋ '+b);break;
  case 'pos':calc('共 '+(a+b)+' 人，'+x+'從前數第 '+a+'，從後數是第幾？',b+1,(a+b)+' − '+a+' ＋ 1');break;
  case 'day':{
   const k=R(7),prior=j>=5||h,n=1+R(6)+(h||j>=4?7*(1+R(j-2)):0),extra=h&&j>=5?1+R(6):0;
   const offset=(prior?-n:n)+extra,ans=days[(k+offset+700)%7];
   ask('今天是'+days[k]+'，'+n+' 天'+(prior?'前':'後')+(extra?'再過 '+extra+' 天':'')+'是星期幾？',ans,shuffle(days),'每 7 天一輪，從今天往'+(offset<0?'前':'後')+'數 '+Math.abs(offset%7)+' 天，是'+ans+'。');break
  }
  case 'turn':{
   const dirs=[...'↑→↓←'],k=R(4),n=1+R(j>4?6:3),other=h?1+R(3):0;
   if(other&&n%4===other%4)continue;
   const reverse=h&&j>4,left=!h&&R(2),start=(k+(left?-n:n)-other+12)%4;
   ask((reverse?'箭頭':'箭頭 '+dirs[k])+ ' 每次轉 90°，'+(left?'左':'右')+'轉 '+n+' 次'+(other?'再左轉 '+other+' 次':'')+(reverse?'後指向 '+dirs[start]+'，原本指哪裡？':'，最後指哪裡？'),dirs[reverse?k:start],dirs,dirs[k]+(left?' 左轉 ':' 右轉 ')+n+' 次到 '+dirs[(k+(left?-n:n)+8)%4]+(other?'，再左轉 '+other+' 次到 '+dirs[start]:'')+'。',{rank:n+other+Number(reverse)});break
  }
  case 'order':{
   const k=h?[0,2,3][R(3)]:R(4),clues=shuffle([x+'比'+y+'早',z+'比'+y+'晚',u+'比'+z+'晚']);
   ask((h?y+'第 2，'+x+'比'+z+'早，'+u+'比'+z+'晚':clues.join('，'))+'。四人中誰第 '+(k+1)+' 個到？',who[k],who,'由早到晚是'+who.join('、')+'。');break
  }
  case 'cycle':{
   const n=j===3?3:4,unit=colors.slice(0,n),pos=5+R(j*5),skip=h?1+R(n-1):j>=6?1:0;
   const k=(pos-1+(h?-skip:skip)+n)%n;
   ask(unit.join('、')+'循環排列，第 '+pos+' 張'+(skip?'往'+(h?'前':'後')+' '+skip+' 張':'')+'是什麼色？',unit[k],colors,'每 '+n+' 張一組，第 '+(pos+(h?-skip:skip))+' 張是組內第 '+(k+1)+' 張。');break
  }
  case 'exclude':{
   const four=h||j===7,flip=R(2),harder=h&&j===7;
   const first=four?u+'拿'+yellow:y+'拿'+blue,second=four?z+'沒拿'+red+'或'+blue:x+'沒拿'+green;
   const detail=(flip?[second,first]:[first,second]).join('，')+(four?'，'+x+'沒拿'+blue:'');
   ask((four?who:who.slice(0,3)).join('、')+'各拿不同色（'+colors.slice(0,four?4:3).join('、')+'）。'+detail+'。'+(harder?blue+'色是誰拿的？':(four?y:z)+'拿哪色？'),harder?y:four?blue:green,harder?who:four?colors:[red,blue,green,'無法確定'],(four?u+'拿'+yellow+'，'+z+'只能拿'+green+'，':'')+x+'拿'+red+'，'+y+'拿'+blue+'，'+z+'拿'+green+'。',{rank:flip+Number(four)});break
  }
  case 'stick':{
   const n=a+2+R(10),removed=h?c:0;
   if(n-removed<2)continue;
   if(h&&j>=6)calc('一排相連正方形共用 '+(3*n+1)+' 根小棒。相鄰共用一邊，共幾個正方形？',n,'第一個用 4 根，之後每個加 3 根。（'+(3*n+1)+' − 1）÷ 3');
   else calc('一排 '+n+' 個正方形，相鄰共用一邊。'+(h?'從尾端拆到少 '+removed+' 個，':'')+'圖形共需幾根小棒？',3*(n-removed)+1,'第一個 4 根，之後每個加 3 根。4 ＋ 3 × '+(n-removed-1));break
  }
  case 'sure':{
   const r=h||j===7?d:1,k=h&&j===7?a:0;
   calc('有 '+(a+r)+' 顆'+red+'球、'+b+' 顆'+blue+'球'+(k?'、'+k+' 顆'+green+'球':'')+'。不看顏色，至少取幾顆才保證有 '+r+' 顆'+red+'球？',b+k+r,'先取完其他顏色，再取 '+r+' 顆。'+(b+k)+' ＋ '+r);break
  }
  case 'back':{
   const n=j>=5?c:0,m=h&&j===7?d:1,v=((a+b)*d-n)*m;
   calc('一個數加 '+b+'，乘 '+d+(n?'，減 '+n:'')+(m>1?'，再乘 '+m:'')+' 後得到 '+v+'。原數是多少？',a,'反過來算，（'+v+(m>1?' ÷ '+m:'')+(n?' ＋ '+n:'')+'）÷ '+d+' − '+b);break
  }
  default:{
   const down=route==='down'||route==='gap'&&h,neg=route==='alt'&&(h||j>=4),reverse=route==='times'&&h;
   const seq=[down?a+5*b:a];
   for(let k=0;k<5;k++){
    const t=seq[k];
    seq.push(route==='times'?t*2+c:route==='inc'?t+b+k*(h&&j===7?2:1):route==='alt'&&k%2?t+(neg?-c:c):t+(down?-b:b))
   }
   const at=reverse?0:route==='gap'||route==='inc'&&h?1+R(4):5;
   const why=route==='times'?'每次乘 2 再加 '+c+(h?'，反推先減再除以 2':''):route==='inc'?'先加 '+b+'，每次多加 '+(h&&j===7?2:1):route==='alt'?'輪流加 '+b+'、'+(neg?'減 ':'加 ')+c:'每次'+(down?'減 ':'加 ')+b;
   const ans=seq[at];seq[at]='？';
   num(seq.join('、'),ans,why+'。',{label:'找規律，填問號'})
  }}
 }
}
function mosaics({j,h,w,cross,put,rows,shuffle,R}){
 // c = connected, p = scattered, l/u = copy halves, x/y = complete reflections.
 const plan=[
 ['ccpcppp','cppcppx'],['ccpppxy','ccppply'],['cpppxyH','ppluxHV'],['cpplxyH','cppxyHV'],
 ['cpluxHV','plxyHVR'],['cxyHVRQ','pHVzRQT'],['xyHVzRQ','HVzRQLT'],['HVzRQLT','HVzRQLT']
 ][j][+h][w];
 const code=cross?(['ccpcpxy','cppluxy','pluxyHV','plxyHVz','lxyHVzR','xyHVzRQ','xyHVzQL','xyHVzQT'][j][w]):plan;
 const mode={c:'照著畫',p:'照著畫',l:'左半照搬到右半',u:'上半照搬到下半',x:'補成左右對稱',y:'補成上下對稱',z:'補成中心對稱',H:'左右鏡像',V:'上下鏡像',R:'轉半圈',Q:'向右轉 90°',L:'向左轉 90°',T:'向右轉 90° 再左右翻轉'}[code];
 const size=(h?[3,4,4,5,5,5,6,6]:[3,3,4,4,5,5,6,6])[j],n=size,m=n-1,half=Math.floor(n/2);
 const starter='luxyz'.includes(code),vertical='uy'.includes(code);
 for(let r=0;r<320&&rows.length<64;r++){
  const model=Array(n*n).fill(false),indices=model.map((_,i)=>i);
  const spots=indices.filter(i=>!starter||(vertical?Math.floor(i/n):i%n)<half);
  const target=model.slice(),base=j<2?[[2,3,3,4,4,4,5],[3,4,4,5,6,3,3]][j][w]+Number(h):3+Math.floor(j/2)+Number(h)+w;
  const many=starter&&size===3?1+R(2):starter?Math.min(spots.length-1,Math.max(2,Math.floor(base*.55))+R(2)):Math.min(n*n-2,base+R(2));
  const dist=(i,k)=>Math.abs(i%n-k%n)+Math.abs(Math.floor(i/n)-Math.floor(k/n));
  for(let t=0;t<many;t++){
   const open=spots.filter(i=>!model[i]),near=open.filter(i=>model.some((v,k)=>v&&dist(i,k)===1));
   const pool=code==='c'&&near.length?near:open;
   model[pool[R(pool.length)]]=true
  }
  for(const i of indices){
   const x=i%n,y=Math.floor(i/n),coord=(x,y)=>y*n+x;
   const to={H:coord(m-x,y),V:coord(x,m-y),Q:coord(m-y,x),L:coord(y,m-x),R:coord(m-x,m-y),T:coord(y,x),z:coord(m-x,m-y),x:coord(m-x,y),y:coord(x,m-y),l:i+n-half,u:i+n*(n-half)}[code]??i;
   if(model[i]){target[to]=true;if(starter)target[i]=true}
  }
  if(starter&&size%2&&code!=='z')for(let k=0;k<n;k++){
   if(R(2))model[vertical?half*n+k:k*n+half]=target[vertical?half*n+k:k*n+half]=true
  }
  const delta=target.filter((v,k)=>v!==model[k]).length;
  if(!delta&&!['c','p'].includes(code))continue;
  if(code==='p'&&model.every((v,i)=>!v||model.some((u,k)=>u&&dist(i,k)===1)))continue;
  put({draw:true,model,target,mode,size,starter,topic:mode+' · '+(w+1)+'-'+(rows.length+1),a:'完成',choices:['完成','調整'],why:'圖案完成了！',rank:many*3+delta+model.filter((v,i)=>v&&(!model[i-1]||i%n===0)).length})
 }
}

