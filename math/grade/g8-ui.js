/* math/grade/g8-ui.js — 國二、國三的作答格（題型 ex，2026-12-23）：算式格＋小鍵盤（√ π ² ± 重根 無解…）。判分在 grade.js 的 exCheck。
   grade.html、exam.html（段考複習）、paper/take.html（線上考卷）共用：EXUI.html(Q, 前綴, 值) 給 HTML、EXUI.read(el, Q, 前綴) 讀回字串陣列；按鍵由這支自己聽（document 委派），頁面不用接。
   iPad、手機的數字鍵盤沒有 √ π x，按鍵把字插進游標的位置；電腦可以直接打（sqrt 不用，√ 用按的）。 */
(function (root) {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var NAME = { '−': '減號或負號', '＋': '加號', '(': '左括號', ')': '右括號', '√': '根號', '/': '分數線', 'π': '圓周率', '²': '平方', '³': '立方', '±': '正負' };
  var cells = function (Q) { return Q.sol ? 2 : Q.a.length; };
  function html(Q, f, vals) {
    // 兩格中間的字：any:true／解預設「或」，題目寫 join:'和' 就換掉（例 H.ex(['4', '6'], { any: true, join: '和' })）；只換字，判分不變
    var MG = root.MG, n = cells(Q), P = [].concat(Q.pre || []), sep = Q.join || (Q.form === 'ratio' ? '：' : Q.sol || Q.any ? '或' : ''), h = '', i;
    f = f || 'v'; vals = vals || [];
    for (i = 0; i < n; i++) h += '<span class="exc">' + (P[i] ? '<span>' + MG.html(P[i]) + '</span>' : '') + '<input class="num-in ex-i' + (n > 1 ? ' s2' : '') + '" data-f="' + f + i + '" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(vals[i] || '') + '" aria-label="' + (n > 1 ? '第 ' + (i + 1) + ' 格' : '答案') + '">' + ((Q.labels || [])[i] ? '<span>' + esc(Q.labels[i]) + '</span>' : '') + (sep && i + 1 < n ? '<span>' + sep + '</span>' : '') + '</span>';
    return '<div class="exq"><div class="ans">' + h + (Q.suf ? '<span>' + esc(Q.suf) + '</span>' : '') + '</div><div class="exk" role="group" aria-label="數學符號鍵">' + MG.exKeys(Q).map(function (k) { return '<button type="button" class="btn pm" data-ek="' + k + '" aria-label="' + (NAME[k] || k) + '">' + k + '</button>'; }).join('') +
      (Q.sol ? ['重根', '無解'].map(function (k) { return '<button type="button" class="btn pm" data-ek="' + k + '">' + k + '</button>'; }).join('') : '') + '</div>' + (Q.need === 'factor' ? '<p class="muted ex-h">寫成幾個式子相乘。</p>' : Q.sol ? '<p class="muted ex-h">兩個解不用管先後；兩個解一樣，填一格再按「重根」。</p>' : '') + '</div>';
  }
  function read(el, Q, f) { var o = [], i, x; for (i = 0; i < cells(Q); i++) { x = el.querySelector('[data-f="' + (f || 'v') + i + '"]'); o.push(x ? x.value.trim() : ''); } return o; }
  // 作答 → 畫面字（交卷後「你的答案」）
  function text(Q, v) { var a = [].concat(v == null ? [] : v).filter(function (x) { return x !== ''; }); return a.length ? a.map(function (x) { return esc(x); }).join(Q.form === 'ratio' ? '：' : '、') : '（沒寫）'; }

  var last = null;
  function press(b) {
    var box = b.closest('.exq'), ins = [].slice.call(box.querySelectorAll('.ex-i')), k = b.getAttribute('data-ek'), t = ins.indexOf(last) >= 0 ? last : ins[0]; if (!t || t.disabled) return;
    var fire = function (x) { try { x.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { } };
    if (k === '無解') { var on = ins[0].value === k; ins.forEach(function (x) { x.value = ''; }); if (!on) ins[0].value = k; return fire(ins[0]); }
    if (k === '重根') { var to = ins.filter(function (x) { return x.value === k; })[0]; if (to) { to.value = ''; return fire(to); } to = ins.filter(function (x) { return !x.value.trim(); })[0] || ins[1]; to.value = k; ins.forEach(function (x) { if (x.value === '無解') x.value = ''; }); return fire(to); }
    ins.forEach(function (x) { if (x.value === '無解' || (x === t && x.value === '重根')) x.value = ''; });
    put(t, k);
  }
  // 國二、國三普通數字格的「/」鍵：每一格都有（只放在分數題＝先告訴孩子答案是分數）；國小、國一沒有
  function slash(Q, cls) { return /^g[89]/.test((Q && Q.u) || '') ? '<button type="button" class="btn ' + (cls || 'pm') + '" data-sl="1" aria-label="分數線">/</button>' : ''; }
  function put(t, k) {   // 在游標的地方插入
    var s = t.value, p = t.selectionStart == null ? s.length : t.selectionStart, q = t.selectionEnd == null ? p : t.selectionEnd;
    if (document.activeElement !== t) { p = q = s.length; }
    t.value = s.slice(0, p) + k + s.slice(q); try { t.focus({ preventScroll: true }); t.setSelectionRange(p + k.length, p + k.length); } catch (e) { }
    try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { }
  }
  var CSS = ':where(.exq .ans){display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:8px 0;font-size:1.25rem;font-weight:700}:where(.ex-i){min-height:52px;font:inherit;font-weight:700;text-align:center;border:3px solid var(--line);border-radius:14px;background:var(--card,#fff);color:var(--ink)}' +   // :where＝grade.html 自己有的樣式優先，段考、線上考卷才用這份
    ':is(.ex-in,.tk-in):has([data-sl]) input{flex-basis:100px}' +   // 段考、線上考卷：375 寬時格子、±、/ 同一行
    '.ans .exc{display:inline-flex;align-items:center;gap:8px}.ex-i{width:min(11em,62vw)!important}.ex-i.s2{width:min(7.2em,34vw)!important}.exk{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px}.exk .btn{min-width:48px;min-height:48px;font-size:1.25rem;padding:0 10px}.ex-h{margin:0;font-size:1rem}' +
    // 根號：勾用 clip-path 畫、跟橫線同一塊（同動畫頁 math/anim.html）；√ 字跟底色同色，看不到但讀得到
    '.rt{white-space:nowrap;margin:0 .08em}.rr{display:inline-flex;align-items:stretch}.rr>i{width:.55em;overflow:hidden;line-height:0;font-style:normal;background:currentColor;clip-path:polygon(0 60%,28% 54%,50% 80%,calc(100% - 2px) 0,100% 0,100% 5px,58% 100%,45% 100%,20% 64%,4% 68%)}.rr>span{align-self:baseline;border-top:2px solid currentColor;padding:.06em .1em 0 .06em;line-height:1.15}';
  if (typeof document !== 'undefined') {
    var st = document.createElement('style'); st.id = 'g8ui-css'; st.textContent = CSS; document.head.appendChild(st);
    document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('ex-i')) last = e.target; });
    document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('[data-ek],[data-sl]')) e.preventDefault(); });   // 按鍵不搶走游標（手機鍵盤才不會收起來）
    document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('[data-ek],[data-sl]')) e.preventDefault(); });
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ek]'); if (b && !b.disabled) press(b);
      b = e.target.closest && e.target.closest('[data-sl]'); if (b && !b.disabled) { var t = b.previousElementSibling; while (t && t.tagName !== 'INPUT') t = t.previousElementSibling; if (t && !t.disabled) put(t, '/'); } });
  }
  var EXUI = { slash: slash, html: html, read: read, text: text, cells: cells, CSS: CSS };
  if (typeof module === 'object' && module.exports) module.exports = EXUI;
  root.EXUI = EXUI;
})(typeof window !== 'undefined' ? window : globalThis);
