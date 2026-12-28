/* anim/A.js — 🎬 A 範圍裡的倍數（遊湖船今天載了 410～600 人、每趟坐滿 21 人，最少 420、最多 588）。介面見 math/anim.js 檔頭。
   2026-12-28 新畫法：數線＝水面，船每次跳 21。旁白、數字、步驟、練習都跟原版一樣，只換畫法。look: 2＝新版面（見 anim.html 的 .v2）。 */
(function (G) {
  'use strict';
  const LO = 410, HI = 600, PER = 21, V0 = 362, V1 = 638, X0 = 40, X1 = 600;
  const X = v => X0 + (v - V0) * (X1 - X0) / (V1 - V0), Y = 206, FIRST = 378, TOP = 62, BOT = 308;   // 數線從 21×18＝378 開始畫
  const c1 = t => Math.max(0, Math.min(1, t)), mix = (a, b, t) => a + (b - a) * t;
  const back = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);   // 彈一下再停
  // 船：原點在水面正中央
  const boat = (h, x, y, z, tilt) => h.g(1, h.path('M0 -16V-60', { c: h.C.ink, w: 4 }) + h.path('M4 -58Q24 -42 24 -22H4Z', { fill: h.C.pri, c: h.C.ink, w: 3 }) + h.path('M-4 -52Q-20 -38 -20 -22H-4Z', { fill: h.C.paper, c: h.C.ink, w: 3 }) +
    h.path('M-30 -16H30Q27 6 14 6H-14Q-27 6 -30 -16Z', { fill: h.C.blue, c: h.C.ink, w: 3 }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${z.toFixed(3)})`);
  const S = {
    id: 'A', title: '範圍裡的倍數', icon: '⛵', H: 366, look: 2,
    key: { per: PER, lo: LO, hi: HI, out: [399, 609], min: 420, max: 588 },   // 動畫裡標的數字（test 用暴力法對）
    v0: { line: 0, who: 0, go: 0, box: 0, k: 0, tip: 0 },
    steps: [
      { t: '遊湖船今天載了大約 410～600 人，每趟都剛好坐滿 21 人。最少、最多各幾人？', v: { line: 1, who: 1 }, ms: 1500, lin: ['who'] },
      { t: '先在數線上把 410～600 框起來。答案一定要在框裡。', v: { go: 1, box: 1 }, ms: 1300 },
      { t: '人數一定是 21 的倍數，每次跳 21。跳到 21×19＝399，還沒到 410，在框外 ✗', v: { k: 2 }, ms: 1500, lin: ['k'] },
      { t: '再跳一次：21×20＝420，第一個跳進框裡 → 最少 420 人 ✓', v: { k: 3 }, ms: 1000 },
      { t: '一直跳……21×28＝588，還在框裡 → 最多 588 人 ✓', v: { k: 11 }, ms: 3200, lin: ['k'] },
      { t: '再跳一次是 21×29＝609，超過 600，跳出框外 ✗', v: { k: 12 }, ms: 1000 },
      { t: '答案要落在框裡！先算 410÷21＝19…11：19 趟不夠，要從 20 趟開始。', v: { tip: 1 } }
    ],
    draw(v, h) {
      const C = h.C, n = Math.floor(v.k + 1e-6), fr = c1(v.k - n), inBox = x => x >= LO && x <= HI;
      const at = i => c1((v.k - i + 0.2) / 0.2);   // 船快跳到第 i 個點時，數字才彈出來
      const pop = (x, y, p, inner) => p > 0 ? h.g(1, inner, `translate(${x} ${y}) scale(${back(p).toFixed(3)})`) : '';
      const num = (x, y, s, fill, a) => h.text(x, y, s, { size: 34, fill, anchor: a });
      // 水面往左右多畫一大塊，寬螢幕才會滿版
      let s = h.g(v.line, h.rect(-900, Y, 2440, 400, { fill: C.blueL }));
      // 框（410～600）由左往右拉開
      const w = (X(HI) - X(LO)) * v.box;
      s += h.rect(X(LO), TOP, w, BOT - TOP, { fill: C.priL, op: 0.6 * v.box, rx: 14 }) + h.rect(X(LO), TOP, w, BOT - TOP, { c: C.pri, w: 4 + 4 * v.tip, dash: '12 8', op: v.box, rx: 14 });
      s += pop(X(LO), TOP - 14, c1(v.box * 3), num(0, 0, LO, C.pri)) + pop(X(HI), TOP - 14, c1(v.box * 3 - 2), num(0, 0, HI, C.pri));
      s += h.g(v.line, h.line(-900, Y, 1540, Y, { w: 4, c: C.blue })) + h.text(X0 - 6, Y + 40, '…', { size: 34, fill: C.mute, op: v.box });
      // 跳過的弧線和點（中間的倍數只留點，數字只寫框邊那四個）
      for (let j = 0; j <= n; j++) {
        const a = FIRST + PER * j, op = j < n ? 1 : fr;
        if (j > 0) s += h.path(`M${X(a - PER)} ${Y}Q${(X(a - PER) + X(a)) / 2} ${Y - 56} ${X(a)} ${Y}`, { c: C.blue, w: 3, op: op * 0.75 });
        if (j < n) s += h.circ(X(a), Y, 8, { fill: inBox(a) ? C.ok : C.mute, c: C.paper, w: 3 });
      }
      // 399、609 靠框外，420、588 靠框內，數字才不會碰在一起
      s += pop(X(399) + 15, Y + 44, at(2), num(0, 0, 399, C.mute, 'end') + num(-16, 42, '✗', C.no, 'end'));
      s += pop(X(LO) + 10, Y + 44, at(3), num(0, 0, 420, C.ink, 'start') + num(0, 42, '✓ 最少', C.ok, 'start'));
      s += pop(X(HI) - 10, Y + 44, at(11), num(0, 0, 588, C.ink, 'end') + num(0, 42, '✓ 最多', C.ok, 'end'));
      s += pop(X(609) - 9, Y + 44, at(12), num(0, 0, 609, C.mute, 'start') + num(16, 42, '✗', C.no, 'start'));
      // 21 位乘客：一個一個出現，出發時跳上船
      const bx = mix(165, X(FIRST - PER + PER * v.k), v.go), hop = 4 * fr * (1 - fr);
      if (v.go < 0.99) {
        for (let i = 0; i < 21; i++) {
          const p = back(c1(v.who * 27 - i - 1)), g = c1(v.go * 2.2 - i * 0.03), x = mix(336 + (i % 7) * 40, bx, g), y = mix(88 + Math.floor(i / 7) * 42, Y - 30, g) - 50 * 4 * g * (1 - g) * 0.5;
          if (p > 0 && g < 1) s += h.g(1, h.circ(0, -9, 8, { fill: [C.pri, C.ok, C.pur][i % 3] }) + h.path('M-12 14Q-12 1 0 1Q12 1 12 14Z', { fill: [C.pri, C.ok, C.pur][i % 3] }), `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(p * (1 - 0.6 * g)).toFixed(3)})`);
        }
        s += h.text(456, 48, '每趟 21 人', { size: 40, op: c1(v.who * 4) * c1(1 - v.go * 4) });
      }
      s += h.g(v.line, boat(h, bx, Y - 44 * hop - 26 * Math.sin(Math.PI * v.go) + 3, mix(2.3, 0.9, v.go), -8 * Math.sin(2 * Math.PI * fr)));
      // 一直跳的時候，船上面報現在跳到幾
      s += h.text(bx, Y - 108, FIRST - PER + PER * n, { size: 34, halo: 1, op: c1(Math.min(v.k - 3, 11 - v.k) * 5) });
      s += h.text(320, 350, '答案要落在框裡', { size: 38, fill: C.pri, op: v.tip });
      return s;
    },
    prac: [
      { q: '一箱蘋果大約 250～330 顆，每 18 顆裝一盒，剛好裝完。最少有幾顆？最多有幾顆？', calc: { f: 'range', a: 18, lo: 250, hi: 330 }, fields: [{ lab: '最少', suf: '顆' }, { lab: '最多', suf: '顆' }], ans: [252, 324],
        why: '250÷18＝13…16，18×13＝234 不到 250，要 14 盒：18×14＝252。330÷18＝18…6，18×18＝324。' },
      { q: '一批鉛筆大約 400～480 枝，每 14 枝裝一盒，剛好裝完。最少有幾枝？最多有幾枝？', calc: { f: 'range', a: 14, lo: 400, hi: 480 }, fields: [{ lab: '最少', suf: '枝' }, { lab: '最多', suf: '枝' }], ans: [406, 476],
        why: '400÷14＝28…8，14×28＝392 不到 400，要 29 盒：14×29＝406。480÷14＝34…4，14×34＝476。' },
      { q: '一袋彈珠大約 610～700 顆，每 24 顆裝一包，剛好裝完。最少有幾顆？最多有幾顆？', calc: { f: 'range', a: 24, lo: 610, hi: 700 }, fields: [{ lab: '最少', suf: '顆' }, { lab: '最多', suf: '顆' }], ans: [624, 696],
        why: '610÷24＝25…10，24×25＝600 不到 610，要 26 包：24×26＝624。700÷24＝29…4，24×29＝696。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.A = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
