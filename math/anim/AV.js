/* anim/AV.js — 🎬 AV 標準分解式（七上 2-2）：600 和 180 的質因數積木搬進同一個箱子。兩邊都拿得出來的疊在一起＝最大公因數（指數取小）；兩邊都裝得下＝最小公倍數（指數取大）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const P = [2, 3, 5], N = [600, 180], E = [[3, 1, 2], [2, 2, 1]];   // 600＝2^3×3×5^2、180＝2^2×3^2×5
  const LO = P.map((_, p) => Math.min(E[0][p], E[1][p])), HI = P.map((_, p) => Math.max(E[0][p], E[1][p]));
  const val = e => e.reduce((n, k, p) => n * Math.pow(P[p], k), 1), fm = e => e.map((k, p) => k ? P[p] + (k > 1 ? `^{${k}}` : '') : '').filter(Boolean).join('×');
  const GCD = val(LO), LCM = val(HI), BAD = [HI[0], LO[1], LO[2]];   // BAD＝錯法：最大公因數的 2 取大
  const W = 62, BH = 34, SP = 72, X = [24, 410], XB = 217, Y0 = 152, Y1 = 306;   // 積木寬、高、兩疊的距離；兩邊、箱子的左邊；疊積木的底、箱子的底
  const S = {
    id: 'AV', title: '標準分解式：公因數取小、公倍數取大', icon: '🗼', H: 410,
    key: { p: P, n: N, e: E, gcd: GCD, lcm: LCM, bad: BAD, w: W, bh: BH, sp: SP, x: X, xb: XB, y0: Y0, y1: Y1 },
    // g2、g35＝兩邊都有的積木搬進箱子；l2、l35＝多出來的也搬進去；cap＝下面第幾句
    v0: { in: 0, st: 0, look: 0, g2: 0, g35: 0, l2: 0, l35: 0, wr: 0, ck: 0, cap: 0 },
    steps: [
      { t: '把 600 和 180 拆成質因數，一塊積木就是一個質因數，全部乘起來就是原來的數。', v: { in: 1 }, ms: 1600 },
      { t: '一樣的疊起來，從小排到大，疊幾塊，指數就是幾。這叫標準分解式。', v: { st: 1 }, ms: 1800 },
      { t: '先看 2 這一疊：600 有 3 個 2，180 只有 2 個 2。', v: { look: 1 } },
      { t: '公因數要兩邊都拿得出來。2 最多各拿 2 個，疊在一起，所以指數取小的。', v: { look: 0, g2: 1, cap: 1 }, ms: 2400 },
      { t: '3 和 5 兩邊都拿得出 1 個。2^{2}×3×5＝60，這就是最大公因數。', v: { g35: 1, cap: 2 }, ms: 2400 },
      { t: '最小公倍數要裝得下 600，也要裝得下 180。600 有 3 個 2，所以 2 要放 3 個，取大的。', v: { l2: 1, cap: 3 }, ms: 2200 },
      { t: '3 照 180 放 2 個，5 照 600 放 2 個。2^{3}×3^{2}×5^{2}＝1800，兩邊都裝得下。', v: { l35: 1, cap: 4 }, ms: 2400 },
      { t: '別弄反！最大公因數的 2 如果取 3 個，180 只有 2 個 2，拿不出第 3 個。', v: { l35: 0, wr: 1, cap: 5 }, ms: 2000 },
      { t: '檢查：每一疊矮的給 60，高的給 1800，積木剛好用完。所以 60×1800＝600×180。', v: { wr: 0, ck: 1, cap: 6 }, ms: 4200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sm = x => { x = c1(x); return x * x * (3 - 2 * x); }, late = x => c1(x * 6 - 5), go = x => c1((x - 0.3) / 0.7);
      const cap = n => c1((v.cap - n + 1) * 5 - 4) * c1(1 - (v.cap - n) * 5), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 28 }, o));
      const tower = (n, p, i) => [X[n] + p * SP, Y0 - (i + 1) * BH], inBox = (x, p, i) => [x + p * SP, Y1 - (i + 1) * BH];
      const way = (a, b, t) => { const d = sm(t * 2), r = sm(t * 2 - 1); return [h.lerp(a[0], b[0], r), h.lerp(a[1], b[1], d)]; };   // 先往下，再往旁邊
      const st = sm(v.st), wide = h.lerp(43, W, st), L = []; let s = '';

      // 每塊積木現在在哪裡（180 先畫、600 後畫，疊在一起時 600 在上面）
      [1, 0].forEach(n => { let k = -1; const all = E[n].reduce((a, b) => a + b, 0); P.forEach((_, p) => { for (let i = 0; i < E[n][p]; i++) { k++;
        const home = tower(n, p, i), mid = 160 + n * 320, r0 = [mid - 21 + (k - (all - 1) / 2) * 46 * sm(v.in), Y0 - 60]; let q = h.mix(r0, home, st);
        const t = go(i < LO[p] ? (p ? v.g35 : v.g2) : (p ? v.l35 : v.l2)), into = inBox(XB, p, i); if (t > 0) q = way(home, into, t);
        const f = inBox(E[n][p] === HI[p] ? X[0] : X[1], p, i);   // 高的進 1800、矮的進 60
        if (v.ck > 0) q = v.ck < 0.45 ? h.mix(q, home, sm(v.ck / 0.45)) : way(home, f, (v.ck - 0.45) / 0.55);
        L.push({ n, p, i, q, home, same: i < LO[p] && t > 0.995 && v.ck < 0.01, bad: !p && i >= LO[0] && v.wr > 0.5 && v.ck < 0.3 });
      } }); });

      // 箱子
      const crate = (x, op) => h.rect(x - 11, Y1 - 3 * BH - 8, 2 * SP + W + 22, 3 * BH + 15, { fill: C.paper, c: C.ink, w: 3, rx: 8, op });
      s += crate(XB, late(Math.max(v.look, v.g2)) * c1(1 - v.ck * 4)) + crate(X[0], c1(v.ck * 6 - 2)) + crate(X[1], c1(v.ck * 6 - 2));
      // 搬走以後留下虛線的位置
      L.forEach(b => { if (v.st > 0.99 && h.dist(b.q, b.home) > 3) s += h.rect(b.home[0] + 2, b.home[1] + 2, W - 4, BH - 4, { c: C.mute, dash: '6 5', rx: 4 }); });
      // 積木；被蓋住的那塊不寫數字
      s += h.g(c1(v.in * 3), L.map((b, k) => { const hid = L.slice(k + 1).some(o => Math.abs(o.q[0] - b.q[0]) < wide / 2 + 8 && Math.abs(o.q[1] - b.q[1]) < 27), c = b.bad ? 'no' : b.same ? 'ok' : b.n ? 'pri' : 'blue';
        return h.rect(b.q[0] + 1, b.q[1] + 1, wide - 2, BH - 2, { fill: C[c + 'L'], c: C[c], w: 2.5, rx: 4 }) + (hid ? '' : h.text(b.q[0] + wide / 2, b.q[1] + 26, P[b.p], { size: 26 })); }).join(''));

      // 上面的算式
      N.forEach((m, n) => { const x = 160 + n * 320 - st * (n ? -33 : 33), fill = n ? C.pri : C.blue, long = P.map((p, i) => Array(E[n][i]).fill(p).join('×')).join('×'); s += M(160 + n * 320, 36, `${m}＝${long}`, 23, { fill, op: c1(v.in * 3 - 2) * c1(1 - v.st * 3) }) + M(x, 36, `${m}＝${fm(E[n])}`, 27, { fill, op: c1(v.st * 3 - 2) }); });
      // 看 2 這一疊
      const lk = c1(v.look * 5 - 4);
      s += h.g(lk, [0, 1].map(n => h.rect(X[n] - 5, Y0 - E[n][0] * BH - 2, W + 10, E[n][0] * BH + 6, { c: C.pur, w: 4, rx: 8 }) + h.text(X[n] + W / 2, Y0 + 34, `${E[n][0]} 個`, { size: 28, fill: C.pur })).join(''));
      // 錯法：180 沒有第 3 個 2
      const w = late(v.wr), no = tower(1, 0, E[1][0]);
      s += h.g(w, h.rect(no[0] + 2, no[1] + 2, W - 4, BH - 4, { fill: C.noL, c: C.no, w: 3, dash: '6 5', rx: 4 }) + h.text(no[0] + W / 2, no[1] + 26, '？', { size: 24, fill: C.no }) + h.text(532, 240, '180 沒有', { size: 26, fill: C.no }) + h.text(532, 276, `第 ${E[1][0] + 1} 個 2`, { size: 26, fill: C.no }));

      // 下面的結論
      const say = (n, a, b, k) => h.g(cap(n), M(320, 350, a, 30, { fill: C[k] }) + (b ? M(320, 392, b, 26) : ''));
      s += say(1, `2 兩邊都拿得出 ${LO[0]} 個 → 2^{${LO[0]}}`, '公因數：指數取小', 'ok') + say(2, `最大公因數＝${fm(LO)}＝${GCD}`, '兩邊都有的才算，指數取小', 'ok')
        + say(3, `2 要放 ${HI[0]} 個 → 2^{${HI[0]}}`, '公倍數：指數取大', 'blue') + say(4, `最小公倍數＝${fm(HI)}＝${LCM}`, '兩邊都要裝得下，指數取大', 'blue')
        + say(5, `✗ ${fm(BAD)}＝${val(BAD)}`, `180÷${val(BAD)} 除不盡，不是公因數`, 'no')
        + h.g(cap(6), h.text(127, 346, `最小公倍數 ${LCM}`, { size: 27, fill: C.blue }) + h.text(513, 346, `最大公因數 ${GCD}`, { size: 27, fill: C.ok }) + M(320, 393, `${GCD}×${LCM}＝${N[0]}×${N[1]}＝${GCD * LCM}`, 29));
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
