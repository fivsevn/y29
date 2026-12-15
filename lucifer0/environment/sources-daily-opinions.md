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

采集时间：2026-12-16 03:09:01（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Toolbox - BA25-08 10 Cubes  
     
   \[图片省略\]08 Toolbox-10 Cubes2000×1500 518 KB  
     
   In case it isn’t clear how the 10 cubes were used:  
     
   \[图片省略\]image1498×1050 47.7 KB

2. **发言者 2**（回复第 1 条）：Clean and precise 10 cubes modeling, nice work\!

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想问一下有无肥哥用过esjzone这个网站\( ﾟ∀。\)  
     
   小肥现在虽然登的进去但是加载速度比之前两个月前慢了好多，而且加载也经常出错，试过爬墙但也没快多少

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to shape shoulders and back neck  
     
   this is the instruction :Shape shoulders and back neck Next row \(RS\): Cast off 9 \[10: 11: 13\] sts, patt until there are 13 \[14: 15: 17\] sts on right needle and turn, leaving rem sts on a holder. Work each side of neck separately. Cast off 3 sts at beg of next row. Cast off rem 10 \[11: 12: 14\] sts.  
     
   With RS facing, rejoin yarn to rem sts, cast off centre 35 \[35: 37: 37\] sts, patt to end. Complete to match first side, reversing shapings. Therefore need to cast off the 35 stitches before completing the first side,    but don’t know how to reverse shapings for the 2nd side of the neck and shoulder.  :frowning:

2. **发言者 1**（引用未收录发言）：thank you for your help.  I am following the pattern Textured Cardigan \| Women's Knitting Pattern \| Rowan

3. **发言者 1**（引用未收录发言）：thank you so much for providing me with the instructions and the diagram. :folded\_hands:

4. **发言者 2**（回复第 2 条）：Cute\!

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Why do nations become hostile toward one another?  
     
   Why can’t they unite and cooperate to foster human progress?

2. **发言者 2**（回复第 1 条）：It's not the population, it is the rulers and bankers.Throughout history, it was always about loot, treasure and tributes. In many cases the bankers were like VCs, funding both sides at interest rates where they made out like bandits regardless of which side eventually won. These days you also have the MIC that profits from wars. The gravy train just rolls on.

3. **发言者 1**（回复第 2 条）：So, this is the result of the interplay between human nature and practical interests.

4. **发言者 3**（回复第 1 条）：Socialism.Murdered 100 million last century, we fought two world wars to put it down.

5. **发言者 1**（回复第 1 条）：The "prisoner's dilemma" in game theory: everyone knows that cooperation yields a better outcome, but for fear of being betrayed by the other party, they ultimately choose not to cooperate.

6. **发言者 4**（回复第 4 条）：The so-called "National Socialists" were not socialist. \[链接隐去\]

7. **发言者 5**（回复第 1 条）：Over the years I realized that the best and most fundamental, accurate and low level \(as in "low level programming language"\) answer is — sinfulness of human nature. There is a potential for a very ugly and unwarranted shit in every one of us, no exceptions. And it manifests itself unless one puts some intentional effort to foster the good parts.

8. **发言者 6**（回复第 1 条）：Because people feel different about anything when something happens. Some people unite, some people change. Have a good day. I respond rarely, if I want, if I can and if I read.

9. **发言者 1**（引用未收录发言）：This is a very interesting angle.

10. **发言者 7**（回复第 4 条）：You appear rather confused. What part of the Keisers' war \(or Hitlers war for that matter\) involved 'putting down' socialism?If anything, the Keisers' war promoted a rise in left wing politics throughout Europe as people questioned the ruling classes that lead them into war; the Russian revolution being the most extreme example.

