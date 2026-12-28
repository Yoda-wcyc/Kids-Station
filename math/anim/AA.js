/* anim/AA.js — 🎬 AA 圓周長：滾一圈有多長（六上單元六）：直徑 10 的輪子滾一圈，拿直徑去量是 3 條多一點；半徑忘了×2 只滾半圈；扇形周長＝弧＋2 條半徑。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：輪子在草地上滾，橘色膠帶貼成一條路，再拿藍色直徑一條一條量；最後把圓移過來切出扇形，紅點沿著邊走一圈。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const PI = 3.14, D1 = 10, D2 = 20, R = D2 / 2, ANG = 90;     // 國小圓周率用 3.14；R＝大輪子的半徑，後面的扇形也用它
  const X0 = 90, U1 = 14.4, U2 = 7.2;                          // 起點；1 公分畫幾格（先大，兩個輪子一起看時縮小，兩個用同一個比例）
  const GY = 232, SX = 200, SY = 196, SR = 146;                // 草地的高度；扇形的圓心和半徑
  const S = {
    id: 'AA', title: '圓周長：滾一圈有多長', icon: '🛞', H: 372, look: 2,
    key: { pi: PI, d1: D1, d2: D2, r: R, ang: ANG, c1: 31.4, c2: 62.8, arc: 15.7, peri: 35.7, u1: U1, u2: U2, x0: X0 },
    // 每一步一個變數（0→1），draw 裡再切成先後：go 滾一圈、n 用直徑量、eq 算式、big 換大輪子、hf 只滾半圈、x2 再滾半圈、sec 切扇形、w1 走弧、w2 走兩條半徑
    v0: { ask: 0, go: 0, n: 0, eq: 0, big: 0, hf: 0, x2: 0, sec: 0, w1: 0, w2: 0 },
    steps: [
      { t: '輪子的直徑是 10 公分，外圈貼了橘色膠帶，貼地的地方點一個紅點。滾一圈會走多遠？', v: { ask: 1 }, ms: 1200, lin: ['ask'] },
      { t: '紅點又碰到地上，剛好滾一圈。膠帶全部貼到地上，走過的路就是圓周長。', v: { go: 1 }, ms: 3000, lin: ['go'] },
      { t: '拿直徑來量：1 條、2 條、3 條，還多一點點。圓周長大約是直徑的 3.14 倍。', v: { n: 1 }, ms: 3400, lin: ['n'] },
      { t: '3.14 這個數叫圓周率。圓周長＝直徑×3.14，10×3.14＝31.4 公分。', v: { eq: 1 }, ms: 1800, lin: ['eq'] },
      { t: '換直徑 20 公分的大輪子。一樣是 3 條直徑多一點，20×3.14＝62.8 公分。', v: { big: 1 }, ms: 5000, lin: ['big'] },
      { t: '題目只說半徑 10 公分時要小心！直接算 10×3.14＝31.4，輪子只滾了半圈。', v: { hf: 1 }, ms: 3000, lin: ['hf'] },
      { t: '半徑要先×2 變成直徑：10×2＝20，20×3.14＝62.8 公分，這樣才是一圈。', v: { x2: 1 }, ms: 3000, lin: ['x2'] },
      { t: '從這個圓切出 90 度的扇形。90 度是一圈的 [[1/4]]，弧長是 62.8÷4＝15.7 公分。', v: { sec: 1 }, ms: 3000, lin: ['sec'] },
      { t: '扇形的周長只有 15.7 公分嗎？不對，只走弧還沒回到起點，沒有圍起來！', v: { w1: 1 }, ms: 2400, lin: ['w1'] },
      { t: '再走 2 條半徑，才會回到起點。周長＝15.7＋10＋10＝35.7 公分。', v: { w2: 1 }, ms: 3400, lin: ['w2'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, on = (x, a, b) => c1((x - a) / (b - a)), E = (x, a, b) => { const t = on(x, a, b); return t * t * (3 - 2 * t); };
      const pop = (x, y, p, s, size, fill, op) => h.g(op == null ? 1 : op, h.pop(x, y, p, h.text(0, size * 0.36, s, { size, fill })));
      const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
      const arc = (cx, cy, r, a0, sw, o) => { if (sw < 0.5) return ''; if (sw > 359.5) return h.circ(cx, cy, r, Object.assign({ fill: 'none' }, o)); const p = pt(cx, cy, r, a0), q = pt(cx, cy, r, a0 + sw); return h.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, o); };

      // 一個輪子：從 X0 往右滾 roll 圈，貼下膠帶，再拿 n 條直徑去量。dia 0～1＝藍線從半徑補成直徑；lab＝輪子裡寫的字
      const wheel = (d, u, gy, roll, n, bh, bars, dia, lab) => {
        const du = d * u, r = du / 2, x = X0 + PI * du * roll, cy = gy - r, th = 90 + 360 * roll, still = c1(1 - Math.min(roll % 1, 1 - roll % 1) * 14);
        let g = roll > 0.002 ? h.line(X0, gy, x, gy, { c: C.pri, w: 8 }) : '';
        g += h.circ(x, cy, r, { fill: C.paper, c: C.mute, w: 3 }) + h.circ(x, cy, r - 7, { fill: 'none', c: C.ink, w: 3 }) + arc(x, cy, r, th, 360 * (1 - roll), { c: C.pri, w: 8 });
        const e = pt(x, cy, r - 8, th + 90), f = pt(x, cy, (r - 8) * dia, th - 90);
        g += h.line(f[0], f[1], e[0], e[1], { c: C.blue, w: r < 50 ? 5 : 7 }) + h.circ(x, cy, r < 50 ? 4 : 7);
        g += h.text(r < 50 ? x - 66 : x, r < 50 ? cy + 12 : cy - 14, lab, { size: r < 50 ? 34 : 40, fill: C.blue, op: still * c1(Math.abs(r - 50) / 12) });   // 小輪子裡塞不下，字寫在左邊
        const p = pt(x, cy, r, th); g += h.circ(p[0], p[1], 10, { fill: C.no, c: C.paper, w: 3 });
        // 量：直徑一條一條從輪子下緣滑到路底下
        let m = '';
        for (let i = 0; i < 3; i++) {
          const t = E(c1(n - i), 0, 0.9), bx = h.lerp(x - r, X0 + i * du, t), by = gy + 14;
          if (t > 0.01) m += h.g(c1(t * 5), h.rect(bx, by, du, bh, { fill: C.blueL, c: C.blue, w: 2.5 }) + (bh > 34 ? h.text(bx + du / 2, by + bh / 2 + 12, i + 1, { size: 34, fill: C.blue }) : ''));
        }
        if (n > 3.01) m += h.rect(X0 + 3 * du, gy + 14, (n - 3) * du, bh, { fill: C.purL, c: C.pur, w: 2.5 });
        return g + h.g(bars, m);
      };

      let s = '';
      if (v.sec <= 0) {
        const sm = E(v.big, 0, 0.2), u = h.lerp(U1, U2, sm), gy = h.lerp(GY, 88, sm), old = 1 - on(v.big, 0, 0.06);
        // 直徑 10 的輪子（大輪子來的時候縮小、搬到上面那條路）
        if (v.hf < 0.1) {
          const L = PI * D1 * u;
          let g = h.rect(-900, gy, 2440, h.lerp(500, 52, sm), { fill: C.okL }) + wheel(D1, u, gy, E(v.go, 0.03, 0.8), PI * on(v.n, 0, 0.8), h.lerp(42, 28, sm), 1, 1, '10');
          g += pop(410, 104, on(v.ask, 0.25, 0.8), '滾一圈會走多遠？', 40, C.ink, 1 - on(v.go, 0, 0.08));
          g += h.g(on(v.go, 0.82, 0.92) * (1 - on(v.n, 0, 0.06)), h.span(X0, X0 + L, 262, '圓周長', { down: 1, size: 40, c: C.pri }));
          g += pop(X0 + 3.07 * D1 * u - 8, 314, on(v.n, 0.8, 0.9), '多一點', 34, C.pur, old * (1 - on(v.eq, 0, 0.08)));
          g += pop(250, 104, on(v.n, 0.86, 1), '直徑的 3.14 倍', 42, C.ink, 1 - on(v.eq, 0, 0.08));
          g += pop(250, 74, on(v.eq, 0.1, 0.3), '圓周率', 36, C.pur, old) + pop(250, 126, on(v.eq, 0.2, 0.4), '3.14', 52, C.pur, old);
          g += h.g(old, pop(118, 332, on(v.eq, 0.4, 0.55), '10', 46, C.blue) + pop(226, 332, on(v.eq, 0.52, 0.67), '×3.14', 46, C.pur) + pop(430, 332, on(v.eq, 0.75, 0.95), '＝31.4 公分', 46, C.pri));
          g += pop(496, 48, on(v.big, 0.14, 0.22), '10×3.14＝31.4', 33);
          s += h.g(1 - on(v.hf, 0, 0.1), g);
        }
        // 直徑 20（半徑 10）的輪子，跟上面同一個比例
        if (v.big > 0.03) {
          const Y = h.lerp(h.lerp(640, 300, E(v.big, 0.03, 0.2)), GY, E(v.hf, 0, 0.22)), L = PI * D2 * U2, two = v.x2 > 0;
          const roll = two ? 0.5 + 0.5 * E(v.x2, 0.35, 0.75) : v.hf > 0 ? 1 - 0.5 * E(v.hf, 0.2, 0.6) : E(v.big, 0.24, 0.56), dia = two ? E(v.x2, 0.05, 0.25) : 1 - on(v.hf, 0, 0.12);
          let g = h.band(Y, C.okL) + wheel(D2, U2, Y, roll, PI * on(v.big, 0.6, 0.86), 34, 1 - on(v.hf, 0, 0.1), dia, v.hf > 0 && !two ? '' : v.big > 0.18 ? '20' : '');
          g += pop(262, 216, on(v.big, 0.88, 1), '20×3.14＝62.8', 44, C.ink, 1 - on(v.hf, 0, 0.08));
          const no = 1 - on(v.x2, 0, 0.08), mid = X0 + L / 2;
          g += h.text(400, 172, '半徑 10', { size: 36, fill: C.blue, anchor: 'start', op: on(v.hf, 0.58, 0.68) * no });
          g += pop(320, 44, on(v.hf, 0.66, 0.78), '✗ 10×3.14＝31.4', 42, C.no, no);
          g += h.line(Math.max(mid, X0 + L * roll) + 14, Y, X0 + L, Y, { c: C.no, w: 6, dash: '4 14', op: on(v.hf, 0.8, 0.9) * (1 - on(v.x2, 0.6, 0.75)) });
          g += h.g(on(v.hf, 0.7, 0.8) * no, h.span(X0, mid - 6, 262, '31.4 公分', { down: 1, size: 36, c: C.pri })) + h.g(on(v.hf, 0.82, 0.92) * no, h.span(mid + 6, X0 + L, 262, '還差半圈', { down: 1, size: 36, c: C.no }));
          g += pop(240, 48, on(v.x2, 0.1, 0.25), '10×2＝20', 44, C.blue) + pop(240, 118, on(v.x2, 0.76, 0.9), '20×3.14＝62.8', 44);
          g += h.g(on(v.x2, 0.78, 0.9), h.span(X0, X0 + L, 262, '一圈 62.8 公分', { down: 1, size: 40, c: C.pri }));
          s += g;
        }
      } else {
        // 扇形：輪子放大移過來（改成從上面往下看草地），切出右上那一塊；紅點沿著邊走
        const t = E(v.sec, 0, 0.35), cut = E(v.sec, 0.4, 0.6), X = 496, rx = PI * D2 * U2 + X0, cx = h.lerp(rx, SX, t), cy = h.lerp(GY - 72, SY, t), r = h.lerp(72, SR, t), top = [SX, SY - SR], rt = [SX + SR, SY];
        s += h.band(h.lerp(GY, -20, E(v.sec, 0, 0.3)), C.okL) + h.circ(cx, cy, r, { fill: C.paper, c: C.pri, w: 8, op: 1 - 0.4 * cut });
        const w1 = E(v.w1, 0.08, 0.6), w2 = 2 * on(v.w2, 0.05, 0.72), go = v.w1 > 0, gap = on(v.w1, 0.66, 0.8), lost = 1 - on(v.w2, 0, 0.08);
        s += h.g(cut, h.wedge(SX, SY, SR, -90, ANG, { fill: C.priL, c: C.ink, w: 4 }) + arc(SX, SY, SR, -90, ANG, { c: C.pri, w: 8 }) + h.path(`M${SX} ${SY - 20}H${SX + 20}V${SY}`, { c: C.ink, w: 3 }));
        s += pop(SX + 60, SY - 36, on(v.sec, 0.55, 0.68), ANG + '°', 36) + h.g(on(v.sec, 0.6, 0.7), h.text(SX - 14, SY - 24, '10 公分', { size: 34, fill: C.blue, anchor: 'end' }) + h.text(SX + 74, SY + 42, '10 公分', { size: 34, fill: C.blue }));
        s += h.g(1 - on(v.w1, 0, 0.08), pop(X - 40, 158, on(v.sec, 0.62, 0.74), '90°占', 40) + h.pop(X + 52, 158, on(v.sec, 0.68, 0.8), h.frac(0, 0, 1, 4, { size: 42 })) + pop(X, 262, on(v.sec, 0.78, 0.88), '62.8÷4＝15.7', 38));
        s += pop(402, 54, on(v.sec, 0.88, 1), '弧長 15.7', 38, C.pri);
        // 還沒走的兩條半徑：紅虛線
        s += h.g(gap * lost, h.line(...rt, SX, SY, { c: C.no, w: 8, dash: '3 15' }) + h.line(SX, SY, ...top, { c: C.no, w: 8, dash: '3 15' }));
        s += h.g(lost, pop(X, 170, on(v.w1, 0.7, 0.84), '✗', 72, C.no) + pop(X, 242, on(v.w1, 0.8, 0.95), '沒有圍起來', 40, C.no));
        if (go) {
          const pos = w2 <= 0 ? pt(SX, SY, SR, -90 + ANG * w1) : w2 <= 1 ? [h.lerp(rt[0], SX, w2), SY] : [SX, h.lerp(SY, top[1], w2 - 1)];
          s += arc(SX, SY, SR, -90, ANG * w1, { c: C.pri, w: 14 }) + (w2 > 0 ? h.line(...rt, w2 < 1 ? pos[0] : SX, SY, { c: C.blue, w: 9 }) : '') + (w2 > 1 ? h.line(SX, SY, ...pos, { c: C.blue, w: 9 }) : '');
          s += h.text(SX - 14, 38, '起點', { size: 34, anchor: 'end' }) + h.circ(top[0], top[1], 7) + h.circ(pos[0], pos[1], 13, { fill: C.no, c: C.paper, w: 3 });
        }
        s += pop(X, 132, on(v.w2, 0.05, 0.15), '15.7', 44, C.pri) + pop(X, 184, on(v.w2, 0.38, 0.48), '＋10', 44, C.blue) + pop(X, 236, on(v.w2, 0.72, 0.8), '＋10', 44, C.blue) + pop(X, 302, on(v.w2, 0.85, 1), '＝35.7 公分', 46);
      }
      return s;
    },
    prac: [
      { q: '一個扇形的半徑是 8 公分，圓心角是 45 度。它的周長是多少？（圓周率用 3.14）', calc: { f: 'sector-peri', r: 8, a: 45 }, opts: ['6.28 公分', '14.28 公分', '22.28 公分', '19.14 公分'], ans: 2,
        why: '45 度是一圈的 [[1/8]]，弧長＝8×2×3.14÷8＝6.28，再加 2 條半徑：6.28＋8＋8＝22.28（公分）。6.28 只有弧長；14.28 只加了 1 條半徑；19.14 是算圓周長時，半徑忘了×2。' },
      { q: '半徑 6 公分的圓，圓周長是幾公分？（圓周率用 3.14，寫到小數第二位）', calc: { f: 'circ', r: 6 }, fields: [{ suf: '公分', t: 'dec' }], ans: ['37.68'],
        why: '半徑先×2 變成直徑：6×2＝12，12×3.14＝37.68（公分）。寫 18.84 是忘了×2，只算到半圈。' },
      { q: '腳踏車的輪子直徑是 50 公分，在地上滾 3 圈，會前進幾公分？（圓周率用 3.14）', calc: { f: 'roll', d: 50, n: 3 }, fields: [{ suf: '公分', t: 'num' }], ans: [471],
        why: '滾 1 圈是 50×3.14＝157，3 圈是 157×3＝471（公分）。寫 157 是只滾 1 圈；寫 942 是把直徑又多×2 了。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AA = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
