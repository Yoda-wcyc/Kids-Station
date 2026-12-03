/* social7/s7-ui.js — 🌏 國一社會的畫面元件（G7_SOCIAL_SPEC §4-2；S0）：四種圖表、時間軸排序、題組材料框、史料框、一題的作答區。window.S7UI。
   - chartSVG(chart)：climate 氣候圖（雨量柱＝左軸 mm、氣溫折線＝右軸 °C）／pyramid 人口金字塔（男左女右）／bar／line；圖下一律寫出處與資料年份，數字可以點開看表。純字串，Node 也能跑。
   - blockHTML(b)：材料區塊（國語閱讀的區塊照 ZhReading.blockHTML；另加 src 史料框、chart、map）。matHTML(set)：題組材料。
   - mountQ(box, q, o)：一題的作答區（地圖題交給 Geo.mount；時間軸 tl 自己畫；mc／tf／order／match／chart 用 QuizKit）。
       o＝{ feedback: 答完馬上看對錯, seed: 洗牌種子, toast(字), onAnswer(對錯) }；回傳 { answer(對錯)（測試用：直接當成答完） }。
   - 時間軸：等距格位（不照年份比例，免得洩漏年代差距）；點卡片＝放進第一個空格，拖卡片＝放到指定格，點格子裡的卡＝拿回來；答完才顯示年份。窄畫面改直向（CSS）。 */
