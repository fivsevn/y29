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

采集时间：2026-12-21 12:55:20（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Whats the best image model, based on your experience, not leaderboards?

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Would you like chronological and other sorting options for DirAccess.get\_files, and can this be implemented?  
     
   I am working on a file sorter program, and had to implement the chronological sort manually. I would like this to be a function of get\_files and get\_files\_at, and am able \(have the necessary C\+\+ knowledge\) and willing to try making it happen if there is enough interest and this can be done. Otherwise I’ll just implement the workaround in GDScript as part of the Mouse Potato Universal Plugin.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：KERN - Rugged Smartwatch Concept \| Product CGI  
     
   \[图片省略\]KERN\_031600×901 123 KB  
     
   KERN is a personal concept for a rugged smartwatch: product design, modeling, shading and lighting done in Blender, rendered in Cycles.  
     
   Full project on Behance: \[链接隐去\]  
     
   \[图片省略\]KERN\_021600×2844 321 KB  
     
   \[图片省略\]KERN\_061600×901 153 KB  
     
   \[图片省略\]KERN\_051600×901 108 KB  
     
   \[图片省略\]KERN\_091600×1119 221 KB

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Linear scan register allocation in Datalog

2. **发言者 2**（回复第 1 条）：I used datalog \(through \[链接隐去\] for prototyping register allocation in my compiler recently and it worked pretty well\! I got frustrated writing a bunch of code just to try out various ideas, and writing declarative rules that describe "what" you want without caring much about "how", and then optimizing them or porting slow pieces to normal Rust after, was convenient.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：在家的时候，总觉得我和妈妈分开做不同的事会更有效率  
     
   现在漂泊在外，我是多想再能和妈妈一起包饺子，两双筷子在装猪肉馅的碗里别扭地打架

2. **发言者 2**：\(;´Д\`\)

3. **发言者 3**：流下一滴泪  
     
   \(;´Д\`\)

4. **发言者 4**：想跟我妈一起下厨房了\( ´\_ゝ\`\)旦

5. **发言者 5**：想家了\( ´ー\`\)

### 讨论 6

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

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：手机:iPhone16 ios27.2.1  
   电视:雷鸟电视, 系统版本最新  
   投屏: ios 自带的投屏  
   现象: 手机端显示已经连接, 电视上已经识别,但是一直转圈,黑屏,无声音.  
     
   补充:ipad,电视正常投屏

2. **发言者 2**：同样的问题，蹲…

3. **发言者 3**：iPad 也是 27.2.1 吗？如果不是，那可能是电视上的投屏软件/电视本身不支持新的解码格式\(例如 av1、vp8、9 等）

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Username change on OSM is not reflected here  
     
   What and who is affected by this issue/request?  
   Everyone, presumably  
     
   Where on the platform does it happen?  
   Username on my profile  
     
   How do we replicate the issue?  
   Change the username on the OSM website. Check on the community. It is not updated here.  
     
   Expected behavior \(i.e. solution\)  
   Synchronize usernames with OSM.  
     
   Other Comments  
   I presume if I revoke OAuth authorization for this and re-add it will reflect the new username. I don’t want my posts to be deleted so I don’t know if it’s safe to revoke or not.

2. **发言者 2**（回复第 1 条）：When I changed my \[链接隐去\] display name, I found the forum updated my username when I next logged in, and all my posts were still there. You can log out on the forum via your user icon → “person” icon → Log Out, then re-log-in again.  
     
   \[图片省略\]image659×595 26.5 KB

3. **发言者 1**（回复第 2 条）：That worked, thank you

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Phono stage placement  
     
   Hi there. Although I’ve been on here for a while now this is my first post.  
     
   I’ve just purchased an NPX 300 to complement my system which has presented me with a space issue. I have a single stack and don’t really want to go to two so is there any problems with me putting the NVC TT &amp; NPX TT on the same shelf of my Fraim? I appreciate it’s probably not perfect but wondered if anyone has the same set up and if it causes any sound issues? I can’t find anything online that suggests it’s a big problem so hoped there might be some real world experience out there? I have put them together while I await the new unit and personally I think it looks pretty good.  
     
   Cheers  
     
   Harv

2. **发言者 2**（回复第 1 条）：A phono stage is a very sensitive device it of course takes very low level signals and amplifies them. The actual phono stage elements should be as far as practical from any devices like power supplies that may cause the phono stage to pick up any induced/transmitted noise/hum.

3. **发言者 1**（回复第 1 条）：Thank you. Anyone else?

4. **发言者 3**（回复第 1 条）：I think it should be okay to do this. If you have the NVC TT &amp; NPX under the TT, I would make sure that the PS is on the left so it is furthest away from the arm and cartridge.  
     
   I have my NVC TT and NPX on a separate rack, as can be seen in the pic below.  It is a half-width rack, which I needed due to space issues.  
     
   \[图片省略\]New Curtains @ puddle length1324×1744 400 KB

5. **发言者 4**（回复第 1 条）：Mine is under my ND555 and on top of the TTPS/speed control for my Rega TT in a fraim rack. NAP 500 on the bottom and the other stack has 2xPS555 and 500PS. Hard to escape some sort of PS.  
     
   As others have said it likely will be fine and you can always tweak if you have noise.

6. **发言者 5**（回复第 1 条）：Best to just try it and see if you notice any noise?

7. **发言者 6**（回复第 1 条）：发言者 1  
     
   Should be fine Harv - PS on the left  
     
   I used the superline and hicapdr on the one shelf with no issues  
     
   Cheers

8. **发言者 1**（回复第 1 条）：Thank you all for the replies. I’ll be doing some further listening during the week and I’ll hopefully have the new PS all set up over the weekend too.  
     
   Cheers

9. **发言者 7**（回复第 2 条）：OTOH, I have a phono-stage with the PSU in the same case, and that’s of course not a problem.  
     
   Putting both NVC TT &amp; NPX TT will likely work just fine.

10. **发言者 5**（引用未收录发言）：That’s a handsome set-up 某参与者 :\+1:

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：something for the weekend  
     
   Managed to put quite a lot into this one - strong bright colours, camera shake and a pinch of noise.  
     
   Can you pretty it up?  
     
   \[图片省略\]26-12-07\_\_MG\_2613883×1103 162 KB  
     
   26-12-07\_\_MG\_2613.CR2 \(21.5 MB\)  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(21.8 KB\)  
     
   This work is licensed under CC BY-NC-SA 4.0  
     
   \[图片省略\]\[图片省略\]\[图片省略\]\[图片省略\]

2. **发言者 2**（回复第 1 条）：\[图片省略\]26-12-07\_\_MG\_2613\_PIX1676×2058 363 KB  
     
   Hue Rotation works super nicely on this one \!  :slight\_smile:

3. **发言者 3**（回复第 1 条）：DT 5.7 with AgX  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(20.1 KB\)  
     
   \[图片省略\]26-12-07\_\_MG\_2613\_011599×2000 938 KB

4. **发言者 4**（回复第 1 条）：My version. Edited with Ansel.  
     
   \[图片省略\]26-12-07\_\_MG\_26131350×1800 2.66 MB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(17.4 KB\)

5. **发言者 5**（回复第 1 条）：For completeness a trditional render:  
     
   \[图片省略\]26-12-07\_\_MG\_2613\_022000×2453 1.58 MB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(21,2 KB\)

6. **发言者 6**（回复第 1 条）：FerrumPix and GIMP  
     
   \[图片省略\]26-12-07\_\_MG\_2613 \_fx FerrumPix and GIMP2000×3000 787 KB

7. **发言者 7**（回复第 1 条）：\[图片省略\]26-12-07\_\_MG\_26133648×5566 1.4 MB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(27.8 KB\)

8. **发言者 8**（回复第 1 条）：\[图片省略\]26-12-07\_\_MG\_26131223×1980 484 KB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(8.1 KB\)

9. **发言者 9**（引用未收录发言）：Wild result,  
     
   I’ll copy your warning :slight\_smile:

10. **发言者 10**（回复第 1 条）：\[图片省略\]26-12-07\_\_MG\_26131310×1920 596 KB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(57.9 KB\)

11. **发言者 11**（回复第 1 条）：\[图片省略\]26-12-07\_\_MG\_26131249×1800 1.1 MB  
     
   26-12-07\_\_MG\_2613.CR2.xmp \(25,3 KB\)

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：'Remove from Reviews' vs 'Mark as Mastered'  
     
   Hey everyone.  I saw that there were some prior threads or posts on this same topic, so I thought I’d share an FYI that I recently learned from the 某社区 creators.  
     
   Like a lot of others here, I was confused as to why, after I’d Removed a certain vocabulary/grammar from my Reviews, it still kept showing up again, in my Reviews.  I contacted the 某社区 creators, and they told me that I actually have to select ‘Mark as Mastered’ \(and not ‘Remove from Reviews’\).  Hopefully that will indeed fix the problem…TBD. \(though it then still begs the question of 'so what is the purpose of ‘Remove from Reviews?..why have that option at all, and if it doesn’t Remove from Reviews?’\)

2. **发言者 2**（回复第 1 条）：Remove from reviews means removing item from your current review queue, not marking it as mastered.

3. **发言者 1**（回复第 2 条）：Ah…then I wish they made that more clear and said ‘Remove from current review queue’.  Because ‘Remove from Reviews’ \(plural\) implies to me, Remove from \(All\) Reviews.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Morriton Manor Watchparty 🎩  
     
   Zum connecten mit Bohnen in deiner Nähe für das heutige Morriton Manor Finale. :tophat:

2. **发言者 1**（回复第 1 条）：Ich dachte es könnte evtl nett sein, für das heutige Morriton Manor Finale sich mit Bohnen aus der Nähe zu connecten, und dachte um das Main Thema nicht zuzuspammen mache ich ein eigenes Thema hierzu auf :slight\_smile:  
     
   Da ich keine Bohnen in Wien kenne, freue ich mich über neue Kontakte, vielleicht ergibt sich ja eine Watchparty :slight\_smile:

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No acces to server  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   What YunoHost version are you running: last  
     
   How are you able to access your server: Other\(?\)  
     
   Describe your issue  
   The server is not reachable since last night, nor with the webadmin, nor with SH. It stopped just after I made the last updates and while I was downloading a torrent file in tha app transmission.  
     
   Share relevant logs or error messages  
   no acces to log

2. **发言者 2**（回复第 1 条）：Can you connect a keyboard and a screen ?

3. **发言者 3**（回复第 1 条）：Try plugging in a screen and keyboard, and see if something’s displayed:  
     
   If it’s black, the crash is most likely not recoverable and you should power cycle your RPi.  
     
   If something’s displayed, you have a chance at a clean recovery. :slight\_smile:

4. **发言者 1**（回复第 3 条）：Here is the screen’s picture: Lufi

5. **发言者 1**（引用未收录发言）：I only have my 1 terabyte SD card plugged into my RPi, and I’m using the RPi’s original power supply.  
     
   I switched it off and on again; the three raspberries appeared along with some scrolling text that I didn’t have time to photograph, then nothing happened – the red LED flashed slowly and then stayed lit continuously, but the screen remained black.

6. **发言者 1**（引用未收录发言）：I tried again and, following the same sequence, this time the light stayed green with a flashing red light, but the screen remained black after the initial scrolling screen.  
     
   I tried again to see if I could take a photo of it \(the start: Lufi and the quick ending: Lufi \) but this time only the red light is visible.

7. **发言者 2**（回复第 6 条）：This may help  
     
       
         \[图片省略\]  
     
         It's FOSS – 20 May 25  
       
     
       
       \[图片省略\]  
     
   Red and Green LED Lights on Raspberry Pi and Their Meaning  
     
     Raspberry Pi’s status LEDs are a surprisingly powerful diagnostic tool, especially for headless setups.

8. **发言者 1**（回复第 7 条）：Thank you.  
     
   Hey, I removed the switch I’d put between the power cable and my RPi, and it’s working again\! So it must have been that switch that had gone faulty. That meant I could carry on, but I got this message: Lufi

9. **发言者 1**（回复第 8 条）：It worked better this time: I was able to log in: Lufi

10. **发言者 1**（回复第 9 条）：So I went back to the iwebadmin and ran a diagnostic test: but this is what it showed \(I don’t have access to the log page\): Riseup Pad

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to achive a smooth spinng turning motion with a 360 servo  
     
   \(topic deleted by author\)

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Pqaudit – Zero-dependency post-quantum readiness auditor \(code and TLS\)

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 老人是不是都不參加跨年活動？  
     
   最近各縣市的跨年卡司都出來了  
     
   但我看很多老人都說跨年夜要早睡  
     
   不想參加跨年活動  
     
   是不是人一老就不想活動  
     
   你想參加跨年活動嗎

2. **发言者 2**（回复第 1 条）：因為台灣的跨年明星卡司，知名度等

3. **发言者 2**（回复第 1 条）：級跟以前相比實在太爛了，毫無去現

4. **发言者 2**（回复第 1 条）：場看的價值

5. **发言者 3**（回复第 1 条）：有車銀優之類的我可能會出門

6. **发言者 4**（回复第 1 条）：幾歲算老人？

7. **发言者 5**（回复第 1 条）：等你40歲就知道

8. **发言者 6**（回复第 1 条）：會去跨年的不外乎 1.情侶 2.閒家庭

9. **发言者 6**（回复第 1 条）：3.兩人以上閨密 4.三人以上小夥

10. **发言者 7**（回复第 1 条）：是老了不能熬夜，也不想人擠人，也

11. **发言者 7**（回复第 1 条）：不想無效交際，在暖氣房抱棉被看跨

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Playpool \(portal adventure\)  
     
   I’ve made a little animation with my characters, hope you’ll like it  
     
   \[图片省略\]Playpool обложка1920×1080 1.5 MB

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：We have protobuf at home

2. **发言者 2**（回复第 1 条）：This is super cool\! I like that you stuck with the SDL3 naming convention.  
     
   I am confused why you modeled simplepack after messagepack though. Messagepack is self-describing but you don't need that, because you generate the deserializer anyway.  
     
   And did you also explore the idea of just utilizing C23's in-memory structure directly?

3. **发言者 3**（回复第 1 条）：Very cool\!

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：哇大奶

2. **发言者 2**：哇

3. **发言者 1**：哇梅川裤子

4. **发言者 3**：hso

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：现在买小件去拼多多  
   大件去京东，基本不打开淘宝了，主要是打开太卡啦，还弹出来一堆垃圾优惠券，切换底部 tab 有时候还会点到直播要点几下才能出来。  
   最大问题是里面的商品真的不便宜，而且客服明显没拼多多好，所以我基本放弃打开淘宝了。  
   我印象中 2020 年之前的淘宝还是我的主力平台，经常会在上面买小件跟捡便宜货，那会 app 没那么卡，主页还有信息流推荐，我很多的衣服都是在首页买的。  
     
   真的感叹啊，阿里的工程师难道都不用淘宝的吗？设计成这么卡，难道不知道他的用户群体到底是什么人吗？

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Private 3D-Karte von NRW auf OSM-Basis, würde mich über Feedback freuen  
     
   Hallo zusammen,  
     
   ich hab als Privatprojekt eine 3D-Karte von NRW gebaut bzw. gevibecoded, die ich schon lange im Kopf hatte. Sie zeigt Kaufangebote für Immobilien und amtliche Zahlen wie Miete, Kaufpreise und Bodenrichtwert.  
     
   Das Ganze basiert auf OSM, ohne euch gäbe es das nicht. Ich nehme den Geofabrik-Extrakt für NRW und hole daraus die Grundkarte, PLZ-Gebiete, Stadtbezirke und Stadtteile, außerdem Supermärkte, Apotheken, Arztpraxen und Baustellen. Die Kacheln baue ich selbst und sie kommen von meinem eigenen Server.  
     
   Geld verdiene ich damit nicht, es gibt keine Werbung und keinen Account.  
     
   Mich würde interessieren, ob euch an der Karte was auffällt, das falsch oder unsauber dargestellt ist, und ob ihr sowas grundsätzlich sinnvoll findet. Gern ehrlich.  
     
   Link \(UTM-Tracking Parameter entfernt\): \[链接隐去\]

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Qobuz content not available  
     
   The Qobuz website is up.  
     
   But albums show no content.  
     
   Does anyone has the same problem?  
     
   \[图片省略\]Qobuz down525×456 11.7 KB

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Security Alert During System Upgrade: Should I be Worried?  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.46  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: No  
     
   Describe your issue  
   I got an email security alert from around the time I was performing a system update:  
     
   \[链接隐去\] Dec 17 16:12:26 : my\_username : 2 incorrect password attempts ; TTY=tty1 ; PWD=/home/my\_username ; USER=root ; COMMAND=/usr/bin/ss -tulpn  
     
   I don’t remember running that command, but when I check logged in users, login history, and bash history, nothing unusual is present. Should I be worried about system compromise? What is likely to have happened here?  
     
   Share relevant logs or error messages  
   None

2. **发言者 2**（回复第 1 条）：Most likely problem is you’ve run sudo whatever from a user not in wheel group OR you’ve tried to run sudo -u someother\_user not as root.  
     
   All in all - stay vigilant, but these kind of mailing may as well have ‘honest mistake’ roots.

3. **发言者 1**（回复第 2 条）：The thing that worries me is that the only commands I ran that day were:  
     
   sudo yunohost tools update &amp;&amp; sudo yunohost tools upgrade system  
   sudo systemctl reboot

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Macly – A native Mac cleaner and system monitor

2. **发言者 2**（回复第 1 条）：that's cool

3. **发言者 1**（回复第 2 条）：thanks

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Blackfield Demo is out now\!  
     
   Hyped to finally share the first game I’ve spent around 3 years building solo. The demo is out now\!  
   \[图片省略\]IMG\_60771920×1080 408 KB  
     
   Huge thanks to the playtesters from the community\!  
     
   Enjoy — and never stop dreaming, even when there’s no light at the end of the tunnel.  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   Blackfield on Steam  
     
     BLACKFIELD is a dark 2.5D management adventure. Play as Marta, a Harvester in a starving world. Cross dead zones on foot or by vehicle, scavenge ingredients, and turn them into food. When supplies run short, decide who gets help.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：We're probably looking at the end of running "stable versions"

2. **发言者 2**（回复第 1 条）：I’m also hopeful architectures like Sandstorm will make it so insecure user code is less of a problem

3. **发言者 3**（引用未收录发言）：Yeah, that's the direction I've been moving in. Anything I can't try to keep static for a while, I've been trying hard to stop using altogether.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：诶…好想听女孩子哼哼唧唧的声音啊…

2. **发言者 2**：哼哼唧唧那是🐖

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\#\# 背景  
     
   是一个全局的 WEBOS 的 UI，参考了一个名为‘neumorphism’的风格（‘\[链接隐去\] ）  
   细节都是自己像素级手调的  
     
   \#\# 有别的元素，实际操作体验↓  
     
   \[链接隐去\]  
     
   \#\# 期待  
   - 有什么明显问题吗？  
   - 个人感觉如何？  
   - 除了配色，别的任何细节方面，有什么建议吗？  
   真诚感谢  
     
   \#\# 运行时效果图  
     
   \[链接隐去\]  
     
   \[链接隐去\]

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pääkaupunkiseudun kartta rikki  
     
   Hei. Huomasin jotain outoa pääkaupunkiseudun alueella, “pitkiä” teitä ja metsää. Yritin jo revert toimintoa, mutta en saanut kiinni missä muutoskokoelmassa homma on tapahtunut, en ole kuitenkaan itse tätä aiheuttanut, esimerkkinä Way: 1421410921 \| OpenStreetMap . Myöskin HSL- maksuvyöhykkeet heittävät ihan ihmerajoja Way: A \(697076747\) \| OpenStreetMap .  
     
   Pystyykö joku palauttamisesta enemmän ymmärtävä auttamaan, jotta saadaan kartta kuntoon?  
     
   发言者 1

2. **发言者 1**（回复第 1 条）：Nyt näkyy myös joitain polkuja, jotka menee Pirkkolan halki. Tulee mieleen Tampereen läntinen kehätie, joka näkyi kartalla muutamia vuosia sitten ehkä kahdeksan kertaa vieretysten.  
     
   \[图片省略\]Näyttökuva 2026-12-21 \[数字标识隐去\]×832 260 KB

3. **发言者 1**（回复第 1 条）：Onko mahdollista että olisi tämä muutoskokoelma syynä: Changeset: 193559219 \| OpenStreetMap . En uskalla vielä tässä vaiheessa koskea mihinkään.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No sound after connecting NPX 300 to NAC 332  
     
   As i say its all plugged in power lead removed from 332 light are on but no sound?

2. **发言者 1**（回复第 1 条）：okay strange reconnected and it started working  
     
   no idea what happened?

3. **发言者 1**（回复第 1 条）：This thing is amazing\! adding massive dynamics to an already great sound\!

4. **发言者 2**（回复第 3 条）：Stop it… I’m not reading this\! :slight\_smile:

5. **发言者 3**（回复第 1 条）：You’re making me even more excited about my NPX 300, which I’ve already ordered for my NSC 222 and am now eagerly waiting for\! :innocent:  
     
   BTW, have you also tried it with the NSC 222 to compare it directly with the NAC 332?

6. **发言者 4**（回复第 5 条）：\[图片省略\] 发言者 3:  
     
   You’re making me even more excited about my NPX 300, which I’ve already ordered for my NSC 222 and am now eagerly waiting for\!  
     
   WARNING SPOILER ALERT  
     
   Adding a NPX 300 to a NSC 222 is one of the best things you can do, it takes what is already a wonderful piece of kit to the next level and beyond.  
     
   You are going to be grinning from ear to ear, enjoy.  
     
   :smile:

7. **发言者 5**（回复第 1 条）：I just wanted to say that exactly the same thing happened when I connected my 332 and NPX300 for the first time but you can rest easy because it has never happened again. I wondered if the order I first switched on everything caused it or if there is some sort of handshake that needs to happen correctly to switch over to the NPX supply.

8. **发言者 1**（回复第 1 条）：333 has arrived\! going to be a great Christmas here\!

9. **发言者 1**（回复第 1 条）：Just to confirm it sounds amazing. With the 332 and turntable  it was easier to gauge what the improvement was coming from as only one thing changed the pre amp, with the streamer 3 things have changed so less certain what each is doing what but overall the sound is smoother more organic more seprated solid and  definite than the 222 streamer.

10. **发言者 6**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   To me what the NPX300 brings to both the 222 and 332 is dynamic separation and presence. If your speakers are doing that type of thing instruments and singers are more present and defiantly defined and in my system can sound almost like they are there in front of you.  
     
   Is there any danger that it could make some systems sound a bit overwhelming?

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you break down long Japanese sentences?  
     
   Hi everyone\! I’m studying at around N3 level, and long Japanese sentences still slow me down more than anything else.  
     
   My current approach is to find the main predicate at the end first, then work backwards and mark the particles — は、が、を、に、で — and split the sentence at 、 and connectors like て、けど、ので and から. That helps me see which clause modifies what, but I still get lost when there are nested relative clauses modifying a noun.  
     
   How do you break down a long sentence when you read? Do you read it once for the gist and then parse it piece by piece, or do you chunk it as you go? Are there any routines or checks that helped you get faster at spotting the structure?  
     
   I’d love to hear how others approach this, especially if you have a favourite example sentence you like to practise with.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lord Grey trifft keine Schuld  
     
   \[图片省略\]10000249471920×1382 331 KB  
     
   Klassischer STRG\+Z Moment.

2. **发言者 2**（回复第 1 条）：kommt jetzt pro Bild ein neuer Thread? :facepalm:

3. **发言者 1**（回复第 2 条）：Ah sorry… ich bin nicht so oft im Forum aktiv😅 ich werde die dann in einem thread sammeln. Sorry.

4. **发言者 2**（回复第 3 条）：Alles gut :wink:  
     
   Gibt/Gab hier schon mal einen User, der in sehr kurzer Zeit seeeeeehr viele Threads eröffnet hatte, der wurde dann gesperrt :sweat\_smile: nicht, dass dir das auch passiert.  
     
   \(Hat mich nur gerade getriggert, sorry auch von meiner Seite dafür\)

5. **发言者 1**（回复第 4 条）：Danke dir, und sorry fürs triggern😅

6. **发言者 1**（引用未收录发言）：Ah… ich verstehe… wusste nicht, dass Fanart auch da gepostet werden darf. Dann hab ich wieder was gelernt🙂 Vielen Dank.

7. **发言者 3**（回复第 6 条）：Der Link aus dem Stream führt auch in den Thread :slightly\_smiling\_face:

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Solenoid MCV110A Control  
     
   Hello people, hope you are well.  
     
   I am writing to ask about a project that I need. I am Agustin, I am a Mechanical Engineer with some basic knowledge about electronics and programming.  
     
   I have a paver machine \(Dynapac F12W\) with a speed control issue. It has been the same for years, and now I am trying to solve it. The control is made by a dual coil solenoid \(MCV110A Datasheet\) with a potentiometer.  
     
   I have the solenoid new, but the issue is that the machine doesn´t have any of the electronics for that, so I have to make everything from zero. I made a little AI research about how it can be done, but I don´t trust it very much. What I have now is:  
     
   10k potentiometer.  
     
   TVS diode \(for power supply from machine 12v battery\)  
     
   100uf capacitor.  
     
   LM7810 regulator. - stable tension for the solenoid.  
     
   MOSFET IRLZ44N - conmutation/current for each coil.  
     
   Diode Schottky 1N5819 - diode for each coil.  
     
   I need to know if that is in some point correct, if you take something out o put something else to the system.  
     
   Thank you in advance.

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   The control is made by a dual coil solenoid \(MCV110A Datasheet\) with a potentiometer.  
     
   Welcome to the 某社区.  That is a very interesting project, but you did not tell us what you want the solenoid to do and the conditions to do it\! There needs to be a lot more information\!

3. **发言者 1**（回复第 2 条）：Hello Paul, thank you.  
     
   The solenoid controlls an hydraulic motor of the movement of the machine. As I understand it, depending on the current applied to the coils, the solenoid performs a very short movement that controls the engine's hydraulic pressure. It is not a ON-OFF.

4. **发言者 2**（回复第 3 条）：Thank you.  That makes sense.  Now, what measurements of those currents have you done? What is the maximum temperature of the solenoid?  Hydraulic oil can reach way above boiling water temps.

5. **发言者 2**（引用未收录发言）：Can you find a service manual for the machine?  Is/was it a production machine or did a shop create it one-of-a-kind?  And finally, what will an Arduino do in the project?

6. **发言者 1**（引用未收录发言）：Many such machines were produced.

7. **发言者 1**（引用未收录发言）：Like LM317?

8. **发言者 3**（回复第 7 条）：Even 6V regulator should work here.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Playing card holder  
     
   My mother I ves playing cards and goes to play 3-4 times a week so I made her this card holder.  
     
   I couldn’t find cards to display so I put in some Christmas Dad jokes, of course the cards slide all the way down but if I did that how would you read the jokes :rofl:  
     
   \[图片省略\]10000226801920×1446 445 KB  
     
   \[图片省略\]10000226791920×1395 486 KB

2. **发言者 2**（回复第 1 条）：What a thoughtful gift\! And a hilarious action shot\!

3. **发言者 3**（回复第 1 条）：Heh, the dad jokes are hysterical but also stylishly displayed in your mom’s new card holder. Lovely deisgn and execution\!

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: What is your experience with Software Factories?  
     
   Hi HN,If your team is using software factory, can you share your experience with using it?Are you just creating tickets, and they are getting picked up by agents? or are you still using Claude Code to build ticket by ticketI am curious about where we are headed towards and some teams can be far ahead, some others behind.Personally, in the company I work for, ticket to PR pipeline didn't lead to much success, because a lot of times back and forth with the output via GitHub comments are much slower than doing it locally using agents, polishing it, then pushing it.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tale of Zero and Zora needs help  
     
   Heyy\!\!  
     
   \(I don’t know where my previous request went, sorry about that-\)  
     
   Like previously said, my little silly game called “Tale of Zero and Zora” needs a musician.  
     
   For those who don’t know Tale of Zero and Zora: It’s a Zelda Inspired GameBoy-Styled Game about Zero trying to find his lost brother. I already asked for help here with code, and development has been going amazing\! Tho we needs a musician.  
     
   The Music style will probably be either Gameboy-styled retro music or just- music?  
     
   If you wish to help me, my 某社区 is: 发言者 1\!  
     
   Even if you can’t help, I’d love to hear y’alls opinion on this game\! Thank you ^^  
     
   \[图片省略\]Screenshot 2026-11-23 173613930×689 28 KB

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 鼻噴劑成癮？  
     
   如題   
   我之前因為鼻塞問題去看醫生  
   醫生開了類固醇型的鼻噴劑給我  
   我都習慣在睡前噴一下  
   老實說噴完真的很有感 晚上睡覺舒服很多  
     
   但鼻噴劑沒了之後  
   晚上鼻塞好像比之前還嚴重  
   以前好歹還能吸到一點點空氣   
   現在完全沒得吸 翻身也沒什麼用   
   睡到一半還會因為嘴巴太乾醒來  
     
   所以想請教有經驗的大家：  
     
   1. 這樣算是對鼻噴劑產生依賴性了嗎？如果長期用會不好嗎？  
     
   2. 上次回診醫生有提到我下鼻甲肥大  
   這種狀況適合透過開刀處理嗎？還是會有風險？  
     
   謝謝  
     
   -----  
   Sent from Meow某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：葉配帳號又來了? 葉配都去給狗幹啦\!

3. **发言者 2**（回复第 1 条）：隨便查一下這帳號的發文推文 通通都

4. **发言者 2**（回复第 1 条）：在葉配

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Now you can change GNOME default terminal

2. **发言者 2**（回复第 1 条）：2026: GNOME and KDE formally agree that users may, under certain circumstances, wish to open a terminal.

3. **发言者 3**（回复第 2 条）：I'm sure to have missed the snark, because KDE has always been agreeing with users, what with providing Konsole built into Dolphin or even having built-in drop-down Konsole with yakuake.

4. **发言者 2**（回复第 3 条）：I was referring to "The Terminal Intent specification has been accepted after many revisions and reviews from GNOME and KDE folks."  
     
   Of course KDE has had support for third party terminals "natively" for forever but I was making a joke out of the late standardization.

5. **发言者 4**（回复第 1 条）：I hate to be so critical of a beloved piece of software, but GNOME has always been way behind the curve, both UX wise and when it comes to playing nice with other pieces of software. It should not have taken this long to allow users to change terminals, especially when GNOME terminal is so painfully basic.

6. **发言者 5**（回复第 5 条）：Huge exaggeration. You have always been able to use other terminals with Gnome. There just wasn't this "terminal intent" thing.

7. **发言者 6**（回复第 2 条）：At least until the next rewrite of core userspace libraries

8. **发言者 4**（回复第 6 条）：It's been a while since I used GNOME. Sorry. Should've checked that.

9. **发言者 7**（回复第 1 条）：What a time to be alive

10. **发言者 8**（回复第 6 条）：Sure, in the sense that a terminal is just another program, and Gnome doesn't prevent you from running another program. However, AFAIR, there was no way to tell Gnome to use your preferred terminal for its integrations, such as nautilus' "open current folder in your terminal" functionality. Those would still just open Gnome's builtin terminal.

11. **发言者 9**（回复第 5 条）：I might argue that gnome 3 was ahead of it's time when it first came out, but to your point it did stagnate from there pretty quickly.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：不知道各位肥哥有没有体验过既视感这种东西  
     
   今天我和朋友吃烤肉的时候突然有一种既视感，我甚至知道接下来他会夹走一块肉然后说咱们该换烤盘了，啊不对烤纸哈哈哈哈哈，然后我会说等我烤完这几个口蘑  
     
   紧接着我的同伴真的说出了那句话，我都愣住了，我当时正好把夹子伸到口蘑盘子那，吓得我立刻收了回来。  
     
   我觉得这不单单只能用既视感解释了吧，好吓人\(;´Д\`\)

2. **发言者 2**：他发现了他发现了他发现了他发现了他发现了他发现了他发现了他发现了他发现了他发现了他发现了他发现了

3. **发言者 3**：印象中前几年有未经完全证实的理论说，潜意识会预测未来可能发生的事，然后就会在某些时候产生奇怪的既视感\( ﾟ∀。\)77

4. **发言者 4**：概率！很神奇吧，说不定只是碰巧呢\( \`\_っ´\)

5. **发言者 5**：某种意义上的潜意识和预知梦\( ﾟ∀。\)  
     
   之前的研究好象是大脑根据你的心理活动、习惯等通过梦境告诉你某件事情，然后当你真的因为心理活动和习惯而走到那一刻时就会产生既视感  
     
   以前我还偶尔会出现一次，就是当事情真的发生的时候我会意识到这件事我梦到过\( ﾟ∀。\)，时间短则几天长则几年  
     
   具体表现是假设12/2凌晨我梦到了我12/11去吃鸡盒且开盖时发现鸡盒仙人多给我一个腿，但12/2早上我极大概率不记得梦到这个内容（一般是与梦境上下文毫不相干的唐突画面），然后我12/11去吃鸡盒且开盖时发现鸡盒仙人多给我一个腿的时候我就会有种闪回的感觉是这件事我梦到过，清楚知道是在哪一个梦里看到过的\( ﾟ∀。\)  
     
   不过自从我有意识的记住这种事之后就再也没发生过了\( ´\_ゝ\`\)

6. **发言者 6**：经常\( ﾟ∀。\)77

7. **发言者 7**：经常\( ﾟ∀。\)

8. **发言者 8**：其实是上层叙事在后台调皮

9. **发言者 9**：轻小说叙事

10. **发言者 10**：预言天赋肥ᕕ\( ᐛ \)ᕗ

11. **发言者 11**（回复第 9 条）：\[引用第 9 条\]  
     
   更像是克苏鲁小说吧

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：这个截图太丑，有些场景还不想就这样发出去。。。

2. **发言者 2**：主要是这个屏幕比例没有其他设备啊，只能裁切损失画面内容。

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[neu\]Vektordatenverarbeitung bei \[链接隐去\]  
     
   Guten Abend zusammen,  
     
   heute ist mir eben aufgefallen, daß \(hier, bei mir\) z.B. bei bei OpenStreetMap anscheinend datentechnisch nun Vektordaten ausgeliefert werden, und keine Rasterkacheln mehr? Sehe ich das richtig?  
     
   fragende Grüße  
     
   Sven  
     
   PS: Meine Frage ist nur wegen Reiner… “Reiner Neugier” :slight\_smile:

2. **发言者 2**（回复第 1 条）：das kannst du umstellen, gibts schon länger, Rastertiles gibt es aber noch.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Harvey Goldsmith RIP  
     
   Harvey Goldsmith obituary: music promoter who masterminded Live Aid  
     
       
         \[图片省略\]  
     
         \[链接隐去\] – 17 Dec 26  
       
     
       
       \[图片省略\]  
     
   Harvey Goldsmith obituary: music promoter who masterminded Live Aid  
     
     Impresario who specialised in the spectacular and organised tours for many of the world’s biggest rock stars dies aged 80

2. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I wonder if the music industry will genuinely appreciate what it’s lost  
     
   Highly unlikely. But on Live Aid I can just imagine him clashing with Geldolf\!

3. **发言者 2**（回复第 1 条）：Blimey. I didn’t realise he was still alive. One of The Names  in the rock music storybook.  
     
   And so The River runs…  
     
   RIP.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Masking exercise  
     
   A7V02544.ARW \(40.2 MB\) - This file is licensed Creative Commons, By-Attribution, Share-Alike.  
     
   Hello. I am proposing a playraw specifically to test masking scenarios. I know the next dt coming out very soon will have Daniele’s mask rework, and I think there’s also an upgrade coming to how AI masking works, but haven’t seen it yet.  
     
   \[图片省略\]Screenshot 2026-12-17 1337141620×1281 1.15 MB  
     
   This example is something where I think AI masking would be wonderful if it worked well, but my extremely naive usage - simply one-clicking the bird - creates a very imprecise mask. In yellow above, I am highlighting were both parts of the subject are not included in the mask, as well as parts of the background are included - both of which are undesirable. I think it also doesn’t help here much to use parametric \+ drawn options because the subject and background appear to not be sufficiently distinguished in JzCzhz channels, as far as I can tell.  
     
   So have fun as you wish, but if you can: please share how to make the cleanest mask possible.

2. **发言者 2**（回复第 1 条）：This one is tricky. I didn’t manage to get a result worth showing but a trick that helped a bit is temporarily boosting the contrast like crazy to help the AI mask. e.g. using one instance of color balance rgb to boost the contrast, then using a module above that to create the AI mask. It feels like the AI mask uses a too coarse “grid”/resolution though.

3. **发言者 3**（回复第 1 条）：Took me 30 minutes trying to figure it out, checked channels, some tricks, the AI mask, nothing. Then I just traced it manually in 5 minutes, perfect\! :slightly\_smiling\_face:  
     
   As an exercise, the challenge is fine, but you should explain why you need to mask the bird so precisely. Maybe you wouldn’t even need a mask, or at least not one that detailed.  
     
   A7V02544.ARW.xmp \(21.0 KB\)

4. **发言者 4**（回复第 1 条）：RAWmakase: Object mask, one click.  
     
   \[图片省略\]Screenshot 2026-12-17 alle 15.10.573608×2132 10.2 MB

5. **发言者 5**（回复第 4 条）：I am defeated in Darktable with this, but RAWmakase looks good.

6. **发言者 6**（回复第 2 条）：What a great idea, thanks for that.

7. **发言者 7**（回复第 1 条）：My take:  
     
   \[图片省略\]Bird\_PIX2058×1441 538 KB  
     
   Less than a minute, no masking.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Flower and Vine Christmas Tree Cards - Holiday Make-Off 2026  
     
   This year I made most of my Christmas cards using white ink on dark red paper. To make these trees I started with a light pencil outline of a triangle, and filled it in with freeform vines and flowers. It took a while, but it was an enjoyable zen project \(especially while listening to an audiobook\). I experimented with different pen nib thicknesses. The thinner the line, the more detailed the design, the thicker the line, the faster it was to draw. I liked the mid range thickness \(0.7mm\) best. I’m very pleased with how they turned out, and I really enjoyed drawing them.  
     
   \[图片省略\]IMG\_20261220\_1307546291920×2560 798 KB  
     
   \[图片省略\]IMG\_20261123\_12\[数字标识隐去\]×1440 667 KB

2. **发言者 2**（回复第 1 条）：These are beautiful\!  I can’t believe how many you did - I admire your patience\!

3. **发言者 3**（回复第 1 条）：oh my goodness\!  
     
   I thought you had stenciled them when I saw them in the gallery\!  
     
   GORGEOUS &amp; well done\!\!  I admire your dedication to your craft~

4. **发言者 1**（回复第 1 条）：发言者 2 发言者 3  Thank you\! I was surprised that I still found these enjoyable after making so many. Usually I get bored and impatient with things like this, but for whatever reason I found it relaxing this year.

5. **发言者 4**（回复第 1 条）：These are gorgeous\!

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Agent Skill for Brazil's Alphanumeric CNPJ

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 鑑定朋友姪女的男朋友  
     
   夾小咩昨晚受邀到朋友家吃火鍋。  
   剛好朋友的姪女也帶了男朋友回家。  
   因為姪女的爺爺奶奶都已經不在了，而我又跟他們家認識多年，某種程度上也算是看著這個孩子長大的，所以這次鑑定未來姪女婿的任務，就很自然地落到我身上了（笑）。  
     
   夾：妳們是怎麼認識的？  
   男友：交友軟體。  
   夾：喔，騙砲軟體喔？  
   男友：不是啦，是交友軟體。  
     
   夾：那你目前做什麼工作？在哪裡上班？  
   男友：我在 XX 上班，職位是 XXXX，工作地點在 XX。  
   聽完的瞬間，我腦袋已經自動跑出那個職缺的市場薪資、待遇行情，以及這個職位未來的薪水天花板。  
     
   夾：那你現在住哪裡？  
   男友：在公司附近租了一間小套房。  
     
   夾：那你是哪裡人？  
   男友：我家鄉在 XX，家裡有自己的透天厝……  
   爸爸工作是做xx。媽媽是做xx  
     
   ....跳過省略半小時對話……  
     
   整個過程中，男方的回答其實都算誠懇，沒有刻意隱瞞，也沒有過度包裝自己。  
     
   只是，從他的語氣、回答的方式，以及偶爾補充的幾句話裡，我隱約感覺得到，他似乎也知道自己的條件並不是特別突出。  
     
   甚至帶著一點點不自信，像是擔心自己的工作、收入或家庭背景，會不會因此被看輕。  
     
   這種感覺，其實不用特別說破。  
     
   但夾小咩其實問前面幾個問題..之後。  
     
   我就不太想繼續聊了~  
     
   因為..覺得男方就大概那個樣子  
     
   晚飯結束後...  
     
   我沒有給朋友評價。  
     
   也沒有給姪女意見  
     
   朋友事後~~也沒有問我對她男朋友評價如何？  
     
   姪女都已經是成年人了，感情生活有自己的選擇，當長輩的也不需要事事干涉。

2. **发言者 2**（回复第 1 条）：人生好難

3. **发言者 3**（回复第 1 条）：男女板發過了

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Blender - BA25-25 Procedural  
     
   \[图片省略\]25 Blender-Procedural3000×3000 1.38 MB  
     
   This takes me back to my roots. Way back in the pre-2.8 days I made a “galactic blender” using the particle system and Blender Render \(wow remember that…\). So I thought I’d try it again for BA25.  
     
   The 2.8\+ particle system is actually worse than the pre-2.8 one since we’re moving to GN. But it was interesting to try and pull this off with the good ol’ \(annoying\) particle system. :joy:  
     
   The interest/color is entirely from the compositor though. The raw image looks pretty terrible. LOL  
     
   \[图片省略\]25 Blender-Procedural3000×3000 861 KB

2. **发言者 2**（回复第 1 条）：I always love returning to a concept, nice work\!

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Jobs We've Had" ATCs  
     
   For a trade on a different site, I made cards for a theme on “jobs we’ve had.” I have had many, many jobs, so I picked 2 of my jobs that I thought I could make a joke about \(well, it was funny to me, lol\), and 2 of the jobs I really enjoyed. Here are the cards. Each card has some information about the job on the back.  
     
   Naval Reservist—RMS Clerk  
   “I sailed a desk for 7 years” :joy:  
     
   Front:  
     
   \[图片省略\]20261218\_1039171920×1426 474 KB  
     
   Back:  
     
   \[图片省略\]20261218\_1040511920×1371 636 KB  
     
   Pizza place at mall food court  
   The best thing about the job had nothing to do with the job lol  
     
   Front  
     
   \[图片省略\]20261218\_1038571920×2639 1.09 MB  
     
   Back  
     
   \[图片省略\]20261218\_1040431850×2755 795 KB  
     
   Library Programming Assistant  
   Front  
     
   \[图片省略\]20261218\_1116111920×1400 663 KB  
     
   Back  
     
   \[图片省略\]20261218\_1042111920×1371 603 KB  
     
   And my favourite job ever, teaching swimming lessons to adults.  
     
   Front  
     
   \[图片省略\]20261218\_1039051870×2616 1.18 MB  
     
   Back  
     
   \[图片省略\]20261218\_1040581920×2707 813 KB

2. **发言者 2**（回复第 1 条）：What an interesting way to look back at your working life\!  
     
   I was a teen lifeguard in beautiful, sunny Panama. I can relate to anything working around water. What an accomplishment to be able to give skills to a person that will last a lifetime.

3. **发言者 3**（回复第 1 条）：I think these are my outright favorite of your ATCs in memory.

4. **发言者 1**（回复第 1 条）：Thank you so much, 发言者 2 and 发言者 3 . I tried to copy the amazing background of the turtle ATC I received a while back, but I guess the larger squares didn’t quite do it for the optical illusion. I will likely try again.

<!-- samples:end -->
