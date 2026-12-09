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

<!-- intake-request:intake-513a2f2c58a04ac889df9b96da591123 -->
<!-- samples:start -->

采集时间：2026-12-10 01:01:25（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Capybara in a Frog Hat  
     
   I can’t believe I did this\! I did make a goal this year to learn crochet but I didn’t think it was going to happen\! I did it\!\!\! It was hard at first but I finally figured it out\!  
     
   \[图片省略\]IMG\_20261206\_155356547 \(1\)1831×2558 735 KB  
     
   \[图片省略\]IMG\_20261206\_155428123 \(1\)1907×2727 801 KB  
     
   \[图片省略\]IMG\_20261206\_155359999 \(1\)1633×2244 581 KB  
     
   He looks a little wonky because I missed some chain stitches after each round but for a first time I’d say this is incredible. Imo.  
     
   \[图片省略\]IMG\_20261206\_005123485 \(1\)1757×2996 745 KB

2. **发言者 2**（回复第 1 条）：So cute\! Did you follow a pattern? I can see future hats for the little guy\!

3. **发言者 3**（回复第 1 条）：I mean, come on…how cute is he? This made me smile immediately.

4. **发言者 4**（回复第 1 条）：I love him\! Capys for the win\!\!

5. **发言者 5**（回复第 1 条）：So cute\! And two of my faves: carpinchos and frogs\!

6. **发言者 6**（回复第 1 条）：Adorable\!

7. **发言者 1**（回复第 2 条）：Yes I followed a pattern. It was a kit because I didn’t want to make it more difficult than it already was as this is a challenging craft for me. I’ve tried learning to crochet multiple times and gave up\! There’s is actually another capybara with a different “hat” in the kit to make as well.

8. **发言者 1**（回复第 3 条）：Thank you 发言者 3 发言者 5 发言者 4 发言者 6 \!\!

9. **发言者 7**（回复第 1 条）：For a first try or a fiftieth, it looks amazing. Such a cutie\! Great job\!

10. **发言者 1**（回复第 9 条）：Thank you so much\! I’m working on something else now and the difference is awesoooome. Less wonky by far\! Lol I should get to the other hat but I got excited by this free pattern I saw online.

11. **发言者 8**（回复第 1 条）：He looks perfect to me. Congrats on the new skill\! This is absolutely adorable.  I can’t wait yo see more\!

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Das Spielejahr 2026?  
     
   Moin. Gibt es eigentlich schon Überlegungen bzgl. „Das Spielejahr 2026“? Ist da etwas geplant? Schaue das Format sehr gerne und fand 2025 das Live-Event im XPERION sehr cool. Wurde dazu schon etwas gesagt?

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：大家都是怎么解决的

2. **发言者 2**：在手机 Google 浏览器：人脸识别搞定了。

3. **发言者 3**：发言者 2 各个都不一样的

4. **发言者 4**：楼上说得对，每个人都不一样，我之前退出后重新登录就好了，没有要求二验

5. **发言者 5**：取消人脸，输入 totp，登录成功。

6. **发言者 6**：扫码那个吗？  
   点一下验证，弹出网页就好了。  
   iPhone 相机扫码，跳转 某社区，就好了。  
   我就遇到过这两种情况。

7. **发言者 7**：只有一个选项：向 google 发送验证码，这种怎么破？

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 5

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

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sylva  
     
   3D visualization of a country house for the website of a construction company.  
     
   This work was done in Blender 5.2 \+ Cycles render and Photoshop.  
     
   Lighting: HDRI\+Sun  
     
   Scene Landscaping: Geo-scatter and INSGrass  
     
   To convert models from 3ds Max to Blender, I used NodeFlow.  
     
   Behance: \[链接隐去\]  
     
   \[联系标识隐去\]: \[链接隐去\]  
     
   某社区: scape.viz  
     
   \[图片省略\]043200×1800 1.92 MB  
     
   \[图片省略\]033200×1800 1.84 MB  
     
   \[图片省略\]03\_11800×3200 1.82 MB  
     
   \[图片省略\]053200×1800 1.28 MB  
     
   \[图片省略\]061800×3200 1.39 MB

2. **发言者 2**（回复第 1 条）：I’d never heard of NodeFlow before. Does it work well, or are there any issues?

3. **发言者 1**（回复第 2 条）：NodeFlow appeared recently, but it works well. Occasionally, there are issues with very complex materials in Corona or Vray, for example but overall, I like how it performs.

4. **发言者 3**（回复第 1 条）：Looks very good, I like it. I have a question tho  
     
   \[图片省略\] 发言者 1:  
     
   To convert models from 3ds Max to Blender, I used NodeFlow.  
     
   Which NodeFlow is this? There’s a few apparently. Is the one you used free, does it require an account and internet connection?

