/* anim/CE.js — 🎬 CE 根式的運算（八上 2-2）：面積 12 的正方形切成 4 塊面積 3 → √12＝2√3；邊接起來是加法、鋪長方形是乘法、倒過來是除法；√12＋√3 不是 √15。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一塊面積 3 的方塊從頭用到尾，√3 一律橘色；旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const A = 12, B = 3, M = 2;                      // √12＝2√3：面積 12 的正方形，一邊排 2 塊面積 3 的
  const K = 120, X0 = 60, BY = 316, K2 = 140;      // √3 畫幾點、第 1～4 步正方形的左下角、第 7～8 步的 √3
  const S = {
    id: 'CE', title: '根式：√12 就是 2√3', icon: '🧮', H: 400, look: 2,
    key: { a: A, b: B, m: M, wrong: 4, wrongArea: 48, sum: 3, bad: A + B, area: 6, k: K, k2: K2 },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '這個正方形的面積是 12，所以邊長是 √{12}。', v: { p: 1 }, ms: 2000, lin: ['p'] },
      { t: '橫的、直的各切一半，變成 4 塊。每塊面積是 12÷4＝3，邊長是 √{3}。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '看下面這條邊：剛好排 2 段 √{3}，所以 √{12}＝2√{3}。', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '別寫成 4√{3}！4 是全部的塊數，一邊只有 2 塊；邊長 4√{3} 的正方形，面積有 48。', v: { p: 4 }, ms: 3800, lin: ['p'] },
      { t: '加法：√{12} 是 2 段 √{3}，再接 1 段 √{3}，一共 3 段，就是 3√{3}。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '√{12}＋√{3} 會是 √{15} 嗎？接起來約 5.2，√{15} 只有約 3.9，根號裡的數不能直接加。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '乘法可以合起來：寬 √{12}、高 √{3}，剛好是 2 塊面積 3，√{12}×√{3}＝√{36}＝6。', v: { p: 7 }, ms: 4000, lin: ['p'] },
      { t: '除法倒過來：面積 6、高 √{3}，寬是多少？切成 2 塊面積 3 的正方形，寬就是 2√{3}。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '[[6/√{3}]] 上下都乘 √{3}，變成 [[6√{3}/3]]＝2√{3}。分母的根號不見了，大小沒變。', v: { p: 9 }, ms: 4400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, cut = [5, 7].includes(N), out = 1 - on(now, 0, cut ? 0.035 : 0.05);   // 第 N 步演到 now（0～1）；上一步的東西先退場，cut＝換一張圖：退完新的才進
      // 彈出來的字，(x, y)＝正中央；s 也可以是 [[字, 顏色], …]，一段一個顏色
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]], w = a.map(q => h.mathW(q[0], z) + (a.length > 1 ? 0.06 * z : 0)), all = w.reduce((m, q) => m + q, 0), put = (X, Y) => a.map((q, i) => h.math(X - all / 2 + w.slice(0, i).reduce((m, r) => m + r, 0), Y + z * 0.36, q[0], { size: z, fill: q[1], anchor: 'start' })).join(''); return k >= 1 ? put(x, y) : h.pop(x, y, k, put(0, 0)); };
      // 面積 3 的方塊紫底，它的邊 √3 橘；√12 紫；錯的紅
      const tile = (x, y, k, z, o = {}) => h.rect(x, y, k, k, { fill: o.f || C.purL, c: o.c || C.pur, w: 4 }) + pop(x + k / 2, y + k / 2, o.k == null ? 1 : o.k, '3', z);
      const edge = (x, y, L, k, c) => k > 0 ? h.line(x, y, x + L * k, y, { c: c || C.pri, w: 10 }) : '';
      const br = (x1, x2, y, k, s, z, c, down) => { const d = down ? -10 : 10; return h.g(on(k, 0, 0.3), h.path(`M${x1.toFixed(1)} ${y + d}V${y}H${x2.toFixed(1)}V${y + d}`, { c, w: 4 })) + pop((x1 + x2) / 2, y + (down ? 1 : -1) * (z * 0.62 + 4), k, s, z, c); };
      const S12 = ['√{12}', C.pur], S3 = ['√{3}', C.pri], ink = s => [s, C.ink], card = (x, y, w, k, s, z) => h.pop(x, y, k, h.rect(-w / 2, -44, w, 88, { fill: C.paper, c: C.ok, w: 5, rx: 16 }) + pop(0, 0, 1, s, z));
      const X = 474, TOP = BY - 2 * K;

      // 第 6～9 步的長方形：寬 √12、高 √3；cut 0→1 切成兩塊
      const box = (x, y, k, w, cut, z) => { const G = 6 * cut; return cut > 0 ? tile(x - G, y, k, z, { k: cut }) + tile(x + k + G, y, k, z, { k: cut }) : h.rect(x, y, w, k, { fill: C.purL, c: C.pur, w: 4 }); };

      const stage = (n, t) => {
        let g = '';
        if (n === 1) g += h.pop(X0 + K, BY - K, on(t, 0.02, 0.25), h.rect(-K, -K, 2 * K, 2 * K, { fill: C.purL, c: C.pur, w: 5 })) + pop(X0 + K, BY - K, on(t, 0.2, 0.4), '面積 12', 48) + br(X0, X0 + 2 * K, TOP - 14, on(t, 0.5, 0.7), '√{12}', 44, C.pur) + pop(X, 196, on(t, 0.72, 0.95), [ink('邊長＝'), S12], 48);
        if (n === 2) {   // 先直的一刀、再橫的一刀，再拉開一點
          const a = on(t, 0.08, 0.2), b = on(t, 0.24, 0.36), G = 7 * E(t, 0.38, 0.48);
          g += br(X0, X0 + 2 * K, TOP - 14, 1, '√{12}', 44, C.pur);
          for (let i = 0; i < 4; i++) g += tile(X0 + (i % 2 ? K + G : -G), BY - (i > 1 ? 2 * K : K) + (i > 1 ? -G : G) * 0.8, K, 52, { c: G > 0 ? C.pur : C.purL, k: on(t, 0.6 + i * 0.03, 0.7 + i * 0.03) });
          if (!G) g += h.rect(X0, TOP, 2 * K, 2 * K, { c: C.pur, w: 5 }) + (a > 0 ? h.line(X0 + K, TOP, X0 + K, TOP + 2 * K * a, { w: 5 }) : '') + (b > 0 ? h.line(X0, BY - K, X0 + 2 * K * b, BY - K, { w: 5 }) : '');
          g += pop(X, 100, on(t, 0.42, 0.52), '切成 4 塊', 46) + pop(X, 176, on(t, 0.56, 0.68), '12÷4＝3', 52) + edge(X0 - 7, BY + 6, K, on(t, 0.78, 0.86)) + pop(X0 + K / 2 - 7, 356, on(t, 0.84, 0.92), '√{3}', 44, C.pri) + pop(X, 274, on(t, 0.88, 1), [ink('每塊邊長 '.trim()), ink(' '), S3], 42);
        }
        if (n === 3) {   // 兩塊靠回來，沿著底邊一段一段量
          const G = 7 * (1 - E(t, 0, 0.12));
          for (let i = 0; i < 4; i++) g += tile(X0 + (i % 2 ? K + G : -G), BY - (i > 1 ? 2 * K : K) + (i > 1 ? -G : G) * 0.8, K, 52);
          g += br(X0, X0 + 2 * K, TOP - 14, 1, '√{12}', 44, C.pur);
          for (let i = 0; i < 2; i++) { const s = i * 0.2; g += edge(X0 + i * K, BY, K, on(t, 0.16 + s, 0.3 + s)) + (t > 0.14 + s ? h.line(X0 + i * K, BY - 12, X0 + i * K, BY + 12, { w: 5 }) : '') + pop(X0 + (i + 0.5) * K, 356, on(t, 0.26 + s, 0.36 + s), '√{3}', 44, C.pri); }
          g += (t > 0.5 ? h.line(X0 + 2 * K, BY - 12, X0 + 2 * K, BY + 12, { w: 5 }) : '') + pop(X, 116, on(t, 0.56, 0.7), [ink('2 段'), ink(' '), S3], 50) + card(X, 220, 290, on(t, 0.76, 0.95), [S12, ink('＝'), ['2√{3}', C.pri]], 54);
        }
        if (n === 4) {   // 錯法 4√3：畫面拉遠，一邊真的排 4 段
          const k = h.lerp(K, K / 2, E(t, 0.04, 0.2)), z = h.lerp(52, 36, E(t, 0.04, 0.2));
          for (let i = 0; i < 16; i++) { const c = i % 4, r = i >> 2, ours = c < 2 && r < 2, a = on(t, 0.44 + i * 0.012, 0.52 + i * 0.012); if (ours || a > 0) g += h.g(ours ? 1 : a, tile(X0 + c * k, BY - (r + 1) * k, k, z, ours ? {} : { f: C.noL, c: C.no })); }
          for (let i = 0; i < 4; i++) g += edge(X0 + i * k, BY, k, i < 2 ? 1 : on(t, 0.22 + (i - 2) * 0.08, 0.3 + (i - 2) * 0.08), i < 2 ? C.pri : C.no) + (i * k <= 2 * K ? h.line(X0 + i * k, BY - 10, X0 + i * k, BY + 10, { w: 5, op: i < 3 ? 1 : on(t, 0.3, 0.32) }) : '');
          g += pop(X0 + K, 356, on(t, 0.36, 0.46), '4√{3}', 46, C.no) + pop(X, 78, on(t, 0.05, 0.15), [S12, ink('一邊只有 2 塊')], 36) + pop(X, 164, on(t, 0.62, 0.72), '16×3＝48', 50, C.no) + pop(X, 226, on(t, 0.74, 0.83), '面積不是 12', 42) + pop(X, 324, on(t, 0.88, 0.98), '√{12}＝4√{3} ✗', 44, C.no);
        }
        if (n === 5 || n === 6) {
          // 加法：再接一塊，底邊 3 段；第 6 步方塊退場，底邊升上去跟 √15 比長短
          const m = n === 5 ? E(t, 0.1, 0.32) : 1, up = n === 6 ? E(t, 0.05, 0.22) : 0, x3 = h.lerp(500, X0 + 2 * K, m), y = h.lerp(BY, 100, up), u = K / Math.sqrt(B);
          const lit = i => n === 6 ? 1 : on(t, 0.36 + i * 0.09, 0.44 + i * 0.09);
          if (n === 5) g += [0, 1, 2, 3].map(i => tile(X0 + (i % 2) * K, BY - (1 + (i >> 1)) * K, K, 52)).join('') + tile(x3, BY - K, K, 52);
          for (let i = 0; i < 3; i++) g += edge(X0 + i * K, y, K, lit(i)) + pop(X0 + (i + 0.5) * K, y + 40, n === 6 ? 1 - on(t, 0, 0.1) : lit(i), '√{3}', 44, C.pri);
          if (m >= 1) for (let i = 0; i < 4; i++) g += h.line(X0 + i * K, y - 12, X0 + i * K, y + 12, { w: 5 });
          if (n === 5) g += pop(X, 44, on(t, 0.04, 0.14), [S12, ink('＋'), S3], 50) + pop(X, 104, on(t, 0.62, 0.74), [['＝2√{3}', C.pri], ink('＋'), S3], 44) + pop(530, 256, on(t, 0.66, 0.76), '一共 3 段', 40) + pop(X, 164, on(t, 0.84, 0.98), '＝3√{3}', 52, C.pri);
          else {
            const L = h.axis(X0, X0 + 6 * u, 266, 0, 6), r = Math.sqrt(A + B) * u, a = on(t, 0.36, 0.54);
            g += L.draw({ size: 34, op: on(t, 0.12, 0.2) }) + pop(X0 + 1.5 * K, 50, on(t, 0.2, 0.3), [S12, ink('＋'), S3], 46) + pop(532, 100, on(t, 0.26, 0.36), '約 5.2', 46, C.pri) + h.line(X0 + 3 * K, 118, X0 + 3 * K, 250, { c: C.pri, w: 4, dash: '9 8', op: on(t, 0.26, 0.34) });
            g += edge(X0, 202, r, a, C.no) + pop(X0 + r / 2, 160, on(t, 0.36, 0.46), '√{15}', 46, C.no) + pop(532, 202, on(t, 0.56, 0.66), '約 3.9', 46, C.no) + h.line(X0 + r, 216, X0 + r, 250, { c: C.no, w: 4, dash: '7 7', op: on(t, 0.56, 0.62) }) + pop(320, 360, on(t, 0.8, 0.95), '√{12}＋√{3}＝√{15} ✗', 48, C.no);
          }
        }
        if (n === 7 || n === 8) {
          const x = 180, y = 84, fade = 1 - on(t, 0, 0.06);
          if (n === 7) {   // 高 √3 先立起來，再往右拉出 √12
            const a = E(t, 0, 0.09), w = 2 * K2 * E(t, 0.14, 0.38), cut = on(t, 0.48, 0.58);
            g += h.rect(x, y, 2 * K2, K2, { c: C.pur, w: 4, dash: '12 10', op: 1 - on(t, 0.4, 0.44) }) + (w > 1 ? box(x, y, K2, w, cut, 56) : '') + h.line(x - 6 * cut, y + K2, x - 6 * cut, y + K2 * (1 - a), { c: C.pri, w: 10 }) + pop(118, y + K2 / 2, on(t, 0.03, 0.1), '√{3}', 46, C.pri) + br(x, x + 2 * K2, y - 14, on(t, 0.36, 0.46), '√{12}', 44, C.pur);
            g += pop(320, 270, on(t, 0.62, 0.72), '2 塊 3，一共是 6', 42) + pop(320, 346, on(t, 0.8, 0.95), [S12, ink('×'), S3, ink('＝√{36}＝6')], 52);
          } else {   // 倒過來：先合回一塊面積 6，再切
            const cut = t < 0.12 ? 1 - on(t, 0, 0.1) : on(t, 0.48, 0.58);
            g += box(x, y, K2, 2 * K2, cut, 56) + pop(320, y + K2 / 2, on(t, 0.12, 0.22) * (1 - on(t, 0.42, 0.47)), '面積 6', 52) + h.line(x - 6 * cut, y, x - 6 * cut, y + K2, { c: C.pri, w: 10 }) + pop(118, y + K2 / 2, 1, '√{3}', 46, C.pri);
            g += br(x, x + 2 * K2, y - 14, on(t, 0.22, 0.32) * (1 - on(t, 0.72, 0.76)), '寬 ？', 42, C.ink) + br(x, x + 2 * K2, y - 14, on(t, 0.77, 0.86), '2√{3}', 44, C.pri);
            for (let i = 0; i < 2; i++) { const s = i * 0.07, xi = x + i * K2 + (i ? 6 : -6); g += edge(xi, y + K2, K2, on(t, 0.6 + s, 0.68 + s)) + pop(xi + K2 / 2, y + K2 + 40, on(t, 0.62 + s, 0.7 + s), '√{3}', 44, C.pri); }
            g += card(320, 340, 380, on(t, 0.86, 1), [ink('6÷'), S3, ink('＝'), ['2√{3}', C.pri]], 54);
          }
        }
        if (n === 9) {   // 長方形縮到下面留著：寬從頭到尾一樣
          const m = E(t, 0.02, 0.16), k = h.lerp(K2, 96, m), x = h.lerp(180, 224, m), y = h.lerp(84, 226, m), q = on(t, 0.36, 0.48), w = h.lerp(40, 100, E(t, 0.28, 0.36)), cx = h.lerp(300, 128, E(t, 0.54, 0.62)), Y = 100, z = 50, p2 = on(t, 0.64, 0.74), p3 = on(t, 0.8, 0.9);
          g += box(x, y, k, 2 * k, 1, h.lerp(56, 44, m)) + h.line(x - 6, y, x - 6, y + k, { c: C.pri, w: 10 }) + pop(h.lerp(118, 168, m), y + k / 2, 1, '√{3}', 44, C.pri);
          // 上下同時乘 √3，分數線跟著變長
          const X1 = cx - 58 * E(t, 0.28, 0.36), f = on(t, 0.14, 0.24);
          g += pop(X1, Y - 38, f, '6', z) + pop(X1, Y + 44, f, '√{3}', z, C.pri) + h.line(cx - w, Y, cx + w, Y, { w: 5, op: on(t, 0.14, 0.18) }) + pop(cx + 33, Y - 38, q, [ink('×'), S3], z) + pop(cx + 33, Y + 44, q, [ink('×'), S3], z);
          g += pop(350, Y + 1, p2, [ink('＝'), ink('[[6√{3}/3]]')], z) + pop(530, Y + 1, p3, [ink('＝'), ['2√{3}', C.pri]], z + 4) + br(x - 6, x + 2 * k + 6, y + k + 16, on(t, 0.86, 0.95), '2√{3}', 42, C.pri, 1) + pop(530, y + k / 2, on(t, 0.92, 1), '大小沒變', 42);
        }
        return g;
      };
      return h.band(0, C.blueL) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + h.g(cut ? on(now, 0.03, 0.055) : 1, stage(N, now));
    },
    prac: [
      { q: '√{18} 化簡是？', calc: { f: 'simp', n: 18 }, opts: ['9√{2}', '2√{3}', '3√{2}', '9'], ans: 2,
        why: '18＝9×2，9 開根號是 3，搬到外面，所以是 3√{2}。9√{2} 是 9 沒開根號就搬出來；2√{3} 是裡面、外面的數放反了；9 是算成 18÷2。' },
      { q: '√{27}＋√{12}＝？', calc: { f: 'add', a: 27, b: 12 }, opts: ['5√{3}', '√{39}', '5√{6}', '6√{3}'], ans: 0,
        why: '√{27}＝3√{3}、√{12}＝2√{3}，3 段加 2 段，是 5√{3}。√{39} 是把裡面的數直接相加；5√{6} 是外面加了，裡面也加；6√{3} 是把外面的 3 和 2 用乘的。' },
      { q: '[[10/√{5}]] 化簡是？', calc: { f: 'rat', a: 10, b: 5 }, opts: ['2', '10√{5}', '√{2}', '2√{5}'], ans: 3,
        why: '上下都乘 √{5}：[[10√{5}/5]]＝2√{5}。2 是沒看到根號，直接 10÷5；10√{5} 是上下都乘了，卻忘了再除以分母的 5；√{2} 是 10 沒有根號，卻放進根號裡一起除。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
