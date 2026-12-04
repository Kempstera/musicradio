// 多语言（8 种）配置：站点 UI 文案 + 每种语言对应的「家喻户晓的音乐名言/诗句」作为 slogan
import type { ContinentId, SubregionId } from './country';

export type Lang = 'zh-CN' | 'zh-TW' | 'en' | 'cy' | 'fr' | 'de' | 'it' | 'es';

export interface LangMeta {
  id: Lang;
  /** 语言自名（显示在切换器中） */
  label: string;
  /** 语言对应英文名（辅助） */
  en: string;
}

// 顺序即切换器里的展示顺序：默认语言（英语）置顶，Cymraeg 紧随其后便于找到
export const LANGS: LangMeta[] = [
  { id: 'en', label: 'English', en: 'English' },
  { id: 'cy', label: 'Cymraeg', en: 'Welsh' },
  { id: 'zh-CN', label: '简体中文', en: 'Simplified Chinese' },
  { id: 'zh-TW', label: '繁體中文', en: 'Traditional Chinese' },
  { id: 'fr', label: 'Français', en: 'French' },
  { id: 'de', label: 'Deutsch', en: 'German' },
  { id: 'it', label: 'Italiano', en: 'Italian' },
  { id: 'es', label: 'Español', en: 'Spanish' },
];

export interface Translation {
  slogan: string;
  sloganAttr: string;
  subtitle: string;
  heroDesc: string;
  start: string;
  guestbookBtn: string;
  exploreKicker: string;
  searchPlaceholder: string;
  noResults: string;
  exploreTitle: string;
  exploreCount: string;
  continentsTitle: string;
  navHome: string;
  navExplore: string;
  navGuestbook: string;
  navMagazine: string;
  footerAbout: string;
  footerAboutLine: string;
  footerExplore: string;
  footerBrowse: string;
  footerIndex: string;
  footerHome: string;
  footerRadioNote: string;
  footerIncluded: string;
  footerStats: string;
  footerStats2: string;
  /** 「全部洲」—— 单洲模式下的复位入口 */
  allRegions: string;
  regionUnit: string;
  subregionUnit: string;
  subdivisionUnit: string;
  /** 数量为 1 时的单数形（中文等没有单复数的语言可以不写） */
  subdivisionUnitOne?: string;
  listenRadio: string;
  // 国家详情页
  histSection: string;
  musicSection: string;
  musiciansSection: string;
  radiosSection: string;
  radioIntroKicker: string;
  radioNoStreamNote: string;
  radioNoStreamTag: string;
  capitalLabel: string;
  wikiTitle: string;
  radioEmptyFallback: string;
  radioPlaying: string;
  radioVisitSite: string;
  radioPlay: string;
  radioPause: string;
  radioShowMore: string;
  radioShowAll: string;
  // 播放器状态与 HTTP 流标签
  httpTagHint: string;
  /** 国内网络受限（海外可播）标签与说明 */
  streamLimitedTag: string;
  streamLimitedHint: string;
  /** 实测死链标签与说明 */
  streamDeadTag: string;
  streamDeadHint: string;
  /** 某国全部电台均难以直连时的说明 */
  radioAllBlocked: string;
  streamConnecting: string;
  streamLost: string;
  streamLostHint: string;
  streamRetry: string;
  /** 跨站矩阵：更多站点（页眉/页脚的折叠菜单） */
  moreSites: string;
  siteAmbient: string;
  siteEthnic: string;
  siteClassic: string;
  // 登录 / 注册
  authLoginRegister: string;
  authLogout: string;
  authClose: string;
  authWelcome: string;
  authSubtitle: string;
  authLogin: string;
  authRegister: string;
  authUsername: string;
  authUsernamePlaceholder: string;
  authEmail: string;
  authPassword: string;
  authPasswordPlaceholder: string;
  authBusy: string;
  authRegisterSuccess: string;
  authLoginSuccess: string;
  authErrorFallback: string;
  // 留言板
  boardLabel: string;
  boardPageDesc: string;
  langHint: string;
  boardPlaceholder: string;
  boardPublishing: string;
  boardPublish: string;
  boardLoading: string;
  boardEmpty: string;
  boardLoadError: string;
  boardPostError: string;
  boardAnonymous: string;
  boardJustNow: string;
  boardMinutesAgo: string;
  boardHoursAgo: string;
  // 访客计数
  visitorLabel: string;
  visitorTitle: string;
  // 收藏 / 点赞
  favKicker: string;
  favTitle: string;
  favCountUnit: string;
  favAdd: string;
  favRemove: string;
}

const zhCN: Translation = {
  slogan: '如聽仙樂耳暫明',
  sloganAttr: '白居易《琵琶行》',
  subtitle: 'World Music Radio · 一场横跨六大洲的耳朵之旅',
  heroDesc:
    '我们搜罗世界各国的音乐电台，以大洲为纲、子区域为目，带你巡礼古典的庄严、爵士的自由、流行的炽热与民族音乐的千年回响。点开一个国家，让它的历史人文、音乐家与电台流，在同一片声景里与你相遇。',
  start: '开始巡礼',
  guestbookBtn: '去留言板',
  exploreKicker: '探索',
  searchPlaceholder: '搜索国家或地区…',
  noResults: '没有匹配的国家或地区',
  exploreTitle: '按大洲巡礼',
  exploreCount: '个国家与地区',
  continentsTitle: '按大洲巡礼',
  navHome: '首页',
  navExplore: '大洲巡礼',
  navGuestbook: '留言板',
  navMagazine: '双周刊',
  moreSites: '更多',
  siteAmbient: '氛围',
  siteEthnic: '民族',
  siteClassic: '经典',
  footerAbout: '关于',
  footerAboutLine: '跨越时区与语言，将散落在全球的优质电台一一打捞 @Jeff 2026.09',
  footerExplore: '巡礼',
  footerBrowse: '按大洲浏览',
  footerIndex: '音乐电台索引',
  footerHome: '返回首页',
  footerRadioNote: '电台流地址来自公开的互联网数据库，版权归各电台所有。',
  footerIncluded: '已收录',
  footerStats: '个国家与地区，',
  footerStats2: '个可在线收听的音乐电台。',
  allRegions: '全部',
  regionUnit: '个国家/地区',
  subregionUnit: '国',
  subdivisionUnit: '个分区',
  listenRadio: '收听电台 →',
  histSection: '历史人文',
  musicSection: '音乐史',
  musiciansSection: '音乐家及主要作品',
  radiosSection: '主要音乐电台',
  radioIntroKicker: '电台简介',
  radioNoStreamNote: '以下电台暂未收录可直接播放的在线流，仅作简介参考。',
  radioNoStreamTag: '暂无在线流',
  capitalLabel: '首都',
  wikiTitle: '维基百科',
  radioEmptyFallback: '暂未收录该地区的在线电台流，敬请期待。',
  httpTagHint: '该电台仅提供 HTTP 协议流，本站已自动经边缘转发，让它可在安全页面播放。',
  streamLimitedTag: '海外流',
  streamLimitedHint: '该流在国内网络通常无法直连，海外可正常收听；已排在列表靠后位置。',
  streamDeadTag: '暂不可用',
  streamDeadHint: '实测该流地址已失效（海外亦无法打开），仅作收录参考。',
  radioAllBlocked: '该国电台在当前网络环境下均难以直连，以下按可收听程度排列，仍可点开试试。',
  streamConnecting: '正在连线…',
  streamLost: '电波暂歇，歌声飘散在风里。',
  streamLostHint: '稍候再试一次，或换个电台。',
  streamRetry: '重试',
  authLoginRegister: '登录 / 注册',
  authLogout: '退出',
  authClose: '关闭',
  authWelcome: '欢迎来到仙乐电台',
  authSubtitle: '登录后即可在留言板分享你的听乐感悟',
  authLogin: '登录',
  authRegister: '注册',
  authUsername: '昵称（可选）',
  authUsernamePlaceholder: '你的昵称',
  authEmail: '邮箱',
  authPassword: '密码',
  authPasswordPlaceholder: '至少 6 位',
  authBusy: '请稍候…',
  authRegisterSuccess: '注册成功！请前往邮箱查收确认邮件（部分邮箱可能自动登录）。',
  authLoginSuccess: '登录成功',
  authErrorFallback: '操作失败，请重试',
  boardLabel: '写下你的听乐感悟',
  boardPlaceholder: '你此刻正在听哪一国的音乐？有什么想分享的感受？',
  boardPublishing: '发布中…',
  boardPublish: '发布留言',
  boardLoading: '加载留言中…',
  boardEmpty: '还没有留言，来做第一个分享的人吧。',
  boardLoadError: '加载留言失败',
  boardPostError: '发布失败，请重试',
  boardAnonymous: '匿名乐友',
  boardJustNow: '刚刚',
  boardMinutesAgo: '分钟前',
  boardHoursAgo: '小时前',
  visitorLabel: '访客',
  visitorTitle: '累计访客',
  favKicker: '收藏',
  favTitle: '我的最爱',
  favCountUnit: '个电台',
  favAdd: '收藏',
  favRemove: '取消收藏',
  boardPageDesc: '分享你此刻正在收听的国度与旋律，也看看其他乐友的足迹。',
  langHint: '8 种语言，点这里切换',
  radioPlaying: '正在播放',
  radioVisitSite: '访问官网',
  radioPlay: '播放',
  radioPause: '暂停',
  radioShowMore: '再显示',
  radioShowAll: '显示全部',
};

