'use strict';
function feedback63(ok){
 if(q.draw)return ok?['畫對了！']:['看橘色框框，再試一次。'];
 return [ok?'答對了！':'再試一次，答案是。',...q.reply]
}
function line63(t){
 const cells=t.line.map((v,i)=>'<i class="'+(!v?'gap63':i>=t.line.length-t.remove?'take63':'')+'">'+(v?token(v-1):t.vacant?'':'？')+'</i>');
 if(t.flag)cells[0]='<b class="flag63" aria-hidden="true"></b>'+cells[0];
 const cols=t.stack?Math.max(t.split,t.line.length-t.split):cells.length;
 if(t.split)cells.splice(t.split,0,t.stack?'</span><span>':'<b class="divide63"></b>');
 return '<span class="line63 '+(t.tiles66?'tiles66 ':'')+(t.stack?'stack63':'')+'" style="--cols:'+cols+'"><span>'+cells.join('')+'</span></span>'
}
function dots63(c){
 const n=+c;
 return '<span class="dots63" aria-hidden="true">'+c+'<span>'+Array.from({length:g===0?5:10},(_,k)=>'<i class="'+(k<n?'filled63':'')+'"></i>').join('')+'</span></span>'
}
function readers63(t){
 if(g>3||!t.listen)return '';
 return '<div class="readers63">'+t.choices.map((c,i)=>'<button data-act="option63" data-i="'+i+'" aria-label="聽選項 '+('ABCD'[i])+'">'+icon('sound')+'</button>').join('')+'</div>'
}
