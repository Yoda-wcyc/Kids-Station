// anim-AO.test.js — 🎬 AO 小數配分數：小數用整數（幾個 0.01）重算、分數用整數分子分母、圖上的長度從畫出來的長方形量、每題只有一個對（node test/anim-AO.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AO.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AO:', m); } };
const gcd = (a, b) => b ? gcd(b, a % b) : a, R = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const add = (x, y) => R(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), sub = (x, y) => add(x, [-y[0], y[1]]), mul = (x, y) => R(x[0] * y[0], x[1] * y[1]), same = (x, y) => x[0] * y[1] === y[0] * x[1];
const val = s => { s = String(s).replace(' 公升', ''); const m = /^\[\[(\d+)\/(\d+)\]\]$/.exec(s); if (m) return R(+m[1], +m[2]); const [a, b = ''] = s.split('.'); return R(+(a + b), 10 ** b.length); };
const k = S.key, C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = i => S.draw(A.stateAt(S, i), A.h);
const rects = (i, a, v) => (draw(i).match(/<rect [^>]*>/g) || []).filter(r => r.includes(`${a}="${v}"`)).map(r => { const g = n => +(new RegExp(` ${n}="([\\d.]+)"`).exec(r) || [])[1]; return { x: g('x'), y: g('y'), w: g('width') }; });
const near = (a, b) => Math.abs(a - b) < 0.11;

// 第一題：0.6＋3/4
const sum = add(val('0.6'), [3, 4]);
ok(same(sum, val('1.35')) && same(sum, [27, 20]) && same([12, 20], val('0.6')) && same([15, 20], [3, 4]) && 300 === 4 * 75, '0.6 + 3/4 = 1.35 = 27/20 (12 + 15 parts)');
ok(t[1].includes('3÷4＝0.75') && t[2].includes('0.6＋0.75＝1.35') && t[3].includes('12 份加 15 份是 27 份') && t[3].includes('27/20 也是 1.35'), 'steps 2-4 text');
[0, 1, 2, 3].forEach(i => { const a = rects(i, 'stroke', C.pri).find(r => near(r.w, k.u * 0.6)), b = rects(i, 'stroke', C.blue)[0]; ok(a && b && near(b.w, k.u * 0.75) && (i < 2 ? b.x === k.x0 : near(b.x, a.x + a.w) && a.y === b.y), `step ${i + 1}: 0.6 and 3/4 to scale` + (i < 2 ? '' : ', end to end')); });
{ const cuts = (draw(3).match(/<line [^>]*stroke-width="1.5"[^>]*>/g) || []).map(l => +/x1="([\d.]+)"/.exec(l)[1]); ok(cuts.length === 26 && cuts.every((x, i) => near(x, k.x0 + k.u * (i + 1) / 20)), 'step 4: 26 cuts → 27 equal parts of 1/20'); }

// 第二題：1/3 每次都在第 4 格裡（直式除法一位一位算，餘數永遠是 1）；5/6
{ let r = 1; for (let i = 0; i < 50; i++) { ok(Math.floor(r * 10 / 3) === 3, '1÷3 digit ' + (i + 1)); r = r * 10 % 3; ok(r === 1, 'remainder 1'); } }
ok(['0.3', '0.33', '0.333'].every((lo, i) => { const hi = ['0.4', '0.34', '0.334'][i], a = sub([1, 3], val(lo)), b = sub(val(hi), [1, 3]); return a[0] > 0 && b[0] > 0 && draw(5).includes(`>${lo}<`) && draw(5).includes(`>${hi}<`); }), '0.333 < 1/3 < 0.334, labels drawn');
ok(rects(4, 'fill', C.priL).length === 1 && rects(5, 'fill', C.priL).length === 3 && rects(5, 'fill', C.priL).every(r => near(r.w, k.w * 0.3)), 'step 6: three zooms, 3 of 10 cells each');
ok((draw(5).match(/<line [^>]*>/g) || []).filter(l => l.includes(C.no) && near(+/x1="([\d.]+)"/.exec(l)[1], k.x0 + k.w / 3)).length === 3, 'step 6: 1/3 mark in the same place in all zooms');
ok(same(add(val('0.5'), [1, 3]), [5, 6]) && same([3, 6], val('0.5')) && same([2, 6], [1, 3]) && t[6].includes('3 份加 2 份是 5 份') && t[6].includes('5/6'), '0.5 + 1/3 = 5/6');
{ const a = rects(6, 'stroke', C.pri).pop(), b = rects(6, 'stroke', C.blue).pop(); ok(a.y === b.y && near(a.w, 210) && near(b.w, 140) && near(b.x, a.x + a.w), 'step 7: 3 parts then 2 parts'); }

// 第三題：1.2 公升喝掉這壺的 1/3
ok(same(mul(val('1.2'), [1, 3]), val('0.4')) && same(sub(val('1.2'), val('0.4')), val('0.8')) && same(mul(val('1.2'), [2, 3]), val('0.8')) && sub(val('0.4'), [1, 3])[0] > 0 && !same(sub(val('1.2'), [1, 3]), val('0.8')), '1.2 × 2/3 = 0.8, not 1.2 − 1/3');
{ const a = rects(7, 'stroke', C.pri)[0], b = rects(7, 'stroke', C.no)[0]; ok(near(a.w, k.l * 0.4) && near(b.w, k.l / 3) && a.w > b.w, 'step 8: 1/3 of the pot is longer than 1/3 L'); }
ok(t[8].includes('每份 0.4 公升') && t[8].includes('0.8 公升') && t[9].includes('1.2×2/3＝0.8') && (draw(8).match(/>0\.4</g) || []).length === 3, 'steps 9-10 text');

// 練習：選項全部換成分數，只有一個對；錯的選項真的是那個錯法
S.prac.forEach((P, i) => {
  const x = val(P.calc.x), y = P.calc.y, v = P.calc.f === 'add' ? add(x, y) : mul(x, sub([1, 1], y)), tag = `prac ${i + 1}`;
  ok(P.q.includes(P.calc.x) && P.q.includes(`[[${y[0]}/${y[1]}]]`) && P.opts.every((o, j) => same(val(o), v) === (j === P.ans)), `${tag}: only option ${P.ans + 1} is right (${v.join('/')})`);
  ok(P.opts.every(o => P.why.includes(o.replace(' 公升', ''))), tag + ' why explains every option');
});
const is = (i, o, v) => ok(same(val(S.prac[i].opts[o]), v), `prac ${i + 1} option ${o + 1} is that mistake`);
is(0, 0, add(val('0.7'), val('0.45'))); is(0, 2, add(val('0.7'), val('4.5'))); is(0, 3, [7 + 4, 10 + 5]);
is(1, 0, add(val('0.25'), val('0.66'))); is(1, 1, [1 + 2, 4 + 3]); is(1, 3, add(val('0.25'), val('0.23')));
is(2, 1, sub(val('1.5'), [2, 5])); is(2, 2, mul(val('1.5'), [2, 5])); is(2, 3, mul(val('1.5'), [5, 3]));
console.log(`anim-AO: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
