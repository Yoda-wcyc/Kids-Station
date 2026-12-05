/* note-tip.js — 行內注釋小卡（12-04g 國二國文首做，12-04i 抽出來給英文文章共用；樣式在 note-tip.css）。
   NoteTip.wrap(文字, marks)：先 esc 再插 <span class="jc-nt">；marks＝[{s, e, n:{w, zy, d}}]（照位置排好、不重疊）。小卡顯示「<b>w</b><small>zy</small>：d」。
   桌機滑鼠移上去、iPad／手機點一下（再點或點別處關）、Tab 聚焦（Esc 關）顯示小卡 #jc-tip；小卡左右夾在畫面內 8px。
   NoteTip.reset()：整頁重畫前清掉舊的注釋；NoteTip.hide()：關小卡。
   12-04j 選用 NoteTip.wrap(文字, marks, {say: fn})（英文用）：點一下／Enter／空白鍵開小卡時呼叫 fn(n.w, n)（念小卡上的字）、小卡加 🔊；滑鼠移上去、Tab 聚焦不念。沒給 say（國文）＝照舊。 */
(function (w) {
  'use strict';
  var NT = [], SAY = [], tipEl = null, tipFor = null, tipPin = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }   // 同 quizkit.js QK.esc
  function wrap(p, marks, opt) {
    var h = '', at = 0, say = opt && typeof opt.say === 'function' ? opt.say : null;
    (marks || []).forEach(function (m) {
      h += esc(p.slice(at, m.s)) + '<span class="jc-nt" tabindex="0" role="button" aria-expanded="false" data-nt="' + NT.length + '">' + esc(p.slice(m.s, m.e)) + '</span>';
      NT.push(m.n); SAY.push(say); at = m.e;
    });
    return h + esc(p.slice(at));
  }
  // 12-04j：n.sub＝[{w, zy, d}]（國文：被這個長詞包住、沒另標的注釋）→ 小卡原注釋下面逐條「・w：d」
  function line(n) { return '<b>' + esc(n.w) + '</b>' + (n.zy ? '<small>' + esc(n.zy) + '</small>' : '') + '：' + esc(n.d); }
  function tipShow(el, pin) {
    var k = +el.getAttribute('data-nt'), n = NT[k], say = SAY[k]; if (!n) return;
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.id = 'jc-tip'; tipEl.className = 'jc-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
    if (tipFor && tipFor !== el) { tipFor.setAttribute('aria-expanded', 'false'); tipFor.removeAttribute('aria-describedby'); }
    tipEl.innerHTML = line(n) + (n.sub || []).map(function (x) { return '<span class="jc-sub">・' + line(x) + '</span>'; }).join('');
    tipEl.hidden = false; tipFor = el; tipPin = !!pin; el.setAttribute('aria-expanded', 'true'); el.setAttribute('aria-describedby', 'jc-tip');
    if (say) tipEl.insertAdjacentHTML('beforeend', '<span class="jc-say" aria-hidden="true">🔊</span>');   // 英文才有 say（沒有 sub），🔊 接在字義後面
    tipPlace();
    if (pin && say) try { say(n.w, n); } catch (e) { }   // pin＝點一下／Enter／空白鍵（使用者手勢，iOS 才出聲）才念；滑鼠移上去、Tab 聚焦不念
  }
  // 放在字詞下方（下面放不下改上方），左右夾在畫面內 8px（375 寬也看得到全文）
  function tipPlace() {
    if (!tipFor || !tipEl || tipEl.hidden) return;
    tipEl.style.left = '0px'; tipEl.style.top = '0px';
    var r = tipFor.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight, w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    tipEl.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, W - w - 8)) + 'px';
    tipEl.style.top = (r.bottom + 6 + h > H - 8 && r.top - 6 - h >= 8 ? r.top - 6 - h : r.bottom + 6) + 'px';
  }
  function tipHide() { if (tipEl) tipEl.hidden = true; if (tipFor) { tipFor.setAttribute('aria-expanded', 'false'); tipFor.removeAttribute('aria-describedby'); } tipFor = null; tipPin = false; }
  var ntOf = function (e) { return e.target && e.target.closest ? e.target.closest('.jc-nt') : null; };
  document.addEventListener('pointerover', function (e) { var m = ntOf(e); if (m && e.pointerType === 'mouse' && tipFor !== m) tipShow(m, false); });
  document.addEventListener('pointerout', function (e) { var m = ntOf(e); if (m && e.pointerType === 'mouse' && tipFor === m && !tipPin && !m.contains(e.relatedTarget)) tipHide(); });
  document.addEventListener('focusin', function (e) { var m = ntOf(e); if (m && tipFor !== m) tipShow(m, false); });
  document.addEventListener('focusout', function (e) { var m = ntOf(e); if (m && tipFor === m) tipHide(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && tipFor) { tipHide(); return; }
    var m = ntOf(e); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (tipFor === m && tipPin) tipHide(); else tipShow(m, true); }
  });
  // 捕獲階段：點到標註只開關小卡，不再往下傳（英文句子點一下會念、國文頁的其他按鈕都不會跟著動）；點別處關
  document.addEventListener('click', function (e) {
    var m = ntOf(e);
    if (m) { e.stopPropagation(); if (tipFor === m && tipPin) tipHide(); else tipShow(m, true); return; }
    if (tipFor) tipHide();
  }, true);
  window.addEventListener('scroll', tipPlace, true); window.addEventListener('resize', tipPlace);
  w.NoteTip = { wrap: wrap, reset: function () { NT = []; SAY = []; }, hide: tipHide };
})(window);
