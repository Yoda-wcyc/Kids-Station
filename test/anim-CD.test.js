// anim-CD.test.js — 🎬 CD 平方根：用整數夾 √3（放大 10^n 倍比平方，不用 Math.sqrt）、從圖上量正方形和數線的位置、錯法真的算一次（node 測試/anim-CD.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CD.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CD:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.15) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const at = (e, a) => (new RegExp(` ${a}="([^"]*)"`).exec(e) || [])[1], els = (s, tag) => (s.match(new RegExp(`<${tag} [^>]*>`, 'g')) || []);
const rects = s => els(s, 'rect').map(e => ({ x: +at(e, 'x'), y: +at(e, 'y'), w: +at(e, 'width'), h: +at(e, 'height'), f: at(e, 'fill') }));
const circs = s => els(s, 'circle').map(e => ({ x: +at(e, 'cx'), y: +at(e, 'cy'), f: at(e, 'fill') }));
const texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] }));
// 最大的整數 m 使 m×m ≤ n：一個一個試
const isq = n => { let m = 0; while ((m + 1) * (m + 1) <= n) m++; return m; };

// √3 夾在哪：把 3 放大 100、10000、1000000 倍
ok(isq(k.n) === 1 && isq(k.n * 100) === 17 && isq(k.n * 1e4) === 173 && isq(k.n * 1e6) === 1732, '1、1.7、1.73、1.732');
ok(k.z1[0] * 10 === 17 && k.z1[1] * 10 === 18 && Math.round(k.z2[0] * 100) === 173 && Math.round(k.z2[1] * 100) === 174, '兩次夾住的數');
const dec = (m, d) => String(m * m).replace(new RegExp(`(\\d{${d}})$`), '.$1');   // 17×17＝289 → 2.89
ok(has(t[4], '1.72＝' + dec(17, 2), '1.82＝' + dec(18, 2)) && has(t[5], '1.732＝' + dec(173, 4), '1.742＝' + dec(174, 4), '大約是 1.73'), '旁白的平方數：' + [17, 18, 173, 174].map(x => x * x));
ok(289 < 300 && 324 > 300 && 29929 < 30000 && 30276 > 30000, '太小、太大沒寫反');
// 錯法 3÷2：1.5×1.5＝2.25，跟 3 不一樣
ok(15 * 15 === 225 && 225 !== 300 && k.half * 2 === k.n && has(t[2], '3÷2＝1.5', '1.5×1.5＝2.25', '不夠 3'), '3÷2 錯在 2.25');

// 第 1 步：格子一格一格數
{ const R = rects(draw(0)); ok(R.filter(r => r.f === C.blueL).length === 4 && R.filter(r => r.f === C.priL).length === 9 && has(t[0], '面積 4', '邊長是 2', '面積 9', '邊長是 3'), '4 格和 9 格'); ok(new Set(R.filter(r => r.w === 74).map(r => r.x + ',' + r.y)).size === 13, '格子沒疊到'); }
// 第 2 步：三個正方形的面積比 1：3：4，左下角同一點
{ const R = rects(draw(1)).filter(r => near(r.x, k.x0) && near(r.y + r.h, k.by)), a = R.map(r => r.w * r.h / k.u / k.u).sort((x, y) => x - y); ok(R.length === 3 && R.every(r => near(r.w, r.h)) && near(a[0], 1, 0.01) && near(a[1], 3, 0.01) && near(a[2], 4, 0.01), '面積 1、3、4：' + a); }
// 第 3 步：紅色正方形面積 2.25，比紫色小
{ const R = rects(draw(2)), a = f => { const r = R.find(x => x.f === f); return r.w * r.h / k.u / k.u; }; ok(near(a(C.noL), 2.25, 0.01) && near(a(C.purL), 3, 0.01), '紅 2.25、紫 3'); }
// 第 4～6 步：紫色點落在刻度之間，位置照比例
[[3, 1.5, 2], [4, ...k.z1], [5, ...k.z2]].forEach(([i, lo, hi]) => {
  const s = draw(i), d = circs(s).find(c => c.f === C.pur), X = n => texts(s).find(q => q.s === String(n) && q.y > d.y), a = X(lo), b = X(hi);
  const v = lo + (d.x - a.x) / (b.x - a.x) * (hi - lo);   // 從圖上量出來的值
  ok(a && b && d.x > a.x && d.x < b.x && Math.abs(v * v - 3) < (hi - lo) * 0.05, `第 ${i + 1} 步 √3 在 ${lo} 和 ${hi} 中間，量出來 ${v.toFixed(4)}`);
});
// 第 7～10 步：平方後是 9 的整數，從 −20 找到 20
const roots = n => { const r = []; for (let x = -20; x <= 20; x++) if (x * x === n) r.push(x); return r; };
ok(roots(9).join() === '-3,3' && [...k.root].sort((a, b) => a - b).join() === roots(9).join() && has(t[7], '3 和 −3', '±3') && roots(-9).length === 0 && has(t[9], '−9 沒有平方根'), '9 的平方根兩個、−9 沒有');
{ const s = draw(6), T = n => texts(s).find(q => q.s === n && q.y > 236).x; ok(circs(s).some(c => near(c.x, T('3'))) && circs(s).some(c => near(c.x, T('−3'))), '數線上 3 和 −3 都有點'); }
ok(rects(draw(8)).filter(r => r.f === C.priL && r.w === 72).length === 9 && has(t[8], '只有 3', '√9＝±3 就錯了'), '√9 的正方形 9 格');
ok(k.neg * k.neg === 25 && isq(25) === 5 && has(t[9], '√(−5)2＝√25＝5', '不是 −5') && isq(25) !== k.neg, '√(−5)^2＝5');

