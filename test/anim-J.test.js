// anim-J.test.js — 🎬 J 分配律：數方格、暴力法重算（node test/anim-J.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'J.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-J:', m); } };
const cells = (r, c) => { let n = 0; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) n++; return n; };   // 一格一格數
const ev = e => { const t = e.match(/\d+|[＋－×÷()]/g); let i = 0; const atom = () => { if (t[i] === '(') { i++; const v = sum(); i++; return v; } return +t[i++]; };
  const prod = () => { let v = atom(); while (t[i] === '×' || t[i] === '÷') v = t[i++] === '×' ? v * atom() : v / atom(); return v; };
  const sum = () => { let v = prod(); while (t[i] === '＋' || t[i] === '－') v = t[i++] === '＋' ? v + prod() : v - prod(); return v; }; return sum(); };
const txt = S.steps.map(s => s.t).join('\n'), k = S.key, st = i => A.stateAt(S, i);

const p = k.add; ok(cells(p.a, p.b + p.c) === 104 && cells(p.a, p.b) === 80 && cells(p.a, p.c) === 24, '8×13 = 80＋24 = 104 by counting');
ok(txt.includes('8×10＝80') && txt.includes('8×3＝24') && txt.includes('80＋24＝104') && txt.includes('8×(10＋3)＝8×10＋8×3'), 'step text: add');
const m = k.sub; ok(cells(m.a, m.b - m.c) === 72 && cells(m.a, m.b) - cells(m.a, m.c) === 72, '8×9 = 80－8 = 72 by counting');
ok(txt.includes('8×1＝8') && txt.includes('剩下 72') && txt.includes('8×(10－1)＝8×10－8×1'), 'step text: sub');
const g = k.merge; ok(cells(g.a, g.b) + cells(g.a, g.c) === 370 && cells(g.a, g.b + g.c) === 370, '37×6＋37×4 = 37×10 = 370 by counting');
ok(txt.includes('37×(6＋4)＝37×10＝370'), 'step text: merge');
ok(S.draw(st(3), A.h).includes('8×(10＋3)＝8×10＋8×3') && S.draw(st(6), A.h).includes('8×(10－1)＝8×10－8×1') && S.draw(st(9), A.h).includes('＝37×(6＋4)＝37×10＝370'), 'draw shows the three formulas');
// 畫面：場景 1 的方格 10＋3 欄、場景 2 剩 9 欄＋拿掉 1 欄
ok((S.draw(st(1), A.h).match(/<line/g) || []).length > 0 && S.draw(st(5), A.h).includes('8×1＝8'), 'draw grid + cut label');

S.prac.forEach((P, i) => {
  const c = P.calc, tag = `prac ${i + 1}`;
  if (c.f === 'dist') { const w = c.op === '+' ? cells(c.a, c.b) + cells(c.a, c.c) : cells(c.a, c.b) - cells(c.a, c.c); ok(P.ans[0] === w && w === cells(c.a, c.op === '+' ? c.b + c.c : c.b - c.c) && P.why.includes('＝' + w), `${tag}: ${P.ans[0]} vs ${w}`); ok([c.a, c.b, c.c].every(x => P.q.includes(String(x))), tag + ' text matches calc'); }
  else if (c.f === 'same') { const w = ev(c.e), hit = P.opts.map((o, j) => ev(o) === w ? j : -1).filter(j => j >= 0); ok(hit.length === 1 && hit[0] === P.ans && P.q.includes(c.e) && P.why.includes('＝' + w), `${tag}: only option ${P.ans} = ${w}`); }
  else ok(false, tag + ' unknown calc ' + c.f);
});

console.log(`anim-J: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
