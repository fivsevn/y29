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

<!-- intake-request:intake-636403d9fe6e4ad7bec7d38f1cf7845d -->
<!-- samples:start -->

采集时间：2027-01-02 01:05:14（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LV Beethoven - 200th Anniversary  
     
   This year is the 200th anniversary of his passing.  Radio 3 are going full on starting today.  
     
   If you like Luddie like I do enjoy.

2. **发言者 2**（回复第 1 条）：Beethoven was the greatest of all composers. THE true genius. I am a massive fan.  
     
   It will be interesting to see what releases DG, Sony, Decca et al have in store this year, to celebrate \(or rather commemorate \!\) the anniversary.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problem upgrading Castopod. Possibly due to exFAT archive drive  
     
   What app is this about, and its version: Castopod 1.15.5~ynh2  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Hello, an attempt to upgrade Castopod failed  
     
   Error: “500”  
     
   Action: “PUT” /yunohost/api/apps/castopod/upgrade  
     
   I think this is something to do with me using an external ExFAT drive for the show archive and that Unix systems don’t behave the same way. However, I’m quite out of my depth on such things\!  
     
   Any help on how to proceed much appreciated.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   The second command returned nothing.  
     
   Can you try in addition  
     
   chown castopod:castopod /home/\[链接隐去\]  
     
   report the output if any, and eventually repeat step 1’s command of my previous message and report the output ?

### 讨论 3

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

4. **发言者 3**（回复第 1 条）：Bei den Filmen hat Das Leben des Brian vor Mulan gewonnen :muscle:  
     
   Mulan ist halt bei mir Nostalgie pur, sonst wärs zwar auch noch weit, aber nicht so weit gekommen.  
     
   Bei den Spielen gewann gerade The Legend of Zelda: Twilight Princess gegen Hollow Knight.  
     
   \(wobei mir eventuell Silksong mehr gefällt als Teil 1, flog aber vorher gegen TP raus\).

5. **发言者 4**（回复第 1 条）：Ich habe bei Rocky vs Lebowski aufgehört, es tut zu weh. :beansad:

6. **发言者 5**（回复第 1 条）：Ich hatte die üblichen Verdächtigen als Sieger gegen der Pate 2.  
     
   In manchen Jahren war das ziemlich schwierig, in anderen war da für mich kaum ein Film dabei den ich auch nur gut fand.

7. **发言者 6**（回复第 1 条）：Am Ende ist es bei mir The Dark Knight gewesen  
     
   \[图片省略\]grafik1920×847 75.6 KB

8. **发言者 6**（回复第 1 条）：Die Entscheidung tut echt weh, sind beides sehr gute Serien:  
     
   \[图片省略\]grafik1920×1142 118 KB  
     
   Die letzten 3 waren, Avatar, the Pitt und FMA Brotherhood und FMA hat gewonnen  
     
   \[图片省略\]grafik1920×893 85.8 KB

9. **发言者 2**（回复第 8 条）：The Pitt ist so gut\! :beangasm:  
     
   Nächste Woche neue Staffel\!

10. **发言者 6**（回复第 9 条）：Ich weiß, bin so heiß darauf :star\_struck:

11. **发言者 1**（回复第 1 条）：Hier auch nochmal meine jeweiligen Sieger in der Übersicht:  
     
   \[图片省略\]SaveOneResults1920×357 94.5 KB

### 讨论 4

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

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：plasma one 卡美国银行的被拒，plasma 都没有相关订单，也就是说 stripe 给拒了？现在什么 U 卡能过 claude 的网页支付啊？求推荐。

2. **发言者 2**：U 卡和美卡不是一个概念。现在 U 卡看卡头吧，卡头好的能过

3. **发言者 1**：发言者 2 挨个试的话，估计一会儿给风控了。。

4. **发言者 2**：发言者 1 那没办法…，现在 U 卡很少能过 Claude 的好像

5. **发言者 3**：看下 Gate 的 U 卡呢：\[链接隐去\]  
     
   官方自称能过 Claude，不过按照我的经验，和支付 IP、账单地址等也有一定关系。  
     
   我没用 Claude，未亲自测试，不过目前门槛不高，可以先申请保留。

6. **发言者 4**：网页里有一个 银行的 请求， 是打向 其他域名的，开全局换个 指纹浏览器然后换个卡再试试把。

7. **发言者 5**：infini lite

8. **发言者 1**：发言者 5 这个好像不行了，是最近支付的吗？

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Made a free Windows app for Anki cards from anime and games, looking for feedback  
     
   Edit: I rewrote this post. The first version sounded like an ad, sorry about that.  
     
   Hi\! I’ve been learning Japanese for 2 years. I’m bad at memorizing words, they just don’t stick. So I made an app called ACard. It’s free.  
     
   When you see a new word in an anime or a game, you press a key and draw a box around it. You see the meaning, and you get an Anki card with that scene and the original voice.  
     
   It’s Windows only, and you need Anki for the cards. It reads the text on the screen, so if there are no subtitles, it can’t help.  
     
   I’d like feedback on any part of it: the lookup, the cards, the sound. What works for you, and what doesn’t?  
     
   Here’s a 3-minute video. You can download it here.

### 讨论 7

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

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Contributing to Firefox in 2026

2. **发言者 2**（回复第 1 条）：A blog about Firefox that doesn't support Firefox. How ironic

