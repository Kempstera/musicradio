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

export async function onRequestGet({ request }) {
  const target = new URL(request.url).searchParams.get('u');

  if (!target || !ALLOWED.has(target)) {
    return new Response('Forbidden', { status: 403 });
  }

  let upstream;
  try {
    upstream = await fetch(target, {
      headers: {
        'User-Agent': UA,
        Accept: '*/*',
        'Icy-MetaData': '0',
      },
      redirect: 'follow',
    });
  } catch {
    return new Response('Upstream unreachable', { status: 502 });
  }

  if (!upstream.ok) {
    return new Response(`Upstream error ${upstream.status}`, { status: 502 });
  }

  // 兜底：极少数流在异常情况下会回吐 HTML（状态页 / 拦截页）。
  // 与其把 HTML 当成音频喂给 <audio>（表现为「一直缓冲」），不如明确失败，
  // 让前端走它已有的「失联」提示与重试流程。
  const upstreamType = upstream.headers.get('content-type') || 'audio/mpeg';
  if (/^text\/html/i.test(upstreamType)) {
    return new Response('Upstream returned a non-audio page', { status: 502 });
  }

  const headers = new Headers();
  headers.set('Content-Type', upstreamType);
  headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  headers.set('Access-Control-Allow-Origin', '*');

  // 直接返回上游响应体，Cloudflare 会流式转发，无需缓冲整个音频。
  return new Response(upstream.body, { status: 200, headers });
}
