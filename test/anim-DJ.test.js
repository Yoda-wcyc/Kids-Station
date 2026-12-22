// anim-DJ.test.js — 🎬 DJ 同一段弧的圓周角：P 滑到每個位置都從線段座標量角；對角的和、直徑的直角也是量的（node 測試/anim-DJ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DJ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DJ:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), at = (i, o) => S.draw(Object.assign({}, A.stateAt(S, i), o), A.h);
const lines = (s, c) => (s.match(/<line [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: [+q('x1'), +q('y1')], q: [+q('x2'), +q('y2')], c: q('stroke') }; }).filter(l => l.c === c);
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const near = (a, b, e = 0.3) => Math.abs(a - b) < e, has = (s, x) => s.includes('>' + x + '<');
const see = (s, c) => { const l = lines(s, c); return { P: l[0].p, a: l[0].q, b: l[1].q, d: deg(l[0].p, l[0].q, l[1].q), n: l.length }; }, O = S.key.O;
// 1～3：弧 100 度（圓心角量出來），P 滑一趟，每個位置都是 50，畫面上的讀數也是 50
{ const f = see(at(0), C.pri); ok(near(deg(O, f.a, f.b), 100) && near(f.d, 50) && t[0].includes('100 度') && t[0].includes('50 度'), 'arc 100, angle 50'); }
{ const xs = []; for (let k = 0; k <= 40; k++) { const s = at(1, { sw: k / 40 }), f = see(s, C.pri); xs.push(f.P[0]); ok(near(f.d, 50) && has(s, '50°') && near(Math.hypot(f.P[0] - O[0], f.P[1] - O[1]), S.key.R, 0.2), 'slide ' + k + ': ' + f.d); } ok(Math.max(...xs) - Math.min(...xs) > 240, 'P really travels'); }
{ const s = at(2), f = [C.pri, C.blue, C.pur].map(c => see(s, c)); ok(f.every(x => near(x.d, 50) && near(x.a[0], f[0].a[0]) && near(x.b[0], f[0].b[0])) && new Set(f.map(x => x.P[0])).size === 3 && has(s, '100°'), 'three points, same arc'); }
// 4～5：到另一邊，量出來 130＝另一段弧 260 的一半，不是 50
{ const s4 = at(3), s = at(4), f = see(s, C.pri); ok(f.P[1] > f.a[1] && near(f.d, 130) && has(s, '130°') && has(s, '260°') && has(s4, '50°？') && !has(s4, '130°'), 'other side 130: ' + f.d); ok(360 - 100 === 260 && 260 / 2 === Math.round(f.d) && t[4].includes('360−100＝260') && t[4].includes('130 度'), 'text 130'); }
// 6：四邊形四個頂點都在圓上，對角加起來 180，兩組都是
{ const s = at(5), p = see(s, C.pri), q = see(s, C.blue); ok([p.P, q.P, p.a, p.b].every(x => near(Math.hypot(x[0] - O[0], x[1] - O[1]), S.key.R, 0.2)), 'cyclic'); ok(near(p.d + q.d, 180) && near(deg(p.a, p.P, q.P) + deg(p.b, p.P, q.P), 180) && !near(p.d, q.d, 5) && Math.round(q.d) === 50 && t[5].includes('加起來 180，不一定一樣大') && s.includes('50＋130＝180'), 'opposite angles add to 180'); ok(['50°', '130°', '100°', '260°'].every(x => has(s, x)), 'labels'); }
// 7～8：AB 是直徑，P 滑到哪都是 90
{ const f = see(at(6), C.pri); ok(near((f.a[0] + f.b[0]) / 2, O[0]) && near((f.a[1] + f.b[1]) / 2, O[1]) && has(at(6), '180°') && t[6].includes('180 度'), 'AB is a diameter'); }
for (let k = 0; k <= 40; k++) { const s = at(7, { sw: 1 + k / 40 }), f = see(s, C.pri); ok(near(f.d, 90) && has(s, '90°'), 'right angle ' + k + ': ' + f.d); }
// 練習：在圓上放點，量角
const [a, b, c] = S.prac, val = o => +o.match(/\d+/)[0], one = (P, x) => val(P.opts[P.ans]) === x && P.opts.filter(o => val(o) === x).length === 1, all = P => P.opts.filter((_, i) => i !== P.ans).every(o => P.why.includes('選 ' + val(o)));
const pt = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], ang = (p, x, y) => deg(pt(p), pt(x), pt(y));
{ let p = 1; while (!near(ang(0, p, 180), 35, 1e-6)) p++; ok(one(a, Math.round(ang(180, p, 0))) && a.q.includes('35 度') && a.opts.includes(180 - 35 + ' 度') && all(a), 'prac 1'); }   // A 在 0、B 在 180
{ const cc = Math.round(ang(200, 0, 150)); ok(near(ang(70, 0, 150), 105) && cc === 75 && one(b, Math.round(ang(70, 0, 150))) && b.q.includes('75 度') && b.opts.includes('150 度') && all(b), 'prac 2'); }
ok(near(ang(150, 0, 84), 42) && near(ang(300, 0, 84), 42) && one(c, 42) && c.q.includes('同一邊') && c.opts.includes('84 度') && c.opts.includes('21 度') && all(c), 'prac 3');
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers in different places');
console.log(`anim-DJ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