const zhTW: Translation = {
  slogan: '如聽仙樂耳暫明',
  sloganAttr: '白居易《琵琶行》',
  subtitle: 'World Music Radio · 一場橫跨六大洲的耳朵之旅',
  heroDesc:
    '我們蒐羅世界各國的音樂電台，以大洲為綱、子區域為目，帶你巡禮古典的莊嚴、爵士的自由、流行的熾熱與民族音樂的千年迴響。點開一個國家，讓它的歷史人文、音樂家與電台流，在同一片聲景裡與你相遇。',
  start: '開始巡禮',
  guestbookBtn: '去留言板',
  exploreKicker: '探索',
  searchPlaceholder: '搜尋國家或地區…',
  noResults: '沒有匹配的國家或地區',
  exploreTitle: '按大洲巡禮',
  exploreCount: '個國家與地區',
  continentsTitle: '按大洲巡禮',
  navHome: '首頁',
  navExplore: '大洲巡禮',
  navGuestbook: '留言板',
  navMagazine: '雙週刊',
  moreSites: '更多',
  siteAmbient: '氛圍',
  siteEthnic: '民族',
  siteClassic: '經典',
  footerAbout: '關於',
  footerAboutLine: '跨越時區與語言，將散落在全球的優質電台一一打撈 @Jeff 2026.09',
  footerExplore: '巡禮',
  footerBrowse: '按大洲瀏覽',
  footerIndex: '音樂電台索引',
  footerHome: '返回首頁',
  footerRadioNote: '電台流網址來自公開的網際網路資料庫，版權歸各電台所有。',
  footerIncluded: '已收錄',
  footerStats: '個國家與地區，',
  footerStats2: '個可線上收聽的音樂電台。',
  allRegions: '全部',
  regionUnit: '個國家／地區',
  subregionUnit: '國',
  subdivisionUnit: '個分區',
  listenRadio: '收聽電台 →',
  histSection: '歷史人文',
  musicSection: '音樂史',
  musiciansSection: '音樂家及主要作品',
  radiosSection: '主要音樂電台',
  radioIntroKicker: '電台簡介',
  radioNoStreamNote: '以下電台暫未收錄可直接播放的線上串流，僅作簡介參考。',
  radioNoStreamTag: '暫無線上串流',
  capitalLabel: '首都',
  wikiTitle: '維基百科',
  radioEmptyFallback: '暫未收錄該地區的線上電台串流，敬請期待。',
  httpTagHint: '該電台僅提供 HTTP 協定串流，本站已自動經邊緣轉發，讓它能在安全頁面播放。',
  streamLimitedTag: '海外串流',
  streamLimitedHint: '該串流在國內網路通常無法直連，海外可正常收聽；已排在列表靠後位置。',
  streamDeadTag: '暫不可用',
  streamDeadHint: '實測該串流網址已失效（海外亦無法開啟），僅作收錄參考。',
  radioAllBlocked: '該國電台在當前網路環境下均難以直連，以下按可收聽程度排列，仍可點開試試。',
  streamConnecting: '正在連線…',
  streamLost: '電波暫歇，歌聲飄散在風裡。',
  streamLostHint: '稍候再試一次，或換個電台。',
  streamRetry: '重試',
  authLoginRegister: '登入 / 註冊',
  authLogout: '登出',
  authClose: '關閉',
  authWelcome: '歡迎來到仙樂電台',
  authSubtitle: '登入後即可在留言板分享你的聽樂感悟',
  authLogin: '登入',
  authRegister: '註冊',
  authUsername: '暱稱（可選）',
  authUsernamePlaceholder: '你的暱稱',
  authEmail: '電子郵件',
  authPassword: '密碼',
  authPasswordPlaceholder: '至少 6 位',
  authBusy: '請稍候…',
  authRegisterSuccess: '註冊成功！請前往電子郵件查收確認郵件（部分郵箱可能自動登入）。',
  authLoginSuccess: '登入成功',
  authErrorFallback: '操作失敗，請重試',
  boardLabel: '寫下你的聽樂感悟',
  boardPlaceholder: '你此刻正在聽哪一國的音樂？有什麼想分享的感受？',
  boardPublishing: '發佈中…',
  boardPublish: '發佈留言',
  boardLoading: '載入留言中…',
  boardEmpty: '還沒有留言，來做第一個分享的人吧。',
  boardLoadError: '載入留言失敗',
  boardPostError: '發佈失敗，請重試',
  boardAnonymous: '匿名樂友',
  boardJustNow: '剛剛',
  boardMinutesAgo: '分鐘前',
  boardHoursAgo: '小時前',
  visitorLabel: '訪客',
  visitorTitle: '累計訪客',
  favKicker: '收藏',
  favTitle: '我的最愛',
  favCountUnit: '個電台',
  favAdd: '收藏',
  favRemove: '取消收藏',
  boardPageDesc: '分享你此刻正在收聽的國度與旋律，也看看其他樂友的足跡。',
  langHint: '8 種語言，點這裡切換',
  radioPlaying: '正在播放',
  radioVisitSite: '造訪官網',
  radioPlay: '播放',
  radioPause: '暫停',
  radioShowMore: '再顯示',
  radioShowAll: '顯示全部',
};

