/* anim/AK.js — 🎬 AK 基準量：誰當作 1（六下單元四）：去年 200 人、今年多 2 成 → 240；倒回去是 240÷1.2，不是減 2 成；50 比 40 多 25%、40 比 50 少 20%；100 元加 2 成再打八折是 96 元。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const LAST = 200, NOW = 240, A = 50, B = 40, P0 = 100, P1 = 120, P2 = 96;
  const X0 = 92, U = 1.8, UB = 8, XC = 122, UC = 3.4;     // 三個場景的起點和「1 人（張、元）畫幾格」
  const S = {
    id: 'AK', title: '基準量：誰當作 1', icon: '⚖️', H: 404,
    key: { last: LAST, now: NOW, wrong: 192, a: A, b: B, more: 25, less: 20, p0: P0, p1: P1, p2: P2, u: U, ub: UB, uc: UC },
    // now＝今年畫到第幾份；ask＝去年變成問號；w10＝把今年切成 10 份（錯的）；b1、b2＝誰當作 1；c＝三次價錢
    v0: { a: 1, one: 0, cut: 0, now: 0, eq: 0, ask: 0, w10: 0, inv: 0, b: 0, b1: 0, b2: 0, c: 0, p1: 0, p2: 0 },
    steps: [
      { t: '去年有 200 人，今年比去年多 2 成。「比」後面的是去年，去年是基準量，當作 1。', v: { one: 1 } },
      { t: '把 1 分成 10 份，1 份就是 1 成。今年多 2 份，一共 12 份，是去年的 1.2 倍。', v: { cut: 1, now: 12 }, ms: 2600, lin: ['now'] },
      { t: '去年 200 人，今年是 1.2 倍。200×1.2＝240 人。', v: { eq: 1 } },
      { t: '倒過來問：今年 240 人，比去年多 2 成，去年有幾人？直接減 2 成就好嗎？', v: { eq: 0, one: 0, ask: 1 } },
      { t: '減 2 成是 240×0.8＝192，不是 200！這是從今年減 2 成，把今年當作 1 了。', v: { w10: 1 }, ms: 1600 },
      { t: '基準量還是去年，今年 240 人是去年的 1.2 倍。倒回去用除的，240÷1.2＝200 人。', v: { w10: 0, ask: 0, one: 1, inv: 1 }, ms: 1400 },
      { t: '哥哥 50 張、弟弟 40 張。問「哥哥比弟弟多」，弟弟當作 1：10÷40＝0.25，多 25%。', v: { a: 0, b: 1, b1: 1 } },
      { t: '問「弟弟比哥哥少」，換哥哥當作 1：10÷50＝0.2，少 20%。一樣差 10 張，百分率卻不同！', v: { b1: 0, b2: 1 }, ms: 1200 },
      { t: '100 元的玩具先加 2 成，100×1.2＝120 元。再打八折，會變回 100 元嗎？', v: { b: 0, c: 1, p1: 1 }, ms: 1600 },
      { t: '不會！八折是把 120 元當作 1，120×0.8＝96 元。', v: { p2: 1 }, ms: 1600 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), off = x => c1(1 - x * 2);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (y, s, fill, c, size) => h.rect(120, y, 400, 52, { fill, c, rx: 12 }) + T(320, y + 37, s, size || 30);
      const cells = (x, y, w, ht, n, f, c, o) => { let g = ''; for (let i = 0; i < n; i++) g += h.rect(x + i * w, y, w, ht, Object.assign({ fill: f, c, w: 2.5 }, o)); return g; };
      let s = '', g;

      // 去年、今年
      if (v.a > 0.01) {
        const y1 = 112, y2 = 206, ht = 54, w = LAST * U / 10, xe = X0 + LAST * U, ask = half(v.ask), bad = half(v.w10);
        g = T(320, 40, '今年比去年多 2 成', 30);
        // 去年
        g += T(46, y1 + 36, '去年', 26) + h.rect(X0, y1, LAST * U, ht, { fill: C.blueL, op: 1 - ask });
        for (let i = 1; i < 10; i++) g += h.line(X0 + i * w, y1, X0 + i * w, y1 + ht, { c: C.blue, w: 2, op: v.cut * (1 - ask) });
        g += h.rect(X0, y1, LAST * U, ht, { c: C.blue, w: 3, dash: ask > 0.5 ? '9 7' : '' }) + T(X0 + LAST * U / 2, y1 + 38, '？', 32, { op: ask }) + T(xe + 14, y1 + 36, '200 人', 26, { anchor: 'start', op: off(v.ask) });
        g += h.span(X0, xe, 96, '當作 1', { size: 26, c: C.blue, op: half(v.one) });
        // 今年
        const n = v.now, nop = c1(n * 3) * (1 - bad);
        let m = ''; for (let i = 0; i < 12; i++) m += h.rect(X0 + i * w, y2, w * c1(n - i), ht, { fill: i < 10 ? C.blueL : C.priL, c: i < 10 ? C.blue : C.pri, w: 2.5 });
        g += h.g(nop, m) + h.g(c1(n * 3), T(46, y2 + 36, '今年', 26)) + T(X0 + NOW * U + 10, y2 + 36, '240 人', 26, { anchor: 'start', op: Math.max(half(v.eq), ask, half(v.inv)) });
        const n12 = c1(n - 11) * off(v.ask);
        g += h.g(n12, h.line(xe, y1 + ht, xe, y2, { c: C.mute, dash: '6 6' }) + T(xe + 54, y2 - 12, '多 2 份', 24, { fill: C.pri }) + h.span(X0, X0 + 12 * w, y2 + ht + 14, '1.2', { down: 1, size: 28 }));
        g += h.g(half(v.eq), box(328, '200×1.2＝240（人）', C.priL, C.pri));
        g += h.g(ask * off(v.w10), T(320, 312, '去年有幾人？', 30) + T(320, 356, '直接減 2 成？', 28));
        // 錯的：把今年切成 10 份，拿掉 2 份
        const W = NOW * U / 10;
        g += h.g(bad, cells(X0, y2, W, ht, 8, C.noL, C.no) + cells(X0 + 8 * W, y2, W, ht, 2, C.paper, C.no, { dash: '6 5' }) + h.span(X0, X0 + 8 * W, y2 + ht + 14, '192 人', { down: 1, size: 28, c: C.no }) + T(X0 + 9 * W, y2 + ht + 38, '減 2 份', 24, { fill: C.no }) + h.line(xe, y1 + ht, xe, y2 + ht, { c: C.blue, w: 3, dash: '7 6' }) + h.rect(120, 334, 400, 52, { fill: C.noL, c: C.no, rx: 12 }) + T(320, 371, '✗ 240×0.8＝192', 30, { fill: C.no }));
        g += h.g(half(v.inv), box(328, '240÷1.2＝200（人）', C.okL, C.ok));
        s += h.g(half(v.a), g);
      }

      // 50 張和 40 張：1 格 10 張
      if (v.b > 0.01) {
        const y1 = 116, y2 = 210, ht = 54, w = 10 * UB, b1 = half(v.b1), b2 = half(v.b2), x = 104;
        g = T(50, y1 + 36, '弟弟', 26) + T(50, y2 + 36, '哥哥', 26);
        g += cells(x, y1, w, ht, 4, C.blueL, C.blue) + cells(x, y2, w, ht, 4, C.blueL, C.blue) + h.rect(x + 4 * w, y2, w, ht, { fill: C.priL, c: C.pri, w: 3 });
        g += T(x + 4 * w + 14, y1 + 36, '40 張', 26, { anchor: 'start', op: b1 }) + T(x + 5 * w + 14, y1 + 36, '40 張', 26, { anchor: 'start', op: b2 }) + T(x + 5 * w + 14, y2 + 36, '50 張', 26, { anchor: 'start' }) + T(x + 4.5 * w, y2 + 36, '10', 26);
        g += h.g(b1, T(320, 40, '哥哥比弟弟多幾 %？', 30) + h.span(x, x + 4 * w, 98, '弟弟當作 1', { size: 26, c: C.blue }) + T(320, 302, '多的 1 格，是弟弟 4 格裡的 1 格', 26) + box(328, '10÷40＝0.25＝25%', C.priL, C.pri));
        g += h.g(b2, T(320, 40, '弟弟比哥哥少幾 %？', 30) + h.rect(x + 4 * w, y1, w, ht, { c: C.pri, w: 3, dash: '7 6' }) + h.span(x, x + 5 * w, 282, '哥哥當作 1', { down: 1, size: 26, c: C.blue }) + box(334, '10÷50＝0.2＝20%', C.priL, C.pri));
        s += h.g(half(v.b), g);
      }

      // 先加 2 成，再打八折
      if (v.c > 0.01) {
        const y1 = 60, y2 = 142, y3 = 254, ht = 48, w = P0 * UC / 10, W = P1 * UC / 10, p1 = half(v.p1), p2 = half(v.p2), num = (x, y, t, op, c) => T(x + 12, y + 34, t, 26, { anchor: 'start', op, fill: c });
        g = T(60, y1 + 33, '原價', 26) + cells(XC, y1, w, ht, 10, C.blueL, C.blue) + num(XC + 10 * w, y1, '100 元', 1) + h.span(XC, XC + 10 * w, 44, '100 元當作 1', { size: 24, c: C.blue, op: off(v.p2) });
        g += h.g(p1, T(60, y2 + 33, '加 2 成', 26) + cells(XC, y2, w, ht, 10, C.blueL, C.blue) + cells(XC + 10 * w, y2, w, ht, 2, C.priL, C.pri) + num(XC + 12 * w, y2, '120 元', 1));
        g += h.g(p1 * off(v.p2), T(320, 246, '100×1.2＝120（元）', 30) + T(320, 312, '再打八折，', 28) + T(320, 352, '會變回 100 元嗎？', 28));
        g += h.g(p2, h.span(XC, XC + 10 * W, 236, '120 元當作 1', { size: 24, c: C.pri }) + T(60, y3 + 33, '打八折', 26) + cells(XC, y3, W, ht, 8, C.okL, C.ok) + cells(XC + 8 * W, y3, W, ht, 2, C.paper, C.mute, { dash: '6 5' }) + num(XC + 10 * W, y3, '96 元', 1, C.ok) + box(336, '120×0.8＝96（元）', C.okL, C.ok));
        s += h.g(half(v.c), g);
      }
      return s;
    },
    prac: [
      { q: '今年有 360 人參加路跑，比去年多二成。去年有幾人參加？', calc: { f: 'back', now: 360, p: 20 }, opts: ['288 人', '340 人', '432 人', '300 人'], ans: 3,
        why: '去年當作 1，今年是 1.2 倍：360÷1.2＝300（人）。288 人是拿今年減二成，把今年當作 1 了；340 人是把二成當成 20 人；432 人是又多加一次二成。' },
      { q: '一雙鞋子 500 元，先加 3 成，再打七折賣出。最後賣幾元？', calc: { f: 'twice', p: 500, up: 30, pay: 70 }, opts: ['455 元', '500 元', '350 元', '650 元'], ans: 0,
        why: '先加 3 成：500×1.3＝650，再打七折：650×0.7＝455（元）。500 元是以為加 3 成和打七折會抵銷，但兩次當作 1 的錢不一樣；350 元是直接用 500 元打七折；650 元是忘了打折。' },
      { q: '姊姊有 60 張貼紙，妹妹有 48 張。妹妹比姊姊少百分之幾？', calc: { f: 'less', base: 60, x: 48 }, opts: ['25%', '12%', '20%', '80%'], ans: 2,
        why: '「比」後面的是姊姊，姊姊當作 1：少 60－48＝12 張，12÷60＝0.2＝20%。25% 是把妹妹當作 1；12% 是把少 12 張直接當百分率；80% 是妹妹占姊姊的百分率，不是少的。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AK = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
