'use strict';
// Art is registered at the feet. Both poses use the same projection, with room for the largest silhouette.
// Columns are egg, dinosaur, vehicle, upgraded vehicle, mecha, upgraded mecha. Fusion has its own pair.
const poseSize=[[[320,399],[362,434],[479,435],[481,488],[432,506],[497,506]],[[296,361],[373,402],[407,436],[537,435],[450,608],[535,608]],[[278,371],[374,426],[448,409],[513,433],[431,570],[575,570]],[[306,389],[480,333],[487,401],[509,411],[442,460],[486,458]],[[292,361],[547,356],[467,322],[507,419],[464,585],[518,585]],[[619,740],[681,740]]];
const artFile=(i,k)=>i===2&&k>=4?'wood51-'+(k-4)+'.webp':'r48-'+i+'-'+k+'.webp';
const dinoWidth=[347,361,387,417,445];
const dinoFile=i=>'dino52-'+i+'.webp';
function asset(i,n,on=false){
 if(n===1&&on)return dinoFile(i);
 if(i===0&&n===3)on=false;
 return n===4?'king491.webp':artFile(i,n<2?n:(n-1)*2+Number(on))
}
const gearColors=['#00caff','#c780ff','#96eb19','#ffb415','#ff4b1d'];
const elementLight=[...gearColors,'#ffda48'];
const relicIcon=(k,label)=>sprite('relics48.webp',k%4*192,Math.floor(k/4)*192,192,192,768,768,label,'loot');
function kitIcon(key,i,n){
 if(!key&&n===1){
  const [x,y,d]=[[198,211,101],[219,219,94],[253,224,104],[267,169,98],[244,172,92]][i];
  return sprite(dinoFile(i),x,y,d,d,dinoWidth[i],poseSize[i][1][1],dinoNames[i],'loot breastplate')
 }
 if(!key&&(n===4||i===0&&n===3))return '<img class="loot '+(n===4?'greatBlade':'')+'" src="'+(n===4?'blade491':'aqua49')+'.webp" alt="'+special(i,n).title+'">';
 return relicIcon(key?10+key:n===4?10:i+5*(n-2),slotTypes[key].item(i,n).title)
}
// Limit reflected light to the painted surfaces, never overlay particles on the character.
let enamelId=0;
const reflectionAreas=[
 [[.42,.0,.58,.36]],[[.37,.26,.63,.74],[.57,.36,.43,.45]],
 [[.61,0,.39,.64],[.59,.29,.41,.49]],[[.56,.34,.44,.66],[.55,.08,.45,.84]],
 [[0,0,.37,.62],[0,0,.23,.64]]
];
function polish(image,region,hue){
 if(!data.motion)return '';
 const r='gloss'+(++enamelId),[x,y,w,h]=region;
 return '<defs><linearGradient id="'+r+'" x1="0" y1="0" x2="1" y2=".16"><stop stop-color="black"/><stop offset=".42" stop-color="white"/><stop offset=".6" stop-color="#bbb"/><stop offset="1" stop-color="black"/></linearGradient>'+
 '<mask id="'+r+'Mask" maskUnits="userSpaceOnUse" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"><rect class="glide" style="--travel:'+w*1.55+'px" x="'+(x-w*.5)+'" y="'+y+'" width="'+w*.5+'" height="'+h+'" fill="url(#'+r+')"/></mask></defs>'+
 '<g class="reflection" mask="url(#'+r+'Mask)" style="--color:'+hue+'">'+image+'</g>'
}
function armament(king){
 // Align the hilt with the left glove. The same artwork supplies the shop and the full-size view.
 if(king){
 const id='grip'+(++enamelId);
 const blade='<image x="-104" y="-117.5" width="702" height="235" href="blade491.webp"/>';
 return '<g class="blade49" transform="translate(148 398) rotate(28)">'+blade+polish(blade,[70,-115,540,230],'#dbcbff')+'</g>'+
 '<clipPath id="'+id+'"><path d="M109 394L129 365Q160 357 179 380L181 410 154 431 121 436 108 421Z"/></clipPath><image width="619" height="740" href="king491.webp" clip-path="url(#'+id+')"/>'
 }
 const cannon='<image x="0" y="0" width="444" height="296" href="aqua49.webp"/>';
 return '<g class="aqua49" transform="translate(42 113) rotate(-2 30 180)">'+cannon+polish(cannon,[6,10,436,275],'#70edff')+'</g>'
}
function dressed(i,n,on=n>=1&&worn(specialty(i,n)),homeView=false,armor=worn(16),charm=worn(17),look=data.prizes86?.wear){
 if(!n)return art(i,0);
 const king=n===4,custom=king||n===3&&i===0,id=king?5:i;
 const k=king?0:n===1?1:(n-1)*2,poses=poseSize[id];
 const [uw,uh]=poses[k],[ew,eh]=n===1?[dinoWidth[i],uh]:poses[k+1];
 const [w,h]=on&&!custom?[ew,eh]:[uw,uh];
 const W=Math.max(uw,ew),H=Math.max(uh,eh);
 const left=n===1?(W-w)/2:n===2&&i===4&&!on?15:n===3&&i===4&&!on?10:0;
 const label=[king?'五龍王':crew[i][1]+'・'+formName(i,n),on&&special(i,n).title,armor&&slotTypes[1].item().title,charm&&slotTypes[2].item().title].filter(Boolean).join('，');
 const source='<image x="'+left+'" y="'+(H-h)+'" width="'+w+'" height="'+h+'" href="'+asset(i,n,on)+'"/>';
 let layer=source.replace('<image ','<image class="bodyArt" ');
 if(on&&custom)layer+=armament(king);
 else if(on){
  const [x,y,a,b]=n===1?[0,.4,1,.47]:reflectionAreas[i][n-2];
  layer+=polish(source,[x*W,y*H,a*W,b*H],elementLight[i]);
  if(i===4&&n>1)layer+=polish(source,[(1-a)*W,y*H,a*W,b*H],elementLight[i])
 }
 const side=Math.max(W,H);
 const costume=reward86.costume(i,n,on,look,n>1?side:W,n>1?side:H);
 if(costume)layer=costume;
 return '<svg class="dressed'+(on?' mounted':'')+'" data-form="'+n+'" data-equipped="'+on+'" data-armor="'+armor+'" data-charm="'+charm+'" data-soul="'+id+'" style="--shine:'+elementLight[id]+'" viewBox="0 0 '+(costume&&n>1?side+' '+side:W+' '+H)+'" preserveAspectRatio="xMidYMax meet" role="img" aria-label="'+label+'">'+layer+'</svg>'
}
function reveal(key){
 if(!data.motion)return;
 const card=pop.querySelector('.kitCard');
 if(!card)return;
 if(key){
  pop.querySelector('.kitSlot.selected .loot')?.animate([{filter:'brightness(1)'},{filter:'brightness(1.42)'},{filter:'brightness(1)'}],{duration:700});
 }else card.querySelector('.dressed').classList.add('awaken')
}

