'use strict';
// Each digit names a source unit, not a destination chapter. Keep the old
// questions and their IDs intact so notebooks, audio and saved decks still work.
const chapter68=(()=>{
 const paths=[
  [null,null,null,null,
   ['01 2 3 4 56','圖文配對 認數字 找顏色 誰會做 找物主'],
   ['0 15 2 3 46','圖文配對 時間推理 找顏色 找動作 人物線索'],
   ['0 16 2 34 5','看圖選字 物品歸屬 找地點 比一比 推星期'],
   ['0 16 2 34 5','看圖選字 人物線索 找行程 看天氣 比一比']],
  [null,null,null,
   ['0 1 2 34 56','看位值 收卡片 送卡片 分袋算 生活算式'],
   ['0 16 23 4 5','乘一乘 平分物品 裝盒子 換單位 算時間'],
   ['01 2 3 4 56','先算哪個 小數加法 小數差量 換時間 量圖形'],
   ['01 2 3 4 56','算分數 小數乘法 小數應用 百分率 算體積'],
   ['01 2 3 4 56','算比例 百分率 算折扣 算路程 速率推理']],
  [null,null,null,
   ['016 2 3 4 5','跳著數 排隊伍 推星期 找位置 找循環'],
   ['05 1 2 36 4','補數列 推星期 轉方向 條件推理 找循環'],
   ['04 1 2 36 5','找規律 轉方向 看日曆 條件推理 拼圖形'],
   ['06 1 2 35 4','找規律 推週期 看日曆 條件推理 拼圖形'],
   ['04 1 2 36 5','找規律 看日曆 推週期 線索推理 取球策略']],
  [null,null,null,null,null,null,null,null],
  [['01 2 3 4 56','猜動物 水邊動物 五官用途 猜水果 看自然'],
   ['0 1 2 34 56','猜水果 看天空 看植物 猜動物 找棲地'],
   ['0 15 2 3 46','猜動物 水中動物 林間動物 認五官 逛花園'],
   ['0 14 2 3 56','看天空 陸地動物 認植物 猜水果 水中動物'],
   ['0 15 2 36 4','量一量 選工具 水的變化 分離物質 綜合觀察'],
   ['05 1 26 3 4','聲光線索 找磁力 接電路 看光影 生活應用'],
   ['0 16 25 3 4','看天體 食物鏈 看地表 水循環 看現象'],
   ['05 1 2 36 4','看能量 找能源 用機械 做實驗 找原理']]
 ];
 function plan(s,j,h){
  if(!s&&j<4){
   if(j<2)return h?['','找水果 聽第一 聽後面 找重複 聽音點數']:['','聽詞找圖 跟著說 聽第一 聽後面 找重複'];
   return h?['','聽詞找圖 聽第一 聽後面 找重複 聽懂線索']:['','聽詞找圖 跟著說 聽先後 聽懂線索 找重複']
  }
  if(s===1&&j<2)return h?['','找同類 合起來 找較少 補空格 找差距']:['','數一數 合起來 比多少 拿走後 補空格'];
  if(s===1&&j===2)return ['','算加法 比大小 湊成十 算減法 生活算式'];
  if(s===2&&j<3)return ['','找頭尾 對位置 找落單 走格子 照鏡子'];
  if(s===3){
   if(!j)return h?['02 14 3 5 6','上下排 左右列 上兩排 畫外圈 補對稱']:['','照著畫 修一修 上兩排 左兩列 選區畫'];
   if(j===1||j===3&&!h)return ['',j===1?(h?'照著畫 修一修 畫上排 畫左列 搬與補':'照著畫 修一修 畫上排 畫左列 補對稱'):'照著畫 修一修 搬格子 補對稱 左右翻'];
   if(j===2||j===4&&!h)return ['01 2 3 4 56',j===2&&!h?'描圖 畫左列 畫上排 補左右 翻與補':'描圖 左右搬 上下搬 補對稱 翻一翻'];
   if(j===3)return ['012 3 4 5 6','描圖 補左右 補上下 左右翻 上下翻'];
   if(j===4)return ['01 2 3 45 6','描與搬 補左右 補上下 翻一翻 轉半圈'];
   if(j===5&&!h)return ['0 1 2 34 56','描圖 補左右 補上下 翻一翻 轉一轉'];
   if(j===5)return ['0 1 2 3 456','描圖 左右翻 上下翻 中心對稱 轉一轉'];
   if(j===6&&!h)return ['0 1 2 3 456','補左右 補上下 左右翻 上下翻 轉與補'];
   return ['0 1 2 3 456','左右翻 上下翻 中心對稱 轉半圈 直角旋轉']
  }
  return paths[s][j]
 }
 // Vary the visiting order while keeping all five skills in every chapter.
 const order=['01234','13042','20413','32104','40321','14230','23401'];
 function titles(s,j,h,w){
  const names=s===5?writing78.names(j,h):plan(s,j,h)[1].split(' ');
  return [...order[w]].map(i=>names[i]).concat('綜合挑戰')
 }
 function lane(s,j,h,t,groups){
  const k=t.kind,w=t.tier;
  if(groups[0])return groups.findIndex(set=>set.includes(w));
  if(s===0){
   if(k==='聽詞找圖')return 0;
   if(k==='跟讀配圖')return 1;
   if(k==='聽順序')return j>=2&&!h?2:(t.listen[0].includes('第一')?1:2)+Number(!h);
   if(k==='聽重複')return h?3:4;
   return h?4:3
  }
  if(s===1){
   if(j===2)return w===0?(/拆開|拿走/.test(k)?3:0):[0,1,2,0,3,4,4][w];
   if(w<2)return 0;
   if(t.vacant)return h?3:4;
   if(w===2||k==='合計')return 1;
   if(w===4)return 3;
   if(/比差/.test(k))return h?4:2;
   return 2
  }
  if(s===2)return w===6&&k.includes('鏡')?4:[0,1,2,1,3,4,1][w];
  if(w<3)return Number(!!t.seedGrid);
  if(!j&&t.mode.includes('外圈'))return 4;
  return j===3?[2,3,3,4][w-3]:Math.min(4,w-1)
 }
 return {plan,titles,lane,order}
})();
// Each topic has its own difficulty scale. Sort within a source skill before
// introducing a second, more involved one. Never renumber the original rows.
const books68=new WeakMap();
function chapterBook68(s,j,h){
 const rows=library(s,j,h);
 if(books68.has(rows))return books68.get(rows);
 const groups=s===5?null:chapter68.plan(s,j,h)[0].split(' ');
 const lanes=Array.from({length:5},()=>[]),keys=new Map();
 rows.forEach((t,i)=>{
  const lane=s===5?t.lane:chapter68.lane(s,j,h,t,groups);
  let score=t.rank??challengeWeight(t,s,j);
  if(!Number.isFinite(score))score=0;
  if(t.draw)score+=t.model.filter(Boolean).length+t.target.filter((v,k)=>v!==t.model[k]).length*.4+Number(!!t.seedGrid);
  if(s===2&&j<3)score+=Number(t.kind==='找最後面')+Number(t.kind==='補成一對')+Number(t.kind==='走幾步')*2+(t.line.includes(0)?(t.line.length-t.line.indexOf(0))*.2:0);
  if(s===4&&j>=4)score+=Number(/配對|線索|情境|推理/.test(t.kind))*2;
  const key=t.draw?JSON.stringify([t.mode,t.model,t.seedGrid]):JSON.stringify([t.prompt,t.line,t.look,t.photo,t.sequence,t.listen,t.split,t.remove,t.a]);
  keys.set(t.id,key);
  lanes[lane].push({i,t,score})
 });
 for(const pool of lanes)pool.sort((a,b)=>a.t.tier-b.t.tier||a.score-b.score);
 const book={lanes,keys,rows};books68.set(rows,book);return book
}
function window68(pool,w,shift=0){
 // A correct/incorrect streak moves the window by at most one third
 // of a chapter, never an entire chapter or a change of subject.
 const count=Math.min(pool.length,Math.max(10,Math.ceil(pool.length*.32)));
 const start=Math.round((pool.length-count)*Math.max(0,Math.min(6,w+shift/18))/6);
 return pool.slice(start,start+count)
}
function chapterSet68(s,j,h,w,shift=0){
 const book=chapterBook68(s,j,h);
 const sets=book.lanes.map(pool=>{
  if(s!==5)return window68(pool,w,shift).map(o=>o.i);
  const here=pool.filter(o=>o.t.tier===w);return (shift<0?here.slice(0,10):shift>0?here.slice(2):here).map(o=>o.i)
 });
 return [...chapter68.order[w]].map(n=>sets[n])
}
function chapterCount68(s,j,h,w){
 return chapterSet68(s,j,h,w,journal.range().shift).flat().length+(h?bridgeRows(s,j,w).length:0)
}
function nextSet68(s,j,h,stage,turn){
 const w=Math.floor(stage/6),step=stage%6;
 const counting=h&&!s&&j<2?chapter68.order[w].indexOf('4'):-1;
 if(step===5){
  // A five-skill cycle, then the optional cross-subject challenge.
  const index=turn%(h&&counting<0?6:5);
  return index===counting?5:index
 }
 if(step===counting)return turn%4===3?(step+1+Math.floor(turn/4)%4)%5:5;
 if(h&&turn%4===1)return 5;
 // Later chapters ask children to switch strategy more often.
 const every=[7,6,5,5,4,4,3][w];
 if(turn%every===every-1&&(!h||turn%4!==2)){
  const other=(step+1+Math.floor(turn/every)%4)%5;
  return other===counting?5:other
 }
 return step
}
function chapterDeal68(s,j,h,path,stage){
 const w=Math.floor(stage/6),shift=journal.range().shift;
 const focus=boss(stage)?adventure73.focus():nextSet68(s,j,h,stage,b.at);
 if(focus===5)return bridgeDeal(s,j,w);
 // Keep the first turn in the chosen skill and the advanced cross-subject slot.
 if(b.mode==='quest'&&b.at>0&&(b.at%3===2||b.at===3&&path.visits%2===0)&&!(b.at===2&&path.visits%4===0&&path.miss.length)){
  const extra=bank904.pick(s,j,h,w,path,stage);if(extra)return extra
 }
 const {rows,keys}=chapterBook68(s,j,h);
 const band=chapterSet68(s,j,h,w,shift)[focus];
 const allowed=new Set(band);
 const field=h?'advancedDeck':'basicDeck',d=path[field]??={queue:[],recent:[],kind:-1};
 if(d.size!==rows.length||!d.queue.length){
  d.size=rows.length;d.queue=mix(rows.map((_,i)=>i));d.recent=d.recent.filter(i=>i<rows.length)
 }
 const here=new Set(b.recent),seen=new Set([...path.lastSeen,...here]);
 const prompts=new Set([...seen].map(id=>keys.get(id)));
 const fresh=i=>!seen.has(rows[i].id)&&!prompts.has(keys.get(rows[i].id));
 const queue=d.queue.filter(i=>allowed.has(i));
 // Spaced review stays inside the skill being practised.
 let i=b.at===2&&path.visits%4===0?band.find(i=>path.miss.includes(rows[i].id)&&fresh(i)):undefined;
 if(i==null)i=queue.find(i=>fresh(i)&&!d.recent.includes(i)&&rows[i].kind!==d.kind);
 if(i==null)i=queue.find(fresh);
 if(i==null){
  const pool=mix(band);
  d.queue=d.queue.filter(i=>!allowed.has(i)).concat(pool);
  i=pool.find(fresh)??pool.find(i=>!seen.has(rows[i].id))??pool.find(i=>!here.has(rows[i].id));
  if(i==null)i=pool.sort((a,c)=>b.recent.lastIndexOf(rows[a].id)-b.recent.lastIndexOf(rows[c].id))[0]
 }
 const pos=d.queue.indexOf(i);if(pos>=0)d.queue.splice(pos,1);
 d.kind=rows[i].kind;d.recent=[i,...d.recent.slice(0,18)];
 return rows[i].id
}