5. **发言者 1**（回复第 4 条）：Thanks\!  
     
       
         \[图片省略\]  
     
         NodeFlow Platform  
       
     
       
       \[图片省略\]  
     
   NodeFlow Platform — 3ds Max to Blender model conversion  
     
     Convert your 3ds Max models into Blender Cycles automatically. Shading networks are rebuilt, textures relinked, geometry and UVs preserved — no manual shader work.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Aggiornamento su "Sardegna-Problema nella ricerca dei nomi italiani dei comuni sardi nelle mappe per Garmin  
     
   Salve a tutti,  
     
   nella mia precedente avevo segnalato il problema in oggetto.  
     
   Vi comunico che ho contattato in merito OpenMapChest illustrando il problema importante nella ricerca dei comuni della Sardegna col nome in italiano dopo aver installato la cartografia OpenMapChest Southern Europe 2026.10.31 sul navigatore originale Honda-Garmin della mia Honda Goldwing GL1800 del 2012  
     
   Ho avuto un lungo epistolario con Ben, credo amministratore \(o tra gli amministratori\) di OpenMapChest, persona rivelatasi molto interessata, cordiale e disponibile che, per farla breve, dopo i suoi interventi correttivi e le mie prove di funzionalità sul dispositivo ha rilasciato il 21 Novembre scorso l’aggiornamento definitivo con la correzione della ricerca dei nomi dei comuni sardi anche in italiano sulla mappa dell’Europa Meridionale.  
     
   Ora la cartografia funziona correttamente: ricerca per città, ricerca degli indirizzi, calcolo degli itinerari, indicazioni vocali e ricalcolo automatico.  
     
   Un grazie ancora a Ben

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Envoyer des mails à \[链接隐去\] \(se retirer de leur blocklist\)  
     
   Bonjour,  
     
   Ce tutoriel vous concerne si après avoir tout bien configuré votre serveur Yunohost, vous essayez d’envoyer des emails à une adresse hotmail, outlook, live etc… et que le mail est rejeté.  
     
   Prerequis:  
     
   Avoir un Yunohost bien installé, avec une IP fixe, et un reverse DNS correctemenr configuré  
     
   avoir configuré correctement la zone DNS de votre nom de domaine \(s’aider de l’outil de diagnostic / ou de la config automatique de la zone DNS si votre domaine est chez OVH\).  
     
   Test  
     
   Envoyez un mail à une adresse outlook  
     
   Regardez dans le message de rebond le code erreur \(ex: 550 5.7.1\)  
     
   Trouvez l’erreur  
     
   Allez sur: Troubleshooting et retrouvez votre code erreur \(en bas de page\)  
     
   Si votre IP est sur la blocklist  
     
   Explications: Retirez-vous de la liste des expéditeurs bloqués et résolvez les erreurs 5.7.511 « Accès refusé » - Microsoft Defender for Office 365 \| Microsoft Learn  
     
   Allez ici \[链接隐去\]  
     
   rentrez votre adresse email utilisée pour envoyer l’email qui vous est revenu  
     
   rentrez l’IP de votre serveur \(precisé dans l’email de rebond\)  
     
   faite l’etape de validation  
     
   attendez 30 min  
     
   Bingo\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ki某社区: 某社区 for Kindle  
     
   If you have a jailbroken Kindle, you can use 某社区 \(without any browser\!\)  
     
         
       
         
       Repository  
       
         
           
         zearu-aku/Ki某社区  
         
     
       
         
     \[图片省略\]  
     
     GitHub - zearu-aku/Ki某社区: 某社区 for Kindle  
     
       某社区 for Kindle  
     
       
     
       
         
         
       
     
       
     
   Features  
     
   Learn and Review: all reviews, grammar only or vocab only  
     
   Offline mode \(on by default\): download a batch of reviews and answer it without Wi-Fi. The answers are sent when the connection is back.  
     
   Hints: nuance, meaning and translation  
     
   Screenshots  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_16\[数字标识隐去\]×1648 18.7 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_57\[数字标识隐去\]×1648 40.5 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_31\[数字标识隐去\]×1648 51 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_29\_08\[数字标识隐去\]×1648 41.6 KB  
     
   Please note this is vibecoded. I wanted to try out Claude.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NSC222 v Nova  
     
   would be interested to hear views as to whether upgrading from my old Nova to a NSC 222. Currently the Nova is powered separately by a new 250 amp and this would continue with the upgrade.

2. **发言者 2**（回复第 1 条）：If you accept another look, then somebody say the Atom HE has the basic performance of a 222.  
     
   Money saved perhaps ?

3. **发言者 3**（回复第 2 条）：I think perceived wisdom is the 222 makes sense over the atom if you plan to add a power supply to the 222  
     
   For c£1200 used the atom he is a fine solution  
     
   Gary

4. **发言者 4**（回复第 2 条）：Good as the Atom HE undoubtedly is, I think you’ll  find the 222 performance is a good step above. At least that’s what I’ve been told by those who have directly compared  the two  as streamer/pre-amps \(I haven’t\).

5. **发言者 5**（回复第 1 条）：The 222 is a massive step ahead of the Atom HE.  A caveat to this would be if headphones are your primary source, then the difference is much less, since the 222 headphone stage is similar to the Atom HE headphone stage.

6. **发言者 6**（回复第 5 条）：I agree, I thought the Atom and Nova sounded good for what they are but the 222 is a much better sounding piece of kit and it should be. And you can take it to a higher level with a 555 or 300.

7. **发言者 1**（引用未收录发言）：Thanks Bobby that is the exact path I am treading Nova then 250 amp now 222 based on all your replies  thanks guys.

8. **发言者 7**（回复第 1 条）：Atom HE \+ 250 vs 222 \+ 250 - I would bet my 222 that 8 out 10 here would not detect the difference.:slight\_smile:  
     
   …  I know I have tried as I have both.  
     
   For streaming only and not thinking of the NPX300 upgrade or no/not planning for a TT, I would say value for money \(well, and looks, to me at least\) the Atom HE is a no-brainer.

9. **发言者 8**（回复第 1 条）：My biggest revelation this year has been how much a dedicated power supply makes to a set up. Before I would have scoffed at the suggestion but now I’m sold. Upshot, if you plan to add a power supply then 222 all day long. If not go with Atom HE or Nova. I’m still amazed what the PS has brought to the party.

10. **发言者 9**（回复第 9 条）：I note the 222 is not in your profile. Confused\!

11. **发言者 8**（回复第 10 条）：My point was adding a power supply is an option with the 222 and is a definite further upgrade. If you don’t want this option then HE or Nova could be an option.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Playing Whack-a-Mole with Syslinux

