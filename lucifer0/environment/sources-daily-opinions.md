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

采集时间：2026-12-27 13:09:28（北京时间）

### 讨论 1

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

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]  
     
   注册后留 ID 送 50 张生图额度  
     
   同时也有原生 4k 通道和 gemini-nano-banana-3 可选

2. **发言者 2**：0.006¥ 还是 0.006$ ？

3. **发言者 3**："id": 9，谢谢老板

4. **发言者 1**：发言者 3 已送

5. **发言者 1**：发言者 2 充值比例 1¥=1$，所以 0.006 就是 0.006¥

6. **发言者 4**："id": 10  
   这价格能是长久的吗？要是长久且稳定后续批量生成图片可以用楼主的了。今天刚用 0.05 的价格搞了 1000 张

7. **发言者 5**：我来试试

8. **发言者 6**："id": 12,  
   谢谢老板

9. **发言者 1**：发言者 4 已送。。我已经自用 2 个月了，按前面的情况这个价格还能撑得住

10. **发言者 1**：发言者 6 已送

11. **发言者 7**：没看到 ID 在哪

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：GDScript and C\# aren't always smooth together  
     
   GDScript and C\# can have issues together if your not careful.  
     
   \[图片省略\]IMG\_91331920×1440 486 KB

### 讨论 4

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

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Robert Bell  
     
   I am reading reports that Robert Bell, the bassist of the Blue Nile has passed on. This is very very sad and he will be much missed in our house. I only saw them live once and it was magnificent.  
     
   Another wonderful musician gone this year.  
     
   Thank you Mr Bell and may your path be peaceful.

2. **发言者 2**（回复第 1 条）：One great band \! love their albums, given a helping had from our friends in Glasgow, lucky enough to own one of the vinyl albums still sounds great today

3. **发言者 3**（回复第 1 条）：I never saw them, but their albums are among the most played in my collection.  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   The Blue Nile: The Downtown Lights and the story of one of Scotland’s...  
     
     PJ Moore has a wonderful description of the Glasgow that exists in the music of The Blue Nile.

4. **发言者 4**（回复第 1 条）：Saw them in London once. A bit hazy, but I have a memory of a female singer as support who played the harp as accompaniment.  
     
   The Blue Nile set was like listening to the albums on the best hifi ever….

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for Android testers: a free app for writing kanji by hand \(N5/N4\)  
     
   Hi\! I’m Ori, I’m learning Japanese, and I made an Android app for practicing kanji by hand.  
     
   You draw the kanji and the app checks each stroke: order, direction and position. You can also point the camera at Japanese text and practice the kanji it finds. It has 248 kanji, N5 and N4 only. It’s free, with no ads and no account in the app.  
     
   I need at least 12 people who stay in the test for 14 days before Google lets me release it. You need an Android phone and a Google account. The three steps are here: Test KanjiLens  
     
   If a stroke gets rejected and you think it was fine, tell me which kanji. That’s the feedback I need most. No iPhone version, sorry.  
     
   \[图片省略\]  
     
   \[图片省略\]en-home1080×2320 148 KB

2. **发言者 2**（回复第 1 条）：im able to squiggle on the lines in a messy way and it will still be correct just something i wanted to quickly point out

