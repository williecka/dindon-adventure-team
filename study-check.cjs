const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});try{
const p=await br.newPage({viewport:{width:390,height:748},hasTouch:true}),ev=x=>p.evaluate(x),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
const tap=async(a,i)=>(await ev("pop.open")?p.locator("#pop"):p).locator('[data-act="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]')+':visible').first().click();
await tap('vNo74');await ev('data.voice=data.motion=data.actorVoice=data.effects=false');
await tap('review');assert.equal(await ev('heading.textContent'),'自由學習');assert.deepEqual(await p.locator('.switch65 button').allTextContents(),['錯題練習','自由練字本','自由猜謎','學習報告','統計與隱私']);assert(await p.locator('[data-act=free81]').isVisible(),'free writing from notebook');
await tap('free81');await tap('order83');assert(await ev("heading.textContent.includes('ㄅ')"));await tap('free81');await tap('letters81',2);await tap('random83');assert(await ev("/[a-z]/.test(heading.textContent)"));await tap('free81');assert(await p.locator('[data-act=letters81][data-i="2"].selected').count());await tap('letters81',0);await tap('choose81',2);
await tap('fav81');assert(await ev('S.fav81.includes(2)'));await tap('buddy81');
const ink=()=>p.locator('#ink78');
async function draw(...pts){
 const r=await ink().boundingBox();assert(r.width>=286);const xy=([x,y])=>[r.x+r.width*x/100,r.y+r.height*y/100];
 await p.mouse.move(...xy(pts[0]));await p.mouse.down();
 for(let q of pts.slice(1))await p.mouse.move(...xy(q),{steps:8});await p.mouse.up()
}
const step=()=>ev('+$("pad81").dataset.step');
await draw([21,80],[21,22]);await draw([77,41],[79,82]);assert.equal(await step(),0);
await draw([29,22],[29,80]);assert.equal(await step(),1);
await draw([21,22],[78,22]);assert.equal(await step(),1);
await draw([78,22],[79,80]);assert.equal(await step(),2);
await p.click('#send78');assert(await ev('!b&&S.coins===0&&S.trace81[2][0]>=2'));
await tap('free81');await tap('review');await tap('reviewSubject',5);await tap('free81');await tap('letters81',1);await tap('choose81',60);
await draw([23,15],[77,76]);await draw([77,15],[23,76]);assert.equal(await step(),2);
await tap('free81');await tap('close');
await ev('home();selectSubject(1);start(0);answer(q.choices.findIndex(v=>v!==q.a));flight=false;home();review(1)');
await tap('smart81');assert(await ev('b.mode==="review"&&b.ids.length>0'));await ev('answer(q.choices.indexOf(q.a));flight=false;advance()');
assert(await ev('track.spaced81.length&&track.spaced81[0][1]>study81.day()'));
await ev('home();S.gentle81=true;mapPanel()');assert.equal(await p.locator('[data-act=gentle81]').count(),0);await tap('launch');assert(await ev('b.stats.hp===enemyStats(0,g,S.hard,false).hp'));
await ev('home();loadGrade(1);selectSubject(5)');assert(await ev('!S.trace81'));await ev('loadGrade(0);profiles67.read(profiles67.encode(data))');
await ev('for(let j=0;j<8;j++)for(let s=0;s<6;s++)for(const h of [false,true])for(let w=0;w<7;w++){const ids=study81.weekIds(s,j,h,w);if(ids.length!==5||new Set(ids).size!==5||ids.some(id=>!id||!lesson(id,j)))throw Error([s,j,h,w])}');
await tap('vBooks');await tap('cabinet81');
assert.equal(await p.locator('.awards82 article').count(),1,'one theme, not one achievement per task');
await tap('awards82',1);assert.equal(await p.locator('.awards82 article').count(),6);
assert(!(await p.locator('.awards82').innerText()).includes('100 題'));
await tap('awards82',3);assert.equal(await p.locator('.awards82 article').count(),2);await tap('close');
await tap('vTasks');await tap('weekly81');await tap('weekGo81');assert(await ev('b.mode==="theme"'));await ev('for(let n=0;n<6&&!b.finished;n++){if(q.writing)q.last78={ok:true,c:q.a};answer(q.choices.indexOf(q.a));flight=false;advance()}');
assert(await ev('S.theme83[0]&&S.house.copies.includes(100)'));
 assert(await ev('S.theme83[0][2]===study81.day()'));
 assert(await ev('b.at===5&&!pop.querySelector(".won82")&&trophy82.summary().points===0'));
 const original=await ev('JSON.stringify([S.theme83,S.house.copies])');
 await ev('home();study81.act("weekGo81",0);for(let n=0;n<6&&!b.finished;n++){if(q.writing)q.last78={ok:true,c:q.a};answer(q.choices.indexOf(q.a));flight=false;advance()}');
 assert.equal(await ev('JSON.stringify([S.theme83,S.house.copies])'),original);await ev('home()');await tap('vBooks');await tap('cabinet81');assert(await ev('!pop.textContent.includes("本週")&&pop.textContent.includes(new Date().getFullYear())&&Object.keys(S.theme83).length===1'));await tap('weeklyList82');assert(await ev("pop.textContent.includes('獲得')&&!pop.querySelector('.earned82')"));assert(await ev('pop.textContent.includes("1 / 6")'));
 await ev('pop.close();home()');
 const run84=async i=>ev("post83.startTask("+i+");for(let n=0;n<5&&!b.finished;n++){if(q.writing)q.last78={ok:true,c:q.a};answer(q.choices.indexOf(q.a));flight=false;advance()}");
 assert.equal(await ev('trophy82.summary().points'),10,'two English practice runs earn a learning milestone');
 for(let i=1;i<6;i++){await ev("S.streak83[2]=0; S.count81["+i+"]=0");await run84(i);assert(await ev('b.at===5&&b.finished'));assert.equal(await ev('trophy82.summary().points'),i===5?30:10);await ev('home()')}
 await run84(5);assert.equal(await ev('trophy82.summary().points'),40);await tap('back84');await tap('cabinet81');assert(await ev('pop.textContent.includes("小島尋寶隊")&&pop.textContent.includes("獲得於")'));await tap('close');await tap('sound');
