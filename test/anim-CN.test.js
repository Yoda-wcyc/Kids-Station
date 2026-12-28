// anim-CN.test.js — 🎬 CN 累積折線圖：編 20 個分數，一個人一個人數「未滿幾分」；圖上的格子、點、折線從座標換回分數和百分比（node 測試/anim-CN.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CN.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CN:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.3) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y)), text = s => s.replace(/<[^>]*>/g, ' ');
// 20 個人：每組照人數編分數，最後一組放一個 100 分
const kids = [5, 18, 20, 31, 39, 40, 44, 51, 55, 59, 60, 63, 66, 70, 75, 79, 80, 85, 92, 100];
const inG = (a, b) => kids.filter(x => x >= a && (x < b || (b === 100 && x === 100))).length, below = b => kids.filter(x => x < b || (b === 100 && x === 100)).length, pc = n => n / kids.length * 100;
const ends = [20, 40, 60, 80, 100];
ok(kids.length === k.n && ends.every((b, i) => inG(b - k.w, b) === k.cnt[i] && below(b) === k.cum[i] && pc(inG(b - k.w, b)) === k.pct[i] && pc(below(b)) === k.cpct[i]), 'counts and percents recounted from 20 scores');
ok(has(t[0], '20 個人', '每 20 分') && has(t[1], k.pct.join('%、') + '%', '100%') && k.pct.reduce((a, b) => a + b) === 100 && has(t[2], k.cum.join('、')) && has(t[3], k.cpct.join('%、') + '%'), 'text 1～4');
ok(has(t[4], '40～60', '60 的上面', '50%') && has(t[5], '中間 50', '10 人') && has(t[6], '(0, 0%)') && has(t[7], '100%−50%＝50%', '80%') && has(t[8], '80%', '16 人') && has(t[9], '80%−50%＝30%', '6 人'), 'text 5～10');
ok(below(50) < 10 && below(50) !== below(60), 'the wrong point (50, 50%) is false for these scores: ' + below(50));
ok(pc(below(80)) - pc(below(60)) === 30 && inG(60, 80) === 6 && pc(below(80)) !== 30 && kids.filter(x => x >= 60).length === 10, '60～80 = 30% = 6 kids; reading 80% directly is wrong');

// 圖上：格子高＝1 個人；欄＝哪一組
const SC = x => (x - k.ox) / k.cw * k.w, PC = y => (k.oy - y) / k.ph / k.n * 100;
const cells = (s, ph = k.ph) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="([^"]*)"[^>]*>/g)].map(m => ({ c: SC(+m[1]) / k.w, n: (k.oy - +m[2]) / ph, h: +m[4], f: m[5] })).filter(r => near(r.h, ph));
const col = (s, i, f, ph) => cells(s, ph).filter(r => near(r.c, i, 0.01) && (!f || r.f === f)).map(r => Math.round(r.n)).sort((a, b) => a - b), upto = n => Array.from({ length: n }, (_, i) => i + 1).join();
k.cnt.forEach((n, i) => { ok(col(draw(0), i, C.blueL, 24).join() === upto(inG(ends[i] - 20, ends[i])), `step 1 column ${i + 1}: ${n} cells`); ok(col(draw(2), i).join() === upto(below(ends[i])) && col(draw(2), i, C.blueL).length === n, `step 3 column ${i + 1}: stacked to ${k.cum[i]}, no gap, no overlap`); });
ok(cells(draw(4)).length === below(60) && col(draw(4), 2).length === below(60), 'step 5: only the 40～60 column, 10 kids');
const dots = (s, r) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="(\d+)"/g)].filter(m => +m[3] === r).map(m => [SC(+m[1]), PC(+m[2])]);
{ const d = dots(draw(4), 11); ok(d.length === 1 && near(d[0][0], 60) && near(d[0][1], pc(below(60))), 'step 5: point at (60, 50%)'); }
{ const d = dots(draw(5), 11); ok(d.length === 1 && near(d[0][0], 50) && near(d[0][1], 50), 'step 6: wrong point at (50, 50%)'); }
{ const d = dots(draw(6), 11); ok(d.length === 6 && [0, ...ends].every((b, i) => near(d[i][0], b) && near(d[i][1], b ? pc(below(b)) : 0)) && d.slice(1).every((p, i) => p[1] >= d[i][1]), 'step 7: points at the right ends, never going down'); }
{ const L = [...draw(6).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="7"/g)].filter(m => m[5] === C.pri); ok(L.length === 5 && L.every((m, i) => near(SC(+m[1]), i * 20) && near(SC(+m[3]), i * 20 + 20)), 'step 7: 5 connected pieces'); }
ok(col(draw(8), 3, C.priL).join() === upto(below(80)) && cells(draw(8)).length === below(80), 'step 9: 16 cells under 80%');
{ const g = col(draw(9), 3, C.blueL); ok(g.length === inG(60, 80) && g[0] === below(60) + 1 && g[g.length - 1] === below(80) && col(draw(9), 3).length === g.length && col(draw(9), 2, C.priL).join() === upto(below(60)) && cells(draw(9)).length === below(80), 'step 10: only cells 11～16 left, between 50% and 80%'); }
{ const s = text(draw(6)); ok(has(s, '0%', '50%', '100%') && !has(s, '25%') && !has(s, '80%'), 'y axis labels only 0, 50, 100%'); }

