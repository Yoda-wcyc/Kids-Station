// anim-DE.test.js — 🎬 DE 三角比：三個三角形的邊長從圖上的線量回來，再用整數交叉相乘比（node 測試/anim-DE.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DE.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DE:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上的線：兩端、顏色、粗細、長度；某一步某個顏色最長的那一條
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6], len: Math.hypot(m[1] - m[3], m[2] - m[4]) }));
const side = (s, c, w = 4) => lines(s).filter(l => l.c === c && l.w >= w).sort((a, b) => b.len - a.len)[0] || { len: 0, p: [0, 0], q: [0, 0] };
const words = s => [...s.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('');
const same = (a, b, c, d) => a * d === b * c;   // a/b＝c/d
// 步 1～4：圖上量邊長
{ const s = draw(0), u = k.u.one, m = [side(s, C.blue), side(s, C.ok), side(s, C.pri)].map(l => l.len / u);
  ok(near(m[0], 3, 0.02) && near(m[1], 4, 0.02) && near(m[2], 5, 0.02), '3-4-5 照比例畫: ' + m); }
{ const s = draw(2), u = k.u.many, v = lines(s).filter(l => l.c === C.blue && l.p[0] === l.q[0]).map(l => Math.round(l.len / u)).filter((x, i, a) => a.indexOf(x) === i).sort((a, b) => a - b), h = side(s, C.pri).len / u, b = side(s, C.ok).len / u;
  ok(v.join() === '3,6,9' && near(h, 15, 0.05) && near(b, 12, 0.05), '放大 1、2、3 倍: ' + v + ' ' + h);
  ok(k.ks.every(n => { const o = 3 * n, a = 4 * n, c = 5 * n; return o * o + a * a === c * c && same(o, c, 3, 5) && words(s).includes(`${o}÷${c}＝0.6`); }), '三個都是直角三角形、比值一樣，算式都在圖上'); }
// 放大的途中，比值也一直是 0.6
for (let z = 0; z <= 20; z++) { const st = A.stateAt(S, 2); st.p = 2 + z / 20; const s = S.draw(st, A.h), o = side(s, C.blue), h = side(s, C.pri); ok(near(o.len / h.len, 0.6, 0.005), 'p=' + st.p + ' 比值 ' + o.len / h.len); }
ok(!same(9, 5, 3, 5) && has(t[3], '相似', '約掉'), '只乘對邊就會變 3 倍，不等於 3/5');
// 步 5：底不變、角變大、比值變大
{ const s = draw(4), o = side(s, C.blue).len / k.u.wide, a = side(s, C.ok).len / k.u.wide, h = side(s, C.pri).len / k.u.wide;
  ok(near(o, 4, 0.02) && near(a, 4, 0.02) && Math.round(o / h * 100) === 71 && 2 * 71 * 71 > 10000 - 100 && has(t[4], '0.71') && words(s).includes('0.71'), '底 4 高 4: ' + o / h); }
// 步 6：三個比；步 7：換到 B，對邊是水平的那一條
ok(['sinA', 'cosA', 'tanA', '對邊', '鄰邊', '斜邊'].every(x => words(draw(5)).includes(x)), '三個名字');
{ const s = draw(6), o = side(s, C.blue), h = side(s, C.pri); ok(o.p[1] === o.q[1] && near(o.len / h.len, 4 / 5, 0.003) && has(t[6], '[[4/5]]') && !same(3, 5, 4, 5), '角 B 的對邊是 4: ' + o.len / h.len); }
// 步 8：樹高（地面 8、高照比例）
{ const s = draw(7), o = side(s, C.blue).len / k.u.tree, a = side(s, C.ok).len / k.u.tree; ok(near(a, 8, 0.03) && near(o, 6, 0.03) && same(6, 8, 3, 4) && k.tall === 6 && has(t[7], '8 公尺', '＝6 公尺'), '樹高 ' + o); }
// 圖上的字（照畫的順序，根號記成 √）要跟該有的一模一樣：每一步停下來驗一次，演到一半（p＝0.5、1.5…）再驗一次
{ const want = [
    'A|3|對邊 3|4|鄰邊 4|5|斜邊 5',
    'A|3|4|5|對邊|÷|斜邊|3|÷|5|＝|0.6',
    'A|3|6|9|15|3|÷|5|＝|0.6|6|÷|10|＝|0.6|9|÷|15|＝|0.6|都是 0.6',
    'A|3|6|9|15|角 A 共用|都有直角|三個都相似|3×3|5×3|＝|3|5|還是 0.6',
    'A|4|4|3|÷|5|＝|0.6|角 A 變大|約 0.71|比值變了',
    'A|對邊|鄰邊|斜邊|sin|A|＝|對邊|斜邊|cos|A|＝|鄰邊|斜邊|tan|A|＝|對邊|鄰邊',
    'A|B|鄰邊 3|對邊 4|斜邊 5|sin|B＝|3|5|✗|B|的對面是|4|sin|B＝|4|5|✓',
    'A|8 公尺|6|tan|A|＝|3|4|樹高|＝|8|×|3|4|＝|6 公尺'
  ], half = [
    'A|3|對邊 3',
    'A|3|4|5|對邊|÷|斜邊|3|5',
    'A|3|6|10|3|÷|5|＝|0.6|6|÷|10|＝|0.6',
    'A|3|6|9|15|角 A 共用|都有直角|三個都相似|3×3|5×3',
    'A|4|3|÷|5|＝|0.6|角 A 變大',
    'A|對邊|鄰邊|斜邊|sin|A|＝|對邊|斜邊|cos|A|＝|鄰邊|斜邊',
    'A|B|對邊 3|鄰邊 4|斜邊 5|sin|B＝|3|5|✗',
    'A|8 公尺|？|tan|A|＝|3|4'
  ], see = st => [...S.draw(st, A.h).matchAll(/<text[^>]*>([^<]*)<|<path d=\"M[\d. -]+L[\d. -]+L[\d. -]+L[\d. -]+H[\d.]+\"/g)].map(m => m[1] == null ? '√' : m[1]).join('|');
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(see(A.stateAt(S, i)) === w, `第 ${i + 1} 步圖上的字：${see(A.stateAt(S, i))}`));
  half.forEach((w, i) => ok(see({ p: i + 0.5 }) === w, `第 ${i + 1} 步演到一半的字：${see({ p: i + 0.5 })}`)); }

// 練習
const fr = x => /^\[\[(\d+)\/(\d+)\]\]$/.exec(x).slice(1).map(Number), [P, Q, W] = S.prac;
const one = (p, a, b) => p.opts.filter(x => same(...fr(x), a, b)).length === 1 && same(...fr(p.opts[p.ans]), a, b), p = P.calc, q = Q.calc, w = W.calc;
ok(p.opp ** 2 + p.adj ** 2 === p.hyp ** 2 && one(P, p.opp, p.hyp) && [[p.adj, p.hyp], [p.opp, p.adj], [p.hyp, p.opp]].every(([a, b]) => P.opts.includes(`[[${a}/${b}]]`) && P.why.includes(`[[${a}/${b}]]`)) && has(P.q, '5 和 12', '13'), '練習 1');
ok(one(Q, q.opp * q.k, q.hyp * q.k) && Q.opts.some(x => same(...fr(x), q.opp * q.k, q.hyp)) && Q.opts.some(x => same(...fr(x), q.opp, q.hyp * q.k)) && has(Q.why, '[[9/5]]', '[[1/5]]', '[[9/15]]'), '練習 2');
ok(W.ans[0] * w.hyp === w.go * w.opp && w.go * w.adj / w.hyp === 40 && W.ans[0] ** 2 + 40 ** 2 === w.go ** 2 && has(W.why, '寫 40') && has(W.q, '0.6', '50 公尺'), '練習 3：30，錯的 40 是水平');
ok(P.ans !== Q.ans, '正解位置不同');
console.log(`anim-DE: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
