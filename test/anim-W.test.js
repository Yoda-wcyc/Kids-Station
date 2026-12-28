// anim-W.test.js — 🎬 W 為什麼乘倒數：把 1 公尺切小格，每格分到一樣重來加總；圖上長度、每塊的重量；練習和錯的選項重算（node test/anim-W.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'W.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-W:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const gcd = (a, b) => b ? gcd(b, a % b) : a, red = ([n, d]) => { const g = gcd(n, d); return [n / g, d / g]; }, f = x => `[[${x[0]}/${x[1]}]]`, eq = (x, y) => red(x).join() === red(y).join();
const add = (x, y) => red([x[0] * y[1] + y[0] * x[1], x[1] * y[1]]), mul = (x, y) => red([x[0] * y[0], x[1] * y[1]]), inv = x => [x[1], x[0]];
// 1 單位的量：找一小塊 p，len 份分子個加起來剛好是 kg，再把分母個加起來
const unit = (len, kg) => { const p = [kg[0], kg[1] * len[0]]; let s = [0, 1], all = [0, 1]; for (let i = 0; i < len[0]; i++) s = add(s, p); for (let i = 0; i < len[1]; i++) all = add(all, p); return eq(s, kg) ? { p: red(p), all } : null; };
const u = unit(k.len, k.kg);
ok(k.len.join() === '2,3' && k.kg.join() === '4,5' && eq(u.p, [2, 5]) && eq(u.all, [6, 5]) && k.part.join() === '2,5' && k.all.join() === '6,5' && k.inv.join() === '3,2', '1/3 m = 2/5 kg, 1 m = 6/5 kg');
ok(eq(mul(u.all, k.len), k.kg) && eq(add(add([1, 2], [1, 2]), [1, 2]), k.inv), 'back: 6/5 × 2/3 = 4/5; three halves = 3/2');
ok(eq(k.wr, mul(k.kg, k.len)) && k.wr.join() === '8,15' && k.wr[0] * k.kg[1] < k.kg[0] * k.wr[1], 'wrong 8/15 is lighter than 4/5');
ok(eq(k.ck[0], k.kg) && eq(k.ck[1], k.len) && k.ck[0][1] === k.ck[1][1] && eq([k.ck[0][0], k.ck[1][0]], u.all) && k.raw.join() === '12,10' && eq(k.raw, u.all), 'check 12/15 ÷ 10/15');
ok(eq(unit(k.kg, k.len).all, [5, 6]), 'reversed = 5/6 m per kg');

// 圖
const rects = i => [...draw(i).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="\d+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], f: m[5] }));
const bar = i => rects(i).filter(q => q.y === 56), len = a => a.reduce((s, q) => s + q.w, 0), fr = (s, n, d) => (s.match(new RegExp(`>${n}</text><line[^>]*/><text[^>]*>${d}<`, 'g')) || []).length;
[0, 2].forEach(i => ok(len(bar(i).filter(q => q.f === C.blueL)) === 504 * 2 / 3 && !bar(i).some(q => q.f === C.priL), `step ${i + 1}: iron is 2/3 of 1 m`));
{ const d = draw(1), b = rects(1).filter(q => q.f === C.purL), cut = [...d.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="([^"]*)" stroke-width="5"/g)].filter(m => m[5] === C.ink).map(m => m.slice(1, 5).map(Number)), at = s => [...d.matchAll(new RegExp(`<g transform="translate\\(([\\d.]+) [\\d.]+\\)[^"]*">(?:<g[^>]*>)*<text[^>]*>${s}</text>`, 'g'))].map(m => +m[1]);
  ok(!rects(1).some(q => q.f === C.blueL) && b.length === 1 && b[0].x === 68 && b[0].w === 504, 'step 2: no 2/3 m iron, one purple 2 m bar');
  ok(cut.length === 1 && cut[0].join() === [68 + 504 / 2, b[0].y, 68 + 504 / 2, b[0].y + 84].join() && at('1 公尺').join() === [68 + 126, 68 + 378].join() && d.includes('>2 公尺<'), 'step 2: cut in the middle into two 1 m pieces: ' + cut + ' / ' + at('1 公尺')); }
[3, 4, 5].forEach(i => { const p = bar(i).filter(q => q.f === C.priL); ok(p.length === 1 && p[0].w === 168 && p[0].x === 68 + 336, `step ${i + 1}: third piece fills the metre`); });
ok(fr(draw(2), 1, 3) === 2 && fr(draw(2), 2, 5) === 2 + 1 && fr(draw(3), 1, 3) === 3 && fr(draw(3), 2, 5) === 3 + 1, 'each piece is 1/3 m and 2/5 kg');
ok((draw(4).match(/>一半</g) || []).length === 3 && fr(draw(4), 3, 2) === 1, 'step 5: three halves = 3/2');
ok(fr(draw(6), 8, 15) === 2 && fr(draw(7), 5, 6) === 1 && fr(draw(8), 6, 5) === 2 && fr(draw(8), 12, 10) === 1, 'steps 7-9 numbers');

// 說明文字
ok(t[0].includes(`${f(k.len)} 公尺`) && t[0].includes(`${f(k.kg)} 公斤`) && t[1].includes('8÷2＝4 公斤') && t[2].includes('[[1/3]] 公尺重 [[2/5]] 公斤') && t[3].includes('重 [[6/5]] 公斤') && t[4].includes('[[3/2]] 倍') && t[5].includes('÷[[2/3]] 就是×[[3/2]]') && t[6].includes('[[8/15]]') && t[8].includes('12÷10＝[[6/5]]'), 'step text');

// 練習
const val = o => /\[\[(\d+)\/(\d+)\]\]/.exec(o).slice(1).map(Number), [a, b, c] = S.prac;
const v = unit(a.calc.len, a.calc.kg);
ok(a.q.includes(`${f(a.calc.len)} 公尺`) && a.q.includes(`${f(a.calc.kg)} 公斤`) && eq(v.all, [3, 4]) && a.opts.filter(o => eq(val(o), v.all)).length === 1 && eq(val(a.opts[a.ans]), v.all) && a.opts.every(o => red(val(o)).join() === val(o).join()), 'prac 1: 3/4');
ok([mul(a.calc.kg, a.calc.len), inv(v.all), v.p].every(x => a.opts.some(o => eq(val(o), x)) && a.why.includes(f(red(x)))), 'prac 1 wrong: not inverted, reversed, only ÷2');
const w = o => { const m = [...o.matchAll(/\[\[(\d+)\/(\d+)\]\]/g)].map(x => [+x[1], +x[2]]); return mul(m[0], m[1]); }, q = unit(b.calc.b, b.calc.a).all;
ok(b.q.includes(`${f(b.calc.a)}÷${f(b.calc.b)}`) && b.opts.filter(o => eq(w(o), q)).length === 1 && eq(w(b.opts[b.ans]), q) && b.opts.every(o => b.why.includes(o)), 'prac 2: only one option equals the quotient');
const r = unit(c.calc.len, c.calc.kg);
ok(c.q.includes(f(c.calc.len)) && c.q.includes(`${c.calc.kg[0]} 公升`) && r.all.join() === '8,1' && c.ans[0] === 8 && r.p.join() === '2,1' && c.why.includes('寫 2 是'), 'prac 3: 8');
console.log(`anim-W: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
