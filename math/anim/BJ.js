/* anim/BJ.js — 🎬 BJ 不等式的解（七下 4-1）：身高 110 以上才能坐 → 包含 110 畫實心、未滿 110 畫空心；兩條拼起來剛好蓋滿數線；不超過 5 不能寫成 x＜5；x＞3 不是從 4 開始。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const KID = [100, 110, 120], LIM = 110, AX = [50, 590, 270, 95, 125];             // 三個人的身高、界線、數線（左、右、y、最小、最大）
  const ROW = [['至少 5', 'x≥5', 1, 0], ['不超過 5', 'x≤5', -1, 0], ['超過 5', 'x＞5', 1, 1], ['未滿 5', 'x＜5', -1, 1]];   // 說法、寫法、方向、空心
  const ZOOM = [3, 3.2], NEAR = [3.1, 3.01];
  const S = {
    id: 'BJ', title: '不等式的解：空心還是實心', icon: '🎡', H: 400,
    key: { kid: KID, lim: LIM, ax: AX, row: ROW, zoom: ZOOM, near: NEAR },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '遊樂設施寫著：身高 110 公分以上才能坐。剛好 110 的人可以坐嗎？', v: { p: 1 }, ms: 1600 },
      { t: '「110 以上」包含 110，所以可以坐。身高記成 h，寫成 h≥110：110 畫實心點，線往右。', v: { p: 2 }, ms: 2600 },
      { t: '未滿 110 公分要大人陪。「未滿」就是還沒到，不包含 110：h＜110，畫空心點，線往左。', v: { p: 3 }, ms: 2200 },
      { t: '兩條拼起來，剛好蓋滿整條數線。110 只算在 h≥110 這一邊，不會漏掉，也不會算兩次。', v: { p: 4 }, ms: 2600 },
      { t: '至少是 ≥、不超過是 ≤，有等號畫實心。超過是 ＞、未滿是 ＜，沒有等號畫空心。', v: { p: 5 }, ms: 3600 },
      { t: '「不超過 5」寫成 x＜5 就錯了，漏掉 5 自己。5 沒有超過 5，要算進去，所以是 x≤5。', v: { p: 6 }, ms: 3000 },
      { t: '再看 x＞3，把 3 的旁邊放大。3.1、3.01 都比 3 大，都是解，所以不能說「從 4 開始」。', v: { p: 7 }, ms: 3000 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, sh = (a, b) => Math.min(a === 1 ? c1(p * 8) : c1((p - a + 0.5) * 5), c1((b + 0.5 - p) * 2));   // 第 a～b 步看得到
      const pr = (n, a, b) => c1((p - n + 1 - (a || 0)) / ((b || 1) - (a || 0)));                                       // 第 n 步裡 a～b 這段時間的進度
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 26 }, o)), M = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 34 }, o));
      let s = '';

      // ---- 1～4：身高 ----
      if (p < 4.5) {
        const L = h.axis(...AX), mv = pr(2, 0.15, 0.45), y = h.lerp(340, AX[2] - 14, mv), k = h.lerp(2.2, 1.2, mv), one = c1(p * 4), lab = 1 - pr(2, 0, 0.15);
        const kid = (cm, c) => {
          const x = L.x(cm), H = cm * k, r = H * 0.13, w = H * 0.15, hip = y - H + 2 * r + 2 + H * 0.4, o = { fill: C[c + 'L'] || C.paper, c: C[c], w: 3 };
          return h.circ(x, y - H + r, r, o) + h.line(x - w * 0.5, hip, x - w * 0.5, y, { c: C[c], w: 6 }) + h.line(x + w * 0.5, hip, x + w * 0.5, y, { c: C[c], w: 6 }) + h.rect(x - w, hip - H * 0.4, 2 * w, H * 0.4, Object.assign({ rx: 8 }, o));
        };
        const in2 = pr(2, 0.45, 0.6), out3 = 1 - pr(3, 0, 0.3), leave = 1 - pr(4, 0, 0.2), Y = h.lerp(110, AX[2], pr(4, 0.3, 0.9));
        // 牌子和 110 的高度線
        s += h.g(Math.min(one, lab), h.line(30, 340, 610, 340, { w: 3 }) + h.line(50, 340 - LIM * 2.2, 590, 340 - LIM * 2.2, { c: C.pri, w: 3, dash: '9 7' }) + h.rect(170, 8, 300, 46, { fill: C.priL, c: C.pri, rx: 10, w: 3 }) + T(320, 40, '身高 110 以上才能坐') + KID.map(n => T(L.x(n), 376, n + ' 公分')).join(''));
        s += h.g(in2, L.draw({ step: 5 }));
        s += h.g(Math.min(one, leave), KID.map(n => kid(n, p < 1.6 ? 'blue' : p < 2.35 ? (n >= LIM ? 'pri' : 'mute') : n < LIM ? 'blue' : 'mute')).join(''));
        // 2：≥，實心往右；3：＜，空心往左；4：≥ 掉下來，補滿空心
        if (p < 2.8) s += h.g(Math.min(in2, out3), L.ray(LIM, 1, { k: pr(2, 0.6, 0.95) }) + M(460, 60, 'h≥110', 36, { fill: C.pri }) + T(320, 356, '實心：包含 110', 28, { fill: C.pri }) + KID.map(n => T(L.x(n), 102, n >= LIM ? '✓' : '✗', 28, { fill: n >= LIM ? C.ok : C.no })).join(''));
        if (p > 2.2) s += h.g(pr(3, 0.35, 0.5), L.ray(LIM, -1, { open: 1, c: C.blue, k: pr(3, 0.5, 0.95) }) + M(180, h.lerp(60, 225, pr(4, 0.2, 0.4)), 'h＜110', 36, { fill: C.blue }) + h.g(leave, T(320, 356, '空心：不包含 110', 28, { fill: C.blue }) + T(L.x(100), 104, '要大人陪', 24, { fill: C.blue })));
        if (p > 3.2) s += h.g(pr(4, 0.2, 0.3), h.axis(AX[0], AX[1], Y, AX[3], AX[4]).ray(LIM, 1) + M(460, Y - 45, 'h≥110', 36, { fill: C.pri })) + T(320, 356, '110 只算在一邊', 28, { op: pr(4, 0.9, 1) });
        s = h.g(sh(1, 4), s);
      }

      // ---- 5：四種說法 ----
      if (p > 4.5 && p < 5.5) s += h.g(sh(5, 5), ROW.map((r, i) => { const y = 10 + i * 97, k = pr(5, 0.5 + i * 0.12, 0.62 + i * 0.12), c = r[3] ? 'blue' : 'pri', L = h.axis(330, 598, y + 32, 0, 10); return h.g(k, h.rect(12, y, 176, 66, { fill: C[c + 'L'], c: C[c], rx: 12, w: 3 }) + T(100, y + 43, r[0], 30) + M(255, y + 44, r[1], 34, { fill: C[c] }) + L.draw({ lab: 5 }) + L.ray(5, r[2], { open: r[3], c: C[c], k })); }).join(''));

      // ---- 6：5 掉進 x＜5 的洞，下面那條才接得住 ----
      if (p > 5.5 && p < 6.5) {
        const A1 = h.axis(60, 580, 120, 0, 8), B1 = h.axis(60, 580, 290, 0, 8), end = pr(6, 0.93, 1);
        s += h.g(sh(6, 6), A1.draw() + A1.ray(5, -1, { open: 1, c: C.no }) + B1.draw() + B1.ray(5, -1, { open: 1, c: C.ok }) + M(130, 72, '✗ x＜5', 34, { fill: C.no }) + h.circ(A1.x(5), h.lerp(40, 290, pr(6, 0.6, 0.93)), 11, { fill: C.ok }) + T(510, 76, '5 漏掉了', 28, { fill: C.no, op: end })
          + h.g(end, M(130, 242, '✓ x≤5', 34, { fill: C.ok }) + T(320, 376, '5 沒有超過 5，要接住它', 28, { fill: C.ok })));
      }

      // ---- 7：把 3 的旁邊放大 ----
      if (p > 6.5) {
        const A1 = h.axis(50, 590, 110, 2, 6), B1 = h.axis(60, 580, 300, ZOOM[0], ZOOM[1]), z = pr(7, 0.58, 0.72), a = A1.x(ZOOM[0]), b = A1.x(ZOOM[1]), z2 = pr(7, 0.7, 0.78);
        s += h.g(sh(7, 7), M(110, 50, 'x＞3', 36, { fill: C.pri }) + A1.draw() + A1.ray(3, 1, { open: 1 }) + h.g(pr(7, 0.92, 1), h.line(A1.x(4), 68, A1.x(4), 98, { c: C.no, w: 4 }) + T(A1.x(4) + 40, 54, '✗ 不是從 4 開始', 26, { fill: C.no }))
          + h.g(c1(z * 5), h.poly([[a, 154], [b, 154], [h.lerp(b, 580, z), h.lerp(154, 248, z)], [h.lerp(a, 60, z), h.lerp(154, 248, z)]], { fill: C.priL })) + h.g(z2, T(250, 226, '放大來看') + B1.draw({ step: 0.01, lab: 10 }) + B1.ray(3, 1, { open: 1 }))
          + NEAR.map((n, i) => B1.dot(n, h.n(n), { c: C.ok, r: 8, op: pr(7, 0.8 + i * 0.07, 0.86 + i * 0.07) })).join('') + T(320, 380, '3.1、3.01 都是解', 28, { fill: C.ok, op: pr(7, 0.93, 1) }));
      }
      return s;
    },
    prac: [
      { q: '「身高未滿 110 公分，要大人陪。」身高是 h 公分，哪一個寫法對？', calc: { f: 'word', n: 110, say: '未滿' }, opts: ['h≤110', 'h＜110', 'h≥110'], ans: 1,
        why: '未滿就是還沒到，不包含 110，所以是 h＜110。h≤110 多包含了 110；h≥110 方向反了，那是「110 以上」。' },
      { q: '在數線上畫 x≥−2 的解，要怎麼畫？', calc: { f: 'ray', n: -2 }, opts: ['−2 畫實心點，線往右', '−2 畫空心點，線往右', '−2 畫實心點，線往左'], ans: 0,
        why: 'x≥−2 有等號，−2 自己也是解，畫實心點；比 −2 大的在右邊，線往右。畫空心點就漏掉 −2；線往左的是 x≤−2。' },
      { q: '電梯寫著：總重不超過 600 公斤。總重是 w 公斤，哪一個寫法對？', calc: { f: 'word', n: 600, say: '不超過' }, opts: ['w＜600', 'w＞600', 'w≤600', 'w≥600'], ans: 2,
        why: '剛好 600 公斤沒有超過，也可以，所以是 w≤600。w＜600 漏掉剛好 600；w＞600 是只看到「超過」，沒看到「不」；w≥600 是「至少 600」。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BJ = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
