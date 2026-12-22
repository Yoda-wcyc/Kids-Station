/* anim/AT.js — 🎬 AT 科學記號（七上 1-4）：10 的樓梯一直往下走，走過 1 就是小數、次方變負的；小數點移一位＝走一階。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const EXP = [-3, -2, -1, 0, 1, 2, 3], NUM = ['0.001', '0.01', '0.1', '1', '10', '100', '1000'], X0 = 26, FL = 404;
  const neg = n => (n < 0 ? '−' : '') + Math.abs(n);
  // 小數點：digits 五個數字，from→to＝點在第幾個數字後面
  const BIG = { d: '45000', from: 5, to: 1, e: 4 }, SML = { d: '00032', from: 1, to: 4, e: -3 }, DW = 76, DX = 130;
  const CMP = [{ a: 9.1, e: 3 }, { a: 3.2, e: 4 }];
  // 樓梯（AS、AT、AX 三段同一份）：越右越高越大，一階寬 W、高 RISE；球停在哪一階就是哪個數
  const W = 84, RISE = 30, BASE = 80;
  const stair = (h, x0, floor) => {
    const top = i => floor - BASE - RISE * i, cx = i => x0 + (i + 0.5) * W, q = (a, c, b, t) => h.mix(h.mix(a, c, t), h.mix(c, b, t), t);
    const leg = (i, j) => { const u = Math.max(i, j); return [[cx(i), top(i) - 16], [(cx(i) + cx(j)) / 2, top(u) - 76], [cx(j), top(j) - 16]]; };
    const pos = p => { const i = Math.floor(p), [a, c, b] = leg(i, i + 1); return p === i ? a : q(a, c, b, p - i); };
    const P = a => a.map(n => Math.round(n * 10) / 10).join(' ');
    return { top, cx,
      col: (i, num, pow, o = {}) => h.g(o.op, h.rect(cx(i) - W / 2, top(i), W, floor - top(i), { fill: o.fill || h.C.paper, c: h.C.ink, w: 2.5 }) + h.math(cx(i), top(i) + 29, num, { size: 25, op: o.nop }) + (pow ? h.math(cx(i), top(i) + 68, pow, { size: 26, fill: o.c || h.C.blue, op: o.pop }) : '')),
      // 從第 a 階一階一階跳到 b（可以停在半路），lab(第幾跳)＝弧上的字
      walk: (a, b, lab, c, op) => { const d = b > a ? 1 : -1; let g = ''; for (let k = 0; k < Math.abs(b - a) - 0.001; k++) { const i = a + d * k, t = Math.min(1, Math.abs(b - a) - k), [s, m, e] = leg(i, i + d), n = q(s, m, e, t), L = h.dist(m, e), ux = (e[0] - m[0]) / L, uy = (e[1] - m[1]) / L;
        g += h.path(`M${P(s)}Q${P(h.mix(s, m, t))} ${P(n)}`, { c, w: 4 }) + h.poly([e, [e[0] - ux * 14 - uy * 8, e[1] - uy * 14 + ux * 8], [e[0] - ux * 14 + uy * 8, e[1] - uy * 14 - ux * 8]], { fill: c, op: t > 0.99 ? 1 : 0 }) + h.math(m[0], m[1] + 25, lab(k), { size: 25, fill: c, op: h.clamp01(t * 4 - 3) }); } return h.g(op, g); },
      ball: (p, c, op) => { const a = pos(p); return h.circ(a[0], a[1], 12, { fill: c, c: h.C.paper, w: 3, op }); }
    };
  };
  const S = {
    id: 'AT', title: '科學記號：每一格差 10 倍', icon: '🔭', H: 412,
    key: { exp: EXP, num: NUM, big: BIG, sml: SML, cmp: CMP, dw: DW, dx: DX, x0: X0, fl: FL, w: W, rise: RISE, base: BASE },
    v0: { p: 0 },
    steps: [
      { t: '這座樓梯每一階差 10 倍。從 1000 往下走，每下一階就除以 10：1000、100、10、1。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '到 1 還沒完，繼續除以 10：0.1、0.01、0.001。數字越來越小，可是都比 0 大。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: '用次方編號：1 是 10^{0}，上一階加 1，下一階減 1。10^{−3} 是 0.001，很小，但不是負數。', v: { p: 3 }, ms: 3200, lin: ['p'] },
      { t: '45000 每除以 10，小數點往左移一位。除 4 次變成 4.5，再乘回來：4.5×10^{4}。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '0.0032 每乘 10，小數點往右移一位。乘 3 次變成 3.2，再除回來：3.2×10^{−3}。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '45×10^{3} 也是 45000，但不算科學記號。前面的數要在 1 以上、不到 10，所以寫 4.5×10^{4}。', v: { p: 6 }, ms: 3400, lin: ['p'] },
      { t: '比大小先看次方，不要只看 9.1＞3.2。3.2×10^{4} 高一階：32000 比 9100 大。', v: { p: 7 }, ms: 3400, lin: ['p'] }
    ],
    draw(v, h) {
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；on(a, b)＝第 a～b 步才出現
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), on = (a, b) => c1(T(a) * 6 - (a > 1 ? 1 : 0)) * c1(1 - T(b + 1) * 6);
      const X = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), Q = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 30 }, o));
      let s = '', g, o;

      // ①②③ 10 的樓梯
      o = on(1, 3);
      if (o > 0) {
        const st = stair(h, X0, FL), b = 6 - 3 * seg(1, 0.08, 0.92) - 3 * seg(2, 0.08, 0.92), t3 = T(3), off = c1(1 - t3 * 6);
        g = NUM.map((n, i) => { const e = EXP[i], k = seg(3, 0.2 + 0.2 * Math.abs(e), 0.32 + 0.2 * Math.abs(e)); return st.col(i, n, `10^{${neg(e)}}`, { op: c1((i - b + 1) * 3), fill: t3 > 0 ? (k > 0.5 && (e > 0 ? C.priL : e < 0 ? C.blueL : C.okL)) : Math.round(b) === i && C.priL, pop: k, c: e > 0 ? C.pri : e < 0 ? C.blue : C.ok }); }).join('');
        g += st.walk(6, b, () => '÷10', C.pri, off) + st.ball(b, C.pri, off) + h.g(off, X(170, 66, '每下一階', 32) + Q(170, 112, '÷10', 38, { fill: C.pri }));
        g += h.g(seg(3, 0.42, 0.52), X(150, 176, '往下走，比 1 小', 27, { fill: C.blue }) + X(150, 214, '次方是負的', 27, { fill: C.blue }) + X(330, 74, '往上走，比 1 大', 27, { fill: C.pri }) + X(330, 112, '次方是正的', 27, { fill: C.pri }));
        s += h.g(o, g);
      }

      // ④⑤ 小數點一次跳一位
      const move = (n, K, op) => {
        const d = K.to > K.from ? 1 : -1, N = Math.abs(K.to - K.from), at = seg(n, 0.24, 0.72) * N, bx = j => DX + DW * j, PY = 108, lead = i => d > 0 ? i < K.to - 1 : i > K.to && K.d[i] === '0', gone = seg(n, 0.72, 0.78), lab = d > 0 ? '×10' : '÷10';
        const u = K.d.slice(0, K.from) + (K.from < 5 ? '.' + K.d.slice(K.from) : ''), c = K.d.replace(/^0+/, '').replace(/0+$/, ''), m = c[0] + '.' + c.slice(1), ten = K.e > 0 ? '1' + '0'.repeat(K.e) : '0.' + '0'.repeat(-K.e - 1) + '1';
        let q = [...K.d].map((x, i) => h.rect(bx(i) + 4, 24, DW - 8, 80, { fill: lead(i) && gone > 0.5 ? C.paper : C.blueL, c: lead(i) && gone > 0.5 ? C.mute : C.blue, w: 2.5, rx: 8, dash: lead(i) && gone > 0.5 ? '6 5' : '' }) + X(bx(i) + DW / 2, 82, x, 50, { op: lead(i) ? 1 - gone : 1 })).join('');
        for (let k = 0; k < Math.ceil(at - 1e-9); k++) { const t = Math.min(1, at - k), a = [bx(K.from + d * k), PY + 12], e = [a[0] + d * DW, PY + 12], mid = [(a[0] + e[0]) / 2, PY + 66], w = h.mix(h.mix(a, mid, t), h.mix(mid, e, t), t), cc = h.mix(a, mid, t); q += h.path(`M${a.join(' ')}Q${cc.map(z => z.toFixed(1)).join(' ')} ${w.map(z => z.toFixed(1)).join(' ')}`, { c: C.pri, w: 4 }) + Q(mid[0], PY + 68, lab, 25, { fill: C.pri, op: c1(t * 4 - 3) }); }
        const f = at % 1, px = bx(K.from + d * at), py = PY - 4 + 26 * 4 * f * (1 - f);
        q += h.circ(px, py, 11, { fill: C.no, c: C.paper, w: 3 });
        q += X(320, 226, d > 0 ? `往右 ${N} 位，乘了 ${N} 次 10` : `往左 ${N} 位，除了 ${N} 次 10`, 28, { op: seg(n, 0.72, 0.8) });
        q += h.g(seg(n, 0.82, 0.92), h.rect(90, 250, 460, 140, { fill: C.okL, c: C.ok, w: 3, rx: 14 }) + Q(320, 304, `${u}＝${m}×${ten}`, 34) + Q(320, 366, `＝${m}×10^{${neg(K.e)}}`, 40, { fill: C.ok }));
        return h.g(op, q);
      };
      if (on(4, 4) > 0) s += move(4, BIG, on(4, 4));
      if (on(5, 5) > 0) s += move(5, SML, on(5, 5));

      // ⑥ 前面的數要在 1 以上、不到 10
      o = on(6, 6);
      if (o > 0) {
        const L = h.axis(60, 570, 232, 0, 50), t = seg(6, 0.42, 0.78), x = h.lerp(45, 4.5, t), end = seg(6, 0.8, 0.9);
        g = h.rect(170, 14, 300, 66, { fill: C.noL, c: C.no, w: 3, rx: 12 }) + Q(320, 60, '✗ 45×10^{3}', 36, { fill: C.no });
        g += h.rect(L.x(1), 148, L.x(10) - L.x(1), 84, { fill: C.okL, c: C.ok, w: 2.5 }) + X(56, 132, '1 以上、不到 10', 26, { anchor: 'start', fill: C.ok }) + L.draw({ step: 10 });
        g += L.dot(x, t < 0.02 ? '45' : t > 0.98 ? '4.5' : '', { c: t > 0.98 ? C.ok : C.no, size: 30, dy: -22 });
        g += h.g(seg(6, 0.3, 0.4), Q(400, 176, t > 0.98 ? '÷10 進來了' : '太大，÷10', 28, { fill: t > 0.98 ? C.ok : C.no }));
        g += h.g(end, X(320, 308, '前面 ÷10，後面 ×10，大小不變', 28) + h.rect(150, 328, 340, 68, { fill: C.okL, c: C.ok, w: 3, rx: 12 }) + Q(320, 376, '✓ 4.5×10^{4}', 38, { fill: C.ok }));
        s += h.g(o, g);
      }

      // ⑦ 比大小：先看站在哪一階
      o = on(7, 7);
      if (o > 0) {
        const st = stair(h, 194, 294), a = seg(7, 0.2, 0.4), b = 2 * seg(7, 0.42, 0.72), f = seg(7, 0.76, 0.84), z = seg(7, 0.88, 0.96), [A1, B1] = CMP, w = K => `${K.a}×10^{${K.e}}`, full = K => String(Math.round(K.a * 10) * Math.pow(10, K.e - 1));
        g = [2, 3, 4].map((e, i) => st.col(i, '1' + '0'.repeat(e), `10^{${e}}`, { fill: i === 1 && a > 0.9 ? C.blueL : i === 2 && b > 1.9 ? C.priL : 0, c: C.ink })).join('') + st.ball(a, C.blue, 1) + st.ball(b, C.pri, c1(b * 8));
        g += Q(186, st.top(1) - 14, w(A1), 30, { fill: C.blue, op: seg(7, 0.36, 0.42) }) + Q(500, st.top(2) - 6, w(B1), 30, { fill: C.pri, op: seg(7, 0.68, 0.74) });
        g += X(320, 44, '只看 9.1＞3.2，就選錯了', 28, { fill: C.no }) + h.g(f, Q(170, 336, `${w(A1)}＝${full(A1)}`, 30, { fill: C.blue }) + Q(472, 336, `${w(B1)}＝${full(B1)}`, 30, { fill: C.pri }));
        g += h.g(z, h.rect(180, 350, 280, 54, { fill: C.okL, c: C.ok, w: 3, rx: 12 }) + Q(320, 389, `${full(A1)}＜${full(B1)}`, 34));
        s += h.g(o, g);
      }
      return s;
    },
    prac: [
      { q: '0.00056＝5.6×10 的幾次方？', calc: { f: 'exp', n: '0.00056', a: '5.6' }, opts: ['4', '−5', '−3', '−4'], ans: 3,
        why: '小數點往右移 4 位才變成 5.6，乘了 4 次 10，要除回來，所以是 −4。4 是忘了負號；−5 是數到最後一位的 6；−3 是只數小數點後面有幾個 0。' },
      { q: '3700000 寫成科學記號是？', calc: { f: 'sci', n: 3700000 }, opts: ['3.7×10^{6}', '37×10^{5}', '3.7×10^{5}', '3.7×10^{−6}'], ans: 0,
        why: '小數點往左移 6 位變成 3.7，所以是 3.7×10^{6}。37×10^{5} 前面的數超過 10；3.7×10^{5} 是只數後面有幾個 0；3.7×10^{−6} 是方向弄反，變成很小的數。' },
      { q: '哪一個數最大？', calc: { f: 'max', v: [[9.6, -3], [2.1, -2], [8.7, -4]] }, opts: ['9.6×10^{−3}', '2.1×10^{−2}', '8.7×10^{−4}'], ans: 1,
        why: '先比次方：−2 比 −3、−4 大，所以 2.1×10^{−2}＝0.021 最大。選 9.6×10^{−3} 是只看前面的數，它只有 0.0096；選 8.7×10^{−4} 是把 −4 看成比 −2 大，它只有 0.00087。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AT = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
