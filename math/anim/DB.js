/* anim/DB.js — 🎬 DB 平行線：為什麼截成一樣的比（九上 1-2）：DE 平行 BC、AD：DB＝3：2，用面積說明 AE：EC 也是 3：2（18：12）；E 移到 4：1 就不平行，兩塊變成 16 和 6。
   三角形 A、B、C 的位置和顏色（△ADE 橘、△DBE 藍、△DEC 綠）DB、DC、DD 三段一樣。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]];   // A、B、C
  const N = 5, L = 3, BAD = 4, ALL = 50;            // 每邊切 5 份：D 在第 3 份；歪掉的時候 E 在第 4 份；△ABC 面積 50
  const S = {
    id: 'DB', title: '平行線：為什麼截成一樣的比', icon: '🛤️', H: 392,
    key: { tri: TRI, n: N, l: L, bad: BAD, all: ALL, ade: 18, dbe: 12, dec: 12, badDbe: 16, badDec: 6 },
    // p＝第幾步（換說明、換塗色）；sl：DE 往下滑；ms：右邊量了幾份（第 3～6 步收回成？，等理由說完才寫 3、2）；e：E 在 AC 的第幾份；sw：B 滑到 C；hs：畫了幾條一樣長的距離
    v0: { p: 0, sl: 0, ms: 0, e: L, sw: 0, hs: 0 },
    steps: [
      { t: 'DE 平行 BC，把左邊截成 AD：DB＝3：2。右邊的 AE：EC 會是多少？', v: { p: 1, sl: 1 }, ms: 1800 },
      { t: '把 AC 分成 5 小段量一量，看起來也是 3：2。可是看起來像還不夠，要找理由。', v: { p: 2, ms: 5 }, ms: 2200, lin: ['ms'] },
      { t: '連 BE，橘、藍兩塊的底 AD、DB 在同一條線上，尖端都在 E，高一樣。所以面積比＝3：2。', v: { p: 3, ms: 0 }, ms: 1600 },
      { t: '換成連 CD，橘、綠兩塊的尖端都在 D，高也一樣。所以面積比＝AE：EC。', v: { p: 4 }, ms: 1600 },
      { t: '藍色和綠色有同一個底 DE。把 B 沿著 BC 滑到 C，藍色就變成綠色。', v: { p: 5, sw: 1 }, ms: 3400 },
      { t: '平行線的距離處處一樣。同一個底、高也一樣，所以綠色的面積也是 12。', v: { p: 6, hs: 5 }, ms: 2400, lin: ['hs'] },
      { t: '所以 AE：EC＝18：12＝3：2，跟左邊一樣。平行，才能保證兩塊一樣大。', v: { p: 7, ms: 5 }, ms: 1600 },
      { t: '小心，不平行就不能用！E 移到 4：1，DE 歪了，藍 16、綠 6，不一樣大。', v: { p: 8, e: BAD }, ms: 2400 },
      { t: '倒過來也可以：兩邊截出一樣的比，就能說 DE 平行 BC。要看比，不是看差多少。', v: { p: 9, e: L }, ms: 2400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, X = 528, [A, B, Q] = TRI;
      // 第 a～b 步出現；前一半換掉舊的、後一半才移動
      const hold = (a, b) => Math.min(c1((v.p - a + 1) * 4 - 1), c1(1 - (v.p - b) * 4)), late = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o));
      const box = (y, s, k, size) => h.rect(X - 104, y, 208, 48, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 33, s, size || 26);
      const sl = late(v.sl), D = h.mix(A, B, sl * L / N), e = sl * v.e / N, E = h.mix(A, Q, e), par = c1(1 - Math.abs(v.e - L) * 5);
      const foot = (p, a, b) => h.refl(p, a, b, 0.5), tri = (pts, k, op) => h.poly(pts, { fill: C[k + 'L'], c: C[k], w: 3, op });
      const P = h.mix(B, Q, late(v.sw)), dash = { c: C.pur, w: 3, dash: '7 6' };
      let s = '';

      // 塗色的三角形
      s += tri([A, D, E], 'pri', Math.max(hold(1, 4), hold(7, 7), hold(9, 9)));
      s += tri([D, B, E], 'blue', Math.max(hold(3, 3), hold(8, 8)));
      s += tri([D, E, Q], 'ok', Math.max(hold(4, 4), hold(7, 7), hold(8, 8) * 0.8));
      s += h.g(hold(5, 6), tri([D, P, E], 'blue', 1 - late(v.sw)) + tri([D, P, E], 'ok', late(v.sw)) + h.poly([D, B, E], { c: C.blue, w: 3, dash: '7 6' }));
      // 三角形、DE
      const inn = hold(1, 9);
      s += h.g(inn, h.poly(TRI, { c: C.ink, w: 3 }) + h.seg(D, E, { c: C.pri, w: 6 }));
      s += h.g(inn * par * sl, h.tick(D, E, 1, { arrow: 1, at: 0.3 }) + h.tick(B, Q, 1, { arrow: 1, at: 0.3 }));
      s += h.seg(D, [Q[0], D[1]], { c: C.mute, w: 3, dash: '7 6', op: hold(8, 8) });   // 平行的話 DE 應該在這裡
      // 每邊 5 等份的點
      const spl = Math.max(hold(1, 4), hold(7, 9)), dot = (p, q, i, op) => { const a = h.mix(p, q, i / N); return h.circ(a[0], a[1], 5, { op }); };
      for (let i = 1; i < N; i++) s += dot(A, B, i, spl * late(v.sl)) + dot(A, Q, i, spl * c1(v.ms - i + 1));
      // 高、距離
      const F1 = foot(E, A, B), F2 = foot(D, A, Q);
      s += h.g(hold(3, 3), h.seg(E, F1, dash) + h.right(F1, E, B, { c: C.pur }) + T(236, 166, '高', 24, { fill: C.pur }));
      s += h.g(hold(4, 4), h.seg(D, F2, dash) + h.right(F2, D, Q, { c: C.pur }) + T(158, 132, '高', 24, { fill: C.pur }));
      const drop = (x, op) => h.line(x, D[1], x, B[1], Object.assign({ op }, dash));
      s += h.g(hold(5, 6), h.line(B[0], D[1], Q[0], D[1], { c: C.mute, w: 3, dash: '7 6' }));
      s += h.g(hold(5, 5), drop(P[0]) + h.right([P[0], D[1]], [P[0], B[1]], [P[0] < 200 ? 200 : 100, D[1]], { c: C.pur }));
      [30, 120, 210, 330, 420].forEach((x, i) => { s += drop(x, hold(6, 6) * c1(v.hs - i)); });
      // 面積
      const num = (x, y, n, k, op) => T(x, y, n, 30, { fill: C[k], op });
      s += num(200, 206, 18, 'pri', Math.max(hold(3, 4), hold(7, 7))) + num(122, 264, 12, 'blue', hold(3, 3));
      s += num(278, 276, '？', 'ok', hold(4, 4)) + num(276, 276, 12, 'ok', hold(6, 7));
      // 兩邊的比
      const lab = (p, q, a, b, d, t, op) => { const m = h.mix(p, q, (a + b) / 2); return T(m[0] + d[0], m[1] + d[1] + 10, t, 28, { op }); };
      const lo = [-20, -10], ro = [21, -18], on = spl * late(v.sl), r = v.e / N;
      s += lab(A, B, 0, L / N, lo, L, on) + lab(A, B, L / N, 1, lo, N - L, on);
      const k3 = on * c1(v.ms - 4) * par, k4 = on * c1((v.e - BAD) * 5 + 1);
      s += lab(A, Q, 0, r, ro, L, k3) + lab(A, Q, r, 1, ro, N - L, k3) + lab(A, Q, 0, r, ro, BAD, k4) + lab(A, Q, r, 1, ro, N - BAD, k4);
      s += lab(A, Q, 0, r, ro, '？', on * c1(1 - v.ms * 4)) + lab(A, Q, r, 1, ro, '？', on * c1(1 - v.ms * 4));
      // 頂點名
      s += h.g(inn, h.pt(A, 'A') + h.pt(B, 'B', { dy: 26 }) + h.pt(Q, 'C', { dy: 26 }) + h.g(late(sl), h.pt(D, 'D', { dx: -18, dy: -17, c: C.pri }) + h.pt(E, 'E', { dx: 20, dy: -17, c: C.pri })));

      // 右邊的說明
      s += h.g(hold(1, 1), T(X, 70, 'DE 平行 BC', 28) + T(X, 124, 'AD：DB＝3：2', 28) + box(156, 'AE：EC＝？', 'pri', 28));
      s += h.g(hold(2, 2), T(X, 70, '看起來', 28) + box(92, 'AE：EC＝3：2', 'pri', 26) + T(X, 192, '為什麼？', 30));
      s += h.g(hold(3, 3), T(X, 58, '△ADE：△DBE', 26) + T(X, 98, '＝AD：DB', 28) + box(120, '18：12＝3：2', 'pri', 28) + T(X, 330, '假設', 24) + T(X, 362, '△ADE＝18', 24));
      s += h.g(hold(4, 4), T(X, 58, '△ADE：△DEC', 26) + T(X, 98, '＝AE：EC', 28) + box(120, '18：？', 'pri', 28));
      s += h.g(hold(5, 5), T(X, 70, '底都是 DE', 28) + T(X, 116, 'B 滑到 C', 28) + T(X, 162, '離 DE 一樣遠', 28, { fill: C.pur }));
      s += h.g(hold(6, 6), T(X, 58, '同底、等高', 28, { fill: C.pur }) + box(80, '△DBE＝12', 'blue') + T(X, 160, '一樣大', 24) + box(174, '△DEC＝12', 'ok'));
      s += h.g(hold(7, 7), T(X, 58, 'AE：EC', 28) + T(X, 100, '＝18：12', 28) + box(122, '＝3：2', 'pri', 30) + T(X, 212, 'AD：DB＝3：2', 26));
      s += h.g(hold(8, 8), T(X, 52, '✗ 沒有平行', 28, { fill: C.no }) + box(74, '△DBE＝16', 'blue') + box(130, '△DEC＝6', 'ok') + T(X, 218, '不一樣大', 26, { fill: C.no }));
      s += h.g(hold(9, 9), T(X, 58, '左 3：2', 28) + T(X, 98, '右 3：2', 28) + T(X, 142, '比一樣，所以', 26) + box(160, 'DE 平行 BC', 'ok', 28));
      return s;
    },
    prac: [
      { q: '△ABC 中，D 在 AB 上、E 在 AC 上，DE 平行 BC。AD＝8、DB＝6、AE＝12，EC＝？', calc: { f: 'split', ad: 8, db: 6, ae: 12 }, opts: ['10', '9', '16'], ans: 1,
        why: 'AD：DB＝8：6＝4：3，所以 12：EC＝4：3，EC＝9。選 10 是用差的：左邊少 2，右邊也少 2，可是比要用乘除。選 16 是上下配反了，算成 12×8÷6。' },
      { q: '△ABC 中，D 在 AB 上、E 在 AC 上。AD＝4、DB＝6、AE＝6、EC＝8，DE 平行 BC 嗎？', calc: { f: 'par', ad: 4, db: 6, ae: 6, ec: 8 }, opts: ['平行，因為兩邊都差 2', '平行，因為 D、E 都在邊上', '不平行，因為兩邊的比不一樣'], ans: 2,
        why: '左邊 4：6＝2：3，右邊 6：8＝3：4，比不一樣，所以不平行。「都差 2」是用差來看，要用比。「都在邊上」也不夠，E 可以在 AC 上隨便移動，大部分都是歪的。' },
      { q: '三條平行線被兩條直線穿過。左邊截出上段 5、下段 3，右邊上段是 10，右邊下段是多少？', calc: { f: 'three', a: 5, b: 3, c: 10 }, fields: [{ t: 'num' }], ans: [6],
        why: '平行線截出的比一樣，5：3＝10：6，所以是 6。填 8 是用了差：5 比 3 多 2，就寫 10−2＝8，可是 5：3 和 10：8 不一樣。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DB = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
