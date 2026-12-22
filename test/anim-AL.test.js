// anim-AL.test.js — 🎬 AL 雞兔問題：0～8 隻兔全部列一遍，只有 3 兔 5 雞是 22 隻腳；圖上的腳一隻一隻數，換的途中也跟右邊的數字一樣；練習全部列舉（node test/anim-AL.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AL.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AL:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t);
// 列舉：n 個裡有 r 個是「多的那種」，一個一個把腳（輪子、錢）加起來
const all = ({ n, sum, lo, hi }) => { const o = []; for (let r = 0; r <= n; r++) { let s = 0; for (let i = 0; i < n; i++) s += i < r ? hi : lo; if (s === sum) o.push(r); } return o; };
const feet = r => { let s = 0; for (let i = 0; i < 8; i++) s += i < r ? 4 : 2; return s; };
ok(all({ n: 8, sum: 22, lo: 2, hi: 4 }).join() === '3' && k.r === 3 && k.h === 5 && k.n === 8 && k.feet === 22, 'only 3 rabbits and 5 chickens');
ok([0, 1, 2, 3, 6, 8].map(feet).join() === '16,18,20,22,28,32', 'feet when swapping');

// 圖：腳是寬 5 的線（橘＝雞、紫＝兔）；下面那排圓點＝現在幾隻腳
const mid = (i, p) => { const a = A.stateAt(S, i - 1), b = A.stateAt(S, i), v = {}; Object.keys(b).forEach(x => { v[x] = x === 'k' ? a[x] + (b[x] - a[x]) * p : b[x]; }); return v; };
const draw = v => S.draw(typeof v === 'number' ? A.stateAt(S, v) : v, A.h);
const legs = (s, c) => [...s.matchAll(/<path d="M[\d. ]+V[\d.]+h6" fill="none" stroke="([^"]*)" stroke-width="5"/g)].filter(m => m[1] === c).length;
const dots = (s, c) => [...s.matchAll(/<circle cx="[\d.]+" cy="290" r="7" fill="([^"]*)"/g)].filter(m => m[1] === c).length;
[[1, 0], [2, 0], [3, 1], [4, 3], [5, 3], [6, 6], [7, 8], [8, 3], [9, 3]].forEach(([i, r]) => {
  const s = draw(i), a = legs(s, C.pri), b = legs(s, C.pur), f = feet(r);
  ok(a === (8 - r) * 2 && b === r * 4 && a + b === f, `step ${i + 1}: legs ${a} + ${b}`);
  ok(dots(s, C.ok) === Math.min(f, 22) && dots(s, C.no) === Math.max(0, f - 22) && dots(s, C.paper) === Math.max(0, 22 - f), `step ${i + 1}: foot row`);
  ok(s.includes(`>雞 ${8 - r} 隻<`) && s.includes(`>兔 ${r} 隻<`) && s.includes(`>${f} 隻腳<`), `step ${i + 1}: labels`);
});
// 一隻一隻換：每次只多（少）2 隻腳，中間停住的每一刻，畫的腳＝右邊寫的數字
[[4, 1, 3], [6, 3, 6], [7, 6, 8], [8, 8, 3]].forEach(([i, a, b]) => { for (let q = 0; q <= Math.abs(b - a); q++) { const r = a + Math.sign(b - a) * q, s = draw(mid(i, q / Math.abs(b - a))); ok(legs(s, C.pri) + legs(s, C.pur) === feet(r) && s.includes(`>${feet(r)} 隻腳<`), `step ${i + 1}: ${r} rabbits`); } });
ok(dots(draw(0), C.ok) === 22 && legs(draw(0), C.pri) === 0, 'step 1: 22 feet, animals still hidden');

ok(t[1].includes(`8×2＝${feet(0)} `) && t[2].includes('22－16＝6') && t[3].includes('4－2＝2') && t[4].includes(`${feet(2)} 隻腳`) && t[4].includes(`${feet(3)} 隻腳`) && t[5].includes('6÷2＝3') && t[5].includes('8－3＝5') && t[6].includes(`${feet(6)} 隻`) && t[7].includes(`8×4＝${feet(8)} `) && t[7].includes('32－22＝10') && t[8].includes('10÷2＝5') && t[8].includes('兔有 3 隻'), 'step text');

const [P1, P2, P3] = S.prac, sol = S.prac.map(P => all(P.calc));
ok(sol.map(String).join('|') === '5|4|7', 'every practice has exactly one answer: ' + sol.join('|'));
ok(P1.ans[0] === 5 && P1.q.includes('12 輛') && P1.q.includes('29 個') && P1.why.includes('寫 7 '), 'prac 1: 5'); ok(P2.ans.join() === '6,4' && P2.q.includes('10 隻') && P2.q.includes('28 隻腳') && P2.fields[0].lab === '雞', 'prac 2: 6, 4');
ok(P3.opts[P3.ans] === '7 枚' && P3.opts.filter(o => o === '7 枚').length === 1 && P3.opts.includes(15 - 7 + ' 枚') && P3.opts.includes(110 / 10 + ' 枚') && P3.q.includes('15 枚') && P3.q.includes('110 元') && P3.opts.every(o => P3.why.includes(o) || o === '7 枚'), 'prac 3: 7');
console.log(`anim-AL: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
