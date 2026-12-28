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
    const leg = (i, j) => { const u = Math.max(i, j); return [[cx(i), top(i) - 18], [(cx(i) + cx(j)) / 2, top(u) - 80], [cx(j), top(j) - 18]]; };
    const P = a => a.map(n => Math.round(n * 10) / 10).join(' ');
    // 字彈出來；彈完就是普通的字。flat＝放大就好、不彈過頭（旁邊還有字的時候）
    const say = (x, y, p, s, size, fill, flat) => { const o = { size, fill }, f = /\^/.test(s) || flat ? h.math : h.text, m = size * 0.35; return p <= 0 ? '' : p >= 1 ? f(x, y, s, o) : flat ? h.g(h.clamp01(p * 3), f(0, m, s, o), `translate(${x.toFixed(1)} ${(y - m).toFixed(1)}) scale(${(0.6 + 0.4 * p).toFixed(3)})`) : h.pop(x, y - m, p, f(0, m, s, o)); };
    return { top, cx, say,
      // 一條算式：[式子, 顏色, 彈出來多少] 一塊一塊接下去
      line: (x, y, size, ps) => ps.map(([s, fill, p = 1]) => { const w = h.mathW(s, size); x += w + 2; return say(x - w / 2 - 2, y, p, s, size, fill, 1); }).join(''),
      // 一階：up 0→1＝從地底升上來；數字太寬就壓窄一點。pow＝'2^{3}'，太寬的寫成 ['10', '−3']（底數、次方分開排）；wide＝往左多寬
      col: (i, num, pow, o = {}) => { const up = o.up == null ? 1 : o.up, e = o.wide || 0, x = cx(i) - e / 2, y = top(i) + (1 - up) * (floor - top(i)), k = Math.min(1, (80 + e) / h.mathW(num, 34)), p = o.pop == null ? 1 : o.pop, c = o.c || h.C.blue, w = Array.isArray(pow) && [h.mathW(pow[0], 32), h.mathW(pow[1], 30)]; return up <= 0 ? '' : h.rect(cx(i) - W / 2 - e, y, W + e, floor - top(i), { fill: o.fill || h.C.paper, c: h.C.ink, w: 3.5 }) + h.g(y < 370 ? 1 : 0, h.math(x, y + 30, num, { size: 34 }), k < 1 && `translate(${(x * (1 - k)).toFixed(2)} 0) scale(${k.toFixed(4)} 1)`) + (y > 326 ? '' : w ? say(x - w[1] / 2 - 1, y + 70, p, pow[0], 32, c, 1) + say(x + w[0] / 2 + 1, y + 57, p, pow[1], 30, c, 1) : say(x, y + 72, p, pow, 42, c, 1)); },
      // t 0→1 跳 n 階，每一階停一下
      hops: (n, t) => { const i = Math.floor(n * t + 1e-9); return Math.min(n, i + Math.min(1, (n * t - i) * 1.35)); },
      // 從第 a 階一階一階跳到 b（可以停在半路），lab(第幾跳)＝弧上的字，或 [字, 彈出來多少]
      walk: (a, b, lab, c, op) => { const d = b > a ? 1 : -1; let g = ''; for (let k = 0; k < Math.abs(b - a) - 0.001; k++) { const i = a + d * k, t = Math.min(1, Math.abs(b - a) - k), [s, m, e] = leg(i, i + d), n = q(s, m, e, t), L = h.dist(m, e), ux = (e[0] - m[0]) / L, uy = (e[1] - m[1]) / L, [w, p] = [].concat(lab(k), 1);
        g += h.path(`M${P(s)}Q${P(h.mix(s, m, t))} ${P(n)}`, { c, w: 5 }) + h.poly([e, [e[0] - ux * 17 - uy * 10, e[1] - uy * 17 + ux * 10], [e[0] - ux * 17 + uy * 10, e[1] - uy * 17 - ux * 10]], { fill: c, op: t > 0.99 ? 1 : 0 }) + say(m[0], m[1] + 27, Math.min(p, h.clamp01(t * 3 - 1.4) * 1.0001), w, 34, c); } return h.g(op, g); },
      ball: (p, c, up = 1) => { const i = Math.floor(p), [a, m, b] = leg(i, i + 1), z = p === i ? a : q(a, m, b, p - i); return up <= 0 ? '' : h.circ(z[0], z[1] + (1 - up) * (floor - top(i)), 15, { fill: c, c: h.C.ink, w: 3.5 }); }
    };
  };
  const S = {
    id: 'AT', title: '科學記號：每一格差 10 倍', icon: '🔭', H: 400, look: 2,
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
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；out(n)＝第 n 步一開始就退場
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), out = n => 1 - seg(n, 0, 0.05), ez = t => t * t * (3 - 2 * t);
      const st = stair(h, X0, FL), { say, line, hops } = st;
      let s = h.band(-60, C.purL);

      // ①②③ 10 的樓梯：比 1 大的橘、1 綠、比 1 小的藍
      if (v.p < 3.1) {
        const b = 6 - hops(3, seg(1, 0.06, 0.94)) - hops(3, seg(2, 0.06, 0.9)), up = 1 - ez(seg(4, 0, 0.09)), hi = hops(3, seg(3, 0.2, 0.44)), lo = hops(3, seg(3, 0.48, 0.72)), tone = e => e > 0 ? 'pri' : e < 0 ? 'blue' : 'ok';
        s += NUM.map((x, i) => { const e = EXP[i], k = e ? c1(((e > 0 ? hi : lo) - Math.abs(e) + 0.25) * 4) : seg(3, 0.06, 0.14); return st.col(i, x, ['10', neg(e)], { wide: i ? 0 : 22, up: up * c1((i - b + 1) * 3), fill: T(3) > 0 ? k > 0.5 && C[tone(e) + 'L'] : Math.round(b) === i && C[tone(e) + 'L'], pop: k, c: C[tone(e)] }); }).join('');
        s += h.g(out(3), st.walk(6, Math.max(3, b), () => '÷10', C.pri) + (b < 3 ? st.walk(3, b, () => '÷10', C.blue) : '')) + (T(3) < 0.05 ? h.g(out(3), st.ball(b, b < 3 ? C.blue : C.pri)) : '');
        s += h.g(out(2), say(122, 62, 1, '每下一階', 42) + say(122, 128, seg(1, 0.02, 0.1), '÷10', 60, C.pri));
        s += h.g(out(3), say(118, 62, seg(2, 0.055, 0.14), '越來越小', 42) + say(122, 122, seg(2, 0.88, 0.98), '都比 0 大', 42, C.blue));
        s += h.g(out(4), st.walk(3, 3 + hi, () => ['', 0], C.pri) + st.walk(3, 3 - lo, () => ['', 0], C.blue) + say(420, 118, c1(hi * 2 - 1), '次方＋1', 34, C.pri) + say(166, 200, c1(lo * 2 - 1), '次方−1', 34, C.blue) + h.g(1 - seg(3, 0.74, 0.78), say(110, 66, seg(3, 0.055, 0.14), '10^{0}＝1', 56, C.ok)) + line(30, 66, 54, [['10^{−3}', C.blue, seg(3, 0.78, 0.86)], ['＝0.001', C.blue, seg(3, 0.81, 0.89)]]) + say(148, 126, seg(3, 0.91, 1), '不是負數', 42));
      }

      // ④⑤ 小數點一次跳一位，下面數跳了幾次
      const move = (n, K, k) => {
        const d = K.to > K.from ? 1 : -1, N = Math.abs(K.e), at = hops(N, seg(n, 0.16, 0.66)), bx = j => DX + DW * j, PY = 118, lead = i => d > 0 && i < K.to - 1, gone = seg(n, 0.67, 0.72), lab = d > 0 ? '×10' : '÷10';
        const u = K.d.slice(0, K.from) + (K.from < 5 ? '.' + K.d.slice(K.from) : ''), c = K.d.replace(/^0+/, '').replace(/0+$/, ''), m = c[0] + '.' + c.slice(1);
        let q = [...K.d].map((x, i) => { const p = seg(n, 0.04 + 0.015 * i, 0.09 + 0.015 * i); return h.g(lead(i) ? 1 - 0.45 * gone : 1, h.pop(bx(i) + DW / 2, 66, p, h.rect(-DW / 2 + 3, -46, DW - 6, 92, { fill: lead(i) && gone > 0.5 ? 'none' : C.paper, c: C.ink, w: 4, rx: 10, dash: lead(i) && gone > 0.5 ? '8 7' : '' }) + h.text(0, 22, x, { size: 62 }))); }).join('');
        for (let j = 0; j < Math.ceil(at - 1e-9); j++) { const t = Math.min(1, at - j), a = [bx(K.from + d * j), PY + 12], e = [a[0] + d * DW, PY + 12], mid = [(a[0] + e[0]) / 2, PY + 74], w = h.mix(h.mix(a, mid, t), h.mix(mid, e, t), t), cc = h.mix(a, mid, t), f = p => p.map(z => z.toFixed(1)).join(' '); q += h.path(`M${f(a)}Q${f(cc)} ${f(w)}`, { c: C[k], w: 5 }) + say(mid[0], PY + 80, c1(t * 3 - 1.4) * 1.0001, lab, 34, C[k]); }
        const f = at % 1;
        q += h.circ(bx(K.from + d * at), PY - 6 + 136 * f * (1 - f), 14, { fill: C.no, c: C.ink, w: 3.5, op: seg(n, 0.1, 0.14) });
        const z = 60, w = h.mathW(`${u}＝${m}×10^{${neg(K.e)}}`, z);
        q += Math.floor(at) ? say(320, 262, Math.min(1, 0.7 + 1.2 * (at >= N ? 1 : f)), `${lab} 做 ${Math.floor(at)} 次`, 44, C[k], 1) : '';
        return q + line(   // 「＝」後面整串一起出，中途才不會是錯的等式
          320 - w / 2, 356, z, [[u, 0, seg(n, 0.08, 0.15)]].concat([['＝', 0], [m, C.ok], ['×10', 0], [`^{${neg(K.e)}}`, C[k]]].map(([a, c]) => [a, c, seg(n, 0.76, 0.86)])));
      };
      if (v.p > 3 && v.p < 4.1) s += h.g(out(5), move(4, BIG, 'pri'));
      if (v.p > 4 && v.p < 5.1) s += h.g(out(6), move(5, SML, 'blue'));

      // ⑥ 前面的數要走進「1 以上、不到 10」的綠色區
      if (v.p > 5 && v.p < 6.1) {
        const L = h.axis(60, 570, 262, 0, 50), t = ez(seg(6, 0.42, 0.7)), x = h.lerp(45, 4.5, t), y = 262 - 150 * t * (1 - t), done = t >= 1, F = (m, e, c, p, r, q) => line(320 - h.mathW(`${m}×10^{${e}} ${r}`, 60) / 2, 72, 60, [[m, c, p], ['×10', 0, p], [`^{${e}}`, C.pri, p], [' '], [r, c, q]]);
        s += h.g(out(7), h.g(1 - seg(6, 0.42, 0.46), F('45', 3, C.no, seg(6, 0.05, 0.12), ' ', 0) + say(320, 372, seg(6, 0.24, 0.32), '不算科學記號 ✗', 40, C.no)) + F('4.5', 4, C.ok, seg(6, 0.72, 0.82), '✓', seg(6, 0.9, 1))
          + h.rect(L.x(1), 176, L.x(10) - L.x(1), 86, { fill: C.okL, op: seg(6, 0.12, 0.2) }) + h.seg([L.x(1), 176], [L.x(1), 262], { c: C.ok, w: 6, op: seg(6, 0.12, 0.2) }) + h.seg([L.x(10), 176], [L.x(10), 262], { c: C.ok, w: 5, dash: '7 10', op: seg(6, 0.12, 0.2) })
          + say(170, 154, seg(6, 0.16, 0.26), '1 以上、不到 10', 36, C.ok) + L.draw({ step: 10, size: 34, op: seg(6, 0.045, 0.08) })
          + h.circ(L.x(x), y, 14, { fill: done ? C.ok : C.no, c: C.ink, w: 3.5, op: seg(6, 0.04, 0.1) }) + (t < 0.02 ? say(L.x(45), 230, seg(6, 0.08, 0.16), '45', 42, C.no) : done ? say(L.x(4.5) + 8, 230, seg(6, 0.72, 0.8), '4.5', 40, C.ok) : '')
          + say(320, 372, seg(6, 0.46, 0.56), '前面 ÷10，後面 ×10', 40));
      }

      // ⑦ 次方決定站在哪一階，前面的數大也沒用
      if (v.p > 6) {
        const [A1, B1] = CMP, full = K => String(Math.round(K.a * 10) * Math.pow(10, K.e - 1)), land = [ez(seg(7, 0.32, 0.44)), ez(seg(7, 0.5, 0.62))], up = ez(seg(7, 0.04, 0.16)), key = (K, i, c) => { const x = 185 + 270 * i, z = 50, y = h.lerp(128, 268 - 76 * i, land[i]); return line(x - h.mathW(`${K.a}×10^{${K.e}}`, z) / 2, y, z, [[String(K.a), c, seg(7, 0.055, 0.13)], ['×10', c, seg(7, 0.055, 0.13)], [`^{${K.e}}`, c, seg(7, 0.055, 0.13)]]); };
        s += CMP.map((K, i) => { const top = 290 - 76 * i; return h.rect(50 + 270 * i, h.lerp(FL, top, up), 270, FL - top, { fill: land[i] >= 1 ? C[i ? 'priL' : 'blueL'] : C.paper, c: C.ink, w: 4 }) + (up >= 1 ? h.g(1, say(185 + 270 * i, top + 62, 1, `10^{${K.e}}`, 48)) : ''); }).join('');
        s += key(A1, 0, C.blue) + key(B1, 1, C.pri);
        s += h.g(1 - seg(7, 0.72, 0.76), say(320, 58, seg(7, 0.12, 0.2), '只看 9.1＞3.2 ✗', 46, C.no));
        s += line(320 - h.mathW(`${full(A1)}＜${full(B1)}`, 60) / 2, 66, 60, [[full(A1), C.blue, seg(7, 0.76, 0.84)], ['＜', 0, seg(7, 0.9, 1)], [full(B1), C.pri, seg(7, 0.82, 0.9)]]);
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
