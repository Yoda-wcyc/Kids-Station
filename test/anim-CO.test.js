// anim-CO.test.js — 🎬 CO 等差級數：柱子的高從圖上量、一步一步加出數列、總和一項一項加；轉半圈後每根剛好補到一樣高、途中沒有變形、沒有跑出框（node 測試/anim-CO.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CO.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CO:', m); } };
const { M, E, F } = S.key, C = A.h.C, t = S.steps.map(s => s.t), at = (i, o) => S.draw(Object.assign(A.stateAt(S, i), o), A.h), near = (a, b, e = 0.25) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const walk = (a, d, n) => { const r = [a]; while (r.length < n) r.push(r[r.length - 1] + d); return r; }, add = r => r.reduce((x, y) => x + y, 0), dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const polys = (s, f) => [...s.matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].filter(m => m[2] === f).map(m => m[1].split('L').map(x => x.trim().split(' ').map(Number)));
const span = p => ({ x0: Math.min(...p.map(q => q[0])), x1: Math.max(...p.map(q => q[0])), top: Math.min(...p.map(q => q[1])), bot: Math.max(...p.map(q => q[1])) });

// 數列：從首項一步一步加
const s1 = walk(3, 4, 11), s2 = walk(5, 3, 8), s3 = walk(20, -3, 6);
ok(M.s.join() === s1.slice(0, 10).join() && E.s.join() === s2.join() && F.s.join() === s3.join(), '三個數列');
ok(s1[9] === 39 && s1[10] === 43 && has(t[2], '3＋4×9＝39', '43', '第 11 項'), '第 10 項 39；乘 10 跑到第 11 項 43');
ok(add(M.s) === 210 && 42 * 10 / 2 === add(M.s) && 420 !== add(M.s) && has(t[6], '42×10＝420', '420÷2＝210'), '總和 210（一項一項加）');
ok(s2[7] === 26 && add(s2) === 124 && has(t[8], '5＋3×7＝26', '(5＋26)×8÷2＝124', '8 項') && s3[5] === 5 && has(t[9], '20＋(−3)×5＝5'), '第 9、10 步的數字');
ok(has(t[3], '一項一項加起來，叫等差級數', '首項 3', '末項 39'), '標題的「等差級數」有解釋');
// 圖：10 個格子、9 個箭頭（弧），第 3 步多一個紅色的
{ const q = (s, c) => (s.match(new RegExp(`<path d="M[\\d.]+ [\\d.]+Q[^>]*stroke="${c.replace(/[()]/g, '\\$&')}"`, 'g')) || []).length; ok(q(at(0), C.pri) === 3 && q(at(1), C.pri) === 9 && q(at(2), C.pri) === 9 && q(at(2), C.no) === 1, '箭頭 3、9、9＋1 個'); }
// 柱子高從圖上量
const colsOK = (s, g, seq) => { const b = polys(s, C.blueL).map(span); return b.length === seq.length && b.every((x, i) => near((x.bot - x.top) / g.u, seq[i], 0.05) && near(x.x1 - x.x0, g.w)); };
ok(colsOK(at(3), M, M.s) && colsOK(at(4), M, M.s), '藍色柱子的高＝數列');
// 轉半圈後：同一根上藍＋橘剛好接起來，每根一樣高
const fit = (s, g, tall, n) => { const b = polys(s, C.blueL).map(span), o = polys(s, C.priL).map(span).sort((x, y) => x.x0 - y.x0); return o.length === n && b.every((x, i) => near(x.x0, o[i].x0) && near(x.x1, o[i].x1) && near(o[i].bot, x.top) && near((x.bot - o[i].top) / g.u, tall, 0.05)); };
ok(fit(at(4), M, 42, 10) && M.s.every((a, i) => a + M.s[9 - i] === 42) && has(t[5], '3＋39＝42', '7＋35＝42'), '10 根都補到 42');
ok(fit(at(8), E, 31, 8), '第 9 步 8 根都補到 31');
// 途中：真的在轉（每根的寬：高不變）、不出框
[[4, M], [8, E]].forEach(([i, g]) => { let turned = 0, inside = true, rigid = true;
  for (let x = 0; x <= 1.0001; x += 0.05) { const o = polys(at(i, { p: i + x }), C.priL); if (!o.length) continue; const n = o.length, z = o.map(p => dist(p[0], p[1]) / g.w);
    rigid = rigid && o.every((p, j) => near(dist(p[1], p[2]) / z[j], g.s[j] * g.u, 1.5)) && Math.max(...z) - Math.min(...z) < 0.01;
    inside = inside && o.flat().every(p => p[0] >= 0 && p[0] <= 640 && p[1] >= 0 && p[1] <= S.H); const a = Math.atan2(o[0][1][1] - o[0][0][1], o[0][1][0] - o[0][0][0]); if (Math.abs(Math.sin(a)) > 0.3) turned++; }
  ok(turned >= 3 && inside && rigid, `第 ${i + 1} 步轉的途中：${turned} 個斜的畫面、框內 ${inside}、沒變形 ${rigid}`); });
