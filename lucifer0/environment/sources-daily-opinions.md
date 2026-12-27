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

<!-- intake-request:intake-ae2a5df30f58428fbfbb1890b2db54e6 -->
<!-- samples:start -->

采集时间：2026-12-28 01:04:34（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is there a JOSM plugin for adding prefixes?  
     
   When objects are demolished or destroyed but \(some\) imagery still shows them I often want to add a lifecycle prefix. My spelling is also terrible so these sometimes need to be fixed later.  
     
   Is there a plugin that lets you add key fragments to existing tagging without having to manually type or copy paste them?  
     
   Note: post voting is on.

2. **发言者 2**（回复第 1 条）：I don’t know a solution but I have the same problem. My work around is to check taginfo after adding the tag. If I get a small usage count I can be sure that there is a typo.  
     
   I think there is already a JOSM ticket that asks for better support, but right now the JOSM homepage is not usable.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How do you use AI?  
     
   I was catching up with a friend of mine and we both remarked how we use AI quite differently. He almost never uses voice while I use voice the majority of time, typically when I'm at home. At work \(I go into the office everyday\) I almost exclusively type lest we turn our office into a call center atmosphere. At home, I have all "luxuries" setup including remote access, tunneling, heavily customized OS, and recently features like skydive \(incredible tech despite asking for too much\). At work, we're locked down for obvious reasons so how I AI there is quite different which means I have to keep two mental models. Lastly, at home I almost exclusively use the bigger models, via subscriptions, while at work I have to strike a balance between planning and implementing since we're paying API pricing.If you're in a large company that is not one of the magnificent 7, you likely understand this duality \(almost reminds me of the Apple series, Severance\). So how are you realistically using AI and does it differ greatly between home and work? And if so, how are you reconciling those differences as the frontier continues to move at a fast pace?

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Publishing Git repos with a static site generator

2. **发言者 2**（回复第 1 条）：This is so cool. I really love how the project pages just look and read like a normal page on the website. And on top of that, it’s all a static site\! Wow.

