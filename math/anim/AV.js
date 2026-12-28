/* anim/AV.js — 🎬 AV 標準分解式（七上 2-2）：600 和 180 的質因數積木搬進同一個箱子。兩邊都拿得出來的疊在一起＝最大公因數（指數取小）；兩邊都裝得下＝最小公倍數（指數取大）。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：左邊永遠是 600（藍）、右邊永遠是 180（橘），中間的箱子裝答案；兩邊都有的是綠色。 */
(function (G) {
  'use strict';
  const P = [2, 3, 5], N = [600, 180], E = [[3, 1, 2], [2, 2, 1]];   // 600＝2^3×3×5^2、180＝2^2×3^2×5
  const LO = P.map((_, p) => Math.min(E[0][p], E[1][p])), HI = P.map((_, p) => Math.max(E[0][p], E[1][p]));
  const val = e => e.reduce((n, k, p) => n * Math.pow(P[p], k), 1), pw = (p, k) => P[p] + (k > 1 ? `^{${k}}` : ''), fm = e => e.map((k, p) => pw(p, k)).join('×');
  const GCD = val(LO), LCM = val(HI), BAD = [HI[0], LO[1], LO[2]];   // BAD＝錯法：最大公因數的 2 取大
  const W = 58, BH = 62, SP = 62, X = [10, 448], XB = 229, Y0 = 256;   // 一塊積木寬、高、兩疊的距離；600、180、中間箱子的左邊；全部站在同一條底線上
  const TOP = Y0 - 3 * BH, RY = 168;   // 最上面一排的高度，積木都從這裡橫著走；RY＝第 1 步那一排
  const S = {
    id: 'AV', title: '標準分解式：公因數取小、公倍數取大', icon: '🗼', H: 384, look: 2,
    key: { p: P, n: N, e: E, gcd: GCD, lcm: LCM, bad: BAD, w: 62, bh: 34, sp: 72, x: [24, 410], xb: 217, y0: 152, y1: 306 },   // w 以後是舊畫法的位置（key 不能改），新的在 geo
    geo: { w: W, bh: BH, x: X, xb: XB, y0: Y0 },
    // g2、g35＝兩邊都有的積木搬進箱子；l2、l35＝多出來的也搬進去；wr＝錯法；ck＝重新分成兩箱
    v0: { in: 0, st: 0, look: 0, g2: 0, g35: 0, l2: 0, l35: 0, wr: 0, ck: 0 },
    steps: [
      { t: '把 600 和 180 拆成質因數，一塊積木就是一個質因數，全部乘起來就是原來的數。', v: { in: 1 }, ms: 2400, lin: ['in'] },
      { t: '一樣的疊起來，從小排到大，疊幾塊，指數就是幾。這叫標準分解式。', v: { st: 1 }, ms: 3000, lin: ['st'] },
      { t: '先看 2 這一疊：600 有 3 個 2，180 只有 2 個 2。', v: { look: 1 }, ms: 1400, lin: ['look'] },
      { t: '公因數要兩邊都拿得出來。2 最多各拿 2 個，疊在一起，所以指數取小的。', v: { g2: 1 }, ms: 3000, lin: ['g2'] },
      { t: '3 和 5 兩邊都拿得出 1 個。2^{2}×3×5＝60，這就是最大公因數。', v: { g35: 1 }, ms: 3000, lin: ['g35'] },
      { t: '最小公倍數要裝得下 600，也要裝得下 180。600 有 3 個 2，所以 2 要放 3 個，取大的。', v: { l2: 1 }, ms: 2200, lin: ['l2'] },
      { t: '3 照 180 放 2 個，5 照 600 放 2 個。2^{3}×3^{2}×5^{2}＝1800，兩邊都裝得下。', v: { l35: 1 }, ms: 3000, lin: ['l35'] },
      { t: '別弄反！最大公因數的 2 如果取 3 個，180 只有 2 個 2，拿不出第 3 個。', v: { l35: 0, wr: 1 }, ms: 3000, lin: ['l35', 'wr'] },
      { t: '檢查：每一疊矮的給 60，高的給 1800，積木剛好用完。所以 60×1800＝600×180。', v: { ck: 1 }, ms: 5000, lin: ['ck'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.06);
      const say = (x, y, p, s, z, fill) => h.pop(x, y, p, h.math(0, 0, s, { size: z, fill })), mid = n => X[n] + SP + W / 2, col = n => n ? C.pri : C.blue;
      const turn = (n, p) => (n ? 2 - p : p) * 0.22, more = v.wr > 0 ? 1 - at(v.wr, 0, 0.48) : v.l35;   // 疊塔的順序：左邊從 2 開始、右邊從 5 開始，才不會互相穿過；more＝多出來的 3、5 進箱子多少
      const spot = (x, p, i) => [x + p * SP, Y0 - (i + 1) * BH];
      const way = (a, b, t, y) => t <= 0 ? a : [h.lerp(a[0], b[0], ez(t, 0.22, 0.76)), t < 0.5 ? h.lerp(a[1], y, ez(t, 0, 0.26)) : h.lerp(y, b[1], ez(t, 0.72, 1))];   // 往上、橫著走、放下來
      const ck = v.ck, re = ck > 0.05, L = []; let s = h.band(-60, C.purL);   // re＝第 9 步：舊的收掉了，兩邊重新疊回來

      // 每塊積木現在在哪裡（180 先畫、600 後畫，疊在一起時 600 在上面）。每一疊都從最上面開始拿，j＝第幾個拿
      [1, 0].forEach(n => { let k = -1; const all = E[n].reduce((a, b) => a + b, 0); P.forEach((_, p) => { for (let i = 0; i < E[n][p]; i++) { k++;
        const home = spot(X[n], p, i), j = E[n][p] - 1 - i, o = turn(n, p), st = at(v.st, 0.12 + o, 0.33 + o), same = j < LO[p];
        const t = same ? (p ? at(v.g35, p * 0.45 - 0.41, p * 0.45 - 0.02) : at(v.g2, 0.12 + j * 0.37, 0.48 + j * 0.37)) : p ? at(more, p * 0.45 - 0.41, p * 0.45 - 0.02) : at(v.l2, 0.04, 0.7);
        let q = way([h.lerp(160 + n * 320 + (k - all / 2) * 50 + 2, home[0], ez(st, 0.35, 1)), h.lerp(RY, home[1], ez(st, 0, 0.5))], spot(XB, p, j), t, !same && p === 2 ? TOP - BH : TOP), z = at(v.in, 0.2 + k * 0.08, 0.32 + k * 0.08);   // 多的那塊 5 要越過箱子裡第 3 個 2，走高一排
        if (re) { q = home; z = at(ck, 0.05 + p * 0.07 + i * 0.02, 0.1 + p * 0.07 + i * 0.02);
          if (p === 1) {   // 只有 3 要換邊：600 的 1 塊先到中間等，180 的 2 塊一塊一塊過去，中間的再過來
            const c = spot(XB, 1, 0); q = n ? way(home, spot(X[0], 1, j), at(ck, 0.44 + j * 0.12, 0.56 + j * 0.12), TOP) : ck < 0.68 ? way(home, c, at(ck, 0.32, 0.44), TOP) : way(c, spot(X[1], 1, 0), at(ck, 0.68, 0.8), TOP); } }
        L.push({ n, p, q, home, w: h.lerp(48, W, ez(st, 0.35, 1)), z, same: same && t >= 1 && !re, bad: !p && !same && v.wr > 0.5 && !re });
      } }); });

      // 架子、中間的箱子（上面開口）、搬走以後留下的虛線；最後兩邊的架子變成兩個箱子
      const line = (n, op) => h.line(X[n] - 6, Y0 + 3, X[n] + 2 * SP + W + 6, Y0 + 3, { w: 6, op });
      const tray = (x, op, top) => h.path(`M${x - 8} ${top}V${Y0 + 3}H${x + 2 * SP + W + 8}V${top}`, { fill: C.paper, c: C.ink, w: 6, op });
      s += line(0, at(v.st, 0.04, 0.12)) + line(1, at(v.st, 0.04, 0.12)) + tray(XB, at(v.g2, 0.065, 0.11) * (1 - at(ck, 0, 0.05)), Y0 - 2 * BH + 6) + [0, 1].map(n => tray(X[n], at(ck, 0.24, 0.3), Y0 - 2 * BH + 6)).join('');
      if (v.g2 > 0 && !re) L.forEach(b => { if (h.dist(b.q, b.home) > 3) s += h.rect(b.home[0] + 4, b.home[1] + 4, W - 8, BH - 8, { c: C.mute, w: 3, dash: '8 7', rx: 6, op: 1 - at(ck, 0, 0.05) }); });
      // 積木；被蓋住的那塊不寫數字；看 2 這一疊時其他的變淡
      const dim = at(v.look, 0, 0.3) * out(v.g2), pale = p => p ? 1 - 0.45 * dim : 1;
      s += h.g(re ? 1 : 1 - at(ck, 0, 0.05), L.map((b, k) => { if (b.z <= 0) return ''; const hid = L.slice(k + 1).some(o => Math.abs(o.q[0] - b.q[0]) < b.w / 2 + 10 && Math.abs(o.q[1] - b.q[1]) < 44), c = b.bad ? 'no' : b.same ? 'ok' : b.n ? 'pri' : 'blue', cx = b.q[0] + b.w / 2, cy = b.q[1] + BH / 2;
        const g = h.rect(b.q[0] + 1, b.q[1] + 1, b.w - 2, BH - 2, { fill: C[c], c: C.ink, w: 3, rx: 7 }) + (hid ? '' : h.text(cx, cy + 16, P[b.p], { size: 44, fill: c === 'blue' ? C.paper : h.T.on }));
        return b.z < 1 ? h.pop(cx, cy, b.z, h.g(1, g, `translate(${-cx} ${-cy})`)) : h.g(pale(b.p), g); }).join(''));

      [0, 1].forEach(n => {
        // 大數字 → 縮到架子上面
        const c = 160 + n * 320, t = ez(v.st, 0, 0.12), wd = E[n].reduce((a, b) => a + b, 0) * 25 - 4;
        s += h.g(1 - at(ck, 0.24, 0.28), h.pop(h.lerp(c, n ? 570 : 70, t), h.lerp(130, 56, t), at(v.in, 0, 0.12), h.text(0, 0, N[n], { size: h.lerp(104, 52, t), fill: col(n) })));
        s += h.g(1 - at(v.st, 0, 0.05), h.span(c - wd, c + wd, RY + BH + 14, '', { down: 1, op: at(v.in, 0.74, 0.8) }) + say(c, RY + BH + 66, at(v.in, 0.8, 1), `乘起來＝${N[n]}`, 44));
        // 疊幾塊，指數就是幾：寫在每一疊下面，中間補 ×
        const wd3 = P.map((_, p) => h.mathW(pw(p, E[n][p]), 43)), gap = 36; let x = mid(n) - (wd3[0] + wd3[1] + wd3[2] + 2 * gap) / 2, g = '';
        P.forEach((_, p) => { const o = at(v.st, 0.34 + turn(n, p), 0.46 + turn(n, p)); g += h.g(pale(p), (p ? h.pop(x - gap / 2, 307, n ? at(v.st, 0.34 + turn(n, p - 1), 0.46 + turn(n, p - 1)) : o, h.text(0, 0, '×', { size: 32, fill: col(n) })) : '') + say(x + wd3[p] / 2, 310, o, pw(p, E[n][p]), 43, col(n))); x += wd3[p] + gap; });
        s += h.g(out(v.g2), g + say(mid(n), 368, at(v.look, 0.12 + n * 0.36, 0.4 + n * 0.36), `${E[n][0]} 個 2`, 54, col(n)));
      });
      s += h.g(1 - at(v.look, 0, 0.1), say(320, 368, at(v.st, 0.9, 1), '疊幾塊，指數就是幾', 46));

      // 箱子下面的結論：一次一句。次方要夠大，手機上才看得清楚，所以有次方的字都用 42 以上
      const tell = (p, next, s, z, k) => h.g(out(next), say(320, 336, p, s, z, C[k]));
      s += tell(at(v.g2, 0.86, 0.97), v.g35, `公因數取小：2^{${LO[0]}}`, 54, 'ok') + tell(at(v.g35, 0.88, 1), v.l2, `最大公因數＝${fm(LO)}＝${GCD}`, 48, 'ok')
        + tell(at(v.l2, 0.74, 0.9), Math.max(v.l35, v.wr), `公倍數取大：2^{${HI[0]}}`, 54, 'pur') + (v.wr > 0 ? '' : tell(at(v.l35, 0.88, 1), 0, `最小公倍數＝${fm(HI)}＝${LCM}`, 42.2, 'pur'));
      // 錯法：180 沒有第 3 個 2
      const no = spot(X[1], 0, E[1][0]);
      s += h.g(1 - at(ck, 0, 0.03), h.rect(no[0] + 3, no[1] + 3, W - 6, BH - 6, { fill: C.noL, c: C.no, w: 4, dash: '8 6', rx: 6, op: at(v.wr, 0.55, 0.6) }) + say(no[0] + W / 2, no[1] + 46, at(v.wr, 0.56, 0.64), '？', 42, C.no)
        + say(165, 314, at(v.wr, 0.48, 0.58), `${fm(BAD)}＝${val(BAD)}`, 44, C.no) + say(508, 314, at(v.wr, 0.64, 0.76), `沒有第 ${E[1][0] + 1} 個 2`, 38, C.no) + say(320, 368, at(v.wr, 0.84, 1), `${N[1]}÷${val(BAD)} 除不盡，不是公因數`, 40, C.no));
      // 檢查：高的在左、矮的在右
      const e = at(ck, 0.8, 0.86);
      s += h.g(e, h.arrow([272, 132], [212, 132], { c: C.pur, w: 8, s: 20 }) + h.arrow([368, 208], [428, 208], { c: C.ok, w: 8, s: 20 })) + say(328, 146, e, '高的', 42, C.pur) + say(312, 222, e, '矮的', 42, C.ok);
      s += say(134, 308, at(ck, 0.84, 0.9), `最小公倍數 ${LCM}`, 32, C.pur) + say(518, 308, at(ck, 0.84, 0.9), `最大公因數 ${GCD}`, 32, C.ok) + say(320, 366, at(ck, 0.91, 0.98), `${GCD}×${LCM}＝${N[0]}×${N[1]}＝${GCD * LCM}`, 39);
      return s;
    },
    prac: [
      { q: '2^{2}×3^{3} 和 2^{4}×3×7 的最大公因數是多少？', calc: { f: 'gcd', a: { 2: 2, 3: 3 }, b: { 2: 4, 3: 1, 7: 1 } }, opts: ['48', '3024', '12', '108'], ans: 2,
        why: '2 取 2 個、3 取 1 個，7 只有一邊有，不能拿：2^{2}×3＝12。48 是 2 取了大的 4 個；3024 是全部取大，那是最小公倍數；108 是照抄第一個數。' },
      { q: '2^{3}×3 和 2×3^{2}×5 的最小公倍數，標準分解式是哪一個？', calc: { f: 'lcm', a: { 2: 3, 3: 1 }, b: { 2: 1, 3: 2, 5: 1 } }, opts: ['2^{3}×3^{2}×5', '2×3', '2^{3}×3^{2}', '2^{4}×3^{3}×5'], ans: 0,
        why: '每個質因數都要裝得下，指數取大的：2^{3}×3^{2}×5。2×3 是取小的，那是最大公因數；2^{3}×3^{2} 漏了 5；2^{4}×3^{3}×5 是把指數加起來，太多了。' },
      { q: '兩個數的最大公因數是 4，最小公倍數是 84。其中一個數是 12，另一個數是多少？', calc: { f: 'pair', g: 4, l: 84, a: 12 }, fields: [{ t: 'num' }], ans: [28],
        why: '最大公因數×最小公倍數＝兩數相乘，所以是 4×84÷12＝28。寫 7 是只算 84÷12，忘了乘最大公因數 4。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AV = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
