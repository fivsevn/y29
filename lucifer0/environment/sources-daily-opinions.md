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

<!-- intake-request:intake-d147f14c16c64db499a712fed2df1d4e -->
<!-- samples:start -->

采集时间：2026-12-20 01:00:45（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1 year streak  
     
   This topic exists purely for bragging, and if it gets deleted I will understand.  
     
   After getting sick last year and losing the streak I had at the time, today I have reached 1 year of uninterrupted 某社区 studying. Almost exactly a week after I took the JLPT, too.  
     
   I’m not going to stop, I just really wanted to tell people.

2. **发言者 2**（回复第 1 条）：I’m at 350 days. 某社区 has been a huge help, getting me through the JLPT N3. Next year, the N2\!

3. **发言者 3**（回复第 1 条）：Congrats you deserve to brag about it and well done bouncing back after your illness :flexed\_biceps:  
     
   Slowly getting there myself with 236 days streak.

4. **发言者 4**（回复第 1 条）：I agree. Brag away\! Congrats\!

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problème de MAJ de wishlist  
     
   What app is this about, and its version: wishlist 0.69.0~ynh2  
     
   What YunoHost version are you running: YunoHost 12.1.44 \(stable  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Bonjour, j’ai un problème de MAJ de l’application.  
     
   Merci pour l’aide  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 1**（回复第 1 条）：C’est bon c’est résolu en réessayant via le web admin de yunohost

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：先说背景，我使用 item 6 年，之前有试过这个作者写的 ghostty，但是当时感觉有点卡，就没有继续再用。  
   这次看到他发布的 rex，感觉比 ghostty 更加完整，于是完全切到 rex，体验了两个星期，现在已经卸载 iterm，我认为 rex 解决了我几个痛点  
   - Iterm 不带 ssh agent 的管理，我曾一度在 mac 上寻找 MobaXterm 的替代品，rex 上可以管理多个 remote host  
   - 文件传输，经常需要在本地和 remote 上来回拷贝文件，使用 scp 和 ftp 工具都非常麻烦，rex 可以直接复制粘贴到 remote，并且会在 terminal 直接输出文件在 remote 上的路径  
   - 自动恢复连接，在终端内直接使用 ssh 连接到 remote 在掉线之后就断了，rex 的 session 断线之后会尝试重连  
     
   另外我想说 rex 一个很大的优点，session 的概念，相当于本地 tmux  
     
   ssh 到 remote 之后经常需要打开多个 terminal，我平常使用的习惯一直是 tmux，但是 tmux 使用需要记忆很多命令，而且 remote 重启之后就没了。rex 有一个 session 的概念，重连到机器就可以恢复之前打开的多个 terminal，我已经不在使用 tmux

2. **发言者 2**：Rex 的跨平台联动体验做的非常好，交互也是 Top1 级别。像摇杆代替方向键，触摸屏幕切换窗口，触摸板放大或者缩回窗口等等，非常符合直觉逻辑。  
     
   总之给终端树立了新的标杆，虽然不难做，但是 Rex 没出来之前就是想不到还能这么玩。

3. **发言者 3**：体验挺不错的，用了好一阵。就是重启电脑后会话不一定能恢复。不知道有没有插件解决。回头搜搜看。

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Array of 2 or Vector2?  
     
   Godot Version  
   Any  
     
   Question  
   Simple question, out of curiosity. What is better/cheaper/most efficient: an array of two numbers or a Vector2?  
     
   var some\_variable: Array = \[0,0\]  
     
   var some\_variable: Vector2 = Vector2\(0,0\)

2. **发言者 2**（回复第 1 条）：Vector2 has functions specifically for manipulating the 2 numbers, and I believe it only stores the 2 numbers as x and y variables specifically.  
     
   Not sure about more efficient or cheaper, but Vector2 is much easier to work with. I believe GDScript Arrays are more similar to linked lists than “real” arrays in other languages with a fixed size and with all the elements next to each other in memory.

3. **发言者 3**（回复第 1 条）：It depends on what you’re trying to do. In most cases it likely won’t matter from efficiency standpoint, so use whichever is more convenient.  
     
   Why exactly you’re worried about efficiency? What’s your exact use case? Do you have any bottlenecks?

4. **发言者 1**（回复第 3 条）：The question came from building a simple one-to-one trade system, where there are 4 different states, depending of which buttons are clicked:  
     
   selling = 1,0  
     
   buying = 0,1  
     
   barter = 1,1  
     
   nothing = 0,0  
     
   Efficiency per se is not really an issue in this particular case, it’s more of a general question about array versus vector2.

5. **发言者 4**（回复第 1 条）：Vector2 is definitely more compact in memory, which also makes it faster in many cases.  
     
   But if you only have four cases, then maybe an enum would be even faster.

6. **发言者 3**（回复第 4 条）：In that case the most efficient would be using a single integer as a bit field / enum. That’d also be the most readable approach.

7. **发言者 5**（回复第 4 条）：I’d go with an enum for states. It reads more easily.  
     
   I’d keep arrays for things where you don’t know the amout ahead of time.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：傲娇\+抖m的组合真的超级劲爆啊，有没有这种属性的角色推荐\(〃∀〃\)

2. **发言者 2**：请鞭笞我吧，公瑾！

3. **发言者 3**：没理解，傲娇抖m是啥，嘴硬的痴女？

4. **发言者 2**：才……才不想用「喜欢你」当安全词呢\(　 〃^ω^〃\)

5. **发言者 4**：山城恋\( ﾟ∀。\)

6. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   就是那种嘴上会骂变态，不承认自己的xp，但床上会变诚实之类的…如果男方假装听不懂暗示还会破罐子破摔，事后红着脸不承认\(〃∀〃\)

7. **发言者 5**：鹿鼎记那个建宁公主算不算\( ﾟ∀。\)

8. **发言者 6**（回复第 7 条）：\[引用第 7 条\]  
     
   还真是\( ﾟ∀。\)

9. **发言者 7**（回复第 6 条）：\[引用第 6 条\]  
     
   哇这个好\( \`\_っ´\)

10. **发言者 8**（回复第 7 条）：\[引用第 7 条\]  
     
   金庸还是太超前了\( ﾟ∀。\)bbb

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Introducing Cinch

2. **发言者 2**（回复第 1 条）：The spam flags have gotten out of hand if 发言者 1 submissions are getting flagged.   
     
   I think we need a convention for how to describe the doneness of language features and some kind of hub for implementers of all these terribly similar languages to talk with each other and maybe share implementation work.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Strange encounter  
     
   \[图片省略\]4096×4096 4.45 MB

2. **发言者 2**（回复第 1 条）：Good heavens… a twelve-month silence broken by nothing short of a triumph. sir—this is an absolute masterclass in sub-d discipline and surface artistry. Such crisp, formidable precision speaks to the very soul of our craft. Truly, a sight to behold.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 家人很煩會怎麼辦？  
     
   如題　如果你有個家人  
     
   沒事會打電話來  
     
   要你像回老闆一樣回話　動不動就生氣  
     
   還會送一些你不想要的東西  
     
   脾氣很大　我只是講了句好飽  
     
   家人就罵說　我又沒問你飽不飽  
     
   遇到這種很煩的家人你們會怎樣啊（兄弟姊妹

2. **发言者 2**（回复第 1 条）：我都拒接

3. **发言者 1**（回复第 1 条）：拒接會被罵

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to shape shoulders and back neck  
     
   this is the instruction :Shape shoulders and back neck Next row \(RS\): Cast off 9 \[10: 11: 13\] sts, patt until there are 13 \[14: 15: 17\] sts on right needle and turn, leaving rem sts on a holder. Work each side of neck separately. Cast off 3 sts at beg of next row. Cast off rem 10 \[11: 12: 14\] sts.  
     
   With RS facing, rejoin yarn to rem sts, cast off centre 35 \[35: 37: 37\] sts, patt to end. Complete to match first side, reversing shapings. Therefore need to cast off the 35 stitches before completing the first side,    but don’t know how to reverse shapings for the 2nd side of the neck and shoulder.  :frowning:

2. **发言者 1**（引用未收录发言）：thank you for your help.  I am following the pattern Textured Cardigan \| Women's Knitting Pattern \| Rowan

3. **发言者 1**（引用未收录发言）：thank you so much for providing me with the instructions and the diagram. :folded\_hands:

4. **发言者 2**（回复第 2 条）：Cute\!

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DAC output too high for Nait 2  
     
   Hi\! My dear old Nait 2 is back from service and I was curious to see how it would work in my main system, currently consisting of an Auralic Aries streaming bridge, a Denafrips Ares 2 DAC and Neat Iota  Xplorers. The Nait 2 replaces a SuperUniti and is as entertaining as ever, but there seems to be a severe gain mismatch. I have practically no useful range of volume control.  
     
   Nait 2 line inputs are labeled 75mV, DAC output level is 2.2V via RCA, and double that via XLR.  
     
   Impedance matching seems to be fine. Input impedance on the Naits line inputs is 47 kOhms, DAC output is 1.2 kOhms, via RCA, and double that via XLR.  
     
   Is there a way to attenuate the signal from the DAC before it reaches the Nait without degrading sound?  
     
   Thanks\!

2. **发言者 2**（回复第 1 条）：Look at Russ Andrews cables with built-in attenuation or Rothwell RCA attenuators. I am using a Russ Andrews DIN cable, but I think they also have RCA variants.

3. **发言者 3**（回复第 1 条）：The Nait 2 has such high gain to begin with that you really need to match it carefully with any line source you’ll be using.  I’m presently using mine with a first generation PS Audio Digital Link dac, and it starts getting loud after 9 AM on the Nait 2’s volume knob.  Best of luck\! :\+1:

4. **发言者 4**（回复第 1 条）：Naim pre-amps were designed to take up to 7V before overload, so 2.2V should be fine \(IIRC Naim players spec at 2.1V\). Of course, with modern “loud” mastering you’ll have a smaller practical range on the volume control, but any attenuation is usually a performance compromise.

5. **发言者 1**（回复第 1 条）：Thanks everyone\! The thing is, I can barely reach 7:30 before it gets too loud. Soft listening is almost impossible, volume adjustments have to be made in fractions of millimeters. I looked up the Rothwell attenuators, at € 75 shipped they are not exactly free but worth a try.

6. **发言者 5**（回复第 1 条）：It was for this very reason I gave up on a Nait 2, superb with vinyl, but with anything else above 7.30 no go.

7. **发言者 6**（回复第 1 条）：It looks like the OP has two factors at play- the high output DAC and high sensitivity speakers.  
     
   I have used my Naim nDAC  and  less sensitive speakers with my Nait 2 and have good volume range control from 7 to 10 o’clock.  
     
   Hope you get the attenuation sorted via the suggestions above.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Should HN have its own /meet page?  
     
   meet.hn creator here.With meet.hn trending again \(\[链接隐去\] I'd like to discuss adding /meet to HN itself again.When I reached out to 某参与者 back in September 2024, he said that he was "open to the idea long-term".This was important to me then and it's even more important now imho.With the AI boom, ideas matter more than ever and the stimulation that comes from interacting with others is key to finding good ones. Meeting new, interesting people is part of that.I seriously think the world is missing out just because HN doesn't have /meet.For example, here is a comment where Zapier co-founders mention meeting through a website similar to meet.hn: \[链接隐去\] not aware of every meetup but I'm sure there are plenty more examples.

2. **发言者 2**（回复第 1 条）：No.

3. **发言者 1**（回复第 2 条）：Could you elaborate? It would obviously be opt-in

4. **发言者 3**（回复第 2 条）：Assuming you have the option of not using it... why not?

5. **发言者 4**（回复第 1 条）：Can people just stop trying to change HN? It’s perfect.

6. **发言者 1**（回复第 5 条）：I'm usually not pro "adding features" but I love HN and I think this would be a great addition.

7. **发言者 5**（回复第 1 条）：Although it's fun to know there are others from my region here, I'm not here to meet or get into contact with people. I'm here to read news.

8. **发言者 6**（回复第 1 条）：I like this idea a lot.

9. **发言者 7**（回复第 1 条）：Yes

10. **发言者 8**（回复第 1 条）：Yes, I think it would be nice.

11. **发言者 9**（回复第 1 条）：Yes. It would be an incredible asset to the tech community.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any interest in a Gilmore Girls swap?  
     
   Hi Friends\!  
     
   I am getting to the end of a binge watch of Gilmore Girls and thought I would gauge interest to see if anyone would want to join in on a themed swap? This show is constantly playing for me- as soon as it ends, episode one is restarted.  
     
   I would love to receive some Stars Hollow goodies and I would be willing to organize. I would think we would want to start this after the holidays, just to let the craziness die down a bit and maybe have it as a swap with multiple items?  
     
   Let me know\!

2. **发言者 2**（回复第 1 条）：\[某参与者\] - tagging you for this one\!

3. **发言者 3**（回复第 1 条）：Love Gilmore Girls. And yes\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Failed Backrest service start with 1.15 update  
     
   What app is this about, and its version: 1.15.1~ynh1  
     
   What YunoHost version are you running: 12.1.44  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I have been using Restic with Backrest for a while backing up to a local drive and an offsite S3 location which has worked very well until I recently updated it. I have been running v1.14, an update was offered for v1.15, which I accepted after reading the changelog.  
     
   Now when I try and open Backrest I get a 504 Bad Gateway, when I check in services the service has failed but a restart of both the service and server doesn’t work.  
     
   Before I break anything, can anyone help me solve this to get it working again. I have restored back to v1.14 in the meantime which I’ve confirmed does work.  
     
   Many thanks  
     
   Dj  
     
   Log provided  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\*\*元启 AI\*\* \| 2026-12-19  
     
   ---  
     
   这两天有个用户问我：他们 Claude 账单从 $300 跳到 $450，业务量根本没增加，问是怎么回事。  
     
   我看了下日志数据，发现问题不在 Claude，而在 \*\*超时重试\*\*。  
     
   ---  
     
   \#\# 什么意思  
     
   当 API 超时时，应用会自动重试。重试次数增加 → 额外的 token 消耗。  
     
   这个用户的情况大概是：  
   - 超时率约 15%  
   - 每次超时重试几次  
   - 结果账单多了 $150  
     
   \*\*关键是：账单上看不出哪些是"业务"哪些是"重试"。\*\* 看起来就像"这个月业务增长了"。  
     
   ---  
     
   \#\# 我怎么发现这个  
     
   我们这边有个观察：最近来咨询的用户，Claude 账单涨幅比较大的，大多数原因都在超时重试上，而不是因为业务量真的增加了。  
     
   问了几个用户，确实有这个问题。  
     
   ---  
     
   \#\# 这东西怎么解决  
     
   \*\*自己搭代理\*\*  
   - 成本高（服务器 \+ 多地区部署）  
   - 时间长  
   - 有风险  
     
   \*\*用聚合平台\*\*  
   - 我们就是做这个的  
   - 改一行代码  
   - 超时率能显著降低  
     
   \`\`\`python  
   client = Anthropic\(base\_url="\[链接隐去\] api\_key="sk-yqi-xxx"\)  
   \`\`\`  
     
   ---  
     
   \#\# 数据  
     
   这是我们在自己的平台上看到的数据对比：  
     
   \| 指标 \| 官方 \| 通过我们 \|  
   \|------\|------\|--------\|  
   \| 超时率 \| 12-15% \| 0.3% \|  
   \| P90 延迟 \| 2.1秒 \| 0.8秒 \|  
     
   ---  
     
   讨论  
     
   各位有遇到这问题吗？Claude 账单涨过吗？怎么解决的？  
     
   \[链接隐去\]

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Retro 3D World Walkthrough  
     
   :wrench: Technical Data:  
     
   • Geometry: Low-to-middle poly models designed for high performance and classic graphics.  
     
   • Shading &amp; Lighting: Unshaded foliage textures with Cast Shadows disabled.  
     
   • Vertex Details: Baked ambient occlusion and subtle lighting variations painted directly via vertex colors onto the albedo.  
     
   • Classic Shadows: Two-plane projected fake shadows instead of heavy real-time shadow maps.  
     
   • Textures: High-definition \(HD\) textures paired with retro rendering.  
     
   \[图片省略\]thumbnail1919×1079 812 KB  
     
       
       \[图片省略\]

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\(・ω・\)

2. **发言者 2**：\(・ω・\)

3. **发言者 3**：\(´・ω・\`\)

4. **发言者 4**：\(　・ω・　\)

5. **发言者 5**：\(　   ・ω・　   \)

6. **发言者 6**：\(　 　・ω・　　 \)

7. **发言者 7**：\(　 　　・ω・　　　 \)

8. **发言者 1**：肥诞树？！\(´ﾟДﾟ\`\)

9. **发言者 8**：\(　 　　　　・ω・　　　　　 \)

10. **发言者 9**：\(　 　　  　　・ω・　  　　　　 \)

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Git prepares for its 3.0 release

2. **发言者 2**（回复第 1 条）：&gt; The project jumped directly from the 2.56 series to 2.98.0 as a way to signal that the 2.x series is nearing its end.  
     
   I've always found it funny how magnitudes in semver \*shouldn't\* carry meaning, but we can't help ourselves.

3. **发言者 3**（回复第 1 条）：This is the first I've heard about the \`git history\` subcommand. It seems really useful when working with multiple dev branches for "stacked PRs". \`git history squash\`, in particular, will be very nice when I've finished responding to comments on the first PR in the stack and want to collapse all my noisy fixup commits into the original.

4. **发言者 4**（回复第 1 条）：For what it's worth, I don't think that the dual format repos are worth it. It's easy enough to convert it, and be done. And it's a lot of complexity to carry forward forever.

5. **发言者 5**（回复第 4 条）：If git is getting overengineered, I will switch to Fossil.

6. **发言者 6**（回复第 2 条）：I don't think Git claims to follow Semver?

7. **发言者 7**（回复第 6 条）：If you use x.y.z format you're at least vaguely following semver

8. **发言者 6**（回复第 7 条）：Not really, that format was common way before Semver.

9. **发言者 7**（回复第 8 条）：Before anyone started saying "semver" sure. But the purpose of the format was the same

10. **发言者 8**（回复第 4 条）：I would normally agree, but I tried to make a sha-256 repo a couple of months ago and \*immediately\* ran into problems

11. **发言者 4**（回复第 10 条）：What kind of problems?  
     
   There's a lot of software that doesn't expect sha256, but adding mixed formats won't help that much.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fulldome shortfilm  
     
   Some fulldome frames . Zebras trip.  
     
   \[图片省略\]cebras pergola1080×1080 1.37 MB  
     
   \[图片省略\]cebras pergola21080×1080 1.3 MB  
     
   \[图片省略\]luna1080×1080 1.1 MB

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Morriton Manor Watchparty 🎩  
     
   Zum connecten mit Bohnen in deiner Nähe für das heutige Morriton Manor Finale. :tophat:

2. **发言者 1**（回复第 1 条）：Ich dachte es könnte evtl nett sein, für das heutige Morriton Manor Finale sich mit Bohnen aus der Nähe zu connecten, und dachte um das Main Thema nicht zuzuspammen mache ich ein eigenes Thema hierzu auf :slight\_smile:  
     
   Da ich keine Bohnen in Wien kenne, freue ich mich über neue Kontakte, vielleicht ergibt sich ja eine Watchparty :slight\_smile:

### 讨论 21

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

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas 2026  
     
   \[图片省略\]Christmas 2026 JOY1280×1280 397 KB  
     
   Graeme

2. **发言者 2**（回复第 1 条）：I’m not sure our paediatric department have got the festive spirit quite right  
     
   \[图片省略\]IMG\_17915712×4284 4.61 MB  
     
   \[图片省略\]image720×1600 89.9 KB

3. **发言者 3**（回复第 1 条）：\[图片省略\]GCnaimXmasCard2026JPG1920×1356 116 KB

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Claude writing skills vs. Gemini writing skills  
     
   Occasionally I ask claude to improve or verify a piece of text for me - an answer, a post, a boring report etc  
   Lately the claude variant feels very machine-written \(or I am too used to Claude\). Why I find myself going more to Gemini for text stuff. Anyone else experience this lately?

2. **发言者 2**（回复第 1 条）：Both are terrible for writing to be fair.  I usually use Claude and then do about 5 or more edits then make my own edits after.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Idea thread: AI opportunities  
     
   There has been a lot of talk of AI in this forum in the last few weeks: both people using it to edit OSM and people using it to create new apps/websites related to OSM.  
     
   This thread is not about the threats of AI to OSM \(see this thread on that\). This thread is about sharing ideas on where AI may benefit us; the opportunities.  
     
   I suggest only including one idea per post. That way people can add reactions \( :\+1:/:-1:\) and it will be clear what they are reacting to.  
     
   If anyone wants to take an idea and discuss in in detail, then please set up a new thread for that.

2. **发言者 1**（回复第 1 条）：Idea: AI for spotting vandalism and low quality edits. We may already be doing some of this, but if not, the idea is to use AI to help us spot vandalism, etc.

3. **发言者 2**（回复第 1 条）：Detecting inconsistencies between different wiki pages, both on the same language and different ones.  
     
   \(I have such report, have not made it public, let me know if anyone is interested in processing such QA\)

4. **发言者 2**（回复第 1 条）：Detecting already solved notes, bogus notes, duplicate notes, LLM generated notes and other that can be now closed.  
     
   \(I can share such report\)

5. **发言者 2**（回复第 1 条）：Detecting bugs in existing osm software.  
     
   \(Can share such report\)

6. **发言者 2**（回复第 2 条）：For a bit more focused ones: detecting vandalized names.  
     
   \(I have such report, have not made it public, has many accurate reports, let me know if anyone is interested in processing such QA\)

7. **发言者 3**（回复第 1 条）：Enhance the overpass turbo wizard

8. **发言者 4**（回复第 1 条）：Computer vision-based QA: things like “Is this highway= following something that looks like a road?  Does the lane count look correct?” or “Is this natural=water, water=pond on top of something that looks pond-like in all available imagery, or should it be marked as intermittent=yes?”

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Duck Crossbody Bag  
     
   I made this duck bag for 发言者 4 in the Santa Sack swap. :blush:  
     
   \[图片省略\]18131920×2560 1.48 MB  
     
   \[图片省略\]18171920×1440 498 KB  
     
   \[图片省略\]18161920×1440 929 KB  
     
   \[图片省略\]18151920×1440 851 KB  
     
   The pattern was pretty confusing for me, I was like what does that mean? Huh? :sweat\_smile:  
     
   I 3D printed the buckle pieces myself. :grin:  
     
   \[图片省略\]18181920×1440 308 KB  
     
   This part of the zipper was especially confusing and I’m not sure why it ended up looking so bunched up here.  
     
   The inside lining was actually upcycled from a table linen that a company was planning to throw out, but my father-in-law saved it for me.  
     
   Here are some progress photos. :blush:  
     
   \[图片省略\]18081920×2560 957 KB  
     
   \[图片省略\]17741920×2560 840 KB  
     
   \[图片省略\]17761920×2560 1.34 MB  
     
   \[图片省略\]17911920×2560 1.27 MB  
     
   \[图片省略\]17921920×2560 1.05 MB  
     
   \[图片省略\]17941920×2560 1.01 MB  
     
   \[图片省略\]17961920×2560 991 KB

2. **发言者 2**（回复第 1 条）：So cute\! I love how heirloom he feels.

3. **发言者 1**（回复第 2 条）：Thank you :purple\_heart:

4. **发言者 3**（回复第 1 条）：That is so cute\! What a lucky partner and lovely gift.

5. **发言者 1**（回复第 4 条）：Thank you. :blush:

6. **发言者 4**（回复第 1 条）：Zippers are tricky\! I tried making a zippered pouch and/or purse too, but failed ever zipper

7. **发言者 5**（回复第 1 条）：What a neat idea for a bag\!\!

8. **发言者 1**（回复第 1 条）：发言者 4 zippers are tricky :face\_with\_crossed\_out\_eyes:  
     
   发言者 5 thank you :purple\_heart:

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What of your Journey in Japanese?  
     
   It’s been a long time, since the Pagodas, Temples, Shrines and Kimono’s, captivated my mind. Those days have long gone and replaced, is a much more realistic understanding of Japan and the monotony of pile driving, cram, cram, cram, Japanese until it’s no longer a matter of possibility, whether I get it right or not. I can be listening to a collative learning analysis on Kubrick and score  100%. The amount of pile driving has far outweighed the magical, narrow minded, pearly eyed place that I started out at. Perhaps that is also part of the journey, that’s what it means to grow up right?

### 讨论 27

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

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]  
   已经显示 CF 出售域名，站点关闭了了吗？

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problem with dictionaries that references each other  
     
   Godot Version  
   V 4.7.2 for windows  
     
   Having issues with dictionaries that reference each other  
   I have two nodes with the script below  
     
   extends Node  
   class\_name Test\_Node  
     
   \[某参与者\] var dict\_test : Dictionary\[Test\_Node, int\]  
     
   In the first node’s dictionary the key value is the second node, and veceversa.  
     
   When I try to change the value associated with the key on either node, I get the following error.  
     
   ERROR: core/variant/variant\_parser.cpp:2177 - Max recursion reached  
     
   ERROR: core/variant/variant\_parser.cpp:2177 - Max recursion reached  
     
   ERROR: core/variant/variant\_parser.cpp:2177 - Max recursion reached  
     
   ERROR: core/variant/variant\_parser.cpp:2304 - Max recursion reached  
     
   Any ideas of what is happening or how to fix it?

2. **发言者 2**（回复第 1 条）：The following runs without a problem:  
     
     var d : Dictionary\[Dictionary, Dictionary\] = \{\}  
     d\[d\] = d  
     
   So clearly recursive dictionaries by themselves work \(although I’m pretty sure my example leaks memory\).  
     
   How are you trying to change the value in the dictionary?

3. **发言者 1**（回复第 2 条）：I’m just changing the value in the inspector

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 分享婚姻中的鬼故事  
     
   先祝您手續順利  
   可以順利和平的分開  
   —  
     
   看完文章其實有一種奇怪違和的感覺  
   為什麼先生會不想離？  
   按照版主給的資訊  
   \*他根本不愛也不關心你這邊確定（無性\+生病事件還有日常相處）  
   \*看起來也沒有很疼小孩（湯姆熊事件直接丟包）  
   對他來說，有什麼理由堅持著不離？按照文章資訊換作任何人都會開開心心的簽字恢復單  
   身吧。  
   反正本來就不愛，不是剛好擺脫嗎...  
     
   是否是經濟或是什麼其他財產、人生規劃或是其他的考量嗎？還是可以補充更多先生的資  
   訊（他的付出、優點和他不願意離的原因），相信他不是一無是處吧？不然怎麼可以撐快  
   15年的...

2. **发言者 2**（回复第 1 条）：1.自己過不如意也要拖對方下水2.想從對方拿好處再離

3. **发言者 2**（回复第 1 条）：3.為了社會觀感或會影響到工作而不離

4. **发言者 3**（回复第 1 条）：很多假面夫妻啦  為了五子登科  尤其是堅持生男的

5. **发言者 3**（回复第 1 条）：我有同學甚至說生女的沒生到兒子很丟臉

6. **发言者 3**（回复第 1 条）：還直說"覺得輸給別人" 這世上勢利眼很多的

7. **发言者 3**（回复第 1 条）：我以前跟你一樣會問這種問題  為什麼父母沒愛了還不

8. **发言者 3**（回复第 1 条）：離  後來諮商\+上網問鄉民才搞懂\(結果被當成在抱怨\)

9. **发言者 3**（回复第 1 条）：有些人從一開始結婚就是功利主義 只想找到方便自己

10. **发言者 3**（回复第 1 条）：五子登科或證明自己是人上人用的 沒有什麼真愛啦

11. **发言者 4**（回复第 1 条）：發現對象很好用就騙結婚\+1，對方發現不對勁也拖著不

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：南方朋友去了北方之后让我大冬天的拿冰块敷伤口，我说冷啊冷啊他才反应过来南方没暖气  
     
   看看，看看，有暖气给南方孩子惯成啥了，都忘记自己老家乡什么气候了\( \`д´\)σ

2. **发言者 2**：ﾟ∀ﾟ\)σ说明不够南，你换个海南的试试

3. **发言者 3**：此间乐，不思蜀\(\`ヮ´ \)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What code looks like when you're blind

2. **发言者 2**（回复第 1 条）：I think a 某社区 video showing a short session of this would be super useful to understanding the setup :\)

3. **发言者 3**（回复第 1 条）：Thanks for sharing this - really interesting to read.

4. **发言者 4**（回复第 1 条）：The article mentions   
   1. Hearing the code aloud as spoken English  
   2. Picturing the code in your head as Braille  
   But, do you ever utilize some sort of physical "Braille Screen" that raises bumps for each character and then you read it with your fingers? I've seen such a thing in a TV show with a blind character.

5. **发言者 5**（回复第 1 条）：...and what does it \*sound\* like?

6. **发言者 1**（回复第 1 条）：A few people asked what all of this actually sounds like, so I've attached an audio recording of a couple of minutes of me going through an fmt::Debug impl in libhlp, at two different speech rates, and explaining a couple of things along the way.

7. **发言者 1**（回复第 2 条）：Thanks, I've now added audio :\)

8. **发言者 1**（引用未收录发言）：Thanks\! :\) the post now includes an audio demo.

9. **发言者 6**（回复第 1 条）：This is fascinating, thanks for sharing.

10. **发言者 7**（回复第 6 条）：I'm glad you include a slowed down version - even that is quite fast for my ears, the full speed version is incomprehensible.  It's incredible\!

11. **发言者 8**（回复第 7 条）：As a point of reference, your painfully slow example was just barely slow enough for me to hear.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 - \#21 Dancer - Procedural  
     
   The plan was to check out Cloth Dynamics node and gizmos. Also I wanted to make a skydancer for a looong time.  
     
   \[图片省略\]BJ1080×1080 61.3 KB  
     
   \[图片省略\]Sparkle1080×1080 55.3 KB  
     
   The project is split into 3 parts:  
     
   Sewing  
     
       
       \[图片省略\]  
       
     
   Animating body  
     
   Animating fringes  
     
   I’m using noise textures for variation in up force and to add wobbling.  
     
       
       \[图片省略\]  
       
     
       
       \[图片省略\]  
       
     
   These tutorials by Johnny Matthews were very helpful: stitching, pressure, parameters.  
     
   I hope there will be cloth self collision at some point..

2. **发言者 2**（回复第 1 条）：This has to be one of my favourite projects in a long time, such cool designs\!

3. **发言者 3**（回复第 1 条）：This is more then impressive\! Is this simulated by physics?

4. **发言者 4**（回复第 1 条）：I love it\! I made a sky dancer once a couple of years ago with cloth but this is so much more versatile.

5. **发言者 5**（回复第 1 条）：perfection.  
     
   happy \[skydancing\] :blender\_logo\_64\_png:ing\!

6. **发言者 6**（回复第 1 条）：Amazing\! nice work\!

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lord Grey trifft keine Schuld  
     
   \[图片省略\]10000249471920×1382 331 KB  
     
   Klassischer STRG\+Z Moment.

2. **发言者 2**（回复第 1 条）：kommt jetzt pro Bild ein neuer Thread? :facepalm:

3. **发言者 1**（回复第 2 条）：Ah sorry… ich bin nicht so oft im Forum aktiv😅 ich werde die dann in einem thread sammeln. Sorry.

4. **发言者 2**（回复第 3 条）：Alles gut :wink:  
     
   Gibt/Gab hier schon mal einen User, der in sehr kurzer Zeit seeeeeehr viele Threads eröffnet hatte, der wurde dann gesperrt :sweat\_smile: nicht, dass dir das auch passiert.  
     
   \(Hat mich nur gerade getriggert, sorry auch von meiner Seite dafür\)

5. **发言者 1**（回复第 4 条）：Danke dir, und sorry fürs triggern😅

6. **发言者 1**（引用未收录发言）：Ah… ich verstehe… wusste nicht, dass Fanart auch da gepostet werden darf. Dann hab ich wieder was gelernt🙂 Vielen Dank.

7. **发言者 3**（回复第 6 条）：Der Link aus dem Stream führt auch in den Thread :slightly\_smiling\_face:

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Confused with pattern  
     
   Hi, Ive started knitting Purl Soho Timberline  Cowl pattern  
     
   However, I’m already confused as the pattern says to repeat rounds 6-9 then rounds 1-9 but there are only 5 rounds  
     
   Please help  
     
   Thank you

2. **发言者 1**（引用未收录发言）：Thank yo makes sense now :blush:

3. **发言者 2**（回复第 2 条）：It’s so easy to miss the important bit, sometimes\!  I find it helpful to read the pattern out loud–it seems to make sure I actually SEE all of the words.

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hum In Supernait3 with no coneections  
     
   I have a low-level hum in both speakers not impacted by the volume control.  
     
   I have tried switching cables and wall outlets; nothing helps.  
     
   On one cord I could lift the ground with no change to the hum.  
     
   Any advice?

2. **发言者 2**（回复第 1 条）：What source was selected.  
     
   There’s usually a bit of noise on phono inputs with nothing connected because the circuitry expects a transducer. :thinking:

3. **发言者 1**（回复第 2 条）：There is also the same hum with all connections made, a Black Ice Audio F159 phono preamp and DAC connected.

4. **发言者 2**（回复第 3 条）：Hi  
     
   Not unusual to hear something very light hiss from tweeter and slightly deeper one from bass mid but not a hum as such.  
     
   Check all earths connected properly.  
     
   I’ve got a Supernait 3 but no hum from speakers. :thinking:

5. **发言者 1**（回复第 4 条）：Not a hiss, but a hum

6. **发言者 1**（回复第 5 条）：Sometimes I can move the power cable and it goes away.

7. **发言者 3**（回复第 6 条）：\[图片省略\] 发言者 1:  
     
   Sometimes I can move the power cable and it goes away.  
     
   If that’s the case, it could be the power lead is close to a signal cable.

8. **发言者 1**（回复第 7 条）：The power cord runs off the side directly the opposite direction of input cables.

9. **发言者 2**（回复第 1 条）：\[图片省略\]IMG\_1362615×558 19.4 KB

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Business valuation for a pre-revenue startup?  
     
   I have a pre-revenue startup with a working product and existing demand in the market but so far no revenue, how does one value my business?Which method is best in this case?  
   - Asset?  
   - income?  
   - or market based?

2. **发言者 2**（回复第 1 条）：How many customers using it right now?

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Decorative Beaded and Peacock Feather Hat  
     
   This is a Christmas gift for a friend of mine that loves decorative hats. Found the hat at a local thrift store. Beads I already had in my stash and peacock feathers were free from someone in my neighborhood. I posted in my local 某社区 group and I had great response from people who raised peacocks.  
     
   I don’t have progress photos, unfortunately I forgot to take them. It’s pretty easy to just string some beads and measure around the brim of the hat. Cut the feathers down to fit  
     
   \[图片省略\]10000226131920×1446 724 KB  
     
   \[图片省略\]10000226071920×1446 454 KB  
     
   \[图片省略\]10000226081920×1446 417 KB  
     
   \[图片省略\]10000226061920×1446 597 KB

2. **发言者 2**（回复第 1 条）：the colors are fantastic and an excellent addition to an already beautiful hat. You’re a very good friend &lt;3

3. **发言者 3**（回复第 1 条）：Such a lovely and thoughtful present\!

4. **发言者 4**（回复第 1 条）：Beautiful\! How fortunate your friend has YOU\! I love this hat\!

5. **发言者 5**（回复第 1 条）：What a glorious focal bead\! Hope your friend loves it.  
     
   \(although my mind immediately jumped to this ridiculous McSweeny’s post…\)

6. **发言者 6**（回复第 1 条）：Such a lucky friend\! This is stunning.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A question about the 練習問題 「せわしないを送っているので余裕がありません。」  
     
   I’ve never seen an i-adjective \(or any adjective I guess\) take the particle “wo” like this before. Is that normal? Why does it happen?

2. **发言者 1**（引用未收录发言）：whats wrong with you

3. **发言者 2**（回复第 1 条）：My impression is that this sentence is just plain grammatically incorrect and instead should be something like  
     
   せわしない日々を送っているので余裕がありません。

4. **发言者 1**（回复第 3 条）：thanks, you must be right. Its a sign of how much I trust 某社区 that I thought it was a new grammar point, haha\!  
     
   edited to add, the staff fixed the sentence now :slight\_smile:

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Security Alert During System Upgrade: Should I be Worried?  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.46  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: No  
     
   Describe your issue  
   I got an email security alert from around the time I was performing a system update:  
     
   \[链接隐去\] Dec 17 16:12:26 : my\_username : 2 incorrect password attempts ; TTY=tty1 ; PWD=/home/my\_username ; USER=root ; COMMAND=/usr/bin/ss -tulpn  
     
   I don’t remember running that command, but when I check logged in users, login history, and bash history, nothing unusual is present. Should I be worried about system compromise? What is likely to have happened here?  
     
   Share relevant logs or error messages  
   None

2. **发言者 2**（回复第 1 条）：Most likely problem is you’ve run sudo whatever from a user not in wheel group OR you’ve tried to run sudo -u someother\_user not as root.  
     
   All in all - stay vigilant, but these kind of mailing may as well have ‘honest mistake’ roots.

3. **发言者 1**（回复第 2 条）：The thing that worries me is that the only commands I ran that day were:  
     
   sudo yunohost tools update &amp;&amp; sudo yunohost tools upgrade system  
   sudo systemctl reboot

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：都用啥配置机器，我有一台 64G 的 MBP M4PRO 可以吗？

2. **发言者 2**：4070 12G 显卡\+64G 内存，目前跑 Qwen4-35B-A3B-abliterated 的 Q4 量化版本。主要用来处理一些 文生图/图片编辑提示词优化扩写 NSFW 敏感文字 or 图片处理  
   64G MBP 可以跑，你问问 AI 相关配置。

3. **发言者 3**：发言者 2 能到多少 token/s

4. **发言者 4**：本地模型显卡是满载运行的吗，电费一个月是不是也得一两百

5. **发言者 2**：发言者 3 20t/s 左右， 256K 上下文

6. **发言者 5**：我的  
   模型：QWen4-35B-A3B 的 IQ4 量化，256K 上下文  
   硬件：4070TiSuper 16G 显存 32G 内存  
   引擎：Seppia v0.7.0，Dflash  
     
   速度能到 150-200t/s，用 dsh 跑 agent 速度还可以，电费估计一月下来得上百，如果用 mac 电费应该便宜。

7. **发言者 6**：手持 4060 的笔记本，虽然内存 64g，本地大模型完全不举，看了看 64g 的 mac，发现还是老老实实订阅吧。  
     
   按现在的发现速度，大模型应该智力提升，对硬件的需求降低，总有一天大模型会像病毒一样，跑在我家电饭锅上，处理个什么需求，发热量顺便把饭给煮了

8. **发言者 7**：刚把这个跑起来：  
   Model and engine  
   Model deepseek-v4.1-flash-1214-xq-exl3  
   Engine built from source  
   Context 524,288 tokens  
   Images on  
   This PC  
   GPU NVIDIA GeForce RTX 4090 D, 48 GB  
   CPU Intel\(R\) Xeon\(R\) CPU E5-2696 v4 @ 2.20GHz, 88 threads  
   RAM 216 GB

9. **发言者 8**（回复第 7 条）：\[引用第 7 条\] 哈哈，看了你的评论笑的不行。

10. **发言者 9**：一台 MacStudio m5u 512g 跑 deepseek v4.1 flash 1214 原始精度，外挂一个无审查补丁  
     
   主要用 omlx 和 mlx-serve 两个服务端，速度 60-90tok/s 不等，coding 更快一些

11. **发言者 1**：某参与者 成功种草我搞一套新款的 PRO

### 讨论 42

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

2. **发言者 2**（回复第 1 条）：覺得你辛苦了，小孩到成年出社會為止還有的累

3. **发言者 3**（回复第 1 条）：加油！

4. **发言者 4**（回复第 1 条）：臚l的陪伴只是一段，青春期大好大壞很難說；伴侶

5. **发言者 4**（回复第 1 条）：也是，最後能一直陪自己的只有自己。

6. **发言者 4**（回复第 1 条）：不過兩者角色不同，別為了孩子放棄追求親密關係，這

7. **发言者 4**（回复第 1 条）：是為了不讓未來有後悔或自認犧牲產生憎恨的可能

8. **发言者 5**（回复第 1 条）：才5歲 想得太美 越大你需要煩惱的事會越多

9. **发言者 6**（回复第 1 条）：人的內核3歲就能看到老 7歲前的恐懼影響人一生

10. **发言者 7**（回复第 1 条）：好險你沒有"覺的"從5樓跳下去不會死~~~

11. **发言者 8**（回复第 1 条）：真不錯 但 為什麼要和我回報 其實我不care

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1. 大娃力大无穷→太平天国＋义和团  
     
   大娃代表旧式农民阶级的自发反抗伟力。  
     
   太平天国反封建王朝、建理想天国，但纲领空想、内部内耗，最终被中外反动势力联合镇压。义和团反帝怒火极猛，但盲目排外、组织松散、迷信色彩重，火势失控反伤自身，最后被中外势力联合绞杀。  
     
   2. 二娃千里眼顺风耳→开眼看世界的知识分子  
     
   二娃耳目灵通，象征林则徐、魏源、严复这类开眼看世界、译西学、开风气的人。  
     
   但“看见”不等于“改造”：能看到世界，却看不清制度根子；学到的新知再好，也可能水土不服。  
     
   3. 三娃铜头铁臂→洋务派  
     
   三娃铜头铁臂，像洋务运动办工厂、造轮船、建海军，器物和军事外壳很硬。  
     
   但制度是软肋：“中体西用”，只学技术不改制度，甲午一战露馅，被旧制度“穿小鞋”击败。  
     
   说明：只学器物不改制度，硬壳也撑不住。  
     
   4. 四娃喷火→资产阶级革命派/辛亥革命  
     
   四娃喷火，象征暴力革命推翻封建王朝，火势很猛。但火烧得不彻底：反帝反封建不彻底，胜利果实被窃取，未触及底层。  
     
   5. 五娃吐水→维新派/改良派  
     
   五娃吐水，像维新派想以渐进改革“润化”旧制度、变法图强。  
     
   但水无定形，改良派无实权、无群众，被旧势力反扑；水也容易被旧势力污染利用。  
     
   说明：改良道路走不通，没有实权和群众基础，渐进改革顶不住旧势力。  
     
   6. 六娃隐身→新文化运动/五四  
     
   六娃隐身，象征进入思想精神领域，启蒙、唤醒民众。  
     
   但“隐身”不能单独打败妖精：思想启蒙很重要，还要转化为社会动员和组织行动。  
     
   7. 七娃宝葫芦→被启蒙后的分散进步力量/早期马克思主义传播与工人运动  
     
   七娃最小，宝葫芦能收拢力量，象征被启蒙后的进步力量开始聚集。但早期力量零散、易被外部操控、缺统一领导，宝葫芦会被蛇精骗走。  
     
   宝葫芦的真正力量不在法宝，而在七兄弟和爷爷——即人民。后来在先进理论、政党领导、统一战线和人民战争中组织起来，七兄弟合体成“小金刚”，才象征全民族抗战、统一战线和最终胜利。

2. **发言者 2**：你是山东的吗

3. **发言者 3**：不会是震撼首发吧，不管了 先合影  
     
   \( ﾟωﾟ\)Y

4. **发言者 4**：葫芦娃索隐派还真是第一次见

5. **发言者 5**（回复第 4 条）：\[引用第 4 条\]  
     
   还有武林外传索隐派的，没想到吧  
     
   编剧是社死了不是真死了\( ﾟ∀。\)

6. **发言者 6**：往事越千年，魏武挥鞭

7. **发言者 7**：感觉像刚考完政治考疯了\( ﾟ∀。\)7

8. **发言者 1**（回复第 1 条）：\[引用第 1 条\]  
     
   请注意：四娃和五娃的出场时间在葫芦兄弟和葫芦小金刚里是反过来的  
     
   葫芦兄弟第7集水火奇功中四娃先于五娃出生几秒（尽管火先出世，但把水放在了前面）  
     
   而在葫芦小金刚中则是五娃先被蛇精撬出来（四娃在后续剧情承担更核心的解救任务）  
     
   因此这里五娃虽然在排名靠后，却代表着历史先发生的维新派  
     
   \( ﾟ∀。\)当然前面也不是严格按历史顺序排的

9. **发言者 8**：怎么不是欢乐恶搞

10. **发言者 9**：\( \`д´\)让我看看，小蝴蝶能索隐出什么

11. **发言者 10**：我去，葫芦娃索隐派！

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Yugo Programming Language

2. **发言者 1**（回复第 1 条）：Another entrant into the new systems language space mashing up ml, go, and zig and rust.   
     
   It’s not crystal clear how much of this is actually implemented, unfortunately.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making of 90s Summer Holidays  
     
   Hello everyone, we are a small team from India creating hand drawn 2d animation using Blender and Krita. This is a small behind the scenes video explaining our workflow.  
     
       
       \[图片省略\]

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lord Henry und seine Mani-Pollitur  
     
   \(Thema vom Verfasser gelöscht\)

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I wish 某社区 offered full \(English\) translation of Review sentences  
     
   Whenever I’m doing my Reviews, while I alway have the Hint level set at Level 1, such that I can at least clearly understand the word/tense they are looking for, to fill-in the Blank, often times I may not understand the entire sentence…some of the vocabulary or grammar.  
     
   And while I’m usually still able to get the answer Correct, nonetheless, after the fact, I’d like to be able to understand what the full sentence was saying.  But unfortunately, when we click on ‘Show Info’, while 某社区 provides us with all kinds of other information, and even other example sentences, it never tells us what the Review sentence at the top of the page meant.  So then I have to Copy/Paste the sentence into Google Translate to understand this.  
     
   I don’t want to be able to just ‘get the Review answers right’…I want to also be able to put the answer in context…to understand its contenxt…as part of the overall sentence.  
     
   I really don’t get why the full sentence translation isn’t provided by 某社区, at the very top of the More Info section.

2. **发言者 1**（回复第 1 条）：Ignore above post.  \(I wanted to Delete it, but I see no Delete option?\)  
     
   Anyway…I swear in the past - or am I imagining things? - that they did not previously offer the above, as part of ‘Show Info’.  But I just double-checked, and now I am seeing full translations of my Review sentences, at the top of the ‘Show Info’ section.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wee winter bird ornaments  
     
   I’ve wanted to try Down East Thunder Farm free felt patterns for ages and had a recent swap with a bird lover I thought they would be perfect for :slight\_smile:  
     
   \[图片省略\]IMG\_15071226×1810 352 KB  
     
   \[图片省略\]IMG\_15082278×3334 1.82 MB  
     
   \[图片省略\]IMG\_15091273×1888 375 KB  
     
   The only problem was choosing just one, which turned out impossible, lol. So I consider this ONE ornament “set” hahaha.  
     
   I’ll be making more, I’m sure. I just love them.

2. **发言者 2**（回复第 1 条）：These are gorgeous\!  Oh my gosh, no wonder you couldn’t pick just one.

3. **发言者 3**（回复第 1 条）：I love them, too, and they now belong to me\!\!

4. **发言者 4**（回复第 1 条）：They’re wonderful and you did such a great job\!

5. **发言者 5**（回复第 1 条）：I have all her patterns\! You did a great job making these. Perfect winter birds. Lucky 发言者 3\!

6. **发言者 6**（回复第 1 条）：I love her patterns. I made a bird as well a couple years ago for a swap. :purple\_heart: You did a great job on these\!

7. **发言者 7**（回复第 1 条）：Absolutely lovely.  :heart:

8. **发言者 8**（回复第 1 条）：These are so sweet\! No wonder you couldn’t pick just one.

9. **发言者 9**（回复第 1 条）：Wow, these are beautiful\!

10. **发言者 10**（回复第 1 条）：Beautiful\! You do such a lovely job with felt 发言者 1 \!

<!-- samples:end -->
