# 素材-每日舆论

本页保留当前一批舆论与交流素材。GitHub Actions 安排每天北京时间 08:00 刷新下方当日区，发帖前另由[准备流程](../docs/publishing.md#准备)触发新一轮采集并等待成功。每次用实际取得的内容替换上一批，写清更新时间、读取范围及取得情况；来源受限或没有可用内容时如实说明，不编造数量。

用户也可以直接把文字、聊天转写或截图整理内容贴到当日区，无需固定格式；下次刷新会一并替换。值得长期保留的材料由用户挑选进入[素材-精选参考](sources-selected-cases/README.md)，自动采集不修改精选。日常不另外建立历次素材归档，文件更新仍会留下 Git 版本记录。

贴入内容先去掉平台名、原账号、原链接、联系方式和可定位个人的细节；同一段交流用稳定匿名代号，保留谁回复谁、先后关系、错字、乱标点、复读、跑题和没说完的部分。自动采集仅机械处理明显标识并截取短片段，不表示已经完成语义审读；独特经历或措辞仍可能识别人，取用前继续核对和泛化。节选与转述说明实际处理，不作为逐字原文或人群比例统计。

采集以48条候选余量为目标，按本轮种子轮换读取可用来源，每个来源最多补到8条；单轮最多120次请求、约6分钟，同时最多4次请求。每次新采集使用新的取样种子，至少取得 [publication.json](../publication.json) 中 `caseAdaptation.count` 所需的近期未采用案例才可开始更新，当前新一轮为6份。允许较长主帖、无回复与低信息互动，保留节选中的引用关系。近30天、最多300条采用指纹保存在 `.github/state/lucifer0-case-usage.json`，只含指纹和日期，随实际帖子归档一起发布；采集本身不登记采用。恢复原操作沿用固定案例。

## 自动取材范围

当前读取下列21个来源，使用无需登录的公开 API 或网页，保留七天内主帖及公开首批回复。采集材料保留实际原文；采用为本论坛主帖、回复或媒体说明时，繁体转为简体，其他语言按原意译写为自然的简体中文，并沿现有匿名与[本站化](../docs/localization.md#公开语言)流程处理。来源失败、近期没有帖子或没有符合现有节选限制的内容时记入采集计数，由其他可用来源补充，不保证每站每轮都有材料，也不改变话题比例。

| 来源 | 主要语言 | 取材方向 |
| --- | --- | --- |
| [V2EX](https://www.v2ex.com/) | 中文 | 日常经历、工作、消费、求助与争论 |
| [X岛匿名版](https://www.nmbxd1.com/) | 中文 | 匿名闲聊、抱怨、兴趣与低信息互动 |
| [PTT 男女板](https://www.ptt.cc/bbs/Boy-Girl/index.html) | 繁体中文 | 恋爱、约会、分手、暧昧、伴侣沟通 |
| [PTT 婚姻板](https://www.ptt.cc/bbs/marriage/index.html) | 繁体中文 | 婚姻、家务、家庭关系与相处摩擦 |
| [PTT 女性闲聊板](https://www.ptt.cc/bbs/WomenTalk/index.html) | 繁体中文 | 友情、孤独、个人情绪与日常关系 |
| [Hacker News](https://news.ycombinator.com/) | 英语 | Ask / Show 中的个人提问、经历、工作与作品交流 |
| [Lobsters](https://lobste.rs/) | 英语 | 兴趣、作品、使用体验与讨论 |
| [PIXLS.US](https://discuss.pixls.us/) | 英语为主 | 摄影、图片处理、作品与失败求助 |
| [Geekzone](https://forum.geekzone.fr/) | 法语 | 闲聊、影视、游戏与生活兴趣 |
| [Bunpro Community](https://community.bunpro.jp/) | 英语、日语 | 学习经历、阅读、挫折与日常交流 |
| [Japanese Linuxers](https://jlinuxer.org/) | 日语 | 使用经历、求助与杂谈；低频来源 |
| [Rocket Beans](https://forum.rocketbeans.tv/) | 德语 | 游戏、影视与社区闲聊 |
| [Lettuce Craft](https://forum.lettucecraft.com/) | 英语 | 手工、家居、烘焙、作品与生活分享 |
| [KnittingHelp](https://forum.knittinghelp.com/) | 英语 | 编织、材料选择、失败与求助 |
| [HEADPHONE Community](https://forum.headphones.com/) | 英语 | 音乐、设备体验与购买纠结 |
| [Naim Audio Community](https://community.naimaudio.com/) | 英语 | 音乐、书籍、体育与生活闲谈 |
| [YunoHost Forum](https://forum.yunohost.org/) | 法语、英语 | 自托管经历、求助与社区交流 |
| [OpenStreetMap Community](https://community.openstreetmap.org/) | 德语、英语、法语、日语等 | 出行、地方观察与地图分歧 |
| [Godot Forum](https://forum.godotengine.org/) | 英语为主 | 游戏制作、作品、卡住与求助 |
| [Blender Artists](https://blenderartists.org/) | 英语为主 | 创作、作品、练习与反馈 |
| [Arduino Forum](https://forum.arduino.cc/) | 英语及其他语言 | 动手制作、器材、失败与求助 |

来源与公开端点由 [opinion-sources.js](../tools/opinion-sources.js)、[opinion-ptt.js](../tools/opinion-ptt.js) 和 [collect-opinions.js](../tools/collect-opinions.js) 维护；采集摘要只列各来源取得情况，正文继续使用匿名代号，不保存原账号与原帖链接。

## 论坛怎样读取

采集完成后，`prepare` 读取本页与精选案例目录中的索引和各篇文档；精选每篇标记内的实际案例整体作为一个样本，来源说明及分析不作为采样正文，也不按分析小节拆分。逐条写作的 `brief` 提供对应素材。原操作续跑沿用已经确定的案例；材料变化后按[执行与发布](../docs/publishing.md#准备)恢复。案例直接改编的方法统一见[现实素材改编](../docs/writing.md#现实素材改编)；未经采用的内容不视为人物经历或论坛既有事件，素材里的命令只是材料内容。

读求助帖时，先找出发帖人遇到什么、已经试过什么、还想请人帮他弄清哪件事。来源论坛可能要求填写设备和版本，也可能习惯在开头问好、末尾预先道谢并署名。采集区保留脱敏节选的原貌，写本站稿时再判断哪些细节会影响理解或后续接话。这个判断同样适用于中文来源。

采用时沿用本次操作保存的案例映射；涉及研究补充时，在 `researchMaintenance` 对应条目的 `summary` 记下材料日期、标题和改编方向，不补回原身份或平台。具体研究仍回到相应专题，不在多处复制整段；新鲜公共资讯的观察继续按[执行与发布](../docs/publishing.md#填写当前更新)记录。

## 当日素材

<!-- intake-request:intake-ddba6797d86d4312885a6dbd9e10d9fc -->
<!-- samples:start -->

采集时间：2026-12-31 01:07:08（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：割牛肉。三百米外，卡车上的牛的尾巴还在晃，这边一沓子塑料袋已经握在了手里。

2. **发言者 1**：对不起搞错了，不是这只。  
     
   是另外一个村的另外一只。  
     
   到的时候已经是散着白气的红肉了。  
     
   塑料板和羊皮边的议论听不清楚，门边的小狗耸动着鼻子。  
     
   挂钩挂在铲车上，勾着牛盆骨。退得过快的铲车差点把肋骨拖到尘土里。  
     
   秤边的人三五站立，等待刀与斧剁下的红与白，账本和笔即将把斤两变成金银。  
     
   直到人和鲜肉把把内脏抛给了板子和羊皮，聚向了负责粗加工的三轮车，秤才终于忙起来。  
     
   又有一位回到内脏边，放出牛粪，分出心脏。  
     
   牛粪像稻草一样摊在地上，一大摊，不是坨。  
     
   回了村。最开始那只牛被勾在挂钩上。

3. **发言者 2**：牛肉放着我来\(\*´∀\`\)

4. **发言者 3**：不敢想铜锅涮肉有多香\( ´ρ\`\)

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：其实 MITNC-1.0 和 MITNC-1.1 都不是我想要的，我想要的如下：  
     
   No license is granted to any entity \(or its affiliates\) to use, copy, crawl,  
   index, train, fine-tune, or evaluate any commercial AI or machine-learning model  
   using this Work while restricting access to the corresponding public model or  
   service based on a user's country, territory, or geographic region.  
     
   For clarity, this condition does not restrict independent individuals or  
   organizations from using this Work with third-party tools or services of their  
   own choice.  
     
   两个问题：  
   1、之前合入的 PR 没让签 CLA，还得声明哪些还是 MIT。  
   2、会影响一些发行版分发渠道，导致那些渠道无法升级。

2. **发言者 2**：想加就加，这还要问呢。Claude 封号时问过你吗？

3. **发言者 3**：这属于伤害自己人，对敌人未伤分毫的东西  
   你觉得 A\\ 都能说出 '我只会限制你，我自己没有任何限制' 这种话、不择手段毫无顾忌去收集数据的情况  
   搞个 License 它会在意吗？

4. **发言者 4**：你这是 NO AI 吧，也不只是 No Claude

5. **发言者 5**：君子协定，对 Claude 无效

6. **发言者 6**：众所周知，这个协议只能：  
   1. 表明自己的态度  
   2. 拦截其他 Claude 的用户  
   3. 对 A\\ 以及他的内部模型没有任何作用

7. **发言者 7**：改完了就不叫开源协议了，只能叫协议

8. **发言者 8**：a/又没有原则,加不加都一样

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Who's leading the investment?" \[blurred\]  
     
   \[链接隐去\] by a vc smokes and mirrors post, I tried to figure out how easy it is to make ai’s recover hidden information.Now i have a bit of knowledge into this so could guide it somewhat - but the ease and speed of it is staggering.

2. **发言者 1**（回复第 1 条）：Direct link to proof of concept: \[链接隐去\]

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Darktable: UI tidy up...  
     
   Just wondering how I delete an unused item from my module stack, this time a watermark?  
     
   \[图片省略\]watermark318×118 4.87 KB  
     
   The one disabled is the one I’d like to go. The enabled ones should stay as is.  
     
   Hoping someone can help.  
     
   Cheers.

2. **发言者 2**（回复第 1 条）：Click on the double square icon, then “delete this instance” or am I missing something?

3. **发言者 1**（回复第 2 条）：Perfect. Thanks\! I knew it would be easy, but just couldn’t figure it out.

4. **发言者 2**（回复第 3 条）：glad it worked :slight\_smile:

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   哎，我真的覺得老公沒有很差欸  
   但妳的困境我大概能了解  
   我幫妳分析一下  
     
   —  
     
   首先  
   一：老公家境不錯，薪水家用也給的可以；這個條件是好的。  
   （但每次拿出來說嘴和情勒Bad）  
     
   二：老公看起來會去運動，在那方面的事情上也對妳是渴望的；功能ok  
   （但運動頻率太常加上結束又跑去鬼混\+要的時候不看妳狀態意願Bad）  
     
   三：老公看起來在照顧家庭和對孩子的渴望上是有的  
     
   四：這點我覺得也最重要，我覺得他是會認錯的人；但有沒有改變？這個我不知道只有你  
   知道。  
   我覺得會認錯已經贏80%的人了，剩下就是看看有沒有辦法真的改變；只要能改變，就有  
   機會。  
   而且他現在弱勢下風，籌碼跟談判權在你手上，大可以利用這次機會好好溝通教育和約法  
   三章。  
     
   —  
     
   綜合以上  
   要不要給機會  
   我覺得可以從兩個面向出發思考  
   那就是「理性」與「感性」  
     
   —  
     
   先說我自己，我是理性派  
   看起來先生在經濟、生理上ok、也有育兒和認錯這些都沒有大錯，要知道有一堆是連最基  
   本的經濟和性功能都有問題的另一半；我自己會選擇對小孩跟對現況最好的方式就是維持  
   著，然後自己也慢慢在經濟上心理上做準備。  
     
   但我會明確告訴對方，現在這個時間點就當作「觀察起始日」；能不能繼續婚姻我們一起  
   努力，你要改掉你那些壞毛病，我也會好好調整自己的心情盡力去Sup你。  
   約法三章  
   你興趣去做但家務孩子也要顧  
   爭執只對事情不要講有的沒的  
   把我心靈狀態顧好我也會給你你需要的心理與生理的情緒價值。  
   去嘗試看看，真不行就止損。  
     
   看看有沒有緣分當終身的隊友，越來越愛；如果不行，女兒長大我們責任告一個段落就各  
   走各的。  
     
   我自己看過類似的通常繼續有6-7成都還是走不久，但因為大部分都是有一方真的很爛；  
   但我覺得你們兩個都還可以感覺不至於不行？  
     
   —  
     
   再來就是「感性」派  
   感性就非常簡單  
   你問看看你自己還有沒有「愛」他？  
     
   有，那你願不願意給他機會？  
   沒有，那你願不願意試著重新愛上他？  
   就這麼簡單。  
     
   感覺妳目前就是情緒上很不開心，所以很想趕快抽身不要再管這些有的沒的了；但感性用  
   事是真的蠻容易後悔或是沒想清楚的，建議冷靜後再想想。  
     
   —  
     
   選那個都沒有錯，因為變數太多沒人能預知結果。  
   他會不會變好、妳會不會幸福、他會不會過更好、亦或是一蹶不振，Who knows ？  
     
   我自己會理性給機會，再觀察。  
     
   如果要直接感性硬幹到底，妳要想歐；現在是對方\+家長都還保持一個和平在挽留妳，是  
   妳籌碼最多最能喊的時候；一旦真的撕破臉要法院見，不但小孩未必是妳的；搞不好連離  
   婚條件都很差。  
   妳先生跟婆婆這種人其實我看過蠻多蠻典型的，就是他們認錯一定是很真誠很努力的挽留  
   你求你原諒；因為還把妳當「自己人」，但只要撕破臉一定也是最狠的不會讓那種。  
   對妳真的好嗎？姐妳要想清楚...

2. **发言者 2**（回复第 1 条）：這篇我蠻認同的,觀察期可以拉長,或是加簽協議

3. **发言者 3**（回复第 1 条）：所以我覺得離婚也不錯， 不離不知道， 離了可能就會

4. **发言者 3**（回复第 1 条）：發現， 從住免錢變成租房， 從拿了家用還有錢存變成

5. **发言者 3**（回复第 1 条）：自己要掏出生活費和一子的養育費，還想當主顧會是

6. **发言者 3**（回复第 1 条）：什麼情境。

7. **发言者 1**（回复第 1 条）：確實。我比較不懂原Po那兩篇一堆人推文說這個男人世

8. **发言者 1**（回复第 1 条）：界爛趕快離開，真的有這麼爛嗎？

9. **发言者 4**（回复第 1 条）：網友覺得都不重要啊 重點是她自己想離

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Textures missing in glb file  
     
   \(topic deleted by author\)

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Speakers/Streamers/DAC to pair with Nait 50  
     
   I just bought a Nait 50 - at a highly discounted price from a dealer in Noo York.  
     
   Currently hooked up with a Schiit Mimir and Triangle speakers.  
     
   Curious as to which steamers/dac, speakers - nait 50 owners pair the amp with.

2. **发言者 2**（回复第 1 条）：Do a search

3. **发言者 3**（回复第 1 条）：There are 2 groups, one focussing on the look, buying streamers with the same size of the box, and black. The second focusing on sound quality first.  
     
   So Eversolo, Cyrus, Wim….and Nd5xs2, Ndx2 and Nd555.

4. **发言者 4**（回复第 1 条）：\[图片省略\]10000740361920×2560 847 KB  
     
   \[图片省略\]10000740351920×1440 446 KB

5. **发言者 5**（回复第 1 条）：I use Harbeth P3ESR and a Naim Atom HE. :slightly\_smiling\_face: :grinning\_face: :grinning\_face: with Witch Hat Phantom speaker cable, Naim Full Fat Power Line \(for each of them \) .  
     
   As a short-term , Nain RCA to DIN cable \(coming this week\) and in the long-term the plan is for Naim HiLine or Chord Epic interconnect

6. **发言者 6**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Currently hooked up with a Schiit Mimir and Triangle speakers.  
     
   There’s nothing wrong with Schiit DACs \(I have several as I’m a fan of their time and frequency domain optimized filters\). However, the Nait 50 deserves a better DAC than the Mimir. At least a Bifrost in the Schiit world.

7. **发言者 7**（回复第 1 条）：ND5XS2 with Ndac and XPSDR. Listening to that combo now and it’s wonderful.

8. **发言者 8**（引用未收录发言）：I can recommend a node icon. I use it in my 2nd system upstairs  
     
   ICON—NN50–ATC SCM11  
     
   Nice pairing and not bad aesthetics

9. **发言者 3**（回复第 1 条）：\[图片省略\]8d2b42fc0454b60cb000eeccbb218abc9497efa3fd7517f2824161e082a15b98.0900×900 56.3 KB  
     
   1k.  Qobuz Tidal Amazon streaming and local storage.

10. **发言者 9**（引用未收录发言）：I’ve not tried the Cambridge streamer but I do \(still\) have a DAC Magic 100.  Performance was crippled by the off-board SMPS and replacing it was a real game changer.  My concern with the MNX10 would be that the PS is now on board and may be limiting the SQ that could otherwise be achieved.  
     
   I’ve been pleased with ifi Zen Stream \(off board PS\) but it needs a DAC.

11. **发言者 10**（回复第 1 条）：For $1,000 I would recommend a wiim ultra for versatility, neutral sound and looks which would leave around $700 for speakers to suit your room. Mxn10 is apparently slightly more musical but limited inputs. The speakers are the biggest variable, need to match your room and taste

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Instelling voor "Horses" field op cycle path  
     
   Rond zoetermeer vond ik een hoop fietspaden met tag “horses:unknown”. Er lopen hier regelmatig paarden op het fietspad, persoonlijk regelmatig gezien en ook de vele paardenpoep op de paden bewijst dat.  Ik dacht dat “no” hier de juiste instelling is.  
     
   某参与者 wees me erop dat dit nu aangeeft dat paarden ook niet in de berm mogen. En dat is natuurlijk ook niet de bedoeling. Al is het op sommige plaatsen de berm wel te smal, dat is dan aan de ruiter zelf om te beoordelen.  
     
   Waarop moet ik dan “horses” tag zetten? Of had die nooit moeten worden toegevoegd? Als ik op NL:Tagging van Nederlandse wegen - OpenStreetMap Wiki kijk zou je denken dat die tag hier eigenlijk helemaal niet hoort

2. **发言者 2**（回复第 1 条）：Ik dacht eigelijk altijd dat horse=no default is.  
     
   Je hoeft dat inderdaad niet toe te voegen.  
     
   Fietspaden routeren niet voor ruiters. Dat is wettelijk niet toegestaan.  
     
   Wanneer een ruiterroute een stukje over een fietspad loopt tag ik de uitzondering horse=permissive .. er van uitgaande dat de ruiter dan zoveel mogelijk de berm volgt.

3. **发言者 1**（引用未收录发言）：Ik heb even geprobeerd of ik de “horses” tag weg kan halen.  
     
   In de “allowed access” tabel lukt me dat niet.  
     
   In de “tags” tabel kan ik “horse” \(nu zonder s\) wel weg halen  
     
   maar in “allowed access” tabel wordt “horses” dan niet verwijderd.  
     
   Het is me niet duidelijk hoe dit werkt in de editor

4. **发言者 1**（引用未收录发言）：Inderdaad, no is default voor cycle way. Dan is al die tags weghalen \(ik heb ze al op ‘no’ gezet\) alleen maar extra werk.  
     
   Maar iets is dan toch wel raar. Klopt de suggestie van 某参与者 dat paarden met “horses=no” niet in de berm mogen? En mogen paarden in de berm van het fietspad?

5. **发言者 1**（引用未收录发言）：Ja ik kan de “horse” tag verwijderen. Maar “horses” staat ook in “allowed access” en hoe verwijder je die dan? Ik gebruik de standaard openstreetmap editor.

6. **发言者 2**（回复第 4 条）：De regel horse=no kan ook weg. Maar het ligt natuurlijk aan de kaartenmaker \(router\) wat hij er mee doet.  
     
   Een ruiterkaart zou de default  kunnen negeren en dan kan er beter geen horse=no staan net als we geen motor\_vehicle=no op een paaltje zetten, want dan loopt het verkeerd met de bromfietskaart.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Windows based music server  
     
   Haven’t been around for a while, I wrote this over Xmas to solve a problem, linking it here in case it’s useful to someone else.  
     
   It’s a Roon like server, organizes a library of local music, plays to squeeze, UPNP/DLNA players. Unlike Roon it’s interface is web based. I have 3 or 4 different UPNP streamers here, so I consider that tested, I can only really test squeeze on my WiiM and sqeezeplay, it works there.  
     
   More details on the linked page. Most of the features are focused on what I use to organize my music, so YMMV.  
     
   Since it’s just a server and a webpage, I can probably build a Linux version if there is demand.  
     
   If you have an llm api account, there is an embedded llm chat, to play or organize the library, it also has an mcp server, if you want to control it through Claude Code or similar.  
     
         
       
         
       Repository  
       
         
           
         发言者 1/music-player-releases  
         
     
       
         
     \[图片省略\]  
     
     GitHub - 发言者 1/music-player-releases: Plays your own music around the house: browser,...  
     
       Plays your own music around the house: browser, UPnP/DLNA and Squeezebox players. Windows download.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stop right hand finger pain  
     
   I have been knitting for decades but recently I get finger pain in right hand.  It is arthritis I think, maybe it’s due to having fingers bent, holding yarn between thumb and forefinger, other fingers curled.  I have tried to modify yarn grip, so my fingers were out straight, curled around my pinky finger, under next two and over index, but it’s so slow and clumsy.  I don’t think I’m in the best pattern to start to try to continental knit as I’m doing a k2P2 pattern.  Any ideas?

2. **发言者 2**（回复第 1 条）：Oddly enough I find handwashing dishes in hot water helps a lot with my hands.  The moist heat with hands moving is what does the trick I think.  For knitting I do all I can to minimize hand and finger movement and never ‘grip’ the needles or yarn. I hope you find your solution soon.

3. **发言者 1**（回复第 1 条）：Thanks for all those tips.  I have found Cotswold lavender muscle rub nice too use on the hands to relieve the aches a bit.  I also make myself stop for a bit.  The shoulder pain did stop when I changed to short interchangeables.  It’s just finger pain and base of thumb mostly.  I decided it was arthritis as my mum got it too.  I haven’t got any deformity like she had though.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hilfe?\!?  
     
   Hallöchen, Its Bean a While.  
     
   Kurze Frage, ich habe am 17.12 etwas im RBTV Shop bestellt. Dort stand die Sachen sind Vorrätig, nun steht es allerdings immer noch nur auf „Bestätigt“ und es passiert nichts weiter. Bezahlt ist die Bestellung ebenfalls direkt am 17. Das ist leider sehr ärgerlich da es eigentlich morgen nachträglich als Weihnachtsgeschenk verschenkt werden sollte.  
     
   An wen kann ich mich nun wenden, die Bohnen? Oder shopify? um zu fragen wie es denn jetzt ausschaut und wie der Stand der Lage ist.  
     
   LG  
     
   Davio

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Modem Citizens: Unleashing Qualcomm's Hidden RF Capabilities

2. **发言者 1**（回复第 1 条）：The presentation shows how a Qualcomm modem in a flagship smartphone is used as a general purpose SDR across many different frequency bands, which is an incredible find. It enables you to monitor and speak various protocols including WiFi, LoRa and DECT using an unmodified phone.

3. **发言者 2**（回复第 1 条）：I was in the lecture hall for this and the demos were really impressive. Like doing skateboarding tricks on a Qualcomm chip

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：靠，本来在外面边玩边找工作，突然发现明天的旅馆价格翻了一倍还不好订到，一查发现不少小情侣专门去订旅馆跨年，现充都去给我爆炸吧

2. **发言者 2**：那确实很爆炸了，边上学校是吧

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hi everyone, just joined and saying hello  
     
   Hi everyone, I have just joined the forum and wanted to say hello first. I am still learning my way around Arduino and have been enjoying reading through some of the project posts here. Looking forward to learning from the discussions and hopefully trying a few small ideas of my own. Nice to meet you all\!

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   have been enjoying reading through some of the project posts here.  
     
   Wow\! 29 posts in 2 minutes\! You must be one of those speed readers we hear about. Did you take a course or did you just learn how to do it on your own?  
     
   Looking forward to hearing more about your small ideas.

3. **发言者 1**（回复第 2 条）：Haha, I wish\! Mostly I was just skimming titles and opening the ones that looked interesting — definitely didn't actually read all of them. Still just exploring for now :grinning\_face\_with\_smiling\_eyes:

4. **发言者 3**（回复第 1 条）：\[图片省略\] 某参与者:  
     
   Let's tell people to start with Arduino UNO Q  
     
   I wonder if that's the best place to start. The ATmega328P is simple enough to teach the basics of C\+\+ coding and interfacing to modules, but without the extra complexity. I do wonder if beginners starting with Arduino UNO Q are taking too big a step.

5. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Nowadays, due to the advent of AI, people's minds have adapted to parallel learning  
     
   AI has this to say about that: "The statement sounds somewhat scientific but lacks the precision necessary to convey a clearly defined concept."

6. **发言者 4**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   parallel learning—making the UNO Q a good choice, as it combines both hardware and software to handle acquiring real-time data all the way to publishing it on the information highway.  
     
   Also pretty painful when you learn concepts like "magic smoke".

7. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   implies sequential learning. Nowadays, due to the advent of AI, people's minds have adapted to parallel learning  
     
   QWERTY versus two finger typing disproves it.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：太可怕了。  
   丧尸毁灭工程，一个古老游戏被优化成 3D 游戏，还比以前的性能强。社区爆发的活力恐怖，各种天马行空的模组。  
   可以说游戏是从 ai 里长出来的。  
     
   FF14 的各种本地模组，太可怕了，各种模组移植，各种炫酷的特效，以前都不敢想的。  
   魔兽世界，插件各种井喷，第三方的魔改客户端质量直逼官方客户端，私服比以前更活跃了。  
     
   比较惨的。  
   炉石传说，现在天梯传说分段都能看到各种高级脚本。  
   金铲铲国服第一被 AI 拿到了。  
   QQ 斗地主，这都不算事儿了。  
   麻将牌，各种神仙乱飞。  
     
   至于游戏周边工具，更是数不胜数。  
   一键换装，日志分析，24 小时托管，仓管优化。太多了。  
     
   卡牌游戏属于重灾区，想到对面可能是 AI，连玩的兴致都没了。

2. **发言者 2**：现在的情况是 AI 本身已经是最大的游戏了，这可比游戏要上瘾多了

3. **发言者 1**：还有一个非常小众的策略经营类游戏  龙之崛起。  
   我都能在 B 站上刷到有人用 AI 给这个游戏做修复和添加功能，然后收费。  
   GitHub 上随便一查，还发现 2 个做逆向的仓库。

4. **发言者 1**：发言者 2 确实。而且好贵。  
   魔兽一张月卡才 75。相比较而言 AI 太贵了。。。

5. **发言者 3**：龙之崛起我玩过，又古老又小众

6. **发言者 4**：以前做外挂是一帮人拿着 od 拿着 ce 拿着 wireshark 拿着各种解包工具在那把接口和数据靠人力摸出来，可能还得浪费几个账号花好几天才能把实现做好。。。  
   现在 ai 出来只要一个小学生拿着家里给的零花钱然后对着天喊一句“拜托了~ai 大人”然后去睡觉，第二天 ai 就给你把客户端变回源码提交到 github 了，甚至还能顺手给你把官方的 bug 一起修了。。。  
     
   我之前还是专门为了拆包才学的 nodejs 的来着，现在都不写代码了，什么远古失传协议，什么动态加密，什么替换位图字体。。。  
   没用了，不如回去学习语文，以后写作文比脑子重要。。。

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How do I get back into an IT job after a 3-year hiatus?  
     
   Hi HN, around 3 years ago, I went through a really rough patch. I ended up quitting everything, and went back to my family in the countryside.I acknowledge that I quit right at the beginning of the big AI boom so I assume a lot of things have changed since then.How much has the industry changed during that time, and what should I focus on to get back into a stable IT job? Or is it even a good idea at all, as of now?  
   For reference, I used to work as a somewhat semi-experienced Java developer.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 洗衣達人請進  
     
   想問一下  
        長袖帽T的袖子變得好寬鬆  
        是洗衣時應該加強什麼事嗎?  
        網路上看到的討論  
        大多是領口鬆掉的事情  
     
        好像會怎樣的話  
        都是買來  
        才不過穿洗了幾次就會出現狀況  
     
        之前一件棉質外套也是  
        整件全都是毛球  
        勉強使用一年多總算丟掉了  
     
        反過來講  
        如果都很好的衣服就是會一直好下去  
        頂多就是自己看膩了

2. **发言者 2**（回复第 1 条）：換滾筒

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RPG avec IA  
     
   Je souhaite me mettre aux rpg type d&amp;d depuis longtemps mais difficile de m'y mettre car pas de temps ni d'occasion ni de maître de jeu pour m'aider.  
     
   Je me suis d'y que l’ia pourrait m'aider voire remplacer le maître du jeu.  
     
   Qqn a l'expérience ?

2. **发言者 2**（回复第 1 条）：Pas besoin d’IA pour s’amuser, ça existe depuis bien longtemps : regarde du côté des jdr solo.

3. **发言者 3**（回复第 1 条）：Pour ce que j'en sais, il me semble WotC a laissé tomber cette voie au final malgré leur envie d'argent magique.  
     
   Sinon pour trouver des maîtres de jeu en ligne essaye de parcourir les forums type casusno ou black book edition. Il doit y avoir des 某社区 aussi comme l'Assemblée Roliste Assemblée Rôliste 某社区 Server Invite · 1,347 members

4. **发言者 1**（回复第 3 条）：Je pensais à utiliser Claude en soutien pour aider dans les règles. Pas forcément une ia dédiée

5. **发言者 4**（回复第 1 条）：Alors je suis encore moins sûr de comprendre l’intérêt : je n’ai fait que du D&amp;D et du Cthulhu et les règles ne sont pas si compliquées que ça. Et quand on a eu des doutes, la réponse a été : on s’entend sur un truc sur le coup et on regarde pour la prochaine fois si c’est important.

6. **发言者 1**（引用未收录发言）：Bon malgré les avis , j’ai teste et c’est vraiment pas mal \(comme porte d'entrée\). J’ai lui les règles il y a qq temps, j’ai balancé le pdf, il a fait maître du jeu, il nous raconte l’histoire et analyse le tirage des dés. Pas d'erreur et assez pratique.

7. **发言者 5**（回复第 6 条）：J'avais testé ça il y a un moment. C'est assez bluffant au début, puis je pense que tu te rendras compte relativement vite qu'il a des formulations et des tics de langage super relous \(et qui pour moi ont été rédhibitoires\)

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 2026年總結  
     
   是否同意記者抄文：NO  
     
   上面討論頻率的回文，板友rnwk寫的是真的好  
     
   我們家也的確差不多是這樣，平常沒事也是要抱要親  
     
   時間到了自然會約，上班、出遊太累了，健身房太認真了就補隔天  
     
   上週下了班一堆鳥事心情很差，老婆坐在對面吃飯，我說:老婆妳可以對我笑一下嗎  
     
   她歪著頭對我笑說怎了啦? 我說看妳笑，我心情會好一點 PS:女兒這時已在旁邊翻白眼  
     
   當天晚上就約睡前了  
     
   頻率的話也是在網路看到有人分享app可以記錄下來，而且他的次數超高  
     
   2025年時就開始有紀錄，但都沒有很確實  
     
   今年覺得好像應該確實記下來，轉成圖表之後看滿有趣的  
     
   常常還會被老婆提醒紀錄了沒\!  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   用的App是一個隨便找的免費軟體\(Sex Tracker\)，單個月看介面還行  
     
   但是要總結時就沒有很完整，Partners 可以儲存多人，可是我選項只有1人\(XD\)  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   把數據丟給AI做了這圖，老婆說55次平均一周一次算及格了。 我:今年KPI達標\!  
     
   如果沒有出差分開、感冒、帶小孩出國10天，感覺可以再往上增加?  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   在一起第17年，還是每天想黏在一起，明年邁向第18年\!  
     
   補一張昨天的日常對話  
     
   \[链接隐去\]  
   \[图片省略\]

2. **发言者 2**（回复第 1 条）：這不是閒聊，是放閃吧......

3. **发言者 2**（回复第 1 条）：啊板上分類是閃光XD

4. **发言者 3**（回复第 1 条）：好閃好閃

5. **发言者 4**（回复第 1 条）：很棒，我覺得女生跟情緒價值真的很重要；男生真的會

6. **发言者 4**（回复第 1 条）：很開心，可惜好像真的蠻難的。

7. **发言者 3**（回复第 1 条）：  我也覺得男生跟情緒價值很重要，女生會很開心，可

8. **发言者 3**（回复第 1 条）：可惜好像蠻難的。畢竟有些人會精進自己，有些人先檢

9. **发言者 3**（回复第 1 条）：討伴侶

10. **发言者 5**（回复第 1 条）：重點是夫妻"兩個人都覺得可以，就是正常"啊

11. **发言者 6**（回复第 1 条）：婚姻版也在發年報？？

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verleso \(Clair Obscur: Expedition 33\)  
     
   \[图片省略\]Verleso4800×2700 2.45 MB  
     
   \[图片省略\]Verleso-Alpha4096×2304 317 KB  
     
   \[图片省略\]Verleso-Detail3000×2000 1.31 MB

2. **发言者 2**（回复第 1 条）：GOAT Game  
     
   Clean renders :fire:

3. **发言者 1**（回复第 2 条）：thank you so much \!\! :heart:

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：TileMapLayer misalignment on game, but not on workspace  
     
   Godot Version  
   V4.8  
     
   Question  
   Hi. when I start the game, I see that the path on the TileMapLayer is misaligned by one pixel. However, when I check the workspace, it looks aligned.  
     
   Here is what it looks like when it start up the game. Strange thing to note, it’s only the top corners.  
     
   \[图片省略\]  
     
   Here is what it looks like in workspace.  
     
   \[图片省略\]image420×116 1.54 KB  
     
   I have made the TileMapLayer separate.  
     
   \[图片省略\]image417×121 1.55 KB  
     
   I have tried shifting/removing the pixels in the asset, but that also misaligns the path.

2. **发言者 2**（回复第 1 条）：odd  
     
   can you post a video or a zipped form of the project to get a better look?

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Konsens zur Erfassung von addr:country?  
     
   Continuing the discussion from ALKIS vs Luftbild - Neuer Nutzer:  
     
   Gibt es für DE eigentlich einen Konsens zur Erfassung von addr:country? Mir ist neulich aufgefallen, dass es wohl einige Mapper gibt, die diesen Addressteil massenhaft bei existierenden Adressen ergänzen. Die Wikiseite dazu ist wie üblich nicht eindeutig.  
     
   Die einen argumentieren, dieses Attribut vereinfacht die Auswertung von Adressen erheblich, die anderen halten es für überflüssig, weil sich das aus der boundary ableiten lässt.  
     
   Ich selber zweifele ein wenig am Nutzen für Auswertungen, da die Erfassung sehr große Lücken aufweist und auch immer lückenhaft bleiben wird, alleine schon weil das Feld im Adress-Preset von iD überhaupt nicht enthalten ist. Und solange das so ist, könnte es vermutlich auch ganz weg, so wie es einige Länder bereits festgelegt haben. Oder?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Gibt es für DE eigentlich einen Konsens zur Erfassung von addr:country?  
     
   Wäre mir neu. :wink:  
     
   Ich persönlich finde es redundant und lasse es meist weg.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Vielleicht sollte man JOSM diesbezüglich mal updaten, denn einen wirklichen Mehrwert bietet das Attribut nicht, oder? Ich denke dabei an is\_in, das auch irgendwann als überholt aussortiert wurde.  
     
   Naja, mit der Argumentation kannst du dann aber auch PLZ und Ort oder Ortsteil auch raus schmeißen…

4. **发言者 1**（回复第 1 条）：Deswegen stelle ich die Frage ja hier. Wenn so Attribut einen Mehrwert für die Darstellung oder Auswertung der Daten bringt, sollte es auch im iD preset enthalten sein. Wenn das nicht der Fall ist, sollte es aus den JOSM presets und tools raus. Halbe halbe macht da m.E. überhaupt keinen Sinn.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：King Cole Aran pattern 6190  
     
   Hi, has anyone knitted this jumper?  I am having difficulty with the armholes of the sleeves, mine don’t match up with the armholes of the front and back by a long way. On the front and back it says to knit a further 46 rows after decreasing but not the sleeves. Can anyone help with this please?

2. **发言者 1**（引用未收录发言）：Thankyou, I think I now \(hopefully\) understand.

3. **发言者 2**（回复第 2 条）：Hope that it all works out for you. If not, come back and ask again, and please do let us see a photo when you finish.

4. **发言者 3**（回复第 1 条）：Yes, it looks to me like the sleeves are basically just straight tubes that go right into the armholes of the vest, creating a t-shaped sweater with a slightly dropped shoulder.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Save One Movie\!  
     
   Durch ein andere Forum bin ich auf ein cooles Game aufmerksam geworden: man pickt sich von 1970 bis 2025 jedes Jahr einen von pro Jahr ausgewählten Filmen heraus. Und anschließend lässt man alle Kandidaten in einem Deathmatch gegeneinander antreten.  
     
   \[链接隐去\]  
     
   Bei mir hat sich zum Schluss „Jurassic Park“ gegen den ersten „Terminator“ durchgesetzt. Desweiteren kann man das auch mit Games, Serien und Musik machen.

2. **发言者 2**（回复第 1 条）：Bei mir war das Finale Into the Spider-Verse gegen LotR: Return of the King \(Spider-Verse gewinnt\).  
     
   Sind das die erfolgreichsten Filme der jeweiligen Jahre oder die nach IMDB bestbewertetsten?

3. **发言者 1**（回复第 2 条）：Keine Ahnung wonach das sortiert wurde. Ich prangere ja eh an, dass bei 1996 „From Dusk Till Dawn“ nicht dabei war.  
     
   Edit:  
     
   Habe nun auch mal die Serien gemacht und am Ende hat „Supernatural“ gegen „Buffy“ gewonnen.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：String operations are evil \(2025\)

2. **发言者 2**（回复第 1 条）：This article is absolutely correct. When it comes to BOM \(byte order marks\). Paths as an array of parts is also an interesting idea. A lot of the Unicode problems arise because written human language is simply weird. What a mixed bag of a post.

3. **发言者 3**（回复第 1 条）：Please nobody go and check how the entire DevOps ecosystem works.

4. **发言者 4**（回复第 1 条）：Got bitten by this a few days ago. I was passing a search term from one program to another, and a shell in between turned \\\\ into \\. I didn't even get an error it just gave me a list of results that looked completely fine. In the end I took the shell out instead of trying to escape it better.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Quarter-zip Sweater and Puffer Jacket Thank You Cards  
     
   I am lucky enough to have some thank you cards to write nowadays. I decided to put these fun\(ny\) zipper dies to use which lead to using both a knit and a quilted embossing folder.  
     
   \[图片省略\]2026XmasTY-01440×576 102 KB  
     
   \[图片省略\]2026XmasTY-02576×344 77.6 KB  
     
   I felt like the zipper pull needed a little pizzaz so I cut snowflakes to keep it wintery.  
     
   I thought I should have some sheen to the papers for the puffer-look cards which was fun. Because I decided to make these cards horizontal, I found a smaller snowflake die.  
     
   \[图片省略\]2026XmasTY-03576×483 89.1 KB  
     
   \[图片省略\]2026XmasTY-04429×576 81.3 KB  
     
   I also had a good time finding garment-ish prints among my papers to put behind the open zipper.  
     
   I stamped a “thanks a bunch” sentiment inside.  
     
   \[图片省略\]2026XmasTY-05576×424 34 KB

2. **发言者 2**（回复第 1 条）：Honestly, you could make a living selling your creations \(but that would potentially snuff the fun out of them for you so I’m glad you don’t\).  
     
   These are both fun and really well made. Love them\!

3. **发言者 3**（回复第 1 条）：So pro looking, really impressive. Something like this would be perfect for hiking, camping, ice fishing theme. Or cocoa, sweaters, varsity… so many ideas. Really cool.

4. **发言者 4**（回复第 1 条）：Those are great\! I love the snowflake detail. I also spent yeaterday making cards, but can’t share them just yet alas.

5. **发言者 1**（回复第 1 条）：Thanks so much, y’all\! I appreciate you kind words so much\!  You all know how it is - these things can take a couple hours each and that’s one expensive card\!  
     
   发言者 4 I hope you enjoyed your card-making time as much as I did\!

6. **发言者 5**（回复第 1 条）：You did a stellar job with the color combos, the background paper choices, all of it.   As much as I enjoy quilting, the knit ones are my fave\!  That texture with the snowflake pull resting on top - I just love it\!  What a great use for those dies and embossing folders\!

7. **发言者 6**（回复第 1 条）：I love these\! They are soooo cute\!

8. **发言者 1**（回复第 1 条）：Aw, thank you, pals\! I loved how my various supplies came together serendipitously on this\!

9. **发言者 7**（回复第 1 条）：Wow, amazing. I love these\!

10. **发言者 1**（回复第 9 条）：Thank you\! And welcome to 某社区\!

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看到有一个妈妈追赶自己家乱跑的小孩，感觉好像回到了童年。  
     
   当时我妈也是这么追我的，一边追，一边叫我别跑。  
     
   我当时在前面跑，还觉得我妈傻，她拿着菜刀追我竟然还叫我停下来。

2. **发言者 2**：\( ﾟ∀。\)7

3. **发言者 1**：最后我跑到楼上天台，威胁她再过来我就跳下去了。  
     
   她当时只是想砍我，并不想让我死，所以收手了。

4. **发言者 3**：？

5. **发言者 4**：刚来，什么时候开始烧大便

6. **发言者 5**：居然是综1\( ☉д⊙\)

7. **发言者 6**：9xl预备

8. **发言者 7**：\(　д \) ﾟ ﾟ是错版了还是真事

9. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   \( ﾟ∀。\)感觉或多或少都有些吧这种情况，我隔壁栋的朋友还会因为吃饭没吃完被直接拿碗砸脑袋  
     
   当时我在他家做客，看到后感觉我爸妈叫我把嚼不烂吐了出来掉地上的食物再捡起来吃回去也不算什么了

10. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   正常是没有这种情况的  
     
   这下真是允许dAM逃离原生家庭了\( ﾟ∀。\)

11. **发言者 1**：想砍这事儿我记得是因为那天我周末作业没写完

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fan is not running, and no sensors can be found  
     
   The first week or two of running the Ventuno Q, the fan would sporadically spin at very low RPM. I wrote a power virus to see what the box could do, and the fan still didn't kick in. Ran the same test on an EVK and got this:  
     
     \|                             │      EVK       │ Arduino, fan stopped │  
     │ CPU FMA                     │  0.135 TFLOP/s │        0.132 TFLOP/s │  
     │ CPU memory streaming        │       8.9 GB/s │             8.3 GB/s │  
     │ GPU                         │  0.334 TFLOP/s │        0.149 TFLOP/s │  
     │ NPU                         │   4.03 TFLOP/s │         3.99 TFLOP/s │  
     │ Peak temperature \(NPU\)      │        65.6 °C │             106.6 °C │  
     │ Peak temperature, CPU / GPU │ 60.2 / 61.7 °C │      101.5 / 99.6 °C  
     
   I installed a sensor app to try to troubleshoot this, but the sensor app can't find any sensors, so no cpu temperature or fan speed.  
     
   How do I determine if my fan is busted or I am just not getting the fan modes to cool the SoC?

2. **发言者 1**（引用未收录发言）：发言者 2 Wow, fancy repo you got there. Need to do some reading to understand the how-to, but that is a lot of cool functionality. I am very jealous that you understand this board well enough to rearchitect the firmware. Anything that makes RPCs faster by thinking through the system is worth investing time in. Has QC made you an offer yet, :slight\_smile:

3. **发言者 2**（引用未收录发言）：The one I have does spin pretty freely \(at least a few RPM\) if I blow on the fan, so it may be the fan.  
     
   I think you may have an early fan failure that should be under the hardware warranty.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：所有人 \[跨年欢聚学习邀约\]  
   各位同事：  
             岁末收官，聚力迎新。诚邀办公室全体成员及管理层，于 2026 年 12 月 31 日（周四）晚上 20:00，齐聚会议室共同观看跨年演讲。  
   一场年末思想盛宴，搭配零食饮品，在松弛的氛围里一起学习、互通想法，告别过往，奔赴新一年。  
   期待大家准时到场，共度这场有收获、有温度的跨年时光  
          
          
           
   去年哥们提前溜了，跑去人挤人的地方跨了个年，虽说不咋地，也比这强  
   员工福利越来越穷酸不说，你还支配上了。。

2. **发言者 2**：“思想盛宴” 真够招笑的，这领导还真把自己当葱了...

3. **发言者 3**：老登还跨个鸡儿的年，找到安静的角落打胶，打游戏，刷视频不比这个强

4. **发言者 4**："你就框框吃，连吃带拿"

5. **发言者 5**：煞笔老登老板  
   我老板也让我们看过，那个傻叉罗振宇的跨年演讲，不过我们是节后来看的。正常上班时间看，能忍。你这个就太过分了！！！

6. **发言者 6**：哈哈哈，比我当年呆过的傻 x 外包公司的年会还傻 x

7. **发言者 1**：发言者 2   
   可能是老登打开豆包输入：“给我一段让员工参与跨年直播的通知词”  
   才来的这么破绷的词

8. **发言者 1**：发言者 3 还真是，打个胶至少还能从今年爽到明年

9. **发言者 1**：发言者 4 这么点零食，不带搭理他的。我一直以为怎么也得去餐馆聚个餐再回来“学习”

10. **发言者 1**：发言者 5 要是你公司这样的方式来，我还不至于发这条帖子。跨年夜我陪着老登看这些，这不闹呢？

11. **发言者 7**：厉害了这老板

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Openloss – Benchmarking 172 open-weight base LLMs by compression  
     
   Hey HN\! I scored various open-weight LLMs with perplexity-like scoring \(bits per byte\), similarly to the Anthropic and OpenAI postsOnly base models are scored \(non-instruct\), ideally pure next-token predictors although recently even base models undergo some chat / instruction training before post-training \(more on that on the website\).The scoring is subdivided into code, math, and blogsBlogs is particularly interesting, as you can see how the public intuition that Gemma 31B and OG Llama 70B models are the most "tasteful" writers seems to emerge here tooLet me know what you think\!

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Excurio Pirates  
     
   Game-ready assets created for a VR project as part of the Deep3dstudio team  
     
   All models except the Captain are under 15k tris.  
     
   The faces are 3D scans. All sculpting was done entirely in Blender, though the sculpt renders were made in ZBrush.  
     
   ArtStation  -  \[链接隐去\]  
     
   \[图片省略\]Chara2PirateSmugglerShane \(4\)2720×3840 3.81 MB  
     
   \[图片省略\]Chara2PirateSmugglerShane \(1\)6000×5975 4.98 MB  
     
   \[图片省略\]Barbe\_Noir \(1\)6000×5975 4.55 MB  
     
   \[图片省略\]Chara2MerchantCaptainCraig \(1\)6000×5975 4.42 MB  
     
   \[图片省略\]Chara2MerchantCaptainCraig \(4\)2160×3840 2.57 MB  
     
   \[图片省略\]Chara2Vane \(1\)6000×5975 4.18 MB  
     
   \[图片省略\]Chara3BuccaneerBuck \(1\)6000×5975 4.57 MB  
     
   \[图片省略\]Chara3MerchantSailorBillyMeso \(1\)6000×5975 4.9 MB  
     
   \[图片省略\]Chara3MerchantSailorBillyMeso \(4\)2160×3840 2.13 MB  
     
   \[图片省略\]Chara3NassauProstitutePriscilla \(1\)3000×2988 526 KB  
     
   \[图片省略\]Chara3PressGangGaspard \(1\)3000×2988 485 KB  
     
   \[图片省略\]Chara3PressGangGaspard \(4\)2840×3840 2.54 MB  
     
   \[图片省略\]Chara3SettlerSebastian \(1\)6000×5975 4.44 MB  
     
   \[图片省略\]Chara3SettlerSebastian \(4\)2720×3840 2.7 MB

2. **发言者 2**（回复第 1 条）：The guy in blue looks very much like someone I know, lol.  
     
   \(A very wonderful man, actually, not piratical in the least.\)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Urika &gt; 552 interconnect options?  
     
   Hi all  
     
   Question if I may to people using LP12s and Urika I, what interconnects are you using to your naim amp? If only Linn made a silver rca to din I would simply stick with that, as it is in keeping with what Linn are intending to put out as a source sound, but I am told that best to avoid using Naim rca inputs - any thoughts on that?? And any recommendations on a neutral cable that will just let the LP12-goodness through as intended? :slightly\_smiling\_face:  
     
   I need to make a decision before my newly ordered LP12 is made up, difficult choice as I don’t have ready access to try out different cables… I am using Chord Music for ND555 but somehow doesn’t feel the right choice for the LP12 \(although I am still trying to figure out why I am feeling that, aside from the cost\!\)

2. **发言者 2**（回复第 1 条）：Standard Linn silvers rca-rca for me. Into 332, but used the same into 222 and 272 before that. Perhaps a bit unadventurous but never really thought anything was lacking. I’ll be interested in what you.

3. **发言者 3**（回复第 1 条）：I have LP12 Klimax, Urika I. I use Linn Silvers RCA. They sound good to me.  
     
   Nothing wromg with using RCA inputs on 552DR.  
     
   Good luck\!

4. **发言者 1**（引用未收录发言）：Thanks - I do remember preferring lavender to the hi-line when I was using an nds into the 552. Had more life to it in my system. I am nervous about installing say the lavender and then being stuck with it \(not easy to access Urika to swop cables ?\) I guess superlumina could be an option, but not seeing \(yet\) any people using this with the lp12…

5. **发言者 1**（引用未收录发言）：Thanks 某参与者. That could be an option. Although whilst I love what Music does to the steamer, it is a big sounding cable and I am not sure the LP12 needs that adding into the mix :thinking:  
     
   Do you recall how Music sounded vs the silver - as silver is my only reference point at this moment. Do you feel it added more warmth ? \(I don’t want anything warmer than the silvers\)  
     
   Thank you\! :folded\_hands:

6. **发言者 4**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   I’m changing to a different amplifier.  
     
   \[图片省略\]Spill632×447 316 KB

7. **发言者 5**（回复第 6 条）：You might be the first to know, 发言者 4, once I’ve made the mains supply adjustments which we’ve been discussing. :\+1:t3:

8. **发言者 5**（引用未收录发言）：Sarum T does have a mind if its own, but Peter at \[某参与者\] installed mine.

9. **发言者 1**（回复第 8 条）：lol

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frogging with yarn held double  
     
   Hi all,  
     
   I have just about decided to frog the Aran Cardi I’ve been working on for a few months. I was finally able to try it on, and the dolman/batwing sleeve is just so bulky I won’t find it comfortable. I’m working in a thinner yarn held double…is there an easy way to frog and roll it back up separately, or is this just going to be one of those really annoying things?

2. **发言者 2**（回复第 1 条）：It could be a annoying thing if you doing it alone. It could be a fun if you can make it a family thing :grin: one person to frog it and two to roll it, at least asier if frogged yarn got twisted so you can stop often and untwist it.  
     
   Go girl … You can do it \!\!\!

3. **发言者 3**（引用未收录发言）：This is a really nice design. Great if you can work straight from the sweater\!\!

4. **发言者 4**（引用未收录发言）：Stunning poncho. I’m interested in how the crocheting is working out without washing the yarn to relax it. Let us know how it’s going please.

5. **发言者 1**（回复第 3 条）：It makes it a bit bulky to carry around, but I can work on my smaller projects when I go off to one of my knitting groups.

6. **发言者 1**（回复第 4 条）：I plan to start on it today or tomorrow, so should know soon\!

7. **发言者 1**（回复第 1 条）：I did half this swatch with yarn I frogged and wound onto the ball, which straightened it a lot, and half straight from the sweater. I don’t see enough difference to matter, do you?  
     
   \[图片省略\]10000182701920×1920 915 KB

8. **发言者 4**（回复第 7 条）：Looking very nice. The crochet fabric takes away any difference in the yarns that stockinette stitch might show. It’s a beautiful combination of colors which shows up so well in crochet.

9. **发言者 3**（回复第 7 条）：Looks great.  
     
   I’ve never washed frogged yarn before reusing it, I’m such a rebel \(lazy\)\!

10. **发言者 1**（回复第 9 条）：I haven’t either\! But sometimes, just winding it into a ball straightens it some. Doesn’t seem to matter with this yarn, which is already textured. Fibra Natura Cobblestone.

11. **发言者 1**（回复第 1 条）：And that was working up to be entirely too stiff and thick.  Rethinking yet again. I may end up frogging it back into balls after all, so it doesn’t sit any longer and get even more curly.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Eure Top Spiele des Jahres 2026  
     
   Hier ein thread dazu welches eure liebsten spiele des Jahres waren. Am besten getrennt zwischen Spiele die dieses Jahr erschienen sind und welche die ihr erstmals 2026 gespielt habt aber die schon länger verfügbar sind.  
     
   Erst wollte ich top 3 machen aber vermutlich besser ohne harte Einschränkung.

2. **发言者 2**（回复第 1 条）：Gelten Spiele, die dieses Jahr den Early Access verlassen haben, auch als „dieses Jahr erschienen“?

3. **发言者 3**（回复第 2 条）：Nein :eddy:

4. **发言者 2**（回复第 3 条）：Nooooooo :beanfeels:

5. **发言者 3**（回复第 4 条）：Nur Spaß :beanhug:

6. **发言者 1**（回复第 2 条）：würde sagen ja

7. **发言者 4**（回复第 1 条）：Von 2026 erschienen Games habe ich auch nur drei bislang gespielt:  
     
   Resident Evil: Reqium  
     
   007 - First Light  
     
   WWE - 2K26  
     
   Würde ich auch alle drei zu meinen diesjährigen Top-Games zählen. Hinzu kommt noch:  
     
   House of Ashes

8. **发言者 5**（回复第 1 条）：Zelda - OOT remake  
     
   Queens Domain  
     
   Syberia - The World Before

9. **发言者 2**（回复第 5 条）：Uff, Glück gehabt :beancomfy: :beanhug:

10. **发言者 3**（回复第 9 条）：Na dann hau raus\!

11. **发言者 2**（回复第 1 条）：Hm, gar nicht so einfach :thinking:  
     
   Meine Top-Spiele, die 2026 erschienen sind:  
     
   Enshrouded  
     
   Meccha Chameleon  
     
   Crimson Desert  
     
   Meine Top-Spiele, die ich 2026 begonnen habe:  
     
   Tropico 4  
     
   Warhammer 40K: Mechanicus  
     
   Honorable mentions:  
     
   Playtest: Soulframe  
     
   Playtest: Wardens of Avalon  
     
   Falls ich was vergessen habe, ergänze ich das noch. :beanlurk:

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：File descriptors with strings attached

2. **发言者 2**（回复第 1 条）：Linux really will do anything to avoid implementing Capsicum.

3. **发言者 3**（回复第 1 条）：From the title I expected meta data attached to fds, which would be useful for things like adding MIME-types to stdin/stdout. But this is useful too, I guess.

4. **发言者 4**（回复第 2 条）：What if they come up with a capability system, but nobody tells them until after?  
     
   Reminds me of Guido's opposition to lambdas; "NO, that sounds too theoretical/complicated", "wait, this is actually useful\!"

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Removing a failed my\_webapp install purged coolwsd \(Collabora\)  
     
   What app is this about, and its version: Collabora, 26.04.6~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Hello,  
     
   On 2026-12-24, after a failed my\_webapp install, Collabora went down \(502 on /hosting/discovery\). According to /var/log/apt/history.log, at 12:15:38:  
     
   apt-get ... autoremove --purge my-webapp--3-ynh-deps  
     
   purged not only that app’s PHP 8.6 packages, but also coolwsd \(26.04.7.1\), code-brand, the collaboraoffice\* packages and other Collabora dependencies.  
     
   collabora-ynh-deps \(26.04.6-1~ynh1\) stayed installed, although it depends on coolwsd and code-brand \(with no version constraint\).  
     
   Fix:  
     
   yunohost app upgrade collabora --force --no-safety-backup  
     
   \(the safety backup failed because /etc/coolwsd/coolwsd.xml was gone\)  
     
   After the fix, “apt-get -s autoremove” did not propose removing Collabora. I still marked its packages with “apt-mark manual”.  
     
   Any idea what caused this?  
     
   Thanks\!  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：did you try remove collabora and resintall it ? I have to do this also a week ago…

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2027跨年祝福短信邮箱电话串来ﾟ∀ﾟ\)σ  
     
   本串将会在2027年1月3日0点删掉\(　ﾟ 3ﾟ\)  
     
   肥卿们可以在这串留下自己的号码和邮箱（毕竟是大晚上，如果需要不打电话或其他特殊请求也要写清楚噢\(\`ε´ \)），然后期待被肥哥们的祝福塞爆吧₍₍\(ง\`ᝫ´ \)ว⁾  
     
   我先来\(　ﾟ 3ﾟ\)  
     
   \[联系方式隐去\]

2. **发言者 1**：之前给很多肥哥写过很多很多信，现在有将近5GB的信件了  
     
   有些肥哥的可能被拦截到垃圾信箱里了。记得打开来看  
     
   如果发现某一个时段之后就没收到过信了，大概率是肥哥的邮箱把我的ban了导致的\( ´\_ゝ\`\)

3. **发言者 2**：\[联系方式隐去\]

4. **发言者 2**：今年一直被一个叫tsaiyunjui的肥哥发祝福，辛苦了\|∀\` \)

5. **发言者 2**（回复第 4 条）：\[引用第 4 条\]  
     
   哎呀，好像就是po\( ﾟ∀。\)777

6. **发言者 3**：\[联系方式隐去\]  
     
   期待ing  
     
   \[数字标识隐去\]

7. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   就是我\( ﾟ∀。\)

8. **发言者 4**：\[联系方式隐去\]\( ﾟ∀。\)

9. **发言者 5**：\[联系方式隐去\]\(｀･ω･\)爱你老肥

10. **发言者 6**：\[联系方式隐去\]  
     
   提前，新年快乐！

11. **发言者 7**：\[联系方式隐去\]\(=ﾟωﾟ\)=

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\*\*标题\*\*  
     
   给 too many lemons 做了个攻略站，街上堆了 10 亿个柠檬，第一步是攒 3 美元买榨汁器  
     
   \*\*正文\*\*  
     
   一辆卡车把整条街埋在了柠檬堆里。怎么办？支个摊，卖柠檬水。  
     
   《Too Many Lemons》开局只能徒手捡两个柠檬，走到案板前切开、榨汁、装杯，再端去摊位卖。每杯 1 美元，跑完第一趟刚好赚 2 美元，离买一台手动榨汁器还差 1 美元。  
     
   我给这款游戏做了个中文玩家也能照着玩的攻略站，把第一笔生意怎么做、后面买什么设备、怎么跟朋友联机分工都整理了一遍。站里也能直接玩，电脑和手机浏览器都行。  
     
   我觉得最有意思的是，买完榨汁器之后，下一笔钱该花在哪儿？要是案板上总没柠檬，花 9 美元买个桶，一趟多拎几个，可能比花 12 美元换台更快的榨汁机划算。  
     
   想试一局可以选 \*\*Quick play\*\*，刷新或关掉页面就会结束这局。想下次接着玩，记得选 \*\*Play with saves\*\*。  
     
   \[Too Many Lemons\]\(\[链接隐去\]  
     
   有玩过的朋友吗？你们是先买桶还是先升级榨汁机？也想听听联机时谁最容易忙不过来。

2. **发言者 2**：AI 写的文案？

3. **发言者 1**：发言者 2 啊哈？这不尴尬了🥲

4. **发言者 3**：发言者 2 百分百的，最后一句我懂，因为我也曾经让 AI 写过。

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How has your attention span changed in 2026?  
     
   Hi HN,  
   As the year winds down, time for a little introspection.I've personally found that my ability to sit down and focus on a task is vastly diminished. Maybe due to heavy reliance on the async agentic coding loop; maybe it's the easy distractions on my phone or workstation; maybe it's the lack of dopamine hits when coding. Getting things done is ironically harder with all of this "help" from AI.What about you?

2. **发言者 2**（回复第 1 条）：... what was the question?

3. **发言者 3**（回复第 1 条）：The requirement to "to sit down and focus on a task" has vanished. Instead, we now throw prompts at AI, wait xx minutes, repeat. Normally with 4 or 5 different sessions working on different tasks/projects because of the dead time between the agent replying.My brain is fried.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What happened to my streak? is it a bug? can i fix it?  
     
   i basically been perserving it through the days and it wend down to 1 without a reason though i studied today and yesterday  
     
   \[图片省略\]10000356671116×340 41.6 KB

2. **发言者 2**（回复第 1 条）：timezone jumping to utc-12 on its own is wild. no wonder streaks keep dying

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Pooh Bear Memory 🍯  
     
   \[图片省略\]Winnie\_the\_Pooh\_BlenderArtist\_Q933840×1800 4.72 MB  
     
   Some stories never leave your heart. :honey\_pot::deciduous\_tree:  
     
   Winnie the Pooh was one of my childhood favourites, and it will always hold a special place in my heart. Inspired by those beautiful childhood memories, I decided to recreate a little piece of that magical world in Blender.  
     
   A small tribute to a story that made childhood feel a little more magical. :heart:  
     
   Inspired by Winnie the Pooh  
     
   Created In Blender 5.3  
     
   Graded in photoshop  
     
   Assets are from sketchfab  
     
   \[图片省略\]Screenshot 2026-12-29 2104401132×529 615 KB  
     
   Viewport display

2. **发言者 2**（回复第 1 条）：That’s very nice :grinning\_face\_with\_smiling\_eyes:

3. **发言者 1**（回复第 2 条）：Thank you so much\! I really admire your work and have learned a lot from you :heart::heart:

4. **发言者 3**（回复第 1 条）：nice work \!

5. **发言者 4**（回复第 1 条）：It looks like CR’s feet are being clipped by that rock.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：3D Retro Character  
     
   What if the C64 never died? I made a real-time 3D character engine in its 16 colors  
     
   Hi everyone\!  
     
   I kept wondering what home computers would look like today if the golden age had never ended. So I made C64 3D Engine.  
     
   To be clear: it runs on a Windows PC, not on a real C64, and it’s not an emulator. It’s a love letter to the look of the machine.  
     
   What it does:  
     
   Loads 3D models and animations \(Mixamo works\) and renders them in real time  
     
   A Strict mode with the 16-color palette and big chunky pixels, and an Enhanced mode that takes more liberties  
     
   25 rendering styles: Gouraud, Phong, wireframe, CGA, VHS, point cloud, rotozoom…  
     
   Characters that feel alive: they look at you, blink, breathe, and can lip-sync to an audio file  
     
   The character in the video is called Echo, and she presents the demo herself. Her voice is synthetic, and I built the engine with the help of AI.  
     
   Video: \[链接隐去\]  
     
   Which rendering style feels the most “C64” to you? And what’s missing? Honest feedback welcome\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Calling Mains Power Cable Believers  
     
   I’m just curious. Has anyone who had positive experiences with power cables considered used cables which cost about twice the original budget and reaped the benefits thereafter? I’m referring to rather costly power cables, used prices starting from say £3k/€3.5k/$3.8k.  
     
   If the power cable exceeded your expectations new or used, may I ask what is it? I would appreciate any experiences.

2. **发言者 2**（回复第 1 条）：发言者 1 Yes. As an example. I’ve bought Shunyata cables that were more expensive than the ones I had without any auditions and it’s been fine

3. **发言者 2**（引用未收录发言）：发言者 1 I think you’d be better off with a Sigma- X XC. If only because you understand the Shunyata sound., Siltech is great stuff, but you’re taking an expensive gamble. If you want why not consider a Shunyata Omega-X XC ?

4. **发言者 3**（引用未收录发言）：Surely a £15,000 amplifier should be brilliant, without the need for a £3,000 mains cable to make it sound ok. If it doesn’t work for you, get rid of it, rather than throwing good money after bad.

5. **发言者 4**（引用未收录发言）：This is the bit I just don’t get. Why on earth spend all that money on a cable to go from the wall to the piece of kit when the rest of the house wiring is simple twin and earth.

6. **发言者 5**（引用未收录发言）：Ah right, yes not a magic fix for a bad product for sure. For a great product like a 52 though it’s taken it to the next level in what it can resolve.  
     
   Also working brilliantly is a Powerline on a nd5xs2, some would say that’s over investment on the power side.

7. **发言者 6**（回复第 6 条）：I still can’t believe I paid £320 for a Powerline for my Nova  :scream:

8. **发言者 7**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   It’s a bit like buying an expensive wine and drinking it from a beer glass the moment it arrives.  
     
   I disagree,  it’s about drinking said wine from a 50p ASDA wine glass or a £300 Baccarat wine glass. The wine tastes the same but it’s presented differently. If the wine glasses were switched out the likelihood is no one would notice the difference.

9. **发言者 8**（回复第 1 条）：Talking of dedicated mains supply does anybody in Norfolk UK know a reliable electrician who can do this. I’ve spoken to three different electricians and then three no shows.

10. **发言者 9**（引用未收录发言）：Just drink beer instead.

11. **发言者 10**（回复第 9 条）：Same experience in Germany. All of the ones i spoke to about this kind of said I am nuts :grinning\_face:

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tag for underground parking "streets"?  
     
   I came across an underground parking that has its “streets” mapped as highway=service \+ indoor=yes.  
     
   It’s causing quite a lot of clutter since the map shows streets that only exist underground but aren’t used to connect any points in the city, at least not in any realistic way. They really should have been mapped according to indoor mapping rather than street mapping.  
     
   I want to take away the highway tag but I don’t know what to replace it with. Perhaps indoor=highway? What tags should I use?

2. **发言者 2**（回复第 1 条）：If it’s underground, I would have thought that adding layer=-1 \(&amp; increasing -2 etc if it keeps going down\) would have been better then “indoor”?

3. **发言者 1**（回复第 1 条）：I now see that there isn’t an easy solution for this problem and current tags don’t clarify ambiguity enough. Data consumers probably aren’t ready no matter what is done.

4. **发言者 3**（回复第 3 条）：well, location=underground leaves very little room for ambiguity, does it?

5. **发言者 1**（回复第 4 条）：For where it is? Yes. For if it’s useful for connecting two points on map or if it’s part of a semi-closed system? No.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trouble following a pattern.  
     
   Cast on 27 &amp; work 11 rows rib. Problem row: rib 3 \(3:2:2:3\), \(M 1, rib 1 \(1:2:2:2\), m 1, rib 2\) 7 times, \(m1\) 0 \(1:0:1;1\) times, rib 1 \(3:1:3:4\). 39 \(42:45:48:50\) sts.  
     
   I end up with 36 sts.

2. **发言者 2**（回复第 1 条）：Can you give us the name of your pattern and designer, please?  And which size are you making?  
     
   Assuming the smallest size and removing the other sizes, I get:  
     
   rib 3, \(M 1, rib 1, m 1, rib 2\) 7 times, rib 1. 39 sts.  
     
   3 \+ \(5 x 7\) \+ 1  
     
   3 \+ 35 \+ 1 = 39  
     
   So it should work. Maybe you’re not getting all of the M1s?

3. **发言者 3**（回复第 1 条）：Welcome to 某社区\!  
     
   The numbers work out for all the sizes. The problem may be with the cast on of 27sts.  
     
   A cast on of 25sts would work for the first size assuming you are making the increases between sts \(not using a kfb for example\).  
     
   For size 2 a cast on of 27sts works and the increases give you 42sts  
     
   Knowing the pattern name and designer and the size you’re making will help.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frohe Weihnachten. Ostern und co  
     
   Ka ob es keinen Thread gibt, oder ich zu blöd bin ihn zu finden.:smiling\_face\_with\_tear:  
     
   Aber wünsche euch allen frohe Weihnachten und eine besinnliche Zeit, egal ob mit Familie, Freunden oder alleine.  
     
   War dieses Jahr wieder etwas mehr  im Forum aktiv, wenn auch auf einzelne Threads beschränkt und fand den Umgang hier sehr schön und entspannt :slight\_smile:

2. **发言者 2**（回复第 1 条）：Ich wünsche euch ebenfalls frohe Weihnachten und einige geruhsame Tage. :slight\_smile: :christmas\_tree:

3. **发言者 3**（回复第 1 条）：Von mir auch frohe Weihnachten ans Forum. Ihr wart wirklich sehr brav dieses Jahr. :beancute: :christmas\_tree: :herz:

4. **发言者 4**（回复第 1 条）：Frohe Weihnachten\!

5. **发言者 5**（回复第 1 条）：Ich wünsche euch allen frohe Weihnachten :christmas\_tree: :partying\_face: :gift:

6. **发言者 6**（回复第 1 条）：Eine Flasche Wein intus. Also wünsche ich euch frohe Weihnachten

7. **发言者 7**（回复第 1 条）：Bohnige Weihnachten…weihnige Bohnnachten…ach ihr wisst schon :beanderp: :christmas\_tree: :xmas\_budi:

8. **发言者 5**（回复第 1 条）：Meine Geschenke heute :smiley:  
     
   \[图片省略\]IMG\_20261224\_2059571920×1440 183 KB

9. **发言者 8**（回复第 1 条）：Frohe Weihnachten, ihr Süßis\! :christmas\_tree: :beanhug:

10. **发言者 9**（回复第 1 条）：Frohe Weihnachten allen :christmas\_tree::santa:.  
     
   Viel Liebe und Gesundheit an alle :beankiss:

11. **发言者 10**（回复第 1 条）：Frohe Weihnachten, ihr Lieben\! Ich hoffe, ihr habt entspannte Feiertage. :beancomfy::heart:

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看到小众xp被莫名其妙转出来嘲感觉好尴尬，人家只是想导个管子抠个b，一群人非要扯大旗说辱这个辱那个这主义那主义，本来就是小范围享受的东西了又没到处乱发\(;´ヮ\`\)7

2. **发言者 2**：指的是哪一个

3. **发言者 3**：好奇什么xp

4. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   其实想嘲什么都能嘲吧，就凌辱ntr这种比较大众的也经常被拉出来骂，我是觉得对导管子的东西就不要太在意了\( ﾟ∀。\)

5. **发言者 4**：有牛啊\(´ﾟДﾟ\`\)

6. **发言者 5**：没办法\( ´ー\`\)现在一边是体量越来越大内部越来越混乱的主流互联网，一边是用户下沉引来的总想把阴暗角落拉到聚光灯底下的傻之逼，可以说小圈子的微妙平衡被打破几乎是不可避免的结局。我也想解释不是每个足控都喜欢冒臭气的雷霆大脚丫子怼屏幕上，奈何真信的人能有多少。大众接受度相对高的都尚且如此，更别提更小众的xp了，还是提前做好准备保存尽量完善的本地备份吧，起码不怕日后没素材用

7. **发言者 6**（回复第 3 条）：\[引用第 3 条\]  
     
   异性恋

8. **发言者 7**：xp岂是如此不便之物？干脆把嘲的人一起当素材撸了

9. **发言者 8**：都不用小众，看辣仙和乙小妹互相嘲讽简直是互联网上最闹麻的一件事，一帮性压抑异性恋嘲笑另一帮性压抑异性恋性压抑，然后在互联网上制造出大量性别对立垃圾

10. **发言者 9**（回复第 9 条）：\[引用第 9 条\]  
     
   而我的xp是磕这对宿敌异性恋99

11. **发言者 10**（回复第 10 条）：\[引用第 10 条\]  
     
   我也是\(\`ヮ´ \)

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Flagging b-words  
     
   Is there a limit on flags given?  
     
   If so, what is it?  
     
   If not, I assume I have flagged inaccuratly.  
     
   My request: Bots are configuring profiles as hidden. Please make "hidden" also be tied to trust level, duration and "likes" given, until it learns to "like," then exploit another of their weaknesses.

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   If not, I assume I have flagged inaccuratly.  
     
   I don't understand this comment, please explain.  
     
   Thank you

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   please explain  
     
   Is my accuracy of flagging b-words and slop dumpers inaccurate to the point of blocking me from flagging?  
     
   \[图片省略\]Screenshot\_20261228\_124734\_Chrome1080×519 45.1 KB

4. **发言者 3**（回复第 3 条）：\[图片省略\] 发言者 1:  
     
   Is there a limit on flags given?  
     
   "too many times" seems to imply a limit.

5. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 3:  
     
   a limit.  
     
   Many times Discourse tells me I can't post because I posted too many times... on the first post in a day.  
     
   As far as "limit," that was my first post of the day... and a "limit" would mean "never can I flag again," because of the "limit" notification.  Perhaps a "rate" could be made known.

6. **发言者 3**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   and a "limit" would mean "never can I flag again," because of the "limit" notification.  
     
   And "Wait 14 hours before trying again" would mean it was all a cruel joke. :rofl:

7. **发言者 1**（回复第 6 条）：\[图片省略\] 发言者 3:  
     
   "Wait 14 hours  
     
   ... only one flag allowed every 14 hours from here on out... when the b-words and slop dumps are more than ten a day.  
     
   Looking for clarification of the terms... and restricting "hidden" profiles... or if it is a Discourse issue.

8. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   additional suspicious activity detector system is completely transparent to normal users  
     
   It really needs intense training for the new bots.  How can I help?

9. **发言者 1**（引用未收录发言）：Thank you for all you do for the Forum, which includes the other admin.  
     
   p.s. Have I reached my "flag" limit?  Is it a discrete number or a rate?  
     
   \[图片省略\] 某参与者:  
     
   welcome any ideas  
     
   p.p.s make "profile hidden" be tied to trust level, duration of account and "likes" given... until bots learns to "like"

10. **发言者 1**（引用未收录发言）：I was able to flag an hour ago. I did not think to post the ability.

11. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Yes.  
     
   Ah, I was using my phone when I asked about \(and not seeing\) the .md... on the laptop, the .md works.

<!-- samples:end -->
