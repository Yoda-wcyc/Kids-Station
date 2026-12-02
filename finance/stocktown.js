/* finance/stocktown.js — 🏙️ 股票小鎮 畫面（2026-12-02）。規則全在 sim-stock.js（純函式），這支只畫畫面＋接學習幣後端。
   學習幣：Bank（下面）是可替換的介面層。後端有 simStart／simEnd 就用真的學習幣，沒有就自動「練習模式（不扣真幣）」。
   後端動作規格見 FINANCE_SPEC §4-3（getCoins.sims.stock、simStart、simEnd）；前端只送「投入多少」「每週做了哪些買賣」，拿回多少由後端算。 */
(function (root) {
  'use strict';
  const S = root.SimStock, $ = id => document.getElementById(id), A = () => root.KidsAuth;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CO = {}; S.CO.forEach(c => { CO[c.id] = c; });
  const BADGE = { spread: ['🧺', '分散徽章', '同時有 3 家以上的公司，放了 5 週以上'], hold: ['🌳', '抱得住徽章', '同一家公司抱了 7 週以上'], calm: ['🧊', '不追消息徽章', '傳言、雜訊那幾週，沒有跟著亂買亂賣'] };
  const MSG = { not_enough: '花用罐的學習幣不夠喔。', sim_open: '你還有一局沒玩完，先把它玩完。', sim_daily: '今天已經玩 3 局了，明天再來吧！', jar_off: '爸爸媽媽關掉了「小小巴菲特用學習幣」，可以先用練習模式玩。', network: '連不上網路，等一下再按一次（不會重複扣）。', rate_limited: '按太快了，休息一下再試。', no_cash: '小鎮幣不夠買這麼多（還要付 1 小鎮幣手續費）。', no_shares: '你沒有這麼多股可以賣。', max_trades: '這週已經交易 3 次了，下週再來。' };
  const KEY = 'stocktown_cur';
  const rid = p => p + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

  // ---------- 學習幣介面層（後端換了只改這裡） ----------
  const logged = () => { try { return !!(A() && A().configured() && A().isLoggedIn()); } catch (e) { return false; } };
  const Bank = {
    // 看能不能用真的學習幣：{real, why, balance, stakeMax, open}；why ∈ login｜backend｜off｜offline
    probe() {
      try { if (!A() || !A().configured()) return Promise.resolve({ real: false, why: 'backend' }); } catch (e) { return Promise.resolve({ real: false, why: 'backend' }); }
      if (!logged()) return Promise.resolve({ real: false, why: 'login' });
      return A().api('getCoins', { token: A().token(), limit: 1 }).then(r => {
        const s = r.sims && r.sims.stock;
        if (!s) return { real: false, why: 'backend' };
        if (s.on === false) return { real: false, why: 'off' };
        return { real: true, balance: +r.balance || 0, stakeMax: Math.min(S.STAKE_MAX, +s.stake_max || S.STAKE_MAX), open: s.open || null };
      }, e => ({ real: false, why: e && e.code === 'network' ? 'offline' : 'backend' }));
    },
    // 開局扣幣：同一筆重試用同一個 event_id（後端回 duplicate＋同一個 round）
    start(stake, eventId) { return A().api('simStart', { token: A().token(), event_id: eventId, sim: 'stock', stake }); },
    // 結算：event_id 跟 round 綁死（stk-end-<round_id>），重送、重新整理都只結算一次
    end(roundId, moves) { return A().api('simEnd', { token: A().token(), event_id: 'stk-end-' + roundId, sim: 'stock', round_id: roundId, moves }); }
  };
  root.StockTownBank = Bank;

  let mode = null, cur = null, st = null, qty = {}, busy = false, startId = null, startKey = 0;
  const save = () => { try { if (cur) localStorage.setItem(KEY, JSON.stringify(cur)); else localStorage.removeItem(KEY); } catch (e) { } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const show = id => ['intro', 'game', 'end'].forEach(k => { $(k).hidden = k !== id; });
  const fmt = n => Number(n || 0).toLocaleString('zh-TW');
  function setMsg(id, t, good) { const m = $(id); m.textContent = t || ''; m.className = 'msg' + (good ? ' ok' : ''); }

  // ---------- 開局畫面 ----------
  let stake = 50;
  function drawIntro() {
    show('intro');
    const real = mode && mode.real, max = real ? Math.min(mode.stakeMax, Math.floor(mode.balance / 10) * 10) : S.STAKE_MAX;
    stake = Math.max(S.STAKE_MIN, Math.min(stake, max || S.STAKE_MIN));
    const why = { login: '還沒登入', backend: '學習幣的股票小鎮還在準備中', off: '爸爸媽媽關掉了「小小巴菲特用學習幣」', offline: '現在連不上學習站' }[mode && mode.why];
    $('mode').innerHTML = real
      ? '<span class="st-badge real">🪙 真的學習幣</span> 花用罐現在有 <b>' + fmt(mode.balance) + '</b> 幣'
      : '<span class="st-badge prac">🎈 練習模式</span> ' + (why ? esc(why) + '，' : '') + '這局不會動到你的學習幣';
    $('st-amt').textContent = stake;
    $('st-town').textContent = fmt(stake * S.RATE);
    $('st-real-warn').hidden = !real;
    const can = !real || max >= S.STAKE_MIN;
    $('st-go').disabled = busy || !can || real && !$('st-ok').checked;
    $('st-go').textContent = busy ? '開店中…' : real ? '🪙 用 ' + stake + ' 學習幣開始' : '🎈 開始練習';
    $('st-prac').hidden = !real;
    setMsg('st-msg', real && !can ? '花用罐要有 10 幣以上才能用真的學習幣玩，可以先用練習模式。' : '');
  }
  function begin() {
    if (busy) return;
    if (mode.real) {
      if (!$('st-ok').checked) return;
      if (startKey !== stake) { startId = rid('stk-start-'); startKey = stake; }
      busy = true; drawIntro(); setMsg('st-msg', '');
      Bank.start(stake, startId).then(r => {
        busy = false; startId = null; startKey = 0;
        go({ real: true, round: String(r.round_id), seed: r.seed >>> 0, stake: +r.stake || stake, moves: [] });
        try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
      }, e => {
        busy = false; const c = e && e.code;
        if (c !== 'network' && c !== 'server_error') { startId = null; startKey = 0; }
        const o = c === 'sim_open' && e.body && e.body.open;
        if (o) { go({ real: true, round: String(o.round_id), seed: o.seed >>> 0, stake: +o.stake, moves: (load() || {}).round === String(o.round_id) ? load().moves : [] }); return; }
        drawIntro(); setMsg('st-msg', MSG[c] || '沒有開成功，等一下再試。');
      });
      return;
    }
    const a = new Uint32Array(1); try { crypto.getRandomValues(a); } catch (e) { a[0] = Date.now() >>> 0; }
    go({ real: false, round: rid('p-'), seed: a[0], stake, moves: [] });
  }
  // 照 moves 重播到目前這一週（重新整理也接得回來）
  function go(c) {
    cur = c; st = S.init(c.seed, c.stake);
    const ms = Array.isArray(c.moves) ? c.moves : [], target = Math.max(1, +c.week || 1, ...ms.map(m => +m.w || 1));
    for (;;) { ms.forEach(m => { if (m && m.w === st.week) S.trade(st, m.c, m.q); }); if (st.week >= target || st.done) break; S.next(st); }
    cur.moves = st.moves; cur.week = st.week; save();
    qty = {}; S.CO.forEach(k => { qty[k.id] = 1; });
    if (st.done) { finish(); return; }   // 玩完了但結算還沒送到 → 直接再送
    show('game'); drawGame();
  }
  function next() { S.next(st); cur.week = st.week; cur.moves = st.moves; save(); }

  // ---------- 遊戲畫面 ----------
  function spark(h) {
    const W = 120, H = 34, lo = Math.min.apply(null, h), hi = Math.max.apply(null, h), n = Math.max(1, S.WEEKS);
    const pts = h.map((v, i) => (i * W / n).toFixed(1) + ',' + (H - 3 - (hi === lo ? .5 : (v - lo) / (hi - lo)) * (H - 6)).toFixed(1)).join(' ');
    return '<svg class="st-spark" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><polyline points="' + pts + '"/></svg>';
  }
  function drawGame() {
    const w = Math.min(st.week, S.WEEKS), ev = S.newsAt(st, st.week);
    $('st-week').textContent = '第 ' + w + ' / ' + S.WEEKS + ' 週';
    $('st-cash').textContent = fmt(st.cash);
    $('st-val').textContent = fmt(S.value(st));
    $('st-left').textContent = S.MAX_TRADES - st.trades;
    $('st-tag').innerHTML = cur.real ? '<span class="st-badge real">🪙 真的學習幣・投入 ' + cur.stake + ' 幣</span>' : '<span class="st-badge prac">🎈 練習模式</span>';
    $('news').innerHTML = ev
      ? '<div class="st-news-i">' + ev.icon + '</div><div><b>小鎮新聞</b><p>' + esc(ev.t) + '</p><small>🤔 想一想：這件事會讓哪家公司真的多賺、少賺嗎？還是只是大家在聊？</small></div>'
      : '<div class="st-news-i">🏙️</div><div><b>小鎮股市開張了！</b><p>先點「它怎麼賺錢」看看每家公司，再決定要買哪幾家。</p><small>每週最多交易 3 次，每次手續費 1 小鎮幣。</small></div>';
    $('cos').innerHTML = S.CO.map(c => {
      const h = st.hist[c.id], p = st.px[c.id], d = h.length > 1 ? p - h[h.length - 2] : 0, q = qty[c.id];
      return '<div class="st-co" data-c="' + c.id + '"><div class="st-co-h"><span class="st-co-i">' + c.icon + '</span><div><b>' + esc(c.name) + '</b><small>' + esc(c.kind) + '</small></div></div>' +
        '<div class="st-co-p"><b>' + p + '</b> 小鎮幣/股 <span class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d > 0 ? '▲' + d : d < 0 ? '▼' + (-d) : '－') + '</span></div>' + spark(h) +
        '<details><summary>它怎麼賺錢</summary><p>' + esc(c.biz) + '</p></details>' +
        '<p class="st-own">我有 <b>' + st.sh[c.id] + '</b> 股' + (st.sh[c.id] ? '（值 ' + fmt(st.sh[c.id] * p) + '）' : '') + '</p>' +
        '<div class="st-step"><button type="button" class="btn icon" data-a="m" aria-label="少 1 股">－</button><b>' + q + '</b><span>股</span><button type="button" class="btn icon" data-a="p" aria-label="多 1 股">＋</button></div>' +
        '<div class="st-bs"><button type="button" class="btn primary" data-a="buy"' + (busy ? ' disabled' : '') + '>買 ' + q + ' 股</button><button type="button" class="btn" data-a="sell"' + (busy || !st.sh[c.id] ? ' disabled' : '') + '>賣 ' + q + ' 股</button></div></div>';
    }).join('');
    $('st-next').textContent = st.week >= S.WEEKS ? '這週不動了，看結果 🏁' : '這週不動了，下一週 ▶';
    $('st-next').disabled = busy;
  }
  function onCos(ev) {
    const b = ev.target.closest('[data-a]'), box = ev.target.closest('[data-c]'); if (!b || !box || busy) return;
    const c = box.dataset.c, a = b.dataset.a;
    if (a === 'm') qty[c] = Math.max(1, qty[c] - 1);
    else if (a === 'p') qty[c] = Math.min(99, qty[c] + 1);
    else {
      const r = S.trade(st, c, a === 'buy' ? qty[c] : -qty[c]);
      if (r.ok) { cur.moves = st.moves; save(); setMsg('st-gmsg', (a === 'buy' ? '買了 ' : '賣了 ') + CO[c].name + ' ' + qty[c] + ' 股（手續費 1 小鎮幣）', true); }
      else setMsg('st-gmsg', MSG[r.err] || '這一步不行喔。');
    }
    drawGame();
  }
  function nextWeek() {
    if (busy) return;
    setMsg('st-gmsg', '');
    next();
    if (st.done) { finish(); return; }
    drawGame(); try { $('news').scrollIntoView({ block: 'nearest' }); } catch (e) { }
  }

  // ---------- 結算 ----------
  function finish() {
    const res = S.settle(st);
    if (!cur.real) { cur = null; save(); show('end'); drawEnd(res, null); return; }
    busy = true; show('end'); drawEnd(res, null);
    Bank.end(cur.round, cur.moves).then(r => {
      busy = false; const done = cur; cur = null; save();
      drawEnd(res, { payout: +r.payout, capped: r.capped, balance: r.balance, round: done.round });
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => { busy = false; drawEnd(res, { err: e && e.code }); });
  }
  function goodPoints(res) {
    const g = [], held = st.held, IDS = S.CO.map(c => c.id);
    const maxN = Math.max(0, ...held.map(h => h.length));
    if (maxN >= 3) g.push('🧺 你同時買了 ' + maxN + ' 家不同的公司。一家遇到壞消息，其他家還撐得住，這就是「分散」。');
    else if (maxN === 2) g.push('🧺 你買了 2 家公司，比只押一家穩。下次可以試試 3 家以上。');
    let best = null; IDS.forEach(c => { let run = 0, b = 0; held.forEach(h => { run = h.indexOf(c) >= 0 ? run + 1 : 0; b = Math.max(b, run); }); if (!best || b > best.n) best = { c, n: b }; });
    if (best && best.n >= 4) g.push('🌳 你把 ' + CO[best.c].name + ' 抱了 ' + best.n + ' 週。好公司要給它時間慢慢長大。');
    if (res.badges.indexOf('calm') >= 0) g.push('🧊 傳言、雜訊出來的那幾週，你沒有跟著亂買賣。價格亂跳，公司賺錢的本事其實沒變。');
    const div = st.divs.reduce((s, d) => s + d.got, 0);
    if (div > 0) g.push('🎁 你收到 ' + fmt(div) + ' 小鎮幣的股息。抱著賺錢的公司，它賺錢時會分給你。');
    const n = st.moves.length;
    if (n && n <= 6) g.push('🧾 你一共只交易 ' + n + ' 次，手續費 ' + st.fees + ' 小鎮幣。沒有一直換來換去，錢就不會被手續費吃掉。');
    if (!g.length) g.push(n ? '你試著買賣了，很好！下次可以試試「每家買一點、放久一點」。' : '這局你都在觀望，沒有買股票。下次可以挑幾家看得懂的公司，每家買一點。');
    // 可以更好（不責備，只說發生了什麼）
    const tip = [];
    for (let w = 2; w <= S.WEEKS; w++) { const e = S.newsAt(st, w); if (e.real) continue; const cs = e.md['*'] ? IDS : Object.keys(e.md); const m = st.moves.find(x => x.w === w && cs.indexOf(x.c) >= 0); if (m) { tip.push('第 ' + w + ' 週「' + e.t + '」是雜訊，你那週' + (m.q > 0 ? '買了 ' : '賣了 ') + CO[m.c].name + '。下次遇到傳言，可以先想想：公司真的會多賺或少賺嗎？'); break; } }
    if (n > 12) tip.push('這局交易了 ' + n + ' 次，手續費付了 ' + st.fees + ' 小鎮幣。換來換去，手續費會一直被扣。');
    return { g, tip };
  }
  function drawEnd(res, srv) {
    const { g, tip } = goodPoints(res), real = cur ? cur.real : srv != null;
    const pay = srv && srv.payout != null && !isNaN(srv.payout) ? srv.payout : res.payout;
    $('end-good').innerHTML = g.map(t => '<li>' + esc(t) + '</li>').join('');
    $('end-tip').hidden = !tip.length; $('end-tip-l').innerHTML = tip.map(t => '<li>' + esc(t) + '</li>').join('');
    $('end-badges').innerHTML = Object.keys(BADGE).map(k => { const b = BADGE[k], on = res.badges.indexOf(k) >= 0; return '<div class="st-bd' + (on ? ' on' : '') + '"><span>' + b[0] + '</span><b>' + b[1] + '</b><small>' + (on ? '拿到了！' : '還沒拿到：') + b[2] + '</small></div>'; }).join('');
    $('end-news').innerHTML = st.deck.map((id, i) => { const e = S.EVENT[id]; return '<li><span class="st-tagw ' + (e.real ? 'real' : 'noise') + '">' + (e.real ? '真的有影響' : '雜訊') + '</span> 第 ' + (i + 2 > S.WEEKS ? S.WEEKS + ' 週結束' : (i + 2) + ' 週') + '：' + e.icon + ' ' + esc(e.t) + '<br><small>' + esc(e.why) + '</small></li>'; }).join('');
    const diff = pay - res.stake;
    let money = '<p>最後總值：<b>' + fmt(res.value) + '</b> 小鎮幣（股票照最後價格算）→ ' + res.coins + ' 學習幣' + (res.bonus ? '，好習慣徽章加 ' + res.bonus + ' 幣' : '') + '（最多拿回投入的 2 倍）</p>';
    if (!real) money += '<p>🎈 <b>練習模式</b>：如果是真的學習幣，投入 ' + res.stake + ' 幣會拿回 <b>' + pay + '</b> 幣（' + (diff >= 0 ? '多 ' + diff : '少 ' + (-diff)) + '）。這局沒有動到你的學習幣。</p>';
    else if (srv && srv.err) money += '<p class="msg">' + esc(MSG[srv.err] || '結算還沒送到學習站。') + '</p><button type="button" class="btn primary big" id="end-retry">再送一次結算</button>';
    else if (!srv || srv.payout == null) money += '<p class="muted">結算中…</p>';
    else money += '<p>🪙 投入 ' + res.stake + ' 幣，拿回 <b>' + pay + '</b> 幣（' + (diff >= 0 ? '多 ' + diff : '少 ' + (-diff)) + '），已經放回你的花用罐' + (srv.balance != null ? '，花用罐現在 ' + fmt(srv.balance) + ' 幣' : '') + '。' + (srv.capped ? '<br><small>今天賺的學習幣已經到上限，多的部分這次不給。</small>' : '') + '</p>';
    money += '<p class="muted">股票可能賺也可能賠。' + (diff < 0 ? '這次少了一點，沒關係：重要的是學到「分散、抱久、不追消息」。' : '') + '這是學習幣，不是真的錢。</p>';
    $('end-money').innerHTML = money;
    const rb = $('end-retry'); if (rb) rb.onclick = () => { $('end-money').querySelector('.msg').textContent = '再送一次中…'; rb.disabled = true; finish(); };
    $('end-again').disabled = !!(srv && srv.err) || busy;
  }

  function init() {
    $('st-minus').onclick = () => { stake = Math.max(S.STAKE_MIN, stake - 10); drawIntro(); };
    $('st-plus').onclick = () => { stake = Math.min(S.STAKE_MAX, stake + 10); drawIntro(); };
    $('st-ok').onchange = drawIntro;
    $('st-go').onclick = begin;
    $('st-prac').onclick = () => { mode = { real: false, why: '' }; drawIntro(); };
    $('cos').onclick = onCos;
    $('st-next').onclick = nextWeek;
    $('end-again').onclick = () => { boot(); scrollTo(0, 0); };
    boot();
  }
  function boot() {
    show('intro'); $('mode').textContent = '讀取中…'; $('st-go').disabled = true; $('st-ok').checked = false;
    Bank.probe().then(m => {
      mode = m;
      const saved = load(), same = saved && m.open && saved.round === String(m.open.round_id);
      // 沒玩完的局：真的學習幣以後端的 open 為準（本機存的買賣接得上就接）；練習模式用本機存的
      if (m.real && m.open) { go({ real: true, round: String(m.open.round_id), seed: m.open.seed >>> 0, stake: +m.open.stake, moves: same ? saved.moves : [], week: same ? saved.week : 1 }); return; }
      if (saved && !saved.real && saved.seed != null) { go(saved); return; }
      if (saved && saved.real && m.real) { try { localStorage.removeItem(KEY); } catch (e) { } }   // 後端說沒有未結算的局 → 本機那筆是舊的
      drawIntro();
    });
  }
  root.StockTown = { init, Bank };
})(typeof window !== 'undefined' ? window : globalThis);
