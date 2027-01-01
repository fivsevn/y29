// On low-density panels a sub-pixel blur can round to an unfiltered glyph.
// Measure in CSS pixels, with a minimum radius in device pixels.
export function glassBlur(pixelRatio=1){
 return Math.max(.52,.84/Math.max(1,Number(pixelRatio)||1));
}

// Repaint only the two cursor faces. Animating a nested filter or opacity
// can change how the entire filtered screen is composited during input.
export function pulseCursor(draw,cycles=Infinity){
 let timer;
 function paint(lit){
  draw(lit);
  if(lit&&cycles<=0)return;
  if(lit)cycles--;
  timer=setTimeout(()=>paint(!lit),lit?550:450);
 }
 paint(true);
 return ()=>clearTimeout(timer);
}

// The CRT is a backwards sampler: at screen position (u, v), look up the
// source at (x + dx, y + dy). The glass does not move with the paper.
export function glassSurface(w,h){
 const width=160,height=Math.min(h*2,2048);
 function field(u,v){
  const bend=(u*u+v*v-.58)*.021;
  return {dx:w*.5*u*bend+v*.8,dy:h*.5*v*bend+1.45*u*(v-1)};
 }
 function paint(pixels){
  for(let y=0,i=0;y<height;y++){
   const v=2*(y+.5)/height-1;
   const row=.085*Math.sin(y*1.79)+.135*Math.sin(y*.13)+.09*Math.sin(y*.047);
   for(let x=0;x<width;x++){
    const {dx,dy}=field(2*(x+.5)/width-1,v);
    pixels[i++]=255*(.5+(dx+row)/32);
    pixels[i++]=255*(.5+dy/32);
    pixels[i++]=0;
    pixels[i++]=255;
   }
  }
 }
 // A renderer with text runs rather than pixel filters needs the inverse:
 // where to place ink from (x,y). Average out the subpixel line grain.
 function project(x,y){
  let a=x,b=y;
  for(let i=0;i<4;i++){
   const {dx,dy}=field(2*a/w-1,2*b/h-1);
   a=x-dx;b=y-dy;
  }
  return {x:a,y:b};
 }
 return {width,height,paint,project};
}
