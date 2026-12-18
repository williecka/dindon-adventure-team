const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const index=read('index.html');
const list=Array.from(index.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css))(?:\?[^"]*)?"/g)),scripts=list.map(x=>x[1]);
for(const file of scripts){assert(fs.existsSync(path.join(__dirname,file)),file);if(file.endsWith('.js'))new Function(read(file))}
for(const name of ['launch74.js','cast74.js','cloud.js','journal.js','game.js'])assert(scripts.includes(name),name);
assert(!/更新檔案清單|vHistory|admin73/.test(read('cloud.js')+read('family.js')+read('adventure73.js')));
assert(!/vGuide|vDex/.test(read('launch74.js').split('function news()')[1].split('const localTools')[0]));
assert(read('manage.html').includes('ops74.js'));new Function(read('ops74.js'));
assert(!/localStorage|sessionStorage/.test(read('ops74.js')));
assert(read('AGENTS.md').includes('測試'));
console.log('Release checks passed for '+list.length+' script and style references, family controls, news and admin.');
