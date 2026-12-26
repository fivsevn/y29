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

采集时间：2026-12-26 13:23:04（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frankie Valli RIP  
     
   Another loss in 2026.

2. **发言者 2**（回复第 1 条）：Grease was the first time I encountered the name.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Network tags for parking zones within Abu Dhabi emirate  
     
   Hey everyone\! This is my first post on the forum so excuse me if I’m not following standard conventions.  
     
   I am a local volunteer residing in Al Ain City, UAE. Currently I am contributing to road networks in the city, but right now I am conflicted on whether to add the network tag to parking zones.  
     
   Basically, public paid parking zones in the entire Abu Dhabi emirate are operated by a public company \(Q Mobility\). Right now, I’ve just begun tagging/creating zones with the operator:en=Q Mobility to detail that information within my city. However, such paid parking zones are branded as MAWAQiF with specific branding logos and colours for the parking meters and signage.  
     
   I’ve been thinking of adding network=Mawaqif so that as time goes by, all paid parking zones in the emirate would be clearly identified by the Mawaqif-branded network instead of just whatever operates said zones.  
     
   I am not sure if I should proceed though, as there’s currently no local consensus on mapping paid parking areas and/or information detailing how would one use the network key in regards to parking amenities.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fiery Fiasco - A Wall-E animation  
     
   I made this to practice character animation.  Enjoy :grinning\_face:  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：Amazing work.

3. **发言者 1**（回复第 2 条）：Thank you :grinning\_face:

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Vemlora – Temporary email with multiple inboxes and QR code access

2. **发言者 2**（回复第 1 条）：How do you pay for the costs of this?

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ESP32-based smart plug for controlling water pumps \(750–1000W\)  
     
   Hi everyone\!  
     
   I'm working on a farm automation project and would like to build my own Wi-Fi smart plug, similar to Tuya smart plugs, using an ESP32 and a relay module.  
     
   I want to remotely control 220V AC water pumps ranging from 750W to 1kW.  
     
   I have a few questions:  
     
   Is it possible to use a standard ESP32 relay module to switch these pumps directly?  
     
   Would you recommend using a power contactor instead?  
     
   How long could a standard relay module reliably operate without a contactor, considering the motor's starting current?  
     
   How do commercial smart plugs like Tuya handle inductive loads without an external contactor?  
     
   What components and protection would you recommend to build a reliable and safe ESP32-based smart plug for this application?  
     
   My goal is to create a compact, reliable, plug-and-play device suitable for long-term use on farms.  
     
   I'd appreciate any advice, wiring diagrams, or examples from your own experience.  
     
   Thanks in advance\!

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I want to remotely control 220V AC water pumps ranging from 750W to 1kW.  
     
   What controls those pumps today? Can you build interfaces to them so you can do the control, or do you need to replace something doing the control today?

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
   每次看到這種文，  
   我都覺得重點根本不在頻率，  
     
   你一個男人想做這種事情，一定是從中得到了愉悅的感覺，  
     
   但你敢不敢回答，你老婆在每次的性事中有獲得愉悅的感覺嗎？.  
   能免則免 甚至是排斥的心態下，  
   我幾乎可以斷定她就是沒有從中獲得任何快樂，  
   這樣的情況下不管是，一週三次，一個月一次，一年一次，  
   對你而言，這就是你爽的頻率，  
   對你老婆而言，這只是她完成非必要工作的頻率，  
   你們永遠不會有交集的

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rpg avec ia  
     
   Je souhaite me mettre aux rpg type d&amp;d depuis longtemps mais difficile de m'y mettre car pas de temps ni d'occasion ni de maître de jeu pour m'aider.  
     
   Je me suis d'y que l’ia pourrait m'aider voire remplacer le maître du jeu.  
     
   Qqn a l'expérience ?

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trash-to-Treasure ATCs  
     
   In November’s ATC swap I was able to make 4 ATCs with a trash to treasure/upcycle theme. This is one of my favorite ways to make ATCs.  
     
   I layer old packaging and scrap papers to create lots of texture. Then paint over it and decorate.  
     
   \[图片省略\]IMG\_90041231×1569 484 KB  
     
   \[图片省略\]IMG\_90051741×2283 959 KB  
     
   \[图片省略\]IMG\_90081375×1885 752 KB  
     
   \[图片省略\]IMG\_90111591×2117 863 KB  
     
   I had meant to take some in progress pics but forgot and only took a few  
     
   \[图片省略\]IMG\_89661315×1762 459 KB  
     
   \[图片省略\]IMG\_89671523×2070 666 KB  
     
   \[图片省略\]IMG\_89651253×1831 424 KB  
     
   \[图片省略\]IMG\_89621586×2041 749 KB

2. **发言者 2**（回复第 1 条）：These are so neat\!  I love seeing the process, too.  Between these, and some of the junk journalers here on LC, I’m starting to develop an appreciation for unconventional crafting materials.

3. **发言者 3**（回复第 1 条）：Oh wow, these are fantastic\! I especially love “resourceful” and “not my circus”\!

4. **发言者 4**（回复第 1 条）：This is a great way to add texture. Thanks for sharing the pic of them after painting, it really helped me understand how you achieved your backgrounds.

5. **发言者 5**（回复第 1 条）：I love them to bits. All that texture is so yummy and the end result looks wonderful. The Not My Circus card is my fave.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas  
     
   I wish everyone a Merry Christmas and a Happy New year\!

2. **发言者 2**（回复第 1 条）：Merry Christmas to you and to all\!

3. **发言者 3**（回复第 1 条）：Thank you and I hope you had a good Christmas\!

