/* anim/AH.js — 🎬 AH 相遇、追趕、流水：加還是減（六下單元二）：面對面每分鐘靠近 70＋50、同方向每分鐘只追近 70－50、順水 15＋3、逆水 15－3。先看每 1 分鐘距離變多少，再決定加或減。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：人在馬路上照速率走，下面用長條演「接起來＝加、疊著比＝減」；船在河上照順水、逆水的速率走。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const VA = 70, VB = 50, GAP = 600, LEAD = 100, SUM = VA + VB, DIF = VA - VB, TM = GAP / SUM, TC = LEAD / DIF;   // 面對面相距 GAP、同方向在前面 LEAD
  const BOAT = 15, FLOW = 3, KM = 36, DN = BOAT + FLOW, UP = BOAT - FLOW, HD = KM / DN, HU = KM / UP;               // 船、水、順水、逆水
  const X0 = 80, SM = 0.8, SCH = 1.36, SB = 13;                                                                  // 1 公尺（公里）幾點
  // 人、路、背景：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、z＝大小（從腳底放大，位置不變）、d＝面向（1 右、-1 左），腳跟著位置擺動
  const f1 = n => n.toFixed(1), part = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
  const big = (h, x, y, z, inner) => h.g(1, inner, `translate(${f1(x * (1 - z))} ${f1(y * (1 - z))}) scale(${z})`);
  const man = (h, x, y, z, c, d) => {
    const k = h.C.ink, s = Math.sin(x / 9) * 9;
    return big(h, x, y, z, h.path(`M${f1(x - s)} ${y - 2}L${f1(x)} ${y - 19}L${f1(x + s)} ${y - 2}`, { c: k, w: 6 }) + h.path(`M${f1(x - 9)} ${y - 16}V${y - 29}Q${f1(x - 9)} ${y - 38} ${f1(x)} ${y - 38}Q${f1(x + 9)} ${y - 38} ${f1(x + 9)} ${y - 29}V${y - 16}Z`, { fill: c, c: k, w: 3 }) +
      h.line(x, y - 29, x + d * (6 + s * 0.6), y - 20, { c: k, w: 4 }) + h.circ(x, y - 47, 9, { fill: c, c: k, w: 3 }) + h.circ(x + d * 3.5, y - 46, 4.5, { fill: h.C.paper }));
  };
  const road = (h, y, ht) => h.rect(-900, y, 2440, ht, { fill: h.C.mute }) + h.line(-900, y, 1540, y, { w: 3 }) + h.line(-900, y + ht, 1540, y + ht, { w: 3 }) + h.line(-900, y + ht / 2, 1540, y + ht / 2, { c: h.C.paper, w: 4, dash: '22 18' });
  const S = {
    id: 'AH', title: '相遇、追趕、流水：加還是減', icon: '🚣', H: 400, look: 2,
    key: { va: VA, vb: VB, gap: GAP, lead: LEAD, sum: SUM, dif: DIF, tm: TM, tc: TC, boat: BOAT, flow: FLOW, km: KM, dn: DN, up: UP, hd: HD, hu: HU, X0, SM, SCH, SB },   // test 重算
    v0: { in: 0, t: 0, m1: 0, ch: 0, u: 0, k1: 0, no: 0, gh: 0, b1: 0, b2: 0, e: 0 },
    steps: [
      { t: '甲、乙相距 600 公尺，面對面同時出發。甲每分鐘走 70 公尺，乙每分鐘走 50 公尺。', v: { in: 1 }, ms: 1800, lin: ['in'] },
      { t: '過 1 分鐘，甲走 70、乙走 50。兩個人一起讓距離變短，少了 70＋50＝120 公尺。', v: { t: 1, m1: 1 }, ms: 2800, lin: ['t', 'm1'] },
      { t: '每 1 分鐘都靠近 120 公尺，600÷120＝5，5 分鐘就碰面了！', v: { t: TM }, ms: 5000, lin: ['t'] },
      { t: '換成追趕。弟弟在前面 100 公尺，每分鐘走 50 公尺；哥哥在後面，每分鐘走 70 公尺。', v: { ch: 1 }, ms: 1800, lin: ['ch'] },
      { t: '過 1 分鐘，哥哥走 70，弟弟也往前走 50。距離只少了 70－50＝20 公尺，還差 80 公尺。', v: { u: 1, k1: 1 }, ms: 3000, lin: ['u', 'k1'] },
      { t: '用加的就錯了！弟弟回頭走，才會每分鐘靠近 120 公尺，同方向要用減的。', v: { no: 1, gh: 1 }, ms: 2800, lin: ['no', 'gh'] },
      { t: '每 1 分鐘追近 20 公尺，100÷20＝5，5 分鐘就追上了！', v: { no: 0, gh: 0, u: TC }, ms: 5000, lin: ['u'] },
      { t: '船每小時走 15 公里，水每小時流 3 公里。順水時水推著船走，1 小時走 15＋3＝18 公里。', v: { b1: 1 }, ms: 3000, lin: ['b1'] },
      { t: '逆水時水把船往回推，1 小時只走 15－3＝12 公里。', v: { b2: 1 }, ms: 3000, lin: ['b2'] },
      { t: '同樣 36 公里，順水 2 小時，逆水要 3 小時。先想每 1 分鐘、1 小時距離變多少，再決定加或減。', v: { e: 1 }, ms: 5000, lin: ['e'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, txt = (s, size, fill, anchor) => h.text(0, 0, s, { size, fill, anchor }), T = (x, y, s, size, fill, o) => h.text(x, y, s, Object.assign({ size, fill }, o));
      // 每 1 分鐘走過的一格一格：從 x 開始往 d 方向，一格 w 寬，走了 t 分鐘；格子裡寫第幾分鐘
      const cells = (x, y, d, w, n, t, ht, c, cl) => { let g = ''; for (let i = 0; i < n; i++) { const on = c1(t - i), x1 = x + d * i * w; g += h.rect(d > 0 ? x1 : x1 - w * on, y, w * on, ht, { fill: cl, c, w: 3, rx: 4 }) + h.pop(x1 + d * w / 2, y + ht / 2 + 12, c1(on * 4 - 3), txt(i + 1, 32, c)); } return g; };
      // 兩個人中間的距離
      const gap = (a, b, t, m, word) => b - a > 1 ? h.path(`M${f1(a)} 60V50H${f1(b)}V60`, { c: C.ink, w: 4 }) + T(Math.max(140, Math.min(500, (a + b) / 2)), 40, t > 0 ? `還差 ${Math.round(m)} 公尺` : word, 38) : '';
      // 下面的長條：1 分鐘走的 70 和 50。加＝接起來、減＝疊著比
      const bar = (x, y, w, s, c, cl) => h.rect(x, y, w, 36, { fill: cl, c, w: 4, rx: 6 }) + T(x + w / 2, y + 30, s, 34, c);
      const add = (p, c) => { const x2 = h.lerp(420, 264, part(p, 0.3, 0.6)); return h.g(c1(p * 6), bar(82, 334, 182, VA, c || C.blue, c ? C.noL : C.blueL) + bar(x2, 334, 130, VB, c || C.pri, c ? C.noL : C.priL)) + h.pop(506, 369, part(p, 0.65, 0.9), txt(`＝${SUM} 公尺`, 40, c || C.ok)); };
      const sub = p => h.g(c1(p * 6), bar(102, 324, 182, VA, C.blue, C.blueL)) + h.g(part(p, 0.2, 0.35), bar(102, h.lerp(374, 361, part(p, 0.2, 0.45)), 130, VB, C.pri, C.priL)) + h.g(part(p, 0.55, 0.7), h.rect(232, 361, 52, 36, { fill: C.ok, c: C.ink, w: 4, rx: 6 }) + T(258, 391, DIF, 34, h.T.on)) + h.pop(466, 375, part(p, 0.72, 0.95), txt(`${VA}－${VB}＝${DIF} 公尺`, 40, C.ok));
      const river = c1(1.4 - v.b1 * 14), ch = c1(1 - v.ch * 7);
      let s = h.band(-20, C.okL);

      if (river > 0) {
        let g = road(h, 112, 96);
        // 面對面：甲從左邊、乙從右邊
        if (ch > 0) {
          const X = m => X0 + m * SM, a = VA * v.t, b = GAP - VB * v.t, hit = part(v.t, TM - 0.15, TM), p1 = part(v.in, 0, 0.25), p2 = part(v.in, 0.2, 0.45), five = part(v.t, 4.5, 4.8);
          let q = h.g(part(v.in, 0.4, 0.6), gap(X(a), X(b), v.t, b - a, '600 公尺')) + h.rect(X(0), 252, GAP * SM, 40, { fill: C.paper, c: C.mute, w: 3, rx: 4 }) + cells(X(0), 252, 1, VA * SM, TM, v.t, 40, C.blue, C.blueL) + cells(X(GAP), 252, -1, VB * SM, TM, v.t, 40, C.pri, C.priL);
          q += h.g(p1, T(X(a), 89, '甲', 36, C.blue) + man(h, X(a), 164, 1.2, C.blue, 1)) + h.g(p2, man(h, X(b), 202, 1.2, C.pri, -1) + T(X(b), 242, '乙', 36, C.pri)) + h.pop(320, 46, hit, txt('碰面了！', 44, C.ok));
          const lab = c1(1 - v.m1 * 7);
          q += h.g(lab, h.pop(170, 356, part(v.in, 0.55, 0.75), txt('每分鐘 70 公尺', 36, C.blue)) + h.pop(470, 356, part(v.in, 0.75, 0.95), txt('每分鐘 50 公尺', 36, C.pri)));
          q += h.g(1 - five, add(part(v.m1, 0.15, 1))) + h.pop(320, 368, part(v.t, 4.8, TM), txt('600÷120＝5 分鐘', 46, C.ok));
          g += h.g(ch, q);
        } else {
          // 同方向：哥哥從 0 開始，弟弟在前面 100 公尺
          const X = m => X0 + m * SCH, a = VA * v.u, b = LEAD + VB * v.u, hit = part(v.u, TC - 0.15, TC), p1 = part(v.ch, 0.1, 0.2), p2 = part(v.ch, 0.16, 0.28), five = part(v.u, 4.4, 4.7), gx = X(b - VB * v.gh), no = v.u > 1 ? 0 : c1(v.no * 6);
          // 紅色＝弟弟如果從現在的位置回頭走 1 分鐘
          let q = h.g(part(v.ch, 0.3, 0.42) * (v.u > 1 ? 1 : 1 - v.no * 8), gap(X(a), X(b), v.u, b - a, '100 公尺')) + h.pop(500, 46, hit, txt('追上了！', 44, C.ok));
          q += cells(X(0), 244, 1, VA * SCH, TC, v.u, 31, C.blue, C.blueL) + h.g(p2, h.rect(X(0), 277, LEAD * SCH, 31, { fill: C.paper, c: C.mute, w: 3, rx: 4 }) + T(X(LEAD / 2), 304, LEAD, 32)) + cells(X(LEAD), 277, 1, VB * SCH, TC, v.u, 31, C.pri, C.priL);
          q += h.g(no, man(h, gx, 202, 1.2, C.no, -1)) + h.g(p1, T(X(a), 89, '哥哥', 36, C.blue) + man(h, X(a), 164, 1.2, C.blue, 1)) + h.g(p2, man(h, X(b), 202, 1.2, C.pri, 1) + T(X(b), 238, '弟弟', 34, C.pri)) + h.g(no, h.pop(192, 238, part(v.gh, 0.4, 0.6), txt('回頭走', 34, C.no)));
          q += h.g(c1(1 - v.k1 * 7), h.pop(170, 366, part(v.ch, 0.5, 0.72), txt('每分鐘 70 公尺', 36, C.blue)) + h.pop(470, 366, part(v.ch, 0.75, 0.97), txt('每分鐘 50 公尺', 36, C.pri)));
          q += h.g((1 - five) * (v.u > 1 ? 1 : c1(1 - v.no * 7)), sub(part(v.k1, 0.15, 1))) + h.pop(320, 368, part(v.u, 4.7, TC), txt('100÷20＝5 分鐘', 46, C.ok));
          if (v.u <= 1 && v.no > 0.14) q += h.g(1, add(part(v.no, 0.14, 0.75), C.no)) + h.pop(40, 374, part(v.no, 0.75, 1), txt('✗', 56, C.no));
          g += q;
        }
        s += h.g(river, g);
      }

      // 流水：兩條河都往右流；順水的船從左邊出發，逆水的船從右邊出發
      const R = c1(v.b1 * 14 - 0.8);
      if (R > 0) {
        const X = k => X0 + 6 + k * SB;
        // 最後一步：兩艘船先退回起點，再從 0 小時一起出發。t1、t2＝畫面上開了幾小時
        const again = v.e < 0.1 ? 1 - v.e * 10 : HU * (v.e - 0.1) / 0.9, t1 = v.e > 0 ? again : v.b1, t2 = v.e > 0 ? again : v.b2;
        const low = c1(v.b2 * 10), up = part(v.b2, 0, 0.2), o1 = c1(1 - v.e * 14), o2 = part(v.e, 0.1, 0.12);
        const water = (y, t) => { let g = h.rect(-900, y, 2440, 64, { fill: C.blueL }) + h.line(-900, y, 1540, y, { c: C.blue, w: 4 }) + h.line(-900, y + 64, 1540, y + 64, { c: C.blue, w: 4 }); for (let i = -8; i < 18; i++) { const x = f1(i * 90 + (t * FLOW * SB) % 90); g += h.path(`M${x} ${y + 20}h26m-9 -8l9 8l-9 8`, { c: C.blue, w: 4, op: 0.6 }); } return g; };
        const ship = (x, y, d, c) => big(h, x, y, 1.1, h.line(x, y - 16, x, y - 52, { w: 4 }) + h.poly([[x + d * 3, y - 50], [x + d * 24, y - 22], [x + d * 3, y - 22]], { fill: C.paper, c: C.ink, w: 3 }) + h.path(`M${f1(x - 30)} ${y - 16}H${f1(x + 30)}L${f1(x + 19)} ${y + 3}H${f1(x - 19)}Z`, { fill: c, c: C.ink, w: 3 }));
        const box = (x, y, w, s, c, cl, p) => h.rect(x, y, w, 36, { fill: cl, c, w: 4, rx: 4 }) + h.pop(x + w / 2, y + 30, p, txt(s, 34, c));
        // 順水：船自己走 15，水再推 3；最後一步換成 1 小時一格
        const p = c1(v.b1), r = c1(v.b2);
        let g = T(20, 36, '順水', 38, C.pur, { anchor: 'start' }) + water(44, v.e > 0 ? t1 : v.b1 + v.b2) + h.g(low, water(194, v.e > 0 ? t2 : v.b1 + v.b2)) + ship(X(DN * Math.min(t1, HD)), 98, 1, C.pur);
        g += h.g(o1, box(X(0), 114, BOAT * SB * p, BOAT, C.pur, C.purL, part(v.b1, 0.7, 0.8)) + box(X(BOAT * p), 114, FLOW * SB * p, FLOW, C.blue, C.blueL, part(v.b1, 0.8, 0.9)) + h.pop(470, 144, part(v.b1, 0.88, 1), txt('15＋3＝18 公里', 38, C.pur)));
        for (let i = 0; i < HD; i++) g += h.g(o2, box(X(i * DN), 114, DN * SB * c1(t1 - i), DN, C.pur, C.purL, part(t1, i + 0.9, i + 1)));
        // 逆水：船自己走 15，水往回推 3
        let q = T(20, 186, '逆水', 38, C.pri, { anchor: 'start' }) + ship(X(KM - UP * Math.min(t2, HU)), 248, -1, C.pri);
        q += h.g(o1, box(X(KM - UP * r), 264, UP * SB * r, UP, C.pri, C.priL, part(v.b2, 0.8, 0.9)) + box(X(KM - BOAT * r), 264, FLOW * SB * r, FLOW, C.blue, C.blueL, part(v.b2, 0.7, 0.8)) + h.pop(190, 294, part(v.b2, 0.88, 1), txt('15－3＝12 公里', 38, C.pri)));
        for (let i = 0; i < HU; i++) { const on = c1(t2 - i); q += h.g(o2, box(X(KM - UP * (i + on)), 264, UP * SB * on, UP, C.pri, C.priL, part(on, 0.9, 1))); }
        g += h.g(low, q);
        // 兩艘船同時走 36 公里：到了才報幾小時
        const hour = (x, name, n, t, c) => h.pop(x, 368, part(t, n - 0.15, n), txt(`${name} ${n} 小時`, 46, c));
        g += h.g(o2, h.pop(400, 36, part(v.e, 0.08, 0.2), txt('同樣 36 公里', 36)) + hour(166, '順水', HD, t1, C.pur) + hour(474, '逆水', HU, t2, C.pri));
        g += h.g(o1, h.pop(h.lerp(320, 166, up), h.lerp(270, 368, up), part(v.b1, 0.3, 0.5), txt('水推船：加', 42, C.pur)) + h.pop(474, 368, part(v.b2, 0.3, 0.5), txt('水擋船：減', 42, C.pri)));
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
