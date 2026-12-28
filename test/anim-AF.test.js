// anim-AF.test.js — 🎬 AF 比例尺：全部換成公分用整數重算；圖上量路長、數切出幾格、數標了幾段（node test/anim-AF.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AF.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AF:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const toM = cm => { let m = 0; while (cm >= 100) { cm -= 100; m++; } return cm ? NaN : m; };   // 每 100 公分換 1 公尺，一次一次換
const real = (r, cm) => { let s = 0; for (let i = 0; i < cm; i++) s += r; return toM(s); };        // 圖上 1 公分、1 公分加上去
const onMap = (r, m) => { let cm = 0, left = m * 100; while (left > 0) { left -= r; cm++; } return left ? NaN : cm; };
const KM = 1000 * 100;   // 1 公里＝1000 公尺＝100000 公分
ok(k.r === 5000 && toM(5000) === 50 && k.m === 50 && k.cm === 4 && real(5000, 4) === 200 && k.dist === 200 && k.real === 300 && onMap(5000, 300) === 6 && k.draw === 6 && k.km === 2 && 2 * KM === 200000 && k.r2 === 200000, '50 / 200 / 6 / 200000');

// 圖上：路的長（粗 14 的黑線）、尺的刻度、切出來的格子、標了幾段
const lines = i => (draw(i).match(/<line [^>]*>/g) || []).map(r => { const g = a => +new RegExp(` ${a}="([\\d.-]+)"`).exec(r)[1]; return { x1: g('x1'), x2: g('x2'), y1: g('y1'), w: g('stroke-width'), c: / stroke="([^"]*)"/.exec(r)[1] }; });
const road = i => { const r = lines(i).find(l => l.w === 14 && l.c === C.ink); return (r.x2 - r.x1) / k.s1; };
[0, 1, 2, 3, 4, 5].forEach(i => ok(road(i) === 4, `step ${i + 1}: road is 4 cm on the ruler: ${road(i)}`)); ok(road(6) === 6, 'step 7: road is 6 cm: ' + road(6));
{ const big = lines(0).filter(l => l.w === 2.5 && l.y1 === 140).map(l => (l.x1 - k.x0) / k.s1); ok(big.join() === '0,1,2,3,4,5,6' && lines(0).filter(l => l.y1 === 140).length === 61, 'ruler: 1 cm marks and 10 small marks each'); }
const rects = i => (draw(i).match(/<rect [^>]*>/g) || []).map(r => { const g = a => +new RegExp(` ${a}="([\\d.-]+)"`).exec(r)[1]; return { x: g('x'), y: g('y'), w: g('width') }; });
[2, 3].forEach(i => { const c = rects(i).filter(r => r.y === 262 && r.w < 12); ok(c.length === 50 && Math.abs(c[49].x + c[49].w - 590) < 0.2 && new Set(c.map(r => r.x)).size === 50, `step ${i + 1}: 5000 cm cut into 50 pieces: ${c.length}`); });
ok(rects(1).some(r => r.y === 262 && r.w === 540) && rects(1).some(r => r.x === k.x0 && r.w === k.s1), 'step 2: the 1 cm piece is marked and enlarged');
const hops = i => lines(i).filter(l => l.w === 14 && l.c !== C.ink).length, fifty = i => (draw(i).match(/>50<\/text>/g) || []).length;
ok(hops(4) === 4 && fifty(4) === 4 && hops(6) === 6 && fifty(6) === 6, '4 and 6 pieces of 50 m');
ok(draw(7).includes('stroke-width="6"') && !draw(7).includes('>公園<'), 'step 8: the road runs off the map');
{ const d = draw(8); const n = [...d.matchAll(/<text x="([\d.]+)" y="256" font-size="34"[^>]*>(\d+)<\/text>/g)].map(m => [(+m[1] - k.x0) / k.s1, +m[2]]); ok(n.map(q => q.join(':')).join() === '0:0,1:2,2:4,3:6,4:8', 'step 9 scale bar 0 2 4 6 8, one number per cm: ' + n.join(' ')); }

// 說明文字
ok(t[0].includes('1：5000') && t[0].includes('4 公分') && t[2].includes('50 格') && t[3].includes(`5000÷100＝${toM(5000)}`) && t[4].includes(`50×4＝${real(5000, 4)} 公尺`) && t[5].includes('4×5000＝20000') && toM(20000) === 200 && t[5].includes('200 公尺') && 4 * 5000 === 20000 && draw(5).includes('>4×5000＝20000 公尺 ✗<') && draw(5).includes(`>20000 公分＝${toM(20000)} 公尺 ✓<`) && !draw(5).includes('公里') && t[6].includes(`300÷50＝${onMap(5000, 300)} 公分`) && t[7].includes('300×50＝15000') && t[9].includes(`2000 公尺＝${2 * KM} 公分`) && t[9].includes(`1：${2 * KM}`), 'step text');
ok(toM(15000) === 150 && t[7].includes('150 公尺長'), 'step 8: 15000 cm is 150 m');

// 練習
const num = s => +s.replace(/[^\d.]/g, ''), [a, b, c] = S.prac;
ok(a.q.includes('1：20000') && a.q.includes('5 公分') && a.ans[0] === real(20000, 5) && a.ans[0] === 1000 && a.why.includes(`寫 ${20000 * 5} `) && a.why.includes(`寫 ${20000 / 5} `), 'prac 1: ' + a.ans);
ok(b.q.includes('1：10000') && b.q.includes('800 公尺') && b.opts[b.ans] === `${onMap(10000, 800)} 公分` && b.opts.filter(o => num(o) === 8).length === 1 && b.opts.includes(`${800 * 100} 公分`) && b.opts.includes('0.08 公分') && 8 * 10000 === 800 * 100 && ['選 80000', '選 0.08'].every(x => b.why.includes(x)), 'prac 2: ' + b.opts[b.ans]);
ok(c.q.includes('5 公里') && c.opts[c.ans] === `1：${5 * KM}` && new Set(c.opts).size === 4 && c.opts.filter((_, i) => i !== c.ans).every(o => c.why.includes(o + ' ')) && c.opts.includes('1：5') && c.opts.includes('1：5000'), 'prac 3: ' + c.opts[c.ans]);
console.log(`anim-AF: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
