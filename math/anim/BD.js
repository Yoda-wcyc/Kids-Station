/* anim/BD.js — 🎬 BD 代入消去（七下 1-2）：y 是一個盒子，裡面裝 2x−1；整盒換進 3x＋y＝14，再換進 4x−y＝7（要加括號）。下面的長條照 x＝3 的比例畫。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：盒子掀開就看到裡面的 2x−1；長條照 x＝3 的比例畫，拿走、還 1 都真的搬。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const X = 3, Y = 5, PACK = [2, -1], PLUS = [3, 14], MINUS = [4, 7], BAD = [4, 7];   // y＝2x−1；3x＋y＝14；4x−y＝7；沒加括號算出的 (x, y)
  const G0 = { u: 66, x0: 122 }, G1 = { u: 36, x0: 50 }, G2 = { u: 44, x0: 56 }, HT = 58, AY = 134, BY = 224, Y1 = 182;   // 三種畫面 1 畫幾點寬、從哪裡開始；長條多高；第二題上排、下排、第一題的位置
  const S = {
    id: 'BD', title: '代入消去：整包換進去', icon: '🔁', H: 376, look: 2,
    key: { x: X, y: Y, pack: PACK, plus: PLUS, minus: MINUS, bad: BAD, u: 30, x0: 60, by: 264, by2: 314 },
    geo: { g1: G1, g2: G2, ht: HT, y1: Y1, ay: AY, by: BY },   // 圖的位置（test 用）
    v0: { s: 0 },   // s＝演到第幾步
    steps: [
      { t: 'y＝2x−1 的意思：y 這個盒子裡，裝的就是 2x−1。看到 y，就可以換成 2x−1。', v: { s: 1 }, ms: 3400, lin: ['s'] },
      { t: '3x＋y＝14 裡面也有 y。打開盒子換成 2x−1，就只剩 x 了，這叫做代入消去法。', v: { s: 2 }, ms: 4600, lin: ['s'] },
      { t: '合起來是 5x−1＝14。兩邊同加 1，5x＝15，x＝3；再算 y＝2×3−1＝5。', v: { s: 3 }, ms: 5000, lin: ['s'] },
      { t: '換成減的：4x−y＝7。從 4x 裡拿走一整盒 y，剩下 7。', v: { s: 4 }, ms: 3200, lin: ['s'] },
      { t: '盒子裡是 2x−1。要減掉整盒，所以換進去要加括號：4x−(2x−1)＝7。', v: { s: 5 }, ms: 3600, lin: ['s'] },
      { t: '盒子比 2x 少 1。拿走 2x 就多拿了 1，要還 1，所以是 4x−2x＋1＝7，x＝3。', v: { s: 6 }, ms: 5000, lin: ['s'] },
      { t: '沒加括號，變成 4x−2x−1＝7，算出 x＝4、y＝7。代回去 16−7＝9，不是 7，錯了！', v: { s: 7 }, ms: 5000, lin: ['s'] },
      { t: '有加括號的是 x＝3，y＝2×3−1＝5。代回去 4×3−5＝12−5＝7，對了！', v: { s: 8 }, ms: 5000, lin: ['s'] }
    ],
    draw(v, h) {
      const C = h.C, on = (p, a, b) => h.clamp01((p - a) / (b - a)), E = t => t * t * (3 - 2 * t), P = i => h.clamp01(v.s - i + 1), out = i => 1 - on(P(i), 0, 0.035);   // P(i)＝第 i 步演到哪裡；out(i)＝第 i 步一開始就收掉
      const pop = (x, y, p, s, z, fill) => h.pop(x, y, p, h.math(0, 0, s, { size: z || 40, fill })), B = C.blue, O = C.pri, V = C.pur;   // x 藍、常數 1 橘、盒子 y 紫
      // 最上面一行式子：每一塊 [字, 顏色, 彈出 0～1]；盒子那塊給 { a, b, t }：t 0→1 盒子裡的 y 換成 b，盒子跟著變寬
      const eq = (T, z = 46) => {
        const w = T.map(t => t.b ? h.lerp(h.mathW(t.a, z), t.b.reduce((n, q) => n + h.mathW(q[0], z) + 3, 0), E(on(t.t, 0.2, 0.6))) + 30 : h.mathW(t[0], z) + 6); let x = 320 - w.reduce((a, b) => a + b, 0) / 2;
        return T.map((t, i) => {
          const c = x + w[i] / 2; x += w[i]; if (!t.b) return pop(c, 58, t[2] == null ? 1 : t[2], t[0], z, t[1]);
          let q = c - t.b.reduce((n, a) => n + h.mathW(a[0], z) + 3, -3) / 2, g = h.rect(c - w[i] / 2 + 3, 16, w[i] - 6, 58, { fill: C.purL, c: V, w: 4, rx: 10 }) + h.math(c, 58, t.a, { size: z, fill: V, op: 1 - on(t.t, 0.1, 0.3) });
          t.b.forEach(a => { const n = h.mathW(a[0], z); g += pop(q + n / 2, 58, on(t.t, 0.6, 0.85), a[0], z, a[1]); q += n + 3; }); return g;
        }).join('');
      };
      const PK = [['2x', B], ['−'], ['1', O]], at = (g, n) => g.x0 + n * g.u;
      // x 的長條（3 格）從第 a 格開始；lo、hi＝左、右各缺幾格
      const bar = (g, a, y, lab = 'x', lo = 0, hi = 0, op = 1) => h.g(op, h.rect(at(g, a + lo), y, (X - lo - hi) * g.u, HT, { fill: C.blueL, c: C.ink, w: 3, rx: 6 }) + h.text(at(g, a + X / 2 + lo / 3 - hi / 6), y + HT / 2 + 14, lab, { size: 38, fill: B }));
      const hole = (g, a, n, y, op) => h.rect(at(g, a), y, n * g.u, HT, { c: O, w: 4, dash: '7 6', rx: 6, op }), one = (g, a, y, op) => h.g(op, h.rect(at(g, a), y, g.u, HT, { fill: C.priL, c: C.ink, w: 3, rx: 6 }) + h.text(at(g, a + 0.5), y + HT / 2 + 13, 1, { size: 36, fill: O }));
      // 盒子：t 0→1 蓋子掀起來、正面變透明，看得到裡面
      const crate = (g, a, y, t, lab, p = 1) => { const w = Y * g.u, x = at(g, a), k = h.back(p); return p > 0 ? h.g(1, h.rect(x, y, w, HT, { fill: C.purL, op: 1 - on(t, 0.3, 0.8) }) + h.rect(x, y, w, HT, { c: V, w: 6, rx: 4 }) + h.rect(x - 7, y - 16 - 14 * E(on(t, 0, 0.5)), w + 14, 16, { fill: C.purL, c: V, w: 5, rx: 5, op: 1 - on(t, 0.4, 0.8) }) + h.text(x + w / 2, y + HT / 2 + 16, lab, { size: 46, fill: V, op: 1 - on(t, 0.1, 0.4) }), p < 1 ? `translate(${x + w / 2} ${y + HT / 2}) scale(${k.toFixed(3)}) translate(${-x - w / 2} ${-y - HT / 2})` : '') : ''; };
      const box = (x, p, s, k, w = 150) => h.pop(x, 332, p, h.rect(-w / 2, -34, w, 62, { fill: C[k + 'L'], c: C[k], w: 4, rx: 14 }) + h.math(0, 13, s, { size: 42 })), brace = (g, a, b, y, s, op) => h.span(at(g, a), at(g, b), y, s, { size: 38, op });
      const p1 = P(1), p2 = P(2), p3 = P(3), p4 = P(4), p5 = P(5), p6 = P(6), p7 = P(7), p8 = P(8); let s = h.band(-20, C.okL);

      if (p2 < 0.06) {   // ---- 盒子裡裝什麼 ----
        const o = on(p1, 0.3, 0.55), y = 184;
        s += h.g(out(2), h.g(1, h.g(on(o, 0.3, 0.6), bar(G0, 0, y) + bar(G0, 3, y, 'x', 0, 1)) + crate(G0, 0, y, o, 'y', on(p1, 0, 0.16)) + hole(G0, 5, 1, y, on(p1, 0.55, 0.65)) + pop(at(G0, 5.5), y + HT + 44, on(p1, 0.62, 0.74), '少 1', 36, O), 'translate(-80 -40) scale(1.25)') + eq([{ a: 'y', b: [['y', V]], t: 0 }, ['＝', C.ink, on(p1, 0.78, 0.9)], ['2x', B, on(p1, 0.78, 0.9)], ['−', C.ink, on(p1, 0.78, 0.9)], ['1', O, on(p1, 0.78, 0.9)]]));
      }

      if (p2 > 0.035 && p4 < 0.06) {   // ---- 第一題 3x＋y＝14 ----
        const o = on(p2, 0.42, 0.68), y = Y1, f = on(p3, 0.3, 0.42), n3 = on(p3, 0.62, 0.7) > 0.5 ? X : 'x'; let g = '';
        for (let i = 0; i < 3; i++) g += bar(G1, i * 3, y, n3, 0, 0, on(p2, 0.03 + i * 0.04, 0.08 + i * 0.04));
        g += h.g(on(o, 0.3, 0.6), bar(G1, 9, y, n3) + bar(G1, 12, y, n3, 0, n3 === X ? 0 : 1)) + h.g(out(3), crate(G1, 9, y, o, 'y', on(p2, 0.14, 0.24)));
        g += hole(G1, 14, 1, y, on(p2, 0.68, 0.76) * (1 - f)) + pop(at(G1, 14.3), y + HT + 44, on(p2, 0.72, 0.82) * (1 - on(p3, 0.14, 0.19)), '少 1', 40, O) + (p3 > 0.2 && n3 !== X ? h.g(1, one(G1, 14, y, on(p3, 0.2, 0.26)), `translate(0 ${(80 * (1 - E(on(p3, 0.24, 0.42)))).toFixed(1)})`) : '');
        g += brace(G1, 0, 14, Y1 - 34, '14', on(p2, 0.26, 0.34) * (1 - on(p3, 0.24, 0.3))) + brace(G1, 0, 15, Y1 - 34, '15', on(p3, 0.42, 0.5));
        g += h.g(out(3), eq([['3x', B, on(p2, 0.04, 0.1)], ['＋', C.ink, on(p2, 0.1, 0.18)], { a: 'y', b: PK, t: on(p2, 0.55, 1) }, ['＝', C.ink, on(p2, 0.24, 0.32)], ['14', C.ink, on(p2, 0.24, 0.32)]]));
        const a = i => on(p3, 0.04 + i * 0.02, 0.12 + i * 0.02), b = i => on(p3, 0.44 + i * 0.03, 0.52 + i * 0.03);
        g += h.g(1 - on(p3, 0.38, 0.43), eq([['5x', B, a(0)], ['−', C.ink, a(1)], ['1', O, a(2)], ['＝', C.ink, a(4)], ['14', C.ink, a(4)]])) + eq([['5x', B, b(0)], ['＝', C.ink, b(2)], ['15', C.ink, b(2)]]);
        g += box(150, on(p3, 0.7, 0.78), 'x＝' + X, 'blue') + box(420, on(p3, 0.86, 0.96), 'y＝2×3−1＝' + Y, 'pur', 310);
        s += h.g(out(4), g);
      }

      if (p4 > 0.035) {   // ---- 第二題 4x−y＝7 ----
        const o = on(p5, 0.04, 0.36), late = p8 > 0.035, n3 = on(p8, 0.18, 0.24) > 0.5 ? X : 'x'; let g = '';
        // 上排 4x；第 6 步右邊兩條搬到下排，再把多拿的 1 還回去；第 7 步又把 1 拿走、還多拿 1
        const mv = late ? 0 : E(on(p6, 0.06, 0.26)), give = E(on(p6, 0.46, 0.62)) * (1 - E(on(p7, 0.06, 0.22))), more = late ? 0 : E(on(p7, 0.3, 0.46)), dy = BY - AY;
        for (let i = 0; i < 4; i++) { const x = on(p4, 0.03 + i * 0.05, 0.08 + i * 0.05); if (i < 2 || !mv) g += bar(G2, i * 3, AY, n3, 0, i === 1 && !late && p7 > 0.28 ? 1 : 0, late ? on(p8, 0.03, 0.08) : x); }
        if (!late && p6 > 0) {
          const cut = p6 > 0.38 ? 1 : 0, y = AY + dy * mv;   // cut：多拿的那 1 格標成橘色
          g += hole(G2, 6, 6, AY, on(mv, 0.6, 1)) + (mv > 0 ? bar(G2, 6, y, 'x', p7 > 0.24 ? 0 : cut) + bar(G2, 9, y) : '');   // 第 7 步 1 放回來，又是完整的一條 x
          if (cut) g += h.g(out(7), hole(G2, 6, 1, BY, on(give, 0.7, 1)) + pop(at(G2, 6.5), BY + HT + 40, on(p6, 0.62, 0.7), '少 1', 38, O)) + (p7 > 0.24 ? '' : one(G2, 6, BY - dy * give));
          if (p7 > 0.28) g += hole(G2, 5, 1, AY, on(more, 0.5, 1)) + one(G2, 5, AY + dy * more);
        }
        // 下排：一整盒 y，靠右對齊；第 5 步打開
        if (!late) g += h.g(1 - on(p6, 0, 0.035), h.g(on(o, 0.3, 0.6), bar(G2, 6, BY, 'x', 1) + bar(G2, 9, BY)) + h.g(1, crate(G2, 7, BY, o, 'y', on(p4, 0.28, 0.38)), `translate(0 ${(-dy * (1 - E(on(p4, 0.44, 0.58)))).toFixed(1)})`) + hole(G2, 6, 1, BY, on(p5, 0.36, 0.44)) + pop(at(G2, 6.5), BY + HT + 42, on(p5, 0.4, 0.5), '少 1', 38, O));
        else g += crate(G2, 7, BY, 0, on(p8, 0.44, 0.5) > 0.5 ? Y : 'y', on(p8, 0.03, 0.12));
        const say = (a, i, j, s, f, b, w) => h.g(j ? out(j) : 1, pop(w || 190, BY + 42, on(P(i), a, a + 0.1) * (b ? 1 - on(P(i), b, b + 0.03) : 1), s, 40, f));
        g += say(0.58, 4, 5, '拿走一盒 y', V) + say(0.3, 6, 7, '多拿 1', O, 0.44) + say(0.62, 6, 7, '還 1', O) + say(0.44, 7, 8, '又多拿 1', C.no, 0, 160) + say(0.08, 8, 0, '拿走一盒 y', V);
        g += brace(G2, 0, 7, 122, '剩 7', Math.max(on(p4, 0.7, 0.8) * out(6), on(p6, 0.64, 0.72) * out(7), on(p8, 0.62, 0.7)));
        // 式子
        const a = i => on(p4, 0.04 + i * 0.05, 0.1 + i * 0.05), c = i => on(p6, [0.04, 0.1, 0.14, 0.5, 0.54, 0.6, 0.62][i], [0.1, 0.18, 0.22, 0.58, 0.62, 0.68, 0.7][i]), d = i => on(p7, 0.04 + i * 0.02, 0.12 + i * 0.02), e = i => on(p8, 0.04 + i * 0.015, 0.1 + i * 0.015), k = i => on(p8, 0.76 + i * 0.02, 0.84 + i * 0.02);
        g += h.g(out(6), eq([['4x', B, a(0)], ['−', C.ink, a(1)], { a: 'y', b: [['(', C.no], ...PK, [')', C.no]], t: on(p5, 0.4, 0.95) }, ['＝', C.ink, a(4)], ['7', C.ink, a(4)]]));
        g += h.g(out(7), eq([['4x', B, c(0)], ['−', C.ink, c(1)], ['2x', B, c(2)], ['＋', O, c(3)], ['1', O, c(4)], ['＝', C.ink, c(6)], ['7', C.ink, c(6)]])) + h.g(out(8), eq([['4x', B, d(0)], ['−', C.ink, d(1)], ['2x', B, d(2)], ['−', C.no, d(3)], ['1', C.no, d(4)], ['＝', C.ink, d(6)], ['7', C.ink, d(6)]]));
        if (late) g += h.g(1 - on(p8, 0.72, 0.76), eq([on(p8, 0.22, 0.32) > 0 ? ['4×3', B, on(p8, 0.22, 0.32)] : ['4x', B, e(0)], ['−', C.ink, e(1)], { a: 'y', b: [[Y + '', V]], t: on(p8, 0.42, 0.62) }, ['＝', C.ink, e(4)], ['7', C.ink, e(4)]])) + eq([['12', B, k(0)], ['−', C.ink, k(1)], [Y + '', V, k(2)], ['＝', C.ink, k(4)], ['7', C.ink, k(4)], [' ✓', C.ok, k(6)]]);
        // 最下面：這一步算出來的
        g += h.g(out(7), pop(180, 345, on(p6, 0.74, 0.82), '2x＝6', 44) + box(500, on(p6, 0.88, 0.96), 'x＝' + X, 'blue')) + h.g(out(8), h.g(1 - on(p7, 0.76, 0.78), pop(168, 345, on(p7, 0.5, 0.56), '2x＝8', 44)) + box(168, on(p7, 0.78, 0.85), `x＝${BAD[0]}，y＝${BAD[1]}`, 'no', 262) + pop(470, 345, on(p7, 0.88, 0.96), '16−7＝9，不是 7', 36, C.no));
        g += box(150, on(p8, 0.06, 0.14), 'x＝' + X, 'blue') + box(420, on(p8, 0.32, 0.42), 'y＝2×3−1＝' + Y, 'pur', 310);
        s += g;
      }
      return s;
    },
    prac: [
      { q: '{{y＝x＋4;3x−y＝8}} 的解是 (x, y)＝？', calc: { f: 'sub', pack: [1, 4], eq: [3, -1, 8] }, row: 1, fields: [{ lab: '(', suf: '，', t: 'num', neg: 1 }, { suf: ')', t: 'num', neg: 1 }], ans: [6, 10],
        why: '整包換進去：3x−(x＋4)＝8，3x−x−4＝8，2x＝12，x＝6，y＝6＋4＝10。沒加括號會寫成 3x−x＋4＝8，得到 x＝2、y＝6，代回去 6−6＝0，不是 8。' },
      { q: 'y＝3x−2 代入 5x−y＝8，去括號以後是哪一個？', calc: { f: 'expand', pack: [3, -2], eq: [5, -1, 8] }, opts: ['5x−3x−2＝8', '5x−3x＋2＝8', '5x＋3x−2＝8'], ans: 1,
        why: '5x−(3x−2)＝8，減掉整包，−2 要變成 ＋2，所以是 5x−3x＋2＝8。5x−3x−2＝8 是沒加括號，只減到 3x；5x＋3x−2＝8 是把減號看成加號。' },
      { q: '{{x＝y−3;2x＋y＝9}} 的解 (x, y) 是哪一個？', calc: { f: 'subx', pack: [1, -3], eq: [2, 1, 9] }, opts: ['(1, 4)', '(5, 2)', '(2, 5)'], ans: 2,
        why: '整包乘 2：2(y−3)＋y＝9，2y−6＋y＝9，3y＝15，y＝5，x＝5−3＝2。(1, 4) 是沒加括號，寫成 2y−3＋y＝9；(5, 2) 是順序寫反了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BD = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
