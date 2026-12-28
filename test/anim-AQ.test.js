// anim-AQ.test.js — 🎬 AQ 減負數：每一步都數圖上有幾張正片、負片，再一對一對抵消；算式用一格一格走重算（node 測試/anim-AQ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AQ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AQ:', m); } };
const k = S.key, h = A.h, C = h.C, n = h.n, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), draw = i => S.draw(A.stateAt(S, i), h), has = (s, ...x) => x.every(y => s.includes(y));
// a−b：從 b 走到 a，往右幾步（往左是負的）；a＋b：從 a 走 b 步
const sub = (a, b) => { let c = 0; for (; b < a; b++) c++; for (; b > a; b--) c--; return c; }, add = (a, b) => { for (; b > 0; b--) a++; for (; b < 0; b++) a--; return a; };
const chips = (s, r = k.r) => [...s.matchAll(new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)" r="${r}" fill="([^"]*)"`, 'g'))].map(m => ({ x: +m[1], y: +m[2], v: m[3] === C.noL ? -1 : 1 }));
const cnt = c => [c.filter(x => x.v > 0).length, c.filter(x => x.v < 0).length], worth = c => { let [p, q] = cnt(c); while (p && q) { p--; q--; } return p - q; };
const is = (i, p, q) => { const c = chips(draw(i)); ok(cnt(c).join() === [p, q].join() && worth(c) === p - q, `第 ${i + 1} 步 正 ${p} 負 ${q}: ${cnt(c)}`); };
const [a, b] = k.sub, [e, f] = k.neg;
is(0, 1, 1); is(1, a, 0); is(2, a, 0); is(3, a + b, b); is(4, a + b, 0); is(5, a + b, 0); is(7, 0, e + f);
{ const c = chips(at(1.35)); ok(cnt(c).join() === k.add.join() && worth(c) === add(5, -3) && worth(c) === 2, '第 2 步抵消前：5 正 3 負'); }
ok(worth(chips(draw(2))) === worth(chips(draw(3))), '放進 3 對，大小沒變');
{ const c = chips(draw(3)); ok(c.filter(x => x.v < 0).every(x => c.some(y => y.v > 0 && y.x === x.x)), '每張負片上面都有一張正片'); }
ok(worth(chips(draw(4))) === sub(a, -b) && sub(a, -b) === 5 && sub(a, -b) === add(a, b) && sub(a, b) === -1, '2−(−3)＝5＝2＋3；2−3＝−1');
{ const c = chips(draw(6), 23), L = c.filter(x => x.x < 320), R = c.filter(x => x.x > 320); ok(worth(L) === sub(a, b) && L.length === 1 && worth(R) === sub(a, -b) && R.length === 5, '第 7 步 左邊 −1、右邊 5'); }
ok(worth(chips(draw(7))) === sub(-e, f) && sub(-e, f) === -6 && ![2, -2].includes(sub(-e, f)), '−2−4＝−6');
ok(t.every((_, i) => { const m = [...draw(i).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="(32|23)"/g)].map(x => [+x[1], +x[2], +x[3]]); return m.length && m.every((p, j) => m.slice(j + 1).every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= p[2] + q[2])); }), '停住時片子不重疊');
ok(has(t[0], '抵消成 0') && has(t[1], '5＋(−3)', '3 對', '2 張正片') && has(t[2], '2−(−3)', '沒有負片') && has(t[4], '剩下 5 張正片') && has(t[5], '2−(−3)＝2＋3＝5') && has(t[6], '錯法', '2−3', '−1') && has(t[7], '−2−4', '−6'), '旁白的數字');
// 每一步停下來時圖上的大字和算式（字級 36 以下的刻度、片子不算），一個字都不能差
['有 1 元 欠 1 元 抵消成 0 1 ＋(−1) ＝0',
  '5 ＋(−3) ＝2',
  '沒有負片 2 −(−3) ＝？',
  '0 0 0 2 ＋0 ＋0 ＋0 ＝2',
  '2 −(−3) ＝5',
  '原本 2 多了 3 少欠 3 元，就是多 3 元 2 −(−3) ＝ 2 ＋3 ＝5',
  '✗ 2−3 拿走 3 元 ✓ 2−(−3) 拿走欠的 3 元 −1 5',
  '原本欠 2 再欠 4 −2 −4 ＝−6'].forEach((w, i) => { const g = [...draw(i).matchAll(/<text [^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].filter(m => +m[1] > 36).map(m => m[2]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字: ${g}`); });

const [P, Q, R] = S.prac, one = (p, x) => p.opts.filter(o => o === n(x)).length === 1 && p.opts[p.ans] === n(x), g = p => sub(p.calc.a, p.calc.b);
ok(P.q === '(−4)−(−7)＝？' && one(P, g(P)) && g(P) === 3 && P.opts.includes(n(sub(-4, 7))) && P.opts.includes(n(-g(P))) && has(P.why, '−4＋7＝3', '−11', '−3'), '練習 1：3');
ok(Q.q === '(−6)−3＝？' && one(Q, g(Q)) && [add(-6, 3), sub(6, 3), -g(Q)].every(x => x !== g(Q) && Q.opts.includes(n(x))) && new Set(Q.opts).size === 4, '練習 2：−9');
ok(has(R.q, n(R.calc.a) + ' 度', n(R.calc.b) + ' 度') && R.ans[0] === g(R) && g(R) === 9 && ![sub(4, 5), sub(5, 4)].includes(9) && has(R.why, '4−(−5)＝4＋5＝9', '−1', '寫 1'), '練習 3：9');
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-AQ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
