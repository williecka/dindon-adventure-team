'use strict';
// Edition 63. Keep both old ID spaces intact, including the 6.2 duplicate filter.
const archived62=new Map();
function lessonBank62(s,j,h,w,c){
 const k=[s,j,h,w,c].join('/');
 if(!archived62.has(k))archived62.set(k,rows62(s,j,h,w,c));
 return archived62.get(k)
}
function oldCourse62(id,j,s,h,n){
 const t=lessonBank62(s,j,h,Math.floor(n/1000),n%1000>=500)[n%500];
 return {...t,choices:t.draw?t.choices:mix(t.choices)}
}
function taskKey63(t){
 if(t.draw)return identity62(t);
 return JSON.stringify([t.prompt,t.photo,t.sequence,t.line,t.split,t.look,t.remove,t.listen,t.choices.slice().sort()])
}
function unitRows(s,j,h,w,cross){
 const avoid=h&&!cross?new Set(library(s,j,false).map(taskKey63)):null;
 const rows=[],seen=new Set(),width=j<2?3:4;
 let seed=4381+137*s+419*j+2969*w+Number(h)*717+Number(cross)*317;
 const R=n=>(seed=seed*48271%2147483647)%n;
 const mix=a=>{const xs=a.slice();for(let i=xs.length-1;i>0;i--){const k=R(i+1);[xs[k],xs[i]]=[xs[i],xs[k]]}return xs};
 const pic=id=>namesForPics[id-1];
 const several=(x,n)=>Array(n).fill(x);
 const answerPics=ids=>Object.fromEntries(ids.map(id=>[pic(id),id]));
 const choose=(ids,good)=>mix([...new Set(ids)].filter(x=>x!==good)).slice(0,width-1).concat(good);
 const focus=objective(s,j,h,w);
 function put(t){
  if(!t||avoid?.has(taskKey63(t)))return;
  const key=t.draw?identity62(t):[t.prompt,t.label,t.photo,t.sequence,t.line,t.parts,t.listen,t.look,t.variant,t.groups].join('|');
  if(seen.has(key))return;seen.add(key);
  const id=(h?'X'+s:'dMLAN'[s])+(30000+w*1000+(cross?500:0)+rows.length);
  if(rows.length>=500||!t.draw&&(t.choices.length!==width||new Set(t.choices).size!==width||!t.choices.includes(t.a)||!t.why))throw Error('Invalid exercise '+[j,id,key,t.choices]);
  rows.push({...t,id,tier:w,expert:h,bridge:cross})
 }
 function ask(p,a,options,why,kind,opts={}){
  a=String(a);
  const choices=[a,...[...new Set(options.map(String))].filter(v=>v!==a)].slice(0,width);
  const label=cross?bridges[s]:focus;
  const topic=p+(opts.line?' · '+opts.line.map(x=>x?pic(x):'？').join(' '):'')+(opts.look?' · '+pic(opts.look):'');
  const t={prompt:p,a,choices,why,zh:s!==0,topic,kind,label,voice:p,full:p.includes('___')?p.replace('___',a):p+' '+a,...opts};
  if(!Number.isFinite(t.rank))t.rank=challengeWeight(t,s,j)+R(8)/100;
  put(t)
 }
 function count(p,v,why,kind,opts={},wrong=[]){
  const lo=opts.min??0,hi=opts.max??(j===0?5:j===1?10:Infinity);
  const d=[...wrong,v-1,v+1,v+2,v-2,v-3,v+3].filter(n=>n>=lo&&n<=hi);
  ask(p,v,d,why,kind,{...opts,zh:true,quantity:j<2||opts.quantity,rank:opts.rank??(Math.log2(1+v)+p.length*.08)})
 }
 function show(p,id,ids,why,kind,opts={}){
  const pics=answerPics(choose(ids,id));
  ask(p,pic(id),Object.keys(pics),why,kind,{choicePics:pics,zh:true,...opts})
 }
 const tools={j,s,h,w,cross,R,mix,put,ask,count,show,width,choose,pic,several,focus};
 if(j<2&&s===3)littleArt63(tools);
 else if(s===0&&(j<=3||cross&&j<6))listen63(tools);
 else if(s===1&&j<2||s===4&&j<4&&cross)littleMath63(tools);
 else if(s===2&&j<3)order63(tools);
 else if(s===4&&j<4)observe63(tools);
 else if(s===0)classEnglish63(tools);
 else if(s===1&&j<=4)primaryMath63(tools);
 else if(s===2&&cross&&j<=4)tiles63(tools);
 else school63(tools);
 return rows
}
const pets63=[6,7,11,15,20,25,30,35,40,45,51,59,67,75,83,88,93,98,103,107,110,113,119,125,131,136,137,138,141,142,145];
const fruit63=[1,2,9,13,18,23,28,33,38,43,53,61,69];
const things63=[3,4,8,10,14,17,19,22,24,26,27,29,31,32,34,42,44,47,48,50,54,55,57,58,63,66,70,74,78,82,86,90,95,100,112,118];
const familiar63=[1,2,3,4,6,7,8,9,10,11,13,15,18,19,20,25,27,30,35,40,45,50,51,55,59,62,64,80,87,88,92,95];
function listen63({j,h,w,cross,R,mix,pic,show,count,several,choose,ask,width}){
 // English comes after the Mandarin cue. No spoken translation of the target before the tap.
 const en=k=>cards[k-1][0],limited=j===0;
 const sets=[familiar63,pets63,fruit63,things63];
 for(let i=0;i<160;i++){
  const theme=w<4?w:(i%3+1);
  const domain=sets[theme],pool=limited?domain.slice(0,theme===0?22:13):domain;
  const [x,y,z,u]=mix(pool),round=i%2;
  if(cross){
   const limit=j===0?5:j===1?8:10;
   const n=1+R(Math.min(limit-2,2+Math.floor(w/2)+Number(j>0))),m=1+R(Math.min(limit-n-(w>=3?1:0),1+Math.floor(w/2)));
   const line=mix([...several(x,n),...several(y,m),...(w>=3?[z]:[])]);
   const goal=w>=4&&round,plus=w===6;
   const listen=[goal?'聽兩個英文，合起來有幾張圖卡？':plus?'聽英文，再放一張這種圖卡，會有幾張？':'聽英文，找一找。這種圖卡有幾張？',en(x),...(goal?[en(y)]:[])];
   const v=goal?n+m:n+Number(plus);
   const why=pic(x)+'圖卡有 '+n+' 張'+(goal?'，'+pic(y)+'圖卡有 '+m+' 張':plus?'，再放一張':'')+'。';
   count((goal?'合起來幾張？':plus?'再放一張，有幾張？':'聽一聽，有幾張？')+' '+listen.slice(1).join(' · '),v,why,goal?'合計':plus?'多一張':round?'聽詞點數':'找圖點數',{listen,line,quantity:true,topic:listen.slice(1).join(' · ')+' 圖卡點數',rank:line.length+n*.12,reply:[en(x),pic(x),...(goal?[en(y),pic(y)]:[]),'答案是'+v+'張。'],max:10});
   continue
  }
  const cat=h||w>=3||round,choices=choose(cat?pool:[...familiar63,...domain],x);
  const rest=choices.filter(v=>v!==x);
  const two=w>=4||h||j>=2&&w>=1;
  const three=w>=6&&j>0||h&&j>0&&w>=5;
  let list=[x],cue='聽英文，點圖片。',kind='聽詞找圖',why=en(x)+' 是'+pic(x)+'。';
  if(j>=2&&w>=3&&round){
   const letter=w>=5&&j===3,other=domain.filter(v=>en(v)[0]!==en(x)[0]);
   if(letter&&other.length>=3){
    const ids=choose(other,x);
    show('哪一張的英文以 '+en(x)[0].toUpperCase()+' 開頭？',x,ids,en(x)+' 以 '+en(x)[0]+' 開頭。','聽字首',{listen:['聽字母，找這個字母開頭的圖。',en(x)[0].toUpperCase()],reply:[en(x),pic(x)],rank:en(x).length});
    continue
   }
   const stem=w===3?'I see a ':w===4?'I like the ':w===5?'Where is the ':'Please find the ';
   const text=stem.replace(' a ',' the ').replace('Where is',x===53||x===57?'Where are':'Where is')+en(x)+(w===5?'?':'.');
   show(text,x,choices,why,'聽句找圖',{listen:['聽句子，點圖片。',text],reply:[en(x),pic(x)],rank:en(x).length});continue
  }
  if(two&&(round||h&&w<2)){
   const idx=h&&w<2?(w+i)%2:three?(w+h+i%3)%3:(w+Number(h))%2;
   list=rest.slice(0,three?2:1);list.splice(idx,0,x);
   cue=['聽一聽，找第一個。','聽一聽，找第二個。','聽一聽，找最後一個。'][idx];
   kind='聽順序';why='第 '+(idx+1)+' 個是 '+en(x)+'，就是'+pic(x)+'。'
  }else if(w>=5||h&&w>=3){
   list=three?[rest[0],x,rest[1],x]:[x,rest[0],x];if(R(2))list.push(list.shift());if(R(2))list.reverse();
   cue='哪個英文聽到兩次？';kind='聽重複';why=en(x)+' 聽到兩次，是'+pic(x)+'。'
  }else if(round){
   list=[en(x),en(x)];cue='一起跟著說，再點圖片。';kind='跟讀配圖'
  }
  const words=list.map(v=>typeof v==='number'?en(v):v);
  show(words.join(' · '),x,choices,why,kind,{listen:[cue,...words],label:cue,reply:[en(x),pic(x)],rank:words.length*2+en(x).length*.27+Number(cat),topic:cue+' '+words.join(' · '),variant:choices.join('/')})
 }
}

