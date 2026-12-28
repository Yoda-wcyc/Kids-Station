// anim-CC.test.js — 🎬 CC 多項式：每一步圖上三種磁磚各幾塊、有沒有疊到、長方形有沒有鋪滿都從座標數；加減乘除用係數陣列另外算、再代數字檢查（node 測試/anim-CC.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CC.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CC:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), half = (i, q) => S.draw({ p: i + q }, A.h), near = (a, b, e = 1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const ev = (s, e) => { let i = 0; const ex = () => { let v = 0, g = 1; if ('＋−'.includes(s[i])) g = s[i++] === '−' ? -1 : 1; v = g * term(); while (i < s.length && '＋−'.includes(s[i])) { g = s[i++] === '−' ? -1 : 1; v += g * term(); } return v; }, term = () => { let v = fac(); while (i < s.length && !'＋−)'.includes(s[i])) { if ('×·'.includes(s[i])) i++; v *= fac(); } return v; }, fac = () => { let v; const m = /^\d+/.exec(s.slice(i)); if (m) { v = +m[0]; i += m[0].length; } else if (s[i] === '(') { i++; v = ex(); i++; } else { v = e[s[i++]]; } const q = /^\^\{(\d+)\}/.exec(s.slice(i)); if (q) { i += q[0].length; v = v ** +q[1]; } return v; }; return ex(); };
const PTS = [{ x: 2 }, { x: 5 }, { x: 11 }, { x: -3 }], same = (p, q) => PTS.every(e => ev(p, e) === ev(q, e));
const eqs = s => (s.match(/[0-9xab()＋−×·^{}＝]+/g) || []).filter(m => /.＝./.test(m)).map(m => m.split('＝'));
S.prac.forEach(p => eqs(p.why).forEach(q => ok(q.every(z => same(z, q[0])), '等式兩邊一樣: ' + q.join('＝'))));

// 係數陣列 [x^{2}, x, 1]
const str = a => a.map((c, i) => c ? (c < 0 ? '−' : '＋') + (Math.abs(c) === 1 && i < 2 ? '' : Math.abs(c)) + ['x^{2}', 'x', ''][i] : '').join('').replace(/^＋/, ''), mul = (p, q) => { const o = [0, 0, 0]; p.forEach((a, i) => q.forEach((b, j) => { o[i + j] += a * b; })); return o; };
const div = (a, d) => { const r = a.slice(), q = []; for (let i = 0; i < 2; i++) { q.push(r[i]); r[i + 1] -= q[i] * d; r[i] = 0; } return { q, r: r[2] }; };   // 除以 x＋d
const sum = k.a.map((x, i) => x + k.b[i]), prod = mul(k.m, k.n), bad = [sum[0] - k.b[0], sum[1] + k.b[1], sum[2] + k.b[2]];
ok(sum.join() === k.sum.join() && prod.join() === k.prod.join() && bad.join() === k.bad.join() && bad.join() !== k.a.join(), `${sum}｜${prod}｜${bad}`);
ok(has(t[1], `(${str(k.a)})＋(${str(k.b)})`, str(sum)) && has(t[3], str(sum), `(${str(k.b)})`, `剩下 ${str(k.a)}`) && has(t[4], str(bad)) && has(t[5], '2x^{2}、3x、4x、6') && has(t[6], str(prod)), '旁白的式子');
ok(same(`(${str(sum)})−(${str(k.b)})`, str(k.a)) && !same(str(bad), str(k.a)) && !same('3x^{2}＋5x', '8x^{3}') && same('(x＋2)(2x＋3)', str(prod)), '代數字進去也對');
{ const d = div(prod, 2), e = div([2, 7, 8], 2); ok(d.q.join() === '2,3' && d.r === 0 && e.q.join() === '2,3' && e.r === k.more && has(t[7], '2x^{2}＋4x', '剩 3x＋6') && has(t[8], '2x＋3') && has(t[9], '2x^{2}＋7x＋8', '餘式是 2') && same('2x^{2}＋7x＋6', '(2x^{2}＋4x)＋(3x＋6)'), '除法'); }

