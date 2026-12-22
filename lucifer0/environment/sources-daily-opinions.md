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

采集时间：2026-12-22 14:12:11（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Browser4Agent – Userscripts for AI agents in your real browser

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Wishlist database was erased upon upgrade  
     
   What app is this about, and its version: Wishlist 0.70.0~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\)  
     
   What type of hardware are you using: Old laptop or computer  
     
   Describe your issue  
   I upgraded Wishlist last night. Today my family requested my wishlist for Christmas. I opened the app and was greeted with the setup screen. All my data was gone.  
     
   I uninstalled and restored the pre-upgrade backup to no avail.  
     
   This is very disappointing, as I had quite a lot of time invested in it. Hopefully the log below helps you to figure out what happened but I don’t think the data is recoverable…  
     
   Share relevant logs or error messages  
   Upgrade log: \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Hello,  
     
   What makes you think the data is not recoverable?  
     
   I never tried this app and won’t be able to debug this now, but if you need quick access to the data, it seems to lie in /var/www/wishlisht/prod.db \(or in your backup archive\). It seems to be a SQLite database that you could extract from the backup archive and read with \[链接隐去\] for instance.

3. **发言者 1**（回复第 2 条）：Because, as I said, I already restored the backup and the data was not restored.

4. **发言者 3**（回复第 3 条）：And what does return  
     
   ls -la /var/www/wishlist/prod.db\*  
   tar -tvf /home/yunohost.backup/archives/wishlist-pre-upgrade1.tar \| grep 'prod.db'  
   \# may be tar -tvf /home/yunohost.backup/archives/wishlist-pre-upgrade2.tar \| grep 'prod.db'

5. **发言者 1**（回复第 4 条）：ls: cannot access '/var/www/wishlist/prod.db\*': No such file or directory -rw-r----- wishlist/www-data   311296 2026-11-24 18:56 apps/wishlist/backup/var/www/wishlist/prod.db -rw-r----- wishlist/www-data    32768 2026-12-17 18:36 apps/wishlist/backup/var/www/wishlist/prod.db-shm -rw-r----- wishlist/www-data        0 2026-12-14 11:24 apps/wishlist/backup/var/www/wishlist/prod.db-wal

6. **发言者 3**（回复第 5 条）：Looks like the database \(prod.db \+ prod.db-wal \+ prod.db-shm\) was not restored from the archive which is odd since the log indicates  
     
   2026-12-16 20:05:43,256: DEBUG - \+ cp --archive --no-target-directory /var/cache/yunohost/files\_to\_keep\_during\_setup\_source/wishlist/prod.db /var/www/wishlist/prod.db  
     
   I’d like to make sure: what is the output of  
     
   ls -la /var/www/wishlist/

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Esp32-C3 Super Mini can't connect to V474 Micro SD Card Module  
     
   I know this configuration below works because I managed to connect and open the Micro SD card with MicroPython, couldn't connect them with Arduino code though:  
     
   \[图片省略\]connections400×375 53 KB  
     
   For the Arduino code, I used the SD\_Test code from the SD category in the Examples section in the Arduino IDE. I already tried to manually assign the custom pins to no avail. The Serial Monitor keeps printing "Card Mount Failed".  
     
   Esp32-C3 Super Mini datasheet: \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Would you post a datasheet link for the SD card?

3. **发言者 3**（回复第 1 条）：I collaborate with the schematic  
     
   \[图片省略\]microSD card schematic714×705 134 KB  
     
   \(The pin card detect is not valid\)  
     
   发言者 1, upload the example code you used for your tests.

4. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   soldered onto the SD card  
     
   The six header pins must be soldered to the SD module \(not the SD card\).

5. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   MicroPython code that worked with the module  
     
   What is the difference in the "working" configuration and the "not working" configuration?

6. **发言者 3**（引用未收录发言）：I just adapted to C3 and tested \(in wokwi\) some code I have that works on ESP-32S and I got the same result "invalid card". :man\_facepalming:

7. **发言者 2**（回复第 1 条）：Verify your pinout.  
     
   \[图片省略\]image1460×1152 168 KB

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mahjong Bags  
     
   My DW is taking up Mahjong. It makes my head hurt, but she loves a good game. She ask if I had any bags. I pulled out my stash of stuff bags from swaps and reuse. Too small and too big. Poor baby bear. So I raided my cache of pre-quilted off cuts from a donation years ago. Watched a few videos and made a couple of bags.  
     
   The dark red one was the prototype and I fixed my mistakes and improved on number two blue.  
     
   She is delighted. She likes the way they open up so wide.  
     
   \[图片省略\]10e46452-f035-4ed3-8104-5d771b559b79-1\_all\_23391920×1080 781 KB  
     
   \[图片省略\]10e46452-f035-4ed3-8104-5d771b559b79-1\_all\_23381920×1080 844 KB

2. **发言者 2**（回复第 1 条）：The way this opens was the first thing I noticed- WOW\! That’s a wide-mouthed bag\!

3. **发言者 3**（回复第 1 条）：How great to be able to make her one that is just right\! And that’s really nice that they open so wide.

4. **发言者 4**（回复第 1 条）：Such a lovely, thoughtful gift\!

5. **发言者 5**（回复第 1 条）：Theses are great\! Cool looking and functional, the perfect qualities.

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：梦见了一只差不多比食指略长的不知道是蛇还是壁虎的东西，好涩哦

2. **发言者 1**：行动起来像蛇，但是又有细小的四肢，很敏捷，可以和我用意念交流

3. **发言者 2**：猜你在找：石龙子

4. **发言者 3**：你们做爱了吗

5. **发言者 4**：你们做爱了吗

6. **发言者 1**：想钻进我的左眼，要在我左眼眶下方用凿子打个槽出来住进去，我害怕就很抗拒，她就很伤心，我没办法只好任由她

