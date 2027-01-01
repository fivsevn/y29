// Controller unit tests with a minimal document double, not browser/visual QA.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';

function harness(initial={},fail=false){
 const elements=new Map(),handlers={},memory=new Map(Object.entries(initial));
 function element(){return {innerHTML:'',textContent:'',hidden:false,children:[],disabled:false,dataset:{},classList:{toggle(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v;},append(x){this.children.push(x);},replaceChildren(){this.children=[];},querySelectorAll(){return [];},showModal(){this.open=true;},close(){this.open=false;},scrollTop:0,scrollHeight:100,clientHeight:100};}
 globalThis.document={getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id);},createElement:element,addEventListener(type,f){handlers[type]=f;}};
 globalThis.window={matchMedia(){return {matches:true};}};
 globalThis.localStorage={getItem(k){if(fail)throw Error('Blocked');return memory.get(k)||null;},setItem(k,v){if(fail)throw Error('Quota');memory.set(k,v);}};
 const click=async(action)=>{handlers.click({target:{closest:()=>({dataset:{action},disabled:false})}});await Promise.resolve();};
 const settle=async()=>{for(let i=0;i<3000&&elements.get('log')?.attributes['data-output']==='busy';i++)await Promise.resolve();assert.equal(elements.get('log')?.attributes['data-output'],'idle');};
 return {elements,memory,click,settle,escape:(repeat=false)=>handlers.keydown({key:'Escape',repeat,preventDefault(){}}),command:command=>handlers.click({target:{closest:()=>({dataset:{command},disabled:false})}})};
}
test('controller starts, handles tutorial, stores transcript and ignores repeat lock',async t=>{
 t.mock.method(globalThis,'setTimeout',callback=>{queueMicrotask(callback);return 0;});
 const h=harness({'y29.arashi.session.v1':JSON.stringify({version:2,seed:42,actions:[]})});await import('../signallock/app.js?controller1');await h.settle();assert.match(h.elements.get('controls').innerHTML,/查看系统状态/);
 for(const a of ['status','connect','reply','identify','scan:A','lock']){await h.click(a);await h.settle();}
 assert.match(h.elements.get('shards').innerHTML,/1<span>/);assert.match(h.elements.get('controls').innerHTML,/下一段信号/);
 await h.click('lock');assert.equal(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions.length,6);
});
test('blind tuning precedes readings, the binary decision and the optional check',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const key='y29.arashi.session.v1',actions=['status','connect','reply','deny'];
 const setup=seed=>harness({[key]:JSON.stringify({version:2,seed,actions})});
 const h1=setup(3);await import('../signallock/app.js?blind-3');await h1.settle();
 const h=setup(42);await import('../signallock/app.js?blind-42');await h.settle();
 const el=id=>h.elements.get(id),buttons=()=>el('controls').innerHTML;
 // A carries noise in seed 3 and a clean signal in seed 42.
 assert.equal(h1.elements.get('controls').innerHTML,buttons());
 assert.deepEqual(Array.from(buttons().matchAll(/data-action="scan:(\w)"/g),x=>x[1]),['A','B','C']);
 assert.equal(new Set(Array.from(buttons().matchAll(/polyline points="([^"]+)"/g),x=>x[1])).size,3);
 assert.doesNotMatch(buttons(),/disabled|lock|discard|verify|RSSI|SNR|CRC|HOPS/);
 const lines=()=>el('lines').children.flatMap(x=>x.children.length?x.children:[x]).map(x=>x.innerHTML||x.textContent).join('\n');
 assert.match(lines(),/我也不知道你那边还能连过来多久。\nY\. > 先凑合着用一下。\nY\. > 好像有三路信号进来了。\nY\. > ……第二个插槽怎么还是空的。\nY\. > 还说已经买了呢。\nY\. > 算了。你看看先听哪一路。现在只能先听一路。$/);
 assert.doesNotMatch(lines(),/RSSI|安全模块/);
 // The paper holds the space vacated by the three keys while the packet is printed.
 el('lines').style={};el('lines').offsetTop=10;
 el('controls').offsetTop=515;el('controls').offsetHeight=126;el('log').scrollTop=400;
 await h.click('scan:B');
 assert.equal(el('lines').style.minHeight,'631px');
 await h.settle();
 assert.equal(el('lines').style.minHeight,'');
 assert.match(lines(),/RSSI.*SNR.*\n.*HOPS.*CRC.*\n.*以前调试这台机器.*你负责看读数。\n.*举着天线。\n.*操作说明。\n.*凭直觉。\n.*要留下来吗？也可以换一路再看看。不过\.{6}$/);
 assert.doesNotMatch(lines(),/验证|安全模块|过滤掉/);
 assert.match(buttons(),/class="actions decision"><button [^>]+>保留<\/button><button [^>]+>丢弃<\/button><\/div><div class="retune">换台/);
 assert.doesNotMatch(buttons(),/verify|验证并恢复|actions support/);
 assert.match(lines(),/field-snr.*signal-value bad.*\n.*field-crc.*signal-value bad/);
 await h.click('verify');await h.settle();
 assert.equal(JSON.parse(h.memory.get(key)).actions.at(-1),'scan:B');
 assert.doesNotMatch(buttons(),/wave|scan:B/);
 assert.match(buttons(),/scan:A.*scan:C/);
 await h.click('scan:C');await h.settle();
 assert.doesNotMatch(buttons(),/scan:|verify|验证并恢复|actions support/);
 assert.match(lines(),/field-crc.*signal-value pass/);
 assert.match(lines(),/你换台的时候，<span class="dropout".*aria-label="杂音".*<\/span>也听得见。/);
 assert.doesNotMatch(lines(),/隐去谁谁|那头|这边搞成/);
 assert.equal(el('trace').innerHTML,'1<span>/6</span>');
 assert.doesNotMatch(lines(),/安全模块|过滤掉/);
 for(const action of ['lock','next']){await h.click(action);await h.settle();}
 assert.match(lines(),/也听得见。\n.*杂音好像有点大。[\s\S]*SAVED[\s\S]*安全模块好像恢复了。.*验证[\s\S]*每段都要验证[\s\S]*过滤掉[\s\S]*RX 02$/);
 assert.doesNotMatch(lines(),/\/15|十五轮|轮内|满 6|干预 \+1|影响结局|场外支援|凭本事|猜拳|审查|审核/);
 assert.deepEqual(JSON.parse(h.memory.get(key)).actions,[...actions,'scan:B','scan:C','lock','next']);
 await h.click('scan:A');await h.settle();
 assert.match(buttons(),/class="actions decision">.*保留.*丢弃.*<div class="actions support"><button [^>]+>验证并恢复/);
});
test('HELP separates play, readings and status, then goes back to SYS',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const key='y29.arashi.session.v1';
 const h=harness({[key]:JSON.stringify({version:2,seed:42,actions:['reconnect','scan:A','verify']})});
 await import('../signallock/app.js?help-sections');await h.settle();
 const el=id=>h.elements.get(id),click=id=>el(id).onclick(),body=()=>el('dialogBody').innerHTML;
 const saved=h.memory.get(key);
 click('system');el('reader').scrollTop=12;click('help');
 assert.equal(el('helpPages').hidden,false);
 assert.match(body(),/15 轮.*12 段[\s\S]*凭运气[\s\S]*保留或丢弃.*换台[\s\S]*安全模块恢复后.*验证并恢复/);
 assert.doesNotMatch(body(),/RSSI|SNR|HOPS|CRC|FRAG|SYNC|TRACE|ERR|RUNTIME|干预次数|第一轮只有/);
 el('reader').scrollTop=50;click('readings');
 assert.deepEqual([...body().matchAll(/<dt>([^<]+)<\/dt>/g)].map(m=>m[1]),['RSSI','SNR','HOPS','CRC']);
 assert.equal(el('reader').scrollTop,0);
 el('reader').scrollTop=22;click('parameters');
 assert.equal(el('reader').scrollTop,0);
 assert.deepEqual([...body().matchAll(/<dt>([^<]+)<\/dt>/g)].map(m=>m[1]),['FRAG','SYNC','TRACE','ERR','RUNTIME']);
 assert.match(body(),/本局干预次数　1/);
 assert.doesNotMatch(body(),/RSSI|SNR|HOPS|CRC|盲选/);
 assert.deepEqual(['flow','readings','parameters'].map(id=>el(id).attributes['aria-pressed']),['false','false','true']);
 click('flow');assert.equal(el('flow').attributes['aria-pressed'],'true');
 click('parameters');click('closeDialog');assert.equal(el('dialogTitle').textContent,'SYS');
 assert.equal(el('reader').scrollTop,12);assert.equal(el('helpPages').hidden,true);
 click('closeDialog');assert.equal(h.memory.get(key),saved);
});
test('legacy first scan resumes with live counters and reconnect clears them',async t=>{
 t.mock.method(globalThis,'setTimeout',callback=>{queueMicrotask(callback);return 0;});
 const key='y29.arashi.session.v1';
 const h=harness({[key]:JSON.stringify({version:1,seed:42,actions:['status','connect','scan:A']})});
 await import('../signallock/app.js?legacy-scan');await h.settle();
 const counters=()=>['shards','sync','trace','errors'].map(id=>{
  const el=h.elements.get(id);
  return parseInt(id==='sync'?el.textContent:el.innerHTML,10);
 });
 assert.match(h.elements.get('controls').innerHTML,/data-action="lock"/);
 assert.deepEqual(counters(),[0,0,0,0]);
 for(const a of ['lock','next','scan:A','scan:B']){await h.click(a);await h.settle();}
 assert.deepEqual(counters(),[1,1,1,0]);
 h.elements.get('restart').onclick();assert.equal(h.elements.get('dialog').open,true);
 h.command('confirm-restart');await h.settle();
 assert.deepEqual(counters(),[0,0,0,0]);
 assert.deepEqual(JSON.parse(h.memory.get(key)).actions,[]);
});
test('reaching an ending unlocks the archive and reconnect preserves it',async t=>{
 t.mock.method(globalThis,'setTimeout',callback=>{queueMicrotask(callback);return 0;});
 const h=harness({'y29.arashi.session.v1':JSON.stringify({version:1,seed:42,actions:[]})});
 await import('../signallock/app.js?archive-reconnect');await h.settle();
 const archive=h.elements.get('archive');
 assert.equal(archive.hidden,true);
 assert.equal(h.elements.get('boot').hidden,true);
 // With seed 42, locking C, C, B after the tutorial yields three errors.
 for(const a of ['status','connect','reply','identify','scan:A','lock','next','scan:C','lock','next','scan:C','lock','next','scan:B','lock']){
  await h.click(a);await h.settle();
 }
 assert.equal(archive.hidden,false);
 assert.equal(h.elements.get('boot').hidden,false);
 assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.archive.v1')),[3]);
 h.command('archive');
 assert.equal(h.elements.get('dialogTitle').textContent,'ARCHIVE');
 assert.equal(h.elements.get('system').hidden,true);
 h.elements.get('closeDialog').onclick();
 assert.equal(h.elements.get('dialog').open,false);
 assert.match(h.elements.get('controls').innerHTML,/data-command="archive"/);
 h.command('restart');await h.settle();
 assert.match(h.elements.get('controls').innerHTML,/scan:A.*scan:B.*scan:C/);
 assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions,['reconnect']);
 const opening=h.elements.get('lines').children.map(x=>x.textContent).join('\n');
 assert.match(opening,/RECONNECT.*\nY\. > 他.*\nARASHI >/);
 assert.doesNotMatch(opening,/三路信号|是黎星吗|安全模块/);
 assert.equal(archive.hidden,false);
 archive.onclick();assert.equal(h.elements.get('dialog').open,true);
 assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.archive.v1')),[3]);
});
test('BOOT replays the tutorial even after an immediate reload and leaves RESET and endings intact',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const key='y29.arashi.session.v1',archive='y29.arashi.archive.v1';
 const h=harness({[key]:JSON.stringify({version:3,seed:42,actions:['reconnect','scan:A']}),[archive]:'[3,5]'});
 await import('../signallock/app.js?boot-choice');await h.settle();
 const click=id=>h.elements.get(id).onclick(),before=h.memory.get(key);
 click('system');click('boot');
 assert.match(h.elements.get('dialogBody').innerHTML,/confirm-boot/);
 h.command('cancel');
 assert.equal(h.memory.get(key),before);
 click('system');click('boot');h.command('confirm-boot');await h.settle();
 assert.equal(h.elements.get('dialog').open,false);
 assert.deepEqual(JSON.parse(h.memory.get(key)).actions,[]);
 assert.equal(h.memory.get(archive),'[3,5]');
 assert.match(h.elements.get('controls').innerHTML,/查看系统状态/);
 const reloaded=harness(Object.fromEntries(h.memory));
 await import('../signallock/app.js?boot-reload');await reloaded.settle();
 const el=id=>reloaded.elements.get(id);
 assert.equal(el('lines').children[0].textContent,'> BOOT');
 for(const a of ['status','connect','reply','identify','scan:A']){await reloaded.click(a);await reloaded.settle();}
 assert.match(el('controls').innerHTML,/保留.*丢弃/);
 assert.doesNotMatch(el('controls').innerHTML,/verify/);
 el('system').onclick();el('restart').onclick();reloaded.command('confirm-restart');await reloaded.settle();
 assert.deepEqual(JSON.parse(reloaded.memory.get(key)).actions,['reconnect']);
 assert.equal(reloaded.memory.get(archive),'[3,5]');
});
test('blocked browser storage never prevents playing',async t=>{
 t.mock.method(globalThis,'setTimeout',callback=>{queueMicrotask(callback);return 0;});
 t.mock.method(Date,'now',()=>42);const h=harness({},true);await import('../signallock/app.js?controller2');await h.settle();for(const a of ['status','connect','reply','deny','scan:A','lock']){await h.click(a);await h.settle();}
 assert.match(h.elements.get('saveStatus').textContent,/存储不可用/);assert.match(h.elements.get('shards').innerHTML,/1<span>/);
});
test('corrupt save resets safely; archive strings cannot inject markup',async t=>{
 t.mock.method(globalThis,'setTimeout',callback=>{queueMicrotask(callback);return 0;});
 const h=harness({'y29.arashi.session.v1':'{broken','y29.arashi.archive.v1':'[1,"<script>",99,1]'});await import('../signallock/app.js?controller3');await h.settle();
 h.elements.get('archive').onclick();assert.equal(h.elements.get('dialog').open,true);assert.match(h.elements.get('dialogBody').innerHTML,/1 \/ 13/);assert.doesNotMatch(h.elements.get('dialogBody').innerHTML,/<script>/);
});
test('all local page assets exist and load without external services',async()=>{
 for(const file of ['index.html','signallock/index.html']){
  const html=await readFile(new URL('../'+file,import.meta.url),'utf8');assert.match(html,/<html lang="zh-CN"/);assert.match(html,/name="viewport"/);
  for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   const target=match[1].split('?')[0];assert.ok(!/^https?:/.test(target));const p=resolve(dirname(new URL('../'+file,import.meta.url).pathname),target,target.endsWith('/')?'index.html':'');await readFile(p);
  }
 }
});