const en: Translation = {
  slogan: 'If music be the food of love, play on.',
  sloganAttr: 'William Shakespeare, Twelfth Night',
  subtitle: 'World Music Radio · A journey for the ears across six continents',
  heroDesc:
    'We gather music radio stations from every country on Earth — organised by continent and subregion — to guide you through the grandeur of classical, the freedom of jazz, the heat of pop, and the thousand-year echo of folk music. Open a country and let its history, musicians and radio streams meet you in a single soundscape.',
  start: 'Start the journey',
  guestbookBtn: 'Guestbook',
  exploreKicker: 'Explore',
  searchPlaceholder: 'Search a country…',
  noResults: 'No country matched that search',
  exploreTitle: 'Explore by Continent',
  exploreCount: 'countries & regions',
  continentsTitle: 'Explore by Continent',
  navHome: 'Home',
  navExplore: 'Continents',
  navGuestbook: 'Guestbook',
  navMagazine: 'Magazine',
  moreSites: 'More',
  siteAmbient: 'Ambient',
  siteEthnic: 'Ethnic',
  siteClassic: 'Classical',
  footerAbout: 'About',
  footerAboutLine: 'Across time zones and languages, gathering the world\'s finest radio stations one by one — @Jeff 2026.09',
  footerExplore: 'Journey',
  footerBrowse: 'Browse by continent',
  footerIndex: 'Radio index',
  footerHome: 'Back to home',
  footerRadioNote: 'Stream URLs come from public internet databases; all rights belong to the stations.',
  footerIncluded: 'Catalogued',
  footerStats: 'countries and regions, with',
  footerStats2: 'music stations you can listen to online.',
  allRegions: 'All',
  regionUnit: 'countries/regions',
  subregionUnit: 'countries',
  subdivisionUnit: 'subregions',
  subdivisionUnitOne: 'subregion',
  listenRadio: 'Listen →',
  histSection: 'History & Culture',
  musicSection: 'Music History',
  musiciansSection: 'Musicians & Major Works',
  radiosSection: 'Major Radio Stations',
  radioIntroKicker: 'Station Notes',
  radioNoStreamNote: 'The stations below are not yet available as playable online streams and are listed for reference only.',
  radioNoStreamTag: 'No online stream',
  capitalLabel: 'Capital',
  wikiTitle: 'Wikipedia',
  radioEmptyFallback: 'No online streams are available for this region yet. Stay tuned.',
  radioPlaying: 'Now playing',
  radioVisitSite: 'Visit the official site',
  radioPlay: 'Play',
  radioPause: 'Pause',
  radioShowMore: 'Show more',
  radioShowAll: 'Show all',
  httpTagHint: 'This station only offers an HTTP stream; it is relayed through our edge so it can play on this secure page.',
  streamLimitedTag: 'Overseas',
  streamLimitedHint: 'This stream is usually unreachable on mainland Chinese networks; it plays fine abroad, so it sits lower in this list.',
  streamDeadTag: 'Unavailable',
  streamDeadHint: 'Testing could not reach this stream from home or abroad; it is kept for reference only.',
  radioAllBlocked: 'None of this country\'s streams are reliably reachable from the current network. They are ordered by how likely they are to play — still worth a try.',
  streamConnecting: 'Connecting…',
  streamLost: 'The signal has drifted — the song cannot reach us right now.',
  streamLostHint: 'Wait a moment and try again, or pick another station.',
  streamRetry: 'Retry',
  authLoginRegister: 'Log in / Sign up',
  authLogout: 'Log out',
  authClose: 'Close',
  authWelcome: 'Welcome to World Music Radio',
  authSubtitle: 'Log in to share your listening reflections on the guestbook',
  authLogin: 'Log in',
  authRegister: 'Sign up',
  authUsername: 'Nickname (optional)',
  authUsernamePlaceholder: 'Your nickname',
  authEmail: 'Email',
  authPassword: 'Password',
  authPasswordPlaceholder: 'At least 6 characters',
  authBusy: 'Please wait…',
  authRegisterSuccess: 'Registered! Please check your email for the confirmation link (some mailboxes may log you in automatically).',
  authLoginSuccess: 'Logged in successfully',
  authErrorFallback: 'Something went wrong. Please try again.',
  boardLabel: 'Share your listening reflections',
  boardPlaceholder: 'Which country\'s music are you listening to right now? What would you like to share?',
  boardPublishing: 'Posting…',
  boardPublish: 'Post message',
  boardLoading: 'Loading messages…',
  boardEmpty: 'No messages yet — be the first to share.',
  boardLoadError: 'Failed to load messages',
  boardPostError: 'Failed to post. Please try again.',
  boardAnonymous: 'Anonymous listener',
  boardJustNow: 'just now',
  boardMinutesAgo: 'min ago',
  boardHoursAgo: 'h ago',
  visitorLabel: 'Visitors',
  visitorTitle: 'Total visitors',
  favKicker: 'Saved',
  favTitle: 'My Favorites',
  favCountUnit: 'stations',
  favAdd: 'Add to favorites',
  favRemove: 'Remove from favorites',
  boardPageDesc: 'Share the country and the melody you are listening to right now — and see where other listeners have been.',
  langHint: '8 languages — tap to switch',
};

const cy: Translation = {
  slogan: 'Gwlad beirdd a chantorion, enwogion o fri.',
  sloganAttr: 'Hen Wlad Fy Nhadau (anthem genedlaethol Cymru)',
  subtitle: 'World Music Radio · Taith i\'r glust ar draws chwe chyfandir',
  heroDesc:
    'Rydym yn casglu gorsafoedd radio cerddoriaeth o bob gwlad ar y ddaear — wedi\'u trefnu yn ôl cyfandir ac isranbarth — i\'ch tywys trwy fawredd cerddoriaeth glasurol, rhyddid jazz, gwres pop, a thraddodiad gwerin mil o flynyddoedd.',
  start: 'Dechrau\'r daith',
  guestbookBtn: 'Llyfr ymwelwyr',
  exploreKicker: 'Archwilio',
  searchPlaceholder: 'Chwilio gwlad…',
  noResults: 'Dim gwlad yn cyfateb i\'r chwiliad',
  exploreTitle: 'Archwilio yn ôl Cyfandir',
  exploreCount: 'gwlad a rhanbarth',
  continentsTitle: 'Archwilio yn ôl Cyfandir',
  navHome: 'Hafan',
  navExplore: 'Cyfandiroedd',
  navGuestbook: 'Llyfr ymwelwyr',
  navMagazine: 'Cylchgrawn',
  moreSites: 'Mwy',
  siteAmbient: 'Awyrgylch',
  siteEthnic: 'Ethnig',
  siteClassic: 'Clasurol',
  footerAbout: 'Amdanom',
  footerAboutLine: 'Ar draws parthau amser ac ieithoedd, gan gasglu gorsafoedd radio gorau\'r byd fesul un — @Jeff 2026.09',
  footerExplore: 'Taith',
  footerBrowse: 'Pori yn ôl cyfandir',
  footerIndex: 'Mynegai radio',
  footerHome: 'Yn ôl i\'r hafan',
  footerRadioNote: 'Daw URLau\'r ffrydiau o gronfeydd data cyhoeddus ar y rhyngrwyd; mae\'r holl hawliau\'n perthyn i\'r gorsafoedd.',
  footerIncluded: 'Wedi\'u catalogio',
  footerStats: 'o wledydd a rhanbarthau, gyda',
  footerStats2: 'o orsafoedd cerddoriaeth i wrando arnynt ar-lein.',
  allRegions: 'Oll',
  regionUnit: 'gwledydd/rhanbarthau',
  subregionUnit: 'gwledydd',
  subdivisionUnit: 'isranbarth',
  listenRadio: 'Gwrando →',
  histSection: 'Hanes a Diwylliant',
  musicSection: 'Hanes Cerddoriaeth',
  musiciansSection: 'Cerddorion a Phrif Weithiau',
  radiosSection: 'Prif Orsafoedd Radio',
  radioIntroKicker: 'Nodiadau\'r Gorsafoedd',
  radioNoStreamNote: 'Nid yw\'r gorsafoedd isod ar gael eto fel ffrydiau ar-lein; rhestrir hwy er gwybodaeth yn unig.',
  radioNoStreamTag: 'Dim ffrwd ar-lein',
  capitalLabel: 'Prifddinas',
  wikiTitle: 'Wicipedia',
  radioEmptyFallback: 'Nid oes ffrydiau ar-lein ar gael eto ar gyfer y rhanbarth hwn. Arhoswch am ragor.',
  radioPlaying: 'Yn chwarae nawr',
  radioVisitSite: 'Ewch i\'r wefan swyddogol',
  radioPlay: 'Chwarae',
  radioPause: 'Seibio',
  radioShowMore: 'Dangos mwy',
  radioShowAll: 'Dangos popeth',
  httpTagHint: 'Dim ond ffrwd HTTP sydd gan yr orsaf hon; caiff ei throsglwyddo trwy ein hymyl er mwyn iddi allu chwarae ar y dudalen ddiogel hon.',
  streamLimitedTag: 'Tramor',
  streamLimitedHint: 'Yn aml nid yw\'r ffrwd hon ar gael ar rwydweithiau tir mawr Tsieina; mae\'n chwarae\'n iawn dramor, felly fe\'i rhestri\'n is yma.',
  streamDeadTag: 'Ddim ar gael',
  streamDeadHint: 'Methodd y profion gyrraedd y gyfeiriad ffrwd hon gartref na thramor; cedwir hi er gwybodaeth yn unig.',
  radioAllBlocked: 'Nid oes modd cyrraedd ffrwd unrhyw orsaf yn y wlad hon yn ddibynadwy o\'r rhwydwaith presennol. Maent wedi\'u trefnu yn ôl pa mor debygol ydynt o chwarae — mae\'n werth rhoi cynnig arni.',
  streamConnecting: 'Yn cysylltu…',
  streamLost: 'Mae\'r signal wedi crwydro — ni all y gân ein cyrraedd ar hyn o bryd.',
  streamLostHint: 'Arhoswch funud a cheisiwch eto, neu dewiswch orsaf arall.',
  streamRetry: 'Ceisio eto',
  authLoginRegister: 'Mewngofnodi / Cofrestru',
  authLogout: 'Allgofnodi',
  authClose: 'Cau',
  authWelcome: 'Croeso i World Music Radio',
  authSubtitle: 'Mewngofnodwch i rannu eich myfyrdodau gwrando ar y llyfr ymwelwyr',
  authLogin: 'Mewngofnodi',
  authRegister: 'Cofrestru',
  authUsername: 'Llysenw (dewisol)',
  authUsernamePlaceholder: 'Eich llysenw',
  authEmail: 'E-bost',
  authPassword: 'Cyfrinair',
  authPasswordPlaceholder: 'O leiaf 6 nod',
  authBusy: 'Arhoswch…',
  authRegisterSuccess: 'Wedi cofrestru! Gwiriwch eich e-bost am y ddolen gadarnhau (gall rhai blwch post eich mewngofnodi\'n awtomatig).',
  authLoginSuccess: 'Wedi mewngofnodi\'n llwyddiannus',
  authErrorFallback: 'Aeth rhywbeth o\'i le. Rhowch gynnig arall arni.',
  boardLabel: 'Rhannwch eich myfyrdodau gwrando',
  boardPlaceholder: 'Pa gerddoriaeth gwlad ydych chi\'n gwrando arni ar hyn o bryd? Beth hoffech chi ei rannu?',
  boardPublishing: 'Yn postio…',
  boardPublish: 'Postio neges',
  boardLoading: 'Yn llwytho negeseuon…',
  boardEmpty: 'Dim negeseuon eto — byddwch y cyntaf i rannu.',
  boardLoadError: 'Methwyd llwytho\'r negeseuon',
  boardPostError: 'Methwyd postio. Rhowch gynnig arall arni.',
  boardAnonymous: 'Gwrandäwr anhysbys',
  boardJustNow: 'newydd',
  boardMinutesAgo: 'munud yn ôl',
  boardHoursAgo: 'awr yn ôl',
  visitorLabel: 'Ymwelwyr',
  visitorTitle: 'Cyfanswm ymwelwyr',
  favKicker: 'Ffefrynnau',
  favTitle: 'Fy Ffefrynnau',
  favCountUnit: 'gorsaf',
  favAdd: 'Ychwanegu at ffefrynnau',
  favRemove: 'Tynnu o ffefrynnau',
  boardPageDesc: 'Rhannwch y wlad a\'r alaw rydych yn gwrando arni nawr — a gwelwch ble mae gwrandawyr eraill wedi bod.',
  langHint: '8 iaith — tapiwch i newid',
};