7. **发言者 1**：触感很特别，干燥的滑滑的凉凉的，绕着圈从胳膊爬到头上，钻进左眼，用触手吸住我的眼球就开始操控我的身体

8. **发言者 5**：色的点到底在哪\( ﾟдﾟ\)

9. **发言者 6**：po会觉得侵入式脑机接口涩吗

10. **发言者 1**：被半推半就地接管了身体，好涩

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Please delete topic 148178 \(NoEscape 2.0\)  
     
   Hello moderators,  
     
   Please delete topic 148178 in Communities → Україна \(Ukraine\): NoEscape 2.0 — публічна карта судових справ про перетинання кордону  
     
   I am the author \(发言者 1\). The topic has replies, so I cannot delete it myself, and the first post is past the edit window. The content is outdated and I would like the thread removed.  
     
   Thank you.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：刚刚收到 Claude 的节日双倍额度，不知道大家有没有收到？发出来给各位参考一下：  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   \[图片省略\]  
     
   顺便问下大家这次都拿到了什么档位/活动？

2. **发言者 2**：双旦人外国佬都休息了 只有中国人还在这猛蹬 这波猛蹬完就封号

3. **发言者 3**：还真有  
   \[链接隐去\]

4. **发言者 1**：发言者 2 说出来你可能不信，claude 会主动帮我修梯子🪜

5. **发言者 4**：发言者 2 谁跟你说的. 老外 25 号白天拆完礼物, 然后就开始蹬了

6. **发言者 5**：team 自己搭域名购买的吗

7. **发言者 6**：各位佬 这个贴纸是不是只有美国那边才能收？我也收到了这个 letter 我在想我既然收不到就送给人在美国的 网友这样

8. **发言者 7**：恭喜，被封号时别忘了也告诉一下大家。之前它在不支持地区写了中国，钓鱼执法，我提交了国内信用卡，牺牲了一个主账号。

9. **发言者 8**：不知道该说啥,留一句 fuck claude 吧。

10. **发言者 1**：发言者 7 如果没有海外信用卡，就别折腾了

11. **发言者 9**：请问怎么用的 claude

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 女孩會鄙視即溶咖啡嗎？  
     
   謠傳即溶咖啡沒有多少咖啡豆的成分，是科技與狠活下的產物  
     
   但是即溶咖啡真的是咖啡豆烘培而成，成分確實是咖啡豆  
     
   女孩兒們會鄙視即溶咖啡嗎？

2. **发言者 2**（回复第 1 条）：加糖加乳化劑不健康

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：New collection inside collection  
     
   hi,  
     
   i´m pretty sure that formerly if i right clicked “new” i got a new collection in the selected one. now i get the new selection at the end of “scene collection”. also with F3 i dont find anything that is nesting the collection…  
     
   any idea?  
     
   thanks a lot\!  
     
   发言者 1

2. **发言者 2**（回复第 1 条）：Hi there,  
     
   What version of Blender are you running, I don’t have this issue on Blender 5.3.1? Have you changed any settings or added any extensions, I would suggest trying on the latest version of Blender with no extensions or config changes.

3. **发言者 3**（回复第 1 条）：hi,  
     
   Choose your parent category in the outliner and press C button—the sub-category should be created automatically.

4. **发言者 1**（回复第 1 条）：\[图片省略\] 发言者 3:  
     
   our parent category in the outliner and press C button—the sub-category should be created automatically.  
     
   5.3.0  
     
   also with “c” it does not make the new collection inside the one i had selected but nested in the  \! last \! collection.  
     
   maybe its the “BIM” addon…this one changed many things…i will deinstall and try tomorrow

5. **发言者 3**（回复第 4 条）：It’s strange because it should work properly. Anyway, try to install the clean 5.3.0 version on a different drive and test it out from there. If it wouldn’t work either—chances are it might be a bug or something—report in that case.

6. **发言者 3**（回复第 4 条）：\[链接隐去\]

7. **发言者 1**（回复第 6 条）：thanks a lot\!

8. **发言者 3**（回复第 7 条）：No problem :slight\_smile:

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lord Grey trifft keine Schuld  
     
   \[图片省略\]10000249471920×1382 331 KB  
     
   Klassischer STRG\+Z Moment.

2. **发言者 2**（回复第 1 条）：kommt jetzt pro Bild ein neuer Thread? :facepalm:

3. **发言者 1**（回复第 2 条）：Ah sorry… ich bin nicht so oft im Forum aktiv😅 ich werde die dann in einem thread sammeln. Sorry.

4. **发言者 2**（回复第 3 条）：Alles gut :wink:  
     
   Gibt/Gab hier schon mal einen User, der in sehr kurzer Zeit seeeeeehr viele Threads eröffnet hatte, der wurde dann gesperrt :sweat\_smile: nicht, dass dir das auch passiert.  
     
   \(Hat mich nur gerade getriggert, sorry auch von meiner Seite dafür\)

5. **发言者 1**（回复第 4 条）：Danke dir, und sorry fürs triggern😅

6. **发言者 1**（引用未收录发言）：Ah… ich verstehe… wusste nicht, dass Fanart auch da gepostet werden darf. Dann hab ich wieder was gelernt🙂 Vielen Dank.

7. **发言者 3**（回复第 6 条）：Der Link aus dem Stream führt auch in den Thread :slightly\_smiling\_face:

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Something is worrying me about 某社区  
     
   I would really like 某社区 to have the option of Kanji input via a Japanese language keyboard. The biggest concern for my learning is that I don’t feel I’m learning any of the kanji associated with the vocabulary I’m learning. I’ve been using the type input quiz for the means of testing because it’s probably the best method, it’s good for honing the pronunciation as even simple stuff like remembering ふうとう is not ふとう or ふうと, but the weak point is that there is no requirement for the user to know the kanji. One solution might be for 某社区 to duplicate their ‘revision cards’ out so you had the choice of learning all 4 types of questions at the same time, rather than just having to pick one style of quiz and stick with it.  
     
   At any rate, I feel like I really want to be able to input 封筒 in a way that shows that I understand the correct kanji, even if technically speaking, there are N1 listed kanji in N5.

