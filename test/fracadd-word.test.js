// fracadd-word.test.js — 🧭 加還是減？（math/fracadd-word.js）：node test/fracadd-word.test.js
// 每個模板：正解跟這裡另外手寫的算法（小數）一樣、加或減的判斷（運算符）跟這裡寫的一樣、答案是最簡帶分數、錯的選項值都不對、每一步都比 0 大。
'use strict';
const path = require('path'), fs = require('fs'), root = path.join(__dirname, '..');
const FA = require(path.join(root, 'math', 'fracadd.js')), FW = require(path.join(root, 'math', 'fracadd-word.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL', m); } };
let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);

// 另外寫一次：題意 → 算法（a,b,c＝題目裡 {0}{1}{2} 的值）、運算符由左到右（括號裡的照出現順序）
const WANT = {
  a1: ['+', (a, b) => a + b], a2: ['-', (a, b) => a - b], a3: ['+', (a, b) => a + b], a4: ['-', (a, b) => a - b], a5: ['-', (a, b) => a - b],
  a6: ['+', (a, b) => a + b], a7: ['-', (a, b) => a - b], a8: ['-', (a, b) => a - b], a9: ['-', (a, b) => a - b], a10: ['+', (a, b) => a + b],
  b1: ['+', (a, b) => a + b], b2: ['-', (a, b) => a - b], b3: ['+', (a, b) => a + b], b4: ['-', (a, b) => a - b], b5: ['-', (a, b) => a - b],
  b6: ['-', (a, b) => a - b], b7: ['+', (a, b) => a + b], b8: ['+', (a, b) => a + b], b9: ['+', (a, b) => a + b], b10: ['+', (a, b) => a + b], b11: ['-', (a, b) => a - b],
  c1: ['--', (a, b, c) => a - b - c], c2: ['+', (a, b) => a + b], c3: ['+++', (a, b, c) => a + (a + b) + c], c4: ['++-', (a, b, c) => a + b + (b - c)],
  c5: ['--', (a, b, c) => a - b - c], c6: ['++', (a, b) => a + (a + b)], c7: ['-+', (a, b, c) => a - (b + c)], c8: ['--', (a, b, c) => a - b - c],
  c9: ['++', (a, b, c) => a + b + c], c10: ['+-', (a, b, c) => a + b - c]
};
const opsOf = t => typeof t === 'number' ? '' : opsOf(t[1]) + t[0] + opsOf(t[2]);
const fv = x => x.w + x.n / x.d;

ok(FW.T.length >= 30 && new Set(FW.T.map(t => t.k)).size === FW.T.length && Object.keys(WANT).join() === FW.T.map(t => t.k).join(), 'templates: ' + FW.T.length + ' with unique keys, every one checked here');
ok([1, 2, 3].every(d => FW.T.filter(t => t.d === d).length >= 9), 'd1/d2/d3 each ≥ 9: ' + [1, 2, 3].map(d => FW.T.filter(t => t.d === d).length));
ok(FW.T.every(t => FW.UNITS.includes(t.u) && t.q.includes(t.u) && t.h && t.w.length >= 2 && t.w.every(w => FW.TAG[w[1]])), 'every template: unit in the 5 choices and in the question, a hint, ≥ 2 wrong expressions with a reason');
ok(FW.T.filter(t => t.d === 3).every(t => FW.subs(t.e).length >= 2 || t.k === 'c2') && FW.T.filter(t => t.d === 3).every(t => t.w.some(w => w[1] === 'last' || w[1] === 'dir')), 'd3: two steps (c2 is the 多→少 one) with a 漏一步 / 方向 trap');

