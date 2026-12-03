/* 國一 七下 6-1 幾何符號與垂直（S-7-1、S-7-3）—— C8 章節包（2026-12-03，待課本核對；格式 math/grade/G7_FORMAT.md）。題目全部原創，驗算在 test/mg-verify/g7b12.js（另一種算法：照圖上的坐標算距離、角度，暴力列舉）。
   題數：程式題 40（d1 16／d2 16／d3 8）；素養題組由應用題作者 A4 另檔掛（MG.more）。圖不照比例的題目會寫明。 */
(function (MG) {
  'use strict';
  var H = MG.H, F = H.fmt, INK = H.INK, RED = '#d6336c', BLUE = '#1864ab';
  var f1 = function (v) { return v.toFixed(1); };
  function ln(a, b, st) { return '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" ' + (st || 'stroke="' + INK + '" stroke-width="2.5"') + '/>'; }
  function dot(p, lab, dx, dy, c) { return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="4" fill="' + (c || INK) + '"/>' + (lab ? H.txt(p[0] + (dx || 0), p[1] + (dy == null ? -12 : dy), lab, { fs: 16, c: c || INK }) : ''); }
  function head(at, dir) { var d = dir > 0 ? -12 : 12; return '<path d="M' + f1(at[0]) + ' ' + f1(at[1]) + ' l' + d + ' -6 v12 z" fill="' + INK + '"/>'; }
  // 直角記號：在 p 點，沿 u、v 兩個單位方向畫小方框
  function rt(p, u, v, s) { s = s || 12; var a = [p[0] + u[0] * s, p[1] + u[1] * s], b = [a[0] + v[0] * s, a[1] + v[1] * s], c = [p[0] + v[0] * s, p[1] + v[1] * s]; return '<path d="M' + f1(a[0]) + ' ' + f1(a[1]) + ' L' + f1(b[0]) + ' ' + f1(b[1]) + ' L' + f1(c[0]) + ' ' + f1(c[1]) + '" fill="none" stroke="' + RED + '" stroke-width="2"/>'; }
  var LETTERS = 'ABCDEFGHKMNPQRST';

  // 中垂線圖：AB 橫放，L 是 AB 的中垂線，P 在 L 上
  function perpFig(lab) {
    var A = [60, 150], B = [240, 150], M = [150, 150], P = [150, 40], b = '';
    b += ln([150, 18], [150, 182], 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"') + H.txt(162, 24, 'L', { fs: 16, c: RED, a: 'start' });
    b += ln(A, B) + ln(P, A, 'stroke="' + BLUE + '" stroke-width="2"') + ln(P, B, 'stroke="' + BLUE + '" stroke-width="2"') + rt(M, [1, 0], [0, -1]);
    b += ln([103, 144], [107, 156]) + ln([193, 144], [197, 156]);   // 等長記號
    b += dot(A, 'A', -10, 6) + dot(B, 'B', 12, 6) + dot(M, 'M', -12, 22) + dot(P, 'P', -14, -6);
    return H.svg(300, 200, b, lab || 'L 是 AB 的中垂線，P 在 L 上（圖不照比例）');
  }
  // 一直線上依序的點
  function rowFig(ls, lab) {
    var n = ls.length, gap = Math.min(80, 300 / (n - 1)), x0 = (380 - gap * (n - 1)) / 2, b = ln([14, 40], [366, 40]) + head([10, 40], -1) + head([370, 40], 1);
    for (var i = 0; i < n; i++) b += dot([x0 + i * gap, 40], ls[i], 0, 26);
    return H.svg(380, 80, b, lab || '一直線上依序有 ' + ls.split('').join('、') + ' 點');
  }

  MG.unit({
    id: 'g7b12', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '直線、射線、線段：直線兩端都無限延伸；射線一端停住、一端延伸；線段兩端都停住。',
        ex: '直線 AB 記作 A B 上面畫「↔」；射線 AB 記作「→」（A 是端點、往 B 的方向延伸）；線段 AB 記作上面畫一橫。<br>射線 AB 和射線 BA <b>不一樣</b>（端點不同），線段 AB 和線段 BA <b>是同一條</b>。',
        why: '名字的寫法跟圖長得一樣：箭頭畫在哪一邊，就表示往哪一邊無限延伸；射線一定把端點寫在前面。' },
      { t: '角寫成 ∠ABC（中間的字母是頂點）；三角形寫成 △ABC；兩條直線垂直寫成 L ⊥ M，交點叫垂足。',
        ex: '直線 AB ⊥ 直線 CD，交於 O：∠AOC＝∠BOC＝<b>90°</b>。如果 ∠BOE＝30°，E 在 ∠BOC 裡面，那麼 ∠COE＝90°−30°＝<b>60°</b>。',
        why: '垂直＝相交成直角，四個角都是 90°；把直角切成兩塊，兩塊加起來還是 90°。' },
      { t: '點到直線的距離：從點畫一條垂直於直線的線段，這條垂直線段的長就是距離。',
        ex: 'P 到直線 L 畫 PH ⊥ L（H 是垂足），P 到 L 的距離＝<b>PH 的長</b>；L 上其他點 A、B 連到 P 的 PA、PB 都比 PH 長。',
        why: '斜斜的線段是直角三角形的斜邊，斜邊一定比直角邊長，所以垂直的那條最短；距離指的就是最短的那條。' },
      { t: '中垂線：垂直而且平分一條線段的直線。中垂線上的任一點，到線段兩端一樣遠。',
        ex: 'L 是 AB 的中垂線、交 AB 於 M：AM＝MB、L ⊥ AB。P 在 L 上，PA＝7，那麼 PB＝<b>7</b>。',
        why: '沿著 L 對摺，A 剛好疊到 B，P 不動，所以 PA 疊到 PB，兩條一樣長。「垂直」和「平分」兩個條件缺一不可。',
        svg: perpFig('L 是 AB 的中垂線') }
    ],
    learn: [{ widget: 'perp' }, { widget: 'fold' }],
    gens: [
      // ---------- d1 ----------
      // 名稱：圖是直線／射線／線段
      { k: 'name', d: 1, n: 6, f: function (r, H, i) {
        var pr = ['AB', 'CD', 'PQ', 'MN', 'EF', 'RS'][i], kind = ['seg', 'ray', 'line'][i % 3], flip = r() < 0.5, Lx = 130, Rx = 250, y = 44;
        var lt = flip ? pr[1] : pr[0], rtl = flip ? pr[0] : pr[1], from = r() < 0.5 ? 'L' : 'R';   // 圖上左邊、右邊的字母；射線從哪一邊出發
        var stopL = kind === 'seg' || (kind === 'ray' && from === 'L'), stopR = kind === 'seg' || (kind === 'ray' && from === 'R');
        var b = ln([stopL ? Lx : 24, y], [stopR ? Rx : 356, y]) + (stopL ? '' : head([20, y], -1)) + (stopR ? '' : head([360, y], 1)) + dot([Lx, y], lt, 0, 28) + dot([Rx, y], rtl, 0, 28);
        var a = pr[0], c = pr[1], nm = { seg: '線段 ' + a + c, line: '直線 ' + a + c, ray: '射線 ' + (from === 'L' ? lt + rtl : rtl + lt) }, ans = nm[kind];
        var cand = ['線段 ' + a + c, '直線 ' + a + c, '射線 ' + a + c, '射線 ' + c + a].filter(function (s) { return s !== ans && !(kind === 'seg' && s === '線段 ' + c + a); });
        var why = { seg: '兩端都停在點上（沒有箭頭），是<b>線段</b>：' + ans + '。', line: '兩端都有箭頭、無限延伸，是<b>直線</b>：' + ans + '。', ray: '一端停在點 ' + ans[3] + '（端點）、另一端有箭頭，是<b>射線</b>，端點寫前面：' + ans + '。' }[kind];
        return H.Q('下圖畫的圖形經過 ' + a + '、' + c + ' 兩點，它的名稱是哪一個？', why,
          H.mce(ans, cand.map(function (s) { return [s, 'geosym']; })), { L: lt, R: rtl, stopL: stopL, stopR: stopR, a: a, c: c }, { svg: H.svg(380, 90, b, '經過 ' + a + '、' + c + ' 的圖形') });
      } },
      // 點到直線的距離是哪一條
      { k: 'dist', d: 1, n: 5, f: function (r, H, i) {
        var P = 'PQRST'[i], Ln = 'LMNLM'[i], pool = LETTERS.split('').filter(function (x) { return x !== P && x !== Ln; });
        var ls = H.shuffle(pool, r).slice(0, 4), foot = ls[0], px = H.ri(r, 120, 230), y = 150;
        var xs = [px], tries = 0;
        while (xs.length < 4 && tries++ < 200) { var x = H.ri(r, 30, 330); if (xs.every(function (u) { return Math.abs(u - x) >= 40; })) xs.push(x); }
        if (xs.length < 4) return null;
        var on = {}, b = ln([14, y], [366, y]) + head([10, y], -1) + head([370, y], 1) + H.txt(352, y - 10, Ln, { fs: 16, c: BLUE });
        ls.forEach(function (l, j) { on[l] = xs[j]; b += ln([px, 40], [xs[j], y], 'stroke="' + (j ? '#868e96' : INK) + '" stroke-width="2"') + dot([xs[j], y], l, 0, 26); });
        b += rt([px, y], [px < 300 ? 1 : -1, 0], [0, -1]) + dot([px, 40], P, 0, -10);
        return H.Q('下圖中，點 ' + P + ' 到直線 ' + Ln + ' 的距離是哪一條線段的長？',
          '點到直線的距離要用<b>垂直</b>的那一條（有直角記號）：' + P + foot + ' ⊥ ' + Ln + '，所以是線段 ' + P + foot + '；斜的線段都比它長。',
          H.mce('線段 ' + P + foot, ls.slice(1).map(function (l) { return ['線段 ' + P + l, 'perp']; })), { P: P, px: px, py: 40, y: y, on: on }, { svg: H.svg(380, 190, b, '點 ' + P + ' 和直線 ' + Ln) });
      } },
      // 垂直的角
      { k: 'ang', d: 1, n: 5, f: function (r, H, i) {
        var kind = i % 3, a = H.pick(r, [15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]), t = kind === 1 ? 90 - a : a;   // t＝∠BOE
        var O = [150, 105], rad = t * Math.PI / 180, E = [O[0] + 95 * Math.cos(rad), O[1] - 95 * Math.sin(rad)];
        var b = ln([40, 105], [260, 105]) + ln([150, 10], [150, 200]) + ln(O, E, 'stroke="' + BLUE + '" stroke-width="2.5"') + rt(O, [1, 0], [0, -1], 11);
        b += dot([40, 105], 'A', -12, 6) + dot([260, 105], 'B', 14, 6) + dot([150, 10], 'C', 14, 10) + dot([150, 200], 'D', 14, 4) + dot(O, 'O', -12, 20) + dot(E, 'E', 10, -6, BLUE);
        var giv = kind === 1 ? '∠COE' : '∠BOE', ask = ['∠COE', '∠AOE', '∠DOE'][kind], ans = kind ? 90 + a : 90 - a;
        var why = kind === 0 ? '∠BOC 是直角 90°：∠COE＝90°−' + a + '°＝<b>' + ans + '°</b>。' : kind === 1 ? '∠AOE＝∠AOC＋∠COE＝90°＋' + a + '°＝<b>' + ans + '°</b>。' : '∠DOE＝∠DOB＋∠BOE＝90°＋' + a + '°＝<b>' + ans + '°</b>。';
        var err = kind === 0 ? [[180 - a, '∠BOC 是直角 90°，不是平角 180°。', 'read'], [a, '兩個角加起來是 90°，不一定一樣大。', 'calc']] : [[90 - a, '' + ask + ' 比直角還大，要用加的。', 'read'], [180 - a, '' + ask + '＝直角＋' + giv + '。', 'calc']];
        return H.Q('如下圖，直線 AB ⊥ 直線 CD，交點是 O。' + giv + '＝' + a + '°，' + ask + ' 是幾度？', why,
          H.num(ans, { suf: '°', err: err }), { t: t, ask: ask }, { svg: H.svg(300, 215, b, '直線 AB 垂直直線 CD，交於 O') });
      } },
      // ---------- d2 ----------
      // 一直線上 n 點有幾條線段（或幾條直線）
      { k: 'count', d: 2, n: 6, f: function (r, H, i) {
        var n = [4, 5, 5, 6, 3, 4][i], kind = i === 2 || i === 5 ? 'line' : 'seg', ls = ['ABCD', 'PQRST', 'ABCDE', 'KLMNPQ', 'EFG', 'MNPQ'][i].slice(0, n);
        var segs = n * (n - 1) / 2, ans = kind === 'seg' ? segs : 1;
        var err = kind === 'seg' ? [[n - 1, '只數了相鄰兩點；不相鄰的兩點也可以當端點（例：' + ls[0] + ls[2] + '）。', 'read'], [n * (n - 1), '線段 ' + ls[0] + ls[1] + ' 和線段 ' + ls[1] + ls[0] + ' 是同一條，不能重複算。', 'geosym']]
          : [[segs, '這些點都在同一條直線上，任取兩點畫出的直線都是同一條。', 'geosym'], [n - 1, '直線兩端無限延伸，經過這些點的直線只有一條。', 'geosym']];
        return H.Q('一直線上依序有 ' + ls.split('').join('、') + ' 共 ' + n + ' 個點。以其中任兩點畫' + (kind === 'seg' ? '線段（兩點當端點）' : '直線') + '，一共可以畫出幾條不同的' + (kind === 'seg' ? '線段' : '直線') + '？',
          kind === 'seg' ? '每一點和後面的點配對：' + Array.from({ length: n - 1 }, function (_, j) { return n - 1 - j; }).join('＋') + '＝<b>' + segs + '</b> 條（線段 ' + ls[0] + ls[1] + ' 和 ' + ls[1] + ls[0] + ' 是同一條，不重複算）。' : '這 ' + n + ' 個點都在同一條直線上，經過任兩點的直線都是它，所以只有 <b>1</b> 條。',
          H.num(ans, { suf: '條', err: err }), { n: n, kind: kind }, { svg: rowFig(ls) });
      } },
      // 中垂線上的點到兩端等長
      { k: 'mid', d: 2, n: 5, f: function (r, H, i) {
        var kind = i % 3, m = H.ri(r, 3, 9), a = H.ri(r, m + 1, m + 9); if (a === 2 * m) return null;
        var head = '如下圖，直線 L 是線段 AB 的中垂線，交 AB 於 M，P 是 L 上一點。';
        if (kind === 0) return H.Q(head + 'AB＝' + 2 * m + ' 公分、PA＝' + a + ' 公分，PB 是多少公分？', '中垂線上的點到 A、B 一樣遠：PB＝PA＝<b>' + a + '</b> 公分（AB 的長用不到）。',
          H.num(a, { suf: '公分', err: [[2 * m, '這是 AB 的長；P 在中垂線上，PB 和 PA 一樣長。', 'read'], [m, '這是 AM 的長，不是 PB。', 'read']].filter(function (x) { return x[0] !== a; }) }), { kind: kind, a: a, m: m }, { svg: perpFig() });
        if (kind === 1) return H.Q(head + 'PA＝' + a + ' 公分、AB＝' + 2 * m + ' 公分，AM 是多少公分？', '中垂線會<b>平分</b> AB：AM＝' + 2 * m + '÷2＝<b>' + m + '</b> 公分。',
          H.num(m, { suf: '公分', err: [[2 * m, '這是整條 AB；中垂線把 AB 平分成兩半。', 'read'], [a, 'PA 是斜的那條，不是 AM。', 'perp']] }), { kind: kind, a: a, m: m }, { svg: perpFig() });
        var ans = 2 * a + 2 * m;
        return H.Q(head + 'PA＝' + a + ' 公分、AM＝' + m + ' 公分，△PAB 的周長是多少公分？', 'PB＝PA＝' + a + '（中垂線上的點到兩端等長），AB＝2×AM＝' + 2 * m + '：周長＝' + a + '＋' + a + '＋' + 2 * m + '＝<b>' + ans + '</b> 公分。',
          H.num(ans, { suf: '公分', err: [[2 * a + m, 'AB 是 AM 的 2 倍，不是 AM。', 'read'], [a + 2 * m, 'PB 和 PA 一樣長，也要算進去。', 'calc']] }), { kind: kind, a: a, m: m }, { svg: perpFig() });
      } },
      // 同一條嗎（射線、線段、直線的寫法）
      { k: 'same', d: 2, n: 5, f: function (r, H, i) {
        var ls = ['ABCD', 'PQRST', 'EFGH', 'KLMNP', 'ABCDE'][i], n = ls.length, kind = ['ray', 'seg', 'line', 'ray', 'seg'][i], ask, ans, wrong;
        var L = function (j) { return ls.charAt(j); };
        if (kind === 'ray') {
          var j = H.ri(r, 0, n - 1), s = j <= 1 ? 1 : j >= n - 2 ? -1 : (r() < 0.5 ? 1 : -1), side = [];
          for (var k = j + s; k >= 0 && k < n; k += s) side.push(k);
          if (side.length < 2) return null;
          var Y = side[H.ri(r, 0, side.length - 1)], Z = H.pick(r, side.filter(function (x) { return x !== Y; })), W = j - s >= 0 && j - s < n ? j - s : null;
          ask = '射線 ' + L(j) + L(Y); ans = '射線 ' + L(j) + L(Z);
          wrong = [['射線 ' + L(Y) + L(j), 'geosym'], [W == null ? '射線 ' + L(Z) + L(j) : '射線 ' + L(j) + L(W), 'geosym'], ['線段 ' + L(j) + L(Y), 'geosym'], ['直線 ' + L(Y) + L(j), 'geosym']];
        } else if (kind === 'seg') {
          var p = H.ri(r, 0, n - 2), q = H.ri(r, p + 1, n - 1), o = H.pick(r, Array.from({ length: n }, function (_, x) { return x; }).filter(function (x) { return x !== p && x !== q; }));
          ask = '線段 ' + L(p) + L(q); ans = '線段 ' + L(q) + L(p);
          wrong = [['射線 ' + L(p) + L(q), 'geosym'], ['直線 ' + L(p) + L(q), 'geosym'], ['線段 ' + L(p) + L(o), 'read']];
        } else {
          var two = H.shuffle(Array.from({ length: n }, function (_, x) { return x; }), r).slice(0, 4);
          ask = '直線 ' + L(Math.min(two[0], two[1])) + L(Math.max(two[0], two[1])); var z1 = L(two[2]), z2 = L(two[3]);
          ans = '直線 ' + z1 + z2; wrong = [['線段 ' + z1 + z2, 'geosym'], ['射線 ' + z1 + z2, 'geosym'], ['射線 ' + z2 + z1, 'geosym']];
        }
        var why = { ray: '射線要<b>端點一樣、方向一樣</b>：' + ask + ' 從 ' + ask[3] + ' 出發往 ' + ask[4] + ' 那一邊延伸，' + ans + ' 也是從 ' + ans[3] + ' 出發、往同一邊，所以是同一條。', seg: '線段只看兩個端點，順序倒過來還是同一條：' + ask + '＝' + ans + '。', line: '這些點都在同一條直線上，用其中任兩點都能叫它：' + ask + '＝' + ans + '。' }[kind];
        return H.Q('如下圖，一直線上依序有 ' + ls.split('').join('、') + ' 點。下列哪一個和「' + ask + '」是同一個圖形？', why,
          H.mce(ans, wrong), { pts: ls, ask: ask }, { svg: rowFig(ls) });
      } },
      // ---------- d3 ----------
      // 三角形＋中垂線：△ABD 的周長
      { k: 'tri', d: 3, n: 3, f: function (r, H, i) {
        var p = H.ri(r, 4, 12), q = H.ri(r, p + 2, p + 8), s = H.ri(r, Math.max(q - p + 2, 6), p + q - 2);
        var ax = (p * p - q * q + s * s) / (2 * s), ay = Math.sqrt(p * p - ax * ax); if (!(ay > 0.35 * s) || ax < 0) return null;
        var k = Math.min(240 / s, 160 / ay), B = [30, 20 + ay * k], C = [30 + s * k, B[1]], A = [30 + ax * k, 20], Mx = 30 + s * k / 2, t = (Mx - A[0]) / (C[0] - A[0]), D = [Mx, A[1] + t * (C[1] - A[1])];
        var b = '<polygon points="' + [A, B, C].map(function (u) { return f1(u[0]) + ',' + f1(u[1]); }).join(' ') + '" fill="#f8f9fa" stroke="' + INK + '" stroke-width="2.5"/>';
        b += ln([Mx, B[1] + 14], [Mx, D[1] - 16], 'stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="8 6"') + ln(B, D, 'stroke="' + BLUE + '" stroke-width="2.5"') + rt([Mx, B[1]], [1, 0], [0, -1], 10);
        b += dot(A, 'A', 0, -8) + dot(B, 'B', -12, 6) + dot(C, 'C', 12, 6) + dot(D, 'D', 14, -4) + dot([Mx, B[1]], 'M', 0, 22) + H.txt(Mx - 7, D[1] - 14, 'L', { fs: 15, c: RED, a: 'end' });
        var fig = H.svg(Math.ceil(C[0] + 40), Math.ceil(B[1] + 32), b, '三角形 ABC，L 是 BC 的中垂線，交 AC 於 D');
        var head = '如下圖，△ABC 中，直線 L 是 BC 的中垂線，交 AC 於 D，連接 BD。';
        if (i < 2) return H.Q(head + 'AB＝' + p + ' 公分、AC＝' + q + ' 公分、BC＝' + s + ' 公分，△ABD 的周長是多少公分？',
          'D 在 BC 的中垂線上，所以 DB＝DC。△ABD 的周長＝AB＋AD＋DB＝AB＋AD＋DC＝AB＋AC＝' + p + '＋' + q + '＝<b>' + (p + q) + '</b> 公分（BC 用不到）。',
          H.num(p + q, { suf: '公分', err: [[p + q + s, '周長是 AB＋AD＋DB，沒有 BC；把 DB 換成 DC 就好。', 'read'], [p + s, 'AD＋DB＝AD＋DC＝AC，不是 BC。', 'calc']].filter(function (x) { return x[0] !== p + q; }) }), { kind: 0, p: p, q: q, s: s }, { svg: fig });
        var per = p + q;
        return H.Q(head + '△ABD 的周長是 ' + per + ' 公分，AB＝' + p + ' 公分、BC＝' + s + ' 公分，AC 是多少公分？',
          'DB＝DC，所以 △ABD 的周長＝AB＋AD＋DC＝AB＋AC。AC＝' + per + '−' + p + '＝<b>' + q + '</b> 公分。',
          H.num(q, { suf: '公分', err: [[per - s, 'BC 用不到：周長＝AB＋AC。', 'read'], [per + p, '要用減的：AC＝周長−AB。', 'calc']].filter(function (x) { return x[0] > 0 && x[0] !== q; }) }), { kind: 1, per: per, p: p, s: s }, { svg: fig });
      } },
      // 中垂線＋一元一次方程式
      { k: 'eq', d: 3, n: 2, f: function (r, H) {
        var x = H.ri(r, 2, 9), a1 = H.ri(r, 1, 4), a2 = H.ri(r, a1 + 1, a1 + 4), b1 = H.ri(r, -5, 12), b2 = a1 * x + b1 - a2 * x, ans = a1 * x + b1;
        if (ans < 5 || ans > 45 || ans === x || !b1 || !b2) return null;
        var ex = function (a, c) { return '(' + H.linText([a, c], ['x']).replace(/ /g, '') + ')'; };
        return H.Q('如下圖，直線 L 是線段 AB 的中垂線，P 是 L 上一點。如果 PA＝' + ex(a1, b1) + ' 公分、PB＝' + ex(a2, b2) + ' 公分，PA 是多少公分？',
          '中垂線上的點到兩端等長：' + ex(a1, b1).slice(1, -1) + '＝' + ex(a2, b2).slice(1, -1) + '，解得 x＝' + x + '。PA＝' + a1 + '×' + x + (b1 < 0 ? '−' + (-b1) : '＋' + b1) + '＝<b>' + ans + '</b> 公分（代進 PB 也是 ' + ans + '）。',
          H.num(ans, { suf: '公分', err: [[x, '這是 x；題目問的是 PA 的長，要再代回去。', 'setx']] }), { a1: a1, b1: b1, a2: a2, b2: b2 }, { svg: perpFig('L 是 AB 的中垂線，P 在 L 上') });
      } },
      // 點到直線距離最短：PQ 不可能多長
      { k: 'far', d: 3, n: 3, f: function (r, H, i) {
        var d = [6, 9, 12][i] + H.ri(r, 0, 2), ans = H.ri(r, 2, d - 1);
        return H.Q('點 P 到直線 L 的距離是 ' + d + ' 公分，Q 是直線 L 上的任意一點。線段 PQ 的長<b>不可能</b>是多少公分？',
          '點到直線的距離是 P 和 L 上所有點連線中<b>最短</b>的（垂直的那條）。所以 PQ ≥ ' + d + '：Q 剛好是垂足時 PQ＝' + d + '，其他時候更長；PQ 不可能是 <b>' + ans + '</b> 公分。',
          H.mce(ans, [[d, 'perp'], [d + H.ri(r, 1, 3), 'perp'], [d + H.ri(r, 4, 9), 'perp'], [2 * d, 'perp']], function (x) { return x + ' 公分'; }), { d: d });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
