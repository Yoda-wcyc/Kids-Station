// anim-L.test.js — 🎬 L 體積：一層一層堆：積木一個一個數（總數、看得到幾個、藏幾個）、圖上真的畫了幾個、練習答案重算（node test/anim-L.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'L.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-L:', m); } };
// 一格一格數；從一角看（上、左前、右前）：只要這三個方向有一個沒被別的積木擋住就看得到
const count = (l, w, h) => { let all = 0, see = 0; const has = (x, y, z) => x < l && y < w && z < h;
  for (let x = 0; x < l; x++) for (let y = 0; y < w; y++) for (let z = 0; z < h; z++) { all++; if (!has(x + 1, y, z) || !has(x, y + 1, z) || !has(x, y, z + 1)) see++; } return { all, see, hid: all - see }; };
const k = S.key, c = count(k.l, k.w, k.h), txt = S.steps.map(s => s.t);
ok(c.all === 60 && c.all === k.vol && c.see === 36 && c.see === k.see && c.hid === 24 && c.hid === k.hid && count(k.l, k.w, 1).all === k.layer, 'count 60 = 36 + 24, layer 15: ' + JSON.stringify(c));
// 圖上每個積木剛好一個「上面」→ 數上面的顏色＝數積木
const cubes = (i, cols) => { const d = S.draw(A.stateAt(S, i), A.h); return [].concat(cols).reduce((n, col) => n + d.split(`fill="${col}"`).length - 1, 0); };
[[0, 1], [1, 1], [2, 5], [3, 15], [4, 60], [7, 60], [8, 60]].forEach(([i, n]) => ok(cubes(i, k.tops.blue) === n, `step ${i + 1} draws ${n} cubes: ${cubes(i, k.tops.blue)}`));
ok(cubes(6, k.tops.hid) === c.hid && cubes(6, k.tops.blue) === 0, 'step 7 draws 24 hidden cubes');
const last = S.draw(A.stateAt(S, 4), A.h); [1, 2, 3, 4].forEach(n => ok(last.includes(`>${n} 層 ${count(5, 3, n).all} 個<`), 'ladder ' + n));
ok(txt[2].includes('5 個') && txt[3].includes('5×3＝15') && txt[4].includes('15、30、45、60') && txt[5].includes('36 個') && txt[6].includes('24 個') && txt[6].includes('36＋24＝60') && txt[7].includes('15×4＝60 個') && txt[7].includes('60 立方公分'), 'step text');
S.prac.forEach((P, i) => {
  const q = P.calc, r = count(q.l, q.w, q.h), tag = `prac ${i + 1}`;
  ok([q.l, q.w, q.h].every(n => P.q.includes(` ${n} `)) && P.why.includes('＝' + r.all), tag + ' text matches calc');
  if (q.f === 'vol') ok(P.ans[0] === r.all, `${tag}: ${P.ans[0]} vs ${r.all}`);
  else { const hit = P.opts.map((o, j) => o.includes(`是 ${r.all} 立方公分`) ? j : -1).filter(j => j >= 0); ok(q.see === r.see && P.q.includes(`數到 ${r.see} 個`) && P.why.includes(`裡面的 ${r.hid} 個`) && hit.length === 1 && hit[0] === P.ans, tag + ' see ' + r.see + ', hidden ' + r.hid); }
});
console.log(`anim-L: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
