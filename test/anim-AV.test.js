// anim-AV.test.js — 🎬 AV 標準分解式：從圖上積木的位置數出每一疊幾塊、箱子裡的積木乘起來是多少；公因數、公倍數用一個一個試重算（node 測試/anim-AV.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AV.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AV:', m); } };
const k = S.key, g0 = S.geo, C = A.h.C, t = S.steps.map(s => s.t), at = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
const gcd = (a, b) => { let g = 1; for (let d = 1; d <= a && d <= b; d++) if (a % d === 0 && b % d === 0) g = d; return g; }, lcm = (a, b) => { let m = a; while (m % b) m += a; return m; };
const split = n => { const o = []; for (let d = 2; n > 1; d++) while (n % d === 0) { o.push(d); n /= d; } return o; };
const evalF = s => s.split('×').reduce((n, x) => { const m = /^(\d+)(?:\^\{(\d+)\})?$/.exec(x); let v = 1; for (let i = 0; i < +(m[2] || 1); i++) v *= +m[1]; return n * v; }, 1);
// 圖上實心的積木 → { x, y, 底色, 數字（被蓋住就沒有） }
const blocks = s => { const tx = [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" font-size="44"[^>]*>(\d)<\/text>/g)].map(m => [+m[1], +m[2], +m[3]]);
  return [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="60" rx="7" fill="([^"]*)" stroke="([^"]*)" stroke-width="3"\/>/g)].map(m => { const x = +m[1], y = +m[2], w = +m[3], q = tx.filter(a => Math.abs(a[0] - x - w / 2) < 2 && a[1] > y && a[1] < y + 60); return { x: x - 1, y: y - 1, c: m[4], n: q.length ? q[0][2] : 0, dup: q.length }; }); };
const seen = B => B.filter((b, i) => b.n && !B.slice(0, i).some(q => q.x === b.x && q.y === b.y)), prod = B => seen(B).reduce((n, b) => n * b.n, 1), box = B => B.filter(b => b.x >= g0.xb - 1 && b.x < g0.x[1] - 20), up = B => B.filter(b => !box(B).includes(b)), L = B => B.filter(b => b.x < 320), R = B => B.filter(b => b.x > 320), cnt = (B, p) => seen(B).filter(b => b.n === p).length;
const [a, b] = k.n, g = gcd(a, b), m = lcm(a, b);
ok(g === 60 && m === 1800 && k.gcd === g && k.lcm === m, `gcd ${g}, lcm ${m}`);
k.n.forEach((n, i) => ok(split(n).join() === k.p.flatMap((p, j) => Array(k.e[i][j]).fill(p)).join(), 'factors of ' + n));

[0, 1, 2].forEach(i => { const B = blocks(at(i)); ok(B.length === 11 && prod(L(B)) === a && prod(R(B)) === b, `step ${i + 1}: left × = ${prod(L(B))}, right × = ${prod(R(B))}`); });
{ const B = blocks(at(1)); [L(B), R(B)].forEach((Q, i) => k.p.forEach((p, j) => { const T = Q.filter(q => q.n === p).sort((x, y) => y.y - x.y); ok(T.length === split(k.n[i]).filter(x => x === p).length && T.every((q, h) => q.x === T[0].x && q.y === g0.y0 - (h + 1) * g0.bh), `tower of ${p} in ${k.n[i]}`); })); }
ok(cnt(L(blocks(at(2))), 2) === 3 && cnt(R(blocks(at(2))), 2) === 2 && has(t[2], '3 個 2', '2 個 2'), 'step 3: 3 and 2');
// 最大公因數：箱子裡每塊都是兩邊各一塊疊起來（綠色）
{ const B = blocks(at(3)), Q = box(B); ok(Q.length === 4 && seen(Q).length === 2 && Q.every(q => q.c === C.ok) && cnt(Q, 2) === 2 && prod(L(up(B))) * 4 === a && prod(R(up(B))) * 4 === b, 'step 4: two 2s from each side'); }
{ const B = blocks(at(4)), Q = box(B); ok(prod(Q) === g && Q.length === 2 * seen(Q).length && Q.every(q => q.c === C.ok) && prod(L(up(B))) === a / g && prod(R(up(B))) === b / g && gcd(a / g, b / g) === 1, 'step 5: box = ' + prod(Q) + ', nothing left in common'); }
// 最小公倍數：全部進箱子，疊到的只算一次
{ const Q = box(blocks(at(5))); ok(cnt(Q, 2) === 3 && evalF('2^{2}') % 8 !== 0, 'step 6: three 2s'); }
{ const B = blocks(at(6)), Q = box(B); ok(prod(Q) === m && Q.length === 11 && !up(B).length && prod(Q) % a === 0 && prod(Q) % b === 0, 'step 7: box = ' + prod(Q)); }
// 錯法
{ const Q = box(blocks(at(7))), w = prod(Q); ok(w === evalF('2^{3}×3×5') && w === 120 && w !== g && a % w === 0 && b % w !== 0 && Q.filter(q => q.c === C.no).length === 1 && has(at(7), '180÷120 除不盡', '沒有'), 'step 8: ' + w + ' does not divide 180'); }
// 檢查：11 塊剛好分成 60 和 1800
{ const B = blocks(at(8)); ok(B.length === 11 && seen(B).length === 11 && prod(L(B)) === m && prod(R(B)) === g && g * m === a * b, 'step 9: ' + prod(L(B)) + ' and ' + prod(R(B)));
  ok(has(at(8).replace(/<[^>]*>/g, ''), `${g}×${m}＝${a}×${b}＝${a * b}`), 'step 9 formula'); }
