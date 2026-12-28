// anim-CX.test.js — 🎬 CX 平行四邊形：邊長、角度、對角線都從圖上的座標量；轉半圈後三個頂點真的疊上另一塊；練習一個一個試（node 測試/anim-CX.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CX.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CX:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]), cross = (p, q, r, s) => (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]);
const ang = (p, q, r) => { const a = [p[0] - q[0], p[1] - q[1]], b = [r[0] - q[0], r[1] - q[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const polys = s => [...s.matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)" stroke="([^"]*)"/g)].map(m => ({ p: m[1].split('L').map(x => x.trim().split(' ').map(Number)), f: m[2], c: m[3] }));
const lines = s => [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ a: [+m[1], +m[2]], b: [+m[3], +m[4]], c: m[5], w: +m[6] }));
const isPara = ([a, b, c, d]) => near(cross(a, b, d, c), 0, 40) && near(cross(a, d, b, c), 0, 40);

const q = k.quad(k.d), { A: a, B: b, C: c, D: d, O: o } = q;
ok(isPara(polys(draw(0)).find(x => x.p.length === 4).p), '第 1 步畫的是平行四邊形');
ok(near(ang(a, b, c), 70, 1e-6) && near(ang(b, a, d), 110, 1e-6) && near(ang(a, b, c) + ang(b, a, d), 180, 1e-6), '鄰角 70＋110');
// ASA：兩組內錯角、共用邊
ok(near(ang(b, a, c), ang(d, c, a), 1e-6) && near(ang(b, c, a), ang(d, a, c), 1e-6) && Math.abs(ang(b, a, c) - ang(b, c, a)) > 5, '兩組內錯角各自相等');
// 轉半圈：從圖上讀出橘色那塊，三個頂點疊上藍色那塊；中心＝兩條對角線的中點
{ const P = polys(draw(3)), blue = P.find(x => x.f === C.blueL).p, or = P.find(x => x.f === C.priL).p; ok(blue.length === 3 && or.every(p => blue.some(z => same(p, z))), '轉半圈後完全疊合'); ok(same([o[0] * 2, o[1] * 2], [a[0] + c[0], a[1] + c[1]]) && same([o[0] * 2, o[1] * 2], [b[0] + d[0], b[1] + d[1]]) && draw(3).includes(`cx="${Math.round(o[0] * 10) / 10}" cy="${Math.round(o[1] * 10) / 10}"`), '中心是對角線的中點');
  const mid = S.draw(Object.assign(A.stateAt(S, 3), { rt: 0.5 }), A.h), m = polys(mid).find(x => x.f === C.priL).p; ok(near(dist(m[0], m[1]), k.ab) && near(dist(m[1], m[2]), k.bc), '轉的途中沒有變形'); }
ok(near(dist(a, b), dist(c, d), 1e-6) && near(dist(a, d), dist(b, c), 1e-6), '對邊一樣長');
// 對角線：平分、不一樣長、越斜差越多；下面兩條橫的跟圖上的對角線一樣長
ok([[a, c], [b, d]].every(([p, r]) => near(dist(p, o), dist(o, r), 1e-6)), '互相平分');
{ const g = x => { const y = k.quad(x); return dist(y.B, y.D) - dist(y.A, y.C); }; ok(g(k.d) > 50 && g(k.d1) > g(k.d) && g(60) > g(k.d), '一長一短，越斜差越多'); const y = k.quad(k.d1), B = lines(draw(6)).filter(l => l.w === 14); ok(B.length === 2 && near(B[0].b[0] - B[0].a[0], dist(y.A, y.C)) && near(B[1].b[0] - B[1].a[0], dist(y.B, y.D)), '長條＝對角線的長'); }
// 判別：棒子（中點同一個釘子）、平推、等腰梯形反例
{ const L = lines(draw(7)).filter(l => l.w === 18); ok(L.length === 2 && L.every(l => same([(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], k.pin)) && !near(dist(L[0].a, L[0].b), dist(L[1].a, L[1].b), 5) && isPara(polys(draw(7)).find(x => x.p.length === 4).p), '中點釘在一起 → 平行四邊形'); }
{ const p = polys(draw(8)).find(x => x.p.length === 4).p; ok(isPara(p) && near(dist(p[0], p[3]), dist(p[1], p[2])), '平推 → 平行四邊形'); }
{ const [e, f, g, i] = polys(draw(9)).find(x => x.p.length === 4).p; ok(near(e[1], i[1], 0.2) && near(f[1], g[1], 0.2) && near(dist(e, f), dist(g, i), 0.3) && !isPara([e, f, g, i]) && near(ang(e, f, g), ang(f, g, i), 0.2), '反例：一組平行、另一組一樣長，是等腰梯形'); }
ok(has(t[2], 'ASA', '內錯角') && has(t[3], '的中點轉半圈') && has(t[4], '70 度', '110 度', '180 度') && has(t[9], '等腰梯形'), '旁白');

// 每一步停下來時，圖上的字一字不差
['A B C D 只知道：對邊平行',
  'A B C D 兩個三角形',
  'A B C D 角 邊 角 → 全等',
  'A B C D 對邊一樣長，對角一樣大',
  '110° 70° 110° A B C D 70°＋110°＝180°',
  'O A B C D AO ＝ CO BO ＝ DO',
  'A B C D AC BD 不一樣長',
  '互相平分 → 平行四邊形',
  'A B C D 平行又一樣長 → 平行四邊形',
  'A B C D 變成等腰梯形，不能保證'].forEach((w, i) => { const g = [...draw(i).matchAll(/<text [^>]*>([^<]*)</g)].map(m => m[1]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });

// 練習
const find = f => { const r = []; for (let x = 0; x <= 200; x++) if (f(x)) r.push(x); return r; }, v = x => parseInt(x, 10), [P1, P2, P3] = S.prac;
const pick = (P, x, wrong, u) => { ok(v(P.opts[P.ans]) === x && P.opts.filter(y => v(y) === x).length === 1, '答案 ' + x); ok(wrong.length === P.opts.length - 1 && wrong.every(w => w !== x && P.opts.some(y => v(y) === w) && P.why.includes(w + u + '是')), '錯選項 ' + wrong); };
{ const n = P1.calc.a; ok(P1.q.includes(`∠A＝${n} 度`)); pick(P1, find(x => 2 * x + 2 * n === 360)[0], [n, find(x => x + n === 90)[0], n + n], ' 度'); }
{ const { p, ab } = P2.calc, x = find(y => ab + y + ab + y === p); ok(has(P2.q, `周長是 ${p}`, `＝${ab}`) && x.length === 1 && x[0] === P2.ans[0] && has(P2.why, `寫 ${p - ab} 是`, `寫 ${p - 2 * ab} 是`) && p - ab !== x[0] && p - 2 * ab !== x[0], 'BC＝11'); }
{ const { ac, bd } = P3.calc, hf = n => find(x => x + x === n)[0]; ok(has(P3.q, `＝${ac}`, `＝${bd}`)); pick(P3, hf(ac), [hf(bd), ac, hf(ac + bd)], ' '); }
ok(P1.ans !== P3.ans, '正解位置不一樣');
console.log(`anim-CX: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
