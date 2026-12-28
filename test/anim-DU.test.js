// anim-DU.test.js — 🎬 DU 角錐表面積：面積從展開圖的坐標量回來（鞋帶公式），倒下來的途中三角形大小不變、立起來四個尖端碰在一起；錯法和練習重算（node 測試/anim-DU.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DU.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DU:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 1e-6) => Math.abs(a - b) < e;
const sub = (a, b) => a.map((x, i) => x - b[i]), cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], area3 = q => Math.hypot(...cr(sub(q[1], q[0]), sub(q[2], q[0]))) / 2;
// 正四角錐：底面四個角＋尖端，直接用空間坐標算表面積
const solid = (a, h) => { const m = a / 2, B = [[m, m, 0], [-m, m, 0], [-m, -m, 0], [m, -m, 0]], T = [0, 0, h]; return a * a + B.reduce((s, p, i) => s + area3([p, B[(i + 1) % 4], T]), 0); };
ok(near(solid(6, 4), 96) && k.all === 96 && k.base === 36 && k.side === 15 && k.sl === 5 && k.bad === 84 && k.bad !== k.all, '96 = 36 + 60, wrong height gives 84');
// 倒下來的每個時刻：底邊不動、三角形的面積和高不變；f＝0 時尖端都在 (0, 0, 4)、f＝1 時都貼在地上
[0, 0.25, 0.5, 0.75, 1].forEach(f => k.D4.forEach((_, i) => { const q = k.flap(i, f), m = q[0].map((x, j) => (x + q[1][j]) / 2); ok(near(area3(q), 15) && near(Math.hypot(...sub(q[2], m)), 5) && near(Math.hypot(...sub(q[0], q[1])), 6) && q[0][2] === 0 && q[1][2] === 0 && q[2][2] > -1e-9, `flap ${i} at ${f} keeps its size`); }));
ok(k.D4.every((_, i) => near(Math.hypot(...sub(k.flap(i, 0)[2], [0, 0, 4])), 0) && near(k.flap(i, 1)[2][2], 0)), 'closed: one apex; open: flat');

// 圖（攤平時 1＝23.6 點、剖開時 1＝60 點）
const U = 23.6, UC = 60;
const polys = s => (s.match(/<path [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: (q('d').match(/-?[\d.]+ -?[\d.]+/g) || []).map(x => x.split(' ').map(Number)), z: /Z$/.test(q('d')), fill: q('fill'), c: q('stroke'), w: +q('stroke-width'), dash: q('stroke-dasharray') }; });
const shoe = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2, left = q => q.p.every(p => p[0] < 400), tris = (i, fill) => polys(draw(i)).filter(q => q.z && q.p.length === 3 && left(q) && q.fill === fill);
[1, 2, 6, 7].forEach(i => { const u = U, sq = polys(draw(i)).find(q => q.z && q.p.length === 4 && q.fill === C.okL && left(q)), T = tris(i, i === 7 ? C.no : C.blueL).slice(0, 4), sum = shoe(sq.p) / u / u + 4 * shoe(T[0].p) / u / u; ok(near(shoe(sq.p) / u / u, 36, 0.3) && sq.p.length === 4 && T.length === 4 && near(sum, 96, 0.8) && T.every(q => near(shoe(q.p) / u / u, 15, 0.2)) && [].concat(sq.p, ...T.map(q => q.p)).every(p => p[0] >= 4 && p[1] >= 4 && p[1] <= S.H - 4), `step ${i + 1}: net measures ${sum.toFixed(1)}`); });
{ const u = U, red = tris(7, C.no), blue = tris(7, C.blueL).filter(q => near(shoe(q.p) / u / u, 12, 0.2)); ok(red.length === 4 && blue.length === 4 && near(red.reduce((s, q) => s + shoe(q.p), 0) / u / u - blue.reduce((s, q) => s + shoe(q.p), 0) / u / u, 12, 0.6), 'step 8: the red part is 12'); }
// 剖開的直角三角形：照比例，橫 3、直 4、斜 5
{ const q = polys(draw(5)).find(x => x.z && x.p.length === 3 && x.fill === C.priL && left(x)).p, d = (a, b) => A.h.dist(a, b) / UC; ok(near(d(q[0], q[1]), 3, 0.02) && near(d(q[0], q[2]), 4, 0.02) && near(d(q[1], q[2]), 5, 0.02) && near(q[0][1], q[1][1], 0.2) && near(q[0][0], q[2][0], 0.2), 'step 6: 3-4-5 to scale'); }
// 數一數：歐拉公式再查一次，畫面上的表也對
k.TX.concat([6, 9]).forEach(n => { const { pt, F, E } = k.pyr(n, 1, 2), es = new Set(F.flatMap(f => f.map((a, i) => [a, f[(i + 1) % f.length]].sort((x, y) => x - y).join('-')))); ok(pt.length === n + 1 && F.length === n + 1 && E.length === 2 * n && es.size === E.length && pt.length - E.length + F.length === 2, `pyramid ${n}: ${pt.length} vertices, ${F.length} faces, ${E.length} edges`); });
// 第 9 步：數面、數頂點、數稜，三次停下來的數字都從坐標數；圖上的圓點和紫色稜也真的有那麼多
{ const at = x => S.draw({ p: 8 + x }, A.h), tx = s => [...s.matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]), cnt = k.TX.map(n => { const q = k.pyr(n, 1, 2); return [q.F.length + ' 個面', q.pt.length + ' 頂點', q.E.length + ' 條稜']; });
  [0.36, 0.64, 1].forEach((x, i) => ok(tx(at(x)).filter(w => / (個面|頂點|條稜)$/.test(w)).join() === cnt.map(c => c[i]).join(), `step 9 at ${x}: ${tx(at(x)).join('|')}`));
  const s = at(1); ok((s.match(/<circle /g) || []).length === 4 + 5 + 6 && (s.match(/<line [^>]*stroke-width="7"/g) || []).length === 6 + 8 + 10, 'step 9: dots and edges drawn'); }

