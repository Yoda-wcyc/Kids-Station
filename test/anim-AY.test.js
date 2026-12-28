// anim-AY.test.js — 🎬 AY 去括號：從圖上數磚（藍長條、橘 1、紅 −1），再用代入好幾個 x 的方法驗每一條式子和每個錯選項（node 測試/anim-AY.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AY.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AY:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), has = (s, ...x) => x.every(y => s.includes(y));
// 式子的字串 → 代入 x 算（另一種算法：不化簡，直接代數字）
const val = (s, x) => Function('x', 'return ' + s.replace(/−/g, '-').replace(/＋/g, '+').replace(/(\d)(?=[x(])/g, '$1*'))(x);
const XS = [-3, -1, 0, 1, 2, 5, 10], same = (a, b) => XS.every(x => val(a, x) === val(b, x));
// 圖上的磚：看填色（藍 x、橘 1、紅 −1 或 −x），高都是 50；磚上寫的字也要跟顏色對得上；虛線框、袋子不算
const tiles = (i, f = () => true) => { const R = [...draw(i).matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="8" fill="([^"]*)" stroke="([^"]*)" stroke-width="3.5"\/>(?:<g>)?<text [^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], c: { [C.blueL]: C.blue, [C.priL]: C.pri, [C.noL]: C.no }[m[5]], t: m[7] })).filter(r => r.c && r.h === 50).filter(f), n = c => R.filter(r => r.c === c).length; return { x: n(C.blue), p: n(C.pri), m: n(C.no), R }; };
const L = r => r.x < k.bagX, B = r => r.x > k.bagX, is = (o, x, p, m) => o.x === x && o.p === p && o.m === m;
const poly = (x, one) => (x === 1 ? '' : x) + 'x' + (one < 0 ? '−' : '＋') + Math.abs(one);

ok(is(tiles(0), 3, 0, 2) && poly(...k.have) === '3x−2', 'step 1: 3 x and 2 −1');
ok(is(tiles(1, L), 3, 0, 2) && is(tiles(1, B), 0, 0, 0) && (draw(1).match(/<rect [^>]*fill="none"[^>]*stroke-dasharray="7 6"/g) || []).length === 1 + 5, 'step 2: an empty bag with 1＋5 slots');
ok(is(tiles(2, L), 2, 0, 2) && is(tiles(2, B), 1, 0, 0), 'step 3: 1 x in the bag, 2 left');
ok(is(tiles(3, L), 2, 3, 5) && is(tiles(3, B), 1, 0, 0), 'step 4: 3 pairs added, 5 −1 to take');
{ const l = tiles(4, L), b = tiles(4, B); ok(is(l, ...[k.out[0], k.out[1], 0]) && is(b, k.bag[0], 0, -k.bag[1]), 'step 5: 2x＋3 left, the bag is x−5');
  ok(XS.every(x => (l.x * x + l.p - l.m) + (b.x * x + b.p - b.m) === 3 * x - 2), 'what is left ＋ the bag ＝ 3x−2'); }
