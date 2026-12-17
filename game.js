'use strict';
const $=id=>document.getElementById(id),game=$('game'),pop=$('pop');
const crew=[
 ['rex','沃特','Wato','水','暴龍','消防車',null,null,'海龍水炮','#37dafa'],
 ['ridge','梅透','Meto','金','三角龍','鑽地機',null,null,'星核破岩鑽','#d4dcff'],
 ['branch','伍迪','Wudi','木','腕龍','抓斗車',null,null,'森龍翠晶爪','#78e743'],
 ['ankylosaur','厄提','Erti','土','甲龍','挖土機',null,null,'地龍鎮岳盾','#ffd43b'],
 ['pterosaur','法亞','Faya','火','翼龍','戰鬥機',null,null,'鳳凰雙焰刃','#ff7849']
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
const formName=(i,n)=>['恐龍蛋',crew[i][4],crew[i][5],'機甲','五龍王'][n];
const art=(i,n)=>n===4||n===3&&i===0?dressed(i,n):'<img src="'+asset(i,n,n>=1&&worn(specialty(i,n)))+'" alt="'+crew[i][1]+formName(i,n)+'">';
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
function stopAudio(){lastSpeak++;highlight64();player.onended=player.onerror=null;player.pause();window.speechSynthesis?.cancel()}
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


// English keeps its original save fields. Other subjects have separate progress.
let subject=0,track,flight=false,fxToken=0;
const blankPath=()=>({stage:0,stars:{},miss:[],record:0});
const pathFor=i=>i===0?S:S.tracks[i];
const physical=()=>lifeAt(S.hero,S.form);
function distinctMistakes(list){
 const seen=new Set();return list.filter(id=>{
 const k='pwslte'.includes(id[0])?'word'+id.slice(1):id;
 if(seen.has(k))return false;seen.add(k);return true
 })
}
function loadGrade(n){
 grantTestContent(data);
 g=data.grade=n;S=data.saves[n]??=fresh();
 if(S.items.includes(1)||S.slot===1){S.revive=true;S.items=S.items.filter(k=>k!==1);if(S.slot===1)S.slot=-1}
 S.miss=distinctMistakes(S.miss);S.tracks??=subjects.map(()=>blankPath());S.gardens??=crew.map(()=>[]);S.drawings??=[];
 // A legacy purchase covered all five homes. Keep both ownership and placement.
 S.ownedDecor??=crew.map((_,i)=>[...new Set([...(S.decor||[]),...S.gardens[i]])]);
 initKit();house.init();initGrowth(S);journal.init();
 subject=S.subject||0;track=pathFor(subject);H=crew[S.hero];save();home();queueMicrotask(parentTimer.check)
}
function selectSubject(i){
 subject=S.subject=i;track=pathFor(i);save();
}
function bar(){
 drawFamilyButton();
 $('cash').innerHTML=icon('coin')+(S.coins+(b?.money||0));
 $('sound').innerHTML=icon(data.sound?'sound':'silent');$('sound').setAttribute('aria-label',data.sound?'關閉音效及自動朗讀':'開啟音效及自動朗讀');
 $('help').innerHTML=icon('gear');
 game.classList.toggle('still',!data.motion);game.style.setProperty('--element',S.form===4?'#ffe675':H[9]);
 const missed=subjects.reduce((total,_,i)=>total+pathFor(i).miss.length,0);
 const options=b?[['home','回小屋','<img src="'+cabinArt(houseId())+'" alt="">'],['map','冒險地圖',icon('map')],['shop','商店',icon('shop')],['review','複習本',icon('book')]]:[['team','冒險小隊',art(S.hero,S.form)],['shop','商店',icon('shop')],['rmEnter','恐龍小屋','<img src="'+cabinArt(houseId())+'" alt="">'],['review','複習本',icon('book')]];
 $('nav').innerHTML=options.map(([id,n,p])=>'<button data-act="'+id+'">'+p+n+(id==='review'&&missed?'<em>'+missed+'</em>':'')+'</button>').join('');
 if(!b)return;
 $('stage').innerHTML='<strong>'+(b.mode==='quest'?(b.hard?'進階 ':'')+subjects[subject]+' '+stageName(b.stage):b.mode==='exam'?'十題小測驗':'錯題複習')+'</strong><span class="steps">'+(b.mode==='quest'?Array.from({length:6},(_,i)=>'<i class="'+(i===b.stage%6?'now':track.stars[b.world*6+i]?'done':'')+'"></i>').join(''):Math.min(b.ids.length,b.at+1)+' / '+b.ids.length)+'</span>';
}
function clearCombat(){
 journal.stop();fxToken++;flight=locked=false;paint=null;pop.close();stopAudio();
 $('fx').className='';$('fx').replaceChildren();$('question').className='';$('question').replaceChildren();$('hero').className='unit';$('enemy').className='unit';$('intent')?.replaceChildren();$('motes')?.remove()
}
function home(){
 clearCombat();b=q=null;bar();game.classList.add('atHome');game.dataset.world='home';
 game.style.backgroundImage='url('+homeScene(houseId())+')';
 let i=houseId(),c=cabinNames[i];
 game.dataset.palace=String(i===5);
 $('home').innerHTML='<div class="sign"><small>恐龍小屋</small><b>'+partner()+'的'+c+'</b></div><div class="yard"><div class="cottage"><img src="'+cabinArt(i)+'" alt="'+c+'"></div><button class="resident" data-act="petTalk" aria-label="和'+partner()+'說話">'+dressed(S.hero,S.form,undefined,true)+'</button><button class="identity" data-act="team"><span>'+medallion(S.form===4?5:S.hero)+' '+partner()+' <small>Lv.'+level()+'</small></span><span class="meter">'+icon('heart')+'<b>'+physical()+' / '+physical()+'</b></span></button></div><button data-act="map" class="go">'+icon('map')+'選擇關卡 <span>›</span></button>';
 const bubble=document.createElement('div');
 bubble.className='greeting';
 bubble.setAttribute('role','group');bubble.setAttribute('aria-label',partner()+'說');
 const name=document.createElement('bdi');
 name.textContent=captainName()+'，';
 const prompt=document.createElement('span');
 prompt.textContent='今天想去哪裡冒險呢？';
 bubble.append(name,prompt);
 const completed=journal.values(journal.daily()).filter((n,i)=>n>=journal.targets[i]).length;
 const sign=document.querySelector('#home .sign'),row=document.createElement('div');
 row.className='bookDock';sign.before(row);
 row.innerHTML=action('bookPage',icon('star')+'任務<small>'+completed+'/3</small>',0)+action('bookPage',icon('book')+'圖鑑',1);
 row.firstElementChild.after(sign);row.after(bubble)
}
function talk(){
 const p=document.querySelector('.resident');p.classList.remove('bounce');void p.offsetHeight;p.classList.add('bounce');notice(partner()+'說「'+captainName()+'，'+forForm(S.hero,S.form)[0]+'」');sound()
}
function tabs(a,chosen){
 return '<div class="subjects">'+subjects.map((name,i)=>action(a,tile(i)+name,i,i===chosen?'selected':'')).join('')+'</div>'
}
function shop(tab=0,slot=0,stay=false,growIndex=S.hero){
 if(tab===2)return house.open(true);
 if(tab===0&&!stay)fitting={i:S.hero,n:S.form};

 let body='<div class="tabs store">'+['裝備','升級進化','小屋裝飾'].map((t,k)=>action('shopTab',t,k,k===tab?'selected':'')).join('')+'</div>';
 const item=(asset,title,desc,btn)=>'<div class="item"><span>'+asset+'</span><div><b>'+title+'</b><small>'+desc+'</small></div>'+btn+'</div>';
 const pay=n=>icon('coin')+n;
 if(tab===0)body+=kitView(slot);
 if(tab===1)body+=growthShop(growIndex);
 panel('商店　'+pay(S.coins),body+'<div class="bottomActions">'+(tab===0?kitFooter():action('pet','冒險小隊',growIndex)+action('close','完成，回小屋','','primary'))+'</div>')
}
function buy(a,i,confirmed=false){
 if(a!=='potion'||S.revive)return;
 const cost=45;
 if(cost>S.coins)return notice('還差 '+(cost-S.coins)+' 枚金幣，先去冒險吧！');
 if(!confirmed)return panel('確認購買','<p>'+relicIcon(13,'復活果露')+' 復活果露</p><p>花 45 枚金幣，還剩 '+(S.coins-cost)+' 枚。</p><div class="bottomActions">'+action('shopTab','取消',0)+action('pay','確定購買','potion-1','primary')+'</div>');
 S.coins-=cost;S.revive=true;save();home();notice('已帶上復活果露，愛心用完就會自動補滿！')
}


function review(){
 const rows=[],seen=new Set();
 track.miss.forEach((id,i)=>{
 const t=lesson(id,g);
 if(seen.has(t.topic))return;seen.add(t.topic);
 const text=t.word||t.draw?t.topic:t.topic+'<small>'+describe(t.a)+' · '+t.why+'</small>';
 rows.push('<div class="item"><div>'+text+'</div>'+(t.draw&&!t.listen?'':action('listen',icon('sound'),i))+'</div>')
 });
 panel('複習本',tabs('reviewSubject',subject)+'<p>在同區冒險時可能遇到錯題。也可以在這裡複習，答對就能移除。</p><div class="row">'+(track.miss.length?action('practice','複習 '+Math.min(track.miss.length,10)+' 題','','primary'):'')+action('exam','十題小測驗')+'</div><p>'+subjects[subject]+'測驗最佳成績 '+track.record+' / 10</p>'+(rows.join('')||'<div class="result">'+dressed(S.hero,S.form)+'<p>目前沒有錯題！</p></div>'))
 if(junior64())pop.querySelectorAll('.item>div').forEach(mark64)
}
function settings(){
 panel('設定與玩法','<p>龍咚冒險隊<br>DinoDon Learning Quest</p>'+(!b?'<div class="logOptions">'+action('bookPage',icon('grade')+' 家長學習報告',2,'primary')+action('adaptive','智慧難度 '+(data.fixed?'關':'開'))+'</div><p>分年級、科目與模式看最近 10 題冒險。未滿 10 題先照關卡出題。答對 9～10 題加深練習，6～8 題維持原難度，0～5 題先打基礎。只在同一區內調整題目，最多前後移動兩關的練習範圍。年級、敵人與獎勵不變。</p>':'')+parentTimer.settingsRow()+playerTools()+'<p>戰鬥動畫控制換裝特效、恐龍出招、怪物反擊和場景動態。點一下就會切換並儲存。</p><div class="row">'+action('slow',data.slow?'慢速朗讀':'一般語速')+action('motion',data.motion?'戰鬥動畫開':'戰鬥動畫關')+'</div><p>在小屋按「選擇關卡」，選年級、主題和關卡，再按「出發冒險」。選對答案才能出招，每連對 3 題多造成 3 點傷害。幼兒園按 A 到 C，小學按 A 到 D 選答案，按 Enter 繼續。</p><p>越後面的關卡，敵人的體力和攻擊力越高。到商店的「升級進化」花金幣升級，每級體力和攻擊各加 1 點。等級達標並完成任務後，花金幣進化。敵人通常每兩回合出招，答錯會提早反擊。答對可減輕傷害，也能避開首領的回血、護壁、蓄力和追擊。最後一關首領出招時，答對仍會受到一般 5 點、進階 6 點傷害，再扣除土系減傷。沃特每場累計答對 3 題就回血，答錯也會接著算。厄提每次挨打都能減傷，最少扣 0 點。法亞要連續答對 2 題才會加強攻擊。穿戴當前型態的專屬裝備，天生能力加倍。先擊敗敵人就不會被反擊。愛心歸零時，有復活果露就自動用掉一瓶補滿愛心，沒有就要重試，每場開始恢復滿心。</p><p>在地圖切換進階模式，敵人更強，還會遇到跨科任務，答題與通關都有 2 倍金幣。複習與測驗不扣心。畫圖用手指塗格，也能在「恐龍小屋」點「掛畫」再選「畫畫」。</p><p>各科依關卡難度選題。冒險偶爾會帶你複習錯題。每個年級各自存檔，五科共用恐龍和金幣。切換年級、換裝、回家或另開挑戰會放棄本場未結算的獎勵。</p><p>'+(persistent?'本機進度和畫作存在這個瀏覽器，清除網站資料會失去本機存檔。點右上角頭像管理小孩檔案，用 Google 登入並選好小孩檔案後，進度會自動同步到雲端。':'目前無法儲存進度。')+'中班到小二會依序念題目和選項，點小喇叭能單獨重聽。小一、小二的中文題目會顯示注音。部分句子使用裝置語音。</p><a href="credits.html" target="_blank" rel="noopener">圖卡與製作</a><div class="bottomActions">'+action('close','完成','','primary')+'</div>')
}
const taiwanClips=Object.create(null);
function spokenTW(t,solution=false){
 let words=solution?t.why:t.prompt;
 // A sequence is visual evidence. Never enumerate its pictures or give away the count.
 if(!solution&&t.label?.startsWith('找規律')&&!t.sequence)words=t.label+'。'+words;
 if(!solution&&subject===4&&g<2&&!t.choicePics&&!t.sequence&&!t.choices.some(c=>c in pictures))words+=' '+t.choices.join('，');
 return describe(words).replace(/(食物鏈.*)/,v=>v.replaceAll('→','，下一位是')).replace(/從(前|後)數第/g,'從$1鼠第').replaceAll('數一數','鼠一鼠').replace(/(只|再|往前|往後|從兩端|一個一個|一起)數(?!字|量|學)/g,'$1鼠')
  .replace(/(^|[^0-9第.])2\s*(隻|條|個|顆|朵|張|輪|本|支|枚|人|台|格|組|次|袋|盒|杯)/g,'$1兩$2')
  .replace(/(\d+)\/(\d+)/g,'$2分之$1').replaceAll('＝','等於').replaceAll('□','空格').replaceAll('×','乘以').replaceAll('÷','除以').replaceAll('−','減').replaceAll('＋','加').replaceAll('↑','向上').replaceAll('→','向右').replaceAll('↓','向下').replaceAll('←','向左').replace(/\s+/g,' ').trim()
}
function readAloud(t,manual=false,solution=false){
 if(t?.listen)return play63(solution?(t.reply||response64(t,true)):recital64(t,t===q&&!pop.open),manual);
 if(!t||t.draw||(!manual&&!data.sound))return;
 if(!t.zh)return speak(solution?t.full:t.voice,manual);
 stopAudio();
 const id=lastSpeak,words=spokenTW(t,solution);
 const native=()=>{
  if(id!==lastSpeak)return;
  if(!window.speechSynthesis){if(manual)notice('請先安裝臺灣華語語音。');return}
  const u=new SpeechSynthesisUtterance(words);u.lang='zh-TW';u.rate=data.slow?.84:1;
  const voices=speechSynthesis.getVoices().filter(v=>/^zh[-_](?:Hant[-_])?TW\b/i.test(v.lang));
  const voice=voices.find(v=>v.localService)||voices[0];
  if(voice)u.voice=voice;
  u.onerror=e=>{if(manual&&id===lastSpeak&&!['interrupted','canceled'].includes(e.error))notice('請確認裝置已安裝臺灣華語語音。')};
  speechSynthesis.speak(u)
 };
 if(!taiwanClips[words])return native();
 player.src='data:audio/mpeg;base64,'+taiwanClips[words];
 player.playbackRate=data.slow?.9:1;
 player.play().catch(e=>{if(e.name!=='AbortError')native()})
}

function start(stage=track.stage,mode='quest',ids=[]){
 clearCombat();clearTimeout(toastTimer);$('toast').classList.remove('show');game.classList.remove('atHome');$('home').replaceChildren();
 const world=Math.floor(stage/6),artRound=subject===3;
 const stats=enemyStats(stage,g,S.hard,artRound);
 const hp=physical();
 if(mode==='quest')track.visits=(track.visits||0)+1;
 track.lastSeen??=[];
 b={startedAt:Date.now(),stage,subject,hard:S.hard,mode,world,ids,at:0,wrong:0,combo:0,clock:2,strikes:0,hp,max:hp,stats,guard:0,charge:0,mp:stats.hp,total:stats.hp,money:0,enemy:stage,recent:[],correct:0};
 if(mode!=='quest'){b.mp=b.total=ids.length*10;b.enemy=world*6+(mode==='exam'?5:1)}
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
 return '<div class="stat"><div class="name">'+(hero?'<span>'+medallion(S.form===4?5:S.hero)+' '+name+'</span>':name)+'<small>Lv.'+(hero?level():b.stage+1)+'</small></div>'+meter+'</div>'+cue+'<div class="actor">'+pic+'</div>'
 }
 $('hero').innerHTML=unit(true,partner(),b.hp,b.max,dressed(S.hero,S.form));
 $('hero').dataset.form=S.form;
 $('enemy').innerHTML=unit(false,wilds[b.enemy][0],b.mp,b.total,wildArt(b.enemy));
 $('enemy').classList.toggle('boss',boss(b.enemy));
 $('enemy').dataset.species=b.enemy;
 $('enemy').dataset.gait=[1,5,8,15,16,17,24,31,35,37,39,40].includes(b.enemy)?'hover':[0,3,4,6,7,12,14,18,19,22,28,34,36].includes(b.enemy)?'hop':'stand';
 showIntent();
}
function next(){
 locked=false;
 const id=nextLesson();
 q=lesson(id,g);journal.begin();
 b.recent.push(id);
 track.lastSeen=[id,...track.lastSeen.slice(0,15)];
 save();bar();
 if(q.draw)paintTask();else renderChoices(q);
 if(q.listen||!q.draw&&b.mode!=='exam'&&!q.silent&&(!subject||q.zh&&g<2))readAloud(q)
}
function answer(i){
 if(locked||!q||i<0||i>=q.choices.length)return;
 const btns=[...document.querySelectorAll('.answers button')];if(!q.draw&&btns[i]?.disabled)return;
 locked=true;let ok=q.choices[i]===q.a;
 btns.forEach((e,j)=>{e.disabled=true;e.classList.toggle('right',q.choices[j]===q.a);e.classList.toggle('wrong',!ok&&j===i)});
 stopAudio();sound(ok);journal.record(ok);
 let hit=0,healed=0;
 if(ok){
 b.combo++;b.correct++;b.money+=(2+power(2))*(b.mode==='quest'&&b.hard?2:1);
 const water=b.correct%3===0?power(0):0;
 if(water&&b.hp<b.max){healed=Math.min(b.max-b.hp,water);b.hp+=healed}

 const dmg=b.mode==='quest'?strike(b.combo):10;
 hit=Math.min(Math.max(1,dmg-b.guard),b.mp);b.guard=0;b.mp-=hit;
 track.miss=track.miss.filter(v=>v!==q.id&&(!q.word||lesson(v,g).word!==q.word))
 }else{
 b.combo=0;b.wrong++;
 if(!track.miss.includes(q.id))track.miss.push(q.id);if(!subject)track.miss=distinctMistakes(track.miss)
 }
 const back=b.mode==='quest'&&b.mp>0?counter(ok):{};
 save();$('cash').innerHTML=icon('coin')+(S.coins+b.money);
 const end=!b.mp||b.mode!=='quest'&&b.at+1===b.ids.length||b.hp<=0;
 reportAnswer(i,ok,end,back.revived);
 if(ok&&b.combo%2===0)b.pairs=(b.pairs||0)+1;
 if(back.reduced)b.savesMade=(b.savesMade||0)+1;
 const bonus=elementMessage(ok,healed,back.reduced);
 animateTurn({hit,bonus,...back});
 if(q.listen)play63(q.feedback63=junior64()||g<2&&!q.reply?response64(q,ok,back.revived):feedback63(ok));
 else if(!q.draw&&(!q.zh||g<2))readAloud(q,false,true)
}
function advance(){
 if(!locked||flight)return;stopAudio();locked=false;
 $('fx').className='';$('fx').innerHTML='';$('hero').classList.remove('ouch','attack');$('enemy').classList.remove('ouch','attack');$('question').className='';
 b.at++;if(!b.mp||b.mode!=='quest'&&b.at===b.ids.length||b.hp<=0){finish();return}
 fighters();next()
}