11. **发言者 8**（回复第 5 条）：I don't think "fear of being betrayed by the other party" is the primary driver. As long as the other players in the prisoner's dilemma can't consistently punish you \(because you're generally stronger\), you can maximize your wealth by periodically defecting.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：SPECIAL 20G KVM PROMO V5 - CN2 GIA ECOMMERCE  
   之前是用这两个机房  
   US: Los Angeles, California \(DC6 CT CN2GIA-E, CMIN2, CUP\) \[USCA\_6\]  
   US: Los Angeles, California \(DC9 AMD\+NVMe, CT CN2GIA-E, CMIN2, CUP\) \[USCA\_9\]  
   用了很多年，之前只要开会前后就无法用，从各种最早的 ss，到 trojan，vless 各种。  
   纯自用也没分享的。  
   之前那个 IP 用了 5 年以上，切了个日本新机房。  
   Japan: Tokyo \(AMD\+NVMe, China Direct\) \[JPTY\_1\] \(current\)  
   说下问题吧  
   重新用 3X-UI 建了个，vless\+Reality   
   一个 443，一个 8443，8443 几乎没用过几天端口就被 ban 了  
   443 现在是可以 ping 的通，但是连不上  
   把 443 改成任意端口就可以用。  
   也就证明 IP 没问题  
   TCPing 测速 443 的话全绿  
   都说 443 反而更安全。  
   或者各位大佬有推荐可以搭建一个长期稳定的吗？  
   真的只查资料，连 某社区 都没看过  
   但是经常不稳定的想用的时候就连不上很闹心。  
   现在切换了个 65741 的端口大概用了一个多月还没问题。

2. **发言者 2**：可以用这个工具检测下是否被墙了：\[链接隐去\]  
     
   支持 IP 或 IP\+端口。

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Should a beginner use tilemaps or sprites for level design?  
     
   Question  
   so i was thinking of making a auto runner with endless levels, and id figured id ask a question: what should i be using for level design, tile maps or sprites? i was trying the latter a bit, but it seems a bit annoying to use. and tile maps look easier to use. but, i’ve heard that i should be using sprites and not tile maps. which one would y’all recommend?

2. **发言者 1**（引用未收录发言）：i think i did this already \(after realizing i was learning godot wrong\). i’m just trying to figure out what to work on next. and i thought an auto runner would be easy enough to do.

3. **发言者 2**（回复第 2 条）：Thing is, you ask such a broad question any answer becomes valid. My suggestion: try them both, compare what works for you\!

4. **发言者 3**（回复第 1 条）：You can use hand-crafted tilemaps instead of filling them with code.  The key is to have multiple tilemaps, or multiple copies of the same tilemap.  Place one tilemap, and when the player gets near the end of the map, place another one next to it to create the illusion that you have one infinitely long tilemap.

### 讨论 7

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

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any interest in a Gilmore Girls swap?  
     
   Hi Friends\!  
     
   I am getting to the end of a binge watch of Gilmore Girls and thought I would gauge interest to see if anyone would want to join in on a themed swap? This show is constantly playing for me- as soon as it ends, episode one is restarted.  
     
   I would love to receive some Stars Hollow goodies and I would be willing to organize. I would think we would want to start this after the holidays, just to let the craziness die down a bit and maybe have it as a swap with multiple items?  
     
   Let me know\!

2. **发言者 2**（回复第 1 条）：\[某参与者\] - tagging you for this one\!

3. **发言者 3**（回复第 1 条）：Love Gilmore Girls. And yes\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Better Software Conference 2026

