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
 function open(t){
  const root=$('question'),trace=g<2;
  let pos=0,lines=[],pointer=null,attempt=0;
  root.className='writing78';
  root.innerHTML='<div class="ribbon">'+icon('star')+t.label+icon('star')+'</div><div class="sheet78">'+
   '<div class="sample78"><div class="prompt78"><button data-act="say" aria-label="聽題目">'+icon('sound')+'</button><span></span></div><div class="spell78"></div><div class="hint78" role="status"></div></div>'+
   '<canvas id="ink78" width="480" height="480" aria-label="用手指或滑鼠寫字"></canvas>'+
   '<div class="keys78"><button type="button" id="undo78" aria-label="復原上一筆">↶</button><button type="button" id="wipe78">重寫</button><button type="button" id="send78">寫好了</button></div></div><div id="result78" role="status"></div>';
  const pad=$('ink78'),ctx=pad.getContext('2d'),message=root.querySelector('.hint78'),title=root.querySelector('.prompt78 span');
  title.textContent=t.meaning;mark64(title);
  mark64(root.querySelector('.ribbon'));
  const symbol=()=>t.a[pos];
  const path=(c,color,width)=>{
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(new Path2D(pen78.glyphs[c]))
  };
  function draw(){
   ctx.setTransform(4.8,0,0,4.8,0,0);ctx.clearRect(0,0,100,100);
   ctx.lineCap=ctx.lineJoin='round';
   if(trace||locked&&!t.last78?.ok){
    path(symbol(),'#ffd7d3',10);path(symbol(),'#db3b36',2.35)
   }
   ctx.strokeStyle='#12479d';ctx.lineWidth=3.85;
   for(const line of lines){
    ctx.beginPath();ctx.moveTo(...line[0]);for(const p of line)ctx.lineTo(...p);
    ctx.stroke()
   }
   for(const el of [$('send78'),$('wipe78'),$('undo78')])el.disabled=locked||pointer!==null||!lines.length
  }
  function show(){
   const c=symbol(),tone={'ˇ':'三聲','ˊ':'二聲','ˋ':'四聲','˙':'輕聲'};
   pad.className=/[A-Za-z]/.test(c)?'latin78':'square78';
   pad.setAttribute('aria-label',(trace?'描寫':'書寫')+c);
   const spell=root.querySelector('.spell78');
   let k=0;
   spell.innerHTML=[...t.prompt].map(v=>v===' '?'　':'<span class="'+(k++===pos?'here78':k<=pos?'done78':'')+'"><svg viewBox="0 0 100 100" aria-label="'+v+'"><path d="'+pen78.glyphs[v]+'" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>').join('');
   spell.classList.toggle('long78',t.a.length>5);spell.style.setProperty('--cells',t.a.length+(t.prompt.length-t.a.length)*.45);
   message.textContent=(pos+1)+' / '+t.a.length+'　'+(tone[c]||(trace?'描紅線':/[a-z]/.test(c)?'寫小寫':/[A-Z]/.test(c)?'寫大寫':'寫注音'));
   mark64(message);draw()
  }
  function add(e){
   const r=pad.getBoundingClientRect(),unit=v=>Math.max(0,Math.min(100,v));
   const pt=[unit((e.clientX-r.left)/r.width*100),unit((e.clientY-r.top)/r.height*100)];
   const line=lines.at(-1),prev=line.at(-1);
   if(!prev){line.push(pt);return}
   const d=Math.hypot(prev[0]-pt[0],prev[1]-pt[1]);
   if(d<.55||line.length>2300)return;
   const n=Math.ceil(d/1.5);
   for(let k=1;k<=n;k++)line.push(pt.map((v,i)=>prev[i]+(v-prev[i])*k/n))
  }
  pad.onpointerdown=e=>{
   if(locked||pointer!==null||e.button!==0||lines.length>=16)return;
   e.preventDefault();pointer=e.pointerId;pad.setPointerCapture(pointer);lines.push([]);add(e);draw()
  };
  pad.onpointermove=e=>{if(pointer===e.pointerId){add(e);draw()}};
  pad.onpointerup=e=>{if(pointer===e.pointerId){add(e);pointer=null;draw()}};
  pad.onpointercancel=pad.onlostpointercapture=e=>{if(pointer===e.pointerId){pointer=null;lines.pop();draw()}};
  $('undo78').onclick=()=>{lines.pop();draw()};
  $('wipe78').onclick=()=>{lines=[];draw()};
  $('send78').onclick=()=>{
   if(locked||!lines.length||pointer!==null)return;
   const result=pen78.grade(symbol(),lines,trace,t.expert);
   if(!result.ok&&attempt++===0){
    message.textContent=trace?'再沿紅線描一次':'再看一次「'+symbol()+'」';
    mark64(message);lines=[];draw();play63(['再試一次']);return
   }
   if(result.ok&&pos+1<t.a.length){
    pos++;lines=[];attempt=0;sound(true);show();return
   }
   t.last78={...result,c:symbol()};answer(result.ok?0:1);draw()
  };
  show();speak(t)
 }
 function result(ok,end,revived){
  const root=$('question'),info=q.last78;
  root.classList.add('answered');root.classList.toggle('retry78',!ok);
  
  $('result78').innerHTML='<strong>'+(revived?'滿血復活！':ok?'✓ 寫對了！':'再練「'+info.c+'」')+'</strong><span>答案　'+q.prompt+'</span><small>'+(ok?'全部寫完了！':'紅線是範字')+'</small><button data-act="continue">'+(end?'看結果':'下一題')+' ›</button>';
  mark64($('result78'));play63([ok?'答對了！':'再試一次。',...q.voice])
 }
 return {rows,names,open,result,speak}
})()

