/* anim/DD.js — 🎬 DD 相似：對應邊別配錯（九上 1-3）：角一樣、邊的比也一樣才相似；三角形兩個角一樣就夠。AB＝6、AC＝8、BC＝10，AD＝4、AE＝3、∠ADE＝∠C → 翻面後 D 對 C、E 對 B，DE＝5。
   B、C 的位置和顏色跟 DB、DC 一樣（△ADE 橘）；第 4 步就是 DC 的圖。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：形狀真的疊上去比；小三角形翻面放回去，再放大 2 倍蓋住大的。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]], OFF = 326, K = 0.4;   // 第 4 步：A、B、C 同 DB、DC
  const AB = 6, AC = 8, BC = 10, AD = 4, AE = 3, U = 39;               // 第 5 步起：1 單位 39 格，∠A 是直角（6、8、10）
  const FX = AB * AB / BC, B0 = TRI[1], C0 = TRI[2], A0 = [B0[0] + FX * U, B0[1] - AB * AC / BC * U];
  const SQ = 4, LONG = 6, V = 34;                                       // 第 2、3 步：正方形邊長 4、長方形 4×6
  const S = {
    id: 'DD', title: '相似：對應邊別配錯', icon: '🔎', H: 384, look: 2,
    key: { tri: TRI, tri2: [A0, B0, C0], u: U, ab: AB, ac: AC, bc: BC, ad: AD, ae: AE, de: 5, sq: SQ, long: LONG, v: V, off: OFF, k: K },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '放大或縮小以後能完全疊起來，就叫相似。角要都一樣，每一邊也要放大同樣的倍數。', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '正方形和長方形，角都是 90 度。可是一邊 4 還是 4，另一邊 4 變成 6，所以不相似。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: '正方形推歪變成菱形，每邊都還是 4，角卻變了，也不相似。角和邊，兩個條件都要。', v: { p: 3 }, ms: 3200, lin: ['p'] },
      { t: '三角形比較省事。有兩個角一樣，把小的塞進大的角裡，第三邊就會平行，邊的比也就一樣。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '看這張圖：∠A 共用，∠ADE＝∠C。兩個角一樣，所以小的和大的相似，DE 多長？', v: { p: 5 }, ms: 3000, lin: ['p'] },
      { t: 'AD 和 AB 在同一邊，就配成 4：6 嗎？另一邊卻是 3：8，兩個比不一樣，配錯了。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '把小三角形翻面，再放回 ∠A。一樣的角疊在同一個方向：D 對 C，E 對 B。', v: { p: 7 }, ms: 4200, lin: ['p'] },
      { t: '對好再比：AD：AC＝4：8，AE：AB＝3：6，都是 1：2。所以 DE＝10÷2＝5。', v: { p: 8 }, ms: 4200, lin: ['p'] },
      { t: '翻回來檢查：∠A 是直角，3^{2}＋4^{2}＝5^{2}，沒錯。先寫好誰對誰，再列比例。', v: { p: 9 }, ms: 3800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c, halo: 1 }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (x, y, a, s, z, c) => pop(x, y, at(t, a, a + 0.1), s, z, c);
      const OR = { fill: C.priL, c: C.pri, w: 5 }, BL = { fill: C.blueL, c: C.blue, w: 5 }, GH = { c: C.mute, w: 4, dash: '10 8' };   // 小的橘、大的藍、原來的位置虛線
      const nm = (p, x, dx, dy, c, k = 1) => h.circ(p[0], p[1], 8, { fill: c, op: k }) + (k > 0.5 ? pop(p[0] + dx, p[1] + dy, 1, x, 34, c) : '');
      let s = h.band(0, C.purL);
      if (N === 1) {   // 小的滑過去、放大 2 倍，剛好疊上
        const q = [[0, 0], [115, -17], [134, 74], [26, 101]], pos = (o, k) => q.map(p => [o[0] + p[0] * k, o[1] + p[1] * k]), a = [40, 130], b = [318, 66], m = E(t, 0.12, 0.42), z = E(t, 0.46, 0.76), big = pos(b, 2), go = pos(h.mix(a, b, m), 1 + z);
        const cor = P => P.map((p, i) => h.ang(p, P[(i + 3) % 4], P[(i + 1) % 4], '', { r: 24, c: C.pur, w: 4 })).join('');
        s += h.poly(big, BL) + h.poly(pos(a, 1), GH) + h.poly(go, Object.assign({}, OR, { fill: 'none', w: 9 })) + cor(big) + cor(go) + pop(107, 278, 1, '小的', 38, C.pri) + pop(476, 190, 1, '大的', 38, C.blue) + say(180, 348, 0.78, '角都一樣', 42, C.pur) + say(456, 348, 0.86, '每邊都 ×2', 42);
      }
      const w = SQ * V, zoom = (x, y, k, g) => h.g(1, g, `translate(${x} ${y}) scale(${k})`);
      if (N === 2) {   // 正方形蓋到長方形上：一邊剛好，另一邊少一截
        const Y = 20, x = h.lerp(20, 250, E(t, 0.04, 0.42)), K = 1.3, X = a => 14 + a * K, y = b => 10 + b * K, cor = (x1, wd) => [[x1, Y, 1, 1], [x1 + wd, Y, -1, 1], [x1, Y + w, 1, -1], [x1 + wd, Y + w, -1, -1]].map(([a, b, i, j]) => h.right([a, b], [a + 9 * i, b], [a, b + 9 * j], { s: 14 })).join('');
        s += zoom(14, 10, K, h.rect(250, Y, LONG * V, w, BL) + h.rect(20, Y, w, w, GH) + h.rect(x, Y, w, w, OR) + h.rect(250 + w, Y, (LONG - SQ) * V, w, { fill: C.noL, c: C.no, w: 5, dash: '10 8', op: at(t, 0.44, 0.52) }) + cor(x, w) + cor(250, LONG * V));
        s += pop(X(20 + w / 2), y(Y + w) + 28, 1, SQ, 40, C.pri) + pop(X(220), y(Y + w / 2), 1, SQ, 40, C.blue) + pop(X(250 + LONG * V / 2), y(Y + w) + 28, 1, LONG, 40, C.blue);
        s += say(140, 330, 0.06, '角都 90 度', 40, C.pur) + say(452, 298, 0.56, '4→4，4→6', 42) + say(452, 350, 0.76, '不相似', 44, C.no);
      }
      if (N === 3) {   // 正方形推歪
        const K = 1.3, g = (90 - 30 * E(t, 0.1, 0.56)) * Math.PI / 180, Y = 20 + w, o = [230, Y], up = [o[0] + w * Math.cos(g), o[1] - w * Math.sin(g)], r = [o[0] + w, Y], tr = [up[0] + w, up[1]], sq = [[20, 20], [20 + w, 20], [20 + w, Y], [20, Y]], rh = [o, up, tr, r], X = a => 14 + a * K, y = b => 10 + b * K;
        s += zoom(14, 10, K, h.poly([[230, 20], [230 + w, 20], r, o], GH) + h.poly(sq, OR) + h.poly(rh, BL) + h.right(sq[3], sq[0], sq[2], { s: 20, c: C.pur, w: 4 }) + h.ang(o, r, up, '', { r: 32, c: C.no, w: 5 }) + [0, 1, 2, 3].map(i => h.tick(sq[i], sq[(i + 1) % 4], 1) + h.tick(rh[i], rh[(i + 1) % 4], 1)).join(''));
        s += pop(X(20) + 62, y(Y) - 46, 1, '90°', 36, C.pur) + pop(X(230) + 82, y(Y) - 32, 1, Math.round(g * 180 / Math.PI) + '°', 36, C.no) + pop(X(20 + w / 2), y(Y) + 28, 1, SQ, 40, C.pri) + pop(X(230 + w / 2), y(Y) + 28, 1, SQ, 40, C.blue);
        s += say(170, 316, 0.58, '每邊都是 4', 40) + say(462, 316, 0.72, '角變了，不相似', 42, C.no);
      }
      if (N === 4) {   // 小的塞進 ∠A，第三邊就平行（DC 的圖）
        const [A, B, Q] = TRI, off = OFF * (1 - E(t, 0.24, 0.6)), mv = p => [p[0] + off, p[1]], a = mv(A), d = mv(h.mix(A, B, K)), e = mv(h.mix(A, Q, K)), done = at(t, 0.62, 0.7), G = { c: C.ok, fill: C.okL, r: 42, w: 5, op: at(t, -0.06, 0.06) }, P = { c: C.pur, fill: C.purL, r: 42, n: 2, w: 5, op: at(t, 0.08, 0.16) };
        s += h.poly(TRI, BL) + h.ang(A, B, Q, '', G) + h.ang(B, A, Q, '', P) + h.poly([a, d, e], OR) + h.ang(a, d, e, '', G) + h.ang(d, a, e, '', P) + h.g(done, h.seg(d, e, { w: 9 }) + h.seg(B, Q, { w: 9 }) + h.tick(d, e, 1, { arrow: 1, at: 0.6, s: 14 }) + h.tick(B, Q, 1, { arrow: 1, at: 0.6, s: 14 }));
        s += nm(B, 'B', 0, 28) + nm(Q, 'C', 0, 28) + nm(A, 'A', 0, -26) + (off > 40 ? nm(a, 'A', 0, -26, C.pri) : '') + nm(d, 'D', -26, -10, C.pri) + nm(e, 'E', 28, -10, C.pri);
        s += say(510, 250, 0.02, '兩個角一樣', 40, C.pur) + say(450, 50, 0.66, '第三邊平行', 42) + say(474, 110, 0.84, '小、大相似', 44, C.ok);
      }
      if (N > 4) {   // AB＝6、AC＝8、BC＝10；整張圖放大 1.3 倍，字另外寫，不跟著放大
        const K = 1.3, Z = p => [p[0] * K + 13, p[1] * K - 122], bis = h.mix(h.mix(A0, B0, 1 / AB), h.mix(A0, C0, 1 / AC), 0.5);   // bis：∠A 的平分線＝翻面的軸
        const f = N === 7 ? E(t, 0.08, 0.5) : N === 8 ? 1 : N === 9 ? 1 - E(t, 0.02, 0.36) : 0, flip = p => h.refl(p, A0, bis, f), D1 = h.mix(A0, B0, AD / AB), E1 = h.mix(A0, C0, AE / AC), D = flip(D1), F = flip(E1), still = f === 0 || f === 1;   // F 是圖上的 E；翻到一半時字先收起來
        const pu = { c: C.pur, fill: C.purL, n: 2, r: 40, w: 4 }, gr = { c: C.ok, fill: C.okL, r: 32, w: 4 }, two = N === 7 ? at(t, 0.54, 0.62) : N === 8 ? 1 : 0;
        let g = h.poly([A0, B0, C0], BL) + (N === 7 ? h.poly([A0, D1, E1], GH) : '') + h.poly([A0, D, F], OR) + (N === 7 ? h.seg(A0, h.mix(A0, bis, 26), { c: C.ink, w: 3, dash: '8 7', op: 1 - at(t, 0.52, 0.58) }) : '');
        const s5 = N === 5 ? at(t, 0.22, 0.32) : 1;
        g += h.g(s5, h.ang(C0, A0, B0, '', Object.assign({}, pu, { r: 52 })) + h.ang(D, A0, F, '', pu)) + h.g(two, h.ang(B0, A0, C0, '', gr) + h.ang(F, A0, D, '', gr));
        g += h.right(A0, B0, C0, { s: 18, w: N === 9 ? 6 : 3 });
        if (N === 5) g += h.ang(A0, B0, C0, '', { r: 32, c: C.ok, w: 7, op: at(t, 0, 0.06) });
        if (N === 6) {   // 同一邊的硬配：左邊 4 對 6，右邊 3 對 8
          const m = (p, q, a) => h.mix(p, q, E(t, a, a + 0.14)), pair = (p, q, a, c) => t < a ? '' : h.seg(A0, m(A0, q, a + 0.12), { c, w: 5 }) + h.seg(A0, m(A0, p, a), { c, w: 11 });
          g += pair(D1, B0, 0.02, C.no) + pair(E1, C0, 0.4, C.ink);
        }
        const z = 1 + E(t, 0.36, 0.66), out = p => h.mix(A0, p, z);
        if (N === 8) g += h.poly([A0, out(D), out(F)], { c: C.pri, w: 9 });
        s += h.g(1, g, `translate(13 -122) scale(${K})`);
        // 大三角形的三邊寫外面，小三角形的寫裡面
        const m2 = (p, q, a) => Z(h.mix(p, q, a)), ab = m2(A0, B0, 0.3), ac = m2(A0, C0, 0.75), bc = m2(B0, C0, 0.5), n0 = N === 5 ? [0.04, 0.09, 0.14].map(a => at(t, a - 0.04, a + 0.06)) : [1, 1, 1];
        s += pop(ab[0] - 30, ab[1] - 22, n0[0], AB, 42) + pop(ac[0] + 22, ac[1] - 32, n0[1], AC, 42) + pop(bc[0], bc[1] + 30, n0[2], BC, 42);
        if (still) {
          const a4 = m2(A0, D, 0.5), a3 = m2(A0, F, 0.5), r = [20, 17], l = [-16, 26], [u4, u3] = f ? [l, r] : [r, l], de = m2(D, F, 0.5), k = N === 7 ? at(t, 0.52, 0.62) : N === 9 ? at(t, 0.38, 0.48) : 1;
          s += pop(a4[0] + u4[0], a4[1] + u4[1], k, AD, 38, C.pri) + pop(a3[0] + u3[0], a3[1] + u3[1], k, AE, 38, C.pri);
          s += N < 8 ? pop(de[0] + 8, de[1] + 30, N === 5 ? at(t, 0.76, 0.86) : k, '？', 38, C.pri) : pop(de[0] + 8, de[1] + 30, N === 8 ? at(t, 0.86, 0.96) : k, 5, 42, C.pri);
        }
        const zA = Z(A0), zD = Z(D), zE = Z(F);
        s += nm(zA, 'A', 0, -28) + nm(Z(B0), 'B', -4, 30) + nm(Z(C0), 'C', 4, 30) + nm(zD, still ? 'D' : '', f ? 32 : -26, f ? -6 : -16, C.pri) + nm(zE, still ? 'E' : '', f ? -26 : 22, f ? -16 : -22, C.pri);
        if (N === 5) s += say(510, 34, 0.04, '∠A 共用', 40, C.ok) + say(510, 86, 0.28, '∠ADE＝∠C', 40, C.pur) + say(510, 138, 0.52, '小、大相似', 40);
        if (N === 6) s += say(380, 40, 0.24, '4：6', 46, C.no) + say(560, 40, 0.62, '3：8', 46) + say(470, 40, 0.72, '≠', 46) + say(514, 104, 0.82, '配錯了', 46, C.no);
        if (N === 7) s += say(450, 40, 0, '翻面', 44) + say(400, 96, 0.64, 'D 對 C', 42, C.pur) + say(564, 96, 0.78, 'E 對 B', 42, C.ok);
        if (N === 8) s += say(506, 34, 0.02, '4：8＝1：2', 40) + say(506, 84, 0.18, '3：6＝1：2', 40) + say(506, 134, 0.72, '10÷2＝5', 42, C.pri);
        if (N === 9) s += say(450, 40, 0.5, '3^{2}＋4^{2}＝5^{2}', 44, C.ok) + say(490, 100, 0.76, 'D 對 C、E 對 B', 40);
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
