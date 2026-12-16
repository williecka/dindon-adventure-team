function discovery({j,h,w,ask,num,shuffle,rows,R,count}){
 if(fieldNotes({j,w,h,ask,num,shuffle,R,rows}))return;
 const order=[[1,2,3,0],[3,0,2,1],[0,1,2,3],[0,1,2,3],[3,1,0,2],[2,3,1,0],[0,1,2,3],[0,3,2,1]][j];
 const data=natureCards[j].map(v=>v.slice());
 // Short, unambiguous clues for the youngest listeners.
 if(j===6){data[12][0]='蒸散作用';data[12][1]='植物以水蒸氣散失水分';data[14][0]='入滲'}
 if(j===5)data[14][1]='指北針因附近磁場而轉向';
 if(!j){
  data[7][1]='有扁嘴，會呱呱叫';data[12][2]='有四條腿，背著硬硬的甲殼';
  data[1][2]='用來分清紅花和黃花';data[3][2]='分辨糖是甜的、鹽是鹹的';
 }
 const units=order.map(k=>data.slice(k*4,k*4+4));
 const img=n=>namesForPics.indexOf(n)+1;
 const visual=(list)=>j<3&&list.every(img)?{choicePics:Object.fromEntries(list.map(n=>[n,img(n)]))}:{};
 const simple=(t,group,deep)=>{
  const [a,b,e]=t,options=shuffle(group.map(t=>t[0])),why=a+'的線索是「'+b+'」。';
  const clue=deep?e:b;
  ask(clue+(/哪|什麼|怎樣|如何/.test(clue)?'？':'。是哪一項？'),a,options,why,visual(options));
  if(!j&&!h&&w<3)ask('找一找，哪一種動物'+b+'？',a,options,why,visual(options));
  else if(group.every(t=>t[1].length<=10))ask('哪一項符合「'+a+'」？',b,shuffle(group.map(v=>v[1])),why,{kind:1});
  else ask('「'+b+'」和「'+e+'」都指哪一項？',a,options,why,{kind:1});
 };
 const local=units[w];
 if(w<4){
  for(const entry of local)simple(entry,local,h);
  // Link a new observation to its function, then distinguish it from nearby concepts.
  for(const [a,b,e] of local){
   const peers=shuffle(local.filter(t=>t[0]!==a));
   const opts=local.map(t=>t[0]);
   if(!h)ask(e+'。選出相符的一項。',a,shuffle(opts),a+'的線索是「'+b+'」。',visual(opts));
   else ask('根據「'+b+'」，找出對應的名稱。',a,shuffle(opts),a+'的例子是「'+e+'」。',{kind:3,...visual(opts)});
   for(const [v,z,r] of peers){
    const pool=shuffle([a,v,...peers.filter(t=>t[0]!==v).map(t=>t[0])]);
    if(j<2&&w<2){
     ask('不是'+v+'。'+(h?e:b)+'，是哪一種？',a,pool,a+'符合「'+b+'」。',visual(pool))
    }else if(!h){
     ask('找出「'+(w>1?e:b)+'」對應的名稱。提示，排除'+v+'。',a,pool,'這是'+a+'的特徵。',{kind:2,...visual(pool)})
    }else{
     const other=peers.find(t=>t[0]!==v)[0];
     ask('先找「'+b+'」，再找「'+z+'」。',a+'、'+v,[v+'、'+a,other+'、'+v,a+'、'+other],'先是'+a+'，再來是'+v+'。',{kind:4})
    }
   }
  }
  return
 }
 const focus=[1,2,0,1,3,2,1,3][j];
 const pairs=[[0,1],[0,2],[2,3],[1,0],[0,1],[0,3],[3,2],[0,2]][j];
 const domains=w===5?pairs.map(i=>units[i]):w===6&&j>=3?[units[focus],...units.filter((_,i)=>i!==focus)]:units;
 for(let i=0;i<260&&rows.length<80;i++){
  const first=w===6&&j>=3?domains[0]:shuffle(domains)[0],second=shuffle(domains.filter(u=>u!==first))[0];
  const [[a,b,e],[m,n],[u,v]]=shuffle(first),[[x,y,r],[d]]=shuffle(second);
  const left=h||w===4?e:b,right=h&&w!==6?r:y;
  const all=shuffle([a,x,m,d]),pair=a+'、'+x,opts=[x+'、'+a,m+'、'+x,a+'、'+d];
  if(w===4){
   if(!h)ask('排除'+x+'。'+e+'，符合哪一項？',a,all,'從「'+b+'」可認出'+a+'。',visual(all));
   else ask('哪一組依序符合「'+e+'」「'+y+'」？',pair,opts,a+'符合前者，'+x+'符合後者。',{kind:2})
  }else if(w===5){
   if(!h)ask('依序找出「'+b+'」和「'+y+'」。',pair,opts,a+'符合前者，'+x+'符合後者。',{kind:3});
   else ask('甲「'+right+'」，乙「'+left+'」。先選乙再選甲。',pair,opts,'乙是'+a+'，甲是'+x+'。',{kind:4})
  }else if(!h){
   ask('甲「'+e+'」，乙「'+y+'」。先選甲再選乙。',pair,opts,'甲是'+a+'，乙是'+x+'。',{kind:5})
  }else{
   // Three observations, one excluded. The remaining two must stay in their original order.
   const clues=shuffle([[a,b],[x,y],[m,n]]),kept=clues.filter(t=>t[0]!==m).map(t=>t[0]);
   ask(clues.map(t=>t[1]).join('、')+'。去掉'+m+'，依序剩什麼？',kept.join('、'),[kept.slice().reverse().join('、'),a+'、'+m,m+'、'+x],'依序是'+clues.map(t=>t[0]).join('、')+'，去掉'+m+'。',{kind:6})
  }
 }
}
// Data interpretation at the end of a unit uses real contexts, not just longer clues.
function fieldNotes({j,w,h,ask,num,shuffle,R,rows}){
 if(j<3||w!==6)return false;
 const measurements=[
  ['照光時間','豆苗高度','每日水量','公分'],['水溫','溶解時間','砂糖重量','秒'],
  ['紙巾種類','吸水量','紙巾面積','毫升'],['土壤種類','發芽株數','種子種類','株'],
  ['斜坡高度','滑行距離','小車重量','公分'],['光源距離','影子長度','物體高度','公分'],
  ['棉布層數','保溫時間','起始水溫','分鐘'],['水量','沸騰時間','加熱功率','秒']
 ];
 for(let i=0;i<250&&rows.length<65;i++){
  const a=3+R(10),b=2+R(7),up=R(2);
  if(j===3){
   const stage=['卵','幼蟲','蛹','成蟲'],start=h?1+R(3):R(3),n=h?-1-R(start):1+R(3-start);
   const plants=['蒲公英','鬼針草','椰子','鳳仙花'],k=R(4),how=['隨風飄','黏在外套上','海水漂流','果莢彈開'][k];
   const ans=stage[start+n],item=plants[k];
   ask('蝴蝶從'+stage[start]+(h?'往前 ':'往後 ')+Math.abs(n)+' 個階段是什麼？哪種植物靠'+how+'傳播？',ans+'、'+item,[stage[start]+'、'+item,ans+'、'+plants[(k+1)%4],stage[start]+'、'+plants[(k+1)%4]],'卵、幼蟲、蛹、成蟲。'+item+'靠'+how+'傳播。')
  }else if(j===4){
   const [mix,goal,first]=shuffle([['茶葉','茶水','過濾'],['細沙','水','過濾'],['鐵屑','沙子','磁鐵吸取'],['咖啡渣','咖啡液','過濾'],['果肉','果汁','過濾'],['鐵釘','木屑','磁鐵吸取']])[0];
   const [from,change]=shuffle([['水變冰','凝固'],['冰變水','融化'],['水變水蒸氣','蒸發'],['水蒸氣變水滴','凝結']])[0];
   const wrong=first==='過濾'?'磁鐵吸取':'過濾';
   const askFirst=h&&up;
   const p=(h?'要快速':'用'+(first==='過濾'?'濾紙':'磁鐵'))+'把'+mix+'和'+goal+'分開。另觀察到'+from+'。';
   const ans=askFirst?change+'、'+first:first+'、'+change;
   const diff=shuffle(['凝固','融化','蒸發','凝結'].filter(v=>v!==change))[0];
   ask(p+(askFirst?'先選物態變化，再選分離法。':'依序選出兩個現象。'),ans,[first+'、'+change,change+'、'+first,change+'、'+wrong,wrong+'、'+change,first+'、'+diff],'分離方法是'+first+'，'+from+'是'+change+'。')
  }else if(j===5){
   const devices=[['銅線','導體'],['乾塑膠','絕緣體'],['電池','電源'],['按鈕開關','開關']];
   const [obj,ans]=shuffle(devices)[0],other=shuffle(devices.filter(t=>t[1]!==ans))[0][1];
   const [p,x]=shuffle([['看見鏡中像','反射'],['水中筷子看似彎曲','折射'],['深色布曬熱','吸收'],['排齊小孔才看見光','直線傳播'],['聽見山谷傳回喊聲','回聲'],['鼓聲變大','音量'],['琴聲變高','音調']])[0];
   const a=h&&up?x:ans,b=h&&up?ans:x;
   ask('電路裡的'+obj+'，還有「'+p+'」。'+(h&&up?'先選聲光現象再選電路角色。':'按順序配對。'),a+'、'+b,[b+'、'+a,other+'、'+x,x+'、'+other,ans+'、回聲'],'先認出'+obj+'是'+ans+'，再判斷「'+p+'」對應'+x+'。')
  }else if(j===6){
   const [p,x,y,z]=shuffle([['青草','蚱蜢','青蛙','蛇'],['稻子','田鼠','蛇','老鷹'],['草葉','毛毛蟲','麻雀','老鷹'],['藻類','浮游動物','小魚','大魚'],['樹葉','毛毛蟲','小鳥','老鷹']])[0];
   const chain=[p,x,y,z],roles=['生產者','初級消費者','次級消費者','三級消費者'];
   const [f,g]=shuffle([0,1,2,3]),other=[0,1,2,3].filter(v=>v!==f&&v!==g);
   ask('食物鏈　'+chain.join('→')+'。'+(h?roles[f]+'和'+roles[g]+'依序是誰？':chain[f]+'和'+chain[g]+'依序是？'),h?chain[f]+'、'+chain[g]:roles[f]+'、'+roles[g],[[g,f],[f,other[0]],[other[1],g]].map(([a,b])=>(h?chain:roles)[a]+'、'+(h?chain:roles)[b]),'從生產者開始，後面依序是初級、次級、三級消費者。')
  }else{
   const [factor,outcome,control,unit]=shuffle(measurements)[0];
   const fields=[factor,outcome,control],labels=['操作變因','應變變因','控制變因'],[f,g]=shuffle([0,1,2]);
   if(h&&i%2){
    const k=1+R(4),m=a+b;
    num('比較'+factor+'，甲組'+outcome+'為 '+(m-k)+'、'+m+'、'+(m+k)+'，乙組平均 '+a+'。甲組平均多幾'+unit+'？',b,'三次相加除以 3 得 '+m+'，再減 '+a+'。')
   }else{
    const list=h?fields:labels,pair=(s,t)=>list[s]+'、'+list[t];
    ask('固定'+control+'，改變'+factor+'，記錄'+outcome+'。'+(h?labels[f]+'和'+labels[g]:fields[f]+'和'+fields[g])+'依序是？',pair(f,g),[pair(g,f),pair(f,3-f-g),pair(3-f-g,g)],'操作是'+factor+'，應變是'+outcome+'，控制是'+control+'。')
   }
  }
 }
 return true
}

