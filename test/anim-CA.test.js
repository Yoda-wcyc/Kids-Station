// anim-CA.test.js — 🎬 CA 和的平方：數字用 23×23 的格子一格一格數；圖上 4 塊的面積、轉過去的長條、磁磚數量從座標量；文字裡每個等式代數字進去算（node 測試/anim-CA.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CA.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CA:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), half = (i, q) => S.draw({ p: i + q }, A.h), near = (a, b, e = 1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 代數字進去算：(x＋3)^{2}、2x、a^{2}…
const ev = (s, e) => { let i = 0; const ex = () => { let v = 0, g = 1; if ('＋−'.includes(s[i])) g = s[i++] === '−' ? -1 : 1; v = g * term(); while (i < s.length && '＋−'.includes(s[i])) { g = s[i++] === '−' ? -1 : 1; v += g * term(); } return v; }, term = () => { let v = fac(); while (i < s.length && !'＋−)'.includes(s[i])) { if ('×·'.includes(s[i])) i++; v *= fac(); } return v; }, fac = () => { let v; const m = /^\d+/.exec(s.slice(i)); if (m) { v = +m[0]; i += m[0].length; } else if (s[i] === '(') { i++; v = ex(); i++; } else { v = e[s[i++]]; } const q = /^\^\{(\d+)\}/.exec(s.slice(i)); if (q) { i += q[0].length; v = v ** +q[1]; } return v; }; return ex(); };
const PTS = [{ x: 2, a: 7, b: 3 }, { x: 5, a: 4, b: 9 }, { x: 11, a: 13, b: 6 }], same = (p, q) => PTS.every(e => ev(p, e) === ev(q, e));
const eqs = s => (s.match(/[0-9xab()＋−×·^{}＝]+/g) || []).filter(m => /.＝./.test(m)).map(m => m.split('＝'));
t.concat(S.prac.map(p => p.why)).forEach(s => eqs(s).forEach(q => ok(q.every(z => same(z, q[0])), '等式兩邊一樣: ' + q.join('＝'))));
ok(t.concat(S.prac.map(p => p.why)).reduce((n, s) => n + eqs(s).length, 0) >= 8, '有抓到等式');

// 23×23 的格子，一格一格分到 4 塊
const count = (w, z) => { const n = [0, 0, 0, 0]; for (let r = 0; r < z[0] + z[1]; r++) for (let c = 0; c < w[0] + w[1]; c++) n[(r >= z[0] ? 2 : 0) + (c >= w[0] ? 1 : 0)]++; return n; };
const q = count(k.n, k.n), sum = q.reduce((a, b) => a + b), r = count(k.n, k.m);
ok(q.join() === '400,60,60,9' && sum === k.sum && q[0] + q[3] === k.wrong && q[1] + q[2] === k.miss && k.wrong !== k.sum, '23×23：' + q);
ok(r.join() === '200,30,40,6' && r.reduce((a, b) => a + b) === k.rect && k.rect === 23 * 12, '23×12：' + r);
ok(has(t[2], `＝${q[0]}`, `＝${q[3]}`) && has(t[3], `＝${q[1]}`, '2 條') && has(t[4], `${q[0]}＋${q[1]}＋${q[2]}＋${q[3]}＝${sum}`) && has(t[5], `＝${q[0] + q[3]}`, `少了 ${q[1] + q[2]}`) && has(t[9], '200＋40＋30＋6＝276'), '旁白的數字');
ok(same('(x＋5)^{2}', 'x^{2}＋10x＋25') && !same('(a＋b)^{2}', 'a^{2}＋b^{2}') && has(t[8], 'x^{2}＋10x＋25'), '(x＋5)^{2}');

