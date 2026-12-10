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

<!-- intake-request:intake-a3aca866ea204e67b19c5e4934ef94ae -->
<!-- samples:start -->

采集时间：2026-12-11 01:19:03（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Sorry, this account is ineligible to use Antigravity  
   Your current account is not eligible for Antigravity, because it is not currently available in your location. Learn more by visiting our FAQ.  
     
   怎么办

2. **发言者 2**：第一次登陆？ 大概率是你的账号所属国家区域不再 gemini 支持的区域， 申请换个区吧

3. **发言者 3**：换位置

4. **发言者 1**：\[链接隐去\] 查看所在地区

5. **发言者 1**：\[链接隐去\]  换区

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: 2027 Chinese Zodiac and BaZi calculator using exact solar terms

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Unpatched critical vulnerabilities in orjson

2. **发言者 2**（回复第 1 条）：\[链接隐去\] is useful for helping understand the affected orjson dependents. There is a lot of widely used software on that list.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：3D grenade gameplay  
     
   Godot Version  
   4.7  
     
   Question  
   Hello,  
     
   For the context, i’m working on a 3D game similar to Rainbow six 3 : Raven shield.  
     
   I struggle to find an appropriate way to implement frag grenade system. It’s not a code related problem but finding the right concept when approaching the raycast part.  
     
   The theory:  
     
   the grenade contain an Area serving as a filter. Only allowed bodies \(through collision mask\) within it’s radius is concerned by the damade algorithme. The grenade also contain a Raycast3D used to test if the bodies are behind a cover or not. When a body is inside the blast area and is reacheable by the raycast, damage based on the distance from the grenade can finally be applied.  
     
   In practice:  
     
   It works but the raycast check is lacking. Indeed, checking if a body is NOT FULLY covered is where i struggle. P.ex: if a tiny object cover the lower part of a body, depending of the grenade position, it can be enough to intercept the raycast and nullify the damage that should be applied.  
     
   More specificaly when raycasting a body where do i shoot the ray ? How similar 3D games approach this?  
     
   thank you\!

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Chiffrement post-AI \(PAIC\)  
     
   Discuss  
   Do you know how yunohost is taking in acount this situation :  
     
       
         \[图片省略\]  
     
         OVHcloud Blog – 3 Dec 26  
       
     
       
       \[图片省略\]  
     
   RSA et ECC ne sont plus sûrs : il est urgent de basculer vers le chiffrement...  
     
     RSA et ECC ne protègent plus vos échanges. Gardez vos certificats, mais passez dès maintenant vos clés de session au chiffrement PAIC  
     
       
     
       
         
         
       
     
       
     
   Is trixie will correct or is it possible to push corrections on deb12

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Das Spielejahr 2026?  
     
   Moin. Gibt es eigentlich schon Überlegungen bzgl. „Das Spielejahr 2026“? Ist da etwas geplant? Schaue das Format sehr gerne und fand 2025 das Live-Event im XPERION sehr cool. Wurde dazu schon etwas gesagt?

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25- \#4 Cake  
     
   My first attempt at a photorealistic scene for the BA25, as a new artist. So far I’ve been sticking to heavily stylised art forms but the photorealism has always impressed me and wanted to give it a go :blush:  
     
   \[图片省略\]Kitchen\_Cake\_11920×1080 2.75 MB

2. **发言者 2**（回复第 1 条）：That’s really well done\! Nice work\!

3. **发言者 1**（回复第 2 条）：Thank you\!\!

4. **发言者 3**（回复第 3 条）：Nice work, but I think you put it into the wrong category, it should be “Contests BA25”.

5. **发言者 4**（回复第 1 条）：Lovely\!  
     
   The pink icing and the dark red cherries look very appetizing.  
     
   Nice work\!

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：LL1, RL1, LLP1, RLP1  
     
   Hi there\!  
     
   It’s been quite a while; I have been diagnosed with Parkinson’s and have just begun trying to knit again after being very frustrated with my obvious decrease of manual dexterity. I am working on a pattern “Crossroads Sweater” that requires LL1, RL1, LLP1 &amp; RLP1 increases. I have looked at a number of 某社区 videos for these increases and am a little confused as to whether or not we are supposed to knit through the back \(or purl through the back for purl increases\) when lifting the leg to the left needle. Does anyone have a hard and fast rule for this? I have practiced doing the knit increases \(but not the purl just yet\) and don’t want to start on the actual project until I get some clarity on this. Any advice or pointers to the best 某社区 clips are appreciated. I am a English style knitter, so if you find some good ones showing English style, even better\! Thank you in advance\!\!\!

2. **发言者 2**（回复第 1 条）：Hello.  It’s good to see you here again.  
     
   Sorry to hear you’ve been frustrated with your dexterity… one stitch at a time…  
     
   There are a few tops called Crossroads, is it this one with the lovely detail at the split hem?  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Hi 发言者 2,  
     
   Yes, that’s the one\! I was struck by the detail and also that it is a lot of stockinette, which is easier for me to manage\!

4. **发言者 1**（引用未收录发言）：Thank you, 发言者 3\!

5. **发言者 2**（回复第 3 条）：Its a a great choice, the detail really sets it off.  
     
   Cheering you on \(and available for rants of frustration if you need to vent\).

6. **发言者 3**（回复第 1 条）：The markers look more like this:  
     
   \[图片省略\]IMG\_21201920×1630 185 KB  
     
   Placing them either side of the raglan k3, slip 3, k3.  
     
   Do you just have those 4 makers and a BOR marker? Are there other markers placed after the German short rows?