const fr: Translation = {
  slogan: 'La musique adoucit les mœurs.',
  sloganAttr: 'Proverbe français',
  subtitle: 'World Music Radio · Un voyage pour les oreilles à travers six continents',
  heroDesc:
    'Nous réunissons les radios musicales de tous les pays du monde — classées par continent et sous-région — pour vous guider à travers la grandeur du classique, la liberté du jazz, la chaleur de la pop et l\'écho millénaire des musiques traditionnelles. Ouvrez un pays et laissez son histoire, ses musiciens et ses flux radio vous rejoindre dans un même paysage sonore.',
  start: 'Commencer le voyage',
  guestbookBtn: 'Livre d\'or',
  exploreKicker: 'Explorer',
  searchPlaceholder: 'Rechercher un pays…',
  noResults: 'Aucun pays ne correspond',
  exploreTitle: 'Explorer par continent',
  exploreCount: 'pays et régions',
  continentsTitle: 'Explorer par continent',
  navHome: 'Accueil',
  navExplore: 'Continents',
  navGuestbook: 'Livre d\'or',
  navMagazine: 'Magazine',
  moreSites: 'Plus',
  siteAmbient: 'Ambiance',
  siteEthnic: 'Ethnique',
  siteClassic: 'Classique',
  footerAbout: 'À propos',
  footerAboutLine: 'À travers les fuseaux horaires et les langues, rassembler une à une les plus belles radios du monde — @Jeff 2026.09',
  footerExplore: 'Voyage',
  footerBrowse: 'Parcourir par continent',
  footerIndex: 'Index des radios',
  footerHome: 'Retour à l\'accueil',
  footerRadioNote: 'Les flux proviennent de bases de données publiques sur Internet ; tous les droits appartiennent aux stations.',
  footerIncluded: 'Répertorié',
  footerStats: 'pays et régions, avec',
  footerStats2: 'stations musicales à écouter en ligne.',
  allRegions: 'Tout',
  regionUnit: 'pays/régions',
  subregionUnit: 'pays',
  subdivisionUnit: 'sous-régions',
  subdivisionUnitOne: 'sous-région',
  listenRadio: 'Écouter →',
  histSection: 'Histoire et culture',
  musicSection: 'Histoire de la musique',
  musiciansSection: 'Musiciens et œuvres majeures',
  radiosSection: 'Principales stations de radio',
  radioIntroKicker: 'Notes sur les stations',
  radioNoStreamNote: 'Les stations ci-dessous ne sont pas encore disponibles en flux en ligne écoutables ; elles sont listées à titre indicatif.',
  radioNoStreamTag: 'Aucun flux en ligne',
  capitalLabel: 'Capitale',
  wikiTitle: 'Wikipédia',
  radioEmptyFallback: 'Aucun flux en ligne n\'est encore disponible pour cette région. À bientôt.',
  radioPlaying: 'En lecture',
  radioVisitSite: 'Visiter le site officiel',
  radioPlay: 'Écouter',
  radioPause: 'Pause',
  radioShowMore: 'Afficher plus',
  radioShowAll: 'Tout afficher',
  httpTagHint: 'Cette station ne propose qu\'un flux HTTP ; il est relayé via notre périphérie pour être lu sur cette page sécurisée.',
  streamLimitedTag: 'Hors réseau',
  streamLimitedHint: 'Ce flux est généralement inaccessible depuis la Chine continentale ; il fonctionne à l\'étranger, d\'où sa place plus bas dans la liste.',
  streamDeadTag: 'Indisponible',
  streamDeadHint: 'Cette adresse de flux a échoué aux tests en Chine comme à l\'étranger ; conservée à titre indicatif.',
  radioAllBlocked: 'Aucun flux de ce pays n\'est fiable depuis le réseau actuel. Ils sont classés selon leur probabilité de lecture — cela vaut tout de même un essai.',
  streamConnecting: 'Connexion…',
  streamLost: 'Le signal s\'est estompé — la chanson ne nous atteint plus pour l\'instant.',
  streamLostHint: 'Patientez un instant puis réessayez, ou choisissez une autre station.',
  streamRetry: 'Réessayer',
  authLoginRegister: 'Connexion / Inscription',
  authLogout: 'Se déconnecter',
  authClose: 'Fermer',
  authWelcome: 'Bienvenue sur World Music Radio',
  authSubtitle: 'Connectez-vous pour partager vos impressions d\'écoute sur le livre d\'or',
  authLogin: 'Se connecter',
  authRegister: 'S\'inscrire',
  authUsername: 'Pseudo (facultatif)',
  authUsernamePlaceholder: 'Votre pseudo',
  authEmail: 'E-mail',
  authPassword: 'Mot de passe',
  authPasswordPlaceholder: 'Au moins 6 caractères',
  authBusy: 'Veuillez patienter…',
  authRegisterSuccess: 'Inscription réussie ! Veuillez vérifier votre e-mail pour le lien de confirmation (certaines boîtes mail peuvent vous connecter automatiquement).',
  authLoginSuccess: 'Connexion réussie',
  authErrorFallback: 'Une erreur est survenue. Veuillez réessayer.',
  boardLabel: 'Partagez vos impressions d\'écoute',
  boardPlaceholder: 'Quelle musique de quel pays écoutez-vous en ce moment ? Que souhaitez-vous partager ?',
  boardPublishing: 'Publication…',
  boardPublish: 'Publier le message',
  boardLoading: 'Chargement des messages…',
  boardEmpty: 'Aucun message pour l\'instant — soyez le premier à partager.',
  boardLoadError: 'Échec du chargement des messages',
  boardPostError: 'Échec de la publication. Veuillez réessayer.',
  boardAnonymous: 'Auditeur anonyme',
  boardJustNow: 'à l\'instant',
  boardMinutesAgo: 'min',
  boardHoursAgo: 'h',
  visitorLabel: 'Visiteurs',
  visitorTitle: 'Visiteurs au total',
  favKicker: 'Enregistrés',
  favTitle: 'Mes favoris',
  favCountUnit: 'stations',
  favAdd: 'Ajouter aux favoris',
  favRemove: 'Retirer des favoris',
  boardPageDesc: 'Partagez le pays et la mélodie que vous écoutez en ce moment — et découvrez où sont passés les autres auditeurs.',
  langHint: '8 langues — appuyez pour changer',
};