// 圖
const rects = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], f: m[5] }));
const polys = s => [...s.matchAll(/<path d="M([^"]+)Z" fill="([^"]*)"/g)].map(m => { const p = m[1].split('L').map(z => z.split(' ').map(Number)), X = p.map(z => z[0]), Y = p.map(z => z[1]); return { x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y), f: m[2] }; });
const G1 = 14, U = 42, XL = 112, SIDE = 23 * G1, K10 = 17;   // 新畫法圖放大：一格 14、1＝42、x＝112；key 是磁磚規格，沒放大
const u2 = G1 ** 2, big = i => rects(draw(i)).filter(z => [C.purL, C.blueL, C.priL].includes(z.f)), bar = i => polys(draw(i)).filter(z => z.f === C.blueL)[0];
{ const s = rects(draw(0)).filter(z => z.f === C.purL); ok(s.length === 1 && near(s[0].w, SIDE) && near(s[0].h, SIDE), '第 1 步是一整塊，還沒分 4 塊'); }
[1, 2, 4].forEach(i => { const a = big(i).concat(bar(i)).map(z => Math.round(z.w * z.h / u2)).sort((x, y) => x - y); ok(a.join() === '9,60,60,400', `第 ${i + 1} 步 4 塊的面積 ${a}`); });
{ const s = half(3, 0.58), z = polys(s).find(o => o.f === C.blueL), y = rects(s).find(o => o.f === C.blueL), v = bar(2); ok(near(z.x, y.x) && near(z.y, y.y) && near(z.w, y.w) && near(z.h, y.h), '直的轉過去，跟橫的完全疊在一起'); ok(near(v.w, y.h) && near(v.h, y.w) && v.x > y.x + y.w, '轉之前是直的、在右邊'); }
{ const z = bar(3), y = big(3).find(o => o.f === C.blueL); ok(near(z.w, y.w) && near(z.h, y.h) && y.y - z.y > 8 && y.y - z.y < y.h / 2, '停下來時上面那條錯開一點，看得到 2 條'); }
{ const d = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*stroke="([^"]*)"[^>]*stroke-dasharray/g)].filter(m => m[5] === C.blue).map(m => m.slice(1, 5).map(Number)), v = bar(2), a = d(draw(3)); ok(a.length === 1 && near(a[0][0], v.x) && near(a[0][1], v.y) && near(a[0][2], v.w) && near(a[0][3], v.h) && !d(draw(2)).length, '第 4 步：直條原來的位置留藍色虛線空框'); }
{ const s = draw(5), red = rects(s).filter(z => z.f === C.noL), blue = rects(s).filter(z => z.f === C.blueL); ok(red.length === 2 && red.every(z => Math.round(z.w * z.h / u2) === 60) && blue.length === 0, '錯法：兩條空的是紅色，藍色不見'); }
{ const seen = new Set(); [0.2, 0.35, 0.5, 1].forEach(q => { const s = half(6, q), z = rects(s).concat(polys(s)).filter(o => [C.purL, C.blueL, C.priL].includes(o.f)), a = z.reduce((n, o) => n + o.w * o.h, 0); seen.add(Math.round(z.find(o => o.f === C.priL).w)); ok(z.length === 4 && Math.abs(a / SIDE ** 2 - 1) < 0.01, `刀滑到 ${q}：4 塊加起來還是整塊`); }); ok(seen.size === 4, '刀真的有滑動'); }
{ const s = rects(draw(8)), n = (f, w, h) => s.filter(z => z.f === f && near(z.w, w - 2, 0.2) && near(z.h, h - 2, 0.2)).length, x2 = s.find(z => z.f === C.purL); ok(near(x2.w, XL) && near(x2.h, XL) && s.filter(z => z.f === C.purL).length === 1 && n(C.blueL, U, XL) === 5 && n(C.blueL, XL, U) === 5 && n(C.priL, U, U) === 25, '磁磚 1、5＋5、25'); ok(XL % U && XL + 5 * U === SIDE, 'x 不是 1 的整數倍，拼起來還是同一個大正方形'); ok(k.xl % k.u && k.xl + 5 * k.u === k.side, '磁磚規格沒變'); }
{ const a = big(9).concat(bar(9)).map(z => Math.round(z.w * z.h / K10 ** 2)).sort((x, y) => x - y); ok(a.join() === '6,30,40,200', '第 10 步圖上 ' + a); }

// 每一步停下來時，圖上的字和算式（照畫的順序接起來）要一模一樣
const words = i => [...draw(i).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
const WANT = [
  '23×23 23 23 面積？ 用切的',
  '20 3 20 3 23 ＝20 ＋3',
  '400 9 20 3 20 3 20×20＝400 3×3＝9',
  '400 9 20×3＝60 20 3 20 3 20×3＝60 有 2 條',
  '400 9 60 60 20 3 20 3 400 ＋60 ＋60 ＋9 529',
  '400 9 60 60 20 3 20 3 20 2 ＋3 2 ＝409 不是 529 少了 120',
  'a 2 ab ab b 2 a b a b 都是 4 塊 a 2 b 2 2 塊 ab',
  'a 2 ab ab b 2 a b a b (a＋b) 2 ＝ a 2 ＋2ab ＋b 2',
  'x x 1 1 1 1 1 x x 1 1 1 1 1 x x 1 1 1 1 1 x x 1 1 1 1 1 x x 1 1 1 1 1 x 2 x 5 x 5 x 2 ＋10x ＋25 (x＋5) 2 ＝',
  '200 40 30 6 20 3 10 2 200 ＋40 ＋30 ＋6 276 23×12 ＝276'
];
ok(WANT.length === S.steps.length, '每一步都有對字'); WANT.forEach((w, i) => ok(words(i) === w, `第 ${i + 1} 步圖上的字：${words(i)}`));

// 練習：只有一個選項對，錯的就是規劃寫的那些錯
const P = S.prac, b = P[0].calc.b;
ok(P[0].opts.filter(o => same(o, '(x＋4)^{2}')).length === 1 && same(P[0].opts[P[0].ans], '(x＋4)^{2}') && b === 4, '第 1 題');
const N = P[1].calc, sq = count([N.a, N.b], [N.a, N.b]); ok(P[1].opts[P[1].ans] === String(sq.reduce((x, y) => x + y)) && P[1].opts.includes(String(sq[0] + sq[3])) && P[1].opts.includes(String(sq[0] + sq[1] + sq[3])), '第 2 題 ' + sq);
ok(P[2].ans[0] === ev('(x＋6)^{2}', { x: 1 }) - 1 - 36 && P[2].ans[0] !== 6, '第 3 題');
ok(P[0].ans !== P[1].ans, '正解位置不一樣');
P.slice(0, 2).forEach(p => p.opts.forEach((o, i) => ok(i === p.ans || p.why.includes(o), '有說明錯選項 ' + o)));

console.log(`anim-CA: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
