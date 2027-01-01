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
let data=profiles67.freshProfile(!matchMedia('(prefers-reduced-motion: reduce)').matches),persistent=true;
const catalog74=location.search==="?catalog74"&&window!==top;try{if(!catalog74)data=readPlayer(data)}catch{persistent=false}
const save=()=>{try{persistPlayer(data)}catch(e){persistent=false;notice(e.code==='profile'||e.code==='newer'?'這份進度目前無法儲存，已保留上次存檔。':'瀏覽器無法儲存，進度將只保留到關閉頁面。')}};
let g,S,H,b,q,locked=false,toastTimer,ctx,voiceReady=false,lastSpeak=0;
function notice(s){
 if(pop.open){
 let msg=pop.querySelector('.notice');if(!msg){msg=document.createElement('div');msg.className='notice';msg.setAttribute('role','status');pop.querySelector('.pophead').after(msg)}
 msg.textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>msg.remove(),3000);return
 }$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const choose=a=>a[Math.floor(Math.random()*a.length)];
const formName=(i,n)=>['恐龍蛋',crew[i][4],crew[i][5],'機甲','五龍王'][n];
const art=(i,n)=>n&&data.prizes86?.wear?.length||n===4||n===3&&i===0?dressed(i,n):'<img src="'+asset(i,n,n>=1&&worn(specialty(i,n)))+'" alt="'+crew[i][1]+formName(i,n)+'">';
const stageName=n=>(1+Math.floor(n/6))+'-'+(1+n%6)+'　'+worlds[Math.floor(n/6)][0];
const boss=n=>n%6===5;
const starRow=n=>[1,2,3].map(i=>'<span class="'+(i>n?'dim':'')+'">'+icon('star')+'</span>').join('');
function sound(success=true){
 if(!data.effects)return;
 try{ctx=ctx||new AudioContext();ctx.resume();(success?[523,784,1046]:[330,247]).forEach((hz,i)=>{
 const o=ctx.createOscillator(),v=ctx.createGain(),at=ctx.currentTime+i*.085;o.frequency.value=hz;v.gain.setValueAtTime(.065,at);v.gain.exponentialRampToValueAtTime(.0001,at+.25);o.connect(v).connect(ctx.destination);o.start(at);o.stop(at+.3)})}catch{}
}
const pronunciation={};
let player=new Audio();
function stopAudio(){partnerVoice76.cancel();lastSpeak++;highlight64();player.onended=player.onerror=null;player.pause();window.speechSynthesis?.cancel()}
function speak(str,manual=false){
 if(!manual&&(!voiceReady||!data.voice))return;
 stopAudio();
 if(pronunciation[str]){
 player.src='data:audio/mpeg;base64,'+pronunciation[str];
 player.playbackRate=data.slow?.9:1;
 player.play().catch(e=>{if(e.name!=='AbortError')synth(str,true)});return
 }
 synth(str,manual)
}
function synth(str,manual=false){
 if(!manual&&(!voiceReady||!data.voice))return;
 if(!('speechSynthesis' in window)){notice('裝置沒有語音服務，請看英文提示。');return}
 const id=++lastSpeak; speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(str.replace('___',' ... '));u.lang='en-US';u.rate=data.slow?.75:.95;
 const v=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang));u.voice=v.find(a=>a.lang==='en-US'&&a.localService)||v.find(a=>a.lang==='en-US')||v[0]||null;
 u.onerror=e=>{if(id===lastSpeak&&!['interrupted','canceled'].includes(e.error))notice('無法播放語音，請確認裝置已安裝英文語音。')};
 speechSynthesis.speak(u);themes66.duck(300)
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
 partnerVoice76.cancel();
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
function loadGrade(n,write=true){
 riddles903.reset();
 grantTestContent(data);
 g=data.grade=n;S=data.saves[n]??=fresh();
 if(S.items.includes(1)||S.slot===1){S.revive=true;S.items=S.items.filter(k=>k!==1);if(S.slot===1)S.slot=-1}
 S.miss=distinctMistakes(S.miss);S.tracks??=[];subjects.forEach((_,i)=>S.tracks[i]??=blankPath());S.gardens??=crew.map(()=>[]);S.drawings??=[];
 // A legacy purchase covered all five homes. Keep both ownership and placement.
 S.ownedDecor??=crew.map((_,i)=>[...new Set([...(S.decor||[]),...S.gardens[i]])]);
 initKit();house.init();post83.migrate(S,data.fullUnlock);initGrowth(S);journal.init();reward86.sync(S,data);
 subject=S.subject||0;track=pathFor(subject);H=crew[S.hero];home();if(write)save();queueMicrotask(parentTimer.check);if(!document.getElementById("boot68"))setTimeout(launch74.welcome,0)
}
function selectSubject(i,puzzles=false){
 if(S.puzzles904)S.puzzles904.selected=puzzles;
 subject=S.subject=i;track=pathFor(i);refreshCourse906();save();
}
function bar(){
 if(!$('mail83').firstChild)$('mail83').innerHTML=pic83(4);
 drawFamilyButton();
 $('cash').innerHTML=icon('coin')+(S.coins+(b?.money||0));
 $('sound').innerHTML=icon(data.effects||data.music||data.voice||data.actorVoice?'sound':'silent');$('sound').setAttribute('aria-label','聲音設定');
 $('help').innerHTML=icon('gear');
 game.classList.toggle('still',!data.motion);game.style.setProperty('--element',S.form===4?'#ffe675':H[9]);
 const missed=subjects.reduce((total,_,i)=>total+pathFor(i).miss.length,0);
 const options=b?[['home','回小屋','<img src="'+cabinArt(houseId())+'" alt="">'],['map','冒險地圖',icon('map')],['shop','商店',icon('shop')],['review','自由學習',icon('book')]]:[['team','冒險小隊',art(S.hero,S.form)],['shop','商店',icon('shop')],['rmEnter','恐龍小屋','<img src="'+cabinArt(houseId())+'" alt="">'],['review','自由學習',icon('book')]];
 const prizes=!b&&reward86.waiting();
 $('nav').innerHTML=options.map(([id,n,p])=>'<button data-act="'+id+'">'+p+n+(id==='shop'&&prizes?'<em>'+prizes+'</em>':id==='review'&&missed?'<em>'+missed+'</em>':'')+'</button>').join('');
 if(!b)return;
 $('stage').innerHTML='<strong>'+(b.mode==='quest'?(b.hard?'進階 ':'')+(b.puzzles?'猜謎':subjects[subject])+' '+(b.puzzles&&g<2?stageName(b.stage).replace('　','<span class="region91">　')+'</span>':stageName(b.stage)):b.mode==='exam'?'十題小測驗':b.mode==='theme'?'主題任務':'複習練習')+'</strong><span class="steps">'+(b.mode==='quest'?Array.from({length:6},(_,i)=>'<i class="'+(i===b.stage%6?'now':(b.puzzles?riddles903.path():track).stars[b.world*6+i]?'done':'')+'"></i>').join(''):Math.min(b.ids.length,b.at+1)+' / '+b.ids.length)+'</span>';
}
function clearCombat(keepZone){
 riddles903.stopMic();
 stopRush77();boss411.clear(keepZone);
 $('fx').parentElement.querySelector('.contact92')?.remove();
 $('enemy').style.zIndex='';
 journal.stop();fxToken++;flight=locked=false;paint=null;pop.close();stopAudio();
 $('fx').className='';$('fx').replaceChildren();$('question').className='';$('question').replaceChildren();$('hero').className='unit';$('enemy').className='unit';$('intent')?.replaceChildren();$('motes')?.remove()
}
function homeCourse(){
 const puzzles=S.puzzles904?.selected===true;
 const step=puzzles?riddles903.resume():track.stage;
 const ready=puzzles||track.visits>0||step>0||!!track.stars?.[0];
 return {puzzles,step,ready,label:(puzzles?'猜謎':subjects[subject])+' '+stageName(step).split('　')[0]}
}
function refreshCourse906(prompt=document.querySelector('#home .greeting span')){
 if(!prompt)return;
 const {ready,label}=homeCourse();
 prompt.textContent=ready?'繼續'+label+' 嗎？':'今天想去哪裡冒險呢？';
 const row=document.querySelector('#home .homeLaunch');
 if(!row)return;
 row.innerHTML=ready?'<button data-act="resumeQuest" class="go">繼續冒險<small>'+label+'</small></button><button data-act="map" class="moreStages">'+icon('map')+'選擇關卡</button>':'<button data-act="map" class="go">'+icon('map')+'開始冒險 <span>›</span></button>';
}
function home(){
 if(data.actorVoice)partnerVoice76.load(houseId());
 clearCombat();b=q=null;bar();post83.refresh();game.classList.add('atHome');game.dataset.world='home';
 game.style.backgroundImage='url('+homeScene(houseId())+')';
 let i=houseId(),c=cabinNames[i];themes66.sync();
 game.dataset.palace=String(i===5);
 $('home').innerHTML='<div class="sign"><small>恐龍小屋</small><b>'+partner()+'的'+c+'</b></div><div class="yard"><div class="cottage"><img src="'+cabinArt(i)+'" alt="'+c+'"></div><button class="resident" data-act="petTalk" aria-label="和'+partner()+'說話">'+dressed(S.hero,S.form,undefined,true)+'</button><button class="identity" data-act="team"><span>'+medallion(S.form===4?5:S.hero)+' '+partner()+' <small>Lv.'+level()+'</small></span><span class="meter">'+icon('heart')+'<b>'+physical()+' / '+physical()+'</b></span></button></div><div class="homeLaunch"></div>';
 const bubble=document.createElement('div');
 bubble.className='greeting';
 bubble.setAttribute('role','group');bubble.setAttribute('aria-label',partner()+'說');
 const name=document.createElement('bdi');
 name.textContent=captainName()+'，';
 const prompt=document.createElement('span');
 refreshCourse906(prompt);
 bubble.append(name,prompt);
 const completed=journal.values(journal.daily()).filter((n,i)=>n>=journal.targets[i]).length;
 const sign=document.querySelector('#home .sign'),row=document.createElement('div');
 row.className='bookDock';sign.before(row);
 row.innerHTML=action('vTasks',pic83(0)+'任務<small>'+completed+'/3</small>',0)+action('vBooks',pic83(5)+'收集冊',1);
 row.firstElementChild.after(sign);row.after(bubble);adventure73.coach(bubble);mecha6.prepare()
}
function talk(){
 themes66.duck(1900);
 const p=document.querySelector('.resident');p.classList.remove('bounce');void p.offsetHeight;p.classList.add('bounce');notice(partner()+'說「'+partnerVoice76.chat(houseId())+'」');if(!data.actorVoice)sound()
}
function mapHead905(progress,w,topic,puzzles=false){
 mecha6.prepare();
 const active=puzzles?6:subject;
 const grade=action('grades',icon('grade')+' '+grades[g]+' '+icon('down'),'','mapGrade').replace('<button','<button aria-label="選擇年級，目前是'+grades[g]+'"');
 const total=Object.values(progress.stars).reduce((a,c)=>a+c,0);
 const course='<p class="course">第 '+(w+1)+' 章 · '+topic+'<br>過關 '+Object.keys(progress.stars).length+'/42　'+icon('star')+total+'/126</p>';
 const listen='<button class="read81" data-act="'+(puzzles?'mapVoice903':'readMap81')+'" aria-label="聽關卡說明">'+icon('sound')+'</button>';
 const buttons=[...subjects,'猜謎'].map((name,i)=>{
  const picture=i===6?'<img src="riddle906.svg" alt="">':tile(i);
  return action(i===6?'trail903':'subject',picture+name,i,i===active?'selected':'').replace('<button','<button aria-pressed="'+(i===active)+'"')
 }).join('');
 return '<div class="mapTop58'+(puzzles?' puzzleMap905':'')+'">'+grade+course+listen+'</div><div class="subjects courses905" role="group" aria-label="選擇冒險科目">'+buttons+'<button class="action soon905" disabled>'+icon('lock')+'開發中</button></div>'
}
function shop(tab=0,slot=0,stay=false,growIndex=S.hero){
 if(tab===3)return reward86.open();
 if(tab===2)return house.open(true);
 if(tab===0&&!stay)fitting={i:S.hero,n:S.form};

 let body=reward86.tabs(tab);
 const item=(asset,title,desc,btn)=>'<div class="item"><span>'+asset+'</span><div><b>'+title+'</b><small>'+desc+'</small></div>'+btn+'</div>';
 const pay=n=>icon('coin')+n;
 if(tab===0)body+=kitView(slot);
 if(tab===1)body+=growthShop(growIndex);
 panel('商店　'+pay(S.coins),body+'<div class="bottomActions">'+(tab===0?kitFooter(slot):action('pet','冒險小隊',growIndex)+action('close','完成，回小屋','','primary'))+'</div>')
}
function buy(a,i,confirmed=false){
 if(a!=='potion'||S.revive)return;
 const cost=45;
 if(cost>S.coins)return notice('還差 '+(cost-S.coins)+' 枚金幣，先去冒險吧！');
 if(!confirmed)return panel('確認購買','<p>'+relicIcon(13,'復活果露')+' 復活果露</p><p>花 45 枚金幣，還剩 '+(S.coins-cost)+' 枚。</p><div class="bottomActions">'+action('shopTab','取消',0)+action('pay','確定購買','potion-1','primary')+'</div>');
 S.coins-=cost;S.revive=true;insight73.record(4,0,cost,4,0);save();home();notice('已帶上復活果露，愛心用完就會自動補滿！')
}


