/* migrate/banner.js — 舊網址（GitHub Pages /Kids-Station/）頂端的「我們搬家了」橫幅＋[一鍵搬家]（→ 舊網址 migrate/out.html：打包、上傳、跳新網址 in.html；沒登入 out.html 會先帶去登入）。
   - 開關：下一行 ON。切換日（CUTOVER.md 第 5 步）改成 true 再部署；平常 false＝哪裡都不出現。
   - 只在舊網址出現（看 location）；新網址（kids.yodaresearch.com、kids-station-eight.vercel.app、本機）一律不出現。iframe 裡（地理、心智圖單元）不出現。
   - 家長按「之後再說」→ 這台 3 天不出現（localStorage kids_move_later＝到期時間）。
   - 放在 body 前面、跟著頁面捲走（不是 fixed），不會蓋住頁面的按鈕；按鈕高 ≥44px。各頁只在 </body> 前加一行 <script src="…/migrate/banner.js"></script>。
   12-07a 的「12/14 條款公告」橫幅 12-15 到期，12-16b 刪掉；要再發公告可沿用下面的 mk()。 */
(function () {
  'use strict';
  const ON = false;
  const LATER_DAYS = 3, KEY = 'kids_move_later';
  try { if (window.top !== window.self) return; } catch (e) { return; }
  const me = document.currentScript;
  let css = null;
  function style() {
  if (css) return;
  css = document.createElement('style');
  css.textContent = '.kmv{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:max(10px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) 10px max(14px,env(safe-area-inset-left));background:var(--pri-soft,#fff4cc);border-bottom:3px solid #f5d77a;color:var(--ink,#263445);font:600 1.02rem/1.45 system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif;position:relative;z-index:60}' +
    '.kmv p{flex:1 1 260px;margin:0}.kmv-b{display:flex;gap:8px;flex-wrap:wrap}' +
    '.kmv a,.kmv button{box-sizing:border-box;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;padding:8px 16px;border-radius:14px;font:inherit;font-weight:800;cursor:pointer;text-decoration:none;color:var(--ink,#263445)}' +
    '.kmv a{background:#ffd166;border:2px solid #e8b84a}.kmv button{background:var(--card,#fff);border:2px solid var(--line,#f1dfc0)}' +
    'body{position:relative}';   // 橫幅放在 body 前面；頁面上 position:absolute 貼頂的（例如 AI 實驗室右上的登入鈕）改以 body 為準，才會在橫幅下面
  document.head.appendChild(css);
  }
  function mk(id, label, html) { const bar = document.createElement('div'); bar.className = 'kmv'; bar.id = id; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', label); bar.innerHTML = html; return bar; }

  (function move() {
  if (!ON) return;
  if (location.hostname !== 'yoda-wcyc.github.io' || !/^\/kids-station(\/|$)/i.test(location.pathname)) return;
  try { if (+localStorage.getItem(KEY) > Date.now()) return; } catch (e) { }
  const out = new URL('out.html', me ? me.src : location.href).href;
  style();
  const bar = mk('kids-move-banner', '網站搬家', '<p>🚚 學習站搬家了！新網址是 <b>kids.yodaresearch.com</b>，請家長按「一鍵搬家」把這台的資料帶過去。</p>' +
    '<div class="kmv-b"><a id="kmv-go"></a><button type="button" id="kmv-later">之後再說</button></div>');
  const go = bar.querySelector('#kmv-go'); go.href = out; go.textContent = '📦 一鍵搬家';
  bar.querySelector('#kmv-later').addEventListener('click', function () {
    try { localStorage.setItem(KEY, String(Date.now() + LATER_DAYS * 864e5)); } catch (e) { }
    bar.remove();
  });
  document.documentElement.insertBefore(bar, document.body);
  })();
})();