function littleMath63({j,s,h,w,cross,R,mix,count,show,pic,several}){
 const animals=[6,7,11,15,25,35,40,45,51,59,67,88,93,98,107,110,113,125,131,135];
 const birds=[11,30,131,134,135],legs=[6,7,15,25,35,40,45,51,59,67,88,93,98,107,110,113,125];
 for(let i=0;i<160;i++){
  const limit=j===0?5:j===1?10:10;
  const [x,y,z]=mix(s===4?legs:cross?animals:[...fruit63,...animals,3,8,19,22,64,92]);
  const two=i%2===0,extra=Number(h),cap=Math.min(limit,(j?4:3)+Math.floor(w/2)+extra);
  const n=1+R(cap-1),m=1+R(Math.min(cap-n,1+Math.floor(w/2)+extra));
  const a=several(x,n),b=several(y,m);
  const nums=(prompt,line,v,why,kind,opts={})=>count(prompt,v,why,kind,{line,listen:[prompt],rank:line.length+.35*v+Number(!!opts.look),reply:['答案是'+v+'張。'],max:limit,...opts});
  if(cross&&s===4){
   const f=mix(birds),l=mix(legs);
   const cards=mix([...a.map((_,k)=>f[w>=2?k%2:0]),...b.map((_,k)=>l[w>=3?k%2:0])]);
   const group=two?'有羽毛':'有四條腿',val=two?n:m;
   if(w===0||w===2||w===4&&j===0){
    nums(group+'的動物有幾隻？',cards,val,'先分一分，'+group+'的有 '+val+' 隻。',group,{reply:['有'+val+'隻。']})
   }else if(w===1||w===3){
    const p='每隻'+group+'的動物，分一張卡。要幾張？';
    nums(p,cards,val,'一隻配一張，'+val+' 隻要 '+val+' 張。','動物配對'+group)
   }else if(w===5){
    if(n===m)continue;
    const more=two?n>m:n<m,goal=more?f[0]:l[0];
    const prompt=two?'比較多的那一種，有幾隻？':'比較少的那一種，有幾隻？';
    const v=more?n:m;
    count(prompt,v,pic(f[0])+'有 '+n+' 隻，'+pic(l[0])+'有 '+m+' 隻。',two?'比多':'比少',{listen:[prompt],line:[...several(f[0],n),...several(l[0],m)],split:n,reply:[pic(goal),'有'+v+'隻。'],quantity:true,max:limit,rank:n+m},[n,m]);continue
   }else{
    const v=val+1;
    nums('又來一隻'+(two?'小鳥':'小狗')+'。'+group+'的有幾隻？',cards,v,'原來有 '+val+' 隻，再加一隻。','分類再加'+group,{reply:['有'+v+'隻。']})
   }
   continue
  }
  if(cross){
   const p=w<=1?'跟小圖一樣的有幾張？':w<=3?'這種圖卡各貼一顆星，要幾顆？':w===4?'這種圖卡拿走一張，還有幾張？':w===5?'不是這一種的，有幾張？':'再放一張這種圖卡，這種有幾張？';
   const line=mix([...a,...b,...(w>=3&&n+m<limit?[z]:[])]);
   const goal=two?x:y,r=two?n:m,v=w===4?r-1:w===5?line.length-r:w===6?r+1:r;
   if(!v)continue;
   nums(p,line,v,pic(goal)+'圖卡有 '+r+' 張。'+(w===4?'拿走一張。':w===5?'其餘有 '+v+' 張。':w===6?'再加一張。':'一張一張數。'),two?'找同類':'分類觀察',{look:goal,reply:[pic(goal),'答案是'+v+(w===2||w===3?'顆。':'張。')]});continue
  }
  if(w===0||w===1){
   const k=1+R(Math.min(limit,(j?5:3)+extra+w));
   const line=several(x,k);
   if(h||w===1){
    const distractor=1+R(Math.max(1,Math.min(limit-k,1+w)));if(k===limit)continue;
    line.push(...several(y,distractor));if(h&&w===1&&line.length<limit)line.push(z);
   }
   const p=h||w===1?'找到一樣的圖，有幾張？':two?'數一數，有幾張圖卡？':'每張圖卡配一顆星星，要幾顆？';
   nums(p,mix(line),k,pic(x)+'圖卡有 '+k+' 張。',two?'點數':'配對點數',{look:h||w===1?x:null,reply:[pic(x)+'圖卡',p.includes('顆')?'要'+k+'顆星星。':'有'+k+'張。']});continue
  }
  if(w===2&&h){
   const more=j>0&&n+m>=5,goal=more?n+m-1:n+m;
   nums(more?'兩邊合起來，送走一張，還有幾張？':'這些圖卡合起來，要配幾顆星星？',mix([...a,...b]),goal,n+' 張和 '+m+' 張共有 '+(n+m)+' 張。'+(more?'再送走一張。':''),'合併配對',{reply:['答案是'+goal+(more?'張。':'顆。')]});continue
  }
  if(w===2||w===4&&!h){
   const total=n+m,add=w===2;
   const p=add?'兩邊合起來，有幾張？':'打叉的拿走了，還剩幾張？';
   const line=add?[...a,...b]:several(x,total);
   nums(p,line,add?total:n,add?n+' 張和 '+m+' 張，合起來 '+total+' 張。':'從 '+total+' 張裡拿走 '+m+' 張。',two?'分成兩組':'合起來看',{split:n,remove:add?0:m});continue
  }
  if(w===3||w===5&&two){
   if(n===m)continue;
   const more=w===5?false:two;
   const side=more?n>m:n<m,v=side?n:m;
   const p=h&&w===3?'一張配一張，會多幾張？':more?'比較多的那邊，有幾張？':'比較少的那邊，有幾張？';
   if(h&&w===3){nums(p,[...a,...b],Math.abs(n-m),'一張一張配成對，還多 '+Math.abs(n-m)+' 張。','配對比差',{split:n,stack:true});continue}
   const line=[...a,...b];
   const t={line,split:n,listen:[p],quantity:true,rank:n+m+1/Math.abs(n-m),reply:['有'+v+'張。']};
   count(p,v,n+' 張和 '+m+' 張，'+v+' 張比較'+(more?'多':'少')+'。',more?'較多':'較少',{...t,min:1,max:limit},[n,m]);continue
  }
  if(w===4||w===5||w===6&&two){
   const target=w===4?cap:w===5?limit:(j?6+R(5):3+R(3)),k=1+R(target-1);
   nums('空格還要放幾張圖卡，才會放滿？',[...several(x,k),...several(0,target-k)],target-k,'共有 '+target+' 格，已經放了 '+k+' 張。',two?'補空格':'湊成一組',{vacant:true});continue
  }
  const diff=h||j,amount=diff?Math.abs(n-m):n+m;
  if(n===m&&diff)continue;
  nums(diff?'上下配一配，會多幾張？':'兩排合起來有幾張？',[...a,...b],amount,diff?'一張配一張，剩下 '+amount+' 張。':n+' 張和 '+m+' 張合起來是 '+amount+' 張。',diff?'一一配對比差':'合計',{split:n,stack:true})
 }
}
function order63({j,h,w,cross,mix,R,show,count,pic,width}){
 const pool=[1,2,3,6,7,8,10,15,19,22,25,30,35,40,45,51,55,64,80,87,92,95,103,136,137];
 for(let i=0;i<160;i++){
  const ids=mix(pool).slice(0,width),[x,y,z,u]=ids,later=i%2===1,deep=h&&j>0;
  let line,goal,p,why,kind,split;
  if(w===0&&!cross){
   line=mix(ids);if(h)line.splice(R(line.length),0,line[0]);
   const first=later?0:line.length-1;
   p=later?'旗子旁的第一張是什麼？':'從旗子開始，最後一張是什麼？';
   goal=line[first];kind=later?'找最前面':'找最後面';why='從小旗子出發，'+(later?'第一':'最後一')+'張是'+pic(goal)+'。'
  }else if(w===2&&!cross){
   line=mix([x,y,y,z,z,...(u?[u,u]:[]),...(deep&&!u?[z,z]:[])]);
   if(later&&j>0){
    p='要讓每張都有伴，還要加哪張？';kind='補成一對'
   }else{p='兩張一樣的放一起。哪張沒有伴？';kind='找落單'}
   goal=x;why='只有'+pic(goal)+'一張，沒有另一張可以配對。'
  }else if(w===4&&!cross){
   line=mix(ids);if(h)line.push(line[0]);
   const n=1+R(line.length-1);
   goal=line[n];p='從旗子那張出發，往前走'+n+'格。到了哪裡？';
   kind=n===1?'走一步':'走幾步';why='起點不算一步，走到第 '+(n+1)+' 張。'
  }else{
   const mirror=w===5||w===6&&j>0&&later;
   const unit=w===0?[x,y]:w===1?(h||j?[x,y,z]:[x,y]):w===2?[x,x,y]:w===3?(later?[x,y,y]:[x,x,y]):w===4?[x,y,x,z]:w===5?(deep?[x,y,z,y]:[x,y,z]):deep?[x,y,y,z]:[x,y,z,x];
   if(w===6&&!deep&&later)unit[1]=z;
   split=unit.length;
   line=[...unit,...(mirror?unit.slice().reverse():unit)];
   const pos=mirror||h||j?R(line.length):split+R(split);goal=line[pos];line[pos]=0;
   const rule=mirror?'兩邊像照鏡子。':'兩組排得一樣。';
   if(cross&&w>=2||w===6&&(j>0||h)&&later){
    const v=1+line.filter(v=>v===goal).length;
    const p=rule+'補好後，問號那種圖一共有幾張？';
    
    count(p,v,'問號放'+pic(goal)+'，補好後一共有 '+v+' 張。',mirror?'照鏡子再數':'補好再數',{line,split,listen:[p],reply:[pic(goal),'共有'+v+'張。'],quantity:true,max:10,rank:line.length+(line.length-pos)*.2});continue
   }
   p=rule+'問號放哪張？';kind=mirror?'照鏡子':'同位置配對';why='看另一邊對應的圖，要放'+pic(goal)+'。'
  }
  show(p,goal,ids,why,kind,{line,split,flag:!cross&&(w===0||w===4),listen:[p],reply:[pic(goal)],rank:line.length+new Set(line).size+R(8)*.07})
 }
}

