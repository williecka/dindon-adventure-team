'use strict';
const recovery73=(()=>{
 const name=k=>k+'-recovery73';
 let pending=null;
 function list(k){
  const val=JSON.parse(localStorage.getItem(name(k))||'[]');
  if(!Array.isArray(val))throw Error();
  return val
 }
 function keep(k,force=false){
  const text=localStorage.getItem(k);
  if(!text)return;
  const entries=list(k);
  if(!force&&entries[0]?.updated>Date.now()-900000||entries[0]?.snapshot===text)return;
  profiles67.read(text);
  const entry={updated:Date.now(),reason:+force,revision:Date.now(),snapshot:text};
  const keep=[entry,...entries].slice(0,4);
  localStorage.setItem(name(k),JSON.stringify(keep))
 }
 function beforeReset(){
  if(!syncAgent?.current)keep(profileKey(),true)
 }
 return {keep,beforeReset}
})();
