/* anim/CX.js — 🎬 CX 平行四邊形（八下 4-2）：只知道兩組對邊平行 → 對角線切開，兩組內錯角加共用邊（ASA）全等 → 繞對角線的中點轉半圈疊回去；鄰角 70＋110＝180；對角線互相平分但不一樣長；判別和等腰梯形反例。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：角、邊、對角線都是繞中點轉半圈搬過去比；棒子釘起來再張開。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const D0 = 70, D1 = 45, RAD = Math.PI / 180, go = (p, a, r) => [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)];
  const B = [130, 270], BC = 310, AB = 202;
  const quad = d => { const A = go(B, -d, AB), C = [B[0] + BC, B[1]]; return { A, B, C, D: [A[0] + BC, A[1]], O: [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2] }; };   // ∠B＝d 度，兩邊的長度不變；O＝對角線 AC 的中點
  const STICK = [190, 130], PIN = [320, 185];                                   // 兩根棒子一半多長、釘子的位置
  const R = { A: [215, 90], B: [125, 280], C: [425, 280], D: [515, 90] };        // 第 9、10 步
  const S = {
    id: 'CX', title: '平行四邊形：轉半圈疊回去', icon: '🔄', H: 380, look: 2,
    key: { d: D0, d1: D1, bc: BC, ab: AB, quad, stick: STICK, pin: PIN, R },
    v0: { in: 0, dg: 0, asa: 0, rt: 0, nb: 0, two: 0, sk: 0, st: 0, tr: 0, bad: 0 },
    steps: [
      { t: '兩組對邊都平行的四邊形，叫平行四邊形。先只知道這一件事，其他的要推出來，不能用看的。', v: { in: 1 }, ms: 2400, lin: ['in'] },
      { t: '切一條對角線 ~{AC}，變成兩個三角形。', v: { dg: 1 }, ms: 2000, lin: ['dg'] },
      { t: '平行線的內錯角相等，這裡有兩組，中間的 ~{AC} 又是共用的。角、邊、角都一樣（ASA），所以兩個三角形全等。', v: { asa: 1 }, ms: 3600, lin: ['asa'] },
      { t: '把一塊繞 ~{AC} 的中點轉半圈，剛好疊上另一塊。所以對邊一樣長、對角一樣大。', v: { rt: 1 }, ms: 3400, lin: ['rt'] },
      { t: '相鄰的兩個角呢？它們是同側內角，70 度和 110 度，加起來 180 度，不是相等。', v: { nb: 1 }, ms: 3200, lin: ['nb'] },
      { t: '兩條對角線都畫出來。剛才轉半圈，D 會轉到 B，所以交點把每一條都切成一樣長的兩半。', v: { two: 1 }, ms: 3600, lin: ['two'] },
      { t: '錯法：以為兩條對角線一樣長。看，一長一短，推得越斜差越多，只有各自平分。', v: { sk: 1 }, ms: 3400, lin: ['sk'] },
      { t: '倒過來判斷：兩根棒子的中點釘在一起再張開。四個端點連起來，就是平行四邊形。', v: { st: 1 }, ms: 3800, lin: ['st'] },
      { t: '一組對邊平行又一樣長也行：把一條線平平推過去，兩端連起來，就是平行四邊形。', v: { tr: 1 }, ms: 3000, lin: ['tr'] },
      { t: '錯法：一組平行、「另一組」一樣長。把右邊往內擺，擺回同一條橫線上，條件都對，卻是等腰梯形，不能保證！', v: { bad: 1 }, ms: 2800, lin: ['bad'] }
    ],
    draw(v, h) {
      // 顏色跟 CW、CY 一致：小的角橘、大的角藍；對角線 AC 紫、BD 綠
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), ez = t => t * t * (3 - 2 * t), E = (x, a, b) => ez(on(x, a, b)), off = x => 1 - on(x, 0, 0.05), swap = x => 1 - on(x, 0, 0.06);   // swap：換場，舊的退到一半就直接換新的，中間不會空白
      const say = (x, y, p, s, size = 44, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y - size * 0.35, p, s.includes('~') ? h.math(0, size * 0.35, s, { size, fill }) : h.text(0, size * 0.35, s, { size, fill })));
      const grow = (p, q, k, o) => k > 0 ? h.seg(p, h.mix(p, q, k), o) : '', W = (p, a, b, c, o) => h.ang(p, a, b, '', Object.assign({ r: 46, c: C.ink, fill: c, w: 4 }, o));
      const t = (a, b, x, size, c, X = 320) => say(X, 356, a, x, size, c, off(b));   // 圖下面的一行字
      let s = h.band(-60, C.okL);

      if (v.st < 0.03) {
        const { A, B: b, C: c, D, O } = quad(D0 + (D1 - D0) * E(v.sk, 0.05, 0.4)), all = [A, b, c, D], i = v.in, d = v.dg, r = v.rt, two = on(d, 0.02, 0.06) * off(v.nb);
        let g = h.poly(all, { fill: C.paper, op: on(i, 0.4, 0.5) * (1 - two) });
        // 兩組平行線先拉長，再留下四邊
        const long = (p, q, a, e, x) => { const u = h.mix(p, q, -x), w = h.mix(p, q, 1.6), k = E(i, a, e); return h.seg(h.mix(h.mix(p, q, 0.5), u, k), h.mix(h.mix(p, q, 0.5), w, k), { c: C.mute, w: 4, op: k > 0 ? off(d) : 0 }); };
        g += long(A, D, 0, 0.2, 0.6) + long(b, c, 0, 0.2, 0.6) + long(b, A, 0.2, 0.4, 0.16) + long(c, D, 0.2, 0.4, 0.16);
        // 沿對角線切開成兩塊；第 3 步對完再合起來，把 CDA 繞中點轉半圈
        const L = h.dist(A, c), gap = 15 * E(d, 0.5, 0.8) * (1 - E(v.asa, 0.62, 0.74)), nx = (c[1] - A[1]) / L * gap, ny = -(c[0] - A[0]) / L * gap, turn = 180 * E(r, 0.12, 0.72);
        const lo = p => [p[0] - nx, p[1] - ny], hi = p => h.rot([p[0] + nx, p[1] + ny], O, turn), [a1, b1, c1x] = [A, b, c].map(lo), [c2, d2, a2] = [c, D, A].map(hi);
        if (two > 0) {
          const k = v.asa, ea = off(r), cut = E(d, 0.04, 0.4), sh = k > 0.44 ? 13 : 7;
          let q = h.poly([a1, b1, c1x], { fill: C.blueL, c: C.ink, w: 5 });
          q += r > 0 ? h.poly([c, D, A], { fill: C.paper, c: C.mute, w: 4, dash: '10 8' }) + W(D, A, c, C.pri, { op: on(r, 0.02, 0.06) }) + W(b, A, c, C.pri, { op: on(r, 0.02, 0.06) }) : '';
          q += h.poly([c2, d2, a2], { fill: C.priL, c: C.ink, w: 5, op: 1 - 0.15 * on(r, 0.7, 0.8) }) + (r > 0 ? W(d2, a2, c2, C.pri, { op: on(r, 0.02, 0.06) }) : '');
          // 兩組內錯角（同色的一樣大）、共用的邊
          q += h.g(ea, W(a1, b1, c1x, C.pri, { r: 50, op: on(k, 0.03, 0.09) }) + W(c2, d2, a2, C.pri, { r: 50, op: on(k, 0.12, 0.18) }) + W(c1x, b1, a1, C.blue, { r: 62, op: on(k, 0.24, 0.3) }) + W(a2, d2, c2, C.blue, { r: 62, op: on(k, 0.33, 0.39) }));
          q += grow(a1, c1x, cut, { c: C.pur, w: sh }) + (gap > 0 ? h.seg(a2, c2, { c: C.pur, w: sh }) : '');
          q += h.g(on(r, 0.76, 0.84), h.tick(A, b, 1, { s: 13 }) + h.tick(c, D, 1, { s: 13 }) + h.tick(b, c, 2, { s: 13 }) + h.tick(A, D, 2, { s: 13 })) + h.circ(O[0], O[1], 10, { op: on(r, 0.02, 0.06) });
          g += h.g(two, q);
        }
        g += h.poly(all, { c: C.ink, w: 6, op: on(i, 0.4, 0.5) * (1 - two) });
        g += h.g(on(i, 0.55, 0.65) * off(d), h.tick(A, D, 1, { arrow: 1, s: 13 }) + h.tick(b, c, 1, { arrow: 1, s: 13 }) + h.tick(b, A, 2, { arrow: 1, s: 13 }) + h.tick(c, D, 2, { arrow: 1, s: 13 }));
        // 鄰角：110 度沿著 AB 推下去，跟 70 度拼成一直線
        const n = v.nb, w = 180 - D0, on5 = on(n, 0.02, 0.06) * off(v.two);
        if (on5 > 0) {
          const A2 = h.mix(A, b, E(n, 0.36, 0.7));
          g += h.g(on5, grow(b, go(b, w, 72), E(n, 0.26, 0.36), { w: 5, dash: '10 8' }) + W(A, D, b, C.blue) + W(b, c, A, C.pri) + (n > 0.34 ? W(A2, go(A2, 0, 9), go(A2, w, 9), C.blue) : '') + h.poly(all, { c: C.ink, w: 6 }));
          g += h.g(on5, say(A[0] + 84, A[1] + 66, on(n, 0.06, 0.16), w + '°', 40, C.blue) + say(b[0] + 118, b[1] - 24, on(n, 0.16, 0.26), D0 + '°', 40, C.pri) + say(b[0] + 72, b[1] + 64, on(n, 0.7, 0.8), w + '°', 40, C.blue));
        }
        // 兩條對角線：前半段繞交點轉半圈，剛好蓋住後半段
        const z = v.two, dia = (p, q, cc, k0, k1, e) => grow(p, q, E(z, k0, k0 + 0.12), { c: cc, w: 6 }) + (z > k1 ? h.seg(O, h.rot(p, O, -180 * E(z, k1, k1 + 0.22)), { c: cc, w: 14, op: off(v.sk) }) : '') + h.g(on(z, k1 + 0.22, k1 + 0.26), h.tick(p, O, e, { s: 14 }) + h.tick(O, q, e, { s: 14 }));
        if (z > 0) g += dia(A, c, C.pur, 0.02, 0.34, 1) + dia(b, D, C.ok, 0.14, 0.62, 2) + h.circ(O[0], O[1], 9, { op: on(z, 0.26, 0.3) }) + say(O[0], O[1] - 22, on(z, 0.26, 0.34), 'O', 38, '', off(v.sk));
        [[A, 'A', -26, -8], [b, 'B', -30, 10], [c, 'C', 30, 14], [D, 'D', 28, -2]].forEach(([p, m, dx, dy], j) => { g += say(p[0] + dx, p[1] + dy, on(i, 0.6 + j * 0.05, 0.7 + j * 0.05), m, 38); });
        // 兩條對角線搬下來放平比：長度就是圖上的長度
        const k = v.sk, lay = (y, m, p, q, cc, a) => { const e = E(k, a, a + 0.22), l = h.dist(p, q); return k > a ? h.seg(h.mix(p, [100, y], e), h.mix(q, [100 + l, y], e), { c: cc, w: 14 }) + say(54, y + 13, on(k, a + 0.2, a + 0.28), m, 36, cc) : ''; };
        g += lay(312, '~{AC}', A, c, C.pur, 0.4) + lay(357, '~{BD}', b, D, C.ok, 0.58) + say(478, 332, on(k, 0.86, 0.97), '不一樣長', 42, C.no);
        // 下面的字
        g += t(on(i, 0.8, 0.95), d, '只知道：對邊平行', 44) + t(on(d, 0.8, 0.95), v.asa, '兩個三角形', 46);
        g += h.g(off(r), say(150, 356, on(v.asa, 0.14, 0.22), '角', 48, C.pri) + say(222, 356, on(v.asa, 0.5, 0.58), '邊', 48, C.pur) + say(294, 356, on(v.asa, 0.36, 0.44), '角', 48, C.blue) + say(446, 356, on(v.asa, 0.78, 0.9), '→ 全等', 48));
        g += t(on(r, 0.8, 0.92), n, '對邊一樣長，對角一樣大', 42) + t(on(n, 0.82, 0.94), z, `${D0}°＋${w}°＝${D0 + w}°`, 42, '', 446) + [['~{AO}', 142, C.pur], ['＝', 200], ['~{CO}', 258, C.pur], ['~{BO}', 382, C.ok], ['＝', 440], ['~{DO}', 498, C.ok]].map(([m, x, cc]) => t(on(z, 0.88, 0.98), k, m, 42, cc, x)).join('');
        s += h.g(swap(v.st), g);
      } else if (v.tr < 0.03) {
        // 兩根棒子：短的放到長的上面，中點釘住，張開，再把四個端點連起來
        const k = v.st, m = E(k, 0.36, 0.6), P1 = [PIN[0], PIN[1] - 90 * (1 - E(k, 0.14, 0.26))], a = go(PIN, -20 * m, STICK[0]), a2 = go(PIN, 180 - 20 * m, STICK[0]), b = go(P1, 38 * m, STICK[1]), b2 = go(P1, 180 + 38 * m, STICK[1]);
        const rod = (p, q, c, o) => h.seg(p, q, { w: 26 }) + h.seg(p, q, { c, w: 18 }) + o, Q = [a, b, a2, b2];
        let g = h.poly(Q, { fill: C.paper, op: on(k, 0.8, 0.86) });
        Q.forEach((p, i) => { g += grow(p, Q[(i + 1) % 4], E(k, 0.64 + i * 0.045, 0.685 + i * 0.045), { w: 6 }); });
        g += rod(a, a2, C.pur, h.tick(PIN, a, 2, { s: 17 }) + h.tick(PIN, a2, 2, { s: 17 })) + rod(b, b2, C.ok, h.tick(P1, b, 1, { s: 17 }) + h.tick(P1, b2, 1, { s: 17 }));
        g += h.pop(PIN[0], PIN[1], on(k, 0.27, 0.34), h.circ(0, 0, 15, { fill: C.paper, c: C.ink, w: 5 }) + h.circ(0, 0, 4)) + say(320, 360, on(k, 0.86, 0.97), '互相平分 → 平行四邊形', 44, C.ok);
        s += h.g(swap(v.tr), g);
      } else {
        // 一條線平平推上去，兩端連起來；最後一步同一張圖，把右邊往內擺
        const k = v.tr, e = v.bad, m = E(k, 0.03, 0.4), A = h.mix(R.B, R.A, m), a0 = Math.atan2(R.D[1] - R.C[1], R.D[0] - R.C[0]) / RAD, sw = E(e, 0.08, 0.6);
        const D = e > 0 ? go(R.C, a0 + (-180 - 2 * a0) * sw, h.dist(R.C, R.D)) : h.mix(R.C, R.D, m), e1 = E(k, 0.46, 0.58), e2 = E(k, 0.6, 0.72);
        let g = h.poly([A, R.B, R.C, D], { fill: e > 0.05 ? C.noL : C.paper, op: on(k, 0.74, 0.8) });
        g += h.g(on(e, 0.02, 0.08), h.line(-900, R.A[1], 1540, R.A[1], { c: C.mute, w: 4, dash: '10 8' }) + h.seg(R.C, R.D, { c: C.mute, w: 4, dash: '10 8' }));
        g += grow(R.B, A, e1, { w: 7 }) + grow(R.C, D, e2, { w: 7, c: e > 0 ? C.no : C.ink }) + h.seg(R.B, R.C, { c: C.blue, w: 11 }) + h.seg(A, D, { c: C.blue, w: 11 });
        g += h.g(1 - on(e, 0, 0.05), h.tick(R.B, R.C, 1, { arrow: 1, at: 0.72, s: 14 }) + h.tick(A, D, 1, { arrow: 1, at: 0.72, s: 14 }) + h.tick(R.B, R.C, 2, { at: 0.4, s: 15 }) + h.tick(A, D, 2, { at: 0.4, s: 15 }));
        g += h.g(on(e, 0.6, 0.66), h.tick(R.B, R.C, 1, { arrow: 1, s: 14 }) + h.tick(A, D, 1, { arrow: 1, s: 14 }) + h.tick(R.A, R.B, 1, { s: 15 }) + h.tick(R.C, D, 1, { s: 15 }));
        [[A, 'A', -8, -16, 0.38], [R.B, 'B', -32, 12, 0], [R.C, 'C', 32, 12, 0], [D, 'D', 12, -16, 0.42]].forEach(([p, n, dx, dy, a]) => { g += say(p[0] + dx, p[1] + dy, a ? on(k, a, a + 0.08) : 1, n, 38); });
        g += t(on(k, 0.82, 0.95), e, '平行又一樣長 → 平行四邊形', 42, C.ok) + say(320, 356, on(e, 0.72, 0.86), '變成等腰梯形，不能保證', 44, C.no);
        s += g;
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
