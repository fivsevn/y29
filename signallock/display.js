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
