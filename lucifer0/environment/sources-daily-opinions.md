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

采集时间：2026-12-04 08:40:36（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Notes on keeping personal project documentation simple and readable \(发言者 1\)  
     
   Hello everyone, glad to be part of this community\!  
     
   Over the past few months I have been trying to simplify how I document small personal projects and everyday troubleshooting steps. Previously I kept scattered notes across several folders, which made it hard to find solutions I had already figured out once before.  
     
   Switching to short, dated plain-text entries with clear headings and concrete examples has made a big difference. Whenever I solve a tricky configuration issue or compare two tools, writing down the exact steps in two or three short paragraphs saves a lot of time later on.  
     
   Looking forward to reading the discussions here and learning from everyone’s workflows\!

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：20 天后头顶就要装摄像头了，还能摸鱼 20 天，uu 付费一整年感觉有点亏，月付不让用卷。  
     
   有公网 ip 的，试了 parsec 和 remio 没办法自动打洞，要么连不上，要么连上了很卡顿，根本没法远程游戏

2. **发言者 2**：有公网 IP 的直接用 moonlight\+sunshine 吧 完爆其他

3. **发言者 1**：发言者 2 公网 ip 是公司的这边的呀，不好在路由上做端口转发那些

4. **发言者 3**：发言者 2 请问和 RDP 比还要更好吗。我现在同城公网回家 RDP 看网页，打开大型网页的时候有时候会直接卡死

5. **发言者 1**：又测试了下 crossdesk，流畅度比上面两个好点，但是远程桌面拖动窗口画面撕裂不知道为什么，流畅度也还是不如 uu

6. **发言者 1**：发言者 3 那肯定，moonlight 可以远程游戏，不是 rdp 这种可以比的

7. **发言者 2**：发言者 3 额 清晰度应该是最高的，游戏体验也是最好的，但是对网络要求也高

8. **发言者 4**：什么公司啊， 竟然还要上摄像头

9. **发言者 5**：rustdesk

10. **发言者 6**：那个字念 \*\*quàn\*\*（券，优惠券）  
     
    \[链接隐去\]

11. **发言者 7**：试试 easytier 吧

### 讨论 3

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

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Automatic UV plugin?  
     
   Godot Version  
   4.7  
     
   Question  
   Is there a plugin for godot 4.7 that helps with making meshinstance3d’s have automatic uv gen for stuff like repeating textures?  
     
   \[图片省略\]image649×487 68.3 KB  
     
   because the texture is just stretched across the meshinstance3d  
     
   im using this shaders plugin  
     
   Shader Store Page

2. **发言者 2**（回复第 1 条）：What is “automatic uv gen”?

3. **发言者 3**（回复第 1 条）：You could probably edit the shader to include a UV scaling and/or offset uniform

4. **发言者 1**（回复第 3 条）：i just noticed the shaders has uv scale :sob:  
     
   alr i’ll mark this as solved as that’s what im looking for ty

5. **发言者 4**（回复第 2 条）：There is already one built in for lightmap uvs, but its not useful for normal materials.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I can’t type Hindustani into my terminal emulator, and that makes me very sad