### 讨论 9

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

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vintage Halloween Goes Christmas  
     
   I made this felt owl ornament for \[某参与者\] in the Nerd Games swap. She has tons of cool vintage Halloween images on her Pinterest and I adore the aesthetic. I picked an owl image I liked and drafted my own pattern, but with a festive ruff and hat. I stuck with the more vintage colors though.  
     
   \[图片省略\]PSX\_20261203\_133259\_17963264037741742×2410 1.13 MB  
     
   Process pics:  
     
   \[图片省略\]20261117\_2318371920×2560 1.22 MB  
     
   \[图片省略\]20261118\_2244381920×2560 1.62 MB  
     
   \[图片省略\]20261119\_0126071920×2560 1.25 MB  
     
   \[图片省略\]20261119\_0126191920×2560 1.26 MB  
     
   As you can see in my patterns pic, I wanted to make three ornaments but ran out of time unfortunately.

2. **发言者 2**（回复第 1 条）：Who would have guessed a Halloween motif could work so well for Christmas?  I really love the stitching and detail on the eyes\!

3. **发言者 3**（回复第 1 条）：What a cute ornament\! You absolutely captured that classic Halloween owl, but your ornament looks totally Christmas-appropriate.

4. **发言者 4**（回复第 1 条）：Such an interesting idea \! Your stitching is beautiful\!

5. **发言者 1**（回复第 1 条）：Thank you, 发言者 2, 发言者 3, 发言者 4\!

6. **发言者 5**（回复第 1 条）：Very, very envious\! I love the colors and his stoic expression. This is so great.

7. **发言者 6**（回复第 1 条）：Nice mashup\!

8. **发言者 1**（回复第 1 条）：Thank yoh, 发言者 5 &amp; 发言者 6\!

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Ki某社区: 某社区 for Kindle  
     
   If you have a jailbroken Kindle, you can use 某社区 \(without any browser\!\)  
     
         
       
         
       Repository  
       
         
           
         zearu-aku/Ki某社区  
         
     
       
         
     \[图片省略\]  
     
     GitHub - zearu-aku/Ki某社区: 某社区 for Kindle  
     
       某社区 for Kindle  
     
       
     
       
         
         
       
     
       
     
   Features  
     
   Learn and Review: all reviews, grammar only or vocab only  
     
   Offline mode \(on by default\): download a batch of reviews and answer it without Wi-Fi. The answers are sent when the connection is back.  
     
   Hints: nuance, meaning and translation  
     
   Screenshots  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_16\[数字标识隐去\]×1648 18.7 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_57\[数字标识隐去\]×1648 40.5 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_30\_31\[数字标识隐去\]×1648 51 KB  
     
   \[图片省略\]screenshot\_2026\_12\_08T12\_29\_08\[数字标识隐去\]×1648 41.6 KB  
     
   Please note this is vibecoded. I wanted to try out Claude.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Peter Gabriel  
     
   Really enjoyed listening to Peter Gabriel on Desert Island Discs this morning. He’s been one of my favourite musicians for many years.

2. **发言者 2**（回复第 1 条）：I’m looking forward to listening to that on BBC Sounds tomorrow. He did Tracks of My Years with Vernon Kay on Radio 2 last week, which was very interesting too.  It’s available on both Sounds and BBC i-Player

3. **发言者 1**（回复第 2 条）：Thanks. I’ll have to catchup on that.

4. **发言者 3**（回复第 1 条）：Apparently I’m getting o/I for Christmas on CD so I’m not to buy it or stream it in the meantime\!  
     
   It’s hard to believe he’s 76.  I’m hoping that there will be a tour as there was for I/o.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   高收入通常對應高工時  
     
   以前待過的職場聽過很多家庭失和案例  
     
   簡言之人類很難想像別人的辛苦  
     
   通常都是既要又要  
     
   男的跟薪水比自己低很多的女的結婚  為什麼不找一樣高工時  
     
   因為要女的帶小孩照顧父母  
     
   女的跟薪水比自己高很多的男的結婚  為什麼不找一樣非高工時  
     
   因為要男的高薪  要年薪幾百萬的  
     
   這樣當然沒有交集  雙方都覺得對方虧欠自己  
     
   男的找一樣做過類似職種或同職場的高工時工作的人比較能互相理解  
     
   問題是可遇不可求  類似職種或同職場的高工時女性本來就少  
     
   而且最好要領過高薪的  
     
   才會知道高薪要付出多少代價  知道錢難賺  才不會花錢大手大腳  
     
   甚至會知道自己的配偶可能會比較早死或較容易罹患慢性病\(因為職場看很多案例\)  
     
   才會珍惜而不是一天到晚埋怨  
     
   女的也是找類似職種工時差不多的  
     
   這樣才能理解對方職涯上困境並實現真正家務分工  
     
   現代女性高學歷的很多  加上台灣長期幾十年引進家事移工  
     
   作家務會覺得浪費生命 覺得自己像傭人  這種情況要找的配偶是一起分擔家務的  
     
   那就不能找高工時但高薪的  要這種的深夜下班還做家事太狠了  
     
   如果還是要找高薪的  但又不甘願負擔全部或大部分家務  那就要請傭人跟保母  
     
   但是這樣就不能要求男方出全部家用了  自己的薪水大多都得上繳  
     
   或是只能過合乎自己收入的生活  
     
   不過這樣的話女方可能會覺得  不能同甘那幹嘛找高薪的  找一樣低薪或乾脆不要結婚  
     
   所以最後有些非高薪女性會發現  如果要追求獨立自主公平自信不淪落當傭人  
     
   不要結婚也許是最優選項  
     
   ====  
     
   這篇是我昨天寫的  本來決定不貼了  
     
   不過剛才看到這串最新的文章  覺得還是貼好了  
     
   希望能安慰一些有需要的人  
     
   不是你們或伴侶錯了  是這個社會家庭結構改變  
     
   然而卻要求身處社會中的個人要實現個人生涯成就或展現獨立自主  
     
   這是雙重困境關卡  很多人陷在其中不自知  
     
   這不是任何人的錯  是社會腳本的錯  資本主義的副作用之一

