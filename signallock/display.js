// All hosts place this one portrait face. Only the outside of the glass
// can be moved or scaled. Text and scroll offsets stay in these units.
export const portrait=Object.freeze({
 w:326,h:362,em:14.4,head:11.5,foot:12,
 pad:21.5,textPad:18,headerTop:18,bottom:7,bleed:.012,
 keyHeight:42,keyWidth:48,menuHeight:39
});

export function portraitScale(width,height,freeWidth=width,freeHeight=height){
 const {w,h}=portrait;
 return Math.max(0,Math.min(360/w,.87*width/w,.86*height/h,freeWidth/w,freeHeight/h));
}

// A short, stationary receiver sweep. Never use the packet or game seed:
// comparing waveforms must not give away what is on the other end.
export function channelTrace(id,round){
 const band='ABC'.indexOf(id);
 let seed=(round*3+band+1)*0x9e3779b1;
 function random(){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return (seed>>>0)/4294967296;
 }
 // A few overlapping bursts with a fast attack and a slower decay.
 const bursts=[];
 for(let start=.12*random();start<.93;start+=.055+.29*random()){
  bursts.push({start,duration:.045+.16*random(),level:.32+.68*random()});
 }
 const samples=[];
 const carrier=.36+random()*.57;
 let phase=0,drift=0,noise=0;
 for(let i=0;i<=440;i++){
  const t=i/440;
  let envelope=.04;
  for(const {start,duration,level} of bursts){
   const u=(t-start)/duration;
   if(u>0)envelope+=level*(1-Math.exp(-11*u))*Math.exp(-1.8*u);
  }
  drift=.94*drift+.085*(random()-.5);
  phase+=carrier+drift;
  noise=.55*noise+(random()-.5);
  const signal=Math.sin(phase)+.36*Math.sin(phase*1.32)+.21*Math.sin(phase*2.07);
  samples.push(envelope*(signal+.58*noise)+.09*noise);
 }
 const peak=Math.max(...samples.map(Math.abs));
 return samples.map(value=>value/peak);
}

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
