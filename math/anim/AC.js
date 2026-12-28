/* anim/AC.js — 🎬 AC 扇形面積和挖掉的圖形（六上單元七）：半徑 6、120 度是圓的 1/3 → 37.68；邊長 10 的正方形挖掉 1/4 圓剩 21.5；圓環 5 和 3 要用面積減 → 50.24，不能先把半徑相減。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：同一張藍桌子上，圓切三份拿一份、色紙剪掉一角、圓環挖洞，拿掉的那塊真的搬到旁邊。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PI = 3.14, R = 6, ANG = 120, SQ = 10, BIG = 5, SM = 3;   // 扇形、正方形、圓環
  const CX = 185, CY = 188, RR = 156, SX = 36, SY = 50, SS = 300, UR = 30, X = 492;   // 扇形的圓；正方形左上角和邊長；圓環 1 公分畫幾格；右邊那一欄的中心
  const S = {
    id: 'AC', title: '扇形面積和挖掉的圖形', icon: '🍩', H: 372, look: 2,
    key: { pi: PI, r: R, ang: ANG, full: 113.04, sector: 37.68, sq: SQ, quarter: 78.5, left: 21.5, big: BIG, sm: SM, bigA: 78.5, smA: 28.26, ring: 50.24, wrong: 12.56, ur: UR, rr: RR, ss: SS },
    // 每一步一個變數（0→1），draw 裡再切成先後
    v0: { a: 0, th: 0, all: 0, one: 0, dig: 0, sub: 0, c: 0, bad: 0, good: 0, end: 0 },
    steps: [
      { t: '半徑 6 公分的圓，只取圓心角 120 度的扇形。它的面積是多少？', v: { a: 1 }, ms: 1500, lin: ['a'] },
      { t: '整圈是 360 度，剛好分成 3 個 120 度。這個扇形是整個圓的 [[1/3]]。', v: { th: 1 }, ms: 3000, lin: ['th'] },
      { t: '算出 6×6×3.14＝113.04 就停下來嗎？不對，這是整個圓，扇形只有其中一部分！', v: { all: 1 }, ms: 2600, lin: ['all'] },
      { t: '只取 3 份裡的 1 份，113.04÷3＝37.68 平方公分。', v: { one: 1 }, ms: 2400, lin: ['one'] },
      { t: '換一題：邊長 10 公分的正方形，挖掉一個半徑 10 公分的 [[1/4]] 圓，剩下多少？', v: { dig: 1 }, ms: 4200, lin: ['dig'] },
      { t: '正方形是 100，挖掉的是 10×10×3.14÷4＝78.5。100－78.5＝21.5 平方公分。', v: { sub: 1 }, ms: 3000, lin: ['sub'] },
      { t: '再看圓環：大圓半徑 5 公分，中間挖掉半徑 3 公分的小圓。', v: { c: 1 }, ms: 3000, lin: ['c'] },
      { t: '先把半徑相減，5－3＝2，再算 2×2×3.14＝12.56？不對，那只是一個半徑 2 公分的小圓！', v: { bad: 1 }, ms: 3600, lin: ['bad'] },
      { t: '要用面積相減：大圓 78.5，小圓 28.26。78.5－28.26＝50.24 平方公分。', v: { good: 1 }, ms: 4000, lin: ['good'] },
      { t: '記住：扇形先看占整個圓的幾分之幾。挖掉的圖形，用大面積減小面積！', v: { end: 1 }, ms: 3400, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); };
      const pop = (x, y, p, s, size, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y, p, h.text(0, size * 0.36, s, { size, fill })));
      const quarter = (x, y, r, o) => h.path(`M${x} ${y}V${y - r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`, o);
      const ring = (x, y, r, k, o) => { const a = (359.9 * k - 90) * Math.PI / 180; return k < 0.01 ? '' : h.path(`M${x} ${y - r}A${r} ${r} 0 ${k > 0.5 ? 1 : 0} 1 ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`, o); };   // 從正上方畫 k 圈
      let s = h.band(0, C.blueL), g;

      // ── 扇形：切 3 份，拿 1 份
      if (v.dig < 0.08) {
        const all = on(v.all, 0.05, 0.12) * (1 - on(v.one, 0, 0.1)), go = E(v.one, 0.1, 0.4);
        g = h.circ(CX, CY, RR, { fill: C.paper, c: C.ink, w: 4, op: 1 - go });
        // 另外兩份：從這一份的位置轉過去，剛好轉滿一圈
        [[2, 0.36, 0.66], [1, 0.05, 0.32]].forEach(([i, a, b]) => { const t = E(v.th, a, b), d = (30 + 120 * i) * Math.PI / 180 - Math.PI / 3; if (t > 0) g += h.g(1 - 0.4 * go, h.wedge(CX, CY, RR, -90 + ANG * i * t, ANG, { fill: C.purL, c: C.ink, w: 4 }), `translate(${(14 * go * Math.cos(d)).toFixed(1)} ${(14 * go * Math.sin(d)).toFixed(1)})`); });
        g += h.wedge(CX, CY, RR, -90, ANG * E(v.a, 0.1, 0.5), { fill: C.priL, c: C.ink, w: 4 });
        g += h.g(1 - on(v.one, 0, 0.1), ring(CX, CY, RR, E(v.all, 0.05, 0.4), { c: C.no, w: 14 }));
        g += pop(CX + 74, CY - 34, on(v.a, 0.5, 0.65) * (1 - on(v.one, 0.3, 0.4)), '120°', 42) + h.g(on(v.a, 0.6, 0.72) * (1 - on(v.th, 0, 0.05)), h.text(CX - 14, CY - 62, '6 公分', { size: 36, anchor: 'end' }));
        g += pop(CX, CY + 92, on(v.th, 0.32, 0.42), '120°', 42, C.ink, 1 - go) + pop(CX - 78, CY - 34, on(v.th, 0.66, 0.76), '120°', 42, C.ink, 1 - go);
        g += pop(X, CY, on(v.a, 0.7, 0.95), '面積？', 52, C.ink, 1 - on(v.th, 0, 0.05));
        g += h.g(1 - on(v.all, 0, 0.05), pop(X, 96, on(v.th, 0.74, 0.84), '3 份裡的 1 份', 38) + h.pop(X, 210, on(v.th, 0.82, 1), h.frac(0, 0, 1, 3, { size: 76, fill: C.pri })));
        g += h.g(all, pop(X, 88, on(v.all, 0.3, 0.42), '6×6×3.14', 44) + pop(X, 148, on(v.all, 0.42, 0.54), '＝113.04', 44) + pop(X, 238, on(v.all, 0.66, 0.8), '這是整個圓', 42, C.no) + pop(X, 304, on(v.all, 0.78, 0.95), '✗', 64, C.no));
        g += pop(X, 146, on(v.one, 0.38, 0.52), '113.04÷3', 46) + pop(X, 214, on(v.one, 0.58, 0.74), '＝37.68', 54, C.pri) + pop(CX + 78, CY - 38, on(v.one, 0.8, 1), '37.68', 42, C.pri);
        s += h.g(1 - on(v.dig, 0, 0.07), g);
      }

      // ── 色紙：剪刀沿著 1/4 圓剪，剪下來的那塊搬到右邊
      if (v.dig >= 0.05 && v.c < 0.08) {
        const DX = 40, X2 = 508, cut = E(v.dig, 0.24, 0.6), mv = E(v.dig, 0.64, 0.82), by = SY + SS, a = Math.PI / 2 * (1 - cut), z = h.lerp(1, 0.5, mv), T = `translate(${h.lerp(SX, X2 - 78 - DX, mv).toFixed(1)} ${h.lerp(by, 232, mv).toFixed(1)}) scale(${z.toFixed(3)})`;
        g = h.rect(SX, SY, SS, SS, { fill: C.priL, c: mv > 0 ? 'none' : C.ink, w: 4 });
        // 挖掉後：原來的左邊、下邊只留灰虛線，剩下的橘色描粗邊
        if (mv > 0) g += quarter(SX, by, SS, { fill: C.blueL, c: C.mute, w: 4, dash: '10 10' }) + h.path(`M${SX} ${SY}H${SX + SS}V${by}A${SS} ${SS} 0 0 0 ${SX} ${SY}Z`, { fill: C.priL, c: C.ink, w: 6 });
        g += h.text(SX + SS / 2, SY - 13, '10 公分', { size: 36, op: on(v.dig, 0.1, 0.18) });
        g += h.g(1, quarter(0, 0, SS, { fill: C.purL, c: C.pur, w: 4 / z, op: mv > 0 ? 1 : on(v.dig, 0.12, 0.22) }) + h.pop(112, -118, on(v.dig, 0.14, 0.24) * (1 - on(v.sub, 0.2, 0.26)), h.frac(0, 0, 1, 4, { size: 64, fill: C.pur })), T);
        if (cut > 0 && cut < 1) {   // 剪刀：刀尖走在弧線上
          const px = SX + SS * Math.cos(a), py = by - SS * Math.sin(a), deg = 90 - a * 180 / Math.PI;
          g += ring(SX, by, SS, cut / 4, { c: C.ink, w: 6 }) + h.g(1, h.path('M4 0L-46 -13M4 0L-46 13', { c: C.ink, w: 8 }) + h.circ(-58, -19, 12, { fill: C.paper, c: C.no, w: 7 }) + h.circ(-58, 19, 12, { fill: C.paper, c: C.no, w: 7 }), `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${deg.toFixed(1)})`);
        }
        g = h.g(1, g + pop(SX + SS - 46, SY + 32, on(v.sub, 0.84, 1), '21.5', 38, C.pri), `translate(${DX} 0)`);   // 整組右移，剪刀才不會被左邊切掉
        g += pop(X2, 304, on(v.dig, 0.85, 1), '剩下多少？', 46, C.ink, 1 - on(v.sub, 0, 0.06));
        g += pop(X2, 42, on(v.sub, 0.05, 0.17), '正方形 100', 40, C.pri) + pop(X2 - 27, 196, on(v.sub, 0.28, 0.4), '78.5', 38, C.pur);
        g += pop(X2, 282, on(v.sub, 0.5, 0.64), '100－78.5', 42) + pop(X2, 338, on(v.sub, 0.68, 0.82), '＝21.5', 50, C.pri);
        s += h.g(on(v.dig, 0.05, 0.1) * (1 - on(v.c, 0, 0.07)), g);
      }

      // ── 圓環：大圓挖掉小圓；半徑差 2 只是一個小圓；要用兩個面積相減
      if (v.c >= 0.05 && v.end < 0.08) {
        const B = BIG * UR, M = SM * UR, wr = v.bad > 0 ? 1 - on(v.good, 0, 0.08) : 0, out = E(v.c, 0.5, 0.75), back = v.good > 0 ? E(v.good, 0.36, 0.56) : 0, lab = 1 - on(v.bad, 0, 0.06) + on(v.good, 0.02, 0.1);
        g = h.circ(CX, CY, B, { fill: C.priL, c: C.ink, w: 4 });
        if (v.c > 0.45) g += h.circ(CX, CY, M, { fill: C.blueL, c: C.ink, w: 4 });
        g += h.line(CX, CY, CX + B * E(v.c, 0.12, 0.24), CY, { c: C.blue, w: 7, op: lab });
        // 挖出來的小圓：先飛到右邊；最後一次算的時候放回去、再拿出來
        const disc = (x, y, z, op, t) => h.g(op, h.circ(0, 0, M, { fill: C.purL, c: C.ink, w: 4 }) + t, `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)})`);
        if (v.good <= 0) g += disc(h.lerp(CX, X, out), CY, 1, on(v.c, 0.3, 0.42) * (1 - on(v.bad, 0, 0.08)), h.line(0, 0, 0, -M, { c: C.pur, w: 7 }) + h.text(24, -36, '3', { size: 44, fill: C.pur }));
        else g += disc(h.lerp(CX, X, back), h.lerp(CY, 296, back), h.lerp(1, 0.72, back), on(v.good, 0.05, 0.14), '');
        g += pop(CX + 4 * UR, CY + 30, on(v.c, 0.2, 0.3), '5', 44, C.blue, lab * (v.good > 0 ? 1 - on(v.good, 0.3, 0.36) + on(v.good, 0.56, 0.62) : 1 - on(v.c, 0.44, 0.5) + on(v.c, 0.75, 0.82))) + h.circ(CX, CY, 6);
        g += h.line(CX, CY, CX, CY - M, { c: C.pur, w: 7, op: v.c > 0.76 ? lab * on(v.c, 0.76, 0.84) : 0 }) + pop(CX - 24, CY - 46, on(v.c, 0.78, 0.9), '3', 44, C.pur, lab);
        // 錯的算法：5 比 3 多出來的 2，搬到右邊轉一圈
        const sh = E(v.bad, 0.26, 0.46), q = 140;
        g += h.g(wr, h.line(h.lerp(CX + M, X, sh), h.lerp(CY, q, sh), h.lerp(CX + B, X + 2 * UR, sh), h.lerp(CY, q, sh), { c: C.no, w: 9, op: on(v.bad, 0.05, 0.12) }) + h.line(CX + M, CY, CX + B, CY, { c: C.no, w: 9, op: on(v.bad, 0.05, 0.12) }) + pop(CX + 4 * UR, CY - 30, on(v.bad, 0.1, 0.2), '2', 44, C.no) + pop(X, 40, on(v.bad, 0.1, 0.22), '5－3＝2', 42, C.no));
        g += h.g(wr, h.circ(X, q, 2 * UR, { fill: C.noL, op: on(v.bad, 0.56, 0.64) }) + h.line(X, q, X + 2 * UR, q, { c: C.no, w: 9, op: on(v.bad, 0.56, 0.64) }) + ring(X, q, 2 * UR, E(v.bad, 0.46, 0.62), { c: C.no, w: 6 }));
        g += h.g(wr, pop(X, 242, on(v.bad, 0.62, 0.72), '2×2×3.14', 40) + pop(X, 292, on(v.bad, 0.7, 0.8), '＝12.56 ✗', 44, C.no) + pop(X, 342, on(v.bad, 0.84, 0.98), '只是小圓', 38, C.no));
        g += pop(X, 48, on(v.good, 0.14, 0.26), '大圓 78.5', 44, C.blue) + pop(X, 112, on(v.good, 0.54, 0.64), '－小圓 28.26', 44, C.pur) + h.line(X - 126, 146, X + 126, 146, { w: 5, op: on(v.good, 0.68, 0.74) }) + pop(X, 186, on(v.good, 0.74, 0.86), '＝50.24', 54, C.pri) + pop(CX, CY + 119, on(v.good, 0.88, 1), '50.24', 40, C.pri);
        s += h.g(on(v.c, 0.05, 0.1) * (1 - on(v.end, 0, 0.07)), g);
      }

      // ── 記住：左邊一份一份轉，右邊大圓拿掉小圓
      if (v.end >= 0.05) {
        const e = v.end, mv = E(e, 0.6, 0.78), a = 150, b = 412, y = 136;
        g = h.circ(a, y, 112, { fill: C.paper, c: C.ink, w: 4 }) + h.wedge(a, y, 112, -90, ANG * E(e, 0.1, 0.3), { fill: C.priL, c: C.ink, w: 4 }) + [1, 2].map(i => { const p = h.rot([a, y - 112], [a, y], ANG * i); return h.line(a, y, p[0], p[1], { w: 4, op: on(e, 0.26, 0.34) }); }).join('');
        g += h.pop(a + 50, y - 26, on(e, 0.32, 0.42), h.frac(0, 0, 1, 3, { size: 40 })) + pop(a, 288, on(e, 0.4, 0.5), '占整個圓的', 38) + pop(a, 336, on(e, 0.44, 0.54), '幾分之幾', 44, C.pri);
        g += h.circ(b, y, 96, { fill: C.priL, c: C.ink, w: 4 }) + h.circ(b, y, 50, { fill: C.blueL, c: C.ink, w: 4, op: on(e, 0.5, 0.56) }) + h.circ(b + 156 * mv, y, 50, { fill: C.purL, c: C.ink, w: 4, op: on(e, 0.5, 0.56) });
        g += pop(b, 288, on(e, 0.76, 0.86), '大面積', 34, C.pri) + pop(b + 138, 288, on(e, 0.84, 0.96), '－小面積', 34, C.pur);
        s += h.g(on(e, 0.05, 0.1), g);
      }
      return s;
    },
    prac: [
      { q: '圓環的大圓半徑 6 公分，中間挖掉的小圓半徑 4 公分。圓環的面積是多少？（圓周率用 3.14）', calc: { f: 'ring', R: 6, r: 4 }, opts: ['12.56 平方公分', '62.8 平方公分', '113.04 平方公分', '163.28 平方公分'], ans: 1,
        why: '大圓 6×6×3.14＝113.04，小圓 4×4×3.14＝50.24，相減是 62.8（平方公分）。12.56 是先把半徑相減，只算到半徑 2 公分的圓；113.04 是大圓，忘了挖掉小圓；163.28 是把兩個圓加起來。' },
      { q: '半徑 4 公分、圓心角 90 度的扇形，面積是多少？（圓周率用 3.14）', calc: { f: 'sector-area', r: 4, a: 90 }, opts: ['50.24 平方公分', '6.28 平方公分', '12.56 平方公分', '14.28 平方公分'], ans: 2,
        why: '90 度是整個圓的 [[1/4]]：4×4×3.14÷4＝12.56（平方公分）。50.24 是整個圓，忘了只取一部分；6.28 是弧長；14.28 是扇形的周長。' },
      { q: '邊長 8 公分的正方形色紙，剪掉一個直徑 8 公分的圓，剩下幾平方公分？（圓周率用 3.14，寫到小數第二位）', calc: { f: 'sq-circle', s: 8 }, fields: [{ suf: '平方公分', t: 'dec' }], ans: ['13.76'],
        why: '正方形 8×8＝64，圓的半徑是 8÷2＝4，4×4×3.14＝50.24，64－50.24＝13.76。直徑沒先÷2 會算成 200.96，比色紙還大，一看就知道不對。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AC = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