test('terminal prints lines and selected characters, blocks overlapping actions and cancels output on restart',async()=>{
 const h=harness(),timers=[],originalTimeout=globalThis.setTimeout;
 window.matchMedia=()=>({matches:false});
 globalThis.setTimeout=callback=>{timers.push(callback);return timers.length;};
 const tick=async()=>{timers.shift()?.();for(let i=0;i<8;i++)await Promise.resolve();};
 const drain=async()=>{for(let i=0;timers.length&&i<1000;i++)await tick();assert.equal(timers.length,0);};
 try{
  await import('../signallock/app.js?animated');
  const lines=h.elements.get('lines');
  assert.deepEqual(lines.children.map(x=>x.textContent),['>']);
  assert.match(lines.children[0].className,/printing/);
  assert.doesNotMatch(h.elements.get('controls').innerHTML,/查看系统状态/);
  await tick();assert.equal(lines.children[0].textContent,'> ');
  await h.click('status');assert.equal(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions.length,0);
  await drain();assert.equal(lines.children.length,3);
  assert.ok(lines.children.every(x=>!x.className.includes('printing')));
  assert.match(h.elements.get('controls').innerHTML,/查看系统状态/);
  await h.click('status');
  assert.equal(lines.children.at(-1).textContent,'> 查看系统状态');
  await tick();assert.equal(lines.children.at(-1).textContent,'HOST   STORY_TELLER');
  await tick();assert.equal(lines.children.at(-1).textContent,'RELAY  Y.0529');
  for(let i=0;i<30&&lines.children.at(-1).textContent!=='[';i++)await tick();
  assert.equal(lines.children.at(-1).textContent,'[');
  assert.match(lines.children.at(-1).className,/printing/);
  await h.click('connect');assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions,['status']);
  h.elements.get('restart').onclick();
  // Confirm via the real delegated click handler using a command button.
  h.command('confirm-restart');
  await drain();assert.equal(lines.children.length,3);
  assert.ok(lines.children.every(x=>!x.className.includes('printing')));
  assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions,[]);
  await h.click('status');await drain();
  assert.ok(lines.children.some(x=>x.textContent==='[提示：脑干诱发电位丢失。]'));
  assert.equal(lines.children.at(-1).textContent,'UPLOAD  99.7%');
  await h.click('connect');await drain();
  assert.match(h.elements.get('controls').innerHTML,/REPLY/);
  assert.doesNotMatch(h.elements.get('controls').innerHTML,/data-action="scan:/);
  await h.click('reply');
  await h.click('identify');await drain();
  assert.equal(lines.children.at(-1).textContent,'Y. > ......是黎星吗？');
  assert.match(h.elements.get('controls').innerHTML,/是我.*不是/);
  assert.doesNotMatch(h.elements.get('controls').innerHTML,/data-action="scan:/);
  await h.click('deny');await h.click('identify');await drain();
  const answers=lines.children.map(x=>x.textContent).filter(x=>x==='> 是我'||x==='> 不是');
  assert.deepEqual(answers,['> 不是']);
  assert.match(lines.children.at(-1).textContent,/现在只能先听一路。$/);
 }finally{globalThis.setTimeout=originalTimeout;}
});

