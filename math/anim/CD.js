/* anim/CD.js — 🎬 CD 平方根（八上 2-1）：知道面積倒回去找邊長 → 面積 3 的邊長記成 √3，不是 3÷2 → 數線放大兩次夾出 1.73 → 平方根有兩個，√ 只取不是負的那個。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：正方形和數線放大，√3 一律紫色；旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const N = 3, HALF = 1.5, R = Math.sqrt(N);                 // 主角：面積 3 的正方形；HALF＝錯法 3÷2
  const Z1 = [1.7, 1.8], Z2 = [1.73, 1.74];                  // 兩次放大夾住的數
  const U = 120, X0 = 60, BY = 290;                          // 第 2～4 步：1 畫幾點、正方形左下角
  const S = {
    id: 'CD', title: '平方根：√ 是正方形的邊', icon: '🟪', H: 400, look: 2,
    key: { n: N, half: HALF, z1: Z1, z2: Z2, u: U, x0: X0, by: BY, sq: [4, 9], root: [3, -3], neg: -5 },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '面積 4 的正方形，邊長是 2；面積 9 的，邊長是 3。現在都是知道面積，倒回去找邊長。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '面積 3 呢？它比 1 大、比 4 小，所以邊長在 1 和 2 之間，這個長度記成 √{3}。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '√{3} 是 3÷2＝1.5 嗎？畫出來看，1.5×1.5＝2.25，不夠 3，所以錯了。', v: { p: 3 }, ms: 3800, lin: ['p'] },
      { t: '把 √{3} 這條邊放到數線上。1.5 太短、2 太長，所以它落在 1.5 和 2 之間。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '放大來看：1.7^{2}＝2.89，太小；1.8^{2}＝3.24，太大。所以 √{3} 在 1.7 和 1.8 之間。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '再放大一次：1.73^{2}＝2.9929，1.74^{2}＝3.0276。夾得更緊了，√{3} 大約是 1.73。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '換一種問法：哪些數平方後是 9？3 可以，−3 也可以，因為 (−3)×(−3) 也是 9。', v: { p: 7 }, ms: 3600, lin: ['p'] },
      { t: '平方後會變成 9 的數，叫做 9 的平方根。它有兩個：3 和 −3，合起來寫成 ±3。', v: { p: 8 }, ms: 3400, lin: ['p'] },
      { t: '√{9} 問的是正方形的邊長，只有 3。寫成 √{9}＝±3 就錯了。', v: { p: 9 }, ms: 3000, lin: ['p'] },
      { t: '平方以後不會是負的，所以 −9 沒有平方根。√{(−5)^{2}}＝√{25}＝5，不是 −5。', v: { p: 10 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, cut = [2, 7, 9, 10].includes(N), out = 1 - on(now, 0, cut ? 0.035 : 0.05);   // 第 N 步演到 now（0～1）；上一步的東西先退場，cut＝換一張圖：退完新的才進
      // 彈出來的字，(x, y)＝正中央；s 也可以是 [[字, 顏色], …]，一段一個顏色
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 * z : 0)), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      const X = 480, sq = (n, f, c, op) => h.rect(X0, BY - n * U, n * U, n * U, { fill: f, c, w: 5, op });   // 第 2～4 步：左下角對齊、邊長 n 的正方形
      // √3 一律紫、4 和 2 藍、9 橘、錯的和「太小」紅
      const cells = (x, y, n, u, k) => { let g = ''; for (let i = 0; i < n * n; i++) g += h.rect(x + (i % n) * u, y - (1 + (i / n | 0)) * u, u, u, { fill: n > 2 ? C.priL : C.blueL, c: n > 2 ? C.pri : C.blue, w: 4, op: on(k * n * n, i, i + 1) }); return g; };
      const base = (x1, x2, y, k, c) => h.line(x1, y, h.lerp(x1, x2, k), y, { c, w: 10, op: k > 0 ? 1 : 0 });
      const NL = h.axis(70, 570, 320, -4, 4), root = (x, y, k, s) => h.pop(x, y, k, h.rect(-44, -36, 88, 72, { fill: C.paper, c: C.blue, w: 4, rx: 14 }) + h.text(0, 16, s, { size: 46, fill: C.blue }));

      // 第 4～6 步同一條數線：s 從正方形底下拉長；z 0→1→2，每次以 √3 為中心放大 10 倍
      const axis = (z, k, s) => {
        const k1 = h.clamp01(z), w = 2 * Math.pow(0.1, z), f = h.lerp(R / 2, z <= 1 ? 0.41 : 0.35, z <= 1 ? k1 : 1), f2 = z <= 1 ? f : h.lerp(0.41, 0.35, z - 1), lo = R - f2 * w, y = h.lerp(345, 238, s), L = h.axis(60, h.lerp(300, 580, s), y, lo, lo + w), into = n => n >= lo - 1e-9 && n <= lo + w + 1e-9;
        const ticks = (A, op) => A.filter(into).map(n => h.g(op, h.line(L.x(n), y - 12, L.x(n), y + 12, { w: 4 }) + h.text(L.x(n), y + 48, h.n(n), { size: h.lerp(32, 38, s) }))).join('');
        const band = (A, op) => { const a = L.x(Math.max(lo, A[0])), b = L.x(Math.min(lo + w, A[1])); return h.rect(a, y - 14, b - a, 28, { fill: C.purL, c: C.pur, w: 3, op }); };
        const g = (z < 0.2 ? h.line(Math.max(44, L.x(0)), y, L.x(R), y, { c: C.pur, w: 10, op: k * (1 - on(z, 0.02, 0.2)) }) : '') + band(Z1, on(z, 0.75, 1) * (1 - on(z, 1.5, 1.8))) + band(Z2, on(z, 1.75, 2)) + h.arrow([44, y], [L.x(lo + w) + 28, y], { w: 5, s: 16 });
        return g + ticks([0, 1, HALF, 2], 1 - on(z, 0.02, 0.2)) + ticks(Z1, on(z, 0.5, 0.75) * (1 - on(z, 1.02, 1.2))) + ticks(Z2, on(z, 1.5, 1.75)) + h.circ(L.x(R), y, 11, { fill: C.pur, c: C.ink, w: 4, op: k }) + pop(L.x(R) + 2, y - h.lerp(29, 38, s), k, '√{3}', h.lerp(32, 40, s), C.pur);
      };
      // 兩張卡：左邊的平方後太小、右邊的太大，虛線接到數線上的位置
      const sq2 = (a, b) => { const p = [[a, 38], ['^{2}', 42], [b, 38]], w = p.map((q, i) => h.mathW(q[0], q[1]) + (i ? 0 : 3)), all = w[0] + w[1] + w[2]; let x = -all / 2; return p.map((q, i) => { const s = h.math(x, -8, q[0], { size: q[1], anchor: 'start' }); x += w[i]; return s; }).join(''); };   // 次方另外放大，手機才看得清楚
      const cards = (A, t, w, x1, x2) => A.map((n, j) => { const x = [162, 478][j], c = j ? 'blue' : 'no', a = on(t, 0.5 + j * 0.16, 0.62 + j * 0.16); return h.line(x, 134, [x1, x2][j], 218, { c: C[c], dash: '9 8', w: 4, op: a }) + h.pop(x, 78, a, h.rect(-w / 2, -58, w, 116, { fill: C.paper, c: C[c], w: 4, rx: 14 }) + sq2(h.n(n), '＝' + h.n(Math.round(n * 1000) ** 2 / 1e6, 4)) + h.text(0, 44, j ? '太大' : '太小', { size: 38, fill: C[c] })); }).join('');

      const stage = (n, t, ax = 1) => {   // ax: 0＝不畫數線（下一步還要用同一條）
        let g = '';
        if (n === 1) S.key.sq.forEach((a, i) => {   // 先鋪好兩個面積，再倒回去找邊長
          const m = Math.sqrt(a), u = 74, x = [70, 340][i], y = 316, c = i ? C.pri : C.blue, s = i * 0.14, e = i * 0.22, side = on(t, 0.5 + e, 0.62 + e);
          g += cells(x, y, m, u, on(t, 0.05 + s, 0.22 + s * 1.8)) + pop(x + m * u / 2, y - m * u - 34, on(t, 0.02 + s, 0.1 + s), '面積 ' + a, 42, c) + base(x, x + m * u, y, side, c) + pop(x + m * u / 2, 354, on(t, 0.6 + e, 0.72 + e), '邊長 ' + m, 42, c);
        });
        if (n === 2) {
          const k = h.lerp(1, R, E(t, 0.4, 0.68));
          g += sq(2, C.blueL, C.blue, on(t, 0.16, 0.24)) + sq(k, C.purL, C.pur, on(t, 0.38, 0.4)) + h.g(on(t, 0.02, 0.06), sq(1, C.paper, C.ink));
          g += pop(X, 230, on(t, 0.04, 0.14), '面積 1，邊長 1', 36) + pop(X, 70, on(t, 0.2, 0.3), '面積 4，邊長 2', 36, C.blue) + pop(X, 150, on(t, 0.42, 0.54), '面積 3', 48, C.pur);
          g += base(X0, X0 + k * U, BY, on(t, 0.7, 0.78), C.pur) + pop(X0 + R * U / 2, 334, on(t, 0.74, 0.86), '√{3}', 48, C.pur) + pop(X, 334, on(t, 0.86, 1), '1＜√{3}＜2', 46, C.pur);
        }
        if (n === 3) {   // 錯法 3÷2：紅色正方形蓋不滿紫色的
          const k = HALF * E(t, 0.22, 0.46);
          g += sq(R, C.purL, C.pur) + pop(X0 + R * U / 2, 50, on(t, 0.05, 0.13), '面積 3', 40, C.pur) + sq(k, C.noL, C.no) + base(X0, X0 + k * U, BY, k > 0 ? 1 : 0, C.no) + pop(X0 + HALF * U / 2, 332, on(t, 0.44, 0.52), '1.5', 44, C.no) + pop(X0 + HALF * U / 2, BY - HALF * U / 2, on(t, 0.6, 0.7), '2.25', 52, C.no);
          g += pop(X, 74, on(t, 0.06, 0.18), '3÷2＝1.5', 46) + pop(X, 154, on(t, 0.54, 0.64), '1.5×1.5＝2.25', 40, C.no) + pop(X, 218, on(t, 0.72, 0.8), '不夠 3', 46) + pop(X, 318, on(t, 0.86, 0.97), '√{3}＝1.5 ✗', 48, C.no);
        }
        if (n === 4) {   // 底下那條邊搬到數線上，再把數線拉長
          const k = E(t, 0.12, 0.3), s = E(t, 0.42, 0.6);
          g += h.g(1 - on(t, 0.4, 0.48), sq(R, C.purL, C.pur) + pop(X0 + R * U / 2, BY - R * U / 2, on(t, 0.05, 0.12), '面積 3', 40, C.pur)) + (ax ? h.g(on(t, 0.02, 0.1), axis(0, on(t, 0.3, 0.38), s)) : '') + (t < 0.38 ? base(X0, X0 + R * U, h.lerp(BY, 345, k), 1, C.pur) : '');
          g += [[308, 450, C.no, '1.5 太短'], [524, 580, C.blue, '2 太長']].map((q, i) => { const a = on(t, 0.6 + i * 0.13, 0.7 + i * 0.13); return h.line(q[0], 104, q[1], 218, { c: q[2], dash: '9 8', w: 4, op: a }) + h.pop(q[0], 72, a, h.rect(-102, -38, 204, 76, { fill: C.paper, c: q[2], w: 4, rx: 14 }) + h.text(0, 16, q[3], { size: 44, fill: q[2] })); }).join('') + pop(320, 346, on(t, 0.86, 0.98), '1.5＜√{3}＜2', 52, C.pur);
        }
        if (n === 5) g += (ax ? axis(E(t, 0, 0.45), 1, 1) : '') + cards(Z1, t, 270, 190.8, 450.8) + pop(320, 346, on(t, 0.84, 0.97), '1.7＜√{3}＜1.8', 52, C.pur);
        if (n === 6) g += (ax ? axis(1 + E(t, 0, 0.45), 1, 1) : '') + cards(Z2, t, 300, 188.7, 448.7) + pop(320, 346, on(t, 0.84, 0.97), [['√{3}', C.pur], [' ', C.pur], ['大約是 1.73', C.pur]], 52);
        if (n === 7 || n === 8) g += NL.draw({ size: 34 }) + S.key.root.map((r, i) => NL.dot(r * (n > 7 ? 1 : E(t, 0.12 + i * 0.44, 0.34 + i * 0.44)), '', { c: C.blue, r: 11 })).join('');
        if (n === 7) g += pop(320, 48, on(t, 0.03, 0.12), [['平方後是', C.ink], [' ', C.ink], ['9', C.pri]], 48) + S.key.root.map((r, i) => { const s = i * 0.44, x = [488, 160][i]; return NL.hop(0, r * E(t, 0.12 + s, 0.34 + s), '', { ht: 44, c: C.blue }) + pop(x, 158, on(t, 0.36 + s, 0.5 + s), i ? [['(−3)', C.blue], ['×', C.ink], ['(−3)', C.blue], ['＝', C.ink], ['9', C.pri]] : [['3', C.blue], ['×', C.ink], ['3', C.blue], ['＝', C.ink], ['9', C.pri]], i ? 42 : 48); }).join('');
        if (n === 8) {   // 兩個答案從數線飛上來，合成 ±3
          const at = [[410, 128], [230, 128]];
          g += pop(320, 46, on(t, 0.03, 0.13), [['9', C.pri], [' ', C.ink], ['的平方根', C.ink]], 48);
          S.key.root.forEach((r, i) => { const k = E(t, 0.14 + i * 0.22, 0.34 + i * 0.22), m = h.mix([NL.x(r), 320], at[i], k); g += h.line(at[i][0], 166, 320 + (i ? -34 : 34), 192, { c: C.blue, w: 5, op: on(t, 0.68, 0.74) }) + root(m[0], m[1], on(t, 0.12 + i * 0.22, 0.18 + i * 0.22), h.n(r)); });
          g += pop(320, 128, on(t, 0.58, 0.66), '和', 40) + pop(320, 234, on(t, 0.74, 0.92), '±3', 72, C.blue);
        }
        if (n === 9) {
          const u = 72, y = 310;
          g += cells(60, y, 3, u, on(t, 0.03, 0.26)) + pop(168, 58, on(t, 0.06, 0.16), '面積 9', 42, C.pri) + base(60, 276, y, on(t, 0.3, 0.44), C.blue) + pop(168, 350, on(t, 0.42, 0.52), '邊長 3', 42, C.blue);
          g += pop(X, 124, on(t, 0.52, 0.64), '√{9}＝3 ✓', 58, C.ok) + pop(X, 248, on(t, 0.76, 0.9), '√{9}＝±3 ✗', 50, C.no);
        }
        if (n === 10) {   // −5 進去平方變 25，再開根號變 5
          const x = [84, 292, 556], y = 196, a = E(t, 0.36, 0.5), b = E(t, 0.62, 0.76), m = b > 0 ? h.lerp(x[1], x[2], b) : h.lerp(x[0], x[1], a), box = (i, k, s, f, c) => h.pop(x[i], y, k, h.rect(-62, -42, 124, 84, { fill: f, c, w: 5, rx: 16 }) + h.text(0, 18, s, { size: 50, fill: c }));
          g += pop(320, 34, on(t, 0.02, 0.1), '平方後不會是負的', 38) + pop(320, 94, on(t, 0.14, 0.24), '−9 沒有平方根', 46, C.no);
          g += h.arrow([152, y], [224, y], { w: 6, s: 18, op: on(t, 0.3, 0.35) }) + pop(188, y - 34, on(t, 0.31, 0.37), '平方', 34) + h.arrow([360, y], [488, y], { w: 6, s: 18, op: on(t, 0.56, 0.61) }) + pop(424, y - 34, on(t, 0.57, 0.63), '開根號', 32);
          g += (a > 0 && a < 1 || b > 0 && b < 1 ? h.circ(m, y, 15, { fill: b > 0 ? C.pur : C.blue, c: C.ink, w: 4 }) : '') + box(0, on(t, 0.04, 0.12), '−5', C.blueL, C.blue) + box(1, on(t, 0.48, 0.56), '25', C.purL, C.pur) + box(2, on(t, 0.74, 0.8), '5', C.paper, C.ok);
          g += pop(320, 300, on(t, 0.82, 0.91), '√{(−5)^{2}}＝√{25}＝5', 48) + pop(320, 364, on(t, 0.91, 1), '不是 −5', 42, C.no);
        }
        return g;
      };
      return h.band(0, C.okL) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1, N < 5 || N > 6)) : '') + h.g(cut ? on(now, 0.03, 0.055) : 1, stage(N, now));
    },
    prac: [
      { q: '16 的平方根是？', calc: { f: 'roots', n: 16 }, opts: ['4', '±4', '8', '256'], ans: 1,
        why: '4×4＝16，(−4)×(−4) 也是 16，所以平方根是 ±4。只寫 4，漏了負的那個；8 是算成 16÷2；256 是算成 16 的平方。' },
      { q: '√{50} 在哪兩個整數中間？', calc: { f: 'between', n: 50 }, opts: ['24 和 26', '6 和 7', '7 和 8', '49 和 64'], ans: 2,
        why: '7^{2}＝49 太小、8^{2}＝64 太大，所以在 7 和 8 中間。24 和 26 是算成 50÷2；6 和 7 不對，因為 7^{2}＝49 還比 50 小，要再往上找；49 和 64 是平方後的數，題目要的是邊長。' },
      { q: '√{(−7)^{2}} 等於多少？', calc: { f: 'sqrt-sq', n: -7 }, fields: [{ t: 'num', neg: 1 }], ans: [7],
        why: '先算裡面：(−7)^{2}＝49，再開根號，√{49}＝7。寫 −7 是以為根號和平方直接抵消，可是 √ 只取不是負的那個；寫 49 是忘了開根號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
