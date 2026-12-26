// anim-A.test.js — 🎬 A 範圍裡的倍數：動畫標的數字＋練習答案，用暴力法重算（node test/anim-A.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'A.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-A:', m); } };
const mults = (a, lo, hi) => { const o = []; for (let i = lo; i <= hi; i++) if (i % a === 0) o.push(i); return o; };
const txt = S.steps.map(s => s.t).join('\n');

// 動畫：遊湖船 410～600 人、每趟坐滿 21 人
const k = S.key, m = mults(k.per, k.lo, k.hi);
ok(k.per === 21 && k.lo === 410 && k.hi === 600, 'key = 每趟 21 人、410～600 人');
ok(m[0] === k.min && m[m.length - 1] === k.max && k.min === 420 && k.max === 588, 'min/max by brute force: ' + m[0] + ',' + m[m.length - 1]);
ok(k.out[0] === m[0] - k.per && k.out[0] < k.lo && k.out[1] === m[m.length - 1] + k.per && k.out[1] > k.hi, 'neighbours 399／609 fall outside');
[['21×19＝399', 19 * 21 === 399], ['21×20＝420', 20 * 21 === 420], ['21×28＝588', 28 * 21 === 588], ['21×29＝609', 29 * 21 === 609], ['410÷21＝19…11', Math.floor(410 / 21) === 19 && 410 % 21 === 11]]
  .forEach(([s, c]) => ok(c && txt.includes(s), 'step text has correct ' + s));
ok(txt.includes('最少 420') && txt.includes('最多 588') && txt.includes('框'), 'step text: 最少 420、最多 588、框');
// 數線上的點：k 從 378 起每次 +21，第 2、3、11、12 個點＝399、420、588、609
const at = n => 378 + 21 * (n - 1), st = i => Object.assign({}, S.v0, ...S.steps.slice(0, i + 1).map(s => s.v));
ok(at(st(2).k) === 399 && at(st(3).k) === 420 && at(st(4).k) === 588 && at(st(5).k) === 609, 'jump counts land on 399/420/588/609');

// 練習：每題暴力法
S.prac.forEach((P, i) => {
  const c = P.calc, r = mults(c.a, c.lo, c.hi);
  ok(c.f === 'range' && P.ans[0] === r[0] && P.ans[1] === r[r.length - 1], `prac ${i + 1}: ${P.ans} vs ${r[0]},${r[r.length - 1]}`);
  ok(!(c.a === k.per && c.lo === k.lo && c.hi === k.hi), `prac ${i + 1} numbers differ from the animation`);
  ok(c.lo % c.a !== 0 && c.hi % c.a !== 0, `prac ${i + 1}: bounds are not multiples (no edge ambiguity)`);
  ok(P.q.includes(c.lo + '～' + c.hi) && P.q.includes(String(c.a)) && P.why.includes(String(P.ans[0])) && P.why.includes(String(P.ans[1])), `prac ${i + 1} text matches calc`);
});

console.log(`anim-A: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
