'use strict';
// Each form has its own line, and a concrete clue for the child.
const voices=[
 [
 ['咕嚕咕嚕，你聽見水泡了嗎？','聽到泡泡聲，就知道小暴龍快探頭了。'],
 ['聽一聽，看一看，再試一次！','沃特有一雙靈敏的耳朵。碰到新單字，牠會按喇叭再聽一次。'],
 ['水箱裝滿了，跟我去救援！','沃特開著消防車沿河巡邏，找出需要幫忙的夥伴。'],
 ['水波一圈圈，答案一步步！','沃特啟動水系機甲，用一道道水波推開路上的障礙。'],
 ['聽見大家的聲音了，合體！','沃特負責發出合體訊號，帶著小隊一起衝過最後一道瀑布。']
 ],
 [
 ['叩、叩叩！猜猜我是誰？','蛋殼閃了一下，蛋裡的小角正輕輕敲著殼。'],
 ['先找一個線索，再找下一個！','梅透用三隻角輕敲石頭，從不同的聲音找出藏寶的地方。'],
 ['跟著鑽頭轉，找出新通道！','梅透駕駛鑽地機，把擋路的大石頭一塊塊鑽開。'],
 ['鋼輪轉起來，我來開路！','梅透穿上金系機甲，轉動星環鋼輪，清出前進的路。'],
 ['找到接點了，大家合體！','梅透把大家的裝甲扣在一起，讓五龍站得更穩。']
 ],
 [
 ['沙沙沙，葉子在叫我起床！','一片嫩葉從蛋殼旁探出頭。裡面的小腕龍正在伸懶腰。'],
 ['每天學一點，像小芽一樣長大！','伍迪的長脖子能看見樹梢的果子，也能幫朋友找到新線索。'],
 ['抓穩了，慢慢放下來！','伍迪用抓斗車搬開樹枝，還能把高處的寶箱送到地面。'],
 ['小芽醒來吧，把路連起來！','伍迪伸出木系機甲的藤蔓，在兩棵大樹之間搭起一座橋。'],
 ['藤蔓牽好，誰也不掉隊！','伍迪把藤蔓繫在夥伴身上，幫助五龍一起跨過裂谷。']
 ],
 [
 ['咚、咚！我在練習踏步！','石頭花紋的蛋微微搖晃，裡面的小甲龍正用尾巴打拍子。'],
 ['慢慢來，我陪你再試一次！','厄提背著厚厚的甲殼，會停下來等每個夥伴跟上。'],
 ['一鏟一鏟，小心挖出寶物！','厄提開著挖土機，輕輕移開沙土，讓埋住的化石露出來。'],
 ['岩柱升起來，大家靠過來！','厄提的土系機甲能喚出一排岩柱，幫隊友擋住飛石。'],
 ['腳站穩了，合體出發！','厄提穩住五龍的腳步，讓隊伍走過搖晃的石橋。']
 ],
 [
 ['暖呼呼的蛋殼，要裂開囉！','蛋殼上的火苗花紋慢慢亮起，小翼龍準備展開翅膀。'],
 ['換個方向看，說不定就找到了！','法亞在空中繞一圈，從高處找出地面上看不到的小徑。'],
 ['繫好安全帶，我們飛上雲端！','法亞駕駛飛機穿過雲層，找出火山另一邊的降落地點。'],
 ['火羽亮起來，照亮前面的路！','法亞展開火系機甲的雙翼，流星火羽劃過夜空。'],
 ['五對眼睛，一起找方向！','法亞負責空中偵查，帶著合體的夥伴飛回小屋。']
 ]
];
const forForm=(i,n)=>voices[i][n];

