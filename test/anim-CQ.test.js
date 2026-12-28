// anim-CQ.test.js — 🎬 CQ 一次函數：一分鐘一分鐘加水重算 y；圖上的線從座標換回 (x, y)，量每格升多少、和 y 軸碰在哪（node 測試/anim-CQ.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CQ.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CQ:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = (i, now) => S.draw(Object.assign(A.stateAt(S, i), now == null ? {} : { p: i + now }), A.h), near = (a, b, e = 0.02) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y)), text = s => s.replace(/<[^>]*>/g, ' ');
const walk = (b, up, n) => { let y = b; for (let i = 0; i < n; i++) y += up; return y; };   // 從 b 出發，走 n 格，每格加 up
const XY = (x, y) => [(x - k.ox) / k.u, (k.oy - y) / k.uy];
// 圖上某個顏色的線：頭尾換回坐標 → 每格升多少、x＝0 的高度；中間每一點都要在同一條直線上
const line = (s, c) => [...s.matchAll(/<path d="(M[^"]*)" fill="none" stroke="([^"]*)" stroke-width="7"/g)].filter(m => m[2] === c && m[1].split('L').length > 30).map(m => { const p = m[1].slice(1).split('L').map(q => XY(...q.split(' ').map(Number))), a = p[0], b = p[p.length - 1], up = (b[1] - a[1]) / (b[0] - a[0]); return { up, y0: a[1] - up * a[0], straight: p.every(q => near(q[1], a[1] + up * (q[0] - a[0]), 0.02)) }; });
const isLine = (L, up, y0, m) => ok(L && L.straight && near(L.up, up) && near(L.y0, y0), `${m}: ${JSON.stringify(L)}`);