function notebook75(page,body,footer=''){
 const tab=[['review','錯題練習',0],['free81','自由練字本',3],['free903','自由猜謎',4],['bookPage','學習報告',1],['vPrivacy','統計與隱私',2]];
 const nav=tab.map(([a,t,i])=>'<button data-act="'+a+'" data-i="'+(i===1?2:0)+'" '+(page===i?'aria-current="page"':'')+'>'+t+'</button>').join('');
 panel('自由學習','<div class="notebook75"><div class="switch65">'+nav+'</div>'+body+'</div><div class="bottomActions">'+(footer||action('close','完成','','primary'))+'</div>')
}
function review(s=subject){
 const rows=[],seen=new Set(),path=pathFor(s);
 path.miss.forEach((id,i)=>{
  const t=lesson(id,g);
  if(seen.has(t.topic))return;seen.add(t.topic);
  const visual=t.line?line63(t):t.photo?token(t.photo-1):t.sequence?t.sequence.map(v=>v in pictures?token(pictures[v]):v).join(' '):'';
  const text=t.word||t.draw||t.writing?t.topic:t.topic+(visual?'<span class="pic75">'+visual+'</span>':'')+'<small>答案　'+describe(t.a)+'</small>'+(t.why&&t.why!==t.a?'<small>'+t.why+'</small>':'');
  rows.push('<div class="item"><div>'+text+'</div>'+(t.draw&&!t.listen?'':action('listen',icon('sound'),i))+'</div>')
 });
 const choices=subjects.map((name,i)=>action('reviewSubject',tile(i)+name+(pathFor(i).miss.length?'<sup>'+pathFor(i).miss.length+'</sup>':''),i,i===s?'selected':'')).join('');
 const head='<div class="focus75" data-focus="'+s+'"><b>'+grades[g]+' · '+subjects[s]+'</b><span>測驗最佳 '+path.record+' / 10</span></div>';
 const blank='<div class="noMiss75">'+art(0,1)+'<div><b>目前沒有錯題！</b><p>來試試十題小測驗吧。</p></div></div>';
 const footer=(path.miss.length?action('practice','複習 '+Math.min(path.miss.length,10)+' 題','','primary'):'')+action('exam','十題小測驗','',path.miss.length?'':'primary');
 notebook75(0,'<div class="subjects">'+choices+'</div>'+head+study81.book(s)+(rows.length?'<p>有 '+path.miss.length+' 題待複習，答對就能移除。</p>'+rows.join(''):blank),footer);
 if(junior64())pop.querySelectorAll('.item>div').forEach(mark64)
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
 if(t?.writing)return writing78.speak(t,manual);
 if(t?.listen)return play63(solution?(t.reply||response64(t,true)):recital64(t,t===q&&!pop.open),manual);
 if(!t||t.draw||(!manual&&!data.voice))return;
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
  speechSynthesis.speak(u);themes66.duck(300)
 };
 if(!taiwanClips[words])return native();
 player.src='data:audio/mpeg;base64,'+taiwanClips[words];
 player.playbackRate=data.slow?.9:1;
 player.play().catch(e=>{if(e.name!=='AbortError')native()})
}

