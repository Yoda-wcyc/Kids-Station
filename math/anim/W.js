/* anim/W.js — 🎬 W 為什麼除以分數要乘倒數（六上單元二）：2/3 公尺的鐵條重 4/5 公斤，先÷2 得 1/3 公尺重 2/5 公斤，再×3 得 1 公尺重 6/5 公斤；1 公尺＝3 個一半的鐵條＝原來的 3/2 倍。「1」跟 V 段一樣長。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const X0 = 68, ONE = 504;                   // 1 公尺的長度（V 段的「1」也是這麼長）
  const LEN = [2, 3], KG = [4, 5];            // LEN 公尺重 KG 公斤
  const PART = [KG[0] / LEN[0], KG[1]], ALL = [PART[0] * LEN[1], KG[1]], INV = [LEN[1], LEN[0]];
  const WR = [KG[0] * LEN[0], KG[1] * LEN[1]], CK = [[12, 15], [10, 15]], RAW = [KG[0] * INV[0], KG[1] * INV[1]];
  const S = {
    id: 'W', title: '為什麼除以分數要乘倒數', icon: '🔩', H: 404,
    key: { x0: X0, one: ONE, len: LEN, kg: KG, part: PART, all: ALL, inv: INV, wr: WR, ck: CK, raw: RAW },
    v0: { in: 0, wh: 0, d2: 0, m3: 0, tm: 0, eq: 0, w1: 0, w2: 0, ck: 0 },
    steps: [
      { t: '鐵條長 [[2/3]] 公尺，重 [[4/5]] 公斤。同樣的鐵條，1 公尺重幾公斤？', v: { in: 1 } },
      { t: '先想整數：2 公尺重 8 公斤，1 公尺就是 8÷2＝4 公斤。換成分數，一樣是重量÷長度。', v: { wh: 1 } },
      { t: '[[2/3]] 公尺是 2 個 [[1/3]] 公尺。先÷2，知道 [[1/3]] 公尺重 [[2/5]] 公斤。', v: { wh: 0, d2: 1 }, ms: 1800 },
      { t: '1 公尺有 3 個 [[1/3]] 公尺，所以再×3，1 公尺重 [[6/5]] 公斤。', v: { m3: 1 }, ms: 1800 },
      { t: '換個看法：÷2 是取鐵條的一半，1 公尺剛好是 3 個一半，也就是原來的 [[3/2]] 倍。', v: { tm: 1 }, ms: 1600 },
      { t: '先÷2 再×3，就是×[[3/2]]。[[2/3]] 倒過來是 [[3/2]]，叫倒數，所以÷[[2/3]] 就是×[[3/2]]。', v: { eq: 1 }, ms: 1400 },
      { t: '小心！沒倒過來就乘，得到 [[8/15]] 公斤，可是 1 公尺比較長，怎麼會比較輕。', v: { in: 0, d2: 0, m3: 0, tm: 0, eq: 0, w1: 1 }, ms: 1400 },
      { t: '也別放反！要算 1 公尺重幾公斤，用重量÷長度；放反了，算的是 1 公斤長幾公尺。', v: { w1: 0, w2: 1 }, ms: 1400 },
      { t: '用上一段的通分檢查：12÷10＝[[6/5]]，跟乘倒數的答案一樣，算對了！', v: { w2: 0, ck: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      // 一行算式：字串照寫，[分子, 分母] 畫成上下排的分數；y＝分數線的高度（同 V 段）
      const wd = (s, z) => [...String(s)].reduce((a, c) => a + (c === ' ' ? 0.35 : /[×÷]/.test(c) ? 0.9 : c < '\x7f' ? 0.58 : 1) * z, 0);
      const row = (x, y, ps, z, k) => {
        const w = ps.map(p => Array.isArray(p) ? Math.max(wd(p[0], z), wd(p[1], z)) + z * 0.4 : wd(p, z)), o = k ? { fill: C[k] } : {};
        let a = x - w.reduce((m, n) => m + n, 0) / 2;
        return ps.map((p, i) => { const c = a + w[i] / 2, r = w[i] / 2 - z * 0.08; a += w[i]; return Array.isArray(p) ? T(c, y - z * 0.25, p[0], z, o) + h.line(c - r, y, c + r, y, { c: k ? h.T[k] : C.ink, w: 2.5 }) + T(c, y + z * 0.95, p[1], z, o) : T(c, y + z * 0.35, p, z, o); }).join('');
      };
      const box = (x, y, w, ht, ps, z, k) => h.rect(x, y, w, ht, { fill: C[k + 'L'], c: C[k], rx: 12 }) + row(x + w / 2, y + ht / 2, ps, z);
      const brace = (x1, x2, y, c, op) => h.path(`M${x1} ${y - 8}V${y}H${x2}V${y - 8}`, { c, w: 2.5, op });
      const u = ONE / LEN[1], px = n => X0 + n * u, third = [1, LEN[1]];
      let s = '', g = '';

      // 鐵條：1 公尺＝3 個 1/3，前 2 個是原來的鐵條
      if (v.in > 0.01) {
        const Y = 56, H = 64, d2 = v.d2, m3 = v.m3, tm = half(v.tm);
        g = h.span(X0, X0 + ONE, 44, '1 公尺', { size: 24 }) + h.rect(X0, Y, ONE, H, { c: C.mute, dash: '7 6' });
        g += h.rect(X0, Y, 2 * u, H, { fill: C.blueL, c: C.blue, w: 3 }) + h.line(px(1), Y, px(1), Y + H * c1(d2 * 2), { c: C.blue, w: 3, op: d2 });
        const x3 = h.lerp(px(1), px(2), m3);   // 第 3 個 1/3：從第 2 格複製一塊推過去
        g += h.rect(x3, Y, u, H, { fill: C.priL, c: C.pri, w: 3, op: m3 });
        g += h.g(off(d2), row(px(1), Y + H / 2, [LEN, ' 公尺'], 26));
        [0, 1, 2].forEach(i => { const o = (i < 2 ? half(d2) : half(m3)); g += h.g(o * off(v.tm), row(px(i + 0.5), Y + H / 2, [third, ' 公尺'], 25)) + T(px(i + 0.5), Y + 41, '一半', 28, { op: o * tm }) + h.g(o * off(v.tm), row(px(i + 0.5), 154, [PART, ' 公斤'], 25)); });
        g += h.g(off(d2), brace(X0, px(2), 136, C.blue) + row(px(1), 170, [KG, ' 公斤'], 26));
        g += h.g(half(m3) * off(v.tm), brace(X0, X0 + ONE, 194, C.ink) + row(320, 228, ['1 公尺重 ', ALL, ' 公斤'], 28));
        g += h.g(tm, brace(X0, px(2), 136, C.blue) + T(px(1), 166, '原來的鐵條（2 個一半）', 25, { fill: C.blue }) + brace(X0, X0 + ONE, 194, C.ink) + row(320, 228, ['3 個一半 ＝ 原來的 ', INV, ' 倍'], 28));
        g += h.g(off(v.wh) * off(d2), T(320, 268, '1 公尺重幾公斤？', 34));
        // 整數的例子
        g += h.g(half(v.wh), h.rect(40, 218, 560, 172, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 254, '2 公尺重 8 公斤 → 8÷2＝4（公斤）', 26) + T(320, 296, '重量÷長度＝1 公尺的重量', 26) + row(320, 348, ['所以是 ', KG, '÷', LEN], 28));
        // 流程：4/5 →÷2→ 2/5 →×3→ 6/5
        const fl = (x, p, k, op) => h.g(op, box(x - 72, 300, 144, 72, [p, ' 公斤'], 26, k)), ar = (x, t, op) => h.g(op, h.path(`M${x - 30} 336H${x + 30}M${x + 18} 326L${x + 30} 336L${x + 18} 346`, { c: C.ink, w: 3 }) + T(x, 320, t, 28));
        g += h.g(off(v.eq), fl(100, KG, 'blue', half(d2)) + ar(210, '÷2', half(d2)) + fl(320, PART, 'blue', half(d2)) + ar(430, '×3', half(m3)) + fl(540, ALL, 'pri', half(m3)));
        g += h.g(half(v.eq), h.rect(40, 274, 560, 120, { fill: C.priL, c: C.pri, rx: 12 }) + row(320, 312, [KG, '÷', LEN, '＝', KG, '×', INV, '＝', ALL], 32) + T(320, 380, '分母 2 → 先÷2　　分子 3 → 再×3', 25));
        s += h.g(half(v.in), g);
      }

      // 錯法 1：沒倒過來就乘
      g = h.rect(X0, 40, 2 * u, 66, { fill: C.blueL, c: C.blue, w: 3 }) + row(px(1), 73, [LEN, ' 公尺，重 ', KG, ' 公斤'], 26);
      g += h.rect(X0, 134, ONE, 66, { fill: C.noL, c: C.no, w: 3 }) + row(320, 167, ['1 公尺，重 ', WR, ' 公斤？'], 26);
      g += T(320, 246, '比較長，怎麼會比較輕？', 30, { fill: C.no });
      s += h.g(half(v.w1), g + box(40, 280, 560, 84, ['✗ ', KG, '×', LEN, '＝', WR, '　沒有倒過來'], 29, 'no'));

      // 錯法 2：被除數、除數放反
      const card = (y, k, a, ps, b) => h.rect(40, y, 560, 162, { fill: C[k + 'L'], c: C[k], w: 3, rx: 12 }) + T(320, y + 38, a, 28) + row(320, y + 86, ps, 29) + T(320, y + 146, b, 26, { fill: C[k] });
      s += h.g(half(v.w2), card(26, 'ok', '✓ 重量÷長度', [KG, '÷', LEN, '＝', ALL], '1 公尺重幾公斤') + card(212, 'no', '✗ 長度÷重量', [LEN, '÷', KG, '＝', [5, 6]], '1 公斤長幾公尺'));

      // 檢查：通分和乘倒數
      g = T(320, 40, '通分', 28, { fill: C.blue }) + box(24, 54, 592, 92, [KG, '÷', LEN, '＝', CK[0], '÷', CK[1], '＝12÷10＝', ALL], 27, 'blue');
      g += T(320, 192, '乘倒數', 28, { fill: C.pri }) + box(24, 206, 592, 92, [KG, '÷', LEN, '＝', KG, '×', INV, '＝', RAW, '＝', ALL], 27, 'pri');
      s += h.g(half(v.ck), g + T(320, 356, '兩種算法，答案一樣！', 32));
      return s;
    },
    prac: [
      { q: '鐵絲長 [[2/5]] 公尺，重 [[3/10]] 公斤。1 公尺重幾公斤？（用最簡分數表示）', calc: { f: 'unit', len: [2, 5], kg: [3, 10] }, opts: ['[[3/25]] 公斤', '[[4/3]] 公斤', '[[3/4]] 公斤', '[[3/20]] 公斤'], ans: 2,
        why: '重量÷長度：[[3/10]]÷[[2/5]]＝[[3/10]]×[[5/2]]＝[[15/20]]＝[[3/4]]。[[3/25]] 是沒倒過來就乘；[[4/3]] 是放反了，算成長度÷重量；[[3/20]] 只有先÷2，忘了再×5。' },
      { q: '[[3/5]]÷[[2/7]] 和下面哪一個算式的答案一樣？', calc: { f: 'same', a: [3, 5], b: [2, 7] }, opts: ['[[3/5]]×[[2/7]]', '[[3/5]]×[[7/2]]', '[[5/3]]×[[2/7]]', '[[5/3]]×[[7/2]]'], ans: 1,
        why: '除以 [[2/7]] 就是先÷2 再×7，等於×[[7/2]]，所以是 [[3/5]]×[[7/2]]。[[3/5]]×[[2/7]] 是沒倒過來；[[5/3]]×[[2/7]] 倒錯了，要倒的是除數；[[5/3]]×[[7/2]] 是兩個都倒了。' },
      { q: '水龍頭 [[3/4]] 分鐘流出 6 公升的水。照這樣，1 分鐘流出幾公升？', calc: { f: 'unit', len: [3, 4], kg: [6, 1] }, fields: [{ suf: '公升' }], ans: [8],
        why: '6÷[[3/4]]＝6×[[4/3]]＝8（公升）。先÷3，知道 [[1/4]] 分鐘流 2 公升；再×4，就是 1 分鐘流 8 公升。寫 2 是只做了÷3，忘了再×4。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.W = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
