'use strict';
const $=id=>document.getElementById(id),game=$('game'),pop=$('pop');
const crew=[
 ['rex','沃特','Wato','水','暴龍','消防車',null,null,'水龍滄瀾炮','#37dafa','每連對兩題回復 1 顆心'],
 ['ridge','梅透','Meto','金','三角龍','鑽地機',null,null,'金龍裂地鑽','#d4dcff','答對多造成 2 點傷害'],
 ['branch','伍迪','Wudi','木','腕龍','夾子車',null,null,'木龍擎天爪','#78e743','答對獲得雙倍金幣'],
 ['ankylosaur','厄提','Erti','土','甲龍','挖土機',null,null,'地脈晶鏟','#ffd43b','每關多 2 顆心'],
 ['pterosaur','法亞','Faya','火','翼龍','戰鬥機',null,null,'火龍雙焰刀','#ff7849','每連對兩題額外造成 8 點傷害']
];
const worlds=[['萌芽草原','meadow'],['古樹森林','branch-arena'],['水晶瀑布','rex-arena'],['琥珀峽谷','ankylosaur-arena'],['星光礦谷','ridge-arena'],['烈焰火山','pterosaur-arena'],['五行聖域','team-arena']];
const missions=[
 '找回被芽芽吹散的第一頁，讓草原上的小恐龍聽見英文。',
 '跟伍迪沿著藤蔓找線索，喚醒古樹裡的故事。',
 '聽沃特讀出水滴裡的祕密，把字卡送過瀑布。',
 '和厄提挖出埋在紅砂裡的日記，補上失落的字。',
 '和梅透收集發光的字母，點亮礦坑深處的路標。',
 '跟法亞飛越熔岩，從夜翼魔王身邊拿回最後的線索。',
 '把散落的故事頁帶回聖域，完成五行小隊的英語冒險。'
];
const foes=['芽芽史萊姆','蝶翼小狐','水晶石怪','夜翼魔王'];
const gear=[['守護蛋殼','每關多 2 顆心',20],['復活果露','下次闖關愛心用完時自動補滿一次。限帶 1 瓶，不占裝備格。',45],['幸運金幣','每關多得 10 枚金幣',40],['專屬裝備','答對時追加 4 點元素傷害',60]];
const fresh=()=>({stage:0,stars:{},hero:0,form:1,xp:[0,0,0,0,0],coins:0,items:[],revive:false,slot:-1,miss:[],clears:0,hard:false,record:0});
const key='dinodon-en-v1';
let data={grade:0,sound:true,slow:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,saves:[]},persistent=true;
try{data=readPlayer(data)}catch{persistent=false}
const save=()=>{try{persistPlayer(data)}catch{persistent=false;notice('瀏覽器無法儲存，進度將只保留到關閉頁面。')}};
let g,S,H,b,q,locked=false,toastTimer,ctx,voiceReady=false,lastSpeak=0;
function notice(s){
 if(pop.open){
 let msg=pop.querySelector('.notice');if(!msg){msg=document.createElement('div');msg.className='notice';msg.setAttribute('role','status');pop.querySelector('.pophead').after(msg)}
 msg.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>msg.remove(),3000);return
 }$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const choose=a=>a[Math.floor(Math.random()*a.length)];
