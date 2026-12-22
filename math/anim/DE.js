/* anim/DE.js — 🎬 DE 三角比（九上 1-4）：3-4-5 從角 A 放大成 6-8-10、9-12-15，對邊÷斜邊都是 0.6；角變大比值才變；換到角 B，對邊跟著換。
   DE、DF、DG、DH 四段同一套：直角記號＝黑色，斜邊＝橘色（C.pri），兩股＝藍、綠。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const OPP = 3, ADJ = 4, HYP = 5, KS = [1, 2, 3], H2 = 4, FAR = 8;   // 3-4-5；放大倍數；角 A 變大時的高；離樹 8 公尺
  const A0 = [36, 330], U = { one: 66, many: 28, wide: 60, name: 64, tree: 36 }, TALL = FAR * OPP / ADJ;   // U＝每一頁 1 公分畫幾點
  const S = {
    id: 'DE', title: '三角比：大小變，比值不變', icon: '📐', H: 404,
    key: { opp: OPP, adj: ADJ, hyp: HYP, ks: KS, h2: H2, far: FAR, tall: TALL, a: A0, u: U },
    // p＝第幾張圖：1 放大、2 角變大、3 取名字和角 B、4 樹
    v0: { p: 1, n: 0, q: 0, z: 0, r: 0, a: 0, m: 0, w: 0, g: 0 },
    steps: [
      { t: '看角 A：正對面的邊叫對邊，長 3；旁邊的叫鄰邊，長 4。直角對面、最長的是斜邊，長 5。', v: { n: 3 }, ms: 2400, lin: ['n'] },
      { t: '拿對邊除以斜邊：3÷5＝0.6。先記住這個比值。', v: { q: 1 } },
      { t: '把三角形放大 2 倍、3 倍，對邊和斜邊變成 6 和 10、9 和 15。算算看，都還是 0.6！', v: { z: 1 }, ms: 4200, lin: ['z'] },
      { t: '角 A 共用，又都有直角，所以三個都相似。每邊都乘 3，一除就約掉，比值不會變成 3 倍。', v: { r: 1 }, ms: 1500 },
      { t: '底還是 4，把角 A 變大，高變成 4。比值約 0.71，不一樣了：比值是由角度決定的。', v: { p: 2, a: 1 }, ms: 2800 },
      { t: '給比值取名字：sin A 是對邊÷斜邊，cos A 是鄰邊÷斜邊，tan A 是對邊÷鄰邊。', v: { p: 3, m: 3 }, ms: 3600, lin: ['m'] },
      { t: '小心，換到角 B 還說對邊是 3，就錯了。B 的正對面是 4，所以 sin B＝[[4/5]]。', v: { w: 1 }, ms: 2200 },
      { t: '離樹 8 公尺，從地面看樹頂的角是 A，tan A＝[[3/4]]。樹高是 8×[[3/4]]＝6 公尺。', v: { p: 4, g: 1 }, ms: 2400 }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, late = x => c1(x * 2 - 1), off = x => c1(1 - x * 2), on = n => c1(1 - Math.abs(v.p - n) * 2.2), X = 520;
      const T = (x, y, s, size, o) => h.math(x, y, s, Object.assign({ size: size || 26 }, o));
      const box = (y, ht, s, k, size, op) => h.g(op == null ? 1 : op, h.rect(X - 108, y, 216, ht, { fill: C[k + 'L'], c: C[k], rx: 10 }) + T(X, y + ht / 2 + (size || 28) * 0.34, s, size || 28));
      const pts = (u, a, b) => ({ A: A0, C: [A0[0] + a * u, A0[1]], B: [A0[0] + a * u, A0[1] - b * u] });
      // 三邊：對邊藍、鄰邊綠、斜邊橘；w＝三邊粗細
      const sides = (P, w = [5, 5, 5], c = [C.blue, C.ok, C.pri]) => h.seg(P.C, P.B, { c: c[0], w: w[0] }) + h.seg(P.A, P.C, { c: c[1], w: w[1] }) + h.seg(P.A, P.B, { c: c[2], w: w[2] });
      // 三邊旁邊的字：右邊、下面、斜邊的左上方（far＝斜邊的字離多遠）
      const labs = (P, s, far, c = ['blue', 'ok', 'pri']) => { const m = h.mix(P.A, P.B, 0.5), L = h.dist(P.A, P.B), n = [(P.B[1] - P.A[1]) / L, -(P.B[0] - P.A[0]) / L]; return T(P.C[0] + 12, (P.B[1] + P.C[1]) / 2 + 9, s[0], 26, { anchor: 'start', fill: C[c[0]] }) + T((P.A[0] + P.C[0]) / 2, P.C[1] + 34, s[1], 26, { fill: C[c[1]] }) + T(m[0] + n[0] * far, m[1] + n[1] * far + 9, s[2], 26, { fill: C[c[2]] }); };
      const angA = (P, r = 46) => h.ang(P.A, P.C, P.B, 'A', { r, lr: r + 18, fill: C.purL, c: C.pur });
      let s = '';

      // ── 1 放大：圖先淡出、換成小比例尺再淡入（不演縮小，免得看成三角形變小），再長成 2 倍、3 倍 ──
      if (on(1) > 0.01) {
        const zo = c1(v.z * 5), g2 = c1((v.z - 0.3) / 0.7) * 2, fl = Math.min(1, Math.floor(g2)), k = 1 + fl + c1((g2 - fl) * 1.6), u = zo < 0.5 ? U.one : U.many, P = pts(u, ADJ * k, OPP * k), kn = Math.round(k), near = c1(1 - Math.abs(k - kn) * 8) * c1(zo * 6 - 5);
        let g = h.poly([P.A, P.C, P.B], { fill: C.paper });
        KS.forEach(j => { if (j < k - 0.01) { const Q = pts(u, ADJ * j, OPP * j); g += h.seg(Q.C, Q.B, { c: C.blue, w: 3 }) + h.right(Q.C, Q.A, Q.B, { s: 13 }) + T(Q.C[0] + 7, Q.C[1] - 22, String(OPP * j), 24, { anchor: 'start', fill: C.blue, op: zo }); } });
        const gl = 1 - zo, e = v.q * gl;
        g += sides(P, [5 + 4 * e, 5, 5 + 4 * e]) + h.right(P.C, P.A, P.B) + angA(P, zo < 0.5 ? 46 : 30);
        const NM = ['對邊 ' + OPP, '鄰邊 ' + ADJ, '斜邊 ' + HYP].map((x, i) => v.n * 1.02 >= i + 0.9 ? x : ''), nm = c1(1 - v.z * 8);
        g += h.g(nm, labs(P, NM, 44)) + h.g(near, labs(P, [OPP * kn, ADJ * kn, HYP * kn].map(String), 24));
        g = h.g(Math.max(0.02, Math.abs(zo * 2 - 1)), g);
        const row = (i, op) => box(86 + i * 78, 54, `${OPP * KS[i]}÷${HYP * KS[i]}＝${h.n(OPP / HYP)}`, i ? 'blue' : 'pri', 28, op);
        g += h.g(off(v.q), T(X, 120, '對邊：角 A 的對面', 24, { fill: C.blue, op: c1(v.n) }) + T(X, 190, '鄰邊：角 A 的旁邊', 24, { fill: C.ok, op: c1(v.n - 1) }) + T(X, 260, '斜邊：直角的對面', 24, { fill: C.pri, op: c1(v.n - 2) }));
        g += h.g(late(v.q) * off(v.r), T(X, 58, '對邊÷斜邊', 28) + row(0) + row(1, c1((k - 1.7) * 4)) + row(2, c1((k - 2.7) * 4)));
        // 理由：上下都乘 3，約掉
        const y = 236, z = 34, W = h.mathW('[[3×3/5×3]]＝[[3/5]]', z), x0 = X - W / 2;
        g += h.g(late(v.r), T(X, 62, '角 A 一樣', 26, { fill: C.pur }) + T(X, 100, '都有直角', 26) + T(X, 144, '→ 三個都相似', 26) + h.rect(x0 + 7 + z * 0.64, y - z * 1.62, z * 1.58, z * 2.55, { c: C.pur, fill: C.purL, rx: 8, dash: '6 5' }) + T(X, y, `[[${OPP}×3/${HYP}×3]]＝[[${OPP}/${HYP}]]`, z) + T(X, 302, '上下的 ×3 約掉', 26, { fill: C.pur }) + T(X, 350, '還是 0.6', 28));
        s += h.g(on(1), g);
      }

      // ── 2 角 A 變大 ──
      if (on(2) > 0.01) {
        const hh = h.lerp(OPP, H2, v.p > 2 ? 1 : late(v.a)), P = pts(U.wide, ADJ, hh), Q = pts(U.wide, ADJ, OPP), rt = hh / Math.hypot(ADJ, hh);
        let g = sides(P) + h.seg(Q.A, Q.B, { c: C.mute, w: 3, dash: '8 7' }) + h.right(P.C, P.A, P.B) + angA(P, 50) + labs(P, ['高 ' + h.n(hh, 1), '底 ' + ADJ, ''], 24);
        g += T(X, 74, '原來的角', 26) + box(88, 54, `3÷5＝${h.n(OPP / HYP)}`, 'blue') + T(X, 212, '角 A 變大', 26, { fill: C.pur }) + box(226, 54, `約 ${h.n(rt)}`, 'pri', 30) + T(X, 322, '角不同，比值就不同', 24);
        s += h.g(on(2), g);
      }

      // ── 3 取名字；換到角 B ──
      if (on(3) > 0.01) {
        const P = pts(U.name, ADJ, OPP), w = v.w, b = w > 0.5, o = Math.abs(w * 2 - 1), cur = Math.floor(v.m), hot = i => v.m > 0.01 && v.m < 2.99 && i ? 9 : 5;
        const c = b ? [C.ok, C.blue, C.pri] : undefined, act = [[1, 0, 1], [0, 1, 1], [1, 1, 0]][Math.min(2, cur)];
        let g = sides(P, act.map(hot), c) + h.right(P.C, P.A, P.B) + (b ? h.ang(P.B, P.A, P.C, 'B', { r: 46, lr: 64, fill: C.purL, c: C.pur, op: o }) : h.g(o, angA(P)));
        g += h.g(o, b ? labs(P, ['鄰邊 ' + OPP, '對邊 ' + ADJ, '斜邊 ' + HYP], 44, ['ok', 'blue', 'pri']) : labs(P, ['對邊 ' + OPP, '鄰邊 ' + ADJ, '斜邊 ' + HYP], 44));
        const e = h.mix(P.A, P.B, c1(w * 1.6)); g += h.circ(e[0], e[1], 9, { fill: C.pur, op: w > 0.01 ? 1 : 0 });   // 站的位置：從 A 走到 B
        g += h.arrow(h.mix(P.B, [P.A[0] + 120, A0[1]], 0.4), h.mix(P.B, [P.A[0] + 120, A0[1]], 0.94), { c: C.pur, w: 4, dash: '9 8', op: late(w) });
        g += h.g(off(w), [['sin A', '對邊/斜邊', OPP + '/' + HYP], ['cos A', '鄰邊/斜邊', ADJ + '/' + HYP], ['tan A', '對邊/鄰邊', OPP + '/' + ADJ]].map((r, i) => T(X, 88 + i * 112, `${r[0]}＝[[${r[1]}]]＝[[${r[2]}]]`, 25, { op: c1((v.m - i) * 2) })).join(''));
        g += h.g(late(w), T(X, 48, '還說對邊是 3', 26, { fill: C.no }) + box(64, 92, `✗ sin B＝[[${OPP}/${HYP}]]`, 'no') + T(X, 222, 'B 的正對面是 4', 26, { fill: C.ok }) + box(238, 92, `✓ sin B＝[[${ADJ}/${HYP}]]`, 'ok'));
        s += h.g(on(3), g);
      }

      // ── 4 樹 ──
      if (on(4) > 0.01) {
        const u = U.tree, P = pts(u, FAR, TALL), t = late(v.g), e = h.mix(P.A, P.B, t);
        let g = h.rect(P.C[0] - 9, P.C[1] - 90, 18, 90, { fill: C.priL, c: C.ink }) + h.circ(P.B[0], P.B[1] + 62, 62, { fill: C.okL, c: C.ok, w: 3 }) + h.line(14, A0[1], 404, A0[1], { c: C.mute, w: 3 });
        g += h.seg(P.A, P.C, { c: C.ok, w: 5 }) + h.seg(P.C, P.B, { c: C.blue, w: 5 }) + h.seg(P.A, e, { c: C.pri, w: 5 }) + h.right(P.C, P.A, P.B) + h.g(t, angA(P));
        g += T((P.A[0] + P.C[0]) / 2, A0[1] + 34, FAR + ' 公尺', 26, { fill: C.ok }) + T(P.B[0] + 70, 222, t > 0.9 ? String(TALL) : '？', 30, { fill: C.blue, anchor: 'start' });
        g += T(X, 82, `tan A＝[[${OPP}/${ADJ}]]`, 28) + T(X, 184, `[[樹高/${FAR}]]＝[[${OPP}/${ADJ}]]`, 28, { op: c1(v.g * 3 - 1.4) }) + box(238, 92, `${FAR}×[[${OPP}/${ADJ}]]＝${TALL}`, 'pri', 30, t) + T(X, 372, '樹高 6 公尺', 26, { op: t });
        s += h.g(on(4), g);
      }
      return s;
    },
    prac: [
      { q: '直角三角形的兩股是 5 和 12，斜邊是 13。角 A 的對邊是 5，sin A 是多少？', calc: { f: 'sin', opp: 5, adj: 12, hyp: 13 }, opts: ['[[12/13]]', '[[5/13]]', '[[5/12]]', '[[13/5]]'], ans: 1,
        why: 'sin A＝對邊÷斜邊＝[[5/13]]。[[12/13]] 用到鄰邊，那是 cos A；[[5/12]] 沒有用到斜邊，那是 tan A；[[13/5]] 是上下放反了，斜邊最長，sin 不會比 1 大。' },
      { q: '邊長 3、4、5 的直角三角形，sin A＝[[3/5]]。每一邊都放大 3 倍以後，sin A 變成多少？', calc: { f: 'scale', opp: 3, hyp: 5, k: 3 }, opts: ['[[9/5]]', '[[1/5]]', '[[3/5]]'], ans: 2,
        why: '對邊變 9、斜邊變 15，[[9/15]]＝[[3/5]]，沒有變。[[9/5]] 是只放大對邊，忘了斜邊；[[1/5]] 是只放大斜邊，[[3/15]]＝[[1/5]]。' },
      { q: '斜坡和地面的夾角是 A，sin A＝0.6。沿著斜坡走 50 公尺，會升高幾公尺？', calc: { f: 'slope', opp: 3, adj: 4, hyp: 5, go: 50 }, fields: [{ suf: '公尺', t: 'num' }], ans: [30],
        why: '走的 50 公尺是斜邊，升高的是對邊：50×0.6＝30（公尺）。寫 40 是用到 cos A＝0.8，50×0.8＝40 是水平前進的距離，不是升高。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.DE = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
