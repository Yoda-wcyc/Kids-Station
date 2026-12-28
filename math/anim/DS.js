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
    id: 'DS', title: '抽兩次：放回和不放回', icon: '🎱', H: 400, look: 2,
    key: { ball: BALL, red: RED, grid },
    v0: { p: 0 },   // p＝第幾步，等速走；每一步裡的先後都從 p 的小數算
    steps: [
      { t: '袋子裡 3 紅 2 白，抽兩次。想知道兩次都紅的機率，先問：第 1 顆有沒有放回去？', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '先把每顆球編號：紅1、紅2、紅3、白1、白2。這樣每一顆被抽到的機會都一樣。', v: { p: 2 }, ms: 3000, lin: ['p'] },
      { t: '有放回：第 1 顆有 5 種，第 2 顆還是 5 種。每一格是一種結果，5×5＝25 格，一樣容易。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '兩顆都紅的有 3×3＝9 格，所以機率是 [[9/25]]。', v: { p: 4 }, ms: 3000, lin: ['p'] },
      { t: '沒放回：第 1 顆不在袋子裡了，同一顆不可能抽到兩次。斜斜那 5 格要拿掉。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '剩下 20 格，兩顆都紅有 6 格，機率是 [[6/20]]＝[[3/10]]。還寫 [[9/25]]，就是讓同一顆抽到兩次。', v: { p: 6 }, ms: 3800, lin: ['p'] },
      { t: '沒放回，抽到一紅一白呢？只算先紅後白是 6 格，寫 [[6/20]] 就漏掉一半了。', v: { p: 7 }, ms: 3400, lin: ['p'] },
      { t: '先白後紅也是一紅一白，還有 6 格。一共 12 格，機率是 [[12/20]]＝[[3/5]]。', v: { p: 8 }, ms: 3200, lin: ['p'] },
      { t: '一次抽兩顆，也不會是同一顆。紅1紅2 和 紅2紅1 疊成 1 對，10 對裡有 3 對兩紅，還是 [[3/10]]。', v: { p: 9 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      // p＝演到第幾步：seg＝第 k 步裡的一小段；on(a, b)＝第 a～b 步才有。顏色：紅球紅、白球白，要數的格子橘
      const C = h.C, c1 = h.clamp01, seg = (k, a, b) => c1((c1(v.p - k + 1) - a) / (b - a)), ez = t => t * t * (3 - 2 * t), on = (a, b) => (v.p > a - 1 || a === 1) && v.p <= b;
      const say = (x, y, t, s, size, fill) => { const m = size * 0.35, o = { size, fill }; return t <= 0 ? '' : t >= 1 ? h.math(x, y, s, o) : h.pop(x, y - m, t, h.math(0, m, s, o)); };
      const red = i => i < RED, ball = (x, y, r, i, num) => h.circ(x, y, r, { fill: red(i) ? C.noL : C.paper, c: red(i) ? C.no : C.ink, w: 4 }) + (num > 0 ? h.pop(x, y, num, h.math(0, 12, BALL[i], { size: 32 })) : '');
      const bag = (x, y, w, ht) => h.path(`M${x - w * 0.36} ${y - ht / 2}Q${x - w * 0.62} ${y + ht / 2} ${x - w * 0.4} ${y + ht / 2}H${x + w * 0.4}Q${x + w * 0.62} ${y + ht / 2} ${x + w * 0.36} ${y - ht / 2}Z`, { fill: C.blueL, c: C.ink, w: 5 });
      const BAG = [[150, 226], [104, 262], [196, 262], [118, 330], [182, 330]];   // 球在袋子裡的位置
      let s = h.band(-60, C.purL);

      // ── 袋子：第 1 顆拿出來，放回去嗎？兩個小袋子裡的球數不一樣 ──
      if (on(1, 1)) {
        const a = seg(1, 0.38, 0.46), b = seg(1, 0.72, 0.8), fall = ez(seg(1, 0.5, 0.62)), small = (y, t, n) => h.pop(486, y, t, bag(0, 0, 250, 104) + Array.from({ length: 4 }, (_, q) => ball(-81 + q * 40.5, 18, 18, q + 1, 0)).join('') + (n ? ball(81, h.lerp(-48, 18, fall), 18, 0, 0) : ''));
        s += bag(150, 280, 232, 200) + say(150, 40, seg(1, 0.24, 0.32), '第 1 顆', 38);
        s += (a > 0 ? h.arrow([276, 200], [346, 142], { w: 6, s: 18 }) : '') + say(486, 48, a, '有放回去', 40, C.ok) + small(130, a, 1) + (b > 0 ? h.arrow([276, 270], [346, 316], { w: 6, s: 18 }) : '') + say(486, 236, b, '沒放回去', 40) + small(320, b, 0);
      }

      // ── 球：袋子裡 → 排開寫號碼 → 搬到格子上面、左邊當表頭 ──
      if (on(2, 2)) s += h.g(1, bag(150, 280, 232, 200), `translate(0 ${(ez(seg(2, 0.04, 0.3)) * 330).toFixed(1)})`) + say(320, 48, 1, '先幫每顆球編號', 42);   // 袋子往下退場
      const GX = 64, GY = 64, U = 60, nm = i => ez(seg(2, i * 0.05, 0.2 + i * 0.05)), hd = ez(seg(3, 0, 0.08)), R = 28;
      const at = i => { const b = i ? BAG[i] : [150, h.lerp(BAG[0][1], 98, ez(seg(1, 0.06, 0.26)))]; return [h.lerp(h.lerp(b[0], 84 + i * 118, nm(i)), GX + (i + 0.5) * U, hd), h.lerp(h.lerp(b[1], 130, nm(i)), GY - 31, hd)]; };
      const rr = i => h.lerp(h.lerp(32, 46, nm(i)), R, hd);
      s += BALL.map((_, i) => ball(...at(i), rr(i), i, seg(2, 0.42 + i * 0.05, 0.5 + i * 0.05))).join('');
      if (on(2, 2)) {   // 一條平分 5 段：每一顆都占一樣多
        s += BALL.map((_, i) => h.rect(28 + i * 118, 204, 112, 62, { fill: red(i) ? C.noL : C.paper, c: red(i) ? C.no : C.ink, w: 4, rx: 10, op: seg(2, 0.68 + i * 0.03, 0.72 + i * 0.03) }) + say(84 + i * 118, 248, seg(2, 0.68 + i * 0.03, 0.74 + i * 0.03), '一樣', 38)).join('') + say(320, 340, seg(2, 0.84, 0.94), '每一顆機會都一樣', 46);
      }

      // ── 格子：直的一排＝第 1 顆，橫的一排＝第 2 顆 ──
      if (v.p > 2) {
        const X = 508;
        const dot = (x, y, i) => h.circ(x, y, 11, { fill: red(i) ? C.no : C.paper, c: red(i) ? C.no : C.ink, w: 3 });
        const glow = k => (n) => seg(k, 0.02 + n * 0.05, 0.05 + n * 0.05), turn = (i, j) => j * N - j * (j + 1) / 2 + i - j - 1, fold = (i, j) => { const q = turn(i, j), a = q ? 0.22 + (q - 1) * 0.056 : 0.02; return ez(seg(9, a, q ? a + 0.056 : 0.14)); };   // 一排一排摺，同一排也一格接一格
        const lit = (i, j) => { const q = (i % 3) * 3 + j % 3, n = i * 2 + (j > i ? j - 1 : j);   // 第幾個亮
          if (red(i) && red(j)) return on(4, 4) ? glow(4)(q) : on(6, 6) ? glow(6)(n) : on(9, 9) ? seg(9, 0.8, 0.82) : 0;
          if (red(i) && !red(j)) return on(7, 7) ? glow(7)(i * 2 + j - RED) : on(8, 8) ? 1 : 0;
          return !red(i) && red(j) && on(8, 8) ? glow(8)((i - RED) * 3 + j) : 0; };
        if (on(3, 3)) s += h.rect(GX + 2, GY + 2, U * N - 4, U * N - 4, { c: C.ink, w: 3, dash: '8 8', op: 1 - seg(3, 0.68, 0.74) }) + (v.p < 2.76 ? say(X, 314, 1, '放回去再抽', 42) : '');
        const cells = keep => grid(h, GX, GY, U, N, (i, x, y, side) => side && keep(1, 0) && seg(3, 0.1, 0.18) ? h.g(seg(3, 0.1, 0.18), ball(x - 1, y, R, i, 1)) : '', (i, j, x, y) => {
          if (!keep(i, j)) return { op: 0 };
          const k = seg(3, 0.18 + (i * N + j) * 0.022, 0.2 + (i * N + j) * 0.022), o = { op: k, c: C.ink, lw: 3, in: dot(x - 13, y, i) + dot(x + 13, y, j) };
          if (lit(i, j) > 0.5) Object.assign(o, { fill: C.priL, c: C.pri, lw: 6 });
          if (i === j && v.p > 4) {   // 同一顆抽兩次：先打叉，再拿掉
            const w = seg(5, i * 0.09, 0.08 + i * 0.09), gone = seg(5, 0.56 + i * 0.05, 0.62 + i * 0.05), x1 = (c, lw) => [20, -20].map(a => h.line(x - a, y - 20, x - a + 2 * a * w, y - 20 + 40 * w, { c, w: lw, op: w > 0 ? 1 : 0 })).join('');
            return gone >= 1 ? { fill: 'none', c: C.mute, dash: '5 6', lw: 3 } : { c: C.ink, lw: 3, op: 1 - gone * 0.5, in: h.g(1 - w * 0.45, o.in) + h.g(1 - gone, x1(C.paper, 15) + x1(C.ink, 7)) };
          }
          const f = i > j ? fold(i, j) : 0;
          if (f > 0) {   // 沿對角線摺過去，蓋在 (j, i) 上
            const m = h.refl([x, y], [GX, GY], [GX + 1, GY + 1], f), dx = m[0] - x, dy = m[1] - y;
            return f >= 1 ? { op: 0 } : Object.assign(o, { x: m[0], y: m[1], in: dot(x - 13 + dx, y + dy, i) + dot(x + 13 + dx, y + dy, j) });
          }
          return o;
        });
        s += cells((i, j) => i <= j) + cells((i, j) => i > j);   // 會搬動的上半邊畫在最上面
        const pill = (t, k) => h.rect(X - 118, 70, 236, 58, { fill: C.paper, c: C[k], w: 5, rx: 29 }) + h.math(X, 112, t, { size: 38, fill: C[k] });
        const show = (...L) => { const q = L.filter(a => a[0] > 0).pop(); return q ? q[1](q[0]) : ''; };   // 同一個位置只留最新的那一句
        if (v.p <= 8) s += h.g(seg(3, 0.12, 0.18), h.math(376, 46, '← 第 1 顆', { size: 34, anchor: 'start' }) + h.math(18, 392, '↑ 第 2 顆', { size: 34, anchor: 'start' }));
        s += v.p <= 4 ? h.g(v.p <= 3 ? seg(3, 0.09, 0.13) : 1, pill('有放回', 'ok')) : v.p <= 8 ? pill('沒放回', 'ink') : pill('一次抽兩顆', 'blue');
        if (on(3, 3)) s += say(X, 184, seg(3, 0.2, 0.28), '第 1 顆 5 種', 38) + say(X, 240, seg(3, 0.3, 0.38), '第 2 顆 5 種', 38) + say(X, 314, seg(3, 0.76, 0.84), '5×5＝25 格', 44) + say(X, 372, seg(3, 0.88, 0.96), '一樣容易', 42);
        if (on(4, 4)) s += say(X, 186, 1, '兩顆都紅', 42) + say(X, 248, seg(4, 0.5, 0.6), '3×3＝9 格', 44, C.pri) + say(X, 340, seg(4, 0.74, 0.86), '機率 [[9/25]]', 48);
        if (on(5, 5)) s += say(X, 196, seg(5, 0, 0.08), '同一顆', 44) + say(X, 254, seg(5, 0.04, 0.12), '不能抽兩次', 44) + say(X, 340, seg(5, 0.86, 0.96), '拿掉 5 格', 46);
        if (on(6, 6)) s += show([1, () => say(X, 184, 1, '剩下 20 格', 44)], [seg(6, 0.34, 0.42), q => say(X, 184, q, '兩紅 6 格', 44, C.pri)]) + say(X, 258, seg(6, 0.5, 0.6), '[[6/20]]＝[[3/10]]', 44, C.pri) + say(X, 354, seg(6, 0.8, 0.9), '還寫 [[9/25]] ✗', 40, C.no);
        if (on(7, 7)) s += say(X, 180, 1, '先紅後白', 42) + say(X, 234, seg(7, 0.34, 0.42), '6 格', 44, C.pri) + say(X, 304, seg(7, 0.56, 0.66), '只寫 [[6/20]] ✗', 40, C.no) + say(X, 376, seg(7, 0.78, 0.88), '漏掉一半', 42, C.no);
        if (on(8, 8)) s += say(X, 172, 1, '先紅後白 6 格', 36) + say(X, 220, seg(8, 0.02, 0.1), '先白後紅 6 格', 36) + say(X, 278, seg(8, 0.46, 0.56), '6＋6＝12 格', 42, C.pri) + say(X, 356, seg(8, 0.72, 0.84), '[[12/20]]＝[[3/5]]', 44, C.pri);
        if (on(9, 9)) s += show([1, () => say(X, 186, 1, '紅1紅2', 42) + say(X, 238, 1, '紅2紅1', 42) + say(X, 298, seg(9, 0.14, 0.2), '疊成 1 對', 44)], [seg(9, 0.74, 0.79), q => say(X, 186, q, '一共 10 對', 42)]) + say(X, 240, seg(9, 0.82, 0.87), '兩紅 3 對', 42, C.pri) + say(X, 318, seg(9, 0.89, 0.96), '還是 [[3/10]]', 46, C.pri);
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
