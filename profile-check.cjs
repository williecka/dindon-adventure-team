const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({...(process.env.BROWSER_CHANNEL ? {channel:process.env.BROWSER_CHANNEL} : process.platform==='win32' ? {channel:'msedge'} : {})});try{
 const p=await br.newPage({viewport:{width:390,height:744}}),ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
 if(await p.locator('[data-act=vNo74]').count())await p.click('[data-act=vNo74]');

 p.setDefaultTimeout(12000);
 const sound=()=>ev('[data.music,data.effects,data.voice,data.slow]');
 const defaults=[false,true,true,false];
 assert.deepEqual(await sound(),defaults);
 await p.click('#sound');
 for(const key of ['effects','voice'])await p.click('[data-channel="'+key+'"]');
 await p.reload();
 assert.deepEqual(await sound(),[false,false,false,false]);

 const chapterTests=await ev(()=>{
  let courses=0,dialogs=0,turns=0;
  for(let j=0;j<grades.length;j++)for(let s=0;s<subjects.length;s++)for(const h of [false,true]){
   const book=chapterBook68(s,j,h),prev=Array(5).fill(-1);
   const check=(ok,...detail)=>{if(!ok)throw Error([j,s,h,...detail].join('/'))};
   for(let w=0;w<7;w++){
    const titles=chapter68.titles(s,j,h,w);
    check(new Set(titles).size===6,w,titles);
    const sets=chapterSet68(s,j,h,w),used=new Set();
    for(const [n,set] of sets.entries()){
     const lane=+chapter68.order[w][n],pool=book.lanes[lane];
     if(!set.length){check(h&&!s&&j<2&&lane===4,'empty',w,n);continue}
     check(set.length>=10&&set.every(i=>!used.has(i)),w,n);
     for(const i of set)used.add(i);
     const start=pool.findIndex(o=>o.i===set[0]);
     check(start>prev[lane],'progress',w,n,prev[lane],start);
     prev[lane]=start
    }
    const first=new Set();
    for(let step=0;step<6;step++){
     const stage=w*6+step;
     check(step===5||first.add(nextSet68(s,j,h,stage,0)).size===step+1,w,step);
     if(step===5)check(new Set([0,1,2,3,4].map(k=>nextSet68(s,j,h,stage,k))).size===5,'boss',w);
     for(let k=0;k<6;k++){
      const id=questionId(s,j,stage,k,h);
      check(!!id&&id.startsWith('X')===h,w,step,k);turns++
     }
     dialogs++
    }
   }
   courses++
  }
  return {courses,stages:dialogs,turns}
 });
 console.log('Chapter plans',chapterTests);
 const result=await ev(()=>{
  let ids=0,sets=0;
  for(let j=0;j<grades.length;j++)for(let s=0;s<subjects.length;s++)for(const h of [false,true]){
   const rows=library(s,j,h).concat(h?worlds.flatMap((_,w)=>bridgeRows(s,j,w)):[]);
   if(!rows.length)throw Error('empty bank');
   const d=profiles67.freshProfile(true);
   d.grade=j;
   const state=d.saves[j]=fresh();state.subject=s;
   state.tracks=subjects.map(()=>blankPath());
   const t=s?state.tracks[s]:state;
   t.miss=rows.map(x=>x.id);
   t.lastSeen=t.miss.slice(-16);
   for(const row of rows){
    if(!profiles67.question(row.id)||row.kind!=null&&!profiles67.kind(row.kind))throw Error('unsupported '+row.id+' '+row.kind);
   }
   t[h?'advancedDeck':'basicDeck']={kind:rows[0].kind,queue:[1],recent:[0]};
   const after=profiles67.read(profiles67.encode(d)).saves[j];
   if(JSON.stringify((s?after.tracks[s]:after).miss)!==JSON.stringify(t.miss))throw Error('miss');
   ids+=rows.length;sets++
  }
  const all={...profiles67.freshProfile(true),fullUnlock:true};
  grantTestContent(all,true);
  all.saves[0].drawings=[null,'data:image/png;base64,AAAA','data:image/webp;base64,AAAA'];
  all.limit={minutes:15,until:Date.now()+900000,salt:Array(16).fill(1),code:Array(32).fill(2)};
  if(profiles67.read(profiles67.encode(all)).saves.some(s=>s.coins!==9999))throw Error('test profile');
  for(const raw of ['{','{}','{"grade":0,"saves":[],"__proto__":{}}','{"grade":0,"saves":[{}]}']){
   try{profiles67.read(raw)}catch{continue}
   throw Error('accepted malformed profile')
  }
  return {ids,sets}
 });
 console.log('Question banks',result);
 // A broken local child's data cannot be replaced by the startup fallback.
 const local=await ev(()=>{
  const k=profileKey(),before=localStorage.getItem(k);
  localStorage.setItem(k,'{');return {k,before}
 });
 await p.reload();
 assert.equal(await ev('save();localStorage.getItem(profileKey())'),'{');
 await p.evaluate(({k,before})=>localStorage.setItem(k,before),local);
 await p.reload();
 const old=await ev(()=>{
  selectSubject(1);
  for(const h of [false,true]){
   S.hard=h;start(2);track.miss.push(q.id);home()
  }
  track.basicDeck.kind='點數';
  track.advancedDeck.kind='聽順序';
  track.miss.push('X130111','X1C2-10');
  S.coins=527;save();
  const d=JSON.parse(localStorage.getItem(profileKey()));
  delete d.profileVersion;
  d.saves[0].tracks.length=5; // v7.7 snapshot predates the writing subject
  const expanded=profiles67.read(JSON.stringify(d));
  if(expanded.saves[0].tracks[5]?.stage!==0)throw Error('writing migration');
  d.slow=true;
  return d
 });
 const kids=[0,1,2].map(slot=>({slot,nickname:'測試'+slot,avatar:slot,updated:Date.now(),revision:1}));
 const snapshots=[JSON.stringify(old),JSON.stringify({grade:0,saves:[],sound:true}),'{'];
 const writes=[];
 let unlock,blocking=new Promise(resolve=>{unlock=resolve});
 await p.route('https://dinodonislands.com/quest/**',async route=>{
  const req=route.request(),action=req.url().split('/').pop(),body=JSON.parse(req.postData()||'{}'),i=body.slot;
  if(action==='load')await blocking;
  if(action==='list')return route.fulfill({json:{players:kids,owner:'fixture'}});
  if(action==='save'){
   writes.push(i);
   if(body.revision!==kids[i].revision)return route.fulfill({status:409,json:{}});
   snapshots[i]=body.snapshot;kids[i].revision++;kids[i].updated=Date.now()
  }else if(action!=='load')return route.abort();
  return route.fulfill({json:{...kids[i],snapshot:snapshots[i]}})
 });
 const ready=i=>p.waitForFunction(i=>syncAgent.current?.slot===i&&!game.inert,i);
 const pick=async i=>{
  await ev('familyPanel()');
  await p.click('[data-sync=load][data-num="'+i+'"]');
  await p.waitForFunction(()=>!game.inert)
 };
 const synced=()=>p.waitForFunction(()=>!document.querySelector('#help').classList.contains('cloudWait'));
 await ev("sessionStorage.setItem('quest-parent-token-v1','fixture');sessionStorage.setItem('quest-current-child','1')");
 await p.reload();
 await p.waitForFunction(()=>syncAgent?.restoring);
 assert.equal(await p.locator('#game').isVisible(),false);
 assert.equal(await p.locator('#boot68').isVisible(),true);
 assert.equal(await p.locator('#home .resident').count(),0);
 unlock();await ready(1);
 assert.equal(await p.locator('#boot68').count(),0);
 assert.equal(await p.locator('#game').isVisible(),true);
 assert.deepEqual(await sound(),defaults);
 await pick(0);await ready(0);
 assert.deepEqual(await sound(),defaults);
 assert.deepEqual(await ev('[S.coins,track.miss,track.basicDeck.kind]'),[527,old.saves[0].tracks[1].miss,'點數']);
 assert.deepEqual(writes,[]);
 await ev('S.fav81=[2,60];S.trace81={2:[3,20700,1]};track.spaced81=[["X130111",20701,1,2]];S.coins++;data.effects=data.voice=false;save()');await synced();
 assert.deepEqual(writes,[0]);
 await p.reload();await ready(0);
 assert.deepEqual(await sound(),[false,false,false,false]);
 assert.equal(await ev('S.coins'),528);
 // A new build in the same tab must resume the same family and selected child.
 const nextBuild=new URL(p.url());nextBuild.searchParams.set('updateCheck','82');
 await p.goto(nextBuild.href);await ready(0);
 assert.deepEqual(await ev('[syncAgent.signedIn,syncAgent.current.slot,S.coins]'),[true,0,528]);
 assert.deepEqual(await ev('[S.fav81,S.trace81[2],track.spaced81[0]]'),[[2,60],[3,20700,1],['X130111',20701,1,2]]);
 for(const bad of ['{',JSON.stringify({...old,profileVersion:999})]){
  snapshots[2]=bad;
  await pick(2);
  assert.deepEqual(await ev('[syncAgent.current.slot,S.coins,sessionStorage.getItem("quest-current-child")]'),[0,528,'0']);
  assert.equal(snapshots[2],bad)
 }
 await ev("localStorage.setItem('quest-draft-fixture-1','{')");
 await pick(1);await ready(1);
 assert(await ev('!S.trace81&&!S.fav81&&!track.spaced81'));
 assert(await ev("Object.keys(localStorage).some(k=>k.startsWith('quest-draft-fixture-1-recovery-')&&localStorage.getItem(k)==='{')"));
 assert.deepEqual(writes,[0]);
 const draft=async revision=>p.evaluate(({revision,old})=>localStorage.setItem('quest-draft-fixture-0',JSON.stringify({revision,snapshot:JSON.stringify(old)})),{revision,old});
 await draft(2);await pick(0);await ready(0);await synced();
 assert.equal(await ev('S.coins'),527);assert.deepEqual(writes,[0,0]);
 await pick(1);await ready(1);old.saves[0].coins=530;
 await draft(2);await pick(0);await ready(0);
 assert.equal(await ev('S.coins'),530);assert.equal(JSON.parse(snapshots[0]).saves[0].coins,527);
 assert.equal(await ev('syncAgent.canChange'),false);assert.deepEqual(writes,[0,0]);
 console.log('Profile migration, recovery, conflict protection and sound preferences passed');
assert.deepEqual(errors,[])
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})
