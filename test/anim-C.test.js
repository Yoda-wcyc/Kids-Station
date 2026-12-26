// anim-C.test.js — 🎬 C 噴泉何時再一起噴：動畫標的數字＋練習答案，用暴力法重算（node test/anim-C.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'C.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-C:', m); } };
// 一分鐘一分鐘往後數，直到兩邊同時到
const next = (a, b) => { let t = 1; while (t % a || t % b) t++; return t; };
const clock = (h, m, add) => { const t = h * 60 + m + add; return [Math.floor(t / 60), t % 60]; };
const fmt = ([h, m]) => h + ':' + String(m).padStart(2, '0');
const txt = S.steps.map(s => s.t).join('\n');

// 動畫：每 20 分、每 30 分，2:45 一起噴
const k = S.key, gap = next(20, 30);
ok(k.a === 20 && k.b === 30 && k.start === '2:45', 'key = 每 20 分、每 30 分，2:45 起');
ok(gap === 60 && k.lcm === gap && k.meet === fmt(clock(2, 45, gap)) && k.meet === '3:45', 'meet after 60 min at 3:45 by brute force');
const dep = p => { const o = []; for (let t = 0; t <= gap; t += p) o.push(t); return o; };
ok(k.A.join() === dep(20).join() && k.B.join() === dep(30).join(), 'spray time lists');
ok(k.A.filter(t => t > 0 && t < gap && k.B.includes(t)).length === 0, 'no earlier common time');
['2:45', '3:05', '3:15', '3:25', '3:45'].forEach(s => ok(txt.includes(s), 'step text has ' + s));
ok([20, 40, 60].map(t => fmt(clock(2, 45, t))).join() === '3:05,3:25,3:45' && fmt(clock(2, 45, 30)) === '3:15', 'step times are 2:45 + multiples');
ok(txt.includes('20×3') && 20 * 3 === 60 && txt.includes('30×2') && 30 * 2 === 60 && txt.includes('公倍數'), 'step text: 20×3、30×2、公倍數');
const last = Object.assign({}, S.v0, ...S.steps.map(s => s.v));
ok(last.t === gap, 'time cursor ends at 60');

// 練習：每題暴力法
S.prac.forEach((P, i) => {
  const c = P.calc, want = clock(c.h, c.m, next(c.a, c.b));
  ok(c.f === 'bus' && P.ans.join() === want.join(), `prac ${i + 1}: ${P.ans} vs ${want}`);
  ok(!(c.a === k.a && c.b === k.b) && fmt([c.h, c.m]) !== k.start, `prac ${i + 1} numbers differ from the animation`);
  ok(P.q.includes(String(c.a)) && P.q.includes(String(c.b)) && P.q.includes(fmt([c.h, c.m])) && P.why.includes(fmt(want)), `prac ${i + 1} text matches calc`);
});

console.log(`anim-C: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
