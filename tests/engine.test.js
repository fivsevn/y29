import test from 'node:test';
import assert from 'node:assert/strict';
import {VERSION,ENDINGS,fresh,step,channels,available,restoreSave} from '../signallock/engine.js';

function play(target,seed=42,returning=false){
 let s=fresh(seed,returning),actions=returning?['reconnect']:[];
 for(let count=0;count<150&&s.phase!=='ended';count++){
  const opts=available(s);let a;
  if(s.phase==='boot')a='status';else if(s.phase==='status')a='connect';else if(s.phase==='greeting')a='reply';else if(s.phase==='identity')a='identify';else if(s.phase==='review')a='next';
  else if(s.phase==='event')a=target===11||target===12?'protect':target===5?'bypass':'clean';
  else if(s.phase==='risk')a=target===12?'force':'cut';
  else if(s.phase==='final')a=target===10?'handshake':target===8?'release':'seal';
  else{
   const ps=channels(seed,s.round);let desired='remote',op='lock';
   if(target===2&&s.round>6)op='discard';
   if(target===3){desired=ps.some(p=>p.type==='spoof')?'spoof':'noise';}
   if(target===4&&(s.returning||s.round>1))op='verify';
   if(target===5)desired=ps.some(p=>p.type==='unknown')?'unknown':'remote';
   if(target===6)op='discard';
   if(target===7&&(s.returning||s.round>1)){desired=ps.some(p=>p.type==='noise')?'noise':'spoof';op='verify';}
   if(target===9)desired=ps.some(p=>p.type==='local')?'local':'remote';
   if(target===11)desired=ps.some(p=>p.type==='relay')?'relay':'remote';
   if(target===12){
    if(s.risks===0&&s.round>1){desired=ps.some(p=>p.type==='noise')?'noise':'spoof';op='verify';}
    else if(s.risks>0&&s.errors<2){desired=ps.some(p=>p.type==='spoof')?'spoof':'noise';op='lock';}
   }
   if(target===13)op=s.round<=3?'discard':s.round<=7?'verify':'lock';
   const p=ps.find(p=>p.type===desired)||ps[0];
   // Deliberately sample twice on exposure routes to exercise the actual risk phase.
   if((target===7||(target===12&&s.risks===0))&&s.round>1&&s.scanned.length===0){a='scan:'+ps.find(q=>q.id!==p.id).id;}
   else if(s.current!==p.id)a='scan:'+p.id;else a=op;
  }
  assert.ok(opts.includes(a),`target ${target}: illegal ${a} in ${s.phase}`);
  actions.push(a);s=step(s,a);
 }
 assert.equal(s.phase,'ended');return {s,actions};
}
for(const returning of [false,true])test(`all thirteen endings are playable and restorable after ${returning?'reconnect':'boot'}`,()=>{
 const seen=new Set();for(let id=1;id<=13;id++){const {s,actions}=play(id,42,returning);assert.equal(s.ending,id,`route ${id}: got ${s.ending}; ${JSON.stringify({...s,logs:undefined})}`);seen.add(s.ending);assert.deepEqual(restoreSave({version:VERSION,seed:42,actions}),s);}
 assert.equal(seen.size,ENDINGS.length);
});
test('reconnect opens a new conversation and a complete first round, without tutorial actions',()=>{
 const s=fresh(42,true);
 assert.equal(s.logs[0].text,'> RECONNECT');
 assert.match(s.logs.filter(x=>x.kind==='voice').map(x=>x.text).join('\n'),/^Y\. > .+\nARASHI > .+/);
 assert.match(s.logs.at(-1).text,/^RX 01$/);
 assert.deepEqual(available(s),['scan:A','scan:B','scan:C']);
 assert.deepEqual([s.round,s.scans,s.trace,s.errors,s.recovered.length],[1,0,0,0,0]);
 const load=actions=>restoreSave({version:VERSION,seed:42,actions});
 assert.deepEqual(load(['reconnect']),s);
 for(const a of available(s)){
  const first=step(s,a);
  assert.deepEqual(load(['reconnect',a]),first);
  const alternatives=available(first).filter(x=>x.startsWith('scan:'));
  assert.deepEqual(alternatives,available(s).filter(action=>action!==a));
  for(const other of alternatives){
   const changed=step(first,other);
   assert.deepEqual([changed.current,changed.trace],[other.slice(5),1]);
   assert.deepEqual(load(['reconnect',a,other]),changed);
   assert.ok(!available(changed).some(action=>action.startsWith('scan:')));
  }
  for(const choice of ['lock','verify','discard']){
   const result=step(first,choice);
   assert.equal(result.phase,'review');
   assert.deepEqual(load(['reconnect',a,choice]),result);
   assert.doesNotMatch(result.logs.slice(s.logs.length).map(x=>x.text).join('\n'),/Y\. >|decode 01|Y\.0529  OFFLINE/);
   assert.equal(step(result,'next').round,2);
  }
 }
 for(const invalid of [['reconnect','status'],['status','reconnect'],['reconnect','reconnect']])assert.equal(load(invalid),null);
});
test('the tutorial offers a real blind choice, then one switch without repeating the lesson',()=>{
 const actions=['status','connect','reply','identify'];
 const s=actions.reduce(step,fresh(88));
 const packets=channels(88,1);
 const load=(...scans)=>restoreSave({version:VERSION,seed:88,actions:[...actions,...scans]});
 const bad=p=>['noise','spoof','damaged'].includes(p.type);
 assert.deepEqual(available(s),['scan:A','scan:B','scan:C']);
 assert.deepEqual(packets.map(p=>p.id),['A','B','C']);
 assert.ok(packets.some(bad)&&packets.some(p=>!bad(p)));
 const positions=Array.from({length:50},(_,seed)=>channels(seed,1).find(bad).id);
 assert.deepEqual([...new Set(positions)].sort(),['A','B','C']);
 for(const p of packets){
  const action='scan:'+p.id;
  const first=step(s,action);
  assert.deepEqual([first.current,first.scans,first.trace,first.errors],[p.id,1,0,0]);
  assert.deepEqual(load(action),first);
  const lesson=first.logs.slice(s.logs.length).filter(x=>x.text.startsWith('Y. >'));
  assert.ok(lesson.length);
  assert.equal(step(first,action),first);
  assert.equal(step(first,'verify'),first);
  assert.equal(load(action,'verify'),null);
  for(const choice of ['lock','discard']){
   const review=step(first,choice);
   assert.match(review.logs.slice(first.logs.length).map(x=>x.text).join('\n'),/安全模块好像恢复了/);
   assert.ok(available(step(step(review,'next'),'scan:A')).includes('verify'));
  }
  assert.equal(step(first,'lock').errors,Number(bad(p)));
  for(const other of packets.filter(q=>q.id!==p.id)){
   const change='scan:'+other.id;
   const second=step(first,change);
   assert.deepEqual([second.current,second.scans,second.trace,second.errors],[other.id,2,1,0]);
   assert.deepEqual(load(action,change),second);
   assert.deepEqual(available(second).sort(),['discard','lock']);
   assert.equal(step(second,'verify'),second);
   assert.ok(second.logs.slice(first.logs.length).every(x=>!lesson.some(line=>line.text===x.text)));
   for(const again of available(s))assert.equal(step(second,again),second);
   assert.equal(step(second,'lock').errors,Number(bad(other)));
  }
 }
});
test('round two allows a single switch and only keeps the last signal',()=>{
 let s=['status','connect','reply','identify','scan:A','lock','next'].reduce(step,fresh(2));
 s=step(step(s,'scan:A'),'scan:B');assert.equal(s.current,'B');assert.equal(step(s,'scan:C'),s);assert.equal(step(s,'scan:A'),s);
 const p=channels(2,2)[1];s=step(s,'lock');assert.equal(s.history.at(-1).type,p.type);assert.equal(step(s,'lock'),s);
});
test('invalid or manipulated storage is rejected, legitimate save can resume mid-scan',()=>{
 for(const v of [null,{}, {version:5,seed:1,actions:[]},{version:VERSION,seed:1,actions:['lock']},{version:VERSION,seed:'x',actions:[]}])assert.equal(restoreSave(v),null);
 const s=restoreSave({version:1,seed:1,actions:['status','connect','scan:A']});assert.equal(s.current,'A');assert.equal(step(s,'lock').recovered.length,1);
});
test('500 deterministic mixed-action sessions terminate and stay within bounds',()=>{
 for(let seed=1;seed<=500;seed++){
  let s=fresh(seed),x=seed;
  for(let n=0;n<150&&s.phase!=='ended';n++){
   const opts=available(s);x=(Math.imul(x,1664525)+1013904223)>>>0;s=step(s,opts[x%opts.length]);
   assert.ok(s.trace>=0&&s.trace<=6);assert.ok(s.errors>=0&&s.errors<=3);assert.ok(s.round<=15);assert.ok(s.recovered.length<=12);assert.ok(s.scanned.length<=2);
  }
  assert.equal(s.phase,'ended',`seed ${seed}`);assert.ok(s.ending>=1&&s.ending<=13);
 }
});