function formPreview(i,n){
 const locked=n>maxForm(i);
 if(!locked)return dressed(i,n);
 return dressed(i,n,false,false,false,false).replace('class="dressed','class="mysteryForm dressed')
}
function fusionProgress(){
 const pending=crew.map((c,i)=>S.xp[i]<5?c[1]:null).filter(Boolean);
 return '機甲 '+(crew.length-pending.length)+' / 5　'+(pending.length?'還差'+pending.join('、')+'。':'全員到齊！')
}
function unlockText(i,n){
 if(n===4&&maxForm(i)<4)return '每隻恐龍成長值達 5 點就能合體。<br>'+fusionProgress();

 if(!maxForm(i))return '再通過 '+Math.max(0,i-S.clears)+' 關，讓'+crew[i][1]+'孵化。';
 if(!n)return '已孵化，選擇右邊的夥伴就能出動。';
 if(n>maxForm(i))return '再拿 '+((n===2?2:5)-S.xp[i])+' 點成長值就能解鎖。每次通關可得 1 點。';
 return [null,'', '搭乘載具，多 1 顆心。','機甲多 1 顆心，每次攻擊再加 2 點。','合體多 1 顆心，每次攻擊再加 6 點。'][n]
}
let candidate,stepChoice,worldChoice;
function team(i=S.hero,n=i===S.hero?S.form:Math.min(1,maxForm(i))){
 candidate={i,n};
 const c=crew[i],f=maxForm(i),available=n>0&&n<=f,[line,intro]=forForm(i,n);
 const heads=crew.map((r,k)=>action('pet',art(k,maxForm(k)?1:0)+r[1],k,k===i?'selected':'')).join('');
 const forms=[0,1,2,3,4].map(k=>`<button class="form ${n===k?'selected':''}" data-act="form" data-i="${k}" aria-pressed="${n===k}">${formPreview(i,k)}${formName(i,k)}<small>${!k&&f?'已孵化':k>f||!k?icon('lock'):S.hero===i&&S.form===k?'出動中':n===k?'已選擇':'可選'}</small></button>`).join('');
 const introBox=`<div class="bio">${formPreview(i,n)}<div><b>${n===4?'五龍王 · '+c[1]+'帶隊':c[1]+' '+c[2]+' · '+c[3]+'系'+formName(i,n)}</b><strong>「${line}」</strong><span>${intro}</span></div></div>`;
 const equipped=n>=1&&worn(specialty(i,n))?'<br>已穿戴 '+special(i,n).title+' · '+special(i,n).desc:'';
 const skill=n?'天生 · '+skills[i]+' · '+bonusText(i,innate[i][n])+'<br>':'';
 const info='<p class="perk">'+skill+(n===4&&f<4?'':'成長值 '+S.xp[i]+'　')+unlockText(i,n)+equipped+'</p>';
 const buttons=available?action('deploy','選擇出動',i,'primary'):action('petBack',f?'選回已解鎖形態':'選回目前夥伴');
 panel('恐龍小隊',`<div class="tabs pets">${heads}</div>${introBox}<div class="forms">${forms}</div>${info}<div class="bottomActions">${action('close','取消')}${buttons}</div>`)
}
function approveDeploy(){
 const {i,n}=candidate;
 if(!n||n>maxForm(i))return;
 S.hero=i;H=crew[i];S.form=n;save();home();notice((n===4?'五龍王':H[1]+' · '+formName(i,n))+'已出動！')
}
function mapPanel(w=Math.floor(track.stage/6),step=Math.min(track.stage,w*6+5)){
 worldChoice=w;stepChoice=step;
 const unlocked=step>=w*6&&step<=track.stage&&step<w*6+6;
 const regions=worlds.map((r,i)=>action('world',i+1,i,w===i?'selected':'')).join('');
 const story=subject?['找回散落在草原上的探險日記。','跟伍迪穿過大樹迷宮，找出發光的葉子。','和沃特解開瀑布後的祕密。','跟厄提一起尋找藏在峽谷裡的寶物。','和梅透一起點亮礦坑深處的水晶。','搭上法亞的飛機，飛越熔岩。','集結五行小隊，找回最後的故事頁！'][w]:missions[w];
 const rows=Array.from({length:6},(_,i)=>{
 const n=w*6+i;
 return `<button class="action ${n===step?'selected':''}" aria-pressed="${n===step}" data-act="chooseStage" data-i="${n}" ${n>track.stage?'disabled':''}>${w+1}-${i+1}${i===5?' 首領':''}<small>${n>track.stage?icon('lock'):starRow(track.stars[n]||0)}</small></button>`
 }).join('');
 const stats=enemyStats(step,g,S.hard,subject===3);
 const threat=boss(step)?bossArts[w].name+' · '+bossArts[w].hint:'體力 '+stats.hp+' · 答錯最多扣 '+stats.attack+' 點';
 const status=unlocked?(boss(step)?threat:story):'先通過前一區的首領關，就能來這裡。';
 const go=unlocked?action('launch','出發冒險','','primary depart'):action('goLatest','回到可玩關卡','','primary');
 panel('冒險地圖',action('grades',icon('grade')+' 年級　'+grades[g]+' '+icon('down'),'','mapGrade')+tabs('subject',subject)+`<p class="course">${S.hard?challenges[subject][g]:pathways[subject][g]} · 本關題池 ${trailPool(subject,g,S.hard,step).length+(S.hard?bridgeRows(subject,g,w).length:0)} 題<br>已通過 ${Object.keys(track.stars).length} / 42 關　${icon('star')}${Object.values(track.stars).reduce((a,c)=>a+c,0)} / 126</p><div class="tabs">${regions}</div><div class="land" style="background-image:url(${worlds[w][1]}.webp)">${worlds[w][0]}</div><p class="mission" role="status">${status}${S.hard?"<br>跨科任務 · "+bridges[subject]:""}</p><div class="stages">${rows}</div><div class="bottomActions launchRow">${S.hard?'<strong class="bonus" role="status">進階跨科挑戰 · 2 倍金幣</strong>':''}${action('hard',S.hard?'進階模式':'一般模式','',S.hard?'expert':'standard')}${go}</div>`);
 const mode=pop.querySelector('[data-act=hard]');mode.setAttribute('aria-pressed',S.hard);mode.title='點一下切換難度'
}
function gradesPanel(choice=g){
 const rows=grades.map((n,i)=>action('pickGrade',n+'<small>'+pathways[subject][i]+'</small>',i,i===choice?'selected':'')).join('');
 panel('選擇學習年級','<p>每個年級各自存檔。選好後按「確定年級」。</p><div class="grid">'+rows+'</div><div class="bottomActions">'+action('map','取消')+action('switch','確定年級',choice,'primary')+'</div>')
}
const exitNames={home:'回到小屋',map:'打開冒險地圖',shop:'前往商店',review:'打開複習本',family:'切換小孩檔案'};
function requestExit(a){
 panel('要離開這一關嗎？','<div class="result exitBox">'+art(S.hero,1)+'<p>離開後，這一場要重新開始。<br>還沒結算的 '+b.money+' 枚金幣也不會留下。</p></div><div class="bottomActions">'+action('close','繼續挑戰','','primary')+action('leave',exitNames[a],a)+'</div>');
 pop.querySelector('.bottomActions [data-act=close]')?.focus()
}
function leaveTo(a){
 home();
 if(a==='map')mapPanel();
 if(a==='shop')shop();
 if(a==='review')review();
 if(a==='family')familyPanel()
}
