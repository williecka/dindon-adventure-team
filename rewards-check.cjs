const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':undefined)});try{
const p=await br.newPage({viewport:{width:390,height:748},hasTouch:true}),ev=s=>p.evaluate(s),errors=[];
p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});p.setDefaultTimeout(4500);
await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
const tap=(a,i)=>p.locator('[data-act="'+a+'"]'+(i==null?'':'[data-i="'+i+'"]')+':visible').last().click();
await tap('vNo74');await ev('data.voice=data.actorVoice=data.effects=false;home()');
await tap('shop');await tap('shopTab',3);
assert.equal(await p.locator('.rewards86').count(),1);
assert.equal(await ev('reward86.tally().points'),0);
await tap('prize86',6);await tap('try86',0);await tap('try86',1);
assert.equal(await ev('!!data.prizes86'),false);
await ev('S.count81=[10];S.dates83={L0N10:20690};data.saves[1]={...fresh(),count81:[10,10]};reward86.open()');
assert.equal(await ev('reward86.tally().points'),20);
await tap('prize86',0);await tap('claim86',0);
assert.equal(await ev('S.house.copies.filter(i=>i===110).length'),1);
assert.equal(await ev('reward86.tally().points'),20);
await ev('loadGrade(1)');assert.equal(await ev('S.house.copies.includes(110)'),true);
assert.equal(await ev('reward86.tally().points'),20);
const snap=async name=>{if(process.env.SHOTS){await p.waitForTimeout(350);await p.screenshot({path:'work/'+name+'86.jpg'})}};
await ev('S.coins=75;reward86.open()');await tap('prize86',0);
await ev('reward86.act("claim86",0);reward86.act("refund86",0)');
assert.equal(await ev('S.coins'),75);
await tap('buy86');await tap('pay86');assert.equal(await ev('S.coins'),40);
await tap('sell86');await tap('refund86');assert.equal(await ev('S.coins'),75);
await tap('buy86');await ev('window.prev86=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw Error("quota")}');await tap('pay86');
assert.equal(await ev('Storage.prototype.setItem=prev86;S.coins'),75);
assert.equal(await ev('S.house.copies.includes(120)'),false);
await tap('room86');
const id=await ev('S.house.placed.length-S.house.copies.length+S.house.copies.indexOf(110)');
await tap('rmThing',id);await tap('rmPlace');assert(await ev('S.house.placed['+id+']>=0'));
await tap('close');
await tap('vBooks');await tap('cabinet81');await tap('awShop86');
await snap('early');
await ev('S.count81=[100,10,10,10,10,10];S.boss82=Array(7).fill(20692);reward86.open()');
assert.equal(await ev('reward86.tally().points'),175);
for(const k of [1,2,3,7,8]){await tap('prize86',k);await tap('claim86',k);if(k===1||k===2)await tap('wear86',k);await tap('list86')}
assert.deepEqual(await ev('profiles67.read(profiles67.encode(data)).prizes86.wear'),[1,2]);
await tap('close');await snap('worn');
assert(await ev('reward86.first().includes("2026/")'));
await ev('window.old86=structuredClone(data);data=profiles67.freshProfile(true);loadGrade(0,false);reward86.open()');
assert.equal(await ev('reward86.tally().points'),0);assert.equal(await ev('S.house.copies.includes(110)'),false);
await ev('data=old86;data.fullUnlock=true;grantTestContent(data,true);loadGrade(1);grantTestContent(data)');
assert(await ev('data.saves.every(s=>[110,111,112,113].every(k=>s.house.copies.filter(x=>x===k).length===1))'));
assert(await ev('reward86.tally().ready.every(Boolean)'));
await ev('reward86.open()');assert.equal(await p.locator('.card86').count(),9);
await ev('S.kit.fill(2);S.form=4;home();reward86.open()');
const before=await ev('JSON.stringify([S.form,S.kit,S.coins,physical()])');
for(const k of [4,5,6]){
 await tap('prize86',k);await tap('wear86',k);
 if(k===5){await tap('hero86',2);await snap('mecha');await tap('gear86');await snap('mechafree')}
 if(k===6)await snap('king');
 await tap('list86')
}
assert.equal(await ev('JSON.stringify([S.form,S.kit,S.coins,physical()])'),before);
await ev('pop.close();home()');await snap('royal');await ev('start(0)');await snap('battle');
assert(await ev('document.querySelector("#hero .bodyArt").getAttribute("href")===armed86[5]'));
await ev('home();S.house.level=0;const h86=S.house;[110,111,112,113].forEach((k,j)=>h86.placed[h86.placed.length-h86.copies.length+h86.copies.indexOf(k)]=[98,5,129,166][j]);house.open()');
await snap('house');
assert.equal(await ev('reward86.tally().points'),545);
assert.equal(await p.locator('.loft50 .gift86').count(),4);
for(const [width,height] of [[320,620],[390,748],[768,1024],[1360,850]]){
 await p.setViewportSize({width,height});await ev('reward86.open()');await snap(width+'list');
 for(const k of [1,3,4,5,6]){
  await tap('prize86',k);await snap(width+'item'+k);
  assert(await ev('Array.from(pop.querySelectorAll(".heroes86 button")).every(el=>el.scrollWidth<=el.clientWidth+1)'));
  if(k===3){const box=await p.locator('.preview86').boundingBox();await p.mouse.move(box.x+box.width*.55,box.y+box.height*.55);
   assert(await ev('!!pop.querySelector(".fish86").style.transform'))}
  assert(await ev('pop.scrollWidth<=pop.clientWidth+1'));
  await tap('list86')
 }
 await tap('shopTab',2);await tap('shopTab',1);await tap('shopTab',0);await snap(width+'shop');await tap('shopTab',3);
}
await ev('reward86.open()');await tap('prize86',6);await tap('wear86',6);
assert(await ev('!data.prizes86.wear.includes(6)'));
await ev('data.motion=false;reward86.open()');assert.equal(await p.locator('.rewards86 .glide,.rewards86 .fish86,.rewards86 .cape86').count(),0);
assert.deepEqual(errors,[]);console.log("Achievement store, grades, ownership, rollback, furniture, cosmetics and responsive navigation passed.");
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1});
