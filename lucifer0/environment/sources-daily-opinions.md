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

<!-- intake-request:intake-deba507d47df48dbaf2b3c4e11a55335 -->
<!-- samples:start -->

采集时间：2026-11-30 11:59:29（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knuth: Moratorium on Bug Reports

2. **发言者 2**（回复第 1 条）：looking forward to the xmas lecture. i suppose this years topic will be special ;\).

3. **发言者 3**（回复第 1 条）：&gt; I shall do my best to get through the existing reports as soon as \*\*humanly\*\* possible.  
     
   \(emphasis mine\)  
     
   That hit hard.

4. **发言者 4**（回复第 1 条）：If LLMs find errors in the books, that is hardly a bad thing \(in isolation of the larger questions of LLM\).   
     
   But I suspect the volume is mostly noise.

5. **发言者 5**（回复第 4 条）：&gt; that is hardly a bad thing  
     
   Compare with \[overdiagnosis\]\(\[链接隐去\] in medicine. These mistakes haven't cause problems for any human in ~50 years and potentially never will, so is it worth disturbing Knuth by finding them all?

6. **发言者 6**（回复第 1 条）：Submitting an error to Knuth is essentially a display of mental prowess, an achievement whixh Knuth recognizes by awarding one of his checques.   
     
   Submitting an LLM generated finding is nothing less than cheating \(you might even call it fraud\) and renders the whole exercise moot.

7. **发言者 7**（回复第 5 条）：It's Knuth that set up this bounty in the first place.

8. **发言者 8**（回复第 7 条）：Erm, that sounds a lot like blaming the victim here... are you trying to be funny?

9. **发言者 8**（回复第 6 条）：&gt; essentially a display of mental prowess  
     
   It doesn't feel like that's how he sees it. He just wants less errors in his books.

10. **发言者 9**（引用未收录发言）：As far as I know, it's his wife that has been taking care of his correspondence.

11. **发言者 10**（回复第 6 条）：Finding an error in TAOCP would impress me more than many diplomas in a resume.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：NBL under powered  
     
   I have NBL speakers powered by a SN3 but the bass is somewhat lacking. AI suggests adding a NAP 250.2 but I’m a bit hesitant as I think it’s a similar output power to SN3. Would it really make much difference to my NBLs or does the lack of bass point to something else?

2. **发言者 2**（回复第 1 条）：A nap 250 will give you more powerful and controlled bass.  
     
   A better preamp like Nac 82 or 282 would give a very good uplift.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   a similar output power to SN3  
     
   The 250 is a fully regulated power amp.  
     
   Our SuperUniti is 80W into 8 ohms, 250DR is same.  The difference in speaker control and bass on our SFs was quite remarkable.

4. **发言者 4**（回复第 1 条）：I wouldn’t think there is a problem with the SN3 not providing enough power. I run DBLs with 23 watts per channel tube monoblocks and the bass shakes my walls.  
     
   Could you offer some information regarding your setup. Speaker placement, cabling, racks etc.

5. **发言者 5**（回复第 1 条）：Naim speakers are generally fairly easy to drive, however they are much harder to get the best from. Even a basic NAP110 or NAP150 will “drive” them, but it the biggest difference comes from the quality of front end - primarily source but also pre-amp.  So in short, they are not so much “amp dependant” as “source dependant”.

6. **发言者 6**（回复第 1 条）：As per the SNAXO for active speakers thread, you’ve got some speakers which really need a lot more up front in source and amplification to get them to sing.  
     
   You may be better off finding some different speakers that would be more suited to the SN3 and ND5 XS2. Both very fine components, but just not really at their best used with NBLs.

7. **发言者 7**（回复第 1 条）：Indeed. I’d let the NBLs go, get a nice pair of SBLs, and be happy with the electronics I’ve got.

8. **发言者 8**（回复第 1 条）：How about getting a home demo with a sub \(or two\)?

9. **发言者 9**（回复第 1 条）：If not close to the front wall the bass would certainly suffer, but if you do have them positioned correctly it may be that they are simply have less output in the bass than your taste desires \(my understanding NBLs are somewhat lean on the bass, with greater emphasis higher up\). Did you audition before buying, and was the bass better to you then?

10. **发言者 10**（回复第 1 条）：If it’s about source weakness, then the cheapest choice would be a Naim dac.

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Measuring for skirt  
     
   I want to make a wrap around afghan \(or skirt\). Anyone have tips on how to measure myself so it fits around me at waist level, down to my feet?

2. **发言者 2**（回复第 1 条）：I’d prob use a blanket, afghan or bath sheet to help with the measuring and put a pin in place at the size i wanted.   I tend to measure several times to see if i5 comes out the sme each time, or then take best guess or average.  
     
   Will you need an overlap too?

3. **发言者 3**（回复第 1 条）：Just as a rough measurement, I would take your waist plus one half width.  So if your waist is 30", make it 45" wide.  Length, measure from waist down.

4. **发言者 4**（回复第 1 条）：It may help to look at a pattern for a skirt. Often there’s a waistband knitted in with an elastic run through it. That minimizes some of the shaping for the waist and hips.  
     
   \[链接隐去\]  
     
   There are a couple on Ravelry for free that may give you some ideas.

5. **发言者 1**（回复第 2 条）：I think just a small overlap.

6. **发言者 1**（引用未收录发言）：Actually, I just want it as a wrap around blanket for riding with my husband who loves AC:\). Perfection isn’t required, I just don’t want it to fall off me or drag on the ground.

