const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{const br=await chromium.launch({channel:process.platform==='win32'?'msedge':undefined});try{
const p=await br.newPage(),ev=s=>p.evaluate(s),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
const tap=(a,i)=>p.locator('[data-act="'+a+'"]'+(i===undefined?'':'[data-i="'+i+'"]')).first().click();
await tap('vNo74');await ev('data.motion=true;data.effects=false;reward86.open()');
const before=await ev('JSON.stringify(data)');
for(const [width,height] of [[360,740],[768,1024],[1360,850]]){
 await p.setViewportSize({width,height});
 for(const id of [4,5]){
 await tap('prize86',id);await tap('cast87');await p.waitForTimeout(610);
 assert(await ev('!!pop.querySelector("canvas")'));
 if(process.env.SHOTS)await p.screenshot({path:'work/show'+width+id+'87.jpg'});
 await tap('list86')
 }}
assert.equal(await ev('JSON.stringify(data)'),before);
assert.equal(await ev('new Set([2,3].flatMap(n=>crew.map((_,i)=>legend87(i,n,true,[4,5])))).size'),10);
assert(await ev('!legend87(0,2,false,[4])&&!legend87(0,3,true,[])&&!legend87(0,4,true,[4,5])'));
await ev('data.motion=false;reward86.open()');await tap('prize86',5);
assert.equal(await p.locator('[data-act=cast87]').count(),0);
assert.deepEqual(errors,[]);console.log('Legendary casts, preview isolation and motion off passed')
}finally{await br.close()}})().catch(e=>{console.error(e);process.exitCode=1})
