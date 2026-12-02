/* finance/jars.js — 🫙 三個罐子（真的學習幣）。規格：kids-member/docs/FINANCE_SPEC.md §3-1、§4。
   🪙 花用罐＝錢包（遊戲、頁角徽章讀的就是它）、⛄ 存錢罐＝雪球銀行（最多 save_max）、💝 分享罐＝分享到全站公益進度條（不能拿回、不能再花）。
   幣搬不搬得動、利息多少、全站總數多少，全部後端（GAS jarMove／getCoins／sharePool／setJars）決定；這支只送「要從哪搬多少到哪」、畫畫面。
   週息：後端 kids-2026-12-02-d 起每週一結算上週（jars.bank＝這個帳號會生息）；下面 weekly／project 是畫面上的預估，跟後端同一條規則。
   家長開關：先過家長密碼（parent-pin.js，ks_parent_pin）才送 setJars。上半部純函式（test/finance.test.js 共用）。 */
(function (root) {
  'use strict';
  // 每週利息：存錢罐裡的錢最多算 max，每 100 幣多 rate 幣（整數，無條件捨去）
  const weekly = (save, max, rate) => Math.floor(Math.min(Math.max(0, save), max) * rate / 100);
  // 一直放著 n 週後（利息進存錢罐、利滾利；超過 max 的部分不算利息）
  function project(save, max, rate, n) { let s = save; for (let i = 0; i < n; i++) s += weekly(s, max, rate); return s; }
  const pct = (done, goal) => goal > 0 ? Math.max(0, Math.min(100, Math.floor(done / goal * 100))) : 0;
  // 按鈕要做什麼：分享一定要先開確認框，只有「確定分享」能送出；送出中什麼都不做（連點兩下也不會跳過確認）
  function act(btn, to, busy) {
    if (busy) return 'none';
    if (btn === 'go') return to === 'share' ? 'confirm' : 'send';
    return btn === 'yes' && to === 'share' ? 'send' : 'none';
  }
  // 這次最多能搬幾幣：一次最多 500、來源罐的餘額、存錢罐剩下的空間，三者取最小
  function maxMove(j, from, to) {
    if (!j || from === to) return 0;
    const have = from === 'spend' ? j.spend : j[from] || 0, room = to === 'save' ? j.save_max - j.save : Infinity;
    return Math.max(0, Math.min(500, have, room));
  }
  const core = { weekly, project, pct, act, maxMove };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const $ = id => document.getElementById(id), A = () => root.KidsAuth, PIN = () => root.KSParentPin;
  const TIMEOUT = 15000;
  const NAME = { spend: '🪙 花用罐', save: '⛄ 存錢罐', share: '💝 分享罐' };
  const MSG = c => ({
    not_enough: '這個罐子裡的幣不夠喔。', jar_full: '存錢罐最多只能放 ' + (jars ? jars.save_max : 500) + ' 幣。',
    share_final: '分享出去的幣，就不能再拿回來了。', jar_off: '罐子現在暫停使用，只能把幣搬回花用罐。',
    bank_off: '雪球銀行現在關著，不能存進存錢罐（可以把幣領回花用罐）。', network: '連不上網路，等一下再按一次（不會重複搬）。',
    server_error: '伺服器忙線中，等一下再按一次（不會重複搬）。', rate_limited: '按太快了，休息一下再試。',
    expired: '登入過期了，請重新登入。', revoked: '登入過期了，請重新登入。', bad_request: '這一筆格式不對，重新整理頁面再試一次。'
  }[c]);
  let jars = null, amt = 10, pendingId = null, pendingKey = '', busy = false, sure = false, loadFail = false;
  const fmt = n => Number(n || 0).toLocaleString('zh-TW');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const logged = () => { try { return !!(A() && A().configured() && A().isLoggedIn()); } catch (e) { return false; } };
  const newId = () => 'jar-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  // API 加逾時：15 秒沒回當成網路錯誤（重送時沿用同一個 event_id，後端會回 duplicate、不會搬兩次）
  const api = (action, body) => Promise.race([A().api(action, body), new Promise((_, no) => setTimeout(() => no({ code: 'network' }), TIMEOUT))]);

  function drawPool(p) {
    if (!p) return;
    const w = pct(p.done, p.goal), full = p.done >= p.goal;
    $('pool').innerHTML = '<h2>🌱 ' + esc(p.title) + '</h2>' +
      '<div class="jp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + p.goal + '" aria-valuenow="' + Math.min(p.done, p.goal) + '"><div style="width:' + Math.max(w, p.done > 0 ? 1 : 0) + '%"></div></div>' +
      '<p class="jp-num"><b>' + fmt(Math.min(p.done, p.goal)) + '</b> / ' + fmt(p.goal) + ' 幣（' + w + '%）</p>' +
      (full ? '<p class="jp-party">🎉🎊 大家一起完成目標了！謝謝每一個願意分享的你。</p>' : '<p class="muted">每個小朋友的分享罐，都會一起加進這條進度條。這裡只看得到全站的總數，看不到誰分享了多少。</p>') +
      '<p class="muted">學習幣不是錢；這是大家一起完成的目標。</p>';
    $('pool').dataset.ok = '1';
  }
  function poolFail() { if (!$('pool').dataset.ok) $('pool').innerHTML = '<h2>🌱 全站一起完成目標</h2><p class="muted">連不上網路，等一下再看看。</p>'; }

  function drawJars() {
    if (!jars) { $('jars').innerHTML = ''; drawMove(); drawParent(); return; }
    const wk = weekly(jars.save, jars.save_max, jars.rate), yr = project(jars.save, jars.save_max, jars.rate, 52);
    const rule = '每 100 幣每週多 ' + jars.rate + ' 幣，最多算 ' + jars.save_max + ' 幣；每週一結算上一週「一整週都在罐子裡」的幣';
    const saveNote = !jars.bank ? '雪球銀行現在關著，不會長利息。'
      : jars.save > 0 ? '下週一大約多 <b>' + wk + '</b> 幣；一直放著，52 週後大約 <b>' + fmt(yr) + '</b> 幣<br><small>（' + rule + '）</small>'
      : '放進來的幣會長利息：' + rule + '。';
    $('jars').innerHTML = [
      ['spend', '可以在遊戲裡花的幣', ''],
      ['save', '最多 ' + jars.save_max + ' 幣', saveNote],
      ['share', '我分享過的幣', '分享出去就不能拿回來，會加進下面的全站進度條']
    ].map(([k, sub, note]) => '<div class="jr jr-' + k + '"><div class="jr-h">' + NAME[k] + '</div><div class="jr-n">' + fmt(jars[k]) + '</div><small>' + sub + '</small>' + (note ? '<p class="jr-note">' + note + '</p>' : '') + '</div>').join('');
    drawMove(); drawParent();
  }
  function drawMove() {
    const from = $('mv-from').value, to = $('mv-to').value, max = maxMove(jars, from, to);
    if (amt > max) amt = max;
    if (amt < 1 && max >= 1) amt = Math.min(10, max);
    $('mv-amt').textContent = amt;
    const bad = from === to, toShare = to === 'share';
    $('mv-go').disabled = busy || bad || !jars || amt < 1 || !jars.on && to !== 'spend';
    $('mv-yes').disabled = busy;
    $('mv-plus').disabled = busy || amt >= max; $('mv-minus').disabled = busy || amt <= Math.min(10, max);
    $('mv-go').textContent = busy ? '搬家中…' : toShare ? '💝 分享出去' : '搬過去 ➜';
    $('mv-sure').hidden = !(toShare && sure);
    $('mv-reload').hidden = !loadFail;
    if (bad) $('mv-msg').textContent = '「從」和「到」要選不一樣的罐子。';
  }
  function setMsg(t, good) { const m = $('mv-msg'); m.textContent = t; m.className = 'msg' + (good ? ' ok' : ''); }

  function load() {
    try { api('sharePool', {}).then(r => drawPool(r.pool), poolFail); } catch (e) { poolFail(); }
    if (!logged()) { $('login').hidden = false; $('mine').hidden = true; return; }
    $('login').hidden = true; $('mine').hidden = false;
    api('getCoins', { token: A().token(), limit: 1 }).then(r => { loadFail = false; jars = r.jars; setMsg(''); drawJars(); drawPool(r.jars && r.jars.pool); }, e => {
      loadFail = true; jars = null; drawJars();   // 讀不到就鎖住搬家，只留「重新讀取」
      setMsg('讀不到你的罐子：' + (MSG(e && e.code) || '等一下再試。'));
    });
  }
  function send() {
    const from = $('mv-from').value, to = $('mv-to').value, key = from + '>' + to + ':' + amt;
    if (pendingKey !== key) { pendingId = newId(); pendingKey = key; }   // 同一筆重試用同一個 event_id：後端回 duplicate、不會搬兩次
    busy = true; sure = false; setMsg(''); drawMove();
    api('jarMove', { token: A().token(), from, to, amount: amt, event_id: pendingId }).then(r => {
      busy = false; pendingId = null; pendingKey = ''; jars = r.jars; drawJars(); drawPool(r.jars.pool);
      setMsg(r.reason === 'duplicate' ? '剛剛那一筆已經搬好了。' : to === 'share' ? '謝謝你的分享！全站進度條往前一點了 💝' : '搬好了：' + NAME[from] + ' ➜ ' + NAME[to] + ' ' + amt + ' 幣', true);
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => {
      busy = false; const c = e && e.code;
      if (c !== 'network' && c !== 'server_error') { pendingId = null; pendingKey = ''; }
      if (e && e.body && e.body.jars) { jars = e.body.jars; drawJars(); }
      setMsg(MSG(c) || '沒有搬成功，等一下再試。'); drawMove();
    });
  }
  function click(btn) {
    const from = $('mv-from').value, to = $('mv-to').value;
    if (from === to) return;
    const a = act(btn, to, busy);
    if (a === 'confirm') { sure = true; drawMove(); }
    else if (a === 'send') send();
  }

  // ---------- 家長開關（要先輸入家長密碼）----------
  function drawParent() {
    const box = $('parent'); if (!box) return;
    box.hidden = !jars;
    if (!jars) return;
    const pinSet = (() => { try { return PIN().isSet(); } catch (e) { return false; } })();
    $('pa-bank').checked = !jars.off; $('pa-jars').checked = jars.off !== 'all';
    $('pa-bank').disabled = jars.off === 'all';
    $('pa-nopin').hidden = pinSet; $('pa-form').hidden = !pinSet;
  }
  function saveParent() {
    const m = $('pa-msg'), pin = $('pa-pin').value.trim();
    if (!PIN().verify(pin)) { m.className = 'msg'; m.textContent = '家長密碼不對。'; return; }
    const jarsOn = $('pa-jars').checked, bankOn = jarsOn && $('pa-bank').checked;
    if ((!bankOn && jars.save > 0) && !confirm('關掉後，存錢罐的 ' + jars.save + ' 幣會全部退回花用罐，也不會再長利息。確定嗎？')) return;
    $('pa-save').disabled = true; m.textContent = '儲存中…';
    api('setJars', { token: A().token(), bank: bankOn, jars: jarsOn }).then(r => {
      $('pa-save').disabled = false; $('pa-pin').value = ''; jars = r.jars; drawJars(); m.className = 'msg ok'; m.textContent = '已儲存。';
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => { $('pa-save').disabled = false; m.className = 'msg'; m.textContent = MSG(e && e.code) || '沒有存成功，等一下再試。'; });
  }

  function init() {
    $('mv-minus').onclick = () => { amt = Math.max(Math.min(10, maxMove(jars, $('mv-from').value, $('mv-to').value)), amt - 10); sure = false; drawMove(); };
    $('mv-plus').onclick = () => { amt = Math.min(maxMove(jars, $('mv-from').value, $('mv-to').value), amt + 10); sure = false; drawMove(); };
    $('mv-from').onchange = $('mv-to').onchange = () => { sure = false; setMsg(''); drawMove(); };
    $('mv-go').onclick = () => click('go');
    $('mv-yes').onclick = () => click('yes');
    $('mv-no').onclick = () => { sure = false; drawMove(); };
    $('mv-reload').onclick = load;
    if ($('pa-save')) { $('pa-save').onclick = saveParent; $('pa-jars').onchange = () => { $('pa-bank').disabled = !$('pa-jars').checked; }; }
    load();
    try { window.addEventListener('kids-auth-change', load); } catch (e) { }
  }
  root.FinJars = Object.assign({ init, load }, core);
})(typeof window !== 'undefined' ? window : globalThis);
