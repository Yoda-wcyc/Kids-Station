// pwa.test.js — 加到主畫面／安裝成 App（2026-12-04）：manifest 合法、四個 PNG 圖示尺寸對、index.html 掛好 manifest 與 PNG apple-touch-icon、站內沒有註冊 service worker（每次上線要立刻更新）。
// 用法：node test/pwa.test.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL pwa:', m); } };

// 1. manifest
let m = {};
try { m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8')); } catch (e) { ok(false, 'manifest.webmanifest 不是合法 JSON：' + e.message); }
for (const k of ['name', 'short_name', 'start_url', 'scope', 'display', 'background_color', 'theme_color']) ok(typeof m[k] === 'string' && m[k], 'manifest 缺 ' + k);
ok(m.start_url === './' && m.scope === './' && m.display === 'standalone', 'start_url／scope＝./、display＝standalone');
const icons = Array.isArray(m.icons) ? m.icons : [];
ok(icons.some(i => i.sizes === '192x192') && icons.some(i => i.sizes === '512x512' && !i.purpose) && icons.some(i => i.sizes === '512x512' && i.purpose === 'maskable'), 'icons 要有 192、512、512 maskable');

// 2. 圖示：檔案在、PNG 檔頭（IHDR 寬高在 byte 16、20）跟 sizes 一致、≤ 30 KB
const png = f => { const b = fs.readFileSync(path.join(root, f)); return b.slice(1, 4).toString() === 'PNG' ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20), n: b.length } : null; };
const files = [...new Map([...icons.map(i => [i.src, i.sizes]), ['icons/apple-touch-icon-180.png', '180x180']])];
for (const [f, s] of files) {
  const p = fs.existsSync(path.join(root, f)) && png(f);
  ok(p && `${p.w}x${p.h}` === s, `${f} 要是 ${s} 的 PNG：${p ? p.w + 'x' + p.h : '沒有或不是 PNG'}`);
  ok(p && p.n <= 30 * 1024, `${f} ≤ 30 KB：${p && p.n}`);
}
ok(files.length === 4, '四個圖示檔');

// 3. index.html <head>
const head = fs.readFileSync(path.join(root, 'index.html'), 'utf8').split('</head>')[0];
ok(/<link rel="manifest" href="manifest\.webmanifest">/.test(head), 'index.html 有 manifest link');
ok(/<link rel="apple-touch-icon" href="icons\/apple-touch-icon-180\.png">/.test(head), 'index.html 的 apple-touch-icon 是 PNG');
ok(!/apple-touch-icon"[^>]*data:/.test(head), 'apple-touch-icon 不再用 data URI（iOS 不吃 SVG）');
ok(new RegExp(`<meta name="apple-mobile-web-app-title" content="${m.short_name}">`).test(head), 'apple-mobile-web-app-title＝manifest short_name');
ok(/<meta name="theme-color"/.test(head), 'index.html 有 theme-color');

// 3b. 分頁小圖示「學」（2026-12-04）：SVG＋32px PNG 備援在、首頁指向它們
const fsvg = path.join(root, 'icons/favicon.svg');
ok(fs.existsSync(fsvg) && /<svg[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(fs.readFileSync(fsvg, 'utf8')) && fs.readFileSync(fsvg, 'utf8').includes('學'), 'icons/favicon.svg 存在、是 SVG、字是「學」');
const f32 = fs.existsSync(path.join(root, 'icons/favicon-32.png')) && png('icons/favicon-32.png');
ok(f32 && f32.w === 32 && f32.h === 32, 'icons/favicon-32.png 要是 32x32 PNG');
ok(/<link rel="icon" href="icons\/favicon\.svg" type="image\/svg\+xml">/.test(head), 'index.html 的 icon 指向 icons/favicon.svg');
ok(/<link rel="icon" href="icons\/favicon-32\.png" sizes="32x32" type="image\/png">/.test(head), 'index.html 有 32px PNG 備援 icon');

// 4. 沒有 service worker：上線的 html/js 都不准 register
const SKIP = new Set(['node_modules', 'test', 'scratchpad', '.git', 'graphify-out', '考卷']);
const sw = [], ab = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(html|js|mjs)$/.test(e.name)) {
      const s = fs.readFileSync(f, 'utf8'), rel = path.relative(root, f);
      if (/serviceWorker\s*\.\s*register/.test(s)) sw.push(rel);
      // 舊的「AB」SVG data URI 分頁圖示要全換掉（game\ 有自己的圖示、不管）
      if (/\.html$/.test(e.name) && !/^game[\\/]/.test(rel) && s.includes('%3EAB%3C/text%3E')) ab.push(rel);
    }
  }
})(root);
ok(!sw.length, '不准註冊 service worker：' + sw.join(', '));
ok(!ab.length, '還有舊「AB」分頁圖示：' + ab.join(', '));

console.log(`pwa: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
