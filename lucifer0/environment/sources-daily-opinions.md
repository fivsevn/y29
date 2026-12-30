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

<!-- intake-request:intake-ddba6797d86d4312885a6dbd9e10d9fc -->
<!-- samples:start -->

采集时间：2026-12-31 01:07:08（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：割牛肉。三百米外，卡车上的牛的尾巴还在晃，这边一沓子塑料袋已经握在了手里。

2. **发言者 1**：对不起搞错了，不是这只。  
     
   是另外一个村的另外一只。  
     
   到的时候已经是散着白气的红肉了。  
     
   塑料板和羊皮边的议论听不清楚，门边的小狗耸动着鼻子。  
     
   挂钩挂在铲车上，勾着牛盆骨。退得过快的铲车差点把肋骨拖到尘土里。  
     
   秤边的人三五站立，等待刀与斧剁下的红与白，账本和笔即将把斤两变成金银。  
     
   直到人和鲜肉把把内脏抛给了板子和羊皮，聚向了负责粗加工的三轮车，秤才终于忙起来。  
     
   又有一位回到内脏边，放出牛粪，分出心脏。  
     
   牛粪像稻草一样摊在地上，一大摊，不是坨。  
     
   回了村。最开始那只牛被勾在挂钩上。

3. **发言者 2**：牛肉放着我来\(\*´∀\`\)

4. **发言者 3**：不敢想铜锅涮肉有多香\( ´ρ\`\)

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：其实 MITNC-1.0 和 MITNC-1.1 都不是我想要的，我想要的如下：  
     
   No license is granted to any entity \(or its affiliates\) to use, copy, crawl,  
   index, train, fine-tune, or evaluate any commercial AI or machine-learning model  
   using this Work while restricting access to the corresponding public model or  
   service based on a user's country, territory, or geographic region.  
     
   For clarity, this condition does not restrict independent individuals or  
   organizations from using this Work with third-party tools or services of their  
   own choice.  
     
   两个问题：  
   1、之前合入的 PR 没让签 CLA，还得声明哪些还是 MIT。  
   2、会影响一些发行版分发渠道，导致那些渠道无法升级。

2. **发言者 2**：想加就加，这还要问呢。Claude 封号时问过你吗？

3. **发言者 3**：这属于伤害自己人，对敌人未伤分毫的东西  
   你觉得 A\\ 都能说出 '我只会限制你，我自己没有任何限制' 这种话、不择手段毫无顾忌去收集数据的情况  
   搞个 License 它会在意吗？

4. **发言者 4**：你这是 NO AI 吧，也不只是 No Claude

5. **发言者 5**：君子协定，对 Claude 无效

6. **发言者 6**：众所周知，这个协议只能：  
   1. 表明自己的态度  
   2. 拦截其他 Claude 的用户  
   3. 对 A\\ 以及他的内部模型没有任何作用

7. **发言者 7**：改完了就不叫开源协议了，只能叫协议

8. **发言者 8**：a/又没有原则,加不加都一样

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Who's leading the investment?" \[blurred\]  
     
   \[链接隐去\] by a vc smokes and mirrors post, I tried to figure out how easy it is to make ai’s recover hidden information.Now i have a bit of knowledge into this so could guide it somewhat - but the ease and speed of it is staggering.

2. **发言者 1**（回复第 1 条）：Direct link to proof of concept: \[链接隐去\]

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Darktable: UI tidy up...  
     
   Just wondering how I delete an unused item from my module stack, this time a watermark?  
     
   \[图片省略\]watermark318×118 4.87 KB  
     
   The one disabled is the one I’d like to go. The enabled ones should stay as is.  
     
   Hoping someone can help.  
     
   Cheers.

2. **发言者 2**（回复第 1 条）：Click on the double square icon, then “delete this instance” or am I missing something?

3. **发言者 1**（回复第 2 条）：Perfect. Thanks\! I knew it would be easy, but just couldn’t figure it out.

4. **发言者 2**（回复第 3 条）：glad it worked :slight\_smile:

### 讨论 5

匿名摘要：一位参与者谈起一段伴侣关系中要不要再给彼此机会，回帖认为更要紧的是当事人自己如何选择。

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Textures missing in glb file  
     
   \(topic deleted by author\)

### 讨论 7

匿名摘要：有人买到心仪的音响器材，想看其他人的配套设备。回帖有的让他自己搜，有的直接发照片，也有人聊外观和音质的取舍。

### 讨论 8

匿名摘要：地图编辑者问自行车道上的骑马通行信息应怎样填写，回复谈到现实使用情况和当地规则。

### 讨论 9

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

### 讨论 10

匿名摘要：一位编织爱好者最近手指疼，向有类似经历的人打听。

### 讨论 11

匿名摘要：给人准备的节日礼物付款后迟迟没发出，下单的人不清楚该联系哪一方。

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Modem Citizens: Unleashing Qualcomm's Hidden RF Capabilities

2. **发言者 1**（回复第 1 条）：The presentation shows how a Qualcomm modem in a flagship smartphone is used as a general purpose SDR across many different frequency bands, which is an incredible find. It enables you to monitor and speak various protocols including WiFi, LoRa and DECT using an unmodified phone.

3. **发言者 2**（回复第 1 条）：I was in the lecture hall for this and the demos were really impressive. Like doing skateboarding tricks on a Qualcomm chip

### 讨论 13

匿名摘要：出门在外的人临时发现跨年住宿难订又涨价，发帖抱怨。

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hi everyone, just joined and saying hello  
     
   Hi everyone, I have just joined the forum and wanted to say hello first. I am still learning my way around Arduino and have been enjoying reading through some of the project posts here. Looking forward to learning from the discussions and hopefully trying a few small ideas of my own. Nice to meet you all\!

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   have been enjoying reading through some of the project posts here.  
     
   Wow\! 29 posts in 2 minutes\! You must be one of those speed readers we hear about. Did you take a course or did you just learn how to do it on your own?  
     
   Looking forward to hearing more about your small ideas.

3. **发言者 1**（回复第 2 条）：Haha, I wish\! Mostly I was just skimming titles and opening the ones that looked interesting — definitely didn't actually read all of them. Still just exploring for now :grinning\_face\_with\_smiling\_eyes:

4. **发言者 3**（回复第 1 条）：\[图片省略\] 某参与者:  
     
   Let's tell people to start with Arduino UNO Q  
     
   I wonder if that's the best place to start. The ATmega328P is simple enough to teach the basics of C\+\+ coding and interfacing to modules, but without the extra complexity. I do wonder if beginners starting with Arduino UNO Q are taking too big a step.

5. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Nowadays, due to the advent of AI, people's minds have adapted to parallel learning  
     
   AI has this to say about that: "The statement sounds somewhat scientific but lacks the precision necessary to convey a clearly defined concept."

6. **发言者 4**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   parallel learning—making the UNO Q a good choice, as it combines both hardware and software to handle acquiring real-time data all the way to publishing it on the information highway.  
     
   Also pretty painful when you learn concepts like "magic smoke".

7. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   implies sequential learning. Nowadays, due to the advent of AI, people's minds have adapted to parallel learning  
     
   QWERTY versus two finger typing disproves it.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：太可怕了。  
   丧尸毁灭工程，一个古老游戏被优化成 3D 游戏，还比以前的性能强。社区爆发的活力恐怖，各种天马行空的模组。  
   可以说游戏是从 ai 里长出来的。  
     
   FF14 的各种本地模组，太可怕了，各种模组移植，各种炫酷的特效，以前都不敢想的。  
   魔兽世界，插件各种井喷，第三方的魔改客户端质量直逼官方客户端，私服比以前更活跃了。  
     
   比较惨的。  
   炉石传说，现在天梯传说分段都能看到各种高级脚本。  
   金铲铲国服第一被 AI 拿到了。  
   QQ 斗地主，这都不算事儿了。  
   麻将牌，各种神仙乱飞。  
     
   至于游戏周边工具，更是数不胜数。  
   一键换装，日志分析，24 小时托管，仓管优化。太多了。  
     
   卡牌游戏属于重灾区，想到对面可能是 AI，连玩的兴致都没了。

2. **发言者 2**：现在的情况是 AI 本身已经是最大的游戏了，这可比游戏要上瘾多了

3. **发言者 1**：还有一个非常小众的策略经营类游戏  龙之崛起。  
   我都能在 B 站上刷到有人用 AI 给这个游戏做修复和添加功能，然后收费。  
   GitHub 上随便一查，还发现 2 个做逆向的仓库。

4. **发言者 1**：发言者 2 确实。而且好贵。  
   魔兽一张月卡才 75。相比较而言 AI 太贵了。。。

5. **发言者 3**：龙之崛起我玩过，又古老又小众

6. **发言者 4**：以前做外挂是一帮人拿着 od 拿着 ce 拿着 wireshark 拿着各种解包工具在那把接口和数据靠人力摸出来，可能还得浪费几个账号花好几天才能把实现做好。。。  
   现在 ai 出来只要一个小学生拿着家里给的零花钱然后对着天喊一句“拜托了~ai 大人”然后去睡觉，第二天 ai 就给你把客户端变回源码提交到 github 了，甚至还能顺手给你把官方的 bug 一起修了。。。  
     
   我之前还是专门为了拆包才学的 nodejs 的来着，现在都不写代码了，什么远古失传协议，什么动态加密，什么替换位图字体。。。  
   没用了，不如回去学习语文，以后写作文比脑子重要。。。

### 讨论 16

匿名摘要：一位做过开发的人在离开行业一段时间后，想知道现在该怎样重新求职。

### 讨论 17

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

### 讨论 18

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

### 讨论 19

匿名摘要：有人回顾今年和伴侣相处的日常，回帖打趣连这里也有年报。

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verleso \(Clair Obscur: Expedition 33\)  
     
   \[图片省略\]Verleso4800×2700 2.45 MB  
     
   \[图片省略\]Verleso-Alpha4096×2304 317 KB  
     
   \[图片省略\]Verleso-Detail3000×2000 1.31 MB

2. **发言者 2**（回复第 1 条）：GOAT Game  
     
   Clean renders :fire:

3. **发言者 1**（回复第 2 条）：thank you so much \!\! :heart:

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：TileMapLayer misalignment on game, but not on workspace  
     
   Godot Version  
   V4.8  
     
   Question  
   Hi. when I start the game, I see that the path on the TileMapLayer is misaligned by one pixel. However, when I check the workspace, it looks aligned.  
     
   Here is what it looks like when it start up the game. Strange thing to note, it’s only the top corners.  
     
   \[图片省略\]  
     
   Here is what it looks like in workspace.  
     
   \[图片省略\]image420×116 1.54 KB  
     
   I have made the TileMapLayer separate.  
     
   \[图片省略\]image417×121 1.55 KB  
     
   I have tried shifting/removing the pixels in the asset, but that also misaligns the path.

2. **发言者 2**（回复第 1 条）：odd  
     
   can you post a video or a zipped form of the project to get a better look?

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Konsens zur Erfassung von addr:country?  
     
   Continuing the discussion from ALKIS vs Luftbild - Neuer Nutzer:  
     
   Gibt es für DE eigentlich einen Konsens zur Erfassung von addr:country? Mir ist neulich aufgefallen, dass es wohl einige Mapper gibt, die diesen Addressteil massenhaft bei existierenden Adressen ergänzen. Die Wikiseite dazu ist wie üblich nicht eindeutig.  
     
   Die einen argumentieren, dieses Attribut vereinfacht die Auswertung von Adressen erheblich, die anderen halten es für überflüssig, weil sich das aus der boundary ableiten lässt.  
     
   Ich selber zweifele ein wenig am Nutzen für Auswertungen, da die Erfassung sehr große Lücken aufweist und auch immer lückenhaft bleiben wird, alleine schon weil das Feld im Adress-Preset von iD überhaupt nicht enthalten ist. Und solange das so ist, könnte es vermutlich auch ganz weg, so wie es einige Länder bereits festgelegt haben. Oder?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Gibt es für DE eigentlich einen Konsens zur Erfassung von addr:country?  
     
   Wäre mir neu. :wink:  
     
   Ich persönlich finde es redundant und lasse es meist weg.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Vielleicht sollte man JOSM diesbezüglich mal updaten, denn einen wirklichen Mehrwert bietet das Attribut nicht, oder? Ich denke dabei an is\_in, das auch irgendwann als überholt aussortiert wurde.  
     
   Naja, mit der Argumentation kannst du dann aber auch PLZ und Ort oder Ortsteil auch raus schmeißen…

4. **发言者 1**（回复第 1 条）：Deswegen stelle ich die Frage ja hier. Wenn so Attribut einen Mehrwert für die Darstellung oder Auswertung der Daten bringt, sollte es auch im iD preset enthalten sein. Wenn das nicht der Fall ist, sollte es aus den JOSM presets und tools raus. Halbe halbe macht da m.E. überhaupt keinen Sinn.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：King Cole Aran pattern 6190  
     
   Hi, has anyone knitted this jumper?  I am having difficulty with the armholes of the sleeves, mine don’t match up with the armholes of the front and back by a long way. On the front and back it says to knit a further 46 rows after decreasing but not the sleeves. Can anyone help with this please?

2. **发言者 1**（引用未收录发言）：Thankyou, I think I now \(hopefully\) understand.

3. **发言者 2**（回复第 2 条）：Hope that it all works out for you. If not, come back and ask again, and please do let us see a photo when you finish.

4. **发言者 3**（回复第 1 条）：Yes, it looks to me like the sleeves are basically just straight tubes that go right into the armholes of the vest, creating a t-shaped sweater with a slightly dropped shoulder.

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：String operations are evil \(2025\)

2. **发言者 2**（回复第 1 条）：This article is absolutely correct. When it comes to BOM \(byte order marks\). Paths as an array of parts is also an interesting idea. A lot of the Unicode problems arise because written human language is simply weird. What a mixed bag of a post.

3. **发言者 3**（回复第 1 条）：Please nobody go and check how the entire DevOps ecosystem works.

4. **发言者 4**（回复第 1 条）：Got bitten by this a few days ago. I was passing a search term from one program to another, and a shell in between turned \\\\ into \\. I didn't even get an error it just gave me a list of results that looked completely fine. In the end I took the shell out instead of trying to escape it better.

### 讨论 26

匿名摘要：有人用压纹和拉链造型做成衣服样式的感谢卡，几位回帖者聊起细节和其他可以套用的主题。

### 讨论 27

匿名摘要：看到孩子在前面跑，家长在后面追，楼主想起自己小时候挨罚的事。

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fan is not running, and no sensors can be found  
     
   The first week or two of running the Ventuno Q, the fan would sporadically spin at very low RPM. I wrote a power virus to see what the box could do, and the fan still didn't kick in. Ran the same test on an EVK and got this:  
     
     \|                             │      EVK       │ Arduino, fan stopped │  
     │ CPU FMA                     │  0.135 TFLOP/s │        0.132 TFLOP/s │  
     │ CPU memory streaming        │       8.9 GB/s │             8.3 GB/s │  
     │ GPU                         │  0.334 TFLOP/s │        0.149 TFLOP/s │  
     │ NPU                         │   4.03 TFLOP/s │         3.99 TFLOP/s │  
     │ Peak temperature \(NPU\)      │        65.6 °C │             106.6 °C │  
     │ Peak temperature, CPU / GPU │ 60.2 / 61.7 °C │      101.5 / 99.6 °C  
     
   I installed a sensor app to try to troubleshoot this, but the sensor app can't find any sensors, so no cpu temperature or fan speed.  
     
   How do I determine if my fan is busted or I am just not getting the fan modes to cool the SoC?

2. **发言者 1**（引用未收录发言）：发言者 2 Wow, fancy repo you got there. Need to do some reading to understand the how-to, but that is a lot of cool functionality. I am very jealous that you understand this board well enough to rearchitect the firmware. Anything that makes RPCs faster by thinking through the system is worth investing time in. Has QC made you an offer yet, :slight\_smile:

3. **发言者 2**（引用未收录发言）：The one I have does spin pretty freely \(at least a few RPM\) if I blow on the fan, so it may be the fan.  
     
   I think you may have an early fan failure that should be under the hardware warranty.

### 讨论 29

匿名摘要：一份占用节日晚间时间的集体活动通知引起吐槽，回帖也在议论组织者。

### 讨论 30

匿名摘要：有人分不同文体比较语言模型压缩文本的效果，发现其中一类的结果和日常阅读印象有点吻合。

### 讨论 31

匿名摘要：参与制作虚拟现实场景的人分享了几个人物模型，介绍了面部和服装的制作过程。

### 讨论 32

匿名摘要：有人想给唱机换连接线，问用相近设备的人听感如何。回帖聊到各自装过的线和接口。

### 讨论 33

匿名摘要：一件双股线织的外套试穿后袖子不合适，楼主问如何方便地拆开绕回两团，有人建议拆着直接织。

### 讨论 34

匿名摘要：楼主邀大家说说年度游戏，有人问从体验版转为正式发行算哪类，另一人先说不算，后来又说是玩笑。

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：File descriptors with strings attached

2. **发言者 2**（回复第 1 条）：Linux really will do anything to avoid implementing Capsicum.

3. **发言者 3**（回复第 1 条）：From the title I expected meta data attached to fds, which would be useful for things like adding MIME-types to stdin/stdout. But this is useful too, I guess.

4. **发言者 4**（回复第 2 条）：What if they come up with a capability system, but nobody tells them until after?  
     
   Reminds me of Guido's opposition to lambdas; "NO, that sounds too theoretical/complicated", "wait, this is actually useful\!"

### 讨论 36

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

### 讨论 37

匿名摘要：有人开串约大家跨年互送祝福，并讨论接收方式。

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\*\*标题\*\*  
     
   给 too many lemons 做了个攻略站，街上堆了 10 亿个柠檬，第一步是攒 3 美元买榨汁器  
     
   \*\*正文\*\*  
     
   一辆卡车把整条街埋在了柠檬堆里。怎么办？支个摊，卖柠檬水。  
     
   《Too Many Lemons》开局只能徒手捡两个柠檬，走到案板前切开、榨汁、装杯，再端去摊位卖。每杯 1 美元，跑完第一趟刚好赚 2 美元，离买一台手动榨汁器还差 1 美元。  
     
   我给这款游戏做了个中文玩家也能照着玩的攻略站，把第一笔生意怎么做、后面买什么设备、怎么跟朋友联机分工都整理了一遍。站里也能直接玩，电脑和手机浏览器都行。  
     
   我觉得最有意思的是，买完榨汁器之后，下一笔钱该花在哪儿？要是案板上总没柠檬，花 9 美元买个桶，一趟多拎几个，可能比花 12 美元换台更快的榨汁机划算。  
     
   想试一局可以选 \*\*Quick play\*\*，刷新或关掉页面就会结束这局。想下次接着玩，记得选 \*\*Play with saves\*\*。  
     
   \[Too Many Lemons\]\(\[链接隐去\]  
     
   有玩过的朋友吗？你们是先买桶还是先升级榨汁机？也想听听联机时谁最容易忙不过来。

2. **发言者 2**：AI 写的文案？

3. **发言者 1**：发言者 2 啊哈？这不尴尬了🥲

4. **发言者 3**：发言者 2 百分百的，最后一句我懂，因为我也曾经让 AI 写过。

### 讨论 39

匿名摘要：有人觉得自己越来越难坐下来专心做完一件事，问其他人今年有没有类似体验。

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What happened to my streak? is it a bug? can i fix it?  
     
   i basically been perserving it through the days and it wend down to 1 without a reason though i studied today and yesterday  
     
   \[图片省略\]10000356671116×340 41.6 KB

2. **发言者 2**（回复第 1 条）：timezone jumping to utc-12 on its own is wild. no wonder streaks keep dying

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Pooh Bear Memory 🍯  
     
   \[图片省略\]Winnie\_the\_Pooh\_BlenderArtist\_Q933840×1800 4.72 MB  
     
   Some stories never leave your heart. :honey\_pot::deciduous\_tree:  
     
   Winnie the Pooh was one of my childhood favourites, and it will always hold a special place in my heart. Inspired by those beautiful childhood memories, I decided to recreate a little piece of that magical world in Blender.  
     
   A small tribute to a story that made childhood feel a little more magical. :heart:  
     
   Inspired by Winnie the Pooh  
     
   Created In Blender 5.3  
     
   Graded in photoshop  
     
   Assets are from sketchfab  
     
   \[图片省略\]Screenshot 2026-12-29 2104401132×529 615 KB  
     
   Viewport display

2. **发言者 2**（回复第 1 条）：That’s very nice :grinning\_face\_with\_smiling\_eyes:

3. **发言者 1**（回复第 2 条）：Thank you so much\! I really admire your work and have learned a lot from you :heart::heart:

4. **发言者 3**（回复第 1 条）：nice work \!

5. **发言者 4**（回复第 1 条）：It looks like CR’s feet are being clipped by that rock.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：3D Retro Character  
     
   What if the C64 never died? I made a real-time 3D character engine in its 16 colors  
     
   Hi everyone\!  
     
   I kept wondering what home computers would look like today if the golden age had never ended. So I made C64 3D Engine.  
     
   To be clear: it runs on a Windows PC, not on a real C64, and it’s not an emulator. It’s a love letter to the look of the machine.  
     
   What it does:  
     
   Loads 3D models and animations \(Mixamo works\) and renders them in real time  
     
   A Strict mode with the 16-color palette and big chunky pixels, and an Enhanced mode that takes more liberties  
     
   25 rendering styles: Gouraud, Phong, wireframe, CGA, VHS, point cloud, rotozoom…  
     
   Characters that feel alive: they look at you, blink, breathe, and can lip-sync to an audio file  
     
   The character in the video is called Echo, and she presents the demo herself. Her voice is synthetic, and I built the engine with the help of AI.  
     
   Video: \[链接隐去\]  
     
   Which rendering style feels the most “C64” to you? And what’s missing? Honest feedback welcome\!

### 讨论 43

匿名摘要：有人犹豫要不要买昂贵的二手音响电源线。有人列自己的购买经历，有人觉得没试听就买太冒险。

### 讨论 44

匿名摘要：地图编辑者嫌地下停车通道和地面路网叠在一起，询问如何标记。有人建议标出层级，后面又讨论能否区分通行用途。

### 讨论 45

匿名摘要：看多尺码图解织到加针那行，针数总对不上。两位回帖者分别问尺码、核算每组加针和起针数。

### 讨论 46

匿名摘要：大家在节日串里互道祝福，夹着玩笑和礼物照片。

### 讨论 47

匿名摘要：有人反感小圈子里的偏好被转出去嘲弄。有人追问究竟是什么，有人接话开起玩笑。

### 讨论 48

匿名摘要：一位用户想知道连续举报有没有上限。几个人看过提示后讨论需要等多久，以及新账号隐藏资料的问题。

<!-- samples:end -->
