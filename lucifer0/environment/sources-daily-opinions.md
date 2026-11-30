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

采集时间：2026-11-30 15:29:29（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：London Overound line route maps  
     
   Hello. I am trying to use OSM data to generate London Overground line diagrams using \{\{Rapid transit OSM map\}\} template on Wikipedia.  
     
   Here are the six line diagrams: User:MRSC/sandbox18 - Wikipedia  
     
   Three of them are working. Liberty/Suffragette/Lioness.  
     
   But I am struggling to get Mildmay, Weaver and Windrush working. Mildmay and Windrush have the route lines but not the stations, so I am hoping that’s an easy fix. Weaver looks like it has got mangled with Lea Valley lines and might require some untangling. But I’ve exhausted what I think are the correct updates to OSM and Wikidata and would appreciate some help.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：折痕真的已经几乎看不到了，对比 find n6 都优秀了很多。系统方面不谈，纯硬件肯定是目前最好的折叠屏手机。

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Everyone Here Is a Person

2. **发言者 2**（回复第 1 条）：\(offtopic\) Funny title considering how this is hosted on mataroa.blog which I had to ban for indieblog.page submissions because all of the submissions were blogs written by AI bots.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们对于最近爆火的ai短剧有什么看法吗，身边有好多人在看，感觉普及程度已经和短视频差不多的感觉了\( ﾟ∀。\)

2. **发言者 1**：肥对于ai短剧的感觉就是千篇一律的ai声脸和剧情，甚至连配乐都是同一个，看多了不会感觉腻吗\( ﾟ∀。\)

3. **发言者 2**：早就腻了

4. **发言者 3**：没看，周围人都在看，我说实话感觉看着很ex不知道为什么，完全看不下去。AI生成的画面都油油的，剧本都是那种强行制造冲突很降智的剧情，真的不知道周围人怎么一直看下去的\( ﾟᯅ 。\)

