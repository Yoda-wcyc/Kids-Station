// test/own-mark.test.js — © 版權標註（2026-12-24）：每一頁剛好一行、文字一樣；migrate/ 三頁沒有；第三方授權與來源文字都還在。用法：node test/own-mark.test.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\?v=[0-9a-f]+/g, '');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL own-mark:', m); } };
const TEXT = '© 尤達研究工作室（Yoda Research）　本站程式、版面與自編內容，著作權屬尤達研究工作室或合法授權人所有；課本名稱、第三方素材與公開資料屬各自權利人。';
const HOME = TEXT.replace('　本站', '　統一編號 61567360　本站');   // 首頁那行多了統一編號（純文字）
const SKIP = new Set(['node_modules', 'test', '_demo', 'src', '_build', '考卷', 'scratchpad', 'graphify-out', '.git', '.vercel', '.claude']);
const pages = []; (function walk(d) { for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) { const r = d + e.name; if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(r + '/'); } else if (r.endsWith('.html') && !e.name.startsWith('講義_')) pages.push(r); } })('');
const NONE = /^migrate\//, NOJS = /^game\/scratch-td\//;   // NOJS＝有標註但不載 yoda-own.js：Scratch 講義（離線也能用的單檔）

ok(pages.length >= 110, '頁數 ' + pages.length);
pages.forEach(p => {
  const h = read(p), m = [...h.matchAll(/<p\b[^>]*\bdata-yoda-own\b[^>]*>([^<]*)<\/p>/g)], js = (h.match(/yoda-own\.js/g) || []).length;
  if (NONE.test(p)) return ok(!m.length && !js, p + ' 不該有標註');
  ok(m.length === 1 && m[0][1] === (p === 'index.html' ? HOME : TEXT), `${p} 要剛好一行標註、文字一字不差（${m.length} 行）`);
  if (NOJS.test(p)) return ok(!js, p + ' 不載 yoda-own.js');
  const s = /<script>if\(window\.top===window\)\{window\.__yodaOwnNoMark=window\.__yodaOwnNoLine=1;[^<]*yo\.src="((?:\.\.\/)*yoda-own\.js)";document\.head\.append\(yo\)\}<\/script>/.exec(h);
  ok(js === 1 && s && s.index > m[0].index && path.posix.join(path.posix.dirname(p), s[1]) === 'yoda-own.js', p + ' 標註後面載 yoda-own.js（路徑對、iframe 裡不載）');
});
ok(read('yoda-own.js').includes("SHORT='© 尤達研究工作室（Yoda Research）版權所有'"), 'yoda-own.js 用登記的商號名稱');
// 會重畫的三處：把 HTML 裡那一行留著
ok(/own = sheet\.querySelector\('\[data-yoda-own\]'\)/.test(read('comics/comic.js')) && read('comics/comic.js').includes('if (own) sheet.append(own);'), 'comic.js 重畫時留著標註');
ok(read('subjects.css').includes('html.frame-mode [data-yoda-own]{display:none}'), '從首頁開科目時，首頁那行收起來（看裡面那頁的）');
ok(read('paper/print.js').includes("app.querySelector('.head,.sub').after(own)"), 'print.js 標註放卷頭下面');
ok(/own = s\.querySelector\('\[data-yoda-own\]'\)/.test(read('game/hero-island/game.js')), '勇者島標題畫面留著標註');
// 標註不能跑進題庫、朗讀文字
(function data(d) { for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) { const r = d + e.name; if (e.isDirectory()) { if (!SKIP.has(e.name)) data(r + '/'); } else if (/(^|\/)data\/.*\.js(on)?$/.test(r)) { if (read(r).includes('data-yoda-own') || read(r).includes(TEXT)) ok(false, r + ' 題庫裡不能有標註'); else pass++; } } })('');
// 第三方授權、來源、原本的條款文字都還在
[['gept/vocab/octanove-c1.js', 'Creative Commons Attribution-ShareAlike 4.0'], ['gept/vocab/cefrj.js', 'The copyright belongs to Tono Laboratory'], ['gept/gept.js', 'CC BY-SA 4.0'],
  ['geo/maps/tw.js', 'Natural Earth'], ['geo/maps/world.js', 'Natural Earth'], ['game/hero-world/assets/LICENSES.txt', 'MIT License'], ['game/kids-town/assets/LICENSES.txt', 'MIT License'], ['ailab/assets/LICENSES.txt', 'Apache License 2.0'],
  ['vendor/three-island.js', 'MIT'], ['nocopy.js', '全部 MIT'], ['finance/timemachine.js', '資料來源'], ['app.js', '著作權屬原作者與出版社'],
  ['terms.html', '著作權屬於尤達研究工作室（Yoda Research）或合法授權人所有'], ['terms.html', '的名稱與著作權，屬於各自的權利人']]
  .forEach(([f, t]) => ok(read(f).includes(t), `${f} 的「${t}」還在`));
console.log(`own-mark: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
