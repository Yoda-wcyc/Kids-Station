/* anim/K.js — 🎬 K 平均（五上單元八 8-4）：6、9、3、10 個瓶蓋用移多補少變成一樣高 7；總量 28÷4 份＝7，反過來 7×4＝28。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const H0 = [6, 9, 3, 10], MOVES = [[3, 0, 1], [3, 2, 2], [1, 2, 2]];   // [從第幾條, 給第幾條, 幾個]
  const NAMES = ['小明', '小美', '小華', '小安'], BX = [110, 250, 390, 530], BW = 70, BASE = 264, BH = 21;   // 一個瓶蓋高 21，疊起來的高度就是個數
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const S = {
    id: 'K', title: '平均', icon: '📊', H: 390, look: 2,
    key: { xs: H0, moves: MOVES, avg: 7, total: 28 },   // test 一格一格搬、暴力法對
    v0: { in: 0, hi: 0, m: 0, ln: 0, tot: 0, dv: 0, rv: 0 },
    steps: [
      { t: '4 個小朋友收集瓶蓋：6、9、3、10 個。平均每人幾個？', v: { in: 1 }, ms: 1800, lin: ['in'] },
      { t: '平均就是「變成一樣多」。多的分給少的，這叫移多補少。', v: { hi: 1 } },
      { t: '小安 10 個最多，拿 1 個給小明，小明變 7 個。', v: { m: 1 }, ms: 2000, lin: ['m'] },
      { t: '小安再拿 2 個給小華，小華從 3 個變 5 個。', v: { m: 2 }, ms: 1300 },
      { t: '小美拿 2 個給小華。大家都是 7 個，平均 7 個！', v: { m: 3, ln: 1 }, ms: 2200, lin: ['m', 'ln'] },
      { t: '用算的更快。先算總量：6＋9＋3＋10＝28 個。', v: { tot: 1 }, ms: 2000, lin: ['tot'] },
      { t: '再平分成 4 份：28÷4＝7。平均＝總量÷份數。', v: { dv: 1 }, ms: 2000, lin: ['dv'] },
      { t: '反過來，平均 7 個、有 4 個人，總量＝7×4＝28 個。', v: { rv: 1 }, ms: 1600, lin: ['rv'] }
    ],
    draw(v, h) {
      const C = h.C, COL = [C.blue, C.ok, C.pur, C.pri], at = (p, a, b) => h.clamp01((p - a) / (b - a));
      const tx = (s, fill, z) => h.math(0, 0, s, { size: z || 44, fill });
      const cap = (x, y, col) => { let g = h.rect(x - BW / 2, y + 1, BW, BH - 2, { fill: col, c: C.ink, w: 3, rx: 6 }); for (let i = -2; i < 3; i++) g += h.line(x + i * 12, y + 11, x + i * 12, y + 17, { w: 2.5 }); return g; };   // 側面看的瓶蓋
      // 算總量：4 疊推在一起；平分：再拉開成 4 疊；反過來：帶著 7 又靠在一起
      const near = E(at(v.tot, 0, 0.45)) * (1 - E(at(v.dv, 0, 0.5))) + E(at(v.rv, 0, 0.6)), X = i => h.lerp(BX[i], 320 + (i - 1.5) * 74, near);
      // 一個一個搬：做完的直接算進去，正在搬的沿弧線飛。瓶蓋一直留著原主人的顏色
      const m = v.m > 2 ? 2 + at(v.m, 2, 2.6) : v.m, st = H0.map((n, i) => Array(n).fill(COL[i])), done = Math.floor(m + 1e-6), t = m - done;
      for (let j = 0; j < done && j < MOVES.length; j++) { const [f, to, n] = MOVES[j]; st[to].push(...st[f].splice(st[f].length - n, n)); }
      const cnt = st.map(x => x.length); let fly = '', busy = [];
      if (t > 0.001 && done < MOVES.length) {
        const [f, to, n] = MOVES[done], src = st[f].splice(st[f].length - n, n), e = E(t); busy = [f, to];   // 一離開就先不報數，落定才報新的
        const yOf = (i, q) => BASE - (st[i].length + q + 1) * BH, over = Math.abs(f - to) > 1 && n === 1;   // 要越過小美那疊：先直直升到她的數字上面，再橫移、放下
        src.forEach((col, q) => {
          fly += over ? cap(h.lerp(X(f), X(to), E(at(t, 0.18, 0.76))), h.lerp(h.lerp(yOf(f, q), 6, E(at(t, 0, 0.24))), yOf(to, q), E(at(t, 0.7, 1))), col)
            : cap(h.lerp(X(f), X(to), e), h.lerp(yOf(f, q), yOf(to, q), e) - Math.sin(Math.PI * e) * 44, col);
        });
      }
      const sep = 1 - at(v.tot, 0, 0.2) * (1 - at(v.dv, 0.5, 0.7)), ln = at(v.ln, 0.65, 0.8) * sep;
      let s = h.band(BASE, C.priL) + h.line(-900, BASE, 1540, BASE, { w: 4 });
      st.forEach((bars, i) => {
        const x = X(i);
        bars.forEach((col, k) => { const p = h.clamp01(v.in * 13 - k); s += h.g(p, cap(x, BASE - (k + 1) * BH - 30 * (1 - p), col)); });
        s += h.text(x, BASE - cnt[i] * BH - 11, cnt[i], { size: 38, op: at(v.in * 13, H0[i], H0[i] + 1) * (busy.includes(i) ? 0 : sep) });
        s += h.man(h.lerp(x - 38, x, near), BASE + 31, 1.15, COL[i], at(v.in, 0, 0.2)) + h.text(x + 16, BASE + 43, NAMES[i], { size: 32, fill: COL[i], op: at(v.in, 0, 0.2) * h.clamp01(1 - near * 4) });
      });
      s += fly;
      // 最多的往最少的倒
      const hi = 1 - at(v.m, 0, 0.12);
      s += h.g(hi, h.pop(476, 46, at(v.hi, 0, 0.4), tx('多', C.pri, 38)) + h.pop(390, 146, at(v.hi, 0.3, 0.7), tx('少', C.pur, 38)) + h.g(at(v.hi, 0.6, 1), h.path('M472 66Q458 94 428 112', { c: C.ink, w: 5 }) + h.path('M446 113L426 113L436 96', { c: C.ink, w: 5 })));
      s += h.line(X(0) - 52, BASE - 7 * BH, h.lerp(X(0) - 52, X(3) + 52, ln), BASE - 7 * BH, { c: C.no, w: 5, dash: '12 9', op: ln }) + h.pop(320, 52, at(v.ln, 0.8, 1) * sep, h.text(0, 0, '平均 7', { size: 42, fill: C.no }));
      s += h.pop(320, 96, at(v.tot, 0.8, 1) * (1 - at(v.dv, 0, 0.2)), tx('28 個', C.ink));
      // 桌上的大字：一次只留這一步的
      const Y = 366, out = p => 1 - at(p, 0, 0.12);
      s += h.g(out(v.hi), h.pop(320, Y, at(v.in, 0.8, 1), tx('平均每人幾個？', C.ink, 40))) + h.g(out(v.tot), h.pop(320, Y, at(v.hi, 0.2, 0.6), tx('移多補少', C.ink)));
      let sum = ''; [[-172, '6', 0], [-128, '＋'], [-84, '9', 1], [-40, '＋'], [4, '3', 2], [48, '＋'], [104, '10', 3], [184, '＝28']].forEach(([x, w, i], k) => { sum += h.pop(310 + x, Y, at(v.tot, 0.35 + k * 0.07, 0.5 + k * 0.07), tx(w, i == null ? C.ink : COL[i])); });
      s += h.g(out(v.dv), sum) + h.g(out(v.rv), h.pop(320, Y, at(v.dv, 0.75, 1), tx('28÷4＝7', C.ink, 48))) + h.pop(320, Y, at(v.rv, 0.6, 1), tx('7×4＝28', C.ink, 48));
      return s;
    },
    prac: [
      { q: '5 次數學小考分別是 80、92、76、88、94 分。平均幾分？', calc: { f: 'avg', xs: [80, 92, 76, 88, 94] }, fields: [{ suf: '分' }], ans: [86],
        why: '總分 80＋92＋76＋88＋94＝430，平均＝430÷5＝86 分。' },
      { q: '小美 4 天平均每天跳繩 125 下。4 天一共跳了幾下？', calc: { f: 'total', avg: 125, n: 4 }, fields: [{ suf: '下' }], ans: [500],
        why: '總量＝平均×份數：125×4＝500 下。' },
      { q: '3 箱蘋果分別有 28、35、30 顆。平均每箱幾顆？', calc: { f: 'avg', xs: [28, 35, 30] }, fields: [{ suf: '顆' }], ans: [31],
        why: '總數 28＋35＋30＝93，平均＝93÷3＝31 顆。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.K = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
