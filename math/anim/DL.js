/* anim/DL.js — 🎬 DL 外心：到三個頂點一樣遠（九上 3-2）：三個小鎮蓋車站，中垂線上的點到兩端一樣遠 → 三條交在外心 → 直角在斜邊中點、鈍角跑到外面。DL、DM、DN 用同一個三角形 13、14、15；中垂線、角平分線是紫色虛線，中線是藍色實線。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  // 三角形的坐標（y 往上）：0 銳角 13、14、15；1 直角 6、8、10；2 把 C 壓低變鈍角
  const TRI = [[[0, 0], [14, 0], [5, 12]], [[0, 0], [10, 0], [3.6, 4.8]], [[0, 0], [10, 0], [4, 3]]];
  const BAD = [4.2, 1.1];                                  // 錯法：硬把外心放在鈍角三角形裡面
  const circ = ([a, b, c]) => {                            // 三個頂點 → 外心
    const s = p => p[0] * p[0] + p[1] * p[1], d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    return [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];
  };
  const O0 = circ(TRI[0]);
  const S = {
    id: 'DL', title: '外心：到三個頂點一樣遠', icon: '📍', H: 384, look: 2,
    key: { tri: TRI, bad: BAD },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間在 draw 裡自己分
    steps: [
      { t: '三個小鎮要合蓋一個車站，到三鎮要一樣遠。先隨便放：三條路不一樣長。', v: { p: 1 }, ms: 3200, lin: ['p'] },
      { t: '先看 A、B。車站在 ~{AB} 的中垂線上滑動，不管滑到哪，到 A、B 都一樣遠（八年級學過）。', v: { p: 2 }, ms: 4400, lin: ['p'] },
      { t: '再畫 ~{BC} 的中垂線，兩條交在 O。把車站搬到 O，三條路看起來一樣長了。', v: { p: 3 }, ms: 3400, lin: ['p'] },
      { t: '理由：OA＝OB，OB＝OC，所以 OA＝OC。O 也在 ~{CA} 的中垂線上，三條一定交在同一點。', v: { p: 4 }, ms: 4600, lin: ['p'] },
      { t: '用 OA 當半徑畫圓，三個頂點都在圓上。O 叫做外心，就是外接圓的圓心。', v: { p: 5 }, ms: 4200, lin: ['p'] },
      { t: '換成邊長 6、8、10 的直角三角形。三條中垂線跟著動，外心跑到斜邊的中點，半徑是 5。', v: { p: 6 }, ms: 4000, lin: ['p'] },
      { t: '理由：∠C 是 90 度，對的弧是 180 度，剛好半圈。所以斜邊就是直徑，圓心在斜邊的中點。', v: { p: 7 }, ms: 4400, lin: ['p'] },
      { t: '把 C 壓低，變成鈍角三角形。錯法是把外心還留在裡面：到三個頂點明明不一樣遠！', v: { p: 8 }, ms: 4600, lin: ['p'] },
      { t: '照樣畫三條中垂線，交點跑到三角形外面了。這個 O 到三個頂點才一樣遠。', v: { p: 9 }, ms: 4600, lin: ['p'] },
      { t: '比一比：銳角三角形的外心在裡面，直角三角形在斜邊的中點，鈍角三角形在外面。', v: { p: 10 }, ms: 4800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - N + 1;   // 第 N 步演到 t（0～1）
      const pop = (x, y, k, s, z, c) => { const m = (a, b) => h.math(a, b + z * 0.36, s, { size: z, fill: c }); return k >= 1 ? m(x, y) : h.pop(x, y, k, m(0, 0)); };   // 彈出來的字，(x, y)＝正中央
      const say = (y, a, s, z, c, x) => pop(x || 524, y, on(t, a, a + 0.1), s, z || 40, c);
      const dot = (p, r, c) => h.circ(p[0], p[1], r, { fill: c, c: C.ink, w: 3 });
      const R0 = 165, G0 = [205, 208], deg = p => Math.atan2(p[1], p[0]), rel = i => { const c = circ(TRI[i]); return TRI[i].map(p => deg([p[0] - c[0], p[1] - c[1]])); };
      // 中垂線：紫色虛線（跟 BN 同一種畫法）＋直角記號，邊的兩半畫一樣多撇（n＝幾撇，-1＝不畫撇，0＝連直角也不畫）。to＝線的另一頭要蓋過的點
      const bis = (a, b, to, k, n, w) => {
        if (k <= 0) return '';
        const M = h.mix(a, b, 0.5), L = h.dist(a, b), u = [(b[1] - a[1]) / L, (a[0] - b[0]) / L], q = x => [M[0] + u[0] * x, M[1] + u[1] * x], s = (to[0] - M[0]) * u[0] + (to[1] - M[1]) * u[1], z = s < 0 ? -1 : 1, x0 = -26 * z, x1 = s + 34 * z;
        return h.seg(q(x0), q(x0 + (x1 - x0) * k), { c: C.pur, w: w || 6, dash: w ? '9 8' : '14 10' }) + (n ? h.g(on(k, 0.4, 0.6), (Math.abs(s) > 30 ? h.right(M, b, q(40 * z), { c: C.pur, s: 20, w: 5 }) : '') + (n > 0 ? h.tick(a, b, n, { at: 0.27, s: 11 }) + h.tick(a, b, n, { at: 0.73, s: 11 }) : '')) : '');
      };
      const arc = (c, r, a0, sw, o) => { const q = a => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)].map(n => Math.round(n * 10) / 10).join(' '), to = `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${sw > 0 ? 1 : 0} `; return Math.abs(sw) < 0.02 ? '' : h.path('M' + q(a0) + to + q(a0 + sw / 2) + to + q(a0 + sw), o); };   // 分兩半畫，整圈也畫得出來

      // ── 最後：三種三角形排在一起，一個一個畫中垂線找外心 ──
      if (N === 10) return h.band(0, C.blueL) + [['銳角', '在裡面'], ['直角', '斜邊中點'], ['鈍角', '在外面']].map((w, i) => {
        const a = i * 0.3, c = circ(TRI[i]), r = 92, z = r / Math.hypot(c[0], c[1]), o = [109 + i * 211, 192], q = TRI[i].map(p => [o[0] + (p[0] - c[0]) * z, o[1] - (p[1] - c[1]) * z]), d = E(t, a, a + 0.16), e = on(t, a + 0.18, a + 0.24);
        return pop(o[0], 40, 1, w[0], 44) + h.poly(q, { fill: C.priL, c: C.ink, w: 5 }) + [0, 1, 2].map(j => bis(q[j], q[(j + 1) % 3], o, d, 0, 5)).join('') + arc(o, r, -Math.PI / 2, Math.PI * 2 * E(t, a + 0.12, a + 0.24), { c: C.blue, w: 5 }) + h.pop(o[0], o[1], e, h.circ(0, 0, 11, { fill: C.ok, c: C.ink, w: 3 })) + pop(o[0], 342, on(t, a + 0.2, a + 0.28), w[1], 42, C.ok);
      }).join('');

      // ── 三角形：前 7 步三個頂點都在同一個圓上走，圓心 O 不用動；第 8 步把 C 往下壓，第 9 步縮小才放得下外面的圓 ──
      const late = N > 7, zoom = N === 9 ? E(t, 0, 0.12) : 0, low = N === 8 ? E(t, 0.02, 0.34) : 1, m = N < 6 ? 0 : N === 6 ? E(t, 0.02, 0.42) : 1;
      const r0 = rel(0), r1 = rel(1), full = r => r.map((a, i) => i === 0 && a < 0 ? a + 2 * Math.PI : a), a0 = full(r0), a1 = full(r1), u = h.lerp(33, 26, zoom), OX = h.lerp(40, 75, zoom), OY = h.lerp(208, 168, zoom), at = p => [OX + p[0] * u, OY - p[1] * u];
      const P = late ? [0, 1, 2].map(i => at(h.mix(TRI[1][i], TRI[2][i], low))) : a0.map((a, i) => { const b = h.lerp(a, a1[i], m); return [G0[0] + R0 * Math.cos(b), G0[1] - R0 * Math.sin(b)]; });
      const O = N === 9 ? at(circ(TRI[2])) : G0, R = h.dist(O, P[0]), U0 = R0 / Math.hypot(O0[0], O0[1]), old = p => [G0[0] + (p[0] - O0[0]) * U0, G0[1] - (p[1] - O0[1]) * U0];   // old：第 1～5 步的坐標 → 圖上的點
      let g = h.poly(P, { fill: C.priL, c: C.ink, w: 5 });

      // 中垂線
      const k1 = N === 2 ? E(t, 0, 0.16) : N === 9 ? E(t, 0.1, 0.2) : 1, k2 = N === 3 ? E(t, 0, 0.22) : N === 9 ? E(t, 0.18, 0.28) : 1, k3 = N === 4 ? E(t, 0.6, 0.8) : N === 9 ? E(t, 0.26, 0.36) : 1;
      const far = N === 2 ? old([7, 7.6]) : N === 3 ? h.mix(old([7, 7.6]), O, E(t, 0.24, 0.5)) : O;
      const mk = n => N < 6 ? n : N === 9 ? -1 : 0;   // 後半圖比較小，記號少畫一點
      if (N > 1 && N !== 8) g += h.g(N === 7 ? 0.55 : 1, bis(P[0], P[1], far, k1, N === 9 ? -1 : 1) + (N > 2 ? bis(P[1], P[2], O, k2, mk(2)) : '') + (N > 3 ? bis(P[2], P[0], O, k3, mk(3)) : ''));

      // 外接圓：第 5 步從 A 開始繞一圈
      const sw = N === 5 ? E(t, 0.04, 0.6) : N === 9 ? E(t, 0.58, 0.84) : 1, from = deg([P[0][0] - O[0], P[0][1] - O[1]]);
      if (N > 4 && N !== 8) g += h.g(N === 7 ? 0.55 : 1, sw < 1 ? arc(O, R, from, Math.PI * 2 * sw, { c: C.blue, w: 6 }) : h.circ(O[0], O[1], R, { fill: 'none', c: C.blue, w: 6 }));

      // 車站走到哪：亂放 → AB 的中垂線上滑 → 兩條線的交點
      const s1 = N === 2 ? h.mix(h.mix([3.5, 5], [7, 1], E(t, 0.14, 0.28)), [7, 7], E(t, 0.34, 0.86)) : [7, 7], st = N === 1 ? old([3.5, 5]) : N === 2 ? old(s1) : N === 3 ? h.mix(old([7, 7]), O, E(t, 0.24, 0.5)) : N === 8 ? at(BAD) : O;
      const D = P.map(p => h.dist(st, p)), same = i => D.some((e, j) => j !== i && Math.abs(e - D[i]) < 0.6), col = i => N === 8 ? C.no : same(i) ? C.ok : C.pri;
      const grow = i => N === 1 ? E(t, 0.12 + i * 0.14, 0.24 + i * 0.14) : N === 8 ? E(t, 0.48 + i * 0.08, 0.56 + i * 0.08) : N === 9 ? E(t, 0.42 + i * 0.05, 0.5 + i * 0.05) : 1;
      const hot = i => N === 4 ? (t < 0.2 ? i < 2 : t < 0.4 ? i > 0 : t < 0.6 ? i !== 1 : true) : true;   // 第 4 步：講到哪兩條，哪兩條變粗
      const thin = N === 7 ? 0 : 1;
      if (thin) P.forEach((p, i) => { const k = grow(i); if (k > 0) g += h.seg(st, h.mix(st, p, k), { c: col(i), w: hot(i) ? 9 : 5, op: hot(i) ? 1 : 0.55 }); });
      if (N === 5 && t < 0.62) g += h.seg(O, [O[0] + R * Math.cos(from + Math.PI * 2 * sw), O[1] + R * Math.sin(from + Math.PI * 2 * sw)], { c: C.blue, w: 6 });   // 半徑帶著筆繞

      // 直角三角形：直角、邊長、半圈
      if (N === 6 || N === 7) {
        const k = N === 6 ? on(t, 0.44, 0.52) : 1, side = (x, y, s, a) => N === 6 ? pop(x, y, on(t, a, a + 0.08), s, 36) : '';
        g += h.g(k, h.right(P[2], P[0], P[1], { s: 24, w: N === 7 ? 7 : 5, c: N === 7 ? C.pri : C.ink })) + side(107, 163, '6', 0.48) + side(278, 162, '8', 0.52) + side(205, 270, '10', 0.56) + (N === 6 ? h.g(on(t, 0.54, 0.6), h.path(`M${P[0][0].toFixed(1)} 228V246H${P[1][0].toFixed(1)}V228`, { c: C.ink, w: 4 })) : '');
        if (N === 7) g += arc(O, R, Math.PI, -Math.PI * E(t, 0.16, 0.46), { c: C.pri, w: 13 }) + h.seg(P[0], h.mix(P[0], P[1], E(t, 0.54, 0.72)), { c: C.ok, w: 11, op: t > 0.54 ? 1 : 0 }) + pop(205, 326, on(t, 0.44, 0.54), '180°', 44, C.pri);
      }

      // 三個小鎮（房子裡寫名字）；第 6 步起只剩名字
      const hs = N < 6 ? 1 : 0;
      P.forEach((p, i) => {
        const w = N === 9 ? [[-27, 0], [27, 0], [0, -26]][i] : late || N > 5 ? [[-23, 0], [24, 0], [0, -26]][i] : [[-30, 16], [30, 16], [-44, -8]][i], q = [p[0] + w[0], p[1] + w[1]], k = N === 1 ? on(t, -0.06 + i * 0.03, 0.02 + i * 0.03) : 1;
        g += h.pop(q[0], q[1], k, hs ? h.poly([[-21, 24], [-21, -6], [0, -24], [21, -6], [21, 24]], { fill: C.paper, c: C.ink, w: 4 }) + h.text(0, 19, 'ABC'[i], { size: 32 }) : h.text(0, 13, 'ABC'[i], { size: 36 })) + dot(p, 8, C.ink);
      });
      // 車站；搬到交點以後改叫 O
      const toO = N === 3 ? on(t, 0.6, 0.68) : N < 3 ? 0 : 1;
      if (N === 8) g += h.pop(st[0], st[1], on(t, 0.42, 0.5), h.circ(0, 0, 11, { fill: C.no, c: C.ink, w: 3 }));
      else if (toO < 1) g += h.pop(st[0], st[1], N === 1 ? on(t, 0.04, 0.12) : 1, h.circ(0, 0, 24, { fill: C.ok, c: C.ink, w: 4 }) + h.text(0, 11.5, '站', { size: 32, fill: h.T.on }));
      else g += h.pop(O[0], O[1], N === 9 ? on(t, 0.36, 0.44) : 1, h.circ(0, 0, 11, { fill: C.ok, c: C.ink, w: 3 }));
      if (toO > 0 && N !== 8) { const d = N === 9 ? [34, 14] : N > 5 ? [h.lerp(34, 40, m), h.lerp(4, -17, m)] : [34, 4]; g += h.pop(O[0] + d[0], O[1] + d[1], N === 3 ? toO : N === 9 ? on(t, 0.4, 0.48) : 1, h.text(0, 13, 'O', { size: 36, fill: C.ok, halo: 1 })); }

      // 右邊：三條路排在一起比長短（跟圖上同一個比例）
      const bar = y => P.map((p, i) => { const k = grow(i), w = D[i] * 0.66 * k; return h.text(436, y + i * 46 + 25, 'ABC'[i], { size: 34, op: k > 0 ? 1 : 0 }) + h.rect(460, y + i * 46, w, 28, { fill: col(i), c: C.ink, w: 3, rx: 5 }); }).join('');
      if (N < 4) g += bar(26);
      if (N === 1) g += say(212, 0.62, '不一樣長', 44, C.no);
      if (N === 2) g += say(212, 0.3, '到 A、B', 40) + say(264, 0.36, '一直一樣遠', 40, C.ok);
      if (N === 3) g += say(212, 0.56, '看起來', 40) + say(264, 0.6, '一樣長了', 44, C.ok);
      if (N === 4) g += say(50, 0.02, 'OA＝OB', 44, C.ok) + say(108, 0.22, 'OB＝OC', 44, C.ok) + say(180, 0.44, '所以 OA＝OC', 36, C.ok) + say(262, 0.8, '三條交在', 40, C.pur, 530) + say(314, 0.84, '同一點', 40, C.pur, 530);
      if (N === 5) g += say(50, 0.06, 'OA 當半徑', 38, C.blue) + say(130, 0.64, 'O 是外心', 48, C.ok) + say(196, 0.76, '外接圓的圓心', 34, C.blue);
      if (N === 6) g += say(60, 0.04, '直角三角形', 40) + say(140, 0.64, 'O 在斜邊', 40, C.ok) + say(190, 0.68, '的中點', 40, C.ok) + say(290, 0.82, '半徑 5', 48, C.blue);
      if (N === 7) g += say(60, 0.02, '∠C＝90°', 44, C.pri) + say(136, 0.42, '弧＝180°', 44, C.pri) + say(236, 0.68, '斜邊＝直徑', 40, C.ok) + say(300, 0.8, '半徑 5', 46, C.blue);
      if (N === 8) g += say(262, 0.02, 'C 往下壓', 40, C.ink, 205) + bar(60) + say(24, 0.42, '外心在裡面 ✗', 34, C.no) + say(230, 0.76, '不一樣遠', 44, C.no);
      if (N === 9) g += bar(60) + say(24, 0.4, '跑到外面了', 40, C.ok) + say(230, 0.86, '一樣遠', 48, C.ok);
      return h.band(0, C.blueL) + g;
    },
    prac: [
      { q: '直角三角形的三邊是 5、12、13，外接圓的半徑是多少？', calc: { f: 'circumR', s: [5, 12, 13] }, opts: ['13', '6.5', '2'], ans: 1,
        why: '直角三角形的外心在斜邊的中點，半徑是斜邊的一半：13÷2＝6.5。13 是直徑，忘了除以 2；2 是裡面那個內切圓的半徑。' },
      { q: '銳角三角形 ABC，∠A＝65 度，O 是外心。∠BOC 是幾度？', calc: { f: 'central', a: 65 }, opts: ['65 度', '115 度', '130 度'], ans: 2,
        why: 'O 是外接圓的圓心，∠BOC 是圓心角，∠A 是對同一段弧的圓周角，所以 65×2＝130 度。65 度是以為兩個角一樣大；115 度是 180−65，但這兩個角加起來不是 180 度。' },
      { q: '鈍角三角形的外心在哪裡？', calc: { f: 'where', tri: 2 }, opts: ['三角形外面', '三角形裡面', '最長邊的中點上'], ans: 0,
        why: '鈍角三角形的三條中垂線交在三角形外面。在裡面的是銳角三角形；在最長邊中點上的是直角三角形。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DL = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
