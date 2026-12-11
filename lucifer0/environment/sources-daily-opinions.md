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

<!-- intake-request:intake-f54bf11f312241468618591e05fce064 -->
<!-- samples:start -->

采集时间：2026-12-12 01:02:12（北京时间）

### 讨论 1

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

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   有句俗話：女人要的就是男人沒有的  
     
   我年收破五百老婆月薪四萬，結婚三年有一個兩歲小兒，一個月開銷房貸車貸家用開銷外出消費吃飯孝親差不多20萬全包  
   但是老婆不覺得我有在養家，因為他日常一到五的吃飯錢是他自己出的，買飾品也是自己出的，他覺得自己是不靠我的獨立女性  
     
   平常工作到十點左右才會到家，所以基本是我送小朋友上學她接回家顧一個晚上。我回家後是先洗碗洗奶瓶，再做一些清潔洗衣服等。家裡經常散佈著小朋友的玩具和老婆的衣服亂糟糟都是基本，我也沒說什麼能整理就整理。  
   偶爾星期六需要上班，但基本上沒有應酬，假日一定在家陪他們，老婆要自己逛街我就自己帶小孩一整天。  
   即便如此，最近她還是要跟我離婚，她覺得自己平常帶小孩太累了，覺得孤立無援，日常的消磨所以沒愛了。  
   我家兩老沒底只能靠我養，我沒底可以都可兜，未來我自己的養老只能靠自己所以必須繼續努力，何況未來還要換房子。儘管我覺得我已經盡力了，但是看來永遠都不夠。  
   我覺得很難過的是要讓小朋友變成單親家庭，有時候會默默掉淚，人生真的很難。  
     
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：欸欸  這裡女版捏  什麼時候要變成

3. **发言者 2**（回复第 1 条）：婚姻版？

4. **发言者 2**（回复第 1 条）：我是覺得啦  你人體印鈔機 不如家事

5. **发言者 2**（回复第 1 条）：外包  小孩有呼吸有活著就好

6. **发言者 3**（回复第 1 条）：貪心不足蛇吞象,吃碗內望碗外

7. **发言者 4**（回复第 1 条）：後悔了嗎？ 我說女的

8. **发言者 5**（回复第 1 条）：不懂小朋友變單親家庭有什麼好難過?

9. **发言者 6**（回复第 1 条）：他現在跟你分，賺翻了

10. **发言者 7**（回复第 1 条）：建議你不要同意離 先讓她搬出去分居

11. **发言者 8**（回复第 1 条）：家是外包對你這種收入的來說 co值

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crocheted Eyeglass Holder  
     
   I used this pattern to make this handy dandy holder for eyeglasses. I think, with a little ingenuity, it could be used to hold other, not too heavy, objects as well.  
     
   \[图片省略\]image1920×2577 1.42 MB

2. **发言者 2**（回复第 1 条）：Nice one\! Clever use of the open parts of the pattern.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Clever use of the open parts of the pattern.  
     
   This is what I was going to say\!

4. **发言者 4**（回复第 1 条）：What a cool solution for hanging up glasses\!

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Harry Potter - Die neue HBO Serie \[Spoilertalk\]  
     
   Viel Spaß beim fröhlichen Austausch über die neue Harry Potter Serie.  
     
   Bitte alle Diskussionen rund um J.K. Rowling in den entsprechenden Thread verlegen, hier soll es rein um die Serie gehen :black\_heart:  
     
   Dies ist ein Spoiler-Talk-Thread. Also wenn ihr Spoiler zu aktuellen Folgen vermeiden wollt, dann bitte nicht in aktuelle Diskussionen reinschauen.  
     
       
       \[图片省略\]  
       J.K. Rowling und ihre Aussagen Sonstiges  
       
     
       
       Hogwarts Legacy ist ein in Entwicklung befindendes Open-World Action RPG, dass laut Warner Bros Games in den Weihnachtsferien 2022 erscheinen soll.   
   Bereits jetzt gibt es, wie auch schon bei sonstigen Harry Potter Produkten, eine Debatte ob das Spiel boykottiert werden sollte, von Spielern aber auch einflussreichen Streamern und Unternehmen.   
   Ursprung dessen ist die Einstellung und öffentliche Äußerungen der Harry-Potter Autorin J. K. Rowling in den letzten 2 Jahren   
   Hier gibt es einen Überblick…

2. **发言者 2**（回复第 1 条）：Interessant wie doch vieles fast 1:1 gleich aussieht wie in den Filmen. Anderes aber auch dann doch abgeändert. Ich glaub das ist ein guter Kompromiss.  
     
   Schaut aber wie erwartet schon gut aus.

3. **发言者 3**（回复第 2 条）：Sieht schon ok aus.  
     
   Der Anfang bei den Dursleys scheint aber noch mehr als der Filmen in Richtung Misshandlung zu gehen. Festhalten zum prügeln und eine Wutrede mit der Scherenspitze auf einen gerichtet…

4. **发言者 4**（回复第 2 条）：Oh mein Gott mir gefällt alles\! Ich glaub ich werd wieder zum Kind. :cat\_wow: :beanfeels:

5. **发言者 5**（回复第 2 条）：Sieht schon verdammt gut aus

6. **发言者 6**（回复第 1 条）：Rare HBO L

7. **发言者 7**（回复第 2 条）：Millennial Karen Petunia stört mich schon. Soll das in der jetzigen Zeit spielen oder wieder 90er?

8. **发言者 8**（回复第 7 条）：denke mal wieder 90er. sieht man bei ~0:39 nicht nen walkman unten rechts?

9. **发言者 3**（回复第 8 条）：Ja, das dachte ich auch. Sieht wie ein Walkman aus. Auch wenn ich irgendwie keine Kopfhörerkabel erkennen kann.  
     
   \[图片省略\]IMG\_99402556×1179 218 KB

10. **发言者 9**（回复第 1 条）：Fühl ich so gar nicht.  
     
   Da fehlt jegliche „Magie“

11. **发言者 10**（回复第 10 条）：\[图片省略\] 发言者 9:  
     
   Da fehlt jegliche „Magie“  
     
   Mir gefällt der Look auch nicht muss ich sagen. Irgendwie kühl, oder doch typisch Serie? Weiss nicht wie ich es beschreiben soll.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OSM API requires authentication to get GPS trackpoints  
     
   The openstreetmap-website team is planning a change that will affect consumers of GPS traces via the OSM API. Soon, you’ll need to authenticate with OSM in order to get GPS points within a bounding box. Any logged-in user can access the GPS points this way.  
     
   This change will help the operations team identify the systems that are accessing the GPS points and cut down on the most aggressive scraping. Trackpoint requests are expensive to serve, and our server capacity is limited. This endpoint is unsuitable for bulk downloads. We’re modernizing our GPS/GPX system and hope to start publishing regular GPS “planet” dumps in the near future.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Is "automating science via AI" just code for curing aging?  
     
   Could it be that some AI startups describe their goal as automating science because they want to be taken seriously and avoid being judged for what really motivates their founders: a personal desire to postpone their own deaths for as long as possible?

