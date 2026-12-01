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

<!-- intake-request:intake-fbb5be6c91da435ab99875f6b515341f -->
<!-- samples:start -->

采集时间：2026-12-01 12:01:11（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：siril script files disappear  
     
   Hi there, i downloaded the new version, 1.4.5, i processed a set of shot, and everything goes well, then i restarted Siril, tried to processing a new set of shot, but the sub menù “Siril Script Files” disappear, It’s impossible to do a OSC preprocessing. Appimage version on Ubuntu 26.04

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   It’s impossible to do a OSC preprocessing  
     
   Fortunately you can process without scripts.  
     
   About your issue I need more information.  
     
   But on Ubuntu, I recommend using the PPA repositories.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[心情\] 跟自己的小孩嘔氣  
     
   感覺妳還蠻幸福的呀  
   1.老公顧家，要忍受都在外面工作不能陪伴孩子的日子。孩子也愛他  
   2.妳還很上他的心  
   3.他有提前預告不是硬來蠻幹，都提前預告了感覺得出他的期待。  
     
   看下來其實我真的覺得他沒啥問題  
   期待落空和妳在文章中那種事不關己的態度多少會讓人有點氣餒，畢竟夫妻關係和房事應  
   該是雙向的。  
     
   妳也不看看很多人妻在婚姻中最常抱怨的是什麼？  
   就是老公不顧家、小孩不親爸都黏媽媽、老公不碰她、老公外面有人、家務繁忙老公硬來  
   等等...  
   他不是完美但還不錯吧？有到需要上網發一篇要公幹他的程度嗎？  
     
   —  
     
   哎  
   您的故事讓我想到我一個朋友  
   也是長期在外面工作的  
   老婆每次他回來都會把小孩哄睡然後給他驚喜，或是有什麼戰袍和小情趣什麼蛋之類的（  
   再講下去就18禁了）。  
   夫妻關係可好的咧...  
   他也更努力在工作、更愛他的家庭、超愛他老婆。  
     
   準備一點小心意或是幫忙哄哄小孩應該不難？當然如果不願做也沒差沒有對錯，畢竟婚姻  
   和夫妻心靈關係是你自己的。  
     
   我是覺得男性這種生物真的很簡單好拿捏啦...

2. **发言者 2**（回复第 1 条）：有心沒心其實都看得出來

3. **发言者 3**（回复第 1 条）：馭夫術這麼簡單就是有一堆白癡要對著幹

4. **发言者 4**（回复第 1 条）：能靠半百肉體就抓緊的老公，不知道到底在不滿什麼

5. **发言者 5**（回复第 1 条）：老公半百了還有需求,你應該要感恩...

6. **发言者 6**（回复第 1 条）：重點男生還有先預告，女的還拿小孩當盾牌

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Let me Give You Worms ·  
     
   More/meta here \(how it was made, what it was made for\): \[链接隐去\]

2. **发言者 1**（回复第 1 条）：The app itself: \[链接隐去\]  
     
   Sorry, can't update the article right now, will be able to do it in 2-3 hours.

### 讨论 5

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

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 白髮是不是真的沒救了  
     
   最近照鏡子真的越看越焦慮，不知道是不是這陣子工作壓力太大還是熬夜熬過頭，頭頂分線  
   跟鬢角那邊突然冒出一堆白頭髮  
   以前偶爾看到一兩根還會手癢拔掉，現在根本拔不完，風一吹或是綁頭髮的時候超明顯，看  
   起來整個人都老了好幾歲，現在是請老公剪短，但長長後會翹出來  
     
   目前還沒想要染髮，因為聽身邊有在補染的朋友說，只要開始染就是一條不歸路，大概一個  
   月髮根長出來就會有明顯的色差，一直補染又怕傷頭皮跟髮質，想到就覺得很累  
     
   上網查了一堆資料，有人說是壓力型白髮還有機會變黑，也有人說毛囊退化就真的回不去了  
   。這陣子有試著早睡、多吃黑芝麻跟按摩頭皮，但感覺好像沒什麼起色，白頭髮還是照長不  
   誤  
     
   想問問大家，白髮一旦開始長出來是不是就真的沒救了？有人真的靠調整作息、吃保健食品  
   或是用養髮產品讓白髮變少或變黑過嗎？  
   我想要很有效果的，希望不要再冒出白髮了

2. **发言者 2**（回复第 1 条）：樓下會業配染髮劑/保健食品

3. **发言者 3**（回复第 1 条）：跟遺傳基因有關係吧，有人80也沒有

4. **发言者 3**（回复第 1 条）：也有不到50就滿頭白欸。放過自己

5. **发言者 4**（回复第 1 条）：有的連明星都懶得染了

6. **发言者 4**（回复第 1 条）：周星馳、五郎、周迅

7. **发言者 5**（回复第 1 条）：如果ID是你生日的話，都不惑了有白

8. **发言者 5**（回复第 1 条）：髮也不奇怪吧？真看不順眼就去挑染

9. **发言者 6**（回复第 1 条）：我二十五歲時就很多白髮了 至今沒

10. **发言者 6**（回复第 1 条）：染過

11. **发言者 7**（回复第 1 条）：就染阿,白髮越來越多，看起來真的老

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: What software and hardware are you sing for self hosted LLM rigs?  
     
   Want to buy some used server hardware and do MOE for myself at home.

2. **发言者 2**（回复第 1 条）：Americans say that the answer to tyranny is surrender.

3. **发言者 3**（回复第 1 条）：Used server-DDR4 and V100 \+ llama.cpp

4. **发言者 4**（回复第 1 条）：I got a couple of DGX Spark when they were first released, a year ago. For inference work I resort mostly on VLLM, SGLang, and DwarfStar.

5. **发言者 5**（引用未收录发言）：Some people do work Anthropic and OpenAI models refuse.

6. **发言者 6**（回复第 1 条）：Bought a 5900X with 128GB DDR4 and a single 3090, all second hand when it prices were "normal".  
   Hosting a proxmox server with different functions, one of which is a openwebui container. I'm mostly learning what i can do with my "limited" vram, but it's more than enough for my day to day tasks.

7. **发言者 7**（回复第 1 条）：My homelab is a hodgepodge of hardware; repurposed gaming rigs, apple hardware, and a few gpu-oriented machines. I want to have a single API that I consume from my actual projects across all of my hardware. I wrote my own distributed inference API. A node in this system is a lightweight wrapper around runtime installation/management and model \[链接隐去\]

8. **发言者 8**（回复第 1 条）：I got a gx10 from Asus when they came out and were at a reasonable price. I kinda regret not getting two cause the price now is absurd.