// 說明文字
ok(has(t[0], '邊長 6', '高是 4') && has(t[1], '1 個正方形', '4 個') && has(t[2], `6×6＝${k.base}`) && has(t[3], `6×4÷2＝${6 * 4 / 2}`) && has(t[4], '一半 3') && has(t[5], '9＋16＝25', '是 5') && has(t[6], `6×5÷2＝${k.side}`, `15×4＝${15 * 4}`) && has(t[7], `36＋60＝${k.all}`, `只算出 ${k.bad}`) && 36 + 4 * 6 * 4 / 2 === k.bad, 'step text');

const words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
['4|6|要多大|的紙？', '1 個正方形|＋|4 個三角形', '36|6|6|6×6|＝36', '4|6×4÷2＝12|側面 12 ✗|4 在裡面|不在側面上', '4|3|？|從中間剖開|6 的一半 3|斜的高？', '4|3|5|3|2|＋4|2|＝9＋16|＝25|斜的高 5', '15|15|15|15|6×5÷2|＝15|15×4|＝60', '36|36＋60|＝96|用錯的高 4|只有 84 ✗|紙不夠包', '底面 3 邊|6 條稜|底面 4 邊|8 條稜|底面 5 邊|10 條稜|底面 n 邊|面 n＋1|頂點 n＋1|稜 2n'].forEach((w, i) => ok(words(i) === w, `step ${i + 1} words: ${words(i)}`));   // 每一步停下來時圖上的字，一個字都不能錯

// 動到一半的畫面：[p, 該有的字]，還沒講到的不可以先出現
const wordsAt = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|');
[[0.45, '6'], [1.5, ''], [3.4, '6×4÷2＝12|側面 12 ✗'], [4.5, '從中間剖開'], [5.4, '4|3|？|3|2|＋4|2|＝9＋16'], [6.6, '5|6|6×5÷2'], [7.4, '15|15|15|15|36|36＋60|＝96']].forEach(([p, w]) => ok(wordsAt(p) === w, `at ${p}: ${wordsAt(p)}`));

// 練習
const [a, b, c] = S.prac, right = (P, x, bad) => parseInt(P.opts[P.ans], 10) === x && P.opts.length === bad.length + 1 && bad.every(y => y !== x && P.opts.some(o => parseInt(o, 10) === y) && P.why.includes(String(y)));
ok(near(solid(10, 12), 360) && near(Math.hypot(5, 12), a.calc.sl) && right(a, 360, [100 + 4 * 10 * 12 / 2, 360 - 100]), 'prac 1: 360');
{ const p = k.pyr(6, 1, 2); ok(right(b, p.E.length, [6 * 3, p.pt.length]), 'prac 2: 12'); }
ok(near(solid(16, 15), 800) && right(c, 800, [256 + 4 * 16 * 15 / 2, 256 + 4 * 16 * 17]) && has(c.why, String(8 * 8 + 15 * 15), String(17)) && 17 * 17 === 289, 'prac 3: 800');
console.log(`anim-DU: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
