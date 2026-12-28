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

<!-- intake-request:intake-470f8cddfe6749ea81d8e1f6b7be4fe1 -->
<!-- samples:start -->

采集时间：2026-12-29 00:58:58（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hello everyone\!  
     
   I am new here and happy to have found this community. I am interested in learning more about knitting, different stitching techniques, and creative patterns.  
     
   I would love to hear your recommendations for simple knitting projects and useful tips for beginners.  
     
   Looking forward to learning from everyone and being part of this friendly community.  
     
   Happy knitting\!

2. **发言者 2**（回复第 1 条）：Hello  
     
   What have you made so far?  
     
   I agree that making something you want is a great motivator.  
     
   Practising on swatches or dish cloths is also very useful for any project.  
     
   You can ask about any pattern you want to make.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：来源：\[链接隐去\]  
   仔细读了下，苹果自己的固件就搞错了，使用耳机会触发检查更新，下载更新包，而实际不需要更新，包就一直留着。下次用继续下载一遍。  
   目前看无解啊。近期不敢用 airpods pro3 了。

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stacking order again  
     
   With only one NPX300 that feeds the 332 is the best stacking order the NPX at the bottom, then the 332 above it and the 333 on top?  
     
   The manual of the 333 says to place it above the 332 but with the NPX and the Burndy’s a bit more height would be welcome.  
     
   Opinions on this?

2. **发言者 2**（回复第 1 条）：Of course the answer is try it and see, but of course that is no help, and not easily done when you have to switch all this gear around multiple times, and makes sense to gain other peoples experience/knowledge  
     
   I can’t give you an answer, but the New Classic boxes are supposed to be better at preventing interference, so will hopefully matter less than previous Naim gear.

3. **发言者 3**（回复第 1 条）：My dealer’s tech placed the 333 on top. Then the 332.  I have two NPX300 power supplies on the bottom shelf of each rack. I have left it as the tech installed it.

4. **发言者 4**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Remember to give your burndies a good massage, but make sure they remain flaccid\!  
     
   发言者 4 one for you methinks..  
     
   \[图片省略\]IMG\_5476202×212 17 KB

5. **发言者 5**（回复第 1 条）：My stacking order is  
     
   LP12  
     
   333  
     
   332  
     
   NC250  
     
   NPX300  
     
   NPX300  
     
   On a full-size Quadraspire rack.  
     
   To the right is a shorter half-size Quadraspire rack  
     
   NVC TT  
     
   Long legs  
     
   NVC NPX  
     
   Spare shelf  
     
   This arrangement put the NPX 300s next to the NPX TT  
     
   Mains blocks are under and behind the right-hand half-size rack.  
     
   This arrangement was worked out with my dealer.

6. **发言者 1**（回复第 1 条）：Thanks, then I guess I’ll just keep it as it is. That burndy is just such a pain in the ass to handle

7. **发言者 6**（回复第 1 条）：For last 6 months I had 332 on top 333 middle and 300 bottom powering 332.  This week I swopped 333 to top and 332 to middle with 300 powering the 333.  Talk about an upgrade. Seriously impressed even the 332 headphone has improved. It’s like being in the venue on live recordings

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：youre telling me a QR coded this?  
     
   By \[某参与者\]

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can't log in to AdGuard since installation  
     
   What app is this about, and its version: AdGuard Home, v1.0.0~ynh1  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Since I installed AdGuard, I cannot login to the account. I put in the same login as my yunohost account that I am using, but it says invalid username and password, with a blocked message at the bottom right of the screen.  
     
   Share relevant logs or error messages  
   The pop-up says "control/login \| auth: blocked for 14m57.724562619s \(this number changes every time I try to log in\) \| 429 \(this number is the same every time\)

2. **发言者 2**（回复第 1 条）：Hello 发言者 1 Try upgrading from this branch and let us know  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

3. **发言者 1**（回复第 2 条）：Hey 发言者 2  
     
   Thanks for responding\! I am very new to self-hosting and github. Can you tell me the exact steps I should be doing on github?

4. **发言者 2**（引用未收录发言）：You can open an issue in addition to this post if you want.  
     
   What I suggest is running the command above in your server terminal.

5. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 2:  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b  
     
   oh okay. I tried that and it said “yunohost: command not found”

6. **发言者 2**（回复第 5 条）：In your yunohost server terminal ?  
     
   Try with sudo yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

7. **发言者 2**（回复第 6 条）：yunohost server terminal = through screen\+keyboard connected to your Rpi or through ssh from your computer \(open a terminal and type ssh your\_admin\_user\[某参与者\] or ssh your\_admin\_user\[某参与者\]\)

8. **发言者 2**（回复第 7 条）：If you cannot access a terminal, remove the current adguard app \(I guess you could not use it yet?\) and install from \[链接隐去\] adding this url in the field ‘URL’ at yunohost web admin &gt; apps &gt; catalog

9. **发言者 1**（回复第 7 条）：Okay so I wasn’t in the yunohost serrver terminal lol.. But I did get on the server terminal and added the sudo..it said it upgrade complete. Now when I login, the auth blocked message doesn’t appear, but it just clears out my log in info and does nothing

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Solstice tarte tatin  
     
   Forgot to post this delicious dessert. I don’t usually love cooked fruit but the trick to tatin is dehydrating the apple chunks for a couple hours first to draw out excess moisture. It makes for a very nice caramelized finish.  
     
   I made it twice, once with puff pastry &amp; again with a pre-made pie shell. The shell is too delicate imo, once you flip it over it just gets crushed. \[图片省略\]IMG\_16011363×960 269 KB  
     
   And some other solstice kitchen offerings, oranges to welcome the return of the Sun\!  
     
   &amp; who doesn’t love cookies?  
     
   \[图片省略\]IMG\_15791512×2016 442 KB  
     
   \[图片省略\]IMG\_15592016×1512 493 KB

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Meta: Pedestrian Mapping - Complex Intersections, Crossings, and Sidewalks \[Italy\]  
     
   Project \#walkaboutitaly  
     
   Dear Italy OSM Community,  
     
   My team is organizing mapping efforts across Italy to support pedestrian navigation. Our project supports mapping sidewalks, crossings, and complex intersections. Work related to this project will use \#walkaboutitaly.  
     
   We welcome community feedback and local mapping guidance. Please feel free to reach out to me directly here in this thread or on OSM \(发言者 1\).  
     
   Thank you so much\!  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Organised Editing/Activities/Meta/Pedestrian Mapping/Italy - OpenStreetMap Wiki  
     
       
     
       
         
         
       
     
       
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Organised Editing/Activities - OpenStreetMap Wiki

