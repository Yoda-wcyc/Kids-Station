/* anim/I.js — 🎬 I 多步驟問題：併式和括號（五上單元八 8-2）：(120＋30)÷3 的樹狀圖；300－(35＋15)×3－60 照「括號 → 先乘除後加減 → 由左而右」一塊一塊框起來算。介面見 math/anim.js 檔頭。 */
(function (G) {
  'use strict';
  const E = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, seg = (p, a, b) => E((p - a) / (b - a));
  const scOp = (sc, k) => (sc <= k ? seg(sc, k - 0.75, k - 0.55) : 1 - seg(sc, k + 0.1, k + 0.25));
  // 估字寬排算式：英數半形約 0.56 字高、其他（＋－×÷＝、中文）一個字高；每個記號各自置中，框框照估的寬度畫（估得比實際寬，不會壓到字）
  const tw = (s, z) => [...String(s)].reduce((a, ch) => a + (/[ -~]/.test(ch) ? 0.56 : 1) * z, 0);
  const lay = (toks, cx, z) => { const w = toks.map(t => tw(t, z) + 6), tot = w.reduce((a, b) => a + b, 0); let x = cx - tot / 2; return toks.map((t, i) => { const o = { t, x0: x, x1: x + w[i], cx: x + w[i] / 2 }; x += w[i]; return o; }); };
  const RULES = ['① 括號', '② 先乘除後加減', '③ 由左而右'];
  const R0 = ['300', '－', '(', '35', '＋', '15', ')', '×', '3', '－', '60'], R1 = ['＝', '300', '－', '50', '×', '3', '－', '60'], R2 = ['＝', '300', '－', '150', '－', '60'], R3 = ['＝', '150', '－', '60', '＝', '90'];
  const BOX = [[0, 2, 6], [1, 3, 5], [2, 1, 3]];   // 第幾步框哪一列的第幾～第幾個記號：① (35＋15)、② 50×3、③ 300－150
  const S = {
    id: 'I', title: '多步驟問題：併式和括號', icon: '🧩', H: 350,
    key: { cake: { a: 120, b: 30, n: 3, sum: 150, each: 50, wrong: 130 }, expr: R0.join(''), rows: [R1, R2, R3].map(r => r.join('')), ans: 90 },   // test 用自己的求值器對
    v0: { sc: 1, t1: 0, tr: 0, wr: 0, fx: 0, al: 0, ex: 0, r0: 0, r1: 0, r2: 0 },
    steps: [
      { t: '蛋糕 120 元、果汁 30 元，3 個人平分。每人要付幾元？', v: { t1: 1 } },
      { t: '分兩步算：120＋30＝150，150÷3＝50。每人付 50 元。', v: { tr: 2 }, ms: 2200, lin: ['tr'] },
      { t: '寫成一個算式：120＋30÷3？不對，這樣會先算 30÷3！', v: { wr: 1 } },
      { t: '要先算的部分加上括號：(120＋30)÷3＝150÷3＝50。', v: { fx: 1 } },
      { t: '算式的順序有規則：括號 → 先乘除後加減 → 由左而右。', v: { sc: 2, al: 1, ex: 1 }, ms: 1600, lin: ['sc'] },
      { t: '帶 300 元，買 3 組筆和尺（35＋15 元），再買 60 元的書。剩幾元？', v: { al: 0 } },
      { t: '第 1 步，先算括號：35＋15＝50。', v: { r0: 1 } },
      { t: '第 2 步，先乘除：50×3＝150。', v: { r1: 1 } },
      { t: '第 3 步，加減由左而右：300－150＝150，150－60＝90。剩 90 元！', v: { r2: 1 } }
    ],
    draw(v, h) {
      const C = h.C;
      let s = '';
      // ── 場景 1：樹狀圖（兩個葉子先合成 150，再 ÷3 變 50）＋錯的／對的併式
      const n1 = seg(v.tr, 0, 0.8), n2 = seg(v.tr, 1, 1.8);
      const node = (x, y, w, t, fill, c, op) => h.g(op, h.rect(x - w / 2, y - 27, w, 54, { fill, c, rx: 14, w: 2.5 }) + h.text(x, y + 9, t, { size: 24, fill: c === C.ink ? C.ink : c }));
      let a = '';
      a += h.line(150, 82, 240, 113, { c: C.mute, w: 3, op: n1 }) + h.line(330, 82, 240, 113, { c: C.mute, w: 3, op: n1 }) + h.text(240, 82, '＋', { size: 26, fill: C.pri, op: n1 });
      a += h.line(240, 162, 365, 193, { c: C.mute, w: 3, op: n2 }) + h.line(490, 162, 365, 193, { c: C.mute, w: 3, op: n2 }) + h.text(365, 162, '÷', { size: 26, fill: C.pri, op: n2 });
      a += node(150, 55, 140, '蛋糕 120', C.priL, C.pri, v.t1) + node(330, 55, 140, '果汁 30', C.priL, C.pri, v.t1) + node(490, 135, 110, '3 人', C.blueL, C.blue, v.t1);
      a += node(240, 135, 100, '150', C.paper, C.ink, n1) + node(365, 215, 150, '每人 50', C.okL, C.ok, n2);
      const wr = lay(['120', '＋', '30', '÷', '3', '＝', '130'], 300, 28);
      a += h.g(v.wr, h.rect(wr[2].x0 - 2, 266, wr[4].x1 - wr[2].x0 + 4, 40, { fill: C.noL, c: C.no, rx: 8 }) + wr.map(o => h.text(o.cx, 295, o.t, { size: 28 })).join('') + h.text(wr[6].x1 + 30, 295, '✗', { size: 28, fill: C.no }));
      const fx = lay(['(', '120', '＋', '30', ')', '÷', '3', '＝', '50'], 300, 28);
      a += h.g(v.fx, h.rect(fx[0].x0 - 2, 312, fx[4].x1 - fx[0].x0 + 4, 40, { fill: C.okL, c: C.ok, rx: 8 }) + fx.map(o => h.text(o.cx, 341, o.t, { size: 28, fill: o.t === '(' || o.t === ')' ? C.ok : C.ink })).join('') + h.text(fx[8].x1 + 30, 341, '✓', { size: 28, fill: C.ok }));
      s += h.g(scOp(v.sc, 1), a);

      // ── 場景 2：三條規則＋一列一列算（框起來的就是這一步先算的）
      let b = '', x = 320 - (RULES.reduce((a, t) => a + tw(t, 22) + 26, 0) + 72) / 2;
      RULES.forEach((t, k) => {
        const w = tw(t, 22) + 26, on = Math.max(v.al, h.clamp01(1 - Math.abs(v.r0 + v.r1 + v.r2 - (k + 1))));
        b += h.rect(x, 14, w, 44, { fill: C.paper, c: C.mute, rx: 10 }) + h.rect(x, 14, w, 44, { fill: C.priL, c: C.pri, w: 3, rx: 10, op: on }) + h.text(x + w / 2, 44, t, { size: 22, fill: on > 0.5 ? C.pri : C.ink });
        x += w; if (k < 2) { b += h.text(x + 18, 44, '→', { size: 22, fill: C.mute }); x += 36; }
      });
      const rows = [[R0, 120, v.ex], [R1, 185, v.r0], [R2, 250, v.r1], [R3, 315, v.r2]].map(([toks, y, op]) => ({ L: lay(toks, 320, 32), y, op }));
      rows.forEach(({ L, y, op }, i) => { b += L.map(o => h.text(o.cx, y, o.t, { size: 32, fill: i === 3 && o.t === '90' ? C.pri : C.ink, op })).join(''); });
      BOX.forEach(([ri, i0, i1], k) => {
        const { L, y } = rows[ri], op = [v.r0, v.r1, v.r2][k], x0 = L[i0].x0 - 2, x1 = L[i1].x1 + 2;
        b += h.g(op, h.rect(x0, y - 30, x1 - x0, 42, { c: C.pri, w: 3, rx: 8 }) + h.circ(70, y - 10, 18, { fill: C.pri }) + h.text(70, y - 2, k + 1, { size: 22, fill: C.paper }));
      });
      const L3 = rows[3].L[5];
      b += h.circ(L3.cx, 304, 25, { c: C.pri, w: 3, fill: 'none', op: v.r2 });
      s += h.g(scOp(v.sc, 2), b);
      return s;
    },
    prac: [
      { q: '媽媽帶 500 元，買 4 盒餅乾，每盒 85 元。列成一個算式，可以找回幾元？', calc: { f: 'expr', e: '500－85×4' }, fields: [{ suf: '元' }], ans: [160],
        why: '併式 500－85×4：先乘後減，85×4＝340，500－340＝160。' },
      { q: '3 個人平分 90 元的披薩和 30 元的飲料。哪一個併式是對的？', calc: { f: 'pick', want: 40 }, opts: ['90＋30÷3', '(90＋30)÷3', '90÷3＋30'], ans: 1,
        why: '要先把 90＋30 加起來再平分，所以加法要加括號：(90＋30)÷3＝120÷3＝40。' },
      { q: '照順序算：240－(36＋24)×3＝？', calc: { f: 'expr', e: '240－(36＋24)×3' }, fields: [{}], ans: [60],
        why: '先算括號 36＋24＝60，再乘 60×3＝180，最後減 240－180＝60。' }
    ]
  };
  (G.ANIM = G.ANIM || { segs: {} }).segs = G.ANIM.segs || {};
  G.ANIM.segs.I = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
