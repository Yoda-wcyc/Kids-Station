// anim-CH.test.js — 🎬 CH 因式分解：每一個分解都代數字乘回去；圖上的碎片真的拼成長方形、缺幾塊、L 形轉過去剛好接上，都從座標量（node 測試/anim-CH.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CH.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CH:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 1) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const ev = (s, e) => { let i = 0; const ex = () => { let v = 0, g = 1; if ('＋−'.includes(s[i])) g = s[i++] === '−' ? -1 : 1; v = g * term(); while (i < s.length && '＋−'.includes(s[i])) { g = s[i++] === '−' ? -1 : 1; v += g * term(); } return v; }, term = () => { let v = fac(); while (i < s.length && !'＋−)'.includes(s[i])) { if ('×·'.includes(s[i])) i++; v *= fac(); } return v; }, fac = () => { let v; const m = /^\d+/.exec(s.slice(i)); if (m) { v = +m[0]; i += m[0].length; } else if (s[i] === '(') { i++; v = ex(); i++; } else { v = e[s[i++]]; } const q = /^\^\{(\d+)\}/.exec(s.slice(i)); if (q) { i += q[0].length; v = v ** +q[1]; } return v; }; return ex(); };
const PTS = [{ x: 2 }, { x: 5 }, { x: 11 }, { x: -4 }], same = (p, q) => PTS.every(e => ev(p, e) === ev(q, e));

// 旁白的每一個分解：[第幾步, 原式, 分解]
[[1, 'x^{2}＋3x', 'x(x＋3)'], [2, 'x^{2}＋x', 'x(x＋1)'], [4, '6x^{2}＋9x', '3x(2x＋3)'], [5, 'x^{2}＋6x＋9', '(x＋3)^{2}'], [7, 'x^{2}−9', '(x＋3)(x−3)'], [9, '2x^{2}−18', '2(x^{2}−9)'], [9, '2x^{2}−18', '2(x＋3)(x−3)']].forEach(([i, p, q]) => ok(has(t[i], p, q) && same(p, q), `第 ${i + 1} 步 ${p}＝${q}`));
ok(same('3(2x^{2}＋3x)', '6x^{2}＋9x') && has(t[4], '3 份 (2x^{2}＋3x)'), '先提 3');
ok(!same('x^{2}＋x', 'x·x') && !same('x^{2}−9', '(x−3)^{2}') && same('(x−3)^{2}', 'x^{2}−6x＋9') && has(t[8], 'x^{2}−6x＋9'), '錯法真的不一樣');
ok(!same('x^{2}＋10x＋9', '(x＋5)^{2}') && 5 * 5 === 25 && has(t[6], '25 塊', '9 塊', '各 5 條'), 'x^{2}＋10x＋9 不是完全平方');

// 圖
const R0 = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)" rx="(\d+)" fill="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], rx: +m[5], f: m[6] }));
const tiles = s => R0(s).filter(z => z.rx === 4).map(z => ({ x: z.x - 1, y: z.y - 1, w: z.w + 2, h: z.h + 2, f: z.f })), cnt = a => [C.purL, C.blueL, C.priL].map(f => a.filter(z => z.f === f).length).join();
const clash = a => a.some((p, i) => a.slice(i + 1).some(q => Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x) > 1 && Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y) > 1)), box = a => { const x = Math.min(...a.map(z => z.x)), y = Math.min(...a.map(z => z.y)); return { x, y, w: Math.max(...a.map(z => z.x + z.w)) - x, h: Math.max(...a.map(z => z.y + z.h)) - y }; }, full = a => { const b = box(a); return !clash(a) && Math.abs(a.reduce((s, z) => s + z.w * z.h, 0) - b.w * b.h) < 60; };
[[1, 3], [2, 1]].forEach(([i, n]) => { const a = tiles(draw(i)), b = box(a); ok(cnt(a) === `1,${n},0` && full(a) && near(b.h, k.xl) && near(b.w, k.xl + n * k.u), `第 ${i + 1} 步拼成 x 乘 x＋${n}`); });
ok(/rotate\(/.test(draw(0)), '第 1 步碎片散開');
{ const a = tiles(draw(3)), z = R0(draw(3)).filter(o => o.f === C.noL); ok(cnt(a) === '1,0,0' && z.length === 1 && near(z[0].w, k.u, 3), '第 4 步：寬 1 的空位是紅的'); }
{ const z = R0(draw(4)), p = z.filter(o => o.f === C.purL), b = z.filter(o => o.f === C.blueL), q = box(p.concat(b)); ok(p.length === 3 && b.length === 3 && full(p.concat(b)) && near(q.h, 3 * k.xl) && (draw(4).match(/>x<\/text>/g) || []).length >= 9 && near(q.w, 2 * k.xl + 3 * k.u) && 3 * 2 === k.big[0] && 3 * 3 === k.big[1], '第 5 步：3 份拼成 3x 乘 2x＋3');
  const y = R0(S.draw({ p: 4.6 }, A.h)).filter(o => o.f === C.purL); ok(y[1].y - y[0].y > k.xl + 10, '一開始是分開的 3 份'); }
{ const a = tiles(draw(5)), b = box(a); ok(cnt(a) === '1,6,9' && full(a) && near(b.w, b.h) && near(b.w, k.xl + 3 * k.u), '第 6 步：1、6、9 拼成正方形'); }
{ const s = draw(6), a = tiles(s), no = R0(s).filter(z => z.f === C.noL); ok(cnt(a) === '1,10,9' && no.length === 25 - 9 && !clash(a) && s.includes('還缺') && no.every(z => !clash(a.concat(z))), '第 7 步：角落 25 格只有 9 塊、缺 ' + no.length); }
const polys = s => [...s.matchAll(/<path d="M([^"]+)Z" fill="([^"]*)"/g)].map(m => { const p = m[1].split('L').map(z => z.split(' ').map(Number)), X = p.map(z => z[0]), Y = p.map(z => z[1]); return { x: Math.min(...X), y: Math.min(...Y), w: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y), f: m[2] }; });
{ const p = polys(draw(7)), b = box(p), u = k.lu; ok(p.length === 2 && full(p) && near(b.w, (k.lx + k.lb) * u) && near(b.h, (k.lx - k.lb) * u) && near(b.w * b.h / u / u, k.lx ** 2 - 9, 0.5), '第 8 步：拼成 x＋3 乘 x−3，面積是 x^{2}−9'); }
{ const s = draw(8), z = R0(s), g = z.find(o => o.f === C.purL), r = z.filter(o => o.f === C.noL), all = (k.lx ** 2 - 9) * k.lu ** 2, ar = a => a.reduce((n, o) => n + o.w * o.h, 0); ok(r.length === 2 && near(g.w, g.h) && near((ar([g]) + ar(r)) / all, 1, 0.01) && near(g.w, (k.lx - k.lb) * k.lu), '第 9 步：(x−3)^{2} 加紅色兩塊才是整個 L 形'); }
{ const p = polys(draw(9)); ok(p.length === 4 && [0, 2].every(i => full(p.slice(i, i + 2))) && near(p[0].w, p[2].w) && 2 * 9 === k.two, '第 10 步：一樣的 2 份'); }

