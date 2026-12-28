// anim-CK.test.js — 🎬 CK 配方法：磁磚從圖上數、面積加回來要剛好補滿正方形；解一個一個代進去找（node 測試/anim-CK.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CK.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CK:', m); } };
const k = S.key, h = A.h, C = h.C, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), has = (s, ...x) => x.every(y => s.includes(y)), num = s => +s.replace('−', '-');
const txt = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join('');
const find = f => { const o = []; for (let x = -30; x <= 30; x++) if (f(x) === 0) o.push(x); return o; }, same = (a, b) => JSON.stringify([...a].sort((x, y) => x - y)) === JSON.stringify([...b].sort((x, y) => x - y));
// 圖上的磁磚（畫的時候四邊各縮 1）；綠色實心＝後來補上的 1。圖放大 E 倍，E 從第 1 步右邊的小磁磚量
const tiles = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="4" fill="([^"]*)"/g)].map(m => ({ x: +m[1] - 1, y: +m[2] - 1, w: +m[3] + 2, h: +m[4] + 2, k: m[5] === C.purL ? 'xx' : m[5] === C.blueL ? 'x' : '1', add: m[5] === C.ok }));
const cnt = (T, z) => T.filter(a => a.k === z).length, area = T => T.reduce((n, a) => n + a.w * a.h, 0), over = T => T.some((a, i) => T.slice(i + 1).some(b => a.x < b.x + b.w - 0.1 && b.x < a.x + a.w - 0.1 && a.y < b.y + b.h - 0.1 && b.y < a.y + a.h - 0.1));
const box = T => { const x = Math.min(...T.map(a => a.x)), y = Math.min(...T.map(a => a.y)); return [Math.max(...T.map(a => a.x + a.w)) - x, Math.max(...T.map(a => a.y + a.h)) - y]; };
const E = tiles(at(1)).find(a => a.k === '1').w / k.u, side = (k.xl + k.half * k.u) * E, L = p => tiles(at(p)).filter(a => a.x < 400), Rt = p => tiles(at(p)).filter(a => a.x >= 400);

ok(E > 1 && tiles(at(1)).every(a => Math.abs(Math.min(a.w, a.h) - (a.k === 'xx' ? k.xl : k.u) * E) < 0.1), 'all tiles use the same scale');
[1, 2, 3].forEach(p => ok(cnt(L(p), 'xx') === 1 && cnt(L(p), 'x') === k.b && cnt(L(p), '1') === 0 && cnt(Rt(p), '1') === k.k && !over(tiles(at(p))), `step ${p}: x²＋6x and 7, no overlap`));
ok(L(1).filter(a => a.k === 'x' && a.h > a.w).length === 6 && L(2).filter(a => a.k === 'x' && a.h > a.w).length === 3 && L(2).filter(a => a.k === 'x' && a.w > a.h).length === 3, 'step 2: 3 stand, 3 lie down');
ok(box(L(2)).every(x => Math.abs(x - side) < 0.1) && Math.abs(side * side - area(L(2)) - k.add * (k.u * E) ** 2) < 1, 'the missing corner is 9 unit tiles');
ok((at(3).match(/stroke-dasharray="6 5"/g) || []).length === k.add, 'step 3: 9 empty cells');
ok(cnt(L(4), '1') === k.add && Math.abs(area(L(4)) - side * side) < 1 && !over(tiles(at(4))) && cnt(Rt(4), '1') === k.sum && box(Rt(4)).every(x => Math.abs(x - 4 * k.u * E) < 0.1) && [L(4), Rt(4)].every(T => T.filter(a => a.add).length === k.add), 'step 4: full square, 16 on the right is 4×4');
[3.3, 3.5, 3.7].forEach(p => ok(cnt(L(p), '1') === cnt(Rt(p), '1') - k.k, 'step 4 halfway: both sides get the same number'));
{ const T = tiles(at(8)), a = T.filter(z => z.x < 300), b = T.filter(z => z.x > 300); ok(Math.abs(area(a) - area(b)) < 0.1 && box(a).join() === box(b).join() && Math.abs(box(a)[0] - 4 * k.u * E) < 0.1 && [a, b].every(q => q.filter(z => z.add).length === k.add), 'step 8: with x＝1 both squares match'); }
{ const T = tiles(at(9)), s2 = (k.xl2 + k.b2 / 2 * k.u2) * E, r = [...at(9).matchAll(/width="([\d.]+)" height="([\d.]+)" rx="0" fill="none"[^>]*stroke-dasharray="9 7"/g)][0]; ok(cnt(T, 'x') === k.b2 && cnt(T, '1') === k.add2 && !over(T) && box(T).every(x => Math.abs(x - s2) < 0.1) && Math.abs(area(T) - s2 * s2) < 1, 'step 9: 25 fills x＋5'); ok(r && Math.abs(r[1] / k.u2 / E * (r[2] / k.u2 / E) - k.bad2) < 0.1, 'step 9: the wrong corner is 100'); }

