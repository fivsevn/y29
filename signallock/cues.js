// Mono samples for the receiver. The card encodes the same buffers for its
// native player. The noise generator never consults the current game state.
export const cueLengths={key:.08,end:.08,receive:.28,retune:.45,scan:1.86,static:.34,alert:.27};
export function cueSamples(name,rate=24000){
 const duration=cueLengths[name];
 if(typeof duration!=='number'||!Number.isSafeInteger(rate)||rate<8000||rate>192000)throw new RangeError('Invalid receiver cue');
 const pcm=new Float32Array(Math.round(duration*rate));
 const rad=2*Math.PI/rate;
 // Original 80 ms key, 760 Hz (420 Hz on the final command).
 function key(start,frequency=760){
  const offset=Math.round(start*rate);
  for(let i=0;i<Math.round(.08*rate)&&i+offset<pcm.length;i++){
   const gain=.025*Math.pow(.001/.025,Math.min(1,i/(rate*.075)));
   pcm[i+offset]+=gain*Math.sin(i*rad*frequency);
  }
 }
 if(name==='key'||name==='end'){key(0,name==='end'?420:760);return pcm;}
 if(name==='alert'){key(0,420);key(.13,420);return pcm;}
 const tuning=name==='retune',sweep=name==='scan',dropout=name==='static';
 if(!sweep&&!dropout)key(0);
 const begin=sweep||dropout?0:Math.round(.08*rate);
 let seed=0x41524153,phase=0,drift=0,x1=0,x2=0,y1=0,y2=0;
 const w=1740*rad,a=Math.sin(w)/(2*.83),b=a/(1+a),c=2*Math.cos(w)/(1+a),d=(1-a)/(1+a);
 for(let i=begin;i<pcm.length;i++){
  const t=(i-begin)/rate,u=(i-begin)/(pcm.length-1-begin);
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  const x=seed/2147483648,y=b*(x-x2)+c*y1-d*y2;
  x2=x1;x1=x;y2=y1;y1=y;
  const gate=Math.min(1,t/.012,(pcm.length-1-i)/rate/.03);
  if(dropout){
   pcm[i]=y*(t<.023?.045*t/.023:t<.23?.045-.017*(t-.023)/.207:.028*(.34-t)/.11);
  }else if(tuning){
   // The carrier passes through zero beat, then the squelch closes.
   drift=.99*drift+.01*x;
   const distance=Math.abs(u-.62);
   phase+=rad*(distance*4500+drift*350);
   pcm[i]=gate*(y*.032*(.3+.7*Math.min(1,12*distance))+.005*Math.sin(phase)*Math.sin(Math.PI*u));
  }else{
   const hum=Math.sin(2*Math.PI*100*t)+.38*Math.sin(2*Math.PI*200*t);
   pcm[i]=gate*(sweep?.012:.016)*(.74*y+.16*hum)*(.8+.2*Math.cos(21*t));
  }
 }
 return pcm;
}
