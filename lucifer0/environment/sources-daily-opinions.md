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

<!-- intake-request:intake-c4552e15a68d4f98a5c970f308615aee -->
<!-- samples:start -->

采集时间：2026-11-29 23:58:44（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fund &amp; Fortidsminder skifter website  
     
   Kulturministeriets webside om Fund &amp; Fortidsminder skifter tilsyneladende websted. På det nuværende websted hedder det:  
     
   Denne side \(\[链接隐去\] opdateres ikke længere.  
     
   Find det nye Fund og Fortidsminder på kulturarv.slks.dk \(\[链接隐去\]  
     
   hvor jeg har indsat webadresserne. Dvs. før kunne det om en lokalitet fx hedde:  
     
   source:url=Lokalitet  
     
   hvor det nu i min terminologi kunne hedde:  
     
   website=Kulturarvskortet  
     
   Jeg har \(mindst\) tre spørgsmål til eksperterne:  
     
   Mange lokaliteter er mærket “source:url=”, hvor jeg ofte bruger “website=” – er der en vigtig forskel? Skal jeg foretrække den ene måde fremfor den anden?  
     
   Der er mindst 200\+ lokaliteter i Slagelse Kommune – kan de rettes på en nem måde?  
     
   Hvad med alle lokaliteterne i DK?  
     
   Tak for indspark\!

2. **发言者 1**（引用未收录发言）：OMG, der måtte jo være en længere forklaring et sted… Tak for henvisningen, jeg må lige studere den lidt før jeg går videre…

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting group potluck soup that holds up in a slow cooker?  
     
   Our Sacramento knitting group meets Saturday afternoons and we take turns bringing something for the table. I have a slow cooker and was thinking about an easy lentil soup since it can sit on low for a few hours while we work through our projects. My concern is timing and texture: will the lentils turn mushy if they stay warm for three or four hours, and does the soup thicken too much as it sits? I also do not want to soak anything overnight because I usually decide what to make the morning of. I found a one-pot lentil soup recipe online that says no soaking is needed, but I have not made it and cannot speak to how it behaves in a slow cooker rather than on the stove. Has anyone brought lentil soup to a knit night or potluck and kept it warm for hours? Any tips on liquid ratios or when to add vegetables so they do not fall apart? I would appreciate hearing what worked.  
     
   I found this Easy Lentil Soup Recipe \(One Pot, No Soaking\) while searching for no-soak options, but I still can’t tell how it holds up on low for three or four hours without turning to mush. Anyone tried keeping lentils warm that long?

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：现在 gta 6 已经出来了，但是 pc 版要等到 27 年第一季度才出来，我写了个站点追踪移植 gta 6 pc 的开源项目。  
   \[链接隐去\]

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 買東西的時候很快樂但拆包裹很懶  
     
   \[引用未收录发言\]  
   : 覺得自己真的很矛盾，網購的時候可以花好幾個小時比價看心得  
   : 下單之後還會一直看物流進度，巴不得隔天就收到  
   : 結果包裹真的送到了，反而可以放在家裡好幾天都不拆  
   : 尤其是那種需要整理或清洗才能使用的東西  
   : 想到拆完還要處理紙箱跟包裝材料，就突然失去動力  
   : 有時候甚至下一批包裹都到了，上一批還原封不動躺在旁邊XD  
   : 開始懷疑自己享受的到底是購物，還是等待東西送來的那種期待感  
   : 有人跟我一樣嗎？  
   : 還是大家收到包裹都是迫不及待馬上拆開  
     
   這樣聽起來很矛盾啊？  
     
   如果真需要上網買東西，正常來說一定是基於特定需求，如果真的為此感到懶惰，那網購  
   的目的到底是什麼？  
     
   而且如果因為規格不達標（如數量不對、漏風等），而需要回頭去跟賣方談，往往也必須  
   要有拆封證明（錄影畫面）才行  
     
   不然在品質監督上，很容易淪為羅生門（買方吵東西有問題，但賣方卻認為東西不應有問  
   題等）  
     
   這些優先順序，總該要搞清楚才行...

2. **发言者 2**（回复第 1 条）：又來講廢話了

3. **发言者 3**（回复第 1 条）：就買了不需要的東西 有的人買東西

4. **发言者 3**（回复第 1 条）：是因為需要 有的人只是因為想要而

5. **发言者 3**（回复第 1 条）：買 衝動過了可能就不想要了

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[心情\] 跟自己的小孩嘔氣  
     
   感覺妳還蠻幸福的呀  
   1.老公顧家，要忍受都在外面工作不能陪伴孩子的日子。孩子也愛他  
   2.妳還很上他的心  
   3.他有提前預告不是硬來蠻幹，都提前預告了感覺得出他的期待。  
     
   看下來其實我真的覺得他沒啥問題  
   期待落空和妳在文章中那種事不關己的態度多少會讓人有點氣餒，畢竟夫妻關係和房事應  
   該是雙向的。  
     
   妳也不看看很多人妻在婚姻中最常抱怨的是什麼？  
   就是老公不顧家、小孩不親爸都黏媽媽、老公不碰她、老公外面有人、家務繁忙老公硬來  
   等等...  
   他不是完美但還不錯吧？有到需要上網發一篇要公幹他的程度嗎？  
     
   —  
     
   哎  
   您的故事讓我想到我一個朋友  
   也是長期在外面工作的  
   老婆每次他回來都會把小孩哄睡然後給他驚喜，或是有什麼戰袍和小情趣什麼蛋之類的（  
   再講下去就18禁了）。  
   夫妻關係可好的咧...  
   他也更努力在工作、更愛他的家庭、超愛他老婆。  
     
   準備一點小心意或是幫忙哄哄小孩應該不難？當然如果不願做也沒差沒有對錯，畢竟婚姻  
   和夫妻心靈關係是你自己的。  
     
   我是覺得男性這種生物真的很簡單好拿捏啦...

2. **发言者 2**（回复第 1 条）：有心沒心其實都看得出來

3. **发言者 3**（回复第 1 条）：馭夫術這麼簡單就是有一堆白癡要對著幹

4. **发言者 4**（回复第 1 条）：能靠半百肉體就抓緊的老公，不知道到底在不滿什麼

5. **发言者 5**（回复第 1 条）：老公半百了還有需求,你應該要感恩...

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verified Garbage: An experimental formally verified cryptography library

2. **发言者 2**（引用未收录发言）：That’s what makes me nervous about this kind of thing. I didn’t read the whole article but the difficulty in doing this typically is that you need to have a formal model of the ISA and the microarchitectural guarantees to reason about. LLMs cannot wish that model into existence.

3. **发言者 3**（引用未收录发言）：The writing though is inscrutable. LLM generated text is sterile. It would me interesting it the text added anything beyond asking an LLM to tell me what the code is about. The post could be a link to the source code and instructions to generate the post.

4. **发言者 4**（回复第 2 条）：Indeed, they need to encode which promises of instruction constant-timeness are credible \_going forward\_, which is sometimes more of a political act of «will they dare to make this non-constant-time in next generation» than even a technical act of interpreting published documentation.

5. **发言者 5**（回复第 3 条）：I'm sorry to be the bearer of bad news, but if you don't like the writing, that's human writing you don't like.

6. **发言者 6**（引用未收录发言）：Would it be possible in principle to prove properties based on assumptions about the precise timings, and then fill out which assumptions hold based on the specific CPU at hand? Or proofs that hold regardless of precise timings, similar to how cache-oblivious algorithms work independently on the cache size.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Filmulator Qt6 progress  
     
   I have a new side computer so I’m using it as a workspace to get Filmulator onto Qt6 without disturbing my existing dev/editing PC, which should enable important things like color management, I think…  
     
   I believe I have Qt6’s QML differences dealt with now, but some small changes may appear as I test.  
     
   Next is getting CI running again and then I’ll start to add more features.  
     
   Incidentally my new computer is pretty funny, a 3d printed toilet case for a Framework Laptop 12 mainboard, that you turn on by pulling the flush lever.  
     
   \[图片省略\]image801×1200 141 KB  
     
   \[链接隐去\]  
     
   I also made it so that a listener waits for the logout/shutdown menu which you get from pressing the power button, and plays a flush sound.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：没有人了

2. **发言者 2**：没人有了

3. **发言者 3**：有人没了

4. **发言者 4**：没有人类了

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：This is the Sinclair ZX Spectrum  
     
   The ZX Spectrum\!, do I need to say more?  
     
   The Speccy is a legendary computer, although I never experienced the real thing, I know what it means to a lot of people, for many it was like the first kiss I guess, the first time some people were able to play games at home and  to program a computer.  
     
   It is amazing what programers did with this tiny device, creating amazing games and bringing joy to many of You buddies.  
     
   I hope You like this work friends, I  modeled it with the respect it deserves.  
     
   Long life the ZX Spectrum\!.  
     
   \[图片省略\]zxft61936×1971 2.54 MB  
     
   \[图片省略\]zxfb2078×1457 2.18 MB  
     
   \[图片省略\]zxft1965×1971 2.68 MB  
     
   \[图片省略\]zxft21965×1971 2.77 MB  
     
   \[图片省略\]zxft31965×1971 2.9 MB  
     
   \[图片省略\]zxft41965×1959 2.79 MB  
     
   \[图片省略\]zxft91965×1959 2.71 MB  
     
   \[图片省略\]zxft71936×1971 2.47 MB  
     
   \[图片省略\]zxft81936×1971 2.47 MB  
     
   \[图片省略\]zxft71936×1971 2.3 MB  
     
   \[图片省略\]zx rc32076×1855 3.28 MB

2. **发言者 2**（回复第 1 条）：Great job, I’ve been looking forward to seeing what you create next\!  
     
   The ZX spectrum is a very impressive and stylish little computer and playing a pivotal role in personal computers. :tada:  
     
   Though I have never seen one in person\!

3. **发言者 1**（回复第 2 条）：Hello Nerdy\! I hope You are having a nice day\!, Thanks a lot buddy, yeah the ZX is a great tiny piece pf hardware.  
     
   Neither I saw a real one, only by emulation I have experienced it.  
     
   Great to read You Nerdy.

4. **发言者 3**（回复第 1 条）：This looks really good, incredible work, I always love seeing your posts.

5. **发言者 4**（回复第 1 条）：I love the accuracy of the model. Amazing\! Did you also paint all the textures?

6. **发言者 5**（回复第 1 条）：Amazing as usual\! Can’t see anything that could be improved on here. Looking forward to the next one\!

7. **发言者 1**（回复第 4 条）：Thanks a lot Withers 99\!, I am very grateful to You, You always give advice or feedback and it encourage Me to try harder everytime. So long Buddy.

8. **发言者 1**（回复第 5 条）：Hi there\!, Thanks Roland\!, I painted some but most textures are procedural, I think You may be curious about the letters : usually I prefer to get a spot on picture and mask the letters and fix as necessary, this way I get a picture with alpha, that way I think I can preserve the original look better.  
     
   Bye friend, thanks for chiming in.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Why haven't LLMs made any CS breakthroughs?  
     
   We keep seeing stories about SOTA models making mathematical breakthroughs. However there doesn't seem to be the same sort of advancements being made for practical computer science data structures.Perhaps I'm not noticing it on HN or it's just not as glamorous and not making headlines as much.Still I've using Claude and Codex to implement structures based on radix-balanced trees following Immer, a library for persistent immutable collections in C\+\+. Even working with Astra 6.2 on MAX it really doesn't appear to suggest any novel sort of arrangements on its own. I'm curious if there's been any practical developments aside from just making better Lean models or making it more efficient to port existing ideas.

2. **发言者 2**（回复第 1 条）：Why would it propose a new method completely from scratch on its own? It has plenty to choose from.If you want it to try and come up with something new you have to tell it why the existing ones aren't good enough.Why haven't they made breakthroughs? Because you haven't actually asked it to.

3. **发言者 3**（回复第 1 条）：They have, e.g. the VP \!= VNP result is firmly theoretical computer science

4. **发言者 4**（回复第 1 条）：It's kind of ironic that I ask this, but have you asked LLMs this at all? Info about the 3-SAT Conjecture being refuted will appear, which was news in October.

5. **发言者 5**（回复第 1 条）：..just one \[链接隐去\]

6. **发言者 6**（回复第 1 条）：LLMs are constrained by your guidance prompt while RL will push it into the distribution which solved the problem most reliably you could try it and give it tools to debug it and see what happens

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stolpersteine Dresden - Update zusätzlicher Tags  
     
   Nachdem es über Dresden: wikidata-Verweise an Stolpersteinen ergänzen \(~280 Knoten\) ein positives Feedback zum Update der Wikidata Tags gab habe ich diese Änderung durchgeführt. Die Changesets dazu finden sich unter Automated edits/发言者 1 - OpenStreetMap Wiki  
     
   Es ergaben sich in der Diskussion dann weitere Tags die sich ebenfalls mit Scriptunterstützung per Massenedit aktualisieren lassen. Hierzu gibt es eine weitere Wiki Seite mit den geplanten Änderungen. Ich habe 5 Stück geändert, auch diese Änderungen finden sich auf der Seite:  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Automated edits/发言者 1/Stolpersteine Dresden Tags - OpenStreetMap Wiki  
     
       
     
       
         
         
       
     
       
     
   Ich bitte erneut um Feedback zu den geplanten Änderungen.  
     
   Ich würde diese dann gerne nächstes Wochenende umsetzen.

2. **发言者 2**（回复第 1 条）：Statt memorial:addr könntest du object:\* verwenden, das ist genau für diesen Zweck gedacht, ist dokumentiert und hat schon einige Verbreitung.

3. **发言者 3**（回复第 1 条）：Noch eine Anmerkung:  
     
   Sind die Pipes wirklich sinnvoll? Gibt es eine Anwendung, welche die Pipes auch auswertet? OsmAND zum Beispiel gibt die einfach nur wieder, aber formatiert dadurch nichts. Dadurch verschlechtert sich nur die Lesbarkeit für Menschen ohne erkennbaren Vorteil. Falls das keinen Nutzen hat, sollten die Pipes auch entfernt werden?

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Release candidate: Godot 4.8 RC 1  
     
   Godot 4.8 has arrived at the Release Candidate stage\!  
     
   Fuzzy searching, \`Trail3D\`, editor main screen docks, symbol renaming, and more await in a production-ready environment :rocket:  
     
   Help us get it over the finish line with one final round of testing:  
     
       
         \[图片省略\]  
     
         Godot Engine  
       
     
       
       \[图片省略\]  
     
   Release candidate: Godot 4.8 RC 1 – Godot Engine  
     
     We give thanks to our contributors for an efficent release cycle\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim SBL gaskets and aluminium pads  
     
   I’m trying to replicate the rectangle gaskets and aluminium pads used on Naim SBL speakers. I sourced some open cell neoprene foam from Amazon which was 5mm thick but I’m not happy with the density compared to the original. I also sourced a small aluminium sheet which was 0.5mm thick and yet to cut it to the right measurements. I was wondering if anyone has recently done this to their SBL’s and could provide the wording used to search and source the correct materials that are near the original used. I have searched on the forum but failed to find enough to help me. Would appreciate your help and if by some miracle someone has some spares\! Thank you.

2. **发言者 2**（回复第 1 条）：Have you tried Tom Tom Audio?

3. **发言者 3**（回复第 1 条）：Good info here\!  
     
       
       \[图片省略\]  
         
         SBL Gaskets Hi-Fi Corner  
         
     
       
     
       
       Does anyone know where a set of gaskets for MkI SBLs might be located. I know that Cymbiosis and Tom Tom Audio used to stock them, although it appears that supplies might now be exhausted. Thanks for any advice that can be offered.

4. **发言者 1**（回复第 2 条）：They no longer have them neither does Cymbiosis

5. **发言者 4**（回复第 1 条）：If you use the search, a couple of SBL threads available will give you all the info you need, and pictures. basically you can buy the sticky back foam from many suppliers and just cut to size and shape

6. **发言者 5**（回复第 1 条）：Do you have all the dimensions for the gasket? If not, I’ll measure my spare set.

7. **发言者 6**（回复第 6 条）：\[图片省略\]IMG\_06701206×747 93.4 KB

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NOT twisting stitches  
     
   Hi\! Any tips on how NOT to twist stitches when knitting in round and/or transferring stitches to another needle. Thank you.

2. **发言者 2**（回复第 1 条）：I’m not sure what you’re asking about.  If slipping stitches from one needle to the other, slip them purlwise to avoid twisting.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\] 那些只會生不會養的家長是不是只想騙補助  
     
   如題  
   生了小孩之後不顧小孩健全成長只會叫別人包容忍耐的是不是都是一群我不會顧只會生只想騙補助的家長啊  
   這樣跟吃合法飯有什麼差別？  
   就算現在生育率低鼓勵生育也不應該一堆敗類下一代吧？  
   有沒有應該將只會生不會顧的家庭生育補助回收的八卦  
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：年輕89生育率超高，孩子十幾歲就踢

3. **发言者 2**（回复第 1 条）：出去要他賺錢拿回家

4. **发言者 3**（回复第 1 条）：樓上你錯了 我有很多有錢人的家教學

5. **发言者 3**（回复第 1 条）：生 當然有很多很乖很氣質的 但是有

6. **发言者 3**（回复第 1 条）：錢人的小孩放縱起來真的會讓你覺得

7. **发言者 3**（回复第 1 条）：他長大就是會仗勢霸凌別人的人…

8. **发言者 4**（回复第 1 条）：要怎麼定義只會生不會養？

9. **发言者 5**（回复第 1 条）：我妹就是個廢物家長  生一個性騷擾

10. **发言者 5**（回复第 1 条）：同學的  ㄧ個個性頑劣的  真該塞回

11. **发言者 5**（回复第 1 条）：肚子結紮別禍害人

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BugStage - Git web server and discussions board for single-maintainers

2. **发言者 1**（回复第 1 条）：This looks interesting to me, but it's very new \(a month or so old, I think\). Also, make sure to read "Please adjust \(and lower\) your expectations."

3. **发言者 2**（回复第 1 条）：There's an interesting post here about the author's first month hosting their projects on BugStage \[链接隐去\] I've been using PocketBase \(one of the author's other projects\) for a small personal project in the last couple of months and it's been pretty nice so far.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Input profile to working profile  
     
   Maybe I am doing something wrong but When I edit a raw file in darktable and use the input profile module I select a camera profile \(that I created myself\)  and then choose a working profile.  
     
   When I have an image with relatively low saturated colors I expect that whatever working profile I select the look of thei mage should not change because it is simply converted into the working profile. But when I select a different working profile the look of the image changes drastically.  
     
   What is going wrong here? Doese darktable not use my system monitor profile to correctly display the image?  
     
   Any thoughts?

2. **发言者 2**（回复第 1 条）：Some modules, like AgX and maybe sigmoid, can apply curves in the working profile. Linear, unbounded operations like exposure don’t care about the profile.

3. **发言者 1**（回复第 1 条）：Perfect. Thanks 发言者 2\! When I switch all other modules off then the result is consistent.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：打完了smee新作一夜之后，发现一个绝望的问题\( ・\_ゝ・\)  
     
   现实中不会有这么可爱的妹子想睡你ﾟ\(つд\`ﾟ\)

2. **发言者 2**：上海微电子吗\( ﾟ∀。\)那很有前景了

3. **发言者 3**：科学、数学与工程教育吗，那很好学了

4. **发言者 4**：semen吗，人之常情罢了

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dependency Cycle Error \[Geo-Nodes \+ Rigid-Body\]  
     
   I am experimenting with a volleyball-sort of motion graphic.  
     
   Basically, I want the ball to fall and the grid-pistons to push it back up.  
     
   Just a funny idea I want to see.  
     
   \[图片省略\]  
     
   The grid faces extrude when the ball gets close.  
     
   When I give the Extruding-Plane a rigid body the modifier gives a Dependency-Cycle error  
     
   Here is the node tree  
     
   \[图片省略\]Screenshot 2026-11-28 1551511610×632 74.9 KB  
     
   I think I understand what the dependency cycle error is: The Plane depends on the ball to extrude, and when it extrudes it creates new position/distance which the Plane depends on.  
     
   I suppose I could just use a noise texture to move up the pistons but I am really intrigued by this idea and I hope there is a work-around.

2. **发言者 2**（回复第 1 条）：hmm, I would look into hidden fake bounce objects to direct where you want the ball to go to remove the collision from the dependency cycle

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：UltraMath – Pure-JS/WebGL2 graphing calculator with 8D Clifford algebra

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Overpass.ch - nutzbar via turbo?  
     
   Hi,  
     
   kann man das neue overpass.ch via overpass-turbo nutzen?

2. **发言者 2**（回复第 1 条）：wenn du einen API Key von overpass.ch holst, dann solltest du es selber in den einstellungen auswählen können  
     
   Server und dann: //api.overpass.ch/v1/YOUR\_API\_KEY/  
     
   ich habe es aber nicht getestet

3. **发言者 1**（回复第 2 条）：Ja, ich hatte es zwischenzeitlich schon herausgefunden und ausprobiert.  
     
   Funktioniert prima und sauschnell. :wink:

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Systemd - Service Hardening vs Containers  
     
   Discuss  
   With all the AI-based hacking that is occurring recently, I started to spend time improving the security posture of my Yunohost instance at home. The first thing I did was remove access to all apps on my instance from the public internet, and replace it with a Tailscale network, by removing port-forwards from my firewall into my Yunohost.  
     
   The second thing I did was have my LLM run a security audit of the Yunohost apps I have installed. It gave me a list of a few more security-related flags I could add my Systemd services definitions to reduce permissions. Rather that restricting permissions, I cold remove all permissions and grant only what is necessary – that is what a container’s perspective. I believe Systemd has some container-management now.  
     
   Is anyone else here interested in having their Yunohost apps installed into a Systemd-managed container, rather than a hardened Systemd service? I’m not a security expert, so I don’t know all attack vectors, but it seems like a better security choice to me.

2. **发言者 1**（回复第 1 条）：Actually, I think there’s a lot more to the security story than just service hardening. I’ll work on an essay that considers the whole picture and share it here.

3. **发言者 2**（回复第 1 条）：Please, if you find an important security issue: send a mail to the Security team \| Yunohost instead of publish here

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Core album artwork missing  
     
   I know there have been other \(now closed\) threads on this.  
     
   I am simply ripping cds to the Uniticore, but am now finding I nearly always have to enter the album artwork manually. \(Despite the rip of the music itself and details thereof all being fine\).

2. **发言者 2**（回复第 1 条）：When you manually instigate a search for the artwork, and other metadata, from the Core, does it find it?  
     
   If so, possibly/probably a temporary glitch with the metadata providers….  
     
   If it doesn’t improve, raise a ticket with Naim Support - \[联系方式隐去\]  
     
   ATB, J

3. **发言者 1**（回复第 2 条）：I go to:  
     
   Edit Metadata  
     
   Change cover  
     
   At which point various search methods appear. “Bing” often seems to offer the best version of the album cover, but to answer your question, yes I normally am able to quickly find the album artwork with this method. \(I then normally save it to my “photos” and choose to use it from there and then save. Seems to be the most “solid” method\).

4. **发言者 2**（回复第 3 条）：In which case I’d open a ticket with Naim Support, both for yourself and everyone else who uses a Core.  
     
   Coincidentally, I ripped a new CD today and, similar to your experience, it identified all the tracks correctly but failed to find the album artwork……  
     
   Note, there was a similar bug not so long ago, fixed by the most recent update to the Core’s firmware.  
     
   ATB, J

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fair isle  
     
   So my first stitch after a color change is too loose and wonky because if I tighten it to where it’s supposed to be, that obviously tightens my float. Anyone have any tricks for this?  
     
   Thank you

2. **发言者 2**（回复第 1 条）：What pattern are you doing?  Would trapping the float help?

3. **发言者 3**（回复第 1 条）：One trick that may help is to tighten the second stitch after that first stitch following the color change. It may also help to twist the two yarns around each other to set the stitch size.

4. **发言者 1**（回复第 1 条）：I want it for general knowledge. It would apply no matter what pattern. So you’re suggesting trapping it on the stitch just prior to the color change? Hmm that may work. I’m screwing around on a flat swatch so lemme see. Hot damn\! You’re my favorite\!\!\! Perfect solution :hugs::hugs::hugs::hugs: Thank you. How did that not occur to me in my madness? Lol

5. **发言者 1**（回复第 3 条）：You know, I’ve done that. If you watch closely, however, it does pull that float a bit, especially with lighter weight yarns. Im swatching with worsted and I’ve noticed that particular issue isn’t quite as prevelant. But I think I’m going to trap the new color one stitch before the color change. It worked very well on my swatch. :smiling\_face: Thank you for your response\!\!

6. **发言者 1**（引用未收录发言）：Also this would really work out for me bc I knit true to needle size. Some folks call that tight but I call it accurate\! There is no slack under my stitches and they still move freely.

7. **发言者 4**（引用未收录发言）：Ooh, that looks like a lovely technique\!  Bookmarking that video for sure\!

8. **发言者 4**（回复第 1 条）：Trapping floats, Continental\!  
     
       
       \[图片省略\]

9. **发言者 1**（引用未收录发言）：Thank you so much. I’m sorry it took so long to reply. I’ve had the flu and I’m still not back to normal. But I wanted to reach out and thank you.  
     
   I will definitely check out your link.  
     
   Very best,  
     
   Leslie

10. **发言者 5**（回复第 9 条）：Sorry to hear you’re not well.  
     
   There’s no time limit on your question, come back to it whenever you’re ready.  
     
   Feel better soon.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[A VENDRE / PRICECHECK\] 7900xtx  
     
   Je cherche surtout un prix parce que je n'ai aucune idée du marché avec les fluctuations dues à l'IA. Les sous de cette vente me serviront à acheter un objectif pour faire de la photographie animalière.  
     
   Voilà ce que je vends \(facture initiale\), config achetée chez Dubaro en Décembre 2023.  
     
   \[图片省略\]image855×740 128 KB  
     
   Raison de la vente :  
     
   J'ai changé de GPU en décembre 2025 parce que je voulais le RTX. La 7900xtx est sur une étagère dans sa boite depuis, en me disant que ça pourrait dépanner au cas où.  
     
   \[图片省略\]image1201×350 24.9 KB  
     
   j'ai essayé de trouver le prix de l'occas pour une 7900xtx mais je comprends pas la disparité des prix que je trouve, sur vinted y'en a pas une seule sous 1100€ et sur le bon coin y'en a une listée à 700 balles.  
     
   Donc même si vous achetez pas, me donner un prix auquel je n'arnaque pas l'acheteur sans me faire arnaquer moi même m'avancerait déjà pas mal.  
     
   Merci\!

2. **发言者 1**（引用未收录发言）：Mon kit appareil photo \+ objectif va me couter autour de 2000balles, c'est pour ça que je veux "alléger" la facture en la revendant. Merci pour le post détaillé.

3. **发言者 2**（回复第 2 条）：Je comprends.  
     
   À toi de gérer le risque d’une défaillance de ta 5080 sur les 5 prochaines années.  
     
   Avant on se posait pas la question. Mais maintenant outre les prix délirants, c’est même la disponibilité de ces cartes high end qui est remise en cause.  
     
   nVidia et AMD quittent le marché des particuliers …  
     
   Bon courage dans ta réflexion \!

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近感觉 codex 干活真不给力，准备从 codex 转到 antigravity 了，不知道用 orca 的聊天模式调用 antigravity 会不会被 google 封号

2. **发言者 2**：不就是用的 antigravity cli 吗？怎么会封号？

3. **发言者 3**：发言者 2 Google 就是这么贱，按 Google 的说法，只要用工具调 agy cli 就算违反使用条款

4. **发言者 4**：发言者 3  如果在 docker sandbox 中调用 agy cli 算违反 ToS 吗？

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Subset Park: Shorthands  
     
   Uses computational optimization on handwriting patterns near the end.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Future request: Scene-reffered rgb curve  
     
   I find myself struggling to land my grades where I want them to be just using color equalizer and color balance rgb, but adding an instance of rgb curve \(\[某参与者\]% in chromaticity mode\) before AgX gives me the control I need. I’m having the same issues in DaVinci if I restrict myself with just Primaries Pallete &amp; ColorSlice. I just need more control over Colors v Luminance. Having something like Resolve’s HDR Pallete would be ideal, but probably the “easiest” fix would be a scene-reffered rgb curve module. Any thoughts on this?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   but adding an instance of rgb curve \(\[某参与者\]% in chromaticity mode\) before AgX gives me the control I need.  
     
   if the module gives what you need, they why do you think, you need something different?

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   I’m not sure it’s worth it.  
     
   I’d say not, when we have the tone equaliser. That is a tonecurve, with an adjustable input domain, in linear space.

4. **发言者 4**（回复第 3 条）：But not independent per-channel, which RGB curves can do. One can have several instances and merge them per channel, but it’s not as convenient as a per-channel curve. \(I don’t use RGB curve at all, so I’m just playing the devil’s advocate here.\)

5. **发言者 5**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   tone equaliser  
     
   When the guided filter is disabled it also becomes a per pixel operation. For luminosity only, admittedly.

6. **发言者 1**（引用未收录发言）：Basically a part of the highlights is missing.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：腰突，医生建议睡硬床板。家里那个床垫太大了不好换，干脆铺个床垫在地上  
     
   让小肥睡一晚感受一下\( ﾟ∀。\)

2. **发言者 2**：\( ﾟ∀。\)不要着凉

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   没事我开空调了

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Animation - Winter Cold Air Is Blowing Through My Window  
     
   My officially 3rd blender animation, I like the finish of lights and the wind blowing of the curtain was the best for me, also the glowing white sphere is me, Little Moon \(发言者 1\).  
     
       
       \[图片省略\]  
       
     
   \[图片省略\]스크린샷 2026-11-28 14-23-331301×798 165 KB

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How can humans prove to AI that we are conscious?

2. **发言者 2**（回复第 1 条）：I think Yampolskiy applies, basically, this very question to provocatively imply that AI is conscious. At least he does so to illustrate the point that every argument that's use against consciousness in AI can be used against those making the arguments.Burden of proof can be pretty fucking annoying sometimes ;\)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Upcycled Junk Journal  
     
   I made this last year when I joined the Junk Journal Page Swap. I never put up a separate thread. Super easy and made it in time to receive my journal pages from my 2 partners.  
     
   \[图片省略\]10000004891920×2550 395 KB  
     
   \[图片省略\]10000004951920×2550 358 KB  
     
   \[图片省略\]10000005721920×2550 402 KB  
     
   \[图片省略\]10000005751920×2550 276 KB  
     
   I used this tutorial:  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：Super cute journal\! What a fun upcycle.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A new game im making  
     
   Hi\! This is umbilla, a fast paced 2d action roguelike platformer with movement from ultrakill and art inspired by dr nowhere.  
     
       
   You might know me from my weird dog game from before but i hav cancelled that project cuz it was sorta undoable. Then i got an idea for this and made this prototype in inder 2 days \(the vid is outdated, since then i added coyote time, jump buffer, the ability do walljump farther if u dash into a wall etc…\). I hope you like it :grinning\_face\_with\_smiling\_eyes:

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Need low level trigger for 12V relay module without optocoupler circuit diagram  
     
   I am looking for low level trigger for 12v relay. I don't want to use any optocoupler.  
     
   \[图片省略\]image1500×1357 128 KB

2. **发言者 1**（引用未收录发言）：Yes but I dont want to change sketch, so I need low level 12v relay circuit diagram.

3. **发言者 2**（回复第 2 条）：\[图片省略\]image930×643 5.45 KB

4. **发言者 1**（回复第 3 条）：Thanks for the diagram. Could you please explain this diagram and wiring connection with Arduino digital input? I am going to use 12v relay.

5. **发言者 2**（回复第 4 条）：Connect all GNDs together, relay, Arduino and circuit.  
     
   Connect In to Arduino pin.  
     
   Connect Out to Sig on relay module.

6. **发言者 3**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   I am going to use 12v relay.  
     
   How much current does the relay require.  I have 12 volt relays that need and amp and some that require a few milliamps.

7. **发言者 4**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   connection with Arduino digital input?  
     
   Output.  
     
   You need one transistor to make it compatible with arduino logic level. To get low level trigger you can use another transistor or simply invert it on load side: instead of NO use NC terminal.

8. **发言者 5**（回复第 1 条）：Do you know the relay module's input voltage and current requirements?  
     
   Can you post a link to the module's datasheet, the manufacturer's web page or the seller's web page?

9. **发言者 6**（回复第 1 条）：Hi,  
     
   The answer is in Post 2  
     
   The relay module has a transistor or FET onboard.  
     
   Good luck.............

10. **发言者 7**（回复第 2 条）：\[图片省略\] 发言者 1:  
     
   I dont want to change sketch  
     
   Because you cannot change the sketch, because you do not have the sketch?

11. **发言者 8**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I don't want to use any optocoupler.  
     
   An opto coupler gives you the option of high/low level trigger.  
     
   What are you switching with the relay. DC, AC, mains?  
     
   You should have bought the version of that 30Amp relay with opto coupler.  
     
   Opto couplers also add an extra layer of safety and Arduino lock-up protection.  
     
   \[图片省略\]images463×431 30.6 KB

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Muso QB2 Discontinued  
     
   One question: why??

2. **发言者 2**（回复第 1 条）：One answer…Unreasonable demands by the manufacturer…

3. **发言者 3**（回复第 1 条）：I think I read somewhere about massive minimum order quantities? Shame, nice product  
     
   Martin.

4. **发言者 4**（回复第 1 条）：Yes, I was told that the factory making it wanted too large a minimum order to continue with it.  
     
   I know there’s still plenty of demand though, so maybe a Mu-So Qb 3 at some point??

5. **发言者 5**（回复第 4 条）：Would make sense. As much as I love my Muso-2 it does take up a fair bit of real estate.

6. **发言者 6**（回复第 1 条）：If I’ve been out and sneak in quietly I often hear my wife’s Muso Qb playing old Motown at high volume in the kitchen. I agree the Muso wouldn’t work in the same way\!

7. **发言者 7**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   nice product  
     
   It was, not sure if Naim got these made same China factory as Mu-so2, Utopic and Hekla ?  
     
   If so, I don’t understand the reason really, maybe the price would be too high with a lower number of items in manufacture ?.

8. **发言者 4**（回复第 7 条）：IIRC, it’s a different factory.

9. **发言者 7**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I hope the idea of a QB3 is turned into reality?\!  
     
   I bet there’s a huge market for such, indeed if they can keep a fair price not much more than Qb2, not letting people buy Sono’s etc..

10. **发言者 5**（引用未收录发言）：Just to say, you don’t need to pay £3k for a new Muso. They list at £899 and are commonly available as ex dem, nearly new, Naim refurbished, graded etc.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Non itchy wool possibly merino  
     
   I have very dry, sensitive skin and I have found many wool garments simply too itchy to bear.  I will mention here that I am autistic - we have lots of sensory issues.  I remember also the garments my mum knitted me as a child and how I couldn’t wait to remove them\!  
     
   My late mother was a huge fan of Merino wool, but I stuck with my acrylic or cotton.  I decided to be daring and buy some Merino.  My most sensitive area is my neck and I have held this yarn around my neck and, surprise surprise it doesn’t  itch\!  
     
   This means that at some point I can make a “luxury” cardigan.  I bought it on vinted.  I am now worrying it’s from China as it has no country of origin on.  If that’s the case, it may not be merino\!  Does anyone know which retailers sell this as I’m curious.  I would also like you to show me your favourite Merino, which is hopefully on sale in UK.  
     
   \[图片省略\]422391080×2340 346 KB

2. **发言者 2**（引用未收录发言）：Cashmere might be an issue because many people are sensitive to goat fibers. It feels ultra soft to the hand but might still be itchy. Cashmere doesn’t seem to be an issue for me; I can knit with mohair but can’t wear it.

3. **发言者 1**（引用未收录发言）：I’ve used bamboo.  It was a recognised brand, cannot remember which, but the cardigan was very heavy and didn’t get worn for that reason.  This is about 15 years since.

4. **发言者 3**（回复第 1 条）：Check out qivuit yarn.  It is beautiful\!\!\!  It is from the underbelly of muskox.  Extremely soft, extremely warm and extremely expensive.  It lacks the scales found on most wools - these scales are what irritate.  Available in Greenland, and here in northern Canada.

5. **发言者 1**（回复第 4 条）：This is what I found.  
     
   the UK, 100% Qiviut \(musk ox underwool\) yarn typically costs around £104.50 per 22g skein  
     
   That’s just ridiculous.

6. **发言者 4**（回复第 5 条）：That’s quite pricey\!

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#393 : du GTA6 \(bah oui\), du Nvidia \(surprise \!\), Blade Runner 2099, et LadyBird \(c’est non\)  
     
   Article publié sur :			Torréfaction \#393 : du GTA6 \(bah oui\), du Nvidia \(surprise \!\), Blade Runner 2099, et LadyBird \(c’est non\) - 某社区.fr  
     
   Cette semaine : Selaco: The Machines of War, GTA 6 Mini Tip, Ladybird, c’est de la merde™, iZotope Photon, Grand Theft Auto VI: The Album, You Can See Everything, Blade Runner 2099, Nvidia, the Jensen Saga, Nvidia, toujours moins de GPU, et Nvidia, driver 621.40, toujours des problèmes...

2. **发言者 2**（回复第 1 条）：Comment le mec il se fout de moi :rofl: :optical\_disk:

3. **发言者 3**（回复第 1 条）：Merci d'avoir rajouté le bouton pour télécharger directement l'épisode en mp3 :\+1:

4. **发言者 4**（回复第 1 条）：Merci pour le recap de toute l’affaire Huang \! J’avais pas la moitié des infos et je ne mesurais pas à quel point c’est ubuesque et, finalement, bien dans la lignée de tout ce qui se passe aux US \!

5. **发言者 5**（回复第 1 条）：Merci pour la mise au point concernant ladybird \! Ça fait toujours du bien de rappeler que même si le produit était bon, la tech c'est pas neutre et que c'est pas normal de faire la promo d'un produit fait par un / des supremacistes blancs.

6. **发言者 6**（回复第 1 条）：Vu aujourd'hui sur FB, dans le thème...  
     
   \[图片省略\]Screenshot\_20261127-1935081080×1163 251 KB

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：发起一个挑战，游戏 0 基础用时一年 1 时间开发打磨一款类似三国志 11 的沙盘三国游戏。可以在 某社区 上面追踪我，目前的技术选用 Godot  
     
   \[链接隐去\]

2. **发言者 2**：加油💪

3. **发言者 3**：在 ai 盛行的时代，我以为你的标题会是 一周 \[链接隐去\]

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本暢銷作家豪宅  
     
   \[链接隐去\]  
     
      真的是大雄強迫讀書道具耶  
     
      現實生活中  
      真的有機器會提醒:  
      "時間到了該休息了"??  
     
      休息15分鐘之後  
      又再提醒:  
      "請回到工作崗位"  
      很自律的又回到書桌繼續寫作  
     
      作家松岡圭祐的寫實生活  
      頻道強調絕對是真實的並非AI  
     
      而且是請作家本人帶著攝影機所拍下的一切  
      歐洲貴族式裝潢

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Go proposal tracker

2. **发言者 2**（引用未收录发言）：&gt; Austin Clements opened a discussion about it in 2024  
     
   For a second I was shocked how fast time passes but Austin’s post is from 2026. 2024 is just when they took over the process.

3. **发言者 3**（回复第 2 条）：Thanks for the correction.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wondering how should Premade Palette handle reserved names?  
     
   I just fixed the GUI filter last night, but now I have to wonder. Currently, this is how it handles it.  
     
   \[图片省略\]image1615×680 231 KB  
     
   It shows a error because COM9 is a Windows reserved name.  
     
   Should it be the case that instead, export button is grayed out, and Message is “Invalid File Name”? But, that’s ambiguous.  
     
   Actually, I would love a new feature that retrieves error output on l\[\] \{ onfail \} block, so I can make specific message.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Croco the little bug hunter  
     
   \[图片省略\]Untitledddds2160×2900 841 KB  
     
   \[图片省略\]Untitleda2160×2900 599 KB  
     
   \[图片省略\]Untitled1080×1450 1.01 MB

2. **发言者 2**（回复第 1 条）：wow , beautiful work \!

3. **发言者 3**（回复第 1 条）：He’s so cute\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Users asking to remove their commits under GDPR  
     
   Seeing a spike of people asking to remove their commits from open-source GitHub repositories that I am the owner of because those commits carry their personal email or other identifiers.How are you handling these?

2. **发言者 1**（回复第 1 条）：Looks like there are a lot of these on GitHub:\[链接隐去\]

3. **发言者 2**（回复第 1 条）：I'd reject it. I'm an American though. They publicly posted their commits/pull-requests, on a public platform, with a publicly available email. The email they used was completely in their control. Github makes it extremely easy to use an obfuscated email. I'm not going to rewrite the git repo history to remove an email address, not to mention rewrites are highly suspicious nowadays.

4. **发言者 3**（回复第 2 条）：Currently on the first page all of the requests are from the same person. He only promoted a service and an MCP server in the last 1 or 2 months.Yet he still has a photo of himself with his name, an X, a LinkedIn account, blogs, etc. He will have a hard time if he want to wipe himself from the internet.

5. **发言者 4**（回复第 1 条）：That’s a tricky question.Git is very good at remembering things. It’s most certainly not designed to be GDPR-friendly \(which was of course never a goal for Git\).You could filter it out but it would require a force-push and it would have consequences for other contributors.I would probably consider running this by a lawyer \(perhaps in EU\).

6. **发言者 5**（回复第 1 条）：Sounds like officious busybodies who take pleasure in making other people's lives difficult for the sake of 'the rules'™.Information on a public open source GitHub repository is - well - public by definition.Hence, I'd reject those outright.

7. **发言者 6**（回复第 1 条）：If it is a single user and doesn't have any other huge complications, I'd probay just do it \(remove the name and email and replace it with a placeholder\) and force push.I have no experience with more popular repositories though.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Kanboard upgrade, checksums don't match  
     
   What app is this about, and its version: 1.2.57~ynh3  
     
   What YunoHost version are you running: 12.1.43 armhf  
     
   What type of hardware are you using: Internet Cube with VPN  
     
   Describe your issue  
   Same issue as here mentionned here,  
     
   \[链接隐去\]  
     
   Checksum are not matching the actual packages  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Hello,  
     
   It was fixed yesterday, try again\!  
     
   Though it’s been a few release in the 2 last months there is this issue with this app, due to some unusual pattern in upstream release process \(seems like tags are re-pushed after original release\). Might happen again at the next release FYI…

3. **发言者 1**（回复第 1 条）：Thank you very much and for the explaination too, I understand better now :smiley:

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can't change texture from C\#, get some C\+\+ virtual method missing override error or something  
     
   \(topic deleted by author\)

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Replaced old Nuci7 wow  
     
   I did not expect this..my trusty 2 core i7 Nuc7 finally did not work with the latest Roon updates. Anyway changed to a Nuc12 i5 with 32gB ram and Samsung 970 ssd… wow, what a sonic uplift was not expecting that… bass response is on another level and everything else…terrific. That £400 outlay I was cursing about turned out be one of the best upgrades…:grinning\_face\_with\_smiling\_eyes: Just wanted to add my old Nuc was converted to passively cooled…the Nuc12 is so quiet…its not necessary…

2. **发言者 2**（回复第 1 条）：:popcorn:

3. **发言者 3**（回复第 1 条）：Interesting, is your Roon Server on the network or directly connected to your DAC?  
     
   I have my NUC7i7 \(quad core\) fitted with 16GB and Samsung 950 NVMe SSD in its short case, as everything is networked from the ‘server room’ over internal network cabling.

4. **发言者 1**（回复第 3 条）：Over the network…I have switch near the nd555 and I run a short cable from there…music on a wd drive in loft with liner psu and use Qobuz… The Nuc12 was a direct substitute for Nuc7…years ago I tried an AMD processor running windows…loaded Roon on and wow that was better than Nuc7 too… I was surprised at the uplift…it ain’t subtle.

5. **发言者 3**（回复第 4 条）：Interesting, this digital streaming configurations, more like analogue, but so different\!

6. **发言者 3**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   Nuc12 i5  
     
   So is a processing improvement of the NUC12i5 over the NUC7i7BN or a reduction in noise from the later NUC units?

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Webadmin is locked for multiple days during app update  
     
   What app is this about, and its version: Webmin  
     
   What YunoHost version are you running: Webmin is locked so the version is inaccessible  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Webmin is locked for multiple days  
     
   Share relevant logs or error messages  
   I don’t have logs since webmin is locked and theres no cancel button. I’m wary of pulling the power during an update.  
     
   \[图片省略\]Screenshot\_20261126\_071956\_Vivaldi1080×1394 137 KB  
     
   This is what things look like. I initiated the update about 18 hours ago

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I don’t have logs since webmin is locked and theres no cancel button. I’m wary of pulling the power during an update.  
     
   Same thing when opening webmin in another tab ?

3. **发言者 3**（回复第 1 条）：You mean webadmin because webmin is an app.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   pulling the power during an update.  
     
   Never do that.  
     
   As 发言者 2 said, open another window and go to your webadmin and report back if it’s responding

5. **发言者 1**（回复第 2 条）：yes, three tabs all show the. same. same on two different browsers, two different devices  
     
   \(with cc to 发言者 3

6. **发言者 2**（回复第 5 条）：Can you access the command line interface \(via ssh or direct access to the server\)?  
     
   What do return  
     
   yunohost service status yunohost-api  
   yunohost service status yunohost-portal-api  
   \# then run   
   yunohost log list \| grep calibreweb-automated  
   \# if it returns, copy the latest name : e.g. :   
   yunohost log share 2026xxxxxx-app\_upgrade-calibreweb  
   \# share the generated link

7. **发言者 1**（回复第 6 条）：I cannot access via SSH, the whole system is locked up. i.e. it doesn’t even ask for my login it just times out.  
     
   its still in the updating directories stages of the update

8. **发言者 4**（回复第 7 条）：\[图片省略\] 发言者 1:  
     
   its still in the updating directories stages of the update  
     
   This is the stage where we configure the multimedia directory calibreweb-automated\_ynh/scripts/upgrade at d8695679a386c14c9d5d8811603fa28e70120d6b · YunoHost-Apps/calibreweb-automated\_ynh · GitHub  
     
   I don’t understand why this could hang, but that may help to understand the issue for someone?

9. **发言者 1**（回复第 6 条）：here are the logs after hard reboot \[链接隐去\]

10. **发言者 2**（回复第 9 条）：Does this command return something ?  
     
   dmesg -T \| grep -iE 'oom\|killed\|fail\|i/o\|out of memory'

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Въпрос: Не е ли добра идея бул. Княз Борис I-ви във Варна да бъде highway-trunk?  
     
   Не е ли добра идея бул. Княз Борис I-ви във Варна да бъде highway-trunk?  
     
   Самия път има дизайна и вида на път с по-висок клас лично според мен. За това се обръщам и към останалите Български картографи в OpenStreetMap.

2. **发言者 2**（回复第 1 条）：Здравей\! Въпреки че това не е точно моята област, бих препоръчал да видиш Bg:WikiProject Bulgaria/Пътна мрежа - OpenStreetMap Wiki  
     
   Ако вече не си видял. Има и из форума тук свързани теми.

3. **发言者 1**（回复第 1 条）：Извинете ме, писал съм secondary, имах в предвид trunk.

4. **发言者 2**（回复第 3 条）：Имаше някъде тук във форума, а и май под различни промени дискусии\(дори спорове\) на тази тема. Май ставаше въпрос за автомагистрала. Почакайте още малко, някои по-компетентен би трябвало да се включи.  
     
   Edit: Между другото, видяхте ли беседата от същата страница? Там иде реч за =trunk  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Talk:Bg:WikiProject Bulgaria - OpenStreetMap Wiki

5. **发言者 3**（回复第 1 条）：Точно от тази гледна точка, йерархичното ниво на даден път не се определя само от неговите физически характеристики, а и от съпътстващата го мрежа и от натоварването му и от важността му. Ясни правила няма, няма как и да има. За републиканските пътища има някакви насоки, но те са по-скоро с препоръчителен характер.

<!-- samples:end -->

