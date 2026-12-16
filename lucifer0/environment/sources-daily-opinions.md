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

采集时间：2026-12-16 19:30:16（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：dark table vi.po  
     
   Hello darktable team,  
     
   Thank you for your incredible work on developing and maintaining darktable. It is a powerful, open-source RAW workflow application that is gaining growing interest among photographers in Vietnam.  
     
   I would like to propose adding Vietnamese \(vi\) language support to the user interface. Because darktable contains many specialized photography and color-grading terms, having an official Vietnamese translation would make the software much more accessible to Vietnamese users and help expand the local community.  
     
   Could you please let me know how we can initiate the Vietnamese translation process \(e.g., setting up the .po template or translation workflow\)? I would also be happy to help with testing or contributing to the translation if needed.  
     
   Thank you for considering this request\!

2. **发言者 2**（回复第 1 条）：Oh, my bad :rofl:  
     
   Well, the docs need a translation to go along with it :smiley:

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 女孩整體比台男更有愛國意識  
     
   我觀察這次的選舉  
   洋流大多數都是女性，年輕到中年的居多  
   年輕的男生卻只有一半，中年才偏多  
     
   484證明了現代女生天生比男生更懂得獨立思考

2. **发言者 2**（回复第 1 条）：484在臭女生的智商普遍……

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I need help with x and y axis again  
     
   Godot Version  
   godot 3.6  
     
   Question  
   I need help with X and Y axis in my 2d Godot game for the godot wild jam.  
     
   The food keeps flying out of the window everytime i run it and i need help preventing this from happening  
     
   extends KinematicBody2D  
     
   var min\_x = 0  
   var max\_x = 800  
     
   var min\_y = 0  
   var max\_y = 600  
     
   var xpos = 0  
   var ypos = 0  
     
   var position2 = Vector2\(xpos, ypos\)  
     
   func \_physics\_process\(delta\):  
   	modify\_tfoodpos\(delta\) \# &lt;= Here  
     
   func modify\_tfoodpos\(delta\): \# &lt;= And here  
   	randomize\(\)  
   	  
   	xpos = rand\_range\(min\_x, max\_x\)  
   	ypos = rand\_range\(min\_y, max\_y\)  
   	  
   	position2 = Vector2\(xpos, ypos\)  
   	  
   	position.x \+= xpos \* delta  
   	position.y -= ypos \* delta

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NAC332 remote control  
     
   A NAC332 arrived to replace a NAC202 with HiCap. The power amp is  a NAP250 NC. This is a clear step forward. The  ZigBee RF remote  is very convenient in our room where the hifi is hidden from the listener view. This remote has a volume display that was IMHO lacking from the Narcom. I regret however that this display is not well synchronized  with the  NAC332 volume display \(and to the actuel volume\), namely each time I press the plus button on the remote, the NAC332 volume display show this increase, but the remote volume display remains unchanged. It takes several volume step increases to see a couple more led to light up on the remote. I was told this is not a problem of my remote, and that to have a nicer remote control I would have to use the Focal NAIM app that requires a compatible streamer.

2. **发言者 2**（回复第 1 条）：发言者 1 I’ve just tried it with mine and it’s the same which I’ve noticed before. It’s seems to jump 3 dots at once on the remote after 3 or 4 volume adjustments on the 332.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ﾟ∀。\)说实话不知道会不会碎饼  
     
   之前充的pixivcoban点数快过期了我打算抓紧订几个fanbox  
     
   \( ﾟ∀。\)有没有肥哥有想看的画师fanbox  
     
   虽然不保证但我可能会挑两三个打包发eh

2. **发言者 2**：不 不会碎冰冰吧（）

