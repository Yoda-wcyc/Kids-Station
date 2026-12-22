// anim-CI.test.js — 🎬 CI 十字交乘：磁磚從圖上數、不重疊、拼滿長方形；分解式用很多個 x 代進去比（node 測試/anim-CI.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CI.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CI:', m); } };
const k = S.key, h = A.h, C = h.C, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), has = (s, ...x) => x.every(y => s.includes(y)), num = s => +s.replace('−', '-').replace('＋', '');
const list = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)<\/text>/g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] })), txt = s => list(s).map(z => z.s).join('');
const tiles = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="4" fill="([^"]*)"/g)].map(m => ({ x: +m[1] - 1, y: +m[2] - 1, w: +m[3] + 2, h: +m[4] + 2, k: m[5] === C.purL ? 'xx' : m[5] === C.blueL ? 'x' : '1' }));
const cnt = (T, z) => T.filter(a => a.k === z).length, over = T => T.some((a, i) => T.slice(i + 1).some(b => a.x < b.x + b.w - 0.1 && b.x < a.x + a.w - 0.1 && a.y < b.y + b.h - 0.1 && b.y < a.y + a.h - 0.1)), area = T => T.reduce((n, a) => n + a.w * a.h, 0);
const box = T => { const x = Math.min(...T.map(a => a.x)), y = Math.min(...T.map(a => a.y)); return [Math.max(...T.map(a => a.x + a.w)) - x, Math.max(...T.map(a => a.y + a.h)) - y]; };

// 每一步都是同樣的 20 片，不重疊、不出圖
[1, 2, 3, 4, 5].forEach(p => { const T = tiles(at(p)); ok(cnt(T, 'xx') === 1 && cnt(T, 'x') === k.b && cnt(T, '1') === k.n && !over(T) && T.every(a => a.x >= 10 && a.x + a.w <= 630), `step ${p}: 1, 7, 12 tiles, no overlap, inside`); });
[1.3, 2.4, 3.4, 4.4].forEach(p => ok(tiles(at(p)).length === 1 + k.b + k.n, 'moving: still 20 tiles at ' + p));
// 缺的長條＝需要的 − 7；3×4 剛好拼滿；5×2 多 2 小塊
const miss = p => (at(p).match(/stroke-dasharray="7 5"/g) || []).length;
k.tries.forEach(([r, b], i) => { const T = tiles(at(i + 2)), W = k.xl + r * k.u, H = k.xl + b * k.u, need = r + b, inn = T.filter(a => a.x + a.w <= Math.min(...T.map(z => z.x)) + W + 0.1);
  ok(miss(i + 2) === Math.max(0, need - k.b), `step ${i + 2}: missing strips ${miss(i + 2)}`);
  if (r * b === k.n) ok(Math.abs(box(T)[1] - H) < 0.1 && W * H - area(T) === (need - k.b) * k.u * k.xl, `step ${i + 2}: gap is ${need - k.b} strips`);
  else ok(k.n - r * b === 2 && inn.length === T.length - 2 && Math.abs(area(inn) - W * H) < 0.1 && need === k.b, 'step 5: 7 strips fit, but 2 unit tiles are left'); });
ok(k.tries.filter(([r, b]) => r * b === k.n && r + b === k.b).length === 1 && has(t[1], '1＋12＝13') && has(t[2], '2＋6＝8') && has(t[3], '3＋4＝7', 'x＋3', 'x＋4') && has(t[4], '2×5＝10', '多出 2'), 'only 3×4 works; step text');

// 式子 → 用 x＝−9～9 代進去算
const ev = (f, x) => (f.match(/\([^)]*\)/g) || [f]).reduce((p, q) => p * (q.replace(/[()]/g, '').replace(/\^\{2\}/g, '²').match(/[＋−]?[^＋−]+/g).reduce((s, z) => { const m = /^([＋−]?)(\d*)(x?)(²?)$/.exec(z); return s + (m[1] === '−' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]) * (m[3] ? (m[4] ? x * x : x) : 1); }, 0)), 1);
const same = (a, b) => { for (let x = -9; x <= 9; x++) if (ev(a, x) !== ev(b, x)) return false; return true; };
ok(ev('2x^{2}＋7x＋3', 2) === 25 && ev('(x−3)(x＋4)', 1) === -10, 'the checker itself');
ok(same('x^{2}＋7x＋12', '(x＋3)(x＋4)') && !same('x^{2}＋7x＋12', '(x＋2)(x＋5)') && same('x^{2}−x−12', '(x＋3)(x−4)') && same('2x^{2}＋7x＋3', '(2x＋1)(x＋3)') && !same('2x^{2}＋7x＋3', '(2x＋3)(x＋1)'), 'factorings');
ok(same('x^{2}＋x−12', '(x−3)(x＋4)') && has(t[7], '(x−3)(x＋4)', '變成 x，不是 −x') && same('2x^{2}＋5x＋3', '(2x＋3)(x＋1)') && has(t[8], '2x＋3x＝5x') && has(t[9], '6x＋x＝7x', '(2x＋1)(x＋3)'), 'wrong ones: x and 5x');
// 十字表：從圖上讀左右兩欄，橫著讀乘開，中間那一項要跟圖上寫的一樣
k.x.forEach(({ k: p, q, want }) => {
  const Z = list(at(p)), col = (a, b, y) => Z.filter(z => z.x > a && z.x < b && Math.abs(z.y - y) < 1).map(z => z.s).join(''), f = [110, 220].map(y => `(${col(40, 160, y)}${col(200, 310, y)})`).join('');
  let mid = 0; for (let x = 1; x < 2; x++) mid = (ev(f, x) - ev(f, -x)) / 2;                     // 一次項＝(f(1)−f(−1))÷2
  const sum = Z.filter(z => z.y === 226).map(z => z.s).join('').split('＝')[1], c = sum === 'x' ? 1 : sum === '−x' ? -1 : num(sum.replace('x', ''));
  ok(c === mid && (mid === want) === same(f, q), `cross step ${p}: ${f} middle ${sum}`);
  ok(txt(at(p)).includes(mid === want ? '中間對了' : '中間不對') && (mid !== want || txt(at(p)).includes(f)), `cross step ${p}: verdict`);
});
{ const y = p => list(at(p)).filter(z => z.x > 180 && z.x < 320 && z.y > 100 && z.y < 225 && /^[＋][13]$/.test(z.s)).sort((a, b) => a.s < b.s ? -1 : 1).map(z => z.y); const a = y(9.16), b = y(10); ok(a[0] > a[1] && b[0] < b[1], 'step 10: 1 and 3 swap places ' + a + ' → ' + b); }

// 練習
S.prac.forEach((P, j) => { const q = /^\S+/.exec(P.q)[0], [a, b, c] = P.calc.t;
  P.opts.forEach((o, i) => { const [p, r, s, u] = P.calc.o[i]; ok(same(o, q) === (i === P.ans), `prac ${j + 1} ${o}`); for (let x = -3; x <= 3; x++) if ((p * x + r) * (s * x + u) !== ev(o, x)) ok(false, 'calc matches ' + o); ok(P.why.includes(o), 'why explains ' + o); if (i !== P.ans) { const m = p * u + r * s, e = r * u; ok(m !== b || e !== c, 'wrong for a reason'); ok(P.why.includes(String(Math.abs(m !== b ? m : e))), `prac ${j + 1}: why says ${m !== b ? m + 'x' : e}`); } });
  for (let x = -3; x <= 3; x++) if (a * x * x + b * x + c !== ev(q, x)) ok(false, 'calc matches question ' + q); });
console.log(`anim-CI: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