const level=()=>1+Math.floor(S.xp[S.hero]/3);
const maxForm=i=>S.xp.every(x=>x>=5)?4:S.xp[i]>=5?3:S.xp[i]>=2?2:(i===0||S.clears>=i)?1:0;
const formName=(i,n)=>['恐龍蛋',crew[i][4],crew[i][5],'五行機甲','五龍合體'][n];
const asset=(i,n)=>['egg-'+crew[i][0],crew[i][0],crew[i][0]+'-vehicle',crew[i][0]+'-base','mega'][n]+'.webp';
const art=(i,n)=>'<img src="'+asset(i,n)+'" alt="'+crew[i][1]+formName(i,n)+'">';
const stageName=n=>(1+Math.floor(n/6))+'-'+(1+n%6)+'　'+worlds[Math.floor(n/6)][0];
const boss=n=>n%6===5;
const starRow=n=>[1,2,3].map(i=>'<span class="'+(i>n?'dim':'')+'">'+icon('star')+'</span>').join('');
function sound(success=true){
 if(!data.sound)return;
 try{ctx=ctx||new AudioContext();ctx.resume();(success?[523,784,1046]:[330,247]).forEach((hz,i)=>{
 const o=ctx.createOscillator(),v=ctx.createGain(),at=ctx.currentTime+i*.085;o.frequency.value=hz;v.gain.setValueAtTime(.065,at);v.gain.exponentialRampToValueAtTime(.0001,at+.25);o.connect(v).connect(ctx.destination);o.start(at);o.stop(at+.3)})}catch{}
}
const pronunciation={};
let player=new Audio();
function stopAudio(){lastSpeak++;player.pause();window.speechSynthesis?.cancel()}
function speak(str,manual=false){
 if(!manual&&(!voiceReady||!data.sound))return;
 stopAudio();
 if(pronunciation[str]){
 player.src='data:audio/mpeg;base64,'+pronunciation[str];
 player.playbackRate=data.slow?.9:1;
 player.play().catch(e=>{if(e.name!=='AbortError')synth(str,true)});return
 }
 synth(str,manual)
}
function synth(str,manual=false){
 if(!manual&&(!voiceReady||!data.sound))return;
 if(!('speechSynthesis' in window)){notice('裝置沒有語音服務，請看英文提示。');return}
 const id=++lastSpeak; speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(str.replace('___',' ... '));u.lang='en-US';u.rate=data.slow?.75:.95;
 const v=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang));u.voice=v.find(a=>a.lang==='en-US'&&a.localService)||v.find(a=>a.lang==='en-US')||v[0]||null;
 u.onerror=e=>{if(id===lastSpeak&&!['interrupted','canceled'].includes(e.error))notice('無法播放語音，請確認裝置已安裝英文語音。')};
 speechSynthesis.speak(u)
}
function pool(grade){
 const bounds=[[0,30],[15,60],[35,95],[65,120],[85,150],[100,150],[110,150],[120,150]][grade];
 return cards.slice(...bounds).concat(extras[grade])
}
function makeId(grade,stage,turn,hard=false){
 const list=pool(grade),d=drills[grade],n=stage*7+turn;
 const step=stage*3+Math.floor(stage/3)+turn;
 if(d.length&&(turn%3===1||grade>=5&&turn%3===2||hard&&turn%2===1))return 'd'+((stage+Math.floor(turn/3)*5+(turn%3===2?3:0)+(turn%3===0?7:0))%d.length);
 const len=grade<2?list.length:grade<4?list.length:extras[grade].length;
 let idx=(grade<4?step:stage+Math.floor(turn/3)*11+turn)%len+(grade>=4?list.length-len:0);
 if(grade>=4&&turn%5===3)idx=stage%(list.length-len);
 let type=grade===0?'p':grade===1?['p','p','w','p','l'][n%5]:grade===2?['w','p','l','w','t'][n%5]:grade===3?['t','w','s','p'][n%4]:['t','e','s','e'][n%4];
 if(!list[idx][2]&&'pw'.includes(type))type='t';
 return type+idx;
}
function build(id,grade=g){
 const count=grade<2?3:4,i=+id.slice(1),type=id[0],list=pool(grade);
 if(type==='d'){
 const [prompt,a,x,y,why]=drills[grade][i];return {id,prompt,a,photo:prompt.includes('sun in this picture')?80:null,choices:mix([a,x,y,extraEnglish[grade-3][i]]),why,label:prompt.includes('___')?'選出填空答案':'選出正確的回答',voice:prompt,full:prompt.includes('___')?prompt.replace('___',a):prompt+' '+a,topic:prompt}
 }
 const [word,zh,pic]=list[i],others=mix(list.filter(([w,z])=>w!==word&&z!==zh));
 let photo, prompt=word,voice=word,a=word,choices,why=word+' ＝ '+zh,label,choicePics;
 if(type==='p'||type==='w'){
 const avoid=['hat cap crown','shoe boot','mitten gloves','bird duck chicken penguin owl parrot','fish shark','bear teddy panda','tree leaf flower','car truck bus ambulance fire engine'].find(t=>t.split(' ').includes(word));
 const distract=others.filter(([w,,p])=>p&&(!avoid||!avoid.includes(w))).slice(0,count-1);
 if(type==='p'){
 label='聽英文，選出圖片';choices=mix([word,...distract.map(c=>c[0])]);
 choicePics=Object.fromEntries([[word,pic],...distract.map(c=>[c[0],c[2]])]);
 }else{label='看圖，選出英文';photo=pic;prompt='';choices=mix([word,...distract.map(c=>c[0])])}
 }else if(type==='l'||type==='s'){
 let index=type==='l'?0:Math.max(1,Math.floor(word.length/2));if(word[index]===' ')index--;
 a=word[index];prompt=word.slice(0,index)+'＿'+word.slice(index+1);label=type==='l'?'找出字首':'單字拼寫';
 choices=mix([a,...mix([...'abcdefghijklmnopqrstuvwxyz'].filter(c=>c!==a.toLowerCase())).slice(0,count-1)]);prompt+=' · '+zh
 }else{
 const cn=type==='t';label=cn?'選出中文意思':'選出英文單字';a=cn?zh:word;prompt=cn?word:zh;
 choices=mix([a,...others.slice(0,count-1).map(c=>c[cn?1:0])])
 }
 return {id,prompt,photo,voice,a,choices,label,why,choicePics,full:word,word,zhWord:zh,topic:word+' '+zh+'（'+wordClass(word)+'）'}
}
function action(a,label,i='',style=''){return '<button class="action '+style+'" data-act="'+a+'" data-i="'+i+'">'+label+'</button>'}
function panel(title,body,done=false){
 pop.dataset.done=done?'yes':'no';pop.innerHTML='<div class="pophead"><h2 id="heading">'+title+'</h2>'+(done?'':'<button data-act="close" aria-label="關閉">×</button>')+'</div><div class="inside">'+body+'</div>';
 if(!pop.open){stopAudio();pop.showModal()}pop.scrollTop=0
}
function itemIcon(i){return i===0?art(S.hero,0):i===1?token(170,'復活果露'):i===2?icon('coin'):'<img alt="" src="'+H[0]+'-gear.webp">'}

