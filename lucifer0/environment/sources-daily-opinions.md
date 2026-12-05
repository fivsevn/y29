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

采集时间：2026-12-05 15:02:00（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 主動追求但是沒有愛？  
     
   前面黃仁勳才說跟黃樂沒有愛情，  
   但是這篇又說他主動追求黃樂？  
   女孩們要留意啊  
   但當一個男人追求你時，並不表示他愛你啊  
   這是黃仁勳說的  
     
   \[链接隐去\]  
     
   當一個男人管不住老二的時候  
   即使是世界最有權勢與財富的男人  
   也一樣會醜態百出吧

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stack Audio Serene Mat  
     
   Greetings to all; Does anyone use this mat on their Linn LP-12, or any other turntable, and does it work in any way?  
     
   Ta.

2. **发言者 2**（回复第 1 条）：Do a search. There have been several threads about aftermarket TT mats.FWIW, I use a Herbie’s mat with my Rega P10. Years ago when I had a Linn TT, i also used a Herbie’s mat. With my Regs I use the Grunge Buster Herbie mat. When I had a Linn TT I used the way excellent variety.

3. **发言者 3**（回复第 1 条）：Yes i use one on a Luxman PD191. It’s cleaned the sound up of a hash that was not noticeable until it was gone. \(If that makes any sense\) So i noticed better detailing, especially micro details and an improvement in the.soundstage.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Post-Processing UI via Autoloaded Node  
     
   Godot Version  
   4.7.2  
     
   Question  
   Hi\! I’m having an issue where I’m trying to apply post processing to the whole screen, but some UI is not being affected. To apply the post processing, I have a full screen ColorRect node that autoloads, and it has a shader that takes the screen that’s been rendered so far and applies effects to it to display to the player. The issue is that the effects only apply to some of the UI. It applies fine to the 3D world and to the main menu UI, which is the scene that gets loaded by default. But once the game is entered, the UI is no longer affected.  
     
   I would guess this is either an ordering issue or a problem where the post processing is being rendered in a different environment than the rest of the UI, but I haven’t found a good solution. I increased the order index of the post processing node to the max, and that did let it apply to the main menu UI, but not to the in game UI.

2. **发言者 2**（回复第 1 条）：Try to set the CanvasLayer node as the parent of your ColorRectand set the value of the layer property to number higher than your UI.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我享云｜注册即享 5 天免费试用，用券后低至 3¥/月。即可享受 \*\*真家宽国内专线节点\*\* 。  
     
   直通车：\[链接隐去\]  
   ----  
   提供有低倍率 \[直连节点\]、高倍率 \[国内专线节点\] 和 \[国内专线家宽节点\]，及 \[IPv6 节点\] 等多种线路，满足日常上网、AI、流媒体及远程办公需求。  
     
   不按套餐价格划分节点等级  
   - 即使是最低套餐，也能使用高成本线路  
   - 日常大流量可选择低倍率节点  
   - 高倍率节点可按需用于低延迟、家宽、AI 等场景  
   - 优惠有效期：2026 年 12 月 1 日—12 月 15 日  
   \#\#\# 周期套餐 7.8 折：eZSdifeE  
   \#\#\# 不限时套餐 8 折：disNPfez  
     
   \#\#\# 希望 网友支持  
     
   \[图片省略\]  
   \[图片省略\]  
   \[图片省略\]

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Web site \(arduino.cc\): Where AI \(rhymes with takes\) action  
     
   Missing &lt;CR&gt;&lt;LF&gt; after "boardname.txt" On main page: \[链接隐去\] scroll to bottom.  
     
   \[图片省略\]image654×234 10.6 KB

2. **发言者 2**（回复第 1 条）：Thanks for your report 发言者 1. I believe it has now been fixed.

3. **发言者 2**（回复第 1 条）：It is fine for me:  
     
   \[图片省略\]image1465×562 121 KB  
     
   Try doing a hard reload of the page \(Shift\+F5 if using Chrome\),

4. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   it has now been fixed  
     
   Ask that person to use Win11/Firefox... They "fixed" their local version of "QWhere"... not the public version.

5. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   use Win11/Firefox...  
     
   I am able to reproduce the fault by using Firefox. The screenshot I shared in post \#4 was taken using Chrome, which renders the text as intended.  
     
   I have notified the Arduino web team of the problem.

6. **发言者 2**（回复第 1 条）：A fix has now been made for the bug.  
     
   Thanks for bringing this to our attention\!

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我个臭傻逼，晚上不想睡睡不着，第二天起来他/妈了个/逼的起不来跟他/妈/死了一样，我真是他/妈了/个逼的臭傻逼啊

2. **发言者 2**：\( ﾟ∀。\)7"

3. **发言者 3**：放过自己也放过世界

4. **发言者 2**：压力太大了，请假睡一觉吧好popo

