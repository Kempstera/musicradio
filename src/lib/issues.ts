/**
 * 专栏《大洲巡礼 · 半月之声》的期号清单 —— 全站唯一一份。
 *
 * 为什么要有这个文件：上新一期原本要手改四五处（首页焦点卡、旧两期的「最新一期」
 * 入口、`/magazine/` 的 301 目标、`scripts/gen-feed.mjs` 的条目），漏一处就是一条
 * 断链，而且只看代码看不出来 —— 它只在访客点下去的那一刻才暴露。
 *
 * 现在改成：加一期 = 往 ISSUES 顶端插一条。首页焦点卡取 LATEST_ISSUE，
 * 每篇正文页底部的「往期」列表由 layouts/Magazine.astro 自己排，
 * `scripts/gen-feed.mjs` 因为要跑在 node 里、读不了 TS，仍单独维护一份（见该文件注释）。
 *
 * 顺序：**新 → 旧**。第一项就是当期。日期用 ISO，页面上再由页面自己决定怎么显示。
 *
 * 第一批十三期是一次排定、一次上线的（2026-12 一次发完）。日期从最后一期
 * 2026-12-04 往前按双周倒推，全部落在周五。所以这里的 date 是「这一期的日期」，
 * 不全是「那天真的发了」——真实提交时间看 git log。
 */
export interface Issue {
  /** 期号简写，用作 key 与「Vol. 03」这类显示 */
  vol: string;
  /** 「Vol. 03 | 高加索」里竖线后面那半截：这一期去的是哪片土地 */
  region: { zh: string; en: string };
  title: { zh: string; en: string };
  /** 目录页与往期列表里那句提要，一到两句，别写成摘要 */
  blurb: { zh: string; en: string };
  /** 正文页地址。中英是两套真实 URL，不是同一页换文案 */
  href: { zh: string; en: string };
  /** 这一期的日期 ISO（YYYY-MM-DD） */
  date: string;
  read: { zh: string; en: string };
  /** 封面：目录缩略图与分享用，取自该期主图 */
  cover: string;
  /**
   * 封面取景。竖构图人像横切时必须自己指定，否则默认居中会把脸切在鼻梁下方；
   * 不传就是 center。
   */
  coverPos?: string;
}

