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

<!-- intake-request:intake-bebd24667beb46f0bb85d1a13bfa9702 -->
<!-- samples:start -->

采集时间：2026-12-17 00:59:14（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What Are the Best Practices for Optimizing Mobile Games in Godot for Android and iOS?  
     
   Developing mobile games for Android and iOS comes with challenges such as device compatibility, memory management, rendering performance, and battery consumption.  
     
   When building games with Godot, developers need to ensure smooth gameplay across devices with different hardware capabilities.  
     
   Some important areas include:  
     
   Optimizing textures and 3D assets.  
     
   Managing memory usage efficiently.  
     
   Improving FPS and rendering performance.  
     
   Designing responsive touch controls.  
     
   Reducing loading times.  
     
   Testing across different screen sizes and devices.  
     
   What optimization techniques have worked best for you when developing mobile games with Godot? Are there any tools or built-in features you recommend for identifying performance bottlenecks?

2. **发言者 2**（回复第 1 条）：AI spam account.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：T\+973 by p01

2. **发言者 2**（回复第 1 条）：Better to setup https for \[链接隐去\] ;\)

3. **发言者 3**（回复第 1 条）：Very impressive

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

1. **发言者 1**：Free Creature VDM Starter Pack - Horns, Scales, Teeth &amp; Claws  
     
   \[图片省略\]  
     
         Gumroad  
       
     
       
       \[图片省略\]  
     
   Free Creature VDM Starter Pack \(8 Sculpt Brushes \+ 32-bit EXR\) - Horns,...  
     
     Try BlendArt Creature VDM Brushes for Free \(Pay What You Want $0\+\) Download 8 production-ready Vector Displacement \(VDM\) sculpt brushes — 2 hero samples from...  
     
       
       Price: USD 0.0  
       
     
       
     
       
         
         
       
     
       
     
   \[图片省略\]01\_Cover\_1920x10801920×1080 685 KB

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you study 'overloaded' grammar points?  
     
   What I mean with overloaded is a lesson that’s technically about a single grammar point, but then contains multiple variations where practicing one does not help you with the others.  
     
   The easiest example is the ～て grammar point that contains 10 rules \+ 5 exceptions. Just because you know 死\(\)ぬ→ 死んで doesn’t mean you also know 飛ぶ→飛んで. Of course, you get to practice ～て in a million other grammar points, so that might work itself out.  
     
   But other grammar points like 過すぎる also includes how ない will turn into なさすぎる, which is only tested 2/13 sentences so it will be pretty easy to not really learn that.  
     
   How do you practice those kinds of sub grammar points?

