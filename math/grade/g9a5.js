/* 國三 九上 2-1 點、線、圓（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：點和直線在圓的哪裡、弦心距、切線垂直半徑、兩條切線一樣長、弧長、扇形的面積和周長。不考：圓周角（g9a6）、兩個圓的位置、公切線、弦切角、內切圓的半徑（g9a8）。
   程式題 48（d1 19／d2 19／d3 10）、應用題 8、素養題組 1。圖都照數字畫；半徑 2 不出（圓周長和面積的數字會一樣）。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, simp = H.simp, show = H.exShow, O = [0, 0], PI = '（用 π 表示）';
  var TR = [[6, 8, 10], [7, 24, 25], [12, 16, 20], [15, 20, 25], [10, 24, 26], [20, 21, 29], [18, 24, 30], [16, 30, 34], [12, 35, 37]];   // 動畫用過 5-12-13、8-15-17、9-12-15，避開
  var spin = function (r) { return 15 * H.ri(r, 0, 23); };
  var fr = function (a, b) { return '[[' + a + '/' + b + ']]'; };
  var is = function (n) { return n + (/[A-Z]$/.test(n) ? ' ' : '') + '是'; };       // 「弦 AB 是」「半徑是」
  var mk = function (a, b) { Object.keys(b).forEach(function (k) { a[k] = b[k]; }); return a; };
  // 圓弧上每 5 度放一個不標名字的點：塗色用，也讓圖框裝得下整條弧
  function arcPts(P, c, R, a, b, from) { var n = Math.max(2, Math.ceil(Math.abs(b - a) / 5)), s = '', i, k; for (i = 0; i <= n; i++) { k = String.fromCharCode(0xE000 + from + i); P[k] = G.on(c, R, a + (b - a) * i / n); s += k; } return s; }
  // 扇形 OAB：半徑 R、圓心角 t、從 a 度開始；full 連整個圓一起畫
  function sector(R, t, a, o, full) {
    var P = { O: O, A: G.on(O, R, a), B: G.on(O, R, a + t) }, s = arcPts(P, O, R, a, a + t, 0);
    return H.fig(mk({ pt: P, seg: ['AOB'], fill: ['O' + s], arc: [['O', 'A', 'B', full === 0 ? 'k' : 'r']], circ: full ? [['O', R]] : [], dot: 'O', ang: t < 180 ? [['AOB', t + '°']] : [], label: '扇形 OAB' }, o || {}));
  }
  // 圓 O 和弦 AB，OM 垂直 AB
  function chord(h, d, R, a, o) { var M = G.on(O, d, a), u = G.on(O, h, a + 90); return H.fig(mk({ pt: { O: O, M: M, A: [M[0] + u[0], M[1] + u[1]], B: [M[0] - u[0], M[1] - u[1]] }, circ: [['O', R]], seg: ['AB', 'OM', 'OA'], right: ['OMA'], dot: 'O', label: '圓 O 和弦 AB' }, o)); }
  // 圓外一點 P 和兩條切線 PA、PB
  function tang(R, op, a) { var t = Math.acos(R / op) * 180 / Math.PI; return { O: O, P: G.on(O, op, a), A: G.on(O, R, a + t), B: G.on(O, R, a - t) }; }
  function tfig(R, op, a, o) { var P = tang(R, op, a); if (o.seg.join('').indexOf('B') < 0) delete P.B; return H.fig(mk({ pt: P, circ: [['O', R]], dot: 'O', label: '圓 O 和切線' }, o)); }
  // 每一邊都和圓相切的多邊形：t＝每個頂點的切線段長；回 {A,B,C(,D) 頂點, x,y,z(,w) 切點（AB、BC、CA…）, o 圓心}
  function around(t, a) {
    var lo = 0.01, hi = 200, i, R, s = function (R) { return t.reduce(function (x, y) { return x + Math.atan(y / R); }, 0); };
    for (i = 0; i < 80; i++) { R = (lo + hi) / 2; if (s(R) > Math.PI) lo = R; else hi = R; }
    var P = { o: O }, d = a; t.forEach(function (y, i) { var e = Math.atan(y / R) * 180 / Math.PI; d += e; P['ABCD'[i]] = G.on(O, Math.sqrt(R * R + y * y), d); d += e; P['xyzw'[i]] = G.on(O, R, d); });
    return { P: P, R: R };
  }
  var pis = function (n, d) { return simp(n + 'π/' + (d || 1)); };
  var ANG = [30, 36, 40, 45, 50, 60, 70, 72, 75, 80, 90, 100, 108, 110, 120, 135, 140, 144, 150, 160], BIG = [200, 210, 216, 225, 240, 252, 270, 280, 288, 300];
  var LEN = '弧長是圓周長 2πr 的', SEC = '扇形面積是圓面積 πr² 的';

  MG.unit({
    id: 'g9a5', pending: '待課本核對', e0: 'circr',
    cards: [
      { t: '點和直線在圓的哪裡，看「到圓心的距離」和「半徑」誰大。',
        ex: '半徑 7 公分。OP＝9 公分，P 在<b>圓外</b>。圓心到直線的距離是 4 公分，直線和圓有 <b>2 個</b>交點；距離剛好是 7 公分，只有 <b>1 個</b>交點，叫做切線。',
        why: '圓上的每一點到圓心都是一個半徑。比半徑近就在裡面，比半徑遠就在外面。題目給直徑時，要先除以 2。' },
      { t: '圓心到弦的垂直線段叫弦心距，它會把弦平分。',
        ex: '半徑 10，弦心距 6：半條弦是 √{10²−6²}＝8，整條弦是 8×2＝<b>16</b>。',
        why: '半徑、弦心距、半條弦圍成直角三角形，半徑是斜邊。算出來的是半條弦，別忘了乘 2。',
        svg: chord(8, 6, 10, 270, { len: [['OA', '10'], ['OM', '6'], ['AM', '8']] }) },
      { t: '切線垂直過切點的半徑；從圓外一點畫的兩條切線段一樣長。',
        ex: '半徑 7，OP＝25：∠OAP＝90 度，PA＝√{25²−7²}＝<b>24</b>，PB 也是 <b>24</b>。',
        why: '三角形 OAP 和 OBP 都有直角，OA＝OB，OP 共用，所以全等，PA＝PB。OP 在直角對面，是斜邊。',
        svg: tfig(7, 25, 0, { seg: ['OAP', 'OBP', 'OP'], right: ['OAP', 'OBP'], len: [['OA', '7'], ['OP', '25']] }) },
      { t: '弧長＝圓周長 2πr×[[圓心角/360]]。',
        ex: '半徑 9 公分，圓心角 80 度：2×π×9×[[80/360]]＝18π×[[2/9]]＝<b>4π 公分</b>。',
        why: '整個圓是 360 度。圓心角占 360 度的幾分之幾，弧就占圓周的幾分之幾。',
        svg: sector(9, 80, 50, { len: [['OA', '9']] }) },
      { t: '扇形面積＝圓面積 πr²×[[圓心角/360]]；扇形周長＝弧長＋兩條半徑。',
        ex: '半徑 9 公分，圓心角 80 度：面積 81π×[[80/360]]＝<b>18π 平方公分</b>，周長 <b>4π＋18 公分</b>。',
        why: '面積用 r²，長度用 2r，不要混在一起。周長是繞一圈，除了彎彎的弧，還有兩條直直的邊。' },
      { t: '弓形面積＝扇形面積−三角形面積。',
        ex: '半徑 6，圓心角 90 度：扇形是 36π×[[1/4]]＝9π，三角形是 6×6÷2＝18，弓形是 <b>9π−18</b>。',
        why: '弓形是弦和弧夾起來的那一塊。扇形剪掉三角形，剩下的就是它。',
        svg: seg(6, 90, 45, { len: [['OA', '6']] }) }
    ],
    learn: [
      { steps: 'A', title: '弓形的面積', k: ['seg'], frames: [
        { t: '半徑 12 公分，圓心角 60 度。塗色的弓形沒有公式，先看它是從哪裡剪下來的。', svg: seg(12, 60, 60, { len: [['OA', '12']] }) },
        { t: '先算整個扇形。60 度占 360 度的 [[1/6]]。', m: '144π×[[1/6]]＝24π', svg: sector(12, 60, 60, { len: [['OA', '12']] }, 0) },
        { t: 'OA＝OB，夾角又是 60 度，所以三角形 OAB 是正三角形。高是 6√{3}。', m: '12×6√{3}÷2＝36√{3}', svg: seg(12, 60, 60, { fill: ['OAB'], len: [['OA', '12'], ['OB', '12']] }) },
        { t: '扇形扣掉三角形。π 和 √{3} 不是同一種，不能合併，寫到這裡就好。', m: '24π−36√{3}（平方公分）', svg: seg(12, 60, 60, {}) }] },
      { steps: 'B', title: '三邊都和圓相切', k: ['circ'], frames: [
        { t: '三角形 ABC 的三邊都和圓相切，AB＝9、BC＝12、CA＝11。想知道 A 到切點有多長。', svg: ring([4, 5, 7], 200, { len: [['AB', '9'], ['BC', '12'], ['CA', '11']] }) },
        { t: '從同一個頂點畫出的兩條切線段一樣長。同樣顏色的兩段，長度相等。', svg: ring([4, 5, 7], 200, { seg: [['xAz', 'r'], ['xBy', 'b'], ['yCz', 'g']] }) },
        { t: '把三邊加起來，每一種顏色都用了 2 次。所以三種顏色各一段，是周長的一半。', m: '(9＋12＋11)÷2＝16' },
        { t: '藍色一段加綠色一段，剛好是 BC＝12。剩下的就是 A 那一段。', m: '16−12＝4' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'pos', d: 1, n: 5, f: function (r, H, i) {
        // 數字都挑成「把直徑當半徑」會答錯
        var R = H.ri(r, 5, 15), dia = i > 0 && i < 4, d = i === 0 || i === 4 ? H.ri(r, Math.floor(R / 2) + 1, R - 1) : i === 2 ? R : H.ri(r, R + 1, 2 * R - 1), c = '圓 O 的' + (dia ? '直徑是 ' + 2 * R : '半徑是 ' + R) + ' 公分，', half = dia ? '半徑是 ' + 2 * R + '÷2＝' + R + ' 公分。' : '', cmp = d + (d < R ? '＜' : d > R ? '＞' : '＝') + R;
        if (i < 2) return H.Q(c + 'OP＝' + d + ' 公分。P 點在圓的哪裡？', half + 'P 到圓心的距離和半徑比：' + cmp + '，所以 P 在<b>' + (i ? '圓外' : '圓內') + '</b>。',
          H.mce(i ? '圓外' : '圓內', [[i ? '圓內' : '圓外', 'circr'], ['圓上', 'read']]), { R: R, d: d, pt: 1 });
        var a = [2, 1, 0][i === 4 ? 0 : i === 2 ? 1 : 2], S = function (n) { return n + ' 個'; };
        return H.Q(c + '圓心到直線 L 的距離是 ' + d + ' 公分。直線 L 和圓有幾個交點？', half + '圓心到直線的距離和半徑比：' + cmp + '，' + ['碰不到圓', '剛好碰到一點，L 是切線', '直線穿過圓'][a] + '，有 <b>' + a + ' 個</b>交點。',
          H.mce(a, [0, 1, 2].filter(function (x) { return x !== a; }).map(function (x) { return [x, x === (i === 4 ? 0 : 2) ? 'circr' : 'read']; }), S), { R: R, d: d });
      } },
      { k: 'arc', d: 1, n: 5, f: function (r, H, i) {
        var R = H.ri(r, 3, 18), t = H.pick(r, ANG), c = R * t / 180, dia = i % 2; if (c % 1 || c === 1 || R * t === 720) return null;   // R×t＝720 時，扇形面積和整圈的周長數字一樣
        return H.Q((dia ? '圓 O 的直徑是 ' + 2 * R + ' 公分' : '扇形 OAB 的半徑是 ' + R + ' 公分') + '，圓心角 ∠AOB＝' + t + ' 度。' + (dia ? '小弧' : '弧') + ' AB 長幾公分？' + PI, (dia ? '半徑是 ' + R + ' 公分。' : '') + LEN + fr(t, 360) + '：2×π×' + R + '×' + fr(t, 360) + '＝<b>' + show(pis(c)) + '</b> 公分。',
          H.ex(pis(c), { suf: '公分', err: [dia ? [pis(2 * c), '2πr 的 r 是半徑，直徑要先除以 2。', 'circr'] : [pis(c, 2), '圓周長是 2πr，少乘了 2。', 'circr'], [pis(R * R * t, 360), '這是扇形的面積，弧長要用圓周長 2πr。', 'arcarea'], [pis(2 * R), '這是整個圓的周長，還要乘 ' + fr(t, 360) + '。', 'arcpart']] }), { R: R, t: t },
          { svg: sector(R, t, spin(r), dia ? { fill: [] } : { len: [['OA', String(R)]] }, dia || undefined) });
      } },
      { k: 'sec', d: 1, n: 5, f: function (r, H, i) {
        var R = H.ri(r, 3, 18), t = H.pick(r, i === 4 ? BIG : ANG), c = R * R * t / 360, dia = i % 2; if (c % 1 || c === 1) return null;
        return H.Q((dia ? '圓 O 的直徑是 ' + 2 * R + ' 公分，塗色的扇形圓心角' : '扇形 OAB 的半徑是 ' + R + ' 公分，圓心角') + '是 ' + t + ' 度。' + (dia ? '這個' : '') + '扇形的面積是幾平方公分？' + PI, (dia ? '半徑是 ' + R + ' 公分。' : '') + SEC + fr(t, 360) + '：' + R * R + 'π×' + fr(t, 360) + '＝<b>' + show(pis(c)) + '</b> 平方公分。',
          H.ex(pis(c), { suf: '平方公分', err: [[pis(R * t, 180), '這是弧長，面積要用 πr²。', 'arcarea'], [pis(R * R), '這是整個圓的面積，還要乘 ' + fr(t, 360) + '。', 'arcpart'], dia ? [pis(4 * c), 'πr² 的 r 是半徑，直徑要先除以 2。', 'circr'] : [pis(2 * R * R), '圓面積是 πr²，不用再乘 2。', 'arcarea']] }), { R: R, t: t },
          { svg: sector(R, t, spin(r), dia ? {} : { len: [['OA', String(R)]] }, dia ? 1 : 0) });
      } },
      { k: 'chd', d: 1, n: 4, f: function (r, H, i) {
        var t = H.pick(r, [TR[i], TR[i + 5]]), sw = r() < 0.5, h = sw ? t[1] : t[0], d = sw ? t[0] : t[1], b = i % 2, rad = i > 1;   // rad：多給半徑，用不到
        return H.Q('圓 O 中，OM 垂直弦 AB 於 M' + (rad ? '，半徑是 ' + t[2] + ' 公分' : '') + '，' + (b ? 'AM＝' + h : 'AB＝' + 2 * h) + ' 公分。' + (b ? 'AB' : 'AM') + ' 是幾公分？', '圓心到弦的垂直線段會平分弦，AM＝BM，' + (b ? 'AB＝' + h + '×2＝<b>' + 2 * h : 'AM＝' + 2 * h + '÷2＝<b>' + h) + '</b> 公分。',
          H.num(b ? 2 * h : h, { suf: '公分', err: (b ? [[h, '這是半條弦，AB 是整條，要乘 2。', 'chordd'], [2 * t[2], '這是直徑，AB 沒有通過圓心，會比直徑短。', 'circr']] : [[2 * h, '這是整條弦，M 把弦分成一樣長的兩段。', 'chordd'], [t[2], 'AM 是半條弦，OA 才是半徑。', 'chordd']]).slice(0, rad ? 2 : 1) }), { R: t[2], d: d, b: b },
          { svg: chord(h, d, t[2], spin(r), { seg: rad ? ['AB', 'OM', 'OA'] : ['AB', 'OM'], len: rad ? [['OA', String(t[2])], ['AM', b ? String(h) : '？']] : [] }) });
      } },
      // ---------- d2 ----------
      { k: 'chdl', d: 2, n: 5, f: function (r, H, i) {
        var t = H.pick(r, [TR[i], TR[i + 4]]), sw = r() < 0.5, h = sw ? t[1] : t[0], d = sw ? t[0] : t[1], R = t[2], W = [['半徑是 ' + R, '弦心距 OM＝' + d, '弦 AB'], ['半徑是 ' + R, '弦 AB＝' + 2 * h, '弦心距 OM'], ['弦 AB＝' + 2 * h, '弦心距 OM＝' + d, '半徑'], ['直徑是 ' + 2 * R, '弦心距 OM＝' + d, '弦 AB'], ['直徑是 ' + 2 * R, '弦 AB＝' + 2 * h, '弦心距 OM']][i], ask = [0, 1, 2, 0, 1][i], ans = [2 * h, d, R][ask], half = i > 2 ? '半徑是 ' + R + '。' : '';
        return H.Q('圓 O 的' + W[0] + ' 公分，' + W[1] + ' 公分。' + is(W[2]) + '幾公分？', half + ['半條弦是 √{' + R + '²−' + d + '²}＝' + h + '，整條弦是 ' + h + '×2＝<b>' + 2 * h + '</b> 公分。', '半條弦是 ' + 2 * h + '÷2＝' + h + '。半徑是斜邊，弦心距＝√{' + R + '²−' + h + '²}＝<b>' + d + '</b> 公分。', '半條弦是 ' + 2 * h + '÷2＝' + h + '。半徑是斜邊：√{' + h + '²＋' + d + '²}＝<b>' + R + '</b> 公分。'][ask],
          H.num(ans, { suf: '公分', err: [[[h, '這是半條弦，整條弦還要乘 2。', 'chordd'], [2 * (R - d), '半徑、弦心距、半條弦要用畢氏定理算，不能直接相減。', 'pythadd']], [[R - h, '要用畢氏定理算，不能直接相減。', 'pythadd'], [h, '這是半條弦，題目問的是弦心距。', 'chordd']], [[h + d, '要用畢氏定理算，不能直接相加。', 'pythadd'], [2 * h, '弦沒有通過圓心，不是直徑，也不是半徑。', 'chordd']]][ask].concat(i > 2 ? [[i === 3 ? 2 * R - d : Math.abs(2 * R - 2 * h), '先把直徑除以 2，再用畢氏定理。', 'circr']] : []) }), { R: ask === 2 ? null : R, d: ask === 1 ? null : d, c: ask === 0 ? null : 2 * h },
          { svg: chord(h, d, R, spin(r), { len: [['OA', ask === 2 ? '？' : i > 2 ? '' : String(R)], ['OM', ask === 1 ? '？' : String(d)]].filter(function (x) { return x[1]; }) }) });
      } },
      { k: 'tan', d: 2, n: 5, f: function (r, H, i) {
        var a = spin(r);
        if (i === 4) {
          var x = H.ri(r, 22, 56), o = r() < 0.5, q = o ? 90 - x : x, ans = 90 - q; if (x === 45) return null;   // x＝∠APO
          return H.Q('PA 是圓 O 的切線，A 是切點。∠' + (o ? 'AOP' : 'APO') + '＝' + q + ' 度，∠' + (o ? 'APO' : 'AOP') + ' 是幾度？', '切線垂直過切點的半徑，∠OAP＝90 度。三角形的內角和是 180 度：180−90−' + q + '＝<b>' + ans + '</b> 度。',
            H.num(ans, { suf: '度', err: [[180 - q, '切點那個角是 90 度，也要扣掉。', 'tanrad'], [q, '兩個銳角不一定一樣大，它們相加是 90 度。', 'tanrad']] }), { q: q, o: o }, { svg: tfig(5, 5 / Math.sin(x * Math.PI / 180), a, { seg: ['OAPO'], ang: [[o ? 'AOP' : 'APO', q + '°'], [o ? 'APO' : 'AOP', '？', 'b']] }) });
        }
        var t = H.pick(r, [TR[i + 2], TR[(i + 6) % 9]]), sw = r() < 0.5, R = sw ? t[1] : t[0], L = sw ? t[0] : t[1], P = t[2]; if (L < R * 0.4) return null;   // P 太靠近圓，圖會擠
        var c = [['半徑是 ' + R, 'OP＝' + P, 'PA', L], ['半徑是 ' + R, 'PA＝' + L, 'OP', P], [null, 'OP＝' + P + ' 公分，PA＝' + L, '圓 O 的半徑', R], ['直徑是 ' + 2 * R, 'OP＝' + P, 'PA', L]][i];
        var err = i === 1 ? [[R + L, 'OP 是斜邊，要用畢氏定理算，不能直接相加。', 'pythadd'], [L, '斜邊一定比兩股長，OP 會比 PA 長。', 'tanlen']] : [[P - (i === 2 ? L : R), '要用畢氏定理算，不能直接相減。', 'pythadd'], [i === 2 ? L : R, 'OA 和 PA 是兩股，不一定一樣長。', 'tanlen']]; if (i === 3) err[1] = [Math.abs(P - 2 * R) || P, '先把直徑除以 2，再用畢氏定理。', 'circr'];
        return H.Q('PA 是圓 O 的切線，A 是切點。' + (c[0] ? '圓 O 的' + c[0] + ' 公分，' : '') + c[1] + ' 公分。' + is(c[2]) + '幾公分？', (i === 3 ? '半徑是 ' + R + '。' : '') + '切線垂直半徑，直角在 A，OP 是斜邊。' + c[2] + '＝√{' + (i === 1 ? R + '²＋' + L : P + '²−' + (i === 2 ? L : R)) + '²}＝<b>' + c[3] + '</b> 公分。',
          H.num(c[3], { suf: '公分', err: err }), { R: i === 2 ? null : R, P: i === 1 ? null : P, L: i === 0 || i === 3 ? null : L },
          { svg: tfig(R, P, a, { seg: ['OAPO'], right: ['OAP'], len: [['OA', i === 2 ? '？' : i === 3 ? '' : String(R)], ['OP', i === 1 ? '？' : String(P)], ['PA', i === 0 || i === 3 ? '？' : String(L)]].filter(function (x) { return x[1]; }) }) });
      } },
      { k: 'eqt', d: 2, n: 4, f: function (r, H, i) {
        var a = spin(r), S = 'PA、PB 是圓 O 的兩條切線，A、B 是切點。', p = 2 * H.ri(r, 18, 52), op = 5 / Math.sin(p / 2 * Math.PI / 180);
        if (i === 0) {
          var x = H.ri(r, 3, 9), m = H.ri(r, 3, 6), n = H.ri(r, 1, m - 1), b = H.ri(r, 1, 9), c = m * x - b - n * x, L = m * x - b, T = function (k) { return (k === 1 ? '' : k) + 'x'; }; if (c < 1 || L < 6 || L > 40 || c === b) return null;
          return H.Q(S + 'PA＝(' + T(m) + '−' + b + ') 公分，PB＝(' + T(n) + '＋' + c + ') 公分。x 是多少？', '從圓外同一點畫的兩條切線段一樣長：' + T(m) + '−' + b + '＝' + T(n) + '＋' + c + '，' + (m - n === 1 ? '' : T(m - n) + '＝' + (b + c) + '，') + 'x＝<b>' + x + '</b>。',
            H.num(x, { neg: true, err: [[L, '這是 PA 的長度，題目問的是 x。', 'read'], [H.R(c - b, m - n), '移項要變號：' + b + ' 移到右邊是加。', 'calc'], [H.R(b + c, m + n), 'x 移到左邊要用減的。', 'calc']] }), { m: m, b: b, n: n, c: c }, { svg: tfig(5, 5 * H.ri(r, 17, 24) / 10, a, { seg: ['OAP', 'OBP'], right: ['OAP', 'OBP'] }) });
        }
        if (i < 3 && (p === 60 || p === 90 || p === 50)) return null;
        if (i === 1) return H.Q(S + '∠APB＝' + p + ' 度，∠PAB 是幾度？', 'PA＝PB，三角形 PAB 是等腰三角形，兩個底角一樣大：(180−' + p + ')÷2＝<b>' + (180 - p) / 2 + '</b> 度。',
          H.num((180 - p) / 2, { suf: '度', err: [[180 - p, '這是兩個底角的和，還要除以 2。', 'calc'], [p, 'PA＝PB，一樣大的是 ∠PAB 和 ∠PBA。', 'tanlen'], [90, '90 度的是 ∠PAO，不是 ∠PAB。', 'tanrad']] }), { p: p, i: 1 }, { svg: tfig(5, op, a, { seg: ['PABP'], ang: [['APB', p + '°'], ['PAB', '？', 'b']] }) });
        if (i === 2) return H.Q(S + '∠APB＝' + p + ' 度，∠AOB 是幾度？', '切線垂直半徑，∠A、∠B 都是 90 度。四邊形 OAPB 的內角和是 360 度：360−90−90−' + p + '＝<b>' + (180 - p) + '</b> 度。',
          H.num(180 - p, { suf: '度', err: [[p, '∠APB 和 ∠AOB 相加是 180 度，不是相等。', 'tanrad'], [2 * p, '這兩個角不是 2 倍的關係，用四邊形的內角和算。', 'tanrad'], [360 - p, 'A、B 兩個直角也要扣掉。', 'tanrad']] }), { p: p, i: 2 }, { svg: tfig(5, op, a, { seg: ['OAPBO'], ang: [['APB', p + '°'], ['AOB', '？', 'b']] }) });
        var t = H.pick(r, TR.slice(0, 7)), R = t[0], Lp = t[1], P = t[2];
        return H.Q(S + '圓 O 的半徑是 ' + R + ' 公分，OP＝' + P + ' 公分。四邊形 OAPB 的周長是幾公分？', 'PA＝√{' + P + '²−' + R + '²}＝' + Lp + '，PB 一樣長。周長＝(' + R + '＋' + Lp + ')×2＝<b>' + 2 * (R + Lp) + '</b> 公分。',
          H.num(2 * (R + Lp), { suf: '公分', err: [[2 * (R + P), 'OP 是裡面的對角線，不是四邊形的邊。', 'tanlen'], [R + Lp, '這只有兩邊，OB 和 PB 也要加。', 'tanlen'], [2 * Lp, '還有兩條半徑 OA、OB 要加。', 'read']] }), { R: R, P: P, i: 3 }, { svg: tfig(R, P, a, { seg: ['OAPBO', 'OP-'], len: [['OA', String(R)], ['OP', String(P)]] }) });
      } },
      { k: 'per', d: 2, n: 3, f: function (r, H, i) {
        var R = H.ri(r, 3, 15), t = i === 2 ? 180 : H.pick(r, ANG), c = R * t / 180, arc; if (c % 1 || c === 1) return null; arc = pis(c);
        return H.Q(i === 2 ? '半圓形紙片的直徑是 ' + 2 * R + ' 公分。它的周長是幾公分？' + PI : '扇形 OAB 的半徑是 ' + R + ' 公分，圓心角是 ' + t + ' 度。它的周長是幾公分？' + PI, (i === 2 ? '半徑是 ' + R + ' 公分，彎的部分是半個圓周：' + show(arc) + '。直的部分是直徑 ' + 2 * R + '。' : '弧長是 2×π×' + R + '×' + fr(t, 360) + '＝' + show(arc) + '，兩條半徑是 ' + R + '×2＝' + 2 * R + '。') + '周長是 <b>' + show(simp(arc + '+' + 2 * R)) + '</b> 公分。',
          H.ex(simp(arc + '+' + 2 * R), { suf: '公分', keys: 'π＋', err: [[arc, '這只有彎的部分，直的邊也要加。', 'arcpart'], i === 2 ? [simp(pis(2 * c) + '+' + 2 * R), '這是整個圓的周長，彎的部分只有一半。', 'arcpart'] : [simp(arc + '+' + R), '扇形有兩條半徑，只加了一條。', 'read'], [simp(pis(R * R * t, 360) + '+' + 2 * R), '彎的部分要用 2πr 算弧長，不是用面積。', 'arcarea']] }), { R: R, t: t },
          { svg: sector(R, t, spin(r), i === 2 ? { len: [['AB', String(2 * R)]], ang: [] } : { len: [['OA', String(R)]] }) });
      } },
      { k: 'cen', d: 2, n: 2, f: function (r, H, i) {
        if (i === 0) {
          var L = H.shuffle([H.ri(r, 4, 7) * 2, H.ri(r, 8, 11) * 2, H.ri(r, 12, 15) * 2], r), N = ['AB', 'CD', 'EF'], b = L.indexOf(Math.max.apply(0, L)), s = L.indexOf(Math.min.apply(0, L));
          return H.Q('同一個圓裡有三條弦：AB＝' + L[0] + ' 公分，CD＝' + L[1] + ' 公分，EF＝' + L[2] + ' 公分。哪一條離圓心最近？', '半徑一樣，半條弦越長，弦心距就越短。最長的是 ' + N[b] + '，所以 <b>' + N[b] + '</b> 離圓心最近。',
            H.mce(N[b], [[N[s], 'chordd'], [N[3 - b - s], 'chordd'], ['一樣近', 'chordd']]), { L: L });
        }
        var R = 10, d = H.shuffle([H.ri(r, 3, 5), H.ri(r, 7, 8)], r), a = spin(r), P = { O: O }, w = [a, a + H.pick(r, [165, 180, 195])]; ['MAB', 'NCD'].forEach(function (n, j) { var h = Math.sqrt(R * R - d[j] * d[j]), u = G.on(O, h, w[j] + 90), M = G.on(O, d[j], w[j]); P[n[0]] = M; P[n[1]] = [M[0] + u[0], M[1] + u[1]]; P[n[2]] = [M[0] - u[0], M[1] - u[1]]; });
        var c = d[0] < d[1] ? 'AB' : 'CD', e = c === 'AB' ? 'CD' : 'AB';
        return H.Q('圓 O 中，OM 垂直弦 AB 於 M，ON 垂直弦 CD 於 N，OM＝' + d[0] + ' 公分，ON＝' + d[1] + ' 公分。哪一條弦比較長？', '半徑一樣，弦心距越短，弦離圓心越近，就越長。' + Math.min(d[0], d[1]) + '＜' + Math.max(d[0], d[1]) + '，所以 <b>' + c + ' 比較長</b>。',
          H.mce(c + ' 比較長', [[e + ' 比較長', 'chordd'], ['兩條弦一樣長', 'chordd'], ['要知道半徑才行', 'read']]), { d: d }, { svg: H.fig({ pt: P, circ: [['O', R]], seg: ['AB', 'CD', 'OM', 'ON'], right: ['OMA', 'ONC'], dot: 'O', len: [['OM', String(d[0])], ['ON', String(d[1])]], label: '圓 O 和兩條弦' }) });
      } },
      // ---------- d3 ----------
      { k: 'seg', d: 3, n: 4, f: function (r, H, i) {
        var R = 2 * H.ri(r, 2, 9), a = i === 2 ? H.pick(r, [30, 210]) : spin(r), q = R * R / 4, U = '平方公分'; if (i === 1 && R === 12) return null;   // 12、60 度是學頁的例子；120 度的三角形很矮，開口朝正上或正下，「120°」才放得進三角形裡
        if (i === 3) {
          var P = { A: O, B: G.on(O, R, a), C: G.on(O, R * Math.SQRT2, a + 45), D: G.on(O, R, a + 90) }, s = arcPts(P, O, R, a, a + 90, 0);
          return H.Q('正方形 ABCD 的邊長是 ' + R + ' 公分。以 A 為圓心、AB 為半徑，在正方形裡面畫弧 BD。弧外面、靠近 C 的塗色部分，面積是幾' + U + '？' + PI, '塗色部分是正方形扣掉四分之一圓：' + R + '×' + R + '−' + R * R + 'π×[[1/4]]＝<b>' + show(R * R + '−' + q + 'π') + '</b> ' + U + '。',
            H.ex(R * R + '−' + q + 'π', { suf: U, keys: 'π−', err: [[q + 'π', '這是扇形的面積，塗色的是剩下的部分。', 'read'], [simp(R * R + '−' + pis(R, 2)), '扇形面積要用 πr²，這裡減到弧長了。', 'arcarea'], [simp(R * R + '−' + R * R + 'π'), '正方形裡面只有四分之一個圓。', 'arcpart']] }), { R: R, sq: 1 },
            { svg: H.fig({ pt: P, seg: ['ABCDA'], fill: [s + 'C'], arc: [['A', 'B', 'D', 'r']], len: [['AB', String(R)]], label: '正方形和四分之一圓' }) });
        }
        var t = [90, 60, 120][i], S = R * R * t / 360, tri = i ? q + '√3' : R * R / 2; if (S % 1) return null;
        var why = ['三角形 OAB 的兩股都是半徑：' + R + '×' + R + '÷2＝' + R * R / 2, '三角形 OAB 是正三角形，高 ' + show(R / 2 + '√3') + '，面積 ' + R + '×' + show(R / 2 + '√3') + '÷2＝' + show(q + '√3'), '從 O 作 AB 的垂線，切成兩個 30、60、90 度的三角形：高 ' + R / 2 + '，AB＝' + show(R + '√3') + '，三角形面積 ' + show(q + '√3')][i];
        return H.Q('圓 O 的半徑是 ' + R + ' 公分，圓心角 ∠AOB＝' + t + ' 度。弦 AB 和小弧 AB 圍成的塗色部分，面積是幾' + U + '？' + PI, '扇形扣掉三角形。扇形是 ' + R * R + 'π×' + fr(t, 360) + '＝' + show(pis(S)) + '。' + why + '。答案是 <b>' + show(pis(S) + '−' + tri) + '</b> ' + U + '。',
          H.ex(simp(pis(S) + '−' + tri), { suf: U, keys: (i ? '√' : '') + 'π−', err: [[pis(S), '這是整個扇形，還要扣掉三角形 OAB。', 'read'], [simp(pis(S) + '−' + (i ? 2 * q + '√3' : R * R)), '三角形的面積要除以 2。', 'areahf'], i ? [simp(pis(S) + '−' + R * R / 2), '∠AOB 不是直角，三角形的面積不能用兩條半徑相乘除以 2。', 'read'] : [simp(pis(R, 2) + '−' + tri), '扇形面積要用 πr²，這裡用到弧長了。', 'arcarea']] }), { R: R, t: t },
          { svg: seg(R, t, a, { len: [['OA', String(R)]] }) });
      } },
      { k: 'circ', d: 3, n: 3, f: function (r, H, i) {
        var t = [0, 0, 0, 0].map(function () { return H.ri(r, 3, 12); }), a = H.ri(r, 0, 359); if (i < 2) t.pop(); if (t.some(function (x, j) { return t.indexOf(x) !== j; })) return null;
        if (Math.max.apply(0, t) > 3 * Math.min.apply(0, t)) return null;   // 太扁的不好看
        var A = t[0] + t[1], B = t[1] + t[2], C = i < 2 ? t[2] + t[0] : t[2] + t[3];
        if (i === 0 && Math.abs(t[0] - t[1]) < 5) return null;   // 邊長的字和 D 才不會貼在一起
        if (i === 0) return H.Q('三角形 ABC 的三邊都和圓相切，D 是 AB 邊上的切點。AB＝' + A + ' 公分，BC＝' + B + ' 公分，CA＝' + C + ' 公分。AD 是幾公分？', '同一個頂點的兩條切線段一樣長，三邊加起來，每種切線段都用了 2 次。周長的一半是 (' + A + '＋' + B + '＋' + C + ')÷2＝' + (A + B + C) / 2 + '，扣掉 BC：' + (A + B + C) / 2 + '−' + B + '＝<b>' + t[0] + '</b> 公分。',
          H.num(t[0], { suf: '公分', err: [[H.R(A, 2), '切點不一定在邊的正中間。', 'tanlen'], [t[1], '這是 BD，要扣掉的是 A 對面的邊 BC。', 'tanlen'], [2 * t[0], 'AB＋CA−BC 裡面有兩段 AD，還要除以 2。', 'tanlen']] }), { s: [A, B, C] }, { svg: ring(t, a, { nm: 'D', len: [['AB', String(A)], ['BC', String(B)], ['CA', String(C)]] }) });
        if (i === 1) { var w = 2 * (A + t[2]); return H.Q('三角形 ABC 的三邊 AB、BC、CA 分別和圓相切於 D、E、F。AD＝' + t[0] + ' 公分，BE＝' + t[1] + ' 公分，三角形 ABC 的周長是 ' + w + ' 公分。CF 是幾公分？', 'AF＝AD，BD＝BE，CE＝CF，每種切線段都有 2 段。' + w + '÷2＝' + w / 2 + '，' + w / 2 + '−' + t[0] + '−' + t[1] + '＝<b>' + t[2] + '</b> 公分。',
          H.num(t[2], { suf: '公分', err: [[2 * t[2], '這是 CE＋CF，還要除以 2。', 'tanlen'], [w - t[0] - t[1], 'AF、BD、CE 也在周長裡，每種切線段都有 2 段。', 'tanlen'], [B, '這是整條 BC，題目只問 CF。', 'read']] }), { a: t[0], b: t[1], w: w }, { svg: ring(t, a, { nm: 'DEF' }) }); }
        var D = t[3] + t[0]; if (A === B || B === C || C === D || A === C || B === D || A === D) return null;
        return H.Q('四邊形 ABCD 的四邊都和圓相切。AB＝' + A + ' 公分，BC＝' + B + ' 公分，CD＝' + C + ' 公分。AD 是幾公分？', '同一個頂點的兩條切線段一樣長，所以 AB＋CD 和 BC＋AD 都是四種切線段各一段，一樣長。' + A + '＋' + C + '−' + B + '＝<b>' + D + '</b> 公分。',
          H.num(D, { suf: '公分', err: [[B, '四邊形不一定是平行四邊形，對邊不一定相等。', 'tanlen'], [A + B - C, '相等的是「對邊的和」，不是相鄰兩邊的和。', 'tanlen'], [H.R(A + B + C, 3), '不能用平均的，要用切線段一樣長來想。', 'tanlen']] }), { q: [A, B, C] }, { svg: ring(t, a, { len: [['AB', String(A)], ['BC', String(B)], ['CD', String(C)], ['DA', '？']] }) });
      } },
      { k: 'rev', d: 3, n: 2, f: function (r, H, i) {
        var R = H.ri(r, 4, 18), t = H.pick(r, ANG), c = i ? R * R * t / 360 : R * t / 180; if (c % 1 || c === 1 || t === 90) return null;   // 90 度看圖就知道
        return H.Q('扇形的半徑是 ' + R + ' 公分，' + (i ? '面積是 ' + show(pis(c)) + ' 平方公分' : '弧長是 ' + show(pis(c)) + ' 公分') + '。圓心角是幾度？', (i ? '整個圓的面積是 ' + R * R + 'π，扇形占 ' + fr(c, R * R) : '整個圓的周長是 ' + 2 * R + 'π，弧占 ' + fr(c, 2 * R)) + '，圓心角也占 360 度的這麼多：360×' + fr(c, i ? R * R : 2 * R) + '＝<b>' + t + '</b> 度。',
          H.num(t, { suf: '度', err: i ? [[H.R(180 * c, R), '面積要跟圓面積 πr² 比，不是跟圓周長比。', 'arcarea'], [H.R(180 * c, R * R), '整個圓是 360 度，不是 180 度。', 'arcpart']] : [[2 * t, '圓周長是 2πr，少乘了 2。', 'circr'], [H.R(360 * c, R * R), '弧長要跟圓周長 2πr 比，不是跟圓面積比。', 'arcarea']] }), { R: R, c: c, i: i },
          { svg: sector(R, t, spin(r), { ang: [['AOB', '？', 'b']], len: [['OA', String(R)]] }) });
      } },
      { k: 'tf', d: 3, n: 1, f: function (r, H) {
        var T = H.pick(r, [['perp', '切線和過切點的半徑一定垂直', '切點是切線上離圓心最近的一點，最短的線段就是垂直的那一段'], ['dia', '圓裡面最長的弦就是它的直徑', '弦心距越短，弦越長；弦心距是 0 時，弦通過圓心，就是直徑']]), F = H.shuffle([['far', '離圓心越遠的弦，長度就越長'], ['anyp', '和半徑垂直的直線都是圓的切線'], ['same', '不同的圓，圓心角一樣弧就一樣長'], ['two', '直線和圓最多可以有 3 個交點']], r).slice(0, 3), S = {}; F.concat([T]).forEach(function (x) { S[x[0]] = x[1]; });
        return H.Q('關於圓，下面哪一句一定是對的？', T[2] + '。答案是「<b>' + T[1] + '</b>」。', H.mce(T[0], F.map(function (x) { return [x[0], { same: 'arcpart', anyp: 'tanrad', far: 'chordd', two: 'read' }[x[0]]]; }), function (k) { return S[k]; }), {});
      } },
      // ---------- 應用題 ----------
      { k: 'wWheel', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var D = H.pick(r, [50, 56, 60, 64, 66, 70]), R = D / 2, n = H.ri(r, 3, 9), t = H.pick(r, [60, 72, 90, 108, 120, 144, 150]), c = i ? D * n : R * t / 180; if (c % 1) return null;
        return H.Q('腳踏車的車輪直徑是 ' + D + ' 公分。車輪在地上滾，沒有打滑，轉了 ' + (i ? n + ' 圈' : t + ' 度') + '。腳踏車前進了幾公分？' + PI, '輪子滾過的弧有多長，車子就前進多長。圓周長是 ' + D + 'π 公分，' + (i ? D + 'π×' + n : D + 'π×' + fr(t, 360)) + '＝<b>' + show(pis(c)) + '</b> 公分。',
          H.ex(pis(c), { suf: '公分', err: i ? [[pis(2 * c), D + ' 公分是直徑，圓周長是直徑乘 π，不用再乘 2。', 'circr'], [pis(R * R * n), '前進的是長度，要用圓周長，不是面積。', 'arcarea']] : [[pis(2 * c), D + ' 公分是直徑，圓周長是直徑乘 π，不用再乘 2。', 'circr'], [pis(D), '這是轉一整圈的長度，只轉了 ' + t + ' 度。', 'arcpart'], [pis(R * R * t, 360), '前進的是長度，要用圓周長，不是面積。', 'arcarea']] }), { D: D, t: i ? 360 * n : t },
          { setupOpts: i ? [D + 'π×' + n, [2 * D + 'π×' + n, 'circr'], [R + 'π×' + n, 'circr']] : [D + 'π×' + fr(t, 360), [2 * D + 'π×' + fr(t, 360), 'circr'], [R + 'π×' + fr(t, 360), 'circr']] });
      } },
      { k: 'wPizza', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var D = H.pick(r, [20, 24, 30, 32, 36, 40]), R = D / 2, n = H.pick(r, [5, 6, 8, 9, 10]), c = R * R / n, a = spin(r), P = { o: O }, sg = [], j, k; if (c % 1) return null;
        for (j = 0; j < n; j++) { k = String.fromCharCode(97 + j); if (k >= 'o') return null; P[k] = G.on(O, R, a + 360 / n * j); sg.push('o' + k); }
        var s = arcPts(P, O, R, a, a + 360 / n, 0), w = ['披薩', '派'][i];
        return H.Q('一個圓形的' + w + '直徑是 ' + D + ' 公分，從圓心平均切成 ' + n + ' 片。一片的面積是幾平方公分？' + PI, '半徑是 ' + D + '÷2＝' + R + ' 公分，整個' + w + '的面積是 ' + R * R + 'π。平均切成 ' + n + ' 片，一片是 ' + R * R + 'π÷' + n + '＝<b>' + show(pis(c)) + '</b> 平方公分。',
          H.ex(pis(c), { suf: '平方公分', err: [[pis(4 * c), D + ' 公分是直徑，要先除以 2。', 'circr'], [pis(D, n), '這是一片外圍的弧長，面積要用 πr²。', 'arcarea'], [pis(R * R), '這是整個' + w + '，還要除以 ' + n + '。', 'arcpart']] }), { D: D, n: n },
          { setupOpts: [R + '²π÷' + n, [D + '²π÷' + n, 'circr'], [D + 'π÷' + n, 'arcarea']], svg: H.fig({ pt: P, circ: [['o', R]], seg: sg, fill: ['o' + s], label: '切成 ' + n + ' 片的圓' }) });
      } },
      { k: 'wWiper', d: 2, n: 2, src: 'tpl', f: function (r, H, i) {
        var m = H.pick(r, [[60, 40], [50, 30], [48, 36], [54, 36], [60, 45], [45, 30]]), L = m[0], e = L - m[1], t = H.pick(r, [90, 100, 108, 120, 135, 144]), a = 90 - t / 2, c = (L * L - e * e) * t / 360, P = { O: O, a: G.on(O, L, a), b: G.on(O, L, a + t), c: G.on(O, e, a), d: G.on(O, e, a + t) }; if (c % 1) return null;
        var s = arcPts(P, O, L, a, a + t, 0) + arcPts(P, O, e, a + t, a, 60);
        return H.Q('公車的雨刷從轉軸 O 到最外面長 ' + L + ' 公分，外側 ' + m[1] + ' 公分裝了橡皮。雨刷轉 ' + t + ' 度，橡皮刷過的面積是幾平方公分？' + PI, '大扇形扣掉中間沒有刷到的小扇形。小扇形的半徑是 ' + L + '−' + m[1] + '＝' + e + '。(' + L * L + 'π−' + e * e + 'π)×' + fr(t, 360) + '＝<b>' + show(pis(c)) + '</b> 平方公分。',
          H.ex(pis(c), { suf: '平方公分', err: [[pis(L * L * t, 360), '靠近轉軸的那一塊沒有刷到，要扣掉。', 'read'], [pis(m[1] * m[1] * t, 360), '刷過的是一圈彎彎的帶子，不是半徑 ' + m[1] + ' 的扇形。', 'read'], [pis(L * L - e * e), '雨刷沒有轉一整圈，還要乘 ' + fr(t, 360) + '。', 'arcpart']] }), { L: L, e: e, t: t },
          { setupOpts: ['(' + L + '²−' + e + '²)π×' + fr(t, 360), [m[1] + '²π×' + fr(t, 360), 'read'], [L + '²π×' + fr(t, 360), 'read']], svg: H.fig({ pt: P, seg: ['Oa', 'Ob'], arc: [['O', 'a', 'b', 'k'], ['O', 'c', 'd', 'k']], fill: [s], dot: 'O', ang: [['aOb', t + '°']], len: [['ca', String(m[1])]], label: '雨刷刷過的範圍' }) });
      } },
      { k: 'wPipe', d: 3, n: 2, src: 'tpl', f: function (r, H, i) {
        var t = H.pick(r, TR.filter(function (x, j) { return j % 2 === i; })), sw = r() < 0.5, h = sw ? t[1] : t[0], d = sw ? t[0] : t[1], R = t[2], y = i ? d : -d, b = Math.atan2(y, h) * 180 / Math.PI, P = { O: O, A: [-h, y], B: [h, y] }, s = arcPts(P, O, R, -180 - b, b, 0), ans = i ? R + d : R - d; if (R > 30 || Math.min(ans, 2 * R - ans) < R / 4 || R + d === 2 * h) return null;   // 水管不要太大，水面不要貼著管壁；3：4：5 的水深會跟水面寬一樣，照抄也對
        return H.Q('圓形水管的內側直徑是 ' + 2 * R + ' 公分。水管平放時，水面寬 AB＝' + 2 * h + ' 公分，水面' + (i ? '高過' : '低於') + '圓心。水最深的地方有幾公分？', '水面是一條弦，半條是 ' + h + '，半徑是 ' + R + '，弦心距＝√{' + R + '²−' + h + '²}＝' + d + '。水面' + (i ? '在圓心上面，水深是半徑加弦心距：' + R + '＋' : '在圓心下面，水深是半徑減弦心距：' + R + '−') + d + '＝<b>' + ans + '</b> 公分。',
          H.num(ans, { suf: '公分', err: [[d, '這是圓心到水面的距離，不是水深。', 'chordd'], [i ? R - d : R + d, '看圖，水面' + (i ? '在圓心上面，要用加的。' : '在圓心下面，要用減的。'), 'read'], [R, '半徑是圓心到水管底部的距離，水面不在圓心的高度。', 'read']] }), { R: R, c: 2 * h, up: i },
          { svg: H.fig({ pt: P, circ: [['O', R]], fill: [s], seg: [['AB', 'b']], dot: 'O', len: [['AB', String(2 * h)]], label: '水管的切面和水面' }) });
      } }
    ],
    lit: [{ id: 'g9a5-L1',
      ctx: { cap: '操場跑道', text: '學校的操場中間是長方形，左右兩邊各接一個半圓。第 1 道的內側線，兩條直道各長 80 公尺，兩個彎道都是半徑 30 公尺的半圓。', svg: track(80, 30), src: '數字是假設的' },
      qs: [
        { q: '沿著第 1 道的內側線跑，一個彎道長幾公尺？（用 π 表示）', d: 1, t: 'ex', a: ['30π'], suf: '公尺', err: [['60π', '這是整個圓的周長，一個彎道只有半個圓。', 'arcpart'], ['450π', '這是半圓的面積，跑的距離要用圓周長。', 'arcarea'], ['15π', '30 公尺是半徑，圓周長是 2πr，少乘了 2。', 'circr']], why: '一個彎道是半個圓，圓周長是 2×π×30＝60π，一半是 <b>30π</b> 公尺。', v: { r: 30 } },
        { q: '沿著第 1 道的內側線跑一圈，全長幾公尺？（用 π 表示）', d: 2, t: 'ex', a: ['60π＋160'], suf: '公尺', keys: 'π＋', err: [['30π＋160', '一圈有兩個彎道，只算了一個。', 'read'], ['60π＋80', '一圈有兩條直道，只算了一條。', 'read'], ['900π＋160', '彎道的長度要用圓周長 2πr，不是面積。', 'arcarea']], why: '兩個彎道合起來是一個整圓：2×π×30＝60π。兩條直道是 80×2＝160。一圈是 <b>60π＋160</b> 公尺。', v: { r: 30, s: 80 } },
        { q: '第 2 道的線在第 1 道外面 1 公尺，直道一樣長，彎道的圓心也一樣。沿著第 2 道的線跑一圈，比第 1 道多幾公尺？（用 π 表示）', d: 3, t: 'ex', a: ['2π'], suf: '公尺', err: [['1', '半徑多 1 公尺，圓周長會多 2π×1，不是多 1。', 'circr'], ['2', '多出來的都在彎道上，要用圓周長算，會有 π。', 'read'], ['π', '這只有一個彎道多的，一圈有兩個彎道。', 'read'], ['61π', '這是兩個圓的面積差，題目問的是長度。', 'arcarea']], why: '直道一樣長，差別只在彎道。第 2 道的彎道半徑是 31 公尺，兩個彎道合起來是 62π。62π−60π＝<b>2π</b> 公尺。所以比賽時，外道的起跑點要往前移。', v: { r: 30, s: 80, w: 1 } }
      ] }]
  });

  // 弓形：弦 AB 和弧 AB 中間塗色
  function seg(R, t, a, o) { var P = { O: O, A: G.on(O, R, a), B: G.on(O, R, a + t) }, s = arcPts(P, O, R, a, a + t, 0); return H.fig(mk({ pt: P, circ: [['O', R]], seg: ['OABO'], fill: [s], dot: 'O', ang: [['AOB', t + '°']], label: '圓 O 裡的弓形' }, o)); }
  // 三角形或四邊形，每一邊都和圓相切；nm 要標名字的切點（照 AB、BC、CA 的順序）
  function ring(t, a, o) {
    var x = around(t, a), n = 'ABCD'.slice(0, t.length), q = mk({ pt: x.P, circ: [['o', x.R]], seg: [n + 'A'], dot: 'xyzw'.slice(0, t.length), label: (t.length === 3 ? '三角形' : '四邊形') + ' ' + n + ' 和裡面的圓' }, o);
    if (o.nm) { o.nm.split('').forEach(function (c, i) { x.P[c] = x.P['xyzw'[i]]; }); delete q.nm; }
    return H.fig(q);
  }
  // 操場：s 直道長、R 彎道半徑
  function track(s, R) {
    var P = { l: O, r: [s, 0], a: [0, R], b: [s, R], c: [s, -R], d: [0, -R] }, f = arcPts(P, O, R, 90, 270, 0) + arcPts(P, P.r, R, -90, 90, 60);
    return H.fig({ pt: P, fill: [f], seg: ['ab', 'cd', 'ad-', 'bc-', 'rb-'], arc: [['l', 'a', 'd', 'k'], ['r', 'c', 'b', 'k']], dot: 'lr', len: [['dc', String(s)], ['rb', String(R)]], label: '操場：長方形和兩個半圓' });
  }
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
