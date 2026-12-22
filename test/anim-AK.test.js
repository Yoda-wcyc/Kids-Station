// anim-AK.test.js — 🎬 AK 基準量：用「幾份」重算（1 成＝1 份），從 1 開始找去年的人數；圖上三個場景的長度照比例；練習正解和錯選項重算（node test/anim-AK.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AK.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AK:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 把 n 分成 10 份，取 q 份（一份一份加）；倒回去＝一個一個試，哪一個數的 q 份剛好是 x
const part = (n, q) => { let s = 0; for (let i = 0; i < q; i++) s += n / 10; return s; }, back = (x, q) => { let n = 1; while (n * q !== x * 10) if (++n > 1e5) return -1; return n; };
ok(part(k.last, 12) === k.now && k.now === 240 && back(k.now, 12) === k.last && part(k.now, 8) === k.wrong && k.wrong === 192 && k.wrong !== k.last, '200 → 240; back is 200, not 192');
ok((k.a - k.b) * 100 / k.b === k.more && k.more === 25 && (k.a - k.b) * 100 / k.a === k.less && k.less === 20, '25% more, 20% less');
ok(part(k.p0, 12) === k.p1 && part(k.p1, 8) === k.p2 && k.p2 === 96, '100 → 120 → 96');
ok(has(t[0], '200 人', '多 2 成', '去年是基準量') && has(t[1], '12 份', '1.2 倍') && has(t[2], '200×1.2＝240') && has(t[4], '240×0.8＝192', '不是 200') && has(t[5], '240÷1.2＝200') && has(t[6], '10÷40＝0.25', '25%') && has(t[7], '10÷50＝0.2', '20%') && has(t[8], '100×1.2＝120') && has(t[9], '120×0.8＝96'), 'step text');

// 圖：同一場景裡，格子加起來的長度照人數、張數、錢
const rects = s => (s.match(/<rect [^>]*>/g) || []).map(r => { const g = a => +(new RegExp(` ${a}="([\\d.-]+)"`).exec(r) || [])[1]; return { x: g('x'), y: g('y'), w: g('width'), f: / fill="([^"]*)"/.exec(r)[1], c: / stroke="([^"]*)"/.exec(r)[1] }; });
const row = (i, y, fs) => rects(draw(i)).filter(r => r.y === y && r.c !== 'none' && fs.includes(r.f)), len = q => q.reduce((s, r) => s + r.w, 0);
[1, 2, 5].forEach(i => { const q = row(i, 206, [C.blueL, C.priL]); ok(q.length === 12 && q.filter(r => r.f === C.priL).length === 2 && near(len(q), k.now * k.u) && rects(draw(i)).some(r => r.y === 112 && near(r.w, k.last * k.u)), `step ${i + 1}: 10 parts vs 10 + 2 parts`); });
{ const q = row(4, 206, [C.noL]), z = row(4, 206, [C.paper]); ok(q.length === 8 && z.length === 2 && near(len(q), k.wrong * k.u) && near(len(q) + len(z), k.now * k.u) && k.last * k.u - len(q) > 10, 'step 5: 今年 cut in 10, 8 left = 192, shorter than 去年'); }
[6, 7].forEach(i => { const q = row(i, 116, [C.blueL]), z = row(i, 210, [C.blueL, C.priL]); ok(q.length === 4 && z.length === 5 && z.filter(r => r.f === C.priL).length === 1 && near(len(q), k.b * k.ub) && near(len(z), k.a * k.ub), `step ${i + 1}: 4 cells vs 5 cells`); });
{ const a = row(9, 60, [C.blueL]), b = row(9, 142, [C.blueL, C.priL]), c = row(9, 254, [C.okL]); ok(a.length === 10 && b.length === 12 && c.length === 8 && near(len(a), k.p0 * k.uc) && near(len(b), k.p1 * k.uc) && near(len(c), k.p2 * k.uc), 'step 10: 100 / 120 / 96'); }

// 練習
const v = o => +/^[\d.]+/.exec(o)[0], [P, Q, W] = S.prac, chk = (p, x, ws) => v(p.opts[p.ans]) === x && p.opts.filter(o => v(o) === x).length === 1 && ws.length === p.opts.length - 1 && ws.every(y => p.opts.some(o => v(o) === y) && p.why.includes(p.opts.find(o => v(o) === y)));
const n = P.calc.now, up = 10 + P.calc.p / 10; ok(has(P.q, `${n} 人`, '多二成') && P.calc.p === 20 && chk(P, back(n, up), [part(n, 20 - up), n - P.calc.p, part(n, up)]) && P.opts[P.ans] === '300 人', 'prac 1: 300');
const { p, up: u, pay } = Q.calc, mid = part(p, 10 + u / 10); ok(has(Q.q, `${p} 元`, '加 3 成', '打七折') && chk(Q, part(mid, pay / 10), [p, part(p, pay / 10), mid]) && Q.opts[Q.ans] === '455 元', 'prac 2: 455');
const { base, x } = W.calc, less = (base - x) * 100 / base; ok(has(W.q, `${base} 張`, `${x} 張`) && chk(W, less, [(base - x) * 100 / x, base - x, 100 - less]) && less === 20, 'prac 3: ' + less);
console.log(`anim-AK: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