2. **发言者 2**（回复第 1 条）：&gt; Mounting a filesystem needs root, so extlinux can’t install into a disk image during an unprivileged build.  
     
   Which is why \`mkfs.ext4 -d\` exists.

3. **发言者 1**（回复第 2 条）：I don't think this solves the problem with the extlinux installer.

4. **发言者 2**（回复第 3 条）：extlinux is literally just text files. You can generate them, put them in a directory, and then create a filesystem from that.

5. **发言者 3**（回复第 4 条）：Looking at the extlinux source code, it seems that even if the command takes a mountpoint as an argument, it actually resolves that mount to a device and then modifies the filesystem superblock after determining the device geometry and location of the installed boot sector  
     
   \[链接隐去\]

6. **发言者 1**（回复第 4 条）：Are you sure? I always thought extlinux works only on a mounted ext4 directory because it asks the kernel for the block mapping of ldlinux.sys and stores it in the boot sector such that the loader can find read the file.  
     
   p.s: Like 发言者 3 pointed out.

7. **发言者 2**（回复第 5 条）：Ah, right you mean "real" extlinux \(not the extlinux configuration format\). I forgot this was x86 and instead of bootloaders coming as a binary that you dd to a suitable offset, they like to insert themselves into the MBR.  Of course, you can still do the dd-ing yourself.

8. **发言者 1**（回复第 7 条）：no, dd-ing also does not work. see my comment below why.

9. **发言者 4**（回复第 2 条）：Don’t sleep on \[guestfs\]\(\[链接隐去\] either. It’s a bit of an unwieldy beast, but it comes in surprisingly handy to script disk image operations once you’re aware of it, no host root needed. Even without accelerated KVM access, I found it tolerably fast when I used to work with embedded targets.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：悲报  
     
   小张因为多次使用劣质卫生纸清理施法源头导致弟弟染上龟头癌\(;´Д\`\)真爱生命远离劣质卫生纸

2. **发言者 2**：\(\|\|\|ﾟДﾟ\)

3. **发言者 3**：\( ﾟ∀。\)纳尼

4. **发言者 4**：谁是小张

5. **发言者 5**：\(\|\|\|ﾟДﾟ\)

6. **发言者 6**：小张您好

7. **发言者 1**：温馨提示   
     
   自己嗦干净是最绿色环保不伤身体的清理方式     
     
   关爱地球母亲更关心你  
     
   现面向大肚子男士推出以下瑜伽课程     数量有限 欲购从速

8. **发言者 7**：要切吗\(\|\|\|ﾟДﾟ\)

9. **发言者 6**（引用未收录发言）：\[引用未收录发言\]  
     
   我看的那个视频好像就是鬼头癌切下来的

10. **发言者 8**：\(\|\|\|ﾟдﾟ\)

11. **发言者 9**：别告诉我po就是小张\(\|\|\|ﾟДﾟ\)  
     
   不要快进到X1Z has only got 1 ball♪\(\|\|\|ﾟДﾟ\)

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Design Tattoo Stencil – Free AI Stencil Maker and Tiled Print  
     
   Design a tattoo stencil from any photo or text prompt in seconds. Mirror, preview in Spirit purple, scale in cm or inches, and print 1:1 tiled pages free.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   其實都是個人因素  
   條件比月薪20萬好的人也不少  
   也是常被另一半抱怨不顧家庭  
     
   有的人賺很多  多到老婆不用上班  
    請保母請傭人 找父母 岳父母來顧的  
     
   一樣會被抱怨不顧家庭  
     
   但也有不抱怨的  
     
   也有不需要抱怨的  
     
   也有多個兩萬  
     
   但覺得顧小孩和家事是對方責任的  
     
   就像原po講的 你找對象的時候有沒有去挑他的條件  他的價值觀是女人顧家還是彼此付出？  
     
   如果是要女人顧家 自己不用管的  這種人就算中樂透還是破產也是讓女人顧的  
     
   彼此付出的 可能也有很會計較的  
   計較這週換妳還是AA家用  
     
   最好結婚前就跟對方約好婚後要怎麼做  
   不要戒指戴上去孩子都生了才在約法三章  
     
   排除婚前跟你演戲的垃圾  
     
   一切都是個人因素的選擇和心態問題  
   就像上班一樣  你遇到問題 困難 霸凌 騷擾 排擠  
   怎樣應對？  
   辭職 鬧大 陰陽他 忍下來 找方法  
     
   家庭也是一樣  
   離婚  鬧大 陰陽他 忍下來 找方法  
     
   只要有衝突有摩擦 產生壓力  
   人類就很容易陷入戰逃反應  
     
   \[链接隐去\]  
     
   我覺得家庭要和諧 去計較你當初的選擇對象已經沒有用了  
   就像你工作要穩定 去計較當初怎沒有去另一間一樣  
     
   最好就是調整心態 慢下來呼吸 放鬆身心 找人傾吐心聲  
     
   當然也可以進入戰逃反應 吃下委屈或者跟他鬥  
     
   找心理醫生其實也很好 並不是神經病才看心理醫生  
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：選到女權自助餐,和選到正常女生的差

3. **发言者 2**（回复第 1 条）：別,會嫌的人給她黃仁勳一樣會嫌

4. **发言者 3**（回复第 1 条）：過得差會網路抱怨 過得好不用特別說

5. **发言者 4**（回复第 1 条）：第二句就看不下去了，不少？

### 讨论 15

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

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Queen's Domain?  
     
   Ein Anwärter für das GOTY - Queen’s Domain  
     
   Da muss ein Let’s Play her. Einfach toll anzusehen\!

2. **发言者 2**（回复第 1 条）：Viel Spaß beim Schauen:  
     
   \[链接隐去\]  
     
   Edit:  
     
   Direktlink zum ersten Video:

3. **发言者 3**（回复第 2 条）：Auf Colins Kanal kann man es auch schauen\!

4. **发言者 4**（回复第 1 条）：Bin auch richtig begeistert von dem Spiel

5. **发言者 5**（回复第 1 条）：Ja. Hätte das Mal in nem anderen Threads erwähnt, dass ich mir da gerne ein Let’s Play von Colin und Eddy gewünscht hätte, und das schade finde. Schaue dann zwar die beiden auf 某社区 und finde das auch gut, aber für mich persönlich ne vertane Chance.  
     
   Bringt bei mir halt schön die ganzen Erinnerungen an das Kings Field IV knallhart durchgenommen zurück.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：GLM Coding Plan V2 现在是 Pro ，有没有必要升级 Max，主要是补贴马上结束了，有没有需要账号的？  
     
   出个价格也可以卖。  
     
   Max 只需要半价，官网原价是 7 折，半价大概 4.9-5.1 折的样子  
     
   佬们说说看法？  
     
   虽然知道 GLM 并不怎么好，有点耍猴，但如果和国内模型比的话，还算凑合。

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Shrug This in seed stitch  
     
   \[链接隐去\]  
       
     
       
         
     
   Would a dizzy sheep be spun wool?  
     
       
     
       
         
         
       
     
       
     
   Hi guys,  
     
   I’d like to do this using seed stitch. How should I increase and keep the pattern. Don’t mind if increase doesn’t have eyelets.  
     
   Second, I’d like the neckline to fit more snugly. Should I just start with a smaller number of stitches?  
     
   I’ve added a picture of my yarn and gauge: 10 cm = 18 sts  
     
   I might knit on bigger needles so it comes out softer.  
     
   Thanks  
     
   \[图片省略\]179641669959048784666673735335761920×2560 725 KB

2. **发言者 2**（引用未收录发言）：Good catch\!  It definitely gives the pattern gauge as 12 stitches in 10cm/4".  I don’t think it will work with 18.  Although they did say they might use heavier yarn…

3. **发言者 3**（回复第 2 条）：Thanks for checking\! Good point about heavier yarn. 12 sts to 10 cm is about bulky weight, so switching yarn might be simpler than reworking all the numbers.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Star Wars : le jeu de rôle culte s'offre un lifting gratos  
     
   Article publié sur :			Star Wars : le jeu de rôle culte s’offre un lifting gratos - 某社区.fr  
     
   Initialement publié par West End Games en 1987 \(et traduit en français par Jeux Descartes en 1988\), Star Wars: The Roleplaying Game a non seulement marqué l’histoire du jeu de rôle, mais aussi profondément influencé la franchise dans son ensemble. Il a en effet servi de « bible » officieuse à Lucasfilm au moment où la licence était en sommeil,…

2. **发言者 2**（回复第 1 条）：Et j’ai encore 3 campagnes en cours sur ce système :grin:

3. **发言者 3**（回复第 1 条）：Ça fait un moment que je me dis que je dois ressortir mes livres.  
     
   Sinon a priori l' "IA" aurait aidé au moins pour les illustrations \(mais c'est un truc que j'ai vu rapidement sur un RS sans avoir vu le travail fait\).  
     
   Edit : ah ben ils le disent eux-mêmes :  
     
   \[图片省略\]image381×488 42.3 KB  
     
   Edit 2: mince ça me fait penser que je dois me récupérer les plans du B-Wing \!

4. **发言者 1**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   Sinon a priori l' "IA" aurait aidé au moins pour les illustrations \(mais c'est un truc que j'ai vu rapidement sur un RS sans avoir vu le travail fait\).  
     
   Tu as vu ça où exactement ? C'est une certitude ou une assomption ? Parce que je pense qu'ils auraient été transparents là-dessus \(et les illustrateurs sont crédités\).

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to make beatiful mesh with hole and a question about hardops \(specifically dice v2\)  
     
   \[图片省略\]image952×937 342 KB  
     
   and my video for for a complete understanding  
     
   how to remove it ngon? \[链接隐去\]  
     
   and i recently \[链接隐去\] watch this video and worth use it every times?

2. **发言者 2**（回复第 1 条）：Work from a lower density mesh to a higher density one.  
     
   Bevel modifier can save you time by automatically placing support loops if you fine tune the settings.  
     
   \[图片省略\]image1504×848 244 KB  
     
   \[图片省略\]image676×794 75.7 KB  
     
   \[图片省略\]image750×832 151 KB  
     
   Shape.blend \(445.6 KB\)  
     
   See this video:  
     
       
       \[图片省略\]

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OSM Türkiye/Turkey Community Consultation: Camps Project  
     
   Dear Turkish OSM Community,  
     
   We have just started a community consultation for mapping long-term formal refugee camps. We started the thread on the General category, as it’s a worldwide project, but I’m posting here too, as Türkiye/Turkey has some camps.  
     
   Please follow the consultation and discussion at  
     
       
       \[图片省略\]  
         
         OSM Community Consultation: Camps Project General talk  
         
     
       
     
       
       Dear 某社区,   
   We at the Camps Project would like to consult the OSM Community before starting our Organised Mapping campaign.   
   About the project   
   Long-term formal refugee camps are understudied, yet they affect millions of people and raise complex social and political challenges. Research shows that spatial information can play an essential role in improving living conditions. Camps is a research project funded by the European Research Council \(ERC\) that aims to provide detailed…

### 讨论 22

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

3. **发言者 2**（回复第 1 条）：It seems to have been fixed in v0.108-ynh2 :grin:  
     
   Working well here.

4. **发言者 1**（回复第 1 条）：It is \!  
     
   Thank you everybody :star\_struck:

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How often do demos result in no sale?  
     
   Having had a dealer demo recently which I’m still mulling over, what’s the forum’s experience of dealer demos? Do they regularly result in a sale or do you go away happy with what you have? And why?  
     
   I’m just interested in people’s experiences.

2. **发言者 2**（回复第 1 条）：I demoed about 10 pairs of speakers in about four dealers. Listened to the Dali Menuet SE and bought them.

3. **发言者 3**（引用未收录发言）：That works both ways. If a dealer treats you like you’re wasting their time, you’re unlikely to be back…

4. **发言者 4**（回复第 1 条）：Recently home demo’d Linn Klimax DSM with NAP 350’s at home but didn’t go for it for a couple of reasons.  
     
   Last year I demo’d Kudos Titan 808’s at a dealers with a NC 300 series system as he didn’t have 500 series kit and really wasn’t sure. He offered a home demo and I ended up buying them.

5. **发言者 1**（引用未收录发言）：Interesting to hear of your experience of the 333 into 222. It was discussed in another thread which put me off the idea, hence my recent 333/332 demo.

6. **发言者 1**（回复第 1 条）：Thanks all. From this small sample it seems reasonable that dealer’s shouldn’t expect a demo, even at home, to always result in a sale.  
     
   Additionally, it’s fair to walk away if the demo doesn’t impress enough to make a purchase and shouldn’t be an issue for a good dealer.

7. **发言者 1**（引用未收录发言）：Yes, I believe it was.  
     
   I’m still in a quandary about upgrading to 333/332. Although the dealer demo was good it’s a big step up in cost, similar to my 222/250 from ND5 XS/XS2, but I didn’t feel the SQ uplift was anywhere near as big - diminishing returns I guess.

8. **发言者 5**（回复第 1 条）：I have normally heard what I am demoing before I go into the demo, so it is more about confirming my choice.

9. **发言者 6**（回复第 8 条）：Same here. I can’t recall ever not purchasing.

10. **发言者 7**（回复第 8 条）：\[图片省略\] 发言者 5:  
     
   I have normally heard what I am demoing before I go into the demo  
     
   How do you do that? I don’t think there’s anything I’ve had demoed that I had heard before - and if I had I might not have needed demo\!

11. **发言者 1**（引用未收录发言）：I’m not blessed with many local dealers who might be prepared to home demo \(necessary to make a final decision I feel\). But it sounds like they are a mixed bunch anyway ….

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What is your personal infosec setup?  
     
   With all the recent breaches and lots more to come, what are you all doing for your personal security?

2. **发言者 2**（回复第 1 条）：Realized years ago I'm not a very interesting target. So just keep things updated when I can be bothered, or remember it, and if someone decides to hack any of my stuff I'll just pull the plug and deal with it whenever I can be arsed.  
     
   It's been a great strategy for 10 years.

3. **发言者 3**（回复第 1 条）：All my important online credentials have been rotated to service specific emails and girthy random passwords \(which include csv obfuscation methods\). Haven't received a pwned notification in a while though, so I might have been missed by the latest issues.

4. **发言者 4**（回复第 3 条）：Can you elaborate on what you mean by csv obfuscation methods in this context?

5. **发言者 5**（回复第 1 条）：What I cannot recommend enough is using \[pass\]\(\[链接隐去\] for handling passwords.  
     
   I use it together with \[Pass for iOS\]\(\[链接隐去\] on my phone and it works well.

6. **发言者 3**（回复第 4 条）：All my passwords get a comma and a semicolon in them alongside the random generated characters. This way, if they get disseminated via CSV files \(which these kind of dumps usually do\) they mess with the column format.

7. **发言者 6**（回复第 1 条）：I've put my actual AFK-related documents on E2EE storage \(for me it happens to be iCloud\+ADP\), and my government cards are in password manager. That's about it.

8. **发言者 7**（回复第 6 条）：Better put a TAB in there as well just in case :\)

9. **发言者 8**（回复第 6 条）：I'm using 32-char long md5 hashes or usual prefixes of hash algos to present them still seemingly-hashed even when the database contains it plain text, so when somebody succeeds decrypting them they will probably get some binary garbage, but definitely not a working password.

10. **发言者 3**（回复第 8 条）：... and quotes :D

11. **发言者 9**（回复第 1 条）：In as much as possible, compartmentalize. Use separate workstations, realms, and credentials where it makes sense.  
     
   If you have the means and energy, manage as much of your digital footprint. Regardless, keep it simple and thus manageable. Understand it well.  
     
   Favor tools and technology that make the above easier.  
     
   Have backups\!

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：为什么一到晾衣服的时候衣架总是不够用

2. **发言者 1**：没人?

3. **发言者 1**：分享图片

4. **发言者 2**：淡季某社区

5. **发言者 1**：分享图片

6. **发言者 1**：分享图片

7. **发言者 1**：分享图片

8. **发言者 3**：多买几把\(　ﾟ 3ﾟ\)

9. **发言者 4**：勤洗衣服

10. **发言者 5**：多买衣架\(｀･ω･\)

11. **发言者 1**：分享图片

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: When will SSNs be deprecated  
     
   With all of the insane amounts power these stupid numbers have, why can't we just use public key crypto to sign documents with something like a Yubikey where you can't get the private key.It makes so much sense that it's blinding. Like if I give HR a document that would need SSN to verify previously and it gets leaked. Then, the attacker would only be able to know that I had signed it. Why has no company tried to lobby for this?

2. **发言者 2**（回复第 1 条）：Careful what you wish for. Instead, you will have to give biological samples for every document you have to sign.

3. **发言者 1**（回复第 2 条）：We'll need you piss in a cup and provide stool sample.

4. **发言者 1**（回复第 3 条）：This also leads to the following question, "How do I fax that?"

5. **发言者 1**（引用未收录发言）：I guess my question is, what powers do not want this if it's already a thing elsewhere?

6. **发言者 3**（回复第 5 条）：Besides the religious folks who think it's the "mark of the beast," I think it is less about opposition and more that no one is sponsoring the legislation needed in Congress. To suss out opposition, you'd need to lobby for it and see who tries to push back and what their justifications/excuses are.Good questions.

7. **发言者 4**（引用未收录发言）：Wasn't there just a big issue with DoS and Estonian ID services or something?

8. **发言者 4**（引用未收录发言）：Not just federal and state systems, but anything like banking etc that currently use SSN would have to go fully paperless to use digital signatures. Or we need notaries or gold medallion like authorities to issue paper certificates validating the digital signature.

9. **发言者 4**（回复第 1 条）："When will SSNs be depricated?"Q-day, give or take. Once quantum is used to break encryption on harvested data SSNs and all other personal information will be readily available and no longer prove identity. At a minimum, SSNs would need to be reassigned - shuffled. Maybe a newer system would be a possibility.

10. **发言者 4**（引用未收录发言）：The one I was thinking about was more recent, like within the last 6 months. I'll have to look for it later.Yeah, no system is perfect. The real question is if a new system will provide net benefit over the current system when considering upgrade costs and how to handle non-digital identification.

11. **发言者 5**（引用未收录发言）：if only politics weren't a thing and this would be easy.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 心情被糟蹋  
     
   鞋子破洞想說去南華商圈逛逛  
   前面幾家都沒有喜歡的一直到最後面一個鞋店  
   女員工還是老闆娘態度超級無敵差  
   一進去一直瞪，問她有沒有大一號我雙手拿給她  
   她非常用力搶過去我嚇到  
   之後我坐著等  
   她來了我雙手要拿她就盒子打開盒子用力丟地上，鞋子丟椅子上，我當下真的好想離開不  
   想買了.............我第一次遇到這種  
   想問大家如果你們很喜歡那雙鞋子但對方這種態度還會買嗎？..

2. **发言者 2**（回复第 1 条）：想離開就離開咩

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：when i move my objects something doesnt  
     
   Godot Version  
   4.6  
     
   Question  
   i have a script thath moves an object with my mouse. the object contains a label and a rigid body and inside the rigid body is a colision shape  
     
   when i move the object it all moves like it should but something that doesnt appear in the node list is left behind  
     
   func \_physics\_process\(delta\):  
   	  
   	if adentro == true &amp;&amp; Input.is\_action\_just\_pressed\("click"\):  
   			movimiento = true  
   			print\("click"\)  
   	if movimiento == true:  
   		click = true  
   		  
   		position = get\_global\_mouse\_position\(\)  
   		  
   		  
   	if movimiento == true &amp;&amp; not Input.is\_action\_pressed\("click"\):  
   		movimiento = false  
   		click = false  
   	if adentro == false or click == true:  
   		if data:  
   			data.queue\_free\(\)  
     
   func \_on\_rigid\_body\_2d\_mouse\_entered\(\):  
   	adentro = true  
   	if click == false:  
   		data = informacion.instantiate\(\)  
   		add\_child\(data\)  
   	  
   	  
   func \_on\_rigid\_body\_2d\_mouse\_exited\(\):  
   	adentro = false  
   	  
     
   \(link to a video of the problem in action\)  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：Which node runs this script? Which script prints “afuera”?

3. **发言者 1**（回复第 2 条）：“D8” runs the scrpt it was the same one that printed  “afuera” down this  
     
   func \_on\_rigid\_body\_2d\_mouse\_exited\(\):  
   	adentro = false  
          print \("afuera"\)  
     
   but i erase it

4. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   but something that doesnt appear in the node list is left behind  
     
   How did you conclude that?

5. **发言者 1**（回复第 4 条）：when i pass my cursor in the video over the place the node is it doesnt let me interact but if i click were the node was it teleport it back  
     
   do you want the rest of the code of the node?

6. **发言者 2**（回复第 5 条）：Post the entire script, preferably the exact one that runs in the video.  
     
   \[图片省略\] 发言者 1:  
     
   but if i click were the node was it teleport it back  
     
   Wasn’t that exactly what the code suggests it would happen? If you click, the position is set to mouse position.

7. **发言者 1**（回复第 6 条）：\[图片省略\]  
       
     
   in this video you can clearly \(i hope\) see that i move the object just fine but once i stop clicking it, i cant click it again unless i click its last position

8. **发言者 2**（回复第 7 条）：Your code is not properly formatted.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: 此文已刪除  
     
   \[引用未收录发言\]  
   :  
   :

2. **发言者 2**（回复第 1 条）：怪怪的,問題不太像是因為第二胎是女兒...

3. **发言者 2**（回复第 1 条）：\[链接隐去\] 七年前文章

4. **发言者 2**（回复第 1 条）：\[链接隐去\] 四年前推文,好像都還好啊

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ongoing flat envelope swap  
     
   Just to let everyone know that in January we are going to try out a new swap for ongoing flat envelope ran similar to the ongoing ATC swap.  But it will not be every month.  We will try it out and see how it goes.  
     
   People will list themes, colors, fandoms, other things they like and the person who picks them will craft and send something that can be sent for a first class stamp.  
     
   What you craft is up to you as long as it can fit in a normal envelope and go through the mail but you would do it in the colors/themes of the person you craft for.  
     
   Ideas of things to make:  
     
   zines  
     
   ATCs, Twinchies, inchies, ATCoins, 4x6 art  
     
   flat badges and patches  
     
   small cross stitch/embroidery  
     
   magnets \(IF they are FLAT\)  
     
   postcards  
     
   self designed stickers  
     
   etc

2. **发言者 2**（回复第 1 条）：Love this idea\! I think it would be fun to branch out.  
     
   A word to the wise from a former USPS employee, flat envelopes with magnets are very likely to get stuck in the machinery used to sort letters. Best to only put those in actual packages or else it may get lost or damaged.

3. **发言者 3**（回复第 1 条）：I adore this idea and will definitely jump in\!

4. **发言者 1**（回复第 2 条）：thanks, that’s very helpful\!  I will peruse the USPS site before creating the swap to make sure I have all the guidelines down.  
     
   International folk will need to do the homework for their postal services.

5. **发言者 4**（回复第 1 条）：This interests me\!

6. **发言者 5**（回复第 1 条）：This sounds fun\!

7. **发言者 6**（回复第 1 条）：Oh this sounds interesting\! I’m always down for getting envelopes that aren’t junk mail or bills. :grin:

8. **发言者 7**（回复第 1 条）：I would also be interested in this swap, sounds fun\!

9. **发言者 8**（回复第 1 条）：I love this idea\!

10. **发言者 9**（回复第 1 条）：Oh I like this idea.

11. **发言者 10**（回复第 1 条）：This idea sounds really fun\! I will be taking a break from swaps until I get my house situation figured out.\( Trying to move\)

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：增加了一个\[镜片选择器\]\(\[链接隐去\]

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LL1, RL1, LLP1, RLP1  
     
   Hi there\!  
     
   It’s been quite a while; I have been diagnosed with Parkinson’s and have just begun trying to knit again after being very frustrated with my obvious decrease of manual dexterity. I am working on a pattern “Crossroads Sweater” that requires LL1, RL1, LLP1 &amp; RLP1 increases. I have looked at a number of 某社区 videos for these increases and am a little confused as to whether or not we are supposed to knit through the back \(or purl through the back for purl increases\) when lifting the leg to the left needle. Does anyone have a hard and fast rule for this? I have practiced doing the knit increases \(but not the purl just yet\) and don’t want to start on the actual project until I get some clarity on this. Any advice or pointers to the best 某社区 clips are appreciated. I am a English style knitter, so if you find some good ones showing English style, even better\! Thank you in advance\!\!\!

2. **发言者 2**（回复第 1 条）：Hello.  It’s good to see you here again.  
     
   Sorry to hear you’ve been frustrated with your dexterity… one stitch at a time…  
     
   There are a few tops called Crossroads, is it this one with the lovely detail at the split hem?  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Hi 发言者 2,  
     
   Yes, that’s the one\! I was struck by the detail and also that it is a lot of stockinette, which is easier for me to manage\!

4. **发言者 1**（引用未收录发言）：Thank you, 某参与者\!

5. **发言者 2**（回复第 3 条）：Its a a great choice, the detail really sets it off.  
     
   Cheering you on \(and available for rants of frustration if you need to vent\).

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Red fox  
     
   Some red fox \! Blender 5.3 / modeling / shader / rig  
     
   \[图片省略\]va queriendo 11920×1080 1.2 MB  
     
   \[图片省略\]va queriendo 21920×1080 2.04 MB  
     
   \[图片省略\]va queriendo 31920×1080 2.01 MB

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Siril creates master bias then fails  
     
   I have WD set to my object with lights, biases, darks, flats. I then ran monopreprossing.ssf. Siril creates a master bias and then stopped. In the console I find:  
     
   "1:05:57: \# Convert Bias Frames to .fit files  
     
   11:05:57: Running command: cd  
     
   11:05:57: ‘biases’ No such file or directory  
     
   11:05:57: Error in line 25 \(‘cd’\): directory not found.  
     
   11:05:57: Exiting batch processing.  
     
   11:05:57: Setting CWD \(Current Working Directory\) to ‘C:\\Users\\tom40\\Desktop\\NGC6995\\flats’  
     
   11:05:57: Script execution failed.  
     
   11:10:56: Setting CWD \(Current Working Directory\) to ‘C:\\Users\\tom40\\Desktop\\NGC6995’

2. **发言者 2**（回复第 1 条）：You WD is probably wrong, or the name of your folders.

3. **发言者 1**（回复第 1 条）：I was careful to have lights , biases, flats, darks in the WD.

4. **发言者 1**（回复第 1 条）：It’s curious that Siril created a master bias and then said "biases, no such file or directory.

5. **发言者 1**（回复第 1 条）：Could the reason be that Siril lost it’s linke to Python?

6. **发言者 3**（回复第 1 条）：no, it’s probably your start directory that’s wrong, check what is written at the top of the window below the title or check with the home icon that you indeed have all 4 directories where it is set

7. **发言者 1**（回复第 6 条）：I will check on that tommorow.

8. **发言者 2**（引用未收录发言）：You are running ssf script. No python code is called.  
     
   You folder structure is not good.  
     
   Please have a look here: Siril - First steps -- pre-processing with scripts

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I seek advice on getting a high end network portable media player  
     
   I use an Astell&amp;Kern Kan Ultra. I now spend much time away from home. I am looking for advice on getting a high end player and headphones \(or is the consensus of opinion that the A&amp;K is about as good as I can get?\). Is it simply a matter of getting one with the best DAC?

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Formatting code blocks in HTML

2. **发言者 2**（回复第 1 条）：Kinda' embarrassing to not know your CSS selectors and that you could just target specifically \`\` with a CSS  "\[child combinator\]\[cc\]", meaning \`pre &gt; code\`.  
     
   \[cc\]: \[链接隐去\]

3. **发言者 3**（引用未收录发言）：I guess that is supposed to be \`pre-wrap\`, right? \`pre-line\` drops leading space as well. Great idea anyway, I also have my editors wrap but never thought about wrapping code on the web.

4. **发言者 4**（回复第 1 条）：And if you’ve turned on standard ligatures in your body text, please don’t forget to turn them off in your code\! It’s \`Buffer\`, not \`Buﬀer\`; \`Affinity\`, not, deity forbid, \`Aﬃnity\`.

5. **发言者 5**（引用未收录发言）：&gt;   
     
   When will people learn about semantic html? Nothing beats \`....\`

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有个傻13上前台来换鼠标，同事给他拿，丫盯着同事来一句：你瞅我干啥？  
     
   同事说，啥干啥  
     
   傻13说，我问你瞅我干啥？你是不是不高兴啊？  
     
   同事说，哥，我给您拿新鼠标，我看鼠标呢  
     
   傻13说，哦哦

2. **发言者 1**：40号机喊网管，我过去  
     
   他说，你们网吧电脑还不如我家电脑呢？！老掉帧，特么卡死了，这咋玩儿？！  
     
   我说，不好意思，您要不看看游戏设置？  
     
   他说，牛逼，根本没法儿玩儿，真牛逼  
     
   玩的是瓦罗兰特

3. **发言者 1**：同事过去，他开始朝同事撒泼  
     
   他说，你给我退了，根本玩不了，卡得要死  
     
   他说，我去别的网吧从来没这问题！  
     
   我和同事唯唯诺诺地点头退出包间  
     
   我说，要给他退吗？  
     
   同事说，退几吧，要退等他自个儿来前台退来  
     
   我说，我感觉就是游戏设置问题呢，他也不答茬  
     
   同事说，我估计他没调就是锁60帧了  
     
   我和同事一合计，折返40号包间

4. **发言者 1**：同事也玩瓦罗兰特，打开40号机的游戏设置，发现真的是锁60帧的问题  
     
   他这时候也不朝我吼了，点点头说行  
     
   你妹妹的，老子说让这个扎啤调游戏设置调游戏设置，非扯这扯那的  
     
   我跟同事说，给你20在前台偷摸把这小子机下了  
     
   同事说不  
     
   我说，30  
     
   同事说不  
     
   我说，你妹妹的，50

5. **发言者 1**：你妹妹的，我发现来网吧玩瓦罗兰特的，神人爆率最高，三角洲其次，可能是我身边统计法了，也可能是现在这俩游戏比较火吧  
     
   我也不太懂

6. **发言者 1**：目前遇到的所有神人，70%玩瓦罗兰特，20%玩三角洲，还有10%玩面包模拟器

7. **发言者 2**（回复第 6 条）：\[引用第 6 条\]  
     
   面包模拟器是啥\(´ﾟДﾟ\`\)  
     
   另外，po宁这儿口音，百京儿的吧\(\`ヮ´ \)

8. **发言者 3**（回复第 6 条）：\[引用第 6 条\]  
     
   符合刻板印象

9. **发言者 1**：上周一个神人来网吧玩steam上一个叫 面包模拟器 的游戏，玩了一会儿，大概是云存档冲突或者自己没存档的问题，自己重启了一下子，然后喊着我存档呢  
     
   同事过去查看  
     
   神人说，你们网吧的电脑把我游戏存档弄没了  
     
   同事解释  
     
   神人说，现在不是我的问题，是你们的电脑把我游戏存档弄没了，你们怎么解决  
     
   同事耐心解释  
     
   神人重复

10. **发言者 1**：同事不知道使了什么招，把神人哄好了，于是神人继续安静玩面包模拟器  
     
   我觉得应该是魅惑，同事有一些姿色  
     
   同事下班了，夜班同事来接班  
     
   神人呼叫网管  
     
   神人说，你们的电脑为什么不能存档？！  
     
   夜班同事摸不着头脑  
     
   神人说，我的游戏存档没了！！！你们这什么电脑啊？你们开网吧的连电脑都不好使？  
     
   夜班同事研究，研究完了向神人解释

11. **发言者 1**：神人重复，说电脑不好把自己存档弄没了，要我们赔  
     
   夜班同事沉默了，打电话给店长  
     
   店长和夜班同事了解完情况，给神人赔了很多网费  
     
   神人现在每天都来玩面包模拟器  
     
   刚刚路过，听到神人在问豆包几个鸡蛋能打出xx克鸡蛋液，停顿了一下说，直接给我答案

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Apple ignored our developer enrollment for 47 days. Google took a day  
     
   We're a two-founder company. On October 23 we enrolled in the Apple Developer Program as an organization. The same day Apple emailed that it couldn't verify my identity and asked for a list of documents: ID, employment verification, company registry certificates, bank reference letter, utility bill. I uploaded them and got "We received your documents" an hour later.That was the last real email from Apple.On November 3 I opened a support case. Auto-reply, then nothing. Since then Apple has sent me three newsletters, one of them inviting me to its new Developer Center in Berlin.Same company, same documents on Google Play: identity verified in under 24 hours. Our Android app was approved within hours and is live. The iOS app is built and can't ship.I'm not asking for special treatment, just for someone to look at the documents Apple asked for and tell us if anything is missing.If anyone at Apple sees this: enrollment ID G2U68VCLNB, case 103017660816.Has anyone got a stuck organization enrollment unstuck? What actually worked?

2. **发言者 2**（回复第 1 条）：Ours got approved within a day\! But we submitted an app established on Play Store.

3. **发言者 1**（回复第 2 条）：I didn't even have a chance to submit the app yet :\(. Still stuck at the Apple dev account approval stage.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 閒雜人等想干涉婚禮地點  
     
   ※請注意，本板文章發表後即無法自刪，請再次確認再發文。※  
     
   1. 討論或分享婚姻中的大小事。  
   2. 須有明確實質互動，不接受純理念宣傳或分享文，  
      且須有自身實例或自身受影響，不接受全文皆為他人婚姻且無關自身之相關論述。  
     
   和是顏色控制碼，請不要刪掉他們！  
     
   ===================== 以上請按Ctrl\+y刪除，以下請勿刪除 =======================  
     
   是否同意記者抄文：NO  
     
   對不起我就那個閒雜人等（跪）  
   我哥今年交到女友，  
   很光速的明年年初馬上要訂婚了，  
   身為妹妹真的很為直男哥哥感到欣慰，  
   眼淚都快掉下來了，  
   大嫂是離島人，她們一家住離島，  
   我哥也在離島定居工作將近10年，  
   我和我先生期待要去離島參加他們婚禮，  
   我連我女兒的花童裝都準備好了，  
   滿心期待&lt;3  
   結果我大嫂決定在台灣辦婚禮（不～～～）  
   聽我爸媽說是因為大嫂親戚們都在台灣，  
   我爸媽是希望在離島辦，  
   因為我媽也是離島人，我爸很常去離島，  
   我和我先生覺得參加離島婚禮非常新鮮，  
   參加婚禮還可以順便去玩（欸）  
   感覺是很好玩的回憶～  
   有什麼誘因可以讓新婚的人改變想法呢？  
   只是閒聊，沒有真的要改變他們  
   （你誰？好意思喔！）  
     
   我未婚懷孕所以非常倉促之下直接登記，  
   （婚宴很麻煩完全沒想要補辦，如果有人希望我辦的話，贊助我十萬我可能會考慮，換位  
   思考我贊助我哥十萬嗎XD我先生不會同意）  
   我哥原本也想登記，還好我大嫂想要一點儀式感，  
   只是在台灣的話我覺得很普通，  
   希望手足的婚禮地點特別一點（？  
   長輩尊重新人，我閒雜人等也閉嘴，嗯。  
   補自身婚姻點：有時我會吃酪梨當早餐，  
   每次婆婆看到都會說酪梨很營養但直接吃她真的吃不下，剛好冰箱有親戚送利樂包蜜豆奶  
   ，  
   因為有糖婆婆一家都不喝，  
   今天早上我就酪梨加蜜豆奶打果汁，問她要不要喝看看，原先還不太願意，結果喝完後決  
   定明天菜市場買一顆讓我繼續打果汁，  
   不然之前別人送她她都不要，  
   我終於有一個她滿意的結果產出，  
   不然有幾次我做的料理，她困惑問我：  
   這你吃得下去喔？  
   我女兒直接拒食嗚嗚嗚嗚

2. **发言者 2**（回复第 1 条）：怎不問問有什麼誘因可以讓閒雜人等改變想法呢？

3. **发言者 3**（回复第 1 条）：甘妳什麼事\+1

4. **发言者 4**（回复第 1 条）：那是她的婚禮，不是妳的  再不然妳就等妳女兒的

5. **发言者 5**（回复第 1 条）：婚姻點咧？

6. **发言者 6**（回复第 1 条）：啊 是不是有什麼狀況啊......

7. **发言者 7**（回复第 1 条）：你還是去FB發文吧

8. **发言者 8**（回复第 1 条）：認真回 世界不是以妳為中心在轉...

9. **发言者 8**（回复第 1 条）：出全額都不一定願意了 連10萬也不出...

10. **发言者 9**（回复第 1 条）：蛤 你想去離島玩不能自己去嗎

11. **发言者 9**（回复第 1 条）：其他賓客不一定願意跑離島欸

### 讨论 41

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

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：买之前听说过，但是觉得大厂应该还好吧？之前用过他家那种迷你小鼠标，好些年都没有坏，想着换个大点的。  
   然后买了 304，也没有太高强度使用，不打游戏，放单位工作用了一年，然后就放家里周末和晚上偶尔用一会。  
   昨晚就发现左键偶尔不灵，然后过一会就是偶尔才灵一会了。  
   然后想换线，发现这款鼠标似乎成了“公模”了，市面好些品牌都有差不多的，充电款的不少，价格也不贵。

2. **发言者 2**：有工具自己动手买几块钱的微动就可以了。寄修估计得 30 左右。

3. **发言者 3**：换完微动的 罗技是真好用，G903 换完用了好几年也没事

4. **发言者 4**：修啊,我最近给 master3s 换了微动. 也是左键问题,不能长按

5. **发言者 5**：有烙铁就修吧

6. **发言者 6**：G304 的微动还是比较好换的，现在市面成熟的方案很多，有焊好的，有可换微动的，主要就是几颗螺丝。我上次买了环诺白点静音的换上后发现静音是静音了，但是肉了，手感稀烂，最后没用了，换了别的鼠标。

7. **发言者 7**：我的用了 6 年了，中间换了个可插拔的微动

8. **发言者 8**：同 304，上次处出现连点情况，pdd 买了免焊接微动换上了，还有多种手感微动可选

9. **发言者 9**：tb 买个微动，只要不是太手残，二十分钟左右就能换好

10. **发言者 10**：\[链接隐去\]   
   我换的这个微动很好用,有电烙铁自己换就行

11. **发言者 11**：换，罗技的垃圾鼠标是这样的。

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：carseat cover  
     
   I am making a carseat cover, and looking at the instructions, I am feeling a little overwhelmed by the fact that near the end, I am supposed to pick up over 300 stitches on the sides. I am only just beginning this project, but I was wondering, could I just do 4 stitches of ribbing on each side instead of picking up all those stitches at the end? Would the result be the same? Here is an excerpt from the pattern, it is Ravelry: Little Mouse Carseat Poncho pattern by Weiyan Huang  
     
   With RS facing, pick 306 sts on each side of the border, work 2x2 rib stitch for 10 rows. Bind off.

2. **发言者 2**（引用未收录发言）：You can do that, make the car seat cover in one piece. I don’t see that there would be any shaping at the shoulders so you can knit up the front, make the hood opening and continue down the back. Use the directions for the size of the opening for the head.  
     
   I’ve had the Azel pullove on my favorites list for too long. It’s an adorable and useful top.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wendigo and Christmas Gnome \| Low-poly Blender characters  
     
   I made these low-poly models in Blender with video games in mind. Low-poly is my style. I’m a 3D modeler, I’ve been using Blender for six years, and I love making characters and environments. I’m open for commissions, so feel free to reach out.  
     
   Wendigo  
   \[图片省略\]Wendigo render900×1108 102 KB  
     
       
       \[图片省略\]  
       
     
   Christmas Gnome  
   \[图片省略\]Christmas Gnome render900×720 27.2 KB  
     
   Christmas Gnome 360° loop · Blender modeling process  
     
   \[链接隐去\]  
   Wendigo · Christmas Gnome  
     
   I’m in a tough spot financially right now. If you buy the Wendigo, it would help me a lot.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Juat around the corner.  
     
   Another potential Play Raw I came across while sorting through and tidying up a lot of older shots. Taken about three years ago while on an early morning stroll. Just around the corner from where I live.  
     
   \[图片省略\]Z72\_01892461×1280 1.05 MB  
     
   Z72\_0189.nef \(51.1 MB\)  
     
   Z72\_0189.nef.xmp \(19.6 KB\)  
     
   Enjoy\!  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Just Exposure and FilmicRGB, and I’ll leave it right there.  
     
   \[图片省略\]Z72\_01891980×1318 596 KB  
     
   Z72\_0189.nef.xmp \(6.7 KB\)

3. **发言者 3**（回复第 1 条）：\[图片省略\]Z72\_01892200×1582 1.45 MB  
     
   Z72\_0189.nef.xmp \(39,5 KB\)

4. **发言者 4**（回复第 1 条）：\[图片省略\]Z72\_01891999×1236 771 KB  
     
   Z72\_0189.nef.xmp \(27,6 KB\)

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pocket Junk Journal  
     
   I made this little pocket junk journal for \[某参与者\] in the Nerd Games swap. It was fun finding ephemera and photos to include.  
     
   \[图片省略\]PSX\_20261208\_231927\_17967936414051920×1517 693 KB  
     
   Interior pics:  
     
   \[图片省略\]20261124\_093327\_17967936759001920×2560 1.32 MB  
     
   \[图片省略\]20261124\_093334\_17967937090911920×2016 886 KB  
     
   \[图片省略\]20261124\_0932531920×2560 1.21 MB  
     
   \[图片省略\]20261124\_0932571920×2560 915 KB  
     
   \[图片省略\]20261124\_0933011920×2560 983 KB  
     
   \[图片省略\]20261124\_0933081920×2560 1.03 MB

2. **发言者 2**（回复第 1 条）：This is super cute. I love the colours you have chosen

3. **发言者 3**（回复第 1 条）：I love this\!  
     
   I’m currently working on my first junk journal, and I hope it’s half as nice as this one\!

4. **发言者 4**（回复第 1 条）：Oh\! Your junk journal is so charming\! I love the misty colors.

### 讨论 47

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

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1. \*\*未激活、没有号码的空白卡\*\*（只需要卡本身，带 ICCID），不要预激活、带号码的卡；  
     
   2. 我已经有一个紫卡号码，买这张卡是为了\*\*找客服把旧号码转进来\*\*（SIM 补卡）；

<!-- samples:end -->

