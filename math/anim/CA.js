/* anim/CA.js — 🎬 CA 和的平方（八上 1-1）：邊長 23 的正方形橫直各切一刀 → 400、60、60、9；漏掉中間兩條只剩 409；換成 a、b，再換成 (x＋5)^{2}。介面見 math/anim.js 檔頭。
   ▍磁磚規格（CB、CC、CH、CI、CK 照用，畫法都用 h.tile(x, y, 種類, { u: 36, xl: 94 })）
     u＝36（1 的邊長）、xl＝94（x 的長，是 u 的 2.61 倍，故意不是整數倍）；x＋3 邊長 202、x＋5 邊長 274
     顏色：x^{2}＝紫（C.purL 底、C.pur 線）、x 長條＝藍（C.blueL、C.blue）、1＝橘（C.priL、C.pri）、負的或錯的＝紅（C.noL、C.no）
     拼正方形、長方形時：x^{2} 在左上、直的長條在右、橫的長條在下、小方塊在右下角；邊長寫在上面和左邊 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, SIDE = XL + 5 * U;          // 大正方形一直是同一個大小：邊長 23、a＋b、x＋5
  const N = [20, 3], M = [10, 2], W = 5;             // 23×23、23×12、(x＋5)^{2}
  const X0 = (640 - SIDE) / 2, Y0 = 44, K = 20;      // K：第 10 步一格幾點
  const S = {
    id: 'CA', title: '和的平方：別漏中間兩塊', icon: '🟦', H: 420,
    key: { u: U, xl: XL, side: SIDE, n: N, m: M, w: W, x0: X0, y0: Y0, k: K, sum: 529, wrong: 409, miss: 120, rect: 276 },
    v0: { p: 0, in: 0, cut: 0, rot: 0, sum: 0, wr: 0, sl: 0, ex: 0, x: 0, rc: 0 },   // p＝第幾步（換字用），其他是圖形
    steps: [
      { t: '邊長 23 的正方形，面積是 23×23。先不急著乘，用切的。', v: { p: 1, in: 1 } },
      { t: '橫、直各切一刀，把 23 分成 20 和 3。大正方形變成 4 塊。', v: { p: 2, cut: 1 }, ms: 1200 },
      { t: '最大塊是 20×20＝400，角落的小塊是 3×3＝9。', v: { p: 3 } },
      { t: '剩下兩條長方形。把直的轉 90 度，剛好疊到橫的上面：20×3＝60，一共 2 條。', v: { p: 4, rot: 1 }, ms: 2000 },
      { t: '4 塊全部加起來：400＋60＋60＋9＝529。', v: { p: 5, rot: 0, sum: 5 }, ms: 3800, lin: ['sum'] },
      { t: '常見的錯：只算 20^{2}＋3^{2}＝409。紅色的兩條空著沒算，少了 120！', v: { p: 6, wr: 1 }, ms: 2000, lin: ['wr'] },
      { t: '數字換成 a 和 b（都是正數）。刀子滑來滑去，永遠是 4 塊：a^{2}、b^{2} 和 2 塊 ab。', v: { p: 7, wr: 0, sl: 1 }, ms: 3600 },
      { t: '所以 (a＋b)^{2}＝a^{2}＋2ab＋b^{2}。用分配律乘開也一樣，中間的 2 就是「有兩條」。', v: { p: 8, ex: 1 }, ms: 1200 },
      { t: '換成 (x＋5)^{2}：一塊 x^{2}，兩邊各 5 條 x，角落 25 小塊。就是 x^{2}＋10x＋25。', v: { p: 9, ex: 0, x: 1 }, ms: 2600 },
      { t: '兩邊不一樣長也能切：23×12 切成 (20＋3)(10＋2)。200＋40＋30＋6＝276。', v: { p: 10, rc: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (a, b) => c1(Math.min((v.p - a) * 8 + 4.4, 1 - (v.p - (b || a)) * 2.2));   // 舊的淡完，新的很快出來，搬動才看得清楚
      const T = (x, y, s, fill, op, size) => h.math(x, y, s, { size: size || 26, fill, op });
      const row = (y, ps, op, z = 26) => { let x = 320 - ps.reduce((n, q) => n + h.mathW(q[0], z), 0) / 2; return h.g(op, ps.map(q => { const s = h.math(x, y, q[0], { size: z, fill: q[1], anchor: 'start', op: q[2] }); x += h.mathW(q[0], z) + 4; return s; }).join('')); };
      const P = C.pur, B = C.blue, O = C.pri;
      let s = '', g = '';
      // 刀的位置：b 那一段多長
      const b0 = N[1] / (N[0] + N[1]) * SIDE, b1 = h.lerp(b0, 96, v.sl) + 70 * Math.sin(Math.PI * v.sl), b = h.lerp(b1, W * U, c1(v.x * 2)), a = SIDE - b;
      const gap = 5 * v.cut * (1 - c1(v.x * 2)) + 6 * v.ex, bx = X0 + a + gap, by = Y0 + a + gap, cx = bx + b / 2, cy = by + b / 2;
      const out = c1(v.wr * 3), sm = Math.max(0, v.sum * 2 - 5), hot = i => sm > i && sm < i + 1 ? 6 : 2.5, box = (x, y, w, ht, f, c, sw) => h.rect(x, y, w, ht, { fill: f, c, w: sw || 2.5 });
      g += h.g(1 - v.cut, box(X0, Y0, SIDE, SIDE, C.purL, C.pur, 3));
      if (v.rot > 0.01) g += h.rect(bx, Y0, b, a, { c: B, w: 2.5, dash: '7 6' });
      if (v.wr > 0.01) { const f = c1(v.wr * 3 - 1) * (0.7 + 0.3 * Math.cos(6 * Math.PI * v.wr)); g += h.g(f, h.rect(bx, Y0, b, a, { fill: C.noL, c: C.no, w: 4, dash: '8 6' }) + h.rect(X0, by, a, b, { fill: C.noL, c: C.no, w: 4, dash: '8 6' })); }
      const strip = [[bx, Y0], [bx + b, Y0], [bx + b, Y0 + a], [bx, Y0 + a]].map(q => h.rot([q[0] + 50 * out, q[1]], [cx, cy], -90 * v.rot));   // 直的那條繞著小塊的中心轉
      g += h.g(v.cut, box(X0, Y0, a, a, C.purL, P, hot(0)) + box(bx, by, b, b, C.priL, O, hot(3))
        + h.g(1 - out, box(X0, by + 40 * out, a, b, C.blueL, B, Math.max(hot(1), 2.5 + 2 * v.ex)) + h.poly(strip, { fill: C.blueL, c: B, w: Math.max(hot(2), 2.5 + 2 * v.ex) })));
      // 每一塊的字
      const m = X0 + a / 2, n = Y0 + a / 2, mid = h.rot([cx, n], [cx, cy], -90 * v.rot);
      const four = (op, q, z) => h.g(op, T(m, n + 10, q[0], P, 1, 30) + T(m, cy + 9, q[1], B, 1, z) + T(cx, n + 9, q[2], B, 1, z) + T(cx, cy + 9, q[3], O, 1, z));
      g += T(m, n + 10, '400', P, on(3, 6), 30) + T(cx, cy + 9, '9', O, on(3, 6)) + T(m, cy + 9, '20×3＝60', B, on(4, 5), 24) + T(mid[0], mid[1] + 9, '60', B, on(5), 22) + T(m, cy + 9, '少 60', C.no, on(6), 24) + h.math(bx + b + 12, n + 9, '少 60', { size: 24, fill: C.no, anchor: 'start', op: on(6) });
      g += four(on(7, 8), ['a^{2}', 'ab', 'ab', 'b^{2}'], 24);
      // 邊長
      const side = (op, q) => h.g(op, T(m, Y0 - 14, q[0], P) + T(cx, Y0 - 14, q[1], O) + T(X0 - 26, n + 9, q[0], P) + T(X0 - 26, cy + 9, q[1], O));
      g += h.g(on(1), T(320, Y0 - 14, '23') + T(X0 - 28, Y0 + SIDE / 2 + 9, '23') + T(320, Y0 + SIDE / 2 + 11, '23×23', P, 1, 32));
      g += side(on(2, 6), ['20', '3']) + side(on(7, 8), ['a', 'b']) + side(on(9), ['x', '5']);
      // (x＋5)^{2} 的磁磚，一條一條排出來
      const k = i => c1((v.x * 2 - 1) * 7 - i), o = { u: U, xl: XL };
      if (v.x > 0.5) { g += h.tile(X0, Y0, 'xx', Object.assign({ op: k(0) }, o)); for (let i = 0; i < W; i++) { g += h.tile(X0 + XL + i * U, Y0, 'xv', Object.assign({ op: k(i + 1) }, o)) + h.tile(X0, Y0 + XL + i * U, 'x', Object.assign({ op: k(i + 1) }, o)); for (let j = 0; j < W; j++) g += h.tile(X0 + XL + i * U, Y0 + XL + j * U, '1', Object.assign({ op: k(Math.max(i, j) + 1.5) }, o)); } }
      s += h.g(v.in * c1(1 - v.rc * 2.2), g);
      // 第 10 步：23×12
      if (v.rc > 0.5) {
        const e = 8 * c1(v.rc * 3 - 2), w = [N[0] * K, N[1] * K], t = [M[0] * K, M[1] * K], x = 320 - (w[0] + w[1] + e) / 2, y = 64, x2 = x + w[0] + e, y2 = y + t[0] + e;
        s += h.g(c1(v.rc * 4 - 2), box(x, y, w[0], t[0], C.purL, P) + box(x2, y, w[1], t[0], C.blueL, B) + box(x, y2, w[0], t[1], C.blueL, B) + box(x2, y2, w[1], t[1], C.priL, O))
          + h.g(on(10), T(x + w[0] / 2, y - 16, '20', P) + T(x2 + w[1] / 2, y - 16, '3', O) + T(x - 26, y + t[0] / 2 + 9, '10', P) + T(x - 26, y2 + t[1] / 2 + 9, '2', O)
          + T(x + w[0] / 2, y + t[0] / 2 + 10, '20×10＝200', P, 1, 28) + T(x2 + w[1] / 2, y + t[0] / 2 + 9, '30', B) + T(x + w[0] / 2, y2 + t[1] / 2 + 9, '20×2＝40', B, 1, 24) + T(x2 + w[1] / 2, y2 + t[1] / 2 + 9, '6', O, 1, 24));
      }
      // 圖下面的算式
      const y = 390;
      s += T(320, y, '23＝20＋3', C.ink, on(2), 28) + row(y, [['20×20＝400', P], ['，', C.ink], ['3×3＝9', O]], on(3), 28) + T(320, y, '20×3＝60，有 2 條', B, on(4), 28);
      s += row(y, [['400', P, c1(sm)], ['＋60', B, c1(sm - 1)], ['＋60', B, c1(sm - 2)], ['＋9', O, c1(sm - 3)], ['＝529', C.ink, c1(sm - 4)]], on(5), 30);
      s += T(320, y, '20^{2}＋3^{2}＝409，不是 529', C.no, on(6), 28) + row(y, [['a^{2}', P], ['、ab、ab、', B], ['b^{2}', O]], on(7), 28);
      s += h.g(on(8), T(320, 367, '(a＋b)(a＋b)＝a^{2}＋ab＋ab＋b^{2}', C.ink, 1, 24)) + row(409, [['(a＋b)^{2}＝', C.ink], ['a^{2}', P], ['＋2ab', B], ['＋b^{2}', O]], on(8), 28);
      s += row(y, [['(x＋5)^{2}＝', C.ink], ['x^{2}', P], ['＋10x', B], ['＋25', O]], on(9), 28) + row(y, [['200', P], ['＋40＋30', B], ['＋6', O], ['＝276', C.ink]], on(10), 30);
      return s;
    },
    prac: [
      { q: '(x＋4)^{2} 乘開是？', calc: { f: 'sq', a: 1, b: 4 }, opts: ['x^{2}＋16', 'x^{2}＋4x＋16', 'x^{2}＋8x＋16', 'x^{2}＋8x＋8'], ans: 2,
        why: '4 塊是 x^{2}、4x、4x、16，加起來 x^{2}＋8x＋16。x^{2}＋16 漏了中間兩塊；x^{2}＋4x＋16 中間只算 1 條；x^{2}＋8x＋8 把 4^{2} 算成 4×2。' },
      { q: '用 (50＋2)^{2} 算 52^{2}，答案是？', calc: { f: 'num', a: 50, b: 2 }, opts: ['2704', '2504', '2604'], ans: 0,
        why: '50^{2}＋2×50×2＋2^{2}＝2500＋200＋4＝2704。2504 漏了中間兩塊；2604 中間只算 1 條，只加了 100。' },
      { q: '邊長 x＋6 的正方形切成 4 塊，兩條長方形的面積加起來是 □x，□ 是多少？', calc: { f: 'mid', b: 6 }, fields: [{ lab: '□＝', t: 'num' }], ans: [12],
        why: '一條長方形是 6x，有 2 條，所以是 12x。寫 6 是只算 1 條；寫 36 是算成角落那塊 6×6。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
