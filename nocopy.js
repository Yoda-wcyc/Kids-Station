/* 全站禁止複製、剪下、貼上（家長指令 2026-11-13）。每一個 .html 的 <head> 都載這支；node test/smoke.js 會擋漏載的頁面。
   擋：copy／cut／paste／drop／dragstart 事件、beforeinput 的 insertFromPaste／insertFromDrop、右鍵選單、Ctrl/⌘+C/X/V（含 Ctrl/Shift+Insert、Shift+Delete）；
   CSS：整頁不能選字、iPad 長按不出放大鏡／拷貝選單；輸入框照樣能打字（iOS 上 user-select:none 會讓輸入框打不了字，所以設回 text）。
   例外（只放網址、代碼，不放題目）：data-copy-ok 裡可以複製（分享網址、天平題目代碼）、data-paste-ok 裡可以貼上（同步碼、天平匯入題目代碼）。
   站內按鈕用 navigator.clipboard.writeText 複製不會觸發 copy 事件，不受影響；execCommand('copy') 的暫存 textarea 要加 data-copy-ok。 */
(function () {
  var COPY = 'data-copy-ok', PASTE = 'data-paste-ok';
  function inside(e, attr) { var t = e.target; if (t && t.nodeType !== 1) t = t.parentNode; return !!(t && t.closest && t.closest('[' + attr + ']')); }
  function block(e) { e.preventDefault(); e.stopPropagation(); }
  function on(type, attr, test) { window.addEventListener(type, function (e) { if ((!test || test(e)) && !inside(e, attr)) block(e); }, true); }
  on('copy', COPY); on('cut', COPY); on('dragstart', COPY);
  on('paste', PASTE); on('drop', PASTE);
  on('beforeinput', PASTE, function (e) { return /^insertFrom(Paste|Drop|Yank)/.test(e.inputType || ''); });
  window.addEventListener('contextmenu', function (e) { if (!inside(e, COPY) && !inside(e, PASTE)) block(e); }, true);
  window.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase(), c = e.code || '', mod = (e.ctrlKey || e.metaKey) && !e.altKey;
    var copy = mod && (k === 'c' || k === 'x' || c === 'KeyC' || c === 'KeyX') || e.ctrlKey && c === 'Insert' || e.shiftKey && c === 'Delete' && !e.ctrlKey;
    var paste = mod && (k === 'v' || c === 'KeyV') || e.shiftKey && c === 'Insert';
    if (copy && !inside(e, COPY) || paste && !inside(e, PASTE)) block(e);
  }, true);
  var s = document.createElement('style');
  s.textContent = '*{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}img{-webkit-user-drag:none}' +
    'input,textarea,[contenteditable],[contenteditable] *,[' + COPY + '],[' + COPY + '] *{-webkit-user-select:text!important;user-select:text!important}';
  (document.head || document.documentElement).appendChild(s);
})();
/* 🎨 畫面風格（2026-12-17）：放在這支是因為它是唯一「每一頁 <head> 都同步載入」的腳本 → 第一次畫面前就套上，不會先閃舊顏色。
   存 ke_settings.theme（不新增 key、不同步）；<html data-kt="…">（不用 data-theme：math/balance.html 自己用那個）；樣式在 style.css 檔尾。
   沒設、不認得、還沒開放＝clay。字型只載選到的那一套（別套的字不會下載；離線就是系統字）。
   KidsTheme.set(id)：讀磁碟上的 ke_settings、只改 theme、其他欄位原樣寫回（app.js saveSettings 也以磁碟上的 theme 為準，不會蓋掉），當場換。 */
