/* anim/CO.js — 🎬 CO 等差級數（八下 1-1、1-2）：3、7、11……走 9 步到 39 → 10 根柱子像樓梯，另一份繞長方形中心轉半圈疊上去，每根 42 → 42×10÷2＝210；先找末項；公差是負的。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const seq = (a, d, n) => Array.from({ length: n }, (_, i) => a + d * i), H = 404;
  const M = { s: seq(3, 4, 10), x0: 8, w: 57, base: 344, u: 6 };        // 主角：10 根柱子。w＝一根多寬、u＝1 有多高
  const E = { s: seq(5, 3, 8), x0: 40, w: 62, base: 344, u: 7 };        // 第 9 步：8 項，先找末項
  const F = { s: seq(20, -3, 6), x0: 80, w: 80, base: 330, u: 10 };     // 第 10 步：公差 −3
  const sum2 = g => g.s[0] + g.s[g.s.length - 1];                             // 首項＋末項＝疊好以後每一根多高
  const mid = g => [g.x0 + g.w * g.s.length / 2, g.base - sum2(g) * g.u / 2]; // 疊好的長方形的中心＝轉半圈的中心
  const S = {
    id: 'CO', title: '等差級數：倒過來再拼', icon: '🪵', H,
    key: { M, E, F, mid },
    v0: { sc: 1, n: 0, cnt: 0, val: 0, col: 0, cp: 0, sum: 0, mul: 0, two: 0, s9: 0, s10: 0 },
    steps: [
      { t: '3、7、11、15……每次都多 4，這叫等差數列，裡面每個數叫一項。每次多的 4，叫公差。', v: { n: 4 }, ms: 2400, lin: ['n'] },
      { t: '第 1 項到第 10 項，中間走幾步？數箭頭：9 步。', v: { n: 10, cnt: 1 }, ms: 3400, lin: ['n', 'cnt'] },
      { t: '第 10 項＝3＋4×9＝39。錯法：乘 10 會變成 43，多走一步，跑到第 11 項去了。', v: { val: 1 }, ms: 3200 },
      { t: '把等差數列一項一項加起來，叫等差級數。10 項變成 10 根柱子：首項 3 最矮，末項 39 最高，一共多少？', v: { col: 1 }, ms: 2600 },
      { t: '再拿一份一模一樣的，轉半圈，倒著疊上來。', v: { cp: 1 }, ms: 4200 },
      { t: '第 1 根 3＋39＝42，第 2 根 7＋35＝42，每根都一樣高！變成長方形。', v: { sum: 1 }, ms: 4200, lin: ['sum'] },
      { t: '長方形是 42×10＝420，裡面有兩份，所以一份是 420÷2＝210。', v: { mul: 1 }, ms: 2600 },
      { t: '錯法：寫 420，忘了那是兩份。總和＝(首項＋末項)×項數÷2。', v: { two: 1 }, ms: 1800 },
      { t: '沒給末項要先找：首項 5、公差 3、一共 8 項，末項是 5＋3×7＝26。總和 (5＋26)×8÷2＝124。', v: { sc: 2, s9: 1 }, ms: 6000, lin: ['sc', 's9'] },
      { t: '公差也可以是負的：20、17、14……第 6 項是 20＋(−3)×5＝5。', v: { sc: 3, s10: 1 }, ms: 4200, lin: ['sc', 's10'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sq = (x, a, b) => c1((x - a) / (b - a)), off = x => c1(1 - x * 3), late = x => c1(x * 6 - 5), ease = x => x * x * (3 - 2 * x);
      const T = (x, y, s, op, o) => h.math(x, y, s, Object.assign({ size: 28, op: op == null ? 1 : op }, o));
      const sc = Math.floor(v.sc) + c1(v.sc % 1 * 4), on = n => c1(1 - Math.abs(sc - n) * 2.2), cx = (g, i) => g.x0 + g.w * (i + 0.5);   // 換場只用這一步的前四分之一
      // 樓梯和它的另一份：t＝轉了多少（1＝半圈）。轉的時候整張圖一起縮小（z），才不會跑出框，柱子沒有變形
      const zoom = (g, t) => { const si = Math.sin(Math.PI * t), co = Math.abs(Math.cos(Math.PI * t)), W = g.w * g.s.length, Q = sum2(g) * g.u, [x, y] = mid(g); return Math.min(1, 2 * (Math.min(y, H - y) - 5) / (W * si + Q * co), 2 * (Math.min(x, 640 - x) - 4) / (W * co + Q * si)); };
      const box = (g, i, k) => { const x = g.x0 + g.w * i, y = g.base - g.s[i] * g.u * k; return [[x, y], [x + g.w, y], [x + g.w, g.base], [x, g.base]]; };
      const stairs = (g, k, t, z, o) => g.s.map((_, i) => k(i) > 0 ? h.poly(box(g, i, k(i)).map(p => h.mix(mid(g), h.rot(p, mid(g), 180 * t), zoom(g, z))), Object.assign({ w: 2.5 }, o)) : '').join('');
      const nums = (g, y, op, c, rev, k) => h.g(op, g.s.map((_, i) => T(cx(g, i), y, g.s[rev ? g.s.length - 1 - i : i], k(i), { size: 26, fill: c })).join(''));
      const tall = (g, op) => { const x = g.x0 + g.w * g.s.length + 11, y = g.base - sum2(g) * g.u; return h.g(op, h.path(`M${x - 6} ${y}H${x}V${g.base}H${x - 6}`, { c: C.ok, w: 3 }) + T(x + 25, (y + g.base) / 2 + 9, sum2(g), 1, { size: 26, fill: C.ok })); };
      const blu = { fill: C.blueL, c: C.blue };
      let s = '';
      if (on(1) > 0) {
        const n = M.s.length, L = h.axis(cx(M, 0), cx(M, n), 164, 0, n), X = L.x, ch = off(v.col), y = h.lerp(199, 372, sq(v.col, 0.1, 0.5));   // 數字從一排格子往下掉，變成柱子的名字
        const hopK = i => sq(v.n, i + 1, i + 2), rest = 1 - sq(v.cp, 0, 0.08) + sq(v.cp, 0.94, 1), t = ease(sq(v.cp, 0.15, 0.92));
        let g = stairs(M, i => sq(v.col, 0.4 + 0.035 * i, 0.65 + 0.035 * i), 0, t, blu);
        g += stairs(M, () => 1, t, t, { fill: C.priL, c: C.pri, op: sq(v.cp, 0.02, 0.12) * (t < 1 ? 0.85 : 1) * (1 - 0.75 * sq(v.mul, 0.5, 0.8)) });
        g += stairs(M, () => 1, 1, 1, { fill: C.noL, c: C.no, op: sq(v.two, 0.3, 0.8) });
        // 一排數字、箭頭
        g += h.g(ch, M.s.map((_, i) => h.rect(X(i) - 25, 166, 50, 48, { fill: C.paper, c: C.blue, w: 2.5, rx: 8, op: c1(v.n - i) })).join('')
          + M.s.slice(1).map((_, i) => L.hop(i, i + hopK(i), '', { ht: 30, c: C.pri }) + T(X(i + 0.5), 108, '＋4', (hopK(i) >= 1 ? 1 : 0) * c1(1 - v.cnt * 5), { size: 24, fill: C.pri }) + T(X(i + 0.5), 108, i + 1, sq(v.cnt, 0.22 + 0.08 * i, 0.28 + 0.08 * i), { size: 26, fill: C.pri })).join('')
          + T(X(4), 196, '……', c1(v.n - 3) * c1(1 - (v.n - 4) * 5), { size: 26 })
          + h.text(10, 250, '第 1 項', { size: 24, anchor: 'start', op: sq(v.cnt, 0, 0.2) }) + h.text(X(n - 1), 250, '第 10 項', { size: 24, op: sq(v.cnt, 0.9, 1) })
          + T(320, 330, '每次＋4 → 公差是 4', c1(v.n - 3) * c1(1 - v.cnt * 5), { size: 30 }) + T(320, 330, '第 1 項到第 10 項，走 9 步', late(v.cnt) * off(v.val), { size: 30 })
          + T(320, 316, '✓ 3＋4×9＝39', sq(v.val, 0.35, 0.5), { size: 32, fill: C.ok })
          + h.rect(X(n) - 25, 166, 50, 48, { fill: C.noL, c: C.no, w: 2.5, rx: 8, dash: '6 5', op: sq(v.val, 0.75, 0.85) }) + L.hop(n - 1, n - 1 + sq(v.val, 0.55, 0.75), '', { ht: 30, c: C.no }) + T(X(n - 0.5), 108, n, sq(v.val, 0.75, 0.85), { size: 26, fill: C.no }) + T(X(n), 199, 43, sq(v.val, 0.85, 0.95), { size: 26, fill: C.no })
          + T(320, 368, '✗ 3＋4×10＝43，多走一步', late(v.val), { size: 30, fill: C.no }));
        g += nums(M, y, rest * off(v.mul), C.blue, 0, i => i < 4 ? c1(v.n - i) : sq(v.val, (i - 4) / 18, (i - 3) / 18));
        g += T(250, 50, '3＋7＋11＋……＋39＝？', late(v.col) * off(v.cp), { size: 30 }) + T(300, 50, '轉半圈，剛好補滿', late(v.cp) * c1(1 - v.sum * 30), { size: 30, fill: C.pri });
        // 每一根都是 42：綠框一根一根走過去
        const k = Math.min(n - 1, Math.floor(v.sum / 0.94 * n));
        g += nums(M, 82, off(v.mul), C.pri, 1, i => sq(v.sum, i / n * 0.9, i / n * 0.9 + 0.06));
        if (v.sum > 0 && v.sum < 0.94) g += h.rect(M.x0 + M.w * k, M.base - 42 * M.u, M.w, 42 * M.u, { c: C.ok, w: 7 }) + T(300, 40, `第 ${k + 1} 根：${M.s[k]}＋${M.s[n - 1 - k]}＝42`, sq(v.sum, 0.04, 0.07), { size: 30, fill: C.ok });
        g += T(300, 40, '3＋39＝42，7＋35＝42，每根 42', sq(v.sum, 0.95, 1) * off(v.mul), { fill: C.ok }) + tall(M, late(v.sum));
        // 兩份 → 一份
        const m1 = sq(v.mul, 0.34, 0.5), m2 = sq(v.mul, 0.8, 1);
        g += h.g(m1, h.span(M.x0, M.x0 + M.w * n, 356, '10 根', { down: 1, size: 26, c: C.ok })) + T(300, 34, '兩份：42×10＝420', m1 * off(v.two)) + T(300, 75, '一份：420÷2＝210', m2 * off(v.two), { size: 30, fill: C.blue })
          + T(300, 34, '✗ 420 是兩份合起來的', late(v.two), { fill: C.no }) + T(300, 74, '總和＝(首項＋末項)×項數÷2', late(v.two))
          + h.text(446, 304, '第 1 份', { size: 28, fill: C.blue, halo: 1, op: m2 }) + h.text(146, 160, '第 2 份', { size: 28, fill: C.no, halo: 1, op: late(v.two) });
        s += h.g(on(1), g);
      }
      if (on(2) > 0) {
        const x = v.s9, t = ease(sq(x, 0.62, 0.88)), rest = 1 - sq(x, 0.6, 0.62) + sq(x, 0.9, 0.93), K = i => sq(x, 0.3 + 0.03 * i, 0.34 + 0.03 * i);
        s += h.g(on(2), stairs(E, K, 0, t, blu) + stairs(E, () => 1, t, t, { fill: C.priL, c: C.pri, op: sq(x, 0.6, 0.63) * (t < 1 ? 0.85 : 1) })
          + nums(E, 374, rest, C.blue, 0, K) + E.s.slice(1).map((_, i) => h.arrow([cx(E, i) + 19, 366], [cx(E, i + 1) - 19, 366], { c: C.pri, w: 3, s: 9, op: K(i + 1) * rest })).join('')
          + T(300, 38, '走 7 步：末項＝5＋3×7＝26', sq(x, 0.55, 0.6), { fill: C.blue }) + T(300, 84, '總和＝(5＋26)×8÷2＝124', sq(x, 0.93, 1)) + tall(E, sq(x, 0.9, 0.95)));
      }
      if (on(3) > 0) {
        const x = v.s10, K = i => sq(x, 0.3 + 0.1 * i, 0.38 + 0.1 * i), y = a => F.base - a * F.u, w = 62;   // 每一根從上一根的高度往下降 3
        s += h.g(on(3), F.s.map((a, i) => { const p = i ? F.s[i - 1] : a, k = K(i), now = h.lerp(p, a, k), x0 = cx(F, i) - w / 2;
          return k <= 0 ? '' : (i ? h.rect(x0, y(p), w, (p - now) * F.u, { c: C.no, dash: '6 5', w: 2.5 }) + T(cx(F, i), y((p + a) / 2) + 8, '−3', sq(k, 0.9, 1), { size: 22, fill: C.no }) : '') + h.rect(x0, y(now), w, now * F.u, { fill: C.blueL, c: C.blue, w: 3 }) + T(cx(F, i), 360, a, sq(k, 0.6, 1), { fill: C.blue }); }).join('')
          + h.line(60, F.base, 580, F.base, { w: 3 }) + h.text(cx(F, 0), 394, '第 1 項', { size: 24, op: K(0) }) + h.text(cx(F, 5), 394, '第 6 項', { size: 24, op: sq(x, 0.85, 0.9) })
          + T(320, 40, '走 5 步，每步 −3', sq(x, 0.85, 0.9), { fill: C.no }) + T(320, 88, '20＋(−3)×5＝5', sq(x, 0.92, 1), { size: 32 }));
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