for(const reduced of [false,true])test(`mixed terminal pacing survives motion preference (${reduced}) and saved startup`,async t=>{
 const h=harness({'y29.arashi.session.v1':JSON.stringify({version:1,seed:123,actions:['status']})}),timers=[];
 window.matchMedia=()=>({matches:reduced});
 t.mock.method(globalThis,'setTimeout',(callback,delay)=>{timers.push({callback,delay});return timers.length;});
 const tick=async()=>{const timer=timers.shift();assert.ok(timer);timer.callback();for(let i=0;i<8;i++)await Promise.resolve();return timer.delay;};
 await import(`../signallock/app.js?mixed-${reduced}`);
 const lines=h.elements.get('lines');
 assert.deepEqual(lines.children.map(x=>x.textContent),['>']);
 assert.equal(h.elements.get('log').attributes['data-output'],'busy');
 await tick();assert.equal(lines.children[0].textContent,'> ');
 for(let i=0;lines.children.length<4&&i<300;i++)await tick();
 assert.equal(lines.children.at(-1).textContent,'HOST   STORY_TELLER');
 assert.ok(timers[0].delay>=400);
 await tick();assert.equal(lines.children.length,5);
 assert.equal(lines.children.at(-1).textContent,'RELAY  Y.0529');
 assert.ok(timers[0].delay>=400);
 await tick();assert.equal(lines.children.length,6);
 assert.equal(lines.children.at(-1).textContent,'BODY   NO SIGNAL');
 for(let i=0;lines.children.at(-1).textContent!=='['&&i<40;i++)await tick();
 assert.equal(lines.children.at(-1).textContent,'[');
 await tick();assert.equal(lines.children.at(-1).textContent,'[提');
 for(let i=0;timers.length&&i<1000;i++)await tick();
 assert.equal(timers.length,0);
 assert.equal(h.elements.get('log').attributes['data-output'],'idle');
 assert.equal(lines.children.at(-1).textContent,'UPLOAD  99.7%');
 assert.deepEqual(JSON.parse(h.memory.get('y29.arashi.session.v1')).actions,['status']);
 await h.click('connect');
 assert.match(h.elements.get('controls').innerHTML,/CONNECTING/);
 assert.doesNotMatch(h.elements.get('controls').innerHTML,/REPLY/);
 for(let i=0;timers.length&&i<1000;i++)await tick();
 assert.match(h.elements.get('controls').innerHTML,/REPLY/);
 assert.doesNotMatch(h.elements.get('controls').innerHTML,/CONNECTING/);
});
test('the same two-line keys page the active buffer without losing a reading position',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const h=harness(),el=id=>h.elements.get(id);
 const original=globalThis.getComputedStyle;
 globalThis.getComputedStyle=()=>({lineHeight:'21px'});
 t.after(()=>{if(original)globalThis.getComputedStyle=original;else delete globalThis.getComputedStyle;});
 await import('../signallock/app.js?two-lines');await h.settle();
 const log=el('log'),reader=el('reader');
 Object.assign(log,{scrollHeight:600,clientHeight:240,scrollTop:360});
 log.onscroll();
 assert.equal(el('down').disabled,true);
 el('up').onclick();assert.equal(log.scrollTop,318);
 el('up').onclick();assert.equal(log.scrollTop,276);
 Object.assign(reader,{scrollHeight:300,clientHeight:240});
 el('system').onclick();el('help').onclick();
 assert.equal(el('session').inert,true);
 assert.equal(el('up').disabled,true);
 el('down').onclick();assert.equal(reader.scrollTop,42);
 el('down').onclick();assert.equal(reader.scrollTop,60);
 assert.equal(el('down').disabled,true);
 el('closeDialog').onclick();
 assert.equal(el('dialogTitle').textContent,'SYS');
 assert.equal(el('session').inert,true);
 assert.equal(el('system').hidden,true);
 el('closeDialog').onclick();
 assert.equal(el('session').inert,false);
 assert.equal(log.scrollTop,276);
 el('down').onclick();assert.equal(log.scrollTop,318);
 el('down').onclick();assert.equal(log.scrollTop,360);
 assert.equal(el('down').disabled,true);
});