9. **发言者 9**（回复第 1 条）：hello is this website super active

10. **发言者 10**（回复第 5 条）：I use Kimi or DeepSeek for those things \(well, for cybersecurity things, I don't know what "some people" use models for\).

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们对于最近爆火的ai短剧有什么看法吗，身边有好多人在看，感觉普及程度已经和短视频差不多的感觉了\( ﾟ∀。\)

2. **发言者 1**：肥对于ai短剧的感觉就是千篇一律的ai声脸和剧情，甚至连配乐都是同一个，看多了不会感觉腻吗\( ﾟ∀。\)

3. **发言者 2**：早就腻了

4. **发言者 3**：没看，周围人都在看，我说实话感觉看着很ex不知道为什么，完全看不下去。AI生成的画面都油油的，剧本都是那种强行制造冲突很降智的剧情，真的不知道周围人怎么一直看下去的\( ﾟᯅ 。\)

5. **发言者 4**：我不看，但是家里人开外放猛猛看\(;´ヮ\`\)7光听对白就是那种ai语音大喊龙王文学，感觉挺几把无语的

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   确实，那个画面看着太亮了，像是饱和度拉满生成的，而且很塑料的感觉

7. **发言者 5**：现在我还是看ai宝宝卖萌  
     
   ai短剧最终还是得看剧本的，剧本好确实不错  
     
   现在基于网文生成，很多网文就那个质量  
     
   但确实有视频会让内容好看一些  
     
   昨天刚看了本斗罗同人文的视频  
     
   视频前段大概十几章的剧情是ai漫剧，后面就是传统的听书  
     
   写的还可以，但也就好白文的水平，但开头有漫剧演绎确实更让人想看一点  
     
   只能说ai漫剧这个东西必须和稍微有点质量的小说剧情结合才能1\+1＞2

8. **发言者 6**：点子比视觉效果要重要得多，那些ai短剧没有好点子的话开头就留不下我，依然是有好有坏，坏在批量产低质量内容，好在作者有灵感的情况下确实有意思

9. **发言者 7**：没看，周围确实有很多人在看，看到半夜两点三点的，但感觉这就没啥意义了

10. **发言者 8**：every day an apple, keeps doctor away from me  
     
   每天看红果，博士学位远离我  
     
   \( \`д´\)所以我坚决不看短剧

11. **发言者 9**：\(\`ε´ \)不看，但是我经常看爱慕杰宇宙的故事

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：antigravity 额度不够用，买多个账号切换官方登录使用，不是反代或者多账号那种，会封主账号吗？

2. **发言者 2**：三个以问题不到，超过三个有可能。

3. **发言者 1**：发言者 2 那还是得小心哦

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：MuSo Gen 1 and Spotify  
     
   My Gen 1 MuSo is no longer supported by Spotify Connect.  Anything I can do?  
     
   If anyone can suggest anything I’d be grateful but I fear it’s out of support…  
     
   Thanks  
     
   Andrew  
     
   \[图片省略\]10000091921008×2244 294 KB

2. **发言者 2**（回复第 1 条）：I have the same issue. It’s a nuisance. I use Bluetooth or AirPlay to connect Spotify on my iPad to the muso. That still works but it’s not quite as seamless as it used to be with connect.

3. **发言者 3**（回复第 1 条）：From the the description on here of the enormous lengths Naim had to go to in order to enable the 1st Gen products to work with Naim’s new in-house radio service \(following too many Vtuner outages\) I can’t imagine such a thing would be at all easy.   However, I’m no expert here, so maybe 发言者 4 would be able to address this question for you.

4. **发言者 4**（回复第 1 条）：Hi all.  
     
   We have communications with Spotify on this subject.   On one side everything has to come to an end at some point, but it seems that their current logic to decide if a unit can do Spotify or not is quite confusing.  
     
   Once we have a firm answer from Spotify, and hopefully negotiate some longer support life out of them we’ll post back.  
     
   Regards  
     
   Steve

5. **发言者 5**（回复第 1 条）：\[图片省略\]qb1320×2868 197 KB  
     
   I have the same

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Goddess Within  
     
   Back in May 2026 I did an online workshop taught by Rafefer Hadar. I didn’t have the time or supplies to actually do the project. Fast forward to today: I had both time and loads of floral napkins.  
     
   Here is my version of The Inner Goddess: acrylic paint, stamps, bubble wrap, paper napkins, magazine image, sharpies, colored pencils and paint pens.  
     
   \[图片省略\]10000099281920×2560 1.14 MB

2. **发言者 2**（回复第 1 条）：Ooo. She’s quite striking\!

3. **发言者 3**（回复第 1 条）：That is stunning and such a beautiful interpretation of the class\!

4. **发言者 4**（回复第 1 条）：Ooo beautiful\!\!

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[某参与者\], a one time prolific poster here, is now just \[某参与者\]  
     
   I've been looking at one of my recent threads and have just noticed that \[某参与者\], a one time prolific poster here, is now just \[某参与者\]&lt;random number&gt;.  
     
   I have no real idea but I guess this was a personal decision because, unusually, the profile is hidden but maybe that was always so for him. Anyway, incase he is still looking in I'd like acknowledge the wealth of knowledge and  experience he brought to the forum especially focussed on hardware and his ability to deliver accepted solutions concluding large numbers of threads.  
     
   Well, it is coming to the time of year when the forum statistics appear and the horrific amount of time spent here becomes visible to the participants. I can't help feeling that some people may take that as the necessary impulse to kick the habit. Of course, I don't know if that is a factor here. Just saying.

2. **发言者 2**（回复第 1 条）：Peace be to \[某参与者\], also anonymized. \(noted earlier\)

3. **发言者 3**（回复第 2 条）：Hm ... I'd really like to know why people are leaving and more so where they go to. It's not only here. Due to EU regulations  other forums  even closed their doors completly \(\[链接隐去\] \[链接隐去\] ...\)

4. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   Due to EU regulations  
     
   which regulations ?

5. **发言者 3**（回复第 4 条）：Sorry, the threads are not readable any more. IIRC its' the killer combination of DSA / Regulation 2021/784 / EU Copyright Directive Art. 17 - and as both are located in Germany it's especially "funny" to get "Abmahnungen". Art. 17 was definitly the cause why roboternetz was nt handed over to a new owner but closed its doors.

6. **发言者 5**（回复第 1 条）：I too would like to thank \[某参与者\] for his many contributions, and express the hope that he will return, or at least continue to post under the anon name.  
     
   But this is all very mysterious.  Why would someone want to anonymize his account after being here for years?  What happens to his past posts? Do they continue to show up under the old name, or the new name, or not at all?

7. **发言者 6**（回复第 1 条）：Oops, didn't realize it was a secret. Anonymous means you can't publicly associate the anonymous handle with an actual person. There's nothing stopping you from figuring it out and making a note. My error.

8. **发言者 6**（引用未收录发言）：Sorry, skipped right over that.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mitsuba – Dragon Ball-inspired Original Character  
     
   Hi everyone\!  
     
   Here’s my finished 3D model of Mitsuba, an original female Saiyan-style warrior inspired by the Dragon Ball universe.  
     
   She has a strong, muscular build, spiky black hair, gold hoop earrings, a green scouter, black and gold battle armor with white trim, a brown tail wrapped around her waist as a belt, white gloves, thigh straps, a knee guard and white boots.  
     
   The character was modeled, textured and rigged in Blender 4.2.3, using Rigify Legacy. The rig does not include facial bones. The model uses a toon shader with an outline.  
     
   I’m also including the clay and wireframe views for anyone interested in the topology, a hair process image, and a comparison with another character of mine \(Tomyris\).  
     
   This was a personal project, not a commission.  
     
   Thanks for checking out my work\! I’m open to feedback and hope you like it\!  
     
   \[图片省略\]Fasha\_011920×1080 1.57 MB  
     
   \[图片省略\]Fasha\_071920×1080 1.41 MB  
     
   \[图片省略\]Fasha\_061920×1080 1.25 MB  
     
   \[图片省略\]Fasha\_051920×1080 1.26 MB  
     
   \[图片省略\]Fasha\_041920×1080 1.48 MB  
     
   \[图片省略\]Fasha\_031920×1080 2.15 MB  
     
   \[图片省略\]Fasha\_021920×1080 1.68 MB

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Reboot serveur ou pas?  
     
   Discuss  
   Bonsoir à tous,  
     
   Je me pose une question : suite à un mise à jour sur Debian on doit redémarrer pour utiliser le nouveau noyau, mais quand je fais  les mises à jour sur Yunohost je ne redémarre jamais le serveur : faut-il le redémarrer comme mon poste de travail ?

2. **发言者 2**（回复第 1 条）：Bonsoir,  
     
   effectivement certaines mise à jour de paquets debian nécessitent un redémarrage système pour être appliquées \(par ex. noyau, systemd, glibc, les microcodes, …\). Pour le savoir en ssh il y a le paquet needrestartqui peut donner de l’info.  
     
   Au dela de ca les paquets yunohost ne le nécessitent pas, tout comme les applications packagées.

3. **发言者 1**（回复第 1 条）：Ah merci pour la commande que je ne connaissais pas, par contre effectivement il faudra que je redémarre le serveur donc…

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you sell stuff?  
     
   When it comes to selling stuff, the first place that people might think of here in Slovakia or Czechia is a site called Bazoš, where I used to sell things that still hold some value.  
     
   Since I didn’t get much luck selling there, especially camera gear, I prefer to sell or trade-in on a site like MPB, since they cover the shipping costs. The money I get is much lower, but it’s also a lot easier, almost guaranteed sell. I’ve had stuff sitting on Bazoš for months with barely anyone contacting me. The few people that did were usually not seriously interested.  
     
   However, I’ve also got some gaming merchandise that I no longer want \(it’s taking up space too\) and I’m doubting that anyone would be interested in it on Bazoš \(the game is barely known here AFAIK\), so I was thinking about putting it on Ebay to get a decent reach. Does anyone have experience with it? What other site would you recommend me trying?

2. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   But I usually buy on 某社区 Marketplace  
     
   Yeah, that could work for most things, but in this specific case I’d be afraid there’s no market for it, as I used to struggle selling even common camera gear or computers and such. I guess I’ll try Ebay and if it doesn’t work, then I could try local sites too

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 婚後買房地點選擇  
     
   我建議直接把地點打出來，  
   因為除了以上考量， 其他重要的是  
   生活機能，托嬰，未來學區等等  
   還要長遠升值的空間。  
   如果單純AB考量， 我會選擇A  
   通勤上班真的太累了，  
   既然老公之後會調任，  
   那調A地或調B地不就沒差  
   至於公婆後援， 他們自己會想辦法來幫忙， 說不定直接買你們隔壁

2. **发言者 2**（回复第 1 条）：我覺得學區最重要 現在小孩素質差異極大 包含父母

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Roc version 0.1.0, eight years in the making

2. **发言者 2**（回复第 1 条）：Could I interest you in some interactive syntax highlighting for the code examples on your website?  
   I would be happy to write a Roc parser in BABLR, which is like tree-sitter if tree-sitter was designed from the ground up for the web \(comment moved from HN since the thread here is yours\)  
     
   \[链接隐去\]

3. **发言者 3**（回复第 2 条）：As far as I can see there is already interactive syntax highlighting in the code example? The colours change when I edit the code

4. **发言者 4**（回复第 1 条）：that's an attractive set of features\! i'll have to sit down and learn roc some time soon

5. **发言者 5**（回复第 4 条）：Perfect timing for AoC. I see you 发言者 1.

6. **发言者 6**（回复第 1 条）：Congratulations for the effort and perseverance\! I once started my own programming language. I endured for two months 😂

7. **发言者 1**（回复第 5 条）：haha I was hoping to get it out the door last week, but ended up needing the Thanksgiving weekend to finish the announcement post\!  
     
   If anyone wants to try Roc for Advent of Code, there's a thread going on Roc Zulip with beginner advice:  
     
   \[链接隐去\]

8. **发言者 7**（回复第 1 条）：Is this a semantic version number \(e.g. semver where this is still a 0.x release, and comes with zero backward compatibility promises\), or just "1.0 looks scary, even though it's just numbers and as the first real release this is absolutely 1.0"? =D

9. **发言者 8**（回复第 1 条）：This looks awesome, the language seems to have come a long way since the time that I first heard about it. I think I’ll be giving this a spin soon\!

10. **发言者 9**（回复第 8 条）：From the post:  
   &gt; Roc hasn't achieved all of its goals yet \(version 0.1 is not 1.0\!\) but as you'll see, 0.1.0 has a lot.

11. **发言者 10**（回复第 6 条）：I'd be interested in hearing what 发言者 1 did do and focus on when starting the community around the language. Seems very successful in getting fellow compiler writers on board :\)

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本行第一餐就卡關  
     
   本來預計吃牛排，結果滿坑滿谷的人  
   如示意圖：  
   \[链接隐去\]  
   \[图片省略\]  
   各位姊妹們會繼續等嗎？  
   我後來吃別家了QQ

2. **发言者 2**（回复第 1 条）：去日本吃牛排幹嘛 台美都不輸阿@@

3. **发言者 2**（回复第 1 条）：日本要吃燒肉 拉麵 壽司

4. **发言者 2**（回复第 1 条）：因為你沒錢吃正統懷石 就pass

5. **发言者 3**（回复第 1 条）：日本吃餐廳好累,座位小小都擠一起

6. **发言者 4**（回复第 1 条）：牛排只要牛肉好 根本…

7. **发言者 5**（回复第 1 条）：去吃拉麵或大阪燒

8. **发言者 6**（回复第 1 条）：這家在沖繩很有名嗎？好像去過

9. **发言者 7**（回复第 1 条）：去吃過,感覺一般不會回訪

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How do you approach testing AI-powered features in applications?  
     
   Two of our e-commerce clients are adding AI search. One sells supplements, the other sells lingerie and sex toys. Both are established brands.What I need to check:- it understands what the shopper means, not just keywords  
   - it only recommends the client's own products  
   - it follows the system prompt rules  
   - no health claims on supplements, and no adult weird results \(gender complications and what not\) - do not want this to turn into social media outrage/memes for them.My Current plan is :  a few shopper profiles, a set of queries for each, run them and check the results against what we expect. Not sure that's enough.- Do you use a tool for this, or build your own?  
   - How do you decide if a result is good or bad? I am planning on running separate AI models against it,  
   - How would evals look like for this?  
   - If you use another AI to check results, how do you keep token costs down? \(playing with limited budget\)  
   - How you would automate something like this?  
   - What do you still check by hand?Anything from real projects helps, even if it's messy.

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verifying Pennsylvania Borough Administrative Boundary  
     
   Hello. While browsing OSM with a local resident, he noted that the administrative boundary for the borough of Media, PA was incorrect. I’m curious if someone could check if this – and possibly other – PA borough boundaries are correct on OSM and, if not, advise how they could be corrected?  
     
   The specific OSM feature we were viewing is Relation: Media \(187632\). According to the metadata, the source of this boundary was the TIGER/Line® 2008 Place Shapefiles.  
     
   Below are the 2023 Delaware County Municipal Boundaries data from the Delaware County Planning Department. Note the descrepancy in the borough of Media boundary.  
     
   \[链接隐去\]  
     
   See also PennDOT open data \(2025\):  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   Pennsylvania Municipality Boundary  
     
     Municipality boundaries for the Commonwealth of Pennsylvania.  
     
       
     
       
         
         
       
     
       
     
   Thanks for any help, and glad to be a new member of the OSM community.

2. **发言者 2**（回复第 1 条）：I’ve moved this from “Help” to the “United States” category - hope that is OK.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我梦见朋友背着我用我的饼在岛上发串，用了很多黄豆。我在中医刷到完全没印象发过的串，点进去一看全是骂我的。  
     
   最栩栩如生的噩梦\(\(\(　ﾟдﾟ\)\)\)

2. **发言者 2**：发言者 1怎么又是你 \(　^ω^\)/̵͇̿̿/’̿’̿ ̿ ̿̿ ̿̿ ̿̿＜\(砰\!\)

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   饶我一命\( ;ﾟдﾟ\)

4. **发言者 1**：甚至梦里还附上了我在鸽版的串号，导致我写的小说下面也全是骂的\( ;´д\`\)

5. **发言者 3**：是你啊Pvb,之前发了什么忘记了？   
     
   \(　^ω^\)⊂彡☆\)\)д\`\)

6. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   \(ﾉ\#\)\`д´\)σ错打好肥了

7. **发言者 1**：在梦里我一开始以为是自己失忆了，然后以为是红名陷害我。最后才破案，是因为我把手机给朋友看我在鸽版发的串，他把观后感直接发出去了。我还没来得及解释就醒了\( ´\_ゝ\`\)

8. **发言者 4**：快来啊，那个天天刷黄豆的Pvb又发串了\(　ﾟ 3ﾟ\)

9. **发言者 5**：滚啊傻逼，装你妈呢，真当自己是某社区名人了是吧\(\|\|\|^ヮ^\)

10. **发言者 6**：有点太恐怖了\( ;ﾟдﾟ\)

11. **发言者 7**：以为用这种借口就能把被黄豆恶心到的肥哥们搪塞过去吗\( ﾟ∀。\)  
     
   pvb呀pvb，和你的饼干说再见吧\(\`ヮ´ \)

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：果然 3400 点抄底了，哈哈，有没有胆子大的朋友抄底了？  
    ⚠️这周抽键盘迈从 Ace 68 V2   
    ⚠️回帖即可参与抽奖！  
    ⚠️大笑脸开户，股票基金 etf 最低费率，etf 低至“万 0.5 免五”，欢迎来开！  
    ⚠️大笑脸开户推荐：  
   YH 证券：ETF 万 0.5 免 5 \[etf 费率最低，打新，纳指，宽基，逆回购 1 折，新手必备\]  
   GTHT ： ETF 万 0.5 免 5 \[etf 费率低，头部券商\]  
   GD 证券： 万 1 免 5 \[低门槛股票 etf 双免 5,龙头券商\]  
   DB 证券： 万 0.641 免 5 \[国企券商，股票 etf 费率都很低\]  
   GX 证券： 万 0.851 免 5 \[头部龙头券商，综合费率也很低\]  
     
    ⚠️大笑脸联系方式和最新券商表格清单，随时更新 \[链接隐去\]  
   备用链接 \[链接隐去\]  
   备用联系方式 Z2FveWEyNTAw  
   ZHhnODg0NA==

2. **发言者 2**：来了来了，支持支持

3. **发言者 3**：分子

4. **发言者 4**：我来

5. **发言者 5**：分子

6. **发言者 1**：上一期恭喜 某参与者 中奖，加我领取下

7. **发言者 1**：目前中奖率为 80%左右，欢迎大家参与

8. **发言者 6**：抽我抽我～～

9. **发言者 7**：来了来了，支持支持

10. **发言者 8**：支持滋磁

11. **发言者 9**：支持一波~

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do I block or mute someone?  
     
   I’ve looked at the FAQ’s and can’t find anything

2. **发言者 2**（回复第 1 条）：\[图片省略\]IMG\_00941206×2622 201 KB  
     
   Shhhhh…:shushing\_face:

3. **发言者 3**（回复第 1 条）：Very useful tool\!:smiling\_face\_with\_sunglasses:

4. **发言者 4**（回复第 1 条）：It’s only an opinion, why block someone?  
     
   Martin

5. **发言者 5**（回复第 4 条）：\[图片省略\] 发言者 4:  
     
   It’s only an opinion, why block someone?  
     
   Martin  
     
   So you don’t have to put up with my rubbish Best Jokes ??

6. **发言者 6**（回复第 5 条）：Don’t be so harsh on yourself, some of them are quite good :grinning\_face:

7. **发言者 1**（回复第 4 条）：Because they annoy the crap out of me

8. **发言者 7**（回复第 7 条）：I hope it’s not me\!\! Back in the day I had a few people blocked, but nowadays I block nobody. I do find a couple of people’s posts very irritating but my dubious logic is that if I read their posts and continue to find them irritating, then I wasn’t being unreasonable in considering them to be irritating in the first place.

9. **发言者 8**（回复第 7 条）：You should join a Forum where discussing politics is allowed.  Then you may find that there is little to annoy you on here.

10. **发言者 9**（回复第 7 条）：If you block them, you might need to use other laxatives\!

11. **发言者 10**（回复第 1 条）：unfortunately if you block someone you can still see that they’ve posted to the thread, it’s just tucked away and sometimes I find it hard to resist having a quick peak, it would much be better if they were completely invisible

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Another bargain skirt\!  
     
   This the third skirt from my Kohl’s bargain oversized dress haul. I did manage to add the first pocket in the most inconvenient way, but recovered on the second pocket.  
     
   I added a faux front button placket, pockets, and wooden buttons. I think it’s my favorite. All three cost me less than $30.  
     
   \[图片省略\]10e46452-f035-4ed3-8104-5d771b559b79-1\_all\_22971316×1921 376 KB  
     
   \[图片省略\]364960×1707 482 KB  
     
   \[图片省略\]3651920×1080 940 KB

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Enable ALSA sequencer \(CONFIG\_SND\_SEQUENCER\) as a module in UNO Q kernels  
     
   The UNO Q kernels \(7.0.0-g122c2c22d838, and also 7.0.14-arduino1\+ and 7.2.11-arduino1\+ from the apt repo\) are built with \# CONFIG\_SND\_SEQUENCER is not set. As a result, /dev/snd/seq does not exist, and standard Linux MIDI software cannot run: midir, python-rtmidi, PortMidi \(pygame.midi\), and applications built on them such as Neothesia, fail at startup. USB MIDI keyboards are only reachable through raw MIDI.  
     
   This seems at odds with the UNO Q music push \(DIY Synth bundle, blog post of 9 Nov 2026\): makers who connect a MIDI keyboard or route MIDI between apps hit this immediately.  
     
   Request: build the sequencer as modules, as Debian and most distributions do:  
     
   CONFIG\_SND\_SEQUENCER=m, CONFIG\_SND\_SEQ\_DUMMY=m, CONFIG\_SND\_SEQ\_MIDI=m \(and CONFIG\_SND\_SEQ\_VIRMIDI=m if possible\).  
     
   As modules, they cost nothing unless loaded.  
     
   Thanks for the board, it otherwise handles a falling-notes piano trainer very well \(60 fps, ~18 ms key-to-sound latency over USB audio\).

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Some environment experiments  
     
   Some recent environment work I have been doing.  
     
   Experimenting with different techniques.  
     
   \[图片省略\]Untitled21920×1080 2.97 MB  
     
   \[图片省略\]Hallway\_I1920×1080 3.03 MB  
     
   \[图片省略\]Iceberg1920×1080 2.84 MB  
     
   \[图片省略\]Forest\_II1920×1080 3.29 MB  
     
   Little animation.

2. **发言者 2**（回复第 1 条）：amazing work \!

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Installations of Huginn fail on VPS  
     
   What app is this about, and its version: huginn 2026.02.20~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   Hello\!\! I am having my installations of huginn fail on  a VPS. I have the cheapest hostinger tier\* and Huginn was the first thing I tried to put on yunohost after setting it up, so I’m pretty out of my depth on what to do next, hoping I just missed something obvious:crossed\_fingers:. Thanks\!\!  
     
   \(I looked around on here and on a web search and found some possible issues with ARM machines for huginn in general and installation problems for two character long admin names, so I will add that my username is over 3 characters, but it is an ARM machine, I think?\)  
     
   \*4 GB RAM  
     
   50 GB NVMe disk space  
     
   4 TB bandwidth  
     
   Share relevant logs or error messages  
   it says i cannot post links because i am new sorry\!\! it is at /raw/horunabupe idk. i can edit this to put it here if thats allowed

2. **发言者 1**（引用未收录发言）：thank you for responding\! does this mean once they do something i can install it and i just need to hold my horses?

3. **发言者 2**（回复第 1 条）：Yes, we’re run by volunteers and I don’t have push access in that repo.  
     
   If you want to deploy it asap then I’d make your own local copy for testing until the change gets merged. Just make sure the test have passed before doing so.

4. **发言者 1**（回复第 3 条）：oh that is fine\!\! sorry i did not mean to rush you, i just wanted to be sure i knew what you meant. thank you for the help :saluting\_face:

5. **发言者 2**（回复第 1 条）：The change was added. Try it out.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Metadata - adding a tag  
     
   I would like to add in the image information window in the lighttable a “file size” tag pertaining to Megabytes.  
     
   Is there an easy way to do that?

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   But, which file size should be reported?  
     
   Ah, you’re right of course.  
     
   I was thinking RAW file size because I have many different cameras and made an assumption. But, you know what they say about assumptions…

3. **发言者 3**（回复第 1 条）：A simple Lua script could certainly do that.

4. **发言者 1**（回复第 3 条）：That would be nice.  
     
   After doing a raw denoise, I would like to see the file size of the DNG that was created without having to go to file explorer, for example. I would normally go to “image information” to see that.

5. **发言者 4**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   But, you know what they say about assumptions…  
     
   Not sure I like the u part in that :stuck\_out\_tongue:

6. **发言者 1**（引用未收录发言）：\[图片省略\] 发言者 5:  
     
   Therefore, after exporting, clicking down in the log displays the data.  
     
   Does this Lua only work for exported files? I was hoping for a way to see the file size within darktable.

7. **发言者 5**（回复第 6 条）：I know it’s not exactly what you want, but maybe it will give you some inspiration…  
     
   I don’t create denoise raw files.

8. **发言者 1**（回复第 7 条）：\[图片省略\] 发言者 5:  
     
   I don’t create denoise raw files.  
     
   Are you using “denoise profiled” or perhaps another darktable module?

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Initial Assessment of Anthropic’s Findings on Lattice Cryptography

2. **发言者 2**（回复第 1 条）：I would take the \*vaunted\* "Cryptograhic Incident Review Group" if this wasn't their first ever statement.

3. **发言者 3**（回复第 2 条）：Hm? I'll admit I don't really understand your comment, but there definitely are some recognizable names in the CIRG members list. This is a new organization, but the members are already well recognized.  
     
   Granted, I'm yet to see any confirmation that the list is actually real \(anyone can set up a site with a list of names, after all\) - but, at this point, I'd be pretty surprised if it wasn't.

4. **发言者 4**（回复第 1 条）：Meta: I get that a lot of 某社区 users are against LLM coding, but I really wish there was a good site to discuss what’s going on. Like was this real? Did it matter? I don’t want to have to turn to HN to figure that out because I don’t think that’s as good of a community.

5. **发言者 5**（回复第 1 条）：Sounds like a nothingburger?

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Dx Code – Fastest IDE\+ADE\+Browser. Built on Top of Zed Code Editor  
     
   Instead of switching between ~  
   ADE's like: Chatgpt/Claude-Code/T3code  
   Code editors like: Cursor/Vscode  
   Browser's like: Zen/ChromeUse Dx Code a 3 in solution for your creativity all in one place fastest and most efficient possible - Does all of the jobs all those apps while being smaller and more efficient then even one of them

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我如何吃饭：  
     
   ＞打开外卖盒子  
     
   ＞对着被装进塑料袋后再塞进外卖餐盒的食物发怒三分钟  
     
   ＞吃饭

2. **发言者 2**：在餐盒里面放塑料袋吗，有点奇异\( ﾟ∀。\)

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   搞不懂商家在想什么\( ´ー\`\)要说是汤汤水水的面条什么的这么干也就罢了，可我点的是米饭啊\( ´ー\`\)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我看有 10U 帮过学生认证的。这种稳吗，后面会被清退吗？  
   ---  
   可恶黑五没薅到，感觉好亏

2. **发言者 2**：之前只要 6 块钱

3. **发言者 3**：对，之前不到 6 员，现在普遍 30 甚至四五十，建议别买了，奸商涨价。

4. **发言者 4**：金额不多的话试试无妨。 我之某社区机器人几块钱弄的学生认证活了两个礼拜。去年免费弄的活了一年。最后买了 99 的 PRO

5. **发言者 1**：谢谢大噶～

6. **发言者 5**：话说国内的学生或者学信网证明能认证 google 的学生认证吗?

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Naim app  
     
   So, I’ve just bought an Alexa tablet 8 with the intention of using it as a remote when streaming to my Superuniti. I can do this with my iPhone but wanted a bigger screen. Downloaded the Naim app from google play store, absolutely dreadful. When selecting a source, I can’t go back to select another artist or track. The same applies with internet radio. The only way to select another artist or track is by carrying out an app reset. Is this an android issue? As there is no back button. The software has always been a bit iffy but this is terrible, Naim has had years to perfect this… unsuccessfully. Anyone else struggling with this? App on iPad and iphone is fine, just wanted a smaller option

2. **发言者 1**（回复第 1 条）：Looks like I may have spoke too soon, google suggests navigating in android can be changed in settings. We shall see.

3. **发言者 2**（回复第 1 条）：Well, for better or for worse, at least the Naim App is available for Android.  The n-Serve App never was\!

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   just wanted a smaller option  
     
   iPad mini?  
     
   Roger

5. **发言者 1**（回复第 4 条）：Black Friday £99 vs Apple £699. Bit of a stretch for a remote. Further googling tells me swiping left and right takes you a page back and forward. So checked, and that works. Didn’t know that as I’m not in the android system.

6. **发言者 2**（回复第 1 条）：You might be able to pick up a used iphone 6-8 for peanuts and use it just as a remote\(?\)

7. **发言者 1**（回复第 6 条）：Have been using iPhone but txt a bit small.

8. **发言者 4**（回复第 1 条）：发言者 1  
     
   How’s the new Alexa 8 otherwise?  
     
   Display?  
     
   Apps?  
     
   Speed?  
     
   Colours?  
     
   I’m thinking of doing the same

9. **发言者 4**（引用未收录发言）：I intend to use it only for tidal connect

10. **发言者 1**（引用未收录发言）：That £114 is the 128gb version with adverts, which only pop up on startup. If you don’t like the ads it’s another £20 but even then you can pay that to remove ads later on if it’s an issue

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Future of Arduino IDE  
     
   Update : - I have installed the latest ARDUINO IDE appropriate for my laptop and everything has gone smoothly so far although I haven’t had the time to do much, so thanks for all the comments that put me back on track, it was a great help.  
     
   Having just purchased a new MacBook Air I realise I have concerns about the future of the Arduino IDE particularly with regards an app suitable to use on my new laptop.  
     
   When I opened the migrated IDE 2.3.8 I immediately get a message box pop up as follows,  
     
   \[图片省略\]Screenshot 2026-11-29 at 09.36.30528×632 92.3 KB  
     
   So, what does this actually mean and what happens at macOS 28 if I want to continue using the IDE.  
     
   Can someone please enlighten me about using Arduino IDE on a MacBook with M5 Apple Silicon

2. **发言者 2**（回复第 1 条）：Your topic has been moved to the IDE 2.x category of the forum

3. **发言者 3**（回复第 1 条）：try arduino cloud it uses a browser and an agent on the desktop

4. **发言者 1**（回复第 3 条）：Is it free to use, the last time I visited it looked very limited but maybe I was looking at the wrong thing. Have you got a link to this cloud based offering.

5. **发言者 1**（引用未收录发言）：Thanks for this, it’s going to be a great help.:\+1:

6. **发言者 4**（回复第 1 条）：You downloaded the wrong app. Here is what the correct Apple Silicone version looks like.  
     
   \[图片省略\]Screenshot 2026-11-29 at 12.27.231254×754 57.4 KB  
     
   \[图片省略\]Screenshot 2026-11-29 at 12.22.16750×488 62 KB

7. **发言者 4**（引用未收录发言）：It would be nice if someone posted a list of what gets converted to silicone and what doesn't. Of course, also listing which boards are affected would be wise.

8. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   It isn't "all", but at 1257 platforms it is pretty extensive.  
     
   Not so extensive to have Teensy, as nearly as I can tell from a quick text search.  Admittedly Teensy isn't as huge as ESP32 or Raspberry Pi Pico, so it is among the better known and longest running boards.

9. **发言者 6**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   I wouldn't forget to include the amazing Teensy boards platform\!  
     
   Teensy teensy avr  
     
   What about Non-avr Teensys?  
     
   \(although, those have the same json board definition file, right?\)

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bone position for Legs that modelled too straight  
     
   Hi yall, i have this issue and really don’t know how to approach this the correct way  
     
   \[图片省略\]image1046×698 152 KB  
     
   usually some model is often easier to position the IK bone at an angle but with this model, which i found online is “difficult” to position the IK bone because the thigh and the leg modelled in a way that i can’t pin point exactly where should i place the upper leg and the lower leg bones so it could bend a little, i could move the upper bone back but it will mess up the rotation of the upper leg since the point of rotation now far back to the butt, so what is your best way or method to deal with this issue  
     
   thanks in advance \!  
     
   p/s: im using auto rig pro to rig this model

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Glance: where is the glance.yml file?  
     
   What app is this about, and its version: Glance, 0.8.8~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   I need to edit the glance.yml file from terminal, but I can’t find it. There is only one file \(“glance”\) inside /var/www/glance  
     
   Where can I find the yml directory?  
     
   Thanks  
     
   Share relevant logs or error messages  
   This happens if I run that only file:  
     
   ./glance  
     
   parsing config: reading glance.yml: open glance.yml: no such file or directory

2. **发言者 2**（回复第 1 条）：it should be  
     
   /home/\[链接隐去\]

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   /home/\[链接隐去\]  
     
   It definitely is\! Thank you, my memory was totally black\!

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[Photoflare\] \[v1.7.6\] released\!  
     
   This release focuses on introducing a new Italian translation, bug fixes and stability improvements following the major v1.7.0 update and v1.7.5 support release.  
     
   Release announcement:  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   Photoflare v1.7.6 released\! – Photoflare  
     
       
     
       
         
         
       
     
       
     
   Full release notes:  
     
       
         \[图片省略\]  
     
         GitHub  
       
     
       
       \[图片省略\]  
     
   Release v1.7.6 · PhotoFlare/photoflare  
     
     ✨ New &amp; Improved  
     
   New application icon across Windows, macOS, Linux, Snap and Flatpak, including a macOS app icon and scalable/512px icons for Linux.  
   Italian translation added \(thanks \[某参与者\]  
     
       
     
       
         
         
       
     
       
     
   As always, if you run into any issues please report them on Github.  
     
   Thanks to everyone who reported bugs and helped test\!

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz Staffel 14  
     
   Moin,  
     
   der Dezember steht ganz in Sachen vom Nerd Quiz.  
     
   Am Mittwoch, den 02.12.26, kommt die erste Folge der neuen Staffel. Zugleich erscheint im Dezember außerdem die Nerd Quiz App, worüber im kommenden Almost Daily geredet wird.  
     
   \[图片省略\]Screenshot 2026-11-29 212136786×658 206 KB

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：My website is now its own social media account

2. **发言者 2**（回复第 1 条）：Great to see. I wish I had half the traction that 发言者 1 gets with fedify. :\)  
     
   There's some issues with it though. The actor's inbox returns 404 on fetch and doesn't seem to return ActivityPub compatible responses on received activities.

3. **发言者 3**（回复第 1 条）：That’s great. I wish I could do that but I prefer to keep my website entirely static.

4. **发言者 3**（引用未收录发言）：This is fascinating.  
     
   If I understand you correctly, it would be a matter of updating a JSON the same way I update my atom.xml right now. And this would make a lot of sense\!  
     
   I have a lot of technical questions, I would be curious to see a working example.

5. **发言者 4**（回复第 3 条）：you can absolutely do that with atproto, see \[链接隐去\] for example.  
     
   \[链接隐去\] similarly, is a tangled git server \(which internally behaves like an atproto PDS\!\) that is statically generated and served with nginx.

6. **发言者 5**（回复第 1 条）：I cannot understand the intersection of people who:  
     
   a\) want to self-host and use decentralized systems further than what most people would and,  
   b\) publish blog posts that are entirely LLM-generated.

7. **发言者 6**（引用未收录发言）：It also gives a kind of broken experience to the other users of mastodon though.

8. **发言者 7**（回复第 1 条）：I've tried a lot of different setups for my site over the years. Eventually I decided to go all in on Nostr. My blog, my tools, and every social interaction now live there. The community is small, but I believe in where it's headed, and I think it's worth being part of.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mens Mittens  
     
   Many thanks for all the replies re my problem - found the perfect pattern with your help.  
     
   Regards Jean 13

2. **发言者 2**（回复第 1 条）：Excellent\! Enjoy knitting the mittens and please let us see  a photo when you finish.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 意外發現這期發票中獎  
     
   原本這期雲端獎還沒開的時候  
   在看一般獎都是全貢辜  
   結果今天看信箱才發現自己這期中了1000  
   感覺比之前發票中獎還要爽上好幾倍，喜上加喜\+\+

2. **发言者 2**（回复第 1 条）：大放送 自己人限定

3. **发言者 3**（回复第 1 条）：我中700元，沒中的真的是天選之人

4. **发言者 3**（回复第 1 条）：我認識的人還沒聽說有人這期沒中

5. **发言者 4**（回复第 1 条）：中了2張200的

6. **发言者 3**（回复第 1 条）：正常最少有一張200元

7. **发言者 5**（回复第 1 条）：紙本都還沒對

8. **发言者 6**（回复第 1 条）：我有一次也是一開始看沒中

9. **发言者 6**（回复第 1 条）：隔一天去看發現有中雲端獎

10. **发言者 6**（回复第 1 条）：明明很多人沒中還在說正常有200

11. **发言者 7**（回复第 1 条）：沒中獎是天選之人?中獎率多少???\!\!

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区  
     
   What is actually the best Notion alternative right now?

2. **发言者 2**（回复第 1 条）：I would love to say Confluence because I am a long-time user, but "the best" might not be the case :/   
   However, with the free tier for up to 10 users, it has served me well for years.

3. **发言者 3**（回复第 1 条）：It's based on what you're using Notion for. But I'd recommend Outline, Confluence, and Asana

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Zebra Amsterdam Centraal  
     
   Gaat lekker daar video dumpert  
     
   Staan er wel verkeersborden?  
     
   L2  
     
   \[图片省略\]  
     
   Politie blijft daar schrijven.  
     
   Panoramax  
     
   \[图片省略\]afbeelding1714×724 145 KB  
     
   Mapillary  
     
   \[图片省略\]afbeelding1536×841 189 KB  
     
   \[图片省略\]afbeelding1493×685 166 KB  
     
   Van de noordkant G11 en dan zone G7 en L2?  
     
   \[图片省略\]afbeelding1199×833 186 KB

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ﾟ∀。\)早上起来眼睑莫名其妙肿了一只

2. **发言者 2**：你被魅魔拳击手打了

3. **发言者 3**：麦粒肿？

4. **发言者 4**：三眼皮？

5. **发言者 5**：被四次元扶她魅魔眼交了

6. **发言者 6**：我干的\(\`ゥ´ \)

7. **发言者 7**：昨天晚上第二人格偷偷去搏击俱乐部了吧\(\`ヮ´ \)

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看了差不多 15 集吧， 感觉好一般。  
   是我老了吗？  
       
       
       
   最近只有一部 正相反的你和我 可以 9 分的，其它的都一般。      
     
   《机甲拳击》，《冰之城墙》， 《葬送的芙莉莲》  这都是最近看的，感觉一般。。

2. **发言者 2**：路过，本人纯纯现充，我觉得我看动漫最大的难点在于我没有办法理解他们的世界观。。。看不懂，我只能看点基于现实世界观的东西，感觉，但是看大家看动漫的还蛮多的，又想了解，自己看又看不下去

3. **发言者 1**：发言者 2 可能短剧看多了吧。。 有时间的话，可以看下 进击的巨人

4. **发言者 3**：看了几次都没看下去

5. **发言者 4**：你要知道，这几年，并没有神作了。都喊不了 1，2 个

6. **发言者 5**：电波这种东西很难说。。不过话说回来，随着年龄增长，好看的番是越来越少。不知道是日常业界要完，还是心态变化。。

7. **发言者 6**：芙莉莲这番感觉就是很两极化，跟不同的人生经历是有关系的

8. **发言者 7**：芙莉连就是生活日常番，节奏慢，打斗比较少，更偏向刻画细腻情感。最新的一季我还没怎么看，也是给我看一半睡着了哈哈  
   我也推荐一个，之前看的一个 致不灭的你，前两季不错，第三季还没咋看不好评价\(听说烂尾了\)  
   你说的机甲拳击，是那个装甲重拳 megalobox 吗，如果是的话，我感觉还不错吧，我挺喜欢的  
   进击的巨人确实神作，每次看都能发现之前没注意到的小细节，只希望来一个没看过的大脑再爽一次 🧠

9. **发言者 8**：红果太猛了，极大的降智，降低了我看番的期待值。（以前看小说就有，只是视觉冲击更明显了。

10. **发言者 9**：体感上，好像是年纪越大的人越喜欢这部，它的感觉是慢慢的，淡淡的，有很多回忆情节的，很适合年级大的。

11. **发言者 10**：还是体感生活节奏变快了, 一是随着年龄的增长, 时间体感上会过得越来越快, 二是碎片化的生活, 娱乐方式也变多样, 短快高刺激的各式视频充斥着手机的各个角落.  
   以前读书和刚工作前几年, 每季追番有几十部吧, 现在基本每季 0 追番, 不是弃坑, 而是单纯觉得没那么好看了, 慢节奏感觉浪费时间, 业界也是批量生产厕纸.  
   总结就是: 碎片高频刺激的感官娱乐方式过多, 人被钝化了.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：System Automation help  
     
   Hopefully someone might have an idea what is going on from the following:-  
     
   Just set up System Automation to use app volume control on my 552  this worked ok with my 252 so I have the correct cable.  
     
   I have my ND555 set to CD preamp input 2 and all looks to be assigned ok by the green light on the rear above input 2.  
     
   But when I select a different track on the app it switches from CD to Tuner input and no sound as nothing plugged into Tuner input 6. Requiring me to switch back to CD on the front panel button.  
     
   I have done a factory reset on the 552 and still get the above. Disconnected the system automation cable and all works well as it should do. But I have to control the volume by the remote.  
     
   Here are the app settings  
     
   \[图片省略\]IMG\_07811179×2556 149 KB  
     
   \[图片省略\]IMG\_07841179×2556 155 KB  
     
   But when I exit the app and go back in it is not saving input Preamp 2 it is strangely switched off.  
     
   \[图片省略\]IMG\_07861179×2556 157 KB

2. **发言者 2**（回复第 1 条）：If you plug it into input 6 it will work. You’ve probably reassigned inputs along the way.

3. **发言者 1**（回复第 2 条）：Yes if I plug the hi-line into input 6 it works.  
     
   It would seem to be the case that the inputs have been reassigned. I thought a re-set of the 552 would assign them back to the correct inputs  
     
   With the system automation cable disconnected all works as it should.  
     
   Therefore, I’m it is an input assigned in the app.

4. **发言者 2**（回复第 1 条）：I’d just connect to input 6 and leave it at that. Think of a streamer as a radio rather than a Cd player.

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Math Behind Counter-Strike Surfing

2. **发言者 2**（回复第 1 条）：This nicely fills in some details that I glossed over when I wrote about something similar a few years ago: \[链接隐去\]

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Simple app for importing photos &amp; videos: Importal  
     
   Recently made Importal because I prefer a dedicated media import tool that’s simple and fast. It’s fairly similar to Rapid Photo Downloader but simpler.  
     
   I mainly use Darktable and I’m very happy with it. This app would pair very well with it, especially for including video clips on the import process. It’s GPLv3, build with Rust and GTK4 so it should be fast.  
     
   Hope you like it\!  
     
   \[图片省略\]gui1564×1077 199 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I mainly use Darktable and I’m very happy with it. This app would pair very well with it, especially for including video clips on the import process.  
     
   I once suggested letting DT copy and import Video files since digital cameras are as much a video camera as they are a still. My suggestion wasn’t well received since DT’s primary focus is RAW editing. Fair enough.

3. **发言者 1**（引用未收录发言）：I’ll look into it. I daily drive Fedora.  
     
   Yesterday I saw a video about it. Rapidready is a full on DAM. The app I did is just an small utility with no intentions of such a wide usecase.

4. **发言者 1**（引用未收录发言）：Fixed the issue. It should be compatible with a larger range of distros now.

5. **发言者 3**（回复第 4 条）：Seems to work fine now. Thanks. Though I notice there are various icons missing - aside of the app icon itself at the top of the window.  
     
   It also doesn’t have a .desktop icon/ Is there one coming?  
     
   I’ll keep you posted as to progress.  
     
   \[图片省略\]Screenshot\_20261129\_1701111208×789 40.5 KB

6. **发言者 1**（回复第 5 条）：Uploaded a new version. I didn’t understand your issue regarding .desktop. could it be regarding StartupWMClass?. Test v0.2.2 and open an issue in github so we can follow up with screenshots and more system and environment info. :slight\_smile:

<!-- samples:end -->