### 讨论 4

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

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：We need your images of things all things OpenStreetMap\!  
     
   Press images - OpenStreetMap Wiki is tragic. It has 29 images, of which 14 are images of GPS devices. We need better photos to represent OpenStreetMap\!  
     
   I’ve tried to scrape together a collection of photos available on the wiki and on WikiMedia Commons. There’s good coverage of SotM group photos, but topics like “OpenStreetMap in everyday use and cartography” and “Mapathons and field mapping” is weak. Please, if you have any good photos that showcase OpenStreetMap in some real-life setting or context, please share them here and on WikiMedia Commons\!

2. **发言者 1**（回复第 1 条）：Draft. Please add more photos if you have any\!  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   User:发言者 1/Press images - OpenStreetMap Wiki

3. **发言者 2**（回复第 1 条）：I collected some materials like that in matkoniecz/OpenStreetMap\_-\_presentation\_materials: content likely to be useful for OpenStreetMap - related presentations - \[链接隐去\] \(sadly, I do not have time right now to compare this with list you mention - and this repo has also less related content\)

4. **发言者 1**（回复第 3 条）：Thank you so much\!\! There are a few great survey mapping photos that I never found.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Golden Phase OS – a bare-metal OS built on four-phase logic

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：注册了几个号，全被 ban 了，实在没耐心了

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Devlog \#1: What Do I Do While the Heroes Fight?  
     
   Hi\! I’m emberox, and I’m new to game development. My first game didn’t work out, so I’ve kept it to myself. Now I’m making a new game in Godot. It doesn’t have a name yet, but I’m experimenting with a mix of roguelike and defense mechanics.  
     
   In this game, you play as a support character rather than a hero. While the heroes fight, you gather materials and craft gear to help them. The battle keeps going even while you’re out gathering, so the main decision is what you can do right now to help them most.  
     
   Here’s a screenshot of the prototype I’m working on. I’ll use this devlog to share where I get stuck and what I change along the way. I’m still learning, so I’d really appreciate any advice on game development. Have a great day\!  
     
   \[图片省略\]스크린샷 2026-11-18 오전 12.17.161270×756 49.5 KB

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Animation - Winter Cold Air Is Blowing Through My Window  
     
   My officially 3rd blender animation, I like the finish of lights and the wind blowing of the curtain was the best for me, also the glowing white sphere is me, Little Moon \(发言者 1\).  
     
       
       \[图片省略\]  
       
     
   \[图片省略\]스크린샷 2026-11-28 14-23-331301×798 165 KB

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：和家咪视频发现他好像蝙蝠侠啊\( ﾟ∀。\)

2. **发言者 2**：肥啊你可别随便钻小巷子啊\( ﾟ∀。\)

3. **发言者 3**（回复第 2 条）：\[引用第 2 条\]  
     
   \( ﾟ∀。\)

4. **发言者 4**（回复第 2 条）：\[引用第 2 条\]  
     
   \( ﾟ∀。\)ﾟ∀。\)ﾟ∀。\)

5. **发言者 1**：\( ﾟ∀。\)  
     
   好地狱，我笑了（敲木鱼）

6. **发言者 5**：为什么可以和猫打视频电话\( ﾟ∀。\)猫可以接电话吗

7. **发言者 6**：\(=ﾟωﾟ\)=：I AM BATMAN

8. **发言者 6**：succ BATMAN = CATMAN  
     
   succ CATMAN = DATMAN

9. **发言者 7**（回复第 8 条）：\[引用第 8 条\]  
     
   FATMAN

10. **发言者 8**（回复第 9 条）：\[引用第 9 条\]  
     
   肥肥侠\( ﾟ∀。\)  
     
   被■菊用器咬了就会变

11. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   因为每次家里人找我开视频聊天都是问要不要看猫然后基本只拍猫\( ﾟ∀。\)所以说和家咪视频了

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本暢銷作家豪宅  
     
   \[链接隐去\]  
     
      真的是大雄強迫讀書道具耶  
     
      現實生活中  
      真的有機器會提醒:  
      "時間到了該休息了"??  
     
      休息15分鐘之後  
      又再提醒:  
      "請回到工作崗位"  
      很自律的又回到書桌繼續寫作  
     
      作家松岡圭祐的寫實生活  
      頻道強調絕對是真實的並非AI  
     
      而且是請作家本人帶著攝影機所拍下的一切  
      歐洲貴族式裝潢

2. **发言者 2**（回复第 1 条）：好..華麗

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Verified Garbage: An experimental formally verified cryptography library

