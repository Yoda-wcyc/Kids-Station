/* anim/F.js — 🎬 F 分數是平分（6 條長麵包 25 人平分＝[[6/25]]；[[4/5]]＋[[4/5]] 比 [[8/10]] 大）。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const LOAVES = 6, PPL = 25, X0 = 50, W = 540, PW = W / PPL, BH = 24, RY = r => 8 + r * 28;   // 場景 1：麵包 540 長切 25 份，下面剛好站 25 人
  const DESK = 240, PY = 252, TY = 343;   // 桌面、「每人分到」的空位（跟 1 條麵包一樣長）、算式的底線
  const U = 240, L = 60;   // 場景 3：1 整條＝240（整組再放大 1.4 倍）
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.75, k - 0.55) : 1 - seg(sc, k + 0.1, k + 0.25));   // 場景 k 的不透明度：sc 線性走 1→2→3，舊場景先淡出、新場景再淡入（不重疊）
  const S = {
    id: 'F', title: '分數是平分', icon: '🥖', H: 380, look: 2,
    key: { loaves: LOAVES, people: PPL, share: [6, 25], half: [1, 2], eq: [2, 4], add: [4, 5], sum: [8, 5], wrong: [8, 10] },   // test 用暴力法對
    v0: { k: 0, p2: 0, p3: 0, sc: 1, cut: 0, j: 0, q: 0 },
    steps: [
      { t: '6 條長麵包平分給 25 人，每人分到幾條麵包？', v: { k: 6 }, ms: 1800, lin: ['k'] },
      { t: '先看 1 條麵包：平分成 25 份，每人拿 1 份，就是 [[1/25]] 條。', v: { p2: 1 }, ms: 2600, lin: ['p2'] },
      { t: '6 條麵包都這樣切，每人每條拿 1 份。一共 6 份，就是 [[6/25]] 條！', v: { p3: 1 }, ms: 3000, lin: ['p3'] },
      { t: '分數就是平分。長條平分 2 份、塗 1 份，是 [[1/2]]。', v: { sc: 2 }, ms: 2800, lin: ['sc'] },
      { t: '每份再切一刀，變成 4 份、塗 2 份。塗色一樣大，所以 [[1/2]]＝[[2/4]]。', v: { cut: 1 }, ms: 2400, lin: ['cut'] },
      { t: '[[4/5]]＋[[4/5]]：把兩條的塗色接起來，超過 1 了，是 [[8/5]]。', v: { sc: 3, j: 1 }, ms: 3400, lin: ['sc', 'j'] },
      { t: '分子分母都加會變 [[8/10]]，可是 [[8/10]] 比 1 小。所以 [[8/5]] 比 [[8/10]] 大！', v: { q: 1 }, ms: 1800, lin: ['q'] }
    ],
    draw(v, h) {
      const C = h.C, at = (p, a, b) => h.clamp01((p - a) / (b - a));
      const tx = (s, fill, z) => h.math(0, 0, s, { size: z || 44, fill });
      // 刀：刀刃在 x，刀身在右邊
      const knife = (x, y, len, op) => h.g(op, h.path(`M0 0V${len}H15V12Q12 2 0 0Z`, { fill: C.paper, c: C.ink, w: 3 }) + h.rect(0, len, 15, 34, { fill: C.pur, c: C.ink, w: 3, rx: 5 }), `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      // 麵包：左邊那一份被拿走以後，左端就是切平的
      const loaf = (y, took) => { const x = X0 + (took ? PW : 0), r = took ? 0 : 13, e = X0 + W; return `M${x + r} ${y}H${e - 13}Q${e} ${y} ${e} ${y + BH / 2}Q${e} ${y + BH} ${e - 13} ${y + BH}H${x + r}` + (took ? 'Z' : `Q${x} ${y + BH} ${x} ${y + BH / 2}Q${x} ${y} ${x + r} ${y}Z`); };
      let s = h.band(DESK, C.blueL) + h.line(-900, DESK, 1540, DESK, { c: C.blue, w: 4 });

      // ── 場景 1：每條切 25 份，每人每條拿 1 份；拿到的排進一條空麵包裡，看得出佔多少
      const cutX = r => PPL * (r ? at(v.p3, 0.05, 0.4) : at(v.p2, 0.1, 0.6)), take = r => (r ? seg(v.p3, 0.36 + r * 0.07, 0.54 + r * 0.07) : seg(v.p2, 0.66, 0.88));
      const dim = 1 - 0.65 * at(v.p2, 0, 0.1) * (1 - at(v.p3, 0, 0.05));   // 先看第 1 條時，其他 5 條變淡
      let a = '';
      for (let r = 0; r < LOAVES; r++) {
        const y = RY(r), n = cutX(r); let row = h.path(loaf(y, take(r) > 0), { fill: C.priL, c: C.ink, w: 3 });
        for (let i = 0; i < 6; i++) row += h.line(X0 + 58 + i * 84, y + 17, X0 + 74 + i * 84, y + 7, { c: C.pri, w: 5, op: 1 - at(n, 0, 6) });
        for (let j = 1; j < PPL; j++) row += h.line(X0 + PW * j, y + 3, X0 + PW * j, y + BH - 3, { c: C.pri, w: 2.5, op: n >= j ? 1 : 0 });
        a += h.g(h.clamp01(v.k * 1.4 - r) * (r ? dim : 1), row);
      }
      // 25 人前後錯開站兩排，每人還是對著自己那一份；橘色那位最大、最後畫
      const man = i => { const p = h.back(h.clamp01(v.k * 5 - i - 3)), back = i % 2, z = i ? 1.1 : 1.6; return p > 0 ? h.man(X0 + PW * (i + 0.5) - (i ? 0 : 8), DESK - 2 - 14 * z - 22 * back, z * p, i ? C.blue : C.pri) : ''; };
      for (let i = 1; i < PPL; i += 2) a += man(i);
      for (let i = PPL - 1; i >= 0; i -= 2) a += man(i);
      a += h.rect(X0, PY, W, BH, { fill: C.paper, c: C.ink, w: 3, dash: '9 8', rx: 13, op: at(v.p2, 0.55, 0.65) });
      for (let r = 0; r < LOAVES; r++) { const t = take(r); if (t > 0) a += h.rect(X0 + r * PW * t, h.lerp(RY(r), PY, t), PW, BH, { fill: C.pri, c: C.ink, w: 3, rx: 4 }); }
      a += knife(X0 + PW * cutX(0), 2, 36, at(v.p2, 0.02, 0.1) * (1 - at(v.p2, 0.6, 0.66))) + knife(X0 + PW * cutX(1), 32, 148, at(v.p3, 0, 0.05) * (1 - at(v.p3, 0.4, 0.44)));
      a += h.g(1 - at(v.p2, 0, 0.1), h.pop(190, 330, at(v.k, 2, 4), tx('6 條麵包', C.pri)) + h.pop(440, 330, at(v.k, 4, 6), tx('25 人平分', C.blue)));
      a += h.g(1 - at(v.p3, 0, 0.12), h.pop(320, TY, at(v.p2, 0.88, 1), tx('每人 [[1/25]] 條', C.pri, 40))) + h.pop(320, TY, at(v.p3, 0.9, 1), tx('每人 [[6/25]] 條', C.pri, 40));
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：拿一條同樣的麵包，切一刀平分 2 份、塗 1 份；每份再切一刀，塗色沒變大也沒變小
      const B0 = 80, BW = 480, BY = 44, BT = 112, k1 = at(v.cut, 0.05, 0.35), k2 = at(v.cut, 0.42, 0.72), eq = at(v.cut, 0.78, 0.95), k0 = at(v.sc, 1.42, 1.62), M = B0 + BW / 2, R = 44, fw = BW / 2 * seg(v.sc, 1.66, 1.88);
      let b = h.rect(B0, BY, BW, BT, { fill: C.priL, rx: R });
      for (let i = 0; i < 4; i++) b += h.line(B0 + 42 + i * 120, BY + 80, B0 + 78 + i * 120, BY + 32, { c: C.pri, w: 11 });
      const fx = Math.max(B0 + R, M - fw);   // 從刀口往左塗，最後補上圓圓的左端
      b += h.rect(fx, BY, M - fx, BT, { fill: C.pri }) + h.path(`M${B0 + R + 1} ${BY}V${BY + BT}H${B0 + R}Q${B0} ${BY + BT} ${B0} ${BY + BT - R}V${BY + R}Q${B0} ${BY} ${B0 + R} ${BY}Z`, { fill: C.pri, op: at(fw, BW / 2 - R, BW / 2) });
      [[2, k0], [1, k1], [3, k2]].forEach(([n, k]) => { b += h.line(B0 + BW * n / 4, BY, B0 + BW * n / 4, BY + BT * k, { w: 4, op: k > 0 ? 1 : 0 }); });
      b += h.rect(B0, BY, BW, BT, { c: C.ink, w: 4, rx: R });
      [[2, k0], [1, k1], [3, k2]].forEach(([n, k]) => { b += knife(B0 + BW * n / 4, BY - 62 + BT * k, 62, Math.min(1, k * 8, (1 - k) * 8)); });
      b += h.g(eq, h.path(`M${B0 + 3} ${BY + BT + 12}v14H${B0 + BW / 2 - 3}v-14`, { c: C.pri, w: 4 })) + h.pop(B0 + BW / 4, BY + BT + 66, eq, tx('一樣大', C.pri, 38));
      b += h.pop(h.lerp(320, 230, E(at(v.cut, 0.72, 0.85))), 328, at(v.sc, 1.86, 2), tx('[[1/2]]', C.pri, 48)) + h.pop(320, 328, at(v.cut, 0.82, 0.92), tx('＝', C.ink, 48)) + h.pop(410, 328, at(v.cut, 0.88, 1), tx('[[2/4]]', C.pri, 48));
      s += h.g(scOp(v.sc + Math.max(0, v.sc - 2), 2), b);

      // ── 場景 3：下面那條一次搬一塊（最右邊先搬，先右移再往上接），第一塊就把 1 補滿，後面全部超過 1
      const mv = (i, a, b) => seg(v.j, 0.28 + (3 - i) * 0.16 + a, 0.28 + (3 - i) * 0.16 + b), sum = at(v.j, 0.93, 1), old = 1 - at(v.q, 0, 0.2), RA = 40, RB = 108;
      const frame = (y, n) => { let o = ''; for (let i = 1; i < n; i++) o += h.line(L + U * i / n, y, L + U * i / n, y + 44, { w: 2 }); return o + h.rect(L, y, U, 44, { c: C.ink, w: 3, rx: 2 }); };
      let d = h.rect(L, RA, U, 44, { fill: C.paper }), top = '';
      for (let i = 0; i < 4; i++) {
        d += h.rect(L + i * U / 5, RA, U / 5, 44, { fill: C.pri });
        top += h.rect(L + h.lerp(i, 7 - i, mv(i, 0, 0.1)) * U / 5, h.lerp(RB, RA, mv(i, 0.1, 0.15)), U / 5, 44, { fill: C.pri, c: C.ink, w: 3, rx: 2 });
      }
      d += frame(RA, 5) + h.g(1 - at(v.j, 0.88, 0.95), h.rect(L, RB, U, 44, { fill: C.paper }) + frame(RB, 5)) + top;
      const q1 = at(v.q, 0.15, 0.6);
      d += h.g(at(v.q, 0.1, 0.2), h.rect(L, RB, U, 44, { fill: C.paper }) + h.rect(L, RB, 192 * q1, 44, { fill: C.blue }) + frame(RB, 10));
      d += h.line(L + U, RA - 8, L + U, RB + 54, { c: C.no, w: 4, dash: '8 7' });   // 「1」的線最後畫，壓在塗色上才看得到
      let e = h.g(1, d, 'translate(-30 0) scale(1.4)') + h.text(390, 38, '1', { size: 40, fill: C.no });
      e += h.pop(505, 38, sum, tx('超過 1', C.pri, 36)) + h.pop(505, 194, at(v.q, 0.55, 0.7), tx('比 1 小', C.blue, 36));
      e += h.g(old, h.g(1, tx('[[4/5]]＋[[4/5]]', C.pri), `translate(${h.lerp(320, 255, E(at(v.j, 0.86, 0.95)))} 326)`) + h.pop(377, 326, sum, tx('＝[[8/5]]', C.pri)));
      e += h.pop(205, 326, at(v.q, 0.6, 0.72), tx('[[8/5]]', C.pri, 48)) + h.pop(320, 326, at(v.q, 0.88, 1), tx('＞', C.ink, 48)) + h.pop(435, 326, at(v.q, 0.72, 0.86), tx('[[8/10]]', C.blue, 48));
      return s + h.g(scOp(Math.min(3, v.sc + Math.max(0, v.sc - 2)), 3), e);   // 換場走兩倍快，時間留給搬
    },
    prac: [
      { q: '5 個披薩平分給 12 個人，每人分到幾個披薩？', calc: { f: 'div', a: 5, b: 12 }, opts: ['[[12/5]] 個', '[[1/12]] 個', '[[5/12]] 個', '[[1/5]] 個'], ans: 2,
        why: '1 個披薩切 12 份，每人拿 1 份是 [[1/12]] 個；5 個都切，每人拿 5 份，就是 [[5/12]] 個。' },
      { q: '[[1/3]] 的長條，每一份再切成 2 份。塗色的部分是幾分之幾？', calc: { f: 'eqv', n: 1, d: 3, k: 2 }, opts: ['[[1/6]]', '[[2/6]]', '[[2/3]]'], ans: 1,
        why: '一共變成 3×2＝6 份，塗色的 1 份變成 2 份，所以是 [[2/6]]。份數變多，塗色一樣大：[[1/3]]＝[[2/6]]。' },
      { q: '比大小：[[3/5]]＋[[3/5]] ○ [[6/10]]', calc: { f: 'fsum', a: [3, 5], k: 2, b: [6, 10] }, opts: ['＞', '＜', '＝'], ans: 0,
        why: '[[3/5]]＋[[3/5]]＝[[6/5]]，比 1 大；[[6/10]] 比 1 小。所以 [[6/5]] 比 [[6/10]] 大，選「＞」。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.F = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
