'use strict';
// Edition 61 is frozen for notebook lookups. Edition 62 has a separate id space.
// Every authored variant has an explicit task, independently of the pictures or numbers.
const archive61=new Map();
function priorLesson(id,j){
 const h=id.startsWith('X'),s=h?+id[1]:'dMLAN'.indexOf(id[0]),n=Number(id.slice(h?2:1))-10000;
 const w=Math.floor(n/1000),cross=n%1000>=500,key=[s,j,h,w,cross].join('/');
 if(!archive61.has(key))archive61.set(key,originalRows(s,j,h,w,cross));
 const old=archive61.get(key)[n%500];
 const row=old.draw?old:polish62(correct61(old,s,j,h,w,cross,n%500))||old;
 return {...row,id,choices:row.draw?row.choices:mix(row.choices)}
}
function rename62(t,prompt,a,choices,why,kind,options={}){
 const en=!t.zh,seq=options.sequence??t.sequence;
 const parts=String(a).split(' / ');
 let n=0;
 const full=prompt.includes('___')?prompt.replace(/___/g,()=>parts[n++]||String(a)):prompt+' '+a;
 const res={...t,label:t.zh&&!t.bridge?kind:t.label,explain:undefined,silent:false,prompt,a:String(a),choices:choices.map(String),why,kind,
  topic:prompt+(seq?' '+describe(seq.join(' ')):''),
  ...(en?{voice:prompt,full}:{}),...options};
 return res
}
function numeric62(t,p,v,wrong,why,kind,opt={}){
 const n=t.choices.length;
 const values=[v,...wrong,v+1,v-1,v+2,v-2,v+3].map(x=>+x.toFixed(4)).filter(x=>x>=0);
 return rename62(t,p,v,[...new Set(values)].slice(0,n),why,kind,opt)
}
function correct61(t,s,j,h,w,cross,i){
 if(t.draw)return drawing62(t,j,h,w,cross,i,false);
 if(s===0&&!cross)return language62(t,j,h,w,i);
 if(s===1&&!cross)return math62(t,j,h,w,i);
 if(s===2&&!cross)return logic62(t,j,h,w,i);
 if(s===4&&!cross)return science62(t,j,h,w,i);
 return bridge62(t,s,j,w,i)
}
function identity62(t){
 if(t.draw)return [t.mode,t.model.map(Number).join(''),t.seedGrid?.map(Number).join('')].join('/');
 // Some tasks, e.g. "which one is different?", use the options as part of the question.
 const evidence=t.variant||!t.prompt&&!t.photo?t.choices.slice().sort().join('/'):null;
 return [t.prompt,t.photo,t.sequence?.join(''),evidence].join('|')
}
function polish62(t){
 if(!t||t.draw)return t;
 if(t.choicePics)t={...t,choicePics:Object.fromEntries(t.choices.map(c=>[c,t.choicePics[c]]))};
 if(t.sequence?.includes('🍎')&&t.sequence.includes('🍏')){
  const precise=v=>v?.replace(/(?<!青|紅)蘋果/g,'紅蘋果');
  t={...t,prompt:precise(t.prompt),topic:precise(t.topic),a:precise(t.a),choices:t.choices.map(precise),why:precise(t.why)}
 }
 if(t.zh&&t.sequence){
  t.prompt=t.prompt.replace(/拿走([^，0-9 ]+)圖卡，還剩/,'拿走所有$1圖卡，還剩');
  t.topic=t.prompt+' '+describe(t.sequence.join(' '));
 }
 return t
}
function rows62(s,j,h,w,cross){
 const avoid=new Set(h&&!cross?Array.from({length:7},(_,w)=>lessonBank62(s,j,false,w,false)).flat().map(identity62):[]);
 const original=originalRows(s,j,h,w,cross),active=[],seen=new Set();
 function append(t){
  if(!t)return;
  t=polish62(t);
  if(avoid.has(identity62(t)))return;
  if(!t.draw){const weight=challengeWeight(t,s,j);if(Number.isFinite(weight))t={...t,rank:.3*t.rank+.7*weight}}
  const {a,choices,draw}=t;
  const key=draw?[t.mode,t.size,t.model.map(Number).join(''),t.seedGrid?.map(Number).join('')].join('|'):
    [t.prompt,t.sequence?.join(''),t.photo,t.label,t.variant].join('|');
  if(seen.has(key))return;
  seen.add(key);
  if(!draw&&(new Set(choices).size!==(j<2?3:4)||!choices.includes(a)||choices.some(v=>!v)))throw Error('Bad choices '+[j,s,h,w,t.prompt,choices]);
  if(active.length>=500)throw Error('Course exceeds ID reservation');
  const id=(h?'X'+s:'dMLAN'[s])+(20000+1000*w+(cross?500:0)+active.length);
  active.push({...t,id,tier:w,expert:h,bridge:cross})
 }
 original.forEach((t,i)=>{
  const row=correct61(t,s,j,h,w,cross,i);
  if(!row)return;
  append(row);
  if(s===3)append(drawing62(t,j,h,w,cross,i,true));
  else if(cross)append(applicationVariant(row,s,j,w,i));
  else if(s===0)append(languageVariant(row,j,h,w,i));
  else if(s===1)append(mathVariant(row,j,h,w,i));
  else if(s===2)append(logicVariant(row,j,h,w,i));
  else append(scienceVariant(row,j,h,w,i))
 });
 return active
}

function drawing62(t,j,h,w,cross,i,fix){
 const {size:n,model}=t,m=n-1;
 let mode=t.mode,target=t.target.slice(),starter=t.starter;
 const instructions={
 '照著畫':'看清每排的位置。','補成左右對稱':'左右離中線一樣遠。','補成上下對稱':'上下離中線一樣遠。',
 '補成中心對稱':'轉半圈後要重合。','左半照搬到右半':'向右搬，不翻面。','上半照搬到下半':'向下搬，不翻面。',
 '左右鏡像':'每排左右對調。','上下鏡像':'最上排換到最下排。','轉半圈':'上下左右都對調。',
 '向右轉 90°':'上邊轉到右邊。','向左轉 90°':'上邊轉到左邊。','向右轉 90° 再左右翻轉':'先右轉，再左右換。'
 };
 let tip=instructions[mode];
 const map=f=>model.map((_,k)=>f(k%n,Math.floor(k/n),k));
 if(j===0&&w<5&&!cross){
  const amount=(h?[3,4,4,5,5]:[2,3,3,4,4])[w];
  if(model.filter(Boolean).length!==amount)return null;
 }
 if(mode==='照著畫'&&((j<2&&w>=3)||cross&&w>=1||j===2&&w>=2)){
  const horizontal=w%2===1;
  mode=horizontal?'只畫上面兩排':'只畫左邊兩列';
  tip=horizontal?'下面的格子空著。':'右邊的格子空著。';
  target=map((x,y,k)=>model[k]&&(horizontal?y<2:x<2));
  if(!target.some(Boolean)||target.every((v,k)=>v===model[k])){
   mode='只畫外圈';tip='中間不要上色。';
   target=map((x,y,k)=>model[k]&&(x===0||x===m||y===0||y===m))
  }
 }
 if(j===0&&!cross&&w===5){
  mode='只畫外圈';tip='外圈照畫，中間空著。';target=map((x,y,k)=>model[k]&&(x!==1||y!==1))
 }
 if(j===0&&!cross&&!h&&w===6){
  mode='只畫十字區';tip='只看中間一排和中間一列。';target=map((x,y,k)=>model[k]&&(x===1||y===1))
 }
 if(j===0&&h&&!cross&&w<3){
  mode=['只畫最上排','只畫最左列','只畫下面兩排'][w];
  tip=['只看第一排。','只看第一列。','最上排空著。'][w];target=map((x,y,k)=>model[k]&&[y===0,x===0,y>=1][w])
 }
 if(j===0&&h&&!cross&&w===4){mode='只畫右邊兩列';tip='最左一列空著。';target=map((x,y,k)=>model[k]&&x>=1)}
 if(j===2&&h&&!cross&&w===4){mode='補成中心對稱';tip=instructions[mode];target=map((x,y,k)=>model[k]||model[n*n-1-k])}
 if(j===7&&h&&!cross){
  // Higher grades combine operations. A negative image changes both filled and empty cells.
  if(w===2){
   mode='中心對稱再反色';tip='補成中心對稱，再交換空白和顏色。';
  }else{mode=['左右翻再反色','上下翻再反色','','轉半圈再反色','右轉 90° 再反色','左轉 90° 再反色','右轉再左右翻再反色'][w];
   tip='反色時，有色變空白，空白變有色。';
  }
  const src=[(x,y)=>y*n+m-x,(x,y)=>(m-y)*n+x,null,(x,y)=>n*n-1-y*n-x,(x,y)=>(m-x)*n+y,(x,y)=>x*n+m-y,(x,y)=>x*n+y][w];
  target=map((x,y,k)=>w===2?!(model[k]||model[n*n-1-k]):!model[src(x,y)]);
  starter=false
 }

 if(!target.some(Boolean)||target.every(Boolean)||mode!=='照著畫'&&target.every((v,k)=>v===model[k]))return null;
 let seedGrid;
 if(fix){
  // Give a partially incorrect attempt to debug, mixing missing and unwanted marks.
  seedGrid=target.slice();
  const misses=target.flatMap((v,k)=>v?[k]:[]),extra=target.flatMap((v,k)=>!v?[k]:[]);
  const num=Math.min(misses.length,extra.length,1+Math.floor((j+w+Number(h))/5));
  for(let k=0;k<num;k++){seedGrid[misses[(i+k)%misses.length]]=false;seedGrid[extra[(i*3+k)%extra.length]]=true}
  if(mode==='照著畫'&&w<2)seedGrid=seedGrid.map((v,k)=>w===0?v&&target[k]:v||target[k]);
  if(seedGrid.every((v,k)=>v===model[k])&&mode!=='照著畫')return null;
  mode=mode==='照著畫'&&w<2?(w===0?'補漏格・':'擦多餘・')+mode:'修圖・'+mode
 }
 return {...t,mode,target,starter,seedGrid,tip,why:tip,kind:fix?'找錯並修圖':'按規則畫圖',topic:mode+' · '+(w+1)+'-'+(i+1),rank:t.rank+(fix?.5:0)}
}

