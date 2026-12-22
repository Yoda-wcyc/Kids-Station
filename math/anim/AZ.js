/* anim/AZ.js — 🎬 AZ 去分母（七上 3-2）：兩條長條照 x 的真正大小畫。5x−3＝2x＋9 → x＝4；x/2＋1＝x/3＋3 兩邊都複製成 6 份 → 3x＋6＝2x＋18 → x＝12；1 和 3 沒乘 6 就不一樣長。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const E1 = { a: 5, b: -3, c: 2, d: 9, x: 4 };              // ax＋b＝cx＋d
  const E2 = { p: 2, b: 1, q: 3, d: 3, m: 6, x: 12, bad: 2 };  // x/p＋b＝x/q＋d，兩邊乘 m
  const X0 = 40, W = 560, U1 = W / (E1.a * E1.x), U2 = W / 42, U7 = W / 7, U4 = 48;   // 1 有幾格寬：第 1～4 步、6 份、1 份、第 10 步
  const Y1 = 110, Y2 = 238, HT = 66;
  const S = {
    id: 'AZ', title: '去分母：每一項都要乘', icon: '📏', H: 388,
    key: { e1: E1, e2: E2, x0: X0, u1: U1, u2: U2, u7: U7, u4: U4, y1: Y1, y2: Y2 },
    // st＝第幾步；m：拿走 2x；ad：加 3；d：分 3 份；cp：複製成 6 份；gp：排整齊；sv：拿走 2x 和 6；ln：常數沒乘；ck：代回去
    v0: { st: 0, m: 0, ad: 0, d: 0, cp: 0, gp: 0, sv: 0, ln: 0, ck: 0 },
    steps: [
      { t: '5x−3＝2x＋9，等號就是兩邊一樣大。照真正的大小畫成長條，上面扣掉紅色的 3，兩條就一樣長。', v: { st: 1 } },
      { t: '兩邊都拿走 2x，還是一樣長：3x−3＝9。', v: { st: 2, m: 1 }, ms: 2200 },
      { t: '兩邊都加 3。左邊的 −3 抵掉，右邊變成 12，所以 3x＝12。', v: { st: 3, ad: 1 }, ms: 1800 },
      { t: '兩邊都平分成 3 份，一份就是 x＝4。', v: { st: 4, d: 1 }, ms: 1400 },
      { t: '換有分母的：[[x/2]]＋1＝[[x/3]]＋3。兩條一樣長，可是有分數不好算。', v: { st: 5 }, ms: 1400 },
      { t: '兩邊都複製成 6 份，還是一樣長。6 是 2 和 3 的公倍數，乘了分母就會不見。', v: { st: 6, cp: 1 }, ms: 3400 },
      { t: '排整齊來數：左邊 6 份 [[x/2]] 是 3x，6 份 1 是 6。右邊是 2x 和 18。', v: { st: 7, gp: 1 }, ms: 3400 },
      { t: '3x＋6＝2x＋18，兩邊同減 2x、同減 6，得到 x＝12。', v: { st: 8, sv: 1 }, ms: 2600 },
      { t: '常見的錯：1 和 3 沒有乘 6，寫成 3x＋1＝2x＋3。兩條不一樣長了，解出來的 x＝2 也不對。', v: { st: 9, ln: 1 }, ms: 2800 },
      { t: '代回原本的式子檢查：x＝12 時兩邊都是 7。x＝2 時左邊 2、右邊 3[[2/3]]，不一樣大。', v: { st: 10, ck: 1 }, ms: 2200 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), L = h.lerp;
      const hold = (a, b) => Math.min(c1(1 - (a - v.st) * 2.2), c1(1 - (v.st - b) * 2.2)), on = n => hold(n, n);
      const F = (x, y, s, o) => h.math(x, y, s, Object.assign({ size: 28 }, o));
      // 一塊長條：k＝'x' 藍、'1' 橘、'n' 紅；字放中間
      const box = (x, y, w, k, s, o = {}) => { const [f, c] = k === 'x' ? [C.blueL, C.blue] : k === 'n' ? [C.noL, C.no] : [C.priL, C.pri], t = o.ht || HT; return h.rect(x, y, w, t, { fill: f, c, w: 2.5, op: o.op }) + (s ? F(x + w / 2, y + t / 2 + (o.size || 26) * 0.36, s, { size: o.size || 26, fill: c, op: Math.min(o.op == null ? 1 : o.op, o.lop == null ? 1 : o.lop) }) : ''); };
      const end = (x, y0, y1, op) => h.line(x, y0, x, y1, { c: C.pur, w: 3, dash: '8 6', op });
      const top = (n, s, o) => F(320, (o && o.y) || 52, s, Object.assign({ size: 32, op: on(n) }, o)), msg = (n, s, o) => F(320, 364, s, Object.assign({ op: on(n) }, o));
      let s = '';
      if (hold(1, 4)) {
        const X = E1.x * U1, go = c1(1 - v.m * 2.5), sh = E1.c * X * late(v.m), e0 = X0 + (E1.a * E1.x + E1.b) * U1 - sh, t3 = -E1.b * U1, at = i => X0 + i * X - (i < E1.c ? 0 : sh);
        let g = '';
        for (let i = 0; i < E1.a; i++) g += box(at(i), Y1, X, 'x', 'x', { op: i < E1.c ? go : 1 });
        for (let i = 0; i < E1.c; i++) g += box(at(i), Y2, X, 'x', 'x', { op: go });
        g += box(e0, Y1 + HT + 5, t3, 'n', '−3', { ht: 34, op: c1(1 - v.ad * 2) });
        g += box(X0 + E1.c * X - sh, Y2, E1.d * U1, '1', '9', { lop: c1(1 - v.d * 2.5) }) + box(e0 + 90 * (1 - late(v.ad)), Y2, t3, '1', '3', { op: late(v.ad), lop: c1(1 - v.d * 2.5) });
        if (v.d > 0.5) g += h.g(late(v.d), h.rect(X0, Y2, 3 * X, HT, { fill: C.priL }) + [0, 1, 2].map(i => box(X0 + i * X, Y2, X, '1', '4')).join(''));
        const ex = e0 + t3 * late(v.ad);
        g += end(ex, Y1 - 12, Y2 + HT + 12);
        g += top(1, '5x−3＝2x＋9') + top(2, '3x−3＝9') + top(3, '3x＝12') + top(4, 'x＝4', { fill: C.ok });
        g += msg(1, '扣掉紅色的 3，兩條一樣長') + msg(2, '兩邊同減 2x') + msg(3, '兩邊同加 3') + msg(4, '兩邊同除以 3');
        s += h.g(hold(1, 4), g);
      }
      if (hold(5, 8)) {
        const w = L(U7, U2, c1(v.cp * 2)), cn = i => i ? c1((v.cp * 2 - 1) * 5 - (i - 1)) : 1;
        const lo = c1(1 - v.gp * 4), mv = c1((v.gp - 0.25) * 2), hi = c1(v.gp * 4 - 3), fade = c1(1 - v.sv * 2.5), sh = late(v.sv);
        // 一邊：m 份「x 的一部分＋常數」，排整齊後 x 都在左、常數都在右
        const side = (y, part, c, lab, keepX, keep1) => {
          const a = E2.x / part, one = a + c, nX = E2.m / part, xEnd = E2.m * a; let g = '', q = '';
          for (let i = 0; i < E2.m; i++) {
            const xi = Math.floor(i / part), stay = xi >= nX - keepX, sx = keepX ? (nX - keepX) * E2.x * w * sh : 0;
            g += box(X0 + L(i * one, i * a, mv) * w - sx, y, a * w, 'x', lab, { op: Math.min(cn(i), stay ? 1 : fade), lop: lo });
            const small = c * w < 30;
            q += box(X0 + L(i * one + a, xEnd + i * c, mv) * w - (keep1 ? xEnd * w * sh : 0), y, c * w, '1', small ? '' : h.n(c), { op: Math.min(cn(i), keep1 && (i + 1) * c <= keep1 ? 1 : fade), lop: lo });
            if (small) q += F(X0 + (i * one + a + c / 2) * w, y + HT + 28, h.n(c), { size: 26, fill: C.pri, op: Math.min(cn(i), lo, late(v.cp)) });
          }
          g += q;
          for (let j = 0; j < nX; j++) { const stay = j >= nX - keepX; g += h.g(Math.min(hi, stay ? 1 : fade), h.rect(X0 + (j - (stay ? (nX - keepX) * sh : 0)) * E2.x * w, y, E2.x * w, HT, { fill: C.blueL, c: C.blue, w: 4 }) + F(X0 + (j + 0.5 - (stay ? (nX - keepX) * sh : 0)) * E2.x * w, y + 43, 'x', { fill: C.blue })); }
          const K = E2.m * c, big = (from, n, t, op, dx) => h.g(op, h.rect(X0 + (xEnd + from) * w - dx, y, n * w, HT, { fill: C.priL, c: C.pri, w: 4 }) + F(X0 + (xEnd + from + n / 2) * w - dx, y + 43, t, { fill: C.pri }));
          g += keep1 ? big(0, K, h.n(K), Math.min(hi, c1(1 - v.sv * 4)), 0) + (v.sv > 0.25 ? big(keep1, K - keep1, h.n(K - keep1), Math.min(c1(v.sv * 8 - 2), c1(2 - v.sv * 4)), 0) + big(0, keep1, h.n(keep1), c1(v.sv * 8 - 2), xEnd * w * sh) : '') : big(0, K, h.n(K), Math.min(hi, fade), 0);
          return g;
        };
        let g = side(Y1, E2.p, E2.b, '[[x/2]]', 1, 0) + side(Y2, E2.q, E2.d, '[[x/3]]', 0, E2.x);
        const e = X0 + L(7 * (1 + (E2.m - 1) * c1(v.cp * 2 - 1)) * w, E2.x * w, sh);
        const eo = Math.max(c1(1 - v.cp * 3), late(v.cp) > 0.98 ? 1 : 0) * (v.sv > 0.02 && v.sv < 0.98 ? 0 : 1);
        g += v.cp > 0.5 && v.gp < 0.5 ? end(e, Y1 - 10, Y1 + HT + 4, eo) + end(e, Y2 - 10, Y2 + HT + 10, eo) : end(e, Y1 - 10, Y2 + HT + 10, eo);   // 第 6 步中間有字 1，線斷開不壓字
        g += top(5, '[[x/2]]＋1＝[[x/3]]＋3', { size: 30, y: 60 }) + top(6, '6×([[x/2]]＋1)＝6×([[x/3]]＋3)', { size: 30, y: 60 }) + top(7, '3x＋6＝2x＋18') + top(8, 'x＝12', { fill: C.ok });
        g += msg(5, '兩條一樣長') + msg(6, '6 份還是一樣長') + msg(7, '每一項都有 6 份') + msg(8, '兩邊同減 2x、同減 6');
        s += h.g(hold(5, 8), g);
      }
      if (on(9)) {
        const f = late(v.ln), row = (y, nX, all, c) => { const k = L(all, c, f), xe = X0 + nX * E2.x * U2; let g = ''; for (let j = 0; j < nX; j++) g += box(X0 + j * E2.x * U2, y, E2.x * U2, 'x', 'x'); return g + h.rect(xe + c * U2, y, (all - c) * U2, HT, { c: C.no, w: 2, dash: '6 5' }) + box(xe, y, k * U2, '1', '') + end(xe + k * U2, y - 10, y + HT + 10) + F(xe + c * U2 / 2, y - 16, '＋' + h.n(c), { fill: C.pri, op: late(f) }) + F(xe + (c + all) * U2 / 2, y + 43, '少 ' + h.n(all - c), { size: 24, fill: C.no, op: c1(f * 8 - 7) }); };
        s += h.g(on(9), row(Y1, 3, 6, E2.b) + row(Y2, 2, 18, E2.d) + F(320, 52, '✗ 3x＋1＝2x＋3', { size: 32, fill: C.no }) + F(320, 364, '虛線是漏乘 6 才少掉的', { fill: C.no, op: late(f) }));
      }
      if (on(10)) {
        const k = late(v.ck), row = (y, a, c, t, col) => box(X0, y, a * U4 * k, 'x', '', { ht: 46 }) + box(X0 + a * U4 * k, y, c * U4 * k, '1', '', { ht: 46 }) + end(X0 + (a + c) * U4 * k, y - 6, y + 52) + F(406, y + 33, t, { anchor: 'start', fill: col, op: late(k) });
        s += h.g(on(10), F(X0, 40, '✓ x＝12', { anchor: 'start', fill: C.ok }) + row(56, 6, 1, '6＋1＝7', C.ok) + row(122, 4, 3, '4＋3＝7', C.ok) + h.line(40, 190, 600, 190, { c: C.mute, dash: '8 8' })
          + F(X0, 230, '✗ x＝2', { anchor: 'start', fill: C.no }) + row(248, 1, 1, '1＋1＝2', C.no) + row(318, 2 / 3, 3, '[[2/3]]＋3＝3[[2/3]]', C.no));
      }
      return s;
    },
    prac: [
      { q: '解方程式 [[x/4]]＋1＝[[x/5]]＋4，x＝？', calc: { f: 'eq', l: [1, 4, 1], r: [1, 5, 4], m: 20 }, fields: [{ lab: 'x＝', t: 'num', neg: 1 }], ans: [60],
        why: '兩邊同乘 20，每一項都要乘：5x＋20＝4x＋80，所以 x＝60。寫成 5x＋1＝4x＋4 會得到 x＝3，那是 1 和 4 忘了乘 20。' },
      { q: '[[x/4]]−2＝[[x/6]]＋1，兩邊同乘 12 以後是哪一個？', calc: { f: 'clear', l: [1, 4, -2], r: [1, 6, 1], m: 12 }, opts: ['3x−2＝2x＋1', '3x−24＝2x＋1', '3x−24＝2x＋12', '4x−24＝6x＋12'], ans: 2,
        why: '每一項都乘 12：12×[[x/4]]＝3x、12×2＝24、12×[[x/6]]＝2x、12×1＝12。3x−2＝2x＋1 是沒分母的兩項都漏乘；3x−24＝2x＋1 是右邊的 1 漏乘；4x−24＝6x＋12 是直接把分母搬上去當係數。' },
      { q: '解方程式 [[x/3]]−2＝[[x/5]]＋4，x＝？', calc: { f: 'eq', l: [1, 3, -2], r: [1, 5, 4], m: 15 }, opts: ['3', '45', '90', '15'], ans: 1,
        why: '兩邊同乘 15：5x−30＝3x＋60，2x＝90，x＝45。3 是 −2 和 ＋4 忘了乘 15；90 是停在 2x＝90，忘了除以 2；15 是把 −30 搬到右邊沒變號，變成 2x＝30。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AZ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
