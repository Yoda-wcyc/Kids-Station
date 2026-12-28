/* anim/S.js — 🎬 S 分數乘分數：切兩次（五下單元二）：直的切 4 份取 3 份，再橫的切 3 份取 2 份 → 12 格裡占 6 格＝一半；乘數比 1 小，積變小。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：從頭到尾同一塊花圃，拉繩子切、一格一格種；藍花＝種花的 9 格，紅玫瑰橘框＝玫瑰的 6 格。 */
(function (G) {
  'use strict';
  const A = 3, B = 4, P = 2, Q = 3;   // 先取 A/B（直的切），再取它的 P/Q（橫的切）
  const W = 84, HT = 70, X0 = 62, Y0 = 100, E = X0 + B * W, M = Y0 + Q * HT, R = 520;   // R＝右邊大字的中心
  const S = {
    id: 'S', title: '分數乘分數：切兩次', icon: '🌹', H: 328, look: 2,
    key: { a: A, b: B, p: P, q: Q, all: B * Q, first: A * Q, got: A * P },   // test 一格一格數
    v0: { in: 0, t1: 0, c2: 0, t2: 0, num: 0, mv: 0, eq: 0, sm: 0, cmp: 0 },
    steps: [
      { t: '整塊花圃當作 1。其中 [[3/4]] 種花，種花的地方有 [[2/3]] 是玫瑰，玫瑰占整塊的多少？', v: { in: 1 }, ms: 1500, lin: ['in'] },
      { t: '第一次，直的切成 4 等份，取 3 份種花，就是 [[3/4]]。', v: { t1: 1 }, ms: 3000, lin: ['t1'] },
      { t: '第二次，橫的切成 3 等份。要切過整塊花圃，每一格才會一樣大。', v: { c2: 1 }, ms: 2200, lin: ['c2'] },
      { t: '種花的地方取 2 排種玫瑰。這就是 [[3/4]] 的 [[2/3]]。', v: { t2: 1 }, ms: 2400, lin: ['t2'] },
      { t: '數格子：整塊有 4×3＝12 格，玫瑰有 3×2＝6 格。玫瑰占整塊的 [[6/12]]。', v: { num: 1 }, ms: 3600, lin: ['num'] },
      { t: '把右邊 2 格搬到下面，剛好排成整塊的一半。[[6/12]] 約分就是 [[1/2]]。', v: { mv: 1 }, ms: 4800, lin: ['mv'] },
      { t: '寫成算式就是 [[3/4]]×[[2/3]]。分母相乘是全部的格數，分子相乘是玫瑰的格數。', v: { eq: 1 }, ms: 3400, lin: ['eq'] },
      { t: '乘完反而變小了！種花的地方有 9 格，只取其中一部分，玫瑰剩 6 格。', v: { sm: 1 }, ms: 2600, lin: ['sm'] },
      { t: '乘以 1 不變，還是 9 格；乘以 [[2/3]] 剩 6 格，乘以 [[1/3]] 剩 3 格。乘數比 1 小，積就變小！', v: { cmp: 1 }, ms: 4200, lin: ['cmp'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a)), ez = (p, a, b) => { const t = at(p, a, b); return t * t * (3 - 2 * t); }, out = p => 1 - at(p, 0, 0.05);
      const say = (y, p, s, z, fill) => h.pop(R, y, p, h.math(0, 0, s, { size: z, fill }));   // 右邊的大字
      const flower = (x, y, c, r) => { let g = ''; for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; g += h.circ(x + Math.sin(a) * r, y - Math.cos(a) * r, r * 0.72, { fill: c }); } return g + h.circ(x, y, r * 0.62, { fill: C.paper }); };
      const back = ez(v.eq, 0, 0.3), mv = v.mv * (1 - back), numOp = 1 - at(v.eq, 0, 0.1);
      let s = h.band(-60, C.okL), g = '';

      // 花圃：底、種花的 9 格（一直排一直排種）、玫瑰 6 格（一格一格換）
      g += h.rect(X0, Y0, B * W, Q * HT, { fill: C.paper });
      for (let c = 0; c < A; c++) for (let r = 0; r < Q; r++) {
        const p = at(v.t1, 0.45 + c * 0.13, 0.57 + c * 0.13), x = X0 + c * W, y = Y0 + r * HT;
        g += h.rect(x, y, W, HT, { fill: C.blueL, op: p }) + h.pop(x + W / 2, y + HT / 2, p * (mv > 0 && r === P && c < 2 ? 0 : 1), flower(0, 0, C.blue, 13));
      }
      // 繩子：直的 3 條、橫的 2 條，木樁拉到底
      for (let i = 1; i < B; i++) { const t = ez(v.t1, (i - 1) * 0.13, i * 0.13), x = X0 + i * W, y = h.lerp(Y0, M, t); if (t > 0) g += h.line(x, Y0, x, y, { w: 4 }) + h.circ(x, y, 9, { fill: C.pri, c: C.ink, w: 3, op: 1 - at(v.t1, i * 0.13, i * 0.13 + 0.06) }); }
      for (let i = 1; i < Q; i++) { const a = (i - 1) * 0.35, t = ez(v.c2, a, a + 0.35), y = Y0 + i * HT, x = h.lerp(X0, E, t); if (t > 0) g += h.line(X0, y, x, y, { w: 4 }) + h.circ(x, y, 9, { fill: C.pri, c: C.ink, w: 3, op: 1 - at(v.c2, a + 0.35, a + 0.42) }); }
      // 第 3 欄的 2 格玫瑰繞到最下面一排，一次一格 → 左邊 2 欄剛好填滿；原本在下面的 2 朵藍花沿著格線換到空出來的虛線格
      let far = '', swap = '', k = 0;
      const blue = (r, t) => {
        const pts = r ? [[0.5, 2.5], [0.5, 2], [2.5, 2], [2.5, 1.5]] : [[1.5, 2.5], [1.5, 2], [2, 2], [2, 0.5], [2.5, 0.5]], n = pts.length - 1, i = Math.min(n - 1, Math.floor(t * n)), m = h.mix(pts[i], pts[i + 1], t * n - i);
        return h.g(1, flower(0, 0, C.blue, 13), `translate(${(X0 + m[0] * W).toFixed(1)} ${(Y0 + m[1] * HT).toFixed(1)}) scale(${(1 - 0.5 * Math.min(1, t * 5, (1 - t) * 5)).toFixed(3)})`);
      };
      for (let r = 0; r < P; r++) for (let c = 0; c < A; c++) {
        const p = at(v.t2, 0.05 + k * 0.1, 0.17 + k * 0.1), q = c < A - 1 ? 0 : r ? mv / 0.32 : (mv - 0.32) / 0.32, rt = r ? 0 : ez(q, 0, 0.2), dn = r ? ez(q, 0, 0.45) : ez(q, 0.2, 0.55), lf = ez(q, r ? 0.45 : 0.55, 1); k++;
        const x = X0 + (c + rt - lf * 2) * W, y = Y0 + (r + dn * (P - r)) * HT, n = at(v.num, 0.36 + k * 0.05, 0.42 + k * 0.05) * numOp;
        let one = h.rect(x + 1.5, y + 1.5, W - 3, HT - 3, { fill: C.priL, c: C.pri, w: 5, op: p }) + h.pop(x + W / 2, y + HT / 2, p, flower(0, 0, C.no, 14));
        one += h.pop(x + W / 2, y + HT / 2, n, h.circ(0, 0, 24, { fill: C.paper, c: C.no, w: 3 }) + h.text(0, 12, k, { size: 34 }));
        if (c < A - 1) g += one; else { if (q > 0) g += h.rect(X0 + c * W + 3, Y0 + r * HT + 3, W - 6, HT - 6, { fill: C.blueL, c: C.pri, w: 3, dash: '8 7' }); far += one; if (mv > 0) { const t = at(q, 0.35, 1); if (t > 0) swap += blue(r, t); else g += blue(r, 0); } }
      }
      g += far + swap + h.rect(X0, Y0, B * W, Q * HT, { c: C.ink, w: 5, rx: 4 });
      // 數全部 12 格時整塊的框變粗；一半的線；9 格縮成 6 格的框
      const whole = Math.max(at(v.num, 0.02, 0.1) * (1 - at(v.num, 0.3, 0.38)), at(v.eq, 0.42, 0.5) * (1 - at(v.eq, 0.62, 0.7)));
      const got = at(v.eq, 0.66, 0.74) * (1 - at(v.eq, 0.92, 1));
      g += h.rect(X0, Y0, B * W, Q * HT, { c: C.ink, w: 11, rx: 4, op: whole }) + h.rect(X0, Y0, A * W, P * HT, { c: C.pri, w: 11, rx: 4, op: got });
      g += h.line(X0 + 2 * W, Y0 - 14, X0 + 2 * W, h.lerp(Y0 - 14, M + 10, ez(mv, 0.66, 0.78)), { c: C.pur, w: 8, op: at(mv, 0.66, 0.68) });
      const cut = ez(v.sm, 0.4, 0.65);
      g += h.rect(X0, Y0, A * W, h.lerp(Q, P, cut) * HT, { c: cut < 1 ? C.blue : C.pri, w: 11, rx: 4, op: at(v.sm, 0, 0.08) });
      // 最後一步：整塊縮小，變成中間那一塊
      const z = ez(v.cmp, 0.02, 0.22), w = 41, u = 36, GY = 117, GX = i => 34 + i * 204;
      if (v.cmp < 0.22) s += h.g(1, g, `translate(${h.lerp(0, GX(1) - X0 * w / W, z).toFixed(1)} ${h.lerp(0, GY - Y0 * u / HT, z).toFixed(1)}) scale(${h.lerp(1, w / W, z).toFixed(4)} ${h.lerp(1, u / HT, z).toFixed(4)})`);

      // 上面 3/4、左邊 2/3（搬的時候先收起來）
      const lab = (1 - at(v.mv, 0, 0.08) * (1 - at(v.eq, 0.3, 0.4))) * out(v.cmp);
      s += h.g(lab, h.pop(X0 + 1.5 * W, 56, at(v.t1, 0.84, 1), h.text(4, 0, '種花', { size: 36, fill: C.blue, anchor: 'end' }) + h.math(34, 0, '[[3/4]]', { size: 34, fill: C.blue })) + h.path(`M${X0 + 3} 92V85H${X0 + A * W - 3}V92`, { c: C.blue, w: 4, op: at(v.t1, 0.8, 0.9) }));
      s += h.g(lab, h.pop(24, Y0 + HT, at(v.t2, 0.76, 0.95), h.math(0, 10, '[[2/3]]', { size: 34, fill: C.pri })) + h.path(`M54 ${Y0 + 3}H47V${Y0 + P * HT - 3}H54`, { c: C.pri, w: 4, op: at(v.t2, 0.7, 0.8) }));

      // 右邊：一次只留這一步的字；前幾步有園丁
      s += h.g(1 - at(v.num, 0, 0.08), h.line(562, 236, 562, 298, { w: 6 }) + h.path('M552 292H572V304Q562 316 552 304Z', { fill: C.mute, c: C.ink, w: 3 }) + h.man(520, 282, 2, C.pur, at(v.in, 0, 0.2)));
      s += h.g(out(v.t1), h.pop(X0 + 2 * W, 200, at(v.in, 0.1, 0.4), h.text(0, 34, '1', { size: 96 })) + h.pop(R, 116, at(v.in, 0.35, 0.65), flower(0, 0, C.no, 22)) + say(200, at(v.in, 0.6, 0.95), '占多少？', 42));
      s += h.g(out(v.c2), say(128, at(v.t1, 0.08, 0.2), '切 4 份', 44) + say(190, at(v.t1, 0.5, 0.64), '取 3 份', 44, C.blue));
      s += h.g(out(v.t2), say(128, at(v.c2, 0.06, 0.2), '切 3 份', 44) + say(190, at(v.c2, 0.75, 0.95), '每格一樣大', 40));
      s += h.g(out(v.num), say(128, at(v.t2, 0.08, 0.22), '取 2 排', 44, C.pri) + say(190, at(v.t2, 0.7, 0.88), '種玫瑰', 44, C.no));
      s += h.g(out(v.mv), say(112, at(v.num, 0.12, 0.24), '4×3＝12', 42) + say(168, at(v.num, 0.72, 0.82), '3×2＝6', 42, C.pri) + say(256, at(v.num, 0.86, 1), '[[6/12]]', 46, C.pri));
      s += h.g(out(v.eq), say(150, at(v.mv, 0.74, 0.84), '一半', 48, C.pur) + say(246, at(v.mv, 0.84, 0.98), '[[6/12]]＝[[1/2]]', 46, C.pri));
      s += h.g(out(v.sm), say(136, at(v.eq, 0.1, 0.24), '[[3/4]]×[[2/3]]', 42) + h.pop(R, 250, at(v.eq, 0.36, 0.46), h.math(-97, 0, '＝', { size: 34 }) + h.line(-66, -12, 10, -12, { w: 3 })) +
        h.pop(R - 28, 278, at(v.eq, 0.44, 0.54), h.text(0, 0, '4×3', { size: 38 })) + h.pop(R - 28, 228, at(v.eq, 0.68, 0.78), h.text(0, 0, '3×2', { size: 38, fill: C.pri })) + h.pop(R + 68, 250, at(v.eq, 0.86, 1), h.math(0, 0, '＝[[6/12]]', { size: 36 })));
      s += h.g(out(v.cmp), say(124, at(v.sm, 0.06, 0.2), '9 格', 48, C.blue) + h.arrow([R, 142], [R, 142 + 42 * at(v.sm, 0.4, 0.6)], { w: 6, s: 16, op: at(v.sm, 0.4, 0.45) }) + say(228, at(v.sm, 0.65, 0.78), '6 格', 48, C.pri) + say(290, at(v.sm, 0.8, 1), '變小了！', 44, C.no));

      // 最後：同一個 3/4 乘以 1、2/3、1/3，種花的 9 格裡留幾格
      if (v.cmp >= 0.22) [Q, P, 1].forEach((t, i) => {
        const a = [0.24, 0.42, 0.66][i], cx = GX(i) + 2 * w, lose = i ? Q - t : 0; let m = '';
        for (let c = 0; c < B; c++) for (let r = 0; r < Q; r++) {
          const on = c < A && (r < t || i === 2 && r < t + lose * (1 - at(v.cmp, a + 0.1, a + 0.16))), x = (c - B / 2) * w, y = (r - Q / 2) * u;
          m += h.rect(x, y, w, u, { fill: on ? C.pri : c < A ? C.blueL : C.paper, c: C.ink, w: 1.5 }) + (on ? h.rect(x + 4, y + 4, w - 8, u - 8, { fill: C.priL }) : '') + (c < A ? flower(x + w / 2, y + u / 2, on ? C.no : C.blue, 7) : '');
        }
        s += h.pop(cx, GY + 1.5 * u, i === 1 ? 1 : at(v.cmp, a, a + 0.1), m + h.rect(-2 * w, -1.5 * u, 4 * w, 3 * u, { c: C.ink, w: 4, rx: 3 }));
        s += h.pop(cx, 63, at(v.cmp, a, a + 0.1), h.math(0, 0, `[[3/4]]×${t === Q ? '1' : `[[${t}/${Q}]]`}`, { size: 36 }));
        s += h.pop(cx, 263, at(v.cmp, a + 0.16, a + 0.24), h.text(0, 0, `${A * t} 格`, { size: 40 })) + h.pop(cx, 309, at(v.cmp, a + 0.22, a + 0.32), h.text(0, 0, t === Q ? '不變' : '變小', { size: 38, fill: t === Q ? C.ink : C.no }));
      });
      return s;
    },
    prac: [
      { q: '[[2/5]]×[[3/4]]＝？（用最簡分數表示）', calc: { f: 'mul', x: [2, 5], y: [3, 4] }, opts: ['[[5/9]]', '[[3/10]]', '[[23/20]]', '[[2/3]]'], ans: 1,
        why: '全部有 5×4＝20 格，取 2×3＝6 格：[[6/20]]＝[[3/10]]。[[5/9]] 是分子、分母各自相加；[[23/20]] 是把兩個分數加起來；[[2/3]] 是分母忘了相乘，用加的（[[6/9]]）。' },
      { q: '菜園的 [[5/6]] 種菜，種菜的地方有 [[2/5]] 種高麗菜。高麗菜占整塊菜園的幾分之幾？（用最簡分數表示）', calc: { f: 'mul', x: [5, 6], y: [2, 5] }, opts: ['[[2/5]]', '[[7/11]]', '[[13/30]]', '[[1/3]]'], ans: 3,
        why: '[[5/6]] 的 [[2/5]] 要用乘的：[[5/6]]×[[2/5]]＝[[10/30]]＝[[1/3]]。[[2/5]] 只占種菜的地方，不是整塊；[[7/11]] 是分子、分母各自相加；[[13/30]] 是用減的。' },
      { q: '下面哪一個算式的積比 [[4/5]] 小？（不用算出來）', calc: { f: 'less', x: [4, 5], ys: [[3, 2], [1, 1], [5, 8], [9, 7]] }, opts: ['[[4/5]]×[[3/2]]', '[[4/5]]×1', '[[4/5]]×[[5/8]]', '[[4/5]]×[[9/7]]'], ans: 2,
        why: '看乘數就好：[[5/8]] 比 1 小，只取 [[4/5]] 的一部分，積會變小。乘以 1 不變；[[3/2]] 和 [[9/7]] 都比 1 大，積會變大。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.S = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
