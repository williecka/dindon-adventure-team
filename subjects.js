'use strict';
const subjects=['英語','數學','邏輯','畫圖','自然','寫字'];
const pathways=[
 goals,
 ['數到 5、比數量','10 以內加減','20 以內加減','九九乘法、兩位數加減','乘除、分組與周長','四則運算、面積與小數','分數、體積與小數','百分率、速率與比例'],
 ['輪流、配對與鏡像','找出重複圖案','圖案循環與數列','方向、數列與大小','圖形週期、推理與排序','旋轉、數列與推理','條件推理與變化規律','多步驟推理與數列'],
 ['3 × 3 點畫','3 × 3 圖形','4 × 4 拼圖','4 × 4 圖案','5 × 5 像素畫','左右鏡像','6 × 6 對稱','鏡像與旋轉'],
 ['動物與感官','植物與天氣','動物的家','生物與季節','水與物質','光、電與磁力','地球與生態','能量與科學探究']
];
const cabinNames=['水滴小屋','星鑽工坊','芽葉樹屋','琥珀石屋','暖焰小屋','星光王城'];

const decor=[
 ['珊瑚盆栽','珍珠貝殼','海豚噴泉','泡泡水燈','海星寶箱'],
 ['藍晶礦簇','黃金齒輪','採礦小車','星鑽提燈','探險寶箱'],
 ['花朵盆栽','蘑菇小屋','大樹鞦韆','星星庭燈','橡果寶盒'],
 ['仙人掌盆栽','螺旋化石','疊疊石塔','琥珀石燈','岩石寶箱'],
 ['火焰蓮花','火鳳凰蛋','迷你火山','火炬庭燈','火翼寶箱'],
 ['星河水晶','王城徽章','星光寶塔','極光明燈','皇冠寶箱']
];
const prices=[8,18,30,20,40];
const tile=i=>i===5?'<img src="pencil78.svg" alt="">':'<img src="gift'+i+'.webp" alt="">';
function numeric(prompt,result,why,step=1){
 let a=String(result),d=new Set();
 for(let n of mix([-1,1,2,-2,3])){let t=+(+result+n*step).toFixed(3);if(t>=0&&String(t)!==a)d.add(String(t))}
 return [prompt,a,...[...d].slice(0,2),why];
}
function arithmetic(n,j){
 let a=1+(n*13+Math.floor(n/3))%9,b=1+(n*7+Math.floor(n/5))%9,x=10+(n*17)%73,y=10+(n*13)%25,k=n%4;
 if(j===0){
 let m=1+(n*3)%5,v=['🍎','🐣','⭐','🐟','🍓','🌷','🐝'][Math.floor(n/5)%7];
 return numeric(v.repeat(m),m,'一個一個數，共有 '+m+' 個。')
 }
 if(j===1){a=a%5+1;b=b%5+1;
 if(k===2){a=Math.min(3,a);b=Math.min(3,b);return numeric('🍓'.repeat(a)+' ＋ '+'🍓'.repeat(b),a+b,'兩邊合起來有 '+(a+b)+' 顆。')}}
 if(j<=2)return k%2?numeric((a+b)+' − '+a+' ＝ ?',b,'因為 '+b+' ＋ '+a+' ＝ '+(a+b)+'。'):numeric(a+' ＋ '+b+' ＝ ?',a+b,'從 '+a+' 再往前數 '+b+'，得到 '+(a+b)+'。');
 if(j===3){
 if(k===1)return numeric((x+y)+' − '+y+' ＝ ?',x,'用加法驗算，'+x+' ＋ '+y+' ＝ '+(x+y)+'。');
 if(k===2)return numeric(x+' ＋ '+y+' ＝ ?',x+y,'先加整十，再加個位，得到 '+(x+y)+'。');
 return numeric(a+' × '+b+' ＝ ?',a*b,a+' 組，每組 '+b+' 個，共 '+(a*b)+' 個。')
 }
 if(j===4){
 if(k===0)return numeric((a*b)+' 顆果子平分給 '+b+' 隻恐龍，每隻幾顆？',a,a*b+' ÷ '+b+' ＝ '+a+'。');
 if(k===1)return numeric('邊長 '+x+' 公分的正方形，周長幾公分？',x*4,'四邊都一樣長，'+x+' × 4 ＝ '+4*x+'。');
 return numeric(x+' × '+b+' ＝ ?',x*b,'拆成整十和個位分別乘，再相加得 '+x*b+'。')
 }
 if(j===5){
 if(k===0)return numeric(x+' ＋ '+a+' × '+b+' ＝ ?',x+a*b,'先算乘法得到 '+a*b+'，再加 '+x+'。');
 if(k===1)return numeric('長方形長 '+x+'、寬 '+y+' 公分，面積幾平方公分？',x*y,'長乘寬，'+x+' × '+y+' ＝ '+x*y+'。');
 if(k===2)return numeric((x/10)+' ＋ '+(y/10)+' ＝ ?',(x+y)/10,'對齊小數點，十分位滿十進一。',.1);
 return numeric('（'+(a*b)+' ＋ '+(y*b)+'）÷ '+b+' ＝ ?',a+y,'先合計 '+(a+y)*b+'，再除以 '+b+'。')
 }
 if(j===6){
 if(k===0)return numeric('長方體長 '+a+'、寬 '+b+'、高 '+y+' 公分，體積幾立方公分？',a*b*y,'長 × 寬 × 高 ＝ '+a*b*y+'。');
 if(k===1)return numeric((x/10)+' × '+(b/10)+' ＝ ?',x*b/100,'兩個數都除以 10，所以把 '+x*b+' 除以 100。',.01);
 const den=2*(a+b)+1;return [a+'/'+den+' ＋ '+b+'/'+den+' ＝ ?',(a+b)+'/'+den,(a+b)+'/'+(den*2),(a+b+1)+'/'+den,'同分母只加分子，分母仍是 '+den+'。']
 }
 const rate=5*(1+b);
 if(k===0)return numeric('每小時走 '+a+' 公里，'+b+' 分鐘走幾公尺？（四捨五入到整數）',Math.round(a*b*1000/60),'公里換成公尺，再用 '+a*1000+' × '+b+' ÷ 60，四捨五入。',10);
 if(k===1)return numeric((x*20)+' 的 '+rate+'% 是多少？',x*(1+b),'乘以 '+rate+' 再除以 100。',5);
 if(k===2)return numeric('紅球和藍球的數量比為 '+a+'：'+b+'，有 '+(a*y)+' 顆紅球，藍球有幾顆？',b*y,'每份 '+y+' 顆，藍球有 '+b+' 份。',b);
 return numeric('原價 '+x*10+' 元，打八折要付幾元？',x*8,'八折是付原價的 80%。',8)
}
function logic(n,j){
 let k=n%4,p=2+n%7,d=2+Math.floor(n/4)%6;
 if(j===0||j<4&&k%2===0||j===1){
 const shapes=['🟠','🟦','⭐','🍏','❤️','🌷','🐸','🐙','🌙'],i=n%9;
 let [a,b,c]=[shapes[i],shapes[(i+1+Math.floor(n/9)%4)%9],shapes[(i+5+Math.floor(n/5)%4)%9]];
 const pattern=j===0?[a,b]:[[a,a,b],[a,b,b],[a,b,c],[a,b,a,c]][Math.floor(n/2)%4];
 let count=j===0?4+n%2:pattern.length*2-Number(pattern.length===4);
 const seq=Array.from({length:count},(_,t)=>pattern[t%pattern.length]);
 let right=pattern[count%pattern.length];return [seq.join(' ')+' ？',right,...[a,b,c].filter(t=>t!==right),'重複「'+pattern.join(' ')+'」，接著是 '+right+'。']
 }
 if(j===2||k===1){
 const diff=j===2?1+n%3:d,inc=j>=6?1+Math.floor(n/9)%3:0;
 let arr=[p];for(let t=0;t<4;t++)arr.push(arr[t]+diff+t*inc);
 return numeric(arr.slice(0,4).join('、')+'、？',arr[4],inc?'相鄰兩數的差每次多 '+inc+'，下一次加 '+(diff+3*inc)+'。':'每次都加 '+diff+'。',2)
 }
 if(k===3){
 const names=['沃特','伍迪','法亞','梅透','厄提'],a=names[n%5],b=names[(n+1)%5],c=names[(n+3)%5];
 const biggest=Math.floor(n/4)%2===0;
 return [b+' 比 '+c+' 高，'+a+' 比 '+b+' 高。誰最'+(biggest?'高':'矮')+'？',biggest?a:c,b,biggest?c:a,'由高到矮是 '+[a,b,c].join('、')+'。']
 }
 if(k===0||j<5){
 const dirs=['↑','→','↓','←'],i=Math.floor(n/4)%4,t=1+(Math.floor(n/16)%3),sign=j>=5&&n%8===0?-1:1;
 return ['從 '+dirs[i]+' '+(sign===1?'順':'逆')+'時針轉 '+t+' 次直角，指向哪裡？',dirs[(i+t*sign+4)%4],dirs[i],dirs[(i+t*sign+5)%4]===dirs[i]?dirs[(i+t*sign+6)%4]:dirs[(i+t*sign+5)%4],'每次轉 90 度，依序是 '+Array.from({length:t},(_,r)=>dirs[(i+sign*(r+1)+4)%4]).join('、')+'。']
 }
 if(j===5)return numeric('每 '+d+' 顆紅珠後串 1 顆藍珠，第 '+(d+1)*p+' 顆是第幾顆藍珠？',p,'每組 '+(d+1)+' 顆，組尾才是藍珠。');
 if(j===6)return numeric('一個數先乘 '+d+' 再加 '+p+' 得 '+(p+d*(p+3))+'，原來是多少？',p+3,'倒著想，先減 '+p+' 再除以 '+d+'。');
 return numeric('雞和兔共有 '+(p+d)+' 隻、'+(2*p+4*d)+' 隻腳。兔子幾隻？',d,'假設全是雞，多出 '+(2*d)+' 隻腳。每隻兔子多兩腳。')
}

