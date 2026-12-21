'use strict';
// All saves, including local-only profiles, must round-trip through the cloud reader.
// A new storage format needs an explicit migration and a fixture in profile-check.cjs.
const profiles67=(()=>{
 const version=1;
 const channels={music:false,effects:true,actorVoice:true,voice:true,slow:false,natural81:true};
 function freshProfile(motion){
  return {grade:0,saves:[],profileVersion:version,...channels,motion}
 }
 function check(ok,code='profile'){
  if(!ok)throw Object.assign(new Error(code),{code})
 }
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const integer=(x,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 // An advanced ID is X + subject + question number. Its subject isn't a question digit.
 const question=id=>typeof id==='string'&&/^(?:X[0-4]C[0-6]-\d{1,9}|X[0-5]\d{1,9}|[pwltedsMLANW]\d{1,9}|X\d{1,5})$/.test(id);
 const kind=x=>Number.isSafeInteger(x)||typeof x==='string'&&/^[\p{L}\p{N} _·・、＋×，（）-]{1,96}$/u.test(x);
 function validate(node,field='',parent='',depth=0){
  check(depth<32);
  if(typeof node==='string'){
   if(field==='kind'&&(parent==='basicDeck'||parent==='advancedDeck'))return check(kind(node));
   if(parent==='drawings')return check(/^data:image\/(?:webp|png);base64,[a-zA-Z0-9+/=]+$/.test(node));
   return check(question(node))
  }
  if(Array.isArray(node)){
   for(const value of node)validate(value,'',field,depth+1);
   return
  }
  if(node&&typeof node==='object'){
   for(const key of Object.keys(node)){
    check(/^[a-zA-Z0-9]+$/.test(key)&&key!=='constructor'&&key!=='prototype');
    validate(node[key],key,field,depth+1)
   }
  }
 }
 function path(t){
  check(object(t)&&integer(t.stage,worlds.length*6-1)&&object(t.stars)&&Array.isArray(t.miss)&&t.miss.every(question));
  if(t.lastSeen!=null)check(Array.isArray(t.lastSeen)&&t.lastSeen.every(question));
  for(const deck of [t.basicDeck,t.advancedDeck])if(deck!=null){
   check(object(deck)&&Array.isArray(deck.queue)&&Array.isArray(deck.recent));
   if(deck.kind!=null)check(kind(deck.kind))
  }
 }
 function read(text){
  let d;
  try{d=JSON.parse(text)}catch{check(false)}
  check(object(d)&&integer(d.grade,grades.length-1)&&Array.isArray(d.saves)&&d.saves.length<=grades.length);
  check(d.profileVersion==null||integer(d.profileVersion,version),'newer');
  validate(d);
  for(const state of d.saves){
   if(state===null)continue;
   check(object(state)&&integer(state.coins)&&integer(state.hero,crew.length-1)&&integer(state.form,4)&&state.form>=1&&Array.isArray(state.xp)&&Array.isArray(state.items));
   path(state);
   if(state.subject!=null)check(integer(state.subject,subjects.length-1));
   if(state.tracks!=null){
    check(Array.isArray(state.tracks));
    for(const t of state.tracks)if(t!=null)path(t);
    // The old five-subject layout sometimes had no extra entry for English.
    for(let i=0;i<subjects.length;i++)state.tracks[i]??={stage:0,stars:{},miss:[],record:0}
   }
   for(const field of ['gardens','ownedDecor','drawings','kit','levels','forms','album','trials']){
    if(state[field]!=null)check(Array.isArray(state[field]))
   }
   if(state.house!=null)check(object(state.house)&&Array.isArray(state.house.placed));
  }
  if(!d.profileVersion){
   // v6.6 did not distinguish its all-off default from a manual all-off selection.
   if(!d.voice&&!d.effects&&!d.music)Object.assign(d,channels);
   else if(d.slow==null)d.slow=false;
   d.profileVersion=version
  }
  d.actorVoice??=d.voice??true;
  for(const [k,v] of Object.entries(channels)){
   d[k]??=v;check(typeof d[k]==='boolean')
  }
  delete d.sound;
  return d
 }
 function encode(data){
  const text=JSON.stringify(data);
  read(text);
  return text
 }
 return {freshProfile,read,encode,question,kind}
})();

