'use strict';
// Stable expanded IDs are numeric within each subject. Legacy IDs still resolve for old notebooks.
const libraries=new Map();
function library(s,j,hard){
 const key=s+'-'+j+'-'+Number(hard);
 if(libraries.has(key))return libraries.get(key);
 const rows=[],seen=new Set(),count=j<2?3:4;
 // Seeded only for constructing the catalogue. Each child gets an independent shuffled queue.
 let seed=57251+71*j+s+Number(hard)*9823;
 const rand=n=>{seed=seed*48271%2147483647;return seed%n};
 const pick=(arr,k,excluded=[])=>{
  const pool=[...new Set(arr.filter(x=>!excluded.includes(x)))],out=[];
  while(out.length<k&&pool.length)out.push(pool.splice(rand(pool.length),1)[0]);
  return out
 };
 function add(t,kind=0){
  const sig=t.draw?t.model.map(Number).join(''):t.word||[t.prompt,t.photo,t.sequence?.join('')].join('|');
  if(seen.has(sig))return;
  const ix=rows.length+5000;
  if(!t.draw&&(new Set(t.choices).size!==count||!t.choices.includes(t.a)||!t.choices.every(Boolean)))throw Error('Invalid exercise '+key+' '+sig);
  seen.add(sig);
  rows.push({...t,kind,expert:hard,id:(hard?'X'+s:'dMLAN'[s])+ix})
 }
 function quiz(prompt,a,others,why,label,options={},kind=0){
  const sequence=options.sequence;
  add({prompt,a,choices:[a,...pick(others,count-1,[a])],why,label,topic:prompt+(sequence?' '+describe(sequence.join(' ')):''),zh:true,...options},kind)
 }
 function num(prompt,value,why,label,seq,kind=0,unit=1){
  const ans=String(+value.toFixed(3));
  const others=[-2,-1,1,2,3,4,-3,5].map(x=>+(value+x*unit).toFixed(3)).filter(x=>x>=0).map(String);
  quiz(prompt,ans,others,why,label,{sequence:seq},kind)
 }
 const ctx={j,hard,rand,pick,count,rows,add,num,quiz};
 [englishSet,mathSet,logicSet,pixelSet,natureSet][s](ctx);
 if(s===1&&j===0)earlyMath(ctx);
 if(s===2&&j<3)earlyLogic(ctx);
 if(s===0&&hard&&j>=4)wordClues(ctx);
 if(s===2&&j>=3)reasoning(ctx);
 rows.forEach(t=>alignChoices(t,j));
 libraries.set(key,rows);return rows
}
function expanded(id,j){
 const hard=id.startsWith('X'),pos=hard?2:1,index=Number(id.slice(pos))-5000;
 const row=library(hard?+id[1]:'dMLAN'.indexOf(id[0]),j,hard)[index];
 return {...row,choices:row.draw?row.choices:mix(row.choices)}
}
function deal(s,j,hard,path){
 const rows=library(s,j,hard),field=hard?'advancedDeck':'basicDeck';
 const d=path[field]??={queue:[],recent:[],kind:-1};
 if(!d.queue.length||d.size!==rows.length){
  d.size=rows.length;d.queue=mix(rows.map((_,i)=>i));d.recent=d.recent.filter(i=>i<rows.length)
 }
 let p=d.queue.findIndex(i=>!d.recent.includes(i)&&rows[i].kind!==d.kind);
 if(p<0)p=d.queue.findIndex(i=>!d.recent.includes(i));
 const i=d.queue.splice(Math.max(0,p),1)[0];
 d.kind=rows[i].kind;d.recent=[i,...d.recent.slice(0,18)];
 return rows[i].id
}
function nextLesson(){
 if(subject===3&&paint?.retry)return paint.id;
 if(b.mode!=='quest')return b.ids[b.at];
 // One spaced review at most every fourth adventure. Never reinsert a question from this round.
 if(b.at===2&&track.visits%4===0){
  const missed=track.miss.filter(id=>{const t=lesson(id,g);return (t.tier==null||t.tier===b.world)&&id.startsWith('X')===b.hard&&!b.recent.includes(id)&&!track.lastSeen.includes(id)});
  if(missed.length)return choose(missed)
 }
 // Interleave application tasks without changing the selected course or grade.
 if(b.hard){
  const interval=b.world<2?4:b.world<5?3:2;
  if(b.at%interval===(subject===3||boss(b.stage)?0:1))return bridgeDeal(subject,g,b.world)
 }
 return trailDeal(subject,g,b.hard,track,journal.stage(b.stage),b.stage)
}
function mathSet({j,hard,rand,rows,num}){
 const objects=['🍎','🍓','🐟','🌷','⭐','🐱','🐸','🐘','🐥','🐢','🐝','🦋','🦁','🐰','🐌','🐙','🐦','🐬','🐼','🦆'];
 const nouns=['蘋果','草莓','魚','花','星星','貓','青蛙','大象','小雞','烏龜','蜜蜂','蝴蝶','獅子','兔子','蝸牛','章魚','小鳥','海豚','貓熊','鴨子'];
 if(j===0){
  objects.forEach((v,i)=>{
   for(let m=1;m<=5;m++){
    const seq=Array(m).fill(v);
    if(hard)for(let z=0;z<2;z++)seq.splice(rand(seq.length+1),0,objects[(i+1+rand(19))%20]);
    const [p,why]=countQuestion(v,nouns[i],m,hard);
    num(p,m,why,hard?'分類數一數':'看圖數一數',seq,i)
   }
  });return
 }
 const label=hard?'想一想，算一算':'數學挑戰';
 for(let z=0;z<3000&&rows.length<260;z++){
  const k=z%6,put=(p,r,w,u)=>num(p,r,w,label,null,k,u);
  const a=2+rand(8),b=2+rand(8),c=1+rand(7),x=11+rand(69),y=10+rand(29);
  if(j<3){
   const cap=j===1?10:20,t=2+rand(cap-1),m=1+rand(t-1),n=t-m,f=Math.min(1+rand(m),20-m);
   if(!hard){
    const p=[m+' ＋ '+n+' ＝ ？',t+' − '+m+' ＝ ？','有 '+m+' 顆球，又買 '+n+' 顆，共有幾顆？','原有 '+t+' 顆糖，吃掉 '+n+' 顆，剩幾顆？',m+' 和 '+t+'，哪個數比較大？',t+' 和 '+n+'，哪個數比較小？'][k];
    put(p,[t,n,t,m,t,n][k],k===1?t+' − '+m+' ＝ '+n+'。':k===3?t+' − '+n+' ＝ '+m+'。':k<4?m+' ＋ '+n+' ＝ '+t+'。':t+' 比 '+(k===4?m:n)+' 大。')
   }else if(j===1){
    put(['□ ＋ '+n+' ＝ '+t,t+' − □ ＝ '+n,'有 '+n+' 顆星，要幾顆才湊到 '+t+' 顆？','原有幾顆球？送出 '+m+' 顆後剩 '+n+' 顆。','小藍有 '+t+' 顆糖，比小紅的 '+m+' 顆多幾顆？','排第 '+t+'，前面有幾個人？'][k],[m,m,m,t,n,t-1][k],k===5?t+' 減掉自己 1 人。':m+' ＋ '+n+' ＝ '+t+'。')
   }else{
    const calc=[t+' − '+n+' ＋ '+f,m+' ＋ '+n+' − '+f,t+' − '+n+' − '+f][k%3],ans=[m+f,t-f,m-f][k%3];
    put(k<3?calc+' ＝ ？':['有 '+t+' 人，下車 '+n+' 人，上車 '+f+' 人。現在幾人？','有 '+m+' 元，得到 '+n+' 元，花 '+f+' 元。剩幾元？','有 '+t+' 支筆，送出 '+n+' 支又送 '+f+' 支。剩幾支？'][k-3],ans,calc+' ＝ '+ans+'。')
   }
   continue
  }
  if(!hard){
   if(j===3){
    if(k<2)put(a+' × '+b+' ＝ ？',a*b,a+' 組，每組 '+b+' 個。');
    else if(k===2)put(x+' ＋ '+y+' ＝ ？',x+y,'先把 '+x+' 加 '+(y-y%10)+'，再加 '+y%10+'。');
    else if(k===3)put(x+y+' − '+x+' ＝ ？',y,x+' ＋ '+y+' ＝ '+(x+y)+'。');
    else if(k===4)put(a+' 枚十元硬幣和 '+b+' 枚一元硬幣，共幾元？',10*a+b,a+' × 10 ＋ '+b+'。');
    else put('每盒 '+b+' 片，'+a+' 盒共幾片？',a*b,b+' × '+a+' ＝ '+a*b+'。')
   }else if(j===4){
    if(k===0)put('邊長 '+x+' 公分的正方形，周長幾公分？',4*x,'四邊都相等，'+x+' × 4。');
    else if(k===1)put('長 '+x+'、寬 '+b+' 公分，長方形周長幾公分？',2*(x+b),'把長和寬相加，再乘 2。');
    else if(k===2)put(x*b+' 顆球平分成 '+b+' 袋，一袋幾顆？',x,x*b+' ÷ '+b+' ＝ '+x+'。');
    else if(k===3)put((a*b+c%b)+' ÷ '+b+'，餘數是多少？',c%b,b+' × '+a+' ＝ '+a*b+'，剩 '+c%b+'。');
    else put(x+' × '+a+' ＝ ？',x*a,'分開算十位和個位，再相加。')
   }else if(j===5){
    if(k===0)put('長 '+x+'、寬 '+b+' 公分，長方形面積幾平方公分？',x*b,'長乘寬，'+x+' × '+b+'。');
    else if(k===1)put(x/10+' ＋ '+y/10+' ＝ ？',(x+y)/10,'對齊小數點再加。',.1);
    else if(k===2)put('（'+x+' ＋ '+y+'）× '+b+' ＝ ？',(x+y)*b,'先算括號，得 '+(x+y)+'。');
    else if(k===3)put(x+' 分鐘再過 '+y+' 分鐘，共幾秒？',(x+y)*60,'先加成 '+(x+y)+' 分鐘，再乘 60。',60);
    else put(x+' ＋ '+a+' × '+b+' ＝ ？',x+a*b,'先算乘法，得 '+a*b+'。')
   }else if(j===6){
    if(k<2)put('長方體長 '+x+'、寬 '+b+'、高 '+a+' 公分，體積幾立方公分？',x*a*b,'體積是長 × 寬 × 高。');
    else if(k===2)put(x/10+' × '+a/10+' ＝ ？',x*a/100,'先算 '+x+' × '+a+'，再除以 100。',.01);
    else if(k===3)put(a*x+' 的 '+c+'/'+(a+c)+' 是多少？（四捨五入到整數）',Math.round(a*x*c/(a+c)),'先乘 '+c+' 再除以 '+(a+c)+'，四捨五入。');
    else put(b*x+' 的 1/'+b+' 是多少？',x,b*x+' ÷ '+b+' ＝ '+x+'。')
   }else{
    if(k<2)put('時速 '+x+' 公里，行駛 '+a+' 小時，共幾公里？',x*a,'距離是速率乘時間。');
    else if(k===2)put('紅球和藍球比為 '+a+'：'+b+'。紅球有 '+a*c+' 顆，藍球幾顆？',b*c,'每份 '+c+' 顆，藍球有 '+b+' 份。');
    else if(k===3)put(x*10+' 元打'+('零一二三四五六七八九'[b])+'折，付幾元？',x*b,'原價乘 '+b*10+'%。');
    else put(x*100+' 的 '+y+'% 是多少？',x*y,'乘 '+y+' 再除以 100。')
   }
   continue
  }
  if(j===3){
   if(k<2)put('有 '+a+' 包糖，每包 '+b+' 顆，又多 '+c+' 顆，共幾顆？',a*b+c,a+' × '+b+' ＋ '+c+'。');
   else if(k<4)put('每箱 '+b+' 本書，'+a+' 箱送出 '+(1+c%b)+' 本，剩幾本？',a*b-(1+c%b),a+' × '+b+' − '+(1+c%b)+'。');
   else put('排了 '+a+' 列，每列 '+b+' 人，又來 '+c+' 列，每列同樣多人。共幾人？',(a+c)*b,'先算有 '+(a+c)+' 列，再乘 '+b+'。')
  }else if(j===4){
   if(k<2)put(x*a+' 顆球平分 '+a+' 袋，各拿走 '+b+' 顆。每袋剩幾顆？',x-b,'每袋原有 '+x+' 顆，再減 '+b+'。');
   else if(k<4)put('長方形周長 '+2*(x+b)+' 公分，長 '+x+' 公分。寬幾公分？',b,'周長的一半減去長。');
   else put(a+' 盒筆，每盒 '+b+' 支。另有 '+c+' 支，平分給 '+a+' 人後剩幾支？',c%a,'整盒剛好分完，再看 '+c+' 除以 '+a+' 的餘數。')
  }else if(j===5){
   if(k<2)put('長方形周長 '+2*(x+b)+' 公分，寬 '+b+' 公分。面積幾平方公分？',x*b,'周長除以 2 再減寬，長 '+x+'，最後乘寬。');
   else if(k<4)put('邊長 '+x+' 公分的正方形剪掉邊長 '+a+' 公分的小正方形，剩幾平方公分？',x*x-a*a,x+' × '+x+' − '+a+' × '+a+'。');
   else put('每瓶 '+x/10+' 公升，'+b+' 瓶共倒出 '+a/10+' 公升後共剩幾公升？',(x*b-a)/10,'先乘瓶數，再扣掉倒出的量。',.1)
  }else if(j===6){
   if(k<2)put('書有 '+x*(a+b)+' 頁，讀完 '+a+'/'+(a+b)+' 後再讀 '+c+' 頁，還剩幾頁？',x*b-c,'剩下 '+b+' 份，每份 '+x+' 頁，再扣 '+c+' 頁。');
   else if(k<4)put('長方體底面長 '+x+'、寬 '+a+' 公分，高從 '+b+' 增至 '+(b+c)+' 公分，體積多幾立方公分？',x*a*c,'底面積乘增加的高度 '+c+'。');
   else put('一箱有 '+(a+b)*c+' 顆梨，取出 '+a+'/'+(a+b)+' 平分給 '+a+' 人，一人得幾顆？',c,'每份 '+c+' 顆，取出 '+a+' 份分給 '+a+' 人。')
  }else{
   if(k<2)put('原價 '+x*100+' 元，先降到原價的 '+a*10+'%，再打九折。付幾元？',x*a*9,'先算 '+x*a*10+' 元，再乘 0.9。',10);
   else if(k<4)put('去程時速 '+x+' 公里，回程時速 '+y+' 公里，各行駛 '+a+' 小時。共走幾公里？',(x+y)*a,'兩段時間相同，速率相加後乘 '+a+'。');
   else put('甲乙分 '+(a+b)*x+' 元，比例 '+a+'：'+b+'。乙花掉 '+c+' 元後剩幾元？',b*x-c,'每份 '+x+' 元，乙分到 '+b+' 份，再減 '+c+'。')
  }
 }
}
function logicSet({j,hard,rand,rows,quiz,num,pick}){
 const tiles=['🟠','🟦','⭐','🍏','❤️','🌷','🐸','🐙','🌙','🦋','🐱','🍓','🐘','🐰','🐥','🐢'];
 const people=['沃特','梅透','伍迪','厄提','法亞','小青','小紅','小美'];
 for(let z=0;z<2000&&rows.length<200;z++){
  const k=z%5;
  if(j<3||(!hard&&j===3&&k===0)){
   const [x,y,v]=pick(tiles,3);
   const patterns=hard?[[[x,y,v]],[[x,y,x],[x,y,y],[x,x,y],[x,y,v]],[[x,x,y,v],[x,y,v,y],[x,y,y,v]]]:[[[x,y]],[[x,x,y],[x,y,y]],[[x,y,v],[x,y,y,x],[x,x,y,y]],[[x,y,v,y]]];
   const group=patterns[j],cycle=group[rand(group.length)],seq=[...cycle,...cycle];
   let a;
   if(hard){const h=cycle.length+rand(cycle.length);a=seq[h];seq[h]='？'}
   else{a=seq.pop();seq.push('？')}
   quiz('問號要放哪個圖案？',a,tiles,'輪流排「'+describe(cycle.join('、'))+'」。','找規律，補圖案',{sequence:seq},cycle.length);continue
  }
  const a=2+rand(j===3?10:23),b=2+rand(7),c=1+rand(5),label='找規律，下一個數是？';
  if(!hard&&k===1){
   const names=pick(people,4),[x,y,v,w]=names,place=rand(4);
   quiz(x+'在'+y+'前，'+v+'在'+y+'後，'+w+'在'+v+'後。誰排第'+(place+1)+'？',names[place],names,'從前到後是'+names.join('、')+'。','排排看',{},1);continue
  }
  if(!hard&&k===2){
   const arrows=[...'↑→↓←'],start=rand(4),turn=j<5?1:rand(3)+1,dir=rand(2)?1:-1;
   quiz('箭頭 '+arrows[start]+' 向'+(dir===1?'右':'左')+'轉 '+turn+' 次，每次 90°，最後指哪裡？',arrows[(start+dir*turn+4)%4],arrows,'每轉一次，就朝'+(dir===1?'右':'左')+'轉四分之一圈。','轉轉看',{},2);continue
  }
  if(hard&&j>=5&&k===1){
   const f=j===5?0:c;
   num('神祕數加 '+b+'，再乘 '+c+(f?'，最後減 '+f:'')+'，得到 '+((a+b)*c-f)+'。原來是多少？',a,'從結果'+(f?'加回 '+f+'，再':'')+'除以 '+c+'，最後減 '+b+'。','倒著想',null,k);continue
  }
  if(hard&&j>=4&&k===2){
   const [x,y,v,w]=pick(people,4);
   quiz('四人排隊。'+y+'第 2，'+x+'比'+v+'早，'+w+'比'+v+'晚。誰第 3？',v,[x,y,w],'順序是'+[x,y,v,w].join('、')+'。','線索推理',{},2);continue
  }
  let seq=[a],why='';
  for(let t=0;t<5;t++){
   let n=seq[t];
   if(hard&&j>=6&&k!==4){n=n*2+c;why='每次乘 2，再加 '+c+'。'}
   else if((hard&&j>=5)||(!hard&&j>=6&&k===3)){n+=b+t;why='先加 '+b+'，每次多加 1。'}
   else if(hard||j>=5){let step=j===3?(b===c?c+1:c):-Math.min(b-1,c);n+=t%2?step:b;why='輪流加 '+b+'、'+(step>0?'加 ':'減 ')+Math.abs(step)+'。'}
   else{n+=b;why='每次加 '+b+'。'}
   seq.push(n)
  }
  if(!hard&&k===4&&j<=4){seq.reverse();why='每次減 '+b+'。'}
  const ans=seq.pop();
  num(seq.join('、')+'、？',ans,why,label,null,k)
 }
}
function pixelSet({j,hard,rand,rows,add}){
 const size=hard?[3,4,4,5,5,5,6,6][j]:3+Math.floor(j/2),area=size*size;
 const modes=['照著畫','左右鏡像','上下鏡像','向右轉 90°','向右轉 90° 再左右翻轉'];
 const count=j===0?(hard?4:2):j===1?4:size+1;
 for(let z=0;z<2500&&rows.length<180;z++){
  const m=hard?[0,0,0,0,1,2,3,4][j]:j===7&&z%2?3:j>=5?1:0;
  const n=j===0?count+rand(2):!hard&&j===1?4+rand(3):hard?Math.floor(area*.47)+rand(3):count+rand(size-1);
  const model=Array(area).fill(false);
  // Grow a connected pattern or a symmetric motif, mixed with scattered dots.
  for(let l=0;l<n;l++){
   const left=model.map((v,i)=>i).filter(i=>!model[i]);
   const near=left.filter(i=>model[i-size]||model[i+size]||i%size&&model[i-1]||i%size<size-1&&model[i+1]);
   const options=z%3===0||!near.length?left:near,pos=options[rand(options.length)];
   model[pos]=true;
   if(z%4===1&&l<n-1){const twin=pos+size-1-2*(pos%size);if(!model[twin]){model[twin]=true;l++}}
  }
  const target=model.map((v,i)=>{const x=i%size,y=Math.floor(i/size);return model[[i,y*size+size-1-x,(size-1-y)*size+x,(size-1-x)*size+y,x*size+y][m]]});
  if(m&&model.every((v,k)=>target[k]===v))continue;
  add({model,target,draw:true,size,mode:modes[m],a:'完成',choices:['完成','調整'],topic:modes[m]+' · 圖案 '+(rows.length+1),why:'圖案完成了！',label:'畫圖挑戰'},m)
 }
}
function englishSet({j,hard,count,pick,rand,add,quiz}){
 const topics=[0,0,0,0,15,30,50,65],end=[92,118,132,150,150,150,150,150];
 const list=cards.slice(topics[j],end[j]).concat(extras[j]);
 const families=['bird duck chicken penguin owl parrot','hat cap crown','fish shark','shoe boot','mitten gloves','car truck bus ambulance fire engine','bear teddy bear panda','fruit orange','shirt coat','tree leaf flower','cup bowl'];
 const pics=list.filter(t=>t[2]);
 if(!hard||j<4){
  for(const [idx,[word,zh,pic]] of list.entries()){
   if(hard&&(!pic||j>0&&word.includes(' ')))continue;
   const set=families.find(s=>s.split(' ').includes(word)||word==='teddy bear'&&s.includes(word));
   let candidates=(pic?pics:list).filter(([w,z])=>w!==word&&z!==zh&&!(set&&set.includes(w)));
   if(hard&&!j){
    const group=['0 1 8 12 17 22 27 32 37 42 60 68 76','5 6 10 14 19 24 29 34 39 44 50 58 66 74 82 87','4 11 15 20 25 30 35 40 45 48 56 64 72 80','9 16 26 49 54 62 70 78 85 90','3 13 23 28 33 38','2 7 18 21 31 36 41 46 57 65 73 81'].map(v=>v.split(' ').map(Number)).find(list=>list.includes(idx));
    if(group)candidates=candidates.filter(t=>group.includes(t[2]-1))
   }
   const choices=pick(candidates,count-1),words=[word,...choices.map(t=>t[0])];
   const base={word,zhWord:zh,why:word+' ＝ '+zh,voice:word,full:word,topic:word+' '+zh+'（'+(pic?'名詞':wordClass(word))+'）'};
   let type=hard?j===0?'p':'s':!j?'p':j===1?'ppwwl'[idx%5]:j<4&&pic?'ptwels'[idx%6]:'tese'[idx%4];
   if(type==='p'){
    const one=hard?['Find the ','Show me the ','Point to the ','Where is the '][idx%4]+word+(idx%4===3?'?':'.'):word;
    add({...base,prompt:one,voice:one,choices:words,choicePics:Object.fromEntries([[word,pic],...choices.map(t=>[t[0],t[2]])]),a:word,label:hard?'聽句子，找圖片':'聽英文，選出圖片'},1)
   }else if(type==='w')add({...base,prompt:'',photo:pic,choices:words,a:word,label:'看圖，找單字',silent:true},2);
   else if(type==='s'||type==='l'){
    const part=j===1||type==='l'?0:hard&&j===2?Math.max(1,word.search(/[aeiou]/)):1+rand(word.length-2);
    const p=word[part]===' '?part-1:part,len=hard&&j===3&&word.length>=5?2:1,ans=word.slice(p,p+len);
    const masked=word.slice(0,p)+'＿'.repeat(len)+word.slice(p+len);
    const other=[...'abcdefghijklmnopqrstuvwxyz'].filter(x=>x!==ans[0].toLowerCase()).map(x=>x+ans.slice(1));
    add({...base,prompt:hard&&j===1?'':masked+(hard?'':' · '+zh),photo:hard?pic:null,choices:[ans,...pick(other,count-1)],a:ans,label:part?'補上缺少的字母':'找出英文字首'},3)
   }else if(type==='e')add({...base,prompt:zh,a:word,choices:words,label:'選出英文單字',silent:true},4);
   else add({...base,prompt:word,a:zh,choices:[zh,...choices.map(t=>t[1])],label:'選出中文意思'},5)
  }
 }
 const sentence=(prompt,a,wrong,why,k)=>quiz(prompt,a,wrong,why,prompt.includes('___')?'選出填空答案':'讀句子，找線索',{voice:prompt,full:prompt.includes('___')?prompt.replace('___',a):prompt+' '+a,zh:false},k);
 if(!hard&&j>=3){
  drills[j].forEach((_,i)=>add(build('d'+i,j),6));
  const verbs='read reads reading read|write writes writing wrote|swim swims swimming swam|run runs running ran|dance dances dancing danced|sing sings singing sang|play plays playing played|walk walks walking walked|draw draws drawing drew|eat eats eating ate|jump jumps jumping jumped|sleep sleeps sleeping slept|ride rides riding rode|paint paints painting painted|drink drinks drinking drank|sit sits sitting sat|help helps helping helped|talk talks talking talked|cook cooks cooking cooked|listen listens listening listened'.split('|');
  const tails=['a book','a letter','in the pool','in the park','at school','a song','tennis','to school','a cat','lunch','in the yard','in bed','a bike','a picture','milk','on a chair','a friend','to Mom','dinner','to music'];
  verbs.forEach((v,i)=>{
   const forms=v.split(' ');if(new Set(forms).size<4)return;
   const actor=['Mia','Leo','Wato','My sister'][i%4],tail=' '+tails[i]+'.';
   if(j===4||j===5)sentence(actor+' ___ '+tails[i]+' every day.',forms[1],forms,'現在式的主詞是單數第三人稱，動詞用 '+forms[1]+'。',7);
   if(j>=4&&j<=6)sentence(actor+' is ___ '+tails[i]+' now.',forms[2],forms,'正在做的動作，用 is 加動詞的 ing 形式。',8);
   if(j>=6)sentence('Yesterday, '+actor+' ___'+tail,forms[3],forms,'昨天已經發生，過去式用 '+forms[3]+'。',9);
   if(j===7)sentence(actor+' will ___ '+tails[i]+' tomorrow.',forms[0],forms,'will 後面接原形動詞。',10)
  })
 }
 if(!hard||j<4)return;
 reading[j-4].forEach((_,i)=>add(expert('X0'+i,j),0));
 const who=['Amy','Ben','Lily','Roy','Nina','Max','Tina','Leo','Mia','Ken','Sue','Tom'];
 const fruit=['pears','apples','oranges','plums','lemons','peaches','mangoes','grapes','bananas','cherries','berries','melons'];
 const places=['the zoo','the park','the farm','the shop','the beach','the lake','the library','the museum','the station','the garden','the pool','the market'];
 const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const things=['pen','hat','ball','bag','cup','book','toy','key','kite','coin','watch','doll'];
 const colors=['red','green','blue','yellow','white','pink','purple','black'];
 for(let i=0;i<12;i++){
  const x=who[i],y=who[(i+3)%12],z=who[(i+7)%12],member=[x,y,z,who[(i+1)%12]];
  const a=2+i%5,b=1+i%3,c=colors[i%8],d=colors[(i+2)%8],place=places[i],next=places[(i+2)%12],day=weekdays[i%7],after=weekdays[(i+1)%7];
  const object=things[i],food=fruit[i],other=fruit[(i+2)%12];
  const number=(p,v,why,k)=>sentence(p,String(v),[v+1,v+2,v-1,v+3].map(String),why,k);
  if(j===4){
   sentence(x+' has a '+c+' '+object+'. '+y+' has a '+d+' one. What color is '+y+'’s?',d,colors,'one 代替前面的物品，'+y+' 的是 '+d+'。',1);
   sentence(x+' likes '+food+'. '+y+' likes '+other+'. Who likes '+food+'?',x,member,'第一句說喜歡 '+food+' 的是 '+x+'。',2);
   sentence(x+' goes to '+place+' on '+day+'. Where is '+x+' on '+day+'?',place,places,'goes to 後面是去的地方。',3);
   number(x+' has '+a+' '+food+'. '+y+' gives '+x+' '+b+' more. How many now?',a+b,'收到更多，要把兩個數相加。',4);
   const locations=['under the chair','on the desk','in the bag','on the chair','under the table','in the box'];
   const pos=locations[i%locations.length],wrongPlace=locations[(i+1)%locations.length];
   sentence('The '+object+' is not '+wrongPlace+'. It is '+pos+'. Where is it?',pos,locations,'not 表示否定。第二句指出位置是 '+pos+'。',5);
   sentence(x+' is reading. '+y+' is drawing. Who is using a book?',x,member,'reading 是在閱讀。',6)
  }else if(j===5){
   sentence(x+' visits '+place+' before '+next+'. Where does '+x+' go first?',place,places,'before 表示在另一件事之前。',1);
   sentence('Today is '+day+'. '+x+' will swim tomorrow. Which day?',after,weekdays,'tomorrow 是明天，'+day+' 的下一天是 '+after+'。',2);
   sentence(x+' puts a '+object+' in a box. The box is on a desk. What is inside the box?',object,things,'第一句告訴你盒子裡裝了什麼。',3);
   number(x+' has '+(a+b)+' '+food+' and shares '+b+' with '+y+'. How many are left?',a,'left 表示剩下，用原有的數量減掉分享的數量。',4);
   sentence(x+' sits between '+y+' and '+z+'. Who is in the middle?',x,member,'between 表示在兩者中間。',5);
   sentence(x+' wants '+food+', but buys '+other+'. What does '+x+' buy?',other,fruit,'but 表示轉折，買的是後面提到的水果。',6)
  }else if(j===6){
   sentence(x+' is taller than '+y+' but shorter than '+z+'. Who is tallest?',z,member,'從高到矮是 '+[z,x,y].join('、')+'。',1);
   sentence('Yesterday was '+day+'. '+x+' left two days ago. What day was it?',weekdays[(i+6)%7],weekdays,'前天是昨天的前一天。',2);
   sentence(x+' went to '+place+' after '+next+'. Where did '+x+' go first?',next,places,'after 的後面是先去的地方。',3);
   number(x+' bought '+a+' bags of '+food+', '+(b+1)+' in each. '+x+' ate one. How many remain?',a*(b+1)-1,'each 表示每袋，先算總數，再減 1。',4);
   sentence(x+' lent a '+object+' to '+y+'. '+y+' gave it back. Who has it now?',x,member,'gave it back 表示歸還給原本借出的人。',5);
   sentence(x+' planned to buy '+food+' but only '+other+' were left. What was sold out?',food,fruit,'only 表示只剩後者，原先想買的已售完。',6)
  }else{
   sentence('If it rains, '+x+' will skip '+place+' and visit '+next+'. It rains. Where will '+x+' go?',next,places,'if 的條件成立，skip 是略過。',1);
   sentence('The trip was set for '+day+'. It was put off for two days. When is it now?',weekdays[(i+2)%7],weekdays,'put off 是延期，從 '+day+' 往後數兩天。',2);
   sentence(x+' arrived after '+y+' but before '+z+'. Who arrived second?',x,member,'依序是 '+[y,x,z].join('、')+'。',3);
   number(x+' packed '+a+' boxes of '+food+', six per box. Half were sold. How many are left?',a*3,'盒數乘以 6，再除以 2。',4);
   sentence('Although '+x+' owned a '+c+' '+object+', '+x+' borrowed a '+d+' one. Which color was borrowed?',d,colors,'although 表示雖然，borrowed 指借來的那個。',5);
   sentence(x+' gave a '+object+' to '+y+', who passed it to '+z+'. Who received it last?',z,member,'who 指 '+y+'，最後交給了 '+z+'。',6)
  }
 }
}

