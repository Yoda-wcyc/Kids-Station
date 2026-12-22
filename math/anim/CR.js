/* anim/CR.js — 🎬 CR 外角（八下 3-1）：外角＋70＝180、65＋45＋70＝180，兩邊都拿掉 70 → 外角＝65＋45；加錯旁邊的角會多出一塊；倒過來求 70 度；五邊形切 3 塊 540 度，從中間切要扣 360；(n−2)×180；正五邊形 108、正六邊形 120。介面見 math/anim.js 檔頭。 */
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
    id: 'CR', title: '外角：剩下兩個角的和', icon: '🔺', H: 404,
    key: { T1, T2, O5, P5, ROW, REG },
    v0: { sc: 1, t1: 0, ex: 0, bar: 0, fly: 0, wr: 0, rv: 0, c3: 0, c5: 0, n: 0, rg: 0 },
    steps: [
      { t: '三角形的三個角是 65、45、70 度。把 70 度那邊的底邊延長出去，多出來的這個角叫外角。', v: { t1: 1 }, ms: 3200 },
      { t: '外角和 70 度排成一直線，加起來 180 度，所以外角是 180−70＝110 度。', v: { ex: 1 }, ms: 2200 },
      { t: '三個內角加起來也是 180 度。兩個 180 度裡都有 70 度，把它拿掉。', v: { bar: 1 }, ms: 3200 },
      { t: '剩下的一定一樣：外角＝65＋45＝110，就是不相鄰的那兩個角的和。這是推出來的，不是看起來像。', v: { fly: 1 }, ms: 3200 },
      { t: '錯法：拿旁邊的 70 去加，70＋65＝135，多出一塊。旁邊那個角是跟外角合成 180 的。', v: { wr: 1 }, ms: 3000 },
      { t: '倒過來用：外角 120 度，不相鄰的一個內角 50 度，另一個就是 120−50＝70 度。', v: { sc: 2, rv: 1 }, ms: 5200, lin: ['sc', 'rv'] },
      { t: '換五邊形。從同一個頂點切，切成 3 個三角形，內角和是 180×3＝540 度。', v: { sc: 3, c3: 1 }, ms: 4200, lin: ['sc', 'c3'] },
      { t: '錯法：從中間的點切，有 5 個三角形，是 900 度？中間一圈 360 度不是五邊形的角，要扣掉，還是 540。', v: { c5: 1 }, ms: 4200 },
      { t: 'n 邊形從一個頂點切，可以切成 n−2 個三角形，所以內角和是 (n−2)×180 度。', v: { sc: 4, n: 1 }, ms: 5200, lin: ['sc', 'n'] },
      { t: '正多邊形每個角一樣大。正五邊形 540÷5＝108 度，正六邊形 720÷6＝120 度。', v: { sc: 5, rg: 1 }, ms: 4200, lin: ['sc', 'rg'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, sq = (x, a, b) => c1((x - a) / (b - a)), off = x => c1(1 - x * 3), late = x => c1(x * 6 - 5), ease = x => x * x * (3 - 2 * x);
      const T = (x, y, s, op, o) => h.math(x, y, s, Object.assign({ size: 28, op: op == null ? 1 : op }, o));
      const sc = Math.floor(v.sc) + c1(v.sc % 1 * 4), on = n => c1(1 - Math.abs(sc - n) * 2.2);   // 換場只用這一步的前四分之一
      const blu = { fill: C.blueL, c: C.blue }, grn = { fill: C.okL, c: C.ok }, org = { fill: C.priL, c: C.pri }, pur = { fill: C.purL, c: C.pur }, red = { fill: C.noL, c: C.no };
      const wd = (p, a0, sw, o, op, r) => sw > 0 ? h.wedge(p[0], p[1], r || 50, a0, sw, Object.assign({ w: 3, op }, o)) : '';          // 角的色塊
      const lb = (p, a, s1, o, op, r) => { const q = go(p, a, r || 78); return h.text(q[0], q[1] + 9, s1, { size: 24, fill: o.c, op }); };   // 角的度數，寫在色塊外面
      const fly = (p, q, a0, a1, sw, t, o, op) => wd(h.mix(p, q, t), h.lerp(a0, a1, t), sw, o, op);                                         // 色塊搬過去：只平移、旋轉
      const arc = (p, z, r, o) => { const e = go(p, -z, r).map(x => Math.round(x * 10) / 10); return z > 0 ? h.path(`M${p[0] + r} ${p[1]}A${r} ${r} 0 0 0 ${e[0]} ${e[1]}`, o) : ''; };
      const cut = P => P.slice(2).map((_, i) => [P[0], P[i + 1], P[i + 2]]);   // 從第一個頂點切
      let s = '';
      if (on(1) > 0) {
        const { A, B, C: c, a, b, c: cc } = T1, e = 180 - cc, k = sq(v.t1, 0.5, 0.8), t = ease(sq(v.fly, 0.1, 0.45)), t2 = ease(sq(v.fly, 0.5, 0.85)), w = ease(sq(v.wr, 0.35, 0.8));
        const kb = sq(v.t1, 0.15, 0.25), ka = sq(v.t1, 0.25, 0.35), kc = sq(v.t1, 0.35, 0.45);
        let g = wd(B, -b, b, blu, kb) + wd(A, cc, a, grn, ka) + wd(c, -180, cc, org, kc) + wd(c, -e, e, pur, sq(v.t1, 0.8, 0.9) * (1 - sq(v.fly, 0.85, 1)));
        // 外角裡放進 65 和 45，剛好放滿；錯法放進 65 和 70，超過邊線
        g += fly(B, c, -b, -b, b, t, blu, sq(v.fly, 0.02, 0.1)) + fly(A, c, cc, cc - 180, a, t2, grn, sq(v.fly, 0.45, 0.5) * off(v.wr)) + fly(c, c, -180, -180 + a, cc, w, red, sq(v.wr, 0.3, 0.35));
        g += h.poly([A, B, c], { c: C.ink, w: 4 }) + (k > 0 ? h.seg(c, h.mix(c, [600, c[1]], k), { w: 4 }) : '') + arc(c, sq(v.ex, 0, 0.6) * 180, 108, { c: C.ink, w: 3, dash: '8 7', op: off(v.bar) });
        g += lb(B, -b / 2, b + '°', blu, kb) + lb(A, cc + a / 2, a + '°', grn, ka) + lb(c, -180 + cc / 2, cc + '°', org, kc);
        g += lb(c, -e / 2, '外角', pur, late(v.t1) * off(v.ex), 80) + lb(c, -e / 2, e + '°', pur, sq(v.ex, 0.7, 1) * off(v.fly), 80) + lb(c, -b / 2, b + '°', blu, sq(v.fly, 0.45, 0.55)) + lb(c, -b - a / 2, a + '°', grn, sq(v.fly, 0.85, 0.95) * off(v.wr)) + lb(c, -b - 16, cc + '°', red, sq(v.wr, 0.8, 0.9), 88);
        g += T(320, 374, '180°−70°＝110°', late(v.ex) * off(v.bar), { size: 32, fill: C.pur });
        // 兩條 180 度的長條，一起拿掉 70
        const q = 1.8, x0 = 300, ck = sq(v.bar, 0.6, 0.9), seg = (d0, d, y, s1, o) => h.rect(x0 + d0 * q, y, d * q, 40, { fill: o.fill, c: o.c, w: 3 }) + h.text(x0 + (d0 + d / 2) * q, y + 29, s1, { size: 24, fill: o.c });
        const gone = y => h.rect(x0 + 110 * q, y, 70 * q, 40, { c: C.mute, w: 2.5, dash: '6 5', op: sq(ck, 0.6, 1) }) + h.g(1 - ck, seg(110, 70, y, '70°', org), `translate(0 ${-14 * ck})`);
        g += h.g(sq(v.bar, 0.3, 0.45) * off(v.wr), h.text(x0, 34, '三個內角：180°', { size: 24, anchor: 'start' }) + seg(0, 65, 46, '65°', blu) + seg(65, 45, 46, '45°', grn) + gone(46) + h.text(x0, 122, '外角和 70°：180°', { size: 24, anchor: 'start' }) + seg(0, 110, 134, '外角', pur) + gone(134));
        g += T(320, 374, '兩邊都拿掉 70°，剩下的一樣長', sq(v.bar, 0.9, 1) * off(v.fly)) + T(320, 374, '外角＝65°＋45°＝110°', late(v.fly) * off(v.wr), { size: 32, fill: C.ok });
        g += T(470, 80, '✗ 70＋65＝135', sq(v.wr, 0.8, 0.9), { size: 30, fill: C.no }) + T(470, 130, '超過外角的邊了', late(v.wr), { fill: C.no }) + T(320, 374, '✓ 不相鄰的：65＋45＝110', late(v.wr), { size: 30, fill: C.ok });
        s += h.g(on(1), g);
      }
      if (on(2) > 0) {
        const { A, B, C: c, a, b, c: cc } = T2, e = 180 - cc, x = v.rv, t = ease(sq(x, 0.42, 0.6)), t2 = ease(sq(x, 0.7, 0.88));   // 外角扣掉 50，剩下的搬回上面
        s += h.g(on(2), wd(c, -e, e, pur, 1 - sq(x, 0.66, 0.7)) + wd(B, -b, b, blu) + fly(B, c, -b, -b, b, t, blu, sq(x, 0.4, 0.42)) + wd(c, -e, a, grn, sq(x, 0.62, 0.66)) + fly(c, A, -e, 180 - e, a, t2, grn, sq(x, 0.66, 0.7))
          + h.poly([A, B, c], { c: C.ink, w: 4 }) + h.seg(c, [600, c[1]], { w: 4 }) + arc(c, e, 112, { c: C.pur, w: 4 })
          + lb(c, -e / 2, '120°', pur, 1, 146) + lb(B, -b / 2, '50°', blu) + lb(c, -b / 2, '50°', blu, sq(x, 0.6, 0.65)) + lb(c, -b - a / 2, '70°', grn, sq(x, 0.64, 0.7)) + lb(A, 180 - e + a / 2, '？', { c: C.ink }, 1 - sq(x, 0.68, 0.72)) + lb(A, 180 - e + a / 2, '70°', grn, sq(x, 0.88, 0.93))
          + T(320, 376, '120°−50°＝70°', sq(x, 0.93, 1), { size: 32, fill: C.ok }));
      }
      if (on(3) > 0) {
        const x = v.c3, ap = ease(sq(x, 0.62, 0.85)), a3 = off(v.c5), a5 = sq(v.c5, 0.34, 0.45), z = sq(v.c5, 0.6, 0.8) * 360;
        let g = h.poly(P5, { fill: C.paper, c: C.ink, w: 4, op: c1(1 - sq(x, 0.6, 0.62) + sq(v.c5, 0.2, 0.4)) });
        if (x < 0.62) g += [2, 3].map(i => { const k = sq(x, 0.1 * i + 0.1, 0.1 * i + 0.25); return k > 0 ? h.seg(P5[0], h.mix(P5[0], P5[i], k), { c: C.pur, w: 4, dash: '9 7' }) : ''; }).join('');
        g += h.g(sq(x, 0.6, 0.64) * a3, cut(P5).map((t, i) => { const m = [0, 1].map(j => (t[0][j] + t[1][j] + t[2][j]) / 3), dx = (i - 1) * -14 * ap; return h.poly(t.map(p => [p[0] + dx, p[1]]), Object.assign({ w: 3.5 }, [blu, grn, org][i])) + h.text(m[0] + dx, m[1] + (i === 1 ? 34 : 9), '180°', { size: 26, fill: [blu, grn, org][i].c, op: sq(x, 0.85, 0.9) }); }).join('')) + T(320, 368, '180°×3＝540°', sq(x, 0.92, 1) * a3, { size: 32, fill: C.ok });
        // 從中間的點切 5 塊；中間那一圈不是五邊形的角
        g += h.g(a5, P5.map((p, i) => { const r = P5[(i + 1) % 5], m = h.mix(O5, h.mix(p, r, 0.5), 0.72), o = i === 4 ? org : i % 2 ? blu : grn; return h.poly([O5, p, r], { fill: o.fill, c: o.c, w: 3 }) + h.text(m[0], m[1] + 9, '180°', { size: 24, fill: o.c }); }).join('') + h.poly(P5, { c: C.ink, w: 4 }));
        g += (z >= 359.9 ? h.circ(O5[0], O5[1], 38, { fill: C.noL, c: C.no, w: 4 }) : wd(O5, -90, z, red, 1, 38)) + h.text(O5[0], O5[1] + 8, '360°', { size: 24, fill: C.no, op: sq(v.c5, 0.8, 0.85) });
        g += T(320, 334, '✗ 180°×5＝900°', sq(v.c5, 0.45, 0.55), { size: 30, fill: C.no }) + T(320, 384, '✓ 900°−360°＝540°', late(v.c5), { size: 30, fill: C.ok });
        s += h.g(on(3), g);
      }
      if (on(4) > 0) s += h.g(on(4), ROW.map((P, i) => { const x = 85 + 157 * i, k = sq(v.n, 0.3 + 0.13 * i, 0.42 + 0.13 * i), n = P.length, t = cut(P), COL = [blu, grn, org, pur, red];
        return h.poly(P, { fill: C.paper, c: C.ink, w: 3 }) + t.map((q, j) => h.poly(q, Object.assign({ w: 2.5, op: c1(k * t.length - j) }, COL[j]))).join('') + h.circ(P[0][0], P[0][1], 6) + h.text(x, 208, '四五六七'[i] + '邊形', { size: 26 }) + T(x, 248, `${n}−2＝${n - 2} 個`, sq(k, 0.9, 1), { size: 26, fill: C.pri }); }).join('')
        + T(320, 318, 'n 邊形 → n−2 個三角形', sq(v.n, 0.84, 0.9), { size: 30, fill: C.pri }) + T(320, 372, '內角和＝(n−2)×180°', sq(v.n, 0.94, 1), { size: 32, fill: C.ok }));
      if (on(5) > 0) s += h.g(on(5), REG.map((P, i) => { const n = P.length, o = [blu, org][i], x = [165, 475][i], d = [108, 120][i];
        return P.map((p, j) => { const k = sq(v.rg, 0.3 + 0.07 * j, 0.36 + 0.07 * j), r = P[(j + 1) % n]; return wd(p, Math.atan2(r[1] - p[1], r[0] - p[0]) / RAD, d * k, o, 1, 32) + (j === 0 ? lb(p, 90, d + '°', o, late(k), 56) : ''); }).join('') + h.poly(P, { c: C.ink, w: 4 })
          + h.text(x, 176, i ? '正六邊形' : '正五邊形', { size: 26 }) + T(x, 334, i ? '(6−2)×180＝720' : '(5−2)×180＝540', sq(v.rg, 0.78, 0.85), { size: 26 }) + T(x, 382, i ? '720÷6＝120°' : '540÷5＝108°', sq(v.rg, 0.92, 1), { size: 30, fill: o.c }); }).join(''));
      return s;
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