2. **发言者 2**（回复第 1 条）：kanji ≠ vocab  
     
   PS: 文法 = grammar

3. **发言者 2**（引用未收录发言）：i believe you are in the overwhelmed phase of japanese learning, i suggest the basics of any language,  
     
   words are sounds first and symbols last. meanings first and connections later.  
     
   ps: if a word or reading has several unrelated out of context meanings learn 1 at a time, there is no requirement of learning everything all at once \(very good movie btw\)

4. **发言者 2**（回复第 1 条）：And I think you can study that way using the cram option

5. **发言者 3**（引用未收录发言）：Yeah, just the Linux Mint IME with the Mocz Japanese add-on, but I had basically the same process using the Windows IME if I remember right

6. **发言者 4**（回复第 1 条）：I think you are overthinking it  
     
   Have you tried reading any native materials? That will increase your kanji recognition and association with furigana

7. **发言者 5**（回复第 6 条）：I second this. I’ve never really done dedicated Kanji study, but I recognize most of them now just from learning vocab and seeing them in immersion. The amount I could write from memory is certainly smaller, but I don’t focus on learning that because I don’t know when I would need to really use that skill anyway, so I’d rather focus on improving my reading even more with the time that I have.

8. **发言者 4**（引用未收录发言）：fair point actually\!

9. **发言者 6**（引用未收录发言）：I also always say this. Kanji is the easiest part of learning Japanese and it’s not close.

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How to stay relevant as a software engineer beyond writing code in this AI era

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：56 original songs you can use in your games for free  
     
   Hey, I’m Frish. I put together an archive of 56 songs I made between 2023 and 2026. If you’re looking for music for a game jam or a full release, you’re welcome to use any of them. They’re free for personal and commercial projects, and no credit is required.  
     
   You can listen in your browser, download individual tracks, or grab all 56 in one ZIP.  
     
       
         \[图片省略\]  
     
         \[链接隐去\]  
       
     
       
       \[图片省略\]  
     
   FRISH Music Archive by 发言者 1  
     
     56 original songs, free for personal and commercial use.  
     
       
     
       
         
         
       
     
       
     
   Track 02 player preview  
     
       
         \[图片省略\]  
     
         Pinterest  
       
     
       
       \[图片省略\]  
     
   56 free songs for games · FRISH Music Archive  
     
     Dec 15, 2026 — This is Track 02. I made 56 songs between 2023 and 2026. Listen in your browser, download a song or grab all 56 in one ZIP. Free for personal and commercial projects, no credit needed.

2. **发言者 2**（回复第 1 条）：To be safe, you should probably link a proper license in. CC0 is the best free no required credit license.  
     
   Otherwise someone will loophole your words and somehow persue it legally, however out there the connection is.  
     
   The law is stupid, but it is what it is.

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Mesh – Ask a teammate's coding session instead of the teammate

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Le service ums \(Universal Media Server\) s'arrête en erreur  
     
   What app is this about, and its version: Universal Media Server 15.9.0~ynh1  
     
   What YunoHost version are you running: 12.1.44  
     
   What type of hardware are you using: Other\(?\)  
     
   Describe your issue  
   Bonjour  
     
   J’ai récemment installé Universal Media Server sur un domaine mediaserveur.local dédié.  
     
   Au moment de l’installation, j’ai paramétré l’interface réseau sur enps02 \(qui correspond à l’IP locale du NAS\)  
     
   Après installation :  
     
   j’ai arrêté le service ums, modifié le fichier UMS.conf en paramétrant  
     
   folders et folders\_monitored pour pointer vers /home/yunohost.multimedia/share/Musique \(je ne voulais indexer que la musique\)  
     
   \(J’ai aussi désactivé les différents contenus en ligne sur l’interface d’administration web\)  
     
   J’ai relancé le service ums, qui a tourné pendant un moment, puis s’est finalement arrêté au bout de quelques heures, avec des erreurs dans les logs joints  
     
   Une piste ?  
     
   Share relevant logs or error messages  
     
       
     
         \[链接隐去\]  
       
     
       
         
     
   hastebin

2. **发言者 2**（回复第 1 条）：Vérifie le contenu du fichier /var/www/ums/hs\_err\_pid265562.log il pourrait t’éclairer

3. **发言者 1**（回复第 2 条）：J’y ai jeté un coup d’œil mais il est un peu abscons pour moi. Je peux le poster ici sans souci ?

4. **发言者 2**（回复第 3 条）：Vérifie qu’il n’y a pas de données sensibles \(mot de passe, nom de domaine, etc\) puis tu peux le partager

5. **发言者 1**（回复第 4 条）：Le voici : hastebin

6. **发言者 1**（引用未收录发言）：I have restarted the service for a few minutes only.  
     
   I didn’t mentioned but when UMS is online, the hardrive makes a quite weird noise \(when UMS is indexing the folder ?\). I’ll restart it tonight.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Books on Electronics and Hardware in Microcontroller context?  
     
   It seems to be that a great many questions about interfacing to sensors, anunciators, motors, etc. boil down to a lot of people who are getting their feet wet in programming but who entirely lack the foundational bits of electronics, electromagnetism, what the various passive \(resistor, capacitors\) components and semiconductors \(transistors, MOSFETs, etc.\) do and why, etc., and how that all applies to the digital and analog I/O we're doing.  
     
   I don't know how many people will stop their Arduino or Pi work and go read basic electricity/electronics books from cover to cover.  I'm wondering what current books there are right now that put it all out there in the context of interfacing stuff to Arduino and similar.  There shouldn't be too much skimping on electron movement, the maths, Ohm's law, Kirchoff's law, Faraday/Lenz, Ampere, etc.  
     
   I found this thread but it got closed over five years ago.  Maybe there's something newer?  Or is that all good still?

