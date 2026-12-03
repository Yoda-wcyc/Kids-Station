// 七上 3-1 代數式與化簡：驗算（另一種算法：把「題目上印出來的式子」轉成 JS 直接代數字算，浮點數；係數＝f(1)−f(0)、常數＝f(0)；
// 選擇題把每個選項的式子代好幾個 x 跟題意比，必須剛好一個對得上；規律題用迴圈數）。_ev／_toR 給 g7a10、g7a11 的驗算共用。
const MG = require('../../math/grade.js'), { R } = MG.H;
const FR = /\[\[([^\[\]\/<>]{1,12})\/([^\[\]\/<>]{1,12})\]\]/g;
// 題目上的式子 → JS：[[a/b]] → ((a)/(b))、− ＋ × ÷ → - + * /、省略的乘號補回（3x、2(、)(、ax）
const js = s => MG.plain(String(s).replace(FR, '(($1)/($2))')).replace(/−/g, '-').replace(/＋/g, '+').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '')
  .replace(/(\d|\))(?=[a-z(])/g, '$1*').replace(/([a-z])(?=[a-z(])/g, '$1*');
const ev = (s, vars) => { const t = js(s); if (/[a-z]\d/.test(t)) throw new Error('寫法不合法 ' + s); return Function(...Object.keys(vars), 'return (' + t + ');')(...Object.values(vars)); };
const toR = v => { for (let d = 1; d <= 120; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return R(n, d); } return null; };
const linOf = s => { const f0 = ev(s, { x: 0 }), f1 = ev(s, { x: 1 }); return [toR(f1 - f0), toR(f0)]; };
const close = (a, b) => Math.abs(a - b) < 1e-9;
// 選項裡剛好一個跟 fn 一樣（代 xs 每一個都相等）→ 回那個選項；不是剛好一個 → null（驗算失敗）
const only = (opts, fn, xs, name = 'x') => { const hit = opts.filter(o => { try { return xs.every(x => close(ev(o, { [name]: x }), fn(x))); } catch (e) { return false; } }); return hit.length === 1 ? hit[0] : null; };
const XS = [2, 3, 5, 7, -4];
const fmtI = n => (n < 0 ? '−' : '') + Math.abs(n);
const PHRASE = [(v, x) => v.a * x - v.b, (v, x) => v.a * x + v.b, (v, x) => v.a * (x + v.b), (v, x) => x / v.a - v.b];
const RULE = [v => v.a + 'x', v => '[[x/' + v.a + ']]', () => '−x', v => v.a * v.b + 'x'];
const isLike = s => { try { const t = (x, y) => ev(s, { x, y }); return close(t(2, 5), 2 * t(1, 5)) && close(t(1, 5), t(1, 7)) && !close(t(1, 5), 0); } catch (e) { return false; } };
module.exports = {
  _ev: ev, _toR: toR, _only: only, _linOf: linOf,
  phrase: (v, q) => only(q.ov, x => PHRASE[v.kind](v, x), XS),
  rule: v => RULE[v.kind](v),
  eval: v => toR(ev(v.expr, { x: v.x })),
  evaltwo: v => toR(ev(v.expr, { x: v.x })),
  term: v => linOf(v.expr),
  like: v => v.cand.filter(isLike),
  simp: v => linOf(v.expr),
  distr: v => linOf(v.expr),
  same: (v, q) => only(q.ov, x => ev(v.expr, { x }), XS),
  check: v => { const l = ev(v.L, { x: v.x }), r = ev(v.R, { x: v.x }); return close(l, r) ? null : '不對：左邊是 ' + fmtI(l) + '、右邊是 ' + fmtI(r); },
  mixs: v => linOf(v.expr),
  frac: v => linOf(v.expr),
  pat: (v, q) => { const cnt = n => { let t = v.f; for (let i = 1; i < n; i++) t += v.d; return t; }; return only(q.ov, cnt, [1, 2, 3, 4, 9], 'n'); },
  // 理解關卡（鍵＝題目 id）
  'g7a9-x1': v => { for (let s = 0; s <= 100; s++) if (s + v.b === v.c) return R(s); },
  'g7a9-x2': v => { for (let s = 0; s <= 100; s++) if (s * v.b === v.c) return R(s); },
  'g7a9-x3': v => { for (let s = 0; s <= 100; s++) if (v.b - s === v.c) return R(s); },
  'g7a9-x4': v => toR(ev(v.s, {})),
  'g7a9-x5': v => toR(ev(v.s, {})),
  'g7a9-x6': v => toR(ev(v.s, {})),
  'g7a9-x7': v => toR(ev(v.s, {})),
  'g7a9-x8': v => { let a = 10, b = a - v.gap; for (let i = 0; i < v.yrs; i++) { a++; b++; } return R(a - b); },
  'g7a9-x9': v => { for (let x = 0; x <= 50; x++) if (v.n * x + v.plus === v.tot) return R(x); },
  'g7a9-x10': v => toR(ev(v.s, { x: v.x })),
  'g7a9-x11': () => 'same',
  'g7a9-x12': v => toR(ev(v.s, { x: v.x })),
  'g7a9-x13': (v, q) => only(q.ov, x => ev(v.expr, { x }), XS),
  'g7a9-x14': v => { const l = ev(v.L, { x: v.x }), r = ev(v.R, { x: v.x }); return (close(l, r) ? 'y|' : 'n|') + l + '|' + r; }
};
