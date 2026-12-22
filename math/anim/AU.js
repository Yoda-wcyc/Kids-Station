/* anim/AU.js — 🎬 AU 質數（七上 2-1）：方塊排長方形：6 個排得出 1×6、2×3，7 個只能排一排 → 質數；1 不是；51＝3×17 是陷阱；53 只要試 2、3、5、7。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const TRY = [2, 3, 5, 7], ODD = [51, 3, 17], BIG = 53;
  const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];   // 1～30 的質數（測試用排長方形重算）
  const S = {
    id: 'AU', title: '質數：只能排成一排的數', icon: '🔲', H: 400,
    key: { primes: PR, odd: ODD, big: BIG, tries: TRY },
    // sc＝第幾個場景：1 六個、2 七個和一個、3 一到三十、4 五十一、5 五十三
    v0: { sc: 0, r: 0, tr: 0, pr: 0, one: 0, sw: 0, n51: 0, m51: 0, q: 0, e8: 0 },
    steps: [
      { t: '6 個方塊排成一排，是 1×6。還有別的排法嗎？', v: { sc: 1 } },
      { t: '有，排成 2 列，每列 3 個，剛好是長方形。所以 6 也可以寫成 2×3。', v: { r: 1 }, ms: 1800 },
      { t: '換 7 個。排 2 列少 1 個，排 3 列少 2 個，排 4、5、6 列也都排不滿。', v: { sc: 2, tr: 1 }, ms: 3200 },
      { t: '7 只能排成一排。這種數叫質數，意思是因數只有 1 和自己，剛好 2 個。', v: { pr: 1 }, ms: 1400 },
      { t: '那 1 呢？1 個方塊也是一排，可是它的因數只有 1 這 1 個，所以 1 不是質數。', v: { one: 1 }, ms: 1600 },
      { t: '1 到 30 一個一個排排看。1 不算，只能排成一排的有 10 個，2 是裡面唯一的偶數。', v: { sc: 3, sw: 30 }, ms: 4200 },
      { t: '小心，51 是奇數，看起來很像質數。可是奇數不一定是質數，要排排看。', v: { sc: 4, n51: 1 }, ms: 2200 },
      { t: '排成 3 列，每列剛好 17 個。51＝3×17，所以 51 不是質數。', v: { m51: 1 }, ms: 1800 },
      { t: '換 53，排 2、3、5、7 列都會剩下幾個。4 列、6 列不用試，因為 2 列就不行了。', v: { sc: 5, q: 4 }, ms: 7000, lin: ['q'] },
      { t: '長和寬都是 8 以上的話，至少要 8×8＝64 個，53 個不夠。所以試到 7 就好，53 是質數。', v: { e8: 1 }, ms: 1800 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sm = x => { x = c1(x); return x * x * (3 - 2 * x); }, late = x => c1(x * 5 - 4), off = x => c1(1 - x * 5);
      const on = n => c1((v.sc - n + 1) * 6 - 1) * c1(1 - (v.sc - n) * 6), go = x => c1((x - 0.3) / 0.7);   // 前一幕先消失，新的才出現、才開始動
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 28 }, o));
      const box = (p, s, k) => h.rect(p[0] + 1, p[1] + 1, s - 2, s - 2, { fill: C[(k || 'pri') + 'L'], c: C[k || 'pri'], w: s < 15 ? 1.5 : 2.5, rx: s < 15 ? 1 : 4 });
      const hole = (x, y, s, op) => h.rect(x + 3, y + 3, s - 6, s - 6, { fill: C.noL, c: C.no, w: 2.5, dash: '6 5', rx: 4, op });
      let s = '';

      if (on(1)) {   // 上面留著 1×6，複製一份搬成 2×3
        const u = 54, x0 = 320 - 3 * u, x1 = 320 - 1.5 * u; let g = '';
        for (let i = 0; i < 6; i++) g += box([x0 + i * u, 56], u);
        if (v.r > 0.01) for (let i = 0; i < 6; i++) { const t = sm((v.r - i * 0.06) / 0.65), c = i % 3, r = (i - c) / 3; g += box(h.mix([x0 + i * u, 56], [x1 + c * u, 176 + r * u], t), u, 'blue'); }
        s += h.g(on(1), g + T(540, 92, '1×6', 30, { fill: C.pri }) + T(470, 240, '2×3', 30, { fill: C.blue, op: late(v.r) }) + T(320, 350, '6＝1×6', 32, { op: off(v.r) }) + T(320, 350, '6＝1×6＝2×3', 32, { op: late(v.r) }));
      }

      if (on(2)) {   // 7 個：試 2 列、3 列；質數的意思；1 個
        const u = 48, x0 = 320 - 3.5 * u, y0 = h.lerp(28, 70, sm(v.pr)), t = go(v.tr), keep = off(v.pr); let g = '';
        const P = [[64, 150, 2, 4, 0], [400, 138, 3, 3, 0.5]];
        if (keep > 0.01) P.forEach(([x, y, m, n, t0]) => { let a = ''; const k = c1((t - t0) / 0.45); if (k <= 0) return;
          for (let i = 0; i < 7; i++) a += box(h.mix([x0 + i * u, y0], [x + (i % n) * u, y + Math.floor(i / n) * u], sm(k * 1.3 - i * 0.05)), u, 'blue');
          for (let i = 7; i < m * n; i++) a += hole(x + (i % n) * u, y + Math.floor(i / n) * u, u, late(k));
          g += h.g(keep, a + T(x + n * u / 2, 330, `${m} 列：少 ${m * n - 7} 個`, 28, { fill: C.no, op: late(k) })); });
        for (let i = 0; i < 7; i++) g += box([x0 + i * u, y0], u, v.pr > 0.5 ? 'ok' : 'pri');
        g += T(540, y0 + 34, '1×7', 28, { fill: v.pr > 0.5 ? C.ok : C.pri });
        const o = late(v.pr);
        g += h.g(o, T(320, 170, '7 的因數：1、7　有 2 個', 28) + h.g(off(v.one), h.rect(110, 220, 420, 110, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 264, '質數', 32) + T(320, 308, '因數只有 1 和自己', 28)));
        if (v.one > 0.01) g += box([x0, h.lerp(y0, 226, sm(go(v.one)))], u, v.one > 0.6 ? 'no' : 'ok');
        g += h.g(late(v.one), T(320, 316, '1 的因數：1　只有 1 個', 28) + T(320, 364, '1 不是質數', 30, { fill: C.no }) + T(246, 260, '1×1', 28, { fill: C.no }));
        s += h.g(on(2), g);
      }

      if (on(3)) {   // 一個一個看過去，是質數的亮起來
        const k = 30 * go(v.sw / 30), hit = PR.filter(p => p <= k + 0.001);
        s += h.g(on(3), h.grid(30, 40, 10, 3, 58, { size: 26, text: (c, r) => r * 10 + c + 1, fill: (c, r) => { const n = r * 10 + c + 1; return n > k + 0.001 ? C.paper : PR.includes(n) ? C.okL : n === 1 ? C.noL : C.paper; } })
          + hit.map(p => h.rect(32 + (p - 1) % 10 * 58, 42 + Math.floor((p - 1) / 10) * 58, 54, 54, { c: C.ok, w: 5, rx: 6 })).join('')
          + T(320, 278, hit.join('、'), 28, { fill: C.ok }) + h.rect(170, 312, 300, 58, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 351, `質數有 ${hit.length} 個`, 30));
      }

      if (on(4)) {   // 51 個：一排 → 3 列
        const [N, R, W] = ODD, n = Math.round(N * go(v.n51)), t = v.m51, u = h.lerp(11, 32, sm(t * 1.4 - 0.2)); let g = '';
        for (let i = 0; i < n; i++) { const c = i % W, r = (i - c) / W; g += box(h.mix([320 - N * 5.5 + i * 11, 150], [320 - W * 16 + c * 32, 110 + r * 32], sm(t * 1.4 - 0.2 - r * 0.1)), u, t > 0.6 ? 'blue' : 'pri'); }
        s += h.g(on(4), g + h.g(off(t), T(320, 110, `${n} 個排成一排`, 30) + h.g(late(v.n51), h.rect(90, 236, 460, 100, { fill: C.noL, c: C.no, rx: 12 }) + T(320, 276, '✗ 51 是奇數，就是質數', 30, { fill: C.no }) + T(320, 316, '奇數也可能排成長方形', 28)))
          + h.g(late(t), T(320, 80, `${R} 列，每列 ${W} 個`, 30, { fill: C.blue }) + h.rect(130, 246, 380, 100, { fill: C.blueL, c: C.blue, rx: 12 }) + T(320, 288, `${N}＝${R}×${W}`, 32) + T(320, 328, '不是質數', 28)));
      }

      if (on(5)) {   // 53 個：依序排 2、3、5、7 列，剩下的變紅；最後放進 8×8
        const u = 21, W = TRY.map(r => Math.floor(BIG / r)), q = v.q, j = Math.min(3, Math.floor(q)), t = sm((q - j - 0.3) / 0.45), e = sm(go(v.e8));
        const at = (k, i) => { if (k < 0) return [320 - BIG * 5.5 + i * 11, 100]; const R = TRY[k], w = W[k], x = 320 - (w * u + u + 10) / 2, c = Math.floor(i / R); return i < R * w ? [x + c * u, 30 + (i % R) * u] : [x + w * u + 10, 30 + (i - R * w) * u]; };
        const now = q >= 4 ? 3 : t > 0.5 ? j : j - 1, z = q >= 4 ? u : j ? u : h.lerp(11, u, t); let g = '';
        if (v.e8 > 0.01) for (let i = BIG; i < 64; i++) g += hole(46 + i % 8 * 32, 40 + Math.floor(i / 8) * 32, 32, late(v.e8));
        for (let i = 0; i < BIG; i++) { let p = q >= 4 ? at(3, i) : h.mix(at(j - 1, i), at(j, i), t); p = h.mix(p, [46 + i % 8 * 32, 40 + Math.floor(i / 8) * 32], e); g += box(p, h.lerp(z, 32, e), now >= 0 && i >= TRY[now] * W[now] && v.e8 < 0.5 ? 'no' : 'pri'); }
        g += h.g(off(v.e8), TRY.map((r, k) => h.g(c1((q - k - 0.75) * 5), h.rect(20 + k * 152, 216, 144, 92, { fill: C.noL, c: C.no, rx: 10 }) + T(92 + k * 152, 252, `排 ${r} 列`, 26) + T(92 + k * 152, 291, `剩 ${BIG - r * W[k]} 個`, 28, { fill: C.no }))).join('') + T(320, 362, '53 個，都排不成長方形', 28, { op: c1(q * 4 - 15) }));
        g += h.g(late(v.e8), T(465, 90, '8×8＝64 格', 30) + T(465, 134, '53 個放不滿', 28, { fill: C.no }) + T(465, 200, '試 2、3、5、7', 28) + T(465, 240, '就夠了', 28) + h.rect(150, 324, 340, 58, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 363, '53 是質數', 32));
        s += h.g(on(5), g);
      }
      return s;
    },
    prac: [
      { q: '51、53、57，哪一個是質數？', calc: { f: 'prime', of: [51, 53, 57] }, opts: ['51', '53', '57'], ans: 1,
        why: '53 用 2、3、5、7 排都會剩，8×8＝64 又超過 53，所以是質數。51＝3×17、57＝3×19，都是奇數，可是排得成 3 列。' },
      { q: '下面哪一個是質數？', calc: { f: 'prime', of: [1, 39, 49, 2] }, opts: ['1', '39', '49', '2'], ans: 3,
        why: '2 的因數只有 1 和 2，剛好 2 個，是質數，也是唯一的偶數質數。1 只有 1 個因數，不是質數；39＝3×13；49＝7×7，是奇數，但不是質數。' },
      { q: '30 到 50 之間，一共有幾個質數？', calc: { f: 'count', from: 30, to: 50 }, fields: [{ suf: '個', t: 'num' }], ans: [5],
        why: '有 31、37、41、43、47，一共 5 個。寫 10 是把奇數全部算進去；寫 6 多半是忘了試 7，把 49＝7×7 也當成質數。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AU = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