(function () {
  var KEY = 'ke_settings', de = document.documentElement;
  var IDS = ['clay', 'paper', 'bold', 'night', 'clean', 'pixel'], READY = IDS.slice();   // 12-17 第 2 期：D 星空、F 像素調好後全開；之後要再藏一套就把它從這裡拿掉（picker 自動變灰「即將推出」）
  var BG = { clay: '#F3EEFF', paper: '#F4EEE2', bold: '#FFF6E6', night: '#10162F', clean: '#F6F7F9', pixel: '#27305C' };
  // 字重只要用得到的（12-17 第 2 期）：600→700、800／900→最接近的粗體，瀏覽器自己挑；文楷只當標題（h1～h3 都是粗體）
  var FONT = { clay: 'Huninn&family=Nunito:wght@400;700;800', paper: 'LXGW+WenKai+TC:wght@700&family=Noto+Sans+TC:wght@400;700',
    bold: 'Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Noto+Sans+TC:wght@400;700;900', night: 'LXGW+WenKai+TC:wght@700&family=Noto+Sans+TC:wght@400;700',
    clean: 'Inter:wght@400;600;700&family=Noto+Sans+TC:wght@400;700', pixel: 'Noto+Sans+TC:wght@400;700&family=Jersey+10' };
  function read() { try { var v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  function pick(v) { return READY.indexOf(v) >= 0 ? v : 'clay'; }
  function font(id) {
    var l = document.getElementById('kt-font'), href = 'https://fonts.googleapis.com/css2?family=' + FONT[id] + '&display=swap';
    if (!l) { l = document.createElement('link'); l.id = 'kt-font'; l.rel = 'stylesheet'; (document.head || de).appendChild(l); }
    if (l.getAttribute('href') !== href) l.setAttribute('href', href);
  }
  // 網址列顏色：只改用站上預設底色（#fff8ec）的頁；漫畫、考卷這些自己有顏色的不動
  function meta() { var m = document.querySelector('meta[name="theme-color"]'); if (!m) return; if (!m.hasAttribute('data-kt-base')) m.setAttribute('data-kt-base', m.getAttribute('content') || ''); if (/^#fff8ec$/i.test(m.getAttribute('data-kt-base'))) m.setAttribute('content', BG[de.getAttribute('data-kt')] || '#fff8ec'); }
  /* 🖼️ 介面小圖示（12-17 第 2 期）：只用在介面外框（首頁角落、大按鈕、直達列、家長區圖示、科目頁標題、頂列徽章），題目、故事、課文裡的 emoji 不換。
     KidsTheme.icon('home') → <span class="ki" data-i="home" aria-hidden="true">🏠</span>：emoji 留在 DOM（測試、離線都看得到）；
     換圖的 CSS 只為目前主題產生（別套的圖不會下載）：clay＝Fluent Emoji 3D（PNG）、paper／night＝Phosphor duotone、bold＝Phosphor bold、clean＝Phosphor regular、pixel＝Pixelarticons（SVG 當遮罩，跟字同色）。全部 MIT。
     先載一張試：載得到才在 <html> 加 data-ki 把 emoji 換成圖（離線／被擋＝照舊 emoji）；這個分頁載過就記在 sessionStorage，換頁不閃。
     shortcut: 只試第一張，其他某一張剛好載不到會是空白；真的遇到再改成每張各自試 */
  /*KI-BEGIN*/
  var ICONS = {   // 名稱: [emoji, Fluent 資料夾, Phosphor, Pixelarticons]
    home: ['🏠', 'House', 'house', 'home'], game: ['🎮', 'Video game', 'game-controller', 'gamepad'], palette: ['🎨', 'Artist palette', 'palette', 'paint-bucket'],
    parent: ['👪', 'Busts in silhouette', 'users-three', 'users'], lock: ['🔒', 'Locked', 'lock', 'lock'], mistakes: ['📕', 'Closed book', 'book', 'book'],
    books: ['📚', 'Books', 'books', 'bookmarks'], camera: ['📸', 'Camera with flash', 'camera', 'camera'], memo: ['📝', 'Memo', 'note-pencil', 'edit'],
    numbers: ['🔢', 'Input numbers', 'math-operations', 'calculator'], abc: ['🔤', 'Input latin letters', 'text-aa', 'art-text'], asia: ['🌏', 'Globe showing asia-australia', 'globe-hemisphere-east', 'map'],
    science: ['🔬', 'Microscope', 'flask', 'lightbulb'], puzzle: ['🧩', 'Puzzle piece', 'puzzle-piece', 'dice'], world: ['🌍', 'Globe showing europe-africa', 'globe-hemisphere-west', 'map'],
    openbook: ['📖', 'Open book', 'book-open', 'book-open'], chart: ['📊', 'Bar chart', 'chart-bar', 'chart-bar'], target: ['🎯', 'Bullseye', 'target', 'bullseye'],
    wrench: ['🔧', 'Wrench', 'wrench', 'sliders'], gear: ['⚙️', 'Gear', 'gear', 'devices'], speaker: ['🔊', 'Speaker high volume', 'speaker-high', 'volume-3'],
    coin: ['🪙', 'Coin', 'coins', 'coin'], star: ['⭐', 'Star', 'star', 'trophy'], robot: ['🤖', 'Robot', 'robot', 'android'],
    money: ['💰', 'Money bag', 'piggy-bank', 'money'], island: ['🏝️', 'Desert island', 'island', 'map']
  };
  var CDN = 'https://cdn.jsdelivr.net/';
  function fluent(f) { return CDN + 'gh/microsoft/fluentui-emoji@1ffb34c752ecf5d402f04cfb4b392c77f57c54bc/assets/' + encodeURIComponent(f) + '/3D/' + f.toLowerCase().replace(/ /g, '_') + '_3d.png'; }
  function phos(n, w) { return CDN + 'npm/@phosphor-icons/core@2.1.1/assets/' + w + '/' + n + (w === 'regular' ? '' : '-' + w) + '.svg'; }
  function pix(n) { return CDN + 'npm/pixelarticons@1.8.1/svg/' + n + '.svg'; }
  var KIND = { clay: 'fluent', paper: 'duotone', night: 'duotone', bold: 'bold', clean: 'regular', pixel: 'pixel' };
  function iconUrl(id, k) { var i = ICONS[k], w = KIND[id]; return w === 'fluent' ? fluent(i[1]) : w === 'pixel' ? pix(i[3]) : phos(i[2], w); }
  /*KI-END*/
  function icons(id) {
    var st = document.getElementById('kt-icons'), img = KIND[id] === 'fluent', ss = 'kt_ki';
    if (!st) { st = document.createElement('style'); st.id = 'kt-icons'; (document.head || de).appendChild(st); }
    var p = img ? 'background' : '-webkit-mask', css = 'html[data-ki] .ki{display:inline-block;position:relative;width:1.2em;height:1.2em;vertical-align:-.22em;overflow:hidden;text-indent:3em;white-space:nowrap;line-height:1}'
      + 'html[data-ki] .ki::before{content:"";position:absolute;inset:0;' + (img ? '' : 'background:var(--ki-c,currentColor);mask-repeat:no-repeat;mask-position:center;mask-size:contain;')
      + p + '-repeat:no-repeat;' + p + '-position:center;' + p + '-size:contain}';
    for (var k in ICONS) { var u = 'url("' + iconUrl(id, k) + '")'; css += 'html[data-ki] .ki[data-i=' + k + ']::before{' + (img ? 'background-image:' + u : '-webkit-mask-image:' + u + ';mask-image:' + u) + '}'; }
    st.textContent = css;
    var ok = function (v) { if (v) de.setAttribute('data-ki', id); else de.removeAttribute('data-ki'); try { if (v) sessionStorage.setItem(ss, id); else sessionStorage.removeItem(ss); } catch (e) { } };
    try { if (sessionStorage.getItem(ss) === id) de.setAttribute('data-ki', id); else de.removeAttribute('data-ki'); } catch (e) { }
    var t = new Image(); t.onload = function () { if (de.getAttribute('data-kt') === id) ok(true); }; t.onerror = function () { if (de.getAttribute('data-kt') === id) ok(false); }; t.src = iconUrl(id, 'home');
  }
  function icon(k, emoji) { var i = ICONS[k]; return '<span class="ki" data-i="' + k + '" aria-hidden="true">' + (emoji || (i ? i[0] : '')) + '</span>'; }
  function apply(id) { de.setAttribute('data-kt', id); font(id); meta(); icons(id); }
  apply(pick(read().theme));
  document.addEventListener('DOMContentLoaded', meta);
  window.addEventListener('storage', function (e) { if (!e.key || e.key === KEY) apply(pick(read().theme)); });   // 別的分頁換了
  window.KidsTheme = {
    ids: IDS.slice(), ready: READY.slice(),
    get: function () { return de.getAttribute('data-kt'); },
    set: function (id) {
      if (READY.indexOf(id) < 0) return false;
      var s = read(); s.theme = id;
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* 私密模式／空間不足：這次照樣換，下次回預設 */ }
      apply(id); return true;
    },
    icon: icon, iconUrl: iconUrl, icons: Object.keys(ICONS),
    _apply: apply   // 截圖工具強制看還沒開放的主題用
  };
})();
