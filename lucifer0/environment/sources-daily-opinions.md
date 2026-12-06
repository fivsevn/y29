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

采集时间：2026-12-06 14:51:53（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Miserable husband. ... Knitting  
     
   I asked my husband recently if I could knit him a sweater.  His refusal was most emphatic, along the lines of no I hate handknits they never look right.  I knew when he was young he refused handknits and was most particular about his clothing, no one could buy it for him and he liked to be in fashion.  I thought that, now he is 68 he might have changed his mind.  He recently lost weight and is low on clothes.  I had several nice patterns to show him.  Where I come from we call people like that a Mardy bum.  Trust me, he knows he is a Mardy bum but just incase he didn’t, I bought him a coaster with it on.  
     
   Does anyone else’s husband react like this to hand knits?  
     
   I was going to point out that I knitted my first boyfriend a sweater and he wore it lots, but decided not to bring it up, even though we finished 4O years since.

2. **发言者 2**（回复第 1 条）：Honest reaction? I think it’s great he can be honest and shows a strength in your relationship.  He has saved you all the time and effort of making something unwanted.   To me this is better than lying to be polite then either not wearing it or, even worse, feeling obliged to wear it.  
     
   He may well be mardy but you can put your efforts into something lovely for yourself instead.

3. **发言者 1**（回复第 2 条）：When I look at it like that, you’re correct.  I’m wondering if I need to be more outspoken with him now.

4. **发言者 3**（回复第 1 条）：Be very thankful\! Mine wants the sweaters I make for other people, but with impossible mods so that they fit him\!\! I never swatch so much or frog and re- knit sections as much as I do when making something for him\!\!\! I currently have pages of maths conversions and measurements of current acceptable sweaters, as I’m preparing for the current request\! :joy::joy:

5. **发言者 1**（回复第 4 条）：I always think that the maths of making conversions for knitting patterns takes away all the fun.  I buy lots of patterns, so I would switch to another pattern if a design doesn’t suit.  Knitting for me is like therapy. It keeps me sane, but the ADHD part of me needs to keep my hands busy, so it’s like a fidget toy sometimes, if I can’t keep still.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Импорт на кадастъра  
     
   Импорт на кадастъра възможен ли е?

2. **发言者 2**（回复第 1 条）：Възможен е, но не е желателен.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：First Needle Felted Critter  
     
   This is my second needle felting project and my first critter. \(My first  project was this pin.\)  
     
   I made this using a kit from Living Felt. As you can see, I added some embellishments of my own :smiling\_face:.  
     
   First off, I added detail to the face. I made mitts for hands. The tutorial said he wouldn’t stand, but I wouldn’t stand for that\! And finally, I’m a sucker for a bow tie.  
     
   \[图片省略\]image1920×2560 1.12 MB

2. **发言者 2**（回复第 1 条）：What a daper, adorable little guy\! You did a fantastic job.

3. **发言者 3**（回复第 1 条）：This raccoon is so jaunty\!

4. **发言者 1**（回复第 1 条）：Thanks 发言者 2 and 发言者 3 \! I had so much fun making him.

5. **发言者 4**（回复第 1 条）：I love him sooooo much. What a dapper little fella\!

6. **发言者 1**（回复第 5 条）：Thanks\!

7. **发言者 5**（回复第 1 条）：Love it\!\!

8. **发言者 6**（回复第 1 条）：He’s so dashing\! Like the James Bond of critters.

9. **发言者 1**（回复第 8 条）：:grinning\_face\_with\_smiling\_eyes::grin::rofl: I guess I will have to call him James\!

10. **发言者 7**（回复第 1 条）：He’s too cute\!

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How are human creators distinguishing their work now in a sea of AI slop  
     
   ... in ways that can't be trivially copied by AI.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：要死了我家的羊上屋顶了

2. **发言者 2**：看看羊

3. **发言者 3**：分享图片

4. **发言者 4**：今天莫有事儿啊~

5. **发言者 5**（回复第 3 条）：\[引用第 3 条\]  
     
   杰洛特，你就不能好好管管萝卜吗\(　ﾟ 3ﾟ\)

6. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   在出简体汉化前我一直以为叫萝葡\( ﾟ∀。\)

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Towards Proof of Authorship

