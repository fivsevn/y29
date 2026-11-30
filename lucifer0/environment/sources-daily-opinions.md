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

<!-- intake-request:intake-96322500d5104924b04bf0d2e1afc08f -->
<!-- samples:start -->

采集时间：2026-12-01 00:05:05（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Origami , to fold a sprit  
     
   Godot Version  
   4.7.1 stable  
     
   Question  
   Hello, I’m trying to create an animation or a system that simulates the folding of a sheet of paper; do you have any ideas?

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How can I animate things at equal intervals?  
     
   \(topic deleted by author\)

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Best Electronic Knitting Machine, Which One Is Worth Buying?  
     
   I’ve been researching the best electronic knitting machine because I want to make sweaters, scarves, and other knitted projects with more detailed patterns and consistent results. I like the idea of having electronic patterning to make complicated designs easier, but choosing the right machine is not simple, especially with different gauges and features available.  
     
   I looked through knitting machine guides, user discussions, and recommendations, and these two models caught my attention:  
     
   Caydo Electric Knitting Machine M1 Pro  
     
   \[链接隐去\]  
     
   addiExpress Electric Knitting Machine  
     
   \[链接隐去\]  
     
   I’m mainly interested in stitch quality, pattern options, ease of use, and how reliably the machine works over time. I would also like something that can handle different knitting projects without too much troubleshooting.  
     
   For anyone who has used an electronic knitting machine, which model would you recommend?Any suggestions or advice would be appreciated. Thanks in advance.

2. **发言者 2**（回复第 1 条）：Do you mean circular?  As I thought Addi was circular.  Conventional knitting machines I have had a few Brother machines but they are only available second hand.  My favourite was the 950i. The Silver Reed which was bought new was a big mistake.  I don’t use them anymore as they play havoc with my shoulder.  
     
   So to clarify, which type do you mean?

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Access to Gemini was restricted for this account, globally, on Nov 30, 2026. It looks like this account has tried to override or circumvent abuse protections or safety filters, or violate Google’s policies You can find more details by taking action below.  
   How this policy violation was detected:  
     
   Google internal reporting  
   How this policy violation was reviewed and addressed:  
     
   Automatic processing  
   To get your access back, try taking action. You'll need to do this as soon as possible because your data in Gemini may be deleted. This service remains unavailable for your account until you take action and successfully complete verification.  
     
   You can download your data from some Google services. This lets you keep your data even if your access isn't restored.  
     
   我这个号是不是废了，就买过一次 jio，还能救回来吗，点 tack action 直接跳验证手机号

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Gram 3.6.1 released

2. **发言者 2**（回复第 1 条）：I tried Gram a few weeks ago and I am truley considering switching editors again after moving to Helix after decades of Sublime Text. That's just how good it is.

3. **发言者 3**（回复第 1 条）：The documentation in mdbook is a huge improvement\! It looks much easier to explore now.

4. **发言者 4**（回复第 1 条）：Gram has very quickly become my go-to editor, I really like it.  
     
   The Helix mode is pretty good — it's not quite perfect, but it's good enough that my muscle memory mostly feels intact.  The remote editing is brilliant — I can leave most of my projects on my desktop computer and access them from wherever via Tailscale and Gram.  And the performance, both at startup and while using it, feels great.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verifying Pennsylvania Borough Administrative Boundary  
     
   Hello. While browsing OSM with a local resident, he noted that the administrative boundary for the borough of Media, PA was incorrect. I’m curious if someone could check if this – and possibly other – PA borough boundaries are correct on OSM and, if not, advise how they could be corrected?  
     
   The specific OSM feature we were viewing is Relation: Media \(187632\). According to the metadata, the source of this boundary was the TIGER/Line® 2008 Place Shapefiles.  
     
   Below are the 2023 Delaware County Municipal Boundaries data from the Delaware County Planning Department. Note the descrepancy in the borough of Media boundary.  
     
   \[链接隐去\]  
     
   See also PennDOT open data \(2025\):  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Pennsylvania Municipality Boundary  
     
     Municipality boundaries for the Commonwealth of Pennsylvania.  
     
       
     
       
         
         
       
     
       
     
   Thanks for any help, and glad to be a new member of the OSM community.

2. **发言者 2**（回复第 1 条）：I’ve moved this from “Help” to the “United States” category - hope that is OK.

