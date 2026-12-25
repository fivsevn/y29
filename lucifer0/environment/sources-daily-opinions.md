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

采集时间：2026-12-25 13:26:59（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Enlarging sweater  
     
   I made a Norwegian sweater in the round for my son. Unfortunately, he has been lifting weights since I made it, so the chest is a bit tight. I want to add a few stitches to each underarm, but I’m not sure how to do that with it in the round. It would be easy if it were seamed, but I’m afraid to cut anything in case it may unravel it.  
     
   Any suggestions or know how to do this, I would be so appreciative\!  
     
   Thanks\!  
     
   Val

2. **发言者 2**（回复第 1 条）：That’s an unexpected side-effect of lifting. How is the sweater knit? Top-down or bottom up? Is there a yoke in the round or raglan shaping? What about the upper arms, do they fit as you would like?  
     
   Can you give us the name of the pattern and designer? If we know more about the contstruction we may be able to suggest a way to widen the chest.

3. **发言者 1**（回复第 2 条）：It’s a bottom up knit. Handknits from Norway by Karen Marie Vinje. It’s the 2011 World Championship Sweater.  
     
   Thanks for the help\!  
     
   Yahoo Mail: Search, Organize, Conquer

4. **发言者 1**（引用未收录发言）：Thank you\! This is extremely helpful\! I had to steek the front of the sweaters for the zipper, so at least I have an idea of how to do that \(but I will definitely do a practice first, as i have lots of extra yarn. Thank you again\!  
     
   Yahoo Mail: Search, Organize, Conquer

5. **发言者 3**（回复第 1 条）：You will also need to add a gusset to the sleeve underarm, so that it matches what you’re adding to the body. Otherwise, the tighter sleeve will counteract what you’re adding, and you won’t gain as much extra as you need.

6. **发言者 4**（回复第 4 条）：I think the tutorial on the gusset covers body and sleeve diamond in one and how to measure.  
     
   The stitches you cut out will be like the additional stitches knitted in for a steek although extra care will be needed at the diamond top and bottom so don’t cut too much out there, better to have an extra bit of seam edge rather than a cut too far.

### 讨论 2

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：遇到问题，我现在第一反应是问 AI，让它先给决策。而且要用最强的模型。  
     
   AI 给的决策大多是对的，问题不在这。问题是，我自己的决策用得越来越少了。  
     
   大家有这种感觉吗？

### 讨论 3

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Why is everyone suddenly building a web browser?  
     
   Hello HN, i have a genuine question: What makes the browser such an attractive product right now? Why everyone is building one? I do understand some are doing it for educational purposes, but mostly are doing it for traction. Why?

2. **发言者 2**（回复第 1 条）：I'm not building a web browser.

3. **发言者 3**（回复第 1 条）：The everyone’s should be building there own OSes.If we all have our own OS, based on intermediary specs,  
   There will be no universal exploits.Browser isn’t a bad place to start.

4. **发言者 4**（回复第 1 条）：Why do you think there are many people building a web browser? That is not the information I have.

5. **发言者 5**（回复第 1 条）：We're at a point with LLMs and vibe-coding where anyone who has any problems with any kind of software, however trivial, just tries to make their own with blackjack and hookers. A lot of people \(on HN\) for some reason really, really hate every existing browser and the libraries they use.

6. **发言者 6**（回复第 1 条）：Isn't ironic that some people are vibe coding their own browsers to avoid AI inclusion?

7. **发言者 7**（回复第 1 条）：Lack of imagination. They have money burning a hole in their pocket, and want to buy\[1\] something with it, so they're buying a web browser.------------------------------------If you're paying per hour to vibe something, you aren't building it, you're buying it.

8. **发言者 8**（回复第 4 条）：The historical number of new browser announcements averages around 0.

9. **发言者 9**（引用未收录发言）：Yeah, you’ll probably have to pry a cold, dead Firefox out of my hands before I switch to a chromium-based browser. But even as a decades-loyal user it’s dead obvious to me that Mozilla \(to mix metaphors\) is rudderless and has lost the plot.

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Interconnects between NSS333 and NAC332?  
     
   I have a set-up of NSS333/NPX300 with NAC332/NPX300 now feeding into ATC40As. The Burndies are stock, and I began with stock provided Naim DIN cable to link the pre-amp and the network player. The XLRs to the speakers are 2 x6m Belden 1800F with Neutrik plugs. The ATCs are fed by Puritan Classic\+ leads, and both the NPX supplies have Powerlines.  
     
   I  purchased a pre-owned Hi-Line and liked the improvements that it brought to the streaming side of things. Also the upgraded power leads were positive in their impact. Which leads to my question: what are people’s experiences of the options available between 333 and 332? I could look at a Superlumina DIN to DIN, or I could investigate XLR to XLR, with a variety of options available. I know that people will say ‘home demo etc etc’, but it would be useful to hear other NC user’s experiences, particularly those who use NC with ATC.  
     
   \[图片省略\]IMG\_73005712×4284 3.14 MB

2. **发言者 2**（回复第 1 条）：I have a HiLine between my 333 and 332 as well and, like you, found the improvements worthwhile.  I have also heard the Super Lumina DIN to DIN and it definitely raises the bar in terms of technicalities, detail and soundstage.  However, in your setup, you may find it too much.  I guess the stock answer is to borrow one and listen.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   I have also heard the Super Lumina DIN to DIN and it definitely raises the bar in terms of technicalities, detail and soundstage  
     
   It does, even in the context of NC 222/300 - 250, again appalling vfm, but leads to exquisite SQ. YMMV :person\_shrugging:.  
     
   ATB, J

4. **发言者 4**（回复第 1 条）：Witchhat Morgana is very good din-to-din if you can find one. They do turn up on eBay from time to time and usually at a very good price considering Witchhat are no longer trading.

5. **发言者 5**（回复第 1 条）：I just got a chord shawline DIN to connect my 333 to 332, seams crisper and more sold than the stock DIN. Haven’t tried the high end Naim DIN cables.

6. **发言者 1**（回复第 4 条）：I was not personally affected by their going out of business, but there might be others less well disposed towards Witch Hat.

7. **发言者 6**（回复第 5 条）：This :ok\_hand:t2:

8. **发言者 2**（引用未收录发言）：So much so, you selekted a Linn instead :wink:

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No acces to server  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   What YunoHost version are you running: last  
     
   How are you able to access your server: Other\(?\)  
     
   Describe your issue  
   The server is not reachable since last night, nor with the webadmin, nor with SH. It stopped just after I made the last updates and while I was downloading a torrent file in tha app transmission.  
     
   Share relevant logs or error messages  
   no acces to log

2. **发言者 2**（回复第 1 条）：Can you connect a keyboard and a screen ?

3. **发言者 3**（回复第 1 条）：Try plugging in a screen and keyboard, and see if something’s displayed:  
     
   If it’s black, the crash is most likely not recoverable and you should power cycle your RPi.  
     
   If something’s displayed, you have a chance at a clean recovery. :slight\_smile:

4. **发言者 1**（回复第 3 条）：Here is the screen’s picture: Lufi

5. **发言者 1**（引用未收录发言）：I only have my 1 terabyte SD card plugged into my RPi, and I’m using the RPi’s original power supply.  
     
   I switched it off and on again; the three raspberries appeared along with some scrolling text that I didn’t have time to photograph, then nothing happened – the red LED flashed slowly and then stayed lit continuously, but the screen remained black.

6. **发言者 1**（引用未收录发言）：I tried again and, following the same sequence, this time the light stayed green with a flashing red light, but the screen remained black after the initial scrolling screen.  
     
   I tried again to see if I could take a photo of it \(the start: Lufi and the quick ending: Lufi \) but this time only the red light is visible.

7. **发言者 2**（回复第 6 条）：This may help  
     
       
         \[图片省略\]  
     
         It's FOSS – 20 May 25  
       
     
       
       \[图片省略\]  
     
   Red and Green LED Lights on Raspberry Pi and Their Meaning  
     
     Raspberry Pi’s status LEDs are a surprisingly powerful diagnostic tool, especially for headless setups.

8. **发言者 1**（回复第 7 条）：Thank you.  
     
   Hey, I removed the switch I’d put between the power cable and my RPi, and it’s working again\! So it must have been that switch that had gone faulty. That meant I could carry on, but I got this message: Lufi

9. **发言者 1**（回复第 8 条）：It worked better this time: I was able to log in: Lufi

10. **发言者 1**（回复第 9 条）：So I went back to the iwebadmin and ran a diagnostic test: but this is what it showed \(I don’t have access to the log page\): Riseup Pad

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：No OpenCl Support  
     
   In version 5.8.0, it states that OpenCL is not supported—even though the OpenCL driver options for both Intel and Nvidia are checked. In version 5.6.2, it works perfectly. I am using the AppImage on Linux Mint 21.3.

2. **发言者 2**（回复第 1 条）：I’m on Opensuse Leap 16.1 and had the problem with opencl.  
     
   So I closed dt and ran darktable-cltest just to verify. Somehow it rebuilt the cl runtime libraries.  
     
   Now opencl works for me.  
     
   Try it, it may solve your problem.  
     
   Merry Xmas

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Lock SSH keys to your laptop by using its Trusted Platform Module

2. **发言者 2**（引用未收录发言）：An infostealer which remotely steals your private key.  
     
   Edit: stated at the beginning of the article:  
   &gt; leaking my ~/.ssh would not be a problem

3. **发言者 3**（回复第 1 条）：There is no way to backup the keys though, what happens if the laptop breaks?

4. **发言者 4**（回复第 3 条）：I guess it's like the yubikey : a second laptop, or other keys that are stored on some usb key of some sort and kept offline.

5. **发言者 3**（回复第 4 条）：Makes sense. Thank you\!  
     
   The post is very was a fun read

6. **发言者 5**（回复第 3 条）：As with anything important, two is one and one is none. You set multiple authorised keys, e.g. a second computer, multiple yubikeys, a printed-out one stored in a safety deposit box…  
     
   An interesting question with conventional keys is "what happens if you hit your head and forget the passphrase to your key and its backup\(s\)?"

7. **发言者 6**（回复第 1 条）：The other way, which I use, is to use \*-sk keys backed by the tpm

8. **发言者 7**（引用未收录发言）：This protects against data theft, not hardware theft. If someone gets a clone of your disk, they can't use your SSH key because it's encrypted by a device physically inside your computer.

9. **发言者 8**（回复第 1 条）：I would imagine that using something like \[链接隐去\] would be an alternative, especially if you have an older TPM that does not support P-384\+ or wish to have it removable or want something similar on Windows.

10. **发言者 9**（回复第 1 条）：Aside from the second bullet point, what about this is specific to laptops? The article doesn't seem to say.

11. **发言者 10**（回复第 2 条）：I just wasn't sure how the \`~/.ssh\` would get leaked.   But I suppose infostealers are not that implausible anymore.  I don't think any of the devices I use have a TPM, but it may be worth using it if you have one.

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Les sacs de survie qui se... non, on avait dit stop  
     
   Avec les fêtes de fin d'année qui approchent, quoi de plus fédérateur que la constitution d'un sac de survie en famille ?  
     
   \(Ce thread est la continuation d'une discussion déjà bien entamée dans la Shoutbox\).  
     
   Quelques points de départ pour être prêt à faire face à la prochaine catastrophe :  
     
   \[链接隐去\]  
     
       
         \[图片省略\]  
     
         croix-rouge.fr  
       
     
       
       \[图片省略\]  
     
   Préparer son sac d'urgence \| Croix-Rouge française  
     
     Face aux événements climatiques extrêmes comme une inondation ou un feu, il n’y a souvent qu’une seule solution: évacuer, avoir un catakit peut être utile.  
     
       
     
       
         
         
       
     
       
     
   Vous avez déjà pris quoi comme mesures ?  
     
   Combien de power banks et de Switch dans le sac de secours ?

2. **发言者 2**（回复第 1 条）：Je pense effectivement que je vais constituer une petite réserve stratégique sur ce modèle. La radio, les piles, les papiers, de l’eau et un peu d’argent, ça 某参与者 semble le minimum vital.  
     
   Après, la question c’est de savoir où je mets ça. Dans la pièce à bordel au dernier étage ? Sûrement pas dans la cave.

3. **发言者 3**（回复第 2 条）：Oui, dans la pièce à bordel en haut c'est parfait, c'est ce que j'ai fait aussi.  
     
   Faudrait que j'y monte les bouteilles de flotte aussi, stockées dans la garage comme j'ai fait, c'est pas malin en cas d'inondation.

4. **发言者 4**（回复第 1 条）：Pourquoi ne pas opter pour une radio sans pile, à manivelle ?

5. **发言者 5**（回复第 1 条）：J'ai 2 ressources dont je 某参与者 suis servi, le sac de survie statique similaire à ce qui est conseillé par la croix rouge mais aussi le sac de survie mobile \(il y a des doublons entre les 2\).

6. **发言者 6**（引用未收录发言）：\[图片省略\] 发言者 3:  
     
   200 balles  
     
   pour quel type d'arme? Fusil de chasse, sniper, Glock...?  
     
   :ninja:

7. **发言者 7**（回复第 1 条）：Parfait pour ce sujet  
     
       
       \[图片省略\]

8. **发言者 3**（回复第 7 条）：Non, pas du tout.  
     
   Si ton idée c'est de venir tout critiquer ou te foutre de la gueule des gens qui postent ici, tu devrais réfléchir à une meilleure utilisation de ton temps.  
     
   T'as au moins lu la réponse que j'ai pris la peine de t'écrire ?  
     
   Ah, et pas la peine de 某参与者 dire que j'ai pas d'humour, ou que j'ai pas compris : je suis super drôle, je suce un clown tous les matins \!

9. **发言者 8**（回复第 1 条）：tit question , pkoi des radios à piles ? et non à dynamo ?

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Mari Lwyd and Her Paper "Crown"  
     
   We have our fair share of Krampuses, Belsnickels, Yule Cats, and such, but we didn’t have a Mari Lwyd. Just this year I looked up what kind of skull she’s made from; turns out it’s horse. Then I didn’t think another thing about it until I noticed my resin unicorn skull.  
     
   \[图片省略\]MariLwyd01493×576 66.2 KB  
     
   I dug into my vintage linens stash and found a candlewicked pillow cover for the sheet.  
     
   \[图片省略\]MariLwyd02576×545 59.4 KB  
     
   \[图片省略\]MariLwyd05368×576 39.6 KB  
     
   Then I used floral wire to make the wreath that I attached die cut holly and mistletoe to with hot glue. I also die cut jingle bells from metallic papers and glued them to white twine to attach with some ribbons that dangle down from the wreath.  
     
   \[图片省略\]MariLwyd02576×545 59.4 KB  
     
   \[图片省略\]MariLwyd04519×576 50.5 KB  
     
   She sits atop a white ceramic “stick” vase.  
     
   \[图片省略\]MariLwyd08395×576 52.9 KB

2. **发言者 2**（回复第 1 条）：I learn something about yuletide folklore every time you post around this time of year\!  I’ve never heard of Mari Lwyd before today, but I love the attention to detail.  That pillowcase is just perfect…and her wreath and bells…\!

3. **发言者 3**（回复第 1 条）：Very festive and creepy and utterly perfect for your existing decor\! How did you preserve the various elements so they can survive the damp and snow?

4. **发言者 1**（回复第 1 条）：Thanks, friends\!  
     
   发言者 2 Even though I had seen her, I didn’t know Mari Lwyd’s deal until recently and it seems way less dark than the rest of the “Christmas Creeps.”  
     
   发言者 3 Oh\! She’s an indoor decoration, I just took her outside for photos. The snow is so reflective that even the harsher sunlight is more balanced than it would be otherwise.

5. **发言者 4**（回复第 1 条）：What a lovely Mari\! \(I hope she didn’t have to give up her horn permanently…\)

6. **发言者 1**（回复第 1 条）：Thanks\! The horn screws in, so she can nove easily between unicorn and Mari.

7. **发言者 5**（回复第 1 条）：Magnificent Mari\! What a fun decoration.

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：肥哥们觉得这菜多少钱\(=ﾟωﾟ\)=

2. **发言者 1**：22的荤菜10块的素菜\(　ﾟ 3ﾟ\)划算捏

3. **发言者 2**：\( ´ρ\`\)

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：History eines Knoten als Tabelle  
     
   Ich habe einen Knoten mit vielen Änderungen und würde gern für einen schnellen Überblick wissen was jeweils geändert wurde. Eine Tabelle würde helfen.  
     
   Wie kann ich den Verlauf \(History\) eines Knoten als zusammenhängende Tabelle erhalten? Vielen Dank, Thomas

2. **发言者 2**（回复第 1 条）：Would one of these be of help.  
     
   For node Node: Fietsen Breda van den Broek \(2036663695\) \| OpenStreetMap a random node in my home town:  
     
   OSM history  
     
   OSM Deep History  
     
   The start pages of the tools:  
     
   OSM history  
     
   OSM Deep History

3. **发言者 1**（回复第 1 条）：Klasse\! Danke :\+1:

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[討論\] 男友會管我穿什麼  
     
   要出門穿一件比較低胸的衣服也有貼胸貼  
   男友看到就說  
   把衣服穿好啦 不然出去被看到  
   我：你都看過了有差嗎  
   男友：……也是 那走吧  
     
   好奇其他人的男友也會管女友穿什麼嗎？  
   但我都不理他

2. **发言者 2**（回复第 1 条）：你只是來洗風向的吧

3. **发言者 3**（回复第 1 条）：貼三片樹葉出門

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Frohe Weihnachten. Ostern und co  
     
   Ka ob es keinen Thread gibt, oder ich zu blöd bin ihn zu finden.:smiling\_face\_with\_tear:  
     
   Aber wünsche euch allen frohe Weihnachten und eine besinnliche Zeit, egal ob mit Familie, Freunden oder alleine.  
     
   War dieses Jahr wieder etwas mehr  im Forum aktiv, wenn auch auf einzelne Threads beschränkt und fand den Umgang hier sehr schön und entspannt :slight\_smile:

2. **发言者 2**（回复第 1 条）：Ich wünsche euch ebenfalls frohe Weihnachten und einige geruhsame Tage. :slight\_smile: :christmas\_tree:

3. **发言者 3**（回复第 1 条）：Von mir auch frohe Weihnachten ans Forum. Ihr wart wirklich sehr brav dieses Jahr. :beancute: :christmas\_tree: :herz:

4. **发言者 4**（回复第 1 条）：Frohe Weihnachten\!

5. **发言者 5**（回复第 1 条）：Ich wünsche euch allen frohe Weihnachten :christmas\_tree: :partying\_face: :gift:

6. **发言者 6**（回复第 1 条）：Eine Flasche Wein intus. Also wünsche ich euch frohe Weihnachten

7. **发言者 7**（回复第 1 条）：Bohnige Weihnachten…weihnige Bohnnachten…ach ihr wisst schon :beanderp: :christmas\_tree: :xmas\_budi:

8. **发言者 5**（回复第 1 条）：Meine Geschenke heute :smiley:

9. **发言者 8**（回复第 1 条）：Frohe Weihnachten, ihr Süßis\! :christmas\_tree: :beanhug:

10. **发言者 9**（回复第 1 条）：Frohe Weihnachten allen :christmas\_tree::santa:.  
     
   Viel Liebe und Gesundheit an alle :beankiss:

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dress pattern  
     
   Could someone help me find a pattern for a dress that would be narrow at the knees and wide on the top.like this  
     
   \[图片省略\]image310×463 35.2 KB

2. **发言者 2**（回复第 1 条）：It’s an interesting design and shape.  
     
   Maybe a pattern like this one could be tapered and narrowed toward the knees.  
     
   \[链接隐去\]

3. **发言者 1**（回复第 2 条）：Thank you

4. **发言者 3**（回复第 1 条）：Most everything I saw for a ribbed batwing sweater dress didn’t quite narrow enough at the knees to give this silhouette.  But\!  Would you be able to decrease it symmetrically for a desired fit from the hip to the knees so that it would tailor to your thighs or do you want this exact look with the side inserts and pointed front and back?

5. **发言者 1**（回复第 4 条）：I found a russian design that will help me, I think, although I obviously don’t undedtand the writing. This is it :  
     
   \[图片省略\]image477×640 107 KB

6. **发言者 3**（引用未收录发言）：I’m thinking you probably need to use this as a reference, a guide, rather than a step by step how to .  Be aware this represents one side, perhaps front of a symmetric garment.  There is a lot of areas for individual interpretation and customization.  Tailor to fit?

7. **发言者 1**（引用未收录发言）：Debra you are amazing \!\!\! Thank you so much. This is REALLY helpfull. Do you speak russian yourself?

8. **发言者 1**（回复第 6 条）：Would you start top down or bottom up?

9. **发言者 4**（回复第 1 条）：I’m not familiar with “patent rib”, though this is the 2nd time it’s been mentioned somewhere in the past few days.  Is it brioche, or fisherman’s rib?  Kind of looks like it on that dress.

10. **发言者 3**（回复第 9 条）：In this case, it is referring to brioche, but could rather easily be adapted to rib, just maintain your guage appropriately.

11. **发言者 3**（回复第 8 条）：when you knit, do you prefer top down or bottom up?  Sometimes, I would rather go with top down and adjust my fit as I go.  But that is entirely up to you\!

### 讨论 15

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：手上有一台闲置的 Mac mini M4，放在泰国，准备出租给有需要的朋友。  
     
   M4 芯片、16GB 内存  
     
   泰国本地实体设备  
     
   整机独享，不多人共享  
     
   住宅宽带，支持远程桌面和 SSH  
     
   可提供本地设备维护  
     
   月租 600 元，按月付费  
     
   适合 macOS 远程开发、测试等需求。可以先沟通使用需求，测试网络和远程连接效果。  
     
   有兴趣的朋友欢迎站内联系。

### 讨论 16

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Subway-CLI A command line tool for the New York City Subway system

2. **发言者 2**（回复第 1 条）：Super cool. I will say the README is absurdly long - would appreciate something more concise\!

3. **发言者 1**（回复第 2 条）：Thank you for the feedback\! I think that's fair.My next steps are going to be making a proper documentation instead of cramming everything into the README. mdBook might be the move.

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Jazz Thread  
     
   \[图片省略\]IMG\_2724.HEIC5712×4284 3.39 MB

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pb maj Roundcube 1.7.5~ynh1 à 1.7.7~ynh1  
     
   What app is this about, and its version: Roundcube 1.7.5~ynh1 à 1.7.7~ynh1  
     
   What YunoHost version are you running: YunoHost 12.1.46 \(stable\).  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   Bonsoir,  
     
   Je suis sur RP4…  
     
   Je viens d’essayer de faire la mise à jour de Roundcube, de la version 1.7.5~ynh1 à 1.7.7~ynh1, et j’ai message d’erreur:  
     
   \[链接隐去\]  
     
   Pouvez-vous m’aider ?  
     
   JM  
     
   Share relevant logs or error messages  
   \[链接隐去\]

2. **发言者 2**（回复第 1 条）：C’est en lien avec ceci  
     
       
       \[图片省略\]  
         
         Roundcube upgrade fails Support

3. **发言者 1**（回复第 2 条）：Merci 发言者 2 … Mais c’est en anglais, et cela part dans toutes les directions… J’ai du mal à savoir ce qu’il faut faire…  
     
   Tu peux m’aider ?  
     
   JM

4. **发言者 2**（回复第 3 条）：Dans l’immédiat, je dirais attendre la prochaine mise à jour. Le dépôt roundcube a changé la version minimale du package qui pose problème \(masterminds/html5\) mais n’a pas encore publié de release avec cette modification.

5. **发言者 1**（回复第 4 条）：Ok\! Merci…  
     
   Elle arrive dans combien de temps, à peu près, la prochaine maj ?  
     
   JM

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 channel recommendations for JLPT N2 聴解 mock exams?  
     
   After doing a couple of JLPT N2 listening mock exams, I’ve noticed my grade varying a lot from 40% to 60% of correct answers, and I was left wondering what’s the true accuracy of some of these mock exam channels on 某社区.  
     
   Does anyone have recommendations on channels that get it really accurately?

2. **发言者 2**（回复第 1 条）：I did that for n4 and i think it helped me. But that was for n4 and not n2

3. **发言者 1**（回复第 2 条）：I did for the past exams as well, but with N2 it just seems that a lot of the videos I click \(and there’s a thousand channels\), the difficulty changes drastically. But yea, it still helps either way. Worst case scenario I can just try to find the channel that posts the hardest mock exams and go by that

4. **发言者 2**（回复第 3 条）：You can try migii jlpt listening section too. But that varies too

5. **发言者 3**（回复第 1 条）：I have used this channel for N4 and N3 practice tests and it was pretty accurate imo. They only have one N2 test available at the moment though: The Nihongo Nook.

6. **发言者 4**（回复第 1 条）：Have anyone tried JLPT Test? I’ve heard many recommendations for this channel, but I wonder if the difficulty of the tests matches with the real ones \(especially N2/N1 level\).

### 讨论 20

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区rs, please study the material before you present it  
     
   Dear 某社区rs making videos about darktable,  
     
   As a member of this community and a contributor to the project, I am very grateful for the dissemination work that you do.  
     
   At the same time, I cannot avoid being disappointed by the fact that most of \(if not all\) the videos that are being posted do not appear to be very well documented, and contribute to disseminate wrong, incomplete and possibly misleading information.  
     
   Most of the new features in 5.8 are already documented in the official manual, with further details to be found in the PR discussions and in many threads in this forum. And if you have further doubts, you can ask here and folks will be happy to help. Better documented videos would certainly be of greater value to the community as a whole, and to your followers in particular.  
     
   Please, accept this as constructive criticism. Your work is very important, and it affects how darktable is perceived by existing and potential new users.  
     
   Thanks for reading this, wish you all a happy holiday season.  
     
   P.S.: These are just my personal thoughts, I am not posting on behalf of darktable’s devs.

2. **发言者 2**（引用未收录发言）：Hi 某参与者 even without any new documentation I find the new workflow such an improvement for DT. The WB module now works pretty much like every piece of mainstream software and that just works so easy. Often I want to select between daylight, shade or cloudy and I am done. Thanks for your efforts.

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Roc is sans-io

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[CHERCHE\] Star Wars: Bordure Extérieure - Affaire en Suspens  
     
   Petite bouteille à la mer : je suis à la recherche de l'extension Affaires en Suspens pour le jeu de plateau Star Wars: Bordure Extérieure en français, et pour le moment je fais chou blanc dans les crèmeries habituelles \(y compris sur les sites de seconde main\).  
     
   Quelqu'un aurait ça \(en bon état et complet\) et serait prêt à s'en séparer pour un prix raisonnable ?  
     
   \[图片省略\]image1000×1000 196 KB

2. **发言者 2**（回复第 1 条）：Tu as tenté de poser la question sur Cwowd ou Tric-Trac aussi ?

3. **发言者 1**（回复第 2 条）：Non, je vais regarder, thanks.

4. **发言者 3**（回复第 1 条）：\[图片省略\] 发言者 1:  
     
   Star Wars: Bordure Extérieure  
     
   Je ne connais pas le site, mais : \[链接隐去\]

5. **发言者 1**（回复第 4 条）：Déjà vu, et c'est une arnaque.  
     
   Pour info, ma demande initiale vise ceux qui seraient en possession de l'extension \(ou qui connaissent quelqu'un\). Pour les skills Google, je me débrouille. :wink:

6. **发言者 3**（回复第 5 条）：Oops désolé.

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Trash-to-Treasure ATCs  
     
   In November’s ATC swap I was able to make 4 ATCs with a trash to treasure/upcycle theme. This is one of my favorite ways to make ATCs.  
     
   I layer old packaging and scrap papers to create lots of texture. Then paint over it and decorate.  
     
   \[图片省略\]IMG\_90041231×1569 484 KB  
     
   \[图片省略\]IMG\_90051741×2283 959 KB  
     
   \[图片省略\]IMG\_90081375×1885 752 KB  
     
   \[图片省略\]IMG\_90111591×2117 863 KB  
     
   I had meant to take some in progress pics but forgot and only took a few  
     
   \[图片省略\]IMG\_89661315×1762 459 KB  
     
   \[图片省略\]IMG\_89671523×2070 666 KB  
     
   \[图片省略\]IMG\_89651253×1831 424 KB  
     
   \[图片省略\]IMG\_89621586×2041 749 KB

2. **发言者 2**（回复第 1 条）：These are so neat\!  I love seeing the process, too.  Between these, and some of the junk journalers here on LC, I’m starting to develop an appreciation for unconventional crafting materials.

3. **发言者 3**（回复第 1 条）：Oh wow, these are fantastic\! I especially love “resourceful” and “not my circus”\!

4. **发言者 4**（回复第 1 条）：This is a great way to add texture. Thanks for sharing the pic of them after painting, it really helped me understand how you achieved your backgrounds.

5. **发言者 5**（回复第 1 条）：I love them to bits. All that texture is so yummy and the end result looks wonderful. The Not My Circus card is my fave.

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How do I choose a Color Palette for Stylized 3D?  
     
   Basically, I finally finished modelling my stylized character but I have no clue where to start when it comes to texturing. I was thinking of just finding a palette on Lospec \(to find a good general palette\) and calling it a day, but even constitutes good palette for stylized 3D?  
     
   There is also the actual process of texture painting and I have no clue what to do for that. What would you recommend I do as someone starting out with the texturing process? Like what workflows would you recommend?

2. **发言者 2**（回复第 1 条）：with your colour theory lesson\[s\] finished, you might want to think about the mood of the story, the shot, of the scene environment you wish to place your model\[s\] in, of the colour\[s\] of your lighting, as in dreaming up your needed perfect palette.  
     
   happy :blender\_logo\_64\_png:ing \[colouring colours with colours in light\]\!

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Bringing Bluetooth LE to the ESP8266 by Hacking Its Wi-Fi Radio  
     
   \[图片省略\]Capture d’écran 2026-12-22 1619351200×934 203 KB  
     
   I discovered a way to repurpose the ESP8266’s built-in Wi-Fi radio to achieve bidirectional Bluetooth Low Energy communication without any external hardware. Using direct I/Q injection for transmission and software demodulation for reception, I implemented a BLE 1M controller and integrated the Apache NimBLE stack into a custom NimBLE-Arduino library. The project supports both Central and Peripheral roles, including device scanning, advertising, GATT services, notifications, and encrypted connections. It has been successfully tested with ESP32 devices and between two ESP8266 boards, demonstrating that a chip originally designed exclusively for Wi-Fi can communicate with standard Bluetooth LE devices.  
     
   GitHub: GitHub - 发言者 1/ESP8266-BluetoothLE: ESP8266 BluetoothLE GATT with no extra hardware. NimBLE · GitHub

2. **发言者 2**（回复第 1 条）：Wifi Radio and BLE are not the same and for both cases chips with PSRAM is a better choice.

3. **发言者 1**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Wifi Radio and BLE are not the same an  
     
   Vous devriez comprendre que l'on détourne la puce wifi pour faire du Bluetooth LE en émulant IQ SDR...........

4. **发言者 3**（回复第 1 条）：Woah\! That is cool. I'll try it out.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[閒聊\] 老婆生完小孩後 性事頻率減少很多  
     
   頻率這件事，其實沒有正常不正常，只要你們兩個人都覺得可以，就是正常。  
     
   先講一個觀念，家事有分工、她工時比較短，這些都不能拿來換性愛。兩個人  
   一起住，做家事本來就是生活的一部分。如果她感覺到你做家事是在等回報，  
   反而更不會想。  
     
   再來是時機常常不對。你想的時候，她累了。她有心情的時候，你可能也沒  
   感覺。久了，兩個人就越來越不想開口，頻率自然越來越低。  
     
   還有，你平常有沒有讓她「想」的氣氛？不是一上床才開始。平常的碰觸、抱  
   一下、講一點有點挑逗的話。平常這樣玩著，除了增進感情，也是情慾的培養。  
   另外，很多太太怕的是，一被抱就代表等一下一定要交功課，久了連抱都不  
   想被抱。  
     
   最後我會建議，真的可以約時間。聽起來很不浪漫，但日子就是這麼忙。像  
   約會一樣先約好，兩個人心理有準備，會洗澡、會調整心情，成功機會反而  
   比每天睡前試探來得高。  
     
   當然，約了也不是一定要做到底，累了就抱著睡也算。那個約定是留時間給  
   彼此，不是交作業。  
     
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
   :

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：一直很好奇魏博牙兵是怎么做到集体决策的\( ﾟ∀。\)，因为看历史说魏博牙兵权力极大，几乎控制了节度使的废立，节度使不听话牙兵就给杀了再推一个上去  
     
   但牙兵又不是只有一个人，几万牙兵，这是怎么做到行使废立权力、操控节度使的，难道彼此不会因此打起来吗？还是说有个委员会什么的  
     
   自己问了D指导，但也没给出一个合理结论来，只是在说车轱辘话

2. **发言者 2**：看记载牙兵是类似禁卫军继承制那种形式的。很多时候牙兵废立节度使不是通过协商出共识这种方式，纯靠人为煽动或者哗变\( ﾟ∀。\)  
     
   准确来说牙兵只是因为亲卫的位置才导致他们看起来有了决定节度使废立的权力，但真正决定节度使废立的是有能力煽动牙兵的人\( ﾟ∀。\)

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[難過\] 女版來的台男很不尊重女孩  
     
   身為女版少數女孩  
   卻不被那些台男尊重  
     
   台男老用自視甚高的態度在看人  
   好像女孩們欠他們的一樣  
     
   還要我們女孩證明自己是女孩  
   不然一律被說成是反串  
     
   我覺得女版已經被這些台男搞的烏湮漲氣的  
   來女版就認同女孩很難嗎  
     
   給個基本尊重吧  
   好嗎

2. **发言者 2**（回复第 1 条）：?????當你個版???

3. **发言者 3**（回复第 1 条）：應該只有你而已吧？

4. **发言者 4**（回复第 1 条）：ID

5. **发言者 5**（回复第 1 条）：省省吧你台男一個反串涻洨

6. **发言者 6**（回复第 1 条）：你如果是女人的話那真的很丟女人的

7. **发言者 6**（回复第 1 条）：臉

### 讨论 29

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：纯吃瓜

2. **发言者 2**：早上某社区刷到了，分享给朋友后，帖子没了

### 讨论 30

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: US Health Care Prices, Written in Blood  
     
   I've been hard at work to make nationwide insurance negotiated pricing and marketplace plan data easily available both to humans and machines.I made the pricing engine available in Blood mostly to hopefully bring some eyeballs to the project itself, as I think it both could help people save money and more effectively pick health care plans today. I also think it could serve as a strong data source to add this kind of information to more places where it could benefit patients. I did see that Blood beat Rust in some benchmarks for the pricing engine, but overall I still have to use Rust as my base language as it has more mature integration with other languages at this time.See: \[链接隐去\]  
   And my blog post on it: \[链接隐去\]

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Paying for items  
     
   Hi,  
     
   Hopefully this is in the correct category.  
     
   I’m looking for my next upgrade and there are various websites advertising all sorts of hifi. So my question is, how does the payment side of things work? Teansferring hundreds/thousands of £'s to a complete stranger with no guarantee they are genuine when collection is not always possible doesn’t really work for me, what does anybody else do?  
     
   Cheers  
     
   Paul

2. **发言者 2**（回复第 1 条）：Find a local dealer, pay by CC

3. **发言者 3**（回复第 1 条）：Don’t PayPal hold the money in account until the buyer confirms the item is received?

4. **发言者 4**（回复第 1 条）：Is this serious?  if you are going to spend £1000’s you should know how to transfer it  
     
   If not I know a General in Nigeria who can accept payment for a £1000 cable

5. **发言者 5**（回复第 1 条）：Credit card refunds depend on your country you live in…….apparently higher risk in Australia and others

6. **发言者 6**（回复第 1 条）：Hi, 发言者 1.  
     
   My local US Naim dealer vouched for some of the private sellers I traded with, and all went well.  My dealer vouched for me likewise.  
     
   Obviously, your dealer is happiest to do this if you are a good customer.  
     
   It was 10 years ago, and I seem to recall negotiating to release funds via PayPal only on inspection, agreeing to front shipping costs.  
     
   Nick

7. **发言者 6**（回复第 6 条）：Specifically, I bought my first 552 and 500 and CD555 via audiogon, and my NAT05XS, FCXS, and Rega RP10 via AVOptions.  
     
   Nick

8. **发言者 7**（回复第 1 条）：Where are you thinking of buying from? Makes a big difference.

9. **发言者 8**（引用未收录发言）：Fair enough. I suppose to me if I felt that I needed to go to such lengths to ensure security then I would be seriously looking at why I felt that was necessary and how sensible it was to go ahead with the transaction. But obviously it comes down to how we each feel.

10. **发言者 9**（回复第 1 条）：I would also caution against using a bank or wire transfer for private transactions, especially for the buyer. One can certainly discuss with your bank but I think one needs to be aware that while they are helping you protect your funds they are also gathering information to make sure they aren’t liable if it all goes pear shaped.

11. **发言者 10**（回复第 9 条）：And so what would you do with each item of old gear worth several £k that is surplus to requirements because you have changed kit for whatever reason? \(And recovering the value of which might be factored into your budgeting.\)

### 讨论 32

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

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：We are entering the software singularity

2. **发言者 2**（回复第 1 条）：Wrong website to share this

3. **发言者 3**（回复第 1 条）：The scatter plot is interesting - not only is there no trend, it looks like if this were a box and whisker plot everything would overlap almost completely. I suspect this is just telling us about the sizes of programs that people can stand to write.

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Gingerbread cookies - penguins, snowflakes, and skulls - Holiday Make-Off 2026  
     
   We make and decorate gingerbread cookies each year. This year we kept with our penguin theme and I made a bunch of penguin gingerbread cookies. I also madebsome snowflakes, as they seemed like they would go well with penguins. As a bonus, there are Christmas skulls decorated for my daughter’s D&amp;D group, because that’s how we roll.  
     
   \[图片省略\]IMG\_20261213\_1233538641920×1440 828 KB  
     
   \[图片省略\]IMG\_20261213\_122511417~21920×1823 703 KB  
     
   \[图片省略\]IMG\_20261213\_122517987~21920×1440 520 KB  
     
   \[图片省略\]IMG\_20261213\_1225037181920×1440 657 KB  
     
   \[图片省略\]IMG\_20261213\_134709989~21920×1778 671 KB  
     
   \[图片省略\]IMG\_20261213\_122447750\_HDR1920×2560 1.51 MB

2. **发言者 2**（回复第 1 条）：Love them all\! But especially the penguins.

3. **发言者 1**（回复第 2 条）：Thank you\! The penguins were the easiest to make, and I agree they are cute. I can never decide whether that’s a good thing or a bad thing in a cookie , because you do eat them after all.

4. **发言者 3**（回复第 1 条）：I love these penguins\! So adorable\! Makes my mouth water. I wanna eat those penguins\! :joy:

5. **发言者 4**（回复第 1 条）：Awesome\!

6. **发言者 5**（回复第 1 条）：Gingerbread penguins\! LOVE IT\!

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Best way to rig two tentacles?  
     
   What’s the best way to rig two tentacles that need to move TOGETHER, but one of them needs to move separately at the same time?  
     
   I used Auto Rig Pro, spline IK \(advanced\), took c\_spline\_inter\_\* \(those sphere-shaped blue controls\), added empties for this blue controllers, and linked these empties to the verticles of the main large tentacle, but it doesn’t work properly. The small tentacle is clipped and doesn’t move directly with the large tentacle  
     
   I also tried linking c\_spline\_master\_\* \(the small tentacle’s red controls\) to the spline\_\*.x bones from the Internal → mch\_01 rig layer, but that doesn’t work either

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Iridium SBD 9603 module missed connection with iridium network  
     
   Hello everyone,  
     
   I'm using a Iridium 9603 modem by Rockblock trying to contact the iridium network to send a message, i know the modem is correctly communicating with the network since I get data from the network and in particoular, when i try to send a message mosdt of the case i got as response \(MO status\) the code 38, which according to the manual, means that the Iridium network is busy and i have to retry later after a time the Iridium network assign.  
     
   I wait the time, then i send the message and i get 38 and a waiting time again. Some time i got a code 0 which means the message was succesfully delivered but apparently there is no logic behind this behaviour, has anyone experienced something similar?

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：HTML export breaks stuff  
     
   Godot Version  
   4.7.2 stable   
     
   Question  
   I'm trying to get my game running on HTML to publish it to \[链接隐去\]  
     
   However, that HTML exporting seems to break a bit more than I was aware of at first:  
     
   Dropping items just doesnt work anymore. When an item is dropped, it creates a new scene. The exact code is shown below, but it basically just loads a packed scene, instantiates it, applies some extra data to it \(thats what fill\(\) does\) and adds the child.  
     
   Where is the problem here?  
     
   Code:  
     
   func drop\_item\(item: Dictionary, pos: Vector2, v: Vector2\):  
     
   var i = load\(“\[链接隐去\]  
     
   i.position = pos  
     
   i.linear\_velocity = Vector2\(v.x, v.y-300\)  
     
   i.fill\(item\)  
     
   call\_deferred\(“add\_child”, i\)  
     
   Thank you for helping out\!

2. **发言者 2**（回复第 1 条）：What exactly does “drop an item” mean for your case?  
     
   Do you drag and drop a file?  
     
   Do you click on something then click somewhere else?  
     
   Do you drop an inventory item?  
     
   From so little information there’s no way for us to know what’s going on.

3. **发言者 1**（回复第 2 条）：fair enough, sorry.  
     
   I mean dropping an item as in throwing it out of the player’s hand/inventory.  
     
   Thats why it has to create a new scene, and apparently, something in that process breaks when I export it to HTML.

4. **发言者 2**（回复第 3 条）：Can you put a print statement inside the function to confirm that it actually gets called? It’s very possible that something goes wrong somewhere else. If you open the console, do you see any warnings / errors while the game is running?

5. **发言者 1**（回复第 4 条）：is there a way to test this without exporting the whole thing, updating the test page on itch and running from there?  
     
   would make testing a lot easier.

6. **发言者 2**（回复第 5 条）：\[图片省略\]Screenshot 2026-12-23 at 14.46.40620×300 24.7 KB  
     
   You can create an HTTP server and test your game locally.

7. **发言者 1**（回复第 1 条）：okay the whole thing got even more interesting  
     
   Everything works when testing from the editor, but an exported project breaks.  
     
   I think the problem has to be something with the creation of the item scene, maybe \[链接隐去\] becomes invalid…

8. **发言者 1**（回复第 1 条）：Thank you, I could solve it now. As it turns out, the signal that called the method got killed by itch before anything happened…

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Re: \[求助\] 如果是你/妳願意再給對方機會嗎？  
     
   老妹啊  
     
   我來平衡打擊了  
     
   首先我知道老公這樣讓妳很痛苦  
     
   但是 我依我身邊的經驗 給妳個參考  
     
   我親戚 男方三個 長期酗酒  
     
   後來大病一場後 迷途知返 變得很顧家  
     
   但 其中兩位很快就癌症下車了 另一位雖然還存在 但精氣神很差好不了  
     
   但除此之外 孩子孝順 家族親友關係非常團結融洽 所以三位的老婆至今也都過得很幸福愜  
   意  
     
   我不是要建議妳怎麼做 只是要跟妳說 人 有可能變壞 也有可能變好  
     
   做決定前審慎評估 當然啦 如果沒啥好留戀的話 離婚也不失是好選項  
     
   未來的事 誰知道呢  
   ----  
   Sent from Be某社区 on my iPhone 13

2. **发言者 2**（回复第 1 条）：等等..你的case 明明就是鬼故事吧

3. **发言者 2**（回复第 1 条）：酗酒--&gt;大病--&gt;登出，等於他老婆不是要照顧酒鬼就

4. **发言者 2**（回复第 1 条）：是照顧病人，然後過沒幾天好日子人又沒了

5. **发言者 2**（回复第 1 条）：還2/3 的機率，想到就抖

6. **发言者 3**（回复第 1 条）：壽險是個好東西

7. **发言者 4**（回复第 1 条）：重點是要等到大病，要不要把他們三個的大病年紀都寫

8. **发言者 4**（回复第 1 条）：出來供參考

9. **发言者 5**（回复第 1 条）：好傳統的想法！ 建議如果自身沒啥才能，甘於如此平

10. **发言者 5**（回复第 1 条）：淡過一生也罷，如自己能過得更舒適，離開更好。

11. **发言者 6**（回复第 1 条）：寡婦被男方家庭綁著有比較好？外人覺得有財產花很爽

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：po的肩膀和胳膊的分界处有痣  
     
   很微妙的位置  
     
   穿短袖漏不出来，从领口看肩膀也漏不出来，但是脱掉上身衣服就很明显  
     
   淦哦好色哦  
     
   给谁看呢给不了谁看  
     
   好浪费\( ・\_ゝ・\)

2. **发言者 2**：咳咳。。咳呢。。咳咳  
     
   ╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

3. **发言者 1**：右手无名指掌心指根也有很明显的痣  
     
   给谁看呢给不了谁看  
     
   感觉明显痣位好色但是好浪费\( ・\_ゝ・\)

4. **发言者 3**：肥哥看不得？\( \`д´\)  
     
   咩！  
     
   ╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

5. **发言者 4**：你发这个串时心里就有答案了吧\( \`д´\)  
     
   ╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

6. **发言者 5**：端上来吧\(　ﾟ 3ﾟ\)

7. **发言者 6**：端上来吧\(　ﾟ 3ﾟ\)

8. **发言者 7**：╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

9. **发言者 8**：图呢\|-\` \)

10. **发言者 9**：你不发图我们怎么知道涩不涩

11. **发言者 10**：╭◜◝ ͡ ◜◝ J J  
     
   \(　　　　 \`д´\) 　“咩！”  
     
   ╰◟д ◞ ͜ ◟д◞

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Тег name - \(моё понимание\)  
     
   Тег name- наименование- это информация однозначно определяющая соответствующий объект.  
     
   Наименование объекта может включать в себя следующую информацию:  
     
   ИМЯ или АДРЕС объекта, ТИП объекта.  
     
   Существует несколько форм наименований объектов:  
     
   ИМЯ - Москва  
     
   АДРЕС -14 к3  
     
   ИМЯ ТИП -Минское шоссе  
     
   АДРЕС ТИП - Боровск-Москва старая дорога  
     
   Как видно из примеров каждому типу объекта соответствует своя, исторически сложившаяся, форма наименования.  
     
   Не следует толковать тег name только как имя объекта.  
     
   Это снижает определяемость объектов - информативность карты.  
     
   Например: что означает наименование  “Беларусь”?  
     
   Здесь мы видим подмену устоявшейся формы наименования автодороги \(ИМЯ ТИП\) на форму \(ИМЯ\), при этом теряется информация о типе объекта, определяемость объекта снижается. В этом случае, правильно, было бы оставить сложившуюся форму наименования-\(ИМЯ ТИП\)- автомагистраль “Беларусь”.

2. **发言者 2**（回复第 1 条）：Вы уже второй термин пытаетесь переизобрести. Читайте вики: RU:Названия - OpenStreetMap Wiki Особенно раздел «Имя – это название и только»

3. **发言者 1**（回复第 2 条）：Если строго следовать этой догме \(зачем?\), то надо обрезать  половину названий  на уже существующей карте, а другую половину удалять. А зачем это нужно?

4. **发言者 2**（回复第 3 条）：Что входит в эти половины?

5. **发言者 1**（回复第 4 条）：Тип объекта надо обрезать

6. **发言者 1**（回复第 5 条）：А если наименование не является именем собственным то его надо удалять.

7. **发言者 2**（回复第 1 条）：Вы говорите: «надо обрезать половину названий на уже существующей карте»  
     
   Про какие существующие названия речь? Примеры

8. **发言者 1**（回复第 7 条）：Например, Парк “Долгие пруды”-здесь надо удалить  тип объекта -парк

9. **发言者 3**（回复第 8 条）：надо. удаляйте.

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：\[閒聊\] 自己的嘴巴管一下  
     
   就有時候在公共空間遇到鄰居  
      根本不認識的  
     
      剛好怎麼樣的就互相講話起來  
      即使只有幾分鐘也是很珍貴啊  
     
      結果延誤了自己正事  
      奇怪為什麼嘴巴偶爾會失控  
     
      也不算聊天  
      可能就是講一下生活環境啦  
      希望保全員再加強一些事情啦什麼的

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Merry Christmas everyone  
     
   Merry Christmas, everyone\!  
     
   I just wanted to wish everyone here a lovely Christmas and a Happy New Year. I’ve enjoyed being part of this forum, reading all the posts and conversations, and also learning some new knitting patterns along the way. I hope everyone has a good Christmas, with plenty of happiness, laughter and time to enjoy the holidays. Wishing you all good health and all the best for the year ahead.

2. **发言者 2**（回复第 1 条）：Thank you so much for the Christmas wishes\! The same to you and your family and the happiest 2027.

3. **发言者 3**（回复第 1 条）：Thank you.  Merry Christmas and a wonderful New Year to you and yours.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：点一些操作按钮时候会有震动反馈，这个怎么关掉，没找到对应关闭的设置

2. **发言者 2**：暂时没有，我稍后加下，发布后我 \[某参与者\]

3. **发言者 1**：发言者 2 好的谢谢 这个 app 真的非常棒，另外有两个小建议，点搜索按钮的时候最好能直接 focus 到搜索框，帖子下面回复按钮如果从右边移到左边会更方便点击到。总之感谢提供这么好用的客户端

4. **发言者 3**：发言者 1 我也觉得，但是底下有个回复查看快速拉动条占用了位置

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：How did xAI models fall so behind?  
     
   I don’t understand with all the computer why their models are so behind even open source ones

2. **发言者 2**（回复第 1 条）：They are working on a lot more than just LLMs.

3. **发言者 3**（回复第 1 条）：They were doing well up to Grok 4.6 but 4.7 was a dud. I’m not sure why, Musk keeps saying the next one is right around the corner though…

4. **发言者 4**（回复第 1 条）：They realized there's more money in shovels than gold.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：RIP Franki Valli  
     
   What a great singer and performer,  
     
   One of the best concerts I’ve ever been to  
     
   Oh what a night  
     
   Late December 2026

2. **发言者 2**（回复第 1 条）：Very sad, GBNF

3. **发言者 3**（回复第 1 条）：The Mayor of Muchkinland himself, what a long career.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Vpnclient and neutrinet  
     
   What app is this about, and its version: vpn client 2.4~ynh1  
     
   What YunoHost version are you running: 12.1.46 \(stable\).  
     
   What type of hardware are you using: Raspberry Pi 3, 4\+  
     
   Describe your issue  
   I am trying to set up a server at home to host some simple websites. I installed Yunohost on a raspberry pi and I got a vpn at neutrinet.b. I am now trying to get the vpn to work but I can’t get it to work. I uploaded a .cube file to the application. I don’t get any errors. But when I enable the application I get the following error.  
     
   The VPN is down \! Here are errors logged in the last few minutes  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   \[INFO\] Stopping OpenVPN client…  
     
   Share relevant logs or error messages  
   .

2. **发言者 2**（回复第 1 条）：given  
     
   \[图片省略\] 发言者 1:  
     
   \[CRIT\] IPv4 routes are misconfigured \!?  
     
   Contacting neutrinet to get more information would ihmo be the first step.  
     
   can you share your .cube information after removal of credentials ?

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：'Remove from Reviews' vs 'Mark as Mastered'  
     
   Hey everyone.  I saw that there were some prior threads or posts on this same topic, so I thought I’d share an FYI that I recently learned from the 某社区 creators.  
     
   Like a lot of others here, I was confused as to why, after I’d Removed a certain vocabulary/grammar from my Reviews, it still kept showing up again, in my Reviews.  I contacted the 某社区 creators, and they told me that I actually have to select ‘Mark as Mastered’ \(and not ‘Remove from Reviews’\).  Hopefully that will indeed fix the problem…TBD. \(though it then still begs the question of 'so what is the purpose of ‘Remove from Reviews?..why have that option at all, and if it doesn’t Remove from Reviews?’\)

2. **发言者 2**（回复第 1 条）：Remove from reviews means removing item from your current review queue, not marking it as mastered.

3. **发言者 1**（回复第 2 条）：Ah…then I wish they made that more clear and said ‘Remove from current review queue’.  Because ‘Remove from Reviews’ \(plural\) implies to me, Remove from \(All\) Reviews.

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Längste Spielzeit  
     
   Über ein Gamestar video gestoßen mit Spielzeiten.  
     
   Das brachte mich dazu mal nach zu sehen was es laut aktuellem Steam bei mir ist.  
     
   Meine top 3 nach Längster Spielzeit \(zumindest da wo ich es nachprüfen kann\)  
     
   \[图片省略\]image744×439 112 KB

2. **发言者 2**（回复第 1 条）：\[图片省略\]steam927×428 163 KB

3. **发言者 3**（回复第 1 条）：\[图片省略\]steam1414×672 89.1 KB  
     
   Aber eigentlich ist es WoW. Dafür hab ich allerdings keine Account-übergreifende Spielzeitangabe.

4. **发言者 4**（回复第 1 条）：\[图片省略\]image782×448 105 KB  
     
   Spiele die immer im Hintergrund liefen. :beanlurk:  
     
   Wobei das dann ja nicht Spielzeit ist :beanjoy:

5. **发言者 5**（回复第 1 条）：FIFA 26 Jahre am Stück :simonhahaa:

6. **发言者 2**（回复第 5 条）：\[图片省略\] 发言者 5:  
     
   FIFA 26  
     
   \[图片省略\] 发言者 5:  
     
   Jahre am Stück  
     
   Aber das ist doch erst letztes Jahr rausgekommen :simonhahaa:

7. **发言者 6**（回复第 1 条）：über 2.000 Stunden und 20% der Achievements :fuerdaswasesseinwill:  
     
   \[图片省略\]125051080×851 170 KB

8. **发言者 7**（回复第 1 条）：\[图片省略\]image1892×910 106 KB  
     
   ohne Quake wäre es sogar 3 mal Monster Hunter :simonhahaa:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird

9. **发言者 4**（回复第 8 条）：\[图片省略\] 发言者 7:  
     
   Das Spiel mit der längsten Spielzeit ist allerdings definitiv StarCraft 2, da habe ich alleine über 4000 Ranklistenspiele :beanlurk:, vllt ganz gut, dass da nicht die genaue Zeit angegeben wird  
     
   Jupp. Bei mir Total Played Games 8,188 :beanjoy: \(die Zahl ist womöglich erst ab LotV :beanlurk: \)  
     
   Ist aber auch über 16 Jahre

10. **发言者 5**（回复第 6 条）：Von FIFA 2001 bis jetzt FIFA 27, sind es 26 Jahre :ugly:

11. **发言者 8**（回复第 1 条）：Wie komme ich denn zu dieser Ansicht in Steam? :beanthinking:

<!-- samples:end -->