// 每一步停下來：圖上的字（照畫的順序，√＝根號）要跟這一步該有的一模一樣
{ const want = [
    '面積 4 邊長 2 面積 9 邊長 3',
    '面積 1，邊長 1 面積 4，邊長 2 面積 3 √ 3 1＜ √ 3 ＜2',
    '面積 3 1.5 2.25 3÷2＝1.5 1.5×1.5＝2.25 不夠 3 √ 3 ＝1.5 ✗',
    '0 1 1.5 2 √ 3 1.5 太短 2 太長 1.5＜ √ 3 ＜2',
    '1.7 1.8 √ 3 1.7 2 ＝2.89 太小 1.8 2 ＝3.24 太大 1.7＜ √ 3 ＜1.8',
    '1.73 1.74 √ 3 1.73 2 ＝2.9929 太小 1.74 2 ＝3.0276 太大 √ 3 大約是 1.73',
    '−4 −3 −2 −1 0 1 2 3 4 平方後是 9 3 × 3 ＝ 9 (−3) × (−3) ＝ 9',
    '−4 −3 −2 −1 0 1 2 3 4 9 的平方根 3 −3 和 ±3',
    '面積 9 邊長 3 √ 9 ＝3 ✓ √ 9 ＝±3 ✗',
    '平方後不會是負的 −9 沒有平方根 平方 開根號 −5 25 5 √ (−5) 2 ＝ √ 25 ＝5 不是 −5'
  ], see = i => [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text [^>]*>([^<]*)<|<path d="M[^"LH]*L[^"LH]*L[^"LH]*L[^"LH]*H[^"]*"/g)].map(m => m[1] == null ? '√' : m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); want.forEach((w, i) => ok(see(i) === w, `第 ${i + 1} 步圖上的字：${see(i)}`)); }

// 練習
const [P, Q, W] = S.prac;
{ const n = P.calc.n, r = roots(n); ok(r.length === 2 && r[0] === -r[1] && P.opts[P.ans] === '±' + r[1] && P.q.includes(String(n)) && [r[1], n / 2, n * n].every(x => P.opts.includes(String(x)) && x !== '±' + r[1]), '第 1 題 ±4，錯的 4、8、256'); }
{ const n = Q.calc.n, m = isq(n); ok(m === 7 && m * m < n && (m + 1) ** 2 > n && Q.opts[Q.ans] === `${m} 和 ${m + 1}` && Q.opts.includes(`${m - 1} 和 ${m}`) && Q.opts.includes(`${n / 2 - 1} 和 ${n / 2 + 1}`) && Q.opts.includes(`${m * m} 和 ${(m + 1) ** 2}`), '第 2 題 7 和 8');
  ok(Q.opts.filter(o => { const [a, b] = o.split(' 和 ').map(Number); return a * a < n && b * b > n && b - a === 1; }).length === 1, '第 2 題只有一個對'); }
{ const n = W.calc.n; ok(W.ans[0] === isq(n * n) && W.ans[0] !== n && W.ans[0] !== n * n && has(A.plain(W.why), '−7', '49') && W.fields[0].neg === 1, '第 3 題 7，不是 −7、49'); }
[P, Q].forEach((p, i) => ok(p.opts.every(o => p.why.includes(o)), `第 ${i + 1} 題每個選項都有說明`));
ok(new Set([P.ans, Q.ans]).size === 2, '正解位置不一樣');
console.log(`anim-CD: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
