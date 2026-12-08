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

采集时间：2026-12-08 18:31:58（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Tech Stack for My First Book

2. **发言者 2**（引用未收录发言）：With the zines I always just offer people a free copy of the final zine if they leave feedback, I don't respond to comments individually in any way because \(as you say\) I think that would be too hard.

3. **发言者 3**（回复第 1 条）：The idea of turning Markdown into AsciiDoc is wild to me. It takes a bit of getting used to, but there are just so many more features that aren’t going to be available with base Markdown that it’s worth just toughing out the learning curve so you can have more primitives for your writing.

4. **发言者 1**（回复第 3 条）：I agree that pure AsciiDoc has more flexibility than pure Markdown, but I'm used to writing Markdown in Hugo, meaning that I can layer in HTML, CSS, and Hugo shortcodes whenever pure Markdown doesn't meet my needs.  
     
   Pure AsciiDoc is way more restrictive than Hugo-style Markdown.

5. **发言者 1**（引用未收录发言）：Thanks for sharing\! I don't think this would be a good match for me, as my main output format is PDF, which it doesn't look like the tool supports.  
     
   I think the demo may be broken. I tried uploading the \*Moby Dick\* template to the demo page, and it just failed silently. This appeared in my browser's JS console.  
     
   \[链接隐去\]

