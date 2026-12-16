'use strict';
// Counting nouns are shared by prompts, worked answers, and cross-subject tasks.
const counters={
 '🐟':'條','🌷':'朵','🌻':'朵','⭐':'顆','🍎':'顆','🍏':'顆','🍓':'顆','🌙':'輪',
 '🟦':'個','🟠':'個','❤️':'顆','🐱':'隻','🐸':'隻','🐘':'隻','🐥':'隻','🐣':'隻','🐢':'隻','🐝':'隻','🦋':'隻','🦁':'隻','🐰':'隻','🐌':'隻','🐙':'隻','🐦':'隻','🐬':'隻','🐼':'隻','🦆':'隻','🐶':'隻'
};
function countQuestion(symbol,noun,m,hard){
 const unit=counters[symbol];
 if(!unit)throw Error('Missing counter '+symbol);
 return [(hard?'只看'+noun+'，有幾':'數一數，'+noun+'有幾')+unit+'？','圖中有 '+m+' '+unit+noun+'。']
}
// Extra rows are appended, keeping saved review IDs from earlier versions stable.
function earlyMath({rows,hard,rand,quiz,pick}){
 const tiles=Object.keys(counters).filter(x=>!['🐣','🌙','🌻','🟦','🟠'].includes(x));
 for(const row of rows)row.tier=0;
 for(let zone=3;zone<7;zone++){
  const end=rows.length+60;
  for(let z=0;z<600&&rows.length<end;z++){
   const [x,y,v]=pick(tiles,3),a=1+rand(hard?4:3),b=zone===3?1:1+rand(2);
   let seq=[...Array(a).fill(x),...Array(b).fill(y)];
   if(hard||zone>=5)seq.push(v);
   for(let k=seq.length-1;k>0;k--){const r=rand(k+1);[seq[k],seq[r]]=[seq[r],seq[k]]}
   const label='看圖比一比',tx=describe(x),ty=describe(y);
   const opt={sequence:seq,tier:zone,rank:seq.length};
   if(zone===3||zone===4&&!hard){
    const [p,w]=countQuestion(x,tx,a,true);
    quiz(p,String(a),['1','2','3','4','5'],w,'分類數一數',opt,30+zone)
   }else if(zone===4||zone===5&&!hard){
    const p=tx+'和'+ty+'，哪一種比較多？',ans=a===b?'一樣多':a>b?tx:ty;
    quiz(p,ans,[tx,ty,'一樣多'],tx+'有 '+a+' '+counters[x]+'，'+ty+'有 '+b+' '+counters[y]+'。',label,opt,35)
   }else{
    const total=seq.length-1,ask=hard&&zone===6&&z%2===0&&a>b;
    quiz(ask?tx+'比'+ty+'多幾張圖卡？':('拿走'+describe(v)+'圖卡，還剩幾張？'),String(ask?a-b:total),['0','1','2','3','4','5','6'],ask?a+' 減 '+b+' 等於 '+(a-b)+'。':'拿走 1 張，剩 '+(seq.length-1)+' 張。','圖卡小任務',opt,36)
   }
  }
 }
}
function earlyLogic({j,hard,rows,rand,quiz,pick}){
 const tiles=['🐱','🐘','🐸','🐙','🐦','🐢','🦋','🐰','🌷','🍓','⭐','🍎','🟦','🟠','❤️','🌙'];
 for(const t of rows){t.tier=0;t.rank=0}
 for(let tier=1;tier<=6;tier++){
  const end=rows.length+84;
  for(let z=0;z<600&&rows.length<end;z++){
   const [x,y,v,u]=pick(tiles,4),more=hard||j>0,deep=j===2;
   let seq,ans,p,why,label,gap=0;
   const n=3+Number(deep&&tier===5),set=[x,y,v,u].slice(0,n);
   if(tier===1){
    const cycle=[x,y,v];
    seq=[...cycle,...cycle];gap=1+rand(seq.length-2);ans=seq[gap];seq[gap]='？';
    label='找出空格';p='兩組相同，問號放哪張？';why='每組都是'+describe(cycle.join('、'))+'。'
   }else if(tier===2){
    seq=[...set,...set.slice(1)];
    for(let k=seq.length-1;k>0;k--){const r=rand(k+1);[seq[k],seq[r]]=[seq[r],seq[k]]}
    p='兩張相同的配成一對，哪張落單？';ans=x;label='找一找';why='只有'+describe(x)+'沒有一樣的圖卡可以配對。'
   }else if(tier===3||tier===5){
    const mirror=tier===5;
    const cycle=mirror?set:(more?[x,y,x,v]:z%2?[x,x,y]:[x,y,y]);
    seq=[...cycle,...(mirror?[...cycle].reverse():cycle)];
    gap=(more?rand(seq.length):cycle.length+rand(cycle.length));ans=seq[gap];seq[gap]='？';
    label=mirror?'照鏡子':'找出規律';p=mirror?'從兩端往中間看，一對一對相同。問號放哪張？':'前後兩組一樣，問號放哪張？';
    why=mirror?'從兩端數，第 '+(Math.min(gap,seq.length-gap-1)+1)+' 張都是'+describe(ans)+'。':'每組是'+describe(cycle.join('、'))+'。'
   }else if(tier===4){
    const before=z%2,steps=more?2+Math.floor(z/2)%2:2;
    seq=more?[x,y,v,x,y]:[x,y,v,x];
    const at=before?seq.length-1:0;
    ans=seq[before?at-steps:at+steps];p='從最'+(before?'右':'左')+'邊往'+(before?'左':'右')+'走 '+steps+' 格，停在哪張？';
    why='從'+describe(seq[at])+'出發，'+'走 '+steps+' 格，'+'停在'+describe(ans)+'。';label='認方向'
   }else{
    const cycle=z%2?[x,y,x,v]:[x,y,v,y],repeat=z%2?x:y;
    const reverse=hard||j>0;
    seq=[...cycle,...(reverse?[...cycle].reverse():cycle)];
    const positions=seq.flatMap((c,k)=>(c===repeat||z%3===1)?[k]:[]);
    gap=positions[rand(positions.length)];const missing=seq[gap];seq[gap]='？';
    const rule=reverse?'左右對稱。':'兩組相同。';
    label='先補圖，再推理';
    if(z%4===0){
     const target=cycle[(gap+1)%cycle.length];
     const per=cycle.filter(c=>c===target).length;
     quiz(rule+'補好後，拿走 1 張'+describe(target)+'圖卡，這種還剩幾張？',String(per*2-1),['1','2','3','4'], '原有 '+(per*2)+' 張'+describe(target)+'圖卡，拿走 1 張，剩 '+(per*2-1)+' 張。',label,{sequence:seq,tier,rank:7+gap},49);
     continue
    }
    if(z%3!==0){
     const per=cycle.filter(c=>c===missing).length;
     quiz(rule+'補好後，問號那種圖卡共有幾張？',String(per*2),['1','2','3','4','5'], '問號是'+describe(missing)+'，每邊 '+per+' 張，合起來 '+(per*2)+' 張。',label,{sequence:seq,tier,rank:gap+6},48);
     continue
    }
    p=rule+'補好後，哪種圖卡有 4 張？';ans=repeat;
    why='問號是'+describe(repeat)+'，兩邊各有 2 張，共 4 張。'
   }
   quiz(p,ans,tiles,why,label,{sequence:seq,tier,rank:tier===6?7+gap:(z%3)*3+gap},40+tier)
  }
 }
}
function rankedStagePool(rows,stage,anchor,s,j){
 // Keep the requested world as the anchor; adjust complexity inside it.
 const world=Math.floor(Math.max(0,Math.min(41,anchor))/6);
 const bucket=rows.map((t,i)=>({i,t})).filter(o=>o.t.tier===world);
 bucket.sort((a,b)=>(a.t.rank??challengeWeight(a.t,s,j))-(b.t.rank??challengeWeight(b.t,s,j)));
 const size=Math.min(bucket.length,Math.max(Math.min(14,bucket.length),Math.ceil(bucket.length*.60)));
 const progress=Math.max(0,Math.min(1,((anchor%6)+(stage-anchor)/3)/5));
 // Select a fixed quota per strategy, advancing within each sorted list.
 // A harder band cannot lose a high-ranked strategy at the boundary.
 const byKind=new Map();
 for(const row of bucket){
  if(!byKind.has(row.t.kind))byKind.set(row.t.kind,[]);
  byKind.get(row.t.kind).push(row)
 }
 const selected=[];
 for(const group of byKind.values()){
  const take=Math.ceil(size*group.length/bucket.length);
  const start=Math.round((group.length-take)*progress);
  selected.push(...group.slice(start,start+take))
 }
 return selected.map(o=>o.i)
}