// English keeps its original save fields. Other subjects have separate progress.
let subject=0,track,flight=false,fxToken=0;
const blankPath=()=>({stage:0,stars:{},miss:[],record:0});
const pathFor=i=>i===0?S:S.tracks[i];
const physical=()=> (g<2?6:4)+(S.hero===3?2:0)+(S.slot===0?2:0)+(S.form>=2?1:0)+Math.min(3,Math.floor((level()-1)/2));
function distinctMistakes(list){
 const seen=new Set();return list.filter(id=>{
 const k='pwslte'.includes(id[0])?'word'+id.slice(1):id;
 if(seen.has(k))return false;seen.add(k);return true
 })
}
function loadGrade(n){
 g=data.grade=n;S=data.saves[n]??=fresh();
 if(S.items.includes(1)||S.slot===1){S.revive=true;S.items=S.items.filter(k=>k!==1);if(S.slot===1)S.slot=-1}
 S.miss=distinctMistakes(S.miss);S.tracks??=subjects.map(()=>blankPath());S.gardens??=crew.map(()=>[]);S.drawings??=[];
 // A legacy purchase covered all five homes. Keep both ownership and placement.
 S.ownedDecor??=crew.map((_,i)=>[...new Set([...(S.decor||[]),...S.gardens[i]])]);
 subject=S.subject||0;track=pathFor(subject);H=crew[S.hero];save();home()
}
function selectSubject(i){
 subject=S.subject=i;track=pathFor(i);save();
}
function bar(){
 drawFamilyButton();
 $('cash').innerHTML=icon('coin')+(S.coins+(b?.money||0));
 $('sound').innerHTML=icon(data.sound?'sound':'silent');$('sound').setAttribute('aria-label',data.sound?'關閉音效及自動朗讀':'開啟音效及自動朗讀');
 $('help').innerHTML=icon('gear');
 game.classList.toggle('still',!data.motion);game.style.setProperty('--element',H[9]);
 const missed=subjects.reduce((total,_,i)=>total+pathFor(i).miss.length,0);
 const options=b?[['home','回小屋','<img src="house'+S.hero+'.webp" alt="">'],['map','冒險地圖',icon('map')],['shop','商店',icon('shop')],['review','複習本',icon('book')]]:[['team','選擇出動',art(S.hero,S.form)],['shop','小島商店',icon('shop')],['studio','自由畫室',tile(3)],['review','複習本',icon('book')]];
 $('nav').innerHTML=options.map(([id,n,p])=>'<button data-act="'+id+'">'+p+n+(id==='review'&&missed?'<em>'+missed+'</em>':'')+'</button>').join('');
 if(!b)return;
 $('stage').innerHTML='<strong>'+(b.mode==='quest'?(b.hard?'進階 ':'')+subjects[subject]+' '+stageName(b.stage):b.mode==='exam'?'十題小測驗':'錯題複習')+'</strong><span class="steps">'+(b.mode==='quest'?Array.from({length:6},(_,i)=>'<i class="'+(i===b.stage%6?'now':track.stars[b.world*6+i]?'done':'')+'"></i>').join(''):Math.min(b.ids.length,b.at+1)+' / '+b.ids.length)+'</span>';
}
function clearCombat(){
 fxToken++;flight=locked=false;paint=null;pop.close();stopAudio();
 $('fx').className='';$('fx').replaceChildren();$('question').className='';$('question').replaceChildren();$('hero').className='unit';$('enemy').className='unit';$('intent')?.replaceChildren();$('motes')?.remove()
}
function home(){
 clearCombat();b=q=null;bar();game.classList.add('atHome');game.dataset.world='home';
 game.style.backgroundImage='url('+H[0]+'-arena.webp)';
 let i=S.hero,n=S.xp[i],c=cabinNames[i];
 const furnishings=S.gardens[i].map(k=>'<button class="decor d'+k+'" data-act="garden" aria-label="'+decor[i][k]+'">'+badge(i,k)+'</button>').join('');
 const pic=S.drawings[i]?'<button class="frame" data-act="studio" aria-label="我的畫作"><img alt="我的畫" src="'+S.drawings[i]+'"></button>':'';
 $('home').innerHTML='<div class="sign"><small>恐龍小屋</small><b>'+H[1]+'的'+c+'</b></div><div class="yard"><button class="cottage" data-act="garden" aria-label="裝飾'+c+'"><img src="house'+i+'.webp" alt="'+c+'"></button><button class="resident" data-act="petTalk" aria-label="和'+H[1]+'說話">'+art(i,1)+'</button><button class="identity" data-act="team"><span><i class="element">'+H[3]+'</i> '+H[1]+' <small>Lv.'+level()+'</small></span><span class="meter">'+icon('heart')+'<b>'+physical()+' / '+physical()+'</b><span class="xp" title="升級進度">'+[0,1,2].map(k=>'<i class="'+(n%3>k?'lit':'')+'"></i>').join('')+'</span></span></button>'+furnishings+pic+'</div><button data-act="map" class="go">'+icon('map')+'選擇關卡 <span>›</span></button>';
 const bubble=document.createElement('div');
 bubble.className='greeting';
 bubble.setAttribute('role','group');bubble.setAttribute('aria-label',H[1]+'說');
 const name=document.createElement('bdi');
 name.textContent=captainName()+'，';
 const prompt=document.createElement('span');
 prompt.textContent='今天想去哪裡冒險呢？';
 bubble.append(name,prompt);
 document.querySelector('#home .sign').after(bubble)
}
function talk(){
 const p=document.querySelector('.resident');p.classList.remove('bounce');void p.offsetHeight;p.classList.add('bounce');notice(H[1]+'說「'+captainName()+'，'+forForm(S.hero,S.form)[0]+'」');sound()
}
function tabs(a,chosen){
 return '<div class="subjects">'+subjects.map((name,i)=>action(a,tile(i)+name,i,i===chosen?'selected':'')).join('')+'</div>'
}
function shop(tab=0){
 const i=S.hero,n=S.xp[i],f=maxForm(i);
 let body='<div class="tabs store">'+['裝備','升級進化','小屋裝飾'].map((t,k)=>action('shopTab',t,k,k===tab?'selected':'')).join('')+'</div>';
 const item=(asset,title,desc,btn)=>'<div class="item"><span>'+asset+'</span><div><b>'+title+'</b><small>'+desc+'</small></div>'+btn+'</div>';
 const pay=n=>icon('coin')+n;
 if(tab===0)body+='<p>裝備一次穿一件，買好就穿上。果露可另外帶。</p>'+gear.map(([name,desc,cost],k)=>item(itemIcon(k),k===3?H[8]:name,desc,k===1?(S.revive?'<b>已帶 1 瓶</b>':action('potion','購買<br>'+pay(cost),k)):action('equip',S.slot===k?'卸下':S.items.includes(k)?'穿戴':'購買<br>'+pay(cost),k,S.slot===k?'selected':''))).join('')+'<p>專屬裝備隨夥伴切換。'+(b?'換裝會回到小屋。':'')+'</p>';
 if(tab===1){
 body+='<p>'+H[1]+' · Lv.'+level()+'　成長值 '+n+'<br>每次通關加 1 點，每 3 點升一級。等級 3、5、7 各增加 1 顆心。</p>';
 const goal=f<2?2:5;
 body+=item(art(i,1),'夥伴訓練','成長值 +1，達標自動進化。',n>=18?'訓練完成':action('train','訓練<br>'+pay(12),1));
 if(f<3&&goal-n>1)body+=item(art(i,f+1),'進化成'+formName(i,f+1),'補足 '+(goal-n)+' 點成長值並選用。',action('train','進化<br>'+pay((goal-n)*12),goal-n));
 if(f<3&&goal-n===1)body+=item(art(i,f+1),'進化成'+formName(i,f+1),'再訓練或通關 1 次自動進化。','');
 if(f>=3)body+=item(art(i,4),'五龍合體',S.xp.filter(x=>x>=5).length+' / 5 位夥伴已取得機甲。',f===4?action('fusion','選用'):'待解鎖');
 body+='<p>可免費靠闖關進化。去恐龍小隊切換要訓練的夥伴。</p>'+action('team','恐龍小隊')
 }
 if(tab===2)body+='<div class="shopHome" style="background-image:url('+H[0]+'-arena.webp)"><img src="house'+i+'.webp" alt=""><strong>'+H[1]+'的'+cabinNames[i]+'</strong></div><p>這些裝飾只放在這間小屋。<br>買一次，就能隨時收起或擺放。</p>'+decor[i].map((name,k)=>{
 const on=S.gardens[i].includes(k);
 return item(badge(i,k),name,['花圃','小徑旁','庭院','門口','階梯旁'][k],action('decorate',on?'收起':S.ownedDecor[i].includes(k)?'擺放':'購買<br>'+pay(prices[k]),k,on?'selected':''))
 }).join('')+'<p>購買後自動擺放。'+(b?'布置會回到小屋。':'')+'</p>';
 panel('小島商店　'+pay(S.coins),body+'<div class="bottomActions">'+action('close','完成，回小屋','','primary')+'</div>')
}
function buy(a,i,confirmed=false){
 if(a==='equip'&&i===1||a==='potion'&&S.revive)return;
 const tab=a==='decorate'?2:['fusion','train'].includes(a)?1:0;
 let cost=0,j=S.hero,what='';
 if(a==='equip')cost=S.items.includes(i)?0:gear[i][2];
 if(a==='potion')cost=gear[1][2];
 if(a==='train')cost=i*12;
 if(a==='decorate')cost=S.ownedDecor[j].includes(i)?0:prices[i];
 if(cost>S.coins)return notice('還差 '+(cost-S.coins)+' 枚金幣，先去冒險吧！');
 if(cost&&!confirmed){
 const name=a==='train'?H[1]+'訓練，成長值 +'+i:a==='decorate'?'<span class="previewDecor">'+badge(j,i)+'</span>把「'+decor[j][i]+'」放進<br>'+H[1]+'的'+cabinNames[j]:i===3?H[8]:gear[i][0];
 return panel('確認購買','<p>'+name+'</p><p>要花 '+cost+' 枚金幣嗎？<br>買好會自動儲存，剩下 '+(S.coins-cost)+' 枚。</p><div class="bottomActions">'+action('shopTab','取消',tab)+action('pay','確定購買',a+'-'+i,'primary')+'</div>')
 }
 S.coins-=cost;
 if(a==='potion'){S.revive=true;save();home();return notice('已帶上復活果露，愛心用完就會自動補滿！')}
 if(a==='equip'){
 if(!S.items.includes(i))S.items.push(i);S.slot=S.slot===i?-1:i;what=S.slot<0?'已卸下裝備':'已穿戴 '+(i===3?H[8]:gear[i][0])
 }else if(a==='train'){
 const old=maxForm(j);S.xp[j]+=i;const f=maxForm(j);if(f>old)S.form=f;
 what=f>old?'解鎖 '+formName(j,f)+'！':H[1]+' 成長值 +'+i
 }else if(a==='fusion'){S.form=4;what='五龍合體！'}
 else{
 if(!S.ownedDecor[j].includes(i))S.ownedDecor[j].push(i);
 const items=S.gardens[j],on=items.includes(i);
 S.gardens[j]=on?items.filter(k=>k!==i):items.concat(i);what=(on?'已收起':'已擺放')+decor[j][i]
 }
 save();home();notice(what);sound()
}


