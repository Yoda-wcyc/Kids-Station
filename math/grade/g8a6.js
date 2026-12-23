/* 國二 八上 2-3 畢氏定理（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：求斜邊、求股、反過來判斷直角、坐標上兩點的距離、斜邊上的高、正三角形和等腰三角形的高與面積。不考：長方體的對角線、三角比（g9a4）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖都照數字畫；動畫用過的 3-4-5、5-12-13、8-15-17、9-12-15 不再當題目。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, show = H.exShow, simp = H.simp;
  var rt = function (n) { return '√{' + n + '}'; };
  var dec = function (x) { return String(+x.toFixed(4)); };
  var isq = function (n) { var k = Math.round(Math.sqrt(n)); return n > 0 && Math.abs(k * k - n) < 1e-9 ? k : 0; };
  var pre = '（答案要化成最簡根式）';
  var pt = function (p) { return '(' + H.fmt(p[0]) + ', ' + H.fmt(p[1]) + ')'; };
  var sub = function (a, b) { return H.fmt(a) + '−' + (b < 0 ? '(' + H.fmt(b) + ')' : b); };   // 3−(−2)
  var sum2 = function (p, q) { return dec(p) + '²＋' + dec(q) + '²＝' + dec(p * p) + '＋' + dec(q * q) + '＝' + dec(p * p + q * q); };
  var dif2 = function (c, p) { return dec(c) + '²−' + dec(p) + '²＝' + dec(c * c) + '−' + dec(p * p) + '＝' + dec(c * c - p * p); };
  // 錯法剛好是整數才放得進填數字的題目：斜邊、股弄反
  var flip = function (n, msg) { return isq(n) ? [[isq(n), msg, 'pythleg']] : []; };
  var spin = function (P, d) { var o = {}; Object.keys(P).forEach(function (k) { o[k] = G.turn(P[k], [0, 0], d); }); return o; };

  var seg = function (a, b) { return a < b ? a + b : b + a; };
  // 每題從題庫輪流分到的那幾組裡抽，同一個題型才不會抽到一樣的三邊
  var turn = function (L, i, n) { return L.filter(function (x, j) { return j % n === i; }); };

  // 直角三角形：直角頂點 R、兩股 RX＝p、RY＝q；頂點名字和方向每題不同
  function tri(r, p, q) {
    var n = H.shuffle(['A', 'B', 'C'], r), P = {}, f = r() < 0.5 ? 1 : -1; P[n[0]] = [0, 0]; P[n[1]] = [p, 0]; P[n[2]] = [0, f * q];
    return { R: n[0], X: n[1], Y: n[2], p: seg(n[0], n[1]), q: seg(n[0], n[2]), c: seg(n[1], n[2]), pt: spin(P, 15 * H.ri(r, 0, 23)) };
  }
  function triFig(T, p, q, c) { return H.fig({ pt: T.pt, seg: ['ABCA'], right: [T.X + T.R + T.Y], len: [[T.p, p], [T.q, q], [T.c, c]], label: '直角三角形 ABC，∠' + T.R + ' 是直角' }); }
  var head = function (T) { return '直角三角形 ABC 中，∠' + T.R + '＝90 度，'; };

  // 三邊外面各畫一個正方形（兩股的平方是 a、b），中間寫字
  function squares(a, b, ta, tb, tc, d) {
    var p = Math.sqrt(a), q = Math.sqrt(b), P = { r: [0, 0], x: [p, 0], y: [0, q] };
    P.a = [0, -p]; P.b = [p, -p]; P.c = [-q, 0]; P.d = [-q, q]; P.e = [p + q, p]; P.f = [q, p + q];
    P.S = [p / 2, -p / 2]; P.T = [-q / 2, q / 2]; P.U = [(p + q) / 2, (p + q) / 2];
    return H.fig({ pt: spin(P, d), nm: { S: ta, T: tb, U: tc }, fill: ['rxba', 'rydc', 'xyfe'], seg: ['rxyr', 'rabx', 'rcdy', 'xefy'], right: ['xry'], h: 280, label: '直角三角形三邊外面的正方形，面積是 ' + [ta, tb, tc].join('、') });
  }
  function alt(p, q, o, d) {   // C 是直角，CD 垂直 AB
    var P = spin({ C: [0, 0], A: [p, 0], B: [0, q] }, d); P.D = G.foot(P.C, P.A, P.B);
    var k = { pt: P, seg: ['ABCA', ['CD', 'r']], right: ['ACB', 'CDA'], label: '直角三角形 ABC，斜邊上的高 CD' }; Object.keys(o).forEach(function (x) { k[x] = o[x]; }); return H.fig(k);
  }
  function quadP(p, q, s) {    // ∠B＝90、AB＝p、BC＝q；∠ACD＝90、CD＝s，D 在 AC 的另一邊
    var A = [0, p], C = [q, 0], c = Math.sqrt(p * p + q * q); return { A: A, B: [0, 0], C: C, D: [C[0] + p / c * s, C[1] + q / c * s] };
  }
  function plane(A, B) { return H.plane({ rg: 6, cs: 22, pts: [[A[0], A[1], 'A'], [B[0], B[1], 'B']], poly: [A, B], label: '坐標平面上的 A' + pt(A) + '、B' + pt(B) }); }
  // 平地上的直角圖（梯子、旗桿、斜坡）：站在右邊 o，高 h、水平 w
  function wall(w, h, L, o) {
    var s = o.left ? -1 : 1, P = { o: [0, 0], t: [0, h], g: [-s * w, 0] }, S = [['gt', 'r'], 'go', 'ot']; if (o.up) { P.u = [0, h * 1.12]; S.push('tu'); }
    return H.fig({ pt: P, seg: S, right: ['got'], len: [['gt', L[0]], ['go', L[1]], ['ot', L[2]]], label: o.label });
  }

  MG.unit({
    id: 'g8a6', pending: '待課本核對', e0: 'calc', keys: '√/',
    cards: [
      { t: '畢氏定理：直角三角形中，兩股的平方相加，等於斜邊的平方。',
        ex: '兩股是 20 和 21，斜邊²＝400＋441＝841，斜邊是 √{841}＝<b>29</b>。',
        why: '在三邊外面各畫一個正方形，兩個小正方形的面積合起來，剛好是大正方形的面積。加的是面積，不是邊長。',
        svg: H.fig({ pt: { C: [0, 0], A: [21, 0], B: [0, 20] }, seg: ['ABCA'], right: ['ACB'], len: [['CA', '21'], ['BC', '20'], ['AB', '29']] }) },
      { t: '求股要用減的：股²＝斜邊²−另一股²。斜邊是直角對面那一邊，最長。',
        ex: '斜邊 25、一股 7，另一股²＝625−49＝576，另一股是 <b>24</b>。',
        why: '大正方形的面積，拿走其中一個小正方形，剩下的就是另一個。先找直角在哪裡，才知道誰是斜邊。',
        svg: H.fig({ pt: { C: [0, 0], A: [24, 0], B: [0, 7] }, seg: ['ABCA'], right: ['ACB'], len: [['BC', '7'], ['AB', '25'], ['CA', '？']] }) },
      { t: '反過來也對：兩個短邊的平方和，等於最長邊的平方，就是直角三角形。',
        ex: '三邊 12、16、20：144＋256＝400＝20²，<b>是</b>直角三角形。三邊 6、7、9：36＋49＝85，不是 81，<b>不是</b>。',
        why: '兩個短邊固定時，夾角張開一點，第三邊就變長；剛好是 90 度時，長度只有一種。' },
      { t: '坐標上兩點的距離：先算水平差、鉛垂差，再用畢氏定理。',
        ex: 'A(−2, 3)、B(4, −1)：水平差 6、鉛垂差 4，AB＝√{36＋16}＝√{52}＝<b>2√{13}</b>。',
        why: '從兩點畫水平線和鉛垂線，會補出一個直角三角形，AB 就是斜邊。',
        svg: H.plane({ rg: 6, cs: 22, pts: [[-2, 3, 'A'], [4, -1, 'B']], poly: [[-2, 3], [4, -1], [-2, -1]], label: 'A、B 補成直角三角形' }) },
      { t: '斜邊上的高：同一個三角形，面積用兩種方法算。',
        ex: '兩股 15、20，斜邊 25。15×20＝25×高，高＝300÷25＝<b>12</b>。',
        why: '兩股可以當底和高，斜邊和斜邊上的高也可以。三角形沒有變，面積就一樣。',
        svg: alt(15, 20, { len: [['CA', '15'], ['BC', '20'], ['CD', '12']] }, 217) },
      { t: '等腰三角形、正三角形：畫底邊上的高，會把底邊平分，切成兩個一樣的直角三角形。',
        ex: '正三角形邊長 6：高²＝36−9＝27，高是 <b>3√{3}</b>；面積＝6×3√{3}÷2＝<b>9√{3}</b>。',
        why: '左右對摺剛好疊在一起，所以高站在底邊的正中間。要用「半個底邊」去算，不是整個底邊。',
        svg: H.fig({ pt: { A: [3, 3 * Math.sqrt(3)], B: [0, 0], C: [6, 0], D: [3, 0] }, seg: ['ABCA', ['AD', 'r']], right: ['ADB'], len: [['AB', '6'], ['BD', '3']] }) }
    ],
    learn: [
      { steps: 'A', title: '斜邊上的高：面積算兩次', k: ['alt'], frames: [
        { t: '兩股是 30 和 40，∠C 是直角。從 C 畫一條線垂直斜邊，要求 CD 多長。', svg: alt(30, 40, { len: [['CA', '30'], ['BC', '40'], ['CD', '？']] }, 217) },
        { t: '先用畢氏定理算斜邊：900＋1600＝2500。', m: 'AB＝√{2500}＝50', svg: alt(30, 40, { len: [['CA', '30'], ['BC', '40'], ['AB', '50']] }, 217) },
        { t: '第一種算面積的方法：兩股互相垂直，一個當底，一個當高。', m: '30×40÷2＝600', svg: alt(30, 40, { fill: ['ABC'], len: [['CA', '30'], ['BC', '40']] }, 217) },
        { t: '第二種方法：把斜邊當底，CD 就是高。面積還是 600。', m: '50×CD÷2＝600', svg: alt(30, 40, { fill: ['ABC'], len: [['AB', '50'], ['CD', '？']] }, 217) },
        { t: '所以 CD 是 24。斜邊上的高比兩股都短，可以用來檢查。', m: 'CD＝600×2÷50＝24' }] },
      { steps: 'B', title: '兩個直角三角形接在一起', k: ['two'], frames: [
        { t: '∠B 和 ∠ACD 都是直角，要求 AD。AD 在右邊的三角形裡，可是那個三角形只知道一邊。', svg: H.fig({ pt: quadP(12, 16, 21), seg: ['ABCDAC'], right: ['ABC', 'ACD'], len: [['AB', '12'], ['BC', '16'], ['CD', '21'], ['AD', '？']] }) },
        { t: '先找兩個三角形共用的邊 AC。它是左邊三角形的斜邊。', m: 'AC＝√{12²＋16²}＝√{400}＝20', svg: H.fig({ pt: quadP(12, 16, 21), fill: ['ABC'], seg: ['ABCDA', ['AC', 'r']], right: ['ABC', 'ACD'], len: [['AB', '12'], ['BC', '16']] }) },
        { t: '在右邊的三角形，AC 變成一股，AD 才是斜邊。', m: 'AD＝√{20²＋21²}＝√{841}＝29', svg: H.fig({ pt: quadP(12, 16, 21), fill: ['ACD'], seg: ['ABCDA', ['AC', 'r']], right: ['ABC', 'ACD'], len: [['AC', '20'], ['CD', '21'], ['AD', '？']] }) },
        { t: '同一條邊，在不同的三角形裡可能是斜邊，也可能是股。每次都先找直角。', m: 'AD＝29' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'hyp', d: 1, n: 6, f: function (r, H, i) {
        var t = H.pick(r, i === 5 ? [[1.5, 2, 2.5], [2.4, 3.2, 4], [1.2, 1.6, 2], [2.1, 2.8, 3.5]] : turn([[7, 24, 25], [12, 16, 20], [10, 24, 26], [18, 24, 30], [16, 30, 34], [12, 35, 37], [15, 20, 25], [20, 48, 52], [21, 28, 35], [6, 8, 10]], i, 5)), p = t[0], q = t[1], T = tri(r, p, q), N = p * p + q * q;
        return H.Q(head(T) + T.p + '＝' + p + ' 公分，' + T.q + '＝' + q + ' 公分。' + T.c + ' 是幾公分？', T.c + ' 在直角的對面，是斜邊。' + sum2(p, q) + '，所以 ' + T.c + '＝' + rt(dec(N)) + '＝<b>' + t[2] + '</b> 公分。',
          H.num(t[2], { suf: '公分', err: [[p + q, '要先平方再相加，不能直接把邊長相加。', 'pythadd'], [N, '這是斜邊的平方，還要開根號。', 'pythag']].concat(flip(q * q - p * p, '求斜邊是用加的，不是用減的。')) }), { p: p, q: q }, { svg: triFig(T, String(p), String(q), '？') });
      } },
      { k: 'leg', d: 1, n: 5, f: function (r, H, i) {
        var t = H.pick(r, i === 4 ? [[1.5, 2, 2.5], [2.4, 3.2, 4], [1.2, 1.6, 2], [2.1, 2.8, 3.5]] : turn([[6, 8, 10], [12, 16, 20], [15, 20, 25], [10, 24, 26], [18, 24, 30], [16, 30, 34], [20, 21, 29], [21, 28, 35]], i, 4)), w = i % 2, p = t[w], q = t[1 - w], c = t[2], T = tri(r, p, q), N = c * c - p * p;
        return H.Q(head(T) + T.p + '＝' + p + ' 公分，' + T.c + '＝' + c + ' 公分。' + T.q + ' 是幾公分？', '∠' + T.R + ' 對面的 ' + T.c + ' 是斜邊，求股要用減的。' + dif2(c, p) + '，所以 ' + T.q + '＝' + rt(dec(N)) + '＝<b>' + q + '</b> 公分。',
          H.num(q, { suf: '公分', err: [[+dec(c - p), '要先平方再相減，不能直接把邊長相減。', 'pythadd'], [+dec(N), '這是另一股的平方，還要開根號。', 'pythag']].concat(flip(c * c + p * p, T.c + ' 已經是斜邊了，要用減的。')) }), { p: p, c: c }, { svg: triFig(T, String(p), '？', String(c)) });
      } },
      { k: 'dh', d: 1, n: 4, f: function (r, H, i) {
        var big = i > 1, a = -H.ri(r, 1, big ? 15 : 5), b = H.ri(r, 1, big ? 15 : 5), s = H.pick(r, [-1, 1]) * H.ri(r, 2, big ? 12 : 5), v = i % 2, d = b - a, sw = r() < 0.5; if (a === -b || d < 4) return null;
        var A = v ? [s, a] : [a, s], B = v ? [s, b] : [b, s]; if (sw) { var t = A; A = B; B = t; }
        return H.Q('坐標平面上，A' + pt(A) + '、B' + pt(B) + '。A 和 B 的距離是多少？', '兩點的 ' + (v ? 'x' : 'y') + ' 坐標一樣，在同一條' + (v ? '鉛垂' : '水平') + '線上，看 ' + (v ? 'y' : 'x') + ' 坐標相差多少：' + sub(b, a) + '＝<b>' + d + '</b>。',
          H.num(d, { err: [[Math.abs(a + b), '一個在 0 的' + (v ? '下' : '左') + '邊、一個在' + (v ? '上' : '右') + '邊，要減掉負數，等於加起來。', 'dstln'], [Math.abs(s), '這是兩點相同的那個坐標，不是距離。', 'read']] }), { A: A, B: B }, big ? {} : { svg: plane(A, B) });
      } },
      { k: 'eqn', d: 1, n: 4, f: function (r, H, i) {
        var leg = i % 2, p = i === 1 ? H.ri(r, 5, 6) : i === 3 ? H.ri(r, 7, 9) : H.ri(r, 5, 9), q = H.ri(r, 5, 9), c = leg ? p + H.ri(r, 3, 6) : 0; if (p === q || (!leg && p > q)) return null;
        if (leg) q = Math.sqrt(c * c - p * p); if (leg && (isq(c * c - p * p) || q < 4)) return null;
        var T = tri(r, p, q), S = function (o) { return { svg: o }; };
        return leg ? H.Q('如圖，∠' + T.R + ' 是直角。要求 x，哪一個式子是對的？', '∠' + T.R + ' 對面的 ' + T.c + ' 是斜邊，長 ' + c + '。x 是股，股的平方＝斜邊的平方減另一股的平方：<b>x²＝' + c + '²−' + p + '²</b>。',
            H.mce('x²＝' + c + '²−' + p + '²', H.shuffle([['x²＝' + c + '²＋' + p + '²', 'pythleg'], ['x＝' + c + '−' + p, 'pythadd'], ['x＝' + c + '²−' + p + '²', 'pythag']], r)), { x: [c, p, 1] }, S(triFig(T, String(p), 'x', String(c))))
          : H.Q('如圖，∠' + T.R + ' 是直角。要求 x，哪一個式子是對的？', '∠' + T.R + ' 對面的 ' + T.c + ' 是斜邊，就是 x。斜邊的平方＝兩股的平方和：<b>x²＝' + p + '²＋' + q + '²</b>。',
            H.mce('x²＝' + p + '²＋' + q + '²', H.shuffle([['x²＝' + q + '²−' + p + '²', 'pythleg'], ['x＝' + p + '＋' + q, 'pythadd'], ['x＝' + p + '²＋' + q + '²', 'pythag']], r)), { x: [p, q, 0] }, S(triFig(T, String(p), String(q), 'x')));
      } },
      // ---------- d2 ----------
      { k: 'hypr', d: 2, n: 4, f: function (r, H, i) {
        var leg = i % 2, p = H.ri(r, 2, 8), c = leg ? p + H.ri(r, 2, 5) : 0, q = H.ri(r, 3, 9), N = leg ? c * c - p * p : p * p + q * q, M = leg ? c * c + p * p : Math.abs(q * q - p * p), ans = simp('√' + N);
        if (isq(N) || !M || (!leg && p > q)) return null; var T = tri(r, p, leg ? Math.sqrt(N) : q), ask = leg ? T.q : T.c, mid = rt(N) + (ans === '√' + N ? '' : '＝' + show(ans));
        return H.Q(head(T) + T.p + '＝' + p + ' 公分，' + (leg ? T.c + '＝' + c : T.q + '＝' + q) + ' 公分。' + ask + ' 是幾公分？' + pre, (leg ? T.c + ' 是斜邊，求股用減的：' + dif2(c, p) : T.c + ' 是斜邊，用加的：' + sum2(p, q)) + '，' + ask + '＝' + mid.replace(/([^＝]+)$/, '<b>$1</b>') + ' 公分。',
          H.ex(ans, { suf: '公分', err: [[simp('√' + M), leg ? T.c + ' 已經是斜邊了，求股要用減的。' : T.c + ' 是斜邊，要用加的。', 'pythleg'], [String(leg ? c - p : p + q), '要先平方再加減，不能直接用邊長加減。', 'pythadd'], [String(N), '這是邊長的平方，還要開根號。', 'pythag']] }), leg ? { p: p, c: c } : { p: p, q: q }, { svg: leg ? triFig(T, String(p), '？', String(c)) : triFig(T, String(p), String(q), '？') });
      } },
      { k: 'dist', d: 2, n: 5, f: function (r, H, i) {
        var A, B, far = i === 4;
        if (far) { var t = H.pick(r, [[7, 24], [24, 7], [12, 16], [16, 12], [20, 21], [15, 20], [20, 15], [24, 10]]); A = [-H.ri(r, 2, 6), H.ri(r, 2, 5)]; B = [A[0] + t[0], A[1] - t[1]]; }
        else { A = [H.ri(r, -5, 5), H.ri(r, -5, 5)]; B = [H.ri(r, -5, 5), H.ri(r, -5, 5)]; }
        var dx = Math.abs(A[0] - B[0]), dy = Math.abs(A[1] - B[1]), N = dx * dx + dy * dy, ab = Math.abs, W = Math.pow(ab(A[0]) - ab(B[0]), 2) + Math.pow(ab(A[1]) - ab(B[1]), 2); if (!A[0] || !A[1] || !B[0] || !B[1] || dx < 2 || dy < 2 || dx === dy || (!far && isq(N))) return null;
        var ans = simp('√' + N), hx = [Math.max(A[0], B[0]), Math.min(A[0], B[0])], hy = [Math.max(A[1], B[1]), Math.min(A[1], B[1])];
        return H.Q('坐標平面上，A' + pt(A) + '、B' + pt(B) + '。AB 的長是多少？' + (far ? '' : pre), '水平差 ' + sub(hx[0], hx[1]) + '＝' + dx + '，鉛垂差 ' + sub(hy[0], hy[1]) + '＝' + dy + '。AB 是斜邊：' + rt(dx + '²＋' + dy + '²') + '＝' + (ans === '√' + N ? '<b>' + rt(N) + '</b>' : rt(N) + '＝<b>' + show(ans) + '</b>') + '。',
          H.ex(ans, { err: [[String(dx + dy), '這是先橫走再直走的路，直直連過去要用畢氏定理。', 'pythadd'], [simp('√' + W), '坐標有負數，相差要用減的，例如 ' + (hx[0] > 0 && hx[1] < 0 ? sub(hx[0], hx[1]) : sub(hy[0], hy[1])) + '。', 'dstln'], [String(N), '這是距離的平方，還要開根號。', 'pythag']] }), { A: A, B: B }, far ? {} : { svg: plane(A, B) });
      } },
      { k: 'conv', d: 2, n: 4, f: function (r, H, i) {
        var S = function (x) { return x.join('、'); };
        if (i === 3) {
          var s = H.shuffle([2, 3, 5, 6, 7, 10, 11], r), a = Math.min(s[0], s[1]), b = Math.max(s[0], s[1]), c = a + b, e = c + H.ri(r, 1, 4), f = function (x, y, z) { var v = [x, y, z].sort(function (m, n) { return m - n; }); return v[0] + v[1] === v[2]; };
          if (simp('√' + c) !== '√' + c || simp('√' + e) !== '√' + e || f(a, b, c * c) || f(a * a, b * b, c * c)) return null;
          return H.Q('下面哪一組是直角三角形的三邊長？', '先把三邊各自平方，再看兩個小的加起來是不是大的。' + rt(a) + '、' + rt(b) + '、' + rt(c) + ' 平方後是 ' + a + '、' + b + '、' + c + '，' + a + '＋' + b + '＝' + c + '，所以是 <b>' + rt(a) + '、' + rt(b) + '、' + rt(c) + '</b>。',
            H.mce(S(['√' + a, '√' + b, '√' + c]), [[S([a, b, c]), 'pythadd'], [S(['√' + a, '√' + b, c]), 'pythag'], [S(['√' + a, '√' + b, '√' + e]), 'calc']], function (x) { return x.replace(/√(\d+)/g, '√{$1}'); }), {});
        }
        var R3 = H.shuffle([[7, 24, 25], [20, 21, 29], [9, 40, 41], [10, 24, 26], [15, 20, 25], [12, 35, 37], [16, 30, 34], [11, 60, 61], [18, 24, 30]], r), t = R3[0], u = R3[1], n = H.ri(r, 6, 14), m = H.ri(r, 8, 15), k = m + H.ri(r, 3, 9);
        return H.Q('下面哪一組是直角三角形的三邊長？', '兩個短邊的平方加起來，要等於最長邊的平方。' + sum2(t[0], t[1]) + '，剛好是 ' + t[2] + '²，所以是 <b>' + S(t) + '</b>。其他三組都不相等。',
          H.mce(S(t), [[S([m, k, m + k]), 'pythadd'], [S([u[0], u[1], u[2] + H.pick(r, [-1, 1])]), 'calc'], [S([n, n + 1, n + 2]), 'pythadd']]), {});
      } },
      { k: 'sqs', d: 2, n: 3, f: function (r, H, i) {
        var a = H.ri(r, 12, 70), b = H.ri(r, 12, 70), c = a + b, leg = i % 2, d = 15 * H.ri(r, 0, 23); if (a === b || a / b < 0.4 || a / b > 2.5 || (i === 2 && !(isq(a) && isq(b)))) return null;
        var err = leg ? [[b + c, '斜邊上的正方形最大，要用減的。', 'pythleg'], [c * c - b * b, '圖上的數已經是正方形的面積，不用再平方。', 'pythag']] : [[Math.abs(a - b), '斜邊上的正方形最大，要用加的。', 'pythleg'], [a * a + b * b, '圖上的數已經是正方形的面積，不用再平方。', 'pythag']];
        if (i === 2) err.push([Math.pow(isq(a) + isq(b), 2), '邊長不能直接相加，相加的是面積。', 'pythadd']);
        return H.Q('在直角三角形的三邊外面，各畫一個正方形，圖上寫的是' + (leg ? '其中兩個正方形的面積（斜邊上的是 ' + c + '，一股上的是 ' + b + '）' : '兩股上的正方形面積（' + a + ' 和 ' + b + '）') + '，單位是平方公分。標「？」的正方形面積是多少平方公分？', '正方形的面積就是邊長的平方。兩股上的面積相加＝斜邊上的面積，' + (leg ? '所以是 ' + c + '−' + b + '＝<b>' + a + '</b>' : '所以是 ' + a + '＋' + b + '＝<b>' + c + '</b>') + ' 平方公分，不用再平方，也不用開根號。',
          H.num(leg ? a : c, { suf: '平方公分', err: err }), leg ? { c: c, b: b } : { a: a, b: b }, { svg: squares(a, b, leg ? '？' : String(a), String(b), leg ? String(c) : '？', d) });
      } },
      { k: 'alt', d: 2, n: 3, f: function (r, H, i) {
        var t = H.pick(r, turn([[6, 8, 10], [12, 16, 20], [18, 24, 30], [24, 32, 40], [21, 28, 35], [45, 60, 75]], i, 3)), sw = r() < 0.5, p = t[sw ? 1 : 0], q = t[sw ? 0 : 1], c = t[2], h = p * q / c;
        return H.Q('直角三角形 ABC 中，∠ACB＝90 度，AC＝' + p + ' 公分，BC＝' + q + ' 公分，CD 垂直 AB。CD 是幾公分？', '先求斜邊：AB＝' + rt(p * p + q * q) + '＝' + c + '。同一個三角形的面積算兩次：' + p + '×' + q + '÷2＝' + c + '×CD÷2，所以 CD＝' + p * q + '÷' + c + '＝<b>' + dec(h) + '</b> 公分。',
          H.num(h, { suf: '公分', err: [[c, '這是斜邊 AB，還要再求 CD。', 'read'], [p * q / 2, '這是三角形的面積，不是高。', 'read'], [h / 2, '兩邊都有 ÷2，會互相消掉，不用再除一次。', 'areahf'], [c / 2, 'D 不是 AB 的中點，也不能用一半來算。', 'read']] }), { p: p, q: q }, { svg: alt(p, q, { len: [['CA', String(p)], ['BC', String(q)], ['CD', '？']] }, 15 * H.ri(r, 0, 23)) });
      } },
      // ---------- d3 ----------
      { k: 'equi', d: 3, n: 3, f: function (r, H, i) {
        var s = 2 * H.ri(r, 4, 10), m = s / 2, P = spin({ B: [0, 0], C: [s, 0], A: [m, m * Math.sqrt(3)], D: [m, 0] }, 15 * H.ri(r, 0, 23));
        var F = H.fig({ pt: P, seg: ['ABCA', ['AD', 'r']], right: ['ADB'], len: i === 2 ? [['AD', m + '√{3}'], ['AB', '？']] : i ? [['AB', String(s)]] : [['AB', String(s)], ['AD', '？']], label: '正三角形 ABC 和高 AD' });
        if (i === 0) return H.Q('正三角形 ABC 的邊長是 ' + s + ' 公分，AD 垂直 BC。AD 是幾公分？' + pre, 'AD 平分 BC，BD＝' + m + '。在直角三角形 ABD 中，AB 是斜邊：AD＝' + rt(s + '²−' + m + '²') + '＝' + rt(s * s - m * m) + '＝<b>' + show(m + '√3') + '</b> 公分。',
          H.ex(m + '√3', { suf: '公分', err: [[simp('√' + (s * s + m * m)), 'AB 才是斜邊，AD 是股，要用減的。', 'pythleg'], [String(s - m), '要先平方再相減。', 'pythadd'], [s + '√3', '底邊只用一半去算，不是整個邊長的 √{3} 倍。', 'calc']] }), { s: s, i: i }, { svg: F });
        if (i === 1) return H.Q('正三角形 ABC 的邊長是 ' + s + ' 公分，AD 垂直 BC。三角形 ABC 的面積是多少平方公分？' + pre, 'AD 平分 BC，BD＝' + m + '，高 AD＝' + rt(s * s - m * m) + '＝' + show(m + '√3') + '。面積＝' + s + '×' + show(m + '√3') + '÷2＝<b>' + show(m * m + '√3') + '</b> 平方公分。',
          H.ex(m * m + '√3', { suf: '平方公分', err: [[2 * m * m + '√3', '三角形的面積要除以 2。', 'areahf'], [String(s * m), '高不是 ' + s + '，要先用畢氏定理求高。', 'read'], [m + '√3', '這是高，題目問面積。', 'read']] }), { s: s, i: i }, { svg: F });
        return H.Q('正三角形 ABC 的高 AD 是 ' + show(m + '√3') + ' 公分。邊長是幾公分？', '設 BD 是 x，AB 就是 2x。AD²＝(2x)²−x²＝3x²，而 AD²＝' + m * m + '×3，所以 x＝' + m + '，邊長是 2×' + m + '＝<b>' + s + '</b> 公分。',
          H.ex(String(s), { suf: '公分', err: [[String(m), '這是 BD，只有邊長的一半。', 'read'], [2 * m + '√3', '高不是邊長的一半。', 'read'], [m + '√3', '高和邊長不一樣長，邊長是斜邊，比較長。', 'pythleg']] }), { s: s, i: i }, { svg: F });
      } },
      { k: 'iso', d: 3, n: 3, f: function (r, H, i) {
        var t = H.pick(r, [[7, 24, 25], [20, 21, 29], [21, 20, 29], [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25], [6, 8, 10], [8, 6, 10], [24, 10, 26], [10, 24, 26]]), p = t[0], h = t[1], c = t[2], b = 2 * p, S = p * h, w = isq(c * c - b * b);
        var P = spin({ B: [0, 0], C: [b, 0], A: [p, h] }, 15 * H.ri(r, 0, 23)), F = H.fig({ pt: P, seg: ['ABCA'], tick: [['AB', 1], ['AC', 1]], len: i === 2 ? [['BC', String(b)]] : [['AB', String(c)], ['BC', String(b)]], label: '等腰三角形 ABC，AB＝AC' });
        if (i === 2) return H.Q('等腰三角形 ABC 中，AB＝AC，BC＝' + b + ' 公分，面積是 ' + S + ' 平方公分。AB 是幾公分？', '先求 BC 上的高：' + S + '×2÷' + b + '＝' + h + '。高把 BC 平分成兩段 ' + p + '，AB 是斜邊：' + sum2(p, h) + '，AB＝<b>' + c + '</b> 公分。',
          H.num(c, { suf: '公分', err: [[h, '這是 BC 上的高，還要再求 AB。', 'read'], [p + h, '要先平方再相加。', 'pythadd'], [c * c, '這是 AB 的平方，還要開根號。', 'pythag']].concat(isq(b * b + h * h) ? [[isq(b * b + h * h), '高會把 BC 平分，只用一半。', 'calc']] : []) }), { b: b, S: S, i: i }, { svg: F });
        return H.Q('等腰三角形 ABC 中，AB＝AC＝' + c + ' 公分，BC＝' + b + ' 公分。它的面積是多少平方公分？', '畫 BC 上的高，會把 BC 平分成兩段 ' + p + '。高²＝' + dif2(c, p) + '，高是 ' + h + '。面積＝' + b + '×' + h + '÷2＝<b>' + S + '</b> 平方公分。',
          H.num(S, { suf: '平方公分', err: [[2 * S, '三角形的面積要除以 2。', 'areahf'], [b * c / 2, 'AB 是斜的，不是高，要先求高。', 'read'], [S / 2, '高乘的是整個 BC，不是一半的 BC。', 'read']].concat(w ? [[b * w / 2, '高會把 BC 平分，求高時只用一半。', 'calc']] : []) }), { b: b, c: c, i: i }, { svg: F });
      } },
      { k: 'two', d: 3, n: 3, f: function (r, H, i) {
        var d = 15 * H.ri(r, 0, 23), t, P;
        if (i === 1) {   // 共用一條高：AD＝h
          t = H.pick(r, [[20, 16, 12, 37, 35], [25, 7, 24, 26, 10], [25, 7, 24, 30, 18], [26, 10, 24, 30, 18], [25, 15, 20, 29, 21], [26, 10, 24, 40, 32], [30, 18, 24, 40, 32]]);
          var ab = t[0], bd = t[1], h = t[2], ac = t[3], dc = t[4]; P = spin({ B: [0, 0], D: [bd, 0], C: [bd + dc, 0], A: [bd, h] }, d);
          return H.Q('三角形 ABC 中，AD 垂直 BC。AB＝' + ab + ' 公分，BD＝' + bd + ' 公分，AC＝' + ac + ' 公分。DC 是幾公分？', '先求共用的 AD。AB 是斜邊：' + dif2(ab, bd) + '，AD＝' + h + '。再看右邊，AC 是斜邊：' + dif2(ac, h) + '，DC＝<b>' + dc + '</b> 公分。',
            H.num(dc, { suf: '公分', err: [[h, '這是 AD，還要再用一次畢氏定理。', 'read'], [ac - h, '要先平方再相減。', 'pythadd'], [dc * dc, '這是 DC 的平方，還要開根號。', 'pythag'], [bd, 'AB 和 AC 不一樣長，D 不會是中點。', 'read']] }), { ab: ab, bd: bd, ac: ac }, { svg: H.fig({ pt: P, seg: ['ABCA', 'AD'], right: ['ADC'], len: [['AB', String(ab)], ['BD', String(bd)], ['AC', String(ac)], ['DC', '？']], label: '三角形 ABC，AD 垂直 BC' }) });
        }
        t = H.pick(r, [[6, 8, 10, 24, 26], [8, 6, 10, 24, 26], [15, 20, 25, 60, 65], [12, 16, 20, 15, 25], [16, 12, 20, 15, 25], [18, 24, 30, 16, 34], [24, 18, 30, 40, 50], [18, 24, 30, 40, 50], [16, 12, 20, 48, 52]]); P = spin(quadP(t[0], t[1], t[3]), d);
        return H.Q('四邊形 ABCD 中，∠ABC＝90 度，∠ACD＝90 度，AB＝' + t[0] + ' 公分，BC＝' + t[1] + ' 公分，CD＝' + t[3] + ' 公分。AD 是幾公分？', '先求共用的 AC，它是三角形 ABC 的斜邊：' + sum2(t[0], t[1]) + '，AC＝' + t[2] + '。在三角形 ACD，AD 是斜邊：' + sum2(t[2], t[3]) + '，AD＝<b>' + t[4] + '</b> 公分。',
          H.num(t[4], { suf: '公分', err: [[t[2], '這是 AC，還要再用一次畢氏定理。', 'read'], [t[2] + t[3], '要先平方再相加。', 'pythadd'], [t[4] * t[4], '這是 AD 的平方，還要開根號。', 'pythag']].concat(flip(t[3] * t[3] - t[2] * t[2], '∠ACD 是直角，AD 才是斜邊，要用加的。')) }), { p: t[0], q: t[1], s: t[3] }, { svg: H.fig({ pt: P, seg: ['ABCDAC'], right: ['ABC', 'ACD'], len: [['AB', String(t[0])], ['BC', String(t[1])], ['CD', String(t[3])], ['AD', '？']], label: '四邊形 ABCD，∠ABC、∠ACD 是直角' }) });
      } },
      { k: 'far', d: 3, n: 1, f: function (r, H) {
        var L = [], D = function (p) { return p[0] * p[0] + p[1] * p[1]; }, A = function (p) { return Math.abs(p[0]) + Math.abs(p[1]); }, j; for (j = 0; j < 4; j++) L.push([H.pick(r, [-1, 1]) * H.ri(r, 1, 9), H.pick(r, [-1, 1]) * H.ri(r, 1, 9)]);
        L.sort(function (x, y) { return D(y) - D(x); }); var a = L[0], o = L.slice(1);
        if (D(a) - D(o[0]) < 3 || D(o[0]) - D(o[1]) < 1 || D(o[1]) - D(o[2]) < 1 || !o.some(function (p) { return A(p) > A(a); }) || !o.some(function (p) { return p[0] + p[1] > a[0] + a[1]; })) return null;   // 用「兩個數相加」去比的人會選錯
        return H.Q('下面四個點，哪一個離原點最遠？', '到原點的距離²＝x 坐標²＋y 坐標²。' + L.map(function (p) { return pt(p) + ' 是 ' + D(p); }).join('，') + '。平方越大，距離越遠，所以是 <b>' + pt(a) + '</b>。',
          H.mce('P' + pt(a), o.map(function (p) { return ['P' + pt(p), 'pythadd']; }), function (s) { return s.slice(1); }), {});
      } },
      // ---------- 應用題 ----------
      { k: 'wLadder', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.pick(r, i ? [[1.4, 4.8, 5], [0.9, 4, 4.1], [1.1, 6, 6.1]] : [[1, 2.4, 2.6], [1.5, 3.6, 3.9], [1.2, 3.5, 3.7]]), w = t[0], h = t[1], c = t[2], who = i ? '消防演習時，隊員把' : '爸爸要修屋簷，把';
        return H.Q(who + '一把長 ' + c + ' 公尺的梯子斜靠在牆上，梯腳離牆 ' + w + ' 公尺。梯子頂端離地面幾公尺？', '牆和地面垂直，梯子是斜邊，求高度要用減的：' + dif2(c, w) + '，' + rt(dec(c * c - w * w)) + '＝<b>' + h + '</b> 公尺。',
          H.num(h, { suf: '公尺', err: [[+dec(c - w), '要先平方再相減，不能直接減。', 'pythadd'], [+dec(c * c - w * w), '這是高度的平方，還要開根號。', 'pythag']] }), { w: w, c: c },
          { svg: wall(w, h, [String(c), String(w), '？'], { up: 1, left: i, label: '梯子斜靠在牆上' }), setupOpts: [rt(c + '²−' + w + '²'), [rt(c + '²＋' + w + '²'), 'pythleg'], [c + '−' + w, 'pythadd']] });
      } },
      { k: 'wRope', d: 1, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[6, 8, 10], [4.5, 6, 7.5], [2.1, 7.2, 7.5], [3, 7.2, 7.8], [2.4, 7, 7.4]]), w = t[0], h = t[1], c = t[2];
        return H.Q('一根旗桿高 ' + h + ' 公尺。從旗桿頂端拉一條直直的繩子，固定在離旗桿底部 ' + w + ' 公尺的地上。繩子長幾公尺？（打結的部分不算）', '旗桿和地面垂直，繩子是斜邊，用加的：' + sum2(w, h) + '，' + rt(dec(w * w + h * h)) + '＝<b>' + c + '</b> 公尺。',
          H.num(c, { suf: '公尺', err: [[+dec(w + h), '要先平方再相加，不能直接加。', 'pythadd'], [+dec(w * w + h * h), '這是繩長的平方，還要開根號。', 'pythag']] }), { w: w, h: h },
          { svg: wall(w, h, ['？', String(w), String(h)], { label: '旗桿和拉直的繩子' }), setupOpts: [rt(h + '²＋' + w + '²'), [rt(h + '²−' + w + '²'), 'pythleg'], [h + '＋' + w, 'pythadd']] });
      } },
      { k: 'wShort', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.pick(r, i ? [[70, 240, 250], [100, 240, 260], [200, 210, 290]] : [[60, 80, 100], [30, 40, 50], [45, 60, 75]]), a = t[1], b = t[0], c = t[2], P = { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] };
        return H.Q((i ? '長方形的公園' : '長方形的操場') + '，長 ' + a + ' 公尺、寬 ' + b + ' 公尺。小宇要從 A 角走到對面的 C 角，' + (i ? '走斜的步道' : '從中間斜斜走過去') + '，比沿著邊走（A 到 B 再到 C）少走幾公尺？', '斜斜走是直角三角形的斜邊：' + rt(a + '²＋' + b + '²') + '＝' + rt(a * a + b * b) + '＝' + c + ' 公尺。沿著邊走是 ' + a + '＋' + b + '＝' + (a + b) + ' 公尺，少走 ' + (a + b) + '−' + c + '＝<b>' + (a + b - c) + '</b> 公尺。',
          H.num(a + b - c, { suf: '公尺', err: [[c, '這是斜斜走的長度，題目問少走多少。', 'read'], [a + b, '這是沿著邊走的長度，題目問少走多少。', 'read'], [2 * (a + b) - c, '沿著邊只走兩邊，不是繞一整圈。', 'read']] }), { a: a, b: b },
          { svg: H.fig({ pt: P, seg: ['ABCDA', ['AC', 'r']], right: ['ABC'], len: [['AB', String(a)], ['BC', String(b)]], label: '長方形 ABCD 和斜線 AC' }), setupOpts: ['(' + a + '＋' + b + ')−' + rt(a + '²＋' + b + '²'), [rt(a + '²＋' + b + '²'), 'read'], ['2×(' + a + '＋' + b + ')−' + rt(a + '²＋' + b + '²'), 'read']] });
      } },
      { k: 'wSlope', d: 2, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[120, 35, 125], [240, 70, 250], [400, 90, 410], [350, 120, 370], [360, 105, 375]]), w = t[0], h = t[1], c = t[2];
        return H.Q('一條直直的登山步道，斜坡長 ' + c + ' 公尺，從地圖上量，起點和終點的水平距離是 ' + w + ' 公尺。走完這條步道，高度上升了幾公尺？', '斜坡是斜邊，水平距離和高度是兩股。' + dif2(c, w) + '，' + rt(c * c - w * w) + '＝<b>' + h + '</b> 公尺。',
          H.num(h, { suf: '公尺', err: [[c - w, '要先平方再相減，不能直接減。', 'pythadd'], [c * c - w * w, '這是高度的平方，還要開根號。', 'pythag']] }), { w: w, c: c },
          { svg: wall(w, h, [String(c), String(w), '？'], { label: '登山步道的斜坡' }), setupOpts: [rt(c + '²−' + w + '²'), [rt(c + '²＋' + w + '²'), 'pythleg'], [c + '−' + w, 'pythadd']] });
      } },
      { k: 'wBird', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[24, 7, 25], [24, 10, 26], [16, 12, 20], [20, 15, 25], [8, 6, 10]]), d = t[0], e = t[1], c = t[2], lo = H.ri(r, 5, 9), hi = lo + e, ne = isq(d * d + hi * hi), P = { a: [0, 0], b: [d, 0], c: [d, lo], d: [0, hi] }; if (lo === e || hi === d) return null;
        return H.Q('兩棵樹相距 ' + d + ' 公尺，一棵高 ' + hi + ' 公尺，另一棵高 ' + lo + ' 公尺。小鳥從高的樹頂直直飛到矮的樹頂，飛了幾公尺？', '從矮的樹頂畫一條水平線，補成直角三角形。兩股是相距的 ' + d + ' 和高度差 ' + hi + '−' + lo + '＝' + e + '：' + sum2(d, e) + '，飛了 <b>' + c + '</b> 公尺。',
          H.num(c, { suf: '公尺', err: [[d + e, '要先平方再相加。', 'pythadd'], [d, '這是兩棵樹的水平距離，小鳥是斜斜飛的。', 'read'], [c * c, '這是距離的平方，還要開根號。', 'pythag']].concat(ne ? [[ne, '鉛垂的那一股是兩棵樹的高度差，不是整棵樹的高。', 'read']] : []) }), { d: d, lo: lo, hi: hi },
          { svg: H.fig({ pt: P, seg: ['ab', 'ad', 'bc', ['dc', 'r']], len: [['ab', String(d)], ['bc', String(lo)], ['ad', String(hi)], ['dc', '？']], label: '兩棵樹和小鳥飛的路線' }), setupOpts: [rt(d + '²＋(' + hi + '−' + lo + ')²'), [rt(d + '²＋' + hi + '²'), 'read'], [rt(d + '²＋(' + hi + '＋' + lo + ')²'), 'setup']] });
      } },
      { k: 'wTrip', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[240, 70, 250], [240, 100, 260], [160, 120, 200], [200, 150, 250], [200, 210, 290]]), e = t[0], n = t[1], c = t[2], a = 10 * H.ri(r, 4, e / 10 - 4), b = e - a, P = { s: [0, 0], a: [a, 0], b: [a, n], t: [e, n] }; if (a === b) return null;
        return H.Q('小安從家裡出發，先往東走 ' + a + ' 公尺，再往北走 ' + n + ' 公尺，最後又往東走 ' + b + ' 公尺，到了圖書館。家和圖書館的直線距離是幾公尺？', '往東一共走了 ' + a + '＋' + b + '＝' + e + ' 公尺，往北走了 ' + n + ' 公尺，這是兩股。' + sum2(e, n) + '，直線距離是 <b>' + c + '</b> 公尺。',
          H.num(c, { suf: '公尺', err: [[e + n, '這是走過的路，不是直線距離。', 'pythadd'], [c * c, '這是距離的平方，還要開根號。', 'pythag']].concat(isq(a * a + n * n) ? [[isq(a * a + n * n) + b, '兩段往東的路要先合起來，再用畢氏定理。', 'setup']] : []) }), { a: a, n: n, b: b },
          { svg: H.fig({ pt: P, seg: ['sabt', ['st-', 'r']], right: ['sab', 'abt'], len: [['sa', String(a)], ['ab', String(n)], ['bt', String(b)]], label: '往東、往北、再往東的路線' }), setupOpts: [rt('(' + a + '＋' + b + ')²＋' + n + '²'), [rt(a + '²＋' + n + '²') + '＋' + b, 'setup'], [a + '＋' + n + '＋' + b, 'pythadd']] });
      } }
    ],
    lit: [{ id: 'g8a6-L1',
      ctx: { cap: '放風箏', text: '小安在河邊的草地放風箏。風箏線拉得很直，放出去的線長 50 公尺。姊姊站在風箏的正下方，和小安的水平距離是 14 公尺。（高度都從小安拿線的手開始算）', svg: H.fig({ pt: { A: [0, 0], B: [14, 48], C: [14, 0] }, nm: { A: '手', B: '風箏', C: ' ' }, seg: [['AB', 'r'], 'AC', 'BC-'], right: ['ACB'], len: [['AB', '50'], ['AC', '14']], label: '風箏線 50 公尺，水平距離 14 公尺' }), src: '數字是假設的' },
      qs: [
        { q: '風箏比小安的手高幾公尺？', d: 1, t: 'num', a: H.R(48), suf: '公尺', err: [[36, '要先平方再相減，不能直接 50−14。', 'pythadd'], [2304, '這是高度的平方，還要開根號。', 'pythag']], why: '風箏線是斜邊，求高度要用減的：50²−14²＝2500−196＝2304，√{2304}＝<b>48</b> 公尺。', v: { c: 50, w: 14 } },
        { q: '真正的風箏線會有一點彎，不是直直的。如果線長和水平距離都不變，風箏真正的高度，和把線當成直的所算出來的高度比，會怎麼樣？', d: 2, t: 'mc', opts: ['真正的比較低', '真正的比較高', '兩個一樣高', '有時高、有時低'], ov: ['真正的比較低', '真正的比較高', '兩個一樣高', '有時高、有時低'], a: 0, oe: [null, 'pythleg', 'read', 'read'], why: '兩點之間直線最短。線彎彎的，手到風箏的直線距離就比 50 公尺短，也就是斜邊變短。高度²＝斜邊²−水平距離²，水平距離不變，所以<b>真正的比較低</b>。', v: { c: 50, w: 14 } },
        { q: '風變大了，風箏往前飄，和小安的水平距離變成 36 公尺，高度和原來一樣，線還是拉得很直。小安又多放了幾公尺的線？', d: 3, t: 'num', a: H.R(10), suf: '公尺', err: [[60, '這是現在全部的線長，題目問多放了多少。', 'read'], [22, '水平距離多了 22 公尺，線是斜的，不會剛好也多 22 公尺。', 'pythadd'], [34, '現在的線是斜邊，兩股要先平方再相加，不能直接加。', 'pythadd']], why: '先求高度：√{50²−14²}＝48。高度不變，現在的線長是 √{36²＋48²}＝√{3600}＝60 公尺，多放了 60−50＝<b>10</b> 公尺。', v: { c: 50, w: 14, x: 36 } }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
