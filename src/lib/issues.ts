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
 * 日期规则（2026-12-06 修订）：以**今天这一期**为锚，往前按双周（14 天）逐期倒推。
 * 现在最新是 Vol.16 = 2026-12-20，于是 Vol.01 = 2026-05-24，全部落在周日。
 * 这里的 date 是「这一期的日期」，不全是「那天真的发了」——真实提交时间看 git log。
 * 改锚点的时候，Vol.01–13 的日期要跟着一起重排，不要只改最新那一期。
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
  /**
   * 对应国家页的 slug，用于国家页 → 这一期的反向链接。
   *
   * 可以不给：特刊从「国家」换成了「地区」（Vol.14 威尔士）。威尔士在
   * /countries/ 下没有自己的页 —— 只有英国那一页 —— 硬填 united-kingdom
   * 会让英国页的页头挂上「威尔士那一期」，说的不是同一件事。所以特刊不填，
   * 也就不生成这条反向链接。
   */
  slug?: string;
  /**
   * 国家页在「去 X 页听全部电台」这句里叫什么。不传就按 region 拼——
   * 但 region 有时不是地名（南美洲之声、非洲之角、高加索），直接拼会出来
   * 「去南美洲之声页」或者英文两个 the。这种时候在这里给真名。
   */
  pageLabel?: { zh: string; en: string };
  /**
   * 「本期收听」：两条具体录音/曲目。只写有把握的，年份只在正文已经写死时带上，
   * 免得为了「具体」而造出新的错误。
   */
  listen: { zh: string; en: string; href?: string }[];
  /**
   * 「本站可听」：这一国页面上真能点开的一个台。只写名字，链接由 slug 拼成
   * （`/countries/<slug>/#radio`），不在这里重复存 URL。
   *
   * 可以不给：特刊（Vol.14 威尔士）没有对应的国家页 —— 威尔士不是 /countries/
   * 下的一页，站内也没有 BBC Radio Cymru 这条流。硬塞一个英国台会变成假链接，
   * 所以这一类期数只留「延伸」那一行出口。
   */
  station?: { zh: string; en: string };
  /**
   * 文末「延伸」那一条外部链接。原来是一个独立小节 + 一个大按钮，
   * 2026-12-05 并入「本期收听」框的页脚：它和收听是一回事，不必单开一节。
   */
  extend?: { zh: string; en: string; href: string };
  /**
   * 文末的资料来源 / 延伸阅读。**只列真的存在、真的对得上的东西**：
   * 专著给作者+书名+年份，机构给首页链接，具体条目查不到稳定 URL 就不给 href。
   * 宁可少一条，也不写一条点开是 404 的「参考文献」。
   */
  sources: Source[];
}

/** 一条来源。href 可选：只有机构首页这类长期稳定的地址才给。 */
export interface Source {
  text: { zh: string; en: string };
  href?: string;
}

