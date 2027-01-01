/* Pure deterministic game model. No network, storage or UI dependencies. */
export const VERSION = 3;
export const REPLIES = {reply:'？',identify:'是我',deny:'不是'};
export const ENDINGS = [
  ['稳定恢复','STABLE RESTORE','记忆已完整。意识结构稳定。','终端没有再要求你证明什么。光标仍在下一行等待。'],
  ['残缺自我','PARTIAL SELF','部分记忆缺失。进程仍在运行。','留下的不是全部。但这一次，没有人替空白补上答案。'],
  ['数据损坏','CORRUPTED SELF','错误达到阈值。身份无法验证。','ARASHI > 我应该是阿岚吧。'],
  ['过度控制','OVERCONTROL','终端已接管信号筛选。自主响应被过滤。','ARASHI > 你到底是来救我的，还是来替我说话的？'],
  ['盲目信任','BLIND TRUST','未知节点已获得访问权限。','终端回应了你的每一次接纳。只是，并不是每一次都来自同一个人。'],
  ['零信任','ZERO TRUST','链路安全。可恢复内容不足。','ARASHI > 挺安全的。\nARASHI > 就是没剩多少我。'],
  ['追踪暴露','TRACE LOST','外部追踪已确认。连接已主动切断。','你保住了本次档案。远端最后一次回应，停在传输途中。'],
  ['无载体','NO SHELL','载体未检出。意识持续在线。','ARASHI > 那就不回去了。'],
  ['本地终端','LOCAL HOST','来源：本地。主机：当前设备。','你断开了远端接收。\n信号没有消失。'],
  ['Y.0529','Y.0529','02 / 05 / 09 校验通过。握手已接受。','UNKNOWN > 还在吗？'],
  ['STORY_TELLER','STORY_TELLER','中继保护完成。节点数量：13。','NODE 02 ... ONLINE\nNODE 07 ... ONLINE\nNODE 11 ... ONLINE\nARASHI > 原来不止我一个。'],
  ['TEMPEST','TEMPEST','路径强制打开。进程不稳定。目标未知。','TEMPEST // ACTIVE'],
  ['未决','UNRESOLVED','身份分类失败。状态：在线。','ARASHI > 哈哈。'],
].map((e,i)=>({id:i+1,name:e[0],code:e[1],status:e[2],text:e[3]}));