2. **发言者 2**（引用未收录发言）：That’s what makes me nervous about this kind of thing. I didn’t read the whole article but the difficulty in doing this typically is that you need to have a formal model of the ISA and the microarchitectural guarantees to reason about. LLMs cannot wish that model into existence.

3. **发言者 3**（引用未收录发言）：The writing though is inscrutable. LLM generated text is sterile. It would me interesting it the text added anything beyond asking an LLM to tell me what the code is about. The post could be a link to the source code and instructions to generate the post.

4. **发言者 4**（回复第 2 条）：Indeed, they need to encode which promises of instruction constant-timeness are credible \_going forward\_, which is sometimes more of a political act of «will they dare to make this non-constant-time in next generation» than even a technical act of interpreting published documentation.

5. **发言者 5**（回复第 3 条）：I'm sorry to be the bearer of bad news, but if you don't like the writing, that's human writing you don't like.

6. **发言者 6**（引用未收录发言）：Would it be possible in principle to prove properties based on assumptions about the precise timings, and then fill out which assumptions hold based on the specific CPU at hand? Or proofs that hold regardless of precise timings, similar to how cache-oblivious algorithms work independently on the cache size.

7. **发言者 7**（引用未收录发言）：There may be something there. I'd personally like to shoot for the stronger proof goal of "the code is correct given a specification of the CPU" rather than "the code is correct given some set of programmer assumptions."

8. **发言者 4**（引用未收录发言）：I think the annoyance starts once you ask how sure you are there is at least one constant-time multiplication operation, and can you find out which one it is.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Top down sweater with scoop hem  
     
   I’m knitting a top down sweater and want to make a scoop hem so I need to incorporate short rows into the front and back. I have 160 stitches on the front and the back. Any ideas on spacing of the wraps?

2. **发言者 2**（回复第 1 条）：I wonder if binding off at intervals might give you more control over the shaped side edges and be easier to visualize.  
     
   There’s also a short row calculator in addition to the method recommended by 某参与者 which can be set for hems. I haven’t used it myself so this isn’t from presonal experience.  
     
   \[链接隐去\]

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nerd Quiz Staffel 14  
     
   Moin,  
     
   der Dezember steht ganz in Sachen vom Nerd Quiz.  
     
   Am Mittwoch, den 02.12.26, kommt die erste Folge der neuen Staffel. Zugleich erscheint im Dezember außerdem die Nerd Quiz App, worüber im kommenden Almost Daily geredet wird.  
     
   \[图片省略\]Screenshot 2026-11-29 212136786×658 206 KB

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Goddess Within  
     
   Back in May 2026 I did an online workshop taught by Rafefer Hadar. I didn’t have the time or supplies to actually do the project. Fast forward to today: I had both time and loads of floral napkins.  
     
   Here is my version of The Inner Goddess: acrylic paint, stamps, bubble wrap, paper napkins, magazine image, sharpies, colored pencils and paint pens.  
     
   \[图片省略\]10000099281920×2560 1.14 MB

2. **发言者 2**（回复第 1 条）：Ooo. She’s quite striking\!

3. **发言者 3**（回复第 1 条）：That is stunning and such a beautiful interpretation of the class\!

4. **发言者 4**（回复第 1 条）：Ooo beautiful\!\!

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What am I doing wrong in this custom sentence?  
     
   \[图片省略\]277721080×2102 153 KB  
     
   I’m trying to add this sentence for the vocab word 捧げる, but I get the error in red. I don’t get what I’m doing wrong, my answer IS in Japanese, isn’t it?

2. **发言者 1**（回复第 1 条）：Okay, it works if I use just hiragana but… a\) the error message doesn’t make sense because hiragana IS Japanese, but also, for a vocab example sentence, why can’t I use kanji? I’m trying to learn the vocab, which does include a kanji?

3. **发言者 2**（回复第 1 条）：I haven’t used this feature, so forgive the speculatory answer, but maybe it’s a mobile vs web issue\(?\). I get the following when trying to gin up a sentence:  
     
   \[图片省略\]image853×938 51.5 KB  
     
   As per the on screen instructions and the with your experience, I get no error using kana only.

4. **发言者 1**（回复第 1 条）：But yours says you can use kanji with hiragana in parenthesis, but that also doesn’t work…  
     
   \[图片省略\]277761080×2102 153 KB  
     
   Maybe I should try on web later?

5. **发言者 1**（回复第 1 条）：I was on mobile, in the app, yeah\! With your help, I was able to get the right brackets and I got it to work\! Thanks\!

6. **发言者 3**（回复第 5 条）：发言者 1 发言者 2  
     
   I am fixing this issue in the mobile app right now\!

7. **发言者 4**（回复第 1 条）：your answer probably shouldn’t include the exclamation mark, otherwise you’d have to type it in every time. But it’s also part of the template  
     
   \(personally I wouldn’t include the よ either and instead make it part of the template too\)

