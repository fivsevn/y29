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

<!-- intake-request:intake-e6bcefcdb6044d04a46c1dcd9ad9a132 -->
<!-- samples:start -->

采集时间：2026-12-06 00:58:44（北京时间）

### 讨论 1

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

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to connect signal with parameters using C\#?  
     
   Godot Version  
   Godot 4.7.2.stable.mono  
     
   Question  
   I have my root node of the scene emitting a custom signal \(which emits a reference to itself in the scene tree\):  
     
   \[Signal\]  
   public delegate void GiveRefToMainEventHandler\(Main main\);  
     
   public override void \_Ready\(\)  
       \{  
           EmitSignal\(SignalName.GiveRefToMain, this\);  
     
   I can connect this signal to its children through the editor just fine but I also need to connect the signal to scenes that will only be instantiated during runtime \(hence can’t do it through the editor\), so I’m trying to connect the signal to those scenes through code but I don’t know what the syntax is. Here’s my current attempt \(which throws the compiler error 'EnemyOne.SignalName' does not contain a definition for 'OnGiveRefToMain'\):  
     
   public Main main  
     
   public override void \_Ready\(\)  
   	\{  
           Connect\(SignalName.OnGiveRefToMain, OnGiveRefToMain\(main\)\); //this isn't right  
           //\[rest of code in my \_Ready method\]  
       \}  
     
   private void OnGiveRefToMain\(Main main\)  
       \{  
           this.main = main;  
       \}  
     
   I’m super appreciative of any/all responses :slight\_smile:

2. **发言者 2**（回复第 1 条）：Here’s a comprehensive explanation of signals in C\#:  
     
   C\# signals — Godot Engine \(stable\) documentation in English

### 讨论 3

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

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rega AOS MM Phono Stage  
     
   Newly announced phono stage priced at £699 and intended to pair with the ND cartridges. Looks like another belting deal from Rega given the price of the MC version. Some blurb from Rega:  
     
   “Our engineers were set the challenge of developing a dedicated, high-performance moving magnet phono stage that would surpass the capabilities of our multi-award-winning Fono MM and provide the ideal partner for Rega’s Nd range of moving magnet cartridges. The result is the AOS MM, a fully discrete phono stage that builds on the foundations of our highly successful Fono MM circuit, with significant improvements to the input stage, power supply and RIAA equalisation circuitry. This has been combined with discrete symmetric circuitry as developed for the award winning Aura reference MC stage.”  
     
   I literally just purchased the Fono MM MK5 and an ND7, which I’m enjoying immensely, so I’m in no rush to buy this. I have to admit it will be on my list for sometime later next year though :grin:

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I have to admit \[an Aos MM\] will be on my list for sometime later next year though :grin:  
     
   You know you want one\!

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   However the old IOS MC stage were miles better than Fono MC / Aria MC.  
     
   Strange that a £4k phono stage would be better than £1100 or £250 ones

4. **发言者 4**（回复第 3 条）：I like the \(British ?\) humor.:cowboy\_hat\_face:  
     
   My point was also - untold - if you can find such IOS in good shape, they might be priced near Aria level, at least mine was. That is if you only need MC stage.

5. **发言者 5**（回复第 1 条）：I just purchased a Rega P6rs,   I’m looking forward to reading reviews on this phono-stage as it could be the upgrade for the phono-stage in my SN3.

6. **发言者 1**（回复第 1 条）：I caved this morning after a long week at work and treated myself. I’ll update once it’s been delivered and I’ve formed initial impressions. The dealer I purchased from said it’s a noticeable improvement over the Fono, especially with an ND7 cartridge. Looking forward to receiving it.

### 讨论 5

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

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Color grading in blender?  
     
   Hello Artists,  
     
   Currently i am trying to build up a node asset for color grading for highlights and shadows since color grading in blender is very tough when you move slightly it gets off very fast, i have tried a bit and it looks very promising and if i wil manage to make good i will.be sharing for you all guys. I try to compare it with da vinci resolve but the issue of mine is that when i create the contrast my colors saturation decrease it instead of looking rich in colors they look less saturated. What kind of node system would be needed to make create contrast and at the same time to make images more rich in colors. Approximately as da vinci resolve

### 讨论 7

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

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：发动FatGPT，小肥想找个应该是鸽版的串，求帮忙\( ;´д\`\)  
     
   设定大意是主角勇者抓到了魔王，但是魔王一旦死去的话勇者身上众神的祈福就会随之消失，巨量队友死亡之类的掉san回忆袭来差点把勇者搞疯，印象里主角好像还有个骑士朋友？只能想起来这些了\( ´д\`\)  
     
   jp取岛用岛

2. **发言者 1**：jp

3. **发言者 2**：是某社区的吗，是这些串之一吗

4. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   是某社区的，印象里没有r18要素，标题内容实在记不清了可能是重点的这几个\( ﾟ∀。\)7感谢肥哥

5. **发言者 1**：jp

6. **发言者 1**：分享图片

7. **发言者 2**（回复第 4 条）：\[引用第 4 条\]  
     
   下面有串号，可以搜一下看看里面有没有  
     
   因为这个搜索的限制是我的浏览记录，我对这个串没什么印象，有可能没看过

8. **发言者 2**：\[链接隐去\]  
     
   只有这个像一点，但是感觉也不是

9. **发言者 1**：还是没找到･ﾟ\( ﾟ∀。\) ﾟ。求肥哥助力

10. **发言者 3**（回复第 3 条）：\[引用第 3 条\]  
     
   这是什么搜索

11. **发言者 1**：分享图片

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ventuno Q SSD Speed &amp; Thermal tests vs eMMC \+ RootFS OS migration to SSD  
     
   I made short video where I test SSD speeds under various loads like sequential writing, sequential reading and random 4K. I graphed these results with temperature readings and also added Thermal cam footage.  
     
   Also I tested small custom made 2230 SSD Heatsink \( idea from \[某参与者\] topic \)  
     
   Spoiler alert SSD is vastly superior \(15-30x\) and Heatsink drops temperatures by almost half \(watch the vid :wink: \)  
     
   All SSD tests were done after migrating rootfs to SSD, so OS and everything runs from SSD: GitHub - 发言者 1/ventuno\_ssd: SSD NVMe Install on Arduino Ventuno Q · GitHub  
     
   I added small findings from using this script on 2nd Ventuno, but I'd be glad if more ppl test it \(it formats the SSD, back up your data\!\)  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：I used your script, and everything works perfectly. The sudo rsync -av /boot/ /mnt/emmc/boot/works perfectly when I update.

3. **发言者 1**（回复第 2 条）：Nice\! I'm glad it could be of help. Let me know if you find any issues/improvements.  
     
   I'd also like if some Arduino staff could try it/improve it 发言者 3  
     
   This rootfs migration was done on Nvidia Jetsons before they enabled booting directly from NVMe.

4. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   is 26 still not supported?  
     
   As far as I know, yes.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：6 位数字的.xyz 域名，用了几年了，不停的写博客，google 和 bing 基本不收录。  
     
   便宜没好货！

2. **发言者 1**：便宜是真便宜，一年一刀，一次注了十年，这是赚了还是赔了 : D

3. **发言者 2**：有这好事,还是不错的

4. **发言者 3**：xyz 就是图首年便宜，续费都很贵

5. **发言者 4**：原来如此，其实也不重要

6. **发言者 5**：发言者 3 楼主说的是 1.111b，注册续费同价，只要 0.99 刀/y

7. **发言者 6**：xyz 默认就是垃圾站域名啊

8. **发言者 7**：1 刀十年，亏不亏🤔

9. **发言者 8**：上次谷歌跑路前，弄了两个十年，用来 ddns

10. **发言者 9**：不收录好啊，有些东西就是不要收录

11. **发言者 10**：买这域名就图它便宜，你个数字域名别人也不喜欢记啊。

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Question About Retouching  
     
   I often run into the problem that the target area overlay is too dark, but I can’t find a slider to change it, nor any documentation other than the darktable manual.  
     
   I would really appreciate some help.  
     
   View of Source and Target  
     
   \[图片省略\]Screenshot 04.12.2026 um 10.22.09 AM1792×734 1.46 MB  
     
   Module Settings  
     
   \[图片省略\]Screenshot 04.12.2026 um 10.30.44 AM682×626 34.2 KB  
     
   Mask Settings  
     
   \[图片省略\]Screenshot 04.12.2026 um 10.22.38 AM694×1002 32.6 KB

2. **发言者 2**（回复第 1 条）：That is a quirk of the healing algorithm I also know from my lightroom days. I usually switch to clone mode \(the two circles\), but that has its downsides, too.

3. **发言者 3**（回复第 1 条）：Try not to feather the selection when using the healing mode, and avoid including areas with vastly different luminosity, like the table here. Leave a bit of margin, and if needed, refine it later with the clone tool.

4. **发言者 1**（回复第 3 条）：Thanks for the tips, I will try it out.

5. **发言者 1**（回复第 1 条）：I reduce the feather selection, this removed the darken effect.  
     
   A additional mask in clone mode with a bigger feather area gives me a very nice result.  
     
   Many thanks for help.  
     
   \[图片省略\]Screenshot 04.12.2026 um 12.39.00 PM1632×396 731 KB  
     
   result:  
     
   \[图片省略\]Screenshot 04.12.2026 um 12.34.58 PM2058×404 889 KB

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Post-Quantum GitHub SSH

2. **发言者 2**（回复第 1 条）：This is the first post I've seen with actual clear recommendations on, like, what I'm supposed to do, instead of a whole shitton of vagueposting and fearmongering. So, thank you for that.

3. **发言者 3**（回复第 2 条）：I've been having the same feeling, I get that it's a big deal but like what should we do? Thanks to this post I got a better idea now.

4. **发言者 1**（引用未收录发言）：Thank you; I've fixed the post to reflect that.

5. **发言者 4**（回复第 4 条）：Nice to see, thanks\! Sorry if my tone came off as harsh. It's been a long week.

6. **发言者 5**（回复第 1 条）：Sadly, 1password currently only supports rsa and ed25519 keys.    
   I opted for rsa-4096.

7. **发言者 6**（引用未收录发言）：The issue on \`KexAlgorithms\` may only exist on macOS. On Linux distros:  
     
   \`\`\`  
    06:33 ❱ ssh -v -o ControlPath=none -T \[联系方式隐去\] 2&gt;&amp;1 \| grep "kex: algorithm"  
   debug1: kex: algorithm: mlkem768x25519-sha256  
    06:34 ❱ rgrep mlkem /etc/ssh 2&gt; /dev/null  
    06:34 ❱ ssh -V  
   OpenSSH\_10.6p2 Debian-1, OpenSSL 3.6.5 29 Sep 2026  
   \`\`\`

8. **发言者 7**（引用未收录发言）：GitHub is famously known for its glacial IPv6 adoption.

9. **发言者 8**（引用未收录发言）：On one hand production PQC signatures in OpenSSH are only two months old. On another I wouldn't expect github to have support for them until something like summer 2027.

10. **发言者 9**（回复第 6 条）：As did I at $JOB, where 1Pasword is the thing. I must say, though, isn't keeping abreast of this stuff part of the purpose of it as a product?

11. **发言者 10**（引用未收录发言）：&gt; The security of 1Password isn't going to be dependent on each employee choosing cryptographic algorithms.  
     
   \[Citation needed\] because that is definitely part of it

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: FuzzyShare – upload from the terminal, get a link that expires itself

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Kid's Friendship Bracelet  
     
   One of the library makerspace’s community makes for the holiday season is friendship bracelets to go to kids at Riley Children’s Hospital. So I whipped this one up tonight at creative happy hour.  
     
   \[图片省略\]20261201\_1913551920×963 327 KB  
     
   I apparently have no sense of visual measurement, because I was worried it was short of the recommended ~6 inches until I got out the ruler and it was 10 :laughing:. \(Not counting the extra string.\)  
     
   \[图片省略\]20261201\_1913471920×1398 498 KB  
     
   Thanks for looking\!

2. **发言者 2**（回复第 1 条）：Dang\!  This is such a cool cause to craft for.  Love the colours you used\!

3. **发言者 3**（回复第 1 条）：What a lovely gesture\! Your bracelet came out great\!

4. **发言者 3**（回复第 1 条）：:snowflake: :snowman: :sled: Congratulations\! Your awesome Friendship Bracelet is a featured project this week. :snowflake: :snowman: :sled:

5. **发言者 4**（回复第 1 条）：This can be a cool double bracelet\! What a cool project at your library.

6. **发言者 5**（回复第 1 条）：What a great way to cheer up a kid\! Love this.

7. **发言者 1**（回复第 1 条）：Thanks, everyone \(and 发言者 3 for the feature\). Apparently these go into birthday boxes for the kids at the hospital. If there’s any floss at the supply swap this weekend, I may try to make a few more…

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Setting text to a label causing error  
     
   Godot Version  
   4.7.2 stable  
     
   Question  
   Trying to update the text of a label and keep receiving this error how do i assign it to string rather than null  
     
   \[图片省略\]Untitled1920×1040 150 KB

2. **发言者 2**（回复第 1 条）：dirt\_tag.text = str\("Dirt: ", Items.dirt\)  
     
   However, make sure dirt is not null, it seems to be.

3. **发言者 1**（回复第 1 条）：Still getting the error after trying this, Here is my item script im pulling from  
     
   \[图片省略\]Untitled1920×756 81.4 KB

4. **发言者 2**（回复第 3 条）：Where do you initialize Items? I can’t see it anywhere, and it doesn’t seem like Items is a variable in-scope.

5. **发言者 1**（回复第 1 条）：The items are a global script i assumed they were initialised with that

6. **发言者 2**（回复第 5 条）：I think the main problem is that you’re missing the following line from the top of the items.gd file:  
     
   class\_name Items  
     
   It’s been a while since I used GDScript, but I believe you need to use that in order to be able to access said properties.

7. **发言者 1**（回复第 6 条）：adding this breaks the global script “Class “Items” hides an autoload singleton.”

8. **发言者 2**（回复第 7 条）：Could it be that you forgot to assign dirt\_tag in the godot inspector? Since it’s an Export variable.

9. **发言者 1**（回复第 8 条）：its assigned in the original image

10. **发言者 1**（回复第 9 条）：the scene runs fine if im not trying to assign text to the label on ready

11. **发言者 2**（回复第 10 条）：Could you put a print statement in the \_ready function, and simply run the game? The only thing I can think of is that maybe you have this same main.gd script attached to another node that you don’t know about.

### 讨论 18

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

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Sir Michael Caine  
     
   One of the giants of cinema has left us.  Near on 70 years in acting and I suppose the quote he will be most remembered for is “You’re only supposed to blow the bloody doors off”.  
     
   But he was so much more than that and his star will shine bright for generations to come.  
     
   RIP Sir Michael.  
     
   Peter

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 媽媽職業選擇  
     
   目前有兩個幼兒園的小孩  
   高考分發到外縣市  
   需要火車再騎車  
   總單程抓寬一點快1.5小時  
   但3年後有轉調機會  
   6:30出門的話大約19:00到家  
     
   一直以來都為了接送小孩  
   選擇家附近的工作  
   但因為職種的關係  
   常常都是4萬初頭的約聘  
   做到頂頂多5萬  
   還得承擔案子不續約的風險  
     
   公婆、娘家爸媽都說可以幫忙接送  
   老公工作也是開車單程要45分鐘  
   但說若需要他接送都可以請假  
   老公7:20出門的話大約18:00可以到家  
     
   我很為難  
   因為老公的通勤也是高壓  
   娘家爸媽可以接送上下學，但大約兩個月會有一週不在台灣  
   公婆的工作能輪流接送  
   就是可以一三五、二四這樣輪流接放學  
   公婆接的時候  
   都會很罩的幫忙小孩餐食和洗澡  
   公婆顧小孩我很放心  
   娘家爸媽比較放任一點  
     
   大家都說忍三年轉調回來就好了  
   但不知道為什麼我就是滿滿的擔心  
     
   各位媽媽們會怎麼選擇呢？  
   雖然也覺得放棄很可惜  
   但是我真的好難放下一切  
   如果又要加班  
   豈不是更讓人擔心QQ  
     
   家裡的經濟是需要雙薪的  
   所以沒有不工作的選擇  
   目前房貸等各種費用就是打平而已  
   如果薪資有成長當然會比較有餘裕  
     
   媽媽們這樣去工作  
   會覺得虧待了孩子嗎QQ  
     
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：幼兒園可以稍微放鬆了\+1 既然公婆很罩妳越早調到發

3. **发言者 2**（回复第 1 条）：展性高的工作越不用擔心以後的教育費問題\+1

4. **发言者 3**（回复第 1 条）：我會選近一點的 因為通勤時間太長 回家沒有陪家人的

5. **发言者 3**（回复第 1 条）：時間 但這真的很看個人家人如果可以cover也沒有不行

6. **发言者 4**（回复第 1 条）：建議你先去打聽一下你目標調回的城市好不好調，很多

7. **发言者 4**（回复第 1 条）：都是看得到吃不到

8. **发言者 5**（回复第 1 条）：老公,公婆,爸媽,好像沒人抱怨,那妳在擔心啥啊?

9. **发言者 6**（回复第 1 条）：單程通勤1.5小時 時間太長了 還要轉車 累都累死了

10. **发言者 6**（回复第 1 条）：除非你體力超好 而且3年後才有轉調"機會"欸

11. **发言者 6**（回复第 1 条）：先不說虧不虧待了孩子 先善待自己一點啦

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

5. **发言者 4**（引用未收录发言）：Ah voila. J'avais vaguement souvenir d'avoir vu ce truc dans un classement négatif \(pire jeux adapté de comics ou un truc comme ça\). Merci.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：不喜欢看那种工业化的簧片  
     
   我想看的是两人对视抚摸亲吻然后对接     
     
   做的时候也要有互动  
     
    可以有呻吟    最好是一点点克制而享受   而不是呃呃呃嗯嗯啊这种杀猪式的叫声

2. **发言者 2**：你只是想看两个人相爱然后做爱 你是缺爱了小肥\| ω・´\)

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Forum page load hangs on "splash" animation  
     
   Continuing the discussion from How does one make sense of Arduino 某社区 feed? \(not Discourse\):  
     
   \[图片省略\]How does one make sense of Arduino 某社区 feed? \(not Discourse\)  
     
   six hours of Forum outage \(starting 14 hours ago, ending 8 hours ago\)  
     
   Sorry about that. I was surprised I didn't receive any reports about it, so hoped that maybe it was a corner case that only affected a small number of other users \(including myself\). Obviously such reports are not likely to come in through the forum during an outage \(though it was still usable in "safe mode" during the outage\), but there are some other reporting channels \(such as the issue tracker in the arduino/forum-assets repo\).  
     
   It turned out to be caused by an incompatibility of the Discourse Live plugin with the specific configuration of 某社区. We don't use that plugin on 某社区, so I was able to fix the problem by simply disabling the plugin.

2. **发言者 2**（回复第 1 条）：发言者 1  
     
   Pings to 某社区 came back as 92ms \(same as now\).  
     
   Pings to arduino.cc came back as 5ms \(and less\).  
     
   Everything seemed "up" but only The Throbber showed.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 2:  
     
   Everything seemed "up" but only The Throbber showed.  
     
   As 发言者 1 mentioned,safe-mode solved it \(at least for me\). It's what I used approx. 14 or 16 hours ago when I discovered the issue.

4. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   safe-mode solved it \(at least for me  
     
   Yes. I was unaware of this mode, and it took AI to help me analyze/debug my problem and lead me to  
     
   \[链接隐去\]

5. **发言者 2**（回复第 1 条）：How does one enter safe mode without searching for a link?

6. **发言者 5**（回复第 5 条）：Do you mean \[链接隐去\]

7. **发言者 2**（引用未收录发言）：Makes sense.... if standard mode fails, there would be no way to select the preference of safe-mode.

8. **发言者 6**（回复第 1 条）：I'm happy to see an explanation. I gave up wondering after Google swore blind there was something wrong with my browser or my ISP. It finally shut up about it when I informed it I got the same results on a cell phone on 5G. "Oh, there must be an unreported outage"  
     
   Glad to know about safe-mode.

9. **发言者 7**（回复第 1 条）：Good to have an explanation.  
     
   Another what's gone wrong now moment put to bed.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：以前重装电脑还是一个一个下载，然后下一步下一步。现在 80%的重装软件工作都丢给 ai 了。省了不少力。  
     
   就是需要在你觉得当前电脑已经基本满足工作和生活需求了。让 ai 给你提炼个 skill 放 git 上。下次换电脑，或者重装。直接拉回来。不保证 100%还原，起码 80%的能自动安装了。

2. **发言者 2**：我现在搭建自己的开发环境都是 AI。实在不高兴学那些几十年前的古人写的 Makefile 或者奇怪的设置文件的语法。尼玛他们写的时候自己用的很爽，我凭啥要学啊，反正是我自己的项目。

### 讨论 25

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

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：San Bernardino National Forest  
     
   EagelHQ renamed San Bernardino National Forest in Joh Wayne NF.  
     
   Website and signage “ground truth” all say San Bernardino National Forest.  
     
   For me obvious reasons I want to keep to ground truth here.

### 讨论 27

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

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Advice wanted about spektrafilm and sharpening strategies.  
     
   I am reading the documentation and experimenting with spektrafilm. I notice that spektrafilm has halation and also DIR couplers. I am beginning to develop an understanding of the theory behind these settings due to my background with color film development prior to the age of digital.  
     
   My confusion at this point of time is how much if any sharpening I should apply to my images outside of spektrafilm. Also which sharpening modules do spektrafilm users prefer if they use any.  
     
   Prior to spektrafilm I used capture sharpening, DorS demosaicing sharpening for AA filter and denoised profile as my initial sharpening and denoising. Would this still be applicable?  
     
   BTW, this spektrafilm module is proving more fun and more creative than I imagined. I thought of it as just another LUT to replicate the look of film but I realise it is much more than that and I can become personally creative within it.

2. **发言者 2**（回复第 1 条）：I don’t use any sharpening outside the spektrafilm module as I’m satisfied with the sharpening inside the module.

3. **发言者 3**（回复第 1 条）：I continue to use capture sharpening and diffuse or sharpen as normal before spektrafilm. I probably wouldnt do this if i wanted a ‘purist’ film approach \(whatwver that means, in a digital world\), but otherwise, simply do whatever looks pleasing.

4. **发言者 4**（回复第 1 条）：I think it depends on what you want.  
     
   I mainly use spekrafilm as a tonemapper, with grain and halation disabled and the couplers dialed way down \(inhibitor spread near zero\).

5. **发言者 5**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   continue to use capture sharpening and diffuse or sharpen as normal before spektrafilm.  
     
   Using CS has absolutely nothing to do with any tonemapper used, to make that clear.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Towards Proof of Authorship

2. **发言者 2**（回复第 1 条）：I am afraid that \[several items from this form letter\]\(\[链接隐去\] apply to the author's proposal.

3. **发言者 3**（回复第 1 条）：I'm sympathetic to Evan's sentiment but this reads like a satirical \_reductio ad absurdum\_ of the very idea of formal attestation chains for such things.

4. **发言者 4**（引用未收录发言）：Yeah, and if historical precedent and current trends are any indication, the only "authorized operating systems" for most purposes would be Windows and macOS on desktop, and Android and iOS on mobile. Play Integrity has already had pretty dire impacts for non-Google-approved devices; I expect this would be similar and even worse.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Find duplicate files in a ZIP without unpacking it \(in-browser\)

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Paint Pen Christmas Cards  
     
   We still didn’t have enough cards for everyone, so I made a bunch more. Most are coming in a later post to avoid spoilers for my swap partners in the Christmas card swap, but these ones are different than the cards I sent out in the swap. They are drawn with paint pens on red and black paper. The Pac-Man cards were acrylic pen on black paper. I thought they’d be easy, but they were much harder to make than I anticipated. Straight lines are super important for them to look good. We love Nightmare Before Christmas, so I had to draw a few Jack Skellington cards too. I don’t love the metallic trees, but they were quick and easy and they are festive enough for family members I rarely see that don’t really value crafting anyway.  
     
   \[图片省略\]IMG\_20261119\_1305013751920×2560 1.03 MB  
     
   \[图片省略\]IMG\_20261119\_1130262131920×1440 438 KB  
     
   \[图片省略\]IMG\_20261118\_14\[数字标识隐去\]×1440 482 KB

2. **发言者 2**（回复第 1 条）：Great cards\! The Pacman ones are soooooooo cute\!

3. **发言者 3**（回复第 1 条）：These are super\! The Pac-Man ones are so clever, but they’re really all such nice handmade cards. It’s great that you found quick ones that don’t look quick for the people on your list who don’t appreciate handmade all that much. I’m quite lucky that pretty much everyone on my gift list appreciated handmade things - sometimes maybe a little too much.

4. **发言者 4**（回复第 1 条）：These are AWESOME\! The pac-man trees are so cool/ they might be my faves of the bunch.

### 讨论 32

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

### 讨论 33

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

### 讨论 34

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

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：为啥短视频平台能直接刷到医生拍的视频啊\( ﾟπ。\)为啥那个医生直接把切下来的鬼头像展开了啊\( ﾟπ。\)感觉下半生都会做以此为主题的噩梦啊\( ﾟπ。\)

2. **发言者 2**：这种还好，之前还见过有平台里放菜花图的，密密麻麻的菜花把尿道全挤满了。  
     
   以及纠缠在一起扭来扭去的猪肉绦虫，从肠子里彭出来，挤作一团摆在盘子里。估计如果告诉你长啥样，你就再也吃不下板面了。

3. **发言者 3**：确实，我这个也是之前突然刷视频刷到的\( ﾟ∀。\)特么的就算打了码也给我吓一跳  
     
   \[链接隐去\]

4. **发言者 1**：是展开啊，\( ﾟπ。\)拿个棒子插到马眼里面切一刀再展开啊\( ﾟπ。\)不行我为什么要回忆这个\( ﾟπ。\)

5. **发言者 4**：╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making multi threaded code for Nano BLE 33  
     
   I have been getting a compiler error on simple code:  
     
   \#include &lt;Arduino.h&gt;  
   \#include &lt;Arduino\_Threads.h&gt;  
   //\#include &lt;mbed.h&gt;  
   //\#include &lt;rtos.h&gt;  
   //\#include &lt;thread&gt;  
     
   void thread\_task\(\) \{  
       while \(true\) \{  
           // Your task code here  
           mbed::this\_thread::sleep\(1000\);  
       \}  
   \}  
     
   int main\(\) \{  
       mbed::Thread t1\(thread\_task, mbed::osPriorityNormal, 4096, "Task1"\);  
       t1.start\(\);  
       while \(true\) \{  
           // Main thread work  
       \}  
   \}  
     
   get following when building the sketch:  
     
   Compilation error: 'mbed::this\_thread' has not been declared  
     
   Also have seen numerous errors where it cannot find thread object.  
     
   Ny help out there?

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：平板几乎都是厂商定制好的刷机包，可能夹带私货，  
   如果可以从 iso 装系统就好了，  
   有这样的触屏电脑么？

2. **发言者 2**：Surface  
   微软的系统你还不信？  
   支持 uefi

3. **发言者 3**：装是可以装，问题是你解决不了驱动问题

4. **发言者 4**：微软的亲儿子，surface 系列啊，咸鱼上几百块钱就能买一台了。

5. **发言者 5**：x86 架构的应该都随便装吧...ARM 架构例如高通芯片的有听说如果把内置的恢复软件也弄坏了就得返厂 9008 刷机的情况

6. **发言者 6**：Windows 并不需要 root，无论原系统夹带多少私货，你都可以在其基础上进行精简优化，它总不能出厂就带病毒吧？  
     
   如果从 iso 安装，虽然可能是纯净的，但这种特种电脑如果缺乏驱动支持，使用过程中你会觉得非常痛苦。

7. **发言者 7**：ThinkPad X13 Detachable 应该是随便装的，驱动在联想官网下就行

8. **发言者 8**：surface 官方恢复包 是.zip 格式的 解压到 u 盘，按住音量上还是下来着，开机就会 u 盘引导进 recovery。然后点击恢复就可以恢复官方系统了  
     
   如果用普通 win iso 安装镜正常安装 与普通电脑就一样。

9. **发言者 8**：如果你官方系统还能启动 又没有官方驱动包不敢重装  
     
   那么用 dism 从正在运行的系统导出驱动包就可以了

10. **发言者 9**：wpbt 都部署多少年了你想怎么避免夹带？  
   或者说你想避免什么夹带？  
   你能不能分清 windows 的夹带和 oem 的夹带？  
     
   你要闲得慌就把 fw 丢给 ai 自己审呗。。。

11. **发言者 10**：surface 啊，不过 surface 也需要驱动包

### 讨论 40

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

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mapping a Historic District: Reusing Highway Centerlines?  
     
   Hello,  
     
   I am currently looking at importing the historic district in Frederick, Maryland.  I want to add this boundary because it has legal implications for cyclists \(not allowed on sidewalks within this boundary\) and it would help with mapping to be able to see the historic district.  
     
   The district is often defined by the centerlines of roads, but not always.  Should the district outline be one large way,\[1\] or should I try to re-use highways and fences wherever possible?  
     
   Notes:  
     
   Sometimes the boundary leaves a road to include or exclude specific properties and then rejoins the road shortly later.  If I were to re-use the road, I would occasionally have to split the road into rather small segments  
     
   License-wise, the boundary is from City GIS data and thus is public domain under Maryland law.  
     
   \[图片省略\]Screenshot 2026-12-03 at 12.43.47 PM986×1298 706 KB  
     
   Technically a multi-polygon, since it has holes ↩︎

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 賴瑞隆市長請您親自處理這件事  
     
   高雄又有霸凌的學生墜樓事件  
     
   賴市長我投給你就是相信你  
     
   請你親自處理這個事件  
     
   如果你處理好  
     
   那我下次再投給你

2. **发言者 2**（回复第 1 条）：沒空

3. **发言者 3**（回复第 1 条）：都選上了 誰理你

4. **发言者 4**（回复第 1 条）：你好天真

5. **发言者 5**（回复第 1 条）：不會處理了

6. **发言者 6**（回复第 1 条）：又不是他兒子幹的

7. **发言者 7**（回复第 1 条）：請鬼拿藥單，他自己兒子都在霸凌別

8. **发言者 7**（回复第 1 条）：人了 =.=

9. **发言者 8**（回复第 1 条）：一般這都是授權給某個屬下專門處理

10. **发言者 8**（回复第 1 条）： 超過權限的問題才往上報

11. **发言者 8**（回复第 1 条）：然後處理得好不好 其實都是很主觀

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: PhotoBlur–blur faces and backgrounds in photos, in the browser

### 讨论 44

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

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LLM's are overqualified  
     
   \[图片省略\]

2. **发言者 2**（回复第 1 条）：I object, I believe LLMs cannot think anything on their own. They just follow the things created and discoverd by mankind.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wie lautet der RBTV Rabbatcode für Guthaben.de?  
     
   Habe die Ehre \(:  
     
   denke der Titel ist genug ^^  
     
   Da ich zu Weihnachten den ein oder anderen Gutschein verschenken werde, dachte ich mir, im gleichen Zug könnte ich die Bohnen auch mal etwas supporten. Denn ich bin echt supper nett… könnte auch sein dass ich mein schlechtes Gewissen etwas beruhigen möchte wegen dem Ad-Blocker :thinking: aber anders hät man YT ja nicht mehr aus xD  
     
   Danke euch im voraus :slight\_smile:

2. **发言者 1**（回复第 1 条）：\(Beitrag vom Verfasser gelöscht\)

3. **发言者 2**（回复第 1 条）：Der heißt  
     
    BOHNENOV10  
     
   \[图片省略\]2026-12-04 18\_01\_261089×265 186 KB  
     
   und soll bis zum 19.12 funktionieren.

4. **发言者 1**（回复第 3 条）：\[图片省略\] 发言者 2:  
     
   BOHNENOV10  
     
   Vilen Dank.  
     
   scheint aber nicht mehr zu funktionieren… dazu verlangt der shop der ne Servicegebühr von 5 €uronen. Schon etwas dreist für 30€ Guthaben 35€ zu verlangen… die müssen lediglich ne Mail versenden xD  
     
   Dennoch Vielen Dank für deine schnelle Antwort :slight\_smile:  
     
   \[图片省略\]image615×545 30.4 KB

5. **发言者 3**（回复第 1 条）：Im Stream wurde gerade der folgende Code gezeigt:  
     
   RBTNOV10

6. **发言者 1**（回复第 5 条）：\[图片省略\] 发言者 3:  
     
   RBTNOV10  
     
   Danke aber geht leider auch nicht ^^  
     
   \[图片省略\]image948×864 69.4 KB

7. **发言者 4**（回复第 6 条）：Laut dem Werbespot gilt das nur für Playstation- und Xbox-Guthaben. Daher ist der Code dann für andere Sachen ungültig. Das sollte das Problem hoffentlich lösen :sweat\_smile:

8. **发言者 1**（回复第 7 条）：Vielen Dank für des Rätsels Lösung. Dann wir eben RB Merche verschenkt :stuck\_out\_tongue\_winking\_eye:

9. **发言者 5**（回复第 1 条）：Mal ne blöde Frage, was bringt die Seite wenn die noch extra kostet?  
     
   Bekomme ich die Gutscheine nicht überall 1zu1?

10. **发言者 6**（引用未收录发言）：Die Frage ist wohl eher, weil der Vorteil liegt wenn man keine 10% Rabatt bekommt. Und die erhobene Servicegebühr steigt übrigens mit dem Gutscheinbetrag auch an und liegt nicht konstant bei 5€.

11. **发言者 7**（回复第 10 条）：ja wenn die Prozente weg sind… dann lieber bei der Supermarktkasse neben den Batterien zugreifen…  oder beim Kippen holen auf der Tanke dran denken… ohne Rabatt UND aliquoter Servicegebühr ist es scam… :sweat\_smile:

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trilium 108 upgrade issue  
     
   What app is this about, and its version: Trilium 108  
     
   What YunoHost version are you running: YunoHost 12.1.43 \(stable\)  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   I’m experience an issue upgrading from trilium 107 to 108 \(proxmox VM\). After a reboot it is the same…  
     
   Here is the logs :  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 1**（回复第 1 条）：某参与者  
     
   What a quick answer \!  
     
   So maybe we just have to wait for the 109 version.  
     
   Thanks for your help and contribution

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Feeling Ducky  
     
   I have a crafty advent calendar this year from Art By Marlene. I like her quirky style. Day 1 brought a super cute Christmas duck stamp set. Which has to be one of the most original Christmas sets I’ve acquired this year.  
     
   \[图片省略\]PSX\_20261203\_085954\_17963100608001920×2473 837 KB  
     
   The card design was inspired by a card from Donna Lewis as part of the Case Me A Christmas Card blog hop.  
     
   I used a vellum overlay, a repeating pattern with pops of color, and a raised full color focal image but also added ink stained edges and some bling. I love it. The sentiment is heat embossed.

2. **发言者 2**（回复第 1 条）：This is really cute\!  I wondered how the duck stamps could be used when you first posted them, and I love what you did with them.

3. **发言者 3**（回复第 1 条）：This is so cute\! You really made the stamp images your own with that overlay and your coloring.

4. **发言者 1**（回复第 1 条）：Thanks, 发言者 2 &amp; 发言者 3\!

<!-- samples:end -->

