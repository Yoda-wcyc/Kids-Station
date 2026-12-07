// 五上 單元三 倍數與公倍數：驗算（跟出題用不同算法：整除用一直減到不夠減、倍數用一直加列表、最小公倍數從大的數往上一個一個試、範圍個數一個一個數、同時發車用兩條時刻表一班一班往後排）
// 一直減 m，剩下的就是餘數（不用 %）
const rest = (x, m) => { while (x >= m) x -= m; return x; };
const isMul = (x, m) => rest(x, m) === 0;
// m 的倍數表（一直加 m，加到超過 max）
const table = (m, max) => { const o = []; for (let s = m; s <= max; s += m) o.push(s); return o; };
// 最小公倍數：從最大的數開始往上一個一個試
const lcmTry = (...xs) => { for (let t = Math.max(...xs); ; t++) if (xs.every(x => isMul(t, x))) return t; };
// 同時是 a、b 的倍數（兩張倍數表都有）
const both = (a, b, max) => { const B = table(b, max); return table(a, max).filter(x => B.includes(x)); };
module.exports = {
  ismul: (v, q) => { const T = table(v.N, 400); return q.ov.filter(x => v.not ? !T.includes(x) : T.includes(x))[0]; },
  nth: v => table(v.N, v.N * 20)[v.k - 1],
  test: (v, q) => q.ov.filter(x => isMul(x, v.m)),
  rule: (v, q) => q.ov.filter(x => { const t2 = isMul(x, 2), t5 = isMul(x, 5); return [t2 && t5, t5 && !t2, t2 && !t5, !t2 && !t5][v.kind]; })[0],
  lcm: v => lcmTry(v.a, v.b),
  // □ 填進去組成整個數，再一直減判斷
  digit: (v, q) => q.ov.filter(d => { const x = v.p * 10 + d; return [isMul(x, 2), isMul(x, 5), !isMul(x, 2), isMul(x, 2) && !isMul(x, 10)][v.kind]; }),
  count: v => { let n = 0; for (let x = v.A; x <= v.B; x++) if (isMul(x, v.N)) n++; return n; },
  cm: (v, q) => { const C = both(v.a, v.b, 200); return q.ov.filter(x => C.includes(x)); },
  // 一個一個往上數公倍數；最大二位數：從 99 往下找
  cmk: v => { if (v.top) { for (let x = 99; x >= 10; x--) if (isMul(x, v.a) && isMul(x, v.b)) return x; return null; } return both(v.a, v.b, 1000)[v.k - 1]; },
  wmeet: v => lcmTry(v.a, v.b),
  lcm3: v => lcmTry(v.a, v.b, v.c),
  // 從 1（或超過 b 的下一個數）往上試：除以 a、除以 b 的餘數都要是 rem
  wpack: v => { for (let x = v.rem ? v.b + 1 : 1; ; x++) if (rest(x, v.a) === v.rem && rest(x, v.b) === v.rem) return x; },
  // 兩條時刻表一班一班往後排，直到同一個時刻
  wtime: v => { const s = v.h * 60 + v.m; let x = s + v.a, y = s + v.b; while (x !== y) { if (x < y) x += v.a; else y += v.b; } let h = 0; while (x >= 60) { x -= 60; h++; } return [h, x]; },
  range: (v, q) => { const ok = []; for (let x = v.lo; x <= v.hi; x++) if (isMul(x, v.a) && isMul(x, v.b)) ok.push(x); return q.ov.filter(x => ok.includes(x)); }
};