// 第 10 步：每一根比前一根矮 3
{ const r = [...at(9).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="62" height="([\d.]+)" rx="0" fill="([^"]*)"/g)], b = r.filter(m => m[2] === C.blueL).map(m => m[1] / F.u); ok(b.join() === s3.join() && r.filter(m => m[2] === 'none').every(m => m[1] / F.u === 3), '第 10 步柱子'); }

// 每一步停下來時圖上的字，一個字都不能錯
{ const WANT = [
  '3|7|11|15|＋4|＋4|＋4|……|公差 4',
  '3|7|11|15|1|2|3|4|5|6|7|8|9|第 1 項|第 10 項|走 9 步',
  '3|7|11|15|19|23|27|31|35|39|1|2|3|4|5|6|7|8|9|第 1 項|第 10 項＝|3|＋4×9|＝39|10|43|第 11 項|✗ 第 10 項＝3＋4×10',
  '3|7|11|15|19|23|27|31|35|39|首項 3|末項 39|3＋7＋……＋39|＝？',
  '3|7|11|15|19|23|27|31|35|39|剛好補滿',
  '3|7|11|15|19|23|27|31|35|39|39|35|31|27|23|19|15|11|7|3|每根都是 42|42',
  '42|10 根|兩份：42×10＝420|第 2 份|第 1 份|一份：420÷2＝210',
  '10 根|第 1 份|✗ 總和＝420|總和＝(首項＋末項)×項數÷2',
  '5|8|11|14|17|20|23|26|末項＝|5|＋3×7|＝26|(5＋26)×8÷2|＝124|31',
  '20|−3|17|−3|14|−3|11|−3|8|−3|5|走 5 步，每步 −3|20|＋(−3)×5|＝5'];
  ok(WANT.length === S.steps.length, '步數'); WANT.forEach((w, i) => { const g = [...S.draw(A.stateAt(S, i), A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); }); }

// 動到一半（p＝第幾步演到哪）圖上的字，停格看不到的也要驗
[[5.2, '3|7|11|15|19|23|27|31|35|39|39|3|＋|39|＝42'],
  [5.4, '3|7|11|15|19|23|27|31|35|39|39|35|7|＋|35|＝42'],
  [8.08, '5|首項 5，公差 3'],
  [8.25, '5|8|11|14|17|20|＋3|＋3|＋3|＋3|＋3|走 7 步'],
  [8.35, '5|8|11|14|17|20|23|26|＋3|＋3|＋3|＋3|＋3|＋3|＋3|末項＝|5|＋3×7|＝26'],
  [8.7, '末項＝|5|＋3×7|＝26'],
  [9.5, '20|−3|17|−3|14|公差 −3']].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join('|'); ok(g === w, `p＝${p} 圖上的字：${g}`); });

// 練習：一步一步走、一項一項加
const [P, Q, R] = S.prac, one = (p, x, wrong) => { ok(+p.opts[p.ans] === x && p.opts.filter(o => +o === x).length === 1, '答案 ' + x); ok(wrong.length === 3 && wrong.every(w => w !== x && p.opts.includes(String(w)) && p.why.includes(w + ' 是')), '錯選項 ' + wrong); };
{ const { a, d, n } = P.calc, r = walk(a, d, n + 1); ok(has(P.q, `首項 ${a}`, `公差 ${d}`, `第 ${n} 項`)); one(P, r[n - 1], [r[n], r[n - 1] - a, a * n]); }
{ const { a, d, last } = Q.calc, r = [a]; while (r[r.length - 1] < last) r.push(r[r.length - 1] + d); ok(r[r.length - 1] === last && r.length === 11 && Q.q.startsWith(r.slice(0, 3).join('＋')) && has(Q.why, '11 項')); one(Q, add(r), [2 * add(r), (a + last) * (r.length - 1) / 2, a + last]); }
{ const { a, d, n } = R.calc, r = walk(a, d, n + 1); ok(R.ans[0] === r[n - 1] && r[n - 1] === 15 && ![n - d, n + d, -n * d].includes(r[n - 1]) && has(R.q, `首項 ${a}`, '公差 −4', `第 ${n} 項`) && has(R.why, `寫 ${r[n]} 是`, `寫 ${walk(a, -d, n)[n - 1]} 是`), '第 3 題'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CO: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