function math62(t,j,h,w,i){
 const {prompt:p,a,sequence:seq}=t,ns=(p.match(/\d+(?:\.\d+)?/g)||[]).map(Number),[x,y,z,k]=ns;
 let why=t.why,question=p.replace('幾 本','幾本');
 if(!j){
  if(w===1){
   const goal=seq.find(v=>p.startsWith('數一數，'+describe(v))||p.replace('小鳥','鳥').startsWith('只看'+describe(v)));
   const count=Number(a);
   if(!goal)return t;
   if(h)return numeric62(t,'只看'+describe(goal)+'。再放 1 張，這種有幾張？',count+1,[count,count-1,count+2],'找到 '+count+' 張，再加 1 張。','分類再增加');
   if(!h)return numeric62(t,'再放 1 '+counters[goal]+describe(goal)+'，共有幾'+counters[goal]+'？',count+1,[count,count-1,count+2],'原有 '+a+' '+counters[goal]+'，再加 1，變成 '+(count+1)+'。','增加一個');
  }
  if(w===2&&!h){
   const n=seq.length;
   return numeric62(t,'有 5 個空位，每張圖放一格。還空幾格？',5-n,[n,4-n,6-n,0],'放了 '+n+' 張，5 − '+n+' ＝ '+(5-n)+'。','湊滿五格')
  }
  if(h&&w===2){
   const icon=seq.find(v=>p.replace('小鳥','鳥').startsWith('只看'+describe(v))),n=Number(a);
   return numeric62(t,'拿走 1 張'+describe(icon)+'圖卡，這種還有幾張？',n-1,[n,n-2,n+1],'原有 '+n+' 張，拿走 1 張後剩 '+(n-1)+' 張。','分類再減一')
  }
  return {...t,kind:'看圖解題'}
 }
 if(j===1&&w===5&&h){
  const left=y,removed=x;
  question='先送出 '+removed+' 顆球，又拿到 1 顆，現在有 '+(left+1)+' 顆。原有幾顆？';
  why='先扣掉拿到的，再加回送出的。'+(left+1)+' − 1 ＋ '+removed+' ＝ '+a+'。'
 }
 if(j===2&&w===4&&h){
  question='送出 '+(x-y)+' 本書，還剩 '+y+' 本。原本有幾本？';
  return numeric62(t,question,x,[x-y,y,x-1,x+1],'把送出的加回來，'+(x-y)+' ＋ '+y+' ＝ '+x+'。','反推原量')
 }
 if(j===2&&w===5&&!h)question=p.replace('剩幾元','現在有幾元');
 if(j===2&&w===5&&!h&&i%2){
  question='小美有 '+x+' 元，小安有 '+y+' 元。兩人相差幾元？';
  return numeric62(t,question,Math.abs(x-y),[x+y,x,y,Math.abs(x-y)+1],'大數減小數，'+Math.max(x,y)+' − '+Math.min(x,y)+' ＝ '+Math.abs(x-y)+'。','比較差量')
 }
 if(j===3&&w===6&&h)why='書費 '+x*y+' 元，筆費 '+z*k+' 元，找回 200 − '+x*y+' − '+z*k+' ＝ '+a+' 元。';
 if(j===4&&w===3)why=x+' ÷ '+y+' ＝ '+Math.floor(x/y)+' 餘 '+x%y+'。'+(h?'剩下的人還要再搭一輛車。':'最後一輛沒坐滿，不算在內。');
 if(j===4&&w===6)why='周長是（'+x+' ＋ '+y+'）× 2。每圈扣掉 '+z+' 公尺，'+(2*(x+y)-z)+' × '+k+' ＝ '+a+'。';
 if(j===5&&w===4&&h)why='相隔 '+((z-x)*60-y+k)+' 分鐘。每分鐘 60 秒，'+((z-x)*60-y+k)+' × 60 ＝ '+a+'。';
 if(j===5&&w===6)why='大面積減小面積，'+x+' × '+y+' − '+z+' × '+z+' ＝ '+(x*y-z*z)+'。'+(h?'再乘 2，得 '+a+' 張。':'');
 if(j===6&&w===2){
  question='每段繩長 '+x+' 公尺，'+y+' 段'+(h?'接成一條（不重疊）。再加幾公尺才到 100 公尺？':'共幾公尺？');
  why=(h?'先合起來，再算差。':'段長乘段數。')+t.why
 }
 if(j===6&&w===6)why='水深多 '+(k-z)+' 公分，增加 '+x*y*(k-z)+' 毫升。'+(h?'除以 1000 得 '+a+' 公升。':'底面積乘增加的水深。');
 if(j===7&&w<=1)why=(w===0?'每份 '+z+' ÷ '+x:'每份 '+z+' ÷ '+(x+y))+' ＝ '+(w===0?z/x:z/(x+y))+'。'+why.split('，').at(-1);
 if(j===7&&w===5&&h)question='兩輛車同時相向行駛，時速分別為 '+x+' 和 '+y+' 公里。'+z+' 小時後相遇，原本相距幾公里？';
 if(j===7&&w===6)why='距離 '+y+' ＋ '+ns.at(-1)+' ＝ '+(y+ns.at(-1))+' 公里。'+(h?'休息也算，':'')+'總時間 '+(x+ns.at(-2)+Number(h))+' 小時，兩者相除得 '+a+'。';
 if(/^\d+(?:\.\d+)? [＋−×] \d+(?:\.\d+)? ＝/.test(p)){
  if(p.includes('×'))why=x+' 的 '+y+' 倍是 '+a+'。';
  if(j===2&&w===3&&p.includes('＋'))why='先湊十，'+x+' 加 '+(10-x)+' 是 10，再加 '+(+a-10)+'。';
  if(j===2&&w===4&&p.includes('−'))why='先減到 10，再減 '+(10-a)+'，剩 '+a+'。';
  if(j===5)why='小數點對齊後再算。'+t.why
 }
 if(j===5&&w===0)why='先算乘法，'+y+' × '+z+' ＝ '+y*z+'。'+t.why;
 if(j===5&&w===1)why='先算括號得 '+(x+y)+'。'+t.why;
 return {...t,prompt:question,topic:question+(seq?' '+describe(seq.join(' ')):''),why,kind:'理解與計算'}
}
// Represent a quantity in another way or infer a missing value. No distractor
// can be a second valid equation: every expression is built with its value.
function mathVariant(t,j,h,w,i){
 const {prompt:p,sequence:seq}=t,v=Number(t.a);
 if(seq){
  const tiles=[...new Set(seq)],x=tiles[i%tiles.length],a=seq.filter(k=>k===x).length,n=seq.length;
  if(!j&&w===1){const k=h?2:1;return numeric62(t,'再放 '+k+' 張'+describe(x)+'圖卡。全部共有幾張？',n+k,[n,a,n+k+1], '原有 '+n+' 張，放入後共有 '+(n+k)+' 張。','先合計再增加')}
  if(!j&&w<3||j===1&&w===0){
   const k=1+i%Math.max(1,Math.min(2,a)),take=w===2||j===1;
   const p=take?'圈起 '+k+' 張'+describe(x)+'圖卡。這種還有幾張沒圈？':'每張'+describe(x)+'圖卡要貼 1 顆星，需要幾顆？';
   const r=take?a-k:a;
   return numeric62(t,p,r,[a+1,r-1,r+1,a],take?'有 '+a+' 張，扣掉圈起來的 '+k+' 張，剩 '+r+' 張。':'每張配一顆，'+a+' 張配 '+a+' 顆。','一一配對')
  }
  if(w===3||w===4){
   const more=w===4;
   return numeric62(t,more?'把所有'+describe(x)+'圖卡收起來，還剩幾張？':'不是'+describe(x)+'的圖卡有幾張？',n-a,[a,n,n-a+1,n-a-1],'全部 '+n+' 張，扣掉 '+a+' 張，剩 '+(n-a)+' 張。','反向分類')
  }
  const y=tiles[(i+1)%tiles.length],b=seq.filter(k=>k===y).length,more=a>b?x:y,less=a>b?y:x;
  if(a===b||!y)return;
  return numeric62(t,'要讓'+describe(less)+'和'+describe(more)+'圖卡一樣多，要補幾張'+describe(less)+'？',Math.abs(a-b),[a,b,a+b,0],'補上相差的張數，'+Math.max(a,b)+' − '+Math.min(a,b)+' ＝ '+Math.abs(a-b)+'。','補到一樣多')
 }
 if(!Number.isFinite(v))return;

 const ns=(p.match(/\d+(?:\.\d+)?/g)||[]).map(Number),[x,y,z,k]=ns;
 if(j<=2){
  if(j===1&&h&&w===1){
   return numeric62(t,'小安有 '+y+' 顆糖。小美比他多 '+v+' 顆。小美有幾顆？',x,[v,y,x-1],'把多的加上去，'+y+' ＋ '+v+' ＝ '+x+'。','從差量求總量')
  }
  if(j===1&&!h&&w===1){
   const big=Math.max(x,y),small=Math.min(x,y);
   return rename62(t,'兩堆有 '+small+' 顆和 '+big+' 顆球。要兩堆一樣多，哪一堆要補球？',small+' 顆',[small+' 顆',big+' 顆','都不用補'],'要補比較少的一堆。','比較再判斷')
  }
  if(j===2&&!h&&w===1){
   const sorted=ns.slice().sort((a,b)=>a-b);
   return rename62(t,ns.join('、')+' 由小到大排，第 2 個是多少？',sorted[1],ns,'順序是 '+sorted.join('、')+'。','重新排序')
  }
  if(j===1&&h&&(w===2||w===3)){
   const left=w===2?x:y,total=w===2?y:x;
   return numeric62(t,w===2?'小兔有 '+left+' 顆糖，再拿 '+v+' 顆。離 6 顆還差幾顆？':'吃掉 '+v+' 顆糖後剩 '+left+' 顆。原有幾顆？',w===2?6-total:total,[v,left,total-1,total+1],w===2?'先合起來有 '+total+' 顆，再用 6 減 '+total+'。':'加回吃掉的 '+v+' 顆，'+left+' ＋ '+v+' ＝ '+total+'。','換起點思考')
  }
  if(j===2&&h&&w===1){
   const sorted=ns.slice().sort((a,b)=>a-b);
   return numeric62(t,ns.join('、')+' 去掉最大的數後，剩下的最大和最小相差多少？',sorted[2]-sorted[0],[v,sorted[1]-sorted[0],sorted[2]],'排序後去掉 '+sorted[3]+'，再用 '+sorted[2]+' 減 '+sorted[0]+'。','排除後比大小')
  }
  if(w>=4){
   const max=j===1?10:20,more=v<max&&i%2===0||v===0,delta=more?1:-1;
   if(v+delta<0)return;
   const target=j===2&&i%4===3?v+2:i%3===0?v:v+delta;
   return rename62(t,p+' 小安說是 '+target+'，對嗎？',target===v?'剛剛好':target===v+2?'多算 2':more?'多算 1':'少算 1',['剛剛好','多算 1','少算 1',...(j===2?['多算 2']:[])],t.why+(target===v?'剛好答對。':target>v?'多算了 '+(target-v)+'。':'少算了 1。'),'判斷對錯')
  }
  const max=j===1?5:w===0?10:20,step=Math.min(1+i%(j===1?2:4),max-v);
  if(step<1||v===0)return;
  const missing=i%2===0;
  return numeric62(t,missing?'□ ＋ '+step+' ＝ '+(v+step)+'，□ 是多少？':'有 '+(v+step)+' 顆球，拿走幾顆還剩 '+step+' 顆？',v,[step,v+step,v-1,v+1],(v+step)+' − '+step+' ＝ '+v+'。','逆向填空')
 }
 return mathModel(t,j,h,w,i,ns,v)
}

