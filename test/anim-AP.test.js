// anim-AP.test.js — 🎬 AP 負數比大小：位置、步數都從圖上量回來，距離用一步一步走的重算（node 測試/anim-AP.test.js）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AP.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AP:', m); } };
const k = S.key, h = A.h, C = h.C, n = h.n, t = S.steps.map(s => s.t), at = p => S.draw({ p }, h), draw = i => S.draw(A.stateAt(S, i), h), near = (a, b, e = 0.6) => Math.abs(a - b) <= e, has = (s, ...x) => x.every(y => s.includes(y));
const walk = (a, b) => { let c = 0; for (let x = Math.min(a, b); x < Math.max(a, b); x++) c++; return c; }, abs = x => walk(0, x);
const num = s => +s.replace('−', '-'), texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(m => ({ x: +m[1], y: +m[2], s: m[3] }));
const scale = s => { const o = {}; texts(s).forEach(m => { if (/^−?\d$/.test(m.s) && !(num(m.s) in o)) o[num(m.s)] = m; }); return o; }, keys = u => Object.keys(u).map(Number).sort((a, b) => a - b);   // 刻度的數字（最先畫的那一組）
// 直立：越下面越小、一格一樣長；紅柱的頂端真的降到 −3、−8
{ const u = scale(at(0)), v = keys(u);
  ok(v.length === 7 && v.every((x, i) => !i || (u[x].y < u[v[i - 1]].y && near((u[v[i - 1]].y - u[x].y) / (x - v[i - 1]), k.up[2]))), '直立：小的在下面，一格一樣長');
  const top = s => +new RegExp(`y2="([\\d.]+)" stroke="${C.no.replace(/[()]/g, '\\$&')}" stroke-width="18"`).exec(s)[1], zero = top(at(0));
  ok(near((top(draw(0)) - zero) / k.up[2], -k.b, 0.05) && near((top(draw(1)) - zero) / k.up[2], -k.a, 0.05), '紅柱降 3 格、再降到 8 格'); }
// 躺下：越左邊越小；途中 0 到 8 一直是直的、同一個角度
{ const u = scale(draw(2)), v = keys(u);
  ok(v.length === 7 && v.every((x, i) => u[x].y === u[0].y && near((u[x].x - u[0].x) / k.lie[2], x, 0.05) && (!i || u[x].x > u[v[i - 1]].x)), '躺下：小的在左邊');
  [2.35, 2.45, 2.55].forEach(p => { const w = scale(at(p)), a = x => Math.atan2(w[x].y - w[0].y, w[x].x - w[0].x) * 180 / Math.PI; ok(near(a(8), a(3), 1.5) && near(Math.abs(a(-8) - a(8)), 180, 1.5) && a(8) < -2 && a(8) > -88, '轉到一半是斜的直線 ' + p + ' ' + a(8)); });
  ok(u[k.a].x < u[k.b].x && k.a < k.b && abs(k.a) > abs(k.b), '−8 在 −3 的左邊；絕對值反而比較大（錯法會寫反）'); }
ok(has(draw(3), '往左 5 步') && walk(k.b, k.a) === 5, '−3 到 −8 是 5 步');
// ⑥ 量的線真的是 8 格、3 格
{ const sp = s => [...s.matchAll(/<path d="M([\d.]+) [\d.]+V[\d.]+H([\d.]+)V/g)].map(m => Math.round(Math.abs(m[2] - m[1]) / k.lie[2] * 10) / 10);
  ok(sp(draw(5)).sort().join() === [abs(k.b), abs(k.a)].join() && has(draw(5), '|−8|＝8', '|−3|＝3'), '絕對值的長度 ' + sp(draw(5)));
  ok(sp(draw(7)).sort().join() === [abs(k.e), abs(k.a)].join(), '⑧ 8 步和 3 步 ' + sp(draw(7))); }
// ⑧ 一步一個弧，從 −8 接到 3
{ const s = draw(7), b = [...s.matchAll(/<path d="M([\d.]+) [\d.]+Q[\d.]+ [\d.]+ ([\d.]+) /g)].map(m => [(m[1] - k.lie[0]) / k.lie[2], (m[2] - k.lie[0]) / k.lie[2]]);
  ok(b.length === walk(k.a, k.e) && b.length === 11 && k.walk === 11 && near(b[0][0], k.a, 0.05) && near(b[10][1], k.e, 0.05) && b.every((x, i) => !i || near(x[0], b[i - 1][1], 0.05)), '11 個弧接起來 ' + b.length); }
ok(has(t[0], '0 度', '−3 度') && has(t[1], '−8 度') && has(t[3], '−8＜−3') && has(t[4], '錯法', '−8＞−3') && has(t[5], `|−8|＝${abs(-8)}`, `|−3|＝${abs(-3)}`) && has(t[7], `8＋3＝${walk(-8, 3)}`), '旁白的數字');
// 每一步停下來時圖上的大字和算式（字級 32 以下的刻度、片子不算），一個字都不能差
['−3 度 變冷了 越暖 越冷',
  '−8 度 更冷了 越暖 越冷',
  '越暖 越冷 越左邊越小 越右邊越大',
  '往左 5 步 −8 ＜ −3',
  '8 ＞ 3 − − ✗ −8 在 −3 的左邊，比較小',
  '|−8|＝8 |−3|＝3 絕對值＝離 0 幾步 −8 走比較多步，卻比較小',
  '越遠越小 越遠越大 −8 ＜ −3 3 ＜ 8',
  '8 步 3 步 8 ＋3 ＝11 步'].forEach((w, i) => { const g = [...draw(i).matchAll(/<text [^>]*font-size="([\d.]+)"[^>]*>([^<]*)</g)].filter(m => +m[1] > 32).map(m => m[2]).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字: ${g}`); });

const [P, Q, R] = S.prac, one = (p, x) => p.opts.filter(o => o === x).length === 1 && p.opts[p.ans] === x;
ok(one(P, n(walk(P.calc.a, P.calc.b))) && has(P.q, n(P.calc.a), n(P.calc.b)) && ['1', '−1'].every(x => P.opts.includes(x)) && abs(-6) - abs(5) === 1 && -6 + 5 === -1 && has(P.why, '6＋5＝11', '6−5', '−6＋5'), '練習 1：11');
const join = a => a.map(x => n(x)).join('＜'), N = Q.calc.n, sorted = [...N].sort((a, b) => walk(-20, a) - walk(-20, b));
const bad1 = [...N.filter(x => x < 0).sort((a, b) => abs(a) - abs(b)), ...N.filter(x => x > 0)], bad2 = [...N].sort((a, b) => abs(a) - abs(b));
ok(one(Q, join(sorted)) && Q.opts.includes(join(bad1)) && Q.opts.includes(join(bad2)) && new Set([sorted, bad1, bad2].map(join)).size === 3 && [bad1, bad2, sorted].every(x => Q.why.includes(join(x))), '練習 2 ' + join(sorted));
ok(one(R, `甲地，冷 ${walk(R.calc.a, R.calc.b)} 度`) && R.calc.a < R.calc.b && R.opts.includes(`甲地，冷 ${abs(-12) + abs(-5)} 度`) && R.opts.includes('乙地，冷 7 度') && has(R.why, '12−5＝7', '12＋5'), '練習 3：甲地冷 7 度');
ok(new Set(S.prac.map(p => p.ans)).size === 3, '正解位置都不一樣');
console.log(`anim-AP: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