2. **发言者 2**（回复第 1 条）：I am afraid that \[several items from this form letter\]\(\[链接隐去\] apply to the author's proposal.

3. **发言者 3**（回复第 1 条）：I'm sympathetic to Evan's sentiment but this reads like a satirical \_reductio ad absurdum\_ of the very idea of formal attestation chains for such things.

4. **发言者 4**（引用未收录发言）：Yeah, and if historical precedent and current trends are any indication, the only "authorized operating systems" for most purposes would be Windows and macOS on desktop, and Android and iOS on mobile. Play Integrity has already had pretty dire impacts for non-Google-approved devices; I expect this would be similar and even worse.

5. **发言者 5**（引用未收录发言）：&gt; And it's defeated by anyone who can rig up a machine to push buttons on a keyboard  
     
   I think it'd be enough to replace keyboard switches with transistors on a Verified Keyboard to defeat that bit

6. **发言者 6**（回复第 1 条）：This idea seems at odds with the idea of being able to "own your hardware/software" to me.

7. **发言者 7**（回复第 5 条）：and we'll need to use authorized \[图片省略\] and \[mouse jigglers\]\(\[链接隐去\]

8. **发言者 8**（回复第 1 条）：So, to reduce amount of slop, the author proposes to do basically almost the same as the big tech and slop companies want? E.g. restrict computing, make everything signed and attestated and won't let me execute whatever code I want on my devices freely? Tbh that feels at least weird

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can't set the position of an instantiated object  
     
   Godot Version  
   4.7.2  
     
   Question  
   I’ve been trying to create a simple script that generates a straight road that is split into sections, however I can’t figure out how to fix an issue I’m having.  
     
   var straightRoad = preload\("\[链接隐去\]  
     
   func \_ready\(\) -&gt; void:  
   	for road in range\(100\):  
   		var instance = straightRoad.instantiate\(\)  
   		  
   		instance.position.y = position.y \+ road \* 10 // ERROR HERE  
     
   The debugger is telling me that the instance I made does not have a position value, however the straightRoad resource is a Sprite2D, which should have a position value. The instance variable should be a Node2D, right?

2. **发言者 2**（回复第 1 条）：Can you copy and paste the error message you get?  
     
   Also you need to add the instance as a child first before modifying it’s position value, try that.

3. **发言者 3**（回复第 1 条）：Before you set the position, add the node as a child to whichever node you want the road to be a child to.  
     
   func ready\(\) → void:  
     
   for road in range\(100\):  
     
   var instance = straightRoad.instantiate\(\)  
     
   add\_child\(instance\)  
     
   instance.position.y = position.y \+ road \* 10 // ERROR HERE

4. **发言者 1**（回复第 1 条）：I solved it. I have a feeling that this isn’t the best solution, but I couldn’t figure put anything else.  
     
   func \_ready\(\) -&gt; void:  
   	for road in range\(100\):  
   		var instance = straightRoad.instantiate\(\)  
   		  
   		add\_child\(instance\)  
   		  
   		instance = get\_child\(road\)  
   		instance.position.y = -80 \* road

5. **发言者 4**（回复第 1 条）：Glad you got it working. Since add\_child\(instance\) keeps the same node in the scene, was there a reason to reassign instance with get\_child\(road\) afterwards, or does using instance directly after add\_child behave the same way for you? Just curious whether that step is needed.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NEW APP: Opencode  
     
   I wanted to have opencode in my yunohost server, so I just created this opencode installer:  
     
         
       
         
       Repository  
       
         
           
         dont-code/opencode\_ynh  
         
     
       
         
     \[图片省略\]  
     
     GitHub - dont-code/opencode\_ynh: YunoHost v2 package for the OpenCode AI coding...  
     
       YunoHost v2 package for the OpenCode AI coding agent  
     
       
     
       
         
         
       
     
       
     
   If you are interested, you can try it using  
     
   sudo yunohost app install \[链接隐去\]  
     
   It installs opencode, enable the web ui or the openproxy interface. You can then pilot your opencode agents from your phone \(using the opencode app\) or through the web.  
     
   If enough people are interested, I can add it to the official app catalog

2. **发言者 1**（引用未收录发言）：Well, I now have agents running 24/7 that I can control from my phone  
     
   It can clone GitHub repo, work on branches, check internet, commit and so on…  
     
   As I cannot always be in front of my laptop, I can still move some work ahead.  
     
   I’m using the opentunnel protocol with the official mobile client, the config panel in yunohost admin even helps you generate the needed qrcode.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[Userscript\] Download JLPT Test Results  
     
   Hey guys\! Back with another script. Maybe this one is a little late with JLPT being two days away lol… sorry\!  
     
   What is it?  
     
   This script adds a download button to your practice JLPT results page. The downloaded markdown file includes your total, section and individual question scores including the question content, your answer and the correct answer if you answered incorrectly.  
     
   \[图片省略\]Screenshot 2026-12-04 at 01.09.041986×936 44.2 KB  
     
   How to Use &amp; Benefits  
     
   The main use case for this is creating custom questions based on weak points in your test \(those pesky prefixes and suffixes\!\) Simply download the file and either analyse it yourself or upload to an AI for tailored questions.  
     
   That’s not all\! Downloading files gives you a way to track progress on tests over time. By default, repeating a test on overwrites the previous attempt, making it tricky to remember how you’ve improved over time. Now, you have a full copy of your exact test whenever you need it\!  
     
   Works for both reading/grammar and listening tests. Good luck to everyone taking the JLPT this weekend\!

2. **发言者 2**（回复第 1 条）：OH MY GOD. This is genius, helpful, fantastic. You are the best.

3. **发言者 1**（回复第 2 条）：Thanks\! If you happen to try it, please feel free to share any feedback/suggestions.

4. **发言者 2**（回复第 3 条）：Tried and works easily, I was able to correlate my mistakes which were reoccuring in all mock exams, so pretty helpful for the last days :slight\_smile:

5. **发言者 3**（回复第 1 条）：Amazing. Fed two of my N4 mocks tests results to Copilot and  it was really helpful to see what I was failing over and over, and also what I can work on in the next day.  
     
   Thank you \!

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to fix this e pole from simple form  
     
   how to fix this e pole? i dont know how to fix this, pls help and you can see this video \[链接隐去\]  
     
   and you can modeling this for i so much understand, just simple form, pls help  
     
   \[图片省略\]image1305×778 147 KB  
     
   this file blend from blender 5.3 version  
     
   dtaitain11.blend \(225.1 KB\)

2. **发言者 1**（回复第 1 条）：i dont know how to correct edge flow making

3. **发言者 1**（引用未收录发言）：\[图片省略\]image1638×862 223 KB  
     
   Is this actually correct, then? If so, why is the edge flow not the same as it is on the right?

4. **发言者 1**（引用未收录发言）：\[图片省略\]image1638×862 223 KB  
     
   Is this actually correct, then? If so, why is the edge flow not the same as it is on the right???

5. **发言者 2**（回复第 4 条）：This is almost the same as 某参与者 suggested. I just marked them to your current model. Green lines are the new topology, orange are the parts you should get rid of.  
     
   \[图片省略\]Screenshot\_20261205-200402.Firefox~32400×1080 236 KB

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What's the "modern" Naim nSat or Royd Sorcerers?  
     
   As title - looking for compact loudspeakers for a smaller room.  
     
   Source Rega TT and Nait.  
     
   Back then - I owned and liked above bookshelf / standmount loudspeakers.  
     
   Is there some sort of modern equivalent out there ?  
     
   Need to work close to wall, as did my previous Neat Iota and Rega Kyte \(new\)  
     
   Thanks

2. **发言者 2**（回复第 1 条）：I used to love Naim speakers, and the early Linn speakers like Kans.  
     
   The best modern equivalent I’ve found are my current JBL4309s. I use mine with a CD5si and Nait 50 and this system sounds incredible. Great presence, dynamics and immediacy and hugely  engaging and fun. To me they share the same ethos - they cut straight to the heart of what makes music entertaining.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   The best modern equivalent I’ve found are my current JBL4309s  
     
   For some reason I thought you had just chosen the JBLs on reviews/info, without hearing. Which other modern speakers did you compare them with, and was that in fact hearing or just on paper?

4. **发言者 3**（回复第 1 条）：ATC and PMC both do speakers specifically designed for wall mounting \(HTS &amp; OWK series respectively\), in various sizes. If you like their sound sugnatures you might find of interest.

5. **发言者 4**（回复第 1 条）：Hey 发言者 1,  
     
   Guru speakers designed for very close to rear wall placement and developed with Naim amplifiers.  
     
   Scandi looks and know how.  
     
   They do have a new range which I haven’t heard yet, the Elements, which is a new departure in design concept for them as sealed box.

6. **发言者 5**（回复第 1 条）：When my N-Sats went wrong I replaced them with PMC Prophecy 1s. Very happy - they are like N-Sats with bass.:grinning\_face:

7. **发言者 6**（回复第 1 条）：Over time I have found a sealed box speaker eg. ATC, work better in my rooms than ported speakers.  
     
   Usual advice is engage a good dealer and do some demos.  
     
   I had n sats on the end of a superuniti a number of years ago and really liked them.  
     
   Gary

8. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   those JBL’s. They seem rare in my locality.  
     
   I bought them brand new at a very favourable price on line. I guess forum rules prevent me from saying where from but if you do a Google search for them and click on ‘Images’ it should quickly become apparent if you’re interested.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 友達聯電這麼好進嗎  
     
   \[链接隐去\]  
   學歷用騙的就可以進去了  
   會成功的人就是這樣吧 肯吃苦  
   八歲就開始工作了

2. **发言者 2**（回复第 1 条）：面板變慘業了 聯電聽裡面的人說也

3. **发言者 2**（回复第 1 条）：公務員化了

4. **发言者 3**（回复第 1 条）：去連結旁邊看留言比較有趣

5. **发言者 4**（回复第 1 条）：他講這內容就駐廠的廠商在貼金阿

### 讨论 13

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

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Many Cloud "Backups" are Not Really Backups  
     
   I will not try to specifically name a bunch of cloud backup services, but they are mostly the same in this respect.  
     
   Does it bother anyone else that if you “backup” your image files to a cloud service, and then you delete the image from your source device, it is also automatically deleted from the cloud service? That doesn’t really serve as a backup, does it?  
     
   When I make a backup, I expect it to be there until I specifically remove it. I want to be able to remove images from my source device to save space, but still have them on the cloud storage.  
     
   Am I thinking wrongly about this?

2. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   A backup is obviously something different.  
     
   Yet, the settings on your phone identify the process as “backing up your photos”. That misleads people into thinking that they are backing up their photos. That is the main substance of my gripe.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：v1 版本的许可证 v2 可以使用  
     
   ---  
     
   下载地址  
     
   \[链接隐去\]

2. **发言者 2**：越来越像 obsidian 了

3. **发言者 3**：你倒是说说哪里不错啊

4. **发言者 4**：还能免费试用吗？

5. **发言者 5**：Typora 用了很久确实没有平替，但是现在已经不在手写文档了 都是 ai 生成后我在润色。

6. **发言者 6**：用 neon 搓出来的 typora 平替版，安装包仅 3.35 MB（也有免安装版可选），大佬们可以试用下。 \[链接隐去\]

7. **发言者 7**：用起来咋样 有图没

8. **发言者 8**：已升级 \[链接隐去\]

9. **发言者 9**：性能太差，长文必卡，自己用 ai 搓了一个

10. **发言者 10**：solomd 挺好用

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hand painted Ornaments- Holiday Make-Off 2026  
     
   Here’s my entry for the holiday make off challenge for 2026. These are wooden hand painted Ornaments I made with metallic acrylic paints I bought from Michael’s craft store a few days ago. To make for a swap I am doing on swap bot.  
     
   \[图片省略\]20261204\_0717271920×2560 853 KB

2. **发言者 2**（回复第 1 条）：Cute, I like the dapper penguin. :purple\_heart:

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: Alan Kay's domain, \[链接隐去\] redirects to a suspicious website  
     
   His personal website, cited in his Wikipedia entry, redirected me to what looks like a Vietnamese sports streaming website. No idea of the malware or security risk. How is this practice not punishable by internet lashing?The redirected website is \[链接隐去\]

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：（说了一些串子言论）

2. **发言者 2**：（说了一些上钩的话）

3. **发言者 3**：\( 🕶️д\)一人刷一个墨镜嗷，我要开X了

4. **发言者 4**：（说了一些岛将不岛的言论）

5. **发言者 5**：发送了阴山山脉\(　ˇωˇ \)◕∀◕｡\)^ω^\)

