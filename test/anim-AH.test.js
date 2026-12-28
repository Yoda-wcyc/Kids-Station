// anim-AH.test.js — 🎬 AH 相遇、追趕、流水：一分鐘一分鐘走到碰面、追上（5、5 分鐘），一小時一小時開船（2、3 小時），途中每一刻的人和船都在對的位置，碰面時真的在同一點，練習重算（node test/anim-AH.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AH.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AH:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), near = (a, b) => Math.abs(a - b) <= 0.11;
// 兩個人（兩個點）一次走 1 單位時間，走到同一點為止
const until = (a, va, b, vb) => { let n = 0; const g = [b - a]; while (a < b && n < 999) { a += va; b += vb; n++; g.push(b - a); } return { n, a, b, g }; };
const meet = until(0, 70, 600, -50), chase = until(0, 70, 100, 50);
ok(meet.n === 5 && meet.a === meet.b && meet.a === 350 && k.tm === 5 && meet.g.join() === '600,480,360,240,120,0' && k.sum === 120, 'meet ' + JSON.stringify(meet));
ok(chase.n === 5 && chase.a === chase.b && chase.a === 350 && k.tc === 5 && chase.g.join() === '100,80,60,40,20,0' && k.dif === 20, 'chase ' + JSON.stringify(chase));
const sail = (km, per) => { let n = 0; for (let x = 0; x < km; x += per) n++; return n; }, dn = sail(36, 15 + 3), up = sail(36, 15 - 3);
ok(dn === 2 && up === 3 && dn * 18 === 36 && up * 12 === 36 && k.hd === 2 && k.hu === 3 && k.dn === 18 && k.up === 12, 'boat 2 h and 3 h');