### 讨论 7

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

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 沒有共識的解決方案  
     
   這種事就是裝傻。  
   你不用去說服。  
     
   我們教小朋友養寵物的時候，就是放影片給他看，給他看寵物網紅的講解。  
   我們大人都要先看過，大家都十分理解養寵物很麻煩，  
   要勤勞有時間的人才能養。  
   他又不是返老還童，又養過小孩，也一定了解你有過敏的問題。  
     
   為什麼要裝傻，那是發生在你們彼此之間相處的模式和記憶中的事件所導致的。  
     
   解決方法就是直接說，  
   『你就是在故意氣我，我猜，你大概不愛我。』  
   『我們如果不愛了，那你想怎麼處理呢？』  
     
   跟你說，不愛了的伴侶太多了。  
   愛是什麼？就是願意配合對方，做一堆我們自己都覺得鬼扯的事。  
     
   破鏡無法重圓，你們之間無法回到過去，重新把記憶洗白。  
   任何努力，都無法修補『失望的記憶。』  
     
   惟一的辦法就是物理隔離，失望的記憶導致見面都有壓力。  
   各種事情都要對著幹。  
   因為她阻止不了她自己腦袋中的『別人的老公都一百分。』  
   你的地位在她大腦中下了十八層地獄。  
     
   幾乎是無解。  
     
   我建議你找理由不回家，然後觀察下次回家，老婆有沒有歡迎你。  
   如果老婆覺得你回不回家無所謂，那就是『已經處於失望』的狀況。  
     
   努力沒有用，就離婚。  
     
   \[引用未收录发言\]  
   : 各位大大好，最近我家老婆跟小孩想養貓  
   : 我試著陪小孩去一次貓店逗貓抱貓，也試過陪去收容所看貓抱了一下，因為我對氣味毛髮等各種敏感，加上也沒有喜歡，所以我就一直投反對票。  
   : 但是老婆去看了以後就越陷越深，現在說我不養貓不是真的理由，而是想要控制權。  
   : 這招打下來我不知道怎麼回應，我們也沒養過，我也理解喜歡小動物的心情以及愛貓人士的各種迷湯，只是老婆明明都知道我連乳液/香水/各種好的不好的味道都敏感，聲音也敏感，光去看貓試一下就渾身不自在，那我要怎麼辦呢？  
   : 好好跟老婆說了最後換來一句「為什麼是我說了算，為什麼是我在控制這件事」  
   : ===================== 以上請按Ctrl\+y刪除，以下請勿刪除 =======================  
   : 是否同意記者抄文：YES/NO  
   : -----  
   : Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：婚姻問題 一律建議離婚

