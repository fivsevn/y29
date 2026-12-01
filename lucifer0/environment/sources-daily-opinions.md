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

<!-- intake-request:intake-0b11e559a735499bb124d7713b8f0490 -->
<!-- samples:start -->

采集时间：2026-12-02 00:08:04（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mens Mittens  
     
   Many thanks for all the replies re my problem - found the perfect pattern with your help.  
     
   Regards Jean 13

2. **发言者 2**（回复第 1 条）：Excellent\! Enjoy knitting the mittens and please let us see  a photo when you finish.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：IDE 2.3.11 has white menu textcolor on white background  
     
   Hy all, I am using this IDE 2.3.11 the first time today and just wanted to add a new board via board-manager...  
     
   With IDE 1.x everything was fine but when I startet the new IDE 2.3.11 I could not use the menu, because it was all white-on-white.  
     
   I deleted every old config I could find, tried as another user, searched in files for "text-color" or other worlds and tried my search engine, but nothing helped.  
     
   When I click blindly on some menu, then something happens. So I know the menu as such is working, but I cant use it intentionally.  
     
   My system is debian trixie with gnome. Any hints? Is electron broken with my setting?  
     
   Thanks\!

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   the new IDE 2.3.11  
     
   Did you use an other IDE 2.x version with success or is this the first time with IDE 2.x?  
     
   \[图片省略\] 发言者 1:  
     
   I could not use the menu,  
     
   Which menu are you referring to?

3. **发言者 3**（回复第 1 条）：Have you tried all the different themes? I think I remember trying one of the light themes, and it was horrible. It may also interact with your Linux settings.

4. **发言者 2**（回复第 1 条）：Your topic sounds slightly familiar \(although possibly not exactly the same\). Maybe the solved topics in results in Search results for '\#development-tools:ide-2-x zorin' - 某社区 might provide a solution.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Contacting the French ART forum administrators  
     
   Does anyone know how to contact the administrators of the French-speaking ART forum?  
     
   I haven’t been able to find any contact details or a way to send them a private message.  
     
   Any pointers would be appreciated. Thanks\!

2. **发言者 2**（回复第 1 条）：Do you mean the ART forum here? \(ART - 某社区\)

3. **发言者 3**（回复第 1 条）：Hi,  
     
   I forward your request to them.  
     
   发言者 3

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: TUICommander – a desktop workspace for running many coding agents

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Webadmin is locked for multiple days during app update  
     
   What app is this about, and its version: Webmin  
     
   What YunoHost version are you running: Webmin is locked so the version is inaccessible  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Webmin is locked for multiple days  
     
   Share relevant logs or error messages  
   I don’t have logs since webmin is locked and theres no cancel button. I’m wary of pulling the power during an update.  
     
   \[图片省略\]Screenshot\_20261126\_071956\_Vivaldi1080×1394 137 KB  
     
   This is what things look like. I initiated the update about 18 hours ago

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I don’t have logs since webmin is locked and theres no cancel button. I’m wary of pulling the power during an update.  
     
   Same thing when opening webmin in another tab ?

3. **发言者 3**（回复第 1 条）：You mean webadmin because webmin is an app.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   pulling the power during an update.  
     
   Never do that.  
     
   As 发言者 2 said, open another window and go to your webadmin and report back if it’s responding

