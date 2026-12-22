/* anim/DS.js — 🎬 DS 抽兩次（九下 2-2）：3 紅 2 白編號。放回 5×5＝25 格；不放回拿掉對角線剩 20 格；一次抽兩顆＝沿對角線摺起來變 10 對。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const BALL = ['紅1', '紅2', '紅3', '白1', '白2'], RED = 3, N = BALL.length;

  // n×n 格子（DR、DS 用同一份）：左上角 x, y、一格 u；hd(第幾個, 中心 x, 中心 y, 0 橫排｜1 直排) 畫表頭；cell(欄, 列, 中心 x, 中心 y) 回要改的 { x, y, w, h, fill, c, lw, dash, op, in }
  const grid = (h, x, y, u, n, hd, cell) => {
    let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const X = x + (i + 0.5) * u, Y = y + (j + 0.5) * u, o = Object.assign({ x: X, y: Y, w: u - 4, h: u - 4, fill: h.C.paper, c: h.C.mute, lw: 2, op: 1, in: '' }, cell(i, j, X, Y)); s += h.g(o.op, h.rect(o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, { fill: o.fill, c: o.c, w: o.lw, dash: o.dash, rx: 5 }) + o.in); }
    for (let i = 0; i < n; i++) s += hd(i, x + (i + 0.5) * u, y - u / 2, 0) + hd(i, x - u / 2, y + (i + 0.5) * u, 1);
    return s;
  };

  const S = {
    id: 'DS', title: '抽兩次：放回和不放回', icon: '🎱', H: 404,
    key: { ball: BALL, red: RED, grid },
    // p＝第幾步；out＝第 1 顆拿出來；nm＝球排開、寫號碼；hd＝球搬去當表頭；c＝格子長幾格；dg＝對角線拿掉；rr、rw、wr＝亮「紅紅、紅白、白紅」；fd＝沿對角線摺
    v0: { p: 1, in: 0, out: 0, nm: 0, hd: 0, c: 0, dg: 0, rr: 0, rw: 0, wr: 0, fd: 0 },
    steps: [
      { t: '袋子裡 3 紅 2 白，抽兩次。想知道兩次都紅的機率，先問：第 1 顆有沒有放回去？', v: { in: 1, out: 1 }, ms: 2200 },
      { t: '先把每顆球編號：紅1、紅2、紅3、白1、白2。這樣每一顆被抽到的機會都一樣。', v: { p: 2, nm: 1 }, ms: 1800 },
      { t: '有放回：第 1 顆有 5 種，第 2 顆還是 5 種。每一格是一種結果，5×5＝25 格，一樣容易。', v: { p: 3, hd: 1, c: 1 }, ms: 4000, lin: ['c'] },
      { t: '兩顆都紅的有 3×3＝9 格，所以機率是 [[9/25]]。', v: { p: 4, rr: 1 }, ms: 1800 },
      { t: '沒放回：第 1 顆不在袋子裡了，同一顆不可能抽到兩次。斜斜那 5 格要拿掉。', v: { p: 5, rr: 0, dg: 1 }, ms: 2400 },
      { t: '剩下 20 格，兩顆都紅有 6 格，機率是 [[6/20]]＝[[3/10]]。還寫 [[9/25]]，就是讓同一顆抽到兩次。', v: { p: 6, rr: 1 }, ms: 1800 },
      { t: '沒放回，抽到一紅一白呢？只算先紅後白是 6 格，寫 [[6/20]] 就漏掉一半了。', v: { p: 7, rr: 0, rw: 1 }, ms: 1800 },
      { t: '先白後紅也是一紅一白，還有 6 格。一共 12 格，機率是 [[12/20]]＝[[3/5]]。', v: { p: 8, wr: 1 }, ms: 1800 },
      { t: '一次抽兩顆，也不會是同一顆。紅1紅2 和 紅2紅1 疊成 1 對，10 對裡有 3 對兩紅，還是 [[3/10]]。', v: { p: 9, rw: 0, wr: 0, rr: 1, fd: 1 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), on = (a, b = a) => c1(1 - Math.max(a - v.p, v.p - b, 0) * 2.2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const red = i => i < RED, ball = (x, y, r, i, num) => h.circ(x, y, r, { fill: red(i) ? C.noL : C.paper, c: red(i) ? C.no : C.ink, w: r > 14 ? 3.5 : 2.5 }) + T(x, y + 8, BALL[i], Math.min(28, r), { op: num });
      const bag = (x, y, w, ht) => h.path(`M${x - w * 0.32} ${y - ht / 2}Q${x - w * 0.62} ${y + ht / 2} ${x - w * 0.4} ${y + ht / 2}H${x + w * 0.4}Q${x + w * 0.62} ${y + ht / 2} ${x + w * 0.32} ${y - ht / 2}`, { fill: C.blueL, c: C.blue, w: 4 });
      const BAG = [[140, 236], [100, 262], [180, 262], [116, 312], [166, 312]];   // 球在袋子裡的位置
      let s = '';

      // ── 袋子：第 1 顆拿出來，放回去嗎？──
      if (on(1)) {
        let g = bag(140, 260, 210, 190);
        const small = (y, t, k, n) => h.arrow([256, 210], [366, y + 20], { c: C[k], w: 5, s: 16 }) + T(502, y - 34, t, 27, { fill: C[k] }) + h.rect(386, y - 16, 232, 60, { fill: C.blueL, c: C.blue, w: 3, rx: 14 }) + BALL.map((_, i) => i >= 5 - n ? ball(502 + (i - 2 - (5 - n) / 2) * 42, y + 14, 16, i, 0) : '').join('');
        g += h.g(late(v.out), small(116, '放回去：還是 5 顆', 'ok', 5) + small(290, '沒放回：剩 4 顆', 'no', 4)) + T(140, 34, '第 1 顆', 26, { op: late(v.out) });
        s += h.g(on(1) * v.in, g);
      }

      // ── 球：袋子裡 → 排開寫號碼 → 搬到格子上面當表頭 ──
      const hx = c1(v.hd * 4), hd = hx * (2 - hx), c = c1((v.c - 0.35) / 0.65);   // 球先搬完，格子才開始長
      const GX = 76, GY = 78, U = 59, at = i => { const b = i ? BAG[i] : [140, h.lerp(BAG[0][1], 78, v.out)], r = [92 + i * 114, 136], a = [h.lerp(b[0], r[0], v.nm), h.lerp(b[1], r[1], v.nm)]; return [h.lerp(a[0], GX + (i + 0.5) * U, hd), h.lerp(a[1], GY - U / 2 - 1, hd)]; };
      const R = h.lerp(h.lerp(24, 42, v.nm), 24.5, hd);
      s += h.g(v.in, BALL.map((_, i) => ball(...at(i), R, i, late(v.nm))).join(''));
      s += h.g(on(2) * c1(1 - hx * 2), BALL.map((_, i) => h.math(92 + i * 114, 248, '[[1/5]]', { size: 30 })).join('') + T(320, 320, '每一顆機會一樣', 30) + T(320, 370, '只說「紅、白」就不行：紅有 3 顆，比較容易', 25, { fill: C.no }));

      // ── 格子：直的一排＝第 1 顆，橫的一排＝第 2 顆 ──
      if (v.hd > 0.01) {
        const dot = (x, y, i) => h.circ(x, y, 10, { fill: red(i) ? C.no : C.paper, c: red(i) ? C.no : C.ink, w: 2.5 });
        const cells = keep => grid(h, GX, GY, U, N, (i, x, y, side) => side && keep(1, 0) ? h.g(c1(hx * 3 - 2), ball(x - 1, y, R, i, 1)) : '', (i, j, x, y) => {
          if (!keep(i, j)) return { op: 0 };
          const k = c1(c * (N * N + 1) - i * N - j), o = { op: k, in: dot(x - 12, y, i) + dot(x + 12, y, j) };
          const lit = red(i) && red(j) ? v.rr : red(i) ? v.rw : red(j) ? v.wr : 0;
          if (c1(lit * 6 - i % 3 - j % 3) > 0.5) Object.assign(o, { fill: C.priL, c: C.pri, lw: 4 });
          if (i === j && v.dg > 0.01) {   // 同一顆抽兩次：先打叉，再拿掉
            const w = c1(v.dg * 3), gone = c1(v.dg * 3 - 1.6);
            return { fill: 'none', c: C.mute, dash: '5 5', op: k, in: h.g(1 - gone, o.in) + h.line(x - 20, y - 20, x - 20 + 40 * w, y - 20 + 40 * w, { c: C.no, w: 4, op: 1 - gone }) + h.line(x + 20, y - 20, x + 20 - 40 * w, y - 20 + 40 * w, { c: C.no, w: 4, op: 1 - gone }) };
          }
          if (i > j && v.fd > 0.01) {   // 沿對角線摺過去，蓋在 (j, i) 上
            const m = h.refl([x, y], [GX, GY], [GX + 1, GY + 1], c1(v.fd * 1.25)), dx = m[0] - x, dy = m[1] - y;
            return Object.assign(o, { x: m[0], y: m[1], op: c1(5 - v.fd * 5), in: dot(x - 12 + dx, y + dy, i) + dot(x + 12 + dx, y + dy, j) });
          }
          return o;
        });
        s += cells((i, j) => i <= j) + cells((i, j) => i > j);   // 會搬動的上半邊畫在最上面
        const X = 508, pill = (a, b, t, k) => h.g(on(a, b), h.rect(X - 100, 66, 200, 46, { fill: C[k + 'L'], c: C[k], w: 3, rx: 23 }) + T(X, 98, t, 27));
        s += h.g(c1(v.c * 10 - 9) * on(1, 8), T(382, 56, '← 第 1 顆', 24, { anchor: 'start' }) + T(16, 393, '↑ 第 2 顆', 24, { anchor: 'start' }));
        s += pill(3, 4, '有放回', 'ok') + pill(5, 8, '沒放回', 'no') + pill(9, 9, '一次抽兩顆', 'blue');
        const f = (y, t, z, k) => h.math(X, y, t, { size: z, fill: k ? C[k] : C.ink }), bad = (t, u) => h.rect(X - 116, 268, 232, 112, { fill: C.noL, c: C.no, w: 3, rx: 12 }) + f(316, t, 28) + T(X, 368, u, 25);
        s += h.g(on(3), T(X, 164, '第 1 顆 5 種', 27) + T(X, 206, '第 2 顆 5 種', 27) + T(X, 270, '5×5＝25 格', 32, { fill: C.pri }) + T(X, 316, '一樣容易', 27));
        s += h.g(on(4), T(X, 164, '兩顆都紅', 28) + T(X, 210, '3×3＝9 格', 30, { fill: C.pri }) + f(296, '機率 [[9/25]]', 36));
        s += h.g(on(5), T(X, 164, '同一顆', 28) + T(X, 202, '不能抽兩次', 28) + T(X, 270, '25−5＝20 格', 32, { fill: C.pri }));
        s += h.g(on(6), T(X, 156, '兩顆都紅 6 格', 28, { fill: C.pri }) + f(216, '[[6/20]]＝[[3/10]]', 32) + bad('✗ 還寫 [[9/25]]', '同一顆抽兩次？'));
        s += h.g(on(7), T(X, 160, '先紅後白', 28) + T(X, 206, '6 格', 30, { fill: C.pri }) + bad('✗ 只寫 [[6/20]]', '漏了先白後紅'));
        s += h.g(on(8), T(X, 156, '先紅後白 6 格', 26) + T(X, 194, '先白後紅 6 格', 26) + T(X, 246, '6＋6＝12 格', 30, { fill: C.pri }) + f(326, '[[12/20]]＝[[3/5]]', 34));
        s += h.g(on(9), T(X, 160, '對摺，變 10 對', 28) + T(X, 204, '兩紅有 3 對', 28, { fill: C.pri }) + f(280, '機率 [[3/10]]', 34) + T(X, 348, '和沒放回一樣', 28, { fill: C.ok }));
      }
      return s;
    },
    prac: [
      { q: '袋子裡 2 紅 2 白，抽兩次，抽完不放回。兩顆都是紅的機率是多少？', calc: { f: 'rr', r: 2, w: 2 }, opts: ['[[1/4]]', '[[1/8]]', '[[1/6]]'], ans: 2,
        why: '不放回有 4×3＝12 種，兩紅是紅1紅2、紅2紅1，[[2/12]]＝[[1/6]]。[[1/4]] 是當成有放回，[[4/16]]；[[1/8]] 是分子拿掉同一顆，分母忘了拿掉，寫成 [[2/16]]。' },
      { q: '1～6 號卡片各一張，抽兩張，抽完不放回。兩張號碼的和是 7 的機率是多少？', calc: { f: 'sum', n: 6, s: 7 }, opts: ['[[1/5]]', '[[1/6]]', '[[1/10]]'], ans: 0,
        why: '不放回有 6×5＝30 種，和是 7 有 1＋6、2＋5、3＋4，倒過來也算，共 6 種，[[6/30]]＝[[1/5]]。[[1/6]] 是分母用成有放回，[[6/36]]；[[1/10]] 是只算一種順序，[[3/30]]。' },
      { q: '1～4 號卡片各一張，抽一張記下號碼，放回去再抽一張。兩次號碼一樣的機率是多少？', calc: { f: 'same', n: 4 }, opts: ['0', '[[1/4]]', '[[1/16]]'], ans: 1,
        why: '有放回是 4×4＝16 格，號碼一樣的是斜的那 4 格，[[4/16]]＝[[1/4]]。0 是當成不放回；[[1/16]] 是只算了其中一個號碼，像是兩次都 1 號。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DS = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