function reasoning({j,hard,quiz,num,pick,rand}){
 const people=['小米','小樹','小花','小白','小明','阿福'];
 const colors=['紅色','黃色','綠色','藍色','白色','紫色'];
 const days=[...'一二三四五六日'].map(d=>'星期'+d);
 for(let k=0;k<24;k++){
  const [x,y,z]=pick(people,3),[a,b,c,d]=pick(colors,4),day=rand(7),step=2+rand(5);
  const skip=hard?step+7*(1+rand(3)):step;
  quiz('今天是'+days[day]+'，'+skip+' 天'+(hard?'前':'後')+'是星期幾？',days[(day+(hard?-step:step)+7)%7],days,'每 7 天一輪，往'+(hard?'前':'後')+'數 '+step+' 天。','日曆推理',{},10);
  if(hard){
   quiz([x,y,z].join('、')+'各拿一張不同色的卡，只有'+a+'、'+b+'、'+c+'。'+y+'拿'+b+'，'+x+'沒拿'+c+'。'+z+'拿什麼色？',c,[a,b,'無法確定'],y+'拿'+b+'，所以'+x+'只能拿'+a+'，最後剩'+c+'。','排除不可能的選項',{},11);
   const n=2+rand(7),m=2+rand(7);
   num('一個空盒和 '+n+' 顆球共重 '+(n*m+10)+' 公克。空盒重 10 公克。每顆球一樣重，一顆幾公克？',m,'先減空盒，再除以 '+n+'。','天平推理',null,12);
   if(j>=5){
    const t=rand(10)+3;
    num('一排 '+t+' 個相連的正方形，相鄰共用一條邊。用幾根等長小棒？',t*3+1,'第一個用 4 根，每多一個只加 3 根。','圖形推理',null,13);
    const w=2+rand(5),r=2+rand(4);
    num('箱裡有 '+w+' 顆紅球和 '+r+' 顆白球。不看顏色，至少拿幾顆才能保證有紅球？',r+1,'最不巧先拿完 '+r+' 顆白球，再拿 1 顆一定是紅球。','想一想，怎樣才保證？',null,14)
   }
  }else{
   quiz(x+'比'+y+'早到，'+z+'比'+x+'早到。誰最後到？',y,[x,z,'同時到'],'最早到最晚依序為'+[z,x,y].join('、')+'。','比一比先後',{},11);
   quiz('依序重複 '+a+'、'+b+'、'+c+'。第 '+(k+5)+' 個是什麼色？',[a,b,c][(k+4)%3],[a,b,c,d],'每 3 個一組，第 '+(k+5)+' 個在組內排第 '+((k+4)%3+1)+'。','循環規律',{},12);
   const left=rand(7)+1,right=rand(6)+1;
   num(x+'左邊有 '+left+' 人，右邊有 '+right+' 人。整排還有'+x+'自己，共幾人？',left+right+1,'左右兩邊相加，記得再加自己。','排隊問題',null,13)
  }
 }
}
function wordClues({j,quiz}){
 const clues=[
 `I tell you the time. I have hands but no fingers.|clock|時鐘有指針
I keep you dry in the rain.|umbrella|雨傘可以擋雨
You wear me on your feet inside shoes.|socks|襪子穿在鞋裡
I am cold, sweet and melt in the sun.|ice cream|冰淇淋遇熱融化
I hop and carry my baby in a pouch.|kangaroo|袋鼠有育兒袋
I have eight arms and live in the sea.|octopus|章魚有八條腕
Use me to open a locked door.|key|鑰匙能開鎖
I have black and white stripes and look like a horse.|zebra|斑馬有黑白條紋
I turn from a caterpillar into a flying insect.|butterfly|蝴蝶是毛毛蟲變的
You use me with toothpaste.|toothbrush|牙刷要配牙膏
You can see your own face in me.|mirror|鏡子能照出臉
I have pages and a cover. Read me.|book|書有封面和書頁`,
 `A place to borrow books and read quietly.|library|圖書館
A room where you prepare meals.|kitchen|廚房
The meal you eat after getting up in the morning.|breakfast|早餐
The two days after Friday together.|weekend|週末
A person who teaches a class.|teacher|老師
A place to catch a train.|station|車站
A place where you can send a letter.|post office|郵局
A room where you go to sleep at home.|bedroom|臥室
People buy fruit and vegetables here.|market|市場
A place with swings and a slide for children.|playground|遊樂場
You wear this to tell time on your wrist.|watch|手錶
This person brings your letters.|mail carrier|郵差`,
 `A piece of land with water all around it.|island|四面環水的島
A large area covered with trees.|forest|森林
A small town in the countryside.|village|鄉村聚落
The season between summer and winter.|autumn|秋天
The day before today.|yesterday|昨天
The time when school closes for a long break.|vacation|假期
A long stream of water that flows to the sea.|river|河流
A sandy place beside the sea.|beach|海灘
The season when flowers open after winter.|spring|春天
The day that comes after today.|tomorrow|明天
A very high natural part of the land.|mountain|高山
The season that comes right after autumn.|winter|冬天`,
 `To keep something safe from harm.|protect|保護
To turn used materials into new products.|recycle|回收再利用
To make a choice after thinking.|decide|決定
To find something that nobody knew about before.|discover|發現
To ask someone to come to a party.|invite|邀請
To get ready for a future event.|prepare|準備
To make an idea easier for someone to understand.|explain|解釋
To keep something in your mind and not forget it.|remember|記得
To make something better than before.|improve|改善
To do an activity again and again to build skill.|practice|練習
To reach the place you were traveling to.|arrive|抵達
To save someone from danger.|rescue|救援`
 ][j-4].split('\n').map(line=>line.split('|'));
 for(const [prompt,a,why] of clues)quiz(prompt,a,clues.map(v=>v[1]),a+' · '+why+'。','讀線索，猜單字',{zh:false,voice:prompt,full:prompt+' '+a},15)
}

