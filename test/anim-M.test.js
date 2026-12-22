// anim-M.test.js — 🎬 M 體積：切開或補滿：台階一格一格數、兩種方法都對、圖上真的畫了幾個、練習答案重算（node test/anim-M.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'M.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-M:', m); } };
// 一格一格數：在大框 [l,w,h] 裡，合條件的有幾格
const count = ([l, w, h], f) => { let n = 0; for (let x = 0; x < l; x++) for (let y = 0; y < w; y++) for (let z = 0; z < h; z++) if (!f || f(x, y, z)) n++; return n; };
const k = S.key, stair = (x, y, z) => z < k.low[2] || x < k.up[0], n = { low: count(k.low), up: count(k.up), big: count(k.big), mis: count(k.big, (x, y, z) => !stair(x, y, z)), all: count(k.big, stair) };
ok(n.low === 36 && n.up === 12 && n.big === 72 && n.mis === 24 && n.all === 48 && n.all === k.vol && n.mis === count(k.mis) && n.low + n.up === n.all && n.big - n.mis === n.all, 'count: ' + JSON.stringify(n));
// 圖上每個積木剛好一個「上面」→ 數上面的顏色＝數積木
const cubes = (i, col) => S.draw(A.stateAt(S, i), A.h).split(`fill="${col}"`).length - 1, t = k.tops;
ok(cubes(0, t.blue) === n.all && cubes(0, t.up) === 0 && cubes(0, t.mis) === 0, 'step 1 draws 48');
[1, 2, 3].forEach(i => ok(cubes(i, t.blue) === n.low && cubes(i, t.up) === n.up, `step ${i + 1} draws 36 + 12`));
[4, 5, 6].forEach(i => ok(cubes(i, t.blue) === n.all && cubes(i, t.mis) === n.mis, `step ${i + 1} draws 48 + 24`));
[7, 8].forEach(i => ok(cubes(i, t.blue) === n.all && cubes(i, t.mis) === 0, `step ${i + 1} draws 48, gap taken away`));
const txt = S.steps.map(s => s.t).join('\n');
['6×3×2＝36', '2×3×2＝12', '36＋12＝48', '2＋2＝4', '6×3×4＝72', '6－2＝4', '4×3×2＝24', '72－24＝48'].forEach(x => ok(txt.includes(x), 'step text ' + x));
S.prac.forEach((P, i) => {
  const q = P.calc, a = count(q.a), b = count(q.b), tag = `prac ${i + 1}`;
  ok([q.a, q.b].every(d => new RegExp(`長 ${d[0]}\\D+寬 ${d[1]}\\D+高 ${d[2]}`).test(P.q)), tag + ' dims in text');
  if (q.f === 'pick') { const need = count(q.big) - a - b, val = P.opts.map(o => count(o.split('×').map(Number))), hit = val.map((x, j) => x === need ? j : -1).filter(j => j >= 0); ok(hit.length === 1 && hit[0] === P.ans && P.why.includes('＝' + need) && q.big[2] === q.a[2] + q.b[2], tag + ' only option = ' + need + ' ' + val); }
  else { const w = q.f === 'sub' ? a - b : a + b; ok(P.ans[0] === w && P.why.includes('＝' + a) && P.why.includes('＝' + b) && P.why.includes('＝' + w), `${tag}: ${P.ans[0]} vs ${w}`); }
});
console.log(`anim-M: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