// 每一步停下來時圖上的字，一個字都不能錯
{ const WANT = [
  '2 人|3 人|5 人|6 人|4 人|一格＝1 人|0|20|40|60|80|100',
  '10%|15%|25%|30%|20%|人數÷20＝相對次數|加起來 100%|0|20|40|60|80|100',
  '2 人|5 人|10 人|16 人|20 人|把前面的疊上來|0|20|40|60|80|100',
  '10%|25%|50%|80%|100%|累積人數÷20|0|20|40|60|80|100',
  '0%|50%|100%|0|20|40|60|80|100|10 人|到 60 分才算完|60 分|50%',
  '0%|50%|100%|0|20|40|60|80|100|50|✗ 未滿 50 分有 10 人|可能有人|考 50 幾分',
  '0%|50%|100%|0|20|40|60|80|100|點都在右端',
  '0%|50%|100%|80%|0|20|40|60|80|100|未滿 60 分|50%|60 分以上 50%|100%−50%＝50%',
  '0%|50%|100%|80%|0|20|40|60|80|100|80%|16 人|✗ 這一組占 80%',
  '0%|50%|100%|80%|0|20|40|60|80|100|80%−50%＝30%|30%|6 人'];
  ok(WANT.length === S.steps.length, '步數'); WANT.forEach((w, i) => { const g = [...S.draw(A.stateAt(S, i), A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }

// 動到一半（p＝第幾步演到哪）圖上的字，停格看不到的也要驗
[[2.05, '2 人|3 人|5 人|6 人|4 人|把前面的疊上來|0|20|40|60|80|100'],
  [4.6, '0%|50%|100%|0|20|40|60|80|100'],
  [7.3, '0%|50%|100%|0|20|40|60|80|100|未滿 60 分|50%'],
  [7.5, '0%|50%|100%|0|20|40|60|80|100|未滿 60 分|50%|60 分以上 50%']].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `p＝${p} 圖上的字：${g}`); });

// 練習
const v = o => parseInt(o, 10), only = (P, x) => v(P.opts[P.ans]) === x && P.opts.filter(o => v(o) === x).length === 1, wrong = (P, xs) => xs.length === P.opts.length - 1 && xs.every(x => P.opts.some((o, i) => i !== P.ans && v(o) === x) && P.why.includes(String(x)));
const [P, Q, W] = S.prac, c = P.calc, at = e => c.cum[c.ends.indexOf(e)], people = Array.from({ length: 40 }, (_, i) => c.ends.find((e, j) => (i + 1) / 40 * 100 <= c.cum[j]));   // 40 人各在哪一組（右端）
ok(c.ends.every((e, j) => P.q.includes(`未滿 ${e} 公分 ${c.cum[j]}%`)) && only(P, people.filter(e => e === c.to).length / 40 * 100) && wrong(P, [at(c.to), at(c.from), 100 - at(c.to)]), 'prac 1: 40%');
const tall = people.filter(e => e > 170).length;
ok(Q.q.includes(`${Q.calc.n} 人`) && Q.q.includes(`${Q.calc.cum}%`) && Q.ans[0] === tall && has(Q.why, String(Q.calc.n - tall), String(100 - Q.calc.cum)) && tall !== 34 && tall !== 15, 'prac 2: ' + tall);
ok(W.q.includes('150～160') && only(W, W.calc.b) && wrong(W, [(W.calc.a + W.calc.b) / 2, W.calc.a]), 'prac 3: right end');
console.log(`anim-CN: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
