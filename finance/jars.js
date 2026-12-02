/* finance/jars.js — 🫙 三個罐子（真的學習幣，2026-12-02 樣品）。規格：kids-member/docs/FINANCE_SPEC.md §3-1、§4。
   🪙 花用罐＝錢包（遊戲、頁角徽章讀的就是它）、⛄ 存錢罐＝雪球銀行（最多 500）、💝 分享罐＝分享到全站公益進度條（不能拿回、不能再花）。
   幣搬不搬得動、全站總數多少，全部後端（GAS jarMove／getCoins／sharePool）決定；這支只送「要從哪搬多少到哪」、畫畫面。
   週息：樣品只顯示預估（下面 weekly／project 跟後端同一條規則），真的發息是第一批。上半部純函式（test/finance.test.js 共用）。 */
(function (root) {
  'use strict';
  // 每週利息：存錢罐裡的錢最多算 max，每 100 幣多 rate 幣（整數，無條件捨去）
  const weekly = (save, max, rate) => Math.floor(Math.min(Math.max(0, save), max) * rate / 100);
  // 一直放著 n 週後（利息進存錢罐、利滾利；超過 max 的部分不算利息）
  function project(save, max, rate, n) { let s = save; for (let i = 0; i < n; i++) s += weekly(s, max, rate); return s; }
  const pct = (done, goal) => goal > 0 ? Math.max(0, Math.min(100, Math.floor(done / goal * 100))) : 0;
  const core = { weekly, project, pct };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const $ = id => document.getElementById(id), A = () => root.KidsAuth;
  const NAME = { spend: '🪙 花用罐', save: '⛄ 存錢罐', share: '💝 分享罐' };
  const MSG = { not_enough: '這個罐子裡的幣不夠喔。', jar_full: '存錢罐最多只能放 500 幣。', share_final: '分享出去的幣，就不能再拿回來了。', jar_off: '罐子現在暫停使用，只能把幣搬回花用罐。', network: '連不上網路，等一下再按一次（不會重複搬）。', rate_limited: '按太快了，休息一下再試。' };
  let jars = null, amt = 10, pendingId = null, pendingKey = '', busy = false, sure = false;
  const fmt = n => Number(n || 0).toLocaleString('zh-TW');
  const logged = () => { try { return !!(A() && A().configured() && A().isLoggedIn()); } catch (e) { return false; } };
  const newId = () => 'jar-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

  function drawPool(p) {
    if (!p) return;
    const w = pct(p.done, p.goal), full = p.done >= p.goal;
    $('pool').innerHTML = '<h2>🌱 ' + esc(p.title) + '</h2>' +
      '<div class="jp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + p.goal + '" aria-valuenow="' + Math.min(p.done, p.goal) + '"><div style="width:' + Math.max(w, p.done > 0 ? 1 : 0) + '%"></div></div>' +
      '<p class="jp-num"><b>' + fmt(Math.min(p.done, p.goal)) + '</b> / ' + fmt(p.goal) + ' 幣（' + w + '%）</p>' +
      (full ? '<p class="jp-party">🎉🎊 大家一起完成目標了！謝謝每一個願意分享的你。</p>' : '<p class="muted">每個小朋友的分享罐，都會一起加進這條進度條。這裡只看得到全站的總數，看不到誰分享了多少。</p>') +
      '<p class="muted">學習幣不是錢；這是大家一起完成的目標。</p>';
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function drawJars() {
    if (!jars) return;
    const wk = weekly(jars.save, jars.save_max, jars.rate), yr = project(jars.save, jars.save_max, jars.rate, 52);
    $('jars').innerHTML = [
      ['spend', '可以在遊戲裡花的幣', ''],
      ['save', '最多 ' + jars.save_max + ' 幣', jars.save > 0 ? '下週一大約多 <b>' + wk + '</b> 幣；一直放著，52 週後大約 <b>' + fmt(yr) + '</b> 幣<br><small>（每 100 幣每週多 ' + jars.rate + ' 幣，最多算 ' + jars.save_max + ' 幣；利息第一批才開始發，現在先看預估）</small>' : '放進來的幣，每 100 幣每週多 ' + jars.rate + ' 幣（利息第一批才開始發）'],
      ['share', '我分享過的幣', '分享出去就不能拿回來，會加進下面的全站進度條']
    ].map(([k, sub, note]) => '<div class="jr jr-' + k + '"><div class="jr-h">' + NAME[k] + '</div><div class="jr-n">' + fmt(jars[k]) + '</div><small>' + sub + '</small>' + (note ? '<p class="jr-note">' + note + '</p>' : '') + '</div>').join('');
    drawMove();
  }
  function drawMove() {
    const from = $('mv-from').value, to = $('mv-to').value;
    $('mv-amt').textContent = amt;
    const bad = from === to, toShare = to === 'share';
    $('mv-go').disabled = busy || bad || !jars || !jars.on && to !== 'spend';
    $('mv-go').textContent = busy ? '搬家中…' : toShare ? '💝 分享出去' : '搬過去 ➜';
    $('mv-sure').hidden = !(toShare && sure);
    if (bad) $('mv-msg').textContent = '「從」和「到」要選不一樣的罐子。';
  }
  function setMsg(t, good) { const m = $('mv-msg'); m.textContent = t; m.className = 'msg' + (good ? ' ok' : ''); }

  function load() {
    try { A().api('sharePool', {}).then(r => drawPool(r.pool), () => { }); } catch (e) { }
    if (!logged()) { $('login').hidden = false; $('mine').hidden = true; return; }
    $('login').hidden = true; $('mine').hidden = false;
    A().api('getCoins', { token: A().token(), limit: 1 }).then(r => { jars = r.jars; drawJars(); drawPool(r.jars && r.jars.pool); }, e => setMsg('讀不到你的罐子：' + (MSG[e && e.code] || '等一下再試。')));
  }
  function go() {
    const from = $('mv-from').value, to = $('mv-to').value, key = from + '>' + to + ':' + amt;
    if (busy || from === to) return;
    if (to === 'share' && !sure) { sure = true; drawMove(); return; }
    if (pendingKey !== key) { pendingId = newId(); pendingKey = key; }   // 同一筆重試用同一個 event_id：後端回 duplicate、不會搬兩次
    busy = true; sure = false; setMsg(''); drawMove();
    A().api('jarMove', { token: A().token(), from, to, amount: amt, event_id: pendingId }).then(r => {
      busy = false; pendingId = null; pendingKey = ''; jars = r.jars; drawJars(); drawPool(r.jars.pool);
      setMsg(r.reason === 'duplicate' ? '剛剛那一筆已經搬好了。' : to === 'share' ? '謝謝你的分享！全站進度條往前一點了 💝' : '搬好了：' + NAME[from] + ' ➜ ' + NAME[to] + ' ' + amt + ' 幣', true);
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => {
      busy = false; const c = e && e.code;
      if (c !== 'network' && c !== 'server_error') { pendingId = null; pendingKey = ''; }
      if (e && e.body && e.body.jars) { jars = e.body.jars; drawJars(); }
      setMsg(MSG[c] || '沒有搬成功，等一下再試。'); drawMove();
    });
  }
  function init() {
    $('mv-minus').onclick = () => { amt = Math.max(10, amt - 10); sure = false; drawMove(); };
    $('mv-plus').onclick = () => { amt = Math.min(500, amt + 10); sure = false; drawMove(); };
    $('mv-from').onchange = $('mv-to').onchange = () => { sure = false; setMsg(''); drawMove(); };
    $('mv-go').onclick = go;
    $('mv-no').onclick = () => { sure = false; drawMove(); };
    $('mv-yes').onclick = go;
    load();
    try { window.addEventListener('kids-auth-change', load); } catch (e) { }
  }
  root.FinJars = Object.assign({ init, load }, core);
})(typeof window !== 'undefined' ? window : globalThis);
