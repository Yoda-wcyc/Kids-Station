/* anim/DR.js — 🎬 DR 機率（九下 2-2）：兩枚硬幣「3 種說法」不一樣容易 → 樹狀圖 4 種；兩顆骰子 11 種和不一樣容易 → 6×6 格子疊成 11 疊。介面見 math/anim.js 檔頭。
   模擬 400 次是固定種子跑出來的，數字寫死，不要重抽。 */
(function (G) {
  'use strict';
  const SIM = [101, 192, 107], NAME = ['兩正', '一正一反', '兩反'], TREE = ['正正', '正反', '反正', '反反'], kind = s => s === '正正' ? 0 : s === '反反' ? 2 : 1;
  const FOUR = [['正正', '正反', '反反', '正正'], ['反正', '正反', '正正', '反正'], ['反反', '正反', '正正', '反正']];   // 丟 4 次可能長這樣

  // n×n 格子（DR、DS 用同一份）：左上角 x, y、一格 u；hd(第幾個, 中心 x, 中心 y, 0 橫排｜1 直排) 畫表頭；cell(欄, 列, 中心 x, 中心 y) 回要改的 { x, y, w, h, fill, c, lw, dash, op, in }
  const grid = (h, x, y, u, n, hd, cell) => {
    let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const X = x + (i + 0.5) * u, Y = y + (j + 0.5) * u, o = Object.assign({ x: X, y: Y, w: u - 4, h: u - 4, fill: h.C.paper, c: h.C.mute, lw: 2, op: 1, in: '' }, cell(i, j, X, Y)); s += h.g(o.op, h.rect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, { fill: o.fill, c: o.c, w: o.lw, dash: o.dash, rx: 5 }) + o.in); }
    for (let i = 0; i < n; i++) s += hd(i, x + (i + 0.5) * u, y - u / 2, 0) + hd(i, x - u / 2, y + (i + 0.5) * u, 1);
    return s;
  };

  const S = {
    id: 'DR', title: '機率：每個結果要一樣容易', icon: '🎲', H: 400, look: 2,
    key: { sim: SIM, tree: TREE, four: FOUR, grid },
    v0: { p: 0 },   // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: '丟兩枚硬幣，結果有 3 種說法：兩正、一正一反、兩反。機率真的各是 [[1/3]] 嗎？', v: { p: 1 }, ms: 2000, lin: ['p'] },
      { t: '看電腦模擬丟 400 次：兩正 101 次、一正一反 192 次、兩反 107 次。看起來一正一反多很多。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '把硬幣分成金色、銀色，畫樹狀圖。每一枚正、反一樣容易，所以這 4 種結果也一樣容易。', v: { p: 3 }, ms: 4400, lin: ['p'] },
      { t: '一正一反占了 2 種，機率是 [[2/4]]＝[[1/2]]。兩正、兩反各只有 1 種，都是 [[1/4]]。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '機率 [[1/2]] 說的是丟很多次的大概。只丟 4 次，不一定剛好 2 次一正一反。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '丟兩顆骰子，點數和是 7 的機率呢？和有 2～12 共 11 種，就說是 [[1/11]]，這樣不對。', v: { p: 6 }, ms: 2800, lin: ['p'] },
      { t: '畫 6×6 的格子，兩顆骰子的每種搭配占一格，36 格一樣容易。和是 7 的排成一條斜線，有 6 格。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '把和一樣的疊好：7 有 6 格，[[6/36]]＝[[1/6]]；2 只有 1 格，[[1/36]]。差 6 倍，11 種和不一樣容易。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: '先問「每一種一樣容易嗎？」一樣容易，才能用想要的÷全部。', v: { p: 9 }, ms: 3600, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 k 步裡的一小段；on(a, b)＝第 a～b 步才有。顏色：兩正藍、一正一反橘、兩反紫；和是 7 也是橘
      const C = h.C, c1 = h.clamp01, seg = (k, a, b) => c1((c1(v.p - k + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const say = (x, y, t, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return t <= 0 ? '' : t >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, t, h.math(0, m, s, o)); };
      const KC = ['blue', 'pri', 'pur'], INK = { c: C.ink, w: 4 };
      const coin = (x, y, r, f, m, t = 1) => h.pop(x, y, t, h.circ(0, 0, r, { fill: m === 1 ? C.priL : m === 2 ? C.blueL : C.paper, c: m === 1 ? C.pri : C.ink, w: 4 }) + h.text(0, r * 0.4, f, { size: Math.max(32, r * 1.1) }));   // m：1 金色、2 銀色
      const PIP = [[0, 0], [-1, -1], [1, 1], [1, -1], [-1, 1], [-1, 0], [1, 0]], SHOW = [[], [0], [1, 2], [0, 1, 2], [1, 2, 3, 4], [0, 1, 2, 3, 4], [1, 2, 3, 4, 5, 6]];
      const die = (x, y, a, n, m, t = 1, rot = 0) => h.pop(x, y, t, h.g(1, h.rect(-a / 2, -a / 2, a, a, { fill: m === 1 ? C.priL : C.blueL, c: m === 1 ? C.pri : C.ink, w: 4, rx: a * 0.2 }) + SHOW[n].map(i => h.circ(PIP[i][0] * a * 0.26, PIP[i][1] * a * 0.26, a * 0.09)).join(''), `rotate(${rot.toFixed(1)})`));
      const CX = n => 320 + (n - 7) * 56;
      let s = h.band(-60, C.okL);

      // ── 3 種說法各 1 格一樣高的虛線框 → 模擬的長條長出來，跟框對不起來 ──
      if (on(1, 2)) {
        const B = 272, W = 150, K = 1.05, even = 400 / 3 * K, up = ez(seg(2, 0.02, 0.8));
        s += h.line(24, B, 616, B, { w: 5 }) + (v.p <= 1 ? say(320, 72, 1, '丟兩枚硬幣，3 種說法', 44) : say(320, 46, 1, '電腦模擬 400 次', 42));
        [120, 320, 520].forEach((x, i) => {
          const t = seg(1, i * 0.18, i * 0.18 + 0.16), q = seg(1, 0.52 + i * 0.12, 0.64 + i * 0.12), n = SIM[i] * up;
          s += h.rect(x - W / 2, B - n * K, W, n * K, { fill: C[KC[i] + 'L'], c: C[KC[i]], w: 5 }) + h.rect(x - W / 2, B - even, W, even, { c: C.ink, w: 3.5, dash: '10 8', op: q });
          s += (v.p <= 1 ? say(x, B - 54, q, '[[1/3]]？', 44) : say(x, B - 18, seg(2, 0.8 + i * 0.05, 0.88 + i * 0.05), SIM[i] + ' 次', 40)) + coin(x - 33, 312, 30, i === 2 ? '反' : '正', 0, t) + coin(x + 33, 312, 30, i === 0 ? '正' : '反', 0, t) + say(x, 384, t, NAME[i], 38, C[KC[i]]);
        });
      }

      // ── 樹狀圖：金色 → 銀色 → 4 種結果 ──
      if (on(3, 4)) {
        const O = [22, 220], Y = [84, 174, 266, 356], A = [[122, 129], [122, 311]], t1 = seg(3, 0, 0.12), t2 = seg(3, 0.32, 0.46), mid = seg(4, 0, 0.08), side = i => seg(4, 0.52 + i * 0.08, 0.6 + i * 0.08);
        A.forEach((a, i) => { s += h.seg(O, h.mix(O, a, ez(t1)), { w: 5 }); [0, 1].forEach(j => { if (t2) s += h.seg(a, h.mix(a, [258, Y[i * 2 + j]], ez(t2)), { w: 5 }); }); });
        s += h.circ(O[0], O[1], 10) + say(122, 38, 1, '金色', 36, C.pri) + say(258, 38, seg(3, 0.24, 0.32), '銀色', 36);
        A.forEach((a, i) => { s += coin(a[0], a[1], 36, '正反'[i], 1); [0, 1].forEach(j => { s += coin(258, Y[i * 2 + j], 36, '正反'[j], 2, seg(3, 0.44, 0.56)); }); });
        TREE.forEach((r, i) => { const k = kind(r), hot = k === 1 ? mid : side(k / 2); s += h.pop(378, Y[i], seg(3, 0.6 + i * 0.07, 0.68 + i * 0.07), h.rect(-54, -34, 108, 68, { fill: C.paper, ...INK, rx: 14 }) + h.rect(-54, -34, 108, 68, { fill: C[KC[k] + 'L'], c: C[KC[k]], w: 6, rx: 14, op: hot }) + h.text(0, 15, r, { size: 42 })); });
        s += v.p <= 3 ? say(540, 208, seg(3, 0.88, 0.95) || 1, v.p < 2.88 ? '正、反' : '4 種', 48) + say(540, 266, 1, '一樣容易', 44) : '';
        if (v.p > 3) s += h.path(`M444 ${Y[1] - 24}H456V${Y[2] + 24}H444`, { c: C.pri, w: 5, op: mid }) + say(548, 188, seg(4, 0.06, 0.16), NAME[1], 40, C.pri) + say(548, 262, seg(4, 0.22, 0.34), '[[2/4]]＝[[1/2]]', 42, C.pri) + say(516, Y[0] + 13, side(0), '兩正', 40, C.blue) + say(592, Y[0] + 13, side(0), '[[1/4]]', 40, C.blue) + say(516, Y[3] + 13, side(1), '兩反', 40, C.pur) + say(592, Y[3] + 13, side(1), '[[1/4]]', 38, C.pur);
      }

      // ── 只丟 4 次：不一定剛好 2 次 ──
      if (on(5, 5)) {
        s += say(320, 44, 1, '丟 4 次，一正一反有幾次？', 40);
        FOUR.forEach((r, j) => {
          const y = 104 + j * 84, at = q => seg(5, (j * 5 + q) * 0.056, (j * 5 + q) * 0.056 + 0.06);
          r.forEach((f, q) => { const x = 40 + q * 124; s += (kind(f) === 1 ? h.rect(x - 32, y - 36, 120, 72, { fill: C.priL, c: C.pri, w: 5, rx: 16, op: at(q) }) : '') + coin(x, y, 27, f[0], 1, at(q)) + coin(x + 56, y, 27, f[1], 2, at(q)); });
          s += say(574, y + 16, at(4), r.filter(f => kind(f) === 1).length + ' 次', 46, C.pri);
        });
        s += say(320, 376, seg(5, 0.86, 0.94), `電腦模擬 400 次：${SIM[1]} 次，接近一半`, 34);
      }

      // ── 骰子的錯法：把 11 種和當成一樣容易 ──
      if (on(6, 6)) {
        const rot = 360 * (1 - ez(seg(6, 0, 0.26)));
        s += die(90, 92, 104, 3, 1, 1, -rot) + h.text(170, 106, '＋', { size: 44 }) + die(250, 92, 104, 4, 2, 1, rot) + say(468, 108, 1, '和是 7 的機率？', 40);
        for (let n = 2; n <= 12; n++) s += h.pop(CX(n), 216, seg(6, 0.24 + (n - 2) * 0.03, 0.34 + (n - 2) * 0.03), h.rect(-25, -29, 50, 58, { fill: C.paper, ...INK, rx: 10 }) + h.rect(-25, -29, 50, 58, { fill: C.priL, c: C.pri, w: 6, rx: 10, op: n === 7 ? seg(6, 0.66, 0.7) : 0 }) + h.math(0, 13, String(n), { size: 36 }));
        s += say(184, 342, seg(6, 0.68, 0.78), '11 種裡的 1 種', 42) + say(490, 344, seg(6, 0.84, 0.94), '就是 [[1/11]] ✗', 46, C.no);
      }

      // ── 6×6 格子 → 和一樣的整條搬走，疊成 11 疊（從 12 開始搬，才不會互相穿過）──
      if (on(7, 8)) {
        const U = 54, B = 346, HT = 36, go = n => ez(seg(8, (12 - n) * 0.068, (12 - n) * 0.068 + 0.068)), t0 = 1 - seg(8, 0, 0.04), big = seg(8, 0.77, 0.84), one = seg(8, 0.86, 0.92);   // go：一次只搬一組
        s += h.rect(68, 64, 320, 320, { c: C.ink, w: 3, dash: '8 8', op: v.p <= 7 ? 1 - seg(7, 0.4, 0.46) : 0 });
        const pass = keep => grid(h, 66, 62, U, 6, (i, x, y, side) => keep(1) ? h.g(t0, die(x, y, 42, i + 1, side ? 2 : 1)) : '', (i, j, x, y) => {
          const n = i + j + 2, t = go(n), up = i - Math.max(0, n - 7), lit = n === 7 && seg(7, 0.6 + i * 0.05, 0.64 + i * 0.05) > 0.5, two = n === 2 && one > 0; if (!keep(t)) return { op: 0 };   // up＝在那一疊的第幾格
          return { op: seg(7, 0.1 + (j * 6 + i) * 0.01, 0.14 + (j * 6 + i) * 0.01), x: h.lerp(x, CX(n), t), y: h.lerp(y, B - (up + 0.5) * HT, t), h: h.lerp(U - 4, HT - 3, t), fill: lit ? C.priL : two ? C.purL : C.paper, c: lit ? C.pri : two ? C.pur : C.ink, lw: lit || two ? 5 : 3, in: h.math(h.lerp(x, CX(n), t), h.lerp(y, B - (up + 0.5) * HT, t) + 12, String(n), { size: 32, op: 1 - c1(t * 3 - 2) }) };
        });
        s += pass(t => t === 0 || t === 1) + pass(t => t > 0 && t < 1);   // 正在搬的畫在最上面
        if (v.p > 7) for (let n = 2; n <= 12; n++) s += say(CX(n), 386, c1(go(n) * 4 - 3), String(n), 38, n === 7 ? C.pri : n === 2 ? C.pur : C.ink);
        if (v.p <= 7) s += say(516, 120, seg(7, 0.48, 0.56), '6×6＝36 格', 40) + say(516, 172, seg(7, 0.52, 0.6), '一樣容易', 40) + say(516, 270, seg(7, 0.6, 0.68), '和是 7', 44, C.pri) + say(516, 328, seg(7, 0.9, 0.98), '有 6 格', 44, C.pri);
        else s += say(320, 74, big, '[[6/36]]＝[[1/6]]', 42, C.pri) + say(CX(2) + 6, 244, one, '[[1/36]]', 40, C.pur) + say(536, 84, seg(8, 0.93, 1), '差 6 倍', 46);
      }

      // ── 收尾：同一件事兩種數法，先問是不是一樣容易 ──
      if (on(9, 9)) {
        const cell = (x, y, t, a, good) => h.pop(x, y, t, h.rect(-104, -36, 208, 72, { fill: good ? C.paper : C.noL, c: good ? C.ok : C.no, w: 5, rx: 16 }) + h.math(0, 16, a + (good ? ' ✓' : ' ✗'), { size: 44, fill: good ? C.ok : C.no }));
        s += say(320, 52, 1, '每一種一樣容易嗎？', 46) + coin(62, 124, 32, '正', 1) + coin(122, 124, 32, '反', 2) + die(62, 216, 54, 3, 1) + die(124, 216, 54, 4, 2);
        s += cell(284, 124, seg(9, 0.04, 0.14), '4 種', 1) + cell(514, 124, seg(9, 0.2, 0.3), '3 種', 0) + cell(284, 216, seg(9, 0.36, 0.46), '36 格', 1) + cell(514, 216, seg(9, 0.52, 0.62), '11 種', 0);
        s += h.pop(320, 328, seg(9, 0.74, 0.86), h.rect(-210, -62, 420, 124, { fill: C.priL, ...INK, rx: 18 }) + h.math(0, 14, '機率＝[[想要的/全部]]', { size: 46 }));
      }
      return s;
    },
    prac: [
      { q: '丟兩顆骰子，點數和是 5 的機率是多少？', calc: { f: 'sum', s: 5 }, opts: ['[[1/11]]', '[[1/9]]', '[[1/18]]'], ans: 1,
        why: '36 格裡，1＋4、2＋3、3＋2、4＋1 共 4 格，[[4/36]]＝[[1/9]]。[[1/11]] 是把 11 種和當成一樣容易；[[1/18]] 是沒把 1＋4 和 4＋1 分開，只算了 2 格。' },
      { q: '一枚公正的硬幣，已經連續 3 次都是正面。第 4 次是正面的機率是多少？', calc: { f: 'next', n: 3 }, opts: ['[[1/16]]', '[[1/8]]', '[[1/2]]'], ans: 2,
        why: '硬幣不會記得前面的結果，第 4 次還是正、反一樣容易，[[1/2]]。[[1/16]] 是從頭開始，連續 4 次都正面的機率；[[1/8]] 是前 3 次都正面的機率。' },
      { q: '丟一枚硬幣和一顆骰子，硬幣正面而且骰子是偶數的機率是多少？', calc: { f: 'both' }, opts: ['[[1/4]]', '[[1/2]]', '[[3/8]]'], ans: 0,
        why: '全部有 2×6＝12 種，正面配 2、4、6 有 3 種，[[3/12]]＝[[1/4]]。[[1/2]] 是只看硬幣或只看骰子；[[3/8]] 是把全部算成 2＋6＝8 種，要用乘的。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DR = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
