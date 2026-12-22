// anim-AJ.test.js — 🎬 AJ 柱體表面積：一個面一個面加（0.01 當單位的整數）；側面攤開的每一刻長度都等於底面一圈；圖上量長方形和底面是不是同一個比例（node test/anim-AJ.test.js）
'use strict';
const path = require('path'), fs = require('fs'), dir = path.join(__dirname, '..', 'math', 'anim');
const S = require(path.join(dir, 'AJ.js')), A = require(path.join(dir, '..', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AJ:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h);
const plus = (x, n) => { let s = 0; for (let i = 0; i < n; i++) s += x; return s; }, dec = c => { const s = String(c).padStart(3, '0'); return (s.slice(0, -2) + '.' + s.slice(-2)).replace(/\.?0+$/, ''); };
const shoe = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const disc = r => plus(314, r * r), around = r => plus(314, r + r);
// 三角柱：3 個側面一個一個加，再加 2 個底面
const T3 = [[0, 0], [4, 0], [0, -3]], len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), edges = T3.map((p, i) => len(p, T3[(i + 1) % 3])), faces = edges.reduce((s, e) => s + e * 6, 0);
ok(edges.slice().sort().join() === '3,4,5' && 3 * 3 + 4 * 4 === 5 * 5 && faces === 72 && faces + shoe(T3) * 2 === 84 && k.side === 72 && k.sa === 84 && k.round === 12 && k.base === shoe(T3), 'prism 72 / 84');
const side = plus(around(3), 5), sa = side + disc(3) + disc(3), open = side + disc(3);
ok(dec(around(3)) === '18.84' && dec(side) === '94.2' && dec(sa) === '150.72' && dec(open) === '122.46' && [k.len, k.cside, k.cbase, k.csa, k.open].every((x, i) => Math.round(x * 100) === [around(3), side, disc(3), sa, open][i]), 'cylinder 18.84 / 94.2 / 150.72 / 122.46');

// 攤開的每一刻：每一段的長不變；包起來時頭尾接在一起、攤平時是一直線
const total = L => L.slice(1).reduce((s, p, i) => s + len(p, L[i]), 0);
[0, 0.2, 0.5, 0.8, 1].forEach(f => { ok(Math.abs(total(k.triLine(f)) - 12) < 1e-9, 'prism wrap length 12 at ' + f); ok(Math.abs(total(k.cirLine(f)) - 2 * Math.PI * 3) < 0.01, 'cylinder wrap length at ' + f); });
const ends = L => len(L[0], L[L.length - 1]);
ok(ends(k.triLine(0)) < 1e-9 && ends(k.cirLine(0)) < 1e-9 && Math.abs(ends(k.triLine(1)) - 12) < 1e-9 && Math.abs(ends(k.cirLine(1)) - 18.84) < 0.02, 'closed when wrapped, straight when flat');

// 圖上量：攤平後的外框和底面
const num = s => (s.match(/-?[\d.]+ -?[\d.]+/g) || []).map(x => x.split(' ').map(Number));
const els = s => (s.match(/<(path|line) [^>]*>/g) || []).map(r => { const q = a => (new RegExp(` ${a}="([^"]*)"`).exec(r) || [])[1]; return { p: q('d') ? num(q('d')) : [[+q('x1'), +q('y1')], [+q('x2'), +q('y2')]], z: /Z$/.test(q('d') || ''), fill: q('fill'), c: q('stroke'), w: +q('stroke-width'), dash: q('stroke-dasharray') }; });
const ext = (ps, i) => [Math.min(...ps.map(p => p[i])), Math.max(...ps.map(p => p[i]))], wid = (ps, i) => ext(ps, i)[1] - ext(ps, i)[0], near = (a, b, e = 0.5) => Math.abs(a - b) < e;
const wall = (i, fills) => [].concat(...els(draw(i)).filter(e => e.z && e.p.length === 4 && fills.includes(e.fill)).map(e => e.p));
[1, 2, 3].forEach(i => { const w = wall(i, [C.okL, C.priL, C.purL]), b = els(draw(i)).filter(e => e.z && e.p.length === 3 && e.fill === C.blueL);
  ok(near(wid(w, 0), 12 * k.ut) && near(wid(w, 1), 6 * k.ut), `step ${i + 1}: side rectangle 12 × 6: ${wid(w, 0) / k.ut} × ${wid(w, 1) / k.ut}`);
  ok(b.length === 2 && b.every(e => { const l = e.p.map((p, j) => len(p, e.p[(j + 1) % 3]) / k.ut).sort(); return near(l[0], 3, 0.02) && near(l[1], 4, 0.02) && near(l[2], 5, 0.02); }), `step ${i + 1}: 2 bases with sides 3, 4, 5 on the same scale`); });
