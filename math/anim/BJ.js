/* anim/BJ.js — 🎬 BJ 不等式的解（七下 4-1）：身高 110 以上才能坐 → 包含 110 畫實心、未滿 110 畫空心；兩條拼起來剛好蓋滿數線；不超過 5 不能寫成 x＜5；x＞3 不是從 4 開始。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：三個人從身高牌走上數線，包含的那一邊整塊塗色，兩塊拼起來；實心、空心的點放大。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const KID = [100, 110, 120], LIM = 110, AX = [50, 590, 270, 95, 125];             // 三個人的身高、界線、數線（左、右、y、最小、最大）
  const ROW = [['至少 5', 'x≥5', 1, 0], ['不超過 5', 'x≤5', -1, 0], ['超過 5', 'x＞5', 1, 1], ['未滿 5', 'x＜5', -1, 1]];   // 說法、寫法、方向、空心
  const ZOOM = [3, 3.2], NEAR = [3.1, 3.01];
  const S = {
    id: 'BJ', title: '不等式的解：空心還是實心', icon: '🎡', H: 384, look: 2,
    key: { kid: KID, lim: LIM, ax: AX, row: ROW, zoom: ZOOM, near: NEAR },
    v0: { p: 0 },   // p＝演到第幾步
    steps: [
      { t: '遊樂設施寫著：身高 110 公分以上才能坐。剛好 110 的人可以坐嗎？', v: { p: 1 }, ms: 2800, lin: ['p'] },
      { t: '「110 以上」包含 110，所以可以坐。身高記成 h，寫成 h≥110：110 畫實心點，線往右。', v: { p: 2 }, ms: 4200, lin: ['p'] },
      { t: '未滿 110 公分要大人陪。「未滿」就是還沒到，不包含 110：h＜110，畫空心點，線往左。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '兩條拼起來，剛好蓋滿整條數線。110 只算在 h≥110 這一邊，不會漏掉，也不會算兩次。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '至少是 ≥、不超過是 ≤，有等號畫實心。超過是 ＞、未滿是 ＜，沒有等號畫空心。', v: { p: 5 }, ms: 5000, lin: ['p'] },
      { t: '「不超過 5」寫成 x＜5 就錯了，漏掉 5 自己。5 沒有超過 5，要算進去，所以是 x≤5。', v: { p: 6 }, ms: 4400, lin: ['p'] },
      { t: '再看 x＞3，把 3 的旁邊放大。3.1、3.01 都比 3 大，都是解，所以不能說「從 4 開始」。', v: { p: 7 }, ms: 5000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, p = v.p, n = Math.max(1, Math.ceil(p - 1e-9)), q = p - n + 1;   // 第 n 步，做到 q（0～1）
      const on = (a, b) => c1((q - a) / (b - a)), E = (a, b) => { const t = on(a, b); return t * t * (3 - 2 * t); }, out = 1 - on(0, 0.07);
      const pop = (x, y, k, s, size, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y, k, h.math(0, size * 0.36, s, { size, fill })));
      // 不等式的解：粗線＋大圓點（空心留洞）；zone＝這一邊整塊塗色
      const ray = (L, at, e, o) => h.arrow([L.x(at), L.y], [h.lerp(L.x(at), e, o.k == null ? 1 : o.k), L.y], { c: o.c, w: 12, s: 26 }) + h.circ(L.x(at), L.y, 14, { fill: o.open ? C.paper : o.c, c: o.c, w: 6 });
      const zone = (x, e, y0, y1, k, c) => h.rect(e > x ? x : x - (x - e) * k, y0, Math.abs(e - x) * k, y1 - y0, { fill: C[c + 'L'] });
      const LO = 28, HI = 612;
      let s = h.band(n === 7 ? 318 : 332, C.purL);

      // ---- 1～4：三個人先比牌子，再站上數線；一邊塗橘、一邊塗藍，最後拼起來 ----
      if (n < 5) {
        const L = h.axis(...AX), x0 = L.x(LIM), mv = n < 2 ? 0 : n > 2 ? 1 : E(0.03, 0.25), k = h.lerp(2.1, 1.15, mv), y = h.lerp(340, L.y - 12, mv), top = 14, Y1 = 340 - LIM * 2.1;
        const kid = (cm, grow, op) => {
          const x = L.x(cm), H = cm * k * grow, r = H * 0.13, w = H * 0.15, sh = y - H + 2 * r + 2, hip = sh + H * 0.4, o = { c: C.ink, w: 4 };
          return grow <= 0 ? '' : h.g(op, h.line(x - w * 0.5, hip, x - w * 0.5, y - 4, { w: H * 0.07 }) + h.line(x + w * 0.5, hip, x + w * 0.5, y - 4, { w: H * 0.07 }) + h.rect(x - w, sh, 2 * w, H * 0.42, { fill: C.pur, c: C.ink, w: 4, rx: w * 0.5 }) + h.circ(x, y - H + r, r, Object.assign({ fill: C.purL }, o)));
        };
        // 110 的人站在界線上：橘色往左多包一塊，整個人算在裡面；藍色缺一塊，整個人在外面
        const cut = n === 4 ? h.lerp(28, 0, E(0, 0.12)) : 28, side = (e, k, c) => zone(x0, e, top, 122, k, c) + zone(x0 - cut, e, 121, L.y, k, c);
        const lift = n === 4 ? h.lerp(-300, 0, E(0.1, 0.5)) : 0, big = n === 4 ? E(0.1, 0.5) : 0;
        const right = () => { const g = n === 2 ? on(0.34, 0.58) : 1; return (g > 0 ? n === 4 ? zone(x0, HI, top, L.y, 1, 'pri') : side(HI, g, 'pri') : '') + pop(466, h.lerp(50, 150, big), n === 2 ? on(0.4, 0.52) : n === 4 ? on(0.5, 0.6) : 1, 'h≥110', h.lerp(48, 66, big), C.pri); };
        const left = () => side(LO, n === 3 ? on(0.1, 0.34) : 1, 'blue') + pop(174, h.lerp(50, 150, big), n === 3 ? on(0.22, 0.34) : 1, 'h＜110', h.lerp(48, 66, big), C.blue);
        const rR = o => ray(L, LIM, HI, Object.assign({ c: C.pri }, o)), rL = o => ray(L, LIM, LO, Object.assign({ c: C.blue, open: 1 }, o));
        // 塗色的底
        if (n === 2) s += right(); if (n === 3) s += q < 0.09 ? h.g(1 - on(0, 0.09), right()) : left(); if (n === 4) s += left();
        // 牌子、量身高的桿子、110 的高度線
        if (n < 3) s += h.g(n === 1 ? 1 : out, h.rect(590, Y1, 20, 342 - Y1, { fill: C.priL, c: C.ink, w: 4 }) + h.line(50, Y1, 50 + 540 * (n === 1 ? on(0.3, 0.6) : 1), Y1, { c: C.pri, w: 6, dash: '14 11', op: n === 1 ? on(0.3, 0.33) : 1 })
          + h.pop(320, 38, n === 1 ? on(-0.1, 0.12) : 1, h.rect(-222, -31, 444, 62, { fill: C.priL, c: C.ink, w: 4, rx: 14 }) + h.text(0, 14, '身高 110 以上才能坐', { size: 40 })) + KID.map((c, i) => h.text(L.x(c), 375, c + ' 公分', { size: 34, op: n === 1 ? on(0.08 + i * 0.1, 0.14 + i * 0.1) : 1 })).join(''));
        if (n > 1) s += L.draw({ step: 5, size: 32, op: n === 2 ? on(0.18, 0.28) : 1 });
        // 三個人：不在這一邊的變淡
        const dim = on(n === 2 ? 0.62 : 0.02, n === 2 ? 0.7 : 0.1), fade = [n === 2 ? 1 - 0.45 * dim : n === 3 ? 0.55 + 0.45 * dim : 1, n === 3 ? 1 - 0.45 * dim : 1];
        s += h.g(n === 4 ? out * 0.99 : 1, KID.map((c, i) => kid(c, n === 1 ? h.back(on(0.02 + i * 0.1, 0.16 + i * 0.1)) : 1, n === 4 ? (c < LIM ? 1 : 0.55) : fade[c < LIM ? 0 : 1])).join(''));
        if (n === 1) s += pop(x0, 218, on(0.68, 0.84), '？', 58, C.paper);
        if (n === 2) s += (q > 0.28 ? rR({ k: on(0.34, 0.58) }) : '') + KID.map(c => pop(L.x(c), L.y - 12 - c * 1.15 - 24, on(c === 110 ? 0.5 : c === 120 ? 0.58 : 0.66, c === 110 ? 0.58 : c === 120 ? 0.66 : 0.74), c >= LIM ? '✓' : '✗', 44, c >= LIM ? C.ok : C.no)).join('') + pop(320, 358, on(0.78, 0.92), '實心：包含 110', 40, C.pri);
        if (n === 3) s += (q < 0.09 ? h.g(1 - on(0, 0.09), rR({})) : rL({ k: on(0.1, 0.34) })) + pop(L.x(100), 116, on(0.44, 0.56), '要大人陪', 36, C.blue) + pop(320, 358, on(0.66, 0.82), '空心：不包含 110', 40, C.blue);
        // 橘色那半掉下來，實心點剛好補滿空心
        if (n === 4) s += rL({}) + h.g(1, right() + rR({}), `translate(0 ${lift.toFixed(1)})`) + (q > 0.5 && q < 0.72 ? h.circ(x0, L.y, h.lerp(16, 60, on(0.5, 0.72)), { fill: 'none', c: C.pri, w: 6, op: 1 - on(0.5, 0.72) }) : '') + pop(320, 358, on(0.68, 0.84), '110 只算在一邊', 42, C.pri);
      }

      // ---- 5：四種說法。上面兩個有等號（橘、實心），下面兩個沒有（藍、空心）----
      if (n === 5) s += h.band(0, C.priL) + h.band(192, C.blueL) + ROW.map((r, i) => {
        const y = i * 96, a = i * 0.22 - 0.02, k = on(a, a + 0.08), L = h.axis(330, 598, y + 34, 0, 10), c = r[3] ? C.blue : C.pri;
        return h.pop(104, y + 48, k, h.rect(-92, -34, 184, 68, { fill: C.paper, c: C.ink, w: 4, rx: 14 }) + h.text(0, 13, r[0], { size: 37 })) + pop(249, y + 48, on(a + 0.05, a + 0.13), r[1], 42, c) + h.g(k, L.draw({ lab: 5, size: 32 }) + ray(L, 5, r[2] > 0 ? 620 : 309, { c, open: r[3], k: on(a + 0.08, a + 0.18) }));
      }).join('');

      // ---- 6：5 從 x＜5 的洞漏下去，下面那條才接得住 ----
      if (n === 6) {
        const A1 = h.axis(60, 580, 112, 0, 8), B1 = h.axis(60, 580, 270, 0, 8), x = A1.x(5), t = on(0.3, 0.62), by = h.lerp(40, 270, t * t), hit = on(0.62, 0.72);
        const nums = [0, 1, 2, 3, 4, 6, 7, 8].map(m => h.text(A1.x(m), 158, String(m), { size: 32 })).join('');
        s += zone(x, LO, 14, 112, 1, 'no') + zone(x, LO, 180, 270, hit, 'ok') + A1.draw({ lab: 0 }) + nums + h.text(x, 158, '5', { size: 32, op: on(0.6, 0.66) }) + ray(A1, 5, LO, { open: 1, c: C.no }) + B1.draw({ size: 32 }) + ray(B1, 5, LO, { open: 1, c: C.ok, k: hit });
        s += pop(180, 62, on(-0.06, 0.08), 'x＜5', 48) + pop(84, 62, on(0.68, 0.76), '✗', 48, C.no) + pop(500, 62, on(0.66, 0.76), '5 漏掉了', 38, C.no);
        s += h.circ(x, by, 11, { fill: C.ok }) + h.text(x + 32, by + 12, '5', { size: 36, fill: C.ok, op: 1 - on(0.62, 0.68) }) + pop(180, 226, on(0.76, 0.86), '✓ x≤5', 48, C.ok) + pop(320, 358, on(0.84, 0.96), '5 沒有超過 5，要算進去', 38, C.ok);
      }

      // ---- 7：把 3 的旁邊放大 ----
      if (n === 7) {
        const A1 = h.axis(50, 590, 108, 2, 5), B1 = h.axis(60, 580, 300, ZOOM[0], ZOOM[1]), z = E(0.16, 0.34), a = A1.x(ZOOM[0]), b = A1.x(ZOOM[1]), box = on(0.04, 0.12), a2 = h.mix([a, 130], [60, 300], z), b2 = h.mix([b, 130], [580, 300], z);
        // 上面 3～3.2 框起來，兩條線拉到下面數線的兩端
        if (z > 0) s += h.poly([[a, 130], [b, 130], b2, a2], { fill: C.priL }) + h.seg([a, 130], a2, { c: C.pur, w: 4 }) + h.seg([b, 130], b2, { c: C.pur, w: 4 });
        s += A1.draw({ lab: 0 }) + [2, 3, 4, 5].map(m => h.text(A1.x(m) + (m === 3 ? 10 : 0), 160, String(m), { size: 32 })).join('') + ray(A1, 3, HI, { open: 1, c: C.pri }) + pop(100, 46, on(-0.06, 0.08), 'x＞3', 48, C.pri) + h.rect(a, 86, b - a, 44, { c: C.pur, w: 5, op: box });
        s += h.g(on(0.32, 0.38), B1.draw({ step: 0.01, lab: 10, size: 32 }) + ray(B1, 3, HI, { open: 1, c: C.pri, k: on(0.36, 0.5) }));
        s += h.line(94, 290, 124, 268, { c: C.ok, w: 4, op: on(0.64, 0.68) }) + NEAR.map((m, i) => B1.dot(m, '', { c: C.ok, r: 8, op: on(0.52 + i * 0.12, 0.56 + i * 0.12) }) + pop(i ? 166 : B1.x(m), 256, on(0.52 + i * 0.12, 0.62 + i * 0.12), h.n(m), 38, C.ok)).join('') + pop(268, 210, on(0.76, 0.84), '都是解 ✓', 34, C.ok);
        s += h.arrow([A1.x(4), 26], [A1.x(4), 26 + 64 * on(0.86, 0.92)], { c: C.no, w: 7, s: 20 }) + pop(530, 52, on(0.88, 1), '從 4 開始 ✗', 34, C.no);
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
