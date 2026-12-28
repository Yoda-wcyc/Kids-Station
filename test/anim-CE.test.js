// anim-CE.test.js — 🎬 CE 根式：根式存成「外面、裡面」用整數比平方、從圖上量每塊面積和長度、錯法真的算一次（node 測試/anim-CE.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'CE.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-CE:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.3) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const at = (e, a) => (new RegExp(` ${a}="([^"]*)"`).exec(e) || [])[1], els = (s, tag) => (s.match(new RegExp(`<${tag} [^>]*>`, 'g')) || []);
const rects = s => els(s, 'rect').map(e => ({ x: +at(e, 'x'), y: +at(e, 'y'), w: +at(e, 'width'), h: +at(e, 'height'), f: at(e, 'fill') }));
const lines = s => els(s, 'line').map(e => ({ x1: +at(e, 'x1'), x2: +at(e, 'x2'), y: +at(e, 'y1'), y2: +at(e, 'y2'), c: at(e, 'stroke'), w: +at(e, 'stroke-width') }));
const texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] }));
// 根式 [外面, 裡面]：值＝外面×√裡面，正的數比大小＝比平方（整數）
const sq = ([a, b]) => a * a * b, simp = n => { for (let a = n; a > 1; a--) if (n % (a * a) === 0) return [a, n / (a * a)]; return [1, n]; };
const str = ([a, b]) => b === 1 ? String(a) : (a === 1 ? '' : a) + `√{${b}}`, rd = o => { const m = /^(\d*)(?:√\{(\d+)\})?$/.exec(o); return [m[1] ? +m[1] : 1, m[2] ? +m[2] : 1]; };

// 12、2√3、4√3、√12＋√3、√15
ok(simp(k.a).join() === `${k.m},${k.b}` && sq([k.m, k.b]) === k.a && k.m * k.m === 4 && k.a / 4 === k.b, '√12＝2√3，4 塊面積 3');
ok(sq([k.wrong, k.b]) === k.wrongArea && k.wrongArea !== k.a && has(t[3], '4√3', '48'), '4√3 的面積 48，不是 12');
ok(k.m + 1 === k.sum && sq([k.sum, k.b]) === 27 && k.bad === 15 && 27 !== 15 && has(t[4], '2 段', '1 段', '3√3'), '√12＋√3＝3√3（平方 27），不是 √15');
// 約 5.2、3.9：用整數夾，5.15^2 ≤ 27 ＜ 5.25^2、3.85^2 ≤ 15 ＜ 3.95^2
ok(515 ** 2 <= 270000 && 270000 < 525 ** 2 && 385 ** 2 <= 150000 && 150000 < 395 ** 2 && has(t[5], '約 5.2', '約 3.9'), '5.2 和 3.9');
ok(k.a * k.b === 36 && 6 * 6 === 36 && k.area === 6 && 2 * k.b === 6 && has(t[6], '√36＝6') && sq([k.m, k.b]) * k.b === k.area ** 2, '√12×√3＝6，2√3×√3＝6');
ok(k.area / k.b === 2 && has(t[8], '6√3/3', '2√3') && k.area ** 2 === k.b * sq([2, 3]), '6÷√3＝2√3');

// 圖：√3 畫 k.k 點，所以面積 3 的正方形是 k.k×k.k
const unit = (w, h, u) => w * h * 3 / u / u;   // 圖上的長方形換回面積
{ const R = rects(draw(0)).filter(r => r.f === C.purL); ok(R.length === 1 && near(unit(R[0].w, R[0].h, k.k), 12, 0.05), '第 1 步面積 12'); }
[1, 2].forEach(i => { const R = rects(draw(i)).filter(r => r.f === C.purL); ok(R.length === 4 && R.every(r => near(unit(r.w, r.h, k.k), 3, 0.05)) && new Set(R.map(r => r.x + ',' + r.y)).size === 4, `第 ${i + 1} 步 4 塊，每塊 3`); });
{ const L = lines(draw(2)).filter(l => l.w === 10 && l.c === C.pri).sort((a, b) => a.x1 - b.x1); ok(L.length === 2 && L.every(l => near(l.x2 - l.x1, k.k)) && near(L[0].x2, L[1].x1), '第 3 步邊上 2 段 √3'); }
{ const s = draw(3), R = rects(s).filter(r => r.f === C.purL || r.f === C.noL), w = Math.max(...R.map(r => r.x + r.w)) - Math.min(...R.map(r => r.x)); ok(R.length === 16 && new Set(R.map(r => r.x + ',' + r.y)).size === 16 && near(w, 4 * R[0].w) && 16 * 3 === 48 && texts(s).filter(x => x.s === '3').length >= 16, '第 4 步 4×4＝16 塊'); }
{ const s = draw(4), R = rects(s).filter(r => r.w === k.k), L = lines(s).filter(l => l.w === 10 && l.c === C.pri).sort((a, b) => a.x1 - b.x1); ok(R.length === 5 && L.length === 3 && L.every((l, i) => near(l.x1, L[0].x1 + i * k.k) && near(l.x2 - l.x1, k.k)), '第 5 步 4 塊＋1 塊，底邊接成 3 段'); }
{ const s = draw(5), u = k.k / Math.sqrt(3), L = lines(s).filter(l => l.w === 10), end = Math.max(...L.filter(l => l.c !== C.no).map(l => l.x2)), red = L.find(l => l.c === C.no), tick = n => texts(s).find(x => x.s === String(n) && x.y > 290).x, val = x => (x - tick(0)) / (tick(1) - tick(0));
  ok(near(val(end) ** 2, 27, 0.2) && near(val(red.x2) ** 2, 15, 0.2) && near(tick(1) - tick(0), u, 0.2) && val(end) - val(red.x2) > 1, `第 6 步量出來 ${val(end).toFixed(2)}、${val(red.x2).toFixed(2)}`); }