2. **发言者 1**（回复第 1 条）：This is the second instalment of the conference. Talk videos from this year are being published on \[their 某社区 channel\]\(\[链接隐去\]

3. **发言者 2**（回复第 1 条）：Excited for the talks\! Last year’s were great.  
     
   Not sure if there’s anyone working on the conf here, but the website is kind of broken on mobile \(iOS\)

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wedding present  
     
   Odd request, but looking for ideas. Our daughter is getting married next year. She has done us a massive favour and of there own choice opted for a small intimate “do”. We are going to cover this, but as they are way under the expected outlay I thought that some hifi might be a nice bonus gift. So here is the brief:  
     
   Budget £1000 - 1500  
     
   They both prefer " warmer" to “bright” He has some brand loyalty to Ruark. Medium sized room. They have a NAS with lots of films stored and soon to be lots of their CDs. Happy to go preloved.  
     
   Minimum requirement, amp and passive speakers. Streaming a bonus, CD player not too bothered.  
     
   The obvious route is a Ruark r610 and sabre r speakers, does the collective have any more imaginative ideas?

2. **发言者 2**（回复第 1 条）：Muso?

3. **发言者 3**（回复第 2 条）：\+1 for a MuSo and give the rest of the money towards the honeymoon

4. **发言者 4**（回复第 1 条）：Have they clearly said that they’d like some hifi equipment? If not there is a big risk of giving them something that clutters up the place. If it were me I’d give them a cheque for £1,500 to do with as they please.

5. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Think creating lasting memories  
     
   That’s the beauty of buying Vinyls or Cds.  
     
   In 40 years time when they play or hear a record they will remember when they bought that record together, or if it was present.  
     
   That won’t happen with streaming.

6. **发言者 5**（回复第 1 条）：Denon do some very nice sounding and very nice looking gear.  
     
   Peter Tyson do some great value bundles.  
     
   This one is £1500  
     
   \[图片省略\]10000048441080×1906 218 KB  
     
   Photo NTS. :grin:

7. **发言者 1**（引用未收录发言）：We’ve done the jewellery thing with her having a ring made using stones from a couple of unworn family pieces. She is probably harder to buy jewellery for than hifi.

8. **发言者 1**（回复第 1 条）：We have discussed hifi, it is something they were thinking of, so not a total stab in the dark.

9. **发言者 6**（回复第 1 条）：Spend it all on an ex-dem Atom \(with full warranty\) and let them purchase their own speakers to suit their room/style/listening preference, etc.  It’ll be the gift that just keeps on giving pleasure for a decade or more.

### 讨论 11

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

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 - Dancer  
     
   \[图片省略\]4096×4096 570 KB  
     
   Robot doing Robot dance

2. **发言者 2**（回复第 1 条）：heh, good one

### 讨论 14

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

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ethernet or WiFi  
     
   Is it worth the trouble drilling a hole through my floor and pulling an ethernet cable into my basement studio or is WIFI not really a bottleneck?  Primarily music production and general internet

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：想看看自己的头像听到鼓点会怎么蹦？我做了个网页版的 \[Head Bop\]\(\[链接隐去\] 6 秒的带音乐短视频，也可以导出无声 GIF。  
     
   不用注册，点首页的 Try a character 就能拿内置角色试。可以先把 Shake 调到 0，看它一本正经地点头，再把 Nod depth 拉大，看看同一段音乐能有多上头。  
     
   免费导出是 720p，会带水印。用自己的照片时，网页会把缩小后的图片发到服务器抠图。  
     
   想听听大家的意见，默认的点头节奏踩得准吗？如果觉得抢拍或慢了半拍，欢迎告诉我用的是哪个角色。

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The AdMob plugin does not appear.  
     
   Godot Version  
   4.6  
     
   Question  
   I installed the Admob Cengiz pz plugin, but it doesn’t appear, so I can’t activate it.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Warum wird alles Mittwoch Abends hochgeladen?  
     
   Beim Blick auf den Uploadplan wünsche ich mir gerne etwas mehr Aufteilung auf die anderen Tage, im speziellen hier bezogen auf die Talkformate.  
     
   Nächsten Mittwoch sollten innerhalb einer Stunde Nerd Quiz, Kino Plus Sonderfolge und der Gametalk hochgeladen werden. Wäre doch schön wenn hier ein paar Formate mehr Spotlight an einem Montag oder Dienstag Abend \(wie früher Gametalk\) bekommen würden. So hat man als Konsument eventuell auch mehr Zeit mehreres anzuschauen. Mittwoch Abend bin ich beispielsweise gut bedient mit dem Angebot aber Montag Abend wär so ein Format doch auch schön.  
     
   Liebe Grüße,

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

1. **发言者 1**：User script to reveal pitch accent during reviews  
     
   I want to check my knowledge of pitch accent during vocab reviews, so I found myself pressing F to bring up the More Info screen during every single review, which got so tedious I decided to automate with Claude.  
     
   Here’s the link:  
     
   \[链接隐去\]  
     
   What it looks like:  
     
   \[图片省略\]image1559×784 123 KB  
     
   Footnote: I know most advice on the internet says it’s bad to focus on memorizing pitch accent, and it’s true that real spoken Japanese doesn’t follow pitch accents in the dictionary 100% of the time, but I still wanted to make this.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：3D Printing Craftalong\!  
     
   Hi\!  
     
   You’ve found the 3D Printing Craftalong\! Post what you’re making, ask questions, have fun\!  
     
   This is a spot for all our “makes,” whether they’re a crafty project you’re working on or simply some useful shelf brackets. lol. Let’s see them all\!  
     
   \[图片省略\]IMG\_62174517×3127 1.66 MB

2. **发言者 2**（回复第 1 条）：Some of my favorite 3d prints, an exploding anatomical skull \(so many magnets\) and an Asaro head  
     
   \[图片省略\]IMG\_17741920×1440 171 KB

3. **发言者 1**（回复第 2 条）：I love the poly type look\! Does the exploding skull open up?

4. **发言者 2**（回复第 3 条）：Yep\! Its 22 pieces, IIRC, all magneted together so you can take it apart and study individual pieces.

5. **发言者 1**（回复第 4 条）：Wow\! That’s nuts. I haven’t done anything with magnets yet.

6. **发言者 1**（引用未收录发言）：I love it\! And I’m happy you had your glasses on. It looks like it’d hurt\!

7. **发言者 3**（回复第 1 条）：\[图片省略\]18281920×2560 603 KB  
     
   These are my current projects. About to take the supports off. One is bigger than I expected. Lol.

8. **发言者 2**（引用未收录发言）：You’ve been busy\!\! For the axe, you can try super gluing it back on if you want to try to save it.

9. **发言者 3**（回复第 8 条）：What type of glue do you use?  
     
   I’ve had a good experience with this one:  
     
   \[图片省略\]18311920×2560 662 KB

10. **发言者 4**（回复第 1 条）：I don’t have a 3D printer but love the things people come up with to solve a problem or create in general.

11. **发言者 1**（引用未收录发言）：A buckle\!\! Love practical stuff we can get on demand

### 讨论 22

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

4. **发言者 4**（回复第 1 条）：小刀也嫁入豪門過，後來離婚了

5. **发言者 4**（回复第 1 条）：霍家娶媳婦不太在意出身，似乎偏好

6. **发言者 4**（回复第 1 条）：家世清白的有名美女

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Open call: €10-€60 million programme for entrepreneurial tech and science leaders

2. **发言者 1**（回复第 1 条）：To be clear, I think our society has given entirely too much prominence and funding to "tech" in the past decades.  But I also think this kind of support for R&amp;D that does not have an immediate marketable application might lead to interesting failures.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cocktail Audio  
     
   I bought a Cocktail Audio streamer second hand and a few months later the company closed.  
     
   A German company has just released an app that brings CA streamers back to life, if you have not got the original App anymore.  
     
   Google Cuvée Audio

2. **发言者 2**（回复第 1 条）：Coktail audio, with Cuvée audio app, so probably next Champagne update.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：darktable windows insider program 12/13/26  
     
   Here’s the link to the latest weekly build of darktable 5.7, \[链接隐去\]  The list of latest changes is at Comparing e577330ea3…932be3daa0 darktable-org/darktable · GitHub

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Last Light - live Blender world-building WIP  
     
   We’re building The Last Light, a Blender world with a floating island, villa and pool. It’s still in an early blockout. We’re live now and feedback is welcome:  
     
       
       \[图片省略\]

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：求助下肥哥们，能不能推荐下工装的衣服裤子和鞋\(つд⊂\)小肥因为工作经常接触金属粉末，想买套粉末不会钻进的衣物里做工装，最好能有些保暖功能，虽然工作室里有空调但脚和手还是有些冷，之前一直穿的自己的衣服上班，现在两三个月了发现衣服里一照全是反光的金属颗粒\|д\` \)而且不保暖，价格希望在单件一百以下

2. **发言者 2**：先弄个N95吧

3. **发言者 3**：工装保暖鞋\( ﾟ∀。\)经典大黄靴子吧

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: MacPeek – Ports, Process, Memory, GPU and Alerts, from the Mac Menu Bar

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：真实合规 IP，千万级纯净池，190\+国家覆盖，城市级精准定位  
     
   \*\*✨ 兑换码：\*\*  
   &gt; QBQ7-KVLG-ENKT  
   WG6H-JFU9-VUYJ  
   BUL6-AUGJ-AUJU  
   2ZJ2-Y6KG-3ZEY  
   6GPE-HN5C-HVX2  
   KQLV-AC7A-23VE  
   \[联系标识隐去\]  
   RG37-455J-5HXT  
     
   📝 领取步骤：  
   官网注册：\[链接隐去\]  
   登录后台 → 用户中心 → CDK 兑换  
   输入码，流量到账  
     
   填邀请码 66668888 再送流量包  
     
   领了的回帖说一声用了哪个  
   📢 更多福利 👉\[链接隐去\]

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Modified Datum einer Karte/Kachel  
     
   Nach Änderungen möchte ich gerne wissen wann diese auf der Karte sichtbar sind, sprich das modified Datum der entsprechenden Kachel\(n\). Das für Standardkarte und CycleOsm, wo die Kacheln ja bei OpenStreetMap Frankreich gehostet werden. Auf odin kann man tatsächlich zugreifen und ich erhalte ab Zoomstufen 16 auch Ergebnisse. Ich finde eine solche Methode ziemlich umständlich. Eine irgendwie geartete Tabelle wäre aus meiner Sicht schon hilfreich. Gibt es so etwas oder wie löst ihr dieses Problem?

2. **发言者 2**（回复第 1 条）：Danke für die Erläuterung. Meine Frage war aus Interesse an deiner Arbeitsweise gestellt und sollte keineswegs infrage stellen, welche Informationen du für deine Mapping-Arbeit benötigst. Falls meine Formulierung anders angekommen ist, entschuldige ich mich dafür.  
     
   Ich wünsche dir viel Erfolg bei der weiteren Suche nach einer geeigneten Lösung.

3. **发言者 1**（回复第 2 条）：Danke für die Klarstellung. Vielleicht habe ich deine Frage auch vor dem Hintergrund der vorherigen Kommentare etwas falsch interpretiert. Insofern ist alles gut.

### 讨论 31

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

5. **发言者 5**（回复第 1 条）：Did you go to antique stores to find some of the pieces? I like how it folds out, too\!

6. **发言者 6**（回复第 1 条）：This is beautiful\!

7. **发言者 1**（回复第 1 条）：Thank you\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 健身VS皮拉提斯  
     
   最近有點被同事洗腦想去試試看皮拉提斯矯正體態  
   但自己有已經有在健身 不確定再多一個會不會太浪費錢

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Has TV firmware been optimised to illegitimately pass reviewer tests?

2. **发言者 2**（引用未收录发言）：I suspect the fix isn't always on because it affects some other part of display peformance \(ghosting or colors or whatever\). It's way cheaper to detect specific tests and simply turn on localized optimization at the expense of overall performance.

3. **发言者 3**（回复第 2 条）：Oh good point. The worst case scenario is a terrible panel which is bad at everything but can be made to pass each test individually by switching into a different cheat mode for each test, which makes that one test pass at the expense of making everything else even worse.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Deen Castronovo RIP  
     
   Anyone who is a fan of Journey will know who Deen Castronovo is as he has been their drummer for a number of years and he has tragically died age 62 during a private performance.  
     
   He will remembered by Journey fans as not only a superb drummer but also a very good vocalist who sounded remarkably like Steve Perry on tracks like Lights and Still They Ride.  
     
   RIP Dean

2. **发言者 2**（回复第 1 条）：Also excellent with his band Revolution Saints and more recently some good music as part of Generation Radio.  
     
   RIP - another one sadly gone.

3. **发言者 1**（回复第 2 条）：He was also part of the excellent Bad English along with Journey band mates Johnathan Cain and Neil Schon with John Waite on vocals, I think I have a copy of their self titled debut release that I must give a spin

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Post Quantum Cryptography PQC  
     
   Discuss  
   I ran a ssl cert test on my unpost domain and all the tests are saying my LE cert is ok but my server doesn’t support PQC / Post Quantum Cruptography. Specifically my server doesn’t support X25519MLKEM768. I’m on the latest yunohost how can I enable this? Or can the next update add support for it? Thanks  
     
   Test used: SSL Server Test \(Powered by Qualys SSL Labs\)

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：database migration SQLite &gt; MariaDB  
     
   Downloaded digikam 9.2 this morning and read that MySQL will not be maintained in the future: Also, MySQL support is dropped in favor of \[MariaDB\]. It’s highly recommended to migrate your database from MySQL to MariaDB..  
     
   I am on Appimage, Ubuntu 24.04 and currently use SQLite. To migrate I installed via packagemanager mariadb-client and -server. I tried to use database migration tool but was not successful. The mariadb binaries are found but upon initialisation it says “The internal server is not used and is not active”.  
     
   The log says: \[34mDigikam::DbEngineParameters::defaultParameters \[0m: ConnectOptions  “UNIX\_SOCKET=/home/georg/.local/share/digikam/db\_misc/mysql.socket”  
     
   SQLite works fine for me - will it be supported/maintained in future?  
     
   How to upgrade to MariaDB internal?  
     
   Greetings \!

2. **发言者 2**（回复第 1 条）：Keep in mind that MySQL is not the same thing as SQLite, they are completely unrelated projects \(other than both using SQL as query language\).  
     
   MySQL and MariaDB, on the other hand, are compatible \(the MariaDB documentation claims it is the successor to MySQL\).  
     
   So if you are now using SQLite, the change from MySQL to MariaDB is not a reason to switch to MariaDB.

### 讨论 37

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

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：好……冷……  
     
   本来想出门拿快递，一穿上运动鞋冻的一哆嗦\(;´Д\`\)发现自己还穿着加绒卫衣，脖子凉嗖嗖的，惊觉已经快忘记怎么过冬了。  
     
   肥哥们有无过冬好物推荐\|д\` \)

2. **发言者 1**：分享图片

3. **发言者 1**：已经冷的jp混乱了\(;´Д\`\)

4. **发言者 2**：被窝

5. **发言者 1**：分享图片

6. **发言者 3**：老吴哈吉米围巾\(　ﾟ 3ﾟ\)

7. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   已下单\(つд⊂\)

8. **发言者 4**：热水袋\(　ﾟ 3ﾟ\)

9. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   已买\(つд⊂\)

10. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   已严肃钻进被窝\(つд⊂\)

11. **发言者 4**（回复第 9 条）：\[引用第 9 条\]  
     
   执行力好高  
     
   那我这里还有一个  
     
   \(〃∀〃\)  
     
   \(つд⊂\)

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: If DeepSeek released a model that's better than Claude would you swap?  
     
   I think if Ds released a model at same pricing or even a bit more expensive with similar performance, Claude stock could have a huge dip. And ChatGPT be in big trouble to cover their future expensesWhat you think?Would you instantly swap and use ds? Your company would stop paying millions to Claude?

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：几年前就看到这个 get-某社区 项目，感觉很漂亮，但是自己不懂技术，无法操作。  
   \[图片省略\]  
     
   今天无聊突发奇想用 AI 来分析一下，一下就复刻了一个，但是内容换成了 某社区.  
   部署在 cloudflare pages 上，大家可以看看。  
   \[图片省略\]

2. **发言者 1**：\[链接隐去\]  网址是这个 。

3. **发言者 2**：我跟你类似，非常喜欢看 某社区，所以五月时就用 ai 复刻了 某社区 风格：赛博鸡蛋 - 数字羊毛: \[链接隐去\]

### 讨论 41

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

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Proposal to clean up multiple values in \`int\_name\` in Oman  
     
   I have noticed many nodes in Oman where the int\_name tag contains multiple names:  
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Relation: Gulf of Oman \(9326279\)  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
       
         \[图片省略\]  
     
         OpenStreetMap  
       
     
       
       \[图片省略\]  
     
   Node: Al Maladda \(1721019466\)  
     
     OpenStreetMap is a map of the world, created by people like you and free to use under an open license.  
     
       
     
       
         
         
       
     
       
     
       
         \[图片省略\]  
     
         overpass-turbo.eu  
       
     
       
         
     
   overpass turbo  
     
     A web based data mining tool for OpenStreetMap which runs any kind of Overpass API query and shows the results on an interactive map.  
     
       
     
       
         
         
       
     
       
     
   I suggest reviewing and cleaning up these tags across Oman, keeping only one international name per object in int\_name  
     
   Note: CoMaps renders all names stored in int\_name, resulting in multiple names being displayed on the map:  
     
   \[图片省略\]image647×1280 117 KB

2. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Al Maladda, Al Muladdah, Muladdah, Al Maladda, Al Muladdah, Muladdah  
     
   \[图片省略\] 某参与者:  
     
   Unless they’re different languages, which they don’t appear to be, then there only needs to be 3 of them shown, not 6.  
     
   Since this is Arabic, I assume the issue is that the correct Latin transliteration depends on the Arabic dialect and isn’t very standardized even then.

3. **发言者 1**（回复第 1 条）：Germany: 5 nodes have int\_name values longer than 30 characters containing , or ;  
     
   Iraq: 12225  
     
   Syria: 2136  
     
   Egypt: 1453 nodes  
     
   Oman: 861 nodes  
     
   Yemen: 416  
     
   Iran: 47  
     
   UAE: 17 nodes, all around the Oman border  
     
   Libya: 3  
     
   Morocco: 1  
     
   Sudan: 1  
     
   Tunisia: 1  
     
   Chad: 0  
     
   Algeria: 0  
     
   Somalia: 0

### 讨论 43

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

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：1 year streak  
     
   This topic exists purely for bragging, and if it gets deleted I will understand.  
     
   After getting sick last year and losing the streak I had at the time, today I have reached 1 year of uninterrupted 某社区 studying. Almost exactly a week after I took the JLPT, too.  
     
   I’m not going to stop, I just really wanted to tell people.

2. **发言者 2**（回复第 1 条）：I’m at 350 days. 某社区 has been a huge help, getting me through the JLPT N3. Next year, the N2\!

3. **发言者 3**（回复第 1 条）：Congrats you deserve to brag about it and well done bouncing back after your illness :flexed\_biceps:  
     
   Slowly getting there myself with 236 days streak.

4. **发言者 4**（回复第 1 条）：I agree. Brag away\! Congrats\!

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dressing up the fireplace  
     
   When we renovated the fireplace many moons ago, we removed the mantle. It is now the shelf of swaps, stuffies, ninnis, critters and random finds in the craft room.  
     
   But, decorating a mantleless fireplace cqn be tricky. I made the bunting years ago, and it will stay up all winter. But the holidays need a bit more.  
     
   The ivy and poinsettias were dollar store finds. Our dollar stores are, well, crappy. Very limited holiday decor. I found the fairy lights in the Halloween box and scrounged some AA batteries. I love the look. The ninja cat keeps stealing any poinsettias he can reach, but that is life with Felix.  
     
   \[图片省略\]10e46452-f035-4ed3-8104-5d771b559b79-1\_all\_23281920×988 459 KB

2. **发言者 2**（回复第 1 条）：It’s very festive and cheery\!

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   The ninja cat keeps stealing any poinsettias he can reach  
     
   :joy:  
     
   I’m picturing your beautiful display being slowly denuded as a sort of reverse advent countdown to Christmas. It looks great\!

4. **发言者 4**（回复第 1 条）：I am a sucker for buffalo plaid. This is so successful without a mantle\!

5. **发言者 1**（回复第 1 条）：发言者 3 it does wok that way, one poinsettia at a time. But he cannot reach most of them. Easy cat entertainment\!  
     
   发言者 4 the buffalo plaid works so well for Christmas and for the rest of the winter.  
     
   I have spring/summer and fall bunting. And Halloween. Now the fireplace looks naked without decorations.

6. **发言者 5**（回复第 1 条）：So festive\!

7. **发言者 6**（回复第 1 条）：I love the buffalo plaid\! It’s the perfect combination with the greenery and poinsettias\!

8. **发言者 1**（回复第 7 条）：Since I  did get the tree up and lit, but not decorated, this may be our main decoration\! It has been a busy season.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New joinee  
     
   I am a new joinee over here for learning blender community. I’m trying to understand and keep searching on it from 6 to 7 months almost. I have to ask one thing that which course I buy for understanding the basics so that I won’t stuck in between the journey.  
     
   Please share your experience guys. Give me good resources and ideas. I have interested in 2D animation greace pencil and all.  
     
   Please reply on this post …  
     
   Thanks.

2. **发言者 2**（回复第 1 条）：This link contains basic explanations.  
     
   \[图片省略\]image997×264 68.4 KB  
     
   \[链接隐去\]  
     
   This account features a collection of tutorials for Blender.  
     
   Kevandram - 某社区  
     
   stylized 2D/3D

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：睡不着，回想起以前被臭老九老师恶心的日子了，可偏偏我的家长还对老师很尊敬，连发泄也只能塞回去。

2. **发言者 1**：人老了又没有什么成就和德行的话，就不值得尊重了。

3. **发言者 2**：子曰：‘幼而不孙弟，长而无述焉，老而不死是为贼！’\( \`д´\)

4. **发言者 3**：就算全世界都觉得他是个好人，也不能背叛当年的自己\(\*´∀\`\)

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Jolly Snowman  
     
   In honor of it snowing in Chicago today\! Happy December\!  
     
   \[图片省略\]snowman1080×1080 684 KB

<!-- samples:end -->

