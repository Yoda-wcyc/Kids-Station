/* anim/CW.js — 🎬 CW 平行線與截角（八下 4-1）：上面的路口沿斜線推下去完全疊合 → 同位角 70 對 70；內錯角、同側內角從它推；歪 10 度就疊不起來；折線 30＋45＝75；平行線距離處處一樣。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：角塗滿色沿斜線推、轉、翻；兩條線從頭用到尾，最後變鐵軌。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const D = 70, E0 = 180 - D, TILT = 10, BEND = [30, 45];   // 斜線和平行線夾 D 度，另一個角是 E0 度
  const RAD = Math.PI / 180, go = (p, a, r) => [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)];   // 從 p 往 a 度（0＝右、90＝下）走 r
  const Y1 = 100, Y2 = 240, P = [350, Y1], Q = go(P, E0, (Y2 - Y1) / Math.sin(E0 * RAD));                 // 兩個路口
  const F1 = 60, F2 = 290, FB = [450, 170];                                                          // 折線題：兩條線的高度、折點
  const FA = [FB[0] - (FB[1] - F1) / Math.tan(BEND[0] * RAD), F1], FC = [FB[0] - (F2 - FB[1]) / Math.tan(BEND[1] * RAD), F2];
  const S = {
    id: 'CW', title: '平行線：角搬過去一樣大', icon: '🛤️', H: 380, look: 2,
    key: { d: D, e: E0, tilt: TILT, bend: BEND, P, Q, FA, FB, FC },
    v0: { in: 0, sl: 0, co: 0, al: 0, sa: 0, wr: 0, np: 0, bk: 0, fold: 0, rail: 0 },
    steps: [
      { t: '兩條平行線，被一條斜線切過。出現兩個路口，一共 8 個角。', v: { in: 1 }, ms: 2400, lin: ['in'] },
      { t: '把上面的路口沿著斜線往下推。線對線、角對角，跟下面的路口完全疊合。', v: { sl: 1 }, ms: 2400, lin: ['sl'] },
      { t: '位置一樣的角叫同位角，像這兩個都在路口的右上方。兩線平行，同位角就一樣大：70 度對 70 度。', v: { co: 1 }, ms: 2600, lin: ['co'] },
      { t: '內錯角：在兩線中間、斜線的兩側。對頂角一樣大，同位角也一樣大，所以內錯角也是 70 度。', v: { al: 1 }, ms: 2600, lin: ['al'] },
      { t: '同側內角：在兩線中間、斜線的同一側。把 110 度推下去，跟 70 度拼成一直線，所以加起來是 180 度。', v: { sa: 1 }, ms: 3000, lin: ['sa'] },
      { t: '錯法：把同側內角也當成一樣大。110 度翻過去蓋 70 度，會多出一塊，它們是合成 180 度，不是相等。', v: { wr: 1 }, ms: 2600, lin: ['wr'] },
      { t: '兩線不平行呢？下面歪掉 10 度，推下去就疊不起來，70 度對 80 度，同位角不相等。', v: { np: 1 }, ms: 3000, lin: ['np'] },
      { t: '倒過來：同位角一樣大，兩線就平行。光是看起來像平行還不夠，要有角度當理由。', v: { bk: 1 }, ms: 2400, lin: ['bk'] },
      { t: '折線題：上面 30 度、下面 45 度，中間幾度？過折點補一條平行線，拆成兩個內錯角，30＋45＝75 度。', v: { fold: 1 }, ms: 5000, lin: ['fold'] },
      { t: '兩條平行線之間，垂直的距離到處都一樣長，就像鐵軌。', v: { rail: 1 }, ms: 3200, lin: ['rail'] }
    ],
    draw(v, h) {
      // 顏色跟 CX、CY 一致：70 度那種角橘、110 度那種角藍；斜線（下一段的對角線）紫
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), ez = t => t * t * (3 - 2 * t), E = (x, a, b) => ez(on(x, a, b)), off = x => 1 - on(x, 0, 0.05);
      const say = (x, y, p, s, size = 44, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y - size * 0.35, p, h.text(0, size * 0.35, s, { size, fill })));
      const W = (p, a0, a1, c, o) => h.ang(p, go(p, a0, 50), go(p, a1, 50), '', Object.assign({ r: 58, c: C.ink, fill: c, w: 3.5 }, o));
      const deg = (p, a, r, d, c, k, op) => { const w = go(p, a, r); return say(w[0], w[1] + 14, k, `${d}°`, 40, c, op); };   // 角度的字：在 a 度方向、離頂點 r
      const bar = (y, w) => h.line(-900, y, 1540, y, { w });
      let s = h.band(-60, C.okL);

      if (v.fold < 0.02) {
        // 圖用原來的座標畫，整張放大 1.4 倍靠左（裡面的 30 號字＝畫面 42）；說明放右邊
        const tl = TILT * E(v.np, 0.1, 0.32) * (1 - E(v.bk, 0.1, 0.45)), wide = E(v.in, 0, 0.1), L = -24, R = 58, now = v.np > 0.08;
        // 內錯角、同側內角都在「兩線中間」：把中間塗白
        let g = h.rect(-900, Y1, 2440, Y2 - Y1, { fill: C.paper, op: on(v.al, 0, 0.08) * off(v.np) });
        // 路口：圓盤＋4 個角。底下的留著，上面的複製一份推下去
        const od = on(v.in, 0.16, 0.22) * off(v.co), disc = p => h.circ(p[0], p[1], R, { fill: C.paper, c: C.ink, w: 3, op: od });
        g += disc(P) + disc(Q);
        const p2 = h.mix(P, Q, E(v.sl, 0.14, 0.72)), o2 = on(v.sl, 0, 0.05) * off(v.co);
        g += h.g(o2, W(p2, -D, 0, C.pri) + W(p2, E0, 180, C.pri) + W(p2, 0, E0, C.blue) + W(p2, 180, 180 + E0, C.blue));
        // 上面路口的角：右上 70（同位）→ 繞路口轉半圈到左下（對頂角＝內錯角）；右下 110（同側內角）
        const up = on(v.co, 0.02, 0.08) * off(v.al) + on(v.np, 0, 0.05), al = 180 * E(v.al, 0.08, 0.42);
        g += W(P, -D, 0, '', { op: on(v.al, 0, 0.05) * off(v.sa), c: C.mute }) + W(P, -D, 0, C.pri, { op: up }) + W(P, -D + al, al, C.pri, { op: on(v.al, 0, 0.02) * off(v.sa) });
        g += W(P, 0, E0, C.blue, { op: on(v.sa, 0.02, 0.07) * off(v.np) });
        // 110 度推下去拼成一直線；下一步翻上去蓋 70 度，紅色多出一塊
        if (v.sa > 0.3) g += W(h.mix(P, Q, E(v.sa, 0.32, 0.68)), 0, E0 * (1 - 2 * E(v.wr, 0.08, 0.55)), v.wr > 0.1 ? C.no : C.blue, { r: R + 8 * on(v.wr, 0, 0.1), op: off(v.np) });
        // 下面路口：線歪了，右上角變 80 度（紅）；推下來的 70 度蓋不滿
        g += W(Q, -D, tl, C.no, { r: 68, op: on(v.np, 0.05, 0.1) * (tl > 0.05 ? 1 : 0) });
        const slide = now ? E(v.np, 0.42, 0.72) : E(v.co, 0.2, 0.6), arm = on(v.np, 0.34, 0.4) * (1 - on(v.bk, 0.9, 1)), pq = h.mix(P, Q, slide);
        g += W(pq, -D, 0, C.pri, { op: now ? on(v.np, 0.34, 0.4) : on(v.co, 0.1, 0.15) * off(v.np) });
        // 線
        const t0 = go(P, E0, -62), t1 = go(Q, E0, 60), ar = y => h.tick([590, y], [630, y], 1, { arrow: 1, s: 9 });
        g += h.line(P[0] - 1240 * wide, Y1, P[0] + 1240 * wide, Y1, { w: 4.5 }) + h.seg(go(Q, tl, 1240 * wide), go(Q, 180 + tl, 1240 * wide), { w: 4.5 });
        g += h.seg(t0, h.mix(t0, t1, E(v.in, 0.02, 0.18)), { c: C.pur, w: 6 + 4 * on(v.sa, 0.7, 0.76) * off(v.wr), op: on(v.in, 0.02, 0.04) }) + h.seg(go(pq, 0, 150), go(pq, 180, 110), { c: C.pri, w: 7, op: arm });
        g += h.g(on(v.in, 0.1, 0.16) * (1 - on(tl, 0, 1)), ar(Y1) + ar(Y2));
        // 內錯角的 Z 字：一筆一筆描粗
        const Z = [go(P, 180, 120), P, Q, go(Q, 0, 120)];
        [0, 1, 2].forEach(n => { const k = E(v.al, 0.52 + n * 0.08, 0.6 + n * 0.08); if (k > 0) g += h.seg(Z[n], h.mix(Z[n], Z[n + 1], k), { c: C.pur, w: 11, op: off(v.sa) }); });
        // 號碼 1～8 一個接一個
        const put = (x, y, k, t, size, c, op) => say(x, y + size * 0.35, k, t, size, c, op);
        [P, Q].forEach((p, j) => [[-D / 2, 37], [180 + E0 / 2, 34], [180 - D / 2, 37], [E0 / 2, 34]].forEach(([a, r], i) => { const n = j * 4 + i; g += put(...go(p, a, r), on(v.in, 0.24 + n * 0.055, 0.32 + n * 0.055), String(n + 1), 25, '', off(v.sl)); }));
        // 角度：東西到了才報。mv：110 度要從旁邊經過，下面的 70° 先讓開
        const lab = (p, a, r, d, c, k, op) => put(...go(p, a, r), k, d + '°', 30, c, op), mv = E(v.sa, 0, 0.3);
        g += lab(P, L, 94, D, C.pri, now ? 1 : on(v.co, 0.05, 0.15), now ? on(v.np, 0.08, 0.12) : off(v.al)) + lab(P, 180 + L, 94, D, C.pri, on(v.al, 0.42, 0.52), off(v.sa)) + lab(P, 13, 104, E0, C.blue, on(v.sa, 0.06, 0.18), off(v.np));
        g += lab(Q, h.lerp(L, -14, mv), h.lerp(94, 128, mv), D, C.pri, on(v.co, 0.6, 0.72), off(v.np)) + lab(Q, 22, 102, E0, C.blue, on(v.sa, 0.68, 0.8), off(v.wr));
        g += lab(Q, L, 106, D + TILT, C.no, on(v.np, 0.72, 0.8), off(v.bk)) + lab(Q, L, 94, D, C.pri, on(v.bk, 0.46, 0.58)) + put(250, 150, on(v.wr, 0.56, 0.7), '多出一塊', 27, C.no, off(v.np));
        s += h.g(1, g, 'translate(-262 -48) scale(1.4)');
        // 右邊的說明，兩行
        const t = (a, b, x, y, c, dy = 0) => say(506, 178 + dy, a, x, 46, c, off(b)) + say(506, 242 + dy, a, y, 46, c, off(b));
        s += t(on(v.in, 0.76, 0.88), v.sl, '2 個路口', '8 個角') + say(506, 212, on(v.sl, 0.74, 0.86), '完全疊合', 50, '', off(v.co)) + t(on(v.co, 0.76, 0.9), v.al, '同位角', `${D}°＝${D}°`, C.pri) + t(on(v.al, 0.8, 0.92), v.sa, '內錯角', `${D}°＝${D}°`, C.pri);
        s += t(on(v.sa, 0.84, 0.96), v.wr, `${E0}°＋${D}°`, `＝${D + E0}°`, '', 26) + t(on(v.wr, 0.72, 0.86), v.np, `${E0}°＝${D}°`, '✗', C.no, 26) + t(on(v.np, 0.84, 0.96), v.bk, '疊不起來', `${D}°≠${D + TILT}°`, C.no) + t(on(v.bk, 0.62, 0.78), v.fold, `${D}°＝${D}°`, '兩線平行', C.ok);
      } else {
        // 兩條平行線不換掉，只是拉開；折線的兩個角各繞那一段的中點轉半圈，搬到折點。最後同兩條線變成鐵軌
        const m = E(v.fold, 0.02, 0.09), r = v.rail, q = E(r, 0, 0.12), y1 = h.lerp(h.lerp(92, F1, m), 90, q), y2 = h.lerp(h.lerp(288, F2, m), 270, q), f = v.fold;
        if (r < 0.02) {
          const [a, b] = BEND, turn = (p, a0, c, k, R) => { const w = 180 * k, z = h.rot(p, h.mix(p, FB, 0.5), w); return W(z, w, a0 + w, c, { r: R }); };
          const ask = go(FB, 163, 230);   // 要求的角在折點左邊：大弧包住兩塊，「？」和答案都標在弧旁
          let g = h.seg(FB, [FB[0] - 1350 * E(f, 0.38, 0.5), FB[1]], { c: C.pur, w: 6, dash: '14 11', op: on(f, 0.38, 0.4) });
          g += W(FA, 0, a, C.pri, { r: 74, op: on(f, 0.18, 0.21) }) + W(FC, 0, -b, C.blue, { r: 62, op: on(f, 0.25, 0.28) });
          if (f > 0.53) g += turn(FA, a, C.pri, E(f, 0.53, 0.66), 74);
          if (f > 0.72) g += turn(FC, -b, C.blue, E(f, 0.72, 0.84), 62);
          const k1 = E(f, 0.01, 0.1), k2 = E(f, 0.1, 0.18);
          g += h.seg(FA, h.mix(FA, FB, k1), { w: 7, op: 1 }) + h.seg(FB, h.mix(FB, FC, k2), { w: 7, op: on(f, 0.1, 0.11) }) + h.circ(FB[0], FB[1], 10, { op: on(f, 0.1, 0.11) });
          g += deg(FA, a / 2, 134, a, C.pri, on(f, 0.2, 0.25)) + deg(FC, -b / 2, 120, b, C.blue, on(f, 0.27, 0.32)) + deg(FB, 180 + a / 2, 122, a, C.pri, on(f, 0.66, 0.71)) + deg(FB, 180 - b / 2, 116, b, C.blue, on(f, 0.84, 0.89));
          g += h.ang(FB, FA, FC, '', { r: 166, w: 6, op: on(f, 0.3, 0.34) }) + say(ask[0], ask[1], on(f, 0.32, 0.37), '？', 50, '', 1 - on(f, 0.9, 0.92)) + say(ask[0], ask[1], on(f, 0.92, 0.98), `${a + b}°`, 50) + say(320, 358, on(f, 0.9, 0.98), `${a}°＋${b}°＝${a + b}°`, 50);
          s += h.g(off(r), g);
        }
        // 枕木：直直的一根從左滑到右，每一站留下一根，都一樣長
        if (r >= 0.02) {
          const x = 52 + 536 * E(r, 0, 0.75), up = 90, dn = 270, z = on(r, 0.01, 0.03);
          const one = (a, c, w) => h.line(a, up, a, dn, { c, w }) + h.right([a, up], [a + 9, up], [a, dn], { s: 22, w: 3 }) + h.right([a, dn], [a + 9, dn], [a, up], { s: 22, w: 3 });
          let g = '';
          for (let i = 0; i < 5; i++) if (52 + 134 * i <= x + 0.5) g += one(52 + 134 * i, C.pri, 9);
          s += h.g(z, g + one(x, C.pri, 14)) + say(320, 350, on(r, 0.84, 0.96), '每一條都一樣長', 48);
        }
        s += bar(y1, 6 + 7 * q) + bar(y2, 6 + 7 * q) + h.g(1 - on(r, 0, 0.05), h.tick([540, y1], [630, y1], 1, { arrow: 1, s: 13 }) + h.tick([540, y2], [630, y2], 1, { arrow: 1, s: 13 }));
      }
      return s;
    },
    prac: [
      { q: '兩條平行線被一條線切過，其中一個內角是 65 度，跟它同側的內角是幾度？', calc: { f: 'co', a: 65 }, opts: ['65 度', '25 度', '115 度', '130 度'], ans: 2,
        why: '同側內角合成 180 度：180−65＝115（度）。65 度是當成內錯角，以為一樣大；25 度是用 90−65，以為加起來是 90 度；130 度是 65×2，以為是 2 倍。' },
      { q: '過折點補一條平行線，把折點的角拆成兩塊：一塊和 35 度是內錯角，另一塊和 50 度是內錯角。折點的角是幾度？', calc: { f: 'bend', a: 35, b: 50 }, opts: ['85 度', '15 度', '95 度', '50 度'], ans: 0,
        why: '內錯角一樣大，兩塊是 35 度和 50 度，合起來 35＋50＝85（度）。15 度是兩個角相減；95 度是 180−35−50，當成三角形的第三個角；50 度是只看其中一個內錯角。' },
      { q: '兩條平行線的同側內角是 (x＋20) 度和 3x 度，x 是多少？', calc: { f: 'x', add: 20, k: 3 }, fields: [{ lab: 'x＝', t: 'num' }], ans: [40],
        why: '同側內角合成 180 度：x＋20＋3x＝180，4x＝160，x＝40。寫 10 是當成一樣大，用 x＋20＝3x 去算；寫 120 是角的度數 3x，題目問的是 x。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CW = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