2. **发言者 2**（回复第 1 条）：Very valid.  This is however also your reminder that movable type put evolutionary pressure on European scripts for hundreds of years to go towards "stuff that's easy to print", and then typewriters did the same even more strongly.  \[Weak evidence here.\]\(\[链接隐去\]

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Marble3 – a 3D game engine for the web  
     
   Marble3 is a lightweight open-source 3D game engine for building games that run directly in the browser. It combines TypeScript and Three.js with Bullet physics running as WebAssembly. It comes with a player controller for desktop and touch input, voxel terrain generation, and a DOM-based HUD.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：被干得睡不着，这鬼天气\( ﾟ∀。\)

2. **发言者 1**：但是一下雨又湿得不行

3. **发言者 2**：\( ｣ﾟДﾟ\)｣＜Dci被干的睡不着啊！

4. **发言者 3**：我干的

5. **发言者 4**：我也来加入ᕕ\( ᐛ \)ᕗ

6. **发言者 5**：\( ｣ﾟДﾟ\)｣＜Dci被鬼天气干的睡不着啊！

7. **发言者 6**：\( ｣ﾟДﾟ\)｣＜Dci被鬼天气干的睡不着啊！

8. **发言者 7**：我们在一个地球吗\( ・\_ゝ・\)

9. **发言者 8**：我是鬼天气ᕕ\( ᐛ \)ᕗ

10. **发言者 9**：一下雨就起不来床，好困

11. **发言者 10**：我是鬼天气ᕕ\( ᐛ \)ᕗ

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hot - BA25-16 NPR  
     
   \[图片省略\]16 Hot-NPR1500×2000 490 KB  
     
   Made a little NPR campfire.  
     
   I’ve now done all 5 styles… so now if I can just do this 4 more times I should be able to get that sweet sweet grandmaster badge. :smiling\_face\_with\_sunglasses:

2. **发言者 2**（回复第 1 条）：Go for the gold\!  
     
   That’s a good looking campfire.  
     
   Nice job\!

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 在外滿分店貓，在家傲嬌小公主（曬貓）  
     
   女版首發  
     
   想跟版友分享我家挪威主子：米米小公主  
   以及當貓奴的心得  
     
   先上公主美照  
     
   \[链接隐去\]  
     
   米米算是脾氣不錯的公主  
   平常很傲嬌  
   對奴才愛理不理  
   但是會陪奴才一起在家上班  
     
   \[链接隐去\]  
     
   一開始她會踩在我鍵盤上  
   硬要在我的線上會議裡刷存在感  
   但在我的柔性勸導（？）下  
   她同意待在我的小書架上陪我工作  
   因此我把所有的書都清空  
   把書架供奉給公主當作特留席  
     
   米米平常都懶洋洋的躺在沙發  
     
   \[链接隐去\]  
     
   或是到處在家巡邏  
   把我的東西從櫃子叼出來  
   以及用她的松鼠尾巴把我的杯墊掃在地板上  
     
   唯一來找我的時候就是想玩耍  
   玩耍就是跟我的手玩摔角  
   或是咬我的腳踝  
     
   這邊插播一個題外話  
   她偶爾會去我開的酒吧打工  
     
   \[链接隐去\]  
     
   \[链接隐去\]  
     
   客人都超喜歡她  
   覺得她很可愛乖巧給摸  
   還會主動去蹭客人  
   外交手段滿分  
   但客人都不知道她在家就是個小壞蛋  
   讓我這個奴才內心有點委屈  
     
   \[链接隐去\]  
     
   回到米米在家的日常  
   雖然她在家當公主很自在  
   好像我不在她也很快樂  
   但她意外的還蠻需要奴才的  
   從以下兩件事情可以證明  
     
   1. 每天早上10分鐘呼嚕  
     
   當她發現我起床時就會跑來找我  
   開始呼嚕 意思是：摸我  
   然後我就會開始幫她頭部按摩  
   摸摸下巴 耳朵附近 還有額頭  
     
   \[链接隐去\]  
     
   米米就會露出非常滿意的表情加上呼嚕  
   但是就只有10分鐘  
   完事之後她就又跑去巡邏領地了  
     
   2. 我兩天沒回家 她會拆家  
     
   在公主的領地裡面有全自動設備  
   基本上她自己在家幾天完全沒問題  
   但是我發現如果我出去玩兩天沒回來  
   一回家就會發現地上亂七八糟  
   東西都被她翻出來  
   才發現原來沒有我服侍她  
   她其實會森七七  
   所以我對她來說是一個重要的奴才  
     
   服侍了公主一年  
   才發現原來當個稱職貓奴也是要慢慢學習的  
   主子需要什麼 不喜歡什麼  
   都要好好的觀察  
   不是給她吃飯喝水 讓她玩耍就好那麼簡單  
     
   漸漸的我越來越依賴公主  
   每次出門都是我有分離焦慮  
   腦袋裡面一直在想 米米在幹嘛  
   好想米米 好想跟她一起呼嚕  
     
   \[链接隐去\]  
     
   這就是當貓奴的職業病嗎  
     
   附上帶米米出去玩的照片  
   因為她算是大膽有好奇心的貓  
   所以偶爾會帶她出去玩一下  
     
   \[链接隐去\]  
     
   \[链接隐去\]  
     
   歡迎貓奴們分享你們跟主子相處的故事~

2. **发言者 2**（回复第 1 条）：米米好可愛～～想擼！

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Uniti Core ripped CD artwork issue?  
     
   Has anyone experienced either of the following related issues with the Uniti Core recently;  
     
   When ripping a CD the core fails to discover the album artwork, leaving it blank, although track data is recorded correctly.  
     
   If the album artwork is subsequently added afterwards, typically using an image sourced online, a white band appears at the top and bottom of the displayed artwork although no such band is visible in the downloaded image.  
     
   某参与者 Have you any comments/thoughts on using MP3tag to edit ripped albums bearing in mind that the album folder has to be copied across to the Mac before using MP3tag and then subsequently copied back…..?  
     
   ATB, J

2. **发言者 2**（回复第 1 条）：It’s often difficult to pick up such white stripes on album images, especially if the browser windows has a light background. I often don’t spot them until I’m browsing in the Naim app. \(No help with your Core issue, sorry.\)

3. **发言者 3**（回复第 1 条）：Can you find a suitable image using a regular computer or iPhone browser and crop it before using it on the Core?

4. **发言者 3**（引用未收录发言）：It’s been a while since I used a Core so I’m probably not the best person to ask. I still use a Unitiserve which allows you to load artwork from a local or online source when editing CD rips, so it would be an easy job add a cropped image from an iPhone. Can the Core not do this?

5. **发言者 4**（回复第 1 条）：I’ve had this issue on a newer iPad, but not on a much older one. So I use it. I believe my cell phone fills in the whole space as well \(no white bands at the top and bottom\).  
     
   I’ll be ripping soon so I could possibly get back to you.

6. **发言者 5**（引用未收录发言）：I find that, when saving album images for adding to metadata on the Core, I sometimes have to rescale them to make them absolutely square. It’s something I always check, though.  
     
   Perhaps that was the problem.

7. **发言者 4**（引用未收录发言）：You’re welcome, glad it worked out for you.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Urban Geometry, Paris  
     
   \[图片省略\]\_DSC01561920×1320 760 KB  
     
   \_DSC0156.NEF.xmp \(58.2 KB\)  
     
   Here is a shot I took on the monumental steps of La Grande Arche de la Défense in Paris.  
     
   I don’t have a specific look or direction in mind - I’m just really curious to see how you would interpret and edit the geometry, lighting, and tones of this scene. Feel free to go in any direction you like, whether it’s high-contrast B&amp;W, color grading, or anything else\!  
     
   Have fun\!  
     
   \_DSC0156.NEF \(15.5 MB\)  
     
   This files is licensed Creative Commons, By-Attribution, NonCommercial.

2. **发言者 2**（回复第 1 条）：Wow, congrats what a shot. Love it already before I opened the RAW.

3. **发言者 3**（回复第 1 条）：Great photo, Greycard edit:  
     
   \[图片省略\]\_DSC01562048×1371 1.33 MB  
     
   \_DSC0156.NEF.gcd.txt \(26.6 KB\)

4. **发言者 2**（回复第 1 条）：I think you did EVERYTHING right when you took that shot. Impressive composition. A first edit on my small Laptop:  
     
   \[图片省略\]\_DSC0156\_012000×1391 455 KB  
     
   \_DSC0156.NEF.xmp \(28,9 KB\)

5. **发言者 2**（回复第 1 条）：Before I go to bed a second version:  
     
   \[图片省略\]\_DSC0156\_022000×1391 346 KB  
     
   \_DSC0156.NEF.xmp \(29,2 KB\)

6. **发言者 4**（回复第 1 条）：Had to go way over the top \(again \!\)  
     
   \_DSC0156.NEF.xmp \(14.1 KB\)  
     
   \[图片省略\]\_DSC01561454×1024 267 KB

7. **发言者 5**（回复第 1 条）：\[图片省略\]DefenseParis\_PIX2058×1291 378 KB  
     
   Mirrored, just because going right to left makes me feel bizarre, but that’s just me…  
     
   Cropped to bring a bit more focus on the dude…  
     
   Then added contrast, when into the blue shades, finished with a massive dose of sharpen.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我感觉现在的 Gpt 简直是人工智障，在我的所有任务上，我是说所有任务，sol6.2 都远远不如 ds4.1flash，比如让他解决一个 bug，sol6.2 回复得很快，但是会给一些假大空的泛泛之谈，不像是 agent 反倒是 chatbot，反观 ds，能够不断思考、执行，很久之后会给我找到 bug 的解决办法。可能给 sol 更全的提示词也能做到，但是 ds 更简单的提示词就能完成啊（缺点就是真的很慢），更别提 opus5.5 了，我简直不敢相信在评分上，sol6.2 竟然跟 opus5.5 是同一等级的模型，在我的体验上完全是天壤之别啊！  
     
   而在 chat 上，额度跟 agent 合并了不说，速度是真的很慢啊，回答一个问题，gemini 早就好了 gpt 还在那思考，经过我对比，给出的回答不比 neon 好多少，两者完全伯仲之间，但是 neon 速度快多了好吧。  
     
   在 harness 上，codex 也没有之前好用了，你敢信我在电脑上开了一个对话，手机上居然怎么找也找不到，简直无语，而且手机端每次都要等半天连接，opencode 体验下来好用多了，我现在几乎都在使用 opencode。  
     
   在自动化上，codex 连一个打卡任务都完不成，每次都因为一些鸡毛蒜皮的小事停下来让我确认，我真的一整个大无语！  
     
   反正可能我的任务都没那么难吧，根据我的体验，opencodego10 美金的套餐，远远比 plus20 美金更好用、更耐用。如果需要更高端的模型，我已经年付订阅了 google pro，别说 neon，hydrogen 都比 gpt 好用多了！  
     
   已严肃取消 plus 订阅！！！

2. **发言者 2**：两个月前我就把正式工作迁移到 dsh 上了，codex 停止了续费。最主要的是，我发现就算有一个很厉害很牛逼全能的 AGENT  但是如果我不去理解某些细节，我和客户和老板也对不上，老板问我这个数据怎么来的 我只能说我回去看一下。我称这个为“理解债”。所以我还得得至少大概看一下，不是说看代码，而是做一些基本的了解。既然都介入开始了解了，那顺便澄清楚一些架构上下文修改修改 bug 或者写一些安排详细的需求也不需要非常聪明的 AI 了。

3. **发言者 3**：codex 主要问题是贵。这周额度又砍了一半。  
     
   agy 倒是感觉比 codex 慢多了。

4. **发言者 4**：如果不是玻利维亚云居民，我也退了，plus 版本三两下就没了

5. **发言者 5**：下个月 升 gemini ultra 但是还是得有一个搭配用， 不开 gpt 开啥呢？

6. **发言者 6**：我没啥感觉，Claude，codex 都在用。

7. **发言者 7**：gpt 6.2 sol 作为 Worker 还是不错的选择

8. **发言者 8**：我这么想了快一个月半（从不续 pro 只续 plus 开始），坚持了一周左右不续 plus，  
   最后因为我那 7 万多的 credits，不续 plus 只能用 6 lunar 或者 5.6 terra，最后还是续了  
   之前续还是因为 GPT 卖着偶尔用一用，现在 GPT 卖着基本上也不用了，MOSS\+qwen image 绰绰有余…  
     
   等我的 credits 用完再说吧，最近用 AI 量也不大，可能原因也是 Claude 被封了快一个月吧

9. **发言者 9**：6.2 sol 是屎，用 6.1 sol。  
   不过也不打算续费了，neon 好用。

10. **发言者 10**：我刚好相反，opus 5.5 和 neon 设计的方案交给 astra 再反馈给它们自己，opus 和 neon 立马推翻了自己的结论，说 astra 才是对的...

11. **发言者 11**：你要说 6.2 sol 不如 neon 和 opus 那确实是，说不如 ds4.1f 就有点过分了。  
   GPT 只是安全围栏高，干事磨叽，但是 sol 能力方面还是碾压 deepseek 的。  
   在我看来，ds4.1f 只能和 6.1terra 坐一桌。

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help with two at a time sleeves  
     
   Hello\!  I’m back and I’m on the sleeves of my sweater. My local friend set me up with two at at time with one long circular and it’s going really well. I have come to the decreases and am finding that I don’t understand the instructions. I thought I did, but now that I look, I think my first two decreases are incorrect.  I have several questions.  
     
   Decreasing round:  K1, K2tog, Until the last 3 sts of round, SSK, K1  
     
   K 5 rounds  
     
   I have BOR markers and this seems to happen all before those?  So do I start 9 sts before the BOR?  
     
   Is the decrease row one row and then knit 5 more and the 6th is the decrease row?  
     
   For the second sleeve, is the decrease reversed?  So start with the SSK, K1, K3, K2tog, K1 then slip marker?  
     
   Thanks so much for the help\!\!

2. **发言者 2**（回复第 1 条）：Please can you tell me what a BOR Marker is?

3. **发言者 3**（回复第 2 条）：Beginning of Round marker. Usually placed at the join in circular knitting but may be placed differently according to the pattern.

4. **发言者 1**（引用未收录发言）：Yes. This is a gradual sleeve decrease. And the way you explain it makes so much more sense. Thank you. I never thought about it that way. I appreciate your help\!

5. **发言者 4**（回复第 4 条）：You’re welcome. Enjoy your sleeves\!

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What Could Object Pascal Look Like in 2030?

2. **发言者 1**（回复第 1 条）：Hey folks. I added the Haskell tag because the talk derives directly from what I -- an outsider to Haskell -- saw recently and that I think Haskell has set a good example in the dev community. The way it's seen may be of interest.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: A map of 17.000 projects on HN since 2021  
     
   I’ve compiled a map for all 某社区 posts since 2001, with a rating of 10 points or up.It won’t be a surprise that AI tools are most crowded, IDE’s, harnesses, swarms. However there does seem to be room for status lines or other Claude plugins, as these grow in upvotes quickly, and there’s relatively low competition.Also teaching tools seems to be a niche with room for growth, notably in hardware and music. E-ink projects or pcb browser designers should be a good option if your looking what to build.

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：迎来了久违的狂躁期  
     
   证据是昨天9点睡今天5点就起  
     
   玩家数值调整如下：思维奔逸程度\+10   行动力\*1.1%    注意力程度-90   深入思考功能关闭

2. **发言者 1**：诶呀写错了  行动力\*110%

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 - \#03 Unstable - 10 cubes  
     
   \[图片省略\]BA25-03-unstable-10cubes1728×3072 98.6 KB  
     
   The world has a multi scattering sky texture.  
     
   Not a cloud in the sky, except you might get a falling cube in your head if you don’t watch out.

2. **发言者 2**（回复第 1 条）：Whoo boy, that certainly feels unstable\! Something in the pit of my stomach feels wiggly looking up at that.  
     
   Nice work\!

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#393 : du GTA6 \(bah oui\), du Nvidia \(surprise \!\), Blade Runner 2099, et LadyBird \(c’est non\)  
     
   Article publié sur :			Torréfaction \#393 : du GTA6 \(bah oui\), du Nvidia \(surprise \!\), Blade Runner 2099, et LadyBird \(c’est non\) - 某社区.fr  
     
   Cette semaine : Selaco: The Machines of War, GTA 6 Mini Tip, Ladybird, c’est de la merde™, iZotope Photon, Grand Theft Auto VI: The Album, You Can See Everything, Blade Runner 2099, Nvidia, the Jensen Saga, Nvidia, toujours moins de GPU, et Nvidia, driver 621.40, toujours des problèmes...

2. **发言者 2**（回复第 1 条）：Comment le mec il se fout de moi :rofl: :optical\_disk:

3. **发言者 3**（回复第 1 条）：Merci d'avoir rajouté le bouton pour télécharger directement l'épisode en mp3 :\+1:

4. **发言者 4**（回复第 1 条）：Merci pour le recap de toute l’affaire Huang \! J’avais pas la moitié des infos et je ne mesurais pas à quel point c’est ubuesque et, finalement, bien dans la lignée de tout ce qui se passe aux US \!

5. **发言者 5**（回复第 1 条）：Merci pour la mise au point concernant ladybird \! Ça fait toujours du bien de rappeler que même si le produit était bon, la tech c'est pas neutre et que c'est pas normal de faire la promo d'un produit fait par un / des supremacistes blancs.

6. **发言者 6**（回复第 1 条）：Vu aujourd'hui sur FB, dans le thème...  
     
   \[图片省略\]Screenshot\_20261127-1935081080×1163 251 KB

### 讨论 19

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

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ventuno Q failed after 1 reboot - No Wi-Fi, No USB, No HDMI signal  
     
   I received the Ventuno Q after waiting for weeks then it failed completely and is currently unusable. I originally connected it in the App Lab through USB successfully then enabled its WiFi for my network successfully. Then I ran 1 session over wifi during which it worked well and I installed some ROS2 packages on the Ubuntu.  
     
   When I rebooted the board, it could no longer connect to App Lab via wifi, or via USB. Then I tried plugging in a monitor through HDMI and the monitor got no signal. I now have no way of using the board at all, not over wifi, not over usb, not with keyboard and monitor.  
     
   The board still powers has a green light on and shows the arduino animation on the LEDs then heart. Then it connects to nothing at all.  
     
   Other users have reported the same issues so it's not just me. I have no way of getting anything out of it at the moment and it's completely worthless.  
     
   I am really disappointed. I wrote software for this board for 2 months and I waited for it to ship for weeks. On the second time I booted it, it failed completely and became unusable.  
     
   What am I supposed to do?

2. **发言者 1**（引用未收录发言）：Hi, thank you for the advice. Can you help me understand why it died like this and why I have to spend my time flashing it and why it won't simply die again?

3. **发言者 1**（引用未收录发言）：I flashed it and and didn't install any software yet. The usb-c connection to the computer and the wifi started working again, but the usb-A ports don't work now.  
     
   Seriously what is wrong with this board/linux?\!?\!?\!

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 男生是不是睡覺都要開電風扇？  
     
   明明已經到不開冷氣睡覺也涼涼的天氣  
   這陣子都換成只吹電風扇，每次看我枕邊人都覺得很妙  
   一年四季不管夏天還是冬天，睡覺都一定要開著電風扇  
   原因也蠻鳥的  
   其一是因為沒風覺得空間悶，這我能理解  
   其二是因為他說，他一定要聽風扇運轉的聲音才睡得著  
   運轉的聲音在他耳裡是一種白噪音==\!?  
   我之前覺得他在唬爛，趁他睡著把電風扇關掉看他會怎樣  
   很神....  
   不到五分鐘他就起來了，還碎碎念說幹嘛把風扇關掉  
   玄學事件就這樣結束了  
   一直到某次跟女生朋友們出門聊到  
   才發現好像很多男生都離不開電風扇..  
   就算冬天很冷也是要開著  
   好奇各位男性同仁們也都是這樣的嗎..?  
     
   -----  
   Sent from J某社区 on my iPhone

2. **发言者 2**（回复第 1 条）：以下開放業配靜音電風扇

3. **发言者 3**（回复第 1 条）：男性比較熱

4. **发言者 4**（回复第 1 条）：我個人是為了空氣流通和干擾蚊子飛

5. **发言者 4**（回复第 1 条）：行

6. **发言者 5**（回复第 1 条）：我主要是為了趕走蚊子才開風扇，不

7. **发言者 5**（回复第 1 条）：過不是直接吹，是反射，所以只有一

8. **发言者 5**（回复第 1 条）：點對流的感覺

9. **发言者 6**（回复第 1 条）：\+1看過一年四季都要開著吹的

10. **发言者 7**（回复第 1 条）：建議離婚

11. **发言者 8**（回复第 1 条）：看溫度

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：City - Lightening Abstract  
     
   Couldn’t sleep so forced myself to do a little painting. Kept it simple, and I didn’t worry about mistakes and left them as part of it.  
     
   Measures 12cm x 14cm : 5\+3/8in. x 4\+3/4in.  
     
   \[图片省略\]abstract2227×1774 1.11 MB  
     
   Also, I see I need to replace my tiny brushes. Oof\! They are in bad shape, heh. Luckily not a big expense, so can do that when I need to get change to do laundry tomorrow.

2. **发言者 2**（回复第 1 条）：You and lightning, dude\!  
     
   But I wouldn’t want it any other way. It’s fantastic\!

3. **发言者 3**（回复第 1 条）：This looks really neat\! I hope you got the new brushes so you can continue to produce such interesting pieces\!

4. **发言者 4**（回复第 1 条）：Very nice\! I love B&amp;W prints. It makes it almost minimilistic due the lack of other colors.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Use of NSC222 with Naim Intro 2 speakers  
     
   My original Naim system comprised the following: NAC112 pre-amp, NAP150 power amp, ND5XS streamer, CD5 CD player with Flatcap2 power supply and Intro 2 speakers.  
     
   I have just replaced the pre-amp and streamer by an NSC222, but the result is that the treble is harsh and sibilant whilst the bass is lacking giving an overall exaggerated treble performance. This applies to all inputs.  
     
   Which component of the system could be responsible for the change?

2. **发言者 2**（回复第 1 条）：What firmware version is your 222 running?

3. **发言者 3**（回复第 1 条）：If it’s brand new it will take a few days to open up, but should be listenable immediately. How have you connected it to the 150? Have you got Naim’s special lead that connects the balanced XLRs to the 150’s Din 4?

4. **发言者 1**（回复第 1 条）：Many thanks for your responses.  
     
   The firmware version is 5.4.0\(8652\).  
     
   The NSC222 was ex-demo from Sevenoaks so it should be well run-in.  
     
   The Cable from the NSC222 to the NAP150 is Chord Clearway 2xXLR to 4-pin DIN.

5. **发言者 2**（回复第 4 条）：OK, the firmware isn’t the likely problem. Some recent earlier versions were a little harsh in the treble, hence why I asked.  
     
   The XLR cable though isn’t the Naim recommended one. Maybe ask your dealer if you could try that \(though it’s a special order\).

6. **发言者 1**（回复第 5 条）：Many thanks. The cable was recommended by Sevenoaks. I will take it up with them.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：公司要部署内部使用的 OCR 服务，对这个完全不了解，用什么模型效果最好，需要什么样的服务器配置，对并发没有什么要求，求有经验的大佬推荐和指点。

2. **发言者 2**：之前基于 Baidu PP-OCRv6 模型部署试了下，速度很快，效果尚可，参考：\[链接隐去\]

3. **发言者 3**：向 AI 许愿就行了,让他下载各种 OCR,配置好做自动化对比.

4. **发言者 4**：也许可以看看带视觉的小模型？我之前用的是 Qwen3.5-9B.Q4\_K\_M 配合 mmproj，把高中时候的小说手稿全部扫进电脑了，当然免不了后期人工校对，但准确率还行，比挨个打要快很多

5. **发言者 5**：如果是 Apple 平台，最简单的是用 Apple Vision，写个 API 服务就可以了。

6. **发言者 6**：小米 OCR 可以试试，才开源没多久，效果还行。  
   \[链接隐去\]

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NOT twisting stitches  
     
   Hi\! Any tips on how NOT to twist stitches when knitting in round and/or transferring stitches to another needle. Thank you.

2. **发言者 2**（回复第 1 条）：I’m not sure what you’re asking about.  If slipping stitches from one needle to the other, slip them purlwise to avoid twisting.

3. **发言者 1**（引用未收录发言）：Both questions actually :grinning\_face:  
     
   I’m trying to join without accidentally twisting stitches.  
     
   Thank you for your help\!\! Your answer will help me out.

4. **发言者 3**（回复第 3 条）：Remember too that if the join has introduced a twist into the cast on, you can correct it on the next round. It’s sometimes easier to see the alignment after that first round and make the adjustment if necessary. After the first round however, the twist can’t be fixed.

5. **发言者 4**（回复第 1 条）：I always transfer the stitches purl wise from left to right needle, this seems to work. Or you can just reverse the twisted stitches when you come to them

6. **发言者 5**（回复第 4 条）：Is this true only if you don’t join at the end of the first round? I don’t want to confuse others, but I generally join at the end of the first round and I don’t see how you can fix that on the 2nd round.

7. **发言者 3**（回复第 6 条）：At the end of the first knitting round you only have a single strand joining the two edges. You can rotate around that strand. It also means that even if you are careful to make sure the sts aren’t twisted when you join, it’s possible they might twist while knitting the next round so it’s worth checking again especially if you have sts a bit crowded on the needle.

8. **发言者 6**（回复第 1 条）：I haven’t tried this technique myself, but I’ve heard several people mention that they knit one row flat before joining. This gives you a little more on your needles before joining, which makes it less likely to have a twist. Here is a link to the only video I found about it, but she doesn’t show how she weaves in the end to close the gap. \[链接隐去\]

9. **发言者 7**（回复第 8 条）：I do this all the time.  You just loop the tail into the last stitch and then weave in your ends as normal.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Light shining through a tile map occlusion layer  
     
   Godot Version  
   4.7  
     
   Question  
   I’ve been trying to get shadows working on a tilemap, but the occlusion layer seem to not have the same options available as a regular light occluder node.  
     
   In this image on the left are sprites with light occluder nodes, with “cull\_mode” set to “clockwise”, and they work exactly how i want them to, but on the right is a tilemap with an occlusion layer and i haven’t seen any options to achieve the same effect, so the light just shines through the tiles regardless of the shadows.  
     
   \[图片省略\]image\_2026-12-02\_1129576551902×1062 35.8 KB  
     
   The light shines on layer 1 and has shadows on layer 3, the sprites on the left are on layers 1 and 3 with occluder nodes on layer 3, and the only difference in the tilemap is it doesn’t have a light mask on layer 3 as that just makes the tiles fully black.  
     
   Am i missing some setting or is this just impossible to do in an easy way?

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：An interactive reading of the leaked Windows XP source code

2. **发言者 2**（回复第 1 条）：Scrolling on this website is amazingly scuffed on iOS Safari. Haven’t tried on desktop. Perhaps to do with the LLM-written JavaScript?

3. **发言者 3**（回复第 2 条）：on the desktop, when you scroll past a certain point, it flash loads stuff on the right side. I was interested in what the article had to say, but the constant flash of new stuff on the right side put me off early enough that I didn't read. This feels like a stylistic choice that is regardless of LLM written js.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Lumio – see what your AI coding agents are doing in the MacBook notch

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有没有肥哥懂宝石的，小肥想买一块培育的星光蓝宝石戴着玩，淘宝上看了一堆感觉不太靠谱\( ﾟ∀。\)7，想问一下3-4克拉大概多少钱是正常价格  
     
   jp献上

2. **发言者 1**：分享图片

3. **发言者 1**：分享图片

4. **发言者 1**：分享图片

5. **发言者 1**：分享图片

6. **发言者 1**：分享图片

7. **发言者 1**：分享图片

8. **发言者 1**：分享图片

9. **发言者 1**：分享图片

10. **发言者 1**：分享图片

11. **发言者 1**：分享图片

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Unstable Chair - BA25-03 Procedural  
     
   That one annoying leg…  
     
   \[图片省略\]03 Unstable-Procedural2000×2000 1.13 MB  
     
   \[图片省略\]image4365×1852 988 KB  
     
   \[图片省略\]

### 讨论 31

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

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Project 9 of the starter kit not working  
     
   Hi, Help me\! I can't get project 9 \(with the motorised wheel\) to work. This sucks, because I have a personal project in mind for later, and I need to know how to make a motor run for that\!  
     
   I'm pretty I have everything connected well \(see image\), and I checked it with a led and a volt-meter to confirm there are currents going through the different elements \(at the resistance 5 volts, at the diode 9 volts\).  
     
   I checked the code multiple times as well. See below image.  
     
   Can anyone help? What am I doing wrong?  
     
   Image of the circuit:  
     
   \[图片省略\]IMG\_15341920×2560 1.4 MB  
     
   const int switchPin = 2;  
   const int motorPin = 9;  
   int switchState = 0;  
     
   void setup\(\) \{  
     // put your setup code here, to run once:  
     pinMode\(motorPin, OUTPUT\);  
     pinMode\(switchPin, INPUT\);  
   \}  
     
   void loop\(\) \{  
     // put your main code here, to run repeatedly:  
     switchState = digitalRead\(switchPin\);  
     if\(switchState == HIGH\) \{  
       digitalWrite\(motorPin, HIGH\);  
     \}   
     else \{  
       digitalWrite\(motorPin, LOW\);  
     \}  
   \}

2. **发言者 2**（回复第 1 条）：How much current can your “heavy duty” 9V battery actually deliver ? Do you know its type ?  
     
   \(With the picture it’s hard to tell if you wired everything right\)

3. **发言者 3**（回复第 1 条）：Your button \(pin 2\) looks like it is wired correctly with a pull-down resistor, showing LOW when RELEASED and HIGH when PRESSED.  
     
   \[图片省略\]image1000×1007 145 KB  
     
   Your transistor looks wired correctly to pin 9...  
     
   \[图片省略\]image1000×1137 99 KB  
     
   It was difficult seeing how the DIODE is wired... but it appears correct.  
     
   \[图片省略\]image5147×3494 236 KB  
     
   That leaves the battery.  Is it 9vdc?

4. **发言者 1**（回复第 2 条）：Thanks, I have a 9v battery of the type required by project. The battery doesn't indicate the actual current. I checked the currents in the circuit with a multi meter and it indicated \(almost\) 9 volts.

5. **发言者 1**（回复第 3 条）：Thanks, yes the battery is 9v. I don't know if it's 9v DC, but it says 1604P 6F22 9v on the battery. But come to think of it: could the age of the battery matter? I think it's been in my kitchen drawer for quite while, definitely more than 2 years.

6. **发言者 1**（引用未收录发言）：Cool, I'll try it out tomorrow. Is this something I can use to test all types of circuits, as in: should I add this to my standard workflow do you think?

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[討論\] 脆怎麼那麼多說謊的人啊  
     
   threads能不用最好不用  
   我觀察裡面有一半  
   都是假帳號或者是詐騙的  
     
   Dcard跟某社区使用者已經逐漸流失  
   Threads成為最多人用的平台  
     
   FB詐騙多  詐騙的漸漸沒興趣  
   轉移戰場到 Threads  
     
   我有很多次要買東西  
   對方都說要先轉帳  
   我要求面交 確認對方在雙北市  
   對方就把我封鎖了  
   連去找個按摩  越式洗頭  
   是實體店家耶 也要求先付訂金  
     
   結果後來我按照上面的地址去那家店面  
   真的搭公車跟捷運去喔  
   那間店是破爛的鐵皮屋  
   根本寫出租  沒有營業  
   好險有先查證 沒有轉帳  
     
   因為之前有被一位鄉民  
   詐騙過個資跟銀行帳戶  
   所以我在 threads 特別小心  
     
   總之要求你先轉帳  
   或是沒有什麼發文  
   或是發文沒有附本人照片的  
   80%是假帳號  
     
   跟各位分享  
   最近蔡依林門票要開賣  
   感覺會有更多受害者  
   買演唱會門票被詐騙

2. **发言者 2**（回复第 1 条）：低卡也變老人在用,時代眼淚

3. **发言者 3**（回复第 1 条）：0.3%人口貢獻了10%的流量

4. **发言者 4**（回复第 1 条）：生活還有很多事情要做 不要浪費時間

5. **发言者 4**（回复第 1 条）：看脆

6. **发言者 5**（回复第 1 条）：Threads現在詐騙買賣 有附照片喔

7. **发言者 5**（回复第 1 条）：有些還會說自己很可憐 賣不掉

8. **发言者 6**（回复第 1 条）：人家有配合打詐，封鎖某社区就好

9. **发言者 7**（回复第 1 条）：WebATM 會詐騙別人的個資

10. **发言者 7**（回复第 1 条）：大家要小心

11. **发言者 7**（回复第 1 条）：\[链接隐去\]

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Upcycled Junk Journal  
     
   I made this last year when I joined the Junk Journal Page Swap. I never put up a separate thread. Super easy and made it in time to receive my journal pages from my 2 partners.  
     
   \[图片省略\]10000004891920×2550 395 KB  
     
   \[图片省略\]10000004951920×2550 358 KB  
     
   \[图片省略\]10000005721920×2550 402 KB  
     
   \[图片省略\]10000005751920×2550 276 KB  
     
   I used this tutorial:  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：Super cute journal\! What a fun upcycle.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mike Love  
     
   Just seen an announcement that Mike Love of the Beach Boys has passed away. Sad news indeed for all fans of the band. So much great music and musical innovation. I might play Disney Girls a little bit later on…  
     
       
         \[图片省略\]  
     
         BBC News  
       
     
       
       \[图片省略\]  
     
   The Beach Boys co-founder Mike Love dies aged 85  
     
     He was known for the American band's hits including California Girls, Good Vibrations and I Get Around.

2. **发言者 2**（回复第 1 条）：It’s a shame. But we leave sometime. God Speed Mike

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Disney Girls  
     
   Sad news.  
     
   Disney Girls is my favourite Beach Boys song written of course by Bruce Johnson.

4. **发言者 4**（回复第 1 条）：R.i.p Mike

5. **发言者 5**（回复第 1 条）：I can’t help but think he’ll be starting an argument with St. Peter over the exact amount of credit needed to get into heaven.

6. **发言者 6**（回复第 1 条）：RIP Mike… saw the Beach Boys many times , first time 1972 at a cold wet and breezy rock festival in Lincolnshire…they bought the California sunshine. Mike was the amazing front man.

7. **发言者 1**（回复第 5 条）：Yup there was that side to the story too. Probably best though to offer up a modicum of generosity and positive thoughts given the news overnight.

8. **发言者 7**（回复第 1 条）：Beach boys were before my time but I appreciate them.  RIP Mike.

9. **发言者 8**（回复第 6 条）：Also featuring Monty Python with Gumby demonstrating how to arrange flowers, if memory serves.

10. **发言者 6**（回复第 9 条）：Yes…Monty Python and a host of acts…I still have a programme…cost me 10pence \!\! Pity about te weather.

11. **发言者 3**（回复第 10 条）：What an amazing lineup with The Beach Boys  
     
   • Rod Stewart and The Faces  
     
   • Joe Cocker  
     
   • Roxy Music  
     
   • Slade  
     
   • Status Quo  
     
   • Rory Gallagher  
     
   • Monty Python’s Flying Circus

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：My daughter bought me an Advent calendar  
     
   And since today is the 1st of December I can open it :\+1:  
     
   \[图片省略\]20261201\_093944830×1080 326 KB  
     
   The first is an 70% dark chocolate filled with a Lochlea whisky\!  
     
   \[图片省略\]20261201\_1101391019×1080 306 KB

2. **发言者 2**（回复第 1 条）：What a nice present\! Enjoy it\!  
     
   I like chocolate and I like whisky \(even have been in Pitlochry to visit the Edradour distillery\), but chocolate with alcohol is not my cup of tea.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：访问令牌接入 ai 用来获取信息,会违规吗.纯自己的笔记使用

### 讨论 38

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

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to reference a variabale from another scene  
     
   Godot version: 4.7  
   Question  
   This is my first project in Godot and I’m having some trouble. I have a training dummy and I want to reduce it’s health bar when I shoot at it. Because I want to implement in the future more weapons, I would prefer to have the bullet damage/ weapon damage var inside the weapon scene. If possible I would also like to detect only the Area2D on the bullet because i have another one as the damage hitbox on the player.  
     
   \[某参与者\] var dummy\_health: float = 1000.0  
     
   func \_process\(delta: float\) -&gt; void:  
   	$Label.text = "Current health =" \+ str\(dummy\_health\)  
     
   func \_on\_area\_2d\_area\_entered\(area: Area2D\) -&gt; void:  
   	dummy\_health -= \#Insert function which I don't know yet

2. **发言者 1**（引用未收录发言）：I’m going to go throught the document that you linked, thanks \!

3. **发言者 2**（回复第 1 条）：You can add a bullets group to the bullet’s Area2D and check area.is\_in\_group\("bullets"\) before applying damage. Then pass the bullet’s damage value to a take\_damage\(\) function in the dummy. This keeps weapon damage separate and avoids hitting the player’s own hitbox.

4. **发言者 3**（回复第 1 条）：发言者 2某参与者  
     
   That’s what I said. There’s no need to add multiple solutions. OP will ask if s/he needs more detailed help.

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：An email, calendar, and contacts all-in-one engine is exciting, actually

2. **发言者 2**（回复第 1 条）：Should be merged into \[\`kaj037\`\]\(\[链接隐去\]

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: Cloudflare added spending limit \(finally\)  
     
   This was posted a couple weeks ago but seems to have gone un-noticed in our community: Cloudflare recently added spending limit \(marked as a beta feature for now\).Whether you use/care about Cloudflare or not, this is \(IMHO\) a great direction for cloud services to be headed when thinking about single developers or small startups. We've all read/know about the horror stories of people waking up to crazy "runaway" cloud bills such as Troy Hunt's story \(\[链接隐去\] certainly a tricky balance to strike and it's good to let the developer decide between the various tradeoffs.Cloudflare blog post: \[链接隐去\] and there's also some good discussion here: \[链接隐去\] post which didn't get much upvotes: \[链接隐去\]

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我打算带着大肥鱼去卖烤肠，诸君可有插件推荐或技术支持？

2. **发言者 1**：总之，带大肥鱼第一是可以帮忙吆喝，第二是因为本地商贩都没有带大肥鱼，我带了大肥鱼就打败了本地99%的商贩了。  
     
   技术方面我打算分为以下几步实现，一开始我是打算带一个显示屏带一个笔记本再带一个电源，但是这样再加上烤肠车太重了。  
     
   所以现在退而求其次，打算让大肥鱼在家里的笔记本跑，然后通过带电池的智能显示屏和手机当麦克风，把它的画面及时显示出来，具体流程如下

3. **发言者 2**：\( ﾟ∀。\)你需要烤肠教程，大肥鱼省token教程还是想让大肥鱼控制烧烤机

4. **发言者 1**：以下也是和大肥鱼讨论后得出。  
     
   1.用tailscale为两台设备组建虚拟局域网  
     
   2.在电脑安装audioRelay，创建虚拟麦克风，并且记住虚拟局域网ID  
     
   3.在手机上也下载一个audioRelay，尝试用WIFI模式连接电脑的虚拟局域网，看看能不能在不同的网络环境下连接。  
     
   4.买一块内置三小时续航，专为户外设置的减少眩光的智能显示屏或大平板。  
     
   安装Moonlight和tailscale，显示大肥鱼画面  
     
   ……  
     
   这样就只需要带一块大平板和手机就能出摊了

5. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   在旁边负责卖萌

6. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   烤肠肯定是要手动烤糊才够味啊

7. **发言者 3**：来点实际的，你打算按什么价位卖？卖的是纯肉还是淀粉肠？加不加爆汁鱼丸之类的副品？有没有看好的低价品牌？

8. **发言者 1**（回复第 7 条）：\[引用第 7 条\]  
     
   不加，单纯烤肠，不过试试让大肥鱼在旁边吆喝。  
     
   盈不盈利，其实也无所谓，主要是找点事做。

9. **发言者 2**：意义何在\( ﾟ∀。\)  
     
   首先你的大肥鱼是在云上跑的对吧  
     
   你平板也有网络吧  
     
   那么对设备性能的要求其实不大  
     
   你只需要一个平板（装了dsh go等可以进行本地控制的harness），一个大充电宝就够了

10. **发言者 2**：带电池的智能显示屏，这种东西我们一般就叫做平板\( ﾟ∀。\)

11. **发言者 1**（回复第 9 条）：\[引用第 9 条\]  
     
   \( ﾟ∀。\)对哦直接一个平板就行了。  
     
   不对，不对。  
     
   我其实还想要屏幕大一点，平板有点太小了，我想要投诉到那种像摊位牌子，大概有半个人那么大的屏幕上，有可能吗？

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Abandoned Scp Facility  
     
   \[图片省略\]image1280×720 697 KB  
     
   \[图片省略\]image1280×720 837 KB  
     
   Took me 2 weeks to finish the project. Rendering, post processing, layout and models were made in blender. All textures in substance painter, including tilable ones.My main inspirations were portal 2 aperture science chapter and overall 60s office theme.No asset libraries have been used. Would love to see your thoughts :&gt;.  
     
   \[图片省略\]image1203×656 600 KB

2. **发言者 1**（回复第 1 条）：And yes. I know that the floor is supposed to be all cracked and full of debris. I kinda overlooked that   :\(.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[Userscript\] Download JLPT Test Results  
     
   Hey guys\! Back with another script. Maybe this one is a little late with JLPT being two days away lol… sorry\!  
     
   What is it?  
     
   This script adds a download button to your practice JLPT results page. The downloaded markdown file includes your total, section and individual question scores including the question content, your answer and the correct answer if you answered incorrectly.  
     
   \[图片省略\]Screenshot 2026-12-04 at 01.09.041986×936 44.2 KB  
     
   How to Use &amp; Benefits  
     
   The main use case for this is creating custom questions based on weak points in your test \(those pesky prefixes and suffixes\!\) Simply download the file and either analyse it yourself or upload to an AI for tailored questions.  
     
   That’s not all\! Downloading files gives you a way to track progress on tests over time. By default, repeating a test on overwrites the previous attempt, making it tricky to remember how you’ve improved over time. Now, you have a full copy of your exact test whenever you need it\!  
     
   Works for both reading/grammar and listening tests. Good luck to everyone taking the JLPT this weekend\!

2. **发言者 2**（回复第 1 条）：OH MY GOD. This is genius, helpful, fantastic. You are the best.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：大家好，我是 发言者 1。之前在北美做了 12 年技术（Goldman Sachs、Amazon/AWS、OKX），去年离职，今年 6 月开始一个人做这个产品，基本每天都在发版。  
     
   起因是我自己一直在卖现金担保 put（cash-secured put）。一只股票有几百个 put 合约，要在权利金、delta、安全垫、流动性、财报日、年化收益之间来回比，最后往往就是按年化排个序，结果承担了自己没算进去的风险。  
     
   PutFinder 做三件事：  
     
   - 每天开盘后扫描一批流动性好的美股的 put 链，先过滤掉流动性和财报检查不合格的合约，再排名，每个排名旁边都列出权利金、盈亏平衡价、安全垫、delta、财报日和评分。  
   - 任意美股代码，按从很保守到很激进的风险档各给一个方案，也支持 covered call 和 long call。  
   - 记录你在券商开的 short put、covered call 和正股，每天按你自己设的提醒规则检查。  
     
   它不是喊单服务。每天的 Top 10 在结果出来之前就存档，到期后在公开的表现页结算，跑输的周也照样公开。  
     
   技术栈：Supabase、Render、Cloudflare、Resend，代码大部分是我和 Claude 一起写的。到现在注册用户超过 3,000。  
     
   免费版能看前一个交易日的 Top 10、有限次数的个股分析、10 只自选股；Plus 是 $14.90/月或 $149/年，加上实时 Top 20、收盘前一小时的第二次刷新、邮件提醒和更高的额度。  
     
   想听听大家的意见，尤其是做期权的朋友：卖 put 前你还会看什么是现在没展示的？产品页和注册流程有哪里别扭也欢迎直接说。  
     
   \[链接隐去\]

2. **发言者 2**：卖 put 比较占用保证金，适合大资金，小散用户卖一两单就不能操作了。  
   好奇期权数据源是从哪来的？

3. **发言者 3**：反直觉的是，CSP 没有持仓正股或者 CC 收益高

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What is this pattern?  
     
   Hello, my name is Barbara.  I just found this site. I am an occasional knitter, and I started the panels for this afghan a few years ago. I lost the pattern when I moved, and would love to finish the afghan. Can anyone help? I have tried to post photos, but it doesn’t seem to work.

2. **发言者 2**（回复第 1 条）：Welcome to KH.  You can try posting photos again.  I think a photo isn’t allowed on the first post.

3. **发言者 1**（回复第 2 条）：Oh thanks. I will try again.

4. **发言者 3**（回复第 3 条）：Keep trying we’d like to help if we can.

5. **发言者 1**（回复第 4 条）：Thanks. It still won’t let me post my photos. :weary\_face:

6. **发言者 4**（回复第 5 条）：Welcome to the forum\!  
     
   Check that the photo isn’t too large. That’ll stop it from uploading. You can use a site like this to resize.  
     
   \[链接隐去\]

7. **发言者 5**（回复第 1 条）：It can also take longer than you think to upload a photo. Don’t close the window too early or it won’t continue to load.

8. **发言者 1**（回复第 7 条）：Thanks.

9. **发言者 1**（回复第 4 条）：Thanks. I can easily attach photos to an email. Not sure if that is kosher, but I’ll try it this way. Hope someone can help me find this pattern. Here are front and back photos.  
     
   \(attachments\)  
   \[图片省略\]IMG\_1145.jpeg3024×4032 1.81 MB  
     
   \[图片省略\]image.jpg3024×4032 2.05 MB

10. **发言者 3**（回复第 9 条）：Success, your pics are viasable\!  
     
   Do you remember if the pattern was free or a paid pattern?  
     
   Was it made in long strips?  
     
   Do you need the pattern for the other strips or do you need to know how to replicate these?  
     
   I haven’t found a match but someone might recognise it.

11. **发言者 1**（回复第 10 条）：Thank you so much\! It was in a booklet of afghan patterns. It is made in strips. I have 2.5 strips finished, and have the yarn I need to finish. I need to replicate these, as they should all be the same.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Let read the NEWS  
     
   Sup yall,  
     
   I thought it might be fun to discuss News Articles as we work on our way forward of reading\! Since online news sites are easy to access and typically free to read, I thought it might be fun to read and then discuss the implications\(Especially for those of us who live here.\)  
     
   With the introduction of the new forum, we can also keep things in smaller threads, so please feel free to post which ever news stories you are reading with a link so everyone can go to and read\!  
     
   But anyway, I’ll start with this. A topic from Easy NHK about how expensive food has become in Japan.

2. **发言者 1**（回复第 1 条）：One this that always get me when I read about price increases is how they always seem to blame the “filthy 外国人”. Like yea, Tourism COULD raise prices a little bit, but I super duper doubt the increase is causing the constant rising of prices. Greedy companies be greedy and can get away with it.

3. **发言者 2**（回复第 1 条）：in all fairness, they say the hotels have gone up in price due to the many foreign visitors. I’m not reading the sentence as foreign visitors being fault for the rest of what is mentioned in the article.  
     
   That being said, of course NHK Easy is not serious in-depth journalism, and I also dislike the general tendency of foreigner-bashing for pretty much any problem that surfaces

4. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   農林水産省  
     
   Pro tip. There’s only 11 ministries \(省\) in Japan and they’ll pop up in news articles all the time. Might be a good idea to throw them into your flashcard deck if that’s your thing.

5. **发言者 1**（回复第 1 条）：Todays topic is this one\! About this year new fashion words\!  
     
   I think the article is talking about a figure skating couple that people have given the nickname of “りくりゅう”. But it randomly talks about Cyber attacks and Im not quite sure how that is supposed to fit in with everything  else.

6. **发言者 1**（引用未收录发言）：Yea, after reading it again after lunch I kinda saw the jump they made. A sign of the particular downside of the Easy news.  
     
   But man, reading the NEWS news is rough for me. I can kinda understand but it is certainly hitting that vocab/grammar I dont use daily. On top of having A BUNCH of other unknown Vocab. Alas, we chip away.

<!-- samples:end -->

