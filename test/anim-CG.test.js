// anim-CG.test.js — 🎬 CG 兩點距離：水平、鉛垂一格一格走著數、斜的用列舉平方找、從圖上量線段和直角、錯法真的算一次（node 測試/anim-CG.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CG.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CG:', m); } };
const k = S.key, h = A.h, C = h.C, t = S.steps.map(s => A.plain(s.t)), near = (a, b, e = 0.02) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const mix = (i, f) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), v = {}; for (const x in b) v[x] = a[x] + (b[x] - a[x]) * f; return v; }, draw = (i, f = 1) => S.draw(mix(i, f), h);
const lines = s => (s.match(/<line [^>]*>/g) || []).map(e => { const g = a => (new RegExp(` ${a}="([^"]*)"`).exec(e) || [])[1]; return { p: [+g('x1'), +g('y1')], q: [+g('x2'), +g('y2')], c: g('stroke'), w: +g('stroke-width') }; });
const circs = s => [...s.matchAll(/translate\(([\d.-]+) ([\d.-]+)\) scale\(1\.000\)"><circle cx="0" cy="0" r="10"/g)].map(m => [+m[1], +m[2]]);
const texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*text-anchor="(\w+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], a: m[3], s: m[4] }));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), len = l => dist(l.p, l.q), n = x => h.n(x);
const walk = (a, b) => { let c = 0; for (let x = Math.min(a, b); x < Math.max(a, b); x++) c++; return c; }, root = m => { for (let x = 0; x <= m; x++) if (x * x === m) return x; return null; };   // 一格一格走、一個一個試
const legs = (p, q) => [walk(p[0], q[0]), walk(p[1], q[1])], far = (p, q) => { const [a, b] = legs(p, q); return root(a * a + b * b); };

ok(legs(k.a, k.b).join() === '4,3' && far(k.a, k.b) === k.ab && 4 + 3 !== k.ab && k.c[0] === k.b[0] && k.c[1] === k.a[1], 'AB：4、3 → 5，不是 7');
ok(legs(k.p, k.q).join() === '6,8' && far(k.p, k.q) === k.pq && k.r[0] === k.p[0] && k.r[1] === k.q[1], 'PQ：6、8 → 10');
ok(Math.abs(3) - Math.abs(-3) === 0 && has(t[6], '3−(−3)＝6', '不是 0', '5−(−3)＝8') && has(t[7], '62＋82＝36＋64＝100', 'PQ＝10'), '沒看負號會變成 0');
ok(has(t[0], 'A(1, 1)', 'C(5, 1)', '5−1＝4') && has(t[1], 'B(5, 4)', '4−1＝3') && has(t[3], '42＋32＝16＋9＝25', 'AB＝5') && has(t[4], '4＋3＝7') && has(t[5], 'P(−3, 5)', 'Q(3, −3)'), '旁白的坐標和算式');
ok((k.q[0] - k.p[0]) ** 2 === (k.p[0] - k.q[0]) ** 2 && has(t[8], '誰減誰都可以'), '誰減誰，平方一樣');
// 梯子：用公分算，250、70 → 240
{ const L = k.lad, cm = x => Math.round(x * 100); ok(root(cm(L.len) ** 2 - cm(L.foot) ** 2) === cm(L.high) && has(t[9], '6.25−0.49＝5.76', '2.4 公尺') && 625 - 49 === 576 && 24 * 24 === 576, '梯子 2.4'); }

// 坐標平面：用軸上的數字找回比例，再把點換回坐標
const frame = s => { const T = texts(s), xs = T.filter(q => q.a === 'middle' && /^−?\d$/.test(q.s)), y0 = xs.find(q => q.s === '2' && xs.some(z => z.s === '4' && z.y === q.y)), x4 = xs.find(q => q.s === '4' && q.y === y0.y), u = (x4.x - y0.x) / 2, ys = T.filter(q => q.a !== 'middle' && q.s === '2' && q.x < 398)[0], ox = y0.x - 2 * u, oy = ys.y - 32 * 0.36 + 2 * u; return { u, at: p => [(p[0] - ox) / u, (oy - p[1]) / u] }; };
const same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]);
{ const s = draw(3), F = frame(s), D = circs(s).map(F.at); ok([k.a, k.b, k.c].every(p => D.some(q => same(p, q))), 'A、B、C 畫在對的地方：' + JSON.stringify(D));
  const L = c => lines(s).find(l => l.w === 9 && l.c === c); ok(near(len(L(C.blue)) / F.u, 4) && near(len(L(C.pur)) / F.u, 3) && near(len(L(C.pri)) / F.u, 5), '圖上量：4、3、5'); }
// 錯的路：途中、走完，長度＝走了幾格
[[0.206, 2.1], [0.416, 5.6], [1, 7]].forEach(([f, w]) => { const s = draw(4, f), F = frame(s), L = lines(s).filter(l => l.w === 13 && l.c === C.no); ok(near(L.reduce((m, l) => m + len(l), 0) / F.u, w) && L.every(l => l.p[0] === l.q[0] || l.p[1] === l.q[1]), `走 ${w} 格，都沿著格線`); });
{ const L = lines(draw(4)).filter(l => l.w === 12); ok(L.length === 2 && near(len(L[0]) / 7, len(L[1]) / 5), '右邊兩條 7：5'); }
{ const s = draw(7), F = frame(s), D = circs(s).map(F.at); ok([k.p, k.q, k.r].every(p => D.some(q => same(p, q))), 'P、Q、R 畫在對的地方：' + JSON.stringify(D));
  const L = (c, w) => lines(s).find(l => l.w === w && l.c === c), a = L(C.blue, 10), b = L(C.pur, 10); ok(near(len(a) / F.u, 6) && near(len(b) / F.u, 8) && near(len(L(C.pri, 9)) / F.u, 10) && a.p[1] === a.q[1] && b.p[0] === b.q[0], '圖上量：6、8、10，一條水平一條鉛垂'); }
