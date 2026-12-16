// anim-I.test.js — 🎬 I 多步驟問題：併式和括號：每一列算式、練習答案用自己的求值器重算（node test/anim-I.test.js；test/anim.test.js 會跑）
'use strict';
const path = require('path');
const S = require(path.join(__dirname, '..', 'math', 'anim', 'I.js')), A = require(path.join(__dirname, '..', 'math', 'anim.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL anim-I:', m); } };
// 括號 → 先乘除後加減 → 由左而右（遞迴下降；跟 anim 程式不共用）；rtl＝故意由右往左算，看順序規則是不是真的有差
const ev = (e, rtl) => { const t = e.match(/\d+|[＋－×÷()]/g); let i = 0; const atom = () => { if (t[i] === '(') { i++; const v = sum(); i++; return v; } return +t[i++]; };
  const fold = (xs, os, f) => rtl ? xs.reduceRight((v, x, j) => j === xs.length - 1 ? x : f(x, os[j], v)) : xs.reduce((v, x, j) => j ? f(v, os[j - 1], x) : x);
  const lvl = (sub, ops) => { const xs = [sub()], os = []; while (ops.includes(t[i])) { os.push(t[i++]); xs.push(sub()); } return fold(xs, os, (a, o, b) => o === '×' ? a * b : o === '÷' ? a / b : o === '＋' ? a + b : a - b); };
  const prod = () => lvl(atom, '×÷'), sum = () => lvl(prod, '＋－'); return sum(); };
const txt = S.steps.map(s => s.t).join('\n'), k = S.key, c = k.cake;

ok(ev(`(${c.a}＋${c.b})÷${c.n}`) === c.each && c.a + c.b === c.sum && ev(`${c.a}＋${c.b}÷${c.n}`) === c.wrong && c.wrong !== c.each, 'cake: (120＋30)÷3 = 50, without () = 130');
ok(txt.includes('(120＋30)÷3＝150÷3＝50') && txt.includes('先算 30÷3'), 'step text: cake');
ok(ev(k.expr) === k.ans && k.rows.every(r => ev(r.slice(1)) === k.ans), 'every row = 90: ' + k.rows.join(' '));
ok(ev('300－150－60', true) !== k.ans, '由左而右 matters (right-to-left gives ' + ev('300－150－60', true) + ')');
ok(ev('(300－50)×3－60') !== k.ans && ev('300－35＋15×3－60') !== k.ans, '括號、先乘除 matter');
ok(txt.includes('35＋15＝50') && txt.includes('50×3＝150') && txt.includes('300－150＝150') && txt.includes('150－60＝90'), 'step text: 3 steps');
const d = S.draw(A.stateAt(S, S.steps.length - 1), A.h);
ok(['括號', '先乘除後加減', '由左而右'].every(x => d.includes(x)) && /<text[^>]*>90<\/text>/.test(d), 'draw: rules + 90');

S.prac.forEach((P, i) => {
  const q = P.calc, tag = `prac ${i + 1}`;
  if (q.f === 'expr') { const w = ev(q.e); ok(Number.isInteger(w) && P.ans[0] === w && P.why.includes('＝' + w), `${tag}: ${P.ans[0]} vs ${w}`); ok(P.q.includes(q.e) || P.why.includes(q.e), tag + ' expr in text'); }
  else if (q.f === 'pick') { const hit = P.opts.map((o, j) => ev(o) === q.want ? j : -1).filter(j => j >= 0); ok(hit.length === 1 && hit[0] === P.ans && P.why.includes('＝' + q.want), `${tag}: only option ${P.ans} = ${q.want}`); }
  else ok(false, tag + ' unknown calc ' + q.f);
});

console.log(`anim-I: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