function mathModel(t,j,h,w,i,ns,v){
 const [x,y,z,k]=ns, p=t.prompt;
 const q=(p,r,why,others=[],step=1)=>numeric62(t,p,r,[...others,r-step,r+step,r+2*step,r+3*step],why,'換個方向解');
 
 if(j===3){
  if(!w&&h)return q('我有 '+x+' 枚十元和幾枚一元。花掉 '+z+' 元，剩 '+v+' 元。一元原有幾枚？',y,'先加回 '+z+' 元，原有 '+(v+z)+' 元，再扣掉 '+10*x+' 元。',[x,z,10-y]);
  if(w===3&&h)return q('每盒 '+x+' 支筆，拿走一盒後剩 '+v+' 支。原有幾盒？',y,'剩 '+(y-1)+' 盒，拿走的也要加回來。',[y-1,x,x+y]);
  if(w===3)return q('把 '+x*y+' 支筆平均裝進 '+x+' 盒。每盒幾支？',y,x+' 個 '+y+' 合起來是 '+x*y+'。',[x,y+1,x*y]);
  if(w===0)return q('有 '+(10*x+y)+' 元，換成最多的十元硬幣，剩幾枚一元硬幣？',y,'換出 '+x+' 枚十元，共 '+x*10+' 元，剩 '+y+' 元。',[x,10-y]);
  if(w<3){
   const total=w===1?x+y:x,part=w===1?x:x-y,remain=total-part;
   return q('車上原有 '+part+' 人，有人上車'+(h?'，接著下車 '+z+' 人':'')+'，最後有 '+(total-(h?z:0))+' 人。上車幾人？',remain,(h?'先加回下車人數。':'')+total+' − '+part+' ＝ '+remain+'。',[part,total])
  }
  if(w===4&&h)return q('每排 '+x+' 人，原有 '+z+' 排。增加 '+v+' 人後，一共幾排？',y,'增加 '+(y-z)+' 排，再加原有的 '+z+' 排。',[z,y-z,x]);
  if(w===4&&y===9)return;
  if(w<=4)return q('每排 '+x+' 人，排 '+y+' 排。再加同樣人數的一排，共幾人？',x*(y+1),'多一排就是多 '+x+' 人。'+x+' × '+(y+1)+' ＝ '+x*(y+1)+'。',[x*y,x*y+1,x+y+1]);
  if(w===5&&x*y<=z)return;
  if(w===5)return q('有 '+x+' 袋糖，每袋 '+y+' 顆。送人 '+z+' 顆，還剩幾顆？',x*y-z,'先乘再減，'+x+' × '+y+' − '+z+' ＝ '+(x*y-z)+'。',[x*y,x*y+z]);
  const discount=1+i%Math.min(6,x*y);
  return q('買 '+x+' 本書，每本 '+y+' 元，少付 '+discount+' 元。'+(h?'再買 '+z+' 支筆，每支 '+k+' 元。':'')+'共付幾元？',x*y-discount+(h?z*k:0),'書費 '+x*y+' 元，扣掉 '+discount+' 元'+(h?'，再加筆費 '+z*k+' 元':'')+'。',[x*y,x*y+discount])
 }
 if(j===4){
  if(!w)return q('每箱 '+x+' 本書，共 '+y+' 箱。每箱多放 '+(h?3:1)+' 本，共幾本？',(x+(h?3:1))*y,'先算每箱有幾本，再乘箱數。',[x*y,x*y+1]);
  if(w===1)return q('糖果分給 '+y+' 人，每人 '+x/y+' 顆，還剩 '+(y-1)+' 顆。原有幾顆？',x+y-1,y+' × '+x/y+' ＋ '+(y-1)+' ＝ '+(x+y-1)+'。',[x,x-y+1]);
  if(w===2){
   const d=h?x:y,total=h?v:x,r=total%d;
   return q('有 '+total+' 支筆，每 '+d+' 支裝一盒。還差幾支才能全裝滿？',d-r,'最後有 '+r+' 支，還差 '+d+' − '+r+' ＝ '+(d-r)+' 支。',[r,d,Math.floor(total/d)])
  }
  if(w===3)return q(x+' 人坐車，每車坐 '+y+' 人。前面的車全坐滿，最後一輛坐幾人？',x%y,x+' 除以 '+y+' 的餘數是 '+x%y+'。',[y-x%y,Math.floor(x/y)]);
  if(w===4){const side=h?v:x;return q('正方形邊長從 '+side+' 增到 '+(side+extraAmount(i))+' 公分，周長多幾公分？',4*extraAmount(i),'每邊多 '+extraAmount(i)+' 公分，四邊合計 '+4*extraAmount(i)+' 公分。',[extraAmount(i),2*extraAmount(i),4*side])}
  if(w===5){const L=h?y:x,B=h?v:y;return q('長方形長 '+L+'、寬 '+B+' 公分。長和寬都加 1 公分，新周長幾公分？',2*(L+B)+4,'四條邊各多 1 公分，原周長 '+2*(L+B)+' 再加 4。',[2*(L+B),2*(L+B)+2])}
  return q('長方形長 '+x+'、寬 '+y+' 公尺。繩子繞 '+k+' 圈共用 '+v+' 公尺，每圈留幾公尺的門？',z,'用周長 '+2*(x+y)+' 減去每圈繩長 '+v/k+'。',[v/k,2*(x+y),z*k])
 }
 const unit=j===5&&[2,3].includes(w)||j===6&&w===2?.1:j===6&&w===3?.01:1;
 if(j===5&&w===4){
  const sec=h?v:x*60+y,minutes=Math.floor(sec/60);
  return q(sec+' 秒是幾個完整的分鐘？',minutes,'每 60 秒算一分鐘，剩餘的 '+sec%60+' 秒不滿一分鐘。',[60,sec%60])
 }
 if(j===7&&w===6){
  const rest=h?1:0,hours=x+ns.at(-2)+rest,distance=y+ns.at(-1);
  return q('騎 '+distance+' 公里，平均時速 '+v+' 公里。'+(h?'其中休息 1 小時，實際騎車':'全程共')+'幾小時？',hours-rest,'距離除以平均速率得 '+hours+' 小時。'+(h?'扣掉休息時間。':''),[hours,rest,v])
 }
 // Estimate first, then check the direction of a classmate's error.
 const diff=unit*extraAmount(i),high=i%2===0||v<=diff;
 const guess=+(v+(high?diff:-diff)).toFixed(4);
 const option=(up,n)=>(up?'多':'少')+' '+Number(n.toFixed(4));
 const other=diff>unit&&i%3?diff-unit:diff+unit;
 const options=[option(true,diff),option(false,diff),option(true,other),option(false,other)];
 return rename62(t,p+' 小安答 '+guess+'，比正確值多或少多少？',option(high,diff),options,t.why+'答案是 '+v+'。'+Math.max(v,guess)+' − '+Math.min(v,guess)+' ＝ '+(+diff.toFixed(4))+'，小安答'+(high?'多':'少')+'了。','檢查估算')
}
function extraAmount(i){return 1+(i*7)%5}