5. **发言者 4**：我不看，但是家里人开外放猛猛看\(;´ヮ\`\)7光听对白就是那种ai语音大喊龙王文学，感觉挺几把无语的

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   确实，那个画面看着太亮了，像是饱和度拉满生成的，而且很塑料的感觉

7. **发言者 5**：现在我还是看ai宝宝卖萌  
     
   ai短剧最终还是得看剧本的，剧本好确实不错  
     
   现在基于网文生成，很多网文就那个质量  
     
   但确实有视频会让内容好看一些  
     
   昨天刚看了本斗罗同人文的视频  
     
   视频前段大概十几章的剧情是ai漫剧，后面就是传统的听书  
     
   写的还可以，但也就好白文的水平，但开头有漫剧演绎确实更让人想看一点  
     
   只能说ai漫剧这个东西必须和稍微有点质量的小说剧情结合才能1\+1＞2

8. **发言者 6**：点子比视觉效果要重要得多，那些ai短剧没有好点子的话开头就留不下我，依然是有好有坏，坏在批量产低质量内容，好在作者有灵感的情况下确实有意思

9. **发言者 7**：没看，周围确实有很多人在看，看到半夜两点三点的，但感觉这就没啥意义了

10. **发言者 8**：every day an apple, keeps doctor away from me  
     
   每天看红果，博士学位远离我  
     
   \( \`д´\)所以我坚决不看短剧

11. **发言者 9**：\(\`ε´ \)不看，但是我经常看爱慕杰宇宙的故事

### 讨论 6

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

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for a no-code visual builder to make a small photo portfolio app  
     
   I shoot photos as a hobby and want to build a simple mobile app for my own portfolio, nothing commercial. I have been trying FlutterFlow since it looked approachable for someone without a coding background, but the export and pricing situation has me second-guessing it. What I actually need is something where I can lay out galleries, preview on a phone, and pull the project down locally so I am not stuck if a service changes or disappears. I am on Linux, which already ruled out a couple of options I looked at. I do not need AI generation features at all, just drag-and-drop layout and a way to keep the result with my own files. Has anyone built a small gallery or portfolio app with an open alternative and been able to keep the source without monthly lock-in?

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Founders who shut down a company, what did you do with the code?  
     
   Deleted it, left it in a private repo, sold it, licenced it, open-sourced it, handed it to investors? Curious what people actually do, and whether anyone regretted it.

2. **发言者 2**（回复第 1 条）：Strip out the sensitive info and open-source the code. Just using GitHub as a backup site :-\)

3. **发言者 3**（回复第 1 条）：Open sourced it and left it to rot.

### 讨论 9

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

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Feedback Wanted: Fish Character Design for Animated Short  
     
   I am working on an environmental short film about ocean pollution called Stay Strong Don’t Do Wrong.  
     
   I created a poster for the film, shown below, and would appreciate feedback on the following:  
     
   Does the fish character look appealing as a main character?  
     
   Does the ocean pollution theme come across clearly?  
     
   Does the poster feel compelling and make you curious about the film?  
     
   Any additional suggestions would also help  
     
   Below is the current poster:  
     
   \[图片省略\]Thumbnail Poster 13840×2160 1.17 MB

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：AC Voltage Detection circuit  
     
   Hi guys,  
     
   I was looking for a way to detect AC mains voltage \(120V here in the US\) when a fan in an enclosure turned on. I'm not measuring the voltage, just detecting it's presence.  
     
   Edwin Robotics had a breakout board I used for a little while since it was convenient, but now I am looking to bring to parts onto my own PCB. I know there is a necessary separation distance and board cuts that need to be done from DC.  
     
       
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   230v/110v AC Mains Detection Module Hookup Guide \| Learn with Edwin Robotics  
     
       
     
       
         
         
       
     
       
     
   My question is, how would you rate this for safety, and what would you add or change?  
     
   \[图片省略\]1121×275 8.76 KB  
     
   Thanks

2. **发言者 2**（回复第 1 条）：You have opto-coupler as isolation. If you want more robust isolation, you may use a tiny 120V/5V PCB mountable transformer \(Fig-1\).  
     
   \[图片省略\]image300×300 40.2 KB  
     
   Figure-1:  
     
   Zero Crossing Detection Circuit: \(tested for 240V/5V\)  
     
   \[图片省略\]image448×232 4.14 KB  
     
   Figure-2:

3. **发言者 3**（回复第 1 条）：Your circuit could use an AC optocoupler \(say LTV 814\) which has two leds reversed with respect to each other.  
     
   You could also look here: Mains voltage detector \(neon bulb based for 230v door bell repeater\)

4. **发言者 4**（回复第 1 条）：That board was designed for 230V and most likely will not work on 120V.  
     
   What optocoupler do you plan on using?

5. **发言者 5**（回复第 1 条）：A simple SPDT relay with a 120VAC coil would work. There will be contacts closed for AC on and also for AC off.

6. **发言者 6**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   what would you add or change?  
     
   Two high-power resistors BEFORE the bridge rectifier, to share the voltage and keep the temperature down.  
     
   \[图片省略\]564\[数字标识隐去\]×306 12.9 KB

7. **发言者 7**（回复第 1 条）：If you have an old 5 VDC power supply, use it to monitor the presence of AC.

8. **发言者 8**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   No connection to mains anywhere.  
     
   Many multimeters /testers can detect mains live NCV without earth connection, without user holding the device. I wouldn't mind to learn how they do it.

9. **发言者 9**（回复第 1 条）：\[图片省略\]Mains detector765×464 45.1 KB  
     
   Any AC opto coupler.  
     
   Pin with internal pull up \(no 10k resistor\).  
     
   Zero crossing removal can be done in software \(no capacitor\).  
     
   Two resistors for safety.

10. **发言者 10**（引用未收录发言）：Yes, seen it.  
     
   Plug wired correctly, neutral and live swapped in the socket. No RCD.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Phono cable recommendation  
     
   Hi all  
     
   Currently using technic sl1200mk7 with Rega aria phono, looking for a phono cable from turnable to phono, any recommendation?  
     
   Turnable to phono - ??  
     
   Photo to nac 252 - hiline  
     
   Nac252 to nap300 - SL cable  
     
   Nap300 to speaker - SL cable

2. **发言者 2**（回复第 1 条）：I use Siltech Classic Legend 380i and Lyra PhonoPipe phono cables. Both sound better than anything else I tried \(e.g. Cardas and Musical Surroundings\).  
     
   I might upgrade my Siltech to the 680i spec.  
     
   Mine are DIN/XLR but all these are available in DIN/RCA versions as well.

3. **发言者 3**（回复第 1 条）：I use my Linn supplied T Kable that turns out to be Mogami 2549 RCA  
     
   If it’s good enough and comes supplied with a five grand arm it’ll do me. :\+1:

4. **发言者 4**（回复第 1 条）：What cartridge do you have? If moving magnet, the cable between the deck and phono stage needs careful consideration for length and capacitance as it will affect the sound. Moving coil less so, but effective shielding to reduce interference is desired here.

5. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   an extremely expensive phono cable isn’t worth it for the SL1200MK7.  
     
   ^  This.

6. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   I won’t cast doubt on your experience but changing the loading resistance would be having far greater effect than reducing capacitance by a few pF.  
     
   I said nothing about changing capacitance on the phono-stage. That’s not relevant to my point. I was only referring to how  capacitance of the phono-cable itself can affect loading.

7. **发言者 6**（回复第 1 条）：I am very happy with van den Hul the Mountain from my SUT to phono stage. Very well shielded. No hum at all. Very well balanced and transparen. If you find a used one it can be quite bargain…

8. **发言者 7**（回复第 1 条）：Let AI answer the question?  
     
   \[图片省略\]image865×788 112 KB

9. **发言者 8**（回复第 8 条）：发言者 7 In compliance with forum rules, please post which AI tool you used here.  Thanks.

10. **发言者 7**（回复第 8 条）：Google gemini was used for the answer

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本行第一餐就卡關  
     
   本來預計吃牛排，結果滿坑滿谷的人  
   如示意圖：  
   \[链接隐去\]  
   \[图片省略\]  
   各位姊妹們會繼續等嗎？  
   我後來吃別家了QQ

2. **发言者 2**（回复第 1 条）：去日本吃牛排幹嘛 台美都不輸阿@@

3. **发言者 2**（回复第 1 条）：日本要吃燒肉 拉麵 壽司

4. **发言者 2**（回复第 1 条）：因為你沒錢吃正統懷石 就pass

5. **发言者 3**（回复第 1 条）：日本吃餐廳好累,座位小小都擠一起

6. **发言者 4**（回复第 1 条）：牛排只要牛肉好 根本…

7. **发言者 5**（回复第 1 条）：去吃拉麵或大阪燒

8. **发言者 6**（回复第 1 条）：這家在沖繩很有名嗎？好像去過

### 讨论 14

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

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A bug report starts before the bug  
     
   “The door does not open” tells you where a player got stuck. It does not tell you how to get there.  
     
   Suppose the door depends on a key collected earlier. Testing it from a fresh game, a developer shortcut and an old save might give you three different starting states.  
     
   A more useful fictional report would be: “In build 12, load the attached test save outside the tower. The inventory contains the brass key. Interact with the north door. Expected: enter the tower. Actual: the locked message appears.”  
     
   Now another person knows what to reproduce and what result to compare. Add relevant platform details and check that the steps still work before sending them. Godot’s own \[issue-report guidance\]\( How to write a good issue report — Contributing to Godot \) asks contributors to verify their reproduction steps.  
     
   You do not need to include the whole development history. You do need the state that matters.  
     
   If sharing a save or project, use material you are allowed to share and check it for private information first.

2. **发言者 2**（回复第 1 条）：Exactly\! Bug description should be thorough. I get the feeling, however, this post is better suited for Resources &gt; Tips &amp; Tricks and I assume a similar disclaimer is also already given in Help.

3. **发言者 1**（回复第 1 条）：ups… still getting used to all the themes in this forum… :wink:

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：&gt; 之江实验室（浙江省实验室，智能计算方向）科学数据枢纽研究中心，杭州，20 个岗位在招。  
   &gt;  
   &gt; 团队任务：海纳数据枢纽（PB 级科学数据汇聚、多模态统一编码、语料生产）\+ 021 科学基础模型（面向科学发现的基础模型研发），以及开放科学数字基础设施。  
   &gt;  
   &gt; 技术侧想找的人：  
   &gt; - 大模型训练：分布式训练优化、强化学习训练框架（含 RLHF 方向的工程实现）  
   &gt; - 搜索：检索系统开发、召回排序算法、大规模数据处理  
   &gt; - 多模态：多模态模型、OCR 模型算法  
   &gt; - 数据：科学数据算法、语料策略、元数据治理、数据安全  
   &gt; - 平台/运维：Zero2X 平台运营、运维高级工程师  
   &gt;  
   &gt; 要求：熟悉主流深度学习框架，工程实现能力扎实；有顶会论文、竞赛奖项或大规模集群训练经验优先。校招需 2027 年 8 月前毕业的理工科硕博，社招与博后不限。  
   &gt;  
   &gt; 待遇：市场化薪酬一人一议，可叠加专项人才基金/领域薪酬包；浙江省高标准五险一金；人才公寓拎包入住；有自主职称评聘资格。海外背景可推荐申报国家级引才计划。  
   &gt;  
   &gt; 流程：投递 → 测评 → 笔试 → 技术面 → 综合能力面 → offer。  
   &gt;  
   &gt; 简历投 \[联系方式隐去\]，标题写「姓名-意向岗位」。  
   \[图片省略\]

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A \`fork\(2\)\` in the road

2. **发言者 2**（回复第 1 条）：Sadly this is just idle wishes for AI to magic up the moon on a stick, and nothing to do with the well-known paper with the same title discussed \[previously \(69 comments \(nice\)\)\]\(\[链接隐去\] \[previously \(15 comments\)\]\(\[链接隐去\] \[previously \(41 comments\)\]\(\[链接隐去\]

3. **发言者 3**（回复第 1 条）：sometimes an article is so wrong about the values of the audience that you can only shake your head as you click away.

4. **发言者 4**（回复第 1 条）：Sounds like someone didn't look into how the mongodb strategy turned out last time around.

### 讨论 18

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

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近在研究健康减脂饮食，想通过饮食让自己变得不那么胖。  
     
   目前主要在吃土豆、鸡蛋、牛奶、牛肉。  
     
   请问除此之外，还有哪些性价比比较高的健康饮食呢？  
     
   另外都有什么推荐一点的做法吗？

2. **发言者 2**：先吃菜再吃肉最后吃碳水  
     
   这样可以让血糖少增一点

3. **发言者 3**：麦片\( ﾟ∀。\)

4. **发言者 4**：细嚼慢咽\(ゝ∀･\)  
     
   进食太快，脑子可能产生未充分进食的错觉

5. **发言者 5**：我也是刚开始探索健康饮食没几天。  
     
   现在发现了，西蓝花，豆皮，虾仁。都蛮好吃

6. **发言者 6**（回复第 1 条）：\[引用第 1 条\]  
     
   试试16\+8

7. **发言者 7**：没有标配鸡胸?

8. **发言者 8**：有空气炸锅的话可以试一下无油烤鸡胸。鸡胸烤之前拿盐水泡一两个钟，烤的时候撒点胡椒和盐，烤的时候温度可以调高一点、外表烤干一点。这样子烤出来有去皮吮指原味鸡的神韵\(\`ε´ \)

9. **发言者 8**：追求饱腹感的话可以试一下燕麦片泡牛奶。阿肥早餐一般是四十克燕麦片泡两百克牛奶，可以一直饱到午餐时间

10. **发言者 9**：直接搜糖尿病菜谱，包瘦的

11. **发言者 10**：奶制品的脂肪含量并不低。如果奶制品摄入量高，可以考虑买部分脱脂的，全脱脂太难吃了

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problem finishing off a hat with magic loop  
     
   I am finishing off a ribbed beanie with magic loop. I have reached the last two rounds.  I’m having a lot of trouble working the next to last round because it is so small\! And it has 6 K2togs. Any suggestions on how to work that very small next to last row?  I was thinking of trying to use a crochet hook. The final row is drawing the yarn through with a tapestry needle to close off the top so that will be easy.

2. **发言者 2**（回复第 1 条）：If you have another circular needle even if it’s not exactly the same needle size, you could use that. It would be good if it’s close to the same size but need not be the same as the needle you’ve been using.  
     
   Dpns will work too.  
     
       
       \[图片省略\]

3. **发言者 3**（回复第 1 条）：I like to switch to double pointed needles when I get to that point. They take some getting used to, but at least you’re not fighting to keep the stitches in a circle and there’s so few of them that it’s not that hard to handle…

4. **发言者 1**（回复第 3 条）：Thanks. I will have to learn how to use double points. Right now I don’t know how and I am stuck at the next to last round. You are right about fighting to keep those last stitches in a circle. That’s what is tripping me up. I’m thinking of trying to put in a lifeline and then trying to finish off those last stitches with a crochet needle. I’ll see if that might work.

5. **发言者 4**（回复第 4 条）：You can probably hook the last row off with a crochet hook. Run the hook through the stitches as if to k2tog and grab your yarn and pull through. Do a couple and then put them on a clippy marker to hold for later.  Once you’ve decreased them all, cut the yarn and run it through the stitches in order and pull tight.

6. **发言者 1**（回复第 5 条）：Thanks. That was my plan\!

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fewer decimal digits of exposure setting?  
     
   Darktable’s exposure setting has precision 0.001 stop, which is too precise for me. I can’t see any difference in exposure within 0.01 stop, so it is useless, and it makes setting exact exposure difficult.  
     
   For example: I try to set exposure to 1 stop, but the slider \(even after right clicking unless the previous value is already close to 1\) is not precise enough, so I set the exposure to 1.002 stop, and it bothers me, so I need to set the exposure again with higher precision.  
     
   How can I have exposure setting with only 2 decimal places? AgX’s relative exposure has only 2 decimal places, and I like using that, but that applies only from AgX onward, and I don’t use AgX usually.

2. **发言者 1**（引用未收录发言）：Would it make sense to change the precision for everyone?

3. **发言者 1**（引用未收录发言）：\[图片省略\] 发言者 3:  
     
   You can type “1” after right clicking the slider to enter an exact value btw :wink:  
     
   Thanks. This is very useful.

4. **发言者 2**（回复第 3 条）：You can also use shift/ctrl modifiers to adjust the precision of every scroll. IIRC shift does coarser adjustments \(I have no darktable in front of me to verify which is which right now\)

5. **发言者 3**（回复第 4 条）：Yes, that’s correct. Base should be 0.050, Shift \+ scroll 0.500 and Ctrl \+ scroll 0.001

6. **发言者 4**（回复第 2 条）：\[图片省略\] 发言者 1:  
     
   Would it make sense to change the precision for everyone?  
     
   No, as this is IMHO a non-problem for most people. Being bothered by sliders values not being exact at the decimal-zero is somewhat understandable but not reason enough IMHO to reduce resolution of the slider.  
     
   Aside from that: Welcome to the forum :slight\_smile: \!

7. **发言者 5**（回复第 6 条）：\[图片省略\] 发言者 4:  
     
   non-problem  
     
   Yes,it’s a non-issue… But still an itch for me, too. :crazy\_face:

8. **发言者 6**（回复第 1 条）：I adjust the exposure looking at the image, not at the slider.  I tend to get it correct more often that way :smile:  
     
   Honestly I adjust exposure from the histogram and don’t even bother with the exposure module.

9. **发言者 7**（引用未收录发言）：What do you mean by “tilting the wheel”?

10. **发言者 7**（引用未收录发言）：Thanks\! I’m so way back that I didn’t know there were such kind of mouses …

11. **发言者 8**（回复第 8 条）：Wheel on histogram is my favorite.  But the backwards wheel direction on 5.7 with macOS is probably teaching me bad habits.  Hope that is fixed someday.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Record a Playwright test in a cloud browser, then watch it run

### 讨论 23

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

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[RevShare\] Looking for 3D artists/animators for a Survival RPG  
     
   Hi everyone\! We’re a team currently developing a multiplayer mobile RPG set in a world where humanity has adapted to life underground, in mines and vast cave systems.  
     
   Game setting: 19th century, steampunk, and industrial aesthetics.  
     
   At first, we plan to release a small demo version, which we will gradually expand through updates.  
     
   Our team has been working for almost six months now and we’ve made some great progress toward our goal.  
     
   We’re looking for additional 3D artists/animators who want to improve their skills by working on a real game project.  
     
   Please DM me on 某社区 if interested at SAK70Games.  
     
   Here’s a link showing a sample scene:  
     
       
     
         \[链接隐去\]  
       
     
       
           
     
   Mushroom Cave Scene.mp4  
     
   Google Drive file.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：HELP\! The Universal Robotics Challenge is coming up in 1 week and i need help with my coding  
     
   \[图片省略\]image957×751 47.4 KB  
     
   This is the map.  \[This is the rule book\] \(\[链接隐去\]  
     
   Yellow is a turn.  
     
   Blue/Purple is the line going straight  
     
   Green is the line going back  
     
   Red is where i am going to be placing my blocks  
     
   My coding only makes the robot go forward on the first line on the right. I have placed blocks in the second blue placement area. i need help with making my robot go back stop turn left and folow the arrows that i have drawn on the map  
     
   \[图片省略\]image630×697 58.4 KB  
     
   \[图片省略\]image476×871 72.3 KB  
     
   \[图片省略\]image611×877 75.7 KB  
     
   \[图片省略\]image902×852 93.9 KB  
     
   \[图片省略\]image712×647 58.6 KB  
     
   \[图片省略\]image1916×1027 291 KB  
     
   \[图片省略\]image1920×2003 740 KB

2. **发言者 2**（回复第 1 条）：Sorry I cannot follow your graphics, Good Luck\!

3. **发言者 1**（引用未收录发言）：i did

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   My coding  
     
   does not yield to the kind of attention we'd like to give it.  
     
   Can the block coding system output regular old-fashioned code that is equivalent?  
     
   Post that code if it can.  
     
   a7

5. **发言者 4**（回复第 1 条）：发言者 1 - describe \(in steps\) how this is to work, from start to stop.

6. **发言者 1**（引用未收录发言）：My ir phtoreflectors do work. My robot line tracers the line and the right \(see attached map\). I then want my robot is drive backwards from the yellow circle. go back to the 3rd black line spin and follow. \(see attached map\). then i want it to go backwards from the yellow cricle on the left. go back to the first line, spin upwards to the yellow circle at the top. you can folow the line to it.

7. **发言者 1**（引用未收录发言）：i will have to try tomorrow. Is this the full code or is it just one part?

8. **发言者 1**（回复第 4 条）：I don't get what you mean

9. **发言者 4**（回复第 6 条）：Show where you start and number the stages of movement.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you keep a kayak setup simple and still enjoy the water?  
     
   I’ve been thinking about picking up a basic kayak for flat water and slow rivers, mostly for quiet mornings and short paddles on my own. I already own a Tundra and would just strap it on the roof, so the boat itself matters more than any trailer. What I’m unsure about is how much of the extra gear is actually needed versus how much is just nice to have. The paddles seem to vary so much in weight and length, and I don’t want to buy twice. I’m also wondering whether a sit-on-top or sit-in makes more sense for calm water and occasional wet exits, since I’m a beginner. I’m not looking for anything fancy, just something that works without turning into a project. For those paddling the same kind of sheltered water, what setup has stayed practical for you?

2. **发言者 2**（回复第 1 条）：\[某参与者\] ?

3. **发言者 2**（回复第 1 条）：By the way I love cayaking. Guess who is the chicken on the pic  
     
   \[图片省略\]IMG\_11091920×1283 871 KB

4. **发言者 3**（回复第 1 条）：If you intend taking it out in the cold weather, can I suggest not having a small fire to keep warm. It sank. I’ve now found to my cost that…  
     
   “You can not have your kayak and heat it”

### 讨论 27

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

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz Staffel 14  
     
   Moin,  
     
   der Dezember steht ganz in Sachen vom Nerd Quiz.  
     
   Am Mittwoch, den 02.12.26, kommt die erste Folge der neuen Staffel. Zugleich erscheint im Dezember außerdem die Nerd Quiz App, worüber im kommenden Almost Daily geredet wird.  
     
   \[图片省略\]Screenshot 2026-11-29 212136786×658 206 KB

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Devlog \#1: What Do I Do While the Heroes Fight?  
     
   Hi\! I’m emberox, and I’m new to game development. My first game didn’t work out, so I’ve kept it to myself. Now I’m making a new game in Godot. It doesn’t have a name yet, but I’m experimenting with a mix of roguelike and defense mechanics.  
     
   In this game, you play as a support character rather than a hero. While the heroes fight, you gather materials and craft gear to help them. The battle keeps going even while you’re out gathering, so the main decision is what you can do right now to help them most.  
     
   Here’s a screenshot of the prototype I’m working on. I’ll use this devlog to share where I get stuck and what I change along the way. I’m still learning, so I’d really appreciate any advice on game development. Have a great day\!  
     
   \[图片省略\]스크린샷 2026-11-18 오전 12.17.161270×756 49.5 KB

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：小朋友近视了，周末配了星趣控 1.0，从某社区看到有的家长，通过拉远景和反转拍把度数清零了，并且又重新拉回远视储备 125 度，这个可信吗？还有阿托品这玩意儿，一点就是几年，还不能停，到底靠谱吗？

2. **发言者 2**：找个循证的医生看一下

3. **发言者 3**：先想办法教育好，不要再增加度数才是重点吧？

### 讨论 31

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

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Reimplementing game servers for fun and giggles \(2023\)

2. **发言者 2**（回复第 1 条）：I am guessing the link inadvertently starts 711 seconds into the talk?

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 entrainer son fil de sugestion  
     
   Depuis quelque temps je trouvait mes suggestion plutôt déprimante voir carrément orientée alarmiste /pessimiste.  
     
   et la depuis la sortied de GTA VI je suis inondé de video 发言者 1 disant comme ce jeux est un échec et une honte. Donc je suppose que 某社区 发言者 1 considère comme un gros beau masculiniste \( pour le bauf, il à peut être raison\).  
     
   Une solution pourrait être de surfer en mode anonyme ou de créer un nouveau compte., mais j'ai tout mes sujet favoris, mes souscriptions \( oui je suis abonné au chanel 某社区 canard PC, non je ne le regarde presque plus, le format de l'emission est trop long pour moi\)  
     
   Et je suis abonner premium, donc outre qu'il 发言者 1 faudrait une nouvelle adresse mail, il pourrait 发言者 1 reconnaître facilement sur mes données privée.  
     
   Donc je 发言者 1 demandait si vous connaîtriez un truc pour rendre le flux plus généraliste, qu'il 发言者 1 propose des truc nouveaux \(nouveau sujets, nouveau 某社区ur sur les sujet que j'aime, et moins de slop\)?  
     
   Merci pour vos suggestions.

2. **发言者 2**（回复第 1 条）：J’ai ça aussi, régulièrement je redresse idéologiquement l’algo en mass cliquant sur « pas intéressé » et ça fonctionne… un temps  
     
   Je pense que ces contenus sont poussés sur d’autres critères, en particulier parce qu’ils génèrent beaucoup d’engagement

3. **发言者 3**（回复第 1 条）：Sur ordi: après avoir cliqué sur ton profil, Vos données dans 某社区 &gt; Gérer votre historique 某社区 &gt; Supprimer  
     
   Sur appli et mobile, après avoir cliqué sur ton profil: Paramètres &gt; Historique et confidentialité et la tu peux effacer ton ancienne activité  
     
   Et hop, une création de compte évitée.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：腰突，医生建议睡硬床板。家里那个床垫太大了不好换，干脆铺个床垫在地上  
     
   让小肥睡一晚感受一下\( ﾟ∀。\)

2. **发言者 2**：\( ﾟ∀。\)不要着凉

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   没事我开空调了

4. **发言者 3**：不建议打地铺

5. **发言者 4**：\\ ︵  
     
   \`\_っ´\)⁾⁾

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   为啥\(´ﾟДﾟ\`\)

7. **发言者 1**：升级了一下

8. **发言者 1**：外边看是这样

9. **发言者 5**（回复第 7 条）：\[引用第 7 条\]  
     
   好友安全感的堡垒  
     
   \( \`\_っ´\)我是枕头将军，被子军团听我号令，向地铺堡垒冲锋

10. **发言者 1**（回复第 9 条）：\[引用第 9 条\]  
     
   太窄了 我感觉快要被夹死了

11. **发言者 1**（引用未收录发言）：\[引用未收录发言\]  
     
   上床了 好舒服

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mens Mittens  
     
   Hi, I am trying to find a simple pattern for Mens Mittens in double wool on 2 straight needles and after searching I can only find patterns for 4 needles, DPN’s or the dreaded circulars. There are plenty for children  or ladies but I cannot find any for men - any suggestions please? 发言者 1

2. **发言者 2**（回复第 1 条）：So many of these patterns are seamless, knit in the round. There is this one:  
     
       
         \[图片省略\]  
     
         \[链接隐去\] – 19 Jan 22  
       
     
       
       \[图片省略\]  
     
   Easy Flat Knit Mittens for Men -  
     
     Easy Flat Knit Mittens for Men – a beginner-friendly mitten knitting pattern worked on straight needles. Perfect quick project.  
     
       
       Est. reading time: 9 minutes

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Something to note if you sell photos  
     
   The New York Times is telling freelance photographers not to use the latest version of Photoshop, since it can lead to the metadata indicating that it has been produced by AI.  
     
   Not too much problem for us, but it may be a problem for others who sell images commercially.

2. **发言者 2**（回复第 1 条）：I got a good giggle from this announcement. The guidance was merely to not use software that documents generative AI use…not forgo generative AI use.  
     
   Its like a politician telling people not to send potentially damaging correspondence to their official email because they do not want there to be a record of any conversation.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区  
     
   What is actually the best Notion alternative right now?

2. **发言者 2**（回复第 1 条）：I would love to say Confluence because I am a long-time user, but "the best" might not be the case :/   
   However, with the free tier for up to 10 users, it has served me well for years.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Techno structures  
     
   \(topic deleted by author\)

### 讨论 39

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

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：HumminGuru Orbit Vinyl Record Static Remover  
     
   I’m vaguely wondering about asking Santa for one of these. I don’t think I have a particular problem with static on my records, but you never know what is responsible for the various crackles, pops and hissing that vinyl can present on playback.  
     
   I’d be very keen to hear impressions from folk who’ve bought a HumminGuru Orbit and whether you’d say it’s been effective, worth getting, vfm etc..

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本暢銷作家豪宅  
     
   \[链接隐去\]  
     
      真的是小叮噹  
      大雄強迫讀書道具耶  
     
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

2. **发言者 2**（回复第 1 条）：好..華麗

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crustless Pumpkin Pie  
     
   \[图片省略\]20261125\_2045421920×1391 335 KB  
     
   This was one of the hardest pies I have ever made. I used the wooden teaspoons I had made for my niece, as I have had them sitting on a shelf since…since I picked them up.  
     
   Anyway, I had only thawed two cups of pumpkin puree so I had to change my recipe drastically.  
     
   1: 12 oz can of evaporated milk  
     
   4 eggs  
     
   2 c. Pureed pumpkin  
     
   3/4 c. sugar  
     
   1/8 tsp. each of ground nutmeg, clove, and ginger  
     
   1 or 2 tsp. cinnamon \(I didn’t measure, heh\).  
     
   1 tsp vanilla.  
     
   Place a 9 inch pan on the stove and caramelize the sugar. Carefully remove from the stove, and let cool. Mix all ingredients together, then pour into the pan. Place the pan in a water bath, and bake at 350 for 45-55 minutes. \(Again, awful stove so it took about 65 minutes for this one to finish, plus I poured everything into the heated caramelized sugar to get it to start, which it looks like it worked quite well, heh\).  
     
   And below, my first real Thanksgiving meal in two years. It’s not as much as I wanted to make, but since it’s just me, I figure it’d be best not to make too much, heh.  
     
   \[图片省略\]20261126\_1400311920×2560 625 KB

2. **发言者 2**（回复第 1 条）：Congratulations on conquering this pie\! Looks full of autumnal goodness.

3. **发言者 3**（回复第 1 条）：Looks yummy\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NL:Kaartelementen: te veel data items  
     
   Na NL-bordenoverzicht op wiki : nieuwe indeling na foutmelding zag ik net:  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Category:Pages with too many Data Items entities accessed - OpenStreetMap Wiki  
     
       
     
       
         
         
       
     
       
     
   En daar is NL:Kaartelementen te vinden en dat is niet echt een verrassing.  
     
   Het zou denk ik goed zijn om net als voor het bordenoverzicht deze pagina om te zetten in een pagina met meerdere tabs, als je de source van de pagina bekijkt dan zie je dat het “data deel” van de pagina is opgebouwd met allemaal Templates  
     
   \[图片省略\]Screenshot\_20261128\_180651311×234 20.2 KB  
     
   Die kunnen dus makkelijk naar een tab pagina verplaatst worden, voor mogelijke layouts zie de Tab experimenten wiki pagina.  
     
   Blijft de vraag, mee eens dat deze pagina ook bijgewerkt kan worden en wat voor layout/categorieën?

2. **发言者 2**（回复第 1 条）：Hier de link  naar de bordenpagina met tabjes die goed gevuld zijn als voorbeeld.  
     
   Wat mij betreft is dat een prima oplossing gebleken.  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   NL:Overzicht Nederlandse Verkeersborden - OpenStreetMap Wiki

### 讨论 44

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

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\# 老树柿饼｜纯手工 · 自然上霜  
     
   家里自己摘的柿子，上周陕西刮西风，都是这两天上霜的，不加糖，表面那层白霜是柿子自己的糖分。  
   晒了一院子，大概七八十斤吧。  
   自己吃不了这么多。  
   做了个下单页面，网友有想给家人朋友买的，可以下单。谢谢大家啦。  
     
   \#\# 怎么做出来的  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   1. 霜降后采摘  
   2. 拉回家  
   3. 洗干净  
   4. 手工削皮  
   5. 上架晾晒  
   6. 自然上霜  
     
   \#\# 价格  
     
   2 斤  27 元\(已包含运费\)  
   3 斤  35 元\(已包含包邮\)  
     
   \#\# 怎么买  
     
   \*\*某社区扫下面的二维码进店：\*\*  
     
   \[图片省略\]  
     
   &gt; 请用某社区「扫一扫」，用其他 App 扫可能打不开。  
     
   1. 扫码进店，粘贴收货信息，选斤数，提交订单  
   2. 订单信息会自动复制，加张女士某社区发给她，某社区付款  
   3. 48 小时内发货，统一发 EMS

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Systemd - Service Hardening vs Containers  
     
   Discuss  
   With all the AI-based hacking that is occurring recently, I started to spend time improving the security posture of my Yunohost instance at home. The first thing I did was remove access to all apps on my instance from the public internet, and replace it with a Tailscale network, by removing port-forwards from my firewall into my Yunohost.  
     
   The second thing I did was have my LLM run a security audit of the Yunohost apps I have installed. It gave me a list of a few more security-related flags I could add my Systemd services definitions to reduce permissions. Rather that restricting permissions, I cold remove all permissions and grant only what is necessary – that is what a container’s perspective. I believe Systemd has some container-management now.  
     
   Is anyone else here interested in having their Yunohost apps installed into a Systemd-managed container, rather than a hardened Systemd service? I’m not a security expert, so I don’t know all attack vectors, but it seems like a better security choice to me.

2. **发言者 1**（回复第 1 条）：Actually, I think there’s a lot more to the security story than just service hardening. I’ll work on an essay that considers the whole picture and share it here.

3. **发言者 2**（回复第 1 条）：Please, if you find an important security issue: send a mail to the Security team \| Yunohost instead of publish here

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What pages would you like to see improved on the wiki?  
     
   I’m working on overhauling wiki pages. So far I’ve only redone or improved pages that stood out to me. Do you know of a wiki page in need of love? One that suffers from awful ambiguities? Anachronisms of the GPS-era? Let me know and I’ll get on it :\)

2. **发言者 2**（回复第 1 条）：A fix for this problem would be nice: Category:Pages with too many Data Items entities accessed - OpenStreetMap Wiki

3. **发言者 3**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   it’s much easier to get responses if you post about it in the community forum instead of the Wiki talk page.  
     
   I know - and I opened bajillions of such threads. In this cases I have opened it only on wiki as I run out of quota for making forum threads \(I am trying to not make too many of them\) and/or I have not yet properly researched situation.

4. **发言者 4**（引用未收录发言）：Show a notice explaing the situation when you create a post on a discussion page?

5. **发言者 5**（回复第 1 条）：I’d be interested to see what you might suggest for a page like this one: France.  
     
   Please don’t do direct edit on this page \(please do a sub-page\) ; I’d need to discuss it before the change on the French community forum.

6. **发言者 6**（引用未收录发言）：The first sentence is added by the Place template \(except for a few pages that use forked templates\).

7. **发言者 3**（回复第 6 条）：Sounds like a good reason to fix this template

### 讨论 48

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

<!-- samples:end -->

