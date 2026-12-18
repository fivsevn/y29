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

采集时间：2026-12-18 12:49:08（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RSSHub failure in upgrade from 2026.11.15~ynh1 to 2026.12.13~ynh1 caused by insufficient RAM  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.45  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Describe your issue  
   RSSHub failure in upgrade from 2026.11.15~ynh1 to 2026.12.13~ynh1  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Looks like the server didn’t have enough free RAM when upgrading.

3. **发言者 1**（回复第 2 条）：Unfortunately after trying to free some memory I tried again and the upgrade failed again, but this time it uninstalled the app and the restore failed  
     
   \[链接隐去\]

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Signal from setter boilerplate  
     
   Godot Version  
   4.7\+  
     
   Question  
   ls there any way to reduce the boilerplate for emitting changed signals from setters?  
     
   var my\_variable:  
     set \(value\):   
       if value \!= my\_variable:  
         variable\_changed.emit\(\)  
         my\_variable = value

2. **发言者 2**（回复第 1 条）：You could use Object.\_set\(\) instead.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How many skeins of yarn  
     
   Hi everyone,  
     
   I am knitting a sweater. The pattern is called Stormcoat by MONM Knitting.  Pattern calls for WoolFolk Flecy Bulky yarn. One skein weight 100 grams and is 109 yards long For Size Medium pattern states 1100 grams of yarn are needed.  I am substituting the yarn with Malabrigo Chunky Yarn.  one skein weighs 100 grams and 100 yrds.  How many skeins of yarn do I need.  Thanks for the help

2. **发言者 2**（回复第 1 条）：Have you swatched with the yarn you wish to use?  There’s a difference in yds/gr so gauge could be an important factor.  
     
   Note:  I’m avoiding the math story problem on purpose.  On it’s face it looks pretty simple but the diffence in yds/gr could matter more than I think it should.  I suck at math anyhoo.

3. **发言者 3**（回复第 1 条）：You would need 12 skeins or about 1200 yards. Maybe add in one more skein just to be sure to have enough.  
     
   \[链接隐去\]  
     
   Great looking coat\!

4. **发言者 1**（回复第 3 条）：Thank you. I wasn’t quite sure.

5. **发言者 1**（回复第 3 条）：Do you think that the Malabrigo yarn is a good substitute ?

6. **发言者 1**（回复第 2 条）：Thanks for the tip. I haven’t ordered the yarn yet, so I haven’t swatched the yarn. The pattern states you can use any bulky or super bulky yarn, but it reminds you to check the gauge and needle size.

7. **发言者 1**（引用未收录发言）：Thank you I’m going to save this email so I can figure the math out myself

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：:bulb: Gute Idee — Schlechte Idee  
     
   Es ist mal wieder Zeit für…  
     
   Gute Idee… Schlechte Idee\!  
   Die Regeln sind simpel:  
     
   Es wechseln sich immer jeweils eine gute Idee und eine schlechte Idee ab.  
     
   Die Ideen müssen nicht zwangsweise Paare bilden wie bei den Animaniacs oben \(dürfen es aber\) und jeder und jede darf jederzeit eine weitere Idee posten.  
     
   Alles ist erlaubt: Lustig, traurig, albern, ernst, alltäglich, gern auch aus dem eigenen Leben…  
     
   :bulb:  Gute Idee  
     
   Sich im Winter an einem knisternden Kaminfeuer wärmen. :beancomfy: :fire:

2. **发言者 2**（回复第 1 条）：Schlechte Idee  
     
   Sich im Winter in einem knisternden Kaminfeuer wärmen.  :beanderp: :fire:

3. **发言者 3**（回复第 1 条）：:bulb: Gute Idee  
     
   Jetzt dann bei Nerds an Herds einschalten :brillenbohne: :cook:

4. **发言者 4**（回复第 3 条）：Schlechte Idee  
     
   Sahne so lange schlagen, bis sie ungewollt zu Butter wird. :cluelesseddy:  
     
   \(Edit: Kann ja keiner wissen\)

5. **发言者 5**（回复第 1 条）：:bulb: Gute Idee  
     
   Warnschilder beachten\! :warning:

6. **发言者 6**（回复第 5 条）：Schlechte Idee  
     
   Warnschilder klauen\!

7. **发言者 7**（回复第 1 条）：Gute Idee  
     
   Warnschilder verändern und neu aufstellen :beanevil:

8. **发言者 8**（回复第 1 条）：Schlechte Idee  
     
   auf die „Guten Ideen“ von 发言者 7 hören :beansmirk:

9. **发言者 3**（回复第 1 条）：:bulb: Gute Idee  
     
   In einer Kochsendung Salz zur Verfügung stellen :safetyfirst:

10. **发言者 7**（回复第 9 条）：Schlechte Idee  
     
   In einer Kochsendung Salz mit Zucker austauschen

11. **发言者 9**（回复第 1 条）：Gute Idee  
     
   Für die Weihnachtsfeier nächste Woche Wham\! auf die Playlist packen.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How do you find purpose in work you're increasingly removed from?  
     
   To what extent can an individual yield purpose from a process if, at each step, they themselves become one more removed than at the last? To feel purpose at all from participation in a process requires being involved in it to some degree, even if only as an outside observer whose input is valued. Maybe the value is self-referential: the participant feels part of the process even when, objectively, they are not. Perhaps the delusion itself is enough to satisfy the self in its efforts.Consider, though, that we are not delusional, and that we are so far removed from the process that it is objectively impossible to assert any position as just. What then is the point? To me, it all feels like noise: an inevitable system operating simultaneously across a near-infinite number of scales. The self, its identity vanished, persists only as an unyielding participant in a system of noise. Who then is it all for?

2. **发言者 2**（回复第 1 条）：One option is that you don’t. You accept that you’re going through the motions in exchange for some form of compensation to live and find meaning elsewhere, family, loved ones, high social value low economic value work outside of day job, etc.\(n=1, ymmv\)

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Delayed shipment  
     
   Hi\!  
     
   I placed an order on December 7 with UPS Express Saver shipping to Finland, and the status is still showing as Unfulfilled.  
     
   I submitted a support request \(ID: 366146\) and haven't received a reply yet. Could a moderator please help escalate my ticket or check if one of the items in my bundle is holding up the shipment? I'm hoping to receive it in time for my Christmas break.  
     
   Thank you so much for your help\!

2. **发言者 2**（回复第 1 条）：Hi 发言者 1. Thanks for your order.  
     
   I confirm that your request was received. A member of our customer service team will respond as soon as possible.

