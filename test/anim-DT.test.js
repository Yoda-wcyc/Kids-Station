// anim-DT.test.js — 🎬 DT 空間的線：用頂點坐標把每一對稜重新分類（方向、共用的點、同不同平面）；圖上量 AB 和 CG 有沒有交叉、強調的稜有幾條；練習重算（node 測試/anim-DT.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DT.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DT:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], zero = v => Math.hypot(...v) < 1e-9;
// 兩條稜的關係：叉積 0＝平行；延長線同平面＝相交；不同平面＝歪斜
const rel = (P, e, f) => { const u = sub(P[e[1]], P[e[0]]), w = sub(P[f[1]], P[f[0]]), n = cr(u, w); return zero(n) ? 'par' : Math.abs(dot(n, sub(P[f[0]], P[e[0]]))) < 1e-9 ? 'meet' : 'skew'; };
const same = (a, b) => { const q = L => L.map(e => [...e].sort().join('')).sort().join(); return q(a) === q(b); };
const by = (P, E, e, r) => E.filter(f => [...f].sort().join('') !== [...e].sort().join('') && rel(P, e, f) === r);

// 長方體的稜：從坐標找（只差一個方向的兩個頂點），剛好 12 條
const K = Object.keys(k.BOX), E = K.flatMap((a, i) => K.slice(i + 1).filter(b => sub(k.BOX[a], k.BOX[b]).filter(x => x).length === 1).map(b => a + b));
ok(E.length === 12 && same(E, k.EDGE), 'box has 12 edges');
ok(same(by(k.BOX, E, 'AB', 'par'), k.PAR) && same(by(k.BOX, E, 'AB', 'meet'), k.MEET) && same(by(k.BOX, E, 'AB', 'skew'), k.SKEW), 'AB: parallel, meeting, skew lists');
E.forEach(e => ok(by(k.BOX, E, e, 'par').length === 3 && by(k.BOX, E, e, 'meet').length === 4 && by(k.BOX, E, e, 'skew').length === 4, `every edge is 3 / 4 / 4: ${e}`));
ok(k.MEET.every(f => dot(sub(k.BOX.B, k.BOX.A), sub(k.BOX[f[1]], k.BOX[f[0]])) === 0 && /[AB]/.test(f)), 'the 4 meeting edges are perpendicular to AB, at A or B');
// 垂直底面＝跟底面上兩條相交的稜都垂直；上面一圈到底面的距離都一樣
const base = [sub(k.BOX.E, k.BOX.F), sub(k.BOX.G, k.BOX.F)], up = E.filter(e => base.every(b => dot(b, sub(k.BOX[e[1]], k.BOX[e[0]])) === 0));
ok(!zero(cr(...base)) && same(up, k.UP) && up.length === 4, '4 edges perpendicular to the base');
ok(same(E.filter(e => k.BOX[e[0]][2] === k.BOX[e[1]][2] && k.BOX[e[0]][2] > 0), k.RING) && k.RING.length === 4, '4 top edges parallel to the base');
const TL = k.TE.map(e => Math.hypot(...sub(k.TET[e[0]], k.TET[e[1]])));
ok(k.TE.length === 6 && TL.every(x => Math.abs(x - TL[0]) < 1e-9) && k.TE.every(e => by(k.TET, k.TE, e, 'skew').length === 1 && by(k.TET, k.TE, e, 'meet').length === 4) && same(by(k.TET, k.TE, 'PQ', 'skew'), ['RS']), 'regular tetrahedron: 1 skew, 4 meeting');

