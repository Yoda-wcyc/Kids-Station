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
const texts = s => [...s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], z: +m[3], s: m[4], w: +(m[0].match(/textLength="([\d.]+)"/) || [0, 0])[1] })), mid = p => S.draw({ p }, A.h);   // mid(3.5)＝第 4 步演到一半
const cardAt = s => [...s.matchAll(/<g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(1\.000\)"><rect x="-21"[^>]*fill="([^"]*)"[^>]*>(?:<g[^>]*>)?<text [^>]*>(\d+)</g)].map(m => ({ x: +m[1], y: +m[2], f: m[3], n: +m[4] })).sort((a, b) => a.x - b.x), cards = i => cardAt(draw(i)).map(c => c.n);
ok(cards(0).join() === raw.join() && cards(1).join() === raw.join() && [2, 3, 4, 5, 6, 7, 8].every(i => cards(i).join() === row.join()) && cards(9).join() === sort(big).join(), 'cards: raw order → sorted → 60: ' + cards(2));
{ const up = cardAt(draw(1)).filter(c => c.y < 250).map(c => c.n); ok(up.join() === '11,2', 'step 2 lifts the two middle cards: ' + up); }
// 排隊：每次飛的是剩下最小的那張，同時最多一張在路上
{ let most = 0, order = []; for (let p = 2.04; p < 2.92; p += 0.004) { const c = cardAt(mid(p)), fly = c.filter(q => q.y > 71 && q.y < 268); most = Math.max(most, fly.length); fly.forEach(q => order.includes(q.n) || order.push(q.n)); } ok(most === 1 && order.join() === row.join(), `step 3: one at a time, smallest first: ${most} / ${order}`); }
const cuts = i => tags(draw(i), 'line').filter(l => l['stroke-dasharray'] === '9 8' && l.stroke === C.ink).map(l => l.x1).sort((a, b) => a - b);
ok(cuts(3).length === 1 && cuts(4).length === 3, 'one cut, then three');
[3, 4].forEach(i => { const x = cardAt(draw(i)).map(c => c.x), c = [0, ...cuts(i), 640], n = 12 / (c.length - 1); ok(c.slice(1).every((e, j) => x.filter(p => p > c[j] && p < e).length === n), `step ${i + 1}: ${n} cards in every part`); });
{ const f = cardAt(draw(4)).map(c => c.f); ok(f.join() === [C.blueL, C.priL, C.okL, C.purL].flatMap(c => [c, c, c]).join(), 'step 5: one colour for each part'); }
{ const p = s => [...s.matchAll(/<g transform="translate\(([\d.-]+) 166\)[^>]*><rect[^>]*>(?:<g[^>]*>)?<text [^>]*>(\d+)</g)].map(m => [+m[1], +m[2]]).sort((a, b) => a[0] - b[0]), d = p(draw(4)); ok(d.map(x => x[1]).join() === q.join() && d.every((x, j) => Math.abs(x[0] - cuts(4)[j]) < 0.11), 'step 5: 7, 12, 20 right under their cuts'); }
// 數線：0 和 30 的數字中心換回刻度
const scale = s => { const a = texts(s).filter(x => x.y === 262 && /^\d+$/.test(x.s)), p = a.find(x => x.s === '0'), r = a.find(x => x.s === '30'); return x => (x - p.x) / (r.x - p.x) * 30; };
const near = (a, b) => Math.abs(a - b) < 0.06;
[5, 6, 7, 8, 9].forEach(i => {
  const s = draw(i), V = scale(s), data = i === 9 ? sort(big) : row, d = tags(s, 'circle').filter(c => c.cy === 216).map(c => V(c.cx)).sort((a, b) => a - b), Q3 = halves(data);
  ok(d.length === 12 && d.every((x, j) => near(x, data[j])), `step ${i + 1}: 12 dots at the right numbers`);
  const b = tags(s, 'rect').filter(r => r.y === 120 && r.height === 62 && r.fill !== 'none'), e = [b[0].x, b[0].x + b[0].width, b[1].x + b[1].width].map(V); ok(b.length === 2 && e.every((x, j) => near(x, Q3[j])), `step ${i + 1}: box 7 / 12 / 20: ` + e.map(x => x.toFixed(2)));
  const w = tags(s, 'line').filter(l => l.y1 === 151 && l.y2 === 151 && l['stroke-width'] === 7).map(l => V(l.x2)).sort((a, z) => a - z); ok(w.length === 2 && near(w[0], data[0]) && near(w[1], data[11]), `step ${i + 1}: whiskers to min and max`);
  { const c = [-1, ...e, 99]; ok([0, 1, 2, 3].every(j => d.filter(z => z > c[j] && z < c[j + 1]).length === 3), `step ${i + 1}: 3 dots in each part`); }
  { const five = [data[0], ...Q3, data[11]], l = texts(s).filter(x => x.y === 106).sort((a, z) => a.x - z.x); ok(l.map(x => +x.s).join() === five.join() && l.every((x, j) => near(V(x.x + x.w / 2), five[j])), `step ${i + 1}: the five numbers stand over their places`); }
});
// 第 10 步：換成 60 以後才報新的全距；盒子在 32 → 60 的路上一直沒動
ok([9.4, 9.5, 9.6].every(p => !texts(mid(p)).some(x => /全距/.test(x.s))) && new Set([9.3, 9.45, 9.62, 10].map(p => { const V = scale(mid(p)); return tags(mid(p), 'rect').filter(r => r.y === 120 && r.height === 62).map(r => [r.x, r.width]).join(); })).size === 1, 'step 10: no range while the dot is moving, box stays put');
{ const w = p => texts(mid(p)).map(x => x.s), big60 = p => cardAt(mid(p)).some(c => c.n === 60); ok([9.1, 9.2, 9.34].every(p => w(p).includes('尺變長了') && !big60(p) && w(p).includes('全距 32−2＝30')) && !w(9.4).includes('尺變長了') && big60(9.4) && !w(9.8).includes('沒變！'), 'step 10: the ruler grows first, then 32 becomes 60'); }
{ const s = draw(9), r = tags(s, 'rect').filter(q => q.y === 120 && q.height === 62 && q.fill !== 'none'), e = r[1].x + r[1].width, a = texts(s).find(x => x.s === '四分位距'), n = texts(s).find(x => x.s === '20−7＝13'); ok(a.x > e && a.x < e + 25 && Math.abs(n.x + n.w / 2 - (r[0].x + e) / 2) < 0.2, 'step 10: 四分位距 right beside the box, 20−7＝13 under it'); }
ok([2, 7, 12, 20, 32].every((x, i, a) => i === 0 || i === 4 || a[4] - a[3] > a[i] - a[i - 1]), 'the last part is the longest');
// 每一步停下來時，圖上的字（照畫的順序）要一模一樣
[
  '2 4 6 8 10 11 13 15 18 22 26 32 12 個同學做伏地挺身 一張卡＝一個人的次數',
  '2 4 6 8 10 11 13 15 18 22 26 32 直接拿中間兩張？ (11＋2)÷2＝6.5 還沒排隊，中間是 6.5 ✗',
  '2 4 6 8 10 11 13 15 18 22 26 32 小 大 從小排到大',
  '2 4 6 8 10 11 13 15 18 22 26 32 12 6 人 6 人 11 和 13 的中間 第 2 四分位數 就是中位數',
  '2 4 6 8 10 11 13 15 18 22 26 32 12 7 20 第 1 四分位數 第 2 四分位數 第 3 四分位數 6 和 8 的中間 18 和 22 的中間',
  '2 4 6 8 10 11 13 15 18 22 26 32 0 10 20 30 2 7 12 20 32 盒狀圖',
  '2 4 6 8 10 11 13 15 18 22 26 32 0 10 20 30 2 7 12 20 32 3 人 3 人 3 人 3 人 長度不是人數',
  '2 4 6 8 10 11 13 15 18 22 26 32 0 10 20 30 2 7 12 20 32 約 1 4 約 1 4 約 1 4 約 1 4 短＝擠在一起 長＝分得很開',
  '2 4 6 8 10 11 13 15 18 22 26 32 0 10 20 30 2 7 12 20 32 全距 32−2＝30 20−7＝13 四分位距',
  '2 4 6 8 10 11 13 15 18 22 26 60 0 10 20 30 40 50 60 2 7 12 20 60 全距 60−2＝58 20−7＝13 四分位距 沒變！'
].forEach((w, i) => { const g = texts(draw(i)).map(x => x.s.trim()).join(' '); ok(g === w, `step ${i + 1} words: ${g}`); });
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
