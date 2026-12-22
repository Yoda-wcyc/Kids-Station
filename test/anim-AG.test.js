// anim-AG.test.js — 🎬 AG 平均速率：一分鐘一分鐘走一趟來回（20＋30 分鐘、2400 公尺）、用 48 和 50 各走 50 分鐘看有沒有剛好到家、途中每一刻的位置、練習重算（node test/anim-AG.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AG.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AG:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), near = (a, b) => Math.abs(a - b) <= 0.11;
// 一段一段走，走到為止：回傳幾分鐘（小時）
const steps = (d, v) => { let n = 0; for (let m = 0; m < d; m += v) n++; return n; };
const t1 = steps(1200, 60), t2 = steps(1200, 40), avg = []; for (let v = 1; v <= 100; v++) { let m = 0; for (let i = 0; i < t1 + t2; i++) m += v; if (m === 2400) avg.push(v); }
ok(t1 === 20 && t2 === 30 && k.t1 === 20 && k.t2 === 30 && k.tt === 50 && k.all === 2400 && avg.join() === '48' && k.avg === 48 && k.bad === 50, 'only 48 fits: ' + avg);
ok(50 * 50 === 2500 && 2500 - k.all === 100, 'at 50 it is 100 m too far');

const mid = (i, p) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), lin = S.steps[i].lin || [], v = {}; Object.keys(b).forEach(x => { v[x] = lin.includes(x) ? a[x] + (b[x] - a[x]) * p : b[x]; }); return v; };
const draw = v => S.draw(typeof v === 'number' ? A.stateAt(S, v) : v, A.h);
const heads = (s, c) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="9" fill="([^"]*)"/g)].filter(m => m[3] === c).map(m => ({ x: +m[1], y: +m[2] }));
// 位置：一小段一小段走（每次 0.1 分鐘），碰到學校就回頭
const at = (T, speed) => { let x = 0, d = 1; for (let i = 0; i < Math.round(T * 10); i++) { x += d * speed(d) / 10; if (d > 0 && x >= 1200 - 1e-6) { d = -1; x = 2400 - x; } } return x; };
const an = d => d > 0 ? 60 : 40, X = m => k.X0 + m * k.SC;
[[1, 0, 20], [2, 20, 50]].forEach(([i, a, b]) => { for (let p = 0; p <= 1.0001; p += 0.1) { const T = a + (b - a) * p, h = heads(draw(mid(i, p)), C.blue); ok(h.length === 1 && near(h[0].x, X(at(T, an))), `step ${i + 1} minute ${T.toFixed(1)}: ${h[0] && h[0].x}`); } });
[[4, 50], [7, 48]].forEach(([i, V]) => { for (let p = 0.06; p <= 1.0001; p += 0.047) { const T = Math.round(500 * p) / 10, s = draw(mid(i, T / 50)), h = heads(s, C.blue), q = heads(s, C.pur); ok(h.length === 1 && q.length === 1 && near(h[0].x, X(at(T, an))) && near(q[0].x, X(at(T, () => V))), `race ${V}, minute ${T}`); } });
ok(near(heads(draw(4), C.pur)[0].x, X(-100)) && near(heads(draw(4), C.blue)[0].x, X(0)), 'step 5: 100 m past home'); ok(near(heads(draw(7), C.pur)[0].x, X(0)) && near(heads(draw(7), C.blue)[0].x, X(0)), 'step 8: home together');
ok(heads(draw(4), C.blue)[0].y > heads(draw(0), C.blue)[0].y, 'coming back on the other side of the road');
// 時間長條照比例
const bar = [...draw(5).matchAll(/<rect x="([\d.]+)" y="296" width="([\d.]+)"/g)].map(m => +m[2]); ok(bar.join() === [20 * k.BM, 30 * k.BM].join(), 'time bar 20 : 30 ' + bar);

ok(t[1].includes('1200÷60＝20') && t[2].includes('1200÷40＝30') && t[3].includes(`(60＋40)÷2＝${(60 + 40) / 2}`) && t[4].includes('多走了 100 公尺') && t[5].includes('慢的有 30 分鐘') && t[6].includes('1200×2＝2400') && t[6].includes('20＋30＝50') && t[7].includes('2400÷50＝48'), 'step text');

// 練習：總距離、總時間一段一段加
const [P1, P2, P3] = S.prac, num = o => parseFloat(o);
let d = 0, h = 0; P1.calc.legs.forEach(([v, n]) => { for (let i = 0; i < n; i++) { d += v; h++; } });
ok(d === 56 && h === 4 && num(P1.opts[P1.ans]) * h === d && P1.opts.filter(o => num(o) * h === d).length === 1 && P1.opts.includes((20 + 12) / 2 + ' 公里') && P1.opts.includes((20 + 12) / 4 + ' 公里') && P1.opts.includes(d + ' 公里') && P1.opts.every(o => P1.why.includes(num(o))), 'prac 1: 14');
const n2 = steps(600, 60) + steps(600, 30); ok(P2.calc.d === 600 && P2.q.includes('600') && n2 === 30 && P2.ans[0] * n2 === 1200 && P2.ans[0] === 40 && P2.why.includes(`寫 ${(60 + 30) / 2} `) && P2.why.includes(`寫 ${600 / 30} `), 'prac 2: 40');
const n3 = steps(6, 2) + steps(6, 3); ok(n3 === 5 && P3.opts.filter(o => Math.round(num(o) * 10) * n3 === 120).length === 1 && Math.round(num(P3.opts[P3.ans]) * 10) * n3 === 120 && P3.opts.includes('2.5 公里') && P3.opts.includes('1.2 公里') && P3.opts.every(o => P3.why.includes(num(o))), 'prac 3: 2.4');
console.log(`anim-AG: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