5. **发言者 1**（回复第 2 条）：yes, three tabs all show the. same. same on two different browsers, two different devices  
     
   \(with cc to 发言者 3

6. **发言者 2**（回复第 5 条）：Can you access the command line interface \(via ssh or direct access to the server\)?  
     
   What do return  
     
   yunohost service status yunohost-api  
   yunohost service status yunohost-portal-api  
   \# then run   
   yunohost log list \| grep calibreweb-automated  
   \# if it returns, copy the latest name : e.g. :   
   yunohost log share 2026xxxxxx-app\_upgrade-calibreweb  
   \# share the generated link

7. **发言者 1**（回复第 6 条）：I cannot access via SSH, the whole system is locked up. i.e. it doesn’t even ask for my login it just times out.  
     
   its still in the updating directories stages of the update

8. **发言者 4**（回复第 7 条）：\[图片省略\] 发言者 1:  
     
   its still in the updating directories stages of the update  
     
   This is the stage where we configure the multimedia directory calibreweb-automated\_ynh/scripts/upgrade at d8695679a386c14c9d5d8811603fa28e70120d6b · YunoHost-Apps/calibreweb-automated\_ynh · GitHub  
     
   I don’t understand why this could hang, but that may help to understand the issue for someone?

9. **发言者 1**（回复第 6 条）：here are the logs after hard reboot \[链接隐去\]

10. **发言者 2**（回复第 9 条）：Does this command return something ?  
     
   dmesg -T \| grep -iE 'oom\|killed\|fail\|i/o\|out of memory'

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Maestro Player now on iOS  
     
   The Maestro player by PS Audio’s Paul McGowan which has been available on MacOS and Windows is now also available on iOS.  
     
   Here is the App Store link: Maestro Music Player App - App Store  
     
   It’s really amazing how this improves the performance/sound quality\! Interested to hear your feedback.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 Rewind 2026  
     
   \[图片省略\]  
     
   Discourse added a fun new yearly rewind feature\! Check out some fun stats of your year on 某社区 through the notification on the top-right, or by going to \[链接隐去\]  
     
   Enjoy :slight\_smile:

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Advent of Proof 2026 Edition

2. **发言者 2**（回复第 1 条）：Kinda weird to require 某社区 login to take part. I was interested enough to take part, but I'm not gonna use 某社区 just to do so. Even the 2023 link referenced requires 某社区.

3. **发言者 3**（回复第 2 条）：Oh no. I would also love to \(try to\) do these. :\(

4. **发言者 4**（引用未收录发言）：It's more that some people don't have 某社区 accounts and/or don't want to encourage its use.

5. **发言者 5**（回复第 1 条）：I'm still \(stuck..\) on the \[Visual Lean game\]\(\[链接隐去\] but I may have to resurrect my 某社区 account for this.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]  
     
   我抽到契诃夫了\( ﾟ∀ﾟ\)

2. **发言者 2**：爱因斯坦\(　ﾟ 3ﾟ\)  
     
   FM4FZ-MFWLS-7FAMB-XF8NN-W8BJ9

3. **发言者 3**（回复第 2 条）：\[引用第 2 条\]  
     
   怎么才5岁

4. **发言者 4**：JX78E-2JT5N-4ZGDM-CFMUY-HTQH5  
     
   焦耳\(　ﾟ 3ﾟ\)

5. **发言者 5**：抽到刘秀了\( ﾟ∀。\)唯一一个认识的

6. **发言者 6**：气笑了\( ・\_ゝ・\)  
     
   什么叫寿命一岁还能活6个月

7. **发言者 4**：SSR全靠黄金包啊\( ・\_ゝ・\)

8. **发言者 7**：NRR92-C879Z-T567R-MFD8R-TPYP4  
     
   萧何\(\`ᝫ´ \)

9. **发言者 4**：话说卡片代码在哪输入\( ﾟ∀。\)

10. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   礼物那边

11. **发言者 4**（回复第 10 条）：\[引用第 10 条\]  
     
   我草主页原来可以往下滑\( ﾟ∀。\)找半天没找到

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Non itchy wool possibly merino  
     
   I have very dry, sensitive skin and I have found many wool garments simply too itchy to bear.  I will mention here that I am autistic - we have lots of sensory issues.  I remember also the garments my mum knitted me as a child and how I couldn’t wait to remove them\!  
     
   My late mother was a huge fan of Merino wool, but I stuck with my acrylic or cotton.  I decided to be daring and buy some Merino.  My most sensitive area is my neck and I have held this yarn around my neck and, surprise surprise it doesn’t  itch\!  
     
   This means that at some point I can make a “luxury” cardigan.  I bought it on vinted.  I am now worrying it’s from China as it has no country of origin on.  If that’s the case, it may not be merino\!  Does anyone know which retailers sell this as I’m curious.  I would also like you to show me your favourite Merino, which is hopefully on sale in UK.  
     
   \[图片省略\]422391080×2340 346 KB

2. **发言者 2**（引用未收录发言）：Cashmere might be an issue because many people are sensitive to goat fibers. It feels ultra soft to the hand but might still be itchy. Cashmere doesn’t seem to be an issue for me; I can knit with mohair but can’t wear it.

3. **发言者 1**（引用未收录发言）：I’ve used bamboo.  It was a recognised brand, cannot remember which, but the cardigan was very heavy and didn’t get worn for that reason.  This is about 15 years since.

4. **发言者 3**（回复第 1 条）：Check out qivuit yarn.  It is beautiful\!\!\!  It is from the underbelly of muskox.  Extremely soft, extremely warm and extremely expensive.  It lacks the scales found on most wools - these scales are what irritate.  Available in Greenland, and here in northern Canada.

5. **发言者 1**（回复第 4 条）：This is what I found.  
     
   the UK, 100% Qiviut \(musk ox underwool\) yarn typically costs around £104.50 per 22g skein  
     
   That’s just ridiculous.

6. **发言者 4**（回复第 5 条）：That’s quite pricey\!

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：GTA 6 发售之后，车库和收集系统变动挺大的——首发一共有 557 辆载具（277 辆基础款 \+ 280 辆 Standout 变体），做 100% 收集只需要用游戏里的 WAiNK App 扫描或驾驶任意 200 辆基础款，Standout 变体不算在 100% 必需里。  
     
   自己玩的时候老是记混哪辆算基础款、哪辆对应现实里的哪台车，顺手做了一个免登录、纯浏览器本地存进度的查询 \+ 打卡工具站：  
     
   \[链接隐去\]  
     
   目前做的功能比较克制实用：  
   - 按车型分类（Super / Sports / Muscle / SUV &amp; Off-Road / Motorcycles / Vans &amp; Sedans）、游戏内品牌和现实原型车快速检索（比如查 Ferrari Testarossa 对应的复古超跑 Grotti Cheetah '95：\[链接隐去\] ）  
   - 顶部和每张车卡都内置了 WAiNK 200/277 打卡进度条，勾完直接存 localStorage，可以一键筛选「To scan / Scanned」  
   - 补了一份 Leonida 偷车入库（Pay 'n' Spray / Moses' 上牌）、燃油与车况维护的速查说明  
     
   目前首发精选载具档案持续补充中，欢迎也在玩 GTA 6 的 网友试用和提建议。

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：AC Voltage Detection circuit  
     
   Hi guys,  
     
   I was looking for a way to detect AC mains voltage \(120V here in the US\) when a fan in an enclosure turned on. I'm not measuring the voltage, just detecting it's presence.  
     
   Edwin Robotics had a breakout board I used for a little while since it was convenient, but now I am looking to bring to parts onto my own PCB. I know there is a necessary separation distance and board cuts that need to be done from DC.  
     
       
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   230v/110v AC Mains Detection Module Hookup Guide \| Learn with Edwin Robotics  
     
       
     
       
         
         
       
     
       
     
   My question is, how would you rate this for safety, and what would you add or change?  
     
   \[图片省略\]1121×275 8.76 KB  
     
   Thanks

2. **发言者 2**（回复第 1 条）：You have opto-coupler as isolation. If you want more robust isolation, you may use a tiny 120V/5V PCB mountable transformer \(Fig-1\).  
     
   \[图片省略\]image300×300 40.2 KB  
     
   Figure-1:  
     
   Zero Crossing Detection Circuit: \(tested for 240V/5V\)  
     
   \[图片省略\]image448×232 4.14 KB  
     
   Figure-2:

3. **发言者 3**（回复第 1 条）：Your circuit could use an AC optocoupler \(say LTV 814\) which has two leds reversed with respect to each other.  
     
   You could also look here: Mains voltage detector \(neon bulb based for 230v door bell repeater\)

4. **发言者 4**（回复第 1 条）：That board was designed for 230V and most likely will not work on 120V.  
     
   What optocoupler do you plan on using?

5. **发言者 5**（回复第 1 条）：A simple SPDT relay with a 120VAC coil would work. There will be contacts closed for AC on and also for AC off.

6. **发言者 6**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   what would you add or change?  
     
   Two high-power resistors BEFORE the bridge rectifier, to share the voltage and keep the temperature down.  
     
   \[图片省略\]564\[数字标识隐去\]×306 12.9 KB

7. **发言者 7**（回复第 1 条）：If you have an old 5 VDC power supply, use it to monitor the presence of AC.

8. **发言者 8**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   No connection to mains anywhere.  
     
   Many multimeters /testers can detect mains live NCV without earth connection, without user holding the device. I wouldn't mind to learn how they do it.

9. **发言者 9**（回复第 1 条）：\[图片省略\]Mains detector765×464 45.1 KB  
     
   Any AC opto coupler.  
     
   Pin with internal pull up \(no 10k resistor\).  
     
   Zero crossing removal can be done in software \(no capacitor\).  
     
   Two resistors for safety.

10. **发言者 10**（引用未收录发言）：Yes, seen it.  
     
   Plug wired correctly, neutral and live swapped in the socket. No RCD.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Filmulator Qt6 progress  
     
   I have a new side computer so I’m using it as a workspace to get Filmulator onto Qt6 without disturbing my existing dev/editing PC, which should enable important things like color management, I think…  
     
   I believe I have Qt6’s QML differences dealt with now, but some small changes may appear as I test.  
     
   Next is getting CI running again and then I’ll start to add more features.  
     
   Incidentally my new computer is pretty funny, a 3d printed toilet case for a Framework Laptop 12 mainboard, that you turn on by pulling the flush lever.  
     
   \[图片省略\]image801×1200 141 KB  
     
   \[链接隐去\]  
     
   I also made it so that a listener waits for the logout/shutdown menu which you get from pressing the power button, and plays a flush sound.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Spinning Cake Birthday Card \+ Shaker Gift Card Envelope  
     
   Our younger niece turns 20 in a few weeks and this year I coordinated her birthday card and the container for her gift cards.  
     
   \[图片省略\]2026Kate01309×576 62.8 KB  
     
   I made sure to make 20 candles for the cake and there are 3 pieces to each… there are 60 pieces in the candles alone\! What is wrong with me?  
     
   \[图片省略\]2026Kate02431×576 58 KB  
     
   \[图片省略\]2026Kate03283×576 35 KB  
     
   The cake and its stand are on a spinny-ma-doodle\! I am pretty chuffed that I was able to balance the cake/stand piece so that when the card just stands it’s pretty much aligned vertically.  
     
   I used papers from the same pad for this shaker envelope. The sticker came from that pad, too\!  
     
   \[图片省略\]Kate202601576×503 92.4 KB  
     
   \[图片省略\]Kate202603576×501 101 KB

2. **发言者 2**（回复第 1 条）：She is going to feel so special…the care and details you put into your cards is amazing\! The candles…wow…thank goodness she isn’t turning 40\!

3. **发言者 3**（回复第 1 条）：What a gorgeous card\! And as someone who has used the spinny-ma-doodles, it’s SUPER impressive you got it balanced so perfectly. The giftcard holder is super cute\!

4. **发言者 1**（回复第 1 条）：Thanks, friends\!

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lets Plays gegen Trauer  
     
   Ich suche Lets Plays mit mehreren Bohnen wo eine gute chillige Stimmung herrscht können auch älter sein . Bitte nichts mit Simon schmerzt immernoch. Ich brauche Ablenkung 24/7 am Tag ruhig lange Lets plays /Poadcast/Shows /Talkrunden ganz egal nur die Stimmung ist wichtig auch Bohndesliga völlig egal .Eben Bohnen und gute Stimmung. Danke

2. **发言者 2**（回复第 1 条）：Es ist zwar ein Solo Lets Play von Andreas Lingsch, dafür aber super chillig und 31 VODs lang. :sunglasses:  
     
   Assassin’s Creed Odyssey:  
     
   \[链接隐去\]

3. **发言者 3**（回复第 1 条）：Auch sehr entspannend: Andy Strauß’ „Let’s Sleep“ zu „Earthbound“:  
     
   \[链接隐去\]

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How can you prepare for the coming security apocalypse?  
     
   It's pretty clear that data breaches and systems getting hacked are only going to get Wilder as more time passes.How can you prepare yourself and protect your data and payment info from hacks and data breaches?

2. **发言者 2**（回复第 1 条）：You can use a series of tubes...with two locks

3. **发言者 3**（回复第 1 条）：You already couldn't, you can't even further today.Use throwaway email addresses and prepaid credit cards. It'd be nice to have a neobank with the ability to create credit cards the way we can create email aliases.

4. **发言者 4**（回复第 1 条）：Stop shopping online, use only cash in offline shops.

5. **发言者 5**（回复第 3 条）：Many banks already allow you to create virtual cards. You don't need to wait for that service - it exists today.

6. **发言者 6**（回复第 5 条）：\[链接隐去\] for those whose bank does not support this capability.\(no affiliation, I just like the service as a customer\)

7. **发言者 3**（回复第 5 条）：Feel free to back that up with a list

8. **发言者 7**（回复第 7 条）：Mercury and \[链接隐去\] are two that i've used. Amex has something like this too.

9. **发言者 8**（回复第 1 条）：Action items I want to take:Move funds from Checking to Saving when not in use.  
   Have a second bank account for alternative RX/TX.  
   Don't let a bank account balance exceed FDIC.  
   Have a router from a manufacture that quickly patches issues.Would love some more input.

10. **发言者 9**（回复第 7 条）：Much less well known but I have used Crew Finance for a year or so now.Crew Finance allows throwaway cards and ability to created multiple credit/debit cards that both functionally act like debit cards.Quite a robust budgeting solution as well, plug in your bills and it can automatically set aside money for them.

11. **发言者 10**（引用未收录发言）：i've decided against deleting accounts, because it allows attackers to impersonate me.For example, deleting "\[联系方式隐去\]" would allow an attacker to email friends or possibly get access to another account that I had accidentally registered with \[联系方式隐去\] i lock the accounts with a long password and record them in Bitwarden.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bonjour, récemment j'ai installé n8n depuis yunohost\(VM\) et avant j'avais réussi à ouvrir n8n depuis yunohost et depuis quand j'ai changer l'adresse IP de yunohost sa ne veut plus ouvrir n8n en local  
     
   What type of hardware are you using: Virtual machine  
     
   What YunoHost version are you running: 12.1  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Direct access via physical keyboard/screen  
     
   Describe your issue  
   Bonjour, récemment j’ai installé n8n depuis yunohost\(VM\) et depuis que j’ai changé d’adresse IP de yunohost n8n ne veut plus s’ouvrir, mais j’accède quand meme a l’interface web de yunohost. Et avant que je change d’adresse IP n8n s’ouvrer nickel. L’adresse IP est bonne. Merci.  
     
   Share relevant logs or error messages  
   N8N

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Furutech/Oyaide DIY?  
     
   Anyone have any luck with Oyaide/Furutech DIY solutions for powerstrips in the US?  
     
   Went down the rabbit hole of Nordost - wasn’t ever convinced by the way it sounds - and now going over Naim vs other system’s earthing philosophies seems like they’re incompatible.

2. **发言者 2**（回复第 1 条）：My advise is Shunyata Research. If you’re in the USA contact The Cable Company, and borrow one. Trying to DYI is usually a waste of time and money

3. **发言者 1**（回复第 1 条）：How’s the venom PS8? Seems like no filters etc.

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Concurrent IO 🤯  
     
   \(topic deleted by author\)

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Uncovering Hidden TCP Throttling in the Linux Kernel

2. **发言者 2**（回复第 1 条）：Well written\!

3. **发言者 3**（回复第 1 条）："Every program with two features has a third. You may just not know what it is yet."

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看看这次小肥又带来了什么神奇小网站  
     
   ﾟ ∀ﾟ\)ノ猜你是哪个省的  
     
   \[链接隐去\]

2. **发言者 1**：虽然过程就差直接问你省名叫什么了･ﾟ\( ﾉヮ´ \)，  
     
   不过能借此了解了解其他省的标签\(｀･ω･\)

3. **发言者 2**：……\( ﾟ∀。\)  
     
   以上均没有可还行

4. **发言者 2**（回复第 3 条）：\[引用第 3 条\]  
     
   重新玩了一次  
     
   话说江苏印象里没啥做鸡的印象……的确苏北跟鲁南差不了多少･ﾟ\( ﾉヮ´ \)

5. **发言者 3**：准的可怕，明明不是很典型的福建人\( ﾟ∀。\)\(;´Д\`\)

6. **发言者 4**：作为浙江人它猜到江苏去了，感觉这个选项还是有点问题，有一点区分不了浙江和江苏

7. **发言者 5**：鲁西北和河北交界处，他一直尝试区分我是北京人还是天津人 σ\`∀´\)

8. **发言者 5**（回复第 7 条）：\[引用第 7 条\]  
     
   顺便一提最后还是猜错了

9. **发言者 6**（回复第 6 条）：\[引用第 6 条\]  
     
   同浙江，猜到安徽了  
     
   \( ﾟ∀。\)7  
     
   方言就没一个是我老家的，江浙方言还是太多了

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：一个心理测试小站。用了 Gemini Neon 后，比我预想的好用很多，尤其是审美。页面用深色配暗金，连雷达图也一起配了色，我看到第一版就挺喜欢，后来基本沿着这个方向做了下去。  
     
   手里也有 GPT Pro，对比起来真的太拉了，又慢又笨，审美也不行。  
     
   链接直达：\[链接隐去\] ，欢迎体验哈。

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Have you got an ESP32-P4 panel to display after update to esp32 4.0.0 ?  
     
   I have updated to esp32 4.0.0 boards.  
     
   My S3 and S31 panels still compile and display correctly.  
     
   Previously on esp32 3.3.13 both of my ESP32-P4 panels compiled and displayed correctly.  
     
   Now the JC1060P470C displays garbage.  
     
   The JC8012P4A1 does not compile.  
     
   I am not seeking help with the errors.  
     
   I am asking if anyone has got an ESP32-P4 panel to display after updating to esp32 4.0.0  
     
   Thanks\!

2. **发言者 2**（回复第 1 条）：I have displayed simple things on an M5Stack Tab5 display. Still in the baby steps stage. 4.0.0 boards.txt has an entry for the M5Tab5 so I use that.

3. **发言者 1**（引用未收录发言）：Hi,  
     
   Thanks for the quick reply.  
     
   Yes, you are absolutely right. I held off updating to 4.0.0 for some time, but needed it for my shiny new, and very fast, S31.  
     
   Plan B is to regress versions for the P4 boards.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for a no-code visual builder to make a small photo portfolio app  
     
   I shoot photos as a hobby and want to build a simple mobile app for my own portfolio, nothing commercial. I have been trying FlutterFlow since it looked approachable for someone without a coding background, but the export and pricing situation has me second-guessing it. What I actually need is something where I can lay out galleries, preview on a phone, and pull the project down locally so I am not stuck if a service changes or disappears. I am on Linux, which already ruled out a couple of options I looked at. I do not need AI generation features at all, just drag-and-drop layout and a way to keep the result with my own files. Has anyone built a small gallery or portfolio app with an open alternative and been able to keep the source without monthly lock-in?

2. **发言者 2**（回复第 1 条）：What is your use case?  
     
   I am not 100% it is what you are looking for, but maybe Immich is worth a look.

3. **发言者 3**（回复第 1 条）：Let AI build a Hugo website for you. Otherwise you can look into Publii which some of us use.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crustless Pumpkin Pie  
     
   \[图片省略\]20261125\_2045421920×1391 335 KB  
     
   This was one of the hardest pies I have ever made. I used the wooden teaspoons I had made for my niece, as I have had them sitting on a shelf since…since I picked them up.  
     
   Anyway, I had only thawed two cups of pumpkin puree so I had to change my recipe drastically.  
     
   1: 12 oz can of evaporated milk  
     
   4 eggs  
     
   2 c. Pureed pumpkin  
     
   3/4 c. sugar  
     
   1/8 tsp. each of ground nutmeg, clove, and ginger  
     
   1 or 2 tsp. cinnamon \(I didn’t measure, heh\).  
     
   1 tsp vanilla.  
     
   Place a 9 inch pan on the stove and caramelize the sugar. Carefully remove from the stove, and let cool. Mix all ingredients together, then pour into the pan. Place the pan in a water bath, and bake at 350 for 45-55 minutes. \(Again, awful stove so it took about 65 minutes for this one to finish, plus I poured everything into the heated caramelized sugar to get it to start, which it looks like it worked quite well, heh\).  
     
   And below, my first real Thanksgiving meal in two years. It’s not as much as I wanted to make, but since it’s just me, I figure it’d be best not to make too much, heh.  
     
   \[图片省略\]20261126\_1400311920×2560 625 KB

2. **发言者 2**（回复第 1 条）：Congratulations on conquering this pie\! Looks full of autumnal goodness.

3. **发言者 3**（回复第 1 条）：Looks yummy\!

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How effective are your Software Factories?  
     
   This is a question to the people to know how effective their software factories are, people are having a mixed opinion about this but people do not mention on what scale of software and how many tokens they are using to run this software factory. So, HN folks it will be a great help you can share what kind of software scale are you using AI factories for, do you find it worth running it, does it deliver effective code in less time  how expensive is the token cost, how often do you have to interfere when the factory is running, and brief architecture of your software factory \(if your comfortable sharing\), also lastly what is your solution for GUIs like for figma designs to code \(I do not why but I am finding out the figma mcp to be expensive, I could be wrong, maybe I am not using it right\). Last part of figma is not that important in your answer, if you could then it would be of great help, I am looking for answers from software of all sorts and all scales and all domains. Thank you.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is Qlever map view working for others?  
     
   query completes but when I press “Map view” button I get 503 error  
     
   Service Unavailable  
     
   The server is temporarily unable to service your request due to maintenance downtime or capacity problems. Please try again later.  
     
   is it the same for others?

2. **发言者 2**（回复第 1 条）：It’s working for me at the moment. By the way, the maintainers are responsive in their discussion forum regarding downtime or other issues.  
     
   \[图片省略\]Showing 200 objects1920×1073 198 KB

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ND5Xs2 streaming issue  
     
   Some help please.  
     
   When I stream an album on the ND5 xs2 from Qobuz it plays first track ok but then, quite often, starts buffering on second track. It seems that it has lost contact with the app as I have to fiddle with the app to get a connection again.  
     
   Streamer is via Ethernet cable. Muso does not have this problem and neither does my other system \(not Naim\).  
     
   Any suggestions on a fix?  
     
   Thx  
     
   Phil

2. **发言者 2**（回复第 1 条）：Qobuz Connect or Qobuz in the Naim app? Both are working fine here. Maybe try a power-cycle of the ND5XS2.

3. **发言者 3**（回复第 1 条）：Restart the router, delete the app, wait , restart the streamer and install the app again.

4. **发言者 1**（回复第 1 条）：Thanks. I have needed to restart streamer and reload the app recently but not the router. I will try that. Might also try the WiFi option as if muso works on WiFi then surely streamer should. :\+1:

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[A VENDRE / PRICECHECK\] 7900xtx  
     
   Je cherche surtout un prix parce que je n'ai aucune idée du marché avec les fluctuations dues à l'IA. Les sous de cette vente me serviront à acheter un objectif pour faire de la photographie animalière.  
     
   Voilà ce que je vends \(facture initiale\), config achetée chez Dubaro en Décembre 2023.  
     
   \[图片省略\]image855×740 128 KB  
     
   Raison de la vente :  
     
   J'ai changé de GPU en décembre 2025 parce que je voulais le RTX. La 7900xtx est sur une étagère dans sa boite depuis, en me disant que ça pourrait dépanner au cas où.  
     
   \[图片省略\]image1201×350 24.9 KB  
     
   j'ai essayé de trouver le prix de l'occas pour une 7900xtx mais je comprends pas la disparité des prix que je trouve, sur vinted y'en a pas une seule sous 1100€ et sur le bon coin y'en a une listée à 700 balles.  
     
   Donc même si vous achetez pas, me donner un prix auquel je n'arnaque pas l'acheteur sans me faire arnaquer moi même m'avancerait déjà pas mal.  
     
   Merci\!

2. **发言者 1**（引用未收录发言）：Mon kit appareil photo \+ objectif va me couter autour de 2000balles, c'est pour ça que je veux "alléger" la facture en la revendant. Merci pour le post détaillé.

3. **发言者 2**（回复第 2 条）：Je comprends.  
     
   À toi de gérer le risque d’une défaillance de ta 5080 sur les 5 prochaines années.  
     
   Avant on se posait pas la question. Mais maintenant outre les prix délirants, c’est même la disponibilité de ces cartes high end qui est remise en cause.  
     
   nVidia et AMD quittent le marché des particuliers …  
     
   Bon courage dans ta réflexion \!

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Kthulhulhuhulu fhtangh  
     
   Here’s the little Cthulhu thing. It started as an exploration of Blender as a fast previsualization tool and ended up becoming an almost fully realized project.  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1400271318×914 94.9 KB  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1327551386×929 189 KB  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1318301453×893 125 KB  
     
   \[图片省略\]bruno-armeni-asda21920×1920 177 KB  
     
   \[图片省略\]bruno-armeni-asda1920×1920 303 KB  
     
   \[图片省略\]51920×1920 1.51 MB  
     
   \[图片省略\]Untitled3840×3840 1.04 MB  
     
   \[图片省略\]Untitled13840×3840 1.05 MB

2. **发言者 2**（回复第 1 条）：Seeing the title I was anticipating some nonsense spam, not lovecraftian horror\!

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scene ignores Camera3D and only shows Control nodes  
     
   Godot Version 4.7  
   The camera node in the screenshot below was working as intended until I copied it over to another scene to test its position, and now every time I try to start this current scene the camera just doesn’t work anymore, all I can see is control nodes. I tried adding a new camera node but it also didn’t work.  
     
   \[图片省略\]image1920×947 125 KB  
     
   \[图片省略\]image1939×1137 58.1 KB

2. **发言者 2**（回复第 1 条）：You don’t have a real environment or light, so in-editor the preview is showing but in game there is no light to reflect color.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Carnegie Mellon's School of Computer Science is putting full classroom lectures from its faculty on 某社区 for free

2. **发言者 2**（回复第 1 条）：It looks like most of these lectures are either on AI or on topics adjacent to it. This matches my experience in university where there's been a major pivot to teaching about how AI works and working with it rather than data structures, algorithms, and such.  
     
   This has led to interesting projects like building our own small models in class but also has led to class-mandated vibecoding.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们求一个看过的科幻短篇。突然回忆起来很想再看一遍，但是怎么都找不到。

2. **发言者 2**：你不说细节我只能给你算一命.jpg

3. **发言者 3**：没有提示让我穷举的话  
     
   《诗云》秒了  
     
   ₍₍\(ง\`ᝫ´ \)ว⁾

4. **发言者 4**：分享图片

5. **发言者 1**：一个短篇，大概率是在岛上看过的  
     
   故事内容是主角和一个朋友在梦中相见，两人以光球的形式穿梭并欣赏了宇宙。然后这个朋友是外星人。  
     
   告别的时候，朋友说了一长段很我感觉浪漫的话。大意是我们永远不会有再相见的可能了，但等到比你想象的还多的多时间过去，构成我们的粒子会再次重逢

6. **发言者 1**：jp是猫猫

7. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   肥哥求串号

8. **发言者 1**：分享图片

9. **发言者 1**：jp神秘摆盘

10. **发言者 5**（回复第 7 条）：\[引用第 7 条\]  
     
   刘慈欣的，直接搜就能搜到

11. **发言者 1**（回复第 10 条）：\[引用第 10 条\]  
     
   不是诗云，刚才去翻了一下书架，看过这篇

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 我閨蜜去燒臘店當收銀小妹  
     
   是這樣的  
     
   我閨蜜前陣子跑去港式燒臘店當收銀小妹  
     
   她說工作輕鬆錢又多  
     
   但是最近聽聞他老闆一家人突然都不見了  
     
   只剩一個打雜的8\+9當家  
     
   薪水也還沒領  
     
   請問要繼續做下去嗎

2. **发言者 2**（回复第 1 条）：\[链接隐去\]

3. **发言者 3**（回复第 1 条）：建議繼續做下去，因為爽缺

4. **发言者 4**（回复第 1 条）：先找看看有沒有通往異世界的入口

5. **发言者 5**（回复第 1 条）：快把筷子都收起來

6. **发言者 6**（回复第 1 条）：這個應該是要問問閨蜜的想法

7. **发言者 6**（回复第 1 条）：問網友也無法做出任何決定

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：今天下载试用了下 OpenIdea  
     
   发现整体的体验和 IntelliJ Idea 很接近了，甚至都还有插件系统  
     
   加上 Tauri \+ Rust 的优势，相信取代 IntelliJ Idea 指日可待  
     
   ---  
   但是在喜迎开源平替以及看乐子的同时  
     
   我突然意识到 AI 极大增强了这样的软件迭代模式  
     
   让开源社区来分摊软件测试的成本  
     
   软件开发者只需要让 AI 不断地生成代码，社区就会自动帮忙测试并提 issue   
     
   相比之下，闭源软件因为没有社区只能自己承担测试成本，而复杂软件的测试成本是巨大的  
     
   开源软件开发者只需要花费一定的 token \(我甚至觉得这已经像 \[《后 AI 时代最重要的问题》\]\(\[链接隐去\] "倒贴月费只为享受创造本身的快感". 创造已经成为了一种娱乐方式，就像去商场消费一样，成为了一种消费市场\)  
     
   就能借助 AI \+ 社区 \+ 抄袭 短时间内追上甚至超越闭源软件  
     
   在目前没有法规限制的情况下， 闭源软件的真的还有未来吗  
     
   ---  
   如果说闭源软件的模式已经走不通  
     
   拥抱开源就只能给 AI 提供养料吗?  
     
   还是说现在有禁止 AI 训练的代码分发协议 \(开源协议不能限制 AI 使用其训练\)  
     
   但是这也只是君子协定  
     
   AI 依然能肆无忌惮地从开源中汲取营养  
     
   人类的智力成果在 AI 面前才是真正的低垂果实  
     
   软件开源本身就是在自掘程序员的坟墓

2. **发言者 2**：闭源的成功不在于闭源  
   开源的成功或在于开源

3. **发言者 3**：你就想想 gta 现在被网友接力赛式逆向破解，这种超大的项目都防御不了，现在的软件护城河基本只有那种算法核心在服务器的应用了，当然这种理论上也是能逆向出个大概的，最终还是靠法律了

4. **发言者 4**：只能说纯客户端的闭源没有未来了，但凡需要服务器和私有数据的还能撑好一阵

5. **发言者 5**：闭源软件还有未来吗 → 软件开发还有未来吗

6. **发言者 1**：发言者 2 只能说 AI 确实给开源上了个 Buff，闭源吃到的增益相比之下太少了

7. **发言者 1**：发言者 5 开源不灭，有人使用开源软件，就有人贡献开源软件

8. **发言者 6**：开源软件如果没有商业项目在运营的话也活不久

9. **发言者 3**：\[链接隐去\]          尤其是我看到这个帖子，我觉得古早汇编的游戏都完全逃不过被逆向，人力去逆向这种游戏第一步就死在素材库的提取上了

10. **发言者 1**：发言者 6 就是怕开源成为一种娱乐方式，就像去吃海底捞一样，就图享受创造的激情，至于 Bug，社区会擦屁股

11. **发言者 6**：发言者 1 现在本来也是这样呀，就是有商业运营的开源项目，开源版本也比闭源版本少了监控，审计等这些 DEMO 无所谓，但是生产很重要的功能呢

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Discourse not noting suspended account in ID card  
     
   No indication of suspension in the ID card...  
     
   \[图片省略\]Screenshot\_20261130\_090630\_Chrome1019×667 59.3 KB  
     
   Like so... nice and prominent.  
     
   \[图片省略\]Screenshot\_20260630\_100231\_Chrome1018×1077 133 KB

2. **发言者 2**（回复第 1 条）：How do you know that the user is actually suspended?

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：High CPU in OpenConsole.exe while Siril is idle \(Windows 11\)  
     
   Siril Version 1.4.5.  
     
   High CPU in OpenConsole.exe while Siril is idle \(Windows 11\)  
     
   With Windows Terminal 1.25.3131.0 as default terminal, starting Siril from a shortcut causes constant CPU use by OpenConsole.exe. The problem does not occur when Siril is started by typing its path in PowerShell. Setting the default terminal to Windows Console Host solves it.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Toddler Bibs for my great nephew  
     
   This is my first post in about 6 months. I’ve been struggling with financial issues and some health issues which ultimately caused me mental health issues. I lost my crafting mojo \(and all other mojos\).  
     
   Things are starting to look up. I’m still struggling with a lot of fatigue, but I have been able to work more. I thought I might have to leave my beloved rented duplex because I couldn’t afford it, but I think that crisis has passed.  
     
   My great nephew, Elliott, turns 1 on the 12th and my niece was talking about how all the store bought bibs are small and I felt a little bit of craft joy bubble up inside me.  
     
   I found a nice \(and free\!\) pattern online and was pleasantly surprised at all the thrifted cotton flannel in my stash. The only thing I had to buy was metal snaps as the ones in my stash couldn’t make it through 3 layers of flannel. I’m so happy with how they turned out\!  
     
   \[图片省略\]IMG\_63342142×2856 591 KB  
     
   \[图片省略\]IMG\_63332142×2856 610 KB  
     
   \[图片省略\]IMG\_63322856×2142 845 KB  
     
   The pattern is by fishsticks designs and can be found here. I am very much a beginner sewer and found the instructions very easy to follow.

2. **发言者 2**（回复第 1 条）：It’s so good to see your creations again\!  This feels like a triumphant return to craftiness.  
     
   \(I’m also glad that the very worst of your problems seem to be behind you, and admire your resilience.\)

3. **发言者 3**（回复第 1 条）：I’ve been thinking of you, I’m sorry you’ve been going through it but it sounds like things are on an upward swing. :heart:  
     
   The bibs are great\! I’m sure she’s going to love them\!

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz Staffel 14  
     
   Moin,  
     
   der Dezember steht ganz in Sachen vom Nerd Quiz.  
     
   Am Mittwoch, den 02.12.26, kommt die erste Folge der neuen Staffel. Zugleich erscheint im Dezember außerdem die Nerd Quiz App, worüber im kommenden Almost Daily geredet wird.  
     
   \[图片省略\]Screenshot 2026-11-29 212136786×658 206 KB

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Coderot – AI share and complexity over time for any GitHub repo

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cron Daemon error \('Inappropriate ioctl for device...'\)  
     
   What type of hardware are you using: Other\(?\)  
     
   What YunoHost version are you running: 12.1.43 \(stable\)  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: No  
     
   Describe your issue  
   For about a month now, I have been getting this error message from the automatic Diagnosis that runs twice a day, and I don’t understand what it is, what’s causing it or how to fix it.  
     
   This is what I get in the emails I receive to my admin account:  
     
   Subject: Cron &lt;root@ \[domain\] &gt; test -x /usr/sbin/anacron \|\| \{ cd / &amp;&amp; run-parts --report /etc/cron.daily; \}  
   Date: Mon, 23 Nov 2026 06:25:46 \+0000 \(GMT\)  
     
   /etc/cron.daily/node\_update:  
   stty: 'standard input': Inappropriate ioctl for device  
   'unknown': I need something more specific.  
   stty: 'standard input': Inappropriate ioctl for device  
   ln: /opt/node\_n/n/versions/node/: cannot overwrite directory  
   run-parts: /etc/cron.daily/node\_update exited with return code 1  
     
   It doesn’t seem to be a fatal error, but just irritating that it keeps coming up.  
     
   Share relevant logs or error messages  
   See above

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which Focal Speakers  
     
   Which Focal speakers would be a good match for the 350 series?

2. **发言者 1**（引用未收录发言）：I have the 350 series at home on demo at the moment, with a pair of Kanta 2s. The Kanta 2 sounds good, but I think I could do a lot better.

3. **发言者 1**（引用未收录发言）：Yes, I do mean the NAP350, and if I can find a nice pair of ex-dem or secondhand speakers, I would go for them. From what I’ve read in a few reviews, the Focal Sopra NO 3 sounds like a strong contender.

4. **发言者 1**（引用未收录发言）：I recently attended a demo event with the 350 series and the Kanta 3. Which I now have in my home on demo. I like the sound of the Kanta 3, so I assume the Sopra NO 3 will have the same sound signature but sound better and be better suited to the 350 series.

5. **发言者 1**（引用未收录发言）：I have maximised my sources and components, and I am happy with the results. Upgrading my speakers is the next hurdle. I take your point, though; I would need to hear the speakers in my home before I make my final choice.

6. **发言者 1**（引用未收录发言）：Thanks, that information will come in handy, and it’s interesting to know they sound nothing like the Kanta 2. I take it you preferred the Sopras?

7. **发言者 1**（引用未收录发言）：That begs the question: why do they always use the Kanta 2 with their demos?

8. **发言者 2**（回复第 1 条）：Sopra No 1’s, Diablo Evo 1’s……?  
     
   Just a thought.  
     
   ATB, J

9. **发言者 3**（回复第 7 条）：\[图片省略\] 发言者 1:  
     
   That begs the question: why do they always use the Kanta 2 with their demos?  
     
   As far as i know, they don’t always use Kanta 2’s. It’s that they did on the the forum visit that i was on last year.

10. **发言者 1**（引用未收录发言）：Yes, I will definitely listen to them at home before I buy. I won’t rush into a quick decision; I will take my time to make sure I get it right. They are too expensive to get it wrong. Which speakers do you have?

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mens Mittens  
     
   Hi, I am trying to find a simple pattern for Mens Mittens in double wool on 2 straight needles and after searching I can only find patterns for 4 needles, DPN’s or the dreaded circulars. There are plenty for children  or ladies but I cannot find any for men - any suggestions please? 发言者 1

2. **发言者 2**（回复第 1 条）：So many of these patterns are seamless, knit in the round. There is this one:  
     
       
         \[图片省略\]  
     
         \[链接隐去\] – 19 Jan 22  
       
     
       
       \[图片省略\]  
     
   Easy Flat Knit Mittens for Men -  
     
     Easy Flat Knit Mittens for Men – a beginner-friendly mitten knitting pattern worked on straight needles. Perfect quick project.  
     
       
       Est. reading time: 9 minutes

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：闲鱼社招｜杭州｜运营、产品、研发、算法、数据、风控  
     
   工作地点均在杭州。欢迎正在看机会的朋友投递，也欢迎转给身边合适的人。  
     
   下方链接均为内推链接，可查看详细 JD 并投递。  
   内推码：17GF3I  
     
   \[数据方向｜2 个\]  
     
   AI 数据工程师—用户增长  
   \[链接隐去\]  
     
   AI 数据工程师—商业化广告  
   \[链接隐去\]  
     
   AI 应用研发—Agent 基座与 Harness 优化  
   \[链接隐去\]  
     
   AI 应用研发—业务 Agent 优化  
   \[链接隐去\]

2. **发言者 2**：我看这两个应用研发岗，工作年限都是 1 年，这是 P5 岗？

3. **发言者 3**：有外包 hc 吗 \[链接隐去\]

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Brand new Arduino Portenta X8 not booting \(red led only\)  
     
   Hello Arduino Support Team, I just received a brand new Arduino Portenta X8 board but it won't boot \(red led only and nothing on adb device\). I saw on this message board that other people are having similar problems. Please help Arduino as I need to build a project and I count on this board to make it succeed\! Should I use UUU tool as per your documentation? Kind regards, M. de Grauw.

2. **发言者 2**（回复第 1 条）：If this Arduino community forum does not satisfy, try the Arduino Help Center page.  It has links to hardware support as well as product \(purchase\) support.  
     
       
           
     
         support.arduino.cc  
       
     
       
         
     
   Arduino Help Center  
     
       
     
       
         
         
       
     
       
     
   \[链接隐去\]

3. **发言者 1**（回复第 1 条）：\[图片省略\] 发言者 2:  
     
   product \(purchase\) support.  
     
   Hello Arduino Support Team\! Thanks for the reply. I need the Arduino X8 Support Team or Product Warranty reach out to me by a simple call or mail to get this X8 replaced, refunded or fixed as soon as possible. Thanks for your help. Best regards.

4. **发言者 2**（回复第 3 条）：Hello 发言者 1 - I am just a community user, not support.  I saw your post and pointed you to the support page.

5. **发言者 1**（回复第 4 条）：Thanks 发言者 2 for reaching out\! I contacted Support via the support page. Let's hope we can make it run.

<!-- samples:end -->

