// test/timemachine.test.js — ⏳ 物價時光機（finance/timemachine.*）資料與換算檢查。node test/timemachine.test.js
'use strict';
const fs = require('fs'), path = require('path');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..'), F = path.join(root, 'finance');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
global.QuizKit = require(path.join(root, 'quizkit.js'));
const T = require(path.join(F, 'timemachine.js'));
const D = JSON.parse(readN(path.join(F, 'data', 'cpi-tw.json')));

// 資料：有出處、抓取日、基期；1990–2025 每年都有、每個分類 36 個正數；2021（基期年）＝100
ok(D.publisher === '行政院主計總處' && /^https:\/\/nstatdb\.dgbas\.gov\.tw\//.test(D.source_url) && /^https:\/\/nstatdb\.dgbas\.gov\.tw\//.test(D.api_url), 'source is DGBAS');
ok(/^\d{4}-\d{2}-\d{2}$/.test(D.fetched) && D.base === '民國110年=100', 'fetched date and base');
ok(D.years.length === 36 && D.years[0] === 1990 && D.years[35] === 2025 && D.years.every((y, i) => y === 1990 + i), 'years 1990–2025');
Object.entries(D.series).forEach(([k, v]) => {
  ok(v.length === 36 && v.every(x => typeof x === 'number' && x > 0), k + ' 36 positive numbers');
  ok(Math.abs(v[D.years.indexOf(2021)] - 100) < 0.005, k + ' = 100 in base year 2021');
});
T.ITEMS.forEach(it => ok(D.series[it.s], 'item series exists: ' + it.n + ' → ' + it.s));

// 換算：手算驗證（外食費 1990=55.07、2025=117.62 → 100×117.62/55.07=213.58 → 214）
ok(T.eq(D, '17.外食費', 1990, 2025) === 214, 'noodle 1990→2025 = 214: ' + T.eq(D, '17.外食費', 1990, 2025));
ok(T.eq(D, '4.蛋類', 1990, 2025) === 247, 'egg 1990→2025 = 247 (114.89/46.48)');
ok(T.eq(D, '(1)運輸費', 1990, 2025) === 181, 'bus 1990→2025 = 181 (102.33/56.47)');
ok(T.eq(D, '(1)書報期刊', 1990, 2025) === 174, 'book 1990→2025 = 174 (112.16/64.43)');
ok(T.eq(D, '總指數', 1990, 2025) === 173, 'CPI 1990→2025 = 173 (109.6/63.51)');
ok(T.eq(D, '17.外食費', 2025, 2025) === 100, 'same year = 100');
// 爸爸 1990 的 100 元 = 現在 214 元；一碗 50 元 → 4 碗；你的 100 元 → 2 碗
const b = T.bowls(D, 1990, 50);
ok(b.v === 214 && b.dad === 4 && b.me === 2, 'bowls 1990 @50: ' + JSON.stringify(b));
const b2 = T.bowls(D, 2025, 30);
ok(b2.v === 100 && b2.dad === 3 && b2.me === 3, 'bowls 2025 @30 same as now');

// 小測驗：3 題，d 1/2/3，QuizKit 檢查過、不出現百分率；正解數字跟換算一致
const Q = T.quiz(D);
ok(Q.length === 3 && Q.map(q => q.d).join() === '1,2,3', 'quiz 3 questions d1,2,3');
Q.forEach(q => { ok(!QuizKit.validate(q).length, q.id + ' valid: ' + QuizKit.validate(q).join('；')); ok(!/%|％|百分/.test(q.q + q.opts.join('') + q.why), q.id + ' no percent'); });
ok(Q[1].opts[Q[1].a] === '大約 214 元', 'q2 answer 214');
ok(Q[2].opts[Q[2].a] === '🥚 雞蛋', 'q3 answer egg (247 > 181 > 174)');

// 頁面：載 nocopy、不寫「某年實際售價」、底部來源寫在程式裡；入口卡片連到時光機
const h = readN(path.join(F, 'timemachine.html')), js = readN(path.join(F, 'timemachine.js'));
ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(h.slice(0, h.indexOf('</head>'))), 'loads nocopy in head');
ok(/prefers-reduced-motion/.test(h), 'reduced motion handled');
ok(/用物價指數換算/.test(js) && /source_url/.test(js) && /D\.base/.test(js), 'page says 用物價指數換算 and shows source + base');
ok(/'timemachine\.html'/.test(readN(path.join(F, 'index.html'))), 'finance/index.html links timemachine.html');
console.log('timemachine: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