4. **发言者 1**（回复第 1 条）：\`I did. my daughter-in-law gave me two sweaters, a new coat also, some jewelry, also a shirt for everyone that had a grinch scene. All of it was very unexpected.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lac de Sainte-Croix \(France\)  
     
   Curious to hear your take on this photo; here’s my own perspective to start things off.  
     
   \[图片省略\]Lac de la Croix1920×1281 2.07 MB  
     
   Lac de la Croix \(ARW\)  
     
   This file is licensed \[Creative Commons, By-Attribution, Share-Alike\]  
     
   \(Deed - Attribution-ShareAlike 4.0 International - Creative Commons\).

2. **发言者 2**（回复第 1 条）：Not so sure if Adobe Lightroom/Photoshop edits are all that appreciated here, this being a FOSS board…

3. **发言者 1**（回复第 2 条）：If this is really the case, then I am on the wrong forum and I will leave the group.

4. **发言者 1**（引用未收录发言）：If it’s truly a problem, I will leave the group—though I would find that a pity, as there are few places like this one where there is still any real activity on the forum.

5. **发言者 3**（回复第 3 条）：\[图片省略\] 发言者 1:  
     
   If this is really the case, then I am on the wrong forum and I will leave the group.  
     
   That’s the wrong move. Better stay and start using proper \(FOSS\) software :rofl:.  
     
   \[图片省略\]20200713\_Frankrijk\_8229\_022000×1293 782 KB  
     
   20200713\_Frankrijk\_8229.ARW.xmp \(32,0 KB\)  
     
   or if you prefer drama:  
     
   \[图片省略\]20200713\_Frankrijk\_8229\_052000×1293 886 KB  
     
   20200713\_Frankrijk\_8229.ARW.xmp \(25,1 KB\)

6. **发言者 1**（引用未收录发言）：Bedankt voor je reactie, ik vind het ook een fijne groep maar ik werk heel graag met de TK Action plug-in in photoshop en daar zit net de fun voor mij. En over welk programma heb je het want er zijn er wel meerdere. Ik wil het wel eens een kans geven anders.

7. **发言者 4**（回复第 1 条）：Hello 发言者 1, the software mentioned above, is named Darktable. Me, i am working with RawTherapee, here my version of your great view:  
     
   \[图片省略\]20200713\_Frankrijk\_8229.ARW1920×1080 450 KB  
     
   20200713\_Frankrijk\_8229.ARW.jpg.out.pp3 \(18,7 KB\)

8. **发言者 4**（回复第 1 条）：2nd version: a little different whitebalance and a brighter foreground:  
     
   \[图片省略\]20200713\_Frankrijk\_8229.ARW-11920×1080 499 KB  
     
   20200713\_Frankrijk\_8229.ARW-1.jpg.out.pp3 \(22,2 KB\)

9. **发言者 5**（回复第 1 条）：How are y’all getting the raw file? When I try to, it tells me I have to log in or sign up to Dropbox.

10. **发言者 6**（回复第 9 条）：Had the same 发言者 5, but neglected and clicked away the message… a bit to my surprize, I could download the picture.

11. **发言者 7**（引用未收录发言）：I am always surprised how much dutch I can understand when reading it without having ever learned it \(and how little I understand when listening to it :sweat\_smile: \)

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Where is おはようございます used all day?  
     
   \[图片省略\]Screenshot\_20261219-1207221080×1207 105 KB  
     
    Does anybody know which “industries and workplaces” use おはようございます at any time of day? I’m assuming it has something to do with weird work hours or multiple time zones, but I couldn’t find anything on Google and I’m very curious\!

2. **发言者 2**（回复第 1 条）：I think it can be used as a general greeting when it’s the first time you see a person on a specific day.  
     
   Keep in mind that it does not actually mean ‘good morning’, even though that’s the most common daily use of the greeting. It literally means ‘to be/come/exist early’ \(はよう \+ ござる\).

3. **发言者 3**（回复第 1 条）：I hear it often at the elementary and junior high schools I work at and also at the university I studied abroad at.  
     
   I think it also might be more casually used? I always hear adults use the correct phrase associated with the time of day.

4. **发言者 4**（回复第 1 条）：A native Japanese speaker texted me おはようございます at 2pm once. I agree with 发言者 2 that it often is just the first greeting of the day \(for the first time you see/talk to someone that day\).

5. **发言者 5**（回复第 1 条）：This is knowledge from anime so take it with several grains of salt, but in 満月を探して, the main character is shocked to learn that in the music industry \(that she’s joining as a newcomer\) it’s customary to say おはようございます at all times of the day \(IIRC because a lot of people work unusual hours\).

6. **发言者 1**（回复第 1 条）：Very interesting, thank you all\!

7. **发言者 6**（回复第 1 条）：it’s also pretty standard in anything entertainment related at least, I’ve seen anyone from idols to hostesses doing that: basically they start their working day in the evening, and will use おはようございます in the evening.

8. **发言者 7**（引用未收录发言）：winner winner chicken dinner. this is common in most work environments

9. **发言者 8**（回复第 1 条）：Similarly, I had a co-worker get frustrated with me because I say おはようございます until 10:30, “8時言いました。もう忘れました？” \(You already said at 8am. Did you forget already?\)

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Grug Brained AI-Developer: An LLM appendix

2. **发言者 2**（回复第 1 条）：An LLM is the closest thing to a literal "complexity demon".

3. **发言者 3**（回复第 1 条）：&gt; grug say use LLM for:  
   &gt; - documentation \(but verify accurate\)  
     
   I feel like LLMs are actually very bad at writing documentation. It’s always too verbose and terrible at explaining what anything actually does.

4. **发言者 4**（回复第 1 条）：This is a step in the right direction, but every time I see more caveats and cautions around "responsible" LLM use, I can't help but think that it would be easier to just... not use an LLM.

5. **发言者 5**（回复第 3 条）：Counterpoint: no documentation.  
     
   I’ve never seen a barely documented closed source project in my life, let alone well documented, humans just don’t give a shit \(not developers necessarily, but the whole lifecycle\).  
     
   That’s part of a larger theme in my view. We’re “losing” to LLMs because we have mostly sucked at a lot of things, unfortunately.

6. **发言者 6**（引用未收录发言）：Avoiding boilerplate sounds nice but after decades we still haven't found out how

7. **发言者 7**（引用未收录发言）：&gt; boilerplate should be avoided  
     
   This is not generally true. I've seen far too many systems which are much harder to understand due to excessive boilerplate reduction. Some boilerplate is good, some is bad -- it depends.

8. **发言者 8**（引用未收录发言）：Pattern-matchy is a great way to put it. I find a lot of success with things like “I refactored component X to follow pattern A. Update components Y and Z to also follow pattern A”.  
     
   Debugging is a good call-out too - I’ve found LLMs are a genuine timesaver here, especially if it turns out to be something like a config issue or a dependency registration ordering issue.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vpnclient and neutrinet  
     
   What app is this about, and its version: vpn client 2.4~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\).  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   I am trying to set up a server at home to host some simple websites. I installed Yunohost on a raspberry pi and I got a vpn at neutrinet.b. I am now trying to get the vpn to work but I can’t get it to work. I uploaded a .cube file to the application. I don’t get any errors. But when I enable the application I get the following error.  
     
   The VPN is down \! Here are errors logged in the last few minutes  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   \[INFO\] Stopping OpenVPN client…  
     
   Share relevant logs or error messages  
   .

2. **发言者 2**（回复第 1 条）：given  
     
   \[图片省略\] 发言者 1:  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   Contacting neutrinet to get more information would ihmo be the first step.  
     
   can you share your .cube information after removal of credentials ?

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：告御状算不算中国特色政治文化\( ﾟ∀。\)  
     
   虽然说什么时候越级上访都是违反法律法规的，但告到首都部门，你的事就是会被重视。其他国家有类似的历史文化吗？  
     
   jp

2. **发言者 2**：有的吧  
     
   山上彻也直接把安倍晋三杀了，他的事就挺受重视的

3. **发言者 3**（回复第 2 条）：\[引用第 2 条\]  
     
   物理告状･ﾟ\( ﾉヮ´ \)

4. **发言者 4**（回复第 2 条）：\[引用第 2 条\]  
     
   这么说路易吉也算吧\(\`ヮ´ \)

5. **发言者 5**：上达天听嘛，古希腊古罗马那些文学不也是经常有国王出来主持公道的桥段

6. **发言者 6**：底层民众对皇帝和清官有幻想，甚至皇帝为平民做主的事情不是经常发生的吗\( ﾟ∀。\)  
     
   封建制度下，皇帝直接统御的是地主阶级官僚，而这些官僚是各地基层地主阶级的代言人。皇帝并不能够直接统治到一线，所谓“皇权不下县”就是这个意思。  
     
   所以最底层的被地主直接压迫的农民，唯一能够合法帮助他们“反抗”地主的就是皇帝；而皇帝在需要夺取地主阶级普遍利益的时候，也经常举着为底层农民谋权益的大旗收拢人心。  
     
   这在每一个封建国家都是会出现的现象。

7. **发言者 6**：比如说沙俄的时候，沙俄乡村的基础治理单位是村社。一个村社由当地的长辈或者长老进行说一不二的宗族式统治，向上要对当地的贵族交税或者出徭役。这些村社的“长老”差不多就是包税人，交够贵族的，剩下的都是自己的。  
     
   你说莫斯科的法律能直接管到村社里的人吗？显然是不能的。村社里的统治者真看你不顺眼，把你杀了是真没人问。阻止他这么干的主要原因是因为把你杀了就少一个人干活，而朝廷和贵族是按每年年初报上去人头数收税的，杀一个劳动力会让他的利益受损失。（所以相应的如果是把路过的客商杀了就没那么严重，村社上下会帮你瞒下去）  
     
   就这么一个黑暗的地方，作为社会最底层的一个小农民，唯一能指望的也只有抽象的沙皇了吧。  
     
   所以俄罗斯的告御状传统扎根也很深，对沙皇小爸爸的崇拜也很深。直到1917年农民们从贵族手里分到地以后，这种情况才开始有改观，但就是这样直到斯大林时期也仍然有去莫斯科“告御状”的人

8. **发言者 7**：告御状Petition不稀奇，请愿听没听说过？国王往台上一站，卫兵叫，有事要请愿的过来，一堆身着体面服饰的绅士太太就一个个排队陈情，陈情完国王当场判断交办。这活定期办，定期召集。

9. **发言者 8**（回复第 8 条）：\[引用第 8 条\]  
     
   其实本质上来说，那不是国王，而是知府，这本来就该是他的活\( ﾟ∀。\)

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：一直在用 deepseek，一个月下来也得几百块消费，我看到有人写过 opencode 我没用过不知道怎么样，还有哪些第三方的平台值得推荐吗?

2. **发言者 2**：目前就 open code 最划算 10 美金给 100 美金的额度

3. **发言者 3**：如果单纯看用量，opencode go 给十倍用量，分峰谷，但是速度只有二分之一不到，质量差不多那么回事吧，国内 IP 能用，支付也方便。如果你追求跟原版差不多的速度和质量，Fireworks Nexus 给到五倍谷价用量，但是中国香港和中国内地 IP 不能用，支付需要 VM 卡。

4. **发言者 1**：发言者 2   
   发言者 3   
     
   也就是说价格只有 deepseek 官方的 1/10?

5. **发言者 4**：\[链接隐去\]  
     
   10 美元换 300 美元的 deepseek 的使用额度呀

6. **发言者 5**：华为 DevEco Code  
   ollama pro  
   opencode  
   官网

7. **发言者 6**：opencode 是 10 刀，10 倍杠杆。但是不稳定，速度慢。TTFT 高。  
   ollama 是 20 刀，3 倍杠杆，但是东八区白天是闲时，速度和官网差不多。

8. **发言者 5**：官方 api 是综合起来的最优解，如果你追求性价比，不在意稳定性，首字和压缩，首推 opencode

9. **发言者 7**：闲 google ai pro

10. **发言者 8**：就我一个在用这个的吗？  
   \[链接隐去\]

11. **发言者 3**：发言者 1 不然呢，境外的计算资源丰富。

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 約砲軟件當掉？  
     
   拜託救我 只有我當掉嗎….  
   還是是我怎麼了    ？？？  
     
   凌晨1:42更新  
   本來好了又當掉？？

2. **发言者 2**（回复第 1 条）：不是有男友了？

3. **发言者 2**（回复第 1 条）：你多註冊幾個app啊 那就玩不完

4. **发言者 2**（回复第 1 条）：女生在一個年齡範圍內 不是根本回不

5. **发言者 2**（回复第 1 条）：完

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Advice needed - ATC 50 Active to replace aging NAP 135s?  
     
   I had my 135s recapped back in 2022, however recently the one of them is making an audible humming sound. Is it something to be concerned about? The humming is not constant but comes and goes. I can have it serviced again as I am happy with them driving the AE1s, however the new authorized dealer in Singapore don’t give me much confidence in their servicing department.  
     
   Alternatively, I had some thoughts of reducing the number of boxes and get an active ATC 50. Please do advice.

2. **发言者 2**（回复第 1 条）：You mean the box itself hums?  
     
   Most of my boxes \(including the 135s\) hum and it comes and goes, I guessed it has to do with the grid and should not be dangerous.

3. **发言者 1**（回复第 2 条）：Yes, one of the 135 hum and I am glad to hear that it is nothing serious.  
     
   When I redid the electrical wiring for the house, the electrician provided 8 mains with separate electrical circuits. Not sure if it helps but I was hoping it will give the units less interference.

4. **发言者 1**（引用未收录发言）：Good point, yes I will grab the 555PS if one comes along.  
     
   I will have more boxes in the store, currently 90/92 and NAP 180 are sitting idle. :laughing:

5. **发言者 3**（回复第 1 条）：Am I missing something here?  
     
   The AE1 classic a small standmount whereas the SCM50 a monster in comparison?

6. **发言者 4**（引用未收录发言）：I wouldn’t let room size put you off considering ATC active 50s.  
     
   I have an average size lounge and with my Naim 222 they are my end game\!  
     
   Paul.

7. **发言者 5**（回复第 6 条）：Yes, whilst big perhaps compared to typical standmounts, the SCM5o is only a medium sized speaker\( at least in my book\), without a particularly extended bass response, so may well suit smaller rooms.

8. **发言者 6**（回复第 6 条）：I’d agree with Paul, I also have active 50s in an average size lounge, driven with a 222. But, if you’re contemplating this sort of spending, you need to have a home demo, just to prove there’s nothing about the shape or construction of your room that causes problems. It’s what confirmed the choice for me.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：SUBVRSN - Music Visualizer  
     
   Hey everyone,  
     
   I’ve been working on a personal music visualizer, which I’m using to create videos for a 某社区 channel focused on deep and moody electronic music. The goal is to upload a video with a new track every week.  
     
       
       \[图片省略\]  
       
     
   The environment’s lighting and the content of the TV screen react to the music being played. Scripting is done in C\# and I’m using the Forward\+ renderer.  
     
   It’s using a custom run-time beat detection algorithm, which uses the FftSharp library for analyzing the frequencies of the audio signal. The audio is loaded at runtime, using the built-in mp3 audio stream.  
     
   The audio analysis data is fed into a DMX style controller, which drives the color and intensity of all of the lights in the scene.  
     
   For the video playback, I’m using the FFmpeg library, which allows loading .mp4 videos at runtime, and quickly switching between them.  
     
   The TV screen uses a custom visual shader for the distortion and transitions, and it’s complimented with an Area3DLight that also uses the video texture to emit light into the scene and create extra specular reflections.  
     
   Happy to answer any other question about the implementation :slight\_smile:

2. **发言者 2**（回复第 1 条）：发言者 1, using the video texture for both the screen and the room light is a neat touch. It should make the reflections feel part of the music.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：HellBoy Rig  
     
   Hey everyone\! I just finished a new Hellboy rig for Blender. It’s completely free to download, so feel free to play around with it and tag me if you animate something\! \[链接隐去\]  
     
       
       \[图片省略\]  
       
     
   \[图片省略\]Hellboy\_TestRender\_3.11500×1500 1.73 MB  
     
   \[图片省略\]Hellboy\_TestRender1.11500×1500 1.92 MB  
     
   \[图片省略\]Hellboy\_TestRender\_2.21500×1500 1.95 MB

2. **发言者 2**（回复第 1 条）：Cool.  
     
   Tho there is obvious clipping at the 0:27 mark.  
     
   But still good job.

3. **发言者 3**（回复第 2 条）：I’m not seeing any clipping at .27 mark. I am seeing the right hand appearing between the legs as the right arm swings backwards…

4. **发言者 4**（回复第 1 条）：Hey\! First of all, congratulations on the work you’ve done\! I just wanted to let you know that I took a quick look at it and noticed that the button to turn the bag’s visibility on or off isn’t working.

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Does anyone use the non-English versions of cppreference?  
     
   Other than the Chinese version of the site, which is still edited by some users, all the other languages are abandoned and a few are filled with spam. This is something the admins have been made aware of for months now and have not bothered fixing.\[0\]It also leads to a more general question. Are there any successful publicly editable non-English programming resources that people actually use or are most such attempts made by English speakers without actually checking if demand exists?\[0\]: \[链接隐去\]

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Iridium SBD 9603 module missed connection with iridium network  
     
   Hello everyone,  
     
   I'm using a Iridium 9603 modem by Rockblock trying to contact the iridium network to send a message, i know the modem is correctly communicating with the network since I get data from the network and in particoular, when i try to send a message mosdt of the case i got as response \(MO status\) the code 38, which according to the manual, means that the Iridium network is busy and i have to retry later after a time the Iridium network assign.  
     
   I wait the time, then i send the message and i get 38 and a waiting time again. Some time i got a code 0 which means the message was succesfully delivered but apparently there is no logic behind this behaviour, has anyone experienced something similar?

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Les sacs de survie qui se... non, on avait dit stop  
     
   Avec les fêtes de fin d'année qui approchent, quoi de plus fédérateur que la constitution d'un sac de survie en famille ?  
     
   \(Ce thread est la continuation d'une discussion déjà bien entamée dans la Shoutbox\).  
     
   Quelques points de départ pour être prêt à faire face à la prochaine catastrophe :  
     
   \[链接隐去\]  
     
       
         \[图片省略\]  
     
         croix-rouge.fr  
       
     
       
       \[图片省略\]  
     
   Préparer son sac d'urgence \| Croix-Rouge française  
     
     Face aux événements climatiques extrêmes comme une inondation ou un feu, il n’y a souvent qu’une seule solution: évacuer, avoir un catakit peut être utile.  
     
       
     
       
         
         
       
     
       
     
   Vous avez déjà pris quoi comme mesures ?  
     
   Combien de power banks et de Switch dans le sac de secours ?

2. **发言者 2**（回复第 1 条）：Je pense effectivement que je vais constituer une petite réserve stratégique sur ce modèle. La radio, les piles, les papiers, de l’eau et un peu d’argent, ça 某参与者 semble le minimum vital.  
     
   Après, la question c’est de savoir où je mets ça. Dans la pièce à bordel au dernier étage ? Sûrement pas dans la cave.

3. **发言者 3**（回复第 2 条）：Oui, dans la pièce à bordel en haut c'est parfait, c'est ce que j'ai fait aussi.  
     
   Faudrait que j'y monte les bouteilles de flotte aussi, stockées dans la garage comme j'ai fait, c'est pas malin en cas d'inondation.

4. **发言者 4**（回复第 1 条）：Pourquoi ne pas opter pour une radio sans pile, à manivelle ?

5. **发言者 5**（回复第 1 条）：J'ai 2 ressources dont je 某参与者 suis servi, le sac de survie statique similaire à ce qui est conseillé par la croix rouge mais aussi le sac de survie mobile \(il y a des doublons entre les 2\).

6. **发言者 6**（引用未收录发言）：\[图片省略\] 发言者 3:  
     
   200 balles  
     
   pour quel type d'arme? Fusil de chasse, sniper, Glock...?  
     
   :ninja:

7. **发言者 7**（回复第 1 条）：Parfait pour ce sujet  
     
       
       \[图片省略\]

8. **发言者 3**（回复第 7 条）：Non, pas du tout.  
     
   Si ton idée c'est de venir tout critiquer ou te foutre de la gueule des gens qui postent ici, tu devrais réfléchir à une meilleure utilisation de ton temps.  
     
   T'as au moins lu la réponse que j'ai pris la peine de t'écrire ?  
     
   Ah, et pas la peine de 某参与者 dire que j'ai pas d'humour, ou que j'ai pas compris : je suis super drôle, je suce un clown tous les matins \!

9. **发言者 8**（回复第 1 条）：tit question , pkoi des radios à piles ? et non à dynamo ?

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：One Strawberry Lane  
     
   A friend asked if I could make a small banner for his new house to surprise his wife. It sounded fun, and I had all the ingredients. Who can resist One Strawberry Lane. The banner says it all.  
     
   Ripstop nylon, nylon fabric, and lots of thread. It is about 9 x 14.5 inches. I’m usually not successful with machine embroidery;  I produce more tangles than smooth stitching. But the nylon was a dream. It should hold up for a couple of years outside, we do have hard winters and hot sunny months.  
     
   \[图片省略\]20261221\_1521321920×3413 1.13 MB

2. **发言者 2**（回复第 1 条）：Very cute\! I’m sure they’ll both love it.

3. **发言者 3**（回复第 1 条）：What a fun address\!  Very nice banner…the strawberry looks luscious and so bright\!

4. **发言者 4**（回复第 1 条）：It came out great\!

5. **发言者 5**（回复第 1 条）：This is so cute and graphic\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Last of the no-mo-color-hicans...  
     
   Finally a little rain came through. More tonight, then turning colder \(cooler for you polar types\) just in time for Christmas.  
     
   Done in Greycard; my biggest challenge here was putting a little separation between the bald cypress and the background. There’s a LOT of similarity in color, tone and texture in both, so it makes it a little challenging.  
     
   \[图片省略\]IMG\_7919-social1365×2048 1020 KB  
     
   IMG\_7919.CR3 \(31.7 MB\)  
     
   IMG\_7919.CR3.gcd \(3.6 MB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Reframed for thirds. That forced me to throw away the nice reflection.  
     
   Closer to the subject.  
     
   Spotlight on the dead wood.  
     
   Autumn colours.  
     
   Massive sharpenisation. Maybe too much…  
     
   Et voila:  
     
   \[图片省略\]Swamp\_PIX1547×2058 974 KB

3. **发言者 3**（回复第 1 条）：Couldn’t resist the mirror framing. Love the ridged texture on the water. Thanks for sharing\!  
     
   \[图片省略\]IMG\_7919\_DT58970×1455 557 KB  
     
   IMG\_7919.CR3.xmp \(237.4 KB\) \[DT 5.8\]

4. **发言者 4**（回复第 1 条）：ART:  
     
   \[图片省略\]IMG\_7919-11467×2200 2.62 MB  
     
   IMG\_7919.CR3.arp \(12.2 KB\)

5. **发言者 5**（回复第 1 条）：Definitely, Christmas Tree no more.   :slight\_smile:  
     
   \[图片省略\]IMG\_79191600×2400 1.59 MB

6. **发言者 6**（回复第 1 条）：Great shot… lots of colour to play with and plenty of contrast to be had. Tried to keep it realistic \(in my eyes\); RT 5.13 GHS pre-tone mapped and CIECAM chroma, contrast, red &amp; green saturation. Thanks for sharing\!  
     
   \[图片省略\]IMG\_7919720×1080 399 KB  
     
   IMG\_7919.jpg.out.pp3 \(19.2 KB\)

7. **发言者 7**（回复第 1 条）：\[图片省略\]IMG\_7919\_052000×2891 1.93 MB  
     
   IMG\_7919.CR3.xmp \(36,0 KB\)

8. **发言者 8**（回复第 1 条）：I think the main tools used here being crop and saturation curve’s brilliance tab…  
     
   \[图片省略\]IMG\_7919\_02400×2400 1.23 MB  
     
   IMG\_7919.CR3.xmp \(49.5 KB\)

9. **发言者 9**（回复第 1 条）：FerrumPix and GIMP 3  
     
   \[图片省略\]IMG\_7919\_fx FerrumPix and GIMP 3 \(jpegli\)2000×3000 1.14 MB

10. **发言者 10**（回复第 1 条）：\[图片省略\]IMG\_79191321×1980 1.2 MB  
     
   IMG\_7919.CR3.xmp \(11.1 KB\)

11. **发言者 11**（回复第 1 条）：I found interest along the side of the bald cypress.  
     
   \[图片省略\]IMG\_79191256×1880 338 KB  
     
   no XMP - dt 5.7 \(personal build - experimental\)

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Distrobox 2.0.0 released \(rewritten in Go\)

2. **发言者 2**（回复第 1 条）：I love distrobox\! Great piece of software for running a dev environment on top of an immutable distro.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[Genealogical apps\] Handling email and storage via YunoHost?  
     
   Discuss  
   Bonjour.  
     
   J’ai prévu de réactiver une version de YunoHost avec un logiciel de généalogie \(stockage, serveur SMTP, droits, etc.\). J’ai bien noté que l’application webtree était référencé.  
     
   Mais bon, habitué au python et à gramps depuis plus de 15 ans, je m’oriente plutôt vers l’image tiny-host de gramps-connect\[1\]. Pour l’instant avec l’aide du développeur principal, on contourne un peu les fonctions de gestion de YunoHost. C’est un paquet non-officiel, mais déjà testé.  
     
   N’étant pas forcément au courant des récents développements.  
     
   J’ai surtout de mal à me projeter pour un support du serveur SMTP et des media \(qui peuvent être divers et variés en généalogie\). Sur la sauvegarde via YunoHost je n’ai pas trop de soucis, c’est vraiment le choix de la gestion depuis gramps-connect ou via YunoHost.  
     
   Voilà, si quelqu’un qui utilse webtree via YunoHost pouvait m’éclairer sur ses solutions autour de la gestion des email et des documents \(dont images et videos\) externes.  
     
   \[1\] il existe deux frontend\(s\) \(minimum\) pour l’API-web de gramps  
     
   Cordialement,  
     
   Jérôme

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：为什么螺蛳粉不是臭的\(・ー・\)

2. **发言者 2**：因为臭的是酸笋\( ﾟ∀。\)

3. **发言者 3**：柳州本地的好像不臭

4. **发言者 4**：喜欢臭的去吃臭豆腐\( \`д´\)

5. **发言者 1**：酸嘢是谁想出来的\( ﾟπ。\)

6. **发言者 5**（回复第 5 条）：\[引用第 5 条\]  
     
   酸嘢怎么你了，我就爱\( \`д´\)

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tibo 刚发推说圣诞这波送两次额度重置，第一轮今天早上刚到，第二轮明天（27 号）早上 8 点前又要重置，太离谱了。  
     
   用力蹬啊！！！

2. **发言者 2**：奶奶的，周末也不让我休息，开蹬

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 會怕老嗎？  
     
   如題　我在等醫學研究進步  
     
   或是AI奇點來到  
     
   希望可以讓我的身體器官回春  
     
   例如眼睛  我還希望可以有努力工作的資本\*.\*  
     
   這方面如果研究成功應該是很大的商機吧  
     
   可惜我不是做研究的QQ  
     
   女孩兒們啊  男孩兒們啊  會怕老嗎？

2. **发言者 2**（回复第 1 条）：還好 必經過程

3. **发言者 3**（回复第 1 条）：別做夢了，整天在幻想AI

4. **发言者 4**（回复第 1 条）：變年輕是為了能上班喔，不愛愛了嗎

5. **发言者 3**（回复第 1 条）：他工具人很多

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：R.I.P. Clint  
     
   Sad news, we all knew it was close. My all time favourite actor Clint Eastwood has passed.  
     
   \[图片省略\]IMG\_1434480×480 24.9 KB

2. **发言者 2**（回复第 1 条）：Oh how sad, he was in some of my favourite films including The Outlaw Josey Wales.  
     
   He had some very unpretentious approaches to film making

3. **发言者 3**（回复第 1 条）：Legend gets thrown around far to often there days.  
     
   But I’m struggling to recall anyone who as both an actor AND a Director who has given so much joy, created debate and deep thoughts as a Director to movie fans the world over.  
     
   RIP to a true legend of cinema.

4. **发言者 1**（回复第 1 条）：There has never been, and never will be anyone as “cool” as Clint riding into town on his horse, wearing his poncho, Stogey in his mouth.

5. **发言者 4**（回复第 4 条）：Yes, just heard. The Outlaw Josey Wales, my favourite, and many other classics. What a star.

6. **发言者 5**（回复第 1 条）：So sad,so many memories.RIP Clint.

7. **发言者 6**（回复第 1 条）：RIP Clint. What a life story.  An amazing career with so many great moments\!

8. **发言者 7**（回复第 1 条）：Two Mules For Sister Sarah tonight.  RIP great man.

9. **发言者 8**（回复第 1 条）：One of the hollywood greats, r.i.p Clint.

10. **发言者 9**（回复第 1 条）：Ach, that’s such a shame. A true Hollywood icon and legend. Such a varied acting and directing career but IMO his peak as actor and director was Unforgiven.  
     
   Thanks for the films Clint

11. **发言者 10**（回复第 1 条）：Goodbye Biondo\!  
     
       
       \[图片省略\]

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bench mark tagging: views from Ireland welcome  
     
   Hi all,  
     
   I’ve asked on the UK forum how Ordnance Survey bench marks should be tagged: Tagging Ordnance Survey bench marks: three questions  
     
   One of the questions is about benchmark=yes. The wiki lists it as a mistake, but it’s used far more in Ireland than in the UK, on nearly 600 objects. I’d like to hear from the people who use it before anyone suggests changing it.  
     
   Please reply there or here, whichever suits you.  
     
   Thanks,  
     
   发言者 1

2. **发言者 2**（回复第 1 条）：I’ve not involved myself much with such marks. I would note that many such marks in Ireland are cut into stone walls, typically on landmark buildings. In the real world, I don’t think I’ve ever seen most of the mark types shown in the wiki.  
     
   I’ve notified \[某参与者\] about this thread.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Do you use C\# or GDScript?  
     
   Do you perfer to use C\# or GDScript when programming in Godot, or something else via GDExtension? Because all have pros and cons.  
     
   I personally use GDScript for Godot most of the time, and make small scripts in C\# when I need nuget package support such as SQL or something.  
     
   And if you use AI, don’t say anything please because that will derail the entire topic.

2. **发言者 2**（回复第 1 条）：I use GATE\+\+. It’s a superset of GATE, which is a superset of GDScript.  
     
   I used to use GDScript, but GATE\+\+ gives me more features while being GDScript compatible.  
     
   \[图片省略\] 发言者 1:  
     
   And if you use AI, don’t say anything please because that will derail the entire topic.  
     
   Smart.

3. **发言者 3**（回复第 1 条）：I use GDScript but plan on learning GDExtension next project, i think C\+\+ is enough for anything i’ll ever dream of

4. **发言者 1**（回复第 3 条）：only problem is C\+\+ is very hard to use and takes forever to use

5. **发言者 4**（回复第 1 条）：I would love to use C\# since it’s used in other software, more strongly-typed and static, but I heard most console porting houses/ templates only support GDScript and C\# web support always lags behind GDScript. Aside from that, C\# requires .NET SDK to be installed and it needs admin privilege on some computers

6. **发言者 3**（回复第 4 条）：i think that it’s a matter of learning how to use it well, ik godot might not be documented as well as other engines but it doesn’t mean it’s impossible, there are tons of information spread across the internet you can use to learn it

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Do you believe Anthropic is honoring opt-outs?

2. **发言者 2**（回复第 1 条）：Do YOU believe that Santa Claude’s naughty-or-nice list is used only for distributing Presents?

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OLED2C: free browser tool to turn images into C arrays \(and C arrays back into images\)  
     
   Hi everyone,  
     
   I made a free, open-source tool for small OLED and LCD screens like the SSD1306 and Nokia 5110. It runs in the browser, with nothing to install and no account.  
     
   Image to C array: drop in an image, pick a dithering style and copy the array for Adafruit\_GFX or U8g2.  
     
   C array to image: paste an existing array and see the picture without flashing a board.  
     
   Pixel editor: draw on the preview and the code updates as you go.  
     
   Try it: OLED2C — Image to C Array Converter &amp; Pixel Editor for OLED/LCD  
     
   Source \(MIT\): GitHub - 发言者 1/oled2c: OLED2C: turn images into C arrays for OLED &amp; LCD screens, and C arrays back into images. Free browser tool for Arduino, ESP32, STM32 and Pico. · GitHub  
     
   I'd love honest feedback. Where do you get stuck, and which display or format is missing?  
     
   \[图片省略\]

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   feedback  
     
   Looks as good as the original. image2cpp

3. **发言者 3**（回复第 1 条）：发言者 1 provided a comparison table for OLED2C vs. alternatives like image2cpp:  
     
   \[链接隐去\]

4. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   You're right  
     
   I don't need you to tell me I am right about you posting misleading computer generated statements. Any robot can churn out copy/paste. Be human. Care.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   老妹啊  
     
   我來平衡打擊了  
     
   首先我知道老公這樣讓妳很痛苦  
     
   但是 我依我身邊的經驗 給妳個參考  
     
   我親戚 男方三個 長期酗酒  
     
   後來大病一場後 迷途知返 變得很顧家  
     
   但 其中兩位很快就癌症下車了 另一位雖然還存在 但精氣神很差好不了  
     
   但除此之外 孩子孝順 家族親友關係非常團結融洽 所以三位的老婆至今也都過得很幸福愜  
   意  
     
   我不是要建議妳怎麼做 只是要跟妳說 人 有可能變壞 也有可能變好  
     
   做決定前審慎評估 當然啦 如果沒啥好留戀的話 離婚也不失是好選項  
     
   未來的事 誰知道呢  
   ----  
   Sent from Be某社区 on my iPhone 13

2. **发言者 2**（回复第 1 条）：等等..你的case 明明就是鬼故事吧

3. **发言者 2**（回复第 1 条）：酗酒--&gt;大病--&gt;登出，等於他老婆不是要照顧酒鬼就

4. **发言者 2**（回复第 1 条）：是照顧病人，然後過沒幾天好日子人又沒了

5. **发言者 2**（回复第 1 条）：還2/3 的機率，想到就抖

6. **发言者 3**（回复第 1 条）：壽險是個好東西

7. **发言者 4**（回复第 1 条）：重點是要等到大病，要不要把他們三個的大病年紀都寫

8. **发言者 4**（回复第 1 条）：出來供參考

9. **发言者 5**（回复第 1 条）：好傳統的想法！ 建議如果自身沒啥才能，甘於如此平

10. **发言者 5**（回复第 1 条）：淡過一生也罷，如自己能過得更舒適，離開更好。

11. **发言者 6**（回复第 1 条）：寡婦被男方家庭綁著有比較好？外人覺得有財產花很爽

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[CHERCHE\] Star Wars: Bordure Extérieure - Affaire en Suspens  
     
   Petite bouteille à la mer : je suis à la recherche de l'extension Affaires en Suspens pour le jeu de plateau Star Wars: Bordure Extérieure en français, et pour le moment je fais chou blanc dans les crèmeries habituelles \(y compris sur les sites de seconde main\).  
     
   Quelqu'un aurait ça \(en bon état et complet\) et serait prêt à s'en séparer pour un prix raisonnable ?  
     
   \[图片省略\]image1000×1000 196 KB

2. **发言者 2**（回复第 1 条）：Tu as tenté de poser la question sur Cwowd ou Tric-Trac aussi ?

3. **发言者 1**（回复第 2 条）：Non, je vais regarder, thanks.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Star Wars: Bordure Extérieure  
     
   Je ne connais pas le site, mais : \[链接隐去\]

5. **发言者 1**（回复第 4 条）：Déjà vu, et c'est une arnaque.  
     
   Pour info, ma demande initiale vise ceux qui seraient en possession de l'extension \(ou qui connaissent quelqu'un\). Pour les skills Google, je me débrouille. :wink:

6. **发言者 3**（回复第 5 条）：Oops désolé.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crocheted Granny Hen  
     
   I made this for my mom\! This is my third crochet project. I just finished making her and I’m really proud\! She looks so cute\!  
     
   \[图片省略\]IMG\_20261220\_2159255661920×2036 557 KB  
     
   The best thing about this was all my supplies were from my stash  except for the yarn for the beak. I had to go to dollar tree today to see if they had anything that would fit the color scheme and they did\! So in total this cost me $1.50.  
     
   \[图片省略\]IMG\_20261220\_2158439771920×1843 468 KB  
     
   \[图片省略\]IMG\_20261220\_2159342321920×2073 791 KB  
     
   From this pattern:  
     
   \[链接隐去\]  
     
   I’m a little worried she won’t care about it because it’s a stuffed animal but I see it as more of an art piece? She loves chickens and warm autumn-inspired stuff.

2. **发言者 2**（回复第 1 条）：So cute\! I’m sure your mom will love it and that color scheme is great and can stay on display all year.

3. **发言者 1**（回复第 2 条）：Thank you\!

4. **发言者 3**（回复第 1 条）：Oh my word, this is adorable\!\!\!  
     
   Hopefully this won’t happen but if your mom turns her nose up at it, take it back and I’ll buy it from you :smiley:

5. **发言者 4**（回复第 1 条）：So cute\! Who wouldn’t want their own emotional support chicken? It is a very thoughtful gift. If it helps, think of it as a very fancy pillow, or a soft sculpture, rather than a stuffed animal \(not that there is anything wrong with a stuffed animal at any age\).

6. **发言者 1**（回复第 5 条）：Thank you\! Yes I am hoping she’ll see it as a fancy pillow/soft sculpture. It’s somewhat large- about a foot long.

7. **发言者 1**（回复第 4 条）：Thank you\! :heart:

8. **发言者 5**（回复第 1 条）：This is adorable\!

9. **发言者 6**（回复第 1 条）：Guess what. THAT CHICKEN BUTT\! I am a sucker for a granny stitched thing and this chicken works so well with it. Adorable\!

10. **发言者 7**（回复第 1 条）：Great job\!  
     
   I couldn’t tell the scale from the photo, but if it’s that large, that’s impressive\!  
     
   I love the colors and the granny square idea.

11. **发言者 1**（回复第 9 条）：Thank you\! Lol she got a huge badonkadonk. :laughing: I’ve been admiring granny square stuffies for a long time so of course I needed to get to it\!

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Längste Spielzeit  
     
   Über ein Gamestar video gestoßen mit Spielzeiten.  
     
   Das brachte mich dazu mal nach zu sehen was es laut aktuellem Steam bei mir ist.  
     
   Meine top 3 nach Längster Spielzeit \(zumindest da wo ich es nachprüfen kann\)  
     
   \[图片省略\]image744×439 112 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\]steam927×428 163 KB

3. **发言者 3**（回复第 1 条）：\[图片省略\]steam1414×672 89.1 KB  
     
   Aber eigentlich ist es WoW. Dafür hab ich allerdings keine Account-übergreifende Spielzeitangabe.

4. **发言者 4**（回复第 1 条）：\[图片省略\]image782×448 105 KB  
     
   Spiele die immer im Hintergrund liefen. :beanlurk:  
     
   Wobei das dann ja nicht Spielzeit ist :beanjoy:

5. **发言者 5**（回复第 1 条）：FIFA 26 Jahre am Stück :simonhahaa:

6. **发言者 2**（回复第 5 条）：\[图片省略\] 发言者 5:  
     
   FIFA 26  
     
   \[图片省略\] 发言者 5:  
     
   Jahre am Stück  
     
   Aber das ist doch erst letztes Jahr rausgekommen :simonhahaa:

7. **发言者 6**（回复第 1 条）：über 2.000 Stunden und 20% der Achievements :fuerdaswasesseinwill:  
     
   \[图片省略\]125051080×851 170 KB

8. **发言者 7**（回复第 1 条）：\[图片省略\]image1892×910 106 KB  
     
   ohne Quake wäre es sogar 3 mal Monster Hunter :simonhahaa:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird

9. **发言者 4**（回复第 8 条）：\[图片省略\] 发言者 7:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird  
     
   Jupp. Bei mir Total Played Games 8,188 :beanjoy: \(die Zahl ist womöglich erst ab LotV :beanlurk: \)  
     
   Ist aber auch über 16 Jahre

10. **发言者 5**（回复第 6 条）：Von FIFA 2001 bis jetzt FIFA 27, sind es 26 Jahre :ugly:

11. **发言者 8**（回复第 1 条）：Wie komme ich denn zu dieser Ansicht in Steam? :beanthinking:

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：saturation curve: small tip for dramatic skies  
     
   use the brilliance tab to brighten less saturated, darken more saturated areas  
     
   before:  
     
   \[图片省略\]image1274×664 107 KB  
     
   after:  
     
   \[图片省略\]image1274×664 170 KB  
     
   enable the guided filter to avoid increasing noise  
     
   before:  
     
   \[图片省略\]image1274×737 173 KB  
     
   after:  
     
   \[图片省略\]image1274×737 148 KB

2. **发言者 2**（回复第 1 条）：Works like a charm, no need for guided filter in my play-raw case…  
     
   Thanks for the tip\!

3. **发言者 1**（回复第 2 条）：My image was quite noisy, taken at dusk with a 1-inch sensor.

4. **发言者 2**（回复第 3 条）：Yeah, which made it the perfect example, otherwise I might have missed even trying the guided filter. It brought down the clouds structure way too much in my case.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 channel recommendations for JLPT N2 聴解 mock exams?  
     
   After doing a couple of JLPT N2 listening mock exams, I’ve noticed my grade varying a lot from 40% to 60% of correct answers, and I was left wondering what’s the true accuracy of some of these mock exam channels on 某社区.  
     
   Does anyone have recommendations on channels that get it really accurately?

2. **发言者 2**（回复第 1 条）：I did that for n4 and i think it helped me. But that was for n4 and not n2

3. **发言者 1**（回复第 2 条）：I did for the past exams as well, but with N2 it just seems that a lot of the videos I click \(and there’s a thousand channels\), the difficulty changes drastically. But yea, it still helps either way. Worst case scenario I can just try to find the channel that posts the hardest mock exams and go by that

4. **发言者 2**（回复第 3 条）：You can try migii jlpt listening section too. But that varies too

5. **发言者 3**（回复第 1 条）：I have used this channel for N4 and N3 practice tests and it was pretty accurate imo. They only have one N2 test available at the moment though: The Nihongo Nook.

6. **发言者 4**（回复第 1 条）：Have anyone tried JLPT Test? I’ve heard many recommendations for this channel, but I wonder if the difficulty of the tests matches with the real ones \(especially N2/N1 level\).

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scheme Index \(R7RS large \+ SRFIs\)

2. **发言者 1**（回复第 1 条）：Also from the same author: \[A modification of an HTML5 version of R⁷RS\]\(\[链接隐去\]

3. **发言者 2**（回复第 1 条）：Great contribution\!

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Anonymisation/suppression de compte  
     
   Discuss  
   Bonjour,  
     
   Je souhaite que mon compte soit anonymisé et mes infos personnelles purgées de la base de données.  
     
   Merci. Bonne continuation.

2. **发言者 2**（回复第 1 条）：C’est fait \!

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看国产自拍，女方比较敬业（正不正经先不谈），喊对白比较投入，喊顶到肚子了肚子太小了容不下大\*\*\*\*  
     
   男方来了一句“那你要是良子不就容下了”  
     
   \(╬ﾟ∀。\)byd气笑了，我tm抬杠都说不出来纯度这么高的的话

2. **发言者 2**：取岛用岛

3. **发言者 1**：还有虽然我是东北人，但是tm东北人和天津人能不能禁止搞黄啊\(╬ﾟ∀。\)，东北话男s和天津话女m是谁想出来的逆天组合，一部片子里得有半部听你俩搁那满嘴长牙净唠b嗑

4. **发言者 1**：还有做ai换脸这帮人  
     
   你平常换个明星啥的人之常情  
     
   换个网红啥的也算是个正经xp  
     
   换个女优上去我就当你想看这女优演这题材了  
     
   nmd什么叫你把训狗那个潘宏的脸换男主上了  
     
   是这么个狗奴调教吗我请问了

5. **发言者 3**：拍片的有自己的艺术追求这是好事  
     
   但是已经被互联网腌入味了\|д\` \)

6. **发言者 4**（回复第 4 条）：\[引用第 4 条\]  
     
   笑喷了

7. **发言者 5**（回复第 4 条）：\[引用第 4 条\]  
     
   \(\`ヮ´ \)σ\`∀´\) ﾟ∀ﾟ\)σ

8. **发言者 6**（回复第 3 条）：\[引用第 3 条\]  
     
   这也太有艺术追求了\(\`ヮ´ \)给我看感兴趣了，请

9. **发言者 7**：炸绷了･ﾟ\( ﾉヮ´ \)

10. **发言者 8**：难绷

11. **发言者 9**：\(\`ヮ´ \)

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：用不完了，做点啥好呢？

2. **发言者 2**：啥重置，codex 上一次重置是 20 号，这叫自然恢复

3. **发言者 3**：开蹬

4. **发言者 4**：大周末的不给自己制造焦虑，就当重置了一次

5. **发言者 5**：明天 8 点前还有一次重置？ 准？

6. **发言者 6**：发言者 2 确实重置了

7. **发言者 7**：没啥用，额度减半了

8. **发言者 2**：发言者 6 tibo 管这叫重置但实际就是自然恢复

9. **发言者 8**：俩 plus5 小时限额根本蹬不完啊，

10. **发言者 9**：重置卡要浪费了

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 聖誕節好冷  
     
   今天聖誕節，看大家都成對出門  
   但今天真的有夠冷又下雨  
   根本完全不敢離開棉被  
     
   這些離開床的其實都是勇者吧？  
   雖然晚了但還是祝大家聖誕快樂

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim cable 00-010-0247 - NSC222 to NAP 250DR  
     
   hi,  In my study system I have an Atom HE connected to a 250DR currently using a cheapish 2XLR&lt;&gt;1XLR cable off ebay.  It is working ok, but just wondering if using the “proper” Naim cable will sound better.   There does not seem to be much information about concerning the build of the NC to old classic cables.  
     
   There is an image on the AudioT website of the cable 0247 that looks like the three XLR connectors are of the Super Lumina type, which i think would be good \(my main system is full loom super lumina\). Trouble is i don’t know if the web guys at AudioT have just grabbed a generic “naim cable” image to use or if that is truly the cable.  
     
   However there is also an image of the similar 0246 cable \(DIN4&lt;&gt;2XLR\) on ebay which look like pretty cheap cable/connectors have been used for that cable.  
     
   Does anyone have experience of the 0247 cable or indeed have pictures?  
     
   Just trying to decide if its worth spending £260?  
     
   thanks  
     
   Kevin

2. **发言者 2**（回复第 1 条）：I used a 0247 cable for a few months when I had a 222 into a 250DR. Since I got an NC250 is has been stashed in a drawer somewhere, if I find it, I will post a photo for you. I was very happy with it—it was well made.  It has 3 good-quality XLR plugs; I’m not sure if they are  the same as the Super Lumina ones.

3. **发言者 3**（回复第 1 条）：\[图片省略\]IMG\_1450734×719 83.6 KB  
     
   Those look like the ones with mains cable in the interconnects. :thinking:

4. **发言者 4**（回复第 3 条）：Thats them \! The ones I bought from my dealer to go from 252/SC to my jew Nap 350s were ok to get me going. But the cable is nothing special for £250.  
     
   After a few months I tried some other cables and ended up with Chord Sarum. \( mildly\) interestingly,  the box said they were for naim nap 300?

5. **发言者 5**（回复第 3 条）：I have an interconnect between Snaps and BD160 which is 3 core mains flex, it helpfully eliminates the risk of linking the 24V supplies together.  
     
   The capacitance per metre \(signal to ground\) of such a cable is also half that of a SNAIC which is advantageous for the 12N preamp that drives it.

6. **发言者 5**（引用未收录发言）：Which I very much agree with and for those who may scoff at it being “mains cable” - it has good reasons for being chosen.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Addresses and tagging for connected buildings  
     
   The guidance I’ve seen for this has typically been for terraced houses, which I don’t think this qualifies as. Initially, I used building parts, but later found that the wiki discourages this for individually addressable buildings and found that this doesn’t render properly. My question is: since the sections of this building are clearly structurally separated, and have individual addresses, does it make sense to map them each as individual buildings sharing nodes, or is this incorrect since at street level it’s meant to look like one cohesive building and doesn’t differ in height or architecture? Pictures below for context.  
     
   \[图片省略\]IMG\_56361290×1899 388 KB  
     
   \[图片省略\]IMG\_56381080×644 80.4 KB

2. **发言者 2**（回复第 1 条）：If you can clearly distinguish 2 buildings in the aerial image you can map them as separate buildings in OSM, too. If that is not the case, you can map 1 building and set 2 separate entrance nodes which will then get the address information. Alternatively you can set 2 separate adress nodes into the building \(preferably close to the entrances\) and give them the address.

3. **发言者 1**（回复第 2 条）：Got it, so separate buildings with separate addresses should be fine here because it’s obvious on the roof?

<!-- samples:end -->
