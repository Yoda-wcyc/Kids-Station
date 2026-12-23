/* 國三 九上 3-1 推理證明：驗算。圖形題把點的坐標拿來量；文字題用真的整數一個一個試；證明題找模型（反例）看每一步是不是真的成立 */
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), eq = (a, b) => Math.abs(a - b) < 1e-6;
const ang = (a, v, b) => { const u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180 / Math.PI; };
const A3 = (p, s) => ang(p[s[0]], p[s[1]], p[s[2]]), cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const prime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const lin = (f, k) => e => { const a = f(1), b = f(2); if (f(5) !== a + 4 * (b - a)) throw new Error('不是一次式'); return a + (e[k] - 1) * (b - a); };   // 整數代進去算，再用兩點連成一次式
const need = (c, m) => { if (!c) throw new Error('條件不符：' + m); };
// 題目寫的角度、等長，回到坐標上量一次
function measure(v, q) {
  const t = q.q.replace(/<[^>]+>/g, '').split('可以證明')[0]; for (const m of t.matchAll(/∠([A-Z]{3})＝(\d+) 度/g)) need(eq(A3(v.p, m[1]), +m[2]), m[0]); for (const m of t.matchAll(/(?<![∠A-Z△])([A-Z]{2})＝([A-Z]{2})(?![A-Z])/g)) need(eq(D(v.p[m[1][0]], v.p[m[1][1]]), D(v.p[m[2][0]], v.p[m[2][1]])), m[0]);
  return A3(v.p, v.ask);
}
const digits = (f) => e => { const g = (x, y) => f(x, y), o = g(1, 1), dx = g(2, 1) - o, dy = g(1, 2) - o; if (g(7, 4) !== o + 6 * dx + 3 * dy) throw new Error('不是一次式'); return P => o + (e[P[0]] - 1) * dx + (e[P[1]] - 1) * dy; };
module.exports = {
  rea: (v, q) => {
    if (v.k) {   // 三組相等的條件 → 哪一種全等
      const s = v.k.filter(x => x.length === 2), a = v.k.filter(x => x.length === 1); let c;
      if (s.length === 3) c = 'SSS'; else if (s.length === 2) c = s.every(x => x.includes(a[0])) ? 'SAS' : a[0] === 'D' && s.includes('AB') ? 'RHS' : 'SSA'; else c = a.every(x => s[0].includes(x)) ? 'ASA' : 'AAS';
      return q.ov.filter(x => x.startsWith(c + '：'));
    }
    const p = v.p, [x, y] = v.ang; need(eq(A3(p, x), A3(p, y)), '兩個角要一樣大'); let w;
    if (x[1] === y[1]) { need(Math.abs(cross(p[x[1]], p[x[0]], p[y[0]])) < 1e-6 && Math.abs(cross(p[x[1]], p[x[2]], p[y[2]])) < 1e-6, '邊要在同一條直線上'); w = '對頂角'; }
    else if (x[0] === 'A' && x.length === 3 && !p.G) { need(eq(D(p.A, p.B), D(p.A, p.C)), 'AB＝AC'); w = '兩底角'; }
    else { const far = s => /[ABCD]/.test(s[0]) ? s[0] : s[2], side = s => Math.sign(cross(p.E, p.F, p[far(s)])); w = side(x) === side(y) ? '同位角' : '內錯角'; }
    return q.ov.filter(o => o.includes(w));
  },
  given: (v, q) => { const T = [[/^已知：(..)＝(..)；求證：∠(.)＝∠(.)$/, m => m[1][0] === m[2][0] && m[1][0] === v.n[0] && [m[3], m[4]].join() === [m[1][1], m[2][1]].join()], [/^已知：ABCD 是平行四邊形；求證：OA＝OC、OB＝OD$/, () => 1], [/^已知：P 在 AB 的中垂線上；求證：PA＝PB$/, () => 1], [/^已知：n 是奇數；求證：n² 是奇數$/, () => 1]][v.i]; return q.ov.filter(x => { const m = T[0].exec(x); return m && T[1](m); }); },
  alg: (v, q) => {
    if (v.P) return e => digits((x, y) => +(v.two ? `${x}${y}` : `${x}0${y}`))(e)(v.P);
    if (v.s) return lin(k => { let x = 2 * k + v.c; do x += v.s; while (x % 2 === 0); return x; }, 'k');
    if (v.a) return lin(k => { let x = 0; while (!(Math.floor(x / v.a) === k && x % v.a === v.b)) x++; return x; }, 'k');
    if (/偶數/.test(q.q)) return lin(k => { const L = []; for (let x = 2 * k; L.length < v.m; x++) if (x % 2 === 0) L.push(x); return L.pop(); }, 'k');
    return lin(n => { const L = []; for (let x = n; L.length < v.m; x++) L.push(x); return L.pop(); }, 'n');
  },
  ctr: v => {
    if (v.b) { let n = 1; while (!(n % v.a === 0 && n % v.b === 0 && n % (v.a * v.b))) n++; return n; }
    if (v.d) { let n = 11; while (!(n % 10 === v.d && !prime(n))) n++; return n; }
    if (v.c) { let n = 1; while (prime(v.c[0] * n * n + v.c[1] * n + v.c[2])) n++; return n; }
    let n = 1; while (!([...String(n)].reduce((s, c) => s + +c, 0) % v.a === 0 && n % v.a)) n++; return n;
  },
  ord: (v, q) => {   // 每一步要靠前面哪一步：用步驟的字認出來，選項逐一檢查先後
    const KEY = [['取 BC 的中點', 'BD＝CD', '≅', '所以 ∠B'], ['設奇數', '平方是', '改寫', '多 1，所以'], ['連對角線', '內錯角', '≅', '所以 AB'], ['連 OA', '90 度', '≅', '所以 PA'], ['設十位', '列式', '化簡', '所以是 9']][v.i];
    const L = {}; q.q.split('<br>').slice(1).forEach(s => { const k = KEY.findIndex(x => s.includes(x)); need(k >= 0 && !(k in L), s); L[k] = s[0]; });
    return q.ov.filter(o => [0, 1, 2].every(i => o.indexOf(L[i]) < o.indexOf(L[i + 1])));
  },
  miss: (v, q) => {
    if (v.i < 3) return q.ov.filter(x => {
      const s = x.replace(/（.*/, '').split('＝'), is = t => t[0] === '∠' ? A3(v.p, t.slice(1)) : /度/.test(t) ? parseFloat(t) : D(v.p[t[0]], v.p[t[1]]);
      if (!s.every(t => eq(is(t), is(s[0])))) return false;   // 量起來不相等的先刪掉
      if (v.i === 0) return s.every(t => /^∠(AOB|COD)$/.test(t));       // OA、OB 的夾角，頂點一定是 O
      if (v.i === 1) return true;
      return 'ABD'.includes(s[0][0]) && 'ABD'.includes(s[0][1]) && 'ACD'.includes(s[1][0]) && 'ACD'.includes(s[1][1]) && !/中點/.test(x);   // 分別是兩個三角形的邊，而且不靠沒證明的中點
    });
    if (v.i === 3) return q.ov.filter(x => [1, 2, 5].every(k => new Function('return ' + x.replace(/k/g, '*' + k).replace(/＋/g, '+').replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2'))() === 8 * k));
    const T = { '剛好有一個偶數': n => (n % 2 === 0) + ((n + 1) % 2 === 0) === 1, '兩個都是偶數': n => n % 2 === 0 && (n + 1) % 2 === 0, '兩個都是奇數': n => n % 2 && (n + 1) % 2, '剛好有一個質數': n => prime(n) + prime(n + 1) === 1 };
    return q.ov.filter(x => { const f = T[x.split('，')[1]]; for (let n = 1; n < 60; n++) if (!f(n)) return false; return true; });
  },
  algx: (v, q) => {
    if (/對調/.test(q.q)) return e => digits((x, y) => +`${x}${y}` - +`${y}${x}`)(e)('ab');
    if (v.m) return lin(n => { let s = 0; for (let j = 0; j < v.m; j++) s += n + j; return s; }, 'n');
    if (v.c) return e => { const x = 2 * e.k + v.c; return x * (x + 2) + 1; };
    return /平方和/.test(q.q) ? e => [-1, 0, 1].reduce((s, j) => s + (e.n + j * v.d) ** 2, 0) : e => (e.n + v.d) ** 2 - e.n ** 2;
  },
  numc: measure,
  hole: v => {   // 找一個符合已知的例子，第一個不成立的步驟就是錯的那一步
    const near = (a, b) => Math.abs(a - b) < 1e-9; let ok;
    if (v.i === 0) { const c = Math.sqrt(25 - 16), A = [4, 4], B = [0, 0], C = [4 + c, 0], F = [4 - c, 0]; ok = [near(D(A, B), D(A, B)) && near(ang(A, B, C), ang(A, B, F)), near(D(A, C), D(A, F)), near(D(B, C), D(B, F)), true]; }   // A、B 固定，AC＝AF＝5，C、F 都在同一條邊上
    if (v.i === 1) { const A = [1, 5], B = [0, 0], C = [8, 0], M = [4, 0]; ok = [near(D(B, M), D(C, M)), near(D(A, B), D(A, C)), true, near(ang(B, A, M), ang(C, A, M))]; }
    if (v.i === 2) { const a = 3, b = 3; ok = [a * a === a * b, a * a - b * b === a * b - b * b, (a + b) * (a - b) === b * (a - b), a + b === b]; }
    if (v.i === 3) { ok = [[...Array(20).keys()].some(k => 2 * k + 1 === 1 && 2 * k + 1 === 3), true, true, (1 + 3) % 4 === 2]; }
    return ['第 ' + (ok.indexOf(false) + 1) + ' 步'];
  },
  algm: v => v.m ? e => { let s = 0; for (let j = 0; j < v.m; j++) s += e.n + j; return s; } : v.c ? e => (2 * e.k + v.c + 2) ** 2 - (2 * e.k + v.c) ** 2 : e => digits((x, z) => +`${x}${v.t}${z}` - +`${z}${v.t}${x}`)(e)([v.x, v.z]),
  conv: (v, q) => {
    if (!v.k) return q.ov.filter(s => {   // −60～60 逐一試：反過來有沒有反例
      let m, p, c; if ((m = /^如果 n 是 (\d+) 的倍數，那麼 n 是 (\d+) 的倍數$/.exec(s))) { p = n => n % m[1] === 0; c = n => n % m[2] === 0; } else if ((m = /^如果 n 是 4 的倍數，那麼 n 是偶數$/.exec(s))) { p = n => n % 4 === 0; c = n => n % 2 === 0; } else if ((m = /^如果 n＝(\d+)，那麼 n²＝(\d+)$/.exec(s))) { p = n => n === +m[1]; c = n => n * n === +m[2]; } else { m = /^如果 n 是(..)，那麼 n² 是(..)$/.exec(s); const o = w => n => Math.abs(n % 2) === (w === '奇數' ? 1 : 0); p = o(m[1]); c = n => o(m[2])(n * n); }
      let bad = 0; for (let n = -60; n <= 60; n++) { if (p(n)) need(c(n), '原句要對：' + s); if (c(n) && !p(n)) bad++; } return !bad; });
    const quad = (P) => eq(D(P[0], P[2]), D(P[1], P[3])), rnd = [1, 2, 3, 4, 5, 6].map(i => [2 + i * 1.3, 1 + i * 0.7]);
    const T = {
      rect: () => { need(quad([[0, 0], [6, 0], [4, 3], [2, 3]]), '等腰梯形對角線'); need(!quad([[-4, 0], [0, -2], [4, 0], [0, 2]]), '菱形'); return /^不對，等腰梯形/; },
      area: () => { const S = (a, b, c) => Math.abs(cross(a, b, c)) / 2; need(S([0, 0], [6, 0], [1, 4]) === S([0, 0], [6, 0], [3, 4]) && !eq(D([0, 0], [1, 4]), D([0, 0], [3, 4])), '同底等高'); return /^不對，底和高一樣/; },
      iso: () => { for (const [b, c] of rnd) { const t = 10 * b, h = 5 * Math.tan(t * Math.PI / 180); need(eq(D([0, 0], [5, h]), D([10, 0], [5, h])), '兩底角 ' + t); } return /^對，可以用 AAS/; },
      pyth: () => { for (const [a, b] of rnd.concat([[5, 12]])) { const c2 = a * a + b * b, x = (a * a + b * b - c2) / (2 * a); need(eq(x, 0), '餘弦'); } return /^對，可以用 SSS/; }
    };
    const re = T[v.k](); return q.ov.filter(x => re.test(x));
  },
  wMagic: v => { const f = x => (x * v.a + v.c) / v.a; if (v.R) { let x = 0; while (f(x) !== v.R) x++; return x; } const g = x => f(x) - x; need(eq(g(5), g(83)), '答案固定'); return Math.round(g(5)); },
  wCal: v => { if (v.S) { for (let n = 1; n < 32; n++) if (n + (n + v.d) + (n + 2 * v.d) === v.S) { need(n + 2 * v.d <= 31, '日期'); return n; } }
    return lin(n => { let s = 0; for (let w = 0; w < 2; w++) for (let c = 0; c < v.d; c++) s += n + 7 * w + c; return s; }, 'n'); },
  wFold: (v, q) => { const p = v.p; need(eq(D(p.B, p.F), D(p.B, p.C)) && eq(D(p.D, p.F), D(p.D, p.C)) && eq(A3(p, 'ABC'), 90), '摺紙'); return measure(v, q); },
  wAisle: (v, q) => v.w ? e => 2 * (e.a + 2 * v.w) * v.w + 2 * e.a * v.w : (need([[3, 1], [10, 2.5]].every(([a, b]) => eq((a + 2 * b) ** 2 - a * a, 4 * (a + b) * b)), '小安的話是對的'), q.ov.filter(x => !/組|量/.test(x))),
  'g9a7-L1q1': () => lin(n => [0, 1, 2].flatMap(w => [0, 1, 2].map(c => n + 7 * w + c)).pop(), 'n'),
  'g9a7-L1q2': () => lin(n => [0, 1, 2].flatMap(w => [0, 1, 2].map(c => n + 7 * w + c)).reduce((a, b) => a + b), 'n'),
  'g9a7-L1q3': (v, q) => { const T = q.ctx.table.slice(1), S = new Set(); for (let i = 0; i + 2 < T.length; i++) for (let j = 0; j < 5; j++) { const L = [0, 1, 2].flatMap(a => [0, 1, 2].map(b => T[i + a][j + b])); if (L.every(Boolean)) S.add(L.reduce((s, x) => s + +x, 0)); } return q.ov.filter(x => S.has(x)); }
};
