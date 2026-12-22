/* anim/DD.js — 🎬 DD 相似：對應邊別配錯（九上 1-3）：角一樣、邊的比也一樣才相似；三角形兩個角一樣就夠。AB＝6、AC＝8、BC＝10，AD＝4、AE＝3、∠ADE＝∠C → 翻面後 D 對 C、E 對 B，DE＝5。
   B、C 的位置和顏色跟 DB、DC 一樣（△ADE 橘）；第 4 步就是 DC 的圖。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]], OFF = 326, K = 0.4;   // 第 4 步：A、B、C 同 DB、DC
  const AB = 6, AC = 8, BC = 10, AD = 4, AE = 3, U = 39;               // 第 5 步起：1 單位 39 格，∠A 是直角（6、8、10）
  const FX = AB * AB / BC, B0 = TRI[1], C0 = TRI[2], A0 = [B0[0] + FX * U, B0[1] - AB * AC / BC * U];
  const SQ = 4, LONG = 6, V = 34;                                       // 第 2、3 步：正方形邊長 4、長方形 4×6
  const S = {
    id: 'DD', title: '相似：對應邊別配錯', icon: '🔎', H: 392,
    key: { tri: TRI, tri2: [A0, B0, C0], u: U, ab: AB, ac: AC, bc: BC, ad: AD, ae: AE, de: 5, sq: SQ, long: LONG, v: V, off: OFF, k: K },
    // p＝第幾步；z：小的放大疊上去；a：正方形移去比；sh：正方形推成菱形；mv：小三角形塞進角裡；hl：描邊；f：翻面；gr：放大 2 倍
    v0: { p: 0, z: 0, a: 0, sh: 0, mv: 0, hl: 0, f: 0, gr: 0 },
    steps: [
      { t: '放大或縮小以後能完全疊起來，就叫相似。角要都一樣，每一邊也要放大同樣的倍數。', v: { p: 1, z: 1 }, ms: 2800 },
      { t: '正方形和長方形，角都是 90 度。可是一邊 4 還是 4，另一邊 4 變成 6，所以不相似。', v: { p: 2, a: 1 }, ms: 2600 },
      { t: '正方形推歪變成菱形，每邊都還是 4，角卻變了，也不相似。角和邊，兩個條件都要。', v: { p: 3, sh: 1 }, ms: 2800 },
      { t: '三角形比較省事。有兩個角一樣，把小的塞進大的角裡，第三邊就會平行，邊的比也就一樣。', v: { p: 4, mv: 1 }, ms: 2800 },
      { t: '看這張圖：∠A 共用，∠ADE＝∠C。兩個角一樣，所以小的和大的相似，DE 多長？', v: { p: 5 }, ms: 1600 },
      { t: 'AD 和 AB 在同一邊，就配成 4：6 嗎？另一邊卻是 3：8，兩個比不一樣，配錯了。', v: { p: 6, hl: 1 }, ms: 2400 },
      { t: '把小三角形翻面，再放回 ∠A。一樣的角疊在同一個方向：D 對 C，E 對 B。', v: { p: 7, f: 1 }, ms: 3400 },
      { t: '對好再比：AD：AC＝4：8，AE：AB＝3：6，都是 1：2。所以 DE＝10÷2＝5。', v: { p: 8, gr: 1 }, ms: 3000 },
      { t: '翻回來檢查：∠A 是直角，3^{2}＋4^{2}＝5^{2}，沒錯。先寫好誰對誰，再列比例。', v: { p: 9, gr: 0, f: 0 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, X = 528, late = x => c1(x * 2 - 1);
      const hold = (a, b) => Math.min(c1((v.p - a + 1) * 4 - 1), c1(1 - (v.p - b) * 4));
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o));
      const F = (y, s, size, o) => h.math(X, y, s, Object.assign({ size: size || 28 }, o));
      const box = (y, s, k, size) => h.rect(X - 100, y, 200, 48, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + 33, s, size || 26);
      const OR = { fill: C.priL, c: C.pri, w: 3 }, BL = { fill: C.blueL, c: C.blue, w: 3 };
      let s = '';

      // 1 放大 2 倍，完全疊起來
      if (hold(1, 1) > 0.01) {
        const q = [[0, 0], [96, -14], [112, 62], [22, 84]], pos = (o, k) => q.map(p => [o[0] + p[0] * k, o[1] + p[1] * k]), a = [70, 120], b = [330, 80], z = late(v.z), big = pos(b, 2);
        const cor = P => P.map((p, i) => h.ang(p, P[(i + 3) % 4], P[(i + 1) % 4], '', { r: 22, c: C.pur, w: 2.5 })).join('');
        const go = pos(h.mix(a, b, z), 1 + z);
        s += h.g(hold(1, 1), h.poly(big, BL) + h.poly(pos(a, 1), { c: C.pri, w: 3, dash: '7 6' }) + h.poly(go, Object.assign({}, OR, { fill: 'none', w: 6 })) + cor(big) + cor(pos(a, 1)) +
          T(126, 262, '小的', 26, { fill: C.pri }) + T(442, 300, '放大 2 倍，剛好疊上', 26, { fill: C.blue }) + T(320, 356, '角都一樣，每一邊都 ×2', 30));
      }
      // 2 正方形、長方形
      const w = SQ * V, y0 = 70;
      if (hold(2, 2) > 0.01) {
        const x = h.lerp(70, 340, late(v.a)), cor = (x1, wd) => h.right([x1, y0], [x1 + 9, y0], [x1, y0 + 9]) + h.right([x1 + wd, y0], [x1, y0], [x1 + wd, y0 + 9]) + h.right([x1, y0 + w], [x1 + 9, y0 + w], [x1, y0]) + h.right([x1 + wd, y0 + w], [x1, y0 + w], [x1 + wd, y0]);
        s += h.g(hold(2, 2), h.rect(340, y0, LONG * V, w, BL) + h.rect(70, y0, w, w, { c: C.pri, w: 3, dash: '7 6' }) + h.rect(x, y0, w, w, OR) + cor(70, w) +
          h.g(late(late(v.a)), h.rect(340 + w, y0, (LONG - SQ) * V, w, { fill: C.noL, c: C.no, w: 3, dash: '7 6' }) + T(340 + w + V, y0 + w / 2 + 9, '多 2', 26, { fill: C.no })) +
          T(70 + w / 2, y0 + w + 30, SQ, 28) + T(50, y0 + w / 2 + 10, SQ, 28) + T(340 + LONG * V / 2, y0 + w + 30, LONG, 28) + T(320, y0 + w / 2 + 10, SQ, 28) +
          T(320, 300, '角都是 90 度', 28) + T(320, 350, '✗ 4：4 和 4：6，比不一樣', 30, { fill: C.no }) + cor(340, LONG * V));
      }
      // 3 正方形推成菱形
      if (hold(3, 3) > 0.01) {
        const g = (90 - 30 * late(v.sh)) * Math.PI / 180, o = [340, y0 + w], top = [o[0] + w * Math.cos(g), o[1] - w * Math.sin(g)], r = [o[0] + w, o[1]], tr = [top[0] + w, top[1]], sq = [[70, y0], [70 + w, y0], [70 + w, y0 + w], [70, y0 + w]];
        s += h.g(hold(3, 3), h.poly([[340, y0], [340 + w, y0], r, o], { c: C.mute, w: 2.5, dash: '7 6' }) + h.poly(sq, OR) + h.poly([o, top, tr, r], BL) + h.right(sq[3], sq[0], sq[2]) + T(118, y0 + w - 24, '90°', 24) + h.ang(o, r, top, Math.round(g * 180 / Math.PI) + '°', { r: 34, lr: 64, c: C.no }) +
          [0, 1, 2, 3].map(i => h.tick(sq[i], sq[(i + 1) % 4], 1) + h.tick([o, top, tr, r][i], [top, tr, r, o][i], 1)).join('') + T(70 + w / 2, y0 + w + 34, SQ, 28) + T(340 + w / 2, y0 + w + 34, SQ, 28) +
          T(320, 300, '每一邊都是 4', 28) + T(320, 350, '✗ 角不一樣', 30, { fill: C.no }));
      }
      // 4 兩個角一樣：塞進 ∠A，第三邊平行（DC 的圖）
      if (hold(4, 4) > 0.01) {
        const [A, B, Q] = TRI, t = late(v.mv), m = p => [p[0] + OFF * (1 - t), p[1]], a = m(A), d = m(h.mix(A, B, K)), e = m(h.mix(A, Q, K)), done = c1(t * 6 - 5);
        s += h.g(hold(4, 4), h.poly(TRI, BL) + h.poly([a, d, e], OR) + h.ang(A, B, Q, '', { c: C.ok, fill: C.okL, r: 30 }) + h.ang(a, d, e, '', { c: C.ok, fill: C.okL, r: 30 }) + h.ang(B, A, Q, '', { c: C.pur, fill: C.purL, n: 2 }) + h.ang(d, a, e, '', { c: C.pur, fill: C.purL, n: 2 }) +
          h.g(done, h.tick(d, e, 1, { arrow: 1, at: 0.6 }) + h.tick(B, Q, 1, { arrow: 1, at: 0.6 })) + h.pt(B, 'B', { dy: 26 }) + h.pt(Q, 'C', { dy: 26 }) + h.pt(A, 'A') + h.pt(d, 'D', { dx: -24, dy: 0, c: C.pri }) + h.pt(e, 'E', { dx: 24, dy: 0, c: C.pri }) +
          h.g(done, T(X, 66, '兩個角一樣', 28) + T(X, 110, 'DE 平行 BC', 28) + box(134, '邊的比一樣', 'pri', 28) + T(X, 224, '所以相似', 28)));
      }
      // 5～9 AB＝6、AC＝8、BC＝10
      const on = hold(5, 9);
      if (on > 0.01) {
        const mid = h.mix, eAB = mid(A0, B0, 1 / AB), eAC = mid(A0, C0, 1 / AC), bis = mid(eAB, eAC, 0.5);   // ∠A 的平分線：翻面的軸
        const D1 = mid(A0, B0, AD / AB), E1 = mid(A0, C0, AE / AC), f = late(v.f), flip = p => h.refl(p, A0, bis, f), D = flip(D1), E = flip(E1), clear = c1(Math.abs(f * 2 - 1) * 5 - 4);   // clear：翻到一半時字先收起來
        let g = h.poly([A0, B0, C0], BL) + h.poly([A0, D, E], OR);
        // 一樣大的角：D 和 C（紫）、E 和 B（綠）
        const pu = { c: C.pur, fill: C.purL, n: 2, r: 36 }, gr = { c: C.ok, fill: C.okL, r: 30 }, two = Math.max(hold(7, 8), 0);
        g += h.ang(C0, A0, B0, '', Object.assign({}, pu, { r: 46 })) + h.g(clear, h.ang(D, A0, E, '', pu)) + h.g(two, h.ang(B0, A0, C0, '', gr) + h.g(clear, h.ang(E, A0, D, '', gr)));
        g += h.right(A0, B0, C0);
        // 外面的尺：AB、AC 整條
        const dim = (p, q, n, t, c, op) => { const a = [p[0] + n[0] * 20, p[1] + n[1] * 20], b = [q[0] + n[0] * 20, q[1] + n[1] * 20], e = z => h.line(z[0] - n[0] * 7, z[1] - n[1] * 7, z[0] + n[0] * 7, z[1] + n[1] * 7, { c, w: 2.5 }), k = mid(p, q, 0.5); return h.g(op, h.seg(a, b, { c, w: 2.5 }) + e(a) + e(b) + T(k[0] + n[0] * 40, k[1] + n[1] * 40 + 10, t, 28, { fill: c })); };
        g += dim(A0, B0, [-0.8, -0.6], AB, C.ink) + dim(A0, C0, [0.6, -0.8], AC, C.ink) + T(225, 374, BC, 28);
        // 錯配：同一邊的兩段一起描
        const hl = late(v.hl), hw = hold(6, 6);
        g += h.g(hw, h.seg(A0, mid(A0, D1, c1(hl * 2)), { c: C.no, w: 9 }) + h.seg(A0, mid(A0, E1, c1(hl * 2 - 1)), { c: C.pur, w: 9 }));
        // 放大 2 倍，蓋住大三角形
        const z = 1 + late(v.gr), out = p => mid(A0, p, z);
        g += h.poly([A0, out(D), out(E)], { c: C.pri, w: 7, op: hold(8, 8) });
        // 邊長和名字跟著翻
        const inS = (p, q, n0, n1, t) => { const k = mid(p, q, 0.5), n = mid(n0, n1, f); return T(k[0] + n[0] * 24, k[1] + n[1] * 24 + 10, t, 28, { fill: C.pri }); }, r = [0.8, 0.6], l = [-0.6, 0.8];
        g += h.g(clear, inS(A0, D, r, l, AD) + inS(A0, E, l, r, AE));
        const k = mid(D, E, 0.5), dt = (t, op) => T(k[0] + 6, k[1] + 36, t, 28, { fill: C.pri, op });
        g += dt('？', hold(5, 6)) + h.g(clear, dt(5, hold(8, 9)));
        const off = (a, b) => mid(a, b, f), od = off([20, 24], [-4, 28]), oe = off([6, 28], [10, 28]);
        g += h.pt(B0, 'B', { dy: 26 }) + h.pt(C0, 'C', { dy: 26 }) + h.pt(A0, 'A', { dy: -38 }) + h.pt(D, '', { c: C.pri }) + h.pt(E, '', { c: C.pri }) + h.g(clear, h.pt(D, 'D', { dx: od[0], dy: od[1], c: C.pri }) + h.pt(E, 'E', { dx: oe[0], dy: oe[1], c: C.pri }));
        s += h.g(on, g);
        s += h.g(hold(5, 5), T(X, 58, '∠A 共用', 28) + T(X, 102, '∠ADE＝∠C', 28, { fill: C.pur }) + box(124, '相似', 'pri', 28) + T(X, 214, 'DE＝？', 30));
        s += h.g(hw, T(X, 58, '左 4：6＝2：3', 28, { fill: C.no }) + T(X, 104, '右 3：8', 28, { fill: C.pur }) + box(130, '✗ 比不一樣', 'no', 28) + T(X, 220, '配錯了', 28));
        s += h.g(hold(7, 7), T(X, 62, '翻面', 28) + T(X, 112, '∠D 對 ∠C', 28, { fill: C.pur }) + T(X, 156, '∠E 對 ∠B', 28, { fill: C.ok }) + T(X, 200, '∠A 對 ∠A', 28));
        s += h.g(hold(8, 8), T(X, 52, '4：8＝1：2', 28) + T(X, 92, '3：6＝1：2', 28) + T(X, 140, 'DE：10＝1：2', 28) + box(160, 'DE＝5', 'pri', 30));
        s += h.g(hold(9, 9), F(60, '3^{2}＋4^{2}＝25', 28) + F(104, '5^{2}＝25 ✓', 28, { fill: C.ok }) + T(X, 156, '先寫好', 26) + box(172, 'D 對 C、E 對 B', 'pri', 26));
      }
      return s;
    },
    prac: [
      { q: '哪一組圖形一定相似？', calc: { f: 'always' }, opts: ['兩個菱形', '兩個長方形', '兩個正三角形', '兩個等腰三角形'], ans: 2,
        why: '正三角形的角都是 60 度，三邊又一樣長，大小不同也一定相似。兩個菱形，角可能不一樣；兩個長方形，長和寬的比可能不一樣；兩個等腰三角形，頂角可能不一樣。' },
      { q: '△ABC 和 △EDF 中，∠A＝∠E、∠B＝∠D。AB＝6、BC＝9、CA＝12、ED＝16，DF＝？', calc: { f: 'pair', ab: 6, bc: 9, ca: 12, ed: 16 }, opts: ['24', '32', '19'], ans: 0,
        why: 'A 對 E、B 對 D、C 對 F，所以 ED 對 AB，DF 對 BC。16÷6＝[[8/3]]，DF＝9×[[8/3]]＝24。選 32 是把 DF 配到 CA，12×[[8/3]]＝32。選 19 是用加的：6 到 16 多 10，9＋10＝19。' },
      { q: '一個三角形的三邊是 4、6、8。下面哪個三角形和它相似？', calc: { f: 'sides', s: [4, 6, 8] }, opts: ['三邊 6、8、10', '三邊 6、9、12', '三邊 8、10、12'], ans: 1,
        why: '4、6、8 每邊都乘 1.5，就是 6、9、12，倍數一樣才相似。6、8、10 是每邊加 2，8、10、12 是每邊加 4，加一樣多，倍數就不一樣了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
