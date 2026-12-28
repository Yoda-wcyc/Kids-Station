/* anim/BP.js — 🎬 BP 三視圖（七下 6-3）：後排 3、1，前排 1、2 的積木，往前、往左、往下「壓扁」成三個方向的樣子；看最高的，不是加起來。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法（look: 2）：同一堆積木從頭用到尾，後排藍、前排橘；換方向看＝整堆轉過去、壓扁。 */
(function (G) {
  'use strict';
  const BACK = [3, 1], FRONT = [1, 2], ROWS = [FRONT, BACK];      // ROWS[d]：d＝0 前排、1 後排；[左欄, 右欄] 疊幾層
  const CUBES = [1, 0].flatMap(d => [0, 1].flatMap(x => Array.from({ length: ROWS[d][x] }, (_, z) => [x, d, z])));   // 由遠到近的順序，後畫的蓋在前面
  // 看的方向：往右 1 格＝ax、往後 1 格＝(dx, −dy)、往上 1 格＝zy
  const TOP = { ax: 1, dx: 0, dy: 1, zy: 0 }, OBL = { ax: 1, dx: 0.5, dy: 0.4, zy: 1 }, FR = { ax: 1, dx: 0, dy: 0, zy: 1 }, RT = { ax: 0, dx: 1, dy: 0, zy: 1 };
  // 每一步從哪裡看：u＝1 格幾點；cx, cy＝圖的中心；sep＝前後兩排拉開多少
  const V1 = Object.assign({ u: 100, cx: 285, cy: 178, sep: 0 }, TOP), V2 = Object.assign({ u: 68, cx: 320, cy: 161, sep: 1 }, OBL), V3 = Object.assign({}, V2, { cy: 167, sep: 0 }), V4 = Object.assign({ u: 68, cx: 320, cy: 178, sep: 0 }, FR);
  const VW = [V1, V1, V2, V3, V4, V4, Object.assign({}, V4, RT), V1, Object.assign({}, V4, { cx: 150 })];
  // 第 7、8 步要經過斜斜的角度：照真的轉動算（往左右轉 a 度、往上抬 b 度），ay＝往右 1 格會低多少
  const orb = (a, b) => { const r = Math.PI / 180, sa = Math.sin(a * r), ca = Math.cos(a * r), sb = Math.sin(b * r), cb = Math.cos(b * r); return { ax: ca, dx: sa, dy: ca * sb, zy: cb, ay: sa * sb, tp: sb }; };
  const S = {
    id: 'BP', title: '三視圖：從三個方向看積木', icon: '🧱', H: 362, look: 2,
    key: { back: BACK, front: FRONT, total: CUBES.length, cubes: CUBES },
    v0: { p: 0 },   // p＝演到第幾步，每一步 0→1 的時間自己分
    steps: [
      { t: '地板分成 2 欄、前後 2 排。後排 3、1，前排 1、2，數字是那一格疊幾層。', v: { p: 1 }, ms: 2600, lin: ['p'] },
      { t: '照著數字疊積木。先把兩排拉開來數：3＋1＋1＋2＝7 個。', v: { p: 2 }, ms: 4600, lin: ['p'] },
      { t: '兩排推回去，有些積木被擋住了。從前面、右邊、上面看到的，叫前視圖、右視圖、上視圖，合起來就是三視圖。', v: { p: 3 }, ms: 3600, lin: ['p'] },
      { t: '從前面看，前後兩排壓在一起，每一欄看最高的。左欄 3 和 1，看到 3；右欄 1 和 2，看到 2。', v: { p: 4 }, ms: 4200, lin: ['p'] },
      { t: '錯法：左欄算成 3＋1＝4 層。前面那 1 個只是擋在前面，沒有疊到上面去。', v: { p: 5 }, ms: 3400, lin: ['p'] },
      { t: '走到右邊看，前排會在左手邊。前排 1 和 2，看到 2；後排 3 和 1，看到 3。', v: { p: 6 }, ms: 4200, lin: ['p'] },
      { t: '從上面看，4 格都有積木，是 2×2 的正方形。疊幾層就看不出來了。', v: { p: 7 }, ms: 5000, lin: ['p'] },
      { t: '繞到後面看，左右會相反。從前面看是 3、2，從後面看是 2、3。', v: { p: 8 }, ms: 5600, lin: ['p'] }
    ],
    draw(v, h) {
      const K = h.C, p = v.p, pr = (n, a, b) => h.clamp01((p - n + 1 - a) / (b - a)), E = (n, a, b) => { const t = pr(n, a, b); return t * t * (3 - 2 * t); };   // 第 n 步裡 a～b 這段時間的進度；E＝慢進慢出
      const only = n => { const k = n + 1; return k > 8 ? 1 : 1 - pr(k, 0, 150 / S.steps[k - 1].ms); };   // 第 n 步的字，下一步一開始就退場
      const pop = (x, y, k, s, size, fill) => h.pop(x, y, k, h.text(0, size * 0.36, s, { size, fill }));   // y＝字的中間
      const RL = [K.priL, K.blueL], RC = [K.pri, K.blue];
      const n0 = Math.max(1, Math.ceil(p)), turn = E(n0, 0.02, n0 === 2 ? 0.16 : 0.36), c = {}; Object.keys(V1).forEach(k => { c[k] = h.lerp(VW[n0 - 1][k], VW[n0][k], turn); });
      c.ay = 0; c.tp = c.dy * c.ax;
      if (n0 > 6) {   // 右 → 斜 → 上；上 → 斜 → 前：先轉到斜的停一下，再轉過去
        const t1 = E(n0, 0.025, 0.21), t2 = E(n0, 0.27, 0.46), up = n0 === 7;
        Object.assign(c, up ? orb(h.lerp(90, 32, t1) * (1 - t2), 30 * t1 + 60 * t2) : orb(32 * (t1 - t2), 90 - 60 * t1 - 30 * t2)); ['u', 'cx'].forEach(k => { c[k] = h.lerp(VW[n0 - 1][k], VW[n0][k], up ? t2 : t1); });
      }
      const u = c.u, base = c.cy + (2 * c.dy + 3 * c.zy) * u / 2;
      const at = (x, d, z, row) => [c.cx + ((x - 1) * c.ax + (d - 1) * c.dx) * u + (row ? -160 : 170) * c.sep, base - (d * c.dy + z * c.zy - (x - 1) * c.ay) * u];
      const face = (ps, f, over, oo) => h.poly(ps, { fill: f, c: K.ink, w: 3.5 }) + (over ? h.poly(ps, { fill: over, op: oo }) : '');
      let s = h.band(-100, K.purL);

      // 地板和積木：由遠到近畫
      [1, 0].forEach(d => {
        for (let x = 0; x < 2; x++) s += h.poly([at(x, d, 0, d), at(x + 1, d, 0, d), at(x + 1, d + 1, 0, d), at(x, d + 1, 0, d)], { fill: K.paper, c: K.ink, w: 3.5 });
        CUBES.forEach(([x, y, z], i) => {
          if (y !== d) return;
          const t = pr(2, 0.18 + i * 0.09, 0.26 + i * 0.09), dz = z + (1 - t) * 0.8, P = (a, b, e) => at(x + a, d + b, dz + e, d);
          s += h.g(t, (c.tp > 0.02 ? face([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], RL[d], K.paper, 0.5 * c.zy) : '')
            + (c.dx * c.zy > 0.02 ? face([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], RL[d], RC[d], 0.45 * c.ax) : '')
            + (c.ax * c.zy > 0.02 ? face([P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)], RL[d]) : ''));
          const m = h.mix(P(0, 0, 0), P(1, 0, 1), 0.5); s += h.g(only(2), pop(m[0], m[1], t, i + 1, 40));
        });
      });

      // 第 1、7 步：從上面看的地板
      const tag = (n, a) => h.g(only(n), pop(128, 128, pr(n, a, a + 0.1), '後排', 38, K.blue) + pop(128, 228, pr(n, a, a + 0.1), '前排', 38, K.pri) + pop(235, 48, pr(n, a, a + 0.1), '左欄', 38) + pop(335, 48, pr(n, a, a + 0.1), '右欄', 38));
      s += tag(1, 0.02) + h.g(only(1), [1, 0].map(d => ROWS[d].map((n, x) => pop(235 + 100 * x, 228 - 100 * d, pr(1, 0.3 + (1 - d) * 0.24 + x * 0.12, 0.42 + (1 - d) * 0.24 + x * 0.12), n, 60, RC[d])).join('')).join('')
        + h.arrow([285, 346], [285, 294], { w: 6, s: 18, op: pr(1, 0.1, 0.18) }) + pop(350, 326, pr(1, 0.1, 0.2), '前面', 38) + pop(520, 156, pr(1, 0.78, 0.9), '數字是', 38) + pop(520, 206, pr(1, 0.82, 0.96), '疊幾層', 38));
      // 第 2 步：每一直排下面寫幾個，最後加起來
      s += h.g(only(2), [[126, 3, 0, 0.42], [160, '＋', 1, 0.5], [194, 1, 0, 0.5], [308, '＋', 1, 0.6], [422, 1, 0, 0.6], [456, '＋', 1, 0.8], [490, 2, 0, 0.8]].map(([x, t, plus, a]) => pop(x, 328, pr(2, a, a + 0.08), t, plus ? 34 : 46, plus ? K.ink : x < 300 ? K.blue : K.pri)).join('') + pop(566, 328, pr(2, 0.88, 1), '＝7', 48));
      // 第 3 步：三個方向
      s += h.g(only(3), [[[286, 354], [286, 306], 206, 338, '前視圖', 0.42], [[492, 200], [430, 200], 562, 200, '右視圖', 0.6], [[371, 52], [371, 122], 446, 66, '上視圖', 0.78]].map(([a, b, x, y, t, k]) => h.arrow(a, h.mix(a, b, E(3, k, k + 0.12)), { w: 8, s: 20, c: K.pur }) + pop(x, y, pr(3, k + 0.06, k + 0.18), t, 40, K.pur)).join(''));

      // 第 4、6 步：壓扁以後，綠框從最下面往上長到看得到的最高一層
      const side = (n, L, name) => h.g(only(n), L.map(([t, k, col], i) => { const a = 0.4 + i * 0.27, g = E(n, a + 0.06, a + 0.18), x = i ? 515 : 125; return h.rect(252 + 68 * i, 280 - 68 * k * g, 68, 68 * k * g, { c: K.ok, w: 9, rx: 3 }) + pop(x, 126, pr(n, a, a + 0.08), t, 38, col) + pop(x, 190, pr(n, a + 0.16, a + 0.26), k + ' 層', 56, K.ok); }).join('') + pop(320, 324, pr(n, 0.36, 0.46), name, 42, K.pur));
      s += side(4, [['左欄 3 和 1', 3], ['右欄 1 和 2', 2]], '前視圖') + side(6, [['前排 1 和 2', 2, K.pri], ['後排 3 和 1', 3, K.blue]], '右視圖');
      // 第 5 步：前面那 1 個想疊到第 4 層，可是它在前面
      if (p > 4) { const q = 3 * E(5, 0.2, 0.46); s += h.g(only(5), h.rect(252, 280 - 68 * (q + 1), 68, 68, { fill: q > 0.1 ? K.noL : 'none', c: K.no, w: 6, dash: '12 8', op: pr(5, 0.05, 0.1) }) + pop(286, 42, pr(5, 0.56, 0.66), '✗', 56, K.no) + pop(125, 100, pr(5, 0.08, 0.18), '3＋1＝4', 46, K.no) + pop(125, 160, pr(5, 0.46, 0.56), '4 層？', 46, K.no)
        + h.rect(252, 212, 68, 68, { c: K.pri, w: 9, rx: 3, op: pr(5, 0.7, 0.76) }) + pop(515, 200, pr(5, 0.74, 0.84), '這 1 個只是', 38, K.pri) + pop(515, 250, pr(5, 0.8, 0.92), '擋在前面', 38, K.pri)); }
      // 第 7 步：每一格都看到 1 個正方形，疊幾層變成問號
      s += tag(7, 0.46) + h.g(only(7), [0, 1, 2, 3].map(i => pop(235 + 100 * (i % 2), 128 + 100 * (i >> 1), pr(7, 0.72 + i * 0.05, 0.8 + i * 0.05), '？', 60, K.no)).join('') + pop(285, 324, pr(7, 0.48, 0.56), '上視圖', 42, K.pur) + pop(520, 110, pr(7, 0.56, 0.64), '2×2', 56, K.ok) + pop(520, 182, pr(7, 0.72, 0.84), '疊幾層', 40, K.no) + pop(520, 232, pr(7, 0.76, 0.88), '看不出來', 40, K.no));
      // 第 8 步：同一個樣子滑到右邊，左右翻過來；從後面看，後排擋在前面
      const bk = E(8, 0.6, 0.78), o = pr(8, 0.58, 0.61);
      if (p > 7) {
        const X = 290 + 200 * bk, k = 1 - 2 * bk;
        s += h.g(o, [0, 1].map(x => Array.from({ length: Math.max(BACK[x], FRONT[x]) }, (_, z) => { const a = X + (x - 1) * k * u, b = X + x * k * u, y = 280 - z * 68, r = z < BACK[x] ? 1 : 0; return h.poly([[a, y], [b, y], [b, y - 68], [a, y - 68]], { fill: RL[r], c: K.ink, w: 3.5 }); }).join('')).join(''));
        const cap = (x, a, t, l, r, n) => pop(x, 40, pr(8, a, a + 0.06), t, 38) + pop(x - 42, 302, pr(8, a + 0.03, a + 0.08), l, 34) + pop(x + 42, 302, pr(8, a + 0.03, a + 0.08), r, 34) + pop(x, 339, pr(8, a + 0.06, a + 0.12), n, 42, K.ok);
        s += cap(150, 0.46, '從前面看', '左欄', '右欄', '3、2') + cap(490, 0.77, '從後面看', '右欄', '左欄', '2、3') + pop(320, 160, pr(8, 0.88, 0.98), '左右相反', 38, K.pur) + h.arrow([320, 206], [320 - 55 * pr(8, 0.88, 1), 206], { c: K.pur, w: 7, s: 18 }) + h.arrow([320, 206], [320 + 55 * pr(8, 0.88, 1), 206], { c: K.pur, w: 7, s: 18 });
      }
      return s;
    },
    prac: [
      { q: '3 欄積木，由左到右，後排疊 2、0、1 層，前排疊 1、3、0 層。從前面看，由左到右每欄看到幾層？', calc: { f: 'front', back: [2, 0, 1], front: [1, 3, 0] }, opts: ['2、3、1', '3、3、1', '1、3、0'], ans: 0,
        why: '每一欄看最高的：2 和 1 看到 2，0 和 3 看到 3，1 和 0 看到 1，所以是 2、3、1。3、3、1 是把前後兩排加起來；1、3、0 只看了前排，漏了後面比較高的。' },
      { q: '3 欄積木，從前面看由左到右，後排疊 1、4、1 層，前排疊 2、1、2 層。走到右邊看，由左到右每一排看到幾層？', calc: { f: 'right', back: [1, 4, 1], front: [2, 1, 2] }, opts: ['4、2', '5、6', '2、1', '2、4'], ans: 3,
        why: '從右邊看，前排在左手邊。前排最高 2，後排最高 4，所以是 2、4。4、2 是左右弄反了；5、6 是把每一排加起來；2、1 只看了最靠右的那一欄。' },
      { q: '3 欄積木，由左到右，後排疊 3、1、2 層，前排疊 2、2、1 層。從前面看，一共看到幾個正方形？', calc: { f: 'count', back: [3, 1, 2], front: [2, 2, 1] }, fields: [{ suf: '個', t: 'num' }], ans: [7],
        why: '每一欄看最高的，是 3、2、2，一共 3＋2＋2＝7 個。寫 11 是把全部的積木都算進去；寫 5 是只數前排，漏了後面比較高的。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.BP = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