function finish(){
 if(b.finished)return;
 let won=b.mode!=='quest'||b.hp>0,earned=b.money+(won?((worn(17)?10:0)+(b.mode==='quest'?(boss(b.stage)?25:10):0))*(b.mode==='quest'&&b.hard?2:1):0);
 let notes=journal.settled(won),stars=b.wrong===0?3:b.wrong===1?2:1;
 if(b.mode==='quest'&&won){
 const old=crew.map((_,i)=>maxForm(i));
 track.stars[b.stage]=Math.max(track.stars[b.stage]||0,stars);
 track.stage=Math.min(41,Math.max(track.stage,b.stage+1));S.clears++;S.xp[S.hero]++;
 crew.forEach((c,i)=>{const f=maxForm(i);if(f>old[i]&&(f<4||S.hero===i)){
 notes+='<div class="reward">'+art(i,f)+'<span>'+(f===1?c[1]+' 孵化了！':'解鎖 '+formName(i,f))+'</span></div>';
 if(i===S.hero)S.form=f
 }});
 notes+='<p>'+H[1]+' · Lv.'+level()+' · 累積 '+S.xp[S.hero]+' 勝</p>';
 if(boss(b.stage))notes+='<p>'+worlds[b.world][0]+'的故事頁已找回！</p>';
 }
 if(!won)notes+='<p>'+wilds[b.enemy][0]+' 剩下 '+b.mp+' / '+b.total+' 點體力</p>'
 if(b.mode==='exam')track.record=Math.max(track.record,b.correct);
 S.coins+=earned;b.money=0;b.finished=true;b.earned=earned;save();bar();queueMicrotask(parentTimer.check);
 const complete=b.stage===41&&won&&b.mode==='quest';
 const title=b.mode==='exam'?'小測驗 '+b.correct+' / 10':b.mode==='review'?'複習完成':!won?'挑戰未成功':complete?subjects[subject]+'全通關！':'關卡勝利！';
 panel(title,'<div class="result">'+(won&&b.mode==='quest'?'<div class="stars">'+starRow(stars)+'</div>':dressed(S.hero,S.form))+'<p>答對 '+b.correct+' 題　'+icon('coin')+' +'+earned+(b.hard&&b.mode==='quest'?'（已加倍）':'')+'</p>'+notes+'<p>'+(track.miss.length?'這科還有 '+track.miss.length+' 道錯題，隨時可以再練習。':partner()+'說「'+forForm(S.hero,S.form)[0]+'」')+'</p><div class="row">'+action('home','回小屋')+(!won?action('prepare58','去強化','','primary'):'')+(b.mode==='quest'?action('restart','再玩一次',b.stage):action('openMap','選擇關卡'))+(won&&b.mode==='quest'&&!complete?action('restart','下一關 ›',b.stage+1,'primary'):track.miss.length?action('practice','練習錯題','','primary'):'')+'</div></div>',true)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 voiceReady=true;
 const a=el.dataset.act,i=+el.dataset.i;
 if(b&&!pop.open&&Object.prototype.hasOwnProperty.call(exitNames,a))return requestExit(a);
 if(a==='leave')return leaveTo(el.dataset.i);
 if(locked&&!pop.open&&!['continue','sound','answer','home','sayAgain'].includes(a)){notice('請先看這題的結果。');return}
 if(a==='answer')return answer(i);
 if(a==='continue')return advance();
 if(a==='option63')return play63([option64(q.choices[i],i)],true);
 if(a==='sayAgain')return play63(q.feedback63,true);
 if(a==='say')return readAloud(q,true);
 if(a==='sound'){data.sound=!data.sound;save();bar();if(!data.sound)stopAudio();else if(!locked&&$('question').querySelector('[data-act=say]'))readAloud(q,true);return}
 if(a==='home')return home();
 if(a==='prepare58'){home();return shop(1)}
 if(a==='petTalk')return talk();
 if(a==='close'){if($('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))return;pop.close();if(b)selectSubject(b.subject);bar();return}
 if(a.startsWith('rm'))return house.act(a,i);
 if(a==='studio')return studio();
 if(['color','thick','blank','undo','hang'].includes(a))return studioAction(a,i,el);
 if(q?.draw&&['clearGrid','checkGrid'].includes(a))return drawAction(a);
 if(journal.act(a,i))return;
 if(a==='timeSetup')return parentTimer.setup();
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
 if(a==='shop'||a==='shopTab')return shop(i||0);
 if(a==='pay'){const [kind,num]=el.dataset.i.split('-');return buy(kind,+num,true)}
 if(a==='tryOn')return tryOn(i===1);
 if(['fitHero','fitForm','fitDeploy'].includes(a))return fittingAction(a,i);
 if(a==='showSlot')return shop(0,i,true);
 if(a==='kit'||a==='acceptKit')return changeKit(i,a==='acceptKit');
 if(a==='potion')return buy(a,i);
 if(a==='levelUp'||a==='approveLevel')return levelAction(a,i,el);
 if(a==='growHero'&&maxForm(i))return shop(1,0,false,i);
 if(['evolve','approveGrowth','useForm'].includes(a))return growthAction(a,i);
 if(a==='review')return review();
 if(a==='listen'){const t=lesson(track.miss[i],g);if(junior64()&&t.listen)return play63([...t.listen,'答案是。',...response64(t,true).slice(1)],true);return readAloud(t,true)}
 if(a==='practice')return start(track.stage,'review',mix(track.miss).slice(0,10));
 if(a==='exam'){
 const ids=Array.from({length:10},()=>deal(subject,g,S.hard,track));
 return start(track.stage,'exam',ids)
 }
});
pop.addEventListener('cancel',e=>{if(pop.dataset.done==='yes'||$('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))e.preventDefault();else if(b)selectSubject(b.subject)});
document.addEventListener('keydown',e=>{
 if(!b||pop.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 const i='abcd'.indexOf(e.key.toLowerCase());
 if(i>=0&&!q.draw){voiceReady=true;answer(i)}
 if(e.key==='Enter'&&locked&&(!e.target.closest?.('button')||e.target.dataset.act==='continue')){e.preventDefault();advance()}
});
loadGrade(data.grade);initFamily();parentTimer.start();
