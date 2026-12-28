// anim-AZ.test.js — 🎬 AZ 去分母：從圖上量長條，兩邊真的一樣長（錯法不一樣長）；解用「一個一個試」找，分數用分子分母的整數比（node 測試/anim-AZ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AZ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AZ:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(typeof i === 'number' ? A.stateAt(S, i) : i, A.h), near = (a, b, e = 0.35) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上的長條（實線、停住時看得到的）；同一排由左到右
const bars = (i, y) => [...draw(i).matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="([^"]*)" stroke="([^"]*)" stroke-width="[\d.]+"\/>/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], f: m[5] })).filter(b => b.y === y && b.f !== 'none').sort((a, b) => a.x - b.x);
const len = (B, f) => { const R = B.filter(b => !f || b.f === f), on = new Set(); R.forEach(b => { for (let x = Math.round(b.x * 10); x < Math.round((b.x + b.w) * 10); x++) on.add(x); }); return on.size / 10; };   // 蓋到的總長（疊在一起只算一次）
const solid = (i, y, u) => len(bars(i, y)) / u, part = (i, y, u, f) => len(bars(i, y), f) / u;
const uz = 560 / 12;   // 拿走 2x 以後，剩下的 12 格放大到滿版
const { y1, y2, u1, u2, u7 } = k, red = (i, u) => { const m = new RegExp('<rect [^>]*width="([\\d.]+)" height="44" rx="0" fill="' + C.noL.replace(/[()]/g, '\\$&') + '"').exec(draw(i)); return m ? +m[1] / u : 0; };

// 5x−3＝2x＋9：從 0 往上試，只有 x＝4 兩邊一樣
const find = f => { const r = []; for (let x = -200; x <= 200; x++) if (f(x)) r.push(x); return r.join(); };
ok(find(x => 5 * x - 3 === 2 * x + 9) === '4' && k.e1.x === 4, 'x＝4');
ok(near(solid(0, y1, u1) - red(0, u1), 17) && near(red(0, u1), 3) && near(solid(0, y2, u1), 17) && bars(0, y1).length === 5, 'step 1: 5x−3 and 2x＋9 are both 17 long');
ok(near(solid(1, y1, uz) - red(1, uz), 9) && near(red(1, uz), 3) && near(solid(1, y2, uz), 9), 'step 2: 3x−3 ＝ 9');
ok(red(2, uz) === 0 && near(solid(2, y1, uz), 12) && near(solid(2, y2, uz), 12), 'step 3: 3x ＝ 12');
{ const a = bars(3, y1), b = bars(3, y2).filter(q => near(q.w, 4 * uz)); ok(a.length === 3 && a.every(q => near(q.w / uz, 4)) && b.length === 3 && b.every((q, i) => near(q.x, a[i].x)), 'step 4: 3 equal parts, each x is 4'); }
// x/2＋1＝x/3＋3：分母通掉以後比整數
ok(find(x => 3 * (x + 2) === 2 * (x + 9)) === '12' && k.e2.x === 12, 'x＝12');   // (x＋2)/2＝(x＋9)/3
ok(near(solid(4, y1, u7), 7, .02) && near(solid(4, y2, u7), 7, .02) && near(part(4, y1, u7, C.blueL), 6, .02) && near(part(4, y2, u7, C.blueL), 4, .02), 'step 5: 6＋1 and 4＋3');
ok(bars(5, y1).length === 12 && bars(5, y2).length === 12 && near(solid(5, y1, u2), 42) && near(solid(5, y2, u2), 42), 'step 6: 6 copies on both sides, both 42');
ok(near(part(6, y1, u2, C.blueL), 36) && near(part(6, y1, u2, C.priL), 6) && near(part(6, y2, u2, C.blueL), 24) && near(part(6, y2, u2, C.priL), 18), 'step 7: 3x＋6 and 2x＋18');
ok(Math.max(...bars(6, y1).filter(b => b.f === C.blueL).map(b => b.x + b.w)) <= Math.min(...bars(6, y1).filter(b => b.f === C.priL).map(b => b.x)) + .2, 'step 7: all x first, then all ones');
ok(near(solid(7, y1, uz), 12) && near(solid(7, y2, uz), 12) && part(7, y1, u2, C.priL) === 0 && part(7, y2, u2, C.blueL) === 0, 'step 8: x ＝ 12');
ok(near(solid(8, y1, u2), 37) && near(solid(8, y2, u2), 27) && find(x => 3 * x + 1 === 2 * x + 3) === '2' && k.e2.bad === 2, 'step 9: 3x＋1 and 2x＋3 are 37 and 27 long, not equal; the wrong answer is 2');
ok(has(draw(8), '少 5', '少 15') && 6 * 1 - 1 === 5 && 6 * 3 - 3 === 15, 'step 9: what is missing');
// 第 10 步先放 x＝12（停在一半時看），再換成 x＝2；比例跟第 5 步一樣
{ const v = Object.assign({}, A.stateAt(S, 9), { ck: 0.45 }), s = S.draw(v, A.h); ok(near(solid(v, y1, u7), 7, .02) && near(part(v, y1, u7, C.blueL), 6, .02) && near(solid(v, y2, u7), 7, .02) && near(part(v, y2, u7, C.blueL), 4, .02) && has(s, 'x＝12', '兩邊都是 7 ✓'), 'step 10 midway: x＝12, 7 ＝ 7'); }
ok(near(solid(9, y1, u7), 2, .02) && near(part(9, y1, u7, C.blueL), 1, .02) && near(3 * solid(9, y2, u7), 11, .02) && near(3 * part(9, y2, u7, C.blueL), 2, .02), 'step 10: x＝2 gives 2 and 11/3');
ok(has(t[1], '3x−3＝9') && has(t[2], '3x＝12') && has(t[3], 'x＝4') && has(t[5], '6 份') && has(t[6], '是 3x', '是 6', '2x 和 18') && has(t[7], '3x＋6＝2x＋18', 'x＝12') && has(t[8], '3x＋1＝2x＋3', 'x＝2') && has(t[9], '都是 7', '左邊 2', '3[[2/3]]'), 'step text');
// 途中（剛複製、剛排好）兩邊也一直一樣長
[4, 5, 6].forEach(i => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i); [.3, .6, .8].forEach(q => { const v = {}; Object.keys(b).forEach(x => { v[x] = a[x] + (b[x] - a[x]) * q; }); const s = S.draw(v, A.h); ok(s.length > 0, 'draws midway'); }); });

