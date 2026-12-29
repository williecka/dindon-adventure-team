'use strict';
// Stable, random-access extension. No million-row array in memory or in family saves.
// Never renumber IDs or change the order of these lexicons after publication.
const bank904=(()=>{
 const sizes=[3000,3000,3000,2400,2000,660];
 const range=n=>Array.from({length:n},(_,i)=>i);
 const name=i=>namesForPics[i],word=i=>cards[i][0];
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 const vocab=[0,1,2,3,5,6,7,9,10,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,37,38,39,40,41,42,43,44,45,46,47,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,66,68,69,70,71,72,75,77,78,79,82,83,84,85,86,87,88,90,91,92,93,94,95,96,97,98,99,101,102,105,106,108,109,112,113,115,116,117,118,119,120,121,122,123,124,126,128,130,134,135,136,137,138,139,140,141,143,144,146];
 const units=[[0,'顆'],[1,'串'],[2,'顆'],[3,'個'],[5,'隻'],[6,'隻'],[7,'本'],[9,'輛'],[10,'隻'],[12,'顆'],[13,'把'],[14,'隻'],[17,'顆'],[18,'支'],[19,'條'],[21,'個'],[23,'個'],[24,'頭'],[26,'列'],[27,'顆'],[28,'個'],[29,'隻'],[34,'隻'],[39,'隻'],[41,'面'],[43,'把'],[44,'頭'],[49,'架'],[50,'匹'],[53,'把'],[54,'輛'],[55,'棵'],[57,'把'],[58,'頭'],[59,'顆'],[63,'朵'],[66,'隻'],[87,'隻'],[94,'把'],[135,'隻']];
 function sample(pool,n,k=3){
  const a=pool.slice(),out=[];
  while(out.length<k){const pos=n%a.length;out.push(a.splice(pos,1)[0]);n=Math.floor(n/(a.length+1))}
  return out
 }
 function shift(xs,i){i=i%xs.length;return xs.slice(i).concat(xs.slice(0,i))}
 function numeric(a,n,min=0){
  return [a,...[1,-1,2,-2,3].map(d=>d+a).filter(x=>x>=min)].slice(0,n).map(String)
 }
 function make(s,j,h,w,n){
  const id=(h?'X'+s:'dMLANW'[s])+(100000+w*10000+n),count=j<2?3:4;
  const ix=w*sizes[s]+n,z=ix+(h?7*sizes[s]:0),v=n%5,level=w+Number(h)*2;

  function ask(label,p,a,choices,why,line,pics=false){
   const strings=choices.map(String);
   const t={label,kind:'新'+label,prompt:p,a:String(a),choices:strings,why,zh:true,listen:chunks64(p),reply:chunks64(why),topic:p+(line?' · '+line.map(i=>i===-1?'？':name(i)).join('、'):'')};
   if(line)t.line=line.map(i=>i+1);
   if(pics)t.choicePics=Object.fromEntries(choices.map(c=>[c,namesForPics.indexOf(c)+1]));
   return t
  }
  const num=(label,p,a,why,line)=>ask(label,p,a,numeric(a,count),why,line);
  const picture=(label,p,a,ids,why,line)=>ask(label,p,name(a),ids.map(name),why,line,true);
  function english(){
   const base=Math.floor(z/5),pool=vocab.slice(0,42+Math.min(66,j*8));
   const src=sample(pool,base*37+11,count),[a,b,c,d]=src;
   const k=(base+w)%count,at=src[k],en=word(at);
   if(j>=4&&v===0){
    const dir=k===0||k<count-1&&base%2,ref=src[k+(dir?1:-1)];
    const p=level<4?'What is '+(dir?'before ':'after ')+word(ref)+'?':'Move '+(dir?'left':'right')+' from '+word(ref)+'. What do you see?';
    return ask('讀指令找圖',p,en,src.map(word),word(ref)+' 的'+(dir?'左':'右')+'邊是 '+en+'。',src)
   }
   if(j>=4&&v===3){
    const reversed=level>3,dir=reversed?'right':'left',number=['first','second','third','fourth'][reversed?count-k-1:k];
    return ask('位置與順序','Which is '+number+' from the '+dir+'?',en,src.map(word),'從'+(reversed?'右':'左')+'數第 '+(reversed?count-k:k+1)+' 個是 '+en+'。',src)
   }
   if(v===0){
    const left=k===0||k<count-1&&base%2;
    const ref=word(src[k+(left?1:-1)]),dir=left?'左':'右';
    return picture('聽音找鄰居',ref+' '+dir+'邊是哪個？',at,src,ref+' 的'+dir+'邊是 '+en+'。',src)
   }
   if(v===1){
    const spoken=src.filter(i=>i!==at).map(word);
    const t=picture('聽音找遺漏','哪個英文沒念到？',at,src,spoken.join('、')+' 都念過了，少了 '+en+'。',src);
    t.listen=['找出沒有念到的圖',...spoken];t.topic+=' '+spoken.join('、');t.prompt=spoken.join(' · ')+'　少了誰？';return t
   }
   if(v===2){
    const idx=level>3?count-k:k+1,dir=level>3?'右':'左';
    return ask('圖像單字','從'+dir+'數第 '+idx+' 個的英文？',en,src.map(word),name(at)+' 是 '+en+'。',src)
   }
   if(v===3){
    const words=src.map(word);
    const t=picture('聽音排隊','聽英文，選第 '+(k+1)+' 個。',at,src,words[k]+' 是'+name(at)+'。');
    t.listen=[t.prompt,...words];t.topic+=' '+words.join('、');t.prompt=words.join(' · ')+'　選第 '+(k+1)+' 個。';return t
   }
   if(j>=4){
    const sorted=src.map(word).sort(),last=level%2;
    return ask('查字典','圖中英文按字母排序，誰最'+(last?'後':'前')+'？',sorted[last?count-1:0],src.map(word),sorted.join(' → '),src)
   }
   const i=Math.min(k,count-2),t=picture('英文接龍',word(src[i])+' 後面緊接著誰？',src[i+1],src,word(src[i])+' 接著是 '+word(src[i+1])+'。');
   t.listen=[t.prompt,...src.map(word)];t.topic+=' '+src.map(word).join('、');t.prompt=src.map(word).join(' · ')+'　'+t.prompt;return t
  }
  function math(){
   const u=Math.floor(z/5),pool=units.map(t=>t[0]);
   const [a,b,c]=sample(pool,u*17+31);
   if(j<2){
    const cap=j?7:5, m=1+u%Math.min(cap-1,2+level),r=1+(Math.floor(u/17)%2),x=name(a),unit=units.find(t=>t[0]===a)[1];
    let line=shift([a,b,c,...Array(m-1).fill(a),...Array(r-1).fill(b)],u%3);
    if(v===0)return num('找一找','有幾'+unit+x+'？',m,'只看'+x+'，有 '+m+' '+unit+'。',line);
    if(v===1)return num('看誰排隊',name(c)+' 排在左邊數第幾個？',m+2,'前面有 '+(m+1)+' 個，排第 '+(m+2)+' 個。',[...Array(m).fill(a),b,c]);
    if(v===2){
     const total=Math.min(cap,m+2);
     return num('加在一起','一共有幾個圖案？',total,'先數前兩個，再接著數到 '+total+'。',[a,b,...Array(total-2).fill(c)])
    }
    if(v===3)return num('拿走一個','拿走'+name(b)+'，還有幾個圖案？',m+1,'有 '+(m+2)+' 個，拿走一個剩 '+(m+1)+' 個。',[b,...Array(m).fill(a),c]);
    return num('兩種合計',name(a)+'和'+name(c)+'合起來有幾個圖案？',m+1,m+' 加一等於 '+(m+1)+'。',line)
   }
   const [id,unit]=units[(u*7)%units.length],obj=unit+name(id),index=Math.floor(u/units.length);
   const cap=[0,0,9,18,22,43,70,98][j];
   const x=1+index%cap,y=1+Math.floor(index/cap)%Math.min(cap,8),m=x+y;
   const context=['小安','小美','小光','小雨','小桃','小青','小艾','小樂','小新','阿文'][Math.floor(index/(cap*Math.min(cap,8)))];
   const calc=(label,text,a,why)=>num(label,context+text,a,why);
   if(j>=6&&v===0){
    const a=4+u%53,c=2+Math.floor(u/53)%9,p=1+Math.floor(u/477)%18,N=a*(c+p);
    return num('等分推理','把 '+N+' 公分分成 '+(c+p)+' 等份，'+p+' 份長幾公分？',a*p,'每份 '+a+' 公分，再乘以 '+p+'。')
   }
   if(j>=4){
    const r=2+index%9,t=2+Math.floor(index/9)%9,extra=1+Math.floor(index/81)%7,N=r*t;const sticker=name(id)+'貼紙';
    if(v===0&&index<81)return calc('平均分組','有 '+N+' 張'+sticker+'，每人分 '+t+' 張，分給幾人？',r,N+' ÷ '+t+' ＝ '+r+'，分給 '+r+' 人。');
    if(v===1)return calc('乘加兩步','有 '+t+' 包'+sticker+'各 '+r+' 張，多 '+extra+' 張，共幾張？',N+extra,t+' × '+r+' ＋ '+extra+' ＝ '+(N+extra)+'。');
    if(v===2&&j>=5){const x=u%79+2,y=Math.floor(u/79)+1,m=x+y;return calc('長方形','畫兩邊長 '+x+' 和 '+y+' 公分的長方形，'+(level>3?'周長幾公分？':'面積幾平方公分？'),level>3?2*m:x*y,level>3?'兩長兩寬，合計 '+(2*m)+' 公分。':x+' × '+y+' ＝ '+x*y+'。')}
    if(v===3&&j>=6){const now=u%60,hr=7+Math.floor(u/60)%8,delta=35+Math.floor(u/480)*7;return calc('換算時間','從 '+hr+' 時 '+now+' 分開始，過 '+delta+' 分，是 '+(hr+Math.floor((now+delta)/60))+' 時幾分？',(now+delta)%60,'每滿 60 分進 1 時，剩 '+((now+delta)%60)+' 分。')}
    if(v===4&&j>=7)return calc('比例推理','買 '+t+' 張'+sticker+'共 '+N+' 元，買 '+(t+extra)+' 張要幾元？',r*(t+extra),'每張 '+r+' 元，乘以 '+(t+extra)+'。')
   }
   return [
    ()=>calc('合起來','畫了 '+x+' '+obj+'，又畫 '+y+' '+unit+'，共幾'+unit+'？',m,x+' ＋ '+y+' ＝ '+m+'。'),
    ()=>calc('剩多少','有 '+m+' 張'+name(id)+'貼紙，送出 '+x+' 張，剩幾張？',y,m+' − '+x+' ＝ '+y+'。'),
    ()=>calc('補多少','要畫 '+m+' '+obj+'，畫好 '+y+' '+unit+'，還差幾'+unit+'？',x,m+' − '+y+' ＝ '+x+'。'),
    ()=>calc('比較多寡','畫了 '+m+' '+obj+'，比同學多 '+y+' '+unit+'，同學畫幾'+unit+'？',x,m+' − '+y+' ＝ '+x+'。'),
    ()=>calc('找原數','多畫 '+y+' '+obj+'後共有 '+m+' '+unit+'，原來幾'+unit+'？',x,m+' − '+y+' ＝ '+x+'。')
   ][v]()
  }
  function logic(){
   const [a,b,c,d]=sample(vocab.slice(0,48),Math.floor(z/5)*29+13,4),ids=[a,b,c,d].slice(0,count);
   const askPic=(p,x,why,line)=>picture('圖形推理',p,x,ids,why,line);
   const hard=level>=4||j>=4;
   if(j>=4&&v===0){
    const x=2+(Math.floor(z/5)%71),y=1+Math.floor(z/355)%10,k=1+Math.floor(z/3550)%12;
    const terms=[x,x+y,x+y+k,x+y*2+k,x+2*(y+k)];
    return num('交替規律','輪流加 '+y+'、加 '+k+'，'+terms.slice(0,4).join('、')+'、？',terms[4],'這次加 '+k+'，得到 '+terms[4]+'。')
   }
   if(j>=4&&v===2){
    const first=level>=4?[d,c,b,a]:[d,a,b,c];
    return askPic(level>=4?'頭尾互換，再交換中間兩個，誰排第二？':'把最後一個移到最前，誰排第二？',first[1],'新順序是'+first.map(name).join('、')+'。',[a,b,c,d])
   }
   if(j>=4&&v===4){
    const pos=level>=4?2:1,ref=level>=4?d:c;
    return askPic('把'+name(ref)+'移到最前，誰排第 '+(pos+1)+'？',[a,b][pos-1],name(ref)+'排第一，其餘保持原順序。',[a,b,c,d])
   }
   if(v===0){
    const group=hard?[a,b,a,c]:[a,b,c],i=level<2?group.length-1:(z+j)%group.length,seq=[...group,...group];
    seq[group.length+i]=-1;
    return askPic('兩組一樣，缺了誰？',group[i],'對照第一組第 '+(i+1)+' 個。',seq)
   }
   if(v===1){
    const part=hard?[a,b,c,b]:[a,b,c],i=(n+j)%part.length,line=part.concat([...part].reverse());line[line.length-1-i]=-1;
    return askPic('左右對稱，缺了誰？',part[i],'從左右兩端數第 '+(i+1)+' 個要一樣。',line)
   }
   if(v===2){
    const line=hard?[a,b,c,a,c]:[a,b,c],steps=hard?2:1;
    return askPic('從'+name(b)+'往右 '+steps+' 格是誰？',line[1+steps],'從第二格往右到第 '+(2+steps)+' 格。',line)
   }
   if(v===3){
    const line=hard?[a,b,c,b,a,c,c]:[a,b,a,c];
    return askPic(hard?'誰出現三次？':'誰出現兩次？',hard?c:a,hard?name(c)+' 在第 3、6、7 格。':name(a)+' 在第 1、3 格。',line)
   }
   const line=[a,b,c];
   return askPic(hard?'頭尾對調後，誰在最後？':'誰在中間？',hard?a:b,hard?'第一個移到最後。':'第二格就是中間。',line)
  }
  function nature(){
   const u=Math.floor(z/5);
   if(j>=4&&v<3){
    const what=['豆苗長高的公分數','土壤吸收的水量（毫升）','影子長度（公分）','磁鐵吸起的迴紋針數','布吸水的毫升數','橡皮筋伸長的毫米數','溶解所需秒數'][w];
    const vals=sample(range(26).map(n=>1+n),u*31+7,4),labels=['甲','乙','丙','丁'];
    const target=v===0?Math.max(...vals):v===1?Math.min(...vals):[...vals].sort((a,b)=>b-a)[1];
    const index=vals.indexOf(target),key=['最大','最小','第二大'][v];
    const t=ask('實驗紀錄',what+'，哪組數值'+key+'？',labels[index],labels,labels[index]+'組是 '+target+'，數值'+key+'。');
    t.prompt+='　'+vals.map((n,i)=>labels[i]+n).join(' ');t.topic=t.prompt;t.listen=chunks64(t.prompt);return t
   }
   const facts=wildFacts;
   const refs=sample(facts,u*19+13,count);
   const pivot=(u+w)%count;
   const [animal,first,second]=refs[pivot],dest=refs.map(t=>t[0]);
   
   const item=name(animal);
   if(v===0||v===1){
    const key=v===0?first:second;
    return picture('動物觀察','誰'+key+'？',animal,dest,item+key+'。',dest)
   }
   if(v===2){
    const pos=pivot===count-1?pivot-1:pivot+1;
    return picture('自然小隊','誰'+first+'？看牠旁邊，誰'+refs[pos][1]+'？',refs[pos][0],dest,name(refs[pos][0])+refs[pos][1]+'。',dest)
   }
   const dir=v===3?'左':'右',index=v===3?1+u%(count-1):u%(count-1),adj=index+(v===3?-1:1);
   const trait=refs[index][level>2?2:1];
   return picture('動物排隊','誰'+trait+'？選牠'+dir+'邊的鄰居。',dest[adj],dest,name(dest[index])+trait+'，'+dir+'邊是'+name(dest[adj])+'。',dest)
  }
  function drawing(){
   const mode=level<2?0:level<4?v%2:level<6?v%3:j<2?v%3:v;
   const size=j<4?4:j<6?5:6;
   const bits=patterns()[z],model=range(size*size).map(i=>{
    const x=i%size,y=Math.floor(i/size);
    if(x<4&&y<4)return Boolean(bits&(1<<(4*y+x)));
    return Boolean(bits&(1<<((x+y*3)%16)))&&level>2
   });
   const target=model.map((b,i)=>{
    const x=i%size,y=Math.floor(i/size);
    return model[[i,y*size+size-1-x,(size-1-y)*size+x,(size-1-x)*size+y,size*size-i-1][mode]]
   });
   const label=['照著畫','左右鏡像','上下鏡像','向右轉 90°','轉半圈'][mode];
   const tip=['逐排對照位置。','每一排的左右交換。','第一排和最後一排互換，其他排也一樣。','最上面的一排轉到最右邊。','把上下、左右都對調。'][mode];
   const t={size,model,target,mode:label,draw:true,topic:label+' · 拼圖 '+(ix+1),a:'完成',choices:['完成','調整'],label,why:tip,tip,listen:[label,tip]};
   if(j<2||level<3)t.seedGrid=target.map((x,i)=>x&&(i+n)%3===0&&i!==target.indexOf(true));
   return t
  }
  function writing(){
   let text,meaning,voice;
   const part=Math.floor(z/5);
   const ct=part>=650?3:2;
   const symbols=sample([...'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ'],part,part>=1332?3:2);
   const chars=sample([...alphabet],part,ct);
   const methods=[symbols,chars,chars.map(c=>c.toLowerCase()),chars.map((c,i)=>i%2?c.toLowerCase():c),chars.map((c,i)=>i%2?c:c.toLowerCase())];
   const forms=methods[v];text=forms.join(' ');
   meaning=['注音接力','大寫接力','小寫接力','先大寫再小寫','先小寫再大寫'][v];
   voice=v===0?['跟著畫面依序寫注音符號']:forms;
   if(j>=2&&v>0){
    const subjects=shortWords;
    const [a,b]=sample(subjects,(part*43)%(subjects.length*(subjects.length-1)));
    const cap=s=>s[0].toUpperCase()+s.slice(1);
    const left=v===1?a[0].toUpperCase():v===3?cap(a[0]):a[0],right=v===1||v===4?b[0].toUpperCase():v===3?cap(b[0]):b[0];
    text=left+' '+right;meaning=a[1]+'、'+b[1];voice=[a[0],b[0]]
   }
   const a=text.replaceAll(' ','');
   return {writing:true,lane:v,label:j<2?'照順序描寫':'依序寫出來',prompt:text,topic:meaning+' · '+text,meaning,voice,a,choices:[a,'重寫'],why:'照順序寫，留意每一筆。'}
  }
  const t=[english,math,logic,drawing,nature,writing][s]();
  return {id,expert:h,bridge:false,tier:w,kind:t.label,...t}
 }
 const shortWords=cards.filter(t=>/^[a-z]{3,5}$/.test(t[0])).slice(0,48);
 const wildFacts=[
 [44,'有長鼻子能捲樹枝','有像扇子的大耳朵和長鼻子'],[14,'會用長耳朵聽聲音，後腿跳得遠','有長耳朵和短尾巴'],[39,'小時候是蝌蚪','會呱呱叫，從蝌蚪長出四條腿'],[109,'脖子最長','有長脖子能吃高處的樹葉'],[34,'背著硬殼，有四條腿','能把頭縮進背甲'],[10,'有扁嘴，游泳時嘎嘎叫','用長著蹼的腳划水，會嘎嘎叫'],[87,'雄性常有一圈鬃毛','是雄性長鬃毛的大貓'],[92,'身上有黑條紋，像大貓','有黑條紋和尖爪'],[106,'眼圈黑黑的，愛吃竹子','有黑耳朵，最愛吃竹子'],[112,'有馬蹄和黑白條紋','穿著黑白條紋衣，外形像馬'],[128,'媽媽用育兒袋帶寶寶','有育兒袋，後腿適合跳躍'],[130,'有羽毛卻不會飛，用翅膀游泳','像穿黑白禮服的海鳥'],[141,'有八條帶吸盤的腕','會噴墨，有八條腕'],[140,'有一對大螯和硬殼','常橫著走，有兩隻大鉗子'],[135,'由毛毛蟲變成','翅膀有細小鱗片，會吸花蜜'],[136,'會把花蜜釀成蜜','能跳舞告訴同伴花蜜在哪裡'],[138,'有八隻腳又會吐絲','能用絲織網，有八隻腳'],[124,'有蓬鬆的大尾巴，愛啃堅果','爬樹時用大尾巴平衡，會藏堅果'],[133,'在夜裡咕咕叫，飛行很安靜','有朝前的大眼睛，常在夜裡抓老鼠'],[126,'背上有刺，能捲成球','遇到危險會縮成刺球'],[137,'背著螺旋殼慢慢爬','背著螺旋殼，爬過會留下黏液'],[5,'會喵喵叫','用肉球走路，會喵喵叫'],[6,'會汪汪叫','能聞氣味找東西，會汪汪叫'],[24,'會哞哞叫','能產牛奶，會哞哞叫'],[50,'會嘶鳴，背上能騎人','有蹄子，能讓騎士騎著跑'],[58,'有圓圓的鼻盤，會哼哼叫','用鼻盤拱土'],[134,'有彎嘴，有些能學人說話','會用彎嘴剝種子，有些能學舌'],[146,'沒有腳，用身體爬行','吐出分叉的舌頭，沒有腳']
 ];
 let masks;
 function patterns(){
  if(!masks){
   masks=[];for(let i=1;i<65535;i++){
    const bits=i.toString(2).split('1').length-1;
    if(bits>=3&&bits<=10)masks.push(i)
   }
   masks.sort((a,b)=>a.toString(2).split('1').length-b.toString(2).split('1').length||a*3571%65537-b*3571%65537)
  }
  return masks
 }
 function from(id,j){
  const h=id[0]==='X',s=h?+id[1]:'dMLANW'.indexOf(id[0]),k=Number(id.slice(h?2:1))-100000;
  if(s<0||s>5||k<0||k>=70000||k%10000>=sizes[s])return null;
  const t=make(s,j,h,Math.floor(k/10000),k%10000);
  if(!t.writing&&!t.draw)t.choices=mix(t.choices);
  return t
 }
 function pick(s,j,h,w,path,stage){
  const limit=sizes[s],recent=new Set([...(path.lastSeen||[]),...b.recent]);
  const ix=stage%6===5?b.at%5:(stage+b.at+path.visits)%5;
  const start=Math.floor(Math.random()*limit/5);
  for(let off=0;off<32;off++){
   const seq=((start+off)%(limit/5))*5+ix;
   const id=(h?'X'+s:'dMLANW'[s])+(100000+w*10000+seq);
   if(!recent.has(id))return id
  }
 }
 return {make,from,sizes,pick}
})();

