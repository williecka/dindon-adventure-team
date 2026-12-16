'use strict';
// Sort references, never the original catalogues. Notebook IDs must keep resolving to the original prompt.
const difficultyOrder=new WeakMap();
function challengeWeight(q,s,j){
 const p=q.prompt||'',nums=p.match(/\d+(?:\.\d+)?/g)?.map(Number)||[];
 if(s===0){
  if(q.word)return (q.photo?1:q.choicePics?0:2)+(q.kind===3?3:0)+q.word.length*.45+(p.match(/＿/g)||[]).length;
  return 8+p.split(/\s+/).length*.45+Number(/before|after|more|less|because|than|then/i.test(p))*2
 }
 if(s===1){
  if(q.sequence)return Number(q.a)*2+q.sequence.length;
  const carry=nums.length>1&&((p.includes('＋')&&nums[0]%10+nums[1]%10>9)||(p.includes('−')&&nums[0]%10<nums[1]%10));
  return Math.log2(1+Math.max(0,...nums))+.08*p.length+(p.match(/[×÷＋−]/g)||[]).length+2*Number(carry)+Number(/餘數|周長|平分|折|又|剩|□|面積/.test(p))*2+nums.length*.8
 }
 if(s===2){
  if(q.sequence){
   const a=q.sequence,hidden=a.indexOf('？'),unique=new Set(a.filter(c=>c!=='？'));
   // Visually related icons require finer distinctions than animals paired with geometric shapes.
   const family=c=>['🐸🐙🦋🐱🐘🐰🐥🐢','🍏🍓🌷','🟠🟦⭐❤️🌙'].findIndex(group=>group.includes(c));
   const related=unique.size-new Set([...unique].map(family)).size;
   return unique.size+a.length*.3+(a.length-1-hidden)*.6+related*1.3+Number(a[0]===a[1])*.5
  }
  return .12*p.length+Math.log2(1+Math.max(0,...nums))+Number(/每次多|輪流|再乘|最後|共用/.test(q.why+p))*3
 }
 if(s===3){
  const near=q.model.filter((v,k)=>v&&(!k||!q.model[k-1]||k%q.size===0)).length;
  return q.kind*3+q.model.filter(Boolean).length+near*.7+q.target.filter((v,i)=>v!==q.model[i]).length*.3
 }
 return .15*p.length+q.choices.reduce((n,c)=>n+c.length*.06,0)+(q.choicePics?-2:0)+(q.kind===21?3:0)+(q.label.includes('兩個線索')?4:0)
}
function trailPool(s,j,hard,stage,anchor=stage){
 const rows=library(s,j,hard);
 if(rows[0].tier!=null)return rankedStagePool(rows,stage,anchor,s,j);
 if(!difficultyOrder.has(rows)){
  const ranked=rows.map((q,i)=>({i,score:challengeWeight(q,s,j)})).sort((a,b)=>a.score-b.score);
  difficultyOrder.set(rows,ranked.map(o=>o.i))
 }
 const order=difficultyOrder.get(rows),width=Math.min(rows.length,Math.max(22,Math.ceil(rows.length*.24)));
 const from=Math.round((order.length-width)*stage/41);
 // When practice reaches an end of the map, favour the lower or upper
 // part of that pool without pulling questions from another grade.
 const length=Math.min(order.length,Math.max(22,width+Math.min(0,from,order.length-width-from)));
 const start=Math.min(order.length-length,Math.max(0,from));
 return order.slice(start,start+length)
}
function trailDeal(s,j,hard,path,stage,anchor=stage){
 const rows=library(s,j,hard),band=trailPool(s,j,hard,stage,anchor),field=hard?'advancedDeck':'basicDeck';
 const d=path[field]??={queue:[],recent:[],kind:-1};
 const allowed=new Set(band);
 if(d.size!==rows.length||!d.queue.length){
  d.size=rows.length;d.queue=mix(rows.map((_,i)=>i));d.recent=d.recent.filter(i=>i<rows.length)
 }
 const fresh=i=>!d.recent.includes(i)&&!b.recent.includes(rows[i].id)&&!path.lastSeen.includes(rows[i].id);
 let i=d.queue.find(i=>allowed.has(i)&&fresh(i)&&rows[i].kind!==d.kind);
 if(i==null)i=d.queue.find(i=>allowed.has(i)&&fresh(i));
 if(i==null){
  // Refill just the current skill range after practice, keeping other ranges intact.
  d.queue=d.queue.filter(i=>!allowed.has(i)).concat(mix(band));
  const pool=d.queue.filter(i=>allowed.has(i));
  i=pool.find(fresh)??pool.find(i=>!b.recent.includes(rows[i].id)&&!path.lastSeen.includes(rows[i].id))??pool[0]
 }
 d.queue.splice(d.queue.indexOf(i),1);d.kind=rows[i].kind;d.recent=[i,...d.recent.slice(0,18)];
 return rows[i].id
}
// C IDs encode a fixed, reproducible integrated exercise within the selected grade, course and region.
const bridges=['英語 × 數學','數學 × 自然','邏輯 × 數學','畫圖 × 邏輯','自然 × 數學'];
const bridgeCache=new Map();
function bridgeRows(s,j,w){
 const key=[s,j,w].join('/');
 if(bridgeCache.has(key))return bridgeCache.get(key);
 const rows=[],seen=new Set(),count=j<2?3:4;
 let seed=1339+s*591+j*331+w*977;
 const rnd=n=>(seed=seed*48271%2147483647)%n;
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=rnd(i+1);[a[i],a[k]]=[a[k],a[i]]}return a};
 function add(t){
  const sig=t.draw?t.mode+t.model.join(''):t.prompt+(t.sequence||[]).join('');
  if(seen.has(sig))return;
  seen.add(sig);
  rows.push({...t,expert:true,bridge:true,label:bridges[s],id:'X'+s+'C'+w+'-'+rows.length})
 }
 function question(prompt,a,pool,why,options={}){
  a=String(a);
  const other=shuffle([...new Set(pool.map(String))].filter(v=>v!==a)).slice(0,count-1);
  if(other.length!==count-1)throw Error('Missing alternatives: '+prompt);
  add({prompt,a,choices:[a,...other],why,topic:prompt+(options.sequence?' '+describe(options.sequence.join(' ')):''),zh:s!==0,voice:prompt,full:prompt+' '+a,...options})
 }
 function number(p,v,why,seq){
  const offsets=[1,-1,2,-2,3,-3,4,-4].map(d=>v+d).filter(n=>n>=0);
  question(p,v,offsets.slice(0,count+1),why,seq?{sequence:seq}:{})
 }
 const animals=[['🐱','cats','貓'],['🐶','dogs','狗'],['🐥','chicks','小雞'],['🐰','rabbits','兔子'],['🐘','elephants','大象'],['🐦','birds','小鳥'],['🐢','turtles','烏龜'],['🦆','ducks','鴨子']];
 const tokens=['⭐','🍎','🟦','🟠','🌷','❤️','🌙','🍓','🐸','🦋'];
 const band=w<2?0:w<4?1:w<6?2:3;
 for(let z=0;z<1200&&rows.length<36;z++){
  const a=2+rnd(3+j+w),c=1+rnd(2+w),k=2+rnd(3+j),name=crew[rnd(5)][2],m=z%3;
  if(s===0){
   if(j<=2){
    const [v,u,r]=shuffle(animals),num=1+rnd(2+band),seq=shuffle([...Array(num).fill(v[0]),...Array(1+Number(w>1)).fill(u[0]),...(w>3?[r[0]]:[])]);
    if(j===2&&w===3)seq.splice(1,0,r[0]);
    if(j===2&&w>=3)number('How many '+v[1]+' and '+r[1]+' in all?',num+1,v[2]+'有 '+num+' 隻，'+r[2]+'有 1 隻。',seq);
    else number('How many '+v[1]+'?',num,'只數'+v[2]+'，有 '+num+' 隻。',seq)
   }else{
    const fruit=['apples','pears','oranges','bananas','plums'][rnd(5)],total=a+c;
    if(j===3||band===0){
     if(!m)number(name+' has '+total+' '+fruit+'. '+c+(c===1?' is small.':' are small.')+' How many are not small?',a,'從總數 '+total+' 減去 '+c+'。');
     else if(j===3&&band>=2)number(name+' has '+total+' '+fruit+', eats '+c+', then buys '+k+'. How many now?',a+k,total+' − '+c+' ＋ '+k+' ＝ '+(a+k)+'。');
     else number(name+' picks '+a+' '+fruit+' and '+c+' more. How many in all?',total,'more 是又多了，'+a+' ＋ '+c+' ＝ '+total+'。')
    }else if(m===0)number(k+' bags hold '+a+' '+fruit+' each. '+c+' more are added. How many now?',a*k+c,'each 表示每袋，'+a+' × '+k+' ＋ '+c+'。');
    else if(band===1)number(name+' shares '+(a*k)+' '+fruit+' equally among '+k+' kids. How many each?',a,'平均分給 '+k+' 人，'+(a*k)+' ÷ '+k+'。');
    else if(j>=6&&m===2){
     const start=7+rnd(6),min=10+rnd(40),time=60+10*w+rnd(35);
     number('From '+start+':'+min+' to '+(start+Math.floor((min+time)/60))+':'+String((min+time)%60).padStart(2,'0')+', how many minutes pass?',time,'算出相隔幾小時，再換成分鐘並調整分差。共 '+time+' 分鐘。')
    }else number(name+' has '+a+' bags of '+k+' '+fruit+' each. '+(band===3?'One bag is lost. ':'')+'How many pieces of fruit after adding '+c+'?',(a-Number(band===3))*k+c,'剩 '+(a-Number(band===3))+' 袋，用袋數乘 '+k+'，最後再加 '+c+'。')
   }
  }else if(s===1){
   if(j<2){
    const [v,u,r]=shuffle(animals),x=1+rnd(2+band),y=1+rnd(2),seq=shuffle([...Array(x).fill(v[0]),...Array(y).fill(u[0]),...(band>=2?[r[0]]:[])]);
    if(j===1&&band>0)number('不算'+u[2]+'，其他動物共有幾隻？',x+Number(band>=2),'先找出'+u[2]+'，再數剩下的動物。',seq);
    else number('只看'+v[2]+'，共有幾隻？',x,'圖裡有 '+x+' 隻'+v[2]+'。',seq)
   }else if(j===2){
    const h=3+rnd(10),y=1+rnd(5);
    number('樹上有 '+h+' 隻鳥，飛來 '+y+' 隻'+(band?'，又飛走 '+band+' 隻':'')+'。剩幾隻？',Math.max(0,h+y-band),'飛來用加法，飛走用減法。')
   }else if(j===3){
    const [animal,legs]=shuffle([['貓',4],['鴨子',2],['兔子',4],['小狗',4],['麻雀',2]])[0];
    number(a+' 隻'+animal+'，'+(band?('再加 '+band+' 隻小雞，'):'')+'一共幾條腿？',a*legs+band*2,animal+'每隻 '+legs+' 條腿，小雞每隻 2 條腿。')
   }else if(j===4||m===0){
    const extra=band>1?Math.min(c,k*a-1):0;
    number('苗圃有 '+k+' 排樹，每排 '+a+' 棵。'+(extra?'移走 '+extra+' 棵，':'')+'每棵澆 '+(band+1)+' 杯水，共幾杯？',(k*a-extra)*(band+1),'樹有 '+(k*a-extra)+' 棵，再乘每棵用水量。')
   }else if(j===5){
    number('花圃長 '+(a+c)+' 公尺、寬 '+a+' 公尺。每平方公尺種 '+(2+band)+' 株，共幾株？',(a+c)*a*(2+band),'面積乘每平方公尺的株數。')
   }else{
    const part=j===7&&band>0?[10,20,30,40][rnd(4)]:50,liters=a*10*(band+1);
    number('水箱有 '+liters+' 公升，用去 '+part+'%。剩下平分給 '+(band+1)+' 區，每區幾公升？',liters*(100-part)/100/(band+1),'先算剩下 '+(100-part)+'%，再除以 '+(band+1)+'。')
   }
  }else if(s===2){
   const [x,y,r]=shuffle(tokens);
   if(j<=2){
    const cycle=band<1?[x,y]:band===1?[x,y,r]:band===2?[x,x,y]:[x,y,y,r],seq=[...cycle,...cycle],at=cycle.length+rnd(cycle.length);
    seq[at]='？';
    if(w<2||j===0&&w<4)question('兩組一樣，問號是哪一個？',cycle[at%cycle.length],tokens,'每組都是'+describe(cycle.join('、'))+'。',{sequence:seq});
    else {const ask=cycle[rnd(cycle.length)];number('兩組一樣。補好後有幾'+counters[ask]+describe(ask)+'？',2*cycle.filter(v=>v===ask).length,'先補上'+describe(cycle[at%cycle.length])+'，再數'+describe(ask)+'。',seq)}
   }else{
    const period=2+Number(w>1)+Number(w>4),unit=[x,y,r,x].slice(0,period),rounds=2+rnd(j+band);
    const pos=period*rounds+rnd(period)+1;
    if(m===0||w<2)question('照這組重複排，第 '+pos+' 個是什麼？',unit[(pos-1)%period],tokens,period+' 個一組，第 '+pos+' 個和組內第 '+((pos-1)%period+1)+' 個相同。',{sequence:unit});
    else if(m===1)number('每組如下。排 '+rounds+' 組，共有幾'+counters[x]+describe(x)+'？',rounds*unit.filter(v=>v===x).length,'每組有 '+unit.filter(v=>v===x).length+' '+counters[x]+'，乘以組數。',unit);
    else number('重複排到第 '+pos+' 個，共有幾'+counters[y]+describe(y)+'？',Math.floor(pos/period)+Number(pos%period>=2),'每組第 2 個是'+describe(y)+'，再看剩下的有沒有排到它。',unit)
   }
  }else if(s===3){
   const size=[3,4,4,5,5,5,6,6][j],vertical=w%2===1,opposite=w>=4&&j>=4,shift=w>=5&&j>=3&&!opposite;
   const model=Array(size*size).fill(false),half=Math.floor(size/2);
   const spots=shuffle(model.map((v,t)=>t).filter(t=>(vertical?Math.floor(t/size):t%size)<half));
   const many=Math.min(spots.length-1,1+Math.floor(j/2)+Math.floor(w/3)+rnd(2));
   spots.slice(0,many).forEach(t=>model[t]=true);
   const target=model.slice();
   for(const t of spots){
    const x=t%size,y=Math.floor(t/size);
    const tx=vertical?(opposite?size-1-x:x):(shift?x+size-half:size-1-x);
    const ty=vertical?(shift?y+size-half:size-1-y):(opposite?size-1-y:y);
    target[ty*size+tx]=model[t]
   }
   const mode=opposite?'補成中心對稱':shift?(vertical?'上半照搬到下半':'左半照搬到右半'):(vertical?'補成上下對稱':'補成左右對稱');
   if(size%2)for(let t=0;t<size;t++){
    const mid=vertical?half*size+t:t*size+half;
    if(!opposite&&rnd(4)===0)model[mid]=target[mid]=true
   }
   add({draw:true,model,target,size,mode,starter:true,topic:mode+' · '+(w+1)+'-'+(rows.length+1),a:'完成',choices:['完成','調整'],why:'圖案完成了！'})
  }else{
   if(j<3){
    const group=shuffle([['🐦','小鳥'],['🐥','小雞'],['🦆','鴨子']]),other=shuffle([['🐱','貓'],['🐶','狗'],['🐰','兔子'],['🐘','大象']]);
    const x=1+rnd(2+band),y=1+rnd(2+Number(w>3)),two=m!==1;
    const seq=shuffle([...Array.from({length:x},()=>group[rnd(3)][0]),...Array.from({length:y},()=>other[rnd(4)][0])]);
    number('有'+(two?'兩':'四')+'條腿的動物共幾隻？',two?x:y,'鳥類有兩條腿，圖中的其他動物有四條腿。',seq)
   }else if(j===3||m===0){
    const growth=1+rnd(w+3),more=band+1;
    number(['豆苗','玉米苗','小樹苗'][rnd(3)]+'從 '+a+' 公分長到 '+(a+growth+more)+' 公分。'+(band?'比長高 '+more+' 公分的乙苗多長幾公分？':'長高幾公分？'),growth+(band?0:more),'先用末高減原高，長了 '+(growth+more)+' 公分。'+(band?'再減乙苗的 '+more+' 公分。':''))
   }else if(j===4){
    number('水原有 '+(a*10)+' 毫升。放入 '+(band+1)+' 顆相同石頭並完全沉沒，水位到 '+(a*10+k*(band+1))+' 毫升。每顆讓讀數增加幾毫升？',k,'上升 '+k*(band+1)+' 毫升，平分給 '+(band+1)+' 顆。')
   }else if(j===5){
    const d=a+c+band;
    number('人離平面鏡 '+d+' 公尺，往前走 '+c+' 公尺。人和鏡像相距幾公尺？',2*(d-c),'像在鏡後等距處，所以剩餘距離乘 2。')
   }else if(j===6){
    number('日出 6 時 '+a+' 分，日落 17 時 '+(a+c)+' 分。白晝有幾分鐘？',660+c,'共 11 小時又 '+c+' 分鐘。1 小時有 60 分鐘。')
   }else{
    number('體積 '+a+' 立方公分的石塊重 '+a*k+' 公克。同材質石塊體積 '+(a+band+2)+' 立方公分，重幾公克？',k*(a+band+2),'每立方公分重 '+k+' 公克，再乘新的體積。')
   }
  }
 }
 rows.forEach(t=>alignChoices(t,j));
 bridgeCache.set(key,rows);return rows
}
function bridgeLesson(id,j){
 const [w,n]=id.slice(3).split('-').map(Number),t=bridgeRows(+id[1],j,w)[n];
 return {...t,choices:t.draw?t.choices:mix(t.choices)}
}
function bridgeDeal(s,j,w){
 const rows=bridgeRows(s,j,w);
 const pool=rows.filter(t=>!track.lastSeen.includes(t.id)&&!b.recent.includes(t.id));
 return choose(pool.length?pool:rows.filter(t=>t.id!==b.recent.at(-1))).id
}