const de: Translation = {
  slogan: 'Ohne Musik wäre das Leben ein Irrtum.',
  sloganAttr: 'Friedrich Nietzsche',
  subtitle: 'World Music Radio · Eine Reise für die Ohren durch sechs Kontinente',
  heroDesc:
    'Wir sammeln Musikradios aus allen Ländern der Erde — geordnet nach Kontinent und Subregion — und führen Sie durch die Erhabenheit der Klassik, die Freiheit des Jazz, die Hitze des Pop und das tausendjährige Echo der Volksmusik. Öffnen Sie ein Land und lassen Sie seine Geschichte, Musiker und Radiostreams in einer einzigen Klanglandschaft zusammenkommen.',
  start: 'Reise beginnen',
  guestbookBtn: 'Gästebuch',
  exploreKicker: 'Entdecken',
  searchPlaceholder: 'Land suchen…',
  noResults: 'Kein Land gefunden',
  exploreTitle: 'Nach Kontinent entdecken',
  exploreCount: 'Länder & Regionen',
  continentsTitle: 'Nach Kontinent entdecken',
  navHome: 'Startseite',
  navExplore: 'Kontinente',
  navGuestbook: 'Gästebuch',
  navMagazine: 'Magazin',
  moreSites: 'Mehr',
  siteAmbient: 'Ambient',
  siteEthnic: 'Ethnisch',
  siteClassic: 'Klassisch',
  footerAbout: 'Über',
  footerAboutLine: 'Über Zeitzonen und Sprachen hinweg, die schönsten Radiosender der Welt einen nach dem anderen zusammentragen — @Jeff 2026.09',
  footerExplore: 'Reise',
  footerBrowse: 'Nach Kontinent durchsuchen',
  footerIndex: 'Radio-Index',
  footerHome: 'Zurück zur Startseite',
  footerRadioNote: 'Stream-URLs stammen aus öffentlichen Internet-Datenbanken; alle Rechte liegen bei den Sendern.',
  footerIncluded: 'Erfasst',
  footerStats: 'Länder und Regionen mit',
  footerStats2: 'online hörbaren Musiksendern.',
  allRegions: 'Alle',
  regionUnit: 'Länder/Regionen',
  subregionUnit: 'Länder',
  subdivisionUnit: 'Subregionen',
  subdivisionUnitOne: 'Subregion',
  listenRadio: 'Hören →',
  histSection: 'Geschichte & Kultur',
  musicSection: 'Musikgeschichte',
  musiciansSection: 'Musiker & Hauptwerke',
  radiosSection: 'Wichtige Radiosender',
  radioIntroKicker: 'Sendernotizen',
  radioNoStreamNote: 'Die folgenden Sender sind noch nicht als abspielbare Online-Streams verfügbar und dienen nur als Referenz.',
  radioNoStreamTag: 'Kein Online-Stream',
  capitalLabel: 'Hauptstadt',
  wikiTitle: 'Wikipedia',
  radioEmptyFallback: 'Für diese Region sind noch keine Online-Streams verfügbar. Bleiben Sie dran.',
  radioPlaying: 'Läuft jetzt',
  radioVisitSite: 'Offizielle Website besuchen',
  radioPlay: 'Abspielen',
  radioPause: 'Pause',
  radioShowMore: 'Mehr anzeigen',
  radioShowAll: 'Alle anzeigen',
  httpTagHint: 'Dieser Sender bietet nur einen HTTP-Stream an; er wird über unsere Edge weitergeleitet, damit er auf dieser sicheren Seite abspielbar ist.',
  streamLimitedTag: 'Ausland',
  streamLimitedHint: 'Dieser Stream ist in Festlandchina meist nicht erreichbar; im Ausland läuft er, daher steht er hier weiter hinten.',
  streamDeadTag: 'Nicht verfügbar',
  streamDeadHint: 'Diese Stream-Adresse war bei Tests im In- und Ausland nicht erreichbar; nur als Referenz behalten.',
  radioAllBlocked: 'Kein Stream dieses Landes ist im aktuellen Netz zuverlässig erreichbar. Sie sind nach Abspielwahrscheinlichkeit sortiert — ein Versuch lohnt sich.',
  streamConnecting: 'Verbinde…',
  streamLost: 'Das Signal ist verweht — das Lied erreicht uns gerade nicht.',
  streamLostHint: 'Warten Sie kurz und versuchen Sie es erneut, oder wählen Sie einen anderen Sender.',
  streamRetry: 'Erneut versuchen',
  authLoginRegister: 'Anmelden / Registrieren',
  authLogout: 'Abmelden',
  authClose: 'Schließen',
  authWelcome: 'Willkommen bei World Music Radio',
  authSubtitle: 'Melden Sie sich an, um Ihre Höreindrücke im Gästebuch zu teilen',
  authLogin: 'Anmelden',
  authRegister: 'Registrieren',
  authUsername: 'Spitzname (optional)',
  authUsernamePlaceholder: 'Ihr Spitzname',
  authEmail: 'E-Mail',
  authPassword: 'Passwort',
  authPasswordPlaceholder: 'Mindestens 6 Zeichen',
  authBusy: 'Bitte warten…',
  authRegisterSuccess: 'Registrierung erfolgreich! Bitte prüfen Sie Ihre E-Mail für den Bestätigungslink (einige Postfächer melden Sie automatisch an).',
  authLoginSuccess: 'Erfolgreich angemeldet',
  authErrorFallback: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
  boardLabel: 'Teilen Sie Ihre Höreindrücke',
  boardPlaceholder: 'Welche Musik aus welchem Land hören Sie gerade? Was möchten Sie teilen?',
  boardPublishing: 'Wird veröffentlicht…',
  boardPublish: 'Nachricht veröffentlichen',
  boardLoading: 'Nachrichten werden geladen…',
  boardEmpty: 'Noch keine Nachrichten — seien Sie der Erste, der etwas teilt.',
  boardLoadError: 'Nachrichten konnten nicht geladen werden',
  boardPostError: 'Veröffentlichung fehlgeschlagen. Bitte versuchen Sie es erneut.',
  boardAnonymous: 'Anonymer Hörer',
  boardJustNow: 'gerade eben',
  boardMinutesAgo: 'Min.',
  boardHoursAgo: 'Std.',
  visitorLabel: 'Besucher',
  visitorTitle: 'Besucher insgesamt',
  favKicker: 'Gespeichert',
  favTitle: 'Meine Favoriten',
  favCountUnit: 'Sender',
  favAdd: 'Zu Favoriten hinzufügen',
  favRemove: 'Aus Favoriten entfernen',
  boardPageDesc: 'Teilen Sie das Land und die Melodie, die Sie gerade hören — und sehen Sie, wo andere Hörer waren.',
  langHint: '8 Sprachen — zum Wechseln tippen',
};

