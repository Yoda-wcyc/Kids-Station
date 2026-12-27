// chinese-reading.test.js — 國語〈閱讀素養〉資料與規則檢查（2026-11-01；2026-12-03 第二批 200 篇＋單檔驗收）
// 用法：node test/chinese-reading.test.js（smoke.js 也會跑）；單檔驗收 node test/chinese-reading.test.js set7（只查 set7.js，要 20 篇寫齊）
// - 目錄（chinese/data/catalog.js）：300 篇、每級 75 篇、id 唯一、主題不撞、作者分檔對得上、上線（READY）篇都有標題
// - 每一篇（chinese/data/set0～set15.js；缺檔＝未上線）：資料格式、字數、四個 PIRLS 層次都有、題數、篇內 d 由小到大、單選只有一個正解、
//   選項長度不洩答、開放題有參考答案＋評分要點、篇／題 id 唯一、寫在目錄指定的檔案裡（規格：kids-member/docs/CHINESE_READING_SPEC.md）
// - 規則：解鎖門檻、完成條件（自動判分 ≥ 70%＋開放題都寫）、錯題 id
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ZR = require(path.join(root, 'chinese', 'reading-core.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL chinese-reading:', m); } };

// 目錄（2026-12-03 第二批：300 篇、每級 75；set6～set15 每檔 20 篇、每級 5 篇）
// 單檔驗收：node test/chinese-reading.test.js set7 → 只查目錄＋set7.js，而且要 20 篇寫齊才算過（作者交稿用）
const ONE = (/^set(\d+)$/.exec(process.argv.find(x => /^set\d+$/.test(x)) || '') || [])[1];
const LIVE = require(path.join(root, 'chinese', 'data', 'catalog.js')), CAT = LIVE.ALL, READY = LIVE.READY;
ok(CAT.length === 300, 'catalog has 300 slots: ' + CAT.length);
[1, 2, 3, 4].forEach(lv => ok(CAT.filter(c => c.lv === lv).length === 75, 'catalog L' + lv + ' = 75'));
ok(new Set(CAT.map(c => c.id)).size === 300, 'catalog ids unique');
ok(CAT.every(c => /^zh[1-4]-\d\d$/.test(c.id) && ZR.GENRES.includes(c.genre) && c.domain.length && c.domain.length <= 3 && c.domain.every(d => ZR.DOMAINS.includes(d)) && c.topic && c.set >= 0 && c.set <= 15), 'catalog rows well-formed');
ok(new Set(CAT.map(c => c.topic.replace(/（.*?）/g, ''))).size === 300, 'catalog topics distinct');
ok([1, 2, 3, 4].every(lv => CAT.filter(c => c.lv === lv && c.set <= 5).map(c => +c.id.slice(4)).join() === Array.from({ length: 25 }, (_, i) => i + 1).join() && CAT.filter(c => c.lv === lv && c.set >= 6).map(c => +c.id.slice(4)).sort((a, b) => a - b).join() === Array.from({ length: 50 }, (_, i) => i + 26).join()), 'first batch zhL-01～25 untouched, second batch zhL-26～75');
const perSet = Array.from({ length: 16 }, (_, s) => CAT.filter(c => c.set === s).length);
ok(perSet[0] === 5 && perSet.slice(1, 6).every(n => n === 19) && perSet.slice(6).every(n => n === 20), 'set0 = 5 samples, set1–5 = 19 each, set6–15 = 20 each: ' + perSet);
[1, 2, 3, 4, 5].forEach(s => ok([1, 2, 3, 4].every(lv => CAT.some(c => c.set === s && c.lv === lv)), 'author set' + s + ' covers all four levels'));
for (let s = 6; s <= 15; s++) { const r = CAT.filter(c => c.set === s), g = {}; r.forEach(c => { g[c.genre] = (g[c.genre] || 0) + 1; });
  ok([1, 2, 3, 4].every(lv => r.filter(c => c.lv === lv).length === 5) && Object.keys(g).length >= 8 && Math.max(...Object.values(g)) <= 4, 'set' + s + ': 5 per level, ≥ 8 genres, no genre > 4: ' + JSON.stringify(g)); }