const clues63=[
 [[6,'誰會喵喵叫','腳掌有肉球，會喵喵叫'],[7,'誰會汪汪叫','會搖尾巴，汪汪叫'],[11,'誰用扁嘴找食物','腳趾中間有蹼，嘴巴扁扁的'],[25,'誰會哞哞叫','吃草，會哞哞叫'],[59,'誰鼻子扁扁的，會呼嚕呼嚕叫','鼻頭扁圓，會呼嚕呼嚕叫'],[51,'誰有長長的鬃毛，跑得快','脖子後有長長的鬃毛，可以讓人騎']],
 [[45,'誰有長長的鼻子','用長鼻子捲起食物'],[110,'誰的脖子特別長','脖子長，吃得到樹梢的葉子'],[113,'誰身上有黑白條紋','長得像馬，身上黑白一條一條'],[15,'誰的耳朵長長，會跳','長耳朵，用後腳跳'],[35,'誰背著硬殼，有四隻腳','用背上的硬殼保護自己，有四隻腳'],[138,'誰背著螺旋形的殼','爬過的地方有黏液，背著捲捲的殼']],
 [[20,'誰靠魚鰭游泳','靠魚鰭在水裡游'],[40,'誰小時候是蝌蚪','從蝌蚪長大，會跳也會游泳'],[136,'誰是毛毛蟲變成的','曾經是毛毛蟲，現在有兩對翅膀'],[141,'誰有兩隻大鉗子','有一對大螯，常常橫著走'],[142,'誰有八條腕，上面有吸盤','住在海裡，腕上有很多吸盤'],[131,'哪一種鳥用翅膀游泳','是鳥，不會飛，會潛水找魚']],
 [[151,'用哪裡聽聲音','閉上眼睛，靠哪裡聽到鼓聲'],[152,'用哪裡聞花香','靠哪裡聞到麵包的香味'],[153,'用哪裡看顏色','要分清紅色和黃色，用哪裡看'],[154,'鞋子要穿在哪裡','踩在草地上，哪裡碰到草']],
 [[2,'什麼水果彎彎的，熟了常是黃色','一串有好幾根，剝開黃皮再吃'],[23,'什麼水果常是綠皮紅肉','大大的綠皮，切開常看到紅肉和黑籽'],[43,'什麼水果頭頂像戴了皇冠','頂端有葉子，果皮有一格格的花紋'],[53,'什麼水果一小顆一小顆，長成一串','藤上掛著一串串圓果子'],[18,'什麼水果外面有很多小點，頂端有綠葉','紅紅的果實，表面有一粒粒小點']],
 [[80,'白天，是誰照亮大地','曬衣服時，靠誰提供光和熱'],[87,'誰看起來有時圓有時彎','晚上有時像小船，有時像圓盤'],[97,'天空中什麼像一團棉花','許多小水滴聚在天空，看起來像棉花'],[102,'雨後天空有一座彩色的橋，是什麼','陽光照著小水滴，天空出現彩色的弧線']],
 [[72,'樹上什麼通常綠綠薄薄的','樹用哪個部分接收陽光，製造養分'],[64,'蜜蜂去哪裡採花蜜','有花瓣和花粉，能吸引蜜蜂'],[156,'河邊哪一樣硬硬的，沒有葉子','在河邊能撿到，不是植物，硬硬的'],[56,'哪一樣有樹幹和樹枝','有根、有樹幹，枝上長葉子']],
 [[139,'誰有八隻腳','有八隻腳，可以吐絲'],[138,'誰有一個捲捲的殼','背著螺旋形的殼，慢慢爬'],[136,'誰有兩對寬大的彩色翅膀','幼蟲是毛毛蟲，長大在花間飛'],[140,'誰有六隻腳，常常排隊搬食物','常用觸角和同伴碰一碰，成群搬食物'],[40,'誰靠後腿跳進池塘','小時候是蝌蚪，長大用後腿跳']],
 [[35,'誰有四隻腳和硬殼','用堅硬的背甲保護身體'],[145,'誰會浮上海面換氣，還會餵寶寶喝奶','在海裡生活，用肺呼吸，會餵寶寶喝奶'],[142,'誰有八條腕，腕上有吸盤','腕上有吸盤，可以噴墨'],[141,'誰有一對大鉗子','用大螯夾食物，常橫著走'],[144,'誰的牙齒會一排排替換','有魚鰭，骨架主要是軟骨']],
 [[125,'誰有蓬鬆的大尾巴，會在枝頭跳','有些會把堅果藏起來，尾巴蓬鬆'],[134,'哪種鳥常在夜裡捉老鼠','有鉤狀嘴和朝前的大眼睛，飛行安靜'],[113,'誰身上有黑白條紋','像馬，黑白條紋能讓人認出牠'],[103,'誰會用手抓樹枝攀爬','用手攀樹，常成群在樹間活動'],[116,'誰頭上長了分枝的角','圖中有像樹枝的角，腳上有蹄']]
];
function observe63({j,h,w,R,mix,pic,show,width}){
 const route=[[0,1,2,3,4,5,6],[4,5,6,0,1,2,7],[0,8,9,3,6,2,7],[5,7,6,4,9,8,2]][j];
 for(let i=0;i<140;i++){
  const group=clues63[route[w]],pool=mix(group);
  const [x,short,long]=pool[0],y=pool[1][0];
  const ids=pool.slice(0,width).map(t=>t[0]);
  const clue=h||i%2?long:short;
  const fact=(/誰|什麼|哪|哪裡/.test(clue)?clue:clue+'，是哪一張')+'？';
  let prompt=fact,kind=i%2?'生活線索':'辨別特徵',listen=[fact],reply=[pic(x),short+'？',pic(x)];
  if(h&&w>=4&&j>0&&i%2===0||!h&&w>=5&&j>1&&i%3===0){
   const first=R(2)===0,other=pool[1][1]+'？';
   const cue=first?'聽兩個問題，回答第一個。':'聽兩個問題，回答第二個。';
   listen=[cue,...(first?[fact,other]:[other,fact])];
   prompt=listen.join('');kind='聽順序辨特徵'
  }else if(h&&i%2===0){
   listen=['這一張先不選。',pic(y),fact];prompt='跳過'+pic(y)+'。'+fact;kind='排除再辨認'
  }
  const why=short.startsWith('誰')?short.replace('誰',pic(x))+'。':short+'？是'+pic(x)+'。';
  show(prompt,x,ids,why,kind,{listen,reply:[pic(x)],variant:ids.join('/'),rank:listen.length+clue.length*.08+R(5)*.07})
 }
}
const artHints63={
 '上半照搬到下半':'把上面的圖再畫一次，放到下面。',
 '照著畫':'看左邊的圖，在右邊點出一樣的圖案。',
 '只畫上面兩排':'只畫上面兩排，下面空著。','只畫下面兩排':'只畫下面兩排，上面空著。',
 '只畫最上排':'只畫最上面那一排。','只畫最左列':'只畫最左邊那一列。','只畫右邊兩列':'只畫右邊兩列。',
 '只畫左邊兩列':'只畫左邊兩列。','只畫外圈':'只畫外面一圈，中間不要畫。','只畫十字區':'只畫中間的十字。',
 '補成左右對稱':'看中間的線，另一邊也要像照鏡子一樣。','補成上下對稱':'照鏡子，把上面的圖翻到下面。','左半照搬到右半':'把左邊的圖再畫一次，放到右邊。'
};
function littleArt63({j,h,w,cross,put}){
 for(const t of lessonBank62(3,j,h,w,cross)){
  const mode=t.mode.split('・').at(-1),n=t.size;
  const cue=j===0&&mode==='只畫最左列'?'只畫亮起來的這一排。':artHints63[mode];
  if(!cue)throw Error(mode);
  const task=t.mode.startsWith('補漏')?'找出少畫的格子，點一下補上。':t.mode.startsWith('擦多餘')?'找出多畫的格子，點一下擦掉。':t.seedGrid?'看看哪裡不一樣，點一下改好。':'';
  const region=t.model.map((_,i)=>{
   const x=i%n,y=Math.floor(i/n);
   return {'只畫上面兩排':y<2,'只畫下面兩排':y>=n-2,'只畫最上排':!y,'只畫最左列':!x,'只畫右邊兩列':x>=n-2,'只畫左邊兩列':x<2,'只畫外圈':!x||!y||x===n-1||y===n-1,'只畫十字區':x===1||y===1}[mode]??true
  });
  put({...t,region,listen:[cue,...(task?[task]:[]),'畫好按勾勾。'],tip:cue,why:cue,reply:['畫對了！']})
 }
}

