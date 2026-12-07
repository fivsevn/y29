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

采集时间：2026-12-07 15:24:23（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Whaťs your vision for editing this shot?  
     
   \[图片省略\]RAW\_20260701\_184245\_Motorola2720×3632 1.62 MB  
     
   This is the straight-out-of-camera JPG. A you see – bright cloudy sky with some blue peeking through, a chimney, and darker bushes in the foreground.  
     
   I’ve had a few goes at editing this shot already, trying different modules and approaches. Each version turned out pretty different, and I’m still not sure which direction I like best.  
     
   Curious to see how you would edit it.  
     
   PXL\_20260701\_184245543.dng \(22.3 MB\)

2. **发言者 2**（回复第 1 条）：Hi and welcome to the forum\!  
     
   What software did you edit your picture with? – You didn’t attach any sidecar file containing your edits.

3. **发言者 1**（回复第 2 条）：Darktable 5.6.2.  
     
   Here is my sidecar: PXL\_20260701\_184245543.dng.xmp \(14.5 KB\)

4. **发言者 3**（回复第 1 条）：Warning: the same as 发言者 8 this is made with dt 5.7  
     
   \[图片省略\]PXL\_20260701\_184245543\_0\_011480×2400 757 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(26.9 KB\)

5. **发言者 4**（回复第 1 条）：Turned off embedded gainmap in raw black/white point for this one \(something that I’ve only seen in phone photos so far\).  
     
   White balanced on one of the white tower sections.  
     
   \[图片省略\]PXL\_20260701\_1842455431476×1932 215 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(18.5 KB\)

6. **发言者 5**（回复第 1 条）：This one is kind of tough. The main subject is faded, but I didn’t want to artificially re-color it. The sky is also washed out. I did the best I thought I could without going overboard.  
     
   \[图片省略\]PXL\_20260701\_1842455431223×1980 419 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(9.4 KB\)

7. **发言者 6**（回复第 1 条）：Demosaiced in Mimizan Lab  
     
   PXL\_20260701\_184245543.linear.dng.xmp \(13.0 KB\)  
     
   \[图片省略\]PXL\_20260701\_184245543.linear1533×2048 1.15 MB

8. **发言者 3**（回复第 1 条）：Or so…  
     
   \[图片省略\]PXL\_20260701\_184245543\_11998×1998 427 KB  
     
   PXL\_20260701\_184245543\_01.dng.xmp \(16.9 KB\)

9. **发言者 7**（回复第 1 条）：RT and GIMP  
     
   \[图片省略\]PXL\_20260701\_184245543 RT and GIMP2000×3000 1.08 MB

10. **发言者 8**（回复第 1 条）：\[图片省略\]PXL\_20260701\_184245543 \(1\)2000×2718 723 KB  
     
   PXL\_20260701\_184245543 \(1\).dng.xmp \(30,0 KB\)

11. **发言者 9**（回复第 1 条）：\[图片省略\]PXL\_20260701\_1842455431573×2000 293 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(11.9 KB\)

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting while a ham cooks in the slow cooker — practical timing questions?  
     
   I’ve been knitting more at home lately and want to try the slow cooker ham with honey dijon glaze from this recipe for a weekend meal. The ham I have is a fully cooked spiral-cut one, maybe 7 pounds, and the slow cooker is a 6-quart. Between errands and knitting time, I’d rather not hover over it.  
     
   I’m unsure about liq\[联系标识隐去\] the ham already cooked and the glaze going on later, should there be water or broth in the bottom, or does the ham give off enough? I also don’t know if the glaze should go on at the start or brushed near the end so the honey doesn’t burn or water out.  
     
   Here’s the recipe I’m considering: Slow Cooker Crockpot Ham with Honey Dijon Glaze. How long and on what setting would you cook a ham this size so it’s warm but not dry, and when do you brush on the glaze?

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hand painted Ornaments- Holiday Make-Off 2026  
     
   Here’s my entry for the holiday make off challenge for 2026. These are wooden hand painted Ornaments I made with metallic acrylic paints I bought from Michael’s craft store a few days ago. To make for a swap I am doing on swap bot.  
     
   \[图片省略\]20261204\_0717271920×2560 853 KB

2. **发言者 2**（回复第 1 条）：Cute, I like the dapper penguin. :purple\_heart:

3. **发言者 3**（回复第 1 条）：Cute. My favorite is the snowman\!

4. **发言者 4**（回复第 1 条）：Cute penquin\!

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Question about SRS  
     
   Hi All  
     
   I am new here, just discovered this after a year on WaniKani. It’s great. I am using the iPhone App. My question is when I get an answer wrong it highlights it in red. Then I click to reveal the correct answer. Then, if I type over my original answer with the correct answer and press send, is the database recording that as me getting it right rather than wrong? The reason I am confused is because I see \(from example\) “Seasoned 1” going to “Seasoned 2” in the top right corner and turning green. To make sure the database records my answer as wrong do I instead need to carry on without putting in the correct answer and then come back to review it as part of the “wrap up pending” instead?  
     
   Thank you\!

