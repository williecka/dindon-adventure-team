'use strict';
// Art is registered at the feet. Both poses use the same projection, with room for the largest silhouette.
// Columns are egg, dinosaur, vehicle, upgraded vehicle, mecha, upgraded mecha. Fusion has its own pair.
const poseSize=[[[320,399],[362,434],[479,435],[481,488],[432,506],[497,506]],[[296,361],[373,402],[407,436],[537,435],[450,608],[535,608]],[[278,371],[374,426],[448,409],[513,433],[420,570],[519,566]],[[306,389],[480,333],[487,401],[509,411],[442,460],[486,458]],[[292,361],[547,356],[467,322],[507,419],[464,585],[518,585]],[[578,690],[654,690]]];
const artFile=(i,k)=>'r48-'+i+'-'+k+'.webp';
function asset(i,n,on=false){
 return n===4?artFile(5,+on):artFile(i,n<2?n:(n-1)*2+Number(on))
}
const gearColors=['#00caff','#c780ff','#96eb19','#ffb415','#ff4b1d'];
const elementLight=[...gearColors,'#ffda48'];
// Per-pose sockets in percent of the common frame. The two extra slots work on every body.
const bodySockets=[
 [[65,60],[78,75],[26,34]],[[62,66],[22,57],[17,34]],[[71,67],[54,73],[18,26]],
 [[67,65],[24,65],[24,30]],[[61,60],[44,64],[34,34]],[[47,41]]
];
const satellites=[
 [[14,16],[13,29],[13,73]],[[14,16],[78,17],[85,19]],[[14,18],[12,18],[87,73]],
 [[14,18],[15,14],[13,76]],[[14,14],[83,21],[83,75]],[[87,72]]
];
const relicSockets=[
 [[76,17],[76,47]],[[73,67],[82,58]],[[82,37],[79,50]],
 [[80,72],[77,53]],[[19,40,82,41],[16,30,88,30]],[[85,23,53,28]]
];
const relicAt=(index,x,y,size,cls)=>`<image class="${cls}" x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" href="relic48-${index}.webp"/>`;
const relicIcon=(k,label)=>sprite('relics48.webp',k%4*192,Math.floor(k/4)*192,192,192,768,768,label,'loot');
function kitIcon(key,i,n){
 return relicIcon(key?10+key:n===4?10:i+5*(n-2),slotTypes[key].item(i,n).title)
}
function jewel(i){
 const shape=['M0 -12Q20 10 0 11Q-20 10 0 -12','M0 -12L11 0 0 12 -11 0Z','M-8 9Q-12 -8 10 -11Q12 11 -8 9L4 -5Z','M0 -11L10 -5V6L0 11 -10 6V-5Z','M-8 -5L-5 0 1 -12Q19 9 0 11Q-11 10 -8 -5','M0 -12L3 -4 12 -4 5 2 8 11 0 6 -8 11 -5 2 -12 -4 -3 -4Z'][i];
 return '<path d="'+shape+'" stroke="#fffadd" stroke-width="1.6"/>'
}
function rune(i,n,x,y,size){
 const paths=[
 '<path d="M-28 2A28 28 0 1 1 8 27Q-12 28 -13 8Q-8 20 4 15A16 16 0 1 0 -10 -10" fill="none"/><circle cx="27" cy="13" r="4"/><circle cx="-25" cy="14" r="3"/>',
 '<ellipse rx="29" ry="12" fill="none"/><ellipse rx="29" ry="12" transform="rotate(90)" fill="none"/><path d="M26 -8L32 0 26 8 20 0Z"/>',
 [0,120,240].map(a=>'<path transform="rotate('+a+')" d="M0 -29Q27 -15 4 -9Q0 -19 0 -29"/>').join(''),
 '<path d="M0 -33L28 -16V16L0 33 -28 16V-16Z M0 -24L20 -12V12L0 24 -20 12V-12Z" fill="none"/>',
 '<path d="M-6 33Q-35 -7 11 -33Q-18 4 -6 33M5 24Q-7 -2 22 -19Q-1 8 5 24"/>',
 gearColors.map((c,k)=>'<path fill="'+c+'" transform="rotate('+k*72+')" d="M0 -34L6 -16 0 -11 -6 -16Z"/>').join('')
 ];
 return '<g transform="translate('+x+' '+y+') scale('+size/100+')" fill="'+elementLight[i]+'" stroke="#fff" stroke-width="1.6"><g class="sigil e'+i+'">'+paths[i]+'</g><path class="twinkle" d="M0 -15L3 -3 12 0 3 3 0 15 -3 3 -12 0 -3 -3Z" fill="white" stroke="none"/></g>'
}
function dressed(i,n,on=n>=2&&worn(specialty(i,n)),homeView=false,armor=worn(16),charm=worn(17)){
 if(!n)return art(i,0);
 const id=n===4?5:i,k=n===4?0:n===1?1:(n-1)*2,poses=poseSize[id];
 const [w,h]=poses[k+Number(on)],[uw,uh]=poses[k],[ew,eh]=poses[n===1?k:k+1];
 const W=Math.max(uw,ew),H=Math.max(uh,eh),m=Math.min(W,H),X=W/100,Y=H/100;
 // The jet wing grows equally on both sides. Other upgrades grow outwards on the right.
 const left=n===2&&i===4&&!on?15:n===3&&i===4&&!on?10:0;
 const label=[n===4?'五龍王':crew[i][1]+'・'+formName(i,n),on&&special(i,n).title,armor&&slotTypes[1].item().title,charm&&slotTypes[2].item().title].filter(Boolean).join('，');
 let layer='<image class="bodyArt" x="'+left+'" y="'+(H-h)+'" width="'+w+'" height="'+h+'" href="'+asset(i,n,on)+'"/>';
 const socket=bodySockets[id][id===5?0:n-1];
 const [cx,cy]=satellites[id][id===5?0:n-1];
 if(armor)layer+=relicAt(11,X*socket[0],Y*socket[1],m*[0,.257,.19,.212,.175][n],'plate');
 if(charm)layer+=relicAt(12,X*cx,Y*cy,m*.213,'charm');
 if(on&&data.motion){
 const [a,b,c,d]=relicSockets[id][n===3?1:0];
 layer+=rune(id,n,a*X,b*Y,m*.48);
 if(c)layer+=rune(id,n,c*X,d*Y,m*.39)
 }
 return '<svg class="dressed'+(on?' mounted':'')+'" data-form="'+n+'" data-equipped="'+on+'" data-armor="'+armor+'" data-charm="'+charm+'" data-soul="'+id+'" style="--shine:'+elementLight[id]+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMax meet" role="img" aria-label="'+label+'">'+layer+'</svg>'
}
// One reveal for a successful equip or a preview. No timers survive the shop screen.
function reveal(key){
 const view=pop.querySelector('.kitCard .dressed');
 if(!view||!data.motion)return;
 const i=key===1?0:key===2?2:+view.dataset.soul;
 const {width:w,height:h}=view.viewBox.baseVal,m=Math.min(w,h);
 let sparks='';
 for(let k=0;k<10;k++){
 const e=i===5?k%5:i;
 sparks+='<g transform="rotate('+k*36+')"><g class="summonRay" style="animation-delay:'+(k%3*.07)+'s" fill="'+elementLight[e]+'"><path d="M-3 -16L0 -42 3 -16Z"/><g transform="translate(0 -47) scale(.48)">'+jewel(e)+'</g></g></g>'
 }
 view.insertAdjacentHTML('afterbegin','<g transform="translate('+w/2+' '+h/2+') scale('+m/100+')">'+sparks+'</g>');
 view.classList.add('awaken')
}
function trialNote(flags,i,n){
 const changed=flags.some((v,k)=>v!==worn(k?15+k:specialty(i,n)));
 return '<span class="trialNote" role="status">'+(changed?'試穿中':'')+'</span>'
}
function tryOn(on){
 const card=pop.querySelector('.kitCard');
 if(!card)return;
 const {i,n}=fitting,key=+card.dataset.slot,view=card.querySelector('.dressed');
 const flags=['equipped','armor','charm'].map(f=>view.dataset[f]==='true');
 if(flags[key]===on)return;
 flags[key]=on;fitting.trial=flags;
 const next=dressed(i,n,flags[0],false,flags[1],flags[2]);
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
 const text=i===5?'五行':crew[i][3]+'系';
 return '<i class="element seal" role="img" aria-label="'+text+'" title="'+text+'" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></i>'
}