5. **发言者 4**：需要免费助眠嘛  \( ﾟ∀ﾟ\)m9  
     
   　 /\(                   \(\(\(ヽ  
     
   　\(\_    　 　         Ｙ＼  
     
   \|　\(＼　\(\\　 /\)　 ｜ \)  
     
   ヽ　ヽ\` \( ﾟ∀ﾟ \) \_ノ /  
     
   　＼ \|　⌒Ｙ⌒　/ /  
     
   　 ｜ヽ · ｜ · ﾉ ／/  
     
   　 ＼トー仝ーイ  
     
   　　 ｜ ミ土彡/  
     
   　　　\). \\ °　 /  
     
   　　　\( 　\\. y 　\\

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   \[引用第 3 条\]  
     
   \( ;´д\`\)原来是压力有点大吗，谢谢。我自己感觉不出来

7. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   \(　д \) ﾟ ﾟ提供永久助眠服务？

8. **发言者 5**：晚上试试喝镁片

9. **发言者 4**（回复第 7 条）：\[引用第 7 条\]  
     
   错啦，是畅享婴儿睡眠\(\`ヮ´ \)σ  
     
   讲真，我也只在上班作息才规律，一放假也跟你一样\( ´\_ゝ\`\)  
     
   所以你这不叫熬夜，白天不睡觉才叫熬夜

10. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   好的\(〃∀〃\)

11. **发言者 1**（回复第 9 条）：\[引用第 9 条\]  
     
   这个道理知道，但是起床起来好难受哎\( ´\_ゝ\`\)

### 讨论 8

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

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ba25 - 522 Sale,semi e sete  
     
   \[图片省略\]522 Sale Semi e Sete2880×2250 1.8 MB  
     
   \[图片省略\]522 Sale Semi e Sete Wire2880×2250 655 KB

2. **发言者 1**（回复第 1 条）：522 Sale, semi  e sete  
     
   Addons: Render Raw, Sanctus Library  
     
   HDRI: Poly Haven-Autumn Park, Sergej Majboroda  
     
   Models: Poly Haven, iMeshh, Blendkit

3. **发言者 2**（回复第 1 条）：A beautiful still life.  
     
   Love the lighting as well\!  
     
   Nice work\!

4. **发言者 1**（回复第 3 条）：Thank you very much 发言者 2\!\!\! :heart:

5. **发言者 3**（回复第 4 条）：Lovely, Its like an old master painted it.

6. **发言者 1**（回复第 4 条）：Thanks a lot. I’m glad the light is good. Roughly speaking, only the light is mine; the other models belong to some good people :slight\_smile:  
     
   \[图片省略\]Text Problem2185×1588 208 KB

7. **发言者 1**（回复第 5 条）：Thank you very much 发言者 3\!\!\!:heart:

8. **发言者 2**（回复第 6 条）：I appreciate the detailed citations\!

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lets Plays gegen Trauer  
     
   Ich suche Lets Plays mit mehreren Bohnen wo eine gute chillige Stimmung herrscht können auch älter sein . Bitte nichts mit Simon schmerzt immernoch. Ich brauche Ablenkung 24/7 am Tag ruhig lange Lets plays /Poadcast/Shows /Talkrunden ganz egal nur die Stimmung ist wichtig auch Bohndesliga völlig egal .Eben Bohnen und gute Stimmung. Danke

2. **发言者 2**（回复第 1 条）：Es ist zwar ein Solo Lets Play von Andreas Lingsch, dafür aber super chillig und 31 VODs lang. :sunglasses:  
     
   Assassin’s Creed Odyssey:  
     
   \[链接隐去\]

3. **发言者 3**（回复第 1 条）：Auch sehr entspannend: Andy Strauß’ „Let’s Sleep“ zu „Earthbound“:  
     
   \[链接隐去\]

4. **发言者 4**（回复第 1 条）：Entspannt und für gute Laune sorgen auf jeden Fall auch die TKKG Let’s Plays von Marah: \[链接隐去\]  
     
   \(Ist allerdings Astronauts und nicht direkt RBTV\)

5. **发言者 5**（回复第 1 条）：Ich finde ja die Nils kets plays immer sehr chillig und entspannend.  
     
   Blue prince wäre da mein Favorit

6. **发言者 6**（回复第 1 条）：Vielleicht Build Schön?

7. **发言者 7**（回复第 1 条）：\[图片省略\]

8. **发言者 8**（回复第 1 条）：\[链接隐去\]  
     
   :beancomfy:

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for new people for fun tg.sara26kp

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Let read the NEWS  
     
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

### 讨论 13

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

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Towards Proof of Authorship

2. **发言者 2**（回复第 1 条）：I am afraid that \[several items from this form letter\]\(\[链接隐去\] apply to the author's proposal.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 婚後買房地點選擇  
     
   我建議直接把地點打出來，  
   因為除了以上考量， 其他重要的是  
   生活機能，托嬰，未來學區等等  
   還要長遠升值的空間。  
   如果單純AB考量， 我會選擇A  
   通勤上班真的太累了，  
   既然老公之後會調任，  
   那調A地或調B地不就沒差  
   至於公婆後援， 他們自己會想辦法來幫忙， 說不定直接買你們隔壁

2. **发言者 2**（回复第 1 条）：我覺得學區最重要 現在小孩素質差異極大 包含父母

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 言而無信  
     
   美中俄口口聲聲說要世界和平  
     
   而中國卻還在想要武統台灣  
   也仇視日本  
   還一直挑撥人民的仇恨  
     
   而俄國還繼續打烏克蘭  
     
   根本就言而無信  
     
   這樣的領導人如何讓人信服  
     
   台灣與日本同在

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：PointLight2D shadow edges jitter when the light moves slowly  
     
   Godot Version  
   Godot 4.7.2  
     
   Question  
   Hi\! I have a 2D pixel art scene  with a PointLight coming through a window.It is a light with shadows enabled, animated with an AnimationPlayer \(position track, very slow movement\). The shadows cast by LightOccluder2D nodes jitter / vibrate while the light moves.  
     
   Setup:  
     
   - Godot 4.7.2 stable, renderer: \[Forward\+ / Compatibility\]  
     
   - Stretch mode: canvas\_items  
     
   - Light texture: 64 px, node scale about \(18.9, 14.4\), Texture Scale 1  
     
   - Shadow filter: None \(also tried PCF5/PCF13\)  
     
   What I already tried \(no improvement\):  
     
   - Disabling “Snap 2D Transforms to Pixel” and “Snap 2D Vertices to Pixel”  
     
   - Shadow filter PCF5 / PCF13 with different Filter Smooth values  
     
   - Increasing the 2D Shadow Atlas size  
     
   - Scaling the light down  
     
   - A canvas\_item shader that snaps LIGHT\_VERTEX and SHADOW\_VERTEX to a pixel grid  
     
   Is this a known limitation of PointLight2D shadows \(shadow map resolution\)? Is there a recommended way to move a shadow-casting light slowly without the shadow edges jittering?

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：大家好，最近搭了一个 Claude 网页对话站：\[askz.live\]\(\[链接隐去\]  
     
   - 浏览器直接用，不需要自己折腾海外账号和支付  
   - 支持 Claude 系列模型，适合写代码、写文档、日常问答  
   - 界面基于开源的 LibreChat，支持多会话、历史记录  
     
   目前处于免费试用阶段，欢迎注册体验. 正式收费方案确定后会提前在站内和本帖公告。

2. **发言者 2**：进不去啊，一直转圈。换节点也没有用

3. **发言者 1**：服务器内存不够，第一次打开会慢一些，多等一会。 已经看到有人在用了。

4. **发言者 3**：其实网页的这种后面会慢慢淘汰的 用起来还是工具好用很多 直接读本地代码  分析业务员

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help with two at a time sleeves  
     
   Hello\!  I’m back and I’m on the sleeves of my sweater. My local friend set me up with two at at time with one long circular and it’s going really well. I have come to the decreases and am finding that I don’t understand the instructions. I thought I did, but now that I look, I think my first two decreases are incorrect.  I have several questions.  
     
   Decreasing round:  K1, K2tog, Until the last 3 sts of round, SSK, K1  
     
   K 5 rounds  
     
   I have BOR markers and this seems to happen all before those?  So do I start 9 sts before the BOR?  
     
   Is the decrease row one row and then knit 5 more and the 6th is the decrease row?  
     
   For the second sleeve, is the decrease reversed?  So start with the SSK, K1, K3, K2tog, K1 then slip marker?  
     
   Thanks so much for the help\!\!

2. **发言者 2**（回复第 1 条）：Please can you tell me what a BOR Marker is?

3. **发言者 3**（回复第 2 条）：Beginning of Round marker. Usually placed at the join in circular knitting but may be placed differently according to the pattern.

4. **发言者 1**（引用未收录发言）：Yes. This is a gradual sleeve decrease. And the way you explain it makes so much more sense. Thank you. I never thought about it that way. I appreciate your help\!

5. **发言者 4**（回复第 4 条）：You’re welcome. Enjoy your sleeves\!

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：eMMC-based bootloader that can boot a recovery OS  
     
   Hi, I have a question about booting the VENTUNO Q. Is there a guide for setting up an eMMC-based bootloader that can boot a recovery OS even if the main OS becomes corrupted or unbootable?  
     
   I’ve been using GRUB as a workaround, but in my current setup, the recovery boot path stops working when the main OS is damaged. I’d like to try configuring the bootloader on the eMMC so I can boot my NVMe recovery system independently of the main OS.  
     
   Is this setup supported on the VENTUNO Q? Any documentation or pointers on where to start would be appreciated. Thanks\!

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：今日份的伊莉雅

2. **发言者 2**：运动少女，好味ﾟ ∀ﾟ\)ノ

3. **发言者 3**：伊莉雅最棒

4. **发言者 4**：\(〃∀〃\)

5. **发言者 5**：肥哥，明天还会有吗\(\*ﾟ∇ﾟ\)

6. **发言者 1**：今日份的伊莉雅

7. **发言者 6**：ﾟ ∀ﾟ\)ノ

8. **发言者 5**：\(\*ﾟ∇ﾟ\)

9. **发言者 7**：\(\*´∀\`\)人活着就是为了伊莉雅

10. **发言者 1**：今日份的伊莉雅

11. **发言者 4**：\( ´ρ\`\)

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Watercolor Christmas cards  
     
   I needed some holiday cards to send out, so my kids and I made some watercolor Christmas cards. We followed a couple of you tube tutorials and made these. I like the sheep a lot. The reindeer are kooky, but fun nonetheless.  
     
   \[图片省略\]IMG\_20261124\_1923056551920×1296 402 KB  
     
   \[图片省略\]IMG\_20261124\_1923171801920×1339 477 KB  
     
   \[图片省略\]IMG\_20261124\_1923297631920×1299 631 KB  
     
   \[图片省略\]IMG\_20261124\_1921395721920×1085 427 KB  
     
   \[图片省略\]IMG\_20261124\_1921471451920×2753 871 KB

2. **发言者 2**（回复第 1 条）：I always love seeing your family crafts. These are darling.

3. **发言者 1**（回复第 2 条）：Thank you\!

4. **发言者 3**（回复第 1 条）：These are adorable\!  I bet the recipients will love receiving a hand-painted card.

5. **发言者 1**（回复第 4 条）：Thanks\! They were fun to make.

6. **发言者 4**（回复第 1 条）：They’re all so charming\! I’m sure the recipients are going to be delighted when they receive them.

7. **发言者 5**（回复第 1 条）：So cute\!\!\! And what a gift a hand painted card is\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Drawing  
     
   \[图片省略\]Untitled1080×1820 1.48 MB  
     
   mixed média  
     
       
     
   Music by Viacheslav Starostin from Pixabay

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Sinterl 4 persistent LLM engine in Rust \(3.1x mlx-lm on Qwen4\)

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Calibre-Web Automated won't convert books; missing binaries  
     
   What app is this about, and its version: Calibre-Web Automated, 4.0.8~ynh4  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I have CWA set up to sync to my kobo e-reader. When I attempt to sync books, they show up on my kobo, but I can’t download them. The process starts and then fails.  
     
   The Tasks in CWA show that it is trying to convert the books from EPUB to KEPUB, but the task fails. The error message says “unsupported operand type\(s\) for \+: ‘NoneType’ and ‘str’”. I have tried initiating the conversion from the book page and I get the same error message.  
     
   I have been using this setup for about a year with no issues until now. I don’t know what is missing or how to add it.  
     
   Share relevant logs or error messages  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   hastebin

2. **发言者 2**（引用未收录发言）：Oh okay it could be my fault /o\\  
     
   I’ve adapted the package to follow more closely the standard  practices, but it doesn’t extract the Calibre sources correctly anymore.  
     
   I’ll have a look soon.

3. **发言者 3**（引用未收录发言）：Err yes, typo in the command, I’ve edited my previous message to add app into it.

4. **发言者 3**（引用未收录发言）：Great, thank you for the feedback.  
     
   Would you have followed a specific tutorial to set your NFS mount, maybe in a Yunohost place - docs, forum, etc. ?

5. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 3:  
     
   Would you have followed a specific tutorial to set your NFS mount, maybe in a Yunohost place - docs, forum, etc. ?  
     
   I set it up a while ago, so I don’t remember the details. I think I used LXD Dashboard.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：from paper to screen: HarfBuzz and the shaping of digital text

2. **发言者 2**（回复第 1 条）：Relatedly a \[wonderful write-up about HarfBuzz with interactive demos,\]\(\[链接隐去\] also \[discussed here\]\(\[链接隐去\]

3. **发言者 3**（回复第 1 条）：Here is the video: \[链接隐去\]

### 讨论 28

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

4. **发言者 4**（回复第 1 条）：離婚

5. **发言者 5**（回复第 1 条）：斷、捨、離

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Uncle Ebenezer  
     
   Sadly both Sir Michael Caine and Sir Patrick Stewart have died in recent days . Both noted for their portrayals of Ebenezer Scrooge. I was lucky enough to see Sir Patrick do his Christmas Carol at The Old Vic  
     
   We now have a new Johnny Depp film which I thought was very competent \(what I was able to see of it\). Whoever thought Rupert Grint could act ?  
     
   Ebenezer Scrooge has been played by a wide range of actors - and suitable for this time of year - there has been the occasional turkey \(Jim Carey\). Even Donald Duck .  
     
   If my memory serves me well he was actually based on a real life character- an MP …  
     
   Does anybody have any thoughts on who would make a really good Scrooge ? \(I could see David Tennant as Scrooge and Michael Sheen as Bob Cratchit\)

2. **发言者 2**（回复第 1 条）：I always liked Scrooge McDuck……  
     
   \[图片省略\]IMG\_0682474×438 32.7 KB  
     
   ATB, J

3. **发言者 3**（回复第 1 条）：\[图片省略\]IMG\_12561200×1599 177 KB  
     
   Alastair Sim.  
     
   :\+1:

4. **发言者 4**（回复第 2 条）：Another Donald perhaps when he finishes in his current post?

5. **发言者 5**（回复第 1 条）：\[图片省略\]image251×396 16 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]IMG\_2791650×495 255 KB  
     
   Richard West, or known as Mr C a collaborator of The Shamen.  
     
   “Es are good, Es are good. He’s Ebenezer Goode”

7. **发言者 7**（回复第 1 条）：naughty naughty very very naughty.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：这几天我发现大家满天的找 ccmax 渠道，而我们之前备的号够足，claude code max 绝对的官方渠道，零注纯血，缓存打满 99，我们的用户用过的没有说不好的，价格源头倍率 1.5，支持 fb5.5。  
     
   ccmax 最稳定的渠道中转站 \[链接隐去\] 欢迎各位大佬来测试，回复送测试额度。

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Requiring help Don’t understand the 41/2 mm  part totally lost.  
     
   \[图片省略\]image1920×2560 690 KB

2. **发言者 2**（回复第 1 条）：What I see is that it’s telling you to change to a different needle size.  Does this follow rib?  Rib is often knit on smaller needles than those used for the main project knitting.

3. **发言者 3**（回复第 1 条）：After rib you change to 4.5 mm needles and proceed as you did on the xx size of the back, incorporating increases.  Is this a sleeve or a front?

4. **发言者 1**（回复第 3 条）：\[图片省略\]Image\_261129\_152520.jpeg3024×4032 3.41 MB

5. **发言者 4**（回复第 4 条）：Very good-looking sweater. Are you ok now or was there a different question? We don’t have a quota for questions so you can always ask again.

6. **发言者 1**（回复第 5 条）：Still not sure what to do with sleeve  
     
   New to knitting

7. **发言者 3**（回复第 6 条）：How is the body pattern described for the back?

8. **发言者 4**（回复第 6 条）：Which size are you making, first, second, third, etc?

9. **发言者 1**（回复第 8 条）：Doing first size

10. **发言者 1**（引用未收录发言）：Thank you so much for your help.  
     
   Makes sense now.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Anyone with Ricoh GR I or II want a GW-3 wide angle lens? \(I'm in UK\)  
     
   I have a Ricoh GW-3 wide angle conversion lens, along with the official Ricoh GH-3 adapter that works with the Ricoh GR I or II only. I was considering selling it to MPB \(my GRII went missing and I confirmed that the lens doesn’t work well on the GRIII that I replaced it with\) but they only offer £29 pounds for the lens \(they sell them, without the necessary GH-3 adapter, for £79\). So if anyone relatively close by needs one, I could pass it on for free as it’s just gathering dust. Boxed and in pretty much mint condition. I’m in the UK. Postage to Europe and the US looks like around £10 via DPD, about £4 via Royal Mail in UK. It’s a bit niche but just in case it’s of interest. According to the web it also works ok without the adapter on the Sigma DP1 Merrill but I’ve never tried that.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How does one make sense of Arduino 某社区 feed? \(not Discourse\)  
     
   In the six hours of Forum outage \(starting 14 hours ago, ending 8 hours ago\), I tried using Arduino's 某社区 server.  How does one read the flow or subject, question and answer?  It seems to me like a chat room with all the correspondence pouring into one feed.  Thank you.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：应朋友邀请，替他在某社区代写一串科普  
     
   首先说明，本人玩的外设不算特别多，同时现在竞技的热情也衰退了，更多关注办公  
     
   \( -д-\)哪里不对还请海涵  
     
   鼠标浩瀚，苍茫大地，谁主沉浮……  
     
   \(´ﾟДﾟ\`\)是小白的声音！  
     
   &gt;大佬，我想买一个屌炸酷炫的牛逼鼠标，可以推荐吗？！  
     
   &gt;\( \`д´\)罗Og502！习武之人！  
     
   &gt;炼狱蝰蛇有线！经久耐用！  
     
   &gt;g304！干电池就是正义！  
     
   &gt;十几块买一堆，用坏了也不心疼！  
     
   &gt;双飞燕，达尔优……  
     
   然而事情真的如此简单吗……  
     
   \(´・ω・\`\)

2. **发言者 2**：jmjp！ﾟ∀ﾟ\)σ我真的需要这个

3. **发言者 3**：jmjp

4. **发言者 4**：主播主播（串台了不好意思，还有g3mpro这样双微动切换的静音鼠标吗\( ﾟ∀ﾟ\)  
     
   特喜欢这个设计，还买了达尔优ufo，不过两个的静音微动寿命都好短还不支持热拔插，没用一年就失灵了  
     
   jp

5. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   这个我还真就只知道漫步者的这个\( ﾟ∀。\)，做光微动和机械微动切换的和做电磁微动和其它微动切换的比较多，但是静音切换的我是真不知道  
     
   不过最近有一个千机伞2，它的上盖是可以免卸螺丝方便拆卸的，有微动热插拔，可能能勉强平替吧（可能  
     
   如果要买的话不要买贵了，90多的常价不值，pdd刷刷券可以70拿下，可能可以更低

6. **发言者 5**：popo有便宜好用的鼠标推荐吗\| ω・´\)

7. **发言者 6**（回复第 6 条）：\[引用第 6 条\]  
     
   肥自用一个蜻蜓r1 se 长续航版，挺不错的百元轻鼠标

8. **发言者 7**：微动从来没有成为我换鼠标的第一原因\( ﾟ∀。\)都是用久了鼠标指针在屏幕上乱跳，我手画的是直线，但指针会东闪一下西闪一下，也未必能移动到我想要的地方  
     
   popo，这种一般是什么问题

9. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   用久了才发现跳的话，很大可能的原因是鼠标是可见光传感器的，可以试着拿棉签擦一下底部传感器，以及用鼠标垫，原理后面可能会讲\(=ﾟωﾟ\)=

10. **发言者 8**：jmjp，爱看

11. **发言者 9**：jmjp

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Feeling Ducky  
     
   I have a crafty advent calendar this year from Art By Marlene. I like her quirky style. Day 1 brought a super cute Christmas duck stamp set. Which has to be one of the most original Christmas sets I’ve acquired this year.  
     
   \[图片省略\]PSX\_20261203\_085954\_17963100608001920×2473 837 KB  
     
   The card design was inspired by a card from Donna Lewis as part of the Case Me A Christmas Card blog hop.  
     
   I used a vellum overlay, a repeating pattern with pops of color, and a raised full color focal image but also added ink stained edges and some bling. I love it. The sentiment is heat embossed.

2. **发言者 2**（回复第 1 条）：This is really cute\!  I wondered how the duck stamps could be used when you first posted them, and I love what you did with them.

3. **发言者 3**（回复第 1 条）：This is so cute\! You really made the stamp images your own with that overlay and your coloring.

4. **发言者 1**（回复第 1 条）：Thanks, 发言者 2 &amp; 发言者 3\!

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Edit and sign PDFs in the browser without uploading them

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cron Daemon error \('Inappropriate ioctl for device...'\)  
     
   What type of hardware are you using: Other\(?\)  
     
   What YunoHost version are you running: 12.1.43 \(stable\)  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: No  
     
   Describe your issue  
   For about a month now, I have been getting this error message from the automatic Diagnosis that runs twice a day, and I don’t understand what it is, what’s causing it or how to fix it.  
     
   This is what I get in the emails I receive to my admin account:  
     
   Subject: Cron &lt;root@ \[domain\] &gt; test -x /usr/sbin/anacron \|\| \{ cd / &amp;&amp; run-parts --report /etc/cron.daily; \}  
   Date: Mon, 23 Nov 2026 06:25:46 \+0000 \(GMT\)  
     
   /etc/cron.daily/node\_update:  
   stty: 'standard input': Inappropriate ioctl for device  
   'unknown': I need something more specific.  
   stty: 'standard input': Inappropriate ioctl for device  
   ln: /opt/node\_n/n/versions/node/: cannot overwrite directory  
   run-parts: /etc/cron.daily/node\_update exited with return code 1  
     
   It doesn’t seem to be a fatal error, but just irritating that it keeps coming up.  
     
   Share relevant logs or error messages  
   See above

2. **发言者 2**（回复第 1 条）：This looks to be an error from helpers v1 for app packaging.  
     
   To see which app is causing it  
     
   grep -rl "node\_update" /etc/yunohost/apps/\*/scripts/  
     
   To fix try the following in root:  
     
   rm /etc/cron.daily/node\_update  
   rm -f /opt/node\_n/node\_update.sh /opt/node\_n/node\_update.log

3. **发言者 2**（引用未收录发言）：It’s from an app you installed using the ynh\_cron\_upgrade\_node helper from v1 packaging. It’s a stale file and shouldn’t be regenerating after removal.

4. **发言者 1**（回复第 1 条）：I deleted those files and haven’t had the error message occur since. :slight\_smile: Thank you.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wax: A User-Friendly Syntax for WebAssembly

2. **发言者 2**（回复第 1 条）：Other than the more rust-like syntax, what would cause one to use this over \[AssemblyScript\]\(\[链接隐去\]

3. **发言者 3**（回复第 1 条）：This looks delightful\! Bravo team\! I hope to find some time to play with this in future.

4. **发言者 4**（回复第 1 条）：Really cool.   
     
   I’m wondering if wit \(wasm interface types\) could be part of this? You’d start to get towards a higher level language where you can define types, link programs &amp; libraries, and it still transforms bidirectionally with the underlying wasm modules.  
     
   Personally I think that could be quite useful\!

5. **发言者 5**（引用未收录发言）：I'd love an ML-y syntax as well, because OCaml is delightful, but the rest of your argument reads odd to me. Semicolon noise? This just seems like "Rust, but slightly different". The only part that reads like noise to me is the \`&amp;?\` stuff, but I'm sure it's something you get used to.

6. **发言者 6**（回复第 5 条）：This assume the user knows &amp; finds Rust pleasant. I’m not in this camp 🤷, &amp; it’s a bit odd me given its maker.

7. **发言者 5**（回复第 6 条）：WAT on the other hand assumes the user knows and finds Lisp pleasant and if we had to guess which camp is bigger, I wouldn't be betting on the Lisp fans.  
     
   That being said, I'm not trying to yuck your yum, I just think it's pretty clear why they picked a C-ish syntax. Programming as a whole is overwhelmingly Algol-shaped.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 友達聯電這麼好進嗎  
     
   \[链接隐去\]  
   學歷用騙的就可以進去了  
   會成功的人就是這樣吧 肯吃苦  
   八歲就開始工作了

2. **发言者 2**（回复第 1 条）：面板變慘業了 聯電聽裡面的人說也

3. **发言者 2**（回复第 1 条）：公務員化了

4. **发言者 3**（回复第 1 条）：去連結旁邊看留言比較有趣

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which Focal Speakers  
     
   Which Focal speakers would be a good match for the 350 series?

2. **发言者 1**（引用未收录发言）：I have the 350 series at home on demo at the moment, with a pair of Kanta 2s. The Kanta 2 sounds good, but I think I could do a lot better.

3. **发言者 1**（引用未收录发言）：Yes, I do mean the NAP350, and if I can find a nice pair of ex-dem or secondhand speakers, I would go for them. From what I’ve read in a few reviews, the Focal Sopra NO 3 sounds like a strong contender.

4. **发言者 1**（引用未收录发言）：I recently attended a demo event with the 350 series and the Kanta 3. Which I now have in my home on demo. I like the sound of the Kanta 3, so I assume the Sopra NO 3 will have the same sound signature but sound better and be better suited to the 350 series.

5. **发言者 1**（引用未收录发言）：I have maximised my sources and components, and I am happy with the results. Upgrading my speakers is the next hurdle. I take your point, though; I would need to hear the speakers in my home before I make my final choice.

6. **发言者 1**（引用未收录发言）：Thanks, that information will come in handy, and it’s interesting to know they sound nothing like the Kanta 2. I take it you preferred the Sopras?

7. **发言者 1**（引用未收录发言）：That begs the question: why do they always use the Kanta 2 with their demos?

8. **发言者 2**（回复第 1 条）：Sopra No 1’s, Diablo Evo 1’s……?  
     
   Just a thought.  
     
   ATB, J

9. **发言者 3**（回复第 7 条）：\[图片省略\] 发言者 1:  
     
   That begs the question: why do they always use the Kanta 2 with their demos?  
     
   As far as i know, they don’t always use Kanta 2’s. It’s that they did on the the forum visit that i was on last year.

10. **发言者 1**（引用未收录发言）：Yes, I will definitely listen to them at home before I buy. I won’t rush into a quick decision; I will take my time to make sure I get it right. They are too expensive to get it wrong. Which speakers do you have?

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any reason to not give colors to textures through tints and shaders?  
     
   For my game, I think it would be very convenient if I make most of my textures monochrome and tint the objects using them in the editor, or make them with placeholder hues that I can replace through a shader.  
     
   It would save me the time and work to make multiple versions of textures with different colors, and there would be significantly fewer texture files in total, and fewer textures needed to be loaded at the same time.  
     
   But are there any expected performance issues from having almost every surface in an environment being colored like this, instead of having the hue value in the texture file?

2. **发言者 2**（回复第 1 条）：Would you be using a shader at all if you didn’t do it this way? Adding a custom shader over the standard material means more customization and, depending on how the shader is written, you have more caching for the final shader data to deal with

3. **发言者 3**（回复第 1 条）：If you can also reuse the material then it’s an all around win. I prefer to use white textures for the same reason, usually the albedo color property is enough, and any shaders I make end up with a similar modulate uniform. The only potential downside is more shader compilations but I don’t think it would result in more than an average 3D game.

4. **发言者 1**（回复第 1 条）：So far, the only two shaders I have planned are color adjustments for clothing textures, and to smoothly blend between different sky colors and have clouds and stars fade in an out.  
     
   That’s very few shaders. But I am wondering how big the impact might get when all the NPCs, buildings, buildings, and maybe also plants in view have to be shader modified at all times.

5. **发言者 4**（引用未收录发言）：Is this the kind of thing you looking for?  
     
       
         \[图片省略\]  
     
         Godot Shaders  
       
     
       
       \[图片省略\]  
     
   Godot 4.x Color Swap for 3D Mesh Models - Godot Shaders  
     
     This has nine built in sections for swapping colors on...  
     
       
       Est. reading time: 1 minute

### 讨论 42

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

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[图片省略\]  
   所以在未来，如何及时发现这种低级但隐蔽的程序错位。  
   国内也有类似情形，你在岗位招聘中会遇到专业代码（类似：J11010，J11011）  
   例如一个通讯岗位要求，计算机专业的来做通讯工作，招聘时岗位设置成专业需要计算机专业，这个是一个大类，假定叫 J11010，你学的专业是 J11010，获得证书等级是 J11011——软硬件通讯，是计算机通讯大类下的某一个细目专业.  
   在筛选中，你会遭遇到学历专业对口，但是等级证书不对口，导致入职遭遇各种阻碍。  
   这真实是程序化正义后，纠错和灵活核反而失效了，无人关注。  
   ps：我不是计算机专业的，所以上边的比方我可能打的不太符合诸位的现实认知，只要我表意大伙可以明白即可。

2. **发言者 2**：如果是他描述的这个问题，纯粹是他们的简历平台，或者说是招聘平台垃圾而已。

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Use Cases for Saturation Curve \[dtorg blogpost\]  
     
   I’d like to cook up a blog post for \[链接隐去\] on how to put the new saturation curve module to use. For that I’d like to gather a few examples and use cases.  
     
   I found it quite effective at is making foliage glow in shots of landscapes. Raising the right part of the briliance curve makes leaves and blooms glow, similarily to how leaves backlit by a low sitting sun looks to my eyes.  
     
   If some of you guys found neat use-cases and would like to contribute to the blog post I’d be happy if you could maybe post a photo with and without the saturation curve applied, a personal comment and a screenshot of how you set up saturation curve \(all to be used in the blogpost\).  
     
   For me to be able to use the images you could include a license similar to the one we use in the playraw category: This files is licensed \[Creative Commons, By-Attribution, NonCommercial\]\(\[链接隐去\]  
     
   \[某参与者\] 发言者 2 :slight\_smile: ?

2. **发言者 1**（引用未收录发言）：Thanks Andrew, I’ve actually been looking at your blog post in the last two days as I am thinking about putting an official “getting started” guide in the docs.

3. **发言者 2**（回复第 1 条）：Contrast based on the saturation range:  
     
   \[图片省略\]image2530×1258 683 KB  
     
   DSC\_9034\_01.NEF.xmp \(11,2 KB\)  
     
   DSC\_9034.NEF \(26,0 MB\)  
     
   This files is licensed Creative Commons, By-Attribution, NonCommercial.

4. **发言者 3**（回复第 3 条）：Seems to have some weird artifacts…  
     
   \[图片省略\]image512×308 33.6 KB  
     
   :wink:

5. **发言者 2**（回复第 4 条）：No, that’s the pollen from the center, and I didn’t turn on any noise reduction.

6. **发言者 3**（回复第 5 条）：I was trying to make a joke about the “working…” pop-up.  
     
   It was not a very good joke. Sorry\!

7. **发言者 1**（回复第 5 条）：发言者 3 is probanly referring to the “working…” :slight\_smile:  
     
   Edit: 发言者 3 was faster.  
     
   \[图片省略\] 发言者 3:  
     
   It was not a very good joke. Sorry\!  
     
   I thought it was.

8. **发言者 2**（回复第 6 条）：Oh, I didn’t even notice that. Rose always does that. She just wanted to be left alone. :upside\_down\_face:

9. **发言者 4**（回复第 3 条）：Ha, I still have some Poppy pictures that would benefit greatly here\!

10. **发言者 2**（回复第 9 条）：Well, since we’re on the subject…  
     
   \[图片省略\]image2534×818 334 KB

11. **发言者 5**（回复第 10 条）：Thanks for the demos Boris as this is one module I am yet to embrace. That is my bad but at least your edits show what can be achieved.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ﾟ∀。\)77怕技术版没人故发老中医，想问现在是没办法自己碎饼了吗？用户系统里面好像没有看到这样的功能  
     
   jp

2. **发言者 1**：jp

3. **发言者 1**：jp

4. **发言者 1**：jp

5. **发言者 2**：能碎，电脑开网页或者手机浏览器开电脑模式

6. **发言者 3**：把手机横过来\( ﾟ∀。\)σ

7. **发言者 2**（回复第 5 条）：\[引用第 5 条\]  
     
   饼干管理，饼干列表，每个饼干后面有删除

8. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   \[引用第 5 条\]  
     
   感谢肥哥们\(\*ﾟ∇ﾟ\)  
     
   献上jp

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crocheted Scarf With Band  
     
   I got this pattern from a one-skein wonder book. I wasn’t sure how I felt about the band when I first read the pattern but in the end I liked how it looked.  
     
   \[图片省略\]image1920×2700 1.63 MB  
     
   \[图片省略\]image1920×2704 1.27 MB

2. **发言者 2**（回复第 1 条）：It’s so gorgeous\!

3. **发言者 3**（回复第 1 条）：Very pretty\!

4. **发言者 1**（回复第 1 条）：Thank you 发言者 2 and 发言者 3\! I hope my friend likes it.

5. **发言者 4**（回复第 1 条）：What a great color\! It looks Lacey and feminine.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：女生唇彩  
     
   天冷了  
   嘴唇容易乾裂  
   除了塗護唇膏  
   還想帶點色彩  
     
   喜歡偏自然的唇彩  
   女孩們的嘴  
   都如何上色  
     
   看到小巧又性感的唇  
   我是女生都好想親呢

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Upnp servers not appearing  
     
   Hi.  
     
   I have searched on the forum for an answer but I have been unsuccessful.  
     
   When I select my NDS in the app and then select the Upnp icon neither my minimserver or my QNAP NAS music server appear. My Atom, TV and AV receiver appear.  
     
   I have checked/done the following. Not necessarily in this order.  
     
   Checked that NAS is running.  
     
   Stopped the app.Restarted.  
     
   Switched phone off and back on.  
     
   Cleared the app cache.  
     
   Restarted phone.  
     
   I can select the QNAP music server via the green screen on the NDS.  
     
   Neither my Atom or QB1 can ’ see’ the two Upnp music servers on my NAS.  
     
   All devices are on the same wired network, phone is wifi.  
     
   It all worked before.  
     
   How do I get the two Upnp music servers on my NAS to reappear in the app?  
     
   Thank you.

2. **发言者 2**（回复第 1 条）：Try going into the Qnap and stopping and restarting the servers. If that doesn’t work, try rebooting the Qnap. That’s how I’ve fixed this issue in the past.

3. **发言者 3**（回复第 1 条）：The first thing I’d try is a router restart. If that doesn’t work, do it again, but first switch off your phone, NAS and streamers. Then restart the router, NAS, streamers and phone, in that order.

4. **发言者 4**（回复第 1 条）：Are you sure Minim is actually running?  It could be worth going into your NAS web interface, opening Control Panel, locating the MinimServer app and clicking “start”.  I had to do this recently after a software update.  
     
   Roger

5. **发言者 1**（回复第 1 条）：Thank you to everybody for their suggestions.  
     
   I logged into the QNAP NAS and the Minimserver and the QNAP where both running.  
     
   I stopped both and restarted them and now the Minimserver appears in the app but not the QNAP server: I am not fussed by the QNAP server not appearing.

<!-- samples:end -->