2. **发言者 2**（回复第 1 条）：愛嫌當初幹嘛還嫁？不就貪圖老公當

3. **发言者 2**（回复第 1 条）：初的高薪咩,個人選擇個人擔,妳貪他

4. **发言者 2**（回复第 1 条）：的錢,自然也要承受他的缺點或反擊,

5. **发言者 2**（回复第 1 条）：這種事都是一體兩面的,一個巴掌怕不

6. **发言者 2**（回复第 1 条）：響

7. **发言者 3**（回复第 1 条）：好棒

8. **发言者 4**（回复第 1 条）：賺錢不易 只要男方沒有不尊重女方

9. **发言者 4**（回复第 1 条）：或完全不顧小孩不關心 都還可以，女

10. **发言者 4**（回复第 1 条）：方也要體諒男方，很多事不能兼得

11. **发言者 5**（回复第 1 条）：推，理性分析

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：badpixels removal con Canon 1DX mark II  
     
   With Raw Therapee \(5.10 and 5.13\) I have tried the procedure base on the text file .badpixels to remove undesidered spot \(one o more pixel that I consider problem on sensor, like dust, scratch, etc.\) on a CR2 raw file of a Canon 40D and it works perfectly both for one pixel than a little area of pixels.  
     
   I tried the same identical procedure on a CR2 raw file of a Canon 1DX Mark II \(with the same paramenter of demosaicing\) but it don’t work. I have only some little variation on pixels near the area of interest.  
     
   What can I do?  
     
   Many thanks  
     
   发言者 1

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do i make my arduino uno q into a cyberdeck?  
     
   Hi guys\! I'm kinda new to arduino and i want to make a cyberdeck using the SBC. If you have made one, could you send me a pic of the wiring? Thank you\!

2. **发言者 2**（回复第 1 条）：Are you waiting only for someone who has built this, or would you rather describe in detail what you have in mind, and get help adding these features to create it?

3. **发言者 1**（回复第 2 条）：either is fine

4. **发言者 3**（回复第 1 条）：As a new user, you should read the pinned post 'How to get the most from the forum'. Remember, we can't see through your eyes, so you have to show us what you are looking at. Word salads are not the best way.

5. **发言者 1**（回复第 4 条）：sorry my bad i am new as i said

6. **发言者 1**（引用未收录发言）：某参与者 Thx

7. **发言者 3**（回复第 1 条）：What do you learn if someone gives you the answer?

8. **发言者 3**（回复第 5 条）：Still waiting to see your code \(auto-formatted and in code tags\) plus a hand-drawn wiring diagram.

9. **发言者 1**（回复第 1 条）：发言者 3 im making a sbc there is no code.

10. **发言者 3**（回复第 9 条）：SBC, do you mean Single Board Computer? If there is no code, it makes a great paperweight. Good luck.

