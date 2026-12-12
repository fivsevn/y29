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

<!-- intake-request:intake-cd5ca7f19c5344f4856e295671e08364 -->
<!-- samples:start -->

采集时间：2026-12-13 01:02:15（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Skyrocketing hardware costs: What this means for the Wikimedia communities in 2027 and beyond

2. **发言者 2**（回复第 1 条）：3 times the hardware cost, that's wild. I do wonder if it's ever going to be better again, this is unsustainable and eventually must even be unsustainable for the big players.

3. **发言者 3**（回复第 2 条）：Tripled is a big word. The increase that I see is 35% in consumer hardware \(The same pc that I bought a couple of years ago 600 is now 950\) May be there is other shortage in the corporate that i don’t know.  
     
   From my understanding, may be they need more hardware due to agent activities, may they just renew it…

4. **发言者 4**（回复第 3 条）：Unlike PC hardware, the price of servers is much more dominated by storage and RAM cost.  It's not at all unusual to see servers speced with 1 TB of \(ECC\) RAM or 100 TB NVMe storage.

5. **发言者 5**（回复第 2 条）：I'm pretty sure that's the whole point, to make it unsustainable, because if we can't run our own hardware, then we can't run our own models either, and so, they will have a monopoly on automated thinking, and that is exactly, in my opinion, what the plan was to begin with.

6. **发言者 6**（回复第 1 条）：What it means is that almost a negligible part of their huge amount of assets will have to be spend on hardware.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Assassin  
     
   \[图片省略\]RENDER \(1\)864×1152 883 KB

2. **发言者 2**（回复第 1 条）：Love the artstyle \!

### 讨论 3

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

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: 此文已刪除  
     
   \[引用未收录发言\]  
   :  
   :

2. **发言者 2**（回复第 1 条）：怪怪的,問題不太像是因為第二胎是女兒...

3. **发言者 2**（回复第 1 条）：\[链接隐去\] 七年前文章

4. **发言者 2**（回复第 1 条）：\[链接隐去\] 四年前推文,好像都還好啊

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想用腾讯云企业账号？现在支持免费开通，简化申请流程，快速开启云服务体验。  
     
   同时提供阿里云 WAN 3 大模型使用支持，畅享 AI 创作能力，适合 AI 开发、内容创作及日常业务应用。  
     
   ✅ 腾讯云企业账号免费开通    
   ✅ 阿里 WAN 3 大模型服务-无敏感词限制    
   ✅ AI 应用与云服务支持    
   ✅ 快速对接，省心使用    
     
   有需要的朋友欢迎咨询了解！ 某社区 客服 \[某参与者\]

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 奇怪的習慣  
     
   發現如果太安靜有些人會睡不著  
   一定要有一些白噪音類似冷氣聲電風扇聲才睡得著  
   甚至有人邊放Podcast邊睡  
   但這樣睡眠品質會好嗎？

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：carseat cover  
     
   I am making a carseat cover, and looking at the instructions, I am feeling a little overwhelmed by the fact that near the end, I am supposed to pick up over 300 stitches on the sides. I am only just beginning this project, but I was wondering, could I just do 4 stitches of ribbing on each side instead of picking up all those stitches at the end? Would the result be the same? Here is an excerpt from the pattern, it is Ravelry: Little Mouse Carseat Poncho pattern by Weiyan Huang  
     
   With RS facing, pick 306 sts on each side of the border, work 2x2 rib stitch for 10 rows. Bind off.

2. **发言者 2**（引用未收录发言）：You can do that, make the car seat cover in one piece. I don’t see that there would be any shaping at the shoulders so you can knit up the front, make the hood opening and continue down the back. Use the directions for the size of the opening for the head.  
     
   I’ve had the Azel pullove on my favorites list for too long. It’s an adorable and useful top.

3. **发言者 1**（回复第 2 条）：I made several of the Azel pullover, including one for myself, but it just looked to "boxy’ on me, so I gave it to my mother-in-law. Thanks for the advice on making the carseat cover- I was getting a little ahead of myself, but it is good to know what to do when I get there. :slight\_smile:

4. **发言者 2**（回复第 3 条）：Please post a photo when you finish. This is such a good idea for children in car seats.

