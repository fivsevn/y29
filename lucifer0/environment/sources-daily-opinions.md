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

<!-- intake-request:intake-b7b0f76454f54ee8b63fe0a1bdb4a4b6 -->
<!-- samples:start -->

采集时间：2026-12-07 01:08:18（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Muso Utopia  
     
   Just received my new Utopia replacing  my gen.1 Muso, fantastic, better than the reviews\!, just a question, does any on know if there will there be coloured grill available in the future?

2. **发言者 2**（回复第 1 条）：Welcome to the forum, make sure you hang around, you’ll find it’s a great place, but you’ll also find that we’re great at spending your money for you\!  
     
   More seriously, I’ve been waiting to hear if someone had heard a Utopia,  great that it’s such a good sound.  Afraid I can’t help with the coloured grill, a quick email to Naim should get you the answer.

3. **发言者 3**（回复第 1 条）：I didn’t realise they were in the wild so to speak. I thought it was a January release .  
     
   What are your impressions versus the muso 2?

4. **发言者 1**（回复第 1 条）：Only have the original muso, so this is amazing, especially in atmos..  
     
   \[图片省略\]image1920×1440 522 KB

5. **发言者 4**（回复第 1 条）：Looks awesome,  wish I could hear one , unfortunately  my dealer is not authorised for one and cannot even talk about it .  
     
   Just a wee point worth trying , but you might get improvement in effects etc if you bring the Utopia  flush to the edge of your cabinet ,so sound can leave the drivers evenly.

6. **发言者 4**（回复第 1 条）：Im actually a potential customer of this product if it does what it says on the tin , so to speak .  
     
   BUT i wont buy from anyone but my Naim dealer of 40 years plus …  
     
   BONKERS  NAIM

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Kritado – my take on a to-do list and journal  
     
   There are hundreds, if not thousands, of alternatives out there. Kritado brings together the features I want for myself. I’m sharing it in case it helps someone else.The Windows app is free, with no ads or tracking. The code is open source. You’re welcome to fork it, suggest a feature, or contribute a \[链接隐去\]

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：San Bernardino National Forest  
     
   发言者 2 renamed San Bernardino National Forest in John Wayne NF.  
     
   Website and signage “ground truth” all say San Bernardino National Forest.  
     
   For me obvious reasons I want to keep to ground truth here.

2. **发言者 2**（回复第 1 条）：Hey\!  
     
   Okay, sounds good. I personally still love the name “San Bernardino National Forest” since I grew up saying it and living actually in the forest \(in the forest in a part of the forest thats not part of the forest\). But hey, what do I know\!  
     
   It’s America; of course it has to be super confusing, lol  
     
   :united\_states:

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz App Freundescodes  
     
   Wer von euch die anderen Forumsnasen als Freunde in der App möchte, einfach den eigenen Code posten. :beancute:  
     
   Meiner lautet: FSRUTUTV

2. **发言者 2**（回复第 1 条）：QKLPZ8MY :beanfriendly:

3. **发言者 3**（回复第 1 条）：Mein Code  
     
   YA45T8LP

4. **发言者 4**（回复第 1 条）：3AKEPART  
     
   :beanfriendly:

5. **发言者 5**（回复第 1 条）：Mein Code ist:  
     
   MLBEDN8V

6. **发言者 6**（回复第 1 条）：NMC9DVSK  
     
   Dies ist ein Satz :beanjoy:

7. **发言者 7**（回复第 1 条）：Mein Code: D95QVUAR

8. **发言者 8**（回复第 6 条）：\[图片省略\] 发言者 6:  
     
   Dies ist ein Satz :beanjoy:  
     
   nein, ein Freundescode :kappa:

9. **发言者 8**（回复第 1 条）：Mein Freundescode lautet:  
     
   S6RZ YT9F

10. **发言者 9**（回复第 1 条）：Mein Freundescode lautet:  
     
   XN8LUKMG

11. **发言者 10**（回复第 1 条）：Mein Code:  
     
   EPC2 3THM

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Aseprite Model Maker 3D

