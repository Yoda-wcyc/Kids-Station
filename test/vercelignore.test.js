// vercelignore.test.js — 照 .vercelignore 模擬 vercel deploy 會上傳的檔案，確認內部 .md（migrate/CUTOVER.md、KEYS.md、各資料夾規格）不上線，
//   而搬家頁 migrate/in.html＋它引用的 js/css、頁面 fetch 的資料（ailab/levels/chNN.json、finance/data/cpi-tw.json）都還在。
// 用法：node test/vercelignore.test.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL vercelignore:', m); } };

// gitignore 語法的子集（vercel 用同一套）：# 註解、! 反向、/ 錨定、* ? **；最後一條符合的規則算數。
// shortcut: 不處理「父資料夾被排除後用 ! 救回子檔」的 git 細節；規則變複雜再換成 ignore 套件
const rules = fs.readFileSync(path.join(root, '.vercelignore'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#')).map(s => {
  const neg = s.startsWith('!'), p = (neg ? s.slice(1) : s).replace(/\/$/, '');
  const body = p.replace(/^\//, '').replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*\/|\*\*|\*|\?/g, t => ({ '**/': '(?:.*/)?', '**': '.*', '*': '[^/]*', '?': '[^/]' })[t]);
  return { neg, re: new RegExp((p.includes('/') ? '^' : '(?:^|/)') + body + '(?:/|$)') };
});
const ignored = rel => rules.reduce((hit, r) => r.re.test(rel) ? !r.neg : hit, false);

const deployed = new Set();
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = dir ? dir + '/' + e.name : e.name;
    if (e.name === '.git' || ignored(rel)) continue;
    if (e.isDirectory()) walk(rel); else deployed.add(rel);
  }
})('');

// 1. 規則本身
ok(ignored('migrate/CUTOVER.md') && ignored('migrate/KEYS.md') && ignored('README.md') && ignored('ailab/levels/FORMAT.md'), 'internal .md matched by .vercelignore');
ok(ignored('node_modules/x.js') && ignored('game/hero-world/src/main.js') && !ignored('game/hero-world/index.html'), 'existing rules still work');
// 2. 沒有任何 .md 會上線
const mds = [...deployed].filter(f => /\.md$/i.test(f));
ok(mds.length === 0, 'no .md deployed: ' + mds.join(', '));
ok(fs.existsSync(path.join(root, 'migrate/CUTOVER.md')) && fs.existsSync(path.join(root, 'migrate/KEYS.md')), 'migrate .md still exist locally');
// 3. 搬家頁和它引用的同站 js/css 都上線
ok(deployed.has('migrate/in.html'), 'migrate/in.html deployed');
const inHtml = fs.readFileSync(path.join(root, 'migrate/in.html'), 'utf8');
const refs = [...inHtml.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))"/g)].map(m => path.posix.normalize('migrate/' + m[1]));
ok(refs.length >= 5, 'migrate/in.html has js/css refs (' + refs.length + ')');
refs.forEach(r => ok(deployed.has(r), 'migrate/in.html ref deployed: ' + r));
// 4. 頁面 fetch 的資料都上線，且沒有頁面 fetch .md
const levels = fs.readdirSync(path.join(root, 'ailab/levels')).filter(f => /^ch\d+\.json$/.test(f));
ok(levels.length > 0, 'ailab levels exist');
levels.forEach(f => ok(deployed.has('ailab/levels/' + f), 'fetched level deployed: ' + f));
ok(deployed.has('finance/data/cpi-tw.json'), 'finance/data/cpi-tw.json deployed');
['manifest.webmanifest', 'icons/apple-touch-icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-512-maskable.png'].forEach(f => ok(deployed.has(f), 'PWA file deployed: ' + f));
[...deployed].filter(f => /\.(js|html)$/.test(f)).forEach(f => {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  ok(!/fetch\(\s*['"`][^'"`]*\.md\b/i.test(src), f + ' does not fetch a .md');
});
// 5. 測試與開發工具不上線（本機照跑，只是不上傳）
const DEV = ['test/smoke.js', 'test/vercelignore.test.js', '.gitignore', 'game/hero-world/.gitignore', 'migrate/gen-shells.js', 'vendor/build-three.mjs',
  'geo/tools/build-maps.js', 'geo/tools/topo.js', 'gept/tools/check.js', 'chinese/jh/check.js', 'english-reading/check.js', 'social7/check.js', 'game/hero-island/test.js'];
DEV.forEach(f => ok(ignored(f) && !deployed.has(f), 'dev file not deployed: ' + f));   // 根目錄 .gitignore 只在部署夾有，所以看規則不看檔案在不在
ok(!ignored('gept/vocab/moe2000.js') && !ignored('vendor/three-island.js') && !ignored('geo/maps/world.js'), 'build outputs / page-loaded data still deployed');
// 6. 每個上線頁面實際載入的同站 js/css/json（<script src>、<link href>、import、fetch 字面路徑）都還在
const dangling = [];
[...deployed].filter(f => /\.(html|js|mjs)$/.test(f)).forEach(f => {
  const src = fs.readFileSync(path.join(root, f), 'utf8'), dir = path.posix.dirname(f);
  const pat = /\.html$/.test(f) ? /(?:src|href)="([^"?#]+\.(?:js|mjs|css|json))[?#"]/g : /(?:\bimport\s*(?:[\w{}*,\s]+from\s*)?|\bimport\(\s*)['"](\.{1,2}\/[^'"?#]+)['"]/g;
  for (const m of src.matchAll(pat)) {
    if (/^(?:[a-z]+:|\/\/)/i.test(m[1]) || /['+]/.test(m[1])) continue;   // 外站、或 JS 拼出來的路徑（各資料夾整個上線，第 4 段另驗）
    const r = m[1].startsWith('/') ? m[1].slice(1) : path.posix.normalize(dir + '/' + m[1]);
    if (!deployed.has(r)) dangling.push(f + ' → ' + r + (fs.existsSync(path.join(root, r)) ? '（被 .vercelignore 排除）' : '（本機也沒有）'));
  }
});
if (dangling.length) console.log('info: refs missing locally too (not caused by .vercelignore):\n  ' + dangling.join('\n  '));
ok(dangling.every(d => d.endsWith('（本機也沒有）')), 'page-loaded js/css/json not excluded by .vercelignore: ' + dangling.filter(d => !d.endsWith('（本機也沒有）')).join('; '));

console.log(`vercelignore: ${pass} passed, ${fail} failed (${deployed.size} files deployed)`);
if (fail) process.exitCode = 1;
