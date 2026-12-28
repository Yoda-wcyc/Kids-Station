// anim-DJ.test.js — 🎬 DJ 同一段弧的圓周角：P 滑到每個位置都從線段座標量角；對角的和、直徑的直角也是量的（node 測試/anim-DJ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DJ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DJ:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), at = (i, k) => S.draw({ p: i + (k == null ? 1 : k) }, A.h);
const lines = (s, c) => (s.match(/<line [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: [+q('x1'), +q('y1')], q: [+q('x2'), +q('y2')], c: q('stroke') }; }).filter(l => l.c === c);
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const near = (a, b, e = 0.3) => Math.abs(a - b) < e, has = (s, x) => s.includes('>' + x + '<');
// 弦都是藍色：同一點連到 A、B 的兩條弦＝一個圓周角；at(i, k)＝第 i＋1 步演到 k
const angs = s => { const l = lines(s, C.blue), o = []; for (let i = 0; i + 1 < l.length; i++) if (l[i].p[0] === l[i + 1].p[0] && l[i].p[1] === l[i + 1].p[1]) o.push({ P: l[i].p, a: l[i].q, b: l[i + 1].q, d: deg(l[i].p, l[i].q, l[i + 1].q) }); return o; }, see = s => angs(s).pop(), O = S.key.O;
// 1～3：弧 100 度（圓心角量出來），P 滑一趟，每個位置都是 50，畫面上的讀數也是 50
{ const f = see(at(0)); ok(near(deg(O, f.a, f.b), 100) && near(f.d, 50) && t[0].includes('100 度') && t[0].includes('50 度'), 'arc 100, angle 50'); }
{ const xs = []; for (let k = 0; k <= 40; k++) { const s = at(1, 0.2 + k / 50), f = see(s); xs.push(f.P[0]); ok(near(f.d, 50) && has(s, '50°') && near(Math.hypot(f.P[0] - O[0], f.P[1] - O[1]), S.key.R, 0.2), 'slide ' + k + ': ' + f.d); } ok(Math.max(...xs) - Math.min(...xs) > 240, 'P really travels'); }
{ const s = at(2), f = angs(s); ok(f.length === 3 && (s.match(/>50°</g) || []).length === 3 && f.every(x => near(x.d, 50) && near(x.a[0], f[0].a[0]) && near(x.b[0], f[0].b[0])) && new Set(f.map(x => x.P[0])).size === 3 && has(s, '100°'), 'three points, same arc'); }
// 4～5：到另一邊，量出來 130＝另一段弧 260 的一半，不是 50
{ const s4 = at(3), s = at(4), f = see(s); ok(f.P[1] > f.a[1] && near(f.d, 130) && has(s, '130°') && has(s, '260°') && has(s4, '50°？') && !has(s4, '130°'), 'other side 130: ' + f.d); ok(360 - 100 === 260 && 260 / 2 === Math.round(f.d) && t[4].includes('360−100＝260') && t[4].includes('130 度'), 'text 130'); }
// 6：四邊形四個頂點都在圓上，對角加起來 180，兩組都是
{ const s = at(5), [q, p] = angs(s); ok([p.P, q.P, p.a, p.b].every(x => near(Math.hypot(x[0] - O[0], x[1] - O[1]), S.key.R, 0.2)), 'cyclic'); ok(near(p.d + q.d, 180) && near(deg(p.a, p.P, q.P) + deg(p.b, p.P, q.P), 180) && !near(p.d, q.d, 5) && Math.round(q.d) === 50 && t[5].includes('加起來 180，不一定一樣大') && s.includes('50＋130＝180'), 'opposite angles add to 180'); ok(['50°', '130°', '100°', '260°'].every(x => has(s, x)), 'labels'); }
// 7～8：AB 是直徑，P 滑到哪都是 90
{ const f = see(at(6)); ok(near((f.a[0] + f.b[0]) / 2, O[0]) && near((f.a[1] + f.b[1]) / 2, O[1]) && has(at(6), '180°') && t[6].includes('180 度'), 'AB is a diameter'); }
for (let k = 0; k <= 40; k++) { const s = at(7, 0.01 + k / 41), f = see(s); ok(near(f.d, 90) && has(s, '90°'), 'right angle ' + k + ': ' + f.d); }
// 每一步停下來、和動到一半（一半的時間）：圖上所有的字照畫的順序接起來，要一模一樣
{ const words = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '), want = [
    'P A B 100° 50° 弧 100° 圓周角是一半 50°',
    'P A B 100° 50° P 滑來滑去 量到都是 50°',
    'P A B O 100° 50° 50° 50° 同一段弧 都是 100° 一半都是 50°',
    'P A B 50°？ 還是 50° ✗ 看的是 另一段弧',
    'P A B 260° 100° 130° 360−100 ＝260 260÷2＝130',
    'P A B Q 260° 100° 130° 50° 360÷2＝180 對角 50＋130＝180 不一定一樣大',
    'P A B O 180° AB 是直徑 弧 180°',
    'P A B O 180° 90° 180÷2＝90 滑到哪裡 都是直角'
  ], half = [
    'P A B 100° 弧 100°',
    'P A B 100° 50° P 滑來滑去 量到都是 50°',
    'P A B O 100° 50° 50° 50° 同一段弧',
    'P A B',
    'P A B 260° 100° 360−100 ＝260',
    'P A B Q 260° 100° 130° 50° 360÷2＝180',
    'P A B O AB 是直徑',
    'P A B O 180° 90° 180÷2＝90 滑到哪裡 都是直角'
  ];
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((x, i) => { ok(words(i + 1) === x, `第 ${i + 1} 步停下來的字：${words(i + 1)}`); ok(words(i + 0.5) === half[i], `第 ${i + 1} 步一半的字：${words(i + 0.5)}`); }); }
// 練習：在圓上放點，量角
const [a, b, c] = S.prac, val = o => +o.match(/\d+/)[0], one = (P, x) => val(P.opts[P.ans]) === x && P.opts.filter(o => val(o) === x).length === 1, all = P => P.opts.filter((_, i) => i !== P.ans).every(o => P.why.includes('選 ' + val(o)));
const pt = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], ang = (p, x, y) => deg(pt(p), pt(x), pt(y));
{ let p = 1; while (!near(ang(0, p, 180), 35, 1e-6)) p++; ok(one(a, Math.round(ang(180, p, 0))) && a.q.includes('35 度') && a.opts.includes(180 - 35 + ' 度') && all(a), 'prac 1'); }   // A 在 0、B 在 180
{ const cc = Math.round(ang(200, 0, 150)); ok(near(ang(70, 0, 150), 105) && cc === 75 && one(b, Math.round(ang(70, 0, 150))) && b.q.includes('75 度') && b.opts.includes('150 度') && all(b), 'prac 2'); }
ok(near(ang(150, 0, 84), 42) && near(ang(300, 0, 84), 42) && one(c, 42) && c.q.includes('同一邊') && c.opts.includes('84 度') && c.opts.includes('21 度') && all(c), 'prac 3');
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers in different places');
console.log(`anim-DJ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
