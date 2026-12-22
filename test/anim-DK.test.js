// anim-DK.test.js — 🎬 DK 證明：質數一個一個除、燈泡和 11×11 的點從圖上數；中點四邊形用畫出來的線段座標量（node 測試/anim-DK.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DK.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DK:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), at = (i, o) => S.draw(Object.assign({}, A.stateAt(S, i), o), A.h);
const near = (a, b, e = 0.25) => Math.abs(a - b) < e, has = (s, x) => s.includes('>' + x + '<');
const divs = n => { const d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
// 數字：後一個比前一個多 2n（不套公式），一個一個找因數
const seq = [11]; for (let n = 1; n <= 10; n++) seq.push(seq[n - 1] + n + n);
ok(seq.slice(0, 10).every(x => divs(x).length === 2) && divs(seq[10]).join() === '1,11,121', 'primes 0–9, 121 is not: ' + seq);
ok(t[0].includes(seq.slice(0, 3).join('、')) && t[1].includes(seq.slice(3, 10).join('、')) && t[2].includes('121＝11×11') && seq[10] === 121, 'text numbers');
const texts = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]), shown = i => texts(at(i)).filter(x => /^\d+$/.test(x) && seq.includes(+x)).map(Number);
ok(shown(0).join() === seq.slice(0, 3).join() && shown(1).join() === seq.slice(0, 10).join() && shown(2).join() === seq.join(), 'bulbs lit 3 / 10 / 11');
[4, 6, 9].forEach(n => ok(texts(at(1, { n })).includes(`試了 ${n} 個，都是質數`), 'live counter ' + n));
{ const r = [...at(2).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="3.2"/g)]; ok(r.length === seq[10] && new Set(r.map(m => m[1])).size === 11 && new Set(r.map(m => m[2])).size === 11, '121 dots in 11 rows of 11'); }
// 圖形：外框四個頂點；裡面四條邊（粗 5）兩組對邊平行又等長，拉動的每一刻都是
const line = r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: [+q('x1'), +q('y1')], q: [+q('x2'), +q('y2')], c: q('stroke'), w: +q('stroke-width') }; };
const lines = s => (s.match(/<line [^>]*>/g) || []).map(line), vec = l => [l.q[0] - l.p[0], l.q[1] - l.p[1]], len = l => Math.hypot(...vec(l));
const frame = s => { const m = new RegExp(`<path d="M([^"]*)Z" fill="none" stroke="${C.ink.replace(/[()]/g, '\\$&')}" stroke-width="3.5"`).exec(s); return m[1].split('L').map(p => p.split(' ').map(Number)); };
const inner = s => lines(s).filter(l => l.w === 5).slice(0, 4), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]);
const shapes = new Set();
for (let k = 0; k <= 20; k++) { const s = at(4, { drag: k / 20 }), V = frame(s), [hg, gf, fe, eh] = inner(s); shapes.add(V.join('|'));
  ok(same(hg.p, mid(V[3], V[0])) && same(hg.q, mid(V[2], V[3])) && same(fe.p, mid(V[1], V[2])) && same(fe.q, mid(V[0], V[1])), 'midpoints ' + k);
  ok(near(vec(hg)[0], -vec(fe)[0]) && near(vec(hg)[1], -vec(fe)[1]) && near(vec(gf)[0], -vec(eh)[0]) && near(vec(gf)[1], -vec(eh)[1]), 'parallelogram ' + k); }
ok(shapes.size > 8, 'the vertices really move');
{ const V = frame(at(3)), side = V.map((p, i) => Math.hypot(p[0] - V[(i + 1) % 4][0], p[1] - V[(i + 1) % 4][1])), cr = V.map((p, i) => { const q = V[(i + 1) % 4], r = V[(i + 2) % 4]; return Math.abs((q[0] - p[0]) * (r[0] - q[0]) + (q[1] - p[1]) * (r[1] - q[1])); }); ok(new Set(side.map(Math.round)).size === 4 && cr.every(x => x > 3000), 'a general quadrilateral: no equal sides, no right angle'); }
// 理由：AC 是中點連線的 2 倍、方向一樣；搬到 AC 上的兩段接起來剛好是 AC 的長
[[6, C.pri, 0], [7, C.blue, 2]].forEach(([i, c, n]) => { const s = at(i), ac = lines(s).find(l => l.c === C.pur), m = inner(s)[n], cs = lines(s).filter(l => l.w === 5).slice(4).filter(l => l.c === c); const cross = vec(ac)[0] * vec(m)[1] - vec(ac)[1] * vec(m)[0];
  ok(near(len(ac), 2 * len(m)) && Math.abs(cross) / len(ac) < 0.25, `step ${i + 1}: parallel and half`); ok(cs.length === 2 && same(cs[0].q, cs[1].p) && near(len(cs[0]) + len(cs[1]), len(ac), 0.4), `step ${i + 1}: two copies fill AC`); });
ok(t[6].includes('一半') && t[7].includes('一半') && t[8].includes('一定是平行四邊形') && t[4].includes('看起來') && t[4].includes('不是證明'), 'seeing and proving are kept apart');
// 練習
const [a, b, c] = S.prac;
{ const bad = []; for (let m = -9; m < 10; m++) for (let n = -9; n < 10; n++) if ((2 * m + 1) + (2 * n + 1) !== 2 * (m + n + 1)) bad.push([m, n]); ok(!bad.length && a.opts[a.ans].includes('2(m＋n＋1)') && a.opts.filter(o => o.includes('m')).length === 1 && a.why.includes('3＋5＝8') && a.why.includes('一萬組'), 'prac 1'); }
{ const good = b.opts.map(Number).filter(x => divs(x).includes(3) && !divs(x).includes(6)); ok(good.length === 1 && +b.opts[b.ans] === good[0] && good[0] === 15 && good[0] !== b.calc.a + b.calc.b && b.why.includes('15 是') && b.why.includes('12 ') && b.why.includes('10 '), 'prac 2'); }
{ // 對角線長 10、14 的四邊形，隨便兩種擺法，量四個中點
  const per = th => { const Q = [[-3, 0], [2 - 6 * Math.cos(th), -6 * Math.sin(th)], [7, 0], [2 + 8 * Math.cos(th), 8 * Math.sin(th)]], M = Q.map((p, i) => mid(p, Q[(i + 1) % 4])); return M.reduce((s, p, i) => s + Math.hypot(p[0] - M[(i + 1) % 4][0], p[1] - M[(i + 1) % 4][1]), 0); };
  ok(near(per(1), c.ans[0], 1e-6) && near(per(1.4), c.ans[0], 1e-6) && c.ans[0] === 24 && c.q.includes('10 和 14') && c.why.includes('寫 12 ') && c.why.includes('寫 48 '), 'prac 3: ' + per(1)); }
ok(a.ans !== b.ans, 'answers in different places');
console.log(`anim-DK: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
