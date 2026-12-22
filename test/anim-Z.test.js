// anim-Z.test.js — 🎬 Z 比：一杯一杯配、一箱一箱裝來數；味道用「照份數配配看」比；圖上的杯數和長度；練習和錯的選項重算（node test/anim-Z.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'Z.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-Z:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
// 兩個比相等 ⇔ 都能化成同一個最簡比（一直同除以 2、3、4… 到不能除）
const simp = (a, b) => { for (let i = 2; i <= a && i <= b;) { if (a % i === 0 && b % i === 0) { a /= i; b /= i; } else i++; } return `${a}：${b}`; };
// 照 a：b 一輪一輪分：每輪給 a、b，分到剛好用完
const deal = (a, b, all) => { let x = 0, y = 0; while (x + y < all) { x += a; y += b; } return x + y === all ? [x, y] : null; };
ok(simp(4, 6) === '2：3' && simp(3, 4) !== '2：3' && 3 * 3 > 2 * 4 && simp(12, 18) === '2：3', '4:6 and 12:18 are 2:3; 3:4 is stronger');
const d = deal(2, 3, 500); ok(d.join() === '200,300' && k.one === 100 && k.sum === 5 && k.one * k.j === d[0] && k.one * k.w === d[1] && k.ml === 500, '500 → 200 + 300');
let bx = 0, by = 0; for (let i = 12; i > 0; i -= 6) bx++; for (let i = 18; i > 0; i -= 6) by++; ok(bx === 2 && by === 3 && k.big.join() === '12,18' && k.div === 6, '12 and 18 packed by 6');

// 圖：杯子裡的果汁（每個杯子一塊實色）
const cups = (i, c) => (draw(i).match(/<path d="M[^"]*Z" fill="([^"]*)" stroke="none"/g) || []).filter(p => p.includes(`fill="${c}"`)).length;
[[0, 2, 3], [1, 2, 3], [2, 4, 6], [3, 4, 6], [4, 3, 4]].forEach(([i, a, b]) => ok(cups(i, C.pri) === a && cups(i, C.blue) === b, `step ${i + 1}: ${a} juice, ${b} water: ${cups(i, C.pri)} ${cups(i, C.blue)}`));
const rects = i => [...draw(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], f: m[5] }));
const jug = (i, y) => rects(i).filter(q => q.y === y && q.x === 116 && q.f === C.priL)[0].w;
ok(Math.abs(jug(2, 224) - 488 * 2 / 5) < 0.1 && jug(2, 224) === jug(2, 278) && jug(4, 278) > jug(4, 224) && Math.abs(jug(4, 278) - 488 * 3 / 7) < 0.1, 'taste bars: same for 4:6, longer for 3:4');
const sq = c => rects(5).filter(q => q.w === 28 && q.f === c).length; ok(sq(C.pri) === 12 && sq(C.blue) === 18 && rects(5).filter(q => q.f === 'none').length === 5, 'step 6: 12 and 18 cups in 5 boxes');
[8, 9].forEach(i => { const p = c => rects(i).filter(q => q.y === 78 && q.w === 100 && q.f === c).length; ok(p(C.priL) === 2 && p(C.blueL) === 3, `step ${i + 1}: 2 + 3 parts of 100`); });

// 說明文字
ok(t[0].includes('2：3') && t[1].includes('2÷3＝[[2/3]]') && t[2].includes('果汁 4 杯、水 6 杯') && t[3].includes('4÷6＝[[4/6]]＝[[2/3]]') && t[4].includes('變成 3：4') && t[4].includes('[[3/4]]') && t[5].includes('12：18') && t[5].includes('都÷6') && t[7].includes('2＋3＝5 份') && t[8].includes('500÷5＝100') && t[8].includes('200 毫升') && t[8].includes('300 毫升') && t[9].includes('200＋300＝500'), 'step text');

// 練習
const [a, b, c] = S.prac, x = deal(3, 5, 640);
ok(a.q.includes('3：5') && a.q.includes('640 毫升') && a.ans[0] === x[0] && x[0] === 240 && a.why.includes(`寫 ${x[1]} `) && a.why.includes('640÷8＝80'), 'prac 1: 240');
const eq = o => { const [p, q] = o.split('：').map(Number); return simp(p, q) === '3：4'; };
ok(b.q.includes('3：4') && b.opts.filter(eq).length === 1 && eq(b.opts[b.ans]) && ['5：6', '8：6', '6：4'].every(o => b.opts.includes(o)) && b.opts.every(o => b.why.includes(o)), 'prac 2: 15:20');
let s = 0, y = 0; while (y < 24) { y += 3; s += 5; }
ok(c.q.includes('5：3') && c.q.includes('24 張') && y === 24 && c.ans[0] === s && s === 40 && deal(5, 3, 24)[0] === 15 && c.why.includes('寫 15 ') && c.why.includes(`寫 ${24 + 5 - 3} `), 'prac 3: 40');
console.log(`anim-Z: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