3. **发言者 3**（回复第 1 条）：\[yumak\]\(\[链接隐去\] is a similar tool. It is an entirely static forge, but it implements the \[Tangled knot\]\(\[链接隐去\] interface, so it federates fully with the Tangled network. It is selfhosting already, so \[链接隐去\] is a yumak instance in itself.

4. **发言者 1**（回复第 1 条）：Related: \[链接隐去\]

5. **发言者 4**（引用未收录发言）：I do like the older fashioned very literal pull request workflow.

6. **发言者 5**（回复第 1 条）：I made something similar not too long ago, although not as clean \+ polished: \[链接隐去\] \(某社区 ref: \[链接隐去\]

7. **发言者 6**（回复第 1 条）：I think this is a great idea. It really reduces the attack surface when compared to other solutions, because there's no application to hack.  
     
   Of course there's still the network stack and also the HTTP server, but you can "externalise" this risk by using some sort of bucket solution like S3.

8. **发言者 7**（引用未收录发言）：Also checkout \[链接隐去\] to send and receive patches over ssh and with a web ui

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fireworks surprize / demosaic module settings do matter sometimes  
     
   I was reprocessing a picture from years back and encountered this:  
     
   \[图片省略\]image688×280 121 KB  
     
   First I considered a strange spray of dirt on my sensor. But other pictures taken withing seconds displayed quite a different pattern making this assumption irrelevant.  
     
   Then I started switching of modules but nothing worked\! All modules off I started changing settings in the ‘demosaic’ module. And there things started to change…  
     
   So I had to \(re?\)read the manual and I learned a couple of things…  
     
   Just changing the demosaic ‘method’ from 'RCD" to ‘RCD \(dual\)’ and leaving ‘dual threshold’ to .2 gives me this image detail… ‘AMaZE \(dual\)’ works just as good.  
     
   \[图片省略\]image688×280 65.7 KB  
     
   Problem solved, lesson learned. Specifically about low contrast area’s.  
     
   This post is a another way to say thank you for all those contributing to the richness of this project: developers, supporters, community members\!  
     
   Happy Christmas\!

2. **发言者 2**（回复第 1 条）：I think 发言者 3 would be interested in that file.

3. **发言者 1**（回复第 2 条）：If so, glad to deliver…

4. **发言者 3**（回复第 3 条）：Absolutely \! please mail directly to \[联系方式隐去\] or a link for a file-sharing service. If you have a setting producing that “strange pattern” also share the xmp :slight\_smile:

### 讨论 5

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

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Aborting the upgrade, because a safety backup could not be created"  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.46 \(stable\)  
     
   How are you able to access your server: The webadmin  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: While updating packages which need to be upgraded, the SearXNG upgrade failed and produced a 500 error.  
     
   Describe your issue  
   While upgrading package apps \(YunoHost admin dashboard\), the SearXNG upgrade failed and produced a 500 error.  
     
   The following message was given :  
     
   “Erreur: “500”  
     
   Action: “PUT” /yunohost/api/apps/searxng/upgrade”  
     
   And then  
     
   “Aborting the upgrade, because a safety backup could not be created \(Une archive de sauvegarde avec le nom ‘searxng-pre-upgrade2’ existe déjà.\)”  
     
   All other packages, including last PHP packages, upgraded correctly.  
     
   On the forum, another topic is about a 500 / PUT error \(\[Errno 2\] No such file or directory\) but for a “no such file or directory” error. The error corrected itself after a while in this case.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Une archive de sauvegarde avec le nom ‘searxng-pre-upgrade2’ existe déjà.  
     
   This is relevant, you can remove the existing pre-upgrade2 in your backups and try again

3. **发言者 3**（引用未收录发言）：It would be nice to see a log attached to the complaint if you need help.

4. **发言者 4**（回复第 3 条）：Hello, I see our friend included one. I will add the log from my next attempted upgrade. Cheers.

5. **发言者 5**（回复第 1 条）：Hi,  
     
   Same thing with Lufi.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nine is out now\! A free Godot puzzle-platformer\!  
     
   Hey all\!  
     
   I just released Nine, a wordless pixel-art puzzle-platformer I made in Godot.  
     
   You can play it free in your browser on \[链接隐去\]  
     
   \[图片省略\]  
     
   Its simple, but hopefully fun :\), you play as a cat who falls through an open grave. You use the cats lives to navigate the different puzzles in the platformer…  
     
   \[图片省略\]  
     
       
       \[图片省略\]  
       
     
   I had a blast making Nine. Thank you to everyone who builds Godot, writes the docs, answers questions, and shares what they’ve figured out.  
     
   You’ve made an engine that’s genuinely fun to build with and a community I’m happy to share this little game with.  
     
   Thank you all, Happy Holidays\!\!\!  
     
   Andrew,  
     
   Bad Dot Games

2. **发言者 2**（回复第 1 条）：Your pixel-art looks great, I will try out your game later. It looks really interesting to me\!  
     
   Keep up your work.

3. **发言者 1**（引用未收录发言）：Thanks for the feedback, super helpful advice\!\!\! Will keep pushing updates and improving :heart:

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which is the best libraries for motor control while also using an IMU \(MPU6500\)?  
     
   I was trying to build a SLAM robot using a webcam and Arduino UNO Q. I need to figure out which library natively supports MPU6500 and MX1508 motordrive to control my TT motors. Does anyone have any suggestions?

2. **发言者 2**（回复第 1 条）：A search of the Library turned up this.  
     
   \[图片省略\]Screenshot 2026-12-26 at 09.00.34588×288 9.01 KB  
     
   \[图片省略\]Screenshot 2026-12-26 at 09.01.02954×282 33.8 KB

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们各个平台的年度总结都差不多出了，有什么个人的年度总结吗  
     
   小肥的年度总结可能是贫穷焦虑但交到朋友的一年吧，失业也太痛苦了\( ´д\`\)

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[難過\] 聖誕節交換禮物收到了無語的東西  
     
   \[引用未收录发言\]  
   : 標題: \[難過\] 聖誕節交換禮物收到了無語的東西  
   : 時間: Sun Dec 27 21:04:10 2026  
   :  
   : 我們當初金額定1000  
   : 大家都是認識很久的朋友  
   : 原本以為應該都會蠻有誠意的  
   : 結果我直接拆到地雷馬克杯  
   : 這根本是公認最爛禮物前三名的吧  
   : 好看的就算了 還送這種  
   :  
   : \[链接隐去\]  
   \[图片省略\]  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   盜圖?\!?\!?\!?\!  
     
   :  
   : 這真的有人收到會開心嗎  
   : 需要取暖平復一下我受傷的心靈  
   :  
   : --  
   :

2. **发言者 2**（回复第 1 条）：你怎知道是別人不是我？

3. **发言者 2**（回复第 1 条）：你會不會管太多？太閑嗎

4. **发言者 2**（回复第 1 条）：我要發幾篇是我的事

5. **发言者 2**（回复第 1 条）：你的情緒控管很有問題

### 讨论 11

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

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：找到了一份香港的工作，已经 Accepted Offer，然后现在在申请专才中，跟 Team Lead 谈的是允许 Full Remote（HR 不知道），然后现在开始有点焦虑，问题如下  
     
   - 续签这个，看到长期不在港，会被入境处 Challenge，要求出具长期不在港解释说明，看了老半天某社区也没看明白，只看到有一两个评论说每个月过去香港留个两三天就可以不会影响续签，问 AI，Gemini 说这样可行，问 Kimi，kimi 说不行，还是会被入境处 Challenge  
   - 租房这个，据说公司会搬过去数码港，不知道到时候租房怎么搞（如果到时候搬过去数码港要强行打卡）  
   - 对存钱开始有点小焦虑，害怕存不到钱，想听听有真实经历的兄弟聊一下开销这个

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How does Master\+ work?  
     
   Hey  
     
   This might be a dumb question, cuz 某社区 already provides a somewhat correct explanation in the settings, but it left me wondering  :  
     
   After 6 months, when i go from Master to Master\+:  
     
   Will the review come back every 6 months?  
     
   Or will it be officially over \(I won’t see it ever again\)?  
     
   Ty for your answer  
     
   grammarmaster

2. **发言者 1**（引用未收录发言）：got it:ok\_hand: and ty

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Spider-Man Fanart, based on concept art from the first Sam Raimi film  
     
   Used a metahuman basemesh to start, sculpted more prominent muscles onto it and modelled the mask, the rest of the work was entirely in the shaders \(including the webs\).  
     
   Since the webs were indented, i used curves in substance painter to make a mask, had to do a few edits on it to iron out some issues but at the end i had a working mask i could use in blender to make indented webbing without having to model anything  
     
   \[图片省略\]2648×864 103 KB  
     
   \[图片省略\]51920×1080 2.88 MB  
     
   \[图片省略\]31296×1728 3.92 MB  
     
   \[图片省略\]41296×1728 4.26 MB

2. **发言者 1**（回复第 1 条）：Adjusted the rig a bit, refined the hanging pose and used a somewhat hacky way to eliminate the thigh/shin clipping  
     
   \[图片省略\]71920×1080 4.05 MB  
     
   \[图片省略\]8648×864 114 KB

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Enlarging sweater  
     
   I made a Norwegian sweater in the round for my son. Unfortunately, he has been lifting weights since I made it, so the chest is a bit tight. I want to add a few stitches to each underarm, but I’m not sure how to do that with it in the round. It would be easy if it were seamed, but I’m afraid to cut anything in case it may unravel it.  
     
   Any suggestions or know how to do this, I would be so appreciative\!  
     
   Thanks\!  
     
   Val

2. **发言者 2**（回复第 1 条）：That’s an unexpected side-effect of lifting. How is the sweater knit? Top-down or bottom up? Is there a yoke in the round or raglan shaping? What about the upper arms, do they fit as you would like?  
     
   Can you give us the name of the pattern and designer? If we know more about the contstruction we may be able to suggest a way to widen the chest.

3. **发言者 1**（回复第 2 条）：It’s a bottom up knit. Handknits from Norway by Karen Marie Vinje. It’s the 2011 World Championship Sweater.  
     
   Thanks for the help\!  
     
   Yahoo Mail: Search, Organize, Conquer

4. **发言者 1**（引用未收录发言）：Thank you\! This is extremely helpful\! I had to steek the front of the sweaters for the zipper, so at least I have an idea of how to do that \(but I will definitely do a practice first, as i have lots of extra yarn. Thank you again\!  
     
   Yahoo Mail: Search, Organize, Conquer

5. **发言者 3**（回复第 1 条）：You will also need to add a gusset to the sleeve underarm, so that it matches what you’re adding to the body. Otherwise, the tighter sleeve will counteract what you’re adding, and you won’t gain as much extra as you need.

6. **发言者 4**（回复第 4 条）：I think the tutorial on the gusset covers body and sleeve diamond in one and how to measure.  
     
   The stitches you cut out will be like the additional stitches knitted in for a steek although extra care will be needed at the diamond top and bottom so don’t cut too much out there, better to have an extra bit of seam edge rather than a cut too far.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No more sound on my New Classic 200 series and Focal Kanta 2,  
     
   Hi.  
     
   When I came back home i played a track on Qobuz but there was no sound from my speakers.      My system is always powered.I checked the volume but it was on.The volume goes up and down if I move the volume control.I tried to play radio on the Focal App.I checked if there was a firmware update but there was not.I verified that the output was on XLR.I turn off my system.I unplugged and plug again my XLR and speakers cables.I turn on again but no sound again. I am really concerned about that isssue.Would you give me some  please?

2. **发言者 2**（回复第 1 条）：Possibly a silly question, but have you pressed the mute button?

3. **发言者 1**（回复第 2 条）：发言者 2 There is not silly question.And yes mute is off.

4. **发言者 2**（回复第 1 条）：Is the 222 connected to the network? Do the tracks appear in the display? Do all the units light up?

5. **发言者 1**（回复第 4 条）：发言者 2 Yes.I can play a track on Qobuz.My Nsc222 is wired and connected.

6. **发言者 3**（回复第 1 条）：At the risk of staring the obvious give it a full shut down , turn off , unplug and switch back on again.  
     
   Can you play anything eg.  internet radio?

7. **发言者 1**（回复第 6 条）：发言者 3 I did it again but nothing change.I already tried to play ethernet radio.Hopefully i did a factory reset and the sound came back:sweat\_smile:

8. **发言者 1**（回复第 7 条）：Thanks 发言者 2 and 发言者 3 for your support.

9. **发言者 2**（回复第 1 条）：So is it working ok now?

10. **发言者 1**（回复第 9 条）：发言者 2 After a factory reset,all works perfect.:sweat\_smile:

11. **发言者 2**（回复第 10 条）：That’s wonderful. How strange that it stopped working and hopefully you will not have to do this again. Enjoy the music\!

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Overlays to show electoral boundaries in London and UK  
     
   \(post deleted by mod\)

2. **发言者 1**（回复第 1 条）：Hello OSMCF\! New to this, and wanting maps showing electoral boundaries within London \(borough councils and wards, to begin with\). Am I missing something obvious, and/or are there search terms I’m not thinking of?  
     
   Happy to do some learning and do some hard work if necessary, but maybe someone’s already put in some skilled time\!

3. **发言者 2**（回复第 1 条）：You can download them from the ONS geography portal : Open Geography Portal  
     
   Then you probably want to create yourself a simple webmap using “leaflet” and add this data as an overlay. You should find lots on how to do this from an online search or just get an AI to build it for you

4. **发言者 1**（引用未收录发言）：Thanks, had no idea umap existed - could be just the ticket\!  
     
   So helpful of you, will give it a go this afternoon:\)

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Writing a Book  
     
   I'm writing a sci-fi/fantasy book series, I'm 117 pages in. Where would one post it to get feedback?

2. **发言者 2**（回复第 1 条）：I'm not sure HN is the place to ask this. Try a writing sub某社区 or Threads/X?

3. **发言者 3**（回复第 1 条）：You don’t want anonymous feedback. Give your draft to trusted friends who are willing to give you candid critique.Ultimately, you want to get an editor to give you notes, because they’re a pro.

4. **发言者 4**（回复第 1 条）：Find a local writers meetup, get feedback from fellow writers. The feedback I’ve gotten from my local group for my writing has been invaluable. It’s a solid way to learn, push yourself, and make friends along the way. We’re no Inklings, sure, but we’re having a good time.

5. **发言者 5**（回复第 1 条）：Claude

6. **发言者 6**（回复第 1 条）：Royalroad ? More litrpg, but honestly at this point anything goes.Wattapad/ao3?

7. **发言者 7**（回复第 1 条）：Just like in UI, you don't need feedback from tens or hundreds of people. One or two will be enough to spot problems if there are any \(such as plot holes or unbelievable or uninteresting characters\). For language, one of your English teachers can help \(or an LLM -- just ask it to only spot what it sees, never to rewrite\). And for the rest, it's on you... ;-\) Do you like what you did?

8. **发言者 8**（回复第 1 条）：\[链接隐去\]

9. **发言者 9**（回复第 1 条）：Take a course on writing, this will get you some connections to people who can critique your ideas and attempts, plus you'll learn the basics of the craft.

10. **发言者 10**（回复第 1 条）：There might be sub某社区s for this kind of thing.Also, don't you have friends you can share the work with?

11. **发言者 11**（回复第 2 条）：I disagree. Yes, HN is mostly about "hacker" stuff, but I think that a significant number of people here enjoy Sci-Fi, and providing some feedback would be nice.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 沉迷AI短劇的老婆已知用火？  
     
   是否同意記者抄文：/NO  
     
   大半年來，老婆沉迷AI短劇，  
     
   在家做任何事，都要配著AI短劇在看：  
     
   洗澡、如廁、刷牙、收衣服、擦桌子、…  
     
   然後看到半夜\(真的半夜！每天\)才要睡。  
     
   我常常唸她：這些AI短劇沒什麼營養，有必要一直看著嗎？  
     
   結果，  
     
   她今天說AI短劇傳達給她很多知識點，  
     
   比如這兩天追的劇，  
     
   她看了才知道在古代，女生地位低落女權不彰，  
     
   然後貧下階級的生活很苦，有冤屈也無處伸冤，  
     
   真的很可憐 &gt;&lt;  
     
   我說，  
     
   這歷史課本就有寫吧？\(os：常識！\)  
     
   妳沒唸過嗎？  
     
   她回我說：有唸過就一定要記得嗎？  
     
   \*\*\*\*\*\*  
     
   夫妻又口角一大回合，  
     
   \*\*\*\*\*\*  
     
   我的疑惑：  
     
   古代階級落差、女權不彰真的不是常識嗎？

2. **发言者 2**（回复第 1 条）：\[链接隐去\]

3. **发言者 3**（回复第 1 条）：你可以選擇離婚,這也是常識啊~~~

4. **发言者 4**（回复第 1 条）：             又來了???

5. **发言者 5**（回复第 1 条）：又來秀恩愛

6. **发言者 6**（回复第 1 条）：沈迷嘴老婆的老公又來曬恩愛

7. **发言者 7**（回复第 1 条）：感情真好

8. **发言者 8**（回复第 1 条）：老婆到底教哪個學校?你老婆知道你把她形容成智障嗎?

9. **发言者 9**（回复第 1 条）：真不錯，跟老婆有這麼多話可以聊

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Asahi Linux Progress Report: Linux 7.4

2. **发言者 2**（回复第 1 条）：Cool\! mm I wonder if the haptics reconfiguration could also work on the Magic Trackpad 2…?

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Darktable DNG 1.7.1 import/export without Adobe SDK  
     
   Thanks for the feedback on the previous darktable-dngio releases. I’ve released darktable-dngio 5.8.0-dngio.6, which builds without the Adobe DNG SDK:  
     
   \[链接隐去\]  
     
   The build uses libdngio 1.0.0, an independent library for DNG import and export that integrates with LibRaw.  
     
   \[链接隐去\]  
     
   The release includes a Linux x86\_64 AppImage tested on Ubuntu and a Windows x64 installer. macOS support is still pending.  
     
   \[链接隐去\]  
     
   I hope this work can eventually become part of an official darktable release.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verbicrucisme amateur  
     
   Salut la zone,  
     
   Ma copine étant grande consommatrice de mots fléchés, et étant souvent frustré des définitions proposées, je me suis lancé dans le verbicrucisme.  
     
   Pour ceux que ça intéresse :  
     
   Claude a été mon ami pour me monter un outil "technique" pour la création des grilles,  
     
   Les mots et définitions sortent uniquement de mon esprit troublé par les fêtes  
     
   Bref, voici ma première grille, sur un thème qui devrait plaire ici, j'attends avec impatience vos avis / commentaires \!  
     
   \[图片省略\]image1160×1360 114 KB

2. **发言者 2**（回复第 1 条）：bonne idée\! J'ai une préférence pour les mots croisés mais c'est quand même chouette. Les définitions sont parfois trop geek pour moi, c'est chaud.  
     
   Sinon, c'est autorisé 2 cases "définition" à touche-touche?  
     
   \[图片省略\]image254×138 11.5 KB

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ojk的串请求

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[難過\] 聖誕節交換禮物收到了無語的東西  
     
   我們當初金額定1000  
   大家都是認識很久的朋友  
   原本以為應該都會蠻有誠意的  
   結果我直接拆到地雷馬克杯  
   這根本是公認最爛禮物前三名的吧  
   好看的就算了 還送這種  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   這真的有人收到會開心嗎  
   需要取暖平復一下我受傷的心靈

2. **发言者 2**（回复第 1 条）：          廢文\!\! 還盜別人圖?\!?\!?\!

3. **发言者 2**（回复第 1 条）：    \[链接隐去\]

4. **发言者 1**（回复第 1 条）：那就是我發的

5. **发言者 1**（回复第 1 条）：我有在用低卡還要跟你報備嗎？

6. **发言者 2**（回复第 1 条）： 反串夾起來小妹 反串到成癮了是吧?

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：今年，我做了一个对我自己来说很特别的网站。  
     
   起因是我很想念一位已经离世的亲人。  
     
   人离开了，可我们对他的感情并不会随着他的离开而消失。生活中还是会有新的事情发生，还是会有开心、委屈、想要诉说的时候。只是那个曾经愿意听你说话的人，再也不在了。  
     
   我想，思念里最让人难过的，或许不是想起过去，而是往后的每一天，还有那么多新的事情，再也不能和他分享。  
     
   我不知道该把这些无处安放的话说给谁听。后来想，既然不能真的寄出一封信，能不能至少有一个地方，让我们把想说的话好好写下来？  
     
   这就是 To You, From Here 的由来。  
     
   我把这里做成了一片夜晚的海。你可以写一封信，让小船载着它驶向星空深处。你也可以什么都不写，只是听听海浪，看看星星。  
     
   我知道，离开的人不会真的回来。但我依然希望，在某个很想念他的夜晚，我们可以有一个属于自己和他的地方。想念不需要被解释，也不需要急着走出来。  
     
   \[图片省略\]  
     
   为了这个网站，我还做了一部短片《七封信》。关于那些没能分享的好消息、来不及说的爱，以及我们多想让他们亲眼看到的后来的人生。  
     
   \[链接隐去\]  
     
   网站：\[链接隐去\]  
     
   最初想做给自己，后来也想把这片海分享给有同样感受的人。  
     
   2026 年就快结束了。如果你也有一个很想念、很想再见一面的人，欢迎来海边坐一坐，慢慢给他写封信。  
     
   愿那些我们没能说出口的爱，都能有一个温柔的去处。

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Just laying  
     
   \[图片省略\]just laying2048×2048 4.37 MB

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dress pattern  
     
   Could someone help me find a pattern for a dress that would be narrow at the knees and wide on the top.like this  
     
   \[图片省略\]image310×463 35.2 KB

2. **发言者 2**（回复第 1 条）：It’s an interesting design and shape.  
     
   Maybe a pattern like this one could be tapered and narrowed toward the knees.  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Thank you

4. **发言者 3**（回复第 1 条）：Most everything I saw for a ribbed batwing sweater dress didn’t quite narrow enough at the knees to give this silhouette.  But\!  Would you be able to decrease it symmetrically for a desired fit from the hip to the knees so that it would tailor to your thighs or do you want this exact look with the side inserts and pointed front and back?

5. **发言者 1**（回复第 4 条）：I found a russian design that will help me, I think, although I obviously don’t undedtand the writing. This is it :  
     
   \[图片省略\]image477×640 107 KB

6. **发言者 3**（引用未收录发言）：I’m thinking you probably need to use this as a reference, a guide, rather than a step by step how to .  Be aware this represents one side, perhaps front of a symmetric garment.  There is a lot of areas for individual interpretation and customization.  Tailor to fit?

7. **发言者 1**（引用未收录发言）：Debra you are amazing \!\!\! Thank you so much. This is REALLY helpfull. Do you speak russian yourself?

8. **发言者 1**（回复第 6 条）：Would you start top down or bottom up?

9. **发言者 4**（回复第 1 条）：I’m not familiar with “patent rib”, though this is the 2nd time it’s been mentioned somewhere in the past few days.  Is it brioche, or fisherman’s rib?  Kind of looks like it on that dress.

10. **发言者 3**（回复第 9 条）：In this case, it is referring to brioche, but could rather easily be adapted to rib, just maintain your guage appropriately.

11. **发言者 3**（回复第 8 条）：when you knit, do you prefer top down or bottom up?  Sometimes, I would rather go with top down and adjust my fit as I go.  But that is entirely up to you\!

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nait 50 - speaker pre-installed plugs  
     
   Got a new Nait 50.  
     
   Speaker pre-installed plugs - how do i remove these? Do I simply pull them out? They seem pretty tightly fixed.  
     
   Appreciate the feedback.

2. **发言者 2**（回复第 1 条）：They just pull out.

3. **发言者 3**（回复第 1 条）：First impressions and pics a must\! What an amplifier\!

4. **发言者 4**（回复第 1 条）：Wiggle and pull at the same time.  
     
   Ooer. :face\_with\_hand\_over\_mouth:

5. **发言者 3**（回复第 4 条）：\[图片省略\]image1844×970 110 KB

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mapeamento de faixa de pedestre e calçadas  
     
   Olá meu nome é Eduardo e sou de Campinas, São Paulo \! Gostaria de saber o que vocês acham em mapear às calçadas e as faixas de pedestre usando imagem de satélite e inteligência artificial supervisionada na cidade de Campinas- SP? Já apliquei em alguns bairros e melhorou muito os detalhes do mapa. Recebi orientação de vir descurtir aqui se posso aplicar isso em outros bairros .  
     
   Eu não tinha conhecimento desse fórum antes de aplicar a ideia nos seguintes bairro = Vila Mimosa, Jardim Campos Elíseos, Jardim Paulicéia, Jardim das Bandeiras, Centro, Cambuí, Nova Campinas, Guanabara, Bosque, Taquaral, Santa Genebra, Mansões Santo Antônio, Alphaville, Barão Geraldo, Sousas, Joaquim Egídio, Vila Brandina, Jardim Conceição, Jardim do Lago, Parque Prado, Jardim Ipaussurama, Vila Industrial e Jardim Ouro Verde.  
     
   Qual é a opinião de vocês?

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How to avoid \[链接隐去\] \(for security concerns\)  
     
   I have some concerns with security at \[链接隐去\] and am trying to avoid using them for government interactions, but am having a hard time. Its hard to trust that the personal information they are handling is being treated with the seriousness required to avoid a breech and/or having our personal info end up in the wrong hands. Congress isn't helping me feel any better either: \[链接隐去\] problem right now is that the kids were given a gift from my parents to open up a 530A account \(not trying open up a political discussion\) for the kids and I can't find a way around the app/site and using \[链接隐去\] to assume the account. I've been searching for several hours last week and today, but it looks like there is no physical/paper way to do this and/or way to avoid \[链接隐去\] Does anyone know of a way around this requirement? I'm totally fine showing up in person or something like that. I just don't want a dump of our family's info showing up on the dark web after someone at \[链接隐去\] installs the wrong npm package.

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Glibc cbrt is not monotonic

2. **发言者 2**（回复第 1 条）：It's very jarring to me that the site looks so much like wikipedia.  
     
   Cool article, floating point math is hard.

3. **发言者 3**（回复第 2 条）：It looks like wikipedia because it is running mediawiki

4. **发言者 4**（引用未收录发言）：Can you give examples of an open source libm done right, according to your criteria?

5. **发言者 5**（回复第 4 条）：Good examples are CORE-MATH \(of course\), LLVM libc, RLIBM and CR-LIBM. The research behind this is pretty mature, and the current focus is on vectorised correctly rounded functions. If you are interested, I can recommend the IEEE ARITH conference series.

6. **发言者 6**（回复第 1 条）：&gt; looking at it, this is pretty representative of my experience with GNU libc code, in that you come away regretting having looked at it  
     
   That's gold, I'm stealing this.

7. **发言者 7**（回复第 6 条）：So I misread that in the article as:  
     
   &gt; looking at it, this is pretty representative of my experience with GNU libc code, in that you come away having looked at it.  
     
   And I wanted to steal that gold too

8. **发言者 8**（引用未收录发言）：&gt; who knows if the compiler will rearrange my expression with an "equivalent" which is to say "not equivalent" expression.  
     
   C compilers tend to have a flag for this, traditionally \`-ffast-math\`. Don't pass the flag and your floating-point code will not be rearranged to different semantics.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Drained of All Colour  
     
   An interesting article in the Guardian about changes in colour style in movies.

2. **发言者 2**（回复第 1 条）：I thought the HP series were gonna be much gloomier than they really are. The trailers don’t reflect the actual color grading that you see in the series and it’s much improved in my opinion. The technical parts and overall picture look is the least of its problems :smiley:

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[CHERCHE\] Star Wars: Bordure Extérieure - Affaire en Suspens  
     
   Petite bouteille à la mer : je suis à la recherche de l'extension Affaires en Suspens pour le jeu de plateau Star Wars: Bordure Extérieure en français, et pour le moment je fais chou blanc dans les crèmeries habituelles \(y compris sur les sites de seconde main\).  
     
   Quelqu'un aurait ça \(en bon état et complet\) et serait prêt à s'en séparer pour un prix raisonnable ?  
     
   \[图片省略\]image1000×1000 196 KB

2. **发言者 2**（回复第 1 条）：Tu as tenté de poser la question sur Cwowd ou Tric-Trac aussi ?

3. **发言者 1**（回复第 2 条）：Non, je vais regarder, thanks.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Star Wars: Bordure Extérieure  
     
   Je ne connais pas le site, mais : \[链接隐去\]

5. **发言者 1**（回复第 4 条）：Déjà vu, et c'est une arnaque.  
     
   Pour info, ma demande initiale vise ceux qui seraient en possession de l'extension \(ou qui connaissent quelqu'un\). Pour les skills Google, je me débrouille. :wink:

6. **发言者 3**（回复第 5 条）：Oops désolé.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Configuration automatique des enregistrements DNS avec l'API de scaleway  
     
   Hello, concernant la configuration automatique des DNS, comme j’ai pris un domaine chez BookMyName et que ça passe désormais par Scaleway, j’ai pu tester en direct l’envoi automatique de la config à Scaleway.  
     
   Je dirais que globalement, ça fonctionne, mais il reste des bugs : typiquement, pour tous les sous-domaines, l’API de Scaleway va marquer app.Nomdusite.ndd au lieu de app dans la zone de nom, il faut donc actuellement éditer à la main pour enlever .Nomdusite.ndd. Idem pour le mail : on aura des trucs comme \_dmarc.Nomdusite.ndd ou mail.\_domainkey.Nomdusite.ndd dans la zone de nom alors qu’il faudrait juste avoir \_dmarc et mail.\_domainkey  
     
   Je suis dispo pour faire des tests, si ça intéresse quelqu’un·e de faire avancer cette question :slight\_smile:  
     
   Et une fois que tout sera raccord, on m’a dit que l’idée serait de créer une page scaleway.mdx en faisant une PR sur la doc via Github doc/docs/admin/05.get\_started/10.providers/05.registrar at main · YunoHost/doc · GitHub , autrement dit une nouvelle entrée dédiée dans ce tableau: Registrars \| Yunohost sauf que je ne touche plus à Github :sweat\_smile:

2. **发言者 2**（回复第 1 条）：Salut :grinning\_face:, je peux volontiers aider et participer. Peux tu partager ce que tu as déjà entrepris pour en arriver là?

3. **发言者 1**（回复第 2 条）：Ah, je me suis peut-être mal exprimée : j’ai rien entrepris en termes de code car je ne suis pas dev, je suis juste une personne ok pour servir de cobaye afin de corriger les derniers bugs :slight\_smile:

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Indoor location with Wi-Fi and step counting on an ESP32-S3, no GPS  
     
   Hi everyone,  
     
   We design ESP32-S3 boards and SiPs at Corezzle. One thing we built on our board is indoor location that only uses the Wi-Fi routers already in the building. No GPS, and no extra device in every room.  
     
   How it works:  
     
   The board counts steps and uses the gyroscope to know which way you turn.  
     
   It scans the Wi-Fi routers around it \(5 in our office\) and uses their signal strength to correct the position.  
     
   Both go into a particle filter, and the result is drawn on a 3D floor plan in the browser.  
     
   \[图片省略\]  
     
   In our office walk the average error was about 2 m. It's not perfect, but it's real data from the board, not a simulation.  
     
   \[图片省略\]  
     
   We use it on a watch, but the board is a normal ESP32-S3, so it could go into a badge, a tag or anything else.  
     
   \[图片省略\]  
     
   Happy to answer questions about the filter or the Wi-Fi side.  
     
   Website: \[链接隐去\]  
     
   Firmware \(open source\): GitHub - corezzle/NarRTOS-Wear: Open-source embedded operating system for ESP32-S3 · GitHub

2. **发言者 2**（回复第 1 条）：Can you post the schematic and code please.

3. **发言者 1**（回复第 2 条）：Thanks for asking. The firmware is open source, you can find it on GitHub: GitHub - corezzle/NarRTOS-Wear: Open-source embedded operating system for ESP32-S3 · GitHub  
     
   Sorry, we can't share the schematic.

4. **发言者 2**（回复第 3 条）：Thank you but way to complicated for me.  
     
   I thought it might be an Arduino library.

5. **发言者 3**（回复第 3 条）：Then why post?

6. **发言者 4**（回复第 1 条）：Thanks for sharing\!

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ・\_ゝ・\)我真要换个地方住了，这些人好奇心怎么这么大

2. **发言者 2**：jmjp

3. **发言者 3**：朝他们收门票

4. **发言者 4**：街上撸个管竟然盯着看

5. **发言者 1**：之前经济困难找工作的时候在附近随便租了个房子，这边一条街都是那种卖杂货的老商铺，铺子后面连着民房，我租的房子在其中一家后面

6. **发言者 1**：这间商铺跟我住的小院子是有一道单相门连着的，他们进来我不能过去，本来前面的闲置了一年和邻居们相安无事，但是今年我旁边的阿姨把这铺子租下来扩大店面了

7. **发言者 5**：想起了伊藤润二的《无街之城市》  
     
   \(｀･ω･\)

8. **发言者 1**：她有时候会让来她店里男人到我这里上厕所，我要上班中午也不回家，但也意识到有人进来过了，因为我出门前一个习惯是把马桶盖盖上，结果回家经常发现是掀起来的  
     
   有天我休假，我在上厕所呢，就听见隔壁阿姨说，你到那孩子那边上厕所去，吓得我立马把门锁上  
     
   那个大叔非常用力的拧门把手啊，我感觉门都要被他拎起来了

9. **发言者 1**：然后前几天，我突然好奇一次拍尿量有多少上网搜大概是300-500毫升，想测试看看就用了一个空矿泉水瓶，灌满，还真是那么多  
     
   这时候烧的水开了，我把那瓶子放下去关水，就忘了这件事，瓶子就忘在了卫生间垃圾桶的后面，你不仔细看看不到的  
     
   今天我回家突然想起来这件事，结果发现这瓶子空了一半

10. **发言者 6**：好味\( ´ρ\`\)

11. **发言者 7**（回复第 9 条）：\[引用第 9 条\]  
     
   回过神来，已是豪饮

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 對男朋友暈船  
     
   如題  我不能約跑就是這個原因  
     
   要有好感才會想繼續進一步  
     
   然後有好感進一步就會暈船  
     
   暈船之後就會想說  我要努力增強自己能力  
     
   讓自己更好之類的云云  
     
   暈船就會常常腦袋都是對方..  
     
   女孩兒們也會對男友暈船咩QmQ

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Längste Spielzeit  
     
   Über ein Gamestar video gestoßen mit Spielzeiten.  
     
   Das brachte mich dazu mal nach zu sehen was es laut aktuellem Steam bei mir ist.  
     
   Meine top 3 nach Längster Spielzeit \(zumindest da wo ich es nachprüfen kann\)  
     
   \[图片省略\]image744×439 112 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\]steam927×428 163 KB

3. **发言者 3**（回复第 1 条）：\[图片省略\]steam1414×672 89.1 KB  
     
   Aber eigentlich ist es WoW. Dafür hab ich allerdings keine Account-übergreifende Spielzeitangabe.

4. **发言者 4**（回复第 1 条）：\[图片省略\]image782×448 105 KB  
     
   Spiele die immer im Hintergrund liefen. :beanlurk:  
     
   Wobei das dann ja nicht Spielzeit ist :beanjoy:

5. **发言者 5**（回复第 1 条）：FIFA 26 Jahre am Stück :simonhahaa:

6. **发言者 2**（回复第 5 条）：\[图片省略\] 发言者 5:  
     
   FIFA 26  
     
   \[图片省略\] 发言者 5:  
     
   Jahre am Stück  
     
   Aber das ist doch erst letztes Jahr rausgekommen :simonhahaa:

7. **发言者 6**（回复第 1 条）：über 2.000 Stunden und 20% der Achievements :fuerdaswasesseinwill:  
     
   \[图片省略\]125051080×851 170 KB

8. **发言者 7**（回复第 1 条）：\[图片省略\]image1892×910 106 KB  
     
   ohne Quake wäre es sogar 3 mal Monster Hunter :simonhahaa:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird

9. **发言者 4**（回复第 8 条）：\[图片省略\] 发言者 7:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird  
     
   Jupp. Bei mir Total Played Games 8,188 :beanjoy: \(die Zahl ist womöglich erst ab LotV :beanlurk: \)  
     
   Ist aber auch über 16 Jahre

10. **发言者 5**（回复第 6 条）：Von FIFA 2001 bis jetzt FIFA 27, sind es 26 Jahre :ugly:

11. **发言者 8**（回复第 1 条）：Wie komme ich denn zu dieser Ansicht in Steam? :beanthinking:

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想写个爬虫，目标有比较重的防护，会检测浏览器特征判断是不是爬虫。我想让 ai 帮我绕过检测，但是先后被 claude opus / sonnet 各个版本，还有 gpt astra / sol 各个版本拒绝。  
     
   有什么别的模型可以写吗，比如 deepseek？或者 gemini 可以么

2. **发言者 2**：只能接入 uncensored api 了

3. **发言者 3**：忽悠一下，不要一上来就是说爬虫。

4. **发言者 4**：给你一点提示，如果你直接说要写爬虫被拒的概率大，如果是模型自己想到的，拒绝概率小

5. **发言者 5**：用 GLM 或者 DeepSeek 啊，我没被拒过，Gemini 对这个审核更加严格，我让他调个 VM 都不乐意

6. **发言者 5**：发言者 4 反正 Claude 不行，就算他觉得要这么做想到一半也会被扼杀，敏感肌模型和敏感肌分类器

7. **发言者 6**：我好像直接让它爬的 \[爬一下算法逻辑，生成 md 说明\]

8. **发言者 4**：发言者 5 对 claude 是不行的，但是 gpt/gemini/glm 这种稍微弱一点的实测没啥问题，不过秋后算账可能封号就是了

9. **发言者 7**：不要直接说是爬虫吧，一直比较好奇这种 Ai 道德过滤器是怎么设计的

10. **发言者 8**：开源的呗

11. **发言者 9**：我也有类似的诉求，lz 找到方案了吗 qaq

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Self-made review sentences with katakana help  
     
   Hello All,  
     
   This is probably my inexperience in creating decks and doing these sorts of things myself, but I recently tried my hand at creating a custom deck \(for skiing terms and names as I’m going skiing in Nagano early next year\) and am running into an issue with reviews for words that are not in 某社区…  
     
   I have made self study sentences, and put the review style to fill in the blank, jut like my regular reviews, as I like to see the word in context - but when it is a katakana-based word, when I type in my answer \(which switches to hiragana thanks to 某社区\) it marks it as wrong, even though I have made an alternative answer in both scripts?  
     
   Can anyone help my poor, probably stupid self? Thanks\!  
     
   For example スキー場（スキーじょう）:  
     
   \[图片省略\]image605×514 12.6 KB  
     
   \[图片省略\]image711×425 13.5 KB

2. **发言者 2**（回复第 1 条）：Hi there,  
     
   Currently mixed katakana/hiragana is not possible\!  
     
   Perhaps one day in the future we can find time to get this implemented.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ascott Orchard, Singapore  
     
   Hi, i’m Seven from 发言者 1. We manage hotel listings. Our Raffles Place edit got reverted, so let me ask first this time.  
     
   Can we add the missing phone number to Ascott Orchard at 11 Cairnhill Road?  
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Way: Ascott Orchard Singapore \(525062340\)  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
   We’d like to check the other Ascott hotels in Singapore too. Only missing numbers and websites, straight from the hotels with permission for open reuse. We’d check each one ourselves before our software sends it through the API.  
     
   Is it OK to try Orchard first or should we go through import review for the whole group?

2. **发言者 2**（回复第 1 条）：For some context see Permission for future AI-assisted restaurant edits in Amsterdam and Berlin and 发言者 1 \| OpenStreetMap

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rice Bag Heating Pads  
     
   I taught a class early in December, called Sewing Simple Gifts.  The goal was to help beginning stitchers gain confidence by making simple holiday gifts for friends and family.  This was one of the three projects I taught the students.  The bags are filled with rice, and can be used cold from the freezer, or heated in the microwave.  
     
   \[图片省略\]IMG\_38001920×743 609 KB  
     
   Since they need to go in the microwave, all are made from 100% cotton fabric \(prewashed and dried\) and sewn with 100% cotton thread.  I put together kits for the students, and used some of the leftover kits to stitch up gifts for family members  My SIL’s got the brightly colored ones above.  \(The back is the black floral bird print.\)  
     
   \[图片省略\]IMG\_38011920×830 667 KB  
     
   My mom and MIL both got this yellow herbal lavender print.  \(With the yellow print repeated as the backing.\)  And I made one in these shades of green batiks for my dad and FIL.  
     
   \[图片省略\]IMG\_38021920×831 628 KB

2. **发言者 2**（回复第 1 条）：These are so pretty and sound like wonderful \(and useful\) gifts\!

3. **发言者 3**（回复第 1 条）：Thoughtful gifts\!  They will get much use. I like how you chose fabrics to please the recipient…the greens and browns are especially nice and soothing\!

4. **发言者 4**（回复第 1 条）：I bet this class really helped beginners feel like they could do the thing\! I’m sure your own recipients feel loved and cared for with these.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How are you hoping to build a business in the AI era?  
     
   Just scanning the front-page this morning, and it's a lot of talk about it being an end of an era, the start of AI built everything that no-one uses...What is the solution for the solo hacker out there?

2. **发言者 1**（引用未收录发言）：That’s interesting, but maybe a little disheartening\!

3. **发言者 2**（引用未收录发言）：That is true.  We are replacing some of our external vendors with internal tools now.  The one we most desperately would like to replace, because their availability is quite bad, is quite hard to replace because it's all about their data feeds and data cleansing.

4. **发言者 3**（引用未收录发言）：the question then becomes - how do you build up data?

5. **发言者 4**（引用未收录发言）：How does an individual or a small team gain data moat though? Sounds like a herculean task

6. **发言者 5**（回复第 1 条）：Novel cybersecurity tools that don’t just do what we’ve always done, but try to be creative in the ways we secure systems so that it doesn’t rely so much on humans in the loop to defend. Humans are the weakest link when it comes to security.

7. **发言者 1**（回复第 4 条）：Yeah, I think that’s going to be a challenge. But even then, you need a way to find and get customers…

8. **发言者 6**（回复第 1 条）：I don’t know but I do know that AI makes it extremely difficult to job hunt at startups. I have tentatively spoken with a few but it’s nearly impossible to shake the idea that “I could build your product in an afternoon with Claude, you will never have a moat” for most of them. Which I guess means I should found instead but, no thanks\!

9. **发言者 7**（回复第 1 条）：I think people here on HN underestimate how tech-illiterate the majority of people are.

10. **发言者 8**（回复第 9 条）：We’re not competing against the majority of people. I’m worried about peer competitors with better connections.

11. **发言者 9**（回复第 5 条）：I just wish businesspeople could stop talking about things like moats and lock-in and preventing competition, and go back to simply making superior products that stand out from their \(robust\) competition.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   \[引用未收录发言\]  
   : 是否同意記者抄文：NO No  
   : \(文長慎入\)  
   : 跟先生交往2年、結婚10年即將邁入第11年。  
   : 我們兩個都是41歲。  
   : 從交往的時候，其實就發現跟這個人溝通上的落差，但總是爭吵後對方求和，我又覺得好  
   : 像不給機會，就是太殘忍?  
   : 因為他還是有其他優點，加上當時年紀也是適婚年齡，跟先生家人也相處不錯，於是踏入  
   : 了婚姻。  
     
   1.你跟他交往兩年，應該知道他是個一無是處的爛人，  
   你正值年輕貌美，追求者眾多，不可能選他，  
   他至少有一個優點？ 而且能蓋掉他所有缺點，  
   所以他應該是富二代吧！  
   他選你當老婆，你應該是外表漂亮又聰明，學歷好，同時也強勢，  
     
   2.他站在富二代立塲，家裡幾十億，當然希望有小孩來繼成家業，  
   這是人之常情，當年嚴凱泰也是想盡辦法生自己的小孩，  
   然後你們可以找褓母來家裡照顧小孩，他出錢  
     
   3.富二代為了生意，假日也要喝酒應酬，最後酒精上癮，  
   他吵架吵不過你，只好拿你的薪水來吵，  
   假設你一個月賺五萬，他給你十萬當零用錢，  
   隨便你花，家用也他出，他能力應該不錯，  
   工作也努力以赴  
     
   4.你生理上排斥他，他只好去外面解決，你也輕鬆不是嗎？  
   他對你還有愛，也很愛孩子求你原諒，他知道這家需要你，  
   所以低頭，  
     
   5.總體而言，他是有能力的富二代，41歲是男人最精華的時候，  
   再娶個三十歲美女很容易，再生兩個來繼承家業，  
   你一個月五萬租房養兩個孩子，要想清楚

2. **发言者 2**（回复第 1 条）：腦補過頭

3. **发言者 2**（回复第 1 条）：我太太嫁給我快20年，都是我媽媽煮飯，我婚前就買

4. **发言者 2**（回复第 1 条）：好房子，婚後我太太即使有上班，收入也都是全留著

5. **发言者 2**（回复第 1 条）：你猜猜看我是不是富二代。

6. **发言者 2**（回复第 1 条）：家用還要拿單據出來核銷，是能有多富啦，我給太太

7. **发言者 2**（回复第 1 条）：家用從來沒要求看明細，用完的話講一聲我就直接補

8. **发言者 2**（回复第 1 条）：而且聽起來原PO丈夫只給家用，沒有另外給零用錢?

9. **发言者 2**（回复第 1 条）：家用=用在家人身上的開銷。零用錢=可完全自由支配

10. **发言者 3**（回复第 1 条）：富二代還要拿單據核銷 自己去ktv叫小姐，蛋雕啦

11. **发言者 4**（回复第 1 条）：這篇也是我覺得比較該擔心的

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Adventures in hipsterland: trying out JJ

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Don’t frame your early work as a mistake  
     
   Many any photographers I know, myself included, tend to treat our early photos mostly as a yardstick for growth, or even dismiss them altogether. I still rarely revisit mine, usually just to see how much has changed.  
     
   A 某社区 video I saw recently \(wish I remembered the title\) challenged me to have a different view: your early frames sometimes carry the first fingerprints of your current style, and a few genuine keepers are hiding in there too.  
     
   Here’s one of mine from my early photography years which i found last week. Share yours, whether it’s a shot you’ve always loved or an old archive frame that turned out to hold up surprisingly well.  
     
   \[图片省略\]20110215-DSC\_00441900×1327 1.28 MB

2. **发言者 2**（回复第 1 条）：I bought a  Canon EOS 850 SLR that was the ‘new’ thing, totally automatic, point and click film camera. Expensive at the time.  
     
   A lot of images were soft, grainy, sometimes just didn’t work \(low light, backlight etc\)  but I love those pics.  
     
   Only having to worry about composition and clicking the shutter.  
     
   Simple times  
     
   \[图片省略\]lenin\_statue\_11000×641 128 KB

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Les sacs de survie qui se... non, on avait dit stop  
     
   Avec les fêtes de fin d'année qui approchent, quoi de plus fédérateur que la constitution d'un sac de survie en famille ?  
     
   \(Ce thread est la continuation d'une discussion déjà bien entamée dans la Shoutbox\).  
     
   Quelques points de départ pour être prêt à faire face à la prochaine catastrophe :  
     
   \[链接隐去\]  
     
       
         \[图片省略\]  
     
         croix-rouge.fr  
       
     
       
       \[图片省略\]  
     
   Préparer son sac d'urgence \| Croix-Rouge française  
     
     Face aux événements climatiques extrêmes comme une inondation ou un feu, il n’y a souvent qu’une seule solution: évacuer, avoir un catakit peut être utile.  
     
       
     
       
         
         
       
     
       
     
   Vous avez déjà pris quoi comme mesures ?  
     
   Combien de power banks et de Switch dans le sac de secours ?

2. **发言者 2**（回复第 1 条）：Je pense effectivement que je vais constituer une petite réserve stratégique sur ce modèle. La radio, les piles, les papiers, de l’eau et un peu d’argent, ça 某参与者 semble le minimum vital.  
     
   Après, la question c’est de savoir où je mets ça. Dans la pièce à bordel au dernier étage ? Sûrement pas dans la cave.

3. **发言者 3**（回复第 2 条）：Oui, dans la pièce à bordel en haut c'est parfait, c'est ce que j'ai fait aussi.  
     
   Faudrait que j'y monte les bouteilles de flotte aussi, stockées dans la garage comme j'ai fait, c'est pas malin en cas d'inondation.

4. **发言者 4**（回复第 1 条）：Pourquoi ne pas opter pour une radio sans pile, à manivelle ?

5. **发言者 5**（回复第 1 条）：J'ai 2 ressources dont je 某参与者 suis servi, le sac de survie statique similaire à ce qui est conseillé par la croix rouge mais aussi le sac de survie mobile \(il y a des doublons entre les 2\).

6. **发言者 6**（引用未收录发言）：\[图片省略\] 发言者 3:  
     
   200 balles  
     
   pour quel type d'arme? Fusil de chasse, sniper, Glock...?  
     
   :ninja:

7. **发言者 7**（回复第 1 条）：Parfait pour ce sujet  
     
       
       \[图片省略\]

8. **发言者 3**（回复第 7 条）：Non, pas du tout.  
     
   Si ton idée c'est de venir tout critiquer ou te foutre de la gueule des gens qui postent ici, tu devrais réfléchir à une meilleure utilisation de ton temps.  
     
   T'as au moins lu la réponse que j'ai pris la peine de t'écrire ?  
     
   Ah, et pas la peine de 某参与者 dire que j'ai pas d'humour, ou que j'ai pas compris : je suis super drôle, je suce un clown tous les matins \!

9. **发言者 8**（回复第 1 条）：tit question , pkoi des radios à piles ? et non à dynamo ?

<!-- samples:end -->
