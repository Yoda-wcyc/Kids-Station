/* 國二 八上 4-1 因式分解法解一元二次方程式：驗算。把題目上印出來的方程式讀回來，分母 1～6 的分數一個一個代進去試，兩邊相等的才是解（不看出題用的解） */
const { num } = require('../mg-check.js');
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const holds = (eq, x) => { const [l, r] = eq.split('＝'); return near(num(l, { x }), num(r, { x })); };
const text = s => String(s).replace(/<br>/g, '\n').replace(/<[^>]+>/g, '');
const eqOf = q => /[\dx(][^\n一-鿿，。：]*＝[^\n一-鿿，。：]*/.exec(text(q.q))[0].trim();
const tryAll = ok => { const o = []; for (let d = 1; d <= 6; d++) for (let n = -150 * d; n <= 150 * d; n++) if (ok(n / d) && !o.some(y => near(y, n / d))) o.push(n / d); return o; };
const solve = (v, q) => tryAll(x => holds(eqOf(q), x));
const list = s => s.replace(/x＝/g, '').replace('只有 ', '').split(' 或 ').map(x => num(x));
const sameSet = (a, b) => a.length === b.length && a.every(x => b.some(y => near(x, y)));
module.exports = {
  chk: (v, q) => q.ov.filter(x => holds(eqOf(q), x)),
  zero: solve, sq: solve, std: solve, mov: solve, dbl: solve, lead: solve, exp: solve,
  gcf: (v, q) => q.t === 'mc' ? q.ov.filter(o => sameSet(list(o), solve(v, q))) : solve(v, q),
  // 真正的解代進每一步，第一個不成立的步驟就是錯的
  mis: (v, q) => { const T = solve(v, q), st = text(q.q).split('\n').slice(1, 4).map(s => s.slice(1)), i = st.findIndex(s => !T.every(x => s.split(' 或 ').some(e => holds(e, x)))); return i < 0 ? '三步都對' : '第 ' + (i + 1) + ' 步'; },
  // m 從 −100 試到 100，讓題目給的解成立；再把另一個解試出來
  par: (v, q) => { const e = eqOf(q), p = num(/解是 (−?\d+)/.exec(text(q.q))[1]), f = (m, x) => num(e.split('＝')[0], { x, m }); let m = -100; while (!near(f(m, p), 0)) m++; return [m, tryAll(x => near(f(m, x), 0)).find(x => x !== p)]; },
  mk: (v, q) => { const m = /解是 (.+) 和 (.+)？/.exec(text(q.q)); return q.ov.filter(o => [m[1], m[2]].every(x => near(num(o, { x: num(x) }), 0))); },
  wMul: v => tryAll(x => near(x * (x + v.d), v.k)),
  wDiff: v => tryAll(x => near(x * x - v.b * x, v.k)),
  wRect: v => { const o = []; for (let a = 1; a < v.L; a++) for (let b = 1; b < v.L; b++) if (a + b + a + b === v.L && a * b === v.k) o.push(a); return o; },
  wSqr: v => tryAll(x => x > 0 && x + v.a > 0 && near((x + v.a) * (x + v.b), v.k))[0],
  'g8a9-L1q1': v => (v.x - 1) * (v.x + 3),
  'g8a9-L1q2': v => tryAll(x => near((x - 1) * (x + 3), v.k)),
  'g8a9-L1q3': v => tryAll(x => near((x - 1) * (x + 3), v.k))
};
