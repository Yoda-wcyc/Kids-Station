/* math/grade/g7-ui.js — 國一數學學頁元件（U 包，2026-12-03；規格 docs/G7_MATH_SPEC.md §4-6、§6、§7-1；格式 math/grade/G7_FORMAT.md §6）
   G7UI.mount(el, spec, api)：（國二、國三也用這支；步驟寫在單元檔的 frames，見 frameSeg）spec＝節資料 learn 的一格。
     🎞️ 步驟動畫 {steps:'H'…'U'}：按「下一步／上一步」一格一格播（數字變數補間，照 math/anim.js 的寫法另寫；不改 anim.js、不進 kids_anim）；
        最後「練一題」從本節題庫（gens）抽 1～2 題，作答走 api.record(Q, ok, e)（＝練習頁同一套：學習幣 tick、每日 J1、錯題、kids_mg.c）。
        可選 spec.k:['add',…]（指定 gens 的 k）或 spec.qs:['g7a2-add0',…]（指定題目 id）；沒給就用下面 PRAC 表，再沒有就抽本節 d1 題。
        L 段：g7a5 只播因數樹、g7a6 只播文氏圖；T 段：g7b1 只播前半（表格→點）。spec.part:'a'|'b' 或 L 的 mode:'tree'|'venn' 可蓋過。
     🧩 互動元件 {widget:'numline'|'tiles'|'sieve'|'grid'|'statpull'|'perp'|'fold'|'cubes'|'balance7'|'proptable', mode?}：不存任何紀錄、不碰 localStorage。
        numline mode：drag｜mirror｜walk｜ineq　tiles：pm／chips（正負片）｜alg（代數磚）　grid：pt｜sym｜line　proptable：direct（正比）｜inverse（反比），k:3（正比 y＝kx 的 k；反比 x×y 的積）　balance7：eq:'3x+2=x-6'、shortcut:true（一開始就顯示移項寫法）
   純函式（解題步驟、三視圖、坐標換算、合併規則、篩法…）掛在 G7UI 上，selfTest(ok, MG) 給 test/j1-math.test.js 跑。
   錨點 id（steps-X、w-元件）由 grade.html 產生，本檔不動。 */
