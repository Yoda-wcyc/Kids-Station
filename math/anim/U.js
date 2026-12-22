/* anim/U.js — 🎬 U 短除法：最大公因數和最小公倍數（六上單元一）：24＝2×2×2×3、36＝2×2×3×3 排成積木，兩邊都有的 2、2、3 搬到短除法左邊 → 12；左邊只算一次，再乘下面剩的 2、3 → 72。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const A = 24, B = 36, FA = [2, 2, 2, 3], FB = [2, 2, 3, 3], PAIR = [0, 1, 3], REST = 2;   // PAIR：上下兩排一樣的是第幾欄（照除的順序）；REST：剩下的那一欄
  const PS = PAIR.map(i => FA[i]), GCD = PS.reduce((a, b) => a * b), RA = FA[REST], RB = FB[REST], LCM = GCD * RA * RB;
  const ROWS = [[A, B]]; PS.forEach(p => { const r = ROWS[ROWS.length - 1]; ROWS.push([r[0] / p, r[1] / p]); });   // 短除法每一列
  const EG = PS.join('×'), EL = PS.concat(RA, RB).join('×');
  const S = {
    id: 'U', title: '短除法：最大公因數和最小公倍數', icon: '🧮', H: 416,
    key: { a: A, b: B, fa: FA, fb: FB, ps: PS, rest: [RA, RB], rows: ROWS, gcd: GCD, lcm: LCM, mul: A * B },   // test 用列舉重算
    v0: { in: 0, d: 0, gc: 0, lc: 0, chk: 0, bad: 0, end: 0 },
    steps: [
      { t: '24＝2×2×2×3，36＝2×2×3×3。把每個質因數排成一塊積木。', v: { in: 1 } },
      { t: '兩邊都有 2，就一起除以 2，把 2 記在左邊。24 和 36 變成 12 和 18。', v: { d: 1 }, ms: 2600 },
      { t: '12 和 18 還有共同的 2，再除一次，變成 6 和 9。', v: { d: 2 }, ms: 2600 },
      { t: '6 和 9 都有 3，除以 3，剩下 2 和 3。除了 1，沒有共同的因數了，停！', v: { d: 3 }, ms: 2600 },
      { t: '左邊的 2、2、3 是兩邊都有的。全部乘起來是 12，就是最大公因數。', v: { gc: 1 }, ms: 1400 },
      { t: '最小公倍數：左邊的只算一次，再乘下面剩的 2 和 3，就是 72。', v: { lc: 1 }, ms: 1400 },
      { t: '看積木：前面 4 塊是 24，後面 4 塊是 36。中間的 2、2、3 兩邊一起用，所以最小。', v: { chk: 1 }, ms: 1400 },
      { t: '小心！直接算 24×36＝864，兩邊都有的 2、2、3 算了兩次，多乘了 12，太大了。', v: { chk: 0, bad: 1 }, ms: 1400 },
      { t: '別弄反！公因數不會比 24 大，12 才對；公倍數不會比 36 小，72 才對。', v: { bad: 0, end: 1 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const K = { com: [C.priL, C.pri], a: [C.blueL, C.blue], b: [C.okL, C.ok], no: [C.noL, C.no], raw: [C.paper, C.ink] };
      const blk = (x, y, n, k, op) => h.g(op, h.rect(x, y, 44, 44, { fill: K[k][0], c: K[k][1], w: 3, rx: 7 }) + T(x + 22, y + 32, n, 28));
      const PX = 64, BX = 82, Y = [22, 84], LX = 368, CX = [482, 572], CY = r => 46 + r * 64;   // 左邊積木、右邊短除法的位置
      const box = (x, y, w, s, fill, c, size) => h.rect(x, y, w, 46, { fill, c, rx: 10 }) + T(x + w / 2, y + 33, s, size || 26);
      let s = '', g = '';

      // 左邊：兩排積木（除過的變橘色，剩下的變藍、綠），留在原地當紀錄
      [FA, FB].forEach((f, k) => {
        g += T(14, Y[k] + 32, `${k ? B : A}＝`, 28, { anchor: 'start' });
        f.forEach((n, i) => {
          const r = PAIR.indexOf(i), hot = r >= 0 ? v.d > r + 0.02 : v.d > 2.5;
          g += blk(BX + i * PX, Y[k], n, hot ? (r >= 0 ? 'com' : k ? 'b' : 'a') : 'raw');
          if (i) g += T(BX + i * PX - 10, Y[k] + 30, '×', 22);
        });
      });
      s += h.g(half(v.in), g) + h.g(half(v.in) * off(v.d), T(496, 74, '最大公因數？', 30) + T(496, 134, '最小公倍數？', 30));

      // 右邊：短除法。左邊那一行和最下面那一列是飛過來的積木
      const sd = half(v.d);
      ROWS.forEach((row, r) => {
        const op = r ? half(v.d - r + 1) : sd;
        if (r < PS.length) {
          row.forEach((n, k) => { s += T(CX[k], CY(r) + 12, n, 32, { op }); });
          const on = half(v.d - r); s += h.path(`M428 ${CY(r) - 26}V${CY(r) + 30}H620`, { c: C.ink, w: 3, op: r ? on : sd });
        }
      });
      const mv = x => c1((x - 0.15) / 0.35);   // 先看清楚哪兩塊一樣，再搬；搬到了，右邊才寫下一列
      const fly = (i, k, t, x1, y1, kind, op) => blk(h.lerp(BX + i * PX, x1, t), h.lerp(Y[k], y1, t), k ? FB[i] : FA[i], kind, op);
      PAIR.forEach((i, r) => {
        const t = mv(v.d - r), y = CY(r) - 22, op = c1(t * 8);
        s += fly(i, 1, t, LX, y, 'com', op * c1(2.6 - t * 4)) + fly(i, 0, t, LX, y, 'com', op);   // 兩塊合成一塊
      });
      const tr = mv(v.d - 2), oR = c1(tr * 8);
      s += fly(REST, 0, tr, CX[0] - 22, CY(3) - 22, 'a', oR) + fly(REST, 1, tr, CX[1] - 22, CY(3) - 22, 'b', oR);
      // 要乘的地方框起來：最大公因數＝左邊；最小公倍數＝左邊＋下面
      s += h.rect(LX - 8, CY(0) - 30, 60, 188, { c: C.pri, w: 4, rx: 12, op: half(v.gc) * off(v.lc) });
      s += h.path(`M${LX - 8} ${CY(0) - 30}H${LX + 52}V${CY(3) - 30}H${CX[1] + 30}V${CY(3) + 30}H${LX - 8}Z`, { c: C.pur, w: 4, op: half(v.lc) * off(v.end) });

      // 除的時候先說明顏色
      const lg = (y, k, t, op) => h.g(op, h.rect(120, y, 30, 30, { fill: K[k][0], c: K[k][1], w: 3, rx: 6 }) + T(166, y + 24, t, 26, { anchor: 'start' }));
      s += h.g(half(v.d) * off(v.gc), lg(272, 'com', '兩邊都有的，搬到左邊', 1) + lg(318, 'a', '24 剩下的', half(tr)) + lg(364, 'b', '36 剩下的', half(tr)));

      // 左下：兩個答案
      s += h.g(half(v.gc), T(8, 165, '最大', 22, { anchor: 'start' }) + T(8, 190, '公因數', 22, { anchor: 'start' }) + box(84, 148, 250, `${EG}＝${GCD}`, C.priL, C.pri, 24));
      s += h.g(half(v.lc), T(8, 225, '最小', 22, { anchor: 'start' }) + T(8, 250, '公倍數', 22, { anchor: 'start' }) + box(84, 208, 250, `${EL}＝${LCM}`, C.purL, C.pur, 24));

      // 最下面：把 72 拆開來看
      const bx = i => 36 + i * 54, by = 322, band = half(v.gc) * off(v.bad) * off(v.end);
      g = PS.map((n, i) => blk(bx(i + 1), by, n, 'com')).join('') + blk(bx(0), by, RA, 'a', half(v.lc)) + blk(bx(4), by, RB, 'b', half(v.lc));
      g += h.g(off(v.chk), h.span(bx(1), bx(3) + 44, 312, `${GCD}`, { c: C.pri, size: 26 }));
      g += h.g(off(v.lc), T(460, 334, `${A}＝${GCD}×${RA}`, 28) + T(460, 374, `${B}＝${GCD}×${RB}`, 28));
      g += h.g(half(v.lc) * off(v.chk), T(460, 354, `${GCD}×${RA}×${RB}＝${LCM}`, 32));
      g += h.g(half(v.chk), h.span(bx(0), bx(3) + 44, 312, `${A}`, { c: C.blue, size: 26 }) + h.span(bx(1), bx(4) + 44, 376, `${B}`, { c: C.ok, size: 26, down: 1 }) + T(460, 334, `${A}×${LCM / A}＝${LCM}`, 28) + T(460, 374, `${B}×${LCM / B}＝${LCM}`, 28));
      s += h.g(band, g);
      // 錯法：24×36，共同的算了兩次
      const wx = i => 20 + i * 50 + (i > 3 ? 22 : 0);
      g = FA.map((n, i) => blk(wx(i), by, n, i === REST ? 'a' : 'com')).join('') + FB.map((n, i) => blk(wx(i + 4), by, n, i < 3 ? 'no' : 'b')).join('') + T(wx(4) - 14, by + 31, '×', 24);
      g = h.span(wx(0), wx(3) + 44, 312, `${A}`, { size: 24 }) + h.span(wx(4), wx(7) + 44, 312, `${B}`, { size: 24 }) + g;
      // 36 裡先排共同的 2、2、3，再排自己剩的 3
      s += h.g(half(v.bad), g + h.span(wx(4), wx(6) + 44, 376, '重複算了', { c: C.no, size: 24, down: 1 }) + T(540, 334, `✗ ${A}×${B}`, 28, { fill: C.no }) + T(540, 374, `＝${A * B}`, 28, { fill: C.no }));
      // 最後：四個數排在一條線上
      g = h.line(24, 350, 616, 350, { c: C.mute, w: 4 });
      [[100, GCD, C.pri, '最大公因數'], [276, A, C.ink, ''], [364, B, C.ink, ''], [540, LCM, C.pur, '最小公倍數']].forEach(([x, n, c, t]) => { g += h.circ(x, 350, 10, { fill: c }) + T(x, 332, n, 30) + (t ? T(x, 388, t, 26, { fill: c }) : ''); });
      s += h.g(half(v.end), g + T(320, 388, '原來的兩個數', 24));
      return s;
    },
    prac: [
      { q: '用短除法算 30 和 42 的最大公因數和最小公倍數。', calc: { f: 'both', a: 30, b: 42 }, fields: [{ lab: '最大公因數：' }, { lab: '最小公倍數：' }], ans: [6, 210],
        why: '30 和 42 一起除以 2，變成 15 和 21；再除以 3，剩 5 和 7。最大公因數＝2×3＝6，最小公倍數＝2×3×5×7＝210。寫 1260 是直接 30×42，共同的 2、3 算了兩次。' },
      { q: '18 和 30 的最小公倍數是多少？', calc: { f: 'lcm', a: 18, b: 30 }, opts: ['540', '6', '90', '15'], ans: 2,
        why: '短除法左邊是 2、3，下面剩 3 和 5，全部乘起來：2×3×3×5＝90。540 是直接 18×30，共同的 2、3 算了兩次；6 是最大公因數，弄反了；15 只乘下面的 3×5，忘了乘左邊。' },
      { q: '小安用短除法算 24 和 30：左邊寫 2、3，下面剩 4 和 5。24 和 30 的最大公因數是多少？', calc: { f: 'gcd', a: 24, b: 30, ps: [2, 3], rest: [4, 5] }, opts: ['6', '120', '20', '3'], ans: 0,
        why: '左邊的 2、3 是兩邊都有的，乘起來 2×3＝6。120 是連下面的 4、5 也乘進去，那是最小公倍數；20 只乘下面的 4×5；3 只看最後一次除的數，漏掉前面的 2。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.U = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
