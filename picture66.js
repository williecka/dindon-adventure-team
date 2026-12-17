'use strict';
// Match the illustrated unit, including the pair of cherries and the bunch of bananas.
// Adapt text only after resolving the saved ID. Do not change draws, ranks or choices.
const units66={
 本:'書',朵:'花',支:'鉛筆 牙刷',串:'香蕉 葡萄',對:'櫻桃',片:'西瓜',塊:'椰子',
 匹:'馬 斑馬',頭:'乳牛 大象 豬',條:'魚 海豚 鯨魚 長褲',隻:'貓 狗 兔子 青蛙 鴨子 長頸鹿 烏龜 松鼠 貓熊 老虎 獅子 山羊 綿羊 蝸牛 蝴蝶 企鵝 蜜蜂 老鼠 猴子 螃蟹 狐狸 熊 鸚鵡 鳥 章魚 襪子',
 顆:'球 蘋果 橘子 桃子 梨子 芒果 鳳梨 草莓 檸檬 星星',輛:'公車 汽車 卡車',列:'火車',艘:'小船',架:'飛機 電子琴',把:'雨傘 湯匙 鑰匙 吉他 小提琴 椅子',扇:'門 窗戶',面:'鼓',張:'床',套:'洋裝',輪:'月亮',台:'機器人',座:'時鐘',個:'杯子 風箏 盤子 碗 娃娃 瓶子 小號 沙發 太陽 提籃 背包'
};
const classifiers66=Object.fromEntries(Object.entries(units66).flatMap(([unit,list])=>list.split(' ').map(n=>[n,unit])));
function pictured66(t){
 if(!t.prompt)return t;
 const {line,kind,split,look}=t,answer=+t.a;
 let p=t.prompt,why=t.why,listen,reply;
 const name=id=>namesForPics[id-1],unit=id=>classifiers66[name(id)],noun=id=>unit(id)+name(id);
 const howMany=id=>'有幾'+noun(id)+'？';
 const say=(id,n)=>'有 '+n+' '+noun(id)+'。';
 const times=id=>line.filter(i=>i===id).length;
 const set=(prompt,reason,voice)=>{
  p=prompt;why=reason;listen=voice||[p];reply=[why]
 };
 if(line){
  const x=look||line.find(Boolean),what=name(x),u=unit(x),n=times(x),counted=say(x,n);
  if(t.topic?.endsWith('圖卡點數')){
   // Keep the English target hidden in the audio until feedback.
   const words=t.listen.slice(1),plus=kind==='多一張',both=words.length>1;
   const cue=both?'聽英文。這兩種圖案合起來有幾個？':plus?'聽英文。再加一個相同的圖案，共有幾個？':'聽英文。這個圖案出現幾次？';
   const ids=words.map(w=>cards.findIndex(c=>c[0]===w)+1);
   const info=ids.map(i=>name(i)+'出現 '+times(i)+' 次。');
   set(cue+' '+words.join(' · '),info.join('')+(both?'合起來有 '+answer+' 個圖案。':plus?'再加一個，共有 '+answer+' 個。':''),[cue,...words]);
   reply=words.flatMap((w,i)=>[w,info[i]]).concat(both||plus?['共有 '+answer+' 個圖案。']:[])
  }else if(['點數','配對點數'].includes(kind)){
   if(p.includes('星星'))set('每個圖案配一顆星，要幾顆星？','有 '+n+' 個圖案，要 '+n+' 顆星。');
   else set('數一數，'+howMany(x),counted)
  }else if(['分類觀察','找同類'].includes(kind)){
   if(p.includes('貼'))set('每'+u+what+'貼一顆星，要幾顆星？',counted+'要 '+n+' 顆星。');
   else if(p.startsWith('不是'))set('除了'+what+'，其他動物有幾隻？','不算'+what+'，還有 '+answer+' 隻動物。');
   else if(answer!==n)set(what+(answer>n?'又來一':'走了一')+u+'，現在有幾'+u+'？','原本有 '+n+' '+u+'，現在有 '+answer+' '+u+'。');
   else set('數一數，'+howMany(x),counted)
  }else if(kind==='看圖增減'){
   const change=answer-n;
   set(change?(change<0?'拿走 ':'又放了 ')+Math.abs(change)+' '+noun(x)+'，現在有幾'+u+'？':howMany(x),change?'原本有 '+n+' '+u+'。'+n+(change<0?' − ':' ＋ ')+Math.abs(change)+' ＝ '+answer+'。':counted)
  }else if(kind==='分類計算'){
   const star=p.match(/配 (\d+) 顆星/);
   if(star){
    const target=line.find(i=>p==='每張'+name(i)+'圖卡配 '+star[1]+' 顆星。共要幾顆星？');
    if(target)set('每個'+name(target)+'圖案配 '+star[1]+' 顆星，共幾顆？',name(target)+'圖案有 '+times(target)+' 個。'+star[1]+' × '+times(target)+' ＝ '+answer+'。')
   }else if(p.includes('合計')){
    const pair=[...new Set(line)].filter(i=>p.includes(name(i)));
    set(p.replace('的圖卡合計有幾張','的圖案共有幾個'),pair.map(i=>name(i)+'圖案有 '+times(i)+' 個。').join('')+'共有 '+answer+' 個。')
   }else{
    const target=line.find(i=>p==='有幾張'+name(i)+'圖卡？');
    if(target)set(howMany(target),say(target,answer))
   }
  }else if(['分成兩組','合起來看','合計','合併配對','較多','較少','一一配對比差','配對比差','湊成一組','補空格'].includes(kind)){
   if(t.vacant)set('每格放一個圖案，還有幾格是空的？','有 '+line.length+' 格，放了 '+n+' 個，還有 '+answer+' 格。');
   else if(t.remove)set('打叉的'+what+'拿走了，還剩幾'+u+'？','原本有 '+n+' '+u+'，拿走 '+t.remove+' '+u+'，剩下 '+answer+' '+u+'。');
   else if(kind==='合併配對')set(p.includes('星')?'每個圖案配一顆星，要幾顆星？':'拿走一個圖案，還剩幾個？',p.includes('星')?'有 '+answer+' 個圖案，要 '+answer+' 顆星。':'原有 '+line.length+' 個，拿走一個，還有 '+answer+' 個。');
   else if(kind.includes('比差'))set('上下兩排一個配一個，還多幾個圖案？','上排有 '+split+' 個，下排有 '+(line.length-split)+' 個，多 '+answer+' 個。');
   else if(kind==='較多'||kind==='較少')set('圖案比較'+kind[1]+'的那邊有幾個？','左邊有 '+split+' 個，右邊有 '+(line.length-split)+' 個。');
   else set((t.stack?'上下兩排':'左右兩邊')+'合起來有幾個圖案？',split+' 個加 '+(line.length-split)+' 個，共有 '+answer+' 個。')
  }
  else if(kind==='補好再數'||kind==='照鏡子再數'){
   const target=line.find(i=>i&&why.startsWith('問號放'+name(i)+'，'));
   if(target)set(p.split('。')[0]+'。補好後，問號裡的圖案出現幾次？','問號放'+name(target)+'。這個圖案出現 '+answer+' 次。')
  }else if(kind==='找落單'||kind==='補成一對'){
   set(kind==='找落單'?'一樣的圖案配成一對，誰沒有伴？':'要讓相同的圖案都有伴，還少什麼？',t.a+'只出現一次，還少一個相同的圖案。')
  }else if(p.includes('張')){
   const rewrite=s=>s.replaceAll('問號放哪張','問號要放什麼').replaceAll('緊接著哪張','緊接著什麼').replaceAll('旗子那張','旗子旁的第一格').replaceAll('張','格');
   set(rewrite(p),rewrite(why))
  }
 }else if(t.sequence&&/張|圖卡/.test(p+why)){
  const rewrite=s=>s.replaceAll('是哪張','是什麼圖案').replaceAll('圖卡','圖案').replaceAll('張','個');
  p=rewrite(p);why=rewrite(why)
 }else if(t.choicePics&&p.includes('哪一張')){
  const rewrite=s=>s.replaceAll('是哪一張','是哪個圖案').replaceAll('哪一張的英文','哪個圖案的英文');
  p=rewrite(p);listen=t.listen?.map(rewrite)
 }else if(['依條件推理','定位組內位置'].includes(kind)&&p.includes('張')&&!p.includes('卡')){
  p='色卡按'+p.replace('什麼色','什麼顏色'); 
 }else if(kind==='分數'&&p.startsWith('一張餅')){
  p=p.replace('一張餅','一個圓餅').replace('，拿了幾張餅','，是幾個圓餅').replace('幾張餅','幾個圓餅');why=why.replaceAll('張','個')
 }
 if(kind==='排除再辨認'&&t.listen)listen=['先跳過',t.listen[1],...(listen||t.listen).slice(2)];
 if(p===t.prompt&&why===t.why&&!listen)return t;
 const out={...t,prompt:p,why,look:line?null:look,topic:p,voice:p,full:p+' '+t.a};
 if(t.label?.includes('圖卡'))out.label=t.label.replaceAll('圖卡','圖案');
 if(line&&t.kind==='多一張')out.kind='多一個';
 if(t.kind==='求總張數')out.kind='求總數';
 if(line&&/第|問號|一樣的圖案|同的圖案|補好後|旗子|往前|往後|緊接著|一直排|交換/.test(p))out.tiles66=true;
 if(listen)out.listen=listen;
 if(reply)out.reply=reply;
 return out
}
