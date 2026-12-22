/* anim/CW.js — 🎬 CW 平行線與截角（八下 4-1）：上面的路口沿斜線推下去完全疊合 → 同位角 70 對 70；內錯角、同側內角從它推；歪 10 度就疊不起來；折線 30＋45＝75；平行線距離處處一樣。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D = 70, E = 180 - D, TILT = 10, BEND = [30, 45];   // 斜線和平行線夾 D 度，另一個角是 E 度
  const RAD = Math.PI / 180, go = (p, a, r) => [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)];   // 從 p 往 a 度（0＝右、90＝下）走 r
  const Y1 = 100, Y2 = 240, P = [350, Y1], Q = go(P, E, (Y2 - Y1) / Math.sin(E * RAD));                 // 兩個路口
  const F1 = 60, F2 = 290, FB = [450, 170];                                                          // 折線題：兩條線的高度、折點
  const FA = [FB[0] - (FB[1] - F1) / Math.tan(BEND[0] * RAD), F1], FC = [FB[0] - (F2 - FB[1]) / Math.tan(BEND[1] * RAD), F2];
  const S = {
    id: 'CW', title: '平行線：角搬過去一樣大', icon: '🛤️', H: 404,
    key: { d: D, e: E, tilt: TILT, bend: BEND, P, Q, FA, FB, FC },
    v0: { in: 0, num: 0, sl: 0, co: 0, al: 0, sa: 0, wr: 0, np: 0, tilt: 0, bk: 0, fold: 0, rail: 0 },
    steps: [
      { t: '兩條平行線，被一條斜線切過。出現兩個路口，一共 8 個角。', v: { in: 1, num: 1 }, ms: 1800 },
      { t: '把上面的路口沿著斜線往下推。線對線、角對角，跟下面的路口完全疊合。', v: { sl: 1 }, ms: 2200 },
      { t: '位置一樣的角叫同位角，像這兩個都在路口的右上方。兩線平行，同位角就一樣大：70 度對 70 度。', v: { co: 1 }, ms: 1800 },
      { t: '內錯角：在兩線中間、斜線的兩側。對頂角一樣大，同位角也一樣大，所以內錯角也是 70 度。', v: { al: 1 }, ms: 1800 },
      { t: '同側內角：在兩線中間、斜線的同一側。把 110 度推下去，跟 70 度拼成一直線，所以加起來是 180 度。', v: { sa: 1 }, ms: 2200 },
      { t: '錯法：把同側內角也當成一樣大。110 度翻過去蓋 70 度，會多出一塊，它們是合成 180 度，不是相等。', v: { wr: 1 }, ms: 2000 },
      { t: '兩線不平行呢？下面歪掉 10 度，推下去就疊不起來，70 度對 80 度，同位角不相等。', v: { np: 1, tilt: TILT }, ms: 2400 },
      { t: '倒過來：同位角一樣大，兩線就平行。光是看起來像平行還不夠，要有角度當理由。', v: { bk: 1, tilt: 0 }, ms: 1800 },
      { t: '折線題：上面 30 度、下面 45 度，中間幾度？過折點補一條平行線，拆成兩個內錯角，30＋45＝75 度。', v: { fold: 1 }, ms: 3600 },
      { t: '兩條平行線之間，垂直的距離到處都一樣長，就像鐵軌。', v: { rail: 1 }, ms: 2600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), late = x => c1(x * 8 - 7), sq = (x, a, b) => c1((x - a) / (b - a));
      const T = (y, s, size, o) => h.math(320, y, s, Object.assign({ size: size || 28 }, o));
      const W = (p, a0, a1, s, o) => h.ang(p, go(p, a0, 50), go(p, a1, 50), s, Object.assign({ r: 40, lr: 74 }, o));
      const at = (p, a, r, s, c, op) => { const w = go(p, a, r); return h.math(w[0], w[1] + 9, s, { size: 24, fill: c, op }); };   // 角度的字，擺在 a 度方向、離頂點 r
      const or = { c: C.pri, fill: C.priL }, bl = { c: C.blue, fill: C.blueL };
      let s = '';
      const main = v.fold > 0 ? c1(1 - v.fold * 4) : c1(v.in * 3);
      if (main > 0.01) {
        let g = '';
        // 路口的複製品：第 2 步推一次，第 7 步再推一次（這次疊不起來）
        const cross = (p, op) => h.g(op, h.seg(go(p, 0, 130), go(p, 180, 130), { c: C.pri, w: 6 }) + h.seg(go(p, E, 62), go(p, E, -62), { c: C.pri, w: 6 }));
        const p2 = h.mix(P, Q, sq(v.sl, 0.3, 1)), p7 = h.mix(P, Q, sq(v.np, 0.3, 1)), o2 = c1(v.sl * 4) * off(v.co), o7 = c1(v.np * 4);
        g += h.g(o2, W(p2, -D, 0, '', or) + W(p2, E, 180, '', or) + W(p2, 0, E, '', bl) + W(p2, 180, 180 + E, '', bl));
        // 上面路口：右上（同位角）、左下（對頂角＝內錯角）、右下（同側內角）
        g += W(P, -D, 0, `${D}°`, Object.assign({ op: half(v.co) * off(v.al) + half(v.np) }, or)) + W(P, -D, 0, '', { c: C.mute, op: half(v.al) * off(v.sa) });
        g += W(P, -D + 180 * v.al, 180 * v.al, '', Object.assign({ op: v.al > 0 ? off(v.sa) : 0 }, or)) + at(P, 180 - D / 2, 74, `${D}°`, C.pri, late(v.al) * off(v.sa));
        g += W(P, 0, E, `${E}°`, Object.assign({ op: half(v.sa) * off(v.np) }, bl, { lr: 70 }));
        // 110 度推下去拼成一直線；第 6 步再翻上去蓋 70 度，多出一塊
        const m5 = sq(v.sa, 0.45, 1), red = v.wr > 0.5;
        if (m5 > 0) g += W(h.mix(P, Q, m5), 0, E * (1 - 2 * v.wr), '', { r: 40 + 6 * v.wr, c: red ? C.no : C.blue, fill: red ? C.noL : C.blueL, op: off(v.np) });
        g += at(Q, E / 2, 70, `${E}°`, C.blue, late(v.sa) * off(v.wr)) + at(Q, -102, 76, `${E}°`, C.no, late(v.wr) * off(v.np));
        // 下面路口的右上角：從上面推下來的 70 度；線歪了就變 80 度
        const n = v.tilt > 0.5 ? { c: C.no, fill: C.noL } : or;
        g += W(h.mix(P, Q, sq(v.co, 0.3, 1)), -D, v.tilt, '', Object.assign({ op: c1(v.co * 4) }, n)) + at(Q, (v.tilt - D) / 2, 74, `${h.n(D + v.tilt, 0)}°`, n.c, late(v.co) * Math.max(off(v.np), late(v.np)));
        // 線
        const cut = sq(v.in, 0.3, 0.8), t0 = go(P, E, -69), t1 = go(Q, E, 69);
        g += h.line(40, Y1, 600, Y1, { w: 4 }) + h.seg(go(Q, v.tilt, 300), go(Q, 180 + v.tilt, 258), { w: 4 }) + h.seg(t0, h.mix(t0, t1, cut), { c: C.blue, w: 4, op: cut });
        g += h.tick([40, Y1], [600, Y1], 1, { arrow: 1, at: 0.93 }) + h.tick([40, Y2], [600, Y2], 1, { arrow: 1, at: 0.93, op: c1(1 - v.tilt * 2) });
        g += h.seg(go(Q, E, 66), go(Q, E, -66), { c: C.pur, w: 8, op: late(v.sa) * off(v.wr) }) + cross(p2, o2) + cross(p7, o7);
        [P, Q].forEach((p, j) => [[-D / 2, 36], [180 + E / 2, 32], [180 - D / 2, 36], [E / 2, 32]].forEach(([a, r], i) => { const k = j * 4 + i + 1; g += at(p, a, r, String(k), C.ink, c1(v.num * 10 - k - 1) * off(v.sl)); }));
        // 下面的字
        const tx = (op, a, b, c) => h.g(op, T(346, a, 27, { fill: c }) + (b ? T(386, b, 30) : ''));
        g += tx(late(v.num) * off(v.sl), '2 個路口，8 個角') + tx(late(v.sl) * off(v.co), '推下去，完全疊合') + tx(late(v.co) * off(v.al), '同位角：在路口的同一個位置', `${D}°＝${D}°`, C.pri) + tx(late(v.al) * off(v.sa), '內錯角：兩線中間、斜線兩側', `${D}°＝${D}°`, C.pri);
        g += tx(late(v.sa) * off(v.wr), '同側內角：兩線中間、斜線同一側', `${D}°＋${E}°＝${D + E}°`, C.pur) + tx(late(v.wr) * off(v.np), `✗ ${E}°＝${D}°，蓋上去多出一塊`, `✓ ${D}°＋${E}°＝${D + E}°`, C.no);
        g += tx(late(v.np) * off(v.bk), '兩線不平行：疊不起來', `${D}°≠${D + TILT}°`, C.no) + tx(late(v.bk), '同位角相等 → 兩線平行', `${D}°＝${D}°`, C.ok);
        s += h.g(main, g);
      }
      // 折線題：兩個角各繞那一段的中點轉半圈，搬到折點
      if (v.fold > 0.25 && v.rail < 0.5) {
        const m = sq(v.fold, 0.62, 0.95), r = 40, [a, b] = BEND;
        const mv = (p, a0, a1, o) => W(h.rot(p, h.mix(p, FB, 0.5), 180 * m), a0 + 180 * m, a1 + 180 * m, '', Object.assign({ r }, o));
        let g = W(FA, 0, a, '', Object.assign({ r }, or)) + W(FC, 0, -b, '', Object.assign({ r }, bl)) + (m > 0 ? mv(FA, 0, a, or) + mv(FC, 0, -b, bl) : '');
        g += h.line(60, F1, 580, F1, { w: 4 }) + h.line(60, F2, 580, F2, { w: 4 }) + h.tick([60, F1], [580, F1], 1, { arrow: 1, at: 0.93 }) + h.tick([60, F2], [580, F2], 1, { arrow: 1, at: 0.93 });
        g += h.seg(FB, h.mix(FB, [110, FB[1]], sq(v.fold, 0.48, 0.62)), { c: C.pur, w: 4, dash: '10 8' }) + h.seg(FA, FB, { w: 5 }) + h.seg(FC, FB, { w: 5 }) + h.circ(FB[0], FB[1], 7);
        g += at(FA, a / 2, 104, a + '°', C.pri) + at(FC, -b / 2, 84, b + '°', C.blue) + at(FB, 180 + a / 2, 104, a + '°', C.pri, late(v.fold)) + at(FB, 180 - b / 2, 84, b + '°', C.blue, late(v.fold));
        g += h.g(late(v.fold), T(340, '補一條平行線，拆成兩個內錯角', 27, { fill: C.pur }) + T(384, `${a}°＋${b}°＝${a + b}°`, 32));
        s += h.g(c1(v.fold * 4 - 1) * off(v.rail), g);
      }
      // 平行線的距離：垂直的線段從左走到右，每一站都一樣長
      if (v.rail > 0.5) {
        const x = 90 + 460 * sq(v.rail, 0.5, 1), up = 90, dn = 260;
        const one = (a, c, w) => h.line(a, up, a, dn, { c, w }) + h.right([a, up], [a + 9, up], [a, dn], { c, s: 18 }) + h.right([a, dn], [a + 9, dn], [a, up], { c, s: 18 }) + h.tick([a, up], [a, dn], 1, { c });
        let g = h.line(40, up, 600, up, { w: 8 }) + h.line(40, dn, 600, dn, { w: 8 });
        for (let i = 0; i < 5; i++) if (90 + 115 * i <= x + 0.5) g += one(90 + 115 * i, C.blue, 4);
        g += one(x, C.pri, 7) + h.g(late(v.rail), T(324, '每一條都跟兩條線垂直', 28) + T(368, '長度都一樣', 30, { fill: C.pri }));
        s += h.g(c1(v.rail * 6 - 3), g);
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