const it: Translation = {
  slogan: 'La musica è il linguaggio dell\'anima.',
  sloganAttr: 'Detto attribuito a Ludwig van Beethoven',
  subtitle: 'World Music Radio · Un viaggio per le orecchie attraverso sei continenti',
  heroDesc:
    'Raccogliamo radio musicali da ogni paese del mondo — ordinate per continente e sottoregione — per guidarti attraverso la grandezza della classica, la libertà del jazz, il calore del pop e l\'eco millenaria della musica popolare. Apri un paese e lascia che la sua storia, i suoi musicisti e i suoi flussi radio ti incontrino in un unico paesaggio sonoro.',
  start: 'Inizia il viaggio',
  guestbookBtn: 'Libro degli ospiti',
  exploreKicker: 'Esplora',
  searchPlaceholder: 'Cerca un paese…',
  noResults: 'Nessun paese trovato',
  exploreTitle: 'Esplora per continente',
  exploreCount: 'paesi e regioni',
  continentsTitle: 'Esplora per continente',
  navHome: 'Home',
  navExplore: 'Continenti',
  navGuestbook: 'Libro degli ospiti',
  navMagazine: 'Rivista',
  moreSites: 'Altro',
  siteAmbient: 'Ambiente',
  siteEthnic: 'Etnico',
  siteClassic: 'Classico',
  footerAbout: 'Informazioni',
  footerAboutLine: 'Attraverso i fusi orari e le lingue, raccogliere una a una le migliori radio del mondo — @Jeff 2026.09',
  footerExplore: 'Viaggio',
  footerBrowse: 'Sfoglia per continente',
  footerIndex: 'Indice delle radio',
  footerHome: 'Torna alla home',
  footerRadioNote: 'Gli URL dei flussi provengono da database pubblici su Internet; tutti i diritti appartengono alle emittenti.',
  footerIncluded: 'Catalogati',
  footerStats: 'paesi e regioni, con',
  footerStats2: 'stazioni musicali ascoltabili online.',
  allRegions: 'Tutti',
  regionUnit: 'paesi/regioni',
  subregionUnit: 'paesi',
  subdivisionUnit: 'sottoregioni',
  subdivisionUnitOne: 'sottoregione',
  listenRadio: 'Ascolta →',
  histSection: 'Storia e cultura',
  musicSection: 'Storia della musica',
  musiciansSection: 'Musicisti e opere principali',
  radiosSection: 'Principali stazioni radio',
  radioIntroKicker: 'Note sulle stazioni',
  radioNoStreamNote: 'Le stazioni seguenti non sono ancora disponibili come flussi online ascoltabili e sono elencate solo come riferimento.',
  radioNoStreamTag: 'Nessun flusso online',
  capitalLabel: 'Capitale',
  wikiTitle: 'Wikipedia',
  radioEmptyFallback: 'Non sono ancora disponibili flussi online per questa regione. A presto.',
  radioPlaying: 'In riproduzione',
  radioVisitSite: 'Visita il sito ufficiale',
  radioPlay: 'Riproduci',
  radioPause: 'Pausa',
  radioShowMore: 'Mostra di più',
  radioShowAll: 'Mostra tutto',
  httpTagHint: 'Questa emittente offre solo un flusso HTTP; viene inoltrato attraverso il nostro edge per poterlo ascoltare su questa pagina sicura.',
  streamLimitedTag: 'Estero',
  streamLimitedHint: 'Questo flusso di solito non è raggiungibile dalla Cina continentale; all\'estero funziona, quindi è elencato più in basso.',
  streamDeadTag: 'Non disponibile',
  streamDeadHint: 'Questo indirizzo di flusso non è risultato raggiungibile né in Cina né all\'estero; mantenuto solo come riferimento.',
  radioAllBlocked: 'Nessun flusso di questo paese è raggiungibile in modo affidabile dalla rete attuale. Sono ordinati per probabilità di riproduzione: vale comunque un tentativo.',
  streamConnecting: 'Connessione…',
  streamLost: 'Il segnale si è affievolito — la canzone non ci raggiunge in questo momento.',
  streamLostHint: 'Attendi un attimo e riprova, oppure scegli un\'altra emittente.',
  streamRetry: 'Riprova',
  authLoginRegister: 'Accedi / Registrati',
  authLogout: 'Esci',
  authClose: 'Chiudi',
  authWelcome: 'Benvenuto su World Music Radio',
  authSubtitle: 'Accedi per condividere le tue riflessioni d\'ascolto sul libro degli ospiti',
  authLogin: 'Accedi',
  authRegister: 'Registrati',
  authUsername: 'Soprannome (facoltativo)',
  authUsernamePlaceholder: 'Il tuo soprannome',
  authEmail: 'Email',
  authPassword: 'Password',
  authPasswordPlaceholder: 'Almeno 6 caratteri',
  authBusy: 'Attendere…',
  authRegisterSuccess: 'Registrazione riuscita! Controlla la tua email per il link di conferma (alcune caselle potrebbero accederti automaticamente).',
  authLoginSuccess: 'Accesso riuscito',
  authErrorFallback: 'Qualcosa è andato storto. Riprova.',
  boardLabel: 'Condividi le tue riflessioni d\'ascolto',
  boardPlaceholder: 'Quale musica di quale paese stai ascoltando adesso? Cosa vorresti condividere?',
  boardPublishing: 'Pubblicazione…',
  boardPublish: 'Pubblica messaggio',
  boardLoading: 'Caricamento messaggi…',
  boardEmpty: 'Ancora nessun messaggio — sii il primo a condividere.',
  boardLoadError: 'Impossibile caricare i messaggi',
  boardPostError: 'Pubblicazione non riuscita. Riprova.',
  boardAnonymous: 'Ascoltatore anonimo',
  boardJustNow: 'adesso',
  boardMinutesAgo: 'min fa',
  boardHoursAgo: 'h fa',
  visitorLabel: 'Visitatori',
  visitorTitle: 'Visitatori totali',
  favKicker: 'Salvati',
  favTitle: 'I miei preferiti',
  favCountUnit: 'stazioni',
  favAdd: 'Aggiungi ai preferiti',
  favRemove: 'Rimuovi dai preferiti',
  boardPageDesc: 'Condividi il paese e la melodia che stai ascoltando adesso — e scopri dove sono stati gli altri ascoltatori.',
  langHint: '8 lingue — tocca per cambiare',
};

const es: Translation = {
  slogan: 'Quien canta, sus males espanta.',
  sloganAttr: 'Refrán español',
  subtitle: 'World Music Radio · Un viaje para los oídos por seis continentes',
  heroDesc:
    'Reunimos emisoras de música de todos los países del mundo — ordenadas por continente y subregión — para guiarte por la grandeza de la clásica, la libertad del jazz, el calor del pop y el eco milenario de la música folclórica. Abre un país y deja que su historia, sus músicos y sus emisoras te encuentren en un mismo paisaje sonoro.',
  start: 'Empezar el viaje',
  guestbookBtn: 'Libro de visitas',
  exploreKicker: 'Explorar',
  searchPlaceholder: 'Buscar un país…',
  noResults: 'Ningún país coincide',
  exploreTitle: 'Explorar por continente',
  exploreCount: 'países y regiones',
  continentsTitle: 'Explorar por continente',
  navHome: 'Inicio',
  navExplore: 'Continentes',
  navGuestbook: 'Libro de visitas',
  navMagazine: 'Revista',
  moreSites: 'Más',
  siteAmbient: 'Ambiente',
  siteEthnic: 'Étnico',
  siteClassic: 'Clásico',
  footerAbout: 'Acerca de',
  footerAboutLine: 'A través de husos horarios e idiomas, reuniendo una a una las mejores emisoras del mundo — @Jeff 2026.09',
  footerExplore: 'Viaje',
  footerBrowse: 'Explorar por continente',
  footerIndex: 'Índice de emisoras',
  footerHome: 'Volver al inicio',
  footerRadioNote: 'Las URL de los flujos provienen de bases de datos públicas de Internet; todos los derechos pertenecen a las emisoras.',
  footerIncluded: 'Catalogado',
  footerStats: 'países y regiones, con',
  footerStats2: 'emisoras musicales para escuchar en línea.',
  allRegions: 'Todos',
  regionUnit: 'países/regiones',
  subregionUnit: 'países',
  subdivisionUnit: 'subregiones',
  subdivisionUnitOne: 'subregión',
  listenRadio: 'Escuchar →',
  histSection: 'Historia y cultura',
  musicSection: 'Historia de la música',
  musiciansSection: 'Músicos y obras principales',
  radiosSection: 'Principales emisoras de radio',
  radioIntroKicker: 'Notas de las emisoras',
  radioNoStreamNote: 'Las siguientes emisoras aún no están disponibles como flujos en línea reproducibles y se enumeran solo como referencia.',
  radioNoStreamTag: 'Sin flujo en línea',
  capitalLabel: 'Capital',
  wikiTitle: 'Wikipedia',
  radioEmptyFallback: 'Aún no hay flujos en línea disponibles para esta región. Próximamente.',
  radioPlaying: 'Reproduciendo',
  radioVisitSite: 'Visitar el sitio oficial',
  radioPlay: 'Reproducir',
  radioPause: 'Pausar',
  radioShowMore: 'Mostrar más',
  radioShowAll: 'Mostrar todo',
  httpTagHint: 'Esta emisora solo ofrece un flujo HTTP; se retransmite a través de nuestro edge para que suene en esta página segura.',
  streamLimitedTag: 'Exterior',
  streamLimitedHint: 'Este flujo suele no ser accesible desde China continental; en el extranjero funciona, por eso aparece más abajo.',
  streamDeadTag: 'No disponible',
  streamDeadHint: 'Esta dirección de flujo falló en las pruebas tanto dentro como fuera de China; se conserva solo como referencia.',
  radioAllBlocked: 'Ningún flujo de este país es fiable desde la red actual. Están ordenados según su probabilidad de reproducirse, así que vale la pena probar.',
  streamConnecting: 'Conectando…',
  streamLost: 'La señal se ha desvanecido — la canción no nos alcanza ahora mismo.',
  streamLostHint: 'Espera un momento y vuelve a intentarlo, o elige otra emisora.',
  streamRetry: 'Reintentar',
  authLoginRegister: 'Iniciar sesión / Registrarse',
  authLogout: 'Cerrar sesión',
  authClose: 'Cerrar',
  authWelcome: 'Bienvenido a World Music Radio',
  authSubtitle: 'Inicia sesión para compartir tus reflexiones de escucha en el libro de visitas',
  authLogin: 'Iniciar sesión',
  authRegister: 'Registrarse',
  authUsername: 'Apodo (opcional)',
  authUsernamePlaceholder: 'Tu apodo',
  authEmail: 'Correo electrónico',
  authPassword: 'Contraseña',
  authPasswordPlaceholder: 'Al menos 6 caracteres',
  authBusy: 'Espere…',
  authRegisterSuccess: '¡Registro completado! Revisa tu correo para el enlace de confirmación (algunos buzones pueden iniciar sesión automáticamente).',
  authLoginSuccess: 'Sesión iniciada correctamente',
  authErrorFallback: 'Algo salió mal. Inténtalo de nuevo.',
  boardLabel: 'Comparte tus reflexiones de escucha',
  boardPlaceholder: '¿Qué música de qué país estás escuchando ahora? ¿Qué te gustaría compartir?',
  boardPublishing: 'Publicando…',
  boardPublish: 'Publicar mensaje',
  boardLoading: 'Cargando mensajes…',
  boardEmpty: 'Aún no hay mensajes — sé el primero en compartir.',
  boardLoadError: 'No se pudieron cargar los mensajes',
  boardPostError: 'No se pudo publicar. Inténtalo de nuevo.',
  boardAnonymous: 'Oyente anónimo',
  boardJustNow: 'ahora mismo',
  boardMinutesAgo: 'min',
  boardHoursAgo: 'h',
  visitorLabel: 'Visitantes',
  visitorTitle: 'Visitantes totales',
  favKicker: 'Guardados',
  favTitle: 'Mis favoritos',
  favCountUnit: 'emisoras',
  favAdd: 'Añadir a favoritos',
  favRemove: 'Quitar de favoritos',
  boardPageDesc: 'Comparte el país y la melodía que estás escuchando ahora mismo, y descubre por dónde han pasado otros oyentes.',
  langHint: '8 idiomas — toca para cambiar',
};