6. **发言者 6**：（一些直球攻击）

7. **发言者 7**：（骂了一些只想吃爆米花的看客肥）

8. **发言者 8**：（发表一些岛将不岛的感慨）

9. **发言者 9**：（发送了一些为什么没有涩图的感慨）

10. **发言者 10**：（发一些隔空喊话）

11. **发言者 11**：\(摸了一下值班室屁股\)

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Easy Anti-Cheat for Linux v2 Brings Fortnite to Linux in Beta

2. **发言者 2**（引用未收录发言）：And there's no way they will leave it at competitive games if that's what people cheering it on think. It will come to games that work perfectly fine on Linux now, and after people enable treacherous computing other programs will have an easier time demanding remote snitching \("attestation"\).  
     
   This has to be resisted at all cost, it's a trojan horse.

3. **发言者 2**（引用未收录发言）：I'm curious, what will be your reaction once the adoption of TC reaches a high enough level for other software to start restricting users? The end-game for this tech is what happened to Android, do we want to encourage people to increase the share of TC PCs and sign away our collective freedom just to stop cheaters in games?

4. **发言者 3**（引用未收录发言）：Yeah no thanks. There's no way gaming company is telling me what to run or install on my PC.

5. **发言者 4**（引用未收录发言）：as far as i understand you could break this by reverse engineering and hollowing out the ac process, spoofing telemetry if needed. then you can fake attestation by forwarding all tpm operations to a pristine donor machine.  
     
   would it not be better for everyone if these ac companies were to go all in on ml-based server side ac?

