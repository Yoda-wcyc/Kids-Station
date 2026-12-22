/* anim/BO.js — 🎬 BO 線對稱（七下 6-2）：半隻蝴蝶翻過去；AA′ 被對稱軸垂直平分；長方形、平行四邊形真的摺摺看，對角線摺不起來。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const AA = 14, HALF = 7, U = 20, X0 = 320;           // AA′＝14 格，1 格 20 點；對稱軸在 x＝320
  const A = [X0 - HALF * U, 92], A2 = [X0 + HALF * U, 92];
  const WING = [[[320, 188], [285, 124], [236, 76], A, [186, 146], [232, 196], [320, 206]], [[320, 206], [242, 216], [204, 262], [226, 318], [276, 302], [320, 238]]];
  const PG = [[-100, 45], [50, 45], [100, -45], [-50, -45]];          // 平行四邊形：左下、右下、右上、左上（中心是原點）
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [BL, BR, TR, TL] = PG;
  // 摺法：[名字, 摺線兩端, 摺過去的那一塊, 留下的那一塊]
  const PF = [
    ['橫的中線', [mid(TL, BL), mid(TR, BR)], [TL, TR, mid(TR, BR), mid(TL, BL)], [BL, BR, mid(TR, BR), mid(TL, BL)]],
    ['長的對角線', [BL, TR], [BL, TL, TR], [BL, BR, TR]],
    ['斜的中線', [mid(TL, TR), mid(BL, BR)], [TL, mid(TL, TR), mid(BL, BR), BL], [TR, mid(TL, TR), mid(BL, BR), BR]],
    ['短的對角線', [TL, BR], [TL, TR, BR], [TL, BL, BR]]
  ];
  const box = (w, t) => [[-w, -t], [w, -t], [w, t], [-w, t]];
  const S = {
    id: 'BO', title: '線對稱：摺過去會重合', icon: '🦋', H: 404,
    key: { AA, HALF, U, X0, A, A2, PG },
    // p＝第幾步；fl：蝴蝶翻過去；a：A 翻過去；m：直角和記號；n：長度；r1／r2／pf：長方形中線、對角線、平行四邊形摺；cut：剪開再轉；ln：對稱軸一條一條出現
    v0: { p: 1, fl: 0, a: 0, m: 0, n: 0, r1: 0, r2: 0, pf: 0, cut: 0, ln: 0 },
    steps: [
      { t: '半隻蝴蝶沿著虛線翻過去，變成一隻完整的蝴蝶。這條虛線叫對稱軸。', v: { fl: 1 }, ms: 2200 },
      { t: '翅膀上的 A 翻到 A′，它們是一對對稱點。把 AA′ 連起來。', v: { p: 2, a: 1 }, ms: 1800 },
      { t: '因為摺過去會重合，A 和 A′ 到對稱軸一樣遠。AA′ 也和對稱軸垂直。', v: { p: 3, m: 1 } },
      { t: 'AA′＝14，被對稱軸分成一樣長的兩段。A 到對稱軸是 14÷2＝7。', v: { p: 4, n: 1 } },
      { t: '長方形沿兩條中線對摺，兩邊都會重合。這兩條都是對稱軸。', v: { p: 5, r1: 1 }, ms: 2800 },
      { t: '沿長方形的對角線摺，角跑到外面，對不齊。所以對角線不是它的對稱軸。', v: { p: 6, r2: 1 }, ms: 2800 },
      { t: '一般的平行四邊形呢？中線、對角線都摺摺看，4 種的角都對不齊，它沒有對稱軸。', v: { p: 7, pf: 1 }, ms: 3000 },
      { t: '錯法：沿對角線剪開，兩塊一樣大，就說是對稱軸。要轉半圈才疊得上，這不是對摺。', v: { p: 8, cut: 1 }, ms: 3800 },
      { t: '正方形有 4 條對稱軸，兩條對角線也算。圓沿每一條直徑摺都重合，有無限多條。', v: { p: 9, ln: 1 }, ms: 2400, lin: ['ln'] }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), p0 = Math.floor(v.p), p = p0 + c1((v.p - p0) * 3), on = n => c1(1 - Math.abs(p - n) * 2.2);   // 換場在前 1/3 做完
      const go = x => c1((x - 0.35) / 0.65), r1 = go(v.r1), r2 = go(v.r2), pf = go(v.pf), cut = go(v.cut);   // 新的圖出現後才開始摺，看得到還沒摺的樣子
      const T = (x, y, s, o) => h.text(x, y, s, Object.assign({ size: 26 }, o));
      // 摺紙：原來的外框（虛線）、留下的那塊（藍）、摺過去的那塊（橘）、摺線
      const fold = (cx, cy, all, [a, b], flap, stay, t, e = 0.1) => {
        const mv = p => [p[0] + cx, p[1] + cy], q = h.mix(a, b, -e), r = h.mix(a, b, 1 + e);
        return h.poly(all.map(mv), { c: K.mute, dash: '6 6' }) + h.poly(stay.map(mv), { fill: K.blueL, c: K.blue, w: 3 }) + h.poly(flap.map(p => mv(h.refl(p, a, b, t))), { fill: K.priL, c: K.pri, w: 3, op: 0.85 }) + h.seg(mv(q), mv(r), { c: K.pur, w: 3, dash: '9 6' });
      };
      let s = '';
      const o1 = c1(1 - (p - 4) * 2.2);
      if (o1 > 0) {
        const ax = [[X0, 66], [X0, 352]], F = t => p => h.refl(p, ax[0], ax[1], t), H = [X0, A[1]], dot = F(v.a)(A), z = 1 - 0.45 * c1(v.a * 2);
        const wing = (f, fill, c) => WING.map(w => h.poly(w.map(f), { fill, c, w: 3 })).join('') + h.seg(f([320, 172]), f([296, 74]), { c, w: 3 });
        let g = wing(p => p, K.blueL, K.blue) + h.g(v.fl > 0.01 ? 0.98 : 0, wing(F(v.fl), K.priL, K.pri)) + h.rect(312, 160, 16, 92, { fill: K.mute, rx: 8 });
        g += h.line(X0, 66, X0, 352, { c: K.pur, w: 4, dash: '10 7' }) + T(X0, 386, '對稱軸', { fill: K.pur });
        g += h.g(c1(v.a * 4), h.seg(A, dot, { c: K.ink, w: 4 }) + h.circ(dot[0], dot[1], 7)) + h.pt(A, 'A', { dx: -26, dy: 0, r: 7, size: 28 }) + T(A2[0] + 30, A2[1] + 10, 'A′', { size: 28, op: half(v.a) });
        g += h.g(half(v.m), h.right(H, [X0, 200], A2, { s: 18, c: K.no, w: 4 }) + h.tick(A, H, 2, { at: 0.24, c: K.ok }) + h.tick(A2, H, 2, { at: 0.24, c: K.ok }));
        g += h.g(half(v.n), h.span(A[0], A2[0], 52, String(AA), { size: 28 }) + T(A[0] + 34, 132, HALF, { size: 28, fill: K.ok, halo: 1 }) + T(A2[0] - 34, 132, HALF, { size: 28, fill: K.ok, halo: 1 }));
        s += h.g(o1, g);
      }
      if (on(5) > 0) {
        const w = 100, t = 64, R = box(w, t);
        s += h.g(on(5), fold(165, 180, R, [[0, -t], [0, t]], [[-w, -t], [0, -t], [0, t], [-w, t]], [[0, -t], [w, -t], [w, t], [0, t]], r1) + fold(475, 180, R, [[-w, 0], [w, 0]], [[-w, -t], [w, -t], [w, 0], [-w, 0]], [[-w, 0], [w, 0], [w, t], [-w, t]], r1)
          + h.g(half(r1), T(165, 300, '✓ 重合', { fill: K.ok, size: 28 }) + T(475, 300, '✓ 重合', { fill: K.ok, size: 28 })) + T(320, 370, '兩條中線都是對稱軸'));
      }
      if (on(6) > 0) {
        const [a, b, c, d] = box(130, 80);
        s += h.g(on(6), fold(320, 145, [a, b, c, d], [a, c], [a, b, c], [a, d, c], r2) + h.g(half(r2), T(480, 280, '✗ 對不齊', { fill: K.no, size: 28 })) + T(320, 384, '長方形的對角線不是對稱軸'));
      }
      if (on(7) > 0) s += h.g(on(7), PF.map((f, i) => { const cx = i % 2 ? 470 : 170, cy = i < 2 ? 88 : 254; return fold(cx, cy, PG, f[1], f[2], f[3], pf, 0.03) + T(cx, cy - 58, f[0], { size: 24 }) + T(cx - 128, cy + 40, '✗', { fill: K.no, size: 36, op: half(pf) }); }).join('') + T(320, 394, '4 種都沒有重合'));
      if (on(8) > 0) {   // 剪開（往外移一點）→ 繞中心轉半圈，疊到另一塊
        const c = [320, 190], mv = p => [c[0] + p[0] * 1.6, c[1] + p[1] * 1.6], [bl, br, tr, tl] = PG.map(mv), k = c1(cut * 4), r = c1((cut - 0.25) / 0.75), off = 14 * k * (1 - r), sh = p => [p[0] - off, p[1] - off];
        s += h.g(on(8), h.poly([bl, tl, tr], { c: K.mute, dash: '6 6' }) + h.poly([bl, br, tr], { fill: K.blueL, c: K.blue, w: 4 }) + h.poly([tr, tl, bl].map(p => h.rot(sh(p), c, 180 * r)), { fill: K.priL, c: K.pri, w: 4, op: 0.85 })
          + h.circ(c[0], c[1], 6, { fill: K.pur }) + T(150, 70, '剪開', { op: c1(1 - cut * 3) }) + T(150, 70, '轉半圈', { op: half(cut), fill: K.pri }) + T(320, 388, '✗ 轉才疊得上，不是摺', { fill: K.no, op: half(cut), size: 28 }));
      }
      if (on(9) > 0) {
        const L = (cx, cy, r, deg, op) => { const x = r * Math.cos(deg * Math.PI / 180), y = r * Math.sin(deg * Math.PI / 180); return h.line(cx - x, cy - y, cx + x, cy + y, { c: K.pur, w: 3, dash: '9 6', op }); };
        s += h.g(on(9), h.rect(85, 95, 170, 170, { fill: K.blueL, c: K.blue, w: 4 }) + [90, 0, 45, 135].map((d, i) => L(170, 180, i < 2 ? 106 : 138, d, c1(v.ln * 4 - i))).join('')
          + h.circ(470, 180, 95, { fill: K.priL, c: K.pri, w: 4 }) + Array.from({ length: 12 }, (_, i) => L(470, 180, 112, i * 15, c1(v.ln * 12 - i))).join('') + T(170, 350, '正方形：4 條', { size: 28 }) + T(470, 350, '圓：無限多條', { size: 28 }));
      }
      return s;
    },
    prac: [
      { q: 'A 和 A′ 是一對對稱點，A 到對稱軸是 9 公分。AA′ 有多長？', calc: { f: 'pair', d: 9 }, opts: ['9 公分', '4.5 公分', '18 公分'], ans: 2,
        why: '對稱軸把 AA′ 分成一樣長的兩段，每段 9 公分，所以 AA′＝9×2＝18（公分）。9 公分只算了一邊；4.5 公分是除以 2，方向反了。' },
      { q: '長 8 公分、寬 5 公分的長方形，有幾條對稱軸？', calc: { f: 'rect', w: 8, h: 5 }, opts: ['4 條', '2 條', '1 條', '0 條'], ans: 1,
        why: '只有兩條中線摺過去會重合，所以是 2 條。4 條是把對角線也算進去，可是沿對角線摺對不齊，正方形才可以；1 條是漏了另一條中線；0 條是把它當成一般的平行四邊形。' },
      { q: '四邊形 ABCD 沿直線 AC 對摺會完全重合。AB＝5 公分、BC＝8 公分，CD 是幾公分？', calc: { f: 'kite', a: 5, b: 8 }, fields: [{ suf: '公分', t: 'num' }], ans: [8],
        why: '摺線是 AC，A 和 C 不動，B 疊到 D。所以 BC 疊到 CD，CD＝BC＝8。寫 5 是拿對面的 AB 來當，那是平行四邊形的對邊一樣長；這裡和 AB 重合的是 AD。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
