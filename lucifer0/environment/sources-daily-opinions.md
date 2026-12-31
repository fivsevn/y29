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

采集时间：2026-12-31 13:48:07（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Flashing prompt  
     
   I do the steps listed in the help forums and it does not help  
     
   I am on a MacBook air running Big Sur trying to run 3.2.11  
     
   When I click on the ide, all it does is pulse.  
     
   I am connected to the internet so what do I do

2. **发言者 1**（引用未收录发言）：That did it.  
     
   I downloaded 2.3.8 and it launched  
     
   so now i need to LEARN this stuff  
     
   thank you 发言者 2

3. **发言者 2**（回复第 1 条）：You are welcome. I'm glad it is working now.  
     
   If you get stuck in your learning journey, we're always here to help.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Database and multiplayer  
     
   Godot Version  
   4.8  
     
   Question  
   Where can I find a database to store all of my player data? I also need a free multiplayer system that can support up to 10 people in a lobby. I’m looking for one that is like GDSync with its ease of use, but also can support more than 4 people for the free tier.

2. **发言者 2**（回复第 1 条）：There’s no such thing as “free” multiplayer. If you don’t want to pay for server hosting, then make your game P2P, but keep in mind all the security implications.  
     
   As for the database, if you want to store them locally, use SQLite, otherwise Postgres is quite nice.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: I'm sick of the AI witch hunters  
     
   The people who turn up in the comments and say any use of AI makes your work slop.The people who accuse you of using AI like it’s a bad thing.The people who don’t actually know what AI can do and not do, they think that AI is magic and zero thought is required.The people who actively devalue the work and the person because AI was used.They’re witch hunters. An AI lunch mob. I’m sick of their snide judgements, made from a position of ignorance.We need to start calling out these people.We need to stop apologizing for using AI.We need to take pride in our AI work.We need to stop jetting the AI witch hunters control the narrative.Name such commentary for what it is …. low effort AI witch hunting.

2. **发言者 2**（回复第 1 条）：I don't think it's a bad influence, even from an AI-forward standpoint. Slop should make people feel insecure, and inspire them to create more thoughtful things. Anyone using AI, even tastefully, should disclose it to their audience to get past the speculation. There's no need to steal Claude's valor.If you don't hide sloppy work, then you have nothing to be ashamed of.

3. **发言者 3**（回复第 1 条）：If people can tell the work was done by AI, doesn’t that imply that it's of lower quality or has an unnatural look? Isn’t it right to call that out?If the person using AI is taking the care you claim, the reader/viewer/user shouldn’t be able to tell, unless it’s disclosed.

4. **发言者 1**（引用未收录发言）：Where else do we tolerate relentless attacks from those who think differently?

5. **发言者 1**（回复第 3 条）：You just precisely validated everything I said.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Conflicting features on one object? \(building=yes and natural=water\)  
     
   Is it possible for an OSM feature to have two conflicting key values?  
     
   For example, building=yes and natural=water?  
     
   I used the following in Overpass:  
     
   \[out:json\]\[timeout:25\];  
     
   nwr\[‘building’=‘yes’\]\[“natural”=‘water’\];  
     
   out geom;  
     
   And found 2,672 features with - what I consider - to be an impossible combination of tags.  
     
   Or am I wrong and is it possible for something to be a building and water at the same time?

2. **发言者 2**（回复第 1 条）：This combination is definitely wrong. For example, I can imagine natural=water \+ water=wastewater \+ man\_made=clarifier, but nothing with building and water.

3. **发言者 3**（回复第 1 条）：sharing nonbroken query:  
     
   \[out:json\]\[timeout:25\];  
   nwr\[building=yes\]\[natural=water\];  
   out geom;