function review(){
 const rows=[],seen=new Set();
 track.miss.forEach((id,i)=>{
 const t=lesson(id,g);
 if(seen.has(t.topic))return;seen.add(t.topic);
 const text=t.word||t.draw?t.topic:t.topic+'<small>'+describe(t.a)+' · '+t.why+'</small>';
 rows.push('<div class="item"><div>'+text+'</div>'+(t.draw?'':action('listen',icon('sound'),i))+'</div>')
 });
 panel('複習本',tabs('reviewSubject',subject)+'<p>答錯的題目會在冒險時再出現，答對就能從這裡移除。</p><div class="row">'+(track.miss.length?action('practice','複習 '+Math.min(track.miss.length,10)+' 題','','primary'):'')+action('exam','十題小測驗')+'</div><p>'+subjects[subject]+'測驗最佳成績 '+track.record+' / 10</p>'+(rows.join('')||'<div class="result">'+art(S.hero,1)+'<p>目前沒有錯題！</p></div>'))
}
function settings(){
 panel('設定與玩法','<p>龍咚冒險隊<br>DinoDon Learning Quest</p>'+playerTools()+'<p>戰鬥動畫控制恐龍出招、怪物反擊和場景動態。點一下就會切換並儲存。</p><div class="row">'+action('slow',data.slow?'慢速朗讀':'一般語速')+action('motion',data.motion?'戰鬥動畫開':'戰鬥動畫關')+'</div><p>在小屋按「選擇關卡」，選年級、主題和關卡，再按「出發冒險」。選對答案才能出招，每連對 3 題多造成 3 點傷害。幼兒園按 A 到 C，小學按 A 到 D 選答案，按 Enter 繼續。</p><p>敵人每 2 回合出招。小怪遇到答錯會提早攻擊，重新倒數。首領每兩回合交替施放夜翼重擊與吸星術，蓄力時答錯也會被反擊。出招時答對只扣 1 點，答錯扣 2 點（進階 3 點），吸星術還會讓首領回復最多 8 點，同一回合最多攻擊一次。每連對 3 題可獲得護盾，抵擋下一擊。先擊敗敵人就不會被反擊。愛心歸零時，有復活果露就自動用掉一瓶補滿愛心，沒有就要重試，每場開始恢復滿心。</p><p>在地圖切換進階模式，敵方體力提高，題目更難，普通攻擊答錯扣 2 點，答題與通關都有 2 倍金幣。複習與測驗不扣心。畫圖用手指塗格，也能在自由畫室畫畫。</p><p>每個年級各自存檔，五科共用恐龍和金幣。切換年級、換裝、回家或另開挑戰會放棄本場未結算的獎勵。</p><p>'+(persistent?'本機進度和畫作存在這個瀏覽器，清除網站資料會失去本機存檔。點右上角頭像管理小孩檔案，用 Google 登入並選好小孩檔案後，進度會自動同步到雲端。':'目前無法儲存進度。')+'中文及英文句子朗讀使用裝置語音。</p><a href="credits.html" target="_blank" rel="noopener">圖卡與製作</a><div class="bottomActions">'+action('close','完成','','primary')+'</div>')
}
function readAloud(t,manual=false,solution=false){
 if(!t||t.draw||(!manual&&!data.sound))return;
 if(!t.zh)return speak(solution?t.full:t.voice,manual);
 stopAudio();
 if(!window.speechSynthesis){if(manual)notice('請先安裝中文語音。');return}
 let words=solution?t.why:t.prompt;
 if(!solution&&t.label.startsWith('找規律'))words=t.label+words;
 if(!solution&&t.sequence)words+=' '+t.sequence.join('，');
 if(!solution&&t.id[0]==='N'&&g<2)words+=' '+t.choices.join('，');
 words=describe(words).replaceAll('×','乘').replaceAll('÷','除以').replaceAll('−','減').replaceAll('＋','加').replaceAll('↑','向上').replaceAll('→','向右').replaceAll('↓','向下').replaceAll('←','向左');
 const u=new SpeechSynthesisUtterance(words);u.lang='zh-TW';u.rate=data.slow?.84:1;
 u.onerror=e=>{if(manual&&!['interrupted','canceled'].includes(e.error))notice('這個裝置暫時無法朗讀中文。')};speechSynthesis.speak(u)
}
function start(stage=track.stage,mode='quest',ids=[]){
 clearCombat();game.classList.remove('atHome');$('home').replaceChildren();
 const world=Math.floor(stage/6),hp=physical(),artRound=subject===3;
 const blows=artRound?1+Number(boss(stage))+Number(S.hard):(g<2?3:4)+(boss(stage)?2:stage%6>=3?1:0)+(S.hard?2:0);
 b={stage,subject,hard:S.hard,mode,world,ids,at:0,wrong:0,combo:0,shield:false,clock:2,strikes:0,hp,max:hp,mp:blows*10,total:blows*10,money:0,enemy:boss(stage)?3:stage%3,recent:[],correct:0};
 if(mode!=='quest'){b.mp=b.total=ids.length*10;b.enemy=mode==='exam'?3:1}
 game.dataset.world=world;
 let sky=document.createElement('div');sky.id='motes';sky.setAttribute('aria-hidden','true');game.prepend(sky);
 sky.innerHTML=Array.from({length:18},(_,i)=>'<i style="left:'+((i*37+4)%99)+'%;bottom:'+(33+i*17%52)+'%;animation-delay:-'+(i*.7)+'s"></i>').join('');
 game.style.backgroundImage='url('+worlds[world][1]+'.webp)';
 fighters();next()
}
function fighters(){
 function unit(hero,name,hp,max,pic){
 const meter=lifeBar(hp,max,hero);
 const cue='<div class="cue" id="'+(hero?'heroAction':'intent')+'" role="status" aria-label="'+name+'的行動"></div>';
 return '<div class="stat"><div class="name">'+(hero?'<span><i class="element">'+H[3]+'</i> '+name+'</span>':name)+'<small>Lv.'+(hero?level():b.stage+1)+'</small></div>'+meter+'</div>'+cue+'<div class="actor">'+pic+'</div>'
 }
 $('hero').innerHTML=unit(true,H[1],b.hp,b.max,art(S.hero,S.form)+(S.slot>=0?'<span class="buddy">'+itemIcon(S.slot)+'</span>':''));
 $('hero').dataset.form=S.form;
 $('enemy').innerHTML=unit(false,foes[b.enemy],b.mp,b.total,'<img src="foe'+b.enemy+'.webp" alt="'+foes[b.enemy]+'">');
 $('enemy').classList.toggle('boss',b.enemy===3);
 showIntent();
}
function next(){
 locked=false;
 let id=b.ids[b.at]||questionId(subject,g,b.stage,b.at,b.hard);
 if(b.mode==='quest'&&b.at===2){const missed=track.miss.filter(x=>x.startsWith('X')===b.hard);if(missed.length)id=choose(missed)}
 if(b.mode==='quest'&&b.recent.includes(id))for(let j=1;j<=8&&b.recent.includes(id);j++)id=questionId(subject,g,b.stage,b.at+j,b.hard);
 if(subject===3&&paint?.retry)id=paint.id;
 q=lesson(id,g);
 if(!b.hard&&!subject&&g===0&&b.stage===0&&b.at===0&&b.mode==='quest'&&S.clears===0){
 q.choices=['banana','apple','strawberry'];q.choicePics=Object.fromEntries(cards.filter(c=>q.choices.includes(c[0])).map(c=>[c[0],c[2]]))
 }
 b.recent.push(id);b.recent=b.recent.slice(-3);bar();
 if(q.draw)return paintTask();
 renderChoices(q);
 if(b.mode!=='exam'&&(['p','l','s','t'].includes(id[0])||q.expert&&!subject&&g<3||q.zh&&g<2))readAloud(q)
}
function answer(i){
 if(locked||!q||i<0||i>=q.choices.length)return;
 const btns=[...document.querySelectorAll('.answers button')];if(!q.draw&&btns[i]?.disabled)return;
 locked=true;let ok=q.choices[i]===q.a;
 btns.forEach((e,j)=>{e.disabled=true;e.classList.toggle('right',q.choices[j]===q.a);e.classList.toggle('wrong',!ok&&j===i)});
 stopAudio();sound(ok);
 let hit=0,healed=0;
 if(ok){
 b.combo++;b.correct++;b.money+=(S.hero===2?4:2)*(b.mode==='quest'&&b.hard?2:1);
 if(b.combo%2===0&&S.hero===0&&b.hp<b.max){healed=1;b.hp++}
 if(b.combo%3===0&&b.mode==='quest')b.shield=true;
 const dmg=b.mode==='quest'?10+(S.hero===1?2:0)+(S.hero===4&&b.combo%2===0?8:0)+(S.slot===3?4:0)+(S.form>=3?S.form===4?6:2:0)+(b.combo%3===0?3:0):10;
 hit=Math.min(dmg,b.mp);b.mp-=hit;
 track.miss=track.miss.filter(v=>v!==q.id&&(!q.word||lesson(v,g).word!==q.word))
 }else{
 b.combo=0;b.wrong++;
 if(!track.miss.includes(q.id))track.miss.push(q.id);if(!subject)track.miss=distinctMistakes(track.miss)
 }
 const back=b.mode==='quest'&&b.mp>0?counter(ok):{};
 save();$('cash').innerHTML=icon('coin')+(S.coins+b.money);
 const end=!b.mp||b.mode!=='quest'&&b.at+1===b.ids.length||b.hp<=0;
 reportAnswer(i,ok,end,back.revived);
 animateTurn({hit,healed,...back});
 if(!q.draw&&(!q.zh||g<2))readAloud(q,false,true)
}
function advance(){
 if(!locked||flight)return;stopAudio();locked=false;
 $('fx').className='';$('fx').innerHTML='';$('hero').classList.remove('ouch','attack');$('enemy').classList.remove('ouch','attack');$('question').className='';
 b.at++;if(!b.mp||b.mode!=='quest'&&b.at===b.ids.length||b.hp<=0){finish();return}
 fighters();next()
}


