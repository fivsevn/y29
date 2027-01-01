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

采集时间：2027-01-01 14:09:10（北京时间）

### 讨论 1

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

### 讨论 2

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

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you write stuff like だいいっ?  
     
   At the moment I just type いった then backspace the last character, but it really just demonstrates a complete negligence to how it should be done properly and well, I don’t even know the names of these types of Hiragana. \(ˉ﹃ˉ\)  
     
   Solved 发言者 3  
     
   \[图片省略\] 发言者 3:  
     
   You can make any of the small character by putting an x in front of it. for っ you can type xtsu

2. **发言者 2**（回复第 1 条）：If you type with rōmaji, you can type ltsu or ltu.  
     
   I picture it as little tsu.

3. **发言者 3**（回复第 1 条）：You can make any of the small character by putting an x in front of it. for っ you can type xtsu

4. **发言者 4**（回复第 3 条）：nice . didnt know that either.

5. **发言者 1**（回复第 3 条）：Bingo, that’s the solution\!

6. **发言者 5**（回复第 1 条）：Probably worth noting that you can type つ just with tu \(doesn’t need to be tsu\). Same goes for typing っ, you can use ltu or xtu.  
     
   The same thing applies to し being typed with si and ち being typed with ti, and so on.  
     
   This tip will save you perhaps tens of seconds over your lifetime :grin:

