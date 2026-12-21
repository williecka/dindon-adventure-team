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
function unlockText(i,n){
 if(!maxForm(i))return '再通過 '+Math.max(0,i-S.clears)+' 關，讓'+crew[i][1]+'孵化。';
 if(!n)return '已孵化，選擇右邊的夥伴就能出動。';
 if(n>maxForm(i))return requirement(i,n);
 return '體力 '+lifeAt(i,n)+' · 基本攻擊 '+baseAt(i,n)+' 點。';
}
let candidate,stepChoice,worldChoice;
function team(i=S.hero,n=i===S.hero?S.form:Math.min(1,maxForm(i))){
 candidate={i,n};
 const c=crew[i],f=maxForm(i),available=n>0&&n<=f,[line,intro]=forForm(i,n);
 const heads=crew.map((r,k)=>action('pet',art(k,maxForm(k)?1:0)+r[1],k,k===i?'selected':'')).join('');
 const forms=[0,1,2,3,4].map(k=>`<button class="form ${n===k?'selected':''}" data-act="form" data-i="${k}" aria-pressed="${n===k}">${formPreview(i,k)}${formName(i,k)}<small>${!k&&f?'已孵化':k>f||!k?icon('lock'):S.hero===i&&S.form===k?'出動中':n===k?'已選擇':'可選'}</small></button>`).join('');
 const introBox=`<div class="bio">${formPreview(i,n)}<div><b>${n===4?'五龍王 · '+c[1]+'帶隊':c[1]+' '+c[2]+' · '+c[3]+'系'+formName(i,n)}</b><strong>「${line}」</strong><span>${intro}</span></div></div>`;
 const equipped=n>=1&&worn(specialty(i,n))?'<br>已穿戴 '+special(i,n).title+' · '+special(i,n).desc:'';
 const skill=n?'招式 · '+moveName(i,n,worn(specialty(i,n)))+' · '+bonusText(i,innate[i][n])+'<br>':'';
 const info=action('vDino','預覽招式',i,'mini73')+'<p class="perk">'+skill+(f?'Lv.'+level(i)+' · 累積 '+S.xp[i]+' 勝<br>':'')+unlockText(i,n)+equipped+'</p>';
 const buttons=(f?action('growHero','去升級進化',i,available?'':'primary'):'')+(available?action('deploy','確認出動',i,'primary'):action('petBack',f?'選回夥伴':'選回目前夥伴'));
 panel('冒險小隊',`<div class="tabs pets">${heads}</div>${introBox}<div class="forms">${forms}</div>${info}<div class="bottomActions">${buttons}</div>`)
}
function approveDeploy(){
 const {i,n}=candidate;
 if(!n||n>maxForm(i))return;
 S.hero=i;H=crew[i];S.form=n;save();home();notice((n===4?'五龍王':H[1]+' · '+formName(i,n))+'已出動！');partnerVoice76.say(houseId(),2)
}
function mapPanel(w=Math.floor(track.stage/6),step=Math.min(track.stage,w*6+5)){
 worldChoice=w;stepChoice=step;
 const topics=chapter68.titles(subject,g,S.hard,w);
 const unlocked=step>=w*6&&step<=track.stage&&step<w*6+6;
 const regions=worlds.map((r,i)=>action('world',i+1,i,w===i?'selected':'')).join('');
 const story=subject?['找回散落在草原上的探險日記。','跟伍迪穿過大樹迷宮，找出發光的葉子。','和沃特解開瀑布後的祕密。','跟厄提一起尋找藏在峽谷裡的寶物。','和梅透一起點亮礦坑深處的水晶。','搭上法亞的飛機，飛越熔岩。','集結五行小隊，找回最後的故事頁！'][w]:missions[w];
 const rows=Array.from({length:6},(_,i)=>{
 const n=w*6+i;
 return `<button class="action ${n===step?'selected':''}" aria-pressed="${n===step}" data-act="chooseStage" data-i="${n}" ${n>track.stage?'disabled':''}>${w+1}-${i+1}${i===5?' 首領':''}<span class="skill68">${topics[i]}</span><small>${n>track.stage?icon('lock'):starRow(track.stars[n]||0)}</small></button>`
 }).join('');
 const status=subject===5&&unlocked&&!boss(step)?(g<2?'從綠點開始，沿著紅線一筆一筆描。':'寫出黃色標出的部分，按「筆順」可看示範。') :unlocked?(boss(step)?bossArts[w].hint:S.album[step]?wilds[step][0]+' · '+wilds[step][1]:story):'先通過前面的關卡，就能來這裡。';
 const go=unlocked?action('launch','出發冒險','','primary depart'):action('goLatest','回到可玩關卡','','primary');
 panel('冒險地圖','<div class="mapTop58">'+action('grades',icon('grade')+' '+grades[g]+' '+icon('down'),'','mapGrade').replace('<button','<button aria-label="選擇年級，目前是'+grades[g]+'"')+`<p class="course">第 ${w+1} 章 · ${unlocked?topics[step%6]:"五種練習"}<br>過關 ${Object.keys(track.stars).length}/42　${icon('star')}${Object.values(track.stars).reduce((a,c)=>a+c,0)}/126</p><button class="read81" data-act="readMap81" aria-label="聽關卡說明">${icon('sound')}</button></div>${tabs('subject',subject)}<div class="tabs">${regions}</div><div class="land" style="background-image:url(${worlds[w][1]}.webp)">${worlds[w][0]}</div><div class="tools81">${action('gentle81',S.gentle81?'戰鬥・輕鬆':'戰鬥・標準','',S.gentle81?'selected':'')}${subject===5?action('free81','自由練字本'):'<small>調整怪物的體力和攻擊</small>'}</div><p class="mission" role="status">${status}${S.hard?"<br>跨科任務 · "+bridges[subject]:""}</p>${unlocked&&boss(step)?adventure73.stamps(step):''}<div class="stages">${rows}</div><div class="bottomActions launchRow">${S.hard?'<strong class="bonus" role="status">進階跨科挑戰 · 2 倍金幣</strong>':''}${action('hard',S.hard?'進階模式':'一般模式','',S.hard?'expert':'standard')}${go}</div>`);
 const mode=pop.querySelector('[data-act=hard]');mode.setAttribute('aria-pressed',S.hard);mode.title='點一下切換難度'
}
function gradesPanel(choice=g){
 const rows=grades.map((n,i)=>action('pickGrade',n+'<small>'+chapter68.titles(subject,i,S.hard,0).slice(0,3).join('、')+'等'+'</small>',i,i===choice?'selected':'')).join('');
 panel('選擇學習年級','<p>每個年級各自存檔。選好後按「確定年級」。<br><a href="curriculum.html?v=81&amp;g='+choice+'&amp;s='+subject+'" target="_blank" rel="noopener">家長看這裡・各年級學什麼？</a></p><div class="grid">'+rows+'</div><div class="bottomActions">'+action('map','取消')+action('switch','確定年級',choice,'primary')+'</div>')
}
const exitNames={home:'回到小屋',map:'打開冒險地圖',shop:'前往商店',review:'打開複習本',family:'切換小孩檔案'};
function requestExit(a){
 panel('要離開這一關嗎？','<div class="result exitBox">'+art(S.hero,1)+'<p>離開後，這一場要重新開始。<br>還沒結算的 '+b.money+' 枚金幣也不會留下。</p></div><div class="bottomActions">'+action('close','繼續挑戰','','primary')+action('leave',exitNames[a],a)+'</div>');
 pop.querySelector('.bottomActions [data-act=close]')?.focus()
}
function leaveTo(a){
 if(b&&!b.finished&&b.mode==='quest')insight73.record(3);
 home();
 if(a==='map')mapPanel();
 if(a==='shop')shop();
 if(a==='review')review();
 if(a==='family')familyPanel()
}