2. **发言者 2**（回复第 1 条）：You can use the Cram feature \(From the top menu, Practice → Cram\) to study that single grammar point, and then activate “Complete” mode so that you are exposed to all the example sentences and variations.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Drama in Yosemite Valley  
     
   Yosemite National Park , California  
     
   IMG\_2722.CR2 \(23,5 MB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.  
     
   Can you make it even more dramatic ?  
     
   But… while keeping it credible ?  
     
   My best effort so far:  
     
   \[图片省略\]IMG\_2722\_PIX2058×1401 678 KB

2. **发言者 2**（回复第 1 条）：This is my one click edit using a Provia Look style  
     
   R7 Provia Look.dtstyle \(6.8 KB\)  
     
   DT5.7IMG\_2722.CR2.xmp \(14.4 KB\)  
     
   \[图片省略\]IMG\_27222000×1332 883 KB

3. **发言者 3**（回复第 1 条）：Pushed for colorful drama and contrast.    :slight\_smile:  
     
   \[图片省略\]IMG\_27222400×1600 1.87 MB

4. **发言者 4**（回复第 1 条）：\[图片省略\]IMG\_27221223×1980 937 KB  
     
   IMG\_2722.CR2.xmp \(10.0 KB\)

5. **发言者 5**（回复第 1 条）：Greycard 1.14.1 dev  
     
   I tried not to go too far over the top. Did I succeed?  :slight\_smile:  
     
   \[图片省略\]IMG\_2722-social2048×1152 758 KB  
     
   IMG\_2722.CR2.gcd \(3.2 MB\)

6. **发言者 1**（回复第 5 条）：Your GCD file is 3 MB ? 4 times bigger than the Jpeg… Bizarre…  
     
   Other than that the render looks very much as experienced.

7. **发言者 5**（回复第 6 条）：\[图片省略\] 发言者 1:  
     
   Your GCD file is 3 MB ? 4 times bigger than the Jpeg… Bizarre…  
     
   It’s a result – if I understand correctly – of the recorded edit granularity and how it’s stored. \[某参与者\] could explain better, I’m sure.

8. **发言者 6**（回复第 1 条）：\[图片省略\]IMG\_27221500×926 259 KB  
     
   IMG\_2722.CR2.xmp \(38.1 KB\)  
     
   dt 5.6.2

9. **发言者 7**（回复第 1 条）：ART:  
     
   \[图片省略\]IMG\_2722-12200×1464 1.93 MB  
     
   IMG\_2722.CR2.arp \(12.2 KB\)

10. **发言者 8**（回复第 1 条）：Edited vith Ansel:  
     
   Due to the enormous influence of the great Ansel Adams, one cannot help but visualize the landscapes of Yosemite in black and white.  
     
   Here is my interpretation in color, while remaining faithful to the original vision.  
     
   \[图片省略\]IMG\_27222048×1024 1.4 MB  
     
   IMG\_2722.CR2.xmp \(47,1 KB\)

11. **发言者 9**（回复第 1 条）：Using greycard 0.14.1  
     
   \[图片省略\]IMG\_27221630×1087 656 KB  
     
   Using darktable 5.7.0.2678  
     
   IMG\_2722.CR2.xmp \(60,5 KB\)  
     
   \[图片省略\]IMG\_2722\_032048×1152 801 KB

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Tonen, comments on live websites that agents can act on

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rechtsfahregebot Problem  
     
   Hi,  
     
   ich wollte Note: 5653889 \| OpenStreetMap eintragen, aber in iD funktioniert es bei mir irgendwie nicht..  
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Node: 378443  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
   \[图片省略\]image368×463 14.4 KB  
     
   wenn ich das hier anklicke passiert nichts.  
     
   Funktioniert das bei wem anderen? Gerne gleich fixen :slight\_smile:  
     
   Danke,  
     
   C

2. **发言者 2**（回复第 1 条）：Ich kann zum technischen Problem nichts beitragen, weil ich den Editor nicht gut kenne. Aber ich kenne den Ort. Bist du dir sicher, dass der Hinweis stimmt? Zumindest Fahrräder würden mich sehr wundern, wenn die nicht links bzw links-rechts fahren dürften. Ich war zumindest früher immer wieder dort mit dem Rad unterwegs, da wär mir das nicht aufgefallen.

3. **发言者 1**（回复第 1 条）：Ahh, der Kommentar war vom 1. Adventsamstag. Da ist kreuzen der Mahü verboten.. Das war wohl temporär.

### 讨论 9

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

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sonus Faber lumina2 amator with unitiqute2  
     
   Would it be possible to use 86 db 4 ohm with a Qute2, or do I need a bigger amp?  
     
   I am looking for some good looking standmounts for some jazz, pop, blues, no high volumes required.  
     
   Like to hear your thoughts,

2. **发言者 2**（回复第 1 条）：250 dr , NC 250 at least.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   usually have dips going even lower  
     
   Quick google shows an EPDR of 2.1 ohms.  
     
   SF speakers love power and control.  
     
   Probably not an ideal match for a UnitiQute 2.  
     
   We heard Lumina III - on the end of a 250DR…

4. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   EPDR of 2.1 ohms  
     
   Had to look up that one.  
     
   Bruce

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近看不少人在闲鱼上卖教程、卖文章，搬 X 文章来卖，我就自己去试了几家。试下来发现，有的卖家收完钱就是发一个网盘链接。但是链接有时会失效，得回头找卖家补；另外有时还得先装个客户端。  
     
   我就突发奇想：如果卖的是一篇文章或者图文教程，能不能发个网页链接，让买家点开直接看？但又能做到保密。顺着这个想法，我做了个小站，叫 \[LiveMatrix\]\(\[链接隐去\]  
     
   用法很简单。比如你在闲鱼卖一篇自己写的教程，可以把前几段放出来让人先看看。对方在闲鱼买了以后，你发给他一个阅读码，他打开网页输码就能读，不用注册，也不用下载。每个买家可以用不同的码，哪个码被转发了，可以单独撤掉，不用换链接重新发一遍。  
     
   有兴趣的 网友可以试试，也想听听大家的意见，看看有什么需要补充的。

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：变态的界限是什么,假如一个人他对别人的内衣有欲望，我认为的变态行为\(\|\|\|ﾟДﾟ\)，从上到下依次加重  
     
   a.网购全新的内衣  
     
   b.网购使用过内衣  
     
   c.拿喜欢对象的废弃物同时使用网购的全新/用过的内衣  
     
   d.捡废弃内衣  
     
   e.捡喜欢对象的废弃内衣  
     
   f.偷窃他人内衣 g.偷窃喜欢对象的内衣  
     
   h.询问随机路人要内衣 i.询问喜欢对象要内衣  
     
   j.抢夺随机路人...k.抢夺喜欢对象...

2. **发言者 1**：a到d甚至是e我都并不太认为是变态，因为到底这是个人行为，类似有人喜欢你所以捡了你上厕所擦屁股的纸，虽然听着难绷但并没有造成任何实际上的影响，升职可以说只是y特殊一些的暗恋

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   没有造成现实事件对着死物意淫似乎不是一种变态，就像有的人拍了一张喜欢对象的照片对着照片意淫或者说完全靠脑子里的印象意淫･ﾟ\( ﾟ∀。\) ﾟ。

4. **发言者 2**：\( ﾟωﾟ\)我说变态程度就是人变态成几把的程度有没有懂的

5. **发言者 3**：按照我的常识对内衣而不是对女人有欲望就足以被称为变态了

6. **发言者 1**：放到现实中a到e在一般情况下也只能造成声誉上的损失，也是一种很经典的变态形象，但是a,d这种两种行为就很难界定，因为完全没有意淫的具体对象，这种行为和脑子里想着某个人意淫谁更变态似乎难以比较

7. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   但在现实中会对内衣与性的关联确实是比较强的，而且这种对内衣有欲望就是变态的思路太一网兜了

8. **发言者 1**：ᕕ\( ﾟ∀。\)ᕗ好奇怪的迷死，绝对不是因为我看到一堆大奶冻方内衣图，英语上头才发这么莫名其妙一串

9. **发言者 4**：想起之前在岛上看到过一个说推上的绿帽奴会去做打扫酒店的工作，看到垃圾桶里用过的带着精液的套就直接套在自己的牛子上撸  
     
   \(´ﾟДﾟ\`\)ﾟДﾟ\`\)ﾟДﾟ\`\)当时看到这个串给了我极大的震撼，非常的让人印象深刻

10. **发言者 1**：而且前面的几个选项稍微扩大一下就更难判断，比如夸大为衣物  
     
   因为喜欢一个人所以就偷偷捡那个人的衣服穿是不是一种变态  
     
   当然这种扩大就有种过分是意味，但是就像平时我们不能露出内衣，但是在泳池，海边还有竞技体育上就可以露出一样，似乎是一种人类惯常的双标ᕕ\( ﾟ∀。\)ᕗ

11. **发言者 1**（回复第 9 条）：\[引用第 9 条\]  
     
   挺难绷的，但是这种“变态”真的算变态吗？  
     
   变态的定义太主观了  
     
   至少有一点可以肯定，这种行为没有违法，也符合不道德，不正常，变态不等于违法这一惯常逻辑

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is there a faster way to check if an array contains any element in another array, or is it necessary to use a loop to check manually?  
     
   Godot Version  
   Godot v4.8.stable - Windows 10 \(build 19044\)  
     
   Question  
   Sorry if this is a simple or stupid question, but I was wondering if there was a faster way to check if Array A contains at least one element from Array B than to loop through each element of Array B and check if Array A contains that single element. If not, perhaps consider implementing this functionality? I believe it could reduce clutter in code. Of course, I’m rather new to programming so more experienced developers would know better ^^

2. **发言者 2**（回复第 1 条）：Arrays do have a arr.has\(\) function to check if an item is present in an array.  
     
   Like:  
     
   var arr1 = \{1,2,3,4,5\}  
   var arr2 = \{3,9,15,4\}  
     
   if arr1.has\(arr2\[0\]\)  
   ...  
     
   as a small pseudo example.  
     
   beside that, iterating intersections it is.

3. **发言者 3**（回复第 2 条）：Iterating over an array is pretty fast. Of course, doing it in a scripting language will always be slower than doing it in a lower level language. If you just want to reduce clutter, this is a single line check and does what you want:  
     
   if arr\_a.any\(arr\_b.has\):  
       print\("some elem from a in b\!"\)

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Open Source, Inc: The World's Largest Company Doesn't Even Exist

2. **发言者 2**（回复第 1 条）：I think if open source software wasn't free then it would not be as popular too.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：MAA interior \(Archviz\)  
     
   \[图片省略\]mini\_142467×2880 4.46 MB  
     
   \[图片省略\]mini\_211234×1440 285 KB  
     
   \[图片省略\]mini\_101234×1440 199 KB  
     
   \[图片省略\]mini\_202467×2880 4.58 MB  
     
   \[图片省略\]mini\_111234×1440 162 KB  
     
   \[图片省略\]mini\_122467×2880 4.88 MB  
     
   \[图片省略\]mini\_81538×1795 403 KB  
     
   \[图片省略\]mm2467×2880 598 KB  
     
   Interior visualization  
     
   Cycles Render  
     
   Blender 4.2  
     
   weekly renders \[链接隐去\]

2. **发言者 2**（回复第 1 条）：This looks really good, I love the lighting, it looks very realistic. :\+1:

3. **发言者 1**（回复第 2 条）：Thank you\! I wanted this one to feel a bit more open and airy, so I’m glad we got there.

4. **发言者 3**（回复第 1 条）：I would shoot a quiet indie drama scene around that glass dining table in a second.

5. **发言者 1**（回复第 4 条）：Haha… glad the space resonates with you…thank you\!

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Does rustdesk server require its own domain?  
     
   What app is this about, and its version: Rustdesk-server 1.1.16~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Hi there,  
     
   I’m about to install rustdesk server. Could someone confirm that it requires its own \(sub-\)domain?  
     
   I seem to remember that this requirement is typically spelt-out in the “integration” section but I’m not seeing it.  
     
   Thank you\!  
     
   Share relevant logs or error messages  
   N/A

2. **发言者 2**（回复第 1 条）：Hello 发言者 1, yes it does:  
     
         
       
         
       File  
       
         
           
         YunoHost-Apps/rustdesk-server\_ynh  
         
     
       
       manifest.toml  
     
     master  
     
         
           
             \[install\]  
     
                 \[install.domain\]  
     
                 type = "domain"

3. **发言者 1**（回复第 2 条）：Perfect, thank you\!  
     
   \(And I’ll know where to look next time\)

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 家有一億  
     
   我繼母名下有一億三  
   我老爸快一千？  
   這樣是金字塔頂端嗎  
   有我的份嗎  
   哈哈

2. **发言者 2**（回复第 1 条）：首先 繼母要在法律上領養你才有

3. **发言者 2**（回复第 1 条）：趕快去巴結繼母 請她收養你

4. **发言者 3**（回复第 1 条）：沒匯到賬戶前都是假的

5. **发言者 4**（回复第 1 条）：繼母有其他小孩，你爸只是搭伙

6. **发言者 5**（回复第 1 条）：你爸好強 幫你找了一個好有錢的媽媽

7. **发言者 5**（回复第 1 条）：==

8. **发言者 6**（回复第 1 条）：頂端不是郭台銘那種的嗎

9. **发言者 7**（回复第 1 条）：應該不算頂端吧...

10. **发言者 8**（回复第 1 条）：頂端個頭

11. **发言者 8**（回复第 1 条）：繼母一個小孩全家四人只有1.4億

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Film Foundry: an open-source film and darkroom simulator  
     
   \(topic deleted by author\)

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Golden Hands hardbacked books  
     
   I recently saw a set of Golden Hands hardback books 1 to 18 and bought them on impulse.  They were delivered today \(so heavy\) and I have only leafed through the first few.  \(Husband saw them and groaned\).  The projects are quite diverse.  I remember them from the 1970s advertising on TV and mum wouldn’t buy them\!  
     
   Anyone else used them?  Any recommendations of projects to try?

2. **发言者 2**（回复第 1 条）：What a find\! The husband’s groan made me laugh. Eighteen volumes of knitting, crochet and sewing all mixed together must be fun just to browse. Please post photos if you make something from them; a lot of those 70s shapes are back in fashion. Which one are you tempted to start with?

3. **发言者 3**（回复第 1 条）：These books are all listed on ravelry but not fully catalogued so although each volume is there, not all the patterns have photos. There was a very cute little girl’s dress and a stunning floor length wedding gown/jacket but i don’t know if you’d have use for either.   The wedding gown would be very nice shortened into an every day or special occasion cardigan though.

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hi There  
     
   I am New here, and by seeing a posts here feels like i think i am very behind in tech.   
   Anyone else feels same?

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：L608 als Trunk / Dorsten / Marl  
     
   VIeleicht hat da jemand mehr Meinung.  
     
   Ich halte das für falsch. Und auch die Nutzung von trunk\_link und primary\_link:  
     
   \[链接隐去\]  
     
   Flo

2. **发言者 1**（引用未收录发言）：Ich hab nur grob die changesets durchgesehen - die von gestern auf heute sind alle eher zweifelhaft. Alles mögliche auf Trunk umgetagged.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Delayed shipment  
     
   Hi\!  
     
   I placed an order on December 7 with UPS Express Saver shipping to Finland, and the status is still showing as Unfulfilled.  
     
   I submitted a support request \(ID: 366146\) and haven't received a reply yet. Could a moderator please help escalate my ticket or check if one of the items in my bundle is holding up the shipment? I'm hoping to receive it in time for my Christmas break.  
     
   Thank you so much for your help\!

2. **发言者 2**（回复第 1 条）：Hi 发言者 1. Thanks for your order.  
     
   I confirm that your request was received. A member of our customer service team will respond as soon as possible.

3. **发言者 1**（回复第 2 条）：Thank you so much for your fast reply

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cocktail Audio  
     
   I bought a Cocktail Audio streamer second hand and a few months later the company closed.  
     
   A German company has just released an app that brings CA streamers back to life, if you have not got the original App anymore.  
     
   Google Cuvée Audio

2. **发言者 2**（回复第 1 条）：Coktail audio, with Cuvée audio app, so probably next Champagne update.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：如题  
     
   我想买谷歌那个 Ultra 200 美元的套餐  
     
   谷歌我的支付怎么能弄成免税区的，我绑信用卡的时候填的是免税区 但是支付还是要缴税啊  
     
   我绑卡的时候填的  
     
   市/区	Portland  
   州	Oregon  
   邮政编码	97205  
     
   怎么还是要收税呀？

2. **发言者 2**：好像要创建新的支付资料才行

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看见流星了，掏出手机的时候已经没了所以没有照片。\( ﾟ∀。\)  
     
   绿色的尾焰像烟火一样，导说可能是马斯克的星链掉下来了

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Even old CPUs are fast. Stop assuming cryptography is expensive

2. **发言者 2**（回复第 1 条）：That's just dismissing a whole range of devices from uicc/smartcard, to IoT, and others. Not everything can handle ML-KEM out-of-the-box. I'm in the telco field and it's a whole conundrum to update sim cards to support PQC \(non-volatile and volatile memory\), and it's going to take a few years.

3. **发言者 3**（回复第 1 条）：Can confirm. I was recently upgrading some ESP32 firmware to handle ML-DSA verification \(for obvious reasons\) and pleasantly surprised to find that the ML-DSA-65 signatures were actually verified 2-3x quicker than ECDSA. The RAM cost for certificates does hurt, though.

4. **发言者 4**（回复第 1 条）：My Thinkpad R32 from 2001 has no problem doing ML-KEM for modern TLS. Actually rendering any webpages is a whole other story.

5. **发言者 5**（回复第 4 条）：My Amiga 1200 is already using mldsa44-ed25519.

6. **发言者 5**（回复第 2 条）：There's definitely a problem where people and companies won't do a thing unless / until forced. Perhaps we'll have to wait for practical exploits against older crypto before those SIM cards get updated.  
     
   As far as the actual systems are concerned, mldsa44-ed25519 is really not much more computationally intensive than ed25519. I'm running it on m68k.

7. **发言者 6**（引用未收录发言）：In \*single core\* my M4 is faster than my 5800X3D. Progress has been ridiculous.

8. **发言者 7**（引用未收录发言）：&gt; I bet your random cheap VPS these days is slower than your Xeon Gold from 2017.  
     
   My cheap server \(not even a VPS, a real box\) is an Atom 2800 which is considerably slower than a Xeon 6134 according to a random CPU comparison site \(technical.city\).  
     
   \(But on the other hand, my other cheap server is an Epyc 7282 which is 2x the Xeon.\)

9. **发言者 8**（回复第 1 条）：I've always had this intuition, it's good to see it backed up with actual measurements.

10. **发言者 9**（引用未收录发言）：Good to know. I was under the impression that modern cpus haven’t improved due to speculative execution concerns.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ToneField, un instrument virtuel génératif pour Mac et Windows  
     
   Article publié sur :			ToneField, un instrument virtuel génératif pour Mac et Windows - 某社区.fr  
     
   Misant sur une approche minimaliste et une prise en main à la portée des novices de la compo musicale, ToneField est un instrument virtuel génératif pour Mac et Windows. Un chouette outil pour faire des « blips » et des « bloups » sans écrire la moindre note et sans avoir besoin de connaître le solfège. Fan de TonePad Pro…

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Warum wird alles Mittwoch Abends hochgeladen?  
     
   Beim Blick auf den Uploadplan wünsche ich mir gerne etwas mehr Aufteilung auf die anderen Tage, im speziellen hier bezogen auf die Talkformate.  
     
   Nächsten Mittwoch sollten innerhalb einer Stunde Nerd Quiz, Kino Plus Sonderfolge und der Gametalk hochgeladen werden. Wäre doch schön wenn hier ein paar Formate mehr Spotlight an einem Montag oder Dienstag Abend \(wie früher Gametalk\) bekommen würden. So hat man als Konsument eventuell auch mehr Zeit mehreres anzuschauen. Mittwoch Abend bin ich beispielsweise gut bedient mit dem Angebot aber Montag Abend wär so ein Format doch auch schön.  
     
   Liebe Grüße,

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hot - BA25-16 Procedural  
     
   \[图片省略\]16 Hot-Procedural1922×1080 1.74 MB  
     
       
     
   Some procedural fire made with shader nodes.  
     
   Settings for each fire \(left to right\):  
     
   \[图片省略\]image855×504 43.6 KB  
     
   \[图片省略\]image839×471 42.9 KB  
     
   \[图片省略\]image836×483 43 KB  
     
   Each fire is just a flat plane:  
     
   \[图片省略\]image957×1075 1.12 MB  
     
   Node setup:  
     
   \[图片省略\]image2621×1294 347 KB  
     
   The setup is pretty simple so it’s not super realistic, but it’d probably work for background elements.  
     
   This is also my 10th procedural submission for BA25… 3/5 silvers

2. **发言者 2**（回复第 1 条）：Pretty believable for a fairly simple shader\!

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 女孩整體比台男更有愛國意識  
     
   我觀察這次的選舉  
   洋流大多數都是女性，年輕到中年的居多  
   年輕的男生卻只有一半，中年才偏多  
     
   484證明了現代女生天生比男生更懂得獨立思考

2. **发言者 2**（回复第 1 条）：484在臭女生的智商普遍……

3. **发言者 3**（回复第 1 条）：確實

4. **发言者 4**（回复第 1 条）：只是思考模式偏感性還是偏理性的差

5. **发言者 4**（回复第 1 条）：別而已

6. **发言者 5**（回复第 1 条）：不是 因為男生要看女友老婆支持誰

7. **发言者 4**（回复第 1 条）：根據研究統計 女性參加宗教的比例

8. **发言者 4**（回复第 1 条）：高於男性 尤其對於邪教 比例更是差

9. **发言者 4**（回复第 1 条）：距到兩倍以上

10. **发言者 6**（回复第 1 条）：想起吳三桂與陳圓圓的故事

11. **发言者 7**（回复第 1 条）：好爛的結論 自以為是的歸納

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：To Track Study or Not  
     
   Hello\! I’m a bit lost on if I want to continue tracking study or not. I’ve been doing this for a little over a year now, including things like Anki, 某社区, and other various things.  
     
   I’ve seen some definite benefits, like keeping me consistent. It pains me to see a blank space so I’ll do as much as I’m up for on off days. I also like to see what areas I’m lacking time in \(for me, listening and speaking…\), and seeing the days I read/watch something, keeping track of media \(something I did ish with native content anyways\).  
     
   However, for the past couple of months it’s felt more like a chore. I feel like I can’t just enjoy something in Japanese without sitting down and timing it, treating it more like study. Thinking about accurate timing, or what should count towards timed during more passive things, kind of takes a bit of fun out of it.  
     
   What are y’all’s thoughts on tracking long term?  
     
   Edit: I’ve decided to drop tracking for now and see how it goes. 某社区 and Anki already have their own tracking functions so those should suffice. Thank you for the responses\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Coding agent worm on GitHub  
     
   AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories, Poisoning Configuration Files Agents Load \(the article smells of AI, but the content itself is interesting / scary\).

2. **发言者 2**（回复第 1 条）：So if I understand correctly, it plants files via stolen credentials, these files are read via AI agents, which then run some code.  
     
   But what’s the purpose? What does the code gain the operator? Everything is in a sandbox normally.

3. **发言者 1**（回复第 2 条）：Collect credentials, then inject code into projects → supply chain attack.

4. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Everything is in a sandbox normally.  
     
   AFAIK many AI coding tools allow reading ~/.ssh and ~/.aws to make it “powerful and easy”. E.g. the default sandbox of Kiro Crew allows that.

5. **发言者 4**（回复第 2 条）：Some people don’t sandbox their agents and then you get to steal their ai service credentials.  
     
       
         \[图片省略\]  
     
         Tech blog about the boring stuff. – 18 Nov 26  
       
     
       
       \[图片省略\]  
     
   How I got hacked and now treat local security with more care  
     
     My OpenAI key was stolen from the local machine and I had to harden my local environment.

6. **发言者 5**（回复第 5 条）：Scary. I play a bit with AI \(Mistral, keep it European :wink: \) but it is locked down in its directory.

7. **发言者 5**（回复第 2 条）：Sometimes it is just for fun and reputation. Or a proof of concept and worse things will follow.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sandy Cove Sweater  
     
   I ditched the Crossroads Sweater; it was making my head hurt. However, I found this fun sweater that actually looked like a breeze \(and it just may be\) but I am not at all certain I have figured out the correct numbering of all the rows. Any help you can offer is much appreciated\! \(I really want to knit this; I’ve invested 206 cast on stitches, dropped stitches because my Chiagoo interchangeable unscrewed, picked them up -\)  I have attached the sweater design instructions here.  
     
   \[图片省略\]IMG\_1694480×640 91.8 KB

2. **发言者 1**（引用未收录发言）：某参与者,  
     
   Thank you so much for confirming my conclusion. The pattern appears simple \(and I think actually is\) but the designer completely muddled up the row counts in her directions by only showing the XS row numbers for each new instruction,  
     
   This is the Sandy Cove Sweater I am doing:  
     
   \[链接隐去\]

3. **发言者 2**（回复第 1 条）：Yes, that’s certainly an awkward way of numbering the rows\!  I’d be writing in my own row numbers next to the ones you’ve highlighted, just to reduce confusion if I put the project aside for a day or two.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Why 某社区 lacks IPv6 support even we are about to enter 2027  
     
   why 某社区 lacks ipv6 support even we are about to enter 2027

2. **发言者 2**（回复第 1 条）：Ipv4 still works everywhere

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Interessante Darstellung von innerstädtischen Fußwegen in Mörfelden-Walldorf  
     
   Hallo zusammen,  
     
   was haltet Ihr von der Art und Weise, wie Fußwege in Mörfelden-Walldorf OT Mörfelden dargestellt wurden? Hat es da nicht ein Mapper ein kleines Bisschen übertrieben, wenn die normalen Bürgersteige als eigene Wege neben der Straße eingetragen werden. Mir ist es bei der Nutzung von StreetComplete aufgefallen und ich muss sagen, dass diese Fülle von unnötigen Wege etwas verwirrend ist. Gibt es andere Orte, wo die Bürgersteige ähnlich angelegt wurden. Offensichtlich ist es eine legitime Art des Mappings.  
     
   Hier mal ein Link zu dem besagten Bereich:  
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   OpenStreetMap  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Offensichtlich ist es eine legitime Art des Mappings.  
     
   Genau, auch wenn ich persönlich mich nach der Bauliche-Trennung-Regel richte.  
     
   Immerhin ist es hier sehr sauber mit den nötigen Querungen gemappt.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Immerhin ist es hier sehr sauber mit den nötigen Querungen gemappt.  
     
   Für mich ist das eine Seuche, weil immer nötige Querungen vergessen werden  
     
   So werden aus den 10m zwischen Herrmannstraße 1 und 14 schlappe 235m  
     
   OpenStreetMap

4. **发言者 4**（回复第 3 条）：Brauchst du wirklich ein Navi um die Straßenseite zu wechseln? :face\_with\_monocle:

5. **发言者 5**（回复第 4 条）：Wir gehen idR nie von uns selbst als Anwendungsfall aus.  
     
   Wenn Navigation gefragt ist könnten wir uns mit dieser Frage zB an Sehbehinderte wenden.  
     
   Und neben Navigation gibt es auch noch 1000 und 1 andere Arten unsere Daten zu nutzen.  
     
   Disclaimer: ich erfasse Bürgersteige idR auch nur als eigenen way wenn sie durch mehr als einen Bordstein von der Fahrbahn getrennt sind

6. **发言者 1**（引用未收录发言）：Hi, ich stimme Dir voll und ganz zu, aber darum geht es mir gar nicht.  
     
   Aber mit sidewalk=both lässt sich doch ausdrücken, dass ein Bürgersteig vorhanden ist. Da brauche ich doch nicht einen separaten Fußweg. Ein separat kartierter Fußweg macht für mich nur dann Sinn, wenn er auch wirklich sehr deutlich von der Straße getrennt ist, beispielsweise durch einen ausreichend breiten Grünstreifen.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Uniti2 Reversed screen firmware update.  
     
   Hello, I’m new to the forum but I’ve done some previous searching and ended up at the topic automatically closed on this subject.  
     
   As with others I have fitted a new screen due to it fading away on my older vintage 2008 Uniti2. Works great but is reversed. As per one of the forums suggestions I did a firmware update to 4.8 bit its still reversed. I notice that update list doesn’t seem to have a 4.5 version - is this the one that corrects for the reversed display. If not what is the fix?  
     
   Incidentally I fitted a new display to my friends 2012 Superuniti last week and it wasn’t reversed at all so I imagine its just the earlier vintage that is affected.  
     
   Obviously I could send it to Naim but I would prefer not to do this if it can be rectified over the airwaves..  
     
   Thanks  
     
   David

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：预算不超过 1 万  
   问了 AI，推荐了红色手表、Lamy 钢笔、瑞士军刀，其他还有什么好东西推荐的？

2. **发言者 2**：最近刚给老婆买了个南红手串，你可以看看

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：在某社区看到有人问什么是论坛，突然意识到像岛这种论坛平台现在真的好少了啊\( ﾟ∀。\)

2. **发言者 2**：讨论版也不是论坛吧\( ﾟ∀。\)

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Post-quantum JWT and HTTP headers

2. **发言者 2**（回复第 1 条）：I am not a cryptographer, but I am willing to go on a limb and assume that even if elliptic curves do end up being easy to crack: I still think it will take a while to crack keys. So if you use short-lived tokens and rotate keys automatically that \*should\* suffice.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Huey, Dewey &amp; Louie  
     
   Robots Huey, Dewey &amp; Louie outside the ship Valley Forge as it approaches the rings of Saturn, from the 1972 sci fi movie “Silent Running”.  
     
   \[图片省略\]Huey, Dewey and Louie1920×1080 2.26 MB

2. **发言者 2**（回复第 1 条）：Loved that film\!

3. **发言者 1**（回复第 2 条）：Me too.  I watch it every couple of years.  Some of the best sci fi came out of the 70’s.

### 讨论 41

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

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The last two kitchen magnets\!  
     
   Here are the last two kitchen magnets for the year\!  
     
   It’s so funny- my son saw these all together and had NO problem picking out exactly which one was destined for whom\!  
     
   The dark green/ black one is for my daughter and the pink one is for my son’s fiancée. \(I have a lot of dragon-loving girls in my family- honestly, ALL of my girls should have got a dragon, but my one daughter in law also just LOVES sunflowers so she got that on the copper-themed shelf instead…I posted that one a while ago.\)  
     
   \[图片省略\]IMG\_00582230×2117 1.11 MB  
     
   \[图片省略\]IMG\_00571724×1886 788 KB  
     
   Thanks for looking\!

2. **发言者 2**（回复第 1 条）：Two more fabulous miniatures. They’re just so cute\!

3. **发言者 1**（回复第 1 条）：Thank you\!\!

4. **发言者 3**（回复第 1 条）：That green and gold is a striking combo. Very funny you are all so connected that he was able to tell exactly which intended recipient was meant for each magnet.

5. **发言者 4**（回复第 1 条）：Very cute. I love how personalized they are.

6. **发言者 1**（回复第 1 条）：Thank you, friends.

7. **发言者 5**（回复第 1 条）：These are so good\! And cute\!  
     
   Do you have a big stash of tweezers and mini tools? I feel like I’d need all the tweezers. lol

8. **发言者 6**（回复第 1 条）：These are just so sweet\! I think it’s extra special that all these loved ones have the same thing, but personalized just for each of them.

9. **发言者 1**（回复第 1 条）：Thanks, friends\!  
     
   And yes, 发言者 5 I have all the tweezers\! And magnifiers, as well\! :wink:

10. **发言者 7**（回复第 1 条）：:christmas\_tree: :candle: :mrs\_claus: :glowing\_star: It’s beginning to look a lot like your awesome magnets are a featured project this week\! :glowing\_star: :mrs\_claus: :candle: :christmas\_tree:

11. **发言者 8**（回复第 1 条）：So great that you nailed the personalization so your son even recognized who got what\! I love the pink and yellow together.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 家有一億  
     
   \[引用未收录发言\]  
   : 說實話一億真的不算多 尤其如果是不動產 沒賣掉都沒用  
   : 台北市可能你有一棟透天就遠遠超過了  
   : 我記得在大安區看過一間透天要賣開價快四億  
   : 然後如果繼母本來自己就有親生的小孩  
   : 那更沒你的事 一般來說不會領養你  
   : 不然就要等她死了 你親生的爸爸拿到配偶的那一份 然後再等你爸死了分給你  
   : 這效率有點差  
   : 最後你應該是唬爛的 但我認真回答你  
     
   有再多錢都沒用  
     
   老了失智也用不到  
     
   別說找外傭就沒事  
     
   外傭可能看你無子女好欺負虐待你  
     
   騙光你的錢  
     
   如果你又中風失禁  
     
   一億都不夠你拉在地上的尿便  
     
   趁還沒60歲前再爽幾年吧

2. **发言者 1**（回复第 1 条）：對了，台灣平均壽命是78歲

3. **发言者 2**（回复第 1 条）：我爸的外傭還可以啦 可能我釘得很

4. **发言者 2**（回复第 1 条）：緊吧

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：modus: bare metal lisp for sovereign computing in the infinite zero-day future  
     
   A self-hosting Common Lisp that boots on bare metal — directly on hardware or in QEMU, into a Lisp REPL with networking, SSH and cryptography and no OS underneath — and runs hosted on Linux, Windows and macOS as an SBCL-compatible modus command. Its compiler targets a portable virtual machine \(MVM\) with native translators for nine CPU architectures.

2. **发言者 2**（回复第 1 条）：Cool. Does this target any kind of common experience or set of apps across devices? Does it have drivers for things like telephony? Does it provide any level of isolation between applications?

### 讨论 45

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

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tip: check room floor area before modeling an archviz scene  
     
   When modeling a room to real scale, it helps to sanity-check the floor area before placing furniture. A quick workflow:  
     
   1. Measure the room length and width in feet \(or convert meters to feet first\).  
     
   2. For a rectangle, area = length x width. For an L-shaped room, split it into rectangles, calculate each, and add them together.  
     
   3. Subtract fixed obstacles such as a kitchen island or built-in wardrobes if you need usable floor space.  
     
   4. Compare the result with your Blender floor plane dimensions; a mismatch usually means a unit or scale setting is off.  
     
   Square Foot Calculators has free calculators that do this arithmetic for flooring, tile, paint and concrete projects: \[链接隐去\]

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problème de MAJ de wishlist  
     
   What app is this about, and its version: wishlist 0.69.0~ynh2  
     
   What YunoHost version are you running: YunoHost 12.1.44 \(stable  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Bonjour, j’ai un problème de MAJ de l’application.  
     
   Merci pour l’aide  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 1**（回复第 1 条）：C’est bon c’est résolu en réessayant via le web admin de yunohost

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The AdMob plugin does not appear.  
     
   Godot Version  
   4.6  
     
   Question  
   I installed the Admob Cengiz pz plugin, but it doesn’t appear, so I can’t activate it.

<!-- samples:end -->

