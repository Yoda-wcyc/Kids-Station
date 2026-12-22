/* anim/DL.js — 🎬 DL 外心：到三個頂點一樣遠（九上 3-2）：三個小鎮蓋車站，中垂線上的點到兩端一樣遠 → 三條交在外心 → 直角在斜邊中點、鈍角跑到外面。DL、DM、DN 用同一個三角形 13、14、15；中垂線藍、角平分線紫、中線橘。介面見 math/anim.js 檔頭。 */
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
    id: 'DL', title: '外心：到三個頂點一樣遠', icon: '📍', H: 420,
    key: { tri: TRI, bad: BAD },
    // p：車站走到哪；l1～l3：三條中垂線；eq：理由一行一行出來；ci：畫圓；sh：三角形換形狀；ar：半圈的弧；wr：錯法；sum：最後的比較
    v0: { in: 0, p: 0, l1: 0, l2: 0, l3: 0, eq: 0, ci: 0, sh: 0, ar: 0, wr: 0, sum: 0 },
    steps: [
      { t: '三個小鎮要合蓋一個車站，到三鎮要一樣遠。先隨便放：三條路不一樣長。', v: { in: 1, p: 1 }, ms: 2200 },
      { t: '先看 A、B。車站在 ~{AB} 的中垂線上滑動，不管滑到哪，到 A、B 都一樣遠（八年級學過）。', v: { p: 2, l1: 1 }, ms: 3600, lin: ['p'] },
      { t: '再畫 ~{BC} 的中垂線，兩條交在 O。把車站搬到 O，三條路看起來一樣長了。', v: { p: 3, l2: 1 }, ms: 2800 },
      { t: '理由：OA＝OB，OB＝OC，所以 OA＝OC。O 也在 ~{CA} 的中垂線上，三條一定交在同一點。', v: { eq: 3, l3: 1 }, ms: 3000, lin: ['eq'] },
      { t: '用 OA 當半徑畫圓，三個頂點都在圓上。O 叫做外心，就是外接圓的圓心。', v: { eq: 0, ci: 1 }, ms: 2400 },
      { t: '換成邊長 6、8、10 的直角三角形。三條中垂線跟著動，外心跑到斜邊的中點，半徑是 5。', v: { sh: 1 }, ms: 2800 },
      { t: '理由：∠C 是 90 度，對的弧是 180 度，剛好半圈。所以斜邊就是直徑，圓心在斜邊的中點。', v: { ar: 1 }, ms: 2400 },
      { t: '把 C 壓低，變成鈍角三角形。錯法是把外心還留在裡面：到三個頂點明明不一樣遠！', v: { sh: 2, ar: 0, ci: 0, l1: 0, l2: 0, l3: 0, wr: 1 }, ms: 2400 },
      { t: '照樣畫三條中垂線，交點跑到三角形外面了。這個 O 到三個頂點才一樣遠。', v: { wr: 0, l1: 1, l2: 1, l3: 1, ci: 1 }, ms: 2800 },
      { t: '比一比：銳角三角形的外心在裡面，直角三角形在斜邊的中點，鈍角三角形在外面。', v: { sum: 4 }, ms: 3000, lin: ['sum'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), T = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 26, anchor: 'start' }, o));
      // 從 a0 開始掃 sw（弧度）的弧，分兩半畫，整圈也畫得出來
      const arc = (c, r, a0, sw, o) => { const q = a => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)].map(n => Math.round(n * 10) / 10).join(' '), to = `A${Math.round(r * 10) / 10} ${Math.round(r * 10) / 10} 0 0 ${sw > 0 ? 1 : 0} `; return Math.abs(sw) < 0.02 ? '' : h.path('M' + q(a0) + to + q(a0 + sw / 2) + to + q(a0 + sw), o); };
      let s = '';
      const k1 = c1(v.sh), k2 = c1(v.sh - 1), U = h.lerp(19, 27, k1), OX = 44, OY = h.lerp(272, 182, k1 * k1);
      const tri = TRI[0].map((p, i) => h.mix(h.mix(p, TRI[1][i], k1), TRI[2][i], k2)), at = p => [OX + p[0] * U, OY - p[1] * U];
      const P = tri.map(at), o = at(circ(tri)), R = h.dist(o, P[0]);
      // 車站的路線：亂放 → 跳到 AB 的中垂線上滑 → 滑到 O
      const m = O0[0], leg = v.p <= 1 ? h.mix([2.5, 3], [3.5, 5], c1(v.p)) : v.p <= 1.3 ? h.mix([3.5, 5], [m, 1], (v.p - 1) / 0.3) : v.p <= 2 ? h.mix([m, 1], [m, 7], (v.p - 1.3) / 0.7) : h.mix([m, 7], O0, half(v.p - 2));
      const st = v.sh > 0 ? o : at(leg), W = at(BAD), wr = half(v.wr), real = c1(1 - v.wr * 2);
      let g = h.poly(P, { fill: C.paper, c: C.ink, w: 4 });
      // 三條中垂線（藍）：從邊的外面一點，畫過圓心
      const old = c1(1 - v.wr * 3), ln = k => v.sh > 1 ? half(k) : k;                        // 演錯法時，中垂線和圓整組淡掉
      const bis = (a, b, far, k, n, to = 0) => {
        if (k < 0.01) return '';
        const M = h.mix(a, b, 0.5), L = h.dist(a, b); let u = [(b[1] - a[1]) / L, (a[0] - b[0]) / L];
        if ((far[0] - M[0]) * u[0] + (far[1] - M[1]) * u[1] < 0) u = [-u[0], -u[1]];
        const t = (o[0] - M[0]) * u[0] + (o[1] - M[1]) * u[1], t0 = Math.min(0, t) - 26, t1 = Math.max(0, t, to) + 44, q = x => [M[0] + u[0] * x, M[1] + u[1] * x];
        return h.seg(q(t0), q(t0 + (t1 - t0) * k), { c: C.blue, w: 4 }) + h.right(M, b, q(60), { c: C.blue, s: 12, op: half(k) }) + h.g(half(k), h.tick(a, b, n, { at: 0.25, s: 8 }) + h.tick(a, b, n, { at: 0.75, s: 8 }));
      };
      g += h.g(old, bis(P[0], P[1], P[2], v.sh ? ln(v.l1) : c1(v.l1 * 3), 1, v.sh ? 0 : leg[1] * U) + bis(P[1], P[2], P[0], ln(v.l2), 2) + bis(P[2], P[0], P[1], ln(v.l3), 3));
      // 外接圓、直角三角形的半圈
      g += h.g(old, v.ci > 0.995 ? h.circ(o[0], o[1], R, { fill: 'none', c: C.ok, w: 4 }) : arc(o, R, Math.atan2(P[0][1] - o[1], P[0][0] - o[0]), Math.PI * 2 * v.ci, { c: C.ok, w: 4 }));
      const rt = c1(k1 * 5 - 4) * c1(1 - k2 * 3);              // 真的變成直角才標 90 度和邊長
      if (rt > 0.01) {
        const q = (a, b, t, d, x) => { const e = h.mix(P[a], P[b], t), L = h.dist(P[a], P[b]); return h.text(e[0] - (P[b][1] - P[a][1]) / L * d, e[1] + (P[b][0] - P[a][0]) / L * d + 9, x, { size: 26, op: rt }); };
        g += h.right(P[2], P[0], P[1], { op: rt }) + q(0, 2, 0.37, 22, '6') + q(2, 1, 0.65, 20, '8') + q(0, 1, 0.34, 20, '10');
        if (v.ar > 0.01) g += h.g(rt, arc(o, R, Math.PI, -Math.PI * v.ar, { c: C.pri, w: 9 }) + h.seg(P[0], P[1], { c: C.ok, w: 7, op: half(v.ar) }) + h.text(o[0], o[1] + R - 24, '180°', { size: 26, fill: C.pri, op: half(v.ar) }));
      }
      // 車站到三鎮的路；錯的點用紅色
      const road = (q, c, op) => h.g(op, P.map(p => h.seg(q, p, { c, w: 3.5, dash: '9 7' })).join(''));
      g += road(st, C.ok, real) + road(W, C.no, wr);
      g += h.circ(st[0], st[1], 9, { fill: C.ok, c: C.paper, w: 2, op: real }) + h.text(st[0] + h.lerp(16, 32, k2), st[1] + h.lerp(h.lerp(-32, 36, k1), 6, k2) + 9, 'O', { size: 26, fill: C.ok, halo: 1, op: real * half(v.p - 2) * c1(Math.abs(k1 - 0.5) * 4 - 1) });
      g += h.circ(W[0], W[1], 9, { fill: C.no, c: C.paper, w: 2, op: wr });
      P.forEach((p, i) => { g += h.pt(p, 'ABC'[i], { r: 7, size: 26, dx: (p[0] - o[0]) / R * 25, dy: (p[1] - o[1]) / R * 25 }); });
      // 右邊：三條路排在一起比長短（跟圖上同一個比例）；一樣長的變綠色
      const X = 382, bx = 446, five = rt * half(v.ci);
      const bar = (q, op, bad) => { const D = P.map(p => h.dist(q, p) / U); return h.g(op, D.map((d, i) => { const eq = D.some((e, j) => j !== i && Math.abs(e - d) < 0.06), y = 82 + i * 44; return T(X, y + 20, '到 ' + 'ABC'[i]) + h.rect(bx, y, d * U * 0.72, 22, { fill: bad ? C.noL : eq ? C.okL : C.paper, c: bad ? C.no : eq ? C.ok : C.ink, w: 3, rx: 4 }) + T(bx + d * U * 0.72 + 14, y + 20, '5', { op: bad ? 0 : five }); }).join('')); };
      const eqs = (a, k, y) => a.map((x, i) => T(X, y + i * 44, x[0], { fill: x[1], op: c1(k - i) })).join('');
      g += T(X, 50, '路有多長', { op: real }) + T(X, 50, '✗ 不一樣長', { fill: C.no, op: wr }) + bar(st, real, 0) + bar(W, wr, 1);
      g += eqs([['OA＝OB', C.blue], ['OB＝OC', C.blue], ['所以 OA＝OC', C.ok]], v.eq, 262);
      const nm = half(v.ci) * c1(1 - v.sh * 3) * c1(1 - v.eq * 4), rm = rt * c1(1 - v.ar * 5), out = c1(k2 * 4 - 3) * half(v.ci) * half(v.l1);
      g += T(X, 272, 'O 是外心', { size: 30, fill: C.ok, op: nm }) + T(X, 316, '外接圓的圓心', { op: nm });
      g += T(X, 272, 'O 在斜邊的中點', { size: 28, fill: C.ok, op: rm }) + T(X, 316, '半徑是 5', { op: rm });
      g += eqs([['∠C＝90°', C.ink], ['對的弧＝180°', C.pri], ['斜邊＝直徑', C.ok], ['半徑＝10÷2＝5', C.ink]], (v.ar * 5 - 1) * c1(1 - k2 * 3), 258);
      g += T(X, 272, 'O 在三角形', { size: 28, fill: C.ok, op: out }) + T(X, 314, '的外面', { size: 28, fill: C.ok, op: out });
      s += h.g(c1(v.in * 6) * c1(1 - v.sum), g);
      // 三種三角形：外接圓畫成一樣大
      if (v.sum > 1) [['銳角', '在裡面'], ['直角', '斜邊的中點'], ['鈍角', '在外面']].forEach((w, i) => {
        const c = circ(TRI[i]), r = 88, z = r / Math.hypot(c[0], c[1]), x = 110 + i * 210, y = 190, q = TRI[i].map(p => [x + (p[0] - c[0]) * z, y - (p[1] - c[1]) * z]);
        s += h.g(c1(v.sum - 1 - i), h.text(x, 60, w[0], { size: 30 }) + h.circ(x, y, r, { fill: 'none', c: C.ok, w: 4 }) + h.poly(q, { c: C.ink, w: 4 }) + [0, 1, 2].map(j => h.seg(h.mix(q[j], q[(j + 1) % 3], 0.5), [x, y], { c: C.blue, w: 4 })).join('') + h.circ(x, y, 8, { fill: C.ok }) + h.text(x, y + (i ? 36 : -16), 'O', { size: 26, fill: C.ok }) + h.text(x, 330, w[1], { size: 28, fill: C.ok }));
      });
      return s;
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
