// favicon.test.js — 分頁小圖示統一「學」（2026-12-04）：game\ 以外的 html，rel=icon 只准指向 icons/favicon.svg／favicon-32.png（相對路徑深度要對、檔案要在）或「學」字 data URI；不准再有表情符號 favicon。
// 用法：node test/favicon.test.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL favicon:', m); } };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name), r = path.relative(root, p).replace(/\\/g, '/');
  if (e.isDirectory()) return /^(game|node_modules|test|\.|scratchpad|graphify-out)/.test(r) || e.name.startsWith('.') ? [] : walk(p);
  return e.name.endsWith('.html') ? [r] : [];
});
let n = 0;
for (const f of walk(root)) {
  const s = fs.readFileSync(path.join(root, f), 'utf8');
  for (const [, , href] of s.matchAll(/<link\b[^>]*\brel=["'](?:shortcut )?icon["'][^>]*\bhref=(["'])(.*?)\1/gi)) {
    n++;
    if (href.startsWith('data:')) { ok(decodeURIComponent(href).includes('學'), `${f} 的 data URI favicon 不是「學」：${href.slice(0, 80)}`); continue; }
    ok(/(^|\/)icons\/favicon(\.svg|-32\.png)$/.test(href), `${f} 的 favicon 沒指向 icons/favicon.*：${href}`);
    ok(fs.existsSync(path.join(root, path.dirname(f), href)), `${f} 的 favicon 路徑不存在：${href}`);
  }
}
ok(n >= 40, `應掃到 ≥40 個 icon link，實際 ${n}`);
console.log(`favicon: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
