/* anim/B.js — 🎬 B 拼大找公倍、切小找公因（26×13 木板拼正方形最短邊 26；60×40 的布剪最大正方形 20；22、33 的公倍數 66、132、198）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：木板疊成方桌面、剪刀剪手帕、兩座積木塔比高度。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const T = [26, 13], P = [60, 40], SQ = 20, CM = [66, 132, 198];
  const FL = 330, GY = 370, TU = 36 / 22;   // 地板；積木塔的地面；塔 1 單位＝幾 px（22 高 36、33 高 54）
  const S = {
    id: 'B', title: '拼大找公倍、切小找公因', icon: '🧱', H: 392, look: 2,
    key: { tile: T, side: 26, paper: P, sq: SQ, cuts: 3, pieces: 6, a: 22, b: 33, cm: CM },   // 動畫裡標的數字（test 用暴力法對）
    v0: { L: 0, b2: 0, R: 0, cut: 0, motto: 0, sc: 0, ka: 0, kb: 0, hit: 0 },
    steps: [
      { t: '一塊 26×13 的長木板，要拼成正方形桌面。邊長最短是多少？', v: { L: 1 } },
      { t: '邊長要同時是 26 和 13 的倍數。再拼一塊，26×26 就是正方形！', v: { b2: 1 }, ms: 1500, lin: ['b2'] },
      { t: '一塊 60×40 的布，要剪成一樣大的正方形手帕、不剩布。邊長最大是多少？', v: { R: 1 } },
      { t: '邊長要能整除 60，也要能整除 40。一刀刀剪，剪成 20×20 最大！', v: { cut: 3 }, ms: 3000, lin: ['cut'] },
      { t: '記住口訣：拼成大的找公倍，切成小的找公因。', v: { motto: 1 }, ms: 2400, lin: ['motto'] },
      { t: '換 22 和 33。兩排倍數一起往上數，兩排都有的就是公倍數。', v: { sc: 1, ka: 9, kb: 6 }, ms: 3000, lin: ['sc', 'ka', 'kb'] },
      { t: '66、132、198 都是公倍數。用 33×22 的木板拼正方形，最短邊長就是 66！', v: { hit: 1 }, ms: 3000, lin: ['hit'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, part = (x, a, b) => c1((x - a) / (b - a)), txt = (s, size, fill) => h.text(0, 0, s, { size, fill });
      // 木板：左上角 (x, y)，兩條木紋
      const board = (x, y, w, t) => h.rect(x, y, w, t, { fill: C.priL, c: C.ink, w: 4, rx: 6 }) + h.path(`M${x + w * 0.08} ${y + t * 0.2}H${x + w * 0.5}M${x + w * 0.55} ${y + t * 0.82}H${x + w * 0.92}`, { c: C.pri, w: 3 });
      // 布：左上角 (x, y)、1 單位＝u px；cut＝剪到第幾刀，剪開的地方才有邊線、才分開 gap
      const cloth = (x, y, u, cut, gap, dot) => {   // dot＝圓點的透明度
        const q = SQ * u, f = [0, 1, 2].map(j => part(cut, j, j + 0.6)), g = [0, 1, 2].map(j => gap * part(cut, j + 0.6, j + 0.75));
        const px = c => x + q * c + (c > 0 ? g[0] : 0) + (c > 1 ? g[1] : 0), py = r => y + q * r + (r ? g[2] : 0), o = { w: 4 };
        let a = '', b = '';
        for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) {
          const X = px(c), Y = py(r), dn = k => q * c1(k * 2 - r), lf = q * c1(f[2] * 3 - 2 + c);   // 直的由上往下剪，橫的由右往左剪
          a += h.rect(X, Y, q + (c < 2 && !g[c] ? 1 : 0), q + (!r && !g[2] ? 1 : 0), { fill: C.purL });
          [0.25, 0.75].forEach(i => [0.25, 0.75].forEach(k => { a += h.circ(X + q * i, Y + q * k, q * 0.045, { fill: C.pur, op: dot }); }));
          const L = c ? dn(f[c - 1]) : q, R = c < 2 ? dn(f[c]) : q, T = r ? lf : q, B = r ? q : lf;
          if (L) b += h.line(X, Y, X, Y + L, o); if (R) b += h.line(X + q, Y, X + q, Y + R, o);
          if (T) b += h.line(X + q, Y, X + q - T, Y, o); if (B) b += h.line(X + q, Y + q, X + q - B, Y + q, o);
        }
        return { s: a + (cut > 0 ? b : h.rect(x, y, 3 * q, 2 * q, { c: C.ink, w: 4 })), f, px, py, q };
      };
      const scissors = (x, y, deg) => h.g(1, h.path('M-13 -44L5 8M13 -44L-5 8', { c: C.ink, w: 7 }) + h.circ(-16, -56, 12, { fill: C.paper, c: C.no, w: 6 }) + h.circ(16, -56, 12, { fill: C.paper, c: C.no, w: 6 }), `translate(${x} ${y}) rotate(${deg})`);
      // 地板 → 換成桌面俯看（整片）→ 積木塔的地面
      let s = h.band(v.sc > 0 ? GY : h.lerp(FL, -80, v.R), C.blueL);

      // ── 一：木板往上疊，26×26 就是正方形
      const w = T[0] * 9, t = T[1] * 9, x0 = 80, on1 = c1(1 - 3 * v.R), y2 = h.lerp(-150, FL - 2 * t, 1 - Math.pow(1 - part(v.b2, 0, 0.5), 2));
      let a = board(x0, FL - t, w, t) + h.text(x0 + w / 2, FL + 42, '26', { size: 38 }) + h.text(x0 - 32, FL - t / 2 + 13, '13', { size: 38 });
      if (v.b2 > 0) a += board(x0, y2, w, t) + h.pop(x0 - 32, y2 + t / 2, part(v.b2, 0.6, 0.8), h.text(0, 13, '13', { size: 38 }));
      a += h.pop(x0 + w + 34, FL - t + 14, part(v.b2, 0.5, 0.7), txt('26', 42, C.ok));
      // 右邊：想做的方桌
      a += h.path('M418 270V326M562 270V326M446 240V300M534 240V300', { c: C.ink, w: 9 }) + h.path('M400 268L436 218H544L580 268Z', { fill: C.priL, c: C.ink, w: 4 });
      a += h.text(490, 110, '正方形桌面', { size: 36, op: 1 - 4 * v.b2 }) + h.text(490, 170, '邊長？', { size: 44, fill: C.pri, op: 1 - 4 * v.b2 });
      a += h.pop(490, 160, part(v.b2, 0.7, 1), txt('最短 26', 52, C.ok));
      s += h.g(v.L * on1, a);

      // ── 二：剪刀一刀一刀剪，剪開就分開
      const on2 = part(v.R, 0.35, 1) * c1(1 - 8 * v.motto), D = cloth(76, 92, 5.6, v.cut, 12, 1 - part(v.cut, 2.55, 2.7));   // 寫 20×20 之前先收掉圓點
      let b = D.s + h.text(244, 76, '60', { size: 38 }) + h.text(42, 92 + D.q + 13, '40', { size: 38 });
      for (let i = 0; i < 6; i++) b += h.pop(D.px(i % 3) + D.q / 2, D.py(i / 3 | 0) + D.q / 2 + 12, part(v.cut, 2.7 + i * 0.03, 2.8 + i * 0.03), txt('20×20', 32, C.pur));
      D.f.forEach((f, j) => { if (f > 0 && f < 1) b += j < 2 ? scissors(D.px(j) + D.q, 92 + 2 * D.q * f, 0) : scissors(D.px(2) + D.q - (D.px(2) + D.q - 76) * f, 92 + D.q, 90); });
      const ask = c1(1 - 3 * v.cut);
      b += h.g(ask, h.text(538, 110, '正方形手帕', { size: 34 }) + h.text(538, 166, '邊長？', { size: 44, fill: C.pur }) + h.g(1, h.rect(-46, -46, 92, 92, { fill: C.purL, c: C.ink, w: 4, rx: 6 }) + h.rect(-32, -32, 64, 64, { c: C.pur, w: 3, dash: '7 7' }), 'translate(538 250) rotate(-8)'));
      b += h.pop(538, 190, part(v.cut, 2.8, 2.95), txt('最大', 46, C.ok)) + h.pop(538, 250, part(v.cut, 2.85, 3), txt('20', 60, C.ok));
      s += h.g(on2, b);

      // ── 口訣：左邊拼起來、右邊切開來，同時對照
      const m = v.motto, bw = T[0] * 7, bt = T[1] * 7, ap = 34 * (1 - part(m, 0.35, 0.6));
      s += h.g(part(m, 0.1, 0.2) * c1(1 - 12 * v.sc), board(160 - bw / 2, 160 - ap, bw, bt) + board(160 - bw / 2, 160 + bt + ap, bw, bt) + cloth(362, 172, 3.6, m < 0.65 ? 0 : 3 * part(m, 0.65, 0.95), 14).s +
        h.pop(160, 58, part(m, 0.12, 0.27), txt('拼成大的', 40)) + h.pop(160, 110, part(m, 0.45, 0.6), txt('找公倍', 46, C.pri)) + h.pop(480, 58, part(m, 0.55, 0.7), txt('切成小的', 40)) + h.pop(480, 110, part(m, 0.8, 0.95), txt('找公因', 46, C.pur)));

      // ── 三：22 和 33 各疊一座塔，一樣高的地方就是公倍數
      const mv = part(v.hit, 0, 0.2), xa = h.lerp(155, 28, mv), xb = h.lerp(340, 196, mv), W = 140;
      const lit = val => CM.indexOf(val) < 0 ? 0 : part(v.hit, 0.2 + CM.indexOf(val) * 0.1, 0.3 + CM.indexOf(val) * 0.1);
      const tower = (step, k, x, bg, col) => {
        let o = '';
        for (let j = 1; j <= Math.ceil(k - 1e-6); j++) {
          const val = step * j, fr = c1(k - j + 1), y = GY - val * TU - 50 * (1 - fr), g = lit(val) > 0.5;
          o += h.g(fr * (g ? 1 : 1 - 0.65 * part(v.hit, 0.2, 0.5)), h.rect(x, y,   // 不是公倍數的變淡
 W, step * TU, { fill: g ? C.okL : bg, c: C.ink, w: 3.5, rx: 6 }) + h.text(x + W / 2, y + step * TU / 2 + 12, val, { size: 32, fill: g ? C.ok : col }));
        }
        return o;
      };
      const go = part(v.sc, 0.1, 1);   // 舊圖收完才開始疊
      let M = tower(22, Math.min(v.ka, 9 * go), xa, C.blueL, C.blue) + tower(33, Math.min(v.kb, 6 * go), xb, C.purL, C.pur);
      CM.forEach(c => { M += h.line(xa, GY - c * TU, xa + (xb + W - xa) * lit(c), GY - c * TU, { c: C.ok, w: 6, op: lit(c) }); });
      M += h.g(1 - 2 * mv, h.text(78, 190, '22', { size: 52, fill: C.blue }) + h.text(78, 234, '的倍數', { size: 36, fill: C.blue }) + h.text(562, 190, '33', { size: 52, fill: C.pur }) + h.text(562, 234, '的倍數', { size: 36, fill: C.pur }));
      // 33×22 的木板拼成 66×66
      const u = 3.1;
      for (let i = 0; i < 6; i++) { const p = part(v.hit, 0.5 + i * 0.06, 0.58 + i * 0.06), r = i / 2 | 0; if (p > 0) M += h.g(p, board(404 + (i % 2) * 33 * u, GY - (r + 1) * 22 * u - 40 * (1 - p), 33 * u, 22 * u)); }
      M += h.pop(404 + 33 * u, GY - 66 * u - 14, part(v.hit, 0.86, 0.94), txt('66', 38)) + h.pop(372, GY - 33 * u + 13, part(v.hit, 0.86, 0.94), txt('66', 38)) + h.pop(506, 78, part(v.hit, 0.9, 1), txt('最短 66', 50, C.ok));
      return s + h.g(part(v.sc, 0.09, 0.14), M);
    },
    prac: [
      { q: '用長 14 公分、寬 10 公分的長方形磚拼成正方形，正方形的邊長最短是幾公分？', calc: { f: 'lcm', a: 14, b: 10 }, fields: [{ lab: '最短邊長', suf: '公分' }], ans: [70],
        why: '拼成大的找公倍：邊長要同時是 14 和 10 的倍數。14 的倍數 14、28、42、56、70，70 也是 10 的倍數 → 70 公分。' },
      { q: '一張長 42 公分、寬 30 公分的紙，剪成一樣大的正方形，沒有剩下。正方形的邊長最大是幾公分？', calc: { f: 'gcd', a: 42, b: 30 }, fields: [{ lab: '最大邊長', suf: '公分' }], ans: [6],
        why: '切成小的找公因：邊長要能整除 42 也能整除 30。公因數有 1、2、3、6，最大是 6 公分。' },
      { q: '18 和 30 的公倍數中，最小的三個是多少？（由小到大）', calc: { f: 'cm', a: 18, b: 30, n: 3 }, fields: [{ lab: '第 1 個' }, { lab: '第 2 個' }, { lab: '第 3 個' }], ans: [90, 180, 270],
        why: '18 的倍數：18、36、54、72、90……；30 的倍數：30、60、90……。兩排都有的第一個是 90，再來是 180、270。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.B = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