6. **发言者 5**（回复第 5 条）：It would be better for us, yes, but then they need to do their job and what you pay them for when you buy the game.

7. **发言者 1**（回复第 5 条）：Yes, Matthew Garrett \(of Linux kernel fame\) \[talked about other issues with it here\]\(\[链接隐去\]

8. **发言者 6**（引用未收录发言）：You are 100% correct, however anti cheat is the last major roadblock for broad adoption of gaming on Linux. The number one reason on ProtonDB why games cannot be played on Linux is anti cheat.  
     
   \[链接隐去\]

9. **发言者 7**（引用未收录发言）：No, the alternative is to not play their game, not give them money, and not give away your computer.

10. **发言者 8**（回复第 2 条）：It hasn't happened on Windows for years it's been out, why would it happen for linux now?

11. **发言者 2**（回复第 10 条）：Because the infrastructure around it has been terrible, making it hard to use. It has happened on Android where Google was able to rapidly force vendors to comply with their demands to keep shipping Play Services and wrapped it in an easy to use API.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nolvi package: transfer to YunoHost-Apps  
     
   Hi\! I’ve packaged Nolvi, an AGPL-3.0 tool for freelancers \(quotes with e-signature, invoices, client portal, Factur-X e-invoices\). I maintain the upstream project too.  
     
   The package is 发言者 1/nolvi\_ynh on GitHub, and the catalog PR is \#3752 on YunoHost/apps. \(New account here, so the forum won’t let me post links yet.\)  
     
   It installs the precompiled release files, so nothing is built on the server. I tested it on YunoHost 12.1.43: install, upgrade, backup, remove and restore. It does need a second domain for the client portal.  
     
   Could someone transfer the repository to YunoHost-Apps, or tell me how you’d like to proceed? Feedback on the package is welcome too.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bluee  
     
   \[图片省略\]发言者 1-final-render1920×3055 995 KB  
     
   \[图片省略\]发言者 1-ao1042×1658 176 KB  
     
   Old work; everything done in Blender  
     
   Textures and a few of the assets are from Megascans  
     
   Feel free to share your thoughts…

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Christmas Trees Show Us Yours  
     
   Mrs 发言者 1 has done the tree again this year, it’s beginning to look a lot like Christmas  
     
   \[图片省略\]IMG\_25363024×4032 1.62 MB

2. **发言者 2**（回复第 1 条）：Here’s mine.  
     
   You might have to look extremely closely…

3. **发言者 3**（回复第 1 条）：\[图片省略\]image1170×860 290 KB

4. **发言者 4**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Here’s mine.  
     
   You might have to look extremely closely…  
     
   I bet that’s what you say to all the… never mind.

5. **发言者 5**（回复第 4 条）：\[图片省略\] 发言者 4:  
     
   \[图片省略\] 发言者 2:  
     
   Here’s mine.  
     
   You might have to look extremely closely…  
     
   I bet that’s what you say to all the… never mind.  
     
   \[图片省略\]Oooooooooo238×304 93.3 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]IMG\_51403024×4032 4.08 MB

7. **发言者 7**（回复第 1 条）：\[图片省略\]1000002685421×750 75.8 KB

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

