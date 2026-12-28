/* anim/W.js — 🎬 W 為什麼除以分數要乘倒數（六上單元二）：2/3 公尺的鐵條重 4/5 公斤，先÷2 得 1/3 公尺重 2/5 公斤，再×3 得 1 公尺重 6/5 公斤；1 公尺＝3 個一半的鐵條＝原來的 3/2 倍。「1」跟 V 段一樣長。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：鐵條放在秤上鋸一半、再補成 3 段，長度照公尺數等比例畫。 */
(function (G) {
  'use strict';
  const X0 = 68, ONE = 504;                   // 1 公尺的長度（V 段的「1」也是這麼長）
  const BY = 56, BT = 84, SY = 146, TABLE = 250;   // 鐵條上緣、高；秤的上緣；工作桌
  const LEN = [2, 3], KG = [4, 5];            // LEN 公尺重 KG 公斤
  const PART = [KG[0] / LEN[0], KG[1]], ALL = [PART[0] * LEN[1], KG[1]], INV = [LEN[1], LEN[0]];
  const WR = [KG[0] * LEN[0], KG[1] * LEN[1]], CK = [[12, 15], [10, 15]], RAW = [KG[0] * INV[0], KG[1] * INV[1]];
  const S = {
    id: 'W', title: '為什麼除以分數要乘倒數', icon: '🔩', H: 352, look: 2,
    key: { x0: X0, one: ONE, len: LEN, kg: KG, part: PART, all: ALL, inv: INV, wr: WR, ck: CK, raw: RAW },
    v0: { sc: 1, in: 0, wh: 0, d2: 0, m3: 0, tm: 0, eq: 0, w2: 0 },
    steps: [
      { t: '鐵條長 [[2/3]] 公尺，重 [[4/5]] 公斤。同樣的鐵條，1 公尺重幾公斤？', v: { in: 1 }, ms: 1800, lin: ['in'] },
      { t: '先想整數：2 公尺重 8 公斤，1 公尺就是 8÷2＝4 公斤。換成分數，一樣是重量÷長度。', v: { wh: 1 }, ms: 2800, lin: ['wh'] },
      { t: '[[2/3]] 公尺是 2 個 [[1/3]] 公尺。先÷2，知道 [[1/3]] 公尺重 [[2/5]] 公斤。', v: { d2: 1 }, ms: 2800, lin: ['d2'] },
      { t: '1 公尺有 3 個 [[1/3]] 公尺，所以再×3，1 公尺重 [[6/5]] 公斤。', v: { m3: 1 }, ms: 2400, lin: ['m3'] },
      { t: '換個看法：÷2 是取鐵條的一半，1 公尺剛好是 3 個一半，也就是原來的 [[3/2]] 倍。', v: { tm: 1 }, ms: 2400, lin: ['tm'] },
      { t: '先÷2 再×3，就是×[[3/2]]。[[2/3]] 倒過來是 [[3/2]]，叫倒數，所以÷[[2/3]] 就是×[[3/2]]。', v: { eq: 1 }, ms: 2800, lin: ['eq'] },
      { t: '小心！沒倒過來就乘，得到 [[8/15]] 公斤，可是 1 公尺比較長，怎麼會比較輕。', v: { sc: 2 }, ms: 2800, lin: ['sc'] },
      { t: '也別放反！要算 1 公尺重幾公斤，用重量÷長度；放反了，算的是 1 公斤長幾公尺。', v: { w2: 1 }, ms: 2600, lin: ['w2'] },
      { t: '用上一段的通分檢查：12÷10＝[[6/5]]，跟乘倒數的答案一樣，算對了！', v: { sc: 3 }, ms: 4000, lin: ['sc'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), seg = (p, a, b) => E(at(p, a, b)), u = ONE / LEN[1], px = n => X0 + n * u;
      const F = a => `[[${a[0]}/${a[1]}]]`, tx = (s, fill, z) => h.math(0, 0, s, { size: z || 38, fill });
      const iron = (x, y, w, ht, k) => h.rect(x, y, w, ht, { fill: C[k + 'L'], c: C.ink, w: 4, rx: 4 }) + h.line(x + 12, y + 12, x + 20, y + 12, { c: C[k], w: 6 });
      const on = (x, y, ht, s, p, z) => h.pop(x, y + ht / 2, p, h.math(0, (z || 32) * 0.33, s, { size: z || 32 }));   // 鐵條上的字
      // 秤：上面放鐵條，螢幕寫幾公斤；p 0→1 彈出來，螢幕的字另外給 q
      const scale = (x, y, s, p, q, c) => h.pop(x, y + 104, p, h.rect(-78, -104, 156, 12, { fill: C.pri, c: C.ink, w: 3, rx: 5 }) + h.rect(-74, -90, 148, 90, { fill: C.priL, c: C.ink, w: 4, rx: 12 }) + h.rect(-66, -83, 132, 76, { fill: C.paper, c: C.ink, w: 3, rx: 8 }) + h.pop(0, -45, q, h.math(0, 10.5, s, { size: 32, fill: c })));
      const scene = k => (v.sc <= k ? at(v.sc, k - 0.97, k - 0.92) : 1 - at(v.sc, k, k + 0.035));
      let s = h.band(TABLE, C.okL) + h.line(-900, TABLE, 1540, TABLE, { c: C.ok, w: 4 }), g = '';

      // ① 鐵條放在秤上：鋸一半（÷2）→ 再補成 3 段（×3）→ 跟原來的比 → 倒數
      const o1 = scene(1);
      if (o1 > 0) {
        const wh = at(v.wh, 0, 0.1) * (1 - at(v.d2, 0, 0.08)), d2 = v.d2, m3 = v.m3, tmo = 1 - at(v.tm, 0, 0.1), eqo = 1 - at(v.eq, 0, 0.08), saw = at(d2, 0.14, 0.42), cutd = saw >= 1;
        const away = seg(v.wh, 0, 0.12) * (1 - seg(d2, 0, 0.12));   // 整數的例子上場時，尺標淡出、鐵條往上滑出畫面
        g = h.g(d2 > 0 ? at(d2, 0.11, 0.15) : 1 - away, h.span(X0, X0 + ONE, 44, '1 公尺', { size: 34 }) + h.rect(X0, BY, ONE, BT, { c: C.mute, w: 3, dash: '8 8', rx: 4 }));
        const dn = seg(v.tm, 0.36, 0.6);
        let b = dn > 0 ? h.g(eqo, iron(X0, h.lerp(BY, 162, dn), 2 * u, BT, 'blue')) : '';
        if (m3 > 0) b += h.g(at(m3, 0.05, 0.12), iron(h.lerp(px(1), px(2), seg(m3, 0.08, 0.36)), BY, u, BT, 'pri'));
        b += cutd ? iron(X0, BY, u, BT, 'blue') + iron(px(1), BY, u, BT, 'blue') : iron(X0, BY, 2 * u, BT, 'blue') + (saw > 0 ? h.line(px(1), BY, px(1), BY + BT * saw, { w: 5 }) : '');
        b += on(px(1), BY, BT, F(LEN) + ' 公尺', at(v.in, 0.1, 0.35) * (1 - at(v.wh, 0.02, 0.1)));
        [0, 1, 2].forEach(i => { const p = i < 2 ? at(d2, 0.42 + i * 0.06, 0.54 + i * 0.06) : at(m3, 0.36, 0.5); b += on(px(i + 0.5), BY, BT, '[[1/3]] 公尺', p * tmo) + h.pop(px(i + 0.5), BY + BT / 2 + 17, at(v.tm, 0.1 + i * 0.08, 0.22 + i * 0.08), h.text(0, 0, '一半', { size: 38 })); });
        if (away < 1) g += h.g(1, b, `translate(0 ${(-300 * away).toFixed(1)})`);
        // 秤：1 台 → 鋸開後 2 台 → 3 台
        const s0 = 1 - at(v.wh, 0, 0.1), back = at(d2, 0, 0.12);
        g += s0 > 0 ? h.g(s0, scale(px(1), SY, F(KG) + ' 公斤', at(v.in, 0.3, 0.55), at(v.in, 0.5, 0.7))) : '';
        [0, 1, 2].forEach(i => { const p = i < 2 ? at(d2, 0.5 + i * 0.08, 0.64 + i * 0.08) : at(m3, 0.4, 0.55), q = i < 2 ? at(d2, 0.64 + i * 0.08, 0.76 + i * 0.08) : at(m3, 0.54, 0.66); g += h.g(tmo, scale(px(i + 0.5), SY, F(PART) + ' 公斤', p, q)); });
        g += h.g(1 - at(d2, 0.44, 0.5), scale(px(1), SY, F(KG) + ' 公斤', back, back));
        if (saw > 0 && !cutd) { const y = h.lerp(BY - 22, BY + BT, saw); g += h.path(`M${px(1) - 30} ${y.toFixed(1)}a30 30 0 1 0 60 0a30 30 0 1 0 -60 0`, { c: C.ink, w: 9, dash: '4 13' }) + h.circ(px(1), y, 27, { fill: C.paper, c: C.ink, w: 3 }) + h.circ(px(1), y, 7, { fill: C.no }); }   // 圓鋸片
        g += h.g(s0, h.pop(320, 314, at(v.in, 0.75, 1), tx('1 公尺重幾公斤？', C.ink, 44)));
        // 整數的例子：2 公尺切成 2 個 1 公尺
        if (wh > 0) { const k = seg(v.wh, 0.35, 0.55), y = 164; g += h.g(wh, h.span(X0, X0 + ONE, y - 14, '2 公尺', { size: 38 }) + iron(X0, y, ONE, BT, 'pur') + h.line(320, y, 320, y + BT * k, { w: 5, op: k > 0 ? 1 : 0 }) + on(194, y, BT, '1 公尺', at(v.wh, 0.54, 0.64), 40) + on(446, y, BT, '1 公尺', at(v.wh, 0.58, 0.68), 40) + h.pop(320, 74, at(v.wh, 0.12, 0.26), tx('重 8 公斤', C.pur, 48)) + h.pop(320, 314, at(v.wh, 0.74, 0.92), tx('重量÷長度＝8÷2＝4 公斤', C.ink, 44))); }
        g += h.g(1 - at(m3, 0, 0.08), h.pop(320, 314, at(d2, 0.84, 1), tx(`${F(KG)}÷2＝${F(PART)}`, C.ink, 42))) + h.g(tmo, h.pop(320, 314, at(m3, 0.72, 0.92), tx(`${F(PART)}×3＝${F(ALL)} 公斤`, C.ink, 42)));
        // 原來的鐵條複製一條下來比：2 個一半 ／ 3 個一半
        if (dn > 0) g += h.g(eqo, h.line(px(2), BY + BT, px(2), 162 + BT, { c: C.blue, w: 4, dash: '8 8', op: dn }) + h.pop(px(1), 162 + BT / 2 + 17, at(v.tm, 0.6, 0.72), tx('原來的鐵條', C.ink, 38)) + h.pop(320, 314, at(v.tm, 0.78, 0.96), tx(`1 公尺＝原來的 ${F(INV)} 倍`, C.ink, 42)));
        // 2/3 倒過來：上下兩個數字飛過去交換位置
        if (v.eq > 0) {
          const L = 214, R = 466, f1 = seg(v.eq, 0.22, 0.42), f2 = seg(v.eq, 0.42, 0.62), dig = (x, y, n, c) => h.text(x, y, n, { size: 44, fill: c });
          g += h.g(at(v.eq, 0.06, 0.14), h.text(L - 50, 212, '÷', { size: 44 }) + h.line(L - 20, 197, L + 20, 197, { w: 4 }) + (f1 > 0 && f1 < 0.4 ? '' : dig(L, 186, 2, C.blue)) + (f2 > 0 && f2 < 0.4 ? '' : dig(L, 239, 3, C.pri)));
          g += h.g(at(v.eq, 0.16, 0.24), h.text(R - 50, 212, '×', { size: 44 }) + h.line(R - 20, 197, R + 20, 197, { w: 4 })) + h.pop(326, 184, at(v.eq, 0.62, 0.72), tx('倒數', C.pur, 38)) + h.arrow([272, 204], [384, 204], { c: C.pur, w: 6, s: 18, op: at(v.eq, 0.14, 0.22) });
          if (f1 > 0) g += dig(h.lerp(L, R, f1), h.lerp(186, 239, f1), 2, C.blue);
          if (f2 > 0) g += dig(h.lerp(L, R, f2), h.lerp(239, 186, f2), 3, C.pri);
          g += h.pop(320, 314, at(v.eq, 0.78, 0.95), tx(`${F(KG)}÷${F(LEN)}＝${F(KG)}×${F(INV)}＝${F(ALL)}`, C.ink, 40));
        }
        s += h.g(o1, g);
      }

      // ② 兩種錯法：一條鐵條配一台秤，上下兩排比（長度照比例縮成 3/4）
      const o2 = scene(2);
      if (o2 > 0) {
        const t = v.sc - 1, w = v.w2, old = 1 - at(w, 0, 0.08), M = 378, X = 36, SX = 526, cap = (y, s, c, p) => h.pop(X + 189, y, p, tx(s, c, 36));
        const la = h.lerp(M * 2 / 3, M, seg(w, 0.1, 0.3)), lb = h.lerp(h.lerp(M * 2 / 3, M, seg(t, 0.36, 0.52)), M * 5 / 6, seg(w, 0.52, 0.68));
        g = iron(X, 44, la, 74, 'blue') + h.g(at(t, 0.3, 0.36), iron(X, 170, lb, 74, 'blue'));
        g += on(X + M / 3, 44, 74, F(LEN) + ' 公尺', old) + on(X + 189, 44, 74, '1 公尺', at(w, 0.28, 0.38), 36) + on(X + 189, 170, 74, '1 公尺', at(t, 0.5, 0.6) * (1 - at(w, 0.44, 0.52)), 36) + on(X + M * 5 / 12, 170, 74, '[[5/6]] 公尺', at(w, 0.68, 0.8));
        g += scale(SX, 20, w > 0.3 ? F(ALL) + ' 公斤' : F(KG) + ' 公斤', 1, w > 0.3 ? at(w, 0.3, 0.42) : old) + h.g(at(t, 0.4, 0.46), scale(SX, 140, w > 0.44 ? '1 公斤' : F(WR) + ' 公斤', 1, w > 0.44 ? at(w, 0.48, 0.58) : at(t, 0.56, 0.66), w > 0.44 ? C.ink : C.no));
        g += h.g(old, cap(34, '原來的鐵條', C.blue, at(t, 0.14, 0.24)) + cap(156, '比較長，卻比較輕？', C.no, at(t, 0.68, 0.8)) + h.pop(320, 314, at(t, 0.84, 1), tx(`${F(KG)}×${F(LEN)}＝${F(WR)} ✗`, C.no, 42)));
        g += cap(34, '重量÷長度 ✓', C.ok, at(w, 0.1, 0.22)) + cap(156, '長度÷重量 ✗', C.no, at(w, 0.8, 0.9)) + h.pop(320, 314, at(w, 0.88, 1), tx('要算 1 公尺重幾公斤', C.ink, 42));
        s += h.g(o2, g);
      }

      // ③ 檢查：重量、長度都切成 1/15 一格，12 格和 10 格
      const o3 = scene(3);
      if (o3 > 0) {
        const t = v.sc - 2, X = 108, c = 30, bar = (y, k, big, n, p) => { let b = h.rect(X, y, 15 * c, 62, { c: C.mute, w: 3, dash: '8 8', rx: 4 }) + h.rect(X, y, n * c, 62, { fill: C[k + 'L'], c: C.ink, w: 4, rx: 4 }); for (let i = 1; i < n; i++) b += i % big ? h.line(X + i * c, y, X + i * c, y + 62 * at(p * n, i - 1, i), { w: 3, op: p * n > i - 1 ? 1 : 0 }) : h.line(X + i * c, y, X + i * c, y + 62, { w: 4 }); return b; };
        const row = (y, k, name, big, n, a, b, p) => h.text(56, y + 43, name, { size: 34, fill: C[k] }) + bar(y, k, big, n, p) + on(598, y, 62, a, 1 - at(p, 0, 0.1)) + on(598, y, 62, b, at(p, 0.9, 1));
        g = row(20, 'pri', '重量', 3, 12, F(KG), F(CK[0]), at(t, 0.2, 0.4)) + row(110, 'blue', '長度', 5, 10, F(LEN), F(CK[1]), at(t, 0.4, 0.58));
        g += h.pop(158, 226, at(t, 0.6, 0.68), tx('通分', C.blue, 38)) + h.pop(158, 314, at(t, 0.66, 0.76), tx(`12÷10＝${F(ALL)}`, C.ink, 40));
        g += h.pop(486, 226, at(t, 0.76, 0.84), tx('乘倒數', C.pri, 38)) + h.pop(486, 314, at(t, 0.8, 0.9), tx(`${F(RAW)}＝${F(ALL)}`, C.ink, 40)) + h.pop(326, 314, at(t, 0.92, 1), h.circ(0, -13, 30, { fill: C.paper, c: C.ok, w: 5 }) + h.text(0, 2, '✓', { size: 42, fill: C.ok }));
        s += h.g(o3, g);
      }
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
