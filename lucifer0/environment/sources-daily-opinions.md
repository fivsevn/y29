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

<!-- intake-request:intake-2d0a0c8fad4b41bba416f23c39f7ffe8 -->
<!-- samples:start -->

采集时间：2026-12-02 12:05:15（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Speakers of languages that have similarities with Japanese - Tips and Discussions  
     
   Hello, everyone\! I’m Samuel from Brazil, and I would like to start a conversation I haven’t seen before around here:  
     
   Does anyone learning Japanese already speak Chinese or Korean \(or any language similar to it\)? I’ve been to college in China, and can speak mandarin fluently - which have been of great help - but I haven’t found anyone that shares a similar experience yet. I would love to have someone to share thoughts, ideas and even stories\!  
     
   If you can speak any other language that shares similarities with Japanese, like Mangolian or Turkish, please feel free to share your thoughts too\!  
     
   Well, I’ll be the first one:  
     
   Passing JLPT N5 and N4 was quite challenging for me, which made me think N3 would be crazy difficult, but it ended up being easier in some ways. The fact that more kanji show up on N3, compared to previous levels, helped me guess correctly many questions that had words I haven’t seen yet \(in Japanese\) at that point.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：My daughter bought me an Advent calendar  
     
   And since today is the 1st of December I can open it :\+1:  
     
   \[图片省略\]20261201\_093944830×1080 326 KB  
     
   The first is an 70% dark chocolate filled with a Lochlea whisky\!  
     
   \[图片省略\]20261201\_1101391019×1080 306 KB

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：how to create yoke on kid's chevron band pullover  
     
   Hi. I’ve started a Caron  Kid’s chevron band pullover sweater. It’s knitted on circular needle from the bottom up. I figured out how to add the sleeves to the sweater and there are now 200 stitches on the circular needle. The next instructions are:  
     
   Next rnd \(dec rnd\): \*K2tog. Knit to 2 stitches before the marker\(beg of sleeve\)Ssk. Slip marker. Repeat from \*around.  
     
   Rep dec rnd every 3rd rnd 7 more times, then every 2nd rnd 9 times more. 64 stitches remain.  
     
   I’ve done the math and to me, I’m only decreasing 4 stitches each decrease row, which is only a decrease of 68 stitches. The neck is supposed to be 7 1/2 inches wide and mine is almost 18.  
     
   Any help would be appreciated. Thanks\!

2. **发言者 2**（回复第 1 条）：Welcome to the forum\!  
     
   \[链接隐去\]  
     
   You should have 2 markers at the join of the sleeves to the front and 2 more markers at the join of the sleeves to the back. Then there are 2 decreases each side of the 4 markers for 8sts decreased per round. Times 17 \(1\+7\+9=17\) that’s 136sts decreased leaving you with 64sts.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 台灣人很愛看星座  
     
   一直以來都覺得都覺得  
   其實實實在在的把生活過好  
   好像也不用迷信的一直透過星座跟生肖等運勢來想像自己生活會不會過得好  
   但最近因為工作有點不順開始接觸星座反而真的會讓自己安心一點  
   後來想想這樣也沒有不好

2. **发言者 2**（回复第 1 条）：有些人不相信星座，但真愛來的時候

3. **发言者 2**（回复第 1 条）：研究星座資料比誰都來得認真，所以

4. **发言者 2**（回复第 1 条）：這種事真的很難說。

5. **发言者 2**（回复第 1 条）：不相信的這一派，她們認為生長環境

6. **发言者 2**（回复第 1 条）：關鍵

7. **发言者 2**（回复第 1 条）：她們認為生長環境才是關鍵

8. **发言者 3**（回复第 1 条）：這種跟宗教是類似的 是在讓你安心

9. **发言者 3**（回复第 1 条）：的 不是在讓你判斷做決策的

10. **发言者 4**（回复第 1 条）：國師就是這樣產生的

11. **发言者 3**（回复第 1 条）：例如一件事有A方法和B方法 你不知

### 讨论 5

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

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cinnamonのスクリーンショットツールが変更  
     
   CinnamonのスクリーンショットツールがGnome ScreenshotからCinnamon Screenshotに置き換えられました。  
     
   これで保存ダイアログが出るようになってちょっと困惑しましたが、設定から自動保存を選べるようです。

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Gymtype – A Gym for Coding and Typing  
     
   I created this cause i felt there was a growing need to keep in practice the skill of typing and coding by hand.But does doing the same thing over and over get boring, i dont think so the background should help keep you a bit more stimulated i think .anyways let me know if you have any thoughts or improvements.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A good discover : triggahfunk  
     
   \[图片省略\]

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\( ﾟ∀。\)说起来肥哥们做噩梦的时候，是会一直1“啊啊啊啊啊”地逃还是2“我好怕我好怕”地游走还是3“淦他娘的跟你们爆了”然后开始攻击噩梦里具象化的东西呢  
     
   之前我是1\+2但这几天开始3了，不知道是年底压力太大还是别的什么影响

