// anim-R.test.js — 🎬 R 邊長變 10 倍：格子一格一格數（面 100、體 1,000）、單位換算、圖上真的畫了幾格、練習答案和每個錯的選項都重算（node test/anim-R.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'R.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-R:', m); } };
const comma = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
const count = (l, w, h) => { let n = 0; for (let x = 0; x < l; x++) for (let y = 0; y < w; y++) for (let z = 0; z < h; z++) n++; return n; };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), last = S.steps.length - 1;
ok(count(10, 1, 1) === k.line && count(10, 10, 1) === k.area && count(10, 10, 10) === k.vol && k.area === 100 && k.vol === 1000, '10 / 100 / 1000');
ok(count(100, 100, 100) === k.m3 && k.m === 100 && k.m3 === 1000000 && k.vol * k.vol === k.m3, '1 m3 = 100x100x100 = 1000 x 1000');

// 圖上的格數：線 10 段、面 100 格、體一面 100 格×10 層
const rects = (s, fill, w) => (s.match(/<rect [^>]*>/g) || []).filter(r => r.includes(`fill="${fill}"`) && r.includes(` width="${w}"`)).length;
const faces = (s, fill) => (s.match(/<path [^>]*>/g) || []).filter(p => p.includes(`stroke="${fill}"`)).map(p => p.split('M').length - 1).filter(n => n >= 10);   // [上面, 左前面, 右前面]
ok(rects(draw(0), C.pri, 28) === 1 + k.line, 'step 1: 1 small + 10 segments: ' + rects(draw(0), C.pri, 28));
const sq = i => rects(draw(i), C.blueL, 28) + rects(draw(i), C.pri, 28) - 1;   // 扣掉旁邊那個小正方形
ok(sq(1) === 10 && sq(2) === k.area, `step 2, 3 squares: ${sq(1)}, ${sq(2)}`);
[[3, C.ok, 1], [4, C.ok, 10], [6, C.blue, 10], [9, C.pur, 10]].forEach(([i, fill, ly]) => { const f = faces(draw(i), fill); ok(f.length === 3 && f[0] === 100 && f[1] === 10 * ly && f[2] === 10 * ly && f[0] * f[1] / 10 === count(10, 10, ly), `step ${i + 1} cube faces ${f} → ${count(10, 10, ly)}`); });
const mini = draw(5), mf = faces(mini, C.ok); ok(rects(mini, C.pri, 10) === 10 && rects(mini, C.blueL, 10) === 100 && mf[0] * mf[1] / 10 === 1000, 'step 6 summary 10 / 100 / 1000');
// 第 9 步：沒有格線，小點的直徑是大正方體邊長（160）的 1/50＝半徑 1/100
ok(faces(draw(8), C.pur).length === 0 && draw(8).includes(`r="${160 / 100}"`), 'step 9: no grid, 1 cm dot to scale');
ok(rects(draw(7), C.okL, 28) + rects(draw(7), C.ok, 28) - 1 === 100, 'step 8: 1 公頃 = 100 格');

// 說明文字
const M2 = { a: 10 * 10, ha: 100 * 100 };
ok(t[0].includes('10 倍') && t[2].includes('10×10＝' + k.area) && t[2].includes(`面積變 ${k.area} 倍`) && t[3].includes('10×10＝100 個') && t[4].includes('100×10＝' + comma(k.vol)) && t[4].includes(`體積變 ${comma(k.vol)} 倍`), 'steps 1-5 text');
ok(t[6].includes('1 公升＝' + comma(count(10, 10, 10)) + ' 立方公分') && t[7].includes(`1 公頃＝${M2.ha / M2.a} 公畝`) && t[8].includes('100 倍，不是 10 倍') && t[9].includes('100×100×100＝' + comma(k.m3)) && t[last].includes(`1 立方公尺＝${comma(k.m3)} 立方公分`), 'steps 7-10 text');
S.steps.forEach((s, i) => { const b = A.stateAt(S, i); if (b.bo) ok(draw(i).includes(`>${b.bar}<`), 'bar shown ' + (i + 1)); });

// 練習：正解重算；每個錯的選項＝指定的錯法，而且都不等於正解
const num = s => +s.replace(/[^\d]/g, '');
const [a, b, c] = S.prac;
ok(a.q.includes(`${a.calc.n} 立方公尺`) && num(a.opts[a.ans]) === a.calc.n * count(100, 100, 100), 'prac 1 answer');
ok([100, 1000, 10000].every(x => a.opts.filter(o => num(o) === a.calc.n * x).length === 1) && a.opts.filter(o => num(o) === a.calc.n * 1e6).length === 1 && a.opts.filter((o, i) => i !== a.ans).every(o => a.why.includes(o.split(' ')[0])), 'prac 1 wrong options: ×100, ×1,000, ×10,000, all explained');
const r = b.calc.b / b.calc.a, times = count(b.calc.b, b.calc.b, b.calc.b) / count(b.calc.a, b.calc.a, b.calc.a);
ok(b.q.includes(`${b.calc.a} 公分變成 ${b.calc.b} 公分`) && r === 10 && num(b.opts[b.ans]) === times && [r, r * r, r * 3].every(x => b.opts.filter((o, i) => i !== b.ans && num(o) === x).length === 1) && b.opts.every(o => b.why.includes(o)), 'prac 2: ' + times);
ok(c.q.includes(`${c.calc.n} 公頃`) && c.ans[0] === c.calc.n * M2.ha / M2.a && c.why.includes(`2×100＝${c.ans[0]}`), 'prac 3: ' + c.ans[0]);
console.log(`anim-R: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
