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

<!-- samples:start -->

采集时间：2026-12-10 21:57:47（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想起来我小时候会点开4399画板，给那些高分画作投臭鸡蛋，还去私信作者骂别人:“死婆娘”\( ﾟᯅ 。\)  
     
   首先不说作者是男是女，这种骂法有零个杀伤力\(;´ヮ\`\)7  
     
   然后在小说论坛上和小说作者对线，论据是自己得过xx小学作文奖第二名（不敢说自己是第一名）……

2. **发言者 2**：你私德有亏\( \`д´\)

3. **发言者 1**：现在长大了真觉得自己的行为挺啼笑皆非的\( ›´ω\`‹ \)  
     
   但是还是很容易嫉妒那些有能力的人，可以到忮忌的地步，总是很想给这些人平顺的生活添点堵

4. **发言者 3**：\(\`ヮ´ \)kay是小学生

5. **发言者 4**：小时候干傻事是很正常的\(｀･ω･\)

6. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   不限于偷偷在日记里诅咒对方生活不顺啥的……

7. **发言者 5**：可爱\(\`ヮ´ \)

8. **发言者 6**：查询kay私德ﾟ∀ﾟ\)σ-79\[-100,100\]

9. **发言者 7**：kay私德有亏

10. **发言者 8**（回复第 1 条）：\[引用第 1 条\]  
     
   骂法没杀伤力，但是被骂本身挺让人糟心的其实\( ´\_ゝ\`\)

11. **发言者 1**：\(;´Д\`\)哎我就直说了吧  
     
   我真的觉得一个姓廖的人和尿同音很好笑啊  
     
   我就是很没品但是觉得很好笑啊\(;´Д\`\)

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Install Arduino IDE on Ventuno ?  
     
   Wondering about different excuses to get a Nentuno Q :thinking:  
     
   This is sort of a follow on to some previous threads.  
     
   But wondering if Arduino has/will release an ARM64 based version of Arduino IDE 2.x?  
     
   A long time ago I ran it on RPI4 using a setup from:  
     
   koendv/arduino-ide-raspberrypi: arduino IDE v2 for raspberry pi  
     
   But that has been archived.  Since then I remember some posts that it sounded like the builds were now possible...   Any updates?  
     
   What made me think of this again, was a couple of years ago I opened up an issue that  
     
   with VSCode Arduino I had an issue getting to to work with my own download of Arduino-cli.  
     
   This last week there was a question asked about this issue, so I needed to setup my RPI5 with VSCode, Arduino-cli, etc, and this time was able to get it to point to my downloaded version of arduino-cli.  
     
   Thanks  
     
   Kurt  
     
   Edit: one of the old threads for building for RPI on RPI is:  
     
   Building IDE 2 for Raspberry Pi OS 64 bit - Development Tools / IDE 2.x - 某社区

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 怎麼辦我好無聊  
     
   本來不想上某社区了 我有八千封信說我超出不給玩  
   剛剛我一口氣全刪光才進來  
   每一天我都好無聊  
   現在家裡混吃等死  
   爸爸一月給我兩萬五  
   老公賺四萬出  
   我現在好想買茶葉跟西瓜酒  
   但沒預算  
   哭哭

2. **发言者 2**（回复第 1 条）：反串嗎？

3. **发言者 3**（回复第 1 条）：？？？

4. **发言者 4**（回复第 1 条）：好爽喔

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Do. \(10.12.\) Golden Beans 2026 &amp; The Game Awards  
     
   Moin,  
     
   Donnerstag Abend ab 20 Uhr werden die diesjährigen Golden Beans verliehen.  
     
   Dabei sind Gregor, Colin, Bonnie, Dennsen, Sarah, Matthias und Viet.  
     
   Im Anschluss wird es weiter ums Gaming gehen. Nach etwas Überbrückungszeit werden sich die Game Awards 2026 angeschaut. Da könnt ihr euch auf die Reaktionen von Dennsen, Anton, Matthias und Gregor freuen.  
     
   Also habt ihr von 20 Uhr bis 5 Uhr in der Nacht einiges an Videospiel-Talk.  
     
   \[图片省略\]Screenshot 2026-12-06 1107271232×698 453 KB

2. **发言者 2**（回复第 1 条）：Nice Viet ist zu besuch.

3. **发言者 3**（回复第 1 条）：Was für Golden Beans? Die heißen Golden Boys\! :beanwat:

4. **发言者 4**（回复第 1 条）：Ich zeck mich einmal hier mit diesem Thread dazu: Schickt uns eure Spofity-, Twitch- 某社区-Wrappeds usw. \| Einstimmung auf die GAME AWARDS 2026  
     
   Ich/wir schauen aber morgen in beide Threads rein natürlich:\)

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making the Leap from N3 to N2 Listening  
     
   Share your best tips and resources that helped you move from N3 to N2 listening.  
     
   よろしくお願いします

2. **发言者 2**（回复第 1 条）：Following this thread because I am struggling with this myself\! I just took the N3 and found the listening pretty easy at my current level. But I’m getting virtually every question incorrect on N2 practice audio.

3. **发言者 1**（回复第 2 条）：Haha we are the exact same.

4. **发言者 3**（回复第 1 条）：And for the test itself, TAKE NOTES. Specifically, get comfortable jotting things down while still getting information into your ears

5. **发言者 4**（引用未收录发言）：I saw this tip in the JLPT thread, and it’s actually way better than I first anticipated now that I tried it. Would definitely recommend.  
     
   I have als done this with shadowing practice that I have already done at least once in the past. At 1.4x speed it made for a nice but doable challenge\!

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Shrug This in seed stitch  
     
   \[链接隐去\]  
       
     
       
         
     
   Would a dizzy sheep be spun wool?  
     
       
     
       
         
         
       
     
       
     
   Hi guys,  
     
   I’d like to do this using seed stitch. How should I increase and keep the pattern. Don’t mind if increase doesn’t have eyelets.  
     
   Second, I’d like the neckline to fit more snugly. Should I just start with a smaller number of stitches?  
     
   I’ve added a picture of my yarn and gauge: 10 cm = 18 sts  
     
   I might knit on bigger needles so it comes out softer.  
     
   Thanks  
     
   \[图片省略\]179641669959048784666673735335761920×2560 725 KB

2. **发言者 2**（引用未收录发言）：Good catch\!  It definitely gives the pattern gauge as 12 stitches in 10cm/4".  I don’t think it will work with 18.  Although they did say they might use heavier yarn…

3. **发言者 3**（回复第 2 条）：Thanks for checking\! Good point about heavier yarn. 12 sts to 10 cm is about bulky weight, so switching yarn might be simpler than reworking all the numbers.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近百度搜索动作频频，先是大量网站收录展现消失，昨天百度站长论坛彻底关闭，链接转向了百度某社区-百度搜索资源平台吧，目测百度搜索又开始新一轮搞事，估计一大批站长又要彻底消亡了。

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vintage Halloween Goes Christmas  
     
   I made this felt owl ornament for \[某参与者\] in the Nerd Games swap. She has tons of cool vintage Halloween images on her Pinterest and I adore the aesthetic. I picked an owl image I liked and drafted my own pattern, but with a festive ruff and hat. I stuck with the more vintage colors though.  
     
   \[图片省略\]PSX\_20261203\_133259\_17963264037741742×2410 1.13 MB  
     
   Process pics:  
     
   \[图片省略\]20261117\_2318371920×2560 1.22 MB  
     
   \[图片省略\]20261118\_2244381920×2560 1.62 MB  
     
   \[图片省略\]20261119\_0126071920×2560 1.25 MB  
     
   \[图片省略\]20261119\_0126191920×2560 1.26 MB  
     
   As you can see in my patterns pic, I wanted to make three ornaments but ran out of time unfortunately.

2. **发言者 2**（回复第 1 条）：Who would have guessed a Halloween motif could work so well for Christmas?  I really love the stitching and detail on the eyes\!

3. **发言者 3**（回复第 1 条）：What a cute ornament\! You absolutely captured that classic Halloween owl, but your ornament looks totally Christmas-appropriate.

4. **发言者 4**（回复第 1 条）：Such an interesting idea \! Your stitching is beautiful\!

5. **发言者 1**（回复第 1 条）：Thank you, 发言者 2, 发言者 3, 发言者 4\!

6. **发言者 5**（回复第 1 条）：Very, very envious\! I love the colors and his stoic expression. This is so great.

7. **发言者 6**（回复第 1 条）：Nice mashup\!

8. **发言者 1**（回复第 1 条）：Thank yoh, 发言者 5 &amp; 发言者 6\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Développement de Traggo arrêté  
     
   What app is this about, and its version: 0.08.3  
     
   What YunoHost version are you running: 0.8.2  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Juste pour prévenir que le projet est maintenant archivé depuis le 29 novembre 2026 et l’application n’est plus maintenue.  
     
   Pas de réponse attendue, juste si vous voulez le déférencer, je ne sais pas comment cela marche.  
     
   Share relevant logs or error messages  
   Page Github du projet :  
     
   Warning  
     
   This project is no longer maintained and has been archived.  
     
   The number of pull requests and security reports has grown beyond what I can and want to handle. My other projects are getting busier as well, so I’ve decided to focus on those instead.  
     
   Feel free to fork it. Thanks to everyone who contributed to and used Traggo\!

2. **发言者 2**（回复第 1 条）：Thanks a lot for the info\!  
     
   I’ve made a pr to handle that mark traggo as deprecated software by Thovi98 · Pull Request \#3754 · YunoHost/apps · GitHub

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: I ran experiments on real IBM quantum chips and put the results online

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Offline AI NPCs that all talk at once on a laptop CPU \(Godot add-on, early prototype\)  
     
   I’m building an add-on that lets NPCs hold short AI conversations fully offline, on the player’s CPU, so the GPU stays free for rendering. The core engine works; the Godot add-on is next.  
     
   Test on a 2020 laptop CPU \(i7-10750H, no GPU\), Llama 3.2 1B \(4-bit\), 20 tavern NPCs answering the same question:  
     
   Taking turns: the last NPC finished after 41.6 s  
     
   All at once \(batched\): every NPC talking within 3.1 s, all done in 13.4 s  
     
   What helped most: the shared world lore is read once and copied to every NPC, instead of each NPC reading it separately.  
     
   What would you need from an add-on like this? Waitlist if you’re curious: 发言者 1: offline AI characters that all talk at once  
     
   Update: the add-on is now out as an early Founder Edition: 发言者 1: Offline AI NPCs for Godot by 发言者 1-dev-ai  
     
   There’s also a 60-second demo on 某社区: search “20 AI NPCs talking at once on a laptop CPU”.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Star Wars : le jeu de rôle culte s'offre un lifting gratos  
     
   Article publié sur :			Star Wars : le jeu de rôle culte s’offre un lifting gratos - 某社区.fr  
     
   Initialement publié par West End Games en 1987 \(et traduit en français par Jeux Descartes en 1988\), Star Wars: The Roleplaying Game a non seulement marqué l’histoire du jeu de rôle, mais aussi profondément influencé la franchise dans son ensemble. Il a en effet servi de « bible » officieuse à Lucasfilm au moment où la licence était en sommeil,…

2. **发言者 2**（回复第 1 条）：Et j’ai encore 3 campagnes en cours sur ce système :grin:

3. **发言者 3**（回复第 1 条）：Ça fait un moment que je me dis que je dois ressortir mes livres.  
     
   Sinon a priori l' "IA" aurait aidé au moins pour les illustrations \(mais c'est un truc que j'ai vu rapidement sur un RS sans avoir vu le travail fait\).  
     
   Edit : ah ben ils le disent eux-mêmes :  
     
   \[图片省略\]image381×488 42.3 KB  
     
   Edit 2: mince ça me fait penser que je dois me récupérer les plans du B-Wing \!

4. **发言者 1**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   Sinon a priori l' "IA" aurait aidé au moins pour les illustrations \(mais c'est un truc que j'ai vu rapidement sur un RS sans avoir vu le travail fait\).  
     
   Tu as vu ça où exactement ? C'est une certitude ou une assomption ? Parce que je pense qu'ils auraient été transparents là-dessus \(et les illustrateurs sont crédités\).

5. **发言者 4**（回复第 1 条）：C'est les vendeurs de D6 qui vont être contents :grin: . Que de bons moments passés avec l'édition Descartes, c'est l'avantage de la viellerie, on a connu tant de chose que des humains plus jeunes ne pourraient pas croire :sweat\_smile:  
     
   Merci pour le partage, je vais me replonger là-dedans avec grand plaisir \!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Neovim 0.13: Multicursor, Remote-SSH, vim.async

2. **发言者 2**（回复第 1 条）：&gt; : connect  
     
   I’m embarrassed to admit this, but I occasionally hit a key sequence that causes my terminal to disappear. It doesn’t seem to be a sway shortcut \(my WM\), it might possibly be a terminal thing \(kitty\); I’ve de or reconfigured the obvious things but it still occasionally happens. And when it does I have an orphaned neovim with open buffers. \`:connect\` might be the band aid I need.

3. **发言者 3**（回复第 1 条）：On the "multiplayer" note, does anybody know if there's a good way to have multiple neovim instances open, laid out across, say, a couple of monitors, and then have neovim treat them as one big screen? Not a fan of the heterogenous navigation of using alt-tab to select an instance and then ctrl-w to select a split on that instance. Would much prefer just ctrl-w ing around.

4. **发言者 4**（回复第 2 条）：I've been in a similar situation before. I coded up a keylogger and just looked at what I did the next time it happened.

5. **发言者 5**（回复第 1 条）：I’m excited to see the Kitty image protocol pop up. I dislike Nerd Fonts on principle \(which is why Kitty actually ships their own since they break too many things &amp; were getting too many bug reports\), so I could in theory insert a real SVG instead of using fonts as a hack for certain things. 🤔

6. **发言者 6**（回复第 2 条）：I know Ctrl\+S which is fixed with Ctrl\+Shift\+Q \(xon and xoff\).  They shouldn't make your terminal go blank, unless perhaps its linked to then also resizing it?

7. **发言者 7**（回复第 2 条）：Is it Ctrl\+z? Type \`fg\` to bring it back.

8. **发言者 2**（回复第 7 条）：Thanks but it’s not ^Z. The whole terminal disappears , not just neovim

9. **发言者 7**（回复第 5 条）：For that, there is an own glyph protocol proposed by kitty.

10. **发言者 8**（引用未收录发言）：There are so many packages managers out there, including good ones, why do we have to be making comparisons to npm? Seems a bit tiring to me that quite often when someone dislikes integration of package management, they bring up "npm bad".

11. **发言者 9**（回复第 9 条）：there is also the glyph protocol proposed by rio: \[链接隐去\]

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们，我快要烧死了\(;´Д\`\)  
     
   奥司他韦原研和仿制区别大吗\( ・\_ゝ・\)

2. **发言者 2**：这不是退烧药喵

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   小肥吃过对乙酰氨基酚了，一个小时过去了，38.7→39度了\(;´Д\`\)

4. **发言者 3**（回复第 3 条）：\[引用第 3 条\]  
     
   \(　д \) ﾟ ﾟ哦牛批，这玩意还能升温的

5. **发言者 4**：奥司他韦是甲流药物，真烧死了该吃退烧药，并且不要重复用药

6. **发言者 5**：去吊两瓶水吧肥哥 口服已经救不了你了

7. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   小肥也不知道啊\(;´Д\`\)，按理说500mg的一片就够了，我以前感冒都吃250mg的

8. **发言者 6**：起初，岛民们只认为这是一次无关紧要的小感冒...

9. **发言者 7**（回复第 8 条）：\[引用第 8 条\]  
     
   然而还真是

10. **发言者 8**：烧迷糊了吧，家里有人吗，去医院挂退烧针

11. **发言者 9**：原不原研就是副作用强点，吃了容易呕吐，建议随餐吃。不过你没测出来应该不是甲流

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   看到原PO這篇，想用自己的經歷來回一下。  
   婚前大家看條件、看收入、看相處契不契合，其實都很正常，因為沒走進家庭生活前，很  
   多事情本來就很難靠「想像」去驗證對方是不是好爸爸。但婚姻真正見真章的，往往不是  
   婚前他點了哪些技能點數，而是進入家庭後，兩個人有沒有「互相」的共識。  
   以我自己為例，我先生平均月收大約20萬，（八半到四半的上班族）我大概四萬。剛結婚  
   有小孩的時候，家裡分工  
   非常明確：我包辦家裡所有大小事跟照顧小孩，先生專心在外面賺錢養家、扛起所有家庭  
   開銷。那時候我完全不覺得辛苦，甚至樂在其中，因為我覺得他把經濟扛好、我把家顧好  
   ，夫妻本來就是各自發揮、彼此成全。  
   但人生有時候會有意外。2020年我生完二胎後發生腦出血，身體狀況一夕之間改變，原本  
   熟悉的節奏全部被打亂，家裡的分工也只能被迫重新洗牌。從那之後我們角色互換，他接  
   手了許多原本由我處理的大小事，甚至除了兩孩之外，還多了一個癱瘓的我，過程中沒有  
   任何怨言，也沒有覺得「這本來不是我的工作」。  
   回頭看，其實不是每個高收入或某方面條件好的人，就一定沒點數當好丈夫、好爸爸；也  
   不是所有分工都必須在婚前就用條件表列出來。真正決定一段婚姻能不能走得長久的，是  
   在順境時彼此體諒對方的付出，在逆境或變故來臨時，願意放下原本的舒適圈一起扛。  
   抱怨的背後，很多時候其實不是後悔當初沒挑好，而是覺得「只有自己在撐、沒有被看見  
   」。只要兩個人都還願意為這個家補位，分工怎麼調整，其實都可以走下去。  
     
   \[引用未收录发言\]  
   : 常常在一些類似靠北婚姻的社團，甚至是小女網紅，  
   : 看到有些太太抱怨類似這樣的事情：  
   : 先生下班後坐在沙發上滑手機，小孩不管不顧，好像還在過單身的生活一樣。  
   : 就是類似這樣的抱怨  
   : 其實我都會在底下問她們一句話，但從沒有看過一個人敢正面回答的。  
   : 請問您婚前的擇偶條件是什麼：  
   : 身高，體重，五官，工作收入，興趣合不合，談話是否幽默等等，  
   : 請問你有把當一個好爸爸好丈夫的必要條件納進去嗎？  
   : 當一個男人把技能點數全點在你說的那些之後，他還有多少點數可以繼續點在當一個好  
   丈  
   : 夫與好爸爸身上？  
   : 如果有這種男人，應該也輪不到你撿吧

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：WIP - blur  
     
   \[图片省略\]Untitled1.11920×1080 1.75 MB  
     
   \[图片省略\]Untitled2960×540 109 KB  
     
   \[图片省略\]スクリーンショット 2026-12-10 \[数字标识隐去\]×1383 337 KB  
     
   \[图片省略\]スクリーンショット 2026-12-10 \[数字标识隐去\]×1567 632 KB

2. **发言者 2**（回复第 1 条）：Hey, what am i looking at here? Care to explain a lil about this piece? It looks neat, just not quite sure what im seeing without a description is all.

3. **发言者 1**（回复第 2 条）：Thanks\! Glad you like it\!  
     
   Basically, the node group uses a Voronoi-based mask that’s repeated with slight offsets. There’s still plenty of room for improvement in both the node setup and the final look, though… haha.

4. **发言者 2**（回复第 3 条）：Nice and are those speakers you modeled? Im working on a speaker hardsurface scene myself atm

5. **发言者 1**（回复第 4 条）：Thanks\! Yep, made them from scratch. Nice, hardsurface speakers are super fun to work on\!

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Highlights im Dezember  
     
   Hier eine kleine Auswahl an Sendungen, auf die ihr euch im Dezember freuen könnt:  
     
   Livestreams  
     
   heute \(4.12\)  
   Das Kneipenquiz  
     
   in der Nacht vom 10.12 auf den 11.12  
   Game Awards  
     
   11.12  
   Nerds an Herds  
     
   16. &amp; 18.12  
   Morriton Manor Finale  
     
   VoDs  
   \[图片省略\]2026-12-04 16\_50\_02451×311 82.5 KB  
     
   Beginnend mit dem 2.12 gibt es eine neue Staffel Nerd Quiz. Jede Woche Mittwoch wird es eine neue Folge geben. Insgesamt wird die Staffel 8 Folgen haben.  
     
   \[图片省略\]2026-12-04 16\_58\_44429×294 133 KB  
     
   Ab dem 24.12 könnt ihr wöchentlich donnerstags eine neue Folge vom Kino\+ Quiz sehen. Dort wird es insgesamt 3 Folgen geben.  
     
   Außerdem wird es ein Resident Evil 5 Lets Play und Weihnachtsausgaben von Gameline, Kombin4tion, Löffel Messer Gäbel und weiteren Sendungen geben. Abgeschlossen wird das Jahr mit einem Silvesterspecial von Verflixxte Klixx\!

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LL1, RL1, LLP1, RLP1  
     
   Hi there\!  
     
   It’s been quite a while; I have been diagnosed with Parkinson’s and have just begun trying to knit again after being very frustrated with my obvious decrease of manual dexterity. I am working on a pattern “Crossroads Sweater” that requires LL1, RL1, LLP1 &amp; RLP1 increases. I have looked at a number of 某社区 videos for these increases and am a little confused as to whether or not we are supposed to knit through the back \(or purl through the back for purl increases\) when lifting the leg to the left needle. Does anyone have a hard and fast rule for this? I have practiced doing the knit increases \(but not the purl just yet\) and don’t want to start on the actual project until I get some clarity on this. Any advice or pointers to the best 某社区 clips are appreciated. I am a English style knitter, so if you find some good ones showing English style, even better\! Thank you in advance\!\!\!

2. **发言者 2**（回复第 1 条）：Hello.  It’s good to see you here again.  
     
   Sorry to hear you’ve been frustrated with your dexterity… one stitch at a time…  
     
   There are a few tops called Crossroads, is it this one with the lovely detail at the split hem?  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Hi 发言者 2,  
     
   Yes, that’s the one\! I was struck by the detail and also that it is a lot of stockinette, which is easier for me to manage\!

4. **发言者 1**（引用未收录发言）：Thank you, 发言者 3\!

5. **发言者 2**（回复第 3 条）：Its a a great choice, the detail really sets it off.  
     
   Cheering you on \(and available for rants of frustration if you need to vent\).

6. **发言者 3**（回复第 1 条）：The markers look more like this:  
     
   \[图片省略\]IMG\_21201920×1630 185 KB  
     
   Placing them either side of the raglan k3, slip 3, k3.  
     
   Do you just have those 4 makers and a BOR marker? Are there other markers placed after the German short rows?

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：事情是这样的：  
   济南分公司有个运营小伙喜欢折腾代码，挺受分公司领导的喜欢，就买了 claude 套餐，把我们技术部的一个小系统重构了，重构完拿着界面去给分公司领导看，分公司领导觉得挺好，claude 套餐随便他开，要是封了就再买，系统也在分公司推开使用，两个月后把我们的那个小系统停了  
     
   这事传到了大老板的耳朵里，大老板看了也觉得做的不错，就把技术部领导训了，意思是技术部每人拿着公司的顶薪（虽然和其他互联网公司没法比）做的东西，却被人不到一个月 1000 的套餐块就做出来了，于是我们部门现在处于水深火热的地步，裁员还是怎么样都还不好说  
     
   我知道即便这个小伙不这么干也会有张三或者李四这么干，毕竟现在写代码已经没有门槛可言了，这算是一个人掀了一群人的饭碗吧

2. **发言者 2**：那你们技术部的人都在古法编程？

3. **发言者 3**：AI 时代吃不了老本了，你不去淘汰别人，别人就回来淘汰你

4. **发言者 4**：那不是活该吗

5. **发言者 5**：感觉早晚的是，就算不是你们分公司做的，也会看到外部其他的事例。

6. **发言者 6**：说明技术部和运营的需求没有对齐啊，不然别人重构也没空间

7. **发言者 7**：你们技术部为什么还在古法编程?

8. **发言者 8**：需求定义代码，离业务更近的人更有优势。

9. **发言者 9**：我们公司也是这样的情况，直接裁了一半人员。让我们直接开放 api 数据接口或者 mcp，其他部门直接拿数据做各个部门的系统～

10. **发言者 10**：技术部不研究技术领先公司技术改革？除非你能证明你们对已有项目的稳定性把控好\+开辟新项目的效率好和稳定性强，那么这种情况下可以无所谓有没有 ai

11. **发言者 11**：现在 ai 赋能下，任何人都能开发，这对普通程序员来说是坏事，但对人类来说终究是个好事。  
     
   还是要摆正心态，ai 实现从 0%~80%的功能是好用的，但细节或者关键环节还是需要专业知识和经验来支撑的。  
     
   长期来看，开发不是核心业务的公司确实没有理由维持比较大的技术团队规模，程序员的下一个阶段的职责应该是作为一个 fde，直接从需求端到应用端，一个人就能将需求落地。

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tiny Focaccia Pizzas  
     
   PUT THE PIZZA DOWN\! Already finished half of the first batch, heh.  
     
   Anyway, I’m cooking more. Maybe the stress is finally going abate, WOOOOOOOOOOOT\! Or at least let me function a bit better, heh.  
     
   \[图片省略\]20261203\_1708451920×1707 571 KB  
     
   Mental note to self: GET A BOWL, YEEEESH\! :rofl:  
     
   This was a mess, heh, but it worked.  
     
   \[图片省略\]20261203\_1145051836×1695 343 KB

2. **发言者 1**（回复第 1 条）：Not as many as I hoped, heh, but these are the perfect size to heat in the small air fryer that neighbor guy gave me when he moved.  
     
   \[图片省略\]20261203\_1801431920×1973 592 KB

3. **发言者 2**（回复第 1 条）：My kind of pizza, black olives :smiley:

4. **发言者 1**（回复第 3 条）：The only thing missing are the mushrooms, heh.

5. **发言者 3**（回复第 3 条）：me too\!  my mouth is watering 发言者 1 \!  
     
   well done\!

6. **发言者 4**（回复第 1 条）：Looks delicious\!\! We make pizza at home quite often and my favourite toppings are olives, mushrooms and fancy cheese \(like goat’s cheese, or blue cheese\).  
     
   These look like the perfect snack size.

7. **发言者 5**（回复第 1 条）：Nothing beats homemade pizza\! I bet these are tasty\!\!

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Umap: Icon symbols for markers not displayed correctly  
     
   Icon symbols for markers that are specified by a URL are not displayed correctly - see screenshot.  
     
   In the map from the screenshot I had configured the icon symbols on the layer level, but it also doesn’t work when they are configured for the marker itself. This started to occur 2 days ago \(December 8th\).  
     
   Also when a map is in Edit mode, I can’t move existing markers by dragging anymore. This may be unrelated, but it also started at the same time as the other bug.  
     
   \[图片省略\]Screenshot 2026-12-10 110841963×813 308 KB

2. **发言者 2**（回复第 1 条）：Hi \!  
     
   It is actually a bug with .svg image.  
     
   Color comeback if you use .png image.  
     
   Please wait time for they solve it.  
     
   The bug was declared in French forum here \(in Bidule 2\).  
     
   You can use .svg \(and see the color\) if you use “None” for “Icon shape”

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How concerned should we actually be?  
     
   All this news about AI breaking cryptography and unprecedented outages and hack attempts and such -- is this just media hype, or has something fundamentally shifted in digital landscape?Outside of reasonable precautions \(password manager, etc.\), should we be doing anything else differently in today's world?I trust you folks to be straight and reasonable about this.

2. **发言者 2**（回复第 1 条）：Regarding claims of AI having found a flaw in a widely used cryptographic algorithm, this is my attempt to summarize the situation: \[链接隐去\]

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Managing Ubuntu desktops

2. **发言者 2**（引用未收录发言）：Mint &amp; LMDE are passthroughs of the upstream repositories unless the package is managed \(not many\) so patches are available as soon as they are available from the upstream projects.

3. **发言者 3**（回复第 1 条）：How timely this blog post happens to be\! I'm just going through an exercise to think through an approach for nuke and pave of my daily driver laptop. although my machine runs Fedora KDE, the concept could be the same....So I'll be reviewing this a few times for the solid ideas\!

4. **发言者 4**（回复第 1 条）：This is probably useful if you need custom builds of central packages - but otherwise I think Ansible or pyinfra with cloud-init would be easier to work with. You could drop in xstow or homebrew for managing tools outside of apt.  
     
   Interesting write-up, and use what works for you.

5. **发言者 5**（回复第 2 条）：I just know I ran into enough cases where they did have their own packages, but didn't seem to get updated promptly... seem to recall browsers were a particular issue, as I think they managed their own chrome &amp; ff packages.

6. **发言者 6**（引用未收录发言）：Debian has always felt to me like a ubuntu without the fat and without Canonical breathing down your neck. And, well, that's kinda literally what it is. Yeah, packages can be a bit old, but it's not like theres plenty of good options for getting newer packages \(nix, for example\). It has always felt extremely stable and sane to me. Very vanilla experience.

7. **发言者 7**（回复第 1 条）：Try Debian stable with bpo and auto updates. Peace of calm\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 媽媽職業選擇  
     
   目前有兩個幼兒園的小孩  
   高考分發到外縣市  
   需要火車再騎車  
   總單程抓寬一點快1.5小時  
   但3年後有轉調機會  
   6:30出門的話大約19:00到家  
     
   一直以來都為了接送小孩  
   選擇家附近的工作  
   但因為職種的關係  
   常常都是4萬初頭的約聘  
   做到頂頂多5萬  
   還得承擔案子不續約的風險  
     
   公婆、娘家爸媽都說可以幫忙接送  
   老公工作也是開車單程要45分鐘  
   但說若需要他接送都可以請假  
   老公7:20出門的話大約18:00可以到家  
     
   我很為難  
   因為老公的通勤也是高壓  
   娘家爸媽可以接送上下學，但大約兩個月會有一週不在台灣  
   公婆的工作能輪流接送  
   就是可以一三五、二四這樣輪流接放學  
   公婆接的時候  
   都會很罩的幫忙小孩餐食和洗澡  
   公婆顧小孩我很放心  
   娘家爸媽比較放任一點  
     
   大家都說忍三年轉調回來就好了  
   但不知道為什麼我就是滿滿的擔心  
     
   各位媽媽們會怎麼選擇呢？  
   雖然也覺得放棄很可惜  
   但是我真的好難放下一切  
   如果又要加班  
   豈不是更讓人擔心QQ  
     
   家裡的經濟是需要雙薪的  
   所以沒有不工作的選擇  
   目前房貸等各種費用就是打平而已  
   如果薪資有成長當然會比較有餘裕  
     
   媽媽們這樣去工作  
   會覺得虧待了孩子嗎QQ  
     
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：幼兒園可以稍微放鬆了\+1 既然公婆很罩妳越早調到發

3. **发言者 2**（回复第 1 条）：展性高的工作越不用擔心以後的教育費問題\+1

4. **发言者 3**（回复第 1 条）：我會選近一點的 因為通勤時間太長 回家沒有陪家人的

5. **发言者 3**（回复第 1 条）：時間 但這真的很看個人家人如果可以cover也沒有不行

6. **发言者 4**（回复第 1 条）：建議你先去打聽一下你目標調回的城市好不好調，很多

7. **发言者 4**（回复第 1 条）：都是看得到吃不到

8. **发言者 5**（回复第 1 条）：老公,公婆,爸媽,好像沒人抱怨,那妳在擔心啥啊?

9. **发言者 6**（回复第 1 条）：單程通勤1.5小時 時間太長了 還要轉車 累都累死了

10. **发言者 6**（回复第 1 条）：除非你體力超好 而且3年後才有轉調"機會"欸

11. **发言者 6**（回复第 1 条）：先不說虧不虧待了孩子 先善待自己一點啦

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：凌晨五点还在上班只好无能暴怒\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)\( \`д´\)

2. **发言者 2**：抱抱\(=ﾟωﾟ\)=

3. **发言者 3**：辛苦了小肥君，啾♡

4. **发言者 4**：你也夜班？

5. **发言者 5**：不上了

6. **发言者 6**：陪我从高中睡到大三实习睡了五年的床单被我蹭破了\( ´\_ゝ\`\)

7. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   哎呀错饼了\( ﾟ∀。\)

8. **发言者 7**：设计院么

9. **发言者 1**：嗨呀我又来上夜班了我超爱上夜班的

10. **发言者 8**：凌晨五点上班~

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Project: automatic white board eraser  
     
   can i get help with my final year project I've just defend my title and now i need to start creating the embedded automatic board eraser prototype can i get help with the codes and some ideas

2. **发言者 2**（回复第 1 条）：What have done this far ? As it’s your final year project , it’s not realistic to ask others to do it for you .  
     
   Specific issues yes , but the concept is yours  
     
   I’d say look at XY plotters

3. **发言者 3**（回复第 1 条）：I think you'll find the mechanical part of this is going to be the difficult bit.  
     
   I wonder what Heath Robinson would have done?  
     
   Presumably it can't get in the way of the presenter.  
     
   A windscreen wiper? A rotating brush?

4. **发言者 4**（回复第 1 条）：codes\!\!\!\!\! It is CODE\!

5. **发言者 5**（回复第 1 条）：You will also need to add a liquid spritzer to spray cleaning liquid on the board to the erasure is complete.

6. **发言者 6**（回复第 1 条）：This looks like it may work  
     
       
       \[图片省略\]

7. **发言者 3**（回复第 1 条）：You have to wonder why something that takes 1 or 2 minutes to complete by hand needs automating in the first place.  
     
   If you can write on it, you can clean it and get some exercise at the same time.  
     
   There's been no information on why?

8. **发言者 7**（回复第 7 条）：It occurred to me that once you get the XY eraser working it would be an easy step to add a marker UP/marker DOWN function and completely automate the board.

9. **发言者 3**（回复第 8 条）：Congratulations\!\!@@  
     
   You just invented a large XY plotter.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 抱怨物價太貴，政府都不想辦法嗎  
     
   台灣的物價愈來愈貴  
   便當一在漲價  
   今天去自助餐  
   隨便點幾樣菜140元  
     
   蘋果、葡萄也是超貴的  
     
   為何政府不開放便宜的蘋果、葡萄進口呢  
     
   公務員是不是不知道  
   物價超貴的  
   不想辦法  
   進口一些便宜的蘋果、葡萄嗎  
     
   中國的蘋果、葡萄比較便宜不進口嗎  
   韓國都買中國的蘋果吃  
   總不能韓國能吃、台灣不能吃吧

2. **发言者 2**（回复第 1 条）：過太爽就不想工作了

3. **发言者 2**（回复第 1 条）：勞工數量減少要維持勞動力Ｒ

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：N2 Kanji worksheet  
     
   JLPT test was only yesterday, but I have already started my prep for N2 next time. :stuck\_out\_tongue:  
     
   Until now, I have used the free worksheets for N5, N4 and N3 from kanji.sh which are great. I use these on my iPad with Goodnotes and hide the meaning and readings with hideable tape which works great for me.  
     
   Unfortunately, I’m not really happy with the selected Kanji in their lists. There are a lot of duplicates between lists and a lot of frequent Kanji  N3 classified were also missing unfortunately.  
     
   In short; can anyone recommend a comprehensive PDF list/worksheet for all ~1.000 N2 Kanji that includes:  
     
   Stroke order  
     
   Readings  
     
   Meaning  
     
   \(Optional\) practice box  
     
   Thanks for your recommendations\!

2. **发言者 2**（回复第 1 条）：I used to use this website, but the kanji are ordered by grade learned, not JLPT  
     
   \[链接隐去\]

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：做了个网页小游戏《\[Emoji 融合小厨房\]\(\[链接隐去\]  
     
   这个游戏比较独特的地方，在于我把不同游戏的长处揉进了一套原创机制里，而且做得足够直观、简单。现在的很多网页小游戏，包括以前在平板上玩过的一些游戏，实在太烧脑了，我觉得它们肯定有拉高用户留存度的考虑，但我想反其道而行之，完全不在乎什么留存率指标，一心只想把游戏体验做好。我说说它为什么解压，游戏里模拟了真实的物理碰撞，食材撞到一起会弹开，有时还会把旁边的食材也撞出去。本来只瞄准了一组，结果好几组食材同时合成了，经常能碰上这种没料到的场面，看着挺过瘾，就挺解压的，所以我就干脆把它定位成了舒压小游戏。  
     
   再就是这游戏玩起来够简单，不费脑子，哪怕上了一天班或者学累了，打开也能直接玩。每关的食物、通关文案和小彩蛋也都是花了心思重新设计的，玩到后面不会觉得重复。虽然有过关奖励，但我没做那些催人一直玩下去的机制，就是随玩随走。  
     
   再说说我自己折腾的独创部分。美术素材方面，我用了一部分 Twemoji，又在这个基础上做了扩展和二次创作。比如 Twemoji 原版只有一片西瓜🍉，我就自己画了一整颗西瓜，游戏里可以用好几片西瓜去合成。音乐则是全部原创的，先是我在 MIDI 键盘上摸出一段自己觉得不错的旋律，再用一个叫 BeepBox 的网页小工具给它加节奏，每一小段循环都搭配了不同的音色，既有音乐盒也有合成器。前前后后反复折腾了半天，最后听着确实很有那种解压音乐的感觉。  
     
   \[点这里试玩《Emoji 融合小厨房》\]\(\[链接隐去\]  
     
   欢迎大家摸鱼时点开玩两把，如果觉得哪关角度太刁钻或者手感哪里怪，直接回复反馈就行。

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Yunohost-portal 13.0.3 continuously re-directs  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 13.0.11  
     
   How are you able to access your server: SSH  
     
   Describe your issue  
   I had an auto upgrade to yunohost-portal 13.0.3 and, since then, I can’t login.  The browser is continuously looping.  Hard to capture logs, but looks like a re-direct loop.  
     
   Share relevant logs or error messages  
   I’ll attach a screenshot if possible.  
     
   \[图片省略\]Screenshot 2026-12-10 at 07.24.303410×2200 434 KB

2. **发言者 1**（回复第 1 条）：I found the previous version in /var/cache/apt/archives/yunohost-portal\_13.0.2\_all.deb so I installed that and the portal stopped looping.

3. **发言者 2**（回复第 1 条）：Hello, it may be related to \[fix\] auth middleware: honor r= redirect when already logged in by quartztester · Pull Request \#51 · YunoHost/yunohost-portal · GitHub

4. **发言者 3**（回复第 2 条）：Try in a private window or after clearing cache and see if this persists

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：La page saute automatiquement vers intégration iframe de Umap  
     
   Bonjour,  
     
   Quand j’intègre une carte umap dans une page web via une iframe, la page saute automatiquement vers la carte au chargement ou dès que je commence à défiler, au lieu de rester en haut, comme s’il y avait une ancre sur l’iframe. Ce problème est récent. J’utilise Umap sur mon site \(Wordpress\) depuis des années. Le saut se produit sur toutes mes pages.  
     
   J’ai fait le test :  
     
   sous Firefox et Chrome  
     
   dans un simple fichier HTML vide, sans WordPress  
     
   En créant une nouvelle carte  
     
   sur un autre site que j’ai aussi créé où j’utilise Umap  
     
   Le problème se produit à chaque fois.  
     
   Voici le code que j’ai utilisé pour le test :  
     
   Haut de page  
     
   Contenu long…  
     
   Avez-vous une idée pour gérer ça ?  
     
   Merci

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Haut de page  
     
   Contenu long…  
     
   Visiblement tu as posté ce que proposait une LLM. Mauvaise idée \! Problème néamoins signalé.

3. **发言者 1**（回复第 2 条）：Bonjour, je ne suis pas spécialiste de développement ni des forums \(c’est mon premier post\). J’ai essayé de comprendre et résoudre le problème avant d’écrire en utilisant les ressources à ma disposition. Pourquoi c’est une mauvaise idée ? Merci

4. **发言者 2**（回复第 3 条）：Le problème c’est d’avoir posté sans relire. Et il est écrit en ton nom : “Haut de page  
     
   Contenu long…”, ce qui semble être un copier/coller d’une LLM avec quoi on ne sait que faire.

5. **发言者 1**（回复第 4 条）：Haut de page  
     
   Contenu long…  
     
   J’avais pourtant fait un copié collé du html. J’ai pensé que vous aviez supprimé le contenu après avoir répondu vu que c’était avec une LLM, ça me semblait bizarre que ça ait disparu… Je le reposte ci-dessus si ça peut aider.

6. **发言者 1**（回复第 5 条）：Haut de page  
     
   Contenu long…  
     
   Le contenu html disparaît quand j’envoie le message… capture d’écran ci-dessous  
     
   \[图片省略\]Capture d'écran 2026-12-09 214131947×388 42.7 KB

7. **发言者 2**（回复第 6 条）：OK donc le lien est test - uMap - Online map creator , où on voit bien un truc ;-\).  
     
   Si tu cliques sur &lt;/&gt; puis colles ton html, ça devrait permettre de voir le code html en entier. Ça évite que le forum essaye d’interpréter le html.  
     
   Donc désolé pour l’accueil à propos de LLM.

8. **发言者 2**（引用未收录发言）：À lire Error in the map-embedding iframe code , c’est résolu.

9. **发言者 1**（回复第 7 条）：Merci, en effet, je n’avais pas vu l’icône pour ajouter du html la première fois :sweat\_smile:

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How do you organise your knowledge?  
     
   How do you keep track of interlinked pieces of information? I am talking about job applications, christmas gifts or upcoming deadlines.I sometimes resort to Excel, but it doesn't work that well as a database, and I end up yak-shaving too much. Gave Obsidian a shot as well, but have found that I need something that enforces more structure and can better accomodate lists.What solution have you found that work well for you?

2. **发言者 2**（回复第 1 条）：Apple Notes app for personal, markdown files stored in git for knowledge graph.

3. **发言者 3**（回复第 1 条）：Tiddlywiki. I run tiddlyserver locally and experiment with twillm for LLM integration.

4. **发言者 4**（回复第 1 条）：Obsidian is what I use for everything.    
   Obviously, if you tried it and didn't like it, I'm not trying to say you should try it again.  I've found, though, that Obsidian, whether it's with templates or plugins, is generally able to help enforce the structures I need.  It's extensible/changeable but gets out of my way like nothing else.  YMMV.

5. **发言者 5**（回复第 1 条）：There are Obsidian plugins that handle lists and structured data. You can integrate sqlite dbs with Obsidian.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is this a darktable bug? colorout not using GPU  
     
   darktable at commit bca8212, Radeon Pro 580X under rusticl, every module in the stack runs on the GPU, colorout always runs on the CPU \(including in the thumbnail pipe\) preceded by an RGB-to-Lab conversion, no OpenCL errors in the log, and the display profile, soft proofing and output profile settings made no difference.

2. **发言者 2**（回复第 1 条）：sounds like a question for 发言者 4 and/or a bug report on github with logs with -d perf -d opencl?

3. **发言者 3**（回复第 1 条）：probably little CMS enabled

4. **发言者 4**（回复第 2 条）：I don’t think so. and yes logs would be helpful.

5. **发言者 1**（回复第 1 条）：is littleCMS 2 better left off?

6. **发言者 1**（回复第 1 条）：littleCMS now turned off. problem now resolved it seems.  
     
   Thanks

7. **发言者 3**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   is littleCMS 2 better left off?  
     
   As you like :slight\_smile: But that question has been asked many times and it was clear without any logs :slight\_smile:  
     
   See the manual …

8. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   This might be a nice little clean up in the manual if my comments are not erroneous…  
     
   I understand to little about these things to properly comment. Maybe 发言者 3 could comment on the factual correctness - if correct I would be happy to have your PR \(or an issue with specific recommendations for changes\) to improve that part of the docs :-\).

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dynamicland at Eyeo \(2018\)

2. **发言者 2**（回复第 1 条）：Wish I could visit Dynamicland.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: 此文已刪除  
     
   \[引用未收录发言\]  
   :  
   :

2. **发言者 2**（回复第 1 条）：怪怪的,問題不太像是因為第二胎是女兒...

3. **发言者 2**（回复第 1 条）：\[链接隐去\] 七年前文章

4. **发言者 2**（回复第 1 条）：\[链接隐去\] 四年前推文,好像都還好啊

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想用脸埋冬天只穿裙子的美少女冻的冰凉的屁股蛋

2. **发言者 2**：热脸贴冷屁股吗

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   狠狠贴

4. **发言者 3**：说点大伙不想的\(\*´∀\`\)

5. **发言者 4**：只穿裙子不得冻拉拉尿了\(´ﾟДﾟ\`\)

6. **发言者 5**（回复第 5 条）：\[引用第 5 条\]  
     
   嚯嚯嚯，还有饮料喝的哦

7. **发言者 6**：看到这个串突然想起去年冬天走路上，在一截路灯比较暗的公园旁，我被迫看一个阿姨塞着跳蛋在街上玩露阴的惨痛记忆\( ´\_っ\`\)

8. **发言者 7**（回复第 7 条）：\[引用第 7 条\]  
     
   \( ﾟ∀。\)7

9. **发言者 6**：po，相信我，屁股这种东西只在想象和屏幕里才有魅力  
     
   \( ´\_ゝ\`\)

10. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   难道入的时候没有吗

11. **发言者 9**（回复第 10 条）：\[引用第 10 条\]  
     
   问

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wave Share Sensor V2 10 DOF  
     
   I own an Arduino UNO and wish to connect a display TFT3.5 , which I have done. And the Wave Share Sensor needs VCC, GND, SDA and SCL. The shield of the display TFT covers all pins therefore it is very hard to reach the pins. I made with jumpers taking out the covers and bending to 90 degrees but then the connections with the TFT fails. I need another way to reach the necessary pins. Is there something made by Arduino to make feasible these connections?. The ISP pins are also covered. Does someone made connections succesfully?

2. **发言者 2**（回复第 1 条）：If we're talking about an UNO R3, and it's a typical "uses most of the pins for its own purposes" display shield, you'll find that A4 \(SDA\) is already used by the shield. So you won't be able to use any I2C devices with it. Not without resorting to software I2C on one of the few pins not used by the shield, at any rate.

3. **发言者 3**（回复第 1 条）：may be worth giving more details of the project?  
     
   if it requires a  TFT with I2C interface have a look at ESP32 based CYD displays which have a ESP32 microcontroller, SD and TFT on a PCB  
     
   main problem is limited external IO but the 4inch has SPI, I2C \( if SPI or I2C is not required can be used as general purpose GPIOs\) and two \(input only\) GPIOs - see temperature-data-logger

4. **发言者 4**（回复第 1 条）：amazon.de  
       
     
       
       \[图片省略\]  
     
   KEYESTUDIO 40 Pin Screw Terminal Shield for Arduino UNO \| Prototype field can be...  
     
   KEYESTUDIO 40 Pin Screw Terminal Shield for Arduino UNO \| Prototype field can be fitted on both sides, pitch 3.5 mm, reset button, D13 LED, 75 x 63 mm, for UNO R3 and R4 : Amazon.de: Business, Industry &amp; Science  
     
       
       
       
       
     €10.44

5. **发言者 4**（回复第 3 条）：If you already have it, you might as well use it.

6. **发言者 1**（回复第 2 条）：Thank you for your reply. Yes I knew it and made a direct connection A4 to reset. But did not solved the problems to find free space for connecting 4 pins required

7. **发言者 1**（回复第 3 条）：Thank you 发言者 3 for your reply. I just want to display values of actual PITCH, ROLL, YAW and altitude provided by the Wave Share. I have an Arduino UNO R3 and wish to use it. I do not know ESP32.

8. **发言者 1**（引用未收录发言）：Thank you . I will check it.

9. **发言者 5**（引用未收录发言）：Yes. You would be able to extend the pins needed for the display, and then leave the open pins from the base level accessible.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   高收入通常對應高工時  
     
   以前待過的職場聽過很多家庭失和案例  
     
   簡言之人類很難想像別人的辛苦  
     
   通常都是既要又要  
     
   男的跟薪水比自己低很多的女的結婚  為什麼不找一樣高工時  
     
   因為要女的帶小孩照顧父母  
     
   女的跟薪水比自己高很多的男的結婚  為什麼不找一樣非高工時  
     
   因為要男的高薪  要年薪幾百萬的  
     
   這樣當然沒有交集  雙方都覺得對方虧欠自己  
     
   男的找一樣做過類似職種或同職場的高工時工作的人比較能互相理解  
     
   問題是可遇不可求  類似職種或同職場的高工時女性本來就少  
     
   而且最好要領過高薪的  
     
   才會知道高薪要付出多少代價  知道錢難賺  才不會花錢大手大腳  
     
   甚至會知道自己的配偶可能會比較早死或較容易罹患慢性病\(因為職場看很多案例\)  
     
   才會珍惜而不是一天到晚埋怨  
     
   女的也是找類似職種工時差不多的  
     
   這樣才能理解對方職涯上困境並實現真正家務分工  
     
   現代女性高學歷的很多  加上台灣長期幾十年引進家事移工  
     
   作家務會覺得浪費生命 覺得自己像傭人  這種情況要找的配偶是一起分擔家務的  
     
   那就不能找高工時但高薪的  要這種的深夜下班還做家事太狠了  
     
   如果還是要找高薪的  但又不甘願負擔全部或大部分家務  那就要請傭人跟保母  
     
   但是這樣就不能要求男方出全部家用了  自己的薪水大多都得上繳  
     
   或是只能過合乎自己收入的生活  
     
   不過這樣的話女方可能會覺得  不能同甘那幹嘛找高薪的  找一樣低薪或乾脆不要結婚  
     
   所以最後有些非高薪女性會發現  如果要追求獨立自主公平自信不淪落當傭人  
     
   不要結婚也許是最優選項  
     
   ====  
     
   這篇是我昨天寫的  本來決定不貼了  
     
   不過剛才看到這串最新的文章  覺得還是貼好了  
     
   希望能安慰一些有需要的人  
     
   不是你們或伴侶錯了  是這個社會家庭結構改變  
     
   然而卻要求身處社會中的個人要實現個人生涯成就或展現獨立自主  
     
   這是雙重困境關卡  很多人陷在其中不自知  
     
   這不是任何人的錯  是社會腳本的錯  資本主義的副作用之一

2. **发言者 2**（回复第 1 条）：愛嫌當初幹嘛還嫁？不就貪圖老公當

3. **发言者 2**（回复第 1 条）：初的高薪咩,個人選擇個人擔,妳貪他

4. **发言者 2**（回复第 1 条）：的錢,自然也要承受他的缺點或反擊,

5. **发言者 2**（回复第 1 条）：這種事都是一體兩面的,一個巴掌怕不

6. **发言者 2**（回复第 1 条）：響

7. **发言者 3**（回复第 1 条）：好棒

8. **发言者 4**（回复第 1 条）：賺錢不易 只要男方沒有不尊重女方

9. **发言者 4**（回复第 1 条）：或完全不顧小孩不關心 都還可以，女

10. **发言者 4**（回复第 1 条）：方也要體諒男方，很多事不能兼得

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：My own works and animations in Blender \(Fallout 4\)  
     
   Hey guys\! I made this topic to share with you my artworks in different social media sites. I’m really interested in animation but admittedly I’m a beginner in it still lol

2. **发言者 1**（回复第 1 条）：Animation I did :\)\)

3. **发言者 1**（回复第 2 条）：Anotha one. These are very short because they tend to mostly just help visualize what was happening in game. I play on PS4 so there’s really no option for me to use console commands to move the camera around.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Das Spielejahr 2026?  
     
   Moin. Gibt es eigentlich schon Überlegungen bzgl. „Das Spielejahr 2026“? Ist da etwas geplant? Schaue das Format sehr gerne und fand 2025 das Live-Event im XPERION sehr cool. Wurde dazu schon etwas gesagt?

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to Automatically Unblur the Japanese Sentence  
     
   \[图片省略\]image1031×505 26.9 KB  
     
   This is what it looks like after I answer the question - how do I unblur the Japanese without hovering over it? What settings do I mess with?

2. **发言者 2**（回复第 1 条）：Under settings → general -&gt;content display.  
     
   Hide Japanese set to NO  
     
   I think that should do it.  
     
   \[图片省略\]image804×435 28.1 KB

3. **发言者 1**（回复第 2 条）：Thank you, this worked perfectly\! Very much appreciated\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hi all looking for help in improving my system Atom he Nap 100 PMC20 21s  
     
   Would I be best changing speakers or changing the amp. I don’t want to change the Atom.

2. **发言者 2**（回复第 1 条）：the pmc’s like more power than the little 100 can muster i suspect.. i use atom he with NC250 with similar size transmission line speakers, which were powered by a nait 50 previously. The jump in power was extremely beneficial, so i would be looking at a nap 200 or 250.2 or DR

3. **发言者 3**（回复第 1 条）：I use PMC twenty5.21i active with my Atom HE and it’s excellent. You may be able to find a used pair of passives and then add the active bits.

4. **发言者 1**（回复第 1 条）：Thanks for the help, I was looking at the Neat Iota Alpha II but am still not sure if it’s a speaker or power thing. I have had a quick browse at the Nap 250 but at the moment I’m not sure.

5. **发言者 2**（回复第 4 条）：The speakers are too demanding of the amp.. pmc like a bit of shove to shine

6. **发言者 1**（引用未收录发言）：Thanks for your thoughts I’m looking at Nap 250.2 at the moment.

7. **发言者 4**（回复第 6 条）：\[图片省略\] 发言者 1:  
     
   I’m looking at Nap 250.2 at the moment.  
     
   I’d look at the Nap 250DR if possible, otherwise a serviced Olive or CB 250 if no budget to NC 250.  
     
   I’d list the Nap 250.2 performance to be placed low on a favorite list of all Nap 250 editions.  
     
   Just my opinion

8. **发言者 1**（回复第 1 条）：Thanks for all the help, I’ve got a bit of thinking to do. A Nap 200 has become available now I know it’s only 80w but would it be favourable over the 250.2.

9. **发言者 5**（回复第 8 条）：The 200 is actually rated at 70W, as were the early 250s until the Classic versions \(250.2 and 250DR\) arrived. I wouldn’t let that bother you though, it should still be a nice uplift over your 100. Do check the age and service history, though.

10. **发言者 6**（回复第 8 条）：I think the 250.2 is just a better amp. Worth a bit extra for one. As said, forget the watts it is about it’s quality too.  
     
   A 250, of whatever type, can form the basis of many systems from here onwards and might be the last power amp you buy. It will feed a lot of different speakers, and of course work well in classic separates set ups.  
     
   Bruce

11. **发言者 2**（引用未收录发言）：i use an HE with a NC250 and it deffo up to the challenge, the HE is very close to the NSC222

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：carseat cover  
     
   I am making a carseat cover, and looking at the instructions, I am feeling a little overwhelmed by the fact that near the end, I am supposed to pick up over 300 stitches on the sides. I am only just beginning this project, but I was wondering, could I just do 4 stitches of ribbing on each side instead of picking up all those stitches at the end? Would the result be the same? Here is an excerpt from the pattern, it is Ravelry: Little Mouse Carseat Poncho pattern by Weiyan Huang  
     
   With RS facing, pick 306 sts on each side of the border, work 2x2 rib stitch for 10 rows. Bind off.

2. **发言者 2**（引用未收录发言）：You can do that, make the car seat cover in one piece. I don’t see that there would be any shaping at the shoulders so you can knit up the front, make the hood opening and continue down the back. Use the directions for the size of the opening for the head.  
     
   I’ve had the Azel pullove on my favorites list for too long. It’s an adorable and useful top.

3. **发言者 1**（回复第 2 条）：I made several of the Azel pullover, including one for myself, but it just looked to "boxy’ on me, so I gave it to my mother-in-law. Thanks for the advice on making the carseat cover- I was getting a little ahead of myself, but it is good to know what to do when I get there. :slight\_smile:

4. **发言者 2**（回复第 3 条）：Please post a photo when you finish. This is such a good idea for children in car seats.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：征集真实的英文 Workspace。如果你曾用英文梳理需求、分析问题、撰写方案，手上也保留了项目推进过程中形成的英文资料，欢迎！！！  
     
   （不是中间商，不赚差价，不需要任何付费，不骗人，所有 token 无需自费；可以放心来！）  
     
   三个方向：  
   1.经济金融｜参与过企业融资或并购，用英文整理尽调发现、比较融资方案，并向团队解释哪种方案更合适。  
   2.商业与管理｜用英文分析过经营问题。比如，某条业务线的利润率下降。  
   3.互联网产品｜有英文需求文档。  
     
   参与时，选一个你做过的项目，再回答几个关于项目的问题。比如，一份最初的需求、一版分析底稿和一份修改后的方案，以及你的个判断怎样影响了下一步工作。  
     
   整理和填写预计需要 1.5–2 小时。每个项目 250–2,000 元，纯英文另有 100–300 元奖励。  
     
   如果这些场景让你想起了手上的某个项目，欢迎\+\[联系标识隐去\];备注：英文

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：YunoHost est au PSL XXL ce weekend 04-05/12/2026  
     
   Chers et chères camarades,  
     
   YunoHost sera représenté tout ce weekend au PSL XXL, au Carré Numérique situé au niveau -1 de la Cité des Sciences et l’Industrie à Paris.  
     
   Au programme :  
     
   un stand de 10h à 18h samedi et dimanche,  
     
   samedi à 11h, une conférence par nos amis de Parinux suivie d’un atelier d’auto-hébergement  
     
   dimanche à 11h, une conférence par votre serviteur suivie d’un second atelier d’auto-hébergement  
     
   Lors de ces ateliers vous aurez l’opportunité de configurer et repartir avec un Thinkcenter Lenovo à prix coûtant, selon les stocks restant. Sinon, amenez votre matériel \! :slight\_smile:  
     
   Programme du PSL XXL : \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Cool les militants de l’association YUNO pour la culture du Numérique :slight\_smile: .  
     
   Je me pose la question combien touches tu de personnes finalement sur un evenement comme celui-ci ? \(grande ville , espace dédié au sciences etc\)  
     
   Si d’autres,  personnes engagées, ont réalisé ce type d 'évènement sur un ville moyenne, voir petite, quels sont vos retours ? merci YO

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥肥们没有朋友，但岛上的生活连载串很好的弥补了这一点

2. **发言者 2**：我可以是你的朋友\(　ﾟ 3ﾟ\)

3. **发言者 3**：朋友，好吃\( ´ρ\`\)

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：在外地出差几个月，单位很偏僻，所以80元买了辆二手自行车\( ﾟ∀。\)  
     
   取货的时候才发现是超级老的车型，深切体会到为什么父母那一代人跨上自行车时候喜欢从后面扫来个扫堂腿了，因为自行车中间有一个超级高的梁卡着\( ﾟ∀。\)

2. **发言者 2**：咩

3. **发言者 3**：买到古董了\( ﾟ∀。\)

<!-- samples:end -->

