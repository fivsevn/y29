import {REPLIES,ENDINGS,fresh,step,available,restoreSave} from './engine.js?v=tube-20';
import {glassBlur,glassSurface,pulseCursor,portrait,portraitScale,channelTrace} from './display.js?v=tube-19';
import {cueSamples} from './cues.js?v=tube-22';
const $=id=>document.getElementById(id), SAVE='y29.arashi.session.v1', ARCHIVE='y29.arashi.archive.v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let storageOK=true;
function read(key){let raw;try{raw=localStorage.getItem(key);}catch{storageOK=false;return null;}try{return JSON.parse(raw);}catch{return null;}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{storageOK=false;}storageStatus();}
function storageStatus(){$('saveStatus').textContent=storageOK?'':'存储不可用，关闭后进度不保留';}
const stored=read(SAVE);let s=restoreSave(stored), actions=s?stored.actions:[], follow=true,busy=false,epoch=0;
const savedArchive=read(ARCHIVE);let discovered=Array.isArray(savedArchive)?[...new Set(savedArchive.filter(x=>Number.isInteger(x)&&x>=1&&x<=13))]:[];
function newRun(){
 s=fresh(Date.now(),discovered.length>0);
 actions=s.returning?['reconnect']:[];
}
const restored=!!s&&!(discovered.length&&!actions.length);
if(!restored)newRun();
let audio=null,soundOn=false;
function soundLabel(state=soundOn?'ON':'OFF'){$('sound').textContent=`SND ${state}`;$('sound').setAttribute('aria-label',state==='ON'?'声音：开':state==='OFF'?'声音：关':'声音不可用');}
// A single radio. A new command interrupts the sweep rather than mixing over it.
let playing=null,motor=null;
const buffers=new Map();
function printMotor(active){
 if(!active){
  if(motor){try{motor.stop();}catch{/* Already stopped. */}motor=null;}
 }else if(!motor&&soundOn&&!panel.open)beep('print');
}
function stopSound(){
 printMotor(false);
 if(playing){
  try{playing.stop();}catch{/* Already finished. */}
  playing=null;
 }
}
function beep(name='key'){
 if(!soundOn||document.hidden)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state!=='running')audio.resume().catch(()=>{});
  if(name!=='print'&&playing){playing.stop();playing=null;}
  if(!buffers.has(name)){
   const rate=24000,samples=cueSamples(name,rate);
   const buffer=audio.createBuffer(1,samples.length,rate);
   buffer.getChannelData(0).set(samples);
   buffers.set(name,buffer);
  }
  const node=audio.createBufferSource();
  node.buffer=buffers.get(name);node.connect(audio.destination);
  node.onended=()=>{if(playing===node)playing=null;};
  if(name==='print'){motor=node;node.loop=true;}
  else playing=node;
  node.start();
 }catch{soundOn=false;stopSound();soundLabel('N/A');$('sound').setAttribute('aria-pressed','false');}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSound();});