const facts=[
['哪一種動物會喵喵叫？|🐱|🐶|🐸|貓咪喵喵叫。','誰的鼻子最長？|🐘|🐇|🐭|大象用長鼻子吸水。','用什麼聽音樂？|👂|👃|👀|耳朵可以聽聲音。','用什麼聞花香？|👃|👂|🦶|鼻子可以聞氣味。','哪種動物住在水裡？|🐟|🐰|🐥|魚用鰓在水裡呼吸。','哪一個會飛？|🦋|🐢|🐌|蝴蝶有翅膀。','誰會結出蘋果？|🌳|🪨|☁️|蘋果長在樹上。','哪種動物會汪汪叫？|🐶|🦁|🐷|狗會汪汪叫。','哪一種動物有硬殼？|🐢|🐈|🐘|烏龜有硬殼。','哪個在白天照亮大地？|☀️|🌙|⭐|太陽照亮白天。','用什麼看彩虹？|👀|👃|👂|眼睛能看顏色。','哪一個從蛋裡孵出來？|🐥|🐱|🐶|小雞會從蛋裡孵出來。'],
['下雨時用什麼擋雨？|☂️|👓|🧤|雨傘能擋雨。','哪一個會融化成水？|🧊|🪨|🪵|冰變暖就會融化。','誰會採花蜜？|🐝|🐋|🐖|蜜蜂會到花上採蜜。','蝌蚪長大會變成什麼？|🐸|🐢|🦆|蝌蚪是青蛙的幼體。','毛毛蟲化蛹後可能變成什麼？|🦋|🐇|🐊|蝴蝶會經過幼蟲和蛹的階段。','植物口渴了，要給它什麼？|💧|🧂|🍬|根會吸收水分。','誰的身上有羽毛？|🐦|🐟|🐈|鳥類的體表有羽毛。','哪個是植物？|🌻|🐌|🐬|向日葵是植物。','哪一個最冷？|🧊|🍲|🔥|冰的溫度比熱湯低。','誰的脖子特別長？|🦒|🐖|🐼|長頸鹿能吃到高處的葉子。','哪一個有八條腕？|🐙|🐬|🐢|章魚有八條腕。','哪個代表打雷閃電？|⛈️|🌈|🌞|雷雨時可能看見閃電。'],
['魚用什麼呼吸？|鰓|鱗片|尾巴|水流過鰓，魚從水中取得氧氣。','鳥通常用什麼孵蛋？|身體的熱|樹枝的光|風的力量|親鳥的體溫讓蛋保持溫暖。','雨後陽光照到小水滴，會形成什麼？|彩虹|地震|火山|陽光遇到空氣中的小水滴能形成彩虹。','植物多半用哪裡吸水？|根|花瓣|果實|根從土壤吸收水分。','哪個會在海裡游泳？|海豚|松鼠|麻雀|海豚住在水中，仍要浮出水面呼吸。','螞蟻有幾條腿？|六條|四條|八條|昆蟲成體有三對足。','哪種天氣適合曬衣服？|晴朗有風|下雨|濃霧|陽光和風能幫助水分蒸發。','哪種動物常用鰭游泳？|鯊魚|老鷹|蝸牛|魚鰭能幫助移動和保持平衡。','什麼會讓樹葉搖動？|風|月光|影子|風是流動的空氣。','向日葵的種子可以長成什麼？|向日葵|玫瑰|松樹|種子裡有植物的胚。'],
['哪個是哺乳類？|鯨魚|鯊魚|金魚|鯨魚以乳汁養育寶寶。','哪種動物會吐絲結網捕食？|蜘蛛|螳螂|蟬|蜘蛛能用蛛絲織網。','仙人掌粗厚的莖有什麼用？|儲水|追捕昆蟲|發出聲音|肥厚的莖能儲存水分。','在臺灣，哪個季節白天最長？|夏季|冬季|秋季|在臺灣，夏至的白晝最長。','哪一種是昆蟲？|蜻蜓|蜘蛛|螃蟹|蜻蜓成蟲有六條腿。','哪個部分通常會長成果實？|花的子房|根尖|樹皮|許多花的子房會發育成果實。','蝙蝠的寶寶吃什麼長大？|母乳|木頭|石頭|蝙蝠是哺乳類。','哪一個能在土中挖洞並鬆土？|蚯蚓|海星|水母|蚯蚓鑽洞讓土壤更透氣。','水結冰時變成哪一種狀態？|固體|氣體|液體|冰是固態的水。','池塘裡的水草需要什麼來製造養分？|陽光|糖果|石頭|綠色植物利用光製造養分。'],
['冰塊融化後變成什麼？|液態水|氧氣|鹽|融化是固體變成液體。','哪一種在水中容易溶解？|食鹽|沙子|鐵釘|食鹽會均勻分散在水中。','裝冰水的杯子，外面的小水滴從哪裡來？|空氣中的水蒸氣|玻璃融化|杯底冒出水|水蒸氣遇冷凝結。','糖水怎麼分離出糖？|讓水蒸發|用網子撈|用磁鐵吸|水蒸發後糖會留下來。','影子的形成需要物體擋住什麼？|光|聲音|空氣|光被遮住，後方形成暗區。','吹氣球變大，表示空氣會怎樣？|占據空間|變成石頭|消失|空氣進入後占據氣球內部。','哪個能用濾紙從水中分離？|細沙|溶解的鹽|溶解的糖|沙粒比濾紙孔隙大。','哪一項工具用來測量氣溫？|溫度計|直尺|天平|溫度計測量冷熱程度。','蝴蝶從卵孵出來先變成什麼？|幼蟲|蛹|成蟲|順序是卵、幼蟲、蛹、成蟲。','裝水量要用哪個單位？|毫升|公分|公斤|毫升是容量單位。'],
['哪一種物品最容易被磁鐵吸起？|鐵釘|木棒|紙片|磁鐵能吸引鐵。','磁鐵同極靠近時會怎樣？|互相排斥|互相吸引|融化|同極相斥，異極相吸。','鏡子能照見人，是因為什麼？|反射光|吸收所有光|產生聲音|光從鏡面反射到眼睛。','手電筒電路斷開時會怎樣？|燈熄滅|燈更亮|電池充電|斷路時電流無法持續流動。','什麼材料最適合做電線的導體？|銅|塑膠|橡膠|銅容易導電。','撥動橡皮筋為什麼發出聲音？|橡皮筋振動|光線折射|空氣結冰|振動產生聲波。','哪個可以讓光清楚穿過？|透明玻璃|木板|鐵板|透明物體讓光通過。','彩虹與什麼有關？|光在水滴中改變方向|雷聲|海浪推動|陽光經水滴折射與反射而分色。','聲音無法在何處傳播？|真空|水中|空氣中|聲音需要介質傳遞。','哪個是光源？|點亮的燈泡|月球|鏡子|光源會自己發光。'],
['晝夜交替主要是因為什麼？|地球自轉|月球自轉|地球變大|地球不同面輪流朝向太陽。','食物鏈中，哪一個是生產者？|青草|兔子|老鷹|青草可行光合作用。','月亮的光主要從哪裡來？|反射太陽光|自己燃燒|反射星星光|月面反射陽光。','地球繞太陽一圈約多久？|一年|一天|一週|公轉一週約需一年。','哪個能分解枯枝落葉？|真菌|蝴蝶|燕子|真菌能分解有機物。','光合作用會吸收哪種氣體？|二氧化碳|氦氣|氫氣|植物利用二氧化碳和水製造糖。','水蒸氣變成液態水稱為什麼？|凝結|蒸發|熔化|雲中的小水滴由水蒸氣凝結而成。','何者可減少坡面土壤流失？|種植草木|清除植被|增加裸地|植物根系能固定土壤。','哪個現象和月球引力密切相關？|潮汐|閃電|火山噴發|月球是造成地球潮汐的主要天體。','下列何者是草食動物？|鹿|老虎|老鷹|鹿主要吃植物。'],
['測試光照對幼苗的影響，應改變什麼？|光照時間|花盆大小|澆水量|一次只改變要研究的因素。','下列哪個是再生能源？|風能|煤炭|石油|風能來自持續的空氣流動。','電風扇轉動，電能主要轉成什麼？|動能|化學能|光能|馬達讓扇葉運動。','同樣質量，體積越小，密度如何？|越大|越小|不變|密度等於質量除以體積。','太陽能板直接把光能轉成什麼？|電能|聲能|重力位能|太陽能電池利用光產生電。','槓桿的施力臂變長，其他條件不變時如何？|更省力|更費力|無法平衡|要產生相同力矩，力臂越長，所需力越小。','四季的成因和地球公轉及什麼有關？|地軸傾斜|地球大小改變|月球發光|傾斜的地軸讓各地日照隨季節改變。','反覆測量並取平均可減少什麼？|隨機誤差|所有誤差|測量單位|多次測量可降低偶然波動的影響。','哪個做法有助減少吸收陽光的熱？|穿白色衣服|穿黑色衣服|增加日照時間|淺色通常反射較多可見光。','水力發電時，高處蓄水具有哪種能量？|重力位能|聲能|核能|高低差讓水流能帶動渦輪。']
].map(rows=>rows.map(r=>r.split('|')));
function wordClass(word){
 const sets=[
 ['數詞','one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen twenty'],
 ['動詞','read write jump swim speak listen run dance sing sleep walk play open close drink eat draw wash help study rescue protect discover collect return prepare remember forget practice decide invite arrive explain improve recycle'],
 ['形容詞','big small happy sad tall short hungry thirsty tired angry cold hot sunny rainy cloudy windy busy early late strong slow fast heavy light expensive cheap dangerous safe beautiful healthy important difficult different enough'],
 ['介系詞','between behind under near inside outside before after during through across without until'],
 ['副詞','yesterday today tomorrow together carefully usually sometimes'],['連接詞','because although']
 ];
 return sets.find(([_,s])=>s.split(' ').includes(word))?.[0]||'名詞'
}
// Stable catalogue lookup for a specific stage and turn. Live sessions use deal() instead.
function questionId(s,j,stage,turn,hard=false){
 const focus=nextSet68(s,j,hard,stage,turn),w=Math.floor(stage/6);
 if(focus===5){const rows=bridgeRows(s,j,w);return rows[turn%rows.length].id}
 const band=chapterSet68(s,j,hard,w)[focus];return library(s,j,hard)[band[turn%band.length]].id
}
function lesson(id,j){
 const t=storedLesson(id,j);if(t.writing)return t;
 if(!t.bridge&&Number(id.slice(id[0]==="X"?2:1))<5000){alignChoices(t,j);t.choices=mix(t.choices)}
 return prepare64(pictured66(t),j)
}
function storedLesson(id,j){
 if(Number(id.slice(id[0]==='X'?2:1))>=10000)return courseLesson(id,j);
 if(/^X[0-4]C/.test(id))return bridgeLesson(id,j);
 if(Number(id.slice(id[0]==="X"?2:1))>=5000)return expanded(id,j);
 if(id[0]==="X")return expert(id,j);
 const n=+id.slice(1),kind=id[0];
 if(kind==='A')return drawingTask(id,n,j);
 if(!'MLN'.includes(kind))return build(id,j);
 let [prompt,a,x,y,why]=kind==='M'?arithmetic(n,j):kind==='L'?logic(n,j):facts[j][n];
 const choices=[a,x,y];
 if(j>=2)choices.push(fourth(kind,j,n,choices));
 let sequence,label={M:'數學挑戰',L:'邏輯推理',N:'自然探索'}[kind];
 if(kind==='M'&&j===0){
 const noun=['顆蘋果','隻小雞','顆星星','條魚','顆草莓','朵花','隻蜜蜂'][Math.floor(n/5)%7];
 sequence=[...prompt];prompt='數一數，有幾'+noun+'？';why='一共有 '+a+' '+noun+'。'
 }else if(kind==='M'&&prompt.includes('🍓')){
 sequence=[...prompt.replaceAll(' ','')];prompt='草莓合起來有幾顆？'
 }else if(kind==='M'&&prompt.endsWith('?')){
 label='算一算，選出答案'
 }else if(kind==='L'&&a in pictures){
 sequence=prompt.split(' ');prompt='下一個圖案是什麼？';why='接著是'+describe(a)+'。'+describe(why.split('，')[0])+'。'
 }else if(kind==='L'&&prompt.endsWith('、？')){
 label='找規律，下一個數是多少？'
 }
 const topic=prompt+(sequence?' '+describe(sequence.join(' ')):'');
 return {id,prompt,a,choices:mix(choices),why,label,sequence,topic,zh:true}
}