2. **发言者 1**（引用未收录发言）：What's wrong with wanting to live as long as possible by curing aging? Why isn't that pro human?

3. **发言者 2**（回复第 1 条）：I think "curing aging" is a much more appealing goal for the general public than "automating science", so I'm not sure if that would be such a great idea... but of course, that doesn't mean at least some of them are doing it anyway.

4. **发言者 2**（回复第 2 条）：I think "wanting to live as long as possible by curing aging" is pro human indeed. But "automating the role of mothers, friends, parents, children, co-workers, biological life on earth, etc." sounds a lot less human to me, not at all the same thing.

5. **发言者 3**（回复第 2 条）：It's good that humans have a limited lifespan. The alternative is foreverdictators.

6. **发言者 4**（回复第 4 条）：Yes, there is a line of thought that we should cease being human. What the purpose of this is is not an answered question.

7. **发言者 5**（回复第 6 条）：idk isn't long-life WITHIN human life-form NOT 'ceasing to being a human' ?I mean, "we should cease being human" are from... those wackos who want to "upload yourself to the machine and put your brain into blender" kinda people\(those ppl don't get that they're the ones experiencing death, not "new life"\)

8. **发言者 6**（回复第 2 条）：Curing aging is basically saying that aging is a disease. That already sounds problematic to me.

9. **发言者 7**（回复第 6 条）：It's the techno form of being raptured from the frailties of life. I wonder how many of these transhumanists have a Judea-Christian background. The ASI is digital Jesus about to return.

10. **发言者 8**（引用未收录发言）："Every epoch dreams its successor" etc

11. **发言者 4**（回复第 7 条）：The long life bit is not the problem here. What I am worried about is the idea of replacing human relationships with machines. You can already see it happening.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：N2 Kanji worksheet  
     
   JLPT test was only yesterday, but I have already started my prep for N2 next time. :stuck\_out\_tongue:  
     
   Until now, I have used the free worksheets for N5, N4 and N3 from kanji.sh which are great. I use these on my iPad with Goodnotes and hide the meaning and readings with hideable tape which works great for me.  
     
   Unfortunately, I’m not really happy with the selected Kanji in their lists. There are a lot of duplicates between lists and a lot of frequent Kanji  N3 classified were also missing unfortunately.  
     
   In short; can anyone recommend a comprehensive PDF list/worksheet for all ~1.000 N2 Kanji that includes:  
     
   Stroke order  
     
   Readings  
     
   Meaning  
     
   \(Optional\) practice box  
     
   Thanks for your recommendations\!

2. **发言者 2**（回复第 1 条）：I used to use this website, but the kanji are ordered by grade learned, not JLPT  
     
   \[链接隐去\]

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#395 : Marathon toujours debout, les bugs de Dune Awakening \(du Funcom quoi\), un court métrage Valorant et Ananta  
     
   Article publié sur :			Torréfaction \#395 : Marathon toujours debout, les bugs de Dune Awakening \(du Funcom quoi\), un court métrage Valorant et Ananta - 某社区.fr  
     
   Cette semaine : Marathon toujours pas mort, Dune Awakening et ses bugs, Fortiche \(Arcane\) réalise un court métrage Valorant, Star Wars : le jeu de rôle culte s’offre un lifting gratos, ANANTA 8 minutes de gameplay, Nvidia sort Reflex 2, MarkdownPoint, Arke, Justice reparle de GTA 6, Jean-Michel Jarre - Révolution\(s\), et le plat pays privé de Cloudflare.

2. **发言者 2**（回复第 1 条）：\[图片省略\]

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Feature request - Allow ART to display an image in full "full screen"  
     
   Hi,  
     
   I know that it is not a conventional way of cropping but I realized that a full capture screen for cropping-exporting an image in screen format/definition is very useful and straightforward… if the software allows a real “full screen” display.  
     
   By full full screen or real full screen I mean nothing else than the image is displayed.  Hovering the border of the screen with the mouse should give access to the tools/panes.  
     
   This display mode could also be beneficial to be used as a “slide show” mode  
     
   Thanks for listening

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们，“射精不等于高潮”的说法是真的吗\( ﾟ∀。\)  
     
   据说按这样算的话，很多男性都没高潮过。我也忘了这句话是从哪看来的以及它的含义，但是撸管也不能缓解的性压抑，是不是因为没有高潮呢…

2. **发言者 2**：高潮等于缓解性压抑吗  
     
   槽点过多不知道该说什么

3. **发言者 3**：撸的少了，多撸几发就缓解了

4. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   已严肃撸管\(\`ヮ´ \)

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you structure large Godot projects so scenes and signals stay easy to maintain?  
     
   Hi everyone,  
     
   As a Godot project grows from a small prototype into something with dozens of scenes, UI menus, and gameplay systems, keeping dependencies clean can get tricky.  
     
   I’d love to hear how experienced devs here handle structure and communication:  
     
   When do you prefer signals vs. event buses/autoloads vs. direct node references?  
     
   How do you organize state and save data cleanly across scenes?  
     
   Any folder/scene naming habits that saved you headaches later on?  
     
   Curious to see what patterns work best for you in practice\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do i make my arduino uno q into a cyberdeck?  
     
   Hi guys\! I'm kinda new to arduino and i want to make a cyberdeck using the SBC. If you have made one, could you send me a pic of the wiring? Thank you\!

2. **发言者 2**（回复第 1 条）：Are you waiting only for someone who has built this, or would you rather describe in detail what you have in mind, and get help adding these features to create it?

3. **发言者 1**（回复第 2 条）：either is fine

4. **发言者 3**（回复第 1 条）：As a new user, you should read the pinned post 'How to get the most from the forum'. Remember, we can't see through your eyes, so you have to show us what you are looking at. Word salads are not the best way.

5. **发言者 1**（回复第 4 条）：sorry my bad i am new as i said

6. **发言者 1**（引用未收录发言）：某参与者 Thx

7. **发言者 3**（回复第 1 条）：What do you learn if someone gives you the answer?

8. **发言者 3**（回复第 5 条）：Still waiting to see your code \(auto-formatted and in code tags\) plus a hand-drawn wiring diagram.

9. **发言者 1**（回复第 1 条）：发言者 3 im making a sbc there is no code.

10. **发言者 3**（回复第 9 条）：SBC, do you mean Single Board Computer? If there is no code, it makes a great paperweight. Good luck.

11. **发言者 4**（回复第 1 条）：What would be the purpose of your personal cyberdeck? Are you going for a cyberpunk look or a more conventional looking deck?

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：截止目前，已经收集了 900 多个 App。  
     
   每天几乎不间断，看到有意思的 App 就会顺手收集一下。最近感觉 App 上新越来越频繁，每天要处理的数量也越来越多，突然有点收集不过来了。🤣  
     
   一开始只是觉得挺有意思，没想到慢慢变成了一件需要持续投入时间的事情。  
     
   顺便分享一下我自己做的一个小项目：AppStash: App Archive Notes  
     
   \[图片省略\]  
     
   不知道 某社区 上有没有同样喜欢收集 App 的朋友？你们一般怎么管理这些收藏？

2. **发言者 2**：以前会装一大堆，结果一年都不打开一次，现在不会了

3. **发言者 1**：发言者 2 我也是，所以做了这个，先收藏然后写个备注，需要的时候搜索下就行了

4. **发言者 3**：下来看看，免费吗 \[链接隐去\]

5. **发言者 3**：咋 app store 找不到呢？

6. **发言者 1**：发言者 3 国区没上架，外区才有，链接：\[链接隐去\]

7. **发言者 3**（回复第 6 条）：\[引用第 6 条\] 要内购？能给个码吗 \[链接隐去\]

8. **发言者 3**（回复第 7 条）：\[引用第 7 条\] bHZnc25tQGdtYWlsLmNvbQ== 厚脸求个码 \[链接隐去\]

9. **发言者 4**：老哥求个码  
   echo aXYyZXhAcXEuY29tCg== \| base64 --decode

10. **发言者 5**：其实没啥用 ，需要你就自己写一个了。

11. **发言者 6**：好多限免的都变成了订阅制，没意思。

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A 10x faster Hebrew Date algorithm

2. **发言者 2**（回复第 1 条）：&gt; The bugs manifest only for dates over 80,000 years in the future, and for negative years  
     
   1. I would read an endless set of posts about date weirdness.  
   2. This is pure wonderful stuff. I have barely crossed the threshold but am fascinated how you generate test cases that accurately exercise how things should be instead of how everything else has done it.

3. **发言者 3**（回复第 1 条）：This was a fantastic way to spend my time hiding away from the staff Christmas lunch. Thank you, and happy Chanukah\!

4. **发言者 4**（回复第 1 条）：This is such a cool project and a funny title, lol  
     
   This is tangential but I wish I could figure out the same for the Chinese lunar calendar… there are some websites that can do it but they aren’t reliable.

5. **发言者 5**（回复第 4 条）：Isn’t \[链接隐去\] credible? It is basically extracted from 《三千五百年历日天象》.

6. **发言者 6**（引用未收录发言）：I don't know much about the Chinese calendar. Is it used societally in any significant way?  
     
   I'm comparing with the Islamic calendar which governs stuff like when Ramadan starts and ends, and I believe the Hebrew calendar governs some public holidays in Israel.   
     
   Is  there something similar in regions which are culturally Chinese?

7. **发言者 7**（回复第 6 条）：A lot of Chinese festivals / holidays \(most famously Chinese new year\) are set using the traditional Chinese calendar. Some religious traditions also use it \(e.g. Mahayana Buddhism\).

8. **发言者 6**（回复第 7 条）：How about astrology? It's an open secret that a lot of historical timezone data in the West is requested by people casting horoscopes.

9. **发言者 2**（回复第 8 条）：Can you expand on that? Why would they care about timezones in the past?

10. **发言者 5**（回复第 1 条）：I was working on a datepicker supporting distinct calendar schemes, \[lyowforall\]\(\[链接隐去\] \(currently dog-fooded with niche community creations, the Hetesflus and Septimal calendar\). If I revive that some day, I would hopefully benefit from these tricks and take one-pass performance seriously.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What do you all think about this cat?  
     
   I’m trying to make a cat sitting animation. I wanna to see if it’s good enought.  
     
   \[图片省略\]image852×736 220 KB  
     
   I want a serious feedback.

2. **发言者 2**（回复第 1 条）：Hi, I’m just finishing up making a cat myself. Well, its cat like for sure… have you animated it yet?

3. **发言者 1**（回复第 2 条）：No, i need to get better at animating…

4. **发言者 2**（回复第 3 条）：Well, keep at it and I look forward to seeing what you do. Cheers

5. **发言者 3**（回复第 1 条）：Very cute, very good start.  
     
   Get a reference.  
     
   The thighs and knees need help, and the curve of the spine is not right.  
     
   I personally think you ought to spend a little more time on the shape of the earlobe as well, but it’s fine as-is if you are happy with it.  
     
   \(I’m working on a cat too, lol.\)  
     
   Heh, I’m back. Here’s a GIF to explain more what I mean:  
     
   \[图片省略\]

6. **发言者 4**（回复第 1 条）：I would model the cat in rest pose, then I would make an armature and pose it like in 发言者 3 's reference. However, nothing’s stopping you from actually doing the same pose in edit/sculpt mode, except sanity.

7. **发言者 5**（回复第 1 条）：Cute start, and the face already reads well. I agree with the rest pose suggestion. Modeling it standing first and then posing with an armature will make the legs and spine curve much easier to get right, and you can reuse the rig for other poses later.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Yunohost-portal 13.0.3 continuously re-directs  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 13.0.11  
     
   How are you able to access your server: SSH  
     
   Describe your issue  
   I had an auto upgrade to yunohost-portal 13.0.3 and, since then, I can’t login.  The browser is continuously looping.  Hard to capture logs, but looks like a re-direct loop.  
     
   Share relevant logs or error messages  
   I’ll attach a screenshot if possible.  
     
   \[图片省略\]Screenshot 2026-12-10 at 07.24.303410×2200 434 KB

2. **发言者 1**（回复第 1 条）：I found the previous version in /var/cache/apt/archives/yunohost-portal\_13.0.2\_all.deb so I installed that and the portal stopped looping.

3. **发言者 2**（回复第 1 条）：Hello, it may be related to \[fix\] auth middleware: honor r= redirect when already logged in by 发言者 4 · Pull Request \#51 · YunoHost/yunohost-portal · GitHub

4. **发言者 3**（回复第 2 条）：Try in a private window or after clearing cache and see if this persists

5. **发言者 4**（回复第 1 条）：发言者 1 We’ve been getting similar reports. There’s a potential fix pending review but I’ll revert in the meantime.

6. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 3:  
     
   Try in a private window or after clearing cache and see if this persists  
     
   Good point, but was one of the first things I tried :slight\_smile:

7. **发言者 1**（回复第 5 条）：\[图片省略\] 发言者 4:  
     
   发言者 1 We’ve been getting similar reports. There’s a potential fix pending review but I’ll revert in the meantime.  
     
   Great.  Many thanks for the update.

8. **发言者 1**（回复第 7 条）：Fixed in 13.0.4 :slight\_smile:  
     
   Many thanks,  
     
   Pete

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chris Curry  
     
   Chris Curry of Acorn Computers has died.  
     
   \[链接隐去\]  
     
   Very sad news. :pensive\_face:

2. **发言者 2**（回复第 1 条）：Indeed :frowning:.  
     
   ATB, J

3. **发言者 3**（引用未收录发言）：Brings back memories of my Acorn Electron. I decided I couldn’t afford a BBC model so went for the cheapy option. I seem to remember that Acorn had a shop in the Maiden Lane area of Covent Garden, and when new software releases came out I would hurry round there pronto. Happy days.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 小火鍋 大驚嚇\!  
     
   好一陣子沒去吃小火鍋,就是X品鍋這家  
   今天看好時間，開店時間就過去  
   結完帳，火鍋還沒上來，照慣例先去弄個涼麵和飲料  
   飲料機很多台，就先試喝一點感興趣的  
   先喝綠茶一小口,接著麥仔茶一小口  
   然後可爾必思按下去,  
   怎麼好幾個咖啡色的點順著飲料流到杯裡,  
   尤其在白色背景的可爾必思下,想不看到都難  
   突然一陣驚嚇,立刻倒掉..  
   想了想,飲料機器放了一整夜沒人用,小小強趁機趕緊用  
   我再也不敢喝火鍋店的可爾必思了\!  
   還有以後裝飲料的時候都要仔細看一下  
   怕\!

2. **发言者 2**（回复第 1 条）：我去過醬料區一堆小強在爬的 怕

3. **发言者 2**（回复第 1 条）：盛好的到底要繼續吃還是就不要碰了

4. **发言者 3**（回复第 1 条）：通常會加蓋吧 不然太恐怖了

5. **发言者 3**（回复第 1 条）：不過飲料應該真的是放過夜

6. **发言者 4**（回复第 1 条）：小火鍋早就不平價了

7. **发言者 5**（回复第 1 条）：三媽一鍋都快200了

8. **发言者 6**（回复第 1 条）：看過鼻毛的

### 讨论 20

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

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Braga — Possível ausência de topónimo: Avenida do Sol  
     
   Hello everybody\!\!\!  
     
   Na extração de dados do OpenStreetMap de 8 de dezembro de 2026, os seguintes segmentos, situados nas proximidades do Braga Retail Center, não apresentam a etiqueta name:  
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Way: 109253262  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Way: 1370673138  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
   A designação Avenida do Sol encontra-se mencionada na página 25, secção 3.3, do Plano de Urbanização das Sete Fontes, da Câmara Municipal de Braga.  
     
   Documento municipal de referência:  
     
   \[链接隐去\]  
     
   Obrigado pela colaboração.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which NPM package has the largest version number? \(2025\)

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making the Leap from N3 to N2 Listening  
     
   Share your best tips and resources that helped you move from N3 to N2 listening.  
     
   よろしくお願いします

2. **发言者 2**（回复第 1 条）：Following this thread because I am struggling with this myself\! I just took the N3 and found the listening pretty easy at my current level. But I’m getting virtually every question incorrect on N2 practice audio.

3. **发言者 1**（回复第 2 条）：Haha we are the exact same.

4. **发言者 3**（回复第 1 条）：And for the test itself, TAKE NOTES. Specifically, get comfortable jotting things down while still getting information into your ears

5. **发言者 4**（引用未收录发言）：I saw this tip in the JLPT thread, and it’s actually way better than I first anticipated now that I tried it. Would definitely recommend.  
     
   I have als done this with shadowing practice that I have already done at least once in the past. At 1.4x speed it made for a nice but doable challenge\!

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Exodus  
     
   Je créé le thread pour tout ceux qui attendent le jeu depuis maintenant un certain temps :smile:  
     
   La date de sortie approche - prévue le 07/04/2027 sur toutes les plateformes.  
     
   Mais surtout depuis aujourd'hui,  la démo est disponible.  
     
   Je n'ai pas encore testé de mon côté, je vais tacher de voir ca ce weekend \!  
     
   Mais si des gens ont déjà testé les retours peuvent être intéressants :slight\_smile:  
     
   Site officiel :  
     
       
     
         Exodus Game  
       
     
       
       \[图片省略\]  
     
   EXODUS  
     
     Découvrez EXODUS™ : un nouveau RPG d'action-aventure de science-fiction. Incarnez le Traveler et menez le combat contre les Celestials pour la survie de l'humanité.

2. **发言者 2**（回复第 1 条）：Pour info, la démo tourne plutot pas mal sur un mac M4pro via CrossOver :slight\_smile:  
     
   J'ai testé vite fait, je dois être autour des 30fps, et j'ai pas mal de marge pour baisser les détails si besoin.  
     
   Ha, c'est dispo sur GeForce Now aussi :heart\_eyes:

3. **发言者 3**（回复第 1 条）：Et donc, c’est effectivement très « mass effect »?  
     
   Si oui, je passerai mon tour car je n’avais pas tellement accroché au gameplay à l’époque…

4. **发言者 4**（回复第 3 条）：A l'époque du 1? Parce que le gameplay n'a rien à voir entre le premier et le dernier opus, Andromeda étant bien plus nerveux.

5. **发言者 3**（回复第 4 条）：Oui le 1 que j’avais tenté 2 ou 3 fois en vain. Et je n’ai pas osé faire les autres d’une part de crainte d’avoir le même blocage et d’autre part car j’avais l’impression que l’histoire se suivait et que ça ne s’y prêtait pas.

6. **发言者 2**（回复第 5 条）：J’avais abandonné le 1er.  
     
   Puis devant les critiques dithyrambiques, je l’ai recommencé quelques années plus tard et ça a été un énorme coup de cœur. Un des meilleurs trucs SF que j’ai fait/vu/lu.  
     
   Pas fait Andromeda vu les retours.

7. **发言者 4**（回复第 1 条）：Je bave déjà devant les previews de exodus, si le gameplay se situe entre le 3 et andromeda, c'est vendu d'office pour ma part.

8. **发言者 5**（回复第 6 条）：\[图片省略\] 发言者 2:  
     
   Pas fait Andromeda vu les retours.  
     
   Après un démarrage difficile, j’avais réussi à rentrer dedans et franchement, je commençais à retrouver les sensations des ME d’origine. Et puis j’ai été victime d’un bug de sauvegarde apparemment connu depuis des années mais pas réglé. Des heures de jeu perdues, je n’ai jamais eu le courage de reprendre :disappointed\_face:

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Imagemagick RAW "exposure" controls... I'm not yet seeing something...  
     
   Goal: RAW linear conversion  
     
   I’m running magick conversions on Sony ARW to jpg using -modulate -sigmoidal-contrast, etc and I notice something - photographing a clean white sheet of paper and exposing it at various EV, the tones returned from the conversion from original exposures of \+1EV -1EV, -2EV are all set to 0EV.  
     
   Is there a way to manage the conversion “exposure” such that 0EV luminance is 76hex, -1EV is 56hex, -2EV is 30hex, etc?  Can imagemagick help?  Do I need to go to dcraw?  Or???

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：试问诸君有无站内外小说推荐\(什么类别都可以\)  
     
   jp

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Godot 4.8 – Putting all the pieces together\!  
     
   Godot 4.8 is here\! :gdparty:  
     
   Like any good jigsaw, the excitement of sharing Godot 4.8 is both in relishing the finished product as well as the joy of assembling the puzzle. All of these parts, and more, come together to make the complete picture of Godot 4.8\!  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
         
     
   Godot 4.8, Putting all the pieces together.  
     
     Like any good jigsaw, the excitement of sharing Godot 4.8 is both in relishing the finished product as well as the joy of assembling the puzzle. With the newest release, the Godot community came together to envision the picture of 4.8, identifying...

2. **发言者 2**（回复第 1 条）：Looks really cool, I’ll definitely play around with it sometime, but for the time being I’m sticking to 4.7.2 until my game is fully finished / released. I don’t want to risk another “whoops, the entire AnimationPlayer timeline is kinda broken now\!” that I had with a previous version upgrade. :sweat\_smile:

3. **发言者 3**（回复第 2 条）：Use git?

4. **发言者 2**（回复第 3 条）：I use git for about 10 years now :slight\_smile:  
     
   Git didn’t help with the fact that some of the code I wrote for a previous version of Godot did not translate well to the newer version, because it was an editor plugin I made for our project.  
     
   But in the end I managed to finish the game in time with no issues.  
     
   Thank you for your insight.

5. **发言者 4**（回复第 2 条）：发言者 1 Cool, congrats.  
     
   I always take some days to upgrade all my somewhat important, half-finished projects to the new version. It triggers me if my projects are not up to date with the latest main Godot. As long as they are version controlled and backed up first, I’m too eager to know if they will work.

6. **发言者 2**（回复第 5 条）：That little oopsie was a couple of years ago, ever since then I never upgrade the engine during development. When we start a new project, we stick to that one version until the end. This helps with both compatibility and also keeping things stable.

7. **发言者 4**（回复第 6 条）：yep, depends on the size of the projects.

8. **发言者 5**（回复第 1 条）：Been a great experience this cycle\! Thank you to everyone who came together and put the pieces of this giant puzzle together with us\! It’s been a pleasure\!

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Basic/Beginner Perf Board Question: is this correct?  
     
   Hello\!  
     
   I don't know whether I've "translated" correctly from the illustration, to the diagram, and finally, to how I think the diagram would translate to a perf board.  
     
   I included the image t hopefully clarify what I'm asking.  
     
   The breadboard prototype works as intended, so I didn't include all of the details regarding resistors and the LEDs and so on - I'm just wondering whether the perf board layout in the image is a correct "translation" of the middle diagram.  
     
   Although I can pretty much just copy the first illustration onto the perf board, the resulting "wire jungle" is a mess, so I'm hoping I can simplify it the way that the illustration of a perf board layout is OK.  
     
   Thank You\!  
     
   Kris  
     
   \[图片省略\]image1864×764 110 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I'm just wondering whether the perf board layout in the image is a correct "translation" of the middle diagram.  
     
   Looks correct to me.  
     
   Your breadboard illustration is weird though, you use numbers where breadboard uses letters.

3. **发言者 3**（引用未收录发言）：You may find this software useful  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Software &gt;   
     DIY Layout Creator : DIY Fever – Building my own guitars, amps...  
     
     \[DIY Fever\] DIY Layout Creator - DIY Layout Creator software and layout collection  
     
       
     
       
         
         
       
     
       
     
   \[图片省略\]image928×747 29.4 KB

4. **发言者 4**（回复第 1 条）：I still think that grouping them together makes both the wiring and the software simpler. Note that the LEDs are connected exactly as in your diagram; they're just arranged differently visually.  
     
   \[图片省略\]6874135161541048×418 12.7 KB

5. **发言者 5**（回复第 4 条）：With this diagram:  
     
   \[图片省略\]687413516154\|690x275,1048×418 12.7 KB  
     
   Can you actually control each individual LED like a matrix style? 发言者 1 I like this project, looks cool\!

6. **发言者 5**（引用未收录发言）：Cool\! I have an esp32-S3 and might make something similar, probably with RGB LEDs though.

7. **发言者 2**（回复第 6 条）：RGB LEDs share either anode or cathode, so it's bit different..

8. **发言者 5**（回复第 7 条）：Yeah. . .

9. **发言者 1**（回复第 6 条）：There are some ideas about that in the recent Charlieplexing topic that might be useful \(or at least interesting\) to you...?

10. **发言者 6**（引用未收录发言）：Well, actually, the LOW-LOW and the HIGH-HIGH states are not reverse bias. They are conditions of no voltage across the LED so current can not flow.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[图片省略\]  
   前一阵拒了杭州那个 AI 短剧公司 25k × 14 的 offer 之后，又聊了杭州一家做电商的公司，给的待遇更夸张，根本没法去。  
     
   投了北京之外的城市（像杭州、广州），真的会发现这些地方连社保公积金都缴纳不满。北京过去所有的工资全都是按全额最高交，这块待遇属实是最好的，而且杭州和广州大小周感觉都很普遍。  
     
   不过目前这些城市里，杭州可能还好，机会给我的感觉其实也不少，广州可能比较拉

2. **发言者 2**：很强了，很多人面试资格都没有

3. **发言者 3**：晒晒学历\+经验  给兄弟们看看

4. **发言者 4**：不是，现在不能这么搞了吧？不应该按全额么？

5. **发言者 1**：发言者 4 之前拒的那个还是上市的，社保只按工资 40% 交，但是公积金是双边 12%

6. **发言者 1**：发言者 3 我说非全日制你信吗

7. **发言者 5**：发言者 1 这不挺好，社保可是税

8. **发言者 6**：自考本科没有面试机会

9. **发言者 7**：对我来说 23 已经很高了😂😂，现在环境是真的不好，如果能够呆的舒服感觉还是可以去将就一下

10. **发言者 8**：现在太饱和了

11. **发言者 9**：卧槽 23  你都看不上。我降了 7k 进了现在这个公司。无奈。

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Keeping Flag Usage Synchronized with Package Comments

2. **发言者 1**（回复第 1 条）：This is a neat example of what I love about golang; an expansive AND well thought-out standard library that allows wiring up new ideas like this in a few lines of code :\)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Rover 75 project  
     
   A new personal project:  
     
   \[图片省略\]ASDD3840×2160 577 KB  
     
   \[图片省略\]SDA3840×2160 496 KB  
     
   \[图片省略\]ASDADD3840×2160 492 KB  
     
   the Rover 75.  
     
   I used to own one, so this car has a special place in my heart. That’s one of the reasons I decided to bring it to life in 3D.  
     
   It’s turning out to be quite a challenge. There are no decent blueprints available online, so getting the proportions and body shape right requires a lot of patience - constantly comparing reference images from different angles and trying to reconstruct the actual geometry.  
     
   These are some early viewport shots. Currently working on the main body shape and front bumper.  
     
   More to come\!  
     
   \#3DModeling \#AutomotiveModeling \#HardSurface \#Blender wip

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Service Vaultwarden non fonctionnel après installation  
     
   What app is this about, and its version: Vaulwarden 1.37.5~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   J’ai installé en même temps deux vaultwarden différents. Fonctionnels.  
     
   Puis j’ai désinstallé les deux.  
     
   J’ai réinstallé vaultwarden une fois.  
     
   le service Vaultwarden ne veut pas se lancer, me faisant une erreur 502, bad gateway.  
     
   Share relevant logs or error messages  
   J’ai vu sur un autre sujet que le log du service était pertinent, je vous le joins ici : hastebin  
     
   Merci à toustes pour votre lecture.

2. **发言者 2**（回复第 1 条）：Quand tu as désinstallé, as-tu demandé à retirer également les données de l’application \(i. e. reste-t-il des dossiers /home/\[链接隐去\] et /home/\[链接隐去\] ?

3. **发言者 1**（回复第 2 条）：Hello, merci pour le retour,  
     
   Je n’ai pas cette mémoire. Cependant, le second dossier n’est pas listé. Le premier l’est. Ce qui me semble normal si j’ai tenté une installation \(dernière tentative\) à moins qu’il ne soit créé qu’après démarrage du service ?  
     
   Je peux désinstaller à nouveau et revérifier avant de réinstaller.

4. **发言者 2**（回复第 3 条）：Oui, tu peux désinstaller en vérifiant bien que tu supprimes le dossier de données.  
     
   Puis réinstaller ensuite.  
     
   Je pense \(mais ne suis pas sûr\) que vaultwarden a été réinstallé alors que le dossier de données de la précédente version n’avait pas été supprimé : il contenait toujours la base de données de la version supprimée, passée en lecture seule, ce qui empêchait la migration.

5. **发言者 1**（回复第 4 条）：Parfait, c’était bien la solution. J’avais probablement dû oublier d’effacer les données de celui-ci.  
     
   Merci \!

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fault on my NDX  
     
   I just noticed this fault on my NDX, anyone know what it means or relates to?  
     
   \[图片省略\]IMG\_13971920×1440 409 KB

2. **发言者 2**（回复第 1 条）：It means the main processor is not communicating with the BridgeCo chip \(streaming chip\)  
     
   It’s usually a glitch, the fix is power off and restart.  
     
   A loose connection on the ribbon cable.  
     
   The chip may have failed

3. **发言者 1**（回复第 2 条）：Re started and its playing except the screen not showing track playing as it usually  
     
   \[图片省略\]IMG\_13981920×1440 468 KB  
     
   is.

4. **发言者 2**（回复第 1 条）：You need to read the manual  ….  that tells you how to set the menu.  
     
   Basically you need play with the up/down arrows on the front panel or remote control.  
     
   But remember to set the front panel display to turn off after you no longer need to use it, I have mine set to 30 seconds.  But once set I never see the display as I only use my iPad or S.Phone to navigate.

5. **发言者 3**（回复第 4 条）：Thanks 发言者 2 for the information regarding been able to set the screen to automatically turn off, I didn’t know you could do that :\+1:.

6. **发言者 1**（回复第 1 条）：My screen has always been set to turn off.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   高收入通常對應高工時  
     
   以前待過的職場聽過很多家庭失和案例  
     
   簡言之人類很難想像別人的辛苦  
     
   通常都是既要又要  
     
   男的跟薪水比自己低很多的女的結婚  為什麼不找一樣高工時  
     
   因為要女的帶小孩照顧父母  
     
   女的跟薪水比自己高很多的男的結婚  為什麼不找一樣非高工時  
     
   因為要男的高薪  要年薪幾百萬的  
     
   這樣當然沒有交集  雙方都覺得對方虧欠自己  
     
   男的找一樣做過類似職種或同職場的高工時工作的人比較能互相理解  
     
   問題是可遇不可求  類似職種或同職場的高工時女性本來就少  
     
   而且最好要領過高薪的  
     
   才會知道高薪要付出多少代價  知道錢難賺  才不會花錢大手大腳  
     
   甚至會知道自己的配偶可能會比較早死或較容易罹患慢性病\(因為職場看很多案例\)  
     
   才會珍惜而不是一天到晚埋怨  
     
   女的也是找類似職種工時差不多的  
     
   這樣才能理解對方職涯上困境並實現真正家務分工  
     
   現代女性高學歷的很多  加上台灣長期幾十年引進家事移工  
     
   作家務會覺得浪費生命 覺得自己像傭人  這種情況要找的配偶是一起分擔家務的  
     
   那就不能找高工時但高薪的  要這種的深夜下班還做家事太狠了  
     
   如果還是要找高薪的  但又不甘願負擔全部或大部分家務  那就要請傭人跟保母  
     
   但是這樣就不能要求男方出全部家用了  自己的薪水大多都得上繳  
     
   或是只能過合乎自己收入的生活  
     
   不過這樣的話女方可能會覺得  不能同甘那幹嘛找高薪的  找一樣低薪或乾脆不要結婚  
     
   所以最後有些非高薪女性會發現  如果要追求獨立自主公平自信不淪落當傭人  
     
   不要結婚也許是最優選項  
     
   ====  
     
   這篇是我昨天寫的  本來決定不貼了  
     
   不過剛才看到這串最新的文章  覺得還是貼好了  
     
   希望能安慰一些有需要的人  
     
   不是你們或伴侶錯了  是這個社會家庭結構改變  
     
   然而卻要求身處社會中的個人要實現個人生涯成就或展現獨立自主  
     
   這是雙重困境關卡  很多人陷在其中不自知  
     
   這不是任何人的錯  是社會腳本的錯  資本主義的副作用之一

2. **发言者 2**（回复第 1 条）：愛嫌當初幹嘛還嫁？不就貪圖老公當

3. **发言者 2**（回复第 1 条）：初的高薪咩,個人選擇個人擔,妳貪他

4. **发言者 2**（回复第 1 条）：的錢,自然也要承受他的缺點或反擊,

5. **发言者 2**（回复第 1 条）：這種事都是一體兩面的,一個巴掌怕不

6. **发言者 2**（回复第 1 条）：響

7. **发言者 3**（回复第 1 条）：好棒

8. **发言者 4**（回复第 1 条）：賺錢不易 只要男方沒有不尊重女方

9. **发言者 4**（回复第 1 条）：或完全不顧小孩不關心 都還可以，女

10. **发言者 4**（回复第 1 条）：方也要體諒男方，很多事不能兼得

11. **发言者 5**（回复第 1 条）：推，理性分析

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Do. \(10.12.\) Golden Beans 2026 &amp; The Game Awards  
     
   Moin,  
     
   Donnerstag Abend ab 20 Uhr werden die diesjährigen Golden Beans verliehen.  
     
   Dabei sind Gregor, Colin, Bonnie, Dennsen, Sarah, Matthias und Viet.  
     
   Im Anschluss wird es weiter ums Gaming gehen. Nach etwas Überbrückungszeit werden sich die Game Awards 2026 angeschaut. Da könnt ihr euch auf die Reaktionen von Dennsen, Anton, Matthias und Gregor freuen.  
     
   Also habt ihr von 20 Uhr bis 5 Uhr in der Nacht einiges an Videospiel-Talk.  
     
   HIER könnt ihr die Nominierten sehen \(die offizielle Seite ist zZ in der TGA-Nacht nicht erreichbar\)  
     
   \[图片省略\]Screenshot 2026-12-06 1107271232×698 453 KB  
     
   c

2. **发言者 2**（回复第 1 条）：Nice Viet ist zu besuch.

3. **发言者 3**（回复第 1 条）：Was für Golden Beans? Die heißen Golden Boys\! :beanwat:

4. **发言者 4**（回复第 1 条）：Ich zeck mich einmal hier mit diesem Thread dazu: Schickt uns eure Spofity-, Twitch- 某社区-Wrappeds usw. \| Einstimmung auf die GAME AWARDS 2026  
     
   Ich/wir schauen aber morgen in beide Threads rein natürlich:\)

5. **发言者 1**（回复第 1 条）：Ich hoffe ihr habt alle schön ausgeschlafen, denn heute ist RBTV bis tief in die Nacht live.  
     
   Haut hier ruhig im Laufe des Abends eure Gaming-Highlights 2026 raus. Gut, und Anton wird natürlich im oben verlinkten Thread euer YT/Spotify-Alter schätzen :kappa:

6. **发言者 2**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   euer YT/Spotify-Alter schätzen :kappa:  
     
   Hui das wird ne gaudi.

7. **发言者 5**（回复第 1 条）：Ist die komische Recap-Nummer getrennt und davor?

8. **发言者 4**（回复第 7 条）：Du meinst, wenn wir in die Wrappeds reinschauen? Ja, das hat nix mit den GAME AWARDS zu tun. Wir haben nach den GOLDEN BEANS und vor den GAME AWARDS etwas Zeit. Die wollen wir nutzen, um mit euch in Chat und Forum zu sprechen:\) Das ist alles - muss niemand mitmachen, der nicht mag

9. **发言者 1**（回复第 7 条）：20:00 - 23:00 Uhr Verleihung der Golden Beans  
     
   23:00 - 01:30 Uhr Überbrückung  bis zu den Game Awards \(Talk, mit der Community quatschen &amp; Co\)  
     
   01:30 - 05:00 Uhr The Game Awards Reaction

10. **发言者 5**（回复第 1 条）：Vielen Dank für die Antworten und ich wünsche allen eine güldene :sparkles: Zeit\!

11. **发言者 6**（回复第 9 条）：\[图片省略\] 发言者 1:  
     
   - 05:00 Uhr The Game Awards Reaction  
     
   Uhh nice, Live-Bohnen zum Morgenkaffee :beancomfy:

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Jade – your team's rules and plans in every coding-agent session

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to Automatically Unblur the Japanese Sentence  
     
   \[图片省略\]image1031×505 26.9 KB  
     
   This is what it looks like after I answer the question - how do I unblur the Japanese without hovering over it? What settings do I mess with?

2. **发言者 2**（回复第 1 条）：Under settings → general -&gt;content display.  
     
   Hide Japanese set to NO  
     
   I think that should do it.  
     
   \[图片省略\]image804×435 28.1 KB

3. **发言者 1**（回复第 2 条）：Thank you, this worked perfectly\! Very much appreciated\!

### 讨论 39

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

4. **发言者 1**（引用未收录发言）：Thank you, 发言者 3\!

5. **发言者 2**（回复第 3 条）：Its a a great choice, the detail really sets it off.  
     
   Cheering you on \(and available for rants of frustration if you need to vent\).

6. **发言者 3**（回复第 1 条）：The markers look more like this:  
     
   \[图片省略\]IMG\_21201920×1630 185 KB  
     
   Placing them either side of the raglan k3, slip 3, k3.  
     
   Do you just have those 4 makers and a BOR marker? Are there other markers placed after the German short rows?

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：↙\(\`ヮ´ \)↗生日被送了这个，好爽，也是现场学会怎么绑领带了

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cuber collector: showcase  
     
   My name is BORIS and im making a game called “CUBER COLLECTOR”  
     
   The game is about like collecting money, buying new cubers that give you money to buy new cubers and yea, thats for now ALL. I will make when i add more cubers designs like randomized cubers, dont call the game gambling ofc its not :smiley:  
     
   HOW TO PLAY:  
     
   when u start the game a cuber is arleady in ur platform and u gotta wait till u get 15 Coins so u can buy a new Cuber and yea for now there is only 1 cuber called - PROTOTYPE - and yea thats for now all :expressionless:

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Coil on plug on carburetor engine  
     
   Hi Greetings,  
     
   Im new to electronic. Just a mechanic.  
     
   For now i want to build coil on plug on carburetor engine.  
     
   I bought adruino uno R3 with some other components to use.  
     
   My plan i want to use cam sensor that more efficient because that one already use DC.  
     
   So that cam sensor will read the wheel position \(hall effect sensor\). Then the signal will be 0-5v.  
     
   Btw i can't connect cam sensor to trigger the coil pack directly because, coil plugs need square wave signal \(0-5v\)  
     
   Btw forget the dwell angle retard advance for now  
     
   Simplified,  
     
   Cam sensor on 5v -&gt;adruino uno r3 -&gt;clean square wave \(0-5v\) to coil plug.  
     
   If 1 sensor  
     
   = 90° firing interval on crank wheel.  
     
   If 2 sensor  
     
   =180° only trigger using waste-spark ignition.  
     
   Please help me with pin on this precious board. And pin for hall sensor, and what type hall sensor i need to use \(part number/code\).  
     
   Thanks in advance

2. **发言者 2**（回复第 1 条）：What's a "coil on plug on carburettor engine"? And DC? Direct Current?  
     
   Is this basically electronic ignition or something else?

3. **发言者 3**（回复第 1 条）：The cam sensor is only intended to show what part of the firing cycle you are on and may not give the precision you want compared to a crank sensor  
     
   There are lots of ignition projects around have a google , all use crank position sensors

4. **发言者 1**（引用未收录发言）：thx, i will study from the article. but first, i need to figure out how to make square wave 0-5v using hall sensor and trigger.  
     
   idk proper pin and code to install in uno r3.

5. **发言者 1**（回复第 2 条）：trying to make an electronic ignition, because of my car distributor dead and there is no replacement parts

6. **发言者 4**（回复第 1 条）：Could you provide us with your available hardware, and what type of engine?

7. **发言者 1**（回复第 6 条）：hardware  
     
   adruino uno r3  
     
   breadboard  
     
   led  
     
   resistor \(many size ohm\)  
     
   hall sensor to92 3114  
     
   bulk converter  
     
   \(\( maybe i need to buy needed parts\)\)  
     
   use for 4cyc engine

8. **发言者 4**（回复第 7 条）：Thanks for the information, I will try to research some solutions later. I can't at the moment though.

9. **发言者 1**（引用未收录发言）：i still have distributor body with shaft, still can use for read the firing  timing/angle.  
     
   old toyota 3k engine.  
     
   still have parts but i got plan to do swap another engine after this project done. \(4 cyc engine\)

10. **发言者 5**（回复第 1 条）：The first hit on eBay returned an aftermarket replacement for less than $50.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近自己捣鼓了一个面向跑团 DM、奇幻小说作者和世界观设定爱好者的免费浏览器制图工具 \*\*Civika\*\*：\[链接隐去\]  
     
   \#\#\# 为什么不用生成式 AI 做地图？  
   试过用 AI 生图画奇幻地图的朋友应该都有同感：  
   - 地名经常乱码，改一个字就得整张重画；  
   - 跑团常用的六角格（Hex）和比例尺对不齐，没法实际拿来计步探索；  
   - 导出都是栅格图，想进 Illustrator / Figma 二次排版很痛苦。  
     
   \#\#\# Civika 的做法（100% 前端本地计算，免登录、免费）  
   底层做了一套纯确定性的程序化矢量制图引擎，直接在浏览器里算出来：  
   1. \*\*地理与气候联动\*\*：用 Marching Squares 平滑海岸线，结合山脉雨影区、下坡河流和气候带生成大陆、群岛或王国疆域；  
   2. \*\*画布直接可编辑\*\*：点一下就能改地名、放 18 种桌游地标图章、切 DM 视角 / 玩家白图视角（隐藏剧透标注），而且切换画风或密度不会清空你手工改过的地名；  
   3. \*\*真矢量分层导出\*\*：Canvas 2D 实时预览，导出时把同一套几何数据序列化成分层 \`/\` 的真矢量 \*\*SVG\*\*，也支持 1x–3x 高清 PNG / JPG；  
   4. \*\*跑团专用入口\*\*：顺手拆了两个开箱即用的预设——D&amp;D 区域战役图（ \[链接隐去\] ）和六角格沙盒探索图（ \[链接隐去\] ），支持 \`0101\` 坐标编号、涂色和六角格笔记导出 Markdown。  
     
   全程本地运行，草稿自动存 localStorage，不要求注册登录，导出图片/SVG 个人和商用都免费。  
     
   现在还在早期迭代阶段，最近看访客数据发现大家调参数很积极，但实际点编辑和导出的比例偏低。欢迎各位 网友体验拍砖，不管是算法效果、画风还是交互按钮哪里别扭，都非常想听听大家的真实建议！

2. **发言者 2**：非常酷，但是

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：God Mode at the Border: Compromising Global Passport, Visa, and Immigration Systems

2. **发言者 2**（回复第 1 条）：This is James Bond movie level stuff, being able to approve yourself through customs of another country.  I never thought we'd evolve our digital society to represent the movies.

3. **发言者 3**（回复第 1 条）：The copies of passports shown in the post may be expired, but still, damn, that's balls for putting those documents out there uncensored. Don't get famous, I guess?

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Glad to join the 某社区  
     
   Hello everyone, I am glad to join this community and start following the discussions here.  
     
   I have been spending more time lately reading independent forums and community-driven knowledge bases because they tend to preserve much better context than fast-moving social feeds. When you are trying to understand a practical process or learn from other people’s real-world experience, having structured threads and thoughtful follow-up replies makes a huge difference.  
     
   In my day-to-day routine, I enjoy organizing notes on practical tools, workflow improvements, and clear documentation. I also appreciate communities where members take the time to explain why a certain approach worked for them and what edge cases to watch out for along the way.  
     
   Right now I am mostly browsing through existing topics to get a feel for the community norms and see which areas are most active. If there are any pinned guides, introductory threads, or recent discussions you would recommend to a newcomer, please feel free to point me in the right direction.  
     
   Looking forward to learning from everyone and contributing where I can\!

2. **发言者 2**（回复第 1 条）：Welcome to the forum.  It would be good to have an idea of your current hifi system - you can post here and also update your profile.  
     
   A great place to start reading is the FAQ on here.

3. **发言者 3**（回复第 1 条）：System, musical tastes, location?  
     
   Martin

4. **发言者 4**（回复第 1 条）：Welcome\! Prepare to spend a lot of time here :slight\_smile:

5. **发言者 5**（回复第 1 条）：What’s an edge case………..?  
     
   AI invasion…….?

6. **发言者 6**（回复第 1 条）：Is that a bot/AI generated entry?  
     
   Something slightly odd in the language. Maybe a translation?  
     
   Will await details of system etc.  
     
   There’s plenty of ‘head cases’ here but not so sure of ‘edge cases’.  
     
   Apologies to the OP if I have offended.  
     
   Bruce

7. **发言者 4**（回复第 6 条）：Edge case is a term used a lot in IT. It refers to a scenario that is uncommon, but can still occur. I am a software engineer and I spend much of my time on these scenarios.

8. **发言者 6**（回复第 7 条）：Thanks. I am of an age that still considers the term ‘software engineer’ incongruous.  
     
   Bruce

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 「美國」究竟是什麼樣的國家？  
     
   最近生活有很多美國的新聞  
     
   除了華裔廚師梁傑財（Jacky Liang）  
   在地鐵被三名未成年攻擊去世  
   引發常年社會安全恐慌  
     
   黃仁勳 Jensen Huang在美國聽證會被議員砲轟  
   才發現美國議員權力那麼大  
   還可以質詢企業家  
   在台灣根本無法想像  
   立委質詢類似張忠謀的企業家  
     
   但是  
   最近巴菲特Warren Edward Buffett去世  
   把大部分財產捐出去散佈愛  
   帶來善念  
     
   美國明明有很多有錢富豪捐贈帶來善念  
   為何還會有那麼多黑暗暴力？  
     
   美國究竟是夢想的國度？  
   還是貧富差距大的黑暗世界？  
     
   一個影響台灣深遠的國家  
   很難令人摸透~

2. **发言者 2**（回复第 1 条）：種族歧視刻在骨裡的國家

3. **发言者 3**（回复第 1 条）：在台灣會被說把商業機密賣給敵國

4. **发言者 3**（回复第 1 条）：美國目前就是世界的老大 俗話說 權

5. **发言者 3**（回复第 1 条）：力使人腐化 即使有人民監督 還是藏

6. **发言者 3**（回复第 1 条）：了一堆髒東西

7. **发言者 3**（回复第 1 条）：而且諷刺的是 那些被權力腐化的掌

8. **发言者 3**（回复第 1 条）：權者 不覺得自己被腐化了 還覺得他

9. **发言者 3**（回复第 1 条）：們的所作所為是在造福世界

10. **发言者 3**（回复第 1 条）：反而還會使用權利指責那些提出逆耳

11. **发言者 3**（回复第 1 条）：忠言的人是在出賣國家

### 讨论 47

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

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Diagnostic check for post-quantum encryption?  
     
   Discuss  
   Obviously in the news a lot at the moment, but I wondered if it made sense for diagnostics to check for the use of post quantum encryption … esp for https, ssh and any vpn’s.  
     
       
         \[图片省略\]  
     
         Linux Security  
       
     
       
       \[图片省略\]  
     
   Linux Post-Quantum Cryptography - Check SSH, HTTPS and VPNs  
     
     Learn how Linux administrators can verify post-quantum key exchange across SSH, HTTPS, and WireGuard and plan migration  
     
       
     
       
         
         
       
     
       
     
   \(just seen a similar post in French, so sorry for the duplicate .. still, the link above might be of use\)

2. **发言者 2**（回复第 1 条）：I have packaged  pqcheck → GitHub - ericgaspar/pqcheck\_ynh · GitHub  
     
   I have no idea whether it’s worth adding to the catalogue.

<!-- samples:end -->