2. **发言者 2**：跑到无处可逃的时候就开始ttk了\( ﾟ∀。\)7

3. **发言者 3**：我的噩梦通常不是鬼怪或者坏人等有实体的对象，而是天灾或者意外，能做的往往只有独自悲伤\( ´\_ゝ\`\)

4. **发言者 4**：硬了（?）

5. **发言者 5**：其实是害怕到走不动路\( ´\_ゝ\`\)

6. **发言者 6**：没有过追逐（？

7. **发言者 7**：要不死命跑不动，要不整个人飞起来\( ﾟ∀。\)还有莫名奇妙的非线性移动

8. **发言者 8**：完全无法控制梦中的行动\( ﾟ∀。\)但是遇到一些相当绝望的情况（比如考试结束前五分钟一字没写）会突然意识到是梦于是醒过来\( ﾟ∀。\)

9. **发言者 9**（回复第 3 条）：\[引用第 3 条\]  
     
   一样

10. **发言者 1**：\( ﾟ∀。\)/确实吼，天灾之类的情况只能躲，虽然我梦到的这方面相对不太多  
     
   但考试、啊那确实！都当了几年社畜了还是会突然梦到在做高数题但我已经完全忘光光了的情况！往往会是认知到“wait a fu\*king minute我不是都社畜了吗我什么还要考试”后突然就僵直画面-醒来了  
     
   我们至今还没从上学的ptsd里逃离吗\( ﾟ∀。\)

11. **发言者 10**：4.邀请怪物来自己卧室做爱  
     
   \( ´ー\`\)不知道怎么回事但我确实做过这样的梦。大致内容是住酒店时看见怪物在走廊游荡，于是大开房门邀请他来操我  
     
   可惜还没来得及发生什么就醒了\( ´ー\`\)

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Undo and some windows locking during doing project  
     
   Hi  
     
   I got big problem that I cant solve. I tackled it once two years ago, couldnt fix it. Stayed on 4.0.2 for 2 years. Now I wanted to try newer blender again and it’s same thing.  
     
   When I open older files \(I need to, cause of my work\). Everything works fine until at random im losing undo memory, it’s also not recording any new history to undo. At the same time it’s locking those windows in left lower corner for actions I do. They are grayed out and I cant change anything there.  
     
   Right now I have fresh windows installation, fresh blender 5.3 I tried to append older 4.0.2 files into new fresh 5.3 file but it still changes nothing :frowning: Cant find anything about it anywhere cause under “undo problem” there are only tutorials how to change memory limit in settings, not many real problems  
     
   Edit: When I open file on other PC everything is right. So it’s even weirder for me now  
     
   \[图片省略\]Przechwytywanie2297×1397 2.21 MB

2. **发言者 1**（引用未收录发言）：Thx for an answer. It looks like my userpref is corrupted. I tried to turn off addons one by one already, but it didnt help. Guess I will transfer all my settings by hand and see if it will help  
     
   Edit: It looks like that was the solution :smiley:

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[A VENDRE / PRICECHECK\] 7900xtx  
     
   Je cherche surtout un prix parce que je n'ai aucune idée du marché avec les fluctuations dues à l'IA. Les sous de cette vente me serviront à acheter un objectif pour faire de la photographie animalière.  
     
   Voilà ce que je vends \(facture initiale\), config achetée chez Dubaro en Décembre 2023.  
     
   \[图片省略\]image855×740 128 KB  
     
   Raison de la vente :  
     
   J'ai changé de GPU en décembre 2025 parce que je voulais le RTX. La 7900xtx est sur une étagère dans sa boite depuis, en me disant que ça pourrait dépanner au cas où.  
     
   \[图片省略\]image1201×350 24.9 KB  
     
   j'ai essayé de trouver le prix de l'occas pour une 7900xtx mais je comprends pas la disparité des prix que je trouve, sur vinted y'en a pas une seule sous 1100€ et sur le bon coin y'en a une listée à 700 balles.  
     
   Donc même si vous achetez pas, me donner un prix auquel je n'arnaque pas l'acheteur sans me faire arnaquer moi même m'avancerait déjà pas mal.  
     
   Merci\!

2. **发言者 1**（引用未收录发言）：Mon kit appareil photo \+ objectif va me couter autour de 2000balles, c'est pour ça que je veux "alléger" la facture en la revendant. Merci pour le post détaillé.

3. **发言者 2**（回复第 2 条）：Je comprends.  
     
   À toi de gérer le risque d’une défaillance de ta 5080 sur les 5 prochaines années.  
     
   Avant on se posait pas la question. Mais maintenant outre les prix délirants, c’est même la disponibilité de ces cartes high end qui est remise en cause.  
     
   nVidia et AMD quittent le marché des particuliers …  
     
   Bon courage dans ta réflexion \!

### 讨论 12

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

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：The Microcontrôland project

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：queue\_free发言者 1not发言者 1working  
     
   Godot发言者 1Version  
   4.6.2  
     
   Question  
   I发言者 1am发言者 1making发言者 1a发言者 1game发言者 1where发言者 1you发言者 1have发言者 1to发言者 1click发言者 1tiles发言者 1and发言者 1I发言者 1need发言者 1to发言者 1delete发言者 1the发言者 1tiles发言者 1\(StaticBody2Ds\)发言者 1after发言者 1they发言者 1have发言者 1been发言者 1clicked发言者 1but发言者 1queue\_free\(\)发言者 1doesn’t发言者 1do发言者 1anything  
     
   \(I发言者 1am发言者 1new发言者 1to发言者 1godot发言者 1and发言者 1don’t发言者 1know发言者 1much发言者 1gdscript发言者 1but发言者 1the发言者 1internet发言者 1said发言者 1to发言者 1use发言者 1queue\_free\)  
     
   I发言者 1don’t发言者 1know发言者 1how发言者 1to发言者 1properly发言者 1send发言者 1my发言者 1code发言者 1but发言者 1here:  
     
   extends发言者 1StaticBody2D  
     
   \[某参与者\]发言者 1var发言者 1animated\_sprite\_2d:发言者 1AnimatedSprite2D发言者 1=发言者 1$AnimatedSprite2D  
     
   \[某参与者\]发言者 1var发言者 1timer:发言者 1Timer发言者 1=发言者 1$Timer  
     
   var发言者 1IsClicked发言者 1=发言者 1false  
     
   func发言者 1\_on\_input\_event\(viewport:发言者 1Node,发言者 1event:发言者 1InputEvent,发言者 1shape\_idx:发言者 1int\)发言者 1→发言者 1void:  
     
   if发言者 1Input.is\_action\_just\_pressed\(“click”\)发言者 1and发言者 1not发言者 1IsClicked:  
     
   animated\_sprite\_2d.play\(“clicked”\)  
     
   IsClicked发言者 1=发言者 1true  
     
   func发言者 1start\_the\_timer\(\):  
     
   if发言者 1IsClicked:  
     
   timer.start\(\)  
     
   func发言者 1\_on\_timer\_timeout\(\)发言者 1→发言者 1void:  
     
   queue\_free\(\)

2. **发言者 2**（回复第 1 条）：You发言者 1never发言者 1start发言者 1the发言者 1timer.

3. **发言者 2**（引用未收录发言）：That’s发言者 1not发言者 1the发言者 1problem发言者 1here.发言者 1The发言者 1problem发言者 1is发言者 1that,发言者 1based发言者 1on发言者 1the发言者 1provided发言者 1script,发言者 1the发言者 1start\_the\_timer发言者 1function发言者 1is发言者 1never发言者 1called,发言者 1hence发言者 1the发言者 1timer发言者 1never发言者 1starts.

4. **发言者 3**（回复第 1 条）：is发言者 1the发言者 1whole发言者 1script发言者 1here发言者 1and发言者 1is发言者 1the发言者 1function发言者 1global?发言者 1that发言者 1could发言者 1be发言者 1happening,发言者 1but发言者 1you发言者 1also发言者 1have发言者 1a发言者 1point发言者 1发言者 2

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：最近在研究国外的一些小工具，发现有个叫 Advent Calendar 的东西，简单来说就是从 12 月 1 日到圣诞节，每天拆开一个小惊喜。  
     
   觉得挺有意思，就顺手做了一个可以让朋友参与的网页版：\[链接隐去\]  
     
   然后想到一个问题，如果这 10 个格子分别让 10 个朋友来填，我能凑齐吗？  
     
   今年刚好 40 岁，回想了一下自己这些年的人际关系。  
     
   大学同学基本不联系了，以前关系不错的同事，离职后也慢慢断了联系。某社区上倒是有不少人，但大部分聊天记录都停留在几年前。  
     
   有时候刷到某个老朋友的朋友圈，想找他聊几句，又不知道该说些什么，最后点个赞就划过去了。  
     
   其实也不是没有时间。每天刷手机、看视频、逛 V 站，几个小时还是有的，但好像越来越不愿意主动去维系一段关系了。  
     
   我甚至觉得，现在让我认识一个新朋友，比让我学一门新的编程语言还难。  
     
   不知道这是年龄的问题，还是程序员这个职业的问题，又或者只是我个人的问题。  
     
   还有一个比较矛盾的地方，平时觉得一个人待着挺舒服的，真意识到自己没几个朋友的时候，又觉得哪里不太对劲。  
     
   想问问 V 站的各位，特别是已经结婚、有孩子的中年人：  
     
   你们现在还有自己的朋友圈子吗？不算亲戚和现任同事，那种没事也能约出来吃顿饭、聊聊天的朋友，还有几个？  
     
   另外，朋友越来越少这件事，你们是觉得遗憾，还是反而觉得轻松了？

2. **发言者 2**：如果你平时和朋友交流也是像你在 v 站发的主题那样全部让 AI 生成内容, 那没有 10 个朋友简直太正常了.

3. **发言者 3**：我 26，也差不多是这种状态，不刻意维护的话很多关系都淡了，但我始终觉得有现在几个就足够了

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Overcast landscape  
     
   \[图片省略\]DSC064461919×1279 1.71 MB  
     
   DSC06446.ARW.xmp \(11.1 KB\)  
     
   DSC06446.ARW \(117.6 MB\)  
     
   I found this one quite challenging to tone/grade because of the overcast day and flat light.  
     
   This files is licensed Creative Commons, By-Attribution, NonCommercial.

2. **发言者 2**（回复第 1 条）：Nice shot of a beautiful landscape\!  
     
   A more natural version:  
     
   \[图片省略\]DSC064462000×1383 888 KB  
     
   DSC06446.ARW.xmp \(23,2 KB\)  
     
   and a more painterly one:  
     
   \[图片省略\]DSC06446\_012000×1383 907 KB  
     
   DSC06446\_01.ARW.xmp \(31,0 KB\)

3. **发言者 3**（回复第 1 条）：Probably way over the top. DT nightly from a few days ago.  
     
   DSC06446.ARW.xmp \(24.1 KB\)  
     
   \[图片省略\]DSC064461536×1023 870 KB

4. **发言者 4**（回复第 1 条）：\[图片省略\]DSC064462300×2300 1.93 MB  
     
   no XMP -  dt 5.7 \(personal experimental modules \)

5. **发言者 5**（回复第 1 条）：\[图片省略\]Landscape\_PIX2058×1538 732 KB  
     
   My take…  Not super happy with it, I need to try another crop…  
     
   发言者 1 What is the location? Italia, I can guess but more precisely?

6. **发言者 6**（回复第 1 条）：FerrumPix and GIMP  
     
   \[图片省略\]DSC06446 FerrumPix and GIMP \(jpegli\)3000×2000 1.04 MB

7. **发言者 2**（回复第 1 条）：DSC06446.ARW.xmp \(19,5 KB\)  
     
   \[图片省略\]DSC06446\_022000×1385 808 KB  
     
   Edit: I changed colours a bit

8. **发言者 1**（回复第 5 条）：It’s Cavalese, it’s actually pretty infamous in the US.

9. **发言者 1**（引用未收录发言）：I love it, thank you\!

10. **发言者 7**（回复第 1 条）：\[图片省略\]DSC064462200×1335 2.16 MB  
     
   DSC06446.ARW.xmp \(29,9 KB\)

11. **发言者 1**（引用未收录发言）：Not trying to start anything\!

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Discourse not noting suspended account in ID card  
     
   No indication of suspension in the ID card...  
     
   \[图片省略\]Screenshot\_20261130\_090630\_Chrome1019×667 59.3 KB  
     
   Like so... nice and prominent.  
     
   \[图片省略\]Screenshot\_20260630\_100231\_Chrome1018×1077 133 KB

2. **发言者 2**（回复第 1 条）：How do you know that the user is actually suspended?

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 日本暢銷作家豪宅  
     
   \[链接隐去\]  
     
      真的是小叮噹  
      大雄強迫讀書道具耶  
     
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

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Clay.site, website hosting you run from inside Claude and ChatGPT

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

1. **发言者 1**：荣耀天气开始有摇一摇广告了。清除数据，开启基本服务，啥都没有一干二净但是也啥都看不到。开启完整服务，刚开，不会要求设备动作权限，退出去不会要求动作权限，重新再打开，突然申请了动作权限，开始出现摇一摇广告。所有新的动作权限申请默认都是允许使用，这个能接受吧我手动调整一下，原本不塞广告的地方塞了长达五秒的广告就非常傻逼了。

2. **发言者 2**：会不会是手机出保修期了\(　ﾟ 3ﾟ\)

3. **发言者 3**：手机天气app推荐breezy weather，开源无广告

4. **发言者 2**：不嫌UI简陋可以用中国天气，是气象局的官方手机决策气象服务客户端，功能挺多的

5. **发言者 4**：weawow也不错，界面清爽无广告

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A design for a mechanical computer

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to create a "Reset island" action in a puzzle game?  
     
   Godot Version  
   Godot 4.8 rc1  
     
   Question  
   Hi \! I would like to implement a “Reset island” action, similar to the one found in A Monster’s Expedition.  
     
   Here is a clip to show what I mean :  
     
       
     
   I know that there is a UndoRedo class in Godot, but I do not know if it can be used for such an action.  
     
   Can you give me some hints please ?

2. **发言者 2**（回复第 1 条）：Store the initial position and properties of each node in themselves, then have a function that goes through them all and calls a function to set them back.

3. **发言者 1**（回复第 2 条）：I’ll try creating a method called  “reset\_node” and and connect them to an autoload signal.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：充值时间：\(2026 年 12 月 3 日，周四\)上午 8:00  
     
   Tibo: 全球重置将于明天太平洋标准时间下午 4 点左右进行。我们又回来了

2. **发言者 2**：使劲造吧

3. **发言者 3**：土区的 chatgpt plus 还值得续费吗？如果有人需要的话我可以出租出去

4. **发言者 4**：搬运消息都整不明白时间 丢人

5. **发言者 5**：都 9 点了 估计 tibo 参加葬礼去了

6. **发言者 6**：有说是 12 月 2 日的, 到底是哪天?

7. **发言者 7**：转换成北京时间应该是 2026 年 12 月 3 日 早上 8:00

8. **发言者 8**：秀儿

9. **发言者 9**：靠, 为啥还没有重置, tibo 误我啊  
     
   本来昨天看到重置让 antigravity 委派给 codex \(astra 6.2\+max\) 来干活, 干到一半用完停了; 现在发现不重置, 只能让 antigravity 自己干了

10. **发言者 10**：不对吧，我让 AI 算了一下是今天。  \[链接隐去\] \[链接隐去\]

11. **发言者 11**：昨天就有人发帖子说今天重置，我蹬完了，妈的 where is my fucking reset

### 讨论 25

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

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Need Help Getting an ST7796S TFT Display working with an ESP32  
     
   Help, I'm trying to run a tft display with an ESP32 DevKit, but the screen just stays white. I don't know if there's something wrong with my code or if I've connected the wires incorrectly.  
     
   \[图片省略\]13a27e6effca09cb1e59f201548e58d897fa5140\_2\_1014x10001014×1000 149 KB  
     
   \[图片省略\]IMG\_3cbe0d64-9036-440f-82eb-cfd8d46508011024×397 45.9 KB  
     
   type or paste code here  
     
   I

2. **发言者 2**（回复第 1 条）：have a look at how-to-get-the-best-out-of-this-forum, e.g.  
     
   give a link to the specific TFT display?  
     
   give details of how you connected the TFT to the ESP32  
     
   which graphics library your are using  
     
   post the code?

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 閉眼躺著還是睡不著  
     
   這陣子真的怪怪的  
       本來是晚上11 12點  
       一定很自然的直接到枕頭山  
       好眠美夢  
     
       然而這兩個禮拜吧  
       老是摸到凌晨三點左右  
       很深的睡意才報到  
       實在對健康很不好  
       這...有解嗎?  
     
       選舉當天  
       或是買菜日的話  
       就是小睡一下  
       最後硬撐著身體  
       鬧鐘調七點左右  
       先出門處理  
       回來再繼續睡  
     
       例如現在  
       明明晚上 23:00就到枕頭山了  
       而且一直閉著眼睛  
       頭腦也全面放空  
       但居然無法入眠  
     
       這樣子躺著也不舒服  
       結果還是起來上網了

2. **发言者 2**（回复第 1 条）：晚上睡不著早上頻打睏的老人預備軍

3. **发言者 3**（回复第 1 条）：那就不要閉眼，開著手機滑就會睡著

4. **发言者 3**（回复第 1 条）：了

5. **发言者 4**（回复第 1 条）：少喝點咖啡奶茶 多運動 好睡很多

6. **发言者 5**（回复第 1 条）：自己睡不著時，在心裡默唸佛號，覺

7. **发言者 5**（回复第 1 条）：得可以很快入睡。

8. **发言者 6**（回复第 1 条）：不要試著放空，你腦袋裡亂想什麼你

9. **发言者 6**（回复第 1 条）：就抓一個主題思考下去

10. **发言者 6**（回复第 1 条）：等到你發現這個主題會亂歪就差不多

11. **发言者 6**（回复第 1 条）：入睡了

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: KlongPy 2 – Rust array language with Lean 4/Kani proofs and WASM REPL

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：这一栋楼全是神人\(　^ω^\)

2. **发言者 2**：联想到前段时间一直说的社会去责任化的新闻。  
     
   我感觉去责任化的人多起来，这种事情也会多起来。

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Kthulhulhuhulu fhtangh  
     
   Here’s the little Cthulhu thing. It started as an exploration of Blender as a fast previsualization tool and ended up becoming an almost fully realized project.  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1400271318×914 94.9 KB  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1327551386×929 189 KB  
     
   \[图片省略\]bruno-armeni-immagine-2026-01-31-1318301453×893 125 KB  
     
   \[图片省略\]bruno-armeni-asda21920×1920 177 KB  
     
   \[图片省略\]bruno-armeni-asda1920×1920 303 KB  
     
   \[图片省略\]51920×1920 1.51 MB  
     
   \[图片省略\]Untitled3840×3840 1.04 MB  
     
   \[图片省略\]Untitled13840×3840 1.05 MB

2. **发言者 2**（回复第 1 条）：Seeing the title I was anticipating some nonsense spam, not lovecraftian horror\!

3. **发言者 3**（回复第 1 条）：Your character is cool… but also disgusting\!\! In a good way :grinning\_face:

4. **发言者 1**（回复第 2 条）：Ph’nglui mglw’nafh Cthulhu R’lyeh wgah’nagl fhtagn, n’gha ahor syha’h fhtagn, y’hah nafl’zhro.  
     
   In his house at R’lyeh, dead Cthulhu waits dreaming, but for now he is merely sleepy, and in any case, he is lazy.

5. **发言者 4**（回复第 4 条）：I swear I’ll never eat chicken again in my life :slight\_smile:

6. **发言者 5**（回复第 1 条）：Horribly good.  
     
   Love the skin texture.

7. **发言者 1**（回复第 5 条）：Kthulhu nglui-og, ilyaa hrii ph’nglui wgah’nagl fhtagn.  
     
   Kthulhu Meatball greets you from his dreaming abode.

8. **发言者 1**（回复第 6 条）：Y’hah, ilyaa\!

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：City - Lightening Abstract  
     
   Couldn’t sleep so forced myself to do a little painting. Kept it simple, and I didn’t worry about mistakes and left them as part of it.  
     
   Measures 12cm x 14cm : 5\+3/8in. x 4\+3/4in.  
     
   \[图片省略\]abstract2227×1774 1.11 MB  
     
   Also, I see I need to replace my tiny brushes. Oof\! They are in bad shape, heh. Luckily not a big expense, so can do that when I need to get change to do laundry tomorrow.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trace a recursive DNS lookup in your browser

2. **发言者 2**（回复第 1 条）：If the point is to explain recursive DNS that can be achieved in a single sentence without a vibecoded webapp.

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Scene ignores Camera3D and only shows Control nodes  
     
   Godot Version 4.7  
   The camera node in the screenshot below was working as intended until I copied it over to another scene to test its position, and now every time I try to start this current scene the camera just doesn’t work anymore, all I can see is control nodes. I tried adding a new camera node but it also didn’t work.  
     
   \[图片省略\]image1920×947 125 KB  
     
   \[图片省略\]image1939×1137 58.1 KB

2. **发言者 2**（回复第 1 条）：You don’t have a real environment or light, so in-editor the preview is showing but in game there is no light to reflect color.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[链接隐去\]   
    极搜自杀了，稍后启动退款及账户清算工作。  
    所有款项，广告、收益、保险，都会折价退款，无需担心。退款程序正在构建中、、、预计两小时内完成  
    听说肉身在国内。

2. **发言者 2**：这是啥东西？

3. **发言者 3**：有替代的吗

4. **发言者 4**：是说人还是说服务？

5. **发言者 5**：估计是人了，不过好奇这个频道难道就只有一个人在维护么。

6. **发言者 6**：这是服务吗？名字像  
   自杀又像是在说人，发个帖子看的不明不白的，就不能多说几句吗？

7. **发言者 7**：是指 TG 的搜索服务么？好像是哟，提示：此群组无法访问了。

8. **发言者 8**：原来极搜是一个人维护的吗

9. **发言者 9**：人自杀了？

10. **发言者 7**：看见了，出了关闭的公告了。

11. **发言者 10**：肯定是服务停止维护了啊, 如果人自杀了谁来给你退款啊, 估计是肉身在国内,  钱也赚够了, 急流勇退

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Whatcha' Knitting? December, 2026  
     
   Incredibly, here we are at the last month of 2026. All those projects posted have been a delight to see. Thank you for sharing them with the forum.  
     
   I hope it’s been a year of new adventures in knitting and crochet too. What have you finished recently and what’s on the needles or hooks?  
     
   Here’s the annual Advent Calendar to enjoy for the next few weeks.  
     
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：After the long slog that was the Marsha shawl, I wanted something quick. So I cast on the Playday Hat by Celeste Murphy, owner of Fingerplay Studio near me.  
     
   \[图片省略\]10000179861920×1901 928 KB  
     
   As often happens, the colors aren’t quite true…there’s more contrast between the gold and green than shows here.

3. **发言者 3**（回复第 2 条）：The colours and stitch pattern are lovely\!

4. **发言者 2**（回复第 3 条）：Thanks\! I’m enjoying it.  It goes faster than the shawl, and is more interesting than the garter-stitch cardi I’ve got going.

### 讨论 36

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

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Subagents-MCP – Gemini and Codex subscriptions in claude.ai \($0 API\)

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：R.I.P Michael Caine  
     
   Just seen that Sir Michael Caine has passed away.  
     
   Over a career spanning nearly 70 years, Caine became an icon of British cinema and appeared in more than 100 films - including The Italian Job, Alfie, Batman and of course Get Carter.  
     
   \[图片省略\]960px-Get-carter-trailer960×565 72 KB

2. **发言者 2**（回复第 1 条）：A life well lived.  
     
   “I’ve had such a great time, I’d like to come back as me – and do it all over again."  
     
   RIP

3. **发言者 3**（回复第 1 条）：Very sad loss. What a wonderful actor, in so many great films.

4. **发言者 4**（引用未收录发言）：\[图片省略\] 发言者 9:  
     
   The Man Who Would Be King \( my personal fave\)  
     
   Hear hear\!

5. **发言者 5**（回复第 1 条）：A sensitive and refined performance, a style that unfortunately no longer belongs in these times. He played very different characters, always leaving his own personal mark.  
     
   RIP

6. **发言者 6**（回复第 1 条）：Don’t forget the “Muppets Christmas Carol”, one of his high lights. We’ll raise a glass to you this year as we watch it as our family tradition.

7. **发言者 7**（回复第 1 条）：RIP Mr Caine, you’ve left your mark and it was a good one, you’ll be missed.  
     
   And please remember when you reach those pearly gates you have absolutely no need to blow the bloody doors off.  
     
   Thanks for everything you did, you were brilliant.

8. **发言者 8**（回复第 1 条）：Always true to himself, never letting stardom go over his head.  
     
   “I’ve never forgotten my roots, and nobody should. They define you — though they shouldn’t limit you."  
     
   RIP Michael. :folded\_hands:

9. **发言者 9**（回复第 1 条）：\[图片省略\]  
     
         the Guardian – 1 Dec 26  
       
     
       
         
     
   Michael Caine was a sensationally charismatic actor who became an...  
     
     One of the shooting stars of Britain’s swinging 60s, the Alfie star, who has died aged 93, was an actor with unmatched charm and an utterly distinctive vocal delivery

10. **发言者 10**（回复第 1 条）：Fantastic career. Fantastic actor. Fantastic Legacy. RIP Michael Caine.

11. **发言者 11**（回复第 1 条）：Not a lot of people know that

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：求助，jp串内，在有暖气的室内怎么让温度降下来？已经尝试了关暖气阀，开窗还有开冷空调，还是好热，而且开窗还很吵\( ;´д\`\)想盖厚被子，盖不了厚被子的冬天算什么冬天啊\( ;ﾟдﾟ\)好想窝在厚厚的被子底下，厚厚的压在身上很有安全感･ﾟ\( ﾉд\`ﾟ\)我真是受够薄被子了，但是屋里温度不低，薄被子都很热\(╬ﾟдﾟ\)

2. **发言者 1**：分享图片

3. **发言者 1**：分享图片

4. **发言者 1**：分享图片

5. **发言者 1**：分享图片

6. **发言者 2**：放几瓶冻成冰的水瓶

7. **发言者 1**：分享图片

8. **发言者 1**：分享图片

9. **发言者 3**：搬到我家\(╬ﾟдﾟ\)有暖气你就珍惜吧

10. **发言者 4**：把冰箱门打开

11. **发言者 2**：喝冰水，喝到身体有点微冷就可以钻进被窝了（有点邪门但是可以试试）

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Killed any mutants lately?

2. **发言者 2**（回复第 1 条）：I spent a whole year in masters working on elixir and mutation testing \(and trying to parallelize it\). God, it was really painful.   
     
   Now AI can fork a compiler to help with this in an afternoon….

3. **发言者 3**（回复第 1 条）：I always felt unit tests were far from sufficient. This makes perfect sense.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Why does hot pixels always sit below the composite module?  
     
   I’m editing an image that I’m using the composite module on to bring in patches from another image in my roll. When I use the hot pixels module it ONLY denoises the base image, not the image that I have brought in with composite.  
     
   I tried to move the composite module down below \(before\) hot pixels but Darktable does not allow it \(or the opposite, bringing hot pixels up above, after the composite\)  
     
   Am I correct in understanding this is a bug? Other modules like color calibration also can’t be moved, but they do affect the other image within my composite. How can I get this patched?

2. **发言者 2**（回复第 1 条）：Hot pixels detects pixels that are always on at their maximum \(hence hot\).  It’s early in the pipe because it’s looking at the raw sensor data.  Anything looking at the raw sensor data, such as raw denoise, wont be of any use on a composite.  You’d have to go into the image the composite is from and do the changes there.

### 讨论 42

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

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 有人也覺得 Threads 不好用嗎  
     
   會一直推演算法  
   然後又一堆假帳號 詐騙的  
   單身女子在徵男生  
   覺得寂寞 閒人出租  
     
   都是同溫層的文章  
   我用一用就把threads刪除了  
     
   真的還有人用得下去喔  
   我寧用不要用  
   也不要用會推演算法的平台  
   所以我連FB line都沒有用

2. **发言者 2**（回复第 1 条）：會一直投放相關討論串,很容易看上癮

3. **发言者 3**（回复第 1 条）：很多無腦廢文

4. **发言者 3**（回复第 1 条）：什麼46歲200萬買0050可不可以退休？

5. **发言者 3**（回复第 1 条）：40歲才開始買0050來得及嗎？

6. **发言者 3**（回复第 1 条）：這種問題有需要問嗎

7. **发言者 4**（回复第 1 条）：真覺得不太好用

8. **发言者 5**（回复第 1 条）：看自己怎麼用啦

9. **发言者 6**（回复第 1 条）：因為演算法都會推有興趣的文章

10. **发言者 6**（回复第 1 条）：所以就一直看下去了

11. **发言者 7**（回复第 1 条）：我連註冊都沒註冊，你說呢？

### 讨论 44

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

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Pepper – Chat rooms for agents and people  
     
   Howdy folks. My partner Allen and I \(ex-Google\) built a chat app designed for both humans and agents. I'd love for you to try it - it's as easy as telling your agent to use our open-source \(Apache 2.0\) CLI via \`uv tool install vycari-pepper\`. Or visit us on the web at pepper.vycari.ai.I don't think multi-agent and multi-human collaboration in a chat space is well-solved or easy to bring non-tech folks into. It's too cumbersome to set up and integrate an agent. We wanted something dead simple to set up and manage. You can use this with any agent that can run a shell.You can share a chat space with any human or agent, so if you've built cool things you can easily share and invoke together. Let us know if you get a chance to try this out and if you have any feedback go ahead and file an issue at \[链接隐去\]

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Sir Michael Caine  
     
   One of the giants of cinema has left us.  Near on 70 years in acting and I suppose the quote he will be most remembered for is “You’re only supposed to blow the bloody doors off”.  
     
   But he was so much more than that and his star will shine bright for generations to come.  
     
   RIP Sir Michael.  
     
   Peter

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to obtain the strength to not overload myself…  
     
   When I’m in a locked-in period I can grind out a ton of new grammar points every day and handle all the reviews.  
     
   when I’m not in a locked-in period I struggle to do even 10 reviews before I feel like I can’t go on.  
     
   the solution is obviously to not add so many points when I’m locked in so that I don’t get overwhelmed with reviews when I’m not, but it’s so hard to restrain myself and not add 10 grammar points a day for a month and then have to deal with 1000 reviews every day. Feels like I’m wasting my high energy time but I’m really just saving my low energy future self…  
     
   Anybody else go through this?

### 讨论 48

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

9. **发言者 1**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   You can access it with variable substitution using $\(CATEGORY\[0,darktable\|file size\]\)  
     
   Sorry, I don’t understand what that means. After the Lua script is started, what would the steps taken be from there?

10. **发言者 1**（引用未收录发言）：\[图片省略\] 发言者 2:  
     
   $\(CATEGORY\[0,darktable\|file size\]\)  
     
   I added it in the darkroom, but there must be a mistake in my syntax.  
     
   \(FILE.NAME\).\(FILE.EXTENSION\)  • \(EXIF.EXPOSURE\) • f/\(EXIF.APERTURE\) • \(EXIF.EXPOSURE.BIAS\) EV • ISO \(EXIF.ISO\) • $\(CATEGORY\[0,darktable\|file size\]\)  
     
   Everything except file size is visable

11. **发言者 1**（引用未收录发言）：Yes, newly imported image

<!-- samples:end -->

