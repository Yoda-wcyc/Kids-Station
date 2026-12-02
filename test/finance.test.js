// test/finance.test.js — 💰 小小巴菲特（finance/）資料與頁面檢查（2026-12-02 樣品：f1u1）。node test/finance.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), F = path.join(root, 'finance');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
global.QuizKit = require(path.join(root, 'quizkit.js'));
const Fin = require(path.join(F, 'finance.js'));
const ctx = { window: {} }; vm.createContext(ctx);

const units = fs.readdirSync(path.join(F, 'data')).filter(f => /^f[1-4]u[1-6]\.js$/.test(f));
ok(units.includes('f1u1.js'), 'f1u1 data exists');
units.forEach(f => vm.runInContext(fs.readFileSync(path.join(F, 'data', f), 'utf8'), ctx));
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
ok(Fin.calcOk(cq, '60') && Fin.calcOk(cq, ' ６０ ') && !Fin.calcOk(cq, '61') && !Fin.calcOk(cq, '60元') && !Fin.calcOk(cq, ''), 'calc: integers incl. full-width, nothing else');
// check 抓得到壞資料
const bad = JSON.parse(JSON.stringify(ctx.window.FIN_DATA.f1u1)); bad.prac[3].d = 1; bad.prac[2].d = 3; bad.exam[1].q = '利率 2% 是多少';
ok(Fin.check(bad).some(m => /由易到難/.test(m)) && Fin.check(bad).some(m => /百分率/.test(m)), 'check catches difficulty order and percent');
// 頁面：每頁 <head> 載 ../nocopy.js；沒有被任何入口連到（樣品不掛入口）
fs.readdirSync(F).filter(f => f.endsWith('.html')).forEach(f => {
  const h = fs.readFileSync(path.join(F, f), 'utf8');
  ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(h.slice(0, h.indexOf('</head>'))), 'finance/' + f + ' loads ../nocopy.js in <head>');
});
// 2026-12-02 家長要學習島上看得到：入口只有學習島那一座島（subjects.js ACTS.finance＋KidsIslandsExtra），首頁科目卡、分頁列、課程地圖、每日清單都不接
['index.html', 'app.js', 'map.html', 'kids-daily.js'].forEach(f => ok(!/finance\//.test(fs.readFileSync(path.join(root, f), 'utf8')), 'no entry to finance/ from ' + f));
{ const sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8'); ok(!/k: 'finance'/.test(sj.match(/const SUBJ = \[(.*)\];/)[1]) && /finance: \[\{ id: 'f1u1'/.test(sj), 'finance only on the island (ACTS), not a subject tab/card'); }
// 🫙 三個罐子：預估利息跟後端同一條規則（每 100 幣每週 2 幣、最多算 500、無條件捨去、利滾利）
const J = require(path.join(F, 'jars.js'));
ok(J.weekly(0, 500, 2) === 0 && J.weekly(49, 500, 2) === 0 && J.weekly(50, 500, 2) === 1 && J.weekly(500, 500, 2) === 10 && J.weekly(900, 500, 2) === 10 && J.weekly(-5, 500, 2) === 0, 'jars weekly interest');
ok(J.project(100, 500, 2, 1) === 102 && J.project(100, 500, 2, 2) === 104 && J.project(500, 500, 2, 52) === 1020 && J.project(0, 500, 2, 52) === 0, 'jars 52-week projection (compound, capped base)');
// 前端學習幣白名單要認財商（後端 GAS kids-2026-12-02-d/f 同步；不然事件會在前端被丟掉）
{ const C = require(path.join(root, 'kids-coins.js'))._core;
  ok(['finance:practice', 'finance:quiz', 'finance:mistakes', 'finance:detective'].every(i => C.itemOk('practice_round', i)) && !C.itemOk('practice_round', 'finance:x') && C.itemOk('tick', 'finance'), 'kids-coins whitelist knows finance');
  ok(C.itemOk('lab_level', 'lab:L001') && C.itemOk('lab_level', 'lab:L100') && !C.itemOk('lab_level', 'lab:L000') && !C.itemOk('lab_level', 'lab:L101') && !C.itemOk('lab_level', 'lab:L5'), 'kids-coins whitelist knows lab_level'); }
// 分享一定要過確認框：「分享出去」連點兩下都只是開確認框，只有「確定分享」送得出去；送出中什麼都不做
ok(J.act('go', 'share', false) === 'confirm' && J.act('go', 'share', false) === 'confirm' && J.act('yes', 'share', false) === 'send' && J.act('yes', 'share', true) === 'none' && J.act('go', 'save', true) === 'none' && J.act('go', 'save', false) === 'send' && J.act('yes', 'save', false) === 'none', 'jars share needs confirm (double-click safe)');
{ const j = { spend: 800, save: 470, share: 5, save_max: 500 };
  ok(J.maxMove(j, 'spend', 'save') === 30 && J.maxMove(j, 'spend', 'share') === 500 && J.maxMove(j, 'save', 'spend') === 470 && J.maxMove({ spend: 7, save: 0, share: 0, save_max: 500 }, 'spend', 'share') === 7 && J.maxMove(null, 'spend', 'save') === 0 && J.maxMove(j, 'save', 'save') === 0, 'jars max move = min(500, source, save room)'); }
ok(J.pct(0, 10000) === 0 && J.pct(65, 10000) === 0 && J.pct(5000, 10000) === 50 && J.pct(12000, 10000) === 100 && J.pct(5, 0) === 0, 'pool percent');
// 畫面不用「捐」字（家長 12-02：沒有要捐款，用「分享」「一起完成目標」）
fs.readdirSync(F).filter(f => /\.(html|js)$/.test(f)).concat(fs.readdirSync(path.join(F, 'data')).map(f => 'data/' + f)).forEach(f => ok(!/捐/.test(fs.readFileSync(path.join(F, f), 'utf8')), 'no 捐 wording in finance/' + f));
// Yoda 頭像檔
ok(fs.existsSync(path.join(F, 'yoda.png')) && fs.statSync(path.join(F, 'yoda.png')).size < 200e3, 'finance/yoda.png exists and is small');
console.log('finance: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
