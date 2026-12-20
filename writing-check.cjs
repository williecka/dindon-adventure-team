const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||(process.platform==='win32'?'msedge':'chrome')});try{
 const p=await b.newPage({viewport:{width:390,height:748},hasTouch:true}),ev=x=>p.evaluate(x);
 const errors=[];p.on('pageerror',e=>errors.push(e.stack||e.message));p.setDefaultTimeout(30000);
 await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
 await p.click('[data-act=vNo74]');await ev(()=>{data.motion=data.effects=data.actorVoice=data.voice=false;mapPanel()});
 assert.equal(await p.locator('[data-act=subject]').count(),6);
 await p.click('[data-act=subject][data-i="5"]');await p.click('[data-act=launch]');
 const pad=p.locator('#ink78');
 const step=async(good=true)=>{
  const box=await pad.boundingBox();
  const lines=await ev(good?'pen78.model(document.querySelector(".here78 svg").getAttribute("aria-label"))':'[[[5,2],[95,9],[12,91],[87,80],[10,8],[94,4],[9,76],[90,86]]]');
  for(const line of lines){
   const xy=([x,y])=>[box.x+(x+.5)*box.width/100,box.y+(y-.6)*box.height/100];
   await p.mouse.move(...xy(line[0]));await p.mouse.down();
   for(let i=4;i<line.length;i+=4)await p.mouse.move(...xy(line[i]));
   await p.mouse.move(...xy(line.at(-1)));await p.mouse.up()
  }
  await p.click('#send78')
 };
 assert(await pad.isVisible());assert(await p.isDisabled('#send78'));
 await p.keyboard.press('a');assert(!await ev('locked'));
 assert((await pad.boundingBox()).width>=300);
 const guide=()=>ev('Array.from($("ink78").getContext("2d").getImageData(0,0,720,720).data).some(Boolean)');
 assert(await guide());await step();assert(await ev('locked&&b.correct===1&&b.mp<b.total&&!flight'));
 await p.click('#result78 button');
 const letter=grade=>ev('home();loadGrade('+grade+');selectSubject(5);S.hard=false;start(0,"review",[library(5,'+grade+',false).find(t=>t.a==="A").id])');
 await letter(1);
 const stroke=async(x,y,u,v)=>{
  const box=await pad.boundingBox(),pt=(a,b)=>[box.x+box.width*a/100,box.y+box.height*b/100];
  await p.mouse.move(...pt(x,y));await p.mouse.down();await p.mouse.move(...pt(u,v),{steps:8});await p.mouse.up()
 };
 const count=()=>ev('+$("question").dataset.step'),first=()=>stroke(50,15,20,76);
 await pad.tap();await stroke(20,76,50,15);await stroke(50,15,80,76);
 assert.equal(await count(),0);assert(await p.isDisabled('#send78'));
 await first();assert.equal(await count(),1);await p.click('#undo78');assert.equal(await count(),0);
 await first();await p.click('#wipe78');assert.equal(await count(),0);
 await first();await stroke(32,52,68,52);assert.equal(await count(),1);
 await p.click('#demo79');await p.waitForFunction(()=>document.querySelector('.hint78').textContent.includes('2 / 3'));
 await p.click('#demo79');assert.equal(await count(),1);assert(await p.isDisabled('#send78'));
 await stroke(50,15,80,76);await stroke(32,52,68,52);assert.equal(await count(),3);
 await p.click('#send78');assert(await ev('locked&&b.correct===1&&!b.wrong'));
 await letter(2);assert(!await guide());await p.click('#demo79');
 await p.waitForFunction(()=>document.getElementById('demo79').getAttribute('aria-pressed')==='false');
 assert(!await guide());assert(await p.isDisabled('#send78'));
 await step(false);assert(!await ev('locked'));await step(false);
 assert(await ev('locked&&b.wrong===1&&track.miss.length===1'));
 await ev('home();review(5)');await p.click('[data-act=practice]');await step();assert(await ev('track.miss.length===0'));
 await ev('home();loadGrade(2);selectSubject(5);S.hard=false;const testId=library(5,2,false).find(t=>t.a==="cat").id;start(0,"review",[testId])');
 assert.equal(await ev('q.a'),'cat');assert(!await guide());await step();await step(false);
 assert.equal(await ev('document.querySelector(".here78 svg").getAttribute("aria-label")'),'a');
 await step();await step();assert(await ev('locked&&b.correct===1'));
 await ev('home();selectSubject(5);review(5)');await p.click('[data-act=exam]');assert(await ev('b.ids.length===10&&q.writing'));await ev('home();loadGrade(5);selectSubject(5);S.hard=true;start(41)');
 assert(await ev('q.writing&&q.expert'));await step(false);await step(false);
 const id=await ev('q.id');await p.reload();assert(await ev('subject===5&&track.miss.includes("'+id+'")'));
 const [miss,falseAccept,all]=await ev(()=>{
  const abc=Object.keys(pen78.glyphs),miss=[],falseAccept=[];
  const zh='ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ';
  if([...zh].map(c=>pen78.model(c).length).join('')!=='1222231222221243342223223313221312122')throw Error('注音筆畫數');
  for(const c of abc){
   const lines=pen78.model(c);
   for(const line of lines){if(!writing78.follow(line,line,true))miss.push("stroke "+c);if(line.length>5&&writing78.follow(line,line.slice().reverse()))falseAccept.push("reverse "+c)}
   const noisy=lines.map(a=>a.map(([x,y],i)=>[x+Math.sin(i*.18)*1.1+(y-50)*.09,y+Math.cos(i*.15)*1.4]));
   if(!pen78.grade(c,lines,true,true).ok||!pen78.grade(c,lines,false,true).ok||!pen78.grade(c,noisy,false,false).ok)miss.push(c);
   for(const other of abc)if(c!==other&&pen78.grade(c,pen78.model(other),false).ok)falseAccept.push(c+' ← '+other)
  }
  // Independent freehand fixtures, including pressure jitter and imperfect alignment.
  const examples={
   A:[[[19,76],[48,16],[81,75]],[[32,51],[66,53]]],
   'ㄧ':[[[17,52],[53,50],[85,50]]],
   'ㄇ':[[[23,23],[22,79]],[[23,23],[78,21],[77,78]]],
   'ˊ':[[[28,71],[68,32]]],
   t:[[[45,22],[46,66],[49,73],[56,76],[62,74]],[[29,39],[64,37]]]
  };
  const dense=lines=>lines.map(points=>points.flatMap(([x,y],i)=>{const [a,b]=points[i+1]||[x,y],n=Math.ceil(Math.hypot(a-x,b-y))||1;return Array.from({length:n},(_,k)=>[x+(a-x)*k/n,y+(b-y)*k/n])}));
  for(const [label,lines] of Object.entries(examples))if(!pen78.grade(label,dense(lines),false).ok)miss.push('fixture '+label);
  for(const c of abc)if(pen78.grade(c,dense([[[6,5],[95,95],[95,5],[5,95],[45,3],[50,90],[85,14]]]),false).ok)falseAccept.push('scribble '+c);
  let all=0;
  for(let j=0;j<8;j++)for(let h of [false,true])for(const t of library(5,j,h).concat(...worlds.map((_,w)=>bridgeRows(5,j,w)))){
   if(!t.voice[0]||!t.meaning||!t.a||lesson(t.id,j).a!==t.a||[...t.a].some(c=>!abc.includes(c)))throw Error(t.id);
   all++
  }
  return [miss,falseAccept,all]
 });
 console.log({miss,falseAccept,all});assert.deepEqual(miss,[]);assert.deepEqual(falseAccept,[]);assert.deepEqual(errors,[]);
 console.log("Pen input, retries, six-subject reload, review, exam and advanced boss passed.")
}finally{await b.close()}})()
