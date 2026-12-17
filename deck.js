'use strict';
// Row-major indexes into the seven 5 × 5 illustration sheets.
const pictures={
 '🐱':5,'🐶':6,'🐸':39,'🐘':44,'🐇':14,'🐭':82,'👂':150,'👃':151,'👀':152,'🦶':153,'🐟':19,'🐰':14,'🐥':154,'🐣':154,'🦋':135,'🐢':34,'🐌':137,'🌳':55,'🪨':155,'☁️':96,'🦁':87,'🐷':58,'🐈':5,'☀️':79,'🌙':86,'⭐':91,'🍎':0,'🍓':17,'🌷':169,'🐝':136,'🟠':165,'🟦':166,'🍏':167,'❤️':168,'🐙':141,'☂️':94,'👓':72,'🧤':64,'🧊':156,'🪵':157,'🐋':142,'🐖':58,'🦆':10,'🐊':145,'💧':158,'🧂':159,'🍬':160,'🐦':29,'🌻':161,'🐬':144,'🍲':162,'🔥':163,'🦒':109,'🐼':106,'⛈️':164,'🌈':101,'🌞':79
};
const namesForPics=cards.map(c=>c[1]).concat('耳朵 鼻子 眼睛 腳 小雞 石頭 冰塊 木頭 水 食鹽 糖果 向日葵 熱湯 火 雷雨 橘色圓形 藍色方形 青蘋果 愛心 花 復活果露'.split(' '));
function describe(str){
 for(const [symbol,number] of Object.entries(pictures))str=str.replaceAll(symbol,namesForPics[number]);
 return str
}
function token(index,name=namesForPics[index]){
 return `<span class="token" role="img" aria-label="${name}" style="background-image:url(deck${Math.floor(index/25)}.webp);background-position:${index%5*25}% ${Math.floor(index%25/5)*25}%"></span>`
}
const extraEnglish=[
 ['be','be','afternoon','I like red.','Green','It is blue.','six','It is red.'],
 ['be','be','three','many','When','When','one apple','sang','to have','be','pencils','to go'],
 ['to drink','be','liked','of','from','of','rode','be','How old','are not','taste','At the bakery.'],
 ['goes','make','seen','heavily','them','be','It is very big.','What time','if','eating','am','more fast','A sun hat.','Five minutes.'],
 ['explores','to stay','or','Despite','has','uses','noisily','interestingly','at','be','By bike.','One hour.','Faya','Three','Yes, on Monday.','Sunlight.']
];
const extraFacts=[
 '眼睛|樹葉的顏色|星座|種子外殼|兔子|兩條|下雪|毛毛蟲|彩虹|蘋果樹',
 '章魚|瓢蟲|製造沙子|春季|蝸牛|花瓣|泥土|珊瑚|電漿|糖漿',
 '沙子|小石子|玻璃滲出水|用濾紙過濾|味道|失去重量|溶解的醋|量杯|蝴蝶卵|秒',
 '玻璃珠|變透明|製造熱量|燈更穩定|玻璃|水分蒸發|石板|地球自轉|鋼鐵中|白紙',
 '地球公轉|狐狸|反射地球的燈光|一個月|松鼠|氖氣|凝固|砍光樹木|打雷|獅子',
 '種子種類|天然氣|核能|一定為零|化學能|用力相同|地球變重|刻度數量|朝向太陽|電能'
].map(row=>row.split('|'));
function fourth(kind,j,n,options){
 if(kind==='N')return extraFacts[j-2][n];
 const a=options[0];
 if(a in pictures)return ['🍏','🌙','🟠','🐙'].find(t=>!options.includes(t));
 if('↑→↓←'.includes(a))return [...'↑→↓←'].find(t=>!options.includes(t));
 if(a.includes('/')){let [num,den]=a.split('/');return (+num+2)+'/'+den}
 if(!Number.isFinite(+a))return '三位一樣高';
 let step=a.includes('.')?.1:1;
 for(let i=1;;i++){
 const value=String(+(+a+i*step).toFixed(3));
 if(!options.includes(value))return value
 }
}
function direction(i){
 return '<svg viewBox="0 0 100 100" aria-label="向'+'上右下左'[i]+'" style="transform:rotate('+i*90+'deg)" class="direction"><path d="M50 6 92 48H68V91H32V48H8Z" stroke-linejoin="round" stroke="#15416f" stroke-width="7" fill="#23b8f2"/><path d="M20 44 50 14 80 44 50 32Z" fill="#acfbff"/><path d="M37 75H63V85H37Z" fill="#227cca"/></svg>'
}
function renderChoices(t){
 if(junior64()&&t.listen?.[0]?.startsWith('聽兩個問題'))t={...t,label:t.listen[0].replace('聽兩個問題，',''),prompt:t.listen.slice(1).join(' ')};
 const canRead=!!t.listen||!t.silent&&!['w','e'].includes(t.id[0]),size=t.prompt.length>36||t.zh&&t.prompt.length>22?'long':t.prompt.length>14||t.zh&&t.prompt.length>8?'medium':'';
 const read=canRead?'<button data-act="say" aria-label="聽題目">'+icon('sound')+'</button>':'';
 const prompt=t.line?line63(t):t.photo?token(t.photo-1):t.sequence?`<span class="sequence" style="--count:${t.sequence.length}">${t.sequence.map((c,i)=>(i===t.sequence.length/2&&t.sequence.includes('？')&&/兩組|對稱|兩端/.test(t.prompt)?'<i class="split60" aria-hidden="true"></i>':'')+(c in pictures?token(pictures[c]):c)).join('')}</span>`:'';
 const arrows='↑→↓←',hasPictures=t.choicePics||t.a in pictures||arrows.includes(t.a);
 const styles=[t.quantity?'quantity63':'',t.choices.includes('一樣大')?'compare':'',hasPictures?'illustrated':'',t.choices.length===4?'four':'',t.choices.every(a=>a.length<=3)?'short':'',t.choices.some(a=>a.length>=12)?'verbose':''];
 const pairs=t.choices.every(c=>/^[^、]{1,6}、[^、]{1,6}$/.test(c));
 if(pairs)styles.push('pairs61');
 const buttons=t.choices.map((c,i)=>{
 const key='ABCD'[i],image=t.choicePics?token(t.choicePics[c]-1,c):c in pictures?token(pictures[c]):arrows.includes(c)?direction(arrows.indexOf(c)):'';
 return `<button data-act="answer" data-i="${i}" aria-label="${key} ${describe(c)}"><small>${key}</small>${(image&&junior64()&&t.choicePics?'<span class="pic64">'+image+'<span>'+c+'</span></span>':image)||(t.quantity?dots63(c):pairs?c.replace('、','、<wbr>'):c)}</button>`
 });
 const sum=g===1&&!prompt&&t.prompt&&t.prompt.match(/^(\d+) ([＋−]) (\d+) ＝ [？?]$/);
 let dots='';
 if(sum){
  const plus=sum[2]==='＋',a=Number(sum[1]),c=Number(sum[3]),n=plus?a:a-c;
  if(n>=0&&n+c<=10)dots='<span aria-hidden="true" class="numberDots '+(plus?'add':'take')+'">'+'<i></i>'.repeat(n)+'<i class="piece"></i>'.repeat(c)+'</span>'
 }
 $('question').innerHTML=`<div class="ribbon">${icon('star')}${t.label}${icon('star')}</div><div class="ask ${size}">${read}${t.prompt?'<h1>'+(t.look?token(t.look-1):'')+t.prompt+dots+'</h1>':''}${prompt}</div><div class="answers ${styles.join(' ')}">${buttons.join('')}</div>${readers63(t)}<div id="feedback" role="status"></div>`;question64()
}
