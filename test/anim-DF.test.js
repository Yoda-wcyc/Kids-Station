// anim-DF.test.js — 🎬 DF 特殊角：邊長、角度都從圖上的線量回來；根號用「平方以後的整數」比，不比小數（node 測試/anim-DF.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DF.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DF:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上的線：兩端、顏色、粗細、長度；某一步某個顏色最長的那一條
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6], len: Math.hypot(m[1] - m[3], m[2] - m[4]) }));
const side = (s, c, w = 4) => lines(s).filter(l => l.c === c && l.w >= w).sort((a, b) => b.len - a.len)[0] || { len: 0, p: [0, 0], q: [0, 0] };
const words = s => [...s.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|');
// '6√{3}' → 平方 108；'12' → 144；'√{3}' → 3
const sq = x => { const m = /^(\d*)(?:√\{(\d+)\})?$/.exec(x); return (m[1] === '' ? 1 : +m[1]) ** 2 * (m[2] ? +m[2] : 1); };
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
// 從圖上三條邊找出三個角：直角頂點＝藍、綠共用的點
const tri = (s, i = 0) => { const c = [C.blue, C.ok, C.pri].map(x => lines(s).filter(l => l.c === x && l.w >= 5)[i]), eq = (a, b) => near(a[0], b[0], 0.3) && near(a[1], b[1], 0.3), com = (x, y) => [x.p, x.q].find(a => [y.p, y.q].some(b => eq(a, b)));
  const [b, g, o] = c, R = com(b, g), X = com(b, o), Y = com(g, o); return { len: c.map(x => x.len), blueOpp: deg(Y, R, X), greenOpp: deg(X, R, Y), right: deg(R, X, Y) }; };
// 正方形剪一半
{ const a = tri(draw(1)), u = k.us; ok(near(a.right, 90, 0.2) && near(a.blueOpp, 45, 0.2) && near(a.greenOpp, 45, 0.2) && near(a.len[0] / u, 10, 0.02) && near((a.len[2] / u) ** 2, 200, 0.6), '45-45-90、斜邊平方 200: ' + JSON.stringify(a));
  const b = tri(draw(2)); ok(near(b.len[0] / u, 5, 0.02) && near((b.len[2] / u) ** 2, 50, 0.4) && near(b.blueOpp, 45, 0.2), '邊長 5');
  ok(sq('10√{2}') === 10 * 10 + 10 * 10 && sq('5√{2}') === 5 * 5 + 5 * 5 && sq('√{2}') === 1 + 1 && has(t[1], '＝200', '10√{2}') && has(t[2], '5√{2}', '1：1：√{2}'), '10√2、5√2'); }
// 正三角形剪一半
{ const s = draw(5), a = tri(s), u = k.ut; ok(near(a.right, 90, 0.3) && near(a.blueOpp, 30, 0.3) && near(a.greenOpp, 60, 0.3) && near(a.len[0] / u, 5, 0.02) && near(a.len[2] / u, 10, 0.02) && near((a.len[1] / u) ** 2, 75, 0.5), '30-60-90、高平方 75: ' + JSON.stringify(a));
  const c = lines(draw(4)).filter(l => l.c === C.pri && l.w >= 5); ok(c.length === 2 && near(c[0].len, c[1].len, 0.2), '兩半的斜邊一樣長');
  ok(sq('5√{3}') === 10 * 10 - 5 * 5 && has(t[5], '＝75', '5√{3}') && has(t[6], '5：5√{3}：10', '1：√{3}：2') && sq('5√{3}') === sq('5') * sq('√{3}') && 10 === 5 * 2, '5√3、÷5'); }
ok(sq('√{3}') < sq('2') && 1 + 3 === 4 && 1 + 4 !== 3 && 173 * 173 < 30000 && 174 * 174 > 30000 && has(t[7], '1：2：√{3}', '1.73'), '√3 比 2 小；1：2：√3 不合畢氏定理');
{ const r = [C.ok, C.pri].map(c => side(draw(7), c, 14).len); ok(r.every(x => x > 100) && near(r[0] / r[1], Math.sqrt(3) / 2, 0.003), '兩條長條照比例: ' + r); }
// 三角比：最後一張圖兩個三角形
{ const s = draw(8), a = tri(s, 0), b = tri(s, 1); ok(near(a.len[0] / a.len[2], 0.5, 0.002) && near((a.len[1] / a.len[2]) ** 2, 3 / 4, 0.003) && near(b.len[0] / b.len[1], 1, 0.002) && near(b.blueOpp, 45, 0.2) && has(t[8], 'sin 30°＝[[1/2]]', 'sin 60°＝[[√{3}/2]]', 'tan 45°＝1'), 'sin30、sin60、tan45'); }
// 圖上的字（照畫的順序，根號記成 √）要跟該有的一模一樣：每一步停下來驗一次，演到一半（p＝0.5、1.5…）再驗一次
{ const want = [
    '45°|45°|90°|10|10|正方形|剪一半|直角三角形|45°|45°|90°',
    '45°|45°|90°|10|10|10|√|2|10|2|＋|10|2|＝200|斜邊|√|200|＝|10|√|2',
    '5|5|5|√|2|10|：|10|：|10|√|2|5|：|5|：|5|√|2|都是|1|：|1|：|√|2',
    '60°|30°|10|10|正三角形|剪一半|直角三角形|30°|60°|90°',
    '60°|30°|10|10|5|5|兩半全等|底各是 5|30°|對面|＝斜邊的一半',
    '60°|30°|10|5|5|√|3|10|2|−|5|2|＝75|高|√|75|＝|5|√|3',
    '60°|30°|10|5|5|√|3|30°|5|60°|5|√|3|90°|10|都除以 5|1|：|√|3|：|2',
    '60°|30°|1|2|√|3|1：2：|√|3| ✗|√|3| 約 1.73|2|1|：|√|3|：|2|✓',
    '45°|60°|30°|1|√|3|2|1|1|√|2|sin|30°|＝|1|2|sin|60°|＝|√|3|2|tan|45°|＝|1'
  ], half = [
    '10|10|正方形|剪一半',
    '45°|45°|90°|10|10|？|10|2|＋|10|2|＝200',
    '5|5|5|√|2|10|：|10|：|10|√|2',
    '10|10|10|正三角形|剪一半',
    '斜邊都是 10|高共用|都有直角',
    '60°|30°|10|5|？|10|2|−|5|2|＝75',
    '60°|30°|10|5|5|√|3|30°|5|60°|5|√|3|90°',
    '60°|30°|1|√|3|2|1：2：|√|3| ✗|√|3| 約 1.73|2',
    '45°|60°|30°|1|√|3|2|1|1|√|2|sin|30°|＝|1|2|sin|60°|＝|√|3|2'
  ], see = st => [...S.draw(st, A.h).matchAll(/<text[^>]*>([^<]*)<|<path d=\"M[\d. -]+L[\d. -]+L[\d. -]+L[\d. -]+H[\d.]+\"/g)].map(m => m[1] == null ? '√' : m[1]).join('|');
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(see(A.stateAt(S, i)) === w, `第 ${i + 1} 步圖上的字：${see(A.stateAt(S, i))}`));
  half.forEach((w, i) => ok(see({ p: i + 0.5 }) === w, `第 ${i + 1} 步演到一半的字：${see({ p: i + 0.5 })}`)); }

// 練習：平方以後比
const [P, Q, W] = S.prac, one = (p, n) => sq(p.opts[p.ans]) === n && p.opts.filter(x => sq(x) === n).length === 1, h = P.calc.hyp, g = Q.calc.hyp;
ok(one(P, h * h - (h / 2) ** 2) && [h * h / 4, h * h * 3, h * h / 2].every(n => P.opts.some(x => sq(x) === n && P.why.includes(x))) && P.q.includes('斜邊長 12'), '練習 1：6√3；錯的是 6、12√3、6√2');
ok(one(Q, g * g / 2) && [(g / 2) ** 2, g * g * 2].every(n => Q.opts.some(x => sq(x) === n && Q.why.includes(x))) && Q.why.includes('＝32＋32＝64＝8^{2}') && sq('4√{2}') === 32, '練習 2：4√2');
ok(W.ans[0] * 2 === W.calc.hyp && sq('20√{3}') + W.ans[0] ** 2 === W.calc.hyp ** 2 && has(W.q, '30°', '40 公尺') && W.why.includes('20√{3}'), '練習 3：20');
ok(P.ans !== Q.ans, '正解位置不同');
console.log(`anim-DF: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