11. **发言者 4**（回复第 1 条）：What would be the purpose of your personal cyberdeck? Are you going for a cyberpunk look or a more conventional looking deck?

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：十七个闹钟，明日我必早起呀\( \`д´\)  
     
   晚安大家

2. **发言者 2**：\( ｣ﾟДﾟ\)｣＜快起床大肥猪，你迟到了！

3. **发言者 3**：\( ｣ﾟДﾟ\)｣＜快起床大肥猪，你迟到了！

4. **发言者 4**：\( ｣ﾟДﾟ\)｣＜快起床大肥猪，你迟到了！

5. **发言者 1**：･ﾟ\( ﾉд\`ﾟ\)你们好坏害我以为迟到了

6. **发言者 1**：睡不着\( ´\_ゝ\`\)

7. **发言者 5**：ﾟ ∀ﾟ\)ノ来讲个睡前故事，从前有座山，山里有座庙，庙里有个小和尚和老和尚，老和尚对小和尚说：

8. **发言者 6**：恐怖小知识之某些手机闹钟又重复响铃功能  
     
   如果重复时间和另一个闹钟重合了，那么两个都不会响  
     
   别问我怎么知道的

9. **发言者 1**：苏醒  
     
   根本没用到闹钟嘛

10. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   你吓到我了\(;´Д\`\)

11. **发言者 1**：今天还是十七个闹钟，要早起呀

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近做了个叫「听径」的小网站。比如听完伍佰的〈夏夜晚風〉，顺着他的作词署名，就能逛到莫文蔚的《一朵金花》。  
     
   欢迎随便逛逛。\[链接\]\(\[链接隐去\]

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Anyone running zoekt for code search on a large scale?

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OSM Africa Community Consultation: Camps Project  
     
   Dear African OSM Community,  
     
   We have just started a community consultation for mapping long-term formal refugee camps. We started the thread on the General category, as it’s a worldwide project, but I’m posting here too, as Africa has a large percentage of the camps.  
     
   Please follow the consultation and discussion at  
     
       
       \[图片省略\]  
         
         OSM Community Consultation: Camps Project General talk  
         
     
       
     
       
       Dear 某社区,   
   We at the Camps Project would like to consult the OSM Community before starting our Organised Mapping campaign.   
   About the project   
   Long-term formal refugee camps are understudied, yet they affect millions of people and raise complex social and political challenges. Research shows that spatial information can play an essential role in improving living conditions. Camps is a research project funded by the European Research Council \(ERC\) that aims to provide detailed…

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Welcome to the all new Bluefin

2. **发言者 2**（回复第 1 条）：Oh, did they finally drop the terrible "indie cloud native" tagline? I can't remember if that was specifically bluefin or some other universal blue based distro.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Opening a file gives error 12. What does it mean?  
     
   Godot Version  
   v4.7.2.stable.official \[ed1daf0bf\]  
     
   Question  
   Hi, I’m making an app that uses Godot as its engine. It’s a keyboard running on a Raspberry Pi connected to my PC via USB.  
     
   To actually write anything to the USB, I need to open and write to the /dev/hidg0 file. Thing is, when I try to use FileAccess.open\(\), it returns error 12, even with sudo.  
     
   What does error 12 mean? Like, can’t open file, because of what? I’m genuinely confused.

2. **发言者 1**（引用未收录发言）：\[图片省略\]image1066×425 43 KB  
     
   This is running on a \[某参与者\] script, in the editor. It ran once with the old code \(without error\_string\(\)\), and once with the new code \(with it\).  
     
   Like, I’m just really confused lol  
     
   Edit: This is running on the Pi itself, btw, not on my computer.

3. **发言者 2**（回复第 2 条）：What happens if you run stat /dev/hidg0 in a terminal? a normal file will be marked regular file, special files may not be supported by Godot, but I’m not sure

4. **发言者 1**（回复第 1 条）：Worst case scenario, I’ll do OS.execute\("echo", \["-ne", packed\_string, "&gt;", "/etc/hidg0"\]\), but doing it with the FileAccess would be the cleaner way…  
     
   \(I can’t test if the echo method works rn, I’m ending my day, it’s time to sleep\)

5. **发言者 3**（回复第 4 条）：Pretty sure that calling echo through OS.execute like that won’t work, because it’ll interpret the “&gt;” as a literal argument.  Output redirection is a function of the shell, not of the echo program, so you’ll need to do something like this if you want to use OS.execute:  
     
   OS.execute\("sh", \["-c", "echo -ne %s &gt; /etc/hidg0" % packed\_string\]\)

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Uploaded albums not showing in Navidrome  
     
   What app is this about, and its version: Navidrome 0.65.0~ynh1  
     
   What YunoHost version are you running: 12.1.43 \(stable\)  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   I have uploaded two new albums to my …multimedia/share/music folder. Always, before, a quick scan will show the albums immediately. This is not the case with these two new albums. I have done full scans and I have checked that they appear in the Nextcloud shared multimedia folder and they do. An album I added the previous day is showing up normally.  
     
   I am at a loss to understand what I am doing wrong. There was a Navidrome update this morning.The log below is from the update.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：BA25 Factory - procedural  
     
   Hi there,  
     
   For this theme I decided to make a procedural cake factory using geometry nodes, as I wasn’t sure what else to do\!  
     
   I started by making a conveyor belt, this wasn’t that difficult, I started wide a node group that contained a cylinder and some math nodes to calculate it’s position and size  
     
   \[图片省略\]image1917×957 75.8 KB  
     
   I then created the actual belt for it, this was a bit harder but with some more math nodes and some curves it wasn’t as difficult as I anticipated.  
     
   \[图片省略\]image1915×956 102 KB  
     
   For the cake I took inspiration from my own 10 cubes entry for the theme cake, I just recreated it procedurally in geo nodes. This was very easy, just a lot of cube and transform geometry nodes.  
     
   \[图片省略\]image1917×957 127 KB  
     
   I then used a mesh line and mesh to points node as the points input for an instance on points node to instance my cakes.  
     
   \[图片省略\]image1917×527 48.1 KB  
     
   For the materials I stuck with the same ones I used for the 10 cubes entry, using a set material node to assign them. Lighting was also very simple, just a few area lights.  
     
   \[图片省略\]image1920×1080 1.32 MB

2. **发言者 2**（回复第 1 条）：Very nice\!  
     
   Now, can you animate it?

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: 此文已刪除  
     
   \[引用未收录发言\]  
   :  
   :

2. **发言者 2**（回复第 1 条）：怪怪的,問題不太像是因為第二胎是女兒...

3. **发言者 2**（回复第 1 条）：\[链接隐去\] 七年前文章

4. **发言者 2**（回复第 1 条）：\[链接隐去\] 四年前推文,好像都還好啊

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Blue Mandrake Plush  
     
   This is my second crochet project\! I found this quick mandrake project and went for it\! I ran out of the blue I was going to do because I was just using scraps so I just transitioned a couple times to a darker blue.  
     
   \[图片省略\]IMG\_20261208\_2100034491920×2550 1.07 MB

2. **发言者 2**（回复第 1 条）：So darn cute\! And the multiple shades of blue look completely intentional.

3. **发言者 1**（回复第 2 条）：Thank you\!\!

4. **发言者 3**（回复第 1 条）：Really cute\! :heart\_eyes:

5. **发言者 4**（回复第 1 条）：:scissors: :yarn: :heart: :sewing\_needle: :pencil:  Congratulations\!  Your Blue Mandrake Plush is a Featured Project this week\!  :pencil: :sewing\_needle: :heart: :yarn: :scissors:

6. **发言者 5**（回复第 1 条）：Eee\! So cute\! Um…STS?

7. **发言者 6**（回复第 1 条）：adorable\!

8. **发言者 7**（回复第 1 条）：I like the ombre look of it\! Completey adorable\!

9. **发言者 8**（回复第 1 条）：So cute\!

10. **发言者 9**（回复第 1 条）：It’s adorable\!\!\! I love the little leaves on his head.

11. **发言者 10**（回复第 1 条）：I love the feathers and the varigated blue is perfect.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Changing username?  
     
   Does anyone know how to change your username? I looked in settings, but there is no edit icon next to username.

2. **发言者 2**（回复第 1 条）：You might have to change it on the main website \(found it in settings then account\) setting and maybe then it overwrite it on the forum but really not sure about it.  
     
   Might not be possible.

3. **发言者 3**（回复第 1 条）：You can change it, just somehow it takes ages to be visible. I did it. Don’t remember the exact process and first nothing changed, but after some time, I saw that name tags showed the new name.

4. **发言者 1**（回复第 2 条）：My username on the main site and here are different, so it seems they’re independent of each other :frowning:

5. **发言者 4**（回复第 4 条）：Do you want it to match your site one?

6. **发言者 1**（回复第 5 条）：Yes please. if that’s possible\!

7. **发言者 4**（回复第 6 条）：Looks like it is already. It just has the 1 on the end because there is another user with 发言者 1 as their username already.

8. **发言者 5**（回复第 1 条）：More context – when you create a forum account, you are given a grace period \(1 week or something AFAIR\) where you can change your username.  
     
   When that period ends, an admin needs to update it for you.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：And another one gone - Kevin Godley RIP  
     
   Loved 10cc’s early stuff. Saw them at Manchester Uni in the early ‘70s.

2. **发言者 2**（回复第 1 条）：Very talented person.  Saw him with 10CC at Knebworth when the odds were stacked against them, post the triumph of Skynyrd and before the Stones, who on the day were all over place.  10CC were tremendous, quite excellent.

3. **发言者 3**（回复第 1 条）：When they were first around in the 70’s they sounded fresh and new, and brought clever lyrics \( and art\) to the pop genre. Loved them, \(but I’m not in love\).  
     
   RIP

4. **发言者 4**（回复第 1 条）：Sad news,  Godley was great in 10cc and such an innovative talent. 10cc albums feature highly among my collection as do Godley &amp; Creme albums that came after they left, particularly like Ismism.  
     
   RIP.

5. **发言者 5**（回复第 1 条）：Sad news, R.I.P Kevin Godley.

6. **发言者 6**（回复第 1 条）：Indeed another gone, the 70s was a unique music era and 10CC epitomised it.

7. **发言者 7**（回复第 1 条）：A masterpiece.  
     
   \[图片省略\]IMG\_0844894×863 45.7 KB

8. **发言者 8**（回复第 1 条）：Very sad news. An extremely talented singer and songwriter. RIP Kevin.

9. **发言者 9**（回复第 1 条）：Sad news.  One of my sisters was a big 10CC fan and so I grew up steeped in their music, particularly Sheet Music, Original Soundtrack, and How Dare You \(great Hipgnosis cover art on that one\). This morning I have been reading about Godley’s music video work - some great ones in there\!

10. **发言者 10**（回复第 1 条）：Sad to see another talented musician leave us. I saw 10cc a couple of times. Wonderful gigs. Yet again I find myself remembering a young musician with immense talent as if they were still young. A symptom of growing old I suppose. RIP Kevin. It’s safe to say your music touched many a life.

11. **发言者 11**（回复第 1 条）：Sad news indeed. Saw Graham Gouldman very recently and no hint of any problems of health for Kevin Godley, with some reminiscences and chat about their GG/25 recent work. Their last filmed work was with BBC orchestra last year…….Kevin was in fine voice……r.i.p

### 讨论 29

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

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[問題\] 所有抱怨先生的太太都不敢回答的問題  
     
   看到原PO這篇，想用自己的經歷來回一下。  
   婚前大家看條件、看收入、看相處契不契合，其實都很正常，因為沒走進家庭生活前，很  
   多事情本來就很難靠「想像」去驗證對方是不是好爸爸。但婚姻真正見真章的，往往不是  
   婚前他點了哪些技能點數，而是進入家庭後，兩個人有沒有「互相」的共識。  
   以我自己為例，我先生平均月收大約20萬，（八半到四半的上班族）我大概四萬。剛結婚  
   有小孩的時候，家裡分工  
   非常明確：我包辦家裡所有大小事跟照顧小孩，先生專心在外面賺錢養家、扛起所有家庭  
   開銷。那時候我完全不覺得辛苦，甚至樂在其中，因為我覺得他把經濟扛好、我把家顧好  
   ，夫妻本來就是各自發揮、彼此成全。  
   但人生有時候會有意外。2020年我生完二胎後發生腦出血，身體狀況一夕之間改變，原本  
   熟悉的節奏全部被打亂，家裡的分工也只能被迫重新洗牌。從那之後我們角色互換，他接  
   手了許多原本由我處理的大小事，甚至除了兩孩之外，還多了一個癱瘓的我，過程中沒有  
   任何怨言，也沒有覺得「這本來不是我的工作」。  
   回頭看，其實不是每個高收入或某方面條件好的人，就一定沒點數當好丈夫、好爸爸；也  
   不是所有分工都必須在婚前就用條件表列出來。真正決定一段婚姻能不能走得長久的，是  
   在順境時彼此體諒對方的付出，在逆境或變故來臨時，願意放下原本的舒適圈一起扛。  
   抱怨的背後，很多時候其實不是後悔當初沒挑好，而是覺得「只有自己在撐、沒有被看見  
   」。只要兩個人都還願意為這個家補位，分工怎麼調整，其實都可以走下去。  
     
   \[引用未收录发言\]  
   : 常常在一些類似靠北婚姻的社團，甚至是小女網紅，  
   : 看到有些太太抱怨類似這樣的事情：  
   : 先生下班後坐在沙發上滑手機，小孩不管不顧，好像還在過單身的生活一樣。  
   : 就是類似這樣的抱怨  
   : 其實我都會在底下問她們一句話，但從沒有看過一個人敢正面回答的。  
   : 請問您婚前的擇偶條件是什麼：  
   : 身高，體重，五官，工作收入，興趣合不合，談話是否幽默等等，  
   : 請問你有把當一個好爸爸好丈夫的必要條件納進去嗎？  
   : 當一個男人把技能點數全點在你說的那些之後，他還有多少點數可以繼續點在當一個好  
   丈  
   : 夫與好爸爸身上？  
   : 如果有這種男人，應該也輪不到你撿吧

2. **发言者 2**（回复第 1 条）：換位思考,當老公一直嫌老婆賺太少無

3. **发言者 2**（回复第 1 条）：法多扛生活開銷時,誰的問題比較大？

4. **发言者 2**（回复第 1 条）：與其整天抱怨對方,不如發現和珍惜對

5. **发言者 2**（回复第 1 条）：方其實也有更多隱藏付出的部分

6. **发言者 3**（回复第 1 条）：清流

7. **发言者 4**（回复第 1 条）：你遇到好老公

8. **发言者 5**（回复第 1 条）：嗯，沒錯，就是兩件事，對家庭有責

9. **发言者 5**（回复第 1 条）：任感跟那些條件本來就是脫鉤的，反

10. **发言者 5**（回复第 1 条）：之也一樣

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problem with understanding duplicate images in darktable  
     
   It has been my experience, as well as my understanding, that If I use the duplicate function in dark table’s light table, I will get three files associated with a raw image: the original raw file and two XMPs. The XMPs will differ in name by the inclusion of the character string ‘-01’, or something like that, in the file name.  They will also have version number differing by 1. But today, as a result of exploring alternative methods of culling in Darktable, I have found a number of folders in my image portfolio where there are two raw images with very similar names, differing only by the inclusion of ‘-01’and 2.xmps with similarly differing names. Are there any circumstances under which dark table would create a duplicate raw image as well as a duplicate XMP file?

2. **发言者 2**（引用未收录发言）：I use the duplicate button in lighttable only and I’ve never seen it create a copy of the RAW.

3. **发言者 3**（回复第 1 条）：‘Copy locally’ puts a raw image duplicate in the cache folder on Linux, so it wouldn’t be that button either. The closest thing I know of would be ‘create HDR’ but the suffix is then -hdr. I don’t think darktable would do this if importing the same image multiple times, even from external sources. I wonder if it was some other software, or a Lua script I’m not familiar with

4. **发言者 4**（回复第 1 条）：What exactly are those filenames of the “duplicate” images? Maybe we can infer something from those to help you.  
     
   I’m pretty certain darktable’s duplicate function is not atfault.

5. **发言者 5**（回复第 1 条）：I’m not familiar with the ;copy&amp;import’ dialog of dt. Maybe it can be accidentally used to copy raw to the same direction or a subfolder of it.

6. **发言者 1**（回复第 5 条）：I doubt it.

7. **发言者 4**（引用未收录发言）：Thats odd.  
     
   Also interesting: 180827\_Lacock\_15\_01.CR2.xmp  
     
   will \(I think\) be handled as the primary XMP for 180827\_Lacock\_15\_01.CR2 and as the xmp for duplicate no. 1 of  180827\_Lacock\_15.CR2…

8. **发言者 6**（回复第 1 条）：Any chance you experiment with different versions of DT and maybe imported a second time…I’m not even sure that would be the result but just curious… Do the file date details provide any hints…

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wave Share Sensor V2 10 DOF  
     
   I own an Arduino UNO and wish to connect a display TFT3.5 , which I have done. And the Wave Share Sensor needs VCC, GND, SDA and SCL. The shield of the display TFT covers all pins therefore it is very hard to reach the pins. I made with jumpers taking out the covers and bending to 90 degrees but then the connections with the TFT fails. I need another way to reach the necessary pins. Is there something made by Arduino to make feasible these connections?. The ISP pins are also covered. Does someone made connections succesfully?

2. **发言者 2**（回复第 1 条）：If we're talking about an UNO R3, and it's a typical "uses most of the pins for its own purposes" display shield, you'll find that A4 \(SDA\) is already used by the shield. So you won't be able to use any I2C devices with it. Not without resorting to software I2C on one of the few pins not used by the shield, at any rate.

3. **发言者 3**（回复第 1 条）：may be worth giving more details of the project?  
     
   if it requires a  TFT with I2C interface have a look at ESP32 based CYD displays which have a ESP32 microcontroller, SD and TFT on a PCB  
     
   main problem is limited external IO but the 4inch has SPI, I2C \( if SPI or I2C is not required can be used as general purpose GPIOs\) and two \(input only\) GPIOs - see temperature-data-logger

4. **发言者 4**（回复第 1 条）：amazon.de  
       
     
       
       \[图片省略\]  
     
   KEYESTUDIO 40 Pin Screw Terminal Shield for Arduino UNO \| Prototype field can be...  
     
   KEYESTUDIO 40 Pin Screw Terminal Shield for Arduino UNO \| Prototype field can be fitted on both sides, pitch 3.5 mm, reset button, D13 LED, 75 x 63 mm, for UNO R3 and R4 : Amazon.de: Business, Industry &amp; Science  
     
       
       
       
       
     €10.44

5. **发言者 4**（回复第 3 条）：If you already have it, you might as well use it.

6. **发言者 1**（回复第 2 条）：Thank you for your reply. Yes I knew it and made a direct connection A4 to reset. But did not solved the problems to find free space for connecting 4 pins required

7. **发言者 1**（回复第 3 条）：Thank you 发言者 3 for your reply. I just want to display values of actual PITCH, ROLL, YAW and altitude provided by the Wave Share. I have an Arduino UNO R3 and wish to use it. I do not know ESP32.

8. **发言者 1**（引用未收录发言）：Thank you . I will check it.

9. **发言者 5**（引用未收录发言）：Yes. You would be able to extend the pins needed for the display, and then leave the open pins from the base level accessible.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：学生好像真的变少了，一个在公立小学教学的朋友说因为没有学生所以开始降工资了

2. **发言者 2**：\(　ﾟ 3ﾟ\)生育率低了呗，学校没小盆友很正常

3. **发言者 3**：公立学校降工资是趋势，和学生变少关系没那么大，只是两件事一起发生了

4. **发言者 4**：我家附近幼儿园倒了好几个了，周围县城的小学也没什么人上了。人口透支的后果来了

5. **发言者 5**：老家附近原本有四个小学，现在缩成一个了。幼儿园真的是四处找孩子。不只是出生率减少，跟人口被大城市虹吸也有点关系吧

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：做了个网页小游戏《\[Emoji 融合小厨房\]\(\[链接隐去\]  
     
   这个游戏比较独特的地方，在于我把不同游戏的长处揉进了一套原创机制里，而且做得足够直观、简单。现在的很多网页小游戏，包括以前在平板上玩过的一些游戏，实在太烧脑了，我觉得它们肯定有拉高用户留存度的考虑，但我想反其道而行之，完全不在乎什么留存率指标，一心只想把游戏体验做好。我说说它为什么解压，游戏里模拟了真实的物理碰撞，食材撞到一起会弹开，有时还会把旁边的食材也撞出去。本来只瞄准了一组，结果好几组食材同时合成了，经常能碰上这种没料到的场面，看着挺过瘾，就挺解压的，所以我就干脆把它定位成了舒压小游戏。  
     
   再就是这游戏玩起来够简单，不费脑子，哪怕上了一天班或者学累了，打开也能直接玩。每关的食物、通关文案和小彩蛋也都是花了心思重新设计的，玩到后面不会觉得重复。虽然有过关奖励，但我没做那些催人一直玩下去的机制，就是随玩随走。  
     
   再说说我自己折腾的独创部分。美术素材方面，我用了一部分 Twemoji，又在这个基础上做了扩展和二次创作。比如 Twemoji 原版只有一片西瓜🍉，我就自己画了一整颗西瓜，游戏里可以用好几片西瓜去合成。音乐则是全部原创的，先是我在 MIDI 键盘上摸出一段自己觉得不错的旋律，再用一个叫 BeepBox 的网页小工具给它加节奏，每一小段循环都搭配了不同的音色，既有音乐盒也有合成器。前前后后反复折腾了半天，最后听着确实很有那种解压音乐的感觉。  
     
   \[点这里试玩《Emoji 融合小厨房》\]\(\[链接隐去\]  
     
   欢迎大家摸鱼时点开玩两把，如果觉得哪关角度太刁钻或者手感哪里怪，直接回复反馈就行。

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Are Hash Algorithms Compromised?  
     
   With all this talk about AI lowering the effort to compromise encryption and post quantum cryptography does this conversation extend to hash algorithms? For example should we be worried about holes in BLAKE or SHA3? Should we be worried AI will find new collisions?

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What type of UUID should I use? \(2025\)

2. **发言者 1**（回复第 1 条）：Some older discussion \(on a different article\) about UUIDv7: \[链接隐去\]

3. **发言者 2**（引用未收录发言）：Too late to edit, I should have written that as: A 00 prefix would be between January 1970 and November 2004.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Yunohost-portal 13.0.3 continuously re-directs  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 13.0.11  
     
   How are you able to access your server: SSH  
     
   Describe your issue  
   I had an auto upgrade to yunohost-portal 13.0.3 and, since then, I can’t login.  The browser is continuously looping.  Hard to capture logs, but looks like a re-direct loop.  
     
   Share relevant logs or error messages  
   I’ll attach a screenshot if possible.  
     
   \[图片省略\]Screenshot 2026-12-10 at 07.24.303410×2200 434 KB

2. **发言者 1**（回复第 1 条）：I found the previous version in /var/cache/apt/archives/yunohost-portal\_13.0.2\_all.deb so I installed that and the portal stopped looping.

3. **发言者 2**（回复第 1 条）：Hello, it may be related to \[fix\] auth middleware: honor r= redirect when already logged in by 发言者 4 · Pull Request \#51 · YunoHost/yunohost-portal · GitHub

4. **发言者 3**（回复第 2 条）：Try in a private window or after clearing cache and see if this persists

5. **发言者 4**（回复第 1 条）：发言者 1 We’ve been getting similar reports. There’s a potential fix pending review but I’ll revert in the meantime.

### 讨论 38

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

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is it possible to modify the shape or normals of Geonode hair curves?  
     
   I’ve going on and off with hair in Blender for very stylized characters and I often find the hair solutions disapointing. Everything seems to be extremelly focused on rendering realistic hair/fur, but I wish to manipulate it for stylized purposes.  
     
   Best I’ve achieved is manipulating the normals by having it copy the normals of the emmiter mesh, but I find that is not enough and tends to break apart in many lighting situations.  
     
   So, I want to know if there are more solutions out there? Or if the option for characters that are supposed to have fur, is to always model it by hand or just basic texture painting.

2. **发言者 1**（引用未收录发言）：I had already watched those, and the first one is basically my setup, the second one is entirelly different by scattering smaller objects transfering normals.  
     
   Again, I do not believe this to be a lighting issue. The hair sshading breaking in Cycles is irrelevant of the lighting and composition. You turn on a light and it breaks.

3. **发言者 2**（回复第 2 条）：\[图片省略\] 发言者 1:  
     
   Again, I do not believe this to be a lighting issue.  
     
   It’s an artistic issue, not a technical one and without the lighting you cannot move forward anyway. Lighting is definitely an issue. Don’t get attached to what you have, you will have to experiment and to try different things many times.

4. **发言者 3**（回复第 1 条）：\[某参与者\] forgive for pinging, I think I remember you know exactly how to do this? with grass, which should be the same

5. **发言者 4**（回复第 1 条）：\[某参与者\]  
     
   Also I think was playing with hair normals and light accumulation nodes?

6. **发言者 1**（回复第 3 条）：IT IS a bug. And it has been reported already: \[链接隐去\]  
     
   And it mentions a solution which is turning off light tree, which has indeed fixed my shading issue.

### 讨论 40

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

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[心情\] 雙胞胎姐姐懷孕  
     
   如題，她懷孕後我一直夢到自己也懷孕了，  
   以前我一直覺得雙胞胎沒有什麼共感，  
   但現在發現好像還是有的，  
   不知道有沒有人有相同經歷  
   -----  
   Sent from 某社区X on my Android

2. **发言者 2**（回复第 1 条）：? 鬧版

3. **发言者 3**（回复第 1 条）：去媽佛

4. **发言者 4**（回复第 1 条）：沒有，婚姻點咧？難道你要共享老公？

5. **发言者 5**（回复第 1 条）：該不會你姊夫認錯人

### 讨论 42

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

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Question about SRS  
     
   Hi All  
     
   I am new here, just discovered this after a year on WaniKani. It’s great. I am using the iPhone App. My question is when I get an answer wrong it highlights it in red. Then I click to reveal the correct answer. Then, if I type over my original answer with the correct answer and press send, is the database recording that as me getting it right rather than wrong? The reason I am confused is because I see \(from example\) “Seasoned 1” going to “Seasoned 2” in the top right corner and turning green. To make sure the database records my answer as wrong do I instead need to carry on without putting in the correct answer and then come back to review it as part of the “wrap up pending” instead?  
     
   Thank you\!

2. **发言者 1**（回复第 1 条）：Thank you\!

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[問題\] 怎麼辦我好無聊  
     
   本來不想上某社区了 我有八千封信說我超出不給玩  
   剛剛我一口氣全刪光才進來  
   每一天我都好無聊  
   現在家裡混吃等死  
   爸爸一月給我兩萬五  
   老公賺四萬出  
   我現在好想買茶葉跟西瓜酒  
   但沒預算  
   哭哭

2. **发言者 2**（回复第 1 条）：反串嗎？

3. **发言者 3**（回复第 1 条）：？？？

4. **发言者 4**（回复第 1 条）：好爽喔

5. **发言者 5**（回复第 1 条）：兩萬五沒預算？

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：根据 banana 3.0 的特性做了一个编辑器，可以拆图，生成 3D 模型  
     
   \[在线编辑器\]\(\[链接隐去\] · \[GitHub 源码和实录\]\(\[链接隐去\]  
     
   在线编辑器 注册可以领取积分，自己使用需要自备生图 key

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: MxNiceEditor- An open source desktop C\+\+/Qt6 Markdown Editor

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Which database object belong to which middle/output osm2pgsql schema?  
     
   I have inherited a database with the osm2pgsql replication of full OSM planet data, no custom styles.  
     
   All objects are currently in the public schema, I have also noticed the users created additional tables that are not coming from the OSM.  
     
   I would like to move the database objects to other schemas. The documentation suggests there are three possible schema names that can be used:  
     
     --schema SCHEMA                     Database schema \(default: 'public'\).  
     --output-pgsql-schema SCHEMA        Database schema for pgsql output tables \(default: setting of --schema\).  
     --middle-schema SCHEMA              Database schema for middle tables \(default: setting of --schema\).  
     
   How can I identify which objects belong to the output and middle schema so that I can move them out accordingly? Of course we need not only tables but indexes, sequences, etc.  
     
   The replication was running using osm2pgsql-replication 1.6.0 so far. Working on an upgrade.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Et tu .NET?

2. **发言者 2**（回复第 1 条）：The actual CVE: \[.NET Framework Remote Code Execution Vulnerability\]\(\[链接隐去\]  
     
   TL;DR: if you run a dotnet framework server either update it or shut it down. People are actively exploiting the bug.

3. **发言者 3**（回复第 2 条）：Although only legacy .NET Framework. Also weird that I get HTTP 429 errors using Firefox with your link. Partially loads before a full-page error, nice.

<!-- samples:end -->

