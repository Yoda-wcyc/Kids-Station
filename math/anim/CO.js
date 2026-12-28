/* anim/CO.js — 🎬 CO 等差級數（八下 1-1、1-2）：3、7、11……走 9 步到 39 → 10 根柱子像樓梯，另一份繞長方形中心轉半圈疊上去，每根 42 → 42×10÷2＝210；先找末項；公差是負的。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：數字格子先放大看，再拉遠數 9 步；數字掉下來變柱子，橘的那份轉半圈補滿。藍＝原本那份、橘＝另一份、綠＝答案。 */
(function (G) {
  'use strict';
  const seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i), H = 396;
  const M = { s: seq(3, 4, 10), x0: 8, w: 57, base: 344, u: 6 };        // 主角：10 根柱子。w＝一根多寬、u＝1 有多高
  const E = { s: seq(5, 3, 8), x0: 40, w: 62, base: 344, u: 7 };        // 第 9 步：8 項，先找末項
  const F = { s: seq(20, -3, 6), x0: 80, w: 80, base: 330, u: 10 };     // 第 10 步：公差 −3
  const sum2 = g => g.s[0] + g.s[g.s.length - 1];                             // 首項＋末項＝疊好以後每一根多高
  const mid = g => [g.x0 + g.w * g.s.length / 2, g.base - sum2(g) * g.u / 2]; // 疊好的長方形的中心＝轉半圈的中心
  const S = {
    id: 'CO', title: '等差級數：倒過來再拼', icon: '🪵', H: H, look: 2,
    key: { M, E, F, mid },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '3、7、11、15……每次都多 4，這叫等差數列，裡面每個數叫一項。每次多的 4，叫公差。', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '第 1 項到第 10 項，中間走幾步？數箭頭：9 步。', v: { p: 2 }, ms: 4200, lin: ['p'] },
      { t: '第 10 項＝3＋4×9＝39。錯法：乘 10 會變成 43，多走一步，跑到第 11 項去了。', v: { p: 3 }, ms: 4600, lin: ['p'] },
      { t: '把等差數列一項一項加起來，叫等差級數。10 項變成 10 根柱子：首項 3 最矮，末項 39 最高，一共多少？', v: { p: 4 }, ms: 3200, lin: ['p'] },
      { t: '再拿一份一模一樣的，轉半圈，倒著疊上來。', v: { p: 5 }, ms: 4900, lin: ['p'] },
      { t: '第 1 根 3＋39＝42，第 2 根 7＋35＝42，每根都一樣高！變成長方形。', v: { p: 6 }, ms: 4800, lin: ['p'] },
      { t: '長方形是 42×10＝420，裡面有兩份，所以一份是 420÷2＝210。', v: { p: 7 }, ms: 4400, lin: ['p'] },
      { t: '錯法：寫 420，忘了那是兩份。總和＝(首項＋末項)×項數÷2。', v: { p: 8 }, ms: 3600, lin: ['p'] },
      { t: '沒給末項要先找：首項 5、公差 3、一共 8 項，末項是 5＋3×7＝26。總和 (5＋26)×8÷2＝124。', v: { p: 9 }, ms: 5000, lin: ['p'] },
      { t: '公差也可以是負的：20、17、14……第 6 項是 20＋(−3)×5＝5。', v: { p: 10 }, ms: 4800, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, on = (a, b) => c1((p - a) / (b - a)), ease = x => x * x * (3 - 2 * x), EZ = (a, b) => ease(on(a, b)), during = (a, b, d) => Math.min(on(a, a + (d || 0.05)), 1 - on(b, b + 0.02));
      const pop = (x, y, k, s, size, fill) => h.pop(x, y - size * 0.36, k, h.text(0, size * 0.36, s, { size, fill }));   // y＝字的底線
      const eq = (x, y, k, size, ps) => { let x0 = -ps.reduce((n, q) => n + h.mathW(q[0], size) + 5, -5) / 2; return h.pop(x, y - size * 0.36, k, ps.map(q => { const g = h.math(x0, size * 0.36, q[0], { size, fill: q[1], anchor: 'start' }); x0 += h.mathW(q[0], size) + 5; return g; }).join('')); };   // 一行算式，每一塊自己的顏色
      const cx = (g, i) => g.x0 + g.w * (i + 0.5), n = M.s.length, HX = 293;
      // 樓梯和它的另一份（k 0→1 演完）：一起縮小、兩份左右分開站 → 左邊那份原地轉半圈 → 平推過去嵌進去 → 一起放大回來
      const duo = (g, k) => { const sq = (a, b) => ease(c1((k - a) / (b - a))), m = sq(0, 0.1) - sq(0.86, 1), [x, y] = mid(g), bx = h.lerp(x, 480, m); return { z: 1 - m / 2, c: [bx, y], o: [bx - 320 * m * (1 - sq(0.68, 0.84)), y], a: 180 * sq(0.2, 0.7), pop: h.back(c1((k - 0.1) / 0.08)) }; };
      const box = (g, i, k) => { const x = g.x0 + g.w * i, y = g.base - g.s[i] * g.u * k; return [[x, y], [x + g.w, y], [x + g.w, g.base], [x, g.base]]; };
      const stairs = (g, k, d, copy, o) => { const m = mid(g), c = copy ? d.o : d.c, z = d.z * (copy ? d.pop : 1); return z <= 0 ? '' : g.s.map((_, i) => k(i) > 0 ? h.poly(box(g, i, k(i)).map(q => { const r = h.rot(q, m, copy ? d.a : 0); return [c[0] + (r[0] - m[0]) * z, c[1] + (r[1] - m[1]) * z]; }), Object.assign({ w: 3 }, o)) : '').join(''); };
      const tall = (g, k) => { const x = g.x0 + g.w * g.s.length + 10, y = g.base - sum2(g) * g.u; return h.path(`M${x - 6} ${y}H${x}V${g.base}H${x - 6}`, { c: C.ok, w: 4, op: k }) + pop(x + 26, (y + g.base) / 2 + 12, k, String(sum2(g)), 34, C.ok); };
      const blu = { fill: C.blueL, c: C.blue }, org = { fill: C.priL, c: C.pri };
      const d5 = duo(M, on(4.02, 4.9)), d9 = duo(E, on(8.36, 8.88)), gy = (g, d) => mid(g)[1] + (g.base - mid(g)[1]) * d.z;   // 地面跟著圖一起縮放
      let s = h.band(p < 4 ? h.lerp(276, M.base, EZ(3, 3.12)) : p < 8 ? gy(M, d5) : p < 9 ? gy(E, d9) : h.lerp(E.base, F.base, on(9, 9.05)), C.okL);

      // ①②③ 數字格子：先放大看 4 個，再拉遠看 10 個
      if (p <= 3.3) {
        const L = h.axis(cx(M, 0), cx(M, n), 164, 0, n), X = L.x, f = EZ(1.02, 1.12), Z = h.lerp(1.9, 1, f), go = 1 - on(3, 3.05);
        const at = i => i < 4 ? (i ? 0.06 + 0.24 * (i - 1) : -1) : 1.14 + 0.08 * (i - 1), fly = EZ(3.03, 3.3), val = i => i < 4 ? on(at(i) + 0.14, at(i) + 0.2) : on(2.02 + 0.03 * (i - 4), 2.07 + 0.03 * (i - 4));
        let g = M.s.map((a, i) => { const k = i ? (i < 4 ? val(i) : on(at(i) + 0.06, at(i) + 0.1)) : 1, last = i === n - 1 && p > 2.2; return h.g(go, h.pop(X(i), 190, k, h.rect(-25, -25, 50, 50, { fill: last ? C.okL : C.paper, c: last ? C.ok : C.blue, w: 4, rx: 8 }))) + pop(X(i), h.lerp(202, 382, fly), i ? val(i) : 1, String(a), 32, C.blue); }).join('');
        g += h.g(go, M.s.slice(1).map((_, i) => { const a = at(i + 1), k = on(a, a + (i < 3 ? 0.14 : 0.06)); return L.hop(i, i + k, '', { ht: 26, c: C.pri }) + pop(X(i + 0.5), 114, i < 3 ? during(a + 0.12, 1) : 0, '＋4', 32, C.pri) + pop(X(i + 0.5), 114, on(1.14 + 0.08 * i, 1.19 + 0.08 * i), String(i + 1), 34, C.pri); }).join('') + pop(X(4), 198, during(0.78, 1), '……', 32));
        s += h.g(1, g, `translate(${(h.lerp(320 - 1.9 * X(2), 0, f)).toFixed(1)} ${(h.lerp(164 - 1.9 * 160, 0, f)).toFixed(1)}) scale(${Z.toFixed(3)})`);
        s += pop(320, 346, during(0.84, 1, 0.08), '公差 4', 56, C.pri) + pop(62, 256, during(1.12, 3), '第 1 項', 32) + pop(X(9) - 10, 256, during(1.88, 2.66), '第 10 項', 32) + pop(320, 346, during(1.9, 2, 0.08), '走 9 步', 56, C.pri);
        s += eq(320, 324, during(2.26, 3), 42, [['第 10 項＝', C.ink], ['3', C.blue], ['＋4×9', C.pri], ['＝39', C.ok]]);
        s += h.g(go, L.hop(n - 1, n - 1 + on(2.52, 2.62), '', { ht: 26, c: C.no }) + pop(X(n - 0.5), 114, on(2.6, 2.65), '10', 34, C.no) + h.pop(X(n), 190, on(2.62, 2.68), h.rect(-25, -25, 50, 50, { fill: C.noL, c: C.no, w: 4, rx: 8, dash: '7 6' })) + pop(X(n), 202, on(2.66, 2.72), '43', 32, C.no)) + h.arrow([X(n), 238], [X(n), 219], { c: C.no, w: 5, s: 12, op: during(2.7, 3) }) + pop(580, 266, during(2.7, 3), '第 11 項', 32, C.no) + pop(320, 380, during(2.8, 3), '✗ 第 10 項＝3＋4×10', 40, C.no);
      }

      // ④～⑧ 10 根柱子、另一份轉半圈
      if (p > 3.18 && p <= 8) {
        const half = on(6.42, 6.5), red = p > 7.02, gone = on(7.62, 7.8), num = (y, i, a, k, c) => pop(cx(M, i), y, k, String(a), 32, c);
        let g = h.g(p > 7.6 ? 1 : 0, h.rect(M.x0, M.base - 42 * M.u, M.w * n, 42 * M.u, { c: C.no, w: 3, dash: '9 8' }));
        g += stairs(M, i => on(3.18 + 0.05 * i, 3.34 + 0.05 * i), d5, 0, half > 0.5 ? { fill: C.blue, c: C.ink } : blu);
        g += stairs(M, () => 1, p > 4 ? d5 : { z: 0, pop: 0 }, 1, Object.assign({}, red ? { fill: C.noL, c: C.no } : org, { op: 1 - gone }));
        if (p > 3.3) g += M.s.map((a, i) => num(382, i, a, Math.max(1 - on(4, 4.02), on(4.9, 4.94)) * (1 - on(6, 6.02)), C.blue)).join('');
        g += pop(64, 288, during(3.4, 4), '首項 3', 36, C.blue) + pop(520, 96, during(3.82, 4), '末項 39', 36, C.blue) + eq(226, 50, during(3.9, 4), 42, [['3＋7＋……＋39', C.blue], ['＝？', C.ink]]) + pop(HX, 60, during(4.92, 5), '剛好補滿', 46, C.pri);
        // 每一根都是 42：前兩根慢慢看，後面一根一根掃過去
        const w = i => i < 2 ? 5.04 + 0.26 * i : 5.56 + 0.043 * (i - 2), k = M.s.reduce((m, _, i) => p >= w(i) ? i : m, 0);
        g += M.s.map((_, i) => num(84, i, M.s[n - 1 - i], during(w(i), 6, 0.04), C.pri)).join('');
        if (p > 5.04 && p < 5.93) g += h.rect(M.x0 + M.w * k, M.base - 42 * M.u, M.w, 42 * M.u, { c: C.ok, w: 8 });
        g += [0, 1].map(i => eq(HX, 44, during(w(i), i ? 5.88 : 5.28), 44, [[String(M.s[i]), C.blue], ['＋', C.ink], [String(M.s[n - 1 - i]), C.pri], ['＝42', C.ok]])).join('') + pop(HX, 44, during(5.91, 6), '每根都是 42', 42, C.ok) + tall(M, on(5.93, 5.98) * (1 - on(7.6, 7.65)));
        // 兩份 → 一份
        const tag = (x, y, q, k, c) => h.pop(x, y, k, h.rect(-62, -25, 124, 50, { fill: C.paper, c, w: 4, rx: 12 }) + h.text(0, 12, q, { size: 34, fill: c }));
        g += h.path(`M${M.x0 + 2} 350V360H${M.x0 + M.w * n - 2}V350`, { c: C.ok, w: 4, op: during(6.04, 8) }) + pop(HX, 393, during(6.04, 8), '10 根', 34, C.ok) + pop(HX, 36, during(6.1, 7), '兩份：42×10＝420', 40, C.ok);
        g += tag(150, 170, '第 2 份', during(6.3, 7.6), red ? C.no : C.pri) + tag(450, 290, '第 1 份', during(6.24, 8), C.blue) + pop(HX, 79, during(6.58, 7), '一份：420÷2＝210', 40, C.blue);
        g += pop(HX, 36, during(7.06, 8), '✗ 總和＝420', 40, C.no) + pop(HX, 78, during(7.7, 8, 0.08), '總和＝(首項＋末項)×項數÷2', 36, C.ok);
        s += g;
      }

      // ⑨ 沒給末項：先走 7 步找到 26，再拼
      if (p > 8 && p <= 9) {
        const K = i => i ? on(8.06 + 0.032 * i, 8.09 + 0.032 * i) : on(7.97, 8.03), nk = i => K(i) * Math.max(1 - on(8.36, 8.38), on(8.88, 8.91));
        s += stairs(E, K, d9, 0, blu) + stairs(E, () => 1, d9, 1, org) + E.s.map((a, i) => pop(cx(E, i), 382, nk(i), String(a), 34, C.blue)).join('')
          + E.s.slice(1).map((_, i) => pop(E.x0 + E.w * (i + 1), E.base - E.s[i + 1] * E.u - 12, Math.min(K(i + 1), 1 - on(8.36, 8.38)), '＋3', 34, C.pri)).join('')
          + pop(300, 50, during(7.98, 8.1), '首項 5，公差 3', 42) + pop(HX - 40, 50, during(8.12, 8.3), '走 7 步', 42, C.pri) + eq(300, 42, on(8.32, 8.36), 44, [['末項＝', C.ink], ['5', C.blue], ['＋3×7', C.pri], ['＝26', C.blue]])
          + eq(300, 98, on(8.9, 8.94), 44, [['(5＋26)×8÷2', C.ink], ['＝124', C.ok]]) + tall(E, on(8.88, 8.91));
      }

      // ⑩ 公差是負的：每一根從上一根的高度往下砍 3
      if (p > 9) {
        const K = i => i ? on(9.12 + 0.12 * i, 9.2 + 0.12 * i) : 1, y = a => F.base - a * F.u, w = 62;
        s += F.s.map((a, i) => { const b = i ? F.s[i - 1] : a, k = K(i), now = h.lerp(b, a, k), x0 = cx(F, i) - w / 2;
          return i && p < 9.09 + 0.12 * i ? '' : (i ? h.rect(x0, y(b), w, (b - now) * F.u, { c: C.pri, dash: '7 6', w: 3 }) + pop(cx(F, i), y(b) - 9, on(9.18 + 0.12 * i, 9.22 + 0.12 * i), '−3', 32, C.pri) : '') + h.rect(x0, y(now), w, now * F.u, { fill: C.blueL, c: C.blue, w: 4 }) + pop(cx(F, i), 374, i ? on(9.18 + 0.12 * i, 9.22 + 0.12 * i) : 1, String(a), 38, C.blue); }).join('');
        s += h.line(50, F.base, 590, F.base, { w: 4 }) + pop(320, 40, during(8.98, 9.8), '公差 −3', 42, C.pri) + pop(320, 40, on(9.82, 9.87), '走 5 步，每步 −3', 42, C.pri) + eq(320, 86, on(9.88, 9.95), 44, [['20', C.blue], ['＋(−3)×5', C.pri], ['＝5', C.blue]]);
      }
      return s;
    },
    prac: [
      { q: '等差數列首項 5、公差 3，第 12 項是多少？', calc: { f: 'arith', a: 5, d: 3, n: 12 }, opts: ['41', '33', '38', '60'], ans: 2,
        why: '第 1 項到第 12 項只走 11 步：5＋3×11＝38。41 是乘了 12，多走一步；33 是 3×11，忘了加首項 5；60 是把首項直接乘項數，5×12。' },
      { q: '2＋5＋8＋……＋32＝？', calc: { f: 'series', a: 2, d: 3, last: 32 }, opts: ['374', '187', '170', '34'], ans: 1,
        why: '從 2 到 32 差 30，30÷3＝10 步，所以有 11 項。(2＋32)×11÷2＝187。374 是忘了÷2；170 是把 10 步當成 10 項，少算一項；34 是 2＋32，只加了一根柱子。' },
      { q: '等差數列首項 35、公差 −4，第 6 項是多少？', calc: { f: 'arith', a: 35, d: -4, n: 6 }, fields: [{ t: 'num', neg: 1 }], ans: [15],
        why: '走 5 步，每步少 4：35＋(−4)×5＝15。寫 11 是乘了 6，多走一步；寫 55 是把公差當成 4，負號不見了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CO = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