const connectors62=[
 ['It rained, ___ we stayed inside.','so','前面是原因，so 引出結果。'],
 ['We stayed inside ___ it rained.','because','because 後面說明待在屋裡的原因。'],
 ['___ the rain, we still went out.','Despite','Despite 接名詞，表示儘管。'],
 ['___ it rained, we still went out.','Although','Although 後接子句，帶出轉折。'],
 ['The road was closed, ___ we took a detour.','so','so 引出結果，也就是繞道。'],
 ['We took a detour ___ the road was closed.','because','because 帶出繞道的原因。'],
 ['___ the delay, we arrived on time.','Despite','Despite 加名詞，雖然延誤還是準時。'],
 ['___ we left late, we arrived on time.','Although','Although 後有主詞、動詞，表示雖然。']
];
function language62(t,j,h,w,i){
 let {prompt:p,a,choices,why}=t;
 const make=(prompt,a,pool,why,k)=>rename62(t,prompt,a,pool,why,k);
 if(j<4){
  if(t.word&&p.includes('＿')){
   const pos=p.indexOf('＿');
   const explain=t.word+'（'+t.zhWord+'）的第 '+(pos+1)+(a.length===2?'、'+(pos+2):'')+' 個字母是 '+a+'。';
   return {...t,why:explain,explain,kind:'補字母'}
  }
  if(t.word&&t.choicePics){
   if(h&&/Skip the|^Not the/.test(p)&&choices.length===3){
    const wrong=choices.filter(v=>v!==a);
    const prompt='Skip the '+wrong[0]+' and the '+wrong[1]+'. Which is left?';
    return rename62(t,prompt,a,choices,why,'排除線索',{label:'選沒有提到的圖',explain:'略過前面兩張，剩下 '+a+'（'+t.zhWord+'）。'})
   }
   const k=/^First/.test(p)?'聽順序':'聽單字';
   const explain=k==='聽順序'?t.label.replace('選','找')+'，是 '+a+'（'+t.zhWord+'）。':why;
   return {...t,kind:k,explain,why:explain}
  }
  if(t.label==='找不同'){
   const same=choices.filter(c=>c!==a);
   return {...t,why:same.join(' 和 ')+' 都以 '+same[0][0]+' 開頭，只有 '+a+' 以 '+a[0]+' 開頭。',kind:'辨別字首'}
  }
  if(t.word&&['red','blue','yellow','green','white','black','pink','purple','brown','gray'].includes(t.word))return {...t,topic:t.word+' '+t.zhWord+'（顏色）'};
  if(j===3&&w===1&&h)return {...t,kind:'英文數序',why:t.why.replace(/往[前後]數/,p.startsWith('Count back')?'倒數':'往上數')};
  return {...t,kind:t.label}
 }
 if(!w){
  if(!h)return {...t,kind:t.silent?'中文找英文':'英文找中文'};
  if(p.includes('Mom is cooking.'))return make('Mom is cooking in the kitchen. Dad is reading outside. Who is cooking?',a,choices,'第一句說媽媽在廚房煮飯。','找線索');
  if(p.startsWith('I go to bed'))return make('I sleep from 9 p.m. to 6 a.m. How long is that?',a,choices,why,'時間推論');
  if(p.includes('Both.')||p.includes('stars. It is dark'))return make('It is 10 p.m. I see stars. When is it?',a,choices,'p.m. 表示午後，晚上十點可以看星星。','時間推論');
  return {...t,kind:t.kind===15?'定義猜字':'短句理解'}
 }
 if(j===4&&w===1){
  const objects=['apple','umbrella','elephant','egg','ant','owl','orange','iguana','pen','kite','bag','book','car','hat','cup','bike'];
  const name=p.split(' ')[0],obj=objects[(i*7+Math.floor(i/16))%16];
  const adj=h?['old','new','orange','blue','yellow','empty','small','open'][i%8]:'';
  const noun=h?['bag','box','cup','basket','case','bottle','backpack','jar'][Math.floor(i/8)%8]:obj;
  const phrase=h?adj+' '+noun:noun,first=adj||noun,an=/^[aeiou]/.test(first);
  return make(name+' can see ___ '+phrase+'.',an?'an':'a',['a','an','two','many'],first+' 以'+(an?'母音':'子音')+'開頭，用 '+(an?'an':'a')+'。只看空格後第一個字的發音。','選冠詞')
 }
 if(j===4&&w===2&&!h)return make(p[0].toUpperCase()+p.slice(1),a,choices,why,'單複數');
 if(j===5&&w===1&&!h){
  const verb=verbs61.find(v=>p.includes(' will '+v[0]+' ___'));
  if(verb)return make(p.replace(' ___',' '+verb[4]+' ___'),a,choices,why,'時間介系詞')
 }
 if(j===7&&w===3&&!h){
  const [prompt,ans,why]=connectors62[i%8];
  const wrong=ans==='so'?['during','because of','despite']:ans==='because'?['because of','despite','during']:ans==='Despite'?['Although','Because','If']:['Despite','Because of','During'];
  const who=p.split(' ')[0];
  const phrase=prompt.replace(/\bwe\b/i,who);
  return make(phrase,ans,[ans,...wrong],why,'分辨連接詞')
 }
 if(j===7&&w===4)return make(p.replace('If wet,','If it rains,').replace('If dry,','If it is dry,').replace('It is wet.','It rains.'),a,choices,why.replace('wet','rains'),'判斷條件');
 if(j===6&&w===4&&!h)return make(p,a,[a,a.slice(0,-3),a.slice(0,-3)+'er','very '+a.slice(0,-3)],'the 和 of the three 提示要選最高級 '+a+'。','最高級');
 if(j===6&&w===5&&h)return {...t,why:'從昨天開始，'+why};
 if(j===7&&w===5&&h){
  const [first,skipped,final]=[...p.matchAll(/the [a-z]+/g)].map(m=>m[0]).filter((v,i,vs)=>vs.indexOf(v)===i);
  if(first&&skipped&&final){
   const prompt='Options: '+[first,skipped,final].sort().join(', ')+'. Skip '+skipped+' and '+first+'. Where can we go?';
   return make(prompt,final,choices,'skip 是略過。排除 '+skipped+' 和 '+first+'，就剩 '+final+'。','排除地點')
  }
 }
 if(j===5&&w===2||j===4&&w===4&&!h){
  const why='依現在簡單式作答。'+t.why;
  return {...t,label:'現在簡單式填空',why,kind:'主詞和動詞'}
 }
 return {...t,kind:p.includes('___')?'依句型填空':'讀句子找線索'}
}
function languageVariant(t,j,h,w,i){
 const {prompt:p,choices,word,photo,a}=t;
 if(j===3&&!h&&w===1&&word){
  const colors=['red','blue','yellow','green','black','white'],numbers='zero one two three four five six seven eight nine ten'.split(' ');
  if(colors.includes(word)){
   const x=colors.indexOf(word),other=colors[(x+1)%6];
   return rename62(t,'The pen is '+word+'. The bag is '+other+'. What color is the bag?',other,[other,word,colors[(x+2)%6],colors[(x+3)%6]],'bag 是袋子，顏色是 '+other+'。','顏色配物品',{word:null,label:'看顏色找物品'})
  }
  const n=numbers.indexOf(word);
  if(n>0)return rename62(t,'One less than '+word+'?',numbers[n-1],[numbers[n-1],numbers[n],numbers[(n+1)%11],numbers[(n+2)%11]],'one less 表示少一個，'+n+' 減 1 是 '+(n-1)+'。','英文數字減一',{word:null,label:'哪個數少一？'})
 }
 if(t.choicePics||photo){
  const items=cards.filter(v=>v[2]&&v[0].length<8&&!['hat','bird','fish','shoe','bear','shirt'].includes(v[0]));
  const item=photo?items.find(v=>v[2]===photo):items.find(v=>v[0]===a);
  if(!item)return;
  const [en,cn,id]=item,others=items.filter(v=>v!==item&&v[0][0]!==en[0]);
  const opts=[item,...Array.from({length:choices.length-1},(_,k)=>others[(i*7+k*11)%others.length])];
  if(j<2&&w<5&&!(j===1&&w>=3)){
   const target=opts[1],words=opts.map(v=>v[0]),names=words.slice(0,h?3:2);
   const question=names.join(', ')+'.';
   return rename62(t,question,target[0],words,'第 2 個是 '+target[0]+'，就是'+target[1]+'。','聽順序配圖',{choicePics:Object.fromEntries(opts.map(v=>[v[0],v[2]])),photo:null,voice:question,word:null,silent:false,label:h?'聽三個字，選中間的圖':'聽兩個字，選第二張圖'})
  }
  if(j===0&&h&&w===6){
   const question=opts[0][0]+', '+opts[1][0]+', '+opts[2][0]+', '+opts[1][0]+'.';
   return rename62(t,question,opts[1][0],opts.map(v=>v[0]),opts[1][0]+'（'+opts[1][1]+'）出現兩次。','找重複的詞',{choicePics:Object.fromEntries(opts.map(v=>[v[0],v[2]])),word:null,label:'哪個字聽到兩次？'})
  }
  if(j===0){
   const omit=opts[2][0],question='No '+en+'. No '+omit+'. Which one is left?';
   return rename62(t,question,opts[1][0],opts.map(v=>v[0]),'排除 '+en+' 和 '+omit+'，剩 '+opts[1][0]+'。','排除找圖',{choicePics:Object.fromEntries(opts.map(v=>[v[0],v[2]])),word:null,label:'選沒有提到的圖'})
  }
  const end=h?j===1||w%2===0:w===4||w===6;
  if(w===5||h&&j>=2&&w%2===1){
   const k=Math.floor(en.length/2),v=en[k];
   return rename62(t,'Letter '+(k+1)+'?',v,[...new Set([v,...en,...'iesoltr'])].slice(0,choices.length),en+' 的第 '+(k+1)+' 個字母是 '+v+'。','找字母位置',{word:null,choicePics:null,photo:id,label:'聽單字，找指定字母',voice:en+'. Letter '+(k+1)+'?',full:en,topic:cn+' · '+(k+1)})
  }
  const letter=end?en.at(-1):en[0];
  const prompt=end?'Last letter?':'First letter?';
  const letters=[...new Set([letter,...en,...'aeioustrpl'])].slice(0,choices.length);
  return rename62(t,prompt,letter,letters,en+' 是'+cn+'，'+(prompt[0]==='L'?'最後一':'第一')+'個字母是 '+letter+'。','從圖找字母',{word:null,choicePics:null,photo:id,label:prompt[0]==='L'?'看圖找字尾':'看圖找字首',voice:en+'. '+prompt,full:en,topic:cn+' · '+prompt,silent:false})
 }
 if(t.word||j>=4&&!w)return;
 if((j<3||j===3&&w===2)&&choices.every(x=>/^[a-z]+$/.test(x))){
  const pick=choices.filter(x=>x!==a),key=pick[0],others=cards.filter(([x])=>x[0]!==key[0]&&x.length<7).map(t=>t[0]);
  return rename62(t,key[0].toUpperCase(),key,[key,...others.slice(i%30,i%30+choices.length-1)],key+' 以 '+key[0]+' 開頭。','看字母找字',{label:'哪個字以它開頭？'})
 }
 if(j<3)return;
 i+=h?7+2*w:0;
 const names=islandNames,one=names[i%16],two=names[(i+3)%16],three=names[(i+9)%16],four=names[(i+12)%16];
 const [verb,third,ing,past,tail]=verbs61[(i*7+w)%verbs61.length],forms=[verb,third,ing,past];
 const sentence=(p,a,why,opts=forms)=>rename62(t,p,a,opts,why,'換線索推理',{label:p.includes('___')?'依線索填空':'換個角度想'});
 const who=(p,a,why)=>sentence(p,a,why,[one,two,three,four]);
 if(j===3){
  const [x,y]=['red blue','pink green','yellow gray','black white'][i%4].split(' ');
  if(w===1&&h)return sentence('What comes before '+['eleven','twelve','thirteen','fourteen'][i%4]+'?',['ten','eleven','twelve','thirteen'][i%4],'before 是前面的一個數。',['ten','eleven','twelve','thirteen']);
  if(w===5)return sentence(one+' has a '+x+' pen. '+two+' has a '+y+' pen. '+(h?'They swap pens. ':'')+'What color is '+two+"'s pen?",h?x:y,h?'交換後，'+two+' 拿到 '+x+' 色的筆。':'從第二句找出筆的顏色。',[x,y,'purple','brown']);
  if(w>=4)return who(one+' has a '+x+' pen. '+two+' has a '+y+' pen. '+(h?'They swap pens. ':'')+'Who has the '+x+' pen?',h?two:one,h?'swap 指交換，原本的筆交給另一個人。':'先找筆的顏色，再找擁有者。');
  return
 }
 if(h&&j===4&&w>=2&&w<=5){
  if(w===2)return sentence('There ___ '+(i%2?'two '+['bags','pencils','cups','keys'][Math.floor(i/2)%4]:'one bag')+' here, but there ___ '+(i%2?'one pen.':'two '+['pens','kites','boxes','books'][Math.floor(i/2)%4]+'.'),i%2?'are / is':'is / are','one 後的名詞是單數，two 後是複數。',['is / are','are / is','is / is','are / are']);
  if(w===3)return who(one+' cannot '+verb+' '+tail+'. '+two+' can, but '+three+' cannot. Who can?',two,'兩個 cannot 都表示不能，只有 '+two+' 可以。');
  if(w===4)return sentence(one+' '+third+' '+tail+' daily. '+two+' and '+three+' ___ '+tail+' too.',verb,'改為兩個主詞後用原形。',[verb,'to '+verb,ing,third]);
  return sentence(one+' is '+ing+' '+tail+' now, and '+two+(i%2?' and '+three:'')+' ___ too.',i%2?'are':'is','省略重複的動作，前面一個人用 is，兩個人用 are。',['is','am','be','are'])
 }
 if(j===4&&w===1){
  const red=['red','green','blue','yellow'][i%4],fruit=['apple','orange','egg','umbrella'][Math.floor(i/4)%4],first=i%2;
  const p=one+(h?' sees ___ ':' has ___ ')+(first?red+' ':'')+fruit+' and ___ '+(first?'':'small ')+'owl.';
  return sentence(p,first?'a / an':'an / a','依兩個空格後的第一個發音，母音前用 an。',['an / a','a / an','a / a','an / an'])
 }
 if(j===5&&h&&[2,3,4,5].includes(w)){
  if(w===2)return sentence(one+' and '+two+' '+verb+' '+tail+'. '+three+' also ___ '+tail+' daily.',third,'現在簡單式，換一個人要用第三人稱單數。',[verb,third,ing,'to '+verb]);
  if(w===3)return sentence(one+' and '+two+' do not '+verb+' '+tail+', but '+three+(i%2?' and '+four:'')+' ___.',i%2?'do':'does','接續前句的動作，一人用 does，兩人用 do。',['do','does','is','are']);
  if(w===4)return sentence((i%2?'Do '+one+' and '+two:'Does '+one)+' '+verb+' '+tail+'? Yes, '+(i%2?'they':one)+' ___.',i%2?'do':'does','用 Do 提問配 do，Does 提問配 does。',['do','does','are','is']);
  return sentence('Every day '+one+' rests here, but now '+one+' is ___ '+tail+'.',ing,'現在進行式，is 後接 '+ing+'。')
 }
 if(j===4&&w===2)return sentence(one+(i%2?' and '+two:'')+' ___ here. '+three+(i%2?'':' and '+four)+' ___ away.',i%2?'are / is':'is / are','兩人用 are，一人用 is。',['are / is','is / are','is / is','are / are']);
 if(j===4&&w===3||j===5&&w===4)return sentence((j===4?'Can ':'Do ')+one+(j===5?' and '+two:'')+' ___ '+tail+'?',verb,'助動詞後面要用原形 '+verb+'。');
 if(j===4&&w===4||j===5&&w===2)return sentence(one+' and '+two+' ___ '+tail+' daily.',verb,'現在簡單式中兩個人用原形 '+verb+'。',['to '+verb,third,ing,verb]);
 if(j===4&&w===5||j===5&&w===5)return sentence(one+(i%2?' and '+two:'')+' ___ '+ing+' '+tail+' now.',i%2?'are':'is','正在做的事，一人用 is、兩人用 are，再加現在分詞。',['is','am','are','be']);
 if(j===4&&w===6&&h)return who(one+' is '+ing+' '+tail+'. '+two+' and '+three+' are not. Who is?',one,'are not 表示後兩人沒有做，只有 '+one+' 正在做。');
 if(j===4&&w===6||j===5&&w===3)return who(one+' and '+two+' are '+ing+' '+tail+'. '+three+' is not. Who is NOT '+ing+'?',three,'not 是否定，第三個人沒有做這個動作。');
 const days='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' '),day=i%7,n=2+Math.floor(i/7)%4;
 if(j===5&&w===1&&!h)return sentence(one+' visits us '+(i%2?'___ June, ___ '+days[day]:'___ '+days[day]+' ___ July')+'.',i%2?'in / on':'on / in','月份前用 in，星期前用 on。',['in / on','on / in','at / on','at / in']);
 if(j===5&&[1,6].includes(w)||j===6&&w===5){
  const target=(day+n)%7;
  if(h&&w>1)return sentence(one+' left on '+days[target]+', '+(n+1)+' days after '+two+'. What day was it one day after '+two+' left?',days[day],'先減 '+(n+1)+' 天再加一天，共往前 '+n+' 天。',[days[day],days[(day+1)%7],days[target],days[(day+6)%7]]);
  return sentence(one+' arrived on '+days[target]+', '+n+' days after '+two+'. When did '+two+' arrive?',days[day],'after 表示之後，從 '+days[target]+' 倒數 '+n+' 天。',[days[day],days[(day+1)%7],days[target],days[(day+6)%7]])
 }
 if(j===6&&w===2&&h)return sentence('Did '+one+' '+verb+' '+tail+'? No, '+one+' did not, but '+two+' ___ yesterday.',past,'前面用 did 提問，後半句獨立說明昨天做的事，用過去式。');
 if(j===6&&w<3&&h)return sentence(one+' '+past+' '+tail+' yesterday. Did '+two+' ___ '+tail+' too?',verb,'改成問句後，過去式由 Did 表示，用原形。');
 if(j===6&&w===2)return sentence(one+' '+past+' '+tail+' yesterday. '+two+' did not ___ '+tail+'.',verb,'否定句 did not 後用原形。');
 if(j===6&&w<3)return sentence(one+' did not '+verb+' '+tail+' yesterday, but '+two+' ___ '+tail+'.',past,'後半句發生在昨天，肯定句要用過去式 '+past+'。');
 if(j===6&&w<=4){
  const adj=['taller','older','faster'][i%3],target=['shortest','youngest','slowest'][i%3];
  if(h&&w===3)return who(two+' is '+adj+' than '+one+', but not as '+adj.slice(0,-2)+' as '+three+'. Who is in the middle?',two,'not as 表示不如，所以 '+two+' 在中間。');
  if(h||w===4)return who(two+' is '+adj+' than '+one+'. '+three+' is '+adj+' than '+two+'. '+(h?four+' is '+adj+' than '+three+'. ':'')+'Who ranks second by '+['height','age','speed'][i%3]+', highest first?',h?three:two,'從高到低是 '+[...(h?[four]:[]),three,two,one].join('、')+'。');
  return who(two+' is '+adj+' than '+one+'. '+three+' is '+adj+' than '+two+'. Who is '+target+'?',one,'這次找相反的一端。'+[three,two,one].join('、')+' 依序排列，最後一位是 '+one+'。')
 }
 if(j===6&&h)return who(one+' lent a pen to '+two+'. '+two+' gave it to '+three+', who returned it to its owner. Who has it?',one,'returned it to its owner 是還給主人，原主是 '+one+'。');
 if(j===6)return who(one+' got a book from '+two+' and lent it to '+three+'. Who had it first?',two,'from 指來源，最早把書交出來的是 '+two+'。');
 if(h&&w===2)return who(one+' planned to visit '+two+', but stayed home. '+three+' visited '+two+' instead. Who changed plans and stayed home?',one,'but 後方是實際結果，留在家中的是 '+one+'。');
 if(h&&w<=2)return who(one+' planned to '+verb+' '+tail+' with '+two+'. '+two+' canceled, so '+three+' will join '+one+' instead. Who canceled?',two,'canceled 是取消，改由 '+three+' 加入。');
 if(w===2)return sentence(one+' is going to '+verb+' '+tail+'. '+two+(i%2?' and '+three:'')+' ___ going to join in.',i%2?'are':'is','一人用 is going to，兩人用 are going to。',['is','are','be','am']);
 if(w<=2)return sentence(one+' will not '+verb+' '+tail+' today. '+one+' ___ '+tail+' yesterday.',past,'後一句有 yesterday，用過去式 '+past+'。');
 if(w===3){
  const reason=i%2;
  if(h)return who(one+' missed the bus because '+two+' needed help. '+three+' caught it. Who needed help?',two,'because 後面會說明原因，是 '+two+' 需要幫忙。');
  return sentence(one+(reason?' stayed home ___ it snowed.':' missed the train, ___ '+one+' took a taxi.'),reason?'because':'so',reason?'後半句說明原因。':'後半句說明結果。',[reason?'because':'so','during','despite','because of'])
 }
 if(w===5)return who(one+' invited '+two+' and '+three+'. '+two+' stayed home. '+(h?four+' went instead. Who replaced '+two+'?':three+' went. Who accepted and went?'),h?four:three,'留在家的是 '+two+'。'+(h?four+' 代替他出席。':three+' 有去。'));
 if(w===4){
  const raining=i%2;
  if(h)return who(one+' swims only if it rains. '+two+' swims every day. '+three+' never swims. It is dry. Who swims?',two,'天氣乾燥，只有每天都游泳的 '+two+' 符合。');
  return who('On rainy days only '+one+' swims. On dry days only '+two+' swims. '+(raining?'It rains.':'It is dry.')+' Who swims?',raining?one:two,'依天氣挑人，rain 是雨，dry 是乾燥。')
 }
 if(h)return who(three+' was not last. '+two+' came just before '+four+'. '+one+' was first and '+four+' was last. Who came second?',three,'已知第一與最後兩人，剩下 '+three+' 是第二位。');
 return who(three+' was last. '+two+' arrived after '+one+' but before '+four+'. Who came second?',two,'從早到晚是 '+[one,two,four,three].join('、')+'。')
}