8. **发言者 1**（回复第 7 条）：you’re right, I was playing around with the sentence, but I did it like this now, and it seems to work\!  
     
   \[图片省略\]278201080×2102 145 KB  
     
   \(it’s a line from 進撃の巨人, so I wanted to keep the よ in the word as I want to practice the full phrase, otherwise you’re right and the よ would be better as part of the template. Thanks for the tips\!\)

9. **发言者 1**（回复第 6 条）：ah, thank you so much\!

10. **发言者 3**（回复第 9 条）：发言者 1, 发言者 4 is right, both mobile and the web do not support the exclamation mark in the answer :person\_bowing:

11. **发言者 1**（回复第 10 条）：yeah, I removed it\!

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Backlight portrait challenge  
     
   Hi,  
     
   this playraw is more of a help request.  
     
   I have this photo with backlight in which the subjects are very dark.  
     
   Can you make the subjects properly visible while keeping the background not overexposed?  
     
   Notice: the iso of the photo is 200, but the subjects have quite a lot of noise.  
     
   I used some AI raw denoise in darktable, and it helped a bit.  
     
   Can you do better than me with this photo?  
     
   This is the camera jpeg:  
     
   \[图片省略\]IMG\_66846240×4160 1.17 MB  
     
   Very bad, right?  
     
   This is my attempt  
     
   \[图片省略\]IMG\_6684\_raw-denoise\_012600×1409 391 KB  
     
   The raw file  
     
   IMG\_6684.CR3 \(10.3 MB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Considering what you started with I feel your attempt is very good. I can’t do better.

3. **发言者 3**（回复第 1 条）：I tried and failed to improve notably on 发言者 1’s result. I think he’s done a good job. Not much reason to show my results here. As in the way to achieve them not much new will be presented.

4. **发言者 4**（回复第 1 条）：\[图片省略\]IMG\_66842200×1517 1.14 MB  
     
   IMG\_6684\_01.CR3.xmp \(24,5 KB\)

5. **发言者 5**（回复第 1 条）：I didn’t do well with this one, either. Very tough to bring out contrast in the subjects without amplifying the noise and I also struggled with the neural denoisers. Best I could manage was a deliberately tined, soft-focus approach, but it suffers from over-fiddling :slight\_smile:  
     
   \[图片省略\]IMG\_66841440×1080 367 KB  
     
   IMG\_6684.CR3.xmp \(78.0 KB\) DT 5.6.2

6. **发言者 6**（回复第 1 条）：Don’t shoot into the sun :wink:.  
     
   Denoised with rawforge TreeNetDenoiseSuperLight.  
     
   \[图片省略\]IMG\_6684\_denoised\_SL1618×1080 261 KB  
     
   IMG\_6684\_denoised\_SL.dng.xmp \(19.4 KB\)

7. **发言者 1**（回复第 6 条）：\[图片省略\] 发言者 6:  
     
   Don’t shoot into the sun :wink:.  
     
   I just learned that the hard way :sob:  
     
   At the moment it looked very nice, and I thought I could recover the shadows better than this.

8. **发言者 1**（回复第 1 条）：I am giving it another try myself  
     
   \[图片省略\]IMG\_6684\_raw-denoise\_022800×1517 557 KB  
     
   The xmp is from the denoised dng, and using my patched darktable, so I don’t know if it works elsewhere.  
     
   IMG\_6684\_raw-denoise.dng.xmp \(33.7 KB\)

9. **发言者 7**（回复第 8 条）：With what did you denoise to get your dng?  
     
   \[图片省略\] 发言者 6:  
     
   Don’t shoot into the sun :wink:.  
     
   Shoot into the sun, but be aware what your camera can. And decide what the subject is.

10. **发言者 8**（回复第 1 条）：\[图片省略\]IMG\_66841920×1319 496 KB  
     
   IMG\_6684.CR3.xmp \(19.1 KB\)

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Zero-retention pre-payment IBAN/VAT/LEI CSV checker and XDR-1 receipts

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：看到评论区一堆人 ai 库库炫，就我拿着 ai 不知道做什么吗？好像除了工作之外，大部分时间我好像只是拿着 ai 聊天，而并没有做事情

2. **发言者 2**：ai 时代把我之前各种库都废了，但是我又发现了新的针线盒要收集，可以把用到的模块都让 ai 帮你整理保存下来，做好索引，以后用到直接告诉 agents 去哪里找参考即可，也算是新的知识库了，当其他项目要用到的时候可以让 agents 快速搭起来，不至于完全黑盒

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Need help with NPCs  
     
   Godot Version  
   Godot 4.7  
     
   Question  
   So right now I’m making a game where the character infects humans by pressing the infect button while near one. But I’ve hit a major issue, and that’s whenever there’s multiple human NPCs and you infect one, every other one also gets infected.  
     
   This is what happens when you get infected:  
     
   The NPC sprite plays an infection animation  
     
   When the animation is done, I call queue\_free\(\) on the NPC  
     
   But right now when this happens to one NPC it happens to every other NPC.  
     
   The NPCs also get instantiated as a child of their respective spawn points, so I originally thought it might have something to do with the instances all having the same script that activates the same functions for all of them, and when I tried to fix that and put it in the spawn point scripts, it just didn’t work.  
     
   I’m sorry if I’m missing something very obvious here, because I have only been using godot for about a year and am still learning.

2. **发言者 2**（回复第 1 条）：You’ll need to provide more details. How is infection state triggered for a npc?

3. **发言者 1**（回复第 2 条）：The player script sets the variable can\_infect to true when one of its raycasts is touching a human npc, and in the human npc script if can\_infect is true and the player presses shift\(the infect button\), the infection happens

4. **发言者 2**（回复第 3 条）：We’ll need to see the code and your scene structure.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Magic Throne  
     
   \[图片省略\]TronFinał\!Finalny\!Finał11251×2077 3.56 MB  
     
   \[图片省略\]TronFinał\!Finalny\!Finał1251×2077 3.68 MB  
     
   \[图片省略\]VTron71251×2077 2.88 MB  
     
   \[图片省略\]VTron61251×2077 2.72 MB  
     
   \[图片省略\]VTron51251×2077 2.15 MB  
     
   \[图片省略\]VTron21251×2077 1.52 MB  
     
   \[图片省略\]VTron31251×2077 1.34 MB

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥救命啊\(;´Д\`\)  
     
   昨天微距初体验  
     
   结果今天喷射喷出血了  
     
   这是正常现象吗  
     
   需要怎么处理一下，消毒之类的吗  
     
   真的很慌  
     
   jp

2. **发言者 1**：谁来救救我ﾟ\(つд\`ﾟ\)  
     
   jp

3. **发言者 2**：很多吗？还是擦的时候纸上稍微有一点点？

4. **发言者 1**：我该不会把前列线搞破了吧\(;´Д\`\)  
     
   我会挂掉吗\(;´Д\`\)

5. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   不太多，大概四分之一纸杯那样

6. **发言者 1**：尝试了用酒精消毒  
     
   好疼啊

7. **发言者 3**：\(;´Д\`\)你要死了

8. **发言者 4**：前列腺爆裂而亡，真是个有创意的死法呢\(｀･ω･\)

9. **发言者 1**：救命啊\(;´Д\`\)

10. **发言者 1**：谁来。。。救救我。。。\( ;´д\`\)

11. **发言者 5**：把内痔戳爆了吗\( ﾟ∀。\)

### 讨论 25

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

### 讨论 26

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

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any Info on Japanese GCSE?  
     
   Hello all 某社区-ers, pretty self-explanatory title. I’m planning to take Japanese GCSE outside of my school curriculum next year or the year after, does anyone know any of the requirements for it? I’ve had a look online but haven’t yet found anything super concrete.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for a no-code visual builder to make a small photo portfolio app  
     
   I shoot photos as a hobby and want to build a simple mobile app for my own portfolio, nothing commercial. I have been trying FlutterFlow since it looked approachable for someone without a coding background, but the export and pricing situation has me second-guessing it. What I actually need is something where I can lay out galleries, preview on a phone, and pull the project down locally so I am not stuck if a service changes or disappears. I am on Linux, which already ruled out a couple of options I looked at. I do not need AI generation features at all, just drag-and-drop layout and a way to keep the result with my own files. Has anyone built a small gallery or portfolio app with an open alternative and been able to keep the source without monthly lock-in?

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: \[链接隐去\] – 180 countries, ranked by 51 uncorrelated indicators

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：一个轻量容器，把 \[Cloudflare WARP\]\(\[链接隐去\] 变成 SOCKS5 代理（TCP 和 UDP）。  
     
   \[链接隐去\]  
     
   - 支持普通 WARP（无需账号）、WARP\+ 和 Cloudflare Zero Trust（service token）  
   - IPv4 和 IPv6 出口，纯 IPv4 主机也能获得 IPv6 出口  
   - 内核 WireGuard \+ \[hev-socks5-server\]\(\[链接隐去\]  
   - 镜像下载仅 5 MB，空闲内存 5 MiB；单 vCPU 下下载速度约为官方客户端的两倍  
   - 只注册一次并持久保存身份，隧道异常时自动修复

2. **发言者 2**：说起来现在是不是用 MASQUE 协议会比较好

3. **发言者 1**：发言者 2 之前向设计的用途是给 VPS 上一些服务，比如 RSS 做代理的 Warp 也不适合国内直连啊，不过做落地链式代理应该没问题

4. **发言者 3**：有一个叫 usque 的类似项目。

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How can I get remote transform to only work on the y position value?  
     
   Godot Version  
   Godot 4.7  
     
   Question  
   I am trying to keep a character connected to the y value of the head of another character. If I just set the global position every physics frame it ends up very jittery. If I use a remote transform its smooth but then I can’t only set the y value. What is the remote transform doing that setting the global position every frame doesn’t? Is there a way to only set remote transform to affect the y value? Or can I make setting the position smooth somehow?  
     
   Using remote transform:  
     
       
     
   Setting global\_position:

2. **发言者 2**（回复第 1 条）：Are they both CharacterBody3D? Did you change the moving platform layers for either of these characters? The character underneath them may be detected as a moving platform, so Godot is trying to move the top character along with the bottom when move\_and\_slide is called, but then you are also changing the global position.

3. **发言者 1**（回复第 2 条）：Unfortunately that’s not the issue. If I don’t link them with remote transform or fix their global positions, if the bottom one moves it just slides under the top one not affecting it at all.

4. **发言者 3**（回复第 3 条）：The order of nodes in the matter. There will be difference in copying before either of them was regularly updated by the physics tick or after. Try swapping their order and see what happens.  
     
   Afaik, remote transform updates from NOTIFICATION\_TRANSFORM\_CHANGED handler so try mimicking that.

5. **发言者 1**（回复第 4 条）：It was the order of the nodes that was the problem. I was changing their process physics priority to make the bottom one process first but I tried switching it after seeing your post. When the top one processes first, for whatever reason it appears smooth.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Redmine: Backup don´t work  
     
   What app is this about, and its version: Redmine, 7.0.1~ynh1  
     
   What YunoHost version are you running: yunohost\_version: 12.1.43  
     
   What type of hardware are you using: VPS bought online  
     
   Describe your issue  
   I tried to make a backup through the online-module of Yunohost. For Redmine the Backup stopped with the warning: rbenv: version \`3.4.11’ not installed.  
     
   I also tried to do an update - the scripts stopped at the same point with the same message. See Log.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：实习生找工作，今早上班，看见办公室空了好多座位\|ー\` \)  
     
   应该都是审核期没过的吧\|ー\` \)  
     
   算算时间，数据没达到标准，我也快要走了\|ー\` \)  
     
   唉，好难啊\|ー\` \)

2. **发言者 1**：不是审核期，是考核期\( ﾟ∀。\)7

3. **发言者 2**：全走了八成是公司白嫖劳力的\( ﾟ∀。\)

4. **发言者 3**：\( ﾟ∀。\)纯被白嫖劳动力了啊

### 讨论 34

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

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Would you reconsider your Tufte CSS sidenotes?

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Amsterdam  
     
   Hi all,  
     
   I have 3 and a half days in Amsterdam with the wife next week, her 65th birthday.  We’ve never been but always wanted to give it a try, it’s easy on the Eurostar.  
     
   Any suggestions for things to see and do, shopping and nice or interesting restaurants?  
     
   Should I be booking anything in advance?  
     
   :grin:  
     
   Thanks, Tony

2. **发言者 2**（回复第 1 条）：We were there in the summer. The Rijksmuseum and Van Gogh Museum were both excellent. Lots of great places to eat as suggested by our hotel but I don’t recall where. I think we booked both in advance. Also the Royal Palace was worth a visit.

3. **发言者 1**（回复第 2 条）：Thanks, I’ll take this onboard :slightly\_smiling\_face:  
     
   Tony

4. **发言者 1**（引用未收录发言）：Thanks :face\_savoring\_food:  
     
   Tony

5. **发言者 3**（回复第 1 条）：The day pass on the trams was worth it, then go everywhere.  
     
   A night trip on the canals was a bit different, enjoyed that.  
     
   We also went traditional dutch food, De Blauwe Hollander.  
     
   The resistance museum.  
     
   “Pancakes Amsterdam” is a chain, but very pleasant.

6. **发言者 3**（回复第 1 条）：Mrs Windy reminded me “The Pantry” also traditional dutch. Herring,eel and shrimp starter :grinning\_face:

7. **发言者 1**（回复第 1 条）：Thanks all, very helpful :grin::grin:  
     
   Tony

8. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   interesting restaurants?  
     
   Restaurants are good.  
     
   But. You really need to try a Broodje Haring. :heart\_eyes:  
     
   \[图片省略\]10000047051080×809 216 KB

9. **发言者 3**（回复第 1 条）：Look out for Poffertjes, too. Mini pancakes\\ doughnuts.  
     
   \[图片省略\]poffertjes-dutch-mini-pancakes-1-683x1024683×1024 66.7 KB

10. **发言者 5**（回复第 1 条）：Or if you want to eat it like the locals…  
     
   \[图片省略\]image755×1109 96.7 KB

11. **发言者 1**（回复第 10 条）：I don’t see Mrs Tony adopting that local tradition :joy::joy:.  
     
   But I might have a go :joy:  
     
   Tony

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Tell HN: Don't use AI to write your comments or they'll get automatically killed  
     
   I just ran into this when I posted a "某社区" and tried replying to some comments. I was using AI to help me draft replies, and dang let me know that this is completely banned on HN. If your post or comment gets classified as genai then your comment is killed immediately and no-one can see it.He shared the tip that they send to users about this:Write any text that you post to HN by hand. Don't use an LLM to generate any of it \(not even a tiny bit, including to edit or spruce it up\). Reason: the community is super fussy about this right now, and LLM language has a certain quality that is generating quite some backlash when it appears on HN itself. This is a big dividing line at present\!See: \[链接隐去\] didn't realize it was so strict, so I just thought I would let everyone know\! \(Even if many people are already aware of this.\)P.S. No AI was used at all during the writing of this post. It actually feels a bit strange to write everything by hand again

2. **发言者 2**（回复第 1 条）：&gt; the community is super fussy about this right nowThis community will be among the last for the "right now" to fade.The other community where I've noticed this level of anti-ai sentiment is among visual artists: they're genuinely disgusted, like when a person walks down the street and sees somebody doing something viscerally objectionable.

3. **发言者 3**（回复第 1 条）：Same here. Cuz my english isn't very good, I was using AI for the comment draft and they were all flagged :\(

4. **发言者 4**（回复第 1 条）：&gt; It actually feels a bit strange to write everything by hand againNot a good sign.

5. **发言者 5**（回复第 3 条）：I'd rather read broken English than AI slop.

6. **发言者 6**（回复第 3 条）：Don’t worry. It’s better now for us people to write broken English because it’s authentic and artisanal.

7. **发言者 7**（回复第 1 条）：Don't think it is possible to accurately identify AI-generated comments, so I copy and paste this reply to see what happens :\)

8. **发言者 8**（回复第 3 条）：if you dont make errors how are you going to learn lol

9. **发言者 9**（回复第 1 条）：Good. We don’t want to read slop. Why on earth would you ever think filling a thread with your “replies” which you couldn’t even be bothered to write is acceptable?

10. **发言者 10**（回复第 5 条）：Likewise\!

11. **发言者 11**（回复第 8 条）：haha AI is also one of the best ways to learn english

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Subclass variable type narrowing  
     
   Godot Version  
   4.7.2 Stable  
     
   Question  
   Would it be a bad idea to have something like:  
     
   class\_name BaseItem  
   extends Resource  
     
   func get\_item\_data\(\) -&gt; ItemData:  
       \# override this  
       return null  
     
   class\_name Item  
   extends BaseItem  
     
   \[某参与者\] var item\_data: ItemData  
     
   func get\_item\_data\(\) -&gt; ItemData:  
       return item\_data  
     
   class\_name Weapon  
   extends BaseItem  
     
   \[某参与者\] var item\_data: WeaponData  
     
   func get\_item\_data\(\) -&gt; ItemData:  
       return item\_data  
     
   Where WeaponData would extend ItemData  
     
   It’s more boilerplate but it would make it easier to ensure the correct types are assigned. Is it a common way to get type safety or is there a better or more accepted way to do it?

2. **发言者 1**（引用未收录发言）：I spent so long trying to find this, you are a legend thank you\!

### 讨论 39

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

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Metafun : Premiers pas

2. **发言者 1**（引用未收录发言）：Oh gosh, the TeX landing page is even prettier: \[链接隐去\]

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Audirvana offer  
     
   There may be a 30% off a 2 year subscription for dark Friday from 26-30 Nov for those with an account but no active subscription.  Signing up for a free trial should create an account.  
     
   Might have to set up a new account as having issues logging in to my current one \(sub currently active\) for some reason after oddly being logged out of the desktop app the other day.

2. **发言者 2**（回复第 1 条）：What’s dark Friday?  
     
   Martin

3. **发言者 3**（回复第 1 条）：There’s also white Friday. You can pay 50% more if you want.

4. **发言者 1**（回复第 2 条）：‘Black Friday’, my poor phrasing, though I’ll confess I’ve forgotten why it’s ever been called that by teh US companies over the years and now adopted more globally.

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knitting group potluck soup that holds up in a slow cooker?  
     
   Our Sacramento knitting group meets Saturday afternoons and we take turns bringing something for the table. I have a slow cooker and was thinking about an easy lentil soup since it can sit on low for a few hours while we work through our projects. My concern is timing and texture: will the lentils turn mushy if they stay warm for three or four hours, and does the soup thicken too much as it sits? I also do not want to soak anything overnight because I usually decide what to make the morning of. I found a one-pot lentil soup recipe online that says no soaking is needed, but I have not made it and cannot speak to how it behaves in a slow cooker rather than on the stove. Has anyone brought lentil soup to a knit night or potluck and kept it warm for hours? Any tips on liquid ratios or when to add vegetables so they do not fall apart? I would appreciate hearing what worked.  
     
   I found this Easy Lentil Soup Recipe \(One Pot, No Soaking\) while searching for no-soak options, but I still can’t tell how it holds up on low for three or four hours without turning to mush. Anyone tried keeping lentils warm that long?

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wokwi Simulation Giving trouble  
     
   I'm prototyping an ATTINY85 project in Wokwi, and I'm running into a bit of trouble. I need 4 buttons for my project, so I'm trying to combine a resistor ladder with analogRead\(\). However, the simulation is giving inconsistent results. While no buttons are pressed, it spits out random numbers. While the leftmost button is pressed, analogRead\(\) returns 0. None of the other buttons have an effect, as far as I can tell.  
     
   I'm wondering whether the simulation is screwy, or if I've wired/coded something incorrectly. I've attached images of the circuit and code, as well as the link to the project.  
     
   \[图片省略\]image317×452 17.1 KB  
     
   \#include &lt;TinyDebug.h&gt;  
     
   \#define INPUT\_PIN A1  
     
   void setup\(\) \{  
     Debug.begin\(\);  
   \}  
     
   void loop\(\) \{  
     Debug.println\(analogRead\(INPUT\_PIN\)\);  
     delay\(250\);  
   \}  
     
   Does anybody see what I'm doing wrong here?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   if I've wired/coded something incorrectly.  
     
   You've wired something incorrectly, there is no pullup \(or pulldown\) resistor, so the inpuit pin is floating while there is no button press

3. **发言者 3**（回复第 1 条）：Wokwi does not do analog circuits.  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   wokwi-resistor Reference \| Wokwi Docs  
     
     A resistor.

4. **发言者 1**（回复第 3 条）：Ah, that makes sense. So I have to build my circuit in the... real world :tired\_face:

5. **发言者 2**（回复第 4 条）：\[图片省略\] 发言者 1:  
     
   So I have to build my circuit in the... real world  
     
   Yes but with a pullup resistor on the signal pin. That would result in the pin being HIGH when no button is pressed, and provide the resulting voltage from the voltage divider when a button is pressed.

6. **发言者 1**（回复第 5 条）：Thanks\! What value would you recommend?

7. **发言者 3**（回复第 6 条）：\[图片省略\] 发言者 1:  
     
   What value  
     
   This link also has a link to Sparkfun tutorial.  
     
   \[链接隐去\]

8. **发言者 2**（回复第 6 条）：Well you1 are using 1K for the divider, so if you add another 1K between signal &amp; Vcc,  
     
   Then no buttons pressed equals Vcc  
     
   The left most button would the read Vcc / 2  
     
   The next would read \(Vcc / 3\) \* 2,  
     
   The next \(Vcc / 4\) \* 3  
     
   and the last \(Vcc / 5\) \* 4.  
     
   Better spacing can be achieved by modifying the other resistors.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OSM Korea 여러분들 반갑습니다. 发言者 1입니다  
     
   반갑습니다. 2026 포스포올 컨퍼런스에서 OSM Korea 부스에 방문했던 시스템 프로그래머 发言者 1\(发言者 1 \(Haneum Cha\) · GitHub\)입니다. 오늘 정말 만나뵙게 되어 즐거웠습니다^^

2. **发言者 2**（回复第 1 条）：어서 오십시오.  
     
   반갑습니다. ^^

3. **发言者 3**（回复第 1 条）：부스를 지켰던 김성훈입니다. 반갑습니다\!

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Donkey Sentences and ML Modules  
     
   This is a cool observation of Christine's that builds on another post, the \[introduction to 1ML\]\(\[链接隐去\] which may also be of interest.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Muso QB2 Discontinued  
     
   One question: why??

2. **发言者 2**（回复第 1 条）：One answer…Unreasonable demands by the manufacturer…

3. **发言者 3**（回复第 1 条）：I think I read somewhere about massive minimum order quantities? Shame, nice product  
     
   Martin.

4. **发言者 4**（回复第 1 条）：Yes, I was told that the factory making it wanted too large a minimum order to continue with it.  
     
   I know there’s still plenty of demand though, so maybe a Mu-So Qb 3 at some point??

5. **发言者 5**（回复第 4 条）：Would make sense. As much as I love my Muso-2 it does take up a fair bit of real estate.

6. **发言者 6**（回复第 1 条）：If I’ve been out and sneak in quietly I often hear my wife’s Muso Qb playing old Motown at high volume in the kitchen. I agree the Muso wouldn’t work in the same way\!

7. **发言者 7**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   nice product  
     
   It was, not sure if Naim got these made same China factory as Mu-so2, Utopic and Hekla ?  
     
   If so, I don’t understand the reason really, maybe the price would be too high with a lower number of items in manufacture ?.

8. **发言者 4**（回复第 7 条）：IIRC, it’s a different factory.

9. **发言者 7**（引用未收录发言）：\[图片省略\] 发言者 8:  
     
   I hope the idea of a QB3 is turned into reality?\!  
     
   I bet there’s a huge market for such, indeed if they can keep a fair price not much more than Qb2, not letting people buy Sono’s etc..

10. **发言者 5**（引用未收录发言）：Just to say, you don’t need to pay £3k for a new Muso. They list at £899 and are commonly available as ex dem, nearly new, Naim refurbished, graded etc.

11. **发言者 8**（回复第 10 条）：Thanks for that, but I really like the cube \(dimensions\) which suits the spaces I have nicely\! I am thinking a little bit down the line but I love what I have.  
     
   Here is hoping \!?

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

1. **发言者 1**：A decades-old bug in Knuth's long division

<!-- samples:end -->

