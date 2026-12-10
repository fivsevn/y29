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

<!-- intake-request:intake-72fdd84508104c8d855f14d52a2560dc -->
<!-- samples:start -->

采集时间：2026-12-11 01:07:20（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Unpatched critical vulnerabilities in orjson

2. **发言者 2**（回复第 1 条）：\[链接隐去\] is useful for helping understand the affected orjson dependents. There is a lot of widely used software on that list.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Welcome Chess Players  
     
   \[链接隐去\]

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Rust and shapes at the railway  
     
   Here’s a small collection of photos from my recent time on a bridge over a railway :slight\_smile: I thought that I’d share these, since they all have a common theme of being very slightly abstract and full of lines. Which one do you like the most? Mine’s probably 6770, because it’s the most colorful one and the color harmony work well :smiley:  
     
   \[图片省略\]DSC\_67701920×1279 295 KB  
     
   \[图片省略\]DSC\_68061920×1261 315 KB  
     
   \[图片省略\]DSC\_67221621×1080 166 KB  
     
   \[图片省略\]DSC\_67771920×1279 372 KB  
     
   \[图片省略\]DSC\_67241582×1080 135 KB

2. **发言者 2**（回复第 1 条）：I agree - 6770 is my favourite also.

3. **发言者 3**（回复第 1 条）：I like 6777 - depth through blur, nice geometries.

4. **发言者 1**（回复第 3 条）：Yeah, I think that’s my second most favorite. The diamond plate pattern makes the picture for me :slight\_smile:

5. **发言者 4**（回复第 1 条）：6722 :\+1:

6. **发言者 5**（回复第 1 条）：6777 for me. I like the texture of the rusted diamond plate.

7. **发言者 6**（回复第 1 条）：6777

8. **发言者 7**（回复第 1 条）：6777 for me, love the patterns and rusty colors :blush:

9. **发言者 8**（回复第 1 条）：6777 for me

10. **发言者 9**（回复第 1 条）：6777 and 6722 for me.  
     
   My eyes get a little lost in 6770.

11. **发言者 10**（回复第 1 条）：6770

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Modeling a women's cosplay headgear 3D jewelry tutorial  
     
   In this tutorial I model a women’s headgear more oriented to cosplay in size and materials and I show how to export it to STL for 3D printing and check the real life size.  
     
       
       \[图片省略\]  
       
     
   Title image  
     
   \[图片省略\]TITLE-HEADGEAR-DESSINS3840×2160 677 KB

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：JLPT July 2027  
     
   \[图片省略\]images369×160 1.96 KB  
     
   Let’s continue the tradition and start this new thread already\! Now that the December 2026 test is behind us, share your goals or study plan for the July 2027 test in this topic - or connect with other learners with questions about the JLPT in general.  
     
   N5  
     
   N4  
     
   N3  
     
   N2  
     
   N1  
     
   0  
   voters

2. **发言者 2**（回复第 1 条）：I thought I was going crazy having this thread open on the side while doing chores and seeing pictures appearing and being updated lol

3. **发言者 1**（回复第 2 条）：I’m still getting used to the new forum and all the new features, lol.

4. **发言者 3**（回复第 1 条）：Another post that was not created by あるウサギさん、大歓迎\! As a tradition, I will start the count down: ONLY 206 days left\!

5. **发言者 4**（回复第 1 条）：My progress is kind of all  over the place but if I’d to say I’m somewhere between N4-N3 as of now. Gave N5 in December and maybe got 1-2 wrong overall. It might be a bit too early for N3 so planning to give N4.

6. **发言者 5**（回复第 1 条）：\[某参与者\] 先輩 is loosing their touch :pensive\_face:

7. **发言者 5**（回复第 1 条）：Not sure what I’ll do yet, based on N3 results I might try for N2. But Paris in the summer scares me and there is a very real possibility that I’ll be in Japan next July so we’ll see. Definitely registering for next December N2 though.

8. **发言者 1**（回复第 1 条）：I am planning to take the N2 in July, but not with the goal of reaching a passing mark since I have only just finished N3. I still want to do the test in July, and use it as a real-life practice to prepare for the N2 in December 2027 with the goal of passing it then.

9. **发言者 6**（回复第 1 条）：We’re basically at the same spot.  N2 in December is what I’m aiming for.  The 2027 July exam will depend on how I do in this December’s N3 exam - either I retake the N3, or take a potshot at N2 if I feel up to snuff.

10. **发言者 7**（回复第 1 条）：I’m still not sure about whether I’ll sit the July exam. I passed N4 in July this year but I’ll have to see how the next few months go with consistency before I fully commit. It is an excuse to go out for a trip though so maybe that will sway things

11. **发言者 8**（回复第 1 条）：I don’t think I’ll be retaking the test this year. I wasn’t happy with the result last year, but it was technically a pass, and I haven’t improved since.

