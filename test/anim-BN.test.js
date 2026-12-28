// anim-BN.test.js — 🎬 BN 垂直和中垂線：從圖上的線段量長度、量角度、一點一點走看弧碰到直線幾次、對摺後 D 疊到 E；練習和錯的選項重算（node 測試/anim-BN.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BN.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BN:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.2) => Math.abs(a - b) <= e;   // draw(i)＝第 i 步
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4, dot = (v, p, q) => (p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1]);
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6] })), seg = (i, p, q) => lines(draw(i)).find(l => same(l.p, p) && same(l.q, q));
const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]), word = (i, s) => words(i).filter(x => x === s).length;

// 三條線段：圖上的長度 ÷ 一格 ＝ 寫的數字；沿著直線一點一點走，B 是最近的
[['A', 13], ['B', 12], ['C', 15]].forEach(([n, len]) => { ok(near(D(k.P, k[n]) / k.U, len, 1e-9) && k['P' + n] === len && seg(1, k.P, k[n]) && word(1, String(len)) === 1 && t[0].includes(`P${n}＝${len}`), `P${n}＝${len}`); });
{ let best = null; for (let x = 40; x <= 600; x++) { const d = D(k.P, [x, k.B[1]]); if (!best || d < best[1]) best = [x, d]; } ok(best[0] === k.B[0] && best[1] === 12 * k.U, '直線上離 P 最近的點就是 B'); }
ok(dot(k.B, k.P, k.C) === 0 && dot(k.A, k.P, k.C) !== 0 && dot(k.C, k.P, k.A) !== 0, '只有 PB 垂直直線');
{ const m = /<path d="M([\d.-]+) ([\d.-]+)A(\d+) \d+ 0 0 0 ([\d.-]+) ([\d.-]+)"/.exec(draw(2)); const p = [+m[1], +m[2]], q = [+m[4], +m[5]], r = +m[3];
  ok(r === 12 * k.U && near(D(p, k.P), r, 0.2) && near(D(q, k.P), r, 0.2) && p[0] < k.A[0] && q[0] > k.B[0], '弧的半徑是 12');
  let on = 0; for (let a = 35; a <= 145; a++) if (k.P[1] + r * Math.sin(a * Math.PI / 180) >= k.B[1] - 1e-9) on++; ok(on === 1, '弧只碰到直線 1 點: ' + on);
  const red = lines(draw(2)).filter(l => l.c === C.no && l.w === 9).map(l => Math.round(D(l.p, l.q) / k.U)); ok(red.join() === '1,3', '長出來的部分：13−12、15−12'); }
{ const g = seg(3, k.P, k.B), r = seg(4, k.P, k.A); ok(g && g.c === C.ok && r && r.c === C.no && has(t[2], '垂直', '最短', '是 12') && has(t[3], '錯法', 'PA＝13'), '第 3、4 步：綠的 PB、紅的 PA'); }
{ const mid = Object.assign({}, A.stateAt(S, 3), { s: 0.5 }), l = lines(S.draw(mid, A.h)).filter(x => x.c === C.no && same(x.p, k.P)).map(x => D(x.p, x.q) / k.U); ok(l.some(x => x < 13 && x > 12), '往 B 靠的途中真的變短'); }

// 中垂線、對摺
ok(D(k.D, k.E) === 10 * k.U && D(k.D, k.M) === 5 * k.U && D(k.M, k.E) === 5 * k.U && has(t[4], '長 10') && has(t[5], '都是 5', '90°'), 'DE＝10，M 是中點');
{ const at = i => { const v = lines(draw(i)).filter(l => l.w === 6 && same(l.p, k.M)); return v.map(l => l.q); }; ok(at(5).some(p => same(p, k.D)) && at(6).every(p => same(p, k.E)) && at(6).length === 2 && at(7).every(p => same(p, k.E)) && at(8).some(p => same(p, k.D)), 'D 摺過去疊到 E，打開回到原位'); }
{ const Q = i => [k.M[0], k.M[1] - A.stateAt(S, i - 1).qm * k.U]; [8, 9].forEach(i => { const a = seg(i, Q(i), k.D), b = seg(i, Q(i), k.E); ok(a && b && near(D(a.p, a.q), D(b.p, b.q), 1e-6) && dot(k.M, Q(i), k.E) === 0, `第 ${i} 步 QD＝QE`); });
  ok(D(Q(8), k.D) === 13 * k.U && word(8, '13') === 2 && word(7, '13') === 0 && word(9, '13') === 0 && D(Q(9), k.D) < D(Q(8), k.D) && seg(7, Q(7), k.E) && has(t[7], '都是 13'), '第 8 步是 13，第 9 步變短'); }

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '直線 13 A 12 B 15 C 哪條最短？ P',
    '直線 13 A 12 B 15 C 張開 12 只碰到 1 點 P',
    '直線 13 A 12 B 15 C 垂直 → 最短 距離＝12 P',
    '直線 13 A 12 B 15 C 距離 13 ✗ 還會變短 P',
    '中垂線 E D M DE＝10 M 是中點 垂直 DE',
    '5 E D M 都是 90° DM＝ME D 疊到 E',
    'Q E D M Q 沒有動 D 疊到 E QD 疊到 QE',
    'Q 13 13 E D M QD＝QE 對摺 完全重合',
    'Q E D M 一起變短 QD＝QE 每一點都一樣'
  ];
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(words(i + 1).join(' ') === w, `第 ${i + 1} 步圖上的字：${words(i + 1).join(' ')}`)); }

// 練習：代回去、列舉
const [P, Q, W] = S.prac;
{ const { a, b, c } = P.calc; let xs = []; for (let x = -50; x <= 50; x++) if (a * x + b === c) xs.push(x); ok(xs.join() === String(P.ans[0]) && P.ans[0] === 4 && has(P.q, '2x＋3', 'QE＝11') && [(c + b) / a, c - b].every(x => x !== 4 && P.why.includes(`寫 ${x} `)), '題 1'); }
{ const [pa, pb, pc] = Q.calc.all; ok(pb * pb + Q.calc.ab ** 2 === pa * pa && pb * pb + Q.calc.bc ** 2 === pc * pc && Q.opts[Q.ans] === String(Math.min(...Q.calc.all)) && Q.opts.every(o => Q.calc.all.includes(+o)) && has(Q.q, `PA＝${pa}`, `PB＝${pb}`, `PC＝${pc}`), '題 2：三條真的畫得出來，最短的是垂直那條'); }
{ const { dm, qd } = W.calc, de = dm + dm; ok(W.opts[W.ans] === String([qd, qd, de].reduce((x, y) => x + y)) && [qd + qd + dm, qd + de, qd + dm].every(x => W.opts.includes(String(x)) && W.why.includes(`${x} `)) && has(W.q, `DM＝${dm}`, `QD＝${qd}`) && dm < qd, '題 3'); }
ok(Q.ans !== W.ans, '正解位置不一樣');
console.log(`anim-BN: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
