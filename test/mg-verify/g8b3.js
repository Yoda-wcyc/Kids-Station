/* 國二 八下 1-3 等比數列：驗算。一項一項乘過去、一個一個試，不用「首項×公比的 n−1 次方」 */
const n1 = x => Array.isArray(x) ? x[0] / x[1] : x, near = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const at = (a, q, n) => { let x = n1(a); for (let i = 1; i < n; i++) x *= n1(q); return x; };
const find = (a, q, ok) => { let x = n1(a), n = 1; while (!ok(x, n)) { x *= n1(q); if (++n > 200) throw new Error('找不到'); } return n; };
const same = (a, b, c) => near(b * b, a * c);                                                              // 三個數成等比
const evalN = (s, n) => Function('n', 'return ' + s.replace(/\[\[(\d+)\/(\d+)\]\]/g, '$1/$2').replace(/ⁿ⁻¹/g, '**(n-1)').replace(/ⁿ/g, '**n').replace(/×/g, '*').replace(/＋/g, '+').replace(/−/g, '-'))(n);
module.exports = {
  nxt: v => { const L = v.L.map(n1); if (v.hole) { let x = 0.5; while (!(near(x / L[1], L[3] / x) && near(L[1] / L[0], x / L[1]))) { x += 0.5; if (x > 1e5) throw new Error('找不到'); } return x; } let x = 0; while (!same(L[1], L[2], x)) { x += 0.5; if (x > 1e5) throw new Error('找不到'); } return x; },
  rr: v => { const L = v.L.map(n1), hit = []; for (let d = 1; d <= 5; d++) for (let p = -50; p <= 50; p++) if (p && L.slice(1).every((x, i) => near(L[i] * p / d, x))) hit.push(p / d); if (!hit.length || !hit.every(x => near(x, hit[0]))) throw new Error('公比不唯一'); return hit[0]; },
  isgp: (v, q) => q.ov.filter(s => { const L = s.split(',').map(Number), ok = L.slice(2).every((x, i) => same(L[i], L[i + 1], x)); return v.not ? !ok : ok; }),
  an: v => at(v.a, v.q, v.n),
  rule: (v, q) => q.ov.filter(s => v.L.every((x, i) => near(evalN(s, i + 1), n1(x)))),
  mid: v => { const o = []; for (let x = -200; x <= 200; x++) if (x && same(v.a, x, v.b)) o.push(x); return o; },
  neg: v => at(v.a, v.q, v.n),
  idx: v => find(v.a, v.q, x => near(x, n1(v.X))),
  half: v => at(v.a, v.q, v.n),
  mem: v => { for (let x = 1; x < 500; x++) { if (v.ask === 'x' && x + v.c > 0 && same(v.a, x + v.c, v.b)) return x; if (v.ask === 'eq' && same(v.A, x + v.m, x + v.C)) return x; if (v.ask === 'cube' && x * x * x === v.P) return x; } throw new Error('找不到'); },
  cmp: v => { let x = v.a, y = v.b, n = 1; while (y <= x) { x += v.d; y *= v.q; n++; } return n; },
  wFold: v => { let c = 1; for (let i = 0; i < v.k; i++) { let s = 0; for (let j = 0; j < c; j++) s += v.q; c = s; } return c; },
  wGerm: v => { let c = v.a, m = 0; while (v.ask === 't' ? c < v.y : m < v.min) { c += c; m += v.t; } if (v.ask === 't' && c !== v.y) throw new Error('沒有剛好'); return v.ask === 't' ? m : c; },
  wPass: v => { let c = v.a; if (v.i) { for (let j = 0; j < v.n; j++) { if (c % 2) throw new Error('不能兩人一組'); c -= c / 2; } return c; } for (let j = 2; j <= v.n; j++) c = c + c + c; return c; },
  wBall: v => { let h = v.a; for (let j = 0; j < v.k; j++) h = h * v.p / v.s; return h; },
  'g8b3-L1q1': v => at(v.a, v.q, v.n),
  'g8b3-L1q2': v => { let c = v.a, m = v.t; while (c < v.X) { c *= v.q; m += v.t; } return m; },
  'g8b3-L1q3': v => { let x = v.a, y = v.b, n = 1; while (x <= y) { x *= v.q; y += v.d; n++; } return n; }
};
