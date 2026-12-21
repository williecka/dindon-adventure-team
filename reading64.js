'use strict';
// Lower-primary prompts, option labels and answer explanations. Keep the stored question IDs unchanged.
function junior64(j=g){return j===2||j===3}
function number64(n){
 const digits='零一二三四五六七八九';
 if(n<10)return digits[n];
 if(n>=1000)return String(n);
 if(n>=100){
  const rest=n%100;
  return digits[Math.floor(n/100)]+'百'+(!rest?'':(rest<10?'零':rest<20?'一':'')+number64(rest))
 }
 return (n>=20?digits[Math.floor(n/10)]:'')+'十'+(n%10?digits[n%10]:'')
}
function spoken64(value){
 return String(value).trim()
  .replace(/\s+/g,'').replace(/(^|[^0-9第.])2\s*(輛|架|列|輪|座|把|匹|頭|串|對|片|塊|隻|條|個|顆|朵|張|輪|本|支|枚|人|台|格|天|組|次|袋|盒|杯|元)/g,'$1兩$2')
  .replace(/([＋−×÷＝]\s*)？$/,'$1多少？')
  .replace(/([、])？/g,'$1空格').replace(/？、/g,'空格、')
  .replaceAll('□','空格').replaceAll('×','乘以').replaceAll('÷','除以').replaceAll('＝','等於').replaceAll('＋','加').replaceAll('−','減')
  .replace(/(一張一張|點|再)數(?!字|量|學)/g,'$1鼠')
  .replace(/(往前|往後|從前|從後|開始|接著|一個一個)數(?!字|量|學)/g,'$1鼠').replaceAll('數一數','鼠一鼠')
  .replace(/([↑→↓←])/g,(_,v)=>'向'+'上右下左'['↑→↓←'.indexOf(v)])
  .replace(/[「」]/g,'').replace(/\s+/g,'')
}
function chunks64(text){
 return String(text||'').split(/([A-Za-z]+(?:[ '-][a-zA-Z]+)*)/).map(t=>t.trim()).filter(v=>/[a-zA-Z0-9\u3400-\u9fff]/.test(v))
}
function explanation64(t){
 return t.explain||(t.word&&t.a===t.word?t.zhWord:t.word&&t.a===t.zhWord?t.word:t.why)||''
}
function prepare64(t,j){
 if(j>3||j<2&&t.listen)return t;
 const v={...t};
 const star=t.prompt?.match(/^每張(.+?)(?:圖)?卡配 (\d+) 顆星/);
 if(star&&t.line)v.why=star[1]+'圖卡有 '+(+t.a/+star[2])+' 張。'+star[2]+' × '+(+t.a/+star[2])+' ＝ '+t.a+'。';
 if(t.draw){
  const mode=t.mode.split('・').at(-1);
  const cue=artHints63[mode]||({'補成中心對稱':'轉半圈以後要長得一樣。','左右鏡像':'像照鏡子一樣，把左右對調。','上下鏡像':'把整張圖上下翻面。'})[mode]||t.mode;
  v.listen=[cue,...(t.seedGrid?['找出不一樣的格子，點一下改好。']:[]),'畫好按勾勾。'];
 }else if(!v.listen){
  v.listen=chunks64(t.zh?t.prompt:t.voice||t.prompt);
  if(!v.listen.length)v.listen=[t.label||'請看圖片，選出答案。']
 }
 return v
}
function response64(t,ok,revived=false){
 const start=revived?['滿血復活！']:[];
 if(t.draw)return start.concat([ok?'畫對了！':'看看橘色格子。',ok?t.tip:t.why].filter(Boolean));
 const why=explanation64(t),target=describe(t.a);
 const answer=why.startsWith(target+' 是')||why.startsWith(target+'是')?[]:chunks64(target);
 return start.concat([ok?'答對了！':'再試一次，答案是。'],answer,chunks64(why))
}
// Spoken clips use complete short prompts. Only variable numbers and long templates are segmented.
function pieces64(text){
 const input=spoken64(text);
 if(/^[a-z]/i.test(input))return [text.length===1?text.toUpperCase():text];
 if(/^\d+$/.test(input))return [number64(+input)];
 // Overrides stay separate from previously cached sound banks.
 if(Object.hasOwn(clipIndex64,'tw:'+text))return ['tw:'+text];
 if(taiwanClips[text]||Object.hasOwn(clipIndex64,text))return [text];
 return input.split(/[，。、？！；：・·]|(\d+)/).filter(Boolean).map(s=>/^\d+$/.test(s)?number64(+s):s).map(k=>Object.hasOwn(clipIndex64,'tw:'+k)?'tw:'+k:k)
}
function option64(c,i){
 return {text:describe(String(c)),index:i}
}
function recital64(t,active=true){
 const script=t.listen.slice();
 if(!t.draw&&g<=3)script.push(...t.choices.map((c,i)=>option64(c,active?i:-1)));
 return script
}
const loaded64=new Map();
function clips64(keys){
 return Promise.all([...new Set(keys.filter(k=>!taiwanClips[k]&&Object.hasOwn(clipIndex64,k)).map(k=>clipIndex64[k]))].map(n=>{
  if(!loaded64.has(n))loaded64.set(n,new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=(typeof n==='string'?(n.startsWith('v6')?'voice66_':n.startsWith('tw')?'tw65_':'english64_')+n.slice(2):'talk64_'+n)+'.js?v=65';
   script.onload=resolve;
   script.onerror=()=>{loaded64.delete(n);reject(Error('audio'))};
   document.head.append(script)
  }));
  return loaded64.get(n)
 }))
}
function highlight64(i=-1){
 document.querySelectorAll('.answers button.reading64').forEach(btn=>btn.classList.remove('reading64'));
 if(i>=0&&!locked)document.querySelector('.answers button[data-i="'+i+'"]')?.classList.add('reading64')
}
// Play one queue at a time. A selection interrupts the rest of the options immediately.
// Prefer an installed Taiwan voice for complete sentences. Preserve curated clips for
// single characters, arithmetic, overrides and English. Never request an online voice here.
function localVoice81(voices=window.speechSynthesis?.getVoices?.()||[]){
 const tw=voices.filter(v=>v.localService&&/^zh[-_](?:Hant[-_])?TW\b/i.test(v.lang)&&!/Yating|Hanhan|Zhiwei|Desktop|雅婷|涵涵|智威/i.test(v.name));
 return tw.find(v=>/Premium|Neural|Enhanced|Natural|增強|優質/i.test(v.name))||tw[0]
}
function play63(parts,manual=false){
 if(!parts?.length||!manual&&(!voiceReady||!data.voice))return;
 stopAudio();
 const id=lastSpeak,current=()=>id===lastSpeak;
 const queue=parts.filter(Boolean).map(p=>typeof p==='string'?{text:p}:p);
 const synth=window.speechSynthesis;
 const preferred=()=>synth?.getVoices().find(v=>/^zh[-_](?:Hant[-_])?TW\b/i.test(v.lang));
 clips64(queue.flatMap(p=>pieces64(p.text))).catch(()=>{});
 function next(){
  if(!current())return;
  highlight64();
  const part=queue.shift();
  if(!part)return;
  const {text,index}=part,english=/^[a-z]/i.test(text);
  const done=()=>{if(current())setTimeout(next,queue[0]?.index!=null?300:130)};
  const active=()=>{if(current())highlight64(index)};
  function audio(code,end,failed){
   if(!current())return;
   let used=false;
   const once=fn=>()=>{if(!used&&current()){used=true;player.onended=player.onerror=null;fn()}};
   player.src='data:audio/mpeg;base64,'+code;
   player.playbackRate=data.slow?.88:1;
   player.onended=once(end);
   const error=player.onerror=once(failed);
   active();player.play().catch(error)
  }
  const unavailable=()=>{if(current()){notice('請點喇叭再聽一次。');done()}};
  const native=(fail,voice)=>{
   if(!current())return;
   if(!synth)return fail();
   const msg=new SpeechSynthesisUtterance(english?text:spoken64(text));
   msg.lang=english?'en-US':'zh-TW';msg.rate=data.slow?.76:.9;
   if(voice){msg.voice=voice;msg.rate=data.slow?.78:.95}
   else if(!english&&preferred())msg.voice=preferred();
   msg.onend=done;msg.onerror=()=>{if(current())fail()};
   active();try{synth.speak(msg);themes66.duck(300)}catch{if(current())fail()}
  };
  function recorded(fail){
   const bits=pieces64(text);
   clips64(bits).then(()=>{
    if(!current())return;
    if(!bits.length||bits.some(k=>!taiwanClips[k]))return fail();
    function run(){audio(taiwanClips[bits.shift()],bits.length?run:done,fail)}
    run()
   }).catch(()=>{if(current())fail()})
  }
  const code=english?pronunciation[text]:Object.hasOwn(clipIndex64,'tw:'+text)?null:taiwanClips[text];
  const voice=!english&&data.natural81&&!Object.hasOwn(clipIndex64,'tw:'+text)&&/^[\u3400-\u9fff，！。、？「」]{5,}$/.test(text)&&localVoice81();
  if(voice)return native(()=>code?audio(code,done,unavailable):recorded(unavailable),voice);
  if(code)return audio(code,done,()=>native(unavailable));
  return recorded(()=>native(unavailable))
 }
 next()
}