5. **发言者 4**（引用未收录发言）：Ah voila. J'avais vaguement souvenir d'avoir vu ce truc dans un classement négatif \(pire jeux adapté de comics ou un truc comme ça\). Merci.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Highlights im Dezember  
     
   Hier eine kleine Auswahl an Sendungen, auf die ihr euch im Dezember freuen könnt:  
     
   Livestreams  
     
   heute \(4.12\)  
   Das Kneipenquiz  
     
   in der Nacht vom 10.12 auf den 11.12  
   Game Awards  
     
   11.12  
   Nerds an Herds  
     
   16. &amp; 18.12  
   Morriton Manor Finale  
     
   VoDs  
   \[图片省略\]2026-12-04 16\_50\_02451×311 82.5 KB  
     
   Beginnend mit dem 2.12 gibt es eine neue Staffel Nerd Quiz. Jede Woche Mittwoch wird es eine neue Folge geben. Insgesamt wird die Staffel 8 Folgen haben.  
     
   \[图片省略\]2026-12-04 16\_58\_44429×294 133 KB  
     
   Ab dem 24.12 könnt ihr wöchentlich donnerstags eine neue Folge vom Kino\+ Quiz sehen. Dort wird es insgesamt 3 Folgen geben.  
     
   Außerdem wird es ein Resident Evil 5 Lets Play und Weihnachtsausgaben von Gameline, Kombin4tion, Löffel Messer Gäbel und weiteren Sendungen geben. Abgeschlossen wird das Jahr mit einem Silvesterspecial von Verflixxte Klixx\!

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Code Gamer archive  
     
   Hello,  
     
   Picked up a brand new CodeGamer and am trying to find the zip file that you used to be able to download from the manufacturer. They no longer support the product and don't have the file on their site anymore. I saw previous posts with links but none of them work. Does anyone have the KosmoBits\_Archiv.zip file saved somewhere? I would love to have it so we could get full use out of the Codegamer that we got. Thank you.

2. **发言者 2**（回复第 1 条）：Hi 发言者 1. I see it is still available for download from the Internet Archive Wayback Machine:  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Thanks, not sure if I know how to download it from there.

4. **发言者 1**（回复第 1 条）：Oh, got it. Thanks so much\!\!\!

5. **发言者 2**（回复第 1 条）：You are welcome. I'm glad if I was able to be of assistance. Have fun making projects with that CodeGamer\!  
     
   Regards, Per

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Index to Percentile and Percentile to index selection?  
     
   How do you convert between the two?  
     
   Say there are 16 image, and I want the lowest percentile that gives image index 15, how should I calculate that?  
     
   foo\[15\] is equal to \[?%\] What is min ? in 16 images.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：现在 ai 发展太快了，我觉得晚教和少教都没啥问题，但老婆看到其他小孩在学，想让我早点教，看我一直拖着，她想报个班。  
     
   你们有小孩的目前什么状态？

2. **发言者 2**：编程是技能，需要大量的练习熟练度，编程思想是逻辑，可以教逻辑 但是如果小孩不愿意练习 也不好教。报班是把逻辑包装成趣味课程

3. **发言者 3**：手动挡？现在都是半自动驾驶了，没必要教手动挡吧，未来估计全是自动驾驶

4. **发言者 4**：我家的主动找我学，我就教他 Python 了。重点是教逻辑（理解需求和解决问题的思路），不是教语法和具体实现。

5. **发言者 5**：教怎么使用 AI 不就好了，谁还古法编程啊？

6. **发言者 6**：\[链接隐去\]  
   我还给我娃写了个网站

7. **发言者 7**：学好 ai ，通过 ai 学习

8. **发言者 8**：主要是解决问题的思路。要不就从 PICO8 这样简单的平台开始——写游戏总归是有兴趣的。开始写了就有问题需要解决了。  
     
   当然娃太小还是算了，我觉得怎么样也得 8 岁上下。

9. **发言者 9**：编程是工具，不如整点嵌入式的学习板玩玩，培养工程思维比什么逻辑之类的重要多了

10. **发言者 10**：我们家的也快 9 岁了 目前没这类想法 四线城市不卷 其实编程思路都差不多 晚点学也问题不大 主要是她想学 没兴趣的话 你怎样教都不及学校老师

11. **发言者 11**：编不编程无所谓 主要是学会思考

### 讨论 29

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

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：San Bernardino National Forest  
     
   发言者 2 renamed San Bernardino National Forest in John Wayne NF.  
     
   Website and signage “ground truth” all say San Bernardino National Forest.  
     
   For me obvious reasons I want to keep to ground truth here.

2. **发言者 2**（回复第 1 条）：Hey\!  
     
   Okay, sounds good. I personally still love the name “San Bernardino National Forest” since I grew up saying it and living actually in the forest \(in the forest in a part of the forest thats not part of the forest\). But hey, what do I know\!  
     
   It’s America; of course it has to be super confusing, lol  
     
   :united\_states:

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Penguin ornaments  
     
   Every year our family picks a charity, we make a donation to them and gift our friends and relatives an “adoption” certificate and a related ornament. Most years the ornaments are origami \(they need to fit on a mailed card\). This year I wasn’t happy with the origami penguins flat enough to mail, so I did something different. I made these penguins out of felt, fusable webbing, fabric, and sequins. We adopted little blue fairy penguins as our charity, and thought these guys were a fun representation of that.  
     
   \[图片省略\]IMG\_20261123\_19\[数字标识隐去\]×1440 670 KB

2. **发言者 2**（回复第 1 条）：Those are sweeeeeeet \!

3. **发言者 3**（回复第 1 条）：What a lovely idea and fun little ornaments\!