[5, 6, 7, 8, 9].forEach(i => { const w = wall(i, [C.priL]), s = draw(i), round = els(s).filter(e => e.z && e.p.length === 72 && (e.fill === C.blueL || e.dash));
  ok(near(wid(w, 0), 18.84 * k.uc) && near(wid(w, 1), 5 * k.uc), `step ${i + 1}: side rectangle 18.84 × 5: ${wid(w, 0) / k.uc} × ${wid(w, 1) / k.uc}`);
  ok(round.length === 2 && round.every(e => near(wid(e.p, 0), 6 * k.uc) && near(wid(e.p, 1), 6 * k.uc)), `step ${i + 1}: 2 circles, 6 across, same scale`); });
ok(els(draw(9)).filter(e => e.z && e.p.length === 72 && e.fill === C.blueL).length === 1, 'step 10: only 1 base left');
// 顏色：底面三條邊和長方形的長，一樣顏色的一樣長
{ const m = {}; els(draw(2)).filter(e => e.w === 8).forEach(e => { (m[e.c] = m[e.c] || []).push(len(...e.p) / k.ut); }); ok([[C.ok, 3, 2], [C.pur, 5, 2], [C.pri, 4, 1]].every(([c, l, n]) => m[c] && m[c].length === n && m[c].every(x => near(x, l, 0.02))), 'step 3: matching colours are matching lengths ' + JSON.stringify(m)); }
// 直徑：長方形上可以排 3 條，還剩一點點（不到半條）
{ const d = els(draw(7)).filter(e => e.w === 6 && e.c === C.no), l = d.map(e => len(...e.p)); ok(d.length === 4 && l.filter(x => near(x, 6 * k.uc)).length === 1 && l.filter(x => near(x, 6 * k.uc - 8)).length === 3 && 1884 - 600 * 3 > 0 && 1884 - 600 * 3 < 300, 'step 8: 3 diameters and a bit'); }
// 立體畫法跟 AI 同一份
{ const cut = f => { const s = fs.readFileSync(path.join(dir, f), 'utf8'), i = s.indexOf('  // 柱體的立體畫法'); return s.slice(i, s.indexOf('return s + h.path(run(true, z0)', i)); }; ok(cut('AI.js').length > 500 && cut('AI.js') === cut('AJ.js'), 'same solid drawing code as AI'); }

// 說明文字
ok(t[0].includes('3、4、5 公分，高 6 公分') && t[2].includes('3＋4＋5＝12') && t[3].includes('12×6＝72') && t[3].includes('72＋6×2＝84') && t[6].includes('6×3.14＝' + dec(around(3))) && t[6].includes('18.84×5＝' + dec(side)) && t[8].includes('3×3×3.14＝' + dec(disc(3))) && t[8].includes('94.2＋28.26×2＝' + dec(sa)) && t[9].includes('94.2＋28.26＝' + dec(open)), 'step text');

// 練習
const [a, b, c] = S.prac, val = o => o.match(/[\d.]+/)[0], one = (P, x) => +val(P.opts[P.ans]) === +x && P.opts.filter(o => +val(o) === +x).length === 1, all = P => P.opts.filter((_, i) => i !== P.ans).every(o => P.why.includes(val(o)));
const s2 = plus(around(4), 10); ok(one(a, dec(s2 + disc(4))) && val(a.opts[a.ans]) === '301.44' && a.q.includes('半徑 4 公分、高 10 公分') && a.q.includes('沒有蓋子') && all(a) && [s2 + 2 * disc(4), 8 * 10 * 100 + disc(4), s2].every(x => a.opts.includes(dec(x) + ' 平方公分')), 'prac 1: ' + a.opts[a.ans]);
const q = [[0, 0], [6, 0], [0, 8]], sd = q.map((p, i) => len(p, q[(i + 1) % 3])).reduce((s, e) => s + e * 5, 0), bs = shoe(q); ok(b.ans[0] === sd + bs * 2 && b.ans[0] === 168 && sd === 120 && b.q.includes('6、8、10 公分') && b.q.includes('高是 5 公分') && [sd + bs, sd + 6 * 8 * 2, sd].every(x => b.why.includes(`寫 ${x} `)), 'prac 2: ' + b.ans);
ok(one(c, dec(around(5))) && val(c.opts[c.ans]) === '31.4' && c.q.includes('半徑 5 公分') && all(c) && [1000, 5 * 314, disc(5)].every(x => c.opts.includes(dec(x) + ' 公分')), 'prac 3: ' + c.opts[c.ans]);
console.log(`anim-AJ: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
