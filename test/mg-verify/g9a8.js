/* 國三 九上 3-2 外心、內心、重心：驗算。用題目給的數字重新擺三角形，三個心用「距離相等」「兩線交點」解出來，再量角度、距離、面積（不用 2 倍、90＋一半、2：1、半徑×周長÷2 這些性質） */
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ok = (a, b) => Math.abs(a - b) < 1e-6;
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
const X = (a, b, c, d) => { const k = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / k; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
const area = (...p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2, gap = (p, a, b) => 2 * area(p, a, b) / D(a, b);
const perp = (a, b) => { const m = M(a, b); return [m, [m[0] - b[1] + a[1], m[1] + b[0] - a[0]]]; };
const bis = (v, a, b) => { const p = D(v, a), q = D(v, b); return [v, [v[0] + (a[0] - v[0]) / p + (b[0] - v[0]) / q, v[1] + (a[1] - v[1]) / p + (b[1] - v[1]) / q]]; };
const alt = (v, a, b) => [v, [v[0] - b[1] + a[1], v[1] + b[0] - a[0]]];
const OO = ([A, B, C]) => X(...perp(A, B), ...perp(B, C)), II = ([A, B, C]) => X(...bis(A, B, C), ...bis(B, A, C)), GG = ([A, B, C]) => X(A, M(B, C), B, M(A, C)), HH = ([A, B, C]) => X(...alt(A, B, C), ...alt(B, A, C));
const byAng = (A, B) => { const f = d => Math.tan(d * Math.PI / 180), y = 10 * f(A) * f(B) / (f(A) + f(B)); return [[0, 0], [10, 0], A === 90 ? [0, 10 * f(B)] : B === 90 ? [10, 10 * f(A)] : [y / f(A), y]]; };   // ∠A、∠B → 三個頂點
const byLen = (a, b, c) => { const x = (b * b + c * c - a * a) / 2 / c; return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; };
const rt = (a, b) => [[a, 0], [0, b], [0, 0]];
const inside = (p, [A, B, C]) => ok(area(p, A, B) + area(p, B, C) + area(p, C, A), area(A, B, C));
const eqV = (p, T) => ok(D(p, T[0]), D(p, T[1])) && ok(D(p, T[1]), D(p, T[2])), eqS = (p, [A, B, C]) => ok(gap(p, A, B), gap(p, B, C)) && ok(gap(p, B, C), gap(p, C, A)), eqA = (p, [A, B, C]) => ok(area(p, A, B), area(p, B, C)) && ok(area(p, B, C), area(p, C, A));
const PROP = { 外心: eqV, 內心: eqS, 重心: eqA }, CEN = { 外心: OO, 內心: II, 重心: GG }, ODD = byLen(7, 9, 11);
const LINE = s => /中垂線/.test(s) ? OO : /平分線/.test(s) ? II : /中線/.test(s) ? GG : HH;
const find = (cond, get) => { for (let A = 20; A < 140; A++) for (let B = 20; A + B < 160; B++) { const T = byAng(A, B); if (cond(T, A, B, 180 - A - B)) return get(T); } throw new Error('找不到符合條件的三角形'); };
const given = (a, b) => { if (!ok(a, b)) throw new Error('圖和題目的數字不合 ' + a + ' ' + b); };
const TRI = [[7, 9, 11], [6, 9, 13], [8, 15, 17], [10, 11, 12], [4, 9, 12]].map(s => byLen(...s)), OB = [[6, 9, 13], [4, 9, 12], [5, 6, 10]].map(s => byLen(...s));
const TF = {
  直角三角形的外心在斜邊的中點: () => { const T = byLen(8, 15, 17); return D(OO(T), M(T[0], T[1])) < 1e-6; },
  鈍角三角形的內心在三角形裡面: () => OB.every(T => inside(II(T), T)), 鈍角三角形的重心在三角形裡面: () => OB.every(T => inside(GG(T), T)), 鈍角三角形的內心在三角形外面: () => OB.every(T => !inside(II(T), T)),
  內心到三角形三個頂點一樣遠: () => TRI.every(T => eqV(II(T), T)), 外心到三角形三個邊都一樣遠: () => TRI.every(T => eqS(OO(T), T)), 重心到三角形三個頂點一樣遠: () => TRI.every(T => eqV(GG(T), T)),
  重心把每條中線分成一樣長的兩段: () => TRI.every(T => ok(D(T[0], GG(T)), D(GG(T), M(T[1], T[2])))), 每個三角形的外心都在三角形裡面: () => TRI.every(T => inside(OO(T), T))
};
const PLATE = byLen(24, 15, 15);   // A 在原點、B、C
module.exports = {
  def: (v, q) => { const T = [v.p.A, v.p.B, v.p.C]; return v.m === 'line' ? q.ov.filter(s => PROP[v.k](LINE(s)(T), T)) : q.ov.filter(s => PROP[v.k](CEN[s](T), T)); },
  out: v => { const T = [v.p.A, v.p.B, v.p.C], O = OO(T), [x, y, z] = v.L.map(k => v.p[k]); given(D(O, x), v.R); given(D(y, z), v.a); return [(given(D(O, y) + D(O, z), 2 * v.R), D(O, x)), D(O, x) + D(O, y) + D(O, z), D(y, z), D(O, y) + D(O, z) + D(y, z), D(O, x)][v.i]; },
  gr: v => { const T = byLen(9, 7, 8), G = GG(T), d = M(T[1], T[2]), L = [D(T[0], d), D(G, d), D(T[0], G)]; return v.k * L[v.ask[1]] / L[v.ask[0]]; },
  inr: v => { const T = [v.p.A, v.p.B, v.p.C], I = II(T), [x, y, z] = v.L.map(k => v.p[k]); given(gap(I, y, z), v.q); if (v.i === 0) given(D(I, y), v.k); if (v.i > 1) given(D(y, z), v.w); return [gap(I, x, y), gap(I, x, y) + gap(I, y, z) + gap(I, x, z), area(I, y, z), gap(I, x, z)][v.i]; },
  oang: v => { const boc = T => ang(T[1], OO(T), T[2]), A = T => ang(T[1], T[0], T[2]);
    return [() => boc(byAng(v.A, 70)), () => find((T, a, b, c) => a < 90 && b < 90 && c < 90 && ok(boc(T), v.w), A), () => find((T, a, b, c) => a < 90 && b < 90 && c < 90 && ok(ang(OO(T), T[1], T[2]), v.x), A), () => find((T, a, b, c) => a < 90 && b < 90 && c < 90 && ok(ang(OO(T), T[0], T[1]), v.x) && ok(ang(OO(T), T[0], T[2]), v.y), boc), () => boc(byAng(180 - v.B - v.C, v.B))][v.i](); },
  iang: v => { const bic = T => ang(T[1], II(T), T[2]), A = T => ang(T[1], T[0], T[2]);
    return [() => bic(byAng(v.A, 41)), () => find(T => ok(bic(T), v.w), A), () => find(T => ok(ang(II(T), T[1], T[2]), v.B / 2) && ok(ang(II(T), T[2], T[1]), v.C / 2), A), () => bic(byAng(180 - v.B - v.C, v.B)), () => find((T, a, b, c) => c === v.C && ok(ang(II(T), T[0], T[1]), v.A / 2), T => ang(II(T), T[1], T[0]))][v.i](); },
  rt: v => { const T = rt(v.a, v.b), O = OO(T); return v.i === 1 ? D(T[0], T[1]) : D(O, T[2]); },
  ar: v => { const T = byLen(...v.s); given(gap(II(T), T[0], T[1]), v.q); given(area(...T), v.S); return [area(...T), gap(II(T), T[1], T[2]), D(T[0], T[1]) + D(T[1], T[2]) + D(T[2], T[0])][v.i]; },
  pos: (v, q) => { if (v.i === 0) return q.ov.filter(s => { const T = byAng(...s.match(/\d+/g).map(Number)); return inside(OO(T), T) && ![[0, 1], [1, 2], [2, 0]].some(([a, b]) => D(OO(T), M(T[a], T[b])) < 1e-6); });
    const T = byAng(v.A, v.B), O = OO(T), on = [[0, 1], [1, 2], [2, 0]].some(([a, b]) => D(O, M(T[a], T[b])) < 1e-6); return q.ov.filter(s => /頂點/.test(s) ? T.some(p => D(p, O) < 1e-6) : /中點/.test(s) ? on : on ? false : /裡面/.test(s) === inside(O, T)); },
  six: v => { if (v.i === 2) { const T = rt(v.w, v.u); return area(GG(T), T[0], T[1]); } if (v.i === 3) { const h = 2 * v.T / v.b, T = [[v.b * 0.3, h], [0, 0], [v.b, 0]]; return gap(GG(T), T[1], T[2]); }
    const T = byLen(7, 9, 11), g = GG(T), s = area(...T); return v.i ? v.S * area(g, M(T[1], T[2]), T[2], M(T[2], T[0])) / s : v.t * s / area(g, T[1], M(T[1], T[2])); },
  inrad: v => { if (v.i < 2) { const T = rt(v.a, v.b); return gap(II(T), T[0], T[2]); } for (let a = 1; a < v.c; a++) { const b = Math.sqrt(v.c * v.c - a * a), T = rt(a, b); if (ok(gap(II(T), T[0], T[1]), v.q)) return a + b; } },
  eq: v => { const T = byLen(v.a, v.a, v.a); return v.i ? gap(II(T), T[0], T[1]) : D(OO(T), T[0]); },
  tf: (v, q) => q.ov.filter(s => TF[s]()),
  wPick: (v, q) => q.ov.filter(s => ({ v: eqV, s: eqS, g: eqA })[v.q](CEN[s](ODD), ODD)),
  wBoard: v => { const T = byLen(9, 7, 8), d = M(T[1], T[2]); return v.m * D(GG(T), v.i ? d : T[0]) / D(T[0], d); },
  wFount: v => D(OO(rt(v.a, v.b)), [0, 0]),
  wPav: v => { const T = byLen(...v.t); given(area(...T), v.S); given(D(T[0], T[1]) + D(T[1], T[2]) + D(T[2], T[0]), v.per); return gap(II(T), T[0], T[1]); },
  wRelic: v => { const T = byAng(45, 70), k = v.n / D(T[1], T[2]); return k * D(OO(T), T[0]); },
  'g9a8-L1q1': (v, q) => q.ov.filter(s => eqV(LINE(s)(PLATE), PLATE)),
  'g9a8-L1q2': () => D(PLATE[0], M(PLATE[1], PLATE[2])),
  'g9a8-L1q3': () => 2 * D(OO(PLATE), PLATE[0])
};
