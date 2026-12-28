// anim-BH.test.js — 🎬 BH 比例式：從圖上的長方形量出寬、高、面積；三角形用頂點算面積；x 用一個一個試（node 測試/anim-BH.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BH.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BH:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), near = (a, b, e = 0.05) => Math.abs(a - b) < e, has = (s, ...x) => x.every(y => s.includes(y));
// 比一樣：約成最簡再比；找 x：1～200 一個一個試
const gcd = (a, b) => b ? gcd(b, a % b) : a, simp = (a, b) => a / gcd(a, b) + ':' + b / gcd(a, b), same = r => simp(r[0], r[1]) === simp(r[2], r[3]);
const solve = r => { const o = []; for (let x = 1; x <= 200; x++) if (same(r.map(q => q === 'x' ? x : q))) o.push(x); return o; };
const add = (a, b) => { let s = 0; for (let i = 0; i < a; i++) s += b; return s; };   // a 個 b 加起來

ok(same(k.r1) && same(k.r2) && !same([4, 7, 12, k.wr]) && k.wr === 15 && solve([4, 7, 12, 'x']).join() === '21', '兩個比例式成立、15 不成立、x 只有 21');
ok(add(2, 12) === 24 && add(8, 3) === 24 && add(4, 15) === 60 && add(7, 12) === 84 && add(4, 21) === 84, '乘積');
ok(has(t[0], '2：3＝8：12', '2 和 12', '3 和 8') && has(t[1], '2＋8', '3＋12') && has(t[5], '2×12＝24', '8×3＝24') && has(t[7], '4：7＝12：x', '4×15＝60', '7×12＝84') && has(t[8], '7×12＝84', 'x＝21'), '旁白');

// 圖上的多邊形 → 格子坐標（左下角是 0）
const polys = (s, f, u) => [...s.matchAll(/<path d="(M[^"]*Z)" fill="([^"]*)"/g)].filter(m => m[2] === f).map(m => [...m[1].matchAll(/([\d.-]+) ([\d.-]+)/g)].map(q => [(+q[1] - k.bx) / u, (k.by - q[2]) / u]));
const area = p => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
const box = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]; };
const eq = (a, b) => a.every((v, i) => near(v, b[i], 0.02)), sum = a => a.reduce((n, p) => n + area(p), 0);
{ const g = polys(draw(3), C.okL, k.u).map(box); ok(g.length === 2 && g.some(b => eq(b, [0, 0, 2, 3])) && g.some(b => eq(b, [2, 3, 8, 12])), '第 3 步：左下 2×3、右上 8×12'); }
{ const half = p => p.length === 3 && near(area(p), 75, 0.5), s = draw(4), up = polys(s, C.priL, k.u), lo = polys(s, C.blueL, k.u).filter(p => !half(p)), turn = polys(s, C.blueL, k.u).find(half);
  ok(up.length === 3 && near(sum(up), 75, 0.3), '橘色三塊拼成大長方形的一半 ' + sum(up)); ok(lo.length === 3 && near(sum(lo), 75, 0.3), '藍色三塊也是一半 ' + sum(lo));
  ok(turn && [[10, 15], [0, 15], [0, 0]].every(q => turn.some(z => near(z[0], q[0]) && near(z[1], q[1]))), '藍的轉半圈，頂點剛好落在橘的頂點'); }
{ const s = draw(5), sz = f => polys(s, f, k.u * 0.72).filter(p => p.length === 3).map(area).sort((a, b) => a - b), a = sz(C.priL), b = sz(C.blueL); ok(a.length === 2 && near(a[0], 3) && near(a[1], 48, 0.1) && a.every((x, i) => near(x, b[i])), '兩邊拿走的一樣大：' + a + '｜' + b); }
{ const s = draw(6), a = polys(s, C.priL, k.u).map(box), b = polys(s, C.blueL, k.u).map(box); ok(a.length === 1 && b.length === 1 && eq(a[0], [0, 3, 2, 12]) && eq(b[0], [2, 0, 8, 3]) && near(a[0][2] * a[0][3], b[0][2] * b[0][3], 0.3), '剩下 2×12 和 8×3，圖上也一樣大'); }
const rect = (s, f) => { const m = [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="([^"]*)"/g)].find(m => m[5] === f); return [m[3] / k.u2, m[4] / k.u2]; };
{ const a = rect(draw(8), C.priL), b = rect(draw(8), C.blueL); ok(eq(a, [4, 15]) && eq(b, [12, 7]), '第 8 步：4×15 和 12×7 ' + a + '｜' + b); ok(eq(rect(draw(9), C.priL), [4, 21]) && eq(rect(draw(9), C.blueL), [12, 7]), '第 9 步：4×21 和 12×7'); }
// 兩段折線：15 的時候方向不同（折一下），21 的時候一直線
const bend = (s, c) => { const l = [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="6"/g)].filter(m => m[5] === c).map(m => (m[2] - m[4]) / (m[3] - m[1])); return l.length === 2 ? Math.abs(l[0] - l[1]) : -1; };
ok(bend(draw(8), C.no) > 0.4 && bend(draw(9), C.ok) >= 0 && bend(draw(9), C.ok) < 0.01, '15 會折、21 是直的');

// 每一步停下來時，圖上的算式、結論和標籤要一字不差（跟旁白對過）
[
  '2|：|3|＝|8|：|12|外項 2、12|內項 3、8',
  '2|：|3|＝|8|：|12|2|8|3|12|寬 2＋8|高 3＋12',
  '2|：|3|＝|8|：|12|2|8|3|12|往右 2、往上 3|往右 8、往上 12|方向一樣',
  '2|8|3|12|轉半圈|一樣大',
  '2|8|3|12|＝|＝|拿走的一樣大',
  '2|8|3|12|剩下的|2×12＝24|8×3＝24|一樣大',
  '2|8|3|12|2|：|3|＝|8|：|12|2×12|＝|3×8|外項相乘|＝內項相乘',
  '4|12|7|15|4|：|7|＝|12|：|15|4×15＝60|7×12＝84|不一樣，錯了',
  '4|12|7|21|4|：|7|＝|12|：|x|4x＝7×12＝84|x＝84÷4|x＝21'
].forEach((want, i) => { const got = [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|'); ok(got === want, `第 ${i + 1} 步圖上的字：${got}`); });

const [P, Q, R] = S.prac;
ok(solve(P.calc.r).join() === P.opts[P.ans] && P.opts.filter(o => same(P.calc.r.map(q => Math.round((q === 'x' ? +o : q) * 10)))).length === 1, '練習 1');
ok(5 + (12 - 3) === 14 && 3 * 12 * 10 / 5 === 72 && add(5, 12) === 60 && ['14', '7.2', '60'].every(o => P.opts.includes(o) && P.why.includes(o)), '練習 1 的錯法');
{ const g = Q.opts.filter(o => same(Q.calc.r.concat(o.split('：').map(Number)))); ok(g.length === 1 && g[0] === Q.opts[Q.ans] && Q.opts.every(o => Q.why.includes(o)) && add(6, 15) === 90 && add(9, 10) === 90, '練習 2 ' + g); }
ok(solve(R.calc.r).join() === String(R.ans[0]) && 6 + (10 - 4) === 12 && R.ans[0] !== 12 && has(R.q, 'x：6＝10：4'), '練習 3');
console.log(`anim-BH: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