### 讨论 8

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

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hilfe?\!?  
     
   Hallöchen, Its Bean a While.  
     
   Kurze Frage, ich habe am 17.12 etwas im RBTV Shop bestellt. Dort stand die Sachen sind Vorrätig, nun steht es allerdings immer noch nur auf „Bestätigt“ und es passiert nichts weiter. Bezahlt ist die Bestellung ebenfalls direkt am 17. Das ist leider sehr ärgerlich da es eigentlich morgen nachträglich als Weihnachtsgeschenk verschenkt werden sollte.  
     
   An wen kann ich mich nun wenden, die Bohnen? Oder shopify? um zu fragen wie es denn jetzt ausschaut und wie der Stand der Lage ist.  
     
   LG  
     
   Davio

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I made a game where you surf hills by stacking verb endings  
     
   Hey everyone\! I help build 发言者 1, and I made a silly conjugation game called Norinori. You’re a rice ball surfing on a sheet of nori. When a hill throws you into the air, you stack endings onto a verb, and you need to land on a finished word or you wobble.  
     
   One jump can go like this:  
     
   笑わせ  
     
   笑わせて  
     
   笑わせてみ  
     
   笑わせてみたかった \(I wanted to try making them laugh\)  
     
   On 某社区 you’d meet those as separate grammar points. Here you’re stacking them while the ground comes up at you.  
     
   If you want to drill one specific form, Kaijugation is the better pick. This is more for messing around after your reviews.  
     
   It’s free in the browser, on phone or computer, no account: \[链接隐去\]  
     
   Normal rides start with a few endings and add more as you land words. “Today’s hills” has all of them from the start, and everyone gets the same ride.  
     
   The voices are synthesized. If it builds a word that sounds off to you, please tell me. And what’s the longest one you landed?

2. **发言者 1**（回复第 1 条）：Here is mine for the day :slight\_smile:  
     
   \[图片省略\]norinori-2026-12-231080×1350 112 KB

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：能成为这种机枪射手一定很幸福吧

2. **发言者 2**：Bog来了你们先聊

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   别猎了我某社区看的

