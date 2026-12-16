// anim-K.test.js — 🎬 K 平均：一格一格搬（移多補少）＋「一個一個發」暴力法重算（node test/anim-K.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'K.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-K:', m); } };
const deal = (n, k) => { const g = Array(k).fill(0); for (let i = 0; i < n; i++) g[i % k]++; return g.every(x => x === g[0]) ? g[0] : null; };
const add = xs => { let n = 0; xs.forEach(x => { for (let i = 0; i < x; i++) n++; }); return n; };
const txt = S.steps.map(s => s.t).join('\n'), k = S.key;

// 照動畫的搬法一格一格搬：每一步都是多的給少的、不會搬成負的，搬完全部一樣高＝平均
const h = k.xs.slice(), log = [];
k.moves.forEach(([f, t, n]) => { for (let i = 0; i < n; i++) { ok(h[f] > k.avg && h[t] < k.avg, `move ${f}→${t}: from above avg to below avg`); h[f]--; h[t]++; } log.push(h.join(',')); });
ok(h.every(x => x === k.avg), 'after moves all = ' + h);
ok(add(k.xs) === k.total && deal(k.total, k.xs.length) === k.avg && k.avg * k.xs.length === k.total, '28÷4 = 7, 7×4 = 28');
ok(log.join(' | ') === '7,9,3,9 | 7,9,5,7 | 7,7,7,7', 'step by step: ' + log.join(' | '));
ok(txt.includes('6＋9＋3＋10＝28') && txt.includes('28÷4＝7') && txt.includes('7×4＝28') && txt.includes('小明變 7 個') && txt.includes('從 3 個變 5 個'), 'step text');
// 畫面：最後一步 4 條都是 7 格、標「平均 7」
const d = S.draw(A.stateAt(S, S.steps.length - 1), A.h);
ok((d.match(/<rect[^>]*height="19"/g) || []).length === k.total && d.includes('平均 7') && (d.match(/>7<\/text>/g) || []).length === 4, 'draw: 28 blocks, 4 labels 7, 平均 7');

S.prac.forEach((P, i) => {
  const c = P.calc, tag = `prac ${i + 1}`;
  if (c.f === 'avg') { const tot = add(c.xs), w = deal(tot, c.xs.length); ok(w != null && P.ans[0] === w && P.why.includes('＝' + tot) && P.why.includes('＝' + w), `${tag}: ${P.ans[0]} vs ${w}`); ok(c.xs.every(x => P.q.includes(String(x))), tag + ' text matches calc'); }
  else if (c.f === 'total') { const w = add(Array(c.n).fill(c.avg)); ok(P.ans[0] === w && deal(w, c.n) === c.avg && P.q.includes(String(c.avg)) && P.why.includes('＝' + w), `${tag}: ${P.ans[0]} vs ${w}`); }
  else ok(false, tag + ' unknown calc ' + c.f);
});
ok(S.prac.every(P => !P.calc.xs || P.calc.xs.join() !== k.xs.join()), 'practice differs from the animation');

console.log(`anim-K: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
