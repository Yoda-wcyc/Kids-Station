// anim-AX.test.js — 🎬 AX 指數律：球停的那一階跟真的乘出來的數比（node 測試/anim-AX.test.js）
'use strict';
const path = require('path'), fs = require('fs');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AX.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AX:', m); } };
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
{ const Q = stairs(draw(1)); ok(Q.length === 7 && even(Q) && Q.every((r, i) => BigInt(r.num) === mul(2, i) && r.pow === '2^' + i), 'step 1 ' + JSON.stringify(Q.map(r => [r.num, r.pow]))); }
// 球停的地方＝真的把數乘出來
const stop = p => BigInt(on(draw(p)).num || 0), v = 8n * 4n;
ok(stop(1) === 64n && arcs(draw(1), '×2') === 6 + 1, 'step 1');
ok(BigInt(on(draw(1.6)).num) === 8n && stop(2) === v && stop(3) === v && v === mul(2, 5) && arcs(draw(2), '×2') === 5, 'step 2、3: 8×4＝32');
ok(['1', '2', '3', '4', '5'].every(k => arcs(draw(3), k) >= 1) && has(t[2], '3＋2＝5', '32'), 'step 3 counts 1～5');
ok(stop(4) === 64n && stop(4) !== v && has(t[3], '3×2＝6', '64', '8×4＝32'), 'step 4: 6 階是 64，不是 32');
{ const Q = stairs(draw(5)).filter(r => r.num); ok(on(draw(5)).num === String(mul(4, 5)) && mul(4, 5) === 1024n && Q.slice(0, 6).every((r, i) => r.num === String(mul(4, i)) && r.pow === '4^' + i) && arcs(draw(5), '×4') === 5 && has(t[4], '1024'), 'step 5: 每階乘 4 ' + JSON.stringify(Q)); }
ok(stop(6) === 8n * 8n && BigInt(on(draw(5.58)).num) === 8n && arcs(draw(6), '×2') === 6 && has(t[5], '3×2＝6', '64'), 'step 6: 8×8＝64');
ok(stop(7) === 32n / 4n && arcs(draw(7), '÷2') === 2 + 1 && has(t[6], '32', '8'), 'step 7: 32÷4＝8');
// ⑧ 磚塊：重排前後都是 3 個 2、3 個 5；乘積一樣
{ const T = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="56" height="56"[^>]*stroke="([^"]*)"/g)].map(m => ({ x: +m[1], y: +m[2], d: m[3] === C.blue ? 2n : 5n })), a = T(draw(7.19)), b = T(draw(8)), prod = q => q.reduce((n, r) => n * r.d, 1n);
  ok(a.length === 6 && b.length === 6 && prod(a) === 1000n && prod(b) === 1000n && b.filter(r => r.x < 320).every(r => r.d === 2n) && b.filter(r => r.x > 320).every(r => r.d === 5n) && [130, 320, 510].every(x => a.filter(r => Math.abs(r.x + 28 - x) < 60).reduce((n, r) => n * r.d, 1n) === 10n), 'step 8 tiles');
  ok(mul(2, 3) === 8n && mul(5, 3) === 125n && mul(10, 3) === 1000n && 8n * 125n === 1000n && has(t[7], '8×125＝1000'), 'step 8 numbers'); }
// 練習：每個選項都算出真正的大小
const val = o => { const [, a, n] = /^(\d+)\^\{(\d+)\}$/.exec(o); return mul(a, +n); }, [P1, P2, P3] = S.prac;
const same = (P, x) => ok(val(P.opts[P.ans]) === x && P.opts.filter(o => val(o) === x).length === 1, 'prac value ' + P.q);
{ const { a, m, n } = P1.calc; same(P1, mul(a, m) * mul(a, n)); one(P1, `${a}^{${m + n}}`, [`${a}^{${m * n}}`, `${a * a}^{${m + n}}`, `${a * a}^{${m * n}}`]); }
{ const { a, m, n } = P2.calc; same(P2, mul(mul(a, m), n)); one(P2, `${a}^{${m * n}}`, [`${a}^{${m + n}}`, `${a}^{${mul(m, n)}}`, `${a * n}^{${m}}`]); }
{ const { a, m, n } = P3.calc; same(P3, mul(a, m) / mul(a, n)); one(P3, `${a}^{${m - n}}`, [`${a}^{${m / n}}`, `${a / a}^{${m - n}}`, `${a}^{${m + n}}`]); }
ok(new Set(S.prac.filter(P => P.opts).map(P => P.ans)).size > 1, '正解位置不要都一樣');
console.log(`anim-AX: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