assert(await ev("data.natural81&&localVoice81([{lang:'zh-TW',name:'remote',localService:false},{lang:'zh-CN',name:'Natural',localService:true},{lang:'zh-Hant-TW',name:'Enhanced',localService:true}]).name==='Enhanced'"));
await p.click('[data-channel=natural81]');assert(await ev('!data.natural81'));await tap('hear81');await ev('stopAudio()');
await ev("pop.close();home();selectSubject(1);S.count81=[0,9,0,0,0,0];S.dates83={};S.streak83=[study81.day()-1,2,19,2,19];start(0);answer(q.choices.indexOf(q.a));flight=false");
assert(await ev('S.dates83.L1N10===study81.day()&&S.dates83.C0===study81.day()&&S.dates83.C3===study81.day()'));
await ev("advance();answer(q.choices.findIndex(v=>v!==q.a));flight=false");assert(await ev('S.streak83[2]===0&&S.streak83[1]===3'));
await tap('mail83');await tap('close');assert(await ev('!!b'));await tap('mail83');await tap('leave');assert(await ev("!b&&heading.textContent==='信箱'"));await tap('close');
await ev("home();S.streak83[0]-=2;for(const target of [100,1000,10000]){S.count81[1]=target-1;start(0);answer(q.choices.indexOf(q.a));flight=false;home()}");
assert(await ev("S.streak83[1]===1&&[100,1000,10000].every(n=>S.dates83['L1N'+n]===study81.day())"));
await tap('vBooks');await tap('cabinet81');await tap('awards82',1);
const math=p.locator('.awards82 article').nth(1);assert((await math.innerText()).includes('全部達成'));await math.locator('summary').click();assert((await math.innerText()).includes('1000 題'));
assert.deepEqual(errors,[]);console.log('Practice, strokes, resume, grade isolation, spaced review, battle mode, theme and cabinet passed')
}finally{await br.close()}})()
