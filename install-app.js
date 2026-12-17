// install-app.js — 首頁「📲 安裝到主畫面」按鈕（2026-12-04d）。app.js 的 pHome() 呼叫 KidsInstall.mount(角落)；沒有 service worker（pwa.test.js 擋著）
// 判斷：已安裝／用 App 打開 → 不出現；iPhone／iPad → Safari 教學卡（不是 Safari 先叫他換 Safari）；其他 → 有 beforeinstallprompt 就跳安裝視窗，沒有就給 ⋮ 教學卡
// 不記「不再提醒」、不寫任何同步欄位；教學卡是頁面裡的區塊，圖示用 inline SVG
(function (W) {
  'use strict';
  let deferred = null, installed = false;
  const nav = () => W.navigator || {};
  const standalone = () => { try { if (W.matchMedia && W.matchMedia('(display-mode: standalone)').matches) return true; } catch (e) { } return nav().standalone === true; };
  const apple = () => { const n = nav(); return /iPad|iPhone|iPod/.test(n.userAgent || '') || (n.platform === 'MacIntel' && n.maxTouchPoints > 1); };
  // iOS 上只有 Safari 能「加入主畫面」：Chrome（CriOS）、Firefox（FxiOS）、Edge、LINE、FB、IG、Google App… UA 也帶 Safari，要先排除
  const safari = () => { const ua = nav().userAgent || ''; return /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|YaBrowser|DuckDuckGo|GSA\/|Line\/|FBAN|FBAV|Instagram|MicroMessenger|KAKAOTALK/i.test(ua); };
  // 'none'＝不顯示；'ios'＝Safari 教學；'ios-other'＝請用 Safari；'prompt'＝瀏覽器安裝視窗；'menu'＝⋮ 教學
  function mode() {
    if (installed || standalone()) return 'none';
    if (apple()) return safari() ? 'ios' : 'ios-other';
    return deferred ? 'prompt' : 'menu';
  }

  const SVG = (p, label) => `<svg class="ia-svg" viewBox="0 0 24 24" width="30" height="30" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC_SHARE = SVG('<path d="M8 9H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2"/><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/>', '分享鈕');
  const IC_ADD = SVG('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>', '加入主畫面');
  const IC_DOTS = SVG('<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>', '選單');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const pageUrl = () => String((W.location && W.location.href) || '').split('#')[0];
  const IOS_STEPS = `<ol class="ia-steps"><li>${IC_SHARE}<span>點 Safari 下方或上方的<b>分享鈕</b>（方框加向上箭頭）</span></li><li>${IC_ADD}<span>往下滑，點<b>「加入主畫面」</b></span></li><li><span class="ia-chip">新增</span><span>按右上角的<b>「新增」</b></span></li></ol>`;
  const DONE = '<p class="ia-note">完成後，主畫面會多一個黃色的「學」，點它就能直接打開學習站。</p>';
  function cardHtml(m) {
    let h;
    if (m === 'ios') h = `<h3>📲 把學習站放到主畫面</h3>${IOS_STEPS}${DONE}`;
    else if (m === 'ios-other') h = `<h3>📲 請用 Safari 打開這個網址</h3><p class="ia-lead">這個 App 裡不能加到主畫面。先複製網址，再打開 <b>Safari</b> 貼上。</p><div class="ia-url"><input id="ia-url" readonly value="${esc(pageUrl())}" aria-label="學習站網址"><button type="button" class="btn primary" data-ia="copy">📋 複製網址</button></div><p class="ia-msg" id="ia-msg" aria-live="polite"></p><p class="ia-lead">在 Safari 裡：</p>${IOS_STEPS}`;
    else h = `<h3>📲 安裝到主畫面</h3><ol class="ia-steps"><li>${IC_DOTS}<span>點右上角 <b>⋮</b> →<b>「安裝應用程式」</b>或<b>「加到主畫面」</b></span></li><li><span class="ia-chip">安裝</span><span>再按<b>「安裝」</b>或<b>「新增」</b></span></li></ol><p class="ia-note">Mac 的 Safari：上方選單「檔案」→「加入 Dock」。</p>`;
    return `<section class="card ia-card" id="ia-card" data-mode="${m}" aria-label="怎麼安裝到主畫面">${h}<button type="button" class="btn" data-ia="close">知道了</button></section>`;
  }

  const CSS = '#hc-install{font-weight:700}@media (max-width:480px){#hc-install .ia-more{display:none}}'
    + '.ia-card{flex:1 1 100%;order:9;margin:4px 0 0;font-size:1.1rem;line-height:1.6;border-color:var(--pri,#ff8a3d)}'
    + '.ia-card h3{margin:0 0 10px;font-size:1.3rem}.ia-card p{margin:8px 0}.ia-note{color:var(--muted,#666);font-size:1rem}'
    + '.ia-steps{margin:0;padding:0;list-style:none;counter-reset:ia}'
    + '.ia-steps li{counter-increment:ia;display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px dashed var(--line,#e5d9c6)}.ia-steps li:first-child{border-top:0}'
    + '.ia-steps li::before{content:counter(ia);flex:0 0 32px;height:32px;border-radius:50%;background:var(--pri,#ff8a3d);color:var(--pri-ink,#fff);font-weight:800;display:flex;align-items:center;justify-content:center}'
    + '.ia-svg{flex:0 0 auto;color:var(--link,#1a73e8)}.ia-chip{flex:0 0 auto;padding:2px 10px;border-radius:8px;background:var(--link-bg,#e8f0fe);color:var(--link,#1a73e8);font-weight:700}'
    + '.ia-url{display:flex;flex-wrap:wrap;gap:8px}.ia-url input{flex:1 1 200px;min-width:0;min-height:48px;padding:6px 10px;border:2px solid var(--line,#ddd);border-radius:12px;font:inherit;font-size:1rem}'
    + '.ia-msg:empty{display:none}.ia-msg{color:var(--ok-ink,#16784a);font-weight:700}.ia-card [data-ia="close"]{margin-top:10px}';
  let host = null;
  function css() { const d = W.document; if (d.getElementById('ia-css')) return; const s = d.createElement('style'); s.id = 'ia-css'; s.textContent = CSS; d.head.appendChild(s); }
  function hide() { if (!host) return; ['hc-install', 'ia-card'].forEach(id => { const e = host.querySelector('#' + id); if (e) e.remove(); }); }
  // 首頁角落放按鈕（家長區前面）；角落每次 pHome 都重畫，所以每次都重放
  function mount(el) {
    host = el || host; if (!host || !W.document) return;
    hide(); if (mode() === 'none') return;
    css();
    const b = W.document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.id = 'hc-install'; b.innerHTML = '<span>📲 安裝<span class="ia-more">到主畫面</span></span>';   // 手機窄螢幕只寫「📲 安裝」：跟遊樂園、家長區排得下一行（CSS .ia-more）
    b.onclick = press;
    host.insertBefore(b, host.querySelector('#hs-parent'));
  }
  function card(m) {
    const old = host.querySelector('#ia-card'); if (old) { old.remove(); return; }   // 再按一次＝收起來
    host.insertAdjacentHTML('beforeend', cardHtml(m));
    const c = host.querySelector('#ia-card');
    c.querySelector('[data-ia="close"]').onclick = () => c.remove();
    const cp = c.querySelector('[data-ia="copy"]'); if (cp) cp.onclick = copy;
    if (c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function copy() {
    const inp = host.querySelector('#ia-url'), msg = host.querySelector('#ia-msg'), say = t => { if (msg) msg.textContent = t; };
    const manual = () => { if (inp) { inp.focus(); inp.select(); } say('請長按上面的網址，選「拷貝」。'); };
    try { nav().clipboard.writeText(pageUrl()).then(() => say('✅ 複製好了！打開 Safari，在網址列貼上。'), manual); } catch (e) { manual(); }
  }
  // 按下去：有安裝視窗就跳（只能用一次），不然顯示教學卡；回傳這次做了什麼（測試用）
  function press() {
    const m = mode();
    if (m === 'none') return m;
    if (m === 'prompt') {
      const p = deferred; deferred = null;
      try { p.prompt(); } catch (e) { if (host) card('menu'); return 'menu'; }
      return m;
    }
    if (host) card(m);
    return m;
  }

  if (W.addEventListener) {
    W.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
    W.addEventListener('appinstalled', () => { installed = true; deferred = null; hide(); });
  }
  W.KidsInstall = { mount, press, mode, cardHtml };
})(typeof window !== 'undefined' ? window : globalThis);
