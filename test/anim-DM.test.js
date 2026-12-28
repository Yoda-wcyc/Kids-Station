// anim-DM.test.js — 🎬 DM 內心：從圖上量圓心到三邊的距離、三塊的面積、排成一排的位置（node 測試/anim-DM.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'DM.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-DM:', m); } };
const C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = (i, t) => S.draw({ p: i - 1 + (t == null ? 1 : t) }, A.h), has = (s, ...x) => x.every(y => s.includes(y));   // draw(1)＝第 1 步停下來；draw(3, 0.5)＝第 3 步演到一半
const near = (a, b, e = 0.4) => Math.abs(a - b) <= e, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const esc = s => s.replace(/[()]/g, '\\$&');
const polys = (s, c, w) => [...s.matchAll(new RegExp(`<path d="M([\\d. L-]+)Z" fill="[^"]*" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => m[1].split('L').map(p => p.trim().split(' ').map(Number)));
const circs = (s, a) => [...s.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]*)" stroke="([^"]*)"/g)].map(m => ({ p: [+m[1], +m[2]], r: +m[3], f: m[4], c: m[5] })).filter(a);
const lines = (s, c, w) => [...s.matchAll(new RegExp(`<line x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)" stroke="${esc(c)}" stroke-width="${w}"`, 'g'))].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const off = (p, a, b) => 2 * area([p, a, b]) / dist(a, b);   // 點到直線＝面積×2÷底
const deg = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const tri = s => polys(s, C.ink, 6)[0], center = s => circs(s, x => x.r === 10 && x.f === C.pur)[0].p, D = (q, T) => [[2, 0], [0, 1], [1, 2]].map(([i, j]) => off(q, T[i], T[j]));   // 到 CA、AB、BC

const T0 = tri(draw(1)), u = dist(T0[0], T0[1]) / 14, k = S.key;
ok(near(dist(T0[1], T0[2]) / u, 15, 0.02) && near(dist(T0[2], T0[0]) / u, 13, 0.02) && near(area(T0) / u / u, 84, 0.3), '三邊 13、14、15，面積 84');
// 第 1 步：水池剛好碰到最近的邊
{ const s = draw(1), q = center(s), d = D(q, T0), c = circs(s, x => x.f === C.blueL)[0]; ok(dist(c.p, q) < 0.2 && near(c.r, Math.min(...d)) && Math.max(...d) - Math.min(...d) > 20, '亂放的水池'); }
{ const r = [0.1, 0.3, 0.5].map(k => { const s = draw(1, k), c = circs(s, x => x.f === C.blueL)[0]; return s.includes('碰到') ? NaN : c.r / Math.min(...D(c.p, T0)); }); ok(r[0] < r[1] && r[1] < r[2] && r[2] < 1, '水池從小變大，碰到邊才說不能再大'); }
// 第 2 步：到頂點 8.5、垂直 6；AB 上每一點都不比垂足近
{ const q = k.q, all = []; for (let x = 0; x <= 140; x++) all.push(Math.hypot(q[0] - x / 10, q[1])); const s = draw(2); ok(Math.min(...all) === q[1] && s.includes(`>到邊 ${q[1]}<`) && s.includes(`>到頂點 ${Math.hypot(...q).toFixed(1)}<`), '垂直的最短 ' + q); const g = lines(s, C.ok, 10)[0]; ok(near(g[0][0], g[1][0]) && near(dist(...g) / u, q[1], 0.03), '綠線停在垂直'); }
// 第 3 步：在角平分線上滑，到 CA、AB 一直一樣遠，到 BC 會變
{ const r = []; for (let k = 0.32; k <= 1; k += 0.05) r.push(D(center(draw(3, k)), T0)); ok(r.length > 12 && r.every(d => near(d[0], d[1])), '角平分線上到兩邊一樣遠'); ok(Math.abs(r[0][2] - r[r.length - 1][2]) > 60, '真的有滑動'); }
// 第 4～6 步：I 到三邊一樣遠；角平分線真的平分角、都通過 I
[[4, 2], [5, 3], [6, 3]].forEach(([i, n]) => { const s = draw(i), q = center(s), d = D(q, T0), L = lines(s, C.pur, 6); ok(near(d[0], d[1]) && near(d[1], d[2]) && near(d[0] / u, 4, 0.02), `第 ${i} 步：到三邊都是 4`); ok(L.length === n && L.every((l, j) => dist(l[0], T0[j]) < 0.2 && off(q, ...l) < 0.3 && near(deg(T0[j], T0[(j + 1) % 3], l[1]), deg(T0[j], T0[(j + 2) % 3], l[1]), 0.2)), `第 ${i} 步：${n} 條角平分線`); });
{ const c = circs(draw(6), x => x.f === C.blueL)[0]; ok(near(c.r / u, 4, 0.02), '內切圓半徑 4'); }
// 第 7、8 步：3 塊加起來還是 84；排成一排時底接著底，總長 42，一樣高
const parts = s => polys(s, C.ink, 5);
{ const p = parts(draw(7)); ok(near(p.reduce((n, x) => n + area(x), 0) / u / u, 84, 0.3) && p.every((x, i) => near(dist(x[0], x[1]) / u, 13 + i, 0.03)), '切開：底 13、14、15，面積沒變'); }
{ const p = parts(draw(8)), z = dist(p[0][0], p[0][1]) / 13, H = p.map(x => x[0][1] - x[2][1]); ok(p.length === 3 && p.every((x, i) => near(x[0][1], x[1][1]) && near(dist(x[0], x[1]) / z, 13 + i, 0.03) && near(H[i] / z, 4, 0.03) && (!i || near(x[0][0], p[i - 1][1][0]))) && near((p[2][1][0] - p[0][0][0]) / z, 42, 0.05), '排成一排：底 13、14、15 接起來是 42，高 4（跟底同一個比例）'); [0.05, 0.1, 0.2, 0.3].forEach(m => ok(parts(draw(8, m)).every((x, i) => { const a = dist(x[0], x[1]) / (13 + i); return near(area(x) / a / a, (13 + i) * 2, 0.4); }), '搬的時候形狀不變 ' + m)); let r = 0; for (let x = 1; x <= 12; x++) if (42 * x === 84 * 2) r = x; ok(r === k.r && has(t[7], '21×r', '84÷21＝4') && 14 * 12 === 84 * 2 && 13 + 14 + 15 === 42, 'r＝4'); }
// 內心 I 是自己畫的（有上下橫），第 4～6、9 步要在圓心旁邊；第 5、6 步字裡也有一個
[[4, 1], [5, 2], [6, 2], [9, 1]].forEach(([i, n]) => { const s = draw(i), q = center(s), L = [...s.matchAll(new RegExp(`<g transform="translate\\(([\\d.]+) ([\\d.]+)\\)[^>]*><path d="M-8 -13H8M0 -13V13M-8 13H8"`, 'g'))].map(m => [+m[1], +m[2]]); ok(L.length === n && L.some(p => dist(p, q) < 50), `第 ${i} 步：I`); });
// 第 9 步：錯的半徑 2，圓碰不到任何一邊
{ const s = draw(9), c = circs(s, x => x.c === C.no && x.f === C.noL)[0], d = D(c.p, T0); ok(84 / 42 === k.bad && k.bad !== k.r && near(c.r / u, 2, 0.02) && Math.min(...d) - c.r > 30 && has(t[8], '84÷42＝2'), '錯法：半徑 2 碰不到邊'); }
// 第 10 步：同一個三角形，一個圓通過頂點、一個圓碰到邊
{ const s = draw(10), P = polys(s, C.ink, 5), R = circs(s, x => x.f === 'none' && x.c === C.blue); ok(P.length === 2 && R.length === 2 && P[0].every(p => near(dist(p, R[0].p), R[0].r)) && D(R[1].p, P[1]).every(d => near(d, R[1].r)) && dist(P[0][0], P[0][1]) === dist(P[1][0], P[1][1]), '外接圓、內切圓'); }

// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '圓形水池 碰到 BC 了 不能再大 A B C',
    '到頂點 8.5 到邊 6 垂直最短 A B C',
    'CA AB BC 到 CA、AB 一直一樣遠 A B C',
    'CA AB BC 看起來 一樣遠了 A B C',
    '到 CA＝到 AB 到 AB＝到 BC 三段一樣長 也通過 A B C',
    '當半徑畫圓 是內心 碰到三個邊 A B C',
    'r 13 r 14 r 15 A B C 切成 3 塊 高都是 r',
    'r 13 r 14 r 15 (13＋14＋15)×r÷2＝21×r 21×r＝84 r＝84÷21＝4',
    '84÷42＝2 r＝2 ✗ 忘了÷2 碰不到邊 A B C',
    '外心：中垂線 到三個頂點一樣遠 內心：角平分線 到三個邊一樣遠'
  ], words = s => [...s.matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); [[8, 0.5, 'r 13 r 14 r 15 (13＋14＋15)×r÷2＝21×r']].forEach(([n, k, w]) => ok(words(draw(n, k)) === w, `第 ${n} 步演到 ${k} 的字：${words(draw(n, k))}`)); want.forEach((w, i) => ok(words(draw(i + 1)) === w, `第 ${i + 1} 步圖上的字：${words(draw(i + 1))}`)); }


// 練習
const [P, Q, W] = S.prac;
{ const [a, b, c] = P.calc.s, ar = a * b / 2; ok(a * a + b * b === c * c && ar !== a + b + c, '8、15、17 是直角，面積和周長不一樣'); const r = +P.opts[P.ans]; ok(r * (a + b + c) === 2 * ar && Math.abs((b * (a - r) - a * r) / c) === r, '練習 1：r＝3，圓心 (3, 3) 到三邊都是 3'); ok(P.opts.map(Number).sort().join() === [ar / (a + b + c), r, a + b - c].sort().join(), '練習 1 錯法'); }
ok(Q.opts[Q.ans] === '三個角的平分線' && Q.opts.filter((o, i) => i !== Q.ans).every(o => Q.why.includes(o)), '練習 2');
ok(W.ans[0] * 2 === W.calc.p * W.calc.r && W.why.includes(String(W.calc.p * W.calc.r)), '練習 3：60，錯法 120');
ok(P.ans !== Q.ans && P.opts.every((o, i) => i === P.ans || P.why.includes(o + ' 是')), '正解位置、錯選項說明');
console.log(`anim-DM: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
