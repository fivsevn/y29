import {VERSION,REPLIES,ENDINGS,fresh,step,available,restoreSave} from './engine.js?v=tube-8';
import {glassBlur,glassSurface,pulseCursor,portrait,portraitScale} from './display.js?v=tube-14';
const $=id=>document.getElementById(id), SAVE='y29.arashi.session.v1', ARCHIVE='y29.arashi.archive.v1';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let storageOK=true;
function read(key){let raw;try{raw=localStorage.getItem(key);}catch{storageOK=false;return null;}try{return JSON.parse(raw);}catch{return null;}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{storageOK=false;}storageStatus();}
function storageStatus(){$('saveStatus').textContent=storageOK?'':'存储不可用，关闭后进度不保留';}
const stored=read(SAVE);let s=restoreSave(stored), actions=s?stored.actions:[], follow=true,busy=false,epoch=0;
const restored=!!s;if(!s)s=fresh();
const savedArchive=read(ARCHIVE);let discovered=Array.isArray(savedArchive)?[...new Set(savedArchive.filter(x=>Number.isInteger(x)&&x>=1&&x<=13))]:[];
let audio=null,soundOn=false;
function soundLabel(state=soundOn?'ON':'OFF'){$('sound').textContent=`SND ${state}`;$('sound').setAttribute('aria-label',state==='ON'?'声音：开':state==='OFF'?'声音：关':'声音不可用');}
function beep(){if(!soundOn)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=s.phase==='ended'?420:760;g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.075);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.08);}catch{soundOn=false;soundLabel('N/A');$('sound').setAttribute('aria-pressed','false');}}
function persist(){write(SAVE,{version:VERSION,seed:s.seed,actions});if(s.ending&&!discovered.includes(s.ending)){discovered.push(s.ending);write(ARCHIVE,discovered);}}
const labels={
 status:'查看系统状态',connect:'接入信号',...REPLIES,
 lock:'锁定',verify:'验证并恢复',discard:'丢弃',next:'下一段信号',
 cut:'切断并封存',force:'强行继续',protect:'保护中继',clean:'清理缓存',
 bypass:'放行未知节点',seal:'封存结构',release:'保持无载体运行',handshake:'回应 Y.0529'
};
const costs={force:'TRACE 2 / ERR +1',protect:'TRACE −1',clean:'ERR −1 / 审查 +1',bypass:'TRACE +1'};
function button(action){
 const reply=action==='reply'?' aria-label="回复 ？ / REPLY"':'';
 const cost=costs[action]?`<small>${costs[action]}</small>`:'';
 return `<button data-action="${action}"${reply} class="${action==='force'?'danger':''}">${labels[action]}${cost}</button>`;
}
function render(){
 $('shards').innerHTML=`${String(s.recovered.length).padStart(2,'0')}<span>/12</span>`;
 $('sync').textContent=String(s.sync).padStart(2,'0');
 $('trace').innerHTML=`${s.trace}<span>/6</span>`;$('errors').innerHTML=`${s.errors}<span>/3</span>`;
 $('trace').classList.toggle('critical',s.trace>=5);$('errors').classList.toggle('critical',s.errors>0);
 $('archive').hidden=discovered.length===0;
 const opts=available(s);
 let html='';
 if(s.phase==='round'&&opts.some(a=>a.startsWith('scan:'))){
  // The receiver has three fixed keys, even when only A is live in the tutorial.
  html='<div class="channels">';
  for(const id of ['A','B','C']){
   const enabled=opts.includes('scan:'+id),selected=s.current===id;
   const label=selected?'当前信道':enabled?'扫描':'未开放信道';
   html+=`<button data-action="scan:${id}" aria-label="${label} ${id}" aria-pressed="${selected}" ${enabled?'':'disabled'}>CH.${id}</button>`;
  }
  html+='</div>';
 }
 if(s.phase==='ended'){
  // The ending name and code have just been printed in the transcript.
  html=`<div class="actions"><button data-command="restart">重新连接</button><button data-command="archive">档案 ${discovered.length}/13</button></div>`;
 }else if(s.phase==='greeting'&&busy){
  html='<div class="actions"><button disabled aria-label="CONNECTING">接入信号</button></div>';
 }else if(s.phase!=='boot'||!busy){
  const actions=opts.filter(a=>!a.startsWith('scan:'));
  const stacked=['event','risk','final'].includes(s.phase)&&actions.length>1;
  if(actions.length)html+=`<div class="actions${stacked?' choices':''}">${actions.map(button).join('')}</div>`;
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
function addLine(entry,continuation=false,scroll=true){
 const div=document.createElement('div');div.className=entry.kind+(continuation?' continuation':'');
 const markup=metricMarkup(entry.text);
 if(markup){div.className+=' signal-metrics';div.innerHTML=markup;}else div.textContent=entry.text;
 $('lines').append(div);if(scroll)scrollOutput();return div;
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function outputStatic(entries){
 for(const entry of entries)entry.text.split('\n').forEach((text,i)=>addLine({kind:entry.kind,text},i>0,false));
 scrollOutput();
}
// A command or a voice is typed. Equipment readings arrive one line at
// a time, with a longer pause after speech before another line can follow.
async function output(entries,myEpoch){
 for(const entry of entries){
  const lines=entry.text.split('\n');
  for(const [index,text] of lines.entries()){
   if(myEpoch!==epoch)return;
   const voice=entry.kind==='voice',deliberate=entry.reveal==='type';
   const typed=voice||deliberate||entry.kind==='boot'||text.startsWith('>');
   const div=addLine({kind:entry.kind,text:typed?'':text},index>0);
   if(typed){
    div.className+=' printing';
    let tick=0;
    for(const char of text){
     if(myEpoch!==epoch)return;
     div.textContent+=char;
     scrollOutput();
     const delay=voice||deliberate?68:[45,75,40,90,55,60][tick++%6];
     await pause(/[，。！？]/.test(char)?delay+115:delay);
    }
    div.className=div.className.replace(' printing','');
   }
   await pause(voice||deliberate?820:entry.kind==='boot'?290:460);
  }
 }
}
async function present(entries,echo){
 const myEpoch=epoch;busy=true;$('log').setAttribute('data-output','busy');render();
 if(echo){
  addLine({kind:'muted',text:'> '+echo});
  await pause(330);
 }
 await output(entries,myEpoch);
 if(myEpoch!==epoch)return;
 busy=false;$('log').setAttribute('data-output','idle');render();scrollOutput();$('announcement').textContent=entries.at(-1)?.text||'';
}
async function perform(action){
 if(busy||!available(s).includes(action))return;
 follow=true;
 const before=s.logs.length;
 s=step(s,action);actions.push(action);persist();beep();
 // Spoken replies are already in the transcript, including after a reload.
 await present(s.logs.slice(before),REPLIES[action]?null:labels[action]);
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
 finishRows();
 const menu=title==='SYS';
 menuOffset=panel.open&&!$('functions').hidden?reader.scrollTop:null;
 $('dialogTitle').textContent=title;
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
function restart(){
 if(s.phase==='ended'||!actions.length){reset();return;}
 show('RESET','<p>重新连接会清除本局进度。<br>已发现的结局会保留。</p><div class="actions"><button data-command="cancel">继续本局</button><button data-command="confirm-restart" class="danger">重新连接</button></div>');
}
function reset(){
 if(panel.open)resume();
 epoch++;busy=false;s=fresh();actions=[];follow=true;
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
const initialHelp=`<p>第一轮只有 A。每轮最多扫描两路。<br>再扫一路，追踪加一，不能切回。</p>
<dl>
 <dt>锁定</dt><dd>直接写入。损坏、空白或伪造的数据会增加错误。</dd>
 <dt>验证</dt><dd>追踪加一。修复受损数据，拦截空包和伪造信号，隔离未知来源。有效数据写入后，追踪减一。</dd>
 <dt>丢弃</dt><dd>追踪减一，同步归零。</dd>
</dl>
<dl>
 <dt>RSSI</dt><dd>越接近 0，信号越强。</dd>
 <dt>SNR</dt><dd>越高，杂音越少。</dd>
 <dt>HOPS</dt><dd>0 表示本地。跳数过多要当心。</dd>
 <dt>CRC</dt><dd>OK 仅表示数据完整。</dd>
</dl>
<dl>
 <dt>FRAG</dt><dd>碎片。收集 12 个或完成 15 轮后结算。</dd>
 <dt>SYNC</dt><dd>连续同步次数。</dd>
 <dt>TRACE</dt><dd>追踪达到 6 时，可以切断连接，或增加一次错误强行继续。</dd>
 <dt>ERR</dt><dd>累计 3 次错误，连接终止。</dd>
</dl>
<p class="muted">进度只保存在当前浏览器。</p>`;
$('system').onclick=()=>show('SYS');
$('help').onclick=()=>show('HELP',initialHelp);
$('archive').onclick=archive;
$('restart').onclick=restart;
$('closeDialog').onclick=back;
$('sound').onclick=()=>{soundOn=!soundOn;soundLabel();$('sound').setAttribute('aria-pressed',String(soundOn));beep();};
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
 if(restored&&!['boot','status'].includes(s.phase)){
  // Older turns remain readable; replay the latest transaction on reconnect.
  const previous=restoreSave({version:VERSION,seed:s.seed,actions:actions.slice(0,-1)});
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
