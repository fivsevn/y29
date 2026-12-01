---
id: "l0-20261201040206-5500f920-870e316dc5c6"
author: "guest-031008049918472b"
createdAt: "2026-11-30T18:08:13.501Z"
replyTo: null
likes: 6
canon: "derivative"
media: []
guest: {"name":"9266一杯水"}
---

UNO Q 接 USB MIDI 键盘，走原始 MIDI 明明有信号，开 Neothesia 却起不来。查了板上的 7.0.0-g122c2c22d838，又看了软件源里的 7.0.14-arduino1+ 和 7.2.11-arduino1+：CONFIG_SND_SEQUENCER 都没启用，难怪没有 /dev/snd/seq。

能不能把 ALSA 的 sequencer 和 MIDI 支持编成模块？不用的人可以不加载。落键画面倒能稳稳跑到 60 帧，最气的是想练琴，偏偏卡在键盘这一步。