3. **发言者 3**：肥肥们快跑，红名来钓鱼执法了\( \`д´\)  
     
   \[h\]你这样只会害肥哥们的饼干跟你的饼干一起被碎掉\[/h\]

4. **发言者 4**：你知道的，我最喜欢MildT了，肥哥帮我支持一下\(つд⊂\)

5. **发言者 1**：单纯发画师名字应该没事吧\( ﾟ∀。\)红名别杀我

6. **发言者 5**：カオミンplz\(ﾟ3ﾟ\)

7. **发言者 6**：这不是求车吗？  
     
   fest

8. **发言者 6**（回复第 7 条）：\[引用第 7 条\]  
     
   顺便来个感想

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ToneField, un instrument virtuel génératif pour Mac et Windows  
     
   Article publié sur :			ToneField, un instrument virtuel génératif pour Mac et Windows - 某社区.fr  
     
   Misant sur une approche minimaliste et une prise en main à la portée des novices de la compo musicale, ToneField est un instrument virtuel génératif pour Mac et Windows. Un chouette outil pour faire des « blips » et des « bloups » sans écrire la moindre note et sans avoir besoin de connaître le solfège. Fan de TonePad Pro…

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 分享婚姻中的鬼故事  
     
   \[引用未收录发言\]  
   : 先祝您手續順利  
   : 可以順利和平的分開  
   : —  
   : 看完文章其實有一種奇怪違和的感覺  
   : 為什麼先生會不想離？  
   : 按照版主給的資訊  
   : \*他根本不愛也不關心你這邊確定（無性\+生病事件還有日常相處）  
   : \*看起來也沒有很疼小孩（湯姆熊事件直接丟包）  
   : 對他來說，有什麼理由堅持著不離？按照文章資訊換作任何人都會開開心心的簽字恢復  
   單  
   : 身吧。  
   : 反正本來就不愛，不是剛好擺脫嗎...  
   : 是否是經濟或是什麼其他財產、人生規劃或是其他的考量嗎？還是可以補充更多先生的  
   資  
   : 訊（他的付出、優點和他不願意離的原因），相信他不是一無是處吧？不然怎麼可以撐  
   快  
   : 15年的...  
     
   我是原po，  
   我其實也想知道他不肯離的原因，  
   除了懷二胎那次提過離婚，  
   我從112年開始就提過三次離婚，  
   他都不肯，說他會盡力改，  
   而我選擇給他機會…  
     
   直到今年我清醒了，不想再忍了，  
   我今年跟他談，他還是不願意，  
   我說：那我只能走法律程序了…  
     
   或許這次我有別於以前，  
   真的強硬起來，他有點慌了，  
   他說：他還是愛我的，  
   但他的種種表現看來，  
   他說愛我，我真的是滿頭問號???  
     
   我提供給律師的證據及對話記錄，  
   其實都是我原po文寫的內容，  
   大部分都是不利於他的，  
   而他堅持不肯協議，非要走法院，  
   也是我百思不得其解的地方，  
   可能是想做最後的掙扎？？  
     
   至於先生的優點，  
   我想到的只有每月固定給家用，  
   摩托車有狀況時，會幫忙處理吧！

2. **发言者 2**（回复第 1 条）：趙駙馬也說他沒有要離婚阿

3. **发言者 2**（回复第 1 条）：但他有把愛放在妻子和孩子上嗎?

4. **发言者 2**（回复第 1 条）：男人講什麼不重要,看他行為舉止才準確

5. **发言者 3**（回复第 1 条）：不離婚可以理解呀，離婚對他有什麼好處？如果老婆帶

6. **发言者 3**（回复第 1 条）：走小孩，他要付撫養費，老婆不帶走小孩，他必須自己

7. **发言者 3**（回复第 1 条）：帶。不離婚，小孩有老婆處理，家務也可能是老婆處理

8. **发言者 3**（回复第 1 条）：比較多，那他幹嘛要離？

9. **发言者 1**（回复第 1 条）：同意发言者 3說的，離婚的成本太高了，可能是他

10. **发言者 1**（回复第 1 条）：堅持不想離的原因

11. **发言者 4**（回复第 1 条）：被這種人拖這麼久 辛苦妳了

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：L608 als Trunk / Dorsten / Marl  
     
   VIeleicht hat da jemand mehr Meinung.  
     
   Ich halte das für falsch. Und auch die Nutzung von trunk\_link und primary\_link:  
     
   \[链接隐去\]  
     
   Flo

2. **发言者 1**（引用未收录发言）：Ich hab nur grob die changesets durchgesehen - die von gestern auf heute sind alle eher zweifelhaft. Alles mögliche auf Trunk umgetagged.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fast Software Rendered 3D Graphics in an Interpreted Language

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OPTA watchdog reset expansion modules  
     
   Hi all,  
     
   Has anyone figured out how to reset the expansion output \(AFX00007,AFX00007 etc.\) state to OFF during a watchdog reset? Without cutting the \+24V to the expansion etc.  
     
   It's hard for me to believe this case was not taken in to account when designing the device.  
     
   Apparently Claude finds the function in the Blueprint library:  
     
   Analog expansion: setTimeoutForDefaultValues\(ms\) plus setDefaultPinVoltage\(\) / setDefaultDac\(\) / setDefaultPwm\(\). This is documented in the release notes.  
     
   Digital expansion: DigitalExpansion::setDefault\(controller, device, bitmask, timeout\). The function exists in the library, but what the expansion does when the timeout runs out isn't documented.  
     
   In both cases it's off by default.  
     
   Thanks a lot\!  
     
   Best,  
     
   Jeppe

2. **发言者 1**（引用未收录发言）：Hi 某参与者.  
     
   Thank you very much. This was the exact worst case scenario I wanted to avoid. I will try to implement it in my PLC program and update here if I find anything of interest to the community.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：To Track Study or Not  
     
   Hello\! I’m a bit lost on if I want to continue tracking study or not. I’ve been doing this for a little over a year now, including things like Anki, 某社区, and other various things.  
     
   I’ve seen some definite benefits, like keeping me consistent. It pains me to see a blank space so I’ll do as much as I’m up for on off days. I also like to see what areas I’m lacking time in \(for me, listening and speaking…\), and seeing the days I read/watch something, keeping track of media \(something I did ish with native content anyways\).  
     
   However, for the past couple of months it’s felt more like a chore. I feel like I can’t just enjoy something in Japanese without sitting down and timing it, treating it more like study. Thinking about accurate timing, or what should count towards timed during more passive things, kind of takes a bit of fun out of it.  
     
   What are y’all’s thoughts on tracking long term?  
     
   Edit: I’ve decided to drop tracking for now and see how it goes. 某社区 and Anki already have their own tracking functions so those should suffice. Thank you for the responses\!

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：手里有台闲置的 Mac mini，但是配置稍微低一点  
   M 芯片\+8GB\+256  
   准备租给有需要做开发的朋友  
     
   一般不是干特别重的开发工作的话  
   8GB 内存的 Mac mini 基本够用，有愿意稳定用来做开发的吗？  
     
   8GB 如果不够的话，考虑整台 16GB 的 Mac mini

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Money  
     
   made with krita

2. **发言者 2**（回复第 1 条）：how many euros worth would the banknote be without the bird?  
     
   again, one beautifully executed work piece.  
     
   happy :blender\_logo\_64\_png:ing \[plus bird illustrations for the win\]\!

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Free client-side browser tools for transcribing music

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：An alternative to GCam for those who shoot in DNG: Unspektrawesome  
     
   \[链接隐去\]  
       
     
       
         
     \[图片省略\]  
     
     GitHub - JohnTheFarm3r/Unspektrawesome: A RAW camera for Android that develops every frame...  
     
       A RAW camera for Android that develops every frame like film, live in the viewfinder.  
     
       
     
       
         
         
       
     
       
     
   It allows you to capture a very clean and flexible multi-shot DNG \(up to 30 frames\).  
     
   Supports 12-bit DCG

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Subwoofers with ATC’s  
     
   I have ATC 40A. I want more bass, my experiences with Subs is that they also add a bloom to the sound. Anyway I’ve been considering a few and I think the ATC C1 MK2 would be the best match. I’ve had several REL’s but my feeling is that the ATC will tonally match better. Since I’m in the US no home demo is available. Any thoughts are appreciated.

2. **发言者 2**（回复第 1 条）：I use Rel t5xs with my 20asl no bloom great match, for me anyway. Rel reckoned the S550 either single or pair for your speakers.

3. **发言者 3**（回复第 1 条）：I’ve never heard ATC subs but have had excellent results with a pair of rel s510 subs with 40a’s and 20a’s  
     
   If I was starting from scratch I would explore the ATC subs. Ruled them out initially due to cost and my dealer not stocking at the time.  
     
   My suspicion is they would both be excellent and from my experience a pair works really well\!  
     
   Best of luck with your decision  
     
   Gary

4. **发言者 1**（引用未收录发言）：Seriously? The C4 is $7000. Each  A pair ? Not nearly even close to being in my budget. And 103 db of bass is a lot. Specs don’t tell us something will sound, you know that  
     
   \[图片省略\]IMG\_43381179×2556 300 KB

5. **发言者 4**（回复第 1 条）：Alpha audio in the Netherlands reviewed the C1 before and considered it not a very good match with the 40’s. Too light and there are better REL alternatives for the money.

6. **发言者 5**（引用未收录发言）：The RELs have Left and Right inputs via the high-level connection \(recommended\). Via low-level indeed they only have mono input\(s\), Low Level or LFE.

7. **发言者 1**（回复第 6 条）：Can’t use the high level due to ATC’s active setup

8. **发言者 6**（回复第 1 条）：I have ATC SCM20PSL speakers and an ATC C1 Sub Mk2 in my system, and I think they make a very good combination. The subwoofer doesn’t add any bloom to the sound; it simply fills in the lower frequencies. I previously owned a REL T/9x, but in my personal opinion, the ATC subwoofer is a much better match for ATC speakers.

9. **发言者 1**（回复第 1 条）：发言者 6  Well well well :joy:  某参与者  seems to think C1 wouldn’t play loud enough. I think I’ll call ATC I think they might know a thing or two.

10. **发言者 6**（回复第 9 条）：发言者 1 These are my personal experiences in my own listening room. For me, a subwoofer should add the lower frequencies, not simply be loud \(whatever that means\)

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：老中医的各位，大家好。  
     
   小肥我目前很想看邱炯炯导演的痴。  
     
   但是目前没找到相应的资源，唯一已知的光盘购买渠道也已经没货了，各大购物平台均搜寻无果。  
     
   因此想来求助各位肥哥，不知道各位有没有寻找建议？或者有光盘愿意转卖与我？谢谢各位！

2. **发言者 1**：分享图片

3. **发言者 2**：闲鱼一搜就有啊

4. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   这个一直没回我

5. **发言者 3**：「邱」，复制整段内容，打开最新版「夸克APP」即可获取。  
     
   无需下载在线播放视频，畅享原画5倍速，支持电视投屏。  
     
   /~aef633RJ3m~:/  
     
   链接：\[链接隐去\]  
     
   你看一下这个是不是

6. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   我到家就看！这个电影是有导剪版的，时长是350分钟，请问你这个资源的时长是多久的？

7. **发言者 4**（回复第 6 条）：\[引用第 6 条\]  
     
   在线预览了一下，2小时\+2小时\+1小时

8. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   好的！谢谢！

9. **发言者 5**（回复第 2 条）：\[引用第 2 条\]  
     
   这也太怪了

10. **发言者 6**（回复第 3 条）：\[引用第 3 条\]  
     
   po要光盘的\(　ﾟ 3ﾟ\)

11. **发言者 1**（回复第 10 条）：\[引用第 10 条\]  
     
   是的，我是最想要光盘，因为特别特别喜欢邱炯炯

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[求助\]先生要買車，岳父母要贊助但他拒絕  
     
   先說一下背景，我先生是醫師，收入算穩定，這是他要買的第一台車，預算大概抓 100～  
   120 萬。我本身有駕照但平常不太敢開車，所以這台車基本上就是他自己開、我們家一起  
   用。  
     
   一開始我爸媽看他要買車，主動說要出錢當嫁妝贊助，也請我弟幫忙去詢價、給建議。我  
   爸媽有先講明指定不要紅色\(因為一些信仰因素\)，也不要旅行車；我自己則是比較喜歡某  
   牌的休旅車。  
   但整個過程我先生一直很排斥，覺得他自己出錢就好，不用我爸媽出、也不用聽別人的。  
   他原本喜歡某牌的紅色休旅，因為我爸媽說不要紅色只好作罷；他也比較喜歡某牌的旅行  
   車，但後來我們還是選了我比較喜歡的那款休旅車。  
     
   中間我弟幫我爸媽出主意，包括買什麼款式、配什麼配備、什麼時候買最划算，我弟態度  
   滿強勢的，覺得這是爸媽交代他做的事，所以大家應該要聽他的。結果我先生就很不爽，  
   覺得我們完全不尊重他，這台車明明是他要開的，卻好像什麼都沒決定到。  
     
   後來我先生跟我弟大吵一架，關係鬧得很僵。我弟覺得自己沒做錯什麼，雖然我爸媽有叫  
   我弟要跟我先生道歉，但氣氛還是很差。  
     
   吵架之後，我弟有一些需求，像是請我先生（醫師）幫忙拿藥、想來我們家借宿，或是請  
   他去好市多順便幫忙買東西，我先生全部都拒絕了。  
     
   老實說，我們跟家人的衝突都是從這次吵架之後才開始的。我站在中間滿難做的，一方面  
   覺得我爸媽跟弟弟也是好意想幫忙出錢、出主意，覺得我先生怎麼都不能讓步、硬要跟大  
   家唱反調；但另一方面也知道先生確實是車主跟出錢主力，現在家裡氣氛變這樣，我也不  
   知道該怎麼拿捏，想問問大家的想法跟建議。  
     
   是否同意記者抄文：NO

2. **发言者 2**（回复第 1 条）：請你們家人尊重他本人的想法，就這樣而已

3. **发言者 2**（回复第 1 条）：版上眾多媳婦最討厭的事情之一就是公婆的好意

4. **发言者 2**（回复第 1 条）：比如說夫妻買房，公婆贊助同時發表買房建議

5. **发言者 3**（回复第 1 条）：人家要買車 關妳爸媽弟弟什麼事啊 又不是買不起 湊

6. **发言者 3**（回复第 1 条）：什麼熱鬧

7. **发言者 3**（回复第 1 条）：你爸媽要出錢 買他們自己的 你老公自己出錢想買什麼

8. **发言者 3**（回复第 1 条）：車還要被娘家人干涉很好笑啊

9. **发言者 4**（回复第 1 条）：先生自己全出，其他人閉嘴，結案。

10. **发言者 4**（回复第 1 条）：自己要開的車還為何要迎合別人的喜好？人生有必要這

11. **发言者 4**（回复第 1 条）：麼痛苦嗎…其他人為何要去控制你先生在用的東西。

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Neighbourhood boundaries for the District of North Vancouver  
     
   Hi\! Would anyone be interested in adding neighbourhood outlines across the District of North Vancouver? The District publishes a neighbourhood boundary dataset with separate outlines for each neighbourhood.  
     
   Several Vancouver neighbourhoods already have outlines in OSM, and it would be great to see the same level of detail across the District and the North Shore. Has anyone looked at using this dataset already?

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Even old CPUs are fast. Stop assuming cryptography is expensive

2. **发言者 2**（回复第 1 条）：That's just dismissing a whole range of devices from uicc/smartcard, to IoT, and others. Not everything can handle ML-KEM out-of-the-box. I'm in the telco field and it's a whole conundrum to update sim cards to support PQC \(non-volatile and volatile memory\), and it's going to take a few years.

3. **发言者 3**（回复第 1 条）：Can confirm. I was recently upgrading some ESP32 firmware to handle ML-DSA verification \(for obvious reasons\) and pleasantly surprised to find that the ML-DSA-65 signatures were actually verified 2-3x quicker than ECDSA. The RAM cost for certificates does hurt, though.

### 讨论 22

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

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you study 'overloaded' grammar points?  
     
   What I mean with overloaded is a lesson that’s technically about a single grammar point, but then contains multiple variations where practicing one does not help you with the others.  
     
   The easiest example is the ～て grammar point that contains 10 rules \+ 5 exceptions. Just because you know 死\(\)ぬ→ 死んで doesn’t mean you also know 飛ぶ→飛んで. Of course, you get to practice ～て in a million other grammar points, so that might work itself out.  
     
   But other grammar points like 過すぎる also includes how ない will turn into なさすぎる, which is only tested 2/13 sentences so it will be pretty easy to not really learn that.  
     
   How do you practice those kinds of sub grammar points?

2. **发言者 2**（回复第 1 条）：You can use the Cram feature \(From the top menu, Practice → Cram\) to study that single grammar point, and then activate “Complete” mode so that you are exposed to all the example sentences and variations.

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wood burnt serving board  
     
   I made this for a Christmas gift for our friends  
     
   Took a boring hostess set and zhuzhed it up a lil bit  
     
   \[图片省略\]IMG\_11612016×1512 415 KB  
     
   \[图片省略\]IMG\_11622856×2142 609 KB

2. **发言者 2**（回复第 1 条）：Very fancy\!

3. **发言者 3**（回复第 1 条）：That’s a cool personalization right there\!

4. **发言者 4**（回复第 1 条）：Love the font style, and this will be treasured\!

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有朋友在外面搞了一批 Claude 成品号，然后说卖了一个月没有找到好的渠道，我想问现在 claude 成品普号没人要吗？  
     
   这个生意能做吗？

2. **发言者 2**：我需要。前不久刚被封了

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Celestial Mischief  
     
   A stylized fantasy character inspired with amazing artwork by Marie Magny Circus Magus full of celestial magic, fortune telling and whimsical fantasy aesthetics.  
     
   The project explores a vibrant color palette, playful shapes and rich decorative details, combining magical motifs with a colorful, expressive character design. I focused on creating a cohesive visual identity through contrasting materials, bold colors and ornamental elements while maintaining a playful, approachable silhouette.  
     
   Triangles: 46.2k, Blender 5.1.2, Textured in Substance Painter, background and compositing - Affinity Photo  
     
   \[图片省略\]Art11427×2040 181 KB  
     
   \[图片省略\]Art3840×1201 923 KB  
     
   \[图片省略\]Art2840×1201 910 KB  
     
   Renders on neutral background\[图片省略\]pose14201×2040 422 KB  
     
   A-pose  
     
   \[图片省略\]A-Pose4080×2087 2 MB  
     
   Wireframe  
     
   \[图片省略\]wireframe4080×2225 2.01 MB  
     
   3D models by Dasha Klyusova \(发言者 1\) - Sketchfab

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Proof, a traction page for solo founders from Stripe data

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：CPU load after downloading images  
     
   v0.9.38b2, Ubuntu 26.10  
     
   After downloading, or simply after launching the application, RPD continues to occupy a CPU core.  
     
   \[图片省略\]image2584×587 78.3 KB  
     
   At the command-line, the log shows no activity \(attaching anyway\).  
     
   rpd.log.txt \(16.8 KB\)

2. **发言者 2**（回复第 1 条）：This is off topic: what programm do you use for monitoring. Is this top in a special setup which I do not know or something else?

3. **发言者 1**（回复第 2 条）：top is a basic CPU monitoring tool for the console, routinely installed on all Linux machines.

4. **发言者 3**（回复第 3 条）：Isn’t that htop you are using?  
     
   It isn’t the default top that’s on Linux boxes. Or does Ubuntu link top to htop out-of-the-box?

5. **发言者 1**（回复第 4 条）：I have both. top has been there since ancient times \(it was certainly part of my first Unix/Linux experience during university, so mid 90s\). htop is ‘new’, early 2000s. I’m not sure of top is now installed by default, or if it is just carried over \(I don’t reinstall Linux, just upgrade, so packages are usually kept\).

6. **发言者 3**（回复第 5 条）：Yeah, top has been around for ages, remember it being part of my first Linux box \(Slackware ~1995\).  
     
   The reason I asked about htop is 发言者 2’s question  about what you are using and your answer: What you are showing in your OP isn’t the default top that has been around for ages. Thought I recognised htop, hence my question.  
     
   Anyway, back on topic…

7. **发言者 1**（回复第 6 条）：Ah yes, sorry, I misunderstood. Yes, I used htop. The issue linked above had a comment specifically requesting top, though.

8. **发言者 4**（回复第 1 条）：To further wander along this off-topic-path: I like btop :-D.

9. **发言者 5**（回复第 1 条）：See the GitHub issue for the patch. Let me know if it works out for you.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：草了，我的肛门现在和老蒋一样了  
     
   最近一直隐隐约约痛，总觉得应该没啥事吧，今天洗澡用手机拍了一下，发现自己怎么有两个肛门  
     
   然后才发现其中一个是空洞，里面还有东西堵着\( ・\_ゝ・\)  
     
   用碘伏沾棉签伸出掏，用了十几根，掏了一堆脓血出来，现在什么都掏不出来了，单纯在肉上刮只能刮出普普通通的血

2. **发言者 2**：去医院啊\(\|\|\|ﾟДﾟ\)肛瘘可不是开玩笑的

3. **发言者 3**：e6s肛门受伤事件

4. **发言者 4**：肛瘘，去医院

5. **发言者 5**：吓人

6. **发言者 6**：呕呕呕

7. **发言者 1**：已经紧急挂了明天的号  
     
   \( ;\`д´; \)哎呦我草这和给自己拔牙完全不一样啊，我还以为刮的时候才会痛之后就没那么痛了  
     
   但是能感觉到脓没有了以后空洞里的肉壁开始向内合拢互相摩擦了  
     
   \( ;\`д´; \)甚至我没有动它就开始抽搐了，屁股，我的屁股

8. **发言者 1**：灵机一动，我现在用医用纱布吸饱碘伏塞进空腔里是不是就有缓冲不会那么痛了

9. **发言者 7**：\( ﾟ∀。\)真会给自己上刑啊

10. **发言者 8**（回复第 8 条）：\[引用第 8 条\]  
     
   \( ﾟ∀。\)医用纱布也是粗糙的吧

11. **发言者 9**：小刀拉屁眼了\( ﾟ∀。\)

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Open-source PTv2 route checker/fixer  
     
   Hi\!  
     
   I’ve been building an open-source PTv2 route checker and autofixer for the last 8 years called osmptparser, It is very very fast compared to alternatives and I just recently added support to be used in javascript \(browser\) too. It’s Rust \+ WASM.  
     
   source code here GitHub - cualbondi/osmptparser: Open Street Map Public Transport Parser · GitHub  
     
   You can browse broken public transport relations checked by country at Broken PTv2 relations - Cualbondi  
     
   Feedback on false positives or missing checks is very welcome.

2. **发言者 2**（回复第 1 条）：Please add Indonesia. There are tons of route relations there to maintain, and using Geofabrik Route Inspector is a bit hard :\)

3. **发言者 3**（回复第 1 条）：Having Bulgaria would also be nice. I assume that quite a few of our relations are broken in multiple ways.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I built an alternative DB ranking

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Schickt uns eure Spofity-, Twitch- 某社区-Wrappeds usw. \| Einstimmung auf die GAME AWARDS 2026  
     
   Moin Menschen, morgen steht die alljährliche lange Nacht der GAME-AWARDS an. Im Anschluss an die Verleihung der GOLDEN BEANS 2026 werden ein paar Bohnen \(darunter ich\) von 23 bis ca 1:30 Uhr ein illustres Einstimmen auf eben jene Veranstaltung live im Stream vornehmen. Während wir gerade gegen Ende hin vor allem auf die Show blicken wollen und werden, haben wir zu Beginn Zeit für Fragen, Chatting, Blödelei.  
     
   Und ich dachte, wenn ihr Lust habt, schauen wir in eure Spotify-, 某社区-, Twitch- usw. Wrappeds rein und feiern euch für das, was ihr feiert \(hoffentlich RBTV:D\).  
     
   Also schickt gerne Screenshots in den Thread:\) Vlt macht uns das allen ja Spaß und wir machen es kommendes Jahr nochmal \(vlt auch nicht, mal sehen:D\)  
     
   EDIT: ich weiß, das manche von euch ihre Wrappeds schon anderswo im Forum geposted haben:D teilt ggf einfach den Link hier nochmal pls\!

2. **发言者 2**（回复第 1 条）：Ähm was bedeutet „Wrappeds“?

3. **发言者 3**（回复第 1 条）：\[图片省略\]1009611080×2340 209 KB

4. **发言者 4**（回复第 1 条）：\[图片省略\]  
       某社区 Allgemein Sonstiges  
       
     
       
       \[1000062508\]   
   Das kann irgendwie nicht passen. Ich hab letztens mal geguckt das letzte Gronkh Video auf 某社区 habe ich vor 4 Monaten geguckt. Die andern gucke ich beinahe täglich  
       
     
       
       \[图片省略\]  
       Musik-Streamingdienste \(Spotify etc.\) Musik  
       
     
       
       \[8bf58c68-9\]   
   \[66423e54-5\]   
   \[f55b60df-6\]  
       
     
   \[图片省略\]10000627611044×1856 347 KB

5. **发言者 5**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 476 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]grafik1080×1920 177 KB

7. **发言者 7**（回复第 1 条）：\[图片省略\]  
               
     
   \[图片省略\]image1050×1647 272 KB

8. **发言者 8**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 342 KB

9. **发言者 9**（回复第 1 条）：\[图片省略\]10001560521036×1817 182 KB  
     
   :nun: ups  
     
   Dafür ist mein beliebtester Clip von 发言者 1  
     
   Sieh dir diesen Clip an\! 发言者 1 streamt The Legend of Zelda: Ocarina of Time\! \[链接隐去\]  
     
   Edit:  
     
   Spotify  
     
   \[图片省略\]e68472ce-f1080×1920 154 KB  
     
   \[图片省略\]e707f97f-71080×1920 201 KB  
     
   \[图片省略\]c3ed1ef6-c1080×1920 172 KB

10. **发言者 10**（回复第 1 条）：\[图片省略\]twitch-recap-2026-summary1080×1920 458 KB

11. **发言者 2**（回复第 1 条）：\[图片省略\]2026-12-01 12.35.56750×1333 95.1 KB  
     
   \[图片省略\]twitch\_061226c415×734 93.3 KB  
     
   \[图片省略\]2026-12-01 12.34.06 - Kopie903×1618 225 KB

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：User script to reveal pitch accent during reviews  
     
   I want to check my knowledge of pitch accent during vocab reviews, so I found myself pressing F to bring up the More Info screen during every single review, which got so tedious I decided to automate with Claude.  
     
   Here’s the link:  
     
   \[链接隐去\]  
     
   What it looks like:  
     
   \[图片省略\]image1559×784 123 KB  
     
   Footnote: I know most advice on the internet says it’s bad to focus on memorizing pitch accent, and it’s true that real spoken Japanese doesn’t follow pitch accents in the dictionary 100% of the time, but I still wanted to make this.

### 讨论 35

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

1. **发言者 1**：Applications supposedly not installed, so what works  
     
   What type of hardware are you using: Old laptop or computer  
     
   What YunoHost version are you running: 12.1.44  
     
   How are you able to access your server: The webadmin  
     
   Describe your issue  
   Hello, I have just updated Yunohost. But when I go into applications, it is specified that no application is installed. While I have access to my site hosted with webapps and nextcloud when I type their addresses on the Internet.  
     
   Share relevant logs or error messages  
   \[链接隐去\]  
     
       
         \[图片省略\]  
     
         Nextcloud  
       
     
       
       \[图片省略\]  
     
   webadmin.png  
     
     Nextcloud - a safe home for all your data

2. **发言者 1**（回复第 1 条）：Après la mise à jour d’aujourd’hui des paquets php tout est revenu dans l’ordre.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：注册环境：新注册 Gmail 后秒注册 Claude，新加坡老外安卓手机，图书馆教育网。  
     
   支付环境：我本人实名虚拟卡（美区卡 bin），卡里仅留订阅费用，直接发给老外添加到支付方式，google play 订阅。  
     
   使用环境：新加坡 VPS，反代后 api 登录 claude 官方客户端，手机端放弃使用，Gmail 和 claude 账号全程没有在本机登录过；纯英文对话，opus5.5 extra，一个月全程无 kyc 无风控降智，少数任务触发敏感自动路由到 5.0。  
     
   虽然是新号仅仅一个月，但个人感觉还挺稳，最主要的风控点是注册和支付的环境，不给 claude 任何检测本地环境的机会。反代被封号的风险比直接登录暴露环境相比要低得多。  
     
   有需要的吗？我可以联系老外帮忙订阅。  
     
   \[链接隐去\]  
     
   \[链接隐去\]

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Free 130\+ Blender Matcaps  
     
   \[图片省略\]  
     
         Gumroad  
       
     
       
       \[图片省略\]  
     
   Free 130\+ Blender Matcaps  
     
     This package contains 130\+ high-quality custom matcaps designed for Blender sculpting, modeling, and shading previews. Each matcap is crafted to provide...  
     
       
       Price: USD 0.0  
       
     
       
     
       
         
         
       
     
       
     
   \[链接隐去\]  
     
   \[图片省略\]Folder\_797×765 214 KB

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Adblock Tester

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 家有一億  
     
   \[引用未收录发言\]  
   : 說實話一億真的不算多 尤其如果是不動產 沒賣掉都沒用  
   : 台北市可能你有一棟透天就遠遠超過了  
   : 我記得在大安區看過一間透天要賣開價快四億  
   : 然後如果繼母本來自己就有親生的小孩  
   : 那更沒你的事 一般來說不會領養你  
   : 不然就要等她死了 你親生的爸爸拿到配偶的那一份 然後再等你爸死了分給你  
   : 這效率有點差  
   : 最後你應該是唬爛的 但我認真回答你  
     
   有再多錢都沒用  
     
   老了失智也用不到  
     
   別說找外傭就沒事  
     
   外傭可能看你無子女好欺負虐待你  
     
   騙光你的錢  
     
   如果你又中風失禁  
     
   一億都不夠你拉在地上的尿便  
     
   趁還沒60歲前再爽幾年吧

2. **发言者 1**（回复第 1 条）：對了，台灣平均壽命是78歲

3. **发言者 2**（回复第 1 条）：我爸的外傭還可以啦 可能我釘得很

4. **发言者 2**（回复第 1 条）：緊吧

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stiletto or karmen  
     
   I’m planning to upgrade my lp12, first the bearing and then the plate. I looked at tangerine audio and these are the 2 options. The price gap is huge but i don’t know what are the performances gap. Are there experiences to share?

2. **发言者 2**（回复第 1 条）：Stiletto or Karmen  
     
   Mmm two different products. :thinking:  
     
   Top plate on a Linn plinth or all in Stiletto  
     
   Standard baseboard or Trampolin :exploding\_head:

3. **发言者 1**（回复第 2 条）：Btw I don’t know if karmen is still sold or not

4. **发言者 2**（回复第 3 条）：I don’t know if any of it is still sold or not it’s all went very quiet.  
     
   I’ve always stuck to Linn for the fundamentals of LP12 I think they’ve got the best idea and probable consistency of support. :\+1:

5. **发言者 1**（引用未收录发言）：I m at the beginning of the upgrade path. If I m not wrong the priority has to be:  
     
   Carousel  
     
   Radikal  
     
   Sub chassis …  
     
   The carousel is affordable, Radikal there are second hand, the keel is very high cost and I was thinking about the tangerine kom, then let see

6. **发言者 2**（回复第 5 条）：What is the current setup of the deck arm cart sub etc.  
     
   :thinking:

7. **发言者 1**（回复第 6 条）：It is an old basic lp12 with rb900 arm and Hana ml cart

8. **发言者 3**（回复第 1 条）：Sub-chassis first, I would think. Some of the really, really old sub-chassis \(mine included\) won’t take the carousel.

9. **发言者 4**（回复第 1 条）：It would help to know your upgrade budget. Also is this upgrade going to be an end point or a step on the way to your ultimate deck?

10. **发言者 2**（回复第 7 条）：Best thing to do is get a Karousel and Kore and the deck in for a proper service. :\+1:

11. **发言者 5**（回复第 1 条）：I bought my Stiletto in 2016 I also kept my plateau with the stiletto you have the Karmen already built in. So my Stiletto was assembled by the late Derek Jenkins R.I.P together with the Aro, elevator arm lift, Armeggedon and Kiseki Blue NS cartridge.  It’s very musical for me gives hours of endless pleasure.  
     
   Regards,  
     
   Martin

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：人多一 进来细说

2. **发言者 1**：前略后略 不是推广单纯讨论 话说原来那些薅羊毛的群真有用啊

3. **发言者 2**：谁是细  
     
   我是韭叶

4. **发言者 1**：大概是这样   
     
   第一个链接领券  
     
   第二个凑单  
     
   第三个是目标商品   
     
   然后退掉凑单的一个就可以了   
     
   虽然我没有用但是算了一下价格确实是便宜了

5. **发言者 3**：一细、二细还是三细？

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merkwürdige Osmand-Spurempfehlung  
     
   Screenshot etwa bei Node: 2584270296 \| OpenStreetMap aufgenommen, Router will an der kommenden AS Kelsterbach abfahren. Trotzdem empfiehlt mir der Fahrspurassistent ausschließlich die linke Spur.  
     
   \[图片省略\]Screenshot\_20261214-103542\_OsmAnd\+1080×2400 517 KB  
     
   Das Tagging der Ways scheint mir korrekt zu sein. Bugreport an Osmand oder mach ich einen Denkfehler?

2. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Vielleicht wieder ein Problem mit Live-Update?  
     
   Könnte durchaus sein, ich nutze Live Update schon lange nicht mehr.

3. **发言者 1**（回复第 1 条）：Angesichts der überwältigenden Routing-Expertise oben möchte ich den Bugreport nicht selbst abfassen, da die Fachleute das doch gleich mit ganz anderen fundierten Infos versehen können.  
     
   Also macht ruhig, ich sonne mich dann den Rest der Woche in der stillen Freude darüber, den Fehler entdeckt zu haben.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Begbie Falls - Image for Spektrafilm  
     
   I was working on this photo this morning while trying to figure out how to use Spektrafilm - a module that has always frustrated me.  I happened to go to 某社区 and saw the cheat sheet posting by \[某参与者\] so I gave it a try.  What a wonderful contribution - can’t thank you enough.  
     
   Long story short I thought this photo has all kinds of issues that can be handled by Spektrafilm so I decided to post it for others to try.  
     
   This file is licensed CC BY-NC-SA 4.0.  
     
   \[图片省略\]2019-06-12\_11-47-561919×1315 1.16 MB  
     
   2019-06-12\_11-47-56.NEF \(30.3 MB\)  
     
   2019-06-12\_11-47-56.NEF.xmp \(31.6 KB\)

2. **发言者 1**（回复第 1 条）：OK I got the images posted.  I used to be able to drag and drop but that no longer appears to work for me.

3. **发言者 2**（回复第 1 条）：I hope an edit without spektrafilm is allowed as well:  
     
   \[图片省略\]2019-06-12\_11-47-562000×1386 1.03 MB  
     
   2019-06-12\_11-47-56\_01.NEF.xmp \(23,9 KB\)

4. **发言者 3**（回复第 1 条）：\[图片省略\]2019-06-12\_11-47-561564×1045 360 KB  
     
   2019-06-12\_11-47-56.nef.xmp \(54.7 KB\)  
     
   using dt 5.7 with C&amp;T and spektrafilm Fuji C200.  Thanks for the play.

5. **发言者 1**（回复第 3 条）：Absolutely

6. **发言者 4**（回复第 1 条）：No Spektrafilm. An edit that looks “natural” \(or digital?\) to me.  
     
   \[图片省略\]2019-06-12\_11-47-561902×1366 655 KB  
     
   2019-06-12\_11-47-56.NEF.xmp \(11.6 KB\)

7. **发言者 5**（回复第 1 条）：\[图片省略\]2019-06-12\_11-47-561600×1096 1.38 MB  
     
   xmp  
   Film highlights to “fix” the blown part of the waterfall, spektrafilm into film lab and into finalize to downscale and sharpen\+frame from my fork of dt.  
     
   2019-06-12\_11-47-56.NEF.xmp \(17.5 KB\)

8. **发言者 6**（回复第 1 条）：Balanced.   May not be the look folk like, but you folk know I like to push shadow details.   :slight\_smile:  
     
   \[图片省略\]2019-06-12\_11-47-562400×1604 2.09 MB

9. **发言者 7**（回复第 1 条）：Spektrafilm and many other modules :slight\_smile:  
     
   \[图片省略\]2019-06-12\_11-47-561920×1283 2.18 MB  
     
   2019-06-12\_11-47-56.NEF.xmp \(17.7 KB\)

10. **发言者 8**（回复第 1 条）：Sorry, no Spectrafilm available\!  
     
   \[图片省略\]2019-06-12\_11-47-561920×1315 1.6 MB  
     
   2019-06-12\_11-47-56.NEF.xmp \(16.2 KB\)

11. **发言者 1**（回复第 10 条）：\[图片省略\] 发言者 8:  
     
   Sorry, no Spectrafilm available\!  
     
   No problem

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 家有一億  
     
   我繼母名下有一億三  
   我老爸快一千？  
   這樣是金字塔頂端嗎  
   有我的份嗎  
   哈哈

2. **发言者 2**（回复第 1 条）：首先 繼母要在法律上領養你才有

3. **发言者 2**（回复第 1 条）：趕快去巴結繼母 請她收養你

4. **发言者 3**（回复第 1 条）：沒匯到賬戶前都是假的

5. **发言者 4**（回复第 1 条）：繼母有其他小孩，你爸只是搭伙

6. **发言者 5**（回复第 1 条）：你爸好強 幫你找了一個好有錢的媽媽

7. **发言者 5**（回复第 1 条）：==

8. **发言者 6**（回复第 1 条）：頂端不是郭台銘那種的嗎

9. **发言者 7**（回复第 1 条）：應該不算頂端吧...

10. **发言者 8**（回复第 1 条）：頂端個頭

11. **发言者 8**（回复第 1 条）：繼母一個小孩全家四人只有1.4億

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is there a faster way to check if an array contains any element in another array, or is it necessary to use a loop to check manually?  
     
   Godot Version  
   Godot v4.8.stable - Windows 10 \(build 19044\)  
     
   Question  
   Sorry if this is a simple or stupid question, but I was wondering if there was a faster way to check if Array A contains at least one element from Array B than to loop through each element of Array B and check if Array A contains that single element. If not, perhaps consider implementing this functionality? I believe it could reduce clutter in code. Of course, I’m rather new to programming so more experienced developers would know better ^^

2. **发言者 2**（回复第 1 条）：Arrays do have a arr.has\(\) function to check if an item is present in an array.  
     
   Like:  
     
   var arr1 = \{1,2,3,4,5\}  
   var arr2 = \{3,9,15,4\}  
     
   if arr1.has\(arr2\[0\]\)  
   ...  
     
   as a small pseudo example.  
     
   beside that, iterating intersections it is.

3. **发言者 3**（回复第 2 条）：Iterating over an array is pretty fast. Of course, doing it in a scripting language will always be slower than doing it in a lower level language. If you just want to reduce clutter, this is a single line check and does what you want:  
     
   if arr\_a.any\(arr\_b.has\):  
       print\("some elem from a in b\!"\)

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Deen Castronovo RIP  
     
   Anyone who is a fan of Journey will know who Deen Castronovo is as he has been their drummer for a number of years and he has tragically died age 62 during a private performance.  
     
   He will remembered by Journey fans as not only a superb drummer but also a very good vocalist who sounded remarkably like Steve Perry on tracks like Lights and Still They Ride.  
     
   RIP Dean

2. **发言者 2**（回复第 1 条）：Also excellent with his band Revolution Saints and more recently some good music as part of Generation Radio.  
     
   RIP - another one sadly gone.

3. **发言者 1**（回复第 2 条）：He was also part of the excellent Bad English along with Journey band mates Johnathan Cain and Neil Schon with John Waite on vocals, I think I have a copy of their self titled debut release that I must give a spin

<!-- samples:end -->