// 解：代進去找
const f = x => x * x + 6 * x - 7; ok(same(find(f), k.sol) && find(x => (x + 3) * (x + 3) - 16).length === 2 && same(find(x => (x + 3) * (x + 3) - 16), k.sol), 'x²＋6x＝7: 1, −7');
ok(find(x => (x + 3) * (x + 3) - 7).length === 0 && has(t[4], '(x＋3)^{2}＝7') && k.sol.every(x => (x + 3) ** 2 !== 7), 'only the left: wrong equation');
ok(has(t[3], '7＋9＝16', '(x＋3)^{2}＝16') && has(t[5], '4 或 −4', '到 1', '到 −7') && has(t[6], `1＋6＝${1 + 6}`, `49−42＝${49 - 42}`) && (-7) * (-7) === 49 && 6 * 7 === 42 && has(t[8], '5^{2}＝25') && has(txt(at(7)), '49−42＝7', '1＋6＝7'), 'step text');
[6, 7].forEach(p => ok(same([...at(p).matchAll(/<circle cx="([\d.]+)" cy="236" r="13"/g)].map(m => Math.round(-8 + (m[1] - 50) / 54)), k.sol), 'number line dots, step ' + p));
// x＝2.6 的圖面積不是 7：第 1 步要先講圖是隨便畫的，第 8 步縮成 1 才真的一樣大
ok(area(L(1)) !== area(Rt(1)) && has(t[0], '先隨便畫') && has(txt(at(1)), '先隨便畫') && !has(txt(at(2)), '先隨便畫'), 'step 1 says the picture is not to scale');
// 天平：左邊重就左邊低
{ const p = q => { const m = [...at(q).matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-width="8"/g)][0]; return m[2] - m[4]; }; ok(Math.abs(p(4.3)) < 0.1 && p(5) > 50, 'scale is level, then the left goes down'); }
// x²−4x＝1：(2±√5) 代回去：x²−4x−1 ＝ (4＋5−8−1) ＋ (4−4)√5
ok(4 + 5 - 4 * 2 - 1 === 0 && 2 * 2 - 4 === 0 && find(x => (x - 2) * (x - 2) - 5 - (x * x - 4 * x - 1)).length === 61 && has(t[9], '(x−2)^{2}＝5', '2±√{5}'), 'x²−4x＝1: 2±√5');
{ const X = [...at(10).matchAll(/<circle cx="([\d.]+)" cy="236" r="13"/g)].map(m => -2 + (m[1] - 50) / 67.5); ok(X.length === 2 && X.every(x => Math.abs(x * x - 4 * x - 1) < 0.02), 'step 10 dots: ' + X); }

