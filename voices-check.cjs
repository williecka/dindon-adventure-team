const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({...(process.env.BROWSER_CHANNEL ? {channel:process.env.BROWSER_CHANNEL} : process.platform==='win32' ? {channel:'msedge'} : {})});try{
 const p=await br.newPage({viewport:{width:390,height:744}}),ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(9000);
 const base=process.argv[2]||require('url').pathToFileURL(require('path').resolve(__dirname,'index.html')).href;
 await p.goto(base);
 const tap=a=>p.locator('[data-act="'+a+'"]').first().click();

 await tap('vNo74');
 assert(await ev("data.actorVoice && !profiles67.read(JSON.stringify({grade:0,saves:[],profileVersion:1,voice:false})).actorVoice"));
 assert(await ev("partnerVoice76.lines[0][0].includes('衝浪')&&partnerVoice76.lines[1][3].includes('擊掌')"),'Missing actor dialogue');
 await tap('petTalk');await p.waitForFunction(()=>!player.paused&&player.currentTime>0);
 assert(await ev('player.src.endsWith(castVoices76[0][0])'));
 await tap('sound');
 assert(await ev('player.paused'));
 const channel=()=>p.click('[data-channel=actorVoice]');
 if(process.env.SNAP76)await p.screenshot({path:'work/sound76.jpg'});
 await channel();assert(await ev('!data.actorVoice&&data.voice&&data.effects'));
 await p.reload();assert(await ev('!data.actorVoice'));
 await tap('sound');await channel();await tap('close');
 assert(await ev('data.actorVoice&&player.paused'));
 const lengths=await ev(async()=>{
  const context=new AudioContext(),duration=[];
  await partnerVoice76.load(5);
  for(let i=0;i<6;i++){
   if(!await partnerVoice76.load(i))throw Error('missing voice '+i);
   for(const clip of castVoices76[i]){
    const bytes=Uint8Array.from(atob(clip),c=>c.charCodeAt(0));
    const buffer=await context.decodeAudioData(bytes.buffer);
    if(buffer.duration<.52||buffer.duration>6||!buffer.getChannelData(0).some(n=>Math.abs(n)>.05))throw Error('empty or invalid line');
    duration.push(buffer.duration)
   }
   for(let n=1;n<=4&&i<5;n++)for(let eq of [false,true]){
    partnerVoice76.move(i,n,eq);
    const id=n===4?5:i,index=5+2*(n===4?i:n-1)+Number(eq);
    if(!player.src.endsWith(castVoices76[id][index]))throw Error('wrong move voice '+i+' '+n)
   }
   stopAudio()
  }
  await context.close();return duration
 });
 assert.equal(lengths.length,70);
 await ev("data.motion=false;data.effects=false;home();selectSubject(1);start(0);answer(q.choices.indexOf(q.a))");
 await p.waitForTimeout(180);
 assert(await ev("!castVoices76.flat().some(x=>player.src.endsWith(x))"));
 await ev('home();data.voice=false;start(0);answer(q.choices.indexOf(q.a))');
 assert(await ev('player.src.endsWith(castVoices76[0][5])'));
 await ev('b.hp=0;finish()');
 assert(await ev('player.src.endsWith(castVoices76[0][4])'));
 await ev('home();start(0);b.mp=0;finish()');
 assert(await ev('player.src.endsWith(castVoices76[0][3])'));
 await ev('home();data.actorVoice=false;stopAudio();talk()');
 assert(await ev('player.paused'));
 for(const [width,height] of [[320,568],[390,844],[768,1024],[1280,800]]){
  await p.setViewportSize({width,height});await tap('sound');
  assert(await ev("pop.querySelector('.inside').scrollWidth<=pop.querySelector('.inside').clientWidth+2"));
  await tap('close')
 }
 console.log('6 voices, 70 decoded lines, 40 calls matched, mute persistence, results and narration priority passed');
assert.deepEqual(errors,[])
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})

