// anim-CP.test.js — 🎬 CP 等比數列：紙的層數從圖上數、柱子高從圖上量；數列用分數一次一次乘出來；錯法照著真的算一次（node 測試/anim-CP.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CP.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CP:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), at = (i, o) => S.draw(Object.assign(A.stateAt(S, i), o), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 乘：用加的疊出來；公比是分數 [上, 下]
const times = (a, n) => { let r = 0; for (let i = 0; i < Math.abs(n); i++) r += a; return n < 0 ? -r : r; }, geo = (a, [p, q], n) => { const r = [a]; while (r.length < n) r.push(times(r[r.length - 1], p) / q); return r; }, same = (a, b) => a.join() === b.join();
ok(same(k.FOLD, geo(1, [2, 1], 5)) && same(k.MUL, geo(2, [3, 1], 6)) && same(k.NEG, geo(3, [-2, 1], 4)) && same(k.HALF, geo(80, [1, 2], 5)), '四個等比數列');
ok(k.ADD.every((x, i) => x === 2 + times(4, i)) && k.ADD[1] === k.MUL[1] && k.ADD[3] === 14 && k.MUL[3] === 54, '加 4 和乘 3 前兩項一樣，後面差很多');
ok(k.MUL[4] === 162 && k.MUL[5] === 486 && geo(1, [3, 1], 5)[4] === 81 && 3 * 4 !== 81 && has(t[4], '走 4 步', '2×3^{4}＝162') && has(t[5], '486', '3×3×3×3＝81', '不是 3×4'), '第 5 項 162，多乘一次 486');
ok([[2, 6], [6, 18]].every(([a, b]) => times(a, 3) === b) && times(2, 3) === 6 && has(t[3], '6÷2＝3', '18÷6＝3', '[[1/3]]'), '公比 3，反過來 1/3');
{ const [a, b, c] = k.NOT; ok(b * b !== a * c && times(a, 2) === b && c * 2 === b * 3 && has(t[8], '8÷4＝2', '12÷8＝1.5'), '4、8、12：2 和 1.5，不是等比'); }
ok(k.NEG.every((x, i) => (x < 0) === (i % 2 === 1)) && has(t[6], '3、−6、12、−24', '(−2)') && has(t[7], '80、40、20、10、5', '[[1/2]]'), '旁白：負的、一半');

// 圖上的紙：每一疊幾層（同一個左邊界的長條），層和層不重疊
{ const P = [...at(0).matchAll(/<path d="M([\d. L-]+)Z"/g)].map(m => m[1].split('L').map(x => x.trim().split(' ').map(Number))).filter(p => p.length === 4), g = {}; P.forEach(p => { const x = Math.round(Math.min(...p.map(q => q[0]))); (g[x] = g[x] || []).push(Math.round(Math.min(...p.map(q => q[1])))); });
  const n = Object.keys(g).sort((a, b) => a - b).map(x => g[x]); ok(same(n.map(x => x.length), k.FOLD) && n.every(x => new Set(x).size === x.length && Math.max(...x) - Math.min(...x) === 14 * (x.length - 1)), '圖上 1、2、4、8、16 層：' + n.map(x => x.length)); }
// 折的途中：右半邊真的在轉、沒有跑出框
{ let turn = 0, inside = true; for (let f = 0; f <= 1; f += 0.0125) { const p = [...at(0, { p: f }).matchAll(/<path d="M([\d. L-]+)Z"/g)].map(m => m[1].split('L').map(x => x.trim().split(' ').map(Number))); inside = inside && p.flat().every(q => q[0] >= 0 && q[0] <= 640 && q[1] >= 0); if (p.some(q => q.length === 4 && Math.abs(q[0][1] - q[1][1]) > 20)) turn++; } ok(turn > 15 && inside, '折紙途中 ' + turn); }
// 柱子高
const bars = (i, w) => [...at(i).matchAll(new RegExp(`<rect x="([\\d.]+)" y="([\\d.]+)" width="${w}" height="([\\d.]+)" rx="0" fill="([^"]*)" stroke="([^"]*)"`, 'g'))].map(m => ({ y: +m[2], ht: +m[3], f: m[4], b: +m[2] + +m[3] }));
{ const b = bars(2, 44); ok(same(b.map(x => x.ht / k.U.bar), k.ADD.concat(k.MUL.slice(0, 4))) && new Set(b.map(x => x.b)).size === 1, '第 3 步兩組柱子同一個比例'); }
{ const b = bars(6, 60); ok(same(b.map(x => x.ht / k.U.neg), k.NEG.map(Math.abs)) && b.every((x, i) => k.NEG[i] > 0 ? x.b === 150 : x.y === 150), '第 7 步正的在 0 上面、負的在下面'); }
{ const b = bars(7, 64).filter(x => x.f !== 'none'); ok(same(b.map(x => x.ht / k.U.half), k.HALF), '第 8 步'); const y = k.HALF.map(n => +at(7).match(new RegExp(`translate\\([\\d.]+ ([\\d.]+)\\) scale\\(1\\.000\\)"><text[^>]*>${n}<`))[1]); ok(y.every(q => q > b[0].b), '第 8 步的數字都在柱子下面：' + y); }
{ const b = bars(8, 80); ok(same(b.filter(x => x.f !== 'none').map(x => x.ht / k.U.not), k.NOT) && b.some(x => x.f === 'none' && x.ht / k.U.not === times(8, 2)), '第 9 步，虛線是 16'); }

