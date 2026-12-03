/* 國一 七上 2-1 質數、倍數判別與質因數分解（C2 章節包，2026-12-03；格式 math/grade/G7_FORMAT.md、規格 G7_MATH_SPEC.md §5-5）
   程式題 45（d1 18／d2 18／d3 9）。數字全部原創；驗算 test/mg-verify/g7a5.js。 */
(function (MG) {
  'use strict';
  var H = MG.H;
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', LET = ['ᵃ', 'ᵇ', 'ᶜ'];
  function sup(n) { return String(n).replace(/-/g, '⁻').replace(/\d/g, function (c) { return SUP.charAt(+c); }); }
  function isP(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
  var PR = []; for (var z = 2; z < 100; z++) if (isP(z)) PR.push(z);
  function pw(p, e) { return e === 1 ? String(p) : p + sup(e); }
  // fs＝[[底數, 指數], …] → '2³×3²×5'（指數 0 的不寫）
  function pfs(fs) { return fs.filter(function (x) { return x[1] > 0; }).map(function (x) { return pw(x[0], x[1]); }).join('×'); }
  function val(fs) { return fs.reduce(function (s, x) { return s * Math.pow(x[0], x[1]); }, 1); }
  function factor(n) { var out = []; for (var p = 2; n > 1; p++) { var e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); } return out; }
  function expand(fs) { return fs.map(function (x) { var a = []; for (var j = 0; j < x[1]; j++) a.push(x[0]); return a.join('×'); }).join('×'); }
  function prod(xs) { return xs.reduce(function (s, x) { return s * x; }, 1); }
  // 從 ps 裡挑 k 個質數（由小到大），指數 lo～hi
  function draw(r, ps, k, lo, hi) { return H.shuffle(ps, r).slice(0, k).sort(function (a, b) { return a - b; }).map(function (p) { return [p, H.ri(r, lo, hi)]; }); }

  MG.unit({
    id: 'g7a5', pending: '待課本核對', e0: 'calc',
    cards: [
      { t: '質數：大於 1、只有 1 和自己兩個因數的數；因數超過兩個的叫合數。1 既不是質數，也不是合數。',
        ex: '7 的因數只有 1、7 → 質數。<br>51＝3×17、91＝7×13 → 都是<b>合數</b>（看起來很像質數，要小心）。',
        why: '1 只有「1」一個因數，不符合「剛好兩個因數」，所以兩邊都不算。' },
      { t: '篩法找 100 以內的質數：劃掉 1，再把 2、3、5、7 的倍數（自己留著）全部劃掉，剩下的就是質數。',
        ex: '100 以內的質數一共 <b>25 個</b>：2、3、5、7、11、13、17、19、23、29、31、37、41、43、47、53、59、61、67、71、73、79、83、89、97。',
        why: '100 以內的合數，一定有一個不超過 10 的質因數（11×11＝121 已經超過 100），所以篩到 7 就夠了。' },
      { t: '倍數判別：2、5 看個位；4 看末兩位；3、9 看各位數字和；11 看「奇數位數字和」與「偶數位數字和」的差。',
        ex: '5214：數字和 5＋2＋1＋4＝12 → 是 3 的倍數、不是 9 的倍數；末兩位 14 → 不是 4 的倍數；<br>從個位數起，奇數位 4＋2＝6、偶數位 1＋5＝6，差是 0 → <b>是 11 的倍數</b>（5214＝11×474）。',
        why: '10、100、1000 除以 9 都餘 1，所以一個數除以 9 的餘數，跟它的各位數字和除以 9 的餘數一樣；3 也是同樣的道理。' },
      { t: '標準分解式：把一個數寫成質數相乘，同一個底數寫成次方，底數由小到大排。',
        ex: '360÷2＝180、÷2＝90、÷2＝45、÷3＝15、÷3＝5 → 360＝2×2×2×3×3×5＝<b>2³×3²×5</b>。',
        why: '不管先除哪個質數，最後分解出來的質數都一樣，所以標準分解式只有一種。分解完記得乘回去檢查。' },
      { t: '由標準分解式找因數：2ᵃ×3ᵇ×5ᶜ 的因數個數是 (a＋1)×(b＋1)×(c＋1)；每個指數都是偶數的數，是完全平方數。',
        ex: '72＝2³×3²，正因數有 (3＋1)×(2＋1)＝<b>12</b> 個。<br>72 的 2 是 3 次方（奇數），再乘一個 2：72×2＝144＝2⁴×3²＝12²。',
        why: '每個因數是「2 取 0～3 個、3 取 0～2 個」配起來的：2 有 4 種取法、3 有 3 種，4×3＝12。' }
    ],
    // 學頁元件（U 包）：🧩 100 格篩法、🎞️ L 因數樹 → 標準分解式（前半）
    learn: [{ widget: 'sieve' }, { steps: 'L' }],
    gens: [
      // ---------- d1 ----------
      // 選出質數（6 個數，質數 2～4 個，至少一個陷阱 1／51／57／87／91）
      { k: 'prime', d: 1, n: 5, f: function (r, H) {
        var np = H.ri(r, 2, 4), nt = H.ri(r, 1, 2), comp = [];
        for (var x = 4; x <= 99; x++) if (!isP(x) && [51, 57, 87, 91].indexOf(x) < 0) comp.push(x);
        var c = H.shuffle(PR, r).slice(0, np).concat(H.shuffle([1, 51, 57, 87, 91], r).slice(0, nt), H.shuffle(comp, r).slice(0, 6 - np - nt)).sort(function (a, b) { return a - b; });
        var notes = c.filter(function (x) { return !isP(x); }).map(function (x) { if (x === 1) return '1 只有一個因數'; var p = factor(x)[0][0]; return x + '＝' + p + '×' + (x / p); });
        var o = H.set(c, isP); o.oe = c.map(function (x) { return isP(x) ? null : 'prime1'; });
        return H.Q('下面哪些是質數？（全部選出來）', '質數只有 1 和自己兩個因數：' + c.filter(isP).join('、') + ' 是質數。' + notes.join('、') + '，都不是質數。', o, { cand: c });
      } },
      // 是哪些數的倍數（2、3、4、5、9、11）
      { k: 'div', d: 1, n: 5, f: function (r, H) {
        var D = [2, 3, 4, 5, 9, 11], L = H.ri(r, 3, 5), m = H.pick(r, [6, 9, 11, 12, 15, 18, 22, 33, 36, 44, 45, 55, 66, 99]);
        var N = m * H.ri(r, Math.ceil(Math.pow(10, L - 1) / m), Math.floor((Math.pow(10, L) - 1) / m)), hit = D.filter(function (x) { return N % x === 0; });
        if (hit.length < 2 || hit.length > 5) return null;
        var ds = String(N).split('').map(Number), s = ds.reduce(function (a, b) { return a + b; }, 0), od = 0, ev = 0;
        ds.slice().reverse().forEach(function (x, j) { if (j % 2) ev += x; else od += x; });
        var o = H.set(D, function (x) { return N % x === 0; }); o.oe = D.map(function (x) { return N % x === 0 ? null : 'divrule'; });
        return H.Q('<b>' + N + '</b> 是下面哪些數的倍數？（全部選出來）',
          '個位 ' + (N % 10) + '（看 2、5）；末兩位 ' + String(N % 100 + 100).slice(1) + '（看 4）；數字和 ' + s + '（看 3、9）；奇數位和 ' + od + '、偶數位和 ' + ev + '，差 ' + Math.abs(od - ev) + '（看 11）。所以是 ' + hit.join('、') + ' 的倍數。',
          o, { N: N });
      } },
      // 標準分解式的指數（a、b、c）
      { k: 'pf', d: 1, n: 5, f: function (r, H, i) {
        var ps = [[2, 3, 5], [2, 3, 7], [2, 5, 7], [2, 3, 11], [3, 5, 7]][i], fs = ps.map(function (p) { return [p, H.ri(r, 1, p === 2 ? 5 : p === 3 ? 3 : 2)]; }), N = val(fs);
        if (N > 1000 || N < 60) return null;
        var es = fs.map(function (x) { return x[1]; });
        return H.Q(N + ' 的標準分解式寫成 ' + ps.map(function (p, j) { return p + LET[j]; }).join('×') + '，a、b、c 各是多少？',
          '一直除以質數：' + N + '＝' + (expand(fs) === pfs(fs) ? '' : expand(fs) + '＝') + '<b>' + pfs(fs) + '</b>。乘回去檢查：' + fs.map(function (x) { return Math.pow(x[0], x[1]); }).join('×') + '＝' + N + '。',
          H.nums(es, ['（a）', '（b）', '（c）'], { as: pfs(fs), err: [[H.tup(es[0] - 1, es[1], es[2]), '乘回去檢查：少除了一次 ' + ps[0] + '。', 'pfmiss']] }), { N: N, ps: ps });
      } },
      // 哪一個是標準分解式
      { k: 'pfmc', d: 1, n: 3, f: function (r, H) {
        var fs = draw(r, [2, 3, 5, 7], 3, 1, 2); fs[0][1] = H.ri(r, 2, 4);
        var N = val(fs); if (N > 3000) return null;
        var p = fs[0][0], e = fs[0][1], rest = pfs(fs.slice(1)), ok = pfs(fs);
        var comp = (p * p) + (e > 2 ? '×' + pw(p, e - 2) : '') + '×' + rest, exp = expand([fs[0]]) + '×' + rest;
        var miss = pfs([[p, e - 1]].concat(fs.slice(1))), rev = fs.slice().reverse().map(function (x) { return pw(x[0], x[1]); }).join('×');
        return H.Q(N + ' 的標準分解式是哪一個？', '標準分解式要：底數都是質數、同底數寫成次方、由小到大排，而且乘回去要等於 ' + N + '，所以是 ' + ok + '。',
          H.mce(ok, [[exp, 'pfcmp'], [comp, 'pfcmp'], [miss, 'pfmiss'], [rev, 'pfcmp']], String), { N: N });
      } },
      // ---------- d2 ----------
      // 填數字讓它是 9／11 的倍數（唯一解）
      { k: 'fill', d: 2, n: 6, f: function (r, H, i) {
        var m = i % 2 ? 11 : 9, L = H.ri(r, 4, 5), pos = H.ri(r, 0, L - 1), ds = [], j, ans, bad, s = 0;
        for (j = 0; j < L; j++) ds.push(j === 0 ? H.ri(r, 1, 9) : H.ri(r, 0, 9));
        for (j = 0; j < L; j++) if (j !== pos) s += ds[j];
        var sg = function (j) { return (L - 1 - j) % 2 === 0 ? 1 : -1; };   // 從個位起：奇數位＋、偶數位−
        if (m === 9) {
          ans = (9 - s % 9) % 9; if (ans < 1 || ans > 8) return null;   // 0 和 9 都可以時不唯一，不出
          bad = [ans + 3 <= 9 ? ans + 3 : ans - 3, '這樣各位數字和只是 3 的倍數，還不是 9 的倍數。', 'divrule'];
        } else {
          var A = 0; for (j = 0; j < L; j++) if (j !== pos) A += sg(j) * ds[j];
          ans = ((-A * sg(pos)) % 11 + 11) % 11; if (ans > 9 || (pos === 0 && ans === 0)) return null;
          var e = -1; for (j = 0; j <= 9; j++) if (j !== ans && (s + j) % 11 === 0 && (pos || j)) { e = j; break; }
          if (e < 0) return null;
          bad = [e, '11 的倍數不是看各位數字和，要看奇數位數字和與偶數位數字和的差。', 'divrule'];
        }
        ds[pos] = ans;
        var txt = ds.map(function (x, j) { return j === pos ? '□' : x; }).join(''), od = 0, ev = 0;
        ds.forEach(function (x, j) { if (sg(j) > 0) od += x; else ev += x; });
        var why = m === 9 ? '各位數字和要是 9 的倍數：其他數字加起來是 ' + s + '，' + s + '＋□ 要是 9 的倍數，所以 □＝<b>' + ans + '</b>（' + s + '＋' + ans + '＝' + (s + ans) + '）。'
          : '從個位數起，奇數位數字和與偶數位數字和的差要是 11 的倍數（0 也算）：□＝<b>' + ans + '</b> 時，奇數位和 ' + od + '、偶數位和 ' + ev + '，差 ' + Math.abs(od - ev) + '。';
        var v = ds.slice(); v[pos] = -1;
        return H.Q((L === 4 ? '四' : '五') + '位數 ' + txt + ' 是 ' + m + ' 的倍數，□ 裡的數字是多少？', why, H.num(ans, { err: [bad] }), { ds: v, m: m });
      } },
      // 由標準分解式算出原數
      { k: 'pfval', d: 2, n: 6, f: function (r, H) {
        var fs = draw(r, [2, 3, 5, 7, 11], H.ri(r, 2, 3), 1, 4), N = val(fs);
        if (N < 50 || N > 3000 || fs.every(function (x) { return x[1] < 2; })) return null;
        var bad = prod(fs.map(function (x) { return x[0] * x[1]; })), hi = fs.filter(function (x) { return x[1] > 1; })[0];   // 錯答提示用題目裡第一個有次方的底數
        return H.Q(pfs(fs) + ' 等於多少？', fs.filter(function (x) { return x[1] > 1; }).map(function (x) { return pw(x[0], x[1]) + '＝' + Math.pow(x[0], x[1]); }).join('、') + '，相乘：' + fs.map(function (x) { return Math.pow(x[0], x[1]); }).join('×') + '＝<b>' + N + '</b>。',
          H.num(N, { err: [[bad, '次方不是乘法：' + pw(hi[0], hi[1]) + '＝' + expand([hi]) + '，不是 ' + hi.join('×') + '。', 'powmul']].filter(function (x) { return x[0] !== N; }).concat([[N * fs[0][0], '多乘了一個 ' + fs[0][0] + '，數一數指數。', 'pfmiss']]) }), { fs: fs });
      } },
      // 哪些是因數（看指數）
      { k: 'isfac', d: 2, n: 6, f: function (r, H) {
        var fs = [[2, H.ri(r, 1, 3)], [3, H.ri(r, 1, 2)], [5, H.ri(r, 0, 1)]], N = val(fs), a = fs[0][1], b = fs[1][1], c = fs[2][1], divs = [], x;
        for (x = 2; x < N; x++) if (N % x === 0) divs.push(x);
        var non = [Math.pow(2, a + 1), Math.pow(3, b + 1), Math.pow(2, a + 1) * 3, 2 * Math.pow(3, b + 1), 7, 14, 21, Math.pow(5, c + 1), 11].filter(function (y, j, s) { return N % y !== 0 && s.indexOf(y) === j; });
        var nf = H.ri(r, 2, 4); if (a + b + c < 4 || divs.length < nf || non.length < 6 - nf) return null;
        var cand = H.shuffle(divs, r).slice(0, nf).concat(H.shuffle(non, r).slice(0, 6 - nf)).sort(function (p, q) { return p - q; });
        var o = H.set(cand, function (y) { return N % y === 0; }); o.oe = cand.map(function (y) { return N % y === 0 ? null : 'pfmiss'; });
        var show = function (y) { var f = factor(y); return y + (f.length === 1 && f[0][1] === 1 ? '' : '＝' + pfs(f)) + (N % y === 0 ? '（是）' : '（不是）'); };
        return H.Q('N＝' + pfs(fs) + '，下面哪些是 N 的因數？（全部選出來）', '因數的標準分解式裡，每個底數的指數都不能比 N 的大，也不能有 N 沒有的質數：' + cand.map(show).join('、') + '。', o, { N: N, cand: cand });
      } },
      // ---------- d3 ----------
      // 因數個數：偶數題填答、奇數題選擇；前 3 題給標準分解式，後 2 題給原數
      { k: 'nfac', d: 3, n: 5, f: function (r, H, i) {
        var fs = draw(r, [2, 3, 5, 7], H.ri(r, 2, 3), 1, 4), N = val(fs), es = fs.map(function (x) { return x[1]; });
        var cnt = prod(es.map(function (e) { return e + 1; })), pe = prod(es), se = es.reduce(function (s, e) { return s + e + 1; }, 0);
        if (N < 24 || N > (i < 3 ? 20000 : 1000) || cnt > 60) return null;
        var q = (i < 3 ? 'N＝' + pfs(fs) + '，N' : N) + ' 一共有幾個正因數？';
        var why = (i < 3 ? '' : N + '＝' + pfs(fs) + '。') + '每個因數是 ' + fs.map(function (x) { return x[0] + ' 取 0～' + x[1] + ' 個'; }).join('、') + '：' + es.map(function (e) { return '(' + e + '＋1)'; }).join('×') + '＝<b>' + cnt + '</b> 個。';
        if (i % 2 === 0) {
          var err = [[pe, '每個指數要先加 1 再相乘（取 0 個也是一種）。', 'pfmiss'], [se, '是相乘，不是相加。', 'calc']].filter(function (x) { return x[0] !== cnt; });
          return err.length ? H.Q(q, why, H.num(cnt, { err: err }), { N: N }) : null;
        }
        var o = H.mce(cnt, [[pe, 'pfmiss'], [se, 'calc'], [cnt - 2, 'read'], [cnt + es.length, 'calc']]);
        return o && o.opts.length >= 3 ? H.Q(q, why, o, { N: N }) : null;
      } },
      // 乘上最小正整數成完全平方數
      { k: 'sq', d: 3, n: 4, f: function (r, H) {
        var fs = draw(r, [2, 3, 5, 7], H.ri(r, 2, 3), 1, 4), N = val(fs), odd = fs.filter(function (x) { return x[1] % 2; }).map(function (x) { return x[0]; });
        var k = prod(odd); if (N > 2000 || k < 2 || k >= N) return null;
        var rad = prod(fs.map(function (x) { return x[0]; }));
        var err = [[rad, '指數已經是偶數的底數，不用再乘。', 'pfmiss'], [odd[0], '每個指數是奇數的質數都要補，不只一個。', 'read']].filter(function (x) { return x[0] !== k; });
        if (!err.length) return null;
        return H.Q(N + ' 乘上一個最小的正整數 k，會變成某個整數的平方（完全平方數）。k 是多少？',
          N + '＝' + pfs(fs) + '。完全平方數的標準分解式，每個指數都是偶數；指數是奇數的 ' + odd.join('、') + (odd.length > 1 ? ' 各' : ' ') + '要再乘一個：k＝<b>' + k + '</b>。' + N + '×' + k + '＝' + (N * k) + '＝' + Math.round(Math.sqrt(N * k)) + '²。',
          H.num(k, { err: err }), { N: N });
      } }
    ]
  });
})(typeof window !== 'undefined' ? window.MG : require('../grade.js'));
