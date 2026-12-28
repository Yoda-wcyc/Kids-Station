/* anim/AU.js — 🎬 AU 質數（七上 2-1）：方塊排長方形：6 個排得出 1×6、2×3，7 個只能排一排 → 質數；1 不是；51＝3×17 是陷阱；53 只要試 2、3、5、7。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：從頭到尾同一張紫色桌面，橘色＝原來那一排、藍色＝重排的、綠色＝質數、紅色＝不行。 */
(function (G) {
  'use strict';
  const TRY = [2, 3, 5, 7], ODD = [51, 3, 17], BIG = 53;
  const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];   // 1～30 的質數（測試用排長方形重算）
  const S = {
    id: 'AU', title: '質數：只能排成一排的數', icon: '🔲', H: 340, look: 2,
    key: { primes: PR, odd: ODD, big: BIG, tries: TRY },
    // sc＝第幾個場景：1 六個、2 七個和一個、3 一到三十、4 五十一、5 五十三
    v0: { sc: 0, in: 0, r: 0, tr: 0, pr: 0, one: 0, sw: 0, n51: 0, m51: 0, q: 0, e8: 0 },
    steps: [
      { t: '6 個方塊排成一排，是 1×6。還有別的排法嗎？', v: { sc: 1, in: 1 }, ms: 1500, lin: ['in'] },
      { t: '有，排成 2 列，每列 3 個，剛好是長方形。所以 6 也可以寫成 2×3。', v: { r: 1 }, ms: 2800, lin: ['r'] },
      { t: '換 7 個。排 2 列少 1 個，排 3 列少 2 個，排 4、5、6 列也都排不滿。', v: { sc: 2, tr: 1 }, ms: 4800, lin: ['tr'] },
      { t: '7 只能排成一排。這種數叫質數，意思是因數只有 1 和自己，剛好 2 個。', v: { pr: 1 }, ms: 2600, lin: ['pr'] },
      { t: '那 1 呢？1 個方塊也是一排，可是它的因數只有 1 這 1 個，所以 1 不是質數。', v: { one: 1 }, ms: 2400, lin: ['one'] },
      { t: '1 到 30 一個一個排排看。1 不算，只能排成一排的有 10 個，2 是裡面唯一的偶數。', v: { sc: 3, sw: 30 }, ms: 4800, lin: ['sw'] },
      { t: '小心，51 是奇數，看起來很像質數。可是奇數不一定是質數，要排排看。', v: { sc: 4, n51: 1 }, ms: 2400, lin: ['n51'] },
      { t: '排成 3 列，每列剛好 17 個。51＝3×17，所以 51 不是質數。', v: { m51: 1 }, ms: 3000, lin: ['m51'] },
      { t: '換 53，排 2、3、5、7 列都會剩下幾個。4 列、6 列不用試，因為 2 列就不行了。', v: { sc: 5, q: 4 }, ms: 5600, lin: ['q'] },
      { t: '長和寬都是 8 以上的話，至少要 8×8＝64 個，53 個不夠。所以試到 7 就好，53 是質數。', v: { e8: 1 }, ms: 3000, lin: ['e8'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.06);
      const sc = Math.ceil(v.sc - 1e-4);   // 一按就換場，不讓兩幕疊在一起
      const say = (x, y, p, s, z, fill) => h.pop(x, y, p, h.text(0, 0, s, { size: z, fill }));
      const tag = (x, y, w, ht, p, s, z, k) => h.pop(x, y, p, h.rect(-w / 2, -ht / 2, w, ht, { fill: C[k], c: C.ink, w: 4, rx: 14 }) + h.text(0, z * 0.36, s, { size: z, fill: h.T.on }));
      // 一塊方塊：左上角、邊長、顏色；p 0→1 從中心彈出來
      const box = ([x, y], s, k, p) => { const z = p == null ? 1 : h.back(p), m = s < 15 ? 1 : 2; return z > 0.02 ? h.rect(x + s / 2 - (s / 2 - m / 2) * z, y + s / 2 - (s / 2 - m / 2) * z, (s - m) * z, (s - m) * z, { fill: C[k], c: C.ink, w: s < 15 ? 1.5 : 3, rx: s < 15 ? 1 : 5 }) : ''; };
      const hole = (x, y, s, op) => h.rect(x + 3, y + 3, s - 6, s - 6, { fill: C.noL, c: C.no, w: 3.5, dash: '8 6', rx: 5, op });
      let s = h.band(-60, C.purL);

      if (sc === 1) {   // 一排 6 個縮到上面，複製一份搬成 2×3
        const t = ez(v.r, 0, 0.16), u = h.lerp(84, 56, t), x0 = h.lerp(68, 60, t), y0 = h.lerp(84, 26, t);
        for (let i = 0; i < 6; i++) s += box([x0 + i * u, y0], u, 'pri', at(v.in, i * 0.1, i * 0.1 + 0.2));
        for (let i = 0; i < 6; i++) { const a = 0.16 + i * 0.09, e = ez(v.r, a, a + 0.18), c = i % 3; if (v.r > a) s += box(h.mix([60 + i * 56, 26], [60 + c * 76, 108 + (i - c) / 3 * 76], e), h.lerp(56, 76, e), 'blue'); }
        s += h.g(out(v.r), say(320, 246, at(v.in, 0.75, 1), '1×6', 60, C.pri)) + say(500, 74, at(v.r, 0.12, 0.2), '1×6', 60, C.pri);
        s += say(500, 205, at(v.r, 0.78, 0.88), '2×3', 60, C.blue) + say(320, 318, at(v.r, 0.88, 1), '6＝1×6＝2×3', 44);
      }

      if (sc === 2) {   // 7 個：試 2 列、3 列；長和寬就是因數；再看 1 個
        const t = ez(v.pr, 0.06, 0.28), u = h.lerp(50, 70, t), x0 = h.lerp(145, 95, t), y0 = h.lerp(14, 28, t), keep = out(v.pr), k = v.pr > 0.55 ? 'ok' : 'pri';
        for (let i = 0; i < 7; i++) s += box([x0 + i * u, y0], u, k, i < 6 ? 1 : at(v.tr, 0.01, 0.07));
        [[80, 88, 2, 4, 0.03], [380, 88, 3, 3, 0.46]].forEach(([x, y, m, n, a]) => { let g = '';
          for (let i = 0; i < 7; i++) { const b = a + i * 0.03; if (v.tr > b) g += box(h.mix([145 + i * 50, 14], [x + i % n * 50, y + Math.floor(i / n) * 50], ez(v.tr, b, b + 0.09)), 50, 'blue'); }
          for (let i = 7; i < m * n; i++) g += hole(x + i % n * 50, y + Math.floor(i / n) * 50, 50, at(v.tr, a + 0.28, a + 0.31));
          s += h.g(keep, g + say(x + n * 25, y + m * 50 + 40, at(v.tr, a + 0.29, a + 0.35), `${m} 列：少 ${m * n - 7} 個`, 34, C.no)); });
        s += h.g(keep, say(320, 328, at(v.tr, 0.9, 1), '4、5、6 列也排不滿', 36));
        // 長方形的高是 1、寬是 7
        const br = at(v.pr, 0.3, 0.36), o = out(v.one);
        s += say(66, 78, at(v.pr, 0.28, 0.4), '1', 46) + h.span(95, 585, 112, '', { down: 1, op: br }) + h.g(o, say(340, 156, at(v.pr, 0.36, 0.48), '7', 46)) + say(340, 156, at(v.one, 0.04, 0.14), '7 是質數', 42, C.ok);
        s += h.g(o, say(320, 218, at(v.pr, 0.56, 0.7), '因數：1、7，剛好 2 個', 40) + tag(320, 282, 210, 84, at(v.pr, 0.8, 1), '質數', 56, 'ok'));
        if (v.one > 0.06) s += box([95, h.lerp(28, 200, ez(v.one, 0.06, 0.34))], 70, v.one > 0.75 ? 'no' : 'pri');
        s += say(66, 251, at(v.one, 0.36, 0.46), '1', 46) + say(130, 316, at(v.one, 0.44, 0.54), '1', 46) + say(410, 244, at(v.one, 0.55, 0.68), '因數只有 1 個', 42) + tag(410, 296, 290, 66, at(v.one, 0.78, 0.96), '1 不是質數', 42, 'no');
      }

      if (sc === 3) {   // 一個一個看過去，是質數的亮起來
        const k = 30 * at(v.sw / 30, 0.03, 0.76), two = at(v.sw / 30, 0.88, 1); let cnt = 0;
        for (let n = 1; n <= 30; n++) {
          const x = 59 + (n - 1) % 10 * 58, y = 45 + Math.floor((n - 1) / 10) * 58, on = k >= n - 0.001, p = PR.includes(n), w = 54 + (on && p ? 12 * Math.sin(Math.PI * at(k, n, n + 1)) : 0); if (on && p) cnt++;
          s += h.rect(x - w / 2, y - w / 2, w, w, { fill: !on ? C.paper : p ? C.ok : n === 1 ? C.noL : C.purL, c: !on || p ? C.ink : C.mute, w: 3, rx: 8 }) + h.text(x, y + 12, n, { size: 34, fill: !on ? C.ink : p ? h.T.on : n === 1 ? C.no : C.mute });
        }
        s += h.rect(87, 15, 60, 60, { c: C.pri, w: 7 * two, rx: 10, op: two }) + h.text(320, 258, `質數有 ${cnt} 個`, { size: 50, fill: C.ok }) + say(320, 314, two, '2 是唯一的偶數', 40, C.pri);
      }

      if (sc === 4) {   // 51 個：一長排 → 一次搬一列，搬成 3 列
        const [N, R, W] = ODD, n = Math.round(N * at(v.n51, 0, 0.5)), t = v.m51;
        for (let i = 0; i < n; i++) { const c = i % W, r = (i - c) / W, e = ez(t, 0.08 + r * 0.2, 0.3 + r * 0.2); s += box(h.mix([14 + i * 12, 240], [66 + c * 33, 66 + r * 33], e), h.lerp(12, 33, e), e > 0.98 ? 'blue' : 'pri'); }
        s += h.g(out(t), say(170, 156, at(v.n51, 0, 0.1), '51', 120) + say(440, 96, at(v.n51, 0.3, 0.42), '是奇數', 50) + say(440, 164, at(v.n51, 0.62, 0.76), '就是質數？', 50, C.no) + say(320, 312, at(v.n51, 0.84, 1), '不一定，排排看', 42));
        s += say(38, 131, at(t, 0.7, 0.78), R, 46, C.blue) + h.span(66, 627, 52, '', { c: C.blue, op: at(t, 0.7, 0.74) }) + say(346, 40, at(t, 0.72, 0.8), W, 42, C.blue);
        s += say(320, 238, at(t, 0.8, 0.9), `${N}＝${R}×${W}`, 62) + tag(320, 292, 250, 68, at(t, 0.9, 1), '不是質數', 46, 'no');
      }

      if (sc === 5) {   // 53 個：依序排 2、3、5、7 列，剩下的變紅；最後放進 8×8
        const U = [22, 32, 34, 25], WD = TRY.map(r => Math.floor(BIG / r)), q = v.q, j = Math.min(3, Math.floor(q)), f = q - j;
        const pos = (k, i) => { const R = TRY[k], w = WD[k], u = U[k], x = 320 - (w * u + u + 10) / 2, y = 102 - R * u / 2; return i < R * w ? [x + Math.floor(i / R) * u, y + i % R * u] : [x + w * u + 10, y + (i - R * w) * u]; };
        const big = i => [20 + Math.floor(i / 8) * 38, 18 + i % 8 * 38];   // 8×8，一行一行往右放
        for (let i = BIG; i < 64; i++) s += hole(...big(i), 38, at(v.e8, 0.34, 0.42));
        // 換排法＝舊的收掉，新的從左到右一行一行排出來（不讓 53 塊互相穿過）
        let old = ''; for (let i = 0; i < BIG; i++) { const c = Math.floor(i / TRY[j]) / (WD[j] + 1), m = Math.floor(i / 8) / 7; old += box(pos(j, i), U[j], i >= TRY[j] * WD[j] ? 'no' : 'pri', at(f, c * 0.17 - 0.03, c * 0.17 + 0.05)); if (v.e8 > 0.05) s += box(big(i), 38, 'pri', at(v.e8, 0.05 + m * 0.2, 0.11 + m * 0.2)); }
        s += h.g(1 - at(v.e8, 0, 0.05), old);
        let g = ''; TRY.forEach((r, k) => { g += h.pop(92 + k * 152, 246, at(q - k, 0.2, 0.3), h.rect(-70, -44, 140, 88, { fill: C.paper, c: C.no, w: 4, rx: 12 }) + h.text(0, -8, `${r} 列`, { size: 34 }) + h.text(0, 32, `剩 ${BIG - r * WD[k]} 個`, { size: 34, fill: C.no })); });
        s += h.g(out(v.e8), g + (q < 3.32 ? h.text(320, 328, '53 個', { size: 38 }) : say(320, 328, at(q, 3.32, 3.44), '53 個，都有剩', 38)));
        s += say(486, 74, at(v.e8, 0.5, 0.6), '8×8＝64', 58) + say(486, 132, at(v.e8, 0.6, 0.7), '53 個不夠', 42, C.no) + say(486, 200, at(v.e8, 0.74, 0.84), '試到 7 就好', 42) + tag(486, 272, 270, 84, at(v.e8, 0.88, 1), '53 是質數', 48, 'ok');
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
