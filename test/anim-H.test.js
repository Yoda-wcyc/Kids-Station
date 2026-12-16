// anim-H.test.js — 🎬 H 兩步驟連除：動畫標的數字＋練習答案，用「一個一個發」的暴力法重算（node test/anim-H.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'H.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-H:', m); } };
// n 個一個一個輪流發給 k 份，每份一樣多才回每份幾個
const deal = (n, k) => { const g = Array(k).fill(0); for (let i = 0; i < n; i++) g[i % k]++; return g.every(x => x === g[0]) ? g[0] : null; };
const divs = (a, ds) => ds.reduce((x, d) => x == null ? null : deal(x, d), a);
// 算式求值（＋－×÷ 和括號，照先乘除後加減、由左而右；跟 anim 程式不共用）
const ev = e => { const t = e.match(/\d+|[＋－×÷()]/g); let i = 0; const atom = () => { if (t[i] === '(') { i++; const v = sum(); i++; return v; } return +t[i++]; };
  const prod = () => { let v = atom(); while (t[i] === '×' || t[i] === '÷') v = t[i++] === '×' ? v * atom() : v / atom(); return v; };
  const sum = () => { let v = prod(); while (t[i] === '＋' || t[i] === '－') v = t[i++] === '＋' ? v + prod() : v - prod(); return v; }; return sum(); };
const txt = S.steps.map(s => s.t).join('\n'), k = S.key, st = i => A.stateAt(S, i);

ok(divs(k.n, k.ds) === k.each && deal(k.n, k.ds[0] * k.ds[1]) === k.each && k.each === 4, '24÷3÷2 = 24÷6 = 4');
ok(deal(k.n, 3) === 8 && txt.includes('24÷3＝8') && txt.includes('8÷2＝4') && txt.includes('3×2＝6') && txt.includes('24÷6＝4'), 'step text: 8, 4, 6 people');
const e1 = k.ex1, e2 = k.ex2;
ok(divs(e1.a, e1.ds) === e1.r && deal(e1.a, e1.ds[0] * e1.ds[1]) === e1.r && e1.ds[0] * e1.ds[1] === 100, '700÷25÷4 = 700÷100 = 7');
ok(divs(e2.a, e2.ds) === e2.r && divs(e2.a, e2.ds.slice().reverse()) === e2.r && deal(e2.a, e2.ds[1]) === e2.mid, '630÷9÷7 = 630÷7÷9 = 10, 630÷7 = 90');
ok(txt.includes('25×4＝100') && txt.includes('700÷100＝7') && txt.includes('630÷7＝90') && txt.includes('90÷9＝10'), 'step text: worked examples');
ok(S.draw(st(4), A.h).includes('24÷(3×2)＝24÷6＝4') && S.draw(st(6), A.h).includes('＝700÷100＝7') && S.draw(st(8), A.h).includes('a÷b÷c＝a÷(b×c)＝a÷c÷b'), 'draw shows lines / summary');
// 動畫的 24 顆：每盤 8 顆、每半邊 4 顆（照 draw 的分法數）
const per = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < k.n; i++) per[Math.floor(i / 8) * 2 + Math.floor((i % 8) / 4)]++;
ok(per.every(x => x === 4), 'drawn dots: 6 halves × 4');

S.prac.forEach((P, i) => {
  const c = P.calc, tag = `prac ${i + 1}`;
  if (c.f === 'divs') { const w = divs(c.a, c.ds); ok(w != null && P.ans[0] === w && w === deal(c.a, c.ds[0] * c.ds[1]), `${tag}: ${P.ans[0]} vs ${w}`); ok(P.q.includes(String(c.a)) && c.ds.every(d => P.q.includes(String(d))) && P.why.includes('＝' + w), tag + ' text matches calc'); }
  else if (c.f === 'same') { const w = ev(c.e), hit = P.opts.map((o, j) => Math.abs(ev(o) - w) < 1e-9 ? j : -1).filter(j => j >= 0); ok(hit.length === 1 && hit[0] === P.ans && P.q.includes(c.e), `${tag}: only option ${P.ans} = ${w}`); }
  else ok(false, tag + ' unknown calc ' + c.f);
});

console.log(`anim-H: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
