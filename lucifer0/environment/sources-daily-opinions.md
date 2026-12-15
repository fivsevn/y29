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

<!-- intake-request:intake-5840ad9db38e40218a7988b0a7e0d8d4 -->
<!-- samples:start -->

采集时间：2026-12-16 01:05:58（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Website written in both server-side and client-side TorqueScript  
     
   Two-part blog series. Part one in URL covers server-side. Part two, client-side, here: \[链接隐去\]

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\]告白氣球女主娜然嫁入香港豪門?憑啥?  
     
   \[链接隐去\]  
     
   告白氣球女主娜然近日嫁入香港豪門霍啟山家  
   成為郭晶晶妯娌  
   \[链接隐去\]  
     
   \[链接隐去\]  
     
   近年作品封神蘇妲己  
     
   梁洛施最終無法成為李嘉誠媳婦  
   \[链接隐去\]  
     
   娜然為何能嫁入霍家

2. **发言者 2**（回复第 1 条）：感覺婚紗不貴耶？？？

3. **发言者 3**（回复第 1 条）：男生也能像唐禹哲一樣入豪門

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any interest in a Gilmore Girls swap?  
     
   Hi Friends\!  
     
   I am getting to the end of a binge watch of Gilmore Girls and thought I would gauge interest to see if anyone would want to join in on a themed swap? This show is constantly playing for me- as soon as it ends, episode one is restarted.  
     
   I would love to receive some Stars Hollow goodies and I would be willing to organize. I would think we would want to start this after the holidays, just to let the craziness die down a bit and maybe have it as a swap with multiple items?  
     
   Let me know\!

2. **发言者 2**（回复第 1 条）：\[某参与者\] - tagging you for this one\!

3. **发言者 3**（回复第 1 条）：Love Gilmore Girls. And yes\!

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Axom BASIC: browser editor with a virtual Uno, BASIC-to-C\+\+ view and upload without the IDE  
     
   Hello. I'm the author of Axom BASIC, a free editor for people who are starting with Arduino. It runs in the browser, with nothing to install.  
     
   How it works: you write the program in simple BASIC, run it step by step on a virtual Uno, and read the C\+\+ translation beside each line. With the board on USB, Detect and Upload send the program to the board from Chrome or Edge, without the IDE.  
     
   It supports the Uno, Nano and Pro Mini \(5 V and 3.3 V\) and the ESP32. The source is not public yet, but the editor is free and needs no account.  
     
   I'd be grateful for tests with real boards and clones. If Detect or Upload fails, please tell me the board, the USB chip and the browser.  
     
   Editor: Axom BASIC · Editor portátil  
     
   A 30-second video of a traffic light: \[链接隐去\]

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Coding agent worm on GitHub  
     
   AI Hulud: A Live Malicious Campaign Targeting AI Agents Is Spreading Through 385 Repositories, Poisoning Configuration Files Agents Load \(the article smells of AI, but the content itself is interesting / scary\).

2. **发言者 2**（回复第 1 条）：So if I understand correctly, it plants files via stolen credentials, these files are read via AI agents, which then run some code.  
     
   But what’s the purpose? What does the code gain the operator? Everything is in a sandbox normally.

3. **发言者 1**（回复第 2 条）：Collect credentials, then inject code into projects → supply chain attack.

4. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Everything is in a sandbox normally.  
     
   AFAIK many AI coding tools allow reading ~/.ssh and ~/.aws to make it “powerful and easy”. E.g. the default sandbox of Kiro Crew allows that.

5. **发言者 4**（回复第 2 条）：Some people don’t sandbox their agents and then you get to steal their ai service credentials.  
     
       
         \[图片省略\]  
     
         Tech blog about the boring stuff. – 18 Nov 26  
       
     
       
       \[图片省略\]  
     
   How I got hacked and now treat local security with more care  
     
     My OpenAI key was stolen from the local machine and I had to harden my local environment.

6. **发言者 5**（回复第 5 条）：Scary. I play a bit with AI \(Mistral, keep it European :wink: \) but it is locked down in its directory.

7. **发言者 5**（回复第 2 条）：Sometimes it is just for fun and reputation. Or a proof of concept and worse things will follow.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[Draft\] How to map: utilities  
     
   Someone was asking for tips on mapping utility poles: Any tips for mapping utility poles in Palmerton, PA? - Communities / United States - 某社区 Forum  
     
   Do I have it right that many wiki pages tell you how to tag things, but don’t necessarily tell you how to find the things that you want to map from overhead imagery and how to position them on the map?  
     
   Feedback welcome.

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Poles tend to be spaced at equal intervals.  
     
   Poles tend to be spaced at equal intervals on level ground.  If the line is going over a significant rise, the spacing will be adjusted to put a pole at the crest of the hill.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Traditional copper / other metal telecom lines are rarely carried together with power lines, as there are risks of damage or error resulting in electrocution; and / or electrical interference.  
     
   This might depend on the region. It’s not uncommon in Ontario. \(With a few metres of vertical separation, but on the same pole.\)

4. **发言者 4**（回复第 3 条）：I would go as far as to say telecommunication lines are typically on power \(distribution\) poles in North America.

5. **发言者 5**（回复第 4 条）：Pre ~mid-80s area of most Australian cities as well.  
     
   Then there can also be telecom cabling from 2-3 different suppliers on the same pole, along with the power cables.

6. **发言者 4**（回复第 1 条）：Usually two here: telephone lines owned by the telephone company, and co-ax lines owned by the cable TV/internet company.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：由于不知道该发在那个串所以扔到综一，请原谅我  
     
   想问问大家有没有什么输入法推荐，现在为了方便输入🐖和其他emoji所以用的是谷歌输入法，但是谷歌输入法的中文字库其实用起来不是很舒服加上他的剪贴板也不太好用；先前国内有名的搜狗、百度输入法都是有一堆莫名其妙的功能。所以问问有没有推荐,最好也能支持🐖

2. **发言者 2**：这个猪是啥意思\( ﾟ∀。\)

