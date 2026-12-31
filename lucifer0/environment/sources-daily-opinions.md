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

<!-- intake-request:intake-306fc70f0f6543e08accfab7e2f43514 -->
<!-- samples:start -->

采集时间：2027-01-01 01:01:53（北京时间）

### 讨论 1

匿名摘要：有人没空参加固定跑团，尝试用人工智能陪自己玩，回帖聊起等待回应的时间。

### 讨论 2

匿名摘要：有人给别人订了礼物，已经付款，店里也显示有货，一直不发货，想知道该找谁问。

### 讨论 3

匿名摘要：有人按照教材练习配色编织，问换线时如何安排针法，回帖讨论减针顺序。

### 讨论 4

匿名摘要：一位参与者分享自己做的节庆主题三维画面，得到夸奖后道谢。

### 讨论 5

匿名摘要：有人在游戏里做门，想弄清门和碰撞体的关系，回帖提到一种节点，楼主说之前不知道。

### 讨论 6

匿名摘要：有人升级相册服务遇到数据库扩展问题，有人追问是怎么恢复的，楼主确认。

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：分享图片

2. **发言者 2**：新年快乐肥哥们\( ´∀\`\)

3. **发言者 3**：肥哥们新年快乐！

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Must-see video about ISO.  
     
   Many here probably know this but it was news to me and such a game changer I thought I’d post it. Basically it shows that using the lowest ISO doesn’t always give less noise in photos. Very interesting stuff.  
     
    \[链接隐去\]

2. **发言者 2**（回复第 1 条）：I can’t watch the video yet. Isn’t this more complicated with modern sensors? Some have dual native ISO. Many, if not all, are ISO-invariant.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Many, if not all, are ISO-invariant.  
     
   is wrong. it mainly affects readout noise and higher ISO is good, given fixed incoming photons.

4. **发言者 4**（回复第 1 条）：I think the main argument here is that the pre-adc amp is clean, so better to give the adc a higher voltage or current.  
     
   One suggestion I picked up on this forum for shooting with fixed aperture and shutter is to select “auto iso” for capture. This is useful for low light and fast action. But of course collecting more photons is ideal \(up to a point\).

5. **发言者 5**（引用未收录发言）：Yeah, that’s even weirder, unless you have those fancy magnetic ones :sweat\_smile:  
     
   But yeah, I get your point. One needs to get more light \(or I guess you could also say “signal”\) onto the sensor to do meaningful bracketing.

6. **发言者 4**（回复第 1 条）：Here is a discussion of setting iso from a practical perspective:

### 讨论 9

匿名摘要：一人推荐低价网络套餐，其他人担心服务维持不久，也有人比较自己的花费。

### 讨论 10

匿名摘要：有人展示了用触控板手势调音量的工具。

### 讨论 11

匿名摘要：一位发言者回应伴侣是否值得再给机会的问题，讨论经济支持以外的相处。

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to install Anubis on SteamOS

2. **发言者 2**（回复第 1 条）：Before reading, I asked myself, "Why would someone host a website on a Steam Deck?"

3. **发言者 3**（回复第 1 条）：I didn't know SteamOS shipped with systemd-sysext. I've been installing stuff in the ~/.local hierarchy or a distrobox

4. **发言者 4**（回复第 2 条）：don't ask yourself "why" but "why not"\!

### 讨论 13

匿名摘要：有人说家里无线网络出了问题，回帖聊起设备故障，末尾相互问候。

### 讨论 14

匿名摘要：有人提议按年份各留下一部电影，分享选择结果。

### 讨论 15

匿名摘要：有人为自己听歌写了一个音乐服务程序，介绍可以连接哪些播放器。

### 讨论 16

匿名摘要：围绕一则私人关系报道，参与者讨论能否用个例解释人口变化。

### 讨论 17

匿名摘要：一位游戏开发者希望调整分辨率时保留视口大小，回帖讨论设计阶段的取舍。

### 讨论 18

匿名摘要：有人在更新播客服务时怀疑外接存储影响了升级，回帖请楼主补充结果。

### 讨论 19

匿名摘要：有人抱怨旧装修有问题，问重新装修该怎么找人。一人问过渡期住在哪儿，一人建议自己找师傅，另有人抱怨签约后工期拖延，又补充说过去找小团队比较满意。

### 讨论 20

匿名摘要：有人分享旅途中拍下的倒影以及后期处理文件。

### 讨论 21

匿名摘要：有人分享自己修改输入法外观的过程，请有兴趣的人试用。

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：2027 inflation comes early: Gemini Flash API prices double Jan 1  
     
   Inflation is coming early in 2027, at least if you pay Google for tokens. On January 1 the paid API prices for Gemini 3.8 Flash and 3.6 Flash go up by a modest 100%: input from $0.75 to $1.50 and output from $3.75 to $7.50 per 1M tokens. Caching, Batch and Priority double too, as do the Gemini 3.8 TTS models.Yes, the date has been sitting on the pricing page for months, so technically we were warned. Same model, same code, same answers, twice the bill. Gemini 4 Carbon and Argon got the same treatment on December 1, so at least it's consistent.Flash-Lite is spared, for \[链接隐去\] New Year.

2. **发言者 2**（回复第 1 条）：This is also just increasing to match the pricing of Hydrogen &amp; Helium it seems, which I guess should be assumed as their new “flash” tier models?

3. **发言者 3**（回复第 1 条）：I found hydrogen and even helium better than 3.8 flash unless I'm missing something. It's normal for prices to increase as you can't discount as much as keeping them running when the bulk of traffic goes somewhere else costs you more.

4. **发言者 4**（回复第 1 条）：I was an avid Gemini Flash user since Flash 1.5 but have migrated to DeepSeek 4.1 Flash and never looked back.Good enough, fast &amp; cheap.

5. **发言者 5**（回复第 1 条）：Same thing happened with Google Flow, credits required for an operation doubled there too.

6. **发言者 6**（回复第 1 条）："Technically we were warned". Not technically, you can just say we were warned. It was a promotional price.Lots of promotional prices end 1/1. Like a billion. Didn't necessarily expect that one day it would be AI along with the Lexus December to Remember Sales Event.

7. **发言者 7**（回复第 1 条）：To me it makes sense they want to push usage onto newer models which are probably more cost-efficient to serve, and likely better.We are not yet in a position to build maintenance-free AI applications where you lock in a model, pricing and don't touch it for years to come.

8. **发言者 8**（回复第 6 条）：Agreed. We are still in the "get hooked cheaply" stage. The real milking  
   will come at a later time.

9. **发言者 9**（回复第 1 条）：Why did you write this with AI?

10. **发言者 10**（回复第 8 条）：No, the price for the same level of intelligence only gets cheaper.

11. **发言者 11**（回复第 1 条）：Will it affect the antigravity pro plan quota?

### 讨论 23

匿名摘要：有人在年末回顾与伴侣相处的习惯，说对方有时还会提醒自己记录，跟帖打趣楼主秀恩爱。

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Two notes on notation \(1992\)  
     
   The \[reading list of papers of DEK on arXiv\]\(\[链接隐去\] is a treasure.

2. **发言者 1**（回复第 1 条）：It took  me a couple of rounds to understand why he put those two notes together in one article.   
     
   Especially the progression from \(\) -&gt; \[\]-&gt; \{\}. The difference between sets and ordered sets \(cycles\)   
     
   Iverson had it in 1962, Knuth rediscovered it in 1992, 30 years later. Once you see it, you can’t unsee it, that is the magic of math.  
     
   It is never about typesetting.

3. **发言者 1**（引用未收录发言）：Thank you for writing it up and post the PDF. You totally get it.  
     
   BTW, I found out that gist can render TeX if you experiment with it. Here is a \[quick test\]\(\[链接隐去\] Feel free to share yours if you want. Love to learn more.

### 讨论 25

匿名摘要：有人做了一套山地知识问答，贴图分享。

### 讨论 26

匿名摘要：有人拿到新功放，问音箱接口上的插头怎么取下，回帖提出其他接法。

### 讨论 27

匿名摘要：有人对新版徽章页面的展示方式不满意，附了截图。

### 讨论 28

匿名摘要：有人晒出节前完成的针织作品，接着聊到下一件衣服的选线。

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 發熱衣  
     
   說來有趣  
      到底什麼樣的材質才能稱為發熱衣呢?  
      市面上一大堆發熱衣  
      心理上就先覺得穿了會暖和  
      穿上身就自己洗腦:都不冷耶  
     
      女生的話  
      傳統衛生衣似乎就宜而爽?\!  
      以前比較有在做廣告  
      心理上就覺得品質很好  
     
      另外  
      寶雅買的吧  
      儂儂絲襪公司的發熱衣  
      相當厚  
     
      三花公司衛生衣褲  
      內衣都只有做男性的  
     
      女生發熱衣的話  
      其實我是愛用者  
      穿好幾年了  
      顏色好像就固定黑灰白紫  
      都不會發展新色彩

2. **发言者 2**（回复第 1 条）：你可以上網查發熱衣的材質

### 讨论 30

匿名摘要：有人展示动物三维作品，回帖称赞。

### 讨论 31

匿名摘要：有人为一位演员补看系列电影，看完却还没认清角色。

### 讨论 32

匿名摘要：有人想从修图软件中移除单个不用的效果。另一人指出菜单位置，楼主试了回来道谢，对方也回应了。

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：祝新年快乐

2. **发言者 2**：新年快乐！

### 讨论 34

匿名摘要：有人正在做物理模拟，考虑怎样选择地球模型，避免日后大改。

### 讨论 35

匿名摘要：有人认为可以再给对方一点时间，一人赞成延长观察，另一人说该由当事人决定，也有人质疑一再失约后道歉还有什么用。

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The NSA just dropped more info on cryptography breakthroughs and urging everyone to migrate to PQC  
     
   The following cryptographic algorithms are affected:   
     
   DSA \(Digital Signature Algorithm\)  
   Deprecated Diffie-Hellman groups \(such as IKE groups 22, 23 and 24\)  
   Elliptic Curve Pairing-based cryptography  
   Cryptography based on Prime Field Elliptic Curves other than P-384 or P-521 \(such as EC DH P-256, EC DSA P-256, or Ed25519\)  
     
   Annoyingly we still dont know how many bits of security we should expect to lose in elliptic curves as they are actually deployed

2. **发言者 2**（回复第 1 条）：This isn't even new information from what was already published. And the advised actions are at a level any junior could write. It's just full of political advertising. Flagging this.

3. **发言者 3**（引用未收录发言）：Very odd. It's such a pathetic statement, really... Just \_had to\_ shove in a little ego boost for the little man.

### 讨论 37

匿名摘要：一位地图编辑者提议批量更新公共设施标识，回帖讨论其他地方有无同类数据。

### 讨论 38

匿名摘要：有人发现用正在学的语言读释义更好懂。有人鼓励，有人说懒得读，另一人也嫌麻烦但打算试试。

### 讨论 39

匿名摘要：一位参与者聊起节前买到的一批编织图样，配图分享。

### 讨论 40

匿名摘要：有人发起新一期摄影主题活动，说明投稿和投票安排。

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：新年快乐呀肥们！

2. **发言者 1**：去洗澡睡觉了

3. **发言者 2**：新年快乐

4. **发言者 3**：新年快乐

5. **发言者 4**：新年快乐

6. **发言者 5**：新年快乐\(=ﾟωﾟ\)=

7. **发言者 6**：新年快乐

8. **发言者 7**：新年快乐！

9. **发言者 8**：新年快乐！

### 讨论 42

匿名摘要：一位用户发现照片在地图上按位置自动标记的行为与预期不符，问能不能改。

### 讨论 43

匿名摘要：有人怀疑音响开关带来杂音，向有相似经历的人请教。

### 讨论 44

匿名摘要：一位长期编织的人说近来手指不舒服，跟帖聊起类似经历。

### 讨论 45

匿名摘要：有人说自己不急用时会攒几样商品一起买，接着聊起配件。

### 讨论 46

匿名摘要：一人展示了游戏道具的三维作品及局部细节。

### 讨论 47

匿名摘要：有人发现学习软件中更正答案后的反应不一致，后来提到已收到更新并致谢。

### 讨论 48

匿名摘要：有人问起一位熟人的近况，另一位参与者回复报平安。

<!-- samples:end -->
