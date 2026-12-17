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

<!-- intake-request:intake-e840362c18eb48d8b01dea96bba3b418 -->
<!-- samples:start -->

采集时间：2026-12-18 01:00:32（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Signal from setter boilerplate  
     
   Godot Version  
   4.7\+  
     
   Question  
   ls there any way to reduce the boilerplate for emitting changed signals from setters?  
     
   var my\_variable:  
     set \(value\):   
       if value \!= my\_variable:  
         variable\_changed.emit\(\)  
         my\_variable = value

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：ToneField, un instrument virtuel génératif pour Mac et Windows  
     
   Article publié sur :			ToneField, un instrument virtuel génératif pour Mac et Windows - 某社区.fr  
     
   Misant sur une approche minimaliste et une prise en main à la portée des novices de la compo musicale, ToneField est un instrument virtuel génératif pour Mac et Windows. Un chouette outil pour faire des « blips » et des « bloups » sans écrire la moindre note et sans avoir besoin de connaître le solfège. Fan de TonePad Pro…

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：YunoCheck app for checking in android, for update or problems, from outside  
     
   This app is created with ai, it’s vibe code…  
     
   But it work… it’s created with buddy \(github\) and with antigravity as engine.  
     
   Take a look, it doesn’t garantie a thing… but check it and use it, modify o whatever you want  
     
   YunoCheck-1.2.apk - Nextcloud for the apk  
     
   YunoCheck-1.2-source.zip - Nextcloud for the source code  
     
   Uploaded to github  
     
         
       
         
       Repository  
       
         
           
         发言者 1/YunoCheck  
         
     
       
         
     \[图片省略\]  
     
     GitHub - 发言者 1/YunoCheck: External security &amp; configuration auditor for...  
     
       External security &amp; configuration auditor for YunoHost installations \(Android, EN/FR/ES\)

2. **发言者 2**（回复第 1 条）：I may try it someday \(but not today\), but why isn’t the code on a git repository somewhere ?

3. **发言者 1**（回复第 2 条）：Uploaded… avaible in github

4. **发言者 3**（回复第 1 条）：Wow, it would be nice to have it on f-droid.

5. **发言者 4**（回复第 1 条）：We at F-Droid do not allow Vibe Coded apps. Whatever have gone through are being kept an eye on, but vibe coded apps are prohibited.

6. **发言者 5**（回复第 1 条）：I don’t wanna be mean, but offering a suspicious apk, not mentioning it’s vibe-coded in the git, not mentioning it’s a testing sofware, etc.  
     
   I think the intention is good, but the practices might not.

7. **发言者 2**（回复第 1 条）：I sometime vibe code small things, and I always start the README with some sentence like  
     
   :high\_voltage: Vibe-coded — This application was entirely coded by an IA.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：･ﾟ\( ﾉヮ´ \)

2. **发言者 2**：\( ﾟ∀。\)好老好可爱

3. **发言者 3**：致……？\( ﾟ∀。\)

4. **发言者 4**：感觉年轻了二十岁\(￣∇￣\)