3. **发言者 1**（回复第 2 条）：You’re right, thanks for catching that. I drew a wavy line over 一 and the app gave it 86% and marked it correct. I’ve fixed the check, so the same line now fails. The fix will be in the next update, 1.0.1.  
     
   If you find a stroke that gets rejected when it shouldn’t, or another one that’s too easy to pass, tell me which kanji it was.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Darktable workspaces, library, and xmp, how do they work together? Any best practices to use workspaces?  
     
   Before installing the new darktable and starting to use different workspaces \(I know they are not new, only the GUI, but new for me\), I tried to clarify a detail which I was not able to find final answers in the manual or here on 某社区.  
     
   I am using git to store my xmps \(and git-annex for the raw files\), which might be relevant.  
     
   When I have two workspaces with images present in both of them, as far as I understand it, as database has precedence over xmp, the xmp will always be rewritten whenever I switch the workspace and touch an image \(e.g. by adding a tag or do some editing\). Is this correct? Or will there be two different xmps from this moment on? And is it possible to link/synchronize images over workspaces, such that updates of e.g. tags will be fed back?  
     
   Is it useful to switch off xmp generation in all but one main workspace for a collection of images \(As far as I read this is a per workspace setting, is this correct? Is there a list of per workspace settings somewhere?\)? How would you handles this? What are your best practices?

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有无大雕肥哥保存了那个捉到圣诞老人的串？就是说主角二十年没收到过圣诞礼物最后决定当面质问圣诞老人的那个。的那个。急急急在线等\( ;´д\`\)

2. **发言者 1**：jo

3. **发言者 2**（引用未收录发言）：\[引用未收录发言\]

4. **发言者 1**：jp

5. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   感谢感谢\(つд⊂\)给肥哥嗦牛牛

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mari Lwyd and Her Paper "Crown"  
     
   We have our fair share of Krampuses, Belsnickels, Yule Cats, and such, but we didn’t have a Mari Lwyd. Just this year I looked up what kind of skull she’s made from; turns out it’s horse. Then I didn’t think another thing about it until I noticed my resin unicorn skull.  
     
   \[图片省略\]MariLwyd01493×576 66.2 KB  
     
   I dug into my vintage linens stash and found a candlewicked pillow cover for the sheet.  
     
   \[图片省略\]MariLwyd02576×545 59.4 KB  
     
   \[图片省略\]MariLwyd05368×576 39.6 KB  
     
   Then I used floral wire to make the wreath that I attached die cut holly and mistletoe to with hot glue. I also die cut jingle bells from metallic papers and glued them to white twine to attach with some ribbons that dangle down from the wreath.  
     
   \[图片省略\]MariLwyd02576×545 59.4 KB  
     
   \[图片省略\]MariLwyd04519×576 50.5 KB  
     
   She sits atop a white ceramic “stick” vase.  
     
   \[图片省略\]MariLwyd08395×576 52.9 KB

2. **发言者 2**（回复第 1 条）：I learn something about yuletide folklore every time you post around this time of year\!  I’ve never heard of Mari Lwyd before today, but I love the attention to detail.  That pillowcase is just perfect…and her wreath and bells…\!

3. **发言者 3**（回复第 1 条）：Very festive and creepy and utterly perfect for your existing decor\! How did you preserve the various elements so they can survive the damp and snow?

4. **发言者 1**（回复第 1 条）：Thanks, friends\!  
     
   发言者 2 Even though I had seen her, I didn’t know Mari Lwyd’s deal until recently and it seems way less dark than the rest of the “Christmas Creeps.”  
     
   发言者 3 Oh\! She’s an indoor decoration, I just took her outside for photos. The snow is so reflective that even the harsher sunlight is more balanced than it would be otherwise.

5. **发言者 4**（回复第 1 条）：What a lovely Mari\! \(I hope she didn’t have to give up her horn permanently…\)

6. **发言者 1**（回复第 1 条）：Thanks\! The horn screws in, so she can nove easily between unicorn and Mari.

7. **发言者 5**（回复第 1 条）：Magnificent Mari\! What a fun decoration.

8. **发言者 1**（回复第 7 条）：Aw, thanks\!

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Portal IRL \[video\]

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Freenet 1.0

2. **发言者 2**（回复第 1 条）：I remember browsing freenet maybe a decade ago. I had basically forgot about it but reading this blog post has me really excited to start exploring and building.

3. **发言者 3**（回复第 1 条）：Not to be pessimist, but I can't help thinking this is yet another "web sucks" bubble, as Gopher, Gemini etc  
     
   Five hundred users, everyone speaking of how web sucks, till they get bored. Now we have \+1 ghost cities.

4. **发言者 4**（回复第 1 条）：It seems unusably slow/unresponsive at the moment, at least using River thru their gateway from Vanadium browser.

5. **发言者 5**（回复第 1 条）：Relevant reading: https:\[联系方式隐去\]/msg55262.html  
     
   You may not want to look at the commits.

6. **发言者 6**（引用未收录发言）：Yes, Clarke has been working on "Freenet" in various forms since 1998. When he started over \(again\) a few years ago, he decided that the new thing is the Freenet he always tried to build. So he switched the name of the "old" project and started a new one using the domain names and other resources.

7. **发言者 7**（回复第 4 条）：Based on what I can understand from the network architecture, it'll get better with the number of people that join. You might be isolated next to slow or unreliable peers.

8. **发言者 7**（回复第 3 条）：I think the people behind the project are quite used to playing with their toys in their ghost sandbox. :D

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：登录成功后,只显示了我的 account 页面,就是 mail 自带的邮件认证类似 webview 的页面,里面显示我的 microsof account 页面,能正常操作,但是没有任何继续按钮了  
     
   让 codex 操作了几个小时还是不行,重启无效

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Window Transparency Issue  
     
   Godot Version  
   4.8  
     
   Ive been working on a desktop pet. When i run it it works as fine and is transparent. However when sent to my friend and he runs it the transparency is replaced with a black background. Transparent, Per-Pixel Transparency, Transparent Background and compatibility rendering are all enabled so i don’t know how to fix this.  
     
   Help?  
     
   \[图片省略\]image245×239 10.5 KB  
     
   \[图片省略\]image266×222 15.4 KB

2. **发言者 2**（回复第 1 条）：Window transparency may not be available in your friend’s OS compositor. You can check if it’s available with DisplayServer.is\_window\_transparency\_available\(\)

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 老了會用AI發文嗎  
     
   相信老了之後的失智比例很高  
     
   如果失智了讓AI代發文可以嗎  
     
   畢竟老了可能都不會手機輸入拼音了

2. **发言者 2**（回复第 1 条）：老了要怎麼打字也是個問題

3. **发言者 3**（回复第 1 条）：看長照機器人10年後可否像機車一樣

4. **发言者 3**（回复第 1 条）：3000美金十萬台幣就有不錯的水準

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RPG avec IA  
     
   Je souhaite me mettre aux rpg type d&amp;d depuis longtemps mais difficile de m'y mettre car pas de temps ni d'occasion ni de maître de jeu pour m'aider.  
     
   Je me suis d'y que l’ia pourrait m'aider voire remplacer le maître du jeu.  
     
   Qqn a l'expérience ?

2. **发言者 2**（回复第 1 条）：Pas besoin d’IA pour s’amuser, ça existe depuis bien longtemps : regarde du côté des jdr solo.

3. **发言者 3**（回复第 1 条）：Pour ce que j'en sais, il me semble WotC a laissé tomber cette voie au final malgré leur envie d'argent magique.  
     
   Sinon pour trouver des maîtres de jeu en ligne essaye de parcourir les forums type casusno ou black book edition. Il doit y avoir des 某社区 aussi comme l'Assemblée Roliste Assemblée Rôliste 某社区 Server Invite · 1,347 members

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：End of the world No. 1  
     
   \[图片省略\]  
       
     
   “I heard distant screaming entwined with the roar of the wind. I looked up and saw a swarm of bodies spiraling up towards the raging skies. The storm alone, no matter how furious, could not be the force behind such a vision. Right then I understood that the age of humans had come to an end.”

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Loudness and compression on digital files, cd and streaming  
     
   Following my last few days experimenting with DSP/PEQ with the help of Gemini I can share some information and settings from Gemini for anyone interested. Rather than me copy and paste the conversation here, if Richard can allow it I can post a link to gemini \(free link\).

2. **发言者 2**（回复第 1 条）：I assume this is AI 发言者 1.  If so, then please no links.  You can of course explain your methodology.

3. **发言者 1**（回复第 1 条）：No worries Richard. I’ll put a precis together later. :\+1:

### 讨论 19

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

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ｣ﾟДﾟ\)｣＜捷报！耗时4年，恶狗版数字巴别塔串终于人类大团结了！

2. **发言者 2**：\[链接隐去\]

3. **发言者 1**：分享图片

4. **发言者 1**：\(っ˘Д˘\)ノ&lt;我们有过质疑

5. **发言者 1**：\(っ˘Д˘\)ノ&lt;我们有过绝望

6. **发言者 1**：\(っ˘Д˘\)ノ&lt;我们有过愤怒

7. **发言者 1**：\(っ˘Д˘\)ノ&lt;但我们永不言弃

8. **发言者 1**：因为胜利最终是我们的  
     
   　　/　/　　/  
     
   \( \`ー´\) \`д´\) \`д´\)

9. **发言者 3**：好耶，有我一个参与

10. **发言者 4**：成功了接下来就该混沌恶小肥狂暴打断了\( \`д´\)

11. **发言者 5**：这次没重饼了吗\(´ﾟДﾟ\`\)

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Openstreetmap.no  
     
   Denne sida kom jeg helt tilfeldig over nå for et par dager siden. Ikke hørt om før, så vidt jeg vet.  
     
   Ser ikke ut til å gjøre så mye annet enn å dytte folk videre til en IRC-kanal. Tenkte det kunne vært bra om den fikk inn en link til dette forumet? :\)

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Two-color stranded knitting  
     
   I’ve reached the point in Anna Pantelous’s Learn to Knit in 50 Squares where she introduces stranded knitting. She is a continental knitter and I only know how to knit English style. The square is knit mitred in the round, which I’ve done before and am comfortable with, but before I dive in to the stranded section and make mistakes, I’m wondering if anyone can recommend videos or share tips for success. I’ve come across multiple suggestions and am a bit confused. Some say it’s best to hold one color in the right hand and the other in the left. Some suggest putting each ball into a plastic bag. Some say divide them on your finger using a ring. Some advise turning the work inside out. What should a newbie do to learn a new skill while minimizing frustration? I’d love to know how to do this and am looking forward to learning.  
     
   Thanks in advance\!

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mini Carla doll  
     
   My husband picked his coworker, Carla, from the hat for his work Secret Santa partner. Last year, Carla saw the post I made of Mini Mr SBC I shared a memory of, and has brought up the doll several times. So that made knowing what to give Carla super easy. I present to you, mini Carla\!  
     
   \[图片省略\]IMG\_40431178×1569 477 KB  
     
   Here she is without her glasses  
     
   \[图片省略\]IMG\_40222142×2856 790 KB  
     
   And here is mini Mr SBC for reference  
     
   \[图片省略\]IMG\_40151179×2556 460 KB

2. **发言者 2**（回复第 1 条）：That’s awesome\! I bet she’ll be super excited\!

3. **发言者 3**（回复第 1 条）：Best gift ever and so darn fun\! You both win at Secret Santa.

4. **发言者 1**（回复第 2 条）：I should have said in my post. She opened it yesterday. The doll is strapped into the passenger seat of her car. She loves it\!

5. **发言者 4**（回复第 1 条）：Omgosh this is TOO CUTE\! I love the pic of the doll in the seat belt\!  
     
   My grandson did that EXACT thing with his stuffy today\! So funny\!  
     
   \[图片省略\]IMG\_00891206×1728 679 KB  
     
   I mean, just LOOK at that grin\! :heart:

6. **发言者 5**（回复第 1 条）：This is probably one of the best workplace secret Santa gifts ever given\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Graphite, a Markdown app that dims all but the sentence you're on

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Comparing parallel functional array languages: Programming and performance

2. **发言者 2**（回复第 1 条）：Thanks. Added to my APL reading list.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：平时看日漫生肉、韩漫长条，尤其是手机上看的时候，一直觉得体验很割裂：屏幕悬浮翻译一滑动就错位，手机浏览器装插件不稳定，弹窗广告又多，切回某社区回复个消息再切回来还会刷新重载、重复扣费。  
     
   所以我业余独立做了 \*\*Mango\*\*，希望做到「便宜、跨端、够快、打开就能看」：  
     
   - \*\*三端账号互通\*\*：Chrome 扩展、Firefox 官方附加组件，以及原生 Android App（自带漫画浏览器、广告拦截、按站点记住目标语言、切后台自动缓存避免重复计费、本地 CBZ/ZIP/PDF 阅读器）。iOS 原生端也在开发中。  
   - \*\*原位嵌字 \+ 保留手绘拟声词\*\*：普通漫画约 1 秒一页，韩漫长条滚动顺滑；尽量保留气泡排版、日漫竖排和原图画风，避免粗暴涂抹拟声词。  
   - \*\*15 种目标语言\*\*：支持从日/韩/英等翻译到简中、繁中、英语、日语、韩语、西语、法语、葡语、意语、德语、印尼语、越南语、俄语、泰语、阿拉伯语。  
   - \*\*透明计费（不强制订阅）\*\*：注册送 30 页免费试用额度，失败/空白图不扣费。有周卡（$1.69 / 300 额度）、月卡（$4.99 / 1500）、Pro 月卡（$7.99 / 3000），也支持永不过期的加油包（$3.39 / 500 额度），国内支持支付宝。  
     
   \*\*地址：\*\*  
   - 官网：\[链接隐去\]  
   - Android 下载：\[链接隐去\]  
   - Chrome 扩展：\[链接隐去\]  
   - Firefox 扩展：\[链接隐去\]  
     
   欢迎 网友体验拍砖，尤其是遇到翻译排版翻车或长条加载不顺的站点，可以直接反馈给我调优！

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 照顧老人的問題  
     
   如題  我之前去長照之旅的時候  
     
   我發現照顧老人有一個問題就是  
     
   老人會不好意思  
     
   例如她可能跌倒  她會說只是想坐在地上看看  
     
   可能是因為跟我不熟  
     
   但我在想啊  老人都會不好意思了  
     
   以後照顧老人還是AI來做比較好吧  
     
   女孩兒們很多嫁人的可能也需要照顧婆婆所以來這兒問  
     
   大家覺得哩⊙o⊙

2. **发言者 2**（回复第 1 条）：賴功德的AI品質報證，會教你唱島嶼x

3. **发言者 2**（回复第 1 条）：x

4. **发言者 2**（回复第 1 条）：不對，下一代應該是洋流順起來

5. **发言者 3**（回复第 1 条）：note 長照=沒人有空顧丟出 你需要暗

6. **发言者 3**（回复第 1 条）：黑長照名店

7. **发言者 4**（回复第 1 条）：老人會有個問題就是太晚死了

8. **发言者 2**（回复第 1 条）：是太早

### 讨论 28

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

### 讨论 29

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

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Three Things  
     
   From 1988 to 2008, I built furniture, decorations, and sculptures from metal; and now I recreate them in Blender.  
     
   Three Things…  
     
   \[图片省略\]1093021000×1000 121 KB  
     
   Rendering of a side table made of steel, as I made them in the early 1990s. Height about 55 cm, surface coated with black powder paint, with marble ashtray and decorations.  
     
   The title is based on a 1960s commercial by Loriot: ‘Three things a man needs.’  :smiley:  
     
   Photo of the original:  
     
   \[图片省略\]

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Broken phono cable  
     
   Hi all.  
     
   I have a broken interconnect cable that came with my Solstice turntable. The very thin wires have come away on one channel. Can this be repaired?  
     
   Many thanks in advance :folded\_hands:  
     
   \[图片省略\]IMG\_63441920×2560 855 KB

2. **发言者 2**（回复第 1 条）：Stephen, I would speak with your dealer.  Clive at the factory should be able to fix that.

3. **发言者 3**（引用未收录发言）：发言者 1 it is not confined to the Solstice. When I had my Regs P9, the tonearm cable insulation disintegrated and the wires broke in spots.  My P9 was about 12 years old when this happened. Good luck with your repair.

4. **发言者 4**（引用未收录发言）：Fixed the Solstice on the Solstice, brilliant :\+1:

5. **发言者 5**（引用未收录发言）：Correct solder? Same amount of solder  on each channel?

6. **发言者 1**（回复第 1 条）：I sucked out the remaining solder with a solder sucker and used good old fashioned Multicore Crystal 502 60/40 tin/lead solder. The solder joints all look the same and consistent. Everything is sounding so sweet. Both channels sound lovely and balanced. No magic wizardry here is required.

7. **发言者 5**（回复第 6 条）：If it sounds good…it is good\!

8. **发言者 1**（回复第 7 条）：It’s sounding fantastic. My god this turntable is so good. The music just wraps itself around you and draws you in like no other source i’ve used in the past. My NDX2/XS DR are truly sulking right now\!:face\_holding\_back\_tears:

9. **发言者 6**（回复第 6 条）：I’m no expert in soldering, but my understanding is that you shouldn’t use lead solder on joints that have previously used lead free.

10. **发言者 7**（回复第 7 条）：Indeed, happy to hear that you were able to solve this and let your ears decide.

11. **发言者 8**（回复第 9 条）：I wonder how that would matter if you suck away the old solder first.  
     
   I use tin/lead solder to solder z-foil resisters on the loading cards for my Boulder phono-stage. I don’t even know what Boulder used originally, but I use a solder sucker to remove it anyway.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Where is おはようございます used all day?  
     
   \[图片省略\]Screenshot\_20261219-1207221080×1207 105 KB  
     
    Does anybody know which “industries and workplaces” use おはようございます at any time of day? I’m assuming it has something to do with weird work hours or multiple time zones, but I couldn’t find anything on Google and I’m very curious\!

2. **发言者 2**（回复第 1 条）：I think it can be used as a general greeting when it’s the first time you see a person on a specific day.  
     
   Keep in mind that it does not actually mean ‘good morning’, even though that’s the most common daily use of the greeting. It literally means ‘to be/come/exist early’ \(はよう \+ ござる\).

3. **发言者 3**（回复第 1 条）：I hear it often at the elementary and junior high schools I work at and also at the university I studied abroad at.  
     
   I think it also might be more casually used? I always hear adults use the correct phrase associated with the time of day.

4. **发言者 4**（回复第 1 条）：A native Japanese speaker texted me おはようございます at 2pm once. I agree with 发言者 2 that it often is just the first greeting of the day \(for the first time you see/talk to someone that day\).

5. **发言者 5**（回复第 1 条）：This is knowledge from anime so take it with several grains of salt, but in 満月を探して, the main character is shocked to learn that in the music industry \(that she’s joining as a newcomer\) it’s customary to say おはようございます at all times of the day \(IIRC because a lot of people work unusual hours\).

6. **发言者 1**（回复第 1 条）：Very interesting, thank you all\!

7. **发言者 6**（回复第 1 条）：it’s also pretty standard in anything entertainment related at least, I’ve seen anyone from idols to hostesses doing that: basically they start their working day in the evening, and will use おはようございます in the evening.

8. **发言者 7**（引用未收录发言）：winner winner chicken dinner. this is common in most work environments

9. **发言者 8**（回复第 1 条）：Similarly, I had a co-worker get frustrated with me because I say おはようございます until 10:30, “8時言いました。もう忘れました？” \(You already said at 8am. Did you forget already?\)

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：分享图片

2. **发言者 2**：分享图片

3. **发言者 3**：分享图片

4. **发言者 4**：分享图片

5. **发言者 5**：分享图片

6. **发言者 6**：Wait. I know you这个饼好眼熟

7. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   \( ﾟ∀。\)在哪里见过呢

8. **发言者 7**（回复第 7 条）：\[引用第 7 条\]  
     
   VAN様的视频里

9. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   \(´ﾟДﾟ\`\)

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Online editor looks different - none of the areas are filled and lines are thin  
     
   Þe areas aren’t highlighted, and I’m afraid þat I broke/deleted it. Þe lines aren’t highlighted eiþer.  
     
   Moderator Edit: Adding notes based on the solution that this question refers to the display of data in the OpenStreetMap editor linked from \[链接隐去\] called iD. Pressing the “W” key toggles how the data are displayed between “wireframe” mode \(W\) and normal display.

2. **发言者 2**（回复第 1 条）：Hi :slight\_smile:  
     
   sorry to say but I can’t see anything that might help us help you. Please provide much more information.

3. **发言者 3**（回复第 1 条）：If you’re talking about the editor, you might have activated Wireframe mode by accident. Try pressing the W key to see if it goes back to normal.

4. **发言者 1**（回复第 3 条）：yeah you were right. Thank you

5. **发言者 1**（回复第 3 条）：Do you also know how to delete posts?

6. **发言者 4**（回复第 1 条）：Just noting that I think it’s worth keeping posts like this. If you had trouble or confusion, others will too, and taking the time to ask helps get these problems written and documented. I’m going to make some edits to help it be more findable though

7. **发言者 5**（回复第 1 条）：With JOSM there was similar user feedback until the activation/deactivation triggered a notification that shows for quite a long time.  
     
   Edit: Sorry, with JOSM this was about the “Viewport Following”. The wireframe mode shows no notification.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Holes  
     
   Hi, can anyone suggest what I can do to prevent ‘holes’ at the beginning of a row of knitting please? I have tried slipping the first stitch but I still get a hole. I find when I have finished the garment I have to weave a length of wool to fill in the gaps. Regards and Seasonal Greetings to all. Jean 13

2. **发言者 2**（回复第 1 条）：Would you post a photo so that we can see the kind of holes you’re talking about? Slipping the first stitch, as you experienced won’t help. Maybe slightly tightening the last stitch of a row and then the first stitch of the following row will close up a hole?

3. **发言者 3**（回复第 2 条）：When knitting on larger needles I make an effort to tighten the first stitch to make it less loose.  Maybe when we knit the last stitch of previous row it pulls a bit loose.

4. **发言者 1**（回复第 2 条）：Hi, unfortunately I cannot send a photo as I do not have a suitable mobile etc., Yes I guess I am an old fashioned ‘gal’.All I can do is explain - I have a knitted first stitch then a small hole. Regards J

5. **发言者 4**（回复第 1 条）：Could you describe more precisely where the hole is happening? Like, is it between the right and left leg of the front stitch? Or between the first and second stitch? Does it show after knitting a few stitches of the same riw or does it take more rows on top of it to make it show?

6. **发言者 1**（引用未收录发言）：Hi, this happens with whatever stitch I start with. Normally it’s no problem as when I sew the garment up I can hide it. It is when I pick up stitches around a neck that’s the problem. Will just have to carry on ‘weaving’ wool to hide the gaps. Thanks anyway, Regards 发言者 1

7. **发言者 2**（回复第 6 条）：I wonder if when picking up sts for a neck for example you could pick up one stitch in from the edge stitch. Pick up in the second stitch and see if that works. You can try out a couple of ways to do this on a swatch so that you save your good working yarn.  
     
   Keep us updated. There may well be more suggestions too.

8. **发言者 1**（回复第 7 条）：Hi, that sounds a great solution. Will try this as I am knitting a balaclava that requires ribbing around the hood. Many thanks - will let you know once I have experimented. Jean 13 XXX

9. **发言者 1**（回复第 1 条）：Many thanks for these suggestions - much appreciated. Regards Jean 13

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vpnclient and neutrinet  
     
   What app is this about, and its version: vpn client 2.4~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\).  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   I am trying to set up a server at home to host some simple websites. I installed Yunohost on a raspberry pi and I got a vpn at neutrinet.b. I am now trying to get the vpn to work but I can’t get it to work. I uploaded a .cube file to the application. I don’t get any errors. But when I enable the application I get the following error.  
     
   The VPN is down \! Here are errors logged in the last few minutes  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   \[INFO\] Stopping OpenVPN client…  
     
   Share relevant logs or error messages  
   .

2. **发言者 2**（回复第 1 条）：given  
     
   \[图片省略\] 发言者 1:  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   Contacting neutrinet to get more information would ihmo be the first step.  
     
   can you share your .cube information after removal of credentials ?

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crocheted Granny Hen  
     
   I made this for my mom\! This is my third crochet project. I just finished making her and I’m really proud\! She looks so cute\!  
     
   \[图片省略\]IMG\_20261220\_2159255661920×2036 557 KB  
     
   The best thing about this was all my supplies were from my stash  except for the yarn for the beak. I had to go to dollar tree today to see if they had anything that would fit the color scheme and they did\! So in total this cost me $1.50.  
     
   \[图片省略\]IMG\_20261220\_2158439771920×1843 468 KB  
     
   \[图片省略\]IMG\_20261220\_2159342321920×2073 791 KB  
     
   From this pattern:  
     
   \[链接隐去\]  
     
   I’m a little worried she won’t care about it because it’s a stuffed animal but I see it as more of an art piece? She loves chickens and warm autumn-inspired stuff.

2. **发言者 2**（回复第 1 条）：So cute\! I’m sure your mom will love it and that color scheme is great and can stay on display all year.

3. **发言者 1**（回复第 2 条）：Thank you\!

4. **发言者 3**（回复第 1 条）：Oh my word, this is adorable\!\!\!  
     
   Hopefully this won’t happen but if your mom turns her nose up at it, take it back and I’ll buy it from you :smiley:

5. **发言者 4**（回复第 1 条）：So cute\! Who wouldn’t want their own emotional support chicken? It is a very thoughtful gift. If it helps, think of it as a very fancy pillow, or a soft sculpture, rather than a stuffed animal \(not that there is anything wrong with a stuffed animal at any age\).

6. **发言者 1**（回复第 5 条）：Thank you\! Yes I am hoping she’ll see it as a fancy pillow/soft sculpture. It’s somewhat large- about a foot long.

7. **发言者 1**（回复第 4 条）：Thank you\! :heart:

8. **发言者 5**（回复第 1 条）：This is adorable\!

9. **发言者 6**（回复第 1 条）：Guess what. THAT CHICKEN BUTT\! I am a sucker for a granny stitched thing and this chicken works so well with it. Adorable\!

10. **发言者 7**（回复第 1 条）：Great job\!  
     
   I couldn’t tell the scale from the photo, but if it’s that large, that’s impressive\!  
     
   I love the colors and the granny square idea.

11. **发言者 1**（回复第 9 条）：Thank you\! Lol she got a huge badonkadonk. :laughing: I’ve been admiring granny square stuffies for a long time so of course I needed to get to it\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Jaywalk – open-source driving sim with the recent agent-built 3D cities

### 讨论 39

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

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：经过调查，发现先买够 5 年会员，开通长期高级会员只要 900。最终花费 167\*5\+900=1735.空间可以多 250T.  
   加上前两个月买的一年会员费，也就是差不多 2000 开了个 300 多 T 的永 v，可能最近人有点麻，会来搞这种东西  
   \[链接隐去\]

2. **发言者 2**：这么大空间，用来放什么啊？

3. **发言者 3**：发言者 2 问问问，你说放什么 XD

4. **发言者 4**：上次买了 8 年, 2033 年才到期.. 感觉没有长期的必要..

5. **发言者 5**：早买早享受

6. **发言者 6**：传家宝啊

7. **发言者 7**：我买了 8 年。。也花了 900 续费了。  
   资金盘搏一搏。。给媳妇下点韩剧。给小朋友下点英文动画搞到 emby 里。

8. **发言者 8**：据说不能上传孤本资源?

9. **发言者 9**：不太敢买，怕跑路 \[链接隐去\]

10. **发言者 10**：你这是在赌

11. **发言者 11**：小心 115 会员上传大量孤本文件会封号哦：  
   \[链接隐去\]

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：C\# Depenedency Injection Autload Node \_Ready\(\) vs \_EnterTree\(\)  
     
   Godot Version  
   4.7  
     
   Question  
   Trying to knock off a quick workout calendar project, that is comprised of a web service, local ui\(Godot\), and a class library with DAL and other overlapping code.  
     
   So I created an autoload node in the Godot project and set up the services to get dependency injection working but I was wondering whether it would be better to put the registration in \_EnterTree\(\) or \_Ready\(\).  
     
   It seems like functionally they would be the same as Ready\(\) would complete before anything else is loaded anyway.  However,  \_EnterTree\(\) and \_ExitTree\(\) pair nicely for registration and disposal.  
     
   I was just wondering what the best practice was for registering services for C\# in an autoload node.  
     
   Thanks.

2. **发言者 2**（回复第 1 条）：The better one is whichever you like better. You can use \_Ready\(\) and \_ExitTree\(\) rather than \_EnterTree\(\) and \_ExitTree\(\) if you want. The only time it really matters is if you have child nodes \(which singletons generally don’t\)

3. **发言者 3**（回复第 1 条）：Node.\_ready\(\) is only called once in the lifecycle of a Node unless you call Node.request\_ready\(\) before adding the Node back to the SceneTree.  
     
   Node.\_enter\_tree\(\) is called every time the Node enters the SceneTree so if you need it to run every time then Node.\_enter\_tree\(\) may be better.

4. **发言者 4**（引用未收录发言）：No node in the scene tree has a special status. Look at the remote scene tree at runtime. You’ll notice that autoloads are just siblings to your scene’s top node under the tree’s root node.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 自己的嘴巴管一下  
     
   就有時候在公共空間遇到鄰居  
      根本不認識的  
     
      剛好怎麼樣的就互相講話起來  
      即使只有幾分鐘也是很珍貴啊  
     
      結果延誤了自己正事  
      奇怪為什麼嘴巴偶爾會失控  
     
      也不算聊天  
      可能就是講一下生活環境啦  
      希望保全員再加強一些事情啦什麼的

### 讨论 43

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

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Eclipse Silver Hair Study in Blender Eevee  
     
   \(topic deleted by author\)

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Happy birthday……  
     
   ………..to \[某参与者\]   Enjoy your day Boss.

2. **发言者 2**（回复第 1 条）：What a day for your birthday\! Congratulations and enjoy\!

3. **发言者 3**（回复第 1 条）：Hi \[某参与者\] happy birthday and many thanks for your thoughtful management of the Naim Forum.  
     
   All the best

4. **发言者 4**（回复第 1 条）：Happy Birthday sir. :birthday\_cake:  
     
   Have a good one :\+1:t4:

5. **发言者 5**（回复第 1 条）：Congratulations on completing another lap.

6. **发言者 6**（回复第 1 条）：Happy birthday, another reason to keep the celebrations going.:balloon::balloon:

7. **发言者 7**（回复第 1 条）：Happy Birthday Richard.

8. **发言者 8**（回复第 1 条）：Happy Birthday Richard\!

9. **发言者 9**（回复第 1 条）：A very Happy Birthday Richard, hope you have a lovely day with the people you love.  
     
   Thanks for making the Forum such a wonderful place.

10. **发言者 10**（回复第 1 条）：Happy Birthday Richard, hope you have a great day.:birthday\_cake:

11. **发言者 11**（回复第 1 条）：Many happy returns, enjoy the day.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：人类被薯条单杀的概率不是0\(　╳ω╳\)

2. **发言者 1**：红色的不是番茄酱，是我的血\( ﾟπ。\)

3. **发言者 2**：\( ☉д⊙\)

4. **发言者 3**：发生什么事了\(ﾟДﾟ≡ﾟДﾟ\)

5. **发言者 4**：\( ﾟ∀。\)7你展开薯条发现最里面卷着一把匕首？

6. **发言者 4**：薯条刺杀肥肥的珍贵影像.jpg

7. **发言者 5**：牙龈出血吗还是\(´ﾟДﾟ\`\)

8. **发言者 6**：盲猜是炸焦的尖尖的薯条\(´ﾟДﾟ\`\)

9. **发言者 7**（回复第 2 条）：\[引用第 2 条\]  
     
   \(\|\|\|ﾟДﾟ\)po还好吗

10. **发言者 8**：是不是吃到鼻子里把鼻黏膜弄破了

11. **发言者 9**：是不是把它放进去了\(\|\|\|ﾟДﾟ\)

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you doing this weekend?  
     
   Feel free to tell what you plan on doing this weekend and even ask for help or feedback.  
     
   Please keep in mind it’s more than OK to do nothing at all too\!

2. **发言者 2**（回复第 1 条）：See how much further I can get on this blog post about serving map tiles and markers without JavaScript. If I'm especially lucky, I can make it into a sixth post for the year.  
     
   It's looking increasingly likely it'll be a '27 entry now, though.

3. **发言者 3**（回复第 1 条）：Reading APL, the book.

4. **发言者 4**（回复第 1 条）：Reading through 1981 Byte magazine special on Smalltalk\!  
     
   The idea of residential programming environments is somehow very exciting to me so I decided to explore their history a little deeper.

5. **发言者 5**（回复第 1 条）：planning on setting up my remindbot server and maybe an email server

6. **发言者 6**（回复第 1 条）：40C3\!

7. **发言者 7**（回复第 1 条）：chilling in oslo, reading the garbage collection handbook and staring at the fire in the fireplace, maybe some light programming

8. **发言者 8**（回复第 1 条）：Recovering, because we had a huge family gathering. Then I might do some more reverse engineering work on a couple systems in the shop. It's raining and we have plenty of leftovers.

9. **发言者 9**（回复第 1 条）：Enjoying post-holiday peace and quiet. Reading a book or two. And I want to test using MicroHs for embedded scripting.

10. **发言者 10**（回复第 6 条）：Ooo cool, me too\! Is there anything talks/"events" that you suggest?

11. **发言者 11**（回复第 10 条）：Most talks are quite good. I don't know about your interests but videos &amp; streams will be on \[media.ccc.de\]\(\[链接隐去\]

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：昨天用的很爽，今天放不开手脚啊

2. **发言者 2**：我这里还没重置

3. **发言者 1**：发言者 2 plus 好像被遗忘了

4. **发言者 3**：完了，重置有延迟吗 😰 我有一个 Plus 的小号重置了，但是我的大号没有

5. **发言者 4**（回复第 4 条）：\[引用第 4 条\] 来了，刚重置完…

6. **发言者 5**：有的有的  
     
   \[链接隐去\]

7. **发言者 6**：明天还有一个

8. **发言者 7**：算时间还是明早 8 点吧

9. **发言者 8**：\[链接隐去\]  
   为啥我的隔了 20 分钟就重置了两次

10. **发言者 9**：还没有重置啊

11. **发言者 10**：明天还有一次重置，之前他还暗示过直到元旦，可能每天重置一次。

<!-- samples:end -->
