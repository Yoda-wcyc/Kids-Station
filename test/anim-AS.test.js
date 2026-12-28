// anim-AS.test.js — 🎬 AS 次方和負號：樓梯、細胞從圖上數，括號的算式一次一次乘出來（node 測試/anim-AS.test.js）
'use strict';
const path = require('path'), fs = require('fs');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'AS.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-AS:', m); } };
const K = S.key, C = A.h.C, t = S.steps.map(s => A.plain(s.t)), draw = p => S.draw({ p }, A.h), has = (s, ...x) => x.every(y => s.includes(y));
const mul = (a, n) => { let r = 1n; for (let i = 0; i < n; i++) r *= BigInt(a); return r; };   // 一次一次乘
// 圖上的樓梯：每一階的 x、頂、寫的數和次方；球停在哪一階；弧上的字
const texts = s => [...s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*?(?:textLength="([\d.]+)")?[^>]*>([^<]*)<\/text>/g)].map(m => ({ x: +m[1] + (/text-anchor="start"/.test(m[0]) ? (+(/textLength="([\d.]+)"/.exec(m[0]) || [0, 0])[1]) / 2 : 0), y: +m[2], s: m[4] }));
const stairs = s => [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="84" height="([\d.]+)"/g)].map(m => ({ x: +m[1], y: +m[2], ht: +m[3] })).map(r => { const T = texts(s).filter(q => q.x > r.x && q.x < r.x + 84 && q.y > r.y); return Object.assign(r, { num: T.filter(q => q.y < r.y + 32).map(q => q.s).join(''), pow: T.filter(q => q.y > r.y + 32 && q.y < r.y + 75).map(q => q.s).join('^') }); });
const balls = s => [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="15"/g)].map(m => ({ x: +m[1], y: +m[2] }));
const on = (s, i = 0) => { const b = balls(s)[i], q = stairs(s).filter(r => b.x > r.x && b.x < r.x + 84 && Math.abs(r.y - 18 - b.y) < 0.2); return q.length ? q[q.length - 1] : {}; };
const arcs = (s, lab) => texts(s).filter(q => q.s === lab).length;
const even = Q => Q.every((r, i) => !i || (Math.abs(r.x - Q[i - 1].x - 84) < 0.2 && Math.abs(Q[i - 1].y - r.y - 30) < 0.2)) && Q.every(r => Math.abs(r.y + r.ht - Q[0].y - Q[0].ht) < 0.2);   // 每階一樣寬、一樣高，踩在同一條地面
const one = (P, good, bad) => ok(P.opts[P.ans] === good && P.opts.filter(o => o === good).length === 1 && bad.length === P.opts.length - 1 && bad.every(b => b !== good && P.opts.includes(b) && A.plain(P.why).includes(A.plain(b))), 'prac ' + P.q + ' → ' + good + ' / ' + bad);
{ const cut = k => { const f = fs.readFileSync(path.join(__dirname, '..', 'math', 'anim', k + '.js'), 'utf8'); return f.slice(f.indexOf('  // 樓梯（AS'), f.indexOf('  const S = {')); }; ok(cut('AS') === cut('AT') && cut('AT') === cut('AX') && cut('AS').length > 500, 'AS、AT、AX 的樓梯畫法一樣'); }
// 樓梯：每一階是前一階的 2 倍，畫的數跟一次一次乘出來的一樣
{ const Q = stairs(draw(2)); ok(Q.length === 4 && even(Q) && Q.every((r, i) => r.num === String(mul(2, i))) && Q.slice(1).every((r, i) => r.pow === '2^' + (i + 1)) && Q[0].pow === '', 'step 2 stairs ' + JSON.stringify(Q)); }
ok(on(draw(1)).num === '8' && arcs(draw(1), '×2') === 3, 'step 1: 3 次 ×2 到 8');
ok(on(draw(4)).num === '1' && on(draw(4)).pow === '2^0' && arcs(draw(4), '÷2') === 3, 'step 4: 8 除以 2 三次回到 1，標 2 的 0 次方');
// 細胞：數圖上的圓
const cell = s => (s.match(/r="24"/g) || []).length;
ok(cell(draw(1)) === 8 && cell(draw(4)) === 1 && cell(draw(0.1)) === 1, '細胞 1 → 8 → 1');
ok([1, 2, 3].map(k => cell(draw(0.1 + 0.82 * k / 3))).join() === '2,4,8', '細胞每跳一階變 2 倍');
{ const s = draw(3), L = [...s.matchAll(/<circle cx="([\d.]+)" [^>]*r="24"/g)].map(m => +m[1]); ok(L.filter(x => x < 320).length === 2 + 2 + 2 && L.filter(x => x > 320).length === 2 * 2 * 2, 'step 3: 左 6 顆、右 8 顆'); }
// 圖上每一包（寬 w、高 ht 的框）裡面寫的字
const packs = (p, w, ht) => { const s = draw(p); return [...s.matchAll(new RegExp(`<rect x="([\\d.]+)" y="([\\d.]+)" width="${w}" height="${ht}"`, 'g'))].map(m => texts(s).filter(q => q.x > +m[1] && q.x < +m[1] + w && q.y > +m[2] && q.y < +m[2] + ht).map(q => q.s).join('')); };
// 括號：(−3)×(−3)＝9；−(3×3)＝−9；(−2) 三次
const pw = (a, n) => { let r = 1; for (let i = 0; i < n; i++) r *= a; return r; }, N = A.h.n;
ok(pw(-3, 2) === 9 && -pw(3, 2) === -9 && pw(-2, 3) === -8, 'signs');
{ const J = p => texts(draw(p)).map(q => q.s).join(''); ok(J(5).includes('＝' + N(pw(-3, 2))) && J(6).includes('＝' + N(-pw(3, 2))) && J(8).includes(N(pw(-2, 3))) && has(t[4], '(−3)×(−3)＝9') && has(t[5], '3×3＝9', '−9') && has(t[6], '9', '−9') && has(t[7], '4', '−8'), 'numbers on picture and text');
  ok(packs(5, 164, 100).join() === '(−3),(−3)' && packs(6, 116, 100).join() === '3,3', '被乘的有 2 包：步 5 包 (−3)，步 6 只包 3');
  ok(packs(8, 136, 72).join() === '(−2),(−2),(−2),(−2)' && pw(-2, 2) === 4 && 4 * -2 === pw(-2, 3) && has(texts(draw(8)).map(q => q.s).join(' '), ' 4 ', ' −8'), 'step 8: 3 包 (−2)，加上搬下來的一包，中間 4、答案 −8'); }