function finish(){
 let won=b.mode!=='quest'||b.hp>0,earned=b.money+(won?((S.slot===2?10:0)+(b.mode==='quest'?(boss(b.stage)?25:10):0))*(b.mode==='quest'&&b.hard?2:1):0);
 let notes='',stars=b.wrong===0?3:b.wrong===1?2:1;
 if(b.mode==='quest'&&won){
 const old=crew.map((_,i)=>maxForm(i)),was=level();
 track.stars[b.stage]=Math.max(track.stars[b.stage]||0,stars);
 track.stage=Math.min(41,Math.max(track.stage,b.stage+1));S.clears++;S.xp[S.hero]++;
 crew.forEach((c,i)=>{const f=maxForm(i);if(f>old[i]&&(f<4||S.hero===i)){
 notes+='<div class="reward">'+art(i,f)+'<span>'+(f===1?c[1]+' 孵化了！':'解鎖 '+formName(i,f))+'</span></div>';
 if(i===S.hero)S.form=f
 }});
 if(boss(b.stage))notes+='<p>'+worlds[b.world][0]+'的故事頁已找回！</p>';
 if(level()>was)notes+='<p>'+H[1]+' 升到 Lv.'+level()+'！'+([3,5,7].includes(level())?' 體力上限 +1':'')+'</p>'
 }
 if(b.mode==='exam')track.record=Math.max(track.record,b.correct);
 S.coins+=earned;b.money=0;save();bar();
 const complete=b.stage===41&&won&&b.mode==='quest';
 const title=b.mode==='exam'?'小測驗 '+b.correct+' / 10':b.mode==='review'?'複習完成':!won?'愛心用完了，休息再出發':complete?subjects[subject]+'全通關！':'關卡勝利！';
 panel(title,'<div class="result">'+(won&&b.mode==='quest'?'<div class="stars">'+starRow(stars)+'</div>':art(S.hero,S.form))+'<p>答對 '+b.correct+' 題　'+icon('coin')+' +'+earned+(b.hard&&b.mode==='quest'?'（已加倍）':'')+'</p>'+notes+'<p>'+(track.miss.length?'這科還有 '+track.miss.length+' 道錯題，隨時可以再練習。':H[1]+'說「'+forForm(S.hero,S.form)[0]+'」')+'</p><div class="row">'+action('home','回小屋')+(b.mode==='quest'?action('restart','再玩一次',b.stage):action('openMap','選擇關卡'))+(won&&b.mode==='quest'&&!complete?action('restart','下一關 ›',b.stage+1,'primary'):track.miss.length?action('practice','練習錯題','','primary'):'')+'</div></div>',true)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 voiceReady=true;
 const a=el.dataset.act,i=+el.dataset.i;
 if(b&&!pop.open&&Object.prototype.hasOwnProperty.call(exitNames,a))return requestExit(a);
 if(a==='leave')return leaveTo(el.dataset.i);
 if(locked&&!pop.open&&!['continue','sound','answer','home'].includes(a)){notice('請先看這題的結果。');return}
 if(a==='answer')return answer(i);
 if(a==='continue')return advance();
 if(a==='say')return readAloud(q,true);
 if(a==='sound'){data.sound=!data.sound;save();bar();if(!data.sound)stopAudio();else if(!locked&&$('question').querySelector('[data-act=say]'))readAloud(q,true);return}
 if(a==='home')return home();
 if(a==='petTalk')return talk();
 if(a==='close'){if($('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))return;pop.close();if(b)selectSubject(b.subject);bar();return}
 if(a==='studio')return studio();
 if(['color','thick','blank','undo','hang'].includes(a))return studioAction(a,i,el);
 if(q?.draw&&['clearGrid','checkGrid'].includes(a))return drawAction(a);
 if(a==='settings')return settings();
 if(a==='slow'||a==='motion'){data[a]=!data[a];game.classList.toggle('still',!data.motion);save();return settings()}
 if(childToolsAction(a)||familyAction(a,i,el))return;
 if(a==='grades')return gradesPanel();
 if(a==='pickGrade')return gradesPanel(i);
 if(a==='switch'){const chosen=subject;loadGrade(i);selectSubject(chosen);return mapPanel()}
 if(a==='openMap'){home();return mapPanel()}
 if(a==='subject'||a==='reviewSubject'){selectSubject(i);return a==='subject'?mapPanel():review()}
 if(a==='map'||a==='world')return mapPanel(a==='world'?i:b?.world);
 if(a==='restart'&&i<=track.stage)return start(i);
 if(a==='hard'){S.hard=!S.hard;save();const pos=pop.scrollTop;mapPanel(worldChoice,stepChoice);pop.scrollTop=pos;return}
 if(a==='chooseStage')return mapPanel(worldChoice,i);
 if(a==='launch'&&stepChoice<=track.stage)return start(stepChoice);
 if(a==='goLatest')return mapPanel();
 if(a==='team'||a==='pet')return team(a==='pet'?i:S.hero);
 if(a==='form')return team(candidate.i,i);
 if(a==='petBack')return maxForm(candidate.i)?team(candidate.i,1):team();
 if(a==='deploy')return approveDeploy();
 if(a==='shop'||a==='shopTab'||a==='garden')return shop(a==='garden'?2:i||0);
 if(a==='pay'){const [kind,num]=el.dataset.i.split('-');return buy(kind,+num,true)}
 if(['potion','equip','decorate','train','fusion'].includes(a))return buy(a,i);
 if(a==='review')return review();
 if(a==='listen')return readAloud(lesson(track.miss[i],g),true);
 if(a==='practice')return start(track.stage,'review',mix(track.miss).slice(0,10));
 if(a==='exam'){
 const ids=new Set();let offset=Math.floor(Math.random()*42);
 for(let j=0;ids.size<10&&j<100;j++)ids.add(questionId(subject,g,(offset+j)%42,j%5,S.hard));
 if(subject===4&&!S.hard)return start(track.stage,'exam',mix(facts[g].map((_,i)=>'N'+i)).slice(0,10));
 return start(track.stage,'exam',mix(ids))
 }
});
pop.addEventListener('cancel',e=>{if(pop.dataset.done==='yes'||$('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))e.preventDefault();else if(b)selectSubject(b.subject)});
document.addEventListener('keydown',e=>{
 if(!b||pop.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 const i='abcd'.indexOf(e.key.toLowerCase());
 if(i>=0&&!q.draw){voiceReady=true;answer(i)}
 if(e.key==='Enter'&&locked&&(!e.target.closest?.('button')||e.target.dataset.act==='continue')){e.preventDefault();advance()}
});
loadGrade(data.grade);initFamily();
