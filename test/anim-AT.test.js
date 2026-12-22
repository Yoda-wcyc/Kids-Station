// anim-AT.test.js — 🎬 AT 科學記號：樓梯用千分之一的整數驗，小數點的位置從圖上量（node 測試/anim-AT.test.js）
'use strict';
const path = require('path'), fs = require('fs');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AT.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AT:', m); } };
const K = S.key, C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = p => S.draw({ p }, A.h), has = (s, ...x) => x.every(y => s.includes(y));
const mul = (a, n) => { let r = 1n; for (let i = 0; i < n; i++) r *= BigInt(a); return r; };   // 一次一次乘
// 圖上的樓梯：每一階的 x、頂、寫的數和次方；球停在哪一階；弧上的字
const texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*?(?:textLength="([\d.]+)")?[^>]*>([^<]*)<\/text>/g)].map(m => ({ x: +m[1] + (/text-anchor="start"/.test(m[0]) ? (+(/textLength="([\d.]+)"/.exec(m[0]) || [0, 0])[1]) / 2 : 0), y: +m[2], s: m[4] }));
const stairs = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="84" height="([\d.]+)"/g)].map(m => ({ x: +m[1], y: +m[2], ht: +m[3] })).map(r => { const T = texts(s).filter(q => q.x > r.x && q.x < r.x + 84 && q.y > r.y); return Object.assign(r, { num: T.filter(q => q.y < r.y + 32).map(q => q.s).join(''), pow: T.filter(q => q.y > r.y + 32 && q.y < r.y + 75).map(q => q.s).join('^') }); });
const balls = s => [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="12"/g)].map(m => ({ x: +m[1], y: +m[2] }));
const on = (s, i = 0) => { const b = balls(s)[i], q = stairs(s).filter(r => b.x > r.x && b.x < r.x + 84 && Math.abs(r.y - 16 - b.y) < 0.2); return q.length ? q[q.length - 1] : {}; };
const arcs = (s, lab) => texts(s).filter(q => q.s === lab).length;
const even = Q => Q.every((r, i) => !i || (Math.abs(r.x - Q[i - 1].x - 84) < 0.2 && Math.abs(Q[i - 1].y - r.y - 30) < 0.2)) && Q.every(r => Math.abs(r.y + r.ht - Q[0].y - Q[0].ht) < 0.2);   // 每階一樣寬、一樣高，踩在同一條地面
const one = (P, good, bad) => ok(P.opts[P.ans] === good && P.opts.filter(o => o === good).length === 1 && bad.length === P.opts.length - 1 && bad.every(b => b !== good && P.opts.includes(b) && A.plain(P.why).includes(A.plain(b))), 'prac ' + P.q + ' → ' + good + ' / ' + bad);
{ const cut = k => { const f = fs.readFileSync(path.join(__dirname, '..', 'math', 'anim', k + '.js'), 'utf8'); return f.slice(f.indexOf('  // 樓梯（AS'), f.indexOf('  const S = {')); }; ok(cut('AS') === cut('AT') && cut('AT') === cut('AX') && cut('AS').length > 500, 'AS、AT、AX 的樓梯畫法一樣'); }
// 用「千分之一」的整數算：最低一階是 1，每上一階乘 10
const milli = s => { const [a, b = ''] = s.split('.'); return BigInt(a + (b + '000').slice(0, 3)); };
{ const Q = stairs(draw(3)); ok(Q.length === 7 && even(Q) && Q.every((r, i) => milli(r.num) === mul(10, i)) && Q.map(r => r.pow).join() === [-3, -2, -1, 0, 1, 2, 3].map(e => '10^' + A.h.n(e)).join(), 'step 3 ' + JSON.stringify(Q.map(r => [r.num, r.pow]))); }
ok(on(draw(1)).num === '1' && arcs(draw(1), '÷10') === 3 + 1 && on(draw(2)).num === '0.001' && arcs(draw(2), '÷10') === 6 + 1, '球走到 1、再走到 0.001');
// 小數點：用整數驗 45000＝45×1000＝4.5×10^4、0.0032×10^3＝3.2
ok(45n * mul(10, 4) === 45000n * 10n && 32n * mul(10, 0) === 32n && mul(10, 4) * 32n / mul(10, 3) === 320n, '4.5×10^4、3.2×10^−3');
const dotAt = p => { const m = [.../<circle cx="([\d.]+)" cy="([\d.]+)" r="11"/.exec(draw(p))]; return (+m[1] - K.dx) / K.dw; };
[[4, K.big, 45000, 4.5], [5, K.sml, 0.0032, 3.2]].forEach(([n, D, big, front]) => {
  const val = j => +(D.d.slice(0, j) + '.' + D.d.slice(j));   // 點在第 j 個數字後面＝多少
  ok(Math.abs(dotAt(n - 0.8) - D.from) < 0.02 && Math.abs(dotAt(n) - D.to) < 0.02 && val(D.from) === big && val(D.to) === front, `step ${n}: 點從 ${val(D.from)} 走到 ${val(D.to)}`);
  ok(D.from - D.to === D.e && arcs(draw(n), n === 4 ? '÷10' : '×10') === Math.abs(D.e) && Math.abs(front * Number(mul(10, Math.abs(D.e))) ** Math.sign(D.e) / big - 1) < 1e-12 && front >= 1 && front < 10, `step ${n}: 次方 ${D.e}`);
  ok(has(t[n - 1], String(big), String(front), '10' + A.h.n(D.e)) && texts(draw(n)).some(q => q.s.startsWith(String(big) + '＝')), `step ${n} text`);
});
{ const X = p => (+/<circle cx="([\d.]+)" cy="232" r="9"/.exec(draw(p))[1] - 60) / 10.2; ok(Math.abs(X(5.4) - 45) < 0.02 && Math.abs(X(6) - 4.5) < 0.02 && 45 * 1000 === 45000 && has(t[5], '45×103', '4.5×104'), 'step 6: 45 走到 4.5'); }
{ const s = draw(7), [a, b] = K.cmp, va = 91n * mul(10, a.e) / 10n, vb = 32n * mul(10, b.e) / 10n; ok(on(s, 0).num === String(mul(10, a.e)) && on(s, 1).num === String(mul(10, b.e)) && even(stairs(s)) && va === 9100n && vb === 32000n && va < vb && a.a > b.a && texts(s).some(q => q.s === '9100＜32000') && has(t[6], '9100', '32000'), 'step 7'); }
const [P1, P2, P3] = S.prac;
// 科學記號：從字串找第一個不是 0 的數字，往前往後數
const expo = s => { const i = s.indexOf('.') < 0 ? s.length : s.indexOf('.'), f = s.search(/[1-9]/); return f < i ? i - 1 - f : i - f; };
{ const s = P1.calc.n, dec = s.split('.')[1], e = expo(s), N = A.h.n; ok(e === -4 && Math.abs(+P1.calc.a * 10 ** e - +s) < 1e-12, 'prac 1 value'); one(P1, N(e), [N(-e), N(-dec.length), N(-/^0*/.exec(dec)[0].length)]); }
{ const s = String(P2.calc.n), z = /0*$/.exec(s)[0].length, e = expo(s); ok(37n * mul(10, e) / 10n === BigInt(s) && 37n * mul(10, z) === BigInt(s) && 37n * mul(10, z) / 10n !== BigInt(s), 'prac 2 value'); one(P2, `3.7×10^{${e}}`, [`37×10^{${z}}`, `3.7×10^{${z}}`, `3.7×10^{−${e}}`]); }
{ const V = P3.calc.v, big = V.map(([a, e]) => BigInt(Math.round(a * 10)) * mul(10, e + 6)), w = ([a, e]) => `${a}×10^{${A.h.n(e)}}`, top = f => V.reduce((m, x, i) => f(x, i) > f(V[m], m) ? i : m, 0); ok(V.every((x, i) => P3.opts[i] === w(x)), 'prac 3 opts'); one(P3, w(V[top((x, i) => big[i])]), [w(V[top(x => x[0])]), w(V[top(x => -x[1])])]); }
ok(new Set(S.prac.filter(P => P.opts).map(P => P.ans)).size > 1, '正解位置不要都一樣');
console.log(`anim-AT: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
