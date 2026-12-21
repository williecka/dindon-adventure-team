const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({...(process.env.BROWSER_CHANNEL ? {channel:process.env.BROWSER_CHANNEL} : process.platform==='win32' ? {channel:'msedge'} : {})});try{
 const p=await br.newPage({viewport:{width:390,height:744}}),ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(9000);
 const base=process.argv[2]||require('url').pathToFileURL(require('path').resolve(__dirname,'index.html')).href;
 await p.goto(base);await p.click('[data-act=vNo74]');
 const tap=async a=>(await ev('pop.open')?p.locator('#pop'):p).locator('[data-act="'+a+'"]:visible').first().click();

 await ev("data.motion=data.effects=data.voice=false");
 await tap('vTasks');await tap('vGuide');await tap('vGo');await tap('launch');
 const play=()=>ev("for(let t=0;t<40&&!b.finished;t++){answer(q.choices.indexOf(q.a));flight=false;advance()} b.finished&&b.hp>0");
 assert(await play());await tap('home');
 assert(await ev("adventure73.done(0)&&S.coins>=25"));
 await tap('team');await tap('vDino');await tap('vDemo');await tap('close');
 await tap('shop');await p.click('[data-act=shopTab][data-i="1"]');await tap('levelUp');await tap('approveLevel');
 assert(await ev("level()===2&&adventure73.done(2)"));
 await ev("home();S.coins=500;shop(0)");await tap('kit');await tap('acceptKit');
 assert(await ev("S.kit.some(x=>x===2)"));
 await ev('home();house.open(true)');await p.click('[data-act=rmThing][data-i="0"]');await tap('rmYes');
 assert(await ev('!pop.querySelector(".isoViewport")&&!pop.innerText.includes("影片")'));
 const coins=await ev("S.coins");await tap('rmToggle');await tap('rmStock');await p.click('[data-act=rmThing][data-i="0"]');await tap('rmPlace');
 assert(await ev("S.house.placed[0]>=0&&S.house.copies.includes(99)&&adventure73.done(3)"));
 await tap('rmToggle');await p.click('[data-act=rmSell][data-i="0"]');await tap('rmNo');assert.equal(await ev('S.coins'),coins);
 await p.click('[data-act=rmSell][data-i="0"]');await tap('rmYes');assert(await ev('S.house.placed[0]===-2&&S.house.copies.includes(99)'));assert.equal(await ev('S.coins'),coins+28);
 await ev("home();selectSubject(1);S.form=4;S.forms.fill(4);S.levels.fill(13)");
 for(let stage=0;stage<42;stage++){
  await ev("start("+stage+")");
  assert(await play(),"stage "+stage);await ev("home()");
 }
 assert(await ev('Object.keys(track.stars).length===42&&adventure73.done(5)'));
 const sequence=await ev(()=>{
  let order=[];track.boss73={};
  for(let n=0;n<5;n++){
   start(5);order.push(b.focus73);answer(q.choices.indexOf(q.a));flight=false;advance();home()
  }
  return [order,track.boss73[0][1]]
 });
 assert.deepEqual(sequence,[[0,1,2,3,4],31]);
 await p.reload();assert.equal(await ev("track.boss73[0][1]"),31);
 await ev('data.voice=false;start(41)');await tap('vFeedback');await tap('close');
 await ev("for(let i=0;i<35&&!b.finished;i++){answer((q.choices.indexOf(q.a)+1)%q.choices.length);flight=false;advance()}");
 assert(await ev("b.finished&&b.hp<=0"));await tap("prepare58");
 assert(await ev("!!pop.querySelector('[data-act=growHero],[data-act=levelUp]')"));
 console.log('Passed first adventure, upgrade, equipment, room, 42 stages, boss rotation, reload, feedback and defeat.');
assert.deepEqual(errors,[])
}finally{await br.close()}
// Run in its own browser context so neither family fixture affects the other.
require("node:child_process").execFileSync(process.execPath,[require("node:path").join(__dirname,"writing-check.cjs"),...process.argv.slice(2)],{stdio:"inherit"})
require("node:child_process").execFileSync(process.execPath,[require("node:path").join(__dirname,"study-check.cjs"),...process.argv.slice(2)],{stdio:"inherit"})
})().catch(e=>{console.error(e);process.exitCode=1})
