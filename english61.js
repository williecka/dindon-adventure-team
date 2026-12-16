const islandNames='Amy Ben Lily Roy Nina Max Tina Leo Mia Ken Sue Tom Ella Zoe Ed Jack'.split(' ');
const verbs61='write writes writing wrote notes|swim swims swimming swam laps|run runs running ran outside|dance dances dancing danced here|sing sings singing sang songs|play plays playing played tennis|walk walks walking walked home|draw draws drawing drew cats|eat eats eating ate lunch|jump jumps jumping jumped here|sleep sleeps sleeping slept well|ride rides riding rode bikes|paint paints painting painted stars|drink drinks drinking drank milk|help helps helping helped friends|talk talks talking talked quietly|cook cooks cooking cooked dinner|listen listens listening listened carefully|buy buys buying bought fruit|wash washes washing washed cups|teach teaches teaching taught art|make makes making made cakes|write writes writing wrote stories|take takes taking took photos'.split('|').map(v=>v.split(' '));
function languages({j,h,w,ask,put,shuffle,R,rows,count}){
 const colors='red green blue yellow white pink purple black'.split(' '),days='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' ');
 const places='the zoo|the park|the farm|the shop|the beach|the lake|the library|the museum|the station|the garden|the pool|the market'.split('|');
 const things='pen hat ball bag cup book toy key kite coin watch doll box bike cap star'.split(' ');
 const animals='cat dog duck rabbit cow turtle frog horse pig lion tiger monkey giraffe zebra deer fox wolf kangaroo whale dolphin snake shark elephant mouse panda bear crab bee snail owl ant penguin spider'.split(' ');
 const food='apple banana orange pear strawberry watermelon lemon peach cherry pineapple bread grapes egg mango cheese coconut milk rice cake cookie pizza carrot sandwich potato tomato onion'.split(' ');
 const basic=cards.filter(([x])=>!x.includes(' ')&&!['bird','hat','fish','shirt','shoe','gloves'].includes(x));
 const words=list=>basic.filter(([x])=>list.includes(x));
 const single=basic.filter(([x])=>!['bread','grapes','rice','milk','cheese','scissors','glasses','trousers','corn','soap'].includes(x));
 const article=x=>(/^[aeiou]/.test(x)?'an ':'a ')+x;
 const multi=(word,zh,pic)=>({word,zhWord:zh,topic:word+' '+zh+'（'+(pic?'名詞':wordClass(word))+'）',voice:word,full:word});
 if(j<4){
  for(let i=0;i<350&&rows.length<72;i++){
   const type=[
    ['listen animal food close find first last','find animal food close exclude order contrast'],
    ['listen close find read initial diff letter','find exclude order read initial match letter'],
    ['listen read close initial final spell find','close read letter match endmatch spell contrast'],
    ['meaning basic initial spell owner color belongs','close counting match double owner color order']
   ][j][+h].split(' ')[w];
   const group=type==='animal'?animals:type==='food'?food:shuffle([animals,food,things])[0];
   let pool=['close','animal','food'].includes(type)||h&&type==='read'?words(group):w===0&&!h?basic.slice(0,48):basic;
   if(['first','last','order','contrast','exclude','find'].includes(type))pool=single;
   if(!j&&w>=4)pool=single.filter(([x])=>x.length<=6);
   if(['diff','match','endmatch','letter'].includes(type))pool=basic.filter(([x])=>x.length<(j===1?7:9));
   if(j===1&&type==='initial')pool=basic.filter(([x])=>x.length<=(h?7:5));
   if(type==='double'||type==='spell')pool=basic.filter(([x])=>x.length>=(type==='double'?5:3)&&x.length<9);
   const [row,...rest]=shuffle(pool),[word,zh,pic]=row,opts=multi(word,zh,pic),why=word+' ＝ '+zh+'。';
   const photos=items=>Object.fromEntries(items.map(([x,,p])=>[x,p]));
   const [x,y,z]=shuffle(islandNames),[u,v,m]=shuffle(things.filter(t=>cards.some(c=>c[0]===t))),[a,b,d]=shuffle(colors);
   if(type==='basic'||type==='meaning'){
    const list=type==='basic'?extras[2].slice(0,16).concat(extras[3].slice(18,28)):extras[3].slice(0,18).concat(words(things));
    const [item,...others]=shuffle(list),[en,cn,image]=item;
    const cnToEn=!!(i%2);
    ask(cnToEn?cn:en,cnToEn?en:cn,others.map(t=>t[cnToEn?0:1]),en+' ＝ '+cn+'。',{...multi(...item),silent:cnToEn,label:cnToEn?'選出英文單字':'選出中文意思'})
   }else if(type==='counting'){
    const n=1+R(17),step=1+R(Math.min(3,20-n)),back=R(2),names='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
    const val=back?n:n+step;
    ask('Count '+(back?'back':'up')+' '+step+' from '+names[back?n+step:n]+'.',names[val],shuffle(names.slice(Math.max(0,val-3),val+4)),'從 '+(back?n+step:n)+' 往'+(back?'前':'後')+'數 '+step+' 步，得到 '+names[val]+'。')
   }else if(type==='owner'||type==='belongs'){
    const more=type==='belongs'||h;
    ask(x+' has a '+u+'. '+(more?y+' has a '+v+'. ':'')+(type==='belongs'?'Who has the '+(h?v:u)+'?':'What does '+(h?y:x)+' have?'),type==='belongs'?(h?y:x):(h?v:u),type==='belongs'?[x,y,z,...islandNames]:[u,v,...shuffle(things)],(h?y:x)+' 有'+cards.find(t=>t[0]===(h?v:u))?.[1]+'。')
   }else if(type==='color'){
    ask('The '+u+' is '+a+'. '+(h?'The '+v+' is '+b+'. ':'')+'What color is the '+(h?v:u)+'?',h?b:a,[a,b,...shuffle(colors)],(h?v:u)+' 的顏色是 '+(h?b:a)+'。')
   }else if(type==='initial'||type==='final'||type==='spell'||type==='double'){
    const pos=type==='initial'?0:type==='final'?word.length-1:1+R(word.length-(type==='double'?3:2)),n=type==='double'?2:1,ans=word.slice(pos,pos+n);
    const p=word.slice(0,pos)+'＿'.repeat(n)+word.slice(pos+n);
    const wrong=shuffle([...new Set(rest.map(t=>t[0].slice(pos,pos+n)).filter(t=>t.length===n))]);
    ask(p,ans,wrong,why,{...opts,photo:pic,label:n===2?'補兩個字母':pos===0?'補字首':pos===word.length-1?'補字尾':'補中間的字母'})
   }else if(type==='read')ask('',word,rest.map(t=>t[0]).sort((a,b)=>Number(b[0]===word[0])-Number(a[0]===word[0])),why,{...opts,silent:true,photo:pic,label:'看圖找單字'});
   else if(['diff','match','letter','endmatch'].includes(type)){
    const pos=type==='endmatch'?-1:0,ch=word.at(pos),same=rest.filter(t=>t[0].at(pos)===ch),other=rest.filter(t=>t[0].at(pos)!==ch);
    if(!same.length||type==='diff'&&same.length<1)continue;
    const diff=type==='diff',target=diff?other[0]:row,choices=diff?[target,row,...same]:[row,...other];
    if(choices.length<count)continue;
    const p=diff?'哪個字的字首不同？':type==='letter'?(h?'Same first letter as '+same[0][0]+'.':ch.toUpperCase()):same[0][0];
    ask(p,target[0],choices.map(t=>t[0]),target[0]+' 的'+(pos?'字尾':'字首')+'是 '+target[0].at(pos)+'。',{variant:choices.slice(0,count).map(t=>t[0]).join(' '),topic:(diff?'找出不同字首':p)+' · '+target[0],voice:diff?'Which word starts with a different letter?':p,full:target[0],label:diff?'找不同':type==='letter'?(h?'選相同字首的圖':'選出這個字母開頭的圖'):pos?'找相同字尾':'找相同字首',choicePics:type==='letter'?photos(choices):null})
   }else{
    const names=[word,...rest.map(t=>t[0])],v1=names[1],v2=names[2];
    const p=type==='first'||type==='order'&&j===1?'First '+article(word)+', then '+article(v1)+'.':type==='last'?'First '+article(v1)+', then '+article(v2)+', then '+article(word)+'.':type==='order'?'First '+article(v1)+', then '+article(word)+', then '+article(v2)+'.':type==='exclude'?'Not the '+v1+'. Find the '+word+'.':type==='contrast'?'Skip the '+v1+' and the '+v2+'. Pick the '+word+'.':type==='find'?['Point to the ','Find the ','Show me the '][i%3]+word+'.':h?(w>=3?'Can you see the '+word+'?':'Find the '+word+'.'):word;
    const label=type==='first'||type==='order'&&j===1?'選第一個聽到的圖':type==='last'?'選最後聽到的圖':type==='order'?'選第二個聽到的圖':'聽英文，選圖片';
    ask(p,word,names,why,{...opts,voice:p,label,choicePics:photos([row,...rest])})
   }
  }
  return
 }
 if(!w){
  if(h){
   for(const t of legacyBank(0,j,true).filter(t=>t.kind===15))put(t)
   for(const t of legacyBank(0,j,true).filter(t=>t.kind===0&&t.prompt.length<76))put(t)
  }else for(const item of extras[j]){
   const [en,cn]=item,other=shuffle(extras[j].filter(t=>t!==item));
   ask(en,cn,other.map(t=>t[1]),en+' ＝ '+cn+'。',{...multi(...item),label:'選出中文意思'});
   ask(cn,en,other.map(t=>t[0]),en+' ＝ '+cn+'。',{...multi(...item),label:'選出英文單字',silent:true})
  }
  return
 }
 for(let i=0;i<180&&rows.length<68;i++){
  const [x,y,z,u]=shuffle(islandNames),[a,b,c]=shuffle(places),[ball,hat,bag]=shuffle(things),[red,blue]=shuffle(colors);
  const [stem,third,ing,past,tail]=shuffle(verbs61)[0],forms=[stem,third,ing,past],who=[x,y,z,u],person=i%2?x:x+' and '+y;
  const verb=(p,n,why)=>ask(p,forms[n],forms,why+'，用 '+forms[n]+'。');
  const when=R(7),day=days[when],offset=1+R(4);
  const date=(p,n)=>ask(p,days[(when+n+14)%7],shuffle(days),day+' 往'+(n<0?'前':'後')+'數 '+Math.abs(n)+' 天。');
  const where=(p,v,why)=>ask(p,v,[a,b,c,...shuffle(places)],why+'，答案是 '+v+'。');
  const personQ=(p,v,why)=>ask(p,v,who,why+'，答案是 '+v+'。');
  if((j===4&&w>=3||j===5&&[3,4].includes(w))&&['write','sing','play','draw','eat','ride','paint','drink','help','buy','wash','teach','make','take'].includes(stem))continue;
  if(j===4){
   const [noun]=shuffle(single.filter(t=>/^[aeiou]/.test(t[0])||!h||t[0].length>4))[0];
   if(w===1){
    const obj=(h?shuffle(['old','new','orange','blue','yellow'])[0]+' ':'')+noun;
    ask(x+' can see ___ '+obj+'.',article(obj).split(' ')[0],['a','an','two','many'],'看 '+obj.split(' ')[0]+' 的開頭發音，母音音素前用 an，其他用 a。')
   }
   if(w===2)ask((h?'There ___ ':'')+(i%2?'one '+ball:(2+R(5))+' '+ball+(ball==='box'||ball==='watch'?'es':'s'))+(h?' here.':' ___ here.'),i%2?'is':'are',['am','are','is','be'],'一件用 is，多件用 are。');
   if(w===3){if(!h)verb(x+' can ___ '+tail+'.',0,'can 後接原形');else personQ(x+' can '+stem+'. '+y+' cannot. Who can '+stem+'?',x,'can 表示有能力，cannot 表示不能')}
   if(w===4){if(h)personQ(x+' rests. '+y+' '+third+' '+tail+' daily. Who '+third+' daily?',y,'daily 是每天');else verb(x+' ___ '+tail+' every day.',1,'每天的習慣，主詞是單數第三人稱')}
   if(w===5){if(h)personQ((i%2?y+' is not '+ing+'. '+x+' is.':x+' is '+ing+'. '+y+' is not.')+' Who is '+ing+'?',x,'is not 是否定');else verb(x+' is ___ '+tail+' now.',2,'正在做的動作用 is 加 ing 形式')}
   if(w===6){
    const [v]=shuffle(verbs61.filter(v=>v[0]!==stem&&['jump','walk','run','swim','talk','dance','sleep','sing','read','draw'].includes(v[0])));
    if(h)personQ(x+' is not '+ing+'. '+y+' is '+v[2]+'. '+z+' is '+ing+'. Who is '+ing+'?',z,'排除否定和另一個動作');
    else personQ(x+' is '+ing+'. '+y+' is '+v[2]+'. Who is '+v[2]+'?',y,'找出正在做 '+v[2]+' 的人')
   }
  }else if(j===5){
   if(w===1){
    if(h)date('Today is '+day+'. '+x+' leaves in '+offset+' day'+(offset>1?'s':'')+'. Which day?',offset);
    else {const type=R(3),t=[day,(R(11)+1)+' p.m.',shuffle(['May','June','July','April'])[0]][type];ask(x+' will '+stem+' ___ '+t+'.',['on','at','in'][type],['in','on','at','of'],'星期用 on，時刻用 at，月份用 in。')}
   }
   if(w===2)verb((h?person:x)+' ___ '+tail+' each day.',h&&i%2===0?0:1,'現在簡單式，依主詞單複數選動詞');
   if(w===3){if(h)personQ(x+' does not '+stem+', but '+y+' does. Who '+third+'?',y,'does 代替前面的動作');else ask(person+' ___ '+stem+' on '+day+'s.',i%2?'does not':'do not',['does not','do not','is not','are not'],'否定句用 do 或 does 加 not，後接原形。')}
   if(w===4){if(h)personQ('Does '+x+' '+stem+'? No. Does '+y+'? Yes. Who '+third+'?',y,'對第二個問句回答 Yes');else verb('Does '+x+' ___ '+tail+'?',0,'Does 後接原形')}
   if(w===5){if(h&&i%2)verb(x+' is resting now but ___ '+tail+' every day.',1,'找 every day 表示的習慣');else verb((h?'Look! '+x+' and '+y+' are ':x+' is ')+'___ '+tail+' now.',2,'現在進行式要用 ing 形式')}
   if(w===6){if(h)date(x+' visits '+a+' on '+day+', then '+b+' '+(offset+1)+' days later. Which day is the second visit?',offset+1);
    else where(x+' visits '+a+' before '+b+'. Where does '+x+' go first?',a,'before 前面是先去的地方')}
  }else if(j===6){
   if(w===1)verb((h?x+' usually '+third+' '+tail+'. Last '+day+', '+x:'Yesterday, '+x)+' ___ '+tail+'.',3,'已經發生的動作用過去式');
   if(w===2)verb(h?x+' did not ___ '+tail+' yesterday.':'Did '+x+' ___ '+tail+' yesterday?',0,'did 後面接原形');
   const stemAdj=shuffle(['tall','short','fast','slow','old','young'])[0];
   if(w===3){
    if(h)personQ(x+' is '+stemAdj+'er than '+y+'. Who is '+stemAdj+'er?',x,'than 前面是比較級所描述的人');
    else ask(x+' is ___ than '+y+'.',stemAdj+'er',[stemAdj,stemAdj+'est','most '+stemAdj],'比較兩個人，形容詞加 er。')
   }
   if(w===4){
    if(h)personQ(x+' is '+stemAdj+'er than '+y+'. '+z+' is '+stemAdj+'er than '+x+'. Who is '+stemAdj+'est?',z,'依序是 '+[z,x,y].join('、'));
    else ask(x+' is the ___ of the three '+(i%2?'runners':'friends')+'.',stemAdj+'est',[stemAdj,stemAdj+'er','more '+stemAdj],'三人之中用最高級。')
   }
   if(w===5){if(h)date('Yesterday was '+day+'. '+x+' left '+(offset+1)+' days ago. When?',-offset);else where(x+' visited '+a+' after '+b+'. Where did '+x+' go first?',b,'after 後面的地點比較早到')}
   if(w===6)personQ(x+' lent a '+ball+' to '+y+'. '+y+(h?' passed it to '+z:' gave it back')+'. Who has it now?',h?z:x,h?'passed it to 表示再轉交':'gave it back 表示物歸原主')
  }else{
   if(w===1){if(h)where(x+' planned to visit '+a+' but will go to '+b+' instead. Where will '+x+' go?',b,'instead 表示改去');else verb(x+' will ___ '+tail+' tomorrow.',0,'will 後接原形')}
   if(w===2){if(h)ask(x+' wanted a '+red+' '+ball+' but got a '+blue+' one. What color did '+x+' get?',blue,[red,...shuffle(colors)],'but 後面才是實際拿到的顏色。');else verb(x+' is going to ___ '+tail+' next week.',0,'be going to 後接原形')}
   if(w===3){
    const [cause,result]=shuffle([['it rained','stayed inside'],['the bus broke down','walked home'],['the store closed','left the shop'],['it was cold','wore a coat'],['the train was late','missed the show']])[0];
    if(h)ask(x+' '+result+' because '+cause+'. Why did '+x+' '+({'stayed inside':'stay inside','walked home':'walk home','left the shop':'leave','wore a coat':'wear a coat','missed the show':'miss the show'}[result])+'?',cause,['it rained','it was cold','the bus broke down','the store closed','the train was late'],'because 後面說明原因。');
    else ask(x+' '+result+' ___ '+cause+'.', 'because',['during','because of','despite'],'because 後面可以接表示原因的完整子句。')
   }
   if(w===4)where('If wet, '+x+' visits '+a+'. '+(h?'If dry, '+x+' visits '+b+'. ':'')+'It is '+(h&&i%2?'dry':'wet')+'. Where does '+x+' go?',h&&i%2?b:a,'先核對 wet 或 dry 的條件');
   if(w===5)where('Although '+x+' likes '+a+', '+x+' skips '+(h?b+' and ':'')+a+' and visits '+c+'. Where does '+x+' go?',c,'skip 是略過，visits 才是實際去的地方');
   if(w===6){const first=h&&i%2,order=first?[u,y,x,z]:[y,x,z,...(h?[u]:[])],idx=h?1+R(2):1;personQ(x+' arrived after '+y+' but before '+z+'. '+(h?u+(first?' was first. ':' was last. '):'')+'Who arrived '+(idx===2?'third':'second')+'?',order[idx],'抵達順序為 '+order.join('、'))}
  }
 }
}

