// anim-AA.test.js — 🎬 AA 圓周長：用「百分之一公分」的整數重算；圖上量膠帶、直徑條、扇形；練習的正解和每個錯選項都重算（node test/anim-AA.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AA.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AA:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e;
// 直徑每多 1 公分，一圈就多 314 個百分之一公分：用加的，不用乘的；弧長一度一度加
const ring = d => { let n = 0; for (let i = 0; i < d; i++) n += 314; return n; };
const arc = (r, a) => { let n = 0; for (let i = 0; i < a; i++) n += ring(2 * r); return n / 360; };
const cm = n => String(n / 100), has = (s, ...x) => x.every(y => s.includes(y));
ok(cm(ring(k.d1)) === '31.4' && cm(ring(k.d2)) === '62.8' && k.c1 * 100 === ring(k.d1) && k.c2 * 100 === ring(k.d2) && k.r * 2 === k.d2, 'circumference 31.4 / 62.8');
ok(arc(k.r, k.ang) === 1570 && cm(1570 + 2 * k.r * 100) === String(k.peri) && k.peri === 35.7, 'sector 15.7 + 10 + 10 = 35.7');
ok(has(t[1], '圓周長') && has(t[3], '10×3.14＝31.4') && has(t[4], '20×3.14＝62.8') && has(t[5], '10×3.14＝31.4', '半圈') && has(t[6], '10×2＝20', '62.8') && has(t[7], '[[1/4]]', '62.8÷4＝15.7') && has(t[9], '15.7＋10＋10＝35.7') && 360 / k.ang === 4 && ring(k.d1) * 2 === ring(k.d2), 'step text');

// 圖：膠帶（橘色粗線）走了多長，跟直徑同一把尺
const num = (s, a) => +(new RegExp(` ${a}="([\\d.-]+)"`).exec(s) || [])[1];
const tags = (s, n) => s.match(new RegExp(`<${n} [^>]*>`, 'g')) || [];
const track = s => tags(s, 'line').filter(x => x.includes(`stroke="${C.pri}"`) && num(x, 'stroke-width') === 8).map(x => num(x, 'x2') - num(x, 'x1'));
const rim = s => tags(s, 'circle').filter(x => x.includes(`stroke="${C.mute}"`) && num(x, 'stroke-width') === 3).map(x => 2 * num(x, 'r'));
const bars = (s, c) => tags(s, 'rect').filter(x => x.includes(`fill="${c}"`) && x.includes('stroke-width="2.5"')).map(x => [num(x, 'x'), num(x, 'width')]);
const d1 = draw(1); ok(track(d1).length === 1 && near(track(d1)[0] / rim(d1)[0], 3.14, 0.01), 'one roll = 3.14 diameters: ' + track(d1) + ' / ' + rim(d1));
ok(!track(draw(0)).length, 'step 1: not rolled yet');
const b3 = bars(draw(2), C.blueL), p3 = bars(draw(2), C.purL);
ok(b3.length === 3 && b3.every((b, i) => near(b[1], rim(d1)[0]) && near(b[0], k.x0 + i * rim(d1)[0])) && p3.length === 1 && near(p3[0][0] + p3[0][1], k.x0 + track(d1)[0]), 'step 3: 3 whole diameters + a bit = the track');
const d5 = draw(4), T5 = track(d5), R5 = rim(d5); ok(T5.length === 2 && near(R5[1] / R5[0], 2, 0.02) && near(T5[1] / T5[0], 2, 0.02) && T5.every((x, i) => near(x / R5[i], 3.14, 0.02)), 'step 5: same scale, both 3.14: ' + T5 + ' / ' + R5);
ok(bars(d5, C.blueL).length === 6 && bars(d5, C.purL).length === 2, 'step 5: 3 + 3 diameters');
const d6 = draw(5), d7 = draw(6); ok(track(d6).length === 1 && near(track(d6)[0] * 2, track(d7)[0], 1) && near(track(d7)[0] / rim(d7)[0], 3.14, 0.02) && d6.includes('半徑 10') && !d6.includes('直徑 20'), 'step 6 is half of step 7');
{ const red = s => tags(s, 'circle').filter(x => x.includes(`fill="${C.no}"`)).map(x => num(x, 'cy'))[0], w = tags(d6, 'circle').filter(x => x.includes(`stroke="${C.mute}"`))[0];
  ok(near(red(d6), num(w, 'cy') - num(w, 'r')) && near(red(d7), num(w, 'cy') + num(w, 'r')) && near(red(d1), 232), 'red dot: on top at half a turn, back on the ground after one'); }
// 扇形：90 度、走完回到起點
const wd = /M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)A(\d+) \d+ 0 0 1 ([\d.]+) ([\d.]+)Z/, m = wd.exec(draw(7)).slice(1).map(Number);
ok((m[2] - m[0]) * (m[5] - m[0]) + (m[3] - m[1]) * (m[6] - m[1]) === 0 && near(Math.hypot(m[5] - m[0], m[6] - m[1]), m[4]), 'sector is 90 degrees');
{ const red = s => { const c = tags(s, 'circle').filter(x => x.includes(`fill="${C.no}"`)).pop(); return [num(c, 'cx'), num(c, 'cy')]; }, a = red(draw(8)), b = red(draw(9)), blue = tags(draw(9), 'line').filter(x => x.includes(`stroke="${C.blue}"`) && num(x, 'stroke-width') === 9);
  ok(near(a[0], m[5]) && near(a[1], m[6]) && near(b[0], m[2]) && near(b[1], m[3]) && blue.length === 2, 'walk: the arc ends away from the start; 2 radii bring it back'); }

// 練習
const v = o => +/^[\d.]+/.exec(o)[0], [P, Q, W] = S.prac, r = P.calc.r, a = arc(r, P.calc.a), one = (p, x) => p.opts.filter(o => v(o) === x).length === 1 && v(p.opts[p.ans]) === x;
ok(has(P.q, `半徑是 ${r} 公分`, `圓心角是 ${P.calc.a} 度`) && one(P, (a + 2 * r * 100) / 100) && P.opts[P.ans] === '22.28 公分' && 360 / P.calc.a === 8, 'prac 1: 22.28');
ok([a, a + r * 100, a / 2 + 2 * r * 100].every(x => P.opts.some(o => v(o) === x / 100) && P.why.includes(cm(x))), 'prac 1 wrong: arc only, one radius, forgot ×2');
ok(Q.q.includes(`半徑 ${Q.calc.r} 公分`) && Q.ans[0] === cm(ring(2 * Q.calc.r)) && has(Q.why, Q.ans[0], cm(ring(Q.calc.r))), 'prac 2: ' + Q.ans[0]);
let go = 0; for (let i = 0; i < W.calc.n; i++) go += ring(W.calc.d);
ok(has(W.q, `直徑是 ${W.calc.d} 公分`, `滾 ${W.calc.n} 圈`) && W.ans[0] === go / 100 && has(W.why, cm(go), cm(ring(W.calc.d)), cm(go * 2)), 'prac 3: ' + go / 100);
console.log(`anim-AA: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