export const TRANSLATIONS: Record<Lang, Translation> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  en,
  cy,
  fr,
  de,
  it,
  es,
};

// 大洲名（按大洲 id 索引）
export const CONTINENT_LABELS: Record<Lang, Record<ContinentId, string>> = {
  'zh-CN': { europe: '欧洲', asia: '亚洲', africa: '非洲', 'north-america': '北美洲', 'south-america': '南美洲', oceania: '大洋洲' },
  'zh-TW': { europe: '歐洲', asia: '亞洲', africa: '非洲', 'north-america': '北美洲', 'south-america': '南美洲', oceania: '大洋洲' },
  en: { europe: 'Europe', asia: 'Asia', africa: 'Africa', 'north-america': 'North America', 'south-america': 'South America', oceania: 'Oceania' },
  cy: { europe: 'Ewrop', asia: 'Asia', africa: 'Affrica', 'north-america': 'Gogledd America', 'south-america': 'De America', oceania: 'Oceania' },
  fr: { europe: 'Europe', asia: 'Asie', africa: 'Afrique', 'north-america': 'Amérique du Nord', 'south-america': 'Amérique du Sud', oceania: 'Océanie' },
  de: { europe: 'Europa', asia: 'Asien', africa: 'Afrika', 'north-america': 'Nordamerika', 'south-america': 'Südamerika', oceania: 'Ozeanien' },
  it: { europe: 'Europa', asia: 'Asia', africa: 'Africa', 'north-america': 'America del Nord', 'south-america': 'America del Sud', oceania: 'Oceania' },
  es: { europe: 'Europa', asia: 'Asia', africa: 'África', 'north-america': 'América del Norte', 'south-america': 'América del Sur', oceania: 'Oceanía' },
};

// 子区域名（按子区域 id 索引）
export const SUBREGION_LABELS: Record<Lang, Record<SubregionId, string>> = {
  'zh-CN': {
    'western-europe': '西欧', 'southern-europe': '南欧', 'northern-europe': '北欧', 'central-europe': '中欧', 'eastern-europe': '东欧',
    'east-asia': '东亚', 'west-asia': '西亚', 'south-asia': '南亚', 'southeast-asia': '东南亚', 'central-asia': '中亚',
    'north-africa': '北非', 'west-africa': '西非', 'east-africa': '东非', 'central-africa': '中非', 'southern-africa': '南部非洲',
    'northern-america': '北美', 'central-america': '中美', caribbean: '加勒比',
    'south-america': '南美',
    australasia: '澳大拉西亚', melanesia: '美拉尼西亚', micronesia: '密克罗尼西亚', polynesia: '波利尼西亚',
  },
  'zh-TW': {
    'western-europe': '西歐', 'southern-europe': '南歐', 'northern-europe': '北歐', 'central-europe': '中歐', 'eastern-europe': '東歐',
    'east-asia': '東亞', 'west-asia': '西亞', 'south-asia': '南亞', 'southeast-asia': '東南亞', 'central-asia': '中亞',
    'north-africa': '北非', 'west-africa': '西非', 'east-africa': '東非', 'central-africa': '中非', 'southern-africa': '南部非洲',
    'northern-america': '北美', 'central-america': '中美', caribbean: '加勒比',
    'south-america': '南美',
    australasia: '澳大拉西亞', melanesia: '美拉尼西亞', micronesia: '密克羅尼西亞', polynesia: '波利尼西亞',
  },
  en: {
    'western-europe': 'Western Europe', 'southern-europe': 'Southern Europe', 'northern-europe': 'Northern Europe', 'central-europe': 'Central Europe', 'eastern-europe': 'Eastern Europe',
    'east-asia': 'East Asia', 'west-asia': 'West Asia', 'south-asia': 'South Asia', 'southeast-asia': 'Southeast Asia', 'central-asia': 'Central Asia',
    'north-africa': 'North Africa', 'west-africa': 'West Africa', 'east-africa': 'East Africa', 'central-africa': 'Central Africa', 'southern-africa': 'Southern Africa',
    'northern-america': 'Northern America', 'central-america': 'Central America', caribbean: 'Caribbean',
    'south-america': 'South America',
    australasia: 'Australasia', melanesia: 'Melanesia', micronesia: 'Micronesia', polynesia: 'Polynesia',
  },
  cy: {
    'western-europe': 'Gorllewin Ewrop', 'southern-europe': 'De Ewrop', 'northern-europe': 'Gogledd Ewrop', 'central-europe': 'Canolbarth Ewrop', 'eastern-europe': 'Dwyrain Ewrop',
    'east-asia': 'Dwyrain Asia', 'west-asia': 'Gorllewin Asia', 'south-asia': 'De Asia', 'southeast-asia': 'De-ddwyrain Asia', 'central-asia': 'Canolbarth Asia',
    'north-africa': 'Gogledd Affrica', 'west-africa': 'Gorllewin Affrica', 'east-africa': 'Dwyrain Affrica', 'central-africa': 'Canolbarth Affrica', 'southern-africa': 'De Affrica',
    'northern-america': 'Gogledd America', 'central-america': 'Canolbarth America', caribbean: 'y Caribî',
    'south-america': 'De America',
    australasia: 'Awstralasia', melanesia: 'Melanesia', micronesia: 'Micronesia', polynesia: 'Polynesia',
  },
  fr: {
    'western-europe': 'Europe de l\'Ouest', 'southern-europe': 'Europe du Sud', 'northern-europe': 'Europe du Nord', 'central-europe': 'Europe centrale', 'eastern-europe': 'Europe de l\'Est',
    'east-asia': 'Asie de l\'Est', 'west-asia': 'Asie de l\'Ouest', 'south-asia': 'Asie du Sud', 'southeast-asia': 'Asie du Sud-Est', 'central-asia': 'Asie centrale',
    'north-africa': 'Afrique du Nord', 'west-africa': 'Afrique de l\'Ouest', 'east-africa': 'Afrique de l\'Est', 'central-africa': 'Afrique centrale', 'southern-africa': 'Afrique australe',
    'northern-america': 'Amérique septentrionale', 'central-america': 'Amérique centrale', caribbean: 'Caraïbes',
    'south-america': 'Amérique du Sud',
    australasia: 'Australasie', melanesia: 'Mélanésie', micronesia: 'Micronésie', polynesia: 'Polynésie',
  },
  de: {
    'western-europe': 'Westeuropa', 'southern-europe': 'Südeuropa', 'northern-europe': 'Nordeuropa', 'central-europe': 'Mitteleuropa', 'eastern-europe': 'Osteuropa',
    'east-asia': 'Ostasien', 'west-asia': 'Westasien', 'south-asia': 'Südasien', 'southeast-asia': 'Südostasien', 'central-asia': 'Zentralasien',
    'north-africa': 'Nordafrika', 'west-africa': 'Westafrika', 'east-africa': 'Ostafrika', 'central-africa': 'Zentralafrika', 'southern-africa': 'Südliches Afrika',
    'northern-america': 'Nördliches Amerika', 'central-america': 'Mittelamerika', caribbean: 'Karibik',
    'south-america': 'Südamerika',
    australasia: 'Australasien', melanesia: 'Melanesien', micronesia: 'Mikronesien', polynesia: 'Polynesien',
  },
  it: {
    'western-europe': 'Europa occidentale', 'southern-europe': 'Europa meridionale', 'northern-europe': 'Europa settentrionale', 'central-europe': 'Europa centrale', 'eastern-europe': 'Europa orientale',
    'east-asia': 'Asia orientale', 'west-asia': 'Asia occidentale', 'south-asia': 'Asia meridionale', 'southeast-asia': 'Sud-est asiatico', 'central-asia': 'Asia centrale',
    'north-africa': 'Nordafrica', 'west-africa': 'Africa occidentale', 'east-africa': 'Africa orientale', 'central-africa': 'Africa centrale', 'southern-africa': 'Africa meridionale',
    'northern-america': 'America settentrionale', 'central-america': 'America centrale', caribbean: 'Caraibi',
    'south-america': 'Sud America',
    australasia: 'Australasia', melanesia: 'Melanesia', micronesia: 'Micronesia', polynesia: 'Polinesia',
  },
  es: {
    'western-europe': 'Europa Occidental', 'southern-europe': 'Europa Meridional', 'northern-europe': 'Europa del Norte', 'central-europe': 'Europa Central', 'eastern-europe': 'Europa Oriental',
    'east-asia': 'Asia Oriental', 'west-asia': 'Asia Occidental', 'south-asia': 'Asia Meridional', 'southeast-asia': 'Sudeste Asiático', 'central-asia': 'Asia Central',
    'north-africa': 'África del Norte', 'west-africa': 'África Occidental', 'east-africa': 'África Oriental', 'central-africa': 'África Central', 'southern-africa': 'África Austral',
    'northern-america': 'América Septentrional', 'central-america': 'América Central', caribbean: 'Caribe',
    'south-america': 'América del Sur',
    australasia: 'Australasia', melanesia: 'Melanesia', micronesia: 'Micronesia', polynesia: 'Polinesia',
  },
};