2. **发言者 2**（回复第 1 条）：See also \[picocad\]\(\[链接隐去\] built with pico-8 and \[picocad2\]\(\[链接隐去\] which I assume isn't built with pico-8.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]  
     
   ↑没想到还有这种论坛啊\(\*ﾟ∇ﾟ\)  
     
   起因是问ai有没有论坛推荐，没想到有了这个，虽然都是外国人，读得比较吃力，但真的是还原了很好的体验

2. **发言者 2**：･ﾟ\( ﾉヮ´ \)

3. **发言者 2**：不过不是匿名的，而且好像要求积极发言

4. **发言者 3**：还蛮酷炫的，就是有点英文苦手了\( ﾟ∀。\)7

5. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   倒也不是特别要求，我之前发帖说担心自己不能经常看，他们说选喜欢的看看就好了\( ´∀\`\)

6. **发言者 4**：\( ﾟ∀。\)777

7. **发言者 5**：\( ﾟ∀。\)777

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Save Modified Images" :-/  
     
   Can anyone help me out w/ this annoying message please?  
     
   i’ve got a figure w/ clothes etc, and i wanted to bake the skin only, so i added Image node to the shader etc, but when i hit bake it seemed to go through multiple and baked a combined image despite only the one shader having the image node added. since then, whenever i save i’m getting warned about having 16 modified images. i’ve been through the Data API, zapped a few things that didn’t have file paths, and looked in the Image Editor, and nothing in the drop-down list has an asterisk.  
     
   i’ve unticked the “save images” box, saved, closed, reopened, thinking it would purge anything, but it’s still doing it ~ how can i find what images it’s having a problem w/?  
     
   TIA

2. **发言者 2**（回复第 1 条）：This usually appears when there are unsaved painting images; if that’s not the case, I’m not sure what it could be.  
     
   \[图片省略\]image450×453 41.8 KB  
     
   Try using that menu to delete it.  
     
   Alternatively, you could try opening the file with the “Do not use saved UI” option enabled.  
     
   \(In the case of a UI issue\)  
     
   \[图片省略\]image796×512 28 KB  
     
   Images with unsaved changes are marked with an asterisk \(\*\).

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 眼藥水反而很難受  
     
   一定會儘快再去找別的眼科醫師弄清楚的  
       只是先來這裏發洩一下  
     
       前幾天看診給的眼藥水  
       反而讓我每天24小時眼睛痛  
       "好視多"副作用是刺激灼熱感  
       這是還能用下去嗎?  
     
       人工淚液或許也不適應  
       本來是眼睛癢  
       以及偶爾異物感去看眼科的  
     
       結果醫生開的眼藥水反而讓我走向不同路線  
       疼痛感不大  
       但永遠持續著

2. **发言者 2**（回复第 1 条）：會有不適的藥水要趕快找醫生換款找

3. **发言者 2**（回复第 1 条）：出原因

4. **发言者 3**（回复第 1 条）：就去跟醫師說會痛，請他換藥阿，同

5. **发言者 3**（回复第 1 条）：功能的藥水不止一種

6. **发言者 4**（回复第 1 条）：你怎麼捨得讓我的淚流向海

7. **发言者 4**（回复第 1 条）：付出的金錢永遠找不回來~~~

8. **发言者 4**（回复第 1 条）：      感情

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：买了一堆主机掌机手柄，各类游戏下了一箩筐，最后拿着玩的时间屈指可数，老吃灰感觉不行啊。大家都是怎么治疗的呢？

2. **发言者 2**：玩游戏是根据自己喜好，已经提不起兴致玩了为什么要逼着自己治疗呢？

3. **发言者 3**：玩网游

4. **发言者 4**：暴富或者躺平就可以了，你缺的不是游戏

5. **发言者 5**：游戏不能一直玩到吐，小撸才能怡情。当我觉得阳痿了我就停一下去学习去运动，后面想玩了再玩，就不会丢弃对游戏的热爱。  
   如果这都不能唤醒你对游戏的兴趣，说明你本来就不爱游戏，只是松鼠症罢了。

6. **发言者 6**：根据我的经验，其实就得玩自己熟悉的。比较复杂的游戏，大家都没有时间去学习——游戏也是要学习的，而且好的大型游戏往往需要长期的学习。

7. **发言者 7**：有钱有闲就自愈了

8. **发言者 8**：海鲜市场

9. **发言者 9**：小时候爱玩游戏是因为不需要关心那么多事情，如果 3 岁 5 岁就要求结婚生子 买房买车，相信你不会有心思打游戏的

10. **发言者 9**：所以结论就是烦恼多的时候，什么游戏你都不会想玩

11. **发言者 10**：老吃灰感觉不行，那二手出了呗，留一个你最常用的平台就行了，我虽然不电子阳痿，每周都得玩二三十个小时的游戏，但是现在基本只用 Steam 了，别说主机不碰，连 Epic 的免费游戏都早不领了。

### 讨论 10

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

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Access apps and services on connected devices?  
     
   So this popped up for me yesterday:  
     
   \[图片省略\]image407×200 10.1 KB  
     
   I think not\! Has anyone else seen this? FWIW, it happened on Firefox 161.0.1 \(64-bit\) running on Win 11 Pro 25H2.

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[公告\] 十二月份置底閒聊區  
     
   此篇為2026年最後一月份的置底閒聊區  
     
   歡迎大家聊天\(懷念以前熱絡的時光ＸＤ\)  
     
   請遵守聊天禮儀，勿使用敏感字詞  
     
   反串仍需拿捏份際，感謝大家\!！

2. **发言者 2**（回复第 1 条）：頭香

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting while a ham cooks in the slow cooker — practical timing questions?  
     
   I’ve been knitting more at home lately and want to try the slow cooker ham with honey dijon glaze from this recipe for a weekend meal. The ham I have is a fully cooked spiral-cut one, maybe 7 pounds, and the slow cooker is a 6-quart. Between errands and knitting time, I’d rather not hover over it.  
     
   I’m unsure about liq\[联系标识隐去\] the ham already cooked and the glaze going on later, should there be water or broth in the bottom, or does the ham give off enough? I also don’t know if the glaze should go on at the start or brushed near the end so the honey doesn’t burn or water out.  
     
   Here’s the recipe I’m considering: Slow Cooker Crockpot Ham with Honey Dijon Glaze. How long and on what setting would you cook a ham this size so it’s warm but not dry, and when do you brush on the glaze?

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP John Roberts  
     
   It was announced on pfm yesterday that John Roberts of Midland audio exchange was killed in a road accident \(knocked off his bike\)  
     
   RIP

2. **发言者 2**（回复第 1 条）：That’s awful news. RIP John.

3. **发言者 3**（回复第 1 条）：Very sad news. All of my turntables and speakers have come from John since the days when he worked with Peter at West Midlands Audio. I always looked forward to the trip down to the Midlands to visit his wonderful dealership in Belbroughton. John will be missed. Thinking of his family.

4. **发言者 4**（回复第 1 条）：How sad.  Condolences to his family.  
     
   Did he ever post / lurk here?

5. **发言者 3**（回复第 4 条）：\[图片省略\] 发言者 4:  
     
   Did he ever post / lurk here?  
     
   I don’t think so, but I may well be wrong.

6. **发言者 5**（回复第 1 条）：Extremely shocked and saddened to hear this. I’ve dealt with him a number of times over the years from his West Midlands Audio days in the early 90’s in Worcester to Midlands Audio Exchange. A really nice guy, extremely knowlegeable and always had time for a chat. A great loss to the dealer industry. RIP John.

7. **发言者 6**（回复第 1 条）：That’s very sad. I have bought remotely from Midland Audio Exchange over the years.  
     
   And have sent my Father to them for his Cryus system.

8. **发言者 7**（回复第 1 条）：What terrible news. My condolences to his family. I only met John once, back in December 2019 when I bought a preloved 555PS and went up to Belbroughton on a Saturday morning to collect. He was very accommodating and welcoming and it was lovely to visit his dealership in such a quiet peaceful setting.

9. **发言者 8**（回复第 1 条）：Rest in Piece , my friend since we were at school together , I enjoyed many a chat and a coffee about absolute rubbish on a weekly basis.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How does one make sense of Arduino 某社区 feed? \(not Discourse\)  
     
   In the six hours of Forum outage \(starting 14 hours ago, ending 8 hours ago\), I tried using Arduino's 某社区 server.  How does one read the flow or subject, question and answer?  It seems to me like a chat room with all the correspondence pouring into one feed.  Thank you.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: The first archive for AI-generated math with anonymous submissions

### 讨论 18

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

9. **发言者 9**（回复第 1 条）：Da fallen mir die Dingo-Film-Reactions von Marah und Florentin ein… :herz:  
     
   \[链接隐去\]

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Intel Hyper-Threading bug in multiple Core CPU generations  
     
   Intel erratum documentation: \[链接隐去\]

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Probleme de restauration nodebb  
     
   What app is this about, and its version: nodebb\_\_2  
     
   What YunoHost version are you running: YunoHost 12.1.43 \(stable\).  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Bonjour je n’arrive pas à restaurer Node BB depuis l’interface de restauration de yunohost.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：C’est le log de désinstallation que tu as partagé.

3. **发言者 1**（回复第 1 条）：Effectivement \! Désolé  
     
   Voici les logs de restauration  
     
   \[链接隐去\]

4. **发言者 1**（回复第 1 条）：C’est fait. Je viens de suivre tes conseils à la lettre et tout s’est bien passé.  
     
   La restauration s’est correctement déroulée.  
     
   Merci encore pour ton aide.  
     
   Bonne journée

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：化200吃饭→好贵哦\(;´Д\`\)  
     
   原价250二手只要200的塑料小人→这不白送\( \`\_っ´\)

2. **发言者 1**：草错字\(つд⊂\)

3. **发言者 2**：塑料小人有持续的情绪价值  
     
   饭吃了就没了  
     
   \(\`ε´ \)

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25, 10 Cubes, no. 21: Dancer. "MAGIC CUBES" \(nsfw\)  
     
   Not sure if this is too spicy for this forum :sweat\_smile: but the idea didn’t leave my mind. For the sake of some balance, I made two. Still binary though, but some balance anyway.  
     
   \[图片省略\]DanceM\_10Cubes1080×1080 42.5 KB  
     
   \[图片省略\]DanceF\_10Cubes1080×1080 73.7 KB  
     
   BTS:  
     
   \[图片省略\]DanceM\_10CubesBTS1920×991 262 KB  
     
   \[图片省略\]DanceF\_10CubesBTS1920×991 266 KB

2. **发言者 2**（回复第 1 条）：The blur can’t stop you if it’s already blurry\!  
     
   Very hot, haha  
     
   Nice work\!

3. **发言者 3**（回复第 1 条）：Heh, for a moment there I was confused if something went wrong with blur filter or if I need to wear glasses at all times now :laughing:  
     
   Clever\!

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 外籍觀光客不花錢  
     
   就交通部提供外籍旅客抽獎活動  
      五千元悠遊卡儲值金  
      限定到小7   辦理  
      或是一卡通  
      icash 2.0   也行  
     
      YT 影片看到的  
      不過說是店員不理會他一直說悠遊卡  
      yoyo car  
     
      強硬存到icah 2.0  
      本來買卡要錢的  
      店員免費送他一張就是了  
     
      好幾位觀眾居然留言說是想要省省用  
      不要在一次旅行中用完  
     
      奇怪耶  
      旅行不花錢那你來台灣幹嘛啊?  
      都免費送錢了還要省什麼?  
     
      不過  
      就不知道是否比較年長的人就是了  
      五千元閉眼一下就花掉了  
      有什麼好煩惱的

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to obtain the strength to not overload myself…  
     
   When I’m in a locked-in period I can grind out a ton of new grammar points every day and handle all the reviews.  
     
   when I’m not in a locked-in period I struggle to do even 10 reviews before I feel like I can’t go on.  
     
   the solution is obviously to not add so many points when I’m locked in so that I don’t get overwhelmed with reviews when I’m not, but it’s so hard to restrain myself and not add 10 grammar points a day for a month and then have to deal with 1000 reviews every day. Feels like I’m wasting my high energy time but I’m really just saving my low energy future self…  
     
   Anybody else go through this?

2. **发言者 2**（回复第 1 条）：Make the most of your high energy days and save slow pace consistency for the low energy days. Just learn a way to balance yourself.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：claude 最近正常使用，没有 KYC。  
     
   很早使用 google play 订阅，前几天刚自动扣费。  
   不直接访问 claude，自建中转站（固定美国机房 IP，这个 IP 使用了好几年了）。  
   只给自己 2 台 mac 设备访问，设备固定东南亚时区，系统语言是英语，提示词都用简体中文。  
     
   不使用最新的 fable 模型，只使用 opus 5.5 模型。  
   之前 opus 出来之前，一直用 sonnet 模型，反正不用最新的模型。  
   基本上很少写代码，都是调研、数据分析和写文档用。  
   每周额度能用到 50% 左右，没有用满。

2. **发言者 2**：是不是有点太龟了？我 Ultra 每周蹬满都没问题，我说实话与其天天在这提心吊胆，不如用苹果订阅封了退款 \[链接隐去\]

3. **发言者 1**：发言者 2 一开始就是搞中转站，固定设备。心态也很佛系，如果封了就换 google neon。

4. **发言者 3**：额度用不满可以考虑 neon 了，neon 用满和 claude 差不多

5. **发言者 3**：发言者 3 和 claude 50% 差不多

6. **发言者 1**：发言者 3 有 neon 备选，反而不怕 claude 被封了

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

5. **发言者 4**（引用未收录发言）：Ah voila. J'avais vaguement souvenir d'avoir vu ce truc dans un classement négatif \(pire jeux adapté de comics ou un truc comme ça\). Merci.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sweet Red Clipping  
     
   \[图片省略\]\_DSC02111920×1285 1.25 MB  
     
   \_DSC0211.NEF \(16.0 MB\)  
     
   The red channel is pushed to the limit, but I really like the glowing atmosphere it creates - curious to see how you would handle it\!  
     
   This is the ooc jpeg.  
     
   This files is licensed Creative Commons, By-Attribution, NonCommercial.

2. **发言者 2**（回复第 1 条）：I might revisit this image later, but here is a quick edit with spektrafilm in DT 5.7. Took just seconds to edit.  
     
   DT5.7 \_DSC0211.NEF.xmp \(9.9 KB\)  
     
   \[图片省略\]\_DSC02112000×1342 476 KB

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Took just seconds to edit.  
     
   Anything under 30 seconds is disqualified\! :stuck\_out\_tongue:

4. **发言者 3**（回复第 1 条）：\[图片省略\]\_DSC02112048×1374 1.66 MB  
     
   \_DSC0211.NEF.xmp \(15.3 KB\)

5. **发言者 4**（回复第 1 条）：I can do what I want. The export looks always different to what dt shows me. Anyway a minimalistic edit. I can’t remember having used less modules.  
     
   \[图片省略\]\_DSC0211\_072000×1389 408 KB  
     
   \_DSC0211.NEF.xmp \(7,5 KB\)

6. **发言者 1**（回复第 5 条）：\[图片省略\] 发言者 4:  
     
   The export looks always different to what dt shows me.  
     
   Have you tried darktable’s High Quality Processing option?  
     
   Anyway I love your edit.

7. **发言者 4**（回复第 6 条）：Yes i did. Maybe this is because of my OLED display of my Laptop.

8. **发言者 5**（回复第 1 条）：I also did a simple edit, mainly just filmicRGB.  
     
   \[图片省略\]\_DSC02111979×1328 624 KB  
     
   \_DSC0211.NEF.xmp \(7.1 KB\)

9. **发言者 6**（回复第 1 条）：With Ansel.  
     
   \[图片省略\]\_DSC02113897×2615 2.73 MB  
     
   \_DSC0211.NEF.xmp \(8.3 KB\)

10. **发言者 7**（回复第 1 条）：Red… :hot\_pepper:  
     
   With rawproc, I decided to make the ‘Billitterie’ neutral white, and let everything else go where i would, used a bit of positive blue offset in the AgX CDL tool.  I also dug up my Nikon D50 SSF profile, which just saturated the red a little more.  
     
   \[图片省略\]\_DSC0211800×536 138 KB

11. **发言者 8**（回复第 1 条）：The Rebel decided to think different…  
     
   \[图片省略\]MoulinRouge\_PIX2055×2058 867 KB  
     
   Le Moulin Rouge comme personne ne le verra jamais…

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how do i make infinite wave system  
     
   Godot Version  
   4.7.2 stable  
     
   Question  
   ive been trying to create an infinite wave system for 3 days but there are no tutorials and i dont want to use AI. i have a theory that its because my game scene isnt the root scene but im not sure  
     
   extends Node2D  
     
   \[某参与者\] var main = get\_node\("\[链接隐去\]  
     
   var Alien\_scene := preload\("\[链接隐去\]  
   var spawn\_points := \[\]   
     
   func ready\(\):  
   	for i in get\_children\(\): if i is Marker2D: spawn\_points.append\(i\)  
     
   func \_on\_timer\_timeout\(\):  
   	if spawn\_points.size\(\) &gt; 0: var spawn = spawn\_points\[randi\(\) % spawn\_points.size\(\)\]  
   	var alien = Alien\_scene.instantiate\(\)  
   	alien.position = alien.position

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[公告\] 十二月份置底檢舉區  
     
   此篇本年度最後一月份置底檢舉區  
     
   請各位板友附上欲檢舉文章之  
     
   1.【文章代碼】  
   2.【被檢舉人的ID】  
   3.【違反板規編號】  
   4.【違規行為描述】  
     
   若不知道怎麼查詢文章代碼，請於欲檢舉文章的頁面按大寫Q  
     
   於置底檢舉區發表非檢舉推文者，板主得逕行刪除  
     
   另外：  
     
   1.如無特殊情形，不另行推文與發文說明  
   2.若無被禁言，請善用檢舉區  
     
   感謝大家，上月沒有違規檢舉情事：）

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Spotify Connect no longer supports Super Uniti  
     
   Hi,  
     
   I just learned that I can no longer play Spotity on my SuperUniti. The Spotify app tells me this device is no longer supported.  
     
   Can someone tell me a bit more, is there a workaround somehow? I believe that I have the latest software on my superuniti.  
     
   All the best, Michael

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Iot Cloud android app no longer sending notifications to the phone  
     
   Has anyone got any advice on this issue?  
     
   For no apparent reason, the official android app is not giving its push notifications to the phone. I will number this:  
     
   I get a push notification from my R4 Wifi.  
     
   It gets to the phone.  
     
   However, I have to go to the bell icon \(IoT Android app\), and swipe down that list for the new entries to appear.  
     
   Therefore, the phone has ceased to acknowledge that list of notifications, and makes no sound or vibration.  
     
   The trigger history list, on the desktop app, indicates a warning sign for each PUSH, but there is no information.  
     
   It has been working for MONTHS at least. It just decided to stop working.  
     
   I agree it could be an issue with the phone, but it has been checked over and over for the past 2-3 days. Arduino support has not replied, and I have given then 2 emails now. I am paying for the service so I am now wasting money.  
     
   Regards

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   it has been checked  
     
   Post desktop and mobile screen-captures showing the issue.  
     
   Edit with MSPaint to add circles, arrows and text for clarity.

3. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   I highly doubt anyone can help on here.  
     
   It might not be the "one" person you seek, but the few who have had a similar experience, and the few of them who have been able to resolve a few bits of the issue.  Others may benefit. You know your best path.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: A static Unix-like website that runs Claude Code, Codex and Git  
     
   I posted the last update on what I call "the best terminal-style portfolio on the internet" here about nine months ago \[1\], and I just pushed some updates that might help defend that title.I like to think of this website as a bit of a Ship of Theseus, evolving alongside both my taste in software and the capabilities of AI models.It's now a Unix-like environment written in TypeScript, with a persistent filesystem, 200\+ commands, TUI window management, tabs, Python, Node.js, Git, Claude Code, Codex \(pinned to their typescript versions but adapting beautifully\) and, of course, DOOM.The entire thing is still a static website \(with the exception of a single Cloudflare Worker for authenticating Claude and Codex subscriptions\), loads in under 1.5 seconds and works on mobile.I think what's still cool to me is getting something like this ported would've been possible but so much more time consuming even 6 months ago, now it took 30 min to implement and a couple hours for polish and nitpicks.\[1\] \[链接隐去\]

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Импорт на кадастъра  
     
   Импорт на кадастъра възможен ли е?

2. **发言者 2**（回复第 1 条）：Възможен е, но не е желателен.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Do. \(10.12.\) Golden Beans 2026 &amp; The Game Awards  
     
   Moin,  
     
   Donnerstag Abend ab 20 Uhr werden die diesjährigen Golden Beans verliehen.  
     
   Dabei sind Gregor, Colin, Bonnie, Dennsen, Sarah, Matthias und Viet.  
     
   Im Anschluss wird es weiter ums Gaming gehen. Nach etwas Überbrückungszeit werden sich die Game Awards 2026 angeschaut. Da könnt ihr euch auf die Reaktionen von Dennsen, Anton, Matthias und Gregor freuen.  
     
   Also habt ihr von 20 Uhr bis 5 Uhr in der Nacht einiges an Videospiel-Talk.  
     
   \[图片省略\]Screenshot 2026-12-06 1107271232×698 453 KB

2. **发言者 2**（回复第 1 条）：Nice Viet ist zu besuch.

3. **发言者 3**（回复第 1 条）：Was für Golden Beans? Die heißen Golden Boys\! :beanwat:

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nolvi package: transfer to YunoHost-Apps  
     
   Hi\! I’ve packaged Nolvi, an AGPL-3.0 tool for freelancers \(quotes with e-signature, invoices, client portal, Factur-X e-invoices\). I maintain the upstream project too.  
     
   The package is 发言者 1/nolvi\_ynh on GitHub, and the catalog PR is \#3752 on YunoHost/apps. \(New account here, so the forum won’t let me post links yet.\)  
     
   It installs the precompiled release files, so nothing is built on the server. I tested it on YunoHost 12.1.43: install, upgrade, backup, remove and restore. It does need a second domain for the client portal.  
     
   Could someone transfer the repository to YunoHost-Apps, or tell me how you’d like to proceed? Feedback on the package is welcome too.

### 讨论 37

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

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Animators &amp; Team Members needed for COD MW1 Fan Film\!  
     
   This is an Unpaid Project and will not be generating profit of any kind and is Purely for Fun as well as to Celebrate MW1’s upcoming Anniversary\!  
     
   I’m part of a Team currently consisting of 2 people actively involved in making this happen.  
     
   The Project Lead, “Dread Havoc”, has already put together the entire Script and is currently working on exporting the rest of the Game Models but is running into difficulty with getting some of the Textures and nearly all the Foliage to Export correctly - anyone who has experience with this sort of thing would be a tremendous help at this stage\!  
     
   I’m a Technical Artist working on the Rigs and Scripts and have setup a Pipeline system that will allow for conveniently sharing files/assets with other Team Members and can assist with any problems faced regarding the Rigs/Characters etc, and my goal is to keep you from having to fight the tools and make them convenient to use\!  
     
   We mostly need people who are interested in Animating and working to recreate the events that occur in the Game and bring them to life in the form of this Film Adaptation\!

### 讨论 39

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

### 讨论 40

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

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：都在说 agy 难用，实际用下来发现也不差，计划模式下反而比其他的 codex,opencode 之类的好用，先生成 md 文档，可以细节地查看是否有错误的，再让他修改，codex 之类的就是让你选择几个方案，实际复杂的需求，codex 也根本问不细导致做出来的都是偏方向了，不好用的点 btw 只能问一次，不能追问

2. **发言者 2**：嗯嗯，codex TUI 已经有一个基线状态下的会话，1，2 个问题，Context 30% left · Context 70% used，再来一个问题，马上 compact，就开始走歪路了...

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Unsafe Call when calling function on Global script  
     
   Godot Version  
   4.7.2  
     
   Question  
   I have a StateManager that I added to the globals as GlobalStateManager \(since it can’t be the same name.\) Then I have a resume button that is supposed to talk to that global state manager.  
     
   \#ResumeButton.gd  
   extends Button  
     
   func \_ready\(\) -&gt; void:  
   	pressed.connect\(GlobalStateManager.resume\_game\)  
     
   \#StateManager.gd  
     
   \# \[...\]  
   func resume\_game\(\) -&gt; void:  
   	\#\[...\]  
     
   \# \[...\]  
     
   However, when unsafe call warnings are enabled it’ll throw the error:  
     
   W 0:00:00:400   GDScript::reload: The argument 1 of the function “connect\(\)” requires the subtype “Callable” but the supertype “Variant” was provided.  
     
   UNSAFE\_CALL\_ARGUMENT  
     
   ResumeButton.gd:4 @ GDScript::reload\(\)  
     
   Shouldn’t gdScript know what type GlobalStateManager is and therefore see its method that I can use? \(since I defined GlobalStateManager as an instance of StateManager\).

### 讨论 44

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

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to create yoke on kid's chevron band pullover  
     
   Hi. I’ve started a Caron  Kid’s chevron band pullover sweater. It’s knitted on circular needle from the bottom up. I figured out how to add the sleeves to the sweater and there are now 200 stitches on the circular needle. The next instructions are:  
     
   Next rnd \(dec rnd\): \*K2tog. Knit to 2 stitches before the marker\(beg of sleeve\)Ssk. Slip marker. Repeat from \*around.  
     
   Rep dec rnd every 3rd rnd 7 more times, then every 2nd rnd 9 times more. 64 stitches remain.  
     
   I’ve done the math and to me, I’m only decreasing 4 stitches each decrease row, which is only a decrease of 68 stitches. The neck is supposed to be 7 1/2 inches wide and mine is almost 18.  
     
   Any help would be appreciated. Thanks\!

2. **发言者 2**（回复第 1 条）：Welcome to the forum\!  
     
   \[链接隐去\]  
     
   You should have 2 markers at the join of the sleeves to the front and 2 more markers at the join of the sleeves to the back. Then there are 2 decreases each side of the 4 markers for 8sts decreased per round. Times 17 \(1\+7\+9=17\) that’s 136sts decreased leaving you with 64sts.

3. **发言者 1**（回复第 2 条）：Thanks\!\! So obvious after you explained it to me. :hugs:

4. **发言者 2**（回复第 3 条）：Sometimes it just takes two looking at a pattern. Have fun finishing up\!

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Maceo Parker  
     
   Great player.  Saw him in concert with Prince.  
     
   Love his playing on Deee-Lite’s  “Groove Is in the Heart”  
     
   RIP

2. **发言者 2**（回复第 1 条）：Sad to hear this.  He’s Crossed the Track now.  
     
   :disappointed\_face:

3. **发言者 3**（回复第 1 条）：Very sad news.  Children’s World from his album Roots Revisited was a favourite demo track of mine back in the day and has been used by yours truly to assess many a system. RIP Maceo.

4. **发言者 4**（回复第 1 条）：RIP Maceo Parker.

5. **发言者 5**（回复第 1 条）：\[图片省略\]

6. **发言者 1**（回复第 5 条）：I miss them both\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ESP32 Mixed 12v 5v supply  
     
   Hello all. This is my first post and I am new to electronics, ESP32 and IOT in general. Working on a hobby project that uses ESP32 to run three stepper motors and one servo motor - all powered via 12v supply \(110V AC to 12V DC\). The stepper drivers \(TMC2209\) take 12v input directly from the power supply while the ESP32 takes 5v input via Buck converter. The Buck is isolated on both sides by diodes.  
     
   I've studied and explored this forum for the knowldege to get to where I'm at. And everything appears to run perfectly. Wifi connects. Steppers perform. All is good.  
     
   So here's the question: What will happen when I connect the ESP32 to my computer via the USB port for sketch upload or serial monitoring? Would I need to disconnect from the buck converter before doing so? If I do that, would the buck converter suffer from lack of load?  
     
   \[图片省略\]sdfs diagram800×470 52.5 KB

2. **发言者 1**（引用未收录发言）：Why did I choose that way:  
     
   Because this is buck \#2. Buck\#1 died in fire. Thus the diodes. Did I overdo the diodes? What would someone that knew what they were doing, do?  
     
   I didn't think the voltage drop would be an issue, actually less work for ESP internal converter to get it down to 3.3v. And the TMCs are getting 3.3.  
     
   I do see now what you show with the purple lines. That never occured to me.

3. **发言者 2**（回复第 2 条）：\[图片省略\] 发言者 1:  
     
   Because this is buck \#2. Buck\#1 died in fire. Thus the diodes.  
     
   I don't understand what it is the diodes are intended to do. If your circuit has a short or an overload somewhere, the diodes won't stop it. And with your ground bypass in effect, the only thing they seem to be doing is raising the ground potential of the buck converter.

4. **发言者 1**（引用未收录发言）：Thanks fatboy for finding that. "Mutually exclusive" pretty much sums it up for me.

5. **发言者 3**（回复第 1 条）：Your servo off the 3.3v Will be a Problem \!\!

6. **发言者 1**（回复第 5 条）：It's a Sg90 9g Micro Servo Motor, it will be used less than 1% and turn only 80degrees once per use and its load is extremely light. Though it designed for 4.8V it's working fine with the 3.3v.  
     
   I just got lazy and didn't provide another 5v pin on my home-made breakout board for the ESP32.  
     
   Will this cause problems in the future?

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is it just me or are you also being asked by 某社区 to verify your age?  
     
   Some videos from 某社区 channels that didn't have this i.e. a week ago end up with a 某社区 banner asking me to  "Verify my age" by sharing a photo ID, face photo, or credit card information. is this something new? Have I just been unlucky to trigger some additional scrutiny from Google?

2. **发言者 2**（回复第 1 条）：Has never happened to me.

<!-- samples:end -->