// 每一步停下來時圖上的字，一個字都不能錯
{ const WANT = [
  '1 層|2 層|4 層|8 層|16 層|折 4 次',
  '1 層|2 層|×2|4 層|×2|8 層|×2|16 層|×2|每次 ×2|公比 2',
  '每次加 4|每次乘 3|2|6|＋4|10|＋4|14|＋4|2|6|×3|18|×3|54|×3',
  '2|6|18|×3|×3|6÷2＝3|18÷6＝3|公比＝後面÷前面|✗ 公比＝2÷6＝|1|3',
  '2|6|18|×3|×3|×3|54|×3|162|第 1 項|第 5 項|走 4 步，乘 4 次 3|2×3|4|＝162',
  '2|6|18|×3|×3|×3|54|×3|162|第 1 項|第 5 項|×3|486|第 6 項|✗ 第 5 項＝2×3|5|3|4|＝3×3×3×3＝81|✗ 3|4|＝3×4',
  '0|3|−6|12|−24|每次 ×(−2)|正、負輪流',
  '80|40|20|10|5|每次剩一半|公比 |1|2',
  '×2 是 16|4|8|12|×2|8÷4＝2|×1.5|12÷8＝1.5|不一樣，不是等比'];
  ok(WANT.length === S.steps.length, '步數'); WANT.forEach((w, i) => { const g = [...S.draw(A.stateAt(S, i), A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }

// 動到一半（p＝第幾步演到哪）圖上的字，停格看不到的也要驗
[[0.4, '1 層|2 層|折 2 次'],
  [3.3, '2|6|18|6÷2＝3'],
  [3.6, '2|6|18|6÷2＝3|18÷6＝3'],
  [5.5, '2|6|18|×3|×3|×3|54|×3|162|第 1 項|第 5 項|×3|486|第 6 項|✗ 第 5 項＝2×3|5']].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `p＝${p} 圖上的字：${g}`); });

// 練習
const [P, Q, R] = S.prac, pick = (p, x, wrong) => { ok(p.opts[p.ans] === x && p.opts.filter(o => o === x).length === 1, '答案 ' + x); ok(wrong.length === 3 && wrong.every(w => w !== x && p.opts.includes(w) && p.why.includes(w + ' 是')), '錯選項 ' + wrong); };
{ const { a, r, n } = P.calc, g = geo(a, r, n + 1); ok(has(P.q, `首項 ${a}`, `公比 ${r[0]}`, `第 ${n} 項`)); let ar = a; for (let i = 1; i < n; i++) ar += r[0]; pick(P, String(g[n - 1]), [g[n], a * r[0] * (n - 1), ar].map(String)); }
{ const [a, b, c] = Q.calc.s, f = (x, y) => { const g = (m, n) => n ? g(n, m % n) : m, d = g(Math.abs(x), Math.abs(y)), s = x * y < 0 ? '−' : '', p = Math.abs(x) / d, q = Math.abs(y) / d; return s + (q === 1 ? p : `[[${p}/${q}]]`); }; ok(b * b === a * c && f(b, a) === f(c, b)); pick(Q, f(b, a), [f(a, b), f(-b, a), A.h.n(b - a)]); }
{ const { a, r, n } = R.calc, g = geo(a, r, n + 1); ok(R.ans[0] === g[n - 1] && R.ans[0] !== n * r[1] && R.ans[0] !== a / r[1] && has(R.q, `首項 ${a}`, '[[1/2]]', `第 ${n} 項`) && has(R.why, g.slice(0, n).join('、'), `寫 ${g[n]} 是多乘`, `寫 ${g[n - 2]} 是少乘`), '第 3 題 ' + g); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CP: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