4. **发言者 3**：🍿\(\`ヮ´ \)

5. **发言者 2**（回复第 3 条）：\[引用第 3 条\]  
     
   雷霆大水印不赖

6. **发言者 4**：求求你不要

7. **发言者 5**：机枪豌豆射手还是好豌豆吗

8. **发言者 6**：Dog来了你们先聊

9. **发言者 7**（回复第 8 条）：\[引用第 8 条\]

10. **发言者 8**：Cat来了你们先聊

11. **发言者 9**：我来了跟我聊

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Male and Female Anatomy Character Sculpts  
     
   I’ve been learning anatomy and character sculpting from \[某参与者\] Here’s the anatomy practice I’ve been doing:  
     
   \[图片省略\]Thumbnail3413×1920 776 KB  
     
   \[图片省略\]Female 333413×1920 2.22 MB  
     
   \[图片省略\]Female 343413×1920 1.85 MB  
     
   \[图片省略\]Female 353413×1920 2.01 MB  
     
   \[图片省略\]Female 363413×1920 2.37 MB  
     
   \[图片省略\]Male 383413×1920 1.95 MB  
     
   \[图片省略\]Male 393413×1920 2.45 MB  
     
   \[图片省略\]Male 403413×1920 2.04 MB  
     
   \[图片省略\]Male 413413×1920 2.27 MB

2. **发言者 2**（回复第 1 条）：great work \!

3. **发言者 3**（回复第 1 条）：Great work, particularly on all the organic muscle flow and fine face details\!:paintbrush:  
     
   I also Iike how you can see the tension on the skin around the bones too\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: A flight simulator in the browser with agent support  
     
   Hi HN\!i'm an aviation geek, but MSFS unfortunately doesn't run on my machine, so I made a lite-version of it in the browser :\)functional MCAS, TCAS, live flight tracking and weather, autopilot and alarm systems and flying challenges if you're up for itI have a good feeling about the look of the planes and interiors, the physics, plane handling and terrain generation. Lots of preset cities that look quite good, with elevation across the globe consistent with real-world data and 3d buildings, and any airport you could land and depart from irl, you can use here.the stack is plain JavaScript, three.js and WebGL.if you wanna go crazy you can connect an agent to it via mcp and challenge it to a race :D you'd be surprised how good some models are at flying.been working on this for about 5 weeks and could really use some feedback, especially if you fly for real. have fun and let me know what you think\!

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]  
     
   类似 niri 风格的会话管理分组模式. 很轻量, 没有重绘层. session 选择器不内置, 可以用 \[fzf\]\(\[链接隐去\] 来实现, 效果:  
     
   \[图片省略\]  
     
   之前的工作流一直是本地终端 \(kitty\) ssh 到开发机 然后 tmux. 但是 tmux 的重绘层一直给我带来困扰, 有各种兼容性问题. 并且对我来说有些功能太多了. 见 zmx 作者的文章: \[you might not need tmux\]\(\[链接隐去\] 我希望终端会话管理器里的使用体验就跟本地原生终端一样.  
     
   然后我就换成 zmx 了, 其实很好用, 但是 session 多起来切换啥的不太丝滑, 比如不在 shell prompt 里就得先 detach 再切换. 于是就想自己写一个. 具体心路历程见我的 blog: \[building my own session manager\]\(\[链接隐去\]  
     
   按键延迟, 吞吐量, 内存 / CPU 占用都优于 zmx, tmux.  
     
   核心代码 4k loC. libghostty-vt 维护终端状态. Sans-IO. 虽然不知道这些特点是否还有人在意了.

2. **发言者 2**：看起来不错，比 rex 有啥优势？

3. **发言者 1**：发言者 2   
     
   \[链接隐去\]  
     
   其实在我 blog 里写了.  
     
   我个人也很喜欢 rex. 不过 rex 融合了 terminal 和 muxer 的功能, 如果要比较的话, 应该是 rex vs 别的终端软件 \+ rmx. rex 作为终端的部分, 我个人觉得不如 kitty 等. 但确实是很优秀的一款产品.

4. **发言者 2**：了解，现在用的更多的确实是用 rex 从移动设备直连回 server 的功能，然后里面继续用 tmux，他自己的 session 管理用的反倒比较少，之后去试试 rmx

5. **发言者 1**：发言者 2 里面继续 tmux 就把 rex 的核心设计给浪费了 hh, 他们团队自研一套协议为的就是没有服务端重绘, 在本地原生做 tabs, splits. 听起来你用到的功能 tailscale ssh 就足够了.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Finally got a Naim  
     
   Hello and and Merry Christmas to everyone, I have been an music and audio enthusiast for many years. Never did own a Naim amp evnthou I loved the sound and looks every time I met one. I have had many lovely Amps passing through. Also very expensive ones like Pass Labs and Gryphon. Bought this little giant Naim Nait 5i-2 and it is the most enjoyable off the bunch. I love it and the hole house agrees that it is the best sound we have had in the family house. I am sorry I did not buy a Naim before. It would have saved me a lot of energy. Naim is my absolute favorite sound and design.  
     
   \[图片省略\]11141920×866 190 KB

2. **发言者 2**（回复第 1 条）：A great amp. Welcome to Naim ownership and to the forum.

3. **发言者 3**（回复第 1 条）：Welcome and enjoy your time with Naim :slight\_smile:

4. **发言者 4**（回复第 1 条）：I started with that one, it was my first Naim too and the adventure lasted 10 years… then I had XS, 202/200 and 272/XPSDR/250 and 250 DR… each time the sound improves but it also depends on the speakers and the source.

5. **发言者 5**（回复第 1 条）：Welcome to the family, Jens\!:smiling\_face\_with\_sunglasses:

6. **发言者 6**（回复第 1 条）：Welcome to the club Jens\!  That’s a nice system. The Nait 5i-2 is a lovely amp.

7. **发言者 7**（回复第 6 条）：a lovely amplifier- enjoy it

8. **发言者 8**（回复第 1 条）：welcome to the forum - but be prepared for the forum keenness to spend your money on upgrades - just close your ears and sit back and enjoy the music - love your album display by the way

9. **发言者 9**（回复第 1 条）：Grats\! I had a Nait5i-2 for 15 years and it’s a great little amp.

10. **发言者 4**（回复第 1 条）：Personally, I love the P8 against the wall… :slight\_smile:

11. **发言者 10**（回复第 1 条）：Welcome Jen’s. Hope you’ve had a great Christmas with your new Naim.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Braccio plus plus  
     
   How can i prolong or increase the buffer size so that the Recording time can be extended,  
     
   I found that Statement in my documents:  
     
   The sample\_buf\[SAMPLE\_BUF\_SIZE\] buffer stores the robot positions.  
     
   It will be able to save 400 registers of the six angles of Braccio \+\+ joints.  
     
   The program as it is can only Store for about 20 seconds thanks for any suggestion.

2. **发言者 2**（回复第 1 条）：What different values have you tried?

3. **发言者 1**（回复第 2 条）：The main problem is, i have no idea how or where i can alter appropriate values/numbers

4. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   The sample\_buf\[SAMPLE\_BUF\_SIZE\] buffer stores the robot positions.  
     
   Begin by finding all the places "sample\_buf" is used in the program. Only one place will be exactly as the document says.  That is the one to change.

5. **发言者 1**（回复第 4 条）：Ok thanks shall try

6. **发言者 1**（引用未收录发言）：Very interesting, thanks

7. **发言者 1**（回复第 1 条）：In AppStae.cpp I changed the values from:  
     
   static int const SAMPLE\_BUF\_SIZE = 6\*200\*2 to  
     
   static int const SAMPLE\_BUF\_SIZE = 6\*800\*2; Ending with about 80 seconds to work with. Perfect.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：JSON Huang: an algorithm for parsing JSON on GPUs. Maps, monoids, and prefix scans

2. **发言者 2**（引用未收录发言）：Or what about \[链接隐去\] which not only has a GPU-powered parser, but also a compiler.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[freetar\] Self-hosted Ultimate Guitar tab search  
     
   Search and browse Ultimate Guitar tabs and chords through a lightweight, ad-free frontend, with tabs cached on your own server.  
     
   \[图片省略\]freetar900×438 54.4 KB  
     
   Catalog: YunoHost app store \| freetar  
     
   Package: GitHub - YunoHost-Apps/freetar\_ynh: freetar package for YunoHost · GitHub  
     
   Upstream: GitHub - kmille/freetar: freetar - an alternative frontend to \[链接隐去\] · GitHub

### 讨论 20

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

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：らしい VS らしく  
     
   Why is the answer らしくand not らしい  
     
   「カップルらしく映画を見に行こう！」  
     
   Like this sentence  
     
   やっと１０月らしい天気になったね。  
     
   Since they both seem to follow the same noun \+ らしい \+ noun pattern.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们，小肥在看到有人炫耀自己摆出价值几十万元的谷阵后内心生成了一丝疑惑。这种疑惑在小肥看到一些描述维多利亚时代贵族子女可怜底层人，但却不付出切实劳动后更加加深。  
     
   小肥在思考几天后，终于略有所悟地模糊清楚了是什么在困惑小肥。但却不知道应该如何让这个问题不再困惑阿肥。  
     
   小肥的问题是：一个人能够凭借家庭的余荫，轻易花费平常人几年的薪水来购买一件自己喜欢的物品、或者一次昂贵的旅行。其他大多数人却不可以，并且被教导是“嫉妒有钱人”“祖辈不努力”“自己不争气”。那么在这个人继承了父辈带来的福利时，他是否应该继承父辈的罪孽？或者说，一个人当下的幸福是否能够建立在上一代不义的基础上？并且把自己视作无辜？  
     
   小肥目前的思考结果是：一个人不能享受历史不公带来的优势，却把这种优势当作自己天然优越的证明。如果一个人取得的成果高度依赖于别人不具备的个人条件时，不应该将自己的优势作为个人功劳。并且这个人如果不想放弃自己的优渥条件，那么就算按照继承遗产时也要继承债务的原则去承担起自己祖先造过的孽。  
     
   但是阿肥觉得这个结论有些不对劲。和“像俄国末代沙皇的子女一样的，无辜既得利益者的孩子是否应该被杀”这个问题产生了bug。卡死了阿肥。  
     
   所以想上岛询问诸位肥哥有没有讨论过类似问题的著作和文章，以及诸位肥哥怎样看待这个问题和阿肥的结论  
     
   jp

2. **发言者 2**：问题和谷阵的关系是？

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Around Christmas  
     
   Here’s another one to keep the mood going. This time using Darktable.  
     
   \[图片省略\]20191201\_Clinge\_86051920×873 980 KB  
     
   20191201\_Clinge\_8605.ARW \(41.3 MB\)  
     
   20191201\_Clinge\_8605.ARW.xmp \(14.5 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：I think you two started to know one another quite well :slightly\_smiling\_face:

3. **发言者 3**（回复第 1 条）：\[图片省略\]20191201\_Clinge\_86052000×1383 639 KB  
     
   20191201\_Clinge\_8605.ARW.xmp \(28,8 KB\)

4. **发言者 2**（回复第 1 条）：\[图片省略\]20191201\_Clinge\_8605\_03200×2292 1.3 MB  
     
   20191201\_Clinge\_8605.ARW.xmp \(43.8 KB\)  
     
   or  
     
   \[图片省略\]20191201\_Clinge\_8605\_13200×2292 1.64 MB  
     
   20191201\_Clinge\_8605\_01.ARW.xmp \(43.8 KB\)

5. **发言者 4**（回复第 1 条）：FerrumPix and GIMP  
     
   \[图片省略\]20191201\_Clinge\_8605\_fx FerrumPix and GIMP13000×2002 960 KB

6. **发言者 5**（回复第 1 条）：Hey thanks for sharing… fun edit this one, lots of colour to play with.  
     
   RT 5.13, GHS pre-tone, then CIECAM colour appearance…  
     
   \[图片省略\]20191201\_Clinge\_86051618×1080 829 KB  
     
   20191201\_Clinge\_8605.jpg.out.pp3 \(19.2 KB\)

7. **发言者 1**（回复第 4 条）：It’s really well done how you’ve desaturated the entire photo while bringing the color back to the subject so beautifully; I’ll definitely take a closer look at your editing process.

8. **发言者 1**（回复第 5 条）：I love how you’ve managed to make the fur look so beautiful; I’ll definitely be taking a look at your editing process as well.

9. **发言者 6**（回复第 1 条）：\[图片省略\]20191201\_Clinge\_8605\_raw-denoise1920×1311 959 KB  
     
   20191201\_Clinge\_8605\_raw-denoise.dng.xmp \(15.5 KB\)

10. **发言者 7**（回复第 1 条）：I always think to use channel mixer for red squirrels, since a playraw of one months ago.  
     
   \[图片省略\]20191201\_Clinge\_86052497×1713 851 KB  
     
   20191201\_Clinge\_8605.ARW.xmp \(42.5 KB\)

11. **发言者 8**（回复第 1 条）：\[图片省略\]20191201\_Clinge\_86051980×1320 1.3 MB  
     
   20191201\_Clinge\_8605.ARW.xmp \(8.5 KB\)

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sport T shirt  
     
   Hello, I created a mascot so I could design sports T-shirts. My last name is a reference to the emperor penguin, so I modeled and rigged a penguin to feature it in the design with a painted style. I went with a painted style. Here are the different designs and a photo of the T-shirt.  
     
   \[图片省略\]3D BWap7\_toulouse1920×1080 1.73 MB  
     
   \[图片省略\]3D\_QUARTap12160×2160 2.88 MB  
     
   \[图片省略\]MASCOTTE\_cadre ap13150×3150 1.98 MB  
     
   \[图片省略\]PLEIN\_PIED1080×1920 1.36 MB  
     
   \[图片省略\]W1920×1080 1.23 MB  
     
   \[图片省略\]Sans titre591×237 213 KB  
     
   \[图片省略\]T shirt1080×1920 396 KB  
     
   Thanks for reading

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: What are your low/no AI side projects?  
     
   I use a lot of AI in my work, sure. But I also like to have a project that's low or no AI just for funsies. Usually these are more challenging coding projects, not some throwaway webapp.Just curious if you have a project you like working on in your spare time? Maybe you use AI as a kind of smart IDE refactor, code search, or as a reference, but you type out 99% of the code yourself.Curious if you have a side project like this?

2. **发言者 2**（回复第 1 条）：I admire the discipline. So hard to stay away these days. I feel like one of the coding steam games could be fun like "Joy of Programming" or "The Farmer was Replaced" Less of a project and more of "let's not forget how to actually code" sort of thing.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LookAtModifier3D and PhysicalBonesStartSimulation\(\)  
     
   Godot Version  
   Godot Engine v4.8.stable.mono  
     
   Question  
   PhysicalBoneSimulator3D doesn’t take LookAtModifier’s edits to bone orientations into account when beginning simulation - the result is a torso that just looked in the player’s direction snapping into the default rotation. How to make simulation start off where the modifiers left off?  
     
   Video example  
     
   NewEnemy : CharacterBody3D  
     
   \[Export\] private LookAtModifier3D \_torsoLA = null\!;  
   \[Export\] private LookAtModifier3D \_neckLA = null\!;  
   \[Export\] private EnemyBoneSim \_ragdoll = null\!;  
   private void Die\(\)  
   \{  
       \_ragdoll.StartRagdoll\(\);  
       \_neckLA.Active = false;  
       \_torsoLA.Active = false;  
       \_collision.SetDeferred\(CollisionShape3D.PropertyName.Disabled, true\);  
   \}  
     
   EnemyBoneSim : PhysicalBoneSimulator3D  
     
   internal void StartRagdoll\(\)  
   \{  
       BendKnees\(\_skeletonParent\);  
       Active = true;  
       PhysicalBonesStartSimulation\(\);  
   \}

2. **发言者 2**（回复第 1 条）：SkeletonModifier3D nodes run in tree order from top to bottom so their order is important. If your look at modifier is after the physical bone simulator then it may not work correctly. If that’s not the case it may be a bug. Check if there’s any issue in the issue tracker about this or try reproducing the problem in a minimal reproduction project \(MRP\) and open a new one.

3. **发言者 1**（回复第 1 条）：In short, it seems like you can’t snapshot the modifier states before starting simulation. I just placed the LA mods over the simulator in the node tree and kept them Active - simulator overrides them anyway. Even if you try offing them on the next frame, await or whatnot, not gonna work.  
     
   Oh, and also tween the simulator influence for better results\!

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frogging with yarn held double  
     
   Hi all,  
     
   I have just about decided to frog the Aran Cardi I’ve been working on for a few months. I was finally able to try it on, and the dolman/batwing sleeve is just so bulky I won’t find it comfortable. I’m working in a thinner yarn held double…is there an easy way to frog and roll it back up separately, or is this just going to be one of those really annoying things?

2. **发言者 2**（回复第 1 条）：It could be a annoying thing if you doing it alone. It could be a fun if you can make it a family thing :grin: one person to frog it and two to roll it, at least asier if frogged yarn got twisted so you can stop often and untwist it.  
     
   Go girl … You can do it \!\!\!

3. **发言者 3**（引用未收录发言）：This is a really nice design. Great if you can work straight from the sweater\!\!

4. **发言者 4**（引用未收录发言）：Stunning poncho. I’m interested in how the crocheting is working out without washing the yarn to relax it. Let us know how it’s going please.

5. **发言者 1**（回复第 3 条）：It makes it a bit bulky to carry around, but I can work on my smaller projects when I go off to one of my knitting groups.

6. **发言者 1**（回复第 4 条）：I plan to start on it today or tomorrow, so should know soon\!

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：平时啃英文技术书和论文合集，市面上的电子书翻译要么按月收订阅费再加价卖 token，要么把 EPUB 3 里的 MathML 公式、\`\` 代码块和脚注全部翻碎。  
     
   自己撸了一个纯本地运行的开源工具 \*\*Immersive EPUB Studio\*\*，直接用自己的 API Key（DeepSeek / OpenAI / Gemini / OpenRouter / 本地 Ollama，密钥只留在内存里不经过任何中转服务器）：  
     
   \#\#\# 核心特性  
   - \*\*严格保留排版与技术元素\*\*：通过可逆 \`⟦n⟧\` 占位符校验，自动拦截丢标签或破坏 XML 的模型输出，完整保留 EPUB 2/3 CSS、插图、公式、代码块和脚注  
   - \*\*对照/纯译双输出\*\*：一键生成段间双语对照 EPUB 或纯目标语 EPUB，Kindle / Apple Books / 某社区读书都能直接看  
   - \*\*SQLite 断点续传（\`--resume\`）\*\*：几百页的书半路遇到 API 限流或断网，重跑从当前批次无缝续上，不浪费已花掉的 token  
   - \*\*CLI \+ 本地 Web UI\*\*：自带 \`iep-studio\` 命令行和 \`iep-studio serve\` 浏览器界面  
     
   \#\#\# 开源仓库 &amp; 试用  
   - GitHub（含 \`v0.1.0\` wheel 安装包）：\[链接隐去\]  
   - 免费模式免注册可完整体验前 2 章（15,000 字），确认排版和译文质量满意后再决定；重度全书翻译（全书术语一致性 \+ 8 并发加速）做了个 $19 一次性离线 Ed25519 授权（无订阅、无云端账号）：\[链接隐去\]  
     
   欢迎 网友试用拍砖，如果遇到排版奇葩的 EPUB 3 样本翻车了，直接提 Issue 我来修！

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Paying for items  
     
   Hi,  
     
   Hopefully this is in the correct category.  
     
   I’m looking for my next upgrade and there are various websites advertising all sorts of hifi. So my question is, how does the payment side of things work? Teansferring hundreds/thousands of £'s to a complete stranger with no guarantee they are genuine when collection is not always possible doesn’t really work for me, what does anybody else do?  
     
   Cheers  
     
   Paul

2. **发言者 2**（回复第 1 条）：Find a local dealer, pay by CC

3. **发言者 3**（回复第 1 条）：Don’t PayPal hold the money in account until the buyer confirms the item is received?

4. **发言者 4**（回复第 1 条）：Is this serious?  if you are going to spend £1000’s you should know how to transfer it  
     
   If not I know a General in Nigeria who can accept payment for a £1000 cable

5. **发言者 5**（回复第 1 条）：Credit card refunds depend on your country you live in…….apparently higher risk in Australia and others

6. **发言者 6**（回复第 1 条）：Hi, 发言者 1.  
     
   My local US Naim dealer vouched for some of the private sellers I traded with, and all went well.  My dealer vouched for me likewise.  
     
   Obviously, your dealer is happiest to do this if you are a good customer.  
     
   It was 10 years ago, and I seem to recall negotiating to release funds via PayPal only on inspection, agreeing to front shipping costs.  
     
   Nick

7. **发言者 6**（回复第 6 条）：Specifically, I bought my first 552 and 500 and CD555 via audiogon, and my NAT05XS, FCXS, and Rega RP10 via AVOptions.  
     
   Nick

8. **发言者 7**（回复第 1 条）：Where are you thinking of buying from? Makes a big difference.

9. **发言者 8**（引用未收录发言）：Fair enough. I suppose to me if I felt that I needed to go to such lengths to ensure security then I would be seriously looking at why I felt that was necessary and how sensible it was to go ahead with the transaction. But obviously it comes down to how we each feel.

10. **发言者 9**（回复第 1 条）：I would also caution against using a bank or wire transfer for private transactions, especially for the buyer. One can certainly discuss with your bank but I think one needs to be aware that while they are helping you protect your funds they are also gathering information to make sure they aren’t liable if it all goes pear shaped.

11. **发言者 10**（回复第 9 条）：And so what would you do with each item of old gear worth several £k that is surplus to requirements because you have changed kit for whatever reason? \(And recovering the value of which might be factored into your budgeting.\)

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you doing this week?  
     
   What are you doing this week? Feel free to share\!  
     
   Keep in mind it’s OK to do nothing at all, too.

2. **发言者 2**（回复第 1 条）：Started medicating for anxiety \(and soon for ADHD\) so I think I will take a big biiiig rest.

3. **发言者 3**（引用未收录发言）：In Swedish this is "mellandagarna", literally "the between days".

4. **发言者 4**（回复第 1 条）：As little as possible, unless it is something truly important like hanging out with family or friends. Daughter is making sure that I am either kept busy or she is allowed to play video games, so we are trying to meet halfw… somewhere at least.

5. **发言者 5**（回复第 3 条）：I'm almost embarrassed to say that German only has a phrase \("zwischen den Jahren" - between the years\), and not a proper compound noun for it.  
     
   \(Well, there is the "Rauhnächte", the rough/hairy/smokey nights, between the 25th and the 6th of January, but that's a different thing, more pseudo-pagan than calendarial\)

6. **发言者 6**（回复第 1 条）：Got a blog post sloshing around in the back of my head I should commit to keyboard.    
     
   Beyond that, not much.  Relaxing and trying not to solve problems.  Problem solving is a gear it's easy to accidentally leave your brain in, if that's something that you do all day as part of your vocation.  Can really lead to a lot of ambient stress and wear you out if you do.

7. **发言者 7**（引用未收录发言）：Nice\! I got an IR blaster on the cheap an it opened up a few more devices for me. I also have an old psp I used to prank my dad by changing tv channels \(homebrew software for psp was pretty cool at the time\)

8. **发言者 8**（回复第 7 条）：I'll have to see if I can find my old PS Vita\!  
     
   Last I remember it was locked to the account of a friend who didn't know their password but I'm sure that it could be unlocked now.

9. **发言者 9**（回复第 1 条）：I've been working on \[NuSek\]\(\[链接隐去\] a lightweight, native Windows AI agent. I built it out of a personal need to use GPT and DeepSeek more efficiently in my daily workflow.

10. **发言者 7**（回复第 8 条）：The first psp was super easy to jailbreak and run whatever. Also, iirc the WiFi card had some settings that made wardriving super easy \(these were the WEP times\)

11. **发言者 5**（回复第 1 条）：Working on my blosxom blog setup.

### 讨论 31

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

3. **发言者 1**（回复第 1 条）：xxx\[某参与者\]:~ $ ip route get 1.2.3.4  
     
   1.2.3.4 via 192.168.178.1 dev eth0 src 192.168.178.32 uid 8151  
     
   cache  
     
   xxx\[某参与者\]:~ $ ip a show dev tun0  
     
   Device “tun0” does not exist.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Nightcrawler Before Christmas  
     
   发言者 6 had cryptids on her theme list for the Ongoing Ornament Swap. How could I resist? I went with a lesser known cryptid: The Fresno Nightcrawler. Just to keep things festive, I also made him a removable holly wreath.  
     
   \[图片省略\]PSX\_20261223\_162610\_17980653473491754×2962 1 MB  
     
   He’s made from glow-in-the-dark Cosclay. The eyes are baked sculpey with triple thick glaze applied for a glossy sheen. The wreath is medium weight grey cosclay, painted with acrylics. I added a final coat of glow-in-the-dark acrylic craft paint for some extra glow and to hide a few smudges.  
     
   Extra pics:  
     
   \[图片省略\]20261216\_2323031920×2560 1010 KB  
     
   \[图片省略\]20261217\_0016311920×2560 1.32 MB  
     
   \[图片省略\]20261217\_0112171920×2560 122 KB  
     
   \[图片省略\]20261217\_0119431920×2560 1.15 MB  
     
   \[图片省略\]20261217\_0122221920×2560 573 KB

2. **发言者 2**（回复第 1 条）：A festive little creepy dude\! I LOVE that it glows.

3. **发言者 3**（回复第 1 条）：He’s adorable :star\_struck:

4. **发言者 4**（回复第 1 条）：Wonderfully creepy and cute.

5. **发言者 5**（回复第 1 条）：He’s adorable with his festive little wreath\! plus GITD for the win\!\!

6. **发言者 1**（回复第 1 条）：Thank you, 发言者 5, 发言者 2, 发言者 4, 发言者 3\!

7. **发言者 6**（回复第 1 条）：I love him, thank you\!

8. **发言者 1**（回复第 7 条）：I’m so glad he gets to hangout with you and hope he brings many years of smiles\!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fontane e bagni da OSM in 106 guide di città: mi date un parere?  
     
   Ciao a tutti, sono Roberto e ho creato 发言者 1, un sito gratuito di guide di viaggio. Da pochi giorni ogni città ha una mappa di fontane e bagni pubblici fatta con i vostri dati, con la fonte citata. Qui c’è Firenze: Cosa vedere a Firenze: Uffizi, Duomo, Oltrarno e colline  
     
   Vi chiedo due cose. La citazione di OpenStreetMap è fatta bene? E quando un visitatore ci segnala una fontanella che manca, qual è il modo giusto per farla arrivare anche a voi, senza creare doppioni?  
     
   I dati esistono grazie al vostro lavoro, quindi ogni critica è benvenuta.

### 讨论 34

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

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：大自然的鬼斧神工

2. **发言者 2**：当然是配合风油精食用\(　ﾟ 3ﾟ\)

3. **发言者 3**：搭配酸奶食用

4. **发言者 4**（回复第 3 条）：\[引用第 3 条\]  
     
   针管注射牛奶\(=ﾟωﾟ\)=b

5. **发言者 5**：这里是……  
     
   啤酒 针管.jpg

6. **发言者 6**：大自然的鬼头神工

7. **发言者 7**：求求你

8. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   辣

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Integration with PhotoCraft?  
     
   PhotoCraft is turning out to be a pretty great editor. Still early days, and lots of development going on.  
     
   What work would need to be done to integrate G’MIC with PhotoCraft?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   What work would need to be done to integrate G’MIC with PhotoCraft?  
     
   Before everything else, the fact that PhotoCraft has a plug-in API.  
     
   And if it already supports 8bf plug-in as Photoshop does, then you can probably already install G’MIC for it :slight\_smile:

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sirius Realistic Telecope View made at Blender  
     
   Hello, I decided make something related to the universe and simple, then I decided make Sirius telescope view at Blender, I used only an UV Sphere, Emission Texture, Compositor Nodes  
     
   1. Compositor - Simple Star \(Simple Telescope View\)  
     
   \[图片省略\]image372×302 12.5 KB  
     
   2. Compositor - Streaks \(Good Telescope View\)  
     
   \[图片省略\]image856×623 48.7 KB  
     
   3. Compositor Quadrupled Bloom Node \(NASA Telescope View :sweat\_smile: :laughing:\)  
     
   \[图片省略\]image953×729 277 KB  
     
   Note: For this effect I used  
     
   \[图片省略\]image1035×450 38 KB  
     
   Hope you all enjoy it\!  
     
   It’s most part is reallistic  
     
   Only some parts are reallistic  
     
   Any parts are reallistic  
     
   Everything is reallistic  
     
   0  
   voters

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Doom Scroller for 某社区  
     
   Tired of doom scrolling 某社区? Looking for an actually good HN mobile app?Same here, so my friend astra made me a 某社区-style interface for HN and a few iterations later it feels smooth enough to share.A few other notes about it:1. Open source \(repo: \[链接隐去\] Zero backend of its own3. Free4. Parsed reader view for each post5. Automatic paywall avoidance \(to a degree, don't wanna get sued\)iPhone: \[链接隐去\] \(closed test, help wanted\):1. Join the tester group: \[链接隐去\] Opt in to the test: \[链接隐去\] Install Scroller from the Google Play link on that pageCheers

### 讨论 39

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

7. **发言者 5**（引用未收录发言）：Thanks for the very interesting and new to me website link\!\!

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：先说一下，我的 CodeX 没有针对模型设置过默认的上下文窗口大小，全部用的都是官方的默认大小.  
     
   但是我确实发现我的 6.3 Astra 上下文窗口有变化过。我记得 6.3 Astra 刚发布的时候，默认的上下文窗口是 380K 左右  
     
   但是我最近几天发现，压缩频率变高了，我一看好像又恢复到 258K 了。  
     
   我让 Codex 自己分析了一下，他说我确实存在这样的上下文窗口变化，可能是灰度测试。而且他说 API 在超过 258K 上下文之后，会进行双倍的计费，但是订阅好像没有这种问题，但没有具体的证据。  
     
   所以我也想问一下大家：  
     
   \#\# 6.3 Astra 的上下文窗口你们设置的是多大？理论上应该是支持 1M 的，但是好像听说是太大也不好。  
   \#\# 设置超过 258K 之后会双倍计费吗？  
     
   \#\# 因为最近经常在一个线程里面进行持续开发，会经常触发压缩，所以上下文感觉有点小了。而且压缩几次之后，也会忘掉前面的一些内容。虽然这是正常的，但是我想试试能否合理提高一些上下文窗口？

2. **发言者 2**：单纯调大上下文窗口应该不会双倍计费，但实际使用的上下文越长，额度消耗也会越多，可能多出 30%-50% 甚至更多，担心忘记之前的开发内容，可以让 Codex 持续把任务和开发进度记录到 MD 文件里，既不容易丢失重要信息，也更省额度。上下文过长有时也会带来其他问题

3. **发言者 3**：发言者 2 你说的开发进度实际上就是 memory 文件，以前用 claude code 会自动记录的（有时候还会看到读取），codex 不太清楚（比较黑盒不知道在干嘛）。

4. **发言者 4**：多了之后 plus 发一条直接-20%5 小时额度

5. **发言者 5**：我记得 codex 本身不会吧 双倍计费是中转站沿用了 API 扣费逻辑 API 超过 272K 还是多少来着是会双倍计费的

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：R.I.P. Clint  
     
   Sad news, we all knew it was close. My all time favourite actor Clint Eastwood has passed.  
     
   \[图片省略\]IMG\_1434480×480 24.9 KB

2. **发言者 2**（回复第 1 条）：Oh how sad, he was in some of my favourite films including The Outlaw Josey Wales.  
     
   He had some very unpretentious approaches to film making

3. **发言者 3**（回复第 1 条）：Legend gets thrown around far to often there days.  
     
   But I’m struggling to recall anyone who as both an actor AND a Director who has given so much joy, created debate and deep thoughts as a Director to movie fans the world over.  
     
   RIP to a true legend of cinema.

4. **发言者 1**（回复第 1 条）：There has never been, and never will be anyone as “cool” as Clint riding into town on his horse, wearing his poncho, Stogey in his mouth.

5. **发言者 4**（回复第 4 条）：Yes, just heard. The Outlaw Josey Wales, my favourite, and many other classics. What a star.

6. **发言者 5**（回复第 1 条）：So sad,so many memories.RIP Clint.

7. **发言者 6**（回复第 1 条）：RIP Clint. What a life story.  An amazing career with so many great moments\!

8. **发言者 7**（回复第 1 条）：Two Mules For Sister Sarah tonight.  RIP great man.

9. **发言者 8**（回复第 1 条）：One of the hollywood greats, r.i.p Clint.

10. **发言者 9**（回复第 1 条）：Ach, that’s such a shame. A true Hollywood icon and legend. Such a varied acting and directing career but IMO his peak as actor and director was Unforgiven.  
     
   Thanks for the films Clint

11. **发言者 10**（回复第 1 条）：Goodbye Biondo\!  
     
       
       \[图片省略\]

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lora Antenna upgrade  
     
   has anyone swapped out the little antenna for a larger 3rd party antenna? I had some confusion over the connector being IPEX4 or MMCX, the documentation mentions both, but PINOUT says MMCX.  
     
   Anyway, just interested if anyone has tried it  
     
   Thanks  
     
   Tony

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Confinement Problem in the Age of Agents

2. **发言者 2**（回复第 1 条）：One thing I’ve wondered about for some months now is the efficacy of periodically issuing a randomly chosen instruction from a previously chosen set - eg periodically saying “don’t use covert channels”, “respect intentional sandboxing”.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Immich upgrade failed because of pgvector 1.0.0  
     
   What app is this about, and its version: Immich 2.1.0~ynh1  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   While restoring Immich after a failed upgrade, it fails saying pgvector 1.0.0 is not supported.  
     
   I can see from restore script that pgvector is installed directly from postgresql apt repositiory, and I guess pgvector has been recently upgraded to 1.0.0 there.  
     
   What can I do to use a &lt;1.0.0 version instead?  
     
   Share relevant logs or error messages  
   2026-12-25 11:21:51,254: WARNING - Error: The pgvector extension version is 1.0.0, but Immich only supports &gt;=0.5 &lt;1.  
     
   2026-12-25 11:21:51,254: WARNING -     Please change pgvector to a compatible version in the Postgres instance.  
     
   2026-12-25 11:21:51,254: WARNING -     at /var/www/immich/app/dist/services/database.service.js:81:23

2. **发言者 2**（引用未收录发言）：Did the fresh install went fine?  
     
   How did you try to restore?

3. **发言者 2**（引用未收录发言）：Nice to see some progress.  
     
   It’s a long time i did not check that bash script which normally is not needed anymore as you can restore a db from immich webui \(from Administartion &gt; Maintenance menu\).  
     
   For template1 that’s strange that immich user is the owner, that’s not the case on trixie. Did you touch the db after the fresh install and before running the bash script?

4. **发言者 1**（回复第 3 条）：\[图片省略\] 发言者 2:  
     
   Did you touch the db after the fresh install and before running the bash script?  
     
   Not I didn’t.  
     
   Restore from script worked successfully, but I want to try a restore from webui as no database migration is done with the script \(my db dump is Immich 2.1.0\).  
     
   I’m facing the same user deletion error there. I’ll try again after deleting the DB from the script.

5. **发言者 2**（引用未收录发言）：is that happening with a fresh install and a db restauration from webui?

6. **发言者 1**（回复第 5 条）：Yes.

### 讨论 45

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

### 讨论 46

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

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas  
     
   I wish everyone a Merry Christmas and a Happy New year\!

2. **发言者 2**（回复第 1 条）：Merry Christmas to you and to all\!

3. **发言者 3**（回复第 1 条）：Thank you and I hope you had a good Christmas\!

4. **发言者 1**（回复第 1 条）：\`I did. my daughter-in-law gave me two sweaters, a new coat also, some jewelry, also a shirt for everyone that had a grinch scene. All of it was very unexpected.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我从头设计了给 AI 使用的游戏引擎  
   Godot MCP 写游戏不香吗？  
   简单游戏没问题，但遇到 bug 就麻爪。  
     
   EVEngine 通过 MCP，向 AI 暴露了一系列 debug 接口，内置断点、监控渲染流程等高级功能  
   提供所有的组件都能纯用脚本调用，AI 修改调试无压力，复杂效果都能轻松跑出来  
   还有高质量渲染库，ECS 系统，各种常用游戏组件。  
     
   项目主页：\[链接隐去\]  
     
   欢迎来 B 站看看效果视频：  
     
   \[链接隐去\]   
   \[链接隐去\]  
   \[链接隐去\]  
   \[链接隐去\]  
   \[链接隐去\]  
     
   直接 VibeCoding 一款游戏发 B 站上：  
   \[链接隐去\]  
     
   宣传 PPT：  
   \[链接隐去\]  
     
   最后，喜欢的朋友别忘了来 Github 点个 star 啊，项目全开源的：  
   \[链接隐去\]  
     
   欢迎多多给以批评建议，谢谢

<!-- samples:end -->