ok(is(tiles(5), 2, 0, 7) && poly(...k.bad) === '2x−7', 'step 6: 5 more −1 → 2x−7');
{ const q = tiles(6), top = q.R.filter(r => r.y < 200), low = q.R.filter(r => r.y > 200), v = R => R.reduce((n, r) => n + (r.c === C.no ? -1 : 1), 0); ok(q.R.every(r => r.w === r.h) && v(top) === val('2x−7', 1) && v(low) === val('2x＋3', 1) && v(top) === -5 && v(low) === val('3x−2−(x−5)', 1), 'step 7: x＝1, every x tile is as long as a 1; −5 and 5'); }
{ const R = tiles(7).R, full = draw(7); ok(is(tiles(7), 1, 5, 6), 'step 8: x−5 (1 x, 5 −1) flips to −x＋5 (1 red x, 5 orange)'); ok(R.filter(r => r.c === C.no && r.w > 60).length === 1 && has(full, 'scale(1.000 1)'), 'step 8: the x tile turned red, all flat again'); }
// 每塊磚上的字＝它的顏色（代 x＝1 那一步，藍的寫 1）
S.steps.forEach((_, i) => ok(tiles(i).R.every(r => (r.c === C.blue ? [i === 6 ? '1' : 'x'] : r.c === C.pri ? ['1'] : r.w > 60 ? ['−x'] : ['−1']).includes(r.t)), `step ${i + 1}: labels match colours`));
ok(is(tiles(8), 6, 3, 0) && is(tiles(9), 6, 3, 0) && tiles(9).R.filter(r => r.c === C.blue).every(r => r.x < 340) && tiles(9).R.filter(r => r.c === C.pri).every(r => r.x > 395), 'steps 9, 10: 3 bags → 6 x on the left, 3 ones on the right');
ok(same('3x−2−(x−5)', '2x＋3') && !same('3x−2−(x−5)', '2x−7') && !same('3x−2−(x−5)', '3x−2−x−5') && same('3x−2−x−5', '2x−7') && same('3(2x＋1)', '6x＋3') && !same('3(2x＋1)', '6x＋1') && same('−(x−5)', '−x＋5'), 'expressions');
ok(val('3x−2−(x−5)', 1) === 5 && val('2x＋3', 1) === 5 && val('2x−7', 1) === -5, 'check with x＝1');
ok(has(t[0], '3 條 x', '2 塊 −1') && has(t[1], '1 條 x', '5 塊 −1') && has(t[2], '剩 2 條') && has(t[3], '補 3 對') && has(t[4], '3x−2−(x−5)＝2x＋3') && has(t[5], '2x−7') && has(t[6], '1−(−4)＝5', '是 −5') && has(t[9], 'x 有 6 條', '6x＋3', '6x＋1'), 'step text');

// 練習：正解代很多個 x 都一樣；錯法一個一個算，就是那幾個錯選項
const only = (P, e, name) => ok(P.q.includes(e) && P.opts.every((o, i) => same(o, e) === (i === P.ans)) && P.opts.every((o, i) => i === P.ans || P.why.includes(o)) && P.why.includes('＝' + P.opts[P.ans]), name);
const wrong = (P, ...w) => ok(w.length === P.opts.length - 1 && w.every(e => P.opts.some((o, i) => i !== P.ans && same(o, e))), P.q + ' wrong ways');
const [p, q, r] = S.prac;
only(p, '5x−(2x−4)', 'prac 1'); wrong(p, '5x−2x−4', '5x＋(2x−4)');
only(q, '4(3x＋2)', 'prac 2'); wrong(q, '12x＋2', '(4＋3)*x＋(4＋2)', '(12＋8)*x');
only(r, '7x＋1−(4x＋3)', 'prac 3'); wrong(r, '7x＋1−4x＋3', '7x＋1＋(4x＋3)', '7x＋1＋4x−3');
ok(new Set(S.prac.map(P => P.ans)).size === 3, 'answers in different places');
// 每一步停下來時，圖上的主要算式（同一行的字塊接起來、由上到下）要一字不差；分數寫成 x/2
const linesOf = s => { const M = {}; for (const m of s.matchAll(/<g transform="translate\((\S+) (\S+)\) scale\(1\)"><g>(.*?)<\/g><\/g>/g)) { const y = Math.round(m[2]); M[y] = (M[y] || '') + m[3].replace(/<line[^>]*>/g, '/').replace(/<[^>]*>/g, ''); } return Object.keys(M).sort((a, b) => a - b).map(y => M[y]); };
[
  ['3x−2', '3 條 x，2 塊 −1'],
  ['3x−2−(x−5)', '兩種都要拿走'],
  ['3x−2−(x−5)', '手上剩 2 條 x'],
  ['3x−2−(x−5)', '1 和 −1 合起來是 0'],
  ['3x−2−(x−5)', '3x−2−(x−5)＝2x＋3'],
  ['3x−2−x−5', '3x−2−(x−5)＝2x−7 ✗'],
  ['x＝1，原式 1−(−4)＝5', '＝−5', '2x−7不是 5', '＝5', '✓', '2x＋3'],
  ['−(x−5)＝−x＋5', '每一塊都翻面，正負交換'],
  ['3(2x＋1)', '每一包都有 2 條 x 和 1 塊 1'],
  ['3(2x＋1)＝6x＋3', '3(2x＋1)＝6x＋1 ✗']
].forEach((want, i) => { const got = linesOf(draw(i)); ok(JSON.stringify(got) === JSON.stringify(want), `step ${i + 1} 圖上的算式：${got.join('｜')}，應該是 ${want.join('｜')}`); });
console.log(`anim-AY: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
