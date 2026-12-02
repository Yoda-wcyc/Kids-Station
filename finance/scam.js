/* finance/scam.js — 🕵️ 防詐小偵探（2026-12-02）。規格：kids-member/docs/FINANCE_SPEC.md §3-6。
   一回合 10 則（3 則安全＋7 則詐騙，由易到難）：先判斷 ✅ 安全／🚨 詐騙，判對詐騙再點出訊息裡的紅旗。
   回合結束送 practice_round 'finance:detective'（給不給幣後端決定；後端還不認得時 KidsCoins 安靜丟掉，孩子看不到錯誤）。
   上半部純函式（test/scam.test.js 共用）。 */
(function (root) {
  'use strict';
  const ROUND = 10, SAFE_N = 3;
  const ASK = '👉 遇到不確定的，先問家長。';
  const HOTLINE = '👉 不確定就先問家長，或打 165 反詐騙專線。';   // 結算畫面；165 是台灣官方反詐騙專線（test 只放行這一句裡的 165）
  const FLAGS = {
    guarantee: ['💰 保證賺、保證贏', '說「保證」的通常是騙人的，賺錢一定有風險。'],
    secret: ['🤫 叫你保密、不讓你問', '叫你別跟爸媽說、別打電話確認，就是怕被拆穿。'],
    hurry: ['⏰ 催你快一點', '一直催，是不想讓你有時間想、有時間問大人。'],
    password: ['🔑 要密碼或驗證碼', '密碼、驗證碼就像家門鑰匙，誰都不能給。'],
    card: ['🎴 要你買點數卡', '叫你買點數卡、傳卡片號碼，是騙錢最常見的方法。'],
    link: ['🔗 陌生連結', '不知道會連到哪裡的連結，不要點。'],
    fake: ['🎭 假裝是認識的人', '換了帳號、號碼就說是家人、老師或管理員，要先確認。'],
    pay: ['💸 要你先付錢', '先付錢、轉帳、交出提款卡，錢就拿不回來了。'],
    free: ['🎁 好康到不像真的', '沒來由的大獎、免費寶物，是用來釣你上鉤的。'],
    info: ['🏠 要你的個人資料', '地址、學校、照片、電話都是你的祕密，不給陌生人。']
  };
  const KIND = { sms: '💬 簡訊', chat: '🗨️ 聊天', popup: '🌐 網頁彈窗', game: '🎮 遊戲私訊', call: '📞 電話', shop: '🛒 網拍聊天' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bubbles = c => c.m.map(b => Array.isArray(b) ? { me: 0, c: b } : b);
  const chunks = c => [].concat(...bubbles(c).map(b => b.c));
  const flagsOf = c => chunks(c).filter(x => Array.isArray(x)).map(x => x[1]);
  function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // 一回合：3 安全＋7 詐騙，由易到難（同難度順序隨機）
  function pickRound(all, rnd) {
    rnd = rnd || Math.random;
    const safe = shuffle(all.filter(c => !c.scam), rnd).slice(0, SAFE_N), bad = shuffle(all.filter(c => c.scam), rnd).slice(0, ROUND - SAFE_N);
    return shuffle(safe.concat(bad), rnd).sort((a, b) => a.d - b.d);
  }
  // 題庫檢查（測試用）：回錯誤字串陣列
  function check(all) {
    const e = [], ids = {};
    if (!Array.isArray(all) || all.length < 30) return ['至少 30 題'];
    const safeN = all.filter(c => !c.scam).length;
    if (safeN / all.length < .25 || safeN / all.length > .4) e.push('安全的約三成（現在 ' + safeN + '/' + all.length + '）');
    all.forEach((c, i) => {
      if (!/^s\d{2}$/.test(c.id) || ids[c.id]) e.push((c.id || i) + ' id 要是不重複的 sNN'); ids[c.id] = 1;
      if (![1, 2, 3].includes(c.d)) e.push(c.id + ' d 要 1～3');
      if (i && c.d < all[i - 1].d) e.push(c.id + ' 難度要由易到難');
      if (!KIND[c.k]) e.push(c.id + ' k 不認得：' + c.k);
      if (!c.from || typeof c.scam !== 'boolean' || !c.why || !Array.isArray(c.m) || !c.m.length) e.push(c.id + ' 要有 from、scam（正解）、why（說明）、m');
      else {
        const f = flagsOf(c);
        f.forEach(k => { if (!FLAGS[k]) e.push(c.id + ' 紅旗代碼不認得：' + k); });
        if (c.scam && (f.length < 2 || f.length > 3)) e.push(c.id + ' 詐騙要有 2～3 個紅旗（' + f.length + '）');
        if (!c.scam && f.length) e.push(c.id + ' 安全的訊息不能有紅旗');
        if (chunks(c).some(x => !(typeof x === 'string' && x) && !(Array.isArray(x) && x.length === 2 && x[0]))) e.push(c.id + ' 片段格式不對');
      }
    });
    for (let d = 1; d <= 3; d++) { const n = all.filter(c => c.d === d), s = n.filter(c => !c.scam).length; if (!s || s === n.length) e.push('d' + d + ' 要同時有安全和詐騙'); }
    if (all.filter(c => !c.scam).length < SAFE_N) e.push('安全的不夠一回合');
    return e;
  }
  const core = { ROUND, SAFE_N, ASK, HOTLINE, FLAGS, KIND, flagsOf, chunks, pickRound, check, esc };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const $ = id => document.getElementById(id);
  let round = [], i = 0, st = null, log = [];

  function phone(c, found) {
    let n = 0;
    const chip = (x) => {
      const id = n++;
      if (!Array.isArray(x)) return '<button type="button" class="ch" data-ch="' + id + '" disabled>' + esc(x) + '</button>';
      const hit = found && found[id];
      return '<button type="button" class="ch' + (x[1] === 'link' || /^🔗/.test(x[0]) ? ' lnk' : '') + (hit ? ' hit' : '') + '" data-ch="' + id + '" disabled>' + esc(x[0]) + (hit ? '<span class="tag">' + esc(FLAGS[x[1]][0]) + '</span>' : '') + '</button>';
    };
    return '<div class="ph ph-' + c.k + '"><div class="ph-top"><span class="ph-kind">' + KIND[c.k] + '</span><b>' + esc(c.from) + '</b></div><div class="ph-body">' +
      bubbles(c).map(b => '<div class="bb' + (b.me ? ' me' : '') + '">' + (c.k === 'call' && !b.me ? '🗣️ ' : '') + b.c.map(chip).join('') + '</div>').join('') + '</div></div>';
  }
  function draw() {
    const c = round[i];
    $('stage').innerHTML = '<div class="fs-grid"><div id="ph-wrap"></div><div class="card fs-panel" id="panel"></div></div>';
    paint();
    function paint() {
      $('ph-wrap').innerHTML = phone(c, st.found);
      const all = chunks(c), need = flagsOf(c).length, got = Object.keys(st.found).length;
      let h = '<div class="prog"><span>第 ' + (i + 1) + ' / ' + round.length + ' 則</span><span class="fs-d">' + '★'.repeat(c.d) + '☆'.repeat(3 - c.d) + '</span></div>';
      if (st.phase === 'judge') h += '<p class="fs-q">這則訊息是…？</p><div class="fs-two"><button type="button" class="btn big ok" data-a="safe">✅ 安全</button><button type="button" class="btn big no" data-a="scam">🚨 詐騙</button></div>';
      else if (st.phase === 'spot') h += '<p class="fs-q">🔍 點出訊息裡怪怪的地方</p><p>找到 <b>' + got + '</b> / ' + need + ' 個</p><p class="msg" id="fs-msg" aria-live="polite"></p><div class="row"><button type="button" class="btn" data-a="done">我找好了</button></div>';
      else {
        const right = st.right;
        h += '<div class="fb ' + (right ? 'ok' : 'no') + '"><b>' + (c.scam ? (right ? '✓ 答對了！這是詐騙。' : '✗ 小心！這是詐騙。') : (right ? '✓ 答對了！這則是安全的。' : '✗ 這則其實是安全的。')) + '</b>' +
          (c.scam ? '<ul class="fs-flags">' + all.filter(Array.isArray).map(x => { const k = all.indexOf(x), ok = st.found[k]; return '<li class="' + (ok ? 'got' : 'miss') + '"><span>' + (ok ? '✓ 找到' : '○ 漏掉') + '</span><b>' + esc(FLAGS[x[1]][0]) + '</b>「' + esc(x[0]) + '」<small>' + esc(FLAGS[x[1]][1]) + '</small></li>'; }).join('') + '</ul>' : '') +
          '<p>' + esc(c.why) + '</p><p class="fs-ask">' + ASK + '</p></div><div class="row"><button type="button" class="btn primary big" data-a="next">' + (i + 1 < round.length ? '下一則 ▶' : '看成績') + '</button></div>';
      }
      $('panel').innerHTML = h;
      // 點紅旗：只有 spot 階段可以點；漏掉的在說明階段也標出來
      $('ph-wrap').querySelectorAll('.ch').forEach(b => {
        const k = +b.dataset.ch, x = all[k];
        if (st.phase === 'spot' && !st.found[k]) { b.disabled = false; b.classList.add('can'); }
        if (st.phase === 'show' && Array.isArray(x) && !st.found[k]) { b.classList.add('missed'); b.insertAdjacentHTML('beforeend', '<span class="tag">' + esc(FLAGS[x[1]][0]) + '</span>'); }
      });
    }
    $('stage').onclick = ev => {
      const a = ev.target.closest('[data-a]'), ch = ev.target.closest('.ch');
      if (a) {
        const v = a.dataset.a;
        if (v === 'safe' || v === 'scam') {
          st.right = (v === 'scam') === c.scam;
          st.phase = c.scam && st.right ? 'spot' : 'show';
        } else if (v === 'done') st.phase = 'show';
        else if (v === 'next') { log.push({ c, right: st.right, got: Object.keys(st.found).length, need: flagsOf(c).length }); i++; next(); return; }
        paint(); return;
      }
      if (ch && st.phase === 'spot' && !ch.disabled) {
        const k = +ch.dataset.ch, x = chunks(c)[k];
        if (Array.isArray(x)) { st.found[k] = 1; if (Object.keys(st.found).length >= flagsOf(c).length) st.phase = 'show'; paint(); if (st.phase === 'spot') $('fs-msg').textContent = '找到一個：' + FLAGS[x[1]][0]; }
        else { ch.classList.add('nope'); $('fs-msg').textContent = '這句還好，再找找看。'; setTimeout(() => ch.classList.remove('nope'), 600); }
      }
    };
  }
  function next() {
    scrollTo(0, 0);
    if (i < round.length) { st = { phase: 'judge', found: {}, right: false }; draw(); return; }
    const ok = log.filter(r => r.right).length, got = log.reduce((s, r) => s + r.got, 0), need = log.reduce((s, r) => s + (r.c.scam ? r.need : 0), 0);
    $('stage').innerHTML = '<div class="card center"><p class="res-tot">' + ok + ' / ' + log.length + '</p><p>判斷對 ' + ok + ' 則，找到 ' + got + ' / ' + need + ' 個紅旗</p>' +
      '<p class="fs-badge">' + (ok === log.length ? '🕵️ 你是「小偵探」！全部都看穿了！' : ok >= 8 ? '好厲害！差一點就全破了 👍' : '多玩幾次，紅旗會越來越好認。') + '</p><p class="fs-ask">' + HOTLINE + '</p>' +
      '<div class="row"><button type="button" class="btn primary big" id="again">🔁 再玩一回合</button><a class="btn big" href="index.html">← 小小巴菲特</a></div></div>' +
      '<div class="card">' + log.map((r, k) => '<div class="ri ' + (r.right ? 'ok' : 'no') + '"><span class="mk">' + (r.right ? '✓' : '✗') + '</span>' + (k + 1) + '. ' + KIND[r.c.k] + '・' + esc(r.c.from) + '：' + (r.c.scam ? '🚨 詐騙' : '✅ 安全') + '</div>').join('') + '</div>';
    $('again').onclick = start;
    // 學習幣：一回合答完送「一輪完成」；被拒（後端還不認得 finance）時 KidsCoins 不會顯示錯誤
    try { if (root.KidsCoins) root.KidsCoins.report({ type: 'practice_round', item: 'finance:detective', correct: ok, total: log.length }); } catch (e) { }
  }
  function start() { round = pickRound(root.SCAM_CASES || []); i = 0; log = []; $('intro').hidden = true; next(); }
  function init() { $('go').onclick = start; }
  root.FinScam = Object.assign({ init, start }, core);
})(typeof window !== 'undefined' ? window : globalThis);
