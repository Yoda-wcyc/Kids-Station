// anim-CV.test.js — 🎬 CV 大邊對大角：邊長和角都從圖上的頂點量回來；外角拼起來、摺過去的角；練習用排序重算（node 測試/anim-CV.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CV.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CV:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i - 1), A.h), has = (s, ...x) => x.every(y => s.includes(y)), near = (a, b, e = 0.4) => Math.abs(a - b) <= e;   // draw(i)＝第 i 步
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), same = (p, q) => D(p, q) < 0.4, ang = (v, p, q) => { const a = [p[0] - v[0], p[1] - v[1]], b = [q[0] - v[0], q[1] - v[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const lines = i => [...draw(i).matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], c: m[5], w: +m[6] })), seg = (i, p, q) => lines(i).some(l => (same(l.p, p) && same(l.q, q)) || (same(l.p, q) && same(l.q, p)));
const polys = i => [...draw(i).matchAll(/<path d="M([\d. L-]+)Z" fill="([^"]*)"/g)].map(m => ({ ps: m[1].split('L').map(x => x.split(' ').map(Number)), c: m[2] })), dots = i => [...draw(i).matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"/g)].map(m => [+m[1], +m[2]]), dot = (i, p) => dots(i).some(q => same(p, q)), word = (i, s) => (draw(i).match(new RegExp('>' + s + '</text>', 'g')) || []).length;
const { A: a, B: b, C: c, D: d, E: e, u } = k;
ok(near(D(a, b) / u, 5, 1e-9) && near(D(b, c) / u, 7, 1e-9) && near(D(a, c) / u, 8, 1e-9), '圖上 5、7、8');
const g = [ang(a, b, c), ang(b, a, c), ang(c, a, b)];
ok(g.map(Math.round).join() === '60,82,38' && near(g[0] + g[1] + g[2], 180, 1e-6) && has(t[6], '8、7、5', '82、60、38') && ['約 82°', '約 60°', '約 38°'].every(x => word(7, x) === 1), '角約 82、60、38');
ok(near(D(a, d) / u, 5, 1e-9) && near(D(d, c) / u, 3, 1e-9) && near(D(b, e), D(d, e), 1e-6) && near(ang(a, b, e), ang(a, e, c), 1e-6) && near(D(b, e) + D(e, c), D(b, c), 1e-6), '摺線平分 ∠A，B 落在 D，多 3');
ok(near(ang(d, a, e), g[1], 1e-6) && near(ang(d, a, e), g[2] + ang(e, d, c), 1e-6) && ang(d, a, e) > g[2], '∠ADE＝∠B＝∠C＋∠DEC');
{ const f = polys(3).find(q => q.c === C.priL).ps; ok(same(f[0], a) && same(f[1], d) && same(f[2], e) && word(3, '3') === 1 && dot(3, d), '第 3 步：摺好的位置'); }
{ // 第 5 步：D 那裡兩塊扇形拼滿 ∠ADE、不重疊
  const w = [...draw(5).matchAll(/<path d="M([\d.-]+) ([\d.-]+)A[\d.]+ [\d.]+ 0 0 [01] ([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)Z" fill="([^"]*)"/g)].map(m => ({ p: [+m[1], +m[2]], q: [+m[3], +m[4]], v: [+m[5], +m[6]], c: m[7] })).filter(x => same(x.v, d));
  const bl = w.find(x => x.c === C.blue), pu = w.find(x => x.c === C.pur); ok(w.length === 2 && near(ang(d, bl.p, bl.q), g[2], 0.5) && near(ang(d, pu.p, pu.q), ang(e, d, c), 0.5) && [bl.p, bl.q].some(x => ang(d, x, a) < 0.5) && [pu.p, pu.q].some(x => ang(d, x, e) < 0.5) && [bl.p, bl.q].some(x => [pu.p, pu.q].some(y => D(x, y) < 0.6)), '第 5 步：兩個角拼滿外角'); }
{ const r = [...draw(7).matchAll(/<rect x="122"[^>]* width="([\d.]+)"[^>]* fill="var/g)].map(m => +m[1] / 28); ok(r.join() === '8,7,5', '第 7 步長條 ' + r); }
{ const l = lines(8); ok(l.some(x => x.c === C.no && ((same(x.p, a) && same(x.q, b)))) && l.some(x => x.c === C.ok && same(x.p, a) && same(x.q, c)), '第 8 步：紅 AB、綠 AC'); }
{ const p = polys(9).filter(q => q.ps.length === 3), o = p[0].ps; ok(near(D(o[0], o[1]), k.leg * 60, 0.2) && near(ang(o[0], o[1], o[2]), k.top / 2, 0.1) && near(ang(o[1], o[0], o[2]), (180 - k.top) / 2, 0.1) && same(p[2].ps[1], p[1].ps[2]), '第 9 步：B 剛好疊到 C'); }
{ const p = polys(10).find(q => q.c === C.paper).ps, m = [D(p[0], p[1]), D(p[1], p[2]), D(p[0], p[2])]; ok(near(ang(p[1], p[0], p[2]), 90, 0.01) && m[2] > m[0] && m[2] > m[1] && m.join() === '240,320,400', '第 10 步：斜邊最長'); }
// 每一步停下來：圖上所有的字照畫的順序接起來，要跟這一步該有的一模一樣
{ const want = [
    '5 7 8 A B C ∠B 和 ∠C 誰比較大？',
    '5 7 8 A B C ∠B 對 AC ∠C 對 AB',
    '5 3 多出 DC＝3 A C B D',
    '兩塊全等 ∠ADE＝∠B A C B D E',
    '∠B ＝ ∠C ＋ ∠DEC ∠B＞∠C A C B D E',
    '5 8 AC＞AB ∠B＞∠C A C B',
    'AC＝8 ∠B 約 82° BC＝7 ∠A 約 60° AB＝5 ∠C 約 38°',
    '5 7 8 A B C AB 最長 ✗ 只是旁邊 對面 ✓',
    'A B C AB＝AC 剛好疊滿 ∠B＝∠C',
    '多出來 A B C 90° 斜邊 90° 最大 斜邊最長'
  ], words = i => [...draw(i).matchAll(/>([^<]*)<\/text>/g)].map(m => m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對');
  want.forEach((w, i) => ok(words(i + 1) === w, `第 ${i + 1} 步圖上的字：${words(i + 1)}`)); }
const [P, Q, W] = S.prac, opp = { '∠A': 'BC', '∠B': 'CA', '∠C': 'AB' }, norm = s => [...s].sort().join('');
{ const [x] = ['∠A', '∠B', '∠C'].map((n, i) => [P.calc.deg[i], n]).sort((x, y) => y[0] - x[0]); ok(P.calc.deg.reduce((x, y) => x + y) === 180 && norm(opp[x[1]]) === norm(P.opts[P.ans]) && P.opts[P.ans] === 'AC' && P.calc.deg.every(z => P.q.includes(z + ' 度')), '題 1'); }
{ const x = Object.keys(opp).sort((x, y) => Q.calc[opp[y]] - Q.calc[opp[x]])[0]; ok(x === Q.opts[Q.ans] && x === '∠A' && 6 + 7 > 9 && Object.values(opp).every(z => Q.q.includes(z + '＝' + Q.calc[z])), '題 2'); }
{ const r = []; for (let i = 1; i < 180; i++) if (W.calc.top + i + i === 180) r.push(i); ok(r.join() === String(W.ans[0]) && r[0] === 50 && has(W.why, '寫 100', '寫 80'), '題 3'); }
ok(P.ans !== Q.ans, '正解位置不一樣');
console.log(`anim-CV: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