3. **发言者 3**：我的输入法是百度米版  
     
   看看能发猪🐖吗  
     
   可以  
     
   我是感觉挺好用的  
     
   表情栏还可以存颜文字我还存了不少  
     
   \(\`ᝫ´ \)

4. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   平时喜欢发emoji，尤其的喜欢这个🐖，但是一般输入法都是🐷，所以方便打🐖就用谷歌输入法了

5. **发言者 4**：在快捷输入里加一组规则如何呢，某社区输入法打出来默认是🐷，添加后可以打出来🐖

6. **发言者 5**：讯飞，还蛮好用，顶部功能键可以调

7. **发言者 6**（回复第 4 条）：\[引用第 4 条\]  
     
   🐖你别说仔细看看还觉得挺可爱的\( ﾟ∀。\)

8. **发言者 7**：🐖百度还行，一样可以设置顶部栏，平时用起来不太容易被其他功能打扰

9. **发言者 8**：某社区输入法吧，我甚至嫌某社区输入法的功能太少了。  
     
   想要功能多一点可以选讯飞的，不过我看讯飞也快完蛋了，以前语音输入大家，现在不如 AI 了。

10. **发言者 9**：水杉

11. **发言者 10**：🐖\(　ﾟ 3ﾟ\)

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Seafile-thumbnail fails after upgrade to v13.0.32-ynh1  
     
   What app is this about, and its version: Seafile 13.0.32~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   After the latest upgrade to Seafile v13.0.32~ynh1 the diagnosis shows this error:  
     
   \[ERROR\] Service seafile-thumbnail is failed :slightly\_frowning\_face:  
     
   You can try to restart the service, and if it doesn’t work, have a look at the service logs in the webadmin \(from the command line, you can do this with ‘yunohost service restart seafile-thumbnail’ and ‘yunohost service log seafile-thumbnail’\).  
     
   When I restart the service, it goes down after a couple of minutes.  
     
   Share relevant logs or error messages  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   hastebin

2. **发言者 2**（回复第 1 条）：Hello,  
     
   Thank you for your report. I can’t reproduce the issue on my instance \(that is on x86-64\).  
     
   Unfortunately I don’t have the full log of the error, could you provide it, because it seem that we have only the end of the stacktrace.  
     
   Thanks

3. **发言者 1**（回复第 1 条）：I tried a force upgrade to the same version, and still fails, same log.

4. **发言者 3**（回复第 1 条）：Logs says that playwright install  needs to be run inside the app env. This can be handled by the upgrade script.

5. **发言者 2**（回复第 1 条）：Hello,  
     
   发言者 1 could you give me the result of this command:  
     
   ls /var/www/seafile/thumbnail-server\_image/opt/  
     
   ?

6. **发言者 1**（回复第 5 条）：$ sudo ls /var/www/seafile/thumbnail-server\_image/opt/  
   ms-playwright  seafile

7. **发言者 2**（回复第 1 条）：Thanks,  
     
   Maybe can you try the fix done by Fix playwright issue by 发言者 2-T · Pull Request \#214 · YunoHost-Apps/seafile\_ynh · GitHub.  
     
   You can upgrade the apps with:  
     
   sudo yunohost app upgrade seafile -u \[链接隐去\]

8. **发言者 1**（回复第 7 条）：Apparently there’re some issues but at least the service has not stopped, here’s the latest log:  
     
   \[链接隐去\]

9. **发言者 2**（回复第 1 条）：Hello,  
     
   Thanks for the feedback. Following your log, if I see the log newer than Dec 13 16:51:45  it seem all good. The previous one seem to be before the fix.

10. **发言者 1**（回复第 9 条）：Ups sorry, you’re right, it seems ok. I got confused with yesterday’s logs :sweat\_smile:  
     
   Thank you\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：:bulb: Gute Idee — Schlechte Idee  
     
   Es ist mal wieder Zeit für…  
     
   Gute Idee… Schlechte Idee\!  
   Die Regeln sind simpel:  
     
   Es wechseln sich immer jeweils eine gute Idee und eine schlechte Idee ab.  
     
   Die Ideen müssen nicht zwangsweise Paare bilden wie bei den Animaniacs oben \(dürfen es aber\) und jeder und jede darf jederzeit eine weitere Idee posten.  
     
   Alles ist erlaubt: Lustig, traurig, albern, ernst, alltäglich, gern auch aus dem eigenen Leben…  
     
   :bulb:  Gute Idee  
     
   Sich im Winter an einem knisternden Kaminfeuer wärmen. :beancomfy: :fire:

2. **发言者 2**（回复第 1 条）：Schlechte Idee  
     
   Sich im Winter in einem knisternden Kaminfeuer wärmen.  :beanderp: :fire:

3. **发言者 3**（回复第 1 条）：:bulb: Gute Idee  
     
   Jetzt dann bei Nerds an Herds einschalten :brillenbohne: :cook:

4. **发言者 4**（回复第 3 条）：Schlechte Idee  
     
   Sahne so lange schlagen, bis sie ungewollt zu Butter wird. :cluelesseddy:  
     
   \(Edit: Kann ja keiner wissen\)

5. **发言者 5**（回复第 1 条）：:bulb: Gute Idee  
     
   Warnschilder beachten\! :warning:

6. **发言者 6**（回复第 5 条）：Schlechte Idee  
     
   Warnschilder klauen\!

7. **发言者 7**（回复第 1 条）：Gute Idee  
     
   Warnschilder verändern und neu aufstellen :beanevil:

8. **发言者 8**（回复第 1 条）：Schlechte Idee  
     
   auf die „Guten Ideen“ von 发言者 7 hören :beansmirk:

9. **发言者 3**（回复第 1 条）：:bulb: Gute Idee  
     
   In einer Kochsendung Salz zur Verfügung stellen :safetyfirst:

10. **发言者 7**（回复第 9 条）：Schlechte Idee  
     
   In einer Kochsendung Salz mit Zucker austauschen

11. **发言者 9**（回复第 1 条）：Gute Idee  
     
   Für die Weihnachtsfeier nächste Woche Wham\! auf die Playlist packen.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Tunerva – a 90s clock radio rebuilt as a web app

2. **发言者 2**（回复第 1 条）：Really nice work, what is your coding setup? Especially for design?

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Anyone Familiar with Jazz Musician John Zorn?  
     
   Anyone familiar with his music? Worth Checking Out? Thanks.

2. **发言者 2**（回复第 1 条）：I think 发言者 7 is a fan with a reasonable amount of his catalogue so maybe able to offer some good opinion/s.

3. **发言者 3**（引用未收录发言）：Loads on Tidal  
     
   Martin

4. **发言者 4**（回复第 3 条）：There is, but I couldn’t find, specifically, the Masada albums, released by DIW, which I why I suggested New Masada, which is available.  
     
   Live in Sevilla, by the original Masada and released on Tzadik, is on Tidal:  
     
       
     
         Music on TIDAL  
       
     
       
       \[图片省略\]  
     
   John Zorn - Masada Live In Sevilla 2000  
     
     Listen to Masada Live In Sevilla 2000 on TIDAL

5. **发言者 5**（回复第 1 条）：\[图片省略\]  
       
     
   I was involved in the making of this doc back in 89, it’s obviously very dated now but it gives a good insight in to the whacky world of John Zorn amongst others, although the quality is poor it’s worth a watch as an insight in to the NYC music scene in the 80’s.

6. **发言者 6**（回复第 5 条）：Zorn is unique composer.  
     
   That is a great documentary about him - showing his sense of humour, his modus operandi at the time, and his huge record collection in his flat.  
     
   Are you able to say what your role was on that film?  
     
   The albums Spillane and The Big Gundown \(and the Painkiller band\) are some of his work I most enjoy - although his output as a musician and composer is huge - see Qobuz.

7. **发言者 7**（引用未收录发言）：You could live your whole life by  John Zorn he covers pretty much every genre.  
     
   A good place to start is the rateyourmusic site which lists 235 albums  
     
   Then you have the Zorn bands Naked City and Painkiller.  
     
   It’s a journey well worth travelling.

8. **发言者 8**（回复第 1 条）：I’m playing Zorn’s Nosferatu \(2012\) at the moment. This is an inventive varied studio album written as accompaniment to a Polish theatre production. Sax, ambient, bells, drums, vibraphone, Tibetan prayer bowls… Fabulous if you watch Murnau’s 1922 Nosferatu or Werner Herzog’s remake.  
     
   \[图片省略\]Nosferatu\_\(John\_Zorn\_album\)316×316 2.28 KB

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hyper Realistic Nebula  
     
   \[图片省略\]Nebula\_Sim-Blender3840×2160 2.92 MB  
     
   VDB based nebula, created using a custom python fluids script/sim. The sims output data was converted to openVDB and then shaded and rendered here in blender.  
     
   \[图片省略\]Untitled-13840×2160 346 KB  
     
   If anyone from \[链接隐去\] sees this, please fix the bug where larger openvdb volumes cause massive lag in blender, unless using cycles only.

2. **发言者 2**（回复第 1 条）：This is absolutely insane\!, Breath taking\! Im interested on learning more about the python fluid sim scripting process and what kind of reference you used and how you actually achieve these beautiful shapes/nebula/gas clouds?

3. **发言者 3**（引用未收录发言）：Wonderful stuff\!\!  
     
   \[图片省略\] 发言者 1:  
     
   some 200\+ layers, painted across 6months in photoshop  
     
   Had a chuckle at that.  
     
   Been sooo many times, ha\!

4. **发言者 4**（回复第 1 条）：this looks mesmerizing\!\!

5. **发言者 1**（引用未收录发言）：Haha, yeah i could have worded that better, i kinda meant the nodes based approach as used in most of the more modern fluid sims/addons.

6. **发言者 5**（回复第 5 条）：Would really love to make me some insane nebs\!\!\!.. Any chance you will be sharing this or even selling an addon? Please say yes…

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\# 国行 Mac 打开苹果智能  
     
   更新到 macOS 27.3 后，系统里出现了「苹果智能」。它自带终端命令 \`fm\`，但国行设备上的模型默认不可用。通过关闭 SIP 并运行 enableMacosAI 脚本可以恢复，想要在 Siri 里用苹果智能还需要非国区账号和英文环境。  
     
   \#\# 起因：\`fm license\` 能过，\`fm models\` 全不可用  
     
   升级完看到苹果智能后，查了下发现它可以在终端里直接用，于是试着运行 \`fm license\` 并同意条款。接着 \`fm models\` 里列出的模型却都不可用——排查下来是国行设备被禁止了。  
     
   \#\# 解决：关 SIP，跑 enableMacosAI 脚本  
     
   发现 \[SkyBlue997/enableMacosAI\]\(\[链接隐去\] 这个仓库给出了解决办法，按它的步骤操作：  
     
   1. 关闭系统完整性保护（SIP）。  
   2. 运行仓库里的脚本。  
   3. 重启，然后下载模型。  
   4. 此时模型已经可用，可以反代出来了。  
     
   &gt; 关闭 SIP 会降低系统安全性，以上仅作个人记录，是否操作请自行评估。  
     
   \#\# 想要 Siri 里的苹果智能  
     
   反代出模型后，如果想在 Siri 里用上苹果智能（Siri AI），还需要满足以下条件：  
     
   - 登录非国区 Apple 账号；  
   - 系统语言改成英文；  
   - 打开 Siri，并把 Siri 的语言也设为英文；  
   - 最后重启。  
     
   \#\# WeiCore：用 OpenAI 格式管理 fm 状态  
     
   顺手用 AI 写了个小工具来管理 \`fm\` 的状态（也就是反代苹果智能的状态），并且兼容 OpenAI 格式，可以直接放进 Bob、Cherry Studio 里使用。  
     
   仓库地址：  
     
    \[链接隐去\]

2. **发言者 2**：太折腾了

3. **发言者 3**：能让 ai 把 Apple Foundation 模型提取出来直接写个工具去跑嘛，这样不就大家都能用了哈哈

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RUSTSEC-2026-0675: ecdsa: P-521 prehash signing reuses the RFC 6979 nonce and discloses the private key

2. **发言者 2**（回复第 1 条）：There's been a big warning on the ecdsa crate for ~4 years:  
   &gt; The ECDSA implementation contained in this crate has never been independently  
   audited for security\!  
   &gt;  
   &gt; ...  
   &gt;  
   &gt; USE AT YOUR OWN RISK\!  
     
   so I don't imagine this would have been picked up in any serious production software.

3. **发言者 3**（回复第 2 条）：Not that I'm encouraging anyone to use anything in particular but that is a super common disclaimer - I'm fairly sure the dalek crates had similar warnings at the time when Signal started using them.   
     
   RustCrypto has a good track record in general and the p256 crate was recently formally verified \(such unfortunate timing tho\)

4. **发言者 4**（回复第 1 条）：I’m confused by this:  
     
   &gt; Consequently, two distinct 66-byte prehashes that agree in their leftmost 521 bits \[…\]  
     
   Is this saying you need to find a SHA-512 hash collision to exploit this? Or does the API accept any bit string and assumes it is a hash output?

5. **发言者 5**（回复第 3 条）：Well, every piece of software is essentially "use at your own risk", for the dalek crates and their usage in Signal, I believe Signal did perform said audit?

6. **发言者 3**（回复第 5 条）：That sounds like a thing they would do\!

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Blue Mandrake Plush  
     
   This is my second crochet project\! I found this quick mandrake project and went for it\! I ran out of the blue I was going to do because I was just using scraps so I just transitioned a couple times to a darker blue.  
     
   \[图片省略\]IMG\_20261208\_2100034491920×2550 1.07 MB

2. **发言者 2**（回复第 1 条）：So darn cute\! And the multiple shades of blue look completely intentional.

3. **发言者 1**（回复第 2 条）：Thank you\!\!

4. **发言者 3**（回复第 1 条）：Really cute\! :heart\_eyes:

5. **发言者 4**（回复第 1 条）：:scissors: :yarn: :heart: :sewing\_needle: :pencil:  Congratulations\!  Your Blue Mandrake Plush is a Featured Project this week\!  :pencil: :sewing\_needle: :heart: :yarn: :scissors:

6. **发言者 5**（回复第 1 条）：Eee\! So cute\! Um…STS?

7. **发言者 6**（回复第 1 条）：adorable\!

8. **发言者 7**（回复第 1 条）：I like the ombre look of it\! Completey adorable\!

9. **发言者 8**（回复第 1 条）：So cute\!

10. **发言者 9**（回复第 1 条）：It’s adorable\!\!\! I love the little leaves on his head.

11. **发言者 10**（回复第 1 条）：I love the feathers and the varigated blue is perfect.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Two Japanese output drills to try after your 某社区 reviews  
     
   Hey everyone\! I help build 发言者 1, and we’ve added two ways to practice using the Japanese you’ve been studying. I’d love to hear how they fit into your routine.  
     
   Kaiwa - What would you say if the udon shop was full?  
     
   You walk into an udon shop with a friend. The server says there are no tables. Do you ask how long the wait is, or see if you can order takeaway?  
     
   Say or type your reply in Japanese and the scene continues based on what you say. If you get stuck, you can ask for a hint. Try “A Table for Two”  
     
   某社区 practice - Say a line from a video you already enjoy  
     
   Paste a Japanese 某社区 link and 发言者 1 turns selected lines into prompts. You get the meaning in English, try saying or typing it in Japanese, and get AI feedback.  
     
   For a quick example, try the 0:14 prompt in Japanese with Shun’s Tokyo vlog. Answer before revealing the Japanese. Then see if you can use the same pattern to talk about somewhere you’ve been. Try the Tokyo video or Bring your own video  
     
   You can try one Kaiwa skit and the video exercise for free without an account. Would love your feedback when you give either one a try.

2. **发言者 2**（回复第 1 条）：Nice\! I tried “A Table for Two”. I told it I was just 1 person ordering and it just went along with it and I got the udon, but I wondered if I was meant to get it for 2 people :thinking:

3. **发言者 3**（回复第 1 条）：I also got the table for two, but then only ordered for myself lewl.  
     
   One think that was off putting is it wouldnt let me type Kanji. Which would have been nice

4. **发言者 4**（回复第 2 条）：The game got confused because you didn’t order the 大盛り人参

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：An alternative to GCam for those who shoot in DNG: Unspektrawesome  
     
   \[链接隐去\]  
       
     
       
         
     \[图片省略\]  
     
     GitHub - JohnTheFarm3r/Unspektrawesome: A RAW camera for Android that develops every frame...  
     
       A RAW camera for Android that develops every frame like film, live in the viewfinder.  
     
       
     
       
         
         
       
     
       
     
   It allows you to capture a very clean and flexible multi-shot DNG \(up to 30 frames\).  
     
   Supports 12-bit DCG

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：首先我知道这只是个带logo的深色衣服晾在外面  
     
   其次你们根本不知道半夜看恐怖视频的时候这衣服被风吹得缓缓转过来，余光幻视成一个巨大的黑色人脸从门角探出窥视自己这种事情有多恐怖  
     
   我要回家\( ;ﾟдﾟ\)我不睡了\( ;´д\`\)

2. **发言者 2**：是啊一看到就想起曼联现在倒数第一，确实很恐怖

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

5. **发言者 4**（回复第 1 条）：C'est les vendeurs de D6 qui vont être contents :grin: . Que de bons moments passés avec l'édition Descartes, c'est l'avantage de la viellerie, on a connu tant de chose que des humains plus jeunes ne pourraient pas croire :sweat\_smile:  
     
   Merci pour le partage, je vais me replonger là-dedans avec grand plaisir \!

6. **发言者 5**（回复第 5 条）：Ahah, trop bien.  
     
   Du coup j'ai ressorti mes vieux livres.  
     
   \[图片省略\]IMG\_9754925×689 286 KB  
     
   \[图片省略\]IMG\_97571012×348 172 KB  
     
   \[图片省略\]IMG\_97581024×768 363 KB  
     
   \[图片省略\]IMG\_9759576×768 179 KB  
     
   \[图片省略\]IMG\_97561008×333 145 KB  
     
   \[图片省略\]IMG\_9755576×768 223 KB

7. **发言者 1**（回复第 1 条）：Aaaah "Chasse à l'homme sur Tatooine" et "La bataille du Soleil d'Or", que de souvenirs \! :heart:

8. **发言者 6**（回复第 7 条）：Oui \! :heart\_eyes:

9. **发言者 7**（回复第 6 条）：oh putain les souvenirs,j'ai la seconde edition \!

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Blockwatch – Deterministic checks for rules you put in AGENTS.md

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Remote control for NAC252  
     
   Hello,  
     
   Is there any way to use the remote control shown in the picture with a NAC252? At the moment, only the volume control works; I cannot select inputs with it.  
     
   Thank you for your help.  
     
   \[图片省略\]IMG\_73751920×1440 199 KB

2. **发言者 2**（回复第 1 条）：The remote was supplied with the long discontinued 1st gen streamers. If you use one of those, it could control input selection as well as volume on your preamp using system automation.  
     
   If you have a 2nd gen streamer you could do the same thing with its remote, although the old remote you have is much nicer to use.

3. **发言者 1**（回复第 1 条）：Thanks for the replies. I also use a Narcom 5 remote, but I wanted to use the one shown in the picture as a second remote.  
     
   Alright, if it can’t be used for the 252, then it’s going back into the basement…

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：比如 PC 端：有 qoder、workbuddy、codex、claue、antigravity   
   但是手机终端，目前有什么好用的 智能体呢 ？可以方便的操作 App ;

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RFD 801 Technical Review at Oxide

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Example Sentences suddenly massive difficulty spike in some lessons  
     
   Hi,  
     
   it’s the second time I am encountering a lesson where the example sentences are suddenly much harder than all before using super specific grammar and words \(sometimes N1/2 Grammar/words\) making it necessary to look up a lot of words before even figuring out if I understood the grammar point.  
     
   Currently encountering this at N4 Lesson 9 about 化する. Had this at once lesson before at some point where I had to study almost 30 words from higher levels to even grasp what’s going on.  
     
   Is that how it should be or are these really irregularities which might need fixing?

2. **发言者 2**（回复第 1 条）：I think you shouldn’t really worry too much about it.  If the sentence is way above your difficulty level, then simply use the hint system to get the translation and arrive at the answer.  Eventually  it becomes a pleasant discovery when the sentence comes up again in review and you find yourself at a point where you can actually understand the sentence.

3. **发言者 3**（回复第 1 条）：I also find some of the sentences unnecessarily difficult and complex. It’s not a huge problem, but since my brain tends to learn well when it can retain example sentences, it’s not optimal either. I realize that getting used to difficult sentences has some advantages too, but I’d appreciate to have more of the easier to remember sentences in the mix, if possible.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
   競爭是無所不在的。  
   長得好看，身材好、有錢，就是打炮三件套。  
     
   跟婚姻一點關係都沒有。  
     
   也就是說，你不需要婚姻，就一堆人能跟你打炮。  
     
   你在自身條件不足的情況下，就只能變成愛愛乞丐。  
     
   跟你老婆什麼情況根本沒差。  
     
   沒女朋友的時候，沒炮打的時候，就打手槍啊，現在AI劇身材都超好。  
   表情又很邪淫，真人又比不上。  
     
   真正男人的挑戰，就是要怎麼擁有打炮三件套。  
     
   既然在婚姻中沒炮打，就要準備自己不足的地方。  
     
   沒炮打，很正常，有炮打，也很正常。  
     
   你有沒有想過，萬一離婚還沒炮打的狀況呢？  
     
   還有，萬一你真的三件套都強無敵，還沒炮打，那你真的不會想離婚嗎？  
     
   答案早在你心中，每個人都清清楚楚。  
     
   騙自己是最沒用的方法，怪別人永遠最輕鬆。  
     
   去健身房練身體啦，到底懂不懂健身房的含金量啊？  
     
   \[引用未收录发言\]  
   : 是否同意記者抄文：NO  
   : 請問一下板上各位大大  
   : 現在遇到的狀況是  
   : 老婆生完小孩後  
   : 性事頻率減少很多  
   : 有時候問她都說太累了、不想之類的  
   : 但其實家事也是分工  
   : 她的工時也比我的短  
   : 目前大概2個月至3個月1次  
   : 幾乎變成一季一次了  
   : 我也沒有勉強她  
   : 因為勉強也沒有意思  
   : 也是回覆好 那我們早點休息  
   : 只是覺得 雖然是老夫老妻  
   : 偶爾的性愛也可以維持感情溫度  
   : 如果以 交往10年  
   : 結婚約3年  
   : 有一個2歲寶寶  
   : 這樣的頻率正常嗎？

2. **发言者 2**（回复第 1 条）：我覺得身材好改體力好更貼切XD

3. **发言者 2**（回复第 1 条）：像我現在是就算沒老婆也找的到炮打 但體力是硬傷 每

4. **发言者 2**（回复第 1 条）：天睡不飽還怎麼想打砲

5. **发言者 3**（回复第 1 条）：其實是5件套，潘驢鄧小閒，古人早有總結

6. **发言者 4**（回复第 1 条）：五件套湊齊大概PR99.99，人類都要絕種了

7. **发言者 5**（回复第 1 条）：打炮應該跟婚姻分開看，結婚離婚牽扯周遭範圍廣

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：MCP2515 on Sparkfun Turbo  
     
   Hello,  
     
   I am attempting to use the Sparkfun CAN shield \(DEV-13262\) with a Redboard Turbo \(DEV-18158\). I've had terrible luck with finding MCP2515 libraries that work with the SAMD21 micro out of the box. Anyone have any good suggestions?  
     
   Best Regards,  
     
   发言者 1

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：darktable windows insider program 12/13/26  
     
   Here’s the link to the latest weekly build of darktable 5.7, \[链接隐去\]  The list of latest changes is at Comparing e577330ea3…932be3daa0 darktable-org/darktable · GitHub

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Translations running off the page  
     
   Just saw this happening on this thread, with this post as a good example: Automatischer Abgleich der Öffnungszeiten der Standorte der Universitätsbibliothek Bamberg - \#22 by Universitätsbibliothek\_Bamberg  
     
   Original German text shows as:  
     
   \[图片省略\]Library German1062×387 40.8 KB  
     
   but when I use the translator it then changes to:  
     
   \[图片省略\]image1361×482 38.7 KB  
     
   which runs across over off the side of the page, making it much harder to read.  
     
   I assume this is a quirk of the translator, but would be nice if it could be fixed\!  
     
   Thanks

2. **发言者 2**（回复第 1 条）：That just looks like a Discourse bug - long “code” lines are truncated with a scroll bar, but translated ones don’t get that.  Perhaps mention at \[链接隐去\]

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Perhaps mention at \[链接隐去\]  
     
   Was that aimed at me, Andy, or one of the mods, who will actually know what they’re talking about\! :laughing:

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：自带的摇杆确实好玩，但是感觉最近越来越力不从心了\(;´Д\`\)

2. **发言者 2**：z1u阳痿了\( ﾉд\`ﾟ\);´д\`\) ´\_ゝ\`\)

3. **发言者 3**：歌以咏志！\( \*・ω・\)✄╰ひ╯

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Warum wird alles Mittwoch Abends hochgeladen?  
     
   Beim Blick auf den Uploadplan wünsche ich mir gerne etwas mehr Aufteilung auf die anderen Tage, im speziellen hier bezogen auf die Talkformate.  
     
   Nächsten Mittwoch sollten innerhalb einer Stunde Nerd Quiz, Kino Plus Sonderfolge und der Gametalk hochgeladen werden. Wäre doch schön wenn hier ein paar Formate mehr Spotlight an einem Montag oder Dienstag Abend \(wie früher Gametalk\) bekommen würden. So hat man als Konsument eventuell auch mehr Zeit mehreres anzuschauen. Mittwoch Abend bin ich beispielsweise gut bedient mit dem Angebot aber Montag Abend wär so ein Format doch auch schön.  
     
   Liebe Grüße,

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Dez – AI multimedia studio in a plain text editor  
     
   Hi HN\!Thought I'd share an open source project I've been working on with you\!Dez lets you avoid vendor lock-in, it has support for over 3000\+ models across various routers and providers.It's a fully sandboxed AI agent in a plain text editor that ships with all the tools you need to create amazing AI videos, music, and more.You can also just use it as a text editor to chat with AI, whether it's AI you're running locally or via a provider.Today's release adds a whole lot of polish:\[链接隐去\] me know what you think\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Radiators &amp; placement  
     
   New house, so am still setting up.  What’s the wisdom on how far electronics should be from something like this radiator?  The one that happens to conveniently be exactly where I’d like to put the electronics.  
     
   \[图片省略\]IMG\_3356ZHjNnG1920×1440 432 KB  
     
   Fraim to the side could work, but then I have an unsightly situation right in my field of vision.

2. **发言者 2**（回复第 1 条）：You need to put the problem in perspective.  
     
   Move the radiator… :wink:

3. **发言者 3**（回复第 1 条）：Like 发言者 9  
     
   Said above plus if you get a leak or faulty valve the whole system will have to be moved for access.  
     
   I’d never stack my gear in front of a heat source. :-1:

4. **发言者 4**（引用未收录发言）：Highly magnetic too. Could affect components and turntable bias perhaps.

5. **发言者 5**（回复第 1 条）：If I were you I would move the radiator, bearing in mind you could get a different shape one if space is limited elsewhere in the room. Not expensive in hifi terms.

6. **发言者 6**（回复第 1 条）：I believe radiators were placed in the coldest part of the room .. usually under the windows  
     
   You could potentially end up with a room that is cold at one end and hot at the other  
     
   Worth thinking about before you commit to moving rads \( or mybe get underfloor heating :slight\_smile: \)

7. **发言者 7**（回复第 1 条）：The trouble with moving the rad is that it’s a case of pulling up the floor or running ugly pipes. If the speakers can’t go on a different wall, I’d leave the hifi in the corner, get a nice little table to go between the speakers and break up the view of the rad, and either get shorter curtains or a Roman blind that fits into the recess. No way do you want floor length curtains in front of a rad.

8. **发言者 8**（回复第 1 条）：The biggest issue I see with the current arrangement is that when you are listening to music you will be staring at a radiator rather than looking out through that lovely window. There are decent looking covers/slim cabinets that will hide a radiator without affecting the heating too much. That would would probably help with the visuals. An example:  
     
   \[图片省略\]images 2479×640 29.6 KB

9. **发言者 9**（回复第 6 条）：\[图片省略\] 发言者 6:  
     
   I believe radiators were placed in the coldest part of the room .. usually under the windows  
     
   That’s right. If placed on the wall opposite a window then it can cause a draft of cool air to waft along the floor. I know - I’ve had it\!

10. **发言者 10**（回复第 8 条）：That’s a nice looking rad cover\!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Regret\! My new pet  
     
   \[图片省略\]WhatsApp Image 2026-12-15 at 11.45.14 AM1600×1378 96.4 KB  
     
   Made this out of boredom.  
     
       
       \[图片省略\]  
       
     
       
       \[图片省略\]  
       
     
       
       \[图片省略\]  
       
     
   Some behind the scenes  
     
       
       \[图片省略\]  
       
     
   I animated this using a cloth sim \+ hooks

2. **发言者 2**（回复第 1 条）：it gets \[slowly or not\] under your skin, really good \[appropriately repulsive\] job\!  
     
   happy \[regretless\] :blender\_logo\_64\_png:ing\!

3. **发言者 3**（回复第 1 条）：How do I delete someone else’s renders :sob:  
     
   Good work but that 3rd video is NASTY

4. **发言者 1**（回复第 3 条）：Hahahaha.   Next video will be family friendly :\)\)

5. **发言者 4**（回复第 1 条）：She grows on you really quickly\!

6. **发言者 5**（回复第 1 条）：dud .. what are you doing ?  
     
   you should make a movie ?

7. **发言者 6**（回复第 1 条）：This is so awesomely horrifying\! I love it\! :heart\_eyes:

8. **发言者 7**（回复第 1 条）：Awesome\! So reallistic i thinked it was real :rofl:  
     
   Happy :blender\_logo\_64\_png: ing\!  
     
   Cheers  
     
   Couto

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 计划更换邮箱，网页端登录后，发了几次验证码都收不到。  
     
   后来尝试先在 App 手机端登录，然后再获取验证码，就收到了。  
     
   收不到验证码的朋友可以试试。

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I Already Had OpenSSH

2. **发言者 2**（回复第 1 条）：&gt; My browser doesn't need to learn anything about Unix sockets  
     
   This is off of the OpenSSH topic, but I have always thought it sad that no browser I am aware of support HTTP over Unix sockets. It seems to me that it could be a pretty powerful technique if any did.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Christmas Wreaths and Swags  
     
   A few years ago we made ourselves a Christmas tree out of old pallet wood and decoupage. I love it, but I miss the evergreen smell. In an effort to be \(as my daughter put it\) “aggressively jolly” and bring some of that pine smell into the house, I decided that wreaths and swags were a necessity. I took the family on a walk through a local park, where we collected numerous fallen evergreen branches. I may have attended the local Christmas parade carrying an evergreen branch large enough to resemble a small tree. At home, I made a circle base out of armature wire, and wired or tied the boughs together to make wreaths. I just tied cedar boughs at about 6 inch intervals with red ribbon to make the swags. Mission accomplished, evergreen smell and jolly decorations.  
     
   \[图片省略\]IMG\_20261202\_104457939\_HDR1920×2560 1.46 MB  
     
   \[图片省略\]IMG\_20261202\_104429224\_HDR1920×2560 1.54 MB  
     
   \[图片省略\]IMG\_20261202\_104445415\_HDR1920×2560 1.22 MB  
     
   \[图片省略\]IMG\_20261213\_134640135\_HDR1920×1440 534 KB

2. **发言者 2**（回复第 1 条）：I love that evergreen smell\!\! I say jingle aaaaallll the way, my friend\!

3. **发言者 3**（回复第 1 条）：They look so festive and perfect. Great job\!

4. **发言者 4**（回复第 1 条）：Evergreen scented candles are a must in my house this time of year. I am not a fan of the upkeep of a natural tree, but how did I forget the wonders that a real wreath can bring? Has completely slipped my mind for years\! I think I need to start the hunt for one around my area this week. I really enjoy the one with the pinecones\!

5. **发言者 1**（回复第 1 条）：发言者 2 发言者 3 发言者 4 Thank you\!  
     
   I like the pinecone one too, one of the fallen branches that we found helpfully had them attached.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：JLPT July 2027  
     
   \[图片省略\]images369×160 1.96 KB  
     
   Let’s continue the tradition and start this new thread already\! Now that the December 2026 test is behind us, share your goals or study plan for the July 2027 test in this topic - or connect with other learners with questions about the JLPT in general.  
     
   N5  
     
   N4  
     
   N3  
     
   N2  
     
   N1  
     
   0  
   voters

2. **发言者 2**（回复第 1 条）：I thought I was going crazy having this thread open on the side while doing chores and seeing pictures appearing and being updated lol

3. **发言者 1**（回复第 2 条）：I’m still getting used to the new forum and all the new features, lol.

4. **发言者 3**（回复第 1 条）：Another post that was not created by あるウサギさん、大歓迎\! As a tradition, I will start the count down: ONLY 206 days left\!

5. **发言者 4**（回复第 1 条）：My progress is kind of all  over the place but if I’d to say I’m somewhere between N4-N3 as of now. Gave N5 in December and maybe got 1-2 wrong overall. It might be a bit too early for N3 so planning to give N4.

6. **发言者 5**（回复第 1 条）：\[某参与者\] 先輩 is loosing their touch :pensive\_face:

7. **发言者 5**（回复第 1 条）：Not sure what I’ll do yet, based on N3 results I might try for N2. But Paris in the summer scares me and there is a very real possibility that I’ll be in Japan next July so we’ll see. Definitely registering for next December N2 though.

8. **发言者 1**（回复第 1 条）：I am planning to take the N2 in July, but not with the goal of reaching a passing mark since I have only just finished N3. I still want to do the test in July, and use it as a real-life practice to prepare for the N2 in December 2027 with the goal of passing it then.

9. **发言者 6**（回复第 1 条）：We’re basically at the same spot.  N2 in December is what I’m aiming for.  The 2027 July exam will depend on how I do in this December’s N3 exam - either I retake the N3, or take a potshot at N2 if I feel up to snuff.

10. **发言者 7**（回复第 1 条）：I’m still not sure about whether I’ll sit the July exam. I passed N4 in July this year but I’ll have to see how the next few months go with consistency before I fully commit. It is an excuse to go out for a trip though so maybe that will sway things

11. **发言者 8**（回复第 1 条）：I don’t think I’ll be retaking the test this year. I wasn’t happy with the result last year, but it was technically a pass, and I haven’t improved since.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Conversion of a carbureted 2-stroke engine to fuel injection  
     
   Hi everyone,  
     
   I would like to convert a 50ccm engine into a diy fuel injected version.  
     
   I'm a person who likes the KISS \(Keep It Simple Stupid\) principle so I want to understand what is the most basic TODO list to make this idea turn into reality.  
     
   From my understanding I could in turn do this:  
     
   Gather a pump,injector and throttle body from an already injected similar size 2 stroke engine and of course an arduino \(from your experience what would it be the best version?\) and try to put them and working together and test outside of the engine if the injector can work as I want with the arduino.  
     
   I would need some sensors intake side and on the exhaust side to be able to monitor the working conditions of the engine, and also some rpm reader or to know how distant in grades I am from the TDC.  
     
   Put everything together and tune the engine.  
     
   Did someone of you tried to do this? :slight\_smile:  
     
   I hope to find some good infos on how to proceed step by step  
     
   Much thanks

2. **发言者 2**（回复第 1 条）：Search the forum topics.  
     
   Engines and timing etc. crop up now and again.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I would like to convert a 50ccm engine into a diy fuel injected version.  
     
   Where do you intend to inject the fuel?  The intake manifold or the combustion chamber? Do you intend to have constant fuel pressure or pulse the pressure at the time of injection?

4. **发言者 4**（回复第 1 条）：This topic, although slow and cryptic to start, really got going on the timing of an engine...  
     
       
       \[图片省略\]  
         
         Create code for Arduino General Guidance  
         
     
       
     
       
       What type of the code need for Arduino to turn on one time a day one LED light by using input signal of the sensor which provides digital square wave form ?

5. **发言者 3**（回复第 4 条）：Perhaps a reply to a different thread?

6. **发言者 5**（回复第 1 条）：it's an interesting idea but why would you want that?  
     
   a well carburated carburator is always snappier than an injector, especially in a 50cc. In the meantime it'll be usefull to know what type of engine you have, am6? derbi?

7. **发言者 6**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I'm a person who likes the KISS  
     
   Then forget about this idea.

8. **发言者 1**（回复第 7 条）：you enlightened me, much thanks :handshake:

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to have smooth screen wrapping  
     
   Godot Version  
   4.6  
     
   Question  
   I am trying to have it so when the player goes from one end of the screen, it seamlessly goes to the other side. I am able to do this using wrapf, but my issue is that it is visually apparent when you go to another side instead of it looking seamless.

2. **发言者 2**（回复第 1 条）：Do you mean the background? You can use 2D parallax for that:  
     
       
     
         Godot Engine documentation  
       
     
       
         
     
   2D Parallax  
     
     Introduction: Parallax is an effect used to simulate depth by having textures move at different speeds relative to the camera. Godot provides the Parallax2D node to achieve this effect. It can stil...

3. **发言者 1**（回复第 2 条）：Thanks\! This fixed my issue\!

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：L608 als Trunk / Dorsten / Marl  
     
   VIeleicht hat da jemand mehr Meinung.  
     
   Ich halte das für falsch. Und auch die Nutzung von trunk\_link und primary\_link:  
     
   \[链接隐去\]  
     
   Flo

2. **发言者 1**（引用未收录发言）：Ich hab nur grob die changesets durchgesehen - die von gestern auf heute sind alle eher zweifelhaft. Alles mögliche auf Trunk umgetagged.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：好烦\( ´\_ゝ\`\)一直用的一个五位数软件更新后评论区不能按时间线看评论了，只有精选评论。我的爱好就是看别人发情然后看到底是什么样的片子可以让他发出那种评论。可恶啊

2. **发言者 2**：╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

3. **发言者 1**：每天都会看有什么逆天神人评论。因为别人评论发现新大陆就像赶海捡到宝一样。现在全没了。

4. **发言者 1**：看别人的xp就是我的xp\(;´Д\`\)

5. **发言者 3**：请

6. **发言者 4**：公

7. **发言者 5**：子

8. **发言者 6**：掐

9. **发言者 6**：饼

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ToneField, un instrument virtuel génératif pour Mac et Windows  
     
   Article publié sur :			ToneField, un instrument virtuel génératif pour Mac et Windows - 某社区.fr  
     
   Misant sur une approche minimaliste et une prise en main à la portée des novices de la compo musicale, ToneField est un instrument virtuel génératif pour Mac et Windows. Un chouette outil pour faire des « blips » et des « bloups » sans écrire la moindre note et sans avoir besoin de connaître le solfège. Fan de TonePad Pro…

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: AMDA – Run CUDA Binaries on AMD GPUs Without ROCm \(10 MB, Pure Rust\)

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Neat Petite Speakers- New Stands  
     
   I am thinking of new stands for my speakers as I currently have them mounted on a pair of Atacama Mosecco stands with a top plate cut down to suit the dimensions. As an assist to where to start it would be helpful to me if I knew where to start, what do others use and are they mass loaded or not.  
     
   Thanks for any comments.

2. **发言者 2**（回复第 1 条）：SOLIDSTEEL SS6 for my ATCSCM11  
     
   Friend also swears by them for his AlChris TX1s.  
     
   They’re an incredible stand with genuine performance uplift.  
     
   Worth reading their white paper also.  
     
   \[图片省略\]IMG\_2595816×1000 126 KB

3. **发言者 3**（回复第 1 条）：I found an unlikely bedfellow with the stands designed for the Kef Ls50 metas for the Petites, suited it really well, sonically as well as visually. Had them partially filled with atta bytes.  
     
   \[图片省略\]IMG\_53125712×4284 3.39 MB

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：MNT Research: AI Policy

2. **发言者 2**（回复第 1 条）：Exactly what i expect from an organization that focuses on ethical foss software/hardware. Congrats\!

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Christmas Tree Cookie  
     
   I made this for my friend’s daughter’s 9th bday. The cutters are a pack of 10 different size stars and you cut 2 cookies from each shape. Then assemble the cookie cake from biggest to smallest decorating each level with green frosting. The last two stars are sandwiched together to make the star topper  
     
   \[图片省略\]IMG\_11402142×2856 423 KB

2. **发言者 2**（回复第 1 条）：That’s very clever\!

3. **发言者 3**（回复第 1 条）：Beautiful\!

4. **发言者 4**（回复第 1 条）：It looks great\!

5. **发言者 5**（回复第 1 条）：So cute, and I love the extra cookies that are the ornaments. Rudolph is my favorite. :heart\_eyes:

6. **发言者 6**（回复第 1 条）：This is darling\! The star on top and the ornaments only make it more so.

7. **发言者 7**（回复第 1 条）：My Mom made these when I was a kid. I loved them\!\!\!

8. **发言者 8**（回复第 1 条）：I am so surprised I have never seen something like this before. I love it so much\! I bet it was tasty.

9. **发言者 9**（回复第 1 条）：Super cute\!

10. **发言者 10**（回复第 1 条）：Nice\! My mother has had a similar set for years, but I’m not sure if we ever did the full stack tree with them.  :thinking:

11. **发言者 11**（回复第 1 条）：This looks festive and delicious\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you study 'overloaded' grammar points?  
     
   What I mean with overloaded is a lesson that’s technically about a single grammar point, but then contains multiple variations where practicing one does not help you with the others.  
     
   The easiest example is the ～て grammar point that contains 10 rules \+ 5 exceptions. Just because you know 死\(\)ぬ→ 死んで doesn’t mean you also know 飛ぶ→飛んで. Of course, you get to practice ～て in a million other grammar points, so that might work itself out.  
     
   But other grammar points like 過すぎる also includes how ない will turn into なさすぎる, which is only tested 2/13 sentences so it will be pretty easy to not really learn that.  
     
   How do you practice those kinds of sub grammar points?

2. **发言者 2**（回复第 1 条）：You can use the Cram feature \(From the top menu, Practice → Cram\) to study that single grammar point, and then activate “Complete” mode so that you are exposed to all the example sentences and variations.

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