export const ISSUES: Issue[] = [
  {
    // Vol.16 摩洛哥 · 格纳瓦（最新一期）。专栏第一个北非选题 —— 从大西洋岸的商港索维拉写起，
    // 把「夜里的仪式」当作声音本身来写：七个 mluk 的次序、三根弦与一对铁板、1994 年那张唱片、
    // 1998 年之后的音乐节，以及 2019 年的 UNESCO 名录。常规期：station / slug 都给。
    vol: 'Vol. 16',
    region: { zh: '摩洛哥', en: 'Morocco' },
    title: {
      zh: '格纳瓦：三根弦与一对铁板，敲到天亮',
      en: 'Gnawa: Three Strings and a Pair of Iron Castanets, from Dusk Until Dawn',
    },
    blurb: {
      zh: '在索维拉，格纳瓦乐师用一把蒙骆驼皮的三弦琴和一对铁板，按固定的次序请出七位 mluk，把一夜走成一条路。',
      en: 'In Essaouira a Gnawa master, a camel-skin lute and a pair of iron plates invoke seven mluk in a fixed order, walking one night as a road.',
    },
    href: { zh: '/magazine/issue-16/', en: '/magazine/issue-16-en/' },
    date: '2026-12-20',
    read: { zh: '阅读约 11 分钟', en: '11 min read' },
    cover: '/magazine/morocco-gnawa-band.jpg',
    coverPos: '50% 42%',
    sources: [
      { text: { zh: '联合国教科文组织保护非物质文化遗产政府间委员会第十四届会议决定 14.COM 10.B.26（2019 年，波哥大）—— 格纳瓦列入代表作名录的申遗文本与决议', en: 'UNESCO Intergovernmental Committee, 14th session, decision 14.COM 10.B.26 (Bogotá, 2019) — the nomination and decision inscribing Gnawa' }, href: 'https://ich.unesco.org/en/decisions/14.COM/10.B.26' },
      { text: { zh: 'Chouki El Hamel，“Constructing a diasporic identity: tracing the origins of the Gnawa spiritual group in Morocco”，《Journal of African History》49 卷 2 期，2008 年，241–260 页', en: 'Chouki El Hamel, “Constructing a diasporic identity: tracing the origins of the Gnawa spiritual group in Morocco”, Journal of African History 49(2), 2008, pp. 241–260' }, href: 'https://search.worldcat.org/search?q=ti%3AConstructing%20a%20diasporic%20identity' },
      { text: { zh: 'Deborah Kapchan，“Moroccan Gnawa and Transglobal Trance”，《Expedition》46 卷 1 期，宾夕法尼亚大学考古与人类学博物馆', en: 'Deborah Kapchan, “Moroccan Gnawa and Transglobal Trance”, Expedition 46(1), Penn Museum' }, href: 'https://www.penn.museum/documents/publications/expedition/46-1/Moroccan%20Gnawa.pdf' },
      { text: { zh: '联合国教科文组织世界遗产中心 · 索维拉老城（Medina of Essaouira，编号 753）', en: 'UNESCO World Heritage Centre · Medina of Essaouira (ref. 753)' }, href: 'https://whc.unesco.org/en/list/753' },
      { text: { zh: 'Maleem Mahmoud Guinia with Pharoah Sanders，《The Trance of Seven Colors》，Axiom／Island，1994 年 —— 唱片条目与乐手名单', en: 'Maleem Mahmoud Guinia with Pharoah Sanders, The Trance of Seven Colors (Axiom/Island, 1994) — album entry and credits' }, href: 'https://search.worldcat.org/search?q=ti%3ATrance%20of%20Seven%20Colors' },
    ],
    slug: 'morocco',
    pageLabel: { zh: '摩洛哥', en: 'Morocco' },
    extend: { zh: 'Festival Gnaoua et Musiques du Monde · 索维拉音乐节官网', en: 'Festival Gnaoua et Musiques du Monde · official site', href: 'https://www.festival-gnaoua.net' },
    station: { zh: 'MFM Radio', en: 'MFM Radio' },
    listen: [
      { zh: '《The Trance of Seven Colors》全辑 — Maleem Mahmoud Guinia 与 Pharoah Sanders，1994', en: 'The Trance of Seven Colors in full — Maleem Mahmoud Guinia with Pharoah Sanders, 1994', href: 'https://www.youtube.com/results?search_query=Maleem+Mahmoud+Guinia+Pharoah+Sanders+Trance+of+Seven+Colors' },
      { zh: 'Hamid El Kasri — 2018 年 BBC Proms 与 Jacob Collier 同台', en: 'Hamid El Kasri at the BBC Proms, 2018, with Jacob Collier', href: 'https://www.youtube.com/results?search_query=Hamid+El+Kasri+Jacob+Collier+BBC+Proms' },
    ],
  },
  {
    // Vol.15 鲍罗丁（最新一期）。系列一直以「国家 / 地区」为对象，这一期把对象换成了一个人 ——
    // 但框架没换：仍旧从土地写起（涅瓦河、军医学院、彼得堡那间紧挨实验室的公寓），
    // 连作品里的「异域」也是地理给的（中亚草原、波罗维茨营地）。
    //
    // 这是常规期：station / slug 都给，文末照旧有「本站可听」；没有题献行、没有歌词块。
    vol: 'Vol. 15',
    region: { zh: '俄罗斯 · 圣彼得堡', en: 'Russia · Saint Petersburg' },
    title: {
      zh: '左手烧瓶，右手总谱：「星期天作曲家」鲍罗丁',
      en: 'Flask in One Hand, Score in the Other: Borodin, the Sunday Composer',
    },
    blurb: {
      zh: '他的本职是有机化学教授，交响曲多在假期与病中写成；高加索与中亚的旋律于他不是装饰，而是出身的一部分。',
      en: 'His post was a professorship in chemistry; the symphonies were written in holidays and convalescence, and the Caucasus and the steppe were part of his formation rather than decoration.',
    },
    href: { zh: '/magazine/issue-15/', en: '/magazine/issue-15-en/' },
    date: '2026-12-06',
    read: { zh: '阅读约 12 分钟', en: '12 min read' },
    cover: '/magazine/borodin-hero.jpg',
    coverPos: '50% 36%',
    sources: [
      { text: { zh: "Serge Dianin，《Borodin》，Robert Lord 英译，牛津大学出版社，1963 年 —— 作者是鲍罗丁实验室助手与养女之子，家里的事与实验室的事都在里面", en: "Serge Dianin, Borodin, trans. Robert Lord (Oxford University Press, 1963) — written by the son of Borodin's laboratory assistant and adopted daughter" }, href: 'https://search.worldcat.org/search?q=ti%3ABorodin%20au%3ADianin' },
      { text: { zh: "Robert William Oldani，“Borodin, Aleksandr Porfir'yevich”，《Grove Music Online》，牛津大学出版社", en: "Robert William Oldani, “Borodin, Aleksandr Porfir'yevich”, Grove Music Online (Oxford University Press)" }, href: 'https://www.oxfordmusiconline.com' },
      { text: { zh: "Vladimir Stasov，《Selected Essays on Music》，Florence Jonas 英译，Barrie & Rockliff，1968 年 —— 1867 年那篇造出「强力集团」一词的乐评收在这里", en: "Vladimir Stasov, Selected Essays on Music, trans. Florence Jonas (Barrie & Rockliff, 1968) — includes the 1867 review that coined Moguchaya Kuchka" }, href: 'https://search.worldcat.org/search?q=ti%3ASelected%20Essays%20on%20Music%20au%3AStasov' },
      { text: { zh: "Richard Taruskin，《Defining Russia Musically》，普林斯顿大学出版社，1997 年", en: "Richard Taruskin, Defining Russia Musically (Princeton University Press, 1997)" }, href: 'https://search.worldcat.org/search?q=ti%3ADefining%20Russia%20Musically' },
      { text: { zh: "A. Borodin，“Ueber einen neuen Abkömmling des Valerols”，《Berichte der deutschen chemischen Gesellschaft》，1872 年 —— 羟醛缩合的原始报告之一", en: "A. Borodin, “Ueber einen neuen Abkömmling des Valerols”, Berichte der deutschen chemischen Gesellschaft, 1872 — one of the original aldol papers" } },
      { text: { zh: "俄罗斯国家博物馆 · 列宾《鲍罗丁肖像》（1888）藏品页", en: "The State Russian Museum · Repin's portrait of Borodin (1888)" }, href: 'https://rusmuseum.ru' },
    ],
    slug: 'russia',
    pageLabel: { zh: '俄罗斯', en: 'Russia' },
    extend: { zh: "IMSLP · 鲍罗丁的总谱与分谱，全部进入公共领域", en: "IMSLP · Borodin's scores and parts, all in the public domain", href: 'https://imslp.org/wiki/Category:Borodin,_Aleksandr' },
    station: { zh: 'Radio Orfey（奥尔菲）', en: 'Radio Orfey' },
    // 2026-12-06：原稿正文末尾有一节「延伸聆听与文献索引」，其中「推荐曲目」
    // 四条并到这一栏（全站统一只留一个「本期收听」），参考文献五条并到 sources。
    // 前四条是正文提到的那四部作品，后两条是同曲异版：全剧，和另一个指挥的舞曲。
    listen: [
      { zh: '波罗维茨舞曲（《伊戈尔王》选段）— 捷杰耶夫指挥马林斯基剧院', en: 'Polovtsian Dances from Prince Igor — Gergiev and the Mariinsky', href: 'https://www.bilibili.com/video/BV1fN411g7vz' },
      { zh: '《在中亚细亚的草原上》— 交响音画，七八分钟', en: 'In the Steppes of Central Asia — a symphonic poem of seven or eight minutes', href: 'https://www.bilibili.com/video/BV1uCjRz8E9n' },
      { zh: 'D 大调第二弦乐四重奏，第三乐章〈夜曲〉— 大提琴改编版', en: 'String Quartet No. 2 in D major, III. Notturno — cello arrangement', href: 'https://www.bilibili.com/video/BV14FaSzEEZ3' },
      { zh: 'b 小调第二交响曲（「勇士」）— 康德拉申／阿姆斯特丹皇家音乐厅管弦乐团', en: 'Symphony No. 2 in B minor (“Heroic”) — Kondrashin and the Royal Concertgebouw Orchestra', href: 'https://www.bilibili.com/video/BV1u1SgBTEG1' },
      { zh: '《伊戈尔王》全剧 — 1998 年捷杰耶夫指挥马林斯基，中文字幕，两小时四十分', en: 'Prince Igor in full — Gergiev and the Mariinsky, 1998, with Chinese subtitles', href: 'https://www.bilibili.com/video/BV1fw411N7Rx' },
      { zh: '卡拉扬／柏林爱乐：波罗维茨舞曲（同场还有《天方夜谭》）', en: 'Karajan and the Berlin Philharmonic: the Polovtsian Dances', href: 'https://www.bilibili.com/video/BV1oi4y1s7Wz' },
    ],
  },
  {
    // 特刊。这一期以「地区」为题（威尔士），不是国家；版面上多了题献行、文中影片、
    // 双语歌词对照，也去掉了往期每期文末的「现在去挑一个台」。station / slug 都不给，
    // 收听框里就只剩「延伸」那一行出口。
    //
    // 2026-12-06 两期一起上线：这一期是 Vol.14（日期 2026-11-22），
    // 鲍罗丁是 Vol.15（2026-12-06）。ISSUES 顺序按「要发的先后」排，不按日期字符串排。
    vol: 'Vol. 14',
    region: { zh: '威尔士 · 特刊', en: 'Wales · Special issue' },
    title: {
      zh: '煤尘、礼拜堂与三排弦：重读威尔士的「歌之国度」',
      en: 'Coal Dust, Chapels and Three Rows of Strings: Wales, the Land of Song',
    },
    blurb: {
      zh: '一个丢掉王冠的山地小邦，把声音寄存在三处：礼拜堂的长凳、矿区的排屋，和一只十六世纪从意大利来的三排弦竖琴。',
      en: 'A hill country that lost its crown kept its voice in chapel pews, valley terraces and a triple harp.',
    },
    href: { zh: '/magazine/issue-14/', en: '/magazine/issue-14-en/' },
    date: '2026-11-22',
    read: { zh: '阅读约 15 分钟', en: '15 min read' },
    cover: '/magazine/wales-stadium.jpg',
    coverPos: '50% 45%',
    sources: [
      { text: { zh: "《威尔士人物传记辞典》（Dictionary of Welsh Biography）：Evan James、James James、Joseph Parry、John Hughes 诸条", en: "Dictionary of Welsh Biography: entries for Evan James, James James, Joseph Parry and John Hughes" }, href: 'https://biography.wales' },
      { text: { zh: "Gareth Williams，《Valleys of Song: Music and Society in Wales 1840–1914》，威尔士大学出版社，1998 年", en: "Gareth Williams, Valleys of Song: Music and Society in Wales 1840–1914 (University of Wales Press, 1998)" }, href: 'https://search.worldcat.org/search?q=ti%3AValleys%20of%20Song' },
      { text: { zh: "John Davies，《A History of Wales》，Penguin，2007 年修订版", en: "John Davies, A History of Wales (Penguin, revised edition 2007)" }, href: 'https://search.worldcat.org/search?q=ti%3AA%20History%20of%20Wales%20au%3ADavies' },
      { text: { zh: "2021 年人口普查：威尔士的威尔士语能力 —— 17.8%，538,300 人，历次普查最低", en: "Census 2021: Welsh language ability in Wales — 17.8%, 538,300 people, the lowest share recorded" }, href: 'https://www.ons.gov.uk' },
      { text: { zh: "公国球场官方数据：可容纳 73,931 人", en: "Principality Stadium official figures: capacity 73,931" }, href: 'https://www.principalitystadium.wales' },
      { text: { zh: "威尔士弦歌协会（Cymdeithas Cerdd Dant）· cerdd dant 的赛制、主干曲调与对位规则", en: "Cymdeithas Cerdd Dant · the competition form, cainc repertory and counterpoint rules of cerdd dant" }, href: 'https://cerdd-dant.org' },
    ],
    extend: { zh: "威尔士全国赛诗会 · 每年八月，一场搭在帐篷里的国家级文学比赛", en: "The National Eisteddfod · a national literature competition held under canvas each August", href: 'https://eisteddfod.wales' },
    listen: [
      { zh: '《我先祖的土地》开哨前 — 公国球场，近七万四千人无谱齐唱', en: 'Hen Wlad Fy Nhadau before kick-off — seventy-four thousand singing from memory at Principality Stadium', href: 'https://www.youtube.com/watch?v=jxF7GE4tPFQ' },
      { zh: '《一颗纯洁的心》— Dunvant 男声合唱团与 Bryn Terfel', en: 'Calon Lân — Dunvant Male Choir and Bryn Terfel', href: 'https://www.youtube.com/watch?v=NEAAdqRVJY0' },
      { zh: '《我们依然在此》— Dafydd Iwan，附英译', en: 'Yma o Hyd — Dafydd Iwan, with English translation', href: 'https://www.youtube.com/watch?v=llkwpwdk2ro' },
    ],
  },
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
    date: '2026-11-08',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/finland-joik.jpg',
    sources: [
      { text: { zh: "《卡勒瓦拉》1849 年定本（Elias Lönnrot 编）；芬兰文学协会（SKS）有全文数字版", en: "The 1849 Kalevala, compiled by Elias Lönnrot; the Finnish Literature Society (SKS) publishes the full text online" }, href: 'https://www.finlit.fi' },
      { text: { zh: "Keith Bosley 英译《The Kalevala》，Oxford World’s Classics，1989 年", en: "The Kalevala, trans. Keith Bosley (Oxford World’s Classics, 1989)" }, href: 'https://search.worldcat.org/search?q=ti%3AKalevala%20au%3ABosley' },
      { text: { zh: "Veli-Pekka Lehtola，《The Sámi People: Traditions in Transition》，2004 年", en: "Veli-Pekka Lehtola, The Sámi People: Traditions in Transition (2004)" }, href: 'https://search.worldcat.org/search?q=ti%3ASami%20People%20au%3ALehtola' },
      { text: { zh: "Mari Boine，《Gula Gula》，1989 年", en: "Mari Boine, Gula Gula (1989)" }, href: 'https://search.worldcat.org/search?q=ti%3AGula%20Gula%20au%3ABoine' },
    ],
    slug: 'finland',
    extend: { zh: "卡勒瓦拉学会 · 史诗的版本、录音与档案", en: "The Kalevala Society · versions, recordings and archives", href: 'https://kalevalaseura.fi/en' },
    station: { zh: "Yle Radio 1", en: "Yle Radio 1" },
    listen: [
      { zh: '《Gula Gula》— Mari Boine，joik 进了录音室', en: 'Gula Gula — Mari Boine, joik entering the studio' , href: 'https://www.youtube.com/results?search_query=Mari+Boine+Gula+Gula' },
      { zh: '《卡勒瓦拉》的有声朗读 — 四音步要在耳朵里跑一遍才成立', en: 'A read-aloud Kalevala — the four-beat metre only works when you hear it' , href: 'https://www.youtube.com/results?search_query=Kalevala+read+aloud' },
    ],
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
    date: '2026-10-25',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/cuba-trumpet.jpg',
    sources: [
      { text: { zh: "Ned Sublette，《Cuba and Its Music: From the First Drums to the Mambo》，2004 年", en: "Ned Sublette, Cuba and Its Music: From the First Drums to the Mambo (2004)" }, href: 'https://search.worldcat.org/search?q=ti%3ACuba%20and%20Its%20Music%20au%3ASublette' },
      { text: { zh: "Robin Moore，《Music and Revolution: Cultural Change in Socialist Cuba》，2006 年", en: "Robin Moore, Music and Revolution: Cultural Change in Socialist Cuba (2006)" }, href: 'https://search.worldcat.org/search?q=ti%3AMusic%20and%20Revolution%20au%3AMoore' },
      { text: { zh: "Buena Vista Social Club（World Circuit，1997 年）", en: "Buena Vista Social Club (World Circuit, 1997)" }, href: 'https://www.worldcircuit.co.uk/releases/buena-vista-social-club' },
    ],
    slug: 'cuba',
    extend: { zh: "Cubarte · 古巴文化门户", en: "Cubarte · Cuba’s culture portal", href: 'https://www.cubarte.cult.cu/' },
    station: { zh: "Radio Musical Nacional", en: "Radio Musical Nacional" },
    listen: [
      { zh: '《Chan Chan》— Buena Vista Social Club，1997 年', en: '“Chan Chan” — Buena Vista Social Club, 1997' , href: 'https://www.youtube.com/results?search_query=Buena+Vista+Social+Club+Chan+Chan' },
      { zh: 'Arsenio Rodríguez 1940 年代的 conjunto 录音 — 听小号与钢琴怎么分工', en: 'Arsenio Rodríguez’s 1940s conjunto recordings — how trumpets and piano divide the work' , href: 'https://www.youtube.com/results?search_query=Arsenio+Rodriguez+conjunto' },
    ],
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
    date: '2026-10-11',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/japan-tsugaru.jpg',
    sources: [
      { text: { zh: "Gerald Groemer，《The Spirit of Tsugaru: Blind Musicians, Tsugaru-jamisen, and the Folk Music of Northern Japan》，1999 年", en: "Gerald Groemer, The Spirit of Tsugaru: Blind Musicians, Tsugaru-jamisen, and the Folk Music of Northern Japan (1999)" }, href: 'https://search.worldcat.org/search?q=ti%3ASpirit%20of%20Tsugaru%20au%3AGroemer' },
      { text: { zh: "Henry Johnson，《The Shamisen: Tradition and Diversity》，2010 年", en: "Henry Johnson, The Shamisen: Tradition and Diversity (2010)" }, href: 'https://search.worldcat.org/search?q=ti%3AShamisen%20au%3AJohnson' },
      { text: { zh: "高桥竹山（1910–1998）的录音，与吉田兄弟 1990 年代末的唱片——同一件乐器的两端", en: "The recordings of Takahashi Chikuzan (1910–1998) and the Yoshida Brothers in the late 1990s — two ends of the same instrument" }, href: 'https://search.worldcat.org/search?q=ti%3ATakahashi%20Chikuzan' },
    ],
    slug: 'japan',
    extend: { zh: "青森县观光 · 津轻三味线的故乡", en: "Aomori tourism · the home of Tsugaru shamisen", href: 'https://aomori-tourism.com/' },
    station: { zh: "NHK-FM", en: "NHK-FM" },
    listen: [
      { zh: '《岩木》— 高桥竹山的代表作，津轻三味线的「作品」从这首算起', en: 'Iwaki — Takahashi Chikuzan’s signature piece' , href: 'https://www.youtube.com/results?search_query=Takahashi+Chikuzan+iwaki+tsugaru' },
      { zh: '吉田兄弟的录音 — 这门技艺在当代最容易被听见的样子', en: 'The Yoshida Brothers — the most audible contemporary version of the craft' , href: 'https://www.youtube.com/results?search_query=Yoshida+Brothers+shamisen' },
    ],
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
    date: '2026-09-27',
    read: { zh: '阅读约 8 分钟', en: '9 min read' },
    cover: '/magazine/mongolia-throat.jpg',
    sources: [
      { text: { zh: "Carole Pegg，《Mongolian Music, Dance, and Oral Narrative: Performing Diverse Identities》，2001 年", en: "Carole Pegg, Mongolian Music, Dance, and Oral Narrative: Performing Diverse Identities (2001)" }, href: 'https://search.worldcat.org/search?q=ti%3AMongolian%20Music%20au%3APegg' },
      { text: { zh: "The HU，《The Gereg》，2019 年", en: "The HU, The Gereg (2019)" }, href: 'https://search.worldcat.org/search?q=ti%3AThe%20Gereg%20au%3AThe%20HU' },
    ],
    slug: 'mongolia',
    extend: { zh: "UNESCO 名录 · 长调与马头琴都在其中", en: "UNESCO lists · both the long song and the morin khuur are on them", href: 'https://ich.unesco.org/en/lists' },
    station: { zh: "MNB 蒙古国家广播", en: "MNB, Mongolian National Broadcaster" },
    listen: [
      { zh: '《The Gereg》— The HU，呼麦压在重型吉他上', en: 'The Gereg — The HU, khoomei over heavy guitars' , href: 'https://www.youtube.com/results?search_query=The+HU+The+Gereg' },
      { zh: '蒙古国家马头琴乐团的录音 — 听马头琴替人声唱的那一段', en: 'The Mongolian State Morin Khuur Ensemble — the instrument singing in place of a voice' , href: 'https://www.youtube.com/results?search_query=morin+khuur+ensemble' },
    ],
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
    date: '2026-09-13',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/indonesia-gongs.jpg',
    sources: [
      { text: { zh: "Sumarsam，《Gamelan: Cultural Interaction and Musical Development in Central Java》，1995 年", en: "Sumarsam, Gamelan: Cultural Interaction and Musical Development in Central Java (1995)" }, href: 'https://search.worldcat.org/search?q=ti%3AGamelan%20au%3ASumarsam' },
      { text: { zh: "Benjamin Brinner，《Knowing Music, Making Music》，1995 年——几十个人如何在没有指挥的情况下对齐", en: "Benjamin Brinner, Knowing Music, Making Music (1995) — how dozens of players stay together without a conductor" }, href: 'https://search.worldcat.org/search?q=ti%3AKnowing%20Music%20au%3ABrinner' },
      { text: { zh: "Colin McPhee，《A House in Bali》，1946 年", en: "Colin McPhee, A House in Bali (1946)" }, href: 'https://search.worldcat.org/search?q=ti%3AA%20House%20in%20Bali%20au%3AMcPhee' },
    ],
    slug: 'indonesia',
    extend: { zh: "UNESCO · 加麦兰（2021 年列入）", en: "UNESCO · Gamelan, inscribed 2021", href: 'https://ich.unesco.org/en/RL/01607' },
    station: { zh: "RRI Pro 2", en: "RRI Pro 2" },
    listen: [
      { zh: '德彪西《Pagodes》— 1889 年博览会之后他写出的那类声音', en: 'Debussy, “Pagodes” — the sound he wrote after the 1889 exhibition' , href: 'https://www.youtube.com/results?search_query=Debussy+Pagodes' },
      { zh: '任何一支巴厘 gong kebyar 乐团的现场录音 — 听开头那一下突然的强弱', en: 'Any live gong kebyar recording — listen for the sudden shift in volume at the start' , href: 'https://www.youtube.com/results?search_query=gong+kebyar+gamelan' },
    ],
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
    date: '2026-08-30',
    read: { zh: '阅读约 10 分钟', en: '10 min read' },
    cover: '/magazine/uruguay-llamadas.jpg',
    sources: [
      { text: { zh: "George Reid Andrews，《Blackness in the White Nation: A History of Afro-Uruguay》，2010 年", en: "George Reid Andrews, Blackness in the White Nation: A History of Afro-Uruguay (2010)" }, href: 'https://search.worldcat.org/search?q=ti%3ABlackness%20in%20the%20White%20Nation%20au%3AAndrews' },
      { text: { zh: "乌拉圭提交的 candombe 申报文本（2009）——三个街区鼓点的差别写在这份文件里", en: "The Uruguayan nomination file for candombe (2009) — where the differences between the three districts are written down" }, href: 'https://ich.unesco.org/en/RL/candombe-and-its-socio-cultural-space-00182' },
    ],
    slug: 'uruguay',
    extend: { zh: "UNESCO · 坎东贝及其社会文化空间（2009 年列入）", en: "UNESCO · Candombe and its socio-cultural space (inscribed 2009)", href: 'https://www.unesco.org/en/node/285745' },
    pageLabel: { zh: '乌拉圭', en: 'Uruguay' },
    station: { zh: "Radio Clásica SODRE", en: "Radio Clásica SODRE" },
    // candombe 靠街、不靠唱片，没有「代表曲」可推 —— 留空数组，版式只出站内台与两行出口
    listen: [],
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
    date: '2026-08-16',
    read: { zh: '阅读约 10 分钟', en: '11 min read' },
    cover: '/magazine/bulgaria-choir.jpg',
    sources: [
      { text: { zh: "Timothy Rice，《May It Fill Your Soul: Experiencing Bulgarian Music》，1994 年", en: "Timothy Rice, May It Fill Your Soul: Experiencing Bulgarian Music (1994)" }, href: 'https://search.worldcat.org/search?q=ti%3AMay%20It%20Fill%20Your%20Soul%20au%3ATimothy%20Rice' },
      { text: { zh: "UNESCO 非物质文化遗产名录：Bistritsa Babi（2008 年列入）", en: "UNESCO Intangible Cultural Heritage list: Bistritsa Babi (inscribed 2008)" }, href: 'https://ich.unesco.org/en/lists' },
      { text: { zh: "Marcel Cellier 的录音与《Le Mystère des Voix Bulgares》，1975 / 1987 年", en: "The Marcel Cellier recordings and Le Mystère des Voix Bulgares (1975 / 1987)" }, href: 'https://search.worldcat.org/search?q=ti%3ALe%20Mystere%20des%20Voix%20Bulgares' },
    ],
    slug: 'bulgaria',
    extend: { zh: "合唱团官网 · 七十余年演出史与现任指挥", en: "The choir’s official site · sixty years of touring", href: 'https://www.themysteryofthebulgarianvoices.com/' },
    station: { zh: "BNR Hristo Botev", en: "BNR Hristo Botev" },
    listen: [
      { zh: '《Le Mystère des Voix Bulgares》第一集 — 从瑞士电台的磁带变成世界唱片', en: 'Le Mystère des Voix Bulgares, volume one — Swiss radio tapes turned into a world record' , href: 'https://www.youtube.com/results?search_query=Le+Myst%C3%A8re+des+Voix+Bulgares' },
      { zh: '《Polegnala e Pšenica》— 那种「贴着唱」的音色最清楚的一次', en: '“Polegnala e Pšenica” — the clearest case of that pressed-together timbre' , href: 'https://www.youtube.com/results?search_query=Polegnala+e+Psenica' },
    ],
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
    date: '2026-08-02',
    read: { zh: '阅读约 9 分钟', en: '9 min read' },
    cover: '/magazine/portugal-mariza.jpg',
    sources: [
      { text: { zh: "UNESCO 非物质文化遗产名录：法多（2011 年列入）", en: "UNESCO Intangible Cultural Heritage list: fado (inscribed 2011)" }, href: 'https://ich.unesco.org/en/lists' },
      { text: { zh: "Rui Vieira Nery，《Para uma História do Fado》，2004 年", en: "Rui Vieira Nery, Para uma História do Fado (2004)" }, href: 'https://search.worldcat.org/search?q=ti%3APara%20uma%20Historia%20do%20Fado%20au%3ANery' },
      { text: { zh: "Mariza，《Fado em Mim》，2001 年", en: "Mariza, Fado em Mim (2001)" }, href: 'https://search.worldcat.org/search?q=ti%3AFado%20em%20Mim%20au%3AMariza' },
    ],
    slug: 'portugal',
    extend: { zh: "里斯本法多博物馆 · 阿玛莉亚的礼服与录音档案", en: "Museu do Fado, Lisbon · Amália’s gowns and the recorded archive", href: 'https://www.museudofado.pt/' },
    station: { zh: "Rádio Amália", en: "Rádio Amália" },
    listen: [
      { zh: '《Fado em Mim》— Mariza，2001 年', en: 'Fado em Mim — Mariza, 2001' , href: 'https://www.youtube.com/results?search_query=Mariza+Fado+em+Mim' },
      { zh: '《Uma Casa Portuguesa》— Amália Rodrigues 唱红的那一首', en: '“Uma Casa Portuguesa” — the one Amália Rodrigues made famous' , href: 'https://www.youtube.com/results?search_query=Amalia+Rodrigues+Uma+Casa+Portuguesa' },
    ],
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
    date: '2026-07-19',
    read: { zh: '阅读约 9 分钟', en: '10 min read' },
    cover: '/magazine/mali-toumani.jpg',
    sources: [
      { text: { zh: "Eric Charry，《Mande Music: Traditional and Modern Music of the Maninka and Mandinka of Western Africa》，2000 年", en: "Eric Charry, Mande Music: Traditional and Modern Music of the Maninka and Mandinka of Western Africa (2000)" }, href: 'https://search.worldcat.org/search?q=ti%3AMande%20Music%20au%3ACharry' },
      { text: { zh: "《Sunjata》史诗英译（David C. Conrad 译），2004 年——科拉琴手背的就是这一部", en: "Sunjata: A West African Epic of the Mande Peoples, trans. David C. Conrad (2004) — the epic the kora players carry" }, href: 'https://search.worldcat.org/search?q=ti%3ASunjata%20au%3AConrad' },
      { text: { zh: "Toumani Diabaté，《Kaira》，1988 年——一把科拉琴，没有别的乐器", en: "Toumani Diabaté, Kaira (1988) — one kora, nothing else" }, href: 'https://search.worldcat.org/search?q=ti%3AKaira%20au%3ADiabate' },
    ],
    slug: 'mali',
    extend: { zh: "AllMusic · Toumani Diabaté 的生平与唱片目录", en: "AllMusic · Toumani Diabaté’s biography and discography", href: 'https://www.allmusic.com/artist/toumani-diabat-mn0000744075' },
    station: { zh: "Radio Woyowayanko 93.0", en: "Radio Woyowayanko 93.0" },
    listen: [
      { zh: '《Kaira》— Toumani Diabaté，1988 年', en: 'Kaira — Toumani Diabaté, 1988' , href: 'https://www.youtube.com/results?search_query=Toumani+Diabate+Kaira' },
      { zh: '《New Ancient Strings》— 他与 Ballaké Sissoko 的两把科拉琴，1999 年', en: 'New Ancient Strings — two koras with Ballaké Sissoko, 1999' , href: 'https://www.youtube.com/results?search_query=New+Ancient+Strings+Diabate+Sissoko' },
    ],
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
    date: '2026-07-05',
    read: { zh: '阅读约 11 分钟', en: '11 min read' },
    cover: '/magazine/ireland-emigrants-queenstown.jpg',
    sources: [
      { text: { zh: "爱尔兰国家图书馆 Lawrence 摄影集：Robert French 摄《Emigrants leaving, Queenstown》，约 1900–1914 年", en: "National Library of Ireland, Lawrence Collection: Robert French, “Emigrants leaving, Queenstown”, c. 1900–1914" }, href: 'https://www.nli.ie' },
      { text: { zh: "Tomás Ó Canainn，《Traditional Music in Ireland》，1978 年", en: "Tomás Ó Canainn, Traditional Music in Ireland (1978)" }, href: 'https://search.worldcat.org/search?q=ti%3ATraditional%20Music%20in%20Ireland%20au%3ACanainn' },
      { text: { zh: "Henebry 蜡筒（1905）——现存最早的一批 sean‑nós 录音", en: "The Henebry cylinders (1905) — the earliest surviving sean‑nós recordings" } },
    ],
    slug: 'ireland',
    extend: { zh: "爱尔兰传统音乐档案馆 · 数千件馆藏已数字化，可在线检索与收听", en: "Irish Traditional Music Archive · thousands of digitised items, browsable and listenable online", href: 'https://www.itma.ie/' },
    station: { zh: "RTÉ Radio 1", en: "RTÉ Radio 1" },
    listen: [
      { zh: '《An Raibh Tú ag an gCarraig?》— 最常被唱的 sean‑nós 之一', en: '“An Raibh Tú ag an gCarraig?” — one of the most sung sean‑nós pieces' , href: 'https://www.youtube.com/results?search_query=An+Raibh+T%C3%BA+ag+an+gCarraig+sean-n%C3%B3s' },
      // 这一条不挂链接：页脚的「延伸」就是 ITMA，同一块里给同一个地址两遍会显得潦草
      { zh: 'ITMA 的 1905 年 Henebry 蜡筒录音 — 现存最早的一批 sean‑nós 声音', en: 'the 1905 Henebry wax cylinders, the earliest surviving sean‑nós sound' },
    ],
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
    date: '2026-06-21',
    read: { zh: '阅读约 7 分钟', en: '7 min read' },
    cover: '/magazine/georgia-basiani.jpg',
    sources: [
      { text: { zh: "UNESCO 非物质文化遗产名录：格鲁吉亚复调演唱（2001 年列入）", en: "UNESCO Intangible Cultural Heritage list: Georgian polyphonic singing (inscribed 2001)" }, href: 'https://ich.unesco.org/en/lists' },
      { text: { zh: "旅行者号金唱片曲目表（NASA/JPL）——《Chakrulo》就在这份名单里", en: "The Voyager Golden Record playlist (NASA/JPL) — where “Chakrulo” is listed" }, href: 'https://voyager.jpl.nasa.gov' },
      { text: { zh: "Rustavi 合唱团的录音——苏联时期把格鲁吉亚复调带到国外的那一批声音", en: "The Rustavi Ensemble recordings — the voices that carried Georgian polyphony abroad in the Soviet years" } },
    ],
    slug: 'georgia',
    extend: { zh: "Rustavi 官网 · 三十余部演出影片与巡演档案", en: "Rustavi official site · 30+ performance films and tour archive", href: 'https://www.ensemblerustavi.com/' },
    pageLabel: { zh: '高加索', en: 'Caucasus' },
    station: { zh: "Radio Chveneburi（ჩვენებური）", en: "Radio Chveneburi" },
    listen: [
      { zh: '《Chakrulo》— 1957 年格鲁吉亚国家歌舞团的录音，随旅行者号飞出太阳系', en: '“Chakrulo” — the 1957 State Ensemble recording that left the solar system' , href: 'https://www.youtube.com/results?search_query=Chakrulo+Georgian+polyphony' },
      { zh: '《Tsintskaro》— Rustavi 合唱团，收在《Mirangula》里', en: '“Tsintskaro” — the Rustavi Ensemble, on Mirangula' , href: 'https://www.youtube.com/results?search_query=Tsintskaro+Rustavi' },
    ],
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
    date: '2026-06-07',
    read: { zh: '阅读约 8 分钟', en: '8 min read' },
    cover: '/magazine/ethiopia-mulatu.jpg',
    sources: [
      { text: { zh: "《Éthiopiques》系列（Buda Musique，Francis Falceto 编）——1970 年代亚的斯亚贝巴的录音，一卷一卷挖出来的", en: "The Éthiopiques series (Buda Musique, edited by Francis Falceto) — the 1970s Addis recordings, dug out one volume at a time" }, href: 'https://www.budamusique.com/fr/catalogue/index/collection/8/ethiopiques' },
      { text: { zh: "Kay Kaufman Shelemay，《A Song of Longing: An Ethiopian Journey》，1991 年", en: "Kay Kaufman Shelemay, A Song of Longing: An Ethiopian Journey (1991)" }, href: 'https://search.worldcat.org/search?q=ti%3AA%20Song%20of%20Longing%20au%3AShelemay' },
      { text: { zh: "Mulatu Astatke，《Mulatu of Ethiopia》，1972 年——他在纽约录的那一张", en: "Mulatu Astatke, Mulatu of Ethiopia (1972) — the one he cut in New York" }, href: 'https://search.worldcat.org/search?q=ti%3AMulatu%20of%20Ethiopia%20au%3AAstatke' },
    ],
    slug: 'ethiopia',
    extend: { zh: "Wikipedia · Mulatu Astatke（英文，年表与合作名单最全）", en: "Wikipedia · Mulatu Astatke (the fullest chronology and session list)", href: 'https://en.wikipedia.org/wiki/Mulatu_Astatke' },
    pageLabel: { zh: '非洲之角', en: 'Horn of Africa' },
    station: { zh: "Ethio FM 107.8", en: "Ethio FM 107.8" },
    listen: [
      { zh: '《Yegelle Tezeta》— Mulatu Astatke，后来被用在《破碎之花》里', en: '“Yegelle Tezeta” — Mulatu Astatke, later heard in Broken Flowers' , href: 'https://www.youtube.com/results?search_query=Mulatu+Astatke+Yegelle+Tezeta' },
      { zh: '《Mulatu of Ethiopia》— 他在纽约录的那张专辑', en: 'Mulatu of Ethiopia — the album he cut in New York' , href: 'https://www.youtube.com/results?search_query=Mulatu+Astatke+Mulatu+of+Ethiopia' },
    ],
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
    date: '2026-05-24',
    read: { zh: '阅读约 7 分钟', en: '10 min read' },
    cover: '/magazine/susana-baca.jpg',
    sources: [
      { text: { zh: "Heidi Feldman，《Black Rhythms of Peru: Reviving African Musical Heritage in the Black Pacific》，2006 年", en: "Heidi Feldman, Black Rhythms of Peru: Reviving African Musical Heritage in the Black Pacific (2006)" }, href: 'https://search.worldcat.org/search?q=ti%3ABlack%20Rhythms%20of%20Peru%20au%3AFeldman' },
      { text: { zh: "《Afro-Peruvian Classics: The Soul of Black Peru》，Luaka Bop，1995 年——这批歌第一次成体系地被介绍给英语听众", en: "Afro-Peruvian Classics: The Soul of Black Peru (Luaka Bop, 1995) — the first systematic introduction of this repertoire to an English-speaking audience" }, href: 'https://search.worldcat.org/search?q=Afro-Peruvian%20Classics%20Soul%20of%20Black%20Peru' },
      { text: { zh: "Nicomedes Santa Cruz 的 décima 与《Cumanana》录音——1950 年代之后，这些歌才开始被写成文字", en: "The décimas of Nicomedes Santa Cruz and the Cumanana recordings — the first attempt to put this repertoire into print" }, href: 'https://search.worldcat.org/search?q=ti%3ACumanana%20au%3ASanta%20Cruz' },
      { text: { zh: "Chabuca Granda《María Landó》——一位克里奥尔作曲家写给黑人女性的歌，后来成了这个曲库的门", en: "Chabuca Granda, “María Landó” — a criolla songwriter writing about a Black woman, and the song became the door to the whole repertoire" }, href: 'https://search.worldcat.org/search?q=ti%3AMaria%20Lando%20au%3AGranda' },
    ],
    slug: 'peru',
    extend: { zh: "Susana Baca 官方频道 · 官方 MV 与现场演出", en: "Susana Baca on YouTube · official videos and live performances", href: 'https://www.youtube.com/@susanabacaoficial' },
    pageLabel: { zh: '秘鲁', en: 'Peru' },
    station: { zh: "Radio Nacional del Perú", en: "Radio Nacional del Perú" },
    listen: [
      { zh: '《María Landó》— Susana Baca，Chabuca Granda 写的歌', en: '“María Landó” — Susana Baca singing Chabuca Granda' , href: 'https://www.youtube.com/results?search_query=Susana+Baca+Mar%C3%ADa+Land%C3%B3' },
      { zh: '《Lamento Negro》— 她的第一张专辑，1980 年代在利马录', en: 'Lamento Negro — her first album, cut in Lima in the 1980s' , href: 'https://www.youtube.com/results?search_query=Susana+Baca+Lamento+Negro' },
    ],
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
