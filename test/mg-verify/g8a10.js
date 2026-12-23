/* 國二 八上 4-2 配方法與公式解：驗算。把題目上印出來的方程式讀回來，不用配方也不用公式：
   解＝把答案代回去看兩邊相不相等，再用「一直縮小範圍找最低點」數出應該有幾個解；應用題用對半夾的方法找正的解 */
const { num } = require('../mg-check.js');
const near = (a, b) => Math.abs(a - b) < 1e-8 * Math.max(1, Math.abs(a), Math.abs(b));
const text = s => String(s).replace(/<[^>]+>/g, '');
const fn = eq => { const [l, r] = eq.split('＝'); return x => num(l, { x }) - num(r, { x }); };
const eqOf = q => /[\dx(][^一-鿿，。：]*＝[^一-鿿，。：]*/.exec(text(q.q))[0].trim();
const low = f => { let a = -500, b = 500; for (let i = 0; i < 200; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (f(p) < f(q)) b = q; else a = p; } return (a + b) / 2; };   // 最低點在哪裡（x² 前面都是正的）
const count = f => { const m = f(low(f)); return m < -1e-6 ? 2 : m > 1e-6 ? 0 : 1; };
const sols = f => (v, q) => { const g = f(v, q), xs = q.a.map(x => num(x)); return xs.every(x => Math.abs(g(x)) < 1e-6) && xs.every((x, i) => !xs.slice(0, i).some(y => near(x, y))) && xs.length === count(g) ? xs : [NaN]; };
const half = f => { let a = 0, b = 1000; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return (a + b) / 2; };   // 正的解：f(0)＜0，對半夾
const eq = sols((v, q) => fn(eqOf(q)));
const KIND = { 2: '兩個不同的解', 1: '兩個解一樣大', 0: '一個解都沒有' };
const tryInt = ok => { for (let k = 1; k < 2000; k++) if (ok(k)) return k; };
module.exports = {
  sqrt: eq, comp: eq, form: eq, kind: eq, formr: eq, mv: eq,
  // □ 一點一點試（每次 1/4），最低點剛好是 0 才是完全平方
  half: (v, q) => { const e = /x² . \d+x/.exec(text(q.q))[0]; for (let k = 1; k < 2000; k++) if (count(x => num(e, { x }) + k / 4) === 1) return [k, 4]; },
  disc: (v, q) => { const f = fn(eqOf(q)), a = (f(1) + f(-1)) / 2 - f(0); return Math.round(-4 * a * f(low(f))); },   // 最低點的高度是 −(b²−4ac)/4a
  cnt: (v, q) => KIND[count(fn(eqOf(q)))],
  // 每種錯各改一個地方，改完以後代回去成立的，就是他寫錯的地方
  mis: (v, q) => { const f = fn(eqOf(q)), b2 = ((f(1) - f(-1)) / 2) ** 2, ok = (t, i, d) => i >= 0 && Math.abs(f((t + Math.sqrt(i)) / d)) < 1e-7; return v.K.filter((k, i) => [ok(-v.top, v.ins, v.den), ok(v.top, 2 * b2 - v.ins, v.den), ok(v.top, v.ins, 2 * v.den), ok(v.top, v.ins, v.den)][i]); },
  par: (v, q) => tryInt(k => count(x => num(eqOf(q).split('＝')[0], { x, k })) === 1),
  how: (v, q) => q.ov.filter(o => { const f = x => num(o, { x }); for (let x = -60; x <= 60; x++) if (near(f(x), 0)) return false; return true; }),
  wNum: sols(v => x => (x + v.h) * (x + v.h) - v.k),
  wRect: (v, q) => { const [a, b] = q.a.map(x => num(x)); return a > 0 && b > 0 && near(a + b + a + b, v.L) && near(a * b, v.k) ? [a, b] : [NaN]; },
  wFrame: v => half(x => (x + v.w + v.w) ** 2 - v.S),
  wBed: v => half(x => x * (x + v.b) - v.k),
  'g8a10-L1q1': v => (100 + v.w) ** 2 - 100 * 100 - 2 * 100 * v.w,          // 拿 x＝100 算：大正方形減掉缺角的形狀
  'g8a10-L1q2': v => half(x => x * x + 2 * x * v.w - v.S) + v.w,
  'g8a10-L1q3': v => half(x => x * x + 2 * x * v.w - v.S)
};
