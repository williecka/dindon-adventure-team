'use strict';
// Sprite, Taiwan pronunciation, accepted names, three clues and a harder opening clue.
// IDs stay outside the six saved lesson banks. No typed answer is stored.
const riddles903=(()=>{
 const rows=[
 [44,'ㄒㄧㄤˋ','大象,小象','耳朵像大扇子','鼻子又長又靈活','能用鼻子吸水洗澡','腳印又大又圓'],
 [14,'ㄊㄨˋ ˙ㄗ','兔,小兔,小白兔','有一雙長耳朵','尾巴短短的','後腿一蹬跳得遠','門牙會一直長'],
 [39,'ㄑㄧㄥ ㄨㄚ','蛙,小青蛙','小時候是蝌蚪','愛在池邊跳','呱呱叫著捉小蟲','能用皮膚呼吸'],
 [109,'ㄔㄤˊ ㄐㄧㄥˇ ㄌㄨˋ','','身上有斑塊','脖子特別長','能吃到樹頂的葉子','舌頭能捲住樹葉'],
 [34,'ㄨ ㄍㄨㄟ','龜,小烏龜,陸龜','走路慢吞吞','背著硬硬的殼','遇到危險會縮頭','背甲是身體的一部分'],
 [10,'ㄧㄚ ˙ㄗ','鴨,小鴨,小鴨子','嘴巴扁扁的','腳趾間有蹼','嘎嘎叫著游水','羽毛能擋水'],
 [87,'ㄕ ˙ㄗ','獅,公獅,雄獅','我是大型貓科動物','吼聲很響亮','公的常有一圈鬃毛','常和同伴一起打獵'],
 [92,'ㄏㄨˇ','老虎,小老虎','身上有黑色條紋','我會游泳','額頭花紋像個王字','常獨自出來打獵'],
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
 const extraSounds=Object.fromEntries(('整ㄓㄥˇ 齊ㄑㄧˊ 品ㄆㄧㄣˇ 扇ㄕㄢˋ 洗ㄒㄧˇ 澡ㄗㄠˇ 印ㄧㄣˋ 蹬ㄉㄥ 膚ㄈㄨ 陸ㄌㄨˋ 路ㄌㄨˋ 吞ㄊㄨㄣ 嘎ㄍㄚ 雄ㄒㄩㄥˊ 型ㄒㄧㄥˊ 科ㄎㄜ 吼ㄏㄡˇ 響ㄒㄧㄤˇ 額ㄜˊ 王ㄨㄤˊ 獨ㄉㄨˊ 竹ㄓㄨˊ 握ㄨㄛˋ 非ㄈㄟ 洲ㄓㄡ 禮ㄌㄧˇ 密ㄇㄧˋ 逃ㄊㄠˊ 躍ㄩㄝˋ 微ㄨㄟˊ 笑ㄒㄧㄠˋ 舞ㄨˇ 告ㄍㄠˋ 訴ㄙㄨˋ 啃ㄎㄣˇ 鴞ㄒㄧㄠ 咕ㄍㄨ 話ㄏㄨㄚˋ 脆ㄘㄨㄟˋ 久ㄐㄧㄡˇ 褐ㄏㄜˊ 趴ㄆㄚ 謝ㄒㄧㄝˋ 叢ㄘㄨㄥˊ 酸ㄙㄨㄢ 沿ㄧㄢˊ 棚ㄆㄥˊ 鬍ㄏㄨˊ 鬚ㄒㄩ 般ㄅㄢ 爆ㄅㄠˋ 廂ㄒㄧㄤ 軌ㄍㄨㄟˇ 坐ㄗㄨㄛˋ 墊ㄉㄧㄢˋ 鏈ㄌㄧㄢˋ 客ㄎㄜˋ 翼ㄧˋ 載ㄗㄞˋ 場ㄔㄤˇ 吊ㄉㄧㄠˋ 梯ㄊㄧ 勤ㄑㄧㄣˊ 警ㄐㄧㄥˇ 笛ㄉㄧˊ 滅ㄇㄧㄝˋ 擔ㄉㄢ 急ㄐㄧˊ 病ㄅㄧㄥˋ 醫ㄧ 院ㄩㄢˋ 備ㄅㄟˋ 材ㄘㄞˊ 鈍ㄉㄨㄣˋ 削ㄒㄧㄠ 刃ㄖㄣˋ 紙ㄓˇ 膏ㄍㄠ 潔ㄐㄧㄝˊ 縫ㄈㄥˋ 帆ㄈㄢ 槳ㄐㄧㄤˇ 划ㄏㄨㄚˊ 河ㄏㄜˊ 視ㄕˋ 皺ㄓㄡˋ 蹦ㄅㄥˋ 撮ㄘㄨㄛˋ 鋒ㄈㄥ 爽ㄕㄨㄤˇ 奔ㄅㄣ 躲ㄉㄨㄛˇ 澳ㄠˋ 臟ㄗㄤˋ 核ㄏㄜˊ 酥ㄙㄨ 餡ㄒㄧㄢˋ 凍ㄉㄨㄥˋ 必ㄅㄧˋ 速ㄙㄨˋ 具ㄐㄩˋ 診ㄓㄣˇ 室ㄕˋ 棍ㄍㄨㄣˋ 布ㄅㄨˋ 越ㄩㄝˋ 髒ㄗㄤ 楚ㄔㄨˇ 摺ㄓㄜˊ 墩ㄉㄨㄣ 瞳ㄊㄨㄥˊ 興ㄒㄧㄥˋ 當ㄉㄤ 搜ㄙㄡ 嚼ㄐㄧㄠˊ 肚ㄉㄨˋ 腰ㄧㄠ 招ㄓㄠ 刨ㄅㄠˋ 屑ㄒㄧㄝˋ 茶ㄔㄚˊ 戚ㄑㄧ 煮ㄓㄨˇ 油ㄧㄡˊ 插ㄔㄚ 蠟ㄌㄚˋ 燭ㄓㄨˊ 烤ㄎㄠˇ 膨ㄆㄥˊ 脹ㄓㄤˋ 享ㄒㄧㄤˇ 怕ㄆㄚˋ 筒ㄊㄨㄥˇ 庫ㄎㄨˋ 淚ㄌㄟˋ 們ㄇㄣ˙ 炒ㄔㄠˇ 兜ㄉㄡ 牌ㄆㄞˊ 拉ㄌㄚ 顯ㄒㄧㄢˇ 碼ㄇㄚˇ 繩ㄕㄥˊ 湖ㄏㄨˊ 波ㄅㄛ 焰ㄧㄢˋ 衛ㄨㄟˋ 斗ㄉㄡˇ 專ㄓㄨㄢ 運ㄩㄣˋ 貨ㄏㄨㄛˋ 承ㄔㄥˊ 受ㄕㄡˋ 駕ㄐㄧㄚˋ 駛ㄕˇ 攜ㄒㄧ 臉ㄌㄧㄢˇ 繞ㄖㄠˋ 鎖ㄙㄨㄛˇ 封ㄈㄥ 頁ㄧㄝˋ 故ㄍㄨˋ 事ㄕˋ 側ㄘㄜˋ 館ㄍㄨㄢˇ 質ㄓˊ 抬ㄊㄞˊ 欣ㄒㄧㄣ 賞ㄕㄤˇ 坑ㄎㄥ 居ㄐㄩ 龍ㄌㄨㄥˊ 遺ㄧˊ 寡ㄍㄨㄚˇ 棵ㄎㄜ 哼ㄏㄥ 嘶ㄙ 鳴ㄇㄧㄥˊ 士ㄕˋ 兒ㄦˊ 東ㄉㄨㄥ 雄ㄒㄩㄥˊ 鄰ㄌㄧㄣˊ 性ㄒㄧㄥˋ 溫ㄨㄣ 蹄ㄊㄧˊ 瓣ㄅㄢˋ').split(' ').map(s=>[s[0],s.slice(1)]));
 for(const [c,p] of Object.entries(extraSounds))sounds64[c]??=p;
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
 // Keep the caption used for vocabulary lessons separate from the riddle answer.
 const shortNames={16:'船',44:'象',92:'虎'};
 const answerName=i=>shortNames[i]||namesForPics[i];
 const readings={16:['ㄒㄧㄠˇ ㄔㄨㄢˊ','ㄈㄢˊ ㄔㄨㄢˊ','ㄒㄧㄠˇ ㄈㄢˊ ㄔㄨㄢˊ'],44:['ㄉㄚˋ ㄒㄧㄤˋ','ㄒㄧㄠˇ ㄒㄧㄤˋ'],92:['ㄌㄠˇ ㄏㄨˇ']};
 let free=null;
 const normalize=v=>v.normalize('NFC').replace(/[\s　]+/g,'');
 const plain=v=>v.replace(/[˙ˉˊˇˋ]/g,'');
 function matches(t,value){
  const v=normalize(value);
  if([t.a,...t.alias].includes(v))return true;
  if(!/^[ㄅ-ㄩˊˇˋˉ˙]+$/.test(v))return false;
  const variants=[t.phon,...(readings[t.pic]||[])];
  if(!/[ˊˇˋ˙ˉ]/.test(v))return variants.some(x=>v===plain(normalize(x)));
  if(t.pic===52)variants.push('ㄆㄨˊ ˙ㄊㄠ');
  if(t.pic===113)variants.push('ㄏㄨˊ ㄌㄨㄛˊ ˙ㄅㄛ');
  return variants.some(v0=>{
   const parts=v0.split(' ').map(s=>s.replace(/^˙(.+)$/,'$1˙'));
   const entered=v.replace(/˙([ㄅ-ㄩ]+)$/,'$1˙');
   return entered===parts.join('')||entered===parts.map(s=>/[ˊˇˋ˙]$/.test(s)?s:s+'ˉ').join('')
  })
 }
 const more=[
 '皮膚厚又有皺紋|長鼻能捲起食物','常動著小鼻子|蹦蹦跳跳吃青草','我的後腿比前腿長|用長舌頭捕捉獵物','頭上有一對短角|喝水要張開長腿','嘴裡沒有牙齒|背甲上有花紋','蛋裡孵出小寶寶|用扁嘴在水中找食物','尾巴末端有一撮毛|我常出沒在草原','我有鋒利的爪子|每隻的黑紋都不同','我的耳朵是黑色的|住在涼爽的竹林裡','我也有馬蹄|成群奔跑躲開獅子','我住在澳洲|用跳的代替跑步','我會站直身體走路|我在海裡追魚','我的腕上有吸盤|我有三顆心臟','我有五對腳|能用大鉗子夾食物','我是海裡的哺乳類|常跟著同伴游泳','變成成蟲前會化蛹|吸蜜時伸開捲嘴','我家有六角形小房間|後腳能帶花粉','有的會等獵物上網|我沒有觸角','我有鋒利的門牙|跳過樹枝時用尾巴平衡','我的嘴像鉤子|有的會捉老鼠','我用鼻子找小蟲|刺是特別的毛','我的腳能抓住食物|我會用彎嘴咬開果殼',
 '有紅皮也有綠皮|果核裡有褐色的籽','果肉軟軟的|我的果皮可以一條條剝','身體大又多汁|我有厚厚的綠皮','我常被放在蛋糕上|形狀有點像愛心','臺灣有種酥餅用我做餡|葉子又長又尖','我長在藤上|我的汁能做成果凍','我的根常被切成絲|我的根從粗變細','果粒長在棒子上|我能做成濃湯',
 '有人在月臺等我|我能穿過山洞','我有兩個踏板|我靠人的雙腳前進','有輪子也有翅膀|我能飛到雲層上方','我也有尾翼|不必在跑道上加速','我會開到火場|車上帶著滅火工具','我常到急診室門口|有人在車裡幫忙急救','收起來像根棍子|我的布能擋雨','我穿著木頭外套|越削我就越短','握把一開一合|用我做紙花要小心手','我的頭可以擠上牙膏|我會在嘴裡來回動','鏡片髒了看不清楚|鏡腳可以摺起來','我在天空沒有橋墩|小水滴幫我上色'
 ];
 const categories=['全部','動物','食物','交通工具','生活與自然'],difficulty=['入門','挑戰','推理'];
 const extras=`5|ㄇㄠ|小貓,貓咪,小貓咪|1|走路輕輕的|有長長的鬍鬚|我會喵喵叫|舌頭有小倒鉤|腳底有肉球|暗處的瞳孔會變大
6|ㄍㄡˇ|狗狗,小狗,犬|1|鼻子很靈敏|高興常搖尾巴|我會汪汪叫|能學著帶人過馬路|我能當搜救好幫手|天熱常伸舌頭
24|ㄖㄨˇ ㄋㄧㄡˊ|牛,奶牛|1|愛吃青草|身上常有黑白花紋|能擠出牛奶|我會把草吐回嘴裡嚼|我會哞哞叫|我的蹄分成兩瓣
137|ㄍㄨㄚ ㄋㄧㄡˊ|小蝸牛|1|雨後常出來|背著螺旋房子|用肚子下面的足慢慢爬|眼睛在長觸角上|走過留下一條亮線|我沒有骨頭
146|ㄕㄜˊ|小蛇,蟒蛇|1|身體細細長長|我沒有腳|吐出的舌頭分成兩叉|能把獵物整隻吞下|長大會蛻皮|我的身體有鱗片
139|ㄇㄚˇ ㄧˇ|小螞蟻|1|常常排隊走|身體有六隻腳|我和同伴排隊搬糖|我靠氣味認路|我的腰很細|我用觸角和同伴打招呼
27|ㄋㄧㄥˊ ㄇㄥˊ|黃檸檬,綠檸檬|2|我有清香的外皮|可以切片泡水|黃皮或綠皮，果汁很酸|我的皮可以刨成屑|常被擠汁加入紅茶|和橘子是親戚
59|ㄐㄧ ㄉㄢˋ|蛋,生雞蛋|2|我有硬硬的薄殼|裡面有一團黃色的圓球|我是母雞生的|蛋白煮熟會變白|打破我能做蛋餅|我的殼有許多小孔
88|ㄉㄢˋ ㄍㄠ|生日蛋糕,小蛋糕|2|我鬆鬆軟軟的|我常穿奶油外套|生日會在我身上插蠟燭|烤的時候會膨脹|我能切成一塊塊分享|我常用蛋和麵粉做成
98|ㄅㄧㄥ ㄑㄧˊ ㄌㄧㄣˊ|冰淇淋,霜淇淋,冰激凌|2|我又冰又甜|我怕太陽曬|能挖成球放在甜筒上|我住在冷凍庫裡|我在室溫下會融化|我有香草和巧克力口味
129|ㄧㄤˊ ㄘㄨㄥ|洋蔥頭|2|我的身體圓圓的|一層包著一層|切我時常讓人流眼淚|人們吃我厚厚的葉片|炒熟會變甜|我的外皮薄得像紙
68|ㄧㄝˊ ˙ㄗ|椰|2|我長在高高的樹上|外面有粗粗的纖維|敲開硬殼能喝到汁|我能在海上漂流|裡面的果肉白白的|常在熱帶海邊看到我
9|ㄑㄧˋ ㄔㄜ|車子,轎車,小汽車,小轎車|3|有方向盤|我通常有四個輪子|全家能坐進我去兜風|我不用在軌道上跑|我有安全帶|我有前後車燈
54|ㄍㄨㄥ ㄔㄜ|公車,巴士,公共汽車,公車巴士|3|我能載很多人|乘客在站牌等我|快到站時可以按下車鈴|我有固定的行車路線|我有讓人站著握的拉環|前面顯示路線號碼
16|ㄔㄨㄢˊ|小船,帆船,小帆船,小舟,舟,划艇,船隻|3|我能載人過河|我會浮在水上|有的用槳，有的靠帆|靠岸會用繩子固定我|我能在湖面上移動|我前進時水面出現波紋
78|ㄏㄨㄛˇ ㄐㄧㄢˋ|太空火箭,運載火箭|3|我有尖尖的頭|倒數完我就出發|尾巴噴出火焰飛向太空|我能把衛星送上天|我可以分成好幾節|我靠噴出氣體往前進
85|ㄎㄚˇ ㄔㄜ|貨車,大卡車,大貨車|3|我在公路上跑|我後面有大大的車斗|我專門用來運送貨物|我的輪子能載重物|搬家時常需要我|我前面有駕駛座
100|ㄏㄨㄚˊ ㄅㄢˇ ㄔㄜ|小滑板車|3|我有把手|腳下有一塊長板|一腳踩板一腳蹬地|我不用踩踏板轉圈圈|我有小輪子|有些可以摺起來攜帶
61|ㄕˊ ㄓㄨㄥ|鐘,鐘錶,掛鐘,鬧鐘|4|我的臉上有數字|有長短不同的針|我告訴你現在幾點|長針繞一圈是一小時|我有時發出滴答聲|短針一天轉兩圈
114|ㄐㄧㄥˋ ˙ㄗ|鏡,穿衣鏡|4|我的表面很光滑|你笑我也笑|照著我能看到自己的臉|我會反射光線|洗手臺上方常有我|你退後我也退後
53|ㄧㄠˋ ˙ㄕ|門鑰匙|4|我小小的|身上有一排齒|我能插進鎖裡開門|我的形狀要和鎖配對|我常和同伴串在圈圈上|出門常把我放進口袋
7|ㄕㄨ|書本,圖書,故事書|4|我有封面|裡面一頁接一頁|打開我可以讀故事|我的側邊常印著名字|我常住在圖書館|我能用文字和圖畫說話
55|ㄕㄨˋ|大樹,樹木,小樹|4|我有許多葉子|小鳥在我身上築巢|我有粗粗的木質主幹|我的根從土裡吸水|我的枝條往外伸|有些同伴身上有年輪
86|ㄩㄝˋ ㄌㄧㄤˋ|月,月球|4|常在夜空看到我|看起來有時圓有時彎|中秋節大家抬頭欣賞我|我繞著地球轉|我的亮光來自太陽|我表面有許多圓坑`.split('\n').map(s=>s.split('|'));
 const group=i=>i>=42?+extras[i-42][3]:i<22?1:i<30?2:i<36?3:4;
 for(const [pic,phon,alias,cat,x,y,z,a,b,c] of extras){rows.push([Number(pic),phon,alias,x,y,z,a]);more.push(b+'|'+c)}
 function allFacts(){return rows.map((r,i)=>[r[0],r[1],...r.slice(3),...more[i].split('|')])}
 const chapters=['初見面','日常觀察','尋找特徵','祕密本領','辨別細節','推理小偵探','綜合解謎'];
 const plans=[[0,1,2],[1,4,2],[4,0,2],[3,1,2],[5,1,2],[5,0,2],[3,0,2],[4,5,2],[3,4,2],[3,5,2]];
 const lessons=['動物','食物','交通','生活','混合','首領'];
 let category=0,level=0,freeCount=0,recognition=null,permission=false;
 const path=()=>{const r=S.puzzles904??={stage:0,stars:{}};if(data.fullUnlock)r.stage=41;return r};
 function chooseRow(cat){
  const ids=rows.map((_,i)=>i).filter(i=>!cat||group(i)===cat);
  const lastSeen=history904.filter(i=>ids.includes(i)).slice(0,ids.length-1);
  const choices=ids.filter(i=>!lastSeen.includes(i));
  const id=choose(choices);history904=[id,...history904.filter(i=>i!==id)].slice(0,rows.length-1);return id
 }
 let history904=[];
 function deal(round){
  const step=round?round.stage%6:0,w=round?round.world:level*3;
  const cat=round?(step<4?step+1:0):category;
  const k=chooseRow(cat),[pic,phon,names,x,y,z,extra]=rows[k];
  const facts=[x,y,z,extra,...more[k].split('|')];
  const tier=round?Math.min(9,w+(round.hard?2:0)+(step===5?1:0)):w+Math.floor(Math.random()*(level===2?4:3));
  const plan=plans[tier];
  const clues=plan.map(i=>facts[i]);
  const a=answerName(pic);
  const siblings=rows.filter((_,i)=>i!==k&&(tier<2||group(k)===group(i))).map(r=>r[0]);
  const near=[[44,109,112,128],[14,124,126,24],[39,34,137,146],[10,130,133,134],[87,92,106,5,6],[141,140,144],[135,136,138,139],[0,1,22,17,42,52,27,68],[113,122,129],[59,88,98],[9,54,95,90,85],[49,70,78],[26,62,16,100],[94,18,108,99,53],[72,61,114],[55,86,101]].find(ids=>ids.includes(pic));
  const pics=mix([pic,...mix(tier>=5&&near?near.filter(i=>i!==pic):siblings).slice(0,2)]);
  return {riddle:true,pic,a,phon,alias:names.split(',').filter(Boolean),clues,why:facts.find((_,i)=>!plan.includes(i)),pics,tier,k,
   chars:new Set(),used:round?round.cards:new Set(),shown:new Set(),free:!round,done:false,which:0}
 }
 function read(t,manual=false){
  if(t.done)return play63([t.ok?'答對了！':'答案是',t.a,t.why],manual);
  const parts=[t.clues[t.which]];

  play63(parts,manual)
 }
 function button(a,text,i='',theme=''){return action(a+'903',text,i,theme)}
 // Keep the extra course out of the six-subject index used for review and old saves.
 function resume(){
  const r=path();
  return Number.isInteger(r.pick)&&r.pick>=0&&r.pick<=r.stage?r.pick:r.stage
 }
 function remember(step){
  const r=path();
  const pick=step<=r.stage&&step!==r.stage?step:undefined;
  if(r.selected===true&&r.pick===pick)return;
  r.selected=true;
  if(pick==null)delete r.pick;else r.pick=pick;
  refreshCourse906();save()
 }
 function trail(w,step){
  const r=path();if(w==null){step=resume();w=Math.floor(step/6)}step??=Math.min(w*6+5,Math.max(w*6,r.stage));
  worldChoice=w;stepChoice=step;remember(step);
  const rooms=Array.from({length:6},(_,i)=>{
   const n=w*6+i;
   return button('room',stageName(n).split('　')[0]+'<span class="skill68">'+lessons[i]+'</span><small>'+(n>r.stage?icon('lock'):starRow(r.stars[n]||0))+'</small>',n,n===step?'selected':'').replace('<button','<button '+(n>r.stage?'disabled':''))
  }).join('');
  panel('猜謎冒險',mapHead905(r,w,chapters[w],true)+'<div class="tabs">'+worlds.map((_,i)=>button('zone',i+1,i,i===w?'selected':'')).join('')+'</div><div class="land" style="background-image:url('+worlds[w][1]+'.webp)">第 '+(w+1)+ ' 章 · '+worlds[w][0]+'</div><p class="mission">'+['聽外形和叫聲，找熟悉的朋友。','用日常看到的樣子猜一猜。','把兩個特徵放在一起想。','先聽一個隱藏的小祕密。','小心！三張圖會更像。','先聽不常注意到的小細節。','從兩個隱藏特徵推理，再聽關鍵提示。'][w]+'</p><div class="stages">'+rooms+'</div><p class="mission">四張提示卡每場各用一次。'+(S.hard?'進階線索較難，金幣加倍。':'猜到就能答。')+'</p><div class="bottomActions launchRow">'+button('tough',S.hard?'進階模式':'一般模式','',S.hard?'expert':'standard')+(step<=r.stage?button('begin','出發冒險','','primary depart'):button('trail','回到可玩關卡','','primary'))+'</div>')
 }
 function clue(t){
  const node=document.querySelector('.lines903');
  for(let i=node.childElementCount;i<=t.which;i++){
   const row=document.createElement('div');
   row.innerHTML='<button data-act="hear903" data-i="'+i+'" aria-label="重聽第 '+(i+1)+' 條線索">'+(i+1)+'</button><span>'+annotate(t.clues[i])+'</span>';
   node.append(row)
  }
  const move=document.querySelector('[data-act=clue903]');
  move.innerHTML=t.which===t.clues.length-1?icon('sound')+'重聽':'下一條 ›';
  move.setAttribute('aria-label',t.which===t.clues.length-1?'重聽全部線索':'下一條線索');
  document.querySelector('.num904').textContent=(t.which+1)+'/'+t.clues.length
 }
 const micSvg='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="13" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/></svg>';
 function answerCells(t){
  return Array.from(t.a,(ch,i)=>'<b>'+(t.done||t.chars.has(i)?ch:'？')+'</b>').join('')
 }
 function lengthBadge(t){
  return '<span class="length906">'+Array.from(t.a).length+' 個字</span><span class="cells908" aria-live="polite">'+answerCells(t)+'</span>'
 }
 function open(t){
  stopMic();
  const target=t.free?$('freeBox903'):$('question');
  const form='<div class="r903"><div class="puzzle903"><div class="lines903" aria-live="polite"></div></div>'+
   '<div class="answerLine905"><div class="slots903" aria-live="polite"></div></div>'+
   '<div class="entry903"><input id="guess903" type="text" maxlength="28" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="國字或注音" aria-label="輸入謎底" enterkeyhint="done"><button data-act="keys903" aria-label="注音鍵盤">ㄅㄆ</button>'+button('submit','送出','','primary')+'</div>'+
   '<div class="hints903">'+labels.map((name,i)=>button('hint',name,i)).join('')+'</div></div>';
  if(!t.free)target.className=g<2?'riddle903 pictureMode903':'riddle903';
  target.innerHTML=(t.free?'':'<div class="ribbon">猜猜我是誰？'+lengthBadge(t)+'</div>')+form;
  const root=target.querySelector('.r903');
  root.querySelector('.puzzle903').insertAdjacentHTML('beforeend',
   '<div class="moves904"><span class="num904"></span>'+button('clue','下一條')+
   button('mic',micSvg+'說答案').replace('<button','<button aria-label="語音輸入"')+'</div>');
  if(g<2)root.querySelector('.moves904').insertAdjacentHTML('beforeend',button('pics','看圖'));
  if(t.free)root.insertAdjacentHTML('beforeend','<button class="reveal903" data-act="reveal903">想不出來？看答案</button>');
  const input=$('guess903');
  input.addEventListener('keydown',e=>{
   e.stopPropagation();if(e.key==='Enter'&&!e.isComposing&&!e.repeat&&e.keyCode!==229){e.preventDefault();submit(t)}
  });
  input.addEventListener('input',()=>{t.retry=false;hints(t)});
  clue(t);hints(t);read(t)
 }
 function pictures904(t){
  stopMic();stopAudio();
  const row=document.querySelector('.entry903'),key=document.querySelector('[data-act=pics903]');
  const show=row.hidden=!row.hidden;t.retry=false;hints(t);
  key.textContent=show?'打字':'看圖';
  if(show){
   row.insertAdjacentHTML('afterend','<div class="pics904">'+t.pics.map((id,i)=>button('photo',token(id,answerName(id)),i)).join('')+'</div>');
   play63(['選出謎底',...t.pics.map(answerName)]);
  }else document.querySelector('.pics904')?.remove()
 }
 function stopMic(){
  const r=recognition;recognition=null;
  if(r)try{r.abort()}catch{}
  const btn=document.querySelector('[data-act=mic903]');if(btn)btn.innerHTML=micSvg+'說答案'
 }
 function mic(t){
  const input=$('guess903'),line=document.querySelector('.slots903');
  if(recognition){stopMic();hints(t);return}
  stopAudio();
  const Engine=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Engine){line.textContent=g<2?'請改用看圖或打字':'請用打字或鍵盤麥克風';return}
  if(!permission){
   if(!confirm('請家長確認是否使用麥克風。瀏覽器可能把聲音交給語音服務辨識。遊戲不保存錄音或逐字稿。這次要開啟嗎？'))return;
   permission=true
  }
  if(document.querySelector('.entry903').hidden)pictures904(t);
  const active=()=>!$('parentTimer').open&&!t.done&&input.isConnected&&(!t.free||pop.open);
  try{
   const r=recognition=new Engine();r.lang='zh-TW';r.continuous=false;r.interimResults=false;
   let heard=false;
   line.textContent='請說出答案…';document.querySelector('[data-act=mic903]').textContent='停止';
   r.onresult=e=>{
    if(recognition!==r||!active())return;
    const text=e.results[0][0].transcript.trim().replace(/[。！？，,.!?]+$/,'').replace(/^(答案是|我猜是|我猜|是)/,'');
    if(!text)return;
    heard=true;input.value=text.slice(0,28);line.textContent='聽對了嗎？按送出';stopMic()
   };
   r.onerror=r.onend=()=>{
    if(recognition!==r)return;
    if(!heard&&active())line.textContent=g<2?'沒聽到，試試看圖':'請再說一次或打字';
    stopMic()
   };
   r.start()
  }catch{stopMic();line.textContent='語音無法使用，請打字'}
 }
 function fragment(t){
  const parts=t.phon.replace(/[˙ˊˇˋ]/g,'').split(' ');
  const vowel=parts.findIndex(x=>x.length>1&&/[ㄚ-ㄦ]$/.test(x));
  if(vowel>=0&&t.tier>=4)return '第'+(vowel+1)+'字韻母 '+parts[vowel].at(-1);
  const pos=parts.findIndex(x=>x.length>1&&/^[ㄅ-ㄙ]/.test(x));
  if(pos>=0)return '第'+(pos+1)+'字聲母 '+parts[pos][0];
  const i=parts.findIndex(x=>x.length>1);return i<0?'第1字聲母 '+parts[0][0]:'第'+(i+1)+'字韻母 '+parts[i].at(-1)
 }
 function hints(t){
  const left=t.a.length-t.chars.size;
  const line=document.querySelector('.slots903');
  line.closest(t.free?'.stage904':'#question').querySelector('.cells908').innerHTML=answerCells(t);
  line.innerHTML=(t.retry?'<em>再猜猜！</em>':'')+(t.shown.has(2)?'<span class="phon903">'+fragment(t)+'</span>':'');

  document.querySelectorAll('.hints903 button').forEach((el,i)=>{
   const used=t.used.has(i);
   if(i===3&&t.shown.has(3)){
    el.disabled=false;el.classList.add('used903');
    el.setAttribute('aria-label','再看黑影');
    if(!el.firstElementChild)el.innerHTML='<span class="pic903">'+token(t.pic,'神祕黑影')+'</span>再看';
    return
   }
   el.disabled=used||t.shown.has(i)||i<2&&(left<=1||!i&&t.chars.has(0));
   el.classList.toggle('used903',used);
   el.textContent=(used?'✓ ':'')+labels[i]
  })
 }
 function shadow(t){
  const card=document.createElement('dialog');
  card.className='shadow906';
  card.setAttribute('aria-label','黑影提示');
  card.innerHTML='<h3>猜猜我是誰？'+lengthBadge(t)+'</h3><div>'+token(t.pic,'神祕黑影')+'</div>'+button('back','回去猜','','primary');
  const dismiss=()=>card.close();
  card.querySelector('button').onclick=dismiss;
  card.onclick=e=>{if(e.target===card||e.target.closest('.token'))dismiss()};
  card.onclose=()=>card.remove();
  $('guess903').closest('.r903').prepend(card);
  card.showModal()
 }
 function help(t,i){
  if(i===3&&t.shown.has(3))return shadow(t);
  if(t.done||t.shown.has(i)||t.used.has(i)||i<0||i>3)return;
  if(i<2){
   const options=Array.from(t.a,(_,j)=>j).filter(j=>!t.chars.has(j));
   if(options.length<2||!i&&t.chars.has(0))return;
   const index=i?choose(options):0;
   t.chars.add(index);play63(['第'+number64(index+1)+'個字是',t.a[index]])
  }
  if(!t.free)t.used.add(i);
  t.shown.add(i);t.retry=false;hints(t);
  if(i===3)shadow(t)
 }
 function result(t,ok,end=false,revived=false){
  stopMic();t.done=true;t.ok=ok;
  const root=document.querySelector('.r903');
  root.closest(t.free?'.stage904':'#question').querySelector('.cells908').innerHTML=answerCells(t);
  root.classList.add('solved903');
  root.innerHTML='<div class="solution903">'+token(t.pic,t.a)+'<div><strong class="'+(ok?'yes903':'no903')+'">'+(ok?'答對了！':'答案是')+t.a+'</strong><div>'+t.phon+'</div></div><button data-act="hear903" aria-label="聽答案">'+icon('sound')+'</button></div><div class="why903">'+(revived?'滿血復活！':'')+annotate(t.why)+'。</div>'+
   (t.free?button('next','下一題 ›','','primary'):action('continue',end?'看結果':'下一題 ›','','primary'));

  if(t.free){document.querySelector('[data-act=skip903]')?.remove();read(t)}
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
   if(!input.closest('[hidden]'))input.select()
  }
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
 function practice(){
  stopMic();stopAudio();
  const choices=(names,value,event)=>names.map((n,i)=>button(event,n,i,value===i?'selected':'').replace('<button','<button aria-pressed="'+(value===i)+'"')).join('');
  notebook75(4,'<section class="pick904"><h3>想猜哪一類？</h3><div>'+choices(categories,category,'cat')+'</div><h3>選擇難度</h3><div>'+choices(difficulty,level,'diff')+'</div><p>'+['從外形或動作找答案。','從習性和用途猜猜看。','先聽比較難發現的細節。'][level]+'</p><small>提示不限次，猜錯可以再試。</small></section>',button('go','開始猜謎','','primary'))
 }
 function enter(){
  freeCount++;free=deal(null);
  panel('自由猜謎','<section class="stage904"><div class="header904">'+categories[category]+' · '+difficulty[level]+'　　第 '+freeCount+' 題 '+lengthBadge(free)+'</div><div id="freeBox903"></div><div class="bottomActions">'+button('free','重選類別')+button('skip','換一題')+'</div></section>');
  open(free)
 }
 function act(a,i,el){
  if(a!=='mic903'&&recognition)stopMic();
  if(pop.open&&$('freeBox903')&&!a.endsWith('903'))stopAudio();
  if(a==='cancelGrade903'){trail(worldChoice,stepChoice);return true}
  if(a==='mapVoice903'){play63(['猜謎',chapters[worldChoice],lessons[stepChoice%6],stepChoice<=path().stage?'按出發冒險，開始挑戰。':'先通過前面的關卡。'],true);return true}
  if(a==='trail903'){if(b?.finished)home();trail();return true}
  if(a==='zone903'){trail(i);return true}
  if(a==='room903'){trail(worldChoice,i);return true}
  if(a==='tough903'){S.hard=!S.hard;save();trail(worldChoice,stepChoice);return true}
  if(a==='begin903'||a==='again903'){
   const stage=a==='begin903'?stepChoice:i;
   if(stage<=path().stage)start(stage,'quest',[],true);
   return true
  }
  if(a==='cat903')category=i;
  if(a==='diff903')level=i;
  if(['free903','cat903','diff903'].includes(a)){practice();return true}
  if(a==='go903'){freeCount=0;enter();return true}
  if(a==='skip903'){enter();return true}
  if(!a.endsWith('903'))return false;
  const t=pop.open?free:q;
  if(!t?.riddle||!el.closest('.r903'))return true;
  if(a==='hear903'){if(t.done)read(t,true);else if(i<=t.which)play63([t.clues[i]],true);return true}
  if(a==='next903'&&t.free&&t.done){enter();return true}
  if(t.done)return true;
  if(a==='mic903')mic(t);
  if(a==='pics903')pictures904(t);
  if(a==='photo903'){$('guess903').value=answerName(t.pics[i]);submit(t)}
  if(a==='clue903'){
   if(t.which===t.clues.length-1)play63(document.querySelector('.pics904')?[...t.clues,...t.pics.map(answerName)]:t.clues.slice(),true);
   else {t.which++;clue(t);read(t)}
  }
  if(a==='reveal903'&&t.free)result(t,false);
  if(a==='hint903')help(t,i);
  if(a==='keys903')keyboard();
  if(a==='submit903')submit(t);
  return true
 }
 function reset(){stopMic();permission=false;free=null;history904=[];category=level=0}
 if(document.getElementById('parentTimer'))new MutationObserver(()=>{if($('parentTimer').open)stopMic()}).observe(document.getElementById('parentTimer'),{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMic()});
 return {answerName,deal,act,open,result,read,matches,reset,stopMic,trail,path,resume,remember,fragment,allFacts}
})();