function trialNote(flags,i,n){
 const changed=flags.some((v,k)=>v!==worn(k?15+k:specialty(i,n)));
 return '<span class="trialNote" role="status">'+(changed?'試穿中':'')+'</span>'
}
function tryOn(on){
 const card=pop.querySelector('.kitCard');
 if(!card)return;
 const {i,n}=fitting,key=+card.dataset.slot,view=card.querySelector('.dressed');
 if(key)return;
 const flags=['equipped','armor','charm'].map(f=>view.dataset[f]==='true');
 if(flags[key]===on)return;
 flags[key]=on;fitting.trial=flags;
 const next=dressed(i,n,flags[0],false,flags[1],flags[2],n===1?[]:undefined);
 const temp=document.createElement('template');temp.innerHTML=next;
 const other=temp.content.firstChild;
 for(const attr of other.attributes)view.setAttribute(attr.name,attr.value);
 const body=view.querySelector('.bodyArt'),nextBody=other.querySelector('.bodyArt');
 for(const attr of nextBody.attributes)body.setAttribute(attr.name,attr.value);
 nextBody.replaceWith(body);
 view.replaceChildren(...other.childNodes);
 card.querySelector('.trialNote').outerHTML=trialNote(flags,i,n);
 card.querySelectorAll('.trySwitch button').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.i)===Number(on)));
 if(on)reveal(key)
}


function medallion(i){
 if(i===5)return '<i class="element seal kingSeal" role="img" aria-label="五行" title="五行"></i>';
 const text=i===5?'五行':crew[i][3]+'系';
 return '<i class="element seal" role="img" aria-label="'+text+'" title="'+text+'" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></i>'
}
