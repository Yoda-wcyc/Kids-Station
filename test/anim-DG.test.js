// anim-DG.test.js — 🎬 DG 弦心距：弦的兩端真的在圓上、垂足真的在正中間，弦長和弦心距從圖上量回來；整數一個一個試（node 測試/anim-DG.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DG.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DG:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上的線：兩端、顏色、粗細、長度；某一步某個顏色最長的那一條
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6], len: Math.hypot(m[1] - m[3], m[2] - m[4]) }));
const side = (s, c, w = 4) => lines(s).filter(l => l.c === c && l.w >= w).sort((a, b) => b.len - a.len)[0] || { len: 0, p: [0, 0], q: [0, 0] };
const words = s => [...s.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|');
const root = n => { let i = 0; while (i * i < n) i++; return i * i === n ? i : NaN; };   // 一個一個試，不是平方數就 NaN
const D = p => Math.hypot(p[0] - k.o[0], p[1] - k.o[1]) / k.u;
const chord = s => { const v = lines(s).filter(l => l.c === C.blue && l.w >= 5 && l.p[1] === l.q[1]).sort((a, b) => b.len - a.len)[0]; return { len: v.len / k.u, d: (v.p[1] - k.o[1]) / k.u, on: near(D(v.p), k.r, 0.02) && near(D(v.q), k.r, 0.02), mid: near((v.p[0] + v.q[0]) / 2, k.o[0], 0.1) }; };
[[0, 24, 5], [2, 24, 5], [4, 24, 5], [5, 10, 12], [6, 26, 0]].forEach(([i, len, d]) => { const c = chord(draw(i)); ok(near(c.len, len, 0.03) && near(c.d, d, 0.03) && c.on && c.mid && (d === 0 ? len === 2 * k.r : 2 * root(k.r ** 2 - d * d) === len), `步 ${i + 1}：弦 ${len}、弦心距 ${d}: ${JSON.stringify(c)}`); });
// 途中也一直在圓上、一直平分
for (let i = 0; i <= 24; i++) [5, 6].forEach(n => { const c = chord(S.draw({ p: n + i / 24 }, A.h)); ok(c.on && c.mid && near(c.len, 2 * Math.sqrt(k.r ** 2 - c.d ** 2), 0.03), `第 ${n + 1} 步途中 ${i}: ${JSON.stringify(c)}`); });
// 對摺：翻過去的半圓剛好蓋住左半邊
{ const s = draw(1), p = /<path d="M([^"]*)Z" fill="var\(--an-priL/.exec(s)[1].split('L').map(x => x.split(' ').map(Number)); ok(p.length === 25 && p.every(x => x[0] <= k.o[0] + 0.1 && near(D(x), k.r, 0.02)), '摺好以後右半圓在左邊的圓上'); }
// 全等：三組對應的邊
{ const s = draw(2), o = lines(s).filter(l => l.c === C.ok && l.w >= 5); ok(o.length === 2 && near(o[0].len, o[1].len, 0.1) && near(o[0].len / k.u, 13, 0.02) && has(t[2], '看起來還不夠', '全等'), 'OA＝OB＝13'); }
ok(13 * 13 - 24 * 24 < 0 && words(draw(3)).includes('−407') && 13 * 13 - 24 * 24 === -407, '錯法是負的');
ok(has(t[4], '24÷2＝12', '＝25', '是 5') && root(25) === 5 && has(t[5], '12', '10') && has(t[6], '26'), '旁白的數字');
{ const s = draw(7), v = lines(s).filter(l => l.c === C.blue && l.w >= 6 && l.p[1] === l.q[1]).map(l => [(l.p[1] - k.o[1]) / k.u, l.len / k.u]); ok(v.length === 3 && v.every(([d, l], i) => near(d, [0, 5, 12][i], 0.03) && near(l, [26, 24, 10][i], 0.03)) && has(t[7], '0、5、12', '26、24、10'), '三條: ' + v); }
// 每一步停下來、和動到一半（一半的時間）：圖上所有的字照畫的順序接起來，要一模一樣
{ const words = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '), want = [
    '13 O A B 24 ？ 弦心距 有多長？',
    'O A B 看起來 剛好疊在一起',
    'O A B M OA＝OB OM 共用 M 是直角 全等 AM＝BM',
    'O A B 13 半條 底用 24 ✗ 13 2 −24 2 ＝−407 底只有半條弦',
    'O A B 13 12 12 5 24÷2＝12 13 2 −12 2 ＝25 弦心距 5',
    'O A B 13 12 5 5 10 13 2 −12 2 ＝25 半條弦 5 5×2＝10',
    'O A B 26 弦心距 0 直徑 26 最長的弦',
    '0 26 5 24 12 10 O 弦心距 弦長 越近，弦越長'
  ], half = [
    '13 O A B 24',
    'O A',
    'O A B M OA＝OB OM 共用',
    'O A B 13 底用 24 ✗ 13 2 −24 2 ＝−407',
    'O A B 13 12 12 ？ 24÷2＝12 13 2 −12 2 ＝25',
    'O A B 13 12 13 2 −12 2',
    'O A B',
    '0 26 5 24 O 弦心距 弦長'
  ];
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((x, i) => { ok(words(i + 1) === x, `第 ${i + 1} 步停下來的字：${words(i + 1)}`); ok(words(i + 0.5) === half[i], `第 ${i + 1} 步一半的字：${words(i + 0.5)}`); }); }
// 練習
const [P, Q, W] = S.prac, n = x => +x, one = (p, a) => n(p.opts[p.ans]) === a && p.opts.filter(x => n(x) === a).length === 1, p = P.calc, q = Q.calc, w = W.calc, hv = root(p.r ** 2 - p.d ** 2);
ok(one(P, 2 * hv) && P.opts.includes(String(hv)) && P.opts.includes(String(p.r - p.d)) && has(P.why, '＝225', '＝30') && has(P.q, '半徑是 17', '弦心距是 8') && p.r + p.d !== 2 * hv, '練習 1：30');
ok(one(Q, root((q.chord / 2) ** 2 + q.d ** 2)) && Q.opts.includes(String(q.chord / 2 + q.d)) && Q.opts.includes(String(q.chord)) && has(Q.why, '＝225', '＝15'), '練習 2：15');
{ const l = w.ds.map(d => w.r * w.r - d * d); ok(l.indexOf(Math.max(...l)) === W.ans && l[1] < l[0] && l[1] > l[2] && w.ds.every((d, i) => W.opts[i].includes(' ' + d + ' ')), '練習 3：半條弦的平方 ' + l); }
ok(new Set(S.prac.map(x => x.ans)).size === 3, '正解位置不同');
console.log(`anim-DG: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
