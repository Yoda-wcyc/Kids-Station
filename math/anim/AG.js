/* anim/AG.js — 🎬 AG 平均速率：總距離÷總時間（六下單元二）：去 1200 公尺每分鐘走 60、回來每分鐘走 40，平均是 2400÷50＝48，不是 (60＋40)÷2＝50。請另一個人用一樣的速率走 50 分鐘，多走 100 公尺就知道 50 不對。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：家和學校中間一條馬路，小安走一趟來回；小平在下面那條路用同一個速率走，兩個人比誰剛好到家。旁白、數字、練習跟原版一樣。 */
(function (G) {
  'use strict';
  const D = 1200, V1 = 60, V2 = 40, T1 = D / V1, T2 = D / V2, ALL = D * 2, TT = T1 + T2, BAD = (V1 + V2) / 2, AVG = ALL / TT;
  const X0 = 110, SC = 0.36, X = m => X0 + m * SC, B0 = 70, BM = 10;      // SC：1 公尺幾點；BM：時間長條 1 分鐘幾點
  // 走了 m 公尺時在哪裡：先去（往右）再回來（往左），走過頭就是負的
  const pos = m => m <= D ? m : ALL - m, walk = t => t <= T1 ? V1 * t : D + V2 * (t - T1);   // walk：小安過 t 分鐘走了幾公尺
  // 人、路、背景：AD、AG、AH 三段同一種畫法。x＝人現在的位置、y＝腳底、z＝大小（從腳底放大，位置不變）、d＝面向（1 右、-1 左），腳跟著位置擺動
  const f1 = n => n.toFixed(1), part = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
  const big = (h, x, y, z, inner) => h.g(1, inner, `translate(${f1(x * (1 - z))} ${f1(y * (1 - z))}) scale(${z})`);
  const man = (h, x, y, z, c, d) => {
    const k = h.C.ink, s = Math.sin(x / 9) * 9;
    return big(h, x, y, z, h.path(`M${f1(x - s)} ${y - 2}L${f1(x)} ${y - 19}L${f1(x + s)} ${y - 2}`, { c: k, w: 6 }) + h.path(`M${f1(x - 9)} ${y - 16}V${y - 29}Q${f1(x - 9)} ${y - 38} ${f1(x)} ${y - 38}Q${f1(x + 9)} ${y - 38} ${f1(x + 9)} ${y - 29}V${y - 16}Z`, { fill: c, c: k, w: 3 }) +
      h.line(x, y - 29, x + d * (6 + s * 0.6), y - 20, { c: k, w: 4 }) + h.circ(x, y - 47, 9, { fill: c, c: k, w: 3 }) + h.circ(x + d * 3.5, y - 46, 4.5, { fill: h.C.paper }));
  };
  const road = (h, y, ht) => h.rect(-900, y, 2440, ht, { fill: h.C.mute }) + h.line(-900, y, 1540, y, { w: 3 }) + h.line(-900, y + ht, 1540, y + ht, { w: 3 }) + h.line(-900, y + ht / 2, 1540, y + ht / 2, { c: h.C.paper, w: 4, dash: '22 18' });
  const S = {
    id: 'AG', title: '平均速率：總距離÷總時間', icon: '🏫', H: 396, look: 2,
    key: { d: D, v1: V1, v2: V2, t1: T1, t2: T2, all: ALL, tt: TT, bad: BAD, avg: AVG, X0, SC, B0, BM },   // test 重算
    v0: { in: 0, t: 0, go: 0, bk: 0, gs: 0, rb: 0, r50: 0, bar: 0, tot: 0, ra: 0, r48: 0, end: 0 },
    steps: [
      { t: '家到學校 1200 公尺。小安去的時候每分鐘走 60 公尺，回來每分鐘走 40 公尺。', v: { in: 1 }, ms: 1800, lin: ['in'] },
      { t: '去的時候：1200÷60＝20，走了 20 分鐘。', v: { t: T1, go: 1 }, ms: 3000, lin: ['t', 'go'] },
      { t: '回來走得慢：1200÷40＝30，走了 30 分鐘。', v: { t: TT, bk: 1 }, ms: 4500, lin: ['t', 'bk'] },
      { t: '來回平均每分鐘走幾公尺？有人把速率加起來÷2，算出 (60＋40)÷2＝50 公尺。', v: { gs: 1, rb: 1 }, ms: 1800, lin: ['gs'] },
      { t: '試試看：小平每分鐘都走 50 公尺，也走 50 分鐘。他多走了 100 公尺，所以 50 不對！', v: { r50: TT }, ms: 5000, lin: ['r50'] },
      { t: '走得慢的有 30 分鐘，走得快的只有 20 分鐘。慢的走比較久，所以平均會比較靠近 40。', v: { rb: 0, bar: 1 }, ms: 2800, lin: ['bar'] },
      { t: '所以要用總距離和總時間。總距離 1200×2＝2400 公尺，總時間 20＋30＝50 分鐘。', v: { tot: 1 }, ms: 3000, lin: ['tot'] },
      { t: '2400÷50＝48，平均每分鐘走 48 公尺。小平每分鐘都走 48 公尺，剛好和小安一起到家！', v: { ra: 1, r48: TT }, ms: 5000, lin: ['r48'] },
      { t: '記住：平均速率＝總距離÷總時間。兩段走的時間不一樣，不能把速率加起來÷2。', v: { end: 1 }, ms: 2400, lin: ['end'] }
    ],
    draw(v, h) {
      const C = h.C, c1 = h.clamp01, txt = (s, size, fill, anchor) => h.text(0, 0, s, { size, fill, anchor }), T = (x, y, s, size, fill, o) => h.text(x, y, s, Object.assign({ size, fill }, o));
      const race = v.r48 > 0 ? v.r48 : v.bar > 0 ? 0 : v.r50, t = race || v.t, m = walk(t);   // 重走一次的時候，小安跟小平一起從 0 分鐘開始
      const who = (m, y, c) => man(h, X(pos(m)), m <= D ? y : y + 28, 1.2, c, m <= D ? 1 : -1);   // 去走上面那邊，回來走下面那邊
      const tag = (y, s, c) => h.rect(567, y - 31, 70, 40, { fill: C.paper, c, w: 3, rx: 10 }) + T(602, y, s, 32, c);
      let s = h.band(-20, C.okL);

      // 家、學校和小安的路
      s += h.path(`M${X(0) - 34} 100V52H${X(0) + 34}V100Z`, { fill: C.priL, c: C.ink, w: 4 }) + h.path(`M${X(0) - 46} 54L${X(0)} 14L${X(0) + 46} 54Z`, { fill: C.pri, c: C.ink, w: 4 }) + T(X(0), 87, '家', 34);
      s += h.line(X(D), 44, X(D), 6, { w: 4 }) + h.path(`M${X(D)} 6H${X(D) + 28}V24H${X(D)}`, { fill: C.no, c: C.ink, w: 3 }) + h.rect(X(D) - 58, 44, 116, 56, { fill: C.purL, c: C.ink, w: 4, rx: 4 }) + T(X(D), 85, '學校', 36);
      s += road(h, 100, 92);
      const inn = part(v.in, 0, 0.35);
      s += h.g(inn, h.arrow([326, 50], [326 - 160 * inn, 50], { w: 4 }) + h.arrow([326, 50], [326 + 150 * inn, 50], { w: 4 })) + h.pop(324, 38, part(v.in, 0.2, 0.45), txt('1200 公尺', 38));
      s += h.line(X(0), 164, X(Math.min(m, D)), 164, { c: C.blueL, w: 7, op: c1(t * 2) }) + (m > D ? h.line(X(D), 190, X(pos(m)), 190, { c: C.priL, w: 7 }) : '');
      s += who(m, 161, C.blue) + tag(156, '小安', C.blue);
      s += T(326, 87, `${Math.floor(t + 1e-6)} 分鐘`, 36, C.ink, { op: c1(t * 2) });

      // 去、回各走幾分鐘：走到了才報時間
      const leg = (x, c, name, V, p0, p) => h.pop(x, 262, p0, txt(`${name} 每分鐘 ${V} 公尺`, 34, c)) + h.pop(x, 330, p, txt(`${D}÷${V}＝${D / V}`, 40, c));
      s += h.g(c1(1 - v.gs * 7), leg(164, C.blue, '去', V1, part(v.in, 0.4, 0.65), part(v.go, 0.88, 1)) + leg(476, C.pri, '回', V2, part(v.in, 0.7, 0.95), part(v.bk, 0.9, 1)));

      // 小平：一直用同一個速率走
      const ping = (op, V, r, q) => op > 0 ? h.g(op, road(h, 324, 58) + h.line(X(0), 326, X(0), 380, { c: C.paper, w: 6 }) + h.line(X(0), 375, X(Math.min(V * r, D)), 375, { c: C.purL, w: 7, op: c1(r) }) + man(h, X(pos(V * r)), 373, 1.2, C.pur, V * r <= D ? 1 : -1) + tag(366, '小平', C.pur)) + q : '';
      const out = c1(1 - v.bar * 9), over = part(v.r50, TT - 1.5, TT);
      s += ping(v.bar > 0 ? out : c1(v.gs * 7 - 1), BAD, v.r50, '');
      s += h.g(out, h.pop(320, 244, part(v.gs, 0.2, 0.5), txt('(60＋40)÷2＝50 ？', 44, C.pur)) + h.g(over, h.rect(X(-100), 372, 100 * SC, 11, { fill: C.no, c: C.ink, w: 3 })) + h.pop(150, 298, over, txt('✗ 多走 100 公尺', 36, C.no, 'start')));

      // 50 分鐘裡，快的和慢的各占多久；平均的箭頭往 40 靠
      const w1 = T1 * BM, w2 = T2 * BM, bo = c1(1 - v.tot * 10);
      if (v.bar > 0 && bo > 0) {
        const seg = (x, w, c, cl, n, V, p, q) => h.rect(x, 296, w * p, 44, { fill: cl, c, w: 4, rx: 6 }) + h.pop(x + w / 2, 330, q, txt(`${n} 分鐘`, 36, c)) + h.pop(x + w / 2, 378, q, txt(`每分鐘 ${V}`, 34, c));
        const mx = h.lerp(320, h.lerp(170, 470, (AVG - V2) / (V1 - V2)), part(v.bar, 0.7, 1)), no = part(v.bar, 0.52, 0.65);
        s += h.g(bo, seg(B0, w1, C.blue, C.blueL, T1, V1, part(v.bar, 0.08, 0.22), part(v.bar, 0.2, 0.3)) + seg(B0 + w1, w2, C.pri, C.priL, T2, V2, part(v.bar, 0.25, 0.45), part(v.bar, 0.42, 0.52)) +
          h.g(no, h.line(170, 262, 470, 262, { w: 5 }) + h.line(170, 252, 170, 272, { w: 5, c: C.pri }) + h.line(470, 252, 470, 272, { w: 5, c: C.blue }) + T(136, 274, V2, 36, C.pri) + T(504, 274, V1, 36, C.blue) + h.poly([[mx, 260], [mx - 13, 240], [mx + 13, 240]], { fill: C.ok, c: C.ink, w: 3 }) + T(mx, 233, '平均', 34, C.ok)));
      }

      // 兩段接起來：總距離、總時間
      const to = c1(1 - v.r48 * 1.2);
      if (v.tot > 0 && to > 0) {
        const line = (y, name, a, b, wa, unit, sum, p) => {
          const g = (1 - part(v.tot, p + 0.24, p + 0.32)) * 24, q = part(v.tot, p + 0.06, p + 0.14), r = part(v.tot, p + 0.14, p + 0.22);
          return h.pop(66, y + 39, part(v.tot, p, p + 0.08), txt(name, 36)) + h.g(q, h.rect(126, y, wa, 54, { fill: C.blueL, c: C.blue, w: 4, rx: 6 }) + T(126 + wa / 2, y + 39, a, 36, C.blue)) + h.g(r, h.rect(126 + wa + g, y, 270 - wa, 54, { fill: C.priL, c: C.pri, w: 4, rx: 6 }) + T(126 + wa + g + (270 - wa) / 2, y + 39, b, 36, C.pri)) + h.pop(518, y + 40, part(v.tot, p + 0.34, p + 0.44), txt(`＝${sum} ${unit}`, 36, C.ok));
        };
        s += h.g(to, line(218, '總距離', D, D, 135, '公尺', ALL, 0.06) + line(306, '總時間', T1, T2, 108, '分鐘', TT, 0.54));
      }

      // 用 48 再走一次，剛好一起到家
      const eo = c1(1 - v.end * 10);
      s += ping(c1(v.r48 * 1.2 - 0.6) * eo, AVG, v.r48, '');
      s += h.g(eo, h.pop(320, 244, part(v.r48, 1, 4), txt('2400÷50＝48', 46, C.ok)) + h.pop(320, 300, part(v.r48, TT - 1.5, TT), txt('✓ 一起到家！', 38, C.ok)));
      s += h.pop(320, 252, part(v.end, 0.08, 0.3), txt('平均速率＝總距離÷總時間', 44, C.ok)) + h.pop(320, 308, part(v.end, 0.35, 0.55), txt('2400÷50＝48', 40, C.ok));
      s += h.pop(320, 370, part(v.end, 0.58, 0.76), txt('(60＋40)÷2', 40, C.mute)) + h.line(206, 357, 206 + 228 * part(v.end, 0.82, 1), 357, { c: C.no, w: 7, op: part(v.end, 0.82, 0.84) });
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