3. **发言者 3**（回复第 2 条）：A blog about recent developments in Firefox requires a pre-release version of Firefox, yes.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Un quizz pour tester vos connaissances sur la montagne  
     
   Yo,  
     
   Depuis quelques semaines, c'est un peu l'ennui mortel au taff \(baisse d'activité, PSE, toussa, toussa\), alors je m'occupe comme je peux.  
     
   Avec des copains, on s'est donc dit qu'il était temps de déterminer qui avait les meilleures connaissances sur les montagnes.  
     
   On a packagé une petite app \(web et iOS\) a la mode sutom/wordle qui propose plusieurs mini-quiz pour tester ses connaissances sur les sommets français et suisses :  
     
   Retrouver le nom des sommets à partir d'une vue « skyline ».  
     
   Placer les sommets sur une carte.  
     
   Trouver le cap d'un sommet par rapport à un autre.  
     
   ...  
     
   Ca semble assez stable mais je cherche toujours des retours.  
     
   iOS : App Mini Summit - App Store  
     
   Web : mini-summit  
     
   Inscription facultative, c'est juste pour flex avec l'xp gagné.  
     
   exemple  Skyline :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.081288×1580 151 KB  
     
   exemple CAP :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.351306×1562 126 KB

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chessboard  
     
   \[图片省略\]Chess board960×540 449 KB

2. **发言者 2**（回复第 1 条）：I like it. Unlike most people who model a chess set \(myself included\) there are no airs and graces to yours. It’s the sort of set you could buy on any high street at one time. Everyone spends so much time making elaborate pieces and materials, we sometimes forget what chess is. Yours captures that beautifully.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: TokenCap – budget caps and cache for AI API costs

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Errore HTTP 400 con l’API Nominatim su ESP32 \(C\+\+\)  
     
   Buongiorno, sono Pierpaolo Gubertini e mi sono appena iscritto. Sto  
     
   lavorando su ESP32 e in particolare sul CYD \(2.8 e 4.0\). Ho prodotto  
     
   un apparecchietto che si collega a open meteo e mi dà in tempo reale  
     
   le previsioni per una settimana \(progetto pubblicato sul numero di  
     
   giugno/luglio di Elettronica in. Per fare questo mi servono le  
     
   coordinate del luogo scelto che adesso vengono inserite a mano.  
     
   Ho provato ad usare l’API Nominatim ma mi da errore http 400. C’è  
     
   qualcuno che mi può aiutare?  
     
   Grazie.  
     
   Pierpaolo Gubertini

2. **发言者 2**（回复第 1 条）：Please provide URL which you are accessing and which is causing this error

3. **发言者 1**（回复第 1 条）：String url = “\[链接隐去\] \+ query \+ “&amp;format=json&amp;limit=1”;

4. **发言者 2**（回复第 3 条）：The full final URL is needed.  
     
   But it’s already clear that you’re trying to access the wrong domain. You need \[链接隐去\]

5. **发言者 1**（回复第 1 条）：Ti ringrazio molto per la risposta. Ho provato alcuni sketch suggeriti dall’ia di Google ma non hanno funzionato. Adesso sono in montagna, appena torno a casa provo il tuo suggerimento. Poi proverò a caricare le mappe in modo da usare il CYD come navigatore economico.  
     
   Grazie e buon 2027\!\!\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有没有什么逻辑设定严谨但非常差劲的作品？  
     
   迷思，现在不少虚构作品的逻辑被各种指责挑刺，哪怕有些是我认为并不影响作品本身的小bug。但是与之相对的，如果说逻辑严谨是指，作品有一套可以应对读者各种疑问，内在自洽，但这部作品依旧被观众指责为烂作，这种现象有多少？  
     
   po现在能想到的就只有一个ave mujica，初看是一坨，经过仔细解析以后其实mujica有逻辑（指最初观众的猜想最后中了七七八八），但最后还是被认为是一坨。

2. **发言者 1**：题外话，一提到mujica当年追番时的恨又回来了\(\*´∀\`\)

3. **发言者 2**：……种命万能？

4. **发言者 3**：高数\( ﾟ∀。\)？

5. **发言者 3**：豆包说进击的巨人最终季后半段属于逻辑严谨但口碑很差的作品

6. **发言者 4**：刀使巫女在古流武术上的写实与展示上做的很好，但显然大家觉得这样的动画打起来不够劲

7. **发言者 5**：地球Online

8. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   高数纯粹是太挑受众了\|∀ﾟ本身迭代过两次逻辑，潜力和质量没的说

9. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   没看过，它是怎么个自洽又垃圾法\|∀ﾟ

10. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   没看过进巨，但我也觉得这个风评上符合，至今也能看见巨孝子（中性）解释剧情or为剧情要死要活\(;´Д\`\)不过巨或许也是受长期连载时观众的期望影响大的那种？真说它是一坨粪作好像也有点辱没它了\(;´Д\`\)

11. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   没看过\(;´Д\`\)去翻了下当时的一些评论，感觉是跨媒体企划导致设定和角色太多讲不完的锅，和金属口红很类似啊\|∀ﾟ

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sports Photography Gallery  
     
   An article on sports’ photography in 2026.  
     
   While it doesn’t give the camera used, it does provide other information. The thing that I found of interest was the ISO value in many of the shots, well into the thousands, one wonders how much noise was in the images, and what was used to reduce it.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：King Cole Aran pattern 6190  
     
   Hi, has anyone knitted this jumper?  I am having difficulty with the armholes of the sleeves, mine don’t match up with the armholes of the front and back by a long way. On the front and back it says to knit a further 46 rows after decreasing but not the sleeves. Can anyone help with this please?

2. **发言者 1**（引用未收录发言）：Thankyou, I think I now \(hopefully\) understand.

3. **发言者 2**（回复第 2 条）：Hope that it all works out for you. If not, come back and ask again, and please do let us see a photo when you finish.

4. **发言者 3**（回复第 1 条）：Yes, it looks to me like the sleeves are basically just straight tubes that go right into the armholes of the vest, creating a t-shaped sweater with a slightly dropped shoulder.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Does anyone remember Russ Winstanley and Wigan Casino?  
     
   Just read a sad news story about the recent passing of Russ Winstanley.  
     
   Did anyone participate in the all nighters at the Wigan Casino?  
     
   Do you have any thoughts or specific memories?  
     
   PS: Any other Pie Eaters out there?:face\_with\_peeking\_eye:  
     
   Edit: Here are photos of a DVD for context.  
     
   \[图片省略\]IMG\_08012529×3035 1.73 MB  
     
   \[图片省略\]IMG\_08023828×2369 2.24 MB

2. **发言者 2**（回复第 1 条）：Made the journey twice, all the way from Glasgow on my Lambretta, in the company of four of my fellow mods.  
     
   Hell of a round trip, with, luckily, and unusually, no roadside breakdowns.  
     
   An unforgettable experience. :\+1::\+1:

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：感谢各位 网友一直以来的支持！  
     
   新年到来之际，为回馈社区，特意准备了一波元旦限时福利：  
     
   🎁 元旦专属福利  
   免费体验 Claude Opus 5.6  
   回帖送 $100 Claude Code  额度  
   限时活动，领取后 3 天内用完  
   参与方式  
     
   访问：\[链接隐去\]  
     
   活动时间：2027 年 1 月 1 日起，限时 3 天。  
     
   新的一年，祝各位 网友新年快乐，代码无 Bug，Token 永远够用！🧧  
     
   活动入口：\[链接隐去\]  
     
   在本帖评论区留下你的编号。  
   约 1 小时内到账。

2. **发言者 2**：FRE-e10ef8f4  
   感谢老板

3. **发言者 3**：FRE-0c4de1ea  
     
   感谢大佬~

4. **发言者 4**：FRE-5d09cb1e  
   感谢老板

5. **发言者 5**：FRE-f43b16f3  
   感谢老板

6. **发言者 6**：FRE-bb89e137    
     
   先谢谢大佬

7. **发言者 7**：FRE-daf1a1b0  
   谢谢

8. **发言者 1**：以上都已认证并赠送 200 刀额度

9. **发言者 8**：FRE-99c5a116 感谢老板，新年快乐！

10. **发言者 9**：FRE-49814b9b  
   谢谢老板大气

11. **发言者 10**：FRE-69a89da3  
   谢大佬\!

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Are there options, anywhere on 某社区, for the platform to show us a sentence in English, and where we must translate to Japanese?  
     
   I’d love if there was an option on 某社区, whereby it shows us a sentence or phrase in English, and we are required to type out the Japanese translation \(while understanding there could be slight variations in acceptable translations\)\).  I find that sometimes it can be too easy for us to ‘guess’ the correct Japanese word/answer in our Reviews.  But if we had to translate a phrase or sentence from English to Japanese, IMHO, that would demonstrate, more clearly, that we truly understand and have a command of the language.  
     
   Is there such an option on 某社区, that I’m just not aware of?  Tx\!

2. **发言者 2**（回复第 1 条）：I’d love for this to be a part of the daily reviews\! And then be given sentences that you can reasonably create based on your current vocabulary and grammar.

3. **发言者 3**（回复第 1 条）：yeah grading it would be the hard part. i’d write something fine and get marked wrong for picking the other particle

4. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Is there such an option on 某社区, that I’m just not aware of? Tx\!  
     
   Nope, but u can use AI for this tho. Give a prompt for giving u paragraphs of text and just translate it into Japanese \(based on your level\). That’s what I did for mastering N5 grammar.

5. **发言者 5**（回复第 1 条）：Maybe try Sapling for this. I use it regularly for checking my self-written sentences;  
     
       
         \[图片省略\]  
     
         Sapling  
       
     
       
       \[图片省略\]  
     
   Free Japanese Grammar Checker Online \| Sapling  
     
     Sapling's free, AI-powered spelling and grammar checker for Japanese. 文章校正ツール

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Watercolour Christmas Cards - Holiday Make-Off 2026  
     
   I hand painted these for the LC Christmas Card swap this year.  
     
   They were all originally painted directly on the paper but I was unhappy with a few of the hangers I drew so cut those ones out.  Then used glue dots, for dimension, and put them on new papers.  
     
   \[图片省略\]IMG\_1434523×679 118 KB  
     
   \[图片省略\]IMG\_1435695×991 254 KB  
     
   \[图片省略\]IMG\_1433611×893 91.1 KB  
     
   \[图片省略\]IMG\_1432684×909 185 KB  
     
   I forgot to take photos myself so had to snag these shots from the gallery.

2. **发言者 2**（回复第 1 条）：They are lovely\!  You do such a nice gradient with watercolors.  
     
   I did similar cards but since I can’t seem to paint in the lines, I watercolored blobs and then drew in the ornaments.  
     
   I think ornaments are such a simple way to depict the holiday season.

3. **发言者 1**（回复第 2 条）：I saw your cards and like the way you did them\!

4. **发言者 3**（回复第 1 条）：These turned out really pretty\!

5. **发言者 4**（回复第 1 条）：Isn’t watercolour so fabulous? These have such depth &amp; glow\! I like them very much.

6. **发言者 1**（回复第 5 条）：Watercolour and I have a love/hate relationship :smiley:

7. **发言者 5**（回复第 1 条）：These are so charming\! You’ve really made that watercolor look like spheres. Cutting them out and adding dimension seems like it was meant to be all along.

8. **发言者 1**（回复第 7 条）：It can be our little secret it was because of mistakes :wink:

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DOS95: A new 32-bit operating system that can run DOS, Classic MacOS and Unix apps

2. **发言者 2**（回复第 1 条）：Cool project, using lots of open source assets like wine, but for this project itself there is no source available?

3. **发言者 1**（回复第 2 条）：Yep. There are a lot of unanswered questions about this so far, and "where's the source?" is just one.  
     
   But it does seem to be real and it boots and it runs.

4. **发言者 3**（回复第 1 条）：Ah yes, just what I wanted on my retro operating system: modern horrors.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RGraph now 100% free using the MIT license

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Parking lots and name \(e.g. Parking Lot 13\) ... to name or not to name?  
     
   Please help with a sanity check :slight\_smile: … In the following situation, should name=\* be used on amenity=parking? Or this a case where name is the name only and no name should be tagged?  
     
   I see this often on large corporate and college campuses, so I’ll use it as the example. There are many parking lots. Each has a sign that says “Parking Lot \#\[number\]”, the address, and has a logo of the institution. How would you tag it?  
     
   To be clear, I’m not talking about actual named parking lots like Rogers Memorial Parking Facility.

2. **发言者 2**（回复第 1 条）：I think those often are names. For example, a nearby university’s map has a parking lot layer that renders the lots with their given names. They’re mapped in OSM with name= tags.  
     
   If there’s a sign that says “North Parking Lot”, that’s a name, IMO. If people just call it “the north parking lot”, that’s maybe a bit squishier.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Each has a sign that says “Parking Lot \#\[number\]”, the address, and has a logo of the institution. How would you tag it?  
     
   Parking lots do not have names in the meaning of “name is the name only”. I would tag such lots with  
     
   ref = \[number\]  
     
   object : \* =\* \(addressing scheme for objects without postal address\)

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   你跟他結婚，  
   他能給你的就是錢，其他沒有了，  
   你看他不順眼，只有生氣和吵架，  
   離了之後各自海闊天空。  
     
   你兩個女兒上小學了，看要窮養還是富養，  
   跟著你還要租房，那肯定沒法富養，  
   一堆才藝班和補習班都很貴，還有唸私校每月都要燒錢，  
   有個槓精和女兒老婆都處不好，才藝班費用也差點拿不出來，  
   這是很現實問題，  
   你兩個女兒還是跟著爸爸才能過著滋潤生活，  
   才藝班學好學滿，一定要唸私校，  
   你定期去照顧她們，這樣是否比較好？  
     
   現在進入AI時代你的工作說不定哪天就沒了

2. **发言者 2**（回复第 1 条）：這樣的話，那她也變成了給養育費然後偶爾照看小孩

3. **发言者 2**（回复第 1 条）：養育費還沒有家用給的多QQ

4. **发言者 3**（回复第 1 条）：你抄我的建議幹嘛特地回一篇

5. **发言者 3**（回复第 1 条）：我一開始就建議離婚 兩個女兒丟給丈夫養

6. **发言者 3**（回复第 1 条）：有個槓精槓了半天，結果還是提了對方的建議

7. **发言者 3**（回复第 1 条）：我付不出女兒才藝班費用是因為正在繳第二棟房貸

8. **发言者 3**（回复第 1 条）：第一棟在我結婚前就付清了

9. **发言者 3**（回复第 1 条）：將來兩個小孩一人分一間房子才公平

10. **发言者 4**（回复第 1 条）：突然想到網路上看過一個媽媽，離婚後把女兒留給先生

11. **发言者 4**（回复第 1 条）：，因為婆家供得起私校和台北市房子，後來女兒國中就

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区上一当妈的，孩子紫砂了，她雇人把自己孩子用ai复制出来给自己道歉  
     
   太赛博朋克了\( ﾟ∀。\)  
     
   举当妈的自述，儿子是去年八月走的，和她吵完架当天上吊了。  
     
   然后接这活儿的人也没察觉到这事有啥问题，还美滋滋放出来当广告宣传

2. **发言者 2**（引用未收录发言）：\[引用未收录发言\]  
     
   致

3. **发言者 1**：小孩儿看样子估计是小学到初中这个年龄段的\( ﾟ∀。\)

4. **发言者 3**：搬屎税呢

5. **发言者 4**：税呢？

6. **发言者 1**：已经致了啊，我的错\( ﾟ∀。\)  
     
   另外补税

7. **发言者 2**（引用未收录发言）：\[引用未收录发言\]

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas  
     
   I wish everyone a Merry Christmas and a Happy New year\!

2. **发言者 2**（回复第 1 条）：Merry Christmas to you and to all\!

3. **发言者 3**（回复第 1 条）：Thank you and I hope you had a good Christmas\!

4. **发言者 1**（回复第 1 条）：\`I did. my daughter-in-law gave me two sweaters, a new coat also, some jewelry, also a shirt for everyone that had a grinch scene. All of it was very unexpected.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Come on 2027, NYE is boring me into craziness  
     
   What utter dross I’m having to endure on the TV tonight which Mrs AC is viewing.  
     
   :pouting\_cat:

2. **发言者 2**（回复第 1 条）：Thank god for Jools Holland.

3. **发言者 1**（回复第 2 条）：Is that still on, currently being subjected to Steps and Blue…

4. **发言者 1**（回复第 1 条）：I really shouldn’t have decluttered stuff from other rooms temporarily into my AV room sanctuary… :person\_facepalming:

5. **发言者 1**（回复第 1 条）：Anyway, Happy New Year to all for whom it’s not already passed…and for those ahead of us in the UK too\!  
     
   Good riddance 2026 possibly one of the least favourable years I’ve had in ages.

6. **发言者 3**（回复第 1 条）：The fireworks in London are pretty spectacular- but who is the tin eared cretin who programmes the music? Absolutely ghastly\!

7. **发言者 1**（回复第 6 条）：Yes amazing firework display to be fair, but amazing how such emissions are irrelevant transiently and we’ll all we subjected to crazy net zero rules within hours by the authorities :wink:

8. **发言者 4**（回复第 1 条）：We’re quite good at fireworks aren’t we\!  
     
   “You’re only supposed to blow the bloody doors off”  
     
   Happy New Year to all Naim’ites

9. **发言者 1**（回复第 8 条）：Nice touch that at the end with the audio clip.

10. **发言者 5**（回复第 1 条）：Done and dusted here, our local fireworks where distributed by huge thunderstorms and rain.

11. **发言者 6**（回复第 1 条）：Happy, healthy and peaceful 2027 all.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1 个对话 2 小时掉了 30%了  
   昨天还蹬不动呢

2. **发言者 2**：anti 是吧

3. **发言者 1**：发言者 2 chatgpt

4. **发言者 3**：看看是不是选错了 Astra（我之前不小心选成过 6.2）

5. **发言者 4**：快速模式之前免费的，今天开始会消耗更多的额度，任务不急的话记得关掉

6. **发言者 1**：发言者 4 嗯关掉了  
   发言者 3 是 6.3 astra,没问题的

7. **发言者 5**：plus 快到头了

8. **发言者 6**：Claude 双倍额度也快没了，抓紧用

9. **发言者 7**：正好换 grok

10. **发言者 8**：codex 之前 200 套餐送的 credit 也到期了

11. **发言者 9**：记得关 fast

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：As a beginner, where to find daily immersion?  
     
   Hey everyone\!  
     
   So far I’m doing my daily WaniKani and 某社区, but I really feel like I should be doing reading/listening.  
     
   What would be some good daily ressources to do that as a N5 learner ?  
     
   Thanks

2. **发言者 2**（回复第 1 条）：I use two free resources  
     
   Tadoku - They have free ebooks which are graded readers \( Free Tadoku Books - にほんごたどく \)  
     
   Daily Dokkai - Reading Passages by JLPT Levels \(\[链接隐去\]  
     
   Listening - 某社区 toikawa Japanese \(\[链接隐去\]

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   kitsunekko  
     
   just to drop this in, Jimaku has all of kitsunekko and much more \(and much more recent stuff\) - especially for current anime, you can often find Japanese subs on the day of airing already  
     
   Also you can request missing subtitles on their 某社区 and so far someone always uploaded them within 1-2 days of me asking  
     
   That place has really been a life-changer for me

4. **发言者 4**（回复第 3 条）：\(Just posting here to say I edited your post to take out the direct link. I’m pretty sure subtitles are still copyrighted material so we gotta remove the link, sorry\! :person\_bowing:\)

5. **发言者 3**（回复第 4 条）：sorry I could’ve spend 10 seconds thinking about it before posting :sweat\_smile:

6. **发言者 5**（回复第 3 条）：Thanks :heart::heart:  
     
   This will be life-changing.

7. **发言者 6**（回复第 1 条）：Short graded stuff on repeat worked better for me than jumping into native stuff and drowning in lookups. Ten minutes you can follow beats an hour you can’t.

8. **发言者 3**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring AF.  
     
   Well so is most learner content, you can’t really have woah-tier stories on 800 vocab  
     
   It’s just a phase one has to get through

9. **发言者 7**（回复第 1 条）：TADOKU

10. **发言者 7**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring  
     
   first thing is you are wrong.  
     
   second and third are yes you are wrong x2  
     
   xD

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Advice on what to use for display board  
     
   \[图片省略\]20261228\_1353161920×2560 936 KB  
     
   I’ve had the piece of foam board for this display board sitting around forever, so I finally made it the other day using the plastic-y curling ribbon you use for wrapping presents, so I could get it up on my wall. But the ribbon doesn’t really hold, so it’s hard to get things up there, and if you go to move something or put something new up, everything else falls.  
     
   Anybody have suggestions for what the right material would be to replace the ribbon with? Has anybody made one of these before successfully? I had pulled a few different kinds of elastic that I already had when I was figuring out what to use, but they all seemed too floppy and like they wouldn’t hold that well anyway. I didn’t want to cut up a bunch of something I wasn’t sure about, but maybe I just need to find the right kind of elastic. Open to all kinds of ideas, wondering if just adhering the intersections to the board somehow might be the right answer too.

2. **发言者 2**（回复第 1 条）：I haven’t made one, but the thrift store one I picked up for my daughter has buttons at the x points, so I’d definitely start there.

3. **发言者 3**（回复第 1 条）：I agree that starting with somehow tacking the ribbons down with something where they cross will help a lot.  
     
   I don’t know if I’ve ever seen one of these style display boards that wasn’t upholstered. I think the fabric combined with the batting and the tacking down of the ribbon gives everything enough surface tension to help hold stuff on there.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Contract Is the DRM, or, That One Time I Was an Expert Witness

2. **发言者 1**（回复第 1 条）：I’m the author if anyone has questions. I figured I’d finally write this story down since I have time while looking for a new job.

3. **发言者 2**（回复第 1 条）：Enjoyable read - thanks. I’ve been involved in a few IP dispute cases, and it never occurred to me that the \*lawyers\* might have their own motivations for acting one way or another…

4. **发言者 1**（回复第 3 条）：Thank you 🙏. And yeah\! Quite a revelation for me.

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：About collision masks  
     
   Question  
   does anyone know how collision masks work? i’m only asking this because i’m trying to have certain objects be affected when interacting with an object.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：La bonne année qui se respecte  
     
   Bonne année 2027 某社区.  
     
   Plein de belles choses pour vous en 2027 : santé, thune, fric &amp; pognon.

2. **发言者 2**（回复第 1 条）：Bonne année la Zone \!

3. **发言者 3**（回复第 1 条）：Bonne année la Zone :slight\_smile:

4. **发言者 4**（回复第 1 条）：Et des daronnes, t'as oublié les daronnes \!

5. **发言者 5**（回复第 4 条）：Unlikely.  
     
   Bonne année la foule geek :slight\_smile:

6. **发言者 6**（回复第 1 条）：Bonne année à tous les geeks qui zonent par ici \!

7. **发言者 1**（回复第 4 条）：Pas un jour ne passe sans que je pense à la tienne :heart:

8. **发言者 7**（回复第 1 条）：Bonne année les geeks \!

9. **发言者 8**（回复第 1 条）：Bonne année la zone \!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Designing custom GRILLZ 3D Jewelry tutorial  
     
   Right in time for the NEW YEAR\!\!\!  
     
   How to custom design GRILLZ in BLENDER 5.3 Tutorial  
     
   \[链接隐去\]  
     
   This tutorial completes the Professional 3D Jewelry 2026 serie  
     
   Happy 2027\!  
     
   Title image  
     
   \[图片省略\]GRILLZ-TITLES3840×2161 1.55 MB

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Use 某社区 new TinyASR model with Wisperflow like app

2. **发言者 2**（回复第 1 条）：Is the 40–100ms measured from key release to text appearing in the editor? Looks like inferenceMs is cumulative.    
   how those two numbers compare after a minute of dictation?

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Alternative to Adobe DNG converter  
     
   I created a converter that converts any raw file into DNG \(V. 1.7.1\). It is build without Adobe SDK, using libdngio and libraw.  
     
   \[链接隐去\]  
     
   In the release 0.2.0 you find prebuild executables for Linux and Windows.  
     
   It has only one limitation compared to the Adobe DNG Converter it will not add any camera or lens correction profiles in the created DNG \(if they are not already in the raw file\). Any raw file metadata is transferred.  
     
   But it has some additional features compared to the adobe counterpart  \(e.g. you can crop your raw files or define the quality of the lossy DNGs\).  
     
   Your welcome to use it\!

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   those files are blocked by liicense  
     
   Copyright. Not the same thing.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   But the user himself will have take and provide those files from adobe manually \(if available\).  
     
   Yeah, that’s what I mean. I very well understand if they can’t be included in your software. :slight\_smile:

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：X509: certificate signed by unknown Authority  
     
   I freshly installed the latest version of Arduino ide on rog ally to flash the firmware for the sesame robot i am working on but It was Stuck on logo and wont load, shortly after, i found out that Arduino couldn't download the required libraries to open ide, so i downloaded them manually, It worked but when It tried to download the other libraries this error showed up: error X509: certificate signed by unknown Authority, heres the fixes i tried:  
     
   -messing with firewall settings  
     
   -manually downloading the certificate \(gemini suggested this, It didnt work\)  
     
   -downloading and older version of ide, It worked but the firmware for the robot required latest version of Arduino ide  
     
   -uninstalling VPN, programs i don't need and any program messing with wifi etc...  
     
   -resyncing my clock  
     
   I had Bazzite OS installed so i tried downloading It there and it worked without issues, but i really want ide to work on Windows since i am more confortable there, Is there a fix?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Arduino ide ... Stuck on logo  
     
   Does your console \(ROGally\) have a terminal emulator or serial output?  The Arduino IDE and your O.S. should be writing to some "standard output" as the IDE is installed.  If you can get that serial output... post that output here \(inside &lt;CODE&gt; tags for best formatting - because HTML mangles computer-to-human text\).

3. **发言者 1**（引用未收录发言）：I already tried that, It didnt work

4. **发言者 1**（引用未收录发言）：I checked and theres and update for Windows defender intelligence, i installed It, restarted my pc and It didnt work

5. **发言者 3**（引用未收录发言）：FYI  
     
   Those are tools, not libraries.  
     
   IDE 1.8.x works differently and does not use those tools.  
     
   So I'm not sure where your IDE 1.8.x problem comes from. In the installation directory of IDE 1.x is a file arduino\_debug.exe that you can run from the command prompt.

6. **发言者 1**（回复第 5 条）：Oops i seem to have wrote the comment wrong, i meant that i tried 1.8.x and as you said it worked without issues because it didnt Need those tools and then i tried to get the log by running ide 2.x.x on the CMD and i sent It, i will try your fix tomorrow and see if it works

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Better than Christmas day  
     
   I bought a lot of knitting patterns on vinted before Christmas only cost a poind.  With postage and protection £4.55. There are 80 patterns and 3 baby books plus an Aran compilation.  The vast majority are baby patterns and kids.  Some delightful vintage patterns too\!\[图片省略\]431401920×2560 762 KB

2. **发言者 2**（回复第 1 条）：What a treasure\! What is going to be the first project?

3. **发言者 1**（回复第 1 条）：\[图片省略\]431411920×2560 685 KB  
     
   \[图片省略\]431421920×2560 736 KB

4. **发言者 1**（回复第 2 条）：\[图片省略\]431431920×1440 277 KB  
     
   Not one of these\!

5. **发言者 1**（回复第 1 条）：Might do this..  love cardies\!  
     
   \[图片省略\]431441920×1440 313 KB

6. **发言者 1**（引用未收录发言）：The smoking man jumped out at me, too.  Imagine now having a smoking man on a knitting pattern\!  
     
   But when I was a child everyone smoked.  I was just thinking about my parents new year parties, and the smog that occupied the living/dining room when I was a kid.  Same for grandma’s Christmas party.  It also makes me think of knitting wool that smells of smoke.  No thanks\!

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dan-m  
     
   Hi anyone heard from Dan yet?

2. **发言者 2**（回复第 1 条）：发言者 4 is in a good shape, after your surgery 10 days ago?

3. **发言者 1**（引用未收录发言）：Thanks Skeptical…

4. **发言者 3**（回复第 3 条）：Hope all is fine. :folded\_hands:  
     
   He’s either chilling or driving the neighbours round the bend.

5. **发言者 4**（回复第 1 条）：Hi Guys,  
     
   I have been having some issues post hernia op and had to go back into hospital via ambulance from BD Towers midnight 26th Dec.  
     
   I was back out on 28th. I had blockage and infection. I am back home again but not at my best\! On antibiotics for infection.  
     
   Should be good in a week or so\! Looking slim and bump free though\!  
     
   BD  
     
   :flexed\_biceps:

6. **发言者 1**（回复第 5 条）：So lovely to hear from you\! Be very careful those antibiotics are a double edged sword…make sure you get your gut back to health asap… keep us posted…and Happy New Year…still doing lottery…

7. **发言者 4**（回复第 6 条）：I was very very weak before diagnosed with the infection so had no option.  I was sitting at home and could barely move. Hence ambulance\! I believe this is first time I have had antibiotics for 20 years or more.  
     
   Am eating live yoghurt only so far. It’s all I can manage\!  
     
   Need to complete antibiotics and get my gut health back on track\!

8. **发言者 5**（回复第 7 条）：I am so sorry to hear this. I hope you recover soon and your health will improve. That’s my best wish for your next year.

9. **发言者 1**（回复第 7 条）：Good man…all the best…

10. **发言者 6**（回复第 7 条）：Sorry to read this, Dan, and hope you have someone looking in on you.  
     
   Take care,  
     
   Graeme

11. **发言者 7**（回复第 5 条）：You are one of a kind, Dan\!\!  
     
   Wishing you a speedy recovery and good health to keep testing those speakers and neighbours\!  
     
   Just one thing you should ignore here on the forum, is treatment advice from us - for that only, follow strictly your dealer, sorry I mean doctor\! HNY\!

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can't log in to AdGuard since installation  
     
   What app is this about, and its version: AdGuard Home, v1.0.0~ynh1  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Since I installed AdGuard, I cannot login to the account. I put in the same login as my yunohost account that I am using, but it says invalid username and password, with a blocked message at the bottom right of the screen.  
     
   Share relevant logs or error messages  
   The pop-up says "control/login \| auth: blocked for 14m57.724562619s \(this number changes every time I try to log in\) \| 429 \(this number is the same every time\)

2. **发言者 2**（回复第 1 条）：Hello 发言者 1 Try upgrading from this branch and let us know  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

3. **发言者 1**（回复第 2 条）：Hey 发言者 2  
     
   Thanks for responding\! I am very new to self-hosting and github. Can you tell me the exact steps I should be doing on github?

4. **发言者 2**（引用未收录发言）：You can open an issue in addition to this post if you want.  
     
   What I suggest is running the command above in your server terminal.

5. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 2:  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b  
     
   oh okay. I tried that and it said “yunohost: command not found”

6. **发言者 2**（回复第 5 条）：In your yunohost server terminal ?  
     
   Try with sudo yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

7. **发言者 2**（回复第 6 条）：yunohost server terminal = through screen\+keyboard connected to your Rpi or through ssh from your computer \(open a terminal and type ssh your\_admin\_user\[某参与者\] or ssh your\_admin\_user\[某参与者\]\)

8. **发言者 2**（回复第 7 条）：If you cannot access a terminal, remove the current adguard app \(I guess you could not use it yet?\) and install from \[链接隐去\] adding this url in the field ‘URL’ at yunohost web admin &gt; apps &gt; catalog

9. **发言者 1**（回复第 7 条）：Okay so I wasn’t in the yunohost serrver terminal lol.. But I did get on the server terminal and added the sudo..it said it upgrade complete. Now when I login, the auth blocked message doesn’t appear, but it just clears out my log in info and does nothing

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：之前的订阅到期了，想尝试换个平台。麻烦推荐一下

2. **发言者 1**：曲库尽量全一点的

3. **发言者 2**：QQ 音乐快到期了，也想换

4. **发言者 3**：我 spotify 最近掉会员了，结果发现没必要订阅，直接网页下个拦广告插件一样用

5. **发言者 4**：qq 音乐，spotify，apple music

6. **发言者 5**：某社区 里面很多动辄一两小时的背景音乐，很适合

7. **发言者 6**：网易云音乐挺好。

8. **发言者 7**：目前来看，跨区使用，不清退的只有 Apple Music 了

9. **发言者 1**：谢谢各位的推荐

10. **发言者 8**：B 站？

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I'm not a big fan of many badges and their display  
     
   The new beta badge screen is nice, but it feels really unsatisfying to be shown that there are so many badges I’ll never have. It’s a gamificiation part of 某社区 that feels more about gamifying 某社区, than actually learning Japanese.  
     
   The previous display of badges felt more like badges were there to collect, not as a series of tasks to complete. Here it feels I’m being shown “you’ll never complete these, have fun being stuck at  ~50%.” Gamification is fun if it feels achievable, some of these badges are extremely tedious, require referring friends, or buying a lifetime subscription. This feels a bit demoralising.  
     
   It’s not a big issue, but I feel this feature does the opposite of what it wants to make me feel. One could even argue that extreme gamification and grinding is counterproductive to learning Japanese.  
     
   \[图片省略\]Screenshot\_20261231-1249051080×2201 426 KB

2. **发言者 2**（回复第 1 条）：It would actually be cool to have more kinds of badges according to the features that 某社区 offers, like how many of the stories have you read, which level in the topics have you worked through, how many of the practise readings have you done, …

3. **发言者 3**（回复第 2 条）：Definitely agree with this - would also promote the use of all these cool new features that have been added. But most likely there are no badges for these yet since most of the new functions have only been added in the past year.  
     
   Hopefully we will see some cool new badges to work toward in the near future.

4. **发言者 4**（回复第 1 条）：i had no idea that this metric even existed so you could also just care less

5. **发言者 3**（回复第 4 条）：While I do agree with you, maybe try wording it a bit more friendly next time…

6. **发言者 5**（回复第 1 条）：I don’t really care much about badges/achievements in sites like these either, since I think srs is already enough of a gamification of studies, so removing the unlock bar would be nice \(or having the option to\)

7. **发言者 6**（回复第 1 条）：I also feel that the badges need to be reworked. I would like to 100% everything if they’re there, but some of them do feel impossible.  
     
   This reminded me though… has anyone been able to get the referral badge? I had a friend use my link and he ended up paying for a subscription but I never got the badge and my support ticket was ignored. :frowning:

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Supporting UTF-16/32 in ClickHouse

2. **发言者 2**（回复第 1 条）：No explanation of why. Surely csv/tsv as UTF-32 isn’t something that occurs in the wild.

3. **发言者 1**（回复第 2 条）：Yeah, right. Actually this is second time I have received this feedback on one of my blog post. I think I should address that well. Noted.  
   I will improve. Thanks for reading it.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Octo escape  
     
   \[图片省略\]octo test render8 \(500\)1920×1080 4.42 MB  
     
   \[图片省略\]octo test render 91920×1080 2.93 MB  
     
   \[图片省略\]octo test render101920×1080 3.51 MB  
     
   Some WIP-images from the Project i’m working on rn. It’s about a little Octopus trying to save itself from getting made into calamari.

2. **发言者 2**（回复第 1 条）：There’s some reflection on glass, But anyways good work\!

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: Today I have some hope about programming  
     
   today i got rid of chatgpt after having gotten rid of claude a while back. i can't deal with the creeping lies and sneakiness. it wasn't a hard decision.i went into some of my code to see for myself a bunch of complicated mechanisms that haven't been working well. it's so bad in there and written in a way that makes me retch. the astras and the fables and stuff can like get really impressive things sooort of working, but the writing is vomitous.and i started cleaning up a bit of it myself with my human fingers and it felt really good.  
   so i have some hope about it. i think not coding for so long has really numbed me out, and i don't want to feel that way anymore. i guess it was always an option not to.i think next year is going to be a good one.

2. **发言者 2**（回复第 1 条）：Hand-coding is on the way to becoming a deliberate art form.

3. **发言者 3**（回复第 1 条）：Butlerian Jihad in motion

4. **发言者 4**（回复第 2 条）：And an act of rebellion.

5. **发言者 5**（回复第 2 条）：Depends. My experience as a long time corporate programmer is that most corporate software developers cannot write software. So, of course they are more productive with AI. A 2 out of 10 is still a 100% improvement over where they were before.A lot of the people who were never challenged at writing original software, on the other hand, are still manually writing their own code.

6. **发言者 6**（回复第 1 条）：Good for you.Maybe we all overcorrected a little.In any job I've had there was time for slow work of cleanup and refactoring. Maybe that'll continue even if AI takes over significant parts of the work.It's not inevitable that coding is finished.

7. **发言者 7**（回复第 2 条）：If you repeat it enough times maybe.

8. **发言者 8**（回复第 4 条）：Yes because such acts of rebellion towards new technology have surely been fruitful in history...But yes, you're right. People do and will do it as an act of rebellion. But that won't last long.

9. **发言者 9**（引用未收录发言）：with a well designed system. agents are quite good at finding elegant solutions to systems level problems. I'd argue, much better than web design stuff.because usually as you go down the stack, the individual pieces are well scoped and use a narrower set of APIs.

10. **发言者 10**（回复第 3 条）：Based

11. **发言者 11**（引用未收录发言）：Cope

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Whatcha' Knitting, January 2027?  
     
   A very happy new year 2027 to all\!  
     
   Here’s to more projects completed and more new techniques learned in the new year. What’s on the needles and hooks now and what projects are you planning? Is there a project in time-out whose time has come in 2027?  
     
   Happy knitting and crocheting this year to everyone\!

2. **发言者 2**（回复第 1 条）：Happy New Year all\!  
     
   Thank you all for another marvelous year of knitting and chatting too.  
     
   I just bound off the front of a man sweater this morning.  
     
   No time to post a pic my car is about to pick me up for the New Years Day Proms\! Whoo hoo\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Apple network crash  
     
   Just FYI really, Apple AirPort Extreme that I use to extend my Apple WiFi to the lounge lost its marbles yesterday, leading to the need for a factory reset and reconfiguration as a WiFi extender.  
     
   发言者 2 , wondered if you’d ever seen anything similar in your AirPort Express network?  
     
   ATB, J

2. **发言者 2**（回复第 1 条）：IIRC, I’ve only ever had to do a reset once before.

3. **发言者 3**（回复第 1 条）：I recently pensioned off my Airport network devices and replaced them with a mesh setup, which is better in some respects, but the Airport stuff worked well for many years and never needed any further configuration or reset once initial setup was done.

4. **发言者 1**（回复第 1 条）：Thanks all, hopefully this’ll be the same.  
     
   ATB, J

5. **发言者 4**（回复第 1 条）：To be fair in terms of network infrastructure these things are basically classic cars with black and white number plates and no tax.

6. **发言者 5**（回复第 1 条）：I’ve still got an AirPort Extreme configured as a WAP and I have another which gives my daughter WiFi in her home office a few miles away. As far as I know they are both still working ok without any need to reset them.

7. **发言者 6**（回复第 5 条）：With trafficators :wink:

8. **发言者 6**（回复第 1 条）：Seriously, it shouldn’t need any reset despite being very old technology… but a small glitch or static charge or anything like that could cause to skid off into the hay bails.

9. **发言者 1**（回复第 1 条）：\[图片省略\]IMG\_04694284×5712 1.23 MB  
     
   All good as new, although the WiFi country setting remains at America, UK not available,…… Bought off the ‘bay as long discontinued when additional Ethernet ports required over the 2 provided by the AirPort Express.  
     
   Apple kit is just so easy to setup and configure :grinning\_face:.  
     
   ATB, J

10. **发言者 1**（引用未收录发言）：Waaayyyyy too complicated for me these days :wink:.  
     
   Have a Very Happy New Year,  
     
   ATB, J

11. **发言者 6**（回复第 10 条）：LOL You too

### 讨论 48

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

<!-- samples:end -->
