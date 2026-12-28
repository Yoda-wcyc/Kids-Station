// anim-X.test.js — 🎬 X 每多 1 個多幾根：火柴棒用座標排出來、重複的只算一次，一根一根數；圖上也數一次（node test/anim-X.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'X.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-X:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
// 每一根＝兩個端點；相鄰共用的那根座標一樣，放進 Set 只算一次
const squares = n => { const s = new Set(); for (let i = 0; i < n; i++) [`v${i}`, `v${i + 1}`, `t${i}`, `b${i}`].forEach(x => s.add(x)); return s.size; };
const tris = n => { const s = new Set(); for (let i = 0; i < n; i++) [`s${i}`, `s${i + 1}`, `e${i}`].forEach(x => s.add(x)); return s.size; };   // 斜邊共用、上下各一段
const seats = n => { let c = 0; for (let x = 0; x < n; x++) [[x - 1, 0], [x + 1, 0], [x, -1], [x, 1]].forEach(([a, b]) => { if (b || a < 0 || a >= n) c++; }); return c; };   // 旁邊沒有桌子才坐得下
const most = (f, sticks) => { let n = 0; while (f(n + 1) <= sticks) n++; return n; };
ok([1, 2, 3].map(squares).join() === '4,7,10' && squares(10) === 31 && k.sum1 === 31 && k.n1 === 10 && most(squares, 40) === 13 && k.n2 === 13 && squares(13) === 40 && k.first === 4 && k.inc === squares(2) - squares(1), 'sticks 4 7 10 / 31 / 13');
ok([1, 2, 3].map(seats).join() === '4,6,8' && seats(6) === 14 && k.people === 14 && k.tb === 6 && k.pi === seats(2) - seats(1), 'seats 4 6 8 / 14');

// 圖上：一根火柴棒有 1 個紅頭；人是有外框的圓
const dots = s => [...s.matchAll(/<circle [^>]* r="([\d.]+)" fill="([^"]*)"/g)].filter(m => m[2] === C.no).map(m => +m[1]), LOOSE = 6.5;   // 桌上還沒排的火柴，紅頭半徑 6.5
const heads = i => dots(draw(i)).filter(r => r !== LOOSE).length, loose = i => dots(draw(i)).filter(r => r === LOOSE).length;
const men = i => (draw(i).match(/<circle [^>]* r="13"/g) || []).length;
[[0, 1], [1, 3], [3, 3], [4, 10], [5, 1], [6, 13]].forEach(([i, n]) => ok(heads(i) === squares(n), `step ${i + 1}: ${squares(n)} sticks drawn, got ${heads(i)}`));
ok([0, 1, 2, 3, 4].every(i => loose(i) === 0) && loose(5) === 40 - squares(1) && loose(6) === 40 - squares(13), `loose sticks: ${loose(5)} left after the first square, ${loose(6)} at the end`);
[[5, 'f', 0.45], [6, 'g', 0.05]].forEach(([i, key, from]) => { for (let p = from; p < 1; p += 0.05) { const n = dots(S.draw(Object.assign({}, A.stateAt(S, i), { [key]: p }), A.h)).length; ok(n === 40, `step ${i + 1} at ${p.toFixed(2)}: placed + loose = ${n}`); } });   // 倒出來以後，不管排到哪裡都是 40 根
ok((draw(9).match(/<rect [^>]*stroke-width="4"[^>]*>/g) || []).filter(r => r.includes(`fill="${C.paper}"`) && r.includes('rx="7"')).length === 4, 'step 10: 4 tables, the other 2 are gone');
ok(heads(2) === 3 * 4, 'step 3 (wrong way): 12 sticks drawn');
{ const red = (draw(2).match(new RegExp(`<line [^>]*stroke="${C.no.replace(/[()]/g, '\\$&')}"`, 'g')) || []).length; ok(red === 12 - squares(3), 'step 3: 2 extra sticks are red: ' + red); }
ok(men(7) === seats(3) && men(8) === seats(6), `steps 8, 9: ${men(7)}, ${men(8)} people`);

// 說明文字
ok(t[0].includes('4 根') && t[1].includes('多 3 根') && t[2].includes('4×3＝12') && t[2].includes('2 根就多算') && t[4].includes(`4＋3×9＝${squares(10)} 根`) && t[5].includes('40 根') && t[5].includes(`剩 ${40 - 4} 根`) && t[6].includes(`36÷3＝${36 / 3} 個`) && t[6].includes(`12＋1＝${most(squares, 40)} 個`) && t[7].includes('只多 2 人') && t[8].includes(`4＋2×5＝${seats(6)} 人`), 'step text');

// 練習
const num = s => +s.replace(/[^\d.]/g, ''), [a, b, c] = S.prac, one = P => P.opts.filter(o => num(o) === num(P.opts[P.ans])).length === 1;
ok(tris(1) === 3 && tris(2) === 5 && a.q.includes(` ${a.calc.n} 個三角形`) && a.ans[0] === tris(a.calc.n) && a.ans[0] === 25 && a.why.includes('3＋2×11＝25') && a.why.includes(`寫 ${3 * 12} `) && a.why.includes(`寫 ${3 + 2 * 12} `), 'prac 1: ' + a.ans);
ok(b.q.includes(`${b.calc.sticks} 根剛好`) && squares(num(b.opts[b.ans])) === b.calc.sticks && num(b.opts[b.ans]) === most(squares, 25) && one(b) && b.opts.map(num).join() === [Math.floor(25 / 4), 21 / 3, 8].join() && b.why.includes('選 7 個') && b.why.includes('選 6 個'), 'prac 2: ' + b.opts[b.ans]);
let tall = c.calc.first; for (let i = 2; i <= c.calc.n; i++) tall += c.calc.inc;
ok(num(c.opts[c.ans]) === tall && tall === 18 && one(c) && c.q.includes('高 8 公分') && c.q.includes('高度多 2 公分') && c.q.includes('疊 6 個') && [8 + 2 * 6, 8 * 6].every(x => c.opts.some(o => num(o) === x) && c.why.includes(`選 ${x} 公分`)), 'prac 3: ' + tall);
console.log(`anim-X: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
