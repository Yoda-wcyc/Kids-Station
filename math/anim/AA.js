/* anim/AA.js — 🎬 AA 圓周長：滾一圈有多長（六上單元六）：直徑 10 的輪子滾一圈，拿直徑去量是 3 條多一點；半徑忘了×2 只滾半圈；扇形周長＝弧＋2 條半徑。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const PI = 3.14, D1 = 10, D2 = 20, R = D2 / 2, ANG = 90;     // 國小圓周率用 3.14；R＝大輪子的半徑，後面的扇形也用它
  const X0 = 90, U1 = 14.4, U2 = 7.2;                          // 起點；1 公分畫幾格（先大，兩個輪子一起看時縮小，兩個用同一個比例）
  const SX = 170, SY = 232, SR = 150;                          // 扇形的圓心和半徑
  const S = {
    id: 'AA', title: '圓周長：滾一圈有多長', icon: '🛞', H: 404,
    key: { pi: PI, d1: D1, d2: D2, r: R, ang: ANG, c1: 31.4, c2: 62.8, arc: 15.7, peri: 35.7, u1: U1, u2: U2, x0: X0 },
    // roll、b2＝小、大輪子滾多少；n＝拿幾條直徑去量；sm＝縮小；hf＝大輪子退回半圈；w＝沿著扇形走（1 弧、2、3 兩條半徑）
    v0: { a: 1, ask: 0, roll: 0, way: 0, n: 0, eq: 0, sm: 0, b: 0, b2: 0, big: 0, hf: 0, x2: 0, sec: 0, arc: 0, w: 0, wr: 0, sum: 0 },
    steps: [
      { t: '輪子的直徑是 10 公分，外圈貼了橘色膠帶，貼地的地方點一個紅點。滾一圈會走多遠？', v: { ask: 1 } },
      { t: '紅點又碰到地上，剛好滾一圈。膠帶全部貼到地上，走過的路就是圓周長。', v: { ask: 0, roll: 1, way: 1 }, ms: 3000, lin: ['roll'] },
      { t: '拿直徑來量：1 條、2 條、3 條，還多一點點。圓周長大約是直徑的 3.14 倍。', v: { way: 0, n: PI }, ms: 3000, lin: ['n'] },
      { t: '3.14 這個數叫圓周率。圓周長＝直徑×3.14，10×3.14＝31.4 公分。', v: { eq: 1 } },
      { t: '換直徑 20 公分的大輪子。一樣是 3 條直徑多一點，20×3.14＝62.8 公分。', v: { eq: 0, sm: 1, b: 1, b2: 1, big: 1 }, ms: 4200, lin: ['b2'] },
      { t: '題目只說半徑 10 公分時要小心！直接算 10×3.14＝31.4，輪子只滾了半圈。', v: { a: 0, big: 0, hf: 1 }, ms: 1800 },
      { t: '半徑要先×2 變成直徑：10×2＝20，20×3.14＝62.8 公分，這樣才是一圈。', v: { hf: 0, x2: 1 }, ms: 1800 },
      { t: '從這個圓切出 90 度的扇形。90 度是一圈的 [[1/4]]，弧長是 62.8÷4＝15.7 公分。', v: { b: 0, x2: 0, sec: 1, arc: 1 } },
      { t: '扇形的周長只有 15.7 公分嗎？不對，只走弧還沒回到起點，沒有圍起來！', v: { arc: 0, w: 1, wr: 1 }, ms: 2000, lin: ['w'] },
      { t: '再走 2 條半徑，才會回到起點。周長＝15.7＋10＋10＝35.7 公分。', v: { wr: 0, w: 3, sum: 1 }, ms: 2400, lin: ['w'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), rad = Math.PI / 180;
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (x, y, w, s, fill, c, size) => h.rect(x - w / 2, y, w, 50, { fill, c, rx: 12 }) + T(x, y + 35, s, size || 28);
      const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * rad), cy + r * Math.sin(a * rad)];
      const arc = (cx, cy, r, a0, sw, o) => { if (sw < 0.5) return ''; if (sw > 359.5) return h.circ(cx, cy, r, Object.assign({ fill: 'none' }, o)); const p = pt(cx, cy, r, a0), q = pt(cx, cy, r, a0 + sw); return h.path(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${sw > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, o); };

      // 一個輪子：在 gy 的地上從 X0 往右滾 roll 圈，下面拿 n 條直徑去量。rd＝只標半徑
      const wheel = (d, u, gy, roll, n, bh, nop, rd) => {
        const du = d * u, r = du / 2, x = X0 + PI * du * roll, cy = gy - r, th = 90 + 360 * roll, near = Math.min(roll, Math.abs(roll - 0.5), 1 - roll);
        let g = h.line(20, gy + 7, 620, gy + 7, { c: C.ink, w: 2 });
        if (roll > 0.002) g += h.line(X0, gy, x, gy, { c: C.pri, w: 8 });
        g += h.circ(x, cy, r, { fill: C.paper, c: C.mute, w: 3 }) + arc(x, cy, r, th, 360 * (1 - roll), { c: C.pri, w: 8 });
        const e = pt(x, cy, r - 4, th + 90), f = pt(x, cy, r - 4, th - 90);
        g += h.line(rd > 0.5 ? x : f[0], rd > 0.5 ? cy : f[1], e[0], e[1], { c: C.blue, w: 4 }) + h.circ(x, cy, 4);
        g += T(x, cy - 12, r < 50 ? d : rd > 0.5 ? `半徑 ${d / 2}` : `直徑 ${d}`, r < 50 ? 22 : 24, { op: c1(1 - near * 12) });
        const p = pt(x, cy, r, th); g += h.circ(p[0], p[1], 9, { fill: C.no, c: C.paper, w: 2 });
        // 量：直徑一條一條搬下來
        let m = '';
        for (let i = 0; i < 3; i++) { const t = c1(n - i); if (t > 0.01) m += h.g(c1(t * 3), h.rect(h.lerp(x - r, X0 + i * du, t), h.lerp(cy - bh / 2, gy + 16, t), du, bh, { fill: C.blueL, c: C.blue, w: 2.5 }) + T(h.lerp(x, X0 + (i + 0.5) * du, t), h.lerp(cy - bh / 2, gy + 16, t) + bh / 2 + 8, du > 100 ? `第 ${i + 1} 條` : i + 1, 22)); }
        if (n > 3.01) m += h.rect(X0 + 3 * du, gy + 16, (n - 3) * du, bh, { fill: C.purL, c: C.pur, w: 2.5 });
        return g + h.g(nop, m);
      };

      let s = '';
      // 直徑 10 的輪子
      const u = h.lerp(U1, U2, v.sm), gy = h.lerp(232, 104, v.sm), end = X0 + PI * D1 * u, o1 = c1(1 - v.sm * 3);
      let g = wheel(D1, u, gy, v.roll, v.n, h.lerp(36, 28, v.sm), 1, 0);
      g += h.g(half(v.ask), T(410, 130, '滾一圈，', 30) + T(410, 172, '會走多遠？', 30));
      g += h.span(X0, end, 264, '滾 1 圈＝圓周長', { down: 1, size: 28, op: half(v.way) });
      g += h.g(c1((v.n - 3.07) * 15) * o1, T(X0 + 3.07 * D1 * u, 314, '多一點點', 24, { fill: C.pur }) + T(275, 120, '3 條直徑，', 28) + T(275, 158, '還多一點點', 28));
      g += h.g(half(v.eq), box(320, 334, 430, '10×3.14＝31.4（公分）', C.priL, C.pri, 30));
      g += h.g(half(v.sm), T(500, 56, '直徑 10 公分', 24) + T(500, 92, '10×3.14＝31.4', 26));
      s += h.g(half(v.a), g);

      // 直徑 20（半徑 10）的輪子，跟上面同一個比例
      if (v.b > 0.01) {
        const roll = c1(v.b2 / 0.6) * (1 - v.hf * 0.5), n = PI * c1((v.b2 - 0.6) / 0.4), Y = 306, rd = v.a < 0.5 ? 1 : 0, L = PI * D2 * U2;
        g = wheel(D2, U2, Y, roll, n, 28, c1(1 - v.hf * 2), rd);
        g += h.g(v.b2 > 0.95 ? half(v.big) : 0, T(275, 214, '直徑 20 公分', 24) + T(275, 252, '20×3.14＝62.8', 28) + T(320, 388, '圓變大了，一樣是直徑的 3.14 倍', 26));
        const hf = half(v.hf);
        g += h.line(X0 + L / 2 + 8, Y, X0 + L, Y, { c: C.no, w: 4, dash: '10 10', op: hf });
        g += h.g(hf, h.rect(120, 18, 400, 100, { fill: C.noL, c: C.no, rx: 12 }) + T(320, 58, '✗ 10×3.14＝31.4', 30, { fill: C.no }) + T(320, 98, '半徑忘了×2', 26) + T(498, 270, '還差半圈', 26, { fill: C.no }) + h.span(X0, X0 + L / 2, 334, '31.4 公分', { down: 1, size: 26 }));
        g += h.g(half(v.x2), h.rect(120, 18, 400, 100, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 58, '10×2＝20', 30) + T(320, 98, '20×3.14＝62.8（公分）', 28) + T(275, 230, '剛好一圈', 28) + T(320, 388, '半徑×2＝直徑', 26));
        s += h.g(half(v.b), g);
      }

      // 扇形：從正上方順時針 90 度；沿著邊走一圈
      if (v.sec > 0.01) {
        const top = [SX, SY - SR], rt = [SX + SR, SY], w = v.w, wk = w > 0.01, pos = w <= 1 ? pt(SX, SY, SR, -90 + ANG * w) : w <= 2 ? [h.lerp(rt[0], SX, w - 1), SY] : [SX, h.lerp(SY, top[1], w - 2)];
        g = h.circ(SX, SY, SR, { fill: 'none', c: C.mute, w: 2, op: c1(v.arc + 0.35) }) + h.wedge(SX, SY, SR, -90, ANG, { fill: C.priL, c: C.ink, w: 3 });
        g += h.path(`M${SX} ${SY - 24}H${SX + 24}V${SY}`, { c: C.ink, w: 2 }) + T(SX + 54, SY - 34, ANG + '°', 24);
        g += T(SX - 14, SY - 66, '10 公分', 24, { anchor: 'end' }) + T(SX + 78, SY + 38, '10 公分', 24);
        g += arc(SX, SY, SR, -90, ANG * v.arc, { c: C.pri, w: 8 }) + T(296, 116, '弧長 15.7', 24, { anchor: 'start', op: Math.max(half(v.arc), c1(w * 3 - 2)) });
        if (wk) g += arc(SX, SY, SR, -90, ANG * c1(w), { c: C.pri, w: 9 }) + (w > 1 ? h.line(...rt, w < 2 ? pos[0] : SX, SY, { c: C.blue, w: 9 }) : '') + (w > 2 ? h.line(SX, SY, ...pos, { c: C.blue, w: 9 }) : '') + T(SX, SY - SR - 16, '起點', 24) + h.circ(top[0], top[1], 6) + h.circ(pos[0], pos[1], 11, { fill: C.no, c: C.paper, w: 2 });
        const X = 494;
        g += h.g(half(v.arc) * half(v.sec), T(X, 178, '一圈是 62.8 公分', 26) + T(X - 30, 246, '90 度占', 26) + h.frac(X + 52, 238, 1, 4, { size: 28 }) + box(X, 300, 250, '62.8÷4＝15.7', C.priL, C.pri, 28));
        g += h.g(half(v.wr), h.rect(X - 125, 168, 250, 104, { fill: C.noL, c: C.no, rx: 12 }) + T(X, 210, '✗ 只有 15.7', 28, { fill: C.no }) + T(X, 252, '還沒回到起點', 26));
        g += h.g(half(v.sum), T(X, 178, '周長＝弧長＋2 條半徑', 24) + box(X, 204, 250, '15.7＋10＋10', C.priL, C.pri, 28) + T(X, 300, '＝35.7（公分）', 30));
        s += h.g(half(v.sec), g);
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