[6, 7].forEach(i => { const R = rects(draw(i)).filter(r => near(r.w, k.k2) && near(r.h, k.k2)); ok(R.length === 2 && R[0].y === R[1].y && near(2 * unit(R[0].w, R[0].h, k.k2), 6, 0.05), `第 ${i + 1} 步 2 塊面積 3＝6`); });

// 每一步停下來：圖上的字（照畫的順序，√＝根號）要跟這一步該有的一模一樣
{ const want = [
    '面積 12 √ 12 邊長＝ √ 12',
    '√ 12 3 3 3 3 切成 4 塊 12÷4＝3 √ 3 每塊邊長 √ 3',
    '3 3 3 3 √ 12 √ 3 √ 3 2 段 √ 3 √ 12 ＝ 2 √ 3',
    '3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 4 √ 3 √ 12 一邊只有 2 塊 16×3＝48 面積不是 12 √ 12 ＝4 √ 3  ✗',
    '3 3 3 3 3 √ 3 √ 3 √ 3 √ 12 ＋ √ 3 ＝2 √ 3 ＋ √ 3 一共 3 段 ＝3 √ 3',
    '0 1 2 3 4 5 6 √ 12 ＋ √ 3 約 5.2 √ 15 約 3.9 √ 12 ＋ √ 3 ＝ √ 15  ✗',
    '3 3 √ 3 √ 12 2 塊 3，一共是 6 √ 12 × √ 3 ＝ √ 36 ＝6',
    '3 3 √ 3 2 √ 3 √ 3 √ 3 6÷ √ 3 ＝ 2 √ 3',
    '3 3 √ 3 6 √ 3 × √ 3 × √ 3 ＝ 6 √ 3 3 ＝ 2 √ 3 2 √ 3 大小沒變'
  ], see = i => [...S.draw(A.stateAt(S, i), A.h).matchAll(/<text [^>]*>([^<]*)<|<path d="M[^"LH]*L[^"LH]*L[^"LH]*L[^"LH]*H[^"]*"/g)].map(m => m[1] == null ? '√' : m[1]).join(' ');
  ok(want.length === S.steps.length, '每一步都有對'); want.forEach((w, i) => ok(see(i) === w, `第 ${i + 1} 步圖上的字：${see(i)}`)); }

// 練習：正解、錯法都用整數算
const [P, Q, W] = S.prac, one = (p, v) => p.opts.filter(o => sq(rd(o)) === v).length === 1 && sq(rd(p.opts[p.ans])) === v;
{ const n = P.calc.n, r = simp(n), root = r[0] * r[0]; ok(one(P, n) && P.opts[P.ans] === str(r) && P.opts.includes(str([root, r[1]])) && P.opts.includes(str([r[1], r[0]])) && P.opts.includes(String(n / 2)), '第 1 題 3√2：' + str(r)); }
{ const a = simp(Q.calc.a), b = simp(Q.calc.b); ok(a[1] === b[1] && one(Q, sq([a[0] + b[0], a[1]])) && Q.opts[Q.ans] === str([a[0] + b[0], a[1]]) && Q.opts.includes(`√{${Q.calc.a + Q.calc.b}}`) && Q.opts.includes(str([a[0] + b[0], a[1] + b[1]])) && Q.opts.includes(str([a[0] * b[0], a[1]])), '第 2 題 5√3'); }
{ const { a, b } = W.calc, v = a * a / b; ok(one(W, v) && W.opts[W.ans] === str([a / b, b]) && W.opts.includes(String(a / b)) && W.opts.includes(str([a, b])) && W.opts.includes(`√{${a / b}}`), '第 3 題 2√5，平方 ' + v); }
S.prac.forEach((p, i) => ok(p.opts.every(o => p.why.includes(o)), `第 ${i + 1} 題每個選項都有說明`));
ok(new Set(S.prac.map(p => p.ans)).size === 3, '三題正解位置都不一樣');
console.log(`anim-CE: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
