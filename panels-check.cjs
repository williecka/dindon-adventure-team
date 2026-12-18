const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const br=await chromium.launch({...(process.env.BROWSER_CHANNEL ? {channel:process.env.BROWSER_CHANNEL} : process.platform==='win32' ? {channel:'msedge'} : {})});try{
 const p=await br.newPage({viewport:{width:390,height:744}}),ev=s=>p.evaluate(s),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(9000);
 const base=process.argv[2]||require('url').pathToFileURL(require('path').resolve(__dirname,'index.html')).href;
 await p.goto(base);
 const tap=a=>p.locator('[data-act="'+a+'"]:visible').first().click();
 const snap=async name=>{if(process.env.SNAP75)await p.screenshot({path:'work/'+name+'75.jpg'})};

 await tap('vNo74');await ev('data.voice=data.effects=data.motion=false');
 const modal=a=>p.locator('#pop [data-act="'+a+'"]:visible').first().click();
 await tap('settings');await snap('settings');
 assert(!await ev("pop.textContent.includes('變更會自動儲存')||pop.querySelector('a[href*=manage]')!==null"));
 await modal('family');await snap('family');await modal('close');
 await tap('review');await snap('review');await modal('bookPage');await snap('report');await modal('prevWeek');await modal('vPrivacy');await snap('privacy');await modal('review');await modal('close');
 await ev("selectSubject(1);start(0);answer((q.choices.indexOf(q.a)+1)%q.choices.length);flight=false;home()");
 await tap("review");await p.waitForTimeout(250);assert(await ev("[...pop.querySelectorAll('.pic75 .token')].every(el=>el.getBoundingClientRect().width>0)"));await snap("mistakes");await modal("practice");assert(await ev("b.mode==='review'"));
 await ev("home();S.hero=0;S.form=1;S.kit[0]=2;S.kit[15]=2;save()");
 const baseline=await ev("JSON.stringify(data)");
 await tap('vBooks');await modal('vDex');
 const equipped=()=>ev("pop.querySelector('.demo73 .dressed').dataset.equipped==='true'");
 assert(!await equipped());
 for(let i=0;i<5;i++){
  await p.click('[data-act=vDino][data-i="'+i+'"]');
  for(let n=1;n<=4;n++){
   await p.click('[data-act=vForm][data-i="'+(10*i+n)+'"]');
   assert(!await equipped());assert.equal(await p.locator('.demo73 .mysteryForm').count(),0);
   await modal("vEquip75");assert(await equipped());await modal("vEquip75");assert(!await equipped())
  }
 }
 await modal('vDemo');await p.waitForTimeout(970);await snap('dragon');
 await modal('vEquip75');await modal('vDemo');await p.waitForTimeout(1160);await snap('blade');
 await modal('close');assert.equal(await ev("JSON.stringify(data)"),baseline);
 await ev("family.players[0].name='一二三四五六七八九十一二'");
 for(const [width,height] of [[320,568],[768,1024],[1280,800]]){
  await p.setViewportSize({width,height});
  for(const action of ['familyPanel()','review()','journal.act("bookPage",2)','insight73.consent()']){
   await ev(action);
   assert(await ev("pop.scrollWidth<=pop.clientWidth+2&&pop.querySelector('.inside').scrollWidth<=pop.querySelector('.inside').clientWidth+2"),width+' '+action);
   if(width===320)await snap("small"+action.split(/[.(]/)[0]);await modal('close')
  }
 }
 await p.setViewportSize({width:390,height:744});
 await ev("home();data.motion=true;data.fullUnlock=true;grantTestContent(data,true);S.form=4;S.kit[15]=2;start(0);answer(q.choices.indexOf(q.a))");await p.waitForTimeout(870);await snap('battle');await p.waitForTimeout(1080);
 console.log('Family and notebook, independent previews and 20 gear combinations passed.');
assert.deepEqual(errors,[])
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})