FW.T.forEach(t => {
  const W = WANT[t.k];
  ok(opsOf(t.e) === W[0], t.k + ': 加或減 ' + opsOf(t.e) + ' (want ' + W[0] + ')');
  ok(new Set(t.q.match(/\{\d\}/g)).size === t.n.length && t.n.every((r, i) => t.q.includes('{' + i + '}')), t.k + ': every number appears in the question');
  for (let r = 0; r < 200; r++) {
    const q = FW.gen(t, rnd);
    if (!q) { ok(false, t.k + ': gen failed'); break; }
    const v = q.X.map(fv), want = W[1](v[0], v[1], v[2]), a = q.ans;
    ok(Math.abs(fv(a) - want) < 1e-9 && want > 0, t.k + ': answer ' + FA.txt(a) + ' = ' + want);
    ok(a.d === 1 ? a.n === 0 : a.n > 0 && a.n < a.d && FA.gcd(a.n, a.d) === 1, t.k + ': answer is a simplest mixed number ' + JSON.stringify(a));
    ok(new Set(q.X.map(x => x.d)).size === q.X.length && q.X.every(x => x.d >= 2 && x.d <= 12 && x.n >= 1 && x.n < x.d && FA.gcd(x.n, x.d) === 1), t.k + ': different denominators 2..12, simplest numbers');
    ok(FW.subs(t.e).every(u => FW.ev(u, q.X)[0] > 0), t.k + ': every step of the right expression > 0');
    const right = q.opts.filter(o => !o.tag);
    ok(right.length === 1 && right[0].e === t.e && q.opts.length === t.w.length + 1, t.k + ': exactly one right option');
    ok(q.opts.filter(o => o.tag).every(o => { const x = FW.ev(o.e, q.X); return x[0] * FW.ev(t.e, q.X)[1] !== FW.ev(t.e, q.X)[0] * x[1]; }), t.k + ': wrong options never give the right value');
    ok(new Set(q.opts.map(o => FW.etext(o.e, q.X))).size === q.opts.length, t.k + ': options read differently');
    ok(FW.grade(q, { w: a.w || '', n: a.n || '', d: a.n ? a.d : '' }).st === 'ok', t.k + ': simplest answer graded ok');
    if (a.n) ok(FW.grade(q, { w: a.w, n: a.n * 2, d: a.d * 2 }).st === 'fix' && FW.grade(q, { w: a.w ? a.w - 1 : '', n: a.n + a.d, d: a.d }).st === 'fix', t.k + ': unreduced / not carried → fracadd 收尾提醒');
    if (r === 0) {
      const st = FW.steps(q), sv = FW.svg(q), qt = FW.qtext(q);
      ok(st.length === FW.subs(t.e).length && st[st.length - 1].head.endsWith('＝ ' + FA.txt(a)), t.k + ': steps end at the answer');
      ok(/^<svg class="fw-svg"/.test(sv) && /？/.test(sv) && !/NaN|undefined|Infinity/.test(sv) && (sv.match(/<rect /g) || []).length >= 2, t.k + ': bar diagram drawn with a ？');
      ok(!/\{\d\}|undefined|NaN/.test(qt + FW.hint(q) + q.opts.map((o, i) => FW.etext(o.e, q.X) + (o.tag ? FW.why1(q, i) : '')).join('')), t.k + ': texts filled: ' + qt);
    }
  }
});
// 一輪：10 題、易到難；答對 2 次的模板排後面
{ const r1 = FW.round(10, rnd, {});
  ok(r1.length === 10 && r1.every(q => q) && r1.every((q, i) => !i || r1[i - 1].d <= q.d) && r1.every(q => q.d === 1), 'first round: 10 questions, easy first (all d1): ' + r1.map(q => q.k));
  const cnt = {}; FW.T.filter(t => t.d === 1).forEach(t => { cnt[t.k] = 2; });
  const r2 = FW.round(10, rnd, cnt);
  ok(r2.every(q => q.d === 2 || q.d === 3) && r2.every((q, i) => !i || r2[i - 1].d <= q.d), 'learned d1 templates go last → next round d2 first: ' + r2.map(q => q.k)); }
// 頁面接線：同一頁的按鈕、學習幣＋每日清單「異分母加減」、次數只存本機（不同步、不進錯題庫）、prev 傳學過幾次
{ const h = fs.readFileSync(path.join(root, 'math', 'fracadd.html'), 'utf8'), sm = fs.readFileSync(path.join(root, 'syncmerge.js'), 'utf8') + fs.readFileSync(path.join(root, 'sync.js'), 'utf8');
  ok(h.includes('id="go-word"') && /<script src="fracadd-word\.js(\?v=[0-9a-f]+)?"><\/script>/.test(h) && h.indexOf('fracadd.js') < h.indexOf('fracadd-word.js'), 'fracadd.html: 🧭 button, loads fracadd-word.js after fracadd.js');
  ok(h.includes("KidsDaily.rec('math', ok, 'fracadd', prev, null, { id: 'math:fa'") && h.includes("KidsCoins.answer(!!ok, 'math')") && h.includes('FW.round(10, null, wLoad())') && h.includes('FW.grade(q, R.v, R.tidy > 0)'), 'word mode: coins + daily 異分母加減 with prev, order by local counts, same tidy check');
  ok(h.includes("WKEY = 'kids_fa_word'") && !sm.includes('kids_fa_word') && !/wRec[^\n]*KidsMistakes/.test(h), 'counts only in this device (kids_fa_word not synced, no mistake book)'); }

console.log(`fracadd-word: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
