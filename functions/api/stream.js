// Cloudflare Pages Function —— 白名单 HTTP 流反向代理
//
// 背景：本站部署为 HTTPS。浏览器会拦截页面里的 http:// 音频（混合内容），
// 且新版 Chrome 还会把 http:// 自动升级成 https:// 后再失败，导致「仅有 HTTP 协议」
// 的电台流无法播放。本函数把这些 http 流经 Cloudflare 边缘转发为 HTTPS 同源地址。
//
// 安全：白名单由 scripts/gen-stream-allowlist.mjs 从站内数据生成（radios.json +
// regions/*.ts 里引用到的全部 http 流），不是任意地址就能代理，开不成开放代理。
// 用法：GET /api/stream?u=<encodeURIComponent(http:// 流地址)>
import { ALLOWED_URLS } from './stream-allowlist.js';

const ALLOWED = new Set(ALLOWED_URLS);

// ⚠️ UA 用「媒体播放器」而不是浏览器 UA：
// 部分 SHOUTcast 服务端会检测浏览器 UA 并返回 302 → 状态页（HTML）而不是音频流，
// 播放器 UA 才会拿到 200 + audio/mpeg。
const UA = 'WinampMPEG/5.09';
// 少数源站反过来只放行浏览器 UA（或对数据中心 IP 挑 UA），失败时再用它试一次。
const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

async function tryFetch(target, ua) {
  try {
    const res = await fetch(target, {
      headers: { 'User-Agent': ua, Accept: '*/*', 'Icy-MetaData': '0' },
      redirect: 'follow',
    });
    if (!res.ok) return null;
    const type = res.headers.get('content-type') || 'audio/mpeg';
    if (/^text\/html/i.test(type)) {
      try { await res.body?.cancel(); } catch { /* noop */ }
      return null;
    }
    return { res, type };
  } catch {
    return null;
  }
}

export async function onRequestGet({ request }) {
  const target = new URL(request.url).searchParams.get('u');

  if (!target || !ALLOWED.has(target)) {
    return new Response('Forbidden', { status: 403 });
  }

  const got = (await tryFetch(target, UA)) || (await tryFetch(target, BROWSER_UA));
  if (!got) {
    return new Response('Upstream unreachable', { status: 502 });
  }

  const headers = new Headers();
  headers.set('Content-Type', got.type);
  headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  headers.set('Access-Control-Allow-Origin', '*');

  // 直接返回上游响应体，Cloudflare 会流式转发，无需缓冲整个音频。
  return new Response(got.res.body, { status: 200, headers });
}
