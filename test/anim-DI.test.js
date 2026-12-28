// anim-DI.test.js — 🎬 DI 圓周角：從畫出來的線段座標量角，再跟旁白比；理由（等腰、外角、切兩塊）也用座標量（node 測試/anim-DI.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DI.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DI:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = i => S.draw(A.stateAt(S, i), A.h);
const lines = (s, c) => (s.match(/<line [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: [+q('x1'), +q('y1')], q: [+q('x2'), +q('y2')], c: q('stroke'), dash: q('stroke-dasharray') }; }).filter(l => l.c === c);
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const near = (a, b, e = 0.3) => Math.abs(a - b) < e, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const has = (s, x) => s.includes('>' + x + '<');
// 每一步：綠線（半徑）從圓心、藍線（弦）從 P 到同樣的 A、B；第 4、5 步多一條半徑 OP
const see = i => { const s = draw(i), o = lines(s, C.ok), p = lines(s, C.blue), O = o[0].p, P = p[0].p, a = o[0].q, b = o[1].q; ok(o.length === (i === 3 || i === 4 ? 3 : 2) && (o.length === 2 || dist(o[2].q, P) < 0.2) && p.length === 2 && dist(p[0].q, a) < 0.2 && dist(p[1].q, b) < 0.2, `step ${i + 1} same arc`); ok([a, b, P].every(x => near(dist(x, O), 145, 0.2)), `step ${i + 1} points on the circle`); return { s, O, P, a, b, cen: deg(O, a, b), ins: deg(P, a, b) }; };
[[0, 70], [1, 70], [2, 70], [3, 70], [4, 70], [5, 120], [6, 120], [7, 80]].forEach(([i, w]) => { const f = see(i); ok(near(f.cen, w) && near(f.ins, w / 2), `step ${i + 1}: ${f.cen.toFixed(1)} / ${f.ins.toFixed(1)}`); ok(!near(f.ins, f.cen, 5), 'the wrong idea (equal) differs'); });
// 滑動途中也都是一半
for (let k = 0; k <= 20; k++) { const s = S.draw({ p: 2 + (k + 1) / 21 }, A.h), o = lines(s, C.ok), p = lines(s, C.blue); ok(near(deg(p[0].p, p[0].q, p[1].q) * 2, deg(o[0].p, o[0].q, o[1].q), 0.4), 'sliding P ' + k); }
// PB 是直徑：O 是 PB 的中點；等腰的兩個底角；外角＝兩個底角的和
{ const f = see(3), M = [(f.P[0] + f.b[0]) / 2, (f.P[1] + f.b[1]) / 2]; ok(dist(M, f.O) < 0.2, 'PB passes O'); ok(near(dist(f.O, f.P), dist(f.O, f.a)) && near(deg(f.P, f.O, f.a), 35) && near(deg(f.a, f.O, f.P), 35), 'two base angles 35'); ok(near(deg(f.P, f.O, f.a) + deg(f.a, f.O, f.P), deg(f.O, f.a, f.b)), 'exterior angle'); ok(has(f.s, '35°') && t[3].includes('35 度') && t[4].includes('35＋35＝70'), 'text 35'); }
// 直徑切兩塊
const cut = i => { const f = see(i), d = lines(f.s, C.mute).find(l => l.dash), Q = d.q; ok(dist(d.p, f.P) < 0.2 && near(dist(f.P, Q), 290, 0.3), `step ${i + 1} dashed diameter`); return Object.assign(f, { Q, qa: deg(f.P, Q, f.a), qb: deg(f.P, Q, f.b), oa: deg(f.O, Q, f.a), ob: deg(f.O, Q, f.b) }); };
{ const f = cut(6), r = x => Math.round(x); ok([f.qa, f.qb, f.oa, f.ob].map(r).join() === '35,25,70,50' && r(f.qa) + r(f.qb) === r(f.ins) && r(f.oa) + r(f.ob) === r(f.cen), 'inside: ' + [f.qa, f.qb, f.oa, f.ob]); ok(t[5].includes('35 度和 25 度') && t[6].includes('70＋50＝120') && t[6].includes('60 度') && ['35°', '25°', '70°', '50°'].every(x => has(f.s, x)), 'inside text'); }
{ const f = cut(7), r = x => Math.round(x); ok([f.qa, f.qb, f.oa, f.ob].map(r).join() === '60,20,120,40' && r(f.qa) - r(f.qb) === r(f.ins) && r(f.oa) - r(f.ob) === r(f.cen), 'outside: ' + [f.qa, f.qb, f.oa, f.ob]); ok(t[7].includes('60−20＝40') && t[7].includes('120−40＝80') && ['40°', '20°', '80°'].every(x => has(f.s, x)), 'outside text'); }
// 最後三個小圖：每個都量一次
{ const s = draw(8), o = lines(s, C.ok), p = lines(s, C.blue); ok(o.length === 6 && p.length === 6, 'three small pictures'); const r = [0, 1, 2].map(i => [deg(o[2 * i].p, o[2 * i].q, o[2 * i + 1].q), deg(p[2 * i].p, p[2 * i].q, p[2 * i + 1].q)].map(Math.round)); ok(JSON.stringify(r) === '[[70,35],[120,60],[80,40]]' && r.every(([c, q]) => has(s, `${c}÷2＝${q}`)), 'small pictures ' + JSON.stringify(r)); }
ok(t[2].includes('假設 P 的角是 35 度'), '35 is assumed');
// 第 6～8 步的扇形：頂點要在 P 或 O，兩條邊要對準該對準的線，不只量大小。want＝[頂點, 起邊指向, 終邊指向, 顏色]（順時針）
const KO = S.key.O, on = a => [KO[0] + 145 * Math.cos(a * Math.PI / 180), KO[1] + 145 * Math.sin(a * Math.PI / 180)];
const fans = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)A[\d.]+ [\d.]+ 0 (\d) 1 ([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => ({ v: [+m[1], +m[2]], a: [+m[3], +m[4]], b: [+m[6], +m[7]], big: m[5], c: m[8] }));
const sectors = (s, want, name) => { const w = fans(s); ok(w.length === want.length && w.every((x, i) => { const [v, a, b, c] = want[i]; return dist(x.v, v) < 0.2 && deg(x.v, x.a, a) < 0.6 && deg(x.v, x.b, b) < 0.6 && x.c === c && x.big === '0'; }), name + ' ' + JSON.stringify(w)); };
{ const P = on(270), Q = on(90), A1 = on(160), B1 = on(40), A2 = on(210), B2 = on(130);
  sectors(draw(5), [[P, Q, A1, C.pur], [P, B1, Q, C.purL]], 'step 6 sectors');
  sectors(draw(6), [[P, Q, A1, C.pur], [P, B1, Q, C.purL], [KO, Q, A1, C.pri], [KO, B1, Q, C.priL]], 'step 7 sectors');
  for (const p of [7.3, 7.36, 7.4]) { const s = S.draw({ p }, A.h); sectors(s, [[P, Q, A2, C.pur], [KO, Q, A2, C.pri]], 'step 8 whole at ' + p); ok(has(s, '60°') && has(s, '120°') && Math.round(deg(P, Q, A2)) === 60 && Math.round(deg(KO, Q, A2)) === 120, 'step 8 whole labels'); }
  sectors(draw(7), [[P, B2, A2, C.pur], [P, Q, B2, C.paper], [KO, B2, A2, C.pri], [KO, Q, B2, C.paper]], 'step 8 cut'); }
ok(has(draw(7), '∠APQ−∠BPQ') && has(draw(7), '∠AOQ−∠BOQ'), 'step 8 says which angles are subtracted');
// 每一步停下來、和動到一半（一半的時間）：圖上所有的字照畫的順序接起來，要一模一樣
{ const words = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '), want = [
    'O P A B 弧 70° 70° 圓心角 70° 圓周角 ？',
    'O P A B 弧 70° 2 個才塞滿 一樣大 ✗ 大約一半',
    'O P A B 35° PB 是直徑 假設 ∠P＝35°',
    'O P A B 35° 35° OA ＝ OP 等腰三角形 底角都 35°',
    'O P A B 35° 35° 70° 外角 ∠AOB 35°＋35° ＝70° 是 2 倍',
    'O P A B Q 35° 25° 圓心在裡面 切成兩塊 35° 和 25°',
    'O P A B Q 35° 25° 70° 50° 70＋50＝120 35＋25＝60 還是一半',
    'O P A B Q 40° 20° 80° 40° ∠APQ−∠BPQ 60−20＝40 ∠AOQ−∠BOQ 120−40＝80 還是一半',
    '在邊上 70÷2＝35 在裡面 120÷2＝60 在外面 80÷2＝40 圓周角＝圓心角÷2＝弧的度數÷2'
  ], half = [
    'O A B 弧 70° 70° 圓心角 70°',
    'O P A B 弧 70°',
    'O P A B PB 是直徑',
    'O P A B 35° OA ＝ OP 等腰三角形',
    'O P A B 35° 外角 ∠AOB',
    'O P A B Q 35° 圓心在裡面 切成兩塊',
    'O P A B Q 35° 25° 70° 50°',
    'O P A B Q ∠APQ−∠BPQ',
    '在邊上 70÷2＝35 在裡面 120÷2＝60 在外面 80÷2＝40'
  ];
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((x, i) => { ok(words(i + 1) === x, `第 ${i + 1} 步停下來的字：${words(i + 1)}`); ok(words(i + 0.5) === half[i], `第 ${i + 1} 步一半的字：${words(i + 0.5)}`); }); }
// 練習
const [a, b, c] = S.prac, val = o => +o.match(/\d+/)[0], one = (P, x) => val(P.opts[P.ans]) === x && P.opts.filter(o => val(o) === x).length === 1, all = P => P.opts.filter((_, i) => i !== P.ans).every(o => P.why.includes('選 ' + val(o)));
const pt = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], ins = (p, x, y) => Math.round(deg(pt(p), pt(x), pt(y)));   // 在圓上放點，量角
ok(one(a, ins(200, 0, 110)) && a.q.includes('110 度') && [110, 220].every(x => a.opts.includes(x + ' 度')) && all(a), 'prac 1');
{ let arc = 1; while (ins(270, 0, arc) !== 40 || arc % 2) arc++; ok(one(b, arc) && b.q.includes('40 度') && all(b), 'prac 2: ' + arc); }
ok(one(c, ins(8 * 30, 12 * 30, 5 * 30)) && c.q.includes('8 和 12') && c.q.includes('8 和 5') && all(c) && c.opts.includes(5 * 30 + ' 度') && c.opts.includes(7 * 30 / 2 + ' 度'), 'prac 3');
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers in different places');
console.log(`anim-DI: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
