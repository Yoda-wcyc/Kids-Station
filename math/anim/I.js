/* anim/I.js — 🎬 I 多步驟問題：併式和括號（五上單元八 8-2）：(120＋30)÷3 用長條接起來再切三段；300－(35＋15)×3－60 照規則一次算一塊。介面見 math/anim.js 檔頭。
   look: 2＝新畫法：長條的長度照錢數的比例畫，旁白、數字、步驟、練習都跟原版一樣。 */
(function (G) {
  'use strict';
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
  // 估字寬排算式：每個記號各自置中（英數約 0.56 字高、其他一個字高）
  const tw = (s, z) => [...String(s)].reduce((a, ch) => a + (/[()]/.test(ch) ? 0.42 : /[ -~]/.test(ch) ? 0.58 : 0.94) * z, 0);
  const lay = (toks, cx, z) => { const w = toks.map(t => tw(t, z) + 10), tot = w.reduce((a, b) => a + b, 0); let x = cx - tot / 2; return toks.map((t, i) => { const o = { t, x0: x, x1: x + w[i], cx: x + w[i] / 2 }; x += w[i]; return o; }); };
  const RULES = ['括號', '先乘除後加減', '由左而右'];
  const R0 = ['300', '－', '(', '35', '＋', '15', ')', '×', '3', '－', '60'], R1 = ['＝', '300', '－', '50', '×', '3', '－', '60'], R2 = ['＝', '300', '－', '150', '－', '60'], R3 = ['＝', '150', '－', '60', '＝', '90'];
  const ROWS = [R0, R1, R2, R3];
  const BOX = [[2, 6], [3, 5], [1, 3]];   // 第幾列先算的是第幾～第幾個記號：(35＋15)、50×3、300－150
  const FROM = [null, [-1, 0, 1, 'b', 7, 8, 9, 10], [0, 1, 2, 'b', 6, 7], [0, 'b', 4, 5, -1, -1]];   // 新的一列每個記號從上一列哪裡搬下來；b＝框起來那塊算出來的
  const INK = ['pkbbbbbbbkm', 'kpkbbbkm', 'kpkbkm', 'kpkmkp'];   // p 帶的錢、b 筆和尺、m 書、k 記號
  const S = {
    id: 'I', title: '多步驟問題：併式和括號', icon: '🧩', H: 360, look: 2,
    key: { cake: { a: 120, b: 30, n: 3, sum: 150, each: 50, wrong: 130 }, expr: R0.join(''), rows: [R1, R2, R3].map(r => r.join('')), ans: 90 },   // test 用自己的求值器對
    v0: { sc: 1, t1: 0, tr: 0, wr: 0, fx: 0, al: 0, ex: 0, r0: 0, r1: 0, r2: 0 },
    steps: [
      { t: '蛋糕 120 元、果汁 30 元，3 個人平分。每人要付幾元？', v: { t1: 1 }, ms: 1400, lin: ['t1'] },
      { t: '分兩步算：120＋30＝150，150÷3＝50。每人付 50 元。', v: { tr: 2 }, ms: 3000, lin: ['tr'] },
      { t: '寫成一個算式：120＋30÷3？不對，這樣會先算 30÷3！', v: { wr: 1 }, ms: 2200, lin: ['wr'] },
      { t: '要先算的部分加上括號：(120＋30)÷3＝150÷3＝50。', v: { fx: 1 }, ms: 3200, lin: ['fx'] },
      { t: '算式的順序有規則：括號 → 先乘除後加減 → 由左而右。', v: { sc: 2, al: 1, ex: 1 }, ms: 2200, lin: ['sc', 'ex'] },
      { t: '帶 300 元，買 3 組筆和尺（35＋15 元），再買 60 元的書。剩幾元？', v: { al: 0 }, ms: 1300, lin: ['al'] },
      { t: '第 1 步，先算括號：35＋15＝50。', v: { r0: 1 }, ms: 2200, lin: ['r0'] },
      { t: '第 2 步，先乘除：50×3＝150。', v: { r1: 1 }, ms: 2400, lin: ['r1'] },
      { t: '第 3 步，加減由左而右：300－150＝150，150－60＝90。剩 90 元！', v: { r2: 1 }, ms: 3000, lin: ['r2'] }
    ],
    draw(v, h) {
      const C = h.C, K = { p: C.pri, b: C.blue, m: C.pur, k: C.ink }, pen = { c: C.ink, w: 3 };
      const num = (t, z, fill) => h.text(0, z * 0.36, t, { size: z, fill });
      let s = '';

      // ── 場景 1：1 元＝3 點寬。蛋糕 120、果汁 30 接成 150，切三段，一人一段
      const U = 3, L = 95, BY = 122, BH = 46, KID = [170, 320, 470];
      const join = seg(v.tr, 0, 0.45), back = seg(v.wr, 0, 0.35), drop = seg(v.tr, 1.05, 1.6) * (1 - back);
      const apart = Math.max(1 - join, seg(v.wr, 0.35, 0.55) * (1 - seg(v.fx, 0, 0.3)));   // 蛋糕和果汁兩條分開多少
      const cut = Math.max(drop, seg(v.fx, 0.6, 0.75)), bad = seg(v.wr, 0.55, 0.75) * (1 - seg(v.fx, 0, 0.25));   // 切全部／只切果汁（錯的）
      const JX = L + 120 * U + 34 * apart, fifty = Math.max(seg(v.tr, 1.6, 1.95) * (1 - seg(v.wr, 0, 0.15)), seg(v.fx, 0.7, 0.9)), y1 = BY + 76 * drop;
      let a = h.band(BY + BH / 2, C.okL);
      a += h.pop(L + 60 * U, BY - 4, seg(v.t1, 0, 0.35), h.path('M-52 0V-50Q-52 -58 -44 -58H44Q52 -58 52 -50V0Z', { fill: C.priL, ...pen }) + h.path('M-52 -50Q-52 -62 -40 -62H40Q52 -62 52 -50V-36Q42 -22 32 -36Q21 -20 10 -36Q0 -22 -10 -36Q-21 -20 -32 -36Q-42 -22 -52 -36Z', { fill: C.paper, ...pen }) + [-30, 0, 30].map(x => h.circ(x, -71, 9, { fill: C.no, ...pen })).join(''));
      a += h.pop(JX + 45, BY - 4, seg(v.t1, 0.2, 0.55), h.path('M8 -60L20 -96H34', { c: C.ink, w: 5 }) + h.path('M-26 -72H26L19 0H-19Z', { fill: C.paper, ...pen }) + h.path('M-23 -48H23L19 0H-19Z', { fill: C.pur, ...pen }));
      if (cut > 0) {
        a += h.rect(L, BY, 450, BH, { fill: C.paper, c: C.mute, w: 3, dash: '9 7', rx: 8, op: drop });
        [0, 1, 2].forEach(i => { const x = L + i * 150 + (i - 1) * 12 * cut; a += h.rect(x, y1, 150, BH, { fill: i > 1 ? C.purL : C.priL, rx: 6 }) + (i > 1 ? h.rect(x, y1, 60, BH, { fill: C.priL, rx: 6 }) : '') + h.rect(x, y1, 150, BH, { ...pen, rx: 6 }) + h.pop(x + 75, y1 + BH / 2, fifty, num('50 元', 34)); });
      } else if (v.t1 > 0) {
        a += h.rect(L, BY, 360 * seg(v.t1, 0.1, 0.5), BH, { fill: C.priL, ...pen, rx: 6 });
        if (bad > 0) [0, 1, 2].forEach(i => { a += h.rect(JX + i * (30 + 7 * bad), BY, 30, BH, { fill: C.purL, ...pen, rx: 5 }); });
        else a += h.rect(JX, BY, 90 * seg(v.t1, 0.3, 0.7), BH, { fill: C.purL, ...pen, rx: 6 });
      }
      const two = Math.max(1 - seg(v.tr, 0.5, 0.65), 0), sum = seg(v.tr, 0.65, 0.95) * (1 - seg(v.wr, 0, 0.2)) + seg(v.fx, 0.3, 0.4) * (1 - seg(v.fx, 0.54, 0.6)), cake = seg(v.wr, 0.45, 0.7) * (1 - seg(v.fx, 0, 0.35));
      a += h.pop(L + 180, BY + BH / 2, seg(v.t1, 0.5, 0.8) * two + cake, num('120 元', 34)) + h.pop(JX + 45, BY + BH / 2, seg(v.t1, 0.65, 0.95) * two, num('30 元', 32)) + h.pop(320, BY + BH / 2, sum, num('150 元', 36));
      // 大括號圈住整條：先合起來
      const ring = seg(v.fx, 0.25, 0.45);
      a += h.path(`M${L - 24} ${BY - 8}Q${L - 44} ${BY + BH / 2} ${L - 24} ${BY + BH + 8}M${L + 474} ${BY - 8}Q${L + 494} ${BY + BH / 2} ${L + 474} ${BY + BH + 8}`, { c: C.ok, w: 7, op: ring });
      // 三個人：錯的時候只擠在果汁下面分，對的時候一人站一段
      const crowd = Math.max(0, seg(v.wr, 0.45, 0.75) - seg(v.fx, 0.4, 0.7)), up = seg(v.wr, 0, 0.4);
      KID.forEach((x, i) => { const p = seg(v.t1, 0.5 + 0.12 * i, 0.75 + 0.12 * i); a += h.pop(mix(x + (i - 1) * 12 * cut, L + 409 + i * 37, crowd), mix(302, 222, up), p, h.man(0, 0, mix(2.3, mix(1.7, 1.25, crowd), up), C.blue)); });
      // 併式：同一條算式，加上括號就換成先算 120＋30
      const w0 = lay(['120', '＋', '30', '÷', '3', '＝', '130'], 296, 46), w1 = lay(['(', '120', '＋', '30', ')', '÷', '3', '＝', '50'], 296, 46), m = seg(v.fx, 0, 0.25), T = 322;
      const at = (i, j) => mix(w0[i].cx, w1[j].cx, m), wOn = seg(v.wr, 0.2, 0.4);
      let e = h.rect(w0[2].x0 - 1, T - 45, w0[4].x1 - w0[2].x0 + 2, 60, { fill: C.noL, c: C.no, w: 4, rx: 12, op: seg(v.wr, 0.45, 0.6) * (1 - seg(v.fx, 0, 0.12)) });
      e += h.rect(w1[0].x0 - 1, T - 45, w1[4].x1 - w1[0].x0 + 2, 60, { fill: C.okL, c: C.ok, w: 4, rx: 12, op: seg(v.fx, 0.25, 0.4) });
      e += [[0, 1], [1, 2], [2, 3], [3, 5], [4, 6]].map(([i, j]) => h.text(at(i, j), T, w0[i].t, { size: 46 })).join('');
      const gone = 1 - seg(v.fx, 0, 0.1), tail = (o, t, c, p) => h.text((o[0].x0 + o[1].x1) / 2, T, '＝' + o[1].t, { size: 46, fill: c, op: p }) + h.pop(o[1].x1 + 34, T - 16, p, num(t, 48, c));
      e += tail([w0[5], w0[6]], '✗', C.no, seg(v.wr, 0.75, 1) * gone) + tail([w1[7], w1[8]], '✓', C.ok, seg(v.fx, 0.75, 1));
      e += h.pop(w1[0].cx, T - 16, seg(v.fx, 0.2, 0.4), num('(', 46, C.ok)) + h.pop(w1[4].cx, T - 16, seg(v.fx, 0.2, 0.4), num(')', 46, C.ok));
      a += h.g(wOn, h.band(264, C.paper) + e);
      s += h.g(1 - seg(v.sc, 1.12, 1.32), a);   // 換場：第一張卡片先蓋住蛋糕，舊圖才退，畫面不會空掉
      if (v.sc <= 1) return s;

      // ── 場景 2：三條規則先排成大卡片，再縮到上面當提示
      const big = v.ex < 1 ? 1 : E(v.al), act = v.r2 > 0 ? 2 : v.r1 > 0 ? 1 : v.r0 > 0 ? 0 : -1, CX = [62, 266, 518], CW = [92, 232, 196];
      let b = '';
      const pic = 1 - seg(big, 0, 0.2), bx1 = seg(big, 0.4, 1), by1 = seg(big, 0, 0.6);   // 縮小時先往左右排開，再往上收
      // 1 元＝1.8 點寬：300 元一條，買一樣就占掉一段
      const Q = 1.8, M = 50, MY = 126, MH = 48, left = 1 - seg(v.r2, 0.55, 0.65);
      let p = h.band(MY + MH / 2, C.okL) + h.rect(M, MY, 300 * Q, MH, { fill: C.priL, ...pen, rx: 6 });
      [0, 1, 2].forEach(i => {
        const x = M + (i + 0.5) * 50 * Q, q = i ? seg(v.r1, 0.3 + 0.2 * i, 0.55 + 0.2 * i) : seg(v.r0, 0.6, 0.85);
        p += h.g(1 - seg(q, 0.1, 0.6), h.rect(8, -52, 20, 50, { fill: C.blueL, ...pen, rx: 3 }) + [-42, -32, -22, -12].map(y => h.line(9, y, 17, y, { w: 2.5 })).join('') + h.path('M-24 -2V-40L-15 -54L-6 -40V-2Z', { fill: C.blue, ...pen }) + h.path('M-24 -40L-15 -54L-6 -40Z', { fill: C.paper, ...pen }), `translate(${x} ${MY - 2})`);
        if (q > 0) p += h.g(Math.min(1, q * 3), h.rect(-45, 0, 90, MH, { fill: C.blueL, ...pen, rx: 6 }) + h.text(0, MH / 2 + 13, '50', { size: 36, fill: C.blue, op: seg(q, 0.7, 1) }), `translate(${mix(i ? x - 90 : x, x, q)} ${MY})`);
      });
      const bk = seg(v.r2, 0.6, 0.78), bx = M + 180 * Q;
      p += h.g(1 - bk, h.rect(-34, -50, 68, 48, { fill: C.pur, ...pen, rx: 5 }) + h.rect(-22, -50, 56, 40, { fill: C.purL, ...pen, rx: 3 }) + h.line(-8, -36, 20, -36, { w: 3 }) + h.line(-8, -25, 12, -25, { w: 3 }), `translate(${bx} ${MY - 2})`);
      p += h.rect(bx - 54, MY, 108 * bk, MH, { fill: C.purL, ...pen, rx: 6 }) + h.pop(bx, MY + MH / 2, seg(v.r2, 0.72, 0.85), num('60', 36, C.pur));
      p += h.man(509, MY - 23, 1.5, C.pri, 1 - seg(v.r0, 0, 0.25));
      p += h.text(M + 150 * Q, MY + MH / 2 + 13, '300 元', { size: 36, fill: C.pri, op: 1 - seg(v.r0, 0.45, 0.6) }) + h.pop(M + 225 * Q, MY + MH / 2, seg(v.r2, 0.3, 0.45) * left, num('150', 36, C.pri)) + h.pop(M + 255 * Q, MY + MH / 2, seg(v.r2, 0.85, 1), num('90 元', 38, C.pri));
      p += h.band(188, C.paper);
      // 算式：先框起來，整列往上移，其他的搬下來變新的一列；上面只留框起來那塊，箭頭指著它算出來的數
      let q2 = '';
      const pr = [v.r0, v.r1, v.r2], roll = pr.reduce((n, x) => n + seg(x, 0.25, 0.5), 0), row = (i, u) => { const z = mix(46, 40, u); return { z, y: mix(328, 240, u), L: lay(ROWS[i], 320, z) }; };
      ROWS.forEach((toks, i) => {
        const inn = i ? pr[i - 1] : 1, u = Math.max(0, roll - i), op = 1 - seg(u, 1, 1.4);
        if (inn <= 0.5 || op <= 0) return;
        const R = row(i, Math.min(1, u)), y = R.y - 60 * Math.max(0, u - 1), up1 = i ? row(i - 1, 1) : null, [b0, b1] = BOX[i] || [], on = i < 3 ? seg(pr[i], 0, 0.2) : 0, mv = seg(inn, 0.5, 0.85);
        const stay = i < 3 ? 1 - seg(pr[i], 0.5, 0.64) : 1, to = i < 3 ? lay(ROWS[i + 1], 320, 46)[FROM[i + 1].indexOf('b')].cx : 0, sh = b1 ? (to - (R.L[b0].x0 + R.L[b1].x1) / 2) * seg(pr[i], 0.6, 0.85) : 0;
        let g = '';
        if (on) g += h.rect(R.L[b0].x0 - 1 + sh, y - R.z * 0.98, R.L[b1].x1 - R.L[b0].x0 + 2, R.z * 1.3, { fill: C.okL, c: C.ok, w: 4, rx: 12, op: on }) + h.path(`M${to} ${y + 24}V${y + 40}M${to - 9} ${y + 32}L${to} ${y + 41}L${to + 9} ${y + 32}`, { c: C.ok, w: 5, op: i < 3 ? seg(pr[i], 0.85, 1) * (1 - seg(pr[i + 1] || 0, 0, 0.1)) : 0 });
        toks.forEach((t, j) => {
          const f = i ? FROM[i][j] : j, boxed = j >= b0 && j <= b1, o = boxed ? { cx: R.L[j].cx + sh } : R.L[j], late = t === '90' || (i === 3 && j === 4), q = late ? seg(inn, 0.85, 1) : seg(inn, 0.64, 0.85);
          const src = !i || f === -1 ? null : f === 'b' ? { cx: (up1.L[BOX[i - 1][0]].x0 + up1.L[BOX[i - 1][1]].x1) / 2 } : up1.L[f];
          g += h.text(src ? mix(src.cx, o.cx, mv) : o.cx, src ? mix(up1.y, y, mv) : y, t, { size: R.z * (f === 'b' ? h.back(q) || 0.01 : 1), fill: K[INK[i][j]], op: (i ? q : 1) * (boxed ? 1 : stay) });
        });
        q2 += h.g(op, g);
      });
      b += h.g(pic, p) + h.g(1 - seg(big, 0.2, 0.45), q2);
      RULES.forEach((t, k) => {
        const z = mix(32, 46, bx1), w = mix(CW[k], 500, bx1), H1 = mix(46, 88, bx1), x = mix(CX[k], 320, bx1), y = mix(30, 62 + k * 118, by1), on = big > 0.5 || act === k;
        b += h.pop(x, y, seg(v.ex, 0.04 + 0.3 * k, 0.24 + 0.3 * k), h.rect(-w / 2, -H1 / 2, w, H1, { fill: on ? C.priL : C.paper, c: C.pri, w: 4, rx: 14, op: on ? 1 : 0 }) + h.g(seg(big, 0.75, 1), h.circ(-196, 0, 28, { fill: C.pri }) + h.text(-196, 14, k + 1, { size: 38, fill: h.T.on })) + h.text(30 * bx1, z * 0.36, t, { size: z, fill: on ? C.ink : C.mute }));
        if (k < 2) b += h.path('M-8 -6L0 4L8 -6', { c: C.pri, w: 5, op: seg(v.ex, 0.3 + 0.3 * k, 0.4 + 0.3 * k) * seg(big, 0.8, 1) }).replace('<path', `<path transform="translate(320 ${122 + k * 118})"`) + h.path(k ? 'M398 22L406 30L398 38' : 'M125 22L133 30L125 38', { c: C.mute, w: 5, op: pic });
      });
      s += b;
      return s;
    },
    prac: [
      { q: '媽媽帶 500 元，買 4 盒餅乾，每盒 85 元。列成一個算式，可以找回幾元？', calc: { f: 'expr', e: '500－85×4' }, fields: [{ suf: '元' }], ans: [160],
        why: '併式 500－85×4：先乘後減，85×4＝340，500－340＝160。' },
      { q: '3 個人平分 90 元的披薩和 30 元的飲料。哪一個併式是對的？', calc: { f: 'pick', want: 40 }, opts: ['90＋30÷3', '(90＋30)÷3', '90÷3＋30'], ans: 1,
        why: '要先把 90＋30 加起來再平分，所以加法要加括號：(90＋30)÷3＝120÷3＝40。' },
      { q: '照順序算：240－(36＋24)×3＝？', calc: { f: 'expr', e: '240－(36＋24)×3' }, fields: [{}], ans: [60],
        why: '先算括號 36＋24＝60，再乘 60×3＝180，最後減 240－180＝60。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.I = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
