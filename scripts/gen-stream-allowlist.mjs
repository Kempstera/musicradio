// 生成边缘代理白名单：把「当前站内真的在用的 http:// 流」写进 functions/api/stream-allowlist.js
//
// 背景：站点是 HTTPS，浏览器会拦截页面里的 http:// 音频（混合内容）。少数电台只提供
// http 流，只能经 Pages Function 转成同源 HTTPS 才能播。代理不能开放成任意地址（会被
// 当成开放代理滥用），所以白名单必须来自站内数据本身 —— 这个脚本就是那把「唯一的钥匙」：
// 每次构建前扫一遍 radios.json 与 regions/*.ts，把引用到的 http:// 地址写成模块。
//
// 用法：node scripts/gen-stream-allowlist.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUT = join(ROOT, 'functions', 'api', 'stream-allowlist.js');

const urls = new Set();

const radios = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'radios.json'), 'utf8'));
for (const arr of Object.values(radios)) {
  if (!Array.isArray(arr)) continue;
  for (const s of arr) if (s.url?.startsWith('http://')) urls.add(s.url);
}

const dir = join(ROOT, 'src', 'data', 'regions');
for (const f of readdirSync(dir)) {
  if (!f.endsWith('.ts')) continue;
  const t = readFileSync(join(dir, f), 'utf8');
  for (const m of t.matchAll(/url: '(http:\/\/[^']+)'/g)) urls.add(m[1]);
}

const list = [...urls].sort();
const body =
  '// ⚠️ 本文件由 scripts/gen-stream-allowlist.mjs 生成，请勿手改。\n' +
  '// 内容 = 站内 radios.json 与 regions/*.ts 当前引用到的全部 http:// 流地址。\n' +
  `export const ALLOWED_URLS = ${JSON.stringify(list, null, 2)};\n`;

writeFileSync(OUT, body);
console.log(`stream-allowlist.js 已生成：${list.length} 条 http 流`);
