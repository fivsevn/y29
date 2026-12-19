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

采集时间：2026-12-19 12:40:09（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pb maj Roundcube 1.7.5~ynh1 à 1.7.7~ynh1  
     
   What app is this about, and its version: Roundcube 1.7.5~ynh1 à 1.7.7~ynh1  
     
   What YunoHost version are you running: YunoHost 12.1.46 \(stable\).  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Bonsoir,  
     
   Je suis sur RP4…  
     
   Je viens d’essayer de faire la mise à jour de Roundcube, de la version 1.7.5~ynh1 à 1.7.7~ynh1, et j’ai message d’erreur:  
     
   \[链接隐去\]  
     
   Pouvez-vous m’aider ?  
     
   JM  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：C’est en lien avec ceci  
     
       
       \[图片省略\]  
         
         Roundcube upgrade fails Support

3. **发言者 1**（回复第 2 条）：Merci 发言者 2 … Mais c’est en anglais, et cela part dans toutes les directions… J’ai du mal à savoir ce qu’il faut faire…  
     
   Tu peux m’aider ?  
     
   JM

4. **发言者 2**（回复第 3 条）：Dans l’immédiat, je dirais attendre la prochaine mise à jour. Le dépôt roundcube a changé la version minimale du package qui pose problème \(masterminds/html5\) mais n’a pas encore publié de release avec cette modification.

5. **发言者 1**（回复第 4 条）：Ok\! Merci…  
     
   Elle arrive dans combien de temps, à peu près, la prochaine maj ?  
     
   JM

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：女朋友比我小五岁 很可爱 今年刚毕业，正在找工作，由于太极品，打算让她过完年再找。  
     
   每天下班回家，看到她就彷佛回到了年轻的时候  
     
   感觉很幸福  嘻嘻没有炫耀的意思 我女朋友很可爱，身材也不错哈哈哈哈我们马上一周年了  
     
   她也不追星，不看演唱会，问她有没有特别喜欢的，她说除了我没啥喜欢的！！！  
     
   言归正传 希望有适合她的或者兄弟们的通用模板是什么 让我送一个满分答案吧

2. **发言者 2**：刚毕业？你不是我们的兄弟！

3. **发言者 3**：送她免费动态落地家宽住宅 IP 流量 CDK

4. **发言者 4**：预算都不说怎么推荐

5. **发言者 5**：别往物欲上带，送用心不花钱的

6. **发言者 6**：星星人