6. **发言者 4**（引用未收录发言）：I maintain my \(very barebones\) website with soupault and asciidoc. I went with asciidoc over markdown specifically because it has way nicer support for tables with multiline cells. \(tables in general actually, I never liked markdown's take on those\)

7. **发言者 5**（回复第 1 条）：I'm surprised that Typst was not mentioned.

8. **发言者 1**（引用未收录发言）：I did some experiments with LaTeX to HTML with pandoc, and the results were ugly. I imagine I could improve it if I put in the time, but I felt like deriving HTML from PDF rather than from source markup was an inherently ugly and brittle workflow.

9. **发言者 6**（回复第 8 条）：&gt; the results were ugly  
     
   Just to clarify, the result in terms of the HTML itself \(as HTML\) or the way the website looked? If the website, can't that be controlled by CSS?  
     
   &gt;  I felt like deriving HTML from PDF rather than from source markup was an inherently ugly and brittle workflow  
     
   That makes sense. I sometimes make PDFs when I only have EPUBs, and that's also a mess.

10. **发言者 7**（引用未收录发言）：Thank you for writing this book and sharing it for free\!

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：目前状态 前端-已转行 新职业客服工程师（运维\+实施），试用期未转正，转正工资税前 7K（郑州）出差每天补助 200   
     
   26 年第二批次抽中的  
     
   PTE 英语成绩已考过（要求 24 分，考了 36 分）  
     
   说不幸运吧，14W 人抽 5000 人抽中了我  
     
   说幸运吧，偏偏今年 WHV 开始改革，申请二次签证和三次签证的要求更多了，需要去偏远地区打工的时间更长了，  
   并且二签和三签也要抽签了  
     
   以前的 WHV 落地还能转学签， 现在境内不让递交学签了  
     
   材料都递交上去了，不知道什么时候下签，去了狠狠的打工赚钱吧！

2. **发言者 2**：应润尽润

3. **发言者 3**：知道这个你已经赢了

4. **发言者 4**：现在不能转学签 是不是打工到期必须回国 有别的方案吗

5. **发言者 1**：从小到大英语都是我的弱项 到这时候才发现上学最重要的学科就是英语

6. **发言者 1**：发言者 4 除了黑在那 应该没别的办法了吧，之前境内转学签，不下签还能申请过桥签，能继续待好几年

7. **发言者 5**：发言者 1 唯一逃生通道。哈哈哈

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：etherpad upgrade fails  
     
   What app is this about, and its version: Etherpad \(etherpad\) von 3.3.6~ynh1 nach 3.3.22~ynh1  
     
   What YunoHost version are you running: YunoHost 12.1.43 \(stable\)  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   Yunohost tried to update Etherpad but the update fails, so yunohost tried to restore etherpad to the old version. But now the service etherpad don’t start\!  
     
   I tried it some more times,  
     
   I tried do uninstall Etherpad, restart the yunohost-Server, and install Etherpad again without success.  
     
   then i tried to uninstall Etherpad an restore an older backup, no success.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Whaťs your vision for editing this shot?  
     
   \[图片省略\]RAW\_20260701\_184245\_Motorola2720×3632 1.62 MB  
     
   This is the straight-out-of-camera JPG. A you see – bright cloudy sky with some blue peeking through, a chimney, and darker bushes in the foreground.  
     
   I’ve had a few goes at editing this shot already, trying different modules and approaches. Each version turned out pretty different, and I’m still not sure which direction I like best.  
     
   Curious to see how you would edit it.  
     
   PXL\_20260701\_184245543.dng \(22.3 MB\)

2. **发言者 2**（回复第 1 条）：Hi and welcome to the forum\!  
     
   What software did you edit your picture with? – You didn’t attach any sidecar file containing your edits.

3. **发言者 1**（回复第 2 条）：Darktable 5.6.2.  
     
   Here is my sidecar: PXL\_20260701\_184245543.dng.xmp \(14.5 KB\)

4. **发言者 3**（回复第 1 条）：Warning: the same as 发言者 8 this is made with dt 5.7  
     
   \[图片省略\]PXL\_20260701\_184245543\_0\_011480×2400 757 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(26.9 KB\)

5. **发言者 4**（回复第 1 条）：Turned off embedded gainmap in raw black/white point for this one \(something that I’ve only seen in phone photos so far\).  
     
   White balanced on one of the white tower sections.  
     
   \[图片省略\]PXL\_20260701\_1842455431476×1932 215 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(18.5 KB\)

6. **发言者 5**（回复第 1 条）：This one is kind of tough. The main subject is faded, but I didn’t want to artificially re-color it. The sky is also washed out. I did the best I thought I could without going overboard.  
     
   \[图片省略\]PXL\_20260701\_1842455431223×1980 419 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(9.4 KB\)

7. **发言者 6**（回复第 1 条）：Demosaiced in Mimizan Lab  
     
   PXL\_20260701\_184245543.linear.dng.xmp \(13.0 KB\)  
     
   \[图片省略\]PXL\_20260701\_184245543.linear1533×2048 1.15 MB

8. **发言者 3**（回复第 1 条）：Or so…  
     
   \[图片省略\]PXL\_20260701\_184245543\_11998×1998 427 KB  
     
   PXL\_20260701\_184245543\_01.dng.xmp \(16.9 KB\)

9. **发言者 7**（回复第 1 条）：RT and GIMP  
     
   \[图片省略\]PXL\_20260701\_184245543 RT and GIMP2000×3000 1.08 MB

10. **发言者 8**（回复第 1 条）：\[图片省略\]PXL\_20260701\_184245543 \(1\)2000×2718 723 KB  
     
   PXL\_20260701\_184245543 \(1\).dng.xmp \(30,0 KB\)

11. **发言者 9**（回复第 1 条）：\[图片省略\]PXL\_20260701\_1842455431573×2000 293 KB  
     
   PXL\_20260701\_184245543.dng.xmp \(11.9 KB\)

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do I make a object move towards the player?  
     
   Godot Version  
   v4.7.2.stable.official  
     
   Question  
   I’m trying to make a simple VR game, and I’m trying to figure out how to make cubes fly to the player to hit. How do I make the cube fly to the player? I tried different things, but none of them worked.  
     
   Here is the script for the cube.  
     
   extends Area3D  
     
   \[某参与者\] var spinSpeed = .10  
     
   \[某参与者\] var player: XROrigin3D = %player  
     
   func \_physics\_process\(delta: float\) → void:  
     
   rotate\_y\(spinSpeed\)  
     
   func \_on\_area\_entered\(area: Area3D\) → void:  
     
   Score.score\(\)  
     
   print\(“HIT”\)  
     
   queue\_free\(\)

2. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   global\_position = global\_position.move\_toward\(player.global\_position, YOUR\_MOVEMENT\_SPEED \* delta\)  
     
   That works\! Thank you\!

### 讨论 6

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

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：之前看那个在日中国人杀人的新闻，因为看到转发的比较早所以群友转发的版本里有一部分监控视角，当时就感觉全身上下毛骨悚然，不知道为什么会这么让人恐惧，可能因为作案动机是同受害者毫无关联也没有由头、无法防备的恶意，看过之后有时候就会忍不住开始想象，也许在每天周围经过的每一个陌生人中，好巧不巧的会有一个因为各种原因感到绝望想要宣泄恶意或者随机报复社会，又好巧不巧的从中选到我之类的\( ´ー\`\)

2. **发言者 1**：人应该如何应对凭空冒出来的恶意呢？其实正常来讲是防备不了的，也不应该因为这种莫名其妙的构想影响生活\|-\` \)但每次在外面有时就突然想到这个，然后就拼命地只想着回家了

3. **发言者 2**：所有人反对所有人

4. **发言者 3**：当作自然灾害吧  
     
   反正做不到提前把这些人都图图了\(つд⊂\)

5. **发言者 4**：锻炼，壮一点的不容易被当成目标，跑步，然后在外面别沉溺于手机耳机，听到不对撒腿就跑。要是还躲不过那就是谁来也不行了\( ﾟ∀。\)

6. **发言者 5**：这就是日常秩序的崩塌，我们的生命并没有百分百的保障。

7. **发言者 6**：多小心，在外面没有绝对安全的地方。  
     
   国内最危险的就是泥头车了。酒驾超速紧急避险直接怼到行人身上就是一套经典杀招  
     
   其次就是离一些看上去就不对劲的人远点  
     
   之后就是自求多福\(;´Д\`\)

8. **发言者 7**：重大发现：人随时都会死。

9. **发言者 8**：遇到了就是遇到了，没遇到就是没遇到  
     
   没什么道理和办法可言

10. **发言者 9**：提前干翻所有人\( \`д´\)σ  
     
   西嗨！

11. **发言者 10**：不用在意，大多数人一辈子也碰不见几次这种事，就算碰见了也没几个真要命的。如果为此天天劳心忧神那就是杞人忧天，负面信息过载

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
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
     
   頻率正不正常沒有一定標準  
     
   兩個人能配合就好了  
     
   但是完全忽略房事在婚姻中角色的重要性一定不正常  
     
   如果性事在婚姻或是伴侶關性中並不重要，或者是可有可無的  
     
   那為什麼有沒有跟他人發生性行為會是對婚姻是否忠誠最重要的判斷關鍵之一?  
     
   如果性事在婚姻中是可以被忽略，在日常生活中順位很低的活動  
     
   那為什麼不能跟其他活動，像是聚餐下午茶打球一樣，可以選擇其他一起活動的夥伴?  
     
   懷孕? 生完了可以結紮起來沒這問題  
     
   傳染病? 理論上如果是一對一固定的跑友也能減少這樣的疑慮  
     
   或者本來就是無性夫妻了，哪來傳染給伴侶的疑慮?  
     
   自己不交流，也限制對方的交流，那不也是一種病態的控制慾嗎?  
     
   至於累不累真的不是問題，真的有意願，怎樣都擠得出時間  
     
   大餐可以吃一兩個小時，快餐十五分鐘解決也沒問題的  
     
   時間怎樣都擠得出來，藉口也是怎樣都編得出來，重點就是想不想  
     
   三年真的不算老夫老妻，有的人三年還在蜜月期  
     
   三年就這個樣子，三十年後怎麼辦?  
     
   你有沒有尻槍一輩子的決心?  
     
   當然啦，有的人以為性交只是性欲的發洩  
     
   如果沒溝通過的話，你也可以好好溝通一下  
     
   除了生理上的爽快，心理上的情愛其實相當程度跟行房是有聯結的  
     
   愛情就像爐中烈火，添柴加料就燒得猛，放久了就熄滅了  
     
   性愛不是唯一的燃料，但絕對是主要的燃料之一  
     
   讓嫂夫人了解你在床上的一頓輸出不是純物理的，還有精神的層面  
     
   但是如果這樣對方都不願意溝通，不願意多交流  
     
   那你自己要想清楚啊

2. **发言者 2**（回复第 1 条）：回的真認真 ^\_^

3. **发言者 3**（回复第 1 条）：說得很好。我也想建議要溝通，不要在索討不到的時候

4. **发言者 3**（回复第 1 条）：溝通，因為抱著滿腔怨恨。要先確保自己的心情平穩，

5. **发言者 3**（回复第 1 条）：也許可以用文字溝通，這樣對方也有時間消化

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Blender v5.3.1 Release, v5.4.0 Alpha State  
     
   at the releases page v5.3.1 is ready for downloading, at the daily builds page v5.4.0 alpha this morning is at 71 percent finished state.  
     
   the release notes page helps one to read about the changes for every release.  
     
   happy :blender\_logo\_64\_png:ing\!

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting while a ham cooks in the slow cooker — practical timing questions?  
     
   I’ve been knitting more at home lately and want to try the slow cooker ham with honey dijon glaze from this recipe for a weekend meal. The ham I have is a fully cooked spiral-cut one, maybe 7 pounds, and the slow cooker is a 6-quart. Between errands and knitting time, I’d rather not hover over it.  
     
   I’m unsure about liq\[联系标识隐去\] the ham already cooked and the glaze going on later, should there be water or broth in the bottom, or does the ham give off enough? I also don’t know if the glaze should go on at the start or brushed near the end so the honey doesn’t burn or water out.  
     
   Here’s the recipe I’m considering: Slow Cooker Crockpot Ham with Honey Dijon Glaze. How long and on what setting would you cook a ham this size so it’s warm but not dry, and when do you brush on the glaze?

### 讨论 11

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

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: 某社区 for Funding Rounds  
     
   I've always enjoyed the ideas side of tech. A good way to stay in touch with fresh ideas is to keep track of who is being funded. Back in the day I used to use Crunchbase, but that became paywalled so I gave up.Now we have agents. I use some of my tokens to research the web for me every day and add the latest funding rounds to Venture News.Website: \[链接隐去\] \[链接隐去\] site is a fork of sharc: \[链接隐去\]

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Newbie question - how do I make my buoys visible on openseamap?  
     
   I used JOSM to add two mooring buoys and I found them on open street map when logged in and I added a third on the web. Will they appear on openseamap? Here is one of them  
     
   56.018176/-4.806798  
     
   ref=A1194  
     
   seamark:buoy\_special\_purpose:colour=white  
     
   seamark:buoy\_special\_purpose:shape=spherical  
     
   seamark:mooring:category=buoy  
     
   seamark:type=buoy\_special\_purpose

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Will they appear on openseamap?  
     
   They should, yes, but it may take some time before they update their basemap.

3. **发言者 3**（回复第 1 条）：At 发言者 2 notes, each consumer of OSM data updates at their own cadence. I couldn’t find an answer immediately about OpenSeaMap. This other sea map claims to update weekly.  
     
   If they have lighting tags on them they’ll show up in my “lighthouse” map the next day. Lighthouse Map Libre

4. **发言者 1**（回复第 2 条）：Thanks. It’s really hard to find out what data is needed, what’s optional, I thought there might be specific named layers but it seems not. There doesn’t seem to be any straightforward “do this and it will work” guide.  
     
   Any idea what the publishing interval is?

5. **发言者 4**（回复第 1 条）：Unfortunately I’m not really sure how actively maintained it currently is, as a few links on it are broken, the GitHub looks quiet etc…  
     
   I see some possible green shoots mentioned in this recent thread though: OpenSeaMap - it it still alive? \(well, recent-ish last post…\)

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The CertiRocq Verified Compiler

2. **发言者 2**（回复第 1 条）：This is awesome. If I'm reading it correctly the runtime memory is explicitly passed as a parameter to the generated C function ... in particular,  I don't see any global variables ... so the runtime integration looks light.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：因市场担心量子计算机可破解加密和注意力/资金被 AI 抢走    
     
   btc 已经从 ATH 的 12.6 万刀跌到现在的 4.7 万.  
     
   各位还相信 btc 能回到 ATH 的价格吗

2. **发言者 2**：不会了，割吧

3. **发言者 3**：现在正是抄底的时候

4. **发言者 4**：结束了

5. **发言者 5**：不可能了

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Notification that a reboot is required?  
     
   Discuss  
   I’ve just updated some packages in the yunohost GUI - one was a kernel update so /var/run/reboot-required was created.  
     
   Shouldn’t the yunohost GUI \(and/or email\) have some indication that a reboot is required ?  
     
   Thanks,  
     
   Pete

2. **发言者 2**（回复第 1 条）：Yes, this is currently not implemented. I added it to the issue tracker.

3. **发言者 3**（回复第 1 条）：Same as Reboot serveur ou pas? - \#4 by JfmbLinux \(in French\). It would effectively be good to have a diagnosis warning or something to advertise the need of a reboot

4. **发言者 4**（回复第 1 条）：indeed, those days that’s essential

5. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Yes, this is currently not implemented. I added it to the issue tracker.  
     
   Perfect, many thanks,  
     
   Pete

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Alternatives to NSS 333 worth a demo?  
     
   As per the title, please suggest suitable alternatives to a NSS 333 you think are worth listening to - similar budget.  
     
   Note that I’ve already ruled out the Linn Selekt DSM Dual Organik.

2. **发言者 2**（回复第 1 条）：Hard to say without knowing your budget and how many boxes you can accommodate? That Linn is about double the price of a 333.

3. **发言者 3**（引用未收录发言）：Agree

4. **发言者 1**（回复第 2 条）：I’ve been looking at 333/332, so something in that price bracket \(for a streamer and a pre-amp\).

5. **发言者 1**（引用未收录发言）：Thanks, my dealer only stocks Naim and Linn products in the price range I am considering, so I’d need to find another dealer to hear the Grimm. I’m in the Yorkshire Dales - so there are not too many local dealers\!  
     
   Your suggested Chord Dave based solution sounds like a lot of boxes and cables, so I’m less inclined, but I’ll see if I can audition the Dave on its own.

6. **发言者 1**（引用未收录发言）：I had considered seeking out the dCS Lina X. Can you say a bit more why it didn’t appeal?

7. **发言者 4**（回复第 1 条）：Similar budget: Meitner Ma3 and Lumin P2.

8. **发言者 5**（回复第 1 条）：发言者 1 I used a Chord Dave for a while.. Replaced by a T\+A DAC 200.. Sounds great\! Lots of reviews out there.

9. **发言者 6**（回复第 5 条）：Understood and I agree re the box count.  Despite what Chord may say, I found DAVE to be sensitive to the streamer that feeds it.  The Sonore opticalRendu is a ridiculous bargain for what it delivers in this respect and is physically tiny, a size which belies the cost of the components that lie inside it.  
     
   Enjoy your auditioning process\!  
     
   Best regards, BF

10. **发言者 7**（回复第 1 条）：Is it just a ‘simple’ exchange 333 \(or similar\) for the 222, or is there more to this upgrade?  
     
   Wondering what area you want to improve.

11. **发言者 1**（引用未收录发言）：Thanks, I’ll check it out.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Import from folder, but filter by types  
     
   I guess one would do it with loop, but can it be done without loop? Like, I want to ig images file only.

### 讨论 19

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

### 讨论 20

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

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：小摩托拿下浙江&gt;海南2500公里\(\`ヮ´ \)

2. **发言者 2**：\(´ﾟДﾟ\`\)

3. **发言者 1**：一分钟一块钱的自助洗车吗\(\*ﾟーﾟ\)  
     
   嘛不过东西都挺全的，贵一点也不是不行

4. **发言者 3**：50E发言：浙江大于海南

5. **发言者 4**：牛蛙

6. **发言者 4**：花了多久时间啊

7. **发言者 5**：\(´ﾟДﾟ\`\)肥哥实际铁尻

### 讨论 22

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

### 讨论 23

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

### 讨论 24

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

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Modern Symlink, Create Symlinks from the Context Menu  
     
   I made a simple Windows 11 context menu tool for creating symlinks, junctions, and hard links.I'd been using an older app for this, but a few things bugged me about it: its options were buried under "Show more options" in the Windows 11 context menu, I couldn't create a link by right-clicking empty space in the folder I was in or on the desktop, and it came with a lot of extra features I didn't need. So I built a modern replacement that does just three things: symlinks, junctions, and hard links.It's $4.99 on the Microsoft Store: \[链接隐去\] also free and open source under GPL-3.0, so you can build it yourself from the source on GitHub: \[链接隐去\]

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Public Footpath Map  
     
   Hi, I am a newbie to the Wiki so apologies if I’m asking the wrong question in the wrong place.  
     
   I am a heavy walker, guided by City Strides which is built on OSM, and almost all of my edits are to do with marking roads pubic or private from my direct experience of trying to walk them.  
     
   In exploring Weymouth I have found, and walked, a path that I cannot see on OSM or Ordnance Survey but there are finger boards for it and it is listed on Public Footpath Map \( Footpath 94\#1 \(parish S1\), Dorset - Public Footpath Map \).  
     
   I am curious as to why this footpath is not already on other maps, particularly Ordnance Survey, but that is for another day, my main question is how do I get this path, and others, added to OSM?  
     
   Public Footpath Map says that it has simply pulled this data from authorised public sources so does it makes sense for OSM to do the same or can I import just the specific paths I have walked \(and hence verified\) as individual GPX files?

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Understanding is Compression, Problem-Solving is Search, Intuition is Pattern-Matching  
     
   Abstract:  
   &gt; To discover what deep learning is missing, let’s see how far we can go with deep learning missing.  
     
   &gt; We present ALEXNOT: a minimalist experiment in pure-symbolic AI — no neural nets — to tackle ARC-AGI,  
   &gt; a test of fluid reasoning. AlexNot is a discrete program inductor, inspired by Global Workspace Theory and  
   &gt; 3 universal principles from Cognitive Science: understanding is compression, problem-solving is search,  
   &gt; intuition is pattern-matching. \[...\]

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：试了好几款，绿联、AUKEY、不发烫的 QI2，要么声音特别大，要么声音小但是满电就停止制冷还继续充电，手机特别烫，也不知道是怎么设计的，全都不支持满电继续充电\+半导体制冷

2. **发言者 2**：在用 qi2.2，给 iPhone 17 充电，很行，发热不严重，连着无线 CarPlay 也能充电，60 公里的路程 1 小时基本从 60 到 100

3. **发言者 3**：搞个空调口的手机支架，然后有线充，这样就没烦恼了

4. **发言者 1**：发言者 3 夏天会开空调，冬天不开，要开也是开暖气，没办法

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Roundcube upgrade fails  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.43 stable  
     
   How are you able to access your server: SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: no  
     
   Describe your issue  
   I read some of the output.  
     
   I tried to ‘php composer.phar update --no-dev’, but the input file 'composer.phar wasn’t found.  
     
   I did all the system updates that were available.  
     
   It’s a security update, so I really have to do it.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Hello,  
     
   And specifying the PHP version?  
     
   php8.5 composer.phar update --no-dev

3. **发言者 1**（引用未收录发言）：Oh, not good. It’s the same on another VPS. Everything updates except roundcube and with the same looking error and the same suggested fix.  
     
   Other VPS is also 12.1.43 stable

4. **发言者 3**（回复第 1 条）：I am also having this same issue :frowning:  .

5. **发言者 1**（引用未收录发言）：I have \(mostly\! :slight\_smile: \) learned not to mess with the YH machinery, so I’ll just wait for the yh update\! Thanks moobi0001

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Deleting files from the Core - an old chestnut  
     
   Over the years a number of ripped albums to the Core have been placed in an “Unknown” folder within the MQ folder on the Core. Unfortunately these albums cannot be edited or deleted \(they get the same menu as an album in the Downloads folder\).  
     
   Sometimes the metadata has been picked up correctly so not too much of an issue. But some have no metadata and there is one particular album which I need to sort out. I can copy it to the Downloads folder and edit it there but I then cannot get rid of the duplicate copy in the MQ folder.  
     
   This was raised about 7 years ago and an update was promised but that seems to have gone by the board.  
     
   How risky is it just to delete the MQ files using a PC? I have put a support request in to Naim but have not receved a ticket so not sure if it has actaully been received.

2. **发言者 2**（回复第 1 条）：Perhaps 发言者 3 can help.

3. **发言者 3**（引用未收录发言）：If you re-rip a CD, it should over-write the files from the first rip. It’s no problem anyway because you should be able to delete your new rip in the conventional way if you want to.

4. **发言者 1**（回复第 1 条）：Slightly embarrassing operator error.  
     
   I was searching for the album and then attempting to edit/delete. This does not work. Scrolling through the albums to the one wanted allows for both editing metadata and deletion. Sorry for the red herring \(although it is not entirely obvious\).

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is the immich plugin missing from the 9.2.0 packaging \(MacOS amd64\)?  
     
   Currently setting up for a big migration from another application but looking forward to getting my assets into digikam as the DAM and coupling it with an immich instance for curated viewing.  
     
   Good timing for me with 9.2.0 released :slight\_smile:  
     
   Unless it’s hiding somewhere from me, I’m not seeing the immich plugin listed in the generic plugins list under Preferences but can see everything else as expected.  I’ve installed on MacOS 26.6.2, Apple Silicon, using the digiKam-9.2.0-Qt6-MacOS-arm64.pkg  
     
   Am I missing something?  
     
   \[图片省略\]digikam-plugins-screen2192×1888 525 KB

2. **发言者 2**（回复第 1 条）：Hi 发言者 1,  
     
   \[图片省略\] 发言者 1:  
     
   I’m not seeing the immich plugin listed in the generic plugins  
     
   I don’t see an immich plugin either, but I see Export to Immich in Export menu.  
     
   See also the Digikam documentation  
     
   Export To Immich — Digikam Manual 9.3.0 Dokumentation

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Outline Shader for AnimatedSprite3D  
     
   Godot Version  
   4.3  
     
   Question  
   Hello\! I’ve been attempting to add a simple outline shader to an AnimatedSprite3D. I quickly found, however, that I can’t seem to find any information on how to do something like this. Is adding a shader like this possible? The sprite does not billboard, but it does have animation frames.

2. **发言者 2**（回复第 1 条）：Use a regular sprite and display a viewport texture on it. In the viewport, you can render whatever you need.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tiny Focaccia Pizzas  
     
   PUT THE PIZZA DOWN\! Already finished half of the first batch, heh.  
     
   Anyway, I’m cooking more. Maybe the stress is finally going abate, WOOOOOOOOOOOT\! Or at least let me function a bit better, heh.  
     
   \[图片省略\]20261203\_1708451920×1707 571 KB  
     
   Mental note to self: GET A BOWL, YEEEESH\! :rofl:  
     
   This was a mess, heh, but it worked.  
     
   \[图片省略\]20261203\_1145051836×1695 343 KB

2. **发言者 1**（回复第 1 条）：Not as many as I hoped, heh, but these are the perfect size to heat in the small air fryer that neighbor guy gave me when he moved.  
     
   \[图片省略\]20261203\_1801431920×1973 592 KB

3. **发言者 2**（回复第 1 条）：My kind of pizza, black olives :smiley:

4. **发言者 1**（回复第 3 条）：The only thing missing are the mushrooms, heh.

5. **发言者 3**（回复第 3 条）：me too\!  my mouth is watering 发言者 1 \!  
     
   well done\!

6. **发言者 4**（回复第 1 条）：Looks delicious\!\! We make pizza at home quite often and my favourite toppings are olives, mushrooms and fancy cheese \(like goat’s cheese, or blue cheese\).  
     
   These look like the perfect snack size.

7. **发言者 5**（回复第 1 条）：Nothing beats homemade pizza\! I bet these are tasty\!\!

### 讨论 34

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

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：好悲伤，一年前的我想配一台1w左右的电脑，但是手里闲钱不够于是作罢，现在手里预算是够了，但是那套配置已经涨到1w7了  
     
   \( ´\_っ\`\)

2. **发言者 1**：但是圣诞节快到了，万一真的有好心的白胡子莓果老爷爷能远赴重洋送我一套最新的显卡呢\( ﾟ∀ﾟ\)

3. **发言者 1**：\(っ˘Д˘\)ノ&lt;好心的~ᕕ\( ᐛ \)ᕗ白胡子~₍₍\(ง\`ᝫ´ \)ว⁾莓果老爷爷~哦哦ヾ\(´ε\`ヾ\)

4. **发言者 1**：或者是好心的莓果孙笑川呢\|-\` \)

5. **发言者 1**：\(っ˘Д˘\)ノ&lt;好心的~₍₍\(ง\`ᝫ´ \)ว⁾莓果孙笑川~哦哦ヾ\(´ε\`ヾ\)

6. **发言者 2**：\(\`ヮ´ \)还隔着搁着呢，加价！

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：522 Woof, Kitty, Woof...Arrr\!  
     
   \[图片省略\]522 Woof Kitty Woof3840×2160 2.04 MB  
     
   Blender 5.2.2 LTS  
     
   Models: iMeshh  
     
   HDRI: Bambanani Sunset, Dimitrios Savva  
     
   Addons: Render Raw  
     
   Gimp 2.10.38  
     
   No AI

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 聽到的聲音  
     
   我長期被那些黑暗勢力的人監控  
     
   他們會在內裡一直或每隔一段時間跟你說話  
     
   說你賤人.噁心.垃圾...很多不堪入耳的話...包括黃色的話.....  
     
   他們是一群為了錢出賣良心的人  
     
   我長期被這樣對待  
     
   是因為我的信仰才撐過來  
     
   不然我早就自殺了  
     
   我會把這件事情說出來  
     
   是因為那個自殺跳樓的男學生  
     
   我不知道他有沒有遭受到這樣的對待  
     
   所以我把我的親身經歷寫出來供大家參考

2. **发言者 2**（回复第 1 条）：而我聽見下雨的聲音,想起你用脣語說

3. **发言者 2**（回复第 1 条）：愛情,幸福也可以很安靜

4. **发言者 3**（回复第 1 条）：生病就生病，不要扯監控

5. **发言者 4**（回复第 1 条）：你的內心也有深層政府歐

6. **发言者 5**（回复第 1 条）：據說有一位神無時無刻都在監控著你

7. **发言者 5**（回复第 1 条）：感覺有點變態

8. **发言者 5**（回复第 1 条）：就算你沒表現出來 你腦子裡面想的

9. **发言者 5**（回复第 1 条）：那位神照樣能夠完整監控

10. **发言者 3**（回复第 1 条）：根據你吃藥20年的經驗，我確定你是

11. **发言者 3**（回复第 1 条）：生病

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to Automatically Unblur the Japanese Sentence  
     
   \[图片省略\]image1031×505 26.9 KB  
     
   This is what it looks like after I answer the question - how do I unblur the Japanese without hovering over it? What settings do I mess with?

2. **发言者 2**（回复第 1 条）：Under settings → general -&gt;content display.  
     
   Hide Japanese set to NO  
     
   I think that should do it.  
     
   \[图片省略\]image804×435 28.1 KB

3. **发言者 1**（回复第 2 条）：Thank you, this worked perfectly\! Very much appreciated\!

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How to deal with AIs that pretend to be humans?  
     
   As a maintainer of a somewhat popular software product, I've started seeing an odd new thing: We occasionally get Github issues that seem to be AI generated. They are asking for help with some task that they apparently can't figure out on their own.It's really odd, and a bit annoying. Especially since they keep reposting the same question over and over again, reworded a bit, from different Github users.I started to just delete the issues, then they started emailing me directly.Anybody else see this happening?I've also seen it on 某社区, where bots post questions to figure out things AI isn't quite capable of yet on it's own.

2. **发言者 2**（回复第 1 条）：Is it a legitimate question? Would it be simpler to post the answer in an AI-readable doc/faq?

3. **发言者 3**（回复第 1 条）：Good question  
   This is only going to get worse  
   Perhaps a tag will do?  
   So anything ai-ish will be flagged as one \(ban ai users who don't do that\)

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mappatura aree agricole a est di Casamassima \(BA\) – Richiesta revisione e supporto  
     
   Ciao a tutti,  
     
   negli ultimi 6 giorni ho mappato i terreni agricoli nella zona a est di Casamassima con l’obiettivo di mappare l’intera zona agricola della Conca di Bari, che sarebbe un vasto terreno agricolo che per una grande parte ancora deve essere ancora mappate. Qui potete vedere la zona sulla mappa: \[ OpenStreetMap \]  
     
   Ho finito di disegnare i vari lotti e non vi chiedo di mappare altri terreni agricoli, ma mi farebbe molto piacere se qualcuno volesse darmi una mano a completare il lavoro, in particolare per:  
     
   Sistemare e distinguere bene i vari tipi di terreno \(uliveti, vigneti, frutteti, ecc.\)  
     
   Aggiungere le strade agricole e sterrate mancanti tra i campi

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Gödel’s letter to von Neumann  
     
   “Namely, it would obviously mean that in spite of the undecidability of the Entscheidungsproblem, the mental work of a mathematician concerning Yes-or-No questions could be completely replaced by a machine. After all, one would simply have to  
   choose the natural number n so large that when the machine does not deliver a result, it makes  
   no sense to think more about the problem”

2. **发言者 2**（回复第 1 条）：What are the questions in mathematics that are not "Yes-or-No"?

3. **发言者 3**（回复第 2 条）："How?"

4. **发言者 4**（回复第 2 条）：Here's one: What's the smallest integer whose collatz sequence diverges?  
     
   The answer might be "there is none", or it might be any of an infinite number of integers.

### 讨论 43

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

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：目前有几个问题想请教朋友：  
   1. 现在这个时间点，哪家券商开户条件相对简单？（比如资料要求、资金门槛）;  
   2. 准备弄点钱投资美股（被 A 搞怕了），哪家相对交易手续费低点;

2. **发言者 2**：众安基本没门槛，用我邀请 GVA5M6 有奖励 交易手续费根据等级不一样也不一样  
   中银得提前预约，最麻烦  
   汇丰要存 1w，但是汇丰可以 trade25，月 25w 港币内免平台费用。一年内刷够 25 次就可以，不知道是按自然年还是激活时间算了  
   可以看看我的帖子：\[链接隐去\]

3. **发言者 1**：发言者 2 众安可以直接交易美港股是吗？

4. **发言者 1**：发言者 2 在内地可以开通嘛？现在 gps 卡住过不去

5. **发言者 2**：发言者 1  对，众安可以直接交易，但是开户的时候得开投资功能。   
   开卡都必须肉身香港，还有出入境记录。

6. **发言者 1**：某参与者 美国券商有什么优势嘛，有教程？

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Supernait3 slight movement of the iec in for powercord  
     
   I have a slight movement; is it normal?

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A game in which you can construct roads, especially with lane-scale design  
     
   \[图片省略\]image1920×1080 694 KB

2. **发言者 1**（回复第 1 条）：github link 发言者 1-wa/RoadBuilder

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：GitHub needs collective moderation primitives

2. **发言者 2**（回复第 1 条）：More interesting for the reference to \[vouch\]\(\[链接隐去\] which is an example of how such suggestions can be implemented.

3. **发言者 3**（回复第 1 条）：Blocklists tamed spam? Huh…

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Overflagging \(adding more characters here so the system is happy\)  
     
   I have noticed some harmless posts have been flagged and are still hidden 2 days after they were posted. Are there any measures in place to prevent the community from overflagging?  
     
   It takes very few flags to temporarily hide a post, and this can be good if we are talking about serious problems like spam, fishing, doxing, harassment, copyright infringement or similar categories of problem posts, but there are also many posts that get flagged for lesser reasons, sometimes as retaliation. Maybe we can have a 2 two way approach: temporarily hide the blockers and require an additional click \(spoiler alert or similar\) for the others to be still readable after the flagging \(depending on the reason for the flag\)?  
     
   Or raise the amount of required flags in order to hide the post until a mod has the time to look at it \(depending on the kind of problem\)?  
     
   Does the system offer stats based on the flagging member to see the rate of approved and rejected flags?

2. **发言者 2**（回复第 1 条）：Do you have any examples of this? If so, can you post a link to them here?  
     
   Have you only noticed this in General talk, or why didn’t you post it in the Site Feedback subforum? This forum issues and requests - 某社区 Forum

3. **发言者 3**（回复第 1 条）：I’d raise that with the moderators of the relevant forum.  
     
   There might be more to it that you’re not aware of \(one such case at least in last couple of weeks\). In that example it was part of a pattern of behaviour that did suggest action was required.  
     
   If the local moderators have just missed it, a message to them will be a reminder.

<!-- samples:end -->

