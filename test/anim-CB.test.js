// anim-CB.test.js — 🎬 CB 差的平方不是平方差：100 格一格一格數被蓋幾次；L 形剪開轉過去真的拼成 13×7；52×48 變成 50×50 缺 2×2；文字裡每個等式代數字進去算（node 測試/anim-CB.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CB.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CB:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const ev = (s, e) => { let i = 0; const ex = () => { let v = 0, g = 1; if ('＋−'.includes(s[i])) g = s[i++] === '−' ? -1 : 1; v = g * term(); while (i < s.length && '＋−'.includes(s[i])) { g = s[i++] === '−' ? -1 : 1; v += g * term(); } return v; }, term = () => { let v = fac(); while (i < s.length && !'＋−)'.includes(s[i])) { if ('×·'.includes(s[i])) i++; v *= fac(); } return v; }, fac = () => { let v; const m = /^\d+/.exec(s.slice(i)); if (m) { v = +m[0]; i += m[0].length; } else if (s[i] === '(') { i++; v = ex(); i++; } else { v = e[s[i++]]; } const q = /^\^\{(\d+)\}/.exec(s.slice(i)); if (q) { i += q[0].length; v = v ** +q[1]; } return v; }; return ex(); };
const PTS = [{ x: 2, a: 7, b: 3 }, { x: 5, a: 14, b: 9 }, { x: 11, a: 13, b: 6 }], same = (p, q) => PTS.every(e => ev(p, e) === ev(q, e));
const eqs = s => (s.match(/[0-9xab()＋−×·^{}＝]+/g) || []).filter(m => /.＝./.test(m)).map(m => m.split('＝'));
t.concat(S.prac.map(p => p.why)).forEach(s => eqs(s).forEach(q => ok(q.every(z => same(z, q[0])), '等式兩邊一樣: ' + q.join('＝'))));
ok(t.concat(S.prac.map(p => p.why)).reduce((n, s) => n + eqs(s).length, 0) >= 11, '有抓到等式');

// 10×10 的格子：右邊 3 欄蓋一次、下面 3 列蓋一次
let clear = 0, once = 0, twice = 0, L = 0;
for (let r = 0; r < k.a; r++) for (let c = 0; c < k.a; c++) { const n = (c >= k.a - k.b ? 1 : 0) + (r >= k.a - k.b ? 1 : 0); if (!n) clear++; else if (n === 1) once++; else twice++; if (n < 2) L++; }
ok(clear === k.sq && twice === 9 && (once + 2 * twice) / 2 === k.strip && 100 - 2 * k.strip === k.over && k.over + twice === clear, `沒蓋到 ${clear}、蓋兩次 ${twice}`);
ok(L === k.diff && L === 13 * 7 && L !== clear, 'L 形 ' + L);
ok(has(t[1], '＝30') && has(t[3], '100−30−30＝40', '40＋9＝49', '7×7') && has(t[5], '＝91', '不是 7×7') && has(t[7], '13×7＝91') && has(t[9], '＝2496') && 52 * 48 === k.fast, '旁白的數字');
ok(!same('(a−b)^{2}', 'a^{2}−b^{2}') && !same('(a−b)^{2}', 'a^{2}−2ab−b^{2}'), '錯法算出來不一樣');

// 圖
const rects = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="[\d.]+" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], f: m[5] }));
const polys = s => [...s.matchAll(/<path d="M([^"]+)Z" fill="([^"]*)"/g)].map(m => { const p = m[1].split('L').map(z => z.split(' ').map(Number)), X = p.map(z => z[0]), Y = p.map(z => z[1]); let a = 0; p.forEach((z, i) => { const q = p[(i + 1) % p.length]; a += z[0] * q[1] - q[0] * z[1]; }); return { x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y), a: Math.abs(a / 2), f: m[2] }; });
const g = k.k, cell = z => [z.x - k.x0, z.y - k.y0, z.w, z.h].map(n => Math.round(n / g)).join();
{ const s = rects(draw(2)).filter(z => z.f === C.no).map(cell); ok(s.join('|') === '7,0,3,10|0,7,10,3', '兩張紅紙的位置 ' + s); }
[3, 4].forEach(i => { const s = rects(draw(i)); ok(s.filter(z => z.f === C.priL).map(cell).join() === '7,7,3,3' && s.filter(z => z.f === C.okL).map(cell).join() === '0,0,7,7', `第 ${i + 1} 步：補的在角落、剩 7×7`); });
{ const s = draw(5), l = polys(s).find(z => z.f === C.purL); ok(Math.round(l.a / g / g) === 91 && !rects(s).some(z => z.f === C.no), 'L 形面積 91、沒有紅紙'); }
{ const p = polys(draw(6)).filter(z => [C.purL, C.blueL].includes(z.f)); ok(p.map(z => Math.round(z.a / g / g)).join() === '70,21' && p[1].y > p[0].y + p[0].h + 5, '剪成 70 和 21，中間有縫'); }
{ const p = polys(draw(7)).filter(z => [C.purL, C.blueL].includes(z.f)); ok(p.map(cell).join('|') === '0,0,10,7|10,0,3,7', '接成 13×7：' + p.map(cell)); }
{ const p = polys(draw(8)).filter(z => [C.purL, C.blueL].includes(z.f)); ok(p.length === 2 && near(p[0].x + p[0].w, p[1].x) && near(p[0].h, p[1].h) && near(p[0].y, p[1].y), '第 9 步右圖也接好'); }
{ const s = draw(9), b = rects(s).find(z => z.f === C.purL), z = polys(s).find(o => o.f === C.blue), m = rects(s).find(o => o.f === C.noL), n = k.k2; ok(near(b.w / n, 50, 0.1) && near(b.h / n, 48, 0.1) && near(z.w / n, 48, 0.1) && near(z.h / n, 2, 0.1) && near(z.y, b.y + b.h) && near(z.x, b.x) && near(m.w / n, 2, 0.1) && near(m.x, z.x + z.w) && near(m.y, z.y), '50×50 缺右下角 2×2');
  const v = Object.assign(A.stateAt(S, 9), { q: 0.5 }), y = polys(S.draw(v, A.h)).find(o => o.f === C.blue); ok(near(y.w / n, 2, 0.1) && near(y.h / n, 48, 0.1) && near(y.x, b.x + b.w), '搬之前在右邊，一共 52×48'); }

// 練習
const P = S.prac, one = (p, f) => p.opts.filter(f).length === 1 && f(p.opts[p.ans]);
ok(one(P[0], o => same(o, '(x−5)^{2}')), '第 1 題');
const n2 = P[1].calc, n3 = P[2].calc; ok(one(P[1], o => +o === (n2.a - n2.b) * 98) && has(P[1].opts.join(), String(100 * 100 - 4), String(10000 - 400 - 4), String(10000 - 200 + 4)), '第 2 題');
ok(one(P[2], o => +o === (n3.a + n3.b) * (n3.a - n3.b)) && has(P[2].opts.join(), String(10000 + 9), String(97 * 97)), '第 3 題');
ok(new Set(P.map(p => p.ans)).size === 3, '正解位置都不一樣');
P.forEach(p => p.opts.forEach((o, i) => ok(i === p.ans || p.why.includes(o), '有說明錯選項 ' + o)));

console.log(`anim-CB: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