7. **发言者 7**：我给你个思路，对于这种刚毕业，不太物质的女生，我之前用过一次，效果很好。你让 ai 帮你写几首打油诗（5 首附近），如果能结合你们的过往经历最好，每一首对应一个礼物，可以不贵但是尽量精致。然后你淘宝买几个精致的信封\(一般自带卡片\)，你手动誊抄到卡片上，把信封封起来，然后让她拆盲盒，每打开一个信封，读完打油诗，把礼物给她。  
   我之前准备了 6 个  
   1. 公主请发财红包\(某社区最近爆款）, 里面塞了 520 块钱  
   2. 公主请发财红包，里面是 6 张刮刮卡彩票  
   3. 一盒精致的巧克力，100 来块钱  
   4. 一个充电暖手宝，白来块钱  
   5. 一盒护手霜，白来块钱  
   6. 一个小猫玩偶背包，两百来块钱  
     
   全部加起来不到 1000，效果远比我之前送的各种更贵的单品好。女的对于礼物的认知很奇怪，他们喜欢所谓的“用心”，在我看来就是要东西多，而且有场景对应，她们就会觉得你真的为她想了。

8. **发言者 8**：黄金

9. **发言者 9**：送她有情趣的用品

10. **发言者 10**：当然是送她一个 200 刀哈基米订阅啦，什么，她说她不爱用，那你来 V 站 roll 给 网友们用呀

11. **发言者 11**：没什么好的想法的话 就去挑一个金链子

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Shed the Load: How 某社区 Sheds the Right Traffic When Things Go Wrong

2. **发言者 2**（回复第 1 条）：Wish they defined SEV when they started using it.

3. **发言者 3**（回复第 1 条）：This is cool\! I feel like see way less of these technical posts from bigger companies than I did a couple years ago, wonder if that’s just me

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mapping turning circles as car parking  
     
   In an area I’m currently mapping, a user has previously added parking areas in what I would describe as turning circles. E.g., Way: 1351229344 \| OpenStreetMap \(but you can pan around and find plenty more\).  
     
   I can kind of understand this, these are residential areas with an expanded highway area where drivers do often park their cars \(usually as visitors to nearby properties although in some cases, they may belong to residents\).  
     
   However, to me, these are simply turning circles. Although they may facilitate and be used for parking vehicles, they are not intended as car parks. Just like we don’t tag every road where parking is legal as a car park, I don’t think we should be tagging these turning circles as car parks either.  
     
   But thought I’d check the consensus of other UK mappers.

2. **发言者 2**（回复第 1 条）：You could add a changeset comment. They’re not circular and are probably as well signed as turning circle as they are parking.

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   You could add a changeset comment.  
     
   I will - but I thought I’d get a consensus first, plus this user hasn’t responded to past comments on their changesets \(e.g., Changeset: 192982064 \| OpenStreetMap\)  
     
   \[图片省略\] 发言者 2:  
     
   They’re not circular  
     
   Despite the name, turning circles don’t have to be circular. See: Key:turning\_circle - OpenStreetMap Wiki

4. **发言者 3**（回复第 1 条）：I have mapped hundreds of UK residential areas like this one. I work from Bing. If it look likes a turning circle I map it as such.  I avoid mapping parking areas - it’s not clear whether these are residents only when viewed from aerials.  There could be double yellow lines - again, these are not visible from aerials.

5. **发言者 4**（回复第 1 条）：Look for driveways as well. The initial example is highly unlikely to be parking as it will block people’s driveways.  
     
   If you feel there is sufficient evidence and the original mapper hasn’t indicated that they did a ground survey, then just delete it.

6. **发言者 5**（回复第 1 条）：Personally I’d remove the parking and add a turning circle. People can park along there, but it’s not a car park.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Advice/help needed  
     
   I have installed \[链接隐去\] using Brewhouse onto my MacBook.  
     
   It has been installed in opt/brewhouse/ and I have followed the instructions at Mac Software Hints including putting the indices the the config file.  
     
   as instructed by Platesolving — Siril 1.4.4 documentation  
     
   Cyril Richards book mentions \[链接隐去\] very briefly and says that a path has to be included in the astrometry section of the options.  
     
   Basically I am confused as to what I am missing or have overlooked. It’s a good few years since I did anything Linux/Unix related.  
     
   Any suggestions would be appreciated.

2. **发言者 2**（回复第 1 条）：Hello, you need to tell siril where you installed solve-field that’s all… It’s in the preferences indeed, astrometry section.

3. **发言者 1**（回复第 2 条）：Thank you for pointing me in the right direction, but I had the impression that following setting up the directory that there would be an entry in the dropdown menu with astrometry net \(local\) added.

4. **发言者 1**（回复第 2 条）：I have managed to get the software to work from the Apple Terminal application with a few modifications in the right places, thankyou for your help. Now I have to figure out how to get it to work with Siril.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NIGHTKIN: five rigged characters with 15 actions \[Commercial\]  
     
   Five original characters made in Blender, each built with its own silhouette rather than as color swaps of one base. All five are rigged, there are 15 animation actions between them, and they come with one shared studio scene so you can light and render them straight away. A short quick-start guide is included.  
     
   $49 on Gumroad: \[链接隐去\]  
     
   Happy to answer questions about the rigs or file setup here.

2. **发言者 2**（回复第 1 条）：Ok, if you’re just going to ignore me, then enjoy your ban

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：什么叫重庆道路结冰黄色预警，这对吗，好陌生的警告

2. **发言者 2**：重庆好冷･ﾟ\( ﾉд\`ﾟ\)

3. **发言者 3**：这个温度也能结冰吗\( ﾟ∀。\)

4. **发言者 4**：山上吧大概

5. **发言者 5**：山上下雪，秀山那边

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Crossly – A fresh way to enjoy crosswords and daily word puzzles

2. **发言者 2**（回复第 1 条）：This seems amazing

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Winston rollt durch  
     
   \(Thema vom Verfasser gelöscht\)

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New mains block …  
     
   My dealer has kindly loaned me a Chord PowerHaus P6 with the standard lead. Overall a mild improvement across the board, but nothing too dramatic. Bass is a bit clearer, but I still get the occasional hum \(external source I believe\).  
     
   So I ordered a Puritan PSM 156 and Ultimate lead …..  
     
   Well, I’m gobsmacked. Such a leap forward in clarity and instrument separation. Better bass and timbre, particularly piano and percussion. Just what I’ve been missing. It’s like a box upgrade \(well, I guess it’s an extra box\).  
     
   I have a home demo of 333/332 in early January. I’m wondering now whether I need to bother :flushed\_face:.  
     
   \[图片省略\]2026-12-17 13.17.451920×3413 792 KB

2. **发言者 2**（回复第 1 条）：I’ve never heard the P6 but I’ve owned two S6s and an M6. The M6 was head and shoulders  better than the S6 in every way. But also about twice the cost.

3. **发言者 1**（回复第 2 条）：The Puritan is about the same cost as an M6.

4. **发言者 3**（回复第 1 条）：Did you connected your Nap 250 as well on the PM156?

5. **发言者 1**（回复第 4 条）：Yes, both NSC 222 and NC NAP 250 are plugged into the Puritan.

6. **发言者 2**（回复第 5 条）：I found that there was a noticeable and very worthwhile increase in musical coherence with everything plugged into the same mains block.

7. **发言者 4**（引用未收录发言）：Did you try the Puritan in front of the BPS yet?

8. **发言者 5**（回复第 7 条）：I haven’t tried it. The Puritan 156 does a similar job in a different way. So it could be overkill\!  
     
   But I will try it anyway\!

9. **发言者 1**（引用未收录发言）：I might try the Ultimate cable on the P6 to see if it can compete.

10. **发言者 6**（回复第 9 条）：yes good idea, I would be interested to hear what change is attributed to the cable v the purifier\!

11. **发言者 1**（引用未收录发言）：The dealer I bought my PSM 156 from have the City at £185. Tempted, but will leave until New Year.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：User script to reveal pitch accent during reviews  
     
   I want to check my knowledge of pitch accent during vocab reviews, so I found myself pressing F to bring up the More Info screen during every single review, which got so tedious I decided to automate with Claude.  
     
   Here’s the link:  
     
   \[链接隐去\]  
     
   What it looks like:  
     
   \[图片省略\]image1559×784 123 KB  
     
   Footnote: I know most advice on the internet says it’s bad to focus on memorizing pitch accent, and it’s true that real spoken Japanese doesn’t follow pitch accents in the dictionary 100% of the time, but I still wanted to make this.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Le service ums \(Universal Media Server\) s'arrête en erreur  
     
   What app is this about, and its version: Universal Media Server 15.9.0~ynh1  
     
   What YunoHost version are you running: 12.1.44  
     
   What type of hardware are you using: Other\(?\)  
     
   Describe your issue  
   Bonjour  
     
   J’ai récemment installé Universal Media Server sur un domaine mediaserveur.local dédié.  
     
   Au moment de l’installation, j’ai paramétré l’interface réseau sur enps02 \(qui correspond à l’IP locale du NAS\)  
     
   Après installation :  
     
   j’ai arrêté le service ums, modifié le fichier UMS.conf en paramétrant  
     
   folders et folders\_monitored pour pointer vers /home/yunohost.multimedia/share/Musique \(je ne voulais indexer que la musique\)  
     
   \(J’ai aussi désactivé les différents contenus en ligne sur l’interface d’administration web\)  
     
   J’ai relancé le service ums, qui a tourné pendant un moment, puis s’est finalement arrêté au bout de quelques heures, avec des erreurs dans les logs joints  
     
   Une piste ?  
     
   Share relevant logs or error messages  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   hastebin

2. **发言者 2**（回复第 1 条）：Vérifie le contenu du fichier /var/www/ums/hs\_err\_pid265562.log il pourrait t’éclairer

3. **发言者 1**（回复第 2 条）：J’y ai jeté un coup d’œil mais il est un peu abscons pour moi. Je peux le poster ici sans souci ?

4. **发言者 2**（回复第 3 条）：Vérifie qu’il n’y a pas de données sensibles \(mot de passe, nom de domaine, etc\) puis tu peux le partager

5. **发言者 1**（回复第 4 条）：Le voici : hastebin

6. **发言者 1**（引用未收录发言）：I have restarted the service for a few minutes only.  
     
   I didn’t mentioned but when UMS is online, the hardrive makes a quite weird noise \(when UMS is indexing the folder ?\). I’ll restart it tonight.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help with Flax Sweater  
     
   I am working on the Flax Worsted pattern by Tin Can Knits.  I am up to the short rows section and I am confused.  Here is how it reads:  
     
   Marker set-up:\[knit to marker, SM\] 3 times, k 46 , place CB marker, stop  
     
   While working the short row section, slip all raglan markers as you come to them.  
     
   Short row 1 \(RS\):k 66 , turn work  
     
   Short row 2 \(WS\):double the stitch, purl to CB, SM, p 66 , turn work  
     
   I am confused by the word “stop”.  I don’t understand what happens after I knit 46 stitches, place the CB marker and stop.  Where do I pick up to knit the next 66 stitches?

2. **发言者 1**（引用未收录发言）：Thanks\! I thought that was what it meant but I wasn’t sure. It was also confusing to me that the CB marker was 46 stitches in but then you do 66 stitches.

3. **发言者 2**（回复第 2 条）：Have fun knitting this sweater. I’ve made a couple in different sizes and loved the results.

4. **发言者 3**（回复第 2 条）：Yes, that’s a bit confusing, but then after you turn, you’ll work to 66 stitches past the CB marker, so your short row turns will be balanced.  They often go past the raglan markers and into the sleeve sections, and sometimes a bit into the fronts.  This is all to raise the back neck so the shoulders will fit properly.

5. **发言者 1**（回复第 4 条）：Thank you.  That answers the other question I had\!

6. **发言者 4**（回复第 1 条）：There several excellent tutorials on 某社区 for the flax sweater.  iKnits and Simply in Stitches have good videos on it.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：截图在 1 楼

2. **发言者 1**：\[图片省略\]  
   \[图片省略\]

3. **发言者 2**：不发出来？

4. **发言者 3**：发言者 2 人家说的‘做到了’，并没说要分享。

5. **发言者 1**：发言者 3   
   发言者 2   
   主要是担心版权问题，我看看怎么把 rom 去掉，只发源码

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Yugo Programming Language

2. **发言者 1**（回复第 1 条）：Another entrant into the new systems language space mashing up ml, go, and zig and rust.   
     
   It’s not crystal clear how much of this is actually implemented, unfortunately.

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 - Barn  
     
   \[图片省略\]4096×4096 3.71 MB  
     
   Barn style house  
     
   Didnt want to make red Gothic-arch barn  
     
   \[图片省略\]3792×1711 1.03 MB  
     
   Nodes

2. **发言者 2**（回复第 1 条）：Very cool barndominium\!  
     
   it reminds me of this building in the Columbia River Gorge:  
     
   \[图片省略\]image1498×1105 1.12 MB  
     
   the band of windows cuts all the way through the structure:  
     
   \[图片省略\]image931×951 850 KB

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：好友善的氛围啊

2. **发言者 1**：分享图片

3. **发言者 1**：分享图片

4. **发言者 1**：\[链接隐去\]  
     
   网站在这，但是想上去你们知道前提是什么的\(ゝ∀･\)

5. **发言者 2**：刚刚上去聊了一下，有个印度老哥在问其他人对印度的影响\( ﾟ∀。\)

6. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   这种我都拼命往正面印象想

7. **发言者 1**（回复第 2 条）：\[引用第 2 条\]

8. **发言者 2**：老美和阿根廷人吵起来了，因为阿根廷觉得自己在南美洲也算美（洲）国人･ﾟ\( ﾟ∀。\) ﾟ。

9. **发言者 2**（回复第 8 条）：\[引用第 8 条\]

10. **发言者 3**（回复第 6 条）：\[引用第 6 条\]  
     
   咖喱刨去卫生问题应该是好吃的\(ゝ∀･\)

11. **发言者 1**：这里面真是一个没被戾气污染的净土啊

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 合夥開店時薪不到100還被回「沒叫你開店  
     
   大家晚安  
   最近真的被合夥人搞到很無言  
   想問看看有沒有人知道他們到底在幹嘛  
     
   背景是我跟另外兩個人  
   簡稱 A 和 B  
   合夥開了一間小店 三人股份一樣  
   當初說好三人平分股份 技術跟勞力  
   制度上寫的是有盈餘會回流公帳  
   部分當作時薪發放  
   但實際營運起來生意沒有大好  
   大部分現場勞力跟雜事又都是我在扛  
   （這個月我可能會上到80%以上的班）  
   換算下來我的時薪根本連 100 塊都不到  
   要是當月打平沒盈餘  
   我等於半毛錢都沒拿  
   因為後來合作不太愉快  
   店目前已經在跑頂讓找承接了  
   仲介也都在帶看了  
     
   原本想說店都快收了  
   趁週年慶想辦個回饋活動  
   讓熟客開心一下也幫店裡帶點人氣  
   其實原本就想直接走店裡的帳  
   後來想說他們如果怕虧錢  
   我才主動提議我個人營收自負  
     
   企劃條件自認已經退到底線了  
     
   1 我自己的酒水全部跟店裡分開記帳  
   如果他們怕虧錢就由我個人盈虧自負  
   不佔公帳便宜  
   2 計畫裡連當天的水電成本都已經考量進去了  
   3 客人當天如果想點店裡的常規品項  
   照常幫他們賣 算進店內營收  
   4 活動如果有盈餘 我一毛錢都不拿  
   全部拿來買酒放店裡請客人喝  
   5 不動用原本的人力排班 除了一天外 其他天都是我會去顧  
     
   結果丟到群組後  
   A 先跳出來反對  
   說什麼店沒有任何收益  
   說我沒有繳房租 人力成本沒被算進去  
   不如寄賣商品店有抽成  
   宣布他不參與也不贊成  
   而且因為三人中有兩人不贊成  
   要求我不能掛店名  
   只能以個人名義宣傳  
   我真的滿頭問號  
   房租本來就是已經發生的沉沒成本  
   （我沒去開店 就沒有收入啊）  
   我去上班幫店裡顧店賣酒  
   根本就是在幫他們賺房租  
   因為他們一直拿經濟跟成本考量出來壓我  
   我才提出他們的標準前後不一致  
   也把前面時薪不到 100 的問題拿出來講  
   結果 B 聽到就直接回我一段超級官腔的話  
   大意是不爽就不要來上班開店  
   又沒逼你去開店 一切按照合夥合約  
   排班沒有白紙黑字  
   想開就去開 沒辦法開不勉強  
     
   還說因為是合夥  
   很不巧我們股份一樣  
   決策上不想辦 2 比 1 就沒什麼可以繼續安排的  
   如果覺得討論感到不適  
   那其實就不要在我們商行辦就好  
     
   看到這裡真的覺得心很累  
   跟他們講經濟學邏輯根本講不通  
   明明前面就有合夥人已經辦過很多活動了  
   （而且他還說 大家盡量辦自己想要的活動吧）  
   我從頭到尾都沒說要審查他  
   現在輪到我辦  
   我一毛錢沒拿 水電也寫進計畫了  
   還要幫店裡賣常規品項賺房租  
   盈餘全部回饋客人  
     
   他們純粹就是不想讓我辦活動而已  
   硬要拿合約 沒有邏輯的房租成本 跟 2 比 1 來卡我  
     
   現在已經直接已讀不回群組了  
   但心裡還是覺得很不爽  
     
   純粹想上來聽聽大家的想法  
   跟別人合夥都會有這種鬼故事嗎？

2. **发言者 2**（回复第 1 条）：直接拿回你的股份閃人啦

3. **发言者 2**（回复第 1 条）：沒有信任的合作關係就別繼續了

4. **发言者 2**（回复第 1 条）：搞不好他們覺得店會收掉都你的責任

5. **发言者 3**（回复第 1 条）：店都快要收了還辦啥活動？他們就不

6. **发言者 3**（回复第 1 条）：想開了啊！三個人理念不合還是早點

7. **发言者 3**（回复第 1 条）：散夥。

8. **发言者 4**（回复第 1 条）：你們到底怎麼開始這段關係的

9. **发言者 4**（回复第 1 条）：當時很不熟嗎

10. **发言者 5**（回复第 1 条）：收掉就收掉為什麼辦感謝祭

11. **发言者 6**（回复第 1 条）：不要和朋友合夥開店，當有糾紛時會

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Ward – count what Claude Code and Codex did on your Mac

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Morriton Manor Watchparty 🎩  
     
   Zum connecten mit Bohnen in deiner Nähe für das heutige Morriton Manor Finale. :tophat:

2. **发言者 1**（回复第 1 条）：Ich dachte es könnte evtl nett sein, für das heutige Morriton Manor Finale sich mit Bohnen aus der Nähe zu connecten, und dachte um das Main Thema nicht zuzuspammen mache ich ein eigenes Thema hierzu auf :slight\_smile:  
     
   Da ich keine Bohnen in Wien kenne, freue ich mich über neue Kontakte, vielleicht ergibt sich ja eine Watchparty :slight\_smile:

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1 year streak  
     
   This topic exists purely for bragging, and if it gets deleted I will understand.  
     
   After getting sick last year and losing the streak I had at the time, today I have reached 1 year of uninterrupted 某社区 studying. Almost exactly a week after I took the JLPT, too.  
     
   I’m not going to stop, I just really wanted to tell people.

2. **发言者 2**（回复第 1 条）：I’m at 350 days. 某社区 has been a huge help, getting me through the JLPT N3. Next year, the N2\!

3. **发言者 3**（回复第 1 条）：Congrats you deserve to brag about it and well done bouncing back after your illness :flexed\_biceps:  
     
   Slowly getting there myself with 236 days streak.

4. **发言者 4**（回复第 1 条）：I agree. Brag away\! Congrats\!

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Onlyoffice-converter and onlyoffice-docservice will not run  
     
   What app is this about, and its version: onlyoffice, latest  
     
   What YunoHost version are you running: latest  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   onlyoffice-converter and onlyoffice-docservice du not run.  
     
   When I tru to start them they still will not run.  
     
   I have tried to force update onlyoffice, but it did not succeed. Underway I get a message the a json file does not exist.  
     
   Share relevant logs or error messages  
   Log for onlyoffice: hastebin  
     
   Log for onlyoffice-converter: hastebin  
     
   Log for onlyoffice-docservice: hastebin

2. **发言者 2**（回复第 1 条）：hi 发言者 1,  
     
   seems you have an problem in  
     
   /var/www/onlyoffice/config/local.json  
     
   line 66 \(devilish :slight\_smile: \)  is T but has to be t i think.  
     
   good luck

3. **发言者 1**（回复第 2 条）：Hi. Thanks for your response.  
     
   As far as I can see, line 66 says:   66         “enable”: true,  
     
   so no “T” it seems ?

4. **发言者 1**（回复第 3 条）：However, after I closed said json file again and ran systemctl restart onlyoffice it worked\!??

5. **发言者 2**（回复第 4 条）：there is a default.json file too. may that overwrites the the local one.

6. **发言者 1**（回复第 5 条）：That might be, but I wouldn’t know.  
     
   Anyway, it works now, and it seems to somehow be related to the fact that I opened said json file which your advice led me to, so thanks for helping me out :slight\_smile:

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Golden Hands hardbacked books  
     
   I recently saw a set of Golden Hands hardback books 1 to 18 and bought them on impulse.  They were delivered today \(so heavy\) and I have only leafed through the first few.  \(Husband saw them and groaned\).  The projects are quite diverse.  I remember them from the 1970s advertising on TV and mum wouldn’t buy them\!  
     
   Anyone else used them?  Any recommendations of projects to try?

2. **发言者 2**（回复第 1 条）：What a find\! The husband’s groan made me laugh. Eighteen volumes of knitting, crochet and sewing all mixed together must be fun just to browse. Please post photos if you make something from them; a lot of those 70s shapes are back in fashion. Which one are you tempted to start with?

3. **发言者 3**（回复第 1 条）：These books are all listed on ravelry but not fully catalogued so although each volume is there, not all the patterns have photos. There was a very cute little girl’s dress and a stunning floor length wedding gown/jacket but i don’t know if you’d have use for either.   The wedding gown would be very nice shortened into an every day or special occasion cardigan though.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：InputComponent or not?  
     
   Godot Version  
   4.7.2  
     
   Question  
   So I fairly recently decided to get into Godot after switching fully to Linux. I’ve previously used Unreal and Unity but barely. I decided to start trying to learn composition and I understand the principles. However I wanted to ask if making an InputComponent is the right move?  
     
   I read in this post: Designing a scalable combat system with composition that you shouldn’t make an InputComponent but I don’t fully understand why.  
     
   I followed a video about composition and ended up with a movement component that looks like this:  
     
   class\_name InputComponent extends Node  
     
   var move\_dir: Vector2 = Vector2.ZERO  
   var jump\_pressed := false  
     
   func update\(\) -&gt; void:  
   	  
   	\# -- Movement --  
   	move\_dir = Input.get\_vector\("move\_left", "move\_right", "move\_forward", "move\_backward"\)  
   	jump\_pressed = Input.is\_action\_just\_pressed\("jump"\)  
     
   It works but I don’t think it’s the best and needs improvement but I’m also unsure whether or not I should actually be making this as a component of its own. Because I feel like maybe I should just get the inputs in the player script where I orchestrate everything.

2. **发言者 1**（回复第 1 条）：Alright, thanks. I plan to add controller and keyboard support so I will probably have a component for each

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What code looks like when you're blind

2. **发言者 2**（回复第 1 条）：I think a 某社区 video showing a short session of this would be super useful to understanding the setup :\)

3. **发言者 3**（回复第 1 条）：Thanks for sharing this - really interesting to read.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[neu\]Vektordatenverarbeitung bei \[链接隐去\]  
     
   Guten Abend zusammen,  
     
   heute ist mir eben aufgefallen, daß \(hier, bei mir\) z.B. bei bei OpenStreetMap anscheinend datentechnisch nun Vektordaten ausgeliefert werden, und keine Rasterkacheln mehr? Sehe ich das richtig?  
     
   fragende Grüße  
     
   Sven  
     
   PS: Meine Frage ist nur wegen Reiner… “Reiner Neugier” :slight\_smile:

2. **发言者 2**（回复第 1 条）：das kannst du umstellen, gibts schon länger, Rastertiles gibt es aber noch.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Snapping Problem  
     
   Hello,  
     
   How can I align two vertices using snapping? I select Vertex in the Snap settings, but instead of aligning them, the selected vertex snaps directly onto the other one. I can’t seem to get them aligned properly, and I haven’t been able to figure out how to fix this.  
     
   Could you please help me?  
     
   Thanks  
     
   \[图片省略\]Snapping\_Problem625×370 20.1 KB

2. **发言者 2**（回复第 1 条）：Hello\!  
     
   I see your problem.  
     
   But it’s a little confuse, could you send the .blend file?

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   but instead of aligning them, the selected vertex snaps directly onto the other one.  
     
   You’ve selected SNAP TO VERTEX, and it’s snapping to one. Exactly what the tool says it’s going to do…?  
     
   If you want to ALIGN something to something else, might not be the tool you should be using. I can’t tell from your cropped screenshot, what your goal / desired end result is, though.

4. **发言者 4**（回复第 1 条）：I’m not sure where you want to snap, but assuming it’s the bottom vertex you can use edge slide \(GG shortcut\) and move along the edge. Then you just snap to the vertex you want, but it will be constrained to only move \(slide\) on the original edge. Or if the movement is along an axis just use the axis and snap.  
     
   \[图片省略\]image899×536 39.8 KB

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：送礼物送到有点无聊了，想不出来新的可以送人的东西了，来采访一下各位肥肥日常会送人什么礼物\( ﾟ∀。\)或者说有没有什么印象深刻的收到的礼物呢？  
     
   我平时送礼物的话，不确定爱好的男性朋友会送偏实用的东西，尤其是吃的。  
     
   &gt;略微昂贵的小零食，蓝莓鸭肝片，手撕奶酪一类的  
     
   &gt;对于能喝酒的朋友，请瓶酒，大家一起调着喝了。  
     
   不确定爱好的女性朋友能送的东西会更多更宽泛一些，女性生活中经常出现的装饰品比较多。  
     
   &gt;首饰，各种手链项链胸针，耳钉/耳夹比较看人，需要询问对方有没有耳洞，习不习惯戴耳夹。前面三个更泛用一些。  
     
   &gt;毛绒/玩偶，也是可爱就行，随机挑一个  
     
   不考虑性别标签都会送的礼物：  
     
   &gt;香薰  
     
   送给那些比较会生活，有在装饰自己家的朋友挺合适的，虽然是消耗品但也可以把瓶子摆着当纪念。送人的话我个人比较推荐无火香薰，没那么麻烦。  
     
   &gt;摆件  
     
   同上。小夜灯/美观的收纳这种大家都还挺常用的，送了不会担心没地方放。单纯摆在柜子上也会合适。

2. **发言者 2**：戴眼镜的送贵贵擦镜纸，喜欢首饰的送超声波清洗仪\\\( ﾟ∀。\)/

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   这个好实用啊我也想要擦镜纸（记

4. **发言者 3**：我喜欢送杯子，经常收杯子，收到印象最深刻的是之前随便提到一嘴，但朋友记住并送给我的书，这两年偏向送/收材质好的东西

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 台灣民主是邪教運動？  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   把台灣這種政治偶像化、仇恨動員和排斥異見的選舉文化搬過來，大馬社會絕對無法承受  
   。  
     
   大家覺得台灣民主是邪教運動嗎

2. **发言者 2**（回复第 1 条）：被烘乾？

3. **发言者 3**（回复第 1 条）：無法承受你也無可奈何

4. **发言者 4**（回复第 1 条）：李烘乾？

5. **发言者 5**（回复第 1 条）：基本上很多都有政治運動和政治理念

6. **发言者 5**（回复第 1 条）：都有宗教的味道。人性就是如此。

7. **发言者 3**（回复第 1 条）：政治 宗教 球隊 這種你支持某一團

8. **发言者 3**（回复第 1 条）：體的 都算是信仰

9. **发言者 6**（回复第 1 条）：4

10. **发言者 7**（回复第 1 条）：見仁見智 不喜歡的就過去被統

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any interest in a Gilmore Girls swap?  
     
   Hi Friends\!  
     
   I am getting to the end of a binge watch of Gilmore Girls and thought I would gauge interest to see if anyone would want to join in on a themed swap? This show is constantly playing for me- as soon as it ends, episode one is restarted.  
     
   I would love to receive some Stars Hollow goodies and I would be willing to organize. I would think we would want to start this after the holidays, just to let the craziness die down a bit and maybe have it as a swap with multiple items?  
     
   Let me know\!

2. **发言者 2**（回复第 1 条）：\[某参与者\] - tagging you for this one\!

3. **发言者 3**（回复第 1 条）：Love Gilmore Girls. And yes\!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nextion intelligent with problems with serial port0 but port1 is ok  
     
   I have two displays and an Arduino Mega: a 5-inch Nextion Intelligent display and a 3.5-inch Nextion Discovery display. With the NEXTION Discovery display that I have always used with this Arduino Mega and this same code, communication works perfectly and has worked for years. Now that I want to switch to the NEXTION 5-inch Intelligent display, the code is not working—it does not capture the buttons, as if it is not detecting the communication frames. I am using port 0 \(Serial0\). When I use port 1 \(Serial1\), it does detect the buttons. What could this be? What am I doing wrong?

2. **发言者 2**（回复第 1 条）：I'm unaware of a Serial0 object in the core for the Mega. Serial \(no 0\) is connected to the USB though.  
     
   That's about all I can say given the dearth of information provided.

3. **发言者 3**（回复第 1 条）：If You provide schematics and code You will receive precise answers.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: OffLearn – A library you can ask questions offline with no internet

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Muso 1  
     
   Hi, is it worthy to buy Muso first generation at the end of 2026? I read some old posts about problems with WiFi which is the only connection option for me. All I want from it is 1 radio station and access to HDX, occasionally BT. I don’t care about any streaming services as I don’t have account with any of them and never will for obvious reasons.

2. **发言者 2**（回复第 1 条）：I don’t run a muso or hdx so these are general points.  
     
   Can you run a lan cable to a nearby plugged in access point that wifi connects back to your router. Do you already have the hdx?  
     
   With a muso, you could replace the hdx with a usb ssd drive direct in to the muso. The downside is that you need to copy your existing library or rip new content on a pc before plugging in the ssd.

3. **发言者 3**（回复第 1 条）：I use a Gen 1 Naim for Bentley Mu-So in almost exactly that way \(from the Core server, for one or two i-radio stations, and airplay\) and it works well. Wifi range is more limited that the Gen 2 but you could use a WAP such as an old Airport express if it’s an issue.

4. **发言者 1**（回复第 3 条）：Thanks Richard,  that’s good to know. It will be in room above router so fairly dirty distance through sealing/floor for signal to travel.  Networking is not on my skill list so I’m not sure what the last sentence refers to.

5. **发言者 3**（回复第 4 条）：WAP = Wireless access point.

6. **发言者 1**（回复第 5 条）：I looked it up and if l understand correctly it’s additional router which need to be connected by cable and then sending WiFi signal.  That means I still have to drill holes somewhere which I’dhave to do to connect the Muso directly anyway.  :thinking:

7. **发言者 2**（回复第 6 条）：Not really if you have a plug point near to the Muso. The access point plugs in to the wall power socket. The muso is connected by a short cable to the access point.  The access point then connects by wifi back to the router.  
     
   \[图片省略\]IMG\_25571920×1440 436 KB  
     
   30.00 pounds ish.

8. **发言者 1**（引用未收录发言）：Thanks 某参与者, this is what I was looking for,  to find out it can still connect over WiFi and work fine for most of the time. Generally,  I’m just trying to justifyspending extra money to fix nonexistent problem,  coz my little Marantz works fine and as a bonus includes CD player…

9. **发言者 1**（回复第 7 条）：So it’s now dragging Internet over power cables? My mum has something what use power network and it’s affecting sound very noticeably.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No access to emails within Sogo web interface  
     
   What app is this about, and its version: sogo 5.8.0~ynh9  
     
   What YunoHost version are you running: 12.1.44 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I have started to use the web interface of Sogo, but I cannot see my emails and even the imap folders. I just see the name of the email account. I found in the forum that it already happened, but no actual solution is provided and it was linked with containers, which is no my case.  
     
   Thanks  
     
   Share relevant logs or error messages  
   sogod \[2256941\]: \[ERROR\] &lt;0x5617dbc54360\[SOGoMailAccount\]:2&gt; Could not connect IMAP4

2. **发言者 2**（回复第 1 条）：Hello,  
     
   Did you check this message it could be he root cause of your issue.

3. **发言者 1**（回复第 2 条）：My main domain is not a subdomain, but the hosts file contained my domain without the tld. Adding a line with 127.0.0.1 domain.tld solved the problem. Thanks a lot\!

4. **发言者 1**（回复第 1 条）：Thanks 某参与者 for your feedback. I’ll try to understand the pros and cons of all

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to shape shoulders and back neck  
     
   this is the instruction :Shape shoulders and back neck Next row \(RS\): Cast off 9 \[10: 11: 13\] sts, patt until there are 13 \[14: 15: 17\] sts on right needle and turn, leaving rem sts on a holder. Work each side of neck separately. Cast off 3 sts at beg of next row. Cast off rem 10 \[11: 12: 14\] sts.  
     
   With RS facing, rejoin yarn to rem sts, cast off centre 35 \[35: 37: 37\] sts, patt to end. Complete to match first side, reversing shapings. Therefore need to cast off the 35 stitches before completing the first side,    but don’t know how to reverse shapings for the 2nd side of the neck and shoulder.  :frowning:

2. **发言者 1**（引用未收录发言）：thank you for your help.  I am following the pattern Textured Cardigan \| Women's Knitting Pattern \| Rowan

3. **发言者 1**（引用未收录发言）：thank you so much for providing me with the instructions and the diagram. :folded\_hands:

4. **发言者 2**（回复第 2 条）：Cute\!

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scaling CollisionShape from top/bottom impossible in code?  
     
   Godot Version  
   v4.8.stable.official \[6b1d9928d\]  
     
   Question  
   I'd like to know if it is possible to scale a CollisionShape in code - the same way I can scale it in the UI. Namely by moving just the top handle.  
     
   It looks to me this is actually not possible as the only property related to the size is "height", which scales from the center out/in.  
     
   Can't upload a small video that illustrates my case, but I'd be happy to be proven wrong about animating the scale just from top to bottom and not from the inside out.

2. **发言者 1**（回复第 1 条）：\[某参与者\] THANK YOU\! on the Matrix-chat \(\[链接隐去\] helped me to combine scaling &amp; repositioning as a solution. I’d still love to know if anything like a center/pivot exists, that could be moved instead.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：刚点进 Claude 看到这个  
     
   \[链接隐去\]  
     
   \[链接隐去\]  
     
   \[链接隐去\]

2. **发言者 2**：哈哈挺好的

3. **发言者 3**：你怎么稳定用上 claude 的

4. **发言者 4**：牛 这几天 claude 能不封号都不错了

5. **发言者 1**：发言者 3 不在国内

6. **发言者 5**：哎？这个每月 100 的 API 额度不是一直有吗 我都没咋用  
   要是能多给几张重置卡就好了……  
   （不在国内）

7. **发言者 6**：A 处给你发东西，你敢用吗？哈哈哈，徒增封号概率

8. **发言者 7**：目前 Claude 额度跳起来蹬一周才用掉 20%不到，不送钱都用不完

9. **发言者 8**：有上千的 api cred, 不敢用一点

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you doing this weekend?  
     
   Feel free to tell what you plan on doing this weekend and even ask for help or feedback.  
     
   Please keep in mind it’s more than OK to do nothing at all too\!

2. **发言者 2**（回复第 1 条）：Ratatui is a really nice library for drawing TUI graphics, but doesn’t have very much for the other side: you get key events and that’s it.   
     
   So far, I have a library with an okay API that has text inputs, buttons, checkboxes, validation hooks, and manages focus and event routing for controls. This weekend I hope to add some more stuff to it.

3. **发言者 3**（回复第 1 条）：I was originally planning to start my Christmas vacation, but before that I'll try to fix some problems ahead of a \*big\* migration. Hopefully I can get most of it done today, if not at least there's double pay on Saturdays.

4. **发言者 4**（回复第 1 条）：Today's \[our last\]\(\[链接隐去\] Seattle co-working session for the year. Hope to catch ya there\!  
     
   We've also \[re-enabled\]\(\[链接隐去\] Handmade Minneapolis \(Twin Cities\) so make sure you're subscribed to that mailing list. My hunch is the new meetup host will start you off quickly in January.

5. **发言者 5**（回复第 1 条）：One of the kids’ presents is I’m turning my old office upstairs into a Cool Teen Hangout Spot, with a TV, a bunch of retro game systems \(and a new PS5, but they don’t know that\), their gaming PCs, etc.   
     
   For maximum low-ping I’ve started wiring it for 10G Ethernet up there, gotta finish that this weekend.

6. **发言者 6**（回复第 1 条）：Get lost again in the hardcover version of Min Jin Lee’s novel “American Hagwon”. I already finished the Kindle version. But page turner has much higher fidelity.  
     
   &gt; The rules of engagement have changed already.

7. **发言者 7**（回复第 1 条）：Doing some maintenance on \[链接隐去\] because I received some bug report from email. Glad real humans are still using it\!

8. **发言者 8**（回复第 1 条）：Packaged cbqn on OpenBSD last night to use it for this year advent's of code. I used UIUA in the past, but it's an horror fest to package \(804 deps\). It was fine on Linux as I just downloaded the binary, but I can't get the resolve to build it myself.

9. **发言者 9**（回复第 3 条）：I just managed to finish up the last problem ahead of my own big migration, so I'm rooting for you\!

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Custom selection of banknote denominations for cash withdrawals  
     
   How can an ATM be tagged as supporting a custom selection of banknote denominations when withdrawing cash? Currently, only the available notes can be added, but not the fact that an ATM lets the customer choose which notes they want.  
     
   Would cash\_out:notes:denominations:selectable=yes be a good fit?  
     
   Also see Talk:Key:cash out🎶denominations - OpenStreetMap Wiki

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crysis helmet  
     
   \[图片省略\]Crysis\_helmet\_051920×1920 1.39 MB  
     
       
     
   \[图片省略\]Crysis\_helmet\_011920×1920 1.42 MB  
     
   \[图片省略\]Crysis\_helmet\_021920×1920 1.46 MB  
     
   \[图片省略\]Crysis\_helmet\_031920×1920 1.46 MB  
     
   \[图片省略\]Crysis\_helmet\_041920×1920 1.45 MB  
     
   \[图片省略\]Crysis\_helmet\_061920×1920 1.5 MB  
     
   \[图片省略\]Crysis\_helmet\_071920×1920 1.52 MB  
     
   \[图片省略\]Crysis\_helmet\_081920×1920 1.49 MB  
     
   \[图片省略\]Crysis\_helmet\_091920×1920 1.69 MB  
     
   \[图片省略\]Crysis\_helmet\_111920×1920 1.66 MB  
     
   \[图片省略\]Crysis\_helmet\_121920×1920 1.47 MB  
     
       
     
   Concept by Timur Mutsaev \[链接隐去\]

2. **发言者 2**（回复第 1 条）：supper amazing \!

3. **发言者 3**（回复第 1 条）：Maximum dope\!

4. **发言者 4**（回复第 1 条）：amazing artwork\!

5. **发言者 5**（回复第 1 条）：… Good heavens… a twelve-month silence broken by nothing short of a triumph. Welcome back, sir—this Crysis helmet is an absolute masterclass in sub-d discipline and surface artistry. Such crisp, formidable precision speaks to the very soul of our craft. Truly, a sight to behold.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：吃海底捞还是土豆粉66\[1,100\]

2. **发言者 1**：哦齁齁齁点了一堆料居然才23

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\] 不合時代的板規應該廢除  
     
   板規這東西  
   是從2000年有討論板開始的東西  
   隨著時代進步  
   板規這東西也應該廢除了  
     
   為甚麼脆會有大量使用者  
   因為脆沒板規  
   是個可以暢所欲言的地方  
   IG前幾年會紅也是如此  
     
   但低卡學著某社区走板規路線  
   也慢慢的越來越少人用了  
   只要風向不對有心人想搞你  
   集體舉報你就會被停權  
     
   現在年輕人要的是言論自由  
   只有老人還在死守這規定  
     
   某社区也很多人說不爽就去脆就去低卡啊  
   這種井底蛙的態度更是趕走了不少人  
   才再事後發文某社区是不是末落了？  
     
   那些喜歡舉報違反板規的  
   喜歡當板主水桶人的  
   真的覺得這樣留著住用戶嗎  
   還是覺我爽就好  
   這叫做鄉民的正義？  
     
   在這樣的環境下  
   終究會變成一個小圈子，小團體  
   而且只會越來越少人  
     
   如果你還是看不起其他社群平台  
   只能說真的只能活在自己的世界

2. **发言者 2**（回复第 1 条）：0.3%的人口貢獻10%的流量

3. **发言者 2**（回复第 1 条）：信阿祖不如信我是秦始皇

4. **发言者 3**（回复第 1 条）：此處不留爺,自有留爺處,不要花費心

5. **发言者 3**（回复第 1 条）：力對網路走心

6. **发言者 4**（回复第 1 条）：要不要說說為什麼臉書有更大量的使

7. **发言者 4**（回复第 1 条）：用者? 因為每個社團都有版規

8. **发言者 5**（回复第 1 条）：有板龜對於想要愛護板龜的人很好用

9. **发言者 6**（回复第 1 条）：留下你發廢文有什麼好處嗎

10. **发言者 7**（回复第 1 条）：人多廢文多有啥用？

11. **发言者 8**（回复第 1 条）：某社区本來就是學術討論區 又不是跟脆

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Playing card holder  
     
   My mother I ves playing cards and goes to play 3-4 times a week so I made her this card holder.  
     
   I couldn’t find cards to display so I put in some Christmas Dad jokes, of course the cards slide all the way down but if I did that how would you read the jokes :rofl:  
     
   \[图片省略\]10000226801920×1446 445 KB  
     
   \[图片省略\]10000226791920×1395 486 KB

2. **发言者 2**（回复第 1 条）：What a thoughtful gift\! And a hilarious action shot\!

3. **发言者 3**（回复第 1 条）：Heh, the dad jokes are hysterical but also stylishly displayed in your mom’s new card holder. Lovely deisgn and execution\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frendica install always fails with gitlab error  
     
   What app is this about, and its version: Friendica  
     
   What YunoHost version are you running: 13.0.11  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Installation of friendica always fails.  
     
   Looks like the gitlab ratelimiter allows the first two files to be downloaded but not the third.  Perhaps the install needs to include pauses &amp; re-tries ?  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：I’ve mirrored bookface to friendica\_ynh on Github, you can give it a try \(CI still running CI passed, now waiting for release\) by installing from a branch:  
     
   yunohost app install \[链接隐去\]  
     
   \(or insert \[链接隐去\] as a custom app URL in webadmin\)

3. **发言者 1**（回复第 2 条）：Golly, that was quick \!  
     
   Yes, that installed for me first time from the command line :grinning\_face:

4. **发言者 2**（回复第 3 条）：The version is now available in the catalog under 2026.05-1~ynh2

5. **发言者 1**（回复第 4 条）：Thanks for your great support,  
     
   Pete

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How many skeins of yarn  
     
   Hi everyone,  
     
   I am knitting a sweater. The pattern is called Stormcoat by MONM Knitting.  Pattern calls for WoolFolk Flecy Bulky yarn. One skein weight 100 grams and is 109 yards long For Size Medium pattern states 1100 grams of yarn are needed.  I am substituting the yarn with Malabrigo Chunky Yarn.  one skein weighs 100 grams and 100 yrds.  How many skeins of yarn do I need.  Thanks for the help

2. **发言者 2**（回复第 1 条）：Have you swatched with the yarn you wish to use?  There’s a difference in yds/gr so gauge could be an important factor.  
     
   Note:  I’m avoiding the math story problem on purpose.  On it’s face it looks pretty simple but the diffence in yds/gr could matter more than I think it should.  I suck at math anyhoo.

3. **发言者 3**（回复第 1 条）：You would need 12 skeins or about 1200 yards. Maybe add in one more skein just to be sure to have enough.  
     
   \[链接隐去\]  
     
   Great looking coat\!

4. **发言者 1**（回复第 3 条）：Thank you. I wasn’t quite sure.

5. **发言者 1**（回复第 3 条）：Do you think that the Malabrigo yarn is a good substitute ?

6. **发言者 1**（回复第 2 条）：Thanks for the tip. I haven’t ordered the yarn yet, so I haven’t swatched the yarn. The pattern states you can use any bulky or super bulky yarn, but it reminds you to check the gauge and needle size.

7. **发言者 1**（引用未收录发言）：Thank you I’m going to save this email so I can figure the math out myself

<!-- samples:end -->
