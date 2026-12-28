/* anim/DF.js — 🎬 DF 特殊角（九上 1-4）：正方形剪一半 → 1：1：√2；正三角形剪一半 → 1：√3：2。斜邊最長，所以放 2，不是 √3。
   顏色跟 DE、DG、DH 同一套：直角記號＝黑色，斜邊＝橘色，兩股＝藍、綠。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const L = 10, L2 = 5, HALF = L / 2, R3 = Math.sqrt(3);   // 正方形、正三角形的邊長；第 3 步換成的邊長
  const US = 24, Q = [56, 330], UT = 26, B = [50, 310];    // 1 公分畫幾點；兩個圖的左下角
  const S = {
    id: 'DF', title: '特殊角：邊長比怎麼來', icon: '🔺', H: 400, look: 2,
    key: { l: L, l2: L2, half: HALF, us: US, q: Q, ut: UT, b: B },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '邊長 10 的正方形，沿對角線剪開。一半是直角三角形，三個角是 45°、45°、90°。', v: { p: 1 }, ms: 4200, lin: ['p'] },
      { t: '斜邊多長？用畢氏定理：10^{2}＋10^{2}＝200，斜邊是 √{200}＝10√{2}。', v: { p: 2 }, ms: 3800, lin: ['p'] },
      { t: '換成邊長 5，斜邊就是 5√{2}。角都一樣就會相似，所以邊長比都是 1：1：√{2}。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '再拿邊長 10 的正三角形，從頂點垂直剪下去。一半的三個角是 30°、60°、90°。', v: { p: 4 }, ms: 4400, lin: ['p'] },
      { t: '兩半的斜邊都是 10，高共用，又有直角，所以全等，底各是 5。30° 對面的邊就是斜邊的一半。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '高也用畢氏定理：10^{2}−5^{2}＝75，高是 √{75}＝5√{3}。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '對著 30°、60°、90° 的邊是 5：5√{3}：10。每個都除以 5，就是 1：√{3}：2。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '別照順序排成 1：2：√{3}，斜邊會變成 √{3}。√{3} 約 1.73，比 2 小，最長的斜邊要放 2。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '所以 sin 30°＝[[1/2]]、sin 60°＝[[√{3}/2]]、tan 45°＝1。忘了就再剪一次！', v: { p: 9 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1;   // 第 N 步演到 now（0～1）
      // 彈出來的一行字，(x, y)＝正中央；s＝字串，或 [[字, 顏色, 後面空多少], { n: [分子, 顏色], d: [分母, 顏色] }, { t: 度數, c: 顏色, w: 寬 }, …]
      const wid = (q, z) => q.t ? q.w * z : q.n ? Math.max(h.mathW(q.n[0], z), h.mathW(q.d[0], z)) + 16 : h.mathW(q[0], z) + (0.07 + (q[2] || 0)) * z;
      const put = (q, x, y, z) => { const w = wid(q, z); return q.t ? h.text(x + w / 2, y, q.t, { size: z, fill: q.c }) : q.n ? h.math(x + w / 2, y - z * 0.52 - 5, q.n[0], { size: z, fill: q.n[1] }) + h.line(x + 3, y - z * 0.32, x + w - 3, y - z * 0.32, { w: 3 }) + h.math(x + w / 2, y + z * 0.48 + 5, q.d[0], { size: z, fill: q.d[1] }) : h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start' }); };
      const row = (x, y, a, z) => { let p = x - a.reduce((m, q) => m + wid(q, z), 0) / 2; return a.map(q => { const g = put(q, p + 0.035 * z, y + z * 0.36, z); p += wid(q, z); return g; }).join(''); };
      const pop = (x, y, k, s, z, c) => { const a = Array.isArray(s) ? s : [[s, c]]; return k >= 1 ? row(x, y, a, z) : h.pop(x, y, k, row(0, 0, a, z)); };
      const X = 515, L1 = L, lerp = h.lerp, B1 = C.blue, G1 = C.ok, Y = C.pri, R = C.pur, ink = C.ink;   // 兩股藍、綠，斜邊橘，角紫
      const rod = (p, q, c, w = 9, op) => h.g(op, h.seg(p, q, { w: w + 6 }) + h.seg(p, q, { c, w })), dg = (s, w) => ({ t: s, c: R, w }), D3 = a => a.map(x => dg(x, 2.1));
      const ang = (o, p, q, kk, r, s, lr) => { const u = x => Math.atan2(x[1] - o[1], x[0] - o[0]), a = u(p); let d = u(q) - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return h.g(kk, h.ang(o, p, q, '', { r, c: R, w: 6 })) + (s ? pop(o[0] + lr * Math.cos(a + d / 2), o[1] + lr * Math.sin(a + d / 2), kk, [dg(s, 1.78)], 32) : ''); };
      const cutter = (p, q, a, op) => h.g(op, h.path('M0 0L-46 -13M0 0L-46 13', { c: ink, w: 7 }) + h.circ(-56, -18, 12, { fill: C.noL, c: ink, w: 5 }) + h.circ(-56, 18, 12, { fill: C.noL, c: ink, w: 5 }), `translate(${h.mix(p, q, a).map(x => x.toFixed(1)).join(' ')}) rotate(${(Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI).toFixed(1)})`);
      const say = (y, k, s, z, c) => pop(X, y, k, s, z, c), z0 = 36;

      // ── 正方形剪一半（直角在左下角）；a＝邊長幾點，mv＝另一半滑開多遠 ──
      const square = (n, t) => {
        const big = L1 * US, a = lerp(L1, L2, n === 3 ? E(t, 0.06, 0.32) : 0) * US, Rt = [Q[0] + a, Q[1]], P = [Q[0], Q[1] - a], cut = n > 1 ? 1 : E(t, 0.12, 0.46), mv = n > 1 ? 1 + on(t, 0, 0.12) : E(t, 0.5, 0.64), glow = n === 2 && t > 0.1 && t < 0.34;
        const other = [[big, -big], [big, 0], [0, -big]].map(p => [Q[0] + p[0] + mv * 40, Q[1] + p[1] - mv * 34]); let g = '';
        if (n < 3) g += h.poly(other, { fill: C.purL, c: ink, w: 4, op: n === 2 ? 1 - on(t, 0, 0.12) : 1 });
        if (n === 3) g += h.poly([Q, [Q[0] + big, Q[1]], [Q[0], Q[1] - big]], { c: C.mute, w: 4, dash: '10 9' });
        g += h.poly([Q, Rt, P], { fill: C.priL }) + (cut < 1 ? h.seg(P, Rt, { c: C.mute, w: 4, dash: '10 9' }) : '') + (cut > 0 ? rod(P, h.mix(P, Rt, cut), Y, glow ? 16 : 9) : '') + rod(Q, P, B1) + rod(Q, Rt, G1);
        g += cutter(P, Rt, cut, n === 1 ? on(t, 0.06, 0.1) * (1 - on(t, 0.47, 0.52)) : 0);
        const an = i => n > 1 ? 1 : on(t, 0.66 + i * 0.07, 0.72 + i * 0.07), big1 = n < 3 || t < 0.06;
        g += ang(Rt, Q, P, an(0), big1 ? 46 : 34, big1 ? '45°' : '', 92) + ang(P, Q, Rt, an(1), big1 ? 46 : 34, big1 ? '45°' : '', 92) + h.right(Q, P, Rt, { s: 26, w: 5, op: an(2) }) + (big1 ? pop(Q[0] + 60, Q[1] - 48, an(2), [dg('90°', 1.78)], 32) : '');
        const s1 = String(n === 3 && t >= 0.06 ? L2 : L1), kk = n === 3 ? on(t, 0.34, 0.42) : n === 1 ? on(t, 0.02, 0.1) : 1, m = [Q[0] + a / 2, Q[1] - a / 2];
        g += pop(Q[0] - 32, m[1], kk, s1, 38, B1) + pop(m[0], Q[1] + 38, kk, s1, 38, G1);
        if (n === 2) g += t < 0.84 ? pop(m[0] + 34, m[1] - 32, on(t, 0.06, 0.14), '？', 44, Y) : pop(m[0] + 58, m[1] - 32, on(t, 0.84, 0.92), L1 + '√{2}', 40, Y);
        if (n === 3) g += pop(m[0] + 30, m[1] - 32, on(t, 0.44, 0.52), L2 + '√{2}', 35, Y);
        if (n === 1) g += say(80, on(t, 0.01, 0.08), '正方形', 48) + say(150, on(t, 0.3, 0.4), '剪一半', 48) + say(240, on(t, 0.6, 0.68), '直角三角形', 42) + say(312, on(t, 0.88, 0.97), D3(['45°', '45°', '90°']), z0);
        if (n === 2) g += say(80, on(t, 0.1, 0.2), [['10^{2}', B1], ['＋', ink], ['10^{2}', G1]], 46) + say(152, on(t, 0.32, 0.42), '＝200', 46) + say(248, on(t, 0.52, 0.62), [['斜邊', Y], ['√{200}', Y]], 44) + say(322, on(t, 0.7, 0.8), [['＝', ink], ['10√{2}', Y]], 52);
        if (n === 3) g += say(74, on(t, 0.05, 0.14), [['10', B1], ['：', ink], ['10', G1], ['：', ink], ['10√{2}', Y]], 33) + say(158, on(t, 0.5, 0.6), [['5', B1], ['：', ink], ['5', G1], ['：', ink], ['5√{2}', Y]], 42) + say(232, on(t, 0.7, 0.78), '都是', 38) + say(310, on(t, 0.78, 0.9), [['1', B1], ['：', ink], ['1', G1], ['：', ink], ['√{2}', Y]], 45);
        return g;
      };

      // ── 正三角形剪一半（直角在底邊中點）；左邊那一半留下來 ──
      const tri = (n, t) => {
        const dx = n < 6 ? 0 : n === 6 ? 50 * E(t, 0.02, 0.14) : 50, b = [B[0] + dx, B[1]], m = [b[0] + HALF * UT, B[1]], a = [m[0], B[1] - HALF * R3 * UT], cut = n > 4 ? 1 : E(t, 0.3, 0.56);
        const flip = n === 5 ? E(t, 0.4, 0.56) * (1 - E(t, 0.7, 0.82)) : 0, mv = n === 4 ? 56 * E(t, 0.6, 0.72) : n === 5 ? 56 * (1 - flip) : 56 + 120 * on(t, 0, 0.12), gone = n === 6 ? 1 - on(t, 0, 0.12) : n > 6 ? 0 : 1, a2 = [m[0] + mv, a[1]], m2 = [m[0] + mv, B[1]], d2 = [m2[0] + (1 - 2 * flip) * HALF * UT, B[1]]; let g = '';
        g += h.poly([a, b, m], { fill: C.priL }) + rod(b, m, B1, n === 5 && t > 0.84 && t < 0.98 || n === 7 && t > 0.06 && t < 0.24 ? 16 : 9) + (cut < 1 ? h.seg(a, m, { c: C.mute, w: 4, dash: '10 9' }) : '') + (cut > 0 ? rod(a, h.mix(a, m, cut), G1, n === 7 && t > 0.26 && t < 0.44 ? 16 : 9) : '') + rod(a, b, Y, n === 7 && t > 0.46 && t < 0.64 ? 16 : 9);
        g += h.g(gone, h.poly([a2, m2, d2], { fill: C.purL, op: flip > 0 ? 0.75 : 1 }) + rod(m2, d2, B1) + (cut >= 1 && mv > 1 ? rod(a2, m2, G1) : '') + rod(a2, d2, Y) + (n > 4 && !flip ? h.right(m2, a2, d2, { s: 24, w: 5 }) : ''));
        g += cutter(a, m, cut, n === 4 ? on(t, 0.22, 0.26) * (1 - on(t, 0.57, 0.6)) : 0);
        const an = i => n > 4 ? 1 : on(t, 0.72 + i * 0.07, 0.78 + i * 0.07), hide = n === 5 ? flip > 0 : false;
        g += ang(b, m, a, an(1), 40, hide ? '' : '60°', 80) + ang(a, b, m, an(0), 62) + (hide ? '' : pop(a[0], a[1] - 36, an(0), [dg('30°', 1.78)], 32)) + h.right(m, a, b, { s: 24, w: 5, op: an(2) });
        const bad = n === 8 && t < 0.66, k8 = n === 8 ? (bad ? on(t, 0.05, 0.13) : on(t, 0.66, 0.74)) : 1, hy = [(a[0] + b[0]) / 2 - 38, (a[1] + b[1]) / 2 - 18], ht = [m[0] + 52, (a[1] + m[1]) / 2], bs = [(b[0] + m[0]) / 2, B[1] + 40];
        if (n < 8) g += h.g(hide ? 0 : 1, pop(hy[0], hy[1], n > 4 ? 1 : on(t, 0.06, 0.14), '10', 38, Y) + pop((a2[0] + d2[0]) / 2 + 38, hy[1], n > 5 ? gone : n > 4 ? 1 : on(t, 0.06, 0.14), '10', 38, Y));
        if (n === 4) g += t < 0.58 ? pop(m[0], bs[1], on(t, 0.06, 0.14), '10', 38, B1) : '';
        if (n > 4 && n < 8) g += pop(bs[0], bs[1], n > 5 ? 1 : on(t, 0.84, 0.9), '5', 40, B1) + (n < 7 ? h.g(gone, pop((m2[0] + d2[0]) / 2, bs[1], n > 5 ? 1 : on(t, 0.84, 0.9), '5', 40, B1)) : '');
        if (n === 6) g += t < 0.84 ? pop(ht[0] - 14, ht[1], on(t, 0.12, 0.2), '？', 44, G1) : pop(ht[0], ht[1], on(t, 0.84, 0.92), '5√{3}', 40, G1);
        if (n === 7) g += pop(ht[0], ht[1], 1, '5√{3}', 40, G1);
        if (n === 8) g += pop(bs[0], bs[1], on(t, 0.05, 0.13), '1', 42, B1) + pop(hy[0] - 4, hy[1], k8, bad ? '√{3}' : '2', 42, bad ? C.no : Y) + pop(ht[0] - 14, ht[1], k8, bad ? '2' : '√{3}', 42, bad ? C.no : G1);
        if (n === 4) g += say(80, on(t, 0.02, 0.1), '正三角形', 46) + say(150, on(t, 0.36, 0.46), '剪一半', 48) + say(240, on(t, 0.68, 0.76), '直角三角形', 42) + say(312, on(t, 0.9, 0.98), D3(['30°', '60°', '90°']), z0);
        if (n === 5) { const o = 1 - on(t, 0.62, 0.66); g += h.g(o, say(90, on(t, 0.05, 0.12), '斜邊都是 10', 38, Y) + say(170, on(t, 0.16, 0.23), '高共用', 42, G1) + say(250, on(t, 0.27, 0.34), '都有直角', 42)) + say(80, on(t, 0.67, 0.74), '兩半全等', 50) + say(180, on(t, 0.84, 0.91), '底各是 5', 46, B1) + say(262, on(t, 0.89, 0.95), [dg('30°', 1.9), ['對面', B1]], 40) + say(318, on(t, 0.93, 1), '＝斜邊的一半', 36); }
        if (n === 6) g += say(80, on(t, 0.1, 0.2), [['10^{2}', Y], ['−', ink], ['5^{2}', B1]], 46) + say(152, on(t, 0.32, 0.42), '＝75', 46) + say(248, on(t, 0.52, 0.62), [['高', G1], ['√{75}', G1]], 44) + say(322, on(t, 0.7, 0.8), [['＝', ink], ['5√{3}', G1]], 52);
        if (n === 7) {   // 角 → 對面的邊；每個都除以 5
          const cx = [X - 88, X - 8, X + 82], far = [[a, h.mix(b, m, 0.86)], [b, h.mix(a, m, 0.55)], [m, h.mix(a, b, 0.5)]], nm = [['5', B1], ['5√{3}', G1], ['10', Y]];
          [0, 1, 2].forEach(i => { const s0 = 0.04 + i * 0.2, q = far[i], e = i ? q[1] : [q[1][0], B[1]], l = i === 1 ? 0.42 : i ? 0.24 : 0.68; g += (t > s0 && t < s0 + 0.2 ? h.arrow(h.mix(q[0], e, l), h.mix(q[0], e, lerp(l, 0.9, on(t, s0, s0 + 0.08))), { c: R, w: 6, s: 18 }) : '') + pop(cx[i], 64, on(t, s0, s0 + 0.06), [dg(['30°', '60°', '90°'][i], 1.78)], z0) + pop(cx[i], 150, on(t, s0 + 0.08, s0 + 0.15), nm[i][0], 40, nm[i][1]) + h.arrow([cx[i], 90], [cx[i], 90 + 34 * on(t, s0 + 0.03, s0 + 0.08)], { c: R, w: 5, s: 13 }); });
          g += say(226, on(t, 0.68, 0.75), '都除以 5', 38) + say(308, on(t, 0.8, 0.9), [['1', B1], ['：', ink], ['√{3}', G1], ['：', ink], ['2', Y]], 45);
        }
        if (n === 8) {
          const u = 100, x0 = X - 100, k3 = E(t, 0.3, 0.44), k2 = E(t, 0.46, 0.6);
          g += say(56, on(t, 0.08, 0.16), '1：2：√{3} ✗', 40, C.no) + say(128, on(t, 0.26, 0.34), '√{3} 約 1.73', 36, G1) + (k3 > 0 ? rod([x0, 164], [x0 + u * R3 * k3, 164], G1, 14) : '') + pop(x0 + 10, 216, on(t, 0.42, 0.5), '2', 38, Y) + (k2 > 0 ? rod([x0, 252], [x0 + u * 2 * k2, 252], Y, 14) : '');
          g += say(330, on(t, 0.76, 0.86), [['1', B1], ['：', ink], ['√{3}', G1], ['：', ink], ['2', Y, 0.15], ['✓', C.ok]], 38);
        }
        return g;
      };

      // ── 兩個一起看：再剪一次，讀出三角比 ──
      const both = t => {
        const u = 100, b = [46, 296], m = [146, 296], a = [146, 296 - u * R3], n = 116, q = [250, 296], r = [q[0] + n, 296], p = [250, 296 - n], half = 1 - on(t, 0.05, 0.14), sl = 40 * on(t, 0.05, 0.14), k0 = on(t, 0.03, 0.09), k1 = on(t, 0.14, 0.2), hot = i => t > 0.24 + i * 0.24 && t < 0.46 + i * 0.24 ? 15 : 9, K = (x, y, s, c, kk = k0) => pop(x, y, kk, s, 38, c), w = (...i) => Math.max(...i.map(hot));
        let g = h.g(half, h.poly([[a[0] + sl, a[1]], [m[0] + sl, m[1]], [m[0] + sl + u, m[1]]], { fill: C.purL, c: ink, w: 4 }) + h.poly([[p[0] + sl, p[1] - sl], [r[0] + sl, p[1] - sl], [r[0] + sl, r[1] - sl]], { fill: C.purL, c: ink, w: 4 }));
        g += h.poly([a, b, m], { fill: C.priL }) + h.poly([q, r, p], { fill: C.priL }) + rod(b, m, B1, w(0)) + rod(a, m, G1, w(1)) + rod(a, b, Y, w(0, 1)) + rod(q, p, B1, w(2)) + rod(q, r, G1, w(2)) + rod(p, r, Y) + h.right(m, a, b, { s: 20, w: 4 }) + h.right(q, r, p, { s: 20, w: 4 });
        g += ang(b, m, a, k0, 32) + ang(a, b, m, k0, 44) + ang(r, q, p, k0, 36, '45°', 72) + [[36, 336, '60°'], [146, 92, '30°']].map(([x, y, s]) => pop(x, y, k0, [dg(s, 1.78)], 32)).join('');
        g += K(100, 334, '1', B1) + K(182, 212, '√{3}', G1, k1) + K(62, 192, '2', Y) + K(226, 238, '1', B1, k1) + K(308, 334, '1', G1) + K(338, 214, '√{2}', Y, k1);
        const F = (y, i, f, d, e) => say(y, on(t, 0.24 + i * 0.24, 0.33 + i * 0.24), [[f, ink, 0.15], dg(d, 1.98), ['＝', ink], e], 35);
        return g + F(80, 0, 'sin', '30°', { n: ['1', B1], d: ['2', Y] }) + F(204, 1, 'sin', '60°', { n: ['√{3}', G1], d: ['2', Y] }) + F(322, 2, 'tan', '45°', ['1', ink]);
      };
      const stage = (n, t) => n < 4 ? square(n, t) : n < 9 ? tri(n, t) : both(t), same = N > 1 && N !== 4 && N !== 9;   // 同一張圖就接著演；換圖才讓舊的先退場
      let s = h.band(0, C.blueL) + h.rect(-900, -20, 1290, 440, { fill: C.paper, c: ink, w: 4 });
      const old = 1 - on(now, 0, 0.03);
      if (!same && N > 1 && old > 0.02) return s + h.g(old, stage(N - 1, 1));
      return s + stage(N, now);
    },
    prac: [
      { q: '直角三角形的三個角是 30°、60°、90°，斜邊長 12。60° 對面的邊有多長？', calc: { f: 'opp60', hyp: 12 }, opts: ['6', '6√{3}', '12√{3}', '6√{2}'], ans: 1,
        why: '比是 1：√{3}：2，斜邊 12 是 2 份，1 份是 6，60° 對面是 √{3} 份，也就是 6√{3}。6 是 30° 對面的邊；12√{3} 是忘了先除以 2；6√{2} 是用成 45° 那種三角形的比。' },
      { q: '等腰直角三角形的斜邊長 8，一股有多長？', calc: { f: 'leg45', hyp: 8 }, opts: ['4', '8√{2}', '4√{2}'], ans: 2,
        why: '比是 1：1：√{2}，一股＝8÷√{2}＝4√{2}。檢查：(4√{2})^{2}＋(4√{2})^{2}＝32＋32＝64＝8^{2}。4 是斜邊直接除以 2；8√{2} 是該除卻用乘的，股不會比斜邊長。' },
      { q: '斜坡和地面的夾角是 30°。沿著斜坡走 40 公尺，會升高幾公尺？', calc: { f: 'opp30', hyp: 40 }, fields: [{ suf: '公尺', t: 'num' }], ans: [20],
        why: '走的 40 公尺是斜邊，升高的是 30° 對面的邊，是斜邊的一半：40÷2＝20（公尺）。如果算成 20√{3}，那是水平前進的距離，不是升高。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DF = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
