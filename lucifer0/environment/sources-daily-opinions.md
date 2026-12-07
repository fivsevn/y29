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

<!-- intake-request:intake-bb783fd2cc0642de8c465d63a67cf44e -->
<!-- samples:start -->

采集时间：2026-12-08 01:03:00（北京时间）

### 讨论 1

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

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

2. **发言者 2**（回复第 1 条）：\[图片省略\]  
     
   tout est positif, ouf\! \(c\) Dupontel

3. **发言者 1**（引用未收录发言）：Vu les notes, je suis vraiment pas surpris d'en avoir oublié l'existence.

4. **发言者 3**（回复第 1 条）：J'avais l'impression de voir un mix entre RDJ et Benedict "Dr Strange" Cumberbatch en voyant Tony Stark dans le trailer : je trouve que les séquences d'action manque d'impact. Vu que c'est EA derrière, ils ont dû récupéré le système de vol de feu Anthem pour ce jeu.

5. **发言者 4**（引用未收录发言）：Ah voila. J'avais vaguement souvenir d'avoir vu ce truc dans un classement négatif \(pire jeux adapté de comics ou un truc comme ça\). Merci.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pattern help wanted  
     
   I’ve seen this skirt on pinterest:  
     
   \[图片省略\]image900×1200 259 KB  
     
   I don’t trust the shop so wouldn’t buy it from there and their sizing is bonkers / not standard  
     
   But does anyone have any ideas or resources as to how to get the layered skirt effect?  
     
   I also wouldn’t want a denim waistband but that could be figured out I’m sure

2. **发言者 2**（回复第 1 条）：Looks like one if those wrap sari skirts\!

3. **发言者 3**（回复第 1 条）：I suspect that image is AI, but…  
     
   I would try combining a skirt like this:  
     
   \[图片省略\]IMG\_21001080×1392 89.1 KB  
     
   Then add an asymmetrical skirt layer over it.

4. **发言者 3**（回复第 3 条）：Ok, “high-low skirt” is getting me search results that are closer to what I was thinking than “asymmetrical skirt.”

5. **发言者 4**（回复第 1 条）：I am also fairly certain that skirt is an AI generated image. Cloth doesn’t lay that way when flat on the ground. I’ve watched a few videos of seamstresses who attempt to actually make AI dresses and apparently the asymmetrical wavy layers are a favorite thing for AI to add to dresses and skirts.

6. **发言者 5**（回复第 1 条）：I immediately thought that this is AI generated. I still really like the design ideas and have an idea how to make it. I guess there is nothing wrong with taking AI images as a source of inspiration.  
     
   I would make a high low skirt for the outer layer and add an asymmetrical wrap skirt underneath.  
     
   I’ll try to find some images over the next few days.

7. **发言者 1**（回复第 1 条）：Unfortunately, the concepts I like tend to be AI drivel. It’s annoying because you have to do so much research to count it out  
     
   There was a dress at the start of this year I liked. Did my research and to be fair no negatives. Didn’t buy at that time, but a couple of weeks later, looked again and a raft of negative posts

