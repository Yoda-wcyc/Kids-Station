// anim-AR.test.js — 🎬 AR 乘負數：從圖上量箭頭指到哪、是不是真的繞著 0 轉半圈；乘法用一次一次加（減）重算（node 測試/anim-AR.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AR.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AR:', m); } };
const k = S.key, h = A.h, C = h.C, n = h.n, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.03) => Math.abs(a - b) <= e;
const mul = (a, b) => { let s = 0; for (let i = 0; i < Math.abs(b); i++) s = b > 0 ? s + a : s - a; return s; }, div = (a, b) => { for (let q = -99; q <= 99; q++) if (mul(q, b) === a) return q; }, all = a => a.reduce((x, y) => mul(x, y), 1);
// 主角箭頭（從 0 出發、粗 9）：指到哪、長幾格、從右邊往上轉幾度
const arrows = s => [...s.matchAll(/<line x1="320" y1="278" x2="[\d.-]+" y2="[\d.-]+" stroke="([^"]*)" stroke-width="9"[^>]*\/><path d="M([\d.-]+) ([\d.-]+)L/g)].map(m => { const x = (m[2] - k.o[0]) / k.u, y = (k.o[1] - m[3]) / k.u; return { c: m[1], v: x, r: Math.hypot(x, y), a: Math.atan2(y, x) * 180 / Math.PI }; });
const tip = p => arrows(at(p))[0];
[[1, mul(2, 3)], [2, mul(2, -1)], [3, mul(-2, -1)], [4, mul(-2, 3)], [5, mul(-2, -3)], [8, div(-6, -3)]].forEach(([p, v]) => { const w = tip(p); ok(near(w.v, v) && near(w.r, Math.abs(v)) && w.c === (v > 0 ? C.blue : C.no), `第 ${p} 步指到 ${v}: ${w.v}`); });
ok(mul(-2, -3) === 6 && mul(-2, 3) === -6 && div(-6, -3) === 2 && k.a === 2 && k.k === 3, '算式');
// 真的轉半圈：角度從頭到尾只往一邊走 180 度、長度不變，走到一半時箭頭指正上方
[[1.3, 1.85, 0, 180, 2], [2.1, 2.8, 180, 0, 2], [3.1, 3.5, 0, 180, 2], [4.48, 4.85, 180, 0, 6], [7.56, 7.86, 180, 0, 2]].forEach(([p0, p1, a0, a1, r]) => {
  const W = Array.from({ length: 21 }, (_, i) => tip(p0 + (p1 - p0) * i / 20)), d = Math.sign(a1 - a0);
  ok(near(Math.abs(W[0].a), a0, 0.5) && near(Math.abs(W[20].a), a1, 0.5) && W.every(w => near(w.r, r, 0.02)) && W.slice(1, 20).every((w, i, z) => w.a > 0 && (!i || (w.a - z[i - 1].a) * d > 0)) && near(W[10].a, 90, 1), `繞著 0 轉半圈 ${p0} 半徑 ${r}`);
});
// 錯法：紅箭頭停在 −6、綠箭頭是對的 6，少轉的半圈半徑也是 6
{ const w = arrows(at(6)); ok(w.length === 2 && w.some(x => x.c === C.ok && near(x.v, mul(-2, -3))) && w.some(x => x.c === C.no && near(x.v, -6)) && has(at(6), 'A240 240 0 0 1', '少轉這半圈'), '第 6 步 −6 是錯的'); }
// 轉盤：第 n 個轉 n 次半圈，左邊＝負、右邊＝正
{ const d = [...at(7).matchAll(/stroke-width="8"[^>]*\/><path d="M([\d.]+) ([\d.]+)L/g)].map(m => +m[1]), words = [...at(7).matchAll(/>([正負]的)</g)].map(m => m[1]);
  ok(d.length === 4 && words.length === 4 && k.turns.every((c, i) => { const v = all(Array(c).fill(-1)); return (d[i] > 95 + i * 150) === (v > 0) && words[i] === (v > 0 ? '正的' : '負的'); }), '負號 1～4 個: ' + words); }
ok(has(t[0], '指到 6') && has(t[1], '從 2 轉到 −2') && has(t[3], '(−2)×3', '−6') && has(t[4], '(−2)×(−3)＝6') && has(t[5], '錯法', '−6') && has(t[7], '(−6)÷(−3)', '到 2'), '旁白的數字');
// 每一步停下來時圖上的大字和算式（字級 32 以下的刻度、片子不算），一個字都不能差
['拉長成 3 倍 2×3 ＝6',
  '轉半圈 2×(−1) ＝−2',
  '又轉半圈 (−2)×(−1) ＝2',
  '① 轉半圈 ② 拉長成 3 倍 (−2)×3 ＝−6',
  '① 拉長成 3 倍 ② 轉半圈 (−2)×(−3) ＝6',
  '少轉這半圈！ 只有拉長 要轉到 6 ✓ (−2)×(−3) ＝−6 ✗',
  '偶數個負號 → 正 奇數個負號 → 負 1 個 負的 2 個 正的 3 個 負的 4 個 正的',
  '① 縮成  1 3 ② 轉半圈 (−6)÷(−3) ＝2'].forEach((w, i) => { const g = [...at(i + 1).matchAll(/<text [^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].filter(m => +m[1] > 32).map(m => m[2]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字: ${g}`); });

const [P, Q, R] = S.prac, one = (p, x) => p.opts.filter(o => o === n(x)).length === 1 && p.opts[p.ans] === n(x), sum = a => a.reduce((x, y) => x + y, 0), w = a => a.map(x => x < 0 ? `(${n(x)})` : n(x)).join('×') + '＝？';
ok(P.q === w(P.calc.n) && one(P, all(P.calc.n)) && all(P.calc.n) === -24 && [-all(P.calc.n), sum(P.calc.n)].every(x => P.opts.includes(n(x)) && P.why.includes(n(x))), '練習 1：−24');
ok(Q.q === '(−12)÷(−4)＝？' && one(Q, div(Q.calc.a, Q.calc.b)) && [-div(-12, -4), -12 - -4].every(x => x !== 3 && Q.opts.includes(n(x)) && Q.why.includes(n(x))), '練習 2：3');
ok(R.q === w(R.calc.n) && one(R, all(R.calc.n)) && [-all(R.calc.n), sum(R.calc.n)].every(x => R.opts.includes(n(x)) && R.why.includes(n(x))) && sum(R.calc.n) !== all(R.calc.n), '練習 3：−30');
ok(new Set(S.prac.map(p => p.ans)).size === 3, '正解位置都不一樣');
console.log(`anim-AR: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