ok(CAT.filter(c => c.lv === 4).every(c => c.genre !== '說明文'), 'L4 rows are comparison/argument genres');
// 上線（READY）：set0～5 一定在；上線篇都有標題；require() 給的是上線篇
ok([0, 1, 2, 3, 4, 5].every(s => READY.includes(s)) && READY.every(s => s >= 0 && s <= 15), 'READY has set0–5: ' + READY);
ok(LIVE.length === CAT.filter(c => READY.includes(c.set)).length && LIVE.every(c => c.live && c.title) && CAT.filter(c => !c.live).every(c => !c.title), 'live rows = READY sets, every live row has a title, not-live rows have none');
// 上線篇數改了，這兩個常數要跟著改（沒載入目錄的頁面用）
ok(new RegExp('READ_N = \\{ zh: ' + LIVE.length + ',').test(fs.readFileSync(path.join(root, 'kids-daily.js'), 'utf8')) && new RegExp('ZH_TOTAL = ' + LIVE.length + ';').test(fs.readFileSync(path.join(root, 'assistant-core.js'), 'utf8')), 'kids-daily.js READ_N.zh and assistant-core.js ZH_TOTAL = live count ' + LIVE.length);

// 每個資料檔各自載入：篇要寫在目錄指定的檔案裡；缺檔／沒寫完的篇＝還沒上線（READY 的檔一定要齊）
// 全部模式：沒上線的檔（作者寫到一半）只印問題數、不算失敗（smoke 才不會被寫到一半的檔弄壞）；單檔模式（setN）一律嚴格
const all = [];
for (let s = 0; s <= 15; s++) {
  if (ONE != null && s !== +ONE) continue;
  const f = path.join(root, 'chinese', 'data', 'set' + s + '.js'), want = CAT.filter(c => c.set === s);
  if (!fs.existsSync(f)) { ok(!READY.includes(s) && ONE == null, 'data file exists: set' + s + '.js' + (READY.includes(s) ? '（READY 裡有它）' : '')); continue; }
  const strict = READY.includes(s) || ONE != null, warn = [], chk = strict ? ok : (c, m) => { if (!c) warn.push(m); };
  const ctx = { window: {} }; vm.createContext(ctx);
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: 'set' + s + '.js' }); } catch (e) { chk(false, 'set' + s + '.js 語法錯誤：' + e.message); if (warn.length) console.log('set' + s + '.js（未上線）：' + warn[0]); continue; }
  const arts = ctx.window.DATA_ZH || [];
  arts.forEach(a => { const c = CAT.find(x => x.id === a.id); chk(c && c.set === s, a.id + ' belongs in set' + (c ? c.set : '?') + '.js, found in set' + s + '.js'); });
  const miss = want.filter(c => !arts.some(a => a.id === c.id)).map(c => c.id);
  if (READY.includes(s) || ONE != null) ok(!miss.length, 'set' + s + '.js 寫齊 ' + want.length + ' 篇（還缺 ' + miss.length + ' 篇：' + miss.join('、') + '）');
  else if (miss.length) console.log('set' + s + '.js（未上線）：已寫 ' + (want.length - miss.length) + ' / ' + want.length + ' 篇');
  if (READY.includes(s)) arts.forEach(a => { const c = CAT.find(x => x.id === a.id); ok(!c || c.title === a.title, a.id + '：catalog.js TITLE 要跟文章標題一樣（' + (c && c.title) + ' ≠ ' + a.title + '）'); });
  else if (!miss.length) console.log('set' + s + '.js 寫齊了；校對完要上線：catalog.js READY 加 ' + s + '，TITLE 貼這幾行：\n' + arts.map(a => "    '" + a.id + "': '" + a.title.replace(/'/g, "\\'") + "',").join('\n'));
  if (strict) all.push(...arts);
  else { ZR.validateAll(CAT, arts).forEach(e => warn.push(e)); if (warn.length) console.log('set' + s + '.js（未上線）：' + warn.length + ' 個問題，跑 node test/chinese-reading.test.js set' + s + ' 看細節'); }
}
const errs = ZR.validateAll(CAT, all);
errs.forEach(e => ok(false, e));
ok(!errs.length, 'all articles valid (' + all.length + ' articles)');
if (ONE == null) {
// 樣本 5 篇：L1、L2 各 1、L3 2（含表格或圖）、L4 1（多文本）
const S = all.filter(a => CAT.find(c => c.id === a.id).set === 0);
ok(S.length === 5 && [1, 2, 3, 3, 4].join() === S.map(a => a.lv).sort().join(), 'samples: L1, L2, L3×2, L4');
ok(S.some(a => a.lv === 3 && a.body.some(b => b.table) && a.body.some(b => b.svg)), 'a sample L3 has a table and a chart');
// 篇內題 id 唯一，錯題庫 id（篇:題）全站唯一
const mk = all.flatMap(a => a.qs.map(q => ZR.mkId(a, q)));
ok(new Set(mk).size === mk.length && mk.every(id => id.length <= 200), 'mistake ids unique and ≤ 200 chars');
// 字數範圍（樣本實際字數印出來）
console.log('chinese samples word count: ' + S.map(a => a.id + ' ' + ZR.wordCount(a) + '字/' + a.qs.length + '題').join('、'));

// 檢查器本身會擋下錯的資料
const base = JSON.parse(JSON.stringify(S.find(a => a.lv === 1)));
const bad = (fn, re, m) => { const a = JSON.parse(JSON.stringify(base)); fn(a); const e = ZR.validate(a); ok(e.some(x => re.test(x)), 'validator catches: ' + m + ' → ' + e.join(' / ')); };
bad(a => { a.qs[0].a = 7; }, /正解索引/, 'mc answer out of range');
bad(a => { a.qs[0].opts[1] = a.qs[0].opts[0]; }, /選項重複/, 'duplicate options');
bad(a => { a.qs[0].opts[0] = '仁愛國小站就在我們家的門口旁邊'; }, /洩答/, 'correct option much longer');
bad(a => { a.qs = a.qs.filter(q => q.p !== 3); }, /詮釋整合/, 'missing PIRLS level');
bad(a => { a.qs.reverse(); }, /由小到大/, 'd not ascending');
bad(a => { delete a.qs[6].rubric; }, /評分要點/, 'open without rubric');
bad(a => { delete a.qs[6].ref; }, /參考答案/, 'open without reference answer');
bad(a => { a.qs[1].id = 'q1'; }, /id 重複/, 'duplicate question id');
bad(a => { a.body = a.body.slice(0, 2); }, /字數/, 'too short');
bad(a => { a.qs = a.qs.slice(0, 4).concat(a.qs.slice(6)); }, /題數|自動判分/, 'too few questions');
bad(a => { a.body.push({ svg: '<svg viewBox="0 0 1 1"><script>x()</script></svg>', cap: 'x', alt: 'x' }); }, /script/, 'svg with script');
bad(a => { a.genre = '記敘文 '; }, /genre/, 'genre not in list');
ok(ZR.validateAll(CAT, [base, base]).some(e => /重複/.test(e)), 'validator catches duplicate article id');

// 規則：解鎖（前一級完成 min(5, 篇數)）、完成（自動判分 ≥ 70%＋開放題都寫 ≥ 5 字）
const arts = [1, 1, 1, 1, 1, 1, 2, 2, 3].map((lv, i) => ({ id: 'zh' + lv + '-0' + i, lv }));
const doneSet = s => id => s.includes(id);
ok(ZR.unlocked(1, arts, doneSet([])) && !ZR.unlocked(2, arts, doneSet([])), 'L1 open, L2 locked at start');
ok(!ZR.unlocked(2, arts, doneSet(['zh1-00', 'zh1-01', 'zh1-02', 'zh1-03'])) && ZR.unlocked(2, arts, doneSet(['zh1-00', 'zh1-01', 'zh1-02', 'zh1-03', 'zh1-04'])), 'L2 opens after 5 L1 done');
ok(!ZR.unlocked(3, arts, doneSet(['zh2-06'])) && ZR.unlocked(3, arts, doneSet(['zh2-06', 'zh2-07'])), 'only 2 L2 articles → need both');
ok(ZR.unlocked(2, [{ id: 'zh1-01', lv: 1 }], doneSet(['zh1-01'])), 'one L1 article (phase 1) → doing it opens L2');
const st = (type, done, right, text) => ({ q: { type }, done, right, text });
const g1 = ZR.grade([st('mc', 1, 1), st('mc', 1, 1), st('tf', 1, 1), st('mc', 1, 1), st('mc', 1, 0), st('mc', 1, 0), st('open', 1, 0, '我覺得要注意螢幕')]);
ok(!g1.pass && g1.pct === 67, '4/6 = 67% → not done: ' + JSON.stringify(g1));
const g2 = ZR.grade([st('mc', 1, 1), st('mc', 1, 1), st('tf', 1, 1), st('mc', 1, 1), st('mc', 1, 1), st('mc', 1, 0), st('open', 1, 0, '我覺得要注意螢幕')]);
ok(g2.pass && g2.pct === 83 && g2.n === 6 && g2.ok === 5, '5/6 + open written → done');
ok(!ZR.grade([st('mc', 1, 1), st('mc', 1, 1), st('tf', 1, 1), st('mc', 1, 1), st('mc', 1, 1), st('open', 1, 0, '不知道')]).pass, 'open answer shorter than 5 chars → not done');
ok(!ZR.grade([st('mc', 1, 1), st('mc', 1, 1), st('tf', 1, 1), st('mc', 1, 1), st('mc', 0, 0), st('open', 1, 0, '我覺得要注意螢幕')]).pass, 'unanswered question → not done');
// 2026-12-03 ⭐ 學會了的題排到最後（穩定）
{ const qs = [{ id: 'q1' }, { id: 'q2' }, { id: 'q3' }, { id: 'q4' }], n = { q1: 2, q3: 5, q4: 1 };
  ok(ZR.learnedLast(qs, q => n[q.id] || 0).map(q => q.id).join() === 'q2,q4,q1,q3' && ZR.learnedLast(qs, () => 0) .map(q => q.id).join() === 'q1,q2,q3,q4' && !ZR.learnedLast(null, () => 0).length, 'learnedLast: learned (≥ 2) last, stable');
  ok(fs.readFileSync(path.join(root, 'chinese', 'reading.js'), 'utf8').includes('items: ZR.learnedLast(a.qs, function (q) { return okN(ZR.mkId(a, q)); })'), 'reading.js: round puts learned questions last'); }
const a1 = S.find(a => a.lv === 1), p = ZR.mkP(a1, a1.qs[0]);
ok(ZR.mkId(a1, a1.qs[0]) === 'zh1-01:q1' && p.a === 'zh1-01' && p.q === 'q1' && p.ans === '仁愛國小' && JSON.stringify(p).length < 600, 'mistake entry: id = 篇:題, small p');

}
// 底部那顆（jumpBtn）：題目區＝下一題還沒寫的、還在文章＝回到題目、全寫完＝看結果而且不是主按鈕
{ const cls = new Set(['btn', 'primary']), b = { textContent: '', classList: { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)) } }; let top = 900;
  const old = [global.document, global.innerHeight]; global.innerHeight = 1000; global.document = { querySelector: () => b, getElementById: () => ({ getBoundingClientRect: () => ({ top }) }) };
  const go = (t, items) => { top = t; ZR.jumpBtn(items); return b.textContent.replace(/^\S+ /, '') + (cls.has('primary') ? '*' : ''); };
  ok([go(900, [{ done: true }, {}]), go(-50, [{ done: true }, {}]), go(-50, [{ done: true }, { done: true }])].join() === '回到題目*,下一題還沒寫的*,看結果', 'jumpBtn: ' + b.textContent);
  [global.document, global.innerHeight] = old; }
console.log(`chinese-reading${ONE != null ? ' set' + ONE : ''}: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