const STORAGE_KEY = 'mr_lang';

/**
 * 预渲染语言：**简体中文**。
 *
 * 这是「静态 HTML 里写死的那份文案」的语言，不等于访客最终看到的语言。
 * 首次来访（localStorage 里没有 mr_lang）时会按浏览器/系统语言协商一次，
 * 见 `detectLang()`；协商结果不是 zh-CN 时，Base.astro 会先把页面遮住再换文案，
 * 所以不会出现「先看一眼中文再跳成英文」。
 *
 * 换这个值时，下面三处硬编码的 'zh-CN' 必须一起改，否则「预渲染语言」与「运行时判定」
 * 会对不上，首屏会闪一次：
 *   · `layouts/Base.astro` 的 `<html lang>` 与内联脚本里的 DEFAULT
 *   · `layouts/Base.astro` 里 `L === 'zh-CN'` 那个「不必遮屏」的短路
 *   · 各页面取 `compact[...]` / `CONTINENT_LABELS[...]` 的键
 */
export const DEFAULT_LANG: Lang = 'zh-CN';

/**
 * 协商不出来时的兜底语言：**英语**。
 *
 * 注意这和 `DEFAULT_LANG` 不是一回事 —— 前者是「预渲染用什么语言」，
 * 后者是「一个说日语/俄语/葡萄牙语的访客该看什么」。给他中文他多半读不懂，
 * 给英语至少还有机会。中文环境会命中 zh，走不到这里。
 */
export const FALLBACK_LANG: Lang = 'en';

/** 静态 HTML 预渲染所用文案（即默认语言）；.astro 模板里的初始文案统一取自它 */
export const t0: Translation = TRANSLATIONS[DEFAULT_LANG];

const SUPPORTED_BASE: Record<string, Lang> = {
  en: 'en',
  cy: 'cy',
  fr: 'fr',
  de: 'de',
  it: 'it',
  es: 'es',
};

/**
 * 把一个 BCP 47 语言标签折成本站 8 种语言之一；对不上返回 null。
 *
 * 中文要分简繁：单看 `zh` 判不出来，靠脚本子标签（Hans/Hant）或地区（TW/HK/MO）。
 * 只看地区不看脚本会出错 —— `zh-Hans-HK` 是简体，`zh-Hant-CN` 是繁体。
 */
export function matchLang(tag: string): Lang | null {
  if (!tag) return null;
  const t = tag.toLowerCase().replace(/_/g, '-');
  const parts = t.split('-');
  if (parts[0] === 'zh') {
    if (parts.includes('hant')) return 'zh-TW';
    if (parts.includes('hans')) return 'zh-CN';
    return parts.includes('tw') || parts.includes('hk') || parts.includes('mo') ? 'zh-TW' : 'zh-CN';
  }
  return SUPPORTED_BASE[parts[0]] ?? null;
}

/**
 * 按「系统/浏览器语言偏好」协商出本站语言。
 *
 * 取 `navigator.languages` 里**第一个能对上**的，这是标准的语言协商顺序：
 * 用户把英语排在中文前面，就该给他英语，而不是因为列表里有中文就选中文。
 * 全对不上才退到 `FALLBACK_LANG`。
 */
export function detectLang(): Lang {
  if (typeof navigator === 'undefined') return DEFAULT_LANG;
  const list: string[] = [];
  if (Array.isArray(navigator.languages)) list.push(...navigator.languages);
  if (navigator.language) list.push(navigator.language);
  if (!list.length) return DEFAULT_LANG; // 拿不到任何信息：按站点本来面貌显示
  for (const tag of list) {
    const hit = matchLang(tag);
    if (hit) return hit;
  }
  return FALLBACK_LANG;
}

/**
 * 当前该用的语言：**显式选择 > 首帧脚本的协商结果 > 现场协商 > 预渲染语言**。
 *
 * 优先级里第二项 `window.__mrLang` 是 Base.astro 的 `<head>` 内联脚本写下的 ——
 * 它必须在首帧前算完（否则会闪），所以那段逻辑是内联复制的。这里优先读它，
 * 保证「遮屏判定用的语言」和「真正应用的语言」一定是同一个。
 */
export function getInitialLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // 只认「用户在切换器里主动选过」的语言；探测结果从不落盘
    if (saved && saved in TRANSLATIONS) return saved as Lang;
  } catch {
    /* 隐私模式：当没存过 */
  }
  const pre = (window as unknown as { __mrLang?: string }).__mrLang;
  if (pre && pre in TRANSLATIONS) return pre as Lang;
  return detectLang();
}

export function saveLang(lang: Lang) {
  if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, lang);
}

// 语言切换事件名：LanguageSwitcher 切换后派发，供 React 岛组件同步更新文案
export const LANG_CHANGE_EVENT = 'mr:lang-changed';

// 「用户主动切换」语言事件：仅当用户在切换器里手动选择语言时派发
// （区别于初始化、bfcache 恢复时的自动应用）——供生日彩蛋等需要「用户切换」语义的逻辑使用
export const LANG_USER_CHANGE_EVENT = 'mr:lang-user-changed';

// —— 「用户主动切换」的跨岛补同步 ——————————————————————————————
// Astro 会给每个 client:load 岛单独建 React root，各岛水合时序并不一致：
// 若用户在某个岛挂载前就切换了语言，事件会「打空」。故额外把这次动作记录在
// window 上（带时间戳），让晚挂载的岛在 mount 时补查一次。
declare global {
  interface Window {
    __mrUserLangChange?: { lang: Lang; at: number };
    /** Base.astro 的 <head> 内联脚本在首帧前算好的语言（显式选择或系统协商结果） */
    __mrLang?: string;
  }
}

/** 记录一次「用户主动切换语言」，并派发对应事件 */
export function notifyUserLangChange(lang: Lang) {
  if (typeof window === 'undefined') return;
  window.__mrUserLangChange = { lang, at: Date.now() };
  window.dispatchEvent(new CustomEvent(LANG_USER_CHANGE_EVENT, { detail: lang }));
}

/** 读取最近一次「用户主动切换语言」；超过 maxAgeMs 视为过期（避免站内跳转后误触发） */
export function readRecentUserLangChange(maxAgeMs = 15000): Lang | null {
  if (typeof window === 'undefined') return null;
  const r = window.__mrUserLangChange;
  if (!r || Date.now() - r.at > maxAgeMs) return null;
  return r.lang;
}

/** 读取当前生效语言：优先 DOM 上的 lang 属性，其次「已选 / 协商」的结果 */
export function getCurrentLang(): Lang {
  if (typeof document !== 'undefined') {
    const dom = document.documentElement.getAttribute('lang') as Lang | null;
    if (dom && dom in TRANSLATIONS) return dom;
  }
  return getInitialLang();
}

/** 取某语言文案（缺失时回退默认语言 = 英语） */
export function getTranslation(lang: Lang): Translation {
  return TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
}
