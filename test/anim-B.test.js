// anim-B.test.js — 🎬 B 拼大找公倍、切小找公因：動畫標的數字＋練習答案，用暴力法重算（node test/anim-B.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'B.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-B:', m); } };
const cms = (a, b, n) => { const o = []; for (let i = 1; o.length < n; i++) if (i % a === 0 && i % b === 0) o.push(i); return o; };
const gcf = (a, b) => { let g = 1; for (let i = 1; i <= Math.min(a, b); i++) if (a % i === 0 && b % i === 0) g = i; return g; };
const txt = S.steps.map(s => s.t).join('\n');
const st = i => Object.assign({}, S.v0, ...S.steps.slice(0, i + 1).map(s => s.v));

// 動畫：26×13 拼正方形、60×40 剪正方形、22 和 33 的公倍數
const k = S.key;
ok(k.tile.join() === '26,13' && k.paper.join() === '60,40' && k.a === 22 && k.b === 33, 'key = 26×13、60×40、22 和 33');
ok(cms(26, 13, 1)[0] === k.side && k.side === 26, 'LCM(26,13) = 26 by brute force');
ok(gcf(60, 40) === k.sq && k.sq === 20, 'GCF(60,40) = 20 by brute force');
ok(cms(22, 33, 3).join() === k.cm.join() && k.cm.join() === '66,132,198', 'common multiples of 22,33 = 66,132,198');
ok(k.side / 13 === 2 && k.side / 26 === 1, '26×26 = two 26×13 boards');
ok(k.cuts === (60 / 20 - 1) + (40 / 20 - 1) && k.pieces === (60 / 20) * (40 / 20) && st(S.steps.length - 1).cut === k.cuts, 'cuts 3 → 6 pieces of 20×20');
// 數線上的倍數：ka、kb 跑到 198
ok(st(5).ka * 22 === 198 && st(5).kb * 33 === 198, 'multiples rows end at 198');
['26×13', '26×26', '60×40', '20×20', '66、132、198', '拼成大的找公倍，切成小的找公因'].forEach(s => ok(txt.includes(s), 'step text has ' + s));

// 練習：每題暴力法
const USED = ['26,13', '13,26', '60,40', '40,60', '22,33', '33,22'];
S.prac.forEach((P, i) => {
  const c = P.calc, want = c.f === 'lcm' ? [cms(c.a, c.b, 1)[0]] : c.f === 'gcd' ? [gcf(c.a, c.b)] : c.f === 'cm' ? cms(c.a, c.b, c.n) : null;
  ok(want && P.ans.join() === want.join(), `prac ${i + 1}: ${P.ans} vs ${want}`);
  ok(USED.indexOf(c.a + ',' + c.b) < 0, `prac ${i + 1} numbers differ from the animation`);
  ok(P.q.includes(String(c.a)) && P.q.includes(String(c.b)) && P.ans.every(x => P.why.includes(String(x))), `prac ${i + 1} text matches calc`);
});

console.log(`anim-B: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