5. **发言者 1**（回复第 4 条）：I will post one for sure, but I finally figured out why the ribbing is recommended around the sides/top. I saw a carseat cover today that was tight around the bottom, and the only way to do that in knitting is to rib it all the way around.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wondering about diy generator windings  
     
   I learned about coils area x loops long ago along with a wire in a changing field being affected less.  
     
   Then I see Robert Murray-Smith's serpentine coil \[链接隐去\]  
     
   and I wonder if turning a magnetic field inside of wires with 2 diodes at each end attached to \+ and - heavy wire rings at each end. DC generation.  
     
   I have quarter-circle super-magnets from old dead HD's and noticed that 2 of those on opposite sides of a circle would make 4 poles with field all around. Those could be stacked, the total field cylindrical allowing for long induction wires \(or bundles\) .. would that work without and as well as loops around the rotor?  
     
   Am I clear about any of this?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Am I clear  
     
   I pushed your text into an a.i. machine, which had this to say \(i couldn't get it to do a simple line drawing\):  
     
   \[图片省略\]image1312×1199 304 KB  
     
   It looks cartoonish.

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   I pushed your text into an a.i. machine,  
     
   And the idiot proved it don't know practical physics.  
     
   There is more room for pickups on the outside and stronger field there too. The center is where the rotor shaft should go and I see no diodes or power bus rings.

4. **发言者 2**（回复第 3 条）：\[图片省略\] 发言者 1:  
     
   it don't know  
     
   \[happy face\]

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有没有能写未来纪实文学的肥哥 \(;´Д\`\)

2. **发言者 2**：\( ﾟ∀。\)777什么叫未来纪实文学  
     
   但我确实是在写类似的69903486

3. **发言者 3**：未来纪实文学是什么\( ﾟ∀。\)  
     
   未来主义纪实文学？

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：To Track Study or Not  
     
   Hello\! I’m a bit lost on if I want to continue tracking study or not. I’ve been doing this for a little over a year now, including things like Anki, 某社区, and other various things.  
     
   I’ve seen some definite benefits, like keeping me consistent. It pains me to see a blank space so I’ll do as much as I’m up for on off days. I also like to see what areas I’m lacking time in \(for me, listening and speaking…\), and seeing the days I read/watch something, keeping track of media \(something I did ish with native content anyways\).  
     
   However, for the past couple of months it’s felt more like a chore. I feel like I can’t just enjoy something in Japanese without sitting down and timing it, treating it more like study. Thinking about accurate timing, or what should count towards timed during more passive things, kind of takes a bit of fun out of it.  
     
   What are y’all’s thoughts on tracking long term?

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Offidia – Offline Notion alternative in a single HTML file

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：发言者 1 Lines: generate editable NPC barks offline in the editor \(game ships plain text\)  
     
   Hi all. I made a small editor plugin for a chore I kept putting off: the dozens of short NPC lines every game needs \(greetings, shop pitches, goodbyes\).  
     
   You write a bit of lore, a few character sheets and some situations with example lines. A local model writes the lines on your CPU in the editor. You edit them, then export JSON or a translation CSV. Nothing AI ships in the game, so there’s no size or performance cost for players.  
     
   Honest numbers: on a 2020 laptop CPU, Qwen3-4B writes 56 lines in about 9 minutes and about 2 in 3 are keepers. Think of it as a fast first draft: keep the good lines, tweak a few, regenerate the rest.  
     
   It’s version 0.1 and I’d really like to know what would make it useful for your project. What situations do your NPCs need lines for, and what would you want it to export?  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   发言者 1 Lines: offline NPC line generator for Godot 4 by 发言者 1-dev-ai  
     
     Hundreds of editable NPC lines, written offline in the Godot editor. Your game ships plain text.

2. **发言者 2**（回复第 1 条）：I’m curious what value this offers for the $5 price. Could I not just use an AI in the browser to write my lines and have it make a JSON, or even just run Qwen locally and write the lines?

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Formally Verifying Authorization Decisions with Verus  
     
   With all the hype around formal verification recently, I felt like it's important I share this since it constitutes what I believe to be a best-in-class formal verification effort of a real-world production system.  
     
   \*Full disclosure on conflicts of interest: the author of this post is my PhD advisor, and I contributed a microscopic amount to this effort as an intern \(though I had no editorial say on this post\)

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Giant Forest Creature  
     
   \[图片省略\]Render41920×1080 2.78 MB  
     
   Main Render  
     
   \[图片省略\]Strona 31920×1080 2.13 MB  
     
   textured with Ucupaint entirely in Blender \(except cavity mask, baked in 3dCoatTextura\)  
     
   \[图片省略\]Strona 21920×1080 1.13 MB  
     
   14mln faces \(voxel remesh workflow\)  
     
   Another personal project. Modelled and textured in Blender 5.3. with small help of 3dCoatTextura for cavity mask.  
     
   Trees were made in PlantFacroty.  
     
   Rendered in EEVEE

2. **发言者 2**（回复第 1 条）：Amazing creature\! I love it. :100:

3. **发言者 1**（回复第 2 条）：Thank You :slight\_smile:

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 雙胞胎姐姐懷孕  
     
   如題，她懷孕後我一直夢到自己也懷孕了，  
   以前我一直覺得雙胞胎沒有什麼共感，  
   但現在發現好像還是有的，  
   不知道有沒有人有相同經歷  
   -----  
   Sent from 某社区X on my Android

2. **发言者 2**（回复第 1 条）：? 鬧版

3. **发言者 3**（回复第 1 条）：去媽佛

4. **发言者 4**（回复第 1 条）：沒有，婚姻點咧？難道你要共享老公？

5. **发言者 5**（回复第 1 条）：該不會你姊夫認錯人

6. **发言者 6**（回复第 1 条）：傻眼 @@

7. **发言者 7**（回复第 1 条）：你可能睡太死，晚上有人進來都不知道?

8. **发言者 8**（回复第 1 条）：我希望身邊常常有美女,而且要是事實不是夢\!\!\!

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我看友善的不错，但价格有点高，有没有 300~400 以内的？

2. **发言者 2**：有闲置笔记本吗 说白了旁路由就是只有一个单网口的主机 用闲置笔记本 kvm 或者虚拟机装一个 openwrt 体验体验得了  没啥好折腾的 确定有需求之后再花钱

3. **发言者 3**：cmcc\_rax3000m-emmc  
     
   不到 200  
     
   我刷的这个固件 可以自定义

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#395 : Marathon toujours debout, les bugs de Dune Awakening \(du Funcom quoi\), un court métrage Valorant et Ananta  
     
   Article publié sur :			Torréfaction \#395 : Marathon toujours debout, les bugs de Dune Awakening \(du Funcom quoi\), un court métrage Valorant et Ananta - 某社区.fr  
     
   Cette semaine : Marathon toujours pas mort, Dune Awakening et ses bugs, Fortiche \(Arcane\) réalise un court métrage Valorant, Star Wars : le jeu de rôle culte s’offre un lifting gratos, ANANTA 8 minutes de gameplay, Nvidia sort Reflex 2, MarkdownPoint, Arke, Justice reparle de GTA 6, Jean-Michel Jarre - Révolution\(s\), et le plat pays privé de Cloudflare.

2. **发言者 2**（回复第 1 条）：\[图片省略\]

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 減脂真的不用餓肚子  
     
   \[引用未收录发言\]  
   : 實驗下來先把睡覺管好吃東西都吃原型食物  
   : 兩個都做好了再來累積運動習慣重訓快走等  
   : 這些做好其實體脂超容易就降下來  
   : 但就是需要累積好的生活習慣  
   : 也不用一次都一定要做到極致就一餐一餐慢慢練習  
   : 往前幾分鐘幾分鐘睡練習  
   : 慢慢來反正都是跟自己比  
   : 真的不要再看社群一直焦慮自己身材了  
     
   : → alittleghost: 少吃不運動也會瘦                    111.71.10.254 12/11 16:52  
     
   這種觀念可能有點大錯特錯  
     
   實際上，最好還是要設法均衡飲食，怕吃太胖的話，可能會攝入過多脂肪的（如油炸食品  
   或用很多油料理的）少吃一點吧...  
     
   但要因而捨掉運動的話，會衍生其他健康憂患（例如：少吸收維他命Ｄ），搞不好可能產  
   生不必要的風險  
     
   因此最好是不要這樣做，不然後果不堪設想...

2. **发言者 2**（回复第 1 条）：會胖主要還是吃過多碳水 油是還好

3. **发言者 2**（回复第 1 条）：油炸食品最傷的是那層澱粉外皮

4. **发言者 3**（回复第 1 条）：歲數對減肥的效果也很有差啦

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Using CC11011 with UNO Q  
     
   Ok so if I want to I can put a cc11011 on it?

2. **发言者 2**（回复第 1 条）：Yes, you can do that.

3. **发言者 1**（回复第 2 条）：do you know how to wire it and program it

4. **发言者 3**（回复第 1 条）：Are you talking about one of these?  
     
   \[图片省略\]Screenshot 2026-12-11 at 10.09.44 AM986×934 76.7 KB

5. **发言者 1**（回复第 4 条）：no I am talking about the module that looks like  
     
   \[图片省略\]image179×190 34.5 KB

6. **发言者 3**（回复第 5 条）：That is easily interfaced to the Q as it is 3V3 logic compatible.  
     
   I'm beginning to get a sense of what your cyberdeck intent is.

7. **发言者 1**（回复第 6 条）：I just don't know what library to use to controller the cc11011

8. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 1:  
     
   wire it and program it  
     
   Wiring is just SPI and GDO. Program to do what?

9. **发言者 1**（回复第 8 条）：I want it to send a hello in the air like a coded message

10. **发言者 4**（回复第 9 条）：\[图片省略\] 发言者 1:  
     
   like a coded message  
     
   I suggest you to spend some time to learn what CC1101 is and what it can be used for.

11. **发言者 1**（回复第 10 条）：ok thank you just what library to use for it

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：做了个很奇怪的梦  
     
   梦里我是个大胸翘家少女，走夜路被陌生壮大叔带回家  
     
   大叔家里还有个撸铁小哥  
     
   大叔去洗澡了，让我和小哥玩  
     
   玩的什么我忘了，但是小哥让我摸他胸肌  
     
   还没上手摸，有点尿急  
     
   找到淋浴间旁有便器，便准备尿尿  
     
   正在淋浴的大叔遮着私处盯着我看，后面的小哥似乎想拦着我  
     
   我“都是男的有什么关系”并掏出牛子  
     
   三个人都一脸茫然，美少女怎么有牛子

2. **发言者 2**：最近gay梦大量发生你们有什么头绪吗  
     
   是不是有人在自来水厂了加东西了

3. **发言者 3**：gay

4. **发言者 4**：所以你尿了吗\|∀ﾟ

5. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   \( ´д\`\)被美少女的大牛子吓醒了，然后起床尿的

6. **发言者 5**：居然没有美少女撅大叔和小哥的发展吗\( ´\_ゝ\`\)

7. **发言者 6**：\( \`д´\)扶她出去

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Don McLean  
     
   \[图片省略\]  
     
         BBC News  
       
     
       
       \[图片省略\]  
     
   Don McLean, singer of American Pie, dies at 81  
     
     US folk singer Don McLean, whose songs include the 1971 hit American Pie, has died aged 81.

2. **发言者 2**（回复第 1 条）：Bye bye Mr American Pie

3. **发言者 3**（回复第 1 条）：Cripes, it’s not been a good week.  Quite the song writer. RIP  
     
   I feel the answer to the “What are you listening to?” thread for me is mainly all the people who have died lately.

4. **发言者 4**（回复第 1 条）：Sadly, ‘tis the season:face\_with\_diagonal\_mouth:  
     
   My mother played American Pie over and over back in the day. I still have her original copy in my collection, not been played for decades.  
     
   Perhaps I should correct that tomorrow.  
     
   RIP Don Mclean

5. **发言者 5**（回复第 1 条）：RIP Don McLean …a vynil day tomorrow, we have most of his albums on original vinyl. He was another act I saw at the rainy and windswept Great Western Express Festival Lincolnshire 1972, American Pie was fabulous and we were all singing along. Great Memories.

6. **发言者 6**（回复第 1 条）：My first proper girlfriend used to play Don’s AP album a lot - particularly Vincent. Many happy afternoons over the old mono portable. I imagine the same for many teen couples back then.  RIP Don.

7. **发言者 7**（回复第 1 条）：American Pie and Vincent were two songs which contributed to the soundtrack of my teenage years. Whenever I hear them, I’m transported back there.  
     
   Thanks for the music Don\! RIP.

8. **发言者 8**（回复第 1 条）：Sad news.  D and I went to hear him play at The Royal albert Hall about 10 years ago. Farewell Don and thanks for the music.

9. **发言者 9**（回复第 1 条）：Very sad. He had concerts arranged in the UK for next year.  
     
   I remember we spent an English lesson at school, when I was about 15, analysing the lyrics to AP. Our teacher must have been a fan.

10. **发言者 10**（回复第 1 条）：His was the most boring concert we’ve ever been to.  
     
   Just sat on a chair in front of 1200 and sang , no backup lighting etc no atmosphere .  
     
   I like his songs but paying for that no

11. **发言者 11**（回复第 1 条）：RIP Don ‘American Pie’ McLean…..:musical\_score::musical\_notes::musical\_note:  
     
   \[图片省略\]IMG\_07573024×4032 2.23 MB

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Blue Room at Stourhead  
     
   Stourhead \(house and estate owned by the UK National Trust have decorated the house for Christmas.  Here’s my offering…think blue \(including the “snow”\), and fairly dim lighting…or do you own thing.  
     
   Here’s my offering \(after a lot of random messing about\):  
     
   DSCF3778.RAF \(34.4 MB\)  
     
   \[图片省略\]DSCF3768-DT1919×1270 1.57 MB  
     
   DSCF3778.RAF.xmp \(1.6 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Wrong raw shared…

3. **发言者 3**（回复第 2 条）：Just noticed, I said “huh\!” when opening the wrong one. My wife “something happening?”  
     
   But wrong file is nice too …

4. **发言者 1**（回复第 1 条）：OOOPPPPS  
     
   Correct files here:  
     
   DSCF3768.RAF \(34.1 MB\)  
     
   DSCF3768.RAF.xmp \(15.5 KB\)

5. **发言者 4**（回复第 1 条）：\[图片省略\]DSCF37682048×1365 1.53 MB  
     
   DSCF3768.RAF.xmp \(12.7 KB\)

6. **发言者 5**（回复第 1 条）：Greycard:  
     
   \[图片省略\]DSCF3768-12048×1365 1.82 MB  
     
   DSCF3768.RAF.gcd \(20.2 KB\)  
     
   Update: more colors

7. **发言者 6**（回复第 1 条）：\[图片省略\]DSCF37682000×1383 923 KB  
     
   DSCF3768.RAF.xmp \(22,0 KB\)

8. **发言者 7**（回复第 1 条）：\[图片省略\]BlueRoom\_PIX2058×1436 458 KB  
     
   I kept it dark and blue…

9. **发言者 8**（回复第 4 条）：FerrumPix and GIMP  
     
   \[图片省略\]DSCF3768 FerrumPix and GIMP \(jpegli\)3000×2000 1.04 MB  
     
   First, you have to remove the color cast

10. **发言者 9**（回复第 1 条）：\[图片省略\]DSCF37681920×1312 1.33 MB  
     
   DSCF3768.RAF.xmp \(14.1 KB\)

11. **发言者 10**（回复第 1 条）：\[图片省略\]DSCF37681500×1000 254 KB  
     
   DSCF3768.raf.xmp \(11.1 KB\)  
     
   Oh, Darn\! I need to add blue ink to the printer again… :rofl:  
     
   Edit: My editor reminded me that printers have Cyan, Magenta, and Yellow pigments. I stand corrected. :sunglasses:

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: The Great SVG Bird Race on the AI Frontier

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Reminder: London meetup tomorrow at 1pm  
     
   Link: \[链接隐去\]

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Park Christmas Tree  
     
   A snowy park tree at Christmas.  Blender 5.3.0, Cycles render.  
     
   \[图片省略\]park tree-22c1920×1080 3.87 MB  
     
   \[图片省略\]park tree model1916×1076 1.74 MB  
     
   \[链接隐去\]

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hand painted Ornaments- Holiday Make-Off 2026  
     
   Here’s my entry for the holiday make off challenge for 2026. These are wooden hand painted Ornaments I made with metallic acrylic paints I bought from Michael’s craft store a few days ago. To make for a swap I am doing on swap bot.  
     
   \[图片省略\]20261204\_0717271920×2560 853 KB

2. **发言者 2**（回复第 1 条）：Cute, I like the dapper penguin. :purple\_heart:

3. **发言者 3**（回复第 1 条）：Cute. My favorite is the snowman\!

4. **发言者 4**（回复第 1 条）：Cute penquin\!

5. **发言者 5**（回复第 1 条）：awww, cute\!  
     
   thx for sharing ~

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Warum wird alles Mittwoch Abends hochgeladen?  
     
   Beim Blick auf den Uploadplan wünsche ich mir gerne etwas mehr Aufteilung auf die anderen Tage, im speziellen hier bezogen auf die Talkformate.  
     
   Nächsten Mittwoch sollten innerhalb einer Stunde Nerd Quiz, Kino Plus Sonderfolge und der Gametalk hochgeladen werden. Wäre doch schön wenn hier ein paar Formate mehr Spotlight an einem Montag oder Dienstag Abend \(wie früher Gametalk\) bekommen würden. So hat man als Konsument eventuell auch mehr Zeit mehreres anzuschauen. Mittwoch Abend bin ich beispielsweise gut bedient mit dem Angebot aber Montag Abend wär so ein Format doch auch schön.  
     
   Liebe Grüße,

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：这是一个我为自己、也为同样在找副业方向的人做的导航站点——\*\*招副业（zhaofuye.cc）\*\*。它不做“晒收入”或“拉人头”的事，核心思路是：\*\*先把一个平台的模式、准入条件、收入结算和主要风险拆开看清楚，再决定要不要投入时间\*\*。  
     
   站点目前收录了\*\*上百个副业平台\*\*，覆盖的赛道比较杂，但基本都遵循“可查证、有入口、能结算”的筛选逻辑。主要分类包括：  
     
   - \*\*AI 数据与标注\*\*：Appen、Remotasks、Toloka、Outlier、DataAnnotation.tech 等，适合有语言或专业背景、能接受项目制节奏的人。  
   - \*\*技能接单与服务外包\*\*：Upwork、Fiverr、Freelancer、程序员客栈、电鸭社区、云工等，覆盖开发、设计、翻译、营销、咨询等可交付技能。  
   - \*\*视觉素材与数字商品\*\*：Shutterstock 类图库、Creative Market、Envato、UI8、主题商店、按需印制平台等，适合有设计、摄影或数字产品制作能力的人。  
   - \*\*内容创作与自媒体\*\*：某社区、某社区、某社区、公众号/Newsletter 平台、网文平台、短剧平台等，从流量分成到付费订阅都有涉及。  
   - \*\*电商推广与带货\*\*：Amazon Associates、淘宝客/京东联盟类 CPS、某社区 Shop 联盟、某社区蒲公英等，按成交或线索结算。  
   - \*\*广告变现与发布商联盟\*\*：Google AdSense、Mediavine、Ezoic、百度联盟等，面向有独立站点或内容流量的发布商。  
   - \*\*音频与配音\*\*：配音试音市场、播客托管与广告平台、有声书制作平台等。  
   - \*\*知识付费与课程\*\*：课程托管平台、会员社群工具、机构合作类课程平台等。  
     
   浏览任何一个收录站点，你看到的不是一句“这个能赚钱”，而是一份\*\*结构化的核查笔记\*\*：官方入口在哪、当前准入条件是什么、收入怎么算、结算周期和提现门槛如何、有哪些常见的坑或地区限制。这样你在点进一个平台之前，就能先判断它跟自己的时间、技能和风险承受度是否匹配，而不是盲目注册试错。

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 抱怨物價太貴，政府都不想辦法嗎  
     
   \[引用未收录发言\]  
   : 台灣的物價愈來愈貴  
   : 便當一在漲價  
   : 今天去自助餐  
   : 隨便點幾樣菜140元  
   : 蘋果、葡萄也是超貴的  
   : 為何政府不開放便宜的蘋果、葡萄進口呢  
   : 公務員是不是不知道  
   : 物價超貴的  
   : 不想辦法  
   : 進口一些便宜的蘋果、葡萄嗎  
   : 中國的蘋果、葡萄比較便宜不進口嗎  
   : 韓國都買中國的蘋果吃  
   : 總不能韓國能吃、台灣不能吃吧  
     
   以前時薪 $80-$90 年代  
   一個自助餐便當大約落在 $70-$85  
   對比目前的物價和人事成本  
   現在是法定最低時薪是 196 元  
   明年（1 月 起）最低時薪將調漲為 205 元（最低月薪 30,900 元）  
     
   扣掉食材成本,人事店租, 今年暴漲的食用油錢, 水電  
     
   真的能賺的也不多，現在餐飲業真的很難經營  
     
   如果一個行業很好賺  
   相信會如雨後春筍遍地開花，大家搶著做  
   但實際是，店越收越多，年輕人越來越少人願意從事餐飲業  
   各產業大缺工  
   表示有很多隱藏成本是您所不了解的

### 讨论 30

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

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：正在噼里啪啦激烈的打街霸。室友A在后面看  
     
   被对面的杰米凹了黄血ca死了。杰米的大招动画大致上是揍你几拳然后扣着喉结一挖，看上去很痛。  
     
   室友A默不作声的走开，过了一会发出干呕声。  
     
   这个弱智按自己喉结差点没给自己按吐\(　^ω^\)

2. **发言者 2**：真的假的 我扣扣看\( ﾟ∀。\)

3. **发言者 3**（回复第 2 条）：\[引用第 2 条\]  
     
   吐了吗？

4. **发言者 2**：呕

5. **发言者 3**：\(\`ヮ´ \)σ\`∀´\) ﾟ∀ﾟ\)σ

6. **发言者 2**：作死按多了两下感觉胃都要咳出来了\( ´д\`\)md

7. **发言者 1**：\(\`ヮ´ \)σ\`∀´\) ﾟ∀ﾟ\)σ

8. **发言者 4**：卧槽还真是\\\( ﾟ∀。\)/给我学到了

9. **发言者 5**（回复第 2 条）：\[引用第 2 条\]  
     
   Jql，win！

10. **发言者 6**：\(\`ヮ´ \)σ\`∀´\) ﾟ∀ﾟ\)σ

11. **发言者 7**：我去真的想吐

### 讨论 32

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

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New Mobile Beta UI Feedback  
     
   Hello\! I just installed the new app version and saw the beta UI. It looks quite nice, but I immediately feel I’m missing information I was previously relying on the home screen.  
     
   I want to have the hourly forecast on the home page because I try to do my reviews throughout the day to keep them in more manageable chunks. Instead only the daily forecast is available right now.  
     
   I also want the daily activity view on the home page, because I use this to throttle my reviews and lessons. This would be less important to me with an explicit feature to meet that need though, specifically:  
     
   I have a target range of reviews I want to do every day, based on my time budget  
     
   I stop for the day once I’ve hit in that range, and let the rest roll over to tomorrow  
     
   I only start new lessons when I’m running lower on reviews and need to raise my review load again  
     
   I can’t handle this just by lowering the number of new lessons per day because I want to try to roughly balance the grammar and vocab progress which means going roughly 1:10, and I can’t set it to a fractional amount of grammar lessons per day.

2. **发言者 1**（回复第 1 条）：My other piece of feedback is much less important, just a minor UI visual issue: if you enable both grammar and vocab in fraction mode on the progress widget, it can overflow due to the width of the numbers growing the list items, which doesn’t look nice\!  
     
   \[图片省略\]image\_1ceff14adb7179cf1179×936 25.9 KB

3. **发言者 2**（回复第 1 条）：I preferred that all my progress and stats were on one page with study and review, but it is ok, the new UI looks cleaner.

4. **发言者 3**（回复第 1 条）：Hello 某社区 team. First of all, thank you so much for working hard to make 某社区 better and better.  
     
   I agree with the OP that some info is now missing from the home screen. In my case it’s now found in profile&gt;stats&gt;progress.  
     
   I understand we all have different preferences on what should appear on the home screen. Would you consider making this customisable?  
     
   Thank you\!

5. **发言者 4**（回复第 1 条）：it seems better to me to keep the website and mobile design as uniform as possible while still adapting to the specifications of each format

6. **发言者 5**（回复第 1 条）：The magnifying glass at the top of Dashboard acts a search and you can do everything through there\! Does that help you out any?

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Connecting Headphone Amp to Naim Amp  
     
   I have recently replaced the stock tubes in my Darkvoice 336 SE with a Sylvana 6sn7 Chrome Top and a US RCA 6as76 and it has been transformative using Sennheiser HD650 it’s the first time I can remember listening to headphones and not feeling I’m missing something.  
     
   Currently using MacBook Pro running Audivana connected to a Gustard A18 Dac and very happy now here’s my problem the Darkvoice has only one input and I want to connect my turntable so will need to connect the amp to my Nat 3 using Tape in/out but will it a\) allow my switch between sources and b\) affect the sound of the Darkvoice?

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Historic Farmhouse Room  
     
   I have a little challenge, an old shot from 2014 Detmold Open-Air Museum.  
     
   It’s a bit difficult because of the contrasts and the WB.  
     
   darktable 5.7.0.2556 so be careful.  
     
   \[图片省略\]1408\_FreilichtmuseumDetmold\_021\_raw-denoise3233×2160 782 KB  
     
   1408\_FreilichtmuseumDetmold\_021.NEF \(27,1 MB\)  
     
   denoised:  
     
   1408\_FreilichtmuseumDetmold\_021\_raw-denoise.dng \(48,3 MB\)  
     
   1408\_FreilichtmuseumDetmold\_021\_raw-denoise\_01.dng.xmp \(68,7 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：\[图片省略\]1408\_FreilichtmuseumDetmold\_0211920×1314 997 KB  
     
   1408\_FreilichtmuseumDetmold\_021.NEF.xmp \(23.8 KB\)

3. **发言者 3**（回复第 1 条）：\[图片省略\]1408\_FreilichtmuseumDetmold\_0212200×1650 2.07 MB  
     
   1408\_FreilichtmuseumDetmold\_021.NEF.xmp \(23,1 KB\)

4. **发言者 4**（回复第 1 条）：1408\_FreilichtmuseumDetmold\_021.linear.dng.xmp \(15.6 KB\)  
     
   \[图片省略\]1408\_FreilichtmuseumDetmold\_021.linear2048×1367 1.2 MB

5. **发言者 5**（回复第 1 条）：My play DT 5.7 non AI denoising. I used AgX as the tone mapper to give myself control of the white and black points. I toned down the color tint with color zones.  
     
   1408\_FreilichtmuseumDetmold\_021.NEF.xmp \(21.8 KB\)  
     
   \[图片省略\]1408\_FreilichtmuseumDetmold\_0211999×1402 462 KB

6. **发言者 1**（引用未收录发言）：Looks promising, I will try it.  
     
   GL Wolf

7. **发言者 1**（回复第 3 条）：Very colorful, I must inspect the xmp.

8. **发言者 6**（回复第 1 条）：\[图片省略\]1408\_FreilichtmuseumDetmold\_0212113×1440 1.04 MB  
     
   \[darktable 5.7.0\+2603\] 1408\_FreilichtmuseumDetmold\_021.NEF.xmp\|attachment\]\(\[链接隐去\] \(18.1 KB\)  
     
   I tried to lighten the darker parts a bit, but there’s a whole lot of noise you’ve got to deal with when doing that…  
     
   EDIT: Played a bit more with the colours.

9. **发言者 1**（回复第 5 条）：I hate color noise but accept the luminance noise.  
     
   Thats why I have the file with AI denoised.

10. **发言者 2**（回复第 1 条）：\[图片省略\]1408\_FreilichtmuseumDetmold\_0211919×1314 1.27 MB  
     
   1408\_FreilichtmuseumDetmold\_021.NEF.xmp \(14.3 KB\)

11. **发言者 1**（回复第 10 条）：How do you have removed the various colorcasts?  
     
   Edit: I see its all about toning …

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: GitHub's hosted macOS runners are out of capacity  
     
   I've noticed a trend of GitHub-hosted macOS arm64 runners failing to pick up jobs for about a month. In the last week, about 46% of our macOS CI jobs have been cancelled due to capacity constraints. I appreciate the amount of effort it takes to keep the system running in the wake of masses of generated repos, but this is slowing down our build verification process, and we're considering looking into alternatives to keep our operations running smoothly.I'm curious whether others here are also affected by this, and whether you've already voted with your wallet and gone with something else. Any tips welcome.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Zellij: Our position on Rex and Superlogical

2. **发言者 2**（引用未收录发言）：I think he already explained it in this thread: \[链接隐去\]

3. **发言者 3**（回复第 2 条）：Leaving the question of trusting millionaire entrepreneur 某参与者 on his word alone, that doesn't explain at all what motivation do the investors have, if not aggressively monetising later on, or hoping for a repeat of terraform, a megacorp buyout.

4. **发言者 4**（引用未收录发言）：perhaps you are unfamiliar with the origin of that term.   
     
   the original "extend" phrase refers to making incompatible changes to open protocols, but rex has been doing the opposite of that with their OSC extensions \(zellij has adopted the program status protocol too\).

5. **发言者 5**（引用未收录发言）：&gt; I agree the Zellij author is throwing a needless tantrum  
     
   Not sure where you’re reading this in Mitchell’s immaculately kindly written post TBH.

6. **发言者 3**（回复第 4 条）：I don't think that distinction is super relevant. If you implement a dozen new extensions that no single other terminal supports all at once, you have achieved vendor lock-in all the same.

7. **发言者 6**（引用未收录发言）：Yes investors like to see what sticks. But once it sticks they want 10x\+ their money back to cover all the ones that didn't stick.

8. **发言者 7**（引用未收录发言）：Does he \*need\* to do anything, though?  As a happy daily ghostty/zellij user \(who has been test driving rex and hadn't realized zellij had a terminal now\), I'm just glad there are more choices in the ecosystem.  I'm glad there is a free and open choice I can make if Mr. H's model \(or lack thereof?\) bothers me enough.  
     
   He doesn't owe us anything. Nor does the zellij community.

9. **发言者 8**（回复第 1 条）：\[Previously\]\(\[链接隐去\] "since no one else has pointed it out yet, Rex is fashware"    
   \[链接隐去\]  
     
   I'm disappointed. Discussing Rex without even mentioning their ideological ties is platforming them.

10. **发言者 9**（回复第 1 条）：All this discourse is great, I still just use tmux 🤷

11. **发言者 10**（回复第 9 条）：Yup.. The name itself feels like a blatant dog whistle. Tech millionaires keep patting each other's backs. Disappointing times.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：First Archviz  
     
   \[图片省略\]Ceiling4\_gv007\_-Camera\_005\_00041920×1920 600 KB  
     
   \[图片省略\]Ceiling4\_gv007\_-Camera\_005\_00011920×1920 653 KB  
     
   \[图片省略\]Ceiling4\_gv007\_-Camera\_005\_00051920×1920 442 KB  
     
   \[图片省略\]Ceiling4\_gv007\_-Camera\_005\_00081920×1920 556 KB  
     
   \[图片省略\]Ceiling4\_gv008\_-Camera\_005\_00051920×1920 447 KB  
     
   \[图片省略\]Ceiling4\_gv006\_-Camera\_005\_00021920×1920 681 KB  
     
   \[图片省略\]Ceiling4\_gv006\_-Camera\_005\_00011920×1920 767 KB  
     
   \[图片省略\]Ceiling4\_gv006\_-Camera\_005\_00041920×1920 740 KB  
     
   First real archviz project of full apartment, these are some renders

2. **发言者 2**（回复第 1 条）：Looks good\!

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Schickt uns eure Spofity-, Twitch- 某社区-Wrappeds usw. \| Einstimmung auf die GAME AWARDS 2026  
     
   Moin Menschen, morgen steht die alljährliche lange Nacht der GAME-AWARDS an. Im Anschluss an die Verleihung der GOLDEN BEANS 2026 werden ein paar Bohnen \(darunter ich\) von 23 bis ca 1:30 Uhr ein illustres Einstimmen auf eben jene Veranstaltung live im Stream vornehmen. Während wir gerade gegen Ende hin vor allem auf die Show blicken wollen und werden, haben wir zu Beginn Zeit für Fragen, Chatting, Blödelei.  
     
   Und ich dachte, wenn ihr Lust habt, schauen wir in eure Spotify-, 某社区-, Twitch- usw. Wrappeds rein und feiern euch für das, was ihr feiert \(hoffentlich RBTV:D\).  
     
   Also schickt gerne Screenshots in den Thread:\) Vlt macht uns das allen ja Spaß und wir machen es kommendes Jahr nochmal \(vlt auch nicht, mal sehen:D\)  
     
   EDIT: ich weiß, das manche von euch ihre Wrappeds schon anderswo im Forum geposted haben:D teilt ggf einfach den Link hier nochmal pls\!

2. **发言者 2**（回复第 1 条）：Ähm was bedeutet „Wrappeds“?

3. **发言者 3**（回复第 1 条）：\[图片省略\]1009611080×2340 209 KB

4. **发言者 4**（回复第 1 条）：\[图片省略\]  
       某社区 Allgemein Sonstiges  
       
     
       
       \[1000062508\]   
   Das kann irgendwie nicht passen. Ich hab letztens mal geguckt das letzte Gronkh Video auf 某社区 habe ich vor 4 Monaten geguckt. Die andern gucke ich beinahe täglich  
       
     
       
       \[图片省略\]  
       Musik-Streamingdienste \(Spotify etc.\) Musik  
       
     
       
       \[8bf58c68-9\]   
   \[66423e54-5\]   
   \[f55b60df-6\]  
       
     
   \[图片省略\]10000627611044×1856 347 KB

5. **发言者 5**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 476 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]grafik1080×1920 177 KB

7. **发言者 7**（回复第 1 条）：\[图片省略\]  
               
     
   \[图片省略\]image1050×1647 272 KB

8. **发言者 8**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 342 KB

9. **发言者 9**（回复第 1 条）：\[图片省略\]10001560521036×1817 182 KB  
     
   :nun: ups  
     
   Dafür ist mein beliebtester Clip von 发言者 1  
     
   Sieh dir diesen Clip an\! 发言者 1 streamt The Legend of Zelda: Ocarina of Time\! \[链接隐去\]  
     
   Edit:  
     
   Spotify  
     
   \[图片省略\]e68472ce-f1080×1920 154 KB  
     
   \[图片省略\]e707f97f-71080×1920 201 KB  
     
   \[图片省略\]c3ed1ef6-c1080×1920 172 KB

10. **发言者 10**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 458 KB

11. **发言者 2**（回复第 1 条）：\[图片省略\]2026-12-01 12.35.56750×1333 95.1 KB  
     
   \[图片省略\]twitch\_061226c415×734 93.3 KB  
     
   \[图片省略\]2026-12-01 12.34.06 - Kopie903×1618 225 KB

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fw: \[問題\] 整理  
     
   ※ \[本文轉錄自 talk 看板 \#1h70juNb \]  
     
   作者: 发言者 1 \(发言者 1\) 看板: talk  
   標題: \[問題\] 整理  
   時間: Fri Dec 11 22:40:54 2026  
     
   最近又待業了  
   因為膝蓋退化性關節炎  
   目前的財產是一棟房子\(一千六百萬?\)  
   現金用到剩一百五十萬在老公帳戶裡面  
   老公月入四萬三  
   我老爸一個月給我兩萬五  
   我前同事說我若有工作就是上等人了  
   真的嗎

2. **发言者 2**（回复第 1 条）：頭噓

3. **发言者 3**（回复第 1 条）：有病記得看醫生

4. **发言者 4**（回复第 1 条）：重點是？@@

5. **发言者 5**（回复第 1 条）：\[链接隐去\]

6. **发言者 6**（回复第 1 条）：這啥廢文?

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：欲罢不能，我感觉我要起飞了

2. **发言者 2**：额度还多，简直不是人类

3. **发言者 1**：本来已经准备彻底迁移到 gemini neon 了，结果瞬间前任真香

4. **发言者 3**：主力 Claude Code，一直靠 PayPal 半价活动续费着当备用，没想到支棱起来了

5. **发言者 4**：确实是又快又准又省，再也受不了苦等 Neon 闷头干了

6. **发言者 5**：6.3 世一模。速度快，解决能力又强。我找不到继续打开 agy 的理由了。

7. **发言者 6**：疯狂蹬了一天，真香。

8. **发言者 7**：过一两周就飞不起来了

9. **发言者 8**：麋鹿测试怎么样

### 讨论 42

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

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Creating a timer to control a 12vdc motor when opening and closing  
     
   Currently we have a control box that when activated, opens and closes a door. It has a reversing solenoid in it which reverses polarity for open and close. We are trying to create a timed system for this solenoid so when the operator presses open, the motor will run for approximately 20 seconds and stops, but we are also wanting the timer to remember where it left off if the button is released and then once button is pressed again, it will continue the remaining time.  
     
   We will need something to control the open time limit and close time limit.

2. **发言者 2**（回复第 1 条）：does the operator need to keep the button pressed to open the door?

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   We are trying to create a timed system for this solenoid so when the operator presses open, the motor will run for approximately 20 seconds and stops  
     
   So do you have solenoid, motor or both?

4. **发言者 1**（回复第 2 条）：Yes, in order for the door to open or close, the operator needs to press and hold open or close

5. **发言者 1**（回复第 3 条）：We have the solenoid and motor already.

6. **发言者 4**（回复第 5 条）：We all know how motors work, but how does a solenoid, which is a coil of wire and a moving piece of metal make the motor reverse it's rotation?

7. **发言者 1**（引用未收录发言）：There are not limit switches on the door, that's basically what we are trying to achieve with a timer.  
     
   The button on the remote needs pressed and held in order for the motor to rotate.

8. **发言者 5**（回复第 6 条）：\[图片省略\] 发言者 4:  
     
   how does a solenoid, which is a coil of wire and a moving piece of metal make the motor reverse it's rotation?  
     
   I suspect it is a polarity reversing relay rather than just a solenoid.

9. **发言者 1**（回复第 6 条）：We use a reversing solenoid. All it does is reverse polarity to change direction of rotation.

10. **发言者 6**（回复第 1 条）：What is it, exactly, and in detail, that you are hoping to receive here?

11. **发言者 4**（回复第 9 条）：Do you have a manufacturer name and part number for this device?

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：打肉鸽卡牌被ai给狠狠震撼了，恐怖的算牌和控牌能力，完全不一样的选牌思路，对数值的把控实在是太恐怖了。  
     
   原来这就是数学暴力解题的思路嘛，只觉得大受震撼，忽然有能理解围棋当年遇到阿尔法狗的感觉了  
     
   \(\|\|\|ﾟДﾟ\)

2. **发言者 2**：杀戮尖塔还在追我

3. **发言者 3**：ai能读整把游戏的出牌的，包括会给你什么牌，而且人家还不会累，打不过是正常的，我们当游戏玩人家把这个当条件已知的题做

4. **发言者 1**：主要是那种对数字的把控能力实在是太哈人了，一切为了稳定和通关让步，肉鸽卡牌本质是数学游戏，算好数值就可以把稳定性压到一个很吓人的程度。  
     
   然后就是连胜无限卷最优解，最后在现有框架内，推出大概的通关套路。  
     
   换算到在隔壁自走棋，平时打王者局姑且还能看到犯病操作，赛季末换位变阵等等还属于人类能理解的范畴，要是换成ai那种对数字的极致把控....已经能预感到，ai泥头车把人类选手当减速带借过了  
     
   \(\|\|\|ﾟДﾟ\)

5. **发言者 1**：就这还只是民间业余选手整出来的玩具，很难想象那些大公司的ai模型已经卷到什么程度了.....  
     
   忽然觉得很荒诞。  
     
   有种自己其实是个无毛猴子，刚刚在丛林里下来，然后旁边就有一辆泥头车在旁边驶过的既视感\( ﾟ∀。\)

6. **发言者 1**：可能有人不太能理解这是一种什么体验。  
     
   大概举例一下，普通玩家的平均通关率在四十左右，偶尔一二连胜。  
     
   玩得久的玩家通关率在六七十左右，连胜在五六把这样，偏资深的玩家或主播才打得出十连胜到十几连胜，最最顶尖的可以冲击五十连胜....（nosl，也就是不允许读档抠细节）  
     
   然后ai现在在冲击一千连胜，而且人家不是打不过数值，是打不过运气，卡牌游戏迟早会鬼抽，单纯是无限趋近于最优解，算无可算了\( ﾟ∀。\)  
     
   这里面的差距。  
     
   估计比人和香蕉的差距都大  
     
   （嫲嫲捏，忽然能理解为什么有人自称是ai神教旗下的大祭司了，这冲击力多少是有点哈人了）

7. **发言者 4**：这种涉及数值的有局部最优解的吧 \( ﾟ∀。\)7或者偏向的

8. **发言者 5**（回复第 3 条）：\[引用第 3 条\]  
     
   看视频来讲，设定的条件是本次战斗读数据，而不是整局，所以可以看做是sl

9. **发言者 6**：\( ﾟ∀。\)游戏不打高难小丑牌也没上过红注，所以可能不太能理解po的情绪……我个人觉得和ai比计算没啥意义，我骑电动车也可以拉爆跑马拉松的\( ﾟ∀。\)但跑马拉松的应该是因为喜欢才跑的吧

10. **发言者 7**：得区分是已经预先读出游戏出牌数据还是和人玩一样只能根据当前条件推算。  
     
   前者没意思，知道后续所有可能后就是排列组合找最优解再演示一下。后者才是肉鸽玩法的魅力，因为后续有一定的随机不可预测，才有那种玩游戏脸黑但是运营取胜的乐趣和欧皇附体乱杀的爽快。

11. **发言者 8**（回复第 10 条）：\[引用第 10 条\]  
     
   后者，不读数据的，跟人获取的信息是一样的

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Example Sentences suddenly massive difficulty spike in some lessons  
     
   Hi,  
     
   it’s the second time I am encountering a lesson where the example sentences are suddenly much harder than all before using super specific grammar and words \(sometimes N1/2 Grammar/words\) making it necessary to look up a lot of words before even figuring out if I understood the grammar point.  
     
   Currently encountering this at N4 Lesson 9 about 化する. Had this at once lesson before at some point where I had to study almost 30 words from higher levels to even grasp what’s going on.  
     
   Is that how it should be or are these really irregularities which might need fixing?

2. **发言者 2**（回复第 1 条）：I think you shouldn’t really worry too much about it.  If the sentence is way above your difficulty level, then simply use the hint system to get the translation and arrive at the answer.  Eventually  it becomes a pleasant discovery when the sentence comes up again in review and you find yourself at a point where you can actually understand the sentence.

3. **发言者 3**（回复第 1 条）：I also find some of the sentences unnecessarily difficult and complex. It’s not a huge problem, but since my brain tends to learn well when it can retain example sentences, it’s not optimal either. I realize that getting used to difficult sentences has some advantages too, but I’d appreciate to have more of the easier to remember sentences in the mix, if possible.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trouble understanding 'Instantiate'  
     
   Godot Version  
   4.7  
     
   Question  
   What code do you use to create multiple instances of a scene in another scene?  
     
   Just started godot and was trying to find the answer. I have a scene and I want to use this scene multiple times in another scene.  
     
   So far I have created that scene and ‘Instantiate’ the scene so it is a child of the main scene like.  
     
   MAIN SCENE  
     
   Node  
     
   \|\_SCENE I WANT TO REUSE  
     
   Here is the code I am trying to use:  
     
   extends Node  
     
   var tile = load\(“\[链接隐去\]  
     
   func \_ready\(\):  
     
   add\_child\(tile\)  
     
   And here is the error:  
     
   . 0:00:01:242  
     
   &lt;C\+\+ Source&gt;  
     
   &lt;Stack Trac …  
     
   main.gd:5 @ \_ready\(\): Required object “ro child” is null.  
     
   Error: main.gd:5 @ \_ready\(\): Required object “rp\_child” is null.  
     
   C\+\+ Source: scene/main/node.cpp:1715 @ add\_child\(\)  
     
   Stack Trace:  
     
   main.gd:5 \[某参与者\]\(\)  
     
   scene/main/node.cpp:1715 @ add\_child\(\)  
     
   main.gd:5 @ \_ready\(\)

2. **发言者 2**（回复第 1 条）：There’s no instantiate\(\) call in the code you posted. You probably meant to do  
     
   var tile = load\(“\[链接隐去\]

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Portable Markdown – a PDF alternative

2. **发言者 2**（引用未收录发言）：PDFs render fine on paper and computer screens but are annoying to read on phones and e-readers. Epubs fill that gap.

3. **发言者 3**（回复第 1 条）：That feels like a very strange bent name for a markup language designed to be readable as a plain text file, inspired by text file and text email styles.

4. **发言者 4**（引用未收录发言）：I'm not a fan of EPUB, but I share your feelings on Zig's documentation: many years ago I wanted to read offline the Rust book; it was quite hard to find a \(up-to-date\) pdf. Recently I wanted to download webpages to read and annotate them offline; printing to pdf doesn't always work unfortunately.  
     
   As a potential solution, \[Readeck\]\(\[链接隐去\] has an export to epub feature.

5. **发言者 5**（回复第 1 条）：AI generated text

6. **发言者 6**（回复第 1 条）：I think Markdown isn’t a good choice for this kind of format. It is conceptually to simple, has lots of different implementations with incompatible syntax and is in parts hard to parse. Typst is still clean to read and rather simple to write, but is a much saner language, which I would really like to replace both Latex and Markdown for lots of purposes in the long run.

7. **发言者 7**（回复第 1 条）：I think I'd much prefer to stick with typst. It is interesting, though.

8. **发言者 8**（回复第 1 条）：A fixed-layout format with no support for hyphenation is a "worst of both worlds" solution.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OctoRig Studio for rigging and animation in Blender  
     
   I made OctoRig to prepare rigs and animate characters in Blender. In the video, I show the orc roaring and Balam running and attacking.  
     
       
     
   Base meshes generated with AI: Hunyuan \(orc\) and Tripo \(Balam\). The roar uses a jaw control from the project’s Blender scripts. Balam’s rig and animations come from Brawliseum.  
     
   OctoRig Studio on GitHub

<!-- samples:end -->

