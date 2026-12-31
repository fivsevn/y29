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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RPG avec IA  
     
   Je souhaite me mettre aux rpg type d&amp;d depuis longtemps mais difficile de m'y mettre car pas de temps ni d'occasion ni de maître de jeu pour m'aider.  
     
   Je me suis d'y que l’ia pourrait m'aider voire remplacer le maître du jeu.  
     
   Qqn a l'expérience ?

2. **发言者 2**（回复第 1 条）：Pas besoin d’IA pour s’amuser, ça existe depuis bien longtemps : regarde du côté des jdr solo.

3. **发言者 3**（回复第 1 条）：Pour ce que j'en sais, il me semble WotC a laissé tomber cette voie au final malgré leur envie d'argent magique.  
     
   Sinon pour trouver des maîtres de jeu en ligne essaye de parcourir les forums type casusno ou black book edition. Il doit y avoir des 某社区 aussi comme l'Assemblée Roliste Assemblée Rôliste 某社区 Server Invite · 1,347 members

4. **发言者 1**（回复第 3 条）：Je pensais à utiliser Claude en soutien pour aider dans les règles. Pas forcément une ia dédiée

5. **发言者 4**（回复第 1 条）：Alors je suis encore moins sûr de comprendre l’intérêt : je n’ai fait que du D&amp;D et du Cthulhu et les règles ne sont pas si compliquées que ça. Et quand on a eu des doutes, la réponse a été : on s’entend sur un truc sur le coup et on regarde pour la prochaine fois si c’est important.