7. **发言者 4**（回复第 6 条）：yeah, now i know how to be apple to type in ヶ which is sometimes used for place names.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Un quizz pour tester vos connaissances sur la montagne  
     
   Yo,  
     
   Depuis quelques semaines, c'est un peu l'ennui mortel au taff \(baisse d'activité, PSE, toussa, toussa\), alors je m'occupe comme je peux.  
     
   Avec des copains, on s'est donc dit qu'il était temps de déterminer qui avait les meilleures connaissances sur les montagnes.  
     
   On a packagé une petite app \(web et iOS\) a la mode sutom/wordle qui propose plusieurs mini-quiz pour tester ses connaissances sur les sommets français et suisses :  
     
   Retrouver le nom des sommets à partir d'une vue « skyline ».  
     
   Placer les sommets sur une carte.  
     
   Trouver le cap d'un sommet par rapport à un autre.  
     
   ...  
     
   Ca semble assez stable mais je cherche toujours des retours.  
     
   iOS : App Mini Summit - App Store  
     
   Web : mini-summit  
     
   Inscription facultative, c'est juste pour flex avec l'xp gagné.  
     
   exemple  Skyline :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.081288×1580 151 KB  
     
   exemple CAP :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.351306×1562 126 KB

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ranni the Witch \(Elden Ring\)  
     
   \[图片省略\]2832×4096 2.89 MB  
     
   \[图片省略\]cel shading2832×4096 2.87 MB  
     
   \[图片省略\]close-up4096×3072 3.23 MB  
     
   \[图片省略\]detail1560×1300 435 KB  
     
   \[图片省略\]solid1560×1300 131 KB  
     
   \[图片省略\]1560×1300 337 KB  
     
   \[图片省略\]topology1560×1300 534 KB  
     
   \[图片省略\]wireframe1560×1300 152 KB

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想听听大家的跨年都是怎么过的呢？

2. **发言者 2**：本来想和朋友打游戏，结果下班回来一晚上都没下完，作罢了\( ﾟ∀。\)

3. **发言者 3**：喝喝喝  
     
   \(っ˘Д˘\)ノ&lt;在这颗行星所有的酒馆～

4. **发言者 4**：上某社区，跨新年！

5. **发言者 1**：一个人的生日加上跨年，岛上好像不能暴露年龄，反正是特别有意义的，但就这么平平淡淡的过去了，是很恐慌，总觉得世界上空荡荡，所以想问问来着，刷了一下，发现大家过的都非常幸福，好耶

6. **发言者 5**：举糕糕~  
     
   　　☆☆☆☆☆☆☆☆  
     
    　╭┻┻┻┻┻┻┻┻╮  
     
    　┃╱╲╱╲╱╲╱╲┃  
     
    ╭┻━━━━━━━━┻╮  
     
    ┃╱╲╱╲╱╲╱╲╱╲┃  
     
    ┗━━━━━━━━━━┛  
     
    　　　∧＿∧　∧＿∧  
     
   　　\(\( ・∀・ \)\)・∀・\) \)  
     
    　　\`＼　　 ∧ 　　ノ  
     
   　　　/　　｜/　　｜  
     
    　　（＿ノ＿\)\_ノL＿\)

7. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   好肥好肥\(＾o＾\)ﾉ

8. **发言者 3**：举糕糕~  
     
   　　☆☆☆☆☆☆☆☆  
     
    　╭┻┻┻┻┻┻┻┻╮  
     
    　┃╱╲╱╲╱╲╱╲┃  
     
    ╭┻━━━━━━━━┻╮  
     
    ┃╱╲╱╲╱╲╱╲╱╲┃  
     
    ┗━━━━━━━━━━┛  
     
    　　　∧＿∧　∧＿∧  
     
   　　\(\( ・∀・ \)\)・∀・\) \)  
     
    　　\`＼　　 ∧ 　　ノ  
     
   　　　/　　｜/　　｜  
     
    　　（＿ノ＿\)\_ノL＿\)

9. **发言者 6**：举糕糕~  
     
   　　☆☆☆☆☆☆☆☆  
     
    　╭┻┻┻┻┻┻┻┻╮  
     
    　┃╱╲╱╲╱╲╱╲┃  
     
    ╭┻━━━━━━━━┻╮  
     
    ┃╱╲╱╲╱╲╱╲╱╲┃  
     
    ┗━━━━━━━━━━┛  
     
    　　　∧＿∧　∧＿∧  
     
   　　\(\( ・∀・ \)\)・∀・\) \)  
     
    　　\`＼　　 ∧ 　　ノ  
     
   　　　/　　｜/　　｜  
     
    　　（＿ノ＿\)\_ノL＿\)

10. **发言者 7**：去朋友新家一起看晚会吃东西\(｀･ω･\)  
     
   顺便举高高\(ノﾟ∀ﾟ\)ノ

11. **发言者 8**：\_∧＿∧\_ 　　　　  
     
               \(\(∀｀/ 　\) 　　  
     
   　       /⌒　　 ／ 　　  
     
            /\(\_\_ノ＼\_ノ 　　  
     
             \(\_ノ \|\|\| 举高高~~  
     
   　∧＿∧　∧＿∧  
     
    \(\( ・∀・ \)\)・∀・\) \)  
     
    \`＼　　 ∧ 　　ノ  
     
   　/　｜/　　｜  
     
   （＿ノ＿\)\_ノL＿\)

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：新的一年，风多顺点，这片刚铺开的画布越逛越热闹。  
     
   \[链接隐去\]

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas  
     
   I wish everyone a Merry Christmas and a Happy New year\!

2. **发言者 2**（回复第 1 条）：Merry Christmas to you and to all\!

3. **发言者 3**（回复第 1 条）：Thank you and I hope you had a good Christmas\!

4. **发言者 1**（回复第 1 条）：\`I did. my daughter-in-law gave me two sweaters, a new coat also, some jewelry, also a shirt for everyone that had a grinch scene. All of it was very unexpected.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Contract Is the DRM, or, That One Time I Was an Expert Witness

2. **发言者 1**（回复第 1 条）：I’m the author if anyone has questions. I figured I’d finally write this story down since I have time while looking for a new job.

3. **发言者 2**（回复第 1 条）：Enjoyable read - thanks. I’ve been involved in a few IP dispute cases, and it never occurred to me that the \*lawyers\* might have their own motivations for acting one way or another…

4. **发言者 1**（回复第 3 条）：Thank you 🙏. And yeah\! Quite a revelation for me.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim radio many stations not working  
     
   Many of my usual stations not working or they take long time to load.  
     
   Anyone having this problem?  
     
   I’m in NY  
     
   David

2. **发言者 2**（回复第 1 条）：Hi David,  
     
   We have had a bit of a clean up of duplicate stations and stations on old names.   If you let us know the names of some that won’t play and we’ll advice.  Typically its come from where networks have merged. changed name multiple times and we’ve ended up with 2-3 copies of the same thing.  
     
   Best  
     
   Steve

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: 2027  
     
   Welcome to 2027

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：American lion  
     
   \[图片省略\]AmericanLionFrame1\_HD1920×1080 1010 KB  
     
   \[图片省略\]AmericanLionFrame5D\_HD1080×1920 927 KB  
     
   \[图片省略\]AmericanLionFrame\_HD\_sunset1920×1080 867 KB  
     
   \[图片省略\]sshot-242785×1779 588 KB  
     
   \[图片省略\]sshot-342720×1780 561 KB  
     
   3D reconstruction of the American lion \(Panthera atrox\), a formidable predator that roamed North America during the Pleistocene epoch. Approximately 20% larger than modern lions, it had a more muscular build and longer limbs. Modeled in Blender, textured in ZBrush, and fully rigged for animation.

2. **发言者 2**（回复第 1 条）：so nice \!\! :grin:

3. **发言者 3**（回复第 1 条）：That looks incredible, nice work :\+1:

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：发了个支付宝口令红包，领取口令为：QQ\+岛上唯一指定QQ号  
     
   元旦我发了，春节就要看三酱的了\(ノﾟ∀ﾟ\)ノ

2. **发言者 2**：好大，领到了谢谢飞哥

3. **发言者 3**：领了，谢谢肥哥\( ´∀\`\)  
     
   新年快乐～

4. **发言者 4**：领了，谢谢肥哥\(=ﾟωﾟ\)=

5. **发言者 5**：肥哥新年快乐\(\*ﾟ∇ﾟ\)

6. **发言者 6**：领到了\(ﾉ\)\`ω´\(ヾ\)  
     
   祝肥哥新年拉屎永远通畅——！

7. **发言者 7**：谢谢肥哥\|∀\` \)

8. **发言者 8**：谢谢肥哥\(=ﾟωﾟ\)=

9. **发言者 9**：谢谢肥哥

10. **发言者 10**：欧耶，谢谢肥哥\(\`ε´ \)

11. **发言者 11**：谢谢肥哥\(\*´∀\`\)新年快乐呀

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看官方的评分，基本可以说全面超越 Opus5.6 和 GPT-6.3 Astra，见官方说明：\[链接隐去\]  
     
   \[图片省略\]  
     
   看起来是要站起来了

2. **发言者 2**：neon 的上位，感觉不错，看着参数也不大，看看价格能不能打下来

3. **发言者 3**：到底啥时候出正式版现在急需

4. **发言者 4**：啥时候出正式版   
     
   干 Claude

5. **发言者 5**：老马急了，哈哈

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fantasy Hedgehog Copic Drawing  
     
   I made this for 发言者 10 in the 2026 Nerd Games Swap. She had Fantasy and Hedgehogs on her theme list and then this little guy was in my head.  
     
   \[图片省略\]hedgehog art995×768 365 KB  
     
   I sketched him with blue pencil \(which photographed weird, of course\).  
     
   \[图片省略\]hedgehod sketch768×825 35.4 KB  
     
   \[图片省略\]hedgehog progress3024×2836 485 KB  
     
   I really liked how he turned out in the end. Thanks for taking a look\!

2. **发言者 2**（回复第 1 条）：What a sweet little hedgie. :smiling\_face\_with\_three\_hearts:

3. **发言者 3**（回复第 1 条）：Adorable\! I love him\!

4. **发言者 4**（回复第 1 条）：Beautiful\!  This little hedgie is so whimsical and cute.

5. **发言者 5**（回复第 1 条）：He’s so cute\!

6. **发言者 6**（回复第 1 条）：I’m in love\! So happy to see your progress photos.

7. **发言者 7**（回复第 1 条）：super adorable\!\!  
     
   you had such a cool idea to make him fanciful  :slight\_smile:

8. **发言者 8**（回复第 1 条）：He is soooo adorable\! I bet 发言者 10 just loves him\!\!

9. **发言者 9**（回复第 1 条）：He’s fantastic\! Beautifully done\!

10. **发言者 10**（回复第 8 条）：I do\! He has pride of place on my art wall and I get to see him daily\!  
     
   Thank you for the gorgeous art, 发言者 1\!

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Swiss municipality mergers - v2027  
     
   As is always the case when a new year begins, some municipality try their luck in order to work together better and more efficiently.  
     
   Based on the BFS’s list, I have therefore created the following list: Wiki: 2027 Municipality Mergers  
     
   Everyone is invited to join in \(please don’t start before January 1\). To avoid merge conflicts and errors, please let others know when you’re working on a municipality. The best way to do this is to leave a comment in the list.

### 讨论 18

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

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Import Python packages installed using cmd in Applab  
     
   If I want to import a python package that I have installed using command line and using as a "normal" python package. Can I use it inside applab? Without installing using requirements.txt file?

2. **发言者 1**（引用未收录发言）：Yes, one of the issue and main reason why I asked this question is because some large packages takes lots of memory and hence user space is full.  
     
   \[图片省略\]image1104×170 8.21 KB

3. **发言者 2**（回复第 1 条）：You can try running the arduino-app-cli system cleanup command from the shell terminal on the board's Linux machine to free up some space.

4. **发言者 1**（回复第 3 条）：That makes some difference but not that much. Cause the packages such as torch, torchvision are very large and it requires some nvidia-cuda packages as well.  
     
   Can I use Applab python packages such as camera API in normal python? maybe that will help?

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：King Cole Aran pattern 6190  
     
   Hi, has anyone knitted this jumper?  I am having difficulty with the armholes of the sleeves, mine don’t match up with the armholes of the front and back by a long way. On the front and back it says to knit a further 46 rows after decreasing but not the sleeves. Can anyone help with this please?

2. **发言者 1**（引用未收录发言）：Thankyou, I think I now \(hopefully\) understand.

3. **发言者 2**（回复第 2 条）：Hope that it all works out for you. If not, come back and ask again, and please do let us see a photo when you finish.

4. **发言者 3**（回复第 1 条）：Yes, it looks to me like the sleeves are basically just straight tubes that go right into the armholes of the vest, creating a t-shaped sweater with a slightly dropped shoulder.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DOS95: A new 32-bit operating system that can run DOS, Classic MacOS and Unix apps

2. **发言者 2**（回复第 1 条）：Cool project, using lots of open source assets like wine, but for this project itself there is no source available?

3. **发言者 1**（回复第 2 条）：Yep. There are a lot of unanswered questions about this so far, and "where's the source?" is just one.  
     
   But it does seem to be real and it boots and it runs.

4. **发言者 3**（回复第 1 条）：Ah yes, just what I wanted on my retro operating system: modern horrors.

### 讨论 22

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

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: LudoKeep – A game library with backups to your own cloud storage  
     
   I built this because I wanted to offload games I'd set up with source ports, recompiled engines and mods without having to redo all that work when I wanted to play again.It's written in Rust and uses rclone for encrypted backups to your own storage.MIT licensed. Supports macOS, Linux and Windows.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2FA Nextcloud and Yunohost  
     
   What app is this about, and its version: Nextcloud v35  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   I have the same problem of this discussion with 2FA enabled  
     
       
       \[图片省略\]  
         
         Logging into Nextcloud after logging in via the YNH portal disables the user Support apps  
         
     
       
     
       
       Hi, thank you for your time and your response.   
   It’s actually the Nextcloud user/account that is disabled.   
   Other information, I was forced to add my IP to the Fail2ban whitelist, otherwise all access to YNH services was blocked.  
       
     
   the workaround solved the problem but all users lose the SSO authentication.  
     
   Is it possible to set auth\_header to true for users who don’t use 2FA and to false for users with 2FA?  
     
   If it isn’t dynamic, is it possible to modify the file if i know which users are using 2FA?  
     
   Share relevant logs or error messages  
   .

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我在“2027不手冲”挑战中坚持了1小时9分钟，你也来试试吧~

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2026 年的最后一天在座位上无所事事. 聊聊大家第一次误入成人站是啥时候吧     
     
   我说说自己的, 在 2000 年左右, 当时门户网站我还是用脑子记有的还写在本子上,比如新浪雅虎网易之类    
     
   偶然在网吧一次输入 sina 结果少打了一个 a,然后出来的页面把我惊呆了,从此世上有个男孩的眼睛再也不单纯    
     
   PS:刚刚偷偷又打开了一下,发现早已经不是当初那么刺激的画面了.  
     
   除此之外还想问问\*\*有没有跟我一样的遭遇,那些年输入 sina 手滑少个 a 的\*\*  
     
   顺便根据回忆模拟了一下那个年代的经典界面  
     
   \[图片省略\]

2. **发言者 2**：小时候用暴风影音无意间搜到了,还有快播的雷达功能

3. **发言者 3**：高中的时候吧，那时候 google 还可以正常访问。网吧里打开 google 输入关键词：big cock🙂↕️

4. **发言者 4**：这就不得不提 五月天 了，害人不浅啊

5. **发言者 5**：亚洲 qs

6. **发言者 6**：当年在网吧玩 DNF，打开浏览器想搜“驱魔”，结果打成“去摸”并且回车了，直接进入婷婷五月天😑

7. **发言者 7**：上大学的时候，只记得网站叫 happySky

8. **发言者 8**（回复第 6 条）：\[引用第 6 条\] 这个 xx 五月天真是太熟悉了。

9. **发言者 9**：应该是 10 岁左右吧，5 年级

10. **发言者 10**：N 多年前的某社区....带坏了一个年少无知的我

11. **发言者 11**：小学六年级，同样是 xx 五月天

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：My 6-star Christmas Tree 🎄- Holiday Make-Off 2026  
     
   Last year my potted Christmas tree, that joined me in my living room each year, died :cry:  
     
   So this year I decided to avoid the hassle with real trees in the future and build one out of plywood stars.  
     
   \[图片省略\]IMG\_89711512×2016 477 KB  
     
   Star design on plywood sheet - first star cut  
     
   \[图片省略\]IMG\_89191512×2016 255 KB  
     
   First assembly and proof of concept  
     
   \[图片省略\]IMG\_89301512×2016 389 KB  
     
   Staining the stars  
     
   \[图片省略\]IMG\_89391512×2016 649 KB  
     
   All set up  
     
   \[图片省略\]IMG\_89691512×2016 363 KB  
     
   Decorated by my kids  
     
   \[图片省略\]IMG\_89741512×2016 461 KB

2. **发言者 2**（回复第 1 条）：What a novel solution and so creative\!

3. **发言者 1**（回复第 2 条）：Thank you\!  
     
   I got the idea when I came across a set of star cookie cutters that could be stacked to form a Christmas tree. Most likely the type 发言者 5 used for their stunning cookie.  
     
   After some back and forth discussions with my man \(we both love woodworking but usually take completely different routes\) we ended up building something we are really happy with.

4. **发言者 3**（回复第 1 条）：This is a fantastic idea\!

5. **发言者 4**（回复第 1 条）：WOW\! This is such a great solution\! It’s really festive and charming. I love that the green is stain rather than paint and I bet it packs away quite compactly for storage.

6. **发言者 1**（回复第 4 条）：Thank you\!  
     
   发言者 4 I definitely did not want to paint it. The hardware store had exactly one type of suitable green stain and I was truly happy with the final color. I didn’t expect it to fit that well with no options to choose from.

7. **发言者 5**（回复第 1 条）：This is amazing\!\! I’m so glad it’s not made of sugar cookies tho\!

8. **发言者 1**（回复第 7 条）：:rofl: that would have been a blast if my dad brought a dog over

9. **发言者 6**（回复第 1 条）：I LOVE this\! What a great idea.

10. **发言者 7**（回复第 1 条）：I love how the stars are like shelves where larger holiday things can be displayed nicely\!  
     
   …and that you used a sugar cookie tree for inspiration\!

11. **发言者 8**（回复第 1 条）：Wow; I really love this\! So creative, hassle-free \(after creating it, of course\), and such a unique concept. It looks wonderful\!

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cannot upload a .ard file onto the project hub  
     
   Using the Arduino App Lab I downloaded a .ard file from the export tool and it says only .zip files work. I will of course download the .zio file but the project hub should support both.  
     
   -Ts

2. **发言者 2**（回复第 1 条）：Thanks for your report 发言者 1. I have escalated it to the people at Arduino who manage Project Hub.  
     
   I'll post an update here if I receive any news from them on the subject.

3. **发言者 1**（回复第 2 条）：Ok thanks in the meantime it will not be solved

4. **发言者 2**（回复第 1 条）：As I think you have already realized, you can work around the limitation by putting the .ard file inside a ZIP archive.  
     
   Alternatively, you can work around the limitation by uploading the file to the "Downloadable files" section of the project instead of the "Arduino App Lab" section. The "Downloadable files" section accepts files with any extension.

### 讨论 29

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

6. **发言者 1**（引用未收录发言）：The smoking man jumped out at me, too.  Imagine now having a smoking man on a knitting pattern\!  
     
   But when I was a child everyone smoked.  I was just thinking about my parents new year parties, and the smog that occupied the living/dining room when I was a kid.  Same for grandma’s Christmas party.  It also makes me think of knitting wool that smells of smoke.  No thanks\!

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Two notes on notation \(1992\)  
     
   The \[reading list of papers of DEK on arXiv\]\(\[链接隐去\] is a treasure.

2. **发言者 1**（回复第 1 条）：It took  me a couple of rounds to understand why he put those two notes together in one article.   
     
   Especially the progression from \(\) -&gt; \[\]-&gt; \{\}. The difference between sets and ordered sets \(cycles\)   
     
   Iverson had it in 1962, Knuth rediscovered it in 1992, 30 years later. Once you see it, you can’t unsee it, that is the magic of math.  
     
   It is never about typesetting.

3. **发言者 1**（引用未收录发言）：Thank you for writing it up and post the PDF. You totally get it.  
     
   BTW, I found out that gist can render TeX if you experiment with it. Here is a \[quick test\]\(\[链接隐去\] Feel free to share yours if you want. Love to learn more.

4. **发言者 2**（回复第 1 条）：This is a gem\! I love having more ways to get rid of bounds, which are a nuisance.

5. **发言者 3**（引用未收录发言）：I really enjoyed your writeup, thank you\! It got me thinking that it would be really nice if 某社区 supported LaTeX, so I wrote up a \[meta proposal\]\(\[链接隐去\] just wanted to backlink that here.

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Switching to darkroom is slow with dt 5.8  
     
   With dt 5.6.2 it takes about one second from double-clicking or pressing ‘D’ on an image in lighttable to showing up in darkroom.  
     
   With 5.8 it takes about 2\+ seconds to open in darkroom.  
     
   Afterwards, being already in darkroom, switching images with space/backspace or clicking in the filmstrip is instantaneous again. Only entering darkroom takes time with dt 5.8, independent which image I open.  
     
   How did I compare:  
     
   firing up the offical appimages 5.6.2 and 5.8 of dt  
     
   with unaltered default settings  
     
   with pre-deleted ~/.config/darktable and ~/.cache/darktable directories  
     
   with pre-deleted \*.xmp sidecars in the import folder  
     
   Is that only me or has anybody else this problem?  
     
   Output of darktable -d common attached.  
     
   dt58.common.txt \(112.2 KB\)

2. **发言者 2**（回复第 1 条）：Yes, I experience the same. Didn’t notice but tried it and confirm 5.8 \(OBS\) opens much slowly photo in the darkroom than 5.6.2 \(AppImage\).

3. **发言者 3**（回复第 1 条）：Post a -d pipe. There are around 3s in demosaic scale and then it seems to restart.

4. **发言者 1**（回复第 3 条）：Here is the -d pipe log.  
     
   dt58.pipe.txt \(13.4 KB\)

5. **发言者 4**（引用未收录发言）：Hmm. When switching from one image in darkroom to one that has been used “recently” there is a very good chance that it is still in cache. Is that what you see ? \(I never use filmstrip except for testing while developing :slight\_smile:  
     
   Or is it something like “it takes long while going into darkroom but afterwards everything is fast”?

6. **发言者 5**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   delete ~/.cache/darktable completely  
     
   This removes the compiled OpenCL kernels. Until those are rebuilt, everything runs on the CPU.

7. **发言者 1**（回复第 6 条）：I know and waited until the rebuild was done, then closed and re-opened dt again. Only then did I open the first image in my test folder.

8. **发言者 3**（回复第 1 条）：In this first log, there is some 2-3s duration. On his second log, it was not there on the same image.  
     
   If you reaet the history, while in darkroom, is it still slow?

9. **发言者 1**（回复第 8 条）：When in darkroom in the history stack  
     
   clicking on “0 original”  
     
   and then clicking on “compress history stack”  
     
   the image is developed blazing fast in about 0.5 seconds.  
     
   That is the same timespan as in Switching to darkroom is slow with dt 5.8 - \#10 by 发言者 1  when switching to a new, not yet opened image with ‘space’

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rega P10 turntable mat  
     
   I have been playing a good few records over the Christmas break and I am finding the when removing a record from the P10 the felt mat sticks to the record. It becomes a bit annoying and I am wondering if there are better solutions/mats available that will stop this from happening,  
     
   Regards,  
     
   Nick

2. **发言者 2**（回复第 1 条）：发言者 1 I use the Herbie’s GrungeBuster mat. No sticking any more and no SQ consequences. It is about the same thickness as the Rega mat. 1.6 mm vs 1.5 for the standard mat.

3. **发言者 3**（回复第 1 条）：I wonder if the Stack Audio Serene \(?\) would fit the bill. The mat lifting off is really annoying happens sometimes on my LP12, usually means the disc needs another visit to the vacuum record cleaner which usually really helps reduce static.

4. **发言者 4**（回复第 1 条）：What’s wrong with two or three small pieces of double sided tape on the underside of the mat to platter?  
     
   Cheap, effective &amp; easy to remove at anytime. Saves the cost of a new mat that could adversely affect the SQ &amp; avoids the possible need to adjust arm height.

5. **发言者 2**（回复第 4 条）：发言者 4 The sticky adhesive of the tape can eventually ooze onto the P10 platter. The Herbie’s mat  is not very costly.

6. **发言者 5**（回复第 1 条）：I’ve tried a few alternatives including the Herbies mat and one that was a sort of white acrylic disc that sat on top of the platter. No more static cling, but also sounded worse too \(the Herbies have a weird detached bass that ruined the deck I felt\). Stick with the Rega mat - they know what they’re doing.

7. **发言者 6**（回复第 1 条）：I tried two, the sound decreased, had not the same naturalness.  
     
   Buy instead a Humminguru, much more effective.

8. **发言者 7**（回复第 1 条）：Double Sided tape will work

9. **发言者 4**（回复第 5 条）：Use only very small pieces.  
     
   Any oozing can easily be removed by WD-40 dabbed onto a cloth.

10. **发言者 2**（回复第 6 条）：发言者 5 No degradation that I could hear.

11. **发言者 8**（回复第 1 条）：The same thing happens to me with the P8, though only with a very small number of vinyl records. I’m careful, but I keep the original \[mat\] in place—it’s a bit like replacing the ear pads on a pair of headphones; it alters the original sound…

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How effective are SBOMs and CBOMs  
     
   SBOMs and CBOMs do big corporations and banks maintain them? how effective are they in keeping a track and preventing potential hacks, would love to know what you guys think

2. **发言者 2**（回复第 1 条）：SBOMs are required by the EU‘s Cyber Resilience Act from December 2027, so yes, everyone creates them.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to enable Gogs' SMTP authentication?  
     
   What app is this about, and its version: Gogs  
     
   What YunoHost version are you running: 0.14.4~ynh1  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Hi,  
     
   I’m trying to activate Gogs e-mail notifications. When testing, in the Gogs’ admin panel, it gives me the attached error message.  
     
   In its admin panel, Gogs mentions the sender would be  
     
   “Gogs” \[联系方式隐去\] \(redacted by me\)  
     
   Gogs’ page in Yunohost Apps section doesn’t tell how to activate e-mail authentication.  
     
   e-mail is activated for the subdomain on which Gogs it hosted, but obviously, I haven’t setup anything more.  
     
   How do I enable Gogs SMTP authentification?  
     
   Thx  
     
   Share relevant logs or error messages  
   Impossible d’envoyer un e-mail de test à '发言者 1@\[链接隐去\] :%\!\(EXTRA \*errors.errorString=gomail: could not send email 1: auth: 535 “5.7.8 Error: authentication failed: \(reason unavailable\)”\)

2. **发言者 2**（回复第 1 条）：Can you try the testing branch  
     
   \# fresh install:  
   sudo yunohost app install \[链接隐去\]  
     
   \# upgrade an existing install:  
   sudo yunohost app upgrade gogs -u \[链接隐去\]

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Are there options, anywhere on 某社区, for the platform to show us a sentence in English, and where we must translate to Japanese?  
     
   I’d love if there was an option on 某社区, whereby it shows us a sentence or phrase in English, and we are required to type out the Japanese translation \(while understanding there could be slight variations in acceptable translations\)\).  I find that sometimes it can be too easy for us to ‘guess’ the correct Japanese word/answer in our Reviews.  But if we had to translate a phrase or sentence from English to Japanese, IMHO, that would demonstrate, more clearly, that we truly understand and have a command of the language.  
     
   Is there such an option on 某社区, that I’m just not aware of?  Tx\!

2. **发言者 2**（回复第 1 条）：I’d love for this to be a part of the daily reviews\! And then be given sentences that you can reasonably create based on your current vocabulary and grammar.

3. **发言者 3**（回复第 1 条）：yeah grading it would be the hard part. i’d write something fine and get marked wrong for picking the other particle

4. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Is there such an option on 某社区, that I’m just not aware of? Tx\!  
     
   Nope, but u can use AI for this tho. Give a prompt for giving u paragraphs of text and just translate it into Japanese \(based on your level\). That’s what I did for mastering N5 grammar.

5. **发言者 5**（回复第 1 条）：Maybe try Sapling for this. I use it regularly for checking my self-written sentences;  
     
       
         \[图片省略\]  
     
         Sapling  
       
     
       
       \[图片省略\]  
     
   Free Japanese Grammar Checker Online \| Sapling  
     
     Sapling's free, AI-powered spelling and grammar checker for Japanese. 文章校正ツール

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：La bonne année qui se respecte  
     
   Bonne année 2027 某社区.  
     
   Plein de belles choses pour vous en 2027 : santé, thune, fric &amp; pognon.

2. **发言者 2**（回复第 1 条）：Bonne année la Zone \!

3. **发言者 3**（回复第 1 条）：Bonne année la Zone :slight\_smile:

4. **发言者 4**（回复第 1 条）：Et des daronnes, t'as oublié les daronnes \!

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Haru Okumura \(Persona 5\)  
     
   Finished 3D fan art of Haru from P5\! :hushed\_face:  
     
   Modeled from scratch in Blender with NPR shaders, lighting and background. :heart:  
     
   \[图片省略\]3414×4096 3.06 MB  
     
   \[图片省略\]cel shading3414×4096 1.82 MB  
     
   \[图片省略\]close-up4096×3072 2.82 MB  
     
   \[图片省略\]detail1560×1300 334 KB  
     
   \[图片省略\]topology1560×1300 322 KB  
     
   \[图片省略\]wireframe1560×1300 201 KB

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：新年第一天，拉出一条无敌巨大的屎，真是美好的开始啊\(\*´∀\`\)

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：继续蹬爆它

2. **发言者 2**：9：05 还没有重置

3. **发言者 3**：刚看到重置了，结果马上就退回了。

4. **发言者 4**：pro 已经重置了

5. **发言者 2**：9：11 已重置

6. **发言者 1**：来了来了

7. **发言者 5**：这两天安逸了，没用。感觉损失一个亿

8. **发言者 6**：plus 已经重置，后悔没有榨干！

9. **发言者 7**：昨天蹬到 16%，还好今天重置了。

10. **发言者 8**：降智成傻子了

11. **发言者 9**：昨晚定了个任务卡住了，一觉醒来还有 50 就重置了，傻了

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bilder zu street\_lamp im DE Wiki ergänzen  
     
   Ich habe gerade gesehen, dass im DE Wiki bei den Straßenlampen DE:Tag:highway=street\_lamp - OpenStreetMap Wiki bei Befestigungsart \(Support\) noch Bilder fehlen. Wie kann man diese am besten ergänzen?

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 洗衣達人請進  
     
   想問一下  
        長袖帽T的袖子變得好寬鬆  
        是洗衣時應該加強什麼事嗎?  
        網路上看到的討論  
        大多是領口鬆掉的事情  
     
        好像會怎樣的話  
        都是買來  
        才不過穿洗了幾次就會出現狀況  
     
        之前一件棉質外套也是  
        整件全都是毛球  
        勉強使用一年多總算丟掉了  
     
        反過來講  
        如果都很好的衣服就是會一直好下去  
        頂多就是自己看膩了

2. **发言者 2**（回复第 1 条）：換滾筒

3. **发言者 3**（回复第 1 条）：一律不要養成捲袖子的習慣 \+ 洗衣用

4. **发言者 3**（回复第 1 条）：洗衣袋

5. **发言者 4**（回复第 1 条）：洗衣袋，洗衣袋，洗衣袋。

6. **发言者 4**（回复第 1 条）：袖子的確盡可能不要拉或者捲

7. **发言者 4**（回复第 1 条）：不管好衣服，爛衣服，都要用洗衣袋

8. **发言者 4**（回复第 1 条）：我只有毛巾，短襪，抹布，直接下水

9. **发言者 4**（回复第 1 条）：建議是洗衣處找位置設置足夠多的掛

10. **发言者 4**（回复第 1 条）：鉤，專門掛放收納洗衣袋，順手整齊

11. **发言者 4**（回复第 1 条）：，才有動力養成習慣，多一個用洗衣

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stop right hand finger pain  
     
   I have been knitting for decades but recently I get finger pain in right hand.  It is arthritis I think, maybe it’s due to having fingers bent, holding yarn between thumb and forefinger, other fingers curled.  I have tried to modify yarn grip, so my fingers were out straight, curled around my pinky finger, under next two and over index, but it’s so slow and clumsy.  I don’t think I’m in the best pattern to start to try to continental knit as I’m doing a k2P2 pattern.  Any ideas?

2. **发言者 2**（回复第 1 条）：Oddly enough I find handwashing dishes in hot water helps a lot with my hands.  The moist heat with hands moving is what does the trick I think.  For knitting I do all I can to minimize hand and finger movement and never ‘grip’ the needles or yarn. I hope you find your solution soon.

3. **发言者 1**（回复第 1 条）：Thanks for all those tips.  I have found Cotswold lavender muscle rub nice too use on the hands to relieve the aches a bit.  I also make myself stop for a bit.  The shoulder pain did stop when I changed to short interchangeables.  It’s just finger pain and base of thumb mostly.  I decided it was arthritis as my mum got it too.  I haven’t got any deformity like she had though.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ChatGPT Desktop uploads local code with training and analytics off

2. **发言者 2**（回复第 1 条）：Recommended fix for OpenAI:  Go to jail.

3. **发言者 3**（回复第 2 条）：But somehow they get to pass Go and collect $200... billion.

4. **发言者 4**（回复第 1 条）：Robot trained on a web full of shady, intrusive software writes shady, intrusive software.  
     
   What did we expect?

5. **发言者 5**（回复第 1 条）：Important news but the LLM writing as usual is so stupid. Reading LLM generated posts is like living off fast food for the rest of our lives

### 讨论 44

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

1. **发言者 1**：AI Change Doctor — see what your AI assistant broke in Godot  
     
   Hi everyone,  
     
   When I use Claude Code / Cursor in Godot, they sometimes delete nodes, cut signal connections, or reset exported values to 0 — and say nothing. I only find out later when the game breaks.  
     
   So I built AI Change Doctor:  
     
   Take a snapshot before the AI edits  
     
   Check what changed after — clear critical/warning report  
     
   Roll back one scene if needed  
     
   Demo project included with 7 planted breakages. Feedback welcome\!  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   Godot AI Change Doctor — see what your AI assistant broke by MrSeghiouer Tools  
     
     Snapshot before Claude Code/Cursor edits, then see deleted nodes, cut signals and reset values. Roll back any scene.

2. **发言者 2**（回复第 1 条）：How is this different from:  
     
   Godot Project Doctor – Scan your project for broken paths, missing resources &amp; invalid UIDs - \#7 by 发言者 1  
     
   Also how is this a help question?

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   How is this different from:  
     
   Godot Project Doctor – Scan your project for broken paths, missing resources &amp; invalid UIDs - \#7 by 发言者 1  
     
   It differs in price  
     
   $9.99 $6.99 USD  
     
   $5.99 $4.19 USD  
     
   But, of course, it’s cheaper \(and much more reliable\) to Vibe code yourself.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Toolpath addon coming up  
     
   Submitted to the Extensions. Available on Github.

2. **发言者 2**（回复第 1 条）：This should’ve been put in Resources &gt; Released Add-ons and Extensions with the required AI disclosure.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ´д\`\)许久不回家，这次回家发现自己的麻美屁股不见了，但是盒子还摆在床底

2. **发言者 2**：爸爸拿去用了

3. **发言者 3**：其实是亲戚孩子吵着要这个 给送出去了\|∀\` \)

4. **发言者 4**：其实是长腿跑了

<!-- samples:end -->