export {play};

test('the identity question waits for an answer and both replies return to the same tutorial',()=>{
 let s=step(step(fresh(88),'status'),'connect');
 assert.equal(s.phase,'greeting');assert.deepEqual(available(s),['reply']);
 assert.equal(step(s,'scan:A'),s);
 const pending=restoreSave({version:VERSION,seed:88,actions:['status','connect']});
 assert.deepEqual(pending,s);
 s=step(s,'reply');assert.equal(s.phase,'identity');
 assert.deepEqual([s.round,s.scans,s.trace,s.errors,s.recovered.length],[1,0,0,0,0]);
 assert.deepEqual(available(s),['identify','deny']);
 assert.equal(s.logs.at(-1).text,'Y. > ......是黎星吗？');
 assert.equal(step(s,'reply'),s);
 assert.equal(step(s,'scan:A'),s);
 const actions=['status','connect','reply'];
 assert.deepEqual(restoreSave({version:VERSION,seed:88,actions}),s);
 const replies=[];
 for(const [action,answer] of [['identify','是我'],['deny','不是']]){
  const next=step(s,action);
  assert.deepEqual(available(next),['scan:A','scan:B','scan:C']);
  assert.deepEqual({...next,logs:[]},{...s,phase:'round',logs:[]});
  const [echo,response,...common]=next.logs.slice(s.logs.length).flatMap(x=>x.text.split('\n'));
  assert.equal(echo,'> '+answer);
  assert.match(response,/^Y\. > .+/);
  assert.equal(common[0],'Y. > 终端好像登记的是黎星。');
  replies.push(response);
  assert.deepEqual(restoreSave({version:VERSION,seed:88,actions:[...actions,action]}),next);
 }
 assert.notEqual(replies[0],replies[1]);
});
test('version 1 saves before the first scan upgrade to the new opening',()=>{
 const intro=['status','connect','reply','identify'];
 for(let i=0;i<=intro.length;i++){
  const actions=intro.slice(0,i);
  assert.deepEqual(restoreSave({version:1,seed:88,actions}),actions.reduce(step,fresh(88)));
 }
});
test('version 1 saves that picked A keep a safe signal even where the new A is noise',()=>{
 const actions=['status','connect','reply','identify','scan:A'];
 const first=restoreSave({version:1,seed:3,actions});
 const kept=step(first,'lock');
 assert.deepEqual([kept.history[0].type,kept.recovered.length,kept.errors],['remote',1,0]);
 assert.deepEqual(restoreSave({version:kept.version,seed:3,actions:[...actions,'lock']}),kept);
 const current=restoreSave({version:VERSION,seed:3,actions});
 assert.equal(step(current,'lock').errors,1);
});
test('older saves that already scanned A keep the original reading and do not invent an answer',()=>{
 const legacy=restoreSave({version:1,seed:88,actions:['status','connect','scan:A','lock']});
 const current=restoreSave({version:1,seed:88,actions:['status','connect','reply','scan:A','lock']});
 assert.deepEqual(legacy,current);
 assert.equal(legacy.phase,'review');
 const log=legacy.logs.map(x=>x.text).join('\n');
 assert.match(log,/RSSI -71 dBm \/ SNR \+13\.2 dB\nHOPS 2 \/ CRC OK/);
 assert.deepEqual([legacy.recovered[0].title,legacy.sync,legacy.errors],['门卡',1,0]);
 assert.doesNotMatch(log,/^> (是我|不是)$/m);
});

test('previous first-round checks still replay, pending tutorials wait for the safety module',()=>{
 for(const version of [1,2]){
  const save={version,seed:42,actions:['status','connect','reply','identify','scan:A']};
  const pending=restoreSave(save);
  assert.ok(!available(pending).includes('verify'));
  if(version===1)assert.doesNotMatch(pending.logs.at(-1).text,/换台/);
  const actions=[...save.actions,'verify'];
  const restored=restoreSave({...save,actions});
  assert.deepEqual([restored.phase,restored.verifies,restored.recovered.length],['review',1,1]);
  assert.deepEqual(restoreSave({seed:42,version:restored.version,actions:[...actions,'next']}),step(restored,'next'));
  assert.equal(restoreSave({...save,actions:[...actions,'verify']}),null);
  assert.equal(restoreSave({...save,actions:actions.slice(0,-2).concat('verify')}),null);
 }
});