// 圖
const lines = s => (s.match(/<line [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { a: [+q('x1'), +q('y1')], b: [+q('x2'), +q('y2')], c: q('stroke'), w: +q('stroke-width'), dash: q('stroke-dasharray') }; });
const big = (i, c) => lines(draw(i)).filter(l => l.w === 9 && l.c === c), side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
const hit = (l, m) => side(l.a, l.b, m.a) * side(l.a, l.b, m.b) < 0 && side(m.a, m.b, l.a) * side(m.a, m.b, l.b) < 0, dir = l => [l.b[0] - l.a[0], l.b[1] - l.a[1]], par2 = (l, m) => { const p = dir(l), q = dir(m); return Math.abs(p[0] * q[1] - p[1] * q[0]) / Math.hypot(...p) / Math.hypot(...q) < 0.01; };
[0, 1, 2, 3, 4, 5].forEach(i => ok(big(i, C.pri).length === 1, `step ${i + 1}: only AB is orange`));
ok(big(1, C.blue).length === 3 && big(1, C.blue).every(l => par2(l, big(1, C.pri)[0])), 'step 2: 3 blue edges, same direction');
ok(big(2, C.ok).length === 4 && big(2, C.ok).every(l => { const o = big(2, C.pri)[0]; return [o.a, o.b].some(p => A.h.dist(p, l.a) < 0.3); }), 'step 3: 4 green edges start at A or B');
{ const [o, p] = [big(3, C.pri)[0], big(3, C.pur)[0]]; ok(big(3, C.pur).length === 1 && hit(o, p), 'step 4: CG really crosses AB on the picture');
  const c = /<circle cx="([\d.]+)" cy="([\d.]+)" r="26"/.exec(draw(3)), q = [+c[1], +c[2]]; ok(Math.abs(side(o.a, o.b, q)) / A.h.dist(o.a, o.b) < 0.5 && Math.abs(side(p.a, p.b, q)) / A.h.dist(p.a, p.b) < 0.5, 'step 4: the ring is on the crossing');
  ok(!hit(big(4, C.pri)[0], big(4, C.pur)[0]) && lines(draw(4)).filter(l => l.c === C.ink && l.w === 7).length === 2, 'step 5: after turning they do not cross, arrows on BC');
  const tip = [...draw(4).matchAll(/<path d="M([\d.]+) ([\d.]+)L[^"]*Z" fill="([^"]*)"/g)].filter(m => m[3] === C.ink).map(m => [+m[1], +m[2]]), B = big(4, C.pri)[0].b, G0 = big(4, C.pur)[0].a; ok(tip.length === 2 && A.h.dist(tip[0], B) < 0.3 && A.h.dist(tip[1], G0) < 0.3, 'step 5: the arrow runs from B to C'); }
ok(big(5, C.pur).length === 4 && big(5, C.pur).every(l => { const o = big(5, C.pri)[0]; return !par2(l, o) && [o.a, o.b].every(p => A.h.dist(p, l.a) > 5 && A.h.dist(p, l.b) > 5); }) && big(7, C.pri).length === 4 && big(7, C.ink).length === 2 && big(8, C.pri).length === 4, 'steps 6, 8, 9: 4 edges each; EF, FG black');
{ const [o, b, g] = [big(6, C.pri)[0], big(6, C.blue)[0], lines(draw(6)).find(l => l.c === C.ink && l.w === 6 && l.dash)], c = /<circle cx="([\d.]+)" cy="([\d.]+)" r="13"/.exec(draw(6)), q = [+c[1], +c[2]]; ok(par2(o, b) && !hit(o, b) && hit(o, g) && Math.abs(side(o.a, o.b, q)) / A.h.dist(o.a, o.b) < 0.5 && Math.abs(side(g.a, g.b, q)) / A.h.dist(g.a, g.b) < 0.5, 'step 7: parallel pair, tilted line meets at the green dot'); }
ok(big(9, C.pri).length === 1 && big(9, C.pur).length === 1 && big(9, C.ok).length === 4 && !hit(big(9, C.pri)[0], big(9, C.pur)[0]) && big(9, C.ok).every(l => { const o = big(9, C.pri)[0], n = p => A.h.dist(p, o.a) < 0.3 || A.h.dist(p, o.b) < 0.3; return n(l.a) !== n(l.b); }), 'step 10: 1 orange, 4 green touching it, 1 purple');
ok(big(5, C.blue).length === 3 && big(5, C.blue).every(l => par2(l, big(5, C.pri)[0])) && big(5, C.ok).length === 4 && big(5, C.ok).every(l => { const o = big(5, C.pri)[0]; return [o.a, o.b].some(p => A.h.dist(p, l.a) < 0.3); }), 'step 6: 3 blue parallel, 4 green meeting');
// 第 9 步：粗橘線只有上面 4 條（都比底面高），下面那一圈是細虛線
{ const low = [...draw(8).matchAll(/<path [^>]*>/g)].map(m => m[0]).filter(x => x.includes(`stroke="${C.pri}"`)); ok(big(8, C.pri).every(l => Math.max(l.a[1], l.b[1]) < 180) && low.length === 1 && / stroke-width="3.5"/.test(low[0]) && /stroke-dasharray/.test(low[0]), 'step 9: only the 4 top edges are thick orange'); }
// 看不到的稜：長方體固定 3 條虛線
[0, 4].forEach(i => ok(lines(draw(i)).filter(l => l.w === 3 && l.dash).length === 3, `step ${i + 1}: 3 hidden edges`));

// 說明文字
ok(has(t[0], '12 條稜', '11 條') && has(t[1], '3 條', '平行') && has(t[2], '4 條', '相交') && has(t[3], '剩下 4 條') && has(t[5], '歪斜', '4 條') && k.PAR.length + k.MEET.length + k.SKEW.length === 11 && has(t[7], 'EF、FG') && has(t[8], '4 條') && has(t[9], '6 條稜', '有 4 條', '1 條'), 'step text');

const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
['A|B|12 條稜|先拿 AB|還有 11 條', 'A|B|平行|3 條', 'A|B|碰在 A　2 條|碰在 B　2 條|相交 4 條|都垂直', 'A|B|C|G|圖上交叉了|相交？', 'A|B|C|G|隔著 BC|沒有碰到', 'A|B|C|G|平行 3 條|相交 4 條|歪斜 4 條|一共 11 條', 'AB|DC|碰到|平行|空間才有歪斜', 'B|G|E|F|BF|垂直底面|直立的 4 條', '一樣遠|平行底面|4 條', '6 條稜|相交 4 條|歪斜 1 條'].forEach((w, i) => ok(words(i) === w, `step ${i + 1} words: ${words(i)}`));   // 每一步停下來時圖上的字，一個字都不能錯

// 動到一半的畫面：[p, 該有的字]，還沒講到的不可以先出現
const wordsAt = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
[[1.45, 'A|B|平行|1 條'], [1.65, 'A|B|平行|2 條'], [3.3, 'A|B|C|G'], [4.4, 'A|B|C|G'], [5.5, 'A|B|C|G'], [6.4, 'AB|DC|平行'], [8.5, ''], [9.65, '6 條稜|相交 4 條']].forEach(([p, w]) => ok(wordsAt(p) === w, `at ${p}: ${wordsAt(p)}`));
{ const one = (p, c) => lines(S.draw({ p }, A.h)).filter(l => l.w === 9 && l.c === c); ok(one(1.45, C.blue).length === 2 && one(1.45, C.blue).every(l => par2(l, one(1.45, C.pri)[0])), 'halfway through step 2: 1 landed, 1 moving, both parallel to AB');
  ok(hit(one(4.1, C.pri)[0], one(4.1, C.pur)[0]) && !hit(one(4.45, C.pri)[0], one(4.45, C.pur)[0]), 'step 5: they cross before the turn, not after'); }

// 練習
const [a, b, c] = S.prac, n = P => +/\d+/.exec(P.opts[P.ans])[0], cnt = r => by(k.BOX, E, 'CG', r).length, wrong = (P, xs) => xs.every(x => x !== n(P) && P.opts.includes(x + ' 條') && P.why.includes(x + ' 條')) && P.opts.length === xs.length + 1;
ok(n(a) === cnt('skew') && wrong(a, [cnt('skew') + cnt('par'), cnt('par')]), 'prac 1: 4');
ok(n(b) === up.length && wrong(b, [E.filter(e => k.BOX[e[0]][2] === k.BOX[e[1]][2]).length, 2]), 'prac 2: 4');
ok(c.ans[0] === by(k.TET, k.TE, 'QR', 'skew').length && c.why.includes(`寫 ${k.TE.length - 1} `), 'prac 3: 1');
console.log(`anim-DT: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
