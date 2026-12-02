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
['index.html', 'subjects.js', 'island.js', 'app.js', 'map.html'].forEach(f => ok(!/finance\//.test(fs.readFileSync(path.join(root, f), 'utf8')), 'no entry to finance/ from ' + f + ' (sample is unlinked)'));
// Yoda 頭像檔
ok(fs.existsSync(path.join(F, 'yoda.png')) && fs.statSync(path.join(F, 'yoda.png')).size < 200e3, 'finance/yoda.png exists and is small');
console.log('finance: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
