'use strict';
// Sprite, Taiwan pronunciation, accepted names, three clues and a harder opening clue.
// IDs stay outside the six saved lesson banks. No typed answer is stored.
const riddles903=(()=>{
 const rows=[
 [44,'ㄉㄚˋ ㄒㄧㄤˋ','象,小象','耳朵像大扇子','鼻子又長又靈活','能用鼻子吸水洗澡','腳印又大又圓'],
 [14,'ㄊㄨˋ ˙ㄗ','兔,小兔,小白兔','有一雙長耳朵','尾巴短短的','後腿一蹬跳得遠','門牙會一直長'],
 [39,'ㄑㄧㄥ ㄨㄚ','蛙,小青蛙','小時候是蝌蚪','愛在池邊跳','呱呱叫著捉小蟲','能用皮膚呼吸'],
 [109,'ㄔㄤˊ ㄐㄧㄥˇ ㄌㄨˋ','','身上有斑塊','脖子特別長','能吃到樹頂的葉子','舌頭能捲住樹葉'],
 [34,'ㄨ ㄍㄨㄟ','龜,小烏龜,陸龜','走路慢吞吞','背著硬硬的殼','遇到危險會縮頭','背甲是身體的一部分'],
 [10,'ㄧㄚ ˙ㄗ','鴨,小鴨,小鴨子','嘴巴扁扁的','腳趾間有蹼','嘎嘎叫著游水','羽毛能擋水'],
 [87,'ㄕ ˙ㄗ','獅,公獅,雄獅','我是大型貓科動物','吼聲很響亮','公的常有一圈鬃毛','常和同伴一起打獵'],
 [92,'ㄌㄠˇ ㄏㄨˇ','虎,小老虎','身上有黑色條紋','我會游泳','額頭花紋像個王字','常獨自出來打獵'],
 [106,'ㄇㄠ ㄒㄩㄥˊ','大貓熊,熊貓,大熊貓','毛色黑白相間','眼睛外有黑眼圈','最愛吃竹子','前腳能握住竹子'],
 [112,'ㄅㄢ ㄇㄚˇ','','住在非洲草原','外形很像馬','全身有黑白條紋','每隻的條紋都不同'],
 [128,'ㄉㄞˋ ㄕㄨˇ','','後腿很有力','長尾巴幫忙平衡','寶寶住在媽媽的袋子裡','小寶寶出生時很小'],
 [130,'ㄑㄧˋ ㄜˊ','小企鵝','像穿黑白禮服','有翅膀卻不會飛','用翅膀在海裡游泳','羽毛密密的能保暖'],
 [141,'ㄓㄤ ㄩˊ','','住在海裡','有八條腕足','會噴墨汁逃走','身體柔軟能鑽小洞'],
 [140,'ㄆㄤˊ ㄒㄧㄝˋ','蟹','身上有硬殼','有一對大螯','常常橫著走路','長大時要換殼'],
 [144,'ㄏㄞˇ ㄊㄨㄣˊ','','會在海裡跳躍','用頭頂的孔呼吸','嘴像在微笑','能用回聲找獵物'],
 [135,'ㄏㄨˊ ㄉㄧㄝˊ','花蝴蝶','小時候是毛毛蟲','有兩對大翅膀','在花間飛舞吸花蜜','翅膀上有細小鱗片'],
 [136,'ㄇㄧˋ ㄈㄥ','蜂,小蜜蜂','常在花間飛','會幫花朵傳粉','能把花蜜釀成蜜','會跳舞告訴同伴方向'],
 [138,'ㄓ ㄓㄨ','','我有八隻腳','能吐出細絲','有的會織網捉蟲','我不是昆蟲'],
 [124,'ㄙㄨㄥ ㄕㄨˇ','小松鼠','能爬樹','尾巴像大毛刷','愛啃堅果','我會把種子藏起來'],
 [133,'ㄇㄠ ㄊㄡˊ ㄧㄥ','貓頭鷹,鴞','大眼睛朝前看','飛起來很安靜','夜裡常聽見咕咕聲','頭能轉向背後'],
 [126,'ㄘˋ ㄨㄟˋ','小刺蝟','晚上出來找食物','背上長滿硬刺','遇到危險捲成球','我會吃昆蟲'],
 [134,'ㄧㄥ ㄨˇ','','嘴巴像彎鉤','羽毛常有好多顏色','有些會學人說話','兩趾朝前兩趾朝後'],
 [0,'ㄆㄧㄥˊ ㄍㄨㄛˇ','紅蘋果,青蘋果','長在樹上','咬下去脆脆的','橫切中間像星星','切開放久會變褐色'],
 [1,'ㄒㄧㄤ ㄐㄧㄠ','','一串串長在一起','熟了常穿黃外套','剝開像彎彎的月亮','外皮會慢慢出現黑點'],
 [22,'ㄒㄧ ㄍㄨㄚ','大西瓜','外皮常有綠條紋','裡面常是紅色的','夏天切成三角片吃','我的藤趴在地上'],
 [17,'ㄘㄠˇ ㄇㄟˊ','','熟了紅通通','頭上戴著綠葉帽','小點點長在外面','小白花謝了我就長大'],
 [42,'ㄈㄥˋ ㄌㄧˊ','菠蘿','頭頂一叢尖葉','外皮一格一格的','果肉金黃又酸甜','許多小花合成一顆果實'],
 [52,'ㄆㄨˊ ㄊㄠˊ','','小果子串成一串','有紫色也有綠色','曬乾能做成小果乾','我會沿著棚架爬'],
 [113,'ㄏㄨˊ ㄌㄨㄛˊ ㄅㄛˊ','紅蘿蔔','葉子露在地面上','吃的是地下的根','橘色的身體尖尖的','我的根會儲存養分'],
 [122,'ㄩˋ ㄇㄧˇ','玉蜀黍,玉米棒','穿著好幾層綠衣','頭上有長鬍鬚','黃色果粒排得很整齊','有的品種能做爆米花'],
 [26,'ㄏㄨㄛˇ ㄔㄜ','列車','會在車站停靠','一節節車廂連起來','沿著兩條鐵軌跑','輪子跟著固定路線走'],
 [62,'ㄐㄧㄠˇ ㄊㄚˋ ㄔㄜ','自行車,單車','前後各有一個輪子','有車把和坐墊','兩腳輪流踩踏板','鏈條會帶動後輪'],
 [49,'ㄈㄟ ㄐㄧ','客機,飛行機','有一對機翼','能載人飛過大海','在機場跑道起飛','機身兩邊有一排小窗'],
 [70,'ㄓˊ ㄕㄥ ㄐㄧ','直升飛機','能在空中停留','頭頂有大旋翼','可以直直飛上天','能在山區吊掛救人'],
 [95,'ㄒㄧㄠ ㄈㄤˊ ㄔㄜ','雲梯車','出勤時會響警笛','常穿紅色外衣','載著水帶去滅火','有些能伸出高高的梯子'],
 [90,'ㄐㄧㄡˋ ㄏㄨˋ ㄔㄜ','','車上有擔架','緊急時會響警笛','送傷病的人去醫院','車上備有急救器材'],
 [94,'ㄩˇ ㄙㄢˇ','傘,陽傘','有一根握把','打開像朵大花','下雨時撐在頭上','骨架能張開也能收起'],
 [18,'ㄑㄧㄢ ㄅㄧˇ','木頭鉛筆','我能寫字畫圖','筆尖鈍了可以削','寫錯能用橡皮擦掉','黑色筆心裡有石墨'],
 [108,'ㄐㄧㄢ ㄉㄠ','','有兩個手指圈','兩片刀刃交叉','能把紙剪成小片','中間有一個轉動的支點'],
 [99,'ㄧㄚˊ ㄕㄨㄚ','','有長長的握把','一頭有一排排短毛','早晚配牙膏清潔牙齒','毛尖能刷到牙縫旁'],
 [72,'ㄧㄢˇ ㄐㄧㄥˋ','近視眼鏡,太陽眼鏡','我有兩片鏡片','架在鼻子上','兩隻腳掛在耳朵上','有些能幫人看清遠方'],
 [101,'ㄘㄞˇ ㄏㄨㄥˊ','七彩彩虹','有好多種顏色','形狀像彎彎的橋','雨後有時掛在天上','陽光穿過水滴能形成我']
 ]; 
 const labels=['首字','隨機字','注音','黑影'];
 const extraSounds=Object.fromEntries(('整ㄓㄥˇ 齊ㄑㄧˊ 品ㄆㄧㄣˇ 扇ㄕㄢˋ 洗ㄒㄧˇ 澡ㄗㄠˇ 印ㄧㄣˋ 蹬ㄉㄥ 膚ㄈㄨ 陸ㄌㄨˋ 路ㄌㄨˋ 吞ㄊㄨㄣ 嘎ㄍㄚ 雄ㄒㄩㄥˊ 型ㄒㄧㄥˊ 科ㄎㄜ 吼ㄏㄡˇ 響ㄒㄧㄤˇ 額ㄜˊ 王ㄨㄤˊ 獨ㄉㄨˊ 竹ㄓㄨˊ 握ㄨㄛˋ 非ㄈㄟ 洲ㄓㄡ 禮ㄌㄧˇ 密ㄇㄧˋ 逃ㄊㄠˊ 躍ㄩㄝˋ 微ㄨㄟˊ 笑ㄒㄧㄠˋ 舞ㄨˇ 告ㄍㄠˋ 訴ㄙㄨˋ 啃ㄎㄣˇ 鴞ㄒㄧㄠ 咕ㄍㄨ 話ㄏㄨㄚˋ 脆ㄘㄨㄟˋ 久ㄐㄧㄡˇ 褐ㄏㄜˊ 趴ㄆㄚ 謝ㄒㄧㄝˋ 叢ㄘㄨㄥˊ 酸ㄙㄨㄢ 沿ㄧㄢˊ 棚ㄆㄥˊ 鬍ㄏㄨˊ 鬚ㄒㄩ 般ㄅㄢ 爆ㄅㄠˋ 廂ㄒㄧㄤ 軌ㄍㄨㄟˇ 坐ㄗㄨㄛˋ 墊ㄉㄧㄢˋ 鏈ㄌㄧㄢˋ 客ㄎㄜˋ 翼ㄧˋ 載ㄗㄞˋ 場ㄔㄤˇ 吊ㄉㄧㄠˋ 梯ㄊㄧ 勤ㄑㄧㄣˊ 警ㄐㄧㄥˇ 笛ㄉㄧˊ 滅ㄇㄧㄝˋ 擔ㄉㄢ 急ㄐㄧˊ 病ㄅㄧㄥˋ 醫ㄧ 院ㄩㄢˋ 備ㄅㄟˋ 材ㄘㄞˊ 鈍ㄉㄨㄣˋ 削ㄒㄧㄠ 刃ㄖㄣˋ 紙ㄓˇ 膏ㄍㄠ 潔ㄐㄧㄝˊ 縫ㄈㄥˋ 視ㄕˋ').split(' ').map(s=>[s[0],s.slice(1)]));
 function annotate(s){
  if(!junior64())return s;
  return s.replace(/[一-龥]/g,(c,i)=>{
   const p=c==='長'&&(/長[在滿]/.test(s)||s.endsWith('一直長'))?'ㄓㄤˇ':
    c==='空'?'ㄎㄨㄥ':c==='巴'?'ㄅㄚ˙':
    c==='分'&&s.includes('養分')?'ㄈㄣˋ':extraSounds[c]||phonetic64(s,i);
   if(!p)return c;
   const tone=p.match(/[ˊˇˋ˙]$/)?.[0]||'';
   return '<ruby class="zy64">'+c+'<rt aria-hidden="true" data-tone="'+tone+'">'+[...(tone?p.slice(0,-1):p)].map(x=>'<i>'+x+'</i>').join('')+'</rt></ruby>'
  })
 }
 let free=null,bag=[],last=-1,enabled=false;
 const normalize=v=>v.normalize('NFC').replace(/[\s　]+/g,'');
 const plain=v=>v.replace(/[˙ˉˊˇˋ]/g,'');
 function matches(t,value){
  const v=normalize(value);
  if([t.a,...t.alias].includes(v))return true;
  if(!/^[ㄅ-ㄩˊˇˋˉ˙]+$/.test(v))return false;
  const phon=normalize(t.phon);
  if(!/[ˊˇˋ˙ˉ]/.test(v))return v===plain(phon);
  const variants=[t.phon];
  if(t.pic===52)variants.push('ㄆㄨˊ ˙ㄊㄠ');
  if(t.pic===113)variants.push('ㄏㄨˊ ㄌㄨㄛˊ ˙ㄅㄛ');
  return variants.some(v0=>{
   const parts=v0.split(' ').map(s=>s.replace(/^˙(.+)$/,'$1˙'));
   const entered=v.replace(/˙([ㄅ-ㄩ]+)$/,'$1˙');
   return entered===parts.join('')||entered===parts.map(s=>/[ˊˇˋ˙]$/.test(s)?s:s+'ˉ').join('')
  })
 }
 function deal(round){
  if(!bag.length){
   bag=mix(rows);if(bag.at(-1)[0]===last)bag.unshift(bag.pop())
  }
  const [pic,phon,names,x,y,z,extra]=bag.pop();last=pic;
  const tough=round&&(round.hard||round.world>=4&&g>=4);
  const clues=tough?[extra,x,y]:[x,y,z];
  const a=namesForPics[pic];
  return {riddle:true,pic,a,phon,alias:names.split(',').filter(Boolean),clues,why:tough?z:extra,
   chars:new Set(),used:round?round.cards:new Set(),shown:new Set(),free:!round,done:false}
 }
 function read(t,manual=false){
  play63(t.done?[t.ok?'答對了！':'答案是',t.a,t.why]:['猜猜我是誰？',...t.clues],manual)
 }
 function button(a,text,i='',theme=''){return action(a+'903',text,i,theme)}
 function map(){
  return '<label class="mix903"><input type="checkbox" data-act="toggle903" '+(enabled?'checked':'')+'><b>加入猜謎</b><span>每三題有一題猜謎</span></label>'
 }
 function change(el){
  enabled=el.checked;
  if(el.checked)play63(['每三題有一題猜謎。這一關有四張提示卡，每張可以用一次。'])
 }
 function open(t){
  const target=t.free?$('freeBox903'):$('question');
  const form='<div class="r903"><div class="puzzle903"><button data-act="hear903" aria-label="聽線索">'+icon('sound')+'</button><div class="lines903">'+t.clues.map((s,i)=>'<div><b>'+(i+1)+'</b>'+annotate(s)+'</div>').join('')+'</div><span class="pic903"></span></div>'+
   '<div class="slots903" aria-live="polite"></div>'+
   '<div class="entry903"><input id="guess903" type="text" maxlength="28" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="輸入中文或注音" aria-label="輸入謎底" enterkeyhint="done"><button data-act="keys903" aria-label="注音鍵盤">ㄅㄆ</button>'+button('submit','送出','','primary')+'</div>'+
   '<div class="hints903">'+labels.map((name,i)=>button('hint',name,i)).join('')+'</div></div>';
  if(!t.free)target.className='riddle903';
  target.innerHTML=(t.free?'':'<div class="ribbon">猜猜我是誰？</div>')+form;
  const input=$('guess903');
  if(t.free)target.querySelector('.r903').insertAdjacentHTML('beforeend','<button class="reveal903" data-act="reveal903">想不出來？看答案</button>');
  input.addEventListener('keydown',e=>{
   if(e.key!=='Enter')return;
   e.stopPropagation();
   if(!e.isComposing&&!e.repeat&&e.keyCode!==229){e.preventDefault();submit(t)}
  });
  input.addEventListener('input',()=>{if(t.retry){t.retry=false;hints(t)}});
  hints(t);read(t);
 }
 function hints(t){
  const left=t.a.length-t.chars.size;
  const line=document.querySelector('.slots903');
  const boxes=Array.from(t.a,(ch,i)=>'<b>'+(t.chars.has(i)?ch:'？')+'</b>').join('');
  line.innerHTML=(t.retry?'<em>再猜猜！</em>':'')+boxes+(t.shown.has(2)?'<span class="phon903">'+t.phon+'</span>':'');
  document.querySelector('.pic903').innerHTML=t.shown.has(3)?token(t.pic,'神祕黑影'):'';
  document.querySelectorAll('.hints903 button').forEach((el,i)=>{
   const used=t.used.has(i);
   el.disabled=used||t.shown.has(i)||i<2&&(left<=1||!i&&t.chars.has(0));
   el.classList.toggle('used903',used);
   el.textContent=(used?'✓ ':'')+labels[i]
  })
 }
 function help(t,i){
  if(t.done||t.shown.has(i)||t.used.has(i)||i<0||i>3)return;
  if(i<2){
   const options=Array.from(t.a,(_,j)=>j).filter(j=>!t.chars.has(j));
   if(options.length<2||!i&&t.chars.has(0))return;
   const index=i?choose(options):0;
   t.chars.add(index);play63(['第'+number64(index+1)+'個字是',t.a[index]])
  }
  if(!t.free)t.used.add(i);
  t.shown.add(i);t.retry=false;hints(t)
 }
 function result(t,ok,end=false,revived=false){
  t.done=true;t.ok=ok;
  const root=document.querySelector('.r903');
  root.classList.add('solved903');
  root.innerHTML='<div class="solution903">'+token(t.pic,t.a)+'<div><strong class="'+(ok?'yes903':'no903')+'">'+(ok?'答對了！':'答案是')+t.a+'</strong><div>'+t.phon+'</div></div><button data-act="hear903" aria-label="聽答案">'+icon('sound')+'</button></div><div class="why903">'+(revived?'滿血復活！':'')+annotate(t.why)+'。</div>'+
   (t.free?button('next','下一題 ›','','primary'):action('continue',end?'看結果':'下一題 ›','','primary'));

  if(t.free)read(t)
 }
 function submit(t){
  const input=$('guess903');if(!input||t.done||!t.free&&locked)return;
  voiceReady=true;
  const v=normalize(input.value);
  if(!v){document.querySelector('.slots903').textContent='先寫下你的答案吧！';t.retry=true;return}
  clearTimeout(toastTimer);$('toast').classList.remove('show');pop.querySelector('.notice')?.remove();
  const ok=matches(t,v);
  input.blur();
  if(!t.free)return answer(null,ok);
  sound(ok);
  if(ok)result(t,true);
  else{
   t.retry=true;hints(t);play63(['再猜猜，也可以用提示喔！']);
   input.select()
  }
 }
 function practice(){
  notebook75(4,'<div class="freeHeader903"><b>猜猜我是誰？</b><small>提示不限次數，答錯可以再試。</small></div><div id="freeBox903"></div>',action('close','完成','','primary'));
  free=deal(null);open(free)
 }
 function keyboard(){
  const input=$('guess903');if(!input)return;
  const pad=document.createElement('dialog');pad.className='keys903';
  pad.setAttribute('aria-label','注音鍵盤');
  pad.innerHTML='<output></output><div>'+[...'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦˊˇˋ˙'].map(c=>'<button>'+c+'</button>').join('')+'</div><footer><button>取消</button><button>退一格</button><button>填入</button></footer>';
  const display=pad.querySelector('output');display.textContent=input.value;
  pad.addEventListener('keydown',e=>e.stopPropagation());
  pad.addEventListener('click',e=>{
   if(e.target.tagName!=='BUTTON')return;
   const c=e.target.textContent;
   if(c==='填入'||c==='取消'){
    if(c==='填入'){input.value=display.textContent;input.dispatchEvent(new Event('input'))}
    pad.close()
   }else if(c==='退一格')display.textContent=display.textContent.slice(0,-1);
   else if(display.textContent.length<28)display.textContent+=c
  });
  pad.addEventListener('close',()=>pad.remove(),{once:true});
  document.body.append(pad);pad.showModal()
 }
 function act(a,i,el){
  if(a==='toggle903'){change(el);return true}
  if(pop.open&&$('freeBox903')&&!a.endsWith('903'))stopAudio();
  if(a==='free903'){practice();return true}
  if(!a.endsWith('903'))return false;
  const t=pop.open?free:q;
  if(!t?.riddle||!el.closest('.r903'))return true;
  if(a==='next903'&&t.free&&t.done){free=deal(null);open(free)}
  if(a==='reveal903'&&t.free&&!t.done)result(t,false);
  if(a==='hint903')help(t,i);
  if(a==='keys903')keyboard();
  if(a==='hear903')read(t,true);
  if(a==='submit903')submit(t);
  return true
 }
 function reset(){free=null;bag=[];last=-1;enabled=false}
 return {map,deal,act,open,result,read,matches,reset,get enabled(){return enabled}}
})();