6. **发言者 1**（引用未收录发言）：Bon malgré les avis , j’ai teste et c’est vraiment pas mal \(comme porte d'entrée\). J’ai lui les règles il y a qq temps, j’ai balancé le pdf, il a fait maître du jeu, il nous raconte l’histoire et analyse le tirage des dés. Pas d'erreur et assez pratique.

7. **发言者 5**（回复第 6 条）：J'avais testé ça il y a un moment. C'est assez bluffant au début, puis je pense que tu te rendras compte relativement vite qu'il a des formulations et des tics de langage super relous \(et qui pour moi ont été rédhibitoires\)

8. **发言者 6**（回复第 7 条）：Il faut voir aussi de quelle AI tu parles exactement, quand c'était, quel effort, etc. Par exemple si c'était un Copilot gratuit il y a un an, c'est sûr l'expérience ne devait pas être extraordinaire. Aujourd'hui, je suis étonné des derniers modèles qui répondent instantanément, alors qu'il y a quelques mois à peine ça "réfléchissait" encore quelques longues secondes.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hilfe?\!?  
     
   Hallöchen, Its Bean a While.  
     
   Kurze Frage, ich habe am 17.12 etwas im RBTV Shop bestellt. Dort stand die Sachen sind Vorrätig, nun steht es allerdings immer noch nur auf „Bestätigt“ und es passiert nichts weiter. Bezahlt ist die Bestellung ebenfalls direkt am 17. Das ist leider sehr ärgerlich da es eigentlich morgen nachträglich als Weihnachtsgeschenk verschenkt werden sollte.  
     
   An wen kann ich mich nun wenden, die Bohnen? Oder shopify? um zu fragen wie es denn jetzt ausschaut und wie der Stand der Lage ist.  
     
   LG  
     
   Davio

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Two-color stranded knitting  
     
   I’ve reached the point in Anna Pantelous’s Learn to Knit in 50 Squares where she introduces stranded knitting. She is a continental knitter and I only know how to knit English style. The square is knit mitred in the round, which I’ve done before and am comfortable with, but before I dive in to the stranded section and make mistakes, I’m wondering if anyone can recommend videos or share tips for success. I’ve come across multiple suggestions and am a bit confused. Some say it’s best to hold one color in the right hand and the other in the left. Some suggest putting each ball into a plastic bag. Some say divide them on your finger using a ring. Some advise turning the work inside out. What should a newbie do to learn a new skill while minimizing frustration? I’d love to know how to do this and am looking forward to learning.  
     
   Thanks in advance\!

2. **发言者 1**（回复第 1 条）：Thanks so much to you both for sharing your experience and encouraging me to experiment. I’ll report back\!

3. **发言者 2**（回复第 2 条）：We’d love to see your experiments and hear your thoughts as you go along if you want to share.

4. **发言者 1**（回复第 1 条）：Hmm. I guess I need tech help. I’m trying to post a photo here but get an error message saying the file is too big. I reduced it to 1.5MB but still get the message saying my image is too large and the maximum size is 20.1MB. What am I missing?

5. **发言者 1**（引用未收录发言）：Thank you. This was done in the round \(mitred\) and I’m trying to visualize carrying the white to the front. I can’t blame it on the dpns because the misplaced whites started right away.  
     
   Re: dominance, the blue is meant to be dominant per the instructions. I wasn’t sure if I was achieving that. I’ll watch your video, thanks\!

6. **发言者 3**（回复第 5 条）：Oh, even nicer in the round. In that case the carried yarn is always to the side facing away from you. Actually it looks like a rather interesting part of the pattern even if it isn’t what you intended.

7. **发言者 4**（引用未收录发言）：Working in the round, you always read the chart in the same direction and don’t need to switch knits for purls, and the order of the K2tog and SSK will remain the same.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：CyberClaus 2027  
     
   Happy new year everyone\!  
     
   I made a cyberpunk shader setup in Blender with shaders, geometry nodes and the compositor, and put Santa in it. I also composed the track, with a distorted Jingle Bells melody hiding in it.  
     
   \[图片省略\]CyberClaus 2027 4.61920×1080 2.02 MB  
     
       
     
   \[图片省略\]CyberClaus 2027 breakdown3248×2554 4.4 MB  
     
   Santa model: “Santa Claus for 3D Print” by 3D Creator on Sketchfab, CC BY-NC 4.0

2. **发言者 2**（回复第 1 条）：so cool \!\! :hushed\_face:

3. **发言者 1**（回复第 2 条）：thank you\! :heart:

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Door interaction with colliders  
     
   Godot Version  
   4.8  
     
   Question  
   I am wondering how to make doors both react to impacts/collisions and also open and close similarly to animatable or static bodies when we use animations.  
     
   To expand, If it’s animated, the state of a door can determine the animation: open\_state plays the door open animation and close\_state plays the close animation. Now if it hits something it would penetrate or go through the colliders. However if we use a rigid body3d and throw animations away and focus on only applying impulses to the angular y axis and the linear y axis to rotate its y axis, we can open and close doors somewhat convincingly while retaining an expected physics-door impact. But how would we have that similar behavior of if the door’s state should be state\_open now, we want to rotate it 90 degrees and not go too far for example with the impulses or forces?

2. **发言者 2**（回复第 1 条）：You’d use a Joint3D node like a HingeJoint3D to restrict the rotation of the door. You can check a tutorial on how to configure the nodes like:  
     
       
       \[图片省略\]

3. **发言者 1**（回复第 2 条）：Thank you very much. I wasn’t aware this node existed.

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Immich upgrade failed because of pgvector 1.0.0  
     
   What app is this about, and its version: Immich 2.1.0~ynh1  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   While restoring Immich after a failed upgrade, it fails saying pgvector 1.0.0 is not supported.  
     
   I can see from restore script that pgvector is installed directly from postgresql apt repositiory, and I guess pgvector has been recently upgraded to 1.0.0 there.  
     
   What can I do to use a &lt;1.0.0 version instead?  
     
   Share relevant logs or error messages  
   2026-12-25 11:21:51,254: WARNING - Error: The pgvector extension version is 1.0.0, but Immich only supports &gt;=0.5 &lt;1.  
     
   2026-12-25 11:21:51,254: WARNING -     Please change pgvector to a compatible version in the Postgres instance.  
     
   2026-12-25 11:21:51,254: WARNING -     at /var/www/immich/app/dist/services/database.service.js:81:23

2. **发言者 2**（引用未收录发言）：Did the fresh install went fine?  
     
   How did you try to restore?

3. **发言者 2**（引用未收录发言）：Nice to see some progress.  
     
   It’s a long time i did not check that bash script which normally is not needed anymore as you can restore a db from immich webui \(from Administartion &gt; Maintenance menu\).  
     
   For template1 that’s strange that immich user is the owner, that’s not the case on trixie. Did you touch the db after the fresh install and before running the bash script?

4. **发言者 1**（回复第 3 条）：\[图片省略\] 发言者 2:  
     
   Did you touch the db after the fresh install and before running the bash script?  
     
   Not I didn’t.  
     
   Restore from script worked successfully, but I want to try a restore from webui as no database migration is done with the script \(my db dump is Immich 2.1.0\).  
     
   I’m facing the same user deletion error there. I’ll try again after deleting the DB from the script.

5. **发言者 2**（引用未收录发言）：is that happening with a fresh install and a db restauration from webui?

6. **发言者 1**（回复第 5 条）：Yes.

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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：推荐一个便宜的机场，量大管饱速度快，目前用着挺稳定

2. **发言者 1**：\[链接隐去\]

3. **发言者 1**：\[img\]\[链接隐去\]

4. **发言者 2**：观察一年先，明年没跑路就上车😂

5. **发言者 3**：前几天这里看到有个叫 赔钱机场 的，挺好玩就办了。稳定肯定算不上稳定或者专享线路，但是很多线路居然也搞 AI 那样的 0.1x 0.01x 倍率，下权重特别划算

6. **发言者 4**：发言者 3 量大便宜，就是节点都送中了，google 搜索后，最下面的城市显示的都是国内的城市🤣

7. **发言者 5**：发言者 3 赔钱不如以前了，如果是移动和联通还可以，直接用他家的 aws

8. **发言者 5**：不管哪家的机场，大家记得只要用电信就买带有 cn2gia 的

9. **发言者 6**：赔钱机场挺好的，7 折，14 块买 1000g 不限时

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: UtilityPad – trackpad edge and corner gestures for Mac volume

### 讨论 11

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

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to install Anubis on SteamOS

2. **发言者 2**（回复第 1 条）：Before reading, I asked myself, "Why would someone host a website on a Steam Deck?"

3. **发言者 3**（回复第 1 条）：I didn't know SteamOS shipped with systemd-sysext. I've been installing stuff in the ~/.local hierarchy or a distrobox

4. **发言者 4**（回复第 2 条）：don't ask yourself "why" but "why not"\!

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Apple network crash  
     
   Just FYI really, Apple AirPort Extreme that I use to extend my Apple WiFi to the lounge lost its marbles yesterday, leading to the need for a factory reset and reconfiguration as a WiFi extender.  
     
   发言者 2 , wondered if you’d ever seen anything similar in your AirPort Express network?  
     
   ATB, J

2. **发言者 2**（回复第 1 条）：IIRC, I’ve only ever had to do a reset once before.

3. **发言者 3**（回复第 1 条）：I recently pensioned off my Airport network devices and replaced them with a mesh setup, which is better in some respects, but the Airport stuff worked well for many years and never needed any further configuration or reset once initial setup was done.

4. **发言者 1**（回复第 1 条）：Thanks all, hopefully this’ll be the same.  
     
   ATB, J

5. **发言者 4**（回复第 1 条）：To be fair in terms of network infrastructure these things are basically classic cars with black and white number plates and no tax.

6. **发言者 5**（回复第 1 条）：I’ve still got an AirPort Extreme configured as a WAP and I have another which gives my daughter WiFi in her home office a few miles away. As far as I know they are both still working ok without any need to reset them.

7. **发言者 6**（回复第 5 条）：With trafficators :wink:

8. **发言者 6**（回复第 1 条）：Seriously, it shouldn’t need any reset despite being very old technology… but a small glitch or static charge or anything like that could cause to skid off into the hay bails.

9. **发言者 1**（回复第 1 条）：\[图片省略\]IMG\_04694284×5712 1.23 MB  
     
   All good as new, although the WiFi country setting remains at America, UK not available,…… Bought off the ‘bay as long discontinued when additional Ethernet ports required over the 2 provided by the AirPort Express.  
     
   Apple kit is just so easy to setup and configure :grinning\_face:.  
     
   ATB, J

10. **发言者 1**（引用未收录发言）：Waaayyyyy too complicated for me these days :wink:.  
     
   Have a Very Happy New Year,  
     
   ATB, J

11. **发言者 6**（回复第 10 条）：LOL You too

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Save One Movie\!  
     
   Durch ein andere Forum bin ich auf ein cooles Game aufmerksam geworden: man pickt sich von 1970 bis 2025 jedes Jahr einen von pro Jahr ausgewählten Filmen heraus. Und anschließend lässt man alle Kandidaten in einem Deathmatch gegeneinander antreten.  
     
   \[链接隐去\]  
     
   Bei mir hat sich zum Schluss „Jurassic Park“ gegen den ersten „Terminator“ durchgesetzt. Desweiteren kann man das auch mit Games, Serien und Musik machen.

2. **发言者 2**（回复第 1 条）：Bei mir war das Finale Into the Spider-Verse gegen LotR: Return of the King \(Spider-Verse gewinnt\).  
     
   Sind das die erfolgreichsten Filme der jeweiligen Jahre oder die nach IMDB bestbewertetsten?

3. **发言者 1**（回复第 2 条）：Keine Ahnung wonach das sortiert wurde. Ich prangere ja eh an, dass bei 1996 „From Dusk Till Dawn“ nicht dabei war.  
     
   Edit:  
     
   Habe nun auch mal die Serien gemacht und am Ende hat „Supernatural“ gegen „Buffy“ gewonnen.

4. **发言者 3**（回复第 1 条）：Bei den Filmen hat Das Leben des Brian vor Mulan gewonnen :muscle:  
     
   Mulan ist halt bei mir Nostalgie pur, sonst wärs zwar auch noch weit, aber nicht so weit gekommen.  
     
   Bei den Spielen gewann gerade The Legend of Zelda: Twilight Princess gegen Hollow Knight.  
     
   \(wobei mir eventuell Silksong mehr gefällt als Teil 1, flog aber vorher gegen TP raus\).

5. **发言者 4**（回复第 1 条）：Ich habe bei Rocky vs Lebowski aufgehört, es tut zu weh. :beansad:

6. **发言者 5**（回复第 1 条）：Ich hatte die üblichen Verdächtigen als Sieger gegen der Pate 2.  
     
   In manchen Jahren war das ziemlich schwierig, in anderen war da für mich kaum ein Film dabei den ich auch nur gut fand.

7. **发言者 6**（回复第 1 条）：Am Ende ist es bei mir The Dark Knight gewesen  
     
   \[图片省略\]grafik1920×847 75.6 KB

8. **发言者 6**（回复第 1 条）：Die Entscheidung tut echt weh, sind beides sehr gute Serien:  
     
   \[图片省略\]grafik1920×1142 118 KB  
     
   Die letzten 3 waren, Avatar, the Pitt und FMA Brotherhood und FMA hat gewonnen  
     
   \[图片省略\]grafik1920×893 85.8 KB

9. **发言者 2**（回复第 8 条）：The Pitt ist so gut\! :beangasm:  
     
   Nächste Woche neue Staffel\!

10. **发言者 6**（回复第 9 条）：Ich weiß, bin so heiß darauf :star\_struck:

11. **发言者 1**（回复第 1 条）：Hier auch nochmal meine jeweiligen Sieger in der Übersicht:  
     
   \[图片省略\]SaveOneResults1920×357 94.5 KB

### 讨论 15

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

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 少子化的原因是台男拒絕行房  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   【求愛不成藉口送飲料！壯碩女脫褲硬上已婚男同事　他崩潰向妻哭訴：我覺得好髒】  
     
   更因此罹患精神疾病...  
   其實如果有病就該看醫生……  
   不然少子化會越來越嚴重……

2. **发言者 2**（回复第 1 条）：ID

3. **发言者 3**（回复第 1 条）：所以你是要批評女生還是男生？

4. **发言者 4**（回复第 1 条）：整天廢文洗版洗滿三篇 有病要看醫生

5. **发言者 5**（回复第 1 条）：少子化的原因是害怕生出這種反串廢

6. **发言者 5**（回复第 1 条）：文仔

7. **发言者 6**（回复第 1 条）：我看不懂這篇在表達什麼

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Any way to change resolution without changing viewport size?  
     
   Godot Version  
   Godot-mono 4.7  
     
   Question  
   I’d like to change my game’s resolution - the only way I know how to do this is by changing viewport size in project settings yet doing this results in the view of my game either zooming in or out.  
     
   This is an issue because I’m in an early stage of my 2D pixel-art game where I’m still deciding on the resolution and so I’d like to be able to change it without having to tweak all the positions, movement parameters, etc \(which is what this issue is getting in the way of\).  
     
   I’ve tried changing display window settings to this \(below\), as well as tried combinations of all the other options as well, but the issue is still occurring.  
     
   \[图片省略\]  
     
   I’ve also tried changing viewport size and then adjusting the zoom of my Camera2D node to revert the zoom-in but that ends up not changing the resolution.  
     
   I’m not sure if there’s something fundamental I don’t understand but I really hope there’s a workaround for this - big thanks to any/all responses :slight\_smile:

2. **发言者 2**（回复第 1 条）：The go to would be to decide on a best-estimate resolution, and allow it to expand with nearest texture filter. It’s really, as far as I know, just to make a best guess based on measurements and visions before you start the bulk of the design.

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Problem upgrading Castopod. Possibly due to exFAT archive drive  
     
   What app is this about, and its version: Castopod 1.15.5~ynh2  
     
   What YunoHost version are you running: 12.1.46  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   Hello, an attempt to upgrade Castopod failed  
     
   Error: “500”  
     
   Action: “PUT” /yunohost/api/apps/castopod/upgrade  
     
   I think this is something to do with me using an external ExFAT drive for the show archive and that Unix systems don’t behave the same way. However, I’m quite out of my depth on such things\!  
     
   Any help on how to proceed much appreciated.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   The second command returned nothing.  
     
   Can you try in addition  
     
   chown castopod:castopod /home/\[链接隐去\]  
     
   report the output if any, and eventually repeat step 1’s command of my previous message and report the output ?

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：家里准备更换硬装了  
     
   快十年了，当时的家装是家里老人请的亲戚装的，被坑得很惨，能装出厕所比走廊水位高的离谱情况，刚好家母明年5月退休，终于有时间了，准备7月8月监工给家里彻底翻新，想咨询一下各位肥肥，有什么必须注意的地方或者技巧。  
     
   预计是把墙、地、下水全部改掉，也包括部分软装的更新换代，主要是灯、空调这类的电器，我和家母都对这些真的不是很懂，还请肥肥们请多指教

2. **发言者 2**：蹲，我家也打算装修，肥哥装修期间家人住哪，租房子吗

3. **发言者 1**（回复第 2 条）：\[引用第 2 条\]  
     
   我在工作地区有公司提供的房子，家母确实是要租房了，这个也是需要考虑的东西

4. **发言者 3**：老房改造建议全程自己跑，省钱省心就是费点力气，但建议你阴历二月二以后动工，因为年底绝大多数工厂已经歇了，这个时候交需要加工的，比如定制类的钱很容易出现漫天要价/卷款跑路风险。  
     
   这年头钱难赚，我个人建议是不要听任何人推荐的人，一般有提成，个人建议是比如你想铺瓷砖，那你就去瓷砖店逛，选一家老板看上去踏实、实在、真诚的，材料选价格适中偏高的，带上你家最会砍价的人往下砍价。并且安装让他们给你找个靠谱的瓦工，材料商是知道行业内水平的，你这样翻车概率就小。  
     
   买材料可以这两天去买，跟老板讲明年开年再做，有些老板为了现在甩货/开年有单，会愿意给你个低价。

5. **发言者 3**：细看了下，七八月装的话也是好的，这个时候是装修行业的淡季，砍价也很好砍。  
     
   硬装一定要品质居中/偏好，因为坏了没办法修。  
     
   后续长期使用且有概率售后的，尽量买线下，因为线上的售后跟见了鬼一样。我家的净水器是我妈网上买的，格力的，换了三次，到现在还在追着我杀，恶心坏了，格力或许空调可以，但净水器别买了，

6. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   不只是贴瓷砖，铺地板、刷墙、排水排电全套，这种我应该怎么找人呢，或者在预算允许的情况下是不是那种一站式家装公司也会比较有保障？

7. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   明白，这种我会找一些比较好的牌子多对比一下的

8. **发言者 4**：阿肥个人建议：不要找那种装修公司  
     
   阿肥家里之前有一次装修毛坯房，就是家长被装修公司的销售（应该也算销售？）一天到晚献殷勤、最后忽悠着签了合同。结果装了快一年依旧七零八落，一点都不满意，小问题频出。公司其实就是一个中介，施工的时候各个环节直接还会出现拖延扯皮的情况。而且这还是建立在不少软装都是自己去精挑细选了的情况下，因为装修公司最开始承诺的那些软装根本没眼看\( ´\_ゝ\`\)

9. **发言者 5**：别找全屋定制\( ´\_ゝ\`\)血泪教训

10. **发言者 4**（回复第 8 条）：\[引用第 8 条\]  
     
   这里是指那些大的装修公司。阿肥家里早年间装的两套房子是请的那种小工作室或者施工队来装，那时候就装的很满意。现在家里人也一直后悔为什么不找以前帮忙装修的工头来装这套新的\(;´ヮ\`\)7

11. **发言者 1**（回复第 10 条）：\[引用第 10 条\]  
     
   明白了，小工作室有一单是一单，会认真干，到时候我找找看这种小工作室吧

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Reflections in the mud - Tioga Meadows, California.  
     
   The best way to go from Mono Lake \( Tufa and Toxic Water \) to Yosemite Valley \( Drama in Yosemite Valley \) is to drive the famous Tioga Pass Road and stop along the way to take some pictures…  
     
   IMG\_2620.CR2 \(25,0 MB\)  
     
   This file is licensed Creative Commons, By-Attribution, Share-Alike.  
     
   \[图片省略\]IMG\_2620\_PIX2058×1411 706 KB

2. **发言者 2**（回复第 1 条）：Greycard:  
     
   \[图片省略\]IMG\_26202048×1365 1.9 MB  
     
   IMG\_2620.CR2.gcd \(18.1 KB\)

3. **发言者 3**（回复第 1 条）：cropped for analogous shapes in the mountains and clouds:  
     
   \[图片省略\]IMG\_2620\_RapidRAW2048×1365 709 KB  
     
   IMG\_2620.CR2.rrdata.zip \(392.2 KB\) \[RapidRAW 1.7.5\]

4. **发言者 4**（回复第 1 条）：saturation curve, tone equalizer and contrast &amp; texture did the job her, bit of haze added. Wanted to convey a light, fresh, cool spring mood.  
     
   \[图片省略\]IMG\_2620\_0\_013200×2042 1.33 MB  
     
   IMG\_2620.CR2.xmp \(20.4 KB\)

5. **发言者 5**（回复第 1 条）：darktable 5.6.2  
     
   \[图片省略\]IMG\_26201979×1318 997 KB  
     
   IMG\_2620.CR2.xmp \(8.2 KB\)

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：macOS26 以后一直想给鼠须管换个 Liquid Glass 风格的皮肤，最开始想着改改 YAML 配置就行了，结果折腾了一圈发现效果始终不太理想。  
     
   原版鼠须管用的是 NSVisualEffectView，也就是传统的毛玻璃效果。通过皮肤配置可以调整背景颜色和透明度，但调得太透明，底下的文字就会透出来，影响阅读。调整整个窗口的透明度，又会导致候选文字和选中项的蓝色一起变淡。  
     
   看了下源码，发现还是得改代码。于是基于官方 1.1.2，参考了鼠须管上游的相关提交，接入了 macOS 26 引入的原生 NSGlassEffectView，同时把玻璃背景、候选文字和选中区域分开绘制，这样就可以单独调整玻璃层的透明度了。  
     
   自己用下来感觉还不错，打包分享给大家。  
     
    \[链接隐去\]   
    \[链接隐去\]   
      
   支持横排、竖排，深浅色跟随系统，玻璃透明度和边框宽度也可以自行调整。  
     
   已经安装官方版的朋友可以直接覆盖安装，原有的输入方案、配置和词库都会保留，首次启动会自动备份原来的皮肤。  
     
   安装包已完成 Apple 签名和公证，源码也放在了 GitHub 上。  
     
   特别感谢 Lufs X 分享的 macos12\_light 皮肤，升级 macOS 26 之前我用了很久，这次也是在他的皮肤基础上修改的。  
     
   项目地址及下载：  
     
   \[链接隐去\]  
     
   欢迎试用，有什么问题可以直接提 Issue。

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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 2026年總結  
     
   是否同意記者抄文：NO  
     
   上面討論頻率的回文，板友rnwk寫的是真的好  
     
   我們家也的確差不多是這樣，平常沒事也是要抱要親  
     
   時間到了自然會約，上班、出遊太累了，健身房太認真了就補隔天  
     
   上週下了班一堆鳥事心情很差，老婆坐在對面吃飯，我說:老婆妳可以對我笑一下嗎  
     
   她歪著頭對我笑說怎了啦? 我說看妳笑，我心情會好一點 PS:女兒這時已在旁邊翻白眼  
     
   當天晚上就約睡前了  
     
   頻率的話也是在網路看到有人分享app可以記錄下來，而且他的次數超高  
     
   2025年時就開始有紀錄，但都沒有很確實  
     
   今年覺得好像應該確實記下來，轉成圖表之後看滿有趣的  
     
   常常還會被老婆提醒紀錄了沒\!  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   用的App是一個隨便找的免費軟體\(Sex Tracker\)，單個月看介面還行  
     
   但是要總結時就沒有很完整，Partners 可以儲存多人，可是我選項只有1人\(XD\)  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   把數據丟給AI做了這圖，老婆說55次平均一周一次算及格了。 我:今年KPI達標\!  
     
   如果沒有出差分開、感冒、帶小孩出國10天，感覺可以再往上增加?  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   在一起第17年，還是每天想黏在一起，明年邁向第18年\!  
     
   補一張昨天的日常對話  
     
   \[链接隐去\]  
   \[图片省略\]

2. **发言者 2**（回复第 1 条）：這不是閒聊，是放閃吧......

3. **发言者 2**（回复第 1 条）：啊板上分類是閃光XD

4. **发言者 3**（回复第 1 条）：好閃好閃

5. **发言者 4**（回复第 1 条）：很棒，我覺得女生跟情緒價值真的很重要；男生真的會

6. **发言者 4**（回复第 1 条）：很開心，可惜好像真的蠻難的。

7. **发言者 3**（回复第 1 条）：  我也覺得男生跟情緒價值很重要，女生會很開心，可

8. **发言者 3**（回复第 1 条）：可惜好像蠻難的。畢竟有些人會精進自己，有些人先檢

9. **发言者 3**（回复第 1 条）：討伴侶

10. **发言者 5**（回复第 1 条）：重點是夫妻"兩個人都覺得可以，就是正常"啊

11. **发言者 6**（回复第 1 条）：婚姻版也在發年報？？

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

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nait 50 - speaker pre-installed plugs  
     
   Got a new Nait 50.  
     
   Speaker pre-installed plugs - how do i remove these? Do I simply pull them out? They seem pretty tightly fixed.  
     
   Appreciate the feedback.

2. **发言者 2**（回复第 1 条）：They just pull out.

3. **发言者 3**（回复第 1 条）：First impressions and pics a must\! What an amplifier\!

4. **发言者 4**（回复第 1 条）：Wiggle and pull at the same time.  
     
   Ooer. :face\_with\_hand\_over\_mouth:

5. **发言者 3**（回复第 4 条）：\[图片省略\]image1844×970 110 KB

6. **发言者 5**（回复第 1 条）：I have a Naim 50 and have wondered what their purpose is vs conventional connection.

7. **发言者 6**（回复第 6 条）：They are just banana plugs, but a Naim design that works well with their own speaker cable and amps, as long as you can accommodate the right angled design.

8. **发言者 5**（回复第 1 条）：Thanks 发言者 6 , I’m not using Naim cable so I guess I don’t need them. They are quite loose so may just remove them.

9. **发言者 6**（回复第 8 条）：If you’re not going to use them just stick them back on the box in case you ever change your mind. They are a good design for Naim amps, and I wouldn’t rule out using them with other cables if that’s what you have.

10. **发言者 1**（回复第 1 条）：Tks for all the feedback. I was able to pull them out.  
     
   I use nac a5 - so with these new plugs can you only solder the wire in?  
     
   Appreciate the feedback.

11. **发言者 4**（回复第 10 条）：\[图片省略\] 发言者 1:  
     
   I use nac a5 - so with these new plugs can you only solder the wire in?  
     
   \[图片省略\]IMG\_14971920×977 275 KB  
     
   Yes  
     
   Or use single banana plugs.  
     
   :\+1:

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I'm not a big fan of many badges and their display  
     
   The new beta badge screen is nice, but it feels really unsatisfying to be shown that there are so many badges I’ll never have. It’s a gamificiation part of 某社区 that feels more about gamifying 某社区, than actually learning Japanese.  
     
   The previous display of badges felt more like badges were there to collect, not as a series of tasks to complete. Here it feels I’m being shown “you’ll never complete these, have fun being stuck at  ~50%.” Gamification is fun if it feels achievable, some of these badges are extremely tedious, require referring friends, or buying a lifetime subscription. This feels a bit demoralising.  
     
   It’s not a big issue, but I feel this feature does the opposite of what it wants to make me feel. One could even argue that extreme gamification and grinding is counterproductive to learning Japanese.  
     
   \[图片省略\]Screenshot\_20261231-1249051080×2201 426 KB

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Finished before Christmas  
     
   \[图片省略\]431181920×1406 632 KB

2. **发言者 1**（回复第 1 条）：I had to cut my project down to display it here.   It covers the hips and it’s in Aran.  I find the neck too big.  Halfway through neck I changed to smaller needles, they were smaller than rib needle choice.  I think it i do it again I will g down further in needle size on neck.  It’s actually a bit tight on hips too.  Something I didn’t expect.

3. **发言者 2**（回复第 1 条）：That’s beautiful.  I have problems with neck too large all the time.  Are you up for redoing the rib?

4. **发言者 3**（回复第 2 条）：Really well done\! Great color choice and lovely pattern. What pattern did you follow?

5. **发言者 4**（回复第 1 条）：Very nice.  
     
   I did sweater surgery on my son’s sweater neck which was too big. It felt daunting but the result was such a transformation and it went from never worn to well worn.  He had found the neck painful on his shoulders due to the too-large size.  Rather than reducing the needle size I reduced the stitch count.

6. **发言者 1**（回复第 3 条）：Not at the moment, but I have hung it up in my bedroom and maybe if I look at it long enough it will make a decision.  I hate the pick up and knit and I will have to unpick both front bands to redo the neck.

7. **发言者 5**（回复第 1 条）：Would you use the same yarn for your next sweater, or try something softer and lighter?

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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：American lion  
     
   \[图片省略\]AmericanLionFrame1\_HD1920×1080 1010 KB  
     
   \[图片省略\]AmericanLionFrame5D\_HD1080×1920 927 KB  
     
   \[图片省略\]AmericanLionFrame\_HD\_sunset1920×1080 867 KB  
     
   \[图片省略\]sshot-242785×1779 588 KB  
     
   \[图片省略\]sshot-342720×1780 561 KB  
     
   3D reconstruction of the American lion \(Panthera atrox\), a formidable predator that roamed North America during the Pleistocene epoch. Approximately 20% larger than modern lions, it had a more muscular build and longer limbs. Modeled in Blender, textured in ZBrush, and fully rigged for animation.

2. **发言者 2**（回复第 1 条）：so nice \!\! :grin:

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近在补神奇动物在哪里。实不相瞒其实一开始就是冲着魔法拔叔来的，但前面两部给我看蒙圈了，分不清谁是格林德沃了\(　ﾟ 3ﾟ\)

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Darktable: UI tidy up...  
     
   Just wondering how I delete an unused item from my module stack, this time a watermark?  
     
   \[图片省略\]watermark318×118 4.87 KB  
     
   The one disabled is the one I’d like to go. The enabled ones should stay as is.  
     
   Hoping someone can help.  
     
   Cheers.

2. **发言者 2**（回复第 1 条）：Click on the double square icon, then “delete this instance” or am I missing something?

3. **发言者 1**（回复第 2 条）：Perfect. Thanks\! I knew it would be easy, but just couldn’t figure it out.

4. **发言者 2**（回复第 3 条）：glad it worked :slight\_smile:

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：祝新年快乐

2. **发言者 2**：新年快乐！

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Would you implement a WGS84 Earth in a physics simulator  
     
   I am currently working on a rigid body 6-DOF physics simulator but right now it is using a flat earth and I was looking to implement a more realistic one. How would I do this to ensure simulation accuracy and not have to rewrite half of the repo.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   哎，我真的覺得老公沒有很差欸  
   但妳的困境我大概能了解  
   我幫妳分析一下  
     
   —  
     
   首先  
   一：老公家境不錯，薪水家用也給的可以；這個條件是好的。  
   （但每次拿出來說嘴和情勒Bad）  
     
   二：老公看起來會去運動，在那方面的事情上也對妳是渴望的；功能ok  
   （但運動頻率太常加上結束又跑去鬼混\+要的時候不看妳狀態意願Bad）  
     
   三：老公看起來在照顧家庭和對孩子的渴望上是有的  
     
   四：這點我覺得也最重要，我覺得他是會認錯的人；但有沒有改變？這個我不知道只有你  
   知道。  
   我覺得會認錯已經贏80%的人了，剩下就是看看有沒有辦法真的改變；只要能改變，就有  
   機會。  
   而且他現在弱勢下風，籌碼跟談判權在你手上，大可以利用這次機會好好溝通教育和約法  
   三章。  
     
   —  
     
   綜合以上  
   要不要給機會  
   我覺得可以從兩個面向出發思考  
   那就是「理性」與「感性」  
     
   —  
     
   先說我自己，我是理性派  
   看起來先生在經濟、生理上ok、也有育兒和認錯這些都沒有大錯，要知道有一堆是連最基  
   本的經濟和性功能都有問題的另一半；我自己會選擇對小孩跟對現況最好的方式就是維持  
   著，然後自己也慢慢在經濟上心理上做準備。  
     
   但我會明確告訴對方，現在這個時間點就當作「觀察起始日」；能不能繼續婚姻我們一起  
   努力，你要改掉你那些壞毛病，我也會好好調整自己的心情盡力去Sup你。  
   約法三章  
   你興趣去做但家務孩子也要顧  
   爭執只對事情不要講有的沒的  
   把我心靈狀態顧好我也會給你你需要的心理與生理的情緒價值。  
   去嘗試看看，真不行就止損。  
     
   看看有沒有緣分當終身的隊友，越來越愛；如果不行，女兒長大我們責任告一個段落就各  
   走各的。  
     
   我自己看過類似的通常繼續有6-7成都還是走不久，但因為大部分都是有一方真的很爛；  
   但我覺得你們兩個都還可以感覺不至於不行？  
     
   —  
     
   再來就是「感性」派  
   感性就非常簡單  
   你問看看你自己還有沒有「愛」他？  
     
   有，那你願不願意給他機會？  
   沒有，那你願不願意試著重新愛上他？  
   就這麼簡單。  
     
   感覺妳目前就是情緒上很不開心，所以很想趕快抽身不要再管這些有的沒的了；但感性用  
   事是真的蠻容易後悔或是沒想清楚的，建議冷靜後再想想。  
     
   —  
     
   選那個都沒有錯，因為變數太多沒人能預知結果。  
   他會不會變好、妳會不會幸福、他會不會過更好、亦或是一蹶不振，Who knows ？  
     
   我自己會理性給機會，再觀察。  
     
   如果要直接感性硬幹到底，妳要想歐；現在是對方\+家長都還保持一個和平在挽留妳，是  
   妳籌碼最多最能喊的時候；一旦真的撕破臉要法院見，不但小孩未必是妳的；搞不好連離  
   婚條件都很差。  
   妳先生跟婆婆這種人其實我看過蠻多蠻典型的，就是他們認錯一定是很真誠很努力的挽留  
   你求你原諒；因為還把妳當「自己人」，但只要撕破臉一定也是最狠的不會讓那種。  
   對妳真的好嗎？姐妳要想清楚...

2. **发言者 2**（回复第 1 条）：這篇我蠻認同的,觀察期可以拉長,或是加簽協議

3. **发言者 3**（回复第 1 条）：所以我覺得離婚也不錯， 不離不知道， 離了可能就會

4. **发言者 3**（回复第 1 条）：發現， 從住免錢變成租房， 從拿了家用還有錢存變成

5. **发言者 3**（回复第 1 条）：自己要掏出生活費和一子的養育費，還想當主顧會是

6. **发言者 3**（回复第 1 条）：什麼情境。

7. **发言者 1**（回复第 1 条）：確實。我比較不懂原Po那兩篇一堆人推文說這個男人世

8. **发言者 1**（回复第 1 条）：界爛趕快離開，真的有這麼爛嗎？

9. **发言者 4**（回复第 1 条）：網友覺得都不重要啊 重點是她自己想離

10. **发言者 5**（回复第 1 条）： 1.酗酒 2.叫小姐 3.拿錢壓人 4.肯認錯？對不起下次

11. **发言者 5**（回复第 1 条）：還敢。 這樣還能叫沒有很差，根本爛到出汁了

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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vorschlag für Maschinellen Edit: Neue DB-Aufzugs-IDs importieren  
     
   Liebe Mapper:innen,  
     
   im Rahmen der Organised Editing-Aktivitäten bei DB InfraGO wurde der Wunsch an uns herangetragen, unsere neuen Deutschen Infrastruktur-IDs \(DIIDs\) für Aufzüge an Bahnhöfen in die OSM-Datenbank zu importieren, wo dies aufgrund bestehender Tags mit unserer Equipmentnummer \(FaSta-ID\) automatisiert möglich ist.  
     
   Wir haben zu diesem Zweck ein Proposal für einen Automatisierten Edit entworfen, und bitten um euer Feedback dazu. Dort findet Ihr auch eine detailliertere Erklärung zum fachlichen Hintergrund der neuen ID.  
     
   Ich hoffe, dass wir alle notwendigen Informationen hinterlegt haben, falls ihr Verständnisfragen oder Rückmeldungen habt, kommt gerne auch jederzeit auf uns zu.  
     
   Viele Grüße  
     
   Julius Tens für das Team Bahnhofsdaten der DB InfraGO

2. **发言者 2**（回复第 1 条）：Vielen Dank\! Ich bin einer der Leute die da immer wieder nach gefragt hatten, die DIID in OSM zu haben würde uns bei Transitous erlauben Echtzeit-Zustandsinformationen von Aufzügen im Routing zu berücksichtigen, was insb. für Rollstuhl-Routing höchst relevant sein kann.

3. **发言者 3**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   Verständnisfrage: Gibt es irgendwas, das wir hier tun können/sollen, oder ist das nur eine Feststellung “für’s Protokoll”? :slightly\_smiling\_face:  
     
   Achso, das waren nur ein paar Statistiken über den Umfang des Edits. Wenn ihr möchtet, könnt ihr sie auch übernehmen, sonst gibt es da nichts zu tun :\+1:

4. **发言者 4**（引用未收录发言）：Für die neue Wheelmap mit OSM-Aufzugssupport würde das dann auch direkt für Aufzüge ohne DIID \(z.B. in Einkaufszentren\) gehen.  
     
   was meint ihr? :slight\_smile:

5. **发言者 5**（引用未收录发言）：Bei den Aufzügen stehen so viel ich weiß die refs irgendwo auf dem Tyenschild etc. Von daher OTG-konform.

6. **发言者 4**（回复第 5 条）：Jepp, wo ein Typenschild mit Seriennummer existiert, wäre das konform mit diesem Proposal auf diese Art z.B. mit ref:manufacturer:serial abbildbar.

7. **发言者 3**（回复第 1 条）：Danke für die Ausführungen. Von meiner Seite sind alle Fragen geklärt.

8. **发言者 5**（引用未收录发言）：Aus meiner Sicht sollte der Key so gestaltet sein, dass klar wird was diese ref genau ist. Sowohl für den unbedarften mapper als auch für einen unbedarften Auswerter. Für mich eher ref:IID:DE, weil es das gleiche vermutlich in Frankreich, … auch gibt.

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 summaries in japanese just clicked for me  
     
   All those concepts, hints, and summaries make absolutely so much more sense in Japanese; it’s mind-blowing…  
     
   Like daaaah… but it took a whiiile.  
     
   That’s it, post end.

2. **发言者 2**（回复第 1 条）：Hell yeah dude, 頑張れ

3. **发言者 3**（回复第 1 条）：Yeah true, but most of the time I’m just too lazy to read them :smiling\_face\_with\_tear:

4. **发言者 4**（回复第 1 条）：Aboslutely the same as the post above.  
     
   But if they’re that much more helpful, I’m going to have to give them a try.

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Better than Christmas day  
     
   I bought a lot of knitting patterns on vinted before Christmas only cost a poind.  With postage and protection £4.55. There are 80 patterns and 3 baby books plus an Aran compilation.  The vast majority are baby patterns and kids.  Some delightful vintage patterns too\!\[图片省略\]431401920×2560 762 KB

2. **发言者 2**（回复第 1 条）：What a treasure\! What is going to be the first project?

3. **发言者 1**（回复第 1 条）：\[图片省略\]431411920×2560 685 KB  
     
   \[图片省略\]431421920×2560 736 KB

4. **发言者 1**（回复第 2 条）：\[图片省略\]431431920×1440 277 KB  
     
   Not one of these\!

5. **发言者 1**（回复第 1 条）：Might do this..  love cardies\!  
     
   \[图片省略\]431441920×1440 313 KB

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Challenge \#1228 "\( out of? \) The Comfort Zone" \(01/01/27\) Entries OPEN  
     
   Theme \#1228 for Friday 1st of January 2027 is:  
     
   \( out of? \) The Comfort Zone  
     
   Entry closes on Monday, 22:30 GMT \(Mon, Jan 4, 2027 10:30 PM\)  
     
   How do I post my entry? Here is an Example: \(click to open\)  
   Title: Stop Here?  
     
   \[图片省略\]demo512×512 373 KB  
     
   pure  
     
   Please remember to state if your entry is pure, open or non-competing.  
     
   “There are two main goals for these contests: Fun and Glory.  
     
   Fun: You get only 4 days to create a cool image, based on the theme for the week.  
     
   Glory: After 2 days of voting, a winner is declared. The winner picks the theme for next week and will be featured in the Feature Row.”  
     
   For details please check out the: CHALLENGE RULES  
     
   Btw.: Comments are welcome in both threads \(entries/voting\). Have fun\! :slight\_smile:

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

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Map view : automatic tagging according to location  
     
   In map view, when a picture is positioned inside the shape \(circle or rectangle\) of a location, Darktable tags automatically the picture with the location name.  
     
   However, I noticed that somme pictures, which are positioned inside the shape are not tagged this way.  
     
   It seems to happen when the picture is rather close to the shape’s perimeter.  If I increase significantly the size of the shape , then the pictures are correctly tagged. However, doing so location’s shape is much bigger then what it should be.  
     
   Is there a way to modify this behavior ? Or is it a bug in software ?

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Nac 72 Selector switch.  
     
   Hello. Has anyone had experience with crackling/ distortion being introduced via a suspected dirty selector switch on the Nac72 preamp? If so, how is it remedied? Thanks.:grinning\_face:

2. **发言者 2**（回复第 1 条）：It’s usually the remote switch that needs cleaning with switch cleaner. However, that may only be temporary fix if a new selector is needed.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Stop right hand finger pain  
     
   I have been knitting for decades but recently I get finger pain in right hand.  It is arthritis I think, maybe it’s due to having fingers bent, holding yarn between thumb and forefinger, other fingers curled.  I have tried to modify yarn grip, so my fingers were out straight, curled around my pinky finger, under next two and over index, but it’s so slow and clumsy.  I don’t think I’m in the best pattern to start to try to continental knit as I’m doing a k2P2 pattern.  Any ideas?

2. **发言者 2**（回复第 1 条）：Oddly enough I find handwashing dishes in hot water helps a lot with my hands.  The moist heat with hands moving is what does the trick I think.  For knitting I do all I can to minimize hand and finger movement and never ‘grip’ the needles or yarn. I hope you find your solution soon.

3. **发言者 1**（回复第 1 条）：Thanks for all those tips.  I have found Cotswold lavender muscle rub nice too use on the hands to relieve the aches a bit.  I also make myself stop for a bit.  The shoulder pain did stop when I changed to short interchangeables.  It’s just finger pain and base of thumb mostly.  I decided it was arthritis as my mum got it too.  I haven’t got any deformity like she had though.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 大家會為了免運硬湊金額嗎  
     
   還好 我本來就會看急用與否 不急就累積到一定程度再買  
     
   如果是對岸還會掌握半年六次的額度  
   一起買算一次  
   最近就在等喜歡的手機跟手錶殼  
   打算明年換成Apple Watch S12  
   還在考慮繼續買愛馬仕的鈦材質還是陶瓷  
     
   手上的舊款再送人就好  
     
   然後買一下閃魔出保護iPhone 拍照鏡頭平台的保護貼 像我小米的就有貼 用起來安心多了

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Mint Axe \(Fortnite\)  
     
   \[图片省略\]detail2700×2160 800 KB  
     
   \[图片省略\]render3000×3000 772 KB

### 讨论 47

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

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dan-m  
     
   Hi anyone heard from Dan yet?

2. **发言者 2**（回复第 1 条）：\[某参与者\] is in a good shape, after your surgery 10 days ago?

3. **发言者 1**（引用未收录发言）：Thanks Skeptical…

4. **发言者 3**（回复第 3 条）：Hope all is fine. :folded\_hands:  
     
   He’s either chilling or driving the neighbours round the bend.

<!-- samples:end -->
