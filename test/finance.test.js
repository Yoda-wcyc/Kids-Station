// test/finance.test.js — 💰 小小巴菲特（finance/）資料與頁面檢查（2026-12-02 上架 20 單元）。node test/finance.test.js（smoke 也會跑）
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..'), F = path.join(root, 'finance');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
global.QuizKit = require(path.join(root, 'quizkit.js'));
const Fin = require(path.join(F, 'finance.js'));
const ctx = { window: {} }; vm.createContext(ctx);

const units = fs.readdirSync(path.join(F, 'data')).filter(f => /^f[1-4]u[1-6]\.js$/.test(f));
const IDS = [[1, 4], [2, 5], [3, 6], [4, 5]].reduce((a, [l, n]) => a.concat(Array.from({ length: n }, (_, i) => 'f' + l + 'u' + (i + 1))), []);
ok(units.length === 20 && IDS.every(id => units.includes(id + '.js')), 'all 20 unit data files exist');
units.forEach(f => vm.runInContext(readN(path.join(F, 'data', f)), ctx));
Object.values(ctx.window.FIN_DATA).forEach(u => {
  const e = Fin.check(u);
  ok(!e.length, u.id + ' data check: ' + e.join('；'));
  // 漫畫：泡泡 ≤36 字、一格 ≤4 個泡泡；不准外部網址
  u.comic.pages.forEach((p, pi) => p.panels.forEach((c, ci) => {
    ok((c.bubbles || []).length <= 4, u.id + ' p' + pi + 'c' + ci + ' ≤4 bubbles');
    (c.bubbles || []).forEach(b => ok(b.t.replace(/\s/g, '').length <= 36, u.id + ' bubble ≤36 字: ' + b.t));
  }));
  ok(!/https?:|<img|\.png|\.jpg/.test(JSON.stringify(u)), u.id + ' no external images/urls in data');
  ok(u.exam[4].d === 3 && /說法/.test(u.exam[4].q), u.id + ' exam q5 is the judgement question');
  // 題目文字：不准提真實個股、行情
  ok(!/台積電|鴻海|蘋果公司|股價|大盤|加權指數/.test(JSON.stringify(u)), u.id + ' no real stocks or market talk');
});
// calc 判分
const cq = { type: 'calc', a: 60 };
ok(Fin.calcOk(cq, '60') && Fin.calcOk(cq, ' ６０ ') && Fin.calcOk(cq, '60元') && Fin.calcOk(cq, '６０ 元') && !Fin.calcOk(cq, '61') && !Fin.calcOk(cq, '61元') && !Fin.calcOk(cq, '60個') && !Fin.calcOk(cq, '元') && !Fin.calcOk(cq, ''), 'calc: integers incl. full-width and a trailing 元, nothing else');
// 及格訊息：每單元自己的 passMsg（QA #7）
Object.values(ctx.window.FIN_DATA).forEach(u => ok(typeof u.passMsg === 'string' && u.passMsg.length >= 8 && u.passMsg.length <= 40, u.id + ' passMsg: ' + u.passMsg));
ok(new Set(Object.values(ctx.window.FIN_DATA).map(u => u.passMsg)).size === 20, 'passMsg differs per unit');
// check 抓得到壞資料
const bad = JSON.parse(JSON.stringify(ctx.window.FIN_DATA.f1u1)); bad.prac[3].d = 1; bad.prac[2].d = 3; bad.exam[1].q = '利率 2% 是多少';
ok(Fin.check(bad).some(m => /由易到難/.test(m)) && Fin.check(bad).some(m => /百分率/.test(m)), 'check catches difficulty order and percent');
// 頁面：每頁 <head> 載 ../nocopy.js；沒有被任何入口連到（樣品不掛入口）
fs.readdirSync(F).filter(f => f.endsWith('.html')).forEach(f => {
  const h = readN(path.join(F, f));
  ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(h.slice(0, h.indexOf('</head>'))), 'finance/' + f + ' loads ../nocopy.js in <head>');
});
// 2026-12-02 家長要學習島上看得到：入口＝學習島那一座島（subjects.js ACTS.finance＋KidsIslandsExtra）＋每日清單「財商 1 單元」（kids-daily.js）；首頁科目卡、分頁列、課程地圖不接
['index.html', 'app.js', 'map.html'].forEach(f => ok(!/finance\//.test(readN(path.join(root, f))), 'no entry to finance/ from ' + f));
{ const sj = readN(path.join(root, 'subjects.js')); ok(!/k: 'finance'/.test(sj.match(/const SUBJ = \[(.*)\];/)[1]) && /finance: \[\{ id: 'f1u1'/.test(sj) && sj.includes("href: 'finance/index.html'"), 'finance only on the island (ACTS, with the hub card), not a subject tab/card'); }
// 上架（2026-12-02）：finance/index.html 20 單元都是連結、標題跟資料檔一樣；四個模擬入口卡都可以點
{ const h = readN(path.join(F, 'index.html')), D = ctx.window.FIN_DATA;
  const L = JSON.parse('[' + h.match(/var L = \[([\s\S]*?)\n  \];/)[1].replace(/\/\/[^\n]*/g, '').replace(/'/g, '"') + ']');
  ok(L.length === 4 && L.every((lv, i) => lv[1].every((t, j) => D['f' + (i + 1) + 'u' + (j + 1)] && D['f' + (i + 1) + 'u' + (j + 1)].title === t)) && L.reduce((n, lv) => n + lv[1].length, 0) === 20, 'index lists 20 units with the data titles');
  ok(!/準備中<\/small><\/div>'[^\n]*unit\.html|READY/.test(h) && /var id = 'f' \+ \(i \+ 1\) \+ 'u' \+ \(j \+ 1\);\n\s*return '<a class="fh-u" href="unit\.html\?u=' \+ id/.test(h), 'every unit is a link (no 準備中 gate)');
  ok(/kids-home\.js/.test(h) && /finTimes\(kd, id\)/.test(h) && /syncmerge\.js[\s\S]*kids-daily\.js[\s\S]*var L = \[/.test(h), 'index: 有「← 回學習站」；做過的單元標已完成（先載 syncmerge、kids-daily）');
  ['jars.html', 'boss.html', 'stocktown.html', 'timemachine.html', 'scam.html'].forEach(f => ok(h.includes("['" + f + "'") && fs.existsSync(path.join(F, f)), 'index card links ' + f)); }
// 單元頁接學習幣＋每日清單：syncmerge 在 head、資料之後載 kids-auth → kids-coins → kids-daily → sync（daily-stats.test 也會對）
{ const h = readN(path.join(F, 'unit.html')), at = s => h.indexOf(s);
  ok(at('../syncmerge.js') > 0 && at('../syncmerge.js') < at('</head>') && at('finance.js"') < at('../kids-auth.js') && at('../kids-auth.js') < at('../kids-coins.js') && at('../kids-coins.js') < at('../kids-daily.js') && at('../kids-daily.js') < at('../sync.js'), 'unit.html loads syncmerge, kids-auth, kids-coins, kids-daily, sync');
  ok(/\.fi-back\{[^}]*min-height:44px/.test(h), 'back link ≥44px (QA #14)');
  const js = readN(path.join(F, 'finance.js'));
  ok(js.includes("root.KidsCoins.answer(!!ok, 'finance')") && js.includes("KidsDaily.rec('finance', !!ok, null, q ? okN(q.id) : 0, null, q && unitOfQ(q.id) ? { id: 'fin:' + unitOfQ(q.id)") && js.includes('if (ok && q) okBump(q.id);') && js.includes("finStep(u.id, 'c')") && js.includes("finStep(u.id, 'p')") && js.includes('root.KidsDaily.finUnit(id)'), 'finance.js: each answer → coins tick + daily rec; comic end + quiz pass → finUnit');
  ok(/Date\.now\(\) < hold/.test(js) && /hold = Date\.now\(\) \+ 350/.test(js), 'double tap guard 350ms after a question change (QA #2)');
  ok(js.includes('esc(u.passMsg'), 'pass message reads u.passMsg (QA #7)'); }
// 📕 錯題本（2026-12-02，FINANCE_SPEC §6）：id＝單元＋題號、300 題不重複；p＝{u, s≤60}；重練用 id 找回原題；未畢業最多 60 題
{ const D = ctx.window.FIN_DATA, all = Object.values(D).reduce((a, u) => a.concat(u.prac, u.exam), []), KMc = require(path.join(root, 'kids-mistakes.js'))._core;
  ok(all.length === 300 && new Set(all.map(q => q.id)).size === 300 && all.every(q => Fin.unitOfQ(q.id) && D[Fin.unitOfQ(q.id)].prac.concat(D[Fin.unitOfQ(q.id)].exam).includes(q)), 'question ids unique, unit derivable from id');
  ok(all.every(q => { const p = Fin.mkP(q); return p.u === Fin.unitOfQ(q.id) && p.s.length <= 60 && p.s === q.q.slice(0, 60); }), 'mistake p = {u, s ≤ 60}');
  ok(Fin.unitOfQ('f1u1-p03') === 'f1u1' && Fin.unitOfQ('f4u5-t5') === 'f4u5' && Fin.unitOfQ('fin:f1u1-p03') === '' && Fin.unitOfQ('f5u1-p01') === '', 'unitOfQ');
  const live = [{ id: 'f2u3-t2' }, { id: 'f1u1-p03' }, { id: 'f9u9-p01' }, { id: 'f1u1-p99' }, { id: 'f1u2-p01' }];
  ok(Fin.mkQs(live, D, 30).map(q => q.id).join() === 'f2u3-t2,f1u1-p03,f1u2-p01' && Fin.mkQs(live, D, 1).length === 1 && Fin.mkQs(live, { f1u1: D.f1u1 }, 30).map(q => q.id).join() === 'f1u1-p03', 'mkQs: keeps order, skips unknown ids / units not loaded, max');
  ok(KMc.SUBJ.includes('finance') && /MK_SUBJ = \[[^\]]*'finance'/.test(readN(path.join(root, 'syncmerge.js'))) && KMc.MAX_FIN === 60 && !KMc.SPACED.includes('finance'), 'finance is a mistakes subject (kids-mistakes + syncmerge), 3-in-a-row, max 60 live');
  const b = {}; all.slice(0, 70).forEach((q, i) => KMc.mark(b, q.id, false, Fin.mkP(q), 1000 + i)); KMc.cap(b, '', KMc.MAX_FIN, 5000);
  ok(KMc.liveList(b).length === 60 && b[all[0].id].d === 1 && !b[all[69].id].d, 'cap: 70 wrong → oldest 10 tombstoned, 60 live');
  ['counted', 'counted', 'graduated'].forEach((r, i) => ok(KMc.mark(b, all[69].id, true, null, 6000 + i) === r, 'graduate after 3 right #' + i));
  const js = readN(path.join(F, 'finance.js')), h = readN(path.join(F, 'unit.html'));
  ok(js.includes("root.KidsMistakes.record('finance', q.id, !!ok, ok ? null : mkP(q))") && js.includes("coinRound('finance:mistakes'") && !/sessionStorage/.test(js), 'finance.js: every answer → kids_mistakes.finance; mistakes round → practice_round finance:mistakes; no sessionStorage book');
  ok(js.includes("type: 'finance_unit', item: 'finance:unit:' + id"), 'finance.js: unit done → coins finance_unit');
  ok(h.indexOf('../kids-mistakes.js') > 0 && h.indexOf('../kids-mistakes.js') < h.indexOf('finance.js"') && /mistakes=1/.test(h) && h.includes('FinPage.mistakes('), 'unit.html loads kids-mistakes.js before finance.js and has ?mistakes=1'); }
// 🫙 三個罐子：預估利息跟後端同一條規則（每 100 幣每週 2 幣、最多算 500、無條件捨去、利滾利）
const J = require(path.join(F, 'jars.js'));
ok(J.weekly(0, 500, 2) === 0 && J.weekly(49, 500, 2) === 0 && J.weekly(50, 500, 2) === 1 && J.weekly(500, 500, 2) === 10 && J.weekly(900, 500, 2) === 10 && J.weekly(-5, 500, 2) === 0, 'jars weekly interest');
ok(J.project(100, 500, 2, 1) === 102 && J.project(100, 500, 2, 2) === 104 && J.project(500, 500, 2, 52) === 1020 && J.project(0, 500, 2, 52) === 0, 'jars 52-week projection (compound, capped base)');
// 前端學習幣白名單要認財商（後端 GAS kids-2026-12-02-d/f 同步；不然事件會在前端被丟掉）
{ const C = require(path.join(root, 'kids-coins.js'))._core;
  ok(['finance:practice', 'finance:quiz', 'finance:mistakes', 'finance:detective'].every(i => C.itemOk('practice_round', i)) && !C.itemOk('practice_round', 'finance:x') && C.itemOk('tick', 'finance'), 'kids-coins whitelist knows finance');
  ok(['f1u1', 'f1u4', 'f2u5', 'f3u6', 'f4u5'].every(u => C.itemOk('finance_unit', 'finance:unit:' + u)) && !C.itemOk('finance_unit', 'finance:unit:f1u5') && !C.itemOk('finance_unit', 'finance:unit:f4u6') && !C.itemOk('finance_unit', 'fin:f1u1') && C.validEvent({ event_id: 'e-1', type: 'finance_unit', item: 'finance:unit:f1u1', correct: 1, total: 1 }), 'kids-coins whitelist knows finance_unit (20 units, GAS kids-2026-12-02-i)');
  ok(C.itemOk('lab_level', 'lab:L001') && C.itemOk('lab_level', 'lab:L100') && !C.itemOk('lab_level', 'lab:L000') && !C.itemOk('lab_level', 'lab:L101') && !C.itemOk('lab_level', 'lab:L5'), 'kids-coins whitelist knows lab_level'); }
// 分享一定要過確認框：「分享出去」連點兩下都只是開確認框，只有「確定分享」送得出去；送出中什麼都不做
ok(J.act('go', 'share', false) === 'confirm' && J.act('go', 'share', false) === 'confirm' && J.act('yes', 'share', false) === 'send' && J.act('yes', 'share', true) === 'none' && J.act('go', 'save', true) === 'none' && J.act('go', 'save', false) === 'send' && J.act('yes', 'save', false) === 'none', 'jars share needs confirm (double-click safe)');
{ const j = { spend: 800, save: 470, share: 5, save_max: 500 };
  ok(J.maxMove(j, 'spend', 'save') === 30 && J.maxMove(j, 'spend', 'share') === 500 && J.maxMove(j, 'save', 'spend') === 470 && J.maxMove({ spend: 7, save: 0, share: 0, save_max: 500 }, 'spend', 'share') === 7 && J.maxMove(null, 'spend', 'save') === 0 && J.maxMove(j, 'save', 'save') === 0, 'jars max move = min(500, source, save room)'); }
ok(J.pct(0, 10000) === 0 && J.pct(65, 10000) === 0 && J.pct(5000, 10000) === 50 && J.pct(12000, 10000) === 100 && J.pct(5, 0) === 0, 'pool percent');
// 畫面不用「捐」字（家長 12-02：沒有要捐款，用「分享」「一起完成目標」）
fs.readdirSync(F).filter(f => /\.(html|js)$/.test(f)).concat(fs.readdirSync(path.join(F, 'data')).map(f => 'data/' + f)).forEach(f => ok(!/捐/.test(readN(path.join(F, f))), 'no 捐 wording in finance/' + f));
// Yoda 頭像檔
ok(fs.existsSync(path.join(F, 'yoda.png')) && fs.statSync(path.join(F, 'yoda.png')).size < 200e3, 'finance/yoda.png exists and is small');
// 2026-12-03 ⭐ 學會了（同一題答對 2 次）：每題次數記在 kids_fin_step.ok（不另開 key）、練習出題學會的排最後（穩定）、錯題重練不排
{ const qs = ['a', 'b', 'c', 'd'].map(id => ({ id })), n = { b: 2, d: 3, c: 1 }, js = readN(path.join(F, 'finance.js'));
  ok(Fin.learnedLast(qs, id => n[id] || 0).map(q => q.id).join('') === 'acbd' && Fin.learnedLast(qs, () => 0).map(q => q.id).join('') === 'abcd', 'learnedLast: learned (≥ 2) go last, stable');
  ok(js.includes("const FK = 'kids_fin_step';") && /o\.ok = o\.ok/.test(js) && js.includes('sts = (mk ? u.prac : learnedLast(u.prac, okN)).map(prep)') && !/localStorage\.(get|set)Item\('kids_fin_(?!step)/.test(js), 'finance.js: ok counts live in kids_fin_step.ok; practice puts learned last; mistakes round keeps order');
  const h = readN(path.join(F, 'index.html')); ok(h.includes('id="fh-star"') && h.includes('⭐ 這科學會了 '), 'finance/index.html shows ⭐ 這科學會了 N 題'); }
console.log('finance: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
