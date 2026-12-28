/* anim/CR.js — 🎬 CR 外角（八下 3-1）：外角＋70＝180、65＋45＋70＝180，兩邊都拿掉 70 → 外角＝65＋45；加錯旁邊的角會多出一塊；倒過來求 70 度；五邊形切 3 塊 540 度，從中間切要扣 360；(n−2)×180；正五邊形 108、正六邊形 120。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：角是實心色塊，搬過去就看得出剛好放滿；五邊形切開、拉開。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const RAD = Math.PI / 180, go = (p, a, r) => [p[0] + r * Math.cos(a * RAD), p[1] + r * Math.sin(a * RAD)];   // a＝SVG 角度：0 右、−90 上
  // 底邊在下，左右兩個角是 b、c 度的三角形；C 往右延長出外角
  const tri = (b, c, x, y, len) => { const k = len * Math.sin(c * RAD) / Math.sin((b + c) * RAD); return { a: 180 - b - c, b, c, B: [x, y], C: [x + len, y], A: go([x, y], -b, k) }; };
  const T1 = tri(65, 70, 110, 300, 205), T2 = tri(50, 60, 80, 310, 290);
  const O5 = [320, 166], P5 = [[-90, 146], [-18, 170], [52, 150], [128, 150], [198, 170]].map(([a, r]) => go(O5, a, r));   // 五邊形（邊不一樣長）和裡面的一點
  const reg = (n, cx, cy, R) => Array.from({ length: n }, (_, i) => go([cx, cy], -90 + 360 / n * i, R));
  const ROW = [4, 5, 6, 7].map((n, i) => reg(n, 85 + 157 * i, 96, 70)), REG = [reg(5, 165, 160, 128), reg(6, 475, 160, 128)];
  const S = {
    id: 'CR', title: '外角：剩下兩個角的和', icon: '🔺', H: 390, look: 2,
    key: { T1, T2, O5, P5, ROW, REG },
    v0: { p: 0 },   // p＝演到第幾步，每個東西什麼時候出現、走到哪都從 p 算
    steps: [
      { t: '三角形的三個角是 65、45、70 度。把 70 度那邊的底邊延長出去，多出來的這個角叫外角。', v: { p: 1 }, ms: 3400, lin: ['p'] },
      { t: '外角和 70 度排成一直線，加起來 180 度，所以外角是 180−70＝110 度。', v: { p: 2 }, ms: 2400, lin: ['p'] },
      { t: '三個內角加起來也是 180 度。兩個 180 度裡都有 70 度，把它拿掉。', v: { p: 3 }, ms: 4200, lin: ['p'] },
      { t: '剩下的一定一樣：外角＝65＋45＝110，就是不相鄰的那兩個角的和。這是推出來的，不是看起來像。', v: { p: 4 }, ms: 3600, lin: ['p'] },
      { t: '錯法：拿旁邊的 70 去加，70＋65＝135，多出一塊。旁邊那個角是跟外角合成 180 的。', v: { p: 5 }, ms: 3600, lin: ['p'] },
      { t: '倒過來用：外角 120 度，不相鄰的一個內角 50 度，另一個就是 120−50＝70 度。', v: { p: 6 }, ms: 4600, lin: ['p'] },
      { t: '換五邊形。從同一個頂點切，切成 3 個三角形，內角和是 180×3＝540 度。', v: { p: 7 }, ms: 4000, lin: ['p'] },
      { t: '錯法：從中間的點切，有 5 個三角形，是 900 度？中間一圈 360 度不是五邊形的角，要扣掉，還是 540。', v: { p: 8 }, ms: 5000, lin: ['p'] },
      { t: 'n 邊形從一個頂點切，可以切成 n−2 個三角形，所以內角和是 (n−2)×180 度。', v: { p: 9 }, ms: 4600, lin: ['p'] },
      { t: '正多邊形每個角一樣大。正五邊形 540÷5＝108 度，正六邊形 720÷6＝120 度。', v: { p: 10 }, ms: 4000, lin: ['p'] }
    ],
    draw(v, h) {
      const C = h.C, on = (x, a, b) => h.clamp01((x - a) / (b - a)), E = (x, a, b) => { const k = on(x, a, b); return k * k * (3 - 2 * k); };
      const N = Math.max(1, Math.ceil(v.p - 1e-9)), now = v.p - N + 1, out = [6, 7, 9, 10].includes(N) ? 0 : 1 - on(now, 0, 0.04);   // 第 N 步演到 now（0～1）；上一步的東西先退場，換場的那幾步直接切過去
      const pop = (x, y, k, s, z, c) => h.pop(x, y, k, h.text(0, z * 0.36, s, { size: z, fill: c }));   // (x, y)＝字的正中央
      const dark = h.T.on, blu = [C.blue, C.paper], grn = [C.ok, dark], org = [C.pri, dark], pur = [C.pur, C.paper], red = [C.no, dark], RW = 56;   // [色塊, 疊在上面的字]
      const wd = (p, a0, sw, o, op, r) => sw > 0 && op !== 0 ? h.wedge(p[0], p[1], r || RW, a0, sw, { fill: o[0], c: C.ink, w: 4, op }) : '';
      const lb = (p, a, s, k, c, r) => { const q = go(p, a, r || 88); return pop(q[0], q[1], k, s, 32, c); };   // 度數寫在色塊外面
      const fly = (p, q, a0, a1, sw, t, o, r) => wd(h.mix(p, q, t), h.lerp(a0, a1, t), sw, o, 1, r);   // 色塊搬過去：只平移、旋轉
      const cut = P => P.slice(2).map((_, i) => [P[0], P[i + 1], P[i + 2]]);   // 從第一個頂點切
      const shape = (P, fill) => h.poly(P, { fill: fill || 'none', c: C.ink, w: 6 }), ray = c => h.line(c[0], c[1], 1540, c[1], { w: 6 }), fact = (y, k, s, z, c) => pop(320, y, k, s, z || 42, c);

      // 第 1～5 步：65、45、70 度的三角形
      const ext = (n, t) => {
        const { A, B, C: c, a, b, c: cc } = T1, e = 180 - cc, is = (m, x, y) => n > m ? 1 : n < m ? 0 : on(t, x, y);   // 第 m 步 x～y 的進度，之後一直是 1
        const f1 = n > 4 ? 1 : n < 4 ? 0 : E(t, 0.04, 0.32), f2 = n > 4 ? 1 : n < 4 ? 0 : E(t, 0.36, 0.64), w = n < 5 ? 0 : E(t, 0.12, 0.5), big = n < 5 ? RW : h.lerp(RW, 90, E(t, 0, 0.12)), k = E(t, 0.42, 0.66);
        let g = shape([A, B, c], C.paper) + (n > 1 ? ray(c) : k > 0 ? h.line(c[0], c[1], c[0] + 340 * k, c[1], { w: 6 }) : '');
        g += wd(B, -b, b, blu, is(1, 0.04, 0.08)) + wd(A, cc, a, grn, is(1, 0.14, 0.18)) + wd(c, -180, cc, org, is(1, 0.24, 0.28)) + (n < 4 || f2 < 1 ? wd(c, -e, e, pur, is(1, 0.7, 0.76)) : '');
        g += (f1 > 0 ? fly(B, c, -b, -b, b, f1, blu, big) : '') + (f2 > 0 && n < 5 ? fly(A, c, cc, cc - 180, a, f2, grn) : '') + (w > 0 ? fly(c, c, -180, -180 + a, cc, w, red, big) : '');
        if (n === 5) g += h.seg(c, h.mix(c, A, 0.62), { w: 6 }) + (w > 0.99 ? h.g(on(t, 0.52, 0.56), h.wedge(c[0], c[1], 90, -180 + a, b + cc - e, { fill: C.paper, c: C.no, w: 8 }) + [36, 52, 68].map(r => h.seg(go(c, -180 + a, r), go(c, -e, r + 16), { c: C.no, w: 5 })).join('')) : '');   // 超過的那一塊：紅粗框加斜線
        g += pop(B[0] + 28, 322, is(1, 0.07, 0.13), b + '°', 32, C.blue) + lb(A, cc + a / 2, a + '°', is(1, 0.17, 0.23), C.ok, 94) + pop(c[0] - 30, 322, is(1, 0.27, 0.33), cc + '°', 32, C.pri);   // 底邊兩個角的度數寫在線下面，才不會擠
        if (n < 3) g += n > 1 ? lb(c, -e / 2, e + '°', is(2, 0.7, 0.8), C.pur, 104) : lb(c, -e / 2, '外角', on(t, 0.78, 0.9), C.pur, 104);
        if (n > 3) g += lb(c, -b / 2, b + '°', is(4, 0.3, 0.38), C.blue, big + 40) + (n < 5 ? lb(c, -b - a / 2, a + '°', on(t, 0.62, 0.7), C.ok, 98) : lb(c, -b - 6, cc + '°', on(t, 0.48, 0.56), C.no, 118));
        if (n === 2) {   // 半圈的弧：外角和 70 度排成一直線
          const z = 180 * E(t, 0.06, 0.42), q = go(c, -z, 146);
          g += (z > 0 ? h.path(`M${c[0] + 146} ${c[1]}A146 146 0 0 0 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, { c: C.pri, w: 6 }) : '') + pop(480, 150, on(t, 0.34, 0.44), '180°', 46, C.pri) + (t < 0.7 ? lb(c, -e / 2, '外角', 1, C.pur, 104) : '') + fact(367, on(t, 0.52, 0.64), '180°−70°＝110°', 46, C.pur);
        }
        // 兩條 180 度的長條，一起拿掉 70；第 4 步先往上讓路，搬過來的角才不會穿過去
        if (n === 3 || n === 4) {
          const q = 1.8, x0 = 296, up = n > 3 ? E(t, 0.04, 0.12) : 0, y1 = 46 - 34 * up, y2 = 158 - 88 * up, ck = n > 3 ? 1 : E(t, 0.58, 0.76), kk = i => n > 3 ? 1 : on(t, 0.06 + i * 0.09, 0.13 + i * 0.09);
          const seg = (i, d0, d, y, s, o) => h.pop(x0 + (d0 + d / 2) * q, y + 24, kk(i), h.rect(-d * q / 2, -24, d * q, 48, { fill: o[0], c: C.ink, w: 4 }) + h.text(0, 12, s, { size: 32, fill: o[1] }));
          const gone = (i, y) => (ck > 0.5 ? h.rect(x0 + 110 * q, y, 70 * q, 48, { c: C.mute, w: 3, dash: '8 7' }) : '') + (ck < 1 ? h.g(1 - ck, seg(i, 110, 70, y, '70°', org), `translate(${20 * ck} 0)`) : '');
          g += (n < 4 ? h.text(x0, 34, '三個內角：180°', { size: 32, anchor: 'start', op: kk(0) }) + h.text(x0, 146, '外角和 70°：180°', { size: 32, anchor: 'start', op: kk(3) }) : '') + seg(0, 0, 65, y1, '65°', blu) + seg(1, 65, 45, y1, '45°', grn) + gone(2, y1) + seg(3, 0, 110, y2, '外角', pur) + gone(4, y2);
          if (n < 4) g += fact(367, on(t, 0.8, 0.9), '都拿掉 70°，剩下的一樣長', 38);
          else g += fact(367, on(t, 0.72, 0.84), '外角＝65°＋45°＝110°', 46, C.ok);
        }
        if (n === 5) g += pop(466, 48, on(t, 0.04, 0.12), '外角＝70°＋65° ✗', 38, C.no) + pop(490, 104, on(t, 0.5, 0.58), '135°，多出一塊', 38, C.no) + h.arrow([352, 118], h.mix([352, 118], [268, 210], on(t, 0.58, 0.68)), { c: C.no, w: 6, s: 17 }) + fact(367, on(t, 0.72, 0.84), '外角＋旁邊的 70°＝180°', 42, C.pri);
        return g;
      };

      // 第 6 步：外角 120 裡放掉 50，剩下的搬回上面
      const back = t => {
        const { A, B, C: c, a, b, c: cc } = T2, e = 180 - cc, m = E(t, 0, 0.1), f = E(t, 0.34, 0.54), r = E(t, 0.64, 0.84), at = k => h.mix(T1[k], T2[k], m), S1 = on(t, 0.1, 0.16), arc = go(c, -e, 128);
        let g = shape([at('A'), at('B'), at('C')], C.paper) + ray(at('C'));
        g += (S1 > 0 ? wd(c, -e, e, f < 1 ? pur : grn, S1 * (r > 0 ? 0 : 1)) : '') + wd(B, -b, b, blu, on(t, 0.2, 0.25)) + (f > 0 ? fly(B, c, -b, -b, b, f, blu) : '') + (r > 0 ? fly(c, A, -e, cc, a, r, grn) : '');
        g += (S1 > 0 ? h.path(`M${c[0] + 128} ${c[1]}A128 128 0 0 0 ${arc[0].toFixed(1)} ${arc[1].toFixed(1)}`, { c: C.pur, w: 6 }) : '') + lb(c, -e / 2, '120°', on(t, 0.12, 0.2), C.pur, 168) + lb(B, -b / 2, '50°', on(t, 0.22, 0.3), C.blue) + lb(c, -b / 2, '50°', on(t, 0.52, 0.58), C.blue, 92);
        g += (r > 0 ? '' : lb(c, -b - a / 2, '70°', on(t, 0.55, 0.61), C.ok, 92)) + (t < 0.82 ? lb(A, cc + a / 2, '？', on(t, 0.26, 0.34), C.ink, 72) : lb(A, cc + a / 2, '70°', on(t, 0.83, 0.9), C.ok));
        return g + fact(356, on(t, 0.88, 0.97), '120°−50°＝70°', 46, C.ok);
      };

      // 第 7、8 步：五邊形
      const penta = (n, t) => {
        const L = [C.priL, C.okL, C.purL], ap = n > 7 ? 1 - E(t, 0, 0.08) : E(t, 0.42, 0.6), z = n > 7 ? 360 * E(t, 0.52, 0.7) : 0; let g = '';
        if (ap > 0 || n === 7) {
          g += ap > 0 ? '' : shape(P5, C.paper) + [2, 3].map(i => { const k = on(t, i * 0.13 - 0.18, i * 0.13 - 0.06); return k > 0 ? h.seg(P5[0], h.mix(P5[0], P5[i], k), { c: C.pur, w: 6, dash: '12 10' }) : ''; }).join('') + h.circ(P5[0][0], P5[0][1], 11, { fill: C.pur, c: C.ink, w: 4 });
          if (ap > 0) g += cut(P5).map((q, i) => { const m = [0, 1].map(j => (q[0][j] + q[1][j] + q[2][j]) / 3), dx = (1 - i) * 46 * ap; return shape(q.map(p => [p[0] + dx, p[1]]), L[i]) + (n > 7 ? '' : pop(m[0] + dx + (1 - i) * 8, m[1] + (i === 1 ? 26 : 6), on(t, 0.6 + i * 0.07, 0.67 + i * 0.07), '180°', 34)); }).join('');
        }
        if (n === 7) return g + pop(320, 316, on(t, 0.5, 0.58), '3 個三角形', 36) + fact(362, on(t, 0.84, 0.93), '180°×3＝540°', 46, C.ok);
        // 從中間的點切 5 塊；中間那一圈不是五邊形的角
        if (ap <= 0) g += P5.map((p, i) => { const r = P5[(i + 1) % 5], m = h.mix(O5, h.mix(p, r, 0.5), i % 2 ? 0.64 : 0.72), k = on(t, 0.08 + i * 0.05, 0.13 + i * 0.05); return shape([O5, p, r], k > 0 ? [C.priL, C.okL, C.priL, C.okL, C.purL][i] : C.paper) + pop(m[0], m[1], k, '180°', 32); }).join('') + h.circ(O5[0], O5[1], 9, { fill: C.no, c: C.ink, w: 4 });
        g += (z >= 359.9 ? h.circ(O5[0], O5[1], 42, { fill: C.no, c: C.ink, w: 4 }) : wd(O5, -90, z, red, 1, 42)) + pop(O5[0], O5[1], on(t, 0.7, 0.76), '360°', 32, dark);
        return g + pop(564, 200, on(t, 0.7, 0.78), '中間一圈', 32, C.no) + pop(564, 244, on(t, 0.72, 0.8), '不是內角', 32, C.no) + (t < 0.82 ? fact(362, on(t, 0.34, 0.42), '內角和＝180°×5＝900° ✗', 42, C.no) : '') + pop(320, 316, on(t, 0.72, 0.8), '要扣掉 360°', 38) + fact(362, on(t, 0.84, 0.94), '900°−360°＝540°', 46, C.ok);
      };

      // 第 9 步：四～七邊形，一個一個切
      const row = t => ROW.map((P, i) => { const x = 85 + 157 * i, n = P.length, k = on(t, 0.08 + 0.16 * i, 0.2 + 0.16 * i), T3 = cut(P), COL = [C.priL, C.okL, C.purL, C.priL, C.okL];
        return h.g(1, h.poly(P, { fill: C.paper, c: C.ink, w: 5 }) + T3.map((q, j) => h.poly(q, { fill: COL[j], c: C.ink, w: 4, op: on(k * T3.length, j, j + 1) })).join('') + h.circ(P[0][0], P[0][1], 9, { fill: C.pur, c: C.ink, w: 4 }) + h.text(x, 208, '四五六七'[i] + '邊形', { size: 34 })) + pop(x, 246, on(t, 0.19 + 0.16 * i, 0.24 + 0.16 * i), `${n}−2＝${n - 2}`, 36, C.pri); }).join('')
        + fact(306, on(t, 0.74, 0.82), 'n−2 個三角形', 42, C.pri) + fact(360, on(t, 0.86, 0.95), '內角和＝(n−2)×180°', 46, C.ok);
      // 第 10 步：正五邊形、正六邊形，每個角一樣大
      const same = t => REG.map((P, i) => { const n = P.length, o = [blu, org][i], x = [165, 475][i], d = [108, 120][i], a = 0.06 + 0.42 * i;
        return shape(P, C.paper) + P.map((p, j) => { const k = on(t, a + 0.04 * j, a + 0.04 * j + 0.05), r = P[(j + 1) % n]; return wd(p, Math.atan2(r[1] - p[1], r[0] - p[0]) / RAD, d * k, o, 1, 38); }).join('') + lb(P[0], 90, d + '°', on(t, a + 0.34, a + 0.4), o[0], 66)
          + h.text(x, 188, i ? '正六邊形' : '正五邊形', { size: 36 }) + pop(x, 346, on(t, a + 0.28, a + 0.36), i ? '720÷6＝120°' : '540÷5＝108°', 42, o[0]); }).join('');

      const stage = (n, t) => n < 6 ? ext(n, t) : n === 6 ? back(t) : n < 9 ? penta(n, t) : n === 9 ? row(t) : same(t);
      return h.band(0, C.blueL) + (N > 1 && out > 0 ? h.g(out, stage(N - 1, 1)) : '') + stage(N, now);
    },
    prac: [
      { q: '三角形的兩個內角是 40 度和 75 度，第三個角的外角是幾度？', calc: { f: 'ext', a: 40, b: 75 }, opts: ['65 度', '140 度', '115 度', '105 度'], ans: 2,
        why: '外角等於不相鄰的兩個內角相加：40＋75＝115（度）。65 度是第三個內角，不是外角；140 度是 40 度旁邊的外角；105 度是 75 度旁邊的外角。' },
      { q: '七邊形的內角和是幾度？', calc: { f: 'poly', n: 7 }, opts: ['1260 度', '900 度', '1080 度', '720 度'], ans: 1,
        why: '從一個頂點切，切成 7−2＝5 個三角形，180×5＝900（度）。1260 度是從中間切成 7 個，沒扣掉中間一圈 360 度；1080 度是三角形多算 1 個，算成 6 個；720 度是把 4 條對角線當成 4 個三角形。' },
      { q: '正八邊形的一個內角是幾度？', calc: { f: 'reg', n: 8 }, fields: [{ suf: '度', t: 'num' }], ans: [135],
        why: '內角和 (8−2)×180＝1080，8 個角一樣大，1080÷8＝135（度）。寫 180 是內角和用 8×180 去算，沒扣掉中間一圈；寫 45 是把中間一圈 360 度平分成 8 份。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.CR = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
