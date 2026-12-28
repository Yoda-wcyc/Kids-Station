// anim-Y.test.js — 🎬 Y 小數除法：用「幾個 0.1」一杯一杯倒來數（整數，不碰浮點數）；圖上每杯幾格、剩幾格；練習和錯的選項重算（node test/anim-Y.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'Y.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-Y:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
// 小數字串 → 幾個 1/1000（整數）
const mil = s => { const [a, b = ''] = String(s).split('.'); return +(a + (b + '000').slice(0, 3)); };
const pour = (all, per) => { let left = mil(all), n = 0; while (left >= mil(per)) { left -= mil(per); n++; } return { n, left }; };
const a1 = pour('1.2', '0.4'), b1 = pour('2.5', '0.6');
ok(a1.n === 3 && a1.left === 0 && b1.n === 4 && b1.left === mil('0.1') && k.a.n === 3 && k.a.r === 0 && k.b.n === 4 && k.b.r === 1, '3 cups; 4 cups left 0.1');
ok(k.a.all * 100 === mil('1.2') && k.a.cup * 100 === mil('0.4') && k.b.all * 100 === mil('2.5') && k.b.cup * 100 === mil('0.6'), 'cells are 0.1 each');
ok(4 * mil('0.3') === mil('1.2') && 4 * mil('0.6') + mil('0.1') === mil('2.5'), '1.2÷4 = 0.3; 0.6×4 + 0.1 = 2.5');

// 圖：24×28 的格子（橘色），照杯子的位置分
const cells = i => [...draw(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="24" height="28" rx="0" fill="([^"]*)"/g)].filter(m => m[3] === C.pri).map(m => ({ x: +m[1], y: +m[2] }));
const inCup = (i, j) => cells(i).filter(c => c.y > 150 && c.x >= 34 + j * 108 - 1 && c.x < 34 + j * 108 + 48);
ok(draw(0).includes('width="288" height="28"') && cells(1).filter(c => c.y === 62).length === 12 && cells(1).length === 12 + 1 + 4, 'steps 1-2: 1.2 L = 12 cells, sample 1 cell and 4 cells');
[2, 3, 4].forEach(i => ok([0, 1, 2].every(j => inCup(i, j).length === 4) && cells(i).length === 12, `step ${i + 1}: 3 cups of 4 cells`));
ok(cells(5).length === 25 && cells(5).every(c => c.y === 62) && cells(9).length === 25 && cells(9).every(c => c.y === 62), 'steps 6, 10: 25 cells in the strip');
[6, 7, 8].forEach(i => ok([0, 1, 2, 3].every(j => inCup(i, j).length === 6) && inCup(i, 4).length === 1, `step ${i + 1}: 4 cups of 6 cells, 1 left`));
[2, 6].forEach(i => ok(new Set(cells(i).map(c => c.x + ',' + c.y)).size === cells(i).length, `step ${i + 1}: no two cells overlap`));
{ // 假設剩 1 公升：先是一排 10 格，最後 6 格疊進杯子（2 格寬、3 格高）、4 格留在原地
  const red = v => [...S.draw(v, A.h).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="24" height="28" rx="0" fill="([^"]*)"/g)].filter(m => m[3] === C.no).map(m => [+m[1], +m[2]]), a = red(Object.assign({}, A.stateAt(S, 8), { no: 0.35 })), b = red(A.stateAt(S, 8)), srt = q => q.map(c => c.join()).sort().join(' ');
  ok(srt(a) === srt(Array.from({ length: 10 }, (_, i) => [16 + i * 24, 62])), 'step 9: 1 L is a row of 10 cells: ' + srt(a));
  ok(srt(b) === srt([0, 1, 2, 3].map(i => [16 + i * 24, 62]).concat([58, 86, 114].flatMap(y => [[300, y], [324, y]]))), 'step 9: 6 of the 10 cells fill one more cup, 4 stay: ' + srt(b)); }

// 說明文字
ok(t[0].includes('1.2 公升') && t[1].includes('是 12 格') && t[1].includes('是 4 格') && t[2].includes('12÷4＝3') && t[3].includes('變成 12÷4') && t[4].includes('1.2÷4＝0.3') && t[6].includes('25÷6＝4 餘 1') && t[7].includes('剩 0.1 公升') && t[9].includes('0.6×4＋0.1＝2.5'), 'step text');

// 練習
const [a, b, c] = S.prac, r = pour(a.calc.all, a.calc.per);
ok(a.q.includes(`${a.calc.all} 公尺`) && a.q.includes(`${a.calc.per} 公尺`) && a.ans[0] === r.n && mil(a.ans[1]) === r.left && a.ans.join() === '7,0.2' && a.why.includes('37÷5＝7 餘 2'), 'prac 1: ' + a.ans);
// 商一樣：a÷b＝c÷d ⇔ a×d＝c×b
const same = o => { const [x, y] = o.split('÷'); return mil(x) * mil(b.calc.b) === mil(y) * mil(b.calc.a); };
ok(b.q.includes(`${b.calc.a}÷${b.calc.b}`) && b.opts.filter(same).length === 1 && same(b.opts[b.ans]) && b.opts.every(o => b.why.includes(o)), 'prac 2: only 480÷16');
const v = c.opts.map(o => /^(\d+) 袋，剩 ([\d.]+) 公斤$/.exec(o).slice(1)), q = pour(c.calc.all, c.calc.per), big = pour('59', '0.7');
ok(c.q.includes(`${c.calc.all} 公斤`) && c.q.includes(`${c.calc.per} 公斤`) && v.filter(x => +x[0] === q.n && mil(x[1]) === q.left).length === 1 && +v[c.ans][0] === q.n && mil(v[c.ans][1]) === q.left && q.n === 8, 'prac 3: 8 袋 0.3');
ok(v.some(x => +x[0] === big.n && mil(x[1]) === big.left) && v.every(x => c.why.includes(x[1])) && c.why.includes(`${big.n} 袋`), 'prac 3 wrong options');
console.log(`anim-Y: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
