'use strict';
// One audio queue for mixed-language cues. A tap, navigation or the next round invalidates it.
function play63(parts,manual=false){
 if(!manual&&(!voiceReady||!data.sound))return;
 stopAudio();
 const id=lastSpeak;
 let at=0;
 function next(){
  if(id!==lastSpeak||at>=parts.length)return;
  const text=parts[at++],english=/^[a-z]/i.test(text),clip=english?pronunciation[text]:taiwanClips[text];
  let finished=false,trying=false;
  const done=()=>{
   if(id!==lastSpeak||finished)return;
   finished=true;player.onended=player.onerror=null;
   setTimeout(next,140)
  };
  function fallback(){
   if(id!==lastSpeak||finished||trying)return;
   trying=true;player.onended=player.onerror=null;
   if(!window.speechSynthesis){notice('請點喇叭再聽一次。');return}
   const msg=new SpeechSynthesisUtterance(english?text:text.replaceAll('數一數','鼠一鼠'));
   msg.lang=english?'en-US':'zh-TW';msg.rate=data.slow?.78:.9;
   const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()===msg.lang.toLowerCase());
   if(voice)msg.voice=voice;
   msg.onend=done;msg.onerror=()=>{if(id===lastSpeak)notice('請點喇叭再聽一次。')};
   speechSynthesis.speak(msg)
  }
  if(!clip)return fallback();
  player.src='data:audio/mpeg;base64,'+clip;
  player.playbackRate=data.slow?.9:1;
  player.onended=done;player.onerror=fallback;
  player.play().catch(fallback)
 }
 next()
}
function feedback63(ok){
 if(q.draw)return ok?['畫對了！']:['看橘色框框，再試一次。'];
 return [ok?'答對了！':'再試一次，答案是。',...q.reply]
}
function line63(t){
 const cells=t.line.map((v,i)=>'<i class="'+(!v?'gap63':i>=t.line.length-t.remove?'take63':'')+'">'+(v?token(v-1):t.vacant?'':'？')+'</i>');
 if(t.flag)cells[0]='<b class="flag63" aria-hidden="true"></b>'+cells[0];
 const cols=t.stack?Math.max(t.split,t.line.length-t.split):cells.length;
 if(t.split)cells.splice(t.split,0,t.stack?'</span><span>':'<b class="divide63"></b>');
 return '<span class="line63 '+(t.stack?'stack63':'')+'" style="--cols:'+cols+'"><span>'+cells.join('')+'</span></span>'
}
function dots63(c){
 const n=+c;
 return '<span class="dots63" aria-hidden="true">'+c+'<span>'+Array.from({length:g===0?5:10},(_,k)=>'<i class="'+(k<n?'filled63':'')+'"></i>').join('')+'</span></span>'
}
function optionWords63(t,c){return t.quantity?'零一二三四五六七八九十'[Number(c)]:c}
function readers63(t){
 if(g>1||!t.listen)return '';
 return '<div class="readers63">'+t.choices.map((c,i)=>'<button data-act="option63" data-i="'+i+'" aria-label="聽選項 '+('ABC'[i])+'">'+icon('sound')+'</button>').join('')+'</div>'
}