// 練習：係數用 [分子, 分母, 常數]；乘開以後一個一個試
const [P, Q, R] = S.prac, sol = c => find(x => x * c.l[0] * c.r[1] + c.l[2] * c.l[1] * c.r[1] === x * c.r[0] * c.l[1] + c.r[2] * c.l[1] * c.r[1]);
const text = c => `[[x/${c.l[1]}]]${c.l[2] < 0 ? '−' : '＋'}${Math.abs(c.l[2])}＝[[x/${c.r[1]}]]${c.r[2] < 0 ? '−' : '＋'}${Math.abs(c.r[2])}`;
S.prac.forEach((p, i) => { ok(p.q.includes(text(p.calc)), 'prac ' + (i + 1) + ' equation text'); ok(p.calc.m % p.calc.l[1] === 0 && p.calc.m % p.calc.r[1] === 0, 'multiplier clears both'); });
ok(sol(P.calc) === '60' && P.ans[0] === 60 && find(x => 5 * x + 1 === 4 * x + 4) === '3' && ['5x＋20＝4x＋80', 'x＝60', '5x＋1＝4x＋4', 'x＝3，'].every(w => P.why.includes(w)), 'prac 1: 60, forgetting gives 3');
const lin = s => s.split('＝').map(e => { const m = /^(\d*)x([−＋])(\d+)$/.exec(e); return [+(m[1] || 1), (m[2] === '−' ? -1 : 1) * m[3]]; }), solve = s => { const [[a, b], [c, d]] = lin(s); return find(x => a * x + b === c * x + d); };
ok(sol(Q.calc) === '36' && Q.opts.filter(o => solve(o) === '36').length === 1 && solve(Q.opts[Q.ans]) === '36' && Q.opts.every((o, i) => i === Q.ans || (Q.why.includes(o) && solve(o) !== '36')), 'prac 2: ' + Q.opts.map(solve));
ok(['3x−2＝2x＋1', '3x−24＝2x＋1', '4x−24＝6x＋12'].every(o => Q.opts.includes(o)), 'prac 2 wrong ways');
ok(sol(R.calc) === '45' && R.opts[R.ans] === '45' && find(x => 5 * x - 2 === 3 * x + 4) === '3' && 60 + 30 === 90 && find(x => 2 * x === 60 - 30) === '15' && R.why.includes('5x−30＝3x＋60') && ['3', '90', '15'].every(o => R.opts.includes(o) && R.why.includes(o + ' 是')), 'prac 3: 45; wrong 3, 90, 15');
ok(Q.ans !== R.ans, 'answers in different places');
[P, R].forEach(p => { const v = [p.calc.l[1], p.calc.l[2], p.calc.r[1], p.calc.r[2]].map(Math.abs), pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(+sol(p.calc)) && p.calc.m !== +sol(p.calc), '練習 1、3：題目的數兩兩加減乘除，都不會剛好對'); });
// 每一步停下來時，圖上的主要算式（同一行的字塊接起來、由上到下）要一字不差；分數寫成 x/2
const linesOf = s => { const M = {}; for (const m of s.matchAll(/<g transform="translate\((\S+) (\S+)\) scale\(1\)"><g>(.*?)<\/g><\/g>/g)) { const y = Math.round(m[2]); M[y] = (M[y] || '') + m[3].replace(/<line[^>]*>/g, '/').replace(/<[^>]*>/g, ''); } return Object.keys(M).sort((a, b) => a - b).map(y => M[y]); };
[
  ['5x−3＝2x＋9', '扣掉 3，兩條一樣長'],
  ['3x−3＝9', '兩邊都拿走 2x'],
  ['3x＝12', '兩邊都加 3'],
  ['x＝4', '兩邊都平分成 3 份'],
  ['x/2＋1＝x/3＋3', '兩條一樣長'],
  ['6×(x/2＋1)＝6×(x/3＋3)', '6 份'],
  ['3x＋6＝2x＋18'],
  ['x＝12', '兩邊都減 6'],
  ['3x＋1＝2x＋3 ✗', '1', '少 5', '3', '少 15', '算出 x＝2'],
  ['x＝2', '＝2', '＝32/3', '不一樣大 ✗']
].forEach((want, i) => { const got = linesOf(draw(i)); ok(JSON.stringify(got) === JSON.stringify(want), `step ${i + 1} 圖上的算式：${got.join('｜')}，應該是 ${want.join('｜')}`); });
// 第 8 步途中：拿走 2x、放大完，式子就要是 x＋6＝18，圖也是 x＋6 和 18；18 留到切掉 6
{ const v = Object.assign({}, A.stateAt(S, 7), { sv: 0.55 }), s = S.draw(v, A.h), w = 560 / 18; ok(linesOf(s)[0] === 'x＋6＝18' && near(solid(v, y1, w), 18) && near(part(v, y1, w, C.priL), 6) && near(solid(v, y2, w), 18) && s.includes('>18<') && !s.includes('>12<'), 'step 8 midway: x＋6＝18'); }
console.log(`anim-AZ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