function logic62(t,j,h,w,i){
 const {prompt:p,a,sequence,why}=t;
 if(j<3){
  const sym=/對稱|兩端/.test(p);
  if(w===0)return {...t,prompt:'前後兩組相同。問號要放哪張？',kind:'看重複單位'};
  if(w===6)return {...t,prompt:p.replace('多幾張？','多幾張？（一樣多選 0）'),kind:'補圖再計算'};
  return {...t,kind:sym?'找對稱':w===2?'配對':w===4?'走格子':'補規律'}
 }
 const ns=p.match(/\d+/g)?.map(Number)||[],[x,y,z]=ns;
 if(j===4&&h&&w===6){
  const e=1+i%5;
  return numeric62(t,'一個數加 '+x+'，乘 '+y+'，再減 '+e+' 得 '+(z-e)+'。原數是多少？',+a,[+a+x,+a+y,+a-1],'倒推先補回 '+e+'。（'+(z-e)+' ＋ '+e+'）÷ '+y+' − '+x+' ＝ '+a+'。','倒推三步')
 }
 if(p.includes('？')&&p.includes('、')&&/^([\d？]+、){5}/.test(p)){
  let seq=p.split('、');
  if(j===3&&h&&!w){seq[5]=a;const pos=1+i%4,ans=+seq[pos];seq[pos]='？';return numeric62(t,seq.join('、'),ans,[x,ans-1,ans+1,ans+(y-x)],why+'從前一個數加到空格。','補中間項')}
  return {...t,kind:'推斷變化'}
 }
 if(p.includes('沒拿'))return {...t,prompt:p.replace(/沒拿(.)或(.)/,'既沒拿$1也沒拿$2'),kind:'排除推理'};
 if(p.includes('保證'))return {...t,prompt:p.replace('不看顏色','每次取一顆不放回'),kind:'保證取球'};
 if(p.includes('一排相連'))return {...t,prompt:p.replace('共用 ','總共用了 '),kind:'共邊倒推'};
 return {...t,kind:'依條件推理'}
}
function logicVariant(t,j,h,w,i){
 const {prompt:p,sequence:seq,a,choices,why}=t;
 const num=(p,v,d,why,kind)=>numeric62(t,p,v,d,why,kind);
 if(seq){
  const tiles=[...new Set(seq.filter(x=>x!=='？'))],gap=seq.indexOf('？'),n=seq.length;
  if(w===2){
   const item=tiles[(i+1)%tiles.length],left=seq.filter(x=>x===item).length;
   const plus=1+i%2,n=left+plus;
   return num('再放 '+plus+' 張'+describe(item)+'圖卡。相同的兩張配一對，這種能配幾對？',Math.floor(n/2),[0,1,2,3],left+' ＋ '+plus+' ＝ '+n+'，可以配 '+Math.floor(n/2)+' 對。'+(n%2?'還有一張落單。':''),'配成幾對')
  }
  if(w===4){
   const d=1+i%(n-1),right=i%2===0,at=right?d:n-1-d;
   return rename62(t,'走 '+d+' 格就到最'+(right?'左':'右')+'邊。往'+(right?'左':'右')+'走之前在哪張？',seq[at],choices,'從終點往回走 '+d+' 格，是'+describe(seq[at])+'。','倒走找起點')
  }
  if(gap<0)return;
  const sym=/對稱|兩端/.test(p),pos=sym?n-gap-1:(gap+n/2)%n,ans=seq[pos];
  const rule=sym?'左右對稱。':'前後兩組相同。';
  if(w===6){
   const cards=seq.slice();cards[gap]=ans;
   const r=cards.filter(x=>x===ans).length;
   const k=1+i%2;
   return num(rule+'補好後，多放 '+k+' 張和問號相同的圖卡。這種共有幾張？',r+k,[r,k,r+k+1,r+k-1],'補上'+describe(ans)+'後有 '+r+' 張，再加 '+k+' 張，共 '+(r+k)+' 張。','補圖再增加')
  }
  if(w===5||w===3){
   return num(rule+'問號要和左起第幾張對照？',pos+1,[gap+1,n-pos,pos,pos+2].filter(v=>v&&v<=n),'左起第 '+(gap+1)+' 張對應第 '+(pos+1)+' 張，是'+describe(ans)+'。','定位對應格')
  }
  const addition=seq.slice();addition[gap]=ans;
  const correct=tiles.filter(v=>v!==ans)[i%(tiles.length-1)];
  if(!correct)return;
  const index=n/2+i%(n/2),actual=addition[index];
  addition[index]=tiles.find(x=>x!==actual);
  return numeric62(t,'前半排正確。後半排有一張放錯了，從最左邊算起，是第幾張？',index+1,[n,n-1,n-2,n-3], '兩組第 '+(index%(n/2)+1)+' 張應該一樣。後半排要改成'+describe(actual)+'。','找錯的位置',{sequence:addition})
 }
 const ns=p.match(/\d+/g)?.map(Number)||[],[x,y,z]=ns;
 if(/^([\d？]+、){5}/.test(p)){
  const series=p.split('、').map(v=>v==='？'?+a:+v);
  const pos=1+i%4,delta=1+i%2;
  const bad=series.slice();bad[pos]+=delta;
  return rename62(t,'原規律是「'+why.split('，反推')[0].split('。')[0]+'」。'+bad.join('、')+'。哪一項寫錯了？','第 '+(pos+1)+' 項',[2,3,4,5].map(k=>'第 '+k+' 項'),why.split('。')[0]+'。第 '+(pos+1)+' 項應是 '+series[pos]+'。','檢查數列',{label:'找出寫錯的位置'})
 }
 if(p.includes('星期')){
  const today=p.slice(3,6),offset=p.includes('天前')?-x+(y||0):x;
  return rename62(t,Math.abs(offset)+' 天'+(offset<0?'前':'後')+'是'+a+'，今天是星期幾？',today,[today,...choices.filter(t=>t!==today)].slice(0,4),'反向數 '+Math.abs(offset%7)+' 天，得到'+today+'。','反推日期')
 }
 if(p.includes('箭頭')){
  const dirs=[...'↑→↓←'],start=why[0],end=why.at(-2),r=(dirs.indexOf(end)-dirs.indexOf(start)+4)%4;
  if(h){
   const left=1+i%3,steps=(r+left)%4;
   return num('從 '+start+' 先右轉幾次，再左轉 '+left+' 次，才會指向 '+end+'？每次 90°，選最少次數。',steps,[0,1,2,3],'先把最後的左轉倒回去，從 '+start+' 右轉到 '+dirs[(dirs.indexOf(end)+left)%4]+' 需 '+steps+' 次。','逆推中間方向')
  }
  return num('從 '+start+' 轉到 '+end+'，只往右轉，每次 90°，最少轉幾次？',r,[0,1,2,3],'順時針依序為 ↑ → ↓ ←，從起點算 '+r+' 次。','最少轉向')
 }
 if(p.includes('循環排列')){
  const unit=p.split('循環')[0].split('、'),d=unit.length;
  if(d===3){
   const step=y?d-y:1+i%3,goal=unit[(x-1+step)%d];
   return num(unit.join('、')+'循環。從第 '+x+' 張開始，往後至少再走幾張會遇到'+goal+'色？',step,[1,2,3,4],'每三張一輪，從'+unit[(x-1)%d]+'色往後找下一張'+goal+'色。','下一次出現');
  }
  const skip=(p.includes('往前')?-1:1)*(y||0),k=(x-1+skip)%d+1;
  return num(unit.join('、')+'循環。第 '+x+' 張'+(y?(skip<0?'往前 ':'往後 ')+y+' 張':'')+'在組內排第幾張？',k,Array.from({length:d},(_,k)=>k+1).concat([0]),'先定位到第 '+(x+skip)+' 張，再按 '+d+' 張一組數，組內第 '+k+' 張。','定位組內位置')
 }
 if(p.includes('四人中')){
  const names=why.slice(5,-1).split('、'),r=1+i%4;
  return num(p.split('。')[0]+'。'+names[4-r]+'是倒數第幾個到？',r,[1,2,3,4],why+'從最後一位往回數。','倒數名次')
 }
 if(p.includes('沒拿')){
  const names=p.split('各拿')[0].split('、'),colors=p.split('（')[1].split('）')[0].split('、');
  const k=i%2?0:2;
  return rename62(t,p.split('。').slice(0,2).join('。')+'。'+colors[k]+'色是誰拿的？',names[k],names.length===4?names:[...names,'無法確定'],why,'由顏色找人')
 }
 if(p.includes('小棒')){
  const count=p.startsWith('一排相連')?+a:x-(y||0),more=i%4+1;
  return num('相連正方形排成一列，相鄰共用一條邊。從 '+count+' 個增加到 '+(count+more)+' 個，要多幾根小棒？',3*more,[4*more,more,3*more+1],'每多一個只需補 3 根，所以是 '+more+' × 3 ＝ '+3*more+'。','計算增加量')
 }
 if(p.includes('保證')){
  const other=+a-ns.at(-1),want=1+i%Math.min(5,x);
  return num(p.split('。')[0]+'。一次拿 '+(other+want)+' 顆，至少有幾顆'+p.match(/顆(.)球/)[1]+'球？',want,[other,want+1,0],'其他顏色最多 '+other+' 顆，至少有 '+(other+want)+' − '+other+' ＝ '+want+' 顆。','反推保證數量')
 }
 if(p.startsWith('一個數')){
  const result=ns.at(-1);
  return num(p.replace('一個數加 '+x,a+' 加 □').replace('原數是多少？','□ 填多少？'),x,[+a,result,y,x+1], '倒推到乘法之前得到 '+(+a+x)+'，再減 '+a+'，空格是 '+x+'。','找中間步驟')
 }
 const total=p.includes('左邊')?+a:x,left=p.includes('左邊')?x:y-1;
 return num('排隊共 '+total+' 人，小米從前數第 '+(left+1)+'。他後面有幾人？',total-left-1,[total-left,left,total], '總人數扣掉前面的人和小米，共剩 '+(total-left-1)+' 人。','扣掉自己')
}