const mid = (i, p) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), lin = S.steps[i].lin || [], v = {}; Object.keys(b).forEach(x => { v[x] = lin.includes(x) ? a[x] + (b[x] - a[x]) * p : b[x]; }); return v; };
const draw = v => S.draw(typeof v === 'number' ? A.stateAt(S, v) : v, A.h);
const heads = (s, c) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="9" fill="([^"]*)"/g)].filter(m => m[3] === c).map(m => +m[1]);
const at = (i, p, x1, x2, tag) => { const s = draw(mid(i, p)), a = heads(s, C.blue), b = heads(s, C.pri); ok(a.length === 1 && b.length === 1 && near(a[0], x1) && near(b[0], x2), `${tag}: ${a} ${b} want ${x1} ${x2}`); };
[[1, 0, 1], [2, 1, 5]].forEach(([i, a, b]) => { for (let p = 0; p <= 1.0001; p += 0.1) { const T = a + (b - a) * p; at(i, p, k.X0 + 70 * T * k.SM, k.X0 + (600 - 50 * T) * k.SM, `meet ${T.toFixed(1)} min`); } });
[[4, 0, 1], [6, 1, 5]].forEach(([i, a, b]) => { for (let p = 0; p <= 1.0001; p += 0.1) { const T = a + (b - a) * p; at(i, p, k.X0 + 70 * T * k.SCH, k.X0 + (100 + 50 * T) * k.SCH, `chase ${T.toFixed(1)} min`); } });
[2, 6].forEach(i => { const s = draw(i); ok(heads(s, C.blue)[0] === heads(s, C.pri)[0], `step ${i + 1}: same point`); });
ok(draw(1).includes('>還差 480 公尺<') && draw(4).includes('>還差 80 公尺<') && !draw(5).includes('還差') && draw(2).includes('碰面了') && draw(6).includes('追上了') && !draw(1).includes('碰面了') && !draw(4).includes('追上了'), 'distance labels');
// 弟弟走 1 分鐘以後在 150 公尺的地方，紅色的從那裡回頭走 50 公尺
for (let p = 0.1; p <= 1.0001; p += 0.1) { const s = draw(mid(5, p)), r = heads(s, C.no); ok(r.length === 1 && near(r[0], k.X0 + (100 + 50 - 50 * p) * k.SCH) && near(heads(s, C.pri)[0], k.X0 + 150 * k.SCH) && near(heads(s, C.blue)[0], k.X0 + 70 * k.SCH), `step 6: the red one walks back ${(50 * p).toFixed(0)} m: ${r}`); }
ok(heads(draw(4), C.no).length === 0 && heads(draw(6), C.no).length === 0, 'the red one is only in step 6'); ok(![4, 5, 6].some(i => /translate\(-?[\d.]+ 0\)"/.test(draw(i))), 'nobody is shifted by an outer group');
const rects = (s, fill, y) => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].filter(m => m[5] === fill && +m[2] === y).map(m => ({ x: +m[1], w: +m[3] })), sum = a => a.reduce((s, r) => s + r.w, 0);
{ const s = draw(2), a = rects(s, C.blueL, 252), b = rects(s, C.priL, 252); ok(a.length === 5 && b.length === 5 && near(sum(a), 350 * k.SM) && near(sum(b), 250 * k.SM) && near(sum(a) + sum(b), 480), 'meet cells fill 600 m'); }
{ const s = draw(6), a = rects(s, C.blueL, 244), b = rects(s, C.priL, 277), g = rects(s, C.paper, 277); ok(a.length === 5 && b.length === 5 && near(sum(a), 350 * k.SCH) && Math.abs(sum(b) + sum(g) - sum(a)) < 0.3, 'chase cells: 100 + 50×5 = 70×5'); }
// 船：船底的中心；第 1 小時、途中、停住
const ships = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.]+)H([\d.-]+)L[^"]*" fill="([^"]*)"/g)].map(m => ({ x: (+m[1] + +m[3]) / 2, y: +m[2] })).sort((a, b) => a.y - b.y);
const X = km => k.X0 + 6 + km * k.SB;
for (let p = 0; p <= 1.0001; p += 0.1) {
  if (p > 0.15) ok(near(ships(draw(mid(7, p)))[0].x, X(18 * p)), `downstream first hour ${p.toFixed(1)}`); if (p > 0.05) ok(near(ships(draw(mid(8, p)))[1].x, X(36 - 12 * p)), `upstream first hour ${p.toFixed(1)}`);
  // 最後一步：先退回起點，再從 0 小時一起開到 3 小時
  const T = p < 0.0999 ? 1 - 10 * p : 3 * (p - 0.1) / 0.9, s9 = draw(mid(9, p)), q = ships(s9); ok(!/translate\(-?[\d.]+ 0\)"/.test(s9) && q.length === 2 && near(q[0].x, X(Math.min(36, 18 * T))) && near(q[1].x, X(36 - 12 * T)), `both boats at ${T.toFixed(1)} h`);
}
{ const s = draw(7), a = rects(s, C.purL, 114), b = rects(s, C.blueL, 114); ok(near(a[0].w, 15 * k.SB) && near(b[0].w, 3 * k.SB), 'downstream 15 + 3'); const u = draw(8), r = rects(u, C.priL, 264), o = rects(u, C.blueL, 264); ok(r.length === 1 && o.length === 1 && near(r[0].w, 12 * k.SB) && near(o[0].w, 3 * k.SB) && near(o[0].x, X(36 - 15)) && near(r[0].x, X(36 - 12)) && near(o[0].x + o[0].w, r[0].x), 'upstream 15 − 3'); }

ok(t[1].includes('70＋50＝120') && t[2].includes('600÷120＝5') && t[4].includes('70－50＝20') && t[4].includes('還差 80') && t[6].includes('100÷20＝5') && t[7].includes('15＋3＝18') && t[8].includes('15－3＝12') && t[9].includes('順水 2 小時') && t[9].includes('3 小時'), 'step text');

const [P1, P2, P3] = S.prac;
const c1 = until(0, P1.calc.a, P1.calc.lead, P1.calc.b); ok(c1.a === c1.b && c1.n === 8 && P1.ans[0] === 8 && P1.q.includes('120 公尺') && P1.q.includes('65') && P1.q.includes('80') && P1.why.includes('80－65＝15') && P1.why.includes('120÷15＝8'), 'prac 1: 8');
const c2 = until(0, P2.calc.a, P2.calc.gap, -P2.calc.b), last = o => +/＝(\d+)/.exec(o)[1]; ok(c2.a === c2.b && c2.n === 6 && last(P2.opts[P2.ans]) === 6 && P2.opts.filter(o => last(o) === 6).length === 1 && last(P2.opts[0]) * 10 === 780 && last(P2.opts[2]) * 60 === 780 && P2.opts.every(o => P2.why.includes(last(o))), 'prac 2: 6');
const n3 = sail(P3.calc.km, P3.calc.boat - P3.calc.flow); ok(n3 === 6 && P3.opts[P3.ans] === '6 小時' && P3.opts.includes(sail(72, 24) + ' 小時') && P3.opts.includes(sail(72, 18) + ' 小時') && P3.opts.every(o => P3.why.includes(parseInt(o, 10) + ' 小時') || P3.why.includes(`＝${parseInt(o, 10)}（小時）`)), 'prac 3: 6');
console.log(`anim-AH: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
