// anim-CY.test.js — 🎬 CY 特殊四邊形：面積用頂點座標（鞋帶公式）從圖上算，長度從座標量，再跟旁白的數字比（node 測試/anim-CY.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CY.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CY:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.05) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const polys = s => [...s.matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)" stroke="([^"]*)"/g)].map(m => ({ p: m[1].split('L').map(x => x.trim().split(' ').map(Number)), f: m[2], c: m[3] }));
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ a: [+m[1], +m[2]], b: [+m[3], +m[4]], c: m[5], w: +m[6] }));
const len = l => dist(l.a, l.b), box = P => { const x = P.flatMap(q => q.p.map(z => z[0])), y = P.flatMap(q => q.p.map(z => z[1])); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const inTri = (p, [a, b, c]) => { const f = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), s = [f(a, b, p), f(b, c, p), f(c, a, p)]; return s.every(x => x > 1) || s.every(x => x < -1); };

// 菱形
{ const u = k.RH.u, L = lines(draw(0)), p = polys(draw(0)).find(x => x.p.length === 4).p; ok(p.every((z, i) => near(dist(z, p[(i + 1) % 4]) / u, 5)) && near(dist(p[0], p[2]) / u, 8) && near(dist(p[1], p[3]) / u, 6) && near(area(p) / u / u, 24), '邊 5、對角線 6 和 8、面積 24');
  ok(L.some(l => l.c === C.pur && near(len(l) / u, 8)) && L.some(l => l.c === C.ok && near(len(l) / u, 6)), '兩條對角線都畫了');
  const T = polys(draw(1)).filter(x => x.p.length === 3); ok(T.length === 4 && T.every(x => { const e = [0, 1, 2].map(i => dist(x.p[i], x.p[(i + 1) % 3]) / u).sort((a, b) => a - b); return near(e[0], 3) && near(e[1], 4) && near(e[2], 5) && near(e[0] ** 2 + e[1] ** 2, e[2] ** 2, 0.3); }), '4 塊都是 3、4、5');
  const M = polys(draw(2)).filter(x => x.p.length === 3), [x0, y0, x1, y1] = box(M); ok(M.length === 4 && near((x1 - x0) / u, 8) && near((y1 - y0) / u, 3) && near(M.reduce((s, x) => s + area(x.p), 0) / u / u, 24), '拼成 3×8');
  let miss = 0; for (let x = x0 + 5; x < x1; x += 11) for (let y = y0 + 4; y < y1; y += 7) if (M.filter(z => inTri([x, y], z.p)).length > 1) miss++; ok(miss === 0, '4 塊沒有疊在一起');
  const R = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*stroke-dasharray/.exec(draw(2)); ok(near(R[3] / u * R[4] / u, 48) && 48 === 2 * 24, '錯法 48 是外框，兩倍'); }
// 箏形
{ const { u, m } = k.KI, p = polys(draw(3)).find(x => x.p.length === 4).p, e = p.map((z, i) => dist(z, p[(i + 1) % 4]) / u); ok(near(e[0], 10) && near(e[1], 17) && near(e[2], 17) && near(e[3], 10), '邊 10、17、17、10'); ok(near(dist(p[1], p[3]) / u, 16) && near(dist(p[1], m) / u, 8) && near(dist(p[3], m) / u, 8) && near(dist(p[0], m) / u, 6) && near(dist(p[2], m) / u, 15) && near((p[1][0] - p[3][0]) * (p[0][0] - p[2][0]) + (p[1][1] - p[3][1]) * (p[0][1] - p[2][1]), 0), '垂直；16＝8＋8、21＝6＋15');
  const L = lines(draw(4)).filter(l => l.w === 14); ok(L.length === 2 && near(len(L.find(l => l.c === C.ok)) / u, 8) && near(len(L.find(l => l.c === C.pur)) / u, 6), '8 蓋滿 8、6 蓋不滿 15');
  const f = polys(S.draw(Object.assign(A.stateAt(S, 3), { ki: 0.76 }), A.h)).filter(x => x.p.length === 3); ok(dist(f[0].p[1], f[1].p[1]) < 1, '對折時上下疊合'); }
