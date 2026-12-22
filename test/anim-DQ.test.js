// anim-DQ.test.js — 🎬 DQ 盒狀圖：四分位數用兩種算法重算；圖上用數線的刻度把點、盒子、鬚的位置換回數字，再數每段幾個人（node 測試/anim-DQ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DQ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DQ:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const sort = a => [...a].sort((x, y) => x - y), med = a => a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
const halves = a => { a = sort(a); const m = a.length / 2; return [med(a.slice(0, m)), med(a), med(a.slice(m))]; };   // 算法 1：兩半各取中位數
const cum = a => { a = sort(a); return [1, 2, 3].map(q => { const x = a.filter((_, i) => (i + 1) * 4 === a.length * q)[0], y = a.filter((_, i) => i * 4 === a.length * q)[0]; return (x + y) / 2; }); };   // 算法 2：剛好數到 1/4、2/4、3/4 的人和下一個人的中間
const raw = k.raw, q = halves(raw), row = sort(raw);
ok(raw.length === 12 && new Set(raw).size === 12 && q.join() === '7,12,20' && cum(raw).join() === q.join() && k.q.join() === q.join(), 'quartiles, two ways: ' + q);
ok((raw[5] + raw[6]) / 2 === 6.5 && 6.5 !== q[1] && raw[5] === 11 && raw[6] === 2, 'unsorted middle gives 6.5');
const big = raw.map(x => x === 32 ? k.big : x), qb = halves(big); ok(Math.max(...big) - Math.min(...big) === 58 && qb[2] - qb[0] === 13 && Math.max(...raw) - Math.min(...raw) === 30 && q[2] - q[0] === 13, 'range 30 → 58, IQR stays 13');

// 圖上的東西
const tags = (s, n) => (s.match(new RegExp(`<${n} [^>]*>`, 'g')) || []).map(r => { const o = {}; r.replace(/ ([\w-]+)="([^"]*)"/g, (_, a, b) => { o[a] = /^-?[\d.]+$/.test(b) ? +b : b; }); return o; });
const texts = s => [...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] }));
const cards = i => texts(draw(i)).filter(x => /^\d+$/.test(x.s) && x.y > 60 && x.y < 80 || (/^\d+$/.test(x.s) && x.y === 259 && i < 2)).sort((a, b) => a.x - b.x).map(x => +x.s);
ok(cards(0).join() === raw.join() && cards(2).join() === row.join() && cards(8).join() === row.join() && cards(9).join() === sort(big).join(), 'cards: raw order → sorted → 60: ' + cards(2));
const cuts = i => tags(draw(i), 'line').filter(l => l['stroke-dasharray'] === '7 6' && l.stroke === C.no).map(l => l.x1).sort((a, b) => a - b);
ok(cuts(3).length === 1 && cuts(4).length === 3, 'one cut, then three');
{ const x = texts(draw(4)).filter(p => /^\d+$/.test(p.s) && p.y > 60 && p.y < 80).map(p => p.x).sort((a, b) => a - b), c = [0, ...cuts(4), 640]; ok([0, 1, 2, 3].every(i => x.filter(p => p > c[i] && p < c[i + 1]).length === 3), '3 cards in every part'); }
const scale = i => { const a = texts(draw(i)).filter(x => x.y === 310 && /^\d+$/.test(x.s)), p = a.find(x => x.s === '0'), r = a.find(x => x.s === '30'); return x => (x - p.x) / (r.x - p.x) * 30; };
const near = (a, b) => Math.abs(a - b) < 0.06;
[5, 6, 7, 8, 9].forEach(i => {
  const V = scale(i), s = draw(i), data = i === 9 ? sort(big) : row, d = tags(s, 'circle').filter(c => c.cy === 261).map(c => V(c.cx)).sort((a, b) => a - b), Q3 = halves(data);
  ok(d.length === 12 && d.every((x, j) => near(x, data[j])), `step ${i + 1}: 12 dots at the right numbers`);
  const b = tags(s, 'rect').filter(r => r.y === 182 && r.height === 48), e = [b[0].x, b[0].x + b[0].width, b[1].x + b[1].width].map(V); ok(b.length === 2 && e.every((x, j) => near(x, Q3[j])), `step ${i + 1}: box 7 / 12 / 20: ` + e.map(x => x.toFixed(2)));
  const w = tags(s, 'line').filter(l => l.y1 === 206 && l.y2 === 206 && l['stroke-width'] === 5).map(l => V(l.x2)).sort((a, z) => a - z); ok(w.length === 2 && near(w[0], data[0]) && near(w[1], data[11]), `step ${i + 1}: whiskers to min and max`);
  { const c = [-1, ...e, 99]; ok([0, 1, 2, 3].every(j => d.filter(z => z > c[j] && z < c[j + 1]).length === 3), `step ${i + 1}: 3 dots in each part`); }
});
ok((draw(6).match(/>3 人</g) || []).length === 4 && [1, 3].map(i => [2, 7, 12, 20, 32][i + 1] - [2, 7, 12, 20, 32][i]).join() === '5,12', 'four "3 人"; the last part is the longest');
ok(draw(8).includes('四分位距 20−7＝13') && draw(8).includes('全距 32−2＝30') && draw(9).includes('四分位距 20−7＝13') && draw(9).includes('全距 60−2＝58'), 'spans');
ok(t[1].includes('11 和 2') && t[1].includes('6.5') && t[3].includes('各 6 人') && t[3].includes('是 12') && t[4].includes('6 和 8 的中間是 7') && t[4].includes('18 和 22 的中間是 20') && t[6].includes('都是 3 個人') && t[8].includes('32−2＝30') && t[8].includes('20−7＝13') && t[9].includes('58') && t[9].includes('還是 13'), 'step text');

// 練習
const [a, b, c] = S.prac, h1 = halves(a.calc.a);
ok(cum(a.calc.a).join() === h1.join() && a.calc.a.length % 4 === 0 && a.q.includes(a.calc.a.join('、')) && +a.opts[a.ans] === h1[2] - h1[0] && h1[2] - h1[0] === 9.5, 'prac 1: ' + h1);
ok(a.opts.join() === [Math.max(...a.calc.a) - Math.min(...a.calc.a), 9.5, h1[1]].join() && a.opts.every(o => a.why.includes(o)), 'prac 1 wrong options: range and median');
// 造 400 人、符合 Q1 55、中位數 60、Q3 80 的成績，直接數人
const many = [].concat(...[[30, 54.9], [55.1, 59.9], [60.1, 79.9], [80.1, 99]].map(([x, y]) => Array.from({ length: 100 }, (_, i) => x + (y - x) * i / 99))), mq = halves(many);
ok(mq.every((x, i) => Math.abs(x - b.calc.q[i]) < 0.2), 'made-up class has those quartiles');
ok(many.filter(x => x > 55 && x < 60).length === many.filter(x => x > 60 && x < 80).length && b.opts[b.ans].includes('差不多') && b.why.includes('60～80') && b.why.includes('看不出來'), 'prac 2');
const pct = x => many.filter(y => y > x).length / 4 + '%'; ok(c.opts[c.ans] === pct(55) && c.opts.includes(pct(60)) && c.opts.includes(100 - parseFloat(pct(55)) + '%') && c.opts.every(o => c.why.includes(o)), 'prac 3: ' + pct(55));
ok(new Set(S.prac.map(p => p.ans)).size === 3, 'answers are in different places');
console.log(`anim-DQ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
