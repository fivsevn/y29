// The receiver and both mobile hosts use the same mono PCM. Its noise
// generator is local, independent of the signal contents and game seed.
export function cueSamples(name,rate=24000){
 const duration={
  boot:.7,connect:.55,receive:.28,retune:.45,alert:.35,menu:.1,page:.06,
  end:.65,request:.24,key:.08,scan:1.86,lock:.15,discard:.19,verify:.29,static:.34
 }[name];
 if(typeof duration!=='number'||!Number.isSafeInteger(rate)||rate<8000||rate>192000)throw new RangeError('Invalid receiver cue');
 const pcm=new Float32Array(Math.round(duration*rate)),radians=2*Math.PI/rate;
 let seed=0x41524153;
 function noise(){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return seed/2147483648;
 }
 function mix(start,length,sample){
  const offset=Math.round(start*rate),n=Math.min(Math.round(length*rate),pcm.length-offset);
  for(let i=0;i<n;i++){
   const t=i/rate;
   pcm[offset+i]+=sample(t,i/n)*Math.min(1,t/.0008,(n-i-1)/(rate*.004));
  }
 }
 // Band-limited hiss from a small speaker. Use the same filter to
 // excite the case and key springs with a short mechanical impulse.
 function hiss(start,length,level,hz,q,decay=0){
  const w=radians*Math.min(hz,.43*rate),a=Math.sin(w)/(2*q);
  const b=a/(1+a),c=2*Math.cos(w)/(1+a),d=(1-a)/(1+a);
  let x1=0,x2=0,y1=0,y2=0;
  mix(start,length,(t,u)=>{
   const x=noise(),y=b*(x-x2)+c*y1-d*y2;
   x2=x1;x1=x;y2=y1;y1=y;
   return y*(typeof level==='function'?level(t):level*(decay?Math.exp(-t/decay):Math.sin(Math.PI*u)));
  });
 }
 function contact(start,level,body=535){
  hiss(start,.026,level*2.2,2850,.7,.004);
  hiss(start,.056,level*1.6,body,2.2,.014);
  mix(start,.058,t=>level*Math.exp(-t/.011)*(Math.sin(rate*radians*body*t)+.35*Math.sin(rate*radians*body*2.78*t)));
 }
 // A keyed carrier with short, irregular gaps, like a data burst.
 function data(start,length,level){
  let phase=0,bit=-1,step=0;
  mix(start,length,(t,u)=>{
   if(t>=bit){bit=t+.003+.006*Math.abs(noise());step=radians*(noise()>.05?1325:2180);}
   phase+=step;
   return level*Math.sin(phase)*Math.sin(Math.PI*u)*(.82+.18*noise());
  });
  hiss(start,length,level*1.7,1580,1);
 }
 // A carrier falls through the receiver passband and rises on the
 // opposite side. The squelch briefly closes at the zero beat.
 function tune(start,length,centre,level){
  let phase=0,drift=0,low=0,high=0;
  mix(start,length,(t,u)=>{
   const x=noise(),distance=Math.abs(u-centre);
   drift=.985*drift+.015*x;
   const beat=distance*8500+drift*225;
   phase+=radians*Math.min(.42*rate,beat);
   low+=Math.min(1,8600/rate)*(x-low);
   high+=Math.min(1,1800/rate)*(low-high);
   const gate=Math.min(1,u*24,(1-u)*9)*(.22+.78*Math.min(1,distance*24));
   const whistle=Math.max(0,1-distance*3.6)*Math.sin(phase);
   return level*gate*((low-high)*(1.1+drift*2.8)+.29*whistle);
  });
 }
 switch(name){
  case 'static':
   hiss(0,.34,t=>t<.023?.045*t/.023:t<.23?.045-.017*(t-.023)/.207:.028*(.34-t)/.11,1740,.83);
   break;
  case 'scan':
   // Each sweep lasts exactly as long as its channel's trace.
   tune(0,1.5,.21,.009);tune(.18,1.5,.43,.008);tune(.36,1.5,.72,.009);
   hiss(.154,.068,.011,1310,.9);hiss(.87,.092,.009,2300,1);hiss(1.41,.17,.009,880,1);
   break;
  case 'retune': contact(0,.011);tune(.012,.438,.59,.017);hiss(.21,.055,.019,2480,.8);break;
  case 'boot':
   contact(0,.018,385);contact(.037,.009,1290);
   mix(.035,.665,(t,u)=>.008*Math.sin(2*Math.PI*(56*t+111*t*t))*Math.sin(Math.PI*u));
   hiss(.043,.59,.017,790,1);data(.406,.127,.009);contact(.579,.013);break;
  case 'connect': contact(0,.01);tune(.008,.303,.71,.013);data(.224,.224,.012);contact(.467,.014);break;
  case 'receive': hiss(0,.112,.029,2040,.9);data(.044,.146,.011);contact(.196,.019,615);break;
  case 'request': data(0,.08,.012);data(.093,.139,.01);break;
  case 'alert':
   for(const start of [0,.172]){
    mix(start,.116,(t,u)=>.015*Math.tanh(2.8*Math.sin(2*Math.PI*t*398))*Math.sin(Math.PI*u));
    hiss(start,.12,.016,1320,1);
   }
   break;
  case 'menu': contact(0,.015,810);contact(.032,.01,435);break;
  case 'page': hiss(0,.057,.012,1530,.62);contact(.011,.006,780);break;
  case 'key': mix(0,.08,t=>.024*Math.sin(2*Math.PI*760*t)*Math.exp(-43*t));contact(0,.006,414);break;
  case 'lock': contact(0,.02,730);contact(.062,.022,372);hiss(.064,.086,.018,610,2,.027);break;
  case 'discard': contact(0,.014,402);hiss(.007,.163,.032,1080,.52,.062);contact(.12,.01,910);break;
  case 'verify': contact(0,.012);data(.029,.182,.012);contact(.21,.016,855);contact(.235,.01,482);break;
  case 'end':
   contact(0,.018,437);hiss(.009,.59,.02,950,.64,.18);
   mix(.018,.618,(t,u)=>.016*Math.sin(2*Math.PI*(74*t+56*(1-Math.exp(-7*t))))*(1-u)**3);
   contact(.47,.008,335);break;
 }
 for(let i=0;i<pcm.length;i++)pcm[i]=.056*Math.tanh(pcm[i]/.056);
 return pcm;
}