test('one corner key returns one level and restores SYS without changing the game',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const key='y29.arashi.session.v1';
 const h=harness({[key]:JSON.stringify({version:1,seed:42,actions:['status']}),'y29.arashi.archive.v1':'[3]'});
 await import('../signallock/app.js?back-level');await h.settle();
 const el=id=>h.elements.get(id),click=id=>el(id).onclick();
 const previous=h.memory.get(key);
 const expectPage=title=>{
  assert.equal(el('dialog').open,!!title);
  assert.equal(el('session').inert,!!title);
  assert.equal(el('system').hidden,!!title);
  assert.equal(el('closeDialog').hidden,!title);
  if(title){
   assert.equal(el('dialogTitle').textContent,title);
   assert.equal(el('functions').hidden,title!=='SYS');
  }
 };
 for(const [item,title,offset] of [['help','HELP',0],['archive','ARCHIVE',20],['restart','RESET',40],['boot','BOOT',60]]){
  click('system');expectPage('SYS');
  el('reader').scrollTop=offset;
  click(item);expectPage(title);
  assert.equal(el('reader').scrollTop,0);
  click('closeDialog');expectPage('SYS');
  assert.equal(el('reader').scrollTop,offset);
  click('closeDialog');expectPage('');
  assert.equal(h.memory.get(key),previous);
 }
 click('system');click('help');h.escape();expectPage('SYS');
 h.escape(true);expectPage('SYS');
 h.escape();expectPage('');
 click('system');click('restart');h.command('cancel');expectPage('');
 assert.equal(h.memory.get(key),previous);
 click('system');click('restart');h.command('confirm-restart');await h.settle();expectPage('');
 assert.deepEqual(JSON.parse(h.memory.get(key)).actions,['reconnect']);
 click('system');click('closeDialog');expectPage('');
});