// 數線上的點真的在 9 和 −9（−10～10 對到 50～590）
{ const D = [...draw(7).matchAll(/<circle cx="([\d.]+)" [^>]*r="16"/g)].map(m => Math.round((+m[1] - 320) / 27 * 100) / 100); ok(D.join() === '-9,9', 'step 7 dots ' + D); }
ok(has(t[0], '1、2、4、8') && has(t[2], '2×3＝6', '8') && has(t[3], '8、4、2、1', '＝1'), 'text');
// 每一步停下來時，圖上的字和算式（照畫的順序）要一模一樣
[
  '1 2 4 8 ×2 ×2 ×2 8 個細胞 每次變 2 倍',
  '1 2 2 1 4 2 2 8 2 3 ×2 ×2 ×2 8 個細胞 1 ×2 ×2 ×2 ＝8 2 3 ＝8 乘 3 次',
  '2 3 ＝2×3 ✗ 2 3 ✓ 2 ＋2 ＋2 ＝6 2×2×2＝8',
  '1 2 0 2 2 1 4 2 2 8 2 3 ÷2 ÷2 ÷2 1 個細胞 1 2 4 8 2 0 ＝1 不是 0',
  '( − 3 ) ( − 3 ) ( − 3 ) 2 × ＝9',
  '3 3 × ＝ − 9 − − 3 2',
  '− 3 2 ( − 3 ) 2 負號在框外 負號在框裡 ＝ − 9 ＝9 −9 −6 −3 0 3 6 9',
  '( − 2 ) 3 ( − 2 ) ( − 2 ) ( − 2 ) × × 4 ( − 2 ) × −8'
].forEach((w, i) => { const g = texts(draw(i + 1)).map(q => q.s.trim()).join(' '); ok(g === w, `第 ${i + 1} 步圖上的字：${g}`); });
const [P1, P2, P3] = S.prac;
one(P1, N(-pw(2, 4)), [N(pw(-2, 4)), N(-(2 * 4)), N(2 * 4)]);
one(P2, N(pw(5, 0) + pw(3, 2)), [N(0 + 9), N(1 + 3 * 2), N(5 + 9)]);
{ const good = pw(-7, 2) - pw(4, 2), bad = [-pw(7, 2) - pw(4, 2), pw(-7, 2) + pw(-4, 2), -7 * 2 - 4 * 2]; ok(P3.ans[0] === good && good === 33 && P3.q === '(−7)^{2}−4^{2}＝？' && bad.join() === '-65,65,-22' && bad.every(b => b !== good && P3.why.includes('寫 ' + N(b))), 'prac 3 ' + good); }
ok(new Set(S.prac.filter(P => P.opts).map(P => P.ans)).size > 1, '正解位置不要都一樣');
[7, -7].forEach(a => { const v = [a, 2, 4, 2], pr = v.flatMap((x, i) => v.flatMap((y, j) => i === j ? [] : [x + y, x - y, x * y, x / y])); ok(!pr.includes(P3.ans[0]), '練習 3：題目的數兩兩加減乘除，都不會剛好對'); });
console.log(`anim-AS: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
