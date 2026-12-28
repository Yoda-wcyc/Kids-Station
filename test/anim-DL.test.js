// anim-DL.test.js — 🎬 DL 外心：從圖上的三角形、圓、線的位置重新量長度和角度（node 測試/anim-DL.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DL.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DL:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = (i, t) => S.draw({ p: i - 1 + (t == null ? 1 : t) }, A.h), has = (s, ...x) => x.every(y => s.includes(y));   // draw(1)＝第 1 步停下來；draw(2, 0.5)＝第 2 步演到一半
const near = (a, b, e = 0.4) => Math.abs(a - b) <= e, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
// 從 svg 字串找圖形
const esc = s => s.replace(/[()]/g, '\\$&');
const polys = (s, c, w) => [...s.matchAll(new RegExp(`<path d="M([\\d. L-]+)Z" fill="[^"]*" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const circs = (s, a) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)" stroke="([^"]*)"/g)].map(m => ({ p: [+m[1], +m[2]], r: +m[3], f: m[4], c: m[5] })).filter(a);
const lines = (s, c, w) => [...s.matchAll(new RegExp(`<line x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
const off = (p, [a, b]) => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / dist(a, b);   // 點到直線
const inside = (p, [a, b, c]) => { const s = (x, y) => Math.sign((y[0] - x[0]) * (p[1] - x[1]) - (y[1] - x[1]) * (p[0] - x[0])); return s(a, b) === s(b, c) && s(b, c) === s(c, a); };
const tri = s => polys(s, C.ink, 5)[0], station = s => pops(s, C.ok)[0], ring = s => circs(s, x => x.f === 'none' && x.c === C.blue)[0];
// 車站、錯的點用 h.pop 畫：位置在外面那層 translate
function pops(s, f) { return [...s.matchAll(new RegExp(`<g transform="translate\\(([\\d.-]+) ([\\d.-]+)\\) scale\\(1\\.000\\)"><circle cx="0" cy="0" r="(?:24|11)" fill="${esc(f)}"`, 'g'))].map(m => [+m[1], +m[2]]); }
const bars = s => [...s.matchAll(/<rect x="460" [^>]*? width="([\d.]+)" height="28"/g)].map(m => +m[1]);

// 主角：13、14、15（DL、DM、DN 同一個）
{ const T = tri(draw(1)), u = dist(T[0], T[1]) / 14; ok(near(dist(T[1], T[2]) / u, 15, 0.02) && near(dist(T[2], T[0]) / u, 13, 0.02), '三邊 13、14、15'); ok([0, 1, 2].every(i => deg(T[i], T[(i + 1) % 3], T[(i + 2) % 3]) < 90), '銳角'); }
ok(['DM', 'DN'].every(k => JSON.stringify(require(path.join(__dirname, '..', 'math', 'anim', k + '.js')).key.tri) === JSON.stringify(S.key.tri[0])), '三段同一個三角形');
{ const s = draw(1), T = tri(s), q = station(s), d = T.map(p => dist(p, q)), b = bars(s); ok(Math.abs(d[0] - d[1]) > 5 && Math.abs(d[1] - d[2]) > 5 && Math.abs(d[0] - d[2]) > 5, '第 1 步：三條路不一樣長'); ok(b.length === 3 && b.every((x, i) => near(x / d[i], 0.66, 0.01)), '右邊的長條跟圖上的路同比例'); }
// 第 2 步：滑動途中，到 A、B 一直一樣遠；到 C 不一樣
{ const C0 = []; for (let k = 0.3; k <= 1; k += 0.04) { const s = draw(2, k), T = tri(s), q = station(s); C0.push([dist(q, T[0]) - dist(q, T[1]), dist(q, T[2])]); } ok(C0.length > 15 && C0.every(x => near(x[0], 0)), '中垂線上到 A、B 一樣遠'); ok(Math.max(...C0.map(x => x[1])) - Math.min(...C0.map(x => x[1])) > 60, '真的有滑動'); }
// 第 3～6、9 步：O 到三個頂點一樣遠；畫出來的中垂線都通過 O，而且通過邊的中點、垂直
[[3, 2], [4, 3], [5, 3], [6, 3], [9, 3]].forEach(([i, n]) => {
  const s = draw(i), T = tri(s), q = station(s), d = T.map(p => dist(p, q)), L = [...s.matchAll(new RegExp(`<line x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)" stroke="${esc(C.pur)}" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 10"`, 'g'))].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);   // 跟 BN 一樣的紫色虛線
  ok(near(d[0], d[1]) && near(d[1], d[2]), `第 ${i} 步：到三頂點一樣遠 ${d}`);
  ok(L.length === n && L.every(l => off(q, l) < 0.6 && dist(...l) > 40) && L.every((l, j) => { const a = T[j], b = T[(j + 1) % 3], m = mid(a, b), w = [l[1][0] - l[0][0], l[1][1] - l[0][1]]; return off(m, l) < 0.6 && Math.abs(w[0] * (b[0] - a[0]) + w[1] * (b[1] - a[1])) / dist(...l) / dist(a, b) < 0.01; }), `第 ${i} 步：${n} 條中垂線`);
  if (i >= 5) { const R = ring(s); ok(R && near(R.r, d[0]) && dist(R.p, q) < 0.2, `第 ${i} 步：圓通過三頂點`); }
});
ok(inside(station(draw(5)), tri(draw(5))), '銳角：外心在裡面');
// 直角 6、8、10
[6, 7].forEach(i => { const s = draw(i), T = tri(s), u = dist(T[0], T[1]) / 10, q = station(s); ok(near(dist(T[0], T[2]) / u, 6, 0.02) && near(dist(T[1], T[2]) / u, 8, 0.02) && near(deg(T[2], T[0], T[1]), 90, 0.3), `第 ${i} 步：6、8、10 是直角`); ok(dist(q, mid(T[0], T[1])) < 0.2 && near(ring(s).r / u, 5, 0.02), `第 ${i} 步：外心在斜邊中點，半徑 5`); });
ok(has(t[5], '6、8、10', '中點', '半徑是 5') && has(t[6], '90 度', '180 度', '直徑'), '第 6、7 步的字');
ok(![0.2, 0.4].some(k => draw(6, k).includes('半徑 5')) && draw(6).includes('半徑 5'), '還沒變成直角之前，不寫半徑 5');
// 第 6 步：6、8、10 寫在對的邊旁邊（離哪一邊最近、離那一邊的中點多遠），10 的括線跨滿 AB
{ const s = draw(6), T = tri(s), txt = n => { const m = new RegExp(`<text x="([\\d.]+)" y="([\\d.]+)"[^>]*>${n}<`).exec(s), w = /textLength="([\d.]+)"/.exec(m[0]); return [+m[1] + (w ? w[1] / 2 : 0), +m[2] - 13]; }, E3 = [['6', T[2], T[0]], ['8', T[1], T[2]], ['10', T[0], T[1]]], L = E3.map(e => dist(e[1], e[2])); ok(L.every((l, i) => near(l / L[2] * 10, [6, 8, 10][i], 0.02)), '三邊真的是 6、8、10'); E3.forEach(([n], i) => { const p = txt(n), d = E3.map(e => dist(p, mid(e[1], e[2]))); ok(Math.min(...d) === d[i] && d[i] < 65, `${n} 在對的邊旁邊：${d.map(Math.round)}`); }); const b = /<path d="M([\d.]+) 228V246H([\d.]+)V228"/.exec(s); ok(b && near(+b[1], T[0][0]) && near(+b[2], T[1][0]) && near(txt('10')[0], (T[0][0] + T[1][0]) / 2) && txt('10')[1] > 250, '10 的括線跨滿整條 AB'); }
// 變形的途中 O 一直到三個頂點一樣遠
[0.1, 0.2, 0.3, 0.5].forEach(k => { const s = draw(6, k), q = station(s), d = tri(s).map(p => dist(p, q)); ok(near(d[0], d[1]) && near(d[1], d[2]), '第 6 步途中 O 一樣遠 ' + k); });
// 第 7 步：橘色的弧剛好是下半圈（兩段接起來從 A 到 B，中間在 O 正下方）
{ const s = draw(7), T = tri(s), q = station(s), m = new RegExp(`<path d="M([\\d.]+) ([\\d.]+)A([\\d.]+) [\\d.]+ 0 0 0 ([\\d.]+) ([\\d.]+)A[\\d.]+ [\\d.]+ 0 0 0 ([\\d.]+) ([\\d.]+)" fill="none" stroke="${esc(C.pri)}" stroke-width="13"`).exec(s).slice(1).map(Number); ok(dist([m[0], m[1]], T[0]) < 0.3 && dist([m[5], m[6]], T[1]) < 0.3 && dist([m[3], m[4]], [q[0], q[1] + m[2]]) < 0.3, '第 7 步：弧是半圈'); }
// 鈍角：錯的點在裡面、到三頂點都不一樣；真的外心在外面
{ const s = draw(8), T = tri(s), w = pops(s, C.no)[0], d = T.map(p => dist(p, w)); ok(deg(T[2], T[0], T[1]) > 100, '鈍角'); ok(inside(w, T) && Math.abs(d[0] - d[1]) > 10 && Math.abs(d[1] - d[2]) > 10 && Math.abs(d[0] - d[2]) > 10, '錯法：留在裡面就不一樣遠 ' + d); ok(!lines(s, C.pur, 6).length && bars(s).length === 3 && new Set(bars(s)).size === 3, '錯法的長條不一樣長'); }
{ const s = draw(9); ok(!inside(station(s), tri(s)), '鈍角：外心在外面'); ok(new Set(bars(s).map(Math.round)).size === 1, '第 9 步長條一樣長'); }
// 最後的比較：三個都是外接圓，外心在裡面、邊上、外面
{ const s = draw(10), P = polys(s, C.ink, 5), R = circs(s, x => x.f === 'none' && x.c === C.blue).concat(arcs(s)), O = pops(s, C.ok); ok(P.length === 3 && O.length === 3 && R.length === 3 && P.every((q, i) => q.every(p => near(dist(p, O[i]), R[i].r) && dist(R[i].p, O[i]) < 0.3)), '第 10 步：三個外接圓'); ok(inside(O[0], P[0]) && dist(O[1], mid(P[1][0], P[1][1])) < 0.3 && !inside(O[2], P[2]), '裡面、斜邊中點、外面'); }
// 兩個半圓接成的整圈 → 圓心、半徑
function arcs(s) { return [...s.matchAll(new RegExp(`<path d="M([\\d.]+) ([\\d.]+)A([\\d.]+) [\\d.]+ 0 0 1 ([\\d.]+) ([\\d.]+)A[\\d.]+ [\\d.]+ 0 0 1 ([\\d.]+) ([\\d.]+)" fill="none" stroke="${esc(C.blue)}"`, 'g'))].map(m => m.slice(1).map(Number)).filter(m => m[0] === m[5] && m[1] === m[6]).map(m => ({ p: mid([m[0], m[1]], [m[3], m[4]]), r: m[2] })); }

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    'A B C 站 A B C 不一樣長',
    'A B C 站 A B C 到 A、B 一直一樣遠',
    'A B C O A B C 看起來 一樣長了',
    'A B C O OA＝OB OB＝OC 所以 OA＝OC 三條交在 同一點',
    'A B C O OA 當半徑 O 是外心 外接圓的圓心',
    '6 8 10 A B C O 直角三角形 O 在斜邊 的中點 半徑 5',
    '180° A B C O ∠C＝90° 弧＝180° 斜邊＝直徑 半徑 5',
    'A B C C 往下壓 A B C 外心在裡面 ✗ 不一樣遠',
    'A B C O A B C 跑到外面了 一樣遠',
    '銳角 在裡面 直角 斜邊中點 鈍角 在外面'
  ], words = s => [...s.matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); [[4, 0.3, 'A B C O OA＝OB OB＝OC'], [6, 0.3, 'A B C O 直角三角形']].forEach(([n, k, w]) => ok(words(draw(n, k)) === w, `第 ${n} 步演到 ${k} 的字：${words(draw(n, k))}`)); want.forEach((w, i) => ok(words(draw(i + 1)) === w, `第 ${i + 1} 步圖上的字：${words(draw(i + 1))}`)); }