function start(stage=track.stage,mode='quest',ids=[],puzzles=false){
 const preload=data.motion&&mode==='quest'&&boss(stage);
 clearCombat(preload?Math.floor(stage/6):undefined);clearTimeout(toastTimer);$('toast').classList.remove('show');game.classList.remove('atHome');$('home').replaceChildren();
 const world=Math.floor(stage/6),artRound=!puzzles&&subject===3;
 const stats=enemyStats(stage,g,S.hard,artRound);
 if(preload)boss411.prepare(world);
 const hp=physical();
 if(puzzles)riddles903.remember(stage);
 if(mode==='quest'&&!puzzles)track.visits=(track.visits||0)+1;
 track.lastSeen??=[];
 b={puzzles,cards:new Set(),priorBoss82:subjects.some((_,s)=>pathFor(s).stars[stage]>0),startedAt:Date.now(),stage,subject,hard:S.hard,mode,world,ids,at:0,wrong:0,combo:0,clock:2,strikes:0,hp,max:hp,stats,guard:0,charge:0,mp:stats.hp,total:stats.hp,money:0,enemy:stage,recent:[],correct:0};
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
 riders907.prepare();mecha6.prepare();
 $('enemy').innerHTML=unit(false,wilds[b.enemy][0],b.mp,b.total,wildArt(b.enemy));
 $('enemy').classList.toggle('boss',boss(b.enemy));
 $('enemy').dataset.species=b.enemy;
 $('enemy').dataset.gait=[1,5,8,15,16,17,24,31,35,37,39,40].includes(b.enemy)?'hover':[0,3,4,6,7,12,14,18,19,22,28,34,36].includes(b.enemy)?'hop':'stand';
 boss411.status();
 showIntent();
}
function next(){
 locked=false;
 if(b.puzzles){
  q=riddles903.deal(b);b.repeat73=0;journal.begin();save();bar();
  return riddles903.open(q)
 }
 const id=nextLesson();
 q=lesson(id,g);b.repeat73=0;journal.begin();
 b.recent.push(id);
 track.lastSeen=[id,...track.lastSeen.slice(0,15)];
 save();bar();
 if(q.writing)return writing78.open(q);
 if(q.draw)paintTask();else renderChoices(q);
 if(q.listen||!q.draw&&b.mode!=='exam'&&!q.silent&&(!subject||q.zh&&g<2))readAloud(q)
}
function answer(i,guess){
 if(locked||!q)return;
 if(q.riddle?typeof guess!=='boolean':q.writing&&!q.last78||i<0||i>=q.choices.length)return;
 const btns=[...document.querySelectorAll('.answers button')];if(!q.draw&&btns[i]?.disabled)return;
 locked=true;const ok=q.riddle?guess:q.choices[i]===q.a;
 btns.forEach((e,j)=>{e.disabled=true;e.classList.toggle('right',q.choices[j]===q.a);e.classList.toggle('wrong',!ok&&j===i)});
 stopAudio();sound(ok);
 if(q.riddle)journal.stop();
 else{
 journal.record(ok);study81.record(ok);
 const src=subject===3?null:chapterBook68(subject,g,b.hard).rows.find(t=>t.id===q.id);
 const choice=src?.choices.indexOf(q.choices[i])??-1;
 insight73.record(b.mode==='review'?5:0,ok,0,choice<0?9:choice);
 }
 let hit=0,healed=0;
 const shatter=ok&&b.guard===4&&b.world===2;
 if(ok){
 b.combo++;b.correct++;b.money+=(2+power(2))*(b.mode==='quest'&&b.hard?2:1);
 const water=b.correct%3===0?power(0):0;
 if(water&&b.hp<b.max){healed=Math.min(b.max-b.hp,water);b.hp+=healed}

 const dmg=b.mode==='quest'?strike(b.combo)+(b.break73||0):10;
 b.break73=0;
 hit=Math.min(Math.max(1,dmg-b.guard),b.mp);b.guard=0;b.mp-=hit;
 if(!q.riddle)track.miss=track.miss.filter(v=>v!==q.id&&(!q.word||lesson(v,g).word!==q.word))
 }else{
 b.combo=0;b.wrong++;
 if(!q.riddle&&!track.miss.includes(q.id))track.miss.push(q.id);if(!q.riddle&&!subject)track.miss=distinctMistakes(track.miss)
 }
 const phase=q.riddle?'':adventure73.record(ok);
 const back=b.mode==='quest'&&b.mp>0?counter(ok):{};
 save();$('cash').innerHTML=icon('coin')+(S.coins+b.money);
 const end=!b.mp||b.mode!=='quest'&&b.at+1===b.ids.length||b.hp<=0;
 if(q.riddle)riddles903.result(q,ok,end,back.revived);
 else reportAnswer(i,ok,end,back.revived);
 if(ok&&b.combo%2===0)b.pairs=(b.pairs||0)+1;
 if(back.reduced)b.savesMade=(b.savesMade||0)+1;
 const bonus=[phase,elementMessage(ok,healed,back.reduced)].filter(Boolean).join(' · ');
 animateTurn({hit,shatter,bonus,...back});
 const narration=lastSpeak;
 if(q.riddle)riddles903.read(q);
 else if(!q.writing&&q.listen)play63(q.feedback63=junior64()||g<2&&!q.reply?response64(q,ok,back.revived):feedback63(ok));
 else if(!q.writing&&!q.draw&&(!q.zh||g<2))readAloud(q,false,true);
 // A spoken solution always takes priority, including while it is still loading.
 if(ok&&b.mode==='quest'&&narration===lastSpeak)partnerVoice76.move(S.hero,S.form,worn(specialty()))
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
 const progress=b.puzzles?riddles903.path():track;
 let notes=b.puzzles?'':journal.settled(won),stars=b.wrong===0?3:b.wrong===1?2:1;
 if(b.mode==='quest'&&won){
 const old=crew.map((_,i)=>maxForm(i));
 progress.stars[b.stage]=Math.max(progress.stars[b.stage]||0,stars);
 progress.stage=Math.min(41,Math.max(progress.stage,b.stage+1));if(b.puzzles)delete progress.pick;S.clears++;S.xp[S.hero]++;
 crew.forEach((c,i)=>{const f=maxForm(i);if(f>old[i]&&(f<4||S.hero===i)){
 notes+='<div class="reward">'+art(i,f)+'<span>'+(f===1?c[1]+' 孵化了！':'解鎖 '+formName(i,f))+'</span></div>';
 if(i===S.hero)S.form=f
 }});
 notes+='<p>'+H[1]+' · Lv.'+level()+' · 累積 '+S.xp[S.hero]+' 勝</p>';
 if(boss(b.stage))notes+='<p>'+worlds[b.world][0]+'的故事頁已找回！</p>';
 }
 if(!won)notes+='<p>'+wilds[b.enemy][0]+' 剩下 '+b.mp+' / '+b.total+' 點體力</p>'
 if(b.mode==='exam')track.record=Math.max(track.record,b.correct);
 S.coins+=earned;
 if(b.mode==='quest'&&!b.puzzles)insight73.record(won?1:2,0,earned);
 if(!b.puzzles)notes+=adventure73.finish(won)+study81.finish(won);
 else if(won)notes+=adventure73.grant(0)+(boss(b.stage)?adventure73.grant(5):'');
 b.money=0;b.finished=true;b.earned=earned;save();bar();queueMicrotask(parentTimer.check);
 const complete=b.stage===41&&won&&b.mode==='quest';
 const title=b.mode==='theme'?'完成一項任務！':b.mode==='exam'?'小測驗 '+b.correct+' / 10':b.mode==='review'?'複習完成':!won?'挑戰未成功':complete?(b.puzzles?'猜謎':subjects[subject])+'全通關！':'關卡勝利！';
 const reaction=won?3:4;
 panel(title,'<div class="result">'+(won&&b.mode==='quest'?'<div class="stars">'+starRow(stars)+'</div>':dressed(S.hero,S.form))+'<p>答對 '+b.correct+' 題　'+icon('coin')+' +'+earned+(b.hard&&b.mode==='quest'?'（已加倍）':'')+'</p>'+notes+'<p>'+(!b.puzzles&&track.miss.length?'這科還有 '+track.miss.length+' 道錯題，隨時可以再練習。<br>':'')+partner()+'說「'+partnerVoice76.lines[houseId()][reaction]+'」'+'</p><div class="row">'+action('home','回小屋')+(!won?action('prepare58','去強化','','primary'):'')+(b.puzzles?action('again903','再玩一次',b.stage):b.mode==='quest'?action('restart','再玩一次',b.stage):b.mode==='theme'?action('back84','回主題任務','','primary'):action('openMap','選擇關卡'))+(won&&b.mode==='quest'&&!complete?action(b.puzzles?'again903':'restart','下一關 ›',b.stage+1,'primary'):b.puzzles?action('trail903','猜謎地圖'):track.miss.length?action('practice','練習錯題','','primary'):'')+'</div></div>',true);
 if(b.mode==='quest')partnerVoice76.say(houseId(),reaction)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 voiceReady=true;
 const a=el.dataset.act,i=+el.dataset.i;
 if(pop.open&&(a==='close'||a==='review')&&($('pad81')||pop.querySelector('[data-act=hear81]')))stopAudio();
 if(!b&&(a==='teamKit91'||a==='look91'))return swap91(a,i);
 if(!b&&a==='backTeam91')return team(fitting.i,fitting.n);
 if(riddles903.act(a,i,el))return;
 if(!b&&reward86.act(a,i))return;
 if(!b&&post83.act(a,i))return;
 if(study81.act(a,i))return;
 if(launch74.act(a,i,el))return;
 if(a.startsWith('v'))return adventure73.click(a,i,el);
 if(b&&['say','sayAgain','option63'].includes(a))b.repeat73=(b.repeat73||0)+1;
 if(b&&!pop.open&&Object.prototype.hasOwnProperty.call(exitNames,a))return requestExit(a);
 if(a==='leave')return leaveTo(el.dataset.i);
 if(locked&&!pop.open&&!['continue','sound','answer','home','sayAgain'].includes(a)){notice('請先看這題的結果。');return}
 if(a==='answer')return answer(i);
 if(a==='continue')return advance();
 if(a==='option63')return play63([option64(q.choices[i],i)],true);
 if(a==='sayAgain')return play63(q.feedback63,true);
 if(a==='say')return readAloud(q,true);
 if(a==='sound'||a==='audio66')return audioSettings66();
 if(a==='hear81')return play63(['從綠點開始，跟著箭頭走。'],true);
 if(a==='channel66'){
  const key=el.dataset.channel;
  if(!['music','voice','effects','actorVoice','slow','natural81'].includes(key))return;
  data[key]=!data[key];
  if(key==='natural81'||key==='voice'&&!data.voice)stopAudio();
  if(key==='effects'){if(data.effects)sound();else stopRush77()}
  save();bar();audioSettings66();themes66.sync();
  if(key==='actorVoice'&&data.actorVoice)partnerVoice76.say(houseId(),0);
  pop.querySelector('[data-channel="'+key+'"]')?.focus({preventScroll:true});return
 }
 if(a==='home')return home();
 if(a==='prepare58'){home();return shop(1)}
 if(a==='petTalk')return talk();
 if(a==='close'){if($('pad81')||pop.querySelector('.mapTop58'))stopAudio();if($('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))return;stopRush77();partnerVoice76.cancel();pop.close();if(b)selectSubject(b.subject,!!S.puzzles904?.selected);bar();return}
 if(a.startsWith('rm'))return house.act(a,i);
 if(a==='studio')return studio();
 if(['color','thick','blank','undo','hang'].includes(a))return studioAction(a,i,el);
 if(q?.draw&&['clearGrid','checkGrid'].includes(a))return drawAction(a);
 if(journal.act(a,i))return;
 if(a==='timeSetup')return parentTimer.setup();
 if(a==='settings')return settings();
 if(a==='how65')return how65();
 if(a==='family'&&b)return requestExit(a);
 if(a==='motion'){data[a]=!data[a];game.classList.toggle('still',!data.motion);save();return settings()}
 if(childToolsAction(a)||familyAction(a,i,el))return;
 if(a==='grades')return gradesPanel();
 if(a==='pickGrade')return gradesPanel(i);
 if(a==='switch'){const chosen=subject,puzzles=!!pop.querySelector('.puzzleMap905');loadGrade(i);selectSubject(chosen,puzzles);return puzzles?riddles903.trail():mapPanel()}
 if(a==='back84'&&b?.finished){const id=b.task83.id;home();return post83.themes(id)}
 if(a==='resumeQuest'&&!b&&!pop.open){
  const {puzzles,step,ready}=homeCourse();
  if(!ready||!Number.isInteger(step)||step<0||step>41)return mapPanel();
  return start(step,'quest',[],puzzles)
 }
 if(a==='openMap'){home();return mapPanel()}
 if(a==='reviewSubject')return review(i);
 if(a==='subject'){selectSubject(i);return mapPanel()}
 if(a==='map'||a==='world')return mapPanel(a==='world'?i:b?.world);
 if(a==='restart'&&i<=track.stage)return start(i);
 if(a==='hard'){S.hard=!S.hard;save();const pos=pop.scrollTop;mapPanel(worldChoice,stepChoice);pop.scrollTop=pos;return}
 if(a==='chooseStage')return mapPanel(worldChoice,i);
 if(a==='launch'&&stepChoice<=track.stage)return start(stepChoice);
 if(a==='goLatest')return mapPanel();
 if(a==='team'&&!b)adventure73.grant(1);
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
 const page75=pop.open&&pop.querySelector('.focus75');
 if(page75&&(a==='practice'||a==='exam'))selectSubject(+page75.dataset.focus);
 if(a==='listen'){const t=lesson((page75?pathFor(+page75.dataset.focus):track).miss[i],g);if(junior64()&&t.listen)return play63([...t.listen,'答案是。',...response64(t,true).slice(1)],true);return readAloud(t,true)}
 if(a==='practice')return start(track.stage,'review',mix(track.miss).slice(0,10));
 if(a==='exam'){
 const ids=Array.from({length:10},()=>deal(subject,g,S.hard,track));
 return start(track.stage,'exam',ids)
 }
});
pop.addEventListener('close',()=>{if(!pop.open&&$('freeBox903')){riddles903.stopMic();stopAudio()}});
pop.addEventListener('cancel',e=>{if(pop.dataset.done==='yes'||$('paper')&&strokes.length&&!confirm('還沒儲存畫作，確定要離開嗎？'))e.preventDefault();else if(b)selectSubject(b.subject,!!S.puzzles904?.selected)});
document.addEventListener('keydown',e=>{
 if(!b||pop.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 const i='abcd'.indexOf(e.key.toLowerCase());
 if(i>=0&&!q.riddle&&!q.draw&&!q.writing){voiceReady=true;answer(i)}
 if(e.key==='Enter'&&locked&&(!e.target.closest?.('button')||e.target.dataset.act==='continue')){e.preventDefault();advance()}
});
function ready68(){
 $('boot68')?.remove();themes66.init();parentTimer.start();launch74.welcome()
}
if(!catalog74){initFamily();
if(!syncAgent?.restoring){loadGrade(data.grade);ready68()}}
