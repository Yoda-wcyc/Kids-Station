// anim-BA.test.js — 🎬 BA 分糖果：人數一個一個試、一顆一顆發；長條長度從圖上量回幾顆（node 測試/anim-BA.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BA.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BA:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b) => Math.abs(a - b) < 0.05, has = (s, ...x) => x.every(y => s.includes(y));
// 發糖：給 n 顆、每人 a 顆、p 人，一顆一顆發，回傳剩幾顆（負的＝不夠幾顆）
const deal = (n, a, p) => { let left = n; for (let i = 0; i < p; i++) for (let j = 0; j < a; j++) left--; return left; };
const search = (a, m, b, l) => { const r = []; for (let n = 1; n <= 300; n++) for (let p = 1; p <= 60; p++) if (deal(n, a, p) === m && deal(n, b, p) === l) r.push([p, n]); return r; };
const main = search(k.a, k.more, k.b, -k.less);
ok(main.length === 1 && main[0][0] === 6 && main[0][1] === 38 && k.x === 6 && k.all === 38, 'only 6 people and 38 candies fit: ' + JSON.stringify(main));

const rects = (i, y, u) => [...draw(i).matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="([^"]*)" stroke="([^"]*)" stroke-width="([\d.]+)"( stroke-dasharray="[^"]*")?\/>/g)].map(m => ({ x: (m[1] - k.x0) / u, y: +m[2], w: m[3] / u, f: m[5], c: m[6], gone: !!m[8] })).filter(r => r.y === y && r.c !== 'none').sort((a, b) => a.x - b.x);
const full = (i, y, u) => rects(i, y, u).filter(r => !r.gone).reduce((n, r) => n + r.w, 0), empty = (i, y, u) => rects(i, y, u).filter(r => r.gone).reduce((n, r) => n + r.w, 0);
const uz = 560 / 12;   // 拿走 5x 以後，剩下的 12 顆放大到滿版（最左邊是第 30 顆）
const { y1, y2, u, v } = k, dots = (i, c) => (draw(i).match(new RegExp(`<circle [^>]*fill="${c.replace(/[()]/g, '\\$&')}"`, 'g')) || []).length;
ok(near(full(0, y1, u), 38) && near(rects(0, y1, u)[1].w, 8) && dots(0, C.pri) === 8, 'step 1: 38 long, the last 8 are single candies');
ok(near(full(1, y2, u), 38) && near(empty(1, y2, u), 4) && dots(1, C.paper) === 4, 'step 2: 38 long, 4 missing');
[2, 3].forEach(i => ok(near(full(i, y1, u), full(i, y2, u)), `step ${i + 1}: same length`));
ok(near(full(4, y1, uz), 8) && near(full(4, y2, uz), 8) && near(empty(4, y2, uz), 4) && near(rects(4, y1, uz)[0].x, 0) && near(rects(4, y2, uz)[0].x, 0) && dots(4, C.pri) === 8 + 8 && dots(4, C.paper) === 4, 'step 5: 8 left, 2x ＝ 8＋4 ＝ 12');
// 切開的線：第 6 步 2x 的正中間；第 7、8 步每份 5、每份 7
const cuts = (i, y, w = u) => [...draw(i).matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].filter(m => +m[2] === y && m[1] === m[3]).map(m => (m[1] - k.x0) / w).sort((a, b) => a - b);
{ const c = cuts(5, y2, uz); ok(c.length === 1 && near(c[0], 6) && near(12 - c[0], 6), 'step 6: 2 parts of 6'); }
{ const c = cuts(6, y1); ok(c.length === 6 && c.every((x, i) => near(x - (i ? c[i - 1] : 0), 5)) && deal(38, 5, 6) === 8, 'step 7: 6 people × 5, 8 more'); }
{ const c = cuts(7, y2); ok(c.length === 5 && [...c, 42].every((x, i) => near(x - (i ? c[i - 1] : 0), 7)) && deal(38, 7, 6) === -4, 'step 8: 6 people × 7, 4 short'); }
// 錯法
const bx = (k.more - k.less) / 2;
{ let n1 = 0, n2 = 0; while (deal(n1, 5, bx) !== 8) n1++; while (deal(n2, 7, bx) !== -4) n2++; ok(bx === 2 && bx === k.badx && n1 === 18 && n2 === 10 && near(full(8, y1, v), n1) && near(full(8, y2, v), n2) && near(empty(8, y2, v), 4), 'step 9: 18 and 10 candies, drawn 18 and 10 long'); }
ok(has(t[0], '每人 5 顆', '多 8 顆') && has(t[1], '每人 7 顆', '少 4 顆') && has(t[3], '5x＋8', '7x−4') && has(t[4], '剩 8', '缺的 4', '12') && has(t[5], 'x＝6') && has(t[6], '5×6＋8＝38') && has(t[7], '7×6−4＝38') && has(t[8], '8−4＝4', '4÷2＝2', '18 顆', '10 顆'), 'step text');

// 練習：一個一個試
const [P, Q, R] = S.prac, go = c => search(c.a, c.p, c.b, c.q), n = o => parseInt(o, 10);
S.prac.forEach((p, i) => { const c = p.calc, s = go(c); ok(s.length === 1 && [c.a, c.p, c.b, Math.abs(c.q)].every(x => p.q.includes(` ${x} `)), `prac ${i + 1}: one answer ${JSON.stringify(s)}`); });
{ const [p, c] = go(P.calc)[0], b = (9 - 5) / 2; ok(n(P.opts[P.ans]) === c && c === 37 && [p, b, 4 * b + 9].join() === '7,2,17' && [p, b, 4 * b + 9].every(x => P.opts.some((o, i) => i !== P.ans && n(o) === x)) && P.why.includes('4×7＋9＝37'), 'prac 1: 37; wrong 7, 2, 17'); }
{ const [p] = go(Q.calc)[0], side = s => Function('x', 'return ' + s.replace(/−/g, '-').replace(/＋/g, '+').replace(/(\d)(?=[x(])/g, '$1*'))(p), fit = o => side(o.split('＝')[0]) === side(o.split('＝')[1]); ok(p === 8 && Q.opts.every((o, i) => fit(o) === (i === Q.ans)) && Q.opts.every(o => Q.why.includes(o)), 'prac 2: only one equation holds for 8 people'); }
{ const [p, c] = go(R.calc)[0]; ok(R.ans[0] === p && p === 9 && c === 74 && (20 + 2) / 2 === 11 && ['6x＋20＝8x＋2', 'x＝9', '寫 11', '寫 74'].every(w => R.why.includes(w)), 'prac 3: 9 people; wrong 11, 74'); }
ok(P.ans !== Q.ans, 'answers in different places');
{ const v = [R.calc.a, R.calc.p, R.calc.b, R.calc.q], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(R.ans[0]), '練習 3：題目的數兩兩加減乘除，都不會剛好對'); }
// 每一步停下來時，圖上的主要算式（同一行的字塊接起來、由上到下）要一字不差；分數寫成 x/2
const linesOf = s => { const M = {}; for (const m of s.matchAll(/<g transform="translate\((\S+) (\S+)\) scale\(1\)"><g>(.*?)<\/g><\/g>/g)) { const y = Math.round(m[2]); M[y] = (M[y] || '') + m[3].replace(/<line[^>]*>/g, '/').replace(/<[^>]*>/g, ''); } return Object.keys(M).sort((a, b) => a - b).map(y => M[y]); };
[
  ['一堆糖果', '多 8 顆', '每人 5 顆'],
  ['同一堆糖果', '多 8 顆', '每人 5 顆', '每人 7 顆', '少 4 顆'],
  ['同一堆糖果', '多 8 顆', '每人 5 顆', '一樣長', '每人 7 顆', '少 4 顆'],
  ['5x＋8＝7x−4', '多 8 顆', '5x', '7x', '少 4 顆', '設有 x 人'],
  ['2x＝8＋4＝12', '多 8 顆', '少 4 顆'],
  ['x＝6', '多 8 顆', '少 4 顆'],
  ['5×6＋8＝38 顆', '多 8 顆', '555555'],
  ['7×6−4＝38 顆 ✓', '多 8 顆', '555555', '777777'],
  ['8−4＝4，4÷2＝2 人', '55多 8', '18 顆', '73少 4', '10 顆', '不是同一堆糖 ✗']
].forEach((want, i) => { const got = linesOf(draw(i)); ok(JSON.stringify(got) === JSON.stringify(want), `step ${i + 1} 圖上的算式：${got.join('｜')}，應該是 ${want.join('｜')}`); });
console.log(`anim-BA: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
