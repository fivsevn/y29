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

采集时间：2027-01-02 13:38:01（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you listening to in 2027 and why might anyone be interested?  
     
   On the cusp of a new year \(happy New Year to our members in NZ\!\), a new and refreshed “what are you listening to” thread.  
     
   I’m listening to my favourite Peter Gabriel album, and one of my favourite albums, full stop.  I can highly recommend to anybody who’s interested in PG try to try to get a listen to his recent stint on Desert island Discs.  What a guy…  
     
   \[图片省略\]71aHjkOXFwL.\_UF894,1000\_QL80\_894×894 101 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\]image4032×3024 2.18 MB  
     
   \[图片省略\]image4032×3024 1.11 MB

3. **发言者 3**（回复第 1 条）：Soul To Soul  -  Club Classics  Volume 1  
     
   \[图片省略\]d0b9c193-2e93-4a86-b663-92ebac4cfa6e-1\_all\_95141920×1818 656 KB

4. **发言者 4**（回复第 1 条）：\[图片省略\]image300×298 31 KB  
     
   \[图片省略\]image1000×1000 668 KB  
     
   Two final tracks from 1976 which are 50 years old for only a few hours more now in the UK. ‘First Excursion’  from the ‘Collaborations’ album in ‘Mike Oldfield Boxed’ and ‘Dark Side of the Moog’ from ‘Strange New Flesh’, the debut album by Colosseum II.

5. **发言者 5**（回复第 1 条）：Alabama Shakes - Sound &amp; Color - Rough Trade 2015  
     
   \[图片省略\]IMG\_20261231\_1755253441920×2550 928 KB

6. **发言者 2**（回复第 1 条）：\[图片省略\]image4032×3024 1.83 MB  
     
   \[图片省略\]image4032×3024 1.52 MB  
     
   2013 - Goat // Live Ballroom Ritual

7. **发言者 6**（回复第 1 条）：\[图片省略\]102021906×880 373 KB  
     
   First time hearing this, probably my last listen for 2026…and what a treat it is\!

8. **发言者 7**（回复第 1 条）：Album of the year  
     
   \[图片省略\]image3840×2160 2.49 MB

9. **发言者 8**（回复第 1 条）：\[图片省略\]images554×554 48.1 KB

10. **发言者 9**（回复第 1 条）：To mark the recent passing of Russ Winstanley, this CD is now playing here as a 16bit WAV file from Naim UnitiServe.  
     
   \[图片省略\]IMG\_08043974×1602 1.5 MB  
     
   Track listing as follows…  
     
   \[图片省略\]IMG\_08052401×3463 2.31 MB

11. **发言者 10**（回复第 1 条）：Not quite 2027, but close enough up here in the Tundra..  
     
   \[图片省略\]image882×1392 112 KB

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A question about the 「\_\_\_\_、また明日！」  
     
   The prompt says, “I’ll see you tomorrow.” However, the definition says this word is used when you won’t meet again soon?

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Roundtable Hold \(Elden Ring\)  
     
   \[图片省略\]3840×2400 2.61 MB  
     
   \[图片省略\]2450×1568 1.68 MB  
     
   \[图片省略\]2450×2450 2.18 MB

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Galaxy Cat Earrings  
     
   Here’s the Christmas gift I made for my SIL:  
     
   \[图片省略\]IMG\_89661643×2191 1.05 MB  
     
   \[图片省略\]IMG\_89661519×2025 826 KB  
     
   \[图片省略\]IMG\_89642438×1829 1.25 MB  
     
   I used the same method that I used for my teacup charms, but I baked a very thin sheet of polymer clay into the wire frame before adding embellishments and resin.  
     
   In progress  
     
   \[图片省略\]IMG\_89251419×1892 522 KB  
     
   \[图片省略\]IMG\_89261706×2273 770 KB  
     
   \[图片省略\]IMG\_89321832×2443 1.1 MB  
     
   \[图片省略\]IMG\_89334032×3024 1.02 MB

2. **发言者 2**（回复第 1 条）：Those are fabulous and so original. I love the look you captured.

3. **发言者 3**（回复第 1 条）：So thoughtful and lovely\!

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：G'MIC-Qt for GIMP 3.2.8 blocked by Windows Smart App Control  
     
   Hello,  
     
   I’m trying to install G’MIC-Qt 4.1.1 for GIMP 3.2.8 on Windows 11.  
     
   I downloaded the official ZIP archive from gmic.eu and installed it manually.  
     
   However, Windows Smart App Control blocks gmic\_gimp\_qt.exe when GIMP starts.  
     
   Microsoft Defender reports no threats after scanning the ZIP archive.  
     
   Is there any plan to digitally sign the Windows G’MIC-Qt executable?  
     
   Alternatively, is there another officially supported way to use G’MIC with GIMP 3 on Windows 11 while keeping Smart App Control enabled?  
     
   Thank you for your help\!

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Is there any plan to digitally sign the Windows G’MIC-Qt executable?  
     
   No, that’s not planned.  
     
   Microsoft Defender is malfunctioning in this case, and this isn’t the first time it’s happened.  
     
   I’m really sorry about this for Windows users—I suppose there’s a way to bypass this block? \(I’m not on Windows myself, I don’t know\).

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：自从玩了bjd，每天睁眼就是在给娃选衣服，看到娃穿着可爱裙子心情真的太舒嫩了

2. **发言者 1**：买了这一条

3. **发言者 1**：头发找了娃娘，还在路上  
     
   这是第一版

4. **发言者 1**：这是最后一版

5. **发言者 1**：我觉得一版太乱了，发尾乱得像吊毛  
     
   最后一版又完全失去了我找毛娘的意义，上半部分的卷度完全不够，这种我还不如直接去买成品罗马卷省的花我68  
     
   然后话又说回来，它都68了也不好提太多要求

6. **发言者 1**：不知道肥哥们觉得哪版好

7. **发言者 2**（回复第 5 条）：\[引用第 5 条\]  
     
   本来不觉得像的，你这么一说...\( ﾟ∀。\)7"

8. **发言者 3**：舒嫩到底是什么意思  
     
   上次看到这个词还是有个肥哥发串说什么剃毛几把舒嫩

9. **发言者 1**：我看到第一版的第一眼就觉得像那种十几天没洗头油得打咎的头发，根根分明不说还很像几把毛，但是挺有特色比较还原我的人设图  
     
   最后一版修复了像几把毛的漏洞，但是完全失去了特色沦为普通波浪头，明明我要的是罗马卷，并且已经发货了，只能等我到手了自己折腾了  
     
   jp是人设图

10. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   我觉得是一个比较雷霆的形容舒服，满意的词