// Applied after generating IDs, so improving distractors cannot reorder saved notebook entries.
function alignChoices(t,j){
 if(t.draw)return;
 const p=t.prompt||'',count=j<2?3:4;
 const fill=values=>[...new Set([t.a,...values,...t.choices])].slice(0,count);
 const revise=(prompt,why)=>{t.topic=t.prompt=prompt;t.why=why};
 const pair=p.match(/^(\d+) 和 (\d+)，哪個數比較(大|小)？$/);
 if(pair){
  const x=+pair[1],y=+pair[2],high=pair[3]==='大';
  if(j<2)t.choices=[String(x),String(y),'一樣大'];
  else{
   const values=[x,y];
   // Keep both original numbers. Extend the comparison to the four numbers actually shown.
   for(let d=1;values.length<count;d++){
    const v=high?Math.max(x,y)-d:Math.min(x,y)+d;
    if(v<0||v>20)break;
    if(!values.includes(v))values.push(v)
   }
   for(let d=0;values.length<count;d++)if(!values.includes(d))values.push(d);
   if((x+y)%2)values.reverse();else values.push(values.shift());
   const sorted=values.slice().sort((a,b)=>a-b);
   t.a=String(high?sorted.at(-1):sorted[0]);t.choices=values.map(String);
   revise(values.join('、')+'，哪個數最'+pair[3]+'？','由小到大是 '+sorted.join('、')+'。')
  }
  return
 }
 const rem=p.match(/^(\d+) ÷ (\d+)，餘數是多少？$/),bags=p.match(/^(\d+) 盒筆，每盒 (\d+) 支。另有 (\d+) 支，平分給/);
 if(rem||bags){
  const total=rem?+rem[1]:bags[1]*bags[2]+Number(bags[3]),d=+(rem?rem[2]:bags[1]);
  const q=Math.floor(total/d),r=total%d;
  if(d<count){
   const label=(x,y)=>rem?'商 '+x+' 餘 '+y:x+' 支剩 '+y;
   const v=(r+1)%d;
   t.a=label(q,r);t.choices=[t.a,label(q,v),label(q-1,r),label(q+1,v)];
   revise(rem?total+' ÷ '+d+'，商和餘數是？':p.replace('平分給','盡量平分給').replace('後剩幾支？','，每人幾支、剩幾支？'),total+' ＝ '+d+' × '+q+' ＋ '+r+'。')
  }else t.choices=Array.from({length:count},(_,k)=>String((r+k)%d));
  return
 }
 // Picture patterns should include the visible pieces, not a set of unrelated icons.
 if(t.sequence&&t.a in pictures)t.choices=fill(t.sequence.filter(c=>c in pictures));
 if(t.sequence&&/^\d+$/.test(t.a)&&!t.prompt.includes('組')&&!/重複|排到|第 |＋/.test(t.prompt)){
  const n=t.sequence.length,a=+t.a,low=Number(!/其他|只數|只看|條腿|How many/.test(p));
  const choices=[a];
  for(let d=1;choices.length<count;d++){
   for(const v of [a-d,a+d])if(v>=low&&v<=Math.max(n+1,count-1+low))choices.push(v)
  }
  t.choices=choices.slice(0,count).map(String)
 }
 if(t.tier===6&&t.kind===48)t.choices=(j<2?['2','3','4']:['1','2','3','4']);
 if(t.tier===6&&t.kind===49)t.choices=(j<2?['1','2','3']:['1','2','3','4']);
 // Avoid zero for positive measurements and use common multiplication mistakes.
 if(+t.a>0&&t.choices.includes('0')&&/體積|體重|長高|公克|公尺|公分|幾條腿|高度|的密度/.test(p)&&!p.includes('剩')){
  t.choices=t.choices.map(v=>v==='0'?String(1+Math.max(...t.choices.map(Number))):v)
 }
 const product=p.match(/^(\d+) × (\d+) ＝/);
 if(product){
  const x=+product[1],y=+product[2];
  t.choices=fill([x*(y-1),(x+1)*y,x+y,x*(y+1)].filter(n=>n>0).map(String))
 }
 if(!t.zh&&!t.word&&!t.choicePics){
  const words=p.toLowerCase().replace(/[’']s\b/g,'');

  if(/Who |Which color|What color|What does|What was sold|Where .*first|Where will|Where is/.test(p)){
   const pool=['Amy','Ben','Lily','Roy','Nina','Max','Tina','Leo','Mia','Ken','Sue','Tom',
    'the zoo','the park','the farm','the shop','the beach','the lake','the library','the museum','the station','the garden','the pool','the market',
    'red','green','blue','yellow','white','pink','purple','black',
    'pears','apples','oranges','plums','lemons','peaches','mangoes','grapes','bananas','cherries','berries','melons',
    'under the chair','on the desk','in the bag','on the chair','under the table','in the box'];
   if(pool.includes(t.a)){
    const group=v=>{const i=pool.indexOf(v);return i<12?0:i<24?1:i<32?2:i<44?3:4};
    const has=v=>(' '+words.replace(/[^a-z ]/g,' ')+' ').includes(' '+v.toLowerCase()+' ');
    t.choices=fill(pool.filter(v=>group(v)===group(t.a)&&has(v)))
   }
  }
 }
}


