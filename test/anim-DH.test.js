// anim-DH.test.js — 🎬 DH 切線：交點個數從圖上數、切點用內積檢查垂直、切線段長從圖上量；兩個角拼起來真的 180 度（node 測試/anim-DH.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DH.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DH:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上的線：兩端、顏色、粗細、長度；某一步某個顏色最長的那一條
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6], len: Math.hypot(m[1] - m[3], m[2] - m[4]) }));
const side = (s, c, w = 4) => lines(s).filter(l => l.c === c && l.w >= w).sort((a, b) => b.len - a.len)[0] || { len: 0, p: [0, 0], q: [0, 0] };
const words = s => [...s.matchAll(/<text[^>]*>([^<]*)</g)].map(m => m[1]).join('|');
const dots = s => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="8" fill="var\(--an-(?:pur|pri),/g)].map(m => [+m[1], +m[2]]), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// 步 1：停在每一站，數紅點；紅點真的在圓上也在直線上
[[0.3, 2], [0.6, 1], [1, 0]].forEach(([m, n]) => { const s = S.draw({ p: m }, A.h), d = dots(s), x = lines(s).filter(l => l.c === C.blue).pop().p[0]; ok(d.length === n && d.every(p => near(dist(p, k.k), k.k[2], 0.2) && near(p[0], x, 0.1)), `第 ${m} 站 ${n} 個交點`); const g = (x - k.k[0]) - k.k[2]; ok(n === 2 ? g < -1 : n === 1 ? near(g, 0, 0.1) : g > 1, '距離和半徑比: ' + g); });
{ const s = draw(1); ok(dots(s).length === 3 && ['＜', '＝', '＞'].every(x => words(s).includes(`距離|${x}|半徑`)), '三個小圖一共 2＋1＋0 個交點'); const v = lines(s).filter(l => l.c === C.pri).map(l => l.len), g = lines(s).filter(l => l.c === C.ok).map(l => l.len); ok(v.length === 3 && near(v[0], 34) && near(v[1], 68) && near(v[2], 102) && g.length === 3 && g.every(x => near(x, 68)), '距離是半徑的 1/2、1、3/2: ' + v + '／' + g); }
{ const s = draw(0), l = lines(s).filter(x => x.c === C.blue), T = k.k[0] + k.k[2]; ok(l.length === 2 && near(l[0].p[0], T, 0.1) && s.includes(`<circle cx="${T}" cy="${k.k[1]}" r="7"`), '第 1 步停格：切線的位置留著淡線和切點'); }
[0, 1, 2, 3].forEach(i => ok(!draw(i).includes('--an-no,') && !draw(i).includes('--an-t-no,'), `第 ${i + 1} 步沒有錯的東西，不用紅色`));
// 步 3：Q 走到哪裡都比 T 遠；步 4：OT 垂直切線
{ const ys = []; for (let i = 1; i <= 40; i++) { const s = S.draw({ p: 2 + i / 40 }, A.h), Q = dots(s)[0]; if (!Q) continue; ys.push(Q[1]); ok(dist(Q, k.k) > k.k[2] + 0.1 && near(Q[0], side(s, C.blue).p[0], 0.1), 'Q 在切線上、在圓外 ' + i); } ok(ys.length > 30 && Math.min(...ys) < k.k[1] - 100 && Math.max(...ys) > k.k[1] + 100, 'Q 真的從上面跑到下面'); }
{ const s = draw(3), o = side(s, C.ok), l = side(s, C.blue); ok(near(o.len, k.k[2], 0.1) && (o.q[0] - o.p[0]) * (l.q[0] - l.p[0]) + (o.q[1] - o.p[1]) * (l.q[1] - l.p[1]) === 0, 'OT 垂直切線'); }
// 步 5～8：圓外一點
const tan = (s, i = 0) => { const a = lines(s).filter(l => l.c === C.blue && l.w === 8)[i], r = lines(s).filter(l => l.c === C.ok && l.w === 8)[i]; return { pa: a.len / k.u, r: r.len / k.u, same: dist(a.q, r.q) < 0.2, dot: ((a.p[0] - a.q[0]) * (r.p[0] - r.q[0]) + (a.p[1] - a.q[1]) * (r.p[1] - r.q[1])) / a.len / r.len }; };
[4, 5, 6, 7].forEach(i => { const s = draw(i), a = tan(s), op = side(s, C.pri).len / k.u; ok(near(a.pa, 12, 0.02) && near(a.r, 9, 0.02) && near(op, 15, 0.02) && a.same && Math.abs(a.dot) < 0.002, `步 ${i + 1} PA＝12、直角在 A: ${JSON.stringify(a)}`); });
{ const b = tan(draw(7), 1); ok(near(b.pa, 12, 0.02) && near(b.r, 9, 0.02) && b.same && Math.abs(b.dot) < 0.002, 'PB＝12、直角在 B'); }
ok(12 * 12 === 15 * 15 - 9 * 9 && 15 * 15 + 9 * 9 === 306 && 175 * 175 > 30600 && 174.5 ** 2 < 30600 && 306 > 15 * 15 && has(t[5], '306', '17.5') && has(t[6], '＝144', '＝12') && has(t[7], 'PA＝PB＝12'), '數字；錯法比斜邊長');
{ const s = draw(5), r = side(s, C.no), o = side(s, C.pri); ok(near((r.len / o.len) ** 2, 306 / 225, 0.005) && near(r.p[0], o.q[0], 0.1) && r.q[0] < o.p[0] - 30, '紅棒照比例：右邊對齊 P，左邊超過 O'); }
// 步 9：兩個扇形的角度加起來 180，拼成的半圓沒有縫
{ const w = [...draw(8).matchAll(/<path d="M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)A[\d.]+ [\d.]+ 0 \d 1 ([\d.-]+) ([\d.-]+)Z"/g)].map(m => { const [a, b, c, d, e, f] = m.slice(1).map(Number), x = Math.atan2(d - b, c - a), y = Math.atan2(f - b, e - a); return { v: [a, b], s: [c, d], e: [e, f], g: ((y - x) * 180 / Math.PI + 720) % 360 }; });
  ok(w.length === 4 && near(w[0].g + w[1].g, 180, 0.6) && near(w[2].g + w[3].g, 180, 0.6) && near(w[0].g, w[2].g, 0.8), '兩個角加起來 180: ' + w.map(x => x.g)); ok(dist(w[2].v, w[3].v) < 0.2 && dist(w[3].e, w[2].s) < 0.3 && near(w[3].s[1], w[2].e[1], 0.3), '搬過去剛好拼成一直線'); }
