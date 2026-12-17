/* 直接打開子頁（不在首頁的 iframe 裡）時，頁首加「← 回學習站」＋登入膠囊的位置（data-kids-auth-slot，免得浮動膠囊蓋住按鈕）。
   在 iframe 裡什麼都不做（首頁自己有回去的路）。做法比照 chinese/reading.js 的 IN_FRAME。要放在 kids-auth.js 之前載入。 */
(function () {
  try { if (window.top !== window) return; } catch (e) { return; }
  var home = new URL('index.html', document.currentScript.src).href;
  function add() {
    if (document.querySelector('.kh-bar')) return;
    var st = document.createElement('style');
    st.textContent = '.kh-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;max-width:1000px;margin:0 auto;padding:6px 12px;box-sizing:border-box;width:100%}'
      + '.kh-home{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;border:2px solid var(--line,#f0e2c8);background:var(--card,#fff);color:var(--ink,#263445);font:700 1rem/1.2 var(--font,-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif);text-decoration:none;box-shadow:0 2px 0 var(--line,#f0e2c8);touch-action:manipulation}'
      + '@media print{.kh-bar{display:none}}';
    document.head.appendChild(st);
    var bar = document.createElement('div'); bar.className = 'kh-bar';
    bar.innerHTML = '<a class="kh-home" href="' + home + '">← 回學習站</a>' + (document.querySelector('[data-kids-auth-slot]') ? '' : '<span data-kids-auth-slot></span>');
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