3. **发言者 1**（回复第 2 条）：Thank you so much for your fast reply

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New awakening from Classical music  
     
   I enjoy listening to most types of music, including some classical, and I have a small but interesting CD collection. As I have recently upgraded my music system, I thought I would treat myself to a high-quality record \(vinyl. I bought a copy of a work I know well to put it to the test. Vivaldi The Four Seasons. It is from the Decca  All-Analogue Vinyl series, 180g. I was hoping it would sound good, but my God, I wasn’t expecting it to sound this good. I don’t think I can really find the exact words to describe how it made me feel.

2. **发言者 2**（回复第 1 条）：So many stunning recordings of Vivaldi’s wondrous opus. A list of my favourites can be provided if you are interested.  
     
   Many of us love it and have favourites if you’re wanting recommendations.

3. **发言者 1**（回复第 2 条）：Yes, I am always interested in recommendations, especially classical music and jazz. Both are genres I know little about. I do have a Naxos CD, “The Best of Vivaldi”, which I always enjoy listening to.

4. **发言者 2**（回复第 3 条）：Here are 3. The 2 ASM versions are quite different and the Gil Shaham version with the Orpheus is very powerful.  
     
   I have several more on Vinyl, but my personal favourite is the ASM recording with HvK and the Vienna Philharmonic \( the middle one below\) on Vinyl.  
     
   \[图片省略\]IMG\_24771640×564 207 KB  
     
   Happy listening.

5. **发言者 1**（回复第 4 条）：How many copies of The Four Seasons do you have?

6. **发言者 2**（回复第 5 条）：On vinyl and CD, 6 I think…:face\_with\_peeking\_eye:

7. **发言者 3**（回复第 1 条）：This is still a classic recording -  
     
   \[图片省略\]image889×891 86.8 KB  
     
   This from Rachel Podger is also excellent  
     
   \[图片省略\]image887×889 214 KB  
     
   It’s interesting to hear several excellent performances then you can decide which are your favourites.  
     
   There are so many recordings of this work.

8. **发言者 2**（回复第 1 条）：Nigel Kennedy’s was my first too.  
     
   Still enjoy listening to it.

9. **发言者 4**（回复第 1 条）：\[图片省略\]IMG\_0433299×300 8.68 KB

10. **发言者 5**（回复第 1 条）：I think that given your turntable and phono stage combo you shouldn’t be at all surprised :smiley:

11. **发言者 4**（回复第 1 条）：Also this on vinyl:  
     
   \[图片省略\]image297×300 10.7 KB

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What of your Journey in Japanese?  
     
   It’s been a long time, since the Pagodas, Temples, Shrines and Kimono’s, captivated my mind. Those days have long gone and replaced, is a much more realistic understanding of Japan and the monotony of pile driving, cram, cram, cram, Japanese until it’s no longer a matter of possibility, whether I get it right or not. I can be listening to a collative learning analysis on Kubrick and score  100%. The amount of pile driving has far outweighed the magical, narrow minded, pearly eyed place that I started out at. Perhaps that is also part of the journey, that’s what it means to grow up right?

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：So long, Lee Majors  
     
   ref:  \[链接隐去\]  
     
   Just found out that Lee Majors passed away yesterday.  Wow; lost another one of the icons I enjoyed watching as a kid.  
     
   Anyway, so long, Lee and a quick jump to your next adventure.  
     
   \[图片省略\]So\_long\_Lee2400×1780 378 KB

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Former VirtualBox Developers Looking At Creating A Fork

2. **发言者 2**（回复第 1 条）：This is fantastic. While KVM and QEMU might be better for some workloads, Virtualbox solves a lot of problems for emulating older systems and that allows us to engage in retro computing. In some cases, QEMU might be better for this, but the ease of using Virtualbox is a big win over QEMU for some people. Having options is great, I'd love to see Virtualbox continue to live in some manner.

3. **发言者 3**（回复第 1 条）：Why would a company prefer firing long-time employees with extensive programming expertise? Why is it "better" to fire them than to move them to other projects? This is not the first time, nor is it the first company to do something like this. What's the rationale?

4. **发言者 4**（引用未收录发言）：And both are still let go; usually with no reason... always for a bad reason.   
   One of them occasionally skims the first page or two of 某社区.

5. **发言者 5**（回复第 3 条）：Oracle is not hiring, believe they are firing to pay for their investments and debt.

6. **发言者 6**（回复第 3 条）：My guess would be a naïve/shortsighted attempt at reducing labor costs. New devs are thought \(without considering training, etc\) to be cheaper than older/experienced devs who may have been around long enough to have had raises.   
     
   Oracle is a lawn mower though, so who knows if even that much thought went into it.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Multiple distinct values are translated in the same way in Korean translation of iD tagging schema  
     
   Thanks for all help with translating iD tagging schema\!  
     
   But there is certain problem: some distinct values got the same translation. This is triggering iD bug that can lead to data silently changing itself in iD  
     
   Handling of translations broken in such way should be fixed in iD/iD tagging schema so it does not trigger it, but translations also need to be fixed.  
     
   It looks like following are affected:  
     
   Both bath:type=hot\_spring and bath:type=onsen got label ‘온천’  
     
   Both building=shed and building=hut got label ‘오두막’  
     
   Both building=shed and building=cabin got label ‘오두막’  
     
   Both craft=watchmaker and craft=clockmaker got label ‘시계 제작소’  
     
   Both craft=floorer and craft=parquet\_layer got label ‘바닥시공소’  
     
   Both crop=beet and crop=sugar\_beet got label ‘사탕무’  
     
   Both nudism=designated and nudism=yes got label ‘허용됨’  
     
   Both office=charity and office=courier got label ‘자선 단체 사무소’  
     
   help in fixing those would be welcome\! Note that I am not Korean speaker so I will not make edit to translations by myself.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：大家有这样的感觉吗

2. **发言者 2**：为什么不能直接用 codex

3. **发言者 3**：因为 codex 和 gpt 有一个神秘的原生压缩功能

4. **发言者 1**：发言者 2 rewind 太好用了，codex 上好像还没有官方的吧

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I decided post my animation  
     
   Continuing the discussion from Having Problem creating a Trail Effect:  
     
   F1 Car running with Geometry Nodes Trail Effect Made in Blender  
     
       
     
   \[图片省略\]image1919×1070 910 KB  
     
   I want a feedback, where to improve, etc.  
     
   Cheers,  
     
   发言者 1

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：今日听朋友激情吐槽他呗=被ai忽悠瘸的老板  
     
   以下发生在他老板和客服对接需求的过程中  
     
   客服：\(｀･ω･\)亲您的工作痛点是什么  
     
   老板：\( \`д´\)σ我们批量发快递太费劲了  
     
   （此处朋友补充：就是物理意义上的打包发快递\( ´ー\`\)）  
     
   客服：……  
     
   客服：\( ﾟ∀。\)？  
     
   客服：⁽ ˆ꒳ˆ⁾亲物理层面问题我们解决不了呢  
     
   老板：\(╬ \`д´\)σ你们怎么这都解决不了balabala  
     
   听完的肥：\( ﾟ∀。\)7"

2. **发言者 1**：\|ー\` \)怎么错字没删掉

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Emails blocked from sending due to ports being blocked  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.43  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Describe your issue  
   I tried to send an email after months of sending and receiving without issue. On the 10th December, I noticed in the diagnosis panel that emails are not being sent due to port 25 being closed. I have contacted my VPS provider and they have assured me that port 25 is open on their end.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   What VPS are you using?  
     
   It’s one provided by IONOS

3. **发言者 2**（回复第 2 条）：What’s the output of yunohost tools regen-conf --dry-run --with-diff

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\] 美國青少年犯罪，都不用馬賽克，反觀台觀  
     
   華裔廚師梁傑財命案  
   那幾個青少年  
   都被新聞媒體登出來  
   都不用馬賽克  
   反觀台灣  
   不光是成年人馬賽克  
   青少年更是馬賽克  
     
   台灣是不是太保護犯罪的人呢  
     
   最好笑的是  
   台灣新聞媒體  
   告訴大家要留意這個人  
   然後打馬賽克  
   是要怎麼留意  
   笑死~~~~~~~~~~~~~~~~~~~~~~~

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Need help with a animation player bug on mobile  
     
   Godot Version  
   “Godot 4.8 Stable Oficial, android”  
     
   Question  
   Well I was working in a proyect and i was going to use animationplayer but for a reason the options by the right side of the tracks dont react when i press them, i was to think that was a script problem bc the parent was a tool script but it wasnt, then i looked for my other proyect in the current version and tried pressing that options and didnt work, so for clarifying im asking if this is a bug of the version or is a setting i put \(thing that i dont think is bc i tried the proyect and editor settings related to touch pad and didnt work too\)  
     
   \(the buttons are in the image for more reference\)  
     
   \[图片省略\]1000419573270×241 15.1 KB

2. **发言者 2**（回复第 1 条）：Looks like a bug. Please open an issue in the issue tracker if you can’t find one already referencing the problem.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help with Flax Sweater  
     
   I am working on the Flax Worsted pattern by Tin Can Knits.  I am up to the short rows section and I am confused.  Here is how it reads:  
     
   Marker set-up:\[knit to marker, SM\] 3 times, k 46 , place CB marker, stop  
     
   While working the short row section, slip all raglan markers as you come to them.  
     
   Short row 1 \(RS\):k 66 , turn work  
     
   Short row 2 \(WS\):double the stitch, purl to CB, SM, p 66 , turn work  
     
   I am confused by the word “stop”.  I don’t understand what happens after I knit 46 stitches, place the CB marker and stop.  Where do I pick up to knit the next 66 stitches?

2. **发言者 1**（引用未收录发言）：Thanks\! I thought that was what it meant but I wasn’t sure. It was also confusing to me that the CB marker was 46 stitches in but then you do 66 stitches.

3. **发言者 2**（回复第 2 条）：Have fun knitting this sweater. I’ve made a couple in different sizes and loved the results.

4. **发言者 3**（回复第 2 条）：Yes, that’s a bit confusing, but then after you turn, you’ll work to 66 stitches past the CB marker, so your short row turns will be balanced.  They often go past the raglan markers and into the sleeve sections, and sometimes a bit into the fronts.  This is all to raise the back neck so the shoulders will fit properly.

5. **发言者 1**（回复第 4 条）：Thank you.  That answers the other question I had\!

6. **发言者 4**（回复第 1 条）：There several excellent tutorials on 某社区 for the flax sweater.  iKnits and Simply in Stitches have good videos on it.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[求助\]先生要買車，岳父母要贊助但他拒絕  
     
   先說一下背景，我先生是醫師，收入算穩定，這是他要買的第一台車，預算大概抓 100～  
   120 萬。我本身有駕照但平常不太敢開車，所以這台車基本上就是他自己開、我們家一起  
   用。  
     
   一開始我爸媽看他要買車，主動說要出錢當嫁妝贊助，也請我弟幫忙去詢價、給建議。我  
   爸媽有先講明指定不要紅色\(因為一些信仰因素\)，也不要旅行車；我自己則是比較喜歡某  
   牌的休旅車。  
   但整個過程我先生一直很排斥，覺得他自己出錢就好，不用我爸媽出、也不用聽別人的。  
   他原本喜歡某牌的紅色休旅，因為我爸媽說不要紅色只好作罷；他也比較喜歡某牌的旅行  
   車，但後來我們還是選了我比較喜歡的那款休旅車。  
     
   中間我弟幫我爸媽出主意，包括買什麼款式、配什麼配備、什麼時候買最划算，我弟態度  
   滿強勢的，覺得這是爸媽交代他做的事，所以大家應該要聽他的。結果我先生就很不爽，  
   覺得我們完全不尊重他，這台車明明是他要開的，卻好像什麼都沒決定到。  
     
   後來我先生跟我弟大吵一架，關係鬧得很僵。我弟覺得自己沒做錯什麼，雖然我爸媽有叫  
   我弟要跟我先生道歉，但氣氛還是很差。  
     
   吵架之後，我弟有一些需求，像是請我先生（醫師）幫忙拿藥、想來我們家借宿，或是請  
   他去好市多順便幫忙買東西，我先生全部都拒絕了。  
     
   老實說，我們跟家人的衝突都是從這次吵架之後才開始的。我站在中間滿難做的，一方面  
   覺得我爸媽跟弟弟也是好意想幫忙出錢、出主意，覺得我先生怎麼都不能讓步、硬要跟大  
   家唱反調；但另一方面也知道先生確實是車主跟出錢主力，現在家裡氣氛變這樣，我也不  
   知道該怎麼拿捏，想問問大家的想法跟建議。  
     
   是否同意記者抄文：NO

2. **发言者 2**（回复第 1 条）：請你們家人尊重他本人的想法，就這樣而已

3. **发言者 2**（回复第 1 条）：版上眾多媳婦最討厭的事情之一就是公婆的好意

4. **发言者 2**（回复第 1 条）：比如說夫妻買房，公婆贊助同時發表買房建議

5. **发言者 3**（回复第 1 条）：人家要買車 關妳爸媽弟弟什麼事啊 又不是買不起 湊

6. **发言者 3**（回复第 1 条）：什麼熱鬧

7. **发言者 3**（回复第 1 条）：你爸媽要出錢 買他們自己的 你老公自己出錢想買什麼

8. **发言者 3**（回复第 1 条）：車還要被娘家人干涉很好笑啊

9. **发言者 4**（回复第 1 条）：先生自己全出，其他人閉嘴，結案。

10. **发言者 4**（回复第 1 条）：自己要開的車還為何要迎合別人的喜好？人生有必要這

11. **发言者 4**（回复第 1 条）：麼痛苦嗎…其他人為何要去控制你先生在用的東西。

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Clackinator – Mechanical keyboard sounds for Mac  
     
   There was another keyboard noise tool, but it was paid. There was another that was free, but it was huge. It was over 300 megabytes. And I was like, why the hell is a noise making tool over 300 megabytes?So I had GPT write code for a noise making tool. And since I had an App Store license, I figured I'd put it on the App Store as well, so that others could use it for free.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Arduino Mega 2560 doesn't change direction of my motors in my 3D printer  
     
   Hello,  
     
   I am a new PhD student and I inherited a 3D printer from a former student who designed it many years ago. It is controlled by Arduino Mega 2560. There are different stepper motors connected to this microcontroller all work fine except for one direction where he had to use two stepper motors as it is too heavy to be handled by one. He connected two Wantai DQ542MA drivers each of which drives a OpenBuilds MT-2315HS300AW-OB. Both drivers have joined and outputted one wire for the controller. The wiring is the same as other drivers and as I said they all work fine, but these two cannot change direction when asked to. The interesting thing is when I change direction, sometimes one of them changes but the other one doesn't, sometimes neither changes and sometimes both change. I checked driver and motor functionality and both seem to work fine. Can you please help me solve this issue? Thank you

2. **发言者 2**（回复第 1 条）：Without seeing the sketch, a schematic, and the wiring it's going to be near impossible to help, don't you think?

3. **发言者 1**（回复第 2 条）：I'm sorry. I uploaded an image of the wiring. Please tell me if I should upload anything else.  
     
   \[图片省略\]image967×936 205 KB

4. **发言者 2**（回复第 3 条）："Anything else?" The sketch, a schematic and I should have specified "clear, large, well lit, in focus photos" of the actual wiring. Not some Wokwi or Fritzing of what you think you've done, but photos of what was actually done.

5. **发言者 3**（回复第 1 条）：Will the motors change direction properly if they are disconnected from the printer, so that there is no load on the motor?

6. **发言者 3**（回复第 1 条）：Any binding or tightness in the mechanical parts of the printer?

7. **发言者 1**（回复第 6 条）：both motors are disconnected now. nothing is preventing them from rotating freely.

8. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I inherited this printer from a former PhD student,  
     
   \[图片省略\] 发言者 1:  
     
   The direction problem is intermittent. Sometimes both motors reverse correctly, sometimes only one reverses, and sometimes neither reverses.  
     
   Do you know if everything worked properly in the past or is this a new problem?  
     
   Were there any changes to the  hardware?

9. **发言者 4**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   That's why I think wiring is loose.  
     
   I think you have the correct diagnosis. :\+1:

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help on identifying a suitable Linn Streamer for a friend  
     
   Apologies going outside the Naim world.  I have a friend with a 25-30 year old all Linn setup, with LP12, a radio, CD player, and amps with cards in to go active.  He doesn’t know models, but recalls each box was around £2k at the time.  
     
   He now wants a streamer to replace the radio in his rack \(which is full\).  I’d guess that he would be looking at a £4-5k streamer, but not having any ideas about Linn, I was hoping someone can give me a pointer of a couple of models that may suit?  It would need to be suitable for modern day streaming of 24bit with Spotify/Tidal support, and Apple Play 2 as a bonus.  
     
   He will then go to  dealer, but would be good to have some knowledge beforehand.  Oh, and yes, his kit will need to be serviced, but for now it’s functionality that he wants  
     
   Thank You

2. **发言者 2**（回复第 1 条）：The most economical is the Linn Selekt DSM Classic Hub with Standard DAC \(Free upgrade to Katalyst DAC, ‘saving’ £1300, if ordered before 5th Jan\).  
     
   Unfortunately that comes in at £6,330.  
     
   G

3. **发言者 1**（引用未收录发言）：Certainly initially, let’s say just Linn.  A Dealer visit will be on the cards  
     
   Thanks 发言者 2 is there a model below the Linn Selekt DSM Classic Hub?

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   24bit with Spotify  
     
   Linn only support Spotify 320bps currently with no date in sight so far.

5. **发言者 1**（回复第 4 条）：That’s good to know, thanks.  He currently uses Spotify lossless, so that will be a dealer question for him.  I assume you can get around that with apple airplay

6. **发言者 2**（回复第 3 条）：Yes, sorry. The Magik DSM 5 comes in at £4,300.  
     
   G

7. **发言者 4**（回复第 5 条）：Apple Airplay 2 is not lossless unfortunately. Well, not bit-perfect anyway. It would save a lot of hassle if it were.

8. **发言者 5**（回复第 5 条）：Linn have committed to introducing Spotify Lossless for their more recent streamers including Selekt, but have not committed to a date.  They are currently suggesting a workaround using a WiiM streamer.  Details are on their website.  
     
   Roger

9. **发言者 6**（回复第 1 条）：One advantage of the Linn route is their inbuilt space optimisation. If his/her speakers ‘do’ bass, then implementing this feature is a tremendous asset to clear and dynamic sound. In truth, I can now ‘hear’ the room in other peoples’ houses even with relatively bass shy speakers.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A question about the 練習問題 「せわしないを送っているので余裕がありません。」  
     
   I’ve never seen an i-adjective \(or any adjective I guess\) take the particle “wo” like this before. Is that normal? Why does it happen?

2. **发言者 1**（引用未收录发言）：whats wrong with you

3. **发言者 2**（回复第 1 条）：My impression is that this sentence is just plain grammatically incorrect and instead should be something like  
     
   せわしない日々を送っているので余裕がありません。

4. **发言者 1**（回复第 3 条）：thanks, you must be right. Its a sign of how much I trust 某社区 that I thought it was a new grammar point, haha\!  
     
   edited to add, the staff fixed the sentence now :slight\_smile:

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Highland Cow  
     
   My niece has become quite obsessed with highland cows. I decided I needed to paint something fast and fun today, so why not a highland cow?  I found a watercolor picture of a cow but decided to use acrylics and ink instead. It is a small painting, 6x6. It isn’t really a Christmas present, just something I thought she would like.  
     
   \[图片省略\]20261217\_1634201920×2560 1.07 MB

2. **发言者 2**（回复第 1 条）：Loving that expression\!

3. **发言者 3**（回复第 1 条）：Wow\! Excellent job\!

4. **发言者 4**（回复第 1 条）：Linda, I :heart\_eyes: this \!\!\!

5. **发言者 1**（回复第 1 条）：Thanks, friends\! My niece recently spent a day with a highland cow. She is excited to get the picture. I ordered a frame that is coming on Sunday.  
     
   Here is “her cow”.  
     
   \[图片省略\]935310107\_29699162893012250\_6459314650467101851\_n1536×2048 455 KB

6. **发言者 5**（回复第 1 条）：This is adorable :heart\_eyes:

7. **发言者 6**（回复第 1 条）：You’ve captured the charm of these cute beasties\!

8. **发言者 7**（回复第 1 条）：There is a herd of them on our way to the countryside, they are so freaking gorgeous\! This one looks ready for smootchies, too cute :face\_blowing\_a\_kiss:

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Magnolia, a free post-quantum CA operated in Europe

2. **发言者 2**（回复第 1 条）：Wow, shut up and take my money :\)

3. **发言者 3**（回复第 1 条）：This is cool, it's the nichiest of niches but fingers crossed they do certs for onion services too.

4. **发言者 4**（回复第 3 条）：\[Ben Cartwright-Cox wrote\]\(\[链接隐去\]  
     
   &gt; We almost certainly wont ship this to start with, but it's possible later on, Tor has a number of PQ concerns as it stands regardless, so work should probably happen there first :\)

5. **发言者 5**（回复第 1 条）：&gt; We need to transition to post-quantum algorithms, and we need to do so way faster than we anticipated following drastic progress in cryptanalysis of classical asymmetric cryptography.  
     
   This is a non sequitur. Why do we need to transition specifically to PQC?

6. **发言者 6**（回复第 5 条）：We don't. But some people also think quantum is really honestly definitely finally for sure gonna happen in a decade now.

7. **发言者 7**（回复第 1 条）：This is cool, even if \[botany nerds will find the name weird because Magnoliaceaes do not naturally occur in Europe\]\(\[链接隐去\]

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Multiple distinct values are translated in the same way in Estonian translation of iD tagging schema  
     
   Thanks for all help with translating iD tagging schema\!  
     
   But there is certain problem: some distinct values got the same translation. This is triggering iD bug that can lead to data silently changing itself in iD  
     
   Handling of translations broken in such way should be fixed in iD/iD tagging schema so it does not trigger it, but translations also need to be fixed.  
     
   It looks like following are affected:  
     
   Both craft=carpenter and craft=joiner got label ‘Tisler’  
     
   Both craft=watchmaker and craft=clockmaker got label ‘Kellassepp’  
     
   Both parking=street\_side and parking=lane got label ‘Teeäärne parkimisrada mõlemal pool’  
     
   help in fixing those would be welcome\! Note that I am not Estonian speaker so I will not make edit to translations by myself.  
     
   And yes, differences here are often subtle and tricky and very hard to express. I am looking at cuisine=noodle and cuisine=pasta reported for Polish and I have zero good ideas.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：发个自己做的个人项目：Melofly（乐飞）。  
     
   官网：\[链接隐去\]  
     
   \#\# 为什么做  
     
   平时听歌挺碎的：电脑上存了一堆本地音乐，出门用手机又得倒腾；试过几个播放器，要么界面太花，要么功能太杂。后来干脆自己动手做了一个：浏览器打开就能听，桌面端把家里的曲库带出来，手机、电脑用同一个网址。  
     
   \#\# 现在能干嘛  
     
   - 搜歌即听：输入歌名或歌手，点一下就播  
   - 封面态播放页：歌词浮在封面上，手机上左滑展开  
   - 我的音乐：家里的 Windows 电脑开着桌面端，就能把本地曲库共享给同一账号下的其他设备随身听  
   - 好友分享：好歌分享给好友，随时可以撤销  
   - 主题：深色 4 套、浅色 4 套，共 8 套配色，一键切换  
   - 多端：网页版免安装，手机电脑自动适配；另有 Windows 桌面端（v1.4.6）和安卓 App（v1.4.4，arm64），官网可以直接下载  
     
   \#\# 截图  
     
    \[链接隐去\]   
      
    \[链接隐去\]   
       
    \[链接隐去\]   
     
   \#\# 现状和限制  
     
   - 目前是邀请制体验，账号需要人工开通。想试用的朋友可以发邮件到 \[联系方式隐去\] 联系开通，官网首页也能扫码或点“打开乐飞”看入口  
   - 个人项目，不收费，也不放广告；只邀请制小范围使用  
   - 一个人维护，界面和兼容性都还在打磨，用着别扭的地方欢迎直接说  
     
   \#\# 想听听大家的  
     
   主要是想听吐槽：配色、排版、操作路径、手机上的体验，哪里不顺手都可以讲。也欢迎聊聊你平时在用什么播放器、最缺什么功能。

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for volunteers to beta-test a rigging add-on  
     
   I’m developing riggin\+, a Blender add-on for character rigging, animation controls, and game export. I’m looking for 5–10 volunteer testers to try the beta and give honest feedback.  
     
   This is an unpaid volunteer test. As a thank-you, everyone who completes the test will receive a free copy of the full release when it launches.

2. **发言者 2**（回复第 1 条）：Hello and welcome to the forum. Is it AI enhanced rigging or something more sophisticated than this?

3. **发言者 1**（回复第 2 条）：It’s not AI-based. It is a template-based Blender rigging toolkit with IK/FK controls, weight tools, retargeting, and game export.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：分享图片

2. **发言者 2**：\(\|\|\|ﾟДﾟ\)

3. **发言者 3**：真你妈变态

4. **发言者 4**：牛蛙应该算是改良品种蟾蜍\( ﾟ∀。\)蟾蜍不是有毒吗

5. **发言者 5**（回复第 4 条）：\[引用第 4 条\]  
     
   牛蛙并不是驯化物种啊\( ﾟ∀。\)  
     
   它的中文正式名是美洲牛蛙，原产北美，和蟾蜍没有关系，也并没有毒，有毒怎么吃啊\( ﾟ∀。\)

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 結婚的好處?  
     
   這版之前也討論過單身壽命了  
     
   類似的調查 各國其實調查過多次了  
   結論也大都是結婚會比單身活得久  
   只是到底可以多活幾年數據有些落差  
     
   至於原因是什麼，其實你自己動腦想想也會知道的

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 分享婚姻中的鬼故事  
     
   先祝您手續順利  
   可以順利和平的分開  
   —  
     
   看完文章其實有一種奇怪違和的感覺  
   為什麼先生會不想離？  
   按照版主給的資訊  
   \*他根本不愛也不關心你這邊確定（無性\+生病事件還有日常相處）  
   \*看起來也沒有很疼小孩（湯姆熊事件直接丟包）  
   對他來說，有什麼理由堅持著不離？按照文章資訊換作任何人都會開開心心的簽字恢復單  
   身吧。  
   反正本來就不愛，不是剛好擺脫嗎...  
     
   是否是經濟或是什麼其他財產、人生規劃或是其他的考量嗎？還是可以補充更多先生的資  
   訊（他的付出、優點和他不願意離的原因），相信他不是一無是處吧？不然怎麼可以撐快  
   15年的...

2. **发言者 2**（回复第 1 条）：1.自己過不如意也要拖對方下水2.想從對方拿好處再離

3. **发言者 2**（回复第 1 条）：3.為了社會觀感或會影響到工作而不離

4. **发言者 3**（回复第 1 条）：很多假面夫妻啦  為了五子登科  尤其是堅持生男的

5. **发言者 3**（回复第 1 条）：我有同學甚至說生女的沒生到兒子很丟臉

6. **发言者 3**（回复第 1 条）：還直說"覺得輸給別人" 這世上勢利眼很多的

7. **发言者 3**（回复第 1 条）：我以前跟你一樣會問這種問題  為什麼父母沒愛了還不

8. **发言者 3**（回复第 1 条）：離  後來諮商\+上網問鄉民才搞懂\(結果被當成在抱怨\)

9. **发言者 3**（回复第 1 条）：有些人從一開始結婚就是功利主義 只想找到方便自己

10. **发言者 3**（回复第 1 条）：五子登科或證明自己是人上人用的 沒有什麼真愛啦

11. **发言者 4**（回复第 1 条）：發現對象很好用就騙結婚\+1，對方發現不對勁也拖著不

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: OrnitoRank – Deterministic GEO/SEO CI gate and 10,344-domain study

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OPTA watchdog reset expansion modules  
     
   Hi all,  
     
   Has anyone figured out how to reset the expansion output \(AFX00007,AFX00007 etc.\) state to OFF during a watchdog reset? Without cutting the \+24V to the expansion etc.  
     
   It's hard for me to believe this case was not taken in to account when designing the device.  
     
   Apparently Claude finds the function in the Blueprint library:  
     
   Analog expansion: setTimeoutForDefaultValues\(ms\) plus setDefaultPinVoltage\(\) / setDefaultDac\(\) / setDefaultPwm\(\). This is documented in the release notes.  
     
   Digital expansion: DigitalExpansion::setDefault\(controller, device, bitmask, timeout\). The function exists in the library, but what the expansion does when the timeout runs out isn't documented.  
     
   In both cases it's off by default.  
     
   Thanks a lot\!  
     
   Best,  
     
   Jeppe

2. **发言者 1**（引用未收录发言）：Hi 某参与者.  
     
   Thank you very much. This was the exact worst case scenario I wanted to avoid. I will try to implement it in my PLC program and update here if I find anything of interest to the community.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DAC output too high for Nait 2  
     
   Hi\! My dear old Nait 2 is back from service and I was curious to see how it would work in my main system, currently consisting of an Auralic Aries streaming bridge, a Denafrips Ares 2 DAC and Neat Iota  Xplorers. The Nait 2 replaces a SuperUniti and is as entertaining as ever, but there seems to be a severe gain mismatch. I have practically no useful range of volume control.  
     
   Nait 2 line inputs are labeled 75mV, DAC output level is 2.2V via RCA, and double that via XLR.  
     
   Impedance matching seems to be fine. Input impedance on the Naits line inputs is 47 kOhms, DAC output is 1.2 kOhms, via RCA, and double that via XLR.  
     
   Is there a way to attenuate the signal from the DAC before it reaches the Nait without degrading sound?  
     
   Thanks\!

2. **发言者 2**（回复第 1 条）：Look at Russ Andrews cables with built-in attenuation or Rothwell RCA attenuators. I am using a Russ Andrews DIN cable, but I think they also have RCA variants.

3. **发言者 3**（回复第 1 条）：The Nait 2 has such high gain to begin with that you really need to match it carefully with any line source you’ll be using.  I’m presently using mine with a first generation PS Audio Digital Link dac, and it starts getting loud after 9 AM on the Nait 2’s volume knob.  Best of luck\! :\+1:

4. **发言者 4**（回复第 1 条）：Naim pre-amps were designed to take up to 7V before overload, so 2.2V should be fine \(IIRC Naim players spec at 2.1V\). Of course, with modern “loud” mastering you’ll have a smaller practical range on the volume control, but any attenuation is usually a performance compromise.

5. **发言者 1**（回复第 1 条）：Thanks everyone\! The thing is, I can barely reach 7:30 before it gets too loud. Soft listening is almost impossible, volume adjustments have to be made in fractions of millimeters. I looked up the Rothwell attenuators, at € 75 shipped they are not exactly free but worth a try.

6. **发言者 5**（回复第 1 条）：It was for this very reason I gave up on a Nait 2, superb with vinyl, but with anything else above 7.30 no go.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1 year streak  
     
   This topic exists purely for bragging, and if it gets deleted I will understand.  
     
   After getting sick last year and losing the streak I had at the time, today I have reached 1 year of uninterrupted 某社区 studying. Almost exactly a week after I took the JLPT, too.  
     
   I’m not going to stop, I just really wanted to tell people.

2. **发言者 2**（回复第 1 条）：I’m at 350 days. 某社区 has been a huge help, getting me through the JLPT N3. Next year, the N2\!

3. **发言者 3**（回复第 1 条）：Congrats you deserve to brag about it and well done bouncing back after your illness :flexed\_biceps:  
     
   Slowly getting there myself with 236 days streak.

4. **发言者 4**（回复第 1 条）：I agree. Brag away\! Congrats\!

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：darktable windows insider program 12/13/26  
     
   Here’s the link to the latest weekly build of darktable 5.7, \[链接隐去\]  The list of latest changes is at Comparing e577330ea3…932be3daa0 darktable-org/darktable · GitHub

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any interest in a Gilmore Girls swap?  
     
   Hi Friends\!  
     
   I am getting to the end of a binge watch of Gilmore Girls and thought I would gauge interest to see if anyone would want to join in on a themed swap? This show is constantly playing for me- as soon as it ends, episode one is restarted.  
     
   I would love to receive some Stars Hollow goodies and I would be willing to organize. I would think we would want to start this after the holidays, just to let the craziness die down a bit and maybe have it as a swap with multiple items?  
     
   Let me know\!

2. **发言者 2**（回复第 1 条）：\[某参与者\] - tagging you for this one\!

3. **发言者 3**（回复第 1 条）：Love Gilmore Girls. And yes\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mojo v1.3.0

2. **发言者 2**（回复第 1 条）：I wonder why separate enum and union.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ortsangabe in boundary weit weg vom Ort?  
     
   Hallo,  
     
   besser kann ich es im Titel nicht beschreiben.  
     
   Ich bin in Erbes-Büdesheim über die JOSM Anzeige “Fixme und note” auf den Text “55234 Albig” Aufmerksam geworden. Da Albig nicht an Erbes-Büdesheim grenzt, hat mich das stutzig gemacht: Relation: 1239635 \| OpenStreetMap  
     
   Ich kann das Rätsel warum Albig in Erbes Büdesheim auftaucht nicht lösen und brauche “Wissende”. Ich habe auch einen node diesbezüglich gefunden, jetzt aber nicht mehr.  
     
   Ist es ein Fehler, oder nur eine Relation, welche irgendwie auch mit einer übergeordenten verbunden ist.  
     
   Wie kann ich Systematisch den Ursprung ermitteln und einschätzen?  
     
   Wie ihr sicher schon festgestellt habt, habe ich keine Ahnung von boundary’s und wenig von Relationen ;-\(

2. **发言者 2**（回复第 1 条）：Der Ursprung war in Version 12 der Relation Relation: 1239635 \| OpenStreetMap, vorher stand es in name, was gerendert wird.  
     
   note ist im Normalfall nie ein Problem. Ich verwende es oft, um nicht offenkundige Eigenschaften zu erläutern. fixme ist eine ganz andere Klasse.

3. **发言者 3**（回复第 1 条）：Ein direktes “Problem” erkenne ich auch nicht. Dass ein PLZ Gebiet nicht zusammenhängend ist, mag ungewöhnlich erscheinen kommt aber ab und zu mal vor. Der Hinweis dient vmtl. nur dazu klarzumachen, dass der zugehörige “Haupt”-PLZ-Ort Albig ist.

4. **发言者 1**（回复第 1 条）：Danke für die schnellen Aufklärung\!  
     
   Dass es sich auf die PLZ-Bezieht,hatte ich nicht erkannt.  
     
   Jetzt sehe ich es auch:  
     
   boundary = postal\_code \(\!\)  
     
   postal\_Code = 55234  
     
   note = 55234 Albig  
     
   Ich hatte boundary im Kopf direkt mit Orts\(gebiets\)grenzen verknüpft :see\_no\_evil\_monkey:  
     
   Ob Albig der Mittelpunkt der 55234 PLZ-Achse ist, sei mal dahingestellt :laughing:

5. **发言者 2**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   Ob Albig der Mittelpunkt der 55234 PLZ-Achse ist, sei mal dahingestellt :laughing:  
     
   Nein, das ist völlig irrelevant bei PLZ-Gebieten. Da geht es nicht um einen Mittelpunkt.  
     
   Und note sowieso nicht. Das hat nichts mit irgendwelchen Mittelpunkten zu tun - da gibt es keinerlei Beziehung.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：找 Google 客服 Battle 了 不给退款 网页版的 Gemini 能用 Antigravity 用不了 一直需要手机号验证 该用的办法都用了 还有什么方式能利用起来吗？真的只能用 Gemini 网页版了吗？

2. **发言者 2**：手机分流改成全局代理，然后用手机扫屏幕码，跳转到短信，可以发送成功。然后等待网页显示后续流程，就解锁了。

3. **发言者 1**：发言者 2 卧槽我试试

4. **发言者 1**：发言者 2 发送失败了。用的 shadowrocket 已经改成代理模式了

5. **发言者 1**：但是两天没看 除了扫二维码短信验证 还多了一种 手机自拍的方式

6. **发言者 3**：如果你是 ios，理论上扫码就跳 某社区 就通过了，环境一直，ip 稍微好点

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Would You Rather Have 10 Highly Detailed Assets or 50 Simpler Modular Pieces?  
     
   As I have a few unreal engine/blender projects underway for next year, I wanted to come on here and ask about how the volume and quality of a 3D model pack is most preferred?  
     
   And what I should include in my future projects that will be helpful to others?  
     
   For example, in my unreal engine projects, I have a blueprint called an array mesh blueprint. It is a simple blueprint that can let you place repeated meshes just like the array modifier in Blender. And I have seen that it is found to be very useful for modular projects.  
     
   I would love some advice on what is a preferred structure for an environment or 3D mesh set/pack  
     
   I plan to have both blender centered and unreal engine centered projects separately so this applies to either software.  
     
   But primarily, for blender what is preferred?

2. **发言者 2**（回复第 1 条）：What do you mean?

3. **发言者 3**（回复第 1 条）：50 simpler modular pieces. Because there is more artistic freedom. Than just 10 detailed assets. But thats my opinion.

4. **发言者 1**（回复第 3 条）：thats a great point, the more variety the more potential\!

5. **发言者 4**（回复第 1 条）：You can look at kitbash3D or Big Medium Small for some of the best asset pack out there \!

6. **发言者 2**（回复第 5 条）：Bro why all are still up  
     
   3AM :wink:

7. **发言者 1**（回复第 6 条）：its only 8pm for me dude LOL

8. **发言者 2**（回复第 7 条）：For me is 10PM LOL

9. **发言者 1**（回复第 8 条）：oh theres 38 different local times in the world, we are quite far lol

10. **发言者 2**（回复第 9 条）：Yes… Hahahaha

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：今天是歌荒的小肥\(\*ﾟ∇ﾟ\)  
     
   做一个歌单印象大测试吧！肥哥们可以分享自己歌单里的三首歌给小肥，小肥完整听完后会给出我对这些歌的印象（或许还可以试试通过歌单来猜测肥哥们的形象？）

2. **发言者 1**：小肥的印象纯属个人主观感受，如果小肥的理解有偏差，导致听感印象不太对请不要怪小肥呀\(;´Д\`\)  
     
   小肥只是想偷走肥哥卿姐们的歌单而已。

3. **发言者 2**：every teardrop is a waterfall    coldplay   
     
   hold the line    Avicii   
     
   A sky full of stars    coldplay   
     
   \(　ﾟ 3ﾟ\)

4. **发言者 3**：\(つд⊂\)来看看我  
     
   迷/立入禁止  
     
   你可以在九泉之下原谅我吗/千草幻星  
     
   紫色的向日葵/香稚

5. **发言者 4**：见过水星  
     
   stand still  
     
   new leaf\_spirit city  
     
   我的歌品是最屌的！\( \`д´\)

6. **发言者 5**：分享平葵的单曲《雨ほうし \(祈雨和尚\)》: \[链接隐去\] \(来自\[某参与者\]\)  
     
   分享La priere的单曲《あにまってユートピア \(动物们的乌托邦\)》: \[链接隐去\] \(来自\[某参与者\]\)  
     
   分享jon-YAKITORY的单曲《うぉんちゅーばっど \(眠思梦想\)》: \[链接隐去\] \(来自\[某参与者\]\)

7. **发言者 6**：从年度歌单里挑了三首最喜欢的\(　ﾟ 3ﾟ\)  
     
   Nemurini - macaroom  
     
   Linger - The Cranberries  
     
   キラキラの灰 - Regal Lily

8. **发言者 4**（回复第 5 条）：\[引用第 5 条\]  
     
   分享姜鹏Calm/很美味的单曲《见过水星》: \[链接隐去\] \(来自\[某参与者\]\)  
     
   分享井口裕香的单曲《stand still \(TVアニメ「とある科学の超電磁砲S」EDSP放映テーマ\)》: \[链接隐去\] \(来自\[某参与者\]\)  
     
   分享aimless/G Mills的单曲《New Leaf》: \[链接隐去\] \(来自\[某参与者\]\)

9. **发言者 7**：\[链接隐去\]  
     
   \[链接隐去\]  
     
   \[链接隐去\]

10. **发言者 1**：哇肥哥们都好热情\(\*ﾟ∇ﾟ\)  
     
   小肥会慢慢听的，一定都会全部听完的呀！

11. **发言者 8**：分享アリスシャッハと魔法の楽団的单曲《Lost My Savepoint》: \[链接隐去\]  
     
   分享Mother Mother的单曲《Carve A Name》: \[链接隐去\]  
     
   分享callasoiled的单曲《BUGFIX》: \[链接隐去\]

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No access to emails within Sogo web interface  
     
   What app is this about, and its version: sogo 5.8.0~ynh9  
     
   What YunoHost version are you running: 12.1.44 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I have started to use the web interface of Sogo, but I cannot see my emails and even the imap folders. I just see the name of the email account. I found in the forum that it already happened, but no actual solution is provided and it was linked with containers, which is no my case.  
     
   Thanks  
     
   Share relevant logs or error messages  
   sogod \[2256941\]: \[ERROR\] &lt;0x5617dbc54360\[SOGoMailAccount\]:2&gt; Could not connect IMAP4

2. **发言者 2**（回复第 1 条）：Hello,  
     
   Did you check this message it could be he root cause of your issue.

3. **发言者 1**（回复第 2 条）：My main domain is not a subdomain, but the hosts file contained my domain without the tld. Adding a line with 127.0.0.1 domain.tld solved the problem. Thanks a lot\!

4. **发言者 1**（回复第 1 条）：Thanks 某参与者 for your feedback. I’ll try to understand the pros and cons of all

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 外送師還沒到嗎  
     
   欸欸欸乳頭啦～  
     
   從下單到現在已經過了三十分鐘了  
     
   十分鐘的車程三十分鐘還沒到  
     
   是在搞啥啦  
     
   我還沒吃晚餐肚子很餓欸  
     
   氣到想給負評

2. **发言者 2**（回复第 1 条）：想給就給

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is it possible to change the UI scale of a game project in godot?  
     
   Godot Version  
   v4.8.stable.official \[6b1d9928d\]  
     
   Question  
   Hi, I’m making a very unorthodox and weird app to function as a keyboard firmware using the Raspberry Pi. I’m trying to run an app made in Godot on a 7" 1024x600 touchscreen. The problem is very visible immediately:  
     
   \[图片省略\]image899×1599 129 KB  
     
   That is a tiny button for fingers to reliably click. Godot has an editor setting for UI scale, and I wonder how to access that setting inside a compiled project.

2. **发言者 1**（回复第 1 条）：Someone on 某社区 told me about the display scale setting, under display/window/stretch/scale in the project settings.  
     
   Setting it to any value bigger than 1.0 will achieve what I wanted.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to shape shoulders and back neck  
     
   this is the instruction :Shape shoulders and back neck Next row \(RS\): Cast off 9 \[10: 11: 13\] sts, patt until there are 13 \[14: 15: 17\] sts on right needle and turn, leaving rem sts on a holder. Work each side of neck separately. Cast off 3 sts at beg of next row. Cast off rem 10 \[11: 12: 14\] sts.  
     
   With RS facing, rejoin yarn to rem sts, cast off centre 35 \[35: 37: 37\] sts, patt to end. Complete to match first side, reversing shapings. Therefore need to cast off the 35 stitches before completing the first side,    but don’t know how to reverse shapings for the 2nd side of the neck and shoulder.  :frowning:

2. **发言者 1**（引用未收录发言）：thank you for your help.  I am following the pattern Textured Cardigan \| Women's Knitting Pattern \| Rowan

3. **发言者 1**（引用未收录发言）：thank you so much for providing me with the instructions and the diagram. :folded\_hands:

4. **发言者 2**（回复第 2 条）：Cute\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 分享婚姻中的鬼故事  
     
   \[引用未收录发言\]  
   : 先祝您手續順利  
   : 可以順利和平的分開  
   : —  
   : 看完文章其實有一種奇怪違和的感覺  
   : 為什麼先生會不想離？  
   : 按照版主給的資訊  
   : \*他根本不愛也不關心你這邊確定（無性\+生病事件還有日常相處）  
   : \*看起來也沒有很疼小孩（湯姆熊事件直接丟包）  
   : 對他來說，有什麼理由堅持著不離？按照文章資訊換作任何人都會開開心心的簽字恢復  
   單  
   : 身吧。  
   : 反正本來就不愛，不是剛好擺脫嗎...  
   : 是否是經濟或是什麼其他財產、人生規劃或是其他的考量嗎？還是可以補充更多先生的  
   資  
   : 訊（他的付出、優點和他不願意離的原因），相信他不是一無是處吧？不然怎麼可以撐  
   快  
   : 15年的...  
     
   我是原po，  
   我其實也想知道他不肯離的原因，  
   除了懷二胎那次提過離婚，  
   我從112年開始就提過三次離婚，  
   他都不肯，說他會盡力改，  
   而我選擇給他機會…  
     
   直到今年我清醒了，不想再忍了，  
   我今年跟他談，他還是不願意，  
   我說：那我只能走法律程序了…  
     
   或許這次我有別於以前，  
   真的強硬起來，他有點慌了，  
   他說：他還是愛我的，  
   但他的種種表現看來，  
   他說愛我，我真的是滿頭問號???  
     
   我跟婆婆說我要離婚的決定，  
   她說：我應該為孩子想，  
   還跟我說：就當他無知，  
   一次又一次的被丟下，  
   不是一句無知可以解釋的，  
   婆婆說的這句話，就可以知道，  
   不管他兒子做的再怎麼爛，  
   她還是選擇站在他那邊，  
   我只能堅持離開這個有毒的環境…  
     
   一個人可以不懂怎麼安慰別人，  
   卻不能在太太生病、孩子發燒、  
   家庭需要他的時候……  
   每次都轉身離開，這不是無知，  
   是他一次又一次的“選擇”了不在。  
     
   我提供給律師的證據及對話記錄，  
   其實都是我原po文寫的內容，  
   大部分都是不利於他的，  
   而他堅持不肯協議，非要走法院，  
   也是我百思不得其解的地方，  
   可能是想做最後的掙扎？？  
     
   至於先生的優點，  
   我想到的只有每月固定給家用，  
   摩托車有狀況時，會幫忙處理吧！

2. **发言者 2**（回复第 1 条）：趙駙馬也說他沒有要離婚阿

3. **发言者 2**（回复第 1 条）：但他有把愛放在妻子和孩子上嗎?

4. **发言者 2**（回复第 1 条）：男人講什麼不重要,看他行為舉止才準確

5. **发言者 3**（回复第 1 条）：不離婚可以理解呀，離婚對他有什麼好處？如果老婆帶

6. **发言者 3**（回复第 1 条）：走小孩，他要付撫養費，老婆不帶走小孩，他必須自己

7. **发言者 3**（回复第 1 条）：帶。不離婚，小孩有老婆處理，家務也可能是老婆處理

8. **发言者 3**（回复第 1 条）：比較多，那他幹嘛要離？

9. **发言者 1**（回复第 1 条）：同意发言者 3說的，離婚的成本太高了，可能是他

10. **发言者 1**（回复第 1 条）：堅持不想離的原因

11. **发言者 4**（回复第 1 条）：被這種人拖這麼久 辛苦妳了

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Using yunohost as a email relay?  
     
   Discuss  
   Is there a way to setup yunohost as a smtp relay ?  For example -  
     
   yunohost1                               yunohost2  
   domain \[链接隐去\]               ----&gt;  domain \[链接隐去\]  ---&gt; other SMTP servers  
   send email from \[联系方式隐去\]          accepts \[链接隐去\]  
     
   I would want to configure yunohost1 to relay to yunohost2, and expect yunohost2 to use its smtp configuration to accept the email and deliver it.  
     
   I tried using the “secondary MX” options on yunohost2, but just got “Sender address rejected: not owned by user”  
     
   I did noticed that mailman3 overrides relay\_domains in /etc/postfix/main.cf, so I’m not sure if “secondary MX” options can get applied.

2. **发言者 1**（回复第 1 条）：I created Clash between secondary MX and mailman3 · Issue \#2941 · YunoHost/issues · GitHub to cover the clash between secondary MX and the mailman3 package, but I think there is more to it.

<!-- samples:end -->