2. **发言者 2**（回复第 1 条）：nowadays technology evolves so fast that paper books are obsolete by the time they get published.

3. **发言者 3**（回复第 1 条）：\[图片省略\]  
         
         For the long winter evenings Bar Sport  
         
     
       
     
       
       What is your favorite book for a long winter?

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：已经和我家猫玩过骑脸，洗面奶，指煎，颠勺，x头责，强制，拍屁股，舌吻ﾟ ∀ﾟ\)ノ

2. **发言者 1**：对镜子，窗边也玩过

3. **发言者 1**：真是一只色情的猫啊

4. **发言者 2**：\( ´ρ\`\)

5. **发言者 1**：小骚猫又欠玩了

6. **发言者 3**：放过猫猫吧，有什么冲我来

7. **发言者 4**：舌吻是我想的那样吗 \(\|\|\|ﾟдﾟ\)

8. **发言者 5**（回复第 7 条）：\[引用第 7 条\]

9. **发言者 6**：和猫舌吻\( ﾟ∀。\)

10. **发言者 7**：猫会舔py的\( ﾟ∀。\)

11. **发言者 8**：\( ﾟ∀。\)看看洗面奶

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cannot get postpass formatter to work  
     
   I’m having trouble getting the postpass formatter at \[链接隐去\] to work. Here is a test query that I’m running but all I get back is a 500 internal server error:  
     
   curl -d "data=SELECT osm\_id, osm\_type, tags, geom FROM postpass\_line WHERE tags-&gt;&gt;'check\_date'='2026-12-20' AND geom &amp;&amp; st\_makeenvelope\(-3.45245, 55.98906,-3.33658,56.03119,4326\)" "\[链接隐去\]  
     
   The same query submitted to \[链接隐去\] as an HTTP GET does work.  
     
   Can anyone help?

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：/t/1266501  
     
   像一位了解你、经历过很多世事的长辈在徐徐分析你，给你建议，鼓励你，安慰你。  
     
   这是这几十年城市化建设大迁移，大多和家人天各一方我们这几辈人的最好的 2027 年情感礼物。

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Anamorphic lenses and the "picker"  
     
   I have been using darktable as my primary raw editor for 5 years and have found it to very capable even if the learning curve can be somewhat steep.  
     
   I have been using some anamorphic lenses of late and have incured an issue with selecting the whole image with the picker tool for automatically adjusting the levels in my images after having used the scale pixels module.  
     
   I am also unable to select the anything out of the top left two thirds ish. I have been able to work around this by turning the scale pixels module off for picking white balance etc. Initially but I am unsure as to whether I have missed something in my workflow  
     
   Scaled max selection  
     
   \[图片省略\]Screenshot 2026-12-19 at 8.59.24 am2478×1182 3.31 MB  
     
   Scaled pixels off max selection  
     
   \[图片省略\]Screenshot 2026-12-19 at 9.02.40 am2484×1300 4.84 MB

2. **发言者 2**（回复第 1 条）：Are you using stable or nightly? Can you attach an affected raw and xmp and simplest possible steps to see the issue? I’ll test whether it’s still an issue in nightly, but if it is, you’ll want to file an issue on GitHub.

3. **发言者 1**（回复第 2 条）：the stable 5.6.0 build

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 看診數超過120人的門診你們會提早去等嗎  
     
   常看就知道大概多快可以看到  
     
   現在app也可以看到看診進度  
     
   像我看的醫生就是同學介紹的 還是學弟  
   加上看很多次了很熟  
     
   都會幫我掛比較前面然後我報到都會抽空先看我  
     
   我還擔心插隊不好 醫生說你沒什麼問題所以先解決你 大部分都是聊天

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Factory - BA25-10 10 Cubes  
     
   \[图片省略\]10 Factory-10 Cubes2000×1600 2.14 MB  
     
   For some reason this looks like less than 10 cubes to me. I keep recounting and recounting LOL

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What hurts most when learning Japanese?  
     
   Hi, I’m a Japanese teacher who speaks Chinese. I often switch freely between Chinese and Japanese and break sentences down to help learners understand what they hear and speak more fluently. I’d like to run a small survey: what hurts most when learning Japanese? You can pick more than one — please reply with the letter\(s\), and feel free to add a specific situation.  
     
   A Passing exams \(JLPT etc.\)  
     
   B Can’t get words out in conversation  
     
   C Can’t understand long sentences when listening  
     
   D No training materials  
     
   E AI tools can’t mix Chinese and Japanese in conversation  
     
   F Too expensive  
     
   For example, reply B, C. Thanks\!

2. **发言者 2**（回复第 1 条）：G- “Generating” my own sentences without previous context.

3. **发言者 3**（引用未收录发言）：Its not mentioned here, but when i realized how bad my japanese pronounciation apparently is when i interracted with locals.

4. **发言者 4**（回复第 1 条）：Eyes, literally.  
     
   The first few months were the worst. I guess my eyes needed to adjust to a different level of details in order to read kanji comfortably. Thankfully, I don’t experience it anymore, unless I’m really tired or I’m studying very late in the evening.

5. **发言者 3**（回复第 4 条）：\[图片省略\] 发言者 4:  
     
   or I’m studying very late in the evening.  
     
   me, wakes up late in the evening  :  
     
   \[图片省略\]image752×408 242 KB

6. **发言者 5**（回复第 1 条）：B and C.  
     
   Currently living in japan. The rapid-fire Japanese spoken by native speakers just flows through my ears and brain without registering anything. :sweat\_smile:

7. **发言者 6**（回复第 1 条）：I think what hurts the most for me is letting people down when it comes to my language ability.  
     
   I’ve always had good pronunciation when it comes to Japanese, so even from a beginner stage natives thought I was fluent when we first talked, but realized that they needed to slow down once we started talking more.  
     
   I’m much better a understanding now, but not where I would like to be.

8. **发言者 7**（回复第 1 条）：Personally… it’s how everyone gets to improve with time while you’re still having a hard time whenever you open NHK Easy News. If I google “Japanese is too difficult” the first result is that 某社区 post saying the opposite, but to me it really is too difficult, maybe impossibly difficult.  
     
   Among your options, I choose A, B, C

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lockfree Programming: A Mental Model \(2023\)

2. **发言者 2**（回复第 1 条）：Great post.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Loops help with await  
     
   4.7.2 Stable  
   so i’m making something where things need to spawn at the right time.  
     
   how to do this?  
     
   this didn’t work  
     
   \# i need i because they are all different things  
   func \_ready\(\):  
   	for i in range\(things.size\(\)\):  
   		await \(the time\)  
   		sapwnthing\(i\)

2. **发言者 2**（回复第 1 条）：Use a tween.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pet Hair Vacum Cleaner  
     
   I have a Miele pet hair vacuum cleaner and I constantly have to stop and cut the hair free from the rotating head with a sharp blade.  
     
   Does anybody use a pet hair vacuum cleaner where the rotating head does not clog with hair and have to be cut free?  
     
   Thank you.

2. **发言者 2**（回复第 1 条）：Dyson Animal series - they have a simple comb system in the head which removes the hair automatically, I have a battery V7 version with an after market animal motorised head \(the original broke\) and it works extremely well.

3. **发言者 3**（回复第 2 条）：Agree. Brilliant things.

4. **发言者 4**（回复第 1 条）：We use a Shark cat hair vacuum……but with 4 cats, we have to unclog now and again.

5. **发言者 5**（回复第 1 条）：My Samsung stick cleaner’s pet hair attachment is really effective.

6. **发言者 6**（引用未收录发言）：Second the Sebo cleaners \(though we don’t have a pet cleaner one\), build quality is great, solid compared to Dyson. We’ve used the latter at work, it didn’t last long.  
     
   The suction on our Sebo Felix is quite something - it pulls like an eager greyhound.

7. **发言者 1**（回复第 1 条）：Thank you to everybody who took the time to respond.  
     
   I will now go away and procrastinate.

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Are you entitled to unrestricted AI models?  
     
   Everyone is upset that Anthropic is limiting use of their newer models for AI pre training research.I can understand why this would make people upset, but Anthropic’s models aren’t a public utility, they can serve them in the manner that best fits their overall business goals.In the broader safetyist lens, they seem to genuinely believe AI is an existential threat when in the wrong hands. As such it fits their philosophy to limit their own models capacity to enable the training of misaligned AI models. How justified such an action is depends on your personal perspective on speculative AI risk.

2. **发言者 2**（回复第 1 条）：optics is the only thing that really matters. They are obligated to put the share price first.

3. **发言者 3**（回复第 1 条）：My guess is that Antropic or OpenAI will supersede the big 4 consultancies in case everybody keeps using OpenAI or Antropic. As only OpenAI or Antropic will have the latest and greatest internal Models  
   Which they would use for their Consulting and gating the Knowledge.  
   So hopefully an alternative will arise

4. **发言者 1**（引用未收录发言）：Public libraries are not private institutions. There have been private libraries in liberal, open societies for centuries.

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Security Alert During System Upgrade: Should I be Worried?  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.46  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Are you in a special context or did you perform specific tweaking on your YunoHost instance ?: No  
     
   Describe your issue  
   I got an email security alert from around the time I was performing a system update:  
     
   \[链接隐去\] Dec 17 16:12:26 : my\_username : 2 incorrect password attempts ; TTY=tty1 ; PWD=/home/my\_username ; USER=root ; COMMAND=/usr/bin/ss -tulpn  
     
   I don’t remember running that command, but when I check logged in users, login history, and bash history, nothing unusual is present. Should I be worried about system compromise? What is likely to have happened here?  
     
   Share relevant logs or error messages  
   None

2. **发言者 2**（回复第 1 条）：Most likely problem is you’ve run sudo whatever from a user not in wheel group OR you’ve tried to run sudo -u someother\_user not as root.  
     
   All in all - stay vigilant, but these kind of mailing may as well have ‘honest mistake’ roots.

3. **发言者 1**（回复第 2 条）：The thing that worries me is that the only commands I ran that day were:  
     
   sudo yunohost tools update &amp;&amp; sudo yunohost tools upgrade system  
   sudo systemctl reboot

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No activation code for MATLAB or Simulink in Engineering kit rev2  
     
   Just bought the engineering kit rev2 from the official Arduino store. I was very disappointed to find that no activation code was provided for MATLAB or Simulink… when I purchased the kit, the product description said a 1 year license was included. This does not seem to be the case. Please help\! I want to actually use this kit\!\!  
     
   \[图片省略\]image3024×4032 1.21 MB

2. **发言者 2**（回复第 1 条）：you'd probably have more luck by contacting the sales dept and provide your details, sales order number etc  
     
       
         \[图片省略\]  
     
         Arduino  
       
     
       
       \[图片省略\]  
     
   Contact us \| Arduino  
     
     Contact Arduino for help with your account, orders, payments and subscriptions, technical support, press and events, or trademark and copyright questions.  
     
       
     
       
         
         
       
     
       
     
   \(\[某参与者\] for info\)

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们有没有：  
     
   1.不用出门遛  
     
   2.味道小  
     
   3.不掉毛  
     
   4.不是凉的两栖/爬行类动物（比如守宫、蛇之类的，有点怕这个\( ;´д\`\)）  
     
   5.不乱拉乱尿，或者可以定点好清理  
     
   6.发///情时候不会大喊大叫咬人乱尿，或者干脆没有发///情  
     
   的可以把玩或者逗弄观赏的，稍微好买大众一点的，陪伴型宠物推荐\( ﾟ∀。\)7

2. **发言者 1**：方便清理的少量掉毛也可以接受\( ﾟ∀。\)（无毛猫不考虑）

3. **发言者 2**：\( ﾟ∀。\)宅男

4. **发言者 3**：情绪稳定的成年人类  
     
   可能不太好买，但其他条件完美符合\\\( ﾟ∀。\)/

5. **发言者 4**：各种虫\( ﾟ∀。\)

6. **发言者 5**：仓鼠

7. **发言者 1**：能否互动和互动时间长短都无所谓，我隔着笼子能看见它是什么状态就行  
     
   最好开销低一点的\(\*ﾟ∀ﾟ\*\)

8. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   \(\(\(　ﾟдﾟ\)\)\)补药啊！！这种东西夏天有很多野生的根本不用养

9. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   \[引用第 3 条\]  
     
   人口贩卖犯法\( ;´д\`\)而且我都养人类了为什么不养个猫娘呢\(\*´ω\`\*\)

10. **发言者 6**：石头

11. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   \(\`ε´ \)纳入考虑范围！仓鼠可爱捏

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：打算下班后去商 K 和朋友们一起玩游戏 吃饺子 和公主聊聊天  
      五个人去 不算酒水 人均 3000 低消  
      
      
    sooooo 佬们打算干啥？ 回家吃饺子 吃汤圆  都说不过洋节 但是也享受洋节的假期，但是冬至这个中国节日传统也不放假 不得找点活动纪念下传统文化嘛？

2. **发言者 2**：刚刷到前面一个去商 k 的帖子，看到这个标题我还想着莫非下班后去商 k？进来一看还真是！！！！

3. **发言者 3**：人均 3000？哪里的商 k 这么贵？

4. **发言者 4**：商 k 不是严打吗？现在去这种地方消费安全吗？

5. **发言者 1**：发言者 4  看场子级别

6. **发言者 1**：发言者 3 1，2000 的去不得啊 容易出事

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 兩性關係複雜的男歌手~優里~  
     
   如題  日本男歌手優里  
     
   長的算俊俏  
     
   歌還不錯聽  
     
   他一堆MV都找妹子來合唱  
     
   聽說他讓一堆妹子傷透了心  
     
   鄉民也有一個名言是  求優放  
     
   求優里放過哪個女生的意思  
     
   女孩兒們有聽優里的歌嗎  
     
   會在意他複雜的兩性關係嗎？

2. **发言者 2**（回复第 1 条）：我想到愛里 男生翻譯機 值得女生去

3. **发言者 2**（回复第 1 条）：看

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：14 - Pilot  
     
   When I grow up, once in a day…  
     
   \[图片省略\]14 - Pilot\_1440×1440 2.2 MB

2. **发言者 2**（回复第 1 条）：Your intersections are always so impressive. I can see the shoulder, elbow, wrist, and hand holding a backpack strap, and it’s just one cube.  
     
   Nice work.

3. **发言者 2**（引用未收录发言）：\[图片省略\] 发言者 1:  
     
   But then the pieces simply fell into place. It only took some minutes - it was amazing.  
     
   I love it when that happens, when everything just lines up and one solution solves several problems at once. Sometimes you just gotta slog through your Barns so you can fly through your Pilots.

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：What is this stitch?  
     
   I knitted a scarf with this  
     
   Pattern over 50 years ago, and I want to make another one like it. I can’t find the pattern. Is there someone who can see how I did it?  It’s the front and back on the picture. Thank you\!

2. **发言者 1**（回复第 1 条）：The pictures didn’t upload.  
     
   \[图片省略\]image3024×4032 812 KB  
     
   \[图片省略\]image3024×4032 1.05 MB

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：I want to write good documentation, how do I become a better technical writer?  
     
   As so many other developers, I am not good at writing documentation at all nor is it particularly good when I end up writing it.  
   I'd like to improve however and I hope some of you know of any good tutorials, books, or courses for learning how to write better?

2. **发言者 2**（回复第 1 条）：I read Googles \[Technical Writing courses\]\(\[链接隐去\] some time ago that had some very clear ideas.  
     
   I'm actually considering re-reading them again \(and maybe forcing my colleagues to do so as well\).

3. **发言者 3**（回复第 1 条）：tongue in cheek, but: attend grad school and write research papers. you get trained in writing documents that are optimised both for "clarity/skimmability", so that reviewers quickly get the ideas from your paper, and "thoroughness", so that a deep read of the paper allows others to ideally understand your ideas and replicate what you've done

4. **发言者 4**（引用未收录发言）：\+1 for Diátaxis. This structure really helped writing the documentation for \[链接隐去\]  
     
   Specifically, for each type of documentation, it gives you a clear view of who you are writing for and what purpose that documentation serves, which keeps the documentation focused and avoids scope creep.

5. **发言者 5**（回复第 1 条）：I can highly recommend \[William Zinsser\]\(\[链接隐去\] \*On Writing Well\*. It is an excellent resource for improving your nonfiction writing skills. I remember reading that some publishing houses send this to every new writer they contract. It looks like \[链接隐去\] even has \[a free copy\]\(\[链接隐去\]

6. **发言者 6**（引用未收录发言）：&gt; Often we speak in a way that is intended to show how smart we are  
     
   I don't know if that's always the case. Sometimes you don't have time to edit your language for brevity and simplicity, and most of the time fancy words carry more meaning than simple ones.

7. **发言者 7**（回复第 1 条）：Write a technical book yourself.  
     
   Ask for reviews to people you trust about technical writing.

8. **发言者 1**（引用未收录发言）：Diátaxis looks very interesting, I'll give it a go.

9. **发言者 1**（引用未收录发言）：Ich habe Deutsch für funf jahre gelehrnt, aber vierzehn jahre lang vergessen. So I appreciate it, but fear that I would need a dictionary and way too much coffee.

10. **发言者 8**（引用未收录发言）：thought it was Blaise Pascal.

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Last Page War: a drawing duel on one notebook page \(Godot 4, iPhone and iPad\)  
     
   Last Page War is out on the App Store. Draw a square and it’s a tank, a triangle and it’s a plane. The red pen draws back, so you draw the answer.  
     
   When I was a kid I drew soldiers and tanks on paper. I make games with my son Nikita, and this one came from my school notebook. One page, two pens, one minute.  
     
       
       \[图片省略\]  
       
     
   \[图片省略\]lpw-store-011320×2868 668 KB  
     
    \[图片省略\]lpw-store-051320×2868 646 KB  
     
   It’s most fun with friends: two of you on one iPhone or iPad, each on half of the page, or a friend online.  
     
   Online duels need people. There aren’t many of us yet, so you often get one of the game’s characters instead of a real player. The more of us, the more real duels.  
     
   Android on Google Play by December 31.  
     
   A new season starts on January 1. Every rating starts again, and the top three get a medal.  
     
   Made with Godot 4, portrait, iPhone and iPad.  
     
   App Store: Last Page War: Draw Your Army App - App Store  
     
   More about the game: Last Page War: Drawing Battle Game for iPhone and iPad - 发言者 1 \| 发言者 1  
     
   Try it with a friend. What would you draw against a tank?

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Happy Solstice  
     
   Not attending myself as I live far far away, although I’ll have the 某社区 live feed on my wall TV for the atmos.  
     
   Anybody here visiting Stonehenge tomorrow morning for the meaningful version of the December celebration?  
     
   Give us a wave if you do.  
     
   \[图片省略\]12402660×448 21.1 KB

2. **发言者 2**（回复第 1 条）：I always look forward ‘to the nights pullin’ out’.

3. **发言者 3**（回复第 1 条）：Just watched the recorded stream from Newgrange where, if the sun is shining, a shaft of light runs the length of the passage tomb at the Winter Solstice. This morning was dull and rainy, but I still find the light into darkness moving even on video. \(And they include footage from sunny days in previous years.\) \[链接隐去\]

4. **发言者 4**（回复第 1 条）：It’s a bit cold for a winter frolic - though I think yesterday was more a cold autumnal day than peak midwinter  
     
   Ian

5. **发言者 5**（回复第 1 条）：I might have been tempted but, alas, parking is sold out. Was there less than a couple of weeks ago, far less hectic.

6. **发言者 6**（回复第 1 条）：\[图片省略\]IMG\_28361597×1982 321 KB  
     
   I believe Newgrange has the edge on Neolithic winter solstice structures.

7. **发言者 7**（回复第 1 条）：Happy solstice, also known as happy Rush day, 2112 :blush:

8. **发言者 8**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   I always look forward ‘to the nights pullin’ out’.  
     
   \[图片省略\]Ooer Missus432×336 89.6 KB

9. **发言者 9**（回复第 1 条）：Thank xxxx, long nights up here in the tundra….

10. **发言者 10**（回复第 1 条）：Interesting fact. It’s my birthday today. And my wife’s June 25. Spooky  
     
   Martin.

11. **发言者 11**（回复第 10 条）：Do you have a Solstice record deck? :thinking::grinning\_face:

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: I built a browser viewer for Microsoft Project \(.mpp\) files

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RSSHub failure in upgrade from 2026.11.15~ynh1 to 2026.12.13~ynh1 caused by insufficient RAM  
     
   What type of hardware are you using: VPS bought online  
     
   What YunoHost version are you running: 12.1.45  
     
   How are you able to access your server: The webadmin  
     
   SSH  
     
   Describe your issue  
   RSSHub failure in upgrade from 2026.11.15~ynh1 to 2026.12.13~ynh1  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：Looks like the server didn’t have enough free RAM when upgrading.

3. **发言者 1**（回复第 2 条）：Unfortunately after trying to free some memory I tried again and the upgrade failed again, but this time it uninstalled the app and the restore failed  
     
   \[链接隐去\]

4. **发言者 1**（回复第 3 条）：I have 1016 MiB \(53%\) of available RAM on a total 1.9 GiB. And 2 GB of swap. Apparently this is not enough to install rSSHub.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Art Permission Slips  
     
   I watched an online workshop by Consie Sindet. Using napkins, I collaged onto cardstock, painted the back and then cut the paper into strips. I glued her permission prompts onto the back. Once I waterproof them, I’ll put them on a ring to use them for encouragement and inspiration in 2027.  
     
   I made two different sets.  
     
   \[图片省略\]20261218\_143827 \(1\)1920×2560 1.15 MB  
     
   \[图片省略\]20261218\_1146391920×1440 684 KB

2. **发言者 2**（回复第 1 条）：What a fun project\!

3. **发言者 1**（回复第 2 条）：Thanks\! It is one of those repetitive projects that is so relaxing.

4. **发言者 3**（回复第 1 条）：Cute idea\! And they are really pretty\!

5. **发言者 1**（回复第 4 条）：Thank you\!  I will probably  use some more of the scraps to make bookmarks. Such an easy project, and of course, I now have tons of napkin scraps to use up\!

6. **发言者 4**（回复第 1 条）：Those are wonderful\!

7. **发言者 5**（回复第 1 条）：I love these\! What a great idea.

8. **发言者 6**（回复第 1 条）：They’re beautiful, and very encouraging\!

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：半夜丁丁不自在    肚子的位置也有些不舒服  
     
   不会是又犯结石了吧\(;´Д\`\)

2. **发言者 1**：虽然不疼    但感觉前列腺一直被刺激  
     
   完全睡不着\|д\` \)

3. **发言者 2**：事已至此，先微距吧\(　ﾟ 3ﾟ\)

4. **发言者 1**：一直想大便   想小便\|д\` \)  
     
   万幸这次不怎么疼  
     
   上次和上上次疼的直犯恶心

5. **发言者 1**：已经喝了两杯水  
     
   饭都没怎么吃\( ´ー\`\)

6. **发言者 3**：难道真的不是因为屎在堆积吗

7. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   泌尿系统结石   我犯过两次了  
     
   虽然这次运气好没疼  
     
   但那种一直想上厕所的感觉一来我就知道

8. **发言者 1**：中午吃馄饨  多喝汤\(=ﾟωﾟ\)=

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Self-evident idiot requests help to treat traumatic gun-shot wound to foot.  
     
   I may have recently experienced an ischeamic event, with the expected keyboard-control implications, but I didn’t expect this: I have just discovered that every image \(as far as I can tell\) that I have created since getting my first digital camera about 30 years ago, and managed in darktable, now appears as a violent red &amp; blue \(my chosen clipping indicators\) riot with almost no subject detail apparent. Although less corrupted, my total portfolio of DSLR-scanned film-based images, from the period 1959 to 1999 are also affected. Clearly this is a user error of the most extreme variety – probably caused by me, in my reduced mental state, switching on some preset some where in darktable  without realising it. Any suggestions of where I should start looking ?  
     
   Examining these images in any of RapidRaw, Greycard, CalibRaW, safelight, Cullimingo or Lap shows no tonal corruption \(aside from my own ham-fisted use of each applications’ controls\).

2. **发言者 2**（回复第 1 条）：Type ‘o’ or click on the square diagonally split in black and white.

3. **发言者 1**（回复第 2 条）：OK, that extinguishes the notification of clipping but doesn’t change the fact that there is now a very significant amount of clipping in almost all of my images. Yesterday there wasn’t. Not even I could have edited these many tens of thousands of images in about the 4 hours that darktable was live today before I noticed this anomaly.

4. **发言者 3**（回复第 1 条）：Open one of your images in the darkroom. Look at the history panel. Could any of the most recent image modifications cause what you are seeing?

5. **发言者 4**（回复第 1 条）：I just obtained this crazy look by changing input profile. Before going down to deep a rabbit hole check your settings for input color profile module  
     
   \[图片省略\]image1217×1182 1.25 MB  
     
   \[图片省略\]image430×198 3.14 KB

6. **发言者 5**（回复第 5 条）：If you could share an affected raw \+ XMP, we could check whether we also see the same. If not, it’s not the processing that changed, but e.g. the display profile. You could also try exporting a JPG, and looking at in in another program \(not in darktable\).  
     
   发言者 1 , it was intended for you, sorry about the confusion.

7. **发言者 6**（回复第 3 条）：I think we need screenshots :-\).

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 世界矮子日台男出來面對  
     
   \[链接隐去\]  
   \[图片省略\]  
     
   台男平均身高172  
     
   不到172的都是矮子  
     
   台男矮子要不要出來面對  
     
   慶祝一下自己是矮子

2. **发言者 2**（回复第 1 条）：紀念拿破崙

3. **发言者 3**（回复第 1 条）：你除了會發廢文還會什麼？

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Field  
     
   Hello there\!  
     
   Here is a conceptual project I made, a field of grass with a burning stool as protagonist, I tried to explore the composition and lighting to bring that feeling of the morning after a long long night, when everything seems to slowly come back with hope… I always have loved morning lighting…  
     
   Well, hope you like the result, I used GeoScatter for the grass and its wind effect, the fire was a premade asset vdb from blenkit :slight\_smile:  
     
   Made with Blender and rendered with Cycles. NO AI  
     
   \[图片省略\]Field\_01\_4k\_JPG2048×2048 415 KB  
     
   \[图片省略\]Field\_02White\_4k\_JPG2048×2048 486 KB  
     
   \[图片省略\]Field\_00\_Viewport1002×1006 868 KB  
     
   The blender viewport\!  
     
   \[图片省略\]Viewportblender2559×1362 1.5 MB  
     
   The animation\!  
     
       
     
   Here is also a vertical one in case you want to use it as wallpaper in your phone \(I’m already using it\) :smiley:  
     
   \[图片省略\]Field\_Vertical\_4K\_JPG2048×3240 619 KB  
     
   某社区: \[某参与者\]

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: A directory of daily browser games, with submissions reviewed in 24h

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[AnonymousOverflow\] StackOverflow without trackers  
     
   A frontend for StackOverflow and other Stack Exchange sites: question threads are fetched through the Stack Exchange API and served back as cleaned static HTML, so reading answers never sends your IP address, browser fingerprint or browsing habits to StackOverflow, and no ads or trackers load in your browser. Any Stack Exchange site is reachable through the /exchange/&lt;site&gt; path prefix, pages stay usable without JavaScript, and images are proxied server-side.  
     
   \[图片省略\]anonymousoverflow-home1000×750 106 KB  
     
   Catalog: YunoHost app store \| AnonymousOverflow  
     
   Package: GitHub - YunoHost-Apps/anonymousoverflow\_ynh: AnonymousOverflow package for YunoHost · GitHub  
     
   Upstream: GitHub - httpjamesm/AnonymousOverflow: View StackOverflow in privacy and without the clutter. · GitHub

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Hello from Madrid, Spain  
     
   Hi everyone, I'm 发言者 1. I'm just one person, I love automation and video games, and I build inventions.  
     
   I'm new here, so I wanted to say hi. Looking forward to learning from your projects.

<!-- samples:end -->
