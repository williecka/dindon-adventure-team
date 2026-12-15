'use strict';
// The nested SVG clips to one atlas cell even in a non-square container.
function sprite(src,x,y,w,h,sw,sh,label='',cls='',attr=''){
 return '<svg class="'+cls+'" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMax meet" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+' '+attr+'><svg width="'+w+'" height="'+h+'" overflow="hidden"><image href="'+src+'" x="'+(-x)+'" y="'+(-y)+'" width="'+sw+'" height="'+sh+'"/></svg></svg>'
}
const badge=(i,k)=>sprite('gardens45.webp',k*216,i*216,216,216,1080,1296,decor[i][k],'prop');
