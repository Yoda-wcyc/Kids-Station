/* 國二 八下 3-4 中垂線與角平分線性質（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：中垂線上的點到兩端一樣遠、角平分線上的點到兩邊一樣遠、反過來也成立；等腰三角形。不考：外心、內心（g9a8）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖照題目的數字畫（條件題畫示意圖）。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, Z0 = [0, 0];
  function fig(o, t) { var q = {}; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); q.pt = {}; Object.keys(o.pt).forEach(function (k) { q.pt[k] = G.turn(o.pt[k], Z0, t || 0); }); return H.fig(q); }   // t＝整張圖轉幾度
  var cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); }, deg = function (a, err) { return H.num(a, { suf: '度', err: err }); };
  var s1 = function (o) { return o.s; }, any = function (r) { return H.ri(r, 0, 359); }, root = function (a, b, op) { return '√{' + a + '²' + (op || '−') + b + '²}'; };
  var mul = function (o, k) { Object.keys(o.pt).forEach(function (n) { o.pt[n] = [o.pt[n][0] * k, o.pt[n][1] * k]; }); return o; };
  var PB = '中垂線上的點到線段兩端一樣遠', AB = '角平分線上的點到角的兩邊一樣遠';
  // 直角三角形 [斜邊, 股, 股]；動畫用過的 5-3-4、10-6-8 不放
  var T = [[[17, 8, 15], [29, 21, 20]], [[20, 16, 12], [25, 15, 20]], [[15, 12, 9], [26, 10, 24]], [[29, 20, 21], [25, 20, 15], [13, 12, 5]]];
  // 中垂線的圖：AB＝2h，P 在 L 上離 AB 有 k；o.q＝Q 在另一邊離多遠；len、seg 另外加
  function perpF(h, k, t, o) {
    o = o || {}; var q = o.q || 0, p = { A: [-h, 0], B: [h, 0], M: Z0, P: [0, k], z: [0, k + h * 0.35], Y: [0, -Math.max(q, h * 0.35) - h * 0.45] }; if (q) p.Q = [0, -q];
    return fig({ pt: p, nm: { Y: 'L' }, dot: 'ABP' + (q ? 'Q' : ''), seg: ['AB', ['zY', 'g'], 'PA', 'PB'].concat(q ? ['QA', 'QB'] : []), right: ['PMB'], tick: [['AM', 1], ['MB', 1]], len: o.len || [], label: 'L 是 AB 的中垂線，P 在 L 上' }, t);
  }
  // 角平分線的圖：OC＝p、QC＝q（C、D 是垂足）
  function bisF(p, q, t, o) {
    o = o || {}; var a = Math.atan2(q, p) * 180 / Math.PI, R = Math.sqrt(p * p + q * q), e = p * 1.3; return fig({ pt: { O: Z0, Q: [R, 0], C: G.on(Z0, p, a), D: G.on(Z0, p, -a), A: G.on(Z0, e, a), B: G.on(Z0, e, -a), z: [R * 1.18, 0] }, dot: 'OQ', seg: ['AOB', ['Oz', 'g'], 'QC', 'QD'], right: ['OCQ', 'ODQ'], len: o.len || [], ang: o.ang || [], label: 'Q 在 ∠AOB 的平分線上' }, t);
  }
  // 三角形 BC＝a、CA＝b、AB＝c，AB 的中垂線交 AC 於 D、交 AB 於 E；D 太靠邊就回 null
  function cut(a, b, c) { if (a + b <= c * 1.1 || a + c <= b * 1.1 || b + c <= a * 1.1) return null; var p = G.sss(a, b, c), cs = (b * b + c * c - a * a) / (2 * b * c), d = c / (2 * cs); if (cs <= 0 || d < 0.2 * b || d > 0.8 * b) return null; p.E = G.at(p.A, p.B, 0.5); p.D = G.at(p.A, p.C, d / b); return p; }
  function cutF(p, t, o) { var e = G.at(p.D, p.E, 1.35), q = { pt: { A: p.A, B: p.B, C: p.C, D: p.D, E: p.E, z: e }, dot: 'D', seg: ['ABCA', ['Dz', 'g'], ['DB', 'b']], right: ['DEB'], tick: [['AE', 1], ['EB', 1]], label: 'AB 的中垂線交 AC 於 D' }; Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; }); return fig(q, t); }
  // AD 平分 ∠BAC：AB＝c、AC＝b、D 到兩邊的距離＝h（h 給 0 就用角度 x）；E、F 是垂足
  function half(c, b, h, big, x) { if (h) { var s = h * (b + c) / (b * c); if (s > 0.96 || s < 0.55) return null; x = Math.asin(s) * 180 / Math.PI; if (big) x = 180 - x; } var p = { A: Z0, B: G.on(Z0, c, x / 2), C: G.on(Z0, b, -x / 2) }; p.D = G.at(p.B, p.C, c / (b + c)); p.E = G.foot(p.D, p.A, p.B); p.F = G.foot(p.D, p.A, p.C); return p; }
  // 垂足的名字預設不標；題目有提到 E 才用 nm 打開
  function halfF(p, t, o) { var ok = function (f, e) { var d = G.dist(p.A, p[f]) / G.dist(p.A, p[e]); return d > 0.2 && d < 0.94; }; if (!ok('E', 'B') || !ok('F', 'C')) return null; var q = { pt: p, nm: { E: ' ', F: ' ' }, seg: ['ABCA', ['AD', 'g'], 'DE', 'DF-'], right: ['AED', 'AFD'], label: 'AD 平分 ∠BAC' }; Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; }); return fig(q, t); }

  MG.unit({
    id: 'g8b8', pending: '待課本核對', e0: 'bisect',
    cards: [
      { t: '中垂線上的點，到線段的兩端一樣遠。',
        ex: 'L 是 AB 的中垂線，P 在 L 上。PA＝13，<b>PB＝13</b>。',
        why: '左右兩個三角形：AM＝BM、中間都是直角、共用 PM，所以 SAS 全等，PA＝PB。',
        svg: perpF(5, 12, 0, { len: [['PA', '13'], ['PB', '13']] }) },
      { t: '角平分線上的點，到角的兩邊一樣遠。距離要垂直量。',
        ex: 'OQ 平分 ∠AOB，QC、QD 都和邊垂直。QC＝5，<b>QD＝5</b>。',
        why: '兩個三角形：角各一半、都有直角、共用 OQ，所以 AAS 全等，QC＝QD。',
        svg: bisF(12, 5, 0, { len: [['QC', '5'], ['QD', '5']] }) },
      { t: '反過來也對：一樣遠，就在那條線上。',
        ex: 'PA＝PB，P 在 <b>AB 的中垂線</b>上。Q 在 ∠AOB 裡面，QC、QD 和兩邊垂直，QC＝QD，Q 就在 <b>∠AOB 的平分線</b>上。',
        why: '想成找地方：要離兩個「點」一樣遠，走中垂線；要離兩條「邊」一樣遠，走角平分線。' },
      { t: '等腰三角形的兩個底角一樣大；頂角的平分線也是底邊的中垂線。',
        ex: 'AB＝AC，∠A＝40 度，∠B＝∠C＝(180−40)÷2＝<b>70 度</b>。',
        why: '沿頂角的平分線對摺，左右兩個三角形 SAS 全等，兩個底角疊在一起，底邊也平分。',
        svg: fig({ pt: { A: [0, 5.49], B: [-2, 0], C: [2, 0], D: Z0 }, seg: ['ABCA', ['AD', 'g']], right: ['ADC'], tick: [['AB', 1], ['AC', 1]], ang: [['ABC', '70°'], ['ACB', '70°']] }) },
      { t: '三角形的角平分線：兩塊的高一樣，面積比就是兩邊的比。',
        ex: 'AD 平分 ∠A，AB＝12、AC＝9，△ABD：△ADC＝12：9＝<b>4：3</b>。',
        why: 'D 到 AB、AC 的距離一樣，兩塊的高一樣，面積只差在底是 AB 還是 AC。',
        svg: halfF(half(12, 9, 0, 0, 74), 200, { len: [['AB', '12'], ['AC', '9']] }) }
    ],
    learn: [
      { steps: 'A', title: '搬一段，周長變簡單', k: ['per', 'two'], frames: [
        { t: '三角形 ABC，AC＝14、BC＝10。AB 的中垂線交 AC 於 D。三角形 BCD 的周長是多少？', svg: cutF(cut(10, 14, 12), 0, { len: [['BC', '10']] }) },
        { t: '不用算 D 在哪裡。D 在 AB 的中垂線上，到 A、B 一樣遠。', m: 'DB＝DA', svg: cutF(cut(10, 14, 12), 0, { tick: [['DA', 2], ['DB', 2]] }) },
        { t: '把 DB 換成 DA，DB＋DC 就變成 DA＋DC，剛好是整條 AC。', m: 'DB＋DC＝AC＝14' },
        { t: '再加上 BC，就是三角形 BCD 的周長。', m: '14＋10＝24' }] },
      { steps: 'B', title: '高一樣，面積看底邊', k: ['ar', 'rat'], frames: [
        { t: 'AD 平分 ∠BAC，AB＝15、AC＝12，D 到 AB 的距離 DE＝6。', svg: halfF(half(15, 12, 6, 0), 200, { seg: ['ABCA', ['AD', 'g'], 'DE'], right: ['AED'], nm: { F: ' ' }, len: [['DE', '6']] }) },
        { t: 'D 在角平分線上，到 AC 的距離也是 6。這兩段就是兩塊三角形的高。', m: 'DF＝DE＝6', svg: halfF(half(15, 12, 6, 0), 200, { nm: {}, tick: [['DE', 1], ['DF', 1]] }) },
        { t: '用 AB 和 AC 當底，兩塊的高都是 6。', m: '△ABD＝15×6÷2＝45，△ADC＝12×6÷2＝36' },
        { t: '面積比 45：36＝5：4，跟 AB：AC＝15：12＝5：4 一樣。', m: '△ABD：△ADC＝AB：AC' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'pb', d: 1, n: 7, f: function (r, H, i) {
        var t = any(r), h, k, R, n, m, a, b, c, d, x, e, pre = 'L 是 AB 的中垂線，和 AB 交在 M，P 在 L 上。';
        if (i === 0) { n = H.ri(r, 9, 18); h = H.ri(r, 4, n - 3); if (n === 2 * h) return null; return H.Q(pre + 'PA＝' + n + ' 公分，AB＝' + 2 * h + ' 公分。PB 是幾公分？', PB + '，PB＝PA＝<b>' + n + '</b> 公分。', cm(n, [[2 * h, '這是 AB 的長。', 'read'], [h, '這是 BM 的長。PB 是 P 到 B，不是 M 到 B。', 'bisect']]), { i: i, n: n, h: h }, { svg: perpF(h, Math.sqrt(n * n - h * h), t, { len: [['PA', String(n)], ['PB', '？']] }) }); }
        if (i === 1) { a = H.ri(r, 2, 5); b = H.ri(r, 1, 9); x = H.ri(r, 3, 9); n = a * x + b; if (n > 40) return null; return H.Q(pre + 'PA＝(' + a + 'x＋' + b + ') 公分，PB＝' + n + ' 公分。x 是多少？', PB + '，PA＝PB。' + a + 'x＋' + b + '＝' + n + '，' + a + 'x＝' + (n - b) + '，x＝<b>' + x + '</b>。', H.num(x, { err: [[n, '這是 PA 的長，x 還要解出來。', 'read'], [H.R(n + b, a), b + ' 移到右邊要變成減。', 'eqmov']] }), { i: i, a: a, b: b, n: n }, { svg: perpF(H.ri(r, 5, 7), H.ri(r, 5, 9), t) }); }
        if (i === 2 || i === 3) { e = H.pick(r, T[i - 2]); R = e[0]; h = e[1]; k = e[2];
          return i === 2 ? H.Q(pre + 'AB＝' + 2 * h + ' 公分，PM＝' + k + ' 公分。PB 是幾公分？', 'M 是 AB 的中點，MB＝' + h + '，∠PMB＝90 度。PB＝' + root(h, k, '＋') + '＝<b>' + R + '</b> 公分。', cm(R, [[h + k, '斜邊要用平方算，不能直接相加。', 'pythadd'], [R * R, '算出來的是平方，要再開根號。', 'pythag'], [k, 'PM 是垂直的那一段，PB 比較長。', 'perp']]), { i: i, h: h, k: k }, { svg: perpF(h, k, t, { len: [['PB', '？']] }) })
            : H.Q(pre + 'AB＝' + 2 * h + ' 公分，PB＝' + R + ' 公分。PM 是幾公分？', 'M 是 AB 的中點，MB＝' + h + '，∠PMB＝90 度。PM＝' + root(R, h) + '＝<b>' + k + '</b> 公分。', cm(k, [[R - h, '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [R, 'PB 是斜的，PM 比較短。', 'perp'], [h, '這是 MB 的長。', 'read']]), { i: i, h: h, R: R }, { svg: perpF(h, k, t, { len: [['PB', String(R)]] }) }); }
        if (i === 4) { n = H.ri(r, 9, 16); m = H.ri(r, 7, 14); h = H.ri(r, 5, 9); if (n === m || h > Math.min(n, m) - 2) return null; return H.Q('L 是 AB 的中垂線，P、Q 都在 L 上，在 AB 的兩邊。PA＝' + n + ' 公分，QB＝' + m + ' 公分。四邊形 PAQB 的周長是幾公分？', PB + '：PB＝PA＝' + n + '，QA＝QB＝' + m + '。周長＝' + n + '×2＋' + m + '×2＝<b>' + 2 * (n + m) + '</b> 公分。', cm(2 * (n + m), [[n + m, '四邊形有 4 條邊，PB 和 QA 也要加。', 'read'], [2 * n + m, 'QA 也要加。', 'read'], [4 * n, 'PA 和 QB 不一樣長，不能都用 ' + n + '。', 'bisect']]), { i: i, n: n, m: m, h: h }, { svg: perpF(h, Math.sqrt(n * n - h * h), t, { q: Math.sqrt(m * m - h * h), len: [['PA', String(n)], ['QB', String(m)]] }) }); }
        if (i === 5) { a = H.ri(r, 3, 6); c = H.ri(r, 1, a - 1); x = H.ri(r, 3, 8); b = H.ri(r, 1, 9); d = a * x - b - c * x; n = a * x - b; if (d < 1 || d > 20 || n > 40 || n === 2 * x) return null; return H.Q(pre + 'PA＝(' + a + 'x−' + b + ') 公分，PB＝(' + (c === 1 ? '' : c) + 'x＋' + d + ') 公分。PA 是幾公分？', PB + '：' + a + 'x−' + b + '＝' + (c === 1 ? '' : c) + 'x＋' + d + '，解出 x＝' + x + '。PA＝' + a + '×' + x + '−' + b + '＝<b>' + n + '</b> 公分。', cm(n, [[x, '這是 x，還要代回去算 PA。', 'setx'], [a * x, '代回去以後還要減 ' + b + '。', 'calc'], [2 * n, '這是 PA＋PB，題目只問 PA。', 'read']]), { i: i, a: a, b: b, c: c, d: d }, { svg: perpF(H.ri(r, 5, 7), H.ri(r, 5, 9), t) }); }
        n = H.ri(r, 11, 20); h = H.ri(r, 5, n - 4); if (n === 2 * h) return null; return H.Q(pre + 'PA＝' + n + ' 公分，AM＝' + h + ' 公分。三角形 PAB 的周長是幾公分？', PB + '，PB＝' + n + '。M 是中點，AB＝' + h + '×2＝' + 2 * h + '。周長＝' + n + '＋' + n + '＋' + 2 * h + '＝<b>' + (2 * n + 2 * h) + '</b> 公分。', cm(2 * n + 2 * h, [[2 * n + h, 'AM 只有 AB 的一半，AB 要乘 2。', 'bisect'], [n + 2 * h, '還少了 PB。', 'read'], [n + h, '這只有左半邊的兩段。', 'read']]), { i: i, n: n, h: h }, { svg: perpF(h, Math.sqrt(n * n - h * h), t, { len: [['PA', String(n)]] }) });
      } },
      { k: 'ab', d: 1, n: 6, f: function (r, H, i) {
        var t = any(r), p, q, R, e, a, b, x, n, pre = 'OQ 平分 ∠AOB，QC 垂直 OA，QD 垂直 OB，C、D 是垂足。';
        if (i === 0) { q = H.ri(r, 5, 11); R = q + H.ri(r, 4, 9); if (R === 2 * q || q === 6) return null; return H.Q(pre + 'QC＝' + q + ' 公分，OQ＝' + R + ' 公分。QD 是幾公分？', AB + '，QD＝QC＝<b>' + q + '</b> 公分。OQ 是斜的，不是到邊的距離。', cm(q, [[R, 'OQ 是到頂點的長，不是到邊的距離。', 'bisect'], [R - q, 'QD 和 QC 一樣長，不用減。', 'bisect']]), { i: i, q: q, R: R }, { svg: bisF(Math.sqrt(R * R - q * q), q, t, { len: [['QC', String(q)], ['QD', '？']] }) }); }
        if (i === 1) { e = H.pick(r, T[2]); R = e[0]; p = Math.max(e[1], e[2]); q = Math.min(e[1], e[2]); return H.Q(pre + 'OQ＝' + R + ' 公分，OC＝' + p + ' 公分。QD 是幾公分？', '∠OCQ＝90 度，QC＝' + root(R, p) + '＝' + q + '。' + AB + '，QD＝QC＝<b>' + q + '</b> 公分。', cm(q, [[R - p, '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [p, '和 OC 一樣長的是 OD，不是 QD。', 'bisect'], [R, 'OQ 是斜的，不是到邊的距離。', 'perp']]), { i: i, R: R, p: p }, { svg: bisF(p, q, t, { len: [['OC', String(p)], ['QD', '？']] }) }); }
        if (i === 2) { a = H.ri(r, 2, 5); b = H.ri(r, 1, 8); x = H.ri(r, 4, 9); n = a * x - b; if (n < 5 || n > 40) return null; return H.Q(pre + 'QC＝(' + a + 'x−' + b + ') 公分，QD＝' + n + ' 公分。x 是多少？', AB + '，QC＝QD。' + a + 'x−' + b + '＝' + n + '，' + a + 'x＝' + (n + b) + '，x＝<b>' + x + '</b>。', H.num(x, { err: [[n, '這是 QC 的長，x 還要解出來。', 'read'], [H.R(n - b, a), b + ' 移到右邊要變成加。', 'eqmov']] }), { i: i, a: a, b: b, n: n }, { svg: bisF(H.ri(r, 9, 12), H.ri(r, 5, 7), t) }); }
        if (i === 3) { x = H.ri(r, 21, 41); if (x === 30) return null; p = 10 * Math.cos(x * Math.PI / 180); q = 10 * Math.sin(x * Math.PI / 180); return H.Q(pre + '∠AOB＝' + 2 * x + ' 度。∠OQC 是幾度？', 'OQ 平分 ∠AOB，∠COQ＝' + 2 * x + '÷2＝' + x + ' 度。∠OCQ＝90 度，∠OQC＝180−90−' + x + '＝<b>' + (90 - x) + '</b> 度。', deg(90 - x, [[90 - 2 * x, '三角形裡的角只有 ∠AOB 的一半。', 'bisect'], [x, '這是 ∠COQ，題目問 ∠OQC。', 'read'], [180 - 2 * x, '這是整個 ∠CQD，∠OQC 只有一半。', 'read']]), { i: i, x: 2 * x }, { svg: bisF(p, q, t, { ang: [['OQC', '？', 'b']] }) }); }
        if (i === 4) { p = H.ri(r, 11, 18); q = H.ri(r, 5, 9); return H.Q(pre + 'OC＝' + p + ' 公分，QC＝' + q + ' 公分。四邊形 OCQD 的周長是幾公分？', '三角形 OQC 和 OQD 全等（AAS），OD＝OC＝' + p + '，QD＝QC＝' + q + '。周長＝' + p + '×2＋' + q + '×2＝<b>' + 2 * (p + q) + '</b> 公分。', cm(2 * (p + q), [[p + q, '還有 OD 和 QD 兩條邊。', 'read'], [4 * p, 'QC 和 OC 不一樣長。', 'bisect'], [2 * p + q, 'QD 也要加。', 'read']]), { i: i, p: p, q: q }, { svg: bisF(p, q, t, { len: [['OC', String(p)], ['QC', String(q)]] }) }); }
        x = H.ri(r, 22, 38); if (x === 30) return null; p = 10 * Math.cos(x * Math.PI / 180); q = 10 * Math.sin(x * Math.PI / 180); n = H.ri(r, 5, 12);
        return H.Q('Q 在 ∠AOB 裡面，QC 垂直 OA，QD 垂直 OB，量到 QC＝QD＝' + n + ' 公分，∠AOB＝' + 2 * x + ' 度。∠AOQ 是幾度？', 'Q 到兩邊一樣遠，所以 Q 在 ∠AOB 的平分線上。∠AOQ＝' + 2 * x + '÷2＝<b>' + x + '</b> 度。', deg(x, [[2 * x, '這是整個 ∠AOB，∠AOQ 只有一半。', 'bisect'], [90 - x, '這是 ∠OQC，題目問 ∠AOQ。', 'read'], [90 - 2 * x, '不是用 90 度去減，是把 ∠AOB 平分。', 'read']]), { i: i, x: 2 * x, n: n }, { svg: bisF(p, q, t, { ang: [['AOQ', '？', 'b']] }) });
      } },
      { k: 'same', d: 1, n: 6, f: function (r, H, i) {
        var t = any(r), p, g, S, a, b, c, o = function (u, v) { return { s: u + ' 和 ' + v, e: [u, v] }; };
        if (i === 0) { a = H.ri(r, 5, 7); b = H.ri(r, 5, 11); p = { A: [-a, 0], B: [a, 0], M: Z0, P: [0, b] }; g = fig({ pt: { A: p.A, B: p.B, M: Z0, P: p.P, z: [0, b + 2], y: [0, -3] }, dot: 'ABP', seg: ['AB', ['zy', 'g'], 'PA', 'PB'], right: ['PMB'], label: 'PM 是 AB 的中垂線' }, t); S = ['PM 是 AB 的中垂線，M 在 AB 上。哪兩段一定一樣長？', PB + '，所以 <b>PA 和 PB</b> 一樣長。PM 是垂直的那一段，比 PA 短。', ['PA', 'PB'], ['PA', 'AB'], ['PM', 'MB'], ['PA', 'PM']]; }
        if (i === 1) { a = H.ri(r, 9, 12); b = H.ri(r, 5, 7); c = Math.sqrt(a * a + b * b); p = { O: Z0, Q: [c, 0], C: G.on(Z0, a, Math.atan2(b, a) * 180 / Math.PI), D: G.on(Z0, a, -Math.atan2(b, a) * 180 / Math.PI) }; g = bisF(a, b, t); S = ['OQ 平分 ∠AOB，QC 垂直 OA，QD 垂直 OB。哪兩段一定一樣長？', AB + '，所以 <b>QC 和 QD</b> 一樣長。', ['QC', 'QD'], ['QC', 'OC'], ['OQ', 'OD'], ['OQ', 'QD']]; }
        if (i === 2) { b = H.ri(r, 26, 36); a = 10 * Math.cos(b * Math.PI / 180); p = { O: Z0, Q: [10, 0], C: G.on(Z0, a, b), D: G.on(Z0, a, -b), E: G.on(Z0, a + H.ri(r, 4, 6), b) }; if (G.ang(p.E, p.Q, p.D) > 165) return null; g = fig({ pt: { O: Z0, Q: p.Q, C: p.C, D: p.D, E: p.E, A: G.on(Z0, a + 8, b), B: G.on(Z0, a + 5, -b), z: [12, 0] }, dot: 'OQ', seg: ['AOB', ['Oz', 'g'], 'QC', 'QD', 'QE'], right: ['OCQ', 'ODQ'], label: '角平分線上的 Q 到兩邊' }, t); S = ['OQ 平分 ∠AOB，C、E 都在 OA 上，QC 垂直 OA，QD 垂直 OB。哪兩段一定一樣長？', '到邊的距離要垂直量，QC、QD 才是距離，所以 <b>QC 和 QD</b> 一樣長。QE 是斜的，比較長。', ['QC', 'QD'], ['QE', 'QD'], ['OE', 'OQ'], ['OQ', 'QE']]; }
        if (i === 3) { a = H.ri(r, 4, 6); b = H.ri(r, 7, 10); p = { A: [0, b], B: [-a, 0], C: [a, 0], D: Z0 }; g = fig({ pt: p, seg: ['ABCA', ['AD', 'g']], tick: [['AB', 1], ['AC', 1]], label: '等腰三角形 ABC' }, t); S = ['三角形 ABC 中，AB＝AC，AD 平分 ∠BAC，D 在 BC 上。哪兩段一定一樣長？', '等腰三角形頂角的平分線，也是底邊的中垂線，所以 <b>BD 和 CD</b> 一樣長。', ['BD', 'CD'], ['AD', 'BD'], ['AD', 'AC'], ['AB', 'BC']]; }
        if (i === 4) { a = H.ri(r, 9, 12); b = H.ri(r, 9, 14); c = H.ri(r, 10, 14); p = cut(a, b, c); if (!p) return null; g = cutF(p, t); S = ['三角形 ABC 中，AB 的中垂線交 AB 於 E、交 AC 於 D。哪兩段一定一樣長？', 'D 在 AB 的中垂線上，到 A、B 一樣遠，所以 <b>DA 和 DB</b> 一樣長。', ['DA', 'DB'], ['DA', 'DC'], ['DB', 'BC'], ['DE', 'DC']]; }
        if (i === 5) { c = H.pick(r, [[9, 12], [12, 9], [8, 15], [12, 16], [15, 8]]); a = c[0]; b = c[1]; p = { C: Z0, B: [a, 0], A: [0, b] }; p.D = [0, a * b / (a + Math.sqrt(a * a + b * b))]; p.E = G.foot(p.D, p.A, p.B); g = fig({ pt: p, seg: ['ABCA', ['BD', 'g'], 'DE'], right: ['ACB', 'DEB'], label: 'BD 平分直角三角形的 ∠ABC' }, t); S = ['三角形 ABC 中，∠C＝90 度，BD 平分 ∠ABC，D 在 AC 上，DE 垂直 AB。哪兩段一定一樣長？', 'DC 垂直 BC，DE 垂直 AB，都是 D 到角兩邊的距離，所以 <b>DC 和 DE</b> 一樣長。', ['DC', 'DE'], ['DA', 'DC'], ['DA', 'DE'], ['BD', 'BC']]; }
        var L = function (e) { return G.dist(p[e[0]], p[e[1]]); }; if (S.slice(3).some(function (e) { return Math.abs(L(e[0]) / L(e[1]) - 1) < 0.09; })) return null;   // 看起來差不多長的不要
        return H.Q(S[0], S[1], H.mce(o(S[2][0], S[2][1]), S.slice(3).map(function (e) { return [o(e[0], e[1]), 'bisect']; }), s1), { pt: p }, { svg: g });
      } },
      // ---------- d2 ----------
      { k: 'per', d: 2, n: 5, f: function (r, H, i) {
        var t = any(r), a = H.ri(r, 8, 15), b = H.ri(r, 10, 19), c = H.ri(r, 9, 18), p, e, s;
        if (i === 2) {
          e = H.pick(r, [[5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [20, 21, 29]]); s = r() < 0.5 && e[0] > 8; a = e[s ? 1 : 0]; b = e[s ? 0 : 1]; c = e[2]; p = { C: Z0, B: [a, 0], A: [0, b] }; p.D = [0, a * b / (a + c)]; p.E = G.foot(p.D, p.A, p.B);
          return H.Q('三角形 ABC 中，∠C＝90 度，BC＝' + a + ' 公分，AC＝' + b + ' 公分，AB＝' + c + ' 公分。BD 平分 ∠ABC，交 AC 於 D，DE 垂直 AB 於 E。三角形 ADE 的周長是幾公分？', '三角形 BDE 和 BDC 全等（AAS），DE＝DC，BE＝BC＝' + a + '。AE＝' + c + '−' + a + '＝' + (c - a) + '，AD＋DE＝AD＋DC＝AC＝' + b + '。周長＝' + b + '＋' + (c - a) + '＝<b>' + (b + c - a) + '</b> 公分。', cm(b + c - a, [[b + c, 'AE 只是 AB 的一部分，要扣掉 BE。', 'read'], [a + b + c, '這是三角形 ABC 的周長。', 'read'], [b, '這只有 AD＋DE，還要加 AE。', 'read']]), { i: i, a: a, b: b, c: c }, { svg: fig({ pt: p, seg: ['ABCA', ['BD', 'g'], 'DE'], right: ['ACB', 'DEB'], len: [['BC', String(a)]], label: 'BD 平分 ∠ABC' }, t) });
        }
        if (i === 4) c = b; if (i === 3) c = 2 * H.ri(r, 5, 9); p = cut(a, b, c); if (!p || a === b || a === c || (b === c) !== (i === 4)) return null; if (a === 7 && b === 12 || a === 10 && b === 14) return null; s = a + b;
        var pre = '三角形 ABC 中，AB 的中垂線交 AB 於 E、交 AC 於 D。', why = 'D 在 AB 的中垂線上，DB＝DA，所以 DB＋DC＝DA＋DC＝AC。';
        if (i === 0) return H.Q(pre + 'AB＝' + c + ' 公分，BC＝' + a + ' 公分，AC＝' + b + ' 公分。三角形 BCD 的周長是幾公分？', why + '周長＝AC＋BC＝' + b + '＋' + a + '＝<b>' + s + '</b> 公分。', cm(s, [[a + b + c, '這是三角形 ABC 的周長。', 'read'], [b, '這只有 DB＋DC，還要加 BC。', 'read'], [a + c, 'DB＋DC 等於 AC，不是 AB。', 'bisect']]), { i: i, a: a, b: b, c: c }, { svg: cutF(p, t, { len: [['BC', String(a)]] }) });
        if (i === 1) return H.Q(pre + '三角形 BCD 的周長是 ' + s + ' 公分，BC＝' + a + ' 公分。AC 是幾公分？', why + '周長＝AC＋BC，所以 AC＝' + s + '−' + a + '＝<b>' + b + '</b> 公分。', cm(b, [[H.R(b, 2), 'DB＋DC 剛好是整條 AC，不用再除以 2。', 'bisect'], [s, '周長裡還有 BC，要扣掉。', 'read'], [s + a, 'BC 要扣掉，不是加上去。', 'read']]), { i: i, s: s, a: a, c: c }, { svg: cutF(p, t, { len: [['BC', String(a)]] }) });
        if (i === 3) return H.Q(pre + 'AE＝' + c / 2 + ' 公分，三角形 BCD 的周長是 ' + s + ' 公分。三角形 ABC 的周長是幾公分？', why + '三角形 BCD 的周長就是 AC＋BC＝' + s + '。E 是中點，AB＝' + c / 2 + '×2＝' + c + '。周長＝' + s + '＋' + c + '＝<b>' + (s + c) + '</b> 公分。', cm(s + c, [[s + c / 2, 'AE 只有 AB 的一半，AB 要乘 2。', 'bisect'], [s, '這只有 AC＋BC，還要加 AB。', 'read']]), { i: i, s: s, c: c, a: a }, { svg: cutF(p, t, { len: [['AE', String(c / 2)]] }) });
        return H.Q('三角形 ABC 中，AB＝AC＝' + b + ' 公分。AB 的中垂線交 AB 於 E、交 AC 於 D，三角形 BCD 的周長是 ' + s + ' 公分。BC 是幾公分？', why + '周長＝AC＋BC，BC＝' + s + '−' + b + '＝<b>' + a + '</b> 公分。', cm(a, [[b, 'BC 是底邊，不一定和 AB 一樣長。', 'read'], [H.R(s, 3), '三角形 BCD 的三邊不一定一樣長。', 'read'], [H.R(s - b, 2), 'DB＋DC 是整條 AC，扣掉就剩 BC，不用除以 2。', 'bisect']]), { i: i, s: s, b: b }, { svg: cutF(p, t) });
      } },
      { k: 'ar', d: 2, n: 5, f: function (r, H, i) {
        var t = any(r), c = H.ri(r, 10, 22), b = H.ri(r, 9, 20), h = H.ri(r, 4, 8), p, g, e, q = function (a, err) { return H.num(a, { suf: '平方公分', err: err }); }, pre = '三角形 ABC 中，AD 平分 ∠BAC，D 在 BC 上，';
        if (i === 3) {
          e = H.pick(r, [[12, 9, 15], [12, 16, 20], [24, 18, 30], [18, 24, 30]]); b = e[0]; c = e[2]; h = b * e[1] / (b + c); p = { C: Z0, A: [b, 0], B: [0, e[1]], D: [0, h] }; p.E = G.foot(p.D, p.A, p.B); 
          return H.Q('三角形 ABC 中，∠C＝90 度，AD 平分 ∠BAC，D 在 BC 上。CD＝' + h + ' 公分，AB＝' + c + ' 公分。三角形 ABD 的面積是幾平方公分？', 'DC 垂直 AC，是 D 到 AC 的距離。' + AB + '，D 到 AB 也是 ' + h + '。用 AB 當底：' + c + '×' + h + '÷2＝<b>' + c * h / 2 + '</b> 平方公分。', q(c * h / 2, [[c * h, '三角形的面積要除以 2。', 'areahf'], [H.R(b * h, 2), '這是三角形 ACD 的面積。', 'read']]), { i: i, c: c, b: b, h: h }, { svg: fig({ pt: p, nm: { E: ' ' }, seg: ['ABCA', ['AD', 'g'], 'DE-'], right: ['ACB', 'DEA'], len: [['CD', String(h)]], label: 'AD 平分直角三角形的 ∠BAC' }, t) });
        }
        if (Math.abs(b - c) < 3 || b * h % 2 || c * h % 2 || b === 2 * h || c === 2 * h || b === h || b === 12 && c === 15) return null; p = half(c, b, h, r() < 0.4); if (!p) return null;
        if (i === 0) { g = halfF(p, t, { nm: { F: ' ' }, len: [['DE', String(h)]] }); return g && H.Q(pre + 'DE 垂直 AB 於 E。DE＝' + h + ' 公分，AB＝' + c + ' 公分，AC＝' + b + ' 公分。三角形 ADC 的面積是幾平方公分？', AB + '，D 到 AC 的距離也是 ' + h + '。用 AC 當底：' + b + '×' + h + '÷2＝<b>' + b * h / 2 + '</b> 平方公分。', q(b * h / 2, [[b * h, '三角形的面積要除以 2。', 'areahf'], [c * h / 2, '這是三角形 ABD，底要換成 AC。', 'read'], [(b + c) * h / 2, '這是整個三角形 ABC。', 'read']]), { i: i, c: c, b: b, h: h }, { svg: g }); }
        if (i === 1) { g = halfF(p, t, { nm: { F: ' ' }, len: [['DE', String(h)]] }); return g && H.Q(pre + 'DE 垂直 AB 於 E。DE＝' + h + ' 公分，AB＝' + c + ' 公分，AC＝' + b + ' 公分。三角形 ABC 的面積是幾平方公分？', '切成 △ABD 和 △ADC。' + AB + '，兩塊的高都是 ' + h + '：' + c + '×' + h + '÷2＋' + b + '×' + h + '÷2＝<b>' + (b + c) * h / 2 + '</b> 平方公分。', q((b + c) * h / 2, [[c * h / 2, '這只有三角形 ABD。', 'read'], [(b + c) * h, '三角形的面積要除以 2。', 'areahf'], [H.R(b * c, 2), 'AB 和 AC 不垂直，不能直接當底和高。', 'perp']]), { i: i, c: c, b: b, h: h }, { svg: g }); }
        if (i === 2) { g = halfF(p, t, { nm: { F: ' ' }, len: [['AC', String(b)]] }); return g && H.Q(pre + 'DE 垂直 AB 於 E。AC＝' + b + ' 公分，三角形 ADC 的面積是 ' + b * h / 2 + ' 平方公分。DE 是幾公分？', '先找 D 到 AC 的距離：' + b * h / 2 + '×2÷' + b + '＝' + h + '。' + AB + '，所以 DE 也是 <b>' + h + '</b> 公分。', cm(h, [[H.R(h, 2), '面積公式有除以 2，倒回去要先乘 2。', 'areahf'], [2 * h, 'DE 和 D 到 AC 的距離一樣，不用再乘 2。', 'bisect']]), { i: i, b: b, s: b * h / 2, c: c }, { svg: g }); }
        g = halfF(p, t, { len: [['AB', String(c)], ['AC', String(b)]] }); return g && H.Q(pre + 'AB＝' + c + ' 公分，AC＝' + b + ' 公分，三角形 ABD 的面積是 ' + c * h / 2 + ' 平方公分。三角形 ADC 的面積是幾平方公分？', 'D 到 AB 的距離是 ' + c * h / 2 + '×2÷' + c + '＝' + h + '，到 AC 也是 ' + h + '。△ADC＝' + b + '×' + h + '÷2＝<b>' + b * h / 2 + '</b> 平方公分。', q(b * h / 2, [[c * h / 2, '兩塊的高一樣，可是底不一樣長。', 'read'], [b * h, '三角形的面積要除以 2。', 'areahf'], [(b + c) * h / 2, '這是整個三角形 ABC。', 'read']]), { i: i, c: c, b: b, s: c * h / 2 }, { svg: g });
      } },
      { k: 'iso', d: 2, n: 5, f: function (r, H, i) {
        var t = any(r), x, y, p, tri = function (a) { return { A: [0, 6 / Math.tan(a * Math.PI / 360)], B: [-6, 0], C: [6, 0] }; };
        if (i === 0) { x = 2 * H.ri(r, 16, 62); if (x === 60 || x === 90 || x === 40) return null; y = 90 - x / 2; return H.Q('三角形 ABC 中，AB＝AC，∠A＝' + x + ' 度。∠B 是幾度？', '等腰三角形的兩個底角一樣大。∠B＋∠C＝180−' + x + '＝' + (180 - x) + ' 度，∠B＝' + (180 - x) + '÷2＝<b>' + y + '</b> 度。', deg(y, [[180 - x, '這是兩個底角的和，還要除以 2。', 'calc'], [x, '∠A 是頂角，一樣大的是 ∠B 和 ∠C。', 'read']]), { i: i, x: x }, { svg: fig({ pt: tri(x), seg: ['ABCA'], tick: [['AB', 1], ['AC', 1]], ang: [['BAC', x + '°'], ['ABC', '？', 'b']] }, t) }); }
        if (i === 1) { y = H.ri(r, 32, 76); if (y === 60 || y === 45 || y === 36 || y === 70) return null; x = 180 - 2 * y; return H.Q('三角形 ABC 中，AB＝AC，∠C＝' + y + ' 度。∠A 是幾度？', '等腰三角形的兩個底角一樣大，∠B＝∠C＝' + y + ' 度。∠A＝180−' + y + '×2＝<b>' + x + '</b> 度。', deg(x, [[180 - y, '兩個底角都要扣掉。', 'calc'], [y, '∠A 是頂角，不是底角。', 'read'], [90 - y, '這是頂角的一半。', 'bisect']]), { i: i, y: y }, { svg: fig({ pt: tri(x), seg: ['ABCA'], tick: [['AB', 1], ['AC', 1]], ang: [['ACB', y + '°'], ['BAC', '？', 'b']] }, t) }); }
        if (i === 2) { x = H.ri(r, 18, 58); if (x === 30 || x === 45 || x === 20) return null; p = tri(2 * x); p.D = Z0; return H.Q('三角形 ABC 中，AB＝AC，AD 平分 ∠BAC，D 在 BC 上，∠BAD＝' + x + ' 度。∠C 是幾度？', '等腰三角形頂角的平分線垂直底邊，∠ADB＝90 度，∠B＝180−90−' + x + '＝' + (90 - x) + ' 度。兩個底角一樣大，∠C＝<b>' + (90 - x) + '</b> 度。', deg(90 - x, [[H.R(180 - x, 2), '∠BAD 只有頂角的一半，頂角是 ' + 2 * x + ' 度。', 'bisect'], [180 - 2 * x, '這是兩個底角的和，還要除以 2。', 'calc'], [x, '∠C 是底角，和 ∠BAD 不一樣大。', 'read']]), { i: i, x: x }, { svg: fig({ pt: p, seg: ['ABCA', ['AD', 'g']], tick: [['AB', 1], ['AC', 1]], ang: [['BAD', x + '°'], ['ACB', '？', 'b']] }, t) }); }
        if (i === 3) { x = H.ri(r, 26, 58); y = x + H.ri(r, 20, 45); if (x === 45 || x === 60 || x === 30 || 180 - x - y < 35) return null; p = G.asa(y, 10, 180 - x - y); p.E = G.at(p.A, p.B, 0.5); p.D = G.meet(p.E, G.turn(p.A, p.E, 90), p.A, p.C); p.z = G.at(p.D, p.E, 1.35); return H.Q('三角形 ABC 中，∠A＝' + x + ' 度，AB 的中垂線交 AB 於 E、交 AC 於 D。∠BDC 是幾度？', 'D 在 AB 的中垂線上，DA＝DB，三角形 DAB 是等腰三角形，∠DBA＝∠A＝' + x + ' 度。∠BDC 是它的外角：' + x + '＋' + x + '＝<b>' + 2 * x + '</b> 度。', deg(2 * x, [[x, '∠DBA 才是 ' + x + ' 度，∠BDC 是外角。', 'extang'], [180 - 2 * x, '這是 ∠ADB，題目問 ∠BDC。', 'read'], [180 - x, '外角是不相鄰的兩個內角相加，∠DBA 也要算。', 'extang']]), { i: i, x: x, y: y }, { svg: fig({ pt: p, seg: ['ABCA', ['Dz', 'g'], ['DB', 'b']], right: ['DEB'], tick: [['AE', 1], ['EB', 1]], ang: [['BAC', x + '°'], ['BDC', '？', 'b']] }, t) }); }
        x = 2 * H.ri(r, 14, 24); if (x === 36 || x === 40 || x === 30) return null; y = 90 - x / 2; p = tri(x); p.E = G.at(p.A, p.B, 0.5); p.D = G.meet(p.E, G.turn(p.A, p.E, 90), p.A, p.C); p.z = G.at(p.D, p.E, 1.6);
        return H.Q('三角形 ABC 中，AB＝AC，∠A＝' + x + ' 度。AB 的中垂線交 AB 於 E、交 AC 於 D。∠DBC 是幾度？', '∠ABC＝(180−' + x + ')÷2＝' + y + ' 度。D 在 AB 的中垂線上，DA＝DB，∠DBA＝∠A＝' + x + ' 度。∠DBC＝' + y + '−' + x + '＝<b>' + (y - x) + '</b> 度。', deg(y - x, [[y, '這是整個 ∠ABC，還要扣掉 ∠DBA。', 'read'], [x, '這是 ∠DBA，題目問 ∠DBC。', 'read'], [H.R(y, 2), 'BD 不是 ∠ABC 的平分線。', 'bisect']]), { i: i, x: x }, { svg: fig({ pt: p, h: 290, seg: ['ABCA', ['Dz', 'g'], ['DB', 'b']], right: ['DEB'], ang: [['BAC', x + '°'], ['DBC', '？', 'b']] }, t) });
      } },
      { k: 'conv', d: 2, n: 4, f: function (r, H, i) {
        // e＝選項的條件：[段, 段] 一樣長；'⊥' 開頭是垂直
        var t = any(r), S = [
          ['P 是線段 AB 外面的一點。知道下面哪一個條件，就能確定 P 在 AB 的中垂線上？（示意圖）', '到線段兩端一樣遠的點，都在中垂線上，所以只要 <b>PA＝PB</b> 就夠了。', [['PA＝PB', [['PA', 'PB']]], ['PA＝AB', [['PA', 'AB']]], ['PB＝AB', [['PB', 'AB']]], ['PA⊥PB', [['⊥', 'PA', 'PB']]]], { pt: { A: [-5, 0], B: [5, 0], P: [H.pick(r, [-1.8, 1.8]), 5] }, dot: 'ABP', seg: ['AB', 'PA', 'PB'] }],
          ['Q 在 ∠AOB 裡面，QC 垂直 OA 於 C，QD 垂直 OB 於 D。知道下面哪一個條件，就能確定 OQ 平分 ∠AOB？（示意圖）', '到角的兩邊一樣遠的點，都在角平分線上。QC、QD 是垂直的距離，所以只要 <b>QC＝QD</b> 就夠了。', [['QC＝QD', [['QC', 'QD']]], ['QC＝OC', [['QC', 'OC']]], ['QD＝OD', [['QD', 'OD']]], ['QC＝OD', [['QC', 'OD']]]], (function () { var Q = [9, 0], A = G.on(Z0, 11, 38), B = G.on(Z0, 11, -29); return { pt: { O: Z0, Q: Q, A: A, B: B, C: G.foot(Q, Z0, A), D: G.foot(Q, Z0, B) }, dot: 'OQ', seg: ['AOB', 'OQ', 'QC', 'QD'], right: ['OCQ', 'ODQ'] }; })()],
          ['三角形 ABC 中，D 在 BC 上。知道下面哪一組條件，就能確定直線 AD 是 BC 的中垂線？（示意圖）', 'AB＝AC，A 在 BC 的中垂線上；BD＝CD，D 也在 BC 的中垂線上。兩點決定一條直線，所以是 <b>AB＝AC，BD＝CD</b>。', [['AB＝AC，BD＝CD', [['AB', 'AC'], ['BD', 'CD']]], ['AB＝BC，BD＝CD', [['AB', 'BC'], ['BD', 'CD']]], ['AB＝AC，AD＝BD', [['AB', 'AC'], ['AD', 'BD']]], ['AD＝BD，BD＝CD', [['AD', 'BD'], ['BD', 'CD']]]], { pt: { A: [1, 6.4], B: [-5, 0], C: [5, 0], D: [-0.9, 0] }, seg: ['ABCA', 'AD'] }],
          ['P、Q 是線段 AB 外面的兩個點。知道下面哪一組條件，就能確定直線 PQ 是 AB 的中垂線？（示意圖）', 'PA＝PB，P 在 AB 的中垂線上；QA＝QB，Q 也在上面。兩點決定一條直線，所以是 <b>PA＝PB，QA＝QB</b>。', [['PA＝PB，QA＝QB', [['PA', 'PB'], ['QA', 'QB']]], ['PA＝QA，PB＝QB', [['PA', 'QA'], ['PB', 'QB']]], ['PA＝QB，PB＝QA', [['PA', 'QB'], ['PB', 'QA']]], ['PA＝PB，PA＝QA', [['PA', 'PB'], ['PA', 'QA']]]], { pt: { A: [-5, 0], B: [5, 0], P: [1.2, 5], Q: [-1.3, -4] }, dot: 'ABPQ', seg: ['AB', 'PAQBP'] }]
        ][i], o = S[2].map(function (x) { return { s: x[0], e: x[1] }; });
        S[3].nts = true; S[3].label = '示意圖'; return H.Q(S[0], S[1], H.mce(o[0], [[o[1], 'bisect'], [o[2], 'bisect'], [o[3], 'bisect']], s1), { i: i }, { svg: fig(S[3], t) });
      } },
      // ---------- d3 ----------
      { k: 'two', d: 3, n: 4, f: function (r, H, i) {
        var t = any(r), a = H.ri(r, 7, 14), m = H.ri(r, 5, 12), b = H.ri(r, 7, 14), n = a + m + b, p, q, g, e, x;
        if (i === 2) {
          e = H.pick(r, T[3]); x = Math.atan2(e[2], e[1]) * 180 / Math.PI; p = { P: Z0, B: G.on(Z0, e[0], 270 - (90 - x)), C: G.on(Z0, e[0], 270 + (90 - x)) }; p.A = G.on(Z0, e[0], H.pick(r, [74, 80, 100, 106])); p.M = G.at(p.B, p.C, 0.5); p.N = G.at(p.A, p.B, 0.5);
          p.x = G.at(p.M, Z0, 1.35); p.y = G.at(p.N, Z0, 1.35);
          return H.Q('三角形 ABC 中，AB 的中垂線和 BC 的中垂線交在 P。PA＝' + e[0] + ' 公分，BC＝' + 2 * e[1] + ' 公分。P 到 BC 的距離是幾公分？', 'P 在兩條中垂線上，PA＝PB＝PC＝' + e[0] + '。BC 的中點 M 到 B 是 ' + e[1] + '，PM 垂直 BC。PM＝' + root(e[0], e[1]) + '＝<b>' + e[2] + '</b> 公分。', cm(e[2], [[e[0], 'PB 是斜的，距離要垂直量。', 'perp'], [e[0] - e[1], '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [e[1], '這是 BC 的一半。', 'read']]), { i: i, R: e[0], h: e[1] }, { svg: fig({ pt: p, nm: { N: ' ' }, dot: 'P', seg: ['ABCA', ['Mx', 'g'], ['Ny', 'g'], 'PA-', 'PB-'], right: ['PMC', 'PNA'], len: [['PA', String(e[0])]], label: '兩條中垂線交在 P' }, t) });
        }
        var F = function (q, l, an) { q.u = G.at(q.A, q.B, 0.5); q.v = G.at(q.A, q.C, 0.5); q.w = G.at(q.D, q.u, 1.4); q.x = G.at(q.E, q.v, 1.4); return fig({ pt: q, w: 330, seg: ['ABCA', ['Dw', 'g'], ['Ex', 'g'], ['AD', 'b'], ['AE', 'b']], right: ['DuB', 'EvC'], len: l || [], ang: an || [], label: 'AB、AC 的中垂線交 BC 於 D、E' }, t); };
        var pre = '三角形 ABC 中，AB 的中垂線交 BC 於 D，AC 的中垂線交 BC 於 E，D 比 E 靠近 B。';
        if (i < 2) {
          if (a + m <= b + 2 || b + m <= a + 2 || a + b <= m + 2 || a === b || a === m || b === m) return null; g = G.sss(m, b, a); q = { A: g.A, D: Z0, E: [m, 0], B: [-a, 0], C: [m + b, 0] };
          return i ? H.Q(pre + 'BC＝' + n + ' 公分，DE＝' + m + ' 公分。AD＋AE 是幾公分？', PB + '：AD＝BD，AE＝CE。AD＋AE＝BD＋CE＝BC−DE＝' + n + '−' + m + '＝<b>' + (a + b) + '</b> 公分。', cm(a + b, [[n, '這是三角形 ADE 的周長，還要扣掉 DE。', 'read'], [H.R(a + b, 2), '這是 AD 和 AE 的平均，不用除以 2。', 'read'], [n + m, 'DE 要扣掉，不是加上去。', 'read']]), { i: i, a: a, m: m, b: b }, { svg: F(q, [['DE', String(m)]]) })
            : H.Q(pre + 'BC＝' + n + ' 公分，AD＝' + a + ' 公分。AE＋DE 是幾公分？', PB + '：AD＝BD，AE＝CE。AE＋DE＝CE＋DE＝CD＝BC−BD＝' + n + '−' + a + '＝<b>' + (m + b) + '</b> 公分。', cm(m + b, [[n, '這是三角形 ADE 的周長，還要扣掉 AD。', 'read'], [n - 2 * a, 'AD 和 BD 是同一段搬過去，只扣一次。', 'bisect'], [n + a, 'AD 要扣掉，不是加上去。', 'read']]), { i: i, a: a, m: m, b: b }, { svg: F(q, [['AD', String(a)]]) });
        }
        a = H.ri(r, 22, 40); b = H.ri(r, 22, 40); x = 180 - 2 * a - 2 * b; if (Math.abs(a - b) < 4 || x < 26 || a === 30 || b === 30 || x === a + b) return null; g = G.asa(a, 10, b); q = { A: g.A, B: g.B, C: g.C }; q.D = [G.dist(g.A, g.B) / 2 / Math.cos(a * Math.PI / 180), 0]; q.E = [10 - G.dist(g.A, g.C) / 2 / Math.cos(b * Math.PI / 180), 0];
        return H.Q(pre + '∠B＝' + a + ' 度，∠C＝' + b + ' 度。∠DAE 是幾度？', 'DA＝DB，∠BAD＝∠B＝' + a + ' 度；EA＝EC，∠CAE＝∠C＝' + b + ' 度。∠BAC＝180−' + a + '−' + b + '＝' + (180 - a - b) + ' 度，∠DAE＝' + (180 - a - b) + '−' + a + '−' + b + '＝<b>' + x + '</b> 度。', deg(x, [[180 - a - b, '這是整個 ∠BAC，還要扣掉 ∠BAD 和 ∠CAE。', 'read'], [a + b, '這是 ∠BAD＋∠CAE，要從 ∠BAC 扣掉。', 'read'], [H.R(180 - a - b, 3), 'AD、AE 沒有把 ∠BAC 分成三等分。', 'bisect']]), { i: i, a: a, b: b }, { svg: F(q, [], [['ABC', a + '°'], ['ACB', b + '°'], ['DAE', '？', 'b']]) });
      } },
      { k: 'rat', d: 3, n: 3, f: function (r, H, i) {
        var t = any(r), c, b, e, k, p, g, u, v, rt = function (a, err) { return H.ex(a.map(String), { form: 'ratio', err: err.map(function (x) { return [x[0].map(String), x[1], x[2]]; }) }); }, pre = '三角形 ABC 中，AD 平分 ∠BAC，D 在 BC 上，';
        if (i === 2) {
          e = H.pick(r, [[12, 5, 13], [15, 8, 17], [8, 15, 17], [12, 9, 15], [9, 12, 15], [21, 20, 29]]); b = e[0]; c = e[2]; k = H.gcd(b, c); p = { C: Z0, A: [b, 0], B: [0, e[1]], D: [0, b * e[1] / (b + c)] };
          return H.Q('三角形 ABC 中，∠C＝90 度，AC＝' + b + ' 公分，BC＝' + e[1] + ' 公分，AD 平分 ∠BAC，D 在 BC 上。△ABD 和 △ACD 的面積比是多少？（化成最簡整數比）', 'D 到 AB、AC 一樣遠，兩塊的高一樣，面積比＝AB：AC。AB＝' + root(b, e[1], '＋') + '＝' + c + '，所以是 <b>' + c / k + '：' + b / k + '</b>。', rt([c / k, b / k], [[[b / k, c / k], '△ABD 的底是 AB，要寫在前面。', 'ratio'], [[1, 1], '高一樣，可是底 AB 和 AC 不一樣長。', 'bisect'], [[e[1], b], '要比的是 AB 和 AC，不是 BC 和 AC。', 'read']]), { i: i, a: e[1], b: b, x: 0 }, { svg: fig({ pt: p, seg: ['ABCA', ['AD', 'g']], right: ['ACB'], len: [['AC', String(b)], ['BC', String(e[1])]].slice(0, 1), label: 'AD 平分直角三角形的 ∠BAC' }, t) });
        }
        u = H.ri(r, 3, 8); v = H.ri(r, 2, 7); k = H.ri(r, 2, 4); if (u === v || H.gcd(u, v) !== 1 || u / v > 2 || v / u > 2 || u + v === 7 && u * v === 12 || u + v === 9 && u * v === 20) return null; c = u * k; b = v * k; p = half(c, b, 0, 0, H.ri(r, 60, 105)); g = halfF(p, t, i ? {} : { len: [['AB', String(c)], ['AC', String(b)]] }); if (!g || c < 7 || b < 7 || c > 30 || b > 30) return null;
        if (i === 0) return H.Q(pre + 'AB＝' + c + ' 公分，AC＝' + b + ' 公分。△ABD 和 △ADC 的面積比是多少？（化成最簡整數比）', 'D 到 AB、AC 一樣遠，兩塊的高一樣，面積比就是底的比：' + c + '：' + b + '＝<b>' + u + '：' + v + '</b>。', rt([u, v], [[[v, u], '△ABD 的底是 AB，要寫在前面。', 'ratio'], [[u * u, v * v], '高一樣，只差在底，不用平方。', 'bisect'], [[1, 1], '高一樣，可是底不一樣長。', 'bisect']]), { i: i, b: b, c: c, x: 70 }, { svg: g });
        var w = H.ri(r, 3, 6) * k, s1 = u * w, s2 = v * w; return H.Q(pre + '△ABD 的面積是 ' + s1 + ' 平方公分，△ADC 的面積是 ' + s2 + ' 平方公分。AB 和 AC 的長度比是多少？（化成最簡整數比）', 'D 到 AB、AC 一樣遠，兩塊的高一樣，面積比就是底的比。AB：AC＝' + s1 + '：' + s2 + '＝<b>' + u + '：' + v + '</b>。', rt([u, v], [[[v, u], 'AB 是 △ABD 的底，要寫在前面。', 'ratio'], [[u * u, v * v], '高一樣，只差在底，不用平方。', 'bisect'], [[1, 1], '高一樣，面積不一樣，底就不一樣長。', 'bisect']]), { i: i, s1: s1, s2: s2 }, { svg: g });
      } },
      { k: 'loc', d: 3, n: 3, f: function (r, H, i) {
        // l＝選項的兩條線：b?＝那個角的平分線、m??＝中垂線、s??＝那條邊、h?＝從那個頂點畫的高
        var t = any(r), o = function (s, l) { return { s: s, l: l }; }, p, S, a, b;
        if (i === 0) { p = { O: Z0, A: [H.ri(r, 10, 12), 0], B: G.on(Z0, H.ri(r, 6, 7), H.ri(r, 55, 75)) }; S = ['∠AOB 裡面要找一點 P，到 OA、OB 兩條邊一樣遠，到 A、B 兩個點也一樣遠。P 在哪裡？', '到兩條邊一樣遠，在 ∠O 的平分線上；到兩個點一樣遠，在 AB 的中垂線上。兩個條件都要，就是<b>∠O 平分線和 AB 中垂線的交點</b>。', [o('∠O 平分線和 AB 中垂線的交點', ['bO', 'mAB']), o('∠O 平分線和 ∠A 平分線的交點', ['bO', 'bA']), o('OA 中垂線和 OB 中垂線的交點', ['mOA', 'mOB']), o('∠A 平分線和 OB 中垂線的交點', ['bA', 'mOB'])], { pt: { O: Z0, A: p.A, B: p.B, x: G.on(Z0, 13.5, 0), y: G.at(Z0, p.B, 1.45) }, dot: 'OAB', seg: ['xOy'] }]; }
        else {
          a = H.ri(r, 48, 58); b = H.ri(r, 64, 74); if (Math.abs(180 - 2 * a - b) < 5 || Math.abs(180 - a - 2 * b) < 5) return null; p = G.asa(a, 12, b); if (i === 1) S = ['三角形 ABC 裡面要找一點 P，到 A、B、C 三個頂點都一樣遠。P 在哪裡？', '到 A、B 一樣遠，在 AB 的中垂線上；到 B、C 一樣遠，在 BC 的中垂線上。所以是 <b>AB 中垂線和 BC 中垂線的交點</b>。', [o('AB 中垂線和 BC 中垂線的交點', ['mAB', 'mBC']), o('∠A 平分線和 ∠B 平分線的交點', ['bA', 'bB']), o('AB 中垂線和 ∠B 平分線的交點', ['mAB', 'bB']), o('∠C 平分線和 BC 中垂線的交點', ['bC', 'mBC'])], { pt: p, dot: 'ABC', seg: ['ABCA'] }];
          else S = ['三角形 ABC 的 BC 邊上要找一點 P，到 AB、AC 兩條邊一樣遠。P 在哪裡？', '到 AB、AC 兩條邊一樣遠，在 ∠A 的平分線上；P 又要在 BC 上，所以是<b>∠A 的平分線和 BC 邊的交點</b>。', [o('∠A 的平分線和 BC 邊的交點', ['bA', 'sBC']), o('BC 的中垂線和 BC 邊的交點', ['mBC', 'sBC']), o('AB 的中垂線和 BC 邊的交點', ['mAB', 'sBC']), o('從 A 畫的垂線和 BC 的交點', ['hA', 'sBC'])], { pt: p, seg: ['ABCA'] }];
        }
        return H.Q(S[0], S[1], H.mce(S[2][0], S[2].slice(1).map(function (x) { return [x, 'bisect']; }), s1), { i: i, pt: p }, { svg: fig(S[3], t) });
      } },
      // ---------- 應用題 ----------
      { k: 'wBus', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var n = 60 * H.ri(r, 10, 18), h = n * H.pick(r, [0.6, 0.7, 0.8]), g = perpF(h / 100, Math.sqrt(n * n - h * h) / 100, 0).replace('L 是 AB 的中垂線，P 在 L 上', '車站 P 在 AB 的中垂線上');
        if (i === 0) return H.Q('公車站 P 蓋在 A、B 兩個村子的中垂線 L 上。小安從 A 村直直走到公車站，再直直走到 B 村，一共走了 ' + 2 * n + ' 公尺。公車站離 B 村幾公尺？', PB + '，PA＝PB。兩段一樣長，' + 2 * n + '÷2＝<b>' + n + '</b> 公尺。', H.num(n, { suf: '公尺', err: [[2 * n, '這是兩段加起來的長。', 'read'], [n / 2, '走了兩段，除以 2 就好。', 'calc']] }), { i: i, n: 2 * n, h: h }, { svg: g });
        var v = H.pick(r, [50, 60, 75, 80]); if (n % v) return null; return H.Q('公車站 P 蓋在 A、B 兩個村子的中垂線 L 上。A 村到公車站的直路長 ' + n + ' 公尺。小宇從 B 村走直路到公車站，每分鐘走 ' + v + ' 公尺，要走幾分鐘？', PB + '，B 村到公車站也是 ' + n + ' 公尺。' + n + '÷' + v + '＝<b>' + n / v + '</b> 分鐘。', H.num(n / v, { suf: '分鐘', err: [[2 * n / v, '小宇只走 B 村到車站這一段。', 'read'], [n / v / 2, '兩個村子到車站一樣遠，不是一半。', 'bisect']] }), { i: i, n: n, v: v, h: h }, { svg: g });
      } },
      { k: 'wLamp', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var q = H.ri(r, 7, 14), R = q + H.ri(r, 6, 12); if (R === 2 * q) return null;
        return H.Q('兩條直路 OA、OB 在 O 相交，路燈 Q 裝在夾角的平分線上，離路口 O 有 ' + R + ' 公尺。從路燈走到 OA 路最短要 ' + q + ' 公尺。姊姊從路燈走最短的路到 OB 路，再走回路燈，一共走幾公尺？', '最短的路就是垂直的距離。' + AB + '，到 OB 路也是 ' + q + ' 公尺。來回是 ' + q + '×2＝<b>' + 2 * q + '</b> 公尺。', H.num(2 * q, { suf: '公尺', err: [[q, '這只有去，還要走回來。', 'read'], [2 * R, 'OQ 是到路口的長，不是到路邊的距離。', 'bisect']] }), { q: q, R: R }, { svg: bisF(Math.sqrt(R * R - q * q), q, H.ri(r, -40, 40)), setupOpts: [q + '×2', [String(q), 'read'], [R + '×2', 'setup']] });
      } },
      { k: 'wPole', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var e = H.pick(r, [[13, 5, 12], [15, 9, 12], [17, 8, 15]]), h = e[1], k = e[2];
        return H.Q('旗桿 PM 直直立在地上，從頂端 P 拉兩條一樣長的繩子，固定在地上的 A、B 兩點，A、M、B 在一直線上。每條繩子長 ' + e[0] + ' 公尺，AB 相距 ' + 2 * h + ' 公尺。旗桿高幾公尺？', 'PA＝PB，P 在 AB 的中垂線上，旗桿又垂直地面，所以 M 是 AB 的中點，AM＝' + h + '。PM＝' + root(e[0], h) + '＝<b>' + k + '</b> 公尺。', H.num(k, { suf: '公尺', err: [[e[0] - h, '直角三角形的邊要用平方算，不能直接減。', 'pythadd'], [e[0], '繩子是斜的，旗桿比較矮。', 'perp'], [k * k, '算出來的是平方，要再開根號。', 'pythag']] }), { R: e[0], h: h }, { svg: fig({ pt: { A: [-h, 0], B: [h, 0], M: Z0, P: [0, k] }, dot: 'P', seg: ['AB', ['PM', 'g'], 'PA', 'PB'], right: ['PMB'], len: [['PA', String(e[0])], ['PB', String(e[0])]], label: '旗桿和兩條繩子' }), setupOpts: [root(e[0], h), [e[0] + '−' + h, 'pythadd'], [root(e[0], h, '＋'), 'pythleg']] });
      } },
      { k: 'wPipe', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var c = H.ri(r, 12, 24), b = H.ri(r, 10, 22), h = H.ri(r, 4, 8), p, g, m = H.pick(r, [15, 20, 30]); if (Math.abs(b - c) < 3 || b * h % 2 || (b + c) * h % 2) return null; p = half(c, b, h, r() < 0.4); g = p && halfF(p, any(r), { nm: {}, pt: { A: p.A, B: p.B, C: p.C, D: p.D, E: p.E }, seg: ['ABCA', ['AD', 'g'], ['DE', 'b']], right: ['AED'], len: [['DE', String(h)]], label: '三角形的菜園' }); if (!g) return null;
        var pre = '菜園是三角形 ABC，水龍頭 D 在 BC 邊上，小路 AD 剛好平分 ∠A。從 D 接一條垂直 AB 的水管 DE，長 ' + h + ' 公尺。', S = b * h / 2, A = (b + c) * h / 2;
        if (i === 0) return H.Q(pre + 'AB＝' + c + ' 公尺，AC＝' + b + ' 公尺。整個菜園是幾平方公尺？', AB + '，D 到 AC 也是 ' + h + ' 公尺，兩塊的高一樣：(' + c + '＋' + b + ')×' + h + '÷2＝<b>' + A + '</b> 平方公尺。', H.num(A, { suf: '平方公尺', err: [[H.R(c * h, 2), '這只有三角形 ABD 那一塊。', 'read'], [2 * A, '三角形的面積要除以 2。', 'areahf'], [H.R(b * c, 2), 'AB 和 AC 不垂直，不能直接當底和高。', 'perp']] }), { i: i, c: c, b: b, h: h }, { svg: g });
        return H.Q(pre + 'AC＝' + b + ' 公尺。三角形 ADC 這一塊要種菜，種 1 平方公尺要 ' + m + ' 元，一共要幾元？', AB + '，D 到 AC 也是 ' + h + ' 公尺。面積＝' + b + '×' + h + '÷2＝' + S + ' 平方公尺，要 ' + S + '×' + m + '＝<b>' + S * m + '</b> 元。', H.num(S * m, { suf: '元', err: [[b * h * m, '三角形的面積要除以 2。', 'areahf'], [S, '這是面積，還要乘每平方公尺的錢。', 'unit'], [b * m, '還沒算面積，長度不能直接乘錢。', 'unit']] }), { i: i, b: b, c: c, h: h, m: m }, { svg: g });
      } },
      { k: 'wStop', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var e = H.pick(r, i ? [[4, 8, 5], [8, 16, 10], [12, 18, 13]] : [[3, 9, 5], [6, 18, 10], [9, 27, 15]]), a = e[0], b = e[1], x = e[2], p = { C: Z0, A: [b, 0], B: [0, a], D: [b - x, 0] }; p.E = G.at(p.A, p.B, 0.5); p.z = G.at(p.D, p.E, 1.5);
        return H.Q('一條直路 AC 長 ' + b + ' 公里，' + ['小鎮', '農場'][i] + ' B 不在這條路上，BC 垂直 AC，BC＝' + a + ' 公里。要在 AC 路上設一個' + ['加水站', '服務站'][i] + ' D，讓 D 到 A、B 一樣遠。D 離 A 幾公里？', '設 DA＝DB＝x，CD＝' + b + '−x。直角三角形 BCD：x²＝(' + b + '−x)²＋' + a + '²。平方展開：x²＝' + b * b + '−' + 2 * b + 'x＋x²＋' + a * a + '。兩邊的 x² 消掉，' + 2 * b + 'x＝' + (a * a + b * b) + '，x＝<b>' + x + '</b> 公里。', H.num(x, { suf: '公里', err: [[H.R(b, 2), 'AC 的中點到 A、C 一樣遠，不是到 A、B。', 'bisect'], [b - x, '這是 CD，題目問 D 離 A 多遠。', 'setx'], [2 * x, 'x 前面的係數是 ' + 2 * b + '，不是 ' + b + '。', 'calc']] }), { a: a, b: b },
          { svg: fig({ pt: p, nm: { E: ' ' }, dot: 'ABD', seg: ['ABCA', ['Dz', 'g'], ['DB', 'b']], right: ['ACB', 'DEB'], label: 'AB 的中垂線交 AC 路於 D' }, H.ri(r, 0, 3) * 90 + H.ri(r, 8, 25)), setupOpts: ['x²＝(' + b + '−x)²＋' + a + '²', ['x＝' + b + '−x', 'setup'], ['x²＋(' + b + '−x)²＝' + a + '²', 'pythleg']] });
      } }
    ],
    lit: [{ id: 'g8b8-L1',
      ctx: { cap: '超商要開在哪裡', text: '一家超商要開新的分店。A、B 是兩個社區，中間的直路 AB 長 1800 公尺；A 社區還有另一條直路 AC。老闆想找一個對大家都公平的地點，拿出地圖和圓規研究。', svg: fig({ pt: { A: Z0, B: [9, 0], C: G.on(Z0, 8, 68) }, dot: 'ABC', seg: ['BAC'], label: '社區 A、B 和兩條直路' }), src: '數字是假設的' },
      qs: [
        { q: '地圖上，到 A、B 兩個社區一樣遠的地點有幾個？', d: 1, t: 'mc', opts: ['有很多個，排成一條直線', '只有 1 個，就在路的中點', '有 2 個，路的兩邊各一個', '有很多個，圍成一個圓形'], ov: ['有很多個，排成一條直線', '只有 1 個，就在路的中點', '有 2 個，路的兩邊各一個', '有很多個，圍成一個圓形'], a: 0, oe: [null, 'bisect', 'constr', 'bisect'], why: '到 A、B 一樣遠的點都在 AB 的中垂線上，所以<b>有很多個，排成一條直線</b>。中點只是其中一個。', v: { d: 1800 } },
        { q: '老闆看中一個地點 P，到 A、B 一樣遠，從 P 走到 AB 這條路最短是 1200 公尺。P 離社區 A 幾公尺？', d: 2, t: 'num', a: H.R(1500), suf: '公尺', err: [[1200, '這是到路的距離，不是到社區的距離。', 'perp'], [2100, '斜邊要用平方算，不能直接相加。', 'pythadd'], [900, '這是 AB 的一半。', 'read']], why: '從 P 垂直走到路上，會走到 AB 的中點，離 A 有 1800÷2＝900 公尺。PA＝√{900²＋1200²}＝<b>1500</b> 公尺。', v: { d: 1800, h: 1200 } },
        { q: '老闆改變主意：地點要在兩條路中間，到 A、B 兩個社區一樣遠，到 AB、AC 兩條路也一樣遠。該怎麼找？', d: 3, t: 'mc', opts: ['AB 中垂線和 ∠A 平分線的交點', 'AB 中垂線和 AC 中垂線的交點', '∠A 平分線和 BC 中垂線的交點', '∠A 平分線和線段 BC 的交點'], ov: ['mAB,bA', 'mAB,mAC', 'bA,mBC', 'bA,sBC'], a: 0, oe: [null, 'bisect', 'bisect', 'bisect'], why: '到兩個社區一樣遠，在 AB 的中垂線上；到兩條路一樣遠，在 ∠A 的平分線上。兩個條件都要，就是 <b>AB 中垂線和 ∠A 平分線的交點</b>。', v: { pt: { A: [0, 0], B: [9, 0], C: G.on(Z0, 8, 68) } } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
