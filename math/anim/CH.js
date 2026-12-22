/* anim/CH.js — 🎬 CH 因式分解（八上 3-1）：把碎片拼回長方形、讀兩邊的長。提公因式（別忘了 1、要提乾淨）、和的平方、平方差、兩招一起用。介面見 math/anim.js 檔頭；磁磚照 CA.js。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, O = { u: U, xl: XL };
  const Z = 1.5, OX = 112, OY = 56;                   // 第 1～4 步：磁磚一樣，整張放大 1.5 倍
  const LU = 22, LX = 9.4, LB = 3;                    // 第 8～9 步：x^{2}−9 的 L 形，1 是 22 點、x 畫 9.4 個 1（x 要比 3 長）
  const ease = x => x * x * (3 - 2 * x);
  const S = {
    id: 'CH', title: '因式分解：拼回長方形', icon: '🧱', H: 420,
    key: { u: U, xl: XL, strips: 3, big: [6, 9], sq: [6, 9], no: [10, 9], lu: LU, lx: LX, lb: LB, two: 18 },
    // sc：碎片散開；rm：拿掉 2 條；bad：連最後一條也拿掉；t5：三份合起來；q：拼正方形；n：一邊幾條；t8、t10：L 形剪開轉過去；w9：錯法
    v0: { p: 0, sc: 0, rm: 0, bad: 0, t5: 0, q: 0, n: 3, t8: 0, w9: 0, t10: 0 },
    steps: [
      { t: '乘開是把長方形切成碎片，因式分解倒過來。把碎片拼回長方形，讀出兩邊的長。', v: { p: 1, sc: 1 }, ms: 2400 },
      { t: 'x^{2}＋3x：1 塊大正方形、3 條長條，拼成高 x、長 x＋3。所以是 x(x＋3)。', v: { p: 2, sc: 0 }, ms: 1800 },
      { t: '換成 x^{2}＋x，只有 1 條長條。高 x、長 x＋1，就是 x(x＋1)。', v: { p: 3, rm: 1 }, ms: 1400 },
      { t: '常見的錯：提出 x 後只寫 x·x，忘了 1。那條的寬是 1，不是沒有，拿掉就變小了。', v: { p: 4, bad: 1 }, ms: 1600 },
      { t: '6x^{2}＋9x 先提 3，變成 3 份 (2x^{2}＋3x)。括號裡還有 x，再提出來才乾淨：3x(2x＋3)。', v: { p: 5, t5: 1 }, ms: 3000 },
      { t: 'x^{2}＋6x＋9：6 條長條分兩邊，一邊 3 條，角落剛好放 9 塊。拼成正方形，就是 (x＋3)^{2}。', v: { p: 6, q: 1 }, ms: 3600 },
      { t: 'x^{2}＋10x＋9 呢？兩邊各 5 條，角落要 25 塊才滿，只有 9 塊，不能用這個公式。', v: { p: 7, n: 5 }, ms: 1600 },
      { t: 'x^{2}−9 是大正方形挖掉一角。剪一刀、轉一次，拼成長方形，就是 (x＋3)(x−3)。', v: { p: 8, t8: 1 }, ms: 5000, lin: ['t8'] },
      { t: '常見的錯：x^{2}−9 寫成 (x−3)^{2}，紅色兩塊不見了。乘開是 x^{2}−6x＋9，對不起來，每次都要乘開檢查！', v: { p: 9, t8: 0, w9: 1 }, ms: 2400 },
      { t: '兩招一起用：2x^{2}−18 先提 2，變成 2(x^{2}−9)。再用平方差，是 2(x＋3)(x−3)。', v: { p: 10, t10: 1 }, ms: 5000, lin: ['t10'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (a, b) => c1(Math.min((v.p - a) * 8 + 4.4, 1 - (v.p - (b || a)) * 2.2));   // 舊的淡完，新的很快出來，搬動才看得清楚
      const T = (x, y, s, fill, op, size, anchor) => h.math(x, y, s, { size: size || 26, fill, op, anchor });
      const row = (y, ps, op, z = 30) => { let x = 320 - ps.reduce((n, q) => n + h.mathW(q[0], z), 0) / 2; return h.g(op, ps.map(q => { const s = h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start', op: q[2] }); x += h.mathW(q[0], z) + 4; return s; }).join('')); };
      const P = C.pur, B = C.blue, R = C.pri;
      const strip = (x, y, d, op, lo) => {   // 一條 x，中心 (x, y)、轉 d 度；轉的時候字保持正的。lo＝字的透明度
        if (d > 89.5) return h.tile(x - XL / 2, y - U / 2, 'x', { u: U, xl: XL, op });
        if (Math.abs(d) < 0.5) return h.tile(x - U / 2, y - XL / 2, 'xv', { u: U, xl: XL, op });
        return h.g(op, h.g(1, h.tile(x - U / 2, y - XL / 2, 'xv', { u: U, xl: XL, lab: '' }), `rotate(${d.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`) + T(x, y + 10, 'x', B, lo, 28));
      };
      let s = '', g = '';
      // 第 1～4 步
      if (v.p < 4.6) {
        const t = v.p < 1 ? ease(c1(v.sc * 2 - 1)) : v.sc, far = [[190, 96, -18], [264, 122, 28], [366, 86, 64]], cy = OY + XL / 2;
        g += h.tile(h.lerp(OX, 34, t), h.lerp(OY, 58, t), 'xx', O) + h.rect(OX + XL + 1, OY + 1, U - 2, XL - 2, { fill: C.noL, c: C.no, w: 3, dash: '6 5', op: c1(v.bad * 2 - 1) });
        for (let i = 0; i < 3; i++) { const go = i ? v.rm : v.bad, f = far[i]; g += strip(h.lerp(OX + XL + (i + 0.5) * U, f[0], t) + 50 * go, h.lerp(cy, f[1], t), f[2] * t, 1 - go); }
        g += h.g(on(2, 4) * c1(1 - v.sc * 5), T(OX - 14, cy + 7, 'x', P, 1, 22) + T(OX + XL / 2, OY - 9, 'x', P, 1, 22)) + T(OX + XL + 54, OY - 9, '3', R, on(2) * c1(1 - v.sc * 5), 22) + T(OX + XL + 18, OY - 9, '1', R, on(3, 4), 22);
        s += h.g(c1(v.p * 3) * c1(1 - (v.p - 4) * 2.2), g, `scale(${Z})`);
        s += row(310, [['x(x＋3)', C.ink], ['　乘開 →　', C.ink], ['x^{2}', P], ['＋3x', B]], on(1), 28) + T(320, 366, '倒過來拼，就是因式分解', C.ok, on(1), 28);
        s += row(320, [['x^{2}', P], ['＋3x', B], ['＝x(x＋3)', C.ink]], on(2), 34) + row(320, [['x^{2}', P], ['＋x', B], ['＝x(x＋1)', C.ink]], on(3), 34);
        s += h.g(on(4), T(320, 310, 'x^{2}＋x＝x·x ✗', C.no, 1, 32) + T(320, 366, 'x^{2}＋x＝x(x＋1) ✓', C.ok, 1, 32));
      }
      // 第 5 步：3 份 2x^{2}＋3x，靠在一起高就是 3x
      if (v.t5 > 0.4 && v.p < 5.6) {
        const t = ease(c1((v.t5 - 0.65) / 0.35)), gap = 16 * (1 - t), x = 70, y = 70 - 16 * (1 - t); let f = '';
        for (let i = 0; i < 3; i++) { const yy = y + i * (XL + gap); f += h.rect(x, yy, 2 * XL, XL, { fill: C.purL, c: P, w: 2.5 }) + h.rect(x + 2 * XL, yy, 3 * U, XL, { fill: C.blueL, c: B, w: 2.5 }) + T(x + XL, yy + XL / 2 + 10, '2x^{2}', P, 1, 30) + T(x + 2 * XL + 1.5 * U, yy + XL / 2 + 10, '3x', B, 1, 30) + T(x - 22, yy + XL / 2 + 9, 'x', P, c1(1 - t * 2)); }
        f += h.g(c1(t * 2 - 1), h.path(`M${x - 8} ${y}H${x - 16}V${y + 3 * XL}H${x - 8}`, { c: P, w: 3 }) + T(x - 40, y + 1.5 * XL + 9, '3x', P, 1, 28)) + T(x + XL, y - 14, '2x', P) + T(x + 2 * XL + 1.5 * U, y - 14, '3', R);
        s += h.g(on(5), f + T(400, 140, '6x^{2}＋9x', C.ink, 1, 30, 'start') + T(400, 200, '＝3(2x^{2}＋3x)', C.ink, 1, 28, 'start') + T(400, 260, '＝3x(2x＋3)', C.ok, c1(t * 2 - 1), 30, 'start') + T(400, 312, '提乾淨了', C.ok, c1(t * 2 - 1), 24, 'start'));
      }
      // 第 6、7 步：拼正方形
      if (v.p > 5.4 && v.p < 7.6) {
        const t = v.p < 6 ? ease(c1((v.q - 0.8) / 0.2)) : 1, x = 320 - (XL + v.n * U) / 2, y = 56, a = c1((v.n - 3) / 2); let f = h.tile(x, y, 'xx', O);
        for (let i = 0; i < 5; i++) {
          const o = i < 3 ? 1 : c1(a * 2 - (i - 3)), sl = 30 * (1 - o);
          f += strip(x + XL + (i + 0.5) * U + sl, y + XL / 2, 0, o) + strip(h.lerp(x + XL + (i + 3.5) * U, x + XL / 2, t), h.lerp(y + XL / 2, y + XL + (i + 0.5) * U, t) + sl, 90 * t, o, c1(Math.abs(t - 0.5) * 8 - 3));
        }
        for (let i = 0; i < 25; i++) { const c = i % 5, r = i / 5 | 0, X = x + XL + c * U, Y = y + XL + r * U; f += c < 3 && r < 3 ? h.tile(X + 110 * (1 - t), Y + 24 * (1 - t), '1', O) : h.rect(X + 2, Y + 2, U - 4, U - 4, { fill: C.noL, c: C.no, w: 2.5, dash: '5 4', op: c1(a * 2 - 1) }); }
        const lab = (n, op) => h.g(op, T(x + XL / 2, y - 14, 'x', P) + T(x + XL + n * U / 2, y - 14, String(n), R) + T(x - 22, y + XL / 2 + 9, 'x', P) + T(x - 22, y + XL + n * U / 2 + 9, String(n), R));
        s += h.g(on(6, 7), f + lab(3, v.p < 6 ? c1(t * 3 - 2) : on(6)) + lab(5, on(7)));
        s += row(342, [['x^{2}', P], ['＋6x', B], ['＋9', R], ['＝(x＋3)^{2}', C.ink]], on(6), 34) + h.g(on(7), T(320, 368, '角落要 5×5＝25 塊，還缺 16 塊', C.no, 1, 26) + T(320, 408, 'x^{2}＋10x＋9 不是 (x＋5)^{2}', C.ink, 1, 26));
      }
      // L 形：上面一塊 x 長、x−3 高；下面一塊繞著右下角轉 90 度，剛好接在右邊
      const ell = (x, y, u, gap, t) => { const a = LX, d = LX - LB; return h.poly([[0, 0], [a, 0], [a, d], [0, d]].map(q => [x + q[0] * u, y + q[1] * u]), { fill: C.purL, c: P, w: 3 }) + h.poly([[0, d], [d, d], [d, a], [0, a]].map(q => h.rot([x + q[0] * u, y + q[1] * u], [x + a * u, y + a * u], 90 * t)).map(q => [q[0], q[1] + gap * (1 - t)]), { fill: C.blueL, c: B, w: 3 }); };
      const part = t => [12 * c1((t - 0.7) / 0.08), ease(c1((t - 0.78) / 0.22))];
      if (v.p > 7.4 && v.p < 9.6) {
        const x = 180, y = 56, a = LX * LU, d = (LX - LB) * LU, b = LB * LU, [gap, t] = part(v.t8), w = c1(v.w9 * 2 - 1); let f = ell(x, y, LU, gap, t);
        f += h.g(1 - t, h.rect(x + d, y + d, b, b, { c: C.mute, w: 2.5, dash: '6 5' }));
        f += h.g(w, h.rect(x + d, y, b, d, { fill: C.noL, c: C.no, w: 4 }) + h.rect(x, y + d, d, b, { fill: C.noL, c: C.no, w: 4 }) + h.rect(x, y, d, d, { fill: C.okL, c: C.ok, w: 3 }));
        f += h.g(on(8) * c1(1 - t * 4), T(x + a / 2, y - 14, 'x', P) + T(x - 22, y + a / 2 + 9, 'x', P) + T(x + d + b / 2, y + d + b / 2 + 10, '9', C.mute, 1, 26));   // 剪之前：邊長 x、挖掉 9
        f += h.g(on(8) * c1(t * 3 - 2), T(x + a / 2, y - 14, 'x', P) + T(x + a + b / 2, y - 14, '3', B) + T(x - 12, y + d / 2 + 9, 'x−3', P, 1, 26, 'end'));
        f += h.g(on(9), T(x + d / 2, y - 14, 'x−3', C.ok) + T(x + d + b / 2, y - 14, '3', C.no) + T(x - 12, y + d / 2 + 9, 'x−3', C.ok, 1, 26, 'end') + T(x - 22, y + d + b / 2 + 9, '3', C.no) + T(x + d / 2, y + d / 2 + 10, '(x−3)^{2}', C.ok, 1, 26) + T(x + a + 20, y + d / 2 + 9, '少了這兩塊', C.no, 1, 24, 'start') + T(x + d + b / 2, y + d + b / 2 + 10, '9', C.mute, 1, 26));
        s += h.g(on(8, 9), f) + T(320, 330, 'x^{2}−9＝(x＋3)(x−3)', C.ink, on(8), 34) + h.g(on(9), T(320, 322, '(x−3)^{2}＝x^{2}−6x＋9，不是 x^{2}−9', C.no, 1, 28) + T(320, 366, '(x＋3)(x−3)＝x^{2}−3x＋3x−9', C.ok, 1, 26) + T(320, 406, '＝x^{2}−9 ✓', C.ok, 1, 28));
      }
      if (v.t10 > 0.4) {   // 兩份 x^{2}−9
        const u = 15, [gap, t] = part(v.t10), a = LX * u, d = (LX - LB) * u, b = LB * u;
        s += h.g(on(10), [96, 392].map(x => ell(x, 64, u, gap, t) + h.g(c1(t * 3 - 2), T(x + a / 2, 50, 'x', P) + T(x + a + b / 2, 50, '3', B) + T(x - 10, 64 + d / 2 + 9, 'x−3', P, 1, 24, 'end'))).join('') + T(320, 268, '一樣的 2 份', C.ink, 1, 26) + T(320, 326, '2x^{2}−18＝2(x^{2}−9)', C.ink, 1, 32) + T(320, 384, '＝2(x＋3)(x−3)', C.ok, c1(t * 3 - 2), 32));
      }
      return s;
    },
    prac: [
      { q: '把 8x^{2}＋12x 因式分解，提到不能再提，是哪一個？', calc: { f: 'gcf', a: [8, 12, 0] }, opts: ['4(2x^{2}＋3x)', '4x(2x＋12)', '4x(2x＋3)', '4x(2x＋3x)'], ans: 2,
        why: '兩項都有 4x，提出來剩 2x 和 3，是 4x(2x＋3)。4(2x^{2}＋3x) 括號裡還有 x，沒提乾淨；4x(2x＋12) 第二項只除以 x，4 沒除掉；4x(2x＋3x) 第二項只除以 4，x 沒除掉。' },
      { q: 'x^{2}−49 因式分解是？', calc: { f: 'diff', b: 7 }, opts: ['(x−7)^{2}', '(x＋7)(x−7)', '(x＋7)^{2}', '(x−49)(x＋1)'], ans: 1,
        why: '49＝7^{2}，用平方差得 (x＋7)(x−7)，乘開中間 −7x＋7x 抵消。(x−7)^{2} 是當成差的平方，乘開多了 −14x；(x＋7)^{2} 當成和的平方；(x−49)(x＋1) 只看乘起來是 −49，中間還有 −48x。' },
      { q: 'x^{2}＋□x＋36＝(x＋6)^{2}，□ 是多少？', calc: { f: 'mid', b: 6 }, fields: [{ lab: '□＝', t: 'num' }], ans: [12],
        why: '兩邊各 6 條長條，6＋6＝12。寫 6 是只算 1 邊，忘了另一邊也有；寫 36 是把角落的數抄過來。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CH = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
