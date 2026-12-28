/* anim/AS.js — 🎬 AS 次方和負號（七上 1-4）：細胞每次變 2 倍＝在樓梯上一階乘 2，倒著走到 1 就是 0 次方；再看括號有沒有把負號包進去。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const B = 2, E = 3, NUM = [0, 1, 2, 3].map(i => Math.pow(B, i)), M = 3, X0 = 278, FL = 404;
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
    id: 'AS', title: '次方和負號：括號有沒有包進去', icon: '🧊', H: 400, look: 2,
    key: { b: B, e: E, num: NUM, m: M, x0: X0, fl: FL, w: W, rise: RISE, base: BASE },
    v0: { p: 0 },
    steps: [
      { t: '1 個細胞，每分裂一次就變 2 倍：1、2、4、8。右邊的樓梯，每上一階也是乘 2。', v: { p: 1 }, ms: 3600, lin: ['p'] },
      { t: '從 1 開始，乘了 3 次 2，得到 8。寫成 2^{3}＝8，右上角的 3 叫次方，就是乘了幾次。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '別算成 2×3！2×3＝6 是 3 個 2 加起來，2^{3} 是 3 個 2 乘起來，等於 8。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '倒著走，每下一階就除以 2：8、4、2、1。走回 1，一次都沒乘，所以 2^{0}＝1，不是 0。', v: { p: 4 }, ms: 3800, lin: ['p'] },
      { t: '再看負號。(−3)^{2} 的括號把負號一起包住，整包乘 2 次：(−3)×(−3)＝9。', v: { p: 5 }, ms: 2800, lin: ['p'] },
      { t: '−3^{2} 沒有括號，只有 3 乘 2 次。先算 3×3＝9，最後才加負號，是 −9。', v: { p: 6 }, ms: 3000, lin: ['p'] },
      { t: '框起來的才是被乘的數。負號在框裡是 9，在框外是 −9，差很多！', v: { p: 7 }, ms: 2600, lin: ['p'] },
      { t: '(−2)^{3} 包了 3 個負號。前兩個相乘變成 4，再乘一個 −2，答案是 −8。', v: { p: 8 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      // 只有一個變數 p＝演到第幾步：T(n)＝第 n 步演了多少；seg＝那一步裡的一小段；out(n)＝第 n 步一開始就退場
      const C = h.C, c1 = h.clamp01, T = n => c1(v.p - n + 1), seg = (n, a, b) => c1((T(n) - a) / (b - a)), out = n => 1 - seg(n, 0, 0.05), ez = t => t * t * (3 - 2 * t);
      const st = stair(h, X0, FL), { say, line, hops } = st, n = Math.min(8, Math.max(1, Math.ceil(v.p)));
      // 細胞：L＝分裂了幾次（可以停在半路），每一顆從上一代的位置分開
      const cell = (x, y, c) => h.circ(x, y, 24, { fill: c === C.no ? C.noL : C.okL, c, w: 4 }) + h.circ(x, y, 7, { fill: c });
      const spot = (L, j) => { const b = i => (j >> (L - i)) & 1 ? 1 : -1; return [L > 0 ? b(1) * 52 + (L > 2 ? b(3) * 26 : 0) : 0, L > 1 ? b(2) * 28 : 0]; };
      const cells = (x, y, k) => { const L = Math.ceil(k - 1e-9), f = 1 - (L - k); let g = ''; for (let j = 0; j < Math.pow(2, L); j++) { const a = L ? h.mix(spot(L - 1, j >> 1), spot(L, j), f) : [0, 0]; g += cell(x + a[0], y + a[1], C.ok); } return g; };
      const dish = (x, y, c) => h.circ(x, y, 118, { fill: C.paper, c: C.ink, w: 4 }) + h.circ(x, y, 109, { fill: 'none', c, w: 4 });
      let s = h.band(-60, C.purL);

      if (v.p < 4.1) {
        // ①②④ 培養皿和樓梯；③ 培養皿移到右邊，跟「加 3 次」比
        const back = n > 3, c = back ? E - hops(E, seg(4, 0.28, 0.8)) : hops(E, seg(1, 0.1, 0.92)), up = back ? ez(seg(4, 0.15, 0.25)) * (1 - ez(seg(5, 0, 0.09))) : 1 - ez(seg(3, 0, 0.1)), D = h.mix([138, 262], [480, 205], back ? 1 - ez(seg(4, 0.04, 0.16)) : ez(seg(3, 0.02, 0.15)));
        const pc = back ? C.blue : C.pri;
        s += NUM.map((x, i) => st.col(i, String(x), `${B}^{${i}}`, { up: up * (back ? 1 : c1((c - i + 1) * 3)), fill: Math.round(c) === i && (back ? C.blueL : C.priL), pop: i ? (back ? 1 : seg(2, 0.74 + 0.03 * i, 0.82 + 0.03 * i)) : seg(4, 0.81, 0.87) })).join('');
        s += h.g(back ? out(5) : out(3), st.walk(back ? E : 0, c, () => back ? '÷2' : '×2', pc)) + st.ball(c, pc, up);
        s += h.g(out(5), dish(D[0], D[1], C.ok) + cells(D[0], D[1], c));
        s += h.g(back ? seg(4, 0.16, 0.2) * out(5) : out(3), say(138, 122, 1, `${Math.pow(2, back ? Math.ceil(c - 1e-6) : Math.floor(c + 1e-6))} 個細胞`, 40));
        s += h.g(out(2), say(440, 62, 1, '每次變 2 倍', 44));
        // ② ×2 從樓梯一個一個飛上去排成算式
        s += h.g(out(3), say(166, 58, seg(2, 0.05, 0.12), '1', 48) + [0, 1, 2].map(k => { const t = ez(seg(2, 0.1 + 0.15 * k, 0.24 + 0.15 * k)), a = h.mix([st.cx(k) + W / 2, st.top(k + 1) - 53], [219 + 77 * k, 58], t); return h.g(c1(t * 5 - 0.3), say(a[0], a[1], 1, '×2', Math.round(h.lerp(34, 48, t)), C.pri)); }).join('') + say(454, 58, seg(2, 0.56, 0.64), '＝8', 48));
        s += h.g(out(3), line(284, 134, 56, [['2', 0], ['^{3}', C.pri], ['＝8', 0]].map(([a, k]) => [a, k, seg(2, 0.68, 0.78)])) + say(542, 134, seg(2, 0.84, 0.94), '乘 3 次', 38, C.pri));
        // ③ 左邊：一次加 2 顆，加 3 次
        const L = h.g(out(4), h.pop(160, 205, seg(3, 0.13, 0.22), dish(0, 0, C.no)) + [0, 1, 2].map(i => { const t = ez(seg(3, 0.2 + 0.15 * i, 0.3 + 0.15 * i)); return h.g(c1(t * 3), [-28, 28].map(x => cell(160 + x - 50 * (1 - t), 205 + 56 * (i - 1), C.no)).join('')); }).join(''));
        s += L + h.g(out(4), line(38, 62, 46, [['2^{3}＝2×3'], [' '], ['✗']].map(([a]) => [a, C.no, seg(3, 0.05, 0.14)])) + line(413, 62, 52, [['2^{3}'], [' '], ['✓']].map(([a]) => [a, C.ok, seg(3, 0.12, 0.2)])));
        s += h.g(out(4), line(41, 374, 44, [['2', 0.28], ['＋2', 0.43], ['＋2', 0.58], ['＝6', 0.7]].map(([a, t]) => [a, C.no, seg(3, t, t + 0.07)])) + say(480, 374, seg(3, 0.82, 0.92), '2×2×2＝8', 44, C.ok));
        // ④ 8→4→2→1，最後 2 的 0 次方
        s += h.g(back ? out(5) : 0, NUM.map((x, i) => say(140 + 120 * (E - i), 60, i === E ? seg(4, 0.045, 0.11) : c1((i - c) * 8 + 1), String(x), 50, i ? 0 : C.blue) + (i < E && c < i + 0.5 ? h.arrow([140 + 120 * (E - i) - 86, 43], [140 + 120 * (E - i) - 32, 43], { c: C.blue, w: 6, s: 17 }) : '')).join('') + line(284, 134, 56, [['2^{0}', C.blue, seg(4, 0.84, 0.91)], ['＝1', C.blue, seg(4, 0.86, 0.93)]]) + say(548, 134, seg(4, 0.93, 1), '不是 0', 38));
      }

      // ⑤～⑧ 框起來的才是被乘的數：橘框連負號一起包，藍框只包 3；負號一律紅色
      const inn = (k, d) => k === 'pri' ? [['(', 0], ['−', C.no], [d, 0], [')', 0]] : [[d, 0]];
      const blk = (x, y, k, d, z, w, ht) => h.rect(x - w / 2, y - ht / 2, w, ht, { fill: C[k + 'L'], c: C[k], w: 5, rx: 14 }) + (q => line(x - q.reduce((a, r) => a + h.mathW(r[0], z) + 2, -2) / 2, y + z * 0.35, z, q))(inn(k, d));
      const neg9 = p => [['＝', C.blue, p], ['−', C.no, p], ['9', C.blue, p]];
      // 整個式子，中心在 (x, y)：f＝框畫出來多少
      const expr = (x, y, z, k, d, e, f) => { const a = k === 'pri' ? 0 : h.mathW('−', z) + 12, b = inn(k, d).reduce((t, r) => t + h.mathW(r[0], z) + 2, -2), x0 = x - (a + b + 10 + h.mathW(`^{${e}}`, z)) / 2, ht = z * 1.06; return h.rect(x0 + a - 8, y - ht / 2, b + 16, ht, { fill: C[k + 'L'], c: C[k], w: 6, rx: 14, op: f }) + (a ? line(x0, y + z * 0.35, z, [['−', C.no]]) : '') + line(x0 + a, y + z * 0.35, z, inn(k, d)) + line(x0 + a + b + 10, y + z * 0.35, z, [[`^{${e}}`, 0]]); };
      const peel = (t, a, f) => h.g(c1((t - a) * 4), f);   // 從式子底下滑出來，離開了才看得清楚
      const enter = (x, y, p, f) => h.pop(x, y, p, f);
      if (v.p > 4 && v.p < 5.1) {
        const t = i => ez(seg(5, 0.24 + 0.17 * i, 0.4 + 0.17 * i));
        s += h.g(out(6), [1, 0].map(i => peel(t(i), 0.4, blk(h.lerp(292, 134 + 218 * i, t(i)), h.lerp(92, 280, t(i)), 'pri', '3', 66, 164, 100))).join('') + enter(320, 92, seg(5, 0.045, 0.13), expr(0, 0, 104, 'pri', '3', B, seg(5, 0.16, 0.24))) + say(243, 300, seg(5, 0.58, 0.64), '×', 50) + say(518, 306, seg(5, 0.7, 0.82), '＝9', 76, C.pri));
      }
      if (v.p > 5 && v.p < 7.1) {
        const t = i => ez(seg(6, 0.24 + 0.15 * i, 0.36 + 0.15 * i)), m = ez(seg(6, 0.7, 0.82)), k = ez(seg(7, 0.02, 0.14)), z = Math.round(h.lerp(104, 78, k));
        // ⑥ 先算 3×3＝9，負號最後才搬下來
        s += h.g(out(7), [1, 0].map(i => peel(t(i), 0.4, blk(h.lerp(334, 190 + 186 * i, t(i)), h.lerp(92, 280, t(i)), 'blue', '3', 66, 116, 100))).join('') + say(283, 300, seg(6, 0.52, 0.58), '×', 50) + (m < 1 ? h.g(1 - seg(6, 0.7, 0.74), say(518, 306, seg(6, 0.56, 0.62), '＝9', 76, C.blue)) : line(446, 306, 72, neg9(seg(6, 0.82, 0.92)))) + (m > 0 ? say(h.lerp(236, 88, c1(m * 1.9)), h.lerp(128, 306, m), 1, '−', 76, C.no) : ''));
        s += h.g(out(8), enter(h.lerp(320, 160, k), h.lerp(92, 62, k), seg(6, 0.045, 0.13), expr(0, 0, z, 'blue', '3', B, seg(6, 0.14, 0.2))));
        // ⑦ 並排，兩個答案從 0 往兩邊走
        if (T(7) > 0) {
          const L = h.axis(50, 590, 312, -10, 10), t = ez(seg(7, 0.5, 0.9)), end = seg(7, 0.9, 1);
          s += h.g(out(8), enter(480, 62, seg(7, 0.06, 0.16), expr(0, 0, 78, 'pri', '3', B, 1)) + say(160, 148, seg(7, 0.2, 0.28), '負號在框外', 38) + say(480, 148, seg(7, 0.26, 0.34), '負號在框裡', 38) + line(95, 218, 58, neg9(seg(7, 0.34, 0.42))) + say(480, 218, seg(7, 0.38, 0.46), '＝9', 58, C.pri)
            + L.draw({ lab: 3, size: 34, op: seg(7, 0.04, 0.1) }) + (t > 0 ? h.seg([L.x(0), 312], [L.x(-9 * t), 312], { c: C.blue, w: 12 }) + h.seg([L.x(0), 312], [L.x(9 * t), 312], { c: C.pri, w: 12 }) + L.dot(-9 * t, '', { c: C.blue, r: 13 + 3 * end }) + L.dot(9 * t, '', { r: 13 + 3 * end }) : ''));
        }
      }
      // ⑧ 三包 (−2)：前兩包合成 4，再跟第三包合成 −8
      if (v.p > 7) {
        const X3 = [130, 320, 510], a = seg(8, 0.4, 0.5), q = seg(8, 0.58, 0.66), b = seg(8, 0.76, 0.86), two = (x, y) => blk(x, y, 'pri', '2', 50, 136, 72), join = (x1, x2, y, x) => h.path(`M${x1} ${y}V${y + 14}H${x2}V${y}M${x} ${y + 14}V${y + 28}`, { c: C.ink, w: 4 });
        s += enter(320, 48, seg(8, 0.045, 0.12), expr(0, 0, 60, 'pri', '2', 3, 1));
        X3.forEach((x, i) => { const t = ez(seg(8, 0.1 + 0.08 * i, 0.2 + 0.08 * i)); s += peel(t, 0.62, two(h.lerp(300, x, t), h.lerp(48, 136, t))); });
        s += [225, 415].map(x => say(x, 150, seg(8, 0.33, 0.38), '×', 42)).join('');
        if (a > 0) s += join(130, 320, 176, 225) + enter(225, 242, a, h.rect(-50, -36, 100, 72, { fill: C.okL, c: C.ok, w: 5, rx: 14 }) + h.math(0, 18, '4', { size: 50 }));
        if (q > 0) s += h.path('M510 176V204', { c: C.ink, w: 4 }) + peel(ez(q), 0.62, two(510, h.lerp(136, 242, ez(q)))) + say(367, 257, q, '×', 42);
        if (b > 0) s += join(225, 510, 282, 367) + enter(367, 352, b, h.rect(-68, -40, 136, 80, { fill: C.noL, c: C.no, w: 6, rx: 14 }) + h.math(0, 21, '−8', { size: 60, fill: C.no }));
      }
      return s;
    },
    prac: [
      { q: '−2^{4}＝？', calc: { f: 'negpow', a: 2, n: 4 }, opts: ['16', '−8', '−16', '8'], ans: 2,
        why: '沒有括號，只有 2 乘 4 次：2×2×2×2＝16，最後加負號，是 −16。16 是把負號也包進去乘；−8 是把 2^{4} 算成 2×4；8 是算成 2×4，又漏了負號。' },
      { q: '5^{0}＋3^{2}＝？', calc: { f: 'zero', a: 5, b: 3, n: 2 }, opts: ['9', '10', '7', '14'], ans: 1,
        why: '5^{0}＝1，3^{2}＝3×3＝9，合起來是 10。9 是把 5^{0} 當成 0；7 是把 3^{2} 算成 3×2＝6；14 是把 5^{0} 當成 5。' },
      { q: '(−7)^{2}−4^{2}＝？', calc: { f: 'mix', a: 7, m: 2, b: 4, n: 2 }, fields: [{ t: 'num', neg: 1 }], ans: [33],
        why: '(−7)^{2} 有 2 個負號，相乘變正，是 49。4^{2}＝16，前面是減，所以 49−16＝33。寫 −65 是漏看括號，把 (−7)^{2} 當成 −7^{2}；寫 65 是把 −4^{2} 當成 (−4)^{2}，變成加 16；寫 −22 是把次方當乘法，算成 −14−8。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AS = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
