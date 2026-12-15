'use strict';
const $=id=>document.getElementById(id),game=$('game'),pop=$('pop');
const crew=[
 ['rex','沃特','Wato','水','暴龍','消防車','隊長','先聽聽水怎麼說。','水龍滄瀾炮','#37dafa','連答兩題回復 1 顆心'],
 ['ridge','梅透','Meto','金','三角龍','鑽地機','先鋒','石頭裡藏著答案。','金龍裂地鑽','#d4dcff','每題多造成 2 點傷害'],
 ['branch','伍迪','Wudi','木','腕龍','夾子車','輔助','把明天種下去！','木龍擎天爪','#78e743','答對獲得雙倍金幣'],
 ['ankylosaur','厄提','Erti','土','甲龍','挖土機','護盾','累了就靠著我。','地脈晶鏟','#ffd43b','每關多 2 顆心'],
 ['pterosaur','法亞','Faya','火','翼龍','戰鬥機','偵查','天空有新發現！','火龍雙焰刀','#ff7849','連答兩題額外造成 8 點傷害']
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
const gear=[['守護蛋殼','每關多 2 顆心',20],['智慧星章','每關可排除一個錯誤選項',25],['幸運金幣','每關多得 10 枚金幣',40],['專屬裝備','答對時追加 4 點元素傷害',60]];
const fresh=()=>({stage:0,stars:{},hero:0,form:1,xp:[0,0,0,0,0],coins:0,items:[],slot:-1,miss:[],clears:0,hard:false,record:0});
const key='dinodon-en-v1';
let data={grade:0,sound:true,slow:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,saves:[]},persistent=true;
try{data=JSON.parse(localStorage.getItem(key))||data}catch{persistent=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(data))}catch{persistent=false;notice('瀏覽器無法儲存，進度將只保留到關閉頁面。')}};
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
function loadGrade(n){
 g=data.grade=n;S=data.saves[n]??=fresh();H=crew[S.hero];save();start();
}
function start(stage=S.stage,mode='quest',ids=[]){
 pop.close();stopAudio();locked=false;const world=Math.floor(stage/6);
 const hp=(g<2?6:4)+(S.hero===3?2:0)+(S.slot===0?2:0)+(S.form>=2?1:0)+Math.min(3,Math.floor((level()-1)/2));
 let blows=(g<2?3:4)+(boss(stage)?2:stage%6>=3?1:0)+(S.hard?2:0);
 b={stage,mode,world,ids,at:0,wrong:0,combo:0,focus:0,hp,max:hp,mp:blows*10,total:blows*10,money:0,enemy:boss(stage)?3:stage%3,used:false,recent:[],correct:0};
 if(mode!=='quest'){b.mp=b.total=ids.length*10;b.enemy=mode==='exam'?3:1}
 game.style.setProperty('--element',H[9]);game.dataset.world=world;
 let sky=$('motes');if(!sky){sky=document.createElement('div');sky.id='motes';sky.setAttribute('aria-hidden','true');game.prepend(sky)}
 sky.innerHTML=Array.from({length:18},(_,i)=>'<i style="left:'+((i*37+4)%99)+'%;bottom:'+(33+i*17%52)+'%;animation-delay:-'+(i*.7)+'s"></i>').join('');
 game.style.backgroundImage='url('+worlds[world][1]+'.webp)';
 game.classList.toggle('still',!data.motion);
 topbar();fighters();next();
}
function topbar(){
 $('grade').innerHTML=icon('grade')+grades[g]+icon('down');$('grade').setAttribute('aria-label',grades[g]+'，切換年級');
 $('cash').innerHTML=icon('coin')+(S.coins+b.money);
 $('sound').innerHTML=icon(data.sound?'sound':'silent');$('sound').setAttribute('aria-label',data.sound?'關閉音效及自動朗讀':'開啟音效及自動朗讀');
 $('help').innerHTML=icon('gear');
 $('stage').innerHTML='<strong>'+(b.mode==='quest'?(S.hard?'進階 ':'')+stageName(b.stage):b.mode==='exam'?'十題小測驗':'錯題複習')+'</strong><span class="steps">'+(b.mode==='quest'?Array.from({length:6},(_,i)=>'<i class="'+(i===b.stage%6?'now':S.stars[b.world*6+i]?'done':'')+'"></i>').join(''):((Math.min(b.ids.length,b.at+1))+' / '+b.ids.length))+'</span>';
 $('nav').innerHTML=[['map','冒險地圖',icon('map')],['team','恐龍小隊',art(S.hero,1)],['shop','裝備商店',icon('shop')],['review','複習本',icon('book')]].map(([id,n,p])=>'<button data-act="'+id+'">'+p+n+(id==='review'&&S.miss.length?'<em>'+S.miss.length+'</em>':'')+'</button>').join('');
}
function fighters(){
 const unit=(hero,name,hp,max,pic)=>'<div class="stat"><div class="name">'+(hero?'<span><i class="element">'+H[3]+'</i> '+name+'</span>':name)+'<small>Lv.'+(hero?level():b.stage+1)+'</small></div><div class="meter">'+icon('heart')+'<div><i style="width:'+hp/max*100+'%"></i><b>'+hp+' / '+max+'</b></div></div></div><div class="actor">'+pic+'</div>';
 $('hero').innerHTML=unit(true,H[1],b.hp,b.max,art(S.hero,S.form)+(S.slot>=0?'<span class="buddy">'+itemIcon(S.slot)+'</span>':''));
 $('hero').dataset.form=S.form;
 $('enemy').innerHTML=unit(false,foes[b.enemy],b.mp,b.total,'<img src="foe'+b.enemy+'.webp" alt="'+foes[b.enemy]+'">');
 $('enemy').classList.toggle('boss',b.enemy===3)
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
 const i=+id.slice(1),type=id[0],list=pool(grade);
 if(type==='d'){
 const [prompt,a,x,y,why]=drills[grade][i];return {id,prompt,a,choices:mix([a,x,y]),why,label:prompt.includes('___')?'句子填空':'閱讀理解',voice:prompt,full:prompt.includes('___')?prompt.replace('___',a):prompt+' '+a,topic:prompt}
 }
 const [word,zh,pic]=list[i],others=mix(list.filter(([w,z])=>w!==word&&z!==zh));
 let prompt=word,voice=word,a=word,choices,why=word+' ＝ '+zh,label,svg;
 if(type==='p'||type==='w'){
 const avoid=['hat cap crown','shoe boot','mitten gloves','bird duck chicken penguin owl parrot','fish shark','bear teddy panda','tree leaf flower','car truck bus ambulance fire engine'].find(t=>t.split(' ').includes(word));
 const distract=others.filter(([w,,p])=>p&&(!avoid||!avoid.includes(w))).slice(0,2);
 if(type==='p'){
 label='聽音選圖';choices=mix([word,...distract.map(c=>c[0])]);
 svg=Object.fromEntries([[word,pic],...distract.map(c=>[c[0],c[2]])]);
 }else{label='看圖選字';prompt=pic;choices=mix([word,...distract.map(c=>c[0])])}
 }else if(type==='l'||type==='s'){
 let index=type==='l'?0:Math.max(1,Math.floor(word.length/2));if(word[index]===' ')index--;
 a=word[index];prompt=word.slice(0,index)+'＿'+word.slice(index+1);label=type==='l'?'找出字首':'單字拼寫';
 choices=mix([a,...mix([...'abcdefghijklmnopqrstuvwxyz'].filter(c=>c!==a.toLowerCase())).slice(0,2)]);prompt+=' · '+zh
 }else{
 const cn=type==='t';label=cn?'選出中文意思':'選出英文單字';a=cn?zh:word;prompt=cn?word:zh;
 choices=mix([a,...others.slice(0,2).map(c=>c[cn?1:0])])
 }
 return {id,prompt,voice,a,choices,label,why,svg,full:word,topic:word+' · '+zh}
}
function next(){
 locked=false;
 let id=b.ids[b.at]||makeId(g,b.stage,b.at,S.hard);
 if(b.mode==='quest'&&b.at===2&&S.miss.length)id=choose(S.miss);
 if(b.mode==='quest'&&b.recent.includes(id))for(let j=1;j<=8&&b.recent.includes(id);j++)id=makeId(g,b.stage,b.at+j,S.hard);
 q=build(id);
 if(g===0&&b.stage===0&&b.at===0&&b.mode==='quest'&&S.clears===0){
 q.choices=['banana','apple','strawberry'];q.svg=Object.fromEntries(cards.filter(c=>q.choices.includes(c[0])).map(c=>[c[0],c[2]]))
 }
 b.recent.push(id);b.recent=b.recent.slice(-3);topbar();
 $('question').innerHTML='<div class="ribbon">'+icon('star')+q.label+icon('star')+'</div><div class="ask '+(q.prompt.startsWith('<svg')?'picture':q.prompt.length>46?'long':q.prompt.length>14?'medium':'')+'"><button data-act="say" aria-label="聽英文發音">'+icon('sound')+'</button><h1 lang="en">'+q.prompt+'</h1></div><div class="answers '+(q.svg?'illustrated':'')+'">'+q.choices.map((c,i)=>'<button data-act="answer" data-i="'+i+'" aria-label="'+('ABC'[i])+' '+c+'"><small>'+'ABC'[i]+'</small>'+(q.svg?q.svg[c]:c)+'</button>').join('')+'</div><div id="feedback" role="status"></div>'+(S.slot===1&&!b.used&&b.mode!=='exam'?'<button class="hint" data-act="hint">提示</button>':'');
 if(b.mode!=='exam'&&['p','l','s','t'].includes(id[0]))speak(q.voice);
 if(['e','w'].includes(id[0])){const el=$('question').querySelector('[data-act=say]');el.remove()}
}
function hit(ok,amt){
 const side=$(ok?'enemy':'hero');side.classList.add('ouch');
 $(ok?'hero':'enemy').classList.add('attack');
 $('fx').innerHTML='<i class="'+(ok?'bolt':'bolt back')+'"></i><b class="'+(ok?'':'bad')+'">−'+amt+'</b>';
 const bar=side.querySelector('.meter div');bar.firstChild.style.width=(ok?b.mp/b.total:b.hp/b.max)*100+'%';bar.lastChild.textContent=ok?b.mp+' / '+b.total:b.hp+' / '+b.max
}
function answer(i){
 if(locked||!q||i<0||i>=q.choices.length)return;
 const btns=[...document.querySelectorAll('.answers button')];if(btns[i].disabled)return;
 locked=true;let ok=q.choices[i]===q.a;
 btns.forEach((e,j)=>{e.disabled=true;e.classList.toggle('right',q.choices[j]===q.a);e.classList.toggle('wrong',!ok&&j===i)});
 sound(ok);
 if(ok){
 b.combo++;b.correct++;b.money+=S.hero===2?4:2;
 if(b.combo%2===0&&S.hero===0){
 b.hp=Math.min(b.max,b.hp+1);const heart=$('hero').querySelector('.meter div');heart.firstChild.style.width=b.hp/b.max*100+'%';heart.lastChild.textContent=b.hp+' / '+b.max
 }
 let dmg=b.mode==='quest'?10+(S.hero===1?2:0)+(S.hero===4&&b.combo===2?8:0)+(S.slot===3?4:0)+(S.form>=3?S.form===4?6:2:0)+(b.combo%3===0?3:0):10;
 dmg=Math.min(dmg,b.mp);b.mp-=dmg;hit(true,dmg);
 S.miss=S.miss.filter(v=>v!==q.id)
 }else{
 b.combo=0;b.wrong++;const loss=b.mode==='quest'?(S.hard?2:1):0;
 b.hp=Math.max(0,b.hp-loss);if(loss)hit(false,loss);
 if(!S.miss.includes(q.id))S.miss.push(q.id)
 }
 save();$('cash').innerHTML=icon('coin')+(S.coins+b.money);
 const end=!b.mp||b.mode!=='quest'&&b.at+1===b.ids.length||b.hp<=0;
 $('feedback').innerHTML='<span>'+(ok?(b.combo>1?b.combo+' 連擊！':'答對了！'):'再學一次　')+q.why+'</span><button data-act="continue">'+(end?'看結果':'下一題')+' ›</button>';
 $('question').classList.add('answered');$('feedback').querySelector('button').focus({preventScroll:true});speak(q.full)
}
function advance(){
 if(!locked)return;stopAudio();
 locked=false;document.querySelector('.field').classList.remove('active');$('fx').innerHTML='';$('hero').classList.remove('ouch','attack');$('enemy').classList.remove('ouch','attack');$('question').classList.remove('answered');
 b.at++;if(!b.mp||b.mode!=='quest'&&b.at===b.ids.length||b.hp<=0){finish();return}
 fighters();next()
}