8. **发言者 6**（回复第 1 条）：I agree that it may not be an actual photo, \(that’s a lot of drape for something that looks like denim, &amp; the double-sided-ness of the leaf details look off to me\) but this one does look like it could be made… I think handkerchief hems are a good place to start, but honestly I might set up a dress form or something, grab some old sheets, and start draping.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：以前一直很喜欢凌辱系，最近突然get到了骑乘的萌点啊\( ´ρ\`\)想象一个病娇痴女逆强健我也不失为一桩美事，胸应该会随着动作一跳一跳地晃动，好味\( ´ρ\`\)

2. **发言者 2**：\( ´ρ\`\)

3. **发言者 3**："为什么起不来！才第五次吧？"  
     
   打药  
     
   "看吧，起来了，你还是喜欢我的"  
     
   继续打药

4. **发言者 1**：是囚禁强榨更好味还是病弱系被反客为主抱着颠更好味\( ´ρ\`\)

5. **发言者 4**：你在和我做的时候竟然还敢想别的女人？  
     
   捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你捅死你

6. **发言者 5**：\(つд⊂\)刚刚看了个体位，男的这样女的用b去草男的

7. **发言者 6**：\( ´ρ\`\)

8. **发言者 7**：好想被大姐姐坐着榨坐到满胯青紫\( ´ρ\`\)

9. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   这是个什么我看不懂\( ﾟ∀。\)

10. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   这个我或许知道\( ﾟ∀。\)

11. **发言者 8**（回复第 10 条）：\[引用第 10 条\]  
     
   其实还有一张的但是不知道会不会被碎冰冰

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我试了下，跟 fable5.2 有差距，  
   不过跟 opus5.5 差距不大

2. **发言者 2**：别去和 Fable 比啊……比不过的。Gemini 最受欢迎的是这个甜品级的 Neon，满足日常用。

### 讨论 6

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

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：AgX interactive demo  
     
   Troy Sobotka just shared this in a comment:  
     
   \[链接隐去\]  
     
   The discussion thread itself is here:  
     
       
         \[图片省略\]  
     
         GitHub  
       
     
       
       \[图片省略\]  
     
   MissingDeadlines/iolite · Discussions  
     
     Explore the GitHub Discussions forum for MissingDeadlines iolite. Discuss code, ask questions &amp; collaborate with the developer community.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to use overlapping ui with a controller?  
     
   Godot Version  
   4.7.2  
     
   Question  
   I want to use my controller in my game and control the ui, seems easy right? But I ran into an issue really quickly. I normally would make ui in different ordering layers, but the controller tends to select every button on screen instead of the ones that are visible on screen.  
     
   How could i fix this?

2. **发言者 2**（回复第 1 条）：are the UI options/buttons children of any control nodes, or are they separated in any way besides layer ordering?  
     
   have you tried setting up the focus options for each button under the “focus” tooltip?

3. **发言者 1**（回复第 2 条）：They are children of individual control nodes and i was setting the focus via code

4. **发言者 3**（回复第 1 条）：If the automatic focus isn’t working correctly you’ll need to manually assign the different Control.focus\_neighbor\_\* properties to each Control node you need.  
     
   Godot 4.8 implements a new focus strategy that may solve your issue though.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："Lost" - BA25, 10 Cubes  
     
   \[图片省略\]Näyttökuva 2026-12-07 052232886×752 10 KB

### 讨论 10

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

### 讨论 11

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

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: IndexerPro – I got tired of backlinks never getting crawled

2. **发言者 2**（回复第 1 条）：Curious question after briefly looking over the front page; what does this do that's different than the vanilla Google search console?

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lets read the NEWS  
     
   Sup yall,  
     
   I thought it might be fun to discuss News Articles as we work on our way forward of reading\! Since online news sites are easy to access and typically free to read, I thought it might be fun to read and then discuss the implications\(Especially for those of us who live here.\)  
     
   With the introduction of the new forum, we can also keep things in smaller threads, so please feel free to post which ever news stories you are reading with a link so everyone can go to and read\!  
     
   But anyway, I’ll start with this. A topic from Easy NHK about how expensive food has become in Japan.

2. **发言者 1**（回复第 1 条）：One this that always get me when I read about price increases is how they always seem to blame the “filthy 外国人”. Like yea, Tourism COULD raise prices a little bit, but I super duper doubt the increase is causing the constant rising of prices. Greedy companies be greedy and can get away with it.

3. **发言者 2**（回复第 1 条）：in all fairness, they say the hotels have gone up in price due to the many foreign visitors. I’m not reading the sentence as foreign visitors being fault for the rest of what is mentioned in the article.  
     
   That being said, of course NHK Easy is not serious in-depth journalism, and I also dislike the general tendency of foreigner-bashing for pretty much any problem that surfaces

4. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   農林水産省  
     
   Pro tip. There’s only 11 ministries \(省\) in Japan and they’ll pop up in news articles all the time. Might be a good idea to throw them into your flashcard deck if that’s your thing.

5. **发言者 1**（回复第 1 条）：Todays topic is this one\! About this year new fashion words\!  
     
   I think the article is talking about a figure skating couple that people have given the nickname of “りくりゅう”. But it randomly talks about Cyber attacks and Im not quite sure how that is supposed to fit in with everything  else.

6. **发言者 1**（引用未收录发言）：Yea, after reading it again after lunch I kinda saw the jump they made. A sign of the particular downside of the Easy news.  
     
   But man, reading the NEWS news is rough for me. I can kinda understand but it is certainly hitting that vocab/grammar I dont use daily. On top of having A BUNCH of other unknown Vocab. Alas, we chip away.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NixOS is not just a distro — it's a manifesto

2. **发言者 2**（回复第 1 条）：What is the significance of whether it is a manifesto or not? I haven't seem people determine that other people's work is a manifesto before.  
     
   I've seen it used to describe an emotional document that calls for an ambitious change. But in this case, the paper was written years ago and it is academic and not emotional.

3. **发言者 1**（回复第 2 条）：I meant “manifesto” metaphorically, referring to the shift in how we think about operating systems, not the paper itself.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Superuniti Display-issues \(not the usual ones\)  
     
   First a short video:  
     
               
                 
                 \[图片省略\]  
                 Google Photos  
                 
                 
                 New video · Wednesday, Sep 9 🎬  
                   
                     
                     \[图片省略\]  
                       
                     
                   
     
                 
               
     
   As you can see, the display doesn’t show the change of volume as it should.  
     
   Just a fraction of a second.  
     
   The other issue is that I cannot switch the display off. Yes, I was in the settings and everything is fine. It just doesn’t react. It’s always on, I tried everything.  
     
   Strange…

2. **发言者 2**（回复第 1 条）：Did you try turning the power off the SuperUniti completely, wait a minute or so and then turn it on again?

3. **发言者 1**（回复第 2 条）：Thank you for your reply.  
     
   I tried everything, I upgraded to the actual software, I even tried a new display.  
     
   Nothing…

4. **发言者 2**（回复第 3 条）：Ok so you also tried a factory reset? And if you changed the display, did you update the firmware? You should be on 4.9.00.

5. **发言者 1**（回复第 4 条）：Yes and yes.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Realy slow compiling in 2.3.11 build  
     
   using IDE 2.3.11 and it's takes  forever to compile.  anyone else have this problem?

2. **发言者 1**（回复第 1 条）：P.S. using esp32s3

3. **发言者 2**（回复第 1 条）：Using what compilation switches? Which options? Providing all relevant details will speed diagnosing any issues.

4. **发言者 1**（回复第 3 条）：do you mean in the tools menu?

5. **发言者 1**（引用未收录发言）：it seems when the ide updated it started slowing but don't know if that's the issue.  
     
   is there any way to download an earlier version, not 1.xxx

6. **发言者 3**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   it seems when the ide updated it started slowing  
     
   What was updated? The IDE or the ESP32 board package?  
     
   For either of those, from which version to which version.  
     
   \[图片省略\] 发言者 1:  
     
   is there any way to download an earlier version,  
     
   See Releases · arduino/arduino-ide · GitHub.

7. **发言者 1**（引用未收录发言）：only 2.3.11 installed

8. **发言者 1**（回复第 6 条）：But both the board and ide update.  don't know from what version.  Didn't realize i needed to know.  learning that on a big project DON'T CHANGR ANYTHING

9. **发言者 1**（回复第 1 条）：i also have 12675 lines of code with very little comments  
     
   is it just all the includes, esp32S, and size of firmware?

10. **发言者 1**（回复第 9 条）：Sketch uses 1694414 bytes \(50%\) of program storage space. Maximum is 3342336 bytes.  
     
   Global variables use 122140 bytes \(37%\) of dynamic memory, leaving 205540 bytes for local variables. Maximum is 327680 bytes.

11. **发言者 1**（引用未收录发言）：it's faster the second time around for small changes, but the big changes are 10 to 20 minutes

### 讨论 17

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

### 讨论 18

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

### 讨论 19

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

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：北京下雪了，我现在我的面前有一片白花花的雪，有肥哥想往上写点字吗

2. **发言者 2**：“北京欢迎你”

3. **发言者 3**：“广东欢迎你”

4. **发言者 4**：24cm

5. **发言者 5**：114514

6. **发言者 6**：2027.6.15 北京下雪了\(\`ゥ´ \)

7. **发言者 7**：2027 8\[5,10\]月2\[1,31\]日   
     
   北京下雪啦

8. **发言者 8**：北京下雷了

9. **发言者 9**：我在某社区很想你

10. **发言者 10**：2027 4\[1,12\]月31\[1,31\]日   
     
   北京下雪啦

11. **发言者 11**：2026.12.7  
     
   成都下雪了\(\*ﾟ∀ﾟ\*\)

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：M4 max mbp 本地部署，给孩子当聊天 AI，输出中掺杂大约 20%英文，孩子听不懂。  
   huggingface 上也有同样的反馈。  
   之前使用的是 Qwen2.8 27B 没有这个问题。

2. **发言者 2**：我用了两天，没发生这个问题。部署的是 Qwen4-35B-A3B-FP8

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Canon T7 double zoom kit: which lens do you actually leave on the camera?  
     
   I’m about to pick up a T7 with the two-lens kit \(18-55 and 75-300\) as my first DSLR. Most of my shooting would be walking around town and short day hikes, plus some backyard bird shots. What nags at me is whether the long lens is worth carrying at all, since changing lenses outdoors with no clean surface to set things down sounds like a hassle. I also wonder if the second lens is optically decent enough to bother with, or whether I’d be better off spending that money on a single walkaround zoom instead. For anyone who has used this kit, how often does the 75-300 actually come out of the bag, and is the pair workable as a first setup?

2. **发言者 2**（回复第 1 条）：The Canon 75-300 is an awful lens. I’d recommend skipping the two-lens kit and getting an alternative telephoto.  
     
   Changing lenses on the go isn’t an issue for me, but I have larger hands.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   If I ever go back to Africa for another safari I would definitely consider the Sigma 150-600 lens.  
     
   The Sigma is a terrific lens for the price and it was a great match with my T7i and 7D2, but focus pulsing was a real problem on my R7. You might want to consider the Canon EF 100-400L instead, which doesnt have the pulsing issue and can also be had at a good price on the used market

4. **发言者 4**（回复第 3 条）：what do you mean by focus pulsing? The canon 100-400 would have enough extra reach to appeal to me.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25-01 Greenhouse - Photorealism  
     
   \[图片省略\]BA25\_01\_Greenhouse\_21536×1152 1.52 MB  
     
   My attempt at photorealism\! It’s been a while and there are definitely mistakes but there also has to be a point where I stop and say, this is good enough.  
     
   I grew up around greenhouses, and I wanted to try and capture the humidity they get during the afternoon sun. Would love to come back to this and add details and volumetrics sometime. Credit to polyhaven for the HDRI and Ridderhof @ pixabay for the beautiful Monstera leaf image.

2. **发言者 2**（回复第 1 条）：Looks good, you can definitely feel the warmth\! Nice work\!

3. **发言者 1**（回复第 2 条）：Thank you\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
   是否同意記者抄文：NO  
     
   請問一下板上各位大大  
     
   現在遇到的狀況是  
     
   老婆生完小孩後  
     
   性事頻率減少很多  
     
   有時候問她都說太累了、不想之類的  
     
   但其實家事也是分工  
     
   她的工時也比我的短  
     
   目前大概2個月至3個月1次  
     
   幾乎變成一季一次了  
     
   我也沒有勉強她  
     
   因為勉強也沒有意思  
     
   也是回覆好 那我們早點休息  
     
   只是覺得 雖然是老夫老妻  
     
   偶爾的性愛也可以維持感情溫度  
     
   如果以 交往10年  
     
   結婚約3年  
     
   有一個2歲寶寶  
     
   這樣的頻率正常嗎？

2. **发言者 2**（回复第 1 条）：這不是很自然嗎？主戰力要轉移到子代（基因載具）上

3. **发言者 2**（回复第 1 条）：了 ，公螳螂的意義生物課本都印了。

4. **发言者 3**（回复第 1 条）：如果希望婚姻繼續長久，建議找一天雙方暫時放下遠離

5. **发言者 3**（回复第 1 条）：寶寶的環境，然後一邊吃吃喝喝休息一邊慢慢談談，互

6. **发言者 3**（回复第 1 条）：相坦承需求，尊重對方的回答~共勉之

7. **发言者 4**（回复第 1 条）：小孩多大？

8. **发言者 5**（回复第 1 条）：你應該多結幾次多生幾次就知道正不正常啊...zzz...

9. **发言者 6**（回复第 1 条）：說真的 家事就算有分工 工時短 也不代表體力對等

10. **发言者 6**（回复第 1 条）：譬如顧孩子 甚至夜奶 其實是比洗衣洗碗還要累的

11. **发言者 6**（回复第 1 条）：在你"不能理解"伴侶的疲憊時 一定有你做不夠之處

### 讨论 25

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

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hammerspoon2: macOS Desktop Automation for Programmers

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How I Found an RCE on \[链接隐去\]

2. **发言者 2**（回复第 1 条）：One more bug and it would be cheaper for Google to hire him. ;\)

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Naim logo does not light up  
     
   Hello all  
     
   I just encounter The Naim logo does not light up on my Nait XS-2 unit, this is my first time i had since my first purchased new back in 2006  
     
   Does anybody knows why this happened and what is the solution to make this logo light up again?  
     
   Please help with this case, any idea will much appreciate  
     
   Best Regards  
     
   Adi

2. **发言者 2**（回复第 1 条）：Hi Adi, does the remote sensor still work \(it’s part of the logo\)?  
     
   Replacement is fairly straightforward and is something that a dealer should be able to supply and do for you.  Just be sure that they wear an ESD strap as the display board has chips on it.

3. **发言者 3**（回复第 2 条）：One of those IYKYK. You really are a font of incredibly useful information, Richard.

4. **发言者 2**（引用未收录发言）：Could be worth the dealer just checking the connection for the logo, but otherwise, a replacement is probably a good idea.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Kreuzung lässt sich nicht bearbeiten \(Abbiegebeschränkungen\)  
     
   Gestern habe ich mehrfach versucht eine Kreuzung anzupassen, die Abbiegebeschränkungen sind hier nicht korrekt eingetragen.  
     
   Unter Windows 10, Windows 11 und Firefox, Brave kann ich die Kreuzung nicht bearbeiten. Es erscheint in der Browser Konsole immer die Fehlermeldung:  
     
   \[图片省略\]  
     
   Gab es Änderungen im iD Editor? Hat noch jemand das Problem beim Bearbeiten einer Kreuzung?  
     
   \[图片省略\]grafik1319×640 231 KB

2. **发言者 2**（回复第 1 条）：Hallo,  
     
   sind hier Relationen gemappt die nicht komplett geladen wurden? Dann musst du zuerst alle Relationsteile runterladen, dann sollte es gehen  
     
   Grüße

3. **发言者 3**（回复第 2 条）：Trotzdem sieht mir die Fehlermeldung schon sehr nach Software-Bug aus.

4. **发言者 1**（回复第 1 条）：Die Relationen sind alle geladen. Es geht um die Kreuzung \(Lüdeweg → Breinermoorer Str.\).  
     
   Es sieht mir auch nach einem Fehler im iD Editor aus. Die JavaScript Fehlermeldung erscheint erst, wenn ich etwas ändern möchte.

5. **发言者 2**（回复第 4 条）：Hi,  
     
   ja das geht nicht.  
     
   Ich habe dann die Breinermoorer Straße kurz vor dem Kreuzungspunkt mit der Leerer Straße einfach mal aufgeteilt dann geht es. Den Schnittpunkt kannst du ja dann auf die Ampel schieben.  
     
   Komisch, jetzt gehts wieder nicht???

6. **发言者 1**（回复第 5 条）：Andere Kreuzungen kann ich btw. wie gewohnt anpassen. Nur diese Kreuzung macht mir Probleme.

7. **发言者 2**（回复第 1 条）：Ja, bei mir auch so.  
     
   Man kann obwohl alle Relationen geladen sind auch die Leerer Straße nicht auftrennen, erst wenn man alle Relationen löscht geht das, die Abbiegung aber trotzdem nicht?

8. **发言者 4**（回复第 7 条）：Hi, bei 4 Relationen an der Kreuzung fehlte ‘via’ → ergänzt.  
     
   Die 2 “only\_straight\_on” passten für mich zum Luftbild und dem Tagging “turn:lanes=left;through” → geändert auf “no\_right\_turn”

9. **发言者 2**（回复第 8 条）：Hi,  
     
   jetzt kann ich die Abbiegebeschränkungen auch bearbeiten. Sowie ich das jetzt verstehe hat das fehlende ‘via’ ID ausgebremst\!?

10. **发言者 5**（回复第 9 条）：\[图片省略\] 发言者 2:  
     
   Hi,  
     
   jetzt kann ich die Kreuzung auch bearbeiten.  
     
   Na wenn ihr dort gerade aufräumt, dann kann die eine TR, die auf sich selber zeigt, auch noch weg:  
     
   \[链接隐去\]

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help me please\!I need help\!  
     
   I'm having a problem troubleshooting this code.Pls see if you can find the problem.BTW:Im a newbie.:\(  
     
   void setup\(\) \{  
     
   Serial.begin\(9600\); //Baud rate: 9600  
     
   \}  
     
   void loop\(\) \{  
     
   int sensorValue = analogRead\(A1\);// read the input on analog pin 0:  
     
   float voltage = sensorValue \* \(5.0 / 1024.0\); // Convert the analog reading \(which goes from 0 - 1023\) to a voltage \(0 - 5V\):  
     
   Serial.println\(voltage\); // print out the value you read:  
     
   delay\(500\);  
     
   \}

2. **发言者 2**（回复第 1 条）：Hello  
     
   Your topic has been moved; please do not post in "Uncategorized".  
     
   Please read How to get the best out of this forum \(again?\).  
     
   The link contains information how to post code using code tags when posting code

3. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I'm having a problem troubleshooting this code  
     
   It might help if you provide details about the problem you are experiencing.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   \(A1\);// read the input on analog pin 0:  
     
   So which pin are you using A1 or A0.

5. **发言者 4**（回复第 1 条）：Which arduino are you using?

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting while a ham cooks in the slow cooker — practical timing questions?  
     
   I’ve been knitting more at home lately and want to try the slow cooker ham with honey dijon glaze from this recipe for a weekend meal. The ham I have is a fully cooked spiral-cut one, maybe 7 pounds, and the slow cooker is a 6-quart. Between errands and knitting time, I’d rather not hover over it.  
     
   I’m unsure about liq\[联系标识隐去\] the ham already cooked and the glaze going on later, should there be water or broth in the bottom, or does the ham give off enough? I also don’t know if the glaze should go on at the start or brushed near the end so the honey doesn’t burn or water out.  
     
   Here’s the recipe I’m considering: Slow Cooker Crockpot Ham with Honey Dijon Glaze. How long and on what setting would you cook a ham this size so it’s warm but not dry, and when do you brush on the glaze?

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   \[引用未收录发言\]  
   : 常常在一些類似靠北婚姻的社團，甚至是小女網紅，  
   : 看到有些太太抱怨類似這樣的事情：  
   : 先生下班後坐在沙發上滑手機，小孩不管不顧，好像還在過單身的生活一樣。  
   : 就是類似這樣的抱怨  
   : 其實我都會在底下問她們一句話，但從沒有看過一個人敢正面回答的。  
   : 請問您婚前的擇偶條件是什麼：  
   : 身高，體重，五官，工作收入，興趣合不合，談話是否幽默等等，  
   : 請問你有把當一個好爸爸好丈夫的必要條件納進去嗎？  
   : 當一個男人把技能點數全點在你說的那些之後，他還有多少點數可以繼續點在當一個好丈  
   : 夫與好爸爸身上？  
   : 如果有這種男人，應該也輪不到你撿吧  
     
   有沒有根據這邊不先評價  
     
   但只是看「擇偶條件」這一部分而已的話，這本應是在追求時就要有顧慮了的，不然談何  
   拍拖、結婚？  
     
   而且「好爸爸」的前提也是要有養孩子了，才能評估；如果沒有達成這個條件，爭吵這類  
   假設性疑問到底有何用？  
     
   反正這都是要自行考量是否照單全收的事  
     
   從男方的角度來看，或許因為工作疲累等事而不能在平日分身，但至少該在周末有一點抽  
   空來陪伴，這樣才是上上之策啊！  
     
   能不能「撿」到，終究是要看人家有無真心誠意才是...

2. **发言者 2**（回复第 1 条）：性別對調,老公也可以整天抱怨老婆連

3. **发言者 2**（回复第 1 条）：家事/照顧小孩/性事/賺錢都做不好

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hand painted Ornaments- Holiday Make-Off 2026  
     
   Here’s my entry for the holiday make off challenge for 2026. These are wooden hand painted Ornaments I made with metallic acrylic paints I bought from Michael’s craft store a few days ago. To make for a swap I am doing on swap bot.  
     
   \[图片省略\]20261204\_0717271920×2560 853 KB

2. **发言者 2**（回复第 1 条）：Cute, I like the dapper penguin. :purple\_heart:

3. **发言者 3**（回复第 1 条）：Cute. My favorite is the snowman\!

4. **发言者 4**（回复第 1 条）：Cute penquin\!

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：社保全额缴纳，但是公司降薪 2k，不同意就调岗待岗

2. **发言者 2**：没有大礼包选项吗？

3. **发言者 3**：想不想领礼包，不同意就协商拿礼包或者劳动仲裁。还想长期干就同意，都可以，看你选择。

4. **发言者 4**：年初降 30%的飘过，苟着

5. **发言者 5**：丧失喜办，不同意，拿 N\+1

6. **发言者 6**：那你现在 base 还有多少？太低就走，还能忍忍就继续忍着

7. **发言者 7**：至少有个还有个工作

8. **发言者 8**：现在这环境，还是苟着吧

9. **发言者 9**：差不多， 相当于你承担了公司的全额社保的成本。  可以对比一下市面上的岗位，降薪后如果差不多持平说明市面上你再找也是这个价， 如果低了很多 就可以不同意 N\+1 了

10. **发言者 10**：真不是个好消息啊。。。。

11. **发言者 11**：社保全额缴纳，但是公司降薪 2k 实际算下来是不是没有降多少?

### 讨论 35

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

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which branch to use when creating a pull request.  
     
   I was able to solve some problems with tethering with Canon camera’s. One of the problems is that the camera reports “Busy” as soon as you press the physical trigger button. This issue was introduced by a change in libgphoto2 version 2.5.31 for Canon camera’s that disabled the mode-dial.  
     
   I am willing to create a pull request for a fix so that tethering can be used on Canon camera’s by using the physical trigger button. But I am unsure which branch to use for a pull request.  
     
   BTW I am using 5.6.2 on OS-X Golden Gate.

2. **发言者 1**（回复第 1 条）：The problem has been reported by others as well, see for example: Can Not connect tethering EOS R6 Mark II

3. **发言者 2**（回复第 1 条）：Welcome to the forum\! PR against master.

4. **发言者 1**（回复第 3 条）：Will do.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[v4.8\] - Can both Windows 11 and macOS platforms be exported under Linux Godot Engine?  
     
   Godot Version  
   v4.8.rc2.official \[5ba7e0ac4\] - CachyOS KDE Plasma x86\_64 mini PC  
     
   Question  
   Can both Windows 11 and macOS platforms be exported under Linux Godot Engine?  
     
   Preparing 2 Godot games for Valve’s Steam, we wish to support Windows 11. macOS, &amp; Linux.  
     
   Let me know, thanks\!  
     
   发言者 1

2. **发言者 2**（回复第 1 条）：Windows yes, MacOS no, you need a Mac system to be able to build for it.  
     
   Furthermore, you need to pay for an Apple Developer Account if you want to distribute your game and have it not instantly be blocked by Gatekeeper on Mac.

3. **发言者 3**（回复第 1 条）：You can export from Linux, building is also possible with cross compilation  
     
   Exporting for macOS — Godot Engine \(stable\) documentation in English  
     
   Compiling for macOS — Godot Engine \(stable\) documentation in English

4. **发言者 2**（回复第 3 条）：Huh, I guess my knowledge was outdated, since last I checked \(probably a while ago\), you needed a mac system to export to one.

5. **发言者 3**（回复第 1 条）：It’s been possible since at least 4.0 as far as I know

6. **发言者 2**（回复第 5 条）：So I used a very outdated excuse to get one of my employers to buy me a macbook air. Whoops.

7. **发言者 3**（回复第 6 条）：As a Godot maintainer I give you my absolution for this  
     
   :rofl:

8. **发言者 4**（回复第 1 条）：I thought Apple became soo friendly and chill…but nope, you still need a Mac to export for IOS.  
     
   Apple thinks restricting much as possible is called security.  
     
   Atleast we got mac export though.

9. **发言者 5**（回复第 1 条）：Yes. I am running a Linux Mint 22.3 setup and export to Windows and MacOs fine. But on MacOs, if you don’t have a registered Apple developer account, your game will hit the GateKeeper. For that, your users must give execution permission to your game by using xattr -dr com.apple.quarantine "path/to/your/\[链接隐去\] in terminal.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Doctor Wiley's New Hat \(Bad Box Art Mega Man\)  
     
   \[图片省略\]The Pose1920×1080 412 KB  
     
       
     
   \*\*\*::GRAPHIC CONTENT WARNING::  
   Some gore, language, and adult themes.\*\*\*  
     
       
       \[图片省略\]  
       
     
   Bit of an animation/foley test–Tried uploading the short, even compressed it went over upload budget, but saw that 某社区 links to final animation were common practice. DEFINITELY NOT TECHNICALLY SERIOUS, but the only animations I’ve done up until this point were like 20 seconds long. Also used grease pencil in an actual application  
     
   Mega Man model download \(Sketchfab\)

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[公告\] 十二月份置底閒聊區  
     
   此篇為2026年最後一月份的置底閒聊區  
     
   歡迎大家聊天\(懷念以前熱絡的時光ＸＤ\)  
     
   請遵守聊天禮儀，勿使用敏感字詞  
     
   反串仍需拿捏份際，感謝大家\!！

2. **发言者 2**（回复第 1 条）：頭香

3. **发言者 3**（回复第 1 条）：耳香

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: When did 某社区's local AI community become AI-generated?  
     
   The last couple of days i have started noticing 某社区 videos about local AI that are completely AI-generated but appear like they are not. A guy with a clearly swedish accent talking about how he quit his job to work fulltime with AI. Another guy comparing Qwen 4 35B with Claude Opus and many many more.In the beginning i though i was going crazy, but there are SO many of these videos. I dont have a problem with AI-generated videoes if they are labelled as such. But purposefully deceiving your audience seems gross to me.Would you have spotted that any of these 某社区 videoes were AI generated?\[链接隐去\]  
   \[链接隐去\]  
   \[链接隐去\]  
   \[链接隐去\]

2. **发言者 1**（回复第 1 条）：Its not only 某社区 videos about local AI by the way. Check this one fx: \[链接隐去\]

### 讨论 41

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

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Tech Stack for My First Book

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim Uniti Atom – Manual firmware recovery  
     
   Hi everyone,  
     
   I am looking for a firmware package for manual recovery of my Naim Uniti Atom.  
     
   I found a post from \[某参与者\] from September 2024, in which he successfully performed a manual firmware update.  
     
   Any assistance would be greatly appreciated.  
     
   Best regards,  
     
   Wojciech, Poland

2. **发言者 2**（回复第 1 条）：Before you do anything, you should contact Naim support for assistance - \[联系方式隐去\]

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How Can a Mobile App Communicate with an Arduino-Based IoT Device?  
     
   I'm interested in understanding how mobile applications can communicate with Arduino-based IoT devices.  
     
   For example, imagine a smart home application where users can control lights, monitor temperature, and receive real-time notifications through their smartphones.  
     
   What would be the best approach to connect an Android or iOS application with an Arduino or ESP32 board?  
     
   Would Bluetooth, Wi-Fi, or MQTT be a better choice for reliable communication?  
     
   Also, what are the important factors developers should consider regarding real-time data updates, connection stability, and security?  
     
   I'd appreciate suggestions from anyone who has worked on similar IoT and mobile app projects.

2. **发言者 2**（回复第 1 条）：I just completed two "security cameras" built from Raspberry Pi 4/camera 3 that publish successfully on the Apple Home app and can be viewed on e.g. Apple TV or streamed over Airplay.  
     
   I'm waiting for a Seeed XIAO ESP32-S3 Sense to arrive to use in a significantly cheaper version.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 眼藥水反而很難受  
     
   \[引用未收录发言\]  
   :     一定會儘快再去找別的眼科醫師弄清楚的  
   :     只是先來這裏發洩一下  
   :     前幾天看診給的眼藥水  
   :     反而讓我每天24小時眼睛痛  
   :     "好視多"副作用是刺激灼熱感  
   :     這是還能用下去嗎?  
   :     人工淚液或許也不適應  
   :     本來是眼睛癢  
   :     以及偶爾異物感去看眼科的  
   :     結果醫生開的眼藥水反而讓我走向不同路線  
   :     疼痛感不大  
   :     但永遠持續著  
     
   我前一陣子也是因為眼睛疑似過敏發癢看眼科，  
     
   也是開"好視多"，症狀跟你說的一樣，而且視力還變模糊。  
     
   不太放心就查了一下網路，查到這則舊聞。  
     
   &lt;溫士頓眼藥水驗出散瞳劑 4.3萬瓶急回收&gt;  2018/9/14 14:50  
   \[链接隐去\]  
   （中央社記者張茗喧台北14日電）用於治療眼瞼炎、結膜炎、角膜炎的處方眼藥水「溫士  
   頓好視多眼用懸浮液1公絲/公撮」，竟驗出含散瞳劑成分，使用後恐出現畏光、視力模糊  
   情形，食藥署今宣布回收4.3萬瓶眼藥水。  
     
   雖然隔了好幾年，生產的批號肯定不一樣，但有這樣的紀錄總是令人不放心，就停用了。  
     
   後來改用藥妝店架上的日牌眼藥水，有點小貴，但就沒有那麼刺激，有比較舒緩。  
     
   後來推測可能跟類固醇有些關係，下次會問問看醫生能否開不含類固醇的藥。  
     
   以上個人經驗，供參考。

2. **发言者 2**（回复第 1 条）：我都唸costco

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：S'mores pie  
     
   Someone gifted us a premade graham cracker crust and some mini marshmallows. I didn’t know what to do with them, but then it hit me. My kids are constantly asking for s’mores, why not make a s’mores pie? I made a vegan chocolate ganache for the filling, poured it in the graham cracker crust, and topped it with mini marshmallows. I was going to toast the marshmallows with our blowtorch, but it doesn’t have any fuel, so I stuck the whole pie under the broiler for a few seconds instead. It toasted the marshmallows perfectly. The pie was delicious, but if I were to make it again I would make half the chocolate filling and I would put either one layer of large marshmallows or a double layer of mini marshmallows on top. I love chocolate , but it overwhelmed the other flavors a bit.  
     
   \[图片省略\]IMG\_20261123\_1602599961920×1440 382 KB  
     
   \[图片省略\]IMG\_20261124\_0905297591920×1440 581 KB  
     
   \[图片省略\]IMG\_20261124\_0905255931920×1440 564 KB

2. **发言者 2**（回复第 1 条）：Looks delicious\!

3. **发言者 1**（回复第 2 条）：It was\! \(Super rich though, needed a small piece\).

4. **发言者 3**（回复第 1 条）：Great idea to use these particular “bonus groceries”\! Sounds delicious as is, but thanks for the modification suggestion.

5. **发言者 4**（回复第 1 条）：My middle son would LOVE this. That guy makes s’mores in the microwave. Ha\! Looks and sounds delicious\!

6. **发言者 5**（回复第 1 条）：OOO, luscious. I am drooling.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：朋友给我买了一个看起来很帅的壁纸刀

2. **发言者 2**：我去 好像跑车

3. **发言者 1**：展开是这样的

4. **发言者 1**：有一股机油的味道\( ﾟ∀。\)7

5. **发言者 3**：求

6. **发言者 4**：美沃奇正确的

7. **发言者 5**：这个牌子好像挺贵的

8. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   车

9. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   八十多，感觉还好\( ﾟ∀。\)7

10. **发言者 7**：求求你不要……

11. **发言者 8**：美沃奇正确的\(　ﾟ 3ﾟ\)  
     
   快进到串里各种帅气小刀

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[灑花\] 發票中獎領錢啦  
     
   早上9:00去超商列印出來  
   698元到手  
     
   \[链接隐去\]  
     
   你們去領中獎發票的獎金了嗎  
   真的是小雀幸  
     
   算了  
   反正我說這一期大家幾乎都有中  
   很多人不信  
     
   發票有中獎的  
   可以去超商領錢了

2. **发言者 2**（回复第 1 条）：沒中啦

3. **发言者 3**（回复第 1 条）：恭喜

4. **发言者 4**（回复第 1 条）：本來App通知沒中，推完文就被通知未

5. **发言者 4**（回复第 1 条）：歸戶的中200

6. **发言者 5**（回复第 1 条）：辦中獎發票直接匯入指定帳號 連印都

7. **发言者 5**（回复第 1 条）：不用印

8. **发言者 6**（回复第 1 条）：發票中獎真的有種小確幸

9. **发言者 6**（回复第 1 条）：金額多少不是重點

10. **发言者 6**（回复第 1 条）：重點在於突然賺到的感覺

11. **发言者 7**（回复第 1 条）：發票領現金比較有感覺

<!-- samples:end -->