// 圖：磁磚（h.tile 畫的框，每邊縮 1）
const tiles = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="4" fill="([^"]*)"/g)].map(m => ({ x: +m[1] - 1, y: +m[2] - 1, w: +m[3] + 2, h: +m[4] + 2, f: m[5] })).filter(z => [C.purL, C.blueL, C.priL].includes(z.f)), low = z => z.y + z.h / 2 > 135, n = (a, f) => a.filter(z => z.f === f).length, cnt = a => [C.purL, C.blueL, C.priL].map(f => n(a, f)).join();
const clash = a => a.some((p, i) => a.slice(i + 1).some(q => Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x) > 1 && Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y) > 1)), area = a => a.reduce((s, z) => s + z.w * z.h, 0);
const box = a => { const x = Math.min(...a.map(z => z.x)), y = Math.min(...a.map(z => z.y)); return { x, y, w: Math.max(...a.map(z => z.x + z.w)) - x, h: Math.max(...a.map(z => z.y + z.h)) - y }; }, full = a => { const b = box(a); return !clash(a) && Math.abs(area(a) - b.w * b.h) < 60; };
[[1, sum], [3, sum], [4, bad], [5, prod], [6, prod], [7, prod], [8, prod], [9, [2, 7, 8]]].forEach(([i, w]) => { const a = tiles(draw(i)); ok(cnt(a) === w.join() && !clash(a) && a.every(z => z.x >= 0 && z.x + z.w <= 640), `第 ${i + 1} 步 磁磚 ${cnt(a)}（要 ${w}）、沒有疊到、沒有出框`); });
{ const a = tiles(draw(3)); ok(cnt(a.filter(z => !low(z))) === k.a.join() && cnt(a.filter(low)) === k.b.join(), '減法：上面剩的、下面拿走的'); }
{ const a = tiles(half(1, 0.3)); ok(cnt(a.filter(z => !low(z))) === k.a.join() && cnt(a.filter(low)) === k.b.join(), '加法：合起來之前是兩排'); }
{ const a = tiles(draw(1)); ok(cnt(a) === sum.join() && !clash(a) && !a.some(low), '加法：最後全部併到上面那排'); }
{ const a = tiles(draw(2)); ok(cnt(a) === '3,5,0' && !clash(a), '第 3 步只看 3x^{2} 和 5x'); }
{ const s = draw(4), red = [...s.matchAll(/stroke="([^"]*)" stroke-width="5"/g)].filter(m => m[1] === C.no).length; ok(red === k.b[1] + k.b[2], '多出來的有紅框 ' + red); }
{ const xl = [0.2, 0.34, 0.48].map(q => tiles(half(2, q))), w = xl.map(a => a.find(z => z.f === C.purL)), b = xl.map(a => a.find(z => z.f === C.blueL)); ok(w.every((z, i) => near(z.w, z.h) && near(z.h, b[i].h) && near(b[i].w, k.u)) && new Set(w.map(z => Math.round(z.w))).size === 3, '伸縮：正方形兩邊都變、長條只有一邊變'); }
const W = 2 * k.xl + 3 * k.u, H = k.xl + 2 * k.u;
[5, 8].forEach(i => { const a = tiles(draw(i)), b = box(a); ok(full(a) && near(b.w, W) && near(b.h, H), `第 ${i + 1} 步鋪滿 (2x＋3)×(x＋2)`); });
{ const a = tiles(draw(7)), L = a.filter(z => z.x < 400 && z.x + z.w <= 70 + 2 * k.xl + 1), b = box(L), R = a.filter(z => !L.includes(z)); ok(cnt(L) === '2,4,0' && full(L) && near(b.w, 2 * k.xl) && near(b.h, H) && cnt(R) === '0,3,6' && R.every(z => z.x > 70 + W), '先放 2x，用掉 2x^{2}＋4x，剩 3x＋6'); }
{ const a = tiles(draw(6)).filter(z => z.f === C.blueL); ok(a.length === 7 && a.every(z => near(z.w, k.u) && near(z.h, k.xl)), '7 條都站著'); }
{ const a = tiles(draw(9)); ok(full(a.filter(z => z.x < 400)) && cnt(a.filter(z => z.x > 400)) === '0,0,2', '剩 2 塊在外面'); }

ok(cnt(tiles(half(0, 0.1))) === '1,1,1', '第 1 步一開始就看得到磁磚');
{ const xl = [0.1, 0.45, 0.8].map(q => tiles(half(0, q))), w = xl.map(a => a.map(z => Math.round(z.w)).join()); ok(new Set(w.map(z => z.split(',')[0])).size === 3 && xl.every(a => near(a[1].h, a[0].h) && near(a[1].w, k.u) && near(a[2].w, k.u) && near(a[2].h, k.u)), '第 1 步伸縮：x^{2}、x 跟著變，1 不變'); }

// 每一步停下來時，圖上的字和算式（照畫的順序接起來）要一模一樣
const words = i => [...draw(i).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
const WANT = [
  'x 2 x 1 x x 1 x 1 1 大正方形 跟著變 長條 跟著變 小方塊 不變',
  'x 2 x 2 x 2 x x x x x 1 1 1 1 1 (2x 2 ＋3x＋1)＋(x 2 ＋2x＋4) 3x 2 ＋5x ＋5',
  'x 2 x 2 x 2 x x x x x 兩邊都變 只變一邊 3x 2 ＋5x＝8x 3  ✗ 不是同一種，不能合',
  '拿走 x 2 x 2 x 2 x x x x x 1 1 1 1 1 (3x 2 ＋5x＋5)−(x 2 ＋2x＋4) ＝ 2x 2 ＋3x ＋1',
  'x 2 x 2 x x x x x x x 1 1 1 1 1 1 1 1 1 紅框：多出來的 (3x 2 ＋5x＋5)−(x 2 ＋2x＋4) ＝3x 2 ＋5x＋5−x 2 ＋2x＋4 ✗ 變成 2x 2 ＋7x＋9',
  'x 2 x 2 x x x x x x x 1 1 1 1 1 1 2x 3 x 2 (x＋2)(2x＋3) ＝ 2x 2 ＋3x ＋4x ＋6',
  'x 2 x 2 x x x 1 1 1 1 1 1 x x x x 2x 2 ＋3x＋4x ＋6 ＝2x 2 ＋7x ＋6',
  '？ x 2 x 2 1 1 1 1 1 1 x x x x x x x 2x x 2 2x 2 ＋7x ＋6 全部 2x 2 ＋4x 放 2x 用掉 −) 3x ＋6 剩下',
  'x 2 x 2 1 1 1 1 1 1 x x x x x x x 2x 3 x 2 另一邊 2x ＋3 3x ＋6 剩下 3x ＋6 放 3 用掉 −) 0 剛好用完',
  'x 2 x 2 1 1 1 1 1 1 x x x x x x x 1 1 2x 3 x 2 剩下 2 塊 2x 2 ＋7x＋8＝(x＋2)(2x＋3)＋2 商 2x＋3 \u3000餘式 2'
];
ok(WANT.length === S.steps.length, '每一步都有對字'); WANT.forEach((w, i) => ok(words(i) === w, `第 ${i + 1} 步圖上的字：${words(i)}`));

// 練習
const P = S.prac, one = (p, q) => p.opts.filter(o => same(o, q)).length === 1 && same(p.opts[p.ans], q);
{ const c = P[0].calc, a = c.a.map((x, i) => x - c.b[i]); ok(one(P[0], str(a)) && P[0].q.includes(`(${str(c.a)})−(${str(c.b)})`) && P[0].opts.includes(str([a[0], c.a[1] + c.b[1], c.a[2] + c.b[2]])), '第 1 題 ' + str(a)); }
{ const c = P[1].calc, a = mul(c.a, c.b); ok(one(P[1], str(a)) && same('(x＋3)(2x＋1)', str(a)), '第 2 題 ' + str(a)); }
{ const c = P[2].calc, d = div(c.a, c.b); ok(P[2].ans[0] === d.r && d.r === ev(str(c.a), { x: -c.b }) && d.q.join() === '1,3', '第 3 題 餘 ' + d.r); }
ok(P[0].ans !== P[1].ans, '正解位置不一樣');
P.slice(0, 2).forEach(p => p.opts.forEach((o, i) => ok(i === p.ans || p.why.includes(o), '有說明錯選項 ' + o)));

console.log(`anim-CC: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
