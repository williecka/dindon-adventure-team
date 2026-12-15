'use strict';
// X + subject + seed keeps review questions tied to their original difficulty.
const challenges=[
 ['聽力辨別相似事物','看圖找字首','單字補字母','看圖拼字','讀句子找線索','讀句子推理','過去式與時間推理','多步驟閱讀推理'],
 ['分類數一數','找出缺少的數','兩步驟加減','乘法加減應用','先分組再計算','面積與周長應用','分數與剩餘量','折扣與百分率'],
 ['三種圖案輪流','圖案中間少了什麼','找出重複單元','交替加法','交替加減','遞增的間隔','倍數與變化','反推起點'],
 ['進階點畫','4 × 4 點畫','密集圖案','5 × 5 拼圖','翻轉圖形','上下鏡像','旋轉圖形','轉動後再翻轉'],
 ['兩個線索猜一猜','生活中的自然','觀察與分類','動植物推理','生活科學實驗','光電與聲音實驗','生態與地球推理','設計實驗與判讀']
];
function expert(id,j){
 const s=+id[1],n=+id.slice(2),count=j<2?3:4;
 const make=(prompt,a,wrong,why,label,sequence)=>({
  id,prompt,a,choices:mix([a,...wrong.slice(0,count-1)]),why,label,sequence,
  topic:prompt+(sequence?' '+describe(sequence.join(' ')):''),zh:true,expert:true
 });
 function number(prompt,ans,why,label='想一想，算一算',sequence){
 const others=mix([-1,1,2,-2,3,-3,4].map(x=>x+ans).filter(x=>x>=0)).map(String);
 return make(prompt,String(ans),others,why,label,sequence)
 }
 const a=n%7+2,b=Math.floor(n/3)%5+2,c=n%3+1;
 if(s===0){
 if(j===0){
 const group=[[5,6,14,10],[0,1,8,12,17],[3,13,23,28],[4,11,15,20,25],[2,9,16,21,26]][n%5];
 const index=group[(Math.floor(n/5)+1)%group.length],word=cards[index][0];
 const t=build('p'+index,j);
 t.choices=mix([word,...mix(group.filter(k=>k!==index)).slice(0,2).map(k=>cards[k][0])]);
 t.choicePics=Object.fromEntries(t.choices.map(w=>[w,cards.find(k=>k[0]===w)[2]]));
 return {...t,id,expert:true,label:'仔細聽，找出圖片'}
 }
 if(j<=3){
 const list=pool(j).filter(r=>r[2]&&!r[0].includes(' ')&&r[0].length>=3);
 const [word,zh,pic]=list[(n*11+3+Math.floor(n/list.length))%list.length];
 const p=j===1?0:j===2?Math.max(1,word.search(/[aeiou]/)):1+n%(word.length-2);
 const len=j===3&&word.length>=5?2:1,ans=word.slice(p,p+len);
 const wrong=mix([...'aeioustrlp'].filter(k=>k!==ans[0]).map(k=>k+ans.slice(1)));
 const prompt=j===1?'':word.slice(0,p)+'＿'.repeat(len)+word.slice(p+len);
 return {id,prompt,photo:pic,voice:word,full:word,word,zhWord:zh,a:ans,choices:mix([ans,...wrong.slice(0,count-1)]),why:word+' ＝ '+zh,label:j===1?'看圖，選出英文字首':'看圖，補上缺少的字母',topic:word+' '+zh+'（名詞）',expert:true}
 }
 const [prompt,answer,x,y,z,why]=reading[j-4][n%10];
 return {id,prompt,a:answer,choices:mix([answer,x,y,z]),why,label:'讀句子，找線索',voice:prompt,full:prompt.includes('___')?prompt.replace('___',answer):prompt+' '+answer,topic:prompt,expert:true}
 }
 if(s===1){
 if(!j){
 const all=['🍎','🍓','🍏'],v=all[n%3],u=all[(n+1)%3],m=1+n%4;
 const seq=Array.from({length:m+2},(_,i)=>i===1||i===m+1?u:v);
 const noun=['紅蘋果','草莓','青蘋果'][n%3];
 return number('只數'+noun+'，有幾顆？',m,'找到 '+m+' 顆'+noun+'。','分類數一數',seq)
 }
 if(j===1)return number('有 '+b+' 顆糖，再拿幾顆就有 '+(b+c)+' 顆？',c,`${b+c} 減 ${b}，還差 ${c} 顆。`);
 if(j===2)return number(`原有 ${a+4} 顆球，送出 ${b} 顆，又拿到 ${c} 顆。現在有幾顆？`,a+4-b+c,`${a+4} − ${b} ＋ ${c} ＝ ${a+4-b+c}。`);
 if(j===3)return number(`有 ${a} 包餅乾，每包 ${b} 片。吃了 ${c} 片，剩幾片？`,a*b-c,`先算 ${a} × ${b}，再減 ${c}，剩 ${a*b-c} 片。`);
 if(j===4)return number(`${a*b} 顆球平分成 ${b} 袋，每袋再加 ${c} 顆。一袋有幾顆？`,a+c,`${a*b} ÷ ${b} ＋ ${c} ＝ ${a+c}。`);
 if(j===5)return number(`長方形周長 ${2*(a+2*b)} 公分，寬 ${b} 公分。面積幾平方公分？`,(a+b)*b,`長是 ${a+2*b} − ${b} ＝ ${a+b}，面積是 ${a+b} × ${b}。`);
 if(j===6)return number(`一本書有 ${a*(b+c)} 頁，已讀全書的 ${c}/${b+c}，還剩幾頁？`,a*b,`每份 ${a} 頁，還有 ${b} 份，共 ${a*b} 頁。`);
 const cost=(a+1)*100,rate=9-n%3,paid=cost*rate*9/100;
 return number(`原價 ${cost} 元，先打${['七','八','九'][rate-7]}折，再打九折。最後付幾元？`,paid,`先付原價的 ${rate*10}%，再乘 0.9，得 ${paid} 元。`)
 }
 if(s===2){
 if(j<3){
 const tiles=['🟠','🟦','⭐','🍏','❤️','🌷','🐸','🐙','🌙'],[x,y,z,w]=[0,2,4,6].map(k=>tiles[(n+k)%tiles.length]);
 const cycle=j===0?[x,y,z]:j===1?[x,y,x]:n%2?[x,y,y,z]:[x,x,y,z];
 const seq=cycle.concat(cycle),hole=cycle.length+n%cycle.length,ans=seq[hole];
 seq[hole]='？';
 return make('問號要放哪個圖案？',ans,[x,y,z,w].filter(k=>k!==ans),'重複排「'+describe(cycle.join('、'))+'」。','補上圖案',seq)
 }
 if(j===7){
 const t=(a+b)*c+2;
 return number(`神祕數加 ${b}，乘 ${c}，再加 2，得到 ${t}。神祕數是多少？`,a,`倒著算，(${t} − 2) ÷ ${c} − ${b} ＝ ${a}。`,'倒著想一想')
 }
 let seq=[a+4],d=b+3;
 for(let k=0;k<5;k++)seq.push(j===6?seq[k]*2+c:seq[k]+(j===5?b+k:k%2?(j===4?-c:c):d));
 const answer=seq.pop();
 return number(seq.join('、')+'、？',answer,j===6?'每次先乘 2，再加 '+c+'。':j===5?'從加 '+b+' 開始，每次多加 1。':'輪流加 '+d+' 和'+(j===4?'減 ':'加 ')+c+'。','找規律，下一個數是？')
 }
 if(s===3){
 const size=[3,4,4,5,5,5,6,6][j],mode=j<=3?'照著畫':j===4?'左右鏡像':j===5?'上下鏡像':j===6?'向右轉 90°':'向右轉 90° 再左右翻轉';
 let seed=3721*(n+47)+j,model=Array(size*size).fill(false);
 const order=model.map((_,i)=>i);
 for(let k=0;k<Math.floor(size*size*.45);k++){seed=seed*48271%2147483647;model[order.splice(seed%order.length,1)[0]]=true}
 const target=model.map((v,i)=>{const x=i%size,y=Math.floor(i/size);return j<4?v:model[[y*size+size-1-x,(size-1-y)*size+x,(size-1-x)*size+y,x*size+y][j-4]]});
 return {...drawingTask(id,n,j),id,model,target,size,mode,topic:'進階 '+mode+' · 圖案 '+(n+1),expert:true}
 }
 const [prompt,ans,...rest]=science[j][n%10],why=rest.pop();
 return make(prompt,ans,rest,why,'觀察與推理')
}
const groups=rows=>rows.map(str=>str.trim().split('\n').map(line=>line.trim().split('|')));
const reading=groups([
`I have a long neck. I eat leaves high up. What am I?|A giraffe.|A frog.|A pig.|A duck.|long neck 是長脖子，長頸鹿吃樹上的葉子。
My feet are wet. I need dry ___.|socks|caps|books|plates|腳濕了，需要乾襪子。
It is hot. I need a cold drink. What do I want?|Water.|Rice.|Bread.|Cheese.|drink 指飲料，這裡選水。
Wudi can swim but cannot fly. What can he do?|Swim.|Fly.|Both.|Neither.|can 表示會，cannot 表示不會。
Faya has a red hat and a blue bag. What is blue?|The bag.|The hat.|Her shoes.|Her coat.|blue 修飾 bag。
I can see stars. It is dark. When is it?|At night.|At noon.|At lunch.|At sunrise.|dark 和 stars 提示是晚上。
These are my books. They ___ on my desk.|are|is|am|be|They 代替複數的 books。
My mom has a son. He is my only sibling. Who is he?|My brother.|My father.|My uncle.|My cousin.|媽媽的兒子是我的兄弟。
I use these to see. I close them when I sleep. What are they?|My eyes.|My ears.|My hands.|My feet.|睡覺時會閉上眼睛，eyes 是眼睛。
The cat is under the bed. What is above the cat?|The bed.|The cat.|The sky only.|The floor.|under 是在下方，床在貓的上面。`,
`I go to bed at nine and get up at six. How long do I sleep at night?|Nine hours.|Six hours.|Three hours.|Twelve hours.|晚上九點到午夜三小時，再加六小時。
It is Friday. The shop closes tomorrow. When does it close?|Saturday.|Sunday.|Monday.|Thursday.|星期五的隔天是星期六。
We are at the bus stop. We are waiting ___ the bus.|for|to|in|from|等候某物用 wait for。
Mom is cooking. Dad is reading. Who is in the kitchen cooking?|Mom.|Dad.|Both.|Neither.|cooking 是正在煮飯。
The red box is inside the blue box. Which box holds the other?|The blue one.|The red one.|Both.|Neither.|inside 指在裡面，外盒是藍色的。
My brother usually walks, but today he is ___ a bike.|riding|rides|rode|ride|is 後接動詞的 ing 形式表示正在進行。
My house is between the bank and the park. What is in the middle?|My house.|The park.|The bank.|A school.|between 表示在兩者之間。
We need to catch a train. Where should we go?|The station.|The library.|The market.|The park.|搭火車要去車站。
I eat after school and before bed. Which meal is it?|Dinner.|Breakfast.|Lunch.|Brunch.|放學後、睡前吃的是晚餐。
Sue arrives at ten. I arrive an hour earlier. When do I arrive?|At nine.|At ten.|At eleven.|At eight.|earlier 是更早，十點往前一小時是九點。`,
`We missed the bus yesterday, so we ___ to school.|walked|walking|walks|walk|yesterday 提醒要用過去式。
The game ended at four. It lasted 90 minutes. When did it start?|At 2:30.|At 3:30.|At 5:30.|At 3:00.|四點往前推一小時三十分。
Ben was faster than Kim but slower than Sue. Who won the race?|Sue.|Ben.|Kim.|All three.|Sue 比 Ben 快，Ben 比 Kim 快。
It rained all night. Why was the playground wet?|It rained.|It was sunny.|It was dry.|It was windy.|整晚下雨，操場才會濕。
My dog did not ___ the ball I threw yesterday.|catch|caught|catches|catching|did not 後面接原形動詞。
Tom paid $12 for three equal-priced tickets. How much was each?|$4.|$3.|$6.|$9.|三張同價票共十二元，每張四元。
The island was ___ than we expected.|smaller|smallest|small|the smallest|than 表示比較級。
We left before noon but arrived after noon. When could we arrive?|1 p.m.|11 a.m.|10 a.m.|Noon.|after noon 是中午十二點之後。
Last Monday we ___ two new trees in our garden.|planted|plant|plants|planting|上週一要用過去式 planted。
Sue lost her key. I found it under a chair. What did I find?|A key.|A chair.|A bag.|A map.|it 指前一句的 key。`,
`If the bus leaves at 8:20 and takes 45 minutes, when will it arrive?|9:05.|9:15.|8:55.|8:45.|八點二十分加四十五分鐘是九點零五分。
I had packed my bag before the phone rang. What happened first?|I packed.|It rang.|I answered.|I unpacked.|before 表示在電話響之前已收好包。
The trail was closed, so we took a longer route. Why did we change routes?|It was closed.|We got lost.|We were late.|It was short.|原來的步道關閉了，所以必須改道。
We will plant trees unless it rains. What will we do if it stays dry?|Plant trees.|Stay home.|Buy water.|Cancel plans.|unless 表示除非，沒下雨就會種樹。
The book costs $30. I saved $6 a week for four weeks. How much more do I need?|$6.|$4.|$12.|$24.|先算六乘四等於二十四，還差六元。
Neither the map nor the keys ___ in my bag now.|are|is|am|was|動詞和較近的複數主詞 keys 一致。
Sue has lived here since 2020. It is now 2025. About how many years is that?|Five.|Four.|Six.|Twenty.|從二〇二〇年到二〇二五年約五年。
Even though it was windy, the boat sailed. What happened?|It sailed.|It sank.|It stayed.|It was sold.|even though 表示雖然，船仍出航了。
Ben turned off the tap while brushing. What did he save?|Water.|Paper.|Fuel.|Food.|tap 是水龍頭，關掉可以節水。
After the show, we ate. Before the show, we swam. What was last?|Eating.|Swimming.|The show.|A race.|先游泳，再看表演，最後才吃飯。`
]);
const science=groups([
`我有長耳朵，喜歡蹦蹦跳。猜猜我是誰？|🐰|🐱|🐢|兔子的長耳朵和後腿很醒目。
我小時候是蝌蚪，長大會跳。猜猜我是誰？|🐸|🐟|🐥|蝌蚪長出四條腿，變成青蛙。
我背著硬殼，有四隻腳。猜猜我是誰？|🐢|🐌|🐘|烏龜有四隻腳，蝸牛沒有。
閉上眼睛，還能用什麼聽到腳步聲？|👂|👀|👃|看不見也能用耳朵聽。
誰從蛋裡出來，有絨毛，會啾啾叫？|🐥|🐟|🐢|小雞有絨毛，魚和烏龜沒有。
誰住在水裡，有魚鰭，用鰓呼吸？|🐟|🐬|🐋|海豚和鯨魚要用肺呼吸。
誰有翅膀，會飛，還會釀蜜？|🐝|🐦|🦋|蜜蜂把花蜜帶回蜂巢釀蜜。
看不到花，還可以用什麼找到花香？|👃|👀|🦶|鼻子能聞出香味。
白天躲進樹蔭，是為了擋住誰的光？|☀️|🌙|⭐|樹葉可以遮住陽光。
誰會爬，背著圓殼，沒有四隻腳？|🐌|🐢|🐇|蝸牛靠腹足滑行，背著螺旋殼。`,
`水放進冷凍庫一整夜，可能變成什麼？|🧊|🧂|🍬|水夠冷會結成冰。
小苗的土很乾，葉子垂下來，先補什麼？|💧|🧂|🍲|根可以吸收土裡的水。
彩虹出現以前，天空可能剛有什麼天氣？|⛈️|🔥|🌙|雨後的小水滴遇到陽光可能形成彩虹。
誰有八條腕，住在海底，遇險會噴墨？|🐙|🐋|🐢|章魚可以噴墨保護自己。
哪一個會由毛毛蟲變來，還會飛到花上？|🦋|🐸|🐦|毛毛蟲化蛹，之後羽化成蝴蝶。
太陽照著，哪個會慢慢變成一灘水？|🧊|🪨|🪵|冰吸熱後融化成水。
誰有羽毛、腳有蹼，還能在池塘划水？|🦆|🐸|🐟|鴨子的蹼可以幫助划水。
誰不會走，卻能長高、開花、結種子？|🌻|🐝|🪨|向日葵開花後會結出種子。
樹梢的葉子好高，誰能站在地上伸長脖子吃？|🦒|🐢|🐷|長頸鹿的脖子和腿都很長。
誰住在海裡，卻要浮出水面用肺呼吸？|🐬|🐟|🐙|海豚用肺呼吸，需要浮上來換氣。`,
`水缸裡的魚一直張嘴，主要讓水流過哪裡？|鰓|尾巴|魚鱗|眼睛|水流過鰓時，魚能吸收氧氣。
樹下有陰影，表示樹葉擋住了什麼？|陽光|空氣|聲音|氣味|光被擋住，地面就出現陰影。
種子發芽後，哪個部分通常往土裡長？|根|花|果實|花瓣|根往土裡長，可以固定幼苗。
小鳥用枯草築巢，最能幫牠做什麼？|照顧小鳥|吸收陽光|製造花蜜|吸收雨水|鳥巢讓鳥蛋和幼鳥有地方待。
螞蟻和蝴蝶成蟲的腿加起來有幾條？|十二條|八條|十條|十六條|兩隻昆蟲各有六條腿。
哪天最適合讓濕毛巾快點乾？|晴天有風|陰天無風|大雨天|濃霧天|陽光和風能幫助水分蒸發。
水窪幾天後不見了，水可能跑去哪裡？|空氣中|太陽裡|月亮上|變成土|水蒸發後成為水蒸氣。
葉片被小蟲咬破，最可能看到什麼？|不規則小洞|新樹根|小石頭|新花苞|小蟲吃掉部分葉片，會留下缺口。
魚缸冒泡，泡泡上升時裡面主要有什麼？|氣體|沙子|泥土|石頭|氣泡裡有氣體，比水輕。
蝌蚪變成青蛙，哪一項會慢慢消失？|尾巴|眼睛|嘴巴|後腿|青蛙長大時尾巴會逐漸被吸收。`,
`鯨魚和海豚都生活在海裡，為何是哺乳類？|會餵母乳|會游泳|都有鰭|身體很大|餵母乳是哺乳類的重要特徵。
沙漠少雨，仙人掌靠哪裡儲存大量水分？|肥厚的莖|尖刺末端|花瓣|種子表面|肥厚的莖能儲水，幫助度過乾旱。
蜘蛛和螞蟻各一隻，哪隻的腿多幾條？|蜘蛛多兩條|螞蟻多兩條|一樣多|蜘蛛多四條|八條減六條，蜘蛛多兩條。
花授粉後，哪個部分最可能長成豆莢？|子房|花瓣|根毛|葉柄|豆莢是果實，由子房發育而來。
魚缸水草放在暗處，哪個作用會減弱？|光合作用|吸引磁鐵|聲音反射|水結冰|光合作用需要光。
在臺灣，哪一天比較可能最早天黑？|冬至|夏至|春分|秋分|冬至前後白天較短。
把冰放進溫水，冰吸熱後會怎樣？|變液體|變更硬|長出根|變金屬|冰吸熱後會融化。
土裡有許多蚯蚓，雨水更易滲入的原因是？|土中有孔道|土全變石頭|土不再吸水|土變金屬|蚯蚓挖出的孔道讓水容易通過。
鳥和蝙蝠都會飛，哪個特徵只屬於鳥？|有羽毛|有翅膀|用肺呼吸|會移動|鳥有羽毛，蝙蝠有毛髮。
毛毛蟲變蝴蝶前，要先經過什麼階段？|蛹|種子|蝌蚪|幼鳥|蝴蝶的一生有卵、幼蟲、蛹和成蟲。`,
`沙和鹽混在一起，加水攪拌後過濾，濾紙上主要留下什麼？|沙|鹽|糖|水蒸氣|鹽溶在水中，沙會留在濾紙上。
密封冰水瓶外有水珠，水原本在哪裡？|空氣中|瓶蓋裡|冰塊裡|玻璃裡|空氣中的水蒸氣遇冷凝結。
鹽水煮乾後，鍋底留下白色晶體，主要是什麼？|鹽|冰|水蒸氣|空氣|水蒸發時，鹽會留在鍋裡。
手電筒固定，手越靠近燈，牆上的手影通常怎樣？|變大|變小|消失|變彩色|靠近光源時，手擋住更大的光照範圍。
倒扣空杯垂直壓入水中，杯底紙團不濕，因為什麼？|空氣占空間|水變成冰|紙變透明|杯子變重|杯子裡的空氣擋住水。
量杯原有 80 毫升水，放入石頭後到 105，石頭體積幾立方公分？|25|15|35|185|完全浸沒時，水位差就是石頭體積。
想測糖溶解速度與水溫的關係，要改變哪一項？|水溫|糖的重量|水量|杯子形狀|一次只改變水溫才能公平比較。
冰棒在室內融化，表示它從周圍得到什麼？|熱|聲音|磁力|鹽分|冰棒吸收熱量而融化。
把糖溶在水中，哪個方法最能取回糖？|慢慢蒸發水|用湯匙撈|用濾紙過濾|拿磁鐵吸|糖已溶解，蒸發水分可使糖析出。
想比較教室和操場的氣溫，應該怎麼測？|同時在陰影下|不同天測|一支曬太陽|用手摸牆|同時避開陽光直射，較能公平比較。`,
`兩塊磁鐵互相推開，靠近的兩端可能是？|北極和北極|北極和南極|南極和北極|一端是木頭|相同的磁極互相排斥。
電池和燈泡正常，開關打開形成斷路，為什麼燈不亮？|電流無法通過|電壓變兩倍|光被吸收|燈泡變磁鐵|電流需要完整的通路。
同一條橡皮筋拉得更緊，撥動時音調通常如何？|變高|變低|一定無聲|只剩回音|拉緊時振動較快，音調較高。
人站在平面鏡前 2 公尺，和鏡中影像相距幾公尺？|4|1|2|8|人和影像各離鏡面兩公尺。
太空中沒有空氣，太空人為何不能直接聽到對方說話？|缺少傳聲介質|沒有光|沒有重力|聲音太快|聲音需要物質傳遞。
想讓燈亮起，可用哪種材料接起電路缺口？|銅片|橡皮擦|塑膠尺|乾木片|銅能導電，使電路接通。
紙箱開一個小洞，陽光從洞口射入，能看出光如何傳播？|沿直線|繞圓圈|隨機轉彎|停在洞口|光在均勻空氣中沿直線傳播。
從水面上看斜插水中的筷子像折彎，為什麼？|光的折射|光的吸收|聲音反射|磁力作用|光穿過水面時改變方向。
磁鐵隔著薄紙仍吸起迴紋針，代表什麼？|磁力能穿過紙|紙變成鐵|紙製造磁力|磁力消失|磁鐵不用直接接觸也能吸引鐵。
月亮很亮，卻不是光源，主要因為什麼？|它反射陽光|它會移動|離地球近|表面有坑|月球靠反射太陽光讓我們看見。`,
`若地球自轉一圈需 48 小時，一個晝夜約多久？|48 小時|12 小時|24 小時|96 小時|一個晝夜約是地球自轉一圈。
草被兔吃，兔被狐吃。兔突然減少，短期內草可能怎樣？|增加|減少|立即消失|變成真菌|吃草的兔變少，草受到的啃食減少。
月食時，哪個天體擋住照向月球的陽光？|地球|火星|金星|月球自己|地球位於太陽和月球之間。
兩個坡面同樣下雨，哪種最能減少泥沙流失？|種草覆蓋|拔光植物|挖掉表土|增加坡度|根系能抓住土壤。
森林裡的分解者減少，最先堆積的是什麼？|枯枝落葉|氧氣|陽光|雨水|真菌等分解者會分解枯枝落葉。
植物照光時，進行光合作用會釋出什麼？|氧氣|氫氣|氦氣|氮氣|植物光合作用會釋出氧氣。
熱水杯上方的冷盤出現水滴，經歷什麼過程？|蒸發再凝結|融化再凝固|先凝固再融化|只有融化|水蒸發成水蒸氣，再遇冷凝結。
月球引力和哪種海邊每天反覆發生的變化有關？|潮水漲退|珊瑚生長|火山爆發|海水變鹹|月球引力是潮汐的重要原因。
地球繞太陽走完四分之一圈，大約經過幾個月？|3|4|6|9|一年十二個月，四分之一是三個月。
一地正午陽光直射，直立竹竿的影子會怎樣？|最短|最長|指向太陽|長度不變|太陽越接近頭頂，影子越短。`,
`甲乙幼苗的光照和水量都不同。能只靠結果判斷光照的影響嗎？|不能，水量也變了|能，因為有光|只看較高那株|只看水量|兩項因素同時改變，無法分辨各自影響。
兩個球同樣重，甲體積是乙的兩倍。甲的密度是乙的幾倍？|0.5|2|4|1|密度是質量除以體積，體積加倍，密度減半。
用槓桿抬同一重物，施力臂加倍，阻力臂不變。施力變幾倍？|0.5|1|2|4|力矩相同，施力臂加倍，力只需一半。
太陽能板帶動風扇，能量依序如何改變？|光到電再到動能|電到光再到熱|動能到電再到光|熱到光再到電|太陽能板發電，馬達把電能轉成動能。
測量三次是 9、10、11 公分。哪個值最適合代表平均長度？|10 公分|9 公分|11 公分|30 公分|三次相加得 30，再除以 3。
北半球向太陽傾斜時，臺灣通常有什麼特徵？|白天較長|夜晚較長|日照最短|正值冬至|向太陽傾斜時，北半球日照較久。
一把尺的零刻度磨損，每次都多量 1 公分。怎麼改善？|換準確的尺|取最大值|只多量幾次|改成毫米|固定偏差不會因多次平均而消失。
同樣多的水，位置提高兩倍，相對地面的重力位能變幾倍？|2|1|0.5|4|其他條件相同時，位能和高度成正比。
兩塊布料只有顏色不同，要比較吸熱多少，應怎麼做？|同時照光量溫差|只摸深色布|改變布的大小|照光時間不同|控制其他條件，才看得出顏色的影響。
風力發電機在無風時發電量下降，因為少了什麼？|空氣的動能|燃料的熱能|水的位能|太陽的光能|風的動能轉動葉片，再由發電機發電。`
]);
