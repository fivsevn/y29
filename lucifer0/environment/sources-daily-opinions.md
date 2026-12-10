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

<!-- intake-request:intake-9e3bad5830364f60aa6ce187ed467a60 -->
<!-- samples:start -->

采集时间：2026-12-11 01:12:44（北京时间）

### 讨论 1

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Modeling a women's cosplay headgear 3D jewelry tutorial  
     
   In this tutorial I model a women’s headgear more oriented to cosplay in size and materials and I show how to export it to STL for 3D printing and check the real life size.  
     
       
       \[图片省略\]  
       
     
   Title image  
     
   \[图片省略\]TITLE-HEADGEAR-DESSINS3840×2160 677 KB

### 讨论 2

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

### 讨论 3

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

### 讨论 4

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：刚实测成功，\`.cv\` 域名注册商 \`ola.cv\` 放了个首年立减 $10 的优惠码，正常 7 位以上的标准域名原价就是 $10，用码直接 \*\*$0.00\*\* 拿下。全程只需要一个邮箱，不绑卡、不实名，支持改 NS 托管到 Cloudflare，拿来挂 Workers、Pages 或者做个个人简历站、临时反代很合适。  
     
   优惠码随时可能失效，有需要的趁早下手。  
     
   \*\*一、 基本信息\*\*  
     
   - \*\*注册地址\*\*：\[链接隐去\]  
   - \*\*优惠码\*\*：\`HAXIN26\`  
   - \*\*价格\*\*：原价 $10/年，用码后 $0.00（仅限首年，续费 $10/年）  
   - \*\*硬性要求\*\*：\*\*域名长度必须 ≥ 7 位\*\*（6 位及以下算溢价域名，价格几十到上千刀不等，用券也不免费）  
     
   \*\*二、 薅羊毛步骤\*\*  
     
   1. 打开 \`ola.cv\`，输入你想注册的前缀（确保 7 位或以上），搜索确认标价是 \*\*$10.00\*\*。  
   2. 加入购物车并填完基础信息，到确认支付（Confirm Payment）这一步，在 \`Promotion code\` 栏填入 \`HAXIN26\` 并点击应用，看到 Total 变成 \*\*$0.00\*\* 后直接点右下角继续提交即可（不用管上面的 \`\+ New Card\`，不用填卡）：  
     
   \[图片省略\]  
     
   3. 刚注册完不会秒开，大概要等 \*\*2 到 5 个小时\*\*激活。  
   4. 激活后去 Cloudflare 添加站点（选 Free 免费计划就行），复制分配的两条 NS 记录，回 \`ola.cv\` 后台把 Nameservers 改过去，等 DNS 生效即可。  
     
   \*\*三、 几个注意事项（防踩坑）\*\*  
     
   1. \*\*改 NS 前先关 DNSSEC\*\*：在 \`ola.cv\` 后台改 NS 之前，务必检查并关闭 DNSSEC，不然 Cloudflare 那边会一直卡 Pending 状态。  
   2. \*\*记得关自动续费\*\*：虽然没绑卡，但建议顺手在后台把 Auto-renew 关了，省得明年扯皮，这玩意当个年抛工具域就行，别做主力站。  
   3. \*\*不支持国内备案\*\*：后缀是佛得角国别域（刚好撞简历 CV 的缩写，官方还有个 \`hello.cv\` 可以一键生成个人主页），国内服务器 80/443 端口用不了，老老实实套 CF 或者放海外机用。  
     
   码目前实测还活着，撸到的老哥可以评论区报个到。

### 讨论 5

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：在写故事。会有人想要来玩决定我最低写多少的挑战吗\(　ﾟ 3ﾟ\)

2. **发言者 1**：由肥哥们提出某个事物/事件/人物，视对故事里人事物的命中程度，得到  
     
   完全符合 基本符合 一般符合 少量符合 完全不符合  
     
   分别对应4 3 2 1 0.5的倍率  
     
   基础数字在1到200，由r点获取。乘以倍率后得到需要更新的最低字数。  
     
   初步设想是这样，肥哥们觉得怎么样\|∀ﾟ  
     
   因为在写很多所以也许什么都可以猜一猜。说不定就中了呢\(=ﾟωﾟ\)=

3. **发言者 1**：反正是三百人岛，应该不会有很多的催更吧。对吧\( ﾟ∀。\)

4. **发言者 2**：刚才刷到个推销雪山跟团旅游的直播  
     
   那我猜一个雪山。ﾟ∀ﾟ\)σ123\[1,200\]

5. **发言者 3**：全部角色为传统生物学意义上的人类  
     
   52\[1,200\]

6. **发言者 4**：主角不断变强118\[1,200\]

7. **发言者 5**：架空背景121\[1,200\]

8. **发言者 1**（回复第 4 条）：\[引用第 4 条\]  
     
   雪山这个场地还真有\( ﾟ∀。\)

9. **发言者 1**（回复第 5 条）：\[引用第 5 条\]  
     
   本来想说有非人角色所以不符合，但是想想如果视角放到单一的一篇故事，那确实是有符合条件的故事的

10. **发言者 1**（回复第 6 条）：\[引用第 6 条\]  
     
   \[引用第 7 条\]  
     
   这两个也都有

11. **发言者 1**：那么综上，四条回复全都是4。也就是（123\+52\+118\+121）\*4=1656  
     
   等下才四条回复就欠了一千六吗\(\|\|\|ﾟДﾟ\)  
     
   码字去了ᕕ\( TдT\)ᕗ

### 讨论 6

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Best way to make a timeline resource  
     
   I’m writing a timed quest resource, and I’d like to define a timeline that sends events to the quest instance so it can make determinations based on its state.  
     
   I figured I’d use animations, since they have everything I need and a handy editor. But it seems you can’t edit animation resources without an animation player node, which of course I don’t need in a resource type. Is there a way to create animations without one? Or should I have like a scene where I author those timeline/animations and then save them out from there so they can be included in my quest resource? That would be annoying, I think, but I suppose it might at least be possible.  
     
   Alternatively, is there a better way you can think of to do this kind of thing?

2. **发言者 2**（引用未收录发言）：You can maintain a list of timestamped event resources and at runtime tie them together into a timeline using a tween.

### 讨论 7

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Linn ekos se vs audio origami pu 7  
     
   Hello all.  
     
   I was recently going to buy a 2nd hand linn ekos se to upgrade my Linn ittok. I ummed and aaahd too long and missed the sale. My dealer may be able to do a ex dem ekos se but also sells the audio origami pu 7. I haven’t had any kind of demo yet; but was wondering if anyone has experience of these 2 tonearms?

2. **发言者 2**（回复第 1 条）：I had a PU7 on a PT Anni and Technics SP10 and it’s a phenomenal arm.  
     
   Haven’t owned an Ekos but it’s magnitudes better than an Ittok, but given the choice of those two, I myself would probably choose a PU7 over Ekos.  
     
   Although personally I’d probably stump up a bit more and buy an Alphason HR-200 as the HR-100-MCS was the best arm I’ve had on the Anni.

3. **发言者 3**（回复第 2 条）：\[图片省略\] 发言者 2:  
     
   Haven’t owned an Ekos but it’s magnitudes better than an Ittok,  
     
   When I ran LP12/Ittok, I’ve got an early Epos for a possible upgrade.  
     
   What a mistake, several issues and I ended up going back to Ittok.  
     
   What about max your deck ? Karousel ?  
     
   If PU 7 is anywhere near the old Syrinx arms, they must be fine.

4. **发言者 2**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   What about max your deck ? Karousel ?  
     
   IMHO I don’t like anything the TT upgrades do to the sound.  
     
   I currently have a fairly original 1974 LP12 and the only thing changed is the addition of a Lingo1  
     
   Had a few LP12 that I upgraded and thought they lost most of the original fun ‘musicality’  
     
   I swap between the Anni and LP12 every few months and like what both do.

5. **发言者 4**（回复第 3 条）：\[图片省略\] 发言者 3:  
     
   I’ve got an early Epos for a possible upgrade.  
     
   What a mistake, several issues and I ended up going back to Ittok.  
     
   That’s what happens if you try to play records with a pair of speakers.

6. **发言者 3**（回复第 5 条）：:laughing:

7. **发言者 5**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   And it’s worth saying without any doubt the biggest improvement to sound you can make is replacing your existing main bearing with a Karousel, provided you have a compatible power supply. Financially, it’s a cheaper upgrade, and sonically it’s a better upgrade.  
     
   :\+1:  
     
   I definitely agree\!  
     
   :slightly\_smiling\_face:  
     
   Richard

8. **发言者 1**（回复第 7 条）：many thanks for all comments, so far. I have a karousel, tangerine k u v  and radikal 2

9. **发言者 6**（回复第 7 条）：Have you the right to disagree with the Master?  Be careful, he can take your lp12 back.

10. **发言者 6**（回复第 1 条）：Supratec ?

11. **发言者 7**（引用未收录发言）：Definitely not\!

### 讨论 8

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：First Needle Felted Critter  
     
   This is my second needle felting project and my first critter. \(My first  project was this pin.\)  
     
   I made this using a kit from Living Felt. As you can see, I added some embellishments of my own :smiling\_face:.  
     
   First off, I added detail to the face. I made mitts for hands. The tutorial said he wouldn’t stand, but I wouldn’t stand for that\! And finally, I’m a sucker for a bow tie.  
     
   \[图片省略\]image1920×2560 1.12 MB

2. **发言者 2**（回复第 1 条）：What a daper, adorable little guy\! You did a fantastic job.

3. **发言者 3**（回复第 1 条）：This raccoon is so jaunty\!

4. **发言者 1**（回复第 1 条）：Thanks 发言者 2 and 发言者 3 \! I had so much fun making him.

5. **发言者 4**（回复第 1 条）：I love him sooooo much. What a dapper little fella\!

6. **发言者 1**（回复第 5 条）：Thanks\!

7. **发言者 5**（回复第 1 条）：Love it\!\!

8. **发言者 6**（回复第 1 条）：He’s so dashing\! Like the James Bond of critters.

9. **发言者 1**（回复第 8 条）：:grinning\_face\_with\_smiling\_eyes::grin::rofl: I guess I will have to call him James\!

10. **发言者 7**（回复第 1 条）：He’s too cute\!

11. **发言者 8**（回复第 1 条）：:scissors: :yarn: :heart: :sewing\_needle: :pencil:  Congratulations\!  Your Needle Felted Critter is a Featured Project this week\!  :pencil: :sewing\_needle: :heart: :yarn: :scissors:

### 讨论 9

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：A Knitted Beaded Necklace  
     
   Hi there\!  I am knitting the Glam Girl Necklace by Shaina Bilow.  I have made this pattern several times and they turned out very nice, but I would like to make the necklace bigger for a child age 8, 9 or 10.  I am not sure how to do this.  Also, it seems I need a refresher on how this cast on will look.  The description reads:  …make a slip knot, CO1, \(1B, CO2\) repeat…. What does it look like? I cast on 1 st., then pull up a bead and knit it on then knit a stitch? Please help me with these questions.  I appreciate you all so much for the help I have received over the years.

2. **发言者 2**（回复第 1 条）：The ravelry page says it is one size and fits up to age 12 so you may not need to add any extra length but the necklace would sit a bit higher up which I think would look very nice.  
     
   It’s very pretty\!

3. **发言者 3**（引用未收录发言）：Too adorable.  
     
   Forty-two sts seems reasonable. You’ll be able to tell before you get to the center section whether you need to change that number, either add more or cast on fewer.

4. **发言者 2**（引用未收录发言）：Gosh it’s stunning\!

### 讨论 10

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Et tu .NET?

2. **发言者 2**（回复第 1 条）：The actual CVE: \[.NET Framework Remote Code Execution Vulnerability\]\(\[链接隐去\]  
     
   TL;DR: if you run a dotnet framework server either update it or shut it down. People are actively exploiting the bug.

3. **发言者 3**（回复第 2 条）：Although only legacy .NET Framework. Also weird that I get HTTP 429 errors using Firefox with your link. Partially loads before a full-page error, nice.

### 讨论 11

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Looking for pilot testers: Multiplayer AI solo/multi-user workspace. BYO harness  
     
   \[链接隐去\] Code, Codex, Antigravity IDE, and Hermes \(with Muse in experimental, and Grok Build, OpenCode, and OpenClaw plugins on the roadmap\).

### 讨论 12

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Grayscale from RPi Camera V2 after flashing latest OS image  
     
   After successfully updating, flashing the Uno-Q to the last image Debian 20261109-806, there seems the next problem:  
     
   Before flashing, the camera RPI-V2 IMX219 shows colored images \(it's correct\).  
     
   Now, it shows just black-white images.  
     
   I just use the tool "detect objects on camera" in the App Lab.  
     
   Something seems wrong in the drivers; the hardware is the same without any manipulating as before flashing.  
     
   \[图片省略\]imx219\_show just in b-w1073×775 94.7 KB  
     
   this box is normally in orange.

2. **发言者 2**（引用未收录发言）：I wonder if 发言者 1 can speak on this; if using the CLI to flash the latest image might help with your camera issue.

3. **发言者 3**（回复第 1 条）：The image version 20261109-806 发言者 1 has is the latest one.

### 讨论 13

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Backing Up Small Self-Hosted Services Without Complicating Restores  
     
   Running a handful of self-hosted web apps on a single VPS is rewarding until you actually have to test a full restore on a fresh machine. A backup strategy is only as useful as the time it takes to verify that configuration files, databases, and certificates come back cleanly.  
     
   Over time I have leaned toward keeping each service configuration minimal, documenting DNS records alongside server notes, and running periodic restore drills on a spare virtual machine. Knowing the exact recovery steps removes a lot of stress before major system upgrades.  
     
   I joined the 某社区 to learn how others manage app updates, reverse-proxy rules, and automated off-site backups smoothly. Happy to be here.

### 讨论 14

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：On the Road to G'MIC 4.2  
     
   This is the running changelog of the G’MIC software, until we reach the next major version 4.2.0  
     
   It lists all new features and changes done since version 4.1.0 \(so including all features introduced in intermediate versions 4.1.x, with x&gt;0\).  
     
   New features  
   G’MIC-Qt plug-in:  
     
   Nothing yet.  
     
   Core functionalities:  
     
   Nothing yet.  
     
   G’MIC Standard Library:  
     
   \[stdlib-412\]: New commands input\_gif and output\_gif load/save images or sequence of images from/to .gif files. This replaces the dependency to ImageMagick for this purpose.  
     
   Improvements / Modifications  
   G’MIC-Qt plug-in:  
     
   Nothing yet.  
     
   Core functionalities:  
     
   \[core-412\]: Improved typographic rendering in command text with scale-independent 2D optical kerning, automatic parallel-stem compensation, cleaner punctuation spacing, and fixes for whitespace state and background-drawing bugs.  
     
   G’MIC Standard Library:  
     
   Nothing yet.  
     
   Bug fix  
     
   \[stdlib-412\] Command colormap: Fixed “Sorting by color occurrence” mode.

2. **发言者 2**（回复第 1 条）：\(post deleted by author\)

### 讨论 15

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

### 讨论 16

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

### 讨论 17

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：平时在做某社区和某社区的桌面运营工具，发现很多做本地门店、家装、摄影和 B2B 的朋友，一上来并不是缺工具，而是根本不知道「评论区包含词 / 排除词」该怎么配——最常见的翻车就是把“多少钱”单独设成包含词，结果筛出一堆“这也太贵了多少钱啊”的吐槽评论。  
     
   为了方便大家不用装任何东西就能先测规则，顺手把平时积累的词表和几个轻量网页工具整理出来免费开放了：  
     
   1. 开源 6 大行业评论区意向词库（MIT 协议，CSV 格式）：  
   \[链接隐去\]  
   包含家装、摄影、本地生活、教育、消费品电商、B2B 六个行业的「搜索词 / 问价包含词 / 防误抓排除词 / 低打扰跟进思路」，欢迎 PR 补充其他细分行业。  
     
   2. 两个免登录、免安装的免费网页工具箱：  
   - 某社区版（意向规则预检 / 关键词规划 / 话术模板 / ROI 计算）：\[链接隐去\]  
   - 某社区版（评论意向预检 / 关键词规划 / 话术 / ROI）：\[链接隐去\]  
     
   坦诚交代背景：这两个工具箱背后是我们维护的桌面浏览器扩展「自动薯 AutoShu（v1.8.46）」和「自动抖 Auto某社区（v1.3.30）」（非官方工具，主打关键词初筛 \+ 评论意向识别 \+ 人工复核后再发私信，不走全自动暴力群发路线，新用户有 45 分钟免费体验）。  
     
   如果只用开源 CSV 和上面两个网页工具箱，完全免费无限制。欢迎 网友试用拍砖，尤其是规则预检逻辑和行业排除词还有哪些容易误判的边界，随时反馈，我继续迭代。

### 讨论 18

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：草了，我的肛门现在和老蒋一样了  
     
   最近一直隐隐约约痛，总觉得应该没啥事吧，今天洗澡用手机拍了一下，发现自己怎么有两个肛门  
     
   然后才发现其中一个是空洞，里面还有东西堵着\( ・\_ゝ・\)  
     
   用碘伏沾棉签伸出掏，用了十几根，掏了一堆脓血出来，现在什么都掏不出来了，单纯在肉上刮只能刮出普普通通的血

2. **发言者 2**：去医院啊\(\|\|\|ﾟДﾟ\)肛瘘可不是开玩笑的

3. **发言者 3**：e6s肛门受伤事件

4. **发言者 4**：肛瘘，去医院

5. **发言者 5**：吓人

6. **发言者 6**：呕呕呕

7. **发言者 1**：已经紧急挂了明天的号  
     
   \( ;\`д´; \)哎呦我草这和给自己拔牙完全不一样啊，我还以为刮的时候才会痛之后就没那么痛了  
     
   但是能感觉到脓没有了以后空洞里的肉壁开始向内合拢互相摩擦了  
     
   \( ;\`д´; \)甚至我没有动它就开始抽搐了，屁股，我的屁股

8. **发言者 1**：灵机一动，我现在用医用纱布吸饱碘伏塞进空腔里是不是就有缓冲不会那么痛了

9. **发言者 7**：\( ﾟ∀。\)真会给自己上刑啊

10. **发言者 8**（回复第 8 条）：\[引用第 8 条\]  
     
   \( ﾟ∀。\)医用纱布也是粗糙的吧

11. **发言者 9**：小刀拉屁眼了\( ﾟ∀。\)

### 讨论 19

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Pocket Junk Journal  
     
   I made this little pocket junk journal for \[某参与者\] in the Nerd Games swap. It was fun finding ephemera and photos to include.  
     
   \[图片省略\]PSX\_20261208\_231927\_17967936414051920×1517 693 KB  
     
   Interior pics:  
     
   \[图片省略\]20261124\_093327\_17967936759001920×2560 1.32 MB  
     
   \[图片省略\]20261124\_093334\_17967937090911920×2016 886 KB  
     
   \[图片省略\]20261124\_0932531920×2560 1.21 MB  
     
   \[图片省略\]20261124\_0932571920×2560 915 KB  
     
   \[图片省略\]20261124\_0933011920×2560 983 KB  
     
   \[图片省略\]20261124\_0933081920×2560 1.03 MB

2. **发言者 2**（回复第 1 条）：This is super cute. I love the colours you have chosen

3. **发言者 3**（回复第 1 条）：I love this\!  
     
   I’m currently working on my first junk journal, and I hope it’s half as nice as this one\!

4. **发言者 4**（回复第 1 条）：Oh\! Your junk journal is so charming\! I love the misty colors.

5. **发言者 5**（回复第 1 条）：Did you go to antique stores to find some of the pieces? I like how it folds out, too\!

### 讨论 20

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

### 讨论 21

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区 NYC Meetup on the 11th of December  
     
   At 7PM, we will:  
     
   &gt; \[Hudson Eats\]\(\[链接隐去\] on floor 2 of Brookfield Place at 230 Vesey St, New York, NY 10282. It’s a block west of One World Trade Center.  
     
   If you'll be there earlier or have an idea where to be later in the evening, be sure to write/comment. There's also a signal group.

2. **发言者 2**（回复第 1 条）：Exciting\! The Clinton Hall brewery nearby is pretty good as is the Sixpoint brewery \(the latter closes at 10 on Friday though\).  
   What's the best way to join the signal group?

3. **发言者 3**（回复第 1 条）：wish i could come but im busy friday

4. **发言者 4**（回复第 1 条）：Hope there'll be another one in the Spring\! Would definitely join

5. **发言者 5**（回复第 3 条）：I have an exam on Friday. Also, fun fact, PoE 2 league starts on Friday as well.

6. **发言者 6**（回复第 1 条）：Just saw this\! I can be there around 830PMish the earliest.

7. **发言者 7**（回复第 1 条）：Ah, sad to miss this, the last one was super fun\! I'll be landing in JFK at 7pm, coming from LA, I think I'll be too tired to join.

### 讨论 22

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Audio tools in the browser – 55KB pages, ffmpeg.wasm only if needed

### 讨论 23

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Service Vaultwarden non fonctionnel après installation  
     
   What app is this about, and its version: Vaulwarden 1.37.5~ynh1  
     
   What YunoHost version are you running: 12.1.43  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   J’ai installé en même temps deux vaultwarden différents. Fonctionnels.  
     
   Puis j’ai désinstallé les deux.  
     
   J’ai réinstallé vaultwarden une fois.  
     
   le service Vaultwarden ne veut pas se lancer, me faisant une erreur 502, bad gateway.  
     
   Share relevant logs or error messages  
   J’ai vu sur un autre sujet que le log du service était pertinent, je vous le joins ici : hastebin  
     
   Merci à toustes pour votre lecture.

2. **发言者 2**（回复第 1 条）：Quand tu as désinstallé, as-tu demandé à retirer également les données de l’application \(i. e. reste-t-il des dossiers /home/\[链接隐去\] et /home/\[链接隐去\] ?

3. **发言者 1**（回复第 2 条）：Hello, merci pour le retour,  
     
   Je n’ai pas cette mémoire. Cependant, le second dossier n’est pas listé. Le premier l’est. Ce qui me semble normal si j’ai tenté une installation \(dernière tentative\) à moins qu’il ne soit créé qu’après démarrage du service ?  
     
   Je peux désinstaller à nouveau et revérifier avant de réinstaller.

4. **发言者 2**（回复第 3 条）：Oui, tu peux désinstaller en vérifiant bien que tu supprimes le dossier de données.  
     
   Puis réinstaller ensuite.  
     
   Je pense \(mais ne suis pas sûr\) que vaultwarden a été réinstallé alors que le dossier de données de la précédente version n’avait pas été supprimé : il contenait toujours la base de données de la version supprimée, passée en lecture seule, ce qui empêchait la migration.

5. **发言者 1**（回复第 4 条）：Parfait, c’était bien la solution. J’avais probablement dû oublier d’effacer les données de celui-ci.  
     
   Merci \!

### 讨论 24

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Glas Reflection - different cameras  
     
   \(topic deleted by author\)

### 讨论 25

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Are those AI bots attacking 某社区 again? \[Solved\]  
     
   \[图片省略\]Screenshot 2026-12-08 152351 - Copy717×996 43 KB  
     
   Constantly getting this error message appearing again, edit: this is the worst it’s ever been, like almost every question, even just loading up the reviews, getting the message. Someone’s gotta be trying to hijack the site directly or via someone’s connection.  
     
   On this note, I wonder what systems are in place to back up users progress, or whether there is a way we can download our progress offsite and should the worst happen - everyone’s data is scrambled and we’re all back to learning what ‘Konichiwa’ means.  
     
   Update: From ボス様 某参与者:  
     
   \[图片省略\] 某参与者:  
     
   As of a few hours ago everything should be working normally.  
     
   We have narrowed the cause down to a handful of unoptimized queries that seem to have locked up server bandwidth. While it would be nice to blame it on bots, seems like this time it is squarely on us. :frowning:  
     
   Sorry about the performance drop\!

2. **发言者 2**（回复第 1 条）：I keep getting these as well. It might be those bots, but I hope it’s not.

3. **发言者 3**（回复第 1 条）：Same here on the app, was a struggle to finish my lesson and learned my daily words.  
     
   Thought it might have been an internet problem on my side but other users are affected too.

4. **发言者 4**（回复第 1 条）：Same here. I’ve been experiencing this issue with my reviews all night.  
     
   Fortunately, the “submit again” option is working for now.

5. **发言者 5**（回复第 1 条）：same here\! My reviews, learning new stuff, argh\!

6. **发言者 6**（回复第 1 条）：Same. And its quite nagging at me because i have around 100 reps to do.:expressionless\_face:

7. **发言者 1**（回复第 6 条）：fraid to say, 100 reps is nothing. Been doing 400\+ for the last 5 days… :laughing:

8. **发言者 6**（回复第 7 条）：Dude. For me 50\+ Reps is already state of emergency.

9. **发言者 7**（回复第 1 条）：Glad to know I’m not the only one experiencing this.  It’s something I do experience pretty consistently when using this service, but today it is happening sooo frequently.

10. **发言者 8**（回复第 1 条）：:frowning:  
     
   I thought it was just my stupid internet. Apparently not.

11. **发言者 1**（回复第 10 条）：All it would take would be for one connection to be compromised and whatever site the bots hop on from \(like fleas\), they wait for the right vulnerabilities and launch.  
     
   On the other hand though, it could just be that everyone is studying really hard today. Best to hear from ボス様.

### 讨论 26

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Queen's Domain?  
     
   Ein Anwärter für das GOTY - Queen’s Domain  
     
   Da muss ein Let’s Play her. Einfach toll anzusehen\!

2. **发言者 2**（回复第 1 条）：Viel Spaß beim Schauen:  
     
   \[链接隐去\]  
     
   Edit:  
     
   Direktlink zum ersten Video:

3. **发言者 3**（回复第 2 条）：Auf Colins Kanal kann man es auch schauen\!

4. **发言者 4**（回复第 1 条）：Bin auch richtig begeistert von dem Spiel

5. **发言者 5**（回复第 1 条）：Ja. Hätte das Mal in nem anderen Threads erwähnt, dass ich mir da gerne ein Let’s Play von Colin und Eddy gewünscht hätte, und das schade finde. Schaue dann zwar die beiden auf 某社区 und finde das auch gut, aber für mich persönlich ne vertane Chance.  
     
   Bringt bei mir halt schön die ganzen Erinnerungen an das Kings Field IV knallhart durchgenommen zurück.

### 讨论 27

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：目前 claude 封号严重，我收集到的信息是大家开号（主要 Claude ），  
   不是特别明确自己的环境信息，  
   网上说的对齐 ip 时区语言支付卡只是一小部分，  
   被封号也是封的不清不楚的。  
     
   所以做了环境可视化可修改的 app  
     
   ClaudeWilson 是一个 Claude/Chatgpt 安卓端环境观测与修改工具。  
   能力：  
          
   	 1.修改 SIM 国家码运营商码 SIM 国家 SIM 运营商 SIM 拜访网络 SIM 漫游状态关闭  
        2.修改它读取到的系统语言/时间/时区  
        3.修改它读取到的系统定位 GPS/wifi/蓝牙\(最好不给定位权限\)  
        4.修改它读取到机型/指纹/销售区域\(国产机也不慌\)  
        5.持久化上述人设资料，重启不变  
        6.隐藏 root/隐藏 vpn/隐藏 IPV6/隐藏开发者/隐藏高危包  
        7.网络泄露探测修复/IP 保护\(ip 送中-杀 app/跨国-杀 app/禁区-杀 app/vpn 断线-杀 app\)  
   	 8.保镖：拒绝远程下发的遥测项  
         
   使用门槛是：临时 root \(BL 锁存在\)  
   作用范围是：起号（注册登录订阅）/ 养号 / 配合 ESIM 反代日常使用  
     
   千万 fork 住项目，被 github 封过一次号\(gitlab 有备用地址在 X 群组\)，散户自己开号的盯紧本项目这个要长期维护  
     
   发不了图丢个体验地址:\[链接隐去\]  
     
   开源地址:\[链接隐去\]

### 讨论 28

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：玩了一个学期的我真的能成功度过期末月吗

2. **发言者 2**：没事，考前突击一下，如何就有充足的时间准备补考了\(\`ヮ´ \)

3. **发言者 3**：补考！

4. **发言者 4**：下回予告：补考！

5. **发言者 5**：期末月的时间还是太宽裕了  
     
   请看下集：玩了一个学期的我能安全度过期末周吗

6. **发言者 6**：把空都填满 剩下的交给老师\|∀ﾟ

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

### 讨论 31

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium

2. **发言者 2**（回复第 1 条）：While it's kinda crazy that it's illegal to have a page listing which address you can find illegal things at, the only real options for DNS providers are to either follow the law or leave the country.

3. **发言者 3**（引用未收录发言）：Yes, this will definitely stop people from accessing illegal IPTV and return them to being paying customers.

4. **发言者 4**（回复第 1 条）：Why not instead chase the real advertising dollars paying for these illegal services?

5. **发言者 5**（回复第 1 条）：Related: \[链接隐去\]

6. **发言者 6**（回复第 1 条）：Meanwhile big corporations like Anthropic, OpenAI, Google, etc. happily ignore copyright and licensing. What a farce.

7. **发言者 7**（回复第 4 条）：Because that's harder. This is not a perfect solution as people can still use another DNS or go recursive, but it works good enough for right holders to be happy with the outcome.

8. **发言者 8**（回复第 4 条）：Because that might actually solve the problem. We can't do our jobs, what would the world come to then?

9. **发言者 9**（回复第 2 条）：There is a German saying:  
     
   &gt; "Wo Unrecht zu Recht wird, wird Widerstand zur Pflicht\!"  
     
   Translated:  
     
   &gt; "When injustice becomes law, resistance becomes duty."  
     
   It's probably not a coincidence that it originated in Germany.  
     
   There are more courses of action than to comply or leave, but they do not maximize shareholder value.

10. **发言者 10**（回复第 1 条）：Why an ex-parte court order?  There's no emergency issue with DNS resolvers.  
     
   This is not just incompetence on the part of the courts.  It's the "rights holders" maliciously abusing the courts to do stupid things.

### 讨论 32

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Where Is the AI Productivity?  
     
   The main page is filled with negative titles like exploits and cryptography being cracked or people losing their jobs. LLMs are a massive productivity booster in my experience. Where are all the positive cases of productivity improving, things getting cheaper etc?

2. **发言者 2**（回复第 1 条）：Yeah, I've noticed a lot of industry news is negative about AI, whereas many of the positive experiences are on a more personal level. Here's a thread from a few weeks ago about how a lot of devs are using AI to reignite their enthusiasm for passion projects like home servers:\[链接隐去\]

3. **发言者 3**（回复第 1 条）：&gt; things getting cheaper - they aren't?&gt; productivity improving - being excited about shareholder value increasing?

4. **发言者 4**（回复第 1 条）：I saw a post from a guy on 某社区 who landed a dev-job by automating applications with Claude. Which is positive./s

5. **发言者 5**（回复第 1 条）：Nonfarm labor productivity increased 4.9% in the Q3 2026\[链接隐去\]

6. **发言者 6**（回复第 1 条）：\[链接隐去\]&gt; The productivity paradox refers to the slowdown in productivity growth in the United States in the 1970s and 1980s despite rapid development in the field of information technology \(IT\) over the same period.Phase transitions eat up a lot of energy.

7. **发言者 7**（引用未收录发言）：This is my experience, the change will be a bang in some industries.I'm not seeing a 1,000 person company improve. What I am seeing is a 5 person company competing with a 1,000 person company. The challenge is it takes time to build up the case studies to go after the larger jobs, but once they do they I think they will take over.

8. **发言者 8**（引用未收录发言）：This is a good example of something which is really, really hard to see in macroeconomic data. I suppose it would show up as reduced capital expense for buying new hardware, which underplays how cool it is that you can keep old HW going for so much longer with help from AI.

9. **发言者 8**（引用未收录发言）：Good example. I am seeing nearly all the activity of my firm proceed at the same pace it was 5\+ years ago, but at the frontier of research we have the skills to use it for big productivity gains in development.

10. **发言者 9**（回复第 1 条）：Everyone hasnt been fired or demoted yet.  Thats when the real productivity kicks in.

11. **发言者 10**（回复第 1 条）：breaklytix.site

### 讨论 33

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Car progression and growth opinions  
     
   I'm making my own car with two DC motors with 2 wheels attached to each for 4 wheels. Should I use a USB port for the USB plug?

2. **发言者 1**（回复第 1 条）：That's what AI is telling me to do.

3. **发言者 1**（引用未收录发言）：So you know the plug thingy you plug the Arduino into the computer I want my car to move forward but the computer can't move with it too. So instead of it being connected to a huge computer how about I connect it to a tiny USB port so it can travel easily.

4. **发言者 1**（回复第 3 条）：Thanks for replying by the way\!

5. **发言者 2**（回复第 2 条）：\[图片省略\] 发言者 1:  
     
   That's what AI is telling me to do.  
     
   Did you tell AI the voltage and current requirements for your two motors? Are you sure of those requirements?

6. **发言者 1**（回复第 1 条）：Just checked and tested and it works\! What I was trying to say is to plug the USB cable \(the blue one\) to the image provided below. Thanks for your help guys\!  
     
   \[图片省略\]Screenshot 2026-12-07 201603166×238 2.61 KB

7. **发言者 3**（回复第 1 条）：The name for that is "power bank". It is definitely a good choice for powering your car.

8. **发言者 4**（回复第 6 条）：Just a note. It may be wise to look into 12C batteries which will support bigger motors, although the power bank is also a convenient option.

9. **发言者 1**（回复第 1 条）：Thanks guys\!

10. **发言者 4**（回复第 9 条）：Sounds like you have a good start, keep it going\!:grin::automobile:

11. **发言者 1**（引用未收录发言）：Yea sure

### 讨论 34

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Call to verify local infrastructure for an offline blind navigation app \(Traveller\)  
     
   Hi everyone, I am planning an open, free offline navigation concept called Traveller for blind and visually impaired people, focused on reliable route and area awareness without paid lookup APIs. Because map data can be outdated or incomplete in some places, it would be great if people living in or visiting different areas could check and update core infrastructure where they are: streets, municipal and district boundaries, sidewalks, pedestrian crossings, intersections, transit stops, rest areas, and gas stations \(rather than frequently changing small shops\). Even small local updates help make offline navigation more accurate for everyone. Thank you\! Best regards, 发言者 1

### 讨论 35

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：etherpad upgrade fails  
     
   What app is this about, and its version: Etherpad \(etherpad\) von 3.3.6~ynh1 nach 3.3.22~ynh1  
     
   What YunoHost version are you running: YunoHost 12.1.43 \(stable\)  
     
   What type of hardware are you using: Virtual machine  
     
   Describe your issue  
   Yunohost tried to update Etherpad but the update fails, so yunohost tried to restore etherpad to the old version. But now the service etherpad don’t start\!  
     
   I tried it some more times,  
     
   I tried do uninstall Etherpad, restart the yunohost-Server, and install Etherpad again without success.  
     
   then i tried to uninstall Etherpad an restore an older backup, no success.  
     
   Share relevant logs or error messages  
   \[链接隐去\]

### 讨论 36

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Is this a darktable bug? colorout not using GPU  
     
   darktable at commit bca8212, Radeon Pro 580X under rusticl, every module in the stack runs on the GPU, colorout always runs on the CPU \(including in the thumbnail pipe\) preceded by an RGB-to-Lab conversion, no OpenCL errors in the log, and the display profile, soft proofing and output profile settings made no difference.

2. **发言者 2**（回复第 1 条）：sounds like a question for 发言者 4 and/or a bug report on github with logs with -d perf -d opencl?

3. **发言者 3**（回复第 1 条）：probably little CMS enabled

4. **发言者 4**（回复第 2 条）：I don’t think so. and yes logs would be helpful.

5. **发言者 1**（回复第 1 条）：is littleCMS 2 better left off?

6. **发言者 1**（回复第 1 条）：littleCMS now turned off. problem now resolved it seems.  
     
   Thanks

7. **发言者 3**（回复第 5 条）：\[图片省略\] 发言者 1:  
     
   is littleCMS 2 better left off?  
     
   As you like :slight\_smile: But that question has been asked many times and it was clear without any logs :slight\_smile:  
     
   See the manual …

8. **发言者 2**（引用未收录发言）：\[图片省略\] 某参与者:  
     
   This might be a nice little clean up in the manual if my comments are not erroneous…  
     
   I understand to little about these things to properly comment. Maybe 发言者 3 could comment on the factual correctness - if correct I would be happy to have your PR \(or an issue with specific recommendations for changes\) to improve that part of the docs :-\).

### 讨论 37

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：DEMoCap 1.12 Release  
     
   \[图片省略\]  
     
   Download DEMoCap 1.12 \(MoCap, VR\)  
     
   DEMoCap Blender Extension \(Post process, Live Connection\)  
     
   This release adds support for actor simulation. This allows to test character during MoCap preparation without using VR gear to find problems and optimize MoCap results.  
     
       
       \[图片省略\]

### 讨论 38

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Making the Leap from N3 to N2 Listening  
     
   Share your best tips and resources that helped you move from N3 to N2 listening.  
     
   よろしくお願いします

2. **发言者 2**（回复第 1 条）：Following this thread because I am struggling with this myself\! I just took the N3 and found the listening pretty easy at my current level. But I’m getting virtually every question incorrect on N2 practice audio.

3. **发言者 1**（回复第 2 条）：Haha we are the exact same.

4. **发言者 3**（回复第 1 条）：And for the test itself, TAKE NOTES. Specifically, get comfortable jotting things down while still getting information into your ears

5. **发言者 4**（引用未收录发言）：I saw this tip in the JLPT thread, and it’s actually way better than I first anticipated now that I tried it. Would definitely recommend.  
     
   I have als done this with shadowing practice that I have already done at least once in the past. At 1.4x speed it made for a nice but doable challenge\!

### 讨论 39

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Highlights im Dezember  
     
   Hier eine kleine Auswahl an Sendungen, auf die ihr euch im Dezember freuen könnt:  
     
   Livestreams  
     
   heute \(4.12\)  
   Das Kneipenquiz  
     
   in der Nacht vom 10.12 auf den 11.12  
   Game Awards  
     
   11.12  
   Nerds an Herds  
     
   16. &amp; 18.12  
   Morriton Manor Finale  
     
   VoDs  
   \[图片省略\]2026-12-04 16\_50\_02451×311 82.5 KB  
     
   Beginnend mit dem 2.12 gibt es eine neue Staffel Nerd Quiz. Jede Woche Mittwoch wird es eine neue Folge geben. Insgesamt wird die Staffel 8 Folgen haben.  
     
   \[图片省略\]2026-12-04 16\_58\_44429×294 133 KB  
     
   Ab dem 24.12 könnt ihr wöchentlich donnerstags eine neue Folge vom Kino\+ Quiz sehen. Dort wird es insgesamt 3 Folgen geben.  
     
   Außerdem wird es ein Resident Evil 5 Lets Play und Weihnachtsausgaben von Gameline, Kombin4tion, Löffel Messer Gäbel und weiteren Sendungen geben. Abgeschlossen wird das Jahr mit einem Silvesterspecial von Verflixxte Klixx\!

### 讨论 40

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：我的情况是：  
     
   我有两个 Claude 号  
     
   一个是大号，在十一月被封了，在我的 mac 和 iPhone 上同时登陆  
     
   我自己是通过 VPS\+家宽 IP 搭建的节点，对应 Claude 大号，因为纯净度比较高，从 23 年使用到上个月，没想到突然被封了  
     
   大号充值的方式是直接在 iOS APP 端里用我的美区 ID 购买的  
     
   小号的情况是十月底我用 gmail 邮箱在指纹浏览器里注册了一个全新的 Claude 账号  
     
   指纹浏览器也配置了家宽 IP（美国）  
     
   使用了一个月还在，但是会员到期了  
     
   小号的充值方式是我在 gamsgo 里找一个号商买的，当时我只给提供了 organization ID，然后就充值成功了  
     
   但是现在这个网站的商家应该是不做这个业务了，相关产品已经下架，问了他们说服务 sold out，就再也联系不上了  
     
   支付方式应该也是绑定的他们的，  
     
   想问问佬们，现在我如果想给这个账号续费的话，哪种方式比较靠谱呀？  
     
   听说支付方式切换的话，风险很高，这里除了联系之前的支付方式，还有啥别的办法吗？  
     
   还是只能等死了  
     
   \[图片省略\]  
     
   以及如果想稳定的使用 Claude 的模型的话，还有什么其他的办法实现么！  
     
   我做的项目一般需要持续喂上下文  
     
   感恩大家！

2. **发言者 2**：很遗憾并没有

3. **发言者 3**：google pay 支付？

4. **发言者 4**：\[链接隐去\]  
   可以看一下我的方案哈，稳定两个月了。

5. **发言者 5**：支付断了小号必死 kyc 在你重新续费就会跟着来 然后第二天就封号 我有个号就是这样 我说忘记往卡里充钱了

### 讨论 41

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：深夜冷知识：  
     
   新雪丽，不是新的雪丽棉，而是Thinsulate的音译\( \`\_っ´\)

2. **发言者 2**：新雪丽3M™Thinsulate™是结合了轻薄Thin和隔热Insulate的词\(　ﾟ 3ﾟ\)

3. **发言者 2**（回复第 2 条）：\[引用第 2 条\]  
     
   包含C型、M型、G型、P型、K型、U型、J型、FX型、XT-S型、R型、FR/FR-SH型、FL型、O型、B/BQ/BZ型、Z型、SM型、AU型、TAI型、HT型、TH型、MTM型、TC型等等数种不同用途与功能的分类\(　ﾟ 3ﾟ\)

### 讨论 42

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Peter Gabriel  
     
   Really enjoyed listening to Peter Gabriel on Desert Island Discs this morning. He’s been one of my favourite musicians for many years.

2. **发言者 2**（回复第 1 条）：I’m looking forward to listening to that on BBC Sounds tomorrow. He did Tracks of My Years with Vernon Kay on Radio 2 last week, which was very interesting too.  It’s available on both Sounds and BBC i-Player

3. **发言者 1**（回复第 2 条）：Thanks. I’ll have to catchup on that.

4. **发言者 3**（回复第 1 条）：Apparently I’m getting o/I for Christmas on CD so I’m not to buy it or stream it in the meantime\!  
     
   It’s hard to believe he’s 76.  I’m hoping that there will be a tour as there was for I/o.

### 讨论 43

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：carseat cover  
     
   I am making a carseat cover, and looking at the instructions, I am feeling a little overwhelmed by the fact that near the end, I am supposed to pick up over 300 stitches on the sides. I am only just beginning this project, but I was wondering, could I just do 4 stitches of ribbing on each side instead of picking up all those stitches at the end? Would the result be the same? Here is an excerpt from the pattern, it is Ravelry: Little Mouse Carseat Poncho pattern by Weiyan Huang  
     
   With RS facing, pick 306 sts on each side of the border, work 2x2 rib stitch for 10 rows. Bind off.

2. **发言者 2**（引用未收录发言）：You can do that, make the car seat cover in one piece. I don’t see that there would be any shaping at the shoulders so you can knit up the front, make the hood opening and continue down the back. Use the directions for the size of the opening for the head.  
     
   I’ve had the Azel pullove on my favorites list for too long. It’s an adorable and useful top.

3. **发言者 1**（回复第 2 条）：I made several of the Azel pullover, including one for myself, but it just looked to "boxy’ on me, so I gave it to my mother-in-law. Thanks for the advice on making the carseat cover- I was getting a little ahead of myself, but it is good to know what to do when I get there. :slight\_smile:

4. **发言者 2**（回复第 3 条）：Please post a photo when you finish. This is such a good idea for children in car seats.

### 讨论 44

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Dynamicland at Eyeo \(2018\)

2. **发言者 2**（回复第 1 条）：Wish I could visit Dynamicland.

### 讨论 45

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：某社区: Is "automating science via AI" just code for curing aging?  
     
   Could it be that some AI startups describe their goal as automating science because they want to be taken seriously and avoid being judged for what really motivates their founders: a personal desire to postpone their own deaths for as long as possible?

2. **发言者 1**（引用未收录发言）：What's wrong with wanting to live as long as possible by curing aging? Why isn't that pro human?

3. **发言者 2**（回复第 1 条）：I think "curing aging" is a much more appealing goal for the general public than "automating science", so I'm not sure if that would be such a great idea... but of course, that doesn't mean at least some of them are doing it anyway.

4. **发言者 2**（回复第 2 条）：I think "wanting to live as long as possible by curing aging" is pro human indeed. But "automating the role of mothers, friends, parents, children, co-workers, biological life on earth, etc." sounds a lot less human to me, not at all the same thing.

5. **发言者 3**（回复第 2 条）：It's good that humans have a limited lifespan. The alternative is foreverdictators.

6. **发言者 4**（回复第 4 条）：Yes, there is a line of thought that we should cease being human. What the purpose of this is is not an answered question.

7. **发言者 5**（回复第 6 条）：idk isn't long-life WITHIN human life-form NOT 'ceasing to being a human' ?I mean, "we should cease being human" are from... those wackos who want to "upload yourself to the machine and put your brain into blender" kinda people\(those ppl don't get that they're the ones experiencing death, not "new life"\)

8. **发言者 6**（回复第 2 条）：Curing aging is basically saying that aging is a disease. That already sounds problematic to me.

9. **发言者 7**（回复第 6 条）：It's the techno form of being raptured from the frailties of life. I wonder how many of these transhumanists have a Judea-Christian background. The ASI is digital Jesus about to return.

### 讨论 46

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：10 Cubes - Duck  
     
   Sketchy ducko\!  
     
   \[图片省略\]10cubes\_duck1080×1080 732 KB  
     
   All the cubes are still cubes, only uniformly scaled and rotated \(was a fun restriction\)

2. **发言者 2**（回复第 1 条）：Very cool\! I like the combination of styles.  
     
   Good work\!

### 讨论 47

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Question about SRS  
     
   Hi All  
     
   I am new here, just discovered this after a year on WaniKani. It’s great. I am using the iPhone App. My question is when I get an answer wrong it highlights it in red. Then I click to reveal the correct answer. Then, if I type over my original answer with the correct answer and press send, is the database recording that as me getting it right rather than wrong? The reason I am confused is because I see \(from example\) “Seasoned 1” going to “Seasoned 2” in the top right corner and turning green. To make sure the database records my answer as wrong do I instead need to carry on without putting in the correct answer and then come back to review it as part of the “wrap up pending” instead?  
     
   Thank you\!

2. **发言者 1**（回复第 1 条）：Thank you\!

### 讨论 48

近七天主帖与公开首批回复中的短节选，省略了部分发言。已自动去除明显标识；未做逐条语义转述。

1. **发言者 1**：Harry Potter - Die neue HBO Serie \[Spoilertalk\]  
     
   Viel Spaß beim fröhlichen Austausch über die neue Harry Potter Serie.  
     
   Bitte alle Diskussionen rund um J.K. Rowling in den entsprechenden Thread verlegen, hier soll es rein um die Serie gehen :black\_heart:  
     
   Dies ist ein Spoiler-Talk-Thread. Also wenn ihr Spoiler zu aktuellen Folgen vermeiden wollt, dann bitte nicht in aktuelle Diskussionen reinschauen.  
     
       
       \[图片省略\]  
       J.K. Rowling und ihre Aussagen Sonstiges  
       
     
       
       Hogwarts Legacy ist ein in Entwicklung befindendes Open-World Action RPG, dass laut Warner Bros Games in den Weihnachtsferien 2022 erscheinen soll.   
   Bereits jetzt gibt es, wie auch schon bei sonstigen Harry Potter Produkten, eine Debatte ob das Spiel boykottiert werden sollte, von Spielern aber auch einflussreichen Streamern und Unternehmen.   
   Ursprung dessen ist die Einstellung und öffentliche Äußerungen der Harry-Potter Autorin J. K. Rowling in den letzten 2 Jahren   
   Hier gibt es einen Überblick…

2. **发言者 2**（回复第 1 条）：Interessant wie doch vieles fast 1:1 gleich aussieht wie in den Filmen. Anderes aber auch dann doch abgeändert. Ich glaub das ist ein guter Kompromiss.  
     
   Schaut aber wie erwartet schon gut aus.

3. **发言者 3**（回复第 2 条）：Sieht schon ok aus.  
     
   Der Anfang bei den Dursleys scheint aber noch mehr als der Filmen in Richtung Misshandlung zu gehen. Festhalten zum prügeln und eine Wutrede mit der Scherenspitze auf einen gerichtet…

4. **发言者 4**（回复第 2 条）：Oh mein Gott mir gefällt alles\! Ich glaub ich werd wieder zum Kind. :cat\_wow: :beanfeels:

5. **发言者 5**（回复第 2 条）：Sieht schon verdammt gut aus

6. **发言者 6**（回复第 1 条）：Rare HBO L

7. **发言者 7**（回复第 2 条）：Millennial Karen Petunia stört mich schon. Soll das in der jetzigen Zeit spielen oder wieder 90er?

8. **发言者 8**（回复第 7 条）：denke mal wieder 90er. sieht man bei ~0:39 nicht nen walkman unten rechts?

9. **发言者 3**（回复第 8 条）：Ja, das dachte ich auch. Sieht wie ein Walkman aus. Auch wenn ich irgendwie keine Kopfhörerkabel erkennen kann.  
     
   \[图片省略\]IMG\_99402556×1179 218 KB

10. **发言者 9**（回复第 1 条）：Fühl ich so gar nicht.  
     
   Da fehlt jegliche „Magie“

11. **发言者 10**（回复第 10 条）：\[图片省略\] 发言者 9:  
     
   Da fehlt jegliche „Magie“  
     
   Mir gefällt der Look auch nicht muss ich sagen. Irgendwie kühl, oder doch typisch Serie? Weiss nicht wie ich es beschreiben soll.

<!-- samples:end -->