export const ISSUES: Issue[] = [
  {
    vol: 'Vol. 13',
    region: { zh: '芬兰', en: 'Finland' },
    title: {
      zh: '卡勒瓦拉与 joik：两种「没有和声」的北方声音',
      en: 'The Kalevala and the Joik: Two Northern Sounds Without Harmony',
    },
    blurb: {
      zh: '一种是把史诗唱成四音步的老人，一种是对着一个人、一只狼或一片湖唱歌的萨米人。两种声音都没有和声，因为它们本来就不需要第二个人。',
      en: 'One is an old man singing an epic in four beats. The other is a Sámi song addressed to a person, a wolf, or a lake. Neither uses harmony, because neither ever needed a second voice.',
    },
    href: { zh: '/magazine/issue-13/', en: '/magazine/issue-13-en/' },
    date: '2026-12-04',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/finland-joik.jpg',
  },
  {
    vol: 'Vol. 12',
    region: { zh: '古巴', en: 'Cuba' },
    title: {
      zh: 'son 之前：甘蔗田里的鼓与吉他',
      en: 'Before Buena Vista: Drums and Guitars in the Cane Fields',
    },
    blurb: {
      zh: '在 Buena Vista 之前一百年，古巴东部的人已经用小吉他、两只鼓和一只陶罐，把新闻、情书和抱怨编成了歌。那种歌叫 son，后来成了这个国家的声音。',
      en: 'A century before Buena Vista, people in eastern Cuba were already turning news, love letters and complaints into songs with a small guitar, two drums and a clay jar. The style was son, and it became the country’s sound.',
    },
    href: { zh: '/magazine/issue-12/', en: '/magazine/issue-12-en/' },
    date: '2026-11-20',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/cuba-trumpet.jpg',
  },
  {
    vol: 'Vol. 11',
    region: { zh: '日本', en: 'Japan' },
    title: {
      zh: '津轻三味线：从乞丐的乐器到竞技场',
      en: 'Tsugaru Shamisen: From Beggars’ Instrument to Tournament Stage',
    },
    blurb: {
      zh: '一件被贱视的乐器，一种把旋律当鼓点打的演奏法，一群在雪国里沿门卖艺的盲人乐师。津轻三味线用一百年，从门口走到了赛场。',
      en: 'A despised instrument, a technique that treats melody as percussion, and blind musicians who played door to door in the snow country. In a century, the Tsugaru shamisen walked from the doorstep to the arena.',
    },
    href: { zh: '/magazine/issue-11/', en: '/magazine/issue-11-en/' },
    date: '2026-11-06',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/japan-tsugaru.jpg',
  },
  {
    vol: 'Vol. 10',
    region: { zh: '蒙古', en: 'Mongolia' },
    title: {
      zh: '呼麦与长调：一个人的嗓子里有两个声部',
      en: 'Khoomei and the Long Song: Two Voices Inside One Throat',
    },
    blurb: {
      zh: '一个人，一个嗓子，同时发出两个音。草原上的另一种唱法更慢——一首歌只有几行字，能唱三分钟。两种声音都指向同一件事：让声音走得更远。',
      en: 'One person, one throat, two pitches at once. The other singing of the steppe is slower still — a song of a few lines that can last three minutes. Both are about the same thing: making a sound travel.',
    },
    href: { zh: '/magazine/issue-10/', en: '/magazine/issue-10-en/' },
    date: '2026-10-23',
    read: { zh: '阅读约 8 分钟', en: '9 min read' },
    cover: '/magazine/mongolia-throat.jpg',
  },
  {
    vol: 'Vol. 09',
    region: { zh: '印度尼西亚', en: 'Indonesia' },
    title: {
      zh: '加麦兰：一整个乐团就是一件乐器',
      en: 'Gamelan: An Entire Orchestra That Behaves Like One Instrument',
    },
    blurb: {
      zh: '几十个人，没有指挥，没有独奏，却像一个人在演奏。加麦兰的秘密不在演奏者，在乐器本身——它们是按一整套音高铸出来的，换一套就合不上。',
      en: 'Dozens of players, no conductor, no soloist — and it moves like a single body. The secret of gamelan is not the musicians but the instruments: cast as one set of pitches, they cannot be mixed with another.',
    },
    href: { zh: '/magazine/issue-09/', en: '/magazine/issue-09-en/' },
    date: '2026-10-09',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/indonesia-gongs.jpg',
  },
  {
    vol: 'Vol. 08',
    region: { zh: '乌拉圭 / 阿根廷', en: 'Uruguay / Argentina' },
    title: {
      zh: '坎东贝：狂欢节上那三只鼓的暗号',
      en: 'Candombe: The Code Hidden in Three Drums',
    },
    blurb: {
      zh: '蒙得维的亚的三个街区，用三只鼓说话。最大的那只叫 piano，它的鼓点每个街区都不一样——所以鼓声既把人聚起来，也告诉别人「你是谁」。',
      en: 'Three neighbourhoods in Montevideo talk with three drums. The largest is called the piano, and each district plays it differently — so the drums gather people in and announce who they are at the same time.',
    },
    href: { zh: '/magazine/issue-08/', en: '/magazine/issue-08-en/' },
    date: '2026-09-25',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/uruguay-llamadas.jpg',
  },
  {
    vol: 'Vol. 07',
    region: { zh: '保加利亚', en: 'Bulgaria' },
    title: {
      zh: '不协和的国宝：保加利亚女声与「怪异的和声」',
      en: 'The Dissonant National Treasure: Bulgarian Voices and the Harmony That Should Not Work',
    },
    blurb: {
      zh: '一种本国人嫌「土」的唱法，被一个瑞士人录成唱片卖到西方，拿了格莱美。保加利亚女声的故事，其实是关于「谁有资格定义好听」。',
      en: 'A style its own country once dismissed as backward was recorded by a Swiss producer, sold to the West, and won a Grammy. The story of Bulgarian women’s singing is really about who gets to define what sounds good.',
    },
    href: { zh: '/magazine/issue-07/', en: '/magazine/issue-07-en/' },
    date: '2026-09-11',
    read: { zh: '阅读约 10 分钟', en: '11 min read' },
    cover: '/magazine/bulgaria-choir.jpg',
  },
  {
    vol: 'Vol. 06',
    region: { zh: '葡萄牙', en: 'Portugal' },
    title: {
      zh: '法多：一个词说不出口，就唱出来',
      en: 'Fado: When a Word Will Not Come Out, You Sing It',
    },
    blurb: {
      zh: '葡萄牙语里有一个词，任何语言都翻不出来：saudade。它说的不是想念，是「缺席本身」。法多把这件说不清的事，变成了一种可以听的形状。',
      en: 'Portuguese has a word no other language can carry: saudade. It is not missing someone — it is the shape of the absence itself. Fado turned that into something you can hear.',
    },
    href: { zh: '/magazine/issue-06/', en: '/magazine/issue-06-en/' },
    date: '2026-08-28',
    read: { zh: '阅读约 9 分钟', en: '9 min read' },
    cover: '/magazine/portugal-mariza.jpg',
  },
  {
    vol: 'Vol. 05',
    region: { zh: '马里', en: 'Mali' },
    title: {
      zh: '科拉琴的 21 根弦：一个家族守着七十多代人的曲库',
      en: 'Twenty-One Strings: A Family That Has Kept the Same Songbook for Seventy Generations',
    },
    blurb: {
      zh: '在西非，弹科拉琴的人不是「音乐人」，是史官、外交官和调解人——这个身份是世袭的。从曼丁帝国的史诗到伦敦的电子乐现场，一条线拉了七十多代人。',
      en: 'In West Africa the kora player is not a “musician” but a historian, a diplomat and a mediator — and the job is inherited. From the epic of the Mali Empire to electronic stages in London, one line runs eight centuries.',
    },
    href: { zh: '/magazine/issue-05/', en: '/magazine/issue-05-en/' },
    date: '2026-08-14',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/mali-toumani.jpg',
  },
  {
    vol: 'Vol. 04',
    region: { zh: '爱尔兰', en: 'Ireland' },
    title: {
      zh: '冬夜的独唱：sean‑nós 与「不伴奏的歌」',
      en: 'A Winter Night, One Voice: sean‑nós and the Song Without Accompaniment',
    },
    blurb: {
      zh: '爱尔兰西岸有一种唱法：不用乐器、不用和声，一个人从头唱到尾。它叫 sean‑nós——「旧的方式」。在大饥荒与语言流失之后，它成了这个岛最不肯放手的东西。',
      en: 'On Ireland’s western seaboard there is a way of singing with no instrument and no harmony — one person, start to finish. It is called sean‑nós: the old way.',
    },
    href: { zh: '/magazine/issue-04/', en: '/magazine/issue-04-en/' },
    date: '2026-07-31',
    read: { zh: '阅读约 11 分钟', en: '11 min read' },
    cover: '/magazine/ireland-emigrants-queenstown.jpg',
  },
  {
    vol: 'Vol. 03',
    region: { zh: '高加索', en: 'The Caucasus' },
    title: {
      zh: '三个声音：格鲁吉亚复调与那首上了太空的饮酒歌',
      en: 'Three Voices: Georgian Polyphony and the Drinking Song That Went to Space',
    },
    blurb: {
      zh: '1977 年，旅行者 2 号带着一首格鲁吉亚饮酒歌离开地球。三个声部、一张餐桌、一个只有三百七十万人的国家。',
      en: 'In 1977 Voyager 2 left Earth carrying a Georgian drinking song. Three voices, one table, a country of 3.7 million.',
    },
    href: { zh: '/magazine/issue-03/', en: '/magazine/issue-03-en/' },
    date: '2026-07-17',
    read: { zh: '阅读约 7 分钟', en: '7 min read' },
    cover: '/magazine/georgia-basiani.jpg',
  },
  {
    vol: 'Vol. 02',
    region: { zh: '非洲之角', en: 'The Horn of Africa' },
    title: {
      zh: '亚的斯亚贝巴的五声音阶：Mulatu Astatke 与被中断的爵士年代',
      en: 'The Pentatonic Nights of Addis Ababa: Mulatu Astatke and an Interrupted Jazz Age',
    },
    blurb: {
      zh: '在 1984 年的饥荒影像之外，埃塞俄比亚还有过一段被中断的爵士年代。Mulatu Astatke 用五个音，把拉丁节奏与比波普拧成 Ethio-jazz。',
      en: 'Beyond the images of 1984, Ethiopia had a jazz age of its own. Mulatu Astatke folded Latin rhythm and bebop into five notes and called it Ethio-jazz.',
    },
    href: { zh: '/magazine/issue-02/', en: '/magazine/issue-02-en/' },
    date: '2026-07-03',
    read: { zh: '阅读约 8 分钟', en: '8 min read' },
    cover: '/magazine/ethiopia-mulatu.jpg',
  },
  {
    vol: 'Vol. 01',
    region: { zh: '南美洲之声', en: 'Voices of South America' },
    title: {
      zh: '秘鲁的隐秘回响：Susana Baca 与木箱里的黑非洲',
      en: "Peru's Hidden Echoes: Susana Baca and the Black Africa Inside a Wooden Box",
    },
    blurb: {
      zh: '鼓被禁止之后，节奏藏进了一只木箱。从这件乐器出发，听 Susana Baca 唱出被遗忘的非裔秘鲁。',
      en: 'When the drums were taken away, the rhythm moved into a wooden box. Start there, and hear Susana Baca sing a forgotten Afro-Peruvian history.',
    },
    href: { zh: '/magazine/issue-01/', en: '/magazine/issue-01-en/' },
    date: '2026-06-19',
    read: { zh: '阅读约 7 分钟', en: '7 min read' },
    cover: '/magazine/susana-baca.jpg',
    // 竖构图人像：缩略图是横的，得把取景点抬到脸上
    coverPos: '50% 18%',
  },
];

/** 当期。首页焦点卡、`/magazine/` 目录页的「最新」标都用它，不用手写 */
export const LATEST_ISSUE = ISSUES[0];

/**
 * 按路径找这一期。正文页用它把自己从「往期」列表里排掉。
 * 中英两套 URL 都要认，否则英文页会在自己的往期列表里看到自己。
 */
export function issueByPath(pathname: string): Issue | undefined {
  const norm = pathname.endsWith('/') ? pathname : pathname + '/';
  return ISSUES.find((it) => it.href.zh === norm || it.href.en === norm);
}