function actionCue(action,previous){
 if(action==='status')return 'boot';
 if(action==='connect')return 'connect';
 if(action.startsWith('scan:'))return previous.current?'retune':'receive';
 if(action==='lock'||action==='verify'||action==='discard')return action;
 if(action==='clean'||action==='protect')return 'verify';
 return 'key';
}
function persist(){write(SAVE,{version:s.version,seed:s.seed,actions});if(s.ending&&!discovered.includes(s.ending)){discovered.push(s.ending);write(ARCHIVE,discovered);}}
const labels={
 status:'查看系统状态',connect:'接入信号',...REPLIES,
 lock:'保留',verify:'验证并恢复',discard:'丢弃',next:'下一段信号',
 cut:'切断并封存',force:'强行继续',protect:'保护中继',clean:'清理缓存',
 bypass:'放行未知节点',seal:'封存结构',release:'保持无载体运行',handshake:'回应 Y.0529'
};
const costs={force:'TRACE 2 / ERR +1',protect:'TRACE −1',clean:'ERR −1 / 干预 +1',bypass:'TRACE +1'};
function button(action){
 const reply=action==='reply'?' aria-label="回复 ？ / REPLY"':'';
 const cost=costs[action]?`<small>${costs[action]}</small>`:'';
 return `<button data-action="${action}"${reply} class="${action==='force'?'danger':''}">${labels[action]}${cost}</button>`;
}
// All three sweeps share the same timebase. The graticule stays still when the cursor blinks.
const divisions=Array.from({length:11},(_,i)=>`M${2+22*i} 4v1.5m0 6.5v6m0 6.5v1.5`).join('');
function channelWave(id,round){
 const points=channelTrace(id,round).map((sample,i)=>(2+i/2)+','+(15-sample*13).toFixed(1)).join(' ');
 return `<svg class="wave" aria-hidden="true" width="224" height="30" viewBox="0 0 224 30"><path class="divisions" d="${divisions}"/><polyline points="${points}" class="trace"/><polyline points="${points}" class="afterglow"/><polyline points="${points}" class="beam"/></svg>`;
}
function render(){
 transcript.classList.toggle('first-scan',s.phase==='round'&&!s.returning&&s.round===1&&s.scanned.length===1);
 $('shards').innerHTML=`${String(s.recovered.length).padStart(2,'0')}<span>/12</span>`;
 $('sync').textContent=String(s.sync).padStart(2,'0');
 $('trace').innerHTML=`${s.trace}<span>/6</span>`;$('errors').innerHTML=`${s.errors}<span>/3</span>`;
 $('trace').classList.toggle('critical',s.trace>=5);$('errors').classList.toggle('critical',s.errors>0);
 $('archive').hidden=discovered.length===0;
 const opts=available(s);
 let html='';
 const tuning=opts.filter(a=>a.startsWith('scan:')).map(a=>a.slice(5));
 if(tuning.length&&!s.current){
  html='<div class="channels">'+tuning.map(id=>
   `<button data-action="scan:${id}" aria-label="接收信道 ${id}">CH.${id}${channelWave(id,s.round)}</button>`
  ).join('')+'</div>';
 }
 if(s.phase==='ended'){
  // The ending name and code have just been printed in the transcript.
  html=`<div class="actions"><button data-command="restart">重新连接</button><button data-command="archive">档案 ${discovered.length}/13</button></div>`;
 }else if(s.phase==='greeting'&&busy){
  html='<div class="actions"><button disabled aria-label="CONNECTING">接入信号</button></div>';
 }else if(s.phase!=='boot'||!busy){
  const actions=opts.filter(a=>!a.startsWith('scan:'));
  if(s.phase==='round'&&s.current){
   html+=`<div class="actions decision">${actions.filter(a=>a!=='verify').map(button).join('')}</div>`;
   if(actions.includes('verify'))html+=`<div class="actions support">${button('verify')}</div>`;
   if(tuning.length){
    const keys=tuning.map(id=>`<button data-action="scan:${id}" aria-label="换到信道 ${id}">CH.${id}</button>`);
    html+=`<div class="retune">换台${keys.join('')}</div>`;
   }
  }else if(actions.length){
   const stacked=['event','risk','final'].includes(s.phase)&&actions.length>1;
   html+=`<div class="actions${stacked?' choices':''}">${actions.map(button).join('')}</div>`;
  }
 }
 $('controls').innerHTML=html;
 if(busy)for(const b of $('controls').querySelectorAll('button'))b.disabled=true;
 storageStatus();
}
// Step by two text rows, independent of screen height.
const transcript=$('log'),reader=$('reader'),panel=$('dialog'),session=$('session');
const currentPage=()=>panel.open?reader:transcript;
function updateKeys(){
 const view=currentPage(),end=view.scrollHeight-view.clientHeight;
 $('paging').hidden=end<=1;
 $('up').disabled=view.scrollTop<=1;
 $('down').disabled=view.scrollTop>=end-1;
}
function turnPage(direction){
 beep('page');
 finishRows();
 const view=currentPage();
 const distance=2*parseFloat(getComputedStyle(view).lineHeight);
 const end=view.scrollHeight-view.clientHeight;
 view.scrollTop=Math.max(0,Math.min(end,view.scrollTop+direction*distance));
 if(view===transcript)follow=view.scrollTop>=end-1;
 updateKeys();
}
function scrollOutput(){
 if(follow)transcript.scrollTop=transcript.scrollHeight;
 updateKeys();
}
$('up').onclick=()=>turnPage(-1);
$('down').onclick=()=>turnPage(1);
reader.onscroll=updateKeys;
transcript.onscroll=()=>{
 if(transcript.scrollTop>=transcript.scrollHeight-transcript.clientHeight-1)follow=true;
 updateKeys();
};
if(window.ResizeObserver){
 const reflow=new ResizeObserver(scrollOutput);
 for(const view of [transcript,$('lines'),$('controls'),reader,$('dialogBody'),$('functions')])reflow.observe(view);
}
function metricMarkup(text){
 const badge=(name,value,tone)=>`<span class="signal-field field-${name.toLowerCase()}"><span class="signal-key">${name}</span><span class="signal-value ${tone||''}">${esc(value)}</span></span>`;
 let m=text.match(/^RSSI (-?\d+) dBm \/ SNR \+([\d.]+) dB$/);
 if(m)return badge('RSSI',m[1]+' dBm','')+badge('SNR','+'+m[2]+' dB',Number(m[2])<3?'bad':Number(m[2])<6?'warn':'');
 m=text.match(/^HOPS (\d+) \/ CRC (OK|FAIL)$/);
 if(m)return badge('HOPS',m[1],Number(m[1])>10?'bad':Number(m[1])>3?'warn':'')+badge('CRC',m[2],m[2]==='FAIL'?'bad':'pass');
 return null;
}
// Keep a received packet together when the first conversation scrolls past it.
function outputTarget(entry){
 if(entry.kind!=='reading')return $('lines');
 const packet=document.createElement('div');
 packet.className='reading';
 $('lines').append(packet);
 return packet;
}
function writeText(div,text){
 if(text.includes('[杂音]')){
  div.innerHTML=esc(text).replace('[杂音]','<span class="dropout" role="img" aria-label="杂音">░▒░</span>');
 }else div.textContent=text;
}
function addLine(entry,continuation=false,scroll=true,target=$('lines')){
 const div=document.createElement('div');div.className=entry.kind+(continuation?' continuation':'');
 if(entry.compact)div.className+=' compact';
 const markup=metricMarkup(entry.text);
 if(markup){div.className+=' signal-metrics';div.innerHTML=markup;}else writeText(div,entry.text);
 target.append(div);if(scroll)scrollOutput();return div;
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function outputStatic(entries){
 for(const entry of entries){
  const target=outputTarget(entry);
  const lines=entry.text.split('\n'),compact=lines.length>=5;
  lines.forEach((text,i)=>addLine({kind:entry.kind,text,compact},i>0,false,target));
 }
 scrollOutput();
}
// A command or a voice is typed. Equipment readings arrive one line at
// a time, with a longer pause after speech before another line can follow.
async function output(entries,myEpoch){
 for(const entry of entries){
  if(myEpoch!==epoch)return;
  const target=outputTarget(entry);
  const lines=entry.text.split('\n');
  for(const [index,text] of lines.entries()){
   if(myEpoch!==epoch)return;
   const voice=entry.kind==='voice',deliberate=entry.reveal==='type';
   const typed=voice||deliberate||entry.kind==='boot'||text.startsWith('>');
   const div=addLine({kind:entry.kind,text:typed?'':text,compact:lines.length>=5},index>0,true,target);
   if(typed){
    div.className+=' printing';
    let tick=0,printed='';
    printMotor(true);
    for(const char of text.match(/\[杂音\]|./gu)||[]){
     if(myEpoch!==epoch)return;
     printed+=char;writeText(div,printed);
     scrollOutput();
     if(char==='[杂音]'){printMotor(false);if(!panel.open)beep('static');await pause(380);if(myEpoch===epoch)printMotor(true);continue;}
     const delay=voice||deliberate?68:[45,75,40,90,55,60][tick++%6];
     await pause(/[，。！？]/.test(char)?delay+115:delay);
    }
    printMotor(false);
    div.className=div.className.replace(' printing','');
   }
   await pause(voice||deliberate?820:entry.kind==='boot'?290:460);
  }
 }
}
async function present(entries,echo,alert=false){
 // Keep the last line still when the channel keys disappear. The next
 // packet writes into the vacated rows before scrolling the buffer up.
 const lines=$('lines'),keys=$('controls');
 if(lines.style)lines.style.minHeight=keys.offsetHeight&&transcript.scrollTop>0
  ?(keys.offsetTop+keys.offsetHeight-lines.offsetTop)+'px':'';
 const myEpoch=epoch;busy=true;$('log').setAttribute('data-output','busy');render();
 if(echo){
  addLine({kind:'muted',text:'> '+echo});
  await pause(330);
 }
 if(myEpoch!==epoch)return;
 if(!panel.open&&alert)beep('alert');
 await output(entries,myEpoch);
 if(myEpoch!==epoch)return;
 if(lines.style)lines.style.minHeight='';
 busy=false;$('log').setAttribute('data-output','idle');render();scrollOutput();$('announcement').textContent=entries.at(-1)?.text||'';
 if(panel.open)return;
 if(s.phase==='round'&&!s.current)beep('scan');
 else if(s.phase==='ended')beep('end');
 else if(s.phase==='event'||s.phase==='final'||s.phase==='greeting')beep('request');
}
async function perform(action){
 if(busy||!available(s).includes(action))return;
 follow=true;
 const before=s.logs.length;
 const previous=s;
 s=step(s,action);actions.push(action);persist();beep(actionCue(action,previous));
 // Spoken replies are already in the transcript, including after a reload.
 await present(s.logs.slice(before),REPLIES[action]?null:labels[action],s.phase==='risk'||s.errors>previous.errors);
}

// Reveal only the visible rows. Paging, closing, or switching commands
// finishes this page immediately and cancels the old sequence.
let rows=[],pendingTimer;
function finishRows(){
 clearTimeout(pendingTimer);
 for(const row of rows)row.classList.remove('pending');
 rows=[];
}
function showRows(menu){
 const selectors=menu?':scope > :not([hidden])':':scope > :not(dl), dt, dd';
 const body=menu?$('functions'):$('dialogBody');
 const limit=reader.getBoundingClientRect?.().bottom;
 for(const el of body.querySelectorAll(selectors)){
  if(el.getBoundingClientRect().top>=limit)break;
  rows.push(el);
  el.classList.add('pending');
 }
 function next(){
  const row=rows.shift();
  if(!row)return;
  row.classList.remove('pending');
  if(rows[0]?.tagName==='DD')rows.shift().classList.remove('pending');
  if(rows.length)pendingTimer=setTimeout(next,menu?145:285);
 }
 if(rows.length)pendingTimer=setTimeout(next,160);
}
// Every command stays inside the same tube. Both pages occupy one grid
// cell so reading a file never changes the layout or scrollback underneath.
// A file opened from SYS returns to its menu position. An archive opened
// directly from an ending has no intervening menu (null, distinct from 0).
let menuOffset=null;
function show(title,body='',restore=null){
 printMotor(false);
 beep('menu');
 finishRows();
 const menu=title==='SYS';
 menuOffset=panel.open&&!$('functions').hidden?reader.scrollTop:null;
 $('dialogTitle').textContent=title;
 $('helpPages').hidden=title!=='HELP';
 $('functions').hidden=!menu;
 $('system').hidden=true;
 $('closeDialog').hidden=false;
 $('dialogBody').innerHTML=body;
 session.inert=true;
 panel.open=true;
 reader.scrollTop=restore??0;
 reader.focus?.({preventScroll:true});
 if(restore===null)showRows(menu);
 updateKeys();
}
function back(){
 if(!panel.open)return;
 if(menuOffset!==null)show('SYS','',menuOffset);
 else resume();
}
function resume(){
 beep('menu');
 finishRows();
 menuOffset=null;
 panel.open=false;
 session.inert=false;
 $('system').hidden=false;
 $('closeDialog').hidden=true;
 updateKeys();
 $('system').focus?.({preventScroll:true});
}
function archive(){
 const intro=`<p class="muted">已发现 ${discovered.length} / 13　同步峰值 ${s.best}　扫描 ${s.scans}</p>`;
 const entries=ENDINGS.map(e=>discovered.includes(e.id)?`<details><summary>${String(e.id).padStart(2,'0')}　${e.name} / ${e.code}</summary><p>${esc(e.status)}\n${esc(e.text)}</p></details>`:`<div class="muted">${String(e.id).padStart(2,'0')}　未解锁</div>`).join('');
 const fragments=s.recovered.length?'<h3>本次留下的碎片</h3>'+s.recovered.map(p=>`<p>${esc(p.key||String(p.round).padStart(2,'0'))}　${esc(p.title)}<br>${esc(p.text)}</p>`).join(''):'';
 show('ARCHIVE',intro+entries+fragments);
}
function hasPlayed(){return actions.length>(s.returning?1:0);}
function restart(){
 if(s.phase==='ended'||!hasPlayed()){reset();return;}
 show('RESET','<p>重新连接会清除本局进度。<br>已发现的结局会保留。</p><div class="actions"><button data-command="cancel">继续本局</button><button data-command="confirm-restart" class="danger">重新连接</button></div>');
}
function reset(){
 printMotor(false);
 if(panel.open)resume();
 beep('boot');
 epoch++;busy=false;newRun();follow=true;
 $('lines').replaceChildren();persist();present(s.logs);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.action&&!panel.open)perform(b.dataset.action);
 switch(b.dataset.command){
  case 'archive':archive();break;
  case 'restart':restart();break;
  case 'cancel':resume();break;
  case 'confirm-restart':reset();break;
 }
});
$('dialogBody').addEventListener?.('click',e=>{if(e.target.closest('summary'))beep('page');});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&panel.open){
  e.preventDefault();
  if(!e.repeat)back();
  return;
 }
 if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
 const delta={ArrowUp:-1,PageUp:-1,ArrowDown:1,PageDown:1}[e.key];
 if(delta){e.preventDefault();turnPage(delta);}
});
const flowHelp=`<p>15 轮内收齐 12 段信号，每轮最多保留一段。</p>
<dl>
 <dt>盲选</dt><dd>A、B、C，凭运气选择一个信道。接收后才能看到内容。</dd>
 <dt>判断</dt><dd>根据四项读数，决定保留或丢弃这段信号。也可以换台，每轮限一次，换台后上一段作废。</dd>
 <dt>支援</dt><dd>安全模块恢复后，可以选择「验证并恢复」。模块会修复受损信号，保留有效信号，拦截噪声和伪造信号。</dd>
 <dt>请求</dt><dd>第 4、8、12 轮后，如果还要继续接收，可以选择保护中继、清理缓存或放行未知节点。</dd>
</dl>
<p class="muted">进度只保存在当前浏览器。</p>`;
const parameterHelp=()=>`<dl>
 <dt>FRAG</dt><dd>已保留的信号段数。收齐 12 段提前结算。第 15 轮结束时，未收齐也会结算。</dd>
 <dt>SYNC</dt><dd>连续成功接收的次数。丢弃、拦截、收错或强行继续时归零。</dd>
 <dt>TRACE</dt><dd>追踪值。换台、拦截信号或放行未知节点时加 1。丢弃、保护中继或直接保留来源明确的完整信号时减 1。达到 6 后，只能选择断开或强行继续。</dd>
 <dt>ERR</dt><dd>错误次数。保留噪声、伪造或受损信号时加 1。强行继续也会加 1，同时追踪降至 2。清理缓存减 1。错误满 3 次立即断线。</dd>
 <dt>RUNTIME</dt><dd>终端已运行的时长，单位为小时。</dd>
</dl>
<p>本局干预次数　${s.verifies}<br>每次验证或清理缓存都算一次干预。累计 9 次后仍可验证，结算时可能触发「过度控制」。</p>`;
const signalHelp=`<dl>
 <dt>RSSI</dt><dd>信号强度。越接近 0 越强，异常强时要核对 HOPS。</dd>
 <dt>SNR</dt><dd>信噪比。越高越清晰。低于 6 可能受损，低于 3 多半是噪声。</dd>
 <dt>HOPS</dt><dd>中转次数。0 来自本地，2 很常见，7 来源不明，超过 10 警惕伪造。</dd>
 <dt>CRC</dt><dd>完整性校验。FAIL 表示受损或有干扰。OK 只说明数据完整。</dd>
</dl>`;
const helpSections={flow:()=>flowHelp,readings:()=>signalHelp,parameters:parameterHelp};
function helpPage(section){
 for(const id of Object.keys(helpSections))$(id).setAttribute('aria-pressed',String(id===section));
 const body=helpSections[section]();
 if(!panel.open||$('dialogTitle').textContent!=='HELP')return show('HELP',body);
 beep('page');
 // Switching sections stays at the same menu depth.
 finishRows();
 $('dialogBody').innerHTML=body;
 reader.scrollTop=0;
 showRows(false);updateKeys();
}
$('system').onclick=()=>show('SYS');
$('help').onclick=()=>helpPage('flow');
for(const id of Object.keys(helpSections))$(id).onclick=()=>helpPage(id);
$('archive').onclick=archive;
$('restart').onclick=restart;
$('closeDialog').onclick=back;
$('sound').onclick=()=>{soundOn=!soundOn;soundLabel();$('sound').setAttribute('aria-pressed',String(soundOn));if(soundOn)beep('boot');else stopSound();};
// Keep a single clock for all visible choices. Typing, scrolling and the
// cursor itself never update the optics or start a new CSS animation.
function watchChoices(){
 if(!window.MutationObserver)return;
 const controls=$('controls'),body=$('dialogBody');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let stop,active;
 function update(){
  const box=panel.open?body:controls;
  const key=document.hidden?null:box.querySelector('button:enabled:not(.pending *)');
  if(key===active)return;
  stop?.();
  active=key;
  if(key)stop=pulseCursor(lit=>box.classList.toggle('cursor-plain',!lit),reduced.matches?3:Infinity);
 }
 const observer=new MutationObserver(update);
 observer.observe(controls,{childList:true});
 observer.observe(body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
 observer.observe(panel,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',update);
 reduced.addEventListener?.('change',()=>{active=undefined;update();});
 update();
}

// Observe the usable area, including safe-area changes on rotation.
// Scaling the outer face keeps the SVG map and hit targets together.
function placeTerminal(){
 const frame=$('screen').parentElement,host=document.body;
 const {bleed,...dimensions}=portrait;
 for(const [name,px] of Object.entries(dimensions))frame.style.setProperty('--'+name,px+'px');
 frame.style.setProperty('--bleed',bleed*100+'%');
 function fit(){
  const style=getComputedStyle(host);
  const width=host.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const height=host.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
  frame.style.setProperty('--scale',String(portraitScale(width,height)));
 }
 fit();
 if(window.ResizeObserver)new ResizeObserver(fit).observe(host);
 else window.addEventListener('resize',fit);
}

// A fixed displacement field for the whole face, including the soft keys.
// Red and green encode horizontal and vertical offsets in CSS pixels. The
// glass is sampled only on resize, independently of the text being printed.
function fitGlass(){
 const screen=$('screen'),map=$('curve');
 const radius=glassBlur(window.devicePixelRatio);
 screen.style.setProperty('--diffusion',radius+'px');
 $('diffusion').setAttribute('stdDeviation',String(radius));
 if(!window.ResizeObserver||!window.SVGFEDisplacementMapElement)return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 let lastW,lastH;
 function resize(){
  const w=screen.offsetWidth,h=screen.offsetHeight;
  if(!w||!h||(w===lastW&&h===lastH))return;
  lastW=w;lastH=h;
  const glass=glassSurface(w,h);
  canvas.width=glass.width;canvas.height=glass.height;
  const pixels=ctx.createImageData(glass.width,glass.height);
  glass.paint(pixels.data);
  ctx.putImageData(pixels,0,0);
  map.setAttribute('href',canvas.toDataURL());
  screen.classList.add('curved');
 }
 resize();
 new ResizeObserver(resize).observe(screen);
}

function startTerminal(){
 $('screen').removeAttribute?.('data-warming');
 watchChoices();
 persist();
 if(restored&&hasPlayed()&&!['boot','status'].includes(s.phase)){
  // Older turns remain readable; replay the latest transaction on reconnect.
  const previous=restoreSave({version:s.version,seed:s.seed,actions:actions.slice(0,-1)});
  const boundary=previous?.logs.length||0;
  outputStatic(s.logs.slice(0,boundary));
  present([{text:'> RESUME',kind:'muted'},...s.logs.slice(boundary)]);
 }else present(s.logs);
}

// Prepare the screen before the very first character, even on a cold load.
// Use the fixed CSS fallback if the displacement map cannot be loaded.
async function powerOn(){
 if(!$('screen').style)return startTerminal();
 let deadline;
 try{
  placeTerminal();
  fitGlass();
  const ready=Promise.allSettled([document.fonts?.load('14px Plex','BOOT'),document.fonts?.load('14px Fusion','黎星')])
   .then(()=>document.fonts?.ready);
  await Promise.race([ready,new Promise(resolve=>{deadline=setTimeout(resolve,1200);})]);
 }catch{
  $('screen').classList.remove('curved');
 }finally{
  clearTimeout(deadline);
  startTerminal();
 }
}
powerOn();
