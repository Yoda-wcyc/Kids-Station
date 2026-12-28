/* anim/DB.js — 🎬 DB 平行線：為什麼截成一樣的比（九上 1-2）：DE 平行 BC、AD：DB＝3：2，用面積說明 AE：EC 也是 3：2（18：12）；E 移到 4：1 就不平行，兩塊變成 16 和 6。
   三角形 A、B、C 的位置和顏色（△ADE 橘、△DBE 藍、△DEC 綠）DB、DC、DD 三段一樣。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一個三角形從頭演到尾：尺量、兩塊同高、B 沿平行線滑到 C、E 走歪再走回來。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const TRI = [[170, 50], [30, 340], [420, 340]];   // A、B、C
  const N5 = 5, L = 3, BAD = 4, ALL = 50;            // 每邊切 5 份：D 在第 3 份；歪掉的時候 E 在第 4 份；△ABC 面積 50
  const S = {
    id: 'DB', title: '平行線：為什麼截成一樣的比', icon: '🛤️', H: 388, look: 2,
    key: { tri: TRI, n: N5, l: L, bad: BAD, all: ALL, ade: 18, dbe: 12, dec: 12, badDbe: 16, badDec: 6 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: 'DE 平行 BC，把左邊截成 AD：DB＝3：2。右邊的 AE：EC 會是多少？', v: { p: 1 }, ms: 2400, lin: ['p'] },
      { t: '把 AC 分成 5 小段量一量，看起來也是 3：2。可是看起來像還不夠，要找理由。', v: { p: 2 }, ms: 3600, lin: ['p'] },
      { t: '連 BE，橘、藍兩塊的底 AD、DB 在同一條線上，尖端都在 E，高一樣。所以面積比＝3：2。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '換成連 CD，橘、綠兩塊的尖端都在 D，高也一樣。所以面積比＝AE：EC。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '藍色和綠色有同一個底 DE。把 B 沿著 BC 滑到 C，藍色就變成綠色。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '平行線的距離處處一樣。同一個底、高也一樣，所以綠色的面積也是 12。', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '所以 AE：EC＝18：12＝3：2，跟左邊一樣。平行，才能保證兩塊一樣大。', v: { p: 7 }, ms: 3000, lin: ['p'] },
      { t: '小心，不平行就不能用！E 移到 4：1，DE 歪了，藍 16、綠 6，不一樣大。', v: { p: 8 }, ms: 3600, lin: ['p'] },
      { t: '倒過來也可以：兩邊截出一樣的比，就能說 DE 平行 BC。要看比，不是看差多少。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, at = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = at(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1, [A, B, Q] = TRI;   // 第 N 步演到 t（0～1）；Q 是圖上的 C
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c, halo: 1 }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (x, y, a, s, z, c) => pop(x, y, at(t, a, a + 0.1), s, z, c);
      const tri = (P, k, op) => h.poly(P, { fill: C[k + 'L'], c: C[k], w: 4, op }), dash = { c: C.pur, w: 5, dash: '10 8' }, big = (p, q, k, o) => h.seg(p, q, Object.assign({ c: C[k], w: 11 }, o));
      const sl = N === 1 ? E(t, 0, 0.4) : 1, D = h.mix(A, B, sl * L / N5), eAt = N === 8 ? h.lerp(L, BAD, E(t, 0, 0.3)) : N === 9 ? h.lerp(BAD, L, E(t, 0, 0.34)) : L, E1 = h.mix(A, Q, sl * eAt / N5);
      const foot = (p, a, b) => h.refl(p, a, b, 0.5), par = N === 1 ? at(t, 0.42, 0.5) : N === 8 ? 0 : N === 9 ? at(t, 0.62, 0.7) : N < 3 || N === 5 ? 1 : 0;
      let s = h.band(0, C.purL) + h.poly(TRI, { fill: C.paper });

      // 塗色：△ADE 橘、△DBE 藍、△DEC 綠
      const ade = tri([A, D, E1], 'pri'), dbe = tri([D, B, E1], 'blue'), dec = tri([D, E1, Q], 'ok');
      if (N < 3) s += ade;
      if (N === 3) s += ade + h.g(E(t, 0, 0.12), dbe);
      if (N === 4) s += ade + h.g(at(t, 0, 0.05), dec);
      if (N === 5 || N === 6) {   // B 沿著 BC 滑到 C：底 DE 不動、高也不變；到了才變綠色
        const P = h.mix(B, Q, N === 5 ? E(t, 0.18, 0.78) : 1), ok = N === 6 || t > 0.8;
        s += tri([D, P, E1], ok ? 'ok' : 'blue') + h.poly([D, B, E1], { c: C.blue, w: 4, dash: '10 8' }) + h.line(B[0], D[1], Q[0], D[1], { c: C.mute, w: 4, dash: '10 8' });
        if (N === 5) s += h.line(P[0], D[1], P[0], P[1], dash) + h.circ(P[0], P[1], 11, { fill: ok ? C.ok : C.blue, c: C.ink, w: 3 });
        else s += [30, 120, 210, 330, 420].map((x, i) => { const k = E(t, i * 0.09, i * 0.09 + 0.12); return k ? h.line(x, D[1], x, h.lerp(D[1], B[1], k), dash) + (k === 1 ? h.right([x, B[1]], [x, D[1]], [x + (x > 400 ? -40 : 40), B[1]], { c: C.pur, s: 14, w: 4 }) : '') : ''; }).join('');
      }
      if (N === 7) s += ade + dec;
      if (N === 8) s += dbe + h.g(0.8, dec) + h.seg(D, h.mix(A, Q, L / N5), { c: C.mute, w: 4, dash: '10 8' });   // 虛線＝平行的話 DE 應該在這裡
      if (N === 9) s += ade;
      s += h.poly(TRI, { c: C.ink, w: 5 }) + h.seg(D, E1, N === 5 || N === 6 ? { c: C.pri, w: 12 } : { c: C.ink, w: 8 });

      if (N === 8) [[[D, B, E1], 'blue', [425, 150], 30, 0.42], [[D, E1, Q], 'ok', [434, 264], D[0], 0.6]].forEach(([P, k, o, x0, a]) => {   // 兩塊疊在一起會看錯：各複製一份，一樣縮成 0.56 倍，完整擺到右邊比
        const m = E(t, a, a + 0.14); if (m) s += tri(P.map(p => h.mix(p, [o[0] + (p[0] - x0) * 0.56, o[1] + (p[1] - D[1]) * 0.56], m)), k);
      });

      // 兩邊的底：左邊橘、藍，右邊橘、綠
      const lit = N === 3 ? at(t, 0.14, 0.24) : 1;
      if (N === 3) s += h.g(lit, big(A, D, 'pri') + big(D, B, 'blue')) + h.seg(E1, h.mix(E1, foot(E1, A, B), E(t, 0.3, 0.46)), dash) + (t > 0.46 ? h.right(foot(E1, A, B), E1, B, { c: C.pur, s: 18, w: 4 }) : '');
      if (N === 4) s += h.g(at(t, 0.14, 0.24), big(A, E1, 'pri') + big(E1, Q, 'ok')) + h.seg(D, h.mix(D, foot(D, A, Q), E(t, 0.3, 0.46)), dash) + (t > 0.46 ? h.right(foot(D, A, Q), D, Q, { c: C.pur, s: 18, w: 4 }) : '');
      if (N === 7) s += big(A, h.mix(A, E1, E(t, 0.3, 0.44)), 'pri', { op: at(t, 0.3, 0.32) }) + big(E1, h.mix(E1, Q, E(t, 0.46, 0.58)), 'ok', { op: at(t, 0.46, 0.48) });
      if (N === 9) s += h.g(at(t, 0.36, 0.44), big(A, D, 'pri') + big(D, B, 'blue') + big(A, E1, 'pri') + big(E1, Q, 'ok'));
      // 第 2 步：小尺沿著 AC 一段一段量
      const n2 = N === 2 ? t / 0.13 - 0.2 : 9;
      if (N === 2) for (let i = 0; i < N5; i++) if (n2 > i) s += h.seg(h.mix(A, Q, i / N5), h.mix(A, Q, (i + E(n2 - i, 0, 0.7)) / N5), { c: i < L ? C.pri : C.ok, w: 11 });
      if (N < 3 || N > 6) for (let i = 1; i < N5; i++) s += h.g(sl, h.circ(...h.mix(A, B, i / N5), 6)) + (n2 >= i && N > 1 ? h.circ(...h.mix(A, Q, i / N5), 6) : '');
      s += h.g(par, [[D, E1], [B, Q]].map(([p, q]) => h.tick(p, q, 1, { arrow: 1, at: 0.3, s: 14 })).join(''));

      // 邊上的份數；右邊要等理由說完（第 7 步）才寫 3、2
      const side = (p, q, a, b, d, x, k, c) => { const m = h.mix(p, q, (a + b) / 2); return pop(m[0] + d[0], m[1] + d[1], k, x, 38, c); }, lo = [-28, -10], ro = [28, -20], slip = at(eAt, L, BAD), f = L / N5, e = eAt / N5;
      const right = (x, y, k, k2 = k) => side(A, Q, 0, e, ro, x, k, C.pri) + side(A, Q, e, 1, slip > 0.5 ? [44, -4] : ro, y, k2, C.ok);
      if (N < 5 || N > 6) s += side(A, B, 0, f, lo, L, N === 1 ? at(t, 0.44, 0.54) : 1, C.pri) + side(A, B, f, 1, lo, N5 - L, N === 1 ? at(t, 0.5, 0.6) : 1, C.blue);
      if (N === 1) s += right('？', '？', at(t, 0.76, 0.86));
      if (N === 2) s += right(L, N5 - L, at(t, 0.42, 0.5), at(t, 0.66, 0.74));
      if (N === 3 || N === 4) s += right('？', '？', 1);
      if (N === 7) s += t < 0.72 ? right('？', '？', 1) : right(L, N5 - L, at(t, 0.72, 0.82), at(t, 0.76, 0.86));
      if (N === 8) s += right(BAD, N5 - BAD, at(t, 0.32, 0.42), at(t, 0.36, 0.46));
      if (N === 9) s += right(L, N5 - L, at(t, 0.36, 0.46), at(t, 0.4, 0.5));

      // 頂點的名字
      const nm = (p, x, dx, dy, k = 1) => h.circ(p[0], p[1], 8, { op: k }) + (k > 0.5 ? pop(p[0] + dx, p[1] + dy, 1, x, 34) : '');
      s += nm(A, 'A', 0, -26) + nm(B, 'B', 0, 28) + nm(Q, 'C', 0, 28) + nm(D, 'D', -26, N === 5 || N === 6 ? -22 : -12, at(sl, 0.3, 0.6)) + nm(E1, 'E', 28 - 6 * slip, -10 - 18 * slip, at(sl, 0.3, 0.6));

      // 面積、高、右上角的重點（一次最多三行）
      if (N === 1) s += say(450, 50, 0.52, 'AD：DB＝3：2', 40) + say(464, 110, 0.72, 'AE：EC＝？', 44);
      if (N === 2) s += say(450, 50, 0.76, '看起來 3：2', 42) + say(464, 110, 0.86, '為什麼？', 46, C.pur);
      if (N === 3) s += say(168, 194, 0.7, 18, 42, C.pri) + say(116, 272, 0.76, 12, 42, C.blue) + say(376, 50, 0.16, '底 3：2', 40) + say(550, 50, 0.44, '高一樣', 40, C.pur) + say(474, 110, 0.84, '面積比 3：2', 42) + say(538, 296, 0.7, '假設橘＝18', 34, C.pri);
      if (N === 4) s += pop(168, 194, 1, 18, 42, C.pri) + say(276, 262, 0.62, '？', 42, C.ok) + say(450, 50, 0.44, '高也一樣', 40, C.pur) + say(478, 110, 0.76, '18：？＝AE：EC', 38);
      if (N === 5) s += say(450, 50, 0, '底一樣，都是 DE', 38, C.pri) + say(474, 110, 0.12, 'B 滑到 C', 42, C.blue);
      if (N === 6) s += say(450, 50, 0.46, '距離處處一樣', 40, C.pur) + say(474, 110, 0.76, '綠色也是 12', 42, C.ok) + say(270, 262, 0.62, 12, 46, C.ok);
      if (N === 7) s += pop(168, 194, 1, 18, 42, C.pri) + pop(276, 262, 1, 12, 42, C.ok) + say(450, 50, 0.08, '18：12＝3：2', 42) + say(474, 110, 0.84, 'AE：EC＝3：2', 42, C.ok);
      if (N === 8) s += say(562, 230, 0.56, 16, 42, C.blue) + say(540, 336, 0.74, 6, 42, C.ok) + say(450, 50, 0.3, '不平行', 44, C.no) + say(474, 110, 0.84, '16 和 6 不一樣大', 38, C.no);
      if (N === 9) s += say(450, 50, 0.46, '兩邊都是 3：2', 42) + say(480, 110, 0.72, '→ DE 平行 BC', 42, C.ok);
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
