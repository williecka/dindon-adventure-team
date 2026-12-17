'use strict';
const inks=['#ed4850','#ff9a14','#f3ce20','#34b66a','#1486da','#9654e3','#263953','#ffffff'];
let paint,board,strokes,ink,pen,drag;
function drawingTask(id,n,j){
 const size=3+Math.floor(j/2);
 const mode=j===7&&n%2?'向右轉 90°':j>=5?'左右鏡像':'照著畫';
 let model=Array(size*size).fill(false);
 const seeds=[['010','111','010'],['100','010','001'],['011','110','010'],['101','111','101'],['111','101','111'],['010','101','010'],['010','010','111'],['100','100','111'],['111','010','010'],['101','010','101']];
 if(j<2){model=seeds[n%seeds.length].join('').split('').map(x=>x==='1');if(j===0&&n%3===0)model=model.map((x,i)=>i===(n+4)%9||i===(n+5)%9)}
 else {
 let state=(n+1)*7919+j,count=size+1+n%(size-1);
 let list=Array.from({length:size*size},(_,i)=>i);
 for(let k=0;k<count;k++){state=(state*48271)%2147483647;model[list.splice(state%list.length,1)[0]]=true}
 }
 const mosaics={
 4:['0110/1111/0110/0110','1001/1111/1111/0110','0010/0101/1010/0100','0010/0010/1111/0110','0110/1001/0110/1001','0100/1110/0100/0111'],
 5:['01010/11111/11111/01110/00100','00100/01110/11111/01110/01010','00100/01110/11111/00100/00100','10001/11011/01110/11011/10001','01110/10000/10111/10001/01110','11100/00100/01110/00100/00100','00110/01001/01000/11100/01000','11000/01110/01010/01011/11000'],
 6:['001000/011100/111110/001000/001000/011100','011000/100100/010010/001001/000110/000010','010000/111000/010000/011110/000010/000111','001100/011110/111111/001100/001100/011000','100001/110011/011110/001100/011110/100001','011111/010000/011100/010000/010000/010000','001000/011100/111110/000010/000010/000110','011000/100100/100100/111111/100100/100100']
 };
 if(size>=4&&n%3!==2){
 const set=mosaics[size];model=set[(n+Math.floor(n/set.length))%set.length].replaceAll('/','').split('').map(x=>x==='1')
 }
 let target=model.map((v,i)=>{let x=i%size,y=Math.floor(i/size);return j<5?v:mode==='左右鏡像'?model[y*size+size-1-x]:model[(size-1-x)*size+y]});
 return {id,size,model,target,mode,draw:true,topic:mode+' · 圖案 '+(n+1),a:'完成',choices:['完成','調整'],label:'畫圖挑戰',why:'圖案完成了！'}
}
function gridArt(values,size,edit=false){
 return '<div class="pixels '+(edit?'edit':'')+'" style="--side:'+size+'">'+values.map((v,i)=>edit?'<button aria-label="第 '+(1+Math.floor(i/size))+' 列第 '+(i%size+1)+' 格" aria-pressed="'+v+'" data-cell="'+i+'"></button>':'<i class="'+(v?'on':'')+'"></i>').join('')+'</div>'
}
function paintTask(){
 const root=$('question');root.classList.add('drawing');
 const same=paint?.id===q.id&&paint?.retry;
 if(!same)paint={id:q.id,values:q.seedGrid?q.seedGrid.slice():q.starter?q.model.slice():q.model.map(()=>false),retry:false};
 paint.retry=false;
 root.innerHTML='<div class="ribbon">'+icon('star')+q.mode+icon('star')+'</div><div class="drawingBody"><div><span>範例</span>'+gridArt(q.model,q.size)+'</div><div><span>你的圖</span>'+gridArt(paint.values,q.size,true)+'</div><div class="brushes">'+(q.listen?'<button data-act="say" aria-label="聽畫圖提示">'+icon('sound')+'</button>':'<span>點格子上色<br>再點可擦掉</span>')+''+action('clearGrid','↺ 重畫')+action('checkGrid','✓ 完成','','primary')+'</div></div><div id="feedback" role="status"></div>';
 if(q.region)root.querySelectorAll('.pixels').forEach(grid=>{
  [...grid.children].forEach((el,i)=>{if(!q.region[i])el.classList.add('shade63')});
  if(q.mode.includes('補成'))grid.classList.add(q.mode.includes('左右')?'mirrorX63':'mirrorY63')
 });
 question64();const area=root.querySelector('.edit');
 let pointer=null,value;
 function change(el,v){
 if(locked||!el?.hasAttribute('data-cell'))return;
 paint.values[+el.dataset.cell]=v;el.setAttribute('aria-pressed',v);el.classList.remove('mark')
 }
 area.onpointerdown=e=>{if(locked||!e.target.hasAttribute('data-cell'))return;pointer=e.pointerId;area.setPointerCapture(pointer);value=!paint.values[+e.target.dataset.cell];change(e.target,value)};
 area.onpointermove=e=>{if(pointer===e.pointerId)change(document.elementFromPoint(e.clientX,e.clientY),value)};
 area.onlostpointercapture=()=>pointer=null;
 area.onclick=e=>{if(e.detail===0)change(e.target,!paint.values[+e.target.dataset.cell])}
}
function drawAction(a){
 const cells=[...document.querySelectorAll('.edit button')],diff=paint.values.map((v,i)=>v!==q.target[i]?i:-1).filter(i=>i>=0);
 if(a==='clearGrid'){paint=null;paintTask();return}
 if(diff.length){
 diff.forEach(i=>cells[i].classList.add('mark'));paint.retry=b.mode==='quest';
 const missing=diff.filter(i=>q.target[i]).length,extra=diff.length-missing;
 q.why=(missing?'補 '+missing+' 格':'')+(missing&&extra?'、':'')+(extra?'擦掉 '+extra+' 格':'')+'。'+(q.tip||'看橘框再試一次。')
 }
 cells.forEach(e=>e.disabled=true);answer(diff.length?1:0)
}
let studioZone;
function studio(z=houseId()){
 studioZone=z;
 panel('自由畫室','<p>和'+(z===5?'五龍王':crew[z][1])+'一起畫畫，掛在共用小屋裡。</p><canvas width="720" height="480" id="paper" aria-label="自由畫布"></canvas><div class="swatches">'+inks.map((color,i)=>'<button style="--ink:'+color+'" data-act="color" data-i="'+i+'" aria-label="'+['紅色','橙色','黃色','綠色','藍色','紫色','黑色','橡皮擦'][i]+'"></button>').join('')+'</div><div class="row">'+action('thick','細筆')+action('undo','復原')+action('blank','清空')+action('hang','儲存並掛畫','','primary')+'</div><small>每位夥伴各保留一張畫，重新掛畫會取代原作。</small>');
 board=$('paper');strokes=[];ink=4;pen=14;drag=null;
 const context=board.getContext('2d');context.fillStyle='white';context.fillRect(0,0,720,480);setInk(4);
 if(S.drawings[studioZone]){
 const img=new Image();img.onload=()=>{if(!strokes.length&&context.canvas===board)context.drawImage(img,0,0)};img.src=S.drawings[studioZone]
 }
 function point(e){
 const box=board.getBoundingClientRect();return [(e.clientX-box.left)*720/box.width,(e.clientY-box.top)*480/box.height]
 }
 board.onpointerdown=e=>{
 if(drag!==null)return;
 snapshot();board.setPointerCapture(e.pointerId);drag=e.pointerId;
 context.strokeStyle=inks[ink];context.lineWidth=ink===7?44:pen;context.lineJoin=context.lineCap='round';context.beginPath();let [x,y]=point(e);context.moveTo(x,y);context.lineTo(x+.01,y);context.stroke()
 };
 board.onpointermove=e=>{if(drag===e.pointerId){context.lineTo(...point(e));context.stroke()}};
 board.onlostpointercapture=()=>drag=null
}
function snapshot(){strokes.push(board.getContext('2d').getImageData(0,0,720,480));if(strokes.length>20)strokes.shift()}
function setInk(i){ink=i;pop.querySelectorAll('.swatches button').forEach((btn,k)=>btn.setAttribute('aria-pressed',i===k))}
function studioAction(a,i,el){
 let c=board.getContext('2d');
 if(a==='color')setInk(i);
 if(a==='thick'){pen=pen===14?32:14;el.textContent=pen===14?'細筆':'粗筆'}
 if(a==='undo'&&strokes.length)c.putImageData(strokes.pop(),0,0);
 if(a==='blank'){snapshot();c.fillStyle='white';c.fillRect(0,0,720,480)}
 if(a==='hang'){
 const old=S.drawings[studioZone],frame=S.house.frame;S.house.frame=studioZone;
 S.drawings[studioZone]=board.toDataURL('image/webp',.85);
 try{persistPlayer(data)}catch{S.house.frame=frame;S.drawings[studioZone]=old;return notice('空間不足，這次未能儲存。')}
 strokes=[];house.open();notice('新畫已掛在共用小屋裡！')
 }
}

