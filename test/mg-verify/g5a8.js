// 五上 單元八 整數四則運算：驗算（跟出題用不同算法：算式改用「直接讀字串」的遞迴求值器（出題是 tokens 陣列先乘除再加減）、連除和裝袋裝箱用一次一次減掉來數、乘法用重複加、平均用移多補少一個一個試、應用題逐項累加；每日 5 題的兩式比大小、拿掉括號也用讀字串求值）
const { R, add, sub, mul, div, eq } = require('../../math/grade.js').H;
// 讀字串求值（遞迴下降）：式＝項 {＋|－ 項}；項＝因子 {×|÷ 因子}；因子＝數字｜(式)
function ev(s) {
  let i = 0;
  const num = () => { const j = i; while (/[0-9]/.test(s[i] || '')) i++; if (j === i) throw new Error('bad expr ' + s); return R(+s.slice(j, i)); };
  const fac = () => { if (s[i] !== '(') return num(); i++; const v = expr(); if (s[i] !== ')') throw new Error('no ) ' + s); i++; return v; };
  const term = () => { let v = fac(); while (s[i] === '×' || s[i] === '÷') { const o = s[i++], w = fac(); v = o === '×' ? mul(v, w) : div(v, w); } return v; };
  function expr() { let v = term(); while (s[i] === '＋' || s[i] === '－') { const o = s[i++], w = term(); v = o === '＋' ? add(v, w) : sub(v, w); } return v; }
  const v = expr(); if (i !== s.length) throw new Error('trailing ' + s); return v;
}
// x 加 n 次（不用乘號）
const times = (x, n) => { let s = 0; for (let k = 0; k < n; k++) s += x; return s; };
// 一次一次拿走 d，數幾次剛好拿完（拿不完回 null）
const share = (t, d) => { let n = 0; while (t >= d) { t -= d; n++; } return t === 0 ? n : null; };
// 候選算式裡，值等於 x 的（剛好一個才回它）
const hit = (cand, x) => { const h = cand.filter(s => eq(ev(s), x)); return h.length === 1 ? h[0] : null; };
const sum = xs => { let s = 0; xs.forEach(x => { s += x; }); return s; };
module.exports = {
  chain: v => share(share(v.a, v.b), v.c),
  same: v => hit(v.cand, share(share(v.a, v.b), v.c)),
  swap: v => { const x = share(share(share(v.a, v.b), v.c), v.d); return v.cand.filter(s => eq(ev(s), x)); },
  order: v => ev(v.e),
  mix: v => ev(v.e),
  brk: v => hit(v.cand, v.V),
  which: v => {
    const x = v.k === 'change' ? v.m - times(v.p, v.n) : v.k === 'share' ? share(v.a - v.b, v.c) : v.k === 'rows' ? times(v.a, v.b) + v.c : share(times(v.a, v.b), v.c);
    return hit(v.cand, x);
  },
  step: v => v.k === 'change' ? v.m - times(v.p, v.x) - times(v.q, v.y)
    : v.k === 'bag' ? share(times(v.b, v.a) - v.c, v.d)
    : v.k === 'ticket' ? times(v.p, v.x) + times(v.q, v.y)
    : share(share(v.a, v.b), v.c),
  multi: v => v.k === 'pencil' ? share(times(times(v.c, v.b), v.a), v.d)
    : v.k === 'bfast' ? share(v.m - times(v.p, v.x) - times(v.q, v.y), v.n)
    : v.k === 'ticket' ? share(times(v.p, v.x) + times(v.q, v.y), v.f)
    : share(share(times(v.a, v.b), v.c), v.d),   // 先裝盒、再裝箱
  dist: v => ev(v.e),   // 直接照原式乘（出題用分配律湊整）
  distf: v => { const x = ev(v.t); return v.cand.filter(s => eq(ev(s), x)); },
  // 移多補少：試每一個值，比它多的和比它少的剛好抵銷
  avg: v => { for (let x = Math.min(...v.xs); x <= Math.max(...v.xs); x++) { let d = 0; v.xs.forEach(y => { d += y - x; }); if (d === 0) return x; } return null; },
  avgback: v => { const s = sum(v.xs); for (let y = 0; y <= 1000; y++) if (eq(div(s + y, v.n), v.A)) return y; return null; },
  // 每日四則運算 5 題（2026-12-07）：算式一律重新讀字串求值；應用題用重複加、一次一次拿走來數
  samep: v => { const d = sub(ev(v.L), ev(v.R)); return d[0] === 0 ? '一樣大' : d[0] > 0 ? '左邊的算式比較大' : '右邊的算式比較大'; },
  nobrk: v => { const x = ev(v.t); return x[0] + '，拿掉括號答案' + (eq(x, ev(v.u)) ? '一樣' : '會變'); },
  quick: v => ev(v.e),
  menu: v => v.k === 0 ? v.m - (times(v.p, v.x) + times(v.q, v.y)) : v.k === 1 ? times(v.p, v.x) - times(v.q, v.y) : share(v.m - times(v.p, v.x), v.q),
  check: v => ev(v.e),
  avgadd: v => { const xs = v.k === 'add' ? Array(v.n).fill(v.A).concat([v.w]) : Array(v.n1).fill(v.A1).concat(Array(v.n2).fill(v.A2)); return div(sum(xs), xs.length); }
};
