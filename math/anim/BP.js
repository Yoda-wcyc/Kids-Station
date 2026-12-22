/* anim/BP.js — 🎬 BP 三視圖（七下 6-3）：後排 3、1，前排 1、2 的積木，往前、往左、往下「壓扁」成三個方向的樣子；看最高的，不是加起來。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const BACK = [3, 1], FRONT = [1, 2], ROWS = [FRONT, BACK];      // ROWS[d]：d＝0 前排、1 後排；[左欄, 右欄] 疊幾層
  const CUBES = [1, 0].flatMap(d => [0, 1].flatMap(x => Array.from({ length: ROWS[d][x] }, (_, z) => [x, d, z])));   // 由遠到近的順序，後畫的蓋在前面
  // 看的方向：往右 1 格＝ax、往後 1 格＝(dx, −dy)、往上 1 格＝zy
  const TOP = { ax: 1, dx: 0, dy: 1, zy: 0 }, OBL = { ax: 1, dx: 0.5, dy: 0.4, zy: 1 }, FR = { ax: 1, dx: 0, dy: 0, zy: 1 }, RT = { ax: 0, dx: 1, dy: 0, zy: 1 };
  const S = {
    id: 'BP', title: '三視圖：從三個方向看積木', icon: '🧱', H: 404,
    key: { back: BACK, front: FRONT, total: CUBES.length, cubes: CUBES },
    // p＝第幾步；u：1 格幾點；cx, cy：圖的中心；sep：前後兩排拉開；n：放了幾個；up：錯法的紅框往上飛；bk：繞到後面
    v0: Object.assign({ p: 1, u: 90, cx: 320, cy: 190, sep: 0, n: 0, up: 0, bk: 0, fl: 0 }, TOP),
    steps: [
      { t: '地板分成 2 欄、前後 2 排。後排 3、1，前排 1、2，數字是那一格疊幾層。', v: { fl: 1 } },
      { t: '照著數字疊積木。先把兩排拉開來數：3＋1＋1＋2＝7 個。', v: Object.assign({ p: 2, u: 60, cy: 178, sep: 1, n: 7 }, OBL), ms: 3000, lin: ['n'] },
      { t: '兩排推回去，有些積木被擋住了。從前面、右邊、上面看到的，叫前視圖、右視圖、上視圖，合起來就是三視圖。', v: { p: 3, sep: 0, cy: 200 }, ms: 1500 },
      { t: '從前面看，前後兩排壓在一起，每一欄看最高的。左欄 3 和 1，看到 3；右欄 1 和 2，看到 2。', v: Object.assign({ p: 4, u: 68, cy: 186 }, FR), ms: 2400 },
      { t: '錯法：左欄算成 3＋1＝4 層。前面那 1 個只是擋在前面，沒有疊到上面去。', v: { p: 5, up: 1 }, ms: 2000 },
      { t: '走到右邊看，前排會在左手邊。前排 1 和 2，看到 2；後排 3 和 1，看到 3。', v: Object.assign({ p: 6 }, RT), ms: 2400 },
      { t: '從上面看，4 格都有積木，是 2×2 的正方形。疊幾層就看不出來了。', v: Object.assign({ p: 7, u: 90, cy: 190 }, TOP), ms: 2400 },
      { t: '繞到後面看，左右會相反。從前面看是 3、2，從後面看是 2、3。', v: Object.assign({ p: 8, u: 60, cx: 165, cy: 186, bk: 1 }, FR), ms: 3400 }
    ],
    draw(v, h) {
      const K = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1), on = n => c1(1 - Math.abs(v.p - n) * 2.2), u = v.u;
      const T = (x, y, s, o) => h.text(x, y, s, Object.assign({ size: 26 }, o)), RL = [K.priL, K.blueL], RC = [K.pri, K.blue];
      const base = v.cy + (2 * v.dy + 3 * v.zy) * u / 2;
      const at = (x, d, z, row) => [v.cx + ((x - 1) * v.ax + (d - 1) * v.dx) * u + (row ? -160 : 170) * v.sep, base - (d * v.dy + z * v.zy) * u];
      const face = (ps, f, c, over, oo) => h.poly(ps, { fill: f, c, w: 3 }) + (over ? h.poly(ps, { fill: over, op: oo }) : '');
      let s = '';
      [1, 0].forEach(d => {
        for (let x = 0; x < 2; x++) s += h.poly([at(x, d, 0, d), at(x + 1, d, 0, d), at(x + 1, d + 1, 0, d), at(x, d + 1, 0, d)], { fill: K.paper, c: RC[d], w: 3, op: v.fl });
        CUBES.forEach(([x, y, z], i) => {
          if (y !== d) return;
          const op = c1(v.n - i), dz = z + (1 - op) * 0.8, P = (a, b, c) => at(x + a, d + b, dz + c, d);
          s += h.g(op, (v.ax > 0.02 && v.zy > 0.02 ? face([P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(0, 0, 1)], RL[d], RC[d]) : '')
            + (v.dx > 0.02 && v.zy > 0.02 ? face([P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), P(1, 0, 1)], RL[d], RC[d], RC[d], 0.3 * v.ax) : '')
            + (v.dy > 0.02 && v.ax > 0.02 ? face([P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)], RL[d], RC[d], K.paper, 0.45 * v.zy) : ''));
          const m = h.mix(P(0, 0, 0), P(1, 0, 1), 0.5); s += T(m[0], m[1] + 9, i + 1, { op: on(2) * half(op) });
        });
      });
      // 第 1 步：俯視的地板
      const L = 320 - 90, tag = n => h.g(on(n), T(L - 50, 154, '後排', { fill: K.blue }) + T(L - 50, 244, '前排', { fill: K.pri }) + T(275, 88, '左欄') + T(365, 88, '右欄'));
      s += tag(1) + h.g(on(1), [0, 1].map(d => ROWS[d].map((n, x) => T(275 + 90 * x, 245 - 90 * d + 9, n, { size: 40 })).join('')).join('') + h.arrow([320, 346], [320, 294], { c: K.ink }) + T(320, 382, '前面'));
      s += h.g(on(2), T(320, 38, '一共 4＋3＝7 個', { size: 28 }) + T(175, 336, '後排 3＋1＝4 個', { fill: K.blue }) + T(475, 336, '前排 1＋2＝3 個', { fill: K.pri }));
      s += h.g(on(3), h.arrow([290, 374], [290, 326], {}) + T(238, 368, '前面') + h.arrow([500, 230], [430, 230], {}) + T(538, 239, '右邊') + h.arrow([392, 66], [392, 128], {}) + T(438, 92, '上面'));
      // 壓扁後：每一直排下面寫看到幾層
      const col = (x0, a, b, y) => T(x0 - 34, y, a[0], { fill: a[2] }) + T(x0 + 34, y, b[0], { fill: b[2] }) + T(x0 - 34, y + 32, a[1] + ' 層', { size: 24 }) + T(x0 + 34, y + 32, b[1] + ' 層', { size: 24 });
      const side = (n, l, r, c) => h.g(on(n), l.map((x, i) => T(125, 150 + 40 * i, x, { fill: i ? K.ok : null })).join('') + r.map((x, i) => T(515, 150 + 40 * i, x, { fill: i ? K.ok : null })).join('') + T(320, 394, c));
      const YB = 186 + 102 + 30;
      s += h.g(Math.max(on(4), on(5)), col(320, ['左欄', 3], ['右欄', 2], YB)) + side(4, ['左欄 3 和 1', '看到 3'], ['右欄 1 和 2', '看到 2'], '從前面看（前視圖）：3、2');
      if (on(5) > 0) { const q = h.lerp(0, 3, v.up); s += h.g(on(5), h.rect(252, 288 - 68 * (q + 1), 68, 68, { fill: K.noL, c: K.no, w: 4, dash: '8 6' }) + T(286, 288 - 68 * q - 24, '✗', { size: 34, fill: K.no }) + T(130, 60, '3＋1＝4 層 ✗', { fill: K.no, op: half(v.up) }) + T(515, 150, '這 1 個在前面') + T(515, 190, '不是在上面') + T(320, 394, '看最高的，不是加起來')); }
      s += h.g(on(6), col(320, ['前排', 2, K.pri], ['後排', 3, K.blue], YB)) + side(6, ['前排 1 和 2', '看到 2'], ['後排 3 和 1', '看到 3'], '從右邊看（右視圖）：2、3');
      s += tag(7) + h.g(on(7), T(320, 336, '從上面看（上視圖）：2×2') + T(320, 376, '看不出疊幾層', { fill: K.mute }));
      const bk = c1(v.bk * 2 - 1);
      if (bk > 0.01) {   // 前面的樣子快排好時，才滑出後面看到的：同一個樣子左右翻過來，後排在前
        const X = v.cx + 310 * bk, k = 1 - 2 * bk, o = c1(bk * 3), t = c1((bk - 0.75) * 4);
        s += h.g(o, [0, 1].map(x => Array.from({ length: Math.max(BACK[x], FRONT[x]) }, (_, z) => { const a = X + (x - 1) * k * u, b = X + x * k * u, y = 276 - z * 60, r = z < BACK[x] ? 1 : 0; return h.poly([[a, y], [b, y], [b, y - 60], [a, y - 60]], { fill: RL[r], c: RC[r], w: 3 }); }).join('')).join(''));
        s += h.g(t, T(165, 60, '從前面看') + T(475, 60, '從後面看') + T(133, 308, '左欄', { size: 24 }) + T(197, 308, '右欄', { size: 24 }) + T(443, 308, '右欄', { size: 24 }) + T(507, 308, '左欄', { size: 24 }) + T(165, 354, '3、2', { size: 30 }) + T(475, 354, '2、3', { size: 30 }) + T(320, 394, '左右相反'));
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