// 途中（第 9 步開頭舊的收掉、重新疊回來，那時可以少）：積木不會憑空多出來、同一塊不會有兩個數字
for (let i = 3; i < 9; i++) for (let q = 1; q < 10; q++) { const p = A.stateAt(S, i - 1), n = A.stateAt(S, i), v = {}; Object.keys(n).forEach(x => { v[x] = p[x] + (n[x] - p[x]) * q / 10; }); const B = blocks(S.draw(v, A.h)); ok((i === 8 && q < 4 ? B.length <= 11 : B.length === 11) && B.every(x => x.dup < 2), `step ${i + 1} at ${q * 10}%`); }
ok(evalF('2^{2}×3×5') === g && has(t[4], '2^{2}×3×5＝60') && evalF('2^{3}×3^{2}×5^{2}') === m && has(t[6], '2^{3}×3^{2}×5^{2}＝1800') && has(t[8], '60×1800＝600×180'), 'step text');

// 每一步停下來時，圖上的字要一模一樣（次方拆成一格一格，用 | 隔開；積木上的數字前面驗過，不算）；錯一個數字就失敗
['600|乘起來＝600|180|乘起來＝180',
  '600|2|3|×|3|×|5|2|180|2|2|×|3|2|×|5|疊幾塊，指數就是幾',
  '600|2|3|×|3|×|5|2|3 個 2|180|2|2|×|3|2|×|5|2 個 2',
  '600|180|公因數取小：2|2',
  '600|180|最大公因數＝2|2|×3×5＝60',
  '600|180|公倍數取大：2|3',
  '600|180|最小公倍數＝2|3|×3|2|×5|2|＝1800',
  '600|180|？|2|3|×3×5＝120|沒有第 3 個 2|180÷120 除不盡，不是公因數',
  '高的|矮的|最小公倍數 1800|最大公因數 60|60×1800＝600×180＝108000'].forEach((want, i) => { const got = [...at(i).replace(/(<rect [^>]*height="60" rx="7"[^>]*>)<text[^>]*>\d<\/text>/g, '$1').matchAll(/<text[^>]*>([^<]+)</g)].map(m => m[1]).join('|'); ok(got === want, `圖上的字 step ${i + 1}: ${got}`); });
ok(S.steps.length === 9, 'steps');

// 練習
const num = o => Object.keys(o).reduce((n, p) => { for (let i = 0; i < o[p]; i++) n *= +p; return n; }, 1), [P, Q, W] = S.prac;
{ const x = num(P.calc.a), y = num(P.calc.b), all = [gcd(x, y), 16 * 3, lcm(x, y), x]; ok(+P.opts[P.ans] === all[0] && all[0] === 12 && all.map(String).sort().join() === P.opts.slice().sort().join() && new Set(all).size === 4 && P.q.startsWith('2^{2}×3^{3} 和 2^{4}×3×7') && evalF('2^{2}×3^{3}') === x && evalF('2^{4}×3×7') === y && all.slice(1).every(w => P.why.includes(w + ' 是')), 'prac 1: ' + all); }
{ const x = num(Q.calc.a), y = num(Q.calc.b), v = Q.opts.map(evalF); ok(v[Q.ans] === lcm(x, y) && v.filter(w => w === v[Q.ans]).length === 1 && v[1] === gcd(x, y) && v[2] % y !== 0 && v[3] === x * y && Q.q.startsWith('2^{3}×3 和 2×3^{2}×5'), 'prac 2: ' + v); }
{ const c = W.calc, hit = []; for (let n = 1; n <= c.l; n++) if (gcd(c.a, n) === c.g && lcm(c.a, n) === c.l) hit.push(n); ok(hit.join() === '28' && W.ans[0] === 28 && c.l / c.a === 7 && has(W.why, '4×84÷12＝28', '寫 7 ') && has(W.q, '最大公因數是 4', '最小公倍數是 84', '一個數是 12'), 'prac 3: ' + hit); }
{ const v = [W.calc.g, W.calc.l, W.calc.a], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(W.ans[0]), '練習 3：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-AV: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
