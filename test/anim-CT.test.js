// anim-CT.test.js — 🎬 CT 全等：SSA 的交點沿底邊一點一點找、三邊和角從圖上的頂點量回來、RHS 只有一種；練習照順序對應重算（node 測試/anim-CT.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CT.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CT:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.4) => Math.abs(a - b) <= e;   // draw(i)＝第 i 步
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4, ang = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const lines = i => [...draw(i).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6] })), seg = (i, p, q) => lines(i).some(l => (same(l.p, p) && same(l.q, q)) || (same(l.p, q) && same(l.q, p)));
const polys = i => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].map(m => ({ ps: m[1].split('L').map(x => x.split(' ').map(Number)), c: m[2] })), dots = i => [...draw(i).matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"/g)].map(m => [+m[1], +m[2]]), dot = (i, p) => dots(i).some(q => same(p, q)), word = (i, s) => (draw(i).match(new RegExp('>' + s + '</text>', 'g')) || []).length;
// 底邊上離 B 剛好 r 的點有幾個：從 x0 往右一點一點走，數「離 B 的距離」跨過 r 幾次
const hits = (b, r, y, x0, x1) => { const o = []; for (let x = x0; x < x1; x += 0.01) if ((D([x, y], b) > r) !== (D([x + 0.01, y], b) > r)) o.push(x); return o; };
{ const h = hits(k.B2, 5 * k.v, 340, k.A2[0], 640); ok(h.length === 2 && near(h[0], k.C1[0], 0.05) && near(h[1], k.C2[0], 0.05), 'SSA：碰到底邊兩次，位置跟圖一樣'); }
ok(near(D(k.A2, k.B2), 8 * k.v, 1e-6) && near(D(k.B2, k.C1), 5 * k.v, 1e-6) && near(D(k.B2, k.C2), 5 * k.v, 1e-6) && near(ang(k.A2, k.B2, k.C1), 30, 1e-6) && near(ang(k.A2, k.B2, k.C2), 30, 1e-6), 'SSA：兩個三角形的 8、5、30 度都一樣');
{ // 第 8 步：拆開的兩個完整三角形，從圖上量：8：5、∠A＝30 度都一樣，第三邊不一樣；拆開以前 C₁、C₂ 都碰在底邊上
  const [m, n] = [C.blue, C.priL].map(c => polys(8).find(q => q.ps.length === 3 && q.c === c).ps), z = p => D(p[0], p[1]) / 8, right = p => Math.max(...p.map(q => q[0]));
  ok([m, n].every(p => near(D(p[1], p[2]) / z(p), 5, 0.02) && near(ang(p[0], p[1], p[2]), 30, 0.2)) && near(z(m), z(n), 0.05) && D(m[0], m[2]) - D(n[0], n[2]) > 5 * z(m) && right(n) < m[0][0] && word(8, '5') === 2 && word(8, '8') === 2 && word(8, '30°') === 2, '第 8 步：左右兩個不一樣的三角形');
  const hit = S.draw(Object.assign(A.stateAt(S, 7), { p: 7.62 }), A.h); ok([k.C1, k.C2].every(c => hit.includes(`cx="${c[0].toFixed(1)}" cy="340"`)), '拆開以前碰到兩點'); }
ok(!dot(7, k.C1) && !dot(7, k.C2), '第 7 步還沒揭曉');
{ const h = hits(k.TT, 13 * k.w, k.R[1], k.R[0], 640); ok(h.length === 1 && near((h[0] - k.R[0]) / k.w, 12, 0.01) && 5 * 5 + 12 * 12 === 13 * 13 && k.leg2 === 12 && near(ang(k.R, k.TT, k.HH), 90, 1e-6) && dot(9, k.HH) && word(9, '12') === 1, 'RHS：右邊只碰一次，另一股 12'); }
// 圖上的三角形量回來
const big = (i, f) => polys(i).filter(p => p.ps.length === 3 && (!f || p.c === f)).map(p => p.ps), sides = (p, u) => [D(p[0], p[1]), D(p[1], p[2]), D(p[2], p[0])].map(x => x / u), u = k.u;
ok(sides(big(3, C.okL)[0], u).every((x, i) => near(x, [5, 7, 8][i], 0.02)) && k.sss.join() === '5,7,8', 'SSS 5、7、8');
{ const p = big(4, C.okL)[0], s = sides(p, u); ok(near(s[0], 5, 0.02) && near(s[1], 7, 0.02) && near(ang(p[1], p[0], p[2]), 60, 0.1) && word(4, '60°') === 1, 'SAS 5、60 度、7'); }
[3, 4].forEach(i => { const p = big(i, C.okL)[0]; ok(seg(i, p[1], p[0]) && seg(i, p[1], p[2]) && seg(i, p[2], p[0]), `第 ${i} 步：三根棒子剛好接在三角形的邊上`); });
{ const p = big(5, C.okL)[0]; ok(near(ang(p[1], p[0], p[2]), 50, 0.1) && near(ang(p[2], p[0], p[1]), 60, 0.1) && near(ang(p[0], p[1], p[2]), 70, 0.1) && near(sides(p, u)[1], 7, 0.02) && 180 - 50 - 60 === 70 && near(k.third, 70, 1e-9), 'ASA 50、7、60，第三個角 70'); }
{ const a = big(2)[0], g = big(2)[1]; ok(near(D(a[0], a[1]) / u, 5, 0.02) && near(D(g[0], g[1]) / u, 5, 0.02) && same(a[2], g[2]) && Math.abs(ang(a[1], a[0], a[2]) - ang(g[1], g[0], g[2])) > 30, '第 2 步：同樣 5 和 7，夾角不一樣'); }
{ const a = big(6, C.blue)[0], b = big(6, C.priL)[0]; ok([0, 1, 2].every(i => near(ang(a[i], a[(i + 1) % 3], a[(i + 2) % 3]), ang(b[i], b[(i + 1) % 3], b[(i + 2) % 3]), 0.4)) && D(a[1], a[2]) > 1.5 * D(b[1], b[2]), 'AAA：角一樣、大小不一樣'); }
{ const a = big(1, C.blue)[0], b = big(1, C.priL)[0], g = big(1, 'none')[1]; ok(a.every((p, i) => same(p, b[i])) && sides(a, 1).every((x, i) => near(x, sides(g, 1)[i], 0.3)), '第 1 步：完全疊合，形狀沒變'); const turn = p => Math.sign((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0])); ok(turn(a) === -turn(g), '真的有翻面'); }
{ const [p, q] = big(10, C.paper); ok(sides(p, 1).every((x, i) => near(x, sides(q, 1)[i], 0.1)), '第 10 步兩個全等'); }
ok(has(t[7], '兩次') && has(t[8], '斜邊 13', '一股 5', '12') && has(t[6], 'AB 長 8', '30°', 'BC 長 5') && has(t[9], '△ABC ≅ △DEF', 'AB 對 DE'), '旁白的數字');
// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    'A B C D E F △ABC ≅ △DEF',
    '邊 5 夾角？ 邊 7 5 7 開開合合 不夠',
    '邊 5 邊 7 邊 8 5 7 8 推不動 SSS 只有一種',
    '邊 5 夾角 60° 邊 7 60° 5 7 SAS 只有一種',
    '角 50° 邊 7 角 60° 50° 60° 70° 7 交在一點 ASA AAS 也行',
    '角 50° 角 60° 角 70° 疊不起來 AAA 不夠',
    'AB＝8 BC＝5 ∠A＝30° 30° A B 8 5 像鐘擺',
    'AB＝8 BC＝5 ∠A＝30° 30° 8 5 A B C 2 30° 8 5 A B C 1 兩個不一樣 SSA 不夠',
    '斜邊 13 一股 5 直角 5 13 12 RHS 只有一種',
    'A B C D E F △ ≅ △ A D B E C F AB 對 DE'
  ], words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(words(i + 1) === w, `第 ${i + 1} 步圖上的字：${words(i + 1)}`)); }
const [P, Q, W] = S.prac;
// 題 1：∠B 的兩邊是名字裡有 B 的兩條邊，剛好就是給的兩邊
{ const e = P.calc.give.filter(x => x.length === 2), a = P.calc.give.filter(x => x.length === 1); ok(e.length === 2 && a.length === 1 && e.every(x => x.includes(a[0])) && P.opts[P.ans] === 'SAS' && P.q.includes('∠B＝∠E'), '題 1 SAS'); }
ok(Q.opts[Q.ans] === '三個角分別相等' && Q.opts.length === 4 && has(Q.why, 'SSS', 'SAS', 'ASA'), '題 2');
{ const to = { P: 'A', Q: 'B', R: 'C' }, e = [...'QR'].map(x => to[x]).join(''); ok(W.ans[0] === W.calc[e] && W.ans[0] === 8 && has(W.why, '寫 5', '寫 7') && has(W.q, 'AB＝5', 'BC＝8', 'CA＝7'), '題 3'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CT: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
