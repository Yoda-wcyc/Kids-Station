/* anim/AK.js — 🎬 AK 基準量：誰當作 1（六下單元四）：去年 200 人、今年多 2 成 → 240；倒回去是 240÷1.2，不是減 2 成；50 比 40 多 25%、40 比 50 少 20%；100 元加 2 成再打八折是 96 元。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：人站在格子裡，1 格 1 份；貼紙 1 張紙 10 顆星，差的那張拿去量基準量；玩具車的硬幣排在架子上，換 120 元重新分 10 份。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const LAST = 200, NOW = 240, A = 50, B = 40, P0 = 100, P1 = 120, P2 = 96;
  const X0 = 88, U = 1.8, UB = 8, UC = 3.4;   // U、UB、UC＝1 人、1 張、1 元畫幾點
  const S = {
    id: 'AK', title: '基準量：誰當作 1', icon: '⚖️', H: 384, look: 2,
    key: { last: LAST, now: NOW, wrong: 192, a: A, b: B, more: 25, less: 20, p0: P0, p1: P1, p2: P2, u: U, ub: UB, uc: UC },
    // last、now＝去年、今年站了幾份人；ask＝去年變成問號；w10＝把今年切成 10 份（錯的）；b1、b2＝誰當作 1；c、p1、p2＝原價、加 2 成、打八折
    v0: { last: 0, cut: 0, now: 0, one: 0, tag: 0, eq: 0, tot: 0, ask: 0, w10: 0, inv: 0, b: 0, b1: 0, b2: 0, c: 0, p1: 0, p2: 0 },
    steps: [
      { t: '去年有 200 人，今年比去年多 2 成。「比」後面的是去年，去年是基準量，當作 1。', v: { last: 10, one: 1 }, ms: 2000, lin: ['last'] },
      { t: '把 1 分成 10 份，1 份就是 1 成。今年多 2 份，一共 12 份，是去年的 1.2 倍。', v: { cut: 1, now: 12, tag: 1 }, ms: 3000, lin: ['now', 'cut', 'tag'] },
      { t: '去年 200 人，今年是 1.2 倍。200×1.2＝240 人。', v: { eq: 1, tot: 1, tag: 0 }, ms: 1500 },
      { t: '倒過來問：今年 240 人，比去年多 2 成，去年有幾人？直接減 2 成就好嗎？', v: { eq: 0, one: 0, ask: 1, last: 0 }, ms: 1300, lin: ['last'] },
      { t: '減 2 成是 240×0.8＝192，不是 200！這是從今年減 2 成，把今年當作 1 了。', v: { w10: 1 }, ms: 2800, lin: ['w10'] },
      { t: '基準量還是去年，今年 240 人是去年的 1.2 倍。倒回去用除的，240÷1.2＝200 人。', v: { w10: 0, ask: 0, one: 1, inv: 1, last: 10 }, ms: 2200, lin: ['inv', 'last'] },
      { t: '哥哥 50 張、弟弟 40 張。問「哥哥比弟弟多」，弟弟當作 1：10÷40＝0.25，多 25%。', v: { b: 1, b1: 1 }, ms: 3000, lin: ['b', 'b1'] },
      { t: '問「弟弟比哥哥少」，換哥哥當作 1：10÷50＝0.2，少 20%。一樣差 10 張，百分率卻不同！', v: { b1: 0, b2: 1 }, ms: 3000, lin: ['b1', 'b2'] },
      { t: '100 元的玩具先加 2 成，100×1.2＝120 元。再打八折，會變回 100 元嗎？', v: { c: 1, p1: 1 }, ms: 3000, lin: ['c', 'p1'] },
      { t: '不會！八折是把 120 元當作 1，120×0.8＝96 元。', v: { p2: 1 }, ms: 3000, lin: ['p2'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), T = (x, y, s, size, fill, op, anchor) => h.text(x, y, s, { size, fill, op, anchor });
      const P = (x, y, p, s, size, fill, anchor) => h.pop(x, y, p, T(0, 0, s, size, fill, 1, anchor)), EY = 366;   // EY＝地板上那行算式
      const cells = (x, y, w, ht, n, f, c, o) => { let g = ''; for (let i = 0; i < n; i++) g += h.rect(x + i * w, y, w, ht, Object.assign({ fill: f, c, w: 3 }, o)); return g; };
      let s = h.band(324, C.purL) + h.line(-900, 324, 1540, 324, { w: 4 }), g;

      // 去年、今年：1 格＝1 份，格子裡站著人
      const oa = 1 - on(v.b, 0, 0.06);
      if (v.b < 0.06) {
        const y1 = 112, y2 = 206, ht = 54, w = LAST * U / 10, xe = X0 + LAST * U, W = NOW * U / 10, back = v.inv > 0, bad = back ? 1 - on(v.inv, 0, 0.08) : on(v.w10, 0.08, 0.2), good = back ? on(v.inv, 0.08, 0.16) : 1 - on(v.w10, 0, 0.08), q = back ? 1 : on(v.w10, 0.55, 0.8), t1 = 1 - on(v.eq, 0, 0.1), t2 = 1 - on(v.ask, 0, 0.1);
        const man = (x, y, c, p, op) => p > 0 ? h.man(x, y + 30, 1.2 * h.back(p), c, op) : '';
        let a = T(46, y1 + 39, '去年', 34, C.blue), b = T(46, y2 + 39, '今年', 34);   // a＝去年那排（往上移 8）、b＝今年那排（往下移 6），中間留給標籤
        g = '';
        // 去年：倒回去問的時候人不見了，只剩虛線框
        a += h.rect(X0, y1, LAST * U, ht, { fill: C.paper }) + h.rect(X0, y1, LAST * U, ht, { fill: C.blueL, op: on(v.last, 0, 3) });
        for (let i = 1; i < 10; i++) a += h.line(X0 + i * w, y1, X0 + i * w, y1 + ht, { c: C.blue, w: 3, op: on(v.cut, i * 0.02, i * 0.02 + 0.1) * on(v.last, i - 1, i) });
        a += h.rect(X0, y1, LAST * U, ht, { c: C.blue, w: 4, dash: v.last < 5 ? '10 8' : '' });
        a += P(xe + 14, y1 + 39, on(v.last, 9.2, 10), '200 人', 34, C.blue, 'start') + P((X0 + xe) / 2, y1 + 43, (back ? 0 : on(v.ask, 0.5, 1)), '？', 46, C.blue);
        a += h.g(on(v.one, 0.6, 1), h.path(`M${X0} 104V96H${xe}V104`, { c: C.blue, w: 4 }) + T((X0 + xe) / 2, 88, '當作 1', 34, C.blue));
        g += h.g(t1 * t2, P(X0 + w / 2 + 6, 198, on(v.tag, 0.14, 0.24), '1 成', 34, C.blue) + P(xe + 8, 198, on(v.tag, 0.9, 1), '多 2 份', 34, C.pri, 'start'));
        // 今年：前 10 份跟去年一樣，再多 2 份
        let m = '', f = '';
        for (let i = 0; i < 12; i++) { const p = on(v.now, i, i + 0.5); m += h.rect(X0 + i * w, y2, w, ht, { fill: i < 10 ? C.blueL : C.priL, c: i < 10 ? C.blue : C.pri, w: 3, op: p }); }
        for (let i = 0; i < 12; i++) { const p = on(v.now, i, i + 1), x = X0 + (i + 0.5) * w; f += i < 10 ? h.man(x, y2 + 30 - 108 * (1 - p), 1.2, C.blue, p > 0 ? 1 : 0) : man(x, y2, C.pri, p); }
        for (let i = 0; i < 10; i++) { const p = on(v.last, i, i + 1), x = X0 + (i + 0.5) * w; a += back ? h.man(x, y1 + 30 + 108 * (1 - p), 1.2, C.blue, p > 0 ? 1 : 0) : man(x, y1, C.blue, p); }   // 倒回去：10 份從今年回到去年
        b += h.g(good, m + f) + P(320, y2 + 41, 1 - on(v.now, 0, 0.3), '？', 46) + P(X0 + 12 * w + 8, y2 + 38, on(v.tot, 0.7, 1), '240 人', 32, C.ink, 'start');
        b += h.g(on(v.now, 11.3, 12) * (1 - on(v.ask, 0, 0.2)), h.path(`M${X0} 266V274H${X0 + 12 * w}V266`, { c: C.ink, w: 4 }) + T(X0 + 6 * w, 308, '1.2 倍', 36));
        const ar = (p, a, b, t) => h.g(on(p, 0.15, 0.4), h.arrow([592, a], [592, h.lerp(a, b, on(p, 0.15, 0.6))], { w: 6, s: 18 }) + T(572, 198, t, 36, C.ink, 1, 'end'));
        g += h.g(t2, ar(v.eq, 160, 210, '×1.2')) + ar(v.inv, 212, 162, '÷1.2');
        // 錯的：把今年切成 10 份，走掉 2 份
        let z = cells(X0 + 8 * W, y2, W, ht, 2, C.paper, C.no, { dash: '7 6' }) + cells(X0, y2, W, ht, 8, C.noL, C.no) + h.g(1 - q, cells(X0 + 8 * W, y2, W, ht, 2, C.noL, C.no));
        for (let i = 0; i < 10; i++) z += h.man(X0 + (i + 0.5) * W, y2 + 30 + (i > 7 ? 60 * q : 0), 1.2, C.blue, i > 7 ? 1 - q : 1);
        g += h.g(bad, T(X0 + 4 * W, 198, '今年當作 1', 34, C.no));
        b += h.g(bad, z + h.line(xe, y1 + ht - 12, xe, y2 + ht + 8, { c: C.blue, w: 4, dash: '8 7' }));
        b += h.g(back ? bad : on(v.w10, 0.8, 1), h.path(`M${X0} 266V274H${X0 + 8 * W}V266`, { c: C.no, w: 4 }) + T(X0 + 4 * W, 308, '192 人', 36, C.no));
        g += h.g(t2, P(320, EY, on(v.eq, 0.5, 0.9), '200×1.2＝240', 46)) + P(320, EY, (back ? 0 : on(v.ask, 0.5, 0.9) * (1 - on(v.w10, 0, 0.15))), '直接減 2 成？', 42) + h.g(back ? bad : 1, P(320, EY, on(v.w10, 0.75, 1), '240×0.8＝192 ✗', 44, C.no)) + P(320, EY, on(v.inv, 0.75, 1), '240÷1.2＝200', 46, C.ok);
        s += h.g(oa, T(320, 34, '今年比去年多 2 成', 36) + h.g(1, a, 'translate(0 -8)') + h.g(1, b, 'translate(0 6)') + g);
      }

      // 貼紙 50 張和 40 張：1 張紙上貼 10 顆星星
      if (v.b > 0.06 && v.c < 0.06) {
        const y1 = 116, y2 = 210, ht = 64, up = -16, w = 10 * UB, x = 88, one2 = v.b2 > 0, far = on(v.b2, 0.12, 0.25);
        const star = (cx, cy, c) => h.poly(Array.from({ length: 10 }, (_, i) => h.rot([cx, cy - (i % 2 ? 3.6 : 7.8)], [cx, cy], i * 36)), { fill: c });
        const sheet = (i, y, f, c, p) => { let g = h.rect(x + i * w, y, w, ht, { fill: f, c, w: 4, rx: 10 }); for (let k = 0; k < 10; k++) g += star(x + i * w + 11 + (k % 5) * 14.5, y + (k < 5 ? 20 : 45), c); const cx = x + (i + 0.5) * w, cy = y + ht / 2; return p > 0 ? h.g(1, g, `translate(${cx} ${cy}) scale(${(0.93 * h.back(p)).toFixed(3)}) translate(${-cx} ${-cy})`) : ''; };
        let a = T(44, y1 + 44, '弟弟', 34) + P(x + (4 + far) * w + 10, y1 + 44, on(v.b, 0.35, 0.5), '40 張', 34, C.ink, 'start');
        g = T(44, y2 + 44, '哥哥', 34) + P(x + 5 * w + 10, y2 + 44, on(v.b, 0.5, 0.65), '50 張', 34, C.ink, 'start') + P(x + 4.5 * w, 200, on(v.b, 0.5, 0.65), '10 張', 34, C.pri);
        for (let i = 0; i < 4; i++) a += sheet(i, y1, C.blueL, C.blue, on(v.b, 0.1 + i * 0.05, 0.22 + i * 0.05));
        for (let i = 0; i < 5; i++) g += sheet(i, y2, i < 4 ? C.blueL : C.priL, i < 4 ? C.blue : C.pri, on(v.b, 0.25 + i * 0.05, 0.37 + i * 0.05));
        // 差的那 1 張紙拿去量基準量，一格一格量過去
        const step = p => { const n = Math.floor(p), f = p - n; return n + f * f * (3 - 2 * f); };
        const meas = (p, n) => { const k = step(p * n); return h.rect(x + (4 - k) * w, one2 ? y2 : h.lerp(y2, y1 + up, Math.min(1, k)), w, ht, { c: C.pri, w: 8, rx: 10 }); };
        const o1 = on(v.b1, 0, 0.15) * (one2 ? on(v.b1, 0.85, 1) : 1);
        g += h.g(1, a + h.rect(x + 4 * w + 3, y1 + 3, w - 6, ht - 6, { c: C.pri, w: 4, dash: '8 7', rx: 10, op: far }), `translate(0 ${up})`);
        g += h.g(o1, T(320, 34, '哥哥多幾 %？', 36) + h.path(`M${x} 98V90H${x + 4 * w}V98`, { c: C.blue, w: 4 }) + T(x + 2 * w, 80, '弟弟當作 1', 34, C.blue) + (v.b1 > 0.5 && !one2 ? meas(on(v.b1, 0.5, 0.85), 4) : ''));
        g += h.g(far, T(320, 34, '弟弟少幾 %？', 36) + h.path(`M${x} 275V283H${x + 5 * w}V275`, { c: C.blue, w: 4 }) + T(x + 2.5 * w, 316, '哥哥當作 1', 34, C.blue) + (v.b2 > 0.3 ? meas(on(v.b2, 0.3, 0.75), 4) : ''));
        const eq = (p, a, b) => P(200, EY, on(p, 0.8, 0.92), a, 44) + P(500, EY, on(p, 0.9, 1), b, 46, C.pri);
        g += eq(one2 ? 0 : v.b1, '10÷40＝0.25', '多 25%') + eq(v.b2, '10÷50＝0.2', '少 20%');
        s += h.g(on(v.b, 0.06, 0.12) * (1 - on(v.c, 0, 0.06)), g);
      }

      // 玩具車的錢：硬幣排在架子上，右邊掛價格牌；先加 2 成，再打八折
      if (v.c > 0.06) {
        const x = 106, w = P0 * UC / 10, W = P1 * UC / 10, xe = x + 10 * w, old = 1 - on(v.p2, 0, 0.12), q = on(v.p2, 0.6, 0.8);
        // 架子在 y，硬幣站在架子上；整排往下（上）移 dy
        const shelf = (y, a, n, d, f, c, o) => cells(x + a * d, y, d, 12, n - a, f, c, o), coin = (y, i, d, r, c, p, op) => h.g(op, h.pop(x + (i + 0.5) * d, y - r - 2, p, h.circ(0, 0, r, { fill: c, c: C.ink, w: 3 }) + h.circ(0, 0, r * 0.55, { fill: c, c: C.paper, w: 2.5 })));
        const coins = (y, a, n, d, r, c, p, op) => { let o = ''; for (let i = a; i < n; i++) o += coin(y, i, d, r, c, p(i), op ? op(i) : 1); return o; };
        const tag = (tx, y, p, s, c, bg) => h.g(1, h.pop(0, 0, p, h.path('M0 0L16 -23H118V23H16Z', { fill: bg, c, w: 4 }) + T(64, 12, s, 32, c)), `translate(${tx} ${y})`);
        const row = (dy, inner, op) => h.g(op == null ? 1 : op, inner, `translate(0 ${dy})`);
        g = row(24, T(56, 50, '原價', 34) + shelf(60, 0, 10, w, C.blueL, C.blue) + coins(60, 0, 10, w, 15, C.blue, i => on(v.c, 0.08 + i * 0.03, 0.2 + i * 0.03)) + tag(xe + 6, 40, on(v.c, 0.3, 0.45), '100 元', C.blue, C.paper));
        g += h.g(old * on(v.c, 0.3, 0.5), h.path(`M${x} 50V42H${xe}V50`, { c: C.blue, w: 4 }) + T((x + xe) / 2, 33, '100 元當作 1', 34, C.blue));
        g += row(0, T(52, 132, '加 2 成', 32) + shelf(142, 0, 10, w, C.blueL, C.blue), on(v.p1, 0.35, 0.45)) + coins(142, 0, 10, w, 15, C.blue, () => on(v.p1, 0.4, 0.5));
        g += h.g(on(v.p1, 0.55, 0.65), shelf(142, 10, 12, w, C.priL, C.pri)) + coins(142, 10, 12, w, 15, C.pri, i => on(v.p1, i * 0.08 - 0.22, i * 0.08 - 0.1)) + tag(x + 12 * w + 2, 122, on(v.p1, 0.75, 0.85), '120 元', C.pri, C.paper);
        // 玩具車：問問題時開進來，打折時讓到下面
        const k = on(v.p2, 0, 0.12), z = h.lerp(1.45, 0.68, k);
        const car = h.path('M-44 -46Q-36 -84 -8 -84H22Q46 -84 54 -46Z', { fill: C.blueL, c: C.ink, w: 4 }) + h.line(6, -84, 6, -46, { w: 4 }) + h.path('M-80 -20V-38Q-80 -50 -66 -50H62Q82 -48 82 -30V-20Z', { fill: C.no, c: C.ink, w: 4 }) + h.circ(74, -36, 5, { fill: C.priL, c: C.ink }) + h.line(6, -46, 6, -22, { w: 3 }) + [-44, 44].map(d => h.circ(d, -17, 16, { fill: C.ink }) + h.circ(d, -17, 6, { fill: C.paper })).join('');
        g += h.g(1, car, `translate(${h.lerp(h.lerp(-120, 136, on(v.c, 0.06, 0.5)), 250, k).toFixed(1)} 322) scale(${z.toFixed(3)})`) + P(390, 310, on(v.p2, 0.85, 1), '不會！', 40, C.no);
        g += h.g(old, P(436, 222, on(v.p1, 0.85, 1), '再打八折，', 38) + P(436, 272, on(v.p1, 0.88, 1), '會變回 100 元嗎？', 38) + P(320, EY, on(v.p1, 0.65, 0.8), '100×1.2＝120', 46));
        // 打八折：換 120 元分成 10 份，拿掉 2 份
        g += h.g(on(v.p2, 0.12, 0.25), T(x + 5 * W, 190, '120 元當作 1', 34, C.pri) + row(-14, T(52, 238, '打八折', 34) + shelf(254, 8, 10, W, C.paper, C.mute, { dash: '7 6' }) + shelf(254, 0, 8, W, C.okL, C.ok) + coins(254, 0, 10, W, 17, C.ok, i => on(v.p2, 0.16 + i * 0.025, 0.28 + i * 0.025), i => i > 7 ? 1 - q : 1) + tag(x + 10 * W + 2, 232, on(v.p2, 0.8, 0.95), '96 元', C.ok, C.paper)));
        g += h.line(xe, 96, xe, h.lerp(96, 258, on(v.p2, 0.8, 0.95)), { c: C.blue, w: 4, dash: '8 7', op: on(v.p2, 0.8, 0.82) }) + P(320, EY, on(v.p2, 0.85, 1), '120×0.8＝96', 46, C.ok);
        s += h.g(on(v.c, 0.06, 0.12), g);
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