2. **发言者 1**（回复第 1 条）：Thank you\!

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Musql, a JITed SQLite, now with a self-hosted turso cloud alternative  
     
   I posted about musql, which started as an experiment in JIT-compiling VDBE to machine code, in October \(\[链接隐去\] I recently added a self-hosted cloud which speaks the libSQL protocol, so basically a drop in replacement for Turso Cloud:- It runs on one node or as a cluster.- The console has SQL editor, EXPLAIN drawn as a flow, schema diagram, branching, point-in-time restore, vector search, and export as a SQLite file.To try it:  docker run --rm -it -v musql-cloud:/data \[链接隐去\] init --admin-email \[联系方式隐去\]  
     docker run -p 8080:8080 -v musql-cloud:/data \[链接隐去\]  
     
   then open \[链接隐去\] benchmarks:  filtered count      musql 20 µs    C SQLite 6.22 ms   Turso 18.7 ms  
     grouped aggregate   musql 440 µs   C SQLite 39.9 ms   Turso 104 ms  
     rowid lookup        musql 1 µs     C SQLite 11.2 µs   Turso 2.7 µs  
     
   Code and benchmarks: \[链接隐去\]

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mr Bean \(Caricature\)  
     
   \[图片省略\]MrBean2\_Comp1300×1500 1.88 MB  
     
   The original model for this render comes from an old Pixar Renderman’s article and it was originally created by Bruno Ponte around 10 years ago. Since the original model and scene were still available to download I thought it was a good opportunity to study from it and create a new version of the render in Cycles.  
     
   I used the original Zbrush file to create the displacement and normal maps, export the lowpoly models and then I brought them into Blender to setup textures, shaders, lighting, hair curves and do a final render.  
     
   Photoshop was also used for a little color correction and compositing.  
     
   \[图片省略\]AO1300×1500 401 KB  
     
   \[图片省略\]Wireframe1300×1500 1.14 MB

2. **发言者 2**（回复第 1 条）：good work \! :clap:

3. **发言者 3**（回复第 1 条）：Yo but HOWWW?\! :sob: :clap: :clap:  Crazy crazy work\! Bravo\! Kudos\!

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A game in which you can construct roads, especially with lane-scale design  
     
   \[图片省略\]image1920×1080 694 KB

2. **发言者 1**（回复第 1 条）：github link 发言者 1-wa/RoadBuilder

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\] 30 亿  
     
   \[链接隐去\] 30 亿  
     
   \[链接隐去\]  10 亿  
     
   \[链接隐去\] 30 亿  
     
   \[链接隐去\]  50 亿  
     
   大家互助领取

2. **发言者 2**：我们点了你领 150 亿吗   
   那谁给我 150 亿

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：下小雪路冻上了，前面那个斜坡车过不去转不了弯刹不住车，创围栏上面了  
     
   绝望冰壶.jpg

2. **发言者 2**：挺绝望的都风怒了

3. **发言者 1**：怎么风怒了\( ﾟ∀。\)

4. **发言者 1**：绝望冰壶\*2  
     
   还是早上的那个弯

5. **发言者 1**：上个图片里的外卖老哥他们的车在冰面上打滑，我刚好路过，帮他们把车推上去了\(ゝ∀･\)

6. **发言者 1**：冬季限定:冰溜子

7. **发言者 3**：想起来小时候下雪，我妈开车送我上学，半路上看一个人骑着电动车晃晃悠悠的，我妈念叨了一句“你看这沙雕下这么大雪还骑车子”，靠近一看才知道那是我爸･ﾟ\( ﾉヮ´ \)

8. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   \(\`ヮ´ \)σ\`∀´\) ﾟ∀ﾟ\)σ

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Expert commentaries on AI-generated mathematical proofs

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：نظرخواهی دربارهٔ تکمیل شبکۀ معابر کندر در OpenStreetMap  
     
   سلام. من شهردار کندر در شهرستان خلیلآباد هستم. لایۀ محور معابر موجود شهر رو خودم تهیه کردم و با تصویر پهپادی شهرداری کنترل کردم. در تصویر پیوست، بخشی از این لایه رو کنار معابر فعلی OpenStreetMap گذاشتم.  
     
   قبل از هر بارگذاری، میخوام نظر نقشهنگارهای محلی رو بدونم: برای اینکه معابر واقعاً جاافتاده رو اضافه کنیم و خیابونهایی که از قبل ثبت شدهاند دوباره وارد نشن، چه روشی رو پیشنهاد میکنید؟ هنوز هیچ تغییری روی نقشه ندادهایم. ممنون از راهنماییتون.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Index to Percentile and Percentile to index selection?  
     
   How do you convert between the two?  
     
   Say there are 16 image, and I want the lowest percentile that gives image index 15, how should I calculate that?  
     
   foo\[15\] is equal to \[?%\] What is min ? in 16 images.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Board schematic  
     
   Hi\! I have this random board \(ESP32-S3 N16R8\).  
     
   \[图片省略\]image738×292 65.6 KB  
     
   Is there a schematic available somewhere?  
     
   I have the feeling this board is basically the DevKit without can shielding and with a different form factor, but I'm not sure.  
     
   Could someone provide some guidance on this?  
     
   I've also found the DevKit schematic. What are the essential components and connections needed to get the ESP32-S3 working? Is there any other reference design I could use as a starting point? DevKit Esp32S3  
     
   This is my first microcontroller board design, so I'd really appreciate any feedback or guidance.

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I've also found the DevKit schematic  
     
   There are many TBD. Do you know these parts?

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Whatcha' Knitting? December, 2026  
     
   Incredibly, here we are at the last month of 2026. All those projects posted have been a delight to see. Thank you for sharing them with the forum.  
     
   I hope it’s been a year of new adventures in knitting and crochet too. What have you finished recently and what’s on the needles or hooks?  
     
   Here’s the annual Advent Calendar to enjoy for the next few weeks.  
     
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：After the long slog that was the Marsha shawl, I wanted something quick. So I cast on the Playday Hat by Celeste Murphy, owner of Fingerplay Studio near me.  
     
   \[图片省略\]10000179861920×1901 928 KB  
     
   As often happens, the colors aren’t quite true…there’s more contrast between the gold and green than shows here.

3. **发言者 3**（回复第 2 条）：The colours and stitch pattern are lovely\!

4. **发言者 2**（回复第 3 条）：Thanks\! I’m enjoying it.  It goes faster than the shawl, and is more interesting than the garter-stitch cardi I’ve got going.

5. **发言者 3**（引用未收录发言）：Wow, your Thanksgiving sounds very busy and wonderful\!  
     
   I’m English, we don’t do thanksgiving here, but I do have a thanksgiving cactus which came into full bloom with lots of flowers and buds, it’s lovely as part of our advent run up to Xmas.  
     
   It’s  a shame your pics won’t post, it seems harder than it used to be to upload pics.  
     
   The fidget toys are interesting, i never knew such things existed.

6. **发言者 3**（引用未收录发言）：What a beautiul bunch of crafters\!  
     
   You’ll need a good rest.

7. **发言者 4**（回复第 5 条）：Congratulations on your cactus\! My friend in Indiana just sent me a pic of hers a couple days ago.  
     
   Beth

8. **发言者 1**（引用未收录发言）：This looks like such a great family project. It’s a lovely group and a fun way to spend time together on a holiday week.

9. **发言者 1**（引用未收录发言）：I’m in awe of that intarsia in the round. I’ve only worked it with two colors but you have done a magnificent job with several\!  
     
   Championship use of swatches too. That’s going to be a lovely button band.

10. **发言者 5**（引用未收录发言）：Thank you\! Ooh\! This is such a beautiful button band\! Seems easy to make too. I’ll keep it in mind\! What I did for mind was crochet a small length of i-cord, joined it at the tip and used the tails to sew it on

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Which is the best harness for Qwen4 models?  
     
   Which is the best harness for Qwen4 models? I've tried using qwen code and open code but they're not working as I'd expect across benchmarks. Which harness works best in your experience.

2. **发言者 2**（回复第 1 条）：It depends on what you're using the harness for, and what you mean by best. Theoretically, it should be the harness the Qwen team specifically designed for their models. Just give each trending harness \(Pi, Hermes, etc.\) a try on the same task and in a virtual machine.

3. **发言者 1**（回复第 2 条）：Seems reasonable. If there's no straight answer then I should do the exercise anyway.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for a godot teamate  
     
   Godot Version  
   Replace this line with your Godot version  
     
   Question  
   Hi\! I’m looking for a partner to program with in Godot 4.  
     
   Level: intermediate  
     
   I want to make: simple games  
     
   Availability: some hours per week, Lisbon time  
     
   Goal: Make a good game

2. **发言者 2**（回复第 1 条）：This belongs in General this isn’t a help question

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

5. **发言者 4**（引用未收录发言）：Ah voila. J'avais vaguement souvenir d'avoir vu ce truc dans un classement négatif \(pire jeux adapté de comics ou un truc comme ça\). Merci.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Power Cable Recommendations for Naim Olive Series  
     
   Hi everyone,  
     
   I’m curious to know what power cables you are using with your Naim Olive Series equipment, particularly the NAP 180 and HiCap.  
     
   My current setup consists of a NAC 102, HiCap, NAPSC and NAP 180, paired with JBL 4312A speakers.  
     
   I’ve recently been experimenting with AV Options Tibia12, Cardas Clear Cygnus, Pangea AC-14SE MKII and Furutech FP-314 power cables.  
     
   I’m particularly interested in achieving a natural, musical presentation with rich midrange, smooth treble and good dynamics, without sacrificing Naim’s signature rhythm and timing.  
     
   Has anyone experimented with aftermarket power cables on their Olive Series equipment? Which cables have you found to work best with the power amplifier and HiCap?  
     
   I’d love to hear your experiences and recommendations.  
     
   Thanks in advance\!

2. **发言者 2**（回复第 1 条）：I’d suggest that you stick with the supplied cables, which are perfect for the job. If you want to make real improvements, take the money saved and swap the 102 for an 82. The change will be massively greater than that from a cable swap.

3. **发言者 3**（回复第 1 条）：Agree with 发言者 2.  
     
   Plus I see you’re in USA,   so any suggestions on alternative power cords need to be specific to US on 120vAC with US power plugs   …..  
     
   \[图片省略\]USA-Plug-Type1448×1086 62.6 KB

4. **发言者 4**（回复第 3 条）：And comply with local regulations, always mentioning location is helpful  
     
   Martin

5. **发言者 5**（回复第 1 条）：Tibias are an upgrade but Powerlines are much better. Some used show up from time to time.

6. **发言者 6**（回复第 1 条）：I also agree with hungry halibut. I’ve been through the upgrade cycle more than once on the power side of things and have spent thousands on power cables only to return to sanity again. I’m about to install my very well made DIY cables in my system again :grin:  
     
   \[图片省略\]489891920×3413 1.17 MB

7. **发言者 7**（回复第 1 条）：I’d stick with whatever Naim put in with the equipment. I trust them over everyone else.

8. **发言者 8**（回复第 1 条）：On my Olive boxes I use AV Options Tibia 12 Plus. On OC I use PowerLines. The new\(er\) standard Tibia being put in Naim boxes is horrid. A total afterthought.

9. **发言者 9**（回复第 1 条）：No point getting powerlines om 102 hicap 180. Wait until your system is fully resolved\!

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：就是 normal 那种 不是 protal 那种。 有办法吗？

2. **发言者 2**：你订阅就会弹了

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nolvi package: transfer to YunoHost-Apps  
     
   Hi\! I’ve packaged Nolvi, an AGPL-3.0 tool for freelancers \(quotes with e-signature, invoices, client portal, Factur-X e-invoices\). I maintain the upstream project too.  
     
   The package is 发言者 1/nolvi\_ynh on GitHub, and the catalog PR is \#3752 on YunoHost/apps. \(New account here, so the forum won’t let me post links yet.\)  
     
   It installs the precompiled release files, so nothing is built on the server. I tested it on YunoHost 12.1.43: install, upgrade, backup, remove and restore. It does need a second domain for the client portal.  
     
   Could someone transfer the repository to YunoHost-Apps, or tell me how you’d like to proceed? Feedback on the package is welcome too.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Queen's Domain?  
     
   Ein Anwärter für das GOTY - Queen’s Domain  
     
   Da muss ein Let’s Play her. Einfach toll anzusehen\!

2. **发言者 2**（回复第 1 条）：Viel Spaß beim Schauen:  
     
   \[链接隐去\]  
     
   Edit:  
     
   Direktlink zum ersten Video:

3. **发言者 3**（回复第 2 条）：Auf Colins Kanal kann man es auch schauen\!

4. **发言者 4**（回复第 1 条）：Bin auch richtig begeistert von dem Spiel

5. **发言者 5**（回复第 1 条）：Ja. Hätte das Mal in nem anderen Threads erwähnt, dass ich mir da gerne ein Let’s Play von Colin und Eddy gewünscht hätte, und das schade finde. Schaue dann zwar die beiden auf 某社区 und finde das auch gut, aber für mich persönlich ne vertane Chance.  
     
   Bringt bei mir halt schön die ganzen Erinnerungen an das Kings Field IV knallhart durchgenommen zurück.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：电车题材  
     
   原教旨主义的应该就是在有路人的电车上。  
     
   但是很多作者似乎不能接受这种公众场合，所以诞生了，末班车空无一人的电车，像火车一样有座位遮挡的电车，VR/情趣旅馆/梦境等虚假的电车，主角会分身路人都是他/修仙一样有结界不怕暴露的电车。  
     
   但是看过最有创意的一个是带着羞耻和刺激做完以后，主角得意地说，电车上的其他人都是又聋有瞎的，这是他公司的公益列车。\( ﾟ∀。\)

2. **发言者 2**：\( ﾟ∀。\)\( ﾟ∀。\)\( ﾟ∀。\)

3. **发言者 3**：就像窝囊版蹦极一样

4. **发言者 4**：在空无一物的电车上猥亵是懦夫的行径  
     
   真男人就应该把电车上所有人全部干一遍，干到他们不敢说出去为止口牙

5. **发言者 5**：第一眼看成电车难题一直在想关乘客什么事

6. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   给我咖啡振洒了可不就是大事

7. **发言者 7**：还有夜班巴士/长途客车，默认别的乘客都睡着了

8. **发言者 8**：仔细想想这种东西就没法真的在现实社会跑起来吧\( ﾟ∀。\)如果真写实的话，反应恐怕都很尴尬，只能有所限制了

9. **发言者 9**（回复第 5 条）：\[引用第 5 条\]  
     
   一辆电车轨道前面是悬崖，你可以拉杆让电车安全，但电车上有变态，他会把电车上所有男女人兽都cs，你会拉吗？

10. **发言者 6**（回复第 9 条）：\[引用第 9 条\]  
     
   我是那个变态就可以

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Why we fail to build software

2. **发言者 2**（回复第 1 条）："Slack is where information goes to die"

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：San Bernardino National Forest  
     
   发言者 2 renamed San Bernardino National Forest in John Wayne NF.  
     
   Website and signage “ground truth” all say San Bernardino National Forest.  
     
   For me obvious reasons I want to keep to ground truth here.

2. **发言者 2**（回复第 1 条）：Hey\!  
     
   Okay, sounds good. I personally still love the name “San Bernardino National Forest” since I grew up saying it and living actually in the forest \(in the forest in a part of the forest thats not part of the forest\). But hey, what do I know\!  
     
   It’s America; of course it has to be super confusing, lol  
     
   :united\_states:

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 聽到的聲音  
     
   我長期被那些黑暗勢力的人監控  
     
   他們會在內裡一直或每隔一段時間跟你說話  
     
   說你賤人.噁心.垃圾...很多不堪入耳的話...包括黃色的話.....  
     
   他們是一群為了錢出賣良心的人  
     
   我長期被這樣對待  
     
   是因為我的信仰才撐過來  
     
   不然我早就自殺了  
     
   我會把這件事情說出來  
     
   是因為那個自殺跳樓的男學生  
     
   我不知道他有沒有遭受到這樣的對待  
     
   所以我把我的親身經歷寫出來供大家參考

2. **发言者 2**（回复第 1 条）：而我聽見下雨的聲音,想起你用脣語說

3. **发言者 2**（回复第 1 条）：愛情,幸福也可以很安靜

4. **发言者 3**（回复第 1 条）：生病就生病，不要扯監控

5. **发言者 4**（回复第 1 条）：你的內心也有深層政府歐

6. **发言者 5**（回复第 1 条）：據說有一位神無時無刻都在監控著你

7. **发言者 5**（回复第 1 条）：感覺有點變態

8. **发言者 5**（回复第 1 条）：就算你沒表現出來 你腦子裡面想的

9. **发言者 5**（回复第 1 条）：那位神照樣能夠完整監控

10. **发言者 3**（回复第 1 条）：根據你吃藥20年的經驗，我確定你是

11. **发言者 3**（回复第 1 条）：生病

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RapidRAW flatpak permissions issue  
     
   Hey \[某参与者\]  
     
   do you have any idea why this error occurs when I try to open a RAW file by right-clicking it in File Explorer? I use RapidRAW on Arch Linux as a Flatpak.  
     
   \[图片省略\]grafik418×116 3.35 KB  
     
   Martin

2. **发言者 2**（回复第 1 条）：As this being a linux issue the probability of it being permissions related is 100%. Does the flatpak have permissions to access the pictures folder? Maybe check with flatseal et al.

3. **发言者 1**（回复第 2 条）：Great\!  
     
   I don’t have much experience with Flatpak yet. Thanks for the tip … this was the solution.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A free crochet chart maker — feedback on chart readability?  
     
   Hi everyone, I’m Omer. I built Crochet Pattern Creator, a free browser-based tool for creating single crochet colorwork charts from an image or a blank grid.  
     
   You can edit the chart, generate written rows, and export PDF or PNG files. It currently focuses on crochet, rather than knitting patterns.  
     
   For anyone here who also crochets: what makes a colorwork chart easier for you to follow—larger cells, clearer symbols, or row-by-row instructions?  
     
   Here’s the tool if you’d like to try it:  
     
       
         \[图片省略\]  
     
         Crochet Pattern Creator  
       
     
       
       \[图片省略\]  
     
   Crochet Pattern Creator – Free Graph &amp; Chart Maker  
     
     Turn an image or blank grid into a single crochet colorwork chart. Edit colors, check gauge, follow written rows, and export PDF or PNG in your browser.  
     
       
     
       
         
         
       
     
       
     
   I’m the creator, and I’d appreciate honest feedback about anything confusing or missing.

2. **发言者 2**（回复第 1 条）：So much AI generation… Do you even like crochet?

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Quilts for Charity \#3  
     
   Just finished my third quilt.  
     
   Most of the squares are from an older charm pack called Lilies of the Field.  
     
   This is the pattern I used: Lattice Baby Quilt Tutorial \| Quilting Tutorials \| Diary of a Quilter .  
     
   \[图片省略\]quilt 31672×2048 753 KB  
     
   The backing is the dark green print.  
     
   \[图片省略\]quilt 3 with back1929×1628 499 KB

2. **发言者 2**（回复第 1 条）：Not surprisingly your charm pack yielded a really charming little quilt\! Those prints give it a very vintage/antique feel.

3. **发言者 3**（回复第 1 条）：I love the design and colors. Gorgeous work\!

4. **发言者 4**（回复第 1 条）：Very sweet\!

5. **发言者 5**（回复第 1 条）：I agree with 发言者 2, your quilt has a beautiful vintage vibe.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Open-Source Claude Managed Agents Built on Cloudflare Workers

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Need Feedback \(Abandoned BMW E38\)  
     
   Hello everyone, its been a while since I did anything on Blender.  
     
   I decided to create a atmospheric enviroment, tried to give it a more or less abandoned look.  
     
   Im planning to make a animation \(short\), but before I render it I need feedback on the scene, things I can improve on based on realism. Any suggestions?  
     
   \[图片省略\]Still 2026-12-07 121743\_1.3.1960×540 697 KB  
     
   \[图片省略\]Still 2026-12-07 121448\_1.2.2960×540 886 KB

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help tracing pasrse error  
     
   Godot Version  
   4.7  
     
   Question  
   I keep getting the error:  
     
   E 0:00:01:060   execute: There was previously a parse error: Expected ‘=’.  
     
   &lt;C\+\+ Error&gt;   Condition “error\_set” is true. Returning: Variant\(\)  
     
   &lt;C\+\+ Source&gt;  core/math/expression.cpp:1495 @ execute\(\)  
     
   But it doesn’t tell me which line of my code is throwing the error. I thought it was something in a physics\_process since it returns an error every frame, but even after commenting out all physics\_process scripts, the error persists. How do I track this to find the cause of the error?

2. **发言者 2**（回复第 1 条）：The error is inside an expression, but impossible to say without any more details. You’re not using Expression anywhere? It might be in an animation node for example if you don’t use it in code

3. **发言者 1**（回复第 2 条）：Thank you\! That was it. My animation blend space was the problem

4. **发言者 2**（回复第 3 条）：Great\!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Classement communautaire jeux vidéo  
     
   Bonjour à tous \!  
     
   Je me suis inscrit sur 某社区 pour vous présenter un projet que je développe depuis quelques semaines : ......... \(dites-moi si ce n'est pas autorisé\).  
     
   Le principe est le suivant : vous sélectionnez les jeux que vous connaissez puis vous les départagez lors de duels.  
     
   Ce système ne nécessite aucune inscription et fonctionne sans publicité.  
     
   Pour ceux qui souhaitent s'inscrire, vous pouvez en plus : importer vos jeux steam, sauvegarder votre progression, collectionner des badges et laisser des avis sur vos jeux favoris.  
     
   Preneur de vos avis et suggestions :slight\_smile:

2. **发言者 2**（回复第 1 条）：\(ndCaf : image retirée mais c’était les conditions légales des 12000 sites, absolument pas des data privées, on est bien gentils..\)  
     
   Elles sont prolifiques tes dernières semaines dis donc.

3. **发言者 1**（回复第 1 条）：Pas compris ? C'est écrit dans le à propos oui je m'occupe de 6 médias :sweat\_smile:

4. **发言者 3**（回复第 1 条）：\[图片省略\]image1302×635 139 KB  
     
   Heu ...  
     
   Ou bien:  
     
   \[图片省略\]image1299×641 196 KB  
     
   Pourquoi mettre ces catégories vu que les duels sont complètements aléatoires et qu'au final, ça ne correspond à rien?

5. **发言者 1**（回复第 1 条）：Oui j'ai identifié ces incohérences je vais voir comment les fixer, en fait plus il y aura de duels, plus ceux proposés seront pertinents, ça s'affine au fur et à mesure.  
     
   Merci pour le retour :wink:

6. **发言者 4**（回复第 1 条）：Non seulement pas de pub mais en plus on validera jamais l'industrialisation via IA, MAL FAITE en prime. Bordel ça prend même pas le temps de centrer 2 icônes quoi ;D

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Peter Gabriel  
     
   Really enjoyed listening to Peter Gabriel on Desert Island Discs this morning. He’s been one of my favourite musicians for many years.

2. **发言者 2**（回复第 1 条）：I’m looking forward to listening to that on BBC Sounds tomorrow. He did Tracks of My Years with Vernon Kay on Radio 2 last week, which was very interesting too.  It’s available on both Sounds and BBC i-Player

3. **发言者 1**（回复第 2 条）：Thanks. I’ll have to catchup on that.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：之前在京东和拼多多购买的内存和硬盘。都出现问题了，都在保，所以申请售后。  
     
   拼多多的店铺已经关店了，所以联系拼多多客服，拼多多客服之前给按照购买价全额退款了。我是要求拼多多协助维修，因为当前硬盘价格太贵，全额退款但是没办法购买同容量的其他硬盘。因为购买店铺是拼多多第三方店铺，所以拼多多说没办法协助维修，所以全额退款，送了一张 20 元的优惠券。凯侠 RC20 的盘，掉速了。  
     
   京东这边，是自营店买的 科赋 D4 内存。出现坏块。联系客服，客服说因为科赋 店铺已经退店。所以没办法维修，也没有同 sku 产品更换。所以给出的解决方法是 按照购买价全额退货退款 \+ 60 元优惠券。目前内存条的价格可比硬盘价格涨的多，我想这能维修最好，于是我自己联系科赋，科赋售后给出的结果是，不提供个人送保，需要经销商送保。于是我再次联系京东售后，希望京东能通过经销商渠道帮我送科赋售后维修。京东拒绝（说不会因为一个订单单独帮我协助走经销商送保），只提供购买价全额退货退款 \+ 200 元优惠券（从 60 涨到 200）。或者让我自行线下找门店维修，给我 200 元补助。  
     
   当时拼多多有同款科赋内存，比京东便宜 200 多，我没有选拼多多，想着京东自营，贵 200 多，最起码售后有保障。凯侠 RC20 这个选择拼多多是因为京东自营没有这款产品，而且凯侠 RC20 当时是拼多多有一个工包 1TB 只要 150 元。  
     
   现在多掏出 200 多买京东自营其实已经和拼多多售后已经没有任何区别了。如果按照三包来说，京东自营，如果有同规格同配置的产品在售，就可以被认定能够换货，并不是非要 SKU 相同才算。  
     
   从 2010 年开始在京东购买，应该不低于 60W 消费了。也算是资深京东 SVIP 用户，现在是越来越垃圾了，已经和拼多多一桌了，甚至不如拼多多了。

2. **发言者 2**：京东现在确实拉得很。  
   你买的这个店是京东自营，还是那种三方店铺的假自营

3. **发言者 3**：又一个假自营的受害者。

4. **发言者 4**：发言者 2 京东如何分辨真假自营啊？

5. **发言者 5**：就算假自营不也应该怪京东吗？太容易认错了，京东一点不管。

6. **发言者 1**：发言者 2 京东自营，我买的时候还专门看到京东自营，京东提供售后。因为京东自营还有一种是 京东自营，厂商提供售后。这么小心也被坑了。

7. **发言者 6**：发言者 4 京东发货&amp;售后 \[链接隐去\]

8. **发言者 7**：当京东当龟公之后，我就基本不去京东了

9. **发言者 1**：发言者 3 你看追加，15 年的用户了，我还是能分清自营的

10. **发言者 2**：发言者 4 现在很难分辨。有说法是看服务里的售后，是不是京东售后，但我发现其实也不准。

11. **发言者 8**：“京东这边，是自营店买的 科赋 D4 内存”  
   这个“自营”，是京东自营，还是品牌方的“自营”？  
     
   后面的“退店”又是怎么回事？  
     
   感觉都是店铺关闭的问题啊。  
     
   发言者 3 \#2  
   品牌官方店的话，京东好像没有“自营”标识吧。  
     
   发言者 1 \#8  
   追加的图片没有显示出来。

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz App Freundescodes  
     
   Wer von euch die anderen Forumsnasen als Freunde in der App möchte, einfach den eigenen Code posten. :beancute:  
     
   Meiner lautet: FSRUTUTV

2. **发言者 2**（回复第 1 条）：QKLPZ8MY :beanfriendly:

3. **发言者 3**（回复第 1 条）：Mein Code  
     
   YA45T8LP

4. **发言者 4**（回复第 1 条）：3AKEPART  
     
   :beanfriendly:

5. **发言者 5**（回复第 1 条）：Mein Code ist:  
     
   MLBEDN8V

6. **发言者 6**（回复第 1 条）：NMC9DVSK  
     
   Dies ist ein Satz :beanjoy:

7. **发言者 7**（回复第 1 条）：Mein Code: D95QVUAR

8. **发言者 8**（回复第 6 条）：\[图片省略\] 发言者 6:  
     
   Dies ist ein Satz :beanjoy:  
     
   nein, ein Freundescode :kappa:

9. **发言者 8**（回复第 1 条）：Mein Freundescode lautet:  
     
   S6RZ YT9F

10. **发言者 9**（回复第 1 条）：Mein Freundescode lautet:  
     
   XN8LUKMG

11. **发言者 10**（回复第 1 条）：Mein Code:  
     
   EPC2 3THM

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：以前一直很喜欢凌辱系，最近突然get到了骑乘的萌点啊\( ´ρ\`\)想象一个病娇痴女逆强健我也不失为一桩美事，胸应该会随着动作一跳一跳地晃动，好味\( ´ρ\`\)

2. **发言者 2**：\( ´ρ\`\)

3. **发言者 3**："为什么起不来！才第五次吧？"  
     
   打药  
     
   "看吧，起来了，你还是喜欢我的"  
     
   继续打药

4. **发言者 1**：是囚禁强榨更好味还是病弱系被反客为主抱着颠更好味\( ´ρ\`\)

5. **发言者 4**：你在和我做的时候竟然还敢想别的女人？  
     
   捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你

6. **发言者 5**：\(つд⊂\)刚刚看了个体位，男的这样女的用b去草男的

7. **发言者 6**：\( ´ρ\`\)

8. **发言者 7**：好想被大姐姐坐着榨坐到满胯青紫\( ´ρ\`\)

9. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   这是个什么我看不懂\( ﾟ∀。\)

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pico, the world's fastest JavaScript signals library

2. **发言者 2**（回复第 1 条）：Eye balling the results it looks like alien has similar performance. Why this? And how does the implementation compare?

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 外籍觀光客不花錢  
     
   就交通部提供外籍旅客抽獎活動  
      五千元悠遊卡儲值金  
      限定到小7 辦理  
      或是一卡通  
      icash 2.0   也行  
     
      YT 影片看到的  
      不過說是店員不理會他一直說悠遊卡  
      yoyo car  
     
      強硬存到icah 2.0  
      本來買卡要錢的  
      店員免費送他一張就是了  
     
      好幾位觀眾居然留言說是想要省省用  
      不要在一次旅行中用完  
     
      奇怪耶  
      旅行不花錢那你來台灣幹嘛啊?  
      都免費送錢了還要省什麼?  
     
      不過  
      就不知道是否比較年長的人就是了  
      五千元閉眼一下就花掉了  
      有什麼好煩惱的

2. **发言者 2**（回复第 1 条）：「不要一次旅行中花完」意指想玩台

3. **发言者 2**（回复第 1 条）：灣2次以上吧,這是好事

4. **发言者 3**（回复第 1 条）：妳的解讀能力……..有很喜歡把自己

5. **发言者 3**（回复第 1 条）：的想法套在陌生人身上

6. **发言者 3**（回复第 1 条）：\*又 很喜歡

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Printed imgage is not centered  
     
   After recently switching from the dt flatpak version to the AppImage, I can actually use the print functionality in combination with TurboPrint. But I’m having some issues with prints not being centered. See the example below, where - acccording to the print dialog - it should come out centered, but the actual print is decidedly not:  
     
   \[图片省略\]PrintDialog1431×958 431 KB  
     
   \[图片省略\]PXL\_20261207\_000904956s868×1156 495 KB  
     
   I double-checked and measured that the paper is Letter-sized \(8.5 x 11\), so I don’t see where else I might have gone wrong. Currently using the dt 5.6.2 AppImage and TurboPrint 3.0 on Linux Mint 22.4.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How does one make sense of Arduino 某社区 feed? \(not Discourse\)  
     
   In the six hours of Forum outage \(starting 14 hours ago, ending 8 hours ago\), I tried using Arduino's 某社区 server.  How does one read the flow or subject, question and answer?  It seems to me like a chat room with all the correspondence pouring into one feed.  Thank you.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knit Penguin  
     
   Keeping with our penguin theme this Christmas, I knit a wee penguin for my niece. He is about 6 inches tall. I used safety eyes instead of buttons. And left off the ornament hanger, but otherwise used this free pattern Penguin Ornament Kit - DIY Knitting Project \| KnitPicks  
     
   \[图片省略\]IMG\_20261201\_1430538821920×2560 838 KB  
     
   \[图片省略\]IMG\_20261201\_1428574941920×2560 946 KB  
     
   \[图片省略\]IMG\_20261201\_1428486141920×2560 948 KB  
     
   \[图片省略\]IMG\_20261201\_1428367051920×2560 741 KB

2. **发言者 2**（回复第 1 条）：Wow\! What a cuddly cutie\!

3. **发言者 3**（回复第 1 条）：Adorable \!

4. **发言者 4**（回复第 1 条）：Absolutely and cuddly-ablely adorable\!

5. **发言者 5**（回复第 1 条）：Aww. I bet your niece LOVES him\!

6. **发言者 6**（回复第 1 条）：He’s so sweet\!

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lets read the NEWS  
     
   Sup yall,  
     
   I thought it might be fun to discuss News Articles as we work on our way forward of reading\! Since online news sites are easy to access and typically free to read, I thought it might be fun to read and then discuss the implications\(Especially for those of us who live here.\)  
     
   With the introduction of the new forum, we can also keep things in smaller threads, so please feel free to post which ever news stories you are reading with a link so everyone can go to and read\!  
     
   But anyway, I’ll start with this. A topic from Easy NHK about how expensive food has become in Japan.

2. **发言者 1**（回复第 1 条）：One this that always get me when I read about price increases is how they always seem to blame the “filthy 外国人”. Like yea, Tourism COULD raise prices a little bit, but I super duper doubt the increase is causing the constant rising of prices. Greedy companies be greedy and can get away with it.

3. **发言者 2**（回复第 1 条）：in all fairness, they say the hotels have gone up in price due to the many foreign visitors. I’m not reading the sentence as foreign visitors being fault for the rest of what is mentioned in the article.  
     
   That being said, of course NHK Easy is not serious in-depth journalism, and I also dislike the general tendency of foreigner-bashing for pretty much any problem that surfaces

4. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   農林水産省  
     
   Pro tip. There’s only 11 ministries \(省\) in Japan and they’ll pop up in news articles all the time. Might be a good idea to throw them into your flashcard deck if that’s your thing.

5. **发言者 1**（回复第 1 条）：Todays topic is this one\! About this year new fashion words\!  
     
   I think the article is talking about a figure skating couple that people have given the nickname of “りくりゅう”. But it randomly talks about Cyber attacks and Im not quite sure how that is supposed to fit in with everything  else.

6. **发言者 1**（引用未收录发言）：Yea, after reading it again after lunch I kinda saw the jump they made. A sign of the particular downside of the Easy news.  
     
   But man, reading the NEWS news is rough for me. I can kinda understand but it is certainly hitting that vocab/grammar I dont use daily. On top of having A BUNCH of other unknown Vocab. Alas, we chip away.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ba25-logo  
     
   \[图片省略\]ba25logo1920×1080 1010 KB

2. **发言者 2**（回复第 1 条）：Really good on the lighting.  
     
   Keep going\!

3. **发言者 3**（回复第 1 条）：Looks good, nice work\!

4. **发言者 1**（回复第 3 条）：Perhaps I should mention that I had to manually rework the object containing your project’s logo because of an unclosed mesh where the text used to be. Otherwise orange rubber material was not working properly and there was not much cutout to be visible.

### 讨论 46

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

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Early morning sunlight in the forest.  
     
   While going through and cleaning out some old shots, I came across this one; Thought it might make a nice Play Raw.  
     
   \[图片省略\]P10007252223×1280 916 KB  
     
   P1000725.rw2 \(18.8 MB\)  
     
   P1000725.rw2.xmp \(17.5 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：\[图片省略\]P1000725\_012800×1750 1.24 MB  
     
   P1000725.rw2.xmp \(38.2 KB\)

3. **发言者 3**（回复第 1 条）：Hello,  
     
   Here’s my proposal; I tried to give it a slightly dreamy feel.  
     
   \[图片省略\]2019-10-22-P1000725\_LR1800×1220 1.71 MB  
     
   P1000725.rw2.lab.xmp \(14.7 KB\)  
     
   Greetings from the Luberon :fr:  
     
   Christian

4. **发言者 4**（回复第 1 条）：\[图片省略\]P10007252000×1333 734 KB  
     
   P1000725.rw2.xmp \(26,6 KB\)

5. **发言者 5**（回复第 1 条）：A quick play with Spektrafilm, but truth be told I prefer the first edit by 发言者 2 myself.  
     
   DT5.7P1000725.rw2.xmp \(13.7 KB\)  
     
   \[图片省略\]P10007252000×1335 726 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]P10007252047×1368 2.03 MB  
     
   P1000725.rw2.xmp \(11.7 KB\)

7. **发言者 7**（回复第 1 条）：Personal interpretation of Article 1.26.9  
     
   \[图片省略\]P10007251900×702 176 KB

8. **发言者 8**（回复第 1 条）：\[图片省略\]P1000725-output-2048px2048×1409 900 KB  
     
   With Filmulator:  
     
   Highlight Recovery 2  
     
   Shadow Rolloff Point 0.002568  
     
   DRama 100  
     
   White Clipping Point 0.4065  
     
   Shadow Brightness 446.4

9. **发言者 9**（回复第 1 条）：\[图片省略\]P10007251920×1314 1.58 MB  
     
   P1000725.rw2.xmp \(12.7 KB\)

10. **发言者 10**（回复第 1 条）：I know it’s not realistic, but warmer rays offer a bit of contrast to the cold of the season:  
     
   \[图片省略\]P1000725skaliert2000×1336 858 KB  
     
   P1000725.rw2.xmp \(12,6 KB\)  
     
   darktable 5.7.0\+2408~ge4f691d8f7

11. **发言者 11**（回复第 1 条）：\[图片省略\]P10007251920×1282 2.12 MB  
     
   P1000725.rw2.xmp \(8.6 KB\)  
     
   I guess realistic is out of the window for me also, make that light shine\! :slightly\_smiling\_face:

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rust and shapes at the railway  
     
   Here’s a small collection of photos from my recent time on a bridge over a railway :slight\_smile: I thought that I’d share these, since they all have a common theme of being very slightly abstract and full of lines. Which one do you like the most? Mine’s probably 6770, because it’s the most colorful one and the color harmony work well :smiley:  
     
   \[图片省略\]DSC\_67701920×1279 295 KB  
     
   \[图片省略\]DSC\_68061920×1261 315 KB  
     
   \[图片省略\]DSC\_67221621×1080 166 KB  
     
   \[图片省略\]DSC\_67771920×1279 372 KB  
     
   \[图片省略\]DSC\_67241582×1080 135 KB

2. **发言者 2**（回复第 1 条）：I agree - 6770 is my favourite also.

3. **发言者 3**（回复第 1 条）：I like 6777 - depth through blur, nice geometries.

4. **发言者 1**（回复第 3 条）：Yeah, I think that’s my second most favorite. The diamond plate pattern makes the picture for me :slight\_smile:

5. **发言者 4**（回复第 1 条）：6722 :\+1:

6. **发言者 5**（回复第 1 条）：6777 for me. I like the texture of the rusted diamond plate.

7. **发言者 6**（回复第 1 条）：6777

8. **发言者 7**（回复第 1 条）：6777 for me, love the patterns and rusty colors :blush:

<!-- samples:end -->