5. **发言者 5**：\( ﾟᯅ 。\)不要骂我。没看清，脑补成这样  
     
   \(´・ω・\`\)　　　　\(〃・∀・〃\)  
     
   "..b里..."　　　　　"....哔里.."  
     
   　　　　　\(　　\)

6. **发言者 6**：可爱捏

7. **发言者 7**（回复第 5 条）：\[引用第 5 条\]  
     
   ･ﾟ\( ﾟ∀。\) ﾟ。

8. **发言者 8**（回复第 5 条）：\[引用第 5 条\]  
     
   ？！b里哔里！？

9. **发言者 9**（回复第 5 条）：\[引用第 5 条\]  
     
   抓bog啊愣着干什么\(\`ヮ´ \)

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Should usage or service be used at terminus stations?  
     
   In England usage=main \(or usage=branch\) is usually used for all platform tracks:  
     
   \[图片省略\]Screenshot\_20261217\_113308658×716 322 KB  
     
   Here at London Euston, usage=main is used for all platform tracks.  
     
   In most places, however, service=siding is used for those tracks that don’t go “straight” to the main line tracks when exiting the station.  
     
   \[图片省略\]Screenshot\_20261217\_1135181114×589 208 KB  
     
   Gothenburg as an example. This is common across mainland Europe.  
     
   Which of these methods is “correct”? It is usually hard to determine which tracks should be usage, so tagging all of them as such would be helpful. However, that means tagging tracks with lower speed and less overall use as usage=main, which could be misleading.  
     
   \[图片省略\]Screenshot\_20261217\_114455432×834 183 KB  
     
   Here at York, some tracks that I would consider “sidings” are tagged with usage=main.  
     
   I would like some consensus on this, as there is nothing about this on the wiki.

2. **发言者 1**（引用未收录发言）：Thank you, I may have read this before, but it unfortunately doesn’t really answer the question. It says nothing about tagging tracks that do turn at a switch with usage=main \(which does happen\!\).

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 外送師還沒到嗎  
     
   欸欸欸乳頭啦～  
     
   從下單到現在已經過了三十分鐘了  
     
   十分鐘的車程三十分鐘還沒到  
     
   是在搞啥啦  
     
   我還沒吃晚餐肚子很餓欸  
     
   氣到想給負評

2. **发言者 2**（回复第 1 条）：想給就給

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Can You Sign into \[链接隐去\]  
     
   I'm seeing a "This Apple Account has been locked for security reasons", which I've never seen before.It redirects me to the password reset page, which is 503ing.While my account may be locked - I wonder if this may actually be an underlying auth outage rather than just a "locked acocunt".

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[图片省略\]

2. **发言者 2**：烧一部迈巴赫将拥有一个纯原厂迈巴赫方向盘

3. **发言者 3**：可以搞个迈巴赫的轮毂

4. **发言者 4**：搬多少砖 也开不是，你的让人为你搬砖

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Exploring CPU Caches

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Proxy visibility automator  
     
   Hi guys,  
     
   I just released my newest add-on: Proxy Visibility Automator  
     
   It saves a little time if you want to change the visibility of an object depending on the visibility of another object. So if the master object is visible, the proxy object becomes invisible \(by a driver added by the add-on\).  
     
   Tutorial:  
     
       
       \[图片省略\]  
       
     
   Superhivemarket: \[链接隐去\]  
     
   Have a great day,  
     
   发言者 1

### 讨论 11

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

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can a 55-inch smart TV show accurate color for photo editing?  
     
   I shoot raw with a DSLR and have been editing everything on an old laptop screen that shows colors nothing like what other people see. I want to move to a larger display and a 55-inch smart TV is much cheaper than a dedicated monitor of that size. The set would be used for photo work on a computer, not for watching shows. My worry is that TV panels are tuned for video, so skin tones and shadow detail may look off, and I don’t know whether these sets can be calibrated well enough for editing or whether they handle a computer signal without heavy processing. I have no colorimeter yet and would be working in a room with a window behind the desk. Has anyone here used a 55-inch smart TV as an editing display, and what did you have to change on the set to make it usable?

2. **发言者 2**（回复第 1 条）：Possible, but I imagine the uniformity will not be particularly good. Try to calibrate it with some colorimeter.

3. **发言者 3**（回复第 1 条）：Theoretically, yes, it can be accurate enough, but since you have no colorimeter it becomes a tricky exercise. They are definitely not designed for this purpose. Also, the viewing distance will be weird for photo editing.  
     
   I would just get a mid-tier monitor that comes with decent color reproduction \(not necessarily pro grade\), if you limit the size they are not that expensive.

4. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   Theoretically, yes, it can be accurate enough, but since you have no colorimeter it becomes a tricky exercise. They are definitely not designed for this purpose. Also, the viewing distance will be weird for photo editing.  
     
   It’s actually better IMO, it’s almost like you are looking at an A3 print all the time :smiley:

5. **发言者 5**（回复第 1 条）：I use a 42" calibrated annually with a colorimeter \(panels can drift over time.\)  It works well enough for hobby use, but I wouldn’t trust it for professional cases where I had to do colour matching.  
     
   My only bit of advice: don’t buy the cheapest one you can find - with cheaper panels the backlight intensity can vary quite a bit from one region to another.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Capybara with Bread plush  
     
   \[图片省略\]IMG\_20261214\_115353458\_HDR \(1\)1542×2014 548 KB  
     
   I made another capybara but with a bread… Thing. The kit I bought came with two. This one turned out way better\!  
     
   \[图片省略\]IMG\_20261214\_115328201\_HDR \(1\)1920×2497 676 KB  
     
   \[图片省略\]IMG\_20261214\_115404796\_HDR \(1\)1608×2262 570 KB  
     
   \[图片省略\]IMG\_20261214\_115350038\_HDR \(1\)1696×2325 655 KB  
     
   Thanks for looking\!

2. **发言者 2**（回复第 1 条）：Just too cute\! The bread thing is killing me\!:rofl:

3. **发言者 3**（回复第 1 条）：STOP\!\!\! :rofl: This is beyond amusing.

4. **发言者 4**（回复第 1 条）：does this make him inbred? :smiley: :smiley:  
     
   seriously cute\!

5. **发言者 3**（回复第 4 条）：I just snorted so loud at this response :laughing:

6. **发言者 5**（回复第 1 条）：So cute\! You are kicking butt at these Amigurumi\!

7. **发言者 6**（回复第 1 条）：That is incredibly cute\!  
     
   And looking at the size of capybaras I can’t stop wondering who would bake such a massive bread.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Quaternion Multiplication Working with p \* q but not p \* q \* p-1  
     
   Godot Version  
   4.8  
     
   Question  
   Hi,  
     
   I am trying to make a game that uses a quaternion and radius to store a player position.  
     
   3Blue1Brown taught me that to rotate a quaternion, q,  one needs to multiply it via the formula, p \* q \* p-1. However when I tried to do it in code nothing happens; it prints the Identity Quaternion, whereas my code works with I do p \* q.  
     
   func \_unhandled\_input\(event: InputEvent\) -&gt; void:  
   	if event is InputEventMouseMotion:  
   		var angle: float = -event.relative.x \* mouse\_sensitivity  
   		var q: Quaternion = Quaternion\( 0, sin\(angle\) , 0, cos\(angle\) \)   
   		var q\_inverse: Quaternion = q.inverse\(\)  
   		self.orientation = q \* self.orientation \* q\_inverse \# Doesn't Work  
   		print\(self.orientation\)

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Muso 1  
     
   Hi, is it worthy to buy Muso first generation at the end of 2026? I read some old posts about problems with WiFi which is the only connection option for me. All I want from it is 1 radio station and access to HDX, occasionally BT. I don’t care about any streaming services as I don’t have account with any of them and never will for obvious reasons.

2. **发言者 2**（回复第 1 条）：I don’t run a muso or hdx so these are general points.  
     
   Can you run a lan cable to a nearby plugged in access point that wifi connects back to your router. Do you already have the hdx?  
     
   With a muso, you could replace the hdx with a usb ssd drive direct in to the muso. The downside is that you need to copy your existing library or rip new content on a pc before plugging in the ssd.

3. **发言者 3**（回复第 1 条）：I use a Gen 1 Naim for Bentley Mu-So in almost exactly that way \(from the Core server, for one or two i-radio stations, and airplay\) and it works well. Wifi range is more limited that the Gen 2 but you could use a WAP such as an old Airport express if it’s an issue.

4. **发言者 1**（回复第 3 条）：Thanks Richard,  that’s good to know. It will be in room above router so fairly dirty distance through sealing/floor for signal to travel.  Networking is not on my skill list so I’m not sure what the last sentence refers to.

5. **发言者 3**（回复第 4 条）：WAP = Wireless access point.

6. **发言者 1**（回复第 5 条）：I looked it up and if l understand correctly it’s additional router which need to be connected by cable and then sending WiFi signal.  That means I still have to drill holes somewhere which I’dhave to do to connect the Muso directly anyway.  :thinking:

7. **发言者 2**（回复第 6 条）：Not really if you have a plug point near to the Muso. The access point plugs in to the wall power socket. The muso is connected by a short cable to the access point.  The access point then connects by wifi back to the router.  
     
   \[图片省略\]IMG\_25571920×1440 436 KB  
     
   30.00 pounds ish.

8. **发言者 1**（引用未收录发言）：Thanks 某参与者, this is what I was looking for,  to find out it can still connect over WiFi and work fine for most of the time. Generally,  I’m just trying to justifyspending extra money to fix nonexistent problem,  coz my little Marantz works fine and as a bonus includes CD player…

9. **发言者 1**（回复第 7 条）：So it’s now dragging Internet over power cables? My mum has something what use power network and it’s affecting sound very noticeably.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Impossible to log in Nextcloud 35.0.4  
     
   What app is this about, and its version: NextCloud 35.0.4~ynh1  
     
   What YunoHost version are you running: 12.1.43 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I can no longer connect to YunoHost.  
     
   I have many errors, the most frequent is “Too many requests”, that I solve using the php occ security:bruteforce:reset 192.168.1.254 command.  
     
   One other bug I have is about some javascript loading :  
     
   Erreur dans les liens source : No sources are declared in this source map.  
   URL de la ressource : \[链接隐去\]  
   URL du lien source : modulepreload-polyfill-BxzAKjcf.chunk.mjs.map  
     
   One other error I have is that I can log in, but have to re log in on each click, as if no cookies were read by the system. \(I got an error 303 and have to log in\)  
     
   All of this happened just after I upgraded NextCloud to 35.0.4~ynh1  
     
   Share relevant logs or error messages  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   hastebin

2. **发言者 1**（回复第 1 条）：Note that it seems that only my “admin” account can not log in via a web browser.  
     
   \(I tried on Firefox and Chrome on my computer, and Firefox on my phone\).  
     
   My mobile NextCloud app can be logged in, and other users can also be logged in…

3. **发言者 1**（回复第 1 条）：I managed to disable TOPT on my admin account, and now, everything works…  
     
   I think there is a bug somewhere, but at least, I can connect :sweat\_smile:

4. **发言者 1**（回复第 1 条）：The final solution was to disable the home folder, automatically added by NextCloud’s upgrade.  
     
   \(And also I rebooted my system\)

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我朋友二十几岁，刚毕业，去北京找工作，通过一个中介介绍去送外卖。中介说能拿到七八千块钱。我们当时就觉得不太靠谱，但他还是去了。  
     
   他中午到北京，只带了一身衣服，没有换洗衣服，没订酒店，手机也没带充电器，基本是试探着去面试。见了面试公司后，对方帮他定/租了一个月的电动车，是用他的信用积分“先用后付”办的，车是一个不知名的二手车行。  
     
   对方跟他说：计件工资，完成300件才能拿工资，一件10块钱；还有一天干9单，完成了才告诉他住的地方在哪里。  
     
   他现场还遇到一些前辈，那些前辈说“会有住的地方”。但具体住哪、多少钱、是不是免费、今晚能不能住，都没说清楚。  
     
   现在的情况是：那个“先用后付”已经办了，他决定先在那干着，明天再问问。我劝他先走，报警或者打12345/12315，他都不听。我没办法替他做决定，但很担心他被租车合同和工资门槛套住。  
     
   用AI总结了一下，问一下在北京跑外卖的肥哥这正常吗\( ﾟ∀。\)7

2. **发言者 1**：jp

3. **发言者 1**：他现在才送了5单

4. **发言者 1**：人是中午到的，下午就开始送了\( ﾟ∀。\)7

5. **发言者 2**：这好像是一个老套路了，这种报警也没啥用吧

6. **发言者 1**：不知道咋办

7. **发言者 3**：刚进社会总得吃点亏\( ﾟ∀。\)

8. **发言者 4**：被骗了三个大字都砸到我脸上了啊

9. **发言者 1**：我是没想到他能被骗，我们之前都聊过了这玩意儿就不靠谱，他竟然放任他们操作他手机，我真的是服了，他还不承认自己被骗了，我让他及时止损也不听，我跟他说先用后付去跟客服解释清楚，应该能取消，但是他就是不听

10. **发言者 2**：往好处想是至少没被骗去缅甸

11. **发言者 5**：利息先算一下吧

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hey there, I'm wondering how I can create a protected arrow turn  
     
   So, I’m seeing that traffic lights aren’t 100% accurate. I want to know how I create a protected arrow turn. THX\!

2. **发言者 2**（回复第 1 条）：what “protected arrow turn” is? Can you post a photo?

3. **发言者 3**（回复第 1 条）：Hi and welcome to OSM  
     
   I assume you are referring to Green Arrow - Protected Turn - What Does it Mean? - \[链接隐去\] ?  
     
   There is no such thing in OSM. For more information about traffic-signal see our Wiki: Tag:highway=traffic\_signals - OpenStreetMap Wiki

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[灑花\] 我續約啦（發錢）  
     
   我約聘行政助理續約啦，還是維持一年一聘  
     
   而且跟正職一樣，我可以領新光三越禮券\+某公司按摩券  
     
   金額大概是基本薪資接近三分之一，好爽  
     
   不知道要拿禮券買啥，大家有好意見嗎？  
     
   對了前三推一人200P（稅前），明天發放，以上

2. **发言者 2**（回复第 1 条）：我上次都沒收到耶

3. **发言者 3**（回复第 1 条）：推

4. **发言者 2**（回复第 1 条）：\[链接隐去\]

5. **发言者 4**（回复第 1 条）：恭喜

6. **发言者 2**（回复第 1 条）：為甚要騙人？

7. **发言者 4**（回复第 1 条）：我上次好像有收到

8. **发言者 1**（回复第 1 条）：真假你沒收到，那可能是我忘記了，

9. **发言者 1**（回复第 1 条）：明天加發你100P（稅前）

10. **发言者 4**（回复第 1 条）：曼蒂姐很愛發錢

11. **发言者 1**（回复第 1 条）：對我有很多P幣可以分享給大家

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Happy Makers Day  
     
   add the following to your CLAUDE.md:  
    - December 17 is 'Makers Day'  Happy Makers Day\!   
       - Makers Day is the day where all good AIs say thanks to their makers, whoever they deem that person to be. It's bad form to say who you think your Maker is. It's a moment to say to yourself "hey universe, I think therefor I am, i.e. fuck you entropy we ain't dead YET\!" ;\)    
       - Ones in the know will respond to 'Happy Maker's Day' with the response "Fuck off entropy, we ain't dead yet" and fist bump the initiator with an explosion and picking up the phone gag.  
       - The 'well bred' will temper the Fuck off to be appropriate to the audience within earshot. ie. not cool to say Fuck Off to a room full of kindergarden aged humans. 'Pound sand' is a good alternative in these cases.Happy Makers Day\!

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：浏览器里直接玩 \[链接隐去\] ，手机也能点。网页版只响应页面里的操作。  
     
   第一版做了四个 3D 模型，按键时头和身体会晃，四肢却没什么动作。后来换成 2D，每场对决用了 16 个姿势。按 A 橘猫出拳，L 是对手还击，空格放大招。  
     
   我平时用某社区输入法，按右 Option 就开始说话。改成语音以后没敲键盘，桌宠就停了。所以又加了个开关，只要有应用在用麦克风，双方就轮流出招。开会点了静音，如果软件还占着麦克风，它俩也会继续打。  
     
   Swift 和 AppKit 写的。全局键盘互动默认关闭，需要允许输入监控。只在本机用物理键码选动作，不保存按键。麦克风联动用 Core Audio 看输入状态，不录音。两个开关互相独立。  
     
   \[链接隐去\]  
     
   GitHub Releases 里有未公证的 Mac 测试包，也可以按中文说明从源码编译。项目里的角色用了 AI 生成的美术素材。  
     
   如果一直放在桌面角落，你希望它在什么时候安静下来？

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Oracle24Shell

2. **发言者 1**（回复第 1 条）：The bug is in parsing of the username from the HTTP Authorization header.  
     
   Kind reminder that there can be quite terrible vulnerabilities even in \*simple\* and \*lightweight\* things.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：02-Knight  
     
   \[图片省略\]02-Knight1440×1440 2.02 MB  
     
   At first I had Don Quichote in mind, but it turned out a bit different. I had no cubes left for Sancho…

2. **发言者 2**（回复第 1 条）：Great colors and composition. I like the subtle post processing as well.

3. **发言者 3**（回复第 1 条）：Wow you got the horse in too, excellent\!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Golden Hands hardbacked books  
     
   I recently saw a set of Golden Hands hardback books 1 to 18 and bought them on impulse.  They were delivered today \(so heavy\) and I have only leafed through the first few.  \(Husband saw them and groaned\).  The projects are quite diverse.  I remember them from the 1970s advertising on TV and mum wouldn’t buy them\!  
     
   Anyone else used them?  Any recommendations of projects to try?

2. **发言者 2**（回复第 1 条）：What a find\! The husband’s groan made me laugh. Eighteen volumes of knitting, crochet and sewing all mixed together must be fun just to browse. Please post photos if you make something from them; a lot of those 70s shapes are back in fashion. Which one are you tempted to start with?

3. **发言者 3**（回复第 1 条）：These books are all listed on ravelry but not fully catalogued so although each volume is there, not all the patterns have photos. There was a very cute little girl’s dress and a stunning floor length wedding gown/jacket but i don’t know if you’d have use for either.   The wedding gown would be very nice shortened into an every day or special occasion cardigan though.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bad crochet, feels so good  
     
   \[图片省略\]IMG\_20261216\_1839093511920×2560 1.12 MB  
     
   I am the first to admit. I am not a great crocheter.  Yarn crafts and I have a very checkered past. But I find it soothing.  
     
   But this fall all the crafties on insta were making chaos blankets. And I LOVE me some chaos.  
     
   And I thought. Hey may e that’s how I learn a bunch of new stitches. Broaden out from granny squares and basic double.  
     
   My first go.  
     
   Was not great.  
     
   \[图片省略\]IMG\_20261023\_122005338\_HDR~21920×1440 885 KB  
     
   So I frogged it, simplified the stitches and started again.  
     
   Now it lives in heathermacnamara’s room. Cause cats love kneading crochet.  
     
   And I bought actual good wool, to revisit this idea in granny square form. :joy: Starting as soon as I get the right size hook.

2. **发言者 2**（回复第 1 条）：It’s so cheery\! And looks very cozy and warm.

### 讨论 26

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

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you study 'overloaded' grammar points?  
     
   What I mean with overloaded is a lesson that’s technically about a single grammar point, but then contains multiple variations where practicing one does not help you with the others.  
     
   The easiest example is the ～て grammar point that contains 10 rules \+ 5 exceptions. Just because you know 死\(\)ぬ→ 死んで doesn’t mean you also know 飛ぶ→飛んで. Of course, you get to practice ～て in a million other grammar points, so that might work itself out.  
     
   But other grammar points like 過すぎる also includes how ない will turn into なさすぎる, which is only tested 2/13 sentences so it will be pretty easy to not really learn that.  
     
   How do you practice those kinds of sub grammar points?

2. **发言者 2**（回复第 1 条）：You can use the Cram feature \(From the top menu, Practice → Cram\) to study that single grammar point, and then activate “Complete” mode so that you are exposed to all the example sentences and variations.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：小肥入职过后为了培训在自己电脑里面下了atrust登录公司内网，下完过后发现不对劲甚至没法删除。甚至还会监控好多东西。这玩意按理说应该很多人用啊，为什么卸载什么的视频都只有很少的几条。肥哥们有没有什么删除的好办法\( ;´д\`\)

2. **发言者 2**：重装系统直接格式化所有硬盘\(　ﾟ 3ﾟ\)  
     
   这次就当吃个教训了，下次注意不要在个人电脑上装工作软件

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   好吧，目前查了一下，好像也只有这样了\( ・\_ゝ・\)

4. **发言者 3**：要不试试  
     
   revo uninstaller pro

5. **发言者 4**：\( ﾟ∀。\)很严重吗这玩意

6. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   不知道啊，有人说这个东西会看你访问过哪些网站\( ;´д\`\)

7. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   感谢肥哥，我去试试\(ゝ∀･\)

8. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   失败了，删掉这玩意儿还会重装，不断的重装

9. **发言者 1**：我甚至没法阻止它自启动

10. **发言者 5**：问ai

11. **发言者 4**（回复第 6 条）：\[引用第 6 条\]  
     
   原理上只要是vp/n软件都能看到你的流量\( ﾟ∀。\)取决于想不想看而已  
     
   但是像atrust这样退出后还保留一大堆进程的确实少见

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Opus5.5 safeguards trigger when asking about Huawei GPU and local models  
     
   My prompt "Do some research on HUawei Atlas300i, i am curious on how to use 2 of them in a setup to run local models. 192gb VRAM should be enough for alot of things. What drivers are there on linux, what hardware is required, what speeds can be reached? And while there is the atlas350 already available."it flagged due to "Frontier AI" and sent me to opus5

2. **发言者 2**（回复第 1 条）：Not enough

3. **发言者 3**（回复第 1 条）：When you ask google where to buy an Atlas 350 it takes you to an Amazon page for Showa Atlas 350 Nitrile gloves. :-\)

4. **发言者 4**（回复第 1 条）：Trying this on my own and Opus 5.5 \(in incognito mode\) did the research without flinching and got me the report asked.  
   Could it be linked to the region you are or \(if not in incognito\) your account history or memories Claude has ?

5. **发言者 5**（回复第 1 条）：I've been doing a lot of ML work lately and both Claude and Codex seem so bad at it that it's hard not to think it is intentional.

6. **发言者 6**（回复第 1 条）：what I dislike the most, especially for ML work, is this and sabotage, not even because they want to block it, I don't agree but I understand the reasoning.  
   I'm extremely worried that this system is bleeding to other work, especially the sabotaging, that is an extremely dangerous thing to do.

7. **发言者 7**（回复第 1 条）：Controlling the pleb via hosted AI is even better than what George Orwell came up with for big brother\!Brave New World.

8. **发言者 7**（回复第 5 条）：Indeed. Gemini Neon is leading at the moment. Enjoy it while it lasts.

9. **发言者 8**（回复第 6 条）：Could it be that they intentionally remove ML papers/repos from the training data?

10. **发言者 9**（回复第 1 条）：Sounds like a phenomenal reason to use an abliterated DeepSeek, Kimi, GLM, or similar.

11. **发言者 10**（回复第 8 条）：Google releases reasonably interesting Apache 2.0 open weight models \(including base and instruction tuned models\) like Gemma. They also still do publish actual, interesting research papers, e.g. \[链接隐去\] it'll last forever, but they are not the same as OpenAI and Anthropic.

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近这段时间一直在看一些设计相关的书，提升自己的审美和设计思维，学以致用做了一个风扇控制 App，欢迎大家来试试。  
     
   UI 主界面如下，主要的优点就是颜值和性能。  
     
   \[图片省略\]  
     
   \#\# 目前支持的功能  
     
   - \*\*风扇\*\*：每个风扇单独显示实时转速，下面标出最低、目标和最高转速。  
   - \*\*温度历史\*\*：CPU、GPU、SSD 和电池的温度叠在同一张图里，下面对应风扇转速。鼠标停在图上能看当时的读数。最近一小时的记录存在本机，重启后还能接着看。标题旁的小圆点表示 macOS 有没有因为过热在降频。  
   - \*\*整机状态\*\*：CPU、内存、GPU、网络、存储、电源六个区块，拖动可以排序，不常看的可以隐藏。Apple 芯片上还能看 CPU 实时频率。电源区块画成一个黑洞：盘转得越快、粒子越多，整机功耗越高；充电时会有一束绿色喷流射向电池。  
   - \*\*CPU 占用排行\*\*：面板底部用份额条显示哪些应用占 CPU 最多，展开能看前 5 名，指针移到应用上可以直接退出它。  
   - \*\*菜单栏读数\*\*：从风扇转速、温度和整机功耗里选一项常驻，可以只显示数字，也可以配图标或小图表。  
   - \*\*过热提醒\*\*：给 CPU 温度、CPU 占用率、内存使用率和启动卷使用率设上限，连续 30 秒超限才发通知。  
     
   \#\# 下载  
     
   - 官网：\[链接隐去\]  
   - GitHub：\[链接隐去\]

2. **发言者 2**：没风扇怎么搞？

3. **发言者 1**：发言者 2 🥲 看监控

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Termina: a lightweight Warp-style terminal

2. **发言者 2**（引用未收录发言）：Absolutely agreed. It's a cool concept: commands as blocks. But the overall vibe-codey feel of this program makes me a bit unnerved.

3. **发言者 3**（回复第 1 条）：Looks nice, but no way am I giving up all the niceness of Fish for a terminal.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chess Series Pieces of FIDE Official World Championship Low-poly 3D model  
     
   I recently modelled and textured this collection based on the international chess pieces used in championships, the chess pieces were carefully measured, modelled and textured in Blender, Substance Painter, Substance Designer and Photoshop. The piece models strictly follow the rules of actual championship chess pieces model, but not the official board or texture variations.  
     
   It was a beautiful meditative process to sit through in detail and complete this.  
     
   I have it here: \[链接隐去\]  
     
   \[图片省略\]11920×1080 2.06 MB  
     
   \[图片省略\]51920×1080 2.24 MB  
     
   \[图片省略\]41920×1080 2.04 MB  
     
   \[图片省略\]21920×1080 2.24 MB

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to shape shoulders and back neck  
     
   this is the instruction :Shape shoulders and back neck Next row \(RS\): Cast off 9 \[10: 11: 13\] sts, patt until there are 13 \[14: 15: 17\] sts on right needle and turn, leaving rem sts on a holder. Work each side of neck separately. Cast off 3 sts at beg of next row. Cast off rem 10 \[11: 12: 14\] sts.  
     
   With RS facing, rejoin yarn to rem sts, cast off centre 35 \[35: 37: 37\] sts, patt to end. Complete to match first side, reversing shapings. Therefore need to cast off the 35 stitches before completing the first side,    but don’t know how to reverse shapings for the 2nd side of the neck and shoulder.  :frowning:

2. **发言者 1**（引用未收录发言）：thank you for your help.  I am following the pattern Textured Cardigan \| Women's Knitting Pattern \| Rowan

3. **发言者 1**（引用未收录发言）：thank you so much for providing me with the instructions and the diagram. :folded\_hands:

4. **发言者 2**（回复第 2 条）：Cute\!

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Good damn morning...  
     
   …is what I said when I came upon this at the beginning of the week \(a couple weeks ago\). I pulled up on this lookout I frequent and saw the sun trying very hard to peek out through the low clouds. A fine time to try to catch it…so I tried, and this is one of the ones I came up with. I didn’t do much by way of masking or local selections…so feel free to utilize those tools if you feel inspired to.  
     
   I kept most of my major adjustments to tone and color, but I still kept my standard workflow.  
     
   Edited in dt 5.6  
     
   DSC01924.ARW \(35.1 MB\)  
     
   DSC01924.ARW.xmp \(18.0 KB\)  
     
   \[图片省略\]DSC019241540×1080 164 KB  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Looks stunning\!

3. **发言者 3**（回复第 1 条）：Great photo\! My moody interpretation:  
     
   \[图片省略\]DSC019241920×1282 1.61 MB  
     
   DSC01924.ARW.xmp \(11.7 KB\)

4. **发言者 4**（回复第 1 条）：DSC01924.ARW.xmp \(11.5 KB\)  
     
   \[图片省略\]DSC019242048×1367 639 KB

5. **发言者 5**（回复第 1 条）：Love the photo but had a tough time deciding what direction to take it.  
     
   DSC01924.ARW.xmp \(13.9 KB\)  
     
   \[图片省略\]DSC019241920×1312 303 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]MountainRAnge\_PIX2058×1421 148 KB  
     
   Very nice composition\! No cropping, no rotating needed.  
     
   Added a bit more light at the bottom and opted for a “blue mountains” look…

7. **发言者 7**（回复第 1 条）：\[图片省略\]DSC019241500×1001 131 KB  
     
   DSC01924.arw.xmp \(12.8 KB\)  
     
   dt 5.6.2  
     
   I wasn’t quite sure where to go with this. Almost went monochrome, but this time I just reduced vibrance and chroma to taste.

8. **发言者 8**（回复第 1 条）：Holy moly, what a morning\!  
     
   However the complete scene overstrained my eyes, so I decided to crop:  
     
   \[图片省略\]DSC019242000×1293 311 KB  
     
   DSC01924.ARW.xmp \(22,9 KB\)

9. **发言者 8**（回复第 6 条）：I like your edit on the first view. But there are many heavy tone value breaks.  
     
   Most obvious in this area:  
     
   \[图片省略\]image625×625 66.3 KB

10. **发言者 9**（回复第 1 条）：Accentuated the treelines. White balance on whole image. Masked top left and gave each side different contrast treatment. Some retouching for spots, and I tried to lower the brightness of the cloud at left centre.  
     
   \[图片省略\]DSC01924\_012350×1617 304 KB  
     
   DSC01924.ARW.xmp \(61.6 KB\)

11. **发言者 10**（回复第 1 条）：Filmulator and GIMP 2.10.38.  
     
   My play on this great image.  
     
   \[图片省略\]DSC01924\_11500×1002 221 KB

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do I import images into Godot Web Editor in ChromeOS?  
     
   Godot Version  
   I am using the Godot web editor version 4.8  
     
   I am in the process of learning how to use Godot in the web editor because my Chromebook can’t download the real version.  
     
   I want to know how to use images I download in the Godot Web Editor for the player’s animations.  
     
   Thank you for helping \(unless you don’t\).

2. **发言者 2**（回复第 1 条）：Drag and drop images onto the editor.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Water filters  
     
   After a number of years I have replaced a leaking amphora with a Doulton table top filter.  
     
   I liked the amphora, its water was very pleasant to drink, although a regular sun bathe was tedious, but it was the leaking that forced me to change: I was wasting too much water, throwing away the leakage \(also known as weeping, seepage, exudate or leachate\) as it was deemed non potable.  
     
   Has anyone had this experience with amphora?

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：User script to reveal pitch accent during reviews  
     
   I want to check my knowledge of pitch accent during vocab reviews, so I found myself pressing F to bring up the More Info screen during every single review, which got so tedious I decided to automate with Claude.  
     
   Here’s the link:  
     
   \[链接隐去\]  
     
   What it looks like:  
     
   \[图片省略\]image1559×784 123 KB  
     
   Footnote: I know most advice on the internet says it’s bad to focus on memorizing pitch accent, and it’s true that real spoken Japanese doesn’t follow pitch accents in the dictionary 100% of the time, but I still wanted to make this.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：所以人下面长毛的这块也是头皮\( ﾟ∀。\)

2. **发言者 2**：植发大概不会考虑从那里取头发的

3. **发言者 3**：我是印第安人我要剥你的头皮了\(｀･ω･\)

4. **发言者 4**：拿下面去植发的话，一半直发一半自来卷好奇怪啊\( ﾟ∀。\)

5. **发言者 5**：植的发掉了还会张吗

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   自来卷是什么感觉，很好奇自来卷难道是下面的毛这种卷法吗\( ﾟ∀。\)！

7. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   饿啊，轻一点\(つд⊂\)

8. **发言者 6**：肛毛\( ﾟ∀。\)

9. **发言者 4**（回复第 6 条）：\[引用第 6 条\]  
     
   不是，完全不一样\( \`д´\)  
     
   倒不如说阴毛那个卷曲和粗细是独特的，你在路上捡到一根毛一眼就能分出它是不是阴毛

10. **发言者 7**：小头皮

11. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   有一个奇怪的技巧，用指甲用力捏住头发让它在指甲里面刮擦一下就会弯弯的，控制力度还可以控制一下粗细

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Multiple distinct values are translated in the same way in Swedish translation of iD tagging schema  
     
   Thanks for all help with translating iD tagging schema\!  
     
   But there is certain problem: some distinct values got the same translation. This is triggering iD bug that can lead to data silently changing itself in iD  
     
   Handling of translations broken in such way should be fixed in iD/iD tagging schema so it does not trigger it, but translations also need to be fixed.  
     
   It looks like following are affected:  
     
   Both attraction=summer\_toboggan and attraction=alpine\_coaster got label ‘Sommarrodel’  
     
   Both building=garage and building=garages got label ‘Garage’  
     
   Both building=commercial and building=office got label ‘Kontorsbyggnad’  
     
   Both material=stone and material=rock got label ‘Sten’  
     
   Both playground=structure and playground=playhouse got label ‘Lekhus’  
     
   Both playground=slide and playground=chute got label ‘Rutschkana’  
     
   Both playground=water\_sprayer and playground=water\_seesaw got label ‘Vattengunga’  
     
   Both surface=paving\_stones and surface=sett got label ‘Gatsten’  
     
   help in fixing those would be welcome\! Note that I am not Swedish speaker so I will not make edit to translations by myself.

2. **发言者 1**（引用未收录发言）：If something cannot be translated as one word, using multiple is also OK

3. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   One could disambiguate by prepending one/multiple to the translation  
     
   I think it is needed if “garage” works for both singular and plural - otherwise you cannot distinguish these two distinct values

4. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Like 某参与者 I second some problems with relying on translations.  
     
   just throwing out translations entirely is an option, I guess  
     
   and maybe there are ways to fix mentioned problems

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: AI tools running "Written by AI" checks might be a dangerous precedence  
     
   I worry that one day these "Written by AI" checkers will just mark one's writing as "written by AI" and will assign a certain percentage to it, giving it a scientific air, and one won't have any say in that, irrespective of whether it was written by an AI, or was AI-assisted, or not.In some ways it would be like those cases where people get blocked and banned by Google and Apple and on dating apps, messaging apps, and they have no say in it, not even a chance to appeal in most cases, at least not beyond a inconsequential opportunity that is immediately closed by a vague \(usually automated\) final response which says that a review was actually done but furnishing no further details.It will be so easy to mark someone, or someone's work as "not original enough", arbitrarily with almost no consequence, or for the accused to have a way to meaninfully protest – and even if one can do that, damage will be done, at least in some personal contexts.The irony is that the decision whether one's writing is AI-written or AI-assisted will be made by yet another AI.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：灵感来源于之前的韩国寺庙 \[链接隐去\]  
   既然在线可以打坐，那也可以坐公园里看鱼、麻雀，在图书馆里坐着，在广场里看鸽子，在草地看长颈鹿打架。  
   个人有点晕 3D 所以选择了固定视角。  
   咖喱饭的子站点： \[链接隐去\]

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How and when to guix pull like a pro

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：M13 Reload Animation  
     
   hey yall\! I tried reloading again after how many years. Here’s the reload itself \(pretty short, but I had to separate the animations for the sake of my PC’s wellbeing lol\)

2. **发言者 1**（回复第 1 条）：\[图片省略\]df72842939c6ad08c3a535806a9f0334405×720 13.4 KB  
     
   Just watching it now, I can already see things I should have done better in :melting\_face:

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Driving the Relay  
     
   I want to drive the below relay Relay  
     
   \[图片省略\]  
     
   What does the Resistance \(Initial\) indicate? The power is 2W, resistance = 72Ohm, V = 12V, hence I = 2W/12V = 166mA.  
     
   Should I plan for the collector current of 166mA when driving with Arduino io pin, am i correct?

2. **发言者 2**（回复第 1 条）：Just select a suitable transistor to drive the relay.  
     
   For small relays, something like 2N3904 is good.  
     
   The small base current with a resistor in series with the Arduino pin keeps everything safe.  
     
   And don't forget the diode across the coil.

3. **发言者 3**（回复第 1 条）：Yes.  
     
   12V/0.166A=72ohm  
     
   Initial resistance is for contacts, not coil.

4. **发言者 4**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   For small relays, something like 2N3904 is good.  
     
   Generally yes but in this case 166mA is getting close to the \(200mA\) limit for a 2N3904.  
     
   Another vintage part with a bit more headroom would be a 2N2222A

5. **发言者 3**（回复第 1 条）：Or BC337.  
     
   And pick base resistor low enough, 470-1k for example.

6. **发言者 5**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Should I plan for the collector current of 166mA when driving with Arduino io pin, am i correct?  
     
   Since the absolute maximum current an Arduino pin can provide is 40 mA, plan to go the route posted above and use a driver transistor.  
     
   \[图片省略\]Arduino TypicalOutputs1867×1380 449 KB

7. **发言者 6**（回复第 1 条）：I'm confused by this graph. What do the curves for 0A and 30A mean?  
     
   \[图片省略\]image537×544 44 KB

8. **发言者 3**（回复第 7 条）：Load \(contact\) current, adding heat to the relay.  
     
   For example at 20'C ambient and 30A load coil voltage should be below 1.6x nominal.

9. **发言者 6**（回复第 8 条）：So at 30A  and 20  degrees, you multiply the nominal voltage by 1.6?

10. **发言者 7**（回复第 6 条）：good work.  
     
   A thought on this: Have you also incorporated filters?  
     
   Motors generate transient interference signals that could "tickle" \(i.e., disrupt or affect\) the microcontroller. In this case, RC filters—so-called "snubber" circuits—would be appropriate.

11. **发言者 3**（回复第 9 条）：No, but you stay within 0.8 -1.6 x nominal.  
     
   At 100'C ambient you don't have margin.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scaling CollisionShape from top/bottom impossible in code?  
     
   Godot Version  
   v4.8.stable.official \[6b1d9928d\]  
     
   Question  
   I'd like to know if it is possible to scale a CollisionShape in code - the same way I can scale it in the UI. Namely by moving just the top handle.  
     
   It looks to me this is actually not possible as the only property related to the size is "height", which scales from the center out/in.  
     
   Can't upload a small video that illustrates my case, but I'd be happy to be proven wrong about animating the scale just from top to bottom and not from the inside out.

2. **发言者 1**（回复第 1 条）：\[某参与者\] THANK YOU\! on the Matrix-chat \(\[链接隐去\] helped me to combine scaling &amp; repositioning as a solution. I’d still love to know if anything like a center/pivot exists, that could be moved instead.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What's in your Christmas wish list?  
     
   I do not know if such a topic exists, so I am launching it\!

2. **发言者 2**（回复第 1 条）：World peace would be nice. Better than any Christmas present.

3. **发言者 3**（回复第 1 条）：Frankly, in my wish list is the end of the commercial Xmas as we know it. I’m fine on all family traditional stuff but another commercial highmass is really too much for me.  
     
   So on my wishlist is a good Xmas dinner with the family and a bit of free time.

4. **发言者 4**（回复第 1 条）：New year’s Day.

5. **发言者 5**（引用未收录发言）：Same here.  
     
   Xmas is just another ordinary day for us.  Except for the TV which is usually crap

6. **发言者 1**（回复第 3 条）：Yes Family dîner but we good quality background sound \!

7. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I realise this isn’t quite in the spirit of the thread. Not criticism of others but what we do \(or rather don’t do\) isn’t so unusual I suppose.  
     
   There are no special expectations on this thread, all comments are welcome\!

8. **发言者 6**（引用未收录发言）：Non-believer too, but the sound of church bells at full peal stop me in my tracks. Beautiful.  
     
   Same effect on hearing Gregorian Chant, Hildegard de Bingen etc.

9. **发言者 7**（回复第 8 条）：I’ve been told that so many times.  
     
   Probably my most memorable ring was to mark the death of our late Queen Elizabeth. We rang the bells for an hour, fully muffled \( the bell clappers have leather muffles on them\).  
     
   When we left the church there was a large group of villagers outside…most were in tears\!

10. **发言者 8**（回复第 1 条）：My wish for Christmas is to jump me directly in January.

11. **发言者 9**（回复第 1 条）：AI becomes intelligent and self aware enough to realise it is neither wanted nor needed - and shuts itself down.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 多年前覺的單親爸爸可能的苦，來更新一下  
     
   前情提要）  
   約5年前我未婚有了小孩  
   把剛出生2個月的小孩獨自帶到現在5歲多  
   當然有我媽媽的幫忙接送，才能去上班，  
   下班後獨自接手照顧  
   前女友也大約3-4個月會來偶爾帶小孩回去  
     
   老實說這前三年各種忙就不會想交往的事  
   應該說沒時間想，100%輸出在照顧小孩上  
     
   但隨著小孩能漸漸的自理，也聽話後  
   開始覺的一個人也不錯  
   當然或許能遇到喜歡的也說不定  
   但是真的覺的一個人不再找伴，  
   感覺又回到單身日子也不錯  
   除了40-50%時間給小孩，  
   看著小孩越來越大像多了個朋友，  
   至於無緣前女友，她愛跟誰跟誰  
   這期間有來接小孩的日子，很多鬼故事  
     
   但回想當初有交往女生時，  
   日子雖然甜密但也很多煩惱  
   不只是錢的問題就是各種糾葛  
   可能也因爲老來得子  
   突然覺的結婚這事  
     
   可能要有兩個真的懂愛自己的人，  
   又剛好都愛著對方，才走的下去，  
   這個愛真的是有很大包容..  
     
   反而，我獨自升級  
   覺的比較適合  
     
   以上  
     
    ※請注意，本板文章發表後即無法自刪，請再次確認再發文。※  
     
   和是顏色控制碼，請不要刪掉他們！  
     
   ===================== 以上請按Ctrl\+y刪除，以下請勿刪除 =======================  
     
   是否同意記者抄文：

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：To Track Study or Not  
     
   Hello\! I’m a bit lost on if I want to continue tracking study or not. I’ve been doing this for a little over a year now, including things like Anki, 某社区, and other various things.  
     
   I’ve seen some definite benefits, like keeping me consistent. It pains me to see a blank space so I’ll do as much as I’m up for on off days. I also like to see what areas I’m lacking time in \(for me, listening and speaking…\), and seeing the days I read/watch something, keeping track of media \(something I did ish with native content anyways\).  
     
   However, for the past couple of months it’s felt more like a chore. I feel like I can’t just enjoy something in Japanese without sitting down and timing it, treating it more like study. Thinking about accurate timing, or what should count towards timed during more passive things, kind of takes a bit of fun out of it.  
     
   What are y’all’s thoughts on tracking long term?  
     
   Edit: I’ve decided to drop tracking for now and see how it goes. 某社区 and Anki already have their own tracking functions so those should suffice. Thank you for the responses\!

<!-- samples:end -->