(function (root) {
  'use strict';
  function MGx() { return root.MG || (typeof require === 'function' ? require('../grade.js') : null); }
  function H() { return MGx().H; }

  // ================= 小工具 =================
  var C = { ink: '#263445', mute: '#9aa5b1', pri: '#ff8a3d', priL: '#ffe3cc', ok: '#2fb36d', okL: '#d7f3e3', no: '#e5484d', noL: '#fde0e0', blue: '#3f74d6', blueL: '#dbe7fb', pur: '#8a5cd6', purL: '#ece3fa', yel: '#f2b705', yelL: '#fff4d6', red: '#d9480f', redL: '#ffd8c2', grid: '#cfd8e3', paper: '#fffdf8' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function vis(op) { return op == null || op > 0.01; }
  function opa(op) { return op == null || op >= 0.99 ? '' : ' opacity="' + Math.round(Math.max(0, op) * 100) / 100 + '"'; }
  function cl01(t) { return Math.max(0, Math.min(1, t)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  // 數字顯示：負號用 U+2212，最多 2 位小數
  function nf(v) { v = Math.round(v * 100) / 100; return (v < 0 ? '−' : '') + Math.abs(v); }
  function P(v) { return v < 0 ? '(' + nf(v) + ')' : nf(v); }
  // [[n/d]] → n/d（SVG 文字裡不能畫上下排分數）
  function ptxt(s) { return String(s).replace(/\[\[([^\[\]\/]+)\/([^\[\]\/]+)\]\]/g, '$1/$2'); }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  var S = {
    line: function (x1, y1, x2, y2, o) { o = o || {}; return vis(o.op) ? '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 2) + '" stroke-linecap="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + opa(o.op) + '/>' : ''; },
    rect: function (x, y, w, h, o) { o = o || {}; return vis(o.op) && w > 0 && h > 0 ? '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (o.rx || 0) + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.c || 'none') + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + opa(o.op) + (o.at || '') + '/>' : ''; },
    circ: function (cx, cy, r, o) { o = o || {}; return vis(o.op) ? '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + (o.fill || C.ink) + '" stroke="' + (o.c || 'none') + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + opa(o.op) + (o.at || '') + '/>' : ''; },
    path: function (d, o) { o = o || {}; return vis(o.op) ? '<path d="' + d + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.c || 'none') + '" stroke-width="' + (o.w || 2) + '" stroke-linejoin="round" stroke-linecap="round"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + opa(o.op) + '/>' : ''; },
    text: function (x, y, s, o) { o = o || {}; return vis(o.op) ? '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.size || 18) + '" font-weight="' + (o.weight || 700) + '" fill="' + (o.fill || C.ink) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + ' style="--s:' + (o.size || 18) + 'px"' + opa(o.op) + '>' + esc(s) + '</text>' : ''; },
    g: function (op, inner, tf) { return vis(op) && inner ? '<g' + (tf ? ' transform="' + tf + '"' : '') + opa(op) + '>' + inner + '</g>' : ''; },
    arrow: function (x1, y, x2, o) { o = o || {}; if (Math.abs(x2 - x1) < 2) return ''; var d = x2 > x1 ? 1 : -1; return S.line(x1, y, x2 - d * 4, y, { c: o.c || C.red, w: o.w || 4, op: o.op }) + S.path('M' + r1(x2) + ' ' + y + ' l' + (-d * 12) + ' -7 v14 z', { fill: o.c || C.red, op: o.op }); }
  };
  // 水平數線：回 {X(值→x), s:SVG}
  function axis(x0, x1, y, min, max, o) {
    o = o || {}; var X = function (v) { return x0 + (v - min) / (max - min) * (x1 - x0); };
    var s = S.line(x0 - 18, y, x1 + 16, y, { w: 3 }) + S.path('M' + (x1 + 24) + ' ' + y + ' l-12 -7 v14 z', { fill: C.ink });
    for (var v = min; v <= max; v += (o.step || 1)) { var x = X(v); s += S.line(x, y - 8, x, y + 8, { w: v === 0 ? 3 : 2 }); if (!o.lab || Math.round(v / o.lab) * o.lab === v) s += S.text(x, y + 30, nf(v), { size: o.fs || 17, cls: max - min > 16 && v % 2 ? 'g7-odd' : '' }); }
    return { X: X, s: s };
  }
  function btn(label, at, cls) { return '<button type="button" class="btn' + (cls ? ' ' + cls : '') + '" ' + (at || '') + '>' + label + '</button>'; }
  function $q(el, sel) { return el.querySelector(sel); }
  function reduce() { try { return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  // 拖拉：在 svg 上按住有 data-h 的東西（把手），回呼 SVG 座標；svg 本身抓住 pointer（把手會被重畫也不斷）
  function svgPt(svg, e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
  function dragOn(svg, move, end) {
    var on = null;
    svg.addEventListener('pointerdown', function (e) { var t = e.target.closest && e.target.closest('[data-h]'); if (!t) return; on = t.getAttribute('data-h'); try { svg.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); move(on, svgPt(svg, e)); });
    svg.addEventListener('pointermove', function (e) { if (on) { e.preventDefault(); move(on, svgPt(svg, e)); } });
    var up = function () { if (on) { var k = on; on = null; if (end) end(k); } };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  }
  function tween(ms, step, done) {
    if (reduce() || !root.requestAnimationFrame) { step(1, 1); if (done) done(); return { stop: function () { } }; }
    var t0 = 0, raf = 0, dead = false;
    var f = function (now) { if (dead) return; if (!t0) t0 = now; var p = Math.min(1, (now - t0) / ms); step(p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, p); if (p < 1) raf = root.requestAnimationFrame(f); else if (done) done(); };
    raf = root.requestAnimationFrame(f);
    return { stop: function () { dead = true; root.cancelAnimationFrame(raf); } };
  }
  var CSS = '.g7ui h2{font-size:1.2rem;margin:0 0 4px;line-height:1.5}.g7ui .g7-lede{margin:0 0 6px;color:var(--muted);font-size:1rem;line-height:1.7}' +
    '.g7-svg{display:block;width:100%;height:auto;max-height:56vh;margin:6px auto;background:' + C.paper + ';border:2px solid var(--line);border-radius:12px;touch-action:manipulation;--f:23.8px}' +
    '@media (max-width:600px){.g7-svg text{font-size:max(var(--s),var(--f))}.g7-odd{display:none}}' +   // 手機：圖裡的字放大到 11px 以上；太密的刻度只留偶數
    '.g7-cap{font-size:1.08rem;line-height:1.8;font-weight:700;min-height:3.6em;margin:6px 0}.g7-info{font-size:1.08rem;font-weight:700;line-height:1.8;min-height:1.8em;margin:4px 0}' +
    '.g7-ctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:8px 0}.g7ui .btn{min-height:52px;min-width:52px;font-size:1.05rem}' +
    '.g7-no{font-weight:700;color:var(--muted);min-width:6.5em;text-align:center}.g7-modes{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px}.g7-modes .btn{flex:1 1 120px}' +
    '.g7-msg{min-height:1.6em;font-weight:700;margin:6px 0;line-height:1.7}.g7-msg.bad{color:var(--no)}.g7-msg.good{color:var(--ok)}' +
    '[data-h]{cursor:grab;touch-action:none}.g7-val{display:inline-block;min-width:2.6em;text-align:center;font-weight:800;font-size:1.25rem}' +
    '.g7-mat{position:relative;height:300px;border:3px dashed var(--line);border-radius:14px;background:' + C.paper + ';overflow:hidden;margin:6px 0}' +
    '.g7-tile{position:absolute;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.1rem;border-radius:9px;border:3px solid;cursor:grab;touch-action:none;transition:left .25s,top .25s,opacity .25s,transform .2s;box-sizing:border-box}' +
    '.g7-tile.on{transform:scale(1.12);box-shadow:0 0 0 4px #ffd43b}.g7-tile.drag{transition:none;z-index:5;opacity:.85}' +
    '.g7-sieve{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;margin:6px 0}' +
    '.g7-sieve button{min-height:46px;font:inherit;font-size:1rem;font-weight:700;border:2px solid var(--line);border-radius:10px;background:var(--card,#fff);color:var(--ink);padding:0;touch-action:manipulation}' +
    '.g7-sieve .pr{background:' + C.priL + ';border-color:var(--pri);border-radius:50%}.g7-sieve .x{color:var(--muted,#aab3bd);text-decoration:line-through;background:var(--card-2,#f1f3f5)}.g7-sieve .one{color:var(--muted,#aab3bd);background:var(--card-2,#f1f3f5)}' +
    '.g7-in{width:4.2em;min-height:52px;font:inherit;font-size:1.2rem;font-weight:700;text-align:center;border:3px solid var(--line);border-radius:12px;background:var(--card,#fff);color:var(--ink)}.g7-eqin{width:13em;max-width:100%}' +
    '.g7-cube{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:center}.g7-base{display:grid;grid-template-columns:repeat(3,64px);gap:6px}' +
    '.g7-base button{min-height:64px;font:inherit;font-size:1.3rem;font-weight:800;border:3px solid var(--line);border-radius:12px;background:var(--card,#fff);color:var(--ink);touch-action:manipulation}' +
    '.g7-views{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:8px 0}.g7-views figure{margin:0;text-align:center;font-weight:700}.g7-views svg{width:100%;max-width:120px;height:auto}' +
    '.g7-book{list-style:none;padding:0;margin:8px 0}.g7-book li{border-top:2px dashed var(--line);padding:6px 4px;line-height:1.9}.g7-book li.cur{background:var(--card-2,#fff8ec)}.g7-book .eq{font-size:1.2rem;font-weight:800}.g7-book .why{color:var(--muted);font-size:1rem}.g7-book .sc{color:' + C.red + ';font-weight:700}' +
    '.g7-pt{border-collapse:collapse;margin:6px auto;font-size:1.15rem;font-weight:700;text-align:center}.g7-pt th,.g7-pt td{border:2px solid var(--line);padding:4px 10px;min-width:4.2em}.g7-pt .xc{white-space:nowrap;padding:4px}.g7-pt .xc .btn{min-width:44px;min-height:44px;padding:0 8px}.g7-pt .on{background:var(--pri-soft,#fff4d6);color:' + C.red + '}.g7-pq{margin-top:6px}@media (max-width:600px){.g7-views{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '.g8-fr{background:var(--card-2,#fff8ec);border:2px solid var(--line);border-radius:12px;padding:8px 14px;margin:6px 0;min-height:7em}.g8-fr .mg-svg{margin:4px auto}.g8-ln p{margin:2px 0;font-size:1.2rem;font-weight:700;line-height:1.9;opacity:.75}.g8-ln p.cur{opacity:1;color:var(--ink)}';
  function css() {
    if (typeof document === 'undefined' || document.getElementById('g7ui-css')) return;
    var s = document.createElement('style'); s.id = 'g7ui-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // ================= 一次式（天平、移項、線段圖共用）=================
  // 一邊＝{a: x 的係數, b: 常數}（有理數 [分子,分母]）
  function L(a, b) { var h = H(); return { a: h.R(a), b: h.R(b) }; }
  function ladd(p, q) { var h = H(); return { a: h.add(p.a, q.a), b: h.add(p.b, q.b) }; }
  function lsub(p, q) { var h = H(); return { a: h.sub(p.a, q.a), b: h.sub(p.b, q.b) }; }
  function lsc(p, k) { var h = H(); return { a: h.mul(p.a, k), b: h.mul(p.b, k) }; }
  function lval(p, x) { var h = H(); return h.add(h.mul(p.a, x), p.b); }
  function ltxt(p) { return H().linText([p.a, p.b], ['x']); }
  // 解析方程式（使用者可以打 3x+2=x-6、2(x−1)=−x+4、x/3+1=−2、(2x+1)/3=x−1）
  function toks(s) {
    s = String(s || '').replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/[−－–—]/g, '-').replace(/＋/g, '+').replace(/[×＊·•]/g, '*').replace(/[÷／]/g, '/')
      .replace(/（/g, '(').replace(/）/g, ')').replace(/＝/g, '=').replace(/[ＸX]/g, 'x').replace(/．/g, '.').replace(/\s+/g, '');
    var out = [], i = 0, m;
    while (i < s.length) {
      if ((m = /^\d+(\.\d+)?/.exec(s.slice(i)))) { out.push({ t: 'n', v: H().fromDec(m[0]) }); i += m[0].length; continue; }
      var c = s.charAt(i); if ('x+-*/()='.indexOf(c) < 0) throw new Error('看不懂「' + c + '」：只能用數字、x、＋ − × ÷、括號和等號。');
      out.push({ t: c }); i++;
    }
    return out;
  }
  function parseSide(ts) {
    var i = 0, info = { paren: false, xt: 0, ct: 0 }, h = H();
    var peek = function () { return ts[i] ? ts[i].t : null; };
    function factor() {
      var t = peek();
      if (t === '-') { i++; return lsc(factor(), -1); }
      if (t === '+') { i++; return factor(); }
      if (t === 'n') return { a: h.R(0), b: ts[i++].v };
      if (t === 'x') { i++; return L(1, 0); }
      if (t === '(') { i++; info.paren = true; var e = expr(); if (peek() !== ')') throw new Error('括號沒有關起來。'); i++; return e; }
      throw new Error(t ? '「' + (t === 'n' ? '數字' : t) + '」的位置怪怪的，檢查一下式子。' : '式子沒寫完。');
    }
    function term() {
      var v = factor();
      for (;;) {
        var t = peek();
        if (t === '*' || t === '/') { i++; var w = factor(); v = t === '*' ? lmul(v, w) : ldiv(v, w); }
        else if (t === 'n' || t === 'x' || t === '(') v = lmul(v, factor());   // 3x、2(x−1) 省略乘號
        else return v;
      }
    }
    function expr(top) {
      var v = term(), cnt = function (u) { if (top) { if (u.a[0]) info.xt++; else info.ct++; } };
      cnt(v);
      while (peek() === '+' || peek() === '-') { var op = ts[i++].t, w = term(); cnt(w); v = op === '+' ? ladd(v, w) : lsub(v, w); }
      return v;
    }
    function lmul(p, q) { if (p.a[0] && q.a[0]) throw new Error('x 乘 x 會變成 x²，這裡只做一次方程式。'); return p.a[0] ? lsc(p, q.b) : lsc(q, p.b); }
    function ldiv(p, q) { if (q.a[0]) throw new Error('x 不能在分母（除以 x），這裡只做一次方程式。'); if (!q.b[0]) throw new Error('不能除以 0。'); return lsc(p, h.div(1, q.b)); }
    if (!ts.length) throw new Error('等號的一邊是空的。');
    var v = expr(true); if (i < ts.length) throw new Error('「' + (ts[i].t === 'n' ? '數字' : ts[i].t) + '」的位置怪怪的，檢查一下式子。');
    return { v: v, tidy: info.paren || info.xt > 1 || info.ct > 1 };
  }
  function parseEq(str) {
    var ts = toks(str), k = ts.map(function (t) { return t.t; }).indexOf('=');
    if (k < 0 || ts.filter(function (t) { return t.t === '='; }).length !== 1) throw new Error('方程式要有一個（只有一個）等號。');
    var l = parseSide(ts.slice(0, k)), r = parseSide(ts.slice(k + 1));
    if (!l.v.a[0] && !r.v.a[0]) throw new Error('式子裡要有 x 才是方程式。');
    var pretty = function (s) { return s.replace(/-/g, '−').replace(/\+/g, '＋').replace(/\*/g, '×'); };
    var sides = String(str).replace(/＝/g, '=').split('=');
    return { L: l.v, R: r.v, tidy: l.tidy || r.tidy, src: pretty(sides[0].trim()) + ' ＝ ' + pretty(sides[1].trim()) };
  }
  // 解題步驟（等量公理：兩邊同加、同減、同乘、同除）：rows[0]＝原式，之後每一列＝做完一步的式子
  // row：{L, R, op:'tidy'|'mul'|'swap'|'add'|'sub'|'div', k, txt 兩邊同做, mid 兩邊同做的中間式, sc 移項說法, smid 移項中間式}；end：{kind:'one'|'none'|'all', x}
  function solveSteps(E) {
    var h = H(), Lc = E.L, Rc = E.R, rows = [{ L: Lc, R: Rc, op: null, txt: '原來的方程式' }];
    var push = function (o, nl, nr) { o.L = nl; o.R = nr; rows.push(o); Lc = nl; Rc = nr; };
    var T = function (p) { return ltxt(p); }, kx = function (a) { return T({ a: a, b: h.R(0) }); }, kc = function (b) { return T({ a: h.R(0), b: b }); };
    if (E.tidy) push({ op: 'tidy', txt: '兩邊各自整理（去括號、合併同類項），值不變', sc: '先整理（去括號、合併同類項）' }, Lc, Rc);
    var den = [Lc.a, Lc.b, Rc.a, Rc.b].reduce(function (m, r) { return h.lcm(m, r[1]); }, 1);
    if (den > 1) push({ op: 'mul', k: den, txt: '兩邊同乘 ' + den + '（每一項都乘，分母就不見了）', mid: '(' + T(Lc) + ') × ' + den + ' ＝ (' + T(Rc) + ') × ' + den, sc: '兩邊同乘 ' + den + ' 去分母（每一項都要乘到）' }, lsc(Lc, den), lsc(Rc, den));
    if (!Lc.a[0] && Rc.a[0]) push({ op: 'swap', txt: '等號左右對調（兩邊一樣大，對調還是成立）', sc: '左右對調' }, Rc, Lc);
    if (Rc.a[0]) {
      var pos = Rc.a[0] > 0, t = { a: pos ? Rc.a : h.mul(Rc.a, -1), b: h.R(0) }, s = pos ? ' − ' : ' ＋ ';
      push({ op: pos ? 'sub' : 'add', k: t, txt: '兩邊同' + (pos ? '減 ' : '加 ') + kx(t.a), mid: T(Lc) + s + kx(t.a) + ' ＝ ' + T(Rc) + s + kx(t.a),
        sc: '右邊的 ' + (pos ? '＋' : '−') + kx(t.a) + ' 搬到左邊變 ' + (pos ? '−' : '＋') + kx(t.a), smid: T(Lc) + s + kx(t.a) + ' ＝ ' + kc(Rc.b) }, pos ? lsub(Lc, t) : ladd(Lc, t), pos ? lsub(Rc, t) : ladd(Rc, t));
    }
    if (!Lc.a[0]) { rows.push({ op: 'end', L: Lc, R: Rc, txt: h.eq(Lc.b, Rc.b) ? 'x 消掉了，兩邊永遠一樣：每一個數都是解' : 'x 消掉了，兩邊永遠不一樣：沒有解' }); return { rows: rows, end: { kind: h.eq(Lc.b, Rc.b) ? 'all' : 'none' } }; }
    if (Lc.b[0]) {
      var pc = Lc.b[0] > 0, c = pc ? Lc.b : h.mul(Lc.b, -1), s2 = pc ? ' − ' : ' ＋ ', cs = h.fmt(c);
      push({ op: pc ? 'sub' : 'add', k: { a: h.R(0), b: c }, txt: '兩邊同' + (pc ? '減 ' : '加 ') + cs, mid: T(Lc) + s2 + cs + ' ＝ ' + T(Rc) + s2 + cs,
        sc: '左邊的 ' + (pc ? '＋' : '−') + cs + ' 搬到右邊變 ' + (pc ? '−' : '＋') + cs, smid: kx(Lc.a) + ' ＝ ' + T(Rc) + s2 + cs }, pc ? lsub(Lc, { a: h.R(0), b: c }) : ladd(Lc, { a: h.R(0), b: c }), pc ? lsub(Rc, { a: h.R(0), b: c }) : ladd(Rc, { a: h.R(0), b: c }));
    }
    if (!h.eq(Lc.a, 1)) {
      var a = Lc.a, as = a[0] < 0 ? '(' + h.fmt(a) + ')' : h.fmt(a);
      push({ op: 'div', k: a, txt: '兩邊同除以 ' + as + (a[0] < 0 ? '（除以負數，x 前面的負號才會不見）' : ''), mid: T(Lc) + ' ÷ ' + as + ' ＝ ' + T(Rc) + ' ÷ ' + as,
        sc: '左邊的 ×' + as + ' 搬到右邊變 ÷' + as, smid: 'x ＝ ' + T(Rc) + ' ÷ ' + as }, lsc(Lc, h.div(1, a)), lsc(Rc, h.div(1, a)));
    }
    return { rows: rows, end: { kind: 'one', x: Rc.b } };
  }
  // 每一列在解代進去時兩邊都相等（selfTest 用；也給畫面標 ✓）
  function stepsOK(E, sol) {
    var h = H(); if (sol.end.kind !== 'one') return true;
    return sol.rows.every(function (r) { return h.eq(lval(r.L, sol.end.x), lval(r.R, sol.end.x)); }) && h.eq(lval(E.L, sol.end.x), lval(E.R, sol.end.x));
  }

  // ================= 天平（P、S、balance7 共用）=================
  // left／right：[{k:'x'|'y'|'1', c:有理數}]；正的放盤子上（盒子、砝碼），負的是氣球（往上拉）
  function itemsOf(p) { var o = []; if (p.a[0]) o.push({ k: 'x', c: p.a }); if (p.b[0]) o.push({ k: '1', c: p.b }); return o; }
  function balItem(k, x, y, lab, neg) {
    var col = k === 'x' ? [C.pri, C.priL] : k === 'y' ? [C.ok, C.okL] : [C.blue, C.blueL];
    if (neg) return S.line(x, y + 16, x, y + 44, { c: C.mute, w: 2 }) + S.circ(x, y, 17, { fill: k === '1' ? '#fde0f0' : col[1], c: k === '1' ? '#d6336c' : col[0], w: 3 }) + S.text(x, y + 6, lab, { size: lab.length > 3 ? 12 : 15, fill: k === '1' ? '#a61e4d' : C.ink });
    var hw = lab.length > 1 ? 4 + lab.length * 7 : 11, bw = Math.max(19, hw);
    if (k === '1') return S.path('M' + (x - hw) + ' ' + (y + 12) + 'h' + 2 * hw + 'l-4 -22h-' + (2 * hw - 8) + 'z', { fill: col[1], c: col[0], w: 2.5 }) + S.text(x, y + 7, lab, { size: lab.length > 2 ? 11 : 13 });
    return S.rect(x - bw, y - 26, 2 * bw, 38, { rx: 6, fill: col[1], c: col[0], w: 3 }) + S.text(x, y - 1, lab, { size: lab.length > 2 ? 13 : 18, fill: col[0] });
  }
  function panSVG(items, cx, cy) {
    var pos = [], neg = [], h = H();
    items.forEach(function (it) {
      var n = it.c[1] === 1 ? Math.abs(it.c[0]) : 0, lim = it.k === '1' ? 18 : 6, sign = it.c[0] < 0, base = it.k === '1' ? '1' : it.k;
      if (n && n <= lim) for (var i = 0; i < n; i++) (sign ? neg : pos).push({ k: it.k, lab: (sign ? '−' : '') + base });
      else (sign ? neg : pos).push({ k: it.k, lab: ptxt(h.fmt(it.c)) + (it.k === '1' ? '' : it.k) });
    });
    var s = S.path('M' + (cx - 92) + ' ' + cy + ' q92 34 184 0 z', { fill: '#e9ecef', c: C.ink, w: 3 });
    var bx = 0, by = 0, row = 0;
    pos.forEach(function (it, i) {
      var w = it.k === '1' ? 24 : 42, per = it.k === '1' ? 6 : 4;
      if (i && it.k !== pos[i - 1].k) { row++; bx = 0; }
      if (bx >= per) { row++; bx = 0; }
      var x = cx - (per - 1) * w / 2 + bx * w, y = cy - 14 - row * 40; bx++;
      s += balItem(it.k, x, y, it.lab, false);
    });
    neg.forEach(function (it, i) { var per = 5, x = cx - 72 + (i % per) * 36, y = cy - 120 - Math.floor(i / per) * 38 - (pos.length > 8 || row > 1 ? 30 : 0); s += S.line(x, y + 16, cx - 70 + (i % per) * 35, cy - 4, { c: C.mute, w: 1.5 }) + balItem(it.k, x, y, it.lab, true); });
    return s;
  }
  function balSVG(left, right, o) {
    o = o || {}; var cx = o.cx || 320, py = o.py || 150, arm = o.arm || 200, t = (o.tilt || 0) * Math.PI / 180;
    var lx = cx - Math.cos(t) * arm, ly = py - Math.sin(t) * arm, rx = cx + Math.cos(t) * arm, ry = py + Math.sin(t) * arm, drop = 92;
    var s = S.path('M' + (cx - 40) + ' ' + (py + 150) + 'L' + cx + ' ' + (py + 6) + 'L' + (cx + 40) + ' ' + (py + 150) + 'Z', { fill: '#dee2e6', c: C.ink, w: 3 });
    s += S.line(lx, ly, rx, ry, { w: 8, c: '#8d6e63' }) + S.circ(cx, py, 8, { fill: C.ink });
    s += S.line(lx, ly, lx - 80, ly + drop, { w: 1.5, c: C.mute }) + S.line(lx, ly, lx + 80, ly + drop, { w: 1.5, c: C.mute }) + S.line(rx, ry, rx - 80, ry + drop, { w: 1.5, c: C.mute }) + S.line(rx, ry, rx + 80, ry + drop, { w: 1.5, c: C.mute });
    s += panSVG(left, lx, ly + drop) + panSVG(right, rx, ry + drop);
    if (o.op) s += S.text(lx, ly + drop + 46, o.op, { size: 20, fill: C.red, op: o.opOp }) + S.text(rx, ry + drop + 46, o.opR || o.op, { size: 20, fill: C.red, op: o.opOp });
    return s;
  }

  // ================= 步驟動畫播放器 =================
  function stateAt(Sg, i) { var v = {}; Object.keys(Sg.v0).forEach(function (k) { v[k] = Sg.v0[k]; }); for (var k = 0; k <= i && k < Sg.steps.length; k++) Object.keys(Sg.steps[k].v || {}).forEach(function (n) { v[n] = Sg.steps[k].v[n]; }); return v; }
  // 練習題：spec.qs（題目 id）→ spec.k → PRAC 表 → 本節 d1 題；rand 可帶入（測試用）
  var PRAC = { H: { g7a2: ['add', 'sub'] }, I: { g7a3: ['mul', 'sign'] }, J: { g7a1: ['abs', 'dist'] }, K: { g7a4: ['pow', 'big'] }, L: { g7a5: ['pf', 'pfmc'], g7a6: ['gcdpf', 'lcmpf'] }, M: { g7a8: ['mul', 'pw'] },
    N: { g7a9: ['eval'] }, O: { g7a9: ['simp', 'like'] }, P: { g7a10: ['one', 'two'] }, Q: { g7a10: ['two', 'both'] }, T: { g7b1: ['findy', 'issol'], g7b5: ['ongr', 'hv'] }, S: { g7b2: ['add', 'sub'] }, U: { g7b9: ['bd', 'solve'] } };
  function pracFor(MG, uid, spec, rand) {
    rand = rand || Math.random; spec = spec || {};
    var qs; try { qs = MG && MG.UNITS && MG.UNITS[uid] ? MG.bank(uid) : []; } catch (e) { qs = []; }
    if (spec.qs) return spec.qs.map(function (id) { try { return MG.byId(id); } catch (e) { return null; } }).filter(Boolean).slice(0, 2);
    var out = [], ks = spec.k || (PRAC[spec.steps] || {})[uid] || [];
    ks.forEach(function (k) { var c = qs.filter(function (q) { return q.k === k; }); if (c.length && out.length < 2) out.push(c[Math.floor(rand() * c.length)]); });
    if (!out.length) { var d1 = qs.filter(function (q) { return q.d === 1; }); while (d1.length && out.length < 2) out.push(d1.splice(Math.floor(rand() * d1.length), 1)[0]); }
    return out;
  }
  function stepsMount(el, spec, api) {
    var mk = spec.frames ? function () { return frameSeg(spec); } : SEG[spec.steps]; if (!mk) { el.innerHTML = '<p class="muted">🎞️ 步驟動畫製作中</p>'; return; }
    var Sg = mk(api.uid, spec.part || { tree: 'a', venn: 'b' }[spec.mode]), n = Sg.steps.length, html = api.html || function (s) { return esc(s); };
    el.classList.add('g7ui');
    el.innerHTML = '<h2>🎞️ ' + (spec.frames ? '' : esc(spec.steps) + '　') + esc(Sg.title) + '</h2><p class="g7-lede">按「下一步」一步一步看，可以倒回去；最後練一題。</p>' +
      (spec.frames ? '<div class="g8-fr"></div>' : '<svg class="g7-svg" viewBox="0 0 640 ' + (Sg.H || 300) + '" role="img" aria-label="' + esc(Sg.title) + ' 動畫"></svg>') + '<p class="g7-cap" aria-live="polite"></p>' +
      '<div class="g7-ctl">' + btn('◀ 上一步', 'data-a="prev"') + '<span class="g7-no"></span>' + btn('下一步 ▶', 'data-a="next"', 'primary') + btn('↺ 重播', 'data-a="again" aria-label="重播這一步"') + '</div><div class="g7-prac" hidden></div>';
    var svg = $q(el, spec.frames ? '.g8-fr' : 'svg'), cap = $q(el, '.g7-cap'), no = $q(el, '.g7-no'), pr = $q(el, '.g7-prac'), bPrev = $q(el, '[data-a="prev"]'), bNext = $q(el, '[data-a="next"]');
    var i = 0, cur = stateAt(Sg, 0), tw = null;
    var draw = function (v) { svg.innerHTML = Sg.draw(v); };
    function go(to, back) {
      if (tw) tw.stop();
      var from = cur, tgt = stateAt(Sg, to), st = Sg.steps[to], lin = back ? [] : st.lin || [];
      i = to; cap.innerHTML = html(st.t); no.textContent = '第 ' + (i + 1) + ' / ' + n + ' 步';
      bPrev.disabled = i === 0; bNext.textContent = i === n - 1 ? '✏️ 練一題 ▶' : '下一步 ▶'; pr.hidden = true; bNext.hidden = false;
      tw = tween(back ? 600 : st.ms || 900, function (e, p) {
        var v = {}; Object.keys(tgt).forEach(function (k) { var a = from[k], b = tgt[k]; v[k] = typeof a === 'number' && typeof b === 'number' ? a + (b - a) * (lin.indexOf(k) >= 0 ? p : e) : b; });
        cur = v; draw(v);
      });
    }
    function practice() {
      var qs = pracFor(api.MG, api.uid, spec);
      bNext.hidden = true; pr.hidden = false; no.textContent = '練習';
      if (!qs.length) { pr.innerHTML = '<p class="muted">這一節的題目還在製作中，先去「✏️ 練習」分頁吧！</p>'; return; }
      pr.innerHTML = '<h3>✏️ 練一題</h3>' + qs.map(function (Q) { return '<div class="gq g7pq" data-g7q="' + esc(Q.id) + '">' + api.qHTML(Q) + '<p class="msg" role="status" aria-live="polite"></p><div class="row">' + btn('確定', 'data-g7ok="' + esc(Q.id) + '"', 'primary') + '</div></div>'; }).join('') +
        '<div class="row">' + btn('🔄 換一題', 'data-a="more"') + '</div>';
      pr._qs = qs;
    }
    function check(id) {
      var box = $q(pr, '[data-g7q="' + id + '"]'), Q = (pr._qs || []).filter(function (q) { return q.id === id; })[0]; if (!box || !Q) return;
      var MG = api.MG, r = MG.check(Q, api.readIn(box, Q)), msg = $q(box, '.msg');
      if (r.soft) { msg.className = 'msg bad'; msg.textContent = r.msg; return; }
      try { api.record(Q, r.ok, r.e); } catch (e) { }
      Array.prototype.forEach.call(box.querySelectorAll('input,[data-o],.pm'), function (x) { x.disabled = true; });
      Array.prototype.forEach.call(box.querySelectorAll('.g7grid'), function (x) { x.setAttribute('data-lock', '1'); });
      var et = r.e && root.G7ERR && root.G7ERR[r.e];
      msg.textContent = '';
      $q(box, '.row').outerHTML = '<div class="fb ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '🎉 答對了！' : '✘ ' + esc(r.msg) + (et ? '<br>🔎 <b>' + esc(et[0]) + '</b>：' + esc(et[1]) : '') + '<br>正確答案：<b>' + html(MG.ansText(Q)) + '</b>') + '<br>💡 ' + html(Q.why) + '</div>';
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-a],[data-g7ok]'); if (!t || t.disabled) return;
      var a = t.getAttribute('data-a');
      if (t.hasAttribute('data-g7ok')) return check(t.getAttribute('data-g7ok'));
      if (a === 'prev') { if (!pr.hidden) return go(i, true); if (i > 0) go(i - 1, true); }
      else if (a === 'next') { if (i < n - 1) go(i + 1); else practice(); }
      else if (a === 'again') { cur = stateAt(Sg, i - 1); go(i); }
      else if (a === 'more') practice();
    });
    cur = stateAt(Sg, -1); go(0);
    el._g7 = { step: function () { return i; }, go: go, n: n };   // 測試用
  }

  // 國二起：步驟直接寫在單元檔 {steps:'A', title, k:[練哪幾種題], frames:[{t:說明, m:這一步的算式（一行一行往下加）, svg:換一張圖}]}
  function frameSeg(spec) {
    var html = MGx().html, F = spec.frames;
    return { title: spec.title, v0: { i: 0 }, steps: F.map(function (f, i) { return { t: f.t, v: { i: i }, ms: 1 }; }), draw: function (v) {
      var n = Math.round(v.i), g = ''; F.slice(0, n + 1).forEach(function (f) { if (f.svg) g = f.svg; });
      return g + '<div class="g8-ln">' + F.slice(0, n + 1).filter(function (f) { return f.m; }).map(function (f, i, a) { return '<p' + (i === a.length - 1 && F[n].m ? ' class="cur"' : '') + '>' + html(f.m) + '</p>'; }).join('') + '</div>';
    } };
  }

  // ================= 14 段步驟動畫 =================
  var SEG = {};
  // ---------- H 數線走路 ----------
  function walk(a, op, b) { var face = op === '+' ? 1 : -1, dir = face * (b > 0 ? 1 : -1), p = a; for (var i = 0; i < Math.abs(b); i++) p += dir; return { face: face, dir: dir, end: p }; }
  function robot(x, y, face) {
    var lg = Math.sin(x / 9) * 5;
    return S.line(x - 7, y, x - 7 - lg, y + 18, { c: C.blue, w: 5 }) + S.line(x + 7, y, x + 7 + lg, y + 18, { c: C.blue, w: 5 }) + S.rect(x - 18, y - 34, 36, 36, { rx: 9, fill: C.blueL, c: C.blue, w: 3 }) +
      S.circ(x, y - 52, 16, { fill: '#fff', c: C.blue, w: 3 }) + S.circ(x + face * 7, y - 54, 4, { fill: C.ink }) + S.path('M' + r1(x + face * 18) + ' ' + (y - 20) + ' l' + r1(face * 14) + ' 0', { c: C.blue, w: 5 });
  }
  SEG.H = function () {
    var A = 2, B = 3, st = [{ t: '機器人站在 0。走路規則：「＋」面向右（正方向）、「−」面向左（負方向）；後面的數是正的就往前走，是負的就倒退走。', v: { pos: 0, st: 0, face: 1, ex: '走路規則', how: '＋ 面向右、− 面向左' } }];
    [['+', B], ['+', -B], ['-', B], ['-', -B]].forEach(function (c) {
      var w = walk(A, c[0], c[1]), o = c[0] === '+' ? '＋' : '−', ex = A + ' ' + o + ' ' + P(c[1]), fc = w.face > 0 ? '右' : '左', mv = c[1] > 0 ? '往前走' : '倒退走';
      st.push({ t: ex + '：先站到 ' + A + '。看到「' + o + '」→ 面向' + fc + '。', v: { pos: A, st: A, face: w.face, ex: ex, how: '面向' + fc } });
      st.push({ t: '後面是 ' + nf(c[1]) + '（' + (c[1] > 0 ? '正數' : '負數') + '）→ ' + mv + ' ' + Math.abs(c[1]) + ' 步，停在 ' + nf(w.end) + '。所以 ' + ex + ' ＝ ' + nf(w.end) + '。', v: { pos: w.end, how: '面向' + fc + '、' + mv + ' ' + Math.abs(c[1]) + ' 步 → ' + nf(w.end) }, ms: 1400, lin: ['pos'] });
    });
    st.push({ t: '比一比：2 − 3 和 2 ＋ (−3) 都停在 −1；2 − (−3) 和 2 ＋ 3 都停在 5。減掉一個數＝加上它的相反數：a − b ＝ a ＋ (−b)，所以「減負數」會變大。', v: { ex: 'a − b ＝ a ＋ (−b)', how: '減負數 → 變加' } });
    return { title: '數線上走路：整數的加減', H: 280, v0: { pos: 0, st: 0, face: 1, ex: '', how: '' }, steps: st,
      draw: function (v) { var A = axis(50, 590, 210, -6, 6); return A.s + S.arrow(A.X(v.st), 118, A.X(v.pos)) + robot(A.X(v.pos), 190, v.face) + S.text(320, 44, v.ex, { size: 28 }) + S.text(320, 80, v.how, { size: 19, fill: C.blue }); } };
  };
  // ---------- I 負負得正 ----------
  function patt(a, ks) { var out = [], v = a * ks[0]; ks.forEach(function (k, i) { if (i) v -= a * (ks[i - 1] - k); out.push([k, v]); }); return out; }   // 規律延伸：每少乘一個 a，答案就少 a
  SEG.I = function () {
    var A = patt(3, [2, 1, 0, -1, -2]), B = patt(-3, [2, 1, 0, -1, -2]);
    return { title: '負負得正：規律延伸＋倒帶影片', H: 300, v0: { n1: 0, n2: 0, sb: 0, p3: 0, tm: 0 },
      steps: [
        { t: '3 × 2 ＝ 6、3 × 1 ＝ 3、3 × 0 ＝ 0：每次少乘一個 3，答案就少 3。', v: { n1: 3 } },
        { t: '照規律繼續往下：3 × (−1) ＝ ' + nf(A[3][1]) + '、3 × (−2) ＝ ' + nf(A[4][1]) + '。正 × 負 ＝ 負。', v: { n1: 5 }, ms: 1200 },
        { t: '換成 (−3)：(−3) × 2 ＝ −6、(−3) × 1 ＝ −3、(−3) × 0 ＝ 0，這次每次多 3。', v: { sb: 1, n2: 3 }, ms: 1200 },
        { t: '繼續：(−3) × (−1) ＝ ' + nf(B[3][1]) + '、(−3) × (−2) ＝ ' + nf(B[4][1]) + '。負 × 負 ＝ 正！', v: { n2: 5 }, ms: 1200 },
        { t: '倒帶影片：水位每小時下降 2 公分，記作 −2。3 小時後：(−2) × 3 ＝ −6，比現在低 6 公分。', v: { p3: 1, tm: 3 }, ms: 1300 },
        { t: '把影片倒帶 3 小時（時間記作 −3）：那時候的水位比現在高 6 公分 → (−2) × (−3) ＝ ＋6。', v: { tm: -3 }, ms: 1500, lin: ['tm'] }
      ],
      draw: function (v) {
        var s = '', t1 = 1 - v.p3;
        [[A, (1 - v.sb) * t1, v.n1, 3], [B, v.sb * t1, v.n2, -3]].forEach(function (g) {
          if (!vis(g[1])) return;
          var o = '';
          g[0].forEach(function (r, i) {
            var op = cl01(g[2] - i);
            o += S.text(134, 56 + i * 44, P(g[3]) + ' × ' + P(r[0]) + ' ＝ ' + nf(r[1]), { size: 24, op: op, fill: r[1] < 0 ? C.blue : r[1] > 0 ? C.red : C.ink });
            var x = 274 + i * 71, hgt = r[1] * 12;
            o += S.rect(x, hgt > 0 ? 160 - hgt : 160, 40, Math.abs(hgt), { fill: hgt > 0 ? C.redL : C.blueL, c: hgt > 0 ? C.red : C.blue, op: op }) + S.text(x + 20, 160 + (hgt >= 0 ? 22 : -hgt + 22), nf(r[1]), { size: 16, op: op }) + S.text(x + 20, 280, '×' + P(r[0]), { size: 15, op: op });
          });
          o += S.line(262, 160, 610, 160, { w: 2 }) + S.text(436, 30, g[3] > 0 ? '每次少 3' : '每次多 3', { size: 18, fill: C.pur });
          s += S.g(g[1], o);
        });
        if (vis(v.p3)) {
          var lv = -2 * v.tm, y0 = 190, wy = y0 - lv * 12, o2 = S.rect(220, 40, 200, 230, { rx: 10, fill: '#fff', c: C.ink, w: 3 }) + S.rect(223, wy, 194, 267 - wy, { fill: '#a5d8ff' }) +
            S.line(200, y0, 440, y0, { c: C.red, w: 2, dash: '8 6' }) + S.text(450, y0 + 6, '現在', { size: 18, anchor: 'start', fill: C.red }) + S.text(450, wy + 6, nf(lv) + ' 公分', { size: 20, anchor: 'start', fill: C.blue }) +
            S.text(110, 120, '時間', { size: 18 }) + S.text(110, 156, (v.tm >= 0 ? '＋' : '') + nf(v.tm) + ' 小時', { size: 26, fill: C.pur }) + S.text(110, 200, '(−2) × ' + P(Math.round(v.tm)), { size: 20 }) + S.text(110, 232, '＝ ' + (lv > 0 ? '＋' : '') + nf(Math.round(lv)), { size: 24, fill: lv >= 0 ? C.red : C.blue });
          s += S.g(v.p3, o2);
        }
        return s;
      } };
  };
  // ---------- J 絕對值與距離 ----------
  SEG.J = function () {
    return { title: '絕對值＝離 0 的步數；距離＝兩點之間的步數', H: 260, v0: { from: -4, d: -4, tg: 0, lab: 'A' },
      steps: [
        { t: 'A 點在 −4。|−4|（−4 的絕對值）就是：A 離 0 有幾步？', v: { from: -4, d: -4, tg: 0, lab: 'A' } },
        { t: '從 −4 一步一步走到 0：1、2、3、4，一共 4 步 → |−4| ＝ 4。', v: { d: 0 }, ms: 1600, lin: ['d'] },
        { t: 'B 點在 3。|3| 是 B 離 0 有幾步？', v: { from: 3, d: 3, tg: 0, lab: 'B' } },
        { t: '從 3 走到 0 是 3 步：|3| ＝ 3。不管在 0 的哪一邊，步數都不會是負的。', v: { d: 0 }, ms: 1300, lin: ['d'] },
        { t: '兩點的距離：A 在 −3、B 在 5。從 A 走到 B 要幾步？', v: { from: -3, d: -3, tg: 5, lab: 'A' } },
        { t: '走過 0：−3 到 0 是 3 步，0 到 5 是 5 步，共 8 步 ＝ |5 − (−3)| ＝ |8| ＝ 8。', v: { d: 5 }, ms: 2200, lin: ['d'] }
      ],
      draw: function (v) {
        var A = axis(40, 600, 170, -6, 6), s = A.s, dir = v.d >= v.from ? 1 : -1, k = Math.floor(Math.abs(v.d - v.from) + 1e-6);
        for (var i = 0; i < k; i++) { var a = A.X(v.from + dir * i), b = A.X(v.from + dir * (i + 1)); s += S.path('M' + r1(a) + ' 160 Q' + r1((a + b) / 2) + ' 112 ' + r1(b) + ' 160', { c: C.pri, w: 3 }) + S.text((a + b) / 2, 118, String(i + 1), { size: 17, fill: C.red }); }
        s += S.circ(A.X(v.tg), 170, 9, { fill: '#fff', c: C.ok, w: 4 }) + S.text(A.X(v.tg), 212 + 14, v.tg ? 'B' : '0', { size: 16, fill: C.ok });
        s += S.circ(A.X(v.from), 170, 8, { fill: C.mute }) + S.text(A.X(v.from), 226, v.lab + '＝' + nf(v.from), { size: 16, fill: C.mute });
        s += S.circ(A.X(v.d), 170, 11, { fill: C.red }) + S.text(320, 54, '走了 ' + k + ' 步', { size: 30, fill: C.red });
        return s;
      } };
  };
  // ---------- K 次方（紙對摺）＋科學記號 ----------
  // 科學記號：字串 → {c:係數字串, e:指數}；用有理數一次一次 ×10、÷10（不走浮點）
  function sciOf(str) { var h = H(), v = h.fromDec(str), e = 0; while (h.cmp(v, 10) >= 0) { v = h.div(v, 10); e++; } while (h.cmp(v, 1) < 0) { v = h.mul(v, 10); e--; } return { c: h.toDec(v), e: e }; }
  function layers(n) { var k = 1; for (var i = 0; i < n; i++) k *= 2; return k; }
  SEG.K = function () {
    var a = sciOf('36000000'), b = sciOf('0.00052');
    return { title: '次方長大（紙對摺）＋科學記號', H: 300, v0: { n: 0, sp: 0, dg: '36000000', dp: 8, d0: 8, ro: 0, res: '' },
      steps: [
        { t: '一張紙，還沒摺：1 層（2⁰ ＝ 1）。', v: { n: 0 } },
        { t: '對摺 1 次：2 層 ＝ 2¹。', v: { n: 1 } },
        { t: '再對摺：2 × 2 ＝ 4 層 ＝ 2²。', v: { n: 2 } },
        { t: '摺 3 次：2 × 2 × 2 ＝ 8 層 ＝ 2³。每摺一次就乘 2，摺 n 次是 2ⁿ 層。', v: { n: 3 } },
        { t: '摺 5 次：2⁵ ＝ ' + layers(5) + ' 層！次方長得很快。', v: { n: 5 }, ms: 1300 },
        { t: '很大的數 36000000：科學記號要寫成「1～10 之間的數 × 10 的幾次方」。', v: { sp: 1, dg: '36000000', dp: 8, d0: 8, ro: 0 } },
        { t: '小數點往左移 ' + a.e + ' 位變成 ' + a.c + '；移了 ' + a.e + ' 位就要 × 10' + sup(a.e) + '：36000000 ＝ ' + a.c + ' × 10' + sup(a.e) + '。', v: { dp: 1, ro: 1, res: a.c + ' × 10' + sup(a.e) }, ms: 2000, lin: ['dp'] },
        { t: '很小的數 0.00052：小數點要往右移，讓它變成 1～10 之間的數。', v: { dg: '000052', dp: 1, d0: 1, ro: 0 } },
        { t: '往右移 ' + (-b.e) + ' 位變成 ' + b.c + '，往右移就是 10 的負幾次方：0.00052 ＝ ' + b.c + ' × 10' + sup(b.e) + '。', v: { dp: 5, ro: 1, res: b.c + ' × 10' + sup(b.e) }, ms: 1600, lin: ['dp'] }
      ],
      draw: function (v) {
        var s = '';
        if (vis(1 - v.sp)) {
          var k = layers(Math.round(v.n)), w = 360 / (1 + v.n * 0.45), th = Math.min(4, 140 / Math.max(1, k)), o = '';
          for (var i = 0; i < k; i++) o += S.rect(320 - w / 2 + i * 0.6, 230 - (i + 1) * Math.max(th, 3), w, Math.max(th, 3) - 0.6, { fill: i % 2 ? '#fff' : C.yelL, c: '#c9a227', w: 1 });
          o += S.text(320, 50, '摺 ' + Math.round(v.n) + ' 次', { size: 24 }) + S.text(320, 88, '2' + sup(Math.round(v.n)) + ' ＝ ' + k + ' 層', { size: 30, fill: C.red });
          s += S.g(1 - v.sp, o);
        }
        if (vis(v.sp)) {
          var dg = v.dg, n = dg.length, bw = 50, x0 = 320 - n * bw / 2, dp = v.dp, fz = dg.search(/[1-9]/), lz = n - 1 - dg.split('').reverse().join('').search(/[1-9]/), o2 = '', rd = Math.round(dp);
          for (var j = 0; j < n; j++) { var faded = (j < fz && j < rd - 1) || (j > lz && j >= rd); o2 += S.rect(x0 + j * bw + 3, 100, bw - 6, 64, { rx: 8, fill: '#fff', c: '#e9d8b4', w: 2, op: faded ? 0.3 : 1 }) + S.text(x0 + j * bw + bw / 2, 146, dg.charAt(j), { size: 36, op: faded ? 0.3 : 1 }); }
          var mv = Math.abs(dp - v.d0), xd = x0 + dp * bw;
          o2 += S.circ(xd, 160, 7, { fill: C.red }) + S.text(320, 60, '小數點移了 ' + Math.round(mv) + ' 位', { size: 24, fill: C.red });
          o2 += S.text(320, 240, v.res, { size: 34, fill: C.blue, op: v.ro });
          s += S.g(v.sp, o2);
        }
        return s;
      } };
  };
  // ---------- L 因數樹 → 標準分解式 → 文氏圖 ----------
  function ftree(n) { var out = []; while (n > 1) { var p = 2; while (n % p) p++; if (p === n) break; out.push([p, n / p]); n /= p; } return out; }   // [[質數, 剩下]…]，最後剩下的是質數
  function pfOf(n) { var o = [], p = 2; while (n > 1) { while (n % p === 0) { o.push(p); n /= p; } p++; } return o; }
  function pfText(ps) { var c = {}; ps.forEach(function (p) { c[p] = (c[p] || 0) + 1; }); return Object.keys(c).map(Number).sort(function (a, b) { return a - b; }).map(function (p) { return p + (c[p] > 1 ? sup(c[p]) : ''); }).join(' × '); }
  function venn(a, b) { var A = pfOf(a), B = pfOf(b).slice(), com = [], oa = []; A.forEach(function (p) { var k = B.indexOf(p); if (k >= 0) { com.push(p); B.splice(k, 1); } else oa.push(p); }); var m = function (xs) { return xs.reduce(function (s, x) { return s * x; }, 1); }; return { com: com, oa: oa, ob: B, gcd: m(com), lcm: m(com.concat(oa, B)) }; }
  SEG.L = function (uid, part) {
    part = part || (uid === 'g7a5' ? 'a' : uid === 'g7a6' ? 'b' : ''); var N = 360, T = ftree(N), last = T[T.length - 1][1], V = venn(12, 18);
    var st = [
      { part: 'a', t: '把 360 拆成兩個數相乘，先用最小的質數 2：360 ＝ 2 × 180。', v: { r: 1, pf: 0, vn: 0, mv: 0, rs: 0 } },
      { part: 'a', t: '180 ＝ 2 × 90、90 ＝ 2 × 45。圈起來的是質數，不能再拆了。', v: { r: 3 } },
      { part: 'a', t: '45 不是 2 的倍數，換 3：45 ＝ 3 × 15、15 ＝ 3 × 5。', v: { r: T.length + 1 } },
      { part: 'a', t: '把圈起來的質數乘起來：360 ＝ ' + pfOf(N).join(' × ') + ' ＝ ' + pfText(pfOf(N)) + '（標準分解式：底數由小到大，同樣的寫成次方）。', v: { pf: 1 } },
      { part: 'b', t: '12 ＝ ' + pfText(pfOf(12)) + '、18 ＝ ' + pfText(pfOf(18)) + '。把質因數放進兩個圈圈。', v: { r: 0, pf: 0, vn: 1, mv: 0, rs: 0 } },
      { part: 'b', t: '兩個數都有的（' + V.com.join('、') + '）放中間；只有 12 有的 ' + V.oa.join('、') + ' 放左邊，只有 18 有的 ' + V.ob.join('、') + ' 放右邊。', v: { mv: 1 }, ms: 1300 },
      { part: 'b', t: '最大公因數＝中間的乘起來：' + V.com.join(' × ') + ' ＝ ' + V.gcd + '。最小公倍數＝圈圈裡全部乘起來：' + V.com.concat(V.oa, V.ob).sort().join(' × ') + ' ＝ ' + V.lcm + '。', v: { rs: 1 } }
    ].filter(function (x) { return !part || x.part === part; });
    return { title: part === 'a' ? '因數樹 → 標準分解式' : part === 'b' ? '文氏圖找最大公因數、最小公倍數' : '因數樹 → 標準分解式 → 文氏圖', H: 300, v0: { r: 0, pf: 0, vn: 0, mv: 0, rs: 0 }, steps: st,
      draw: function (v) {
        var s = '', to = cl01(1 - v.vn);
        if (vis(to)) {
          var o = '', cx = function (i) { return 250 + i * 50; }, cy = function (i) { return 30 + i * 44; }, nv = N;
          o += S.text(cx(0), cy(0) + 6, String(N), { size: 22 });
          T.forEach(function (t, i) {
            var op = cl01(v.r - i); if (!vis(op)) return;
            var px = cx(i) - 52, y = cy(i + 1);
            o += S.line(cx(i) - 6, cy(i) + 10, px + 6, y - 14, { op: op }) + S.line(cx(i) + 6, cy(i) + 10, cx(i + 1) - 4, y - 14, { op: op }) +
              S.circ(px, y, 17, { fill: C.priL, c: C.pri, w: 3, op: op }) + S.text(px, y + 7, String(t[0]), { size: 20, op: op }) + S.text(cx(i + 1), y + 7, String(t[1]), { size: 20, op: op });
            nv = t[1];
          });
          if (v.r > T.length) o += S.circ(cx(T.length), cy(T.length), 17, { fill: 'none', c: C.pri, w: 3, op: cl01(v.r - T.length) });
          o += S.text(320, 288, N + ' ＝ ' + pfText(pfOf(N)), { size: 26, fill: C.red, op: v.pf });
          s += S.g(to, o);
        }
        if (vis(v.vn)) {
          var o2 = S.circ(255, 160, 112, { fill: 'rgba(63,116,214,.08)', c: C.blue, w: 3 }) + S.circ(385, 160, 112, { fill: 'rgba(47,179,109,.08)', c: C.ok, w: 3 }) +
            S.text(170, 40, '12 的質因數', { size: 18, fill: C.blue }) + S.text(470, 40, '18 的質因數', { size: 18, fill: C.ok });
          // 起點：上排列出 12、18 的質因數；終點：放進文氏圖
          var A = pfOf(12), B = pfOf(18), usedB = [], chips = [];
          A.forEach(function (p, i) { var k = V.com.indexOf(p) >= 0 && chips.filter(function (c) { return c.end === 'c' && c.p === p; }).length < V.com.filter(function (q) { return q === p; }).length; chips.push({ p: p, sx: 120 + i * 40, sy: 76, end: k ? 'c' : 'a' }); });
          B.forEach(function (p, i) { var k = usedB.filter(function (q) { return q === p; }).length < V.com.filter(function (q) { return q === p; }).length; if (k) usedB.push(p); chips.push({ p: p, sx: 430 + i * 40, sy: 76, end: k ? 'cb' : 'b' }); });
          var ia = 0, ib = 0, ic = 0, icb = 0;
          chips.forEach(function (c) {
            var ex, ey, op = 1;
            if (c.end === 'a') { ex = 200; ey = 150 + (ia++) * 44; } else if (c.end === 'b') { ex = 440; ey = 150 + (ib++) * 44; } else if (c.end === 'c') { ex = 320; ey = 140 + (ic++) * 44; } else { ex = 320; ey = 140 + (icb++) * 44; op = 1 - v.mv; }
            var x = lerp(c.sx, ex, v.mv), y = lerp(c.sy, ey, v.mv);
            o2 += S.circ(x, y, 17, { fill: '#fff', c: C.pri, w: 3, op: op }) + S.text(x, y + 7, String(c.p), { size: 20, op: op });
          });
          o2 += S.text(320, 294, '最大公因數 ' + V.gcd + '　最小公倍數 ' + V.lcm, { size: 24, fill: C.red, op: v.rs });
          s += S.g(v.vn, o2);
        }
        return s;
      } };
  };
  // ---------- M 指數律 ----------
  SEG.M = function () {
    var chip = function (x, y, op, cross) { return S.circ(x, y, 18, { fill: C.yelL, c: C.yel, w: 3, op: op }) + S.text(x, y + 7, '2', { size: 20, op: op }) + (cross ? S.line(x - 16, y + 16, x + 16, y - 16, { c: C.no, w: 4, op: cross }) : ''); };
    var pw = function (n) { var k = 1; for (var i = 0; i < n; i++) k *= 2; return k; };
    return { title: '指數律：把次方拆開數個數', H: 300, v0: { s1: 1, m1: 0, s2: 0, s3: 0, c3: 0 },
      steps: [
        { t: '2³ 是 3 個 2 相乘，2² 是 2 個 2 相乘。', v: { s1: 1, m1: 0, s2: 0, s3: 0, c3: 0 } },
        { t: '2³ × 2²：把兩堆倒在一起數，一共 ' + (3 + 2) + ' 個 2 → 2⁵ ＝ ' + pw(5) + '。指數相加：3 ＋ 2 ＝ 5。', v: { m1: 1 }, ms: 1300 },
        { t: '(2³)² ＝ 2³ × 2³：兩堆、每堆 3 個 2 → ' + 3 * 2 + ' 個 2 → 2⁶ ＝ ' + pw(6) + '。指數相乘：3 × 2 ＝ 6。', v: { s1: 0, s2: 1 } },
        { t: '2⁵ ÷ 2²：上面 5 個 2、下面 2 個 2，上下各劃掉 2 個（2 ÷ 2 ＝ 1）。', v: { s2: 0, s3: 1 } },
        { t: '剩下 ' + (5 - 2) + ' 個 2 → 2³ ＝ ' + pw(3) + '。指數相減：5 − 2 ＝ 3。', v: { c3: 1 } }
      ],
      draw: function (v) {
        var s = '', i;
        if (vis(v.s1)) {
          var o = '';
          for (i = 0; i < 5; i++) { var a = i < 3, sx = a ? 110 + i * 46 : 420 + (i - 3) * 46, ex = 228 + i * 46; o += chip(lerp(sx, ex, v.m1), lerp(130, 140, v.m1), 1); }
          o += S.text(156, 196, '2³', { size: 28, op: 1 - v.m1 }) + S.text(443, 196, '2²', { size: 28, op: 1 - v.m1 }) + S.text(300, 196, '×', { size: 30, op: 1 - v.m1 }) +
            S.text(320, 210, '5 個 2 ＝ 2⁵ ＝ ' + pw(5), { size: 28, fill: C.red, op: v.m1 });
          s += S.g(v.s1, o);
        }
        if (vis(v.s2)) {
          var o2 = '';
          for (var g = 0; g < 2; g++) { o2 += S.rect(80 + g * 260, 90, 200, 80, { rx: 14, c: C.pur, w: 3, dash: '8 6' }) + S.text(180 + g * 260, 76, '2³', { size: 24, fill: C.pur }); for (i = 0; i < 3; i++) o2 += chip(120 + g * 260 + i * 60, 130, 1); }
          o2 += S.text(320, 230, '6 個 2 ＝ 2⁶ ＝ ' + pw(6), { size: 28, fill: C.red });
          s += S.g(v.s2, o2);
        }
        if (vis(v.s3)) {
          var o3 = S.line(160, 150, 480, 150, { w: 4 });
          for (i = 0; i < 5; i++) o3 += chip(204 + i * 58, 104, 1, i < 2 ? v.c3 : 0);
          for (i = 0; i < 2; i++) o3 += chip(204 + i * 58, 196, 1, v.c3);
          o3 += S.text(320, 270, '剩 3 個 2 ＝ 2³ ＝ ' + pw(3), { size: 28, fill: C.red, op: v.c3 });
          s += S.g(v.s3, o3);
        }
        return s;
      } };
  };
  // ---------- N 神秘盒子（代數入門第 1 關）----------
  function tryX(f, lo, hi) { var out = []; for (var x = lo; x <= hi; x++) if (f(x)) out.push(x); return out; }
  SEG.N = function () {
    var x1 = tryX(function (x) { return x + 3 === 8; }, 0, 20)[0], x2 = tryX(function (x) { return x + x + 3 === 11; }, 0, 20)[0];
    var marbles = function (n, x0, y0, per, op) { var o = ''; for (var i = 0; i < n; i++) o += S.circ(x0 + (i % per) * 24, y0 + Math.floor(i / per) * 24, 10, { fill: C.blueL, c: C.blue, w: 2, op: op }); return o; };
    var box = function (x, y, open, n, op) { var o = S.rect(x, y, 84, 70, { rx: 8, fill: open > 0.5 ? '#fff' : C.yelL, c: '#b08900', w: 3, op: op }) + S.text(x + 42, y + 46, 'x', { size: 34, fill: '#b08900', op: op * (1 - open) }); return o + (open > 0.01 ? marbles(n, x + 18, y + 18, 3, open * op) : ''); };
    return { title: '神秘盒子：x 是「還不知道、但固定的一個數」', H: 300, v0: { s1: 1, s2: 0, tr: 0, ob: 0, ob2: 0 },
      steps: [
        { t: '盒子裡裝了一些彈珠，我們還不知道有幾顆，就先叫它 x。', v: { s1: 1, tr: 0, ob: 0 } },
        { t: '盒子 ＋ 3 顆 ＝ 8 顆，寫成 x ＋ 3 ＝ 8。x 是多少？', v: { tr: 0.01 } },
        { t: '用試的：x ＝ ' + (x1 - 2) + ' → ' + (x1 + 1) + '，不對；x ＝ ' + (x1 - 1) + ' → ' + (x1 + 2) + '，不對；x ＝ ' + x1 + ' → 8，對了！', v: { tr: 3 }, ms: 1500 },
        { t: '打開盒子：真的是 ' + x1 + ' 顆。在這一題裡，x 就是 ' + x1 + '，不會變。', v: { ob: 1 } },
        { t: '兩個一樣的盒子都寫 x：裡面一定一樣多。x ＋ x ＋ 3 ＝ 11。', v: { s1: 0, s2: 1, ob2: 0 } },
        { t: '試 x ＝ ' + x2 + '：' + x2 + ' ＋ ' + x2 + ' ＋ 3 ＝ 11 ✓。同一題裡每個 x 都是同一個數，所以兩個盒子都是 ' + x2 + ' 顆。', v: { ob2: 1 } }
      ],
      draw: function (v) {
        var s = '';
        if (vis(v.s1)) {
          var o = box(60, 60, v.ob, x1, 1) + S.text(176, 108, '＋', { size: 32, op: v.tr > 0 ? 1 : 0 }) + marbles(3, 206, 84, 3, v.tr > 0 ? 1 : 0) + S.text(300, 108, '＝', { size: 32, op: v.tr > 0 ? 1 : 0 }) + marbles(8, 336, 84, 4, v.tr > 0 ? 1 : 0);
          if (v.tr > 0.5) for (var i = 0; i < 3; i++) { var xx = x1 - 2 + i, op = cl01(v.tr - i); o += S.text(160, 196 + i * 32, 'x ＝ ' + xx + ' → ' + xx + ' ＋ 3 ＝ ' + (xx + 3) + (xx + 3 === 8 ? '  ✓' : '  ✗'), { size: 22, anchor: 'start', op: op, fill: xx + 3 === 8 ? C.ok : C.no }); }
          s += S.g(v.s1, o);
        }
        if (vis(v.s2)) {
          var o2 = box(40, 80, v.ob2, x2, 1) + S.text(146, 128, '＋', { size: 30 }) + box(166, 80, v.ob2, x2, 1) + S.text(272, 128, '＋', { size: 30 }) + marbles(3, 300, 104, 3, 1) + S.text(390, 128, '＝', { size: 30 }) + marbles(11, 420, 92, 4, 1);
          o2 += S.text(320, 250, 'x ＋ x ＋ 3 ＝ 11', { size: 28, fill: C.red });
          s += S.g(v.s2, o2);
        }
        return s;
      } };
  };
  // ---------- O 代數磚（第 2 關）----------
  SEG.O = function () {
    var bar = function (x, y, op, lab) { return S.rect(x, y, 110, 30, { rx: 6, fill: C.blueL, c: C.blue, w: 3, op: op }) + S.text(x + 55, y + 22, lab || 'x', { size: 19, fill: C.blue, op: op }); };
    var sq = function (x, y, op) { return S.rect(x, y, 30, 30, { rx: 5, fill: C.yelL, c: C.yel, w: 3, op: op }) + S.text(x + 15, y + 22, '1', { size: 16, op: op }); };
    var ev = function (a, b, x) { return a * x + b; };
    return { title: '代數磚：長條＝x、小方塊＝1，同類才合併', H: 300, v0: { s0: 1, s1: 0, k4: 0, s2: 0, m2: 0, s3: 0, s4: 0, m4: 0 },
      steps: [
        { t: '長條代表 x（長度還不知道），小方塊代表 1。', v: { s0: 1 } },
        { t: '3x 就是三根長條。如果 x ＝ 4：3x ＝ 4 ＋ 4 ＋ 4 ＝ ' + ev(3, 0, 4) + '（不是 34！）。', v: { s0: 0, s1: 1, k4: 0 } },
        { t: '把 x ＝ 4 放進長條裡，三根都是 4：3 × 4 ＝ 12。', v: { k4: 1 } },
        { t: '(2x ＋ 3) ＋ (x ＋ 1)：長條跟長條放一起、方塊跟方塊放一起 → 3x ＋ 4。', v: { s1: 0, s2: 1, m2: 0 } },
        { t: '整理好了：3 根長條、4 個方塊 ＝ 3x ＋ 4。', v: { m2: 1 }, ms: 1300 },
        { t: '長條和方塊不是同類，不能合併：2x ＋ 3 不是 5x。代 x ＝ 2 看看：2 × 2 ＋ 3 ＝ ' + ev(2, 3, 2) + '，5 × 2 ＝ ' + ev(5, 0, 2) + '，不一樣。', v: { s2: 0, s3: 1 } },
        { t: '2(x ＋ 3) 是兩份 (x ＋ 3)。', v: { s3: 0, s4: 1, m4: 0 } },
        { t: '拼起來：2 根長條、6 個方塊 → 2(x ＋ 3) ＝ 2x ＋ 6（不是 2x ＋ 3，每一項都要乘 2）。', v: { m4: 1 }, ms: 1300 }
      ],
      draw: function (v) {
        var s = '', i;
        if (vis(v.s0)) s += S.g(v.s0, bar(150, 110) + S.text(205, 180, 'x（長條）', { size: 20 }) + sq(420, 110) + S.text(435, 180, '1（小方塊）', { size: 20 }));
        if (vis(v.s1)) { var o = ''; for (i = 0; i < 3; i++) o += bar(140, 60 + i * 44, 1, v.k4 > 0.5 ? '4' : 'x'); o += S.text(420, 110, '3x', { size: 40, fill: C.blue }) + S.text(420, 170, '＝ 12', { size: 34, fill: C.red, op: v.k4 }); s += S.g(v.s1, o); }
        if (vis(v.s2)) {
          var o2 = '', A = [['b', 40, 60], ['b', 40, 100], ['s', 170, 60], ['s', 210, 60], ['s', 250, 60]], B = [['b', 380, 60], ['s', 510, 60]];
          var tb = 0, ts = 0;
          A.concat(B).forEach(function (t) { var ex = t[0] === 'b' ? 110 : 330 + (ts % 4) * 40, ey = t[0] === 'b' ? 150 + (tb++) * 40 : 160 + Math.floor(ts++ / 4) * 40, x = lerp(t[1], ex, v.m2), y = lerp(t[2], ey, v.m2); o2 += t[0] === 'b' ? bar(x, y) : sq(x, y); });
          o2 += S.text(150, 40, '2x ＋ 3', { size: 22, op: 1 - v.m2 }) + S.text(450, 40, 'x ＋ 1', { size: 22, op: 1 - v.m2 }) + S.text(320, 290, '3x ＋ 4', { size: 30, fill: C.red, op: v.m2 });
          s += S.g(v.s2, o2);
        }
        if (vis(v.s3)) { var o3 = bar(40, 70) + bar(40, 110) + sq(170, 70) + sq(210, 70) + sq(250, 70) + S.text(320, 110, '≠', { size: 44, fill: C.no }); for (i = 0; i < 5; i++) o3 += bar(380 - (i % 2) * 0, 40 + i * 38); o3 += S.text(160, 230, 'x＝2：' + ev(2, 3, 2), { size: 24 }) + S.text(440, 260, 'x＝2：' + ev(5, 0, 2), { size: 24 }); s += S.g(v.s3, o3); }
        if (vis(v.s4)) {
          var o4 = '', k = 0;
          for (var r = 0; r < 2; r++) {
            var bx = lerp(60, 60, v.m4), by = lerp(70 + r * 70, 70 + r * 44, v.m4); o4 += bar(bx, by);
            for (i = 0; i < 3; i++) { var sx = lerp(190 + i * 40, 330 + (k % 3) * 40, v.m4), sy = lerp(70 + r * 70, 70 + Math.floor(k / 3) * 44, v.m4); o4 += sq(sx, sy); k++; }
            o4 += S.rect(50, 60 + r * 70, 300, 50, { rx: 10, c: C.pur, w: 2, dash: '6 5', op: 1 - v.m4 });
          }
          o4 += S.text(500, 120, '2(x ＋ 3)', { size: 28, op: 1 - v.m4 }) + S.text(320, 250, '＝ 2x ＋ 6', { size: 32, fill: C.red, op: v.m4 });
          s += S.g(v.s4, o4);
        }
        return s;
      } };
  };
  // ---------- P 天平＋氣球（第 3 關）----------
  SEG.P = function () {
    var h = H(), it = function (a, b) { return itemsOf(L(a, b)); };
    var E1 = parseEq('3x+2=14'), s1 = solveSteps(E1), x1 = s1.end.x, E2 = parseEq('x-3=2'), x2 = solveSteps(E2).end.x, E3 = parseEq('x/2=3'), x3 = solveSteps(E3).end.x;
    return { title: '天平＋氣球：兩邊同加、同減、同乘、同除', H: 330, v0: { tilt: 0, L: it(3, 2), R: it(0, 14), op: '', eq: '3x ＋ 2 ＝ 14', oo: 0 },
      steps: [
        { t: '天平左邊：3 個 x 盒子和 2 個砝碼；右邊 14 個砝碼。天平平衡，所以 3x ＋ 2 ＝ 14。', v: { tilt: 0, L: it(3, 2), R: it(0, 14), op: '', eq: '3x ＋ 2 ＝ 14' } },
        { t: '如果只拿走左邊的 2 個砝碼……左邊變輕，天平就歪了！只做一邊不行。', v: { L: it(3, 0), tilt: 12, op: '', eq: '3x ？ 14' }, ms: 1200 },
        { t: '兩邊都拿走 2 個砝碼（兩邊同減 2）：3x ＝ 12，又平衡了。', v: { R: it(0, 12), tilt: 0, op: '−2', oo: 1, eq: '3x ＝ 12' }, ms: 1200 },
        { t: '兩邊都分成 3 份、各留 1 份（兩邊同除以 3）：x ＝ ' + h.fmt(x1) + '。驗算：3 × ' + h.fmt(x1) + ' ＋ 2 ＝ 14 ✓', v: { L: it(1, 0), R: it(0, x1), op: '÷3', eq: 'x ＝ ' + h.fmt(x1) } },
        { t: '氣球往上拉，代表負數：x 盒子綁 3 顆氣球是 x − 3，右邊 2 個砝碼：x − 3 ＝ 2。', v: { L: it(1, -3), R: it(0, 2), op: '', eq: 'x − 3 ＝ 2' } },
        { t: '兩邊同放 3 個砝碼（兩邊同加 3）：左邊 3 個砝碼和 3 顆氣球抵消成 0 → x ＝ ' + h.fmt(x2) + '。', v: { L: it(1, 0), R: it(0, x2), op: '＋3', eq: 'x ＝ ' + h.fmt(x2) } },
        { t: '同乘：半個盒子（x/2）和 3 個砝碼一樣重；兩邊都變 2 倍（兩邊同乘 2）。', v: { L: itemsOf(L(h.R(1, 2), 0)), R: it(0, 3), op: '', eq: 'x/2 ＝ 3' } },
        { t: '一整個盒子 ＝ 6 個砝碼：x ＝ ' + h.fmt(x3) + '。兩邊做一樣的事，天平一直保持平衡。', v: { L: it(1, 0), R: it(0, x3), op: '×2', eq: 'x ＝ ' + h.fmt(x3) } }
      ],
      draw: function (v) { return balSVG(v.L, v.R, { tilt: v.tilt, op: v.op, py: 140 }) + S.text(320, 40, v.eq, { size: 30, fill: v.tilt > 1 ? C.no : C.ink }); } };
  };
  // ---------- Q 移項是捷徑（第 4 關）----------
  SEG.Q = function () {
    var mk = function (str) { var E = parseEq(str), s = solveSteps(E); return { E: E, s: s }; }, A = mk('2x+5=13'), B = mk('4x=x+9'), h = H();
    var st = [], add = function (G, sc) {
      G.s.rows.forEach(function (r, i) {
        if (!i) { st.push({ t: '同一題，兩種寫法對照：左邊「兩邊同做」、右邊「移項」。題目：' + ptxt(ltxt(r.L)) + ' ＝ ' + ptxt(ltxt(r.R)), v: { sc: sc, n: 1 } }); return; }
        st.push({ t: '左：' + r.txt + '；右：' + r.sc + '。兩種寫法得到一樣的 ' + ptxt(ltxt(r.L)) + ' ＝ ' + ptxt(ltxt(r.R)) + '。', v: { n: i + 1 } });
      });
      var x = G.s.end.x;
      st.push({ t: '驗算：把 x ＝ ' + h.fmt(x) + ' 代回原式，左邊 ' + h.fmt(lval(G.E.L, x)) + '、右邊 ' + h.fmt(lval(G.E.R, x)) + '，一樣 ✓。移項只是「兩邊同做」的簡寫。', v: { n: G.s.rows.length + 1 } });
    };
    add(A, 0); add(B, 1);
    var col = function (G, n, x0, w, sc) {
      var o = S.text(x0 + w / 2, 30, sc ? '移項捷徑' : '兩邊同做', { size: 20, fill: sc ? C.red : C.blue });
      G.s.rows.forEach(function (r, i) {
        var op = cl01(n - i), y = 70 + i * 84, sm = i ? ptxt(sc ? (r.smid ? r.sc + '：' + r.smid : r.sc) : (r.mid ? r.txt.replace(/（.*）/, '') + '：' + r.mid : r.txt)).split('：') : [];
        o += S.text(x0 + 10, y, ptxt(ltxt(r.L)) + ' ＝ ' + ptxt(ltxt(r.R)), { size: 22, anchor: 'start', op: op });
        sm.forEach(function (t, j) { o += S.text(x0 + 10, y - 28 - 26 * (sm.length - 1 - j), t + (j < sm.length - 1 ? '：' : ''), { size: 16, anchor: 'start', fill: sc ? C.red : C.blue, op: op }); });
      });
      var x = G.s.end.x, y2 = 28 + G.s.rows.length * 84;
      o += S.text(x0 + 10, y2, '驗算 ✓ x ＝ ' + h.fmt(x), { size: 20, anchor: 'start', fill: C.ok, op: cl01(n - G.s.rows.length) });
      return o;
    };
    return { title: '移項是捷徑：每一步都是「兩邊同做」', H: 310, v0: { sc: 0, n: 0 }, steps: st,
      draw: function (v) { var G = Math.round(v.sc) ? B : A; return S.line(320, 14, 320, 300, { c: C.grid, w: 2 }) + col(G, v.n, 4, 312, 0) + col(G, v.n, 326, 312, 1); } };
  };
  // ---------- R 線段圖列式（第 5 關）----------
  SEG.R = function () {
    var E = parseEq('x+(x+6)=30'), s = solveSteps(E), x = H().fmt(s.end.x), xv = +x, sc = 420 / 30;
    var rows = s.rows.slice(1).map(function (r) { return ptxt(ltxt(r.L)) + ' ＝ ' + ptxt(ltxt(r.R)); });
    return { title: '線段圖列式：故事 → 圖 → 方程式', H: 300, v0: { b1: 0, b2: 0, b3: 0, e1: 0, e2: 0, e3: 0 },
      steps: [
        { t: '故事：哥哥比弟弟多 6 張卡片，兩人一共 30 張。弟弟有幾張？', v: {} },
        { t: '畫線段圖：弟弟一段。題目問弟弟，就設弟弟有 x 張。', v: { b1: 1 } },
        { t: '哥哥比弟弟多 6：先畫一段一樣長的 x，再接上 6。', v: { b2: 1 } },
        { t: '兩人合起來是 30：x ＋ (x ＋ 6) ＝ 30。', v: { b3: 1, e1: 1 } },
        { t: '解方程式：' + rows.join(' → ') + '。', v: { e2: 1 } },
        { t: '驗算：弟弟 ' + x + '、哥哥 ' + (xv + 6) + '，' + x + ' ＋ ' + (xv + 6) + ' ＝ ' + (xv + xv + 6) + ' ✓，哥哥比弟弟多 6 ✓。答：弟弟有 ' + x + ' 張。', v: { e3: 1 } }
      ],
      draw: function (v) {
        var x0 = 110, w = xv * sc, s = S.text(320, 34, '哥哥比弟弟多 6 張，兩人共 30 張', { size: 20 });
        s += S.text(96, 92, '弟弟', { size: 20, anchor: 'end', op: v.b1 }) + S.rect(x0, 68, w, 34, { rx: 5, fill: C.yelL, c: C.ink, op: v.b1 }) + S.text(x0 + w / 2, 92, 'x', { size: 22, op: v.b1 });
        s += S.text(96, 148, '哥哥', { size: 20, anchor: 'end', op: v.b2 }) + S.rect(x0, 124, w, 34, { rx: 5, fill: C.yelL, c: C.ink, op: v.b2 }) + S.text(x0 + w / 2, 148, 'x', { size: 22, op: v.b2 }) + S.rect(x0 + w, 124, 6 * sc, 34, { rx: 5, fill: C.blueL, c: C.ink, op: v.b2 }) + S.text(x0 + w + 3 * sc, 148, '6', { size: 20, op: v.b2 });
        s += S.path('M' + (x0 + w + 6 * sc + 14) + ' 70 q14 0 14 14 v30 l10 6 l-10 6 v30 q0 14 -14 14', { c: C.red, w: 3, op: v.b3 }) + S.text(x0 + w + 6 * sc + 54, 126, '30', { size: 24, fill: C.red, op: v.b3, anchor: 'start' });
        s += S.text(320, 200, 'x ＋ (x ＋ 6) ＝ 30', { size: 26, fill: C.red, op: v.e1 }) + S.text(320, 240, rows.join(' → '), { size: 19, op: v.e2 }) + S.text(320, 280, '答：弟弟有 ' + x + ' 張', { size: 24, fill: C.ok, op: v.e3 });
        return s;
      } };
  };
  // ---------- S 兩座天平疊起來＝加減消去 ----------
  function solve2(a1, b1, c1, a2, b2, c2) { var out = []; for (var x = -20; x <= 20; x++) for (var y = -20; y <= 20; y++) if (a1 * x + b1 * y === c1 && a2 * x + b2 * y === c2) out.push([x, y]); return out; }
  SEG.S = function () {
    var R = function (n) { return H().R(n); }, sol = solve2(1, 1, 10, 1, -1, 4)[0];
    var A = [{ k: 'x', c: R(1) }, { k: 'y', c: R(1) }], B = [{ k: 'x', c: R(1) }, { k: 'y', c: R(-1) }];
    return { title: '兩座天平疊起來＝加減消去', H: 330, v0: { sc: 0, CL: A.concat(B), CR: [{ k: '1', c: R(14) }], eq: 'x＋y＋x−y ＝ 10＋4', so: 0 },
      steps: [
        { t: '第一座天平：x ＋ y ＝ 10。第二座天平：x − y ＝ 4（y 綁成氣球，往上拉）。', v: { sc: 0 } },
        { t: '把兩座天平的東西疊到同一座：左邊放 x ＋ y 和 x − y，右邊放 10 和 4。兩邊加的一樣重，還是平衡。', v: { sc: 1, CL: A.concat(B), CR: [{ k: '1', c: R(10) }, { k: '1', c: R(4) }], eq: '(x ＋ y) ＋ (x − y) ＝ 10 ＋ 4' } },
        { t: '一個 y 盒子和一個 y 氣球抵消成 0：2x ＝ 14。', v: { CL: [{ k: 'x', c: R(2) }], CR: [{ k: '1', c: R(14) }], eq: '2x ＝ 14' } },
        { t: '兩邊同除以 2：x ＝ ' + sol[0] + '。代回第一座：' + sol[0] + ' ＋ y ＝ 10，所以 y ＝ ' + sol[1] + '。', v: { CL: [{ k: 'x', c: R(1) }], CR: [{ k: '1', c: R(sol[0]) }], eq: 'x ＝ ' + sol[0] + '，y ＝ ' + sol[1] } },
        { t: '驗算第二座：' + sol[0] + ' − ' + sol[1] + ' ＝ ' + (sol[0] - sol[1]) + ' ✓。把兩座天平疊起來（兩式相加），y 就消掉了：這就是加減消去法。', v: { so: 1 } }
      ],
      draw: function (v) {
        var s = '';
        if (vis(1 - v.sc)) s += S.g(1 - v.sc, '<g transform="translate(0 50) scale(.75)" style="--f:31.8px">' + balSVG(A, [{ k: '1', c: R(10) }], { cx: 213, py: 150, arm: 118 }) + '</g><g transform="translate(320 50) scale(.75)" style="--f:31.8px">' + balSVG(B, [{ k: '1', c: R(4) }], { cx: 213, py: 150, arm: 118 }) + '</g>' +
          S.text(160, 36, 'x ＋ y ＝ 10', { size: 24 }) + S.text(480, 36, 'x − y ＝ 4', { size: 24 }));
        if (vis(v.sc)) s += S.g(v.sc, balSVG(v.CL, v.CR, { py: 150 }) + S.text(320, 40, v.eq, { size: 26, fill: C.red }) + S.text(320, 322, '驗算：' + sol[0] + ' ＋ ' + sol[1] + ' ＝ 10 ✓　' + sol[0] + ' − ' + sol[1] + ' ＝ 4 ✓', { size: 20, fill: C.ok, op: v.so }));
        return s;
      } };
  };
  // ---------- T 直線上每一個點都是解 ----------
  SEG.T = function (uid, part) {
    part = part || (uid === 'g7b1' ? 'a' : ''); var pts = [0, 1, 2, 3, 4].map(function (x) { return [x, 4 - x]; });
    var st = [
      { part: 'a', t: 'x ＋ y ＝ 4 的解有很多組：x ＝ 0 時 y ＝ 4、x ＝ 1 時 y ＝ 3……每一組都是一個數對 (x, y)。', v: { pr: 2, ln: 0, ex: 0, vx: 0, hy: 0 } },
      { part: 'a', t: 'x ＝ 0、1、2、3、4 都算出 y，點在坐標上：全部排成一直線！', v: { pr: 5 }, ms: 1300 },
      { part: 'a', t: '連起來：直線上每一個點都是解，例如 (1.5, 2.5)：1.5 ＋ 2.5 ＝ 4 ✓。不在線上的點，例如 (3, 3)：3 ＋ 3 ＝ 6，不是解。', v: { ln: 1, ex: 1 } },
      { part: 'b', t: 'x ＝ 2 的圖形：不管 y 是多少，x 都是 2 → 一條直直的線（跟 y 軸平行）。', v: { pr: 0, ln: 0, ex: 0, vx: 1 } },
      { part: 'b', t: 'y ＝ −1 的圖形：不管 x 是多少，y 都是 −1 → 一條橫的線（跟 x 軸平行）。', v: { vx: 0.25, hy: 1 } }
    ].filter(function (x) { return !part || x.part === part; });
    return { title: part === 'a' ? '二元一次方程式的解排成一直線' : '直線上每一個點都是解；x＝c、y＝c 的線', H: 300, v0: { pr: 0, ln: 0, ex: 0, vx: 0, hy: 0 }, steps: st,
      draw: function (v) {
        var g = 28, ox = 40 + 3 * g, oy = 20 + 6 * g, X = function (x) { return ox + x * g; }, Y = function (y) { return oy - y * g; }, s = '', i;
        for (i = -3; i <= 6; i++) { s += S.line(X(i), Y(6), X(i), Y(-3), { c: i ? C.grid : C.ink, w: i ? 1 : 2 }) + S.line(X(-3), Y(i), X(6), Y(i), { c: i ? C.grid : C.ink, w: i ? 1 : 2 }); if (i) { var od = i % 2 ? 'g7-odd' : ''; s += S.text(X(i), Y(0) + 18, nf(i), { size: 12, cls: od }) + S.text(X(0) - 6, Y(i) + 5, nf(i), { size: 12, anchor: 'end', cls: od }); } }
        s += S.text(X(6) + 10, Y(0) + 5, 'x', { size: 16, anchor: 'start' }) + S.text(X(0) + 8, Y(6) + 14, 'y', { size: 16, anchor: 'start' });
        s += S.line(X(-2), Y(6), X(6), Y(-2), { c: C.red, w: 3, op: v.ln });
        pts.forEach(function (p, k) { var op = cl01(v.pr - k); s += S.circ(X(p[0]), Y(p[1]), 7, { fill: C.red, op: op }) + S.text(390, 70 + k * 30, 'x ＝ ' + p[0] + ' → y ＝ ' + p[1] + '　(' + p[0] + ', ' + p[1] + ')', { size: 18, anchor: 'start', op: op }); });
        s += S.circ(X(1.5), Y(2.5), 7, { fill: C.ok, op: v.ex }) + S.text(X(1), Y(4), '(1.5, 2.5) ✓', { size: 14, anchor: 'start', fill: C.ok, op: v.ex }) + S.text(X(3), Y(3) + 6, '✗', { size: 22, fill: C.no, op: v.ex }) + S.text(X(3) + 14, Y(3) + 6, '(3, 3)', { size: 14, anchor: 'start', fill: C.no, op: v.ex });
        s += S.line(X(2), Y(6), X(2), Y(-3), { c: C.blue, w: 4, op: v.vx }) + S.text(X(2) + 8, Y(5.4), 'x ＝ 2', { size: 18, anchor: 'start', fill: C.blue, op: v.vx });
        s += S.line(X(-3), Y(-1), X(6), Y(-1), { c: C.pur, w: 4, op: v.hy }) + S.text(X(6) - 4, Y(-1) + 24, 'y ＝ −1', { size: 18, anchor: 'end', fill: C.pur, op: v.hy });
        s += S.text(500, 40, 'x ＋ y ＝ 4', { size: 24, fill: C.red, op: cl01(v.pr) });
        return s;
      } };
  };
  // ---------- U 乘以 −1：不等號反向 ----------
  function ineqOK(a, b, c) { var out = []; for (var x = -10; x <= 10; x++) if (a * x < c) out.push(x); return out; }   // ax < c 的整數解（暴力）
  SEG.U = function () {
    return { title: '乘以 −1：數線照鏡子，不等號反向', H: 270, v0: { m: 1, mo: 0, sg: '2 ＜ 5', s2: 0, ry: 0 },
      steps: [
        { t: '數線上的 2 和 5：2 在 5 的左邊，所以 2 ＜ 5。', v: { m: 1, mo: 0, sg: '2 ＜ 5', s2: 0, ry: 0 } },
        { t: '兩個數都乘以 −1：以 0 為鏡子翻到另一邊，變成 −2 和 −5。', v: { m: -1, mo: 1, sg: '' }, ms: 1600 },
        { t: '現在 −2 在右邊、−5 在左邊：−2 ＞ −5。乘以負數，大小反過來，不等號要轉向！', v: { sg: '−2 ＞ −5' } },
        { t: '解 −2x ＜ 6：兩邊同除以 −2（負數），不等號轉向：x ＞ −3。', v: { s2: 1, ry: 1 } },
        { t: '檢查：x ＝ 0 → −2 × 0 ＝ 0 ＜ 6 ✓；x ＝ −4 → −2 × (−4) ＝ 8，不小於 6 ✗。所以是 x ＞ −3（不含 −3，空心圓）。', v: {} }
      ],
      draw: function (v) {
        var A = axis(40, 600, 150, -7, 7), s = A.s + S.line(A.X(0), 60, A.X(0), 200, { c: C.pur, w: 2, dash: '6 6', op: v.mo * (1 - v.s2) });
        var p = function (val, lab, col) { var x = A.X(val * v.m); return S.circ(x, 150, 10, { fill: col }) + S.text(x, 128, nf(Math.round(val * v.m * 10) / 10), { size: 20, fill: col }) + S.text(x, 104, lab, { size: 16, fill: col }); };
        if (vis(1 - v.s2)) s += S.g(1 - v.s2, p(2, 'A', C.blue) + p(5, 'B', C.red) + S.text(320, 46, v.sg, { size: 32 }));
        if (vis(v.s2)) {
          var x3 = A.X(-3);
          s += S.g(v.s2, S.text(320, 40, '−2x ＜ 6　→　x ＞ −3', { size: 28, fill: C.red }) + S.line(x3, 120, 610, 120, { c: C.red, w: 5, op: v.ry }) + S.path('M622 120 l-14 -8 v16 z', { fill: C.red, op: v.ry }) + S.circ(x3, 120, 9, { fill: '#fff', c: C.red, w: 4, op: v.ry }));
        }
        return s;
      } };
  };

  // ================= 9 個互動元件 =================
  var W = {};
  function head(el, title, lede) { el.classList.add('g7ui'); return '<h2>🧩 ' + esc(title) + '</h2><p class="g7-lede">' + lede + '</p>'; }
  function modeBar(list, cur) { return '<div class="g7-modes" role="group" aria-label="模式">' + list.map(function (m) { return btn(m[1], 'data-mode="' + m[0] + '" aria-pressed="' + (m[0] === cur) + '"'); }).join('') + '</div>'; }
  function setModeBtns(el, cur) { Array.prototype.forEach.call(el.querySelectorAll('[data-mode]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === cur)); }); }
  function stepper(name, lab) { return '<span class="g7-step"><b>' + lab + '</b> ' + btn('−', 'data-dec="' + name + '" aria-label="' + lab + '減 1"') + '<span class="g7-val" data-v="' + name + '"></span>' + btn('＋', 'data-inc="' + name + '" aria-label="' + lab + '加 1"') + '</span>'; }

  // ---------- numline ----------
  function snap(v, st, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(v / st) * st)); }
  function ineqText(e, rel) { return 'x ' + { '>': '＞', '>=': '≥', '<': '＜', '<=': '≤' }[rel] + ' ' + nf(e); }
  function ineqHas(e, rel, x) { return rel === '>' ? x > e : rel === '>=' ? x >= e : rel === '<' ? x < e : x <= e; }
  W.numline = function (el, spec) {
    var st = { mode: spec.mode || 'drag', a: -3, e: 2, rel: '>', wa: 2, wop: '-', wb: -3, pos: 2, face: -1, st: 2, run: null };
    el.innerHTML = head(el, '數線', '拖拉橘色的點（或按 ◀ ▶），看看數線上的數。') + modeBar([['drag', '📍 拖點看數值'], ['mirror', '🪞 相反數鏡子'], ['walk', '🚶 走路加減'], ['ineq', '➡️ 不等式']], st.mode) +
      '<svg class="g7-svg" viewBox="0 0 640 196" role="img" aria-label="數線"></svg><p class="g7-info" aria-live="polite"></p><div class="g7-ctl g7-sub"></div>';
    var svg = $q(el, 'svg'), info = $q(el, '.g7-info'), sub = $q(el, '.g7-sub'), A = axis(40, 600, 120, -10, 10);
    function ctl() {
      if (st.mode === 'walk') sub.innerHTML = stepper('wa', '起點') + btn(st.wop === '+' ? '＋' : '−', 'data-a="op" aria-label="加或減（按一下切換）"') + stepper('wb', '走的數') + btn('🚶 走！', 'data-a="go"', 'primary');
      else if (st.mode === 'ineq') sub.innerHTML = btn('◀', 'data-a="l" aria-label="端點往左"') + ['>', '>=', '<', '<='].map(function (r) { return btn({ '>': '＞', '>=': '≥', '<': '＜', '<=': '≤' }[r], 'data-rel="' + r + '" aria-pressed="' + (st.rel === r) + '"'); }).join('') + btn('▶', 'data-a="r" aria-label="端點往右"');
      else sub.innerHTML = btn('◀ 往左 0.5', 'data-a="l"') + btn('往右 0.5 ▶', 'data-a="r"');
      Array.prototype.forEach.call(sub.querySelectorAll('[data-v]'), function (x) { x.textContent = nf(st[x.getAttribute('data-v')]); });
    }
    function draw() {
      var s = A.s, X = A.X;
      if (st.mode === 'drag' || st.mode === 'mirror') {
        var a = st.a, x = X(a);
        if (st.mode === 'mirror') { var x2 = X(-a); s += S.line(X(0), 40, X(0), 160, { c: C.pur, w: 2, dash: '6 6' }) + S.text(X(0), 32, '鏡子 0', { size: 15, fill: C.pur }) + S.path('M' + r1(x) + ' 104 Q' + r1((x + x2) / 2) + ' ' + (104 - Math.abs(x - x2) / 3) + ' ' + r1(x2) + ' 104', { c: C.pur, w: 2, dash: '5 5' }) + S.circ(x2, 120, 11, { fill: C.purL, c: C.pur, w: 3 }) + S.text(x2, 96, nf(-a), { size: 18, fill: C.pur }); }
        else s += S.line(X(0), 161, x, 161, { c: C.blue, w: 6, op: a ? 1 : 0 }) + S.text((X(0) + x) / 2, 188, a ? '離 0 有 ' + nf(Math.abs(a)) + ' 步' : '', { size: 15, fill: C.blue });
        s += '<g data-h="a">' + S.circ(x, 120, 26, { fill: 'rgba(255,138,61,.15)' }) + S.circ(x, 120, 12, { fill: C.pri, c: '#fff', w: 3 }) + '</g>' + S.text(x, 90, 'A＝' + nf(a), { size: 19, fill: C.red });
        info.textContent = st.mode === 'mirror' ? 'A ＝ ' + nf(a) + ' 的相反數是 ' + nf(-a) + '：兩個點離 0 一樣遠（' + nf(Math.abs(a)) + ' 步），在 0 的兩邊。' : 'A ＝ ' + nf(a) + '，|A| ＝ ' + nf(Math.abs(a)) + '（A 離 0 有 ' + nf(Math.abs(a)) + ' 步）。' + (a < 0 ? 'A 在 0 的左邊，是負數。' : a > 0 ? 'A 在 0 的右邊，是正數。' : '0 不是正數也不是負數。');
      } else if (st.mode === 'walk') {
        s += S.arrow(X(st.st), 44, X(st.pos), { c: C.red }) + robot(X(st.pos), 110, st.face) ;
        var w = walk(st.wa, st.wop, st.wb);
        info.textContent = st.wa + ' ' + (st.wop === '+' ? '＋' : '−') + ' ' + P(st.wb) + '：站在 ' + nf(st.wa) + '，面向' + (w.face > 0 ? '右' : '左') + '，' + (st.wb > 0 ? '往前走 ' : st.wb < 0 ? '倒退走 ' : '不動 ') + Math.abs(st.wb) + (st.wb ? ' 步' : '') + (st.run ? '……' : ' → 停在 ' + nf(st.pos) + (st.pos === w.end ? '。' : '（按「走！」）'));
      } else {
        var e = st.e, xe = X(e), right = st.rel.charAt(0) === '>', fill = st.rel.length > 1;
        s += S.line(xe, 92, right ? 616 : 24, 92, { c: C.red, w: 6 }) + S.path(right ? 'M630 92 l-14 -8 v16 z' : 'M10 92 l14 -8 v16 z', { fill: C.red }) + '<g data-h="e">' + S.circ(xe, 92, 26, { fill: 'rgba(217,72,15,.12)' }) + S.circ(xe, 92, 10, { fill: fill ? C.red : '#fff', c: C.red, w: 4 }) + '</g>';
        s += S.text(320, 40, ineqText(e, st.rel), { size: 26, fill: C.red });
        info.textContent = ineqText(e, st.rel) + '：' + (fill ? '實心圓（包含 ' + nf(e) + '）' : '空心圓（不含 ' + nf(e) + '）') + '，往' + (right ? '右' : '左') + '畫。例如 ' + nf(e + (right ? 1 : -1)) + ' 是解，' + nf(e + (right ? -1 : 1)) + ' 不是解。';
      }
      svg.innerHTML = s;
    }
    dragOn(svg, function (k, p) { var v = (p.x - 40) / 560 * 20 - 10; if (k === 'a') st.a = snap(v, 0.5, -10, 10); if (k === 'e') st.e = snap(v, 1, -9, 9); draw(); });
    el.addEventListener('click', function (ev) {
      var t = ev.target.closest && ev.target.closest('button'); if (!t || t.disabled) return;
      var m = t.getAttribute('data-mode'), a = t.getAttribute('data-a'), d = t.getAttribute('data-dec') || t.getAttribute('data-inc'), r = t.getAttribute('data-rel');
      if (m) { st.mode = m; setModeBtns(el, m); if (st.run) st.run.stop(); st.run = null; st.pos = st.st = st.wa; st.face = st.wop === '+' ? 1 : -1; ctl(); }
      else if (d) { st[d] = Math.max(-9, Math.min(9, st[d] + (t.hasAttribute('data-inc') ? 1 : -1))); if (d === 'wa') st.pos = st.st = st.wa; ctl(); }
      else if (r) { st.rel = r; ctl(); }
      else if (a === 'op') { st.wop = st.wop === '+' ? '-' : '+'; st.face = st.wop === '+' ? 1 : -1; ctl(); }
      else if (a === 'l' || a === 'r') { var dv = a === 'r' ? 1 : -1; if (st.mode === 'ineq') st.e = Math.max(-9, Math.min(9, st.e + dv)); else st.a = snap(st.a + dv * 0.5, 0.5, -10, 10); }
      else if (a === 'go') {
        var w = walk(st.wa, st.wop, st.wb);
        if (Math.abs(w.end) > 10) { info.textContent = '會走出數線（' + nf(w.end) + '），把數字改小一點。'; return; }
        if (st.run) st.run.stop(); st.pos = st.st = st.wa; st.face = w.face;
        st.run = tween(500 + Math.abs(st.wb) * 300, function (e) { st.pos = st.wa + (w.end - st.wa) * e; draw(); }, function () { st.run = null; st.pos = w.end; draw(); }); return;
      } else return;
      draw();
    });
    ctl(); draw();
  };

  // ---------- tiles（正負片／代數磚）----------
  // 一片：{k:'x'|'1', s:+1|-1}；合併規則：同一種、正負相反才能抵消成 0；長條和方塊不同類
  function canCancel(a, b) { return a.k === b.k && a.s === -b.s; }
  function tileSum(ts) { var x = 0, c = 0; ts.forEach(function (t) { if (t.k === 'x') x += t.s; else c += t.s; }); return { x: x, c: c }; }
  function cancelAll(ts) { var out = ts.slice(), done = true; while (done) { done = false; for (var i = 0; i < out.length && !done; i++) for (var j = i + 1; j < out.length; j++) if (canCancel(out[i], out[j])) { out.splice(j, 1); out.splice(i, 1); done = true; break; } } return out; }
  function distTiles(k, a, b) { var out = [], r, i; for (r = 0; r < Math.abs(k); r++) { for (i = 0; i < Math.abs(a); i++) out.push({ k: 'x', s: Math.sign(a) * Math.sign(k), row: r }); for (i = 0; i < Math.abs(b); i++) out.push({ k: '1', s: Math.sign(b) * Math.sign(k), row: r }); } return out; }
  W.tiles = function (el, spec) {
    var mode = spec.mode === 'pm' || spec.mode === 'chips' ? 'pm' : 'alg', tiles = [], uid = 0, sel = null;
    el.innerHTML = head(el, '代數磚與正負片', '按按鈕放磚塊；把一正一負<b>拖到一起</b>（或先點一片、再點另一片）就會抵消成 0。') + modeBar([['pm', '🔴🔵 正負片（整數）'], ['alg', '🟦 代數磚（x）']], mode) +
      '<div class="g7-ctl g7-sub"></div><div class="g7-mat" aria-label="磚塊墊"></div><p class="g7-info" aria-live="polite"></p><p class="g7-msg" aria-live="polite"></p>';
    var sub = $q(el, '.g7-sub'), mat = $q(el, '.g7-mat'), info = $q(el, '.g7-info'), msg = $q(el, '.g7-msg');
    var size = function (t) { return t.k === 'x' ? [124, 48] : [52, 52]; };
    function ctl() {
      sub.innerHTML = mode === 'pm' ? btn('＋1 紅片', 'data-add="1,1"') + btn('−1 藍片', 'data-add="1,-1"') + btn('放一對零', 'data-a="zero"') + btn('拿走 1 片紅', 'data-take="1"') + btn('拿走 1 片藍', 'data-take="-1"') + btn('抵消', 'data-a="cancel"', 'primary') + btn('清空', 'data-a="clr"')
        : btn('＋x', 'data-add="x,1"') + btn('−x', 'data-add="x,-1"') + btn('＋1', 'data-add="1,1"') + btn('−1', 'data-add="1,-1"') + btn('合併同類項', 'data-a="cancel"', 'primary') + btn('2(x＋3)', 'data-dist="2,1,3"') + btn('3(x−1)', 'data-dist="3,1,-1"') + btn('−(x−2)', 'data-dist="-1,1,-2"') + btn('清空', 'data-a="clr"');
    }
    function layout() {
      var W0 = mat.clientWidth || 600, xs = { x: [], '1': [] }, rows = {};
      tiles.forEach(function (t) { if (t.row != null) (rows[t.row] = rows[t.row] || []).push(t); else xs[t.k].push(t); });
      var y = 10, x = 10;
      Object.keys(rows).forEach(function (r) { x = 10; rows[r].forEach(function (t) { var sz = size(t); t.x = x; t.y = y; x += sz[0] + 8; }); y += 62; });
      ['x', '1'].forEach(function (k) { x = 10; xs[k].sort(function (a, b) { return b.s - a.s; }).forEach(function (t) { var sz = size(t); if (x + sz[0] > W0 - 10) { x = 10; y += sz[1] + 10; } t.x = x; t.y = y; x += sz[0] + 8; }); if (xs[k].length) y += size(xs[k][0])[1] + 14; });
      mat.style.height = Math.max(300, y + 10) + 'px';
    }
    function paint() {
      mat.innerHTML = tiles.map(function (t) {
        var sz = size(t), pos = t.s > 0, lab = (pos ? (mode === 'pm' ? '＋' : '') : '−') + (t.k === 'x' ? 'x' : '1'), col = pos ? [C.red, C.redL] : [C.blue, C.blueL];
        return '<div class="g7-tile' + (sel === t.id ? ' on' : '') + '" role="button" tabindex="0" aria-label="' + (pos ? '正' : '負') + (t.k === 'x' ? ' x 長條' : ' 1 方塊') + '" data-t="' + t.id + '" style="left:' + t.x + 'px;top:' + t.y + 'px;width:' + sz[0] + 'px;height:' + sz[1] + 'px;color:' + col[0] + ';border-color:' + col[0] + ';background:' + col[1] + '">' + lab + '</div>';
      }).join('');
      var s = tileSum(tiles), np = tiles.filter(function (t) { return t.s > 0; }).length, nn = tiles.length - np;
      if (mode === 'pm') info.textContent = '紅 ' + np + ' 片（＋' + np + '）、藍 ' + nn + ' 片（−' + nn + '）→ 合起來 ＝ ' + nf(s.c) + (s.c === 0 && tiles.length ? '（一紅一藍抵消，全部是 0）' : '');
      else { var c = function (k, sg) { return tiles.filter(function (t) { return t.k === k && t.s === sg; }).length; }; info.innerHTML = 'x 長條 ' + c('x', 1) + ' 根、−x 長條 ' + c('x', -1) + ' 根、＋1 ' + c('1', 1) + ' 個、−1 ' + c('1', -1) + ' 個 → 化簡是 <b>' + esc(ptxt(H().linText([s.x, s.c], ['x']))) + '</b>'; }
    }
    function add(k, s, row) { tiles.push({ id: ++uid, k: k, s: s, row: row }); }
    function say(t, good) { msg.textContent = t; msg.className = 'g7-msg ' + (good ? 'good' : 'bad'); }
    function kill(a, b) { tiles = tiles.filter(function (t) { return t !== a && t !== b; }); say((mode === 'pm' ? '一紅一藍' : a.k === 'x' ? 'x 和 −x' : '＋1 和 −1') + ' 抵消成 0！', true); }
    function render() { layout(); paint(); }
    function byId(id) { return tiles.filter(function (t) { return t.id === +id; })[0]; }
    // 拖拉：放到相反的磚上就抵消；放到不同類的磚上提醒「不能合併」
    var dr = null;
    mat.addEventListener('pointerdown', function (e) { var d = e.target.closest && e.target.closest('[data-t]'); if (!d) return; var r = mat.getBoundingClientRect(); dr = { el: d, t: byId(d.getAttribute('data-t')), dx: e.clientX - r.left - d.offsetLeft, dy: e.clientY - r.top - d.offsetTop, x0: e.clientX, y0: e.clientY, mv: false }; try { d.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
    mat.addEventListener('pointermove', function (e) { if (!dr) return; if (Math.abs(e.clientX - dr.x0) + Math.abs(e.clientY - dr.y0) > 8) dr.mv = true; if (!dr.mv) return; var r = mat.getBoundingClientRect(); dr.el.classList.add('drag'); dr.el.style.left = (e.clientX - r.left - dr.dx) + 'px'; dr.el.style.top = (e.clientY - r.top - dr.dy) + 'px'; });
    var up = function (e) {
      if (!dr) return; var d = dr; dr = null; d.el.classList.remove('drag');
      if (!d.mv) {   // 點一下＝選取；再點相反的那片＝抵消
        var a = sel && byId(sel); if (a && a !== d.t) { if (canCancel(a, d.t)) { sel = null; kill(a, d.t); render(); return; } say(a.k !== d.t.k ? '長條（x）和方塊（1）不是同類，不能合併。' : '兩片一樣是' + (a.s > 0 ? '正' : '負') + '的，不會抵消，放在一起就好。'); }
        sel = sel === d.t.id ? null : d.t.id; paint(); return;
      }
      var cx = d.el.offsetLeft + d.el.offsetWidth / 2, cy = d.el.offsetTop + d.el.offsetHeight / 2, hit = null;
      Array.prototype.forEach.call(mat.querySelectorAll('[data-t]'), function (o) { if (o !== d.el && cx > o.offsetLeft - 6 && cx < o.offsetLeft + o.offsetWidth + 6 && cy > o.offsetTop - 6 && cy < o.offsetTop + o.offsetHeight + 6) hit = hit || byId(o.getAttribute('data-t')); });
      if (hit && canCancel(hit, d.t)) kill(hit, d.t); else if (hit) say(hit.k !== d.t.k ? '長條（x）和方塊（1）不是同類，不能合併。' : '一樣是' + (hit.s > 0 ? '正' : '負') + '的，不會抵消。');
      d.t.row = null; render();
    };
    mat.addEventListener('pointerup', up); mat.addEventListener('pointercancel', up);
    el.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('button'); if (!t) return;
      var m = t.getAttribute('data-mode'), a = t.getAttribute('data-a'), ad = t.getAttribute('data-add'), tk = t.getAttribute('data-take'), ds = t.getAttribute('data-dist');
      msg.textContent = '';
      if (m) { mode = m; tiles = []; setModeBtns(el, m); ctl(); }
      else if (ad) { var p = ad.split(','); if (tiles.length >= 30) return say('墊子放滿了，先抵消或清空。'); add(p[0], +p[1]); tiles.forEach(function (x) { x.row = null; }); }
      else if (a === 'zero') { add('1', 1); add('1', -1); say('一紅一藍＝0，放進去總數不變。', true); }
      else if (tk) { var g = tiles.filter(function (x) { return x.s === +tk; })[0]; if (!g) return say('沒有' + (+tk > 0 ? '紅' : '藍') + '片可以拿！先「放一對零」（一紅一藍＝0），再拿走一片。'); tiles = tiles.filter(function (x) { return x !== g; }); say('拿走 1 片' + (+tk > 0 ? '紅（減 1）' : '藍（減 −1，結果反而變大）') + '。', true); }
      else if (a === 'cancel') { var n0 = tiles.length; tiles = cancelAll(tiles); tiles.forEach(function (x) { x.row = null; }); say(n0 === tiles.length ? '沒有可以抵消的（要一正一負、同一種）。' : '抵消了 ' + (n0 - tiles.length) / 2 + ' 對，剩下的就是答案。', true); }
      else if (ds) { var q = ds.split(',').map(Number), r = { a: q[0] * q[1], b: q[0] * q[2] }; tiles = []; distTiles(q[0], q[1], q[2]).forEach(function (x) { add(x.k, x.s, x.row); }); say(t.textContent + '：放 ' + Math.abs(q[0]) + ' 份 (' + ptxt(H().linText([q[1], q[2]], ['x'])) + ')' + (q[0] < 0 ? '，前面有負號，每一片都翻面' : '') + ' → ' + ptxt(H().linText([r.a, r.b], ['x'])), true); }
      else if (a === 'clr') { tiles = []; }
      else return;
      sel = null; render();
    });
    ctl(); render();
    if (root.addEventListener) root.addEventListener('resize', function () { if (el.isConnected) render(); });
  };

  // ---------- sieve 百格篩法 ----------
  function sieve(n) { var x = [], p = []; for (var i = 2; i <= n; i++) { if (x[i]) continue; p.push(i); for (var j = i * i; j <= n; j += i) x[j] = 1; } return p; }
  W.sieve = function (el) {
    var st = [];   // st[k]：'p' 質數、'x' 劃掉
    el.innerHTML = head(el, '100 格篩法', '點最小、還沒被劃掉的數 → 它是質數，它的倍數會自動劃掉。一直做到 7，剩下的就都是質數。') + '<div class="g7-sieve" role="group" aria-label="1 到 100"></div><p class="g7-info" aria-live="polite"></p><div class="g7-ctl">' + btn('↺ 重來', 'data-a="rst"') + btn('⏩ 一次做完', 'data-a="all"') + '</div>';
    var box = $q(el, '.g7-sieve'), info = $q(el, '.g7-info'), busy = 0;
    function paint() {
      var s = ''; for (var k = 1; k <= 100; k++) s += '<button type="button" data-n="' + k + '" class="' + (k === 1 ? 'one' : st[k] === 'p' ? 'pr' : st[k] === 'x' ? 'x' : '') + '" aria-label="' + k + (st[k] === 'p' ? ' 質數' : st[k] === 'x' ? ' 劃掉' : '') + '">' + k + '</button>';
      box.innerHTML = s; say();
    }
    function say(t) { var ps = []; for (var k = 2; k <= 100; k++) if (st[k] === 'p') ps.push(k); var done = ps.indexOf(7) >= 0 && [2, 3, 5].every(function (p) { return st[p] === 'p'; }); info.textContent = t || (done ? '7 × 7 ＝ 49、11 × 11 ＝ 121 ＞ 100：比 11 小的質數都劃完了，剩下沒劃掉的全是質數，100 以內一共 ' + sieve(100).length + ' 個！' : '已找到的質數：' + (ps.join('、') || '還沒有') + '。'); if (done) for (var j = 2; j <= 100; j++) if (!st[j]) { st[j] = 'p'; var b = $q(box, '[data-n="' + j + '"]'); if (b) b.className = 'pr'; } }
    function pick(p, fast) {
      if (st[p] === 'p') return; st[p] = 'p'; var b = $q(box, '[data-n="' + p + '"]'); if (b) b.className = 'pr';
      var ms = []; for (var m = 2 * p; m <= 100; m += p) if (!st[m]) ms.push(m);
      if (fast || reduce()) { ms.forEach(function (m) { st[m] = 'x'; }); paint(); return; }
      busy++; var i = 0, tick = function () { if (i >= ms.length) { busy--; say(p + ' 的倍數都劃掉了。' + (p < 7 ? '下一個沒被劃掉、最小的數是誰？' : '')); return; } var m = ms[i++]; st[m] = 'x'; var bb = $q(box, '[data-n="' + m + '"]'); if (bb) bb.className = 'x'; setTimeout(tick, 45); }; tick();
    }
    el.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('button'); if (!t) return;
      var n = +t.getAttribute('data-n'), a = t.getAttribute('data-a');
      if (a === 'rst') { st = []; paint(); return; }
      if (a === 'all') { [2, 3, 5, 7].forEach(function (p) { pick(p, true); }); say(); return; }
      if (!n || busy) return;
      if (n === 1) return say('1 只有一個因數（它自己），不是質數，也不是合數。');
      if (st[n] === 'x') return say(n + ' 已經被劃掉了：它是比它小的數的倍數，所以是合數。');
      var smaller = []; for (var k = 2; k < n; k++) if (!st[k]) smaller.push(k);
      if (smaller.length) return say('先點比較小、還沒被劃掉的 ' + smaller[0] + '（要從小的開始篩）。');
      pick(n);
    });
    paint();
  };

  // ---------- grid 坐標格 ----------
  var GN = 8, GS = 28, GP = 22;
  function gridPx(x, y) { return [GP + (x + GN) * GS, GP + (GN - y) * GS]; }
  function gridXY(px, py) { return [Math.round((px - GP) / GS) - GN, GN - Math.round((py - GP) / GS)]; }
  function quad(x, y) { return !x && !y ? '原點' : !x ? '在 y 軸上' : !y ? '在 x 軸上' : x > 0 ? (y > 0 ? '第一象限' : '第四象限') : (y > 0 ? '第二象限' : '第三象限'); }
  function refl(p, how) { return how === 'x' ? [p[0], -p[1]] : how === 'y' ? [-p[0], p[1]] : [-p[0], -p[1]]; }
  var pt = function (p) { return '(' + nf(p[0]) + ', ' + nf(p[1]) + ')'; };
  W.grid = function (el, spec) {
    var st = { mode: spec.mode || 'pt', p: [3, 2], a: 1, b: 1, x: 2 }, wpx = GP * 2 + 2 * GN * GS;
    el.innerHTML = head(el, '坐標格', '點格子上的點看坐標（先橫後直：先看 x、再看 y）。') + modeBar([['pt', '📍 點格子看坐標'], ['sym', '🪞 對稱點'], ['line', '📈 畫直線 y＝ax＋b']], st.mode) +
      '<svg class="g7-svg" viewBox="0 0 ' + wpx + ' ' + wpx + '" style="max-width:min(100%,62vh);--f:18.2px" role="img" aria-label="坐標方格，x 和 y 從 −8 到 8"></svg><p class="g7-info" aria-live="polite"></p><div class="g7-ctl g7-sub"></div>';
    var svg = $q(el, 'svg'), info = $q(el, '.g7-info'), sub = $q(el, '.g7-sub'), base = '', i;
    for (i = -GN; i <= GN; i++) { var a = gridPx(i, GN), b = gridPx(i, -GN), c = gridPx(-GN, i), d = gridPx(GN, i); base += S.line(a[0], a[1], b[0], b[1], { c: i ? C.grid : C.ink, w: i ? 1 : 2.5 }) + S.line(c[0], c[1], d[0], d[1], { c: i ? C.grid : C.ink, w: i ? 1 : 2.5 }); if (i && i % 2 === 0) { var o = gridPx(i, 0), q = gridPx(0, i); base += S.text(o[0], o[1] + 17, nf(i), { size: 12 }) + S.text(q[0] - 6, q[1] + 4, nf(i), { size: 12, anchor: 'end' }); } }
    base += S.text(wpx - 10, gridPx(0, 0)[1] - 8, 'x', { size: 16, anchor: 'end' }) + S.text(gridPx(0, 0)[0] + 10, 16, 'y', { size: 16, anchor: 'start' });
    var dot = function (p, col, lab) { var q = gridPx(p[0], p[1]), lf = p[0] >= 5 || (p[0] < 0 && p[0] >= -5);   /* 標字放左邊，才不會壓到 y 軸刻度或跑出方格 */ return Math.abs(p[0]) > GN || Math.abs(p[1]) > GN ? '' : S.circ(q[0], q[1], 8, { fill: col }) + (lab ? S.text(q[0] + (lf ? -10 : 10), q[1] - 10, lab, { size: 15, anchor: lf ? 'end' : 'start', fill: col }) : ''); };
    function ctl() {
      if (st.mode === 'line') sub.innerHTML = stepper('a', 'a') + stepper('b', 'b') + '<label class="g7-step"><b>x</b> <input type="range" min="-8" max="8" step="1" data-r="x" value="' + st.x + '" style="width:min(260px,60vw);height:44px" aria-label="拖 x"></label>';
      else sub.innerHTML = '<span class="g7-step">( <input class="g7-in" data-f="gx" inputmode="numeric" aria-label="x 坐標" value="' + st.p[0] + '"> ' + btn('±', 'data-pmf="gx" aria-label="x 正負號"') + ' , <input class="g7-in" data-f="gy" inputmode="numeric" aria-label="y 坐標" value="' + st.p[1] + '"> ' + btn('±', 'data-pmf="gy" aria-label="y 正負號"') + ' )</span>' + btn('放點', 'data-a="put"', 'primary');
      Array.prototype.forEach.call(sub.querySelectorAll('[data-v]'), function (x) { x.textContent = nf(st[x.getAttribute('data-v')]); });
    }
    function draw() {
      var s = base, p = st.p, q;
      if (st.mode === 'pt') { q = gridPx(p[0], p[1]); s += S.line(q[0], q[1], q[0], gridPx(0, 0)[1], { c: C.red, w: 2, dash: '5 5' }) + S.line(q[0], q[1], gridPx(0, 0)[0], q[1], { c: C.red, w: 2, dash: '5 5' }) + dot(p, C.red, 'P' + pt(p)); info.textContent = 'P ' + pt(p) + '：從原點往' + (p[0] >= 0 ? '右 ' : '左 ') + Math.abs(p[0]) + ' 格、往' + (p[1] >= 0 ? '上 ' : '下 ') + Math.abs(p[1]) + ' 格，' + quad(p[0], p[1]) + '。'; }
      else if (st.mode === 'sym') {
        var rx = refl(p, 'x'), ry = refl(p, 'y'), ro = refl(p, 'o'), A = gridPx(p[0], p[1]);
        [rx, ry, ro].forEach(function (r) { var B = gridPx(r[0], r[1]); s += S.line(A[0], A[1], B[0], B[1], { c: C.mute, w: 1.5, dash: '4 5' }); });
        s += dot(p, C.red, 'P' + pt(p)) + dot(rx, C.blue, pt(rx)) + dot(ry, C.ok, pt(ry)) + dot(ro, C.pur, pt(ro));
        info.innerHTML = 'P ' + pt(p) + '：對 x 軸 <b style="color:' + C.blue + '">' + pt(rx) + '</b>（y 變號）、對 y 軸 <b style="color:' + C.ok + '">' + pt(ry) + '</b>（x 變號）、對原點 <b style="color:' + C.pur + '">' + pt(ro) + '</b>（兩個都變號）。';
      } else {
        var f = function (x) { return st.a * x + st.b; }, xs = [-GN, GN], pa = gridPx(xs[0], f(xs[0])), pb = gridPx(xs[1], f(xs[1]));
        s += '<clipPath id="g7clip"><rect x="' + GP + '" y="' + GP + '" width="' + 2 * GN * GS + '" height="' + 2 * GN * GS + '"/></clipPath><g clip-path="url(#g7clip)">' + S.line(pa[0], pa[1], pb[0], pb[1], { c: C.blue, w: 3 }) + '</g>';
        var y = f(st.x); s += dot([st.x, y], C.red, pt([st.x, y]));
        info.textContent = 'y ＝ ' + ptxt(H().linText([st.a, st.b], ['x'])) + '：x ＝ ' + nf(st.x) + ' 時，y ＝ ' + (st.a === 1 ? '' : P(st.a) + ' × ') + P(st.x) + (st.b ? (st.b > 0 ? ' ＋ ' : ' − ') + Math.abs(st.b) : '') + ' ＝ ' + nf(y) + (Math.abs(y) > GN ? '（超出方格了）' : '') + '。直線上每一個點都滿足這個式子。';
      }
      svg.innerHTML = s;
    }
    var down = null;
    svg.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY]; });
    svg.addEventListener('pointerup', function (e) {
      if (!down || st.mode === 'line') return; if (Math.abs(e.clientX - down[0]) + Math.abs(e.clientY - down[1]) > 12) return; down = null;
      var p = svgPt(svg, e), g = gridXY(p.x, p.y); if (Math.abs(g[0]) > GN || Math.abs(g[1]) > GN) return;
      st.p = g; ctl(); draw();
    });
    el.addEventListener('input', function (e) { var r = e.target.getAttribute && e.target.getAttribute('data-r'); if (r) { st.x = +e.target.value; draw(); } });
    el.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('button'); if (!t) return;
      var m = t.getAttribute('data-mode'), d = t.getAttribute('data-dec') || t.getAttribute('data-inc'), pf = t.getAttribute('data-pmf');
      if (m) { st.mode = m; setModeBtns(el, m); ctl(); }
      else if (d) { st[d] = Math.max(-5, Math.min(5, st[d] + (t.hasAttribute('data-inc') ? 1 : -1))); ctl(); }
      else if (pf) { var f = $q(sub, '[data-f="' + pf + '"]'); f.value = /^[-−]/.test(f.value) ? f.value.replace(/^[-−]/, '') : '−' + f.value; return; }
      else if (t.getAttribute('data-a') === 'put') {
        var g = ['gx', 'gy'].map(function (k) { var v = MGx().parseNum($q(sub, '[data-f="' + k + '"]').value); return v && v[1] === 1 ? v[0] : null; });
        if (g[0] == null || g[1] == null || Math.abs(g[0]) > GN || Math.abs(g[1]) > GN) { info.textContent = '請填 −8 到 8 的整數（負數按 ±）。'; return; }
        st.p = g;
      } else return;
      draw();
    });
    ctl(); draw();
  };

  // ---------- statpull 平均數 vs 中位數 ----------
  function mean(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
  function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; }
  W.statpull = function (el) {
    var data = [40, 50, 60, 60, 70, 80, 90];
    el.innerHTML = head(el, '拖一筆極端值', '7 位同學一週的零用錢（元）。把橘色那一筆拖到很大或很小，看平均數和中位數誰動得多。') + '<svg class="g7-svg" viewBox="0 0 640 220" role="img" aria-label="零用錢點圖"></svg><p class="g7-info" aria-live="polite"></p><div class="g7-ctl">' + btn('◀ −10', 'data-a="l"') + btn('＋10 ▶', 'data-a="r"') + btn('↺ 還原', 'data-a="rst"') + '</div>';
    var svg = $q(el, 'svg'), info = $q(el, '.g7-info'), A = axis(40, 600, 160, 0, 500, { step: 50, fs: 14 });
    function draw() {
      var s = A.s, cnt = {}, mn = mean(data), md = median(data);
      data.forEach(function (v, i) { var k = cnt[v] = (cnt[v] || 0) + 1, x = A.X(v), y = 160 - 16 - (k - 1) * 22; s += i === 6 ? '<g data-h="v">' + S.circ(x, y, 24, { fill: 'rgba(255,138,61,.15)' }) + S.circ(x, y, 10, { fill: C.pri, c: '#fff', w: 2 }) + '</g>' : S.circ(x, y, 10, { fill: C.blue }); });
      s += S.path('M' + r1(A.X(mn)) + ' 196 l-9 14 h18 z', { fill: C.red }) + S.text(A.X(mn), 70, '平均 ' + r1(mn), { size: 16, fill: C.red }) + S.line(A.X(mn), 76, A.X(mn), 190, { c: C.red, w: 2, dash: '5 4' });
      s += S.path('M' + r1(A.X(md)) + ' 196 l-9 7 l9 7 l9 -7 z', { fill: C.ok }) + S.text(A.X(md), 40, '中位數 ' + md, { size: 16, fill: C.ok }) + S.line(A.X(md), 46, A.X(md), 190, { c: C.ok, w: 2, dash: '2 4' });
      svg.innerHTML = s;
      info.textContent = '資料：' + data.slice().sort(function (a, b) { return a - b; }).join('、') + '。平均數 ＝ 全部加起來 ÷ 7 ＝ ' + data.reduce(function (s0, x) { return s0 + x; }, 0) + ' ÷ 7 ≈ ' + r1(mn) + '；中位數 ＝ 排好後第 4 個 ＝ ' + md + '。' + (data[6] >= 300 ? '一筆很大的數把平均數拉高了，中位數幾乎不動！' : data[6] <= 20 ? '一筆很小的數把平均數拉低了，中位數幾乎不動。' : '');
    }
    dragOn(svg, function (k, p) { data[6] = snap((p.x - 40) / 560 * 500, 10, 0, 500); draw(); });
    el.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-a]'); if (!t) return; var a = t.getAttribute('data-a'); data[6] = a === 'rst' ? 90 : Math.max(0, Math.min(500, data[6] + (a === 'r' ? 10 : -10))); draw(); });
    draw();
  };

  // ---------- perp 點到直線，垂直最短 ----------
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  W.perp = function (el) {
    var U = 20, LY = 240, Ps = [[300, 80], [220, 120], [420, 60]], pi = 0, q = 140;
    el.innerHTML = head(el, '點到直線的距離', '沿著直線拖 Q 點（或按 ◀ ▶），看 PQ 什麼時候最短。（1 格 ＝ 20 像素 ＝ 1 單位）') + '<svg class="g7-svg" viewBox="0 0 640 290" role="img" aria-label="點 P 和直線 L"></svg><p class="g7-info" aria-live="polite"></p><div class="g7-ctl">' + btn('◀', 'data-a="l" aria-label="Q 往左"') + btn('▶', 'data-a="r" aria-label="Q 往右"') + btn('換一個 P 點', 'data-a="p"') + '</div>';
    var svg = $q(el, 'svg'), info = $q(el, '.g7-info');
    function draw() {
      var Pp = Ps[pi], s = S.line(20, LY, 620, LY, { w: 3 }) + S.text(612, LY - 10, 'L', { size: 18 }), d = dist(Pp, [q, LY]) / U, foot = Math.abs(q - Pp[0]) < 0.5;
      [80, 180, 460, 560].forEach(function (x) { s += S.line(Pp[0], Pp[1], x, LY, { c: C.grid, w: 2 }) + S.text(x, LY + 24, r1(dist(Pp, [x, LY]) / U).toFixed(1), { size: 13, fill: C.mute }); });
      s += S.line(Pp[0], Pp[1], q, LY, { c: foot ? C.ok : C.red, w: 4 }) + S.circ(Pp[0], Pp[1], 8, { fill: C.ink }) + S.text(Pp[0] - 14, Pp[1] - 8, 'P', { size: 20, anchor: 'end' });
      if (foot) s += S.path('M' + (q + 14) + ' ' + LY + ' v-14 h-14', { c: C.ok, w: 2.5 });
      s += '<g data-h="q">' + S.circ(q, LY, 26, { fill: 'rgba(255,138,61,.15)' }) + S.circ(q, LY, 10, { fill: C.pri, c: '#fff', w: 3 }) + '</g>' + S.text(q, LY + 44, 'Q', { size: 18, fill: C.red });
      s += S.text((Pp[0] + q) / 2 + 14, (Pp[1] + LY) / 2, d.toFixed(1), { size: 20, fill: foot ? C.ok : C.red, anchor: 'start' });
      svg.innerHTML = s;
      info.textContent = 'PQ ＝ ' + d.toFixed(1) + (foot ? '：最短！這時 PQ 和直線 L 垂直，PQ 就是 P 到 L 的距離。' : '。Q 再往' + (q < Pp[0] ? '右' : '左') + '移，PQ 會變短。');
    }
    dragOn(svg, function (k, p) { q = snap(p.x, 10, 30, 610); draw(); });
    el.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-a]'); if (!t) return; var a = t.getAttribute('data-a'); if (a === 'p') pi = (pi + 1) % Ps.length; else q = Math.max(30, Math.min(610, q + (a === 'r' ? 10 : -10))); draw(); });
    draw();
  };

  // ---------- fold 摺紙看對稱軸 ----------
  function reflPt(p, l) { var dx = l[2] - l[0], dy = l[3] - l[1], t = ((p[0] - l[0]) * dx + (p[1] - l[1]) * dy) / (dx * dx + dy * dy), fx = l[0] + t * dx, fy = l[1] + t * dy; return [2 * fx - p[0], 2 * fy - p[1]]; }
  function isAxis(poly, l) { return poly.every(function (p) { var r = reflPt(p, l); return poly.some(function (q) { return Math.abs(q[0] - r[0]) < 1e-9 && Math.abs(q[1] - r[1]) < 1e-9; }); }); }
  var SHAPES = [
    { n: '長方形', p: [[0, 0], [6, 0], [6, 4], [0, 4]], l: [[3, -1, 3, 5], [-1, 2, 7, 2], [0, 0, 6, 4]] },
    { n: '正方形', p: [[0, 0], [4, 0], [4, 4], [0, 4]], l: [[2, -1, 2, 5], [0, 0, 4, 4], [1, -1, 1, 5]] },
    { n: '等腰三角形', p: [[0, 0], [6, 0], [3, 5]], l: [[3, -1, 3, 6], [0, 0, 4.5, 2.5], [-1, 2, 7, 2]] },
    { n: '平行四邊形', p: [[0, 0], [5, 0], [7, 4], [2, 4]], l: [[0, 0, 7, 4], [3.5, -1, 3.5, 5], [-1, 2, 8, 2]] },
    { n: '箏形', p: [[3, 0], [6, 3], [3, 7], [0, 3]], l: [[3, -1, 3, 8], [-1, 3, 7, 3]] }
  ];
  W.fold = function (el) {
    var si = 0, li = 0, t = 0, run = null;
    el.innerHTML = head(el, '摺紙找對稱軸', '選一個圖形和一條摺線，按「摺！」把圖形翻過去，看看兩邊會不會完全重合。') + '<div class="g7-modes g7-shapes"></div><svg class="g7-svg" viewBox="0 0 640 300" role="img" aria-label="摺紙"></svg><div class="g7-ctl g7-lines"></div><p class="g7-info" aria-live="polite"></p>';
    var svg = $q(el, 'svg'), info = $q(el, '.g7-info'), shp = $q(el, '.g7-shapes'), lns = $q(el, '.g7-lines');
    function ctl() {
      shp.innerHTML = SHAPES.map(function (s, i) { return btn(s.n, 'data-s="' + i + '" aria-pressed="' + (i === si) + '"'); }).join('');
      lns.innerHTML = SHAPES[si].l.map(function (l, i) { return btn('摺線 ' + '①②③④'.charAt(i), 'data-l="' + i + '" aria-pressed="' + (i === li) + '"'); }).join('') + btn('📄 摺！', 'data-a="fold"', 'primary');
    }
    function draw() {
      var sh = SHAPES[si], l = sh.l[li], xs = sh.p.map(function (p) { return p[0]; }), ys = sh.p.map(function (p) { return p[1]; });
      var cx = (Math.min.apply(0, xs) + Math.max.apply(0, xs)) / 2, cy = (Math.min.apply(0, ys) + Math.max.apply(0, ys)) / 2, k = 34;
      var M = function (p) { return [320 + (p[0] - cx) * k, 150 - (p[1] - cy) * k]; }, poly = function (ps, o) { return S.path('M' + ps.map(function (p) { var q = M(p); return r1(q[0]) + ' ' + r1(q[1]); }).join('L') + 'Z', o); };
      var s = poly(sh.p, { fill: C.yelL, c: '#b08900', w: 3 });
      sh.l.forEach(function (ll, i) { var a = M([ll[0], ll[1]]), b = M([ll[2], ll[3]]); s += S.line(a[0], a[1], b[0], b[1], { c: i === li ? C.red : C.mute, w: i === li ? 3 : 2, dash: '8 6' }) + S.text(b[0] + 6, Math.max(22, b[1] - 4), '①②③④'.charAt(i), { size: 16, anchor: 'start', fill: i === li ? C.red : C.mute }); });
      if (t > 0) { var g = sh.p.map(function (p) { var r = reflPt(p, l); return [lerp(p[0], r[0], t), lerp(p[1], r[1], t)]; }); s += poly(g, { fill: 'rgba(255,138,61,.35)', c: C.pri, w: 3 }); }
      svg.innerHTML = s;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-s')) { si = +b.getAttribute('data-s'); li = 0; t = 0; info.textContent = ''; ctl(); draw(); return; }
      if (b.hasAttribute('data-l')) { li = +b.getAttribute('data-l'); t = 0; info.textContent = ''; ctl(); draw(); return; }
      if (b.getAttribute('data-a') !== 'fold') return;
      if (run) run.stop(); var sh = SHAPES[si], ok = isAxis(sh.p, sh.l[li]);
      run = tween(1200, function (p) { t = p; draw(); }, function () { run = null; info.textContent = ok ? '完全重合！摺線 ' + '①②③④'.charAt(li) + ' 是' + sh.n + '的對稱軸。' : '沒有重合（看橘色凸出來的地方），摺線 ' + '①②③④'.charAt(li) + ' 不是對稱軸。' + (sh.n === '平行四邊形' ? '一般的平行四邊形沒有對稱軸。' : ''); });
    });
    ctl(); draw();
  };

  // ---------- cubes 疊方塊看三視圖 ----------
  // h[i][j]：第 i 列（0＝後、2＝前）、第 j 行（0＝左、2＝右）疊幾層；rot＝從上面看順時針轉 90°
  function rot(h) { var n = h.length, o = []; for (var i = 0; i < n; i++) { o.push([]); for (var j = 0; j < n; j++) o[i].push(h[n - 1 - j][i]); } return o; }
  function views(h) {
    var n = h.length, f = [], l = [], top = [], i, j;
    for (j = 0; j < n; j++) { var m = 0; for (i = 0; i < n; i++) m = Math.max(m, h[i][j]); f.push(m); }
    for (i = 0; i < n; i++) { var m2 = 0; for (j = 0; j < n; j++) m2 = Math.max(m2, h[i][j]); l.push(m2); top.push(h[i].map(function (x) { return x > 0 ? 1 : 0; })); }
    return { front: f, left: l, right: l.slice().reverse(), top: top };
  }
  W.cubes = function (el) {
    var h = [[1, 0, 0], [2, 1, 0], [3, 1, 1]], r = 0;
    el.innerHTML = head(el, '疊方塊看三視圖', '點底盤的格子加一層（0→1→2→3→0），按 ⟲ ⟳ 轉一轉，看前、上、左、右視圖。') +
      '<div class="g7-cube"><div><p class="g7-lede" style="margin:0 0 4px">底盤（上面是後、下面是前）</p><div class="g7-base"></div></div><svg class="g7-svg" viewBox="0 0 360 300" style="max-width:420px;flex:1 1 300px;margin:0;--f:13.3px" role="img" aria-label="立體方塊"></svg></div>' +
      '<div class="g7-ctl">' + btn('⟲ 往左轉', 'data-a="ccw"') + btn('往右轉 ⟳', 'data-a="cw"') + btn('清空', 'data-a="clr"') + '</div><div class="g7-views"></div><p class="g7-info" aria-live="polite"></p>';
    var base = $q(el, '.g7-base'), svg = $q(el, 'svg'), vw = $q(el, '.g7-views'), info = $q(el, '.g7-info');
    var cur = function () { var g = h; for (var k = 0; k < r; k++) g = rot(g); return g; };
    function cube(x, y, z) {
      var s = 30, ix = function (X, Y, Z) { return [180 + (X - Y) * s * 0.87, 150 + (X + Y) * s * 0.5 - Z * s - 30]; };
      var P2 = function (pts, fill) { return S.path('M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z', { fill: fill, c: C.ink, w: 1.5 }); };
      return P2([ix(x, y, z + 1), ix(x + 1, y, z + 1), ix(x + 1, y + 1, z + 1), ix(x, y + 1, z + 1)], '#ffe8cc') + P2([ix(x, y + 1, z), ix(x + 1, y + 1, z), ix(x + 1, y + 1, z + 1), ix(x, y + 1, z + 1)], '#ffa94d') + P2([ix(x + 1, y, z), ix(x + 1, y + 1, z), ix(x + 1, y + 1, z + 1), ix(x + 1, y, z + 1)], '#f76707');
    }
    function viewSVG(cols, rows, lab) {   // cols：每一行幾層（前／左／右）；rows：上視圖 0/1 矩陣
      var c = 28, s = '';
      if (rows) rows.forEach(function (rw, i) { rw.forEach(function (v, j) { s += S.rect(8 + j * c, 8 + i * c, c, c, { fill: v ? C.blueL : '#fff', c: v ? C.blue : C.grid, w: 2 }); }); });
      else cols.forEach(function (v, j) { for (var k = 0; k < 3; k++) s += S.rect(8 + j * c, 8 + (2 - k) * c, c, c, { fill: k < v ? C.blueL : '#fff', c: k < v ? C.blue : C.grid, w: 2 }); });
      return '<figure><svg viewBox="0 0 100 100" role="img" aria-label="' + lab + '">' + s + '</svg><figcaption>' + lab + '</figcaption></figure>';
    }
    function draw() {
      base.innerHTML = h.map(function (rw, i) { return rw.map(function (v, j) { return '<button type="button" data-c="' + i + ',' + j + '" aria-label="第 ' + (i + 1) + ' 列第 ' + (j + 1) + ' 行，' + v + ' 層">' + v + '</button>'; }).join(''); }).join('');
      var g = cur(), s = '', i, j, z, cells = [];
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) cells.push([i, j]);
      s += S.path('M' + [[0, 0], [3, 0], [3, 3], [0, 3]].map(function (p) { return r1(180 + (p[0] - p[1]) * 26.1) + ' ' + r1(120 + (p[0] + p[1]) * 15); }).join('L') + 'Z', { fill: '#f1f3f5', c: C.mute, w: 1.5 });
      cells.sort(function (a, b) { return (a[0] + a[1]) - (b[0] + b[1]); }).forEach(function (c) { for (z = 0; z < g[c[0]][c[1]]; z++) s += cube(c[1], c[0], z); });
      s += S.text(38, 268, '前 ↙', { size: 18, fill: C.red, anchor: 'start' }) + S.text(322, 268, '↘ 右', { size: 18, fill: C.red, anchor: 'end' });
      svg.innerHTML = s;
      var V = views(g);
      vw.innerHTML = viewSVG(V.front, null, '前視圖') + viewSVG(null, V.top, '上視圖') + viewSVG(V.left, null, '左視圖') + viewSVG(V.right, null, '右視圖');
      var tot = g.reduce(function (a, rw) { return a + rw.reduce(function (b, x) { return b + x; }, 0); }, 0);
      info.textContent = '一共 ' + tot + ' 個方塊（轉了 ' + (r * 90) + '°）。前視圖每一行看最高的那一疊；左視圖、右視圖互相左右顛倒。';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      var c = b.getAttribute('data-c'), a = b.getAttribute('data-a');
      if (c) { var ij = c.split(',').map(Number); h[ij[0]][ij[1]] = (h[ij[0]][ij[1]] + 1) % 4; }
      else if (a === 'cw') r = (r + 1) % 4; else if (a === 'ccw') r = (r + 3) % 4; else if (a === 'clr') h = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; else return;
      draw();
    });
    draw();
  };

  // ---------- proptable 正比／反比表格（g7b7，coordinator 12-03 加）----------
  // 正比 y＝kx：y÷x 一定是 k；反比 x×y＝k：y＝k÷x，x×y 一定是 k
  function propRow(mode, k, x) { var h = H(), y = mode === 'inverse' ? h.div(k, x) : h.mul(k, x); return { y: y, q: h.div(y, x), p: h.mul(x, y) }; }
  var PKS = { direct: [1, 2, 3, 4, 5, 6, 8, 10], inverse: [12, 24, 36, 48, 60] };
  W.proptable = function (el, spec, api) {
    var html = api.html || esc, h = H(), st = { mode: spec.mode === 'inverse' ? 'inverse' : 'direct', k: +spec.k || 0, xs: [1, 2, 3, 4] };
    if (PKS[st.mode].indexOf(st.k) < 0) st.k = st.mode === 'inverse' ? 24 : 3;
    el.innerHTML = head(el, '正比與反比的表格', '按 − ＋ 改 x，看 y、y÷x、x×y 怎麼變。哪一欄一直不變？') + modeBar([['direct', '📈 正比 y ＝ kx'], ['inverse', '📉 反比 x × y ＝ k']], st.mode) +
      '<div class="g7-ctl g7-sub"></div><div style="overflow-x:auto"><table class="g7-pt"></table></div><p class="g7-info" aria-live="polite"></p>';
    var sub = $q(el, '.g7-sub'), tb = $q(el, '.g7-pt'), info = $q(el, '.g7-info');
    function draw() {
      var inv = st.mode === 'inverse', k = st.k, hl = function (on) { return on ? ' class="on"' : ''; };
      sub.innerHTML = '<span class="g7-step"><b>' + (inv ? '固定的積 k' : '倍數 k') + '</b> ' + btn('−', 'data-k="-1" aria-label="k 變小"') + '<span class="g7-val">' + k + '</span>' + btn('＋', 'data-k="1" aria-label="k 變大"') + '</span><b>' + (inv ? 'y ＝ ' + k + ' ÷ x' : 'y ＝ ' + k + 'x') + '</b>';
      tb.innerHTML = '<tr><th>x</th><th>y</th><th' + hl(!inv) + '>y ÷ x</th><th' + hl(inv) + '>x × y</th></tr>' + st.xs.map(function (x, i) {
        var r = propRow(st.mode, k, x);
        return '<tr><td class="xc">' + btn('−', 'data-x="' + i + ',-1" aria-label="第 ' + (i + 1) + ' 列 x 減 1"') + '<span class="g7-val">' + x + '</span>' + btn('＋', 'data-x="' + i + ',1" aria-label="第 ' + (i + 1) + ' 列 x 加 1"') + '</td><td>' + html(h.fmt(r.y)) + '</td><td' + hl(!inv) + '>' + html(h.fmt(r.q)) + '</td><td' + hl(inv) + '>' + html(h.fmt(r.p)) + '</td></tr>';
      }).join('');
      info.innerHTML = html(inv ? 'x 變成 2 倍，y 就變成 [[1/2]]；<b>x × y 一直是 ' + k + '</b> → y 和 x 成<b>反比</b>。' : 'x 變成 2 倍，y 也變成 2 倍；<b>y ÷ x 一直是 ' + k + '</b> → y 和 x 成<b>正比</b>。');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      var m = b.getAttribute('data-mode'), dk = b.getAttribute('data-k'), dx = b.getAttribute('data-x');
      if (m) { st.mode = m; st.k = m === 'inverse' ? 24 : 3; setModeBtns(el, m); }
      else if (dk) { var L0 = PKS[st.mode], j = L0.indexOf(st.k) + +dk; st.k = L0[Math.max(0, Math.min(L0.length - 1, j))]; }
      else if (dx) { var p = dx.split(',').map(Number); st.xs[p[0]] = Math.max(1, Math.min(12, st.xs[p[0]] + p[1])); }
      else return;
      draw();
    });
    draw();
  };

  // ---------- balance7 國一天平 ----------
  var PRESETS = ['3x+2=x-6', '2(x-1)=-x+4', 'x/3+1=-2', '3x+2=14', '2x-3=7', '4x=x+9', '(2x+1)/3=x-1'];
  W.balance7 = function (el, spec, api) {
    var html = api.html || esc, h = H(), st = { E: null, sol: null, i: 0, sc: !!spec.shortcut, why: {} };
    var show = function (s) { return String(s).replace(/-/g, '−').replace(/\+/g, '＋').replace(/\*/g, '×'); };
    el.innerHTML = head(el, '國一天平', '打一個方程式（x 可以在兩邊、可以有負數、括號、分數），看天平一步一步解：兩邊做一樣的事，天平就保持平衡。氣球往上拉＝負數。') +
      '<div class="g7-ctl" style="justify-content:flex-start"><input class="g7-in g7-eqin" type="text" inputmode="text" autocomplete="off" aria-label="方程式" value="' + esc(show(spec.eq || PRESETS[0])) + '">' + btn('⚖️ 開始', 'data-a="go"', 'primary') + '</div>' +
      '<div class="g7-modes">' + PRESETS.map(function (p) { return btn(show(p), 'data-p="' + esc(p) + '"'); }).join('') + '</div><p class="g7-msg" aria-live="polite"></p>' +
      '<svg class="g7-svg" viewBox="0 0 640 330" role="img" aria-label="天平"></svg><p class="g7-cap" aria-live="polite"></p>' +
      '<div class="g7-ctl">' + btn('◀ 上一步', 'data-a="prev"') + '<span class="g7-no"></span>' + btn('下一步 ▶', 'data-a="next"', 'primary') + btn('🔁 移項寫法', 'data-a="sc" aria-pressed="' + st.sc + '"') + '</div><ol class="g7-book" aria-label="作業簿"></ol>';
    var inp = $q(el, '.g7-eqin'), msg = $q(el, '.g7-msg'), svg = $q(el, 'svg'), cap = $q(el, '.g7-cap'), no = $q(el, '.g7-no'), book = $q(el, '.g7-book'), bp = $q(el, '[data-a="prev"]'), bn = $q(el, '[data-a="next"]');
    function start(str) {
      try { st.E = parseEq(str); } catch (e) { msg.className = 'g7-msg bad'; msg.textContent = '😅 ' + e.message; return; }
      st.sol = solveSteps(st.E); st.i = 0; st.why = {}; msg.className = 'g7-msg'; msg.textContent = ''; draw();
    }
    function rowHTML(r, i) {
      var eq = '<span class="eq">' + html(ltxt(r.L)) + ' ＝ ' + html(ltxt(r.R)) + '</span>';
      if (!i) return '<li' + (st.i === 0 ? ' class="cur"' : '') + '><span class="eq">' + esc(st.E.src) + '</span>　<span class="why">原來的方程式</span></li>';
      if (r.op === 'end') return '<li class="cur">' + eq + '　<span class="why">' + esc(r.txt) + '</span></li>';
      var body = st.sc && r.sc ? '<span class="sc">' + html(r.sc) + (r.smid ? '：' + html(r.smid) : '') + '</span> ' + btn('為什麼？', 'data-why="' + i + '" aria-expanded="' + !!st.why[i] + '"') + (st.why[i] ? '<br><span class="why">其實是「' + html(r.txt) + '」' + (r.mid ? '：' + html(r.mid) : '') + '</span>' : '')
        : '<span class="why">' + html(r.txt) + (r.mid ? '：' + html(r.mid) : '') + '</span>';
      return '<li' + (i === st.i ? ' class="cur"' : '') + '>' + body + '<br>' + eq + '</li>';
    }
    function draw() {
      if (!st.sol) return;
      var rows = st.sol.rows, n = rows.length, last = st.i === n - 1, r = rows[st.i], end = st.sol.end, okRow = end.kind !== 'one' || h.eq(lval(r.L, end.x), lval(r.R, end.x));
      var op = r.op === 'add' || r.op === 'sub' ? (r.op === 'add' ? '＋' : '−') + ptxt(r.k.a[0] ? ltxt(r.k) : h.fmt(r.k.b)) : r.op === 'div' ? '÷' + ptxt(r.k[0] < 0 ? '(' + h.fmt(r.k) + ')' : h.fmt(r.k)) : r.op === 'mul' ? '×' + r.k : '';
      svg.innerHTML = balSVG(itemsOf(r.L), itemsOf(r.R), { op: op, py: 140, tilt: r.op === 'end' && end.kind === 'none' ? 0 : 0 }) + S.text(320, 40, st.i ? ptxt(ltxt(r.L)) + ' ＝ ' + ptxt(ltxt(r.R)) : st.E.src, { size: 28, fill: okRow ? C.ink : C.no });
      var c = !st.i ? '這是原來的方程式：左邊和右邊一樣重。按「下一步」開始解。' : r.op === 'end' ? r.txt + '。' : (st.sc && r.sc ? '移項：' + r.sc + '（＝' + r.txt + '）' : r.txt) + '，天平還是平衡。';
      if (last && end.kind === 'one') c += '　答：x ＝ ' + h.fmt(end.x) + '。驗算：把 x ＝ ' + h.fmt(end.x) + ' 代回原式，左邊 ＝ ' + h.fmt(lval(st.E.L, end.x)) + '、右邊 ＝ ' + h.fmt(lval(st.E.R, end.x)) + '，一樣 ✓';
      cap.innerHTML = html(c); no.textContent = '第 ' + (st.i + 1) + ' / ' + n + ' 步';
      bp.disabled = st.i === 0; bn.disabled = last;
      book.innerHTML = rows.slice(0, st.i + 1).map(rowHTML).join('');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b || b.disabled) return;
      var a = b.getAttribute('data-a'), p = b.getAttribute('data-p'), w = b.getAttribute('data-why');
      if (p) { inp.value = show(p); start(p); }
      else if (a === 'go') start(inp.value);
      else if (a === 'prev' && st.sol) { st.i = Math.max(0, st.i - 1); draw(); }
      else if (a === 'next' && st.sol) { st.i = Math.min(st.sol.rows.length - 1, st.i + 1); draw(); }
      else if (a === 'sc') { st.sc = !st.sc; b.setAttribute('aria-pressed', String(st.sc)); draw(); }
      else if (w) { st.why[w] = !st.why[w]; draw(); }
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); start(inp.value); } });
    start(spec.eq || PRESETS[0]);
  };

  // ================= 對外 =================
  function mount(el, spec, api) {
    css(); spec = spec || {}; api = api || {}; if (!api.MG) api.MG = MGx(); if (!api.html && api.MG) api.html = api.MG.html;
    if (spec.steps) return stepsMount(el, spec, api);
    if (spec.widget && W[spec.widget]) return W[spec.widget](el, spec, api);
    el.innerHTML = '<p class="muted">🧩 互動製作中</p>';
  }

  // Node 自測（test/j1-math.test.js 呼叫）：ok(條件, 說明)；MG＝已載入範例章節 g7a1 的引擎
  function selfTest(ok, MG) {
    var h = MGx().H, i, a, b;
    // balance7：每一步兩邊相等（規格 §9 U 驗收的三題＋幾題常見型）
    [['3x+2=x-6', -4], ['2(x-1)=-x+4', 2], ['x/3+1=-2', -9], ['3x+2=14', 4], ['2x-3=7', 5], ['4x=x+9', 3], ['(2x+1)/3=x-1', 4], ['5=2x+1', 2], ['0.5x+1=2', 2], ['-x+3=5', -2]].forEach(function (c) {
      var E = parseEq(c[0]), s = solveSteps(E);
      ok(s.end.kind === 'one' && h.eq(s.end.x, c[1]) && stepsOK(E, s), 'g7-ui balance7 ' + c[0] + '：x ＝ ' + c[1] + '，每一步兩邊代入都相等');
      ok(s.rows.slice(1).every(function (r) { return r.txt && r.sc && /兩邊|整理|對調/.test(r.txt); }), 'g7-ui balance7 ' + c[0] + '：每一步都有「兩邊同做」說明＋移項說法');
      // 暴力：在 −30～30 找整數解，跟步驟答案一樣
      var bf = []; for (var x = -30; x <= 30; x++) if (h.eq(lval(E.L, x), lval(E.R, x))) bf.push(x); ok(bf.length === 1 && bf[0] === c[1], 'g7-ui balance7 ' + c[0] + '：暴力找解 ' + bf);
    });
    var s3 = solveSteps(parseEq('3x+2=x-6')); ok(s3.rows.map(function (r) { return r.op; }).join() === ',sub,sub,div' && s3.rows[1].txt === '兩邊同減 x' && s3.rows[2].txt === '兩邊同減 2' && /÷2|÷ 2/.test(s3.rows[3].sc), 'g7-ui balance7 3x+2=x−6 步驟：同減 x → 同減 2 → 同除以 2 ' + s3.rows.map(function (r) { return r.txt; }).join('／'));
    var s9 = solveSteps(parseEq('x/3+1=-2')); ok(s9.rows[1].op === 'mul' && s9.rows[1].k === 3 && h.eq(s9.rows[1].L.a, 1) && h.eq(s9.rows[1].L.b, 3) && h.eq(s9.rows[1].R.b, -6), 'g7-ui balance7 x/3＋1＝−2：先兩邊同乘 3 → x＋3＝−6');
    var s2 = solveSteps(parseEq('2(x-1)=-x+4')); ok(s2.rows[1].op === 'tidy' && s2.rows[2].op === 'add' && s2.rows[2].txt === '兩邊同加 x', 'g7-ui balance7 2(x−1)＝−x＋4：先整理，再兩邊同加 x');
    ok(solveSteps(parseEq('2x+1=2x+3')).end.kind === 'none' && solveSteps(parseEq('2(x+1)=2x+2')).end.kind === 'all', 'g7-ui balance7：無解／無限多解');
    ['3x+2', 'x*x=4', '2/x=1', '3=4', 'x+1=2=3', '2x+=1', '3x/0=1', '(x+1=2'].forEach(function (bad) { var th = false; try { parseEq(bad); } catch (e) { th = !!e.message; } ok(th, 'g7-ui balance7 擋掉不合法的式子：' + bad); });
    ok(itemsOf(L(-2, 3)).length === 2 && itemsOf(L(-2, 3))[0].k === 'x' && h.eq(itemsOf(L(-2, 3))[0].c, -2), 'g7-ui 天平：−2x 是氣球（負係數）');
    // 步驟動畫：每段都能建、步驟有字、畫得出來（不丟例外、沒有 NaN／undefined）
    'HIJKLMNOPQRSTU'.split('').forEach(function (k) {
      [null, 'g7a5', 'g7a6', 'g7b1'].forEach(function (u) {
        var Sg = SEG[k](u), good = Sg.steps.length >= 3 && Sg.steps.every(function (s) { return s.t && !/undefined|NaN/.test(s.t); });
        for (var j = -1; j < Sg.steps.length && good; j++) { var svg = Sg.draw(stateAt(Sg, j)); good = typeof svg === 'string' && svg.length > 50 && !/NaN|undefined/.test(svg); }
        if (!u || (k === 'L' && u !== 'g7b1') || (k === 'T' && u === 'g7b1')) ok(good, 'g7-ui 🎞️ ' + k + (u ? '（' + u + '）' : '') + '：' + Sg.steps.length + ' 步，每一步有說明、畫得出來');
      });
    });
    ok(SEG.L('g7a5').steps.length === 4 && SEG.L('g7a6').steps.length === 3 && SEG.L(null).steps.length === 7 && SEG.T('g7b1').steps.length === 3 && SEG.T('g7b5').steps.length === 5, 'g7-ui 🎞️ L 依單元分前後半、T 依單元分前半');
    // H 走路：一步一步走（暴力）＝加減
    var wk = true; for (a = -6; a <= 6; a++) for (b = -6; b <= 6; b++) if (walk(a, '+', b).end !== a + b || walk(a, '-', b).end !== a - b) wk = false; ok(wk, 'g7-ui 🎞️ H：數線走路一步一步走 ＝ a＋b、a−b（−6～6 全部）');
    // I 規律延伸 ＝ 乘法
    ok([3, -3, 2, -5].every(function (m) { return patt(m, [2, 1, 0, -1, -2, -3]).every(function (r) { return r[1] === m * r[0]; }); }), 'g7-ui 🎞️ I：規律延伸（每次少乘一個）＝ 乘法，負×負＝正');
    // K 紙對摺、科學記號
    ok([0, 1, 2, 3, 5, 10].every(function (n) { return layers(n) === Math.pow(2, n); }), 'g7-ui 🎞️ K：摺 n 次 ＝ 2ⁿ 層');
    ok([['36000000', '3.6', 7], ['0.00052', '5.2', -4], ['1', '1', 0], ['999', '9.99', 2], ['0.1', '1', -1]].every(function (c) { var r = sciOf(c[0]), back = h.mul(h.fromDec(r.c), c[2] >= 0 ? Math.pow(10, c[2]) : h.R(1, Math.pow(10, -c[2]))); return r.c === c[1] && r.e === c[2] && h.eq(back, h.fromDec(c[0])); }), 'g7-ui 🎞️ K：科學記號係數 1～10、乘回去等於原數');
    // L 因數樹、文氏圖
    ok([360, 84, 97, 1000, 2].every(function (n) { var t = ftree(n), p = t.map(function (x) { return x[0]; }).concat([t.length ? t[t.length - 1][1] : n]); return p.reduce(function (s, x) { return s * x; }, 1) === n && p.every(function (x) { return sieve(x).indexOf(x) >= 0; }); }), 'g7-ui 🎞️ L：因數樹的質數乘回去 ＝ 原數，每片葉子都是質數');
    var bfg = function (x, y) { for (var d = Math.min(x, y); d > 1; d--) if (x % d === 0 && y % d === 0) return d; return 1; }, bfl = function (x, y) { for (var m = Math.max(x, y); ; m++) if (m % x === 0 && m % y === 0) return m; };
    ok([[12, 18], [8, 12], [7, 5], [36, 48], [9, 27]].every(function (c) { var V = venn(c[0], c[1]); return V.gcd === bfg(c[0], c[1]) && V.lcm === bfl(c[0], c[1]); }), 'g7-ui 🎞️ L：文氏圖中間＝最大公因數、全部＝最小公倍數（暴力比對）');
    ok(pfText(pfOf(360)) === '2³ × 3² × 5', 'g7-ui 🎞️ L：360 ＝ 2³ × 3² × 5');
    // N、S、U 暴力
    ok(tryX(function (x) { return x + 3 === 8; }, 0, 20).join() === '5' && tryX(function (x) { return x + x + 3 === 11; }, 0, 20).join() === '4', 'g7-ui 🎞️ N：試數表 x＋3＝8 → 5、x＋x＋3＝11 → 4');
    ok(solve2(1, 1, 10, 1, -1, 4).length === 1 && solve2(1, 1, 10, 1, -1, 4)[0].join() === '7,3', 'g7-ui 🎞️ S：x＋y＝10、x−y＝4 唯一解 (7, 3)（暴力）');
    var iq = ineqOK(-2, 0, 6); ok(iq.length && iq.every(function (x) { return x > -3; }) && iq.length === 10 - (-3), 'g7-ui 🎞️ U：−2x＜6 的整數解（暴力）全部是 x＞−3');
    ok(solveSteps(parseEq('x+(x+6)=30')).end.x[0] === 12, 'g7-ui 🎞️ R：x＋(x＋6)＝30 → 12');
    // 互動元件的純函式
    var V = views([[1, 0, 0], [2, 1, 0], [3, 1, 1]]);
    ok(V.front.join() === '3,1,1' && V.left.join() === '1,2,3' && V.right.join() === '3,2,1' && JSON.stringify(V.top) === '[[1,0,0],[1,1,0],[1,1,1]]', 'g7-ui cubes：前／左／右／上視圖');
    var hh = [[1, 2, 0], [0, 3, 1], [2, 0, 1]];
    ok(JSON.stringify(rot(rot(rot(rot(hh))))) === JSON.stringify(hh) && views(rot(hh)).front.join() === views(hh).right.join() && views(rot(rot(hh))).front.join() === views(hh).front.slice().reverse().join(), 'g7-ui cubes：轉 4 次回原樣；往右轉後的前視圖＝原來的右視圖');
    var gok = true; for (a = -8; a <= 8; a++) for (b = -8; b <= 8; b++) { var px = gridPx(a, b), g = gridXY(px[0] + 6, px[1] - 6); if (g[0] !== a || g[1] !== b) gok = false; } ok(gok, 'g7-ui grid：坐標 ↔ 像素換算（點偏 6 像素也對到同一格）');
    ok(quad(3, 2) === '第一象限' && quad(-3, 2) === '第二象限' && quad(-1, -1) === '第三象限' && quad(2, -5) === '第四象限' && quad(0, 4) === '在 y 軸上' && quad(0, 0) === '原點', 'g7-ui grid：象限');
    ok(refl([3, -2], 'x').join() === '3,2' && refl([3, -2], 'y').join() === '-3,-2' && refl([3, -2], 'o').join() === '-3,2', 'g7-ui grid：對 x 軸、y 軸、原點的對稱點');
    ok(canCancel({ k: 'x', s: 1 }, { k: 'x', s: -1 }) && !canCancel({ k: 'x', s: 1 }, { k: '1', s: -1 }) && !canCancel({ k: '1', s: 1 }, { k: '1', s: 1 }), 'g7-ui tiles：x 和 −x 抵消、x 和 −1 不同類不抵消、同號不抵消');
    var tl = [{ k: 'x', s: 1 }, { k: 'x', s: 1 }, { k: '1', s: 1 }, { k: '1', s: 1 }, { k: '1', s: 1 }, { k: 'x', s: 1 }, { k: '1', s: -1 }, { k: 'x', s: -1 }], cs = cancelAll(tl), ts = tileSum(tl);
    ok(ts.x === 2 && ts.c === 2 && tileSum(cs).x === 2 && tileSum(cs).c === 2 && cs.length === 4, 'g7-ui tiles：合併同類項 x＋x＋3＋x−1−x → 2x＋2，抵消後不變');
    ok([[2, 1, 3], [3, 1, -1], [-1, 1, -2], [-2, 2, 1]].every(function (q) { var s = tileSum(distTiles(q[0], q[1], q[2])); return s.x === q[0] * q[1] && s.c === q[0] * q[2]; }), 'g7-ui tiles：分配律 k(ax＋b) 拼出來 ＝ kax ＋ kb（含 −(x−2)）');
    var tdiv = function (n) { if (n < 2) return false; for (var d = 2; d < n; d++) if (n % d === 0) return false; return true; }, pr = []; for (i = 1; i <= 100; i++) if (tdiv(i)) pr.push(i);
    ok(sieve(100).join() === pr.join() && pr.length === 25, 'g7-ui sieve：篩法 100 以內 25 個質數（試除法比對）');
    ok(mean([40, 50, 60, 60, 70, 80, 90]) === 450 / 7 && median([40, 50, 60, 60, 70, 80, 90]) === 60 && median([40, 50, 60, 60, 70, 80, 500]) === 60 && median([1, 2, 3, 10]) === 2.5, 'g7-ui statpull：平均數、中位數（極端值不影響中位數）');
    var P0 = [300, 80], best = 1e9, bx = 0; for (i = 30; i <= 610; i += 10) { var d0 = dist(P0, [i, 240]); if (d0 < best) { best = d0; bx = i; } } ok(bx === 300 && best === 160, 'g7-ui perp：沿直線掃一遍，最短在垂足（PQ 垂直）');
    ok(isAxis(SHAPES[0].p, SHAPES[0].l[0]) && isAxis(SHAPES[0].p, SHAPES[0].l[1]) && !isAxis(SHAPES[0].p, SHAPES[0].l[2]) && isAxis(SHAPES[1].p, SHAPES[1].l[1]) && isAxis(SHAPES[2].p, SHAPES[2].l[0]) && !isAxis(SHAPES[2].p, SHAPES[2].l[1]) && SHAPES[3].l.every(function (l) { return !isAxis(SHAPES[3].p, l); }) && isAxis(SHAPES[4].p, SHAPES[4].l[0]), 'g7-ui fold：長方形中線是對稱軸、對角線不是；等腰三角形；平行四邊形沒有對稱軸');
    ok([1, 2, 3, 5, 7, 12].every(function (x) { return [2, 3, 8].every(function (k) { var d = propRow('direct', k, x), v = propRow('inverse', k * 6, x); return h.eq(d.q, k) && h.eq(d.y, k * x) && h.eq(v.p, k * 6) && h.eq(h.mul(v.y, x), k * 6); }); }) && h.eq(propRow('inverse', 24, 5).y, h.R(24, 5)), 'g7-ui proptable：正比 y÷x 固定＝k、反比 x×y 固定＝k（y 可以是分數）');
    ok(ineqText(2, '>=') === 'x ≥ 2' && ineqHas(2, '>', 2) === false && ineqHas(2, '>=', 2) && ineqHas(-1, '<', -3), 'g7-ui numline：不等式文字、端點空心／實心');
    // 練習題（範例章節 g7a1 已載入）：J 段抽 abs／dist，暴力一步一步走重算
    if (MG && MG.UNITS && MG.UNITS.g7a1) {
      var qs = MG.bank('g7a1').filter(function (q) { return PRAC.J.g7a1.indexOf(q.k) >= 0; }), allOK = qs.length > 0;
      qs.forEach(function (q) { var A = h.R(q.v.a), B = h.R(q.k === 'dist' ? q.v.b : 0), den = h.lcm(A[1], B[1]), x = A[0] * den / A[1], y = B[0] * den / B[1], n = 0; while (x !== y) { x += x < y ? 1 : -1; n++; } if (!h.eq(h.R(n, den), q.a)) allOK = false; });
      ok(allOK, 'g7-ui 🎞️ J 練習題（g7a1 abs／dist，' + qs.length + ' 題）：一步一步走算步數 ＝ 答案');
      var picks = []; for (i = 0; i < 20; i++) picks = picks.concat(pracFor(MG, 'g7a1', { steps: 'J' }, MGx().rng(i)));
      ok(picks.length === 40 && picks.every(function (q) { return q.k === 'abs' || q.k === 'dist'; }) && pracFor(MG, 'g7a1', { steps: 'J' })[0].k === 'abs', 'g7-ui 練習題：J 段每次抽 abs、dist 各 1 題');
      ok(pracFor(MG, 'g7a1', { steps: 'H' }, MGx().rng(1)).every(function (q) { return q.d === 1; }) && pracFor(MG, 'g7a1', { steps: 'H' }).length === 2, 'g7-ui 練習題：沒對到 k 就抽本節 d1 題');
      ok(pracFor(MG, 'g7a1', { steps: 'J', qs: ['g7a1-dist2'] })[0].id === 'g7a1-dist2' && pracFor(MG, 'g7a2', { steps: 'H' }).length === 0, 'g7-ui 練習題：spec.qs 指定題目；沒資料的節 0 題');
    }
  }

  var G7UI = { mount: mount, selfTest: selfTest, parseEq: parseEq, solveSteps: solveSteps, stepsOK: stepsOK, pracFor: pracFor, views: views, rot: rot, gridPx: gridPx, gridXY: gridXY, quad: quad, refl: refl,
    canCancel: canCancel, tileSum: tileSum, cancelAll: cancelAll, distTiles: distTiles, sieve: sieve, mean: mean, median: median, isAxis: isAxis, reflPt: reflPt, sciOf: sciOf, ftree: ftree, venn: venn, walk: walk,
    SEGS: 'HIJKLMNOPQRSTU'.split(''), WIDGETS: ['numline', 'tiles', 'sieve', 'grid', 'statpull', 'perp', 'fold', 'cubes', 'balance7', 'proptable'], propRow: propRow, _seg: SEG };
  if (typeof module === 'object' && module.exports) module.exports = G7UI;
  root.G7UI = G7UI;
})(typeof window !== 'undefined' ? window : globalThis);