function classEnglish63({j,h,w,cross,ask,count,show,R,pic,mix,choose}){
 const kids='Amy Ben Eva Tom May Roy Lily Tim Jack Ken Sue Zoe Max Ann Sam Leo'.split(' ');
 const colors='red blue green yellow black white pink brown'.split(' '),days='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
 const places=['the park','the zoo','the farm','the beach','the library','the pool'];
 const nouns=[1,2,3,4,5,6,7,8,9,10,11,13,15,17,18,19,22,24,27,29,32,35,40,42,44,45,47,48,50,51,55,56,62,64,68,72,80,87,88,93,98,107,113];
 const en=k=>cards[k-1][0],digits='zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
 for(let i=0;i<146;i++){
  const [a,b,c,d]=mix(kids),[x,y,z]=mix(nouns),[u,v]=mix(colors),[p,r]=mix(places),item=en(x);
  const alt=i%2,askEn=(text,answer,options,why,kind)=>ask(text,answer,mix(options),why,kind,{voice:text,full:answer,rank:text.length*.05+Number(h)+R(7)*.1});
  if(cross){
   const n=2+R(6),m=1+R(n-1),food=mix(['apples','oranges','eggs','bananas','pears','books'])[0];
   const sub=w%2===1,pack=w>=4,step=w>=5;
   const total=pack?n*m:n,delta=pack&&!step?0:sub?-m:m;
   const prompt=a+' has '+(pack?n+' bags with '+m+' '+food+' each':n+' '+food)+'. '+(delta? a+(sub?' gives '+m+' to '+b:' gets '+m+' more')+'. ':'')+'How many '+food+' now?';
   const result=total+delta;
   const why=(pack?n+' × '+m+' ＝ '+total+'。':'')+(delta?(sub?'送出':'又得到')+m+'，'+total+(sub?' − ':' ＋ ')+m+' ＝ '+result+'。':'');
   count(prompt,result,why,pack?'分組':'讀數量',{zh:false,voice:prompt,full:String(result),rank:total+Math.abs(delta)});continue
  }
  if(w===0||j===4&&w===1){
   const group=w===1?pets63.slice(0,16):nouns;
   const target=mix(group)[0],word=en(target),letter=word[0];
   if(w===0&&j===4&&(!h||alt)){
    const ids=choose(group.filter(v=>en(v)[0]!==letter),target);
    if(alt)show('找出 '+letter.toUpperCase()+' 開頭的圖。',target,ids,word+' 的第一個字母是 '+letter+'。','字首配圖',{listen:['聽字母，找這個字母開頭的圖。',letter.toUpperCase()],reply:[word,pic(target)]});
    else ask('第一個字母是哪個？',letter.toUpperCase(),mix(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')),word+' 以 '+letter+' 開頭。','看圖認字首',{photo:target,listen:[word],reply:[word,letter.toUpperCase()]})
   }else if(!h&&alt)show(word,target,group,word+' 是'+pic(target)+'。','讀字配圖',{zh:false,voice:word,full:word});
   else ask(h?'Which word fits?':'看圖選英文',word,mix(group).map(en),word+' 是'+pic(target)+'。','看圖選字',{photo:target,zh:true,voice:'看圖選英文',listen:[h?'Which word fits?':'看圖選英文'],reply:[word,pic(target)]});
   continue
  }
  if(j===4&&w===2||j===5&&w===1){
   const n=2+R(9),k=h?n+(alt?1:-1):n;
   if(!h&&alt){
    const value=j===4?n:n+':00';
    askEn(j===4?'Find '+digits[n]+'.':'The class starts at '+digits[n]+'. What time?',value,digits.slice(1).map((_,i)=>j===4?String(i+1):(i+1)+':00'),digits[n]+' 是 '+n+'。','聽數字');continue
   }
   const text=j===4?(h?'What comes '+(alt?'after ':'before ')+digits[n]+'?':'Number '+n+'.'):(h?'It is '+digits[n]+". "+(alt?'One hour later':'One hour earlier')+'?':"It is "+digits[n]+" o’clock. What time is it?");
   const ans=j===4?digits[k]:k+':00';
   askEn(text,ans,j===4?digits.slice(1):digits.slice(1).map((_,i)=>i+1+':00'),digits[n]+' 是 '+n+(h?(alt?'，往後一個是 ':'，往前一個是 ')+k:'')+'。',alt?'聽數字':'讀數字');continue
  }
  if(j===4&&w===3||j===5&&w===2||j===7&&w===1){
   const obj=mix(['bag','pen','hat','ball','cup','book','bike'])[0];
   const text=h?a+' has a '+u+' '+obj+'. '+b+' has a '+v+' '+obj+'.':'My '+obj+' is '+u+'.';
   if(h&&alt)askEn(text+' Who has the '+v+' '+obj+'?',b,[a,b,c,d],b+' 拿的是 '+v+' 這個顏色。','顏色找人');
   else askEn(text+' What color is '+(h?a+'’s':'my')+' '+obj+'?',u,colors,'找 '+(h?a:'my')+' 的物品，顏色是 '+u+'。','讀顏色');continue
  }
  if(j===4&&w===4||j===5&&w===3){
   const actions=['run','sing','swim','jump','dance','cook','read','draw'],[f,l]=mix(actions);
   const sentence=a+' can '+f+'. '+(h?b+' can '+l+'. ':'');
   if(h&&alt)askEn(sentence+'Who can '+l+'?',b,[a,b,c,d],'第二句說 '+b+' 會 '+l+'。','能力找人');
   else askEn(sentence+'What can '+a+' do?',f,actions,a+' 會做的事是 '+f+'。','找動作');continue
  }
  if(j===4&&w>=5||j===5&&w===4||j===6&&w===1){
   const own=w===6||h||j===6;
   const verb=j===6?'had':'has',qv=j===6?' had ':' has ';
   const text=a+' '+verb+' the '+item+'. '+(own?b+' '+verb+' the '+en(y)+'. ':'');
   if(alt){const who=own?b:a;askEn(text+'Who'+qv+'the '+(own?en(y):item)+'?',who,[a,b,c,d],who+' 有'+pic(own?y:x)+'。','找主人')}
   else show(text+'What '+(j===6?'did':'does')+' '+a+' have?',x,[x,y,z,mix(nouns.filter(k=>![x,y,z].includes(k)))[0]],a+' 有'+pic(x)+'。','找物品',{zh:false,voice:text+'What '+(j===6?'did':'does')+' '+a+' have?',full:item});continue
  }
  if(j===5&&w===5||j===6&&w===5){
   const index=R(7),delta=h?(alt?2:-2):(alt?1:-1),day=days[(index+delta+7)%7];
   askEn((R(2)?'Our trip is on '+days[index]+'. What day '+(alt?'is '+Math.abs(delta)+' day'+(h?'s':'')+' after':'is '+Math.abs(delta)+' day'+(h?'s':'')+' before')+' the trip?':'Today is '+days[index]+'. What day '+(h?(alt?'is it in two days':'was it two days ago'):(alt?'is tomorrow':'was yesterday'))+'?'),day,days,'從 '+days[index]+(alt?' 往後':' 往前')+Math.abs(delta)+' 天，是 '+day+'。',alt?'接著哪一天':'之前哪一天');continue
  }
  if(j===6&&[3,4].includes(w)||j===7&&w===5){
   const old=R(2),cmp=old?'older':'taller',opp=old?'younger':'shorter',three=w!==3;
   const text=a+' is '+cmp+' than '+b+'. '+(three?b+' is '+cmp+' than '+c+'. ':'');
   const askLow=!!alt,target=askLow?(three?c:b):a,adj=askLow?opp:cmp;
   const question=three?'Who is the '+adj.slice(0,-2)+'est?':'Who is '+adj+'?';
   askEn(h?text.replace(a+' is '+cmp+' than '+b,b+' is '+opp+' than '+a)+question:text+question,target,[a,b,c,...(three?['All three']:['Both','Neither'])],(old?'從年長到年幼':'從高到矮')+'依序是 '+a+'、'+b+(three?'、'+c:'')+'。',alt?'找較小':'找較大');continue
  }
  if(j===7&&w===4){
   const rainy=!!alt;
   const plans='If it rains, '+a+' will go to '+p+'. If it is sunny, '+a+' will go to '+r+'. ';
   const sky=rainy?'It is raining. ':'It is sunny. ';
   askEn((h?sky+plans:plans+sky)+'Where will '+a+' go?',rainy?p:r,places,(rainy?'下雨':'天晴')+'時要去 '+(rainy?p:r)+'。','看天氣選行程');continue
  }
  if(j===7&&w===3){
   const [cause,reason,act]=mix([['it rained','Rain','took an umbrella'],['it was cold','Cold weather','wore a coat'],['it was hot','Hot weather','used a fan'],['it was dark','Darkness','turned on the light']])[0];
   askEn((h?a+' was at '+p+'. ':'')+a+' '+act+' because '+cause+'. Why? ',reason,['Rain','Cold weather','Hot weather','Darkness'],'because 後面說明原因，'+cause+'。','找原因');continue
  }
  if(w===6&&j>=6){
   const who=h?c:b;
   askEn(a+' gave the '+item+' to '+b+'. '+(h?b+' gave it to '+c+'. ':'')+'Who has it now?',who,[a,b,c,d],'最後收到'+pic(x)+'的是 '+who+'。','找最後的主人');continue
  }
  const future=j===7,motion=future?' will go to ':j===6?' went to ':' is at ';
  const text=a+motion+p+'. '+(h?b+motion+r+'. ':'');
  if(alt)askEn(text+'Who'+motion+(h?r:p)+'?',h?b:a,[a,b,c,d],(h?b:a)+' 的地點是 '+(h?r:p)+'。','地點找人');
  else askEn(text+'Where '+(future?'will '+a+' go':j===6?'did '+a+' go':'is '+a)+'?',p,places,a+' 的地點是 '+p+'。','人物找地點')
 }
}

function primaryMath63({j,h,w,cross,R,mix,count,ask,several}){
 const hard=Number(h),kids=['小美','小禾','小安','阿樂','小玉','小明','小米','小白'];
 for(let i=0;i<180;i++){
  const name=kids[R(8)],alt=i%2;
  const calc=(p,v,why,k,opts={},wrong=[])=>count(p,v,why,k,{rank:p.length*.1+Math.log2(1+v)+R(10)*.07,...opts},wrong);
  if(j===2){
   const limit=w<3?10:20,n=1+R(limit-1),m=1+R(limit-n),t=n+m;
   if(cross){
    const [x,y]=mix(fruit63),k=1+R(5),l=1+R(5);
    const line=mix([...several(x,k),...several(y,l)]),delta=1+R(w<3?1:3);
    const subtract=w===3||w===5||w===6&&alt;
    if(subtract&&k<=delta)continue;
    const v=w===0?k:subtract?k-delta:k+delta;
    const p=w===0?'這種水果有幾顆？':(subtract?'吃掉':'又買')+delta+'顆這種水果，現在有幾顆這種水果？';
    calc(p.replaceAll('顆','張').replace('吃掉','拿走').replace('又買','又拿到').replaceAll('水果','圖卡'),v,'原有 '+k+' 張。'+(w?k+(subtract?' − ':' ＋ ')+delta+' ＝ '+v+'。':''),'看圖增減',{line,look:x,quantity:true,max:10});continue
   }
   if(w===1){
    const numbers=mix(Array.from({length:h?20:10},(_,k)=>k+1)).slice(0,4);
    const sorted=numbers.slice().sort((a,b)=>a-b),index=h?(alt?1:2):(alt?0:3);
    ask(h?'把下面的數由小排到大，第 '+(index+1)+' 個是？':alt?'哪個數最小？':'哪個數最大？',sorted[index],numbers,'從小到大是 '+sorted.join('、')+'。',alt?'比小':'比大',{variant:numbers.join(),rank:sorted[3]-sorted[0]});continue
   }
   if(w===2){
    const need=10-n,p=h?'盒裡已經有 '+n+' 顆球，再放幾顆就有 10 顆？':n+' 和幾合起來是 10？';
    calc(alt&&h?'還缺幾顆球，才會剛好兩排各五顆？':alt?'還要加幾顆球，才能裝滿這一盒？':p,need,n+' ＋ '+need+' ＝ 10。','湊十',{line:[...several(3,n),...several(0,need)],vacant:true,quantity:true,max:10,variant:n});continue
   }
   const take=w===4||w===0&&alt||w>=5&&alt;
   if(w===5||w===6||h&&w>0){
    const money=w===5,unit=money?'元':'張',thing=money?'':'圖卡';
    const change=money?(take?'花了':'又收到'):(take?'送出':'又拿到');
    const before=take?t:n,after=take?n:t,unknown=h&&w>=5;
    const p=name+'有 '+before+' '+unit+thing+'，'+change+(unknown?'幾':m)+' '+unit+'，'+(unknown?'才會有 '+after+' '+unit+'？':'現在有幾'+unit+'？');
    calc(p,unknown?m:after,before+(take?' − ':' ＋ ')+m+' ＝ '+after+'。',take?'拿走':'增加');continue
   }
   const v=take?n:t;
   calc(h?(alt?t+' − □ ＝ '+n:n+' ＋ □ ＝ '+t)+'，□ 是幾？':take?t+' − '+m+' ＝ ？':n+' ＋ '+m+' ＝ ？',h?m:v,take&&!h?t+' − '+m+' ＝ '+n+'。':n+' ＋ '+m+' ＝ '+t+'。',take?'拆開':'合起來',{quantity:w===0,max:w===0?10:20})
  }else if(j===3){
   const a=1+R(8),b=1+R(9),c=1+R(9),n=a*10+b,m=1+R(Math.min(100-n,40)),t=n+m;
   if(w===0){
    const p=h?n+' 再加 '+(alt?10:1)+'，'+(alt?'十':'個')+'位數字是幾？':alt?n+' 的十位數字是幾？':n+' 的個位數字是幾？';
    const y=n+(h?alt?10:1:0),v=alt?Math.floor(y/10):y%10;
    calc(p,v,y+' 是 '+Math.floor(y/10)+' 個十和 '+y%10+' 個一。',alt?'十位':'個位',{max:9});continue
   }
   if(w<=2){
    const sub=w===2,d=h?c:0,start=sub?t:n,mid=sub?n:t,end=mid+(sub?-d:d);
    if(end<0||end>100)continue;
    const op=sub?' − ':' ＋ ',what=sub?'送出':'收到';
    calc(name+'有 '+start+' 張卡，'+what+m+' 張'+(h?'，再'+what+d+' 張':'')+'。現在有幾張？',end,start+op+m+' ＝ '+mid+'。'+(h?mid+op+d+' ＝ '+end+'。':''),sub?'送卡':'收卡');continue
   }
   if(h&&w===3){
    const k=2+R(5),left=k+(alt?1:-1);
    calc('每袋 '+a+' 顆球，有 '+k+' 袋。'+(alt?'又買一袋':'送出一袋')+'，現在有幾顆？',a*left,'先算有 '+left+' 袋。'+a+' × '+left+' ＝ '+a*left+'。','調整袋數');continue
   }
   if(h&&w===5){
    const diff=1+R(4);
    if(a<=diff)continue;
    const remain=a-diff;
    calc('每袋有 '+a+' 顆球，每袋拿走 '+diff+' 顆。'+b+' 袋共剩幾顆？',remain*b,'每袋剩 '+remain+' 顆。'+remain+' × '+b+' ＝ '+remain*b+'。','每袋減少');continue
   }
   const groups=w===3?(h?2+R(4):2+R(3)):b,product=a*groups;
   const delta=w>=5||h&&w===4?c:0;
   if(w===6){
    const price=product,paid=price<50&&alt?50:100;
    calc(h?'一支筆 '+a+' 元，買 '+groups+' 支，找回 '+(paid-price)+' 元。付了幾元？':'一支筆 '+a+' 元，買 '+groups+' 支。付 '+paid+' 元，找幾元？',h?paid:paid-price,a+' × '+groups+' ＝ '+product+'。'+(h?price+' ＋ '+(paid-price)+' ＝ '+paid:paid+' − '+price+' ＝ '+(paid-price))+'。','找錢');continue
   }
   const minus=delta&&alt&&product>=delta;
   const p='每袋 '+a+' 顆球，'+groups+' 袋'+(delta?'，'+(minus?'拿走':'又加')+delta+' 顆':'')+'。現在共有幾顆？';
   const v=product+(minus?-delta:delta);
   calc(p,v,a+' × '+groups+' ＝ '+product+'。'+(delta?product+(minus?' − ':' ＋ ')+delta+' ＝ '+v+'。':''),delta?'乘法再增減':'等量分組')
  }else{
   const a=2+R(8),b=2+R(h?40:15),r=1+R(a-1),v=a*b,t=v+r;
   if(w===0){
    calc('每盒裝 '+b+' 支筆，'+a+' 盒'+(h?'再加 '+r+' 支':'')+'共有幾支？',v+(h?r:0),b+' × '+a+' ＝ '+v+'。'+(h?v+' ＋ '+r+' ＝ '+(v+r)+'。':''),'乘法');continue
   }
   if(w===1){
    calc(h?'共 '+v+' 張貼紙，平分給 '+a+' 人。每人再拿 '+r+' 張，每人共幾張？':v+' 張貼紙，平分給 '+a+' 人，每人幾張？',b+(h?r:0),v+' ÷ '+a+' ＝ '+b+'。'+(h?b+' ＋ '+r+' ＝ '+(b+r)+'。':''),'平分');continue
   }
   if(w===2||w===3){
    if(h&&w===2){
     calc('每盒裝 '+a+' 顆球，裝滿 '+b+' 盒後還剩 '+r+' 顆，原有幾顆？',t,a+' × '+b+' ＝ '+v+'，再加 '+r+' 顆。','從餘數回推');continue
    }
    const goal=w===2?(alt?'還剩幾顆？':'可裝滿幾盒？'):h?'再加幾顆，就能多裝滿一盒？':'全部裝起來，至少要幾盒？';
    const ans=w===2?alt?r:b:h?a-r:b+1;
    calc('有 '+t+' 顆球，每盒裝 '+a+' 顆。'+goal,ans,t+' ÷ '+a+' ＝ '+b+' 餘 '+r+'。'+(w===2?'':h?'還缺 '+(a-r)+' 顆。':'剩下的也要一盒。'),'裝盒'+w,w===2&&alt?{max:Math.max(a-1,3)}:{},[b,r,b+1]);continue
   }
   if(w===4){
    const units=alt?['公升','毫升']:['公斤','公克'],small=b*10;
    calc(a+' '+units[0]+' '+small+' '+units[1]+(h?'再減 '+r+' '+units[1]:'')+'，是幾'+units[1]+'？',a*1000+small-(h?r:0),a+' '+units[0]+' 是 '+a*1000+' '+units[1]+'，再加 '+small+(h?'，再減 '+r:'')+'。','換單位',{},[a*100+small,a*1000+b,a*1000]);continue
   }
   if(w===5){
    const start=30+R(30),duration=10+R(50),end=start+duration;
    calc('上午 '+a+' 時 '+start+' 分出發，'+(h?'到上午 '+(a+Math.floor(end/60))+' 時 '+end%60+' 分':'走了 '+duration+' 分鐘')+'。'+(h?'走了幾分鐘？':'到達時，分針指在幾分？'),h?duration:end%60,(end>=60?'先走 '+(60-start)+' 分鐘到整點，再走 '+end%60+' 分鐘。':'同一小時內，'+start+' ＋ '+duration+' ＝ '+end+'。'),'算時間',{max:59});continue
   }
   const n=4+R(6),k=1+R(n-1),eat=h?1+R(k):0;
   if(h&&k===eat)continue;
   const numerator=h?k-eat:k;
   const opts=[n+'分之'+numerator,...Array.from({length:n},(_,i)=>n+'分之'+(i+1))];
   ask('一張餅平分成 '+n+' 片。拿了 '+k+' 片'+(h?'，吃掉其中 '+eat+' 片，手上還有':'，拿了')+'幾張餅？',opts[0],opts,'每片是 '+n+' 分之 1 張，'+numerator+' 片是 '+opts[0]+' 張。','分數')
  }
 }
}

function tiles63({j,w,R,mix,count,show,pic,several}){
 for(let i=0;i<100;i++){
  const ids=mix(familiar63).slice(0,4),[x,y,z]=ids,n=2+R(4),m=1+R(9-n);
  const line=mix([...several(x,n),...several(y,m),z]);
  if(w%2===0){
   const k=1+R(line.length-1),reverse=w>=4,place=reverse?line.length-k:k-1;
   show('從'+(reverse?'最後':'第')+'一張'+(reverse?'往前':'往後')+'數，第 '+k+' 張是什麼？',line[place],ids,'從前面起算，是第 '+(place+1)+' 張的'+pic(line[place])+'。','看圖排序',{flag:true,line})
  }else{
   const amt=w===1?n:w===3?n+m:n*m;
   count(w===1?'有幾張'+pic(x)+'圖卡？':w===3?pic(x)+'和'+pic(y)+'的圖卡合計有幾張？':'每張'+pic(x)+'圖卡配 '+m+' 顆星。共要幾顆星？',amt,pic(x)+'圖卡有 '+n+' 張，'+pic(y)+'圖卡有 '+m+' 張。'+(w===5?n+' × '+m+' ＝ '+amt+'。':''),'分類計算',{line})
  }
 }
}
function simpleLogic63({j,h,w,show,mix,count,ask,R,pic}){
 for(let i=0;i<150;i++){
  const ids=mix(familiar63).slice(0,4),[a,b,c,d]=ids,alt=i%2;
  if(w===3&&j===3){
   const day=R(7),n=1+R(h?9:6),sign=h&&alt?-1:1,days=Array.from('日一二三四五六').map(v=>'星期'+v);
   const target=days[(day+n*sign+14)%7];
   ask('今天是'+days[day]+'，'+n+' 天'+(sign<0?'前':'後')+'是星期幾？',target,mix(days),'今天不算。往'+(sign<0?'前':'後')+'數 '+n+' 天，是'+target+'。','星期',{variant:day+'-'+n});continue
  }
  if(j===3&&w===4||j===4&&w===3){
   const k=1+R(2),order=mix(ids);
   const p=h?'第 1 張和第 '+(k+1)+' 張交換。交換後第一張是什麼？':'從小旗子出發。'+pic(order[k])+(alt?'前面':'後面')+'緊接著哪張？';
   const pos=h?k:k+(alt?-1:1);
   show(p,order[pos],ids,'原來第 '+(pos+1)+' 張是'+pic(order[pos])+'。',h?'交換':'相鄰',{flag:true,line:order});continue
  }
  if(j===3&&w===5||j===4&&w===4){
   const unit=j===3?[a,b,c]:ids,line=unit.concat(unit);
   const k=1+R(unit.length),index=line.length+k+Number(h);
   show('像這樣一直排，第 '+index+' 張是什麼？',unit[(index-1)%unit.length],ids,'每 '+unit.length+' 張重複一次，從第一張接著排。','找規律',{line,split:unit.length});continue
  }
  const m=1+R(7),n=1+R(9),k=2+R(5),v=n*k;
  if(j===4&&w===6){
   if(!alt&&m>=v)continue;
   if(h){
    if(k<=1||n<=1)continue;
    const total=v+m;
    count('有 '+total+' 顆球，先送出 '+m+' 顆，剩下的平分裝進 '+n+' 盒。每盒幾顆？',k,'先算剩 '+v+' 顆。'+v+' ÷ '+n+' ＝ '+k+'。','先減再平分');continue
   }
   count('原有一些球，'+(alt?'送出':'又買')+m+' 顆後，剛好裝滿 '+n+' 盒，每盒 '+k+' 顆。原來有幾顆？',v+(alt?m:-m),'現在有 '+n+' × '+k+' ＝ '+v+' 顆。回推要'+(alt?'加回':'減去')+m+' 顆。','回推');continue
  }
 }
}
function school63(ctx){
 const {j,s,h,w,cross,put,ask,count,mix,R}=ctx;
 if(s===2&&!cross&&(j===3&&[3,4,5].includes(w)||j===4&&[3,4,6].includes(w)))return simpleLogic63(ctx);
 if(s===1&&j===5&&w===5&&!cross&&!h){
  for(let i=0;i<75;i++){
   const length=8+R(30),width=2+R(6);
   count('長方形長 '+length+' 公分、寬 '+width+' 公分。周長幾公分？',2*(length+width),'兩條長和兩條寬相加。先算 '+length+' ＋ '+width+'，再乘 2。','周長',{},[length+width,length*width])
  }
 }
 if(s===1&&j===6&&w===4&&h&&!cross){
  for(let i=0;i<135;i++){
   const total=(R(25)+2)*20,p=(R(16)+1)*5,first=total*p/100,n=1+R(9),rest=total-first-n;
   if(rest<=0)continue;
   const extra=i%2;
   count('共有 '+total+' 張圖卡，已送出 '+p+'%。'+(extra?'又送出 '+n+' 張，還剩幾張？':'小光有 '+n+' 張，剩下的比小光多幾張？'),rest,'先送出 '+first+' 張，剩 '+(total-first)+' 張。再減 '+n+'，得到 '+rest+'。',extra?'剩餘百分率':'比較百分率',{},[first,total-first,total-n])
  }
  return
 }
 if(s===4&&cross){
  const [what,unit]=[['水量','毫升'],['影長','公分'],['一天的降雨量','毫米'],['溶解時間','秒']][j-4];
  for(let i=0;i<120;i++){
   const a=5+R(40),b=1+R(a-1),d=a-b,e=1+R(8);
   const p='甲組記錄的'+what+'是 '+a+' '+unit+'，乙組是 '+b+' '+unit+'。';
   if(w<2)count(p+(w?'兩組相差多少'+unit+'？':'較大的讀數是多少'+unit+'？'),w?d:a,w?a+' − '+b+' ＝ '+d+'。':a+' 比 '+b+' 大。','比較',{},[a,b]);
   else if(w<4)count('甲組的'+what+'是 '+a+' '+unit+'，比乙組多 '+b+' '+unit+'。乙組是多少'+unit+'？',d,a+' − '+b+' ＝ '+d+'。','回推');
   else if(w<6)count(p+'丙組比甲組多 '+e+' '+unit+'。丙和乙相差幾'+unit+'？',d+e,'甲比乙多 '+d+'，丙又多 '+e+'，合計多 '+(d+e)+' '+unit+'。','比較三組');
   else count('甲、乙兩組的'+what+'合計 '+(a+b)+' '+unit+'。甲組記錄 '+a+' '+unit+'，兩組差多少'+unit+'？',d,'乙組是 '+b+' '+unit+'，相差 '+d+' '+unit+'。','整理紀錄')
  }
  return
 }
 if(s===4&&w<6){
  const list=natureCards[j].map(row=>row.slice());
  if(j===4){list[7][1]='用砝碼比較輕重';list[5][1]='量液體有幾毫升'}
  if(j===5){list[1]=['影子','光被不透明物體擋住，後方變暗','手放在手電筒和牆壁之間，牆上有手的暗影'];list[2]=['透光','光能穿過物體','陽光能穿過透明的窗戶玻璃']}
  if(j===6){
   list[5]=['草食動物','只以植物為食的動物','兔子以草和其他植物為食，屬於哪一類'];
   list[6]=['肉食動物','只以其他動物為食的動物','老鷹捕食田鼠和小鳥，不吃植物，屬於哪一類'];
   list[12][0]='蒸散作用';list[14][0]='入滲'
  }
  if(j===7){list[4][0]='操縱變因';list[5][0]='應變變因';list[9][1]='沿著傾斜的平面推動物體'}
  const units=[[3,1,0,2],[2,3,1,0],[0,1,2,3],[0,3,2,1]][j-4].map(k=>list.slice(k*4,k*4+4));
  const pool=w<4?units[w]:w===4?units.flat():[units[j===4?0:j===5?0:j===6?2:0],units[j===4?1:j===5?3:j===6?3:2]].flat();
  for(const [a,b,e] of pool){
   const opts=pool.map(t=>t[0]);
   const why=a+'的線索是「'+b+'」。';
   if(w<5){
    const line=h?e:b;
    ask(line+(/什麼|哪|怎樣|如何/.test(line)?'？':'。是哪一項？'),a,mix(opts),why,'觀察');
    if(!h)ask('「'+a+'」符合哪項描述？',b,mix(pool.map(v=>v[1])),why,'找描述');
   }
   for(const [x,y,z] of pool){
    if(x===a)continue;
    const other=mix(opts.filter(k=>k!==x&&k!==a))[0];
    const clue=h&&e.length<=20?e:b;
    if(!h&&w<4){ask('先找「'+b+'」，再找「'+y+'」。第二項是什麼？',x,opts,y+'，指的是'+x+'。','看兩個線索');continue}
    const pair=a+'、'+x;
    if(h&&w<4)ask('① '+b+'。② '+y+'。哪一組順序正確？',pair,[x+'、'+a,a+'、'+other,other+'、'+x],'先配對'+a+'，再配對'+x+'。','依序判讀');
    ask('依序配對。① '+clue+'。② '+y+'。',pair,[x+'、'+a,a+'、'+other,other+'、'+x],'① 是'+a+'，② 是'+x+'。','配對')
   }
   if(w<4&&!h)ask(e+(/什麼|哪|怎樣|如何/.test(e)?'？':'。是哪一項？'),a,opts,why,'生活情境')
  }
  return
 }
 if(s===4&&j===6&&w===6){
  const chains=['青草 蚱蜢 青蛙 蛇','稻葉 毛毛蟲 麻雀 老鷹','水草 小蝦 小魚 大魚','葉子 毛毛蟲 小鳥 蛇','青草 蝗蟲 蜥蜴 老鷹','藻類 浮游動物 小魚 大魚'];
  for(const chain of chains){
   const items=chain.split(' ');
   for(let k=0;k<3;k++){
    const p='食物鏈　'+items.join('→')+'。';
    for(const rev of [true,false]){
     if(h&&k===2)continue;
     const end=k+(h?2:1),ans=rev?items[k]:items[end];
     ask(p+(rev?items[end]+'吃的'+(h?'動物又吃':'食物是')+'什麼？':'誰吃'+(h?'以'+items[k]+'為食的動物':items[k])+'？'),ans,items,'箭頭從食物指向吃牠的生物。'+items.slice(k,end+1).join('→')+'。',rev?'往前找':'往後找')
    }
   }
  }
  return
 }
 for(const old of lessonBank62(s,j,h,w,cross)){
  if(s===4){
   if(j===5&&/折射|吸收|偏折|介質/.test(JSON.stringify(old)))continue;
   const correct=v=>v.replaceAll('操作變因','操縱變因').replaceAll('光斜穿兩種介質時偏折','光從空氣斜射入水時改變方向');
   put({...old,prompt:correct(old.prompt),topic:correct(old.topic),choices:old.choices.map(correct),a:correct(old.a),why:correct(old.why)})
  }else put(old)
 }
}