// 梯子：推的時候長度不變，最後高 2.4
{ const rail = f => lines(draw(9, f)).filter(x => x.w === 9 && x.c === C.pri).sort((a, b) => a.p[0] - b.p[0])[0], ft = l => (l.p[0] - 130) / 130;   // 靠牆的那根長桿
  [0.1, 0.2, 0.3, 1].forEach(f => { const l = rail(f); ok(near(len(l) / 130, 2.5, 0.01) && near(l.q[0], 130, 0.1), '梯子一直是 2.5 公尺、頂端靠著牆'); }); ok(near(ft(rail(0.1)), k.lad.from, 0.01) && near(ft(rail(1)), k.lad.foot, 0.01), '腳從 1.5 推到 0.7'); }
{ const l = lines(draw(9)).filter(x => x.w === 9 && x.c === C.pri).sort((a, b) => a.p[0] - b.p[0])[0]; ok(near((l.p[1] - l.q[1]) / 130, 2.4, 0.005) && near((l.p[0] - l.q[0]) / 130, 0.7, 0.005), '高 2.4、腳 0.7'); }

// 每一步停下來：圖上的字（照畫的順序，√＝根號）要跟這一步該有的一模一樣
{ const want = [
    '1 2 3 4 5 1 2 3 4 5 x y 1 2 3 4 A(1, 1) C(5, 1) A( 1 , 1 ) C( 5 , 1 ) 5−1＝4',
    '1 2 3 4 5 1 2 3 4 5 x y 1 2 3 4 A(1, 1) C(5, 1) B(5, 4) C( 5 , 1 ) B( 5 , 4 ) 4−1＝3',
    '1 2 3 4 5 1 2 3 4 5 x y 4 3 ？ A(1, 1) C(5, 1) B(5, 4) A 到 B 是斜的 C 是直角 直角三角形',
    '1 2 3 4 5 1 2 3 4 5 x y 4 3 5 A(1, 1) C(5, 1) B(5, 4) 4 2 ＋ 3 2 ＝16＋9 ＝25 AB＝5',
    '1 2 3 4 5 1 2 3 4 5 x y 4 3 5 A(1, 1) C(5, 1) B(5, 4) 4＋3＝7 直直走 5 AB＝7 ✗',
    '−4 −2 −2 2 2 4 4 x y P(−3, 5) Q(3, −3) R(−3, −3) P( −3 , 5 ) Q( 3 , −3 ) R( −3 , −3 ) R 是直角',
    '−4 −2 −2 2 2 4 4 x y P(−3, 5) Q(3, −3) R(−3, −3) 6 8 水平 3−(−3)＝6 不是 0 鉛垂 5−(−3)＝8',
    '−4 −2 −2 2 2 4 4 x y P(−3, 5) Q(3, −3) R(−3, −3) 6 8 10 6 2 ＋ 8 2 ＝36＋64 ＝100 PQ＝10',
    '−4 −2 −2 2 2 4 4 x y P(−3, 5) Q(3, −3) R(−3, −3) 6 8 10 3−(−3)＝6 (−3)−3＝−6 平方都是 36 水平差 2 ＋ 鉛垂差 2 再開根號',
    '2.5 0.7 2.4 2.5 2 − 0.7 2 ＝6.25−0.49 ＝5.76 √ 5.76 ＝2.4 2.4 公尺'
  ], see = i => [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text [^>]*>([^<]*)<|<path d="M[^"LH]*L[^"LH]*L[^"LH]*L[^"LH]*H[^"]*"/g)].map(m => m[1] == null ? '√' : m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); want.forEach((w, i) => ok(see(i) === w, `第 ${i + 1} 步圖上的字：${see(i)}`)); }

// 練習
const [P, Q, W] = S.prac;
[P, Q].forEach((p, i) => { const { p: a, q: b } = p.calc, [x, y] = legs(a, b), d = far(a, b); ok(p.opts[p.ans] === String(d) && p.opts.filter(o => +o === d).length === 1 && p.opts.includes(String(x + y)) && p.opts.includes(String(d * d)) && p.q.includes(`(${n(a[0])}, ${n(a[1])})`) && p.q.includes(`(${n(b[0])}, ${n(b[1])})`) && p.opts.every(o => p.why.includes(o)), `第 ${i + 1} 題 ${d}`); });
{ const [x, y] = legs(P.calc.p, P.calc.q); ok(P.opts.includes(String(Math.abs(x - y))), '第 1 題錯：兩個距離相減'); }
{ const { p: a, q: b } = Q.calc, x = Math.abs(Math.abs(a[0]) - Math.abs(b[0])), y = Math.abs(Math.abs(a[1]) - Math.abs(b[1])); ok(x === 0 && y === 9 && Q.opts.includes(String(root(x * x + y * y))), '第 2 題錯：沒看負號 → 9'); }
[P, Q].forEach((p, i) => { const v = [...p.calc.p, ...p.calc.q].map(Math.abs); ok(v.every((a, m) => v.every((b, j) => m === j || ![a + b, a - b, a * b].includes(+p.opts[p.ans]))), `第 ${i + 1} 題：坐標隨便拿兩個數加減乘，都不會剛好對`); });
{ const { a, b } = W.calc, d = root(a * a + b * b); ok(W.ans[0] === d && has(W.why, String(a + b), String(a - b)) && has(W.q, `${a} 公尺`, `${b} 公尺`) && ![a + b, a - b].includes(d), '第 3 題 15，錯 21、3'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CG: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
