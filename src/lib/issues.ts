/**
 * 专栏《大洲巡礼 · 每月之声》的期号清单 —— 全站唯一一份。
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
  /** 首发日期 ISO（YYYY-MM-DD） */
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
    vol: 'Vol. 04',
    region: { zh: '爱尔兰', en: 'Ireland' },
    title: {
      zh: '冬夜的独唱：sean-nós 与那些不伴奏的歌',
      en: 'A Solo on a Winter Night: sean-nós and the Songs With No Accompaniment',
    },
    blurb: {
      zh: '1905 年，第一批爱尔兰语歌被录进蜡筒。没有和声、没有伴奏，一个人一张嘴，把谁在哪一年走了这件事唱成一段历史。',
      en: 'In 1905 the first Irish-language songs were cut into wax. No harmony, no accompaniment — one voice holding the year someone left, and why.',
    },
    href: { zh: '/magazine/issue-04/', en: '/magazine/issue-04-en/' },
    date: '2026-12-18',
    read: { zh: '阅读约 8 分钟', en: '8 min read' },
    cover: '/magazine/ireland-oireachtas-session.jpg',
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
    date: '2026-12-04',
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
    date: '2026-11-22',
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
    date: '2026-11-10',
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