(function (root) {
  'use strict';
  var S7 = root.S7 || (typeof require === 'function' ? require('./s7-core.js') : null);
  var QK = root.QuizKit || (typeof require === 'function' ? require('../quizkit.js') : null);
  var ZR = root.ZhReading || (typeof require === 'function' ? require('../chinese/reading-core.js') : null);
  var esc = QK.esc;

  // ---------- 圖表 ----------
  var PAL = ['#2b8fd6', '#ff8a3d', '#2fb36d', '#8350d6'], RAIN = '#2b8fd6', TEMP = '#e5484d', MALE = '#2b8fd6', FEM = '#e05656';
  var W = 500, H = 300, PL = 56, PR = 52, PT = 34, PB = 44;   // W、PB 每張圖重設：窄螢幕（< 480）W 改 360，圖放滿寬時字跟原本差不多大；x 軸字疊到要兩排時 PB 加高
  function narrow() { return typeof root.innerWidth === 'number' && root.innerWidth > 0 && root.innerWidth < 480; }
  function tw(s, fs) { return Array.from(String(s)).reduce(function (a, ch) { return a + (ch.charCodeAt(0) > 255 ? fs : fs * 0.6); }, 0); }
  // x 軸的字：跟同一排前一個字疊到就改寫在下一排（最多 3 排），PB 跟著加高；要在 yAxis 之前呼叫
  function xLabels(labs, xs, fs) {
    var ends = [], rows = 1, row = labs.map(function (l, i) { var w = tw(l, fs), r = 0; while (r < 2 && ends[r] != null && xs[i] - w / 2 < ends[r] + 4) r++; ends[r] = xs[i] + w / 2; rows = Math.max(rows, r + 1); return r; });
    PB = 44 + (rows - 1) * (fs + 3);
    return function () { return labs.map(function (l, i) { return txt(xs[i], H - PB + 18 + row[i] * (fs + 3), l, { fs: fs }); }).join(''); };
  }
  // x 是數字開頭、由小到大（例 2019 年、2020 年、2024 年）→ 回傳數字（折線圖照比例放）；有一個不是就 null（照類別等距）
  function numX(x) { var v = x.map(function (l) { var m = /^\s*(-?\d+(?:\.\d+)?)/.exec(l); return m ? +m[1] : NaN; }); return x.length > 1 && v.every(function (a, i) { return isFinite(a) && (!i || a > v[i - 1]); }) ? v : null; }
  function nice(lo, hi) {   // 刻度：0（或負的）到 hi，5 格左右
    if (hi <= lo) hi = lo + 1;
    var raw = (hi - lo) / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), st = [1, 2, 2.5, 5, 10].map(function (k) { return k * p; }).filter(function (s) { return s >= raw; })[0];
    var a = Math.floor(lo / st) * st, b = Math.ceil(hi / st) * st, t = [];
    for (var v = a; v <= b + st / 2; v += st) t.push(+v.toFixed(6));
    return { lo: a, hi: b, t: t };
  }
  function txt(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 13) + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.c || '#344150') + '"' + (o.w ? ' font-weight="' + o.w + '"' : '') + '>' + esc(s) + '</text>'; }
  function ln(a, b, c, d, col, w, dash) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + (col || '#c9bfae') + '" stroke-width="' + (w || 1) + '"' + (dash ? ' stroke-dasharray="4 4"' : '') + '/>'; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function yAxis(sc, side, unit, col) {   // 左（side 0）或右（1）軸
    var x = side ? W - PR : PL, f = function (v) { return r1(PT + (sc.hi - v) / (sc.hi - sc.lo) * (H - PT - PB)); }, s = '';
    sc.t.forEach(function (v) { var y = f(v); if (!side) s += ln(PL, y, W - PR, y, '#eee5d3'); s += txt(side ? x + 6 : x - 6, y + 4, String(v), { a: side ? 'start' : 'end', c: col }); });
    s += txt(side ? W - 6 : 6, PT - 14, unit, { a: side ? 'end' : 'start', c: col, w: 700 });
    return { s: s, f: f };
  }
  function legend(items) { var x = PL; return items.map(function (it) { var s = '<rect x="' + x + '" y="' + (H - 16) + '" width="14" height="10" fill="' + it[1] + '"/>' + txt(x + 18, H - 7, it[0], { a: 'start', fs: 12 }); x += 30 + Array.from(it[0]).length * 12; return s; }).join(''); }
  function bars(c) {
    var n = c.x.length, k = c.s.length, all = [].concat.apply([], c.s.map(function (s) { return s.v; })), cw = (W - PL - PR) / n, fs = n > 8 ? 11 : 13, num = c.type === 'line' && numX(c.x);
    var ins = num && Math.min(cw / 2, Math.max(tw(c.x[0], fs), tw(c.x[n - 1], fs)) / 2 + 4);   // 照比例：頭尾的字不超出圖
    var xs = c.x.map(function (_, i) { return num ? r1(PL + ins + (num[i] - num[0]) / (num[n - 1] - num[0]) * (W - PL - PR - 2 * ins)) : r1(PL + (i + 0.5) * cw); }), xl = xLabels(c.x, xs, fs);
    var sc = nice(Math.min(0, Math.min.apply(null, all)), Math.max.apply(null, all)), A = yAxis(sc, 0, c.unit), out = A.s;
    if (c.type === 'bar') c.x.forEach(function (lab, i) {
      var x0 = PL + i * cw;
      c.s.forEach(function (s, j) { var bw = cw * 0.7 / k, bx = x0 + cw * 0.15 + j * bw, y = A.f(Math.max(0, s.v[i])), y0 = A.f(Math.min(0, s.v[i])); out += '<rect x="' + r1(bx) + '" y="' + y + '" width="' + r1(bw - 2) + '" height="' + r1(Math.max(1, y0 - y)) + '" fill="' + PAL[j] + '"/>'; });
    });
    out += xl();
    if (c.type === 'line') c.s.forEach(function (s, j) { var pts = s.v.map(function (v, i) { return xs[i] + ',' + A.f(v); }); out += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + PAL[j] + '" stroke-width="3"/>' + pts.map(function (p) { var xy = p.split(','); return '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="4" fill="' + PAL[j] + '"/>'; }).join(''); });
    out += ln(PL, A.f(0), W - PR, A.f(0), '#8a7d63', 2);
    return out + (k > 1 || c.s[0].n ? legend(c.s.map(function (s, j) { return [s.n, PAL[j]]; })) : '');
  }
  function climate(c) {
    var sr = nice(0, Math.max.apply(null, c.r)), lo = Math.min.apply(null, c.t), st = nice(Math.min(0, Math.floor(lo / 5) * 5), Math.max.apply(null, c.t));
    var A = yAxis(sr, 0, '雨量 mm', RAIN), B = yAxis(st, 1, '氣溫 °C', TEMP), cw = (W - PL - PR) / 12, out = A.s + B.s, pts = [];
    for (var i = 0; i < 12; i++) {
      var x0 = PL + i * cw, y = A.f(c.r[i]);
      out += '<rect x="' + r1(x0 + cw * 0.18) + '" y="' + y + '" width="' + r1(cw * 0.64) + '" height="' + r1(A.f(0) - y) + '" fill="' + RAIN + '" opacity=".75"/>' + txt(r1(x0 + cw / 2), H - PB + 18, (i + 1) + (W < 500 ? '' : '月'), { fs: 11 });   // 窄的圖一格放不下「12月」：只寫數字，軸尾寫「月」
      pts.push(r1(x0 + cw / 2) + ',' + B.f(c.t[i]));
    }
    out += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + TEMP + '" stroke-width="3"/>' + pts.map(function (p) { var xy = p.split(','); return '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="4" fill="' + TEMP + '"/>'; }).join('');
    return out + (W < 500 ? txt(W - PR + 4, H - PB + 18, '月', { a: 'start', fs: 11 }) : '') + ln(PL, A.f(0), W - PR, A.f(0), '#8a7d63', 2) + txt(W / 2, 18, c.st, { w: 800, fs: 15 }) + legend([['雨量', RAIN], ['氣溫', TEMP]]);
  }
  function pyramid(c) {
    var n = c.lv.length, mx = Math.max.apply(null, c.m.concat(c.f)), sc = nice(0, mx), mid = W / 2, half = (W - 2 * 40) / 2 - 34, rh = (H - PT - PB) / n, out = '';
    var X = function (v) { return r1(v / sc.hi * half); };
    for (var i = 0; i < n; i++) {   // lv 第一個（最年輕）畫在最下面
      var y = r1(H - PB - (i + 1) * rh), h = r1(rh - 2);
      out += '<rect x="' + r1(mid - 34 - X(c.m[i])) + '" y="' + y + '" width="' + X(c.m[i]) + '" height="' + h + '" fill="' + MALE + '"/>' +
        '<rect x="' + r1(mid + 34) + '" y="' + y + '" width="' + X(c.f[i]) + '" height="' + h + '" fill="' + FEM + '"/>' + (n <= 12 || i % 2 === 0 ? txt(mid, r1(y + h / 2 + 4), c.lv[i], { fs: n > 12 ? 11 : 12 }) : '');
    }
    sc.t.forEach(function (v) { if (!v) return; out += txt(r1(mid - 34 - X(v)), H - PB + 16, String(v), { fs: 11 }) + txt(r1(mid + 34 + X(v)), H - PB + 16, String(v), { fs: 11 }); });
    return out + txt(mid - 40, 18, '男', { w: 800, c: MALE, a: 'end' }) + txt(mid + 40, 18, '女', { w: 800, c: FEM, a: 'start' }) + txt(W - 6, 18, c.unit, { a: 'end', fs: 12 });
  }
  function table(c) {
    var head, rows;
    if (c.type === 'climate') { head = ['月', '氣溫（°C）', '雨量（mm）']; rows = c.t.map(function (v, i) { return [(i + 1) + '月', v, c.r[i]]; }); }
    else if (c.type === 'pyramid') { head = ['年齡', '男（' + c.unit + '）', '女（' + c.unit + '）']; rows = c.lv.map(function (l, i) { return [l, c.m[i], c.f[i]]; }); }
    else { head = [''].concat(c.s.map(function (s) { return s.n + '（' + c.unit + '）'; })); rows = c.x.map(function (l, i) { return [l].concat(c.s.map(function (s) { return s.v[i]; })); }); }
    return '<details class="s7-tab"><summary>📋 看數字</summary><div class="zr-tw"><table><thead><tr>' + head.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (v) { return '<td>' + esc(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
  }
  var ALT = { climate: '氣候圖', pyramid: '人口金字塔', bar: '長條圖', line: '折線圖' };
  function chartSVG(c) {
    W = narrow() ? 360 : 500; PB = 44;
    var body = c.type === 'climate' ? climate(c) : c.type === 'pyramid' ? pyramid(c) : bars(c);
    return '<figure class="s7-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc((ALT[c.type] || '圖表') + (c.st ? '：' + c.st : '') + '（數字可以點下面的「看數字」）') + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + body + '</svg>' +
      '<figcaption>資料：' + esc(c.from) + '（' + esc(c.y) + '）</figcaption>' + table(c) + '</figure>';
  }

  // ---------- 材料、圖 ----------
  // 地圖：社會的圖地名去掉括號（short）；窄螢幕字放大到圖縮小後還有 11.5px 左右（fz；圖放滿寬時 375 寬約 1.3 倍）
  function geoOpt() { var w = root.innerWidth; return { short: true, fz: narrow() ? r1(Math.max(1, 11.5 / (12 * Math.min(w, 500) / 500))) : 1 }; }
  function geoFig(f) { var G = root.Geo; if (!G) return ''; G.css(); return '<div class="geo-fig">' + G.figSVG({ type: 'mc', fig: f }, {}, false, geoOpt()) + '</div>'; }
  function figHTML(f) { return !f ? '' : f.chart ? chartSVG(f.chart) : S7.isGeoFig(f) ? geoFig(f) : ''; }
  function blockHTML(b) {
    if (b && typeof b === 'object' && b.src != null) return '<figure class="s7-src"><blockquote>' + esc(b.src) + '</blockquote><figcaption>' + (b.orig ? '原文・' : '') + esc(b.from) + '</figcaption></figure>';
    if (b && typeof b === 'object' && b.chart) return chartSVG(b.chart);
    if (b && typeof b === 'object' && b.map) return geoFig(b.map);
    return ZR.blockHTML(b);
  }
  function matHTML(set) { return '<div class="s7-mat" tabindex="0" aria-label="題組材料">' + (set.mat || []).map(blockHTML).join('') + '</div>'; }

  // ---------- 時間軸（order + tl） ----------
  function tlHTML(q, st, o) {
    var n = q.items.length, rv = o.done && o.feedback, used = {};
    st.at.forEach(function (v) { if (v != null) used[v] = 1; });
    var slots = st.at.map(function (v, k) {
      var c = rv ? (v === k ? ' ok' : ' no') : '';
      return '<li class="s7-slot' + c + '" data-tl-slot="' + k + '"><span class="s7-no">' + (k + 1) + '</span>' +
        (v != null ? '<button type="button" class="chip on" data-tl-back="' + k + '"' + (o.done ? ' disabled' : '') + '>' + esc(S7.itemText(q.items[v])) + '</button>' : '<span class="s7-empty">放這裡</span>') +
        (rv ? '<b class="s7-year">' + esc(q.items[k].y) + '</b>' : '') + '</li>';
    }).join('');
    var pool = st.pool.filter(function (i) { return !used[i]; }).map(function (i) { return '<button type="button" class="chip" data-tl-card="' + i + '">' + esc(S7.itemText(q.items[i])) + '</button>'; }).join('');
    return '<div class="s7-tl"><p class="muted s7-tlh">早 ⟶ 晚：把卡片拖到時間軸的格子（或點卡片，依序放進空格；點格子裡的卡可以拿回來）。</p><ol class="s7-axis">' + slots + '</ol>' +
      (o.done ? (rv && !st.right ? '<p class="s7-tlfix">正確順序：' + q.items.map(function (x) { return esc(x.t) + '（' + esc(x.y) + '）'; }).join(' → ') + '</p>' : '')
        : '<div class="pool s7-pool">' + (pool || '<span class="muted">都放好了，按「確定」</span>') + '</div><div class="qk-row"><button type="button" class="btn" data-tl-reset="1">↩ 重來</button><button type="button" class="btn primary" data-tl-ok="1"' + (st.at.some(function (v) { return v == null; }) ? ' disabled' : '') + '>✅ 確定</button></div>') + '</div>';
  }
  function tlMount(box, q, o) {
    var n = q.items.length, st = { at: [], pool: S7.shuffle(Array.from({ length: n }, function (_, i) { return i; }), S7.rng(o.seed || q.id)), right: false }, drag = null, skip = false;
    for (var i = 0; i < n; i++) st.at.push(null);
    if (st.pool.every(function (v, k) { return v === k; })) st.pool.reverse();
    function paint() { box.innerHTML = tlHTML(q, st, o); }
    function place(i, k) { var j = st.at.indexOf(i); if (j >= 0) st.at[j] = null; if (k == null) k = st.at.indexOf(null); if (k < 0) return; st.at[k] = i; }
    function finish(ok) { if (o.done) return; o.done = true; st.right = ok == null ? st.at.every(function (v, k) { return v === k; }) : !!ok; paint(); if (o.onAnswer) o.onAnswer(st.right); }
    box.onclick = function (e) {
      if (o.done) return; if (skip) { skip = false; return; }
      var t = e.target.closest('button'); if (!t || t.disabled) return;
      if (t.hasAttribute('data-tl-card')) { place(+t.getAttribute('data-tl-card')); paint(); }
      else if (t.hasAttribute('data-tl-back')) { st.at[+t.getAttribute('data-tl-back')] = null; paint(); }
      else if (t.hasAttribute('data-tl-reset')) { st.at = st.at.map(function () { return null; }); paint(); }
      else if (t.hasAttribute('data-tl-ok')) finish();
    };
    box.onpointerdown = function (e) { skip = false; var c = e.target.closest && e.target.closest('[data-tl-card]'); if (!c || o.done) return; drag = { i: +c.getAttribute('data-tl-card'), x: e.clientX, y: e.clientY, el: c, g: null, id: e.pointerId }; try { c.setPointerCapture(e.pointerId); } catch (x) { } };
    box.onpointermove = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.g) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return; var r = drag.el.getBoundingClientRect(); drag.g = drag.el.cloneNode(true); drag.g.className = 'chip s7-ghost'; drag.g.style.width = r.width + 'px'; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top; document.body.appendChild(drag.g); }
      e.preventDefault(); drag.g.style.left = (e.clientX - drag.dx) + 'px'; drag.g.style.top = (e.clientY - drag.dy) + 'px';
    };
    function end(e, cancel) {
      if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; if (!d.g) return;
      d.g.remove(); skip = true;   // 吞掉拖完接著來的 click；下一次 pointerdown 會清掉
      var el = !cancel && document.elementFromPoint(e.clientX, e.clientY), sl = el && el.closest && el.closest('[data-tl-slot]');
      if (sl) place(d.i, +sl.getAttribute('data-tl-slot')); else if (o.toast && !cancel) o.toast('放到時間軸的格子上');
      paint();
    }
    box.onpointerup = function (e) { end(e, false); }; box.onpointercancel = function (e) { end(e, true); };
    paint();
    return { answer: finish, state: function () { return st; } };
  }

  // ---------- 一題 ----------
  function picked(q, st) {   // 考試（不看對錯）答完只寫「你選了什麼」
    var Q = st.q; if (Q.type === 'mc') return '你選了：' + esc(Q.opts[st.pick]); if (Q.type === 'tf') return '你選了：' + (st.pick ? '⭕ 對' : '❌ 錯');
    return Q.type === 'order' ? '已排好順序' : '已配好';
  }
  function mountQ(box, q, o) {
    o = o || {};
    if (S7.isMap(q) || (q.type === 'mc' && S7.isGeoFig(q.fig))) {
      var done = false, gm = root.Geo.mount(box, q, { feedback: !!o.feedback, toast: o.toast, short: true, fz: geoOpt().fz, onAnswer: function (ok) { done = true; if (o.onAnswer) o.onAnswer(ok); } });
      return { answer: function (ok) { if (!done) { done = true; box.querySelectorAll('button').forEach(function (b) { b.disabled = true; }); if (o.onAnswer) o.onAnswer(!!ok); } }, geo: gm };
    }
    if (q.type === 'order' && q.tl) return tlMount(box, q, o);
    QK.css();
    var st = QK.prep(S7.toQK(q), S7.rng(o.seed || q.id)), fig = figHTML(q.fig);
    function paint() { box.innerHTML = fig + (st.done && !o.feedback ? '<p class="s7-picked">' + picked(q, st) + '</p>' : QK.body(st) + (o.feedback ? QK.extra(st) : '')); }
    function finish(ok) {   // 測試用：直接當成答完（選項照對錯補上）
      var Q = st.q; if (Q.type === 'mc') st.pick = ok ? Q.a : (Q.a + 1) % Q.opts.length; if (Q.type === 'tf') st.pick = ok ? Q.a : !Q.a;
      st.done = true; st.right = !!ok; paint(); if (o.onAnswer) o.onAnswer(st.right);
    }
    box.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-qk]'); if (!b || b.disabled || st.done) return; var r = QK.act(st, b.getAttribute('data-qk'), b.getAttribute('data-v')); if (r.result != null) { paint(); if (o.onAnswer) o.onAnswer(r.result); } else if (r.render) paint(); else if (r.msg && o.toast) o.toast(r.msg); };
    paint();
    return { answer: function (ok) { if (!st.done) finish(ok); }, state: function () { return st; } };
  }

  var UI = { chartSVG: chartSVG, nice: nice, figHTML: figHTML, blockHTML: blockHTML, matHTML: matHTML, tlHTML: tlHTML, mountQ: mountQ };
  if (typeof module !== 'undefined' && module.exports) module.exports = UI;
  root.S7UI = UI;
})(typeof window !== 'undefined' ? window : globalThis);