11. **发言者 4**：真好啊，养娃。

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：如题，自己最近在开发一个个人 APP，核心场景是\*\*图片内容分析\*\*（需要调用多模态/视觉大模型）。  
     
   产品的长期规划是\*\*让用户自己填 API Key 或者登录账号\*\*使用（BYOK 模式），这样后续我不需要承担用户的 Token 成本。但目前还在前期开发和测试验证阶段，想先找一些\*\*免费\*\*或者\*\*低成本白嫖\*\*的方案把流程跑通。  
     
   想请教一下各位大佬，目前针对图片分析/视觉理解，有哪些靠谱的免费路子？比如：  
     
   1. \*\*云厂商 / 平台的免费视觉 API\*\*：例如国内或海外哪些平台的 API 现在有长期免费的多模态模型，或者比较大方的免费额度？  
   2. \*\*中转 / 聚合平台\*\*：有没有稳定且带免费视觉模型的聚合 API（兼容 OpenAI 格式最好）？  
   3. \*\*端侧 / 轻量方案\*\*：如果前期只是做基础识别，有没有适合直接集成在端侧或者低配服务器上跑的轻量方案？  
     
   主要诉求是：\*\*支持图片输入、识别准确度别太离谱、稳定\*\*，而且最好接口规范通用（比如兼容 OpenAI 格式），方便后期无缝切换成让用户自己配置 Key。  
     
   感谢各位大佬分享！

2. **发言者 2**：稳定 靠谱 免费?

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Hollywood is a multi-stem screen recorder for the web

2. **发言者 1**（回复第 1 条）：Live app: \[链接隐去\] this to scratch my own itch. Top use case is recording from multiple sources, including screen, webcam, system sound, and microphones into separate output files for post processing. Also works offline as a PWA.OBS is too bulky. Other recorders can't easily output multiple sources.

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Long Term Maintenance  
     
   What type of hardware are you using: Virtual machine  
     
   What YunoHost version are you running: 12.1.46  
     
   How are you able to access your server: The webadmin  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: no  
     
   Describe your issue  
   Hello\!  
     
   My YUNOHost server install is a few years old at this point, and it still running great\!  
     
   What i wanted to ask about is if there were things for long term maintenance I should be doing? Are there temp or log files that need cleaning, are there remnants of old apps that should be swept out? Anything to keep things in shape so I \(hopefully\!\) can keep going for more years \(and not do a fresh install…\)  
     
   thanks\!  
     
   Share relevant logs or error messages  
   N/A

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：meta: Add a neutral "I disagree" flag  
     
   I think in a lot of cases flags tend to be the only way some people can use to disagree with some point. I often do the opposite though - up vote something I disagree with and reply to it. This is in the interest of making discourse surface the ideas that are interesting event when you don't agree with their premise or conclusions. Flags are tending to be used for this in ways that are more about punishing / shunning the comment / user.  
     
   I wonder if an I Disagree flag, which is inherently neutral \(or even positive\) would help this. Obviously things that are offensive, unkind, etc. should be still flagged. But disagreement is a natural state of things where people have different perspectives. Right now the site steers people into unhealthy ways to communicate that.

2. **发言者 2**（回复第 1 条）：I disagree; writing even a simple comment like this is a better method.

3. **发言者 1**（回复第 2 条）：I would like to just have a button that I can press that says I disagree with the above comment.  
   There's no nuance that this comment adds to that. ;P

4. **发言者 3**（引用未收录发言）：I think for the placebo downvote to work you would need all vote counts to be hidden. Otherwise I think it would be too obvious that either when you downvote something the vote doesn’t change, or if it does but only for you, that the vote count disagreed when you were logged in vs out.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 會害怕外星人嗎  
     
   最近外星人的新聞越來越多  
   而且都已證實是真的  
   大家好像也沒很在意的樣子  
   還是根本沒在看新聞  
     
   大家會害怕外星人嗎  
     
   \[链接隐去\]  
   \[图片省略\]

2. **发言者 2**（回复第 1 条）：外星鄰居外星居民?

3. **发言者 3**（回复第 1 条）：鬧版鬧夠沒???

4. **发言者 4**（回复第 1 条）：ID

5. **发言者 5**（回复第 1 条）：版主不處理嗎？

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dan-m  
     
   Hi anyone heard from Dan yet?

2. **发言者 2**（回复第 1 条）：发言者 4 is in a good shape, after your surgery 10 days ago?

3. **发言者 1**（引用未收录发言）：Thanks Skeptical…

4. **发言者 3**（回复第 3 条）：Hope all is fine. :folded\_hands:  
     
   He’s either chilling or driving the neighbours round the bend.

5. **发言者 4**（回复第 1 条）：Hi Guys,  
     
   I have been having some issues post hernia op and had to go back into hospital via ambulance from BD Towers midnight 26th Dec.  
     
   I was back out on 28th. I had blockage and infection. I am back home again but not at my best\! On antibiotics for infection.  
     
   Should be good in a week or so\! Looking slim and bump free though\!  
     
   BD  
     
   :flexed\_biceps:

6. **发言者 1**（回复第 5 条）：So lovely to hear from you\! Be very careful those antibiotics are a double edged sword…make sure you get your gut back to health asap… keep us posted…and Happy New Year…still doing lottery…

7. **发言者 4**（回复第 6 条）：I was very very weak before diagnosed with the infection so had no option.  I was sitting at home and could barely move. Hence ambulance\! I believe this is first time I have had antibiotics for 20 years or more.  
     
   Am eating live yoghurt only so far. It’s all I can manage\!  
     
   Need to complete antibiotics and get my gut health back on track\!

8. **发言者 5**（回复第 7 条）：I am so sorry to hear this. I hope you recover soon and your health will improve. That’s my best wish for your next year.

9. **发言者 1**（回复第 7 条）：Good man…all the best…

10. **发言者 6**（回复第 7 条）：Sorry to read this, Dan, and hope you have someone looking in on you.  
     
   Take care,  
     
   Graeme

11. **发言者 7**（回复第 5 条）：You are one of a kind, Dan\!\!  
     
   Wishing you a speedy recovery and good health to keep testing those speakers and neighbours\!  
     
   Just one thing you should ignore here on the forum, is treatment advice from us - for that only, follow strictly your dealer, sorry I mean doctor\! HNY\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：As a beginner, where to find daily immersion?  
     
   Hey everyone\!  
     
   So far I’m doing my daily WaniKani and 某社区, but I really feel like I should be doing reading/listening.  
     
   What would be some good daily ressources to do that as a N5 learner ?  
     
   Thanks