const ys = k.xs.map(x => walk(k.b, k.a, x));
ok(ys.join() === '1,3,5,7' && has(t[0], '1 公升水', '加 2 公升', 'y＝2x＋1') && has(t[2], ys.join('、'), '看起來') && !t.join('').includes('證明'), 'water: 1, 3, 5, 7');
// 圖上的字：[x, y, 字]；粗的實心線、圓點
const words = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(m => [+m[1], +m[2], m[3]]), segs = (s, c, w) => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].filter(m => m[5] === c && +m[6] === w).map(m => [XY(+m[1], +m[2]), XY(+m[3], +m[4])]);
const dots = (s, c, r) => [...s.matchAll(/transform="translate\(([\d.-]+) ([\d.-]+)\) scale\([\d.]+\)"><circle cx="0" cy="0" r="(\d+)" fill="([^"]*)"/g)].filter(m => m[4] === c && +m[3] === (r || 9)).map(m => XY(+m[1], +m[2])), at = (d, ...ps) => d.length === ps.length && d.every((p, i) => near(p[0], ps[i][0]) && near(p[1], ps[i][1]));
// 第 1 步：水箱高度
const layers = s => [...s.matchAll(/<rect x="78" y="([\d.]+)" width="200" height="([\d.]+)"/g)].map(m => +m[2] / k.l1);
{ const r = layers(draw(0)); ok(r.join() === '1,2,2,2' && r.reduce((a, b) => a + b) === ys[3], 'tank: 1＋2＋2＋2 ' + r); }
{ const n = layers(draw(0, 0.43)).reduce((a, b) => a + b); ok(near(n, 4, 0.01), 'tank half way: 1.5 minutes → 4: ' + n); }
[0.15, 0.35, 0.55, 0.76].forEach((e, x) => { const s = draw(0, e), w = words(s).filter(m => m[0] > 480 && m[0] < 510 && /^\d$/.test(m[2])).map(m => m[2]).join(); ok(w === `${x},${ys[x]}` && near(layers(s).reduce((a, b) => a + b), ys[x], 0.01), `tank stops at minute ${x}: ${w}`); });
ok(!words(draw(0, 0.22)).some(m => m[0] > 480 && m[0] < 510 && /^\d$/.test(m[2])), 'no number while the water is running');
{ const s = draw(0, 0.22); ok(s.includes(`width="16"`) && s.includes(`fill="${C.blue}"`) && [...s.matchAll(/<rect x="78"[^>]*fill="([^"]*)"/g)].every(m => m[1] === C.blueL), 'water is blue'); }
// 第 2 步：4 條箭頭各走各的；右邊從 1 出去兩條
{ const s = draw(1), a = [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="6"/g)].map(m => ({ L: +m[1] < 366, y: +m[2], bad: m[5] === C.no })), n = (L, bad) => a.filter(q => q.L === L && q.bad === bad); ok(n(true, false).length === 4 && new Set(n(true, false).map(q => q.y)).size === 4 && n(false, true).length === 2 && n(false, true)[0].y === n(false, true)[1].y && n(false, false).length === 2, 'step 2 arrows'); }
// 第 3 步：4 個點都在線上
{ const s = draw(2), d = dots(s, C.pur); ok(at(d, ...ys.map((y, x) => [x, y])), 'step 3: points ' + JSON.stringify(d)); isLine(line(s, C.pur)[0], 2, 1, 'step 3 line'); }
// 第 4 步：樓梯每一階往右 1、往上 2（箭頭的尾巴、頭從座標量）
{ const s = draw(3), h = segs(s, C.ink, 6), u = segs(s, C.pri, 7); ok(h.length === 3 && u.length === 3 && u.every((q, i) => near(q[0][0], i + 1) && near(q[0][1], ys[i]) && near(q[1][0], i + 1) && q[1][1] < ys[i + 1]) && h.every((q, i) => near(q[0][0], i) && near(q[0][1], ys[i])), 'step 4 stairs'); isLine(line(s, C.pur)[0], 2, 1, 'step 4 line'); }
ok(at(dots(draw(4), C.blue), [0, 1]) && has(t[4], '(0, 1)'), 'step 5: touches the y axis at (0, 1)');
// 第 6 步：放反
{ const s = draw(5); isLine(line(s, C.no)[0], 1, 2, 'wrong line'); isLine(line(s, C.pur)[0], 2, 1, 'right line stays'); ok(at(dots(s, C.no), [0, 2]) && walk(k.wr[1], k.wr[0], 3) === 5 && ys[3] === 7 && k.xs.filter(x => walk(2, 1, x) === ys[x]).join() === '1', 'starts at 2; the two lines only meet at x＝1'); }
// 第 7、8 步
isLine(line(draw(6), C.pur)[0], 2, k.b1, 'step 7: moved down'); ok(at(dots(draw(6), C.blue), [0, k.b1]) && k.xs.every(x => walk(k.b, 2, x) - walk(k.b1, 2, x) === 2) && has(t[6], '往下移 2 格'), 'step 7: every point 2 lower');
[[0.3, 1, 'y＝x＋1'], [0.62, -1, 'y＝−x＋1'], [1, 0, 'y＝1']].forEach(([e, up, f]) => { const s = draw(7, e); isLine(line(s, C.pur)[0], up, 1, 'step 8 at ' + e); const w = words(s).filter(m => m[0] > 366 && near(m[1], 104 + 50 * 0.36, 0.1)).map(m => m[2]).join(''); ok(w === f, 'step 8 formula: ' + w); });
ok(k.as.join() === '2,1,-1,0' && has(t[7], '變 1', '變 −1', '往右下', '變 0', '水平線'), 'step 8 text');
// 第 9、10 步：每格升多少一個一個試，只有 3 走 2 格會從 1 到 7
{ const s = draw(8), a = segs(s, C.ink, 6), b = segs(s, C.pri, 8), g = segs(s, C.ok, 6); ok(at(dots(s, C.pur), k.p1, k.p2) && a.length === 1 && near(a[0][0][0], 1) && b.length === 1 && near(b[0][0][0], 3) && near(b[0][0][1], 1) && near(g[0][1][1] - g[0][0][1], 3) && near(g[1][1][0] - g[1][0][0], 1) && near(g[1][0][1], 4), 'step 9: 2 across, 6 up, split into 3 and 3'); }
{ const up = []; for (let a = -10; a <= 10; a++) if (walk(k.p1[1], a, k.p2[0] - k.p1[0]) === k.p2[1]) up.push(a); const b = walk(k.p1[1], -up[0], k.p1[0]); ok(up.join() === '3' && k.a3 === 3 && b === -2 && k.b3 === b && walk(k.p1[1], 6, 2) !== 7 && walk(b, 3, 3) === 7, 'up 3 each, start at −2; 6 each would miss (3, 7)'); isLine(line(draw(9), C.pur)[0], 3, -2, 'step 10 line'); ok(at(dots(draw(9), C.blue), [0, -2]) && has(t[8], '往右 2 格', '升 6 格', '6÷2＝3') && has(t[9], 'b＝−2', 'y＝3x−2', '3×3−2＝7'), 'text 9～10'); }
{ const p = i => words(draw(i)).filter(m => m[2] === '(1, 1)').map(m => m.join()).join('|'); ok(p(8) && p(8) === p(9), '(1, 1) stays in the same place in steps 9 and 10'); }
// 每一步停下來：右邊的字一列一列接起來、坐標平面上的字（刻度不算），要跟這一步該有的一模一樣
{ const F = 'y＝2x＋1', want = [
    ['本來有 1|每分鐘加 2|x＝3分鐘|y＝7公升|' + F, '本來 1 ＋2 ＋2 ＋2'],
    ['xy|1|0|3|1|5|2|7|✗ 不是函數|1 對到兩個 y', 'x 0 1 2 3 y 1 3 5 7 ✓ 是函數 每個 x 一個 y'],
    [F + '|xy|01|13|25|37|連成直線', ''],
    [F + '|往右 1 格|往上 2 格|每次都一樣', '1 2 1 2 1 2'],
    [F + '|x＝0 的時候|高度是 1|碰到 y 軸', '(0, 1)'],
    [F + '|y＝x＋2|從 2 出發|每格升 1|2 和 1 放反 ✗', ''],
    [F + '|y＝2x−1|往下移 2 格|一樣斜', '−1'],
    ['改前面的數|y＝1|1→比較平|−1→往右下走|0→水平線|y 都一樣', '2 1 −1 0'],
    ['往右 2 格|升 6 格|6÷2＝3|每格升 3|每格升 6 ✗', '(1, 1) (3, 7) 2 6 3 3'],
    ['y＝3x−2|1＝3×1＋b|b＝−2|用 (3, 7) 檢查|3×3−2＝7 ✓', '(3, 7) (1, 1) (0, −2)']
  ], see = i => { const s = draw(i), W = words(s), cut = i > 1 ? W.findIndex(m => m[2] === 'x' && m[0] === 351) : -1, end = i > 1 ? W.findIndex(m => m[2] === 'O') : W.length, R = {}; W.filter(m => m[0] > 366).forEach(m => (R[m[1]] = R[m[1]] || []).push(m));
    return [Object.keys(R).sort((a, b) => a - b).map(y => R[y].sort((a, b) => a[0] - b[0]).map(m => m[2]).join('')).join('|'), W.slice(cut + (i > 1 ? 2 : 1), end).filter(m => m[0] < 366).map(m => m[2]).join(' ')]; };
  ok(want.length === S.steps.length, 'every step has expected words');
  want.forEach((w, i) => { const g = see(i); ok(g.join('／') === w.join('／'), `step ${i + 1} words: ${g.join('／')}`); }); }

// 練習
const [P, Q, W] = S.prac, one = (p, s) => p.opts[p.ans] === s, wrong = (p, xs) => xs.length === p.opts.length - 1 && xs.every(x => p.opts.indexOf(x) >= 0 && p.opts.indexOf(x) !== p.ans);
const say = d => (d < 0 ? '減少 ' : '增加 ') + Math.abs(d), f = x => P.calc.a * x + P.calc.b, ds = [-3, 0, 4].map(x => f(x + 1) - f(x));
ok(ds.every(d => d === ds[0]) && one(P, say(ds[0])) && wrong(P, [say(P.calc.b), say(-P.calc.a), say(f(1))]) && P.q.includes('−2x＋5'), 'prac 1: ' + say(ds[0]));
const pt = (x, y) => `(${A.h.n(x)}, ${A.h.n(y)})`, y0 = Q.calc.a * 0 + Q.calc.b;
ok(one(Q, pt(0, y0)) && wrong(Q, [pt(0, Q.calc.a), pt(y0, 0), pt(0, -y0)]) && Q.opts.every(o => Q.why.includes(o)), 'prac 2: ' + pt(0, y0));
const c = W.calc, up = []; for (let a = -20; a <= 20; a++) if (walk(c.p[1], a, c.q[0] - c.p[0]) === c.q[1]) up.push(a);
ok(up.length === 1 && W.ans[0] === up[0] && has(W.q, pt(...c.p), pt(...c.q)) && has(W.why, `寫 ${c.q[1] - c.p[1]} `, `寫 ${c.q[1] / c.q[0]} `) && ![6, 5].includes(up[0]), 'prac 3: ' + up);
ok(new Set(S.prac.filter(p => p.opts).map(p => p.ans)).size === 2, 'answers not in the same place');
console.log(`anim-CQ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