4. **发言者 3**（回复第 1 条）：\[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   OpenStreetMap  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
   this does not look utterly unreasonable  
     
   \[图片省略\]screen-2026-12-29-21-50-54970×587 302 KB  
     
   but most are mistagged clarifiers not looking like buildings at all, almost all at wastewater treatmenty facilities

5. **发言者 4**（回复第 4 条）：Or a trickle filter. Not sure I could always tell the difference.

6. **发言者 2**（回复第 4 条）：I wouldn’t tag such clarifiers with natural=water, because they isn’t open water bodies. I would tag them man\_made=clarifier.

7. **发言者 3**（回复第 6 条）：See Key:water - OpenStreetMap Wiki  
     
   and Tag:water=wastewater - OpenStreetMap Wiki

8. **发言者 2**（回复第 7 条）：And? We already has man\_made=reservoir\_coveredexactly for the same reason: they isn’t open water bodies, that normally expected from natural=water.

9. **发言者 5**（回复第 1 条）：I have noticed that some clarifiers are having roofs added or removed, e.g. this one: Way: 472648044 \| OpenStreetMap and the smaller pair immediately to the north. You can see the change if you compare the different overhead photos. I don’t know the exact purpose of the roofs but may be to contain smells, and keep out insects and birds.

10. **发言者 2**（回复第 9 条）：Perhaps it is better to tag them with covered=yeswithout any building.  
     
   P. S. I think that water=wastewateris ugly solution; the key was chosen mostly for renderers. The same as reservoir\_type=tailings.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：小肥初试酒心巧克力

2. **发言者 1**：两百多一大盒

3. **发言者 2**：是我第9\[1,10\]喜欢的醉酒串

4. **发言者 3**：所以里边真是梦之蓝吗

5. **发言者 1**：这酒好辣

6. **发言者 4**：小时候过年家里还会专门买酒心巧克力，吃完晕哄哄的，但是肥哥的这种造型比小时候的更独特诶\(\`ᝫ´ \)

7. **发言者 1**：分享图片

8. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   这个啤酒的还可以，不辣

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：As a beginner, where to find daily immersion?  
     
   Hey everyone\!  
     
   So far I’m doing my daily WaniKani and 某社区, but I really feel like I should be doing reading/listening.  
     
   What would be some good daily ressources to do that as a N5 learner ?  
     
   Thanks

2. **发言者 2**（回复第 1 条）：I use two free resources  
     
   Tadoku - They have free ebooks which are graded readers \( Free Tadoku Books - にほんごたどく \)  
     
   Daily Dokkai - Reading Passages by JLPT Levels \(\[链接隐去\]  
     
   Listening - 某社区 toikawa Japanese \(\[链接隐去\]

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   kitsunekko  
     
   just to drop this in, Jimaku has all of kitsunekko and much more \(and much more recent stuff\) - especially for current anime, you can often find Japanese subs on the day of airing already  
     
   Also you can request missing subtitles on their 某社区 and so far someone always uploaded them within 1-2 days of me asking  
     
   That place has really been a life-changer for me

4. **发言者 4**（回复第 3 条）：\(Just posting here to say I edited your post to take out the direct link. I’m pretty sure subtitles are still copyrighted material so we gotta remove the link, sorry\! :person\_bowing:\)

5. **发言者 3**（回复第 4 条）：sorry I could’ve spend 10 seconds thinking about it before posting :sweat\_smile:

6. **发言者 5**（回复第 3 条）：Thanks :heart::heart:  
     
   This will be life-changing.

7. **发言者 6**（回复第 1 条）：Short graded stuff on repeat worked better for me than jumping into native stuff and drowning in lookups. Ten minutes you can follow beats an hour you can’t.

8. **发言者 3**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring AF.  
     
   Well so is most learner content, you can’t really have woah-tier stories on 800 vocab  
     
   It’s just a phase one has to get through

9. **发言者 7**（回复第 1 条）：TADOKU

10. **发言者 7**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring  
     
   first thing is you are wrong.  
     
   second and third are yes you are wrong x2  
     
   xD

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New house and new acoustics  
     
   Hi all  
     
   I’ve recently moved house and just getting the system back up and running. Many better sound characteristics in this new room but a few things need some tweaking also.  
     
   \[图片省略\]IMG\_11535712×4284 4.25 MB

2. **发言者 2**（回复第 1 条）：With room acoustics you never know until you hit play, but from the picture it certainly looks promising. Hope it all works out for you.

3. **发言者 3**（回复第 1 条）：Those mains cables feeding the sockets should be fixed or buried in the wall or inside trunking. :thinking:

4. **发言者 1**（回复第 3 条）：\[图片省略\]image2160×3840 908 KB  
     
   Why? I’d love to see you try and get two sets of 10mm cable into a double sockets. It’s not visible with the Fraim in position. It’s arraigned like this deliberately.

5. **发言者 4**（回复第 1 条）：Anyway…  
     
   New houses ,music rooms are always a challenge , positives and negatives.  Great if you enjoy the challenge of maximising the enjoyment . Ive done it 10 times over the years and learnt loads over that time.  
     
   Looks like a nice space with some nice bits already in place .

6. **发言者 5**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I’ve recently moved house and just getting the system back up and running. Many better sound characteristics in this new room but a few things need some tweaking also.  
     
   That looks like serious system. Can you tell us what are the components of your system?

7. **发言者 6**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Yes I have the TV sound able to come out the speakers also.  
     
   Lovely, a very nice set up indeed. My understanding of the T&amp;E is the same as yours. If it was fitted by an electrician then I wouldn’t give it another thought.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sift: the Lisp formatter I kept trying to write \(\+lint \+LSP\) Scheme, Common Lisp, ELisp, Racket

2. **发言者 2**（回复第 1 条）：You forgot to check that you're the author of this article:  
     
   &gt; Copyright ... 发言者 1

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：，我不知道我的协议如何，有 网友想试一试嘛，低价试一试，不知道真假，我的没有机会测试

2. **发言者 2**：你自己没机会测试啥意思，找 网友当试验品是吗，还是付费的

3. **发言者 3**：不要遮遮掩掩，直接说几楼打广告。

4. **发言者 4**：低价是多低价，建议直接说

### 讨论 10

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

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Save One Movie\!  
     
   Durch ein andere Forum bin ich auf ein cooles Game aufmerksam geworden: man pickt sich von 1970 bis 2025 jedes Jahr einen von pro Jahr ausgewählten Filmen heraus. Und anschließend lässt man alle Kandidaten in einem Deathmatch gegeneinander antreten.  
     
   \[链接隐去\]  
     
   Bei mir hat sich zum Schluss „Jurassic Park“ gegen den ersten „Terminator“ durchgesetzt. Desweiteren kann man das auch mit Games, Serien und Musik machen.

2. **发言者 2**（回复第 1 条）：Bei mir war das Finale Into the Spider-Verse gegen LotR: Return of the King \(Spider-Verse gewinnt\).  
     
   Sind das die erfolgreichsten Filme der jeweiligen Jahre oder die nach IMDB bestbewertetsten?

3. **发言者 1**（回复第 2 条）：Keine Ahnung wonach das sortiert wurde. Ich prangere ja eh an, dass bei 1996 „From Dusk Till Dawn“ nicht dabei war.  
     
   Edit:  
     
   Habe nun auch mal die Serien gemacht und am Ende hat „Supernatural“ gegen „Buffy“ gewonnen.

4. **发言者 3**（回复第 1 条）：Bei den Filmen hat Das Leben des Brian vor Mulan gewonnen :muscle:  
     
   Mulan ist halt bei mir Nostalgie pur, sonst wärs zwar auch noch weit, aber nicht so weit gekommen.  
     
   Bei den Spielen gewann gerade The Legend of Zelda: Twilight Princess gegen Hollow Knight.  
     
   \(wobei mir eventuell Silksong mehr gefällt als Teil 1, flog aber vorher gegen TP raus\).

5. **发言者 4**（回复第 1 条）：Ich habe bei Rocky vs Lebowski aufgehört, es tut zu weh. :beansad:

6. **发言者 5**（回复第 1 条）：Ich hatte die üblichen Verdächtigen als Sieger gegen der Pate 2.  
     
   In manchen Jahren war das ziemlich schwierig, in anderen war da für mich kaum ein Film dabei den ich auch nur gut fand.

7. **发言者 6**（回复第 1 条）：Am Ende ist es bei mir The Dark Knight gewesen  
     
   \[图片省略\]grafik1920×847 75.6 KB

8. **发言者 6**（回复第 1 条）：Die Entscheidung tut echt weh, sind beides sehr gute Serien:  
     
   \[图片省略\]grafik1920×1142 118 KB  
     
   Die letzten 3 waren, Avatar, the Pitt und FMA Brotherhood und FMA hat gewonnen  
     
   \[图片省略\]grafik1920×893 85.8 KB

9. **发言者 2**（回复第 8 条）：The Pitt ist so gut\! :beangasm:  
     
   Nächste Woche neue Staffel\!

10. **发言者 6**（回复第 9 条）：Ich weiß, bin so heiß darauf :star\_struck:

11. **发言者 1**（回复第 1 条）：Hier auch nochmal meine jeweiligen Sieger in der Übersicht:  
     
   \[图片省略\]SaveOneResults1920×357 94.5 KB

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I'm Learning Godot By Building My Game  
     
   Godot Version  
   I am working in Godot 4.8  
     
   Question  
   I am wanting to learn how to build an NPC that wanders around and can face the player when they interact with the player. I have a basic interaction built into the game where you can interact with the NPC and it will print a word in the output, but I want the NPC to walk around too to make the world feel more alive. I figured that through asking questions and using what I am given I can learn how to program better. I already have some of the code built from a program I was doing that taught basic game coding.

2. **发言者 2**（回复第 1 条）：If your really new to godot, it would probably be best to try it out in seperate projects first. Make a new project and do that one task your working on, following online tutorials and guides, and once your satisfied, then you impliment it.

3. **发言者 1**（回复第 2 条）：I did a few tutorials building small stuff here and there, but wanted to try building something a little bigger that I could do as smaller projects that could be used as building blocks to something. It’s more of a way to keep my focus better. I do still try out some codes on smaller stuff and use tutorials for stuff. The hard part is most of them are done with older versions of Godot.

4. **发言者 3**（回复第 1 条）：One way to do this would be to pass the global position of the interactor\(player\) to the interact able. Then using that setup an if statement to change your sprite to update to the right orientation \(assuming it’s a sprite sheet. If the sprite doesn’t change then you could just use look\_at\( \) with the position you want to look at.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Cross-timezone airport transfer deadline checker and bag rules

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Servidor de teselas en lenguas de España  
     
   Hola\! Estoy desarrollando una app de mapas y me gustaría poder utilizar teselas en las diferentes lenguas de España. ¿Sabéis si existe algún servidor \(libre y gratuito\) de teselas en castellano, catalá, euskera o galego? Un servidor de teselas que permita mostrar mapas con los nombres en un idioma de España y además en el idioma local \(como por ejemplo el mapa en alemán \[链接隐去\]  
     
   Si no existe tal servidor, ¿sería factible montar un servidor de teselas en lenguas de España en algún servidor de OSM España? He visto que hay herramientas como Switch2OSM \(\[链接隐去\] que permiten montar un servidor de teselas de forma relativamente sencilla y eficiente.  
     
   Gracias, Gonzalo.

2. **发言者 2**（回复第 1 条）：Mira por un provider de telas vectoriales. Contienen varias lenguas dentro.  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Vector tiles - OpenStreetMap Wiki

3. **发言者 1**（回复第 1 条）：Muchas gracias 发言者 2, 某参与者, 某参与者 por vuestras propuestas\!\! Desconocía estas soluciones de teselas vectoriales, OpenFreeMap, MapLibre, etc. Les voy a echar un vistazo para ver cómo las puedo integrar en mi app. Gracias de nuevo y un saludo\!

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：摸鱼迷思：现充进行活塞运动的时候，戴套与否会不会影响到快感\( ﾟ∀。\)

2. **发言者 2**：问

3. **发言者 3**：道

4. **发言者 4**：道

5. **发言者 5**：道

6. **发言者 6**：道

7. **发言者 7**：等我今晚和我JK黑丝巨乳小女友试完告诉肥哥\(ﾉ\)\`ω´\(ヾ\)

8. **发言者 8**：等我今晚和MtH试完告诉肥哥\(ﾉ\)\`ω´\(ヾ\)

9. **发言者 9**：等我今晚戴套手冲完告诉肥哥\(つд⊂\)

10. **发言者 10**：\(\*´ω\`\*\)stY酱，今晚我们就拿这个做课题好好实验一下好不好喵

11. **发言者 11**：我的一个现充朋友说会，影响很大

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Portrait Of Myself  
     
   \[图片省略\]Self-Portrait509×339 49.7 KB  
     
   You might be wondering. This is not a self portrait\! Which can be true. But you don’t know if the file got corrupted or even, I thought it wasn’t good enough to show. But two things are for sure. This shows failure and attention. So for me failure is eventual success. The more you fail. the more you get back up and keep going. But in those successions. Failures are more attention seeking. SO much so, that you start regretting, those failures. Like they follow you endlessly and yet have so much motivation in them. So back to your idea of “This is not a self portrait\!” What makes you think that way. Do you see faces everywhere and thought thats how you do it?  
     
   Note: I did want to create. Something big to be here. But those projects end in failure. And this, felt better to put here. Because it feels more human than just what a studio wants.

2. **发言者 2**（回复第 1 条）：9/10 for pseudo-artistic gibberish  
     
   7/10 for color selection

3. **发言者 3**（回复第 1 条）：:grinning\_face: It feels like I’m back at my old job in the sales/marketing departments of a multinational company… I used to hear \(and say\) this kind of nonsense all day long… :grin:

4. **发言者 1**（回复第 1 条）：Yeah I have definitely posted this, in the wrong section or even the whole website. And expected a different audience. I have definitely succeeded and failed at this.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Better than Christmas day  
     
   I bought a lot of knitting patterns on vinted before Christmas only cost a poind.  With postage and protection £4.55. There are 80 patterns and 3 baby books plus an Aran compilation.  The vast majority are baby patterns and kids.  Some delightful vintage patterns too\!\[图片省略\]431401920×2560 762 KB

2. **发言者 2**（回复第 1 条）：What a treasure\! What is going to be the first project?

3. **发言者 1**（回复第 1 条）：\[图片省略\]431411920×2560 685 KB  
     
   \[图片省略\]431421920×2560 736 KB

4. **发言者 1**（回复第 2 条）：\[图片省略\]431431920×1440 277 KB  
     
   Not one of these\!

5. **发言者 1**（回复第 1 条）：Might do this..  love cardies\!  
     
   \[图片省略\]431441920×1440 313 KB

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to install Anubis on SteamOS

2. **发言者 2**（回复第 1 条）：Before reading, I asked myself, "Why would someone host a website on a Steam Deck?"

3. **发言者 3**（回复第 1 条）：I didn't know SteamOS shipped with systemd-sysext. I've been installing stuff in the ~/.local hierarchy or a distrobox

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Windows based music server  
     
   Haven’t been around for a while, I wrote this over Xmas to solve a problem, linking it here in case it’s useful to someone else.  
     
   It’s a Roon like server, organizes a library of local music, plays to squeeze, UPNP/DLNA players. Unlike Roon it’s interface is web based. I have 3 or 4 different UPNP streamers here, so I consider that tested, I can only really test squeeze on my WiiM and sqeezeplay, it works there.  
     
   More details on the linked page. Most of the features are focused on what I use to organize my music, so YMMV.  
     
   Since it’s just a server and a webpage, I can probably build a Linux version if there is demand.  
     
   If you have an llm api account, there is an embedded llm chat, to play or organize the library, it also has an mcp server, if you want to control it through Claude Code or similar.  
     
         
       
         
       Repository  
       
         
           
         发言者 1/music-player-releases  
         
     
       
         
     \[图片省略\]  
     
     GitHub - 发言者 1/music-player-releases: Plays your own music around the house: browser,...  
     
       Plays your own music around the house: browser, UPnP/DLNA and Squeezebox players. Windows download.

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Santa Caws Felt ornament - Holiday Make-Off 2026  
     
   I made this ornament for 发言者 2 in the ornament swap. He took several detours on his flight to her, but made it in the end. Santa Caws is embroidered felt, the lights he is carrying are made of beads and embroidery thread, his legs are wire, and the holly he is standing on is embroidered felt with wire inside to help it hold its shape. It is double sided. I embroidered the feathers with blue. So they would be visible but not distracting. The wings are made of several layers to add more feathery texture. The eyes are also beads  
     
   \[图片省略\]IMG\_20261206\_1511296381920×1440 833 KB  
     
   \[图片省略\]IMG\_20261206\_1511020631920×1440 903 KB

2. **发言者 2**（回复第 1 条）：And I love him\!

3. **发言者 3**（回复第 1 条）：This is so cool.

4. **发言者 4**（回复第 1 条）：You did such a great job\! Santa Claws is so cute and perfect.

5. **发言者 5**（回复第 1 条）：What a great ornament\!  I like the blue embroidery on the wings and the Christmas lights hanging from the beak are a fun addition\!

6. **发言者 6**（回复第 1 条）：So cute\!\! What a neat idea for an ornament\!

7. **发言者 1**（回复第 1 条）：发言者 2 I’m glad you like him \(and that he finally flew to you\!\)  
     
   发言者 6 发言者 5 发言者 4 发言者 3 Thank you\!

8. **发言者 7**（回复第 1 条）：You’ve given such wonderful detail to this crow\! Raven? IRL they are so dark you really have to get the right light to see detail - you’ve really captured that with the blue on black.

9. **发言者 1**（回复第 8 条）：Thank you\! I struggled with getting the right light to photograph the ornament with the details showing, so I guess it’s realistic. :laughing:

### 讨论 21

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

6. **发言者 1**（引用未收录发言）：Bon malgré les avis , j’ai teste et c’est vraiment pas mal \(comme porte d'entrée\). J’ai lui les règles il y a qq temps, j’ai balancé le pdf, il a fait maître du jeu, il nous raconte l’histoire et analyse le tirage des dés. Pas d'erreur et assez pratique.

7. **发言者 5**（回复第 6 条）：J'avais testé ça il y a un moment. C'est assez bluffant au début, puis je pense que tu te rendras compte relativement vite qu'il a des formulations et des tics de langage super relous \(et qui pour moi ont été rédhibitoires\)

8. **发言者 6**（回复第 7 条）：Il faut voir aussi de quelle AI tu parles exactement, quand c'était, quel effort, etc. Par exemple si c'était un Copilot gratuit il y a un an, c'est sûr l'expérience ne devait pas être extraordinaire. Aujourd'hui, je suis étonné des derniers modèles qui répondent instantanément, alors qu'il y a quelques mois à peine ça "réfléchissait" encore quelques longues secondes.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A: 工行 · 科技菁英， 地点在非省会小城市  
   B: 电信 · 客服工程师（直签）， 城市稍微大点，离省会近  
     
   两个 offer 待遇差不多  
   想问问  
   1. 工行科技菁英这个标签实际含金量高不高，内部转省行/总行软开的机会是不是真的可观？  
     
   2. 电信这个客服工程师，有没有实际从这个岗转到正经研发的案例？会不会长期卡在支撑岗？  
     
   3. 这两个长期看，哪个更适合打算安稳在省内发展的人？

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 少子化的原因是台男拒絕行房  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   【求愛不成藉口送飲料！壯碩女脫褲硬上已婚男同事　他崩潰向妻哭訴：我覺得好髒】  
     
   更因此罹患精神疾病...  
   其實如果有病就該看醫生……  
   不然少子化會越來越嚴重……

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Removing a failed my\_webapp install purged coolwsd \(Collabora\)  
     
   What app is this about, and its version: Collabora, 26.04.6~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Hello,  
     
   On 2026-12-24, after a failed my\_webapp install, Collabora went down \(502 on /hosting/discovery\). According to /var/log/apt/history.log, at 12:15:38:  
     
   apt-get ... autoremove --purge my-webapp--3-ynh-deps  
     
   purged not only that app’s PHP 8.6 packages, but also coolwsd \(26.04.7.1\), code-brand, the collaboraoffice\* packages and other Collabora dependencies.  
     
   collabora-ynh-deps \(26.04.6-1~ynh1\) stayed installed, although it depends on coolwsd and code-brand \(with no version constraint\).  
     
   Fix:  
     
   yunohost app upgrade collabora --force --no-safety-backup  
     
   \(the safety backup failed because /etc/coolwsd/coolwsd.xml was gone\)  
     
   After the fix, “apt-get -s autoremove” did not propose removing Collabora. I still marked its packages with “apt-mark manual”.  
     
   Any idea what caused this?  
     
   Thanks\!  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：did you try remove collabora and resintall it ? I have to do this also a week ago…

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cannot upload a .ard file onto the project hub  
     
   Using the Arduino App Lab I downloaded a .ard file from the export tool and it says only .zip files work. I will of course download the .zio file but the project hub should support both.  
     
   -Ts

2. **发言者 2**（回复第 1 条）：Thanks for your report 发言者 1. I have escalated it to the people at Arduino who manage Project Hub.  
     
   I'll post an update here if I receive any news from them on the subject.

3. **发言者 1**（回复第 2 条）：Ok thanks in the meantime it will not be solved

4. **发言者 2**（回复第 1 条）：As I think you have already realized, you can work around the limitation by putting the .ard file inside a ZIP archive.  
     
   Alternatively, you can work around the limitation by uploading the file to the "Downloadable files" section of the project instead of the "Arduino App Lab" section. The "Downloadable files" section accepts files with any extension.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hilfe?\!?  
     
   Hallöchen, Its Bean a While.  
     
   Kurze Frage, ich habe am 17.12 etwas im RBTV Shop bestellt. Dort stand die Sachen sind Vorrätig, nun steht es allerdings immer noch nur auf „Bestätigt“ und es passiert nichts weiter. Bezahlt ist die Bestellung ebenfalls direkt am 17. Das ist leider sehr ärgerlich da es eigentlich morgen nachträglich als Weihnachtsgeschenk verschenkt werden sollte.  
     
   An wen kann ich mich nun wenden, die Bohnen? Oder shopify? um zu fragen wie es denn jetzt ausschaut und wie der Stand der Lage ist.  
     
   LG  
     
   Davio

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tweening variables  
     
   Godot Version  
   4.7.2.stable  
     
   Question  
   Is it possible to tween a variable as you would a node’s property? All I could find was the deprecated “interpolate\_property” method. \(I’d prefer not using func \_process &amp; lerp\)

2. **发言者 2**（回复第 1 条）：Yes but the variable needs to be a class property, i.e. it must be declared outside of any functions.  
     
   Btw where did you find that interpolate\_property\(\) is deprecated?

3. **发言者 3**（回复第 1 条）：Yes, you can use a Tween to animate a variable directly in Godot. Use tween\_property\(\) on a small object or node that holds the variable, or use tween\_method\(\) to update it through a callback. For example, create\_tween\(\).tween\_method\(func\(value\): my\_variable = value, start\_value, end\_value, 1.0\). This avoids writing your own \_process\(\) loop and gives you control over easing and transition types.

4. **发言者 1**（引用未收录发言）：This seemed to work, thank you\!

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A new prediction markets  
     
   Hello Everyone,I am thinking of launching a prediction market using Bitcoin \(BTC\) as a settlement currency.The objective is:\+ Allow BTC holders to potentially grow their BTC holdings by correctly predicting future events.\+ To attract BTC holders to this market \(boosting liquidity\) and later build other applications \(such as collateralized lending, productive deployment of capital to RWA tokens, funding of both for-profit and non-profit initiatives etc.\).\+ To empower BTC holders to build verifiable track records, develop professional skills, and unlock career opportunities in the prediction market and financial trading industries.What do you think about this idea? I'm a Bitcoiner / start up founder who just wants to build applications around Bitcoin to strengthen Bitcoin ecosystem.Please give me your honest feedback.My apologies in advance if this post is not relevant to you.

2. **发言者 1**（回复第 1 条）：Look forward to hearing your honest feedback. Thanks.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Leider wird dein Browser nicht unterstützt  
     
   Warum nicht?…  
     
   Vielen Dank, Mick  
     
   Ergänzung: das betrifft nur das Forum und ich muss das hier mit einem eher schlechten als rechten workaround machen.…

2. **发言者 2**（回复第 1 条）：Keine Ahnung, denn du sagst nicht, welchen Browser du nutzt: Netscape 1.0 von 1999 oder IE 1.0 aus 2000?

3. **发言者 3**（回复第 1 条）：Das Problem ist seit mindestens September 2025 bekannt. Einfaach kein Debian nutzen und gut ist ;\)

4. **发言者 4**（引用未收录发言）：Die Meldung ist über DEIN Browser, willst Du Hilfe bekommen, sollst Du uns sagen worum es geht.  
     
   Wahrscheinlich fehlt OpenGL support.  
     
   Dass die Fehlermeldung nicht besonders hilfreich ist, geben wir zu.  
     
   Übrigens, wie in 发言者 3  Antwort: can you provide a screenshot and precise browser version or your user-agent?

5. **发言者 4**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   p.s.: die Nachricht mit dem screenshot sehe ich hier nicht, ist die aus dem verlinkten thread?…  
     
   Ja: Incompatible browser message unhelpful - \#9 by pnorman  
     
   Und Du darfst ruhig die Info per PM an Paul Norman schicken: Paul Norman gehört zu forums-governance.

6. **发言者 5**（回复第 1 条）：Wenn es mit einem gewissen workaround gerade funktioniert würde ich mal in den Einstellungen zu Deinem Profil schauen, den Mailinglisten-Modus zu aktivieren.  
     
   Profil → Einstellungen → E-Mails  
     
   Dann kannst Du das über Dein Mailprogramm handeln und brauchst die Web-Version mit dem Browser nicht mehr.

7. **发言者 1**（回复第 6 条）：Vielen Dank, das wäre ja ein ganz toller Tipp, wenn ich das denn finden würde.…  
     
   Ich habe da jetzt alles schon mindestens fünfmal angeklickt und finde das nicht.…  
     
   Vielleicht noch mal gaaanz langsam … zum Mitschreiben?… :grinning\_face:  
     
   Vielleicht bin ich auch für heute einfach komplett “durch” und schaue da lieber morgen nochmal.…  
     
   Mick

8. **发言者 5**（回复第 7 条）：\[图片省略\] 发言者 1:  
     
   Vielleicht noch mal gaaanz langsam … zum Mitschreiben?  
     
   \[图片省略\] 发言者 5:  
     
   Profil → Einstellungen → E-Mails  
     
   Ausführlich in der Forenanleitung

9. **发言者 6**（回复第 1 条）：Dein Profil kannst du finden, indem du auf dein Profilbild oben rechts klickst, dann im aufploppenden Menü ganz unten auf die Silhouette einer Person.  
     
   Dieser Direktlink dürfte dich direkt in das Menü bringen, wo du dann unten den Mailinglisten-Modus aktivieren kannst: \[链接隐去\]

10. **发言者 1**（回复第 8 条）：Also doch “durch” – habe auf der OSM-Profilseite gesucht.…  
     
   :flushed\_face:  
     
   Danke\!

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥们 数码人太少 所以我想问一下啥时候买平板合适啊\( ´\_ゝ\`\)今天听闻国补没了的噩耗 也等不到27年的618了肥哥们 求指点

2. **发言者 2**：看样子综一人也很少ﾟ∀ﾟ\)σ

3. **发言者 3**：随时买呗

4. **发言者 4**：海鲜市场是个好地方

5. **发言者 5**：平板有啥用

6. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   打音游

7. **发言者 7**：2026年十二月三十号之前\(\`ヮ´ \)

8. **发言者 5**（回复第 6 条）：\[引用第 6 条\]  
     
   哦哦，打音游的话那确实是非常有用了

9. **发言者 8**：29年

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：King Cole Aran pattern 6190  
     
   Hi, has anyone knitted this jumper?  I am having difficulty with the armholes of the sleeves, mine don’t match up with the armholes of the front and back by a long way. On the front and back it says to knit a further 46 rows after decreasing but not the sleeves. Can anyone help with this please?

2. **发言者 1**（引用未收录发言）：Thankyou, I think I now \(hopefully\) understand.

3. **发言者 2**（回复第 2 条）：Hope that it all works out for you. If not, come back and ask again, and please do let us see a photo when you finish.

4. **发言者 3**（回复第 1 条）：Yes, it looks to me like the sleeves are basically just straight tubes that go right into the armholes of the vest, creating a t-shaped sweater with a slightly dropped shoulder.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Correcting an incorrect answer - inconsistent behavior  
     
   In mobile app \(iOS\), when I give an incorrect answer, I tend to accept the hit if I truly didn’t know. In case  it was just an honest typo, or I got a hint from 某社区 and now know the correct answer, I like to edit my answer in the text field. However, when I press Backstage, 某社区 does one out of these and I haven’t quite grasped the logic:  
     
   erases the last character \(the expected behaviour\)  
     
   erases the last character but concatenates my previous answer again at the end \(so I have to delete it off\)  
     
   erases the entire input field  
     
   This is super confusing and annoys me greatly. Is there a way to tell 某社区 to not mess with the text field and leave it to the user to edit the incorrect answer freely? If not, can we have such option?

2. **发言者 2**（回复第 1 条）：that second one would drive me up the wall

3. **发言者 3**（回复第 1 条）：Hey\!  
     
   Could you try updating the app to the latest version \(0.5.20\) it should be fixing this behavior, when ‘undo last character’ is selected.  
     
   It has been released around week ago, but not all users got it yet.

4. **发言者 3**（引用未收录发言）：I am testing right now\!

5. **发言者 3**（引用未收录发言）：发言者 4  
     
   This is what was exactly fixed in the latest version of the app :person\_bowing:

6. **发言者 4**（回复第 5 条）：That’s great to hear\! I’ll pay more attention now that I have the update :smile:  thanks for your hard work

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nait 5 PSU  
     
   Just bought an original Nait 5 and am looking for a flat cap am I right in assuming that if I’m just powering the Nait alone then an Olive \(service aside\) is equal to a Flatcap 2?

2. **发言者 2**（回复第 1 条）：So the question is olive flatcap equals old classic flatcap on a Nait 5?  
     
   I thought the Nait 5 couldn’t be powered by an external ps.

3. **发言者 3**（回复第 1 条）：You can definitely use original Olive Flatcap with a NAIT 5.  I used a Flatcap 2 and it worked really well.  I even briefly used it with a CDS3 and driving my SL2s and was most impressed by how it performed.

4. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   I thought the Nait 5 couldn’t be powered by an external ps.  
     
   The original NAIT 5 could have a dedicated power supply connected to the pre-amp section.

5. **发言者 4**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   I thought the Nait 5 couldn’t be powered by an external ps.  
     
   This vote for Nait 5i models only.

6. **发言者 2**（回复第 4 条）：So Nait 1, 2…4 also?

7. **发言者 3**（回复第 6 条）：NAIT \(1\), NAIT 2, NAIT 3, NAIT 3R, NAIT 5.  No NAIT 4.

8. **发言者 5**（回复第 7 条）：I thought FR was asking if the models he mentions accepted an external PSU - but could be wrong.  \(If so FR… that would be “non”\)

9. **发言者 6**（回复第 4 条）：Then the Nait 5 could be moved from a Nait 5, to Nait with Flat Cap and then to a NAC90 and NAP92 ?  
     
   So a one box set up becomes a three box with the Nait as the centre .

10. **发言者 2**（回复第 8 条）：Yes, that is ’ oui " :\+1:

11. **发言者 3**（回复第 9 条）：The NAIT5 was part of the new 5 series range.  The pre and power amps were the NAC112 and the NAP150. The NAIT5 was really flexible and could be used either as an integrated amp or as a pre-amp, or a power amp.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Break or die

2. **发言者 2**（回复第 1 条）：&gt; I have experienced this firsthand within companies such as Amazon, Google and Meta. An incredibly small group of engineers \(N&lt;10\) drives the adoption and maintenance of language ecosystems internally.  
     
   True. Small motivated group of people can change 10k company for good. \(ok, sometime for worse too\)

3. **发言者 3**（回复第 1 条）：If it is easy to break, people will break it; if it is easy to die, people will let it die.

4. **发言者 4**（引用未收录发言）：Only if you chose to "upgrade" 🤷♂️

5. **发言者 1**（回复第 1 条）：Seems like a nice complimentary post to \[the current gleam one \(某社区\)\]\(\[链接隐去\] arguing roughly in the opposite direction. They both mention SemVer even\!  
     
   Personally, I imagine it's hard to build a consistent language if you constantly change things.

6. **发言者 5**（引用未收录发言）：Isn’t this the bargain all early language adopters make? Especially for example zig.

7. **发言者 6**（回复第 4 条）：Since my computer is connected to the Internet, I do not usually have the choice to never upgrade. I appreciate when my tools allow me to upgrade them to get security patches, performance optimizations, or QoL improvements without also expecting me to rewrite whatever I built on top of them.

8. **发言者 5**（回复第 1 条）：I don’t think I’ve seen a language with a really nice story for staying modern but allowing old code to work undisturbed. Something like being able to declare the language version per module.

9. **发言者 6**（回复第 6 条）：Yes, but TFA is suggesting that languages should offer that bargain forever and never offer a different, more stable one.

10. **发言者 4**（引用未收录发言）：That's a lot of baggage for the compiler to keep and may impede evolving the complete.

11. **发言者 7**（引用未收录发言）：&gt; Going through a python 2 to 3 10 year migration with LLMs now doesn't make sense neither does claiming its too onerous for people to migrate syntax for Rust 1.0 warts.  
     
   I don't think it's fair to claim either migration \(real or imaged\) is just syntax.  
     
   Additionally, Python bucked; it was the wider community that didn't.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2026 年总支出 130816.83 元  
     
   购物 占比 39.98% 39216.18 给父母买了两台 x8 手机 27000，给老妈买了块表 1000，自己买了个自行车 2500，耳机 900，配了个眼镜 1700，买了个椅子 450，200 以上的就这么多。  
   娱乐 占比 20.53% 26855.79 元旦长白山 800\+，春节带长辈滇西南旅游自驾一圈 3000\+，清明沈阳三日 600\+，五一自驾秦皇岛承德锦州 1400\+，六月夜爬泰山 200\+，河南陕西旅游团 13000\+，8 月看了薛之谦李荣浩演唱会 1500\+，跑了个异地半马 500\+，中秋去了盘锦本溪 1000\+，国庆自驾鸡西鹤岗那块 1000\+，十月还去了北京环球影城，不过是公司付钱，剩下就是附近游玩和买游戏买 gpt 买健身房月卡了。  
   交通 占比 19.06% 24939.92 6000 车保险，今年春节\+明年春节回家机票 8000\+，元旦去了长白山机票租车 1000\+，五月去了济南机票 1000\+，六月带父母去河南陕西旅游机票 5000\+。剩下的就是车充电，洗车，停车费啥的。  
   住房 占比 14.68% 19200.00 房租月租 1600 。  
   餐饮 占比 12.66% 16566.77 外卖和外食。  
   服饰 占比 1.01% 1325.60 两双必迈，一身跑步装备。  
   食材 占比 0.74% 1373.09 大头牛肉，其他蔬菜。  
   通讯 占比 0.45% 582.23 8 保号\+29 流量卡\+40 宽带，基本都是找优惠充值渠道。  
   饮料 占比 0.43% 526.94 日常喝泉阳泉\+无糖可乐，都是成箱买。  
   水电 占比 0.30% 392.23 用电 1309 度 654 元，用水花费 150 元，实际用了各种羊毛，最后花费 392。  
   日用 占比 0.13% 168.90 洗漱卫生  
   医疗 占比 0.03% 40.44 挂号，其他医保账户付费  
     
   支出比 25 年上涨 87%  
     
   \[链接隐去\] 是去年的

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Suggestions for yunohost  
     
   Suggestion: change letsencrypt to some eu cert provider. Zerossl?  
     
   Some sort of geo blocking strategy as one of the atack preventation.

2. **发言者 2**（回复第 1 条）：Hello, the point on changing certificate provider has also been discussed there Let users choose alternatives from let's encrypt · Issue \#2552 · YunoHost/issues · GitHub, with some ongoing work.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Alternative to Adobe DNG converter  
     
   I created a converter that converts any raw file into DNG \(V. 1.7.1\). It is build without Adobe SDK, using libdngio and libraw.  
     
   \[链接隐去\]  
     
   In the release 0.2.0 you find prebuild executables for Linux and Windows.  
     
   It has only one limitation compared to the Adobe DNG Converter it will not add any camera or lens correction profiles in the created DNG \(if they are not already in the raw file\). Any raw file metadata is transferred.  
     
   But it has some additional features compared to the adobe counterpart  \(e.g. you can crop your raw files or define the quality of the lossy DNGs\).  
     
   Your welcome to use it\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help with wiring and electrical schematic  
     
   I have 2 questions regarding the wiring of a particular robot which is Fetch  
     
   On the page power input the voltage sensor have 3 arrows pointing out that goes in the arduino uno q, but on the arduino uno q page the slot marked 5v\+ does not indicate that a wire is connected in the slot.  
     
   also on the page power unit the voltage sensor is connected before the power switch module, I am right or I have to connect the voltage sensor after the switch module so when you turn it off everything goes off?  
     
   Thanks in advance for your help

2. **发言者 2**（回复第 1 条）：Hi, 发言者 1  
     
   Welcome to the forum.  
     
   Can you please post some images of the schematics so we can see what you are chatting about.  
     
   Thanks..   Tom.... :smiley: :\+1: :coffee: :australia:

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   the slot marked 5v\+ does not indicate that a wire is connected in the slot.  
     
   That is correct, there is no connection to the \+5V \(\+\) pin on the voltage detection module, just the S and - pins.

4. **发言者 1**（回复第 2 条）：I can't send the schematic since this is my first post however I will send you the link from the projectScroll all the way down until you see downloadable files and you will find the schematic

5. **发言者 3**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   I am right or I have to connect the voltage sensor after the switch module so when you turn it off everything goes off?  
     
   Yes you are right, it does not make sense to connect it before the switch

6. **发言者 3**（回复第 1 条）：Another error on the schematic:  
     
   They have the 5V output of the buck connected to the Uno Q Vin, that will never work  
     
   From the Uno Q documentation:  
     
   The UNO Q accepts a 5 V input over USB-C® or a 7–24 V input on DC input using the VIN pin

7. **发言者 3**（回复第 1 条）：More errors:  
     
   This is not right, the DFplayer is designed to drive one speaker connected to SPK1 and spk2  
     
   \[图片省略\]image465×649 22.3 KB

8. **发言者 1**（回复第 7 条）：Shall I use the 1K Ohm resistor? Because on the parts list it wasn't mentioned

9. **发言者 3**（回复第 1 条）：This seems to be a very bad project with many wiring errors.

10. **发言者 3**（回复第 8 条）：\[图片省略\] 发言者 1:  
     
   Shall I use the 1K Ohm resistor?  
     
   Yes but as I have mentioned there are many schematic errors, not sure if you should continue.

11. **发言者 1**（回复第 10 条）：I already bought and printed everything just the resistor I don't have. I will try to continue even though it's a risk. Thanks for your help.

### 讨论 39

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

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rust Container Updates  
     
   the containers of the rust are building up kinda crazy wtf is going on

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vorschlag für Maschinellen Edit: Neue DB-Aufzugs-IDs importieren  
     
   Liebe Mapper:innen,  
     
   im Rahmen der Organised Editing-Aktivitäten bei DB InfraGO wurde der Wunsch an uns herangetragen, unsere neuen Deutschen Infrastruktur-IDs \(DIIDs\) für Aufzüge an Bahnhöfen in die OSM-Datenbank zu importieren, wo dies aufgrund bestehender Tags mit unserer Equipmentnummer \(FaSta-ID\) automatisiert möglich ist.  
     
   Wir haben zu diesem Zweck ein Proposal für einen Automatisierten Edit entworfen, und bitten um euer Feedback dazu. Dort findet Ihr auch eine detailliertere Erklärung zum fachlichen Hintergrund der neuen ID.  
     
   Ich hoffe, dass wir alle notwendigen Informationen hinterlegt haben, falls ihr Verständnisfragen oder Rückmeldungen habt, kommt gerne auch jederzeit auf uns zu.  
     
   Viele Grüße  
     
   Julius Tens für das Team Bahnhofsdaten der DB InfraGO

2. **发言者 2**（回复第 1 条）：Vielen Dank\! Ich bin einer der Leute die da immer wieder nach gefragt hatten, die DIID in OSM zu haben würde uns bei Transitous erlauben Echtzeit-Zustandsinformationen von Aufzügen im Routing zu berücksichtigen, was insb. für Rollstuhl-Routing höchst relevant sein kann.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Verständnisfrage: Gibt es irgendwas, das wir hier tun können/sollen, oder ist das nur eine Feststellung “für’s Protokoll”? :slightly\_smiling\_face:  
     
   Achso, das waren nur ein paar Statistiken über den Umfang des Edits. Wenn ihr möchtet, könnt ihr sie auch übernehmen, sonst gibt es da nichts zu tun :\+1:

4. **发言者 4**（引用未收录发言）：Für die neue Wheelmap mit OSM-Aufzugssupport würde das dann auch direkt für Aufzüge ohne DIID \(z.B. in Einkaufszentren\) gehen.  
     
   was meint ihr? :slight\_smile:

5. **发言者 5**（引用未收录发言）：Bei den Aufzügen stehen so viel ich weiß die refs irgendwo auf dem Tyenschild etc. Von daher OTG-konform.

6. **发言者 4**（回复第 5 条）：Jepp, wo ein Typenschild mit Seriennummer existiert, wäre das konform mit diesem Proposal auf diese Art z.B. mit ref:manufacturer:serial abbildbar.

7. **发言者 3**（回复第 1 条）：Danke für die Ausführungen. Von meiner Seite sind alle Fragen geklärt.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：这年头企业是不是想降本想疯了\( ﾟ∀。\)  
     
   我公司2026管理理念都还是“降本增效”，2027年新出的直接变成“极致降本”\( ﾟ∀。\)7

2. **发言者 2**：降本就是增效 \( ﾟ∀。\)7人力成本降了利润率不就高了

3. **发言者 1**：我部门的机器都已经是，冷却功能坏了领导让用风扇吹的级别\( ﾟ∀。\)  
     
   这企业到底还要从哪里抠钱啊？

4. **发言者 3**：有家里人在国企被克扣一半工资半年后再发的，要辞职还威胁你不给走，要和公司共患难之类的\( ﾟ∀。\)

5. **发言者 1**：而且这两年很诡异的超级重视安全问题  
     
   但今年比去年多出了一倍伤亡事故，要么因为是外包要么是因为设施年久失修  
     
   一边要安全一边加倍继续抠钱\( ﾟᯅ 。\)

6. **发言者 1**：我好想跑路啊\( ´\_ゝ\`\)

7. **发言者 4**：太可怕了，难以想象以后会出什么事情，而且是那种各行各业都层出不穷

8. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   我朋友在医疗行业里跳了好几道，情况也很糟糕，有涉及医保的，可以说要是他跑路不快就进局子了

9. **发言者 5**（回复第 5 条）：\[引用第 5 条\]  
     
   重视安全问题是指重视安全考核还是重视安全问题\( ﾟ∀。\)

10. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   别以后了，现在生产事故绝对是在增多\( ´\_ゝ\`\)2026年上半年还敢和去年拉曲线图对比，是个屁大点的官就要讲话然后让下面人背诵，然后下半年直接悄无声息  
     
   \[引用第 9 条\]  
     
   both，但前者狠狠地考核，背不出答案扣你一次500  
     
   后者拨钱是不可能拨钱的，压榨员工自己整改写记录得了\( ﾟ∀。\)  
     
   为了安全记录他们新增了三倍需要写的记录本，我提议把这部分本降没\(\`ヮ´ \)

11. **发言者 4**：好可怕\(\|\|\|ﾟДﾟ\)华袍下一堆虱子

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Quick heads-up for 5.3 scripts: Resample Curve node.mode removed \(moved to Menu socket\)  
     
   Just ran into this while updating a Geometry Nodes builder script to run cleanly in Blender 5.3.0, figured I’d drop a quick note here in case anyone else hits it.  
     
   In 5.3, GeometryNodeResampleCurve no longer has the .mode attribute \(AttributeError: 'GeometryNodeResampleCurve' object has no attribute 'mode'\). It was turned into a menu input socket instead—and note the capitalized enum string \("Length" instead of "LENGTH"\):  
     
   resample = nodes.new\("GeometryNodeResampleCurve"\)  
   if hasattr\(resample, "mode"\):  
       resample.mode = "LENGTH"           \# older Blender \(4.2 - 5.x\)  
   elif "Mode" in resample.inputs:  
       resample.inputs\["Mode"\].default\_value = "Length"  \# Blender 5.3  
     
   Along with NodesModifier inputs moving from mod\[socket\_id\] = val to mod.properties.inputs\[socket\_id\]\["value"\] = val, those were the two silent GN scripting breaks I hit testing 5.3.0.  
     
   Has anyone noticed other Geometry Nodes nodes whose dropdowns got migrated to menu sockets in 5.3? Would be handy to keep track of them.

### 讨论 44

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

7. **发言者 1**（回复第 1 条）：I did half this swatch with yarn I frogged and wound onto the ball, which straightened it a lot, and half straight from the sweater. I don’t see enough difference to matter, do you?  
     
   \[图片省略\]10000182701920×1920 915 KB

8. **发言者 4**（回复第 7 条）：Looking very nice. The crochet fabric takes away any difference in the yarns that stockinette stitch might show. It’s a beautiful combination of colors which shows up so well in crochet.

9. **发言者 3**（回复第 7 条）：Looks great.  
     
   I’ve never washed frogged yarn before reusing it, I’m such a rebel \(lazy\)\!

10. **发言者 1**（回复第 9 条）：I haven’t either\! But sometimes, just winding it into a ball straightens it some. Doesn’t seem to matter with this yarn, which is already textured. Fibra Natura Cobblestone.

11. **发言者 1**（回复第 1 条）：And that was working up to be entirely too stiff and thick.  Rethinking yet again. I may end up frogging it back into balls after all, so it doesn’t sit any longer and get even more curly.

### 讨论 45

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

4. **发言者 1**（引用未收录发言）：Hi, thanks for testing it\!  
     
   Both points make sense. I’ll add a way to hide the kanji at the top left, so you have to write it from memory.  
     
   You’re right about the font too. The app uses the phone’s default font there, and it doesn’t always match the strokes you draw. I’ll fix that, so thanks for naming 少 and 漢. If you notice others, tell me.

5. **发言者 3**（回复第 1 条）：Don’t know if this was a phone bug or the drawing canvas  
     
   \[图片省略\]Screenshot\_20261227-1848521080×2340 147 KB

6. **发言者 3**（回复第 5 条）：Seems to happen any time I run off the side of the canvas  
     
   \[图片省略\]Screenshot\_20261227-1852591080×2340 141 KB

7. **发言者 1**（回复第 1 条）：发言者 3It was the canvas, not your phone. When your finger left the drawing area, the app misread its position and the stroke jumped.  
     
   I could reproduce it, and it’s fixed now. The fix will be in the next version, 1.0.4. Thanks for the screenshots, they made it easy to find\!

8. **发言者 4**（回复第 1 条）：fast fix, nice. the stroke jumping off the edge of the canvas would’ve driven me nuts

9. **发言者 5**（引用未收录发言）：Will check it today and let you know\!

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The NSA just dropped more info on cryptography breakthroughs and urging everyone to migrate to PQC  
     
   The following cryptographic algorithms are affected:   
     
   DSA \(Digital Signature Algorithm\)  
   Deprecated Diffie-Hellman groups \(such as IKE groups 22, 23 and 24\)  
   Elliptic Curve Pairing-based cryptography  
   Cryptography based on Prime Field Elliptic Curves other than P-384 or P-521 \(such as EC DH P-256, EC DSA P-256, or Ed25519\)  
     
   Annoyingly we still dont know how many bits of security we should expect to lose in elliptic curves as they are actually deployed

2. **发言者 2**（回复第 1 条）：This isn't even new information from what was already published. And the advised actions are at a level any junior could write. It's just full of political advertising. Flagging this.

3. **发言者 3**（引用未收录发言）：Very odd. It's such a pathetic statement, really... Just \_had to\_ shove in a little ego boost for the little man.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Must-see video about ISO.  
     
   Many here probably know this but it was news to me and such a game changer I thought I’d post it. Basically it shows that using the lowest ISO doesn’t always give less noise in photos. Very interesting stuff.  
     
    \[链接隐去\]

2. **发言者 2**（回复第 1 条）：I can’t watch the video yet. Isn’t this more complicated with modern sensors? Some have dual native ISO. Many, if not all, are ISO-invariant.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Many, if not all, are ISO-invariant.  
     
   is wrong. it mainly affects readout noise and higher ISO is good, given fixed incoming photons.

4. **发言者 4**（回复第 1 条）：I think the main argument here is that the pre-adc amp is clean, so better to give the adc a higher voltage or current.  
     
   One suggestion I picked up on this forum for shooting with fixed aperture and shutter is to select “auto iso” for capture. This is useful for low light and fast action. But of course collecting more photons is ideal \(up to a point\).

5. **发言者 5**（引用未收录发言）：Yeah, that’s even weirder, unless you have those fancy magnetic ones :sweat\_smile:  
     
   But yeah, I get your point. One needs to get more light \(or I guess you could also say “signal”\) onto the sensor to do meaningful bracketing.

6. **发言者 4**（回复第 1 条）：Here is a discussion of setting iso from a practical perspective:

### 讨论 48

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

<!-- samples:end -->
