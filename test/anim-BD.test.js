// anim-BD.test.js — 🎬 BD 代入消去：從圖上量每一條有幾格（x＝3），確認 3x＋盒子＝14、4x−盒子＝7、少 1 還 1；解用列舉重找（node 測試/anim-BD.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BD.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BD:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 把課本寫法的式子當程式算：val('2x＋3y', x, y)；holds('2x＋y＝8', x, y)＝左右一樣大
const js = s => s.replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d|\))(?=[xy(])/g, '$1*');
const val = (s, x, y) => Function('x', 'y', 'return ' + js(s))(x, y), holds = (e, x, y) => new Set(e.split('＝').map(p => val(p, x, y))).size === 1;
// 文字裡每一條只有數字的等式都要對
const sums = s => s.match(/(?<![xy\d＋−×÷(.)])[\d.＋−×÷()]+(?:＝[\d.＋−×÷()]+)+/g) || [];
t.concat(S.prac.map(p => p.why)).forEach(s => sums(s).forEach(e => ok(holds(e, 0, 0), '算式不對: ' + e)));

const str = a => JSON.stringify(a), find = eqs => { const o = []; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (eqs.every(e => holds(e, x, y))) o.push([x, y]); return o; }, xOf = e => find([e, 'y＝0'])[0][0];
ok(str(find(['y＝2x−1', '3x＋y＝14'])) === str([[k.x, k.y]]) && str(find(['y＝2x−1', '4x−y＝7'])) === str([[k.x, k.y]]), '兩題的解都是 (3, 5)');
['3x＋2x−1＝14', '5x−1＝14', '5x＝15', '4x−(2x−1)＝7', '4x−2x＋1＝7', '2x＝6'].forEach(e => ok(xOf(e) === 3, e));
['4x−2x−1＝7', '2x＝8'].forEach(e => ok(xOf(e) === k.bad[0], '沒加括號 ' + e));
ok(val('2x−1', k.bad[0], 0) === k.bad[1] && val('4x−y', ...k.bad) === 9 && !holds('4x−y＝7', ...k.bad), '沒加括號的 (4, 7) 代回去是 9');

// 圖：每一條的左右兩端換成格數；實心的有填色、虛線的是缺的
const bars = (s, y) => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="36" rx="4" fill="([^"]+)"[^>]*?(stroke-dasharray)?[^>]*?\/>/g)].filter(m => +m[2] === y).map(m => ({ a: (m[1] - 1 - k.x0) / k.u, n: (+m[3] + 2) / k.u, c: m[4] }));
const len = (L, c) => L.filter(b => c ? b.c === c : b.c !== 'none').reduce((n, b) => n + b.n, 0), right = L => Math.max(...L.filter(b => b.c !== 'none').map(b => b.a + b.n));
{ const L = bars(draw(1), k.by); ok(len(L) === 14 && right(L) === 14 && L.filter(b => b.c === 'none').map(b => b.a + ',' + b.n).join() === '14,1' && L.filter(b => b.a >= 9 && b.c !== 'none').reduce((n, b) => n + b.n, 0) === val('2x−1', 3, 0), '第 2 步：3x 加盒子（2x 少 1）一共 14 格 ' + str(L)); }
{ const L = bars(draw(2), k.by); ok(len(L) === 15 && right(L) === 15 && len(L, C.blueL) === 14, '第 3 步：補 1 變 15 格'); }
{ const L = bars(draw(3), k.by), M = bars(draw(3), k.by2); ok(len(L) === 12 && len(M, C.purL) === 5 && M[0].a === 7 && right(M) === 12, '第 4 步：12 格拿走 5 格剩 7 格'); }
{ const M = bars(draw(4), k.by2); ok(len(M) === 5 && right(M) === 12 && M.some(b => b.c === 'none' && b.a === 6 && b.n === 1), '第 5 步：盒子＝2x 少 1'); }
{ const L = bars(draw(5), k.by); ok(len(L) === 7 && len(L, C.priL) === 1 && L.find(b => b.c === C.priL).a === 6 && L.some(b => b.c === 'none' && b.a === 6 && b.n === 6), '第 6 步：拿走 6 格、還 1 格，剩 7 格 ' + str(L)); }
{ const L = bars(draw(6), k.by); ok(len(L) === val('4x−2x−1', 3, 0) && len(L) !== 7, '第 7 步：沒加括號，剩的不是 7 格'); }
{ const L = bars(draw(7), k.by), M = bars(draw(7), k.by2); ok(len(L) - len(M) === 7 && has(draw(7), '>4×3<', '>12<'), '第 8 步：12−5＝7'); }
// 式子上下對齊
{ const at = (s, w) => [...s.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*textLength="([\d.]+)"[^>]*>([^<]+)</g)].filter(m => m[4] === w && +m[2] < 200 && +m[1] < 480).map(m => Math.round(+m[1] + m[3] / 2)); [[4, '4x', 2], [5, '4x', 3], [5, '＝', 4], [5, '7', 3], [5, '2x', 3], [2, '3x', 2], [2, '＝', 4], [2, '14', 3]].forEach(([i, w, n]) => { const p = at(draw(i), w); ok(p.length === n && new Set(p).size === 1, `第 ${i + 1} 步 ${w} 對齊 ${p}`); }); }
ok(has(t[1], '3x＋y＝14') && has(t[2], '5x−1＝14', '5x＝15') && has(t[4], '4x−(2x−1)＝7') && has(t[5], '4x−2x＋1＝7', 'x＝3') && has(t[6], '4x−2x−1＝7', 'x＝4、y＝7', '16−7＝9') && has(t[7], '12−5＝7'), '旁白');

// 練習
const [P, Q, R] = S.prac;
ok(has(P.q, 'y＝x＋4', '3x−y＝8') && str(find(['y＝x＋4', '3x−y＝8'])) === str([P.ans]) && ['3x−(x＋4)＝8', '3x−x−4＝8', '2x＝12'].every(e => xOf(e) === 6 && P.why.includes(e)) && xOf('3x−x＋4＝8') === 2 && val('3x−y', 2, 6) === 0, '練習 1');
{ const x = find(['y＝3x−2', '5x−y＝8'])[0][0], good = Q.opts.map((o, i) => holds(o, x, 0) ? i : -1).filter(i => i >= 0); ok(str(good) === str([Q.ans]) && Q.opts.every(o => Q.why.includes(o)), '練習 2 只有一個對'); }
{ const s = find(['x＝y−3', '2x＋y＝9'])[0], w = find(['2y−3＋y＝9', 'x＝y−3'])[0]; ok(R.opts[R.ans] === `(${s.join(', ')})` && R.opts.includes(`(${w.join(', ')})`) && R.opts.includes(`(${s[1]}, ${s[0]})`) && R.opts.filter(o => { const p = o.match(/\d+/g).map(Number); return holds('x＝y−3', ...p) && holds('2x＋y＝9', ...p); }).length === 1, '練習 3：錯的是沒加括號、順序反'); }
{ const v = [4, 3, 8], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(P.ans.every(a => !pr.includes(a)), '練習 1 的兩格：題目的數兩兩加減乘除，都不會剛好對'); }
console.log(`anim-BD: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