// Twenty-four signal records. These are game fragments, not novel canon.
const RECORDS = [
 ['桥下','纸箱边沿被雨水浸湿。','雨声不是错误。'],
 ['水塔','楼顶的风把后半句话吹散。','这里有一段没有说完的对话。'],
 ['木桶','鱼尾在桶里轻轻碰了一下。','声音很小，但时间戳连续。'],
 ['饭桌','桌上多放了一副碗筷。','附加的数据不一定是多余数据。'],
 ['旧稿','文档最后一页没有句号。','不要自动补全文本。'],
 ['拳套','绑带松开，又被重新缠好。','动作被重复记录。'],
 ['火光','炉火还没有熄。','温度字段缺失，不等于没有温度。'],
 ['群聊','有人问今晚在哪里吃饭。','离线的账号仍保留在列表里。'],
 ['门卡','一张没有使用痕迹的门卡。','有效凭证不能证明有人回去过。'],
 ['车站','一班车离开了，画面没有跟上。','记录者选择留在原地。'],
 ['回声','同一个字从两条路径抵达。','重复信号不能算作两个人。'],
 ['空行','整段文本只剩下一个换行符。','空白也可能是主动保留的。'],
 ['湖面','浮标动了一下。','弱信号不是无效信号。'],
 ['纸袋','纸袋里有两份还热着的食物。','归属字段为空。'],
 ['烟盒','手停在货架前，又收了回来。','没有发生的动作，也被写进日志。'],
 ['母语','未识别的音节后面跟着一声笑。','翻译模块并不认识所有声音。'],
 ['夜路','路灯一盏一盏经过。','跳数较多，但路径没有断裂。'],
 ['旧窗','窗口被关掉，进程却没有结束。','关闭界面不等于停止运行。'],
 ['断句','那句话只保留下来前一半。','它未必需要被补成另一半。'],
 ['清晨','有人把椅子摆回原来的位置。','这不是系统要求的动作。'],
 ['静默','传输没有语音，只有环境声。','说话不是唯一的在线证明。'],
 ['盲点','记录里有一小块无法读取的区域。','修复可能覆盖原本的数据。'],
 ['剩饭','锅底还留着一点汤。','记录没有提供接下来发生的事。'],
 ['光标','光标停在一个没有发出的问号后面。','发送者仍未按下确认。'],
];
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export function channels(seed,round,version=VERSION){
 const rand=rng(seed+round*997), record=RECORDS[Math.floor(rand()*RECORDS.length)];
 const alt=[null,'remote','unknown','local','relay','unknown','local','relay','unknown','local','local','relay','unknown','local','relay','damaged'][round];
 const packet=(type)=>({type,title:record[0],text:record[1],note:record[2],key:[2,5,9].includes(round)&&type==='remote'?String(round).padStart(2,'0'):null,
   rssi:type==='spoof'?-31:-Math.floor(55+rand()*30),snr:type==='noise'?'1.2':type==='damaged'?'4.8':(8+rand()*8).toFixed(1),
   hops:type==='local'?0:type==='spoof'?19:type==='unknown'?7:2,
   crc:['noise','damaged'].includes(type)?'FAIL':'OK'});
 // A saved v1 tutorial already received A before there were three choices.
 if(version===1&&round===1)return [{...packet('remote'),id:'A'}];
 const items=[packet('remote'),packet(alt),packet(rand()>.45?'spoof':'noise')];
 for(let i=items.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[items[i],items[j]]=[items[j],items[i]];}
 return items.map((p,i)=>({...p,id:'ABC'[i]}));
}
export function fresh(seed=Date.now(),returning=false){
 const logs=returning?[
  {kind:'boot',text:'> RECONNECT'},
  {kind:'voice',text:'Y. > 他刚才还在问，你会不会回来。'},
  {kind:'voice',text:'ARASHI > 我问的是，回来的还是不是你。'},
  {kind:'muted',text:'RX 01'}
 ]:[{kind:'boot',text:'> BOOT\n> NODE  ARASHI\n> USER  黎星'}];
 return {version:VERSION,seed:seed>>>0,returning,phase:returning?'round':'boot',round:1,scanned:[],current:null,trace:0,errors:0,sync:0,best:0,recovered:[],locks:0,verifies:0,rejects:0,unknown:0,local:0,relay:0,risks:0,scans:0,ending:null,history:[],logs};
}
const log=(s,text,kind='normal',reveal)=>s.logs.push({text,kind,...(reveal?{reveal}:{})});
function end(s,id){
 s.phase='ended';s.ending=id;
 const e=ENDINGS[id-1];
 log(s,`END ${String(id).padStart(2,'0')}  ${e.name}\n${e.status}`,'accent');
 log(s,e.text,'voice','type');
}
function roundLog(s){
 const rx='RX '+String(s.round).padStart(2,'0');
 if(s.round===1){
  log(s,rx+'  Y.0529  AUTH ?','muted');
  log(s,'Y. > 黎星，看得到吗？','voice','type');
 }else if(s.round===10){
  const missing=s.history.some(x=>x.round===5&&x.action==='discard');
  log(s,rx+(missing?'  REF 05 MISSING':'  REF 05 OK'),'muted');
 }else log(s,rx,'muted');
}
function risk(s,back){if(s.trace>=6){s.trace=6;s.resume=back;s.phase='risk';log(s,'反向定位已确认','danger');return true;}return false;}
export function available(s){
 if(s.phase==='boot')return ['status'];if(s.phase==='status')return ['connect'];
 if(s.phase==='greeting')return ['reply'];
 if(s.phase==='identity')return ['identify','deny'];
 if(s.phase==='risk')return ['cut','force'];
 if(s.phase==='review')return ['next'];
 if(s.phase==='event')return ['protect','clean','bypass'];
 if(s.phase==='final')return ['seal',...(s.recovered.length>=8?['release']:[]),...(hasKeys(s)?['handshake']:[])];
 if(s.phase==='round'){
  const tuning=s.scanned.length<2?channels(s.seed,s.round,s.version).filter(p=>!s.scanned.includes(p.id)).map(p=>'scan:'+p.id):[];
  if(!s.current)return tuning;
  const decisions=s.round===1&&!s.returning?['lock','discard']:['lock','verify','discard'];
  return [...tuning,...decisions];
 }
 return [];
}
export function hasKeys(s){return ['02','05','09'].every(k=>s.recovered.some(p=>p.key===k));}
export function result(s,choice){
 if(s.errors>=3)return 3;
 if(s.risks>=1&&s.errors>=2&&s.recovered.length>=6)return 12;
 if(choice==='handshake'&&hasKeys(s))return 10;
 if(s.relay>=3)return 11;
 if(s.local>=4)return 9;
 if(choice==='release'&&s.recovered.length>=8)return 8;
 if(s.verifies>=9)return 4;
 if(s.rejects>=10&&s.recovered.length<=3)return 6;
 if(s.unknown>=4)return 5;
 if(s.locks>=3&&s.history.filter(h=>h.action==='verify').length>=3&&s.rejects>=3&&s.recovered.length>=5)return 13;
 if(s.recovered.length>=12&&s.errors<=1)return 1;
 return 2;
}
function beginTutorial(s){
 s.phase='round';
 log(s,'Y. > 终端好像登记的是黎星。\nY. > 算了，这里改名字需要本人到场。','voice');
 log(s,'Y. > 我也不知道你那边还能连过来多久。\nY. > 先凑合着用一下。','voice');
 log(s,'Y. > 好像有三路信号进来了。\nY. > ……第二个插槽怎么还是空的。\nY. > 还说已经买了呢。\nY. > 算了。你看看先听哪一路。现在只能先听一路。','voice');
}
export function step(state,action){
 if(!available(state).includes(action))return state;
 return applyAction(state,action);
}
function applyAction(state,action){
 const s=JSON.parse(JSON.stringify(state));
 if(action==='status'){
  s.phase='status';
  log(s,'HOST   STORY_TELLER\nRELAY  Y.0529','accent');
  log(s,'BODY   NO SIGNAL\nMIND   ONLINE','accent');
  log(s,'[提示：脑干诱发电位丢失。]','system-note','type');
  log(s,'syncing residual self...\ncontinuing without shell...','muted');
  log(s,'UPLOAD  99.7%','accent');
 }
 else if(action==='connect'){s.phase='greeting';roundLog(s);}
 else if(action==='reply'){
  s.phase='identity';
  log(s,'> '+REPLIES[action],'voice');
  log(s,'Y. > ......是黎星吗？','voice');
 }
 else if(action==='identify'||action==='deny'){
  log(s,'> '+REPLIES[action],'voice');
  log(s,action==='identify'?'Y. > 嗯。上次你也只回了这两个字。':'Y. > ……那上次回我的是谁？','voice');
  beginTutorial(s);
 }
 else if(action.startsWith('scan:')){
  const id=action.slice(5),p=channels(s.seed,s.round,s.version).find(p=>p.id===id);
  const switched=!!s.current;
  s.scans++;s.scanned.push(id);s.current=id;
  if(switched)s.trace++;
  const content=p.type==='spoof'?'所有缺失部分都已自动补齐。':p.type==='noise'?'…… / 未识别载波 / ……':p.text;
  log(s,`> CH.${id}  ${describe(p)}${p.key?'  ID '+p.key:''}`,'accent');
  log(s,`${content}\nRSSI ${p.rssi} dBm / SNR +${p.snr} dB\nHOPS ${p.hops} / CRC ${p.crc}`,'reading');
  if(s.round===1&&!s.returning){
   if(switched)log(s,'Y. > 你换台的时候，[杂音]也听得见。\nY. > ......杂音好像有点大。','voice');
   else{
    const choice=available(s).some(a=>a.startsWith('scan:'))?'这段要留下来吗？也可以换一路再看看。不过......':'这段要保留还是丢掉？';
    log(s,'Y. > 以前调试这台机器的时候，都是你负责看读数。\nY. > 我只负责举着天线。\nY. > 你要是也记不清了，就查一下操作说明。\nY. > 嫌麻烦就先凭直觉。\nY. > '+choice,'voice');
   }
  }
  risk(s,'round');
 }
 else if(action==='cut')end(s,7);
 else if(action==='force'){s.risks++;s.errors++;s.trace=2;s.sync=0;s.phase=s.resume;delete s.resume;log(s,'TRACE 2   ERR +1','danger');if(s.errors>=3)end(s,3);}
 else if(['protect','clean','bypass'].includes(action)){
  if(action==='protect'){s.relay++;s.trace=Math.max(0,s.trace-1);log(s,'RELAY OK','good');}
  if(action==='clean'){s.verifies++;s.errors=Math.max(0,s.errors-1);log(s,'CACHE CLEAR','good');}
  if(action==='bypass'){s.unknown++;s.trace++;log(s,'ACCESS GRANTED','danger');}
  s.phase='round';s.round++;s.current=null;s.scanned=[];if(!risk(s,'round'))roundLog(s);
 }
 else if(action==='next'){
  if(s.recovered.length>=12||s.round>=15){s.phase='final';log(s,'待封存','accent');}
  else if([4,8,12].includes(s.round)){s.phase='event';log(s,'RELAY REQ  /  SRC ?','accent');}
  else{s.round++;s.phase='round';s.current=null;s.scanned=[];roundLog(s);}
 }
 else if(['seal','release','handshake'].includes(action))end(s,result(s,action));
 else{
  const p=channels(s.seed,s.round,s.version).find(p=>p.id===s.current);s.history.push({round:s.round,action,type:p.type,key:p.key});s.phase='review';
  if(action==='discard'){s.rejects++;s.sync=0;s.trace=Math.max(0,s.trace-1);log(s,`CH.${p.id}  DROPPED`,'muted');}
  else{
   action==='verify'?s.verifies++:s.locks++;
   if(action==='verify')s.trace++;
   if((p.type==='spoof'||p.type==='noise')&&action==='verify'){
    s.sync=0;
    log(s,p.type==='spoof'?'SPOOF BLOCKED':'NOISE BLOCKED','muted');
   }
   else if(p.type==='noise'){s.errors++;s.sync=0;log(s,'EMPTY','danger');}
   else{
    s.recovered.push({key:p.key,type:p.type,title:p.title,text:p.text,round:s.round});
    if(['spoof','damaged'].includes(p.type)&&action==='lock'){s.errors++;s.sync=0;log(s,'损坏区段已写入','danger');}
    else{
     s.sync++;s.best=Math.max(s.best,s.sync);s.trace=Math.max(0,s.trace-1);
     const receipt=action==='lock'?'SAVED':p.type==='damaged'?'REPAIRED':p.type==='unknown'?'ISOLATED':'VERIFIED';
     log(s,`CH.${p.id}  ${receipt}`,'good');
    }
    if(p.type==='local')s.local++;if(p.type==='relay')s.relay++;if(p.type==='unknown'&&action==='lock'){s.unknown++;s.trace++;log(s,'未知来源已放行','danger');}
    if(s.round!==1||s.returning)log(s,p.note,'voice');
   }
  }
  if(s.round===1&&!s.returning){
   if(s.errors)log(s,p.type==='spoof'?'Y. > ……谁替他补上去的？':'Y. > 等等。我这边只有杂音。','voice');
   else if(action==='discard')log(s,'Y. > 刚才说的你还记得吗？\nY. > 记得的话，就还剩一份。','voice');
   log(s,'Y. > 刚才安全模块好像恢复了。你要是拿不准，就让它验证。\nY. > 只是上次我拿不准每段都要验证，结果好像连阿岚原本的声音也一起被过滤掉了。','voice');
   if(s.sync){
    log(s,'> decode 01','accent');
    log(s,'ARASHI > ……黎星？','voice','type');
    log(s,'Y. > ……','voice');
    log(s,'Y. > 关掉这个窗口。','voice','type');
   }else if(!s.recovered.length)log(s,'Y. > ……\nY. > 也行。先留着这个空位。','voice');
   log(s,'Y.0529  OFFLINE','muted');
  }
  if(s.errors>=3)end(s,3);else risk(s,'review');
 }
 return s;
}
export function describe(p){return ({remote:'SRC  REMOTE',local:'SRC  LOCAL',relay:'SRC  RELAY',unknown:'SRC  UNKNOWN',damaged:'RECOVERABLE',spoof:'路径异常',noise:'LOW SNR'})[p.type];}
// Replay a saved transcript instead of trusting arbitrary persisted counters.
export function restoreSave(value){
 if(!value||![1,2,VERSION].includes(value.version)||!Number.isInteger(value.seed)||!Array.isArray(value.actions)||value.actions.length>300)return null;
 // Record the starting scene, so unlocking an ending never rewrites an older run.
 const returning=value.actions[0]==='reconnect';
 let s=fresh(value.seed,returning);
 // Migrate unplayed openings, preserve the readings and outcome of an old first scan.
 if(value.version===1&&!returning&&value.actions.includes('scan:A'))s.version=1;
 for(const action of value.actions.slice(returning?1:0)){
  // Older saves can reach the first scan without an identity answer. Don't invent one.
  if(action==='scan:A'){
   if(s.phase==='greeting')s=step(s,'reply');
   if(s.phase==='identity')beginTutorial(s);
  }
  // Replay completed checks from older tutorials without offering one on a pending scan.
  const oldCheck=value.version<3&&action==='verify'&&!returning&&s.round===1&&s.phase==='round'&&s.current;
  if(oldCheck)s.version=value.version;
  else if(!available(s).includes(action))return null;
  s=applyAction(s,action);
 }
 return s;
}
