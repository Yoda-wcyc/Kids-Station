// anim-BK.test.js — 🎬 BK 除以負數要轉向：每一步的不等式一個一個代數字，解都一樣；從圖上數代數磚；買書用列舉（node 測試/anim-BK.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'BK.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-BK:', m); } };
const C = A.h.C, k = S.key, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.11) => Math.abs(a - b) < e;
// 把「−3x＋2＜11」這種字讀成函數；x 用 20 分之一的整數代（兩邊都乘 20，不碰小數）
const side = s => { let a = 0, b = 0; (s.replace(/−/g, '-').replace(/＋/g, '+').match(/[+-]?\d*x|[+-]?\d+/g) || []).forEach(q => { if (q.endsWith('x')) { const c = q.slice(0, -1); a += c === '' || c === '+' ? 1 : c === '-' ? -1 : +c; } else b += +q; }); return n => a * n + b * 20; };
const cmp = { '＜': (a, b) => a < b, '＞': (a, b) => a > b, '≤': (a, b) => a <= b, '≥': (a, b) => a >= b };
const sol = s => { const m = /^(.*?)([＜＞≤≥])(.*)$/.exec(s), L = side(m[1]), R = side(m[3]); let o = ''; for (let n = -400; n <= 400; n++) o += cmp[m[2]](L(n), R(n)) ? 1 : 0; return o; };
const chain = ['−3x＋2＜11', '−3x＜9', '0＜9＋3x', '−9＜3x', '−3＜x', 'x＞−3'];
ok(chain.every(e => sol(e) === sol(chain[0])) && sol('x＜−3') !== sol(chain[0]) && sol('−3x＜9') !== sol('x＜−3'), '每一步的解都一樣；沒轉向就不一樣');
// 算式照磚分色，拆成好幾塊字：把最上面那一行（y＝56）接起來，要跟算式一字不差
const top = s => [...s.matchAll(/<text x="[^"]*" y="56"[^>]*>([^<]*)</g)].map(m => m[1]).join('');
ok(has(t[1], chain[0], chain[1]) && has(t[2], chain[2]) && has(t[3], '0−9＝−9', chain[3]) && has(t[4], chain[4], chain[5]) && has(t[5], chain[1], chain[5]) && [2, 3, 4].every(i => top(draw(i)) === chain[i - 1]) && top(draw(5)) === '−3＜x，也就是 x＞−3' && top(S.draw({ p: 1.3 }, A.h)) === chain[0], '旁白、圖上的式子');

// 第 1 步：兩個點
{ const pos = p => [...S.draw({ p }, A.h).matchAll(/<circle cx="([\d.]+)" cy="290" r="11"/g)].map(m => (m[1] - k.ax1[0]) / 54 - 1), a = pos(0.6), b = pos(1); ok(near(a[0], 5, 0.01) && near(a[1], 8, 0.01) && near(b[0], 1, 0.01) && near(b[1], 4, 0.01) && has(t[0], '2＜5', '5＜8', '1＜4'), '＋3 → 5、8；−4 → 1、4：' + a + '｜' + b);
  let bad = 0; for (let p = 0.15; p <= 1; p += 0.03) { const q = pos(p); if (!near(q[1] - q[0], 3, 0.01)) bad++; } ok(!bad, '途中一直差 3'); }
// 代數磚：左右兩盤各有幾個 1、−1、x、−x
const tiles = s => { const o = { L: { x: 0, n: 0 }, R: { x: 0, n: 0 } }; [...s.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)" height="38" rx="4" fill="([^"]*)" stroke="[^"]*" stroke-width="2.5"\/>/g)].forEach(m => { const q = +m[1] < 320 ? o.L : o.R, v = m[3] === C.noL ? -1 : 1; if (+m[2] > 60) q.x += v; else q.n += v; }); return [o.L.x, o.L.n, o.R.x, o.R.n].join(); };
ok(tiles(S.draw({ p: 1.7 }, A.h)) === '-3,2,0,11', '−3x＋2 和 11：' + tiles(S.draw({ p: 1.7 }, A.h)));
ok(tiles(draw(2)) === '-3,0,0,9' && tiles(draw(3)) === '0,0,3,9' && tiles(draw(4)) === '0,-9,3,0' && tiles(draw(5)) === '0,-3,1,0' && has(draw(3), '>0<'), '每一步的磚：' + [2, 3, 4, 5].map(i => tiles(draw(i))).join('｜'));
// 第 6 步轉半圈；第 7 步代進去
ok(has(draw(6), 'rotate(180 320', '÷(−3)') && has(S.draw({ p: 5.65 }, A.h), 'rotate(0 320'), '＜ 轉半圈變 ＞');
{ const { a, b, c } = k.q, val = x => { let s = b; for (let i = 0; i < Math.abs(a); i++) s -= x; return s; }; ok(val(k.badx) === 14 && !(val(k.badx) < c) && val(k.okx) === 2 && val(k.okx) < c && k.badx < -3 && has(t[6], '12＋2＝14', '−4') && has(draw(7), '−3×(−4)＋2＝14', '−3×0＋2＝2'), '−4 不是解、0 是解');
  const X = n => 50 + (n + 8) * 54; ok(has(draw(7), `cx="${X(-4)}"`, `cx="${X(0)}"`, `cx="${X(-3)}"`), '點的位置'); }
// 第 8 步：一本一本加
{ const { each, bag, max } = k.buy; let n = 0, s = bag; while (s + each <= max) { s += each; n++; } ok(n === 5 && s === 195 && s + each === 230 && k.buy.n === n && Math.floor((max - bag) * 100 / each) === 514 && has(t[7], '35x＋20≤200', '5.14', '最多買 5 本') && has(draw(8), '195 元', '230 元'), '最多 5 本');
  const w = [...draw(8).matchAll(/<rect x="([\d.]+)" y="130" width="([\d.]+)" height="64"/g)].map(m => [(m[1] - k.x0) / k.px, m[2] / k.px]); ok(w.length === 7 && near(w[0][1], bag) && w.slice(1).every((q, i) => near(q[1], each) && near(q[0], bag + i * each)) && w[5][0] + w[5][1] < max && w[6][0] + w[6][1] > max, '長條照比例，第 6 本超過 200'); }

// 每一步停下來時，圖上的算式和結論字要一字不差（同一行分色的算式先接起來；純數字另外驗）
const lines = s => [...s.replace(/<\/text><\/g><g><text [^>]*>/g, '').matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).filter(x => /[＜＞≤≥＝✓✗\u4e00-\u9fff]/.test(x)).join('｜');
const SAYS = [
  '兩邊都減 4｜＜｜2＜5｜5＜8',
  '＜｜兩邊都減 2｜−3x＜9',
  '＜｜兩邊都加 3x｜0＜9＋3x',
  '＜｜兩邊都減 9｜−9＜3x',
  '＜｜平分成 3 份｜−3＜x，也就是 x＞−3',
  '剛剛算的 x＞−3−3x＜9｜兩種算法都是 x＞−3',
  'x＜−3｜✗｜代 x＝−4｜−3×(−4)＋2＝14｜14 沒有小於 11｜x＞−3｜代 x＝0｜−3×0＋2＝2｜2 小於 11｜✓',
  '35x＋20≤200｜袋子｜200 元｜5 本｜35x≤180，x≤5.14…｜5 本：195 元 ✓｜6 本：230 元，超過'
], NUMS = ['1,4', '', '', '', '', '−3x,9,x,−3', '', ''];
SAYS.forEach((w, i) => { const s = draw(i + 1), m = [...s.matchAll(/font-size="5[08]"[^>]*>(−?[\d.]*x?)</g)].map(x => x[1]).join(); ok(lines(s) === w && m === NUMS[i], `第 ${i + 1} 步圖上的字：${lines(s)}（${m}）`); });
ok(SAYS.length === S.steps.length, '每一步都有驗');
// 練習
S.prac.slice(0, 2).forEach(P => { const q = P.q.split(' 的解')[0], good = P.opts.filter(o => sol(o) === sol(q)); ok(good.length === 1 && good[0] === P.opts[P.ans] && P.opts.every(o => P.why.includes(o)), q + ' → ' + good); });
ok((5 - 3) / 2 === 1 && -2 * 5 + 5 === -5 && -5 * -5 === 25, '練習 why 的數字');
{ const P = S.prac[2], { each, fee, max } = P.calc; let n = 0; while (fee + (n + 1) * each <= max) n++; ok(n === P.ans[0] && Math.round((max - fee) / each) === 7 && Math.floor(max / each) === 7 && fee + 7 * each === 310 && has(P.why, '6.75', '310') && (max - fee) / each === 6.75, '練習 3：' + n); }
console.log(`anim-BK: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
