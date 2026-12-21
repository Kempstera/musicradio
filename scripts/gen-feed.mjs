/**
 * 生成 RSS（双周刊）。
 *
 * 这个站没有数据库，也没有 CMS：一期杂志就是一个 .astro 文件。
 * 所以 feed 的条目直接从「已知的期号清单」里列出来，发布日期取该文件在 git 里
 * 第一次出现的日期——比手写一个常量可靠，也不会忘了改。
 *
 * 用法：node scripts/gen-feed.mjs   （astro build 之后跑）
 */
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE = 'https://musicradio.signupeverywhere.cc';
// 和 gen-sitemap.mjs 保持一致：尊重 MR_OUTDIR，否则预览产物里缺 feed。
const DIST = process.env.MR_OUTDIR
  ? new URL(`file://${process.env.MR_OUTDIR.replace(/\/$/, '')}/`).pathname
  : new URL('../dist/', import.meta.url).pathname;

// 一期 = 一个文件。中英各一页，算同一期的两个语言版本。
// 顺序：最新一期放最前面（feed 的第一条就是读者看到的第一条）。
//
// ⚠️ 这份清单和 src/lib/issues.ts 是同一份数据的两次写法：站点页面用的是 TS，
// 这个脚本跑在 node 里读不了带类型的模块，只能各写一遍。
// 上新一期时两处都要加 —— 漏了这里，页面能看，但 RSS 会少一条。
const ISSUES = [
  {
    zh: { title: '格纳瓦：三根弦与一对铁板，敲到天亮', path: '/magazine/issue-16/' },
    en: { title: 'Gnawa: Three Strings and a Pair of Iron Castanets, from Dusk Until Dawn', path: '/magazine/issue-16-en/' },
    vol: 'Vol. 16',
    source: 'src/pages/magazine/issue-16.astro',
    date: '2026-12-20',
  },
  {
    zh: { title: '左手烧瓶，右手总谱：「星期天作曲家」鲍罗丁', path: '/magazine/issue-15/' },
    en: { title: 'Flask in One Hand, Score in the Other: Borodin, the Sunday Composer', path: '/magazine/issue-15-en/' },
    vol: 'Vol. 15',
    source: 'src/pages/magazine/issue-15.astro',
    date: '2026-12-06',
  },
  {
    zh: { title: '煤尘、礼拜堂与三排弦：重读威尔士的「歌之国度」', path: '/magazine/issue-14/' },
    en: { title: 'Coal Dust, Chapels and Three Rows of Strings: Wales, the Land of Song', path: '/magazine/issue-14-en/' },
    vol: 'Vol. 14',
    source: 'src/pages/magazine/issue-14.astro',
    date: '2026-11-22',
  },
  {
    zh: { title: '卡勒瓦拉与 joik：两种「没有和声」的北方声音', path: '/magazine/issue-13/' },
    en: { title: 'The Kalevala and the Joik: Two Northern Sounds Without Harmony', path: '/magazine/issue-13-en/' },
    vol: 'Vol. 13',
    source: 'src/pages/magazine/issue-13.astro',
    date: '2026-11-08',
  },
  {
    zh: { title: 'son 之前：甘蔗田里的鼓与吉他', path: '/magazine/issue-12/' },
    en: { title: 'Before Buena Vista: Drums and Guitars in the Cane Fields', path: '/magazine/issue-12-en/' },
    vol: 'Vol. 12',
    source: 'src/pages/magazine/issue-12.astro',
    date: '2026-10-25',
  },
  {
    zh: { title: '津轻三味线：从乞丐的乐器到竞技场', path: '/magazine/issue-11/' },
    en: { title: 'Tsugaru Shamisen: From Beggars’ Instrument to Tournament Stage', path: '/magazine/issue-11-en/' },
    vol: 'Vol. 11',
    source: 'src/pages/magazine/issue-11.astro',
    date: '2026-10-11',
  },
  {
    zh: { title: '呼麦与长调：一个人的嗓子里有两个声部', path: '/magazine/issue-10/' },
    en: { title: 'Khoomei and the Long Song: Two Voices Inside One Throat', path: '/magazine/issue-10-en/' },
    vol: 'Vol. 10',
    source: 'src/pages/magazine/issue-10.astro',
    date: '2026-09-27',
  },
  {
    zh: { title: '加麦兰：一整个乐团就是一件乐器', path: '/magazine/issue-09/' },
    en: { title: 'Gamelan: An Entire Orchestra That Behaves Like One Instrument', path: '/magazine/issue-09-en/' },
    vol: 'Vol. 09',
    source: 'src/pages/magazine/issue-09.astro',
    date: '2026-09-13',
  },
  {
    zh: { title: '坎东贝：狂欢节上那三只鼓的暗号', path: '/magazine/issue-08/' },
    en: { title: 'Candombe: The Code Hidden in Three Drums', path: '/magazine/issue-08-en/' },
    vol: 'Vol. 08',
    source: 'src/pages/magazine/issue-08.astro',
    date: '2026-08-30',
  },
  {
    zh: { title: '不协和的国宝：保加利亚女声与「怪异的和声」', path: '/magazine/issue-07/' },
    en: { title: 'The Dissonant National Treasure: Bulgarian Voices and the Harmony That Should Not Work', path: '/magazine/issue-07-en/' },
    vol: 'Vol. 07',
    source: 'src/pages/magazine/issue-07.astro',
    date: '2026-08-16',
  },
  {
    zh: { title: '法多：一个词说不出口，就唱出来', path: '/magazine/issue-06/' },
    en: { title: 'Fado: When a Word Will Not Come Out, You Sing It', path: '/magazine/issue-06-en/' },
    vol: 'Vol. 06',
    source: 'src/pages/magazine/issue-06.astro',
    date: '2026-08-02',
  },
  {
    zh: { title: '科拉琴的 21 根弦：一个家族守着七十多代人的曲库', path: '/magazine/issue-05/' },
    en: { title: 'Twenty-One Strings: A Family That Has Kept the Same Songbook for Seventy Generations', path: '/magazine/issue-05-en/' },
    vol: 'Vol. 05',
    source: 'src/pages/magazine/issue-05.astro',
    date: '2026-07-19',
  },
  {
    zh: { title: '冬夜的独唱：sean‑nós 与「不伴奏的歌」', path: '/magazine/issue-04/' },
    en: { title: 'A Winter Night, One Voice: sean‑nós and the Song Without Accompaniment', path: '/magazine/issue-04-en/' },
    vol: 'Vol. 04',
    source: 'src/pages/magazine/issue-04.astro',
    date: '2026-07-05',
  },
  {
    zh: { title: '三个声音：格鲁吉亚复调与那首上了太空的饮酒歌', path: '/magazine/issue-03/' },
    en: { title: 'Three Voices: Georgian Polyphony and the Drinking Song That Went to Space', path: '/magazine/issue-03-en/' },
    vol: 'Vol. 03',
    source: 'src/pages/magazine/issue-03.astro',
    date: '2026-06-21',
  },
  {
    zh: { title: '亚的斯亚贝巴的五声音阶：Mulatu Astatke 与被中断的爵士年代', path: '/magazine/issue-02/' },
    en: { title: 'The Pentatonic Nights of Addis Ababa: Mulatu Astatke and an Interrupted Jazz Age', path: '/magazine/issue-02-en/' },
    vol: 'Vol. 02',
    source: 'src/pages/magazine/issue-02.astro',
    date: '2026-06-07',
  },
  {
    zh: { title: '秘鲁的隐秘回响：Susana Baca 与木箱里的黑非洲', path: '/magazine/issue-01/' },
    en: { title: "Peru's Hidden Echoes: Susana Baca and the Black Africa Inside a Wooden Box", path: '/magazine/issue-01-en/' },
    vol: 'Vol. 01',
    source: 'src/pages/magazine/issue-01.astro',
    date: '2026-05-24',
  },
];

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** RFC 822：RSS 的 pubDate 要求英文星期与月份缩写，不能用本地化的格式 */
function rfc822(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return `${DAY[dt.getUTCDay()]}, ${String(d).padStart(2, '0')} ${MON[m - 1]} ${y} 00:00:00 +0800`;
}