test('the receiver is silent by default and a channel interrupts its tuning sweep',async t=>{
 t.mock.method(globalThis,'setTimeout',fn=>{queueMicrotask(fn);return 0;});
 const h=harness({'y29.arashi.session.v1':JSON.stringify({version:3,seed:42,actions:['status','connect','reply']})});
 const playback=[];
 window.AudioContext=class {
  state='running';
  createBuffer(channels,length,rate){
   const samples=new Float32Array(length);
   return {duration:length/rate,getChannelData:()=>samples};
  }
  createBufferSource(){
   return {connect(){},start(){playback.push(this.buffer.duration);},stop(){playback.push('stop');}};
  }
 };
 await import('../signallock/app.js?receiver');await h.settle();
 const tap=id=>h.elements.get(id).onclick();
 tap('system');assert.deepEqual(playback,[]);
 tap('sound');tap('closeDialog');
 await h.click('identify');await h.settle();
 assert.equal(playback.at(-1),1.86);
 await h.click('scan:B');await h.settle();
 assert.deepEqual(playback.slice(-2),['stop',.28]);
 await h.click('scan:C');await h.settle();
 assert.deepEqual(playback.slice(-4),['stop',.45,'stop',.34]);
 tap('system');tap('sound');assert.equal(playback.at(-1),'stop');
 const muted=playback.length;tap('closeDialog');
 await h.click('lock');await h.settle();
 assert.equal(playback.length,muted);
});

test('the receiver keeps the original sine click before any radio effects',async()=>{
 const {cueSamples}=await import('../signallock/cues.js');
 const click=cueSamples('key');
 assert.equal(click.length,1920);
 for(const channel of ['receive','retune'])assert.deepEqual(cueSamples(channel).slice(0,click.length),click);
 for(let i=0;i<click.length;i++){
  const t=i/24000;
  const original=.025*Math.pow(.04,Math.min(1,t/.075))*Math.sin(2*Math.PI*760*t);
  assert.ok(Math.abs(click[i]-original)<1e-8);
 }
});
