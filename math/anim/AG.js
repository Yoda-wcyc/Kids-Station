/* anim/AG.js — 🎬 AG 平均速率：總距離÷總時間（六下單元二）：去 1200 公尺每分鐘走 60、回來每分鐘走 40，平均是 2400÷50＝48，不是 (60＋40)÷2＝50。請另一個人用一樣的速率走 50 分鐘，多走 100 公尺就知道 50 不對。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const D = 1200, V1 = 60, V2 = 40, T1 = D / V1, T2 = D / V2, ALL = D * 2, TT = T1 + T2, BAD = (V1 + V2) / 2, AVG = ALL / TT;
  const X0 = 110, SC = 0.36, X = m => X0 + m * SC, B0 = 70, BM = 10;      // SC：1 公尺幾點；BM：時間長條 1 分鐘幾點
  // 走了 m 公尺時在哪裡：先去（往右）再回來（往左），走過頭就是負的
  const pos = m => m <= D ? m : ALL - m, walk = t => t <= T1 ? V1 * t : D + V2 * (t - T1);   // walk：小安過 t 分鐘走了幾公尺
  // 跑道和人：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、d＝面向（1 右、-1 左），腳跟著位置擺動
  const man = (h, x, y, c, d) => { const s = Math.sin(x / 9) * 9; return h.line(x, y - 20, x + s, y, { c, w: 5 }) + h.line(x, y - 20, x - s, y, { c, w: 5 }) + h.line(x, y - 33, x, y - 20, { c, w: 11 }) + h.line(x, y - 32, x + d * 11, y - 23, { c, w: 4 }) + h.circ(x, y - 46, 9, { fill: c }) + h.line(x, y - 51, x + d * 14, y - 51, { c, w: 4 }); };
  const road = (h, x0, x1, y, ht) => h.rect(x0, y, x1 - x0, ht, { fill: h.C.paper, c: h.C.mute, w: 3, rx: 8 });
  const S = {
    id: 'AG', title: '平均速率：總距離÷總時間', icon: '🏫', H: 404,
    key: { d: D, v1: V1, v2: V2, t1: T1, t2: T2, all: ALL, tt: TT, bad: BAD, avg: AVG, X0, SC, B0, BM },   // test 重算
    v0: { in: 0, t: 0, go: 0, bk: 0, gs: 0, rb: 0, r50: 0, bar: 0, tot: 0, ra: 0, r48: 0, end: 0 },
    steps: [
      { t: '家到學校 1200 公尺。小安去的時候每分鐘走 60 公尺，回來每分鐘走 40 公尺。', v: { in: 1 } },
      { t: '去的時候：1200÷60＝20，走了 20 分鐘。', v: { t: T1, go: 1 }, ms: 3000, lin: ['t'] },
      { t: '回來走得慢：1200÷40＝30，走了 30 分鐘。', v: { t: TT, bk: 1 }, ms: 4500, lin: ['t'] },
      { t: '來回平均每分鐘走幾公尺？有人把速率加起來÷2，算出 (60＋40)÷2＝50 公尺。', v: { gs: 1, rb: 1 } },
      { t: '試試看：小平每分鐘都走 50 公尺，也走 50 分鐘。他多走了 100 公尺，所以 50 不對！', v: { r50: TT }, ms: 6000, lin: ['r50'] },
      { t: '走得慢的有 30 分鐘，走得快的只有 20 分鐘。慢的走比較久，所以平均會比較靠近 40。', v: { gs: 0, rb: 0, bar: 1 }, ms: 1400 },
      { t: '所以要用總距離和總時間。總距離 1200×2＝2400 公尺，總時間 20＋30＝50 分鐘。', v: { bar: 0, tot: 1, ra: 1 } },
      { t: '2400÷50＝48，平均每分鐘走 48 公尺。小平每分鐘都走 48 公尺，剛好和小安一起到家！', v: { r48: TT }, ms: 6000, lin: ['r48'] },
      { t: '記住：平均速率＝總距離÷總時間。兩段走的時間不一樣，不能把速率加起來÷2。', v: { tot: 0, ra: 0, end: 1 } }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, half = x => c1(x * 2 - 1);
      const T = (x, y, s, size, o) => h.text(x, y, s, Object.assign({ size: size || 24 }, o));
      const box = (x, y, w, s, fill, c, size) => h.rect(x, y, w, 46, { fill, c, rx: 10 }) + T(x + w / 2, y + 32, s, size || 26);
      const house = (x, y, c, cl) => h.rect(x - 18, y - 24, 36, 24, { fill: cl, c, w: 3 }) + h.poly([[x - 24, y - 24], [x, y - 42], [x + 24, y - 24]], { fill: c, c }) + h.rect(x - 5, y - 14, 10, 14, { fill: c });
      const lines = (y, ht) => h.line(X(0), y, X(0), y + ht, { c: C.mute, w: 2, dash: '6 6' }) + h.line(X(D), y, X(D), y + ht, { c: C.mute, w: 2, dash: '6 6' });
      const who = (m, y, c) => man(h, X(pos(m)), m <= D ? y : y + 34, c, m <= D ? 1 : -1);   // 去走上面那邊，回來走下面那邊
      let s = '';

      // 小安的路（重走一次的時候，跟小平一起從 0 分鐘開始）
      const t = v.r48 > 0 ? v.r48 : v.r50 > 0 && v.rb > 0 ? v.r50 : v.t, m = walk(t);
      s += h.span(X(0), X(D), 42, '1200 公尺', { size: 26 }) + house(X(0), 96, C.ok, C.okL) + house(X(D), 96, C.pur, C.purL) + T(X(0) - 32, 88, '家', 26, { anchor: 'end' }) + T(X(D) + 32, 88, '學校', 26, { anchor: 'start' });
      s += road(h, 70, 582, 96, 96) + lines(98, 92);
      s += h.rect(X(0), 143, X(Math.min(m, D)) - X(0), 7, { fill: C.blueL, c: C.blue, w: 1 }) + (m > D ? h.rect(X(pos(m)), 178, X(D) - X(pos(m)), 7, { fill: C.priL, c: C.pri, w: 1 }) : '');
      s += T(588, 152, '小安', 22, { anchor: 'start', fill: C.blue, op: half(v.in) }) + who(m, 150, C.blue) + T(326, 82, `過了 ${Math.floor(t + 1e-6)} 分鐘`, 24, { op: c1(t * 2) });
      s += h.g(half(v.go), box(20, 202, 292, '去 1200÷60＝20 分鐘', C.blueL, C.blue, 25)) + h.g(half(v.bk), box(328, 202, 292, '回 1200÷40＝30 分鐘', C.priL, C.pri, 25));
      s += h.g(c1(1 - v.go * 2), box(20, 202, 292, '去：每分鐘 60 公尺', C.blueL, C.blue, 25)) + h.g(c1(1 - v.bk * 2), box(328, 202, 292, '回：每分鐘 40 公尺', C.priL, C.pri, 25));

      // 猜 50
      s += h.g(half(v.gs) * c1(1 - v.r50 / 2), h.rect(40, 276, 560, 104, { fill: C.purL, c: C.pur, rx: 12 }) + T(320, 318, '(60＋40)÷2＝50', 32) + T(320, 360, '平均每分鐘走 50 公尺？', 26));

      // 小平：一直用同一個速率走
      const ping = (op, V, r) => {
        if (op <= 0) return '';
        const q = V * r;
        return h.g(op, road(h, 70, 582, 264, 88) + lines(266, 84) + who(q, 314, C.pur) + T(588, 316, '小平', 22, { anchor: 'start', fill: C.pur }));
      };
      s += ping(half(v.rb) * c1(v.r50 / 2 - 1), BAD, v.r50) + ping(half(v.ra) * c1(v.r48 / 2 - 1), AVG, v.r48);   // 剛出發就要看得到人
      s += h.g(half(v.rb), T(320, 388, '✗ 走 50×50＝2500 公尺，多 100 公尺', 27, { fill: C.no, op: c1(v.r50 - TT + 1) }));
      s += h.g(half(v.ra), T(320, 388, '✓ 48×50＝2400 公尺，剛好到家', 27, { fill: C.ok, op: c1(v.r48 - TT + 1) }));

      // 50 分鐘裡，快的和慢的各占多久
      const w1 = T1 * BM, w2 = T2 * BM;
      s += h.g(half(v.bar), T(320, 284, '走的時間一共 50 分鐘', 25) + h.rect(B0, 296, w1, 44, { fill: C.blueL, c: C.blue, w: 3 }) + h.rect(B0 + w1, 296, w2, 44, { fill: C.priL, c: C.pri, w: 3 }) +
        T(B0 + w1 / 2, 327, '20 分鐘', 26) + T(B0 + w1 + w2 / 2, 327, '30 分鐘', 26) + T(B0 + w1 / 2, 372, '每分鐘 60 公尺', 24, { fill: C.blue }) + T(B0 + w1 + w2 / 2, 372, '每分鐘 40 公尺', 24, { fill: C.pri }));
      s += h.g(half(v.tot) * c1(1 - v.r48 / 2), box(60, 274, 520, '總距離 1200×2＝2400 公尺', C.okL, C.ok, 28) + box(60, 336, 520, '總時間 20＋30＝50 分鐘', C.okL, C.ok, 28));
      s += h.g(half(v.end), h.rect(40, 264, 560, 128, { fill: C.okL, c: C.ok, rx: 12 }) + T(320, 308, '平均速率＝總距離÷總時間', 31) + T(320, 346, '2400÷50＝48', 28) + T(320, 380, '✗ (60＋40)÷2＝50', 25, { fill: C.no }));
      return s;
    },
    prac: [
      { q: '小安騎車，前 1 小時每小時騎 20 公里，後 3 小時每小時騎 12 公里。平均時速是幾公里？', calc: { f: 'avg', legs: [[20, 1], [12, 3]] }, opts: ['16 公里', '14 公里', '8 公里', '56 公里'], ans: 1,
        why: '總距離 20×1＋12×3＝56 公里，總時間 1＋3＝4 小時，56÷4＝14（公里）。16 公里是 (20＋12)÷2，沒想到慢的騎比較久；8 公里是忘了後面每小時 12 公里騎了 3 小時；56 公里是總距離，還沒除以時間。' },
      { q: '去公園 600 公尺，去的時候每分鐘走 60 公尺，回來走同一條路，每分鐘走 30 公尺。來回平均每分鐘走幾公尺？', calc: { f: 'round', d: 600, v: [60, 30] }, fields: [{ lab: '每分鐘', suf: '公尺' }], ans: [40],
        why: '總距離 600×2＝1200 公尺。去 600÷60＝10 分鐘，回來 600÷30＝20 分鐘，總時間 30 分鐘，1200÷30＝40。寫 45 是把兩個速率加起來÷2；寫 20 是只算了去的 600 公尺。' },
      { q: '一條山路長 6 公里，上山每小時走 2 公里，下山每小時走 3 公里。上山再下山，平均時速是幾公里？', calc: { f: 'round', d: 6, v: [2, 3] }, opts: ['2.5 公里', '1.2 公里', '2.4 公里'], ans: 2,
        why: '上山 6÷2＝3 小時，下山 6÷3＝2 小時，總時間 5 小時。總距離 6×2＝12 公里，12÷5＝2.4（公里）。2.5 公里是 (2＋3)÷2；1.2 公里是 6÷5，只算了一趟的距離。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.AG = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