### 讨论 6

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

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：when i move my objects something doesnt  
     
   Godot Version  
   4.6  
     
   Question  
   i have a script thath moves an object with my mouse. the object contains a label and a rigid body and inside the rigid body is a colision shape  
     
   when i move the object it all moves like it should but something that doesnt appear in the node list is left behind  
     
   func \_physics\_process\(delta\):  
   	  
   	if adentro == true &amp;&amp; Input.is\_action\_just\_pressed\("click"\):  
   			movimiento = true  
   			print\("click"\)  
   	if movimiento == true:  
   		click = true  
   		  
   		position = get\_global\_mouse\_position\(\)  
   		  
   		  
   	if movimiento == true &amp;&amp; not Input.is\_action\_pressed\("click"\):  
   		movimiento = false  
   		click = false  
   	if adentro == false or click == true:  
   		if data:  
   			data.queue\_free\(\)  
     
   func \_on\_rigid\_body\_2d\_mouse\_entered\(\):  
   	adentro = true  
   	if click == false:  
   		data = informacion.instantiate\(\)  
   		add\_child\(data\)  
   	  
   	  
   func \_on\_rigid\_body\_2d\_mouse\_exited\(\):  
   	adentro = false  
   	  
     
   \(link to a video of the problem in action\)  
     
       
       \[图片省略\]

2. **发言者 2**（回复第 1 条）：Which node runs this script? Which script prints “afuera”?

3. **发言者 1**（回复第 2 条）：“D8” runs the scrpt it was the same one that printed  “afuera” down this  
     
   func \_on\_rigid\_body\_2d\_mouse\_exited\(\):  
   	adentro = false  
          print \("afuera"\)  
     
   but i erase it

4. **发言者 2**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   but something that doesnt appear in the node list is left behind  
     
   How did you conclude that?

5. **发言者 1**（回复第 4 条）：when i pass my cursor in the video over the place the node is it doesnt let me interact but if i click were the node was it teleport it back  
     
   do you want the rest of the code of the node?

6. **发言者 2**（回复第 5 条）：Post the entire script, preferably the exact one that runs in the video.  
     
   \[图片省略\] 发言者 1:  
     
   but if i click were the node was it teleport it back  
     
   Wasn’t that exactly what the code suggests it would happen? If you click, the position is set to mouse position.

7. **发言者 1**（回复第 6 条）：\(post deleted by author\)

8. **发言者 1**（回复第 6 条）：\[图片省略\]  
       
     
   in this video you can clearly \(i hope\) see that i move the object just fine but once i stop clicking it, i cant click it again unless i click its last position

9. **发言者 2**（回复第 8 条）：Your code is not properly formatted.

10. **发言者 1**（回复第 9 条）：i dont know what does that mean. explain yourself please

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：OSM Bangladesh Community Consultation: Camps Project  
     
   Dear Bangladeshi OSM Community,  
     
   We have just started a community consultation for mapping long-term formal refugee camps. We started the thread on the General category, as it’s a worldwide project, but I’m posting here too, as Bangladesh has some camps.  
     
   Please follow the consultation and discussion at  
     
       
       \[图片省略\]  
         
         OSM Community Consultation: Camps Project General talk  
         
     
       
     
       
       Dear 某社区,   
   We at the Camps Project would like to consult the OSM Community before starting our Organised Mapping campaign.   
   About the project   
   Long-term formal refugee camps are understudied, yet they affect millions of people and raise complex social and political challenges. Research shows that spatial information can play an essential role in improving living conditions. Camps is a research project funded by the European Research Council \(ERC\) that aims to provide detailed…

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有个傻13上前台来换鼠标，同事给他拿，丫盯着同事来一句：你瞅我干啥？  
     
   同事说，啥干啥  
     
   傻13说，我问你瞅我干啥？你是不是不高兴啊？  
     
   同事说，哥，我给您拿新鼠标，我看鼠标呢  
     
   傻13说，哦哦

2. **发言者 1**：40号机喊网管，我过去  
     
   他说，你们网吧电脑还不如我家电脑呢？！老掉帧，特么卡死了，这咋玩儿？！  
     
   我说，不好意思，您要不看看游戏设置？  
     
   他说，牛逼，根本没法儿玩儿，真牛逼  
     
   玩的是瓦罗兰特

3. **发言者 1**：同事过去，他开始朝同事撒泼  
     
   他说，你给我退了，根本玩不了，卡得要死  
     
   他说，我去别的网吧从来没这问题！  
     
   我和同事唯唯诺诺地点头退出包间  
     
   我说，要给他退吗？  
     
   同事说，退几吧，要退等他自个儿来前台退来  
     
   我说，我感觉就是游戏设置问题呢，他也不答茬  
     
   同事说，我估计他没调就是锁60帧了  
     
   我和同事一合计，折返40号包间

4. **发言者 1**：同事也玩瓦罗兰特，打开40号机的游戏设置，发现真的是锁60帧的问题  
     
   他这时候也不朝我吼了，点点头说行  
     
   你妹妹的，老子说让这个扎啤调游戏设置调游戏设置，非扯这扯那的  
     
   我跟同事说，给你20在前台偷摸把这小子机下了  
     
   同事说不  
     
   我说，30  
     
   同事说不  
     
   我说，你妹妹的，50

5. **发言者 1**：你妹妹的，我发现来网吧玩瓦罗兰特的，神人爆率最高，三角洲其次，可能是我身边统计法了，也可能是现在这俩游戏比较火吧  
     
   我也不太懂