{ const s = S.draw({ p: 7.35 }, A.h), p = polys(s); ok(p.length === 2 && near(p[1].y, p[0].y + p[0].h) && near(p[1].w, p[0].w - k.lb * k.lu) && !/opacity="0\.\d+"><path/.test(s) && s.includes('>9<'), '第 8 步：剪之前先看清楚 L 形和挖掉的 9'); }

// 每一步停下來時，圖上的字一字不差（磚上的字除外）
const SAY = [
  '乘開：切成碎片',
  'x2＋3x＝x(x＋3)xx3',
  'x2＋x＝x(x＋1)xx1',
  'x2＋x＝x·x✗xx1少了這條',
  '6x2＋9x＝3(2x2＋3x)3x2x3＝3x(2x＋3)提乾淨了 ✓',
  'x2＋6x＋9一邊3條角落9塊x3x3＝(x＋3)2',
  'x2＋10x＋9x5x5兩邊各5條角落要25塊只有9塊還缺，拼不滿',
  'x3x−3x2−9＝(x＋3)(x−3)',
  'x2−9＝(x−3)2✗x−3x−3(x−3)2少了少了乘開檢查x2−6x＋9≠x2−9',
  '一樣的2份x3x−3x3x−32x2−18＝2(x＋3)(x−3)'];
SAY.forEach((w, i) => { const s = [...S.draw({ p: i + 1 }, A.h).matchAll(/<text [^>]*>([^<]*)<|<circle /g)].map(m => m[1] || '·').join(''); ok(new RegExp('^(x2|x|1)*$').test(s.slice(0, -w.length)) && s.endsWith(w), `第 ${i + 1} 步圖上的字：${s}`); });

// 練習
const P = S.prac, gcd = (a, b) => b ? gcd(b, a % b) : a;
{ const c = P[0].calc, g = gcd(c.a[0], c.a[1]), want = `${g}x(${c.a[0] / g}x＋${c.a[1] / g})`; ok(P[0].opts[P[0].ans] === want && same(want, '8x^{2}＋12x') && P[0].opts.filter((o, i) => i !== P[0].ans && same(o, '8x^{2}＋12x')).join() === '4(2x^{2}＋3x)' && P[0].q.includes('不能再提'), '第 1 題 ' + want); }
ok(P[1].opts.filter(o => same(o, 'x^{2}−49')).length === 1 && same(P[1].opts[P[1].ans], 'x^{2}−49') && same('(x−49)(x＋1)', 'x^{2}−48x−49') && same('(x−7)^{2}', 'x^{2}−14x＋49'), '第 2 題');
ok(P[2].ans[0] === ev('(x＋6)^{2}', { x: 1 }) - 1 - 36, '第 3 題');
ok(P[0].ans !== P[1].ans, '正解位置不一樣');
P.slice(0, 2).forEach(p => p.opts.forEach((o, i) => ok(i === p.ans || p.why.includes(o), '有說明錯選項 ' + o)));

console.log(`anim-CH: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