3. **发言者 3**（回复第 1 条）：唉！

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Shine fixed-point MP3 encoder feat. LLM-extracted psychoacoustic model  
     
   Shine is a fixed-point MP3 encoder for devices without a floating-point unit.Version 4.0 adds a psychoacoustic model, still in fixed point, with no libm. It was built with an AI coding assistant in three separate passes. First, a description of how an existing psychoacoustic model behaves. Then, from that description alone, a normative spec \(doc/psy in the repo\). Finally, an implementation written from the spec alone. After that, PEAQ-driven tuning loops and a CPU loop \(profiling, reading the generated assembly, testing vectorization options\) took it the rest of the way.On our measurements, it runs about 3x faster than LAME at a similar PEAQ score. PEAQ is only a model of hearing, though, so there's a blind test comparing shine, LAME and FDK AAC, with live results: \[链接隐去\] \[链接隐去\]

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：坏了，我好像拉出了黄金巨蟒了\(´ﾟДﾟ\`\)

2. **发言者 2**：╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

3. **发言者 1**：这个绝对不能发，太离谱了，我都怕冲水冲不下去\(つд⊂\)

4. **发言者 3**：信息位即将到位，这下小肥可惨了

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Systemd - Service Hardening vs Containers  
     
   Discuss  
   With all the AI-based hacking that is occurring recently, I started to spend time improving the security posture of my Yunohost instance at home. The first thing I did was remove access to all apps on my instance from the public internet, and replace it with a Tailscale network, by removing port-forwards from my firewall into my Yunohost.  
     
   The second thing I did was have my LLM run a security audit of the Yunohost apps I have installed. It gave me a list of a few more security-related flags I could add my Systemd services definitions to reduce permissions. Rather that restricting permissions, I cold remove all permissions and grant only what is necessary – that is what a container’s perspective. I believe Systemd has some container-management now.  
     
   Is anyone else here interested in having their Yunohost apps installed into a Systemd-managed container, rather than a hardened Systemd service? I’m not a security expert, so I don’t know all attack vectors, but it seems like a better security choice to me.

2. **发言者 1**（回复第 1 条）：Actually, I think there’s a lot more to the security story than just service hardening. I’ll work on an essay that considers the whole picture and share it here.

3. **发言者 2**（回复第 1 条）：Please, if you find an important security issue: send a mail to the Security team \| Yunohost instead of publish here

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting group potluck soup that holds up in a slow cooker?  
     
   Our Sacramento knitting group meets Saturday afternoons and we take turns bringing something for the table. I have a slow cooker and was thinking about an easy lentil soup since it can sit on low for a few hours while we work through our projects. My concern is timing and texture: will the lentils turn mushy if they stay warm for three or four hours, and does the soup thicken too much as it sits? I also do not want to soak anything overnight because I usually decide what to make the morning of. I found a one-pot lentil soup recipe online that says no soaking is needed, but I have not made it and cannot speak to how it behaves in a slow cooker rather than on the stove. Has anyone brought lentil soup to a knit night or potluck and kept it warm for hours? Any tips on liquid ratios or when to add vegetables so they do not fall apart? I would appreciate hearing what worked.  
     
   I found this Easy Lentil Soup Recipe \(One Pot, No Soaking\) while searching for no-soak options, but I still can’t tell how it holds up on low for three or four hours without turning to mush. Anyone tried keeping lentils warm that long?

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 假討論真葉配  
     
   大家都知道  
     
   現在某社区 低卡這些論壇  
     
   充斥著一堆假裝是一般民眾  
     
   但其實是葉配口碑寫手的帳號  
     
   雖然知道這是他們的工作  
     
   但每次看到有些真的超葉的  
     
   就覺得這樣到底誰看不出來是葉配  
     
   一般人哪會這樣講話 我快笑死  
     
   例如 一個帳號先開一篇文說自己用某種產品的心得  
     
   用過好幾個牌子 評比文 跟大家分享  
     
   其中可能會分享到競品的缺點  
     
   接著其他帳號就會在下面留言說  
     
   蛤原來這個AA牌這麼難用 我還是繼續用我的BB牌好了～  
     
   類似這樣  
     
   我就想說笑死  
     
   一般人誰會這樣過度分享 自己平常在用什麼牌子  
     
   到底想怎樣  
     
   尤其是低卡  
     
   因為太常看到了  
     
   就覺得很煩很好笑  
     
   裝也不裝像一點

2. **发言者 2**（回复第 1 条）：登入數通常三位數,經濟狀況赤貧,推

3. **发言者 2**（回复第 1 条）：發文後就不再上線

4. **发言者 3**（回复第 1 条）：很難找真正被推薦的東西

5. **发言者 4**（回复第 1 条）：很多人看到合適的主題就會在底下留

6. **发言者 4**（回复第 1 条）：言聊天/發表自己看法/刷存在感/發洩

7. **发言者 4**（回复第 1 条）：……等，其實並不在乎是不是業配，

8. **发言者 4**（回复第 1 条）：排解寂寞\(?\)比較重要

9. **发言者 5**（回复第 1 条）：低卡那邊現在流行發黑特店家文

10. **发言者 5**（回复第 1 条）：但貼出來的對話內容

11. **发言者 5**（回复第 1 条）：就是店家回應根本超有耐心、超得體

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：之前淘宝、拼多多之类的地方还都能搜到，可以买，不知道是不是精神类药物的管制 10 月 1 起管理严格，发现最近哪里都找不到了，大家还有渠道么？

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A decades-old bug in Knuth's long division

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[mal wieder\]maxspeed-Rat gesucht  
     
   Guten Abend zusammen,  
     
   ich brauche mal euren Rat.. hier bei mir in Lübben, z.B. Ernst-von-Houwald-Damm . Auf dem Bild bei Mapillary \[链接隐去\] ist schön traffic\_sign=30 @ \(7:00-20:00\) zusehen, soweit so gut. Nur sind gerade jüngst diese beiden Schilder mal wieder abmontiert worden. Das heißt, zu Zeit gibt es diese Beschränkung nicht\!  
     
   Das Spielchen ist mir letztes Jahr schon aufgefallen.  
     
   Was würdet ihr da machen?  
     
   Im Moment ist sind die 30 noch gesetzt.  
     
   Das wäre doch ein Beispiel seasonal? aber was, wie? seasonal=“Tourismus-Zeit”?  
     
   Ideen?  
     
   Danke,  
     
   Sven

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Was würdet ihr da machen?  
     
   Bei der zuständigen Straßenverkehrsbehörde mal nachfragen, ob das behördlich so angeordnet ist und mit welcher Intention.

### 讨论 19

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

6. **发言者 6**（回复第 1 条）：重點男生還有先預告，女的還拿小孩當盾牌

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Forthcoming saturation curve module.  
     
   I first learned about this new module in my post regarding AGX saturation, which led to me obtaining a nightly build, in order to experiment with it.  
     
   It is an amazingly intuitive module, and I suspect that in most cases there will be no need to call upon its guided filter options.  
     
   I was therefore disappointed to discover that I was unable to pin the curve to my Quick Access panel, which I would find incredibly useful.  
     
   I strongly suspect that this may be an oversight, because other curves and graphs can be pinned to Quick Access, as can all of the other saturation curve controls.  
     
   Below is a screen grab of the which options can be pinned.  
     
   \[图片省略\]SC options447×522 66.4 KB

2. **发言者 2**（回复第 1 条）：I think the best thing would be to go to GitHub and create an issue. I’m almost sure that this can still make it to 5.8

3. **发言者 1**（回复第 2 条）：I’m afraid that I wouldn’t know where to begin.

4. **发言者 3**（回复第 3 条）：Go to github, register, login. Then in darktables repo open an issue and fill out the template. And maybe add 发言者 4 to ping the creator of this module :slight\_smile: .

5. **发言者 4**（回复第 4 条）：no need for that: satcurvergb: fix QAP exposure by 发言者 4 · Pull Request \#23275 · darktable-org/darktable · GitHub

6. **发言者 5**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   I have absolutely no idea what that means  
     
   this is premium “service” in a FOSS community

7. **发言者 1**（引用未收录发言）：\[图片省略\] 发言者 3:  
     
   opens a pull request which, once approved by the maintainer, pulls the code-change into darktables codebase.  
     
   My brain cell read it as withdrawing the request to fix it, which rather baffled me \(but that ain’t new\).

8. **发言者 2**（回复第 1 条）：I’d feel better if they were called “push request” :sweat\_smile:  
     
   But I remember reading some posts that the name makes sense even if it appears wrong, but forgot what it was

9. **发言者 6**（回复第 8 条）：\[图片省略\] 发言者 2:  
     
   that the name makes sense even if it appears wrong  
     
   push &amp; pull: it’s all a matter of relativity… :innocent:  
     
   sorry, could not help myself

10. **发言者 7**（回复第 8 条）：\[图片省略\] 发言者 2:  
     
   I’d feel better if they were called “push request” :sweat\_smile:  
     
   Well, you push it to your repo, and you request the maintainer to pull it into their repo, so “pull request” make sense :slight\_smile:

11. **发言者 3**（回复第 10 条）：Considering the action a Pull Request requires to fulfill is a “merge” IMHO “Merge Request” is the more sane term for a PR.

### 讨论 21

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

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: gh-stats – one self-hostable SVG card for a GitHub profile README

2. **发言者 2**（回复第 1 条）：Generate failed http 502

3. **发言者 3**（回复第 1 条）：And yet another Goodhart's law propagation device ;\)

4. **发言者 4**（回复第 1 条）：Generate failed http 502

5. **发言者 5**（回复第 1 条）：Does anyone find these cards actually useful? The letter grade has absolutely no meaning to me, and as far as I can see there is now way to see how it was assigned.Discriminating developers by the presence of such a card is more meaningful than the contents on it.

6. **发言者 6**（回复第 5 条）：&gt;Does anyone find these cards actually useful?Well, it's pretty useful to my ego, I suppose. Development gameification, similar to Wakatime. Would I ever look at anyone else's? No

7. **发言者 7**（回复第 1 条）：gh can't cope with modern dev flows  
   I'm self building, deploying, packaging with my agents for my private repos

8. **发言者 8**（回复第 1 条）：Commits / Stars / PRs were never a great metric, but they used to have some kind of meaning, for example to find a popular library for a given topic. These days it's just noise.

9. **发言者 9**（回复第 5 条）：&gt; Discriminating developers by the presence of such a card is more meaningful than the contents on it.  
     
   This. I normally check out the profiles of random developers who follow me on GitHub. They often have an elaborate personal README, little in the way of their own repositories and follow thousands of other accounts.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：失业了但是为了应付家里人还要假装上班，去外面毫无目的地骑一圈共享单车到了时间再回去\( ´\_ゝ\`\)

2. **发言者 2**：像是日本电视剧里会出现的那种中年男性\( ﾟ∀。\)

3. **发言者 3**：像是日本动鳗里会出现的那种青年男性\( ﾟ∀。\)

4. **发言者 4**：像是中国某社区上会出现的肥肥\( ﾟ∀。\)

5. **发言者 1**：日本中年男性这样做是为了逃避妻子的抱怨吧，可我家里有比这个可怕上万倍的存在啊

6. **发言者 5**：\( ´\_ゝ\`\)

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Santa's Sack Swap Round 5 Gallery  
     
   Santa's Sack Swap Gallery  
     
   \[图片省略\]Supreme\_Santa\_Sack1734×2077 339 KB  
     
   Swap thread

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz Staffel 14  
     
   Moin,  
     
   der Dezember steht ganz in Sachen vom Nerd Quiz.  
     
   Am Mittwoch, den 02.12.26, kommt die erste Folge der neuen Staffel. Zugleich erscheint im Dezember außerdem die Nerd Quiz App, worüber im kommenden Almost Daily geredet wird.  
     
   \[图片省略\]Screenshot 2026-11-29 212136786×658 206 KB

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Desktop Pet works fine on my computer, but not others?  
     
   Godot Version  
   4.6  
     
   Question  
   Hi. I made a Desktop Pet recently on Godot utilizing DisplayServer.window\_set\_position\(Vector2i\). I’m moving a transparent window the size of my sprite across the taskbar to simulate walking/moving/etc. This works great in my editor, and when I exported it to Windows and ran it on my laptop, it worked. I sent it to my friend for testing and on their computer the window refuses to move as well the gravity seems to be faster. I really appreciate the help\!  
     
   My code for window moving:  
     
   func \_ready\(\) -&gt; void:  
   	await get\_tree\(\).process\_frame  
   	\_Window.min\_size = cow\_size  
   	\_Window.size = \_Window.min\_size  
   	\_Window.position = Vector2i\(\(DisplayServer.screen\_get\_size\(\).x/2\) - \(cow\_size.x/2\), taskbar\_pos\)  
     
   func \_process\(delta: float\) -&gt; void:  
     
   	...  
   			  
   	else:  
   		if is\_walking:  
   			walk\(delta\)  
   		if walk\_direction == 1:  
   			emitter.position = Vector2i\(120,25\)  
   		else:  
   			emitter.position = Vector2i\(40, 25\)

2. **发言者 2**（回复第 1 条）：Be careful with process function since it can run at different rates depending on the power of the computer, be sure to use the delta time, or limit the frame rate, which \_process is usually runs once a feame.

3. **发言者 3**（回复第 1 条）：发言者 2’ note about \_process running at different rates could explain the gravity difference if the movement isn’t multiplied by delta. The OS scale point also matters if the friend’s display isn’t at 100%. Is that machine on a mixed-DPI setup, such as a laptop plus a second monitor?

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Measuring for skirt  
     
   I want to make a wrap around afghan \(or skirt\). Anyone have tips on how to measure myself so it fits around me at waist level, down to my feet?

2. **发言者 2**（回复第 1 条）：I’d prob use a blanket, afghan or bath sheet to help with the measuring and put a pin in place at the size i wanted.   I tend to measure several times to see if i5 comes out the sme each time, or then take best guess or average.  
     
   Will you need an overlap too?

3. **发言者 3**（回复第 1 条）：Just as a rough measurement, I would take your waist plus one half width.  So if your waist is 30", make it 45" wide.  Length, measure from waist down.

4. **发言者 4**（回复第 1 条）：It may help to look at a pattern for a skirt. Often there’s a waistband knitted in with an elastic run through it. That minimizes some of the shaping for the waist and hips.  
     
   \[链接隐去\]  
     
   There are a couple on Ravelry for free that may give you some ideas.

5. **发言者 1**（回复第 2 条）：I think just a small overlap.

6. **发言者 1**（引用未收录发言）：Actually, I just want it as a wrap around blanket for riding with my husband who loves AC:\). Perfection isn’t required, I just don’t want it to fall off me or drag on the ground.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：周五去北京到客户现场部署 早上被人家放了鸽子 说周一再说 没办法那只能等周一具体问题具体分析  
     
   没想到变卦变得猝不及防 改成周六了... 周五本来订了晚上的票\(人太多只有站票\) 这下省的回去了 住一晚上免得折腾  
     
   下了地铁还有不到 8km 想想自己很长时间没有徒步了加上喜欢夜行 这就开始  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   忘看是哪座桥哪条河了... 疏忽了下忙活一白天 脑子不清晰了  
   到酒店花了不到一个半钟头

2. **发言者 2**：手机照片有位置 打开地图就知道哪里了

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Refurb weekend: Silicon Graphics Fuel ... times two

2. **发言者 2**（回复第 1 条）：Having an SGI habit is a little like having a 1970s British sports car habit, only with \*slightly\* less rust.

3. **发言者 1**（回复第 2 条）：I dunno, I've seen some miserable Personal IRISes with Leyland-level rust\!

### 讨论 31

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

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：siril script files disappear  
     
   Hi there, i downloaded the new version, 1.4.5, i processed a set of shot, and everything goes well, then i restarted Siril, tried to processing a new set of shot, but the sub menù “Siril Script Files” disappear, It’s impossible to do a OSC preprocessing. Appimage version on Ubuntu 26.04

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   It’s impossible to do a OSC preprocessing  
     
   Fortunately you can process without scripts.  
     
   About your issue I need more information.  
     
   But on Ubuntu, I recommend using the PPA repositories.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NBL under powered  
     
   I have NBL speakers powered by a SN3 but the bass is somewhat lacking. AI suggests adding a NAP 250.2 but I’m a bit hesitant as I think it’s a similar output power to SN3. Would it really make much difference to my NBLs or does the lack of bass point to something else?

2. **发言者 2**（回复第 1 条）：A nap 250 will give you more powerful and controlled bass.  
     
   A better preamp like Nac 82 or 282 would give a very good uplift.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   a similar output power to SN3  
     
   The 250 is a fully regulated power amp.  
     
   Our SuperUniti is 80W into 8 ohms, 250DR is same.  The difference in speaker control and bass on our SFs was quite remarkable.

4. **发言者 4**（回复第 1 条）：I wouldn’t think there is a problem with the SN3 not providing enough power. I run DBLs with 23 watts per channel tube monoblocks and the bass shakes my walls.  
     
   Could you offer some information regarding your setup. Speaker placement, cabling, racks etc.

5. **发言者 5**（回复第 1 条）：Naim speakers are generally fairly easy to drive, however they are much harder to get the best from. Even a basic NAP110 or NAP150 will “drive” them, but it the biggest difference comes from the quality of front end - primarily source but also pre-amp.  So in short, they are not so much “amp dependant” as “source dependant”.

6. **发言者 6**（回复第 1 条）：As per the SNAXO for active speakers thread, you’ve got some speakers which really need a lot more up front in source and amplification to get them to sing.  
     
   You may be better off finding some different speakers that would be more suited to the SN3 and ND5 XS2. Both very fine components, but just not really at their best used with NBLs.

7. **发言者 7**（回复第 1 条）：Indeed. I’d let the NBLs go, get a nice pair of SBLs, and be happy with the electronics I’ve got.

8. **发言者 8**（回复第 1 条）：How about getting a home demo with a sub \(or two\)?

9. **发言者 9**（回复第 1 条）：If not close to the front wall the bass would certainly suffer, but if you do have them positioned correctly it may be that they are simply have less output in the bass than your taste desires \(my understanding NBLs are somewhat lean on the bass, with greater emphasis higher up\). Did you audition before buying, and was the bass better to you then?

10. **发言者 10**（回复第 1 条）：If it’s about source weakness, then the cheapest choice would be a Naim dac.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: What's Worth Your Click?  
     
   in this atmosphere, what do you support through clicks and views nowadays?

2. **发言者 2**（回复第 1 条）：It is hard to follow up the trends. I think the AI news or issues make me click.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ´ρ\`\)哈密瓜冰淇淋，听着就好幸福哦

2. **发言者 2**：σ\( ᑒ \)

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Quilty Paper Bookmark  
     
   For the last several years we give my MIL an annual subscription to Quiltfolk magazine. Every year I print out the email I receive saying they’ve renewed and cut out the cute quilty header and put it in an envelope or otherwise wrap it.  
     
   \[图片省略\]QuiltFolkBookmark02576×284 42.6 KB  
     
   This year I am in possession of some borrowed dies and embossing folders including these quilt-related ones\! So I made a bookmark instead.  
     
   \[图片省略\]QuiltFolkBookmark01336×576 41.3 KB  
     
   We’ve ordered and special issue that is on the way, so I’ll put the bookmark in it then wrap that.

2. **发言者 2**（回复第 1 条）：That’s an awesome idea for a gift subscription\! And an adorable bookmark.

3. **发言者 3**（回复第 1 条）：I love the idea of coordinating your card to the giftcard and this bookmark is too cute\!

4. **发言者 1**（回复第 1 条）：Thanks, friends\!

5. **发言者 4**（回复第 1 条）：I love this idea\! This way you have something nice and useful to wrap up and give on the day. I like subscriptions as a gift too, that way you have something to look forward to all year.

6. **发言者 1**（回复第 5 条）：Thanks\! And this subscription is kind of expensive, so something a lot of people would not get for themselves. Plus, like a lot of older people she has everything she needs and just about anything she wants, so gifts are difficult to think of.

7. **发言者 5**（回复第 1 条）：So cool\!\!\!  
     
   Love this

8. **发言者 1**（回复第 7 条）：Aw, thank you\!

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What am I doing wrong in this custom sentence?  
     
   \[图片省略\]277721080×2102 153 KB  
     
   I’m trying to add this sentence for the vocab word 捧げる, but I get the error in red. I don’t get what I’m doing wrong, my answer IS in Japanese, isn’t it?

2. **发言者 1**（回复第 1 条）：Okay, it works if I use just hiragana but… a\) the error message doesn’t make sense because hiragana IS Japanese, but also, for a vocab example sentence, why can’t I use kanji? I’m trying to learn the vocab, which does include a kanji?

3. **发言者 2**（回复第 1 条）：I haven’t used this feature, so forgive the speculatory answer, but maybe it’s a mobile vs web issue\(?\). I get the following when trying to gin up a sentence:  
     
   \[图片省略\]image853×938 51.5 KB  
     
   As per the on screen instructions and the with your experience, I get no error using kana only.

4. **发言者 1**（回复第 1 条）：But yours says you can use kanji with hiragana in parenthesis, but that also doesn’t work…  
     
   \[图片省略\]277761080×2102 153 KB  
     
   Maybe I should try on web later?

5. **发言者 1**（回复第 1 条）：I was on mobile, in the app, yeah\! With your help, I was able to get the right brackets and I got it to work\! Thanks\!

6. **发言者 3**（回复第 5 条）：发言者 1 发言者 2  
     
   I am fixing this issue in the mobile app right now\!

7. **发言者 4**（回复第 1 条）：your answer probably shouldn’t include the exclamation mark, otherwise you’d have to type it in every time. But it’s also part of the template  
     
   \(personally I wouldn’t include the よ either and instead make it part of the template too\)

8. **发言者 1**（回复第 7 条）：you’re right, I was playing around with the sentence, but I did it like this now, and it seems to work\!  
     
   \[图片省略\]278201080×2102 145 KB  
     
   \(it’s a line from 進撃の巨人, so I wanted to keep the よ in the word as I want to practice the full phrase, otherwise you’re right and the よ would be better as part of the template. Thanks for the tips\!\)

9. **发言者 1**（回复第 6 条）：ah, thank you so much\!

10. **发言者 3**（回复第 9 条）：发言者 1, 发言者 4 is right, both mobile and the web do not support the exclamation mark in the answer :person\_bowing:

11. **发言者 1**（回复第 10 条）：yeah, I removed it\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Duel - Roblox Animation  
     
   Excited to share a teaser from my latest 3D animation project, “The Duel” :cowboy\_hat\_face: \(Full video link at the end\)  
     
       
     
   This piece was an exercise in building tension through pacing, camera framing, and lighting—bringing a classic Western standoff into a stylized 3D world using Blender, with Roblox Characters;  
     
   Always open to feedback on camera work and pacing from fellow 3D artists and creators\!  
     
   \[图片省略\]Render \#11920×1080 1.04 MB  
     
   \[图片省略\]Render \#21920×1080 1.19 MB  
     
   \[图片省略\]Render \#31920×1080 1.19 MB  
     
   \[图片省略\]Render \#41920×1080 1.18 MB  
     
   \[图片省略\]Render \#51920×1080 961 KB  
     
   Watch the full 2-minute short on 某社区: Marshall 3D 某社区 Channel  
     
   Thank you guys\! Xoxo :kissing\_face\_with\_closed\_eyes: :kissing\_face\_with\_closed\_eyes:

### 讨论 39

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

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 意外發現這期發票中獎  
     
   原本這期雲端獎還沒開的時候  
   在看一般獎都是全貢辜  
   結果今天看信箱才發現自己這期中了1000  
   感覺比之前發票中獎還要爽上好幾倍，喜上加喜\+\+

2. **发言者 2**（回复第 1 条）：大放送 自己人限定

3. **发言者 3**（回复第 1 条）：我中700元，沒中的真的是天選之人

4. **发言者 3**（回复第 1 条）：我認識的人還沒聽說有人這期沒中

5. **发言者 4**（回复第 1 条）：中了2張200的

6. **发言者 3**（回复第 1 条）：正常最少有一張200元

7. **发言者 5**（回复第 1 条）：紙本都還沒對

8. **发言者 6**（回复第 1 条）：我有一次也是一開始看沒中

9. **发言者 6**（回复第 1 条）：隔一天去看發現有中雲端獎

10. **发言者 6**（回复第 1 条）：明明很多人沒中還在說正常有200

11. **发言者 7**（回复第 1 条）：沒中獎是天選之人?中獎率多少???\!\!

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我最近独立做 App 和网站，发现一个挺琐碎的问题：代码是让 Agent 写的，到了 App 图标、引导页插画、网页配图，又要出去找生图工具，复制提示词，下载文件，再回来继续做。  
     
   所以后来我把自己的创作流程做成了一个小工具 PixMCP。除了网页工作台，也在尝试通过 Skill 和 MCP 把生图、图片编辑、视频等能力放回 Agent 的对话里。现在有些客户端的接入已经跑过，也还有不同客户端的体验需要打磨。  
     
   我不想继续一个人猜需求。这次想找 5 位最近真的在做 App、网站或者内容工具的朋友。你可以直接拿一个正在做的任务来，例如 App 图标、功能页插画或产品海报，我们一起看看能不能把它做出来。  
     
   不需要充值就开试（在现有新账号体验额度覆盖的范围内）。我可以跟着你把第一次任务跑通；做不成或者哪里难用，直接告诉我就好，不需要好评。  
     
   有兴趣可以回帖说一下你正在做什么、平常用哪个 Agent。入口：\[PixMCP\]\(\[链接隐去\]

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I ported my Vulkan game engine to macOS in one day

2. **发言者 2**（引用未收录发言）：Technically Valve is not paywalling because they don't abuse their platform to disallow games from running on your system or preventing competitors from doing so. You are also not restricted from selling your game on another storefront or through direct sales. The downside is that they do have most of the market so not great either.

3. **发言者 3**（引用未收录发言）：It's likely because you're paying Valve for a service \(Steam's infrastructure and distribution\), while you're paying Apple just so that they'll allow people to run your software \(without scary warnings and workarounds, anyway\).

4. **发言者 4**（回复第 3 条）：You pay Apple for the same thing, infrastructure and distribution on App Store and its related services. Nothing stops you from releasing to App Store since you paid for that ability anyway.

5. **发言者 5**（回复第 4 条）：We are talking about signed/unsigned binaries distributed outside the App Store though. With the Apple developer program you can get signed binaries, if you don’t pay Apple you get scare tactics.

6. **发言者 6**（引用未收录发言）：I'm unsure about Apple, but Valve's one time appid registration fee is recoupable after the product/app/game earns at least 1000 euros/dollars.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Edifici Valle Caudina da Microsoft Building Footprints, va bene?  
     
   Ciao a tutti\!  
     
   Vengo da un paese della Valle Caudina e ho notato che su OSM mancano un sacco di edifici. Vorrei aggiungerli partendo dai footprint Microsoft \(licenza ODbL\), solo con building=yes.  
     
   Ho già preparato i file escludendo quello che è già in OSM. Il mio piano è controllarli manualmente in JOSM e caricarli a mano, in changeset piccoli. Sono circa 14 comuni.  
     
   Va bene così, o serve una pagina wiki per l’import?  
     
   Grazie,  
     
   Riki

2. **发言者 2**（回复第 1 条）：Ciao, secondo me se verifichi e carichi manualmente le singole way stai mappando con l’aiuto di un layer tematico e non facendo un import. In questo caso non è necessaria la discussione perché di fatto stai facendo tu tutto il lavoro invece di usare un’ automazione.  
     
   Mi rimetto comunque al parere di chi segue normalmete questi processi :slightly\_smiling\_face:

3. **发言者 3**（回复第 1 条）：Anche secondo me non serve nessuna discussione.  
     
   Tieni conto che RapiD permette di aggiungere velocemente su OSM i footprint Microsoft \(previo controllo manuale e solo a 50 edifici per changeset, se non erro\).

4. **发言者 4**（回复第 2 条）：Guardando in zone dove c’è attività di mappatura H.O.T. si vede spessissimo l’utilizzo di Microsoft, quindi in qualche pagina wiki ci sarà scritto … ecco, nel frattempo ha risposto anche Antonino.

5. **发言者 5**（回复第 1 条）：Hai provato a confrontare i dati con quelli del DBSN? Magari questi ultimi sono più precisi/attendibili. La qualità di Microsoft Building Footprints nella mia esperienza lascia spesso a desiderare, ma presumo dipenda da zona a zona \(come il DBSN daltronde\) .

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Control Brushless Drill with arduino or esp32 \(Need Help Please\)  
     
   I am writing this topic and I know someone named classifiedsecret guy solved this problem and he had same problem to solve, I create this post because cant contact him and please guys if its possible to help me I have limited testing environment dont have fancy tools, I have 20v brushless cordless drill and want to control it with arduino or esp32, any help will be useful

2. **发言者 2**（回复第 1 条）："Control drill" is vague. What you need to do? Turn it on/off? Adjust speed? Change direction? Read current rpm? ...

3. **发言者 3**（回复第 1 条）：Why do you want to do that, but more importantly, why have you already decided on the hardware? AFAIK, every book ever written on systems design starts with the comment that picking the hardware first causes many projects to fail.  
     
   Talk/tell us WHAT you are trying to do, then maybe someone can help.

4. **发言者 3**（回复第 1 条）：Did you try to search for him?  
     
   \[图片省略\]Screenshot 2026-11-27 at 20.57.531782×1274 176 KB

5. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I have 20v brushless cordless drill and want to control it with arduino or esp32, any help will be useful  
     
   If it is currently controlled by the trigger pressure, you need to tell us how the trigger is wired and what the voltages and signals are on those wires.  What are the changing values as the trigger is pressed?  All that will have to be duplicated by your Arduino project.

6. **发言者 5**（回复第 1 条）：Try Google "The electronics of a cordless brushless drill"  
     
   Expand that to robotics.  
     
   It does say that using it with Arduino or ESP is difficult. It doesn't mean impossible, though.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Redmine: Backup don´t work  
     
   What app is this about, and its version: Redmine, 7.0.1~ynh1  
     
   What YunoHost version are you running: yunohost\_version: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   I tried to make a backup through the online-module of Yunohost. For Redmine the Backup stopped with the warning: rbenv: version \`3.4.11’ not installed.  
     
   I also tried to do an update - the scripts stopped at the same point with the same message. See Log.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2026 Nerd Games Swap Gallery  
     
   \[图片省略\]2026 Nerd Games Swap1920×1920 958 KB  
     
   Gallery for the 2026 Nerd Games Swap

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2d text based game section in a 3d game  
     
   Godot Version  
   4.5.1.stable  
     
   Question  
   I have a 3d game, but I want certain actions to bring the game into a 2d text based dialogue thing. Think Sunless Skies/Seas. What node would I use to go about this?

2. **发言者 2**（回复第 1 条）：You can use a LineEdit node to input text from the player.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Glance: where is the glance.yml file?  
     
   What app is this about, and its version: Glance, 0.8.8~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   I need to edit the glance.yml file from terminal, but I can’t find it. There is only one file \(“glance”\) inside /var/www/glance  
     
   Where can I find the yml directory?  
     
   Thanks  
     
   Share relevant logs or error messages  
   This happens if I run that only file:  
     
   ./glance  
     
   parsing config: reading glance.yml: open glance.yml: no such file or directory

2. **发言者 2**（回复第 1 条）：it should be  
     
   /home/\[链接隐去\]

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   /home/\[链接隐去\]  
     
   It definitely is\! Thank you, my memory was totally black\!

<!-- samples:end -->