// 每一步停下來時，圖上的字和算式（照畫的順序）要一模一樣
[
  'x 2 ＋6x ＝ 7 x 2 x x x x x x ＝ 1 1 1 1 1 1 1 x 還不知道，先隨便畫',
  'x 2 ＋6x ＝ 7 x 2 x x x x x x ＝ 1 1 1 1 1 1 1 一邊 3 條',
  'x 2 ＋6x ＝ 7 x 2 x x x x x x ＝ 1 1 1 1 1 1 1 3 3 3×3＝9 小塊',
  '(x＋3) 2 ＝16 x 2 x x x x x x ＝ 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 x＋3 4',
  'x 2 ＋6x 7 ＋9 (x＋3) 2 ＝7 ✗ 左邊多了 9',
  '−8 −7 −6 −5 −4 −3 −2 −1 0 1 2 (x＋3) 2 ＝16 x＋3＝4 或 x＋3＝−4 ＋4 −4 x＝1 或 x＝−7',
  '−8 −7 −6 −5 −4 −3 −2 −1 0 1 2 x 2 ＋6x ＝ 7 1 ＋6 ＝ 7 ✓ 49 −42 ＝ 7 ✓ 兩個都對',
  'x＝1，一樣大 x x x x x x 1 1 1 1 1 1 1 1 1 ＝ 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 x＋3＝4 4 x＝−7 圖上畫不出來',
  'x 2 ＋10x 5 5 10÷2＝5 補 5 2 ＝25 不是補 10 2',
  '(x−2) 2 ＝5 −2 −1 0 1 2 3 4 5 6 ＋ 5 − 5 x＝2± 5'
].forEach((w, i) => { const g = [...S.draw({ p: i + 1 }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 動到一半的時候，圖上的字也要一模一樣（每換一句式子就抽一格）
[
  [3.03, 'x 2 ＋6x ＝ 7 x 2 x x x x x x ＝ 1 1 1 1 1 1 1'],
  [3.75, 'x 2 ＋6x ＋9 ＝ 7 ＋9 x 2 x x x x x x ＝ 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  [4.1, 'x 2 ＋6x 7 ＋9 x 2 ＋6x＝7'],
  [5.2, '−8 −7 −6 −5 −4 −3 −2 −1 0 1 2 (x＋3) 2 ＝16 x＋3＝4 或 x＋3＝−4'],
  [7.3, '(x＋3) 2 ＝16 x x x x x x 1 1 1 1 1 1 1 1 1 ＝ 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1'],
  [9.2, 'x 2 −4x ＝ 1 −4÷2＝−2，(−2) 2 ＝4 −2 −1 0 1 2 3 4 5 6'],
  [9.4, 'x 2 −4x ＋4 ＝ 1 ＋4 −4÷2＝−2，(−2) 2 ＝4 −2 −1 0 1 2 3 4 5 6'],
  [9.56, '(x−2) 2 ＝5 −2 −1 0 1 2 3 4 5 6']
].forEach(([p, w]) => { const g = [...S.draw({ p }, A.h).matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1].trim()).join(' '); ok(g === w, `p＝${p} 圖上的字：${g}`); });

// 練習
const nums = o => (o.match(/−?\d+/g) || []).map(num), [P, Q, W] = S.prac;
P.opts.forEach((o, i) => ok((find(x => x * x + 14 * x + +o).length === 1) === (i === P.ans), 'prac 1: one double root only for 49, ' + o));
ok(14 * 14 === 196 && 14 * 2 === 28 && P.opts[1] === '7' && has(P.why, '14^{2}', '14×2'), 'prac 1 wrong');
Q.opts.forEach((o, i) => ok(same(nums(o), find(x => x * x + 8 * x - 9)) === (i === Q.ans), 'prac 2 ' + o));
ok(same(nums(Q.opts[2]), find(x => (x + 4) * (x + 4) - 9)) && same(nums(Q.opts[3]), [4 + 5, 4 - 5]), 'prac 2 wrong');
{ const c = []; for (let r = -50; r <= 50; r++) if (find(x => x * x - 6 * x - 2 - ((x - 3) * (x - 3) - r)).length === 61) c.push(r); ok(c.length === 1 && c[0] === W.ans[0] && 2 + 36 === 38 && has(W.why, '寫 2 ', '寫 38 '), 'prac 3: ' + c); }
[P, Q].forEach(p => p.opts.forEach(o => ok(p.why.includes(o), 'why explains ' + o)));
console.log(`anim-CK: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
