'use strict';
const writing78=(()=>{
 const az='ILTVXHFEAYKZNMWUJCPDOSGRQB',bpm='ㄧㄨㄩㄇㄈㄏㄑㄒㄚㄥㄦㄍㄅㄆㄉㄋㄎㄐㄗㄘㄙㄠㄡㄣㄤㄛㄜㄝㄞㄟㄢㄊㄌㄓㄔㄕㄖ';
 const cue=Object.fromEntries([...'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ'].map((c,i)=>[c,'玻璃 爬山 媽媽 飛機 大象 太陽 牛奶 老虎 哥哥 開心 花朵 雞蛋 青蛙 西瓜 蜘蛛 吃飯 書包 日出 早安 草地 森林 阿姨 喔 鵝 爺爺 愛心 飛機 貓咪 小狗 安全 恩人 骯髒 路燈 耳朵 衣服 烏龜 魚'.split(' ')[i]]));
 const words=[
 'am:是 an:一個 as:如同 at:在 be:是 do:做 go:去 he:他 hi:嗨 in:在裡面 is:是 it:它 me:我 my:我的 no:不 on:在上面 so:這麼 up:向上 us:我們 we:我們',
 'cat:貓 dog:狗 red:紅色 sun:太陽 pen:筆 bus:公車 hat:帽子 bag:袋子 cup:杯子 bed:床 hen:母雞 bat:蝙蝠 egg:蛋 cow:牛 pig:豬 fox:狐狸 bee:蜜蜂 ant:螞蟻 fan:電扇 map:地圖',
 'frog:青蛙 fish:魚 bird:鳥 duck:鴨子 lion:獅子 book:書 door:門 tree:樹 star:星星 moon:月亮 hand:手 foot:腳 blue:藍色 cake:蛋糕 milk:牛奶 rain:雨 boat:小船 nose:鼻子 ball:球 kite:風箏',
 'apple:蘋果 grape:葡萄 green:綠色 black:黑色 white:白色 horse:馬 mouse:老鼠 bread:麵包 chair:椅子 house:房子 water:水 train:火車 tiger:老虎 sheep:綿羊 smile:微笑 happy:開心的 sunny:晴朗的 beach:海灘 light:光 clock:時鐘',
 'rabbit:兔子 pencil:鉛筆 orange:柳橙 yellow:黃色 school:學校 family:家庭 banana:香蕉 garden:花園 window:窗戶 flower:花朵 monkey:猴子 turtle:烏龜 friend:朋友 summer:夏天 winter:冬天 purple:紫色 little:小的 animal:動物 bottle:瓶子 bridge:橋',
 'teacher:老師 kitchen:廚房 morning:早晨 rainbow:彩虹 picture:圖片 chicken:雞 dolphin:海豚 student:學生 library:圖書館 giraffe:長頸鹿 bedroom:臥室 balloon:氣球 airplane:飛機 elephant:大象 mountain:山 chocolate:巧克力 pineapple:鳳梨 butterfly:蝴蝶 computer:電腦 dinosaur:恐龍'
 ].map(s=>s.split(' ').map(p=>p.split(':')));
 // One written syllable per entry, then short words. First tone is unmarked.
 const sounds=[
 'ㄅㄚ:八 ㄆㄚ:趴 ㄇㄚ:媽 ㄈㄚ:發 ㄉㄚ:搭 ㄊㄚ:他 ㄌㄚ:拉 ㄍㄜ:哥 ㄎㄜ:科 ㄏㄜ:喝 ㄐㄧ:雞 ㄑㄧ:七 ㄒㄧ:西 ㄕㄢ:山 ㄅㄠ:包 ㄉㄠ:刀 ㄇㄠ:貓 ㄍㄠ:高 ㄔㄜ:車 ㄕㄨ:書',
 'ㄧˊ:姨 ㄨˇ:五 ㄩˊ:魚 ㄕˊ:十 ㄙˋ:四 ㄦˋ:二 ㄇㄚˇ:馬 ㄊㄨˋ:兔 ㄋㄧˇ:你 ㄍㄡˇ:狗 ㄏㄠˇ:好 ㄏㄨˊ:湖 ㄇㄣˊ:門 ㄐㄩˊ:橘 ㄇㄧˇ:米 ㄊㄤˊ:糖 ㄇㄨˋ:木 ㄋㄧˊ:泥 ㄌㄨˋ:鹿 ㄔㄨˊ:廚',
 'ㄏㄨㄚ:花 ㄍㄨㄚ:瓜 ㄊㄧㄢ:天 ㄒㄧㄥ:星 ㄑㄧㄥ:青 ㄐㄧㄣ:金 ㄈㄥ:風 ㄑㄧㄡˊ:球 ㄋㄧㄡˊ:牛 ㄕㄨㄟˇ:水 ㄋㄧㄠˇ:鳥 ㄔㄨㄤˊ:床 ㄒㄩㄝˇ:雪 ㄒㄩㄝˊ:學 ㄌㄧㄤˋ:亮 ㄐㄧㄠˇ:腳 ㄏㄨㄛˇ:火 ㄩㄣˊ:雲 ㄘㄠˇ:草 ㄓㄨㄚˇ:爪',
 'ㄒㄧ ㄍㄨㄚ:西瓜 ㄕㄨ ㄅㄠ:書包 ㄏㄨㄚ ㄉㄨㄛˇ:花朵 ㄒㄧㄠˇ ㄇㄠ:小貓 ㄉㄚˋ ㄕㄨˋ:大樹 ㄇㄨˋ ㄇㄚˇ:木馬 ㄨ ㄍㄨㄟ:烏龜 ㄕㄢ ㄨ:山屋 ㄋㄧㄡˊ ㄋㄞˇ:牛奶 ㄉㄚˋ ㄏㄞˇ:大海 ㄏㄨㄛˇ ㄔㄜ:火車 ㄐㄧ ㄉㄢˋ:雞蛋 ㄑㄧㄥ ㄨㄚ:青蛙 ㄈㄟ ㄐㄧ:飛機 ㄒㄧㄠˇ ㄩˊ:小魚 ㄗㄠˇ ㄢ:早安 ㄓㄨˊ ㄌㄧㄣˊ:竹林 ㄏㄨㄚ ㄩㄢˊ:花園 ㄕㄨㄟˇ ㄍㄨㄛˇ:水果 ㄊㄞˋ ㄧㄤˊ:太陽',
 'ㄘㄞˇ ㄏㄨㄥˊ:彩虹 ㄗˋ ㄉㄧㄢˇ:字典 ㄧㄣ ㄩㄝˋ:音樂 ㄐㄧㄠˋ ㄕˋ:教室 ㄍㄨㄥ ㄩㄢˊ:公園 ㄧㄡˊ ㄒㄧˋ:遊戲 ㄏㄨˊ ㄉㄧㄝˊ:蝴蝶 ㄐㄧㄠ ㄊㄨㄥ:交通 ㄓˊ ㄨˋ:植物 ㄊㄧㄢ ㄑㄧˋ:天氣 ㄒㄩㄝˊ ㄒㄧㄠˋ:學校 ㄊㄨˊ ㄕㄨ:圖書 ㄒㄧㄤ ㄐㄧㄠ:香蕉 ㄆㄧㄥˊ ㄍㄨㄛˇ:蘋果 ㄇㄠˋ ㄒㄧㄢˇ:冒險 ㄑㄧㄡ ㄊㄧㄢ:秋天 ㄒㄧㄠˇ ㄋㄧㄠˇ:小鳥 ㄉㄧㄢˋ ㄋㄠˇ:電腦 ㄎㄨㄥˇ ㄌㄨㄥˊ:恐龍 ㄒㄧㄥ ㄎㄨㄥ:星空 ㄊㄨˋ ˙ㄗ:兔子 ㄏㄞˊ ˙ㄗ:孩子'
 ].map(s=>[...s.matchAll(/([ㄅ-ㄩˊˋˇ˙ ]+):([^ ]+)/gu)].map(m=>[m[1].trim(),m[2]]));
 const names=(j,h)=>j<2?['描注音','描大寫','描小寫','大小寫','找字音']:j<4?['拼注音','寫大寫','寫小寫','短單字','標聲調']:['寫注音','大寫單字','小寫單字','開頭大寫','詞語注音'];
 function rows(j,h,w,bridge){
  const list=[],labels=names(j,h),hard=+h,offset=2*w+hard;
  function put(lane,text,meaning,voice,task){
   const kind=bridge?'聽音寫字':labels[lane],id=(h?'X5':'W')+(30000+w*1000+(bridge?500:0)+list.length);
   const a=text.replaceAll(' ','');
   list.push({id,writing:true,kind,lane,bridge,expert:h,tier:w,rank:a.length,label:task,prompt:text,topic:kind+'　'+text+' · '+meaning,meaning,voice,a,choices:[a,'重寫'],why:'看清楚每一筆，再寫一次。'})
  }
  for(const lane of bridge?[5]:[0,1,2,3,4]){
   for(let i=0;i<12;i++){
    const k=i+offset*3,letter=az[Math.round(w*14/6)+(i+2*hard+j)%12],lower=letter.toLowerCase();
    const z=bpm[(Math.round(w*25/6)+((i+hard*2+(lane===4?6:0))%12))%37];
    const en=lane===1||lane===2||lane===3||lane===5&&!(i%2);
    const symbol=(c)=>put(lane,c,cue[c],[cue[c]],j<2?'沿紅線描注音':'寫出注音');
    const latin=(a)=>put(lane,a,a.length>1?'大小寫':a===a.toUpperCase()?'大寫':'小寫',[a[0].toUpperCase()],j<2?'沿紅線描字母':'寫出字母');
    if(j<2){
     if(!en){
      if(lane===4||lane===5){
       const [a,m]=sounds[0][k%20];put(lane,j+hard+w/4>=1?a:a[0],m,[m],'跟著紅線寫')
      }else symbol(z)
     }else latin(lane===1?letter:lane===2?lower:lane===5?lower:letter+lower);
     continue
    }
    if(j>=4&&lane===3){
     const names=['Tom:湯姆','Amy:艾咪','Ben:班','Sam:山姆','Leo:里歐','May:五月','Lucy:露西','Jack:傑克','Mary:瑪莉','John:約翰','June:六月','July:七月','Anna:安娜','David:大衛','Taiwan:臺灣','April:四月','March:三月','Friday:星期五','Sunday:星期日','Monday:星期一','August:八月','Taipei:臺北','Tuesday:星期二','January:一月','October:十月','Saturday:星期六','Thursday:星期四','December:十二月','November:十一月','Wednesday:星期三','September:九月'];
     const [a,m]=names[i+Math.round((w+hard)*2)+(j-4)].split(':');
     put(lane,a,m,[a],'第一個字母大寫');continue
    }
    const level=[0,0,0,0,1,2,3,3][j]+Math.floor((w+2*hard+(j%2)*2)/4);
    if(j===2&&lane===0&&w<2&&i<5){symbol(z);continue}
    if(en){
     if(j<4&&lane!==3&&lane!==5){latin(lane===1?letter:lower);continue}
     const set=words[Math.min(j<4?2:j<6?4:5,level+Number(j===3&&lane===3&&w>4))];
     const [a,m]=set[(k+lane*5)%set.length];
     put(lane,lane===1?a.toUpperCase():a,m,[a],lane===1?'用大寫寫單字':'寫出英文單字')
    }else{
     const base=j<4?Math.min(2,Math.floor((w+hard+j-2)/4)+Number(lane===4)):Math.min(4,(j>=6?3:2)+Number(lane===4)+Math.floor((w+hard)/4));
     const set=sounds[base], [a,m]=set[(k+lane*3+(j>=4&&lane===4?2:0))%set.length];
     put(lane,a,m,[m],m.length>1?'寫出詞語的注音':'寫出完整注音')
    }
   }
  }
  return list
 }
 function speak(t,manual=false){
  const label=t.meaning==='小寫'||t.meaning==='大寫'||t.meaning==='大小寫'?t.label+'，'+t.meaning:t.label;
  play63([label,...t.voice],manual)
 }
 // Compare the two paths in pen order as well as position. Travel is measured
 // by arc length, so a pause or a change in drawing speed doesn't lose a stroke.
 function matchPath(target,ink,assisted=false){
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  if(!ink.length||!target?.length)return false;
  const lengths=a=>{
   let n=0;return a.map((p,i)=>i?n+=dist(a[i-1],p):0)
  };
  const guide=lengths(target),total=guide.at(-1),r=assisted?13:11;
  if(dist(target[0],ink[0])>r)return false;
  if(total<4)return ink.every(p=>dist(p,target[0])<r)&&lengths(ink).at(-1)<15;
  if(dist(ink.at(-1),target.at(-1))>r)return false;
  // Filter jitter without dropping the endpoint of short strokes.
  const a=[ink[0]];
  for(const p of ink.slice(1,-1))if(dist(a.at(-1),p)>1.75)a.push(p);
  a.push(ink.at(-1));
  const path=lengths(a),d=path.at(-1);
  if(d<total*.61||d>total*1.65+3)return false;
  const step=(s,v,f)=>{
   const t=f*v.at(-1);
   let i=1;while(i<v.length-1&&v[i]<t)i++;
   return s[i-1].map((x,k)=>x+(s[i][k]-x)*(t-v[i-1])/(v[i]-v[i-1]||1))
  };
  let sum=0;
  for(let i=0;i<=32;i++){
   const e=dist(step(target,guide,i/32),step(a,path,i/32));
   if(e>(assisted?17:r*1.48))return false;
   sum+=e
  }
  return sum/33<(assisted?10.5:r*.83)
 }
 function follow(target,ink){
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 if(!ink.length)return false; if(matchPath(target,ink))return true;
 if(target.length<=3)return ink.every(p=>dist(p,target[0])<=12)&&ink.every(p=>dist(p,ink[0])<=9);
 if(dist(ink[0],target[0])>13||dist(ink.at(-1),target.at(-1))>13)return false;
 const smooth=ink.map((p,i)=>{
  const r=Math.min(i,ink.length-i-1,3),a=ink.slice(i-r,i+r+1);
  return p.map((_,axis)=>a.reduce((n,s)=>n+s[axis],0)/a.length)
 });
 const len=a=>a.slice(1).reduce((s,p,i)=>s+dist(a[i],p),0),d=len(target);
 if(len(smooth)<d*.62||len(ink)>d*3+9)return false;
 // No pass when the finger reverses a short stroke.
 const [x,y]=target[0],v=target.at(-1);
 if(dist(v,target[0])>d*.6&&(v[0]-x)*(ink.at(-1)[0]-ink[0][0])+(v[1]-y)*(ink.at(-1)[1]-ink[0][1])<=0)return false;
 return matchPath(target,smooth,true)
}

 const gap=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 // A partial stroke can resume only after matching the prefix in order.
 function prefix(ref,ink){
  if(ref.length<12||ink.length<3||gap(ink[0],ref[0])>13)return false;
  let j=0;for(let i=1;i<ref.length;i++)if(gap(ref[i],ink.at(-1))<gap(ref[j],ink.at(-1)))j=i;
  return j>=4&&j<ref.length-2&&gap(ref[j],ink.at(-1))<10&&follow(ref.slice(0,j+1),ink)
 }
 function open(t,root=$('question'),freeDone=null){
  const free=!!freeDone,trace=free||g<2;
  let misses=0,partial=[],reminder='';
  const help=(label,words)=>{reminder=label;refresh(label);play63([words])};
 
  let pos=0,lines=[],pointer=null,attempt=0,pen=[],demo=false,frame=0,run=0;
  const symbol=()=>t.a[pos],guide=()=>pen78.model(symbol());
  root.className='writing78'+(trace?' trace79':'');
  root.innerHTML='<div class="ribbon">'+icon('star')+t.label+icon('star')+'</div><div class="sheet78">'+
   '<div class="sample78"><div class="prompt78"><button data-act="say" aria-label="聽題目">'+icon('sound')+'</button><span></span></div><div class="spell78"></div><div class="hint78" role="status"></div></div>'+
   '<div class="paper79"><canvas id="ink78" width="720" height="720"></canvas></div>'+
   '<div class="keys78"><button id="demo79" aria-pressed="false">▶ 筆順</button><button id="undo78" aria-label="復原上一筆">↶</button><button id="wipe78">重寫</button><button id="send78">寫好了</button></div>'+
   '<div id="result78" role="status"></div></div>';
  const pad=$('ink78'),ctx=pad.getContext('2d'),message=root.querySelector('.hint78'),title=root.querySelector('.prompt78 span');
  // Keep one live drawing surface and display the other digits beside it.
  const whole=free&&/^\d{2,3}$/.test(t.a),completed=[];
  const neighbors=whole?[...t.a.slice(1)].map(()=>{
   const cell=document.createElement('canvas');
   cell.width=cell.height=500;cell.setAttribute('aria-hidden','true');
   pad.parentElement.appendChild(cell);return cell
  }):[];
  function layoutNumber(){
   if(!whole)return;
   pad.parentElement.classList.add('number89');
   pad.style.order=pos;
   neighbors.forEach((cell,k)=>{
    const i=k<pos?k:k+1,ink=completed[i],c=cell.getContext('2d');
    cell.style.order=i;cell.classList.toggle('filled89',!!ink);
    c.setTransform(5,0,0,5,0,0);c.clearRect(0,0,100,100);
    c.lineCap=c.lineJoin='round';c.lineWidth=ink?4:5;
    c.strokeStyle=ink?'#1153a0':'#a8b8ca';
    for(const path of ink||pen78.model(t.a[i])){
     c.beginPath();c.moveTo(...path[0]);for(const point of path)c.lineTo(...point);c.stroke()
    }
   })
  }
  const demoBtn=$('demo79'),undo=$('undo78'),wipe=$('wipe78'),send=$('send78');
  if(free){root.querySelector('[data-act=say]').removeAttribute('data-act');root.querySelector('.prompt78 button').onclick=()=>speak(t,true)}
  title.textContent=t.meaning;mark64(title);mark64(root.querySelector('.ribbon'));
  const stroke=(points,color,width)=>{
   if(!points.length)return;
   ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=color;ctx.lineWidth=width;
   ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points)ctx.lineTo(...p);
   ctx.stroke()
  };
  function dot(p,r,fill){
   ctx.beginPath();ctx.arc(...p,r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill()
  }
  function draw(index=lines.length,fraction=null){
   const ref=guide(),target=ref[index];
   ctx.setTransform(pad.width/100,0,0,pad.height/100,0,0);ctx.clearRect(0,0,100,100);
   if(trace||demo||(locked&&!t.last78?.ok)){
    for(const p of ref)stroke(p,locked&&!t.last78?.ok?'#ea6358':'#e4e8ef',5.2)
   }
   if(!demo)for(const p of lines)stroke(p,'#1153a0',4);
   else for(let i=0;i<index;i++)stroke(ref[i],'#1167a4',4.2);
   if((trace||demo)&&!locked&&target){
    const last=target.length-1,point=last<=2;
    stroke(target,'#ffc6bc',misses>=3&&!demo?10:7);stroke(target,'#d9362f',2.7);
    if(pointer===null){
     const start=target[0],end=target[last];
     if(!point){
      if(gap(start,end)>6||fraction>.65){dot(end,2.6,'#ca352c');dot(end,1.4,'#fff')}
      const i=Math.max(1,Math.min(last-1,Math.ceil(last*.4))),p=target[i],b=target[i-1];
      ctx.save();ctx.translate(...p);ctx.rotate(Math.atan2(p[1]-b[1],p[0]-b[0]));
      stroke([[-2.6,-2.3],[0,0],[-2.6,2.3]],'#9c1718',1.4);ctx.restore()
     }
     dot(start,4.1,'#fff');dot(start,3.6,'#078457');dot(start,1.35,'#fff');
     if(fraction!==null){
      const i=Math.round(last*fraction);
      stroke(target.slice(0,i+1),'#0966be',4.1);
      dot(target[i],3.6,'#124d7a');dot(target[i],2.6,'#ffcc47')
     }
    }
   }
   if(partial.length&&!demo&&!pen.length){stroke(partial,'#1153a0',4);dot(partial.at(-1),4.5,'#fff');dot(partial.at(-1),3.7,'#f09306')}
   if(pen.length){stroke(pen,'#12479d',3.95);dot(pen[0],1.98,'#12479d')}
  }
  function hint(text){
   message.textContent=text;mark64(message)
  }
  function refresh(warning=''){
   const busy=pointer!==null||locked||demo,done=lines.length===guide().length;
   root.dataset.step=String(lines.length);root.dataset.strokes=String(guide().length);
   demoBtn.disabled=locked||pointer!==null;demoBtn.setAttribute('aria-pressed',String(demo));
   demoBtn.textContent=demo?'■ 停止':'▶ 筆順';
   send.disabled=busy||!lines.length||trace&&!done;
   undo.disabled=wipe.disabled=busy||(!lines.length&&!partial.length&&!completed.length);
   if(!locked){
    const c=symbol(),tone={'ˇ':'三聲','ˊ':'二聲','ˋ':'四聲','˙':'輕聲'};
    const message=trace?(done?'完成！':'第 '+(lines.length+1)+' / '+guide().length+' 筆'):
      (pos+1)+' / '+t.a.length+'　'+(tone[c]||(/[a-z]/.test(c)?'小寫':/[A-Z]/.test(c)?'大寫':'注音'));
    hint(warning||(whole&&!done?'寫 '+c+'　':'')+message)
   }
   draw()
  }
  function cancel(){
   cancelAnimationFrame(frame);run++;demo=false
  }
  // Automatic cues only show the next stroke. On-demand playback starts at
  // stroke one and restores the learner's previous work on stop or completion.
  function animate(all=false){
   cancel();
   const ref=guide(),token=run;
   if(!all&&(!trace||lines.length===ref.length||!data.motion||matchMedia('(prefers-reduced-motion: reduce)').matches))return;
   demo=all;
   let i=all?0:lines.length,start=null;
   if(all)refresh();
   function tick(now){
    if(run!==token||!pad.isConnected||locked||pointer!==null)return;
    if(pop.open!==free||document.hidden){cancel();refresh();return}
    if(start===null){
     start=now;
     if(all)hint('第 '+(i+1)+' / '+ref.length+' 筆')
    }
    const duration=Math.max(570,Math.min(1950,ref[i].length*23))*(misses>=2&&!all?1.36:1),elapsed=now-start;
    draw(i,Math.max(0,Math.min(1,(elapsed-230)/duration)));
    if(elapsed>duration+520){
     if(all&&++i<ref.length)start=null;
     else {cancel();refresh(reminder);return}
    }
    frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
  }
  function show(){
   const c=symbol();
   layoutNumber();
   if(free)send.textContent=/^\d+$/.test(t.a)?'下一個':'下一字';
   pad.className=/[A-Za-z]/.test(c)?'latin78':'square78';
   pad.setAttribute('aria-label',(trace?'描寫':'書寫')+c);
   const spell=root.querySelector('.spell78');
   let k=0;
   spell.innerHTML=[...t.prompt].map(v=>v===' '?'　':'<span class="'+(k++===pos?'here78':k<=pos?'done78':'')+'"><svg viewBox="0 0 100 100" aria-label="'+v+'"><path d="'+pen78.path(v)+'" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>').join('');
   spell.classList.toggle('long78',t.a.length>5);
   spell.style.setProperty('--cells',t.a.length+(t.prompt.length-t.a.length)*.55);
   refresh();animate()
  }

  function add(e){
   const r=pad.getBoundingClientRect(),unit=v=>Math.max(0,Math.min(100,v));
   const pt=[unit((e.clientX-r.left)*100/r.width),unit((e.clientY-r.top)*100/r.height)];
   const prev=pen.at(-1);
   if(!prev){pen.push(pt);return}
   const d=Math.hypot(prev[0]-pt[0],prev[1]-pt[1]);
   if(d<.55||pen.length>2300)return;
   const n=Math.ceil(d/1.5);
   for(let k=1;k<=n;k++)pen.push(pt.map((v,i)=>prev[i]+(v-prev[i])*k/n))
  }
  // Treat a fast finger stroke as ink, including the last flick before Submit.
  pad.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  pad.onpointerdown=e=>{
   if(locked||pointer!==null||e.button!==0||lines.length>=16||trace&&lines.length===guide().length)return;
   e.preventDefault();cancel();pointer=e.pointerId;pad.setPointerCapture(pointer);pen=[];add(e);reminder='';
   if(partial.length&&gap(pen[0],partial.at(-1))<=10&&gap(pen[0],guide()[lines.length][0])>6)pen=partial.concat(pen);
   partial=[];refresh()
  };
  pad.onpointermove=e=>{if(pointer===e.pointerId){add(e);draw()}};
  pad.onpointerup=e=>{
   if(pointer!==e.pointerId)return;
   add(e);pointer=null;
   if(trace){
    const ref=guide()[lines.length],cross=/^[Xx]$/.test(symbol())&&lines.length===1;
    if(!follow(ref,pen)&&!(cross&&follow(ref,pen.slice().reverse()))){
     if(prefix(ref,pen)){
      partial=pen;pen=[];help('接著橘點寫','再往前一點，從橘點接著寫。');return
     }
     const backwards=ref.length>3&&follow(ref,pen.slice().reverse());
     const far=gap(pen[0],ref[0])>13;
     pen=[];misses++;study81.trace(symbol(),true);
     if(misses===2)help('看這一筆','看我寫一次，一起來！');
     else if(ref.length<=3)help('輕點一下','在綠點輕輕點一下。');
     else if(backwards)help('跟箭頭走','跟著箭頭走走看！');
     else if(far)help('從綠點開始','從綠色的小圓點開始喔！');
     else help('沿著紅線寫','慢慢來，沿著紅線寫。');
     animate();return
    }
    misses=0;reminder='';
   }
   lines.push(pen);pen=[];
   if(whole&&lines.length===guide().length&&pos+1<t.a.length){
    study81.trace(symbol());sound(true);completed.push(lines);
    pos++;lines=[];show();return
   }
   refresh();
   if(trace){sound(true);animate();if(lines.length===guide().length){study81.trace(symbol());play63(['好棒！你寫出來了！'])}}
  };
  pad.onpointercancel=pad.onlostpointercapture=e=>{if(pointer===e.pointerId){pointer=null;pen=[];refresh()}};
  demoBtn.onclick=()=>{if(demo){cancel();refresh()}else animate(true)};
  undo.onclick=()=>{cancel();if(partial.length)partial=[];
   else if(!lines.length&&completed.length){
    cancel();lines=completed.pop();pos--;lines.pop();reminder='';misses=0;show();return
   }else lines.pop();reminder='';misses=0;refresh();animate()};
  wipe.onclick=()=>{cancel();partial=[];reminder='';lines=[];misses=0;if(whole){completed.length=0;pos=0;show()}else{refresh();animate()}};
  send.onclick=()=>{
   if(locked||send.disabled||pointer!==null)return;
   cancel();
   if(free)return freeDone();
   const result=trace?{ok:lines.length===guide().length,score:100}:pen78.grade(symbol(),lines,false,t.expert);
   if(!result.ok&&attempt++===0){
    study81.trace(symbol(),true);lines=[];refresh('再看「'+symbol()+'」');play63(['再試一次']);return
   }
   if(result.ok&&pos+1<t.a.length){
    pos++;lines=[];attempt=0;sound(true);show();return
   }
   t.last78={...result,c:symbol()};answer(result.ok?0:1);refresh()
  };
  show();speak(t)
 }

 function result(ok,end,revived){
  const root=$('question'),info=q.last78;
  root.classList.add('answered');root.classList.toggle('retry78',!ok);
  
  $('result78').innerHTML='<strong>'+(revived?'滿血復活！':ok?'✓ 寫對了！':'再練「'+info.c+'」')+'</strong><span>答案　'+q.prompt+'</span><small>'+(ok?'全部寫完了！':'紅線是範字')+'</small><button data-act="continue">'+(end?'看結果':'下一題')+' ›</button>';
  mark64($('result78'));play63([ok?'答對了！':'再試一次。',...q.voice])
 }
 return {rows,names,open,result,speak,follow,cue}
})()

