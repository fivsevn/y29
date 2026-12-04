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

<!-- intake-request:intake-9c8ce84ebaaa4aaea4e0f05685897547 -->
<!-- samples:start -->

采集时间：2026-12-05 01:08:07（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：First ski touring of the year  
     
   Hi this is my first contribution I’m playing with darktable and I would love to have any advice or remarks \!  
     
   Here is what I’ve made  
     
   \[图片省略\]\_DSC1444\_023724×4655 3.9 MB  
     
   And the original file  
     
   \_DSC1444.NEF \(26.7 MB\)  
     
   \_DSC1444.NEF.xmp \(18.1 KB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.

2. **发言者 2**（回复第 1 条）：Hi 发言者 1  
     
   Welcome to 某社区\! I think you have a very nice photo here. :grinning:  
     
   For jpeg images, the practice here is to compress the file to &lt; 1 MB.  Of course, that is not possible with raw files.  Since you are new, you may not be able to edit your post, so keep this in mind for the future.

3. **发言者 3**（回复第 1 条）：Hey, welcome to the board\!  
     
   That is a great shot, I think your edit is fine as it is, here is my slightly “vintage film” inspired take.  
     
   Running dt 5.7.0\+ with the spektrafilm module and the “usual” bells and whistles; if youre using the stable version \(5.6.2 or earlier\), the .xmp file is not gonna work and will crash your darktable.  
     
   \[图片省略\]\_DSC1444887×1332 566 KB  
     
   \_DSC1444.NEF.xmp \(18.1 KB\)

4. **发言者 4**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Hi this is my first contribution I’m playing with darktable  
     
   Hello \[某参与者\] welcome here and what a beautiful entrance this is. Without any doubt you’ll soon get very different approaches to your picture.  
     
   Keep on playing\!

5. **发言者 5**（回复第 1 条）：Lovely shot\!  
     
   \[图片省略\]\_DSC14442000×2718 1.81 MB  
     
   \_DSC1444.NEF.xmp \(26,1 KB\)

6. **发言者 6**（回复第 1 条）：\[图片省略\]Skiing\_PIX1472×2058 648 KB  
     
   \(Almost\) Black and White…

7. **发言者 7**（回复第 1 条）：FerrumPix and GIMP  
     
   \[图片省略\]\_DSC1444\_fx FerrumPix and GIMP \(jpegli\)2667×4000 1.29 MB

8. **发言者 8**（回复第 1 条）：I like when snow looks blindingly bright.  
     
   \[图片省略\]\_DSC14441277×1920 730 KB

9. **发言者 4**（回复第 1 条）：Not an easy one. Warmed the snow in the sun, desaturated the shaded snow in the foreground, amongst others…  
     
   \[图片省略\]\_DSC1444\_0\_011698×2400 895 KB  
     
   \_DSC1444.NEF.xmp \(39.8 KB\)

10. **发言者 1**（回复第 2 条）：Hello, thank you  
     
   Sorry I did not understand that &lt; 1MB was needed I will be careful next time

11. **发言者 5**（回复第 1 条）：\[图片省略\]\_DSC14442000×2718 1.77 MB  
     
   \_DSC1444.NEF.xmp \(27,3 KB\)

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\] 徵旅伴  
     
   想徵個紅粉知己 先簡單自介 180/82/47 TPE 資訊業  
   喜歡自由潛水 也喜歡旅行 曾經獨旅好幾個城市  
   之前有找到一個伴 但最後他交了男友 所以她決定離開我們這段關係 我也祝福他跟她男  
   友 所以再也沒有聯絡 如果你也喜歡在戶外跑跳 喜歡輕旅行 想先挑但輕旅行 再來挑戰  
   朝聖之路 如果你也有興趣 或許我們的緣分就會開啟 我們可以先找個咖啡廳坐下來聊聊  
   彼此的想法 如果你看到這裡還沒滑走 歡迎來信 :DD

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making multi threaded code for Nano BLE 33  
     
   I have been getting a compiler error on simple code:  
     
   \#include &lt;Arduino.h&gt;  
   \#include &lt;Arduino\_Threads.h&gt;  
   //\#include &lt;mbed.h&gt;  
   //\#include &lt;rtos.h&gt;  
   //\#include &lt;thread&gt;  
     
   void thread\_task\(\) \{  
       while \(true\) \{  
           // Your task code here  
           mbed::this\_thread::sleep\(1000\);  
       \}  
   \}  
     
   int main\(\) \{  
       mbed::Thread t1\(thread\_task, mbed::osPriorityNormal, 4096, "Task1"\);  
       t1.start\(\);  
       while \(true\) \{  
           // Main thread work  
       \}  
   \}  
     
   get following when building the sketch:  
     
   Compilation error: 'mbed::this\_thread' has not been declared  
     
   Also have seen numerous errors where it cannot find thread object.  
     
   Ny help out there?

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有哪个手机系统的默认日历可以跳转到像13世纪这种古代的时间吗？ \(\`・ω・´\)  
     
   像是小米的好像只能跳到1901年，再往前的就跳不了了。  
     
   我有两个问题：①如果穿越回过去，且你不管是用什么方法，反正确认了穿越到的具体时间，你手机上有能跳转到该时间的现代日历，那么这个日历可以起到什么作用？  
     
   ②为啥手机的日历可以跳回到1900这么远？这个是因为技术原因导致的还是根据需求设计的？我想象不出现实中会有谁需要用手机自带的日历来看这么远的日期。

2. **发言者 1**：感觉更像什么15到20分钟的视频的选题，而不是该发在某社区的问题 \|ー\` \)

3. **发言者 2**：这种很明显已经有人问过的问题，问ai立等可取吧\( ﾟ∀。\)

4. **发言者 3**：1 没什么用，秒表这种精确计时可能还有点用,除非你这个日历上记录了历史事件  
     
   2 历史包袱

5. **发言者 1**（回复第 3 条）：\[引用第 3 条\]  
     
   说白了也不是想知道答案，而是期待会有一个风趣可爱的肥肥给出一个有趣的回答。  
     
   这就跟坐在教室里听高中老师上课，与被锁在一个没人找得到的地方，听一个除了手上的黑丝带花边手套和黑色小短袜外全身赤裸的黑长直齐刘海的红瞳同级生跨坐在你的大腿上用教鞭一边戳着你的奇酷比一边上课完全不一样是一个道理，场所和人物是有很大影响的。

6. **发言者 4**（回复第 5 条）：\[引用第 5 条\]  
     
   答案不知道，但是多说点，要出来了\(\`ヮ´ \)

7. **发言者 1**（引用未收录发言）：\[引用未收录发言\]  
     
   格里高利利 \( ´∀\`\)

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Linear Types Assume Convergence

2. **发言者 1**（引用未收录发言）：Yeah, it’s curious. \[Niko wrote about “must move” types\]\(\[链接隐去\] which do what you want, but Yosh seems more interested in the “must consume” requirement and various ergonomic issues. I can’t easily tell if \`impl \!Drop\` is still part of the plan.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Retro Street Cup — looking for Android playtesters for a 7-a-side arcade football game  
     
   I’m making Retro Street Cup, an arcade football game in Godot. It’s 7-a-side with special moves. You can jump into a quick match or build your own team and take part in events in career mode.  
     
   \[图片省略\]  
     
   I’m looking for Android players to try the closed test. If you have time for one quick match, I’d love to hear how the touch controls feel. Was anything confusing in the menus or on the pitch? Feel free to reply here with whatever stood out.  
     
   How to join  
     
   Use the same Google account for all three steps.  
     
   Join the Google Group.  
     
   Opt in to the closed test.  
     
   Install Retro Street Cup from Google Play.  
     
   If you can, please stay enrolled in the test for 14 days. Thanks for giving it a go\!

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Spotify Wrapped  
     
   Please go easy on me :rofl:  
     
   \[图片省略\]1000034948713×1315 245 KB  
     
   This is my Spotify top artists/top songs for the year. Anyone else brave enough or foolish enough to post theirs?

2. **发言者 2**（回复第 1 条）：I never look but… why the worry? 1, 4 and 5 are excellent. Don’t know the others so can’t comment.

3. **发言者 1**（回复第 2 条）：Have a look, go on I dare you :grin:

4. **发言者 3**（回复第 1 条）：Here you go, I’m not a very frequent Spotify listener …  
     
   \[图片省略\]IMG\_9087827×1407 440 KB

5. **发言者 1**（引用未收录发言）：It’s a bit of fun. My listening age was 22, unlike my sons. Their listening age, 52 and 74 and their age’s are 31 and 29. They obviously need to get down with the kids :laughing:

6. **发言者 4**（回复第 1 条）：\[图片省略\]Screenshot\_2026-12-04-11-21-41-43\_0438eb925998df20b3482ec25499d226728×1216 228 KB  
     
   Apparently I have a listening twin near Bologna, Italy who also plays Interpol and Klaus Schulze.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Python script to help local agents connect Colab/pod easier with E2EE

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：JLPT practice offline not fully synchronized?  
     
   Hey there,  
     
   I did a JLPT practice test offline but it is still marked as “in progress” even though I did everything - I have a mark for reading and one for listening but the final mark doesn’t show.  
     
   I tried “Re-sync data” but it didn’t change anything - not sure if I missed something when I took the test?  
     
   I know I just need to add up the scores from both parts but I would have liked to have this marked as “done” :grinning\_face\_with\_smiling\_eyes:  
     
   Thank you for your help\!  
     
   \[图片省略\]IMG\_17381206×1674 121 KB  
     
   \[图片省略\]IMG\_17391206×2622 184 KB

### 讨论 10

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

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scootch \| Urban Witch Scooter  
     
   Scootch \| Urban Witch Scooter  
   A fun 3D concept mixing a classic scooter with a witch’s broomstick. Made entirely in 3D, aiming for that stylized 2D hand-painted feel.  
     
   \[图片省略\]WhatsApp Image 2026-12-03 at 22.09.051600×1131 87.9 KB  
     
   \[图片省略\]Scootch \_ Urban Witch Scooter \(42 x 29 cm\)2000×1381 594 KB

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近有个判断，感觉 2027 年 AI 游戏可能会迎来一波爆发。  
     
   现在用 AI 写代码的门槛已经越来越低了，普通人也能做出一个像样的小游戏。但如果想做 3D 游戏，角色、道具、场景这些美术资产还是挺麻烦的。  
     
   所以最近做了一个小站：\[链接隐去\]  
     
   主要功能是把图片、文字转换成 3D 模型，也支持一些模型编辑和优化功能。  
     
   这次产品设计上做了不少减法，没有搞复杂的工作台，打开网页就能上传图片、生成模型、在线预览和下载。收费也采用一次性购买，不搞订阅。  
     
   目前还处于早期阶段，算是提前布局一下 AI 游戏的周边需求。至于这个判断准不准，就交给时间验证了。

2. **发言者 2**：meshy 好像也在做类似的东西 ai for fun  
     
   meshy.ai

3. **发言者 3**：这个对应的网站已经满多了，我觉得你得往 splatting 这个方向走，3d 模型其实有很成熟的解决方案

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 哈日族來說說今年追的日劇吧  
     
   小妹先來  
     
   《第102次求婚》（日語：102回目のプロポーズ）是富士電視台於2026年推出的愛情日劇  
   ，承接1991年經典日劇《第101次求婚》的故事。  
     
   劇情大綱  
     
   故事接續前作主角星野達郎與矢吹薰婚後的故事。30歲的女兒星野光繼承母親成為大提琴  
   家，15歲時母親因病離世，由達郎獨自帶大。  
   被拒絕99次的33歲單身男子空野太陽對光一見鍾情，但光已有鋼琴家出身的名門男友大月  
   音。音因胰臟癌生命只剩三個月而提出分手，太陽得知後協助音完成心願；音病逝後，太  
   陽以螺母戒指對光展開第102次求婚，而父親達郎也面臨對女兒婚事的抉擇  
     
   主要卡司  
     
   唐田英里佳（飾 星野光）  
   石川晟也（飾 空野太陽）  
   伊藤健太郎（飾 大月音）  
   武田鐵矢（飾 星野達郎）  
   田中律子（飾 矢吹千惠）  
   平祐奈（飾 岡村咲良）  
     
   \[链接隐去\]  
     
   本劇的演員都很有名  
   尤其是帥氣的健太郎君  
   \[链接隐去\]  
   \[图片省略\]  
     
   有演過2018年的我是大哥大\(今日から俺は\!\!\)  
     
   說回102次求婚  
   最後真的超感動  
   而且也求婚成功  
   配上主題曲SAY YES  
   是個完美的ENG  
     
   哈日族們來說說今年追的日劇吧  
   版上應該有哈日族吧？！

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A simple question about the Arduino USB-C Hub \(8 in 1\)  
     
   I was wondering if I could cascade a few of the Arduino USB-C Hub 8 in 1 together and still keep all the functionalities of all the hubs. Simply put, I'd like to connect one hub to the board, another to that hub, and yet another to that hub. I'd just like to know if that works before I buy two more hubs.  
     
   Thank you for your assistance.  
     
   发言者 1

2. **发言者 2**（回复第 1 条）：Looks ,Ikea a costly to get more ports. What kind of ports do You really need. Oher devices, other architecture might cost less.

3. **发言者 3**（引用未收录发言）：I don't see a way to use the Arduino hub to expand to more HDMI, ethernet, etc but if you plug a "normal" hub into the USB A 3.0 port you would be able to attach things like keyboard, mouse, thumb drive, etc. That would give you 900 mA of power for downstream as well if I interpret the Arduino data sheet correctly.  
     
   An Arduino representative can give you a more authoritative answer.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：应朋友邀请，替他在某社区代写一串科普  
     
   首先说明，本人玩的外设不算特别多，同时现在竞技的热情也衰退了，更多关注办公  
     
   \( -д-\)哪里不对还请海涵  
     
   鼠标浩瀚，苍茫大地，谁主沉浮……  
     
   \(´ﾟДﾟ\`\)是小白的声音！  
     
   &gt;大佬，我想买一个屌炸酷炫的牛逼鼠标，可以推荐吗？！  
     
   &gt;\( \`д´\)罗Og502！习武之人！  
     
   &gt;炼狱蝰蛇有线！经久耐用！  
     
   &gt;g304！干电池就是正义！  
     
   &gt;十几块买一堆，用坏了也不心疼！  
     
   &gt;双飞燕，达尔优……  
     
   然而事情真的如此简单吗……  
     
   \(´・ω・\`\)

2. **发言者 2**：jmjp！ﾟ∀ﾟ\)σ我真的需要这个

3. **发言者 3**：jmjp

4. **发言者 4**：主播主播（串台了不好意思，还有g3mpro这样双微动切换的静音鼠标吗\( ﾟ∀ﾟ\)  
     
   特喜欢这个设计，还买了达尔优ufo，不过两个的静音微动寿命都好短还不支持热拔插，没用一年就失灵了  
     
   jp

5. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   这个我还真就只知道漫步者的这个\( ﾟ∀。\)，做光微动和机械微动切换的和做电磁微动和其它微动切换的比较多，但是静音切换的我是真不知道  
     
   不过最近有一个千机伞2，它的上盖是可以免卸螺丝方便拆卸的，有微动热插拔，可能能勉强平替吧（可能  
     
   如果要买的话不要买贵了，90多的常价不值，pdd刷刷券可以70拿下，可能可以更低

6. **发言者 5**：popo有便宜好用的鼠标推荐吗\| ω・´\)

7. **发言者 6**（回复第 6 条）：\[引用第 6 条\]  
     
   肥自用一个蜻蜓r1 se 长续航版，挺不错的百元轻鼠标

8. **发言者 7**：微动从来没有成为我换鼠标的第一原因\( ﾟ∀。\)都是用久了鼠标指针在屏幕上乱跳，我手画的是直线，但指针会东闪一下西闪一下，也未必能移动到我想要的地方  
     
   popo，这种一般是什么问题

9. **发言者 1**（回复第 8 条）：\[引用第 8 条\]  
     
   用久了才发现跳的话，很大可能的原因是鼠标是可见光传感器的，可以试着拿棉签擦一下底部传感器，以及用鼠标垫，原理后面可能会讲\(=ﾟωﾟ\)=

10. **发言者 8**：jmjp，爱看

11. **发言者 9**：jmjp

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Play animation from position where previous one ended in AnimationPlayer  
     
   Godot Version  
   godot v4.7.2 stable  
     
   Question  
   How i can play new animation starting from the anim position where previous one was when calling AnimationPlayer.play\(&amp;“some\_anim”\)? These animations have equal duration and fps. I tried to create independent timer that resets every amount of seconds equal to duration and use it modify AnimationPlayer.animation\_position property but turned out that this is readonly property.

2. **发言者 2**（回复第 1 条）：I think you could use the play\_section\(\) function:  
     
       
     
         Godot Engine documentation  
       
     
       
         
     
   AnimationPlayer  
     
     StringName animation\_get\_next\(animation\_from: StringName\) const 🔗 \| Inherits: AnimationMixer&lt; Node&lt; Object A node used for animation playback. Description: An animation player is used for general-purpose playback of animations. It contains a...

3. **发言者 3**（回复第 1 条）：Have you tried seek\(\) in combination with current\_animation\_position?

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2  
     
   Article publié sur :			Torréfaction \#394 : Dune DLC Blood &amp; Ice, retour du PVE dans Arc Raiders, Marvel’s Iron Man et Monster Hunter Wilds Switch 2 - 某社区.fr  
     
   Cette semaine : Dune DLC Blood and Ice, le PvE de retour dans Arc Raider, Appulse, Marvel’s Iron Man, Monster Hunter Wilds Switch 2, Arbor \+ Swift Salamander, Peter Gabriel - O\\I, et Nvidia, des drivers toujours dénoncés...

### 讨论 18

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

### 讨论 19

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

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Anticipation of Focal Scala Utopia Evos  
     
   Hello and goodwill to all my Naim friends,  
     
   I have my long anticipated speakers arriving tomorrow at around 1pm\!  
     
   Oh my goolygoolygosh\! What the hell have I done\! Listening to my system now at full pelt soumds incredible\!  
     
   I have an amazing set up and am very much looking forward to the new speakers. Lol\!  
     
   It has been on the cards for a long time and I have done it\!  
     
   Big Dan has really given it the big one this time with new speakers\! Hopefully they turn up tomorrow guys\!  
     
   Welcome to Big Dan’s cable dressing lab\!  
     
   \[图片省略\]174491920×1440 456 KB  
     
   \[图片省略\]174481920×1440 405 KB

2. **发言者 2**（回复第 1 条）：Incoming Focal Scala Utopia Evos…. That’s quite a pair of speakers, Dan \!  
     
   Good luck with the new arrivals tomorrow :crossed\_fingers::crossed\_fingers:

3. **发言者 1**（回复第 2 条）：Thank you so much\! Big boys coming in\! Can’t wait\!

4. **发言者 3**（回复第 1 条）：Fabulous… good luck from me too\!

5. **发言者 1**（回复第 1 条）：Thank you so much for your support. This is 2nd date booked in so hopefully all goes to plan\!  
     
   Long awaited\! And then the run in as they have been used for 1 hour only\!

6. **发言者 4**（回复第 5 条）：Good luck with them Dan. Do you plan on upgrading after these?

7. **发言者 5**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   And then the run in as they have been used for 1 hour only\!  
     
   That won’t be a problem, get that Russian stuff on you love\!

8. **发言者 6**（回复第 1 条）：Exciting times.  
     
   I love the first listen with new gear and choice of first track is always good fun.  
     
   Anyway I hope you’ve been able to allocate enough time to bond with new speakers tomorrow given is a work day…..

9. **发言者 1**（回复第 8 条）：I am not going into work tomorrow\! I’m self employed and am having problems with the job which I need to review whilst listening to music\! Be back when I can and weather is bad right now…\!

10. **发言者 7**（回复第 1 条）：I hope the speakers arrive on time and the installation goes smoothly.

11. **发言者 1**（回复第 10 条）：Thanks Paul. Much appreciated.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: What's the ROI on your Claude subscription?

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Knit Penguin  
     
   Keeping with our penguin theme this Christmas, I knit a wee penguin for my niece. He is about 6 inches tall. I used safety eyes instead of buttons. And left off the ornament hanger, but otherwise used this free pattern Penguin Ornament Kit - DIY Knitting Project \| KnitPicks  
     
   \[图片省略\]IMG\_20261201\_1430538821920×2560 838 KB  
     
   \[图片省略\]IMG\_20261201\_1428574941920×2560 946 KB  
     
   \[图片省略\]IMG\_20261201\_1428486141920×2560 948 KB  
     
   \[图片省略\]IMG\_20261201\_1428367051920×2560 741 KB

2. **发言者 2**（回复第 1 条）：Wow\! What a cuddly cutie\!

3. **发言者 3**（回复第 1 条）：Adorable \!

4. **发言者 4**（回复第 1 条）：Absolutely and cuddly-ablely adorable\!

5. **发言者 5**（回复第 1 条）：Aww. I bet your niece LOVES him\!

6. **发言者 6**（回复第 1 条）：He’s so sweet\!

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Poll: Indianapolis admin\_level  
     
   Continuing the discussion from Proposal to demote Indiana municipalities to admin\_level=9.  
     
   I see the following options emerging from that discussion:  
     
   Option  
   Townships  
   Indianapolis  
   Included towns  
   Other municipalities  
     
   A. Statewide demotion  
   7  
   8  
   9  
   9  
     
   B. Fractional admin level  
   7  
   7.5  
   8  
   8  
     
   C. Localized demotion  
   7  
   8  
   9  
   8  
     
   D. Township and Indy reversal  
   8  
   7  
   9  
   9  
     
   E. Status quo  
   7  
   8  
   8  
   8  
     
   Which of the above admin\_level schemes for Indiana would you consider acceptable? This is just a straw poll to see where people stand. Select all options that you would find acceptable.  
     
   A. Statewide demotion  
     
   B. Fractional admin level  
     
   C. Localized demotion  
     
   D. Township and Indy reversal  
     
   E. Status quo  
     
   F. Burn it all to the ground.  
     
   0  
   voters

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nix Modules  
     
   This amateur project is “finished” but feedback would be much appreciated. I’m willing to make small adjustments to make it better.  
     
   \[图片省略\]Render31920×1080 2.14 MB  
     
   \[图片省略\]Screenshot1902×1041 387 KB  
     
   Font used: Goldman

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：昨天还正常使用，今早登录直接跳出身份验证。用了无痕浏览器切换 tun 跳过登录时的验证，结果使用模型的时候又跳出账号需要验证。 发短信是发送到 24444 发送失败， 尝试了下人脸 居然过了。。。

2. **发言者 1**：\[链接隐去\]

3. **发言者 2**：你竟然能刷出手机自拍的选项，是不是之前你录过人脸

4. **发言者 3**：\+1 也出现这个问题了。不过我免费的用完了

5. **发言者 4**：\+1 刷脸过了

6. **发言者 5**：扫描二维码

7. **发言者 1**：发言者 2  第一次录 Google 的人脸

8. **发言者 1**：发言者 4  拿到人脸信息下次封号想必是一步到位了。\[链接隐去\]   先凑合用着吧

9. **发言者 6**：我扫描二维码直接就过了呀，没要个人信息

10. **发言者 1**：发言者 6 我扫码是发 244444 验证码，我这运营商发不出去

11. **发言者 7**：只有二维码怎么办 要发送短信

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New Nvidia driver for Linux  
     
   I’m not sure whether this post should go into the software or hardware category…  
     
   There’s a new, apparently reverse-engineered \(with AI help, of course\) Nvidia driver for Linux. It’s early days, and we’ll have to see what the lawyers will have to say about it.  
     
       
     
         \[链接隐去\]  
       
     
       
         
     \[图片省略\]  
     
     GitHub - QuixiAI/nvdriver  
     
       Contribute to QuixiAI/nvdriver development by creating an account on GitHub.

2. **发言者 2**（回复第 1 条）：And soon we’ll have the next gen nvidia chips available on aliexpress…

3. **发言者 3**（回复第 2 条）：And soon we’ll all have a lovely chinese girlfriend…

4. **发言者 2**（回复第 3 条）：Careful, she’ll report back to your wife

5. **发言者 2**（回复第 1 条）：Apologies for the diversion

6. **发言者 4**（回复第 1 条）：Well, there is this:  
     
       
     
         \[链接隐去\]  
       
     
       
         
     \[图片省略\]  
     
     GitHub - NVIDIA/open-gpu-kernel-modules: NVIDIA Linux open GPU kernel module source  
     
       NVIDIA Linux open GPU kernel module source

7. **发言者 5**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   And soon we’ll have the next gen nvidia chips available on aliexpress…  
     
   I am awaiting delivery of some camera adapters from AliExpress :wink:  
     
   Inexpensive adaptors to mount my Nikon and Pentax lenses onto my Canon R7.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 結帳三寶  
     
   是這樣的  
   為了怕久等  
   就先打電話去港都的知名連鎖速食店訂餐  
   排隊領餐時前面是一個二十來歲的小妹妹  
   店員都跟他說多少錢了  
   收銀機也有顯示多少錢  
   店員說剩飲料還沒好  
   去幫她裝飲料  
   她就放空在那邊等  
   也不會先把錢準備好  
   等店員都裝袋好了  
   才在那邊翻包包  
   結果零錢不夠  
   又翻包包再拿一張百元  
     
   \(\#‵皿\)  
     
   還有那種就是排了很久  
   等到他要點餐時  
   才在那邊想要吃什麼  
     
   各位有遇過什麼奇葩的結帳三寶嗎

2. **发言者 2**（回复第 1 条）：注意力不足吧？

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is there any document describing how the app lab discovers a ventuno-q?  
     
   the USB type-c on ventuno-q is connected to qcs8275, right? After login the ubuntu system, is there a process serving app lab on board?

2. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   After login  
     
   Compare vendor ID and product ID... and more. Talking to USB Devices, Start to Finish \(UWP App\) - Windows drivers \| Microsoft Learn and Access a USB Device by Using WinUSB Functions - Windows drivers \| Microsoft Learn

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：五块钱租了一个月xgp，推荐玩卧龙一代还是忍龙二重置\| ω・´\)  
     
   由于下了个地平线6这两个只能二选一了

2. **发言者 1**：通关了忍龙四所以对忍龙二挺感兴趣，但是我又玩完了魂游全家桶因此对卧龙玩法挺感兴趣，所以现在在这两个间很纠结

3. **发言者 1**：刚发现没说清楚\(;´Д\`\)  
     
   地平线吃了我太多流量导致流量告急，现在最多只能花100g下游戏了\( ・\_ゝ・\)

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What are you doing this weekend?  
     
   Feel free to tell what you plan on doing this weekend and even ask for help or feedback.  
     
   Please keep in mind it’s more than OK to do nothing at all too\!

2. **发言者 2**（引用未收录发言）：got any experience with nix \+ macOS? I've been thinking about moving my dev setup to a VM, but the host is Mac. It sounds great in theory, but I worry I'll get lost in details, so curious how this works in practice.

3. **发言者 3**（回复第 1 条）：Hopefully finishing up a freelance project that I have been putting off. It's mostly 3D CAD design that is left, but this is something I have finite patience for.  
     
   So I order to procrastinate on that, I have started submitting security fixes for NixOS packages.

4. **发言者 4**（回复第 1 条）：So I live in pretty far up north and we get like 3 hours of daylight this part of the year so the mood and energy is about as far removed from what you'd call "high energy' as I am from the equator, so I'm fiddling with some gamedev stuff in godot as it's the only thing I can bring myself to do.

5. **发言者 1**（回复第 1 条）：Heading south to visit a friend for the weekend. Much less enjoyable than heading northwards, the roads and countryside I mean, not the friend. 🤪  
     
   Probably more of a chill weekend, catching up on life and lamenting the technical world \(we both work in tech\). Anything beyond that is a bonus.

6. **发言者 5**（回复第 1 条）：Gonna build a NES engine for a particular style of animation. I managed to find a partner and he had a pretty cool idea of a possible game we could get done in 3 months. I liked the novel idea, so I'll start on the engine while he comes up with gameplay ideas.

7. **发言者 6**（回复第 1 条）：Deleting my 14-year old DigitalOcean account for \[reasons\]\(\[链接隐去\] I finally moved everything to NetBSD on Hetzner, after a few unsuccessful attempts \(I had to add \`vesa 0x101\` when booting so I could use the Hetzner console to install NetBSD\).

8. **发言者 2**（引用未收录发言）：TIL about home manager. I’m cat herding a bunch of services and tools in my home lab server, with some stuff like dot files and harness skills, so this looks very interesting. Thanks\!

9. **发言者 2**（回复第 7 条）：Why NetBSD? I’m migrating from Vercel \(reasons\) to Hetzner. I have a hundred-ish small sites/experiments there but with LLMs and a bit of prep it’s going pretty smoothly.

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Help understanding signal connections  
     
   Godot Version  
   4.7  
     
   Question  
   I’m struggling to understand the best way to connect a signal between sibling nodes. I have a door scene that emits a signal when the player enters it and passes an argument with coordinates of where the player should spawn in the next scene when they enter.  
     
   The documentation recommends adding a reference to the node emitting the signal in the player script, but how would that work in a scene with multiple instanced doors? What would be the cleanest way to connect something like this?  
     
   Thank you for any help\!

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Crest, le "notch" qui se la joue couteau suisse  
     
   Article publié sur :			Crest, le « notch » qui se la joue couteau suisse - 某社区.fr  
     
   Fork de L4-Notchbar, embarquant près d’une quarantaine d’outils, Crest est une application gratuite et open source, pour Windows et macOS, logée dans un « notch » discrètement placé sur un bord de l’écran. Pour l’ouvrir, il suffit de glisser la souris dessus, ou d’utiliser un raccourci clavier. Cette « encoche magique » dévoile alors moult outils, tels qu’une télécommande pour votre lecteur audio ou…

2. **发言者 2**（引用未收录发言）：Dans le même style pour macOS il y a GitHub - Ebullioscopic/Atoll: Dynamic Island for macOS · GitHub

### 讨论 33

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

### 讨论 34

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

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Why Aren't You Vibecoding?  
     
   I promise this is a genuine question and not some autistic attempt at asserting technical superiority.Many engineers have been purely vibecoding for years at this point.    
   If you still read or write code manually, I'm genuinely curious why?Is it because your software is too complex? corporate rules? skepticism?It seems clear at this point that in the future we will talk to AI and it will code in a low level language, then explain it to us in english? Yet I still see many extremely smart people working on tools to improve manual code reading/writing. How are they different from those building better typewriters in 1990?

2. **发言者 2**（回复第 1 条）：Anyone not vibecoding is simply not an engineer anymore.

3. **发言者 3**（回复第 1 条）：Because I'm too busy doom-refreshing to see if this NSA news amounts to anything.Like the rest of HN, I'll get back to vibecoding when this all blows over.

4. **发言者 4**（回复第 2 条）：I hope this is sarcasm or elite ragebait

5. **发言者 5**（回复第 1 条）：Because I enjoy writing the code in my style and solving problems with my brain.

6. **发言者 1**（回复第 5 条）：imo "Because I enjoy it" is the best possible answer. I agree."solving problems with my brain" -&gt; the implication is that you're not doing this if you're vibecoding? if so this just seems like you probably haven't vibecoded anything complex yet.

7. **发言者 6**（回复第 1 条）：&gt;It seems clear at this point that in the future we will talk to AI and it will code in a low level language, then explain it to us in English?It doesn't seem that clear to me.What is clear is a lot of mediocre developers are getting a boost from AI and are happy to shout about it at every opportunity. Whether they will still have a job in a year or two is an open question.

8. **发言者 7**（回复第 1 条）：For scientific computing, often times prompting can be a bottleneck when you'd rather just verify an algorithm as you are designing it. Once I'm in the later stages, I'll begin prompting for test suites, performance enhancements, etc., but I find it easier to write the code of what I'm trying to do rather than explaining it to an LLM first.

9. **发言者 8**（回复第 1 条）：Vibecoding went mainstream with GPT-5.1 and Opus 4.5 so "purely vibecoding for years" seems like a stretch.

10. **发言者 1**（回复第 8 条）：this is a uniquely good answer. eg you're converting math into code and that's easier to do manually than explaining the math in english?

### 讨论 36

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

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：First Needle Felted Critter  
     
   This is my second needle felting project and my first critter. \(My first  project was this pin.\)  
     
   I made this using a kit from Living Felt. As you can see, I added some embellishments of my own :smiling\_face:.  
     
   First off, I added detail to the face. I made mitts for hands. The tutorial said he wouldn’t stand, but I wouldn’t stand for that\! And finally, I’m a sucker for a bow tie.  
     
   \[图片省略\]image1920×2560 1.12 MB

2. **发言者 2**（回复第 1 条）：What a daper, adorable little guy\! You did a fantastic job.

3. **发言者 3**（回复第 1 条）：This raccoon is so jaunty\!

4. **发言者 1**（回复第 1 条）：Thanks 发言者 2 and 发言者 3 \! I had so much fun making him.

### 讨论 38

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

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Drawing  
     
   \[图片省略\]Untitled1080×1820 1.48 MB  
     
   mixed média  
     
       
     
   Music by Viacheslav Starostin from Pixabay

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有用 go 语言做游戏的嘛、适合做游戏嘛、如何设计微服务架构  
     
   go 生态很多都不知道、游戏行业很多都不知道、网上的资料也很少、目前大概知道的就是  
     
   几个外部无状态短连接 http 服务、比如登入、用户等等  
   一个长连接 ws 游戏网关、无状态大厅服、有状态游戏服集群、等等  
     
   游戏入口 nginx  
     
   中间件只知道主流的 redis、mysql、mongodb 其他的不知道了  
     
   需要配置中心、注册中心 etcd 嘛  
     
   还有 rabbitmq、kafka、clickhouse 需要嘛  
     
   0、微服务架构用 rpc、还是 nats  
   1、有状态游戏服怎么做到随便重启又不会丢失数据嘛  
   2、有状态数据全部存储到中间件、高并发情况下、中间件读写能扛得住嘛  
   3、有状态数据在内存、开发、测试环境经常写代码连调怎么做到不会打断测试工具测试正常流程  
   4、游戏行业的项目可以上 k8s 嘛

2. **发言者 2**：思路错了，应该先定做什么游戏，而不是先定用什么语言，需求优先

3. **发言者 3**：游戏开发的主战场是客户端

4. **发言者 4**：看项目  
   但是游戏后端一般 c/c\+\+加脚本 lua 居多

5. **发言者 1**：发言者 2 比如象棋、军旗、斗地主、麻将、掼蛋这些回合制的

6. **发言者 1**：发言者 3 是的、客户端也是一个大工程、Unity、Cocos、Godot 等等

7. **发言者 1**：发言者 4 这种是大型的 mmorpg 的吧、比如 pc 端游、地下城与勇士、等等

8. **发言者 5**：首先能做，卡牌 slg 类完全合适，页游那种少数人的 mmo 也能做。   
   大型多人 MMO 不行，多人同屏下内存和 java 比好不了多少。再怎么好也有 gc，gc 虽然能压下去，但是 gc 停顿是要命的，要么用大内存空间换时间减少 gc 停顿，要么用无 gc 语言手动管理。

9. **发言者 4**：发言者 1 可以看看开源框架 skynet

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：San Valerio Church, Cavalese  
     
   \[图片省略\]DSC064501080×1920 780 KB  
     
   DSC06450.ARW.xmp \(25.4 KB\)  
     
   DSC06450.ARW \(117.3 MB\)  
     
   This one from the same series was pretty tricky too. Specifically, it was tough to “balance” the exposure without getting annoying halos between the sky and the church.  
     
   This files is licensed Creative Commons, By-Attribution, NonCommercial.

2. **发言者 2**（回复第 1 条）：\[图片省略\]DSC06450\_01699×2400 750 KB  
     
   DSC06450.ARW.xmp \(23.5 KB\)

3. **发言者 3**（回复第 1 条）：This image predominantly inspired by 发言者 4 use of the contrast and texture module.  
     
   DT 5.7DSC06450.ARW.xmp \(18.1 KB\)  
     
   \[图片省略\]DSC064501332×2000 557 KB

4. **发言者 4**（回复第 1 条）：\[图片省略\]DSC064502000×2892 1.37 MB  
     
   DSC06450.ARW.xmp \(28,8 KB\)  
     
   \[图片省略\]DSC06450\_012000×2892 1.79 MB  
     
   DSC06450\_02.ARW.xmp \(29,6 KB\)

5. **发言者 5**（回复第 1 条）：Filmulator and GIMP 2.10.38.  
     
   My luminosity plug-in allowed me to separate the sky, the church and the foreground. Big increase of contrast on the church with addition of saturation.  
     
   \[图片省略\]DSC06450\_1999×1500 439 KB

6. **发言者 6**（回复第 1 条）：\[图片省略\]DSC064501433×2048 924 KB  
     
   DSC06450.ARW.xmp \(25.8 KB\)

7. **发言者 7**（回复第 1 条）：My attempt with darktable 5.6.2. I could not make the sky bluer. If I changed the hue into the pink, it turned pink, and if I changed it into the green, it turned green, but within the blue range, it didn’t seem to change at all.  
     
   PS - Yet 发言者 5 managed to make it bluer.  
     
   \[图片省略\]DSC064501319×1980 647 KB  
     
   DSC06450.ARW.xmp \(9.5 KB\)

8. **发言者 2**（回复第 7 条）：\[图片省略\] 发言者 7:  
     
   I could not make the sky bluer  
     
   What I do…  
     
   Take another instance of color calibration, go to the brightness tab, darken the blues and lighten the reds and greens to taste.  
     
   Take an instance of color equalizer and use the brightness tab, pull down the line were it intersects blue.  
     
   … and there are more possibilities

9. **发言者 8**（回复第 1 条）：\[图片省略\]Chiesetta\_PIX1522×2058 392 KB  
     
   With some love given to the yellow flowers…

10. **发言者 8**（回复第 7 条）：\[图片省略\] 发言者 7:  
     
   I could not make the sky bluer.  
     
   White balance targeting the \(almost\) white clouds automagickly gave me a blue sky…

11. **发言者 7**（回复第 1 条）：A re-do. I got the blue sky with AgX, really jacking the blue purity.  
     
   \[图片省略\]DSC06450\_011319×1980 816 KB  
     
   DSC06450.ARW.xmp \(9.3 KB\)

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 友達聯電這麼好進嗎  
     
   \[链接隐去\]  
   學歷用騙的就可以進去了  
   會成功的人就是這樣吧 肯吃苦  
   八歲就開始工作了

2. **发言者 2**（回复第 1 条）：面板變慘業了 聯電聽裡面的人說也

3. **发言者 2**（回复第 1 条）：公務員化了

4. **发言者 3**（回复第 1 条）：去連結旁邊看留言比較有趣

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wired, but not Ethernet, communications between MCU and PC  
     
   Hi,  
     
   This is seeking advice on wired, but not Ethernet, ways to physically communicate between and MCU \(micro controller unit, in this case an ESP32\) and a Windows 11 computer. The ESP32 manages several sensors and is to function as a peripheral device to the PC, delivering readings to the PC upon demand.  
     
   Also need to use the USB port on the MCU for development and debugging so the standard Serial interface will be busy with that.  
     
   Typically, when using Ethernet, I would use SNMP to transfer info between the MCU and PC \(which works great\). But in this case no Ethernet.  
     
   For the physical connection would it make sense to try to implement an additional USB port somehow on the MCU, or perhaps I2C between the MCU and PC? Or something else?  
     
   Thoughts and advice are appreciated.  
     
   TY\!

2. **发言者 2**（回复第 1 条）：more details required, e.g.  
     
   how much data per second?  
     
   do you require reliability? e.g. error detection and correction  
     
   flow control? etc etc  
     
   you could operate a second ESP32 serial port at 921600baud \(or faster\) which would give you approximatly 90Kbytes/second

3. **发言者 3**（回复第 1 条）：WiFi or Bluetooth? ESP32 has both.  
     
   The ESP32 could act as an HTTP server which the PC can query over your local network to get the sensor readings.

4. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 6:  
     
   if there is a second serial port by default or that you have to configure it.  
     
   There is, and I don't remember having to do anything to configure it other than Serial1.begin\(\). I used it temporarily for debugging because the native USB port used for uploading code on, in my case, XIAO ESP32-C3 mini, becomes pretty much unusable if your code uses sleep modes.

5. **发言者 2**（回复第 1 条）：any reason not to use Ethernet on the ESP32?

6. **发言者 4**（引用未收录发言）：Connect a BME280 sensor with ESP32 using I2C/SPI header pins. Now, you can easily collect and display the PTH values of the senors from the PC using the Serial Monitor and the exisiting COM Port. You can create a dashboard \(Fig-1\) using python script.  
     
   发言者 1  
     
   \[图片省略\]image553×475 29.2 KB  
     
   Figure-1:

7. **发言者 5**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   I2C between the MCU and PC?  
     
   Your PC has I2C port? Which PC?

8. **发言者 6**（回复第 7 条）：One can add a module. E.g. \[链接隐去\] : usb to i2c adapter; no experience with them.

9. **发言者 7**（回复第 1 条）：Isn't this thread about Ethernet?

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有一点寂寞  
     
   想找人算塔罗牌  
     
   \( ´\_ゝ\`\)

2. **发言者 1**：早上梦到和一个曾经关系很好的朋友和好了  
     
   我抱着他，听他说这些年的事

3. **发言者 1**：未来会何处去呢

4. **发言者 2**：肥哥想算的话转自救互助\(=ﾟωﾟ\)=这么晚了还在胡思乱想吗，早点睡哦

5. **发言者 3**：去心理版 那边塔罗多

6. **发言者 4**：⊂\( ﾟωﾟ\)つ

7. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   谢谢肥哥  
     
   话说肥哥们怎么看待塔罗的

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Riemann Hypothesis for humans

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Basalt: The Cursed Vein announced at Devolver Direct  
     
   Hello fellow game developers\!  
     
   Yesterday, our game Basalt: The Cursed Vein was announced at Devolver Direct. Yes, we are working with Devolver on bringing this game to the market, and we are super happy about the collaboration\! :smiley:  
     
   \[图片省略\]Basalt\_ The Cursed Vein - Key Art1920×1080 465 KB  
     
   Check out the trailer: \[链接隐去\]  
     
   And sign up for the playtest here: Basalt: The Cursed Vein on Steam  
     
   The game is made in Godot 4.6, and we have made a couple of custom gdextensions. I also made a custom build system to take complete control of building all the different editions. The extensions and the build system are open source, and I will tell more about them later.  
     
   Hope you like it\! :smiley:  
     
   Cheers,  
     
   Thomas

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Posts influenced by seasons in Northern/Southern Hemisphere  
     
   These last weeks I have been observing that I have been out capturing more frequently than previously, and that some others have reduced their capturing posts. At the same time, I have reduced how much I engage with the play-raw threads.  
     
   Tumbling to the obvious conclusion that presently having longer daylight hours here in the Southern Hemisphere means I have more opportunities to shoot in helpful lighting, I am moved to ask: what is the break-up of our membership here on 某社区?  
     
   Easy, fairly unintrusive question: Northern or Southern hemisphere?  
     
   Somewhat more intrusive: which country?  
     
   Maybe instead, which latitude band e.g. 0-23.5 \(tropical\) 23.5-60 \(temperate\), &gt;60 \(polar\)?  
     
   Is this sort of thing of interest to others? Should we have a poll?

2. **发言者 2**（回复第 1 条）：I’ll bite.  
     
   Northern Hemisphere  
     
   USA  
     
   33 28 N \(temperate\)

3. **发言者 3**（回复第 1 条）：I’m team northern hemisphere :smiley:  
     
   48 degrees north  
     
   :slovakia:

4. **发言者 4**（回复第 1 条）：Northern Hemisphere  
     
   Germany  
     
   51° North

5. **发言者 5**（回复第 1 条）：Northern Hemisphere  
     
   Germany, Bochum  
     
   51° North

6. **发言者 6**（回复第 1 条）：Exactly 50° North. And nearly 10° East. This is a very special intersection in Germany. You can find the so called Schnittpunktdenkmal at this point.

7. **发言者 7**（回复第 1 条）：47° North: Zürich \(and previously Budapest, also N47\).

8. **发言者 8**（回复第 1 条）：40° North, central Portugal

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Code Gamer archive  
     
   Hello,  
     
   Picked up a brand new CodeGamer and am trying to find the zip file that you used to be able to download from the manufacturer. They no longer support the product and don't have the file on their site anymore. I saw previous posts with links but none of them work. Does anyone have the KosmoBits\_Archiv.zip file saved somewhere? I would love to have it so we could get full use out of the Codegamer that we got. Thank you.

2. **发言者 2**（回复第 1 条）：Hi 发言者 1. I see it is still available for download from the Internet Archive Wayback Machine:  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Thanks, not sure if I know how to download it from there.

4. **发言者 1**（回复第 1 条）：Oh, got it. Thanks so much\!\!\!

5. **发言者 2**（回复第 1 条）：You are welcome. I'm glad if I was able to be of assistance. Have fun making projects with that CodeGamer\!  
     
   Regards, Per

<!-- samples:end -->