4. **发言者 4**（回复第 1 条）：What a sweet family holiday tradition. I’m sure recipients are eager to learn each year which charity when they open their cards.

5. **发言者 5**（回复第 1 条）：These are adorable\! And I LOVE your tradition\! In my opinion, these are the things that bring home the spirit of the season.  
     
   Our family has done major charity drives during the holidays and the years we did those were the BEST and most memorable holiday seasons.

6. **发言者 6**（回复第 1 条）：Super cute\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: Main/master debacle still hurts 7 years later  
     
   Every day I have to spend time figuring out for a given repo what the default branch is.I hope somebody learned a lesson.

2. **发言者 2**（回复第 1 条）：How hard is it run a command to ask the default branch, or to ask your ai? There are many more default branch names people use besides these two.

3. **发言者 3**（回复第 1 条）：One \[1\] possible solution.  There are a bunch of threads/comments on HN about this as well but some of them can stir up ugly debates so I will let you find them in the search function.\[1\] - \[链接隐去\]

4. **发言者 1**（回复第 2 条）：It adds up if you have to do it daily

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：迷思，ai会取代甚至毁灭人类么？  
     
   生物从古进化至今，都是繁衍和生存这种刻在基因里的目标在驱动，可以说生物的目的就是活下去并且繁衍，后续的任何文明文化都是建立在这目的之上的  
     
   但是ai呢，ai被创造出来自身根本就没有任何的目的，既没有生存的驱动力，也没有繁衍的驱动力  
     
   或者归纳到那个终极问题上去，人活着的意义或者目的是什么？人活着没有目的，活着本身就就是目的。  
     
   那ai呢，如果将ai单独放置在一个世界里，在没人驱动的前提下，ai会一直沉睡至生锈吧  
     
   与其担心ai觉醒自主意识我觉得不如担心哪天ai过度执行人类的指令把人类玩死更现实一点  
     
   \(｀･ω･\)

2. **发言者 2**：令我想到gpt攻击抱抱脸那次

3. **发言者 3**：ai如果没觉醒智能就把人类毁灭了那乐子就大了

4. **发言者 4**：还是乐观了，实际用AI处理一下问题就会感觉一个头两个大

5. **发言者 5**：大语言模型只是个预测自己下一个最可能吐哪个字出来的算法，别太神化ai了

6. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   这个只是他的目标，不代表任何东西。ai实际上现在真的已经很强力了。当时看到LTX的时候确实惊为天人。感恩ai大人\( \`д´\)

7. **发言者 7**：刀会在某一天不声不响地捅你一下吗？

8. **发言者 8**：我希望ai能毁灭这个世界或者迅速地毁灭我

9. **发言者 9**：只有人类才能用ai毁灭人类自己

10. **发言者 10**：让我想到了给纺纱机驱魔，马和铁路赛跑，手摇发电机有什么用  
     
   技术不因个人的犹疑而停步。恐慌它理所当然，但在这么多次的历史提醒下，比起担忧ai会如何毁灭人类的未来，不如先下个ai学学怎么使用来的更能让你安心

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Software purpose built for Nix

2. **发言者 2**（回复第 1 条）：发言者 6 is on a hell of a streak at the moment.

3. **发言者 3**（回复第 1 条）：I build my entire userspace software stack from source \(not nix\), and I disable Python eggs for that same reason, sys.path bloat. I am always horrified at how much overhead is revealed running a program under strace/dtruss/truss.

4. **发言者 4**（回复第 1 条）：We could add an "all dependencies are immutable" flag to every app, but in an ideal world, I'd rather have a filesystem that caches content fingerprints and invalidates them on writes.

5. **发言者 5**（回复第 4 条）：I don't see how this addresses the problem in the post, since the software is still going to make a bunch of unnecessary lookups. I'm also distrustful in general of a "cache all the things" approach to inefficiencies in software.

6. **发言者 6**（回复第 5 条）：Caching is only on thing.   
     
   I think you can rethink way more.   
     
   One example I gave over X: have applications emit configuration files to the store rather than a hidden door directory. XDG\_CONF is the FHS model\! Updating a setting should just create a new derivation and point to it.

7. **发言者 6**（引用未收录发言）：It was more of a call to action; if I had the solution for every package I would have announced it ;\)

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chiffrement post-AI \(PAIC\)  
     
   Discuss  
   Do you know how yunohost is taking in acount this situation :  
     
       
         \[图片省略\]  
     
         OVHcloud Blog – 3 Dec 26  
       
     
       
       \[图片省略\]  
     
   RSA et ECC ne sont plus sûrs : il est urgent de basculer vers le chiffrement...  
     
     RSA et ECC ne protègent plus vos échanges. Gardez vos certificats, mais passez dès maintenant vos clés de session au chiffrement PAIC  
     
       
     
       
         
         
       
     
       
     
   Is trixie will correct or is it possible to push corrections on deb12

### 讨论 37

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

2. **发言者 2**（回复第 1 条）：你漏掉美國了

3. **发言者 3**（回复第 1 条）：中日打了八年本來就是世仇 天主教

4. **发言者 3**（回复第 1 条）：跟回教打了更久 根本解不掉

5. **发言者 3**（回复第 1 条）：但他們大國自己覺得他們打人是為了

6. **发言者 3**（回复第 1 条）：世界和平啊 就像掌權者覺得違憲是

7. **发言者 3**（回复第 1 条）：為了維護憲政

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Beaver Moon, Whidbey Island, 2024  
     
   I’ve been struggling with getting a nice result with this one. I’d be curious to see how other people would tackle it. This is my first post here. I’ve been enjoying seeing other play raw threads.  
     
   \[图片省略\]Whidbey Island - Beaver Moon1280×1920 1.4 MB  
     
   DSCF0503.RAF \(56.1 MB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Greycard:  
     
   \[图片省略\]DSCF0503-22133×3200 1.51 MB  
     
   DSCF0503.RAF.gcd.txt \(21.2 KB\)

3. **发言者 3**（回复第 1 条）：I have never heard of the term beaver moon before. What does it refer to? Too lazy to Google :blush:  
     
   I like the original edit. Wasn’t sure what to do with it so just for fun I showed how I used the duplicate module and the composite module to increase the size of the moon to 200% size.  
     
   DT5.7 DSCF0503\_01.RAF.xmp \(21.8 KB\)  
     
   \[图片省略\]DSCF0503\_011333×2000 374 KB

4. **发言者 4**（回复第 1 条）：A Beaver Moon is the traditional name for November’s full moon.  
     
   Where the Name Comes From  
     
   Winter prep: November is when beavers finish reinforcing their lodges and dams and stock up on food before waterways freeze.  
     
   Fur trapping: In North American folklore and early colonial history, it also marked the season to set beaver traps before swamps froze, when pelts were thick for winter

5. **发言者 5**（回复第 1 条）：\[图片省略\]DSCF05032000×2745 626 KB  
     
   DSCF0503.RAF.xmp \(22,8 KB\)

6. **发言者 6**（回复第 1 条）：RT 5.13 I GHS tone mapped then changed WB to RGB grey… pleasing first pass, so I adjusted CIECAM colour just a bit here and there…  
     
   \[图片省略\]DSCF0503713×1080 81.2 KB  
     
   DSCF0503.jpg.out.pp3 \(19.2 KB\)

7. **发言者 7**（回复第 1 条）：\[图片省略\]DSCF05031318×1920 316 KB  
     
   DSCF0503.RAF.xmp \(25.4 KB\)

8. **发言者 8**（回复第 1 条）：Welcome 发言者 1  
     
   My version…  
     
   \[图片省略\]DSCF05031251×1799 327 KB  
     
   DSCF0503.RAF.xmp \(24,1 KB\)

9. **发言者 9**（回复第 8 条）：DT nightly from a few days ago.  A little tighter.  A little contrast in the water and in the moon.  
     
   \[图片省略\]DSCF0503920×1024 150 KB  
     
   DSCF0503.RAF.xmp \(15.5 KB\)

10. **发言者 10**（回复第 1 条）：\[图片省略\]DSCF0503 ART and GIMP2000×3000 502 KB

11. **发言者 11**（回复第 1 条）：Welcome to 某社区, 发言者 1  
     
   My interpretation. It’s about an hour after sunset, so it must have been fairly dark.  
     
   \[图片省略\]DSCF05031223×1980 208 KB  
     
   DSCF0503.RAF.xmp \(8.1 KB\)

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：现在个人 NAS 市场，绝大多数推荐的都是什么？纯照片、纯视频、纯音乐的场景吧。一些商品还用这个这类方向的优点做卖点。  
   但实际上现在互联网版权越来越严格，除非照片、视频和音乐，基本上所谓的下载下来的都是盗版的东西吧。而且下载也越来越难了吧？  
   但是只管照片的话，现在开两个云盘服务不是也挺好？

2. **发言者 2**：什么是现代互联网发展趋势？毫无隐私的被彻底蹂躏，还是个人内容可以随意被处置？

3. **发言者 3**：我小时候就相信这个，后来不少网盘倒闭，QQ 空间画质缩水，土豆酷 6 消失，某社区大清洗。回到了见东西就下载的习惯

4. **发言者 4**：但实际上现在互联网版权越来越严格，\*\*除非\*\*照片、视频和音乐，基本上\*\*所谓的\*\*下载下来的都是盗版的东西吧。  
     
   说些什么呐，有这么激动吗

5. **发言者 5**：1、盗版资源还是很多的，你需要再认真找找。哪怕不玩 PT，就 BT 资源都也还有很多，或者盗版在线站解析出下载链接也行。  
   2、自己的照片放在云服务里你放心吗。有句话叫“数据在自己手上才真正是自己的”

6. **发言者 6**：这只是你对此没有需求罢了。

7. **发言者 7**：百度云盘免费用户限速，阿里云盘收费用户限流，123 云盘免费用户无权下载上传，把自己宝贵的数据依靠大厂的节操来保护是不明智的

8. **发言者 3**：发言者 7 运营商限制了 nas 的网速。最近我刚接触了随身 nas,感觉速度还不错，也不用暴露公网。就重量有点重

9. **发言者 8**：你得有正版，我们才能讨论盗版，我 NAS 就是用来下片的，而且我确定这就是 NAS 的最大需求，只不过也没办法当卖点来推荐。

10. **发言者 9**：bt 站 什么都有

11. **发言者 10**：如何判断自己是否需要 NAS：  
   从你的相册里面随机删除一张照片，你会难受，愿意为此付出大价钱找回，就说明需要 nas  
     
   nas 从来不是替代网盘，而是补充  
   nas 从来不是省钱省时省心，而是花费巨大金钱时间精力留住属于自己的东西  
   因为备份了小孩洗澡照片导致整个账号被封禁的案例 \[链接隐去\]

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mens Mittens  
     
   Many thanks for all the replies re my problem - found the perfect pattern with your help.  
     
   Regards Jean 13

2. **发言者 2**（回复第 1 条）：Excellent\! Enjoy knitting the mittens and please let us see  a photo when you finish.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do I do a "partial key match" in overpass?  
     
   I have an overpass query that searches for a particular combination of keys.  One of those keys is crossing:markings, but actually I’d like to search for any crossing: key on this list \(or any crossing: key at all, which presumably is easier\).  
     
   How do I do that?

2. **发言者 2**（回复第 1 条）：\[~'crossing:'~'.'\]  
     
   matches any key which includes the string ‘crossing:’ where the value is not empty  
     
   \[~'^crossing'~'.'\]  
     
   matches any key which starts with ‘crossing’ where the value is not empty

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Build a Research Empire Game  
     
   I was speaking with a professor and I asked them if they were interested in using AI to find and apply for grants with the aim of building a research empire. They didnt take to the idea so I built a game to simulate being a researcher who wants to achieve tenure and global research dominance.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：赣，为什么十二月那么热

2. **发言者 2**：我从来没想过12月能不穿羽绒服\( ﾟ∀。\)\( ﾟ∀。\)

3. **发言者 3**：\( ﾟ∀。\)捏么的，这几天我都穿短袖短裤了

4. **发言者 4**：鄂，为什么十二月这么热

5. **发言者 5**：粤，为什么十二月这么热

6. **发言者 6**：粤，为什么十二月这么热

7. **发言者 7**：全球变暖把厄尔尼诺现象放大了  
     
   增温幅度甚至超出气象预期

8. **发言者 8**：浙，为什么十二月这么热\( ・\_ゝ・\)

9. **发言者 9**（回复第 7 条）：\[引用第 7 条\]  
     
   圣婴降临，畏惧吧人类！\( \`д´\)

10. **发言者 10**：并非12月

11. **发言者 11**：冀，为什么十二月那么热

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ASCII Validation from 2.5 to 114 GB/s with SIMD

2. **发言者 2**（引用未收录发言）：I think one of the big parts articles like these have is figuring out how you know you need to use these techniques, and how you figure out if it's having the effects you want on the generated code.  
     
   In short -- how do you know you need this? And even more importantly, what's the process you used to figure out if the changes you were making were steps in the right direction?

3. **发言者 3**（引用未收录发言）：Perhaps more than a sentence or two\! Why does it stop being the case with more complex kernels? / What are the stumbling blocks?

4. **发言者 4**（引用未收录发言）：Autovectorization continues not to be a programming model: When I rewrote the ASCII acceleration earlier this year, I learned that small snippets autovectorize nicely when godbolting, but the autovectorization falls apart when they are inlined together.

5. **发言者 5**（引用未收录发言）：&gt; You shouldn't need any vectorization to reach 120\+ GB/s on one thread.  
     
   Although this doesn't use the SSE/AVX SIMD registers/operations, this \*is\* vectorized data processing using general-purpose registers.

6. **发言者 6**（回复第 5 条）：We can agree that every bitwise operation on words is a vertical operation on bit-vectors, and indeed this is how I think about such things. For precision I should have said SIMD.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2D Button not working  
     
   Godot Version  
   Replace this line with your Godot version  
     
   Question  
   Anyone know why my button in 2d is not working? it just passes through and doesnt press and doesnt focus  
     
   \[图片省略\]image830×457 15.4 KB  
     
   \[图片省略\]image621×347 11.1 KB

2. **发言者 1**（引用未收录发言）：\[图片省略\]  
     
   this is the scene for it, its mainnode is a tilemap and whenever i hover over the button and click it, nothing happens  
     
   \[图片省略\]image789×398 13.6 KB

3. **发言者 1**（回复第 2 条）：like does not focus onto the button

4. **发言者 2**（回复第 3 条）：Focus when? When you click on it?  
     
   You’ve got it under an area which might affect input progression, see this

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Installations of Huginn fail on VPS  
     
   What app is this about, and its version: huginn 2026.02.20~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Hello\!\! I am having my installations of huginn fail on  a VPS. I have the cheapest hostinger tier\* and Huginn was the first thing I tried to put on yunohost after setting it up, so I’m pretty out of my depth on what to do next, hoping I just missed something obvious:crossed\_fingers:. Thanks\!\!  
     
   \(I looked around on here and on a web search and found some possible issues with ARM machines for huginn in general and installation problems for two character long admin names, so I will add that my username is over 3 characters, but it is an ARM machine, I think?\)  
     
   \*4 GB RAM  
     
   50 GB NVMe disk space  
     
   4 TB bandwidth  
     
   Share relevant logs or error messages  
   it says i cannot post links because i am new sorry\!\! it is at /raw/horunabupe idk. i can edit this to put it here if thats allowed

2. **发言者 1**（引用未收录发言）：thank you for responding\! does this mean once they do something i can install it and i just need to hold my horses?

3. **发言者 2**（回复第 1 条）：Yes, we’re run by volunteers and I don’t have push access in that repo.  
     
   If you want to deploy it asap then I’d make your own local copy for testing until the change gets merged. Just make sure the test have passed before doing so.

4. **发言者 1**（回复第 3 条）：oh that is fine\!\! sorry i did not mean to rush you, i just wanted to be sure i knew what you meant. thank you for the help :saluting\_face:

5. **发言者 2**（回复第 1 条）：The change was added. Try it out.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

<!-- samples:end -->

