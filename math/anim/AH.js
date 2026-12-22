/* anim/AH.js — 🎬 AH 相遇、追趕、流水：加還是減（六下單元二）：面對面每分鐘靠近 70＋50、同方向每分鐘只追近 70－50、順水 15＋3、逆水 15－3。先看每 1 分鐘距離變多少，再決定加或減。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const VA = 70, VB = 50, GAP = 600, LEAD = 100, SUM = VA + VB, DIF = VA - VB, TM = GAP / SUM, TC = LEAD / DIF;   // 面對面相距 GAP、同方向在前面 LEAD
  const BOAT = 15, FLOW = 3, KM = 36, DN = BOAT + FLOW, UP = BOAT - FLOW, HD = KM / DN, HU = KM / UP;               // 船、水、順水、逆水
  const X0 = 80, SM = 0.8, SCH = 1.36, SB = 13;                                                                  // 1 公尺（公里）幾點
  // 跑道和人：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、d＝面向（1 右、-1 左），腳跟著位置擺動
  const man = (h, x, y, c, d) => { const s = Math.sin(x / 9) * 9; return h.line(x, y - 20, x + s, y, { c, w: 5 }) + h.line(x, y - 20, x - s, y, { c, w: 5 }) + h.line(x, y - 33, x, y - 20, { c, w: 11 }) + h.line(x, y - 32, x + d * 11, y - 23, { c, w: 4 }) + h.circ(x, y - 46, 9, { fill: c }) + h.line(x, y - 51, x + d * 14, y - 51, { c, w: 4 }); };
  const road = (h, x0, x1, y, ht) => h.rect(x0, y, x1 - x0, ht, { fill: h.C.paper, c: h.C.mute, w: 3, rx: 8 });
  const S = {
    id: 'AH', title: '相遇、追趕、流水：加還是減', icon: '🚣', H: 404,
    key: { va: VA, vb: VB, gap: GAP, lead: LEAD, sum: SUM, dif: DIF, tm: TM, tc: TC, boat: BOAT, flow: FLOW, km: KM, dn: DN, up: UP, hd: HD, hu: HU, X0, SM, SCH, SB },   // test 重算
    v0: { in: 0, t: 0, m1: 0, ch: 0, u: 0, k1: 0, no: 0, gh: 0, b1: 0, b2: 0 },
    steps: [
      { t: '甲、乙相距 600 公尺，面對面同時出發。甲每分鐘走 70 公尺，乙每分鐘走 50 公尺。', v: { in: 1 } },
      { t: '過 1 分鐘，甲走 70、乙走 50。兩個人一起讓距離變短，少了 70＋50＝120 公尺。', v: { t: 1, m1: 1 }, ms: 1800, lin: ['t'] },
      { t: '每 1 分鐘都靠近 120 公尺，600÷120＝5，5 分鐘就碰面了！', v: { t: TM }, ms: 5000, lin: ['t'] },
      { t: '換成追趕。弟弟在前面 100 公尺，每分鐘走 50 公尺；哥哥在後面，每分鐘走 70 公尺。', v: { ch: 1 }, ms: 1400 },
      { t: '過 1 分鐘，哥哥走 70，弟弟也往前走 50。距離只少了 70－50＝20 公尺，還差 80 公尺。', v: { u: 1, k1: 1 }, ms: 1800, lin: ['u'] },
      { t: '用加的就錯了！弟弟回頭走，才會每分鐘靠近 120 公尺，同方向要用減的。', v: { no: 1, gh: 1 }, ms: 2400, lin: ['gh'] },
      { t: '每 1 分鐘追近 20 公尺，100÷20＝5，5 分鐘就追上了！', v: { no: 0, gh: 0, u: TC }, ms: 5000, lin: ['u'] },
      { t: '船每小時走 15 公里，水每小時流 3 公里。順水時水推著船走，1 小時走 15＋3＝18 公里。', v: { b1: 1 }, ms: 3000, lin: ['b1'] },
      { t: '逆水時水把船往回推，1 小時只走 15－3＝12 公里。', v: { b2: 1 }, ms: 3000, lin: ['b2'] },
      { t: '同樣 36 公里，順水 2 小時，逆水要 3 小時。先想每 1 分鐘、1 小時距離變多少，再決定加或減。', v: { b1: HU, b2: HU }, ms: 4500, lin: ['b1', 'b2'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const big = (a, b, fill, c, op) => h.g(op, h.rect(40, 312, 560, 84, { fill, c, rx: 12 }) + T(320, 346, a, 27) + T(320, 383, b, 27));
      // 每 1 分鐘走過的一格一格：從 x 開始往 d 方向，一格 w 寬，走了 t 分鐘
      const cells = (x, y, d, w, n, t, num, c, cl) => { let g = ''; for (let i = 0; i < n; i++) { const on = c1(t - i), x1 = x + d * i * w; g += h.rect(d > 0 ? x1 : x1 - w * on, y, w * on, 30, { fill: cl, c, w: 2 }) + T(x1 + d * w / 2, y + 23, num, 22, { op: c1(on * 4 - 3) }); } return g; };
      // 兩個人中間的距離
      const gap = (a, b, t, m, word) => { const cx = Math.max(110, Math.min(530, (a + b) / 2)), n = Math.round(m); return b - a > 1 ? h.path(`M${a} 62V54H${b}V62`, { c: C.ink, w: 2.5 }) + T(cx, 44, t > 0 ? `還差 ${n} 公尺` : word, 26) : ''; };
      const scene = half(v.in) * c1(1 - v.b1 * 8), eq = c1((v.b2 - 1) * 4);   // 換幕跟著船的時間走，一開船就看得到
      const later = t => t > 1 ? Math.abs(c1((t - 1) * 4) * 2 - 1) : 1;   // 第 1 分鐘後：舊的算式先消失、新的再出現
      let s = '';

      // 面對面：甲從左邊、乙從右邊
      const A = scene * c1(1 - v.ch * 2);
      if (A > 0) {
        const X = m => X0 + m * SM, a = VA * v.t, b = GAP - VB * v.t, hit = c1(v.t * 20 - TM * 20 + 1);
        let g = road(h, 50, 590, 108, 104) + gap(X(a), X(b), v.t, b - a, '相距 600 公尺') + h.line(X(a), 109, X(a), 211, { c: C.ok, w: 6, op: hit }) + T(X(VA * TM), 44, '碰面了！', 30, { fill: C.ok, op: hit });
        g += man(h, X(a), 164, C.blue, 1) + man(h, X(b), 202, C.pri, -1) + T(X(a), 98, '甲', 26, { fill: C.blue }) + T(X(b), 238, '乙', 26, { fill: C.pri });
        g += h.rect(X(0), 252, GAP * SM, 30, { fill: C.paper, c: C.mute }) + cells(X(0), 252, 1, VA * SM, TM, v.t, VA, C.blue, C.blueL) + cells(X(GAP), 252, -1, VB * SM, TM, v.t, VB, C.pri, C.priL);
        g += h.g(c1(1 - v.m1 * 2), T(320, 350, '甲：每分鐘 70 公尺', 26, { fill: C.blue }) + T(320, 388, '乙：每分鐘 50 公尺', 26, { fill: C.pri }));
        g += big('每 1 分鐘靠近 70＋50＝120 公尺', v.t > 1.125 ? '600÷120＝5 分鐘' : '600－120＝480，還差 480 公尺', C.okL, C.ok, half(v.m1) * later(v.t));
        s += h.g(A, g);
      }

      // 同方向：哥哥從 0 開始，弟弟在前面 100 公尺
      const B = scene * half(v.ch);
      if (B > 0) {
        const X = m => X0 + m * SCH, a = VA * v.u, b = LEAD + VB * v.u, hit = c1(v.u * 20 - TC * 20 + 1), W = LEAD * SCH;
        let g = road(h, 50, 590, 108, 104) + gap(X(a), X(b), v.u, b - a, '差 100 公尺') + h.line(X(a), 109, X(a), 211, { c: C.ok, w: 6, op: hit }) + T(530, 44, '追上了！', 30, { fill: C.ok, op: hit });
        const ghost = X(LEAD - VB * v.gh);   // 弟弟回頭走的樣子（紅色虛線框）
        g += h.g(c1(v.no * 4) * c1(1 - (v.u - 1) * 8), h.rect(ghost - 20, 140, 40, 66, { c: C.no, w: 3, dash: '6 5', rx: 8 }) + man(h, ghost, 202, C.no, -1));
        g += man(h, X(a), 164, C.blue, 1) + man(h, X(b), 202, C.pri, 1) + T(X(a), 98, '哥哥', 26, { fill: C.blue }) + T(X(b), 236, '弟弟', 26, { fill: C.pri });
        g += h.g(half(v.no) * c1(1 - (v.u - 1) * 8), T(ghost, 236, '✗', 26, { fill: C.no }));
        g += cells(X(0), 244, 1, VA * SCH, TC, v.u, VA, C.blue, C.blueL) + h.rect(X(0), 277, W, 30, { fill: C.paper, c: C.mute }) + T(X(0) + W / 2, 300, '前面 100', 22) + cells(X(LEAD), 277, 1, VB * SCH, TC, v.u, VB, C.pri, C.priL);
        g += h.g(c1(1 - v.k1 * 2), T(320, 350, '哥哥：每分鐘 70 公尺', 26, { fill: C.blue }) + T(320, 388, '弟弟：每分鐘 50 公尺', 26, { fill: C.pri }));
        g += big('每 1 分鐘只追近 70－50＝20 公尺', v.u > 1.125 ? '100÷20＝5 分鐘' : '100－20＝80，還差 80 公尺', C.okL, C.ok, half(v.k1) * (v.u > 1.125 ? later(v.u) : c1(1 - v.no * 2)));
        g += big('✗ 每 1 分鐘靠近 70＋50＝120 公尺', '弟弟沒有回頭走，還是差 80 公尺', C.noL, C.no, half(v.no) * c1(1 - (v.u - 1) * 8));
        s += h.g(B, g);
      }

      // 流水：兩條河都往右流；順水的船從左邊出發，逆水的船從右邊出發
      const R = c1(v.b1 * 8 - 1);
      if (R > 0) {
        const X = k => X0 + 6 + k * SB, a = DN * Math.min(v.b1, HD), b = KM - UP * Math.min(v.b2, HU);
        const river = (y, t) => { let g = h.rect(50, y, 540, 62, { fill: C.blueL, c: C.blue, w: 2, rx: 8 }); for (let i = 0; i < 8; i++) { const x = 62 + (i * 65 + t * FLOW * SB) % 500; g += h.path(`M${x} ${y + 12}q5 -6 10 0t10 0M${x + 19} ${y + 6}l6 6l-6 6`, { c: C.blue, w: 2 }); } return g; };
        const ship = (x, y, d, c) => h.path(`M${x - 30} ${y - 16}H${x + 30}L${x + 20} ${y}H${x - 20}Z`, { fill: c, c }) + h.line(x, y - 16, x, y - 42, { w: 3 }) + h.poly([[x + d * 3, y - 42], [x + d * 24, y - 21], [x + d * 3, y - 21]], { fill: C.paper, c, w: 3 });
        let g = T(50, 34, '順水（36 公里）', 25, { anchor: 'start', fill: C.pur }) + river(44, v.b1) + ship(X(a), 100, 1, C.pur);
        // 順水：船自己走 15，水再推 3；之後 1 小時 1 格 18
        const o1 = c1(1 - eq * 2), o2 = half(eq);
        g += h.g(o1, h.rect(X(0), 114, BOAT * SB * c1(v.b1), 32, { fill: C.purL, c: C.pur }) + h.rect(X(BOAT * c1(v.b1)), 114, FLOW * SB * c1(v.b1), 32, { fill: C.blueL, c: C.blue }) + h.g(c1(v.b1 * 4 - 3), T(X(BOAT / 2), 138, '船 15 公里', 24) + T(X(DN) + 8, 138, '水再推 3 公里', 24, { anchor: 'start', fill: C.blue })));
        for (let i = 0; i < HD; i++) g += h.g(o2, h.rect(X(i * DN), 114, DN * SB * c1(v.b1 - i), 32, { fill: C.purL, c: C.pur }) + T(X((i + 0.5) * DN), 138, `第 ${i + 1} 小時 18`, 24, { op: c1((v.b1 - i) * 10 - 9) }));
        g += T(590, 34, '2 小時到！', 25, { anchor: 'end', fill: C.ok, op: c1((v.b1 - HD) * 10) });
        // 逆水：船自己走 15，水往回推 3
        let r = T(50, 184, '逆水（36 公里）', 25, { anchor: 'start', fill: C.pri }) + river(194, v.b2) + ship(X(b), 250, -1, C.pri);
        const p = c1(v.b2);
        r += h.g(o1, h.rect(X(KM - BOAT * p), 264, BOAT * SB * p, 32, { c: C.pri, dash: '6 5' }) + h.rect(X(KM - UP * p), 264, UP * SB * p, 32, { fill: C.priL, c: C.pri }) + h.g(c1(p * 4 - 3), T(X(KM - UP / 2), 288, '走了 12', 24) + T(X(KM - BOAT) - 8, 288, '被水推回 3 公里', 24, { anchor: 'end', fill: C.blue })));
        for (let i = 0; i < HU; i++) { const on = c1(v.b2 - i); r += h.g(o2, h.rect(X(KM - UP * (i + on)), 264, UP * SB * on, 32, { fill: C.priL, c: C.pri }) + T(X(KM - UP * (i + 0.5)), 288, `第 ${i + 1} 小時 12`, 24, { op: c1(on * 10 - 9) })); }
        r += T(590, 184, '3 小時到！', 25, { anchor: 'end', fill: C.ok, op: c1((v.b2 - HU) * 10 + 1) });
        g += h.g(c1(v.b2 * 8), r);
        const half2 = (x, a1, b1, c, cl) => h.rect(x, 312, 274, 84, { fill: cl, c, rx: 12 }) + T(x + 137, 346, a1, 26) + T(x + 137, 383, b1, 26);
        g += h.g(c1(v.b1 * 4 - 3), half2(40, '順水 15＋3＝18', eq > 0.5 ? '36÷18＝2 小時' : '水推著船，用加的', C.pur, C.purL)) + h.g(c1(v.b2 * 4 - 3), half2(326, '逆水 15－3＝12', eq > 0.5 ? '36÷12＝3 小時' : '水擋著船，用減的', C.pri, C.priL));
        s += h.g(R, g);
      }
      return s;
    },
    prac: [
      { q: '弟弟在前面 120 公尺，每分鐘走 65 公尺。哥哥從後面追，每分鐘走 80 公尺。兩人同時出發，哥哥幾分鐘追上弟弟？', calc: { f: 'chase', lead: 120, a: 80, b: 65 }, fields: [{ suf: '分鐘' }], ans: [8],
        why: '同方向，每 1 分鐘只追近 80－65＝15 公尺，120÷15＝8（分鐘）。用 80＋65 是弟弟回頭走才對；用 120÷80 是忘了弟弟也在往前走。' },
      { q: '甲、乙相距 780 公尺，面對面同時出發。甲每分鐘走 70 公尺，乙每分鐘走 60 公尺。幾分鐘後碰面？', calc: { f: 'meet', gap: 780, a: 70, b: 60 }, opts: ['780÷(70－60)＝78（分鐘）', '780÷(70＋60)＝6（分鐘）', '780÷60＝13（分鐘）'], ans: 1,
        why: '面對面，兩個人一起讓距離變短，每 1 分鐘靠近 70＋60＝130 公尺，780÷130＝6（分鐘）。78 分鐘是用減的，那是同方向追趕；13 分鐘是只有乙在走，忘了甲。' },
      { q: '船在不流動的水上每小時走 18 公里，河水每小時流 6 公里。這艘船逆水走 72 公里，要幾小時？', calc: { f: 'up', boat: 18, flow: 6, km: 72 }, opts: ['3 小時', '4 小時', '6 小時'], ans: 2,
        why: '逆水時水把船往回推，每小時只走 18－6＝12 公里，72÷12＝6（小時）。3 小時是用 18＋6，那是順水；4 小時是用 18，忘了水會流。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AH = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
