// anim-AN.test.js — 🎬 AN 圓形圖：40 個人一個一個數、每人 9 度加起來；長條繞彎的每一刻，四塊的長度都照 16：10：8：6；圖上的圓心角（node test/anim-AN.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AN.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AN:', m); } };
const k = S.key, C = A.h.C, t = S.steps.map(s => s.t), draw = i => S.draw(A.stateAt(S, i), A.h), near = (a, b, e = 0.5) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
// 一個人是 360÷40＝9 度、100÷40＝2.5%：一個一個加
const who = k.n.flatMap((n, i) => Array(n).fill(i)), sum = (i, x) => who.filter(w => w === i).reduce(s => s + x, 0), add = a => a.reduce((x, y) => x + y, 0);
ok(who.length === 40 && k.all === 40 && k.n.every((n, i) => sum(i, 2.5) === k.pct[i] && sum(i, 9) === k.deg[i]) && k.pct.join() === '40,25,20,15' && k.deg.join() === '144,90,72,54' && add(k.pct) === 100 && add(k.deg) === 360, 'people → % → degrees');
ok(has(t[3], '16÷40＝0.4', '40%') && has(t[4], '25%、20%、15%', '100%') && has(t[5], '40 度', `${add(k.pct)} 度`, `${360 - add(k.pct)} 度`) && has(t[6], '360×0.4＝144') && has(t[7], '90 度、72 度、54 度', '360 度') && has(t[8], '72÷360＝0.2', '40×0.2＝8') && 0.2 * 360 === 72 && 40 * 0.2 === k.n[2], 'step text');

// 長條和繞彎途中：每一塊外緣的長度
const FILL = [C.blueL, C.priL, C.okL, C.purL], poly = (s, f) => { const m = [...s.matchAll(/<path d="M([^"A]*)Z" fill="([^"]*)"/g)].find(x => x[2] === f); return m[1].split('L').map(p => p.split(' ').map(Number)); };
const outer = (s, i) => { const p = poly(s, FILL[i]).slice(0, k.n[i] + 1); let n = 0; for (let j = 1; j < p.length; j++) n += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); return n; };
[0, 0.2, 0.4, 0.6, 0.8, 1].forEach(b => {
  const s = S.draw(Object.assign({}, A.stateAt(S, 0), { b, rot: b }), A.h), L = k.n.map((n, i) => outer(s, i));
  ok(L.every((x, i) => near(x / add(L), k.n[i] / 40, 0.002)), `bend ${b}: 16 : 10 : 8 : 6 → ` + L.map(x => x.toFixed(1)));
  if (!b) ok(near(add(L), k.len), 'straight bar is 580 long');
  if (b === 1) ok(near(add(L) / (2 * Math.PI * k.r), 1, 0.002) && near(poly(s, FILL[0])[0][0], k.cx) && near(poly(s, FILL[0])[0][1], k.cy - k.r) && near(poly(s, FILL[3])[k.n[3]][0], k.cx) && near(poly(s, FILL[3])[k.n[3]][1], k.cy - k.r), 'closed: head and tail meet at the top');
});
ok((draw(0).match(/stroke-width="1.5"/g) || []).length === 40 - 4, 'step 1: 40 cells (36 inner lines)');
// 圓形圖
const deg = (x, y) => (Math.atan2(y, x) * 180 / Math.PI + 450) % 360, wed = s => FILL.map(f => { const m = [...s.matchAll(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)A([\d.]+) [\d.]+ 0 [01] 1 ([\d.]+) ([\d.]+)Z" fill="([^"]*)"/g)].find(x => x[8] === f).slice(1, 8).map(Number); return (deg(m[5] - m[0], m[6] - m[1]) - deg(m[2] - m[0], m[3] - m[1]) + 360) % 360; });
[2, 3, 4, 6, 7, 8, 9].forEach(i => ok(wed(draw(i)).every((x, j) => near(x, k.deg[j])), `step ${i + 1}: 144 / 90 / 72 / 54`));
ok(wed(draw(5)).every((x, j) => near(x, k.pct[j])) && draw(5).includes('空了 260 度'), 'step 6 (wrong): 40 / 25 / 20 / 15 degrees');
ok(k.name.every((n, i) => draw(4).includes(`>${k.pct[i]}%<`) && draw(7).includes(`>${k.deg[i]}°<`) && draw(2).includes(`>${k.n[i]} 人<`)), 'labels');
ok(has(draw(4), '＝100%') && has(draw(7), '144＋90＋72＋54＝360'), 'sums on the picture');

// 練習：度數一度一度數回人數（人數×360 要剛好等於 全部×度數）
const v = o => +/^[\d.]+/.exec(o)[0], [P, Q, W] = S.prac; let n = 0; while (n * 360 < P.calc.all * P.calc.deg) n++;
ok(has(P.q, `${P.calc.deg} 度`, `${P.calc.all} 人`) && n * 360 === P.calc.all * P.calc.deg && P.ans[0] === n && n === 30 && has(P.why, `${n}（人）`, String(P.calc.all * P.calc.deg / 100)), 'prac 1: ' + n);
let d = 0; for (let i = 0; i < Q.calc.pct; i++) d += 36; d /= 10;
const chk = (p, x, ws) => v(p.opts[p.ans]) === x && p.opts.filter(o => v(o) === x).length === 1 && ws.length === p.opts.length - 1 && ws.every(y => p.opts.some(o => v(o) === y) && p.why.includes(`${y} 度`));
ok(Q.q.includes(`${Q.calc.pct}%`) && chk(Q, d, [Q.calc.pct, d / 2, 360 - d]) && d === 126, 'prac 2: ' + d);
const e = 360 / W.calc.all * W.calc.n; ok(has(W.q, `${W.calc.all} 人`, `${W.calc.n} 人`) && chk(W, e, [W.calc.n, W.calc.n * 100 / W.calc.all, W.calc.n * 36 / 10]) && e === 72, 'prac 3: ' + e);
console.log(`anim-AN: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
