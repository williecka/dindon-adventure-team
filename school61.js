'use strict';
// A catalogue is deterministic. IDs reserve 1,000 numbers per region so additions
// in one region cannot shift another region's notebook entries.
const courseCache=new Map();
function library(s,j,hard){
 const key=[s,j,+hard].join('/');
 if(!courseCache.has(key))courseCache.set(key,Array.from({length:7},(_,w)=>s===5?writing78.rows(j,!!hard,w,false):unitRows(s,j,!!hard,w,false)).flat());
 return courseCache.get(key)
}
function bridgeRows(s,j,w){
 const key=[s,j,'application',w].join('/');
 if(!courseCache.has(key))courseCache.set(key,s===5?writing78.rows(j,true,w,true):unitRows(s,j,true,w,true));
 return courseCache.get(key)
}
function originalRows(s,j,h,w,cross){
 let seed=43103+s*491+j*113+w*831+Number(h)*401+Number(cross)*83;
 const R=n=>(seed=seed*48271%2147483647)%n;
 const shuffle=xs=>{let a=xs.slice();for(let i=a.length-1;i>0;i--){const k=R(i+1);[a[k],a[i]]=[a[i],a[k]]}return a};
 const rows=[],seen=new Set(),count=j<2?3:4,skill=objective62(s,j,h,w);
 function put(t){
  const key=t.draw?t.mode+t.model.map(Number).join(''):[t.prompt,t.photo,t.sequence?.join(''),t.label].join('|');
  const sig=key+(t.variant||'');
  if(seen.has(sig))return;
  seen.add(sig);
  const id=(h?'X'+s:'dMLAN'[s])+(10000+w*1000+(cross?500:0)+rows.length);
  const row={label:skill,kind:0,...t,id,tier:w,expert:h,bridge:cross};
  if(cross)row.label=bridges[s];
  // Rank only within the taught skill. Account for visual similarity, arithmetic
  // steps and the number of clues even when the question format is identical.
  const choices=row.choices.join(''),p=row.prompt||'';
  const close=row.choices.filter(x=>x!==row.a&&(x[0]===row.a[0]||x.at(-1)===row.a.at(-1))).length;
  const numeric=(p.match(/\d+/g)||[]).map(Number);
  const detail=row.draw?0:s===0?close+choices.length*.04+row.a.length*.09:
   s===1?numeric.reduce((sum,n)=>sum+Math.log2(1+n),0)*.08:
   s===2?challengeWeight(row,s,j)*.25+close:close*.2;
  row.rank=(row.rank??challengeWeight(row,s,j))+detail;
  if(!row.draw&&(row.choices.length!==count||new Set(row.choices).size!==count||!row.choices.includes(row.a)||row.choices.some(x=>!x)))throw Error('Invalid '+[j,id,key]);
  rows.push(row)
 }
 function ask(prompt,a,pool,why,opt={}){
  a=String(a);
  const choices=[a,...[...new Set(pool.map(String))].filter(x=>x!==a).slice(0,count-1)];
  const sequence=opt.sequence;
  put({prompt,a,choices,why,topic:prompt+(sequence?' '+describe(sequence.join(' ')):''),zh:s!==0,voice:prompt,full:prompt.includes('___')?prompt.replace('___',a):prompt+' '+a,...opt})
 }
 function num(prompt,v,why,opt={},unit=1){
  const val=n=>+n.toFixed(3),ans=val(v);
  const nearby=[-1,1,2,-2,3,-3,4].map(d=>val(v+unit*d)).filter(n=>n>=0);
  ask(prompt,ans,shuffle(nearby.slice(0,count)),why||'算式的結果是 '+ans+'。',opt);
 }
 const ctx={s,j,h,w,cross,rows,ask,num,put,shuffle,R,count,skill};
 if(cross&&s!==3)applications(ctx);
 else if(s===1&&!j||s===2&&j<3)foundation(ctx);
 else [languages,numbers,puzzles,mosaics,discovery][s](ctx);
 return rows
}
function foundation({s,j,h,w,put,shuffle,R,ask,num}){
 for(const t of legacyBank(s,j,h)){
  if(s===1&&w<3){
   if(t.tier===0&&+t.a>=w+1&&+t.a<=w+3)put({...t,rank:+t.a})
  }else if(t.tier===w){
   if(s===1&&h&&w===6&&!t.prompt.includes('多幾'))continue;
   if(s===1&&!h&&w===4&&t.sequence.length-Number(t.a)<2)continue;
   if(s===2&&j>0&&(w===2&&(h||j===2)||w===4&&j===2||w===5&&h||w===1&&j===2&&h||w===6&&h))continue;
   put(t)
  }
 }
 const tiles=['🐱','🐘','🐸','🐙','🐦','🐢','🦋','🐰','🌷','🍓','⭐','🍎','🟦','🟠','❤️','🌙'];
 if(s===1&&h&&w===6)for(let i=0;i<90;i++){
  const [x,y,z]=shuffle(tiles),a=2+R(3),b=1+R(a-1),seq=shuffle([...Array(a).fill(x),...Array(b).fill(y),z]);
  num(describe(x)+'比'+describe(y)+'多幾張圖卡？',a-b,a+' 減 '+b+' 等於 '+(a-b)+'。',{sequence:seq})
 }
 if(s!==2||!j)return;
 for(let i=0;i<95;i++){
  const group=shuffle(tiles).slice(0,4),[x,y,z,u]=group;
  let seq;
  if(w===2&&(h||j===2)){
   seq=shuffle(j===1?[x,y,z,y,z,y,y]:[...group,y,z,u]);
   ask('相同的兩張配成一對，哪張落單？',x,j===1?[x,y,z]:shuffle(group),'只有'+describe(x)+'找不到另一張。',{sequence:seq})
  }else if(w===4&&j===2){
   const a=2+R(3),b=1+R(a-1),left=R(2),n=a-b,step=h?1:0;
   seq=[...group,z,y];if(left)seq.reverse();
   ask('從最'+(left?'右':'左')+'邊往'+(left?'左':'右')+'走 '+a+' 格，再退 '+b+' 格'+(h?'，再往原方向走 1 格':'')+'。在哪張？',seq[left?5-n-step:n+step],group,'離起點 '+(n+step)+' 格。',{sequence:seq})
  }else if(h&&(w===5||w===1&&j===2)){
   const cycle=j===1?[x,y,z,y]:group;
   seq=[...cycle,...(w===5?cycle.slice().reverse():cycle)];
   const k=R(8),ans=seq[k];seq[k]='？';
   ask((w===5?'左右對稱':'前後兩組相同')+'，問號放哪張？',ans,cycle,'看另一邊對應的第 '+(w===5?8-k:(k+4)%8+1)+' 張，是'+describe(ans)+'。',{sequence:seq})
  }else if(h&&w===6){
   const g=[x,y,z,x];seq=[...g,...g.slice().reverse()];const k=R(8),missing=seq[k];seq[k]='？';
   const give=R(2)+1,more=R(2),p='左右對稱。補好後'+(more?'加上':'拿走')+give+' 張'+describe(x)+'圖卡，';
   num(p+(j===1?'這種有幾張？':'比'+describe(y)+'多幾張？'),4+(more?give:-give)-(j===2?2:0),'補上'+describe(missing)+'後，'+describe(x)+'有 4 張。4 '+(more?'＋ ':'− ')+give+(j===2?' − 2':'')+' ＝ '+(4+(more?give:-give)-(j===2?2:0))+'。',{sequence:seq})
  }
 }
}
function courseLesson(id,j){
 if(+id.slice(id[0]==='X'?2:1)>=100000)return bank904.from(id,j);
 const hard=id[0]==='X',s=hard?+id[1]:'dMLANW'.indexOf(id[0]),n=+id.slice(hard?2:1)-30000,w=Math.floor(n/1000);
 if(n< -10000)return priorLesson(id,j);
 if(n<0)return oldCourse62(id,j,s,hard,n+10000);
 const t=n%1000>=500?bridgeRows(s,j,w)[n%500]:library(s,j,hard).find(t=>t.id===id);
 return {...t,choices:t.draw||t.writing?t.choices:mix(t.choices)}
}

