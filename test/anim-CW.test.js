// anim-CW.test.js — 🎬 CW 平行線：角度全部從圖上的弧、線段座標量回來；練習用一度一度數的（node 測試/anim-CW.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CW.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CW:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 圖上有淡底的角：頂點、兩端 → 用向量算幾度
const wedges = s => [...s.matchAll(/<path d="M([\d.-]+) ([\d.-]+)A([\d.]+) [\d.]+ 0 0 [01] ([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => { const n = m.slice(1, 8).map(Number), o = [n[5], n[6]], a = [n[0] - o[0], n[1] - o[1]], b = [n[3] - o[0], n[4] - o[1]], d = v => Math.atan2(v[1], v[0]) * 180 / Math.PI; return { o, r: n[2], deg: Math.abs(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1])) * 180 / Math.PI, from: d(a), to: d(b), c: m[8] }; });
const at = (w, p) => near(w.o[0], p[0]) && near(w.o[1], p[1]);
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4], c: m[5], w: +m[6] }));
const slope = l => Math.atan2(l.y2 - l.y1, l.x2 - l.x1) * 180 / Math.PI;

// 兩線平行、斜線真的穿過兩個路口
{ const L = lines(draw(0)), par = L.filter(l => l.c === C.ink && Math.abs(l.x2 - l.x1) > 300), cut = L.find(l => l.c === C.pur); ok(par.length === 2 && par.every(l => l.y1 === l.y2), '兩條平行線');
  ok([k.P, k.Q].every(p => near((p[0] - cut.x1) * (cut.y2 - cut.y1), (p[1] - cut.y1) * (cut.x2 - cut.x1), 80)) && near(180 - slope(cut), k.d, 0.2), '斜線通過兩個路口，夾 70 度');
  ok([1, 2, 3, 4, 5, 6, 7, 8].every(n => draw(0).includes(`>${n}</text>`)), '8 個角都有號碼'); }
