/* anim/BM.js — 🎬 BM 中位數和平均數（七下 5-2）：零用錢 100、120、130、150、200，中間 130、補平 140；200 改 700，中間沒變、平均跳到 240；6 個數要先排好，偶數個取中間兩個的平均 5.5。長條照同一個比例畫。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D = [100, 120, 130, 150, 200], BIG = 700, MED = 130, AV = 140, AV2 = 240;
  const X = i => 130 + i * 100, BW = 64, BASE = 340, U1 = 1.2, U2 = 0.36;            // 長條中心、寬、底線、1 元畫幾點（改成 700 之後要縮小才放得下）
  const MOVE = [[4, 0, 140, 100, 40], [4, 1, 180, 120, 20], [3, 2, 140, 130, 10]];    // 從第幾個、搬到第幾個、原本的底、新的底、多少元
  const R = [8, 3, 5, 9, 3, 6], ORD = R.map((n, i) => i).sort((a, b) => R[a] - R[b] || a - b), SX = i => 80 + i * 96, Y1 = 85, Y2 = 275, LANE = 180;   // 6 張卡、由小到大的順序、位置
  const S = {
    id: 'BM', title: '中位數和平均數：誰被拉走', icon: '💰', H: 400,
    key: { d: D, big: BIG, med: MED, av: AV, av2: AV2, base: BASE, u1: U1, u2: U2, bw: BW, move: MOVE, r: R, med2: 5.5, bad: 7 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '5 個人的零用錢，由少排到多。從兩邊往內劃掉，剩正中間的 130，這就是中位數。', v: { p: 1 }, ms: 3000 },
      { t: '平均數像把高的補給低的。150、200 多出來的搬去補前面，5 個人一樣高，平均是 140。', v: { p: 2 }, ms: 3600 },
      { t: '把最多的 200 改成 700。再從兩邊往內劃，正中間還是 130，中位數沒有變。', v: { p: 3 }, ms: 4000 },
      { t: '平均數卻從 140 跳到 240，比前面 4 個人都多。它被 700 拉走了。', v: { p: 4 }, ms: 2200 },
      { t: '想知道大部分的人有多少，這時看中位數 130 比較準。平均 240，前面 4 個人都沒有這麼多。', v: { p: 5 }, ms: 1800 },
      { t: '換 6 個數：8、3、5、9、3、6。直接拿中間的 5 和 9 算出 7，錯了，因為還沒排順序。', v: { p: 6 }, ms: 2600 },
      { t: '先由小排到大：3、3、5、6、8、9。兩個 3 都要排進去，不能只寫一個。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '6 個數是偶數個，正中間有兩個：5 和 6。取它們的平均，(5＋6)÷2＝5.5，中位數是 5.5。', v: { p: 8 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(a === 1 ? c1(p * 8) : c1((p - a + 0.5) * 5), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 30 }, o));
      let s = '';

      // ---- 1～5：零用錢 ----
      if (p < 5.5) {
        const back = 1 - pr(3, 0, 0.2), u = h.lerp(U1, U2, pr(3, 0.2, 0.45)), Y = n => BASE - n * u, pour = p > 1.02 && p < 2.21, val = D.slice(0, 4).concat(h.lerp(D[4], BIG, pr(3, 0.45, 0.75)));
        const cut = i => { const e = Math.min(i, 4 - i); return e < 2 && ((p >= 0.5 + e * 0.2 && p < 1.05) || (p >= 2.8 + e * 0.08 && p < 3.05)); }, midOn = (p >= 0.85 && p < 1.05) || (p >= 2.95 && p < 3.05) || p > 4.5;   // 從兩邊往內劃掉；剩中間
        let g = h.line(60, BASE, 610, BASE, { w: 3 });
        val.forEach((n, i) => {
          const ht = (pour ? Math.min(n, AV) : n) * u * c1(p * 8 - i * 0.6), k = cut(i) ? 'mute' : i === 2 && midOn ? 'pri' : p > 4.5 && i < 4 ? 'ok' : 'blue';
          g += h.rect(X(i) - BW / 2, BASE - ht, BW, ht, { fill: C[k + 'L'] || C.paper, c: C[k], w: 3 }) + T(X(i), BASE + 34, String(Math.round(n)), 28, { fill: k === 'mute' ? C.mute : null });
          if (k === 'mute') g += h.line(X(i) - 22, BASE - 8, X(i) + 22, Math.max(Y(n), BASE - 60) + 8, { c: C.no, w: 5 });
        });
        // 2：比 140 多出來的，搬去補不到 140 的
        if (pour) MOVE.forEach(([a, b, from, to, n], j) => { const t = pr(2, 0.3 + j * 0.2, 0.48 + j * 0.2) * back, y = h.lerp(from, to, t) + 45 * Math.sin(Math.PI * t); g += h.rect(h.lerp(X(a), X(b), t) - BW / 2, Y(y + n), BW, n * u, { fill: C.priL, c: C.pri, w: 3 }); });
        const out = 1 - pr(3, 0, 0.15);
        g += h.line(70, Y(AV), 600, Y(AV), { c: C.pur, w: 4, dash: '10 7', op: Math.min(pr(2, 0.1, 0.25), out) }) + T(320, 60, '補平：每個人都是 140', 30, { fill: C.pur, op: Math.min(pr(2, 0.9, 1), out) });
        g += T(X(2), Y(MED) - 14, '正中間', 26, { fill: C.pri, op: Math.min(c1((p - 0.88) * 10), c1((1.1 - p) * 14)) }) + T(X(2), Y(MED) - 14, '還是 130', 26, { fill: C.pri, op: Math.min(pr(3, 0.95, 1), c1((3.1 - p) * 14)) });
        // 4：平均線升高
        const m = h.lerp(AV, AV2, pr(4, 0.35, 0.8)), o = pr(4, 0.15, 0.3);
        g += h.line(70, Y(m), 600, Y(m), { c: C.pur, w: 4, dash: '10 7', op: o }) + T(150, Y(m) - 14, '平均 ' + Math.round(m), 28, { fill: C.pur, op: o }) + M(250, 60, '(100＋120＋130＋150＋700)÷5＝240', 25, { op: Math.min(pr(4, 0.8, 0.95), c1((4.3 - p) * 5)) });
        // 5：誰比較像大部分的人
        g += h.g(pr(5, 0.4, 0.7), h.rect(40, 20, 400, 58, { fill: C.okL, c: C.ok, rx: 12, w: 3 }) + T(240, 58, '✓ 中位數 130，像前 4 個人', 28)) + h.g(pr(5, 0.7, 1), h.rect(40, 96, 400, 58, { fill: C.noL, c: C.no, rx: 12, w: 3 }) + T(240, 134, '✗ 平均 240，被 700 拉走', 28));
        s += h.g(sh(1, 5), g);
      }

      // ---- 6～8：排順序 ----
      if (p > 5.5) {
        const bad = Math.min(pr(6, 0.55, 0.65), 1 - pr(7, 0, 0.1)); let g = '';
        R.forEach((n, i) => {
          const to = ORD.indexOf(i), t = c1((p - 6.15 - to * 0.13) / 0.13), x = h.lerp(SX(i), SX(to), c1((t - 0.25) / 0.45)), y = t < 0.7 ? h.lerp(Y1, LANE, c1(t / 0.25)) : h.lerp(LANE, Y2, (t - 0.7) / 0.3);   // 一次只有一張在動：下來、橫著走、放好
          const e = Math.min(to, 5 - to), k = p > 7.25 + e * 0.15 && e < 2 ? 'mute' : p > 7.55 ? 'pri' : bad > 0 && (i === 2 || i === 3) ? 'no' : t > 0 ? 'ok' : 'blue';
          g += h.rect(SX(i) - 38, Y1 - 35, 76, 70, { c: C.mute, w: 2, dash: '6 6', rx: 10, op: t > 0 ? c1((7.2 - p) * 5) : 0 }) + h.rect(x - 38, y - 35, 76, 70, { fill: C[k + 'L'] || C.paper, c: C[k], w: 3, rx: 10 }) + T(x, y + 14, String(n), 40, { fill: k === 'mute' ? C.mute : null }) + (k === 'mute' ? h.line(x - 28, y + 26, x + 28, y - 26, { c: C.no, w: 5 }) : '');
        });
        g += h.g(bad, h.span(SX(2) - 38, SX(3) + 38, 140, '還沒排順序', { down: 1, size: 28, c: C.no })) + M(320, 250, '(5＋9)÷2＝7 ✗', 38, { fill: C.no, op: Math.min(pr(6, 0.8, 0.95), 1 - pr(7, 0, 0.1)) });
        g += T(320, 358, '由小排到大', 30, { fill: C.ok, op: Math.min(pr(7, 0.94, 1), c1((7.2 - p) * 5)) });
        g += h.g(pr(8, 0.65, 0.8), h.span(SX(2) - 38, SX(3) + 38, 227, '正中間有兩個', { size: 28, c: C.pri })) + M(320, 110, '(5＋6)÷2＝5.5', 44, { fill: C.ok, op: pr(8, 0.85, 1) });
        s += h.g(sh(6, 8), g);
      }
      return s;
    },
    prac: [
      { q: '4、9、2、7、6、10 的中位數是多少？', calc: { f: 'med', d: [4, 9, 2, 7, 6, 10] }, opts: ['4.5', '6', '6.5', '7'], ans: 2,
        why: '先排好：2、4、6、7、9、10，正中間是 6 和 7，(6＋7)÷2＝6.5。4.5 是沒排順序，拿 2 和 7 平均；6 和 7 是兩個只取了一個。' },
      { q: '5 個數 10、12、14、18、21，把 21 改成 71，會怎樣？', calc: { f: 'swap', d: [10, 12, 14, 18, 21], to: 71 }, opts: ['平均數變大，中位數不變', '中位數變大，平均數不變', '兩個都變大'], ans: 0,
        why: '排好後正中間還是 14，中位數不變；平均數從 15 變成 25，被 71 拉走了。說中位數變大，是把兩個弄反；說兩個都變大，是忘了中位數只看正中間。' },
      { q: '8、15、4、11、6 的中位數是多少？', calc: { f: 'med', d: [8, 15, 4, 11, 6] }, fields: [{ t: 'num' }], ans: [8],
        why: '先排好：4、6、8、11、15，正中間是 8。寫 4 是沒排順序，直接看中間那個；算出 8.8 是平均數，不是中位數。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BM = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