// 每一步停下來、和動到一半（一半的時間）：圖上所有的字照畫的順序接起來，要一模一樣
{ const words = p => [...S.draw({ p }, A.h).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' '), want = [
    'O 切點 切線 碰到 2 點 碰到 1 點 碰到 0 點',
    '2 點 距離 ＜ 半徑 1 點 距離 ＝ 半徑 0 點 距離 ＞ 半徑',
    'O T Q OT＝半徑 OQ 多一截 OT 最短',
    'O T 最短的那段 一定垂直 OT⊥切線',
    '9 ？ O P A 15 切線段 PA＝？',
    '9 O P A 斜邊 15 17.5 15 2 ＋9 2 ＝306 PA 約 17.5 ✗ 比斜邊還長',
    '9 O P A 斜邊 15 12 15 2 −9 2 ＝144 PA＝ 144 PA＝12',
    '9 B O P A 12 12 OA＝OB OP 共用 都有直角 全等 PA＝PB＝12',
    'B O P A 四個角 360° 兩個直角 180° ∠P ＋ ∠AOB ＝180°'
  ], half = [
    'O 碰到 2 點',
    '2 點 距離 ＜ 半徑 1 點 0 點',
    'O T Q OT＝半徑 OQ 多一截',
    'O T 最短的那段',
    'O P 15',
    '9 O P A 斜邊 15 15 2 ＋9 2 ＝306 PA 約 17.5 ✗',
    '9 O P A 斜邊 15 15 2 −9 2 ＝144 PA＝ 144',
    '9 B O P A 12 OA＝OB OP 共用',
    'B O P A 四個角 360° 兩個直角 180°'
  ];
  ok(want.length === S.steps.length && half.length === S.steps.length, '每一步都有對');
  want.forEach((x, i) => { ok(words(i + 1) === x, `第 ${i + 1} 步停下來的字：${words(i + 1)}`); ok(words(i + 0.5) === half[i], `第 ${i + 1} 步一半的字：${words(i + 0.5)}`); }); }
// 練習
const root = n => { let i = 0; while (i * i < n) i++; return i * i === n ? i : NaN; }, [P, Q, W] = S.prac, p = P.calc;
ok(+P.opts[P.ans] === root(p.op ** 2 - p.r ** 2) && P.opts.includes(String(p.op - p.r)) && P.opts.includes(`√{${p.op ** 2 + p.r ** 2}}`) && Number.isNaN(root(353)) && has(P.why, '＝225', '＝15'), '練習 1：15');
ok(parseInt(Q.opts[Q.ans]) === 360 - 90 - 90 - Q.calc.p && Q.opts.includes(Q.calc.p + '°') && Q.opts.includes(2 * Q.calc.p + '°'), '練習 2：130');
ok(W.calc.d === W.calc.r && W.opts[W.ans] === '1 個', '練習 3：1 個');
ok(new Set(S.prac.map(x => x.ans)).size === 3 && S.prac.every(x => new Set(x.opts).size === 3), '正解位置不同');
console.log(`anim-DH: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