// 練習
const [P, Q, W] = S.prac, num = o => +/^[\d.]+/.exec(o)[0];
{ const [a, b, c] = P.calc.s; ok(a * a + b * b === c * c, '5、12、13 是直角'); const o = [a / 2, b / 2], R = Math.hypot(...o); ok([[0, 0], [a, 0], [0, b]].every(p => dist(p, o) === R) && num(P.opts[P.ans]) === R && P.opts.filter(x => num(x) === R).length === 1, '練習 1：6.5'); ok(P.opts.some(x => num(x) === 2 * R) && P.opts.some(x => num(x) === a * b / (a + b + c)), '練習 1 錯法：直徑、內切圓半徑'); }
{ const x = Q.calc.a, at = d => [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)], B = at(0); let r = 0; for (let d = 1; d < 180; d++) if (near(deg(at(240), B, at(d)), x, 1e-6)) r = Math.round(deg([0, 0], B, at(d))); ok(num(Q.opts[Q.ans]) === r && r === 130 && Q.q.includes(`∠A＝${x} 度`), '練習 2：在圓上量出 130 度'); ok(Q.opts.some(o => num(o) === x) && Q.opts.some(o => num(o) === 180 - x) && Q.opts.filter(o => num(o) === r).length === 1, '練習 2 錯法'); }
ok(W.opts[W.ans] === '三角形外面' && has(W.why, '銳角', '直角'), '練習 3');
ok(new Set(S.prac.map(p => p.ans)).size === 3 && S.prac.every(p => p.opts.every((o, i) => i === p.ans || p.why.includes(o.replace(/^三角形/, '').replace(/^最長邊的中點上$/, '最長邊中點上')))), '正解位置不一樣、每個錯選項都有說明');
console.log(`anim-DL: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