function science62(t,j,h,w,i){
 const names=natureCards[j].map(([a,b])=>[a==='蒸散'?'蒸散作用':a==='滲透入土'?'入滲':a,b]);
 const {a}=t;
 let why=t.why,p=t.prompt.replace('水變水蒸氣','常溫下水從表面變成水蒸氣').replace('依序選出兩個現象','先選分離法，再選物態變化');
 const isPair=a.includes('、');
 if(w!==6||j<3){
  const facts=a.split('、').map(v=>names.find(n=>n[0]===v));
  if(facts.every(Boolean))why=facts.map(([x,y])=>x+'對應「'+y+'」').join('，')+'。';
  else if(p.includes('符合「'))why='「'+p.split('「')[1].split('」')[0]+'」符合「'+a+'」。';
  if(j===2){p=p.replaceAll('許多種類在夜裡捕食','有鉤狀嘴，許多種類夜間獵鼠');why=why.replaceAll('許多種類在夜裡捕食','有鉤狀嘴，許多種類夜間獵鼠')}
  if(j===6){p=p.replaceAll('植物以水蒸氣散失水分','植物的水分經葉片散失到空氣中');}

 }else if(j===6){
  const chain=p.split('　')[1].split('。')[0].split('→');
  why=chain[0]+'是生產者，'+chain.slice(1).join('、')+'依序是初級、次級、三級消費者。'
 }else if(j===7&&p.includes('平均')){
  const [x,y,z,u]=p.match(/\d+/g).map(Number);
  why='甲組平均是（'+x+' ＋ '+y+' ＋ '+z+'）÷ 3 ＝ '+y+'，再減 '+u+' 得 '+a+'。'
 }
 return {...t,prompt:p,topic:p,why,kind:isPair?'配對順序':p.includes('平均')?'比較平均':'辨識線索'}
}
function scienceVariant(t,j,h,w,i){
 const order=[[1,2,3,0],[3,0,2,1],[0,1,2,3],[0,1,2,3],[3,1,0,2],[2,3,1,0],[0,1,2,3],[0,3,2,1]][j];
 const data=natureCards[j].map(([a,b,e])=>[a==='蒸散'?'蒸散作用':a==='滲透入土'?'入滲':a,b.replace('許多種類在夜裡捕食','有鉤狀嘴，許多種類夜間獵鼠'),e]);
 if(w===4&&!h){
  const item=data.find(([x])=>x===t.a),other=data.find(([x])=>x===t.choices[1]);
  if(!item||!other)return;
  const [a,b]=item,[x,y]=other,swap=i%2;
  return rename62(t,'先找「'+(swap?y:b)+'」，再找「'+(swap?b:y)+'」。第二個是誰？',swap?a:x,t.choices,a+'符合「'+b+'」，'+x+'符合「'+y+'」。','找第二個線索')
 }
 if(w<4){
  const k=order[w]*4,list=data.slice(k,k+4),n=j<2?3:4;
  const [a,b,e]=list[i%4],next=list[(i%4+1+Math.floor(i/4)%3)%4];
  if(j<2){
   const xs=list.filter(v=>v!==next&&v[0]!==a);
   const third=xs[Math.floor(i/4)%2];
   const opts=[a,next[0],third[0]],pics=opts.map(x=>namesForPics.indexOf(x)+1);
   return rename62(t,(h?e:b)+'。'+(h?'它的線索是「'+b+'」。':'')+'加上「'+next[1]+'」，哪一項沒提到？',third[0],opts,'先找到'+a+'和'+next[0]+'，剩下'+third[0]+'。','排除兩項',{choicePics:pics.every(Boolean)?Object.fromEntries(opts.map((v,k)=>[v,pics[k]])):null})
  }
  const mismatch=i%2===0;
  if(h){
   const opts=list.map(([v])=>v);
   const jump=1+Math.floor(i/4)%3,third=list[(i%4+jump%3+1)%4],fourth=list[(i%4+(jump+1)%3+1)%4];
   return rename62(t,'四項中，去掉「'+next[1]+'」「'+third[1]+'」「'+fourth[1]+'」。剩下哪項？',a,opts,'依序排除'+[next[0],third[0],fourth[0]].join('、')+'。剩下'+a+'，符合「'+b+'」。','排除三條線索',{choicePics:null})
  }
  const options=list.map(([v,f],idx)=>v+'｜'+((idx===i%4)===mismatch?list[(idx+1+Math.floor(i/4)%3)%4][1]:f));
  return rename62(t,'哪一組配'+(mismatch?'錯':'對')+'了？',options[i%4],options,mismatch?a+'應配「'+b+'」，題中的線索屬於'+next[0]+'。':a+'符合「'+b+'」。'+e+'。','找出配對錯誤',{choicePics:null,variant:options.join('/')})
 }
 if(w===6&&j>=3){
  if(j===3){
   const stages=['卵','幼蟲','蛹','成蟲'],k=i%4,n=1+Math.floor(i/4)%3;
   const steps=Array.from({length:4},(_,z)=>stages[(z+k)%4]);
   const missing=steps[n];steps[n]='？';
   if(h)return rename62(t,'蝴蝶的一生從卵開始。從'+stages[k]+'往後數 '+n+' 個階段，超過成蟲就從下一代的卵接著算。會到哪一階段？',missing,stages,steps.map(v=>v==='？'?missing:v).slice(0,n+1).join(' → ')+'。','跨代推算');
   return rename62(t,'蝴蝶一代接一代。'+steps.join(' → ')+'。問號是什麼？',missing,stages,'成蟲產卵，卵孵成幼蟲，再變蛹，最後羽化成成蟲。','生命循環')
  }
  if(j===4){
   const names=['食鹽','茶葉','鐵屑','細沙'],acts=['蒸發取鹽','過濾','磁鐵吸取','沉澱'],k=i%4;
   const clues=['鹽溶在水中','茶葉混在茶水中','鐵屑混入乾沙','細沙混在水中，靜置後沉底'],goals=['曬乾後取得鹽粒','用濾紙留下茶葉','利用磁性取出鐵屑','等沙子沉到底部'];
   const q=Math.floor(i/4)%3,other=(k+1+q)%4;
   if(h)return rename62(t,'先要'+goals[k]+'，又要'+goals[other]+'。先後用哪些方法？',acts[k]+'、'+acts[other],[acts[k]+'、'+acts[other],acts[other]+'、'+acts[k],acts[k]+'、'+acts[k],acts[other]+'、'+acts[other]],names[k]+'用'+acts[k]+'，'+names[other]+'用'+acts[other]+'。','兩種分離法');
   return rename62(t,clues[k]+'。要'+goals[k]+'，小安選了'+acts[other]+'。應換成哪一種方法？',acts[k],acts,names[k]+'適合用'+acts[k]+'，才能'+goals[k]+'。','修正分離方法')
  }
  if(j===5){
   const conditions=['開關切斷電路','塑膠片隔在兩接點中間','電池沒電','一段銅線斷掉'],fix=['閉合開關','用導體取代塑膠片','換新電池','接回斷線'],k=i%4;
   if(h){
    const d=(k+1+Math.floor(i/4)%3)%4;
    return rename62(t,conditions[k]+'，而且'+conditions[d]+'。已經'+fix[k]+'，還要怎麼做才能讓燈亮？',fix[d],fix,'還有「'+conditions[d]+'」這個問題，需要'+fix[d]+'。','診斷剩餘問題')
   }
   return rename62(t,'小燈泡電路只有一個問題。'+conditions[k]+'，怎麼讓燈亮起來？',fix[k],fix,'要有電源和完整通路。需要'+fix[k]+'。','判讀故障原因')
  }
  if(j===6){
   const chain=t.prompt.split('　')[1].split('。')[0].split('→'),k=i%3;
   if(h){
    const ix=i%2;
    return rename62(t,'食物鏈　'+chain.join('→')+'。誰吃了以'+chain[ix]+'為食的動物？',chain[ix+2],chain,chain[ix+1]+'吃'+chain[ix]+'，而'+chain[ix+2]+'吃'+chain[ix+1]+'。','推論間接關係')
   }
   return rename62(t,'只看這條食物鏈。'+chain.join('→')+'。'+chain[k]+'變少，誰的食物直接減少？',chain[k+1],chain,chain[k+1]+'直接吃'+chain[k]+'，所以食物變少。','推論直接影響')
  }
  const variables=['水溫','光照時間','土壤種類','坡道高度'],effects=['糖的溶解時間','幼苗高度','發芽株數','小車滑行距離'],fixed=['糖的質量','每天澆水量','種子種類','小車質量'],k=i%4;
  const pair=[variables[k],effects[k],fixed[k],'試驗次數'];
  return rename62(t,'要測試'+variables[k]+'會不會影響'+effects[k]+'。小明也改了'+fixed[k]+'。為了公平，哪一項要改回相同？',fixed[k],pair,'只改變'+variables[k]+'，'+fixed[k]+'要保持一樣。','找出多改的條件')
 }
 const pairs=t.a.split('、');
 if(pairs.length!==2)return;
 const entries=pairs.map(v=>data.find(x=>x[0]===v));
 if(!entries.every(Boolean))return;
 if(h){
   const [a,b]=entries;
   const other=data.filter(([v])=>!pairs.includes(v))[i%14];
   const opts=[a[0],b[0],other[0],data.find(([v])=>!pairs.includes(v)&&v!==other[0])[0]].slice(0,t.choices.length);
   const clues=[a[1],b[1],other[1]],n=i%3;
   return rename62(t,clues.join('。')+'。倒數第 '+(3-n)+' 條線索說的是哪項？',opts[n],opts,'由前到後依序為'+opts.slice(0,3).join('、')+'。','倒數定位線索',{choicePics:null})
  }
  const [a,b]=entries,first=i%2?b:a,second=i%2?a:b;
 return rename62(t,'甲是'+a[0]+'，乙是'+b[0]+'。「'+first[1]+'」和「'+second[1]+'」分別對應誰？',i%2?'乙、甲':'甲、乙',['乙、甲','甲、乙','都是甲','都是乙'].slice(0,t.choices.length),t.why,'反向對照',{choicePics:null})
}
function bridge62(t,s,j,w,i){
 const {prompt:p,sequence:seq}=t;
 if(s===2&&j<3&&w===2){
  const [x,y,z]=seq,unit=i%2?[x,y,y]:[x,x,z],gap=3+(i%3);
  const cards=[...unit,...unit];cards[gap]='？';
  const icon=unit[i%2?i%3:(i+1)%3],n=2*unit.filter(k=>k===icon).length;
  return numeric62(t,'兩組相同。補好後有幾張'+describe(icon)+'圖卡？',n,[2,4,n-1,3],'每組有 '+n/2+' 張'+describe(icon)+'，兩組有 '+n+' 張。','補圖後計數',{sequence:cards})
 }
 if(s===4&&j>=3&&(w!==6||j!==7)&&[1,2,4,6].includes(w)){
  const [name,unit]=[['幼苗長高','公分'],['量杯水量增加','毫升'],['影子變長','公分'],['白晝增加','分鐘'],['樣本增重','公克']][j-3];
  const a=2+i%7,b=1+Math.floor(i/7)%6,c=1+(i*3)%5;
  const calc=(p,v,f,k)=>numeric62(t,p,v,[a,b,c,a+b,a+b+c,v+1],f+' ＝ '+v+' '+unit+'。',k);
  if(w===1)return calc('甲組'+name+' '+a+' '+unit+'，乙組比甲組多 '+b+' '+unit+'。乙組'+name+'幾'+unit+'？',a+b,a+' ＋ '+b,'比較兩組');
  if(w===2)return calc(name+'的紀錄為 '+a+'、'+(a+b+c)+'、'+(a+b)+' '+unit+'。最大值和最小值相差幾'+unit+'？',b+c,'取最大減最小，'+(a+b+c)+' − '+a,'找極值與差');
  if(w===4)return calc('三天共'+name+' '+(a+b+c)+' '+unit+'。第一天 '+a+'、第三天 '+c+' '+unit+'。第二天'+name+'幾'+unit+'？',b,'從總量扣掉已知兩天，'+(a+b+c)+' − '+a+' − '+c,'補紀錄');
  return calc('甲兩次分別'+name+' '+a+'、'+(b+c)+' '+unit+'，乙是 '+b+'、'+(a+c+1+i%4)+' '+unit+'。乙合計多幾'+unit+'？',1+i%4,'乙共 '+(a+b+c+1+i%4)+'，甲共 '+(a+b+c)+'，相減得 '+(a+b+c+1+i%4)+' − '+(a+b+c),'比較總變化')
 }
 if(s===0&&j<3){
  return {...t,prompt:p.replace(' in all?', ' are there in all?'),kind:'讀英文數圖卡'}
 }
 const prompt=p.replace('留 0 平方公尺走道，其餘','').replace(/鳥飛了 (\d+) 分鐘飛/,'鳥用 $1 分鐘飛了').replace('平均每分鐘幾公尺？','含休息平均每分鐘飛幾公尺？').replace('How many fruits in all?','How many pieces of fruit in all?').replace(/How many more (\w+)\?/,(_,f)=>'How many more '+f+' than '+p.split(' ')[6].replace('.','')+'?');
 return {...t,prompt,topic:prompt+(seq?' '+describe(seq.join(' ')):''),voice:prompt,kind:['英文情境','生活應用','分組推理','','觀察與量測'][s]}
}
function applicationVariant(t,s,j,w,i){
 const {sequence:seq,prompt:p,a}=t,v=+a;
 const calc=(p,n,f,k,wrong=[])=>numeric62(t,p,n,[...wrong,n+1,n-1,n+2,n-2],f,k);
 if(s===2&&j<3){
  if([1,4,6].includes(w)){
   const gap=seq.indexOf('？'),n=seq.length,full=seq.slice();
   const at=w===6?n-1-gap:gap-n/2;
   full[gap]=seq[at];
   const chosen=full[(i+1)%n],count=full.filter(x=>x===chosen).length;
   if(w===1)return calc('前後兩組相同。問號對應前半排的第幾張？',at+1,'每組有 3 張，倒回 3 格對照第 '+(at+1)+' 張。','找前半排位置',[1,2,3,4]);
   if(w===4)return calc('兩組相同。補好後，兩張相同圖卡配一對。'+describe(chosen)+'可配幾對？',count/2,'一共 '+count+' 張，相同的兩張一對。','補圖再配對',[0,1,2,3]);
   const moved=1+i%2;
   return calc('左右對稱。補圖後每一小組有 '+moved+' 張，'+describe(chosen)+'圖卡能分成幾組？',count/moved,'先找出 '+count+' 張，每 '+moved+' 張一組。','對稱再分組',[count,2,1,3])
  }
  const mirror=w>=5,gap=seq.indexOf('？'),n=seq.length,key=mirror?n-gap-1:gap-n/2;
  const take=(i%2)+1;
  const index=gap-take,rule=mirror?'左右對稱。':'兩組相同。';
  const icons=[...new Set(seq.filter(x=>x!=='？').concat(['🐘','🐱','🐶','🐢']))].slice(0,t.choices.length);
  if(!icons.includes(seq[index]))icons[icons.length-1]=seq[index];
  if(w>=3){
   const answer=seq[key],N=seq.filter(x=>x===answer).length+1;
   return calc(rule+'補好後，和問號不同的圖卡有幾張？',n-N,'問號是'+describe(answer)+'，共有 '+N+' 張這種圖卡。用 '+n+' 減 '+N+'。','補圖再排除',[N,n])
  }
  return rename62(t,rule+'從問號往左走 '+take+' 格，在哪張？',seq[index],icons,'問號在第 '+(gap+1)+' 張，往左到第 '+(index+1)+' 張。','看位置移動')
 }
 if(s===2){
  const n=seq.length,whole=2+i%(2+j),rest=1+i%(n-1),total=n*whole+rest;
  if(w===1)return calc('每組都照上圖排。排 '+whole+' 整組後再放 '+rest+' 張，共幾張？',total,'整組有 '+n*whole+' 張，再加 '+rest+' 張。','求總張數',[whole*n,whole+rest,whole*n-rest]);
  if(w===3){
   const times=seq.filter(x=>x===seq[0]).length;
   return calc('照圖排 '+whole+' 組，把所有'+describe(seq[0])+'圖卡拿走，還剩幾張？',(n-times)*whole,'每組剩 '+(n-times)+' 張，再乘 '+whole+'。','每組排除',[n*whole,times*whole,whole])
  }
  if(w===5)return calc('整組重複。先拿走 '+(1+i%(whole-1))+' 整組，再補 '+rest+' 張，還有 '+((whole-(1+i%(whole-1)))*n+rest)+' 張。原有幾張？',whole*n,'先扣掉最後補的，再加回 '+(1+i%(whole-1))*n+' 張。','反推整組數量',[total,n*(whole-1),whole]);
  if(w<2)return calc('照這組排 '+total+' 張。可以排出幾個完整的組？',whole,total+' 張可以排 '+whole+' 組，另有 '+rest+' 張。','數完整組',[whole+1,rest,n]);
  if(w<5)return calc('照這組排了 '+total+' 張。至少還要補幾張才會是完整的組？',n-rest,'最後一組只有 '+rest+' 張，還差 '+(n-rest)+' 張。','補成整組',[n,rest,whole]);
  const removed=1+i%whole;
  return calc('照這組排 '+total+' 張，拿走最前面 '+removed+' 整組。剩下幾個完整的組？',whole-removed,'原本有 '+whole+' 整組，末尾 '+rest+' 張不算，再扣掉 '+removed+' 組。','先分組再扣除',[whole,rest,total-removed])
 }
 if(seq){
  if(s===4){
   const two=seq.filter(x=>['🐥','🦆','🐦'].includes(x)).length,four=seq.length-two;
   if(w===1)return calc('每隻有四條腿的動物要一個窩。已有一個，還缺幾個？',four-1,'有 '+four+' 隻四足動物，扣掉已有的一個窩。','分類配窩',[four,two]);
   if(w===3)return calc('分成兩條腿和四條腿兩群。較多的一群有幾隻？一樣多就選每群的數量。',Math.max(two,four),'兩條腿有 '+two+' 隻，四條腿有 '+four+' 隻，找較大的數。','比較族群',[two,four,seq.length]);
   if(w===5)return calc('每隻鳥類有 2 隻翅膀，圖中的鳥類一共有幾隻翅膀？',2*two,'有 '+two+' 隻鳥類，每隻都有一對翅膀。','分類再加倍',[two,four,2*four]);
   if(w<2)return calc('數一數，共有幾隻沒有翅膀？',four,'小雞、鴨子、小鳥有翅膀，其他 '+four+' 隻沒有。','按構造分類',[two,seq.length]);
   if(w<4)return calc('每隻有翅膀的動物分 1 張卡，還差 1 張。已經有幾張？',two-1,'有翅膀的有 '+two+' 隻，少一張就有 '+(two-1)+' 張。','分類再配對',[two,four]);
   return calc('再來 1 隻小雞。有翅膀和沒有翅膀的動物相差幾隻？',Math.abs(two+1-four),'有翅膀 '+(two+1)+' 隻，沒有翅膀 '+four+' 隻，大數減小數。','比較兩類',[two+1,four,seq.length])
  }
  const animal={'🐱':'cats','🐶':'dogs','🐥':'chicks','🐰':'rabbits','🐘':'elephants','🐦':'birds','🐢':'turtles','🦆':'ducks'},tile=seq[(i*3)%seq.length],count=seq.filter(x=>x===tile).length;
  if(s===0){
   if(w===1)return calc('Each '+animal[tile].slice(0,-1)+' needs one cup. We have one cup. How many more cups?',count-1,'每隻'+describe(tile)+'一個杯子。已有一個，所以用 '+count+' 減 1。','每隻配一個',[count,seq.length]);
   if(w===4)return calc('Two more '+animal[tile]+' come. How many animals in all?',seq.length+2,'in all 要算全部，原有 '+seq.length+' 隻，再加兩隻。','合計再增加',[seq.length,count+2]);
   if(w===6)return calc('One more '+animal[tile].slice(0,-1)+' arrives. Then two '+animal[tile]+' leave. How many '+animal[tile]+' stay?',count-1,'原有 '+count+' 隻'+describe(tile)+'，加一再減二。','讀懂兩次變動',[count,seq.length,count+1]);
   const k=w<3?1:w<5?2:count,all=w>=5;
   return calc(all?'All the '+animal[tile]+' go home. How many animals stay?':k+' more '+(k===1?animal[tile].slice(0,-1):animal[tile])+(k===1?' comes.':' come.')+' How many '+animal[tile]+' now?',all?seq.length-k:count+k,all?'共 '+seq.length+' 隻，扣掉 '+count+' 隻'+describe(tile)+'。':'原有 '+count+' 隻'+describe(tile)+'，再加 '+k+' 隻。','讀懂數量變化',[count,seq.length])
  }
  if(w===1)return calc('給每隻動物一個碗。已有 '+count+' 個，還差幾個？',seq.length-count,'共有 '+seq.length+' 隻，減去 '+count+' 個碗。','全部減已有',[seq.length,count]);
  if(w===2)return calc('每隻'+describe(tile)+'分兩張卡，其他不分。共需幾張？',2*count,'有 '+count+' 隻，兩張兩張數。','兩個一數',[count,seq.length]);
  if(w===5)return calc('有 '+(seq.length+count)+' 個碗，每隻動物拿一個，還剩幾個？',count,'原有 '+(seq.length+count)+' 個，扣掉 '+seq.length+' 個。','剩餘數量',[seq.length,count+1]);
  const n=w<2?1:w<4?2:1+i%2;
  return calc('每隻'+describe(tile)+'要 1 個碗。'+(w>=4?'再來 1 隻'+describe(tile)+'。':'')+'已放 '+n+' 個，最少還要幾個？',Math.max(0,count+Number(w>=4)-n),'要 '+(count+Number(w>=4))+' 個，已經有 '+n+' 個。夠了就選 0。','配對再補足',[count,n,seq.length])
 }
 if(s===0){
  const name=islandNames[i%16],x=2+i%7,y=1+Math.floor(i/7)%4,b=2+(i*3)%4;
  if(w<3)return calc(name+' had some apples. '+name+(w===1?' got ':' gave away ')+y+'. Now there are '+(w===1?x+y:x)+' apples. How many at first?',w===1?x:x+y,w===1?'拿到之前比較少，用 '+(x+y)+' 減 '+y+'。':'送出之前比較多，用 '+x+' 加 '+y+'。','讀英文反推',[y,x,x+y]);
  const z=w>=5?y:0;
  return calc(name+' has '+(b*x+z)+' apples. '+(z?name+' gives away '+z+'. ':'')+name+' puts '+b+' in each bag. How many bags?',x,'先算有 '+b*x+' 顆，每袋 '+b+' 顆，共 '+x+' 袋。','讀英文分組',[b,b*x,x+1])
 }
 if(s===1&&w%2===1){
  const diff=1+i%(j===2?3:6),target=v+diff;
  if(w===1)return calc(p+' 目標是 '+target+'，離目標還差多少？',diff,t.why+'目標減去結果，還差 '+diff+'。','與目標的差',[v,target]);
  if(w===3)return calc(p+' 另一組比答案多 '+diff+'。另一組的數值是多少？',target,t.why+'再加 '+diff+'。','根據差量求另一組',[v,Math.abs(v-diff)]);
  return calc(p+' 小安多算了 '+diff+'，他寫的數字是多少？',target,t.why+'多算要再加 '+diff+'。','倒推記錄錯誤',[v,Math.abs(v-diff)])
 }
 if(s===4||s===1){
  const delta=1+i%3,up=i%2||v<delta,guess=up?v+delta:v-delta;
  const other=delta%3+1;
  const choices=[(up?'少 ':'多 ')+delta,(up?'多 ':'少 ')+other,(up?'少 ':'多 ')+other];
  const opt=(up?'多 ':'少 ')+delta;
  return rename62(t,p+' 小安填 '+guess+'，多算或少算多少？',opt,[opt,...choices.filter(x=>x!==opt).slice(0,t.choices.length-1)],t.why+'和 '+guess+' 比，小安'+opt+'。','驗算紀錄')
 }
}