function action(a,label,i='',style=''){return '<button class="action '+style+'" data-act="'+a+'" data-i="'+i+'">'+label+'</button>'}
function panel(title,body,done=false){
 pop.dataset.done=done?'yes':'no';pop.innerHTML='<div class="pophead"><h2 id="heading">'+title+'</h2>'+(done?'':'<button data-act="close" aria-label="關閉">×</button>')+'</div><div class="inside">'+body+'</div>';
 if(!pop.open){stopAudio();pop.showModal()}pop.scrollTop=0
}
function itemIcon(i){return i===0?art(S.hero,0):i===1?icon('star'):i===2?icon('coin'):'<img alt="" src="'+H[0]+'-gear.webp">'}
function finish(){
 let won=b.mode!=='quest'||b.hp>0,earned=b.money+(won?(S.slot===2?10:0)+(b.mode==='quest'?(boss(b.stage)?25:10)*(S.hard?2:1):0):0);
 let notes='',stars=b.wrong===0?3:b.wrong===1?2:1;
 if(b.mode==='quest'&&won){
 const old=crew.map((_,i)=>maxForm(i)),was=level();
 S.stars[b.stage]=Math.max(S.stars[b.stage]||0,stars);
 S.stage=Math.min(41,Math.max(S.stage,b.stage+1));S.clears++;S.xp[S.hero]++;
 crew.forEach((c,i)=>{const f=maxForm(i);if(f>old[i]&&(f<4||S.hero===i)){
 notes+='<div class="reward">'+art(i,f)+'<span>'+(f===1?c[1]+' 孵化了！':'解鎖 '+formName(i,f))+'</span></div>';
 if(i===S.hero)S.form=f
 }});
 if(boss(b.stage))notes+='<p>'+worlds[b.world][0]+'的故事頁已找回！</p>';
 if(level()>was)notes+='<p>'+H[1]+' 升到 Lv.'+level()+'！'+([3,5,7].includes(level())?' 體力上限 +1':'')+'</p>'
 }
 if(b.mode==='exam')S.record=Math.max(S.record,b.correct);
 S.coins+=earned;b.money=0;save();topbar();
 const complete=b.stage===41&&won&&b.mode==='quest';
 const title=b.mode==='exam'?'小測驗 '+b.correct+' / 10':b.mode==='review'?'複習完成':!won?'休息一下再出發':complete?'七大區域全通關！':'關卡勝利！';
 panel(title,'<div class="result">'+(won&&b.mode==='quest'?'<div class="stars">'+starRow(stars)+'</div>':art(S.hero,S.form))+'<p>答對 '+b.correct+' 題　'+icon('coin')+' +'+earned+'</p>'+notes+'<p>'+(S.miss.length?'複習本還有 '+S.miss.length+' 題，隨時可以再練習。':H[1]+'說「'+H[7]+'」')+'</p><div class="row">'+action('restart',b.mode==='quest'?'再玩一次':'回到冒險',b.mode==='quest'?b.stage:S.stage)+(won&&b.mode==='quest'&&!complete?action('restart','下一關 ›',b.stage+1,'primary'):S.miss.length?action('practice','練習錯題','','primary'):action('openMap','冒險地圖','','primary'))+'</div></div>',true)
}
function gradesPanel(){panel('選擇學習年級','<p>各年級分開存檔。切換時會重新開始該年級的關卡。</p><div class="grid">'+grades.map((n,i)=>action('switch',n+'<small>'+goals[i]+'</small>',i,i===g?'selected':'')).join('')+'</div>')}
function mapPanel(w=b.world){
 panel('冒險地圖','<p>'+grades[g]+'　已通過 '+Object.keys(S.stars).length+' / 42 關　'+icon('star')+Object.values(S.stars).reduce((a,c)=>a+c,0)+' / 126</p><div class="tabs">'+worlds.map((r,i)=>action('world',i+1,i,w===i?'selected':'')).join('')+'</div><div class="land" style="background-image:url('+worlds[w][1]+'.webp)">'+worlds[w][0]+'</div><p>'+missions[w]+'</p><div class="stages">'+Array.from({length:6},(_,i)=>{
 let n=w*6+i;return '<button class="action '+(n===S.stage?'selected':'')+'" data-act="restart" data-i="'+n+'" '+(n>S.stage?'disabled':'')+'>'+ (w+1)+'-'+(i+1)+(i===5?' 首領':'')+'<small>'+(n>S.stage?icon('lock'):starRow(S.stars[n]||0))+'</small></button>'
 }).join('')+'</div><p>每區第 6 關是首領戰。選擇關卡會重開這場戰鬥。</p><div class="row">'+action('hard',S.hard?'改玩一般模式':'進階模式')+action('exam','十題小測驗')+'</div>')
}
function team(i=S.hero){
 const c=crew[i],f=maxForm(i);
 panel('恐龍小隊','<div class="tabs pets">'+crew.map((r,k)=>action('pet',art(k,maxForm(k)?1:0)+r[1],k,k===i?'selected':'')).join('')+'</div><p><b>'+c[1]+' '+c[2]+' · '+c[3]+'系'+c[4]+' · '+c[6]+'</b><br>「'+c[7]+'」</p><div class="forms">'+[0,1,2,3,4].map(n=>'<button class="form '+(i===S.hero&&n===S.form?'selected':'')+'" data-act="deploy" data-i="'+i+'" data-form="'+n+'" '+(n>f||!n?'disabled':'')+'>'+art(i,n)+formName(i,n)+'<small>'+(n>f?icon('lock'):n===0?'已孵化':i===S.hero&&n===S.form?'出戰中':'選用')+'</small></button>').join('')+'</div><p>'+(f?'夥伴能力 · '+c[10]+'<br>已出戰通關 '+S.xp[i]+' 次。搭載載具多 1 顆心，機甲再加 2 點傷害。':'再通關 '+(i-S.clears)+' 次即可孵化。')+'</p><p>每隻夥伴通關 2 次解鎖載具，5 次解鎖機甲。全員都達到 5 次即可五龍合體，額外傷害升為 6 點。換角會重開本關。</p>')
}
function shop(){
 panel('裝備商店　'+icon('coin')+S.coins,'<p>每次可穿戴一件。裝備由小隊共用，換裝會重開本關。</p>'+gear.map(([name,desc,cost],i)=>'<div class="item"><span>'+itemIcon(i)+'</span><div><b>'+(i===3?H[8]:name)+'</b><small>'+desc+'</small></div>'+action('equip',S.slot===i?'卸下':S.items.includes(i)?'穿戴':icon('coin')+cost,i,S.slot===i?'selected':'')+'</div>').join('')+'<p>購買後會自動穿戴。專屬裝備會隨出戰夥伴切換。</p>')
}
function review(){
 panel('複習本','<p>答錯的題目會在冒險時再出現，答對就能從這裡移除。</p><div class="row">'+(S.miss.length?action('practice','複習 '+Math.min(S.miss.length,10)+' 題','','primary'):'')+action('exam','十題小測驗')+'</div><p>測驗最佳成績 '+S.record+' / 10</p>'+(S.miss.length?S.miss.map((id,i)=>{let t=build(id);return '<div class="item"><div>'+t.topic+'<small>'+t.a+'　'+t.why+'</small></div>'+action('listen',icon('sound'),i)+'</div>'}).join(''):'<div class="result">'+art(S.hero,1)+'<p>目前沒有錯題！</p></div>'))
}
function settings(){
 panel('設定與玩法','<p>恐龍冒險島・英語遠征隊<br>DinoDon English Quest</p><div class="row">'+action('slow',data.slow?'慢速朗讀':'一般語速')+action('motion',data.motion?'動態開啟':'動態關閉')+action('hard',S.hard?'進階模式':'一般模式')+'</div><p>選對答案就能出招，連答 3 題有額外傷害。點喇叭重聽，也可以用 A、B、C 選答案，按 Enter 繼續。</p><p>進階模式會重新開關，敵人多 20 點體力，答錯扣 2 顆心，通關獎金加倍。測驗與複習不扣心。</p><p>地圖可選關或測驗。切換年級、換裝、切換夥伴或開始其他模式，會放棄本場尚未結算的獎勵。</p><p>'+(persistent?'進度自動存在這個瀏覽器，清除網站資料會失去存檔。':'目前無法儲存進度。')+'單字附有英文語音，句子使用裝置的英文語音。</p><a href="credits.html" target="_blank" rel="noopener">字卡來源與授權</a>')
}
function reset(n=b.stage){$('question').classList.remove('answered');$('fx').innerHTML='';$('hero').classList.remove('ouch','attack');$('enemy').classList.remove('ouch','attack');start(n)}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-act]');if(!el||el.disabled)return;
 voiceReady=true;
 let a=el.dataset.act,i=+el.dataset.i;
 if(locked&&!['say','continue','sound','answer'].includes(a)){notice('先按下方按鈕完成這題吧！');return}
 if(a==='answer')return answer(i);
 if(a==='continue')return advance();
 if(a==='say')return speak(q.voice,true);
 if(a==='sound'){data.sound=!data.sound;save();topbar();if(!data.sound)stopAudio();else if($('question').querySelector('[data-act=say]'))speak(q.voice,true);return}
 if(a==='close')return pop.close();
 if(a==='hint'){b.used=true;el.remove();document.querySelectorAll('.answers button')[q.choices.findIndex(c=>c!==q.a)].disabled=true;return}
 if(a==='settings')return settings();
 if(a==='slow'||a==='motion'){data[a]=!data[a];game.classList.toggle('still',!data.motion);save();return settings()}
 if(a==='grades')return gradesPanel();
 if(a==='switch')return loadGrade(i);
 if(a==='openMap'){reset(S.stage);return mapPanel()}
 if(a==='map'||a==='world')return mapPanel(a==='map'?b.world:i);
 if(a==='restart')return reset(i);
 if(a==='hard'){S.hard=!S.hard;save();reset();return notice(S.hard?'進階模式 · 獎金加倍':'一般模式')}
 if(a==='team'||a==='pet')return team(a==='pet'?i:S.hero);
 if(a==='deploy'){S.hero=i;H=crew[i];S.form=+el.dataset.form;save();reset();return notice(H[1]+' · '+formName(i,S.form)+'出發！')}
 if(a==='shop')return shop();
 if(a==='equip'){
 if(!S.items.includes(i)){if(S.coins<gear[i][2])return notice('還差 '+(gear[i][2]-S.coins)+' 枚金幣，先去冒險吧！');S.items.push(i);S.coins-=gear[i][2]}
 S.slot=S.slot===i?-1:i;save();reset();return notice(S.slot<0?'已卸下裝備':'已穿戴 '+(i===3?H[8]:gear[i][0]))
 }
 if(a==='review')return review();
 if(a==='listen')return speak(build(S.miss[i]).full,true);
 if(a==='practice')return start(S.stage,'review',mix(S.miss).slice(0,10));
 if(a==='exam'){
 const ids=new Set();let offset=Math.floor(Math.random()*42);
 for(let j=0;ids.size<10&&j<60;j++)ids.add(makeId(g,(offset+j)%42,j%5,S.hard));
 return start(S.stage,'exam',mix(ids))
 }
});
pop.addEventListener('cancel',e=>{if(pop.dataset.done==='yes')e.preventDefault()});
document.addEventListener('keydown',e=>{
 if(pop.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 const i='abc'.indexOf(e.key.toLowerCase());
 if(i>=0){voiceReady=true;answer(i)}
 if(e.key==='Enter'&&locked){e.preventDefault();advance()}
});
loadGrade(data.grade);