2. **发言者 2**（回复第 1 条）：I use two free resources  
     
   Tadoku - They have free ebooks which are graded readers \( Free Tadoku Books - にほんごたどく \)  
     
   Daily Dokkai - Reading Passages by JLPT Levels \(\[链接隐去\]  
     
   Listening - 某社区 toikawa Japanese \(\[链接隐去\]

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   kitsunekko  
     
   just to drop this in, Jimaku has all of kitsunekko and much more \(and much more recent stuff\) - especially for current anime, you can often find Japanese subs on the day of airing already  
     
   Also you can request missing subtitles on their 某社区 and so far someone always uploaded them within 1-2 days of me asking  
     
   That place has really been a life-changer for me

4. **发言者 4**（回复第 3 条）：\(Just posting here to say I edited your post to take out the direct link. I’m pretty sure subtitles are still copyrighted material so we gotta remove the link, sorry\! :person\_bowing:\)

5. **发言者 3**（回复第 4 条）：sorry I could’ve spend 10 seconds thinking about it before posting :sweat\_smile:

6. **发言者 5**（回复第 3 条）：Thanks :heart::heart:  
     
   This will be life-changing.

7. **发言者 6**（回复第 1 条）：Short graded stuff on repeat worked better for me than jumping into native stuff and drowning in lookups. Ten minutes you can follow beats an hour you can’t.

8. **发言者 3**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring AF.  
     
   Well so is most learner content, you can’t really have woah-tier stories on 800 vocab  
     
   It’s just a phase one has to get through

9. **发言者 7**（回复第 1 条）：TADOKU

10. **发言者 7**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I don t recommend Yotsubato, its boring  
     
   first thing is you are wrong.  
     
   second and third are yes you are wrong x2  
     
   xD

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Un quizz pour tester vos connaissances sur la montagne  
     
   Yo,  
     
   Depuis quelques semaines, c'est un peu l'ennui mortel au taff \(baisse d'activité, PSE, toussa, toussa\), alors je m'occupe comme je peux.  
     
   Avec des copains, on s'est donc dit qu'il était temps de déterminer qui avait les meilleures connaissances sur les montagnes.  
     
   On a packagé une petite app \(web et iOS\) a la mode sutom/wordle qui propose plusieurs mini-quiz pour tester ses connaissances sur les sommets français et suisses :  
     
   Retrouver le nom des sommets à partir d'une vue « skyline ».  
     
   Placer les sommets sur une carte.  
     
   Trouver le cap d'un sommet par rapport à un autre.  
     
   ...  
     
   Ca semble assez stable mais je cherche toujours des retours.  
     
   iOS : App Mini Summit - App Store  
     
   Web : mini-summit  
     
   Inscription facultative, c'est juste pour flex avec l'xp gagné.  
     
   exemple  Skyline :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.081288×1580 151 KB  
     
   exemple CAP :  
     
   \[图片省略\]Capture d’écran 2026-12-31 à 17.38.351306×1562 126 KB

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Formel 1 Saison 2027  
     
   Das sind momentan die Fahrer für 2027  
     
       
         \[图片省略\]  
     
         Formel1.de  
       
     
       
       \[图片省略\]  
     
   Übersicht: Die Fahrer und Teams der Formel-1-Saison 2027  
     
     Der aktuelle Ausblick auf die Formel-1-Saison 2027 mit allen bisher bestätigten Fahrern und Teams sowie allen Fahrerwechseln

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Intekenen gerenoveerd park  
     
   Goeiedag. Ik ben vrij nieuw in OSM en na een paar foute paden te hebben gewijzigd wil ik graag iets groters aanpakken. Nu is een park \(Huis Doorn\) recent gerenoveerd waarbij paden zijn verlegd en nieuwe paden aangelegd. Ik wil graag weten hoe dit het best aan te pakken. Wachten op officiële bron \(BGK/AHN/park zelf\)? GPS trace maken en overtrekken? Overlaten aan een ervaren mapper?  
     
   Ik hoor het graag. Tips en advies zijn welkom.

2. **发言者 2**（回复第 1 条）：Goede vraag, wat betreft de wegen/grotere paden zou je op de BGT data kunnen wachten, een melding via verbeterdekaart.nl kan dat versnellen.  
     
   Ik zie dat \[某参与者\] het park 7 maanden geleden heeft bijgewerkt, misschien dat die iets meer kan vertellen over het mappen van paden met namen onder een bladerendek.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   GPS trace maken en overtrekken?  
     
   GPS is veel te onnauwkeurig, niet doen\!

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chessboard  
     
   \[图片省略\]Chess board960×540 449 KB

2. **发言者 2**（回复第 1 条）：I like it. Unlike most people who model a chess set \(myself included\) there are no airs and graces to yours. It’s the sort of set you could buy on any high street at one time. Everyone spends so much time making elaborate pieces and materials, we sometimes forget what chess is. Yours captures that beautifully.

3. **发言者 1**（回复第 2 条）：Thank you sir.

4. **发言者 3**（回复第 1 条）：d4 …g6 :black\_heart:

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Different textures/lighting from blender to godot  
     
   Godot Version  
   v4.8.stable.steam  
     
   Question  
   I am trying to add my glb model i made in blender to a godot project but they ligthing results different,  
     
   here are the examples \(first one is blender, second one is godot\):  
     
   \[图片省略\]Screenshot 2026-12-31 181525562×571 96.4 KB  
     
   \[图片省略\]Screenshot 2026-12-31 181458691×639 138 KB  
     
   this extends into gameplay  
     
   i do not know if godot is adding an extra light source to the model but i just cannot figure out how to fix it, any help please?

2. **发言者 1**（回复第 1 条）：i would also like to add that the model does not have any light sources, all of the lighting is done purely by the textures

3. **发言者 2**（回复第 1 条）：The two programs use wildly different rendering pipelines, they will not look exactly the same. Any materials transferred from Blender to Godot are on a best guess basis and should be reworked for Godot.  
     
   If you want this model to be unlit “lighting is done purely by the textures” you can use a StandardMaterial3D with the shading mode “Unshaded”  
     
   \[图片省略\]image313×369 17.1 KB

4. **发言者 3**（回复第 1 条）：It could be the color management in Blender.  
     
   Are you with Render/ColorManagement/View on Standard or AgX?  
     
   Try Standard there.  
     
   \[图片省略\]color375×882 45.3 KB

5. **发言者 1**（回复第 3 条）：this turns the model completely white, can you specify where i should open this standardmaterial3d?

6. **发言者 4**（回复第 1 条）：Could you share a screenshot of your character’s scene collection, and the materials you use in blender?

7. **发言者 5**（回复第 4 条）：I had completely forgotten that this is even a thing, and being right at the point where I am dialing in the color palette for my game, this is the perfect moment to be reminded of it.

8. **发言者 2**（回复第 5 条）：If you added the material as a surface override or material override then you will need to also re-apply the texture, which will be under the albedo section.

9. **发言者 1**（回复第 6 条）：\[图片省略\]Screenshot 2027-01-01 1831061920×774 150 KB  
     
   \[图片省略\]Screenshot 2027-01-01 1837061920×1274 240 KB

10. **发言者 1**（回复第 8 条）：the model looks basically the same as before

11. **发言者 2**（回复第 10 条）：I don’t know what you changed. Based on your screenshot you did not apply a material override.

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Alternative to Adobe DNG converter  
     
   I created a converter that converts any raw file into DNG \(V. 1.7.1\). It is build without Adobe SDK, using libdngio and libraw.  
     
   \[链接隐去\]  
     
   In the release 0.2.0 you find prebuild executables for Linux and Windows.  
     
   It has only one limitation compared to the Adobe DNG Converter it will not add any camera or lens correction profiles in the created DNG \(if they are not already in the raw file\). Any raw file metadata is transferred.  
     
   But it has some additional features compared to the adobe counterpart  \(e.g. you can crop your raw files or define the quality of the lossy DNGs\).  
     
   Your welcome to use it\!

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   those files are blocked by liicense  
     
   Copyright. Not the same thing.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   But the user himself will have take and provide those files from adobe manually \(if available\).  
     
   Yeah, that’s what I mean. I very well understand if they can’t be included in your software. :slight\_smile:

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ﾟ∀。\)？？？？？？

2. **发言者 2**：\( ﾟ∀。\)7"

3. **发言者 3**：新冠至少19年12月底就有传闻了吧\( ﾟ∀。\)

4. **发言者 4**：何意味啊

5. **发言者 5**：如果从小孩角度考虑，难道说是因为放了长假  
     
   ･ﾟ\( ﾟ∀。\) ﾟ。

6. **发言者 6**（回复第 5 条）：\[引用第 5 条\]  
     
   感觉是小孩特有的滤镜觉得这种疾病很酷，类似黑死病之类的那种，小孩搞oc搞魔了给疾病拟人当自己oc庆生顺手的事

7. **发言者 7**：事已至此该祝愿这些人和他们的新冠酱在一起吗\( ﾟ∀。\)7

8. **发言者 2**（回复第 7 条）：\[引用第 7 条\]  
     
   合葬吧大概

9. **发言者 8**：\( ﾟ∀。\)

10. **发言者 9**：新冠已经是旧冠啦\(　ﾟ 3ﾟ\)

11. **发言者 10**：说给新冠庆祝生日很变态，说新冠疫情周年纪念就很正式 ᕕ\( ﾟ∀。\)ᕗ

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[图片省略\]  
     
   解决不了就只能注销账户了 这个京东实在是恶心  
   设备是红米 turbo5 用应用分身里面的不会有验证码 问这个京东客服也问不出来 也不知道碰到了京东的什么点

2. **发言者 1**：价格死贵不说 还玩这种恶心人的风控

3. **发言者 2**：试一下某社区小程序

4. **发言者 1**：发言者 2 只想用技术方案给他解决了

5. **发言者 3**：某社区还遇到无限刷新的 bug，卸载才解决

6. **发言者 4**：应该是被风控了，我已经解锁的类原生也经常弹验证。  
     
   技术解决的话，直接让 AI 直接逆向分析吧

7. **发言者 5**（回复第 2 条）：\[引用第 2 条\] 那你为什么还用它...

8. **发言者 1**：发言者 5 基本不用 但是他给我风控了很不爽 这个肯定要给他逆向解决掉

9. **发言者 1**：发言者 4 各种指纹文件和设备 uuid 也就是这些

10. **发言者 6**：一些国产软件是不能开 VPN 进去的，不然就会被风控。

11. **发言者 7**：me too，我也不用了。之前一直是小程序或网页登录，现在要求装 app 认证。

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Windows based music server  
     
   Haven’t been around for a while, I wrote this over Xmas to solve a problem, linking it here in case it’s useful to someone else.  
     
   It’s a Roon like server, organizes a library of local music, plays to squeeze, UPNP/DLNA players. Unlike Roon it’s interface is web based. I have 3 or 4 different UPNP streamers here, so I consider that tested, I can only really test squeeze on my WiiM and sqeezeplay, it works there.  
     
   More details on the linked page. Most of the features are focused on what I use to organize my music, so YMMV.  
     
   Since it’s just a server and a webpage, I can probably build a Linux version if there is demand.  
     
   If you have an llm api account, there is an embedded llm chat, to play or organize the library, it also has an mcp server, if you want to control it through Claude Code or similar.  
     
         
       
         
       Repository  
       
         
           
         发言者 1/music-player-releases  
         
     
       
         
     \[图片省略\]  
     
     GitHub - 发言者 1/music-player-releases: Plays your own music around the house: browser,...  
     
       Plays your own music around the house: browser, UPnP/DLNA and Squeezebox players. Windows download.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Jigsaw, a Mac app that draws a codebase as a map you can click through

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Suggestion: alternative certificate provider  
     
   Suggestion: change letsencrypt to some eu cert provider. Zerossl?  
     
   Some sort of geo blocking strategy as one of the atack preventation.

2. **发言者 2**（回复第 1 条）：Hello, the point on changing certificate provider has also been discussed there Let users choose alternatives from let's encrypt · Issue \#2552 · YunoHost/issues · GitHub, with some ongoing work.

3. **发言者 1**（引用未收录发言）：Right now I enabled two separate geo blocking strategies .  
     
   Openwrt router - ports 587,993,853 - opened only to my country and neighbors  
     
   Yuno nginx - path to ssl certs renew allowed globally. Other hosts allowed only eu and usa, others getting notice and possibility to contact me for more info

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Functor, Applicative, Monad

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 好想訂冷凍食品  
     
   如題  我一到五要到公司上班  
     
   只有六日會在家  通常睡到下午  
     
   這樣想訂冷凍食品很不方便==  
     
   我在看預購型錄  好多吃的都是冷凍的嗚嗚嗚  
     
   還看到啥人蔘糯米雞\!\!  天啊好想吃QQ  
     
   我假日常常懶的出門  叫外送居多  
     
   好奇大家怎麼訂冷凍食品的⊙o⊙""

2. **发言者 2**（回复第 1 条）：找有冷凍超取的

3. **发言者 3**（回复第 1 条）：我買全家 都會有免運券 買一點嘗鮮

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim radio many stations not working  
     
   Many of my usual stations not working or they take long time to load.  
     
   Anyone having this problem?  
     
   I’m in NY  
     
   David

2. **发言者 2**（回复第 1 条）：Hi David,  
     
   We have had a bit of a clean up of duplicate stations and stations on old names.   If you let us know the names of some that won’t play and we’ll advice.  Typically its come from where networks have merged. changed name multiple times and we’ve ended up with 2-3 copies of the same thing.  
     
   Best  
     
   Steve

3. **发言者 1**（回复第 2 条）：One station not playing: Swissradio.ch  
     
   David

4. **发言者 3**（引用未收录发言）：Happy New Year 发言者 2 \!  
     
   His forum details say it’s an ND555 and he lives in New York…

5. **发言者 1**（引用未收录发言）：Thanks 发言者 2  
     
   I think I can make sense of what transpired.  
     
   Have deleted the Swissradio.ch station… which is a shame as it has provided several years of enjoyment with much of Armstrong, Sinatra, Holiday, Fitzgerald, etc.  
     
   Thanks for your help.  I was worried that my streamer was malfunctioning.  
     
   David

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   你跟他結婚，  
   他能給你的就是錢，其他沒有了，  
   你看他不順眼，只有生氣和吵架，  
   離了之後各自海闊天空。  
     
   你兩個女兒上小學了，看要窮養還是富養，  
   跟著你還要租房，那肯定沒法富養，  
   一堆才藝班和補習班都很貴，還有唸私校每月都要燒錢，  
   有個槓精和女兒老婆都處不好，才藝班費用也差點拿不出來，  
   這是很現實問題，  
   你兩個女兒還是跟著爸爸才能過著滋潤生活，  
   才藝班學好學滿，一定要唸私校，  
   你定期去照顧她們，這樣是否比較好？  
     
   現在進入AI時代你的工作說不定哪天就沒了

2. **发言者 2**（回复第 1 条）：這樣的話，那她也變成了給養育費然後偶爾照看小孩

3. **发言者 2**（回复第 1 条）：養育費還沒有家用給的多QQ

4. **发言者 3**（回复第 1 条）：你抄我的建議幹嘛特地回一篇

5. **发言者 3**（回复第 1 条）：我一開始就建議離婚 兩個女兒丟給丈夫養

6. **发言者 3**（回复第 1 条）：有個槓精槓了半天，結果還是提了對方的建議

7. **发言者 3**（回复第 1 条）：我付不出女兒才藝班費用是因為正在繳第二棟房貸

8. **发言者 3**（回复第 1 条）：第一棟在我結婚前就付清了

9. **发言者 3**（回复第 1 条）：將來兩個小孩一人分一間房子才公平

10. **发言者 4**（回复第 1 条）：突然想到網路上看過一個媽媽，離婚後把女兒留給先生

11. **发言者 4**（回复第 1 条）：，因為婆家供得起私校和台北市房子，後來女兒國中就

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Correcting an incorrect answer - inconsistent behavior  
     
   In mobile app \(iOS\), when I give an incorrect answer, I tend to accept the hit if I truly didn’t know. In case  it was just an honest typo, or I got a hint from 某社区 and now know the correct answer, I like to edit my answer in the text field. However, when I press Backstage, 某社区 does one out of these and I haven’t quite grasped the logic:  
     
   erases the last character \(the expected behaviour\)  
     
   erases the last character but concatenates my previous answer again at the end \(so I have to delete it off\)  
     
   erases the entire input field  
     
   This is super confusing and annoys me greatly. Is there a way to tell 某社区 to not mess with the text field and leave it to the user to edit the incorrect answer freely? If not, can we have such option?

2. **发言者 2**（回复第 1 条）：that second one would drive me up the wall

3. **发言者 3**（回复第 1 条）：Hey\!  
     
   Could you try updating the app to the latest version \(0.5.20\) it should be fixing this behavior, when ‘undo last character’ is selected.  
     
   It has been released around week ago, but not all users got it yet.

4. **发言者 3**（引用未收录发言）：I am testing right now\!

5. **发言者 3**（引用未收录发言）：发言者 4  
     
   This is what was exactly fixed in the latest version of the app :person\_bowing:

6. **发言者 4**（回复第 5 条）：That’s great to hear\! I’ll pay more attention now that I have the update :smile:  thanks for your hard work

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Musikalische Highlights 2026  
     
   Hattet ihr das Jahr musikalische Highlights? Bei mir  
     
   Cittizins - The Last Resort \(2026\) FULL ALBUM  
     
   Oi/Streetpunk \(mit so sing a Long Oi Kram bekommt man mich ja schnell\)  
     
                 
     
   Early Grave - Violent Winter LP \(2026\)  
     
   Die Ufftas sind stark mit diesem Blackened Punkrock  
     
                 
     
   God’s Hate - Won’t Be Disgraced 2026 \(Full EP\)  
     
   Hardcore ohne Schnick Schnack

2. **发言者 2**（回复第 1 条）：Angine de Poitrine habe ich auch, wie viele, dieses Jahr entdeckt.  
     
   Ansonsten hat vor allem Landmvrks bei mir eingeschlagen

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 - 25 Blender  
     
   \[图片省略\]blender1080×1080 86.8 KB  
     
   If you’re a blender wishing to be an artist, I say: live your dream\!  
     
   Is this a blender artist or an artist blender though? I don’t know.  
     
   And that, dear community, concludes my ba25 challenge\! 发言者 2 as always: thanks for organizing this challenge. I was hoping for another 10cube challenge but we got so much more. I’ve been having a blast and went way out of my comfort zone several times.

2. **发言者 2**（回复第 1 条）：Hooray\! Glad you had fun and made art\! Especially love hearing that it helped to push your skillset into new directions\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：SteamDeck dpad triggering double inputs  
     
   Godot Version  
   Godot 4.7.2  
     
   Question  
   Hi all,  
     
   Just running into this issue where the steamdeck dpad seems to trigger two inputs.  
     
   It’s noticeable in my UI as one press will move the focus two steps.  
     
   I’ve searched around and it seems that it triggers the dpad button but also a keyboard up / down at the same time. Just wondering if anyone knows a good way around this. I’m a little stuck.  
     
   Thanks, 发言者 1

2. **发言者 1**（引用未收录发言）：Hey thanks,  
     
   The build is currently just exported from Godot and copied across to the SteamDeck, would it behave differently with a build through the store? I’m wondering if maybe I should block the focus changes and manage the navigation manually.

3. **发言者 2**（回复第 2 条）：You could check if the same inout comes twice in a row without enough time inbetween. If the time between presses is not long enough, dont do anything. I’ve also had some issues like these when testing with one of my controllers and thats how i do it

4. **发言者 3**（回复第 2 条）：I believe steam will stop using the “Desktop Layout” when it believes a game is running. Maybe gamemoderun would trigger this too. You shouldn’t have to publish the game entirely through steam just to test it, using the steam sdk should work too, or maybe even launching it as a local game.  
     
   Ripping out the entire UI focus system for this situation seems drastic

5. **发言者 1**（回复第 4 条）：Ahhh I got ya, I was running it from the desktop mode. When I kick it off from the normal steam menu it runs fine. :\+1:

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Winter 2027 Nerd Games Tracking Pages  
     
   Spent today making my tracking pages for the Winter 2027 edition of the Nerd Games. I got a free 3 month trial of Canva Pro and I am using the heck out of it.  
     
   \[图片省略\]20270101\_190455\_179885\[数字标识隐去\]×1440 735 KB  
     
   \[图片省略\]20270101\_1922591920×2560 1.16 MB  
     
   I had to correct my Trading Post page and my second page after I’d already printed them. The downloadable versions are fixed.  
     
   Downloadable versions for anyone that would like them:  
     
   \[图片省略\]Winter Nerd Games 2027\_20270101\_190643\_00001545×2000 700 KB  
     
   \[图片省略\]Winter Nerd Games 2027\_20270101\_193512\_00011545×2000 724 KB  
     
   \[图片省略\]Winter Nerd Games 2027\_20270101\_192134\_00021545×2000 459 KB

2. **发言者 2**（回复第 1 条）：As always, these are amazing, and you’re amazing for offering them up.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：volcar-sd: copy and verify camera SD cards on Linux \(GPL-3.0\)  
     
   Hi all. I’ve made a small GTK 4 app that copies camera cards to disk and sorts the files into year/month/day folders. It re-reads every file and checks its SHA-256, resumes if interrupted, and never writes to the card.  
     
   It’s Python, and for now you install it by hand; the README has the steps for Ubuntu and Debian. The README is in Spanish. Feedback is welcome: GitHub - lluis-ridao/volcar-sd: Copia tarjetas SD de cámara, comprueba la copia y ordena las fotos por año, mes y día \(Linux, GTK 4\) · GitHub

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：又亲眼看到了一个谣言如何在Q群某社区某社区再到岛上成为一个完整体的  
     
   \[引用未收录发言\]  
     
   \[引用未收录发言\]  
     
   失去孩子的母亲变成雇人的了，要求别人把自己儿子用AI复活做出来道歉  
     
   那么让我们先看看被人抢救出来的原视频，因为原作者已经私密了，某社区搜索不到他的账号  
     
   视频链接：  
     
   \[链接隐去\]

2. **发言者 2**：\(´ﾟДﾟ\`\)7

3. **发言者 1**：AI作者的主页也是抢救性截图  
     
   可以看到有一大堆长相不同的人都被AI复活了，一个人怎么可能拥有这么多亲人呢，所以这个AI作者就只是长期给因为各种原因失去亲人的投稿网友使用AI把照片制作为视频以作缅怀  
     
   当然，这个在原视频里也能看得出来，因为原作者在原视频里贴了失去儿子母亲的评论截图，让他自己的AI形象出镜，再然后才是这个已经死去的儿子出来说话

4. **发言者 1**：由于原作者的私密，我们很难再查证到其他的信息，只能根据目前所掌握的信息来推断，那么从这个评论截图来说，这位失去儿子的母亲，有提过任何让儿子道歉的需求吗？  
     
   “我好想见见我儿子”就这一个要求吧

5. **发言者 3**：所以需要澄清的内容有两点：  
     
   1.不存在雇佣关系  
     
   2.母亲并没有要求死去的儿子道歉  
     
   这样吗？

6. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   只是说根据目前公开可查的信息是没有这两项的，想要验证只能等待新闻媒体关注到后深度采访，而作为网友能从公开可查的信息里得到的，目前能够确定的信息就是你说的这两项  
     
   没有出于金钱雇佣关系的委托  
     
   没有母亲要求死去儿子道歉的需求

7. **发言者 4**：\[某参与者\]，总结一下  
     
   \[某参与者\]，真的吗

8. **发言者 5**：能吵架到让孩子决定上吊去死要不要道歉已经无所谓了

9. **发言者 6**（回复第 8 条）：\[引用第 8 条\]  
     
   确实，相比起道歉，更想知道吵了什么

10. **发言者 7**（回复第 8 条）：\[引用第 8 条\]  
     
   未必多么严重，在孩子看来可能是极痛苦的，但是在外人看来也许只是骂了几句交友不慎  
     
   卡夫卡写过一篇小说，里面的儿子与父亲吵了一架之后选择了自杀，这件事的起因是父亲问他一个在莫斯科的朋友到底是不是真的

11. **发言者 8**：有种宣布要进攻伊拉克和干掉一个路边修单车的那个笑话有种莫名的相似：  
     
   孩子为啥被整到自杀了大伙先别管，这个博主就是个整烂活的。  
     
   宁可自杀也不愿活下去的孩子：HELLO？HELLO～？

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：总观影 235 部，以下为个人年度电影  
     
   院线最佳电影：  
      奥德赛  
   院线最佳动画：  
      河狸变身计划（国语）  
   国产最佳：  
      给阿嬷的情书  
   年度最爱导演：  
      滨口龙介  
   年度最爱电影：  
      晒后假日  
   其他冷门佳作：  
       编个丈夫  
       求救信号  
       荒野丛林  
     
   --------  
   某社区 id：15452209

2. **发言者 2**：有没有好莱坞的大片推荐

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: AppIconGenerator – free in-browser app icon and logo generator

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Can't log in to AdGuard since installation  
     
   What app is this about, and its version: AdGuard Home, v1.0.0~ynh1  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Since I installed AdGuard, I cannot login to the account. I put in the same login as my yunohost account that I am using, but it says invalid username and password, with a blocked message at the bottom right of the screen.  
     
   Share relevant logs or error messages  
   The pop-up says "control/login \| auth: blocked for 14m57.724562619s \(this number changes every time I try to log in\) \| 429 \(this number is the same every time\)

2. **发言者 2**（回复第 1 条）：Hello 发言者 1 Try upgrading from this branch and let us know  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

3. **发言者 1**（回复第 2 条）：Hey 发言者 2  
     
   Thanks for responding\! I am very new to self-hosting and github. Can you tell me the exact steps I should be doing on github?

4. **发言者 2**（引用未收录发言）：You can open an issue in addition to this post if you want.  
     
   What I suggest is running the command above in your server terminal.

5. **发言者 1**（回复第 4 条）：\[图片省略\] 发言者 2:  
     
   yunohost app upgrade adguardhome -u \[链接隐去\] --force -b  
     
   oh okay. I tried that and it said “yunohost: command not found”

6. **发言者 2**（回复第 5 条）：In your yunohost server terminal ?  
     
   Try with sudo yunohost app upgrade adguardhome -u \[链接隐去\] --force -b

7. **发言者 2**（回复第 6 条）：yunohost server terminal = through screen\+keyboard connected to your Rpi or through ssh from your computer \(open a terminal and type ssh your\_admin\_user\[某参与者\] or ssh your\_admin\_user\[某参与者\]\)

8. **发言者 2**（回复第 7 条）：If you cannot access a terminal, remove the current adguard app \(I guess you could not use it yet?\) and install from \[链接隐去\] adding this url in the field ‘URL’ at yunohost web admin &gt; apps &gt; catalog

9. **发言者 1**（回复第 7 条）：Okay so I wasn’t in the yunohost serrver terminal lol.. But I did get on the server terminal and added the sudo..it said it upgrade complete. Now when I login, the auth blocked message doesn’t appear, but it just clears out my log in info and does nothing

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you doing this weekend?  
     
   Feel free to tell what you plan on doing this weekend and even ask for help or feedback.  
     
   Please keep in mind it’s more than OK to do nothing at all too\!

2. **发言者 2**（回复第 1 条）：Heading back home after fleeing to the hills to escape the madness that is my home city during the New Years celebrations. At home I'll have to do a post mortem on my main hosting server, which I had to hard shut down a couple days ago due to unresponsive ssh and web servers, I suspect I've been hacked, but I'll have to see.

3. **发言者 3**（回复第 1 条）：Drive to Chicago from New York. Definitely will have long stretches of thinking about computing without the distraction of screen.

4. **发言者 4**（回复第 1 条）：Writing a proposal for funding to NLNet before the Sunday deadline while fighting off my impostor syndrome saying that my project isn’t worth funding or isn’t fleshed out enough or is outside the scope of the current funding round. It’s exhausting.

5. **发言者 5**（回复第 1 条）：Getting the first few partners to use Ukonis \(independent image search index &amp; API\) as it's indexed over 100k images. It's also unofficially live in Uruky.

6. **发言者 6**（引用未收录发言）：Elixir is such a wonderful programming language. I mostly write Rust now but Elixir is the one that fits my brain the best.

7. **发言者 7**（回复第 5 条）：Amazing that you’ve found some partners\! How did the crowdfunding go?

8. **发言者 8**（回复第 1 条）：I am cataloguing some of my art and paintings in order to put together an online gallery that I can share with others and to visualize my progress.

9. **发言者 9**（回复第 1 条）：Updating HPC prod before users come back on Monday ...

10. **发言者 10**（回复第 1 条）：Working on \[NuSek\]\(\[链接隐去\] a desktop AI Agent I'm building. Mostly polishing the rough edges and tweaking things here and there to better fit my own workflow.

11. **发言者 11**（回复第 1 条）：Chilling after a few rough weeks and hacking on Garnet.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 女孩要小心詐騙  
     
   \[链接隐去\]  
   發票中獎這種詐騙怕有人中  
     
   分享一下 大家請小心 詐騙很多  
     
   並祝大家新年快樂

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：System Pics 2027  
     
   As it’s already 2027 on Christmas Island……  
     
   \[图片省略\]IMG\_03161920×1809 501 KB  
     
   Added a couple of PowerLines for the Cores.  
     
   ATB, J

2. **发言者 2**（回复第 1 条）：\[图片省略\]IMG\_20261229\_1433561920×1440 499 KB  
     
   Lumin mini U2 with Ifi power elite in NDS/ 2x 555 ps.  
     
   Melco N1xh2  
     
   Ear 534, Ear 912  
     
   Apertura Altra signature speakers, on finite elemente cerapucks  
     
   Chord Music din RCA, Audioquest Pegasus XLR, Audience speakers cables \( top of the line some years ago\)  
     
   Furutech TP 609e powerblock, Kharma matrix power cords  
     
   JPLAY app

3. **发言者 3**（回复第 1 条）：\[图片省略\]IMG\_96195711×4169 3.62 MB  
     
   Naim Uniti Atom Headphone Edition with PMC twenty5.21i active speakers. Exactly as it was this time last year.

4. **发言者 4**（回复第 1 条）：Starting 2027 in a very happy place, with an out of shot pair of ZMF Bokeh, for when this is too much and the rest of the household is in bed  
     
   \[图片省略\]IMG\_25891920×1440 637 KB

5. **发言者 5**（回复第 1 条）：\[图片省略\]image1764×2352 666 KB  
     
   Happy New Year\!:smiling\_face\_with\_sunglasses:

6. **发言者 6**（回复第 1 条）：New French windows installed over the Summer  
     
   meant the main system was out of action for a month or two. Now all the Fraims are rebuilt again and looking and sounding better than ever…  
     
   \[图片省略\]IMG\_11601280×960 327 KB  
     
   \[图片省略\]IMG\_11681280×960 372 KB

7. **发言者 1**（回复第 6 条）：Missed a tool……  
     
   \[图片省略\]IMG\_04742500×2500 286 KB  
     
   ATB, J :joy::joy:

8. **发言者 7**（回复第 1 条）：\[图片省略\]IMG\_02423024×4032 2.47 MB  
     
   Much simplification for me over 2026 to a Linn Selekt Edition Dual Organik direct to ATC SCM20 ASL. Naim Uniti Core still in service.  
     
   G

9. **发言者 8**（回复第 1 条）：Happy upcoming 2027\!  
     
   \[图片省略\]DSC052451920×1276 420 KB

10. **发言者 9**（回复第 1 条）：\[图片省略\]IMG\_11644284×5712 2.95 MB

11. **发言者 10**（回复第 1 条）：Happy New Year\!  
     
   \[图片省略\]IMG\_63011920×1440 646 KB

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What happened to my streak? is it a bug? can i fix it?  
     
   i basically been perserving it through the days and it wend down to 1 without a reason though i studied today and yesterday  
     
   \[图片省略\]10000356671116×340 41.6 KB

2. **发言者 2**（回复第 1 条）：timezone jumping to utc-12 on its own is wild. no wonder streaks keep dying

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：iPad Pro M5 13"  
     
   \[图片省略\]4800×3840 2.56 MB  
     
   \[图片省略\]transparent3200×2560 915 KB  
     
   \[图片省略\]3000×2000 758 KB  
     
   \[图片省略\]3200×3200 940 KB

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Faking Hitbox for enemy that is on different depth  
     
   Godot Version  
   4.7  
     
   Question  
   My game is a 3d Sidescrolling shooter \(eg. 3d Contra / Megaman\). My player is on axis z = 0 and shoots enemies on that axis.  
     
   \[图片省略\]Screenshot 2027-01-01 110120955×712 253 KB  
     
   I’m thinking of having enemies on different z axis \(eg. z = -5\). The problem is if I have their hitbox on the same Player’s axis it will mess up the aim because of the perspective.  
     
   \[图片省略\]Screenshot 2027-01-01 111308678×495 36.7 KB  
     
   So I’m thinking of faking their hit area by keeping their hitbox on player’s axis z 0 BUT it should follow enemies position as they are visually shown on screen.  
     
   \[图片省略\]Screenshot 2027-01-01 111046588×499 34.3 KB  
     
   \[图片省略\]Screenshot 2027-01-01 111136634×513 36.3 KB  
     
   Pics above show what I try to achieve:  hitbox area3d \(eg. white frame\) is in the same axis as player but it follows the enemy on the background.  It should also visually “stick” to the enemy’s movement as well as  screen’s movements \(camera is following player\).  
     
   How should I do this?

2. **发言者 1**（引用未收录发言）：Unfortunately my game is using perspective mode and change into orthogonal would break the visual flow of the game I think.  
     
   I just came up with something to try though I’ll give it a go and see if it works.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Evening during Christmas time in bavarian small town  
     
   Once again, I do not really know how to work with this picture. In my head, I want to have a warm atmosphere from the lights in an otherwise darker scene. However, when I try to work with my usual modules \(exposure, AgX, local contrast, color balance rgb, …\), I do not get the look that I want. So I have tried Spektrafilm with a Kodak Gold 200 preset, added a bit diffusion. That was already much closer to what I had in mind than my other tries.  
     
   So I am intersted in your takes. Have fun :slight\_smile:  
     
   P.S.: If I am using Spektrafilm, everything becomes very slow on my PC and I get the “working” message on the picture. So even for using the perspective tool, I had to deactivate Spektrafilm, do the change and reactivate Spektrafilm afterwards. Is this known and simply computational expensive or should I report it?  
     
   \[图片省略\]PC290212\_mods1920×2558 525 KB  
     
   PC290212.ORF \(16.9 MB\)  
     
   PC290212.ORF.xmp \(10.7 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：\[图片省略\]20261231\_00013713×3713 3.6 MB  
     
   A less dramatic take.

3. **发言者 3**（回复第 1 条）：\[图片省略\]PC2902122000×1543 448 KB  
     
   PC290212.ORF.xmp \(21,7 KB\)

4. **发言者 4**（回复第 1 条）：\[图片省略\]PC290212\_22203×2400 521 KB  
     
   PC290212\_02.ORF.xmp \(17.4 KB\)

5. **发言者 5**（回复第 1 条）：ART:  
     
   \[图片省略\]PC290212-12200×1918 1.61 MB  
     
   PC290212.ORF.arp \(12.2 KB\)

6. **发言者 5**（回复第 1 条）：Greycard:  
     
   \[图片省略\]PC2902122048×1897 1.23 MB  
     
   PC290212.ORF.gcd \(20.4 KB\)

7. **发言者 6**（回复第 1 条）：It was hard to know how bright or dark to make my image, so I took my cue from 发言者 1 , the OP.  
     
   \[图片省略\]PC290212\_011486×1980 457 KB  
     
   PC290212.ORF.xmp \(8.6 KB\)

8. **发言者 7**（回复第 1 条）：\[图片省略\]Bavaria\_PIX2058×1462 169 KB  
     
   My take: it is still night and somewhat dark…  
     
   \( I should have rotated a tad more CCW, my bad and a bit too lazy to start over… \)

9. **发言者 8**（回复第 1 条）：\[图片省略\]PC2902121500×1246 358 KB  
     
   PC290212.orf.xmp \(18.8 KB\)  
     
   I brightened things up a bit, using spektrafilm with the simulated diffusion filter.  Spektrafilm runs well on my pc, but I have a capable cpu/gpu.

10. **发言者 9**（回复第 1 条）：\[图片省略\]PC2902121920×1465 908 KB  
     
   PC290212.ORF.xmp \(19.4 KB\)

11. **发言者 10**（回复第 1 条）：Brightened the streets at night.   :slight\_smile:  
     
   \[图片省略\]PC2902121800×2400 1.18 MB

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Best Jokes 2027  
     
   On the cusp of a new year \(happy New Year to our members in NZ &amp; Australia\!\), a new and refreshed “Best Jokes” thread for 2027.  
     
   A word about the moderation policy for the “Best Jokes” thread; As previously stated on the old thread, there is a such a diversity of ethnicity, background, and culture here, that what may well be deemed funny by some may well be seen as quite the opposite, or indeed quite offensive by others. So, barring any so-called jokes that may either breach forum rules, or that are deemed incontrovertibly unacceptable by the mods, it’s otherwise down to you the members to ultimately decide for yourselves what is or what isn’t acceptable. Therefore, any member can flag up a joke as unacceptable and there’s a high likelihood that it will be removed. This is a hifi forum first and foremost, but always remember that it also has Naim’s name to it. Thanks.

2. **发言者 2**（回复第 1 条）：Never remember where I’ve seen these so apologies if I’m reposting.  
     
   \[图片省略\]IMG\_35641024×787 126 KB  
     
   .sjb

3. **发言者 3**（回复第 1 条）：I think I asked the same question last year but any chance we could call this thread ‘Jokes’ rather than ‘Best Jokes’?

4. **发言者 1**（回复第 3 条）：I’m a born optimist…

5. **发言者 3**（回复第 4 条）：Clearly\!

6. **发言者 4**（回复第 1 条）：On behalf of the Elephant Diversity League,  can I ask members to refrain from elephantine jokes.  
     
   For example, elephants do not paint their toenails red so that they can hide in cherry trees, and in no way can you fit four elephants in a Mini \(even the BMW monstrosity\).  
     
   Thank you on behalf of elephants everywhere\!

7. **发言者 5**（回复第 6 条）：Of course you can fit elephants in a Mini, or indeed a Volkswagen. You just have to ask the Popes to leave first.

8. **发言者 6**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   Before he knows it, an hour has gone by and he suddenly remembers the man hooked up to the machine. He runs into the surgery in a panic to find that the man has removed the electrodes, climbed on the bed, and is stamping his foot and slowly clapping  
     
   “Mill-wa-a-a-llll … Mill-wa-a-a-a-lllllll …”  
     
   Another hour and he would be on the brink of being Man Utd supporter\!

9. **发言者 7**（回复第 1 条）：\[图片省略\]1000027638664×998 67.4 KB

10. **发言者 8**（引用未收录发言）：thought it might have been unused…just saying like.

11. **发言者 9**（回复第 1 条）：\[图片省略\]photo724×1086 172 KB

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Are there options, anywhere on 某社区, for the platform to show us a sentence in English, and where we must translate to Japanese?  
     
   I’d love if there was an option on 某社区, whereby it shows us a sentence or phrase in English, and we are required to type out the Japanese translation \(while understanding there could be slight variations in acceptable translations\)\).  I find that sometimes it can be too easy for us to ‘guess’ the correct Japanese word/answer in our Reviews.  But if we had to translate a phrase or sentence from English to Japanese, IMHO, that would demonstrate, more clearly, that we truly understand and have a command of the language.  
     
   Is there such an option on 某社区, that I’m just not aware of?  Tx\!

2. **发言者 2**（回复第 1 条）：I’d love for this to be a part of the daily reviews\! And then be given sentences that you can reasonably create based on your current vocabulary and grammar.

3. **发言者 3**（回复第 1 条）：yeah grading it would be the hard part. i’d write something fine and get marked wrong for picking the other particle

4. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Is there such an option on 某社区, that I’m just not aware of? Tx\!  
     
   Nope, but u can use AI for this tho. Give a prompt for giving u paragraphs of text and just translate it into Japanese \(based on your level\). That’s what I did for mastering N5 grammar.

5. **发言者 5**（回复第 1 条）：Maybe try Sapling for this. I use it regularly for checking my self-written sentences;  
     
       
         \[图片省略\]  
     
         Sapling  
       
     
       
       \[图片省略\]  
     
   Free Japanese Grammar Checker Online \| Sapling  
     
     Sapling's free, AI-powered spelling and grammar checker for Japanese. 文章校正ツール

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Web Interface on Mu-so 2, not working anymore  
     
   Hi,  
     
   Since a few weeks/months, I don’t know exactly, the web interface \[\[链接隐去\] which I’ve been using forever to control my Mu-so2 stopped working, giving this error:  
     
   “The requested url ‘\[链接隐去\] was not found.”  
     
   I’m not sure if it’s related to the latest firmware update \(4.6.0.6808\) or not.  
     
   Can you please look into this issue and fix it?  
     
   Thank you.

2. **发言者 2**（回复第 1 条）：The WebClient is no longer accessible since the latest firmware update. This applies to all the streamers, not just the mu-sos. It’s a deliberate decision, therefore you will need to manage  without it.

<!-- samples:end -->
