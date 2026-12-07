/* migrate/banner.js — 舊網址（GitHub Pages /Kids-Station/）頂端的「我們搬家了」橫幅＋[一鍵搬家]（→ 舊網址 migrate/out.html：打包、上傳、跳新網址 in.html；沒登入 out.html 會先帶去登入）。
   - 開關：下一行 ON。切換日（CUTOVER.md 第 5 步）改成 true 再部署；平常 false＝哪裡都不出現。
   - 只在舊網址出現（看 location）；新網址（kids.yodaresearch.com、kids-station-eight.vercel.app、本機）一律不出現。iframe 裡（地理、心智圖單元）不出現。
   - 家長按「之後再說」→ 這台 3 天不出現（localStorage kids_move_later＝到期時間）。
   - 放在 body 前面、跟著頁面捲走（不是 fixed），不會蓋住頁面的按鈕；按鈕高 ≥44px。各頁只在 </body> 前加一行 <script src="…/migrate/banner.js"></script>。
   12-07a 同一個元件多一條「公告橫幅」（NOTICE，下面 notice()）：只在首頁 index.html（孩子首頁、家長區都是這頁）、哪個網址都出現、iframe 不出現；
     放在 body 最上面（搬家橫幅在 body 前面，兩條都出現時搬家在上）、跟著捲；按 ✕ 收起，記在這台 localStorage（NOTICE.key，不在同步清單裡＝不同步）；NOTICE.until 起不再出現。 */
(function () {
  'use strict';
  const ON = false;
  const LATER_DAYS = 3, KEY = 'kids_move_later';
  const NOTICE = { key: 'kids_notice_1214', until: Date.parse('2026-12-15T00:00:00+08:00'),
    html: '📢 12/14 起條款小幅修改：為了客服與改善內容，管理者可以查看孩子的學習紀錄（每天練習時間、題數、答對數、科目）。沒有多收集任何資料。詳見<a class="kmv-l" href="terms.html">服務條款</a>' };
  try { if (window.top !== window.self) return; } catch (e) { return; }
  const me = document.currentScript;
  let css = null;
  function style() {
  if (css) return;
  css = document.createElement('style');
  css.textContent = '.kmv{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:max(10px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) 10px max(14px,env(safe-area-inset-left));background:#fff4cc;border-bottom:3px solid #f5d77a;color:#263445;font:600 1.02rem/1.45 system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif;position:relative;z-index:60}' +
    '.kmv p{flex:1 1 260px;margin:0}.kmv-b{display:flex;gap:8px;flex-wrap:wrap}' +
    '.kmv a,.kmv button{box-sizing:border-box;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;padding:8px 16px;border-radius:14px;font:inherit;font-weight:800;cursor:pointer;text-decoration:none;color:#263445}' +
    '.kmv a{background:#ffd166;border:2px solid #e8b84a}.kmv button{background:#fff;border:2px solid #f1dfc0}' +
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

  (function notice() {
    if (!(Date.now() < NOTICE.until) || !me || !document.body) return;
    const root = new URL('../', me.src);   // 這支在 migrate/ 底下 → 上一層＝站的首頁那一層
    if (location.origin !== root.origin || (location.pathname !== root.pathname && location.pathname !== root.pathname + 'index.html')) return;
    try { if (localStorage.getItem(NOTICE.key)) return; } catch (e) { }
    style();
    const bar = mk('kids-notice', '公告', '<p>' + NOTICE.html + '</p><div class="kmv-b"><button type="button" id="kno-x" aria-label="關閉公告">✕</button></div>');
    bar.querySelector('#kno-x').addEventListener('click', function () {
      try { localStorage.setItem(NOTICE.key, String(Date.now())); } catch (e) { }   // 只記在這台（不同步）
      bar.remove();
    });
    document.body.insertBefore(bar, document.body.firstChild);
    // index.html#home（子頁「回首頁」）：<main id="home"> 顯示出來時瀏覽器會跳過去，把公告捲出畫面 → 5 秒內、使用者還沒動過，第一次捲動拉回頂端
    // 只在 # 指到頁面上真的有的 id 時（瀏覽器才會跳）；#tb/…、#parent 這種路由不管，頁面自己捲（scrollIntoView）不能被拉回
    if (location.hash.length > 1 && document.getElementById(location.hash.slice(1))) {
      let user = false; const t0 = Date.now(), mark = function () { user = true; };
      ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) { addEventListener(t, mark, { once: true, passive: true, capture: true }); });
      const back = function () { removeEventListener('scroll', back); if (!user && Date.now() - t0 < 5000 && document.body.contains(bar)) scrollTo(0, 0); };
      addEventListener('scroll', back);
    }
  })();
})();
