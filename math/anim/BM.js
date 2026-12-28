/* anim/BM.js — 🎬 BM 中位數和平均數（七下 5-2）：零用錢 100、120、130、150、200，中間 130、補平 140；200 改 700，中間沒變、平均跳到 240；6 個數要先排好，偶數個取中間兩個的平均 5.5。長條照同一個比例畫。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：長條放大，搬一塊才換一個數字；平均線被 700 拉上去；6 張卡一張一張排。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const D = [100, 120, 130, 150, 200], BIG = 700, MED = 130, AV = 140, AV2 = 240;
  const X = i => 130 + i * 100, BW = 64, BASE = 340, U1 = 1.2, U2 = 0.36;            // 長條中心、寬、底線、1 元畫幾點（改成 700 之後要縮小才放得下）
  const MOVE = [[4, 0, 140, 100, 40], [4, 1, 180, 120, 20], [3, 2, 140, 130, 10]];    // 從第幾個、搬到第幾個、原本的底、新的底、多少元
  const R = [8, 3, 5, 9, 3, 6], ORD = R.map((n, i) => i).sort((a, b) => R[a] - R[b] || a - b), SX = i => 80 + i * 96, Y1 = 85, Y2 = 275, LANE = 180;   // 6 張卡、由小到大的順序、位置
  const S = {
    id: 'BM', title: '中位數和平均數：誰被拉走', icon: '💰', H: 384, look: 2,
    key: { d: D, big: BIG, med: MED, av: AV, av2: AV2, base: BASE, u1: U1, u2: U2, bw: BW, move: MOVE, r: R, med2: 5.5, bad: 7 },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '5 個人的零用錢，由少排到多。從兩邊往內劃掉，剩正中間的 130，這就是中位數。', v: { p: 1 }, ms: 3400, lin: ['p'] },
      { t: '平均數像把高的補給低的。150、200 多出來的搬去補前面，5 個人一樣高，平均是 140。', v: { p: 2 }, ms: 5000, lin: ['p'] },
      { t: '把最多的 200 改成 700。再從兩邊往內劃，正中間還是 130，中位數沒有變。', v: { p: 3 }, ms: 5000, lin: ['p'] },
      { t: '平均數卻從 140 跳到 240，比前面 4 個人都多。它被 700 拉走了。', v: { p: 4 }, ms: 4000, lin: ['p'] },
      { t: '想知道大部分的人有多少，這時看中位數 130 比較準。平均 240，前面 4 個人都沒有這麼多。', v: { p: 5 }, ms: 3800, lin: ['p'] },
      { t: '換 6 個數：8、3、5、9、3、6。直接拿中間的 5 和 9 算出 7，錯了，因為還沒排順序。', v: { p: 6 }, ms: 3600, lin: ['p'] },
      { t: '先由小排到大：3、3、5、6、8、9。兩個 3 都要排進去，不能只寫一個。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '6 個數是偶數個，正中間有兩個：5 和 6。取它們的平均，(5＋6)÷2＝5.5，中位數是 5.5。', v: { p: 8 }, ms: 4000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, n = Math.max(1, Math.ceil(p - 1e-9)), q = p - n + 1;   // 第 n 步，做到 q（0～1）
      const on = (a, b) => c1((q - a) / (b - a)), E = (a, b) => { const t = on(a, b); return t * t * (3 - 2 * t); };
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.math(0, size * 0.36, s, { size, fill }));
      let s = h.band(BASE, C.purL);

      // ---- 1～5：零用錢排成長條 ----
      if (n < 6) {
        const u = n < 3 ? U1 : n > 3 ? U2 : h.lerp(U1, U2, E(0.18, 0.42)), Y = m => BASE - m * u, rise = n === 3 ? on(0, 0.1) : 0, pour = n === 2 || (n === 3 && rise < 1);
        const val = D.slice(0, 4).concat(n < 3 ? D[4] : n > 3 ? BIG : h.lerp(D[4] * U1, BIG * U2, E(0.18, 0.42)) / u);
        const CUT = n === 1 ? [0.42, 0.6, 0.8] : [0.62, 0.74, 0.86], cut = e => n === 1 || n === 3 ? on(CUT[e], CUT[e] + 0.07) : 0;   // 兩邊、再往內、剩中間
        const T0 = j => 0.28 + j * 0.2, mv = j => n === 2 ? E(T0(j), T0(j) + 0.15) : 1, HIDE = [0, 1, 2, 2, 0], DONE = [0, 1, 2, 2, 1];   // 每一根：第幾次搬開始變、第幾次搬完變 140
        val.forEach((m, i) => {
          const e = Math.min(i, 4 - i), x = X(i), dead = e < 2 && cut(e) > 0, mid = i === 2 && cut(2) > 0, near5 = n === 5 && i < 4 && on(0.04 + i * 0.06, 0.1 + i * 0.06) > 0, k = dead ? 'mute' : mid || near5 ? 'pri' : 'blue', ht = (pour ? h.lerp(Math.min(m, AV), m, rise) : m) * u * (n === 1 ? h.back(on(i * 0.05 - 0.04, i * 0.05 + 0.1)) : 1);
          s += h.rect(x - BW / 2, BASE - ht, BW, ht, { fill: C[k + 'L'] || C.paper, c: dead ? C.mute : C.ink, w: 4 });
          if (dead) { const a = [x - 40, BASE - 6], b = [x + 40, Math.max(Y(m) + 6, BASE - 90)]; s += h.seg(a, h.mix(a, b, cut(e)), { c: C.no, w: 8 }); }
          // 錢數：搬完才換成 140；200 長到 700 才換
          const lab = (t, z, f) => pop(x, 363, z, t, 36, f), end = T0(DONE[i]) + 0.15;
          if (n === 2 ? q >= end : n === 3 && q < 0.05) s += lab('140', n === 2 ? on(end, end + 0.06) : 1, C.pur);
          else if (n === 2 ? q < T0(HIDE[i]) : !(n === 3 && (q < 0.1 || (i === 4 && q > 0.18 && q < 0.42)))) s += lab(String(Math.round(m)), n === 1 ? on(i * 0.05, i * 0.05 + 0.1) : n === 3 && i === 4 && q >= 0.42 ? on(0.42, 0.48) : 1, dead ? C.mute : mid ? C.pri : null);
        });
        // 2：比 140 多出來的，一塊一塊搬去補不到 140 的
        if (pour) MOVE.forEach(([a, b, from, to, m], j) => { const t = mv(j), y = h.lerp(from, to, t) + 48 * Math.sin(Math.PI * t); s += h.rect(h.lerp(X(a), X(b), t) - BW / 2, Y(y + m), BW, m * u, { fill: C.priL, c: C.ink, w: 4, op: 1 - rise }); });
        const dash = (m, x2, o) => h.line(70, Y(m), x2, Y(m), Object.assign({ c: C.pur, w: 6, dash: '14 10' }, o));
        if (n === 1) s += pop(X(2), 136, on(0.84, 0.98), '中位數', 44, C.pri);
        if (n === 2) s += dash(AV, 70 + 530 * on(0.02, 0.16)) + pop(320, 74, on(0.9, 1), '平均 140', 54, C.pur);
        if (n === 3) s += (q < 0.6 ? pop(270, 60, on(0.1, 0.18), '200 改成 700', 50) : '') + pop(300, 252, on(0.9, 1), '中位數還是 130', 42, C.pri);
        // 4：平均線被 700 往上拉
        if (n > 3) {
          const m = n === 4 ? h.lerp(AV, AV2, E(0.36, 0.6)) : AV2, up = n === 4 ? on(0, 0.08) : 1;
          s += dash(m, 600, { op: up });
          if (n === 4) s += (q < 0.36 ? pop(180, Y(AV) - 32, on(0.02, 0.12), '平均 140', 42, C.pur) : pop(180, Y(AV2) - 32, on(0.6, 0.7), '平均 240', 46, C.pur)) + (q > 0.36 ? h.arrow([588, Y(AV)], [588, Y(m) - 4], { c: C.pur, w: 9, s: 22 }) : '') + h.math(320, 48, '(100＋120＋130＋150＋700)÷5＝240', { size: 33, op: on(0.78, 0.88) });
        }
        // 5：前 4 個人都在 130 附近；離平均 240 都差一截
        if (n === 5) {
          s += h.line(70, Y(MED), 70 + 410 * on(0.02, 0.3), Y(MED), { c: C.pri, w: 7 });
          for (let i = 0; i < 4; i++) s += h.arrow([X(i), Y(D[i]) - 4], [X(i), h.lerp(Y(D[i]) - 4, Y(AV2) + 5, on(0.52 + i * 0.06, 0.6 + i * 0.06))], { c: C.no, w: 7, s: 16 });
          const card = (y, k, c, t) => h.pop(258, y, k, h.rect(-220, -31, 440, 62, { fill: C[c + 'L'], c: C.ink, w: 4, rx: 14 }) + h.text(0, 13, t, { size: 37 }));
          s += card(46, on(0.3, 0.42), 'pri', '✓ 中位數 130 比較準') + card(122, on(0.8, 0.94), 'no', '平均 240 被拉走了') + h.math(180, Y(AV2) - 17, '平均 240', { size: 40, fill: C.pur });
        }
      } else {
        // ---- 6～8：6 張卡。先拿錯中間，再排順序，最後從兩邊劃掉 ----
        const CW = 38, bad = n === 6 ? on(0.4, 0.46) : 0;
        let g = '', slot = '';
        R.forEach((m, i) => {
          const to = ORD.indexOf(i), t = n === 6 ? 0 : n === 8 ? 1 : on(0.02 + to * 0.135, 0.15 + to * 0.135), x = h.lerp(SX(i), SX(to), c1((t - 0.25) / 0.45)), y = t < 0.7 ? h.lerp(Y1, LANE, c1(t / 0.25)) : h.lerp(LANE, Y2, (t - 0.7) / 0.3);   // 一次只有一張在動：下來、橫著走、放好
          const e = Math.min(to, 5 - to), x8 = n === 8 && e < 2 ? on(0.08 + e * 0.14, 0.16 + e * 0.14) : 0, k = x8 > 0 ? 'mute' : n === 8 && q > 0.36 ? 'pri' : bad > 0 && (i === 2 || i === 3) ? 'no' : 'blue', inn = n === 6 ? on(i * 0.04 - 0.05, i * 0.04 + 0.03) : 1;
          if (n === 7) slot += h.rect(SX(i) - CW, Y2 - 35, 76, 70, { c: C.mute, w: 3, dash: '8 7', rx: 10 });
          g += h.g(inn, h.rect(x - CW, y - 35 - 30 * (1 - inn), 76, 70, { fill: C[k + 'L'] || C.paper, c: C.ink, w: 3, rx: 10 }) + h.text(x, y + 17 - 30 * (1 - inn), String(m), { size: 48, fill: x8 > 0 ? C.mute : C[k] })) + (x8 > 0 ? h.line(x - 32, y + 30, h.lerp(x - 32, x + 32, x8), h.lerp(y + 30, y - 30, x8), { c: C.no, w: 8 }) : '');
        });
        s += slot + g;
        if (n === 6) s += pop(320, 196, on(0.56, 0.68), '(5＋9)÷2＝7', 54, C.no) + h.g(on(0.8, 0.88), h.span(SX(0) - CW, SX(5) + CW, 262, '還沒排順序 ✗', { down: 1, size: 44, c: C.no }));
        if (n > 6) { const k = n === 7 ? on(0.88, 0.96) : 1; s += h.text(60, 374, '小', { size: 38, op: k }) + h.arrow([92, 361], [92 + 456 * k, 361], { w: 7, s: 22 }) + h.text(582, 374, '大', { size: 38, op: k }); }
        if (n === 7) s += pop(320, 100, on(0.86, 0.95), '由小排到大', 58, C.blue) + h.g(on(0.9, 0.98), h.span(SX(0) - CW, SX(1) + CW, 226, '兩個 3', { size: 42, c: C.pri }));
        if (n === 8) s += h.g(on(0.4, 0.5), h.span(SX(2) - CW, SX(3) + CW, 226, '正中間有兩個', { size: 40, c: C.pri })) + pop(320, 96, on(0.54, 0.7), '(5＋6)÷2＝5.5', 64, C.pri);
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