/**
 * 该文件在 git 里首次出现的日期 —— 只在条目没写 date 时才用。
 * 取不到就退回一个明确的常量，不静默出错。
 */
function firstCommit(file, fallback = '2026-11-10') {
  try {
    const out = execFileSync('git',
      ['log', '--diff-filter=A', '--format=%ad', '--date=short', '--', file],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const last = out.split('\n').filter(Boolean).pop();
    if (last && /^\d{4}-\d{2}-\d{2}$/.test(last)) return last;
  } catch { /* 没有 git、浅克隆、或者文件未提交 */ }
  return fallback;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const items = [];
for (const it of ISSUES) {
  // 一次排定多期时，git 首次提交日期全部相同（都是同一天发完），
  // 那就不再是「这一期的日期」。所以以 issues.ts 里声明的 date 为准，
  // git 只在条目没写 date 时兜底。
  const date = it.date ?? firstCommit(it.source, it.fallbackDate);
  for (const lang of ['zh', 'en']) {
    const v = it[lang];
    const url = SITE + v.path;
    items.push(
      '  <item>\n' +
      `    <title>${esc(`${it.vol} · ${v.title}`)}</title>\n` +
      `    <link>${url}</link>\n` +
      `    <guid isPermaLink="false">${url}#${it.vol.replace(/\s+/g, '-').toLowerCase()}</guid>\n` +
      `    <pubDate>${rfc822(date)}</pubDate>\n` +
      `    <description>${esc(v.title)}</description>\n` +
      '  </item>');
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>如聽仙樂耳暫明 · 双周刊</title>
  <link>${SITE}/</link>
  <description>每两周一期，一期一座土地的声音：历史、音乐家与可播放的电台。</description>
  <language>zh-CN</language>
  <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel>
</rss>
`;

await writeFile(join(DIST, 'feed.xml'), xml, 'utf8');
console.log(`feed.xml 已生成：${items.length} 条`);
