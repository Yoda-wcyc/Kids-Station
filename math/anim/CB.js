/* anim/CB.js — 🎬 CB 差的平方不是平方差（八上 1-1）：10×10 扣兩條 30，角落 9 扣了兩次要補回來 → 49；只挖角落是 L 形 91，剪開轉過去變成 13×7。介面見 math/anim.js 檔頭；顏色照 CA.js。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const A = 10, B = 3, K = 26, X0 = 180, Y0 = 42;     // 邊長 10、縮短 3、一格 26 點
  const P2 = 50, Q2 = 2, K2 = 4.6;                    // 第 10 步 52×48
  const S = {
    id: 'CB', title: '差的平方不是平方差', icon: '✂️', H: 400, look: 2,
    key: { a: A, b: B, k: K, x0: X0, y0: Y0, p: P2, q: Q2, k2: K2, strip: 30, over: 40, sq: 49, diff: 91, fast: 2496 },
    v0: { p: 0 },   // p＝演到第幾步；什麼時候出現、走到哪，全部從 p 算
    steps: [
      { t: '邊長 10 的正方形，兩邊都縮短 3，變成邊長 7。面積剩多少？', v: { p: 1 }, ms: 3000, lin: ['p'] },
      { t: '先扣掉右邊一整條，用紅紙蓋住：10×3＝30。', v: { p: 2 }, ms: 2600, lin: ['p'] },
      { t: '下面那條也要扣 10×3＝30。右下角的 3×3 被蓋了兩層，扣了兩次！', v: { p: 3 }, ms: 2800, lin: ['p'] },
      { t: '100−30−30＝40，多扣了一次 9。補回來 40＋9＝49，就是 7×7。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '換成 a 和 b（a 比 b 大）：(a−b)^{2}＝a^{2}−2ab＋b^{2}。最後的「加」，是把多扣的補回來。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '常見的錯：(10−3)^{2} 寫成 10^{2}−3^{2}＝91。這樣只挖掉角落的 9，剩下 L 形，不是 7×7。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '這個 L 形的面積就是 10^{2}−3^{2}。沿虛線剪開，變成 10×7 和 3×7 兩塊。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '把 3×7 那塊轉過去接在右邊，變成 13×7＝91。所以 a^{2}−b^{2}＝(a＋b)(a−b)。', v: { p: 8 }, ms: 4400, lin: ['p'] },
      { t: '放在一起比：(x−3)^{2}＝x^{2}−6x＋9，有中間項；x^{2}−9＝(x＋3)(x−3)，沒有中間項。', v: { p: 9 }, ms: 5000, lin: ['p'] },
      { t: '平方差拿來算得快：52×48＝(50＋2)(50−2)＝2500−4＝2496。', v: { p: 10 }, ms: 4400, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const n = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - n + 1, out = n > 8 ? 0 : 1 - on(t, 0, 0.05);   // 第 n 步演到 t（0～1）；上一步的字先退場（第 9、10 步換新圖，直接換掉，不讓兩張疊著）
      // 一段式子從 x 開始寫，回寬度（go＝0 只量不畫）；次方自己排，離字母遠一點，六種字型都不會黏在一起
      const sup = (x, y, z, s, fill, go) => { let X = x, g = ''; const e = Math.max(29, Math.round(z * 0.7)); s.split(/\^\{(\d)\}/).forEach((q, i) => { if (!q) return; if (go) g += i % 2 ? h.math(X + 3, y - z * 0.42, q, { size: e, fill, anchor: 'start' }) : h.math(X, y, q, { size: z, fill, anchor: 'start' }); X += i % 2 ? h.mathW(q, e) + 4 : h.mathW(q, z); }); return go ? g : X - x; };
      // 一行字，(x, y)＝正中央；ps＝[[字, 顏色, 彈出 0～1], …]；同時彈的整行一起放大
      const row = (x, y, z, ps, op) => {
        const k0 = ps[0][2], w = ps.map(q => sup(0, 0, z, q[0])), g = z * 0.06; let X = x - (w.reduce((a, b) => a + b, 0) + g * (ps.length - 1)) / 2;
        if (k0 > 0 && k0 < 1 && ps.every(q => q[2] === k0)) return h.g(op, h.pop(x, y, k0, row(0, 0, z, ps.map(q => [q[0], q[1]]))));
        return h.g(op, ps.map((q, i) => { const c = X + w[i] / 2, s = (a, b) => sup(a - w[i] / 2, b, z, q[0], q[1], 1); X += w[i] + g; return q[2] == null || q[2] >= 1 ? s(c, y + z * 0.36) : h.pop(c, y, q[2], s(0, z * 0.36)); }).join(''));
      };
      const one = (x, y, z, w, col, k) => row(x, y, z, [[w, col, k]]);
      // 顏色跟 CA 一樣：整塊 a^{2} 紫、b×… 的長條藍、角落 b^{2} 橘；紅＝扣掉、綠＝剩下的 (a−b)^{2}
      const P = C.pur, B2 = C.blue, O = C.pri, NO = C.no, OK = C.ok, D = A - B, K1 = 28, X = 78, Y = 54;   // 圖比 key 放大：一格 28；右邊、下面留給括線
      const knife = (x, y, op) => h.g(op, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 4 }) + h.rect(-13, -94, 20, 42, { fill: NO, c: C.ink, w: 4, rx: 6 }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(18) scale(0.72)`);
      // 兩張紅紙拉開蓋上（i、j 0～1）、補回來的角落 f
      const sheets = (x, y, k, i, j, f) => [[x + D * k, y, B * k, A * k * i, i], [x, y + D * k, A * k * j, B * k, j]].map(q => h.rect(q[0], q[1], q[2], q[3], { fill: NO, op: 0.34 * on(q[4], 0, 0.02) }) + h.rect(q[0], q[1], q[2], q[3], { c: NO, w: 4, op: on(q[4], 0, 0.02) })).join('')
        + h.pop(x + (D + B / 2) * k, y + (D + B / 2) * k, f, h.rect(-B * k / 2, -B * k / 2, B * k, B * k, { fill: C.priL, c: O, w: 5 }));
      // L 形剪成兩塊：下面那塊先往右搬出來、轉 90 度、再往左靠上去（m 0～1），不會從別塊上面掃過去
      const ell = (x, y, k, gap, m) => {
        const a = E(m, 0, 0.38), b = E(m, 0.38, 0.78), c = E(m, 0.78, 1), px = x + (3.5 + 10 * a) * k + 12 * a - 0.4 * k * b + h.lerp(0, x + 11.5 * k - (x + 13.1 * k + 12), c), py = y + h.lerp(8.5 * k + gap, 3.5 * k, b), w = D * k / 2, ht = B * k / 2;
        return h.poly([[0, 0], [A, 0], [A, D], [0, D]].map(q => [x + q[0] * k, y + q[1] * k]), { fill: C.purL, c: P, w: 4 })
          + h.poly([[-w, -ht], [w, -ht], [w, ht], [-w, ht]].map(q => h.rot([px + q[0], py + q[1]], [px, py], 90 * b)), { fill: C.blueL, c: B2, w: 4 });
      };
      const L = A * K1, e = X + D * K1, f = Y + D * K1, m1 = X + D * K1 / 2, m2 = e + B * K1 / 2, n1 = Y + D * K1 / 2, n2 = f + B * K1 / 2, sq = h.rect(X, Y, L, L, { fill: C.purL, c: P, w: 4 });

      // 紅條的括線：跨滿整條 10（或 a），數字寫在圖外；補上角落以後也不會跟露出來的面積搞混
      const brR = (w, k) => h.g(k > 0 ? 1 : 0, h.path(`M${X + L + 8} ${Y}H${X + L + 17}V${Y + L}H${X + L + 8}`, { c: NO, w: 4 })) + one(X + L + 45, Y + L / 2, 40, w, NO, k);
      const brB = (w, k) => h.g(k > 0 ? 1 : 0, h.path(`M${X} ${Y + L + 8}V${Y + L + 17}H${X + L}V${Y + L + 8}`, { c: NO, w: 4 })) + one(X + L / 2, Y + L + 43, 40, w, NO, k);
      // 圖形；q＝這一步演到哪
      const pic = (m, q) => {
        if (m === 1) {
          const z = h.back(on(q, 0, 0.16)), l = X + h.lerp(A, D, E(q, 0.4, 0.66)) * K1, k = Y + h.lerp(A, D, E(q, 0.4, 0.66)) * K1;
          return h.rect(X + L * (1 - z) / 2, Y + L * (1 - z) / 2, L * z, L * z, { fill: C.purL, c: P, w: 4 }) + h.g(on(q, 0.38, 0.42), h.path(`M${l.toFixed(1)} ${Y}V${k.toFixed(1)}H${X}`, { c: OK, w: 6 }) + one(m1, n1, 52, '？', OK, on(q, 0.8, 0.92)));
        }
        if (m < 5) {
          const s1 = m > 2 ? 1 : E(q, 0.06, 0.5), s2 = m > 3 ? 1 : m > 2 ? E(q, 0.05, 0.45) : 0, fx = m === 4 ? on(q, 0.42, 0.52) : 0, g = m === 4 ? on(q, 0.64, 0.7) : 0;
          let s = sq + h.rect(X, Y, D * K1, D * K1, { fill: C.paper, op: g }) + sheets(X, Y, K1, s1, s2, fx) + h.rect(X, Y, D * K1, D * K1, { c: OK, w: 7 });
          s += brR('30', m > 2 ? 1 : on(q, 0.52, 0.64)) + (m > 2 ? brB('30', m > 3 ? 1 : on(q, 0.47, 0.57)) : '');
          if (m === 3 || (m === 4 && q < 0.42)) { const k = m > 3 ? 1 : on(q, 0.6, 0.72); s += h.rect(e, f, B * K1, B * K1, { c: NO, w: 9, op: k }) + one(m2, n2, 36, '2 次', C.ink, k); }
          return s + (m === 4 ? one(m2, n2, 50, '9', O, on(q, 0.5, 0.58)) + one(m1, n1, 72, '49', OK, on(q, 0.66, 0.76)) : '');
        }
        if (m === 5) {
          const a = E(q, 0.12, 0.26), b = E(q, 0.32, 0.46), g = on(q, 0.64, 0.7);
          return sq + h.rect(X, Y, D * K1, D * K1, { fill: C.paper, op: g }) + sheets(X, Y, K1, a, b, on(q, 0.54, 0.62)) + h.rect(X, Y, D * K1, D * K1, { c: OK, w: 7 })
            + brR('ab', on(q, 0.26, 0.32)) + brB('ab', on(q, 0.46, 0.52)) + one(m2, n2, 46, 'b^{2}', O, on(q, 0.58, 0.64)) + one(m1, n1, 50, '(a−b)^{2}', OK, on(q, 0.66, 0.74));
        }
        if (m === 6) {   // 只挖掉角落，剩 L 形
          const a = E(q, 0.14, 0.42), x = h.lerp(m2, 508, a), y = n2 + 22 * a;
          return h.poly([[X, Y], [X + L, Y], [X + L, f], [e, f], [e, Y + L], [X, Y + L]], { fill: C.purL, c: P, w: 4 }) + h.rect(e, f, B * K1, B * K1, { c: O, w: 4, dash: '9 8' }) + h.rect(x - B * K1 / 2, y - B * K1 / 2, B * K1, B * K1, { fill: C.priL, c: O, w: 5 }) + one(x, y, 50, '9', O, on(q, 0.05, 0.1)) + one(m1, n1, 72, '91', P, on(q, 0.46, 0.58));
        }
        if (m === 7) {
          const c = E(q, 0.1, 0.4), g = on(q, 0.42, 0.5), Lp = [[X, Y], [X + L, Y], [X + L, f], [e, f], [e, Y + L], [X, Y + L]];
          return ell(X, Y, K1, 14 * E(q, 0.42, 0.54), 0) + h.g(1 - g, h.poly(Lp, { fill: C.purL, c: P, w: 4 }) + h.line(X, f, e, f, { w: 4, dash: '10 9', op: on(q, 0.02, 0.06) }) + h.line(X, f, X + D * K1 * c, f, { w: 6, op: on(c, 0, 0.02) })) + knife(X + D * K1 * c, f, on(q, 0.03, 0.08) * (1 - on(q, 0.4, 0.48)))
            + one(X + L / 2, n1, 52, '10×7', P, on(q, 0.54, 0.62)) + one(m1, n2 + 14, 46, '3×7', B2, on(q, 0.62, 0.7));
        }
        if (m === 8) return ell(X, Y, K1, 14, on(q, 0.05, 0.54)) + one(X + L / 2, n1, 52, '10×7', P) + one(X + L + B * K1 / 2, n1, 34, '3×7', B2, on(q, 0.54, 0.62));
        if (m === 9) {   // 兩張小圖並排，各演一次
          const k = 16, y = 56, x1 = 100, x2 = 384, a = E(q, 0.08, 0.17), b = E(q, 0.18, 0.27), r = on(q, 0.5, 0.78), n = y + D * k / 2, g = on(q, 0.33, 0.38);
          return h.g(0.6 + 0.4 * on(q, 0, 0.05), h.rect(x1, y, A * k, A * k, { fill: C.purL, c: P, w: 4 }) + h.rect(x1, y, D * k, D * k, { fill: C.paper, op: g }) + sheets(x1, y, k, a, b, on(q, 0.27, 0.33)) + h.rect(x1, y, D * k, D * k, { c: OK, w: 5 }) + ell(x2, y, k, 0, r) + h.line(306, 20, 306, 380, { c: C.mute, w: 3, dash: '8 9' }))
            + one(x1 + D * k / 2, 30, 34, 'x−3', OK, on(q, 0.04, 0.1)) + one(x1 + (D + B / 2) * k, 30, 34, '3', NO, on(q, 0.04, 0.1)) + one(x1 - 42, n, 34, 'x−3', OK, on(q, 0.04, 0.1))
            + one(x2 + A * k / 2, 30, 34, 'x', P, on(q, 0.46, 0.52)) + one(x2 + (A + B / 2) * k, 30, 34, '3', B2, on(q, 0.78, 0.84)) + one(x2 - 38, n, 34, 'x−3', P, on(q, 0.78, 0.84));
        }
        // 52×48：右邊 2×48 那條轉到下面，變成 50×50 缺一個 2×2
        const k = 5, x = 92, a = E(q, 0.2, 0.46), w = P2 - Q2, c = [x + P2 * k, Y + P2 * k], o1 = 1 - on(q, 0.2, 0.24), n0 = on(q, 0.46, 0.54);
        return h.g(0.6 + 0.4 * on(q, 0, 0.05), h.rect(x, Y, P2 * k, w * k, { fill: C.purL, c: P, w: 4 }) + h.poly([[P2, 0], [P2 + Q2, 0], [P2 + Q2, w], [P2, w]].map(z => h.rot([x + z[0] * k, Y + z[1] * k], c, -90 * a)), { fill: B2, c: B2, w: 1 }))
          + h.rect(x + w * k, Y + w * k, Q2 * k, Q2 * k, { fill: C.priL, c: O, w: 4, op: n0 }) + lens(x + 49 * k, Y + 49 * k, on(q, 0.5, 0.6)) + one(x + 21 * k, 354, 40, '缺 2×2＝4', O, on(q, 0.58, 0.68))
          + h.g(o1, one(x + 26 * k, 28, 38, '50＋2', P, on(q, 0.05, 0.12)) + one(46, Y + 24 * k, 33, '50−2', P, on(q, 0.05, 0.12))) + one(x + 25 * k, 28, 42, '50', P, n0) + one(50, Y + 25 * k, 42, '50', P, n0);
      };
      // 放大鏡：把 (px, py) 的 2×2 缺角放大（1 格 22）
      const lens = (px, py, k) => {
        const r = 66, a = 22, q = Math.sqrt(r * r - a * a), x = 482, y = 324;
        return k > 0 ? h.circ(px, py, 13, { fill: 'none', c: C.ink, w: 4 }) + h.line(px + 13, py + 2, h.lerp(px + 13, x - r, k), h.lerp(py + 2, y - 6, k), { w: 4 }) + h.pop(x, y, k, h.circ(0, 0, r, { fill: C.okL })
          + h.path(`M${-q} ${-a}A${r} ${r} 0 0 1 ${a} ${-q}V${-a}Z`, { fill: C.purL, c: P, w: 3 }) + h.path(`M${-q} ${-a}H${-a}V${a}H${-q}A${r} ${r} 0 0 1 ${-q} ${-a}Z`, { fill: B2 })
          + h.rect(-a, -a, 2 * a, 2 * a, { fill: C.priL, c: O, w: 5 }) + h.math(0, 13, '4', { size: 36, fill: O }) + h.circ(0, 0, r, { fill: 'none', c: C.ink, w: 6 })) : '';
      };
      // 邊長：圖的上面和左邊
      const cutSide = (a, b, c, k, z) => one(m1, 28, z, a, OK, k) + one(m2, 28, z, b, c, k) + one(38, n1, a.length > 2 ? 36 : z, a, OK, k) + one(38, n2, z, b, c, k);
      const side = (m, q) => m === 1 ? h.g(1 - on(q, 0.38, 0.42), one(X + L / 2, 28, 42, '10', P, on(q, 0.08, 0.18)) + one(38, Y + L / 2, 42, '10', P, on(q, 0.08, 0.18))) + cutSide('7', '3', NO, on(q, 0.64, 0.74), 42)
        : m < 5 ? cutSide('7', '3', NO, 1, 42) : m === 5 ? cutSide('a−b', 'b', NO, on(q, 0.04, 0.12), 42) : m > 8 ? ''
        : one(X + L / 2, 28, 42, '10', P, m > 6 ? 1 : on(q, 0.05, 0.13)) + (m === 6 ? one(38, Y + L / 2, 42, '10', P, on(q, 0.05, 0.13)) : one(38, n1, 42, '7', P, m > 7 ? 1 : on(q, 0.46, 0.54))) + (m === 7 ? one(38, n2 + 14, 42, '3', B2, on(q, 0.46, 0.54)) : m === 8 ? one(X + L + B * K1 / 2, 28, 42, '3', B2, on(q, 0.54, 0.62)) : '');
      // 右邊（第 8 步在下面）的算式
      const num = (y, w, col, k, z) => one(612 - sup(0, 0, z || 50, w) / 2, y, z || 50, w, col, k), bar = (y, k) => h.line(490, y, 622, y, { w: 5, op: k });
      const say = (m, q) => {
        const R = m > 1 && m < 6 ? 535 : 508;   // 有括線的步往右讓一點
        if (m === 1) return one(R, 130, 46, '10−3＝7', OK, on(q, 0.68, 0.8)) + one(R, 226, 46, '剩多少？', C.ink, on(q, 0.84, 0.96));
        if (m === 2) return one(528, 72, 36, '10×3＝30', NO, on(q, 0.5, 0.62)) + num(154, '100', P, on(q, 0.05, 0.14)) + num(208, '−30', NO, on(q, 0.68, 0.8));
        if (m === 3) return one(528, 72, 36, '10×3＝30', NO) + num(154, '100', P) + num(208, '−30', NO) + num(262, '−30', NO, on(q, 0.5, 0.6)) + one(R, 330, 42, '角落 2 次', C.ink, on(q, 0.68, 0.8));
        if (m === 4) { const u = E(q, 0.32, 0.4), k = 1 - on(q, 0.27, 0.32); return h.g(k, num(154, '100', P) + num(208, '−30', NO) + num(262, '−30', NO)) + bar(292, on(q, 0.06, 0.1) * k) + num(h.lerp(334, 100, u), '40', C.ink, on(q, 0.08, 0.16)) + num(154, '＋9', O, on(q, 0.5, 0.58)) + bar(186, on(q, 0.62, 0.66)) + num(228, '49', OK, on(q, 0.66, 0.76), 60) + one(R, 316, 50, '＝7×7', OK, on(q, 0.8, 0.9)); }
        if (m === 5) {   // −ab、−ab 兩行合成 −2ab
          const k = E(q, 0.76, 0.82), two = on(q, 0.82, 0.88), r = (y, w, col, a0) => one(R, y, 50, w, col, on(q, a0, a0 + 0.06));
          return one(R, 74, 46, '(a−b)^{2}＝', OK, on(q, 0.9, 0.97)) + r(142, 'a^{2}', P, 0.05) + (two ? one(R, 222, 56, '−2ab', NO, two) : r(h.lerp(195, 222, k), '−ab', NO, 0.26) + h.g(1 - on(k, 0, 0.4), r(h.lerp(249, 222, k), '−ab', NO, 0.46))) + r(302, '＋b^{2}', O, 0.58);
        }
        if (m === 6) return one(R, 52, 44, '(10−3)^{2}', OK, on(q, 0.05, 0.13)) + one(R, 104, 42, '≠10^{2}−3^{2}', NO, on(q, 0.44, 0.56)) + one(R, 164, 42, '剩 L 形 91', P, on(q, 0.6, 0.7)) + one(R, 218, 42, '不是 7×7', OK, on(q, 0.76, 0.88));
        if (m === 7) return one(R, 110, 50, '10^{2}−3^{2}', C.ink, on(q, 0.05, 0.13)) + one(R, 192, 50, '＝10×7', P, on(q, 0.76, 0.86)) + one(R, 254, 50, '＋3×7', B2, on(q, 0.76, 0.86));
        if (m === 8) return one(320, 304, 44, '10^{2}−3^{2}＝13×7＝91', C.ink, on(q, 0.62, 0.72)) + one(320, 362, 44, 'a^{2}−b^{2}＝(a＋b)(a−b)', P, on(q, 0.78, 0.9));
        if (m === 9) return one(154, 252, 42, '(x−3)^{2}', OK, on(q, 0.04, 0.1)) + row(154, 304, 41, [['＝x^{2}', C.ink, on(q, 0.36, 0.42)], ['−6x', NO, on(q, 0.36, 0.42)], ['＋9', O, on(q, 0.36, 0.42)]]) + one(154, 360, 42, '有中間項', NO, on(q, 0.42, 0.48)) + one(474, 252, 42, 'x^{2}−9', P, on(q, 0.46, 0.52)) + one(474, 304, 36, '＝(x＋3)(x−3)', P, on(q, 0.8, 0.87)) + one(474, 360, 42, '沒有中間項', C.ink, on(q, 0.9, 0.97));
        return one(500, 50, 50, '52×48', C.ink, on(q, 0.05, 0.12)) + one(500, 108, 32, '＝(50＋2)(50−2)', P, on(q, 0.1, 0.2)) + row(500, 164, 46, [['＝2500', P, on(q, 0.62, 0.7)], ['−4', O, on(q, 0.62, 0.7)]]) + one(500, 222, 54, '＝2496', C.ink, on(q, 0.82, 0.92));
      };
      // 第 5、6 步舊圖先退；其他步的圖接著上一步繼續動
      const keep = [2, 3, 4, 7, 8].includes(n);
      return h.band(0, C.okL) + (n > 1 && out && !keep ? h.g(out, pic(n - 1, 1)) : '') + pic(n, t) + (n > 1 && out && !keep ? h.g(out, side(n - 1, 1)) : '') + side(n, t) + (n > 1 && out ? h.g(out, say(n - 1, 1)) : '') + say(n, t);
    },
    prac: [
      { q: '(x−5)^{2} 乘開是？', calc: { f: 'sq', b: 5 }, opts: ['x^{2}−25', 'x^{2}−10x−25', 'x^{2}−10x＋25', 'x^{2}−5x＋25'], ans: 2,
        why: '扣兩條 5x，再補回角落 25，是 x^{2}−10x＋25。x^{2}−25 是當成平方差；x^{2}−10x−25 多扣的沒補回來，還再減一次；x^{2}−5x＋25 只扣 1 條。' },
      { q: '用 (100−2)^{2} 算 98^{2}，答案是？', calc: { f: 'num', a: 100, b: 2 }, opts: ['9604', '9996', '9596', '9804'], ans: 0,
        why: '100^{2}−2×100×2＋2^{2}＝10000−400＋4＝9604。9996 是當成平方差；9596 最後該補回 4，卻又減 4；9804 只扣 1 條 200。' },
      { q: '用平方差算 103×97，答案是？', calc: { f: 'diff', a: 100, b: 3 }, opts: ['10009', '9991', '10000', '9409'], ans: 1,
        why: '(100＋3)(100−3)＝10000−9＝9991。10009 是把減寫成加；10000 是以為多 3、少 3 剛好抵消；9409 算成 97×97。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CB = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
