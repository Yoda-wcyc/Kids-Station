/* 國三 九上 3-2 三角形的外心、內心與重心（2026-12-23；格式 作者規格.md，範圍 規劃.md）
   考：三個心怎麼來、外心到頂點一樣遠、內心到邊一樣遠、重心 2：1 和面積六等分、直角三角形的外接圓和內切圓。不考：垂心、三心的坐標公式。
   正三角形三心重合，只出現在 eq（問的是大圓還是小圓的半徑，弄混就會錯）；頂角 60 度時外心角＝內心角＝120 度，一律避開。圖都照數字畫。 */
(function (MG) {
  'use strict';
  var H = MG.H, G = H.G, RAD = Math.PI / 180, sin = function (d) { return Math.sin(d * RAD); }, cot = function (d) { return 1 / Math.tan(d * RAD); };
  var sd = function (a, b) { return a < b ? a + b : b + a; };                  // 邊的名字：照字母排
  var an = function (a, v, b) { return a < b ? a + v + b : b + v + a; };       // 角的名字：v 是頂點
  var deg = function (a, err) { return H.num(a, { suf: '度', err: err }); }, cm = function (a, err) { return H.num(a, { suf: '公分', err: err }); }, sq = function (a, err) { return H.num(a, { suf: '平方公分', err: err }); };
  var LT = function (r) { return H.shuffle(['A', 'B', 'C'], r); };             // 三個頂點的字打亂，圖才不會每題都一樣
  // 三個角 [X, Y, Z]（度）放在圓心 [0,0]、半徑 R 的外接圓上，X 在 st 度
  function onC(L, a, R, st) { var p = {}; p[L[0]] = G.on([0, 0], R, st); p[L[1]] = G.on([0, 0], R, st + 2 * a[2]); p[L[2]] = G.on([0, 0], R, st + 2 * a[2] + 2 * a[0]); return p; }
  function inc(p) { var a = G.dist(p.B, p.C), b = G.dist(p.C, p.A), c = G.dist(p.A, p.B), s = a + b + c; return [0, 1].map(function (i) { return (a * p.A[i] + b * p.B[i] + c * p.C[i]) / s; }); }
  function grav(p) { return [0, 1].map(function (i) { return (p.A[i] + p.B[i] + p.C[i]) / 3; }); }
  var mid = function (a, b) { return G.at(a, b, 0.5); };
  function spin(p, d) { var q = {}; Object.keys(p).forEach(function (k) { q[k] = G.turn(p[k], [0, 0], d); }); return q; }
  // 頂角 A 固定，配另外兩個角；不要等腰、不要太尖
  function rest(r, A, lo, hi) { var B = H.ri(r, lo, hi), C = 180 - A - B; return C < lo || C > hi || Math.abs(B - C) < 6 || Math.abs(A - B) < 4 || Math.abs(A - C) < 4 ? null : [A, B, C]; }
  var near60 = function (a) { return Math.abs(a - 60) < 4 || [50, 52, 65].indexOf(a) >= 0; };      // 後面三個是動畫、重點卡、學頁用過的
  function add(p, o) { var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return q; }
  // 內心的圖：垂足 D 在 YZ、E 在 ZX、F 在 XY
  function inPt(p, L) { var I = inc(p); return add(p, { I: I, D: G.foot(I, p[L[1]], p[L[2]]), E: G.foot(I, p[L[2]], p[L[0]]), F: G.foot(I, p[L[0]], p[L[1]]) }); }
  // 直角三角形：直角在 C，AC＝a、BC＝b
  function rtp(a, b, d) { return spin({ C: [0, 0], A: [a, 0], B: [0, b] }, d); }
  // 條件多的題型，抽到能用的數字為止（最多 60 次）
  var again = function (f) { return function (r, H, i) { for (var n = 0, q; n < 60; n++) if ((q = f(r, H, i))) return q; return null; }; };
  var CEN = ['外心', '內心', '重心'], LINE = { 外心: '三個邊的中垂線', 內心: '三個角的平分線', 重心: '三個邊上的中線' };
  // 三條線的圖：k＝外心／內心／重心，記號看得出是哪一種線
  function linesFig(p, k) {
    var d = mid(p.B, p.C), e = mid(p.C, p.A), f = mid(p.A, p.B), P = k === '外心' ? [0, 0] : k === '內心' ? inc(p) : grav(p), q = add(p, { P: P, d: d, e: e, f: f }), tk = [['Bd', 1], ['dC', 1], ['Ce', 2], ['eA', 2], ['Af', 3], ['fB', 3]];
    if (k === '外心') return H.fig({ pt: q, seg: ['ABCA', ['Pd-', 'b'], ['Pe-', 'b'], ['Pf-', 'b']], right: ['PdC', 'PeA', 'PfB'], tick: tk, dot: 'P', label: '三角形和三條線' });
    if (k === '內心') return H.fig({ pt: q, seg: ['ABCA', ['AP-', 'b'], ['BP-', 'b'], ['CP-', 'b']], ang: [['BAP', '●'], ['PAC', '●'], ['CBP', '▲', 'b'], ['PBA', '▲', 'b'], ['ACP', '■', 'g'], ['PCB', '■', 'g']], dot: 'P', label: '三角形和三條線' });
    return H.fig({ pt: q, seg: ['ABCA', ['Ad-', 'b'], ['Be-', 'b'], ['Cf-', 'b']], tick: tk, dot: 'P', label: '三角形和三條線' });
  }
  var RT = [[27, 36, 45], [18, 24, 30], [12, 35, 37], [16, 30, 34], [20, 21, 29], [7, 24, 25], [9, 12, 15], [21, 28, 35], [24, 32, 40]];   // 4 題各用一段，數字才不會重複
  var RI = [[20, 21, 29], [7, 24, 25], [16, 30, 34], [12, 35, 37], [24, 45, 51], [28, 45, 53]];   // 內切圓用：3：4：5 的倍數，兩股相減剛好等於半徑，不能用
  var HE = [[17, 25, 26, 6], [17, 25, 28, 6], [15, 34, 35, 6], [25, 29, 36, 8], [29, 35, 48, 9], [25, 38, 51, 8], [39, 41, 50, 12], [25, 39, 56, 7], [26, 28, 30, 8]];   // 三邊、內切圓半徑

  var c1 = onC(['A', 'B', 'C'], [52, 70, 58], 10, 95), c3 = inPt(onC(['A', 'B', 'C'], [52, 76, 52], 10, 80), ['A', 'B', 'C']), c4 = inPt(H.G.sss(20, 34, 42), ['A', 'B', 'C']), c5 = onC(['A', 'B', 'C'], [52, 48, 80], 10, 60);
  c5 = add(c5, { D: mid(c5.B, c5.C), E: mid(c5.C, c5.A), F: mid(c5.A, c5.B), G: grav(c5) });
  var s1 = onC(['A', 'B', 'C'], [50, 72, 58], 10, 100), s2 = add(rtp(24, 10, 0), {}), sI = add(s2, { I: [4, 4], D: [0, 4], E: [4, 0], F: G.foot([4, 4], s2.A, s2.B) });

  MG.unit({
    id: 'g9a8', pending: '待課本核對', e0: 'center',
    cards: [
      { t: '外心：三個邊的中垂線的交點，到三個頂點一樣遠。',
        ex: 'O 是外心，OA＝7 公分，OB 和 OC 也是 7 公分。∠A＝52 度，∠BOC＝52×2＝<b>104 度</b>。',
        why: '中垂線上的點到兩端一樣遠，所以 OA＝OB＝OC。用它當半徑畫圓，三個頂點都在圓上。∠A 是圓周角，∠BOC 是圓心角，所以是 2 倍。',
        svg: H.fig({ pt: add(c1, { O: [0, 0] }), circ: [['O', 10]], seg: ['ABCA', 'BOC'], ang: [['BAC', '52°'], ['BOC', '104°', 'b']], dot: 'O' }) },
      { t: '外心的位置：銳角三角形在裡面，直角三角形在斜邊的中點，鈍角三角形在外面。',
        ex: '兩股是 12 和 16，斜邊是 20，外接圓的半徑是 20÷2＝<b>10</b>。',
        why: '直角對的弧是半個圓，所以斜邊就是直徑，圓心在斜邊的中點。',
        svg: H.fig({ pt: add(rtp(16, 12, 0), { O: [8, 6] }), circ: [['O', 10]], seg: ['ABCA', 'OC-'], right: ['ACB'], dot: 'O' }) },
      { t: '內心：三個角的平分線的交點，到三個邊一樣遠。',
        ex: 'I 是內心，∠A＝52 度，∠BIC＝180−(180−52)÷2＝<b>116 度</b>。',
        why: '角平分線上的點到兩邊一樣遠。IB、IC 把 ∠B、∠C 各分一半，所以三角形 IBC 的兩個底角相加，是 ∠B＋∠C 的一半。',
        svg: H.fig({ pt: c3, circ: [['I', 'D']], seg: ['ABCA', 'BIC', 'ID-', 'IE-', 'IF-'], ang: [['BAC', '52°']], right: ['IDC', 'IEA', 'IFB'], dot: 'I' }) },
      { t: '三角形的面積＝內切圓半徑×周長÷2。',
        ex: '三邊是 20、34、42，內切圓半徑是 7，面積是 7×96÷2＝<b>336</b>。',
        why: '從內心連到三個頂點，切成 3 個三角形。它們的底是三個邊，高都是內切圓的半徑。',
        svg: H.fig({ pt: c4, circ: [['I', 'D']], seg: ['ABCA', 'AI-', 'BI-', 'CI-', ['ID', 'r']], len: [['BC', '20'], ['CA', '34'], ['AB', '42']], dot: 'I' }) },
      { t: '重心：三條中線的交點。頂點到重心：重心到中點＝2：1。',
        ex: '中線 AD＝21，AG＝21×[[2/3]]＝<b>14</b>，GD＝21×[[1/3]]＝<b>7</b>。',
        why: '三條中線把三角形切成 6 小塊，面積都一樣大。三角形 ABG 有 2 塊，三角形 GBD 有 1 塊，高一樣，所以底 AG：GD＝2：1。',
        svg: H.fig({ pt: c5, fill: ['GBD'], seg: ['ABCA', 'AD', 'BE', 'CF'], dot: 'G' }) },
      { t: '先看題目說「到哪裡一樣遠」，再決定是哪一個心。',
        ex: '到三個頂點一樣遠：<b>外心</b>。到三個邊一樣遠：<b>內心</b>。要平衡、講中線：<b>重心</b>。',
        why: '三個心用的線不一樣：外心是中垂線，內心是角平分線，重心是中線。一般的三角形，三個心在不同的位置。' }
    ],
    learn: [
      { steps: 'A', title: '同一個三角形，外心和內心的角不一樣', k: ['oang', 'iang'], frames: [
        { t: '三角形 ABC，∠A＝50 度。先找外心 O，連 OB、OC。O 到三個頂點一樣遠，是外接圓的圓心。', svg: H.fig({ pt: add(s1, { O: [0, 0] }), circ: [['O', 10]], seg: ['ABCA', 'BOC'], ang: [['BAC', '50°'], ['BOC', '？', 'b']], dot: 'O' }) },
        { t: '∠A 是圓周角，∠BOC 是同一條弧的圓心角，圓心角是 2 倍。', m: '∠BOC＝50×2＝100 度', svg: H.fig({ pt: add(s1, { O: [0, 0] }), circ: [['O', 10]], seg: ['ABCA', 'BOC'], ang: [['BAC', '50°'], ['BOC', '100°', 'b']], dot: 'O' }) },
        { t: '換成內心 I。IB、IC 是角平分線，把 ∠B、∠C 各分一半。', m: '∠B＋∠C＝180−50＝130 度', svg: H.fig({ pt: add(s1, { I: inc(s1) }), seg: ['ABCA', 'BIC'], ang: [['BAC', '50°'], ['BIC', '？', 'b']], dot: 'I' }) },
        { t: '三角形 IBC 的兩個底角相加，是 130 度的一半。', m: '∠BIC＝180−130÷2＝115 度', svg: H.fig({ pt: add(s1, { I: inc(s1) }), seg: ['ABCA', 'BIC'], ang: [['BAC', '50°'], ['BIC', '115°', 'b']], dot: 'I' }) },
        { t: '同一個三角形，一個是 100 度，一個是 115 度。看到題目先圈出「外心」還是「內心」，再開始算。' }] },
      { steps: 'B', title: '直角三角形的大圓和小圓', k: ['rt', 'inrad'], frames: [
        { t: '兩股是 24 和 10，先用畢氏定理算斜邊。', m: '√{24²＋10²}＝√{676}＝26', svg: H.fig({ pt: s2, seg: ['ABCA'], right: ['ACB'], len: [['AC', '24'], ['BC', '10']] }) },
        { t: '外接圓：直角對的是直徑，所以斜邊就是直徑，外心在斜邊的中點。', m: '外接圓半徑＝26÷2＝13', svg: H.fig({ pt: add(s2, { O: [12, 5] }), circ: [['O', 13]], seg: ['ABCA'], right: ['ACB'], dot: 'O' }) },
        { t: '內切圓：半徑叫 r。從內心 I 向兩股畫垂線，和 C 圍成一個邊長 r 的正方形。', m: 'CD＝CE＝r', svg: H.fig({ pt: sI, circ: [['I', 4]], fill: ['CEID'], seg: ['ABCA', 'ID', 'IE'], dot: 'I' }) },
        { t: '從圓外一點畫的兩條切線一樣長。A 那邊剩 24−r，B 那邊剩 10−r，接起來就是斜邊。', m: '(24−r)＋(10−r)＝26，r＝4', svg: H.fig({ pt: sI, circ: [['I', 4]], seg: ['ABCA', 'IF', ['EAF', 'r'], ['DBF', 'b']], dot: 'I' }) },
        { t: '大圓的半徑是 13，小圓的半徑是 4，差很多。題目問外接圓還是內切圓，一定要看清楚。' }] }
    ],
    gens: [
      // ---------- d1 ----------
      { k: 'def', d: 1, n: 5, f: function (r, H, i) {
        var A = H.ri(r, 46, 80), a = rest(r, A, 44, 80), k, p; if (!a) return null; p = onC(['A', 'B', 'C'], a, 10, H.ri(r, 0, 359));
        if (i % 2 === 0) { k = ['內心', '外心', '重心'][i / 2];
          return H.Q('看圖上的記號。三條虛線的交點 P，是三角形 ABC 的哪一個心？', { 外心: '虛線垂直每一邊，又通過邊的中點，是中垂線。三條中垂線的交點是 <b>外心</b>。', 內心: '虛線把每個角分成一樣大的兩半，是角平分線。三條角平分線的交點是 <b>內心</b>。', 重心: '虛線從頂點連到對邊的中點，是中線。三條中線的交點是 <b>重心</b>。' }[k],
            H.mce(k, CEN.filter(function (x) { return x !== k; }).map(function (x) { return [x, 'center']; })), { p: p, k: k, m: 'pic' }, { svg: linesFig(p, k) }); }
        if (i === 1) { k = H.pick(r, ['外心', '重心']);
          return H.Q('要用尺規找出三角形的' + k + '，應該畫哪一種線，再找交點？', k === '外心' ? '外心到三個頂點一樣遠。中垂線上的點到兩端一樣遠，所以要畫 <b>三個邊的中垂線</b>。' : '重心是中線的交點，所以先找每一邊的中點，再和對面的頂點連起來，畫 <b>三個邊上的中線</b>。',
            H.mce(LINE[k], CEN.filter(function (x) { return x !== k; }).map(function (x) { return [LINE[x], 'center']; }).concat([['三個邊上的高', 'center']])), { p: p, k: k, m: 'line' }); }
        k = H.pick(r, ['外心', '內心']);
        return H.Q('三角形 ABC 裡面有一點 P，P 到三個' + (k === '外心' ? '頂點' : '邊') + '的距離都一樣。P 是三角形 ABC 的哪一個心？', k === '外心' ? '到兩個頂點一樣遠的點在中垂線上，到三個頂點都一樣遠，就是中垂線的交點：<b>外心</b>。' : '到兩個邊一樣遠的點在角平分線上，到三個邊都一樣遠，就是角平分線的交點：<b>內心</b>。',
          H.mce(k, CEN.filter(function (x) { return x !== k; }).map(function (x) { return [x, 'center']; })), { p: p, k: k, m: 'dist' });
      } },
      { k: 'out', d: 1, n: 5, f: again(function (r, H, i) {
        var L = LT(r), X = L[0], Y = L[1], Z = L[2], R = H.ri(r, 6, 20), h = H.ri(r, 4, 19), s = Math.asin(Math.min(1, h / R)) / RAD, a, p, YZ = sd(Y, Z), q, O = 'O 是三角形 ABC 的外心，'; if (h >= R || s < 44 || s > 70 || near60(s)) return null;
        a = rest(r, s, 44, 70);   // O 離三個邊都夠遠，半徑的長度才不會標到邊的外面
        if (!a) return null; p = onC(L, a, R, H.ri(r, 0, 359)); q = add(p, { O: [0, 0], D: mid(p[Y], p[Z]) });
        var v = { p: p, L: L, R: R, a: 2 * h, i: i }, w = 2 * h, pic = function (o) { return { svg: H.fig(add({ pt: q, dot: 'O', w: 340, h: 300 }, o)) }; }, b0 = add(p, { O: [0, 0] });
        if (i === 0) return H.Q(O + 'O' + Y + '＋O' + Z + '＝' + 2 * R + ' 公分，' + YZ + '＝' + w + ' 公分。O' + X + ' 是幾公分？', '外心到三個頂點一樣遠，O' + Y + ' 和 O' + Z + ' 一樣長，都是 ' + 2 * R + '÷2＝' + R + ' 公分。O' + X + ' 也是 <b>' + R + '</b> 公分，跟 ' + YZ + ' 多長沒有關係。',
          cm(R, [[h, '這是 ' + YZ + ' 的一半，O 不是 ' + YZ + ' 的中點。', 'center'], [w, 'O' + X + ' 要和 O' + Y + '、O' + Z + ' 比，不是和 ' + YZ + ' 比。', 'center'], [2 * R, '這是 O' + Y + '＋O' + Z + ' 兩段的和，還要除以 2。', 'read']]), v, pic({ pt: b0, seg: ['ABCA', 'OA', 'OB', 'OC'], len: [[YZ, '' + w], ['O' + X, '？']] }));
        if (i === 1) return H.Q(O + 'O' + X + '＝' + R + ' 公分。OA＋OB＋OC 是幾公分？', '外心到三個頂點一樣遠，三段都是 ' + R + ' 公分：' + R + '×3＝<b>' + 3 * R + '</b> 公分。',
          cm(3 * R, [[2 * R, '有三段，不是兩段。', 'read'], [R, '這只是其中一段。', 'read']]), v, pic({ pt: b0, circ: [['O', R]], seg: ['ABCA', 'OA', 'OB', 'OC'], len: [['O' + X, '' + R]] }));
        if (i === 2) return H.Q(O + 'OD 垂直 ' + YZ + ' 於 D。O' + X + '＝' + R + ' 公分，' + sd(Y, 'D') + '＝' + h + ' 公分。' + YZ + ' 是幾公分？', '外心在 ' + YZ + ' 的中垂線上，所以 D 是 ' + YZ + ' 的中點：' + h + '×2＝<b>' + w + '</b> 公分。',
          cm(w, [[h, '這只是一半，D 是 ' + YZ + ' 的中點。', 'read'], [3 * h, 'D 是中點，兩段一樣長；1：2 是重心的關係。', 'center'], [2 * R, '這是外接圓的直徑，' + YZ + ' 沒有通過圓心。', 'circr']]), v, pic({ seg: ['ABCA', 'O' + X, 'OD'], right: ['OD' + Y], len: [['O' + X, '' + R], [Y + 'D', '' + h]] }));
        if (i === 3) return H.Q(O + 'O' + X + '＝' + R + ' 公分，' + YZ + '＝' + w + ' 公分。三角形 O' + YZ + ' 的周長是幾公分？', '外心到三個頂點一樣遠，O' + Y + '＝O' + Z + '＝' + R + ' 公分。周長是 ' + R + '＋' + R + '＋' + w + '＝<b>' + (2 * R + w) + '</b> 公分。',
          cm(2 * R + w, [[R + w, 'O' + Y + ' 和 O' + Z + ' 都要加，少了一段。', 'read'], [3 * R, YZ + ' 不是半徑，它是 ' + w + ' 公分。', 'read'], [2 * R, '還要加上 ' + YZ + '。', 'read']]), v, pic({ pt: b0, fill: ['O' + YZ], seg: ['ABCA', 'OA', 'OB', 'OC'], len: [['O' + X, '' + R], [YZ, '' + w]] }));
        return H.Q(O + '三角形 O' + YZ + ' 的周長是 ' + (2 * R + w) + ' 公分，' + YZ + '＝' + w + ' 公分。O' + X + ' 是幾公分？', 'O' + Y + '＋O' + Z + '＝' + (2 * R + w) + '−' + w + '＝' + 2 * R + '。外心到三個頂點一樣遠，所以 O' + X + '＝' + 2 * R + '÷2＝<b>' + R + '</b> 公分。',
          cm(R, [[2 * R, '這是 O' + Y + '＋O' + Z + '，還要除以 2。', 'read'], [H.R(2 * R + w, 3), YZ + ' 不是半徑，不能平分成三份。', 'center'], [h, '這是 ' + YZ + ' 的一半，不是到頂點的距離。', 'center']]), v, pic({ pt: b0, fill: ['O' + YZ], seg: ['ABCA', 'OA', 'OB', 'OC'], len: [[YZ, '' + w], ['O' + X, '？']] }));
      }) },
      { k: 'gr', d: 1, n: 5, f: function (r, H, i) {
        var L = LT(r), X = L[0], g = H.ri(r, 3, 14), m = 3 * g, t = H.pick(r, [68, 74, 80, 100, 106, 112]), w = m * (0.55 + 0.3 * r()), p = {}, XD = sd(X, 'D'), XG = X + 'G', YZ = sd(L[1], L[2]); if (g > 3 && g < 8) return null;   // 動畫、重點卡用過
        p[X] = G.on([0, 0], m, t); p[L[1]] = [-w, 0]; p[L[2]] = [w, 0]; p.D = [0, 0]; p = spin(p, H.ri(r, 0, 359)); p.G = G.at(p[X], p.D, 2 / 3);
        var ln = [[XD, m], ['GD', g], [XG, 2 * g]], ask = [[0, 2], [0, 1], [2, 1], [1, 0], [2, 0]][i], k = ln[ask[0]], u = ln[ask[1]], E = [
          [[m / 2, '重心不是中線的中點，是 2：1。', 'centrd'], [g, '這是重心到中點的那一段，比較短。', 'centrd']],
          [[m / 2, '重心不是中線的中點，是 2：1。', 'centrd'], [2 * g, '這是頂點到重心的那一段，比較長。', 'centrd']],
          [[4 * g, '頂點到重心比較長，GD 是它的一半，不是 2 倍。', 'centrd'], [2 * g, '重心不是中線的中點，兩段不一樣長。', 'centrd'], [H.R(2 * g, 3), XG + ' 占 2 份、GD 占 1 份，要除以 2，不是除以 3。', 'centrd']],
          [[2 * g, '這是 ' + XG + '，' + XD + ' 還要再加上 GD。', 'centrd'], [H.R(3 * g, 2), 'GD 是比較短的那一段，占 1 份。', 'centrd']],
          [[4 * g, '重心不是中線的中點，不能乘 2。', 'centrd'], [6 * g, XG + ' 占 2 份，不是 1 份。', 'centrd'], [g, '這是 GD，題目問整條中線。', 'read']]][i];
        var W = ['分成 3 份，' + XG + ' 占 2 份：' + m + '÷3×2＝<b>' + 2 * g + '</b> 公分。', '分成 3 份，GD 占 1 份：' + m + '÷3＝<b>' + g + '</b> 公分。', XG + ' 占 2 份，GD 占 1 份：' + 2 * g + '÷2＝<b>' + g + '</b> 公分。', 'GD 占 1 份，整條中線有 3 份：' + g + '×3＝<b>' + m + '</b> 公分。', XG + ' 占 2 份，1 份是 ' + g + '，整條中線有 3 份：<b>' + m + '</b> 公分。'][i];
        return H.Q('D 是 ' + YZ + ' 的中點，G 是三角形 ABC 的重心。' + k[0] + '＝' + k[1] + ' 公分，' + u[0] + ' 是幾公分？', '重心把中線分成 2：1，靠頂點的比較長。' + W, cm(u[1], E), { i: i, k: k[1], ask: ask },
          { svg: H.fig({ pt: p, seg: ['ABCA', XD], tick: [[L[1] + 'D', 1], ['D' + L[2], 1]], dot: 'G', len: k[0] === XD ? [[u[0], '？']] : [[k[0], '' + k[1]]].concat(u[0] === XD ? [] : [[u[0], '？']]) }) });
      } },
      { k: 'inr', d: 1, n: 4, f: again(function (r, H, i) {
        var L = LT(r), X = L[0], Y = L[1], Z = L[2], q = H.ri(r, 3, 9), k = H.ri(r, 6, 26), y, z, a, w, p, s, YZ = sd(Y, Z), I = 'I 是三角形 ABC 的內心，';
        if (i < 2) { if (k < 1.6 * q || k > 2.8 * q || !i && k === 2 * q) return null; y = 2 * Math.asin(q / k) / RAD; z = H.ri(r, 42, 84); }
        else { w = H.ri(r, 12, 40); if (w * q % 2) return null; y = H.ri(r, 44, 84); s = w / q - cot(y / 2); if (s <= 0) return null; z = 2 * Math.atan(1 / s) / RAD; }
        a = [180 - y - z, y, z]; if (Math.min.apply(0, a) < 38 || Math.max.apply(0, a) > 90 || Math.abs(y - z) < 5 || Math.abs(a[0] - y) < 4 || Math.abs(a[0] - z) < 4) return null;
        p = inPt(onC(L, a, q / (4 * sin(a[0] / 2) * sin(y / 2) * sin(z / 2)), H.ri(r, 0, 359)), L); var v = { p: { A: p.A, B: p.B, C: p.C }, L: L, q: q, k: k, w: w, i: i }, S = w * q / 2, cir = [['I', q]];
        if (i === 0) return H.Q(I + 'D、E、F 是 I 到三個邊的垂足。ID＋IE＝' + 2 * q + ' 公分，I' + Y + '＝' + k + ' 公分。IF 是幾公分？', '內心到三個邊一樣遠，ID、IE、IF 都一樣長：' + 2 * q + '÷2＝<b>' + q + '</b> 公分。I' + Y + ' 是到頂點的距離，用不到。',
          cm(q, [[k, 'I' + Y + ' 是到頂點的距離。到頂點一樣遠的是外心。', 'center'], [2 * q, '這是 ID＋IE 兩段的和，還要除以 2。', 'read'], [k / 2, 'I' + Y + ' 是到頂點的距離，它的一半不是到邊的距離。', 'center']]), v,
          { svg: H.fig({ pt: p, w: 340, h: 300, seg: ['ABCA', 'ID', 'IE', 'IF', 'I' + Y], right: ['ID' + Z, 'IE' + X, 'IF' + X], len: [['I' + Y, '' + k], ['IF', '？']], dot: 'I' }) });
        if (i === 1) return H.Q(I + 'D、E、F 是 I 到三個邊的垂足。ID＝' + q + ' 公分。ID＋IE＋IF 是幾公分？', '內心到三個邊一樣遠，三段都是內切圓的半徑：' + q + '×3＝<b>' + 3 * q + '</b> 公分。',
          cm(3 * q, [[2 * q, '這是內切圓的直徑，題目有三段。', 'circr'], [q, '這只是其中一段。', 'read']]), v,
          { svg: H.fig({ pt: p, circ: cir, seg: ['ABCA', 'ID', 'IE', 'IF'], right: ['ID' + Z, 'IE' + X, 'IF' + Y], len: [['ID', '' + q]], dot: 'I' }) });
        var P2 = { A: p.A, B: p.B, C: p.C, I: p.I, E: p.E };
        if (i === 2) return H.Q(I + 'IE 垂直 ' + sd(X, Z) + ' 於 E，IE＝' + q + ' 公分，' + YZ + '＝' + w + ' 公分。三角形 I' + YZ + ' 的面積是幾平方公分？', '內心到三個邊一樣遠，所以用 ' + YZ + ' 當底，高也是 ' + q + ' 公分：' + w + '×' + q + '÷2＝<b>' + S + '</b> 平方公分。',
          sq(S, [[2 * S, '三角形的面積還要除以 2。', 'areahf'], [3 * S, '內心切出的 3 塊不一定一樣大；而且只問其中一塊。', 'center']]), v,
          { svg: H.fig({ pt: P2, fill: ['I' + YZ], seg: ['ABCA', 'I' + Y, 'I' + Z, 'IE'], right: ['IE' + X], len: [['IE', '' + q], [YZ, '' + w]], dot: 'I' }) });
        return H.Q(I + '三角形 I' + YZ + ' 的面積是 ' + S + ' 平方公分，' + YZ + '＝' + w + ' 公分。I 到 ' + sd(X, Z) + ' 的距離是幾公分？', '用 ' + YZ + ' 當底，高是 ' + S + '×2÷' + w + '＝' + q + ' 公分。內心到三個邊一樣遠，所以到 ' + sd(X, Z) + ' 也是 <b>' + q + '</b> 公分。',
          cm(q, [[H.R(S, w), '面積要先乘 2，再除以底。', 'areahf'], [2 * q, '乘了兩次 2。內心到三個邊一樣遠，高就是答案。', 'center']]), v,
          { svg: H.fig({ pt: P2, fill: ['I' + YZ], seg: ['ABCA', 'I' + Y, 'I' + Z, 'IE-'], right: ['IE' + X], len: [['IE', '？'], [YZ, '' + w]], dot: 'I' }) });
      }) },
      // ---------- d2 ----------
      { k: 'oang', d: 2, n: 5, f: function (r, H, i) {
        var L = LT(r), X = L[0], Y = L[1], Z = L[2], A = 2 * H.ri(r, 20, 40), a = rest(r, A, 38, 84), p, w = 2 * A, x, y, O = 'O 是銳角三角形 ABC 的外心，', aX = an(Y, X, Z), aO = an(Y, 'O', Z), U = '外心是外接圓的圓心，'; if (!a || near60(A)) return null;
        p = add(onC(L, a, 10, H.ri(r, 0, 359)), { O: [0, 0] }); var v = { i: i, A: A, w: w }, one = [90 + A / 2, '這是內心的算法。外心是外接圓的圓心，要用圓心角。', 'center'], pic = function (seg, ang) { return { svg: H.fig({ pt: p, seg: ['ABCA'].concat(seg), ang: ang, dot: 'O' }) }; };
        if (i === 0) return H.Q(O + '∠' + X + '＝' + A + ' 度。∠' + aO + ' 是幾度？', U + '∠' + aO + ' 是圓心角，∠' + X + ' 是同一條弧的圓周角，所以是 2 倍：' + A + '×2＝<b>' + w + '</b> 度。',
          deg(w, [one, [A, '圓心角是圓周角的 2 倍，不是一樣大。', 'insc'], [180 - A, '∠' + X + ' 和 ∠' + aO + ' 相加不是 180 度。', 'cycquad']]), v, pic([Y + 'O' + Z], [[aX, A + '°'], [aO, '？', 'b']]));
        if (i === 1) return H.Q(O + '∠' + aO + '＝' + w + ' 度。∠' + X + ' 是幾度？', U + '∠' + X + ' 是圓周角，是圓心角 ∠' + aO + ' 的一半：' + w + '÷2＝<b>' + A + '</b> 度。',
          deg(A, [[2 * (w - 90), '這是內心的算法。外心要用圓周角是圓心角的一半。', 'center'], [w, '圓周角是圓心角的一半，不是一樣大。', 'insc'], [180 - w, '∠' + X + ' 和 ∠' + aO + ' 相加不是 180 度。', 'cycquad']].filter(function (e) { return e[0] > 0; })), v, pic([Y + 'O' + Z], [[aO, w + '°'], [aX, '？', 'b']]));
        if (i === 2) { x = 90 - A; if (x < 16) return null; v.x = x;
          return H.Q(O + '∠O' + Y + Z + '＝' + x + ' 度。∠' + X + ' 是幾度？', 'O' + Y + '＝O' + Z + '，底角都是 ' + x + ' 度，∠' + aO + '＝180−' + x + '×2＝' + w + ' 度。∠' + X + ' 是它的一半：<b>' + A + '</b> 度。',
            deg(A, [[w, '這是圓心角 ∠' + aO + '，圓周角還要除以 2。', 'insc'], [x, '這是三角形 O' + sd(Y, Z) + ' 的底角。先算圓心角 ∠' + aO + '，再取一半。', 'read'], [180 - 4 * x, '把 O' + Y + '、O' + Z + ' 當成角平分線了，那是內心。', 'center']].filter(function (e) { return e[0] > 0; })), v, pic([Y + 'O' + Z], [['O' + Y + Z, x + '°'], [aX, '？', 'b']])); }
        if (i === 3) { x = 90 - a[2]; y = 90 - a[1]; if (x < 16 || y < 16) return null; v.x = x; v.y = y;
          return H.Q(O + '∠O' + X + Y + '＝' + x + ' 度，∠O' + X + Z + '＝' + y + ' 度。∠' + aO + ' 是幾度？', '∠' + aX + '＝' + x + '＋' + y + '＝' + A + ' 度。' + U + '圓心角 ∠' + aO + ' 是圓周角的 2 倍：<b>' + w + '</b> 度。',
            deg(w, [one, [A, '這是 ∠' + aX + '，圓心角還要乘 2。', 'insc'], [180 - A, '∠' + aX + ' 和 ∠' + aO + ' 相加不是 180 度。', 'cycquad']]), v, pic(['O' + X, Y + 'O' + Z], [['O' + X + Y, x + '°'], ['O' + X + Z, y + '°', 'g'], [aO, '？', 'b']])); }
        v.B = a[1]; v.C = a[2];
        return H.Q(O + '∠' + Y + '＝' + a[1] + ' 度，∠' + Z + '＝' + a[2] + ' 度。∠' + aO + ' 是幾度？', '∠' + X + '＝180−' + a[1] + '−' + a[2] + '＝' + A + ' 度。' + U + '圓心角是圓周角的 2 倍：' + A + '×2＝<b>' + w + '</b> 度。',
          deg(w, [one, [A, '這是 ∠' + X + '，圓心角還要乘 2。', 'insc'], [180 - A, '∠' + Y + '、∠' + Z + ' 不是三角形 O' + sd(Y, Z) + ' 的角，不能直接用 180 去減。', 'read']]), v, pic([Y + 'O' + Z], [[an(X, Y, Z), a[1] + '°'], [an(X, Z, Y), a[2] + '°', 'g'], [aO, '？', 'b']]));
      } },
      { k: 'iang', d: 2, n: 5, f: function (r, H, i) {
        var L = LT(r), X = L[0], Y = L[1], Z = L[2], A = 2 * H.ri(r, 18, 46), B = 2 * H.ri(r, 18, 44), C = 180 - A - B, p, w = 90 + A / 2, I = 'I 是三角形 ABC 的內心，', aX = an(Y, X, Z), aI = an(Y, 'I', Z), U = '內心在角平分線上，'; if (near60(A) || C < 36 || C > 90 || Math.abs(B - C) < 6 || Math.abs(A - B) < 4 || Math.abs(A - C) < 4) return null;
        p = onC(L, [A, B, C], 10, H.ri(r, 0, 359)); p.I = inc(p); var v = { i: i, A: A, B: B, C: C, w: w }, two = [2 * A, '2 倍是外心的算法。內心要用角平分線。', 'center'], pic = function (seg, ang) { return { svg: H.fig({ pt: p, seg: ['ABCA'].concat(seg), ang: ang, dot: 'I' }) }; };
        if (i === 0) return H.Q(I + '∠' + X + '＝' + A + ' 度。∠' + aI + ' 是幾度？', '∠' + Y + '＋∠' + Z + '＝180−' + A + '＝' + (180 - A) + ' 度。' + U + '三角形 I' + sd(Y, Z) + ' 的兩個底角相加是一半，' + (180 - A) / 2 + ' 度。180−' + (180 - A) / 2 + '＝<b>' + w + '</b> 度。',
          deg(w, [two, [180 - A, '這是 ∠' + Y + '＋∠' + Z + '，還要平分，再用 180 去減。', 'bisect'], [90 - A / 2, '這是兩個底角的和，還要用 180 去減。', 'calc']]), v, pic([Y + 'I' + Z], [[aX, A + '°'], [aI, '？', 'b']]));
        if (i === 1) return H.Q(I + '∠' + aI + '＝' + w + ' 度。∠' + X + ' 是幾度？', '三角形 I' + sd(Y, Z) + ' 的兩個底角相加是 180−' + w + '＝' + (180 - w) + ' 度。它們是 ∠' + Y + '、∠' + Z + ' 的一半，所以 ∠' + Y + '＋∠' + Z + '＝' + 2 * (180 - w) + ' 度，∠' + X + '＝<b>' + A + '</b> 度。',
          deg(A, [[w / 2, '一半是外心的算法。內心要用角平分線。', 'center'], [180 - w, '這是 I' + Y + '、I' + Z + ' 旁邊兩個底角的和，不是 ∠' + X + '。', 'bisect'], [2 * (180 - w), '這是 ∠' + Y + '＋∠' + Z + '，還要用 180 去減。', 'calc']]), v, pic([Y + 'I' + Z], [[aI, w + '°'], [aX, '？', 'b']]));
        if (i === 2) return H.Q(I + '∠I' + Y + Z + '＝' + B / 2 + ' 度，∠I' + Z + Y + '＝' + C / 2 + ' 度。∠' + X + ' 是幾度？', U + '∠' + Y + '＝' + B / 2 + '×2＝' + B + ' 度，∠' + Z + '＝' + C / 2 + '×2＝' + C + ' 度。∠' + X + '＝180−' + B + '−' + C + '＝<b>' + A + '</b> 度。',
          deg(A, [[w, '這是 ∠' + aI + '。∠' + Y + '、∠' + Z + ' 要先乘 2。', 'bisect'], [w / 2, '這是把 I 當成外心，用圓心角去算。', 'center'], [(B + C) / 2, '這是兩個底角的和，還沒算到 ∠' + X + '。', 'calc']]), v, pic([Y + 'I' + Z], [['I' + Y + Z, B / 2 + '°'], ['I' + Z + Y, C / 2 + '°', 'g'], [aX, '？', 'b']]));
        if (i === 3) return H.Q(I + '∠' + Y + '＝' + B + ' 度，∠' + Z + '＝' + C + ' 度。∠' + aI + ' 是幾度？', U + '∠I' + Y + Z + '＝' + B / 2 + ' 度，∠I' + Z + Y + '＝' + C / 2 + ' 度。∠' + aI + '＝180−' + B / 2 + '−' + C / 2 + '＝<b>' + w + '</b> 度。',
          deg(w, [two, [A, '這是 ∠' + X + '。三角形 I' + sd(Y, Z) + ' 的角只有一半。', 'bisect'], [(B + C) / 2, '這是兩個底角的和，還要用 180 去減。', 'calc']]), v, pic([Y + 'I' + Z], [[an(X, Y, Z), B + '°'], [an(X, Z, Y), C + '°', 'g'], [aI, '？', 'b']]));
        return H.Q(I + '∠I' + X + Y + '＝' + A / 2 + ' 度，∠' + Z + '＝' + C + ' 度。∠I' + Y + X + ' 是幾度？', U + '∠' + X + '＝' + A / 2 + '×2＝' + A + ' 度，∠' + Y + '＝180−' + A + '−' + C + '＝' + B + ' 度。∠I' + Y + X + ' 是 ∠' + Y + ' 的一半：<b>' + B / 2 + '</b> 度。',
          deg(B / 2, [[A / 2, 'I' + X + ' 和 I' + Y + ' 不一定一樣長；到頂點一樣遠的是外心。', 'center'], [B, '這是整個 ∠' + Y + '，還要平分。', 'bisect'], [(180 - A / 2 - C) / 2, '∠I' + X + Y + ' 只是 ∠' + X + ' 的一半，要先乘 2。', 'bisect']]), v, pic([X + 'I' + Y], [['I' + X + Y, A / 2 + '°'], [an(X, Z, Y), C + '°', 'g'], ['I' + Y + X, '？', 'b']]));
      } },
      { k: 'rt', d: 2, n: 4, f: function (r, H, i) {
        var t = H.pick(r, RT.slice(2 * i, 2 * i + (i === 3 ? 3 : 2))), sw = r() < 0.5, a = sw ? t[1] : t[0], b = sw ? t[0] : t[1], c = t[2], q = (a + b - c) / 2, p = rtp(a, b, H.ri(r, 0, 359)), v = { a: a, b: b, i: i }, O = add(p, { O: mid(p.A, p.B) }), W = '直角三角形的斜邊是外接圓的直徑，外心 O 在斜邊的中點。';
        if (i === 1) return H.Q('三角形 ABC 中，∠C＝90 度，O 是外心。OC＝' + c / 2 + ' 公分，AB 是幾公分？', W + 'OA＝OB＝OC＝' + c / 2 + '，AB＝' + c / 2 + '×2＝<b>' + c + '</b> 公分。',
          cm(c, [[c / 2, 'OC 是半徑，AB 是直徑，要乘 2。', 'circr'], [3 * c / 2, '3 倍是重心和中線的關係。O 是外心。', 'center'], [3 * c / 4, 'O 是外心，不是重心，不用 2：1。', 'center']]), v, { svg: H.fig({ pt: O, seg: ['ABCA', 'OC'], right: ['ACB'], len: [['OC', '' + c / 2]], dot: 'O' }) });
        if (i === 3) return H.Q('三角形 ABC 中，∠C＝90 度，AB＝' + c + ' 公分，AC＝' + a + ' 公分，O 是外心。OC 是幾公分？', W + '外心到三個頂點一樣遠，OC＝OA＝' + c + '÷2＝<b>' + c / 2 + '</b> 公分。',
          cm(c / 2, [[a / 2, 'O 在斜邊 AB 的中點，不是 AC 的中點。', 'read'], [c, '這是直徑，還要除以 2。', 'circr'], [H.R(c, 3), '這是重心到 C 的距離，不是外心。', 'center']]), v, { svg: H.fig({ pt: O, seg: ['ABCA', 'OC'], right: ['ACB'], len: [['AC', '' + a], ['OC', '？']], dot: 'O' }) });
        return H.Q('三角形 ABC 中，∠C＝90 度，AC＝' + a + ' 公分，BC＝' + b + ' 公分。外接圓的半徑是幾公分？', '直角三角形的斜邊是外接圓的直徑。AB＝√{' + a + '²＋' + b + '²}＝' + c + '，半徑是 ' + c + '÷2＝<b>' + c / 2 + '</b> 公分。',
          cm(c / 2, [[c, '斜邊是直徑，半徑還要除以 2。', 'circr'], [q, '這是內切圓的半徑，題目問外接圓。', 'center'], [(a + b) / 2, '斜邊要用畢氏定理算，不是兩股相加。', 'pythadd']]), v, { svg: H.fig({ pt: p, seg: ['ABCA'], right: ['ACB'], len: [['AC', '' + a], ['BC', '' + b]] }) });
      } },
      { k: 'ar', d: 2, n: 3, f: function (r, H, i) {
        var t = H.pick(r, HE.slice(3 * i, 3 * i + 3)), s = H.shuffle(t.slice(0, 3), r), q = t[3], per = s[0] + s[1] + s[2], S = per * q / 2, mx = Math.max(s[0], s[1], s[2]), p = inPt(spin(G.sss(s[0], s[1], s[2]), H.ri(r, 0, 359)), ['A', 'B', 'C']), v = { s: s, q: q, per: per, S: S, i: i }, W = '從內心切成 3 個三角形，高都是內切圓的半徑，底加起來是周長，所以面積＝半徑×周長÷2。';
        var svg = function (len) { return { svg: H.fig({ pt: { A: p.A, B: p.B, C: p.C, I: p.I, d: p.D }, circ: [['I', q]], seg: ['ABCA', ['Id', 'r']], len: len, dot: 'I' }) }; };
        if (i === 0) return H.Q('三角形 ABC 的三邊是 AB＝' + s[2] + '、BC＝' + s[0] + '、CA＝' + s[1] + ' 公分，I 是內心，內切圓的半徑是 ' + q + ' 公分。三角形 ABC 的面積是幾平方公分？', W + '周長是 ' + per + '，面積是 ' + q + '×' + per + '÷2＝<b>' + S + '</b> 平方公分。',
          sq(S, [[2 * S, '三角形的面積還要除以 2。', 'areahf'], [mx * q / 2, '這只是其中一塊，三個邊都要算。', 'read'], [3 * mx * q / 2, '內心切出的 3 塊不一樣大，不能算一塊再乘 3，那是重心。', 'center']]), v, svg([['AB', '' + s[2]], ['BC', '' + s[0]], ['CA', '' + s[1]]]));
        if (i === 1) return H.Q('三角形 ABC 的周長是 ' + per + ' 公分，面積是 ' + S + ' 平方公分，I 是內心。內切圓的半徑是幾公分？', W + '半徑是 ' + S + '×2÷' + per + '＝<b>' + q + '</b> 公分。',
          cm(q, [[q / 2, '面積公式有除以 2，倒回來要先乘 2。', 'areahf'], [2 * q, '這是直徑，題目問半徑。', 'circr']]), v, svg([]));
        return H.Q('I 是三角形 ABC 的內心，內切圓的半徑是 ' + q + ' 公分，三角形 ABC 的面積是 ' + S + ' 平方公分。三角形 ABC 的周長是幾公分？', W + '周長是 ' + S + '×2÷' + q + '＝<b>' + per + '</b> 公分。',
          cm(per, [[per / 2, '面積公式有除以 2，倒回來要先乘 2。', 'areahf'], [2 * per, '乘了兩次 2。', 'calc']]), v, svg([['Id', '' + q]]));
      } },
      { k: 'pos', d: 2, n: 3, f: function (r, H, i) {
        if (i === 0) {   // 內心、重心一定在裡面，直接問「在哪裡」弄混也會對，所以改成挑三角形
          var tw = function (a, b) { return '∠A＝' + a + ' 度，∠B＝' + b + ' 度'; }, a0 = H.ri(r, 34, 66), b0 = H.ri(r, 98, 114) - a0, a1 = H.ri(r, 24, 66), a2 = H.ri(r, 24, 48), b2 = H.ri(r, 64, 80) - a2, a3 = H.ri(r, 98, 112), b3 = H.ri(r, 24, 38), c0 = 180 - a0 - b0; if (b0 < 34 || b2 < 20 || a0 === b0 || a1 === 45 || a2 === b2) return null;
          return H.Q('下面四個三角形 ABC，各知道兩個角。哪一個三角形的外心在三角形的裡面？', '銳角三角形的外心才在裡面，所以三個角都要小於 90 度。<b>' + tw(a0, b0) + '</b> 這一個，∠C＝180−' + a0 + '−' + b0 + '＝' + c0 + ' 度，是銳角三角形。其他三個，一個是直角三角形，兩個是鈍角三角形。',
            H.mce(tw(a0, b0), [tw(a1, 90 - a1), tw(a2, b2), tw(a3, b3)].map(function (x) { return [x, 'center']; })), { i: 0 });
        }
        var A = H.ri(r, 22, 66), B = H.ri(r, 22, 66), C = 180 - A - B, k = C > 90 ? 1 : C === 90 ? 2 : 0; if (i === 2) { B = 90 - A; C = 90; k = 2; } else if (k !== i || Math.abs(C - 90) < 6) return null; if (A === B) return null;
        var o = ['在三角形的裡面', '在三角形的外面', '在最長邊的中點', '在其中一個頂點'];
        return H.Q('三角形 ABC 中，∠A＝' + A + ' 度，∠B＝' + B + ' 度。它的外心在哪裡？', '先算第三個角：∠C＝180−' + A + '−' + B + '＝' + C + ' 度，是' + ['銳角三角形，外心 <b>在三角形的裡面</b>。', '鈍角三角形，外心 <b>在三角形的外面</b>。', '直角三角形，斜邊是直徑，外心 <b>在最長邊的中點</b>。'][k],
          H.mce(o[k], o.filter(function (x) { return x !== o[k]; }).map(function (x) { return [x, 'center']; })), { A: A, B: B });
      } },
      // ---------- d3 ----------
      { k: 'six', d: 3, n: 4, f: function (r, H, i) {
        var L = LT(r), X = L[0], Y = L[1], Z = L[2], a = rest(r, H.ri(r, 46, 80), 42, 82), t = H.ri(r, 4, 16), S = 6 * t, p, q, YZ = sd(Y, Z), M; if (!a || S === 48 || S === 60) return null;
        M = '三條中線把三角形切成 6 塊，面積都一樣大。';
        if (i < 2) { p = onC(L, a, 10, H.ri(r, 0, 359)); q = add(p, { D: mid(p[Y], p[Z]), E: mid(p[Z], p[X]), F: mid(p[X], p[Y]), G: grav(p) });
          var seg = ['ABCA', X + 'D', Y + 'E', Z + 'F'], hd = 'D、E、F 是三邊的中點，G 是三角形 ABC 的重心。';
          if (!i) return H.Q(hd + '塗色的三角形 G' + Y + 'D 面積是 ' + t + ' 平方公分。三角形 ABC 的面積是幾平方公分？', M + '塗色的是 1 塊，全部是 ' + t + '×6＝<b>' + S + '</b> 平方公分。',
            sq(S, [[3 * t, '塗色的只有 1 小塊，全部有 6 塊，不是 3 塊。', 'centrd'], [4 * t, '三條中線切出 6 塊，不是 4 塊。', 'centrd'], [2 * t, '這只是三角形 G' + YZ + ' 的面積。', 'read']]), { i: i, t: t }, { svg: H.fig({ pt: q, fill: ['G' + Y + 'D'], seg: seg, dot: 'G' }) });
          delete q.F; return H.Q('D、E 是 ' + YZ + '、' + sd(X, Z) + ' 的中點，G 是三角形 ABC 的重心。三角形 ABC 的面積是 ' + S + ' 平方公分。塗色的四邊形 GD' + Z + 'E 面積是幾平方公分？', M + '連 G' + Z + '，塗色的部分就分成 2 塊：' + S + '÷6×2＝<b>' + 2 * t + '</b> 平方公分。',
            sq(2 * t, [[t, '塗色的是 2 小塊，這只有 1 塊。', 'centrd'], [3 * t, '塗色的不到一半，6 塊裡只有 2 塊。', 'centrd'], [1.5 * t, '不是平分成 4 份，是 6 塊裡的 2 塊。', 'centrd']]), { i: i, S: S }, { svg: H.fig({ pt: q, fill: ['GD' + Z + 'E'], seg: ['ABCA', X + 'D', Y + 'E'], dot: 'G' }) }); }
        if (i === 2) { var u = 3 * H.ri(r, 2, 8), w = 2 * H.ri(r, 4, 12), A3 = u * w / 6; if (u === w || u / w > 1.9 || w / u > 1.9 || u * w === 96 || u * w === 120) return null; p = rtp(w, u, H.ri(r, 0, 359)); p.G = grav(p);
          return H.Q('三角形 ABC 中，∠C＝90 度，AC＝' + w + ' 公分，BC＝' + u + ' 公分，G 是重心。塗色的三角形 GAB 面積是幾平方公分？', '三角形 ABC 的面積是 ' + w + '×' + u + '÷2＝' + 3 * A3 + '。重心和三個頂點連起來，分成 3 塊一樣大：' + 3 * A3 + '÷3＝<b>' + A3 + '</b> 平方公分。',
            sq(A3, [[2 * A3, '三角形 ABC 的面積忘了除以 2。', 'areahf'], [1.5 * A3, '分成一樣大的 3 塊，不是 2 塊。', 'centrd'], [A3 / 2, '6 塊是三條中線切的，這裡塗色的有 2 塊。', 'centrd']]), { i: i, u: u, w: w }, { svg: H.fig({ pt: p, fill: ['GAB'], seg: ['ABCA', 'GA', 'GB', 'GC'], right: ['ACB'], len: [['AC', '' + w], ['BC', '' + u]], dot: 'G' }) }); }
        var g = H.ri(r, 3, 9), b = 2 * H.ri(r, 5, 18), h = 3 * g, x = b * -(0.06 + 0.1 * r()), T = b * h / 2; if (h / b > 1.3 || h / b < 0.6) return null;
        p = {}; p[Y] = [0, 0]; p[Z] = [b, 0]; p[X] = [x, h];   // 稍微往外斜，H 才不會跟底邊中間的數字擠在一起
        p = spin(p, H.ri(r, 0, 359)); q = add(p, { G: grav(p) }); q.H = G.foot(q.G, p[Y], p[Z]);
        return H.Q('G 是三角形 ABC 的重心，GH 垂直 ' + YZ + ' 於 H。三角形 ABC 的面積是 ' + T + ' 平方公分，' + YZ + '＝' + b + ' 公分。GH 是幾公分？', '重心和三個頂點連起來，分成 3 塊一樣大，三角形 G' + YZ + ' 的面積是 ' + T + '÷3＝' + T / 3 + '。底是 ' + b + '，高 GH＝' + T / 3 + '×2÷' + b + '＝<b>' + g + '</b> 公分。',
          cm(g, [[h, '這是 ' + X + ' 到 ' + YZ + ' 的高，GH 只有它的 [[1/3]]。', 'centrd'], [h / 2, '重心不在高的一半，三角形 G' + YZ + ' 占 [[1/3]]，不是一半。', 'centrd'], [g / 2, '由面積求高，要先乘 2。', 'areahf']]), { i: i, b: b, T: T }, { svg: H.fig({ pt: q, fill: ['G' + YZ], seg: ['ABCA', 'G' + Y, 'G' + Z, 'GH-'], right: ['GH' + Z], len: [[YZ, '' + b]], dot: 'G' }) });
      } },
      { k: 'inrad', d: 3, n: 3, f: function (r, H, i) {
        var t = H.pick(r, RI), sw = r() < 0.5, a = sw ? t[1] : t[0], b = sw ? t[0] : t[1], c = t[2], q = (a + b - c) / 2, p = rtp(a, b, H.ri(r, 0, 359)); p.I = inc(p);
        if (i === 2) return H.Q('三角形 ABC 中，∠C＝90 度，AB＝' + c + ' 公分，內切圓的半徑是 ' + q + ' 公分。AC＋BC 是幾公分？', '從內心 I 向兩股畫垂線，和 C 圍成邊長 ' + q + ' 的正方形。兩股各去掉 ' + q + '，剩下的接起來就是斜邊：AC＋BC＝' + c + '＋' + q + '×2＝<b>' + (a + b) + '</b> 公分。',
          cm(a + b, [[c + q, '兩股各有一段 ' + q + '，要加兩次。', 'read'], [c, '兩股相加一定比斜邊長。', 'triineq'], [c - 2 * q, '是斜邊再加上兩段半徑，不是減掉。', 'calc']]), { i: i, c: c, q: q }, { svg: H.fig({ pt: p, circ: [['I', q]], seg: ['ABCA'], right: ['ACB'], len: [['AB', '' + c]], dot: 'I' }) });
        return H.Q('三角形 ABC 中，∠C＝90 度，AC＝' + a + ' 公分，BC＝' + b + ' 公分。內切圓的半徑是幾公分？', '斜邊是 √{' + a + '²＋' + b + '²}＝' + c + '，周長 ' + (a + b + c) + '，面積 ' + a * b / 2 + '。面積＝半徑×周長÷2，所以半徑是 ' + a * b / 2 + '×2÷' + (a + b + c) + '＝<b>' + q + '</b> 公分。',
          cm(q, [[c / 2, '斜邊的一半是外接圓的半徑，題目問內切圓。', 'center'], [q / 2, '面積公式有除以 2，倒回來要先乘 2。', 'areahf'], [2 * q, '這是內切圓的直徑，還要除以 2。', 'circr']]), { i: i, a: a, b: b }, { svg: H.fig({ pt: p, circ: [['I', q]], seg: ['ABCA'], right: ['ACB'], len: [['AC', '' + a], ['BC', '' + b]], dot: 'I' }) });
      } },
      { k: 'eq', d: 3, n: 2, f: function (r, H, i) {
        var k = H.ri(r, 2, 9), a = 6 * k, h = 3 * k + '√3', R = 2 * k + '√3', q = k + '√3', p = onC(['A', 'B', 'C'], [60, 60, 60], a / Math.sqrt(3), H.ri(r, 0, 119)); p.P = [0, 0]; p.d = mid(p.B, p.C);
        return H.Q('正三角形的外心、內心、重心都在同一點 P。正三角形 ABC 的邊長是 ' + a + ' 公分，它的' + (i ? '內切圓' : '外接圓') + '半徑是幾公分？（化成最簡根式）', '高（也是中線）是 √{' + a + '²−' + 3 * k + '²}＝' + H.exShow(h) + '。P 是重心，把高分成 2：1。' + (i ? '內切圓的半徑是 P 到邊的距離，占 1 份：<b>' + H.exShow(q) + '</b> 公分。' : '外接圓的半徑是 P 到頂點的距離，占 2 份：<b>' + H.exShow(R) + '</b> 公分。'),
          H.ex(i ? q : R, { suf: '公分', err: [i ? [R, '這是到頂點的距離，是外接圓的半徑。', 'center'] : [q, '這是到邊的距離，是內切圓的半徑。', 'center'], [h, '這是整條高，還要照 2：1 分。', 'centrd'], [H.simp('(' + h + ')/2'), 'P 不在高的一半，要照 2：1 分。', 'centrd']] }), { a: a, i: i },
          { svg: H.fig({ pt: p, circ: [['P', i ? 'd' : 'A']], seg: ['ABCA', i ? ['Pd', 'r'] : ['PA', 'r']], len: [['BC', '' + a]], dot: 'P' }) });
      } },
      { k: 'tf', d: 3, n: 1, f: function (r, H) {
        var T = ['直角三角形的外心在斜邊的中點', '鈍角三角形的內心在三角形裡面', '鈍角三角形的重心在三角形裡面'], F = ['內心到三角形三個頂點一樣遠', '外心到三角形三個邊都一樣遠', '重心到三角形三個頂點一樣遠', '重心把每條中線分成一樣長的兩段', '每個三角形的外心都在三角形裡面', '鈍角三角形的內心在三角形外面'], t = H.pick(r, T);
        var W = ['直角對的是直徑，所以直角三角形的外心在斜邊的中點。', '內切圓一定畫在三角形裡面，圓心也就在裡面。只有外心會跑到外面。', '三條中線都在三角形裡面，交點也就在裡面。只有外心會跑到外面。'][T.indexOf(t)];
        return H.Q('關於三角形的三個心，下面哪一句是對的？', W + '到三個頂點一樣遠的是外心，到三個邊一樣遠的是內心，重心把中線分成 2：1。',
          H.mce(t, H.shuffle(F, r).map(function (x) { return [x, /中線/.test(x) ? 'centrd' : 'center']; })), {});
      } },
      // ---------- 應用題 ----------
      { k: 'wPick', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var s = i ? ['三個營地 A、B、C 不在同一條直線上，要合用一座無線電塔。塔到三個營地的直線距離要一樣。', '塔要蓋在三角形 ABC 的哪一個心？', '外心', '「到三個頂點一樣遠」的是中垂線的交點，也就是 <b>外心</b>。'] : H.pick(r, [
          ['姊姊有一塊三角形的布，想剪出一塊最大的圓形杯墊，三個邊都剛好碰到。', '圓心要選在三角形的哪一個心？', '內心', '圓要碰到三個邊，圓心到三個邊就要一樣遠，是角平分線的交點 <b>內心</b>。'],
          ['小宇要用一條細線，把一塊厚薄一樣的三角形木板水平吊起來。', '細線要綁在三角形的哪一個心？', '重心', '綁在中線的交點才會平衡，不會往一邊歪，這個點叫 <b>重心</b>。']]);
        return H.Q(s[0] + s[1], s[3], H.mce(s[2], CEN.filter(function (x) { return x !== s[2]; }).map(function (x) { return [x, 'center']; })), { q: /營地/.test(s[0]) ? 'v' : /布/.test(s[0]) ? 's' : 'g' });
      } },
      { k: 'wBoard', d: 1, n: 2, src: 'tpl', f: function (r, H, i) {
        var g = H.ri(r, 7, 16), m = 3 * g, w = m * (0.5 + 0.25 * r()), p = spin({ A: G.on([0, 0], m, H.pick(r, [72, 78, 102, 108])), B: [-w, 0], C: [w, 0], D: [0, 0] }, H.ri(r, -40, 40));
        return H.Q('小安做了一個三角形的木頭吊飾，厚薄都一樣。她從頂點 A 量到 BC 的中點 D，長 ' + m + ' 公分。鉤子要裝在 AD 上，吊飾才會水平。鉤子離' + (i ? '中點 D' : '頂點 A') + ' 幾公分？', '要平衡，鉤子要裝在重心。重心把中線分成 2：1，靠頂點的比較長：' + (i ? m + '÷3＝<b>' + g : m + '÷3×2＝<b>' + 2 * g) + '</b> 公分。',
          cm(i ? g : 2 * g, [[m / 2, '重心不在中線的一半，是 2：1。', 'centrd'], i ? [2 * g, '這是離頂點 A 的距離。', 'read'] : [g, '這是離中點 D 的距離。', 'read']]), { m: m, i: i }, { svg: H.fig({ pt: p, seg: ['ABCA', 'AD'], tick: [['BD', 1], ['DC', 1]], len: [['AD', '' + m]] }) });
      } },
      { k: 'wFount', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, [[30, 40, 50], [36, 48, 60], [45, 60, 75], [50, 120, 130], [48, 64, 80], [40, 42, 58], [60, 80, 100], [14, 48, 50]]), sw = r() < 0.5, a = sw ? t[1] : t[0], b = sw ? t[0] : t[1], c = t[2], p = rtp(a, b, H.ri(r, 0, 359));
        return H.Q('公園裡有甲、乙、丙三棵大樹。從丙到甲的直路長 ' + a + ' 公尺，從丙到乙的直路長 ' + b + ' 公尺，兩條路互相垂直。噴水池要蓋在離三棵樹一樣遠的地方，離每棵樹幾公尺？', '離三個頂點一樣遠的是外心。直角三角形的外心在斜邊的中點，斜邊是 √{' + a + '²＋' + b + '²}＝' + c + '，一半是 <b>' + c / 2 + '</b> 公尺。',
          H.num(c / 2, { suf: '公尺', err: [[c, '這是甲到乙的距離，噴水池在中點，要除以 2。', 'circr'], [(a + b - c) / 2, '這是內切圓的半徑，那是到三個邊一樣遠。', 'center'], [(a + b) / 2, '斜邊要用畢氏定理算，不是直接相加。', 'pythadd']] }), { a: a, b: b },
          { svg: H.fig({ pt: p, nm: { A: '甲', B: '乙', C: '丙' }, seg: ['ABCA'], right: ['ACB'], len: [['AC', '' + a], ['BC', '' + b]], dot: 'ABC' }), setupOpts: ['√{' + a + '²＋' + b + '²}÷2', ['√{' + a + '²＋' + b + '²}', 'circr'], ['(' + a + '＋' + b + ')÷2', 'pythadd'], ['(' + a + '＋' + b + '−' + c + ')÷2', 'center']] });
      } },
      { k: 'wPav', d: 2, n: 2, src: 'tpl', f: function (r, H) {
        var t = H.pick(r, HE), q = t[3], per = t[0] + t[1] + t[2], S = q * per / 2, p = inPt(spin(G.sss(t[0], t[1], t[2]), H.ri(r, 0, 359)), ['A', 'B', 'C']);
        return H.Q('三條步道圍成一塊三角形草地，步道總長 ' + per + ' 公尺，草地面積 ' + S + ' 平方公尺。草地上要蓋一座涼亭，到三條步道一樣遠。涼亭離每條步道幾公尺？（步道的寬度不算）', '到三個邊一樣遠的是內心。從內心切成 3 個三角形，高都一樣，底加起來是 ' + per + '，所以高是 ' + S + '×2÷' + per + '＝<b>' + q + '</b> 公尺。',
          H.num(q, { suf: '公尺', err: [[q / 2, '三角形面積有除以 2，倒回來要先乘 2。', 'areahf'], [2 * q, '乘了兩次 2，再檢查一次。', 'calc'], [H.R(per, 3), '這是平均一條步道的長，不是涼亭到步道的距離。', 'read']] }), { t: t.slice(0, 3), per: per, S: S },
          { svg: H.fig({ pt: { A: p.A, B: p.B, C: p.C, P: p.I, d: p.D, e: p.E, f: p.F }, nm: { A: ' ', B: ' ', C: ' ', P: '涼亭' }, seg: ['ABCA', 'Pd-', 'Pe-', 'Pf-'], right: ['PdC', 'PeA', 'PfB'], dot: 'P' }), setupOpts: [S + '×2÷' + per, [S + '÷' + per, 'areahf'], [per + '÷3', 'center']] });
      } },
      { k: 'wRelic', d: 3, n: 1, src: 'tpl', f: function (r, H) {
        var n = 2 * H.ri(r, 5, 14), h = n / 2, R = n / Math.sqrt(2), B = H.ri(r, 55, 80), p = onC(['A', 'B', 'C'], [45, B, 135 - B], R, H.ri(r, 60, 110)); if (Math.abs(2 * B - 135) < 8) return null; p.o = [0, 0];
        return H.Q('考古隊找到一面圓形銅鏡，中心的記號磨掉了。隊員在鏡子邊緣取三點 A、B、C，量得 ∠BAC＝45 度，BC＝' + n + ' 公分。銅鏡的半徑是幾公分？（化成最簡根式）', '圓心 O 是三角形 ABC 的外心，∠BOC＝45×2＝90 度，OB＝OC。設半徑是 x，x²＋x²＝' + n + '²，x²＝' + n * n / 2 + '，x＝<b>' + H.exShow(h + '√2') + '</b> 公分。',
          H.ex(h + '√2', { suf: '公分', err: [['' + h, 'BC 不是直徑，因為 ∠BAC 不是 90 度。', 'semi'], ['' + n, 'BC 是弦，不是半徑。', 'chordd'], [n + '√2', '這是直徑，題目問半徑。', 'circr']] }), { n: n },
          { svg: H.fig({ pt: p, circ: [['o', R]], seg: ['ABCA'], ang: [['BAC', '45°']], len: [['BC', '' + n]] }) });
      } }
    ],
    lit: [{ id: 'g9a8-L1',
      ctx: { cap: '修復破掉的盤子', text: '家裡一個圓形的盤子破了，只剩下一大塊。姊姊想知道原來的盤子有多大，就在盤子的邊緣上取 A、B、C 三點，量得 AB＝AC＝15 公分，BC＝24 公分。', svg: H.fig({ pt: { o: [0, 0], A: [0, 12.5], B: [-12, 3.5], C: [12, 3.5] }, arc: [['o', 'C', 'B', 'k']], seg: ['ABCA'], tick: [['AB', 1], ['AC', 1]], len: [['BC', '24']], dot: 'ABC', label: '盤子的邊緣和 A、B、C 三點' }), src: '數字是假設的' },
      qs: [
        { q: '要找出盤子原來的圓心，應該畫三角形 ABC 的哪兩條線，再找交點？', d: 1, t: 'mc', opts: ['兩個邊的中垂線', '兩個角的平分線', '兩個邊上的中線', '兩個邊上的高'], ov: ['兩個邊的中垂線', '兩個角的平分線', '兩個邊上的中線', '兩個邊上的高'], a: 0, oe: [null, 'center', 'center', 'center'], why: 'A、B、C 都在盤子的邊緣，圓心到三點一樣遠，是外心。外心是 <b>兩個邊的中垂線</b> 的交點。', v: {} },
        { q: 'M 是 BC 的中點。A 到 M 是幾公分？', d: 2, t: 'num', a: H.R(9), suf: '公分', err: [[12, '這是 BM 的長，題目問 AM。', 'read'], [3, '要用畢氏定理，不是 15 直接減 12。', 'pythadd'], [81, '算出來的是平方，還要開根號。', 'pythag']], why: 'AB＝AC，所以 AM 垂直 BC。BM＝24÷2＝12，AM＝√{15²−12²}＝√{81}＝<b>9</b> 公分。', v: {} },
        { q: '原來的盤子直徑是幾公分？（提示：M 是 BC 的中點，圓心 O 在直線 AM 上。設半徑是 x 公分，OA 和 OB 都是 x，OM 是 x 減掉 AM。再看直角三角形 OBM。）', d: 3, svg: H.fig({ pt: { O: [0, 0], A: [0, 12.5], B: [-12, 3.5], C: [12, 3.5], M: [0, 3.5] }, circ: [['O', 12.5]], seg: ['ABCA', 'AO', ['OB', 'b']], right: ['OMB'], dot: 'OM', label: '盤子的外接圓，圓心 O 在 AM 的延長線上' }), t: 'num', a: H.R(25), suf: '公分', err: [[H.R(25, 2), '這是半徑，直徑還要乘 2。', 'circr'], [24, 'BC 沒有通過圓心，不是直徑。', 'chordd'], [8, '這是三角形 ABC 內切圓的直徑，盤子是外接圓。', 'center']], why: 'AM＝√{15²−12²}＝9，所以 OM＝x−9。直角三角形 OBM 用畢氏定理：x²＝(x−9)²＋12²。展開後 x² 消掉，18x＝225，半徑 x＝12.5，直徑是 <b>25</b> 公分。', v: {} }
      ] }]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