// 第 2 步：複製的路口推到底，4 個角都在下面路口，加起來一圈
{ const W = wedges(draw(1)); ok(W.length === 4 && W.every(w => at(w, k.Q)) && near(W.reduce((s, w) => s + w.deg, 0), 360, 2) && W.filter(w => near(w.deg, k.d)).length === 2, '推下去疊在下面的路口'); }
// 同位角：兩個角朝同一個方向；內錯角：朝相反方向；同側內角：兩個合成一直線
{ const [a, b] = wedges(draw(2)); ok(at(a, k.P) && at(b, k.Q) && [a, b].every(w => near(w.deg, 70)) && near(a.from, b.from) && near(a.to, b.to), '同位角 70 對 70'); }
{ const W = wedges(draw(3)), a = W.find(w => at(w, k.P)), b = W.find(w => at(w, k.Q)); ok(near(a.deg, 70) && near(b.deg, 70) && near(Math.abs(a.from - b.from), 180) && Math.sin(a.from * Math.PI / 180) > 0 && Math.sin(b.from * Math.PI / 180) < 0, '內錯角：都在兩線中間、方向相反'); }
{ const W = wedges(draw(4)), a = W.find(w => at(w, k.P)), q = W.filter(w => at(w, k.Q)); ok(near(a.deg, 110) && q.length === 2 && near(q[0].deg + q[1].deg, 180) && q.some(w => near(w.deg, 110)) && q.some(w => near(w.deg, 70)), '110 推下去和 70 拼成 180'); }
{ const q = wedges(draw(5)).filter(w => at(w, k.Q)), r = q.find(w => w.c === C.no); ok(near(r.deg - q.find(w => w.c === C.pri).deg, 40), '錯法：蓋上去多 40 度，不相等'); }
// 歪 10 度：70 對 80；第 8 步轉回來就平行
{ const W = wedges(draw(6)), low = lines(draw(6)).find(l => l.c === C.ink && Math.abs(l.x2 - l.x1) > 300 && l.y1 !== l.y2); ok(near(W.find(w => at(w, k.P)).deg, 70) && W.filter(w => at(w, k.Q)).length === 2 && near(W.find(w => at(w, k.Q) && w.c === C.no).deg, 80) && near(W.find(w => at(w, k.Q) && w.c === C.pri).deg, 70) && near(((slope(low) % 180) + 180) % 180, 10, 0.2) && draw(6).includes('>80°<'), '不平行：70 對 80'); ok(lines(draw(7)).filter(l => l.c === C.ink && Math.abs(l.x2 - l.x1) > 300).every(l => near(l.y1, l.y2, 0.1)) && !draw(7).includes('>80°<'), '同位角相等 → 平行'); }
// 折線：從三個點的座標量
{ const g = (p, q, r) => { const a = [p[0] - q[0], p[1] - q[1]], b = [r[0] - q[0], r[1] - q[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; }, right = p => [p[0] + 9, p[1]], left = p => [p[0] - 9, p[1]];
  ok(near(g(right(k.FA), k.FA, k.FB), 30, 1e-6) && near(g(right(k.FC), k.FC, k.FB), 45, 1e-6) && near(g(k.FA, k.FB, left(k.FB)), 30, 1e-6) && near(g(k.FC, k.FB, left(k.FB)), 45, 1e-6) && near(g(k.FA, k.FB, k.FC), 75, 1e-6), '折線 30、45、75');
  const W = wedges(draw(8)).filter(w => at(w, k.FB)); ok(W.length === 2 && near(W[0].deg, 30) && near(W[1].deg, 45), '兩個角搬到折點'); }
// 75° 要標在小的那一側：標籤的方向落在 FA、FC 兩邊夾的 75 度裡（另一側是 285 度）；大弧從一邊畫到另一邊
{ const g = (p, q, r) => { const a = [p[0] - q[0], p[1] - q[1]], b = [r[0] - q[0], r[1] - q[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
  [['75°', 8, 1], ['？', 8, 0.5]].forEach(([x, i, p]) => { const s = S.draw(Object.assign(A.stateAt(S, i), { fold: p }), A.h), m = new RegExp(`translate\\(([\\d.-]+) ([\\d.-]+)\\) scale\\([\\d.]+\\)"><text [^>]*>${x}<`).exec(s), w = m && [+m[1], +m[2]]; ok(w && near(g(k.FA, k.FB, w) + g(w, k.FB, k.FC), 75, 0.5), x + ' 標在哪一側'); });
  const arc = [...draw(8).matchAll(/<path d="M([\d.-]+) ([\d.-]+)A([\d.]+) [\d.]+ 0 0 [01] ([\d.-]+) ([\d.-]+)" fill="none"/g)].map(m => m.slice(1).map(Number)).find(m => m[2] > 100); ok(arc && near(g(k.FA, k.FB, arc), 0, 0.5) && near(g(k.FC, k.FB, arc.slice(3)), 0, 0.5), '大弧包住 30＋45'); }
// 鐵軌：垂直線段都一樣長
{ const V = lines(draw(9)).filter(l => l.x1 === l.x2 && l.w >= 4); ok(V.length === 6 && V.every(l => l.y2 - l.y1 === V[0].y2 - V[0].y1), '垂直距離都一樣'); }
ok(has(t[2], '70 度對 70 度') && has(t[4], '110 度', '70 度', '180 度') && has(t[6], '10 度', '70 度對 80 度') && has(t[8], '30 度', '45 度', '30＋45＝75'), '旁白的數字');

// 每一步停下來時，圖上的字一字不差
['1 2 3 4 5 6 7 8 2 個路口 8 個角',
  '完全疊合',
  '70° 70° 同位角 70°＝70°',
  '70° 70° 內錯角 70°＝70°',
  '110° 70° 110° 110°＋70° ＝180°',
  '110° 70° 多出一塊 110°＝70° ✗',
  '70° 80° 疊不起來 70°≠80°',
  '70° 70° 70°＝70° 兩線平行',
  '30° 45° 30° 45° 75° 30°＋45°＝75°',
  '每一條都一樣長'].forEach((w, i) => { const g = [...draw(i).matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 練習：一度一度試，找到合起來 180 度的
const find = f => { const r = []; for (let x = 0; x <= 180; x++) if (f(x)) r.push(x); return r; }, v = o => parseInt(o, 10), [P1, P2, P3] = S.prac;
const pick = (P, x, wrong) => { ok(v(P.opts[P.ans]) === x && P.opts.filter(o => v(o) === x).length === 1, '答案 ' + x); ok(wrong.length === P.opts.length - 1 && wrong.every(w => w !== x && P.opts.some(o => v(o) === w) && P.why.includes(w + ' 度是')), '錯選項 ' + wrong); };
{ const a = P1.calc.a; ok(P1.q.includes(a + ' 度')); pick(P1, find(x => x + a === 180)[0], [a, find(x => x + a === 90)[0], a + a]); }
{ const { a, b } = P2.calc; ok(has(P2.q, a + ' 度', b + ' 度')); pick(P2, find(x => x - a === b)[0], [b - a, find(x => x + a + b === 180)[0], b]); }
{ const { add, k: n } = P3.calc, f = x => [x + add, n * x], x = find(y => f(y)[0] + f(y)[1] === 180), e = find(y => f(y)[0] === f(y)[1]); ok(x.length === 1 && x[0] === P3.ans[0] && e[0] !== x[0] && has(P3.why, `寫 ${e[0]} 是`, `寫 ${n * x[0]} 是`), 'x＝40'); }
ok(new Set([P1.ans, P2.ans]).size === 2, '正解位置不一樣');
console.log(`anim-CW: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
