/* anim/CX.js — 🎬 CX 平行四邊形（八下 4-2）：只知道兩組對邊平行 → 對角線切開，兩組內錯角加共用邊（ASA）全等 → 繞對角線的中點轉半圈疊回去；鄰角 70＋110＝180；對角線互相平分但不一樣長；判別和等腰梯形反例。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D0 = 70, D1 = 45, RAD = Math.PI / 180, go = (p, a, r) => [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)];
  const B = [130, 270], BC = 310, AB = 202;
  const quad = d => { const A = go(B, -d, AB), C = [B[0] + BC, B[1]]; return { A, B, C, D: [A[0] + BC, A[1]], O: [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2] }; };   // ∠B＝d 度，兩邊的長度不變；O＝對角線 AC 的中點
  const STICK = [190, 130], PIN = [320, 185];                                   // 兩根棒子一半多長、釘子的位置
  const R = { A: [215, 90], B: [125, 280], C: [425, 280], D: [515, 90] };        // 第 9、10 步
  const S = {
    id: 'CX', title: '平行四邊形：轉半圈疊回去', icon: '🔄', H: 404,
    key: { d: D0, d1: D1, bc: BC, ab: AB, quad, stick: STICK, pin: PIN, R },
    v0: { in: 0, dg: 0, gap: 0, asa: 0, rt: 0, nb: 0, two: 0, sk: 0, ang: D0, st: 0, tr: 0, bad: 0 },
    steps: [
      { t: '兩組對邊都平行的四邊形，叫平行四邊形。先只知道這一件事，其他的要推出來，不能用看的。', v: { in: 1 }, ms: 1800 },
      { t: '切一條對角線 ~{AC}，變成兩個三角形。', v: { dg: 1, gap: 1 }, ms: 1400 },
      { t: '平行線的內錯角相等，這裡有兩組，中間的 ~{AC} 又是共用的。角、邊、角都一樣（ASA），所以兩個三角形全等。', v: { asa: 1, gap: 0 }, ms: 2400 },
      { t: '把一塊繞 ~{AC} 的中點轉半圈，剛好疊上另一塊。所以對邊一樣長、對角一樣大。', v: { rt: 1 }, ms: 2800 },
      { t: '相鄰的兩個角呢？它們是同側內角，70 度和 110 度，加起來 180 度，不是相等。', v: { nb: 1 }, ms: 2200 },
      { t: '兩條對角線都畫出來。剛才轉半圈，D 會轉到 B，所以交點把每一條都切成一樣長的兩半。', v: { two: 1 }, ms: 2400 },
      { t: '錯法：以為兩條對角線一樣長。看，一長一短，推得越斜差越多，只有各自平分。', v: { sk: 1, ang: D1 }, ms: 2400 },
      { t: '倒過來判斷：兩根棒子的中點釘在一起再張開。四個端點連起來，就是平行四邊形。', v: { st: 1 }, ms: 3000 },
      { t: '一組對邊平行又一樣長也行：把一條線平平推過去，兩端連起來，就是平行四邊形。', v: { tr: 1 }, ms: 2800 },
      { t: '錯法：一組平行、「另一組」一樣長。把右邊往內擺，擺回同一條橫線上，條件都對，卻是等腰梯形，不能保證！', v: { bad: 1 }, ms: 2400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), late = x => c1(x * 8 - 7), sq = (x, a, b) => c1((x - a) / (b - a));
      const T = (y, s, o) => h.math(320, y, s, Object.assign({ size: 28 }, o)), tx = (op, a, o) => h.g(op, T(376, a, o));
      let s = '';
      if (v.st < 0.5) {
        const { A, B: b, C: c, D, O } = quad(v.ang), all = [A, b, c, D];
        let g = h.poly(all, { fill: C.okL, op: Math.max(half(v.in) * c1(1 - v.dg * 1.5), half(v.two)) });
        // 兩塊三角形：切開一點點，再把 CDA 繞 O 轉半圈
        const L = h.dist(A, c), nx = (c[1] - A[1]) / L * 8 * v.gap, ny = -(c[0] - A[0]) / L * 8 * v.gap, tri = half(v.dg) * off(v.nb);
        g += h.poly([A, b, c].map(p => [p[0] - nx, p[1] - ny]), { fill: C.blueL, c: C.blue, w: 3, op: tri });
        if (v.rt > 0) g += h.poly([c, D, A], { c: C.mute, w: 3, dash: '8 7', op: tri });
        g += h.poly([c, D, A].map(p => h.rot([p[0] + nx, p[1] + ny], O, 180 * v.rt)), { fill: C.priL, c: C.pri, w: 4, op: tri * (1 - 0.25 * v.rt) });
        g += h.seg(A, h.mix(A, c, sq(v.dg, 0, 0.35)), { c: C.pur, w: 4, dash: '9 7', op: v.dg > 0 ? c1(3 - v.dg * 5) : 0 });
        // 兩組平行線先拉長，再留下四邊
        const long = (p, r, x, k) => { const u = h.mix(p, r, -x), w = h.mix(p, r, 1 + x); return h.seg(u, h.mix(u, w, k), { c: C.mute, w: 3, op: k > 0 ? off(v.dg) : 0 }); }, k = sq(v.in, 0, 0.5), k2 = sq(v.in, 0.4, 0.9);
        g += long(A, D, 0.18, k) + long(b, c, 0.18, k) + long(b, A, 0.17, k2) + long(c, D, 0.17, k2) + h.poly(all, { c: C.ink, w: 4, op: late(v.in) * (1 - tri) });
        g += h.g(late(v.in) * off(v.rt), h.tick(A, D, 1, { arrow: 1, at: 0.4 }) + h.tick(b, c, 1, { arrow: 1, at: 0.6 }) + h.tick(b, A, 2, { arrow: 1, at: 0.45 }) + h.tick(c, D, 2, { arrow: 1, at: 0.55 }));
        // ASA：兩組內錯角、共用邊
        const a1 = sq(v.asa, 0.2, 0.4), a2 = sq(v.asa, 0.45, 0.65), a3 = sq(v.asa, 0.7, 0.9), ao = off(v.rt), g1 = { c: C.pur, fill: C.purL, r: 42 }, g2 = { c: C.ok, fill: C.okL, r: 54, n: 2 };
        g += h.g(a1 * ao, h.ang(A, b, c, '', g1) + h.ang(c, D, A, '', g1)) + h.g(a2 * ao, h.ang(c, b, A, '', g2) + h.ang(A, D, c, '', g2)) + h.seg(A, c, { c: C.no, w: 7, op: a3 * ao });
        // 疊上以後：對邊、對角的記號
        g += h.g(late(v.rt) * off(v.nb), h.ang(b, A, c, '', { c: C.ink, r: 34 }) + h.ang(D, A, c, '', { c: C.ink, r: 34 }) + h.tick(A, b, 1) + h.tick(c, D, 1) + h.tick(b, c, 2) + h.tick(A, D, 2)) + h.circ(O[0], O[1], 7, { op: c1(v.rt * 4) * off(v.nb) });
        // 鄰角：110 度沿著 AB 推下去，跟 70 度拼成一直線
        const A2 = h.mix(A, b, sq(v.nb, 0.5, 1)), bl = { c: C.blue, fill: C.blueL, r: 38, lr: 70 }, or = { c: C.pri, fill: C.priL, r: 38, lr: 74 }, w = 180 - D0;
        g += h.g(half(v.nb) * off(v.two), h.ang(A2, go(A2, 0, 9), go(A2, w, 9), '', bl) + h.ang(A, D, b, w + '°', bl) + h.ang(b, c, A, D0 + '°', or) + h.seg(b, go(b, w, 66), { c: C.mute, w: 4, dash: '8 7' }) + h.g(late(v.nb), h.ang(b, go(b, 0, 9), go(b, w, 9), w + '°', bl)) + h.poly(all, { c: C.ink, w: 4 }));
        // 兩條對角線：前半段推過去，剛好蓋住後半段
        const t1 = sq(v.two, 0.2, 0.55), t2 = sq(v.two, 0.6, 1);
        const dia = (p, r, cc, n) => h.seg(p, h.mix(p, r, t1), { c: cc, w: 4 }) + h.seg(h.mix(p, r, t2 / 2), h.mix(p, r, 0.5 + t2 / 2), { c: cc, w: 9, op: t2 > 0 ? off(v.sk) : 0 }) + h.g(late(v.two), h.tick(p, O, n) + h.tick(O, r, n));
        if (v.two > 0) g += dia(A, c, C.pri, 1) + dia(b, D, C.blue, 2) + h.pt(O, 'O', { dy: -28, r: 7, op: late(v.two) });
        [[A, 'A', -18, -20], [b, 'B', -22, -18], [c, 'C', 16, 22], [D, 'D', 18, 22]].forEach(([p, n, dx, dy]) => { g += h.pt(p, n, { dx, dy, op: late(v.in) }); });
        // 對角線放平來比：長度就是圖上量出來的
        const bar = (y, n, p, r, cc) => h.math(62, y + 9, `~{${n}}`, { size: 26, fill: cc }) + h.line(96, y, 96 + h.dist(p, r), y, { c: cc, w: 14 });
        g += h.g(half(v.sk), bar(334, 'AC', A, c, C.pri) + bar(376, 'BD', b, D, C.blue));
        g += tx(late(v.in) * off(v.dg), '只知道：兩組對邊平行') + tx(late(v.dg) * off(v.asa), '切成兩個三角形') + tx(late(v.asa) * off(v.rt), '角、邊、角 → 全等（ASA）', { fill: C.pur }) + tx(late(v.rt) * off(v.nb), '對邊一樣長，對角一樣大', { fill: C.pri });
        g += tx(late(v.nb) * off(v.two), `${D0}°＋${w}°＝${D0 + w}°`, { size: 32 }) + tx(late(v.two) * off(v.sk), '~{AO}＝~{CO}，~{BO}＝~{DO}', { size: 30 });
        s += h.g(off(v.st), g);
      }
      // 兩根棒子，中點釘在一起
      if (v.st > 0.5 && v.tr < 0.5) {
        const m = sq(v.st, 0.55, 0.95), a = go(PIN, -20 * m, STICK[0]), a2 = go(PIN, 180 - 20 * m, STICK[0]), b = go(PIN, 38 * m, STICK[1]), b2 = go(PIN, 180 + 38 * m, STICK[1]);
        const g = h.poly([a, b, a2, b2], { fill: C.okL, c: C.ink, w: 4 }) + h.seg(a, a2, { c: C.blue, w: 12 }) + h.seg(b, b2, { c: C.pri, w: 12 }) + h.circ(PIN[0], PIN[1], 11, { fill: C.paper, c: C.ink, w: 4 })
          + h.g(late(v.st), h.tick(PIN, b, 1, { s: 15 }) + h.tick(PIN, b2, 1, { s: 15 }) + h.tick(PIN, a, 2, { s: 15 }) + h.tick(PIN, a2, 2, { s: 15 }) + T(376, '對角線互相平分 → 平行四邊形', { fill: C.ok }));
        s += h.g(c1(v.st * 6 - 3) * off(v.tr), g);
      }
      // 一條線平平推過去；第 10 步同一張圖，把右邊往內擺
      if (v.tr > 0.5) {
        const m = sq(v.tr, 0.55, 0.95), A = h.mix(R.B, R.A, m), a0 = Math.atan2(R.D[1] - R.C[1], R.D[0] - R.C[0]) / RAD, bad = v.bad > 0.15;
        const D = bad ? go(R.C, a0 + (-180 - 2 * a0) * sq(v.bad, 0.15, 0.95), h.dist(R.C, R.D)) : h.mix(R.C, R.D, m);
        let g = h.poly([A, R.B, R.C, D], { fill: bad ? C.noL : C.okL }) + (bad ? h.line(60, R.A[1], 580, R.A[1], { c: C.mute, w: 3, dash: '8 7' }) + h.seg(R.C, R.D, { c: C.mute, w: 3, dash: '8 7' }) : '');
        g += h.seg(R.B, A, { w: 4 }) + h.seg(R.C, D, { w: 4, c: bad ? C.no : C.ink }) + h.seg(R.B, R.C, { c: C.blue, w: 7 }) + h.seg(A, D, { c: C.blue, w: 7 });
        g += h.g(late(v.tr), h.tick(R.B, R.C, 1, { arrow: 1, at: 0.72 }) + h.tick(R.A, [335, R.A[1]], 1, { arrow: 1, at: 0.72, op: Math.max(off(v.bad), late(v.bad)) }) + h.g(off(v.bad), h.tick(R.B, R.C, 2, { at: 0.4 }) + h.tick(R.A, R.D, 2, { at: 0.6 })) + h.g(half(v.bad), h.tick(R.A, R.B, 1) + h.tick(R.C, D, 1)));
        g += tx(late(v.tr) * off(v.bad), '平行又一樣長 → 平行四邊形', { fill: C.ok }) + h.g(late(v.bad), T(340, '✗ 一組平行、另一組一樣長', { fill: C.no }) + T(382, '這個是等腰梯形'));
        s += h.g(c1(v.tr * 6 - 3), g);
      }
      return s;
    },
    prac: [
      { q: '平行四邊形 ABCD 中，∠A＝65 度，∠B 是幾度？', calc: { f: 'next', a: 65 }, opts: ['65 度', '115 度', '25 度', '130 度'], ans: 1,
        why: '∠A 和 ∠B 相鄰，是同側內角，合成 180 度：180−65＝115（度）。65 度是對角 ∠C，不是鄰角；25 度是用 90−65，以為加起來是 90 度；130 度是 65×2，以為是 2 倍。' },
      { q: '平行四邊形 ABCD 的周長是 36，~{AB}＝7，~{BC} 是多少？', calc: { f: 'side', p: 36, ab: 7 }, fields: [{ lab: '~{BC}＝', t: 'num' }], ans: [11],
        why: '對邊一樣長，所以 ~{AB}＋~{BC} 是周長的一半：36÷2＝18，18−7＝11。寫 29 是 36−7，只扣掉一邊；寫 22 是 36−7−7，那是 ~{BC}＋~{AD}，兩條一起。' },
      { q: '平行四邊形 ABCD 的對角線交在 O，~{AC}＝14、~{BD}＝10，~{AO} 是多少？', calc: { f: 'half', ac: 14, bd: 10 }, opts: ['5', '14', '12', '7'], ans: 3,
        why: 'O 把 ~{AC} 切成一樣長的兩半，~{AO}＝14÷2＝7。5 是拿成 ~{BD} 的一半；14 是整條 ~{AC}，忘了平分；12 是把 14 和 10 拿來平均。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CX = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
