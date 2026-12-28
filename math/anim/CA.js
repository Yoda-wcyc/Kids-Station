/* anim/CA.js — 🎬 CA 和的平方（八上 1-1）：邊長 23 的正方形橫直各切一刀 → 400、60、60、9；漏掉中間兩條只剩 409；換成 a、b，再換成 (x＋5)^{2}。介面見 math/anim.js 檔頭。
   ▍磁磚規格（CB、CC、CH、CI、CK 照用，畫法都用 h.tile(x, y, 種類, { u: 36, xl: 94 })）
     u＝36（1 的邊長）、xl＝94（x 的長，是 u 的 2.61 倍，故意不是整數倍）；x＋3 邊長 202、x＋5 邊長 274
     顏色：x^{2}＝紫（C.purL 底、C.pur 線）、x 長條＝藍（C.blueL、C.blue）、1＝橘（C.priL、C.pri）、負的或錯的＝紅（C.noL、C.no）
     拼正方形、長方形時：x^{2} 在左上、直的長條在右、橫的長條在下、小方塊在右下角；邊長寫在上面和左邊
   2026-12-28 新畫法：旁白、數字、練習跟原版一樣，只換畫法。 */
(function (G) {
  'use strict';
  const U = 36, XL = 94, SIDE = XL + 5 * U;          // 大正方形一直是同一個大小：邊長 23、a＋b、x＋5
  const N = [20, 3], M = [10, 2], W = 5;             // 23×23、23×12、(x＋5)^{2}
  const X0 = (640 - SIDE) / 2, Y0 = 44, K = 20;      // K：第 10 步一格幾點
  const S = {
    id: 'CA', title: '和的平方：別漏中間兩塊', icon: '🟦', H: 400, look: 2,
    key: { u: U, xl: XL, side: SIDE, n: N, m: M, w: W, x0: X0, y0: Y0, k: K, sum: 529, wrong: 409, miss: 120, rect: 276 },
    v0: { p: 0 },   // p＝演到第幾步；什麼時候出現、走到哪，全部從 p 算
    steps: [
      { t: '邊長 23 的正方形，面積是 23×23。先不急著乘，用切的。', v: { p: 1 }, ms: 2400, lin: ['p'] },
      { t: '橫、直各切一刀，把 23 分成 20 和 3。大正方形變成 4 塊。', v: { p: 2 }, ms: 3400, lin: ['p'] },
      { t: '最大塊是 20×20＝400，角落的小塊是 3×3＝9。', v: { p: 3 }, ms: 2200, lin: ['p'] },
      { t: '剩下兩條長方形。把直的轉 90 度，剛好疊到橫的上面：20×3＝60，一共 2 條。', v: { p: 4 }, ms: 3400, lin: ['p'] },
      { t: '4 塊全部加起來：400＋60＋60＋9＝529。', v: { p: 5 }, ms: 4600, lin: ['p'] },
      { t: '常見的錯：只算 20^{2}＋3^{2}＝409。紅色的兩條空著沒算，少了 120！', v: { p: 6 }, ms: 2800, lin: ['p'] },
      { t: '數字換成 a 和 b（都是正數）。刀子滑來滑去，永遠是 4 塊：a^{2}、b^{2} 和 2 塊 ab。', v: { p: 7 }, ms: 4600, lin: ['p'] },
      { t: '所以 (a＋b)^{2}＝a^{2}＋2ab＋b^{2}。用分配律乘開也一樣，中間的 2 就是「有兩條」。', v: { p: 8 }, ms: 4800, lin: ['p'] },
      { t: '換成 (x＋5)^{2}：一塊 x^{2}，兩邊各 5 條 x，角落 25 小塊。就是 x^{2}＋10x＋25。', v: { p: 9 }, ms: 4800, lin: ['p'] },
      { t: '兩邊不一樣長也能切：23×12 切成 (20＋3)(10＋2)。200＋40＋30＋6＝276。', v: { p: 10 }, ms: 4600, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const n = Math.max(1, Math.ceil(v.p - 1e-9)), t = v.p - n + 1, out = 1 - on(t, 0, 0.05);   // 第 n 步演到 t（0～1）；上一步的字先退場
      // 一段式子從 x 開始寫，回寬度（go＝0 只量不畫）；次方自己排，離字母遠一點，六種字型都不會黏在一起
      const sup = (x, y, z, s, fill, go) => { let X = x, g = ''; const e = Math.max(29, Math.round(z * 0.7)); s.split(/\^\{(\d)\}/).forEach((q, i) => { if (!q) return; if (go) g += i % 2 ? h.math(X + 3, y - z * 0.42, q, { size: e, fill, anchor: 'start' }) : h.math(X, y, q, { size: z, fill, anchor: 'start' }); X += i % 2 ? h.mathW(q, e) + 4 : h.mathW(q, z); }); return go ? g : X - x; };
      // 一行字，(x, y)＝正中央；ps＝[[字, 顏色, 彈出 0～1], …]；同時彈的整行一起放大
      const row = (x, y, z, ps, op) => {
        const k0 = ps[0][2], w = ps.map(q => sup(0, 0, z, q[0])), g = z * 0.06; let X = x - (w.reduce((a, b) => a + b, 0) + g * (ps.length - 1)) / 2;
        if (k0 > 0 && k0 < 1 && ps.every(q => q[2] === k0)) return h.g(op, h.pop(x, y, k0, row(0, 0, z, ps.map(q => [q[0], q[1]]))));
        return h.g(op, ps.map((q, i) => { const c = X + w[i] / 2, s = (a, b) => sup(a - w[i] / 2, b, z, q[0], q[1], 1); X += w[i] + g; return q[2] == null || q[2] >= 1 ? s(c, y + z * 0.36) : h.pop(c, y, q[2], s(0, z * 0.36)); }).join(''));
      };
      const P = C.pur, B = C.blue, O = C.pri, G1 = 14, X = 70, Y = 56, L = 23 * G1, U1 = 42, XL1 = L - W * U1, R = 524;   // 圖比 key 的磁磚放大一點：一格 14、1＝42、x＝112；R＝右邊算式的中心

      // 四塊的大小：a、b 左右，c、d 上下；gap＝切開的縫
      let a, b, c, d, gap = n < 2 ? 0 : 8;
      b = d = N[1] * G1;
      if (n === 2) gap = 8 * E(t, 0.62, 0.72);
      if (n === 7) b = d = h.lerp(b, 112, E(t, 0.12, 0.72)) + 80 * Math.sin(Math.PI * E(t, 0.12, 0.72));
      if (n === 8) b = d = 112;
      if (n > 8) { b = d = h.lerp(112, W * U1, n > 9 ? 1 : E(t, 0.03, 0.16)); gap = n > 9 ? 0 : 8 * (1 - E(t, 0.03, 0.16)); }
      a = c = L - b;
      if (n === 10) { const k = E(t, 0.03, 0.18), K1 = 17; a = h.lerp(a, N[0] * K1, k); b = h.lerp(b, N[1] * K1, k); c = h.lerp(c, M[0] * K1, k); d = h.lerp(d, M[1] * K1, k); gap = 8 * k; }
      const bx = X + a + gap, by = Y + c + gap, cx = bx + b / 2, cy = by + d / 2, mx = X + a / 2, my = Y + c / 2;

      // 正在講的那一塊邊框加粗，其他變淡
      const hot = [n === 3 ? on(t, 0.06, 0.16) : n === 5 ? on(t, 0.18, 0.22) - on(t, 0.3, 0.34) : n === 8 ? on(t, 0.05, 0.08) - on(t, 0.14, 0.17) : 0, n === 4 ? 1 : n === 5 ? on(t, 0.32, 0.36) - on(t, 0.44, 0.48) : n === 8 ? on(t, 0.15, 0.18) - on(t, 0.24, 0.27) + on(t, 0.6, 0.66) : 0, n === 4 ? 1 : n === 5 ? on(t, 0.46, 0.5) - on(t, 0.58, 0.62) : n === 8 ? on(t, 0.25, 0.28) - on(t, 0.34, 0.37) + on(t, 0.6, 0.66) : 0, n === 3 ? on(t, 0.46, 0.56) : n === 5 ? on(t, 0.6, 0.64) - on(t, 0.72, 0.76) : n === 8 ? on(t, 0.35, 0.38) - on(t, 0.44, 0.47) : 0];
      const o = i => ({ fill: [C.purL, C.blueL, C.blueL, C.priL][i], c: [P, B, B, O][i], w: 4 + 4 * hot[i] }), dim = n === 3 ? 1 - 0.4 * on(t, 0.05, 0.12) : 1;
      let s = h.band(0, C.okL), g = '';
      const miss = n === 6 ? E(t, 0.05, 0.22) : n === 7 ? 1 - on(t, 0, 0.08) : 0, off = n === 4 ? E(t, 0.62, 0.7) : n === 5 ? 1 - E(t, 0, 0.05) : 0, rot = n === 4 ? E(t, 0.12, 0.52) : n === 5 ? 1 - E(t, 0, 0.14) : 0;
      if (miss) g += h.g(n === 7 ? miss : on(t, 0.2, 0.32), h.rect(bx, Y, b, c, { fill: C.noL, c: C.no, w: 5, dash: '10 8' }) + h.rect(X, by, a, d, { fill: C.noL, c: C.no, w: 5, dash: '10 8' }));
      if (rot) g += h.rect(bx, Y, b, c, { c: B, w: 4, dash: '10 8' });
      if (n > 1) g += h.g(n === 4 ? 0.6 : 1, h.rect(X, Y, a, c, o(0)) + h.rect(bx, by, b, d, o(3)));
      const bar = h.poly([[bx, Y], [bx + b, Y], [bx + b, Y + c], [bx, Y + c]].map(q => h.rot([q[0] + 30 * miss, q[1]], [cx, cy], -90 * rot)).map(q => [q[0] + 8 * off, q[1] - 14 * off]), o(1));   // 直的那條繞著角落小塊的中心轉；完全疊好以後再錯開一點，看得出有 2 條
      if (n > 1) g += h.g(dim * (1 - miss), h.rect(X, by + 20 * miss, a, d, o(2)) + bar);
      // 還沒切：整塊紫的蓋在上面，刀子走完才分顏色
      const cut1 = E(t, 0.05, 0.3), cut2 = E(t, 0.34, 0.6), whole = n === 1 ? 1 : n === 2 ? 1 - on(t, 0.62, 0.7) : 0;
      const knife = (x, y, op) => h.g(op, h.path('M0 0L-15 -52H9Q12 -22 0 0Z', { fill: C.paper, c: C.ink, w: 4 }) + h.rect(-13, -94, 20, 42, { fill: C.no, c: C.ink, w: 4, rx: 6 }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(18) scale(0.72)`);
      if (whole) {
        const k = n === 1 ? h.back(on(t, 0, 0.2)) : 1, z = L * k, kx = X + a;
        g += h.rect(X + (L - z) / 2, Y + (L - z) / 2, z, z, { fill: C.purL, c: P, w: 4, op: whole });
        if (n === 2) g += h.g(whole, h.line(kx, Y, kx, Y + L * cut1, { w: 5 }) + (cut2 ? h.line(X, Y + c, X + L * cut2, Y + c, { w: 5 }) : '')) + (cut2 ? knife(X + L * cut2, Y + c, 1 - on(t, 0.6, 0.68)) : knife(kx, Y + L * cut1, 1));
        else g += knife(kx, Y - 30 * (1 - E(t, 0.75, 0.95)), on(t, 0.75, 0.85));
      }
      // (x＋5)^{2}：兩條各切成 5 條 x，角落切成 25 小塊
      const cell = n === 9 ? 1 : n === 10 ? 1 - on(t, 0, 0.03) : 0;
      if (cell) for (let i = 0; i < W; i++) {
        const k = q => cell * (n > 9 ? 1 : on(t, q, q + 0.03)), tl = (x, y, kind, q, z) => { const w = kind === 'x' ? XL1 : U1, ht = kind === 'xv' ? XL1 : U1; return h.tile(x, y, kind, { u: U1, xl: XL1, lab: '', op: k(q) }) + row(x + w / 2, y + ht / 2, 32, [[z, kind === '1' ? O : B]], k(q)); };
        g += tl(X + XL1 + i * U1, Y, 'xv', 0.32 + i * 0.03, 'x') + tl(X, Y + XL1 + i * U1, 'x', 0.32 + i * 0.03, 'x');
        for (let j = 0; j < W; j++) g += tl(X + XL1 + i * U1, Y + XL1 + j * U1, '1', 0.52 + (i + j) * 0.015, '1');
      }
      s += g;

      // 每一塊上面的字
      const blk = (m, q) => {
        const f = (x, y, z, w, col, k) => w ? row(x, y, z, [[w, col, k]]) : '', still = m > 4 && m < 7;
        if (m === 1) return f(X + L / 2, Y + L / 2, 56, '23×23', P, on(q, 0.4, 0.55));
        if (m === 3) return f(mx, my, 64, '400', P, on(q, 0.08, 0.2)) + f(cx, cy, 34, '9', O, on(q, 0.5, 0.62));
        if (m === 4) return f(mx, my, 64, '400', P, on(q, 0.54, 0.62)) + f(cx, cy, 34, '9', O, on(q, 0.54, 0.62)) + f(mx + 8, cy - 14, 34, '20×3＝60', B, on(q, 0.7, 0.8));
        if (still) { const k = m === 6 ? on(q, 0.32, 0.42) : on(q, 0.14, 0.2), q1 = m === 6 ? C.no : B; return f(mx, my, 64, '400', P, m === 6 ? 1 : k) + f(cx, cy, 34, '9', O) + f(mx, cy, 34, '60', q1, k) + f(cx + 50, Y + 80, 38, '60', q1, k); }
        if (m === 7 || m === 8) { const k = m === 8 ? 1 : on(q, 0.3, 0.4); return f(mx, my, 48, 'a^{2}', P, k) + f(mx, cy, 40, 'ab', B, k) + f(cx, my, 40, 'ab', B, k) + f(cx, cy, 44, 'b^{2}', O, k); }
        if (m === 9) return f(mx, my, 48, 'x^{2}', P, on(q, 0.26, 0.34));
        if (m === 10) return f(mx, my, 56, '200', P, on(q, 0.36, 0.42)) + f(mx, cy, 34, '40', B, on(q, 0.46, 0.52)) + f(cx, my, 34, '30', B, on(q, 0.56, 0.62)) + f(cx, cy, 32, '6', O, on(q, 0.66, 0.72));
        return '';
      };
      if (n > 1 && n !== 8) s += h.g(n === 4 ? 1 - on(t, 0.02, 0.1) : out, blk(n - 1, 1));   // 藍條轉過來之前，先把 400 收起來
      s += blk(n, t);
      // 邊長：圖的上面和左邊
      const SD = [, ['23'], ['20', '3'], , , , , ['a', 'b'], , ['x', '5'], ['20', '3', '10', '2']], sd = m => { while (!SD[m]) m--; return m; };
      const side = (q, k) => q.length < 2 ? row(X + L / 2, 28, 44, [[q[0], P, k]]) + row(34, Y + L / 2, 44, [[q[0], P, k]]) : row(mx, 28, 42, [[q[0], P, k]]) + row(cx, 28, 42, [[q[1], O, k]]) + row(36, my, 42, [[q[2] || q[0], P, k]]) + row(36, cy, 42, [[q[3] || q[1], O, k]]);
      const st = [, 0.18, 0.7, , , , , 0.05, , 0.15, 0.17];
      if (SD[n]) s += (n > 1 && out ? h.g(out, side(SD[sd(n - 1)], 1)) : '') + side(SD[n], on(t, st[n], st[n] + 0.1)); else s += side(SD[sd(n)], 1);

      // 右邊的算式：直的加，一塊一行
      const add = (q, x, z, list, sum, a0, da) => list.map((w, i) => row(x - h.mathW(w[0], z) / 2, 82 + i * 54, z, [[w[0], w[1], on(q, a0 + i * da, a0 + i * da + 0.08)]])).join('') + h.g(on(q, a0 + 4 * da, a0 + 4 * da + 0.04), h.line(x - 130, 278, x + 10, 278, { w: 5 })) + row(x - h.mathW(sum, 56) / 2, 320, 56, [[sum, C.ink, on(q, a0 + 4 * da + 0.03, a0 + 4 * da + 0.12)]]);
      // 展開式：先一塊一行，左邊跟「＝」最後才接上
      const open = (q, head, list, a0, k) => list.map((w, i) => row(R, 150 + i * 72, 52, [[w[0], w[1], on(q, a0[i], a0[i] + 0.07)]])).join('') + row(R, 74, 46, [[head + '＝', C.ink, on(q, k, k + 0.09)]]);
      const say = (m, q) => {
        if (m === 1) return row(R, 150, 46, [['面積？', C.ink, on(q, 0.55, 0.68)]]) + row(R, 230, 46, [['用切的', C.ink, on(q, 0.75, 0.88)]]);
        if (m === 2) return row(R, 130, 60, [['23', P, on(q, 0.06, 0.14)]]) + row(R, 230, 50, [['＝20', P, on(q, 0.76, 0.86)], ['＋3', O, on(q, 0.76, 0.86)]]);
        if (m === 3) return row(R, 150, 36, [['20×20＝400', P, on(q, 0.08, 0.2)]]) + row(R, 250, 44, [['3×3＝9', O, on(q, 0.5, 0.62)]]);
        if (m === 4) return row(R, 150, 42, [['20×3＝60', B, on(q, 0.7, 0.8)]]) + row(R, 240, 52, [['有 2 條', B, on(q, 0.8, 0.9)]]);
        if (m === 5) return add(q, 590, 50, [['400', P], ['＋60', B], ['＋60', B], ['＋9', O]], '529', 0.18, 0.14);
        if (m === 6) return row(540, 92, 44, [['20^{2}＋3^{2}', C.ink, on(q, 0.3, 0.42)]]) + row(540, 158, 50, [['＝409', C.ink, on(q, 0.4, 0.52)]]) + row(540, 238, 44, [['不是 529', C.no, on(q, 0.54, 0.66)]]) + row(540, 318, 44, [['少了 120', C.no, on(q, 0.76, 0.88)]]);
        if (m === 7) return row(R, 92, 46, [['都是 4 塊', C.ink, on(q, 0.06, 0.14)]]) + [['a^{2}', P], ['b^{2}', O], ['2 塊 ab', B]].map((w, i) => row(R, 172 + i * 72, 52, [[w[0], w[1], on(q, 0.74 + i * 0.08, 0.82 + i * 0.08)]])).join('');
        if (m === 8) {   // ab、ab 兩行合成 2ab
          const k = E(q, 0.6, 0.7), two = on(q, 0.7, 0.8), r = (y, w, col, a0) => row(R, y, 50, [[w, col, on(q, a0, a0 + 0.07)]]);
          return row(R, 74, 46, [['(a＋b)^{2}＝', C.ink, on(q, 0.46, 0.54)]]) + r(142, 'a^{2}', P, 0.06) + (two ? row(R, 222, 56, [['＋2ab', B, two]]) : r(h.lerp(195, 222, k), '＋ab', B, 0.16) + h.g(1 - on(k, 0, 0.4), r(h.lerp(249, 222, k), '＋ab', B, 0.26))) + r(302, '＋b^{2}', O, 0.36);
        }
        if (m === 9) return open(q, '(x＋5)^{2}', [['x^{2}', P], ['＋10x', B], ['＋25', O]], [0.26, 0.48, 0.68], 0.82);
        return add(q, 616, 46, [['200', P], ['＋40', B], ['＋30', B], ['＋6', O]], '276', 0.36, 0.1) + row(X + 200, 330, 56, [['23×12', C.ink, on(q, 0.2, 0.3)], ['＝276', C.ink, on(q, 0.88, 0.95)]]);
      };
      return s + (n > 1 && out ? h.g(out, say(n - 1, 1)) : '') + say(n, t);
    },
    prac: [
      { q: '(x＋4)^{2} 乘開是？', calc: { f: 'sq', a: 1, b: 4 }, opts: ['x^{2}＋16', 'x^{2}＋4x＋16', 'x^{2}＋8x＋16', 'x^{2}＋8x＋8'], ans: 2,
        why: '4 塊是 x^{2}、4x、4x、16，加起來 x^{2}＋8x＋16。x^{2}＋16 漏了中間兩塊；x^{2}＋4x＋16 中間只算 1 條；x^{2}＋8x＋8 把 4^{2} 算成 4×2。' },
      { q: '用 (50＋2)^{2} 算 52^{2}，答案是？', calc: { f: 'num', a: 50, b: 2 }, opts: ['2704', '2504', '2604'], ans: 0,
        why: '50^{2}＋2×50×2＋2^{2}＝2500＋200＋4＝2704。2504 漏了中間兩塊；2604 中間只算 1 條，只加了 100。' },
      { q: '邊長 x＋6 的正方形切成 4 塊，兩條長方形的面積加起來是 □x，□ 是多少？', calc: { f: 'mid', b: 6 }, fields: [{ lab: '□＝', t: 'num' }], ans: [12],
        why: '一條長方形是 6x，有 2 條，所以是 12x。寫 6 是只算 1 條；寫 36 是算成角落那塊 6×6。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
