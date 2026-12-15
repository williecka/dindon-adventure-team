'use strict';
const grades=['中班','大班','小一','小二','小三','小四','小五','小六'];
const goals=['聽單字，找出正確的圖案','聽單字、看圖認字與辨認字首','日常名詞、圖文配對與字首','拼字、數字、顏色與生活用語','日常動詞、冠詞與 be 動詞','現在式、介系詞與現在進行式','過去式、比較級與生活對話','未來式、連接詞與短文理解'];
const extras=[
'',
'',
'red紅色 blue藍色 green綠色 yellow黃色 black黑色 white白色 one一 two二 three三 four四 five五 six六 seven七 eight八 nine九 ten十 big大的 small小的 happy開心的 sad傷心的',
'morning早晨 afternoon下午 evening傍晚 night夜晚 father爸爸 mother媽媽 sister姊妹 brother兄弟 family家庭 teacher老師 student學生 school學校 friend朋友 class班級 desk書桌 ruler尺 eraser橡皮擦 bag袋子 eleven十一 twelve十二 thirteen十三 fourteen十四 fifteen十五 twenty二十 pink粉紅色 purple紫色 brown棕色 gray灰色 tall高的 short短的',
'read閱讀 write書寫 jump跳躍 swim游泳 speak說話 listen聆聽 run跑步 dance跳舞 sing唱歌 sleep睡覺 walk走路 play玩耍 open打開 close關閉 drink喝 eat吃 draw畫圖 wash清洗 help幫助 study研讀 hungry餓的 thirsty口渴的 tired疲倦的 angry生氣的 cold冷的 hot熱的 sunny晴朗的 rainy下雨的 cloudy多雲的 windy有風的',
'Monday星期一 Tuesday星期二 Wednesday星期三 Thursday星期四 Friday星期五 Saturday星期六 Sunday星期日 weekend週末 breakfast早餐 lunch午餐 dinner晚餐 kitchen廚房 bathroom浴室 bedroom臥室 garden花園 library圖書館 museum博物館 park公園 market市場 hospital醫院 station車站 between在兩者之間 behind在後面 under在下方 near在附近 inside在裡面 outside在外面 busy忙碌的 early早的 late遲的',
'yesterday昨天 today今天 tomorrow明天 spring春天 summer夏天 autumn秋天 winter冬天 season季節 weather天氣 vacation假期 country國家 village村莊 city城市 island島嶼 river河流 forest森林 beach海灘 ocean海洋 waterfall瀑布 desert沙漠 strong強壯的 slow緩慢的 fast快速的 heavy沉重的 light輕的 expensive昂貴的 cheap便宜的 dangerous危險的 safe安全的 beautiful美麗的',
'adventure冒險 journey旅程 treasure寶藏 explorer探險家 rescue救援 protect保護 discover發現 collect收集 return返回 prepare準備 remember記得 forget忘記 practice練習 decide決定 invite邀請 arrive抵達 explain解釋 improve改善 environment環境 energy能量 recycle回收利用 pollution汙染 healthy健康的 important重要的 difficult困難的 different不同的 together一起 carefully小心地 usually通常 sometimes有時候 because因為 although雖然 before在之前 after在之後 during在期間 enough足夠的 through穿過 across橫越 without沒有 until直到'
].map(s=>s?s.split(' ').map(v=>v.match(/^([a-zA-Z]+)(.+)$/).slice(1)):[]);
const drills=[[],[],[],[
'I ___ Wato.|am|is|are|主詞 I 搭配 am。',
'You ___ my friend.|are|is|am|You 搭配 are。',
'Good ___! It is 8 a.m.|morning|night|evening|a.m. 是上午，早安說 Good morning。',
'How are you?|I am fine.|I am six.|It is red.|How are you? 是問候對方。',
'What color is the sun in this picture? ☀️|Yellow|Purple|Black|圖中的太陽是黃色的。',
'What is your name?|I am May.|I am happy.|It is ten.|name 表示名字。',
'One and two make ___.|three|four|five|一加二等於三。',
'How old are you?|I am eight.|I am Tom.|I am fine.|How old 詢問年齡。'
],[
'She ___ a teacher.|is|are|am|She 是第三人稱單數，用 is。',
'They ___ my friends.|are|am|is|They 是複數，用 are。',
'I see ___ elephant.|an|a|two|elephant 以母音起頭，用 an。',
'It is ___ sunny day.|a|an|two|sunny 以子音開頭，用 a。',
'___ is my pencil? On the desk.|Where|Who|What color|詢問地點用 Where。',
'___ is he? My brother.|Who|Where|How many|問人的身分用 Who。',
'How many ___ are there?|apples|apple|an apple|How many 後面要用複數名詞。',
'Can you ___ a song?|sing|sings|singing|can 後面接原形動詞。',
'My dad ___ a blue car.|has|have|having|爸爸是第三人稱單數，用 has。',
'These ___ my books.|are|is|am|These 指好幾個，用 are。',
'I am thirsty. I want some ___.|water|chairs|hats|thirsty 表示口渴。',
'We ___ to school every day.|go|goes|going|主詞 we 搭配原形動詞 go。'
],[
'He ___ milk every morning.|drinks|drink|drinking|主詞 he，現在簡單式動詞加 s。',
'Look! The ducks ___ swimming.|are|is|am|複數 ducks 搭配 are swimming。',
'Does she ___ cats?|like|likes|liking|Does 後的動詞用原形。',
'We go to school ___ Monday.|on|at|in|星期幾前用 on。',
'The class starts ___ eight o’clock.|at|in|on|明確時刻前用 at。',
'My birthday is ___ May.|in|on|at|月份前用 in。',
'Tom is ___ a bike now.|riding|ride|rides|正在騎車用 is riding。',
'There ___ two plates on the table.|are|is|am|two plates 是複數。',
'___ do you get up? At seven.|What time|How many|What color|回答是時刻，用 What time。',
'My sister ___ play tennis.|does not|do not|is not|第三人稱單數用 does not 加原形。',
'We use our eyes to ___.|see|hear|smell|eyes 是眼睛，用來看。',
'Where can I borrow a book?|At the library.|At the zoo.|At the pool.|borrow a book 是借書，去圖書館。'
],[
'We ___ to the beach yesterday.|went|go|going|yesterday 指過去，go 的過去式是 went。',
'She ___ a cake last night.|made|makes|making|make 的過去式是 made。',
'Did you ___ the movie?|see|saw|seeing|助動詞 did 後面接原形。',
'An elephant is ___ than a cat.|heavier|heavy|heaviest|than 表示比較，heavy 改成 heavier。',
'I am taller ___ my brother.|than|then|that|比較兩者時用 than。',
'There ___ a storm last week.|was|is|were|a storm 是單數，過去式用 was。',
'How much is this bag?|It is ten dollars.|It is ten years old.|There are ten.|How much 在這裡問價格。',
'___ do you swim? Twice a week.|How often|How much|How long|問頻率用 How often。',
'It was raining, ___ we stayed inside.|so|because|or|下雨是原因，so 引出結果。',
'I ___ breakfast at seven yesterday.|ate|eat|eats|eat 的過去式是 ate。',
'They ___ at home last Sunday.|were|was|are|主詞 they 的過去式用 were。',
'Which is the ___ animal of the three?|fastest|faster|fast|三者中最快，用最高級 fastest。',
'It is cold outside. What should I wear?|A coat.|A swimsuit.|Sandals.|coat 是保暖外套。',
'The train leaves at nine. It is 8:50. How long until it leaves?|Ten minutes.|Fifty minutes.|One hour.|從八點五十到九點還有十分鐘。'
],[
'We will ___ the island tomorrow.|explore|explored|exploring|will 後面接原形動詞。',
'If it rains tomorrow, we ___ at home.|will stay|stayed|staying|條件句用現在式，結果用 will 加原形。',
'I stayed home ___ I was sick.|because|so|but|because 後面接原因。',
'___ he was tired, he finished the race.|Although|Because of|During|Although 表示雖然，引出轉折。',
'They are going to ___ a picnic.|have|had|having|be going to 後接原形。',
'We should ___ less plastic.|use|used|using|should 後面用原形。',
'Please speak ___. The baby is asleep.|quietly|quiet|loudly|修飾 speak 用副詞，寶寶在睡覺要輕聲。',
'This is the ___ book I have ever read.|most interesting|more interesting|interest|the 和 ever 提示用最高級。',
'I have lived here ___ 2020.|since|for|during|since 後面接起始時間。',
'Both Tom and Sue ___ ready.|are|is|am|Both A and B 是複數。',
'Wato missed the bus, so he walked to school. How did he get there?|On foot.|By bus.|By train.|walked 表示步行，等於 on foot。',
'Faya left at two and arrived at half past three. How long was the trip?|90 minutes.|30 minutes.|Two hours.|兩點到三點半是一個半小時。',
'Meto lent his map to Wudi. Who borrowed the map?|Wudi|Meto|Erti|lend 是借出，borrow 是借入。',
'Erti planted five trees. Two died. Then he planted four more. How many are alive?|Seven|Nine|Eleven|五棵減兩棵，再加四棵。',
'The museum is closed on Mondays. Today is Sunday. Can we visit tomorrow?|No, it will be closed.|Yes, it opens at noon.|Yes, it is Sunday.|星期日的明天是星期一，博物館休館。',
'Wudi brings a bottle so he can refill it. What does this help reduce?|Plastic waste.|Clean water.|Fresh air.|重複使用水瓶能減少塑膠垃圾。'
]].map(g=>g.map(d=>d.split('|')));