// 長方形、菱形、正方形
{ const L = lines(draw(5)).filter(l => l.w === 7), pr = [0, 1, 2].map(i => L.slice(i * 2, i * 2 + 2)), eq = ([a, b]) => near(len(a), len(b), 0.3), pe = ([a, b]) => near((a.b[0] - a.a[0]) * (b.b[0] - b.a[0]) + (a.b[1] - a.a[1]) * (b.b[1] - b.a[1]), 0, 1); ok(L.length === 6 && pr.map(eq).join() === 'true,false,true' && pr.map(pe).join() === 'false,true,true', '一樣長：長方形、正方形；垂直：菱形、正方形'); }
// 梯形
{ const u = k.TZ.u, p = polys(draw(6))[0].p, up = dist(p[0], p[3]) / u, dn = dist(p[1], p[2]) / u, mid = lines(draw(6)).find(l => l.c === C.pri && l.w === 9); ok(near(up, 4) && near(dn, 10) && near(len(mid) / u, 7) && near(mid.a[0], (p[0][0] + p[1][0]) / 2) && near(mid.b[0], (p[2][0] + p[3][0]) / 2), '上底 4、下底 10、中線 7');
  const Q = polys(draw(7)).filter(x => x.p.length === 4), [x, y] = Q.map(z => z.p), top = Math.max(...y.map(z => z[0])) - x[0][0], bot = Math.max(...y.filter(z => near(z[1], 260)).map(z => z[0])) - x[1][0]; ok(Q.length === 2 && near(area(x), area(y), 1) && near(top / u, 14) && near(bot / u, 14) && x.slice(2).every(z => y.some(w => dist(z, w) < 0.2)), '轉半圈接上去：上下都是 14，共用右邊那條腰');
  ok(lines(draw(8)).some(l => l.w === 10 && near(len(l) / u, 14) && near(l.a[1], 180)), '兩條中線接起來 14');
  const mo = polys(S.draw(Object.assign(A.stateAt(S, 6), { tz: 0.001 }), A.h)); ok(mo.some(x => x.p.every((z, i) => dist(z, k.RECT[i]) < 1)), '第 7 步從第 6 步的長方形開始變'); }
{ const { A: a, B: b, C: c, D: d } = k.ISO; ok(near(dist(a, b), dist(c, d)) && a[1] === d[1] && b[1] === c[1] && near((b[0] - a[0]) / (b[1] - a[1]), -(c[0] - d[0]) / (c[1] - d[1])), '等腰梯形'); const F = polys(draw(9)), r = F.find(x => x.f === C.blueL).p, l = F.find(x => x.f === C.priL).p; ok(r.every((z, i) => dist(z, l[i]) < 0.2), '對折後左右疊合'); }
ok(has(t[0], '是 5', '6 和 8') && has(t[1], 'SSS', '3、4、5', '360 度', '90 度') && 360 / 4 === 90 && has(t[2], '3×8', '24', '6×8÷2', '48') && has(t[3], '10、10 和 17、17') && has(t[4], '16', '8 和 8', '6 和 15') && has(t[7], '4＋10＝14') && has(t[8], '是 7', '10−4＝6'), '旁白的數字');

// 每一步停下來時，圖上的字一字不差
['5 5 5 5 8 6 互相垂直，也互相平分',
  '5 5 5 5 4 4 3 3 360°÷4＝90°',
  '8 3 6 多一倍 3×8＝24，就是 6×8÷2 面積 48 ✗',
  '10 10 17 17 對角線也垂直',
  '8 8 6 15 8＝8 平分 6≠15 沒有平分',
  '長方形 一樣長 菱形 垂直 正方形 一樣長 垂直',
  '4 10 ？ 中線多長？',
  '4 10 ？ 10 4 4＋10＝14',
  '4 10 10 4 7 7 (4＋10)÷2＝7 10−4＝6 是差',
  '剛好疊合，底角一樣大'].forEach((w, i) => { const g = [...draw(i).matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 練習：面積用座標、邊長一個一個試、中線從兩端逼近
const v = x => +x, [P1, P2, P3] = S.prac, hyp = (a, b) => { for (let n = 1; n < 99; n++) if (n * n === a * a + b * b) return n; };
const pick = (P, x, wrong) => { ok(v(P.opts[P.ans]) === x && P.opts.filter(y => v(y) === x).length === 1, '答案 ' + x); ok(wrong.length === 3 && wrong.every(w => w !== x && P.opts.some(y => v(y) === w) && P.why.includes(w + ' 是')), '錯選項 ' + wrong); };
{ const { a, b } = P1.calc; ok(P1.q.includes(`${a} 和 ${b}`)); pick(P1, area([[0, a / 2], [b / 2, 0], [0, -a / 2], [-b / 2, 0]]), [a * b, 4 * hyp(a / 2, b / 2), a + b]); }
{ const { a, b } = P2.calc; ok(P2.q.includes(`${a} 和 ${b}`) && P2.ans[0] === hyp(a / 2, b / 2) && has(P2.why, `寫 ${hyp(a, b)} 是`, `寫 ${a / 2 + b / 2} 是`) && hyp(a, b) !== P2.ans[0], '邊長 10'); }
{ const { a, b } = P3.calc; let x = a, y = b; while (x < y) { x++; y--; } ok(has(P3.q, `上底是 ${a}`, `下底是 ${b}`)); pick(P3, x, [a + b, b - a, (b - a) / 2]); }
ok(P1.ans !== P3.ans, '正解位置不一樣');
console.log(`anim-CY: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
