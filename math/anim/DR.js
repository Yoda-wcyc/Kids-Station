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
    id: 'DR', title: '機率：每個結果要一樣容易', icon: '🎲', H: 404,
    key: { sim: SIM, tree: TREE, four: FOUR, grid },
    // p＝第幾步；sim＝長條長多高；tr＝樹狀圖長多遠；dl＝4 次的硬幣發到哪；ro＝骰子滾；dg＝和是 7 的格子亮幾格；st＝格子疊成 11 疊
    v0: { p: 1, in: 0, sim: 0, tr: 0, dl: 0, ro: 0, gr: 0, dg: 0, st: 0 },
    steps: [
      { t: '丟兩枚硬幣，結果有 3 種說法：兩正、一正一反、兩反。機率真的各是 [[1/3]] 嗎？', v: { in: 1 } },
      { t: '看電腦模擬丟 400 次：兩正 101 次、一正一反 192 次、兩反 107 次。看起來一正一反多很多。', v: { p: 2, sim: 1 }, ms: 3000, lin: ['sim'] },
      { t: '把硬幣分成金色、銀色，畫樹狀圖。每一枚正、反一樣容易，所以這 4 種結果也一樣容易。', v: { p: 3, tr: 1 }, ms: 3600, lin: ['tr'] },
      { t: '一正一反占了 2 種，機率是 [[2/4]]＝[[1/2]]。兩正、兩反各只有 1 種，都是 [[1/4]]。', v: { p: 4 }, ms: 1200 },
      { t: '機率 [[1/2]] 說的是丟很多次的大概。只丟 4 次，不一定剛好 2 次一正一反。', v: { p: 5, dl: 1 }, ms: 3600, lin: ['dl'] },
      { t: '丟兩顆骰子，點數和是 7 的機率呢？和有 2～12 共 11 種，就說是 [[1/11]]，這樣不對。', v: { p: 6, ro: 1 }, ms: 1600 },
      { t: '畫 6×6 的格子，兩顆骰子的每種搭配占一格，36 格一樣容易。和是 7 的排成一條斜線，有 6 格。', v: { p: 7, gr: 1, dg: 1 }, ms: 2800 },
      { t: '把和一樣的疊好：7 有 6 格，[[6/36]]＝[[1/6]]；2 只有 1 格，[[1/36]]。差 6 倍，11 種和不一樣容易。', v: { p: 8, st: 1 }, ms: 3000 },
      { t: '先問「每一種一樣容易嗎？」一樣容易，才能用想要的÷全部。', v: { p: 9, gr: 0 }, ms: 1400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), after = x => c1(x * 2.2 - 1.2), on = (a, b = a) => c1(1 - Math.max(a - v.p, v.p - b, 0) * 2.2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const KC = ['blue', 'pri', 'pur'];   // after：等上一步的圖淡掉再開始演
      const coin = (x, y, r, f, m, z) => h.circ(x, y, r, { fill: m === 1 ? C.priL : C.paper, c: m === 1 ? C.pri : m === 2 ? C.mute : C.ink, w: m ? 4 : 3 }) + T(x, y + (z || 24) * 0.36, f, z || 24);   // m：1 金色、2 銀色
      const PIP = [[0, 0], [-1, -1], [1, 1], [1, -1], [-1, 1], [-1, 0], [1, 0]], SHOW = [[], [0], [1, 2], [0, 1, 2], [1, 2, 3, 4], [0, 1, 2, 3, 4], [1, 2, 3, 4, 5, 6]];
      const die = (x, y, a, n, m) => h.rect(x - a / 2, y - a / 2, a, a, { fill: m === 1 ? C.priL : C.paper, c: m === 1 ? C.pri : C.mute, w: a > 50 ? 4 : 3, rx: a * 0.18 }) + SHOW[n].map(i => h.circ(x + PIP[i][0] * a * 0.26, y + PIP[i][1] * a * 0.26, a * 0.09)).join('');
      let s = '';

      // ── 3 種說法、模擬的長條（1 次＝1 點高）──
      if (on(1, 2)) {
        const B = 286, W = 120, even = 400 / 3; let g = h.line(40, B, 600, B, { w: 3 });
        [130, 320, 510].forEach((x, i) => {
          const n = SIM[i] * v.sim;
          g += h.rect(x - W / 2, B - n, W, n, { fill: C[KC[i] + 'L'], c: C[KC[i]], w: 3 }) + h.rect(x - W / 2, B - even, W, even, { c: C.mute, w: 3, dash: '8 6' });
          g += h.g(on(1), h.math(x, 232, '[[1/3]]？', { size: 32 })) + h.g(on(2), T(x, 268, Math.round(n) + ' 次', 30));
          g += coin(x - 27, 324, 24, i === 2 ? '反' : '正') + coin(x + 27, 324, 24, i === 0 ? '正' : '反') + T(x, 388, NAME[i], 27, { fill: C[KC[i]] });
        });
        g += h.g(on(1), T(320, 60, '3 種說法，各占 1 份？', 30)) + h.g(on(2), T(320, 40, '電腦模擬 400 次', 30) + T(510, 138, '虛線：一樣多時', 23, { fill: C.mute }));
        s += h.g(on(1, 2) * v.in, g);
      }

      // ── 樹狀圖：金色 → 銀色 → 4 種結果 ──
      if (on(3, 4)) {
        const O = [46, 202], A = [[170, 112], [170, 292]], Y = [66, 158, 246, 338], tr = after(v.tr), t1 = c1(tr * 3), t2 = c1(tr * 3 - 1.3), t3 = c1(tr * 4 - 3), hot = c1(v.p * 2 - 7); let g = '';
        A.forEach((a, i) => { g += h.seg(O, h.mix(O, a, t1), { w: 4 }); [0, 1].forEach(j => { const b = [316, Y[i * 2 + j]]; g += h.g(t2, h.seg(a, h.mix(a, b, t2), { w: 4 })); }); });
        g += h.circ(O[0], O[1], 8);
        A.forEach((a, i) => { g += h.g(late(t1), coin(a[0], a[1], 28, '正反'[i], 1, 26)); [0, 1].forEach(j => { g += h.g(late(t2), coin(316, Y[i * 2 + j], 28, '正反'[j], 2, 26)); }); });
        TREE.forEach((r, i) => { const k = KC[kind(r)]; g += h.g(t3, h.rect(376, Y[i] - 25, 78, 50, { fill: C.paper, c: C.ink, rx: 8 }) + h.rect(376, Y[i] - 25, 78, 50, { fill: C[k + 'L'], c: C[k], w: 4, rx: 8, op: hot }) + T(415, Y[i] + 9, r, 27)); });
        g += T(170, 31, '金色', 26, { fill: C.pri }) + T(316, 31, '銀色', 26) + h.g(t3, T(415, 31, '結果', 26));
        g += h.g(on(3) * t3, T(552, 186, '4 種', 32) + T(552, 228, '一樣容易', 30));
        g += h.g(on(4), h.path(`M464 ${Y[1]}H474V${Y[2]}H464`, { c: C.pri, w: 4 }) + h.math(556, Y[0] + 8, '兩正 [[1/4]]', { size: 27, fill: C.blue }) + T(558, 182, '一正一反', 27, { fill: C.pri }) + h.math(558, 234, '[[2/4]]＝[[1/2]]', { size: 28, fill: C.pri }) + h.math(556, Y[3] + 8, '兩反 [[1/4]]', { size: 27, fill: C.pur }));
        s += h.g(on(3, 4), g);
      }

      // ── 只丟 4 次：不一定剛好 2 次 ──
      if (on(5)) {
        let g = T(320, 34, '丟 4 次，一正一反可能有幾次？', 28);
        FOUR.forEach((r, j) => {
          const y = 88 + j * 72, vis = q => c1(after(v.dl) * 13 - j * 4 - q);
          g += T(62, y + 9, ['第 1 組', '第 2 組', '第 3 組'][j], 24);
          r.forEach((f, q) => { const x = 148 + q * 92; g += h.g(vis(q), (kind(f) === 1 ? h.rect(x - 24, y - 28, 88, 56, { fill: C.okL, c: C.ok, w: 3, rx: 10 }) : '') + coin(x, y, 19, f[0], 1, 22) + coin(x + 40, y, 19, f[1], 2, 22)); });
          g += h.g(vis(3), T(572, y + 10, r.filter(f => kind(f) === 1).length + ' 次', 30, { fill: C.ok }));
        });
        g += h.g(late(after(v.dl)), h.rect(60, 300, 520, 76, { fill: C.priL, c: C.pri, w: 3, rx: 12 }) + T(320, 348, `電腦模擬 400 次：${SIM[1]} 次，接近一半`, 29));
        s += h.g(on(5), g);
      }

      // ── 骰子的錯法：11 種和 ──
      const CX = n => 320 + (n - 7) * 53;
      if (on(6)) {
        const r = 360 * (1 - v.ro), roll = (x, n, m) => `<g transform="rotate(${r.toFixed(1)} ${x} 72)">${die(x, 72, 84, n, m)}</g>`;
        let g = roll(250, 3, 1) + roll(390, 4, 2) + T(320, 84, '＋', 34) + T(320, 162, '點數和是 7 的機率？', 28);
        for (let n = 2; n <= 12; n++) g += h.rect(CX(n) - 23, 188, 46, 50, { fill: n === 7 ? C.noL : C.paper, c: n === 7 ? C.no : C.mute, w: n === 7 ? 4 : 2.5, rx: 6 }) + T(CX(n), 222, n, 26);
        g += h.rect(110, 268, 420, 96, { fill: C.noL, c: C.no, w: 3, rx: 12 }) + h.math(320, 326, '✗ 11 種裡的 1 種，[[1/11]]', { size: 29 });
        s += h.g(on(6), g);
      }

      // ── 6×6 格子（直的一排是金色那顆）→ 照點數和疊成 11 疊 ──
      const gp = on(7, 8) * c1(v.gr * 2);
      if (gp > 0.01) {
        const t = c1(v.st * 1.15), t0 = c1(1 - v.st * 10), B = 332, HT = 36, back = late(c1(v.st * 2 - 1));
        let g = grid(h, 72, 62, 52, 6, (i, x, y, side) => h.g(t0, die(x, y, 38, i + 1, side ? 2 : 1)), (i, j, x, y) => {
          const n = i + j + 2, up = i - Math.max(0, n - 7), lit = n === 7 ? c1(v.dg * 20 - 13 - i) : 0, two = n === 2 ? back : 0;   // up＝在那一疊的第幾格
          return { x: h.lerp(x, CX(n), t), y: h.lerp(y, B - (up + 0.5) * HT, t), h: h.lerp(48, HT - 3, t), fill: lit > 0.5 ? C.priL : two > 0.5 ? C.noL : C.blueL, c: lit > 0.5 ? C.pri : two > 0.5 ? C.no : C.blue, lw: lit > 0.5 || two > 0.5 ? 4 : 2, in: T(x, y + 9, n, 25, { op: t0 }) };
        });
        for (let n = 2; n <= 12; n++) g += T(CX(n), 360, n, 26, { op: back, fill: n === 7 ? C.pri : n === 2 ? C.no : C.ink });
        g += h.g(on(7), T(512, 112, '6×6＝36 格', 30) + T(512, 152, '一樣容易', 28) + T(512, 236, '和是 7', 30, { fill: C.pri }) + T(512, 278, '有 6 格', 30, { fill: C.pri }));
        g += h.g(back, h.math(320, 78, '[[6/36]]＝[[1/6]]', { size: 30, fill: C.pri }) + h.math(CX(2), 262, '[[1/36]]', { size: 28, fill: C.no }) + T(320, 391, '11 種和，不一樣容易', 28));
        s += h.g(gp, g);
      }

      // ── 收尾 ──
      const e = on(9);
      if (e) {
        const card = (x, k, a, b, d) => h.rect(x, 74, 284, 180, { fill: C[k + 'L'], c: C[k], w: 3, rx: 14 }) + T(x + 142, 118, a, 30) + T(x + 142, 176, b, 27) + T(x + 142, 224, d, 27);
        s += h.g(e, T(320, 42, '每一種一樣容易嗎？', 32) + h.g(1, card(24, 'ok', '✓ 一樣容易', '兩枚硬幣：4 種', '兩顆骰子：36 格'), `translate(${((e - 1) * 60).toFixed(1)} 0)`) + h.g(1, card(332, 'no', '✗ 不一樣', '硬幣的 3 種說法', '骰子的 11 種和'), `translate(${((1 - e) * 60).toFixed(1)} 0)`)
          + h.rect(130, 284, 380, 100, { fill: C.priL, c: C.pri, w: 3, rx: 14 }) + h.math(320, 344, '機率＝[[想要的/全部]]', { size: 32 }));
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