6. **发言者 1**：目前遇到的所有神人，70%玩瓦罗兰特，20%玩三角洲，还有10%玩面包模拟器

7. **发言者 2**（回复第 6 条）：\[引用第 6 条\]  
     
   面包模拟器是啥\(´ﾟДﾟ\`\)  
     
   另外，po宁这儿口音，百京儿的吧\(\`ヮ´ \)

8. **发言者 3**（回复第 6 条）：\[引用第 6 条\]  
     
   符合刻板印象

9. **发言者 1**：上周一个神人来网吧玩steam上一个叫 面包模拟器 的游戏，玩了一会儿，大概是云存档冲突或者自己没存档的问题，自己重启了一下子，然后喊着我存档呢  
     
   同事过去查看  
     
   神人说，你们网吧的电脑把我游戏存档弄没了  
     
   同事解释  
     
   神人说，现在不是我的问题，是你们的电脑把我游戏存档弄没了，你们怎么解决  
     
   同事耐心解释  
     
   神人重复

10. **发言者 1**：同事不知道使了什么招，把神人哄好了，于是神人继续安静玩面包模拟器  
     
   我觉得应该是魅惑，同事有一些姿色  
     
   同事下班了，夜班同事来接班  
     
   神人呼叫网管  
     
   神人说，你们的电脑为什么不能存档？！  
     
   夜班同事摸不着头脑  
     
   神人说，我的游戏存档没了！！！你们这什么电脑啊？你们开网吧的连电脑都不好使？  
     
   夜班同事研究，研究完了向神人解释

11. **发言者 1**：神人重复，说电脑不好把自己存档弄没了，要我们赔  
     
   夜班同事沉默了，打电话给店长  
     
   店长和夜班同事了解完情况，给神人赔了很多网费  
     
   神人现在每天都来玩面包模拟器  
     
   刚刚路过，听到神人在问豆包几个鸡蛋能打出xx克鸡蛋液，停顿了一下说，直接给我答案

### 讨论 10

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

### 讨论 11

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

4. **发言者 4**（回复第 1 条）：Ich zeck mich einmal hier mit diesem Thread dazu: Schickt uns eure Spofity-, Twitch- 某社区-Wrappeds usw. \| Einstimmung auf die GAME AWARDS 2026  
     
   Ich/wir schauen aber morgen in beide Threads rein natürlich:\)

5. **发言者 1**（回复第 1 条）：Ich hoffe ihr habt alle schön ausgeschlafen, denn heute ist RBTV bis tief in die Nacht live.  
     
   Haut hier ruhig im Laufe des Abends eure Gaming-Highlights 2026 raus. Gut, und Anton wird natürlich im oben verlinkten Thread euer YT/Spotify-Alter schätzen :kappa:

6. **发言者 2**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   euer YT/Spotify-Alter schätzen :kappa:  
     
   Hui das wird ne gaudi.

7. **发言者 5**（回复第 1 条）：Ist die komische Recap-Nummer getrennt und davor?

8. **发言者 4**（回复第 7 条）：Du meinst, wenn wir in die Wrappeds reinschauen? Ja, das hat nix mit den GAME AWARDS zu tun. Wir haben nach den GOLDEN BEANS und vor den GAME AWARDS etwas Zeit. Die wollen wir nutzen, um mit euch in Chat und Forum zu sprechen:\) Das ist alles - muss niemand mitmachen, der nicht mag

9. **发言者 1**（回复第 7 条）：20:00 - 23:00 Uhr Verleihung der Golden Beans  
     
   23:00 - 01:30 Uhr Überbrückung  bis zu den Game Awards \(Talk, mit der Community quatschen &amp; Co\)  
     
   01:30 - 05:00 Uhr The Game Awards Reaction

10. **发言者 5**（回复第 1 条）：Vielen Dank für die Antworten und ich wünsche allen eine güldene :sparkles: Zeit\!

11. **发言者 6**（回复第 9 条）：\[图片省略\] 发言者 1:  
     
   - 05:00 Uhr The Game Awards Reaction  
     
   Uhh nice, Live-Bohnen zum Morgenkaffee :beancomfy:

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：每天 3-4 块的特仑苏牛奶平替：早去南城香花 3RMB 吃粥自助，今早喝了 2.5 碗牛奶、0.5 碗豆浆、1 碗胡辣汤、1 碗皮蛋瘦肉粥、1 碗南瓜粥。  
   支付宝碰一碰支付、还有额外优惠

2. **发言者 2**：这干净在哪儿了 😂

3. **发言者 3**：你这坚持一个月，肚子得大一圈

4. **发言者 4**：粥和胡辣汤的勾芡  
   你的血糖还好吗

5. **发言者 5**：早上起来就高强度碳水这一块（

6. **发言者 6**：吃俩鸡蛋得了

7. **发言者 7**：这早餐吃完得美美的睡一觉。

8. **发言者 8**：升糖套餐是吧

9. **发言者 9**：?这么吃真的能薄肌吗，我很疑惑啊朋友

10. **发言者 10**：对于健身新手，建议用 app 先记录饮食一段时间。国内可以用薄荷 app，直接拍照分析挺方便的。  
   （非批判）从我个人经验来看，你这段早饭：高 GI 碳水拉满、蛋白质摄入严重不足、脂肪含量不少、高钠、热量不低。  
   可以考虑换成水煮蛋 2 个、中等红薯/玉米、一瓶牛奶。这些食材都可以超市或网上购买，很便宜。可以前一天晚上煮好，或者锅定时早上水煮加热。

11. **发言者 11**：后面仨每个单独拿出来都够当早餐的了吧

### 讨论 13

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

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Welcome to the all new Bluefin

2. **发言者 2**（回复第 1 条）：Oh, did they finally drop the terrible "indie cloud native" tagline? I can't remember if that was specifically bluefin or some other universal blue based distro.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: A desktop for your Linux servers

2. **发言者 2**（回复第 1 条）：This has a similarity with the "Cockpit" application \[1\] but I assume has the fashionable "AI" bells and whistles. I've looked at Cockpit before but I'm more of a DIY command-line person \(then again, I don't have a multitude of servers to manage\). Cockpit's been around for a while though, and I assume is somewhat "battle hardened". So what would make this better?\[1\] \[链接隐去\]

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：darktable manual - looking for helping hands  
     
   My dear darktable community,  
     
   I am looking for a set of helping hands to maintain darktables manual. Currently it is mainly me doing the maintenance work but time is tight.  
     
   For 5.8 there are still quite a number of PRs to be documented.  
     
   If you are well versed with darktable, have some time on your hands and feel like giving back to the darktable-project I’d be very happy about help with the changes that still need to be documented for 5.8 \(see the guide on how to work on the manual\) and long term someone who has a bit of time every now and then to document, review PRs and take care of dtdocs upkeep.  
     
   If you are interested feel free to dm me :slight\_smile: .

2. **发言者 2**（回复第 1 条）：I’m working on the docs of my PRs:  
     
   colorcalibration also for manual wb  
   temperature: as shot and camera reference use the image’s multipliers when pasting, applying style/preset  
   history: paste white balance between images with matching input data

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DEMoCap 1.12 Release  
     
   \[图片省略\]  
     
   Download DEMoCap 1.12 \(MoCap, VR\)  
     
   DEMoCap Blender Extension \(Post process, Live Connection\)  
     
   This release adds support for actor simulation. This allows to test character during MoCap preparation without using VR gear to find problems and optimize MoCap results.  
     
       
       \[图片省略\]

### 讨论 18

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

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
   競爭是無所不在的。  
   長得好看，身材好、有錢，就是打炮三件套。  
     
   跟婚姻一點關係都沒有。  
     
   也就是說，你不需要婚姻，就一堆人能跟你打炮。  
     
   你在自身條件不足的情況下，就只能變成愛愛乞丐。  
     
   跟你老婆什麼情況根本沒差。  
     
   沒女朋友的時候，沒炮打的時候，就打手槍啊，現在AI劇身材都超好。  
   表情又很邪淫，真人又比不上。  
     
   真正男人的挑戰，就是要怎麼擁有打炮三件套。  
     
   既然在婚姻中沒炮打，就要準備自己不足的地方。  
     
   沒炮打，很正常，有炮打，也很正常。  
     
   你有沒有想過，萬一離婚還沒炮打的狀況呢？  
     
   還有，萬一你真的三件套都強無敵，還沒炮打，那你真的不會想離婚嗎？  
     
   答案早在你心中，每個人都清清楚楚。  
     
   騙自己是最沒用的方法，怪別人永遠最輕鬆。  
     
   去健身房練身體啦，到底懂不懂健身房的含金量啊？  
     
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

2. **发言者 2**（回复第 1 条）：我覺得身材好改體力好更貼切XD

3. **发言者 2**（回复第 1 条）：像我現在是就算沒老婆也找的到炮打 但體力是硬傷 每

4. **发言者 2**（回复第 1 条）：天睡不飽還怎麼想打砲

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Best way to make a timeline resource  
     
   I’m writing a timed quest resource, and I’d like to define a timeline that sends events to the quest instance so it can make determinations based on its state.  
     
   I figured I’d use animations, since they have everything I need and a handy editor. But it seems you can’t edit animation resources without an animation player node, which of course I don’t need in a resource type. Is there a way to create animations without one? Or should I have like a scene where I author those timeline/animations and then save them out from there so they can be included in my quest resource? That would be annoying, I think, but I suppose it might at least be possible.  
     
   Alternatively, is there a better way you can think of to do this kind of thing?

2. **发言者 2**（引用未收录发言）：You can maintain a list of timestamped event resources and at runtime tie them together into a timeline using a tween.

### 讨论 21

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

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：每次我诚实和努力的时候都得到了好结果，好到显得有些刻意；反之不诚实和不努力的时候都过得比较糟糕，这种倾向居然是如此的明显……我难道真的在地球online中？\( ﾟ∀。\)  
     
   比如今晚需要上传十几条数据，但由于我的疏忽，导致一条数据有误，我纠结了一会，毕竟万一发现不了呢？最后还是跟上级报告说这个数据因为我的失误有问题。结果上级说诶，刚好就只差这一条数据没上传，你来的正好，那这条不上传了就行。  
     
   还有我因为外部压力大颓废了几个周，或者更久？终于扭转心态，决定还是要好好生活，哪怕几天后就有一两千贷款要还（贷款吃饭说是，由于种种原因不想跟爸妈要钱），而自己的余额已经多日低于1元\(\*´д\`\) 结果在需要还贷的前一天，由于自己的工作流运行良好让公司接到了单子，工资当天下午就打到了卡里Σ\( ﾟдﾟ\)  
     
   这种巧合非常多，包括但不限于拖延症晚期终于痛定思痛要开始写作业/毕业论文，交付时间就往后延；实习时没事干看点相关教材学习一下被低调巡游的大领导发现获得了小奖励；诚实的对待他人表达自己的心情从来没有被嘲讽，相反都成为过好朋友。  
     
   坏的例子就比如逃课必点名，逢赌必输，抱着侥幸心理不做测试就推送版本更新，大多数时候都会出问题\( ﾟ∀。\)基本一走在河边就会湿鞋  
     
   有点神秘\( ﾟдﾟ\)

2. **发言者 2**：而且你发串的时候我正好在拉屎  
     
   就看见了  
     
   这么幸运的肥

3. **发言者 3**：难道地球ol真的有被动技能

4. **发言者 4**：你怀着不会被我发现被当做配菜的侥幸心理发串，而我正对着你手冲

5. **发言者 5**：真的很羡慕po。我的人生一直缺少这种快速（？）持续的正反馈，后果就是一直怀疑自己坚持那些价值观有什么意义。比如投机取巧的同事比我受领导喜欢，自己苦哈哈去拜访结果其他同事假装拜访实际去玩了。这种情况下我只能劝自己每个人有自己的路要走。

6. **发言者 6**：上层叙事，你在看吗？如果你一直注视着po，那你能不能借此也看看串里的我们？明天我会认真且诚实的去做事的

7. **发言者 7**：上层叙事，你在看吗？如果你一直注视着po，那你能不能借此也看看串里的我们？明天我会认真且诚实的去做事的

8. **发言者 8**：上层叙事，你在看吗？如果你一直注视着po，那你能不能借此也看看串里的我们？明天我会认真且诚实的去做事的

9. **发言者 9**：和po有类似的体感……有时候真的会感觉自助者天助之，我自己是觉得，可能因为我总是把事情往糟糕里想，遇见这种情况就会格外惊喜

10. **发言者 10**：纯心态问题吧，更像是po主动记住了这种事而不是这种事经常发生

11. **发言者 1**：这几天走路上下班的同时在跟ai语音打电话，发现吐槽骂公司很爽。  
     
   因为自己接的语音转文字的api性能太差，不得不规范普通话，导致原本被妈妈一直锐评为说话太小声含糊的迹象有所好转。  
     
   今天机缘巧合加班帮了另一个陌生老板的忙，因为做完比较晚了，老板顺路开车送我回去。  
     
   一边开车他一边聊一些他那边业务上的事，停车了也一直在汴京，然后老板听着我大谈特谈，沉思了一会说加个某社区  
     
   Σ\( ﾟдﾟ\)哇，这又是什么被领导赏识的剧本了

### 讨论 23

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

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The dreaded "Compilation error: exit status 1"  
     
   This error has been the bane of my existence for so long. A common complier error that basically says. "You have and error, good lock with that."  
     
   Typically, it seems to be that you defined a function/method, but forgot to actually write it. Not an issue on a small sketch. I'm currently working on the largest Arduino program I've ever attempted, and getting a "exit status 1" error is rather daunting.  
     
   I got one today. Had to walk away and do something else for a while.  
     
   In the end, as a last resort, I turned on verbose complier stuff with all warnings. What the heck, lets see if there's any clue to what I did wrong?  
     
   And there it was. ": undefined reference to 'watchFieldAddOn::~watchFieldAddOn\(\)'"  
     
   It knows why it tosses the "exit status 1" error? This is such a common and confusing error, why does it NOT tell you what the error is? \(Without forcing it to output everything\)

2. **发言者 2**（引用未收录发言）：All files in the sketch directory.  
     
   ino file  
     
   \#include "doIt.h"  
   void setup\(\)  
   \{  
     doIt\(\);  
   \}  
     
   void loop\(\)  
   \{  
     // put your main code here, to run repeatedly:  
   \}  
     
   .h file \(sloppy no include guards\)  
     
   void doIt\(\);  
     
   .cpp file  
     
   void doItToo\(\)  
   \{  
       
   \}

3. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   It does tell you, it even tells you the location where the reference is, it appears to be the destructor of a class that is missing. \( a bit harder to tell because you didn't use &lt;code&gt; tags.  
     
   I think 发言者 1 only sees the actual error when the warning level is set to All.

4. **发言者 3**（回复第 3 条）：\[图片省略\] 发言者 2:  
     
   warning level is set to All  
     
   When the IDE gets stuck in a strange state \(all toolbars jammed into the top-right corner\), compiling ignores the error level.

5. **发言者 4**（回复第 4 条）：\[图片省略\] 发言者 3:  
     
   When the IDE gets stuck in a strange state \(all toolbars jammed into the top-right corner\)  
     
   Does that happen to IDE 2.x.x ? i've never seen it in 1.8.19

6. **发言者 3**（回复第 5 条）：\[图片省略\] 发言者 4:  
     
   IDE 2.x.x  
     
   Yes, 2.3.11... sorry for not adding that.

7. **发言者 5**（回复第 1 条）：Exit status 1 is NOT a compiler error; it is a 'job control status'; it is used to tell the next step \(if there is one\) whether it should run or not. Very common on many computer architectures.

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Das Spielejahr 2026?  
     
   Moin. Gibt es eigentlich schon Überlegungen bzgl. „Das Spielejahr 2026“? Ist da etwas geplant? Schaue das Format sehr gerne und fand 2025 das Live-Event im XPERION sehr cool. Wurde dazu schon etwas gesagt?

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：有没有大神有办法能拿到 mbti 性格测试 200 题原版和算法，想本地测试。  
     
   网上各种版本，43 题，60 题，90 题，93 题，92 题，160 题，200 题，眼花缭乱  
     
   目前想找官方版的几个版本，有没有大神有办法，可付费。感谢。

### 讨论 27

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

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Développement de Traggo arrêté  
     
   What app is this about, and its version: 0.08.3  
     
   What YunoHost version are you running: 0.8.2  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Juste pour prévenir que le projet est maintenant archivé depuis le 29 novembre 2026 et l’application n’est plus maintenue.  
     
   Pas de réponse attendue, juste si vous voulez le déférencer, je ne sais pas comment cela marche.  
     
   Share relevant logs or error messages  
   Page Github du projet :  
     
   Warning  
     
   This project is no longer maintained and has been archived.  
     
   The number of pull requests and security reports has grown beyond what I can and want to handle. My other projects are getting busier as well, so I’ve decided to focus on those instead.  
     
   Feel free to fork it. Thanks to everyone who contributed to and used Traggo\!

2. **发言者 2**（回复第 1 条）：Thanks a lot for the info\!  
     
   I’ve made a pr to handle that mark traggo as deprecated software by Thovi98 · Pull Request \#3754 · YunoHost/apps · GitHub

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：This Month in Redox - November 2026

2. **发言者 2**（引用未收录发言）：That makes me wonder how QNX handles this. I have never seen an instance of QNX terminating user processes even with zero free memory left. Whenever there's a hard microkernel problem, I look for prior art in QNX. They put a lot of thought into the microkernel's design and got a lot of stuff right.

3. **发言者 3**（引用未收录发言）：Unfortunately a lot of rewrite-in-Rust projects tend to stick very closely to their predecessors, for better or for worse, imitating the design flaws closely, just memory safe. sudo-rs is the big one, where sudo tends to deal with logic errors or Unix environment BS, and has more surface area versus say, doas or run0.

4. **发言者 4**（引用未收录发言）：It's better than the whole OS crashing, like they say: don't let good be the enemy of "eh it'll do".

5. **发言者 3**（回复第 2 条）：I think a lot of OSes outside Linux tend to avoid overcommit and will just error out on allocation. Since a lot of programs don't handle allocation failures very well, or allocate huge regions larger than memory \(i.e. Redis\), it makes the overcommit behaviour sticky.

6. **发言者 5**（引用未收录发言）：Can you elaborate on what you wish was done instead? Memory is always limited, what processes are ran is unpredictable, few programs can deal with only static allocations, so an out-of-memory condition is always a possibility and \_something\_ has to be done then, no?

7. **发言者 6**（回复第 6 条）：Sure, I think I can. Overcommit is insane. If you don't want arbitrary processes claiming 99% of your RAM, put them in a cgroup. In either case, feel free to tell processes on \`malloc\` "no" \(the processor/motherboard/RAM chips are a distributed system, so the software written for that platform really should deal with problems of a distributed systems nature to be valid programs\).

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: FocusED  
     
   Your ambition.  
   A clearer path.  
   Work through your syllabus, practise with feedback, and build your university plans. Bring your learning and your next steps into one focused workspace.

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

1. **发言者 1**：10 cubes - Gameboy og  
     
   \[图片省略\]gamegril1080×1080 475 KB  
     
   My first entry for the 10 Cubes Challenge. I couldn’t resist adding a little lot bevel.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Fluid Works – a free browser game for learning fluid mechanics  
     
   I made a free browser game to help with fluid mechanics. Build pipe systems with tanks, pumps and valves, and watch the flow and pressure solve as you go.  
     
   Try it on a laptop and tell me where you get stuck: Fluid Works by caltic1  
     
   Made with Godot 4.6.  
     
   Video:  
     
       
       \[图片省略\]

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：刚才我看到有个直播标题叫“古法编程”，点进去一看，原来就是一个人对着电脑打字而已  
     
   我还以为是那种在纸带上打孔，然后送进几间屋子那么大的机器里运行的编程呢\( ﾟ∀。\)

2. **发言者 2**：原始人？

3. **发言者 3**：这……有点太古了吧  
     
   为什么不是女工用铜线把数据编织出来ﾟ∀ﾟ\)σ

4. **发言者 4**：想起大刘的一个小说，一个平行宇宙里面用豆子和纸带做计算机，还要用牛来拉\( ﾟ∀。\)

5. **发言者 5**：刚才我看到有个直播标题叫“古法编程”，点进去一看，原来就是一个人在纸带上打孔而已  
     
   我还以为是那种用针在光盘上扎出深浅不一的洞，然后插到光驱里呢\( ﾟ∀。\)

6. **发言者 6**：豆包豆包，帮我搜索这个肥哥发过所有的帖子，总结她的XP，然后用高冷御姐的语气狠狠的反驳她

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stack Audio.Suspension System for Vinyl  
     
   Does anyone know anything about this turntable mat ? Serene record mat from Stack Audio. "A Suspension System for Vinyl  
     
   Less vibration beneath the record, more music above it  
     
   The SERENE Mat creates a serene foundation for your records. Finely tuned sprung pads, each with a raised nib, centre the record’s weight onto the springs, which absorb micro-vibrations as they arise. The result is measurably less vibration across a broad range of frequencies." It has had some very good reviews.

2. **发言者 2**（回复第 1 条）：Stack have a 90 day money back guarantee. So give it a go.  
     
   Highly reputable company.

3. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   which absorb micro-vibrations as they arise.  
     
   Presumably not worth buying if your turntable doesn’t produce or absorbs micro vibrations. :thinking:

4. **发言者 4**（回复第 1 条）：I think too many suspensions might be problematic  
     
   We’ve already got suspended subchassis on LP12 then we add another suspension by way of Trampolin now another.  
     
   Surely they all work against each other.  
     
   :thinking:

5. **发言者 1**（回复第 4 条）：What about turntables like the Regas \(where some gave good reviews\) and the Naim Solstice \(which i have\) which don’t have suspended subchasses like the Linn ?

6. **发言者 5**（回复第 1 条）：I’ve been using one on my LP12, did some comparison with the Linn felt mat and enjoyed the extra detail it bought, wasn’t huge but it also helped with the problem I had with the felt Matt and static.  6 month later I bought the SERENE Stabiliser it only weighs I believe 85gram and I kept that as well. They have a good reputation,  so worth a try or as they state you can get your money back.

7. **发言者 6**（回复第 1 条）：I have the mat on my Technics, it does a good job of damping the metal platter and there’s no static cling, so I have no complaints. Sound-wise I like it, but haven’t done any significant comparisons.

8. **发言者 7**（回复第 5 条）：They are designed not to have suspensions\!  
     
   If you add something compliant, you will be altering the way the TTis designed to work. If you have a TT with a suspension, adding further compliances is likely to be even worse.

### 讨论 36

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

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is it possible to write to a USB Stick from the M4 core?  
     
   I have code to do datalogging using the main M7 core of my Giga R1 that works.  
     
   I'd like to move the UI to the M4 core and put the datalogging there, but it doesn't compile.  
     
   Do I have to make a file writing function on the M7 and RPC.bind\(\) it, and then RPC.call\(\) it from the M4?  
     
   If it is possible to do this on the M4, would you please send me the code that allows me to access the USB drive?  
     
   Thank you.

2. **发言者 2**（回复第 1 条）：Hi 发言者 1 . I do data logging on the M4 to a thumb drive in the USB-A port - it works fine. I don't use the RPC library as its overhead is too high for me. Instead, I use a memory area that's accessible from both cores and handle locking etc myself.  
     
   What compilation problems are you having?

3. **发言者 1**（回复第 2 条）：Thanks. My reason to use the M4 for UI tasks was to leave the M7 free to do time-consuming data acquisition tasks. I will need to handle to overhead of RPC.

### 讨论 38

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

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：知道这里的客户端没有一万也有八千了，但各有各的特色：  
     - 好看又好用的要收费  
     - 个性化带上小组件的要收费  
     - 免费的还不开源  
     - 又开源又免费的不咋更新了或者被上架拦住了  
     
   那么我蹬一个，已经上架 appstore（不包含国区）  
     
   \[链接隐去\]  
   \[链接隐去\]  
   \[链接隐去\]  
     
   github 地址：\[链接隐去\]  
   appstore 地址: \[链接隐去\]  
   或搜索: v2pal

2. **发言者 2**：挺好看的 可惜手机不刷 v2  😂

3. **发言者 3**：下载试了下，UI 好看的

4. **发言者 4**：没上架 Google play？

5. **发言者 5**：目前最好用的手机客户端是官网 PWA App

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\] 安卓小组件还有点小 bug，等我优化改完研究上

7. **发言者 6**：&gt;在 iPhone 上前往 Safari 浏览器 App 。  
     
   &gt;前往网站。  
     
   &gt;轻点 “页面菜单”按钮，然后轻点“共享”。  
     
   &gt;如果标签页布局是“底部”或“顶部”，请轻点 “共享”按钮。   
     
   &gt;向下滚动选项列表，然后轻点“添加到主屏幕”。  
     
   &gt;如果未看到“添加到主屏幕”，你可以添加该选项。 向下滚动到列表底部，轻点“编辑操作”，然后轻点“ 添加到主屏幕”。  
     
   &gt;打开“作为网页 App 打开”。  
     
   &gt;轻点“添加”。

8. **发言者 7**：顶部出现“未绑定 API token” ？！

9. **发言者 1**：&gt; 顶部出现“未绑定 API token” ？！  
     
   发言者 7 未绑定不影响使用，绑定了可以走 v2 api，浏览体验更好  
     
   \[链接隐去\]

10. **发言者 7**：发言者 1 好的，明白，3Q

11. **发言者 8**：这个是我永的最好用的 V2 APP

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：CertCheck: Firefox extension to quickly identify websites using ECC P-256

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: How are you all using Muse?  
     
   I am being muse-bombed on multiple fronts, 某社区, whatsapp, ads, and being told to do something with Muse. I personally don't know anyone using them, and it doesn't feel like something I would like to use, so I'm wondering: are people using it? What about the 某社区 community? If so, what are your use-cases?

2. **发言者 2**（回复第 1 条）：I am not.Hope this helped.

3. **发言者 3**（回复第 1 条）：I don’t trust Meta. They have a bad track record of protecting privacy and personal information.

4. **发言者 4**（回复第 1 条）：Recently, I had Muse create a few subagents to act as users, try out my app \(a macOS app built with Tauri\), and give me feedback. I then picked a few of their suggestions and asked Muse to turn them into issues.It feels great to have this kind of help when working on a personal project. That said, I still wouldn't let Muse write code for me — the model behind it is too weak.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Canon T7 double zoom kit: which lens do you actually leave on the camera?  
     
   I’m about to pick up a T7 with the two-lens kit \(18-55 and 75-300\) as my first DSLR. Most of my shooting would be walking around town and short day hikes, plus some backyard bird shots. What nags at me is whether the long lens is worth carrying at all, since changing lenses outdoors with no clean surface to set things down sounds like a hassle. I also wonder if the second lens is optically decent enough to bother with, or whether I’d be better off spending that money on a single walkaround zoom instead. For anyone who has used this kit, how often does the 75-300 actually come out of the bag, and is the pair workable as a first setup?

2. **发言者 2**（回复第 1 条）：The Canon 75-300 is an awful lens. I’d recommend skipping the two-lens kit and getting an alternative telephoto.  
     
   Changing lenses on the go isn’t an issue for me, but I have larger hands.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 4:  
     
   If I ever go back to Africa for another safari I would definitely consider the Sigma 150-600 lens.  
     
   The Sigma is a terrific lens for the price and it was a great match with my T7i and 7D2, but focus pulsing was a real problem on my R7. You might want to consider the Canon EF 100-400L instead, which doesnt have the pulsing issue and can also be had at a good price on the used market

4. **发言者 4**（回复第 3 条）：what do you mean by focus pulsing? The canon 100-400 would have enough extra reach to appeal to me.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**："The Extract" - a very short animation of mine  
     
   \[链接隐去\]

2. **发言者 1**（回复第 1 条）：\[图片省略\]image640×366 252 KB  
     
   Genuinely surprised with how this one came out. I could have done more to polish the animation, but all in all I’m not too disappointed with the result :smiley:  
     
   \[图片省略\]image644×372 96.1 KB  
     
   and yes, the definitely intentional static gun barrel XD

3. **发言者 1**（回复第 1 条）：BTS look at the scene, in all its janky glory

4. **发言者 1**（回复第 3 条）：If you guys have questions or maybe more BTS perspectives you wanna see, I’ll be happy to yap\(hopefully I know what to answer\) lol

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：N2 Kanji worksheet  
     
   JLPT test was only yesterday, but I have already started my prep for N2 next time. :stuck\_out\_tongue:  
     
   Until now, I have used the free worksheets for N5, N4 and N3 from kanji.sh which are great. I use these on my iPad with Goodnotes and hide the meaning and readings with hideable tape which works great for me.  
     
   Unfortunately, I’m not really happy with the selected Kanji in their lists. There are a lot of duplicates between lists and a lot of frequent Kanji  N3 classified were also missing unfortunately.  
     
   In short; can anyone recommend a comprehensive PDF list/worksheet for all ~1.000 N2 Kanji that includes:  
     
   Stroke order  
     
   Readings  
     
   Meaning  
     
   \(Optional\) practice box  
     
   Thanks for your recommendations\!

2. **发言者 2**（回复第 1 条）：I used to use this website, but the kanji are ordered by grade learned, not JLPT  
     
   \[链接隐去\]

### 讨论 46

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

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do you structure large Godot projects so scenes and signals stay easy to maintain?  
     
   Hi everyone,  
     
   As a Godot project grows from a small prototype into something with dozens of scenes, UI menus, and gameplay systems, keeping dependencies clean can get tricky.  
     
   I’d love to hear how experienced devs here handle structure and communication:  
     
   When do you prefer signals vs. event buses/autoloads vs. direct node references?  
     
   How do you organize state and save data cleanly across scenes?  
     
   Any folder/scene naming habits that saved you headaches later on?  
     
   Curious to see what patterns work best for you in practice\!

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Building a home wifi router

2. **发言者 2**（回复第 1 条）：Their github has all of the stuff to replicate the build as well which is very cool: \[链接隐去\]

<!-- samples:end -->

