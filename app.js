/* app.js — 畫面、路由、儲存、語音 */
(function () {
  'use strict';
  const D = { words: window.DATA_WORDS || [], phrases: window.DATA_PHRASES || [], roots: window.DATA_ROOTS || [], grammar: window.DATA_GRAMMAR || [], patterns: window.DATA_PATTERNS || [], textbook: window.DATA_TEXTBOOK || [] };
  const E = new KE.Engine(D);
  E.isLearned = id => isL(id);   // 單字自動路徑：⭐ 學會了的字排到後面（engine buildQuiz）
  const app = document.getElementById('app');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const srcLabel = s => KE.SRC_LABEL[s] || s;
  // 會員閘門（kids-auth.js）：瀏覽免登入；開始練習／小測驗／學會了要登入。沒載入 kids-auth.js 時照舊放行
  const authOK = why => !window.KidsAuth || KidsAuth.requireLogin(why);
  // 練習額度（kids-auth.js startActivity）：登入後再問；回 false＝這次先不開始（提示框或等後端回覆後自己呼叫 retry）
  const quotaOK = (kind, retry) => !window.KidsAuth || !KidsAuth.startActivity || KidsAuth.startActivity(kind, retry);

  // ---------- 儲存 ----------
  function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  const SM = window.KESyncMerge;
  const SYNCED = ['ke_log', 'ke_learned', 'ke_mistakes', 'ke_progress'];
  function save(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 空間不足或私密模式 */ }
    if (SYNCED.includes(k) && window.KESync) KESync.touch(); // 有變動 → 3 秒後同步
  }
  // 科目列（subjects.js）也會寫 ke_settings.subject、grades.js 寫 gview／gtrack（🎓 年級）、data/textbook-versions.js 寫 tbv（📚 教科書版本）、nocopy.js 寫 theme（🎨 畫面風格）、subjects.js 寫 mbook（數學上次打開哪一冊）：存檔時以磁碟上最新的為準，不要蓋掉
  function saveSettings() { const cur = load('ke_settings', {}) || {}; ['subject', 'gview', 'gtrack', 'tbn', 'tbv'].concat('j1done').concat('theme', 'mbook').forEach(k => { S.settings[k] = cur[k]; if (S.settings[k] === undefined) delete S.settings[k]; }); save('ke_settings', S.settings); }
  const KEYS = ['ke_progress', 'ke_mistakes', 'ke_settings', 'ke_log', 'ke_learned', 'ke_correct', 'ke_agg', 'kids_daily'];
  let S;
  function loadAll() {
    S = { progress: load('ke_progress', {}), mistakes: load('ke_mistakes', {}), settings: load('ke_settings', {}), log: load('ke_log', []), learned: load('ke_learned', {}) };
    if (!S.learned || typeof S.learned !== 'object' || Array.isArray(S.learned)) S.learned = {};
    S.progress = Object.assign({ stars: 0, quizzes: 0 }, S.progress);
    S.settings = Object.assign({ rate: 1, accent: 'en-US', last: null }, S.settings);
    const r0 = S.settings.rate; S.settings.rate = KE.clampRate(r0);
    if (r0 !== S.settings.rate) saveSettings();
    if (!Array.isArray(S.log)) S.log = [];
    if (!S.mistakes || typeof S.mistakes !== 'object') S.mistakes = {};
    // 舊紀錄補上固定 id（雜湊：時間|題號|答案，每台算出來一樣，同步時才不會重複）
    let fixed = 0; S.log.forEach(e => { if (e && !e.r) { e.r = SM.rid(e); fixed++; } });
    if (fixed) try { localStorage.setItem('ke_log', JSON.stringify(S.log)); } catch (e) { }
    S.agg = load('ke_agg', {}) || {};
    // 答對過的題目：作答紀錄（追溯以前的練習）∪ 壓縮過的舊紀錄（agg）∪ 另存的清單
    const kept = load('ke_correct', []);
    S.correct = KE.correctIds(S.log);
    Object.keys(S.agg.agg || {}).forEach(id => { if (S.agg.agg[id].fc != null) S.correct.add(id); });
    (Array.isArray(kept) ? kept : []).forEach(id => S.correct.add(id));
    if (S.correct.size !== (Array.isArray(kept) ? kept.length : -1)) save('ke_correct', [...S.correct]);
    // 2026-11-21 學過 2 次就不算：每題答對過幾次（ke_log＋agg，都跟著同步 → 換裝置一樣）；E.old＝已學過 2 次的題，抽題時排後面
    const KDc = window.KidsDaily && KidsDaily._core;
    S.okN = KDc ? KDc.okCounts(S.log, S.agg.agg) : new Map();
    markOld();
  }
  // E.old＝不算每日題數的舊題：答對過 2 次的題 ∪ 已按「學會了」（ke_learned）的項目的每一題（2026-11-26 Yoda：已學會的都不計入）；抽題時排後面
  const learnedQ = id => { const r = S.learned[E.itemOfQ(id)]; return !!(r && r.at); };   // 不用 isL：loadAll() 開頁時就跑，isL 在下面才宣告
  function markOld() { E.markOld(S.okN, S.learned); saveLeft(); }   // 判斷在 engine.js（遊戲也用同一個）
  // 英文還有幾題新題（學過不到 2 次）：e＝全部英文題、d＝單字、j＝句型、p＝片語 → kids_daily_left（本機快取；每日清單「🎉 這裡全部學會了」用，從同步過的紀錄算出來）
  function saveLeft() {
    const n = { e: 0, d: 0, j: 0, p: 0 };
    // 等級 1 下架的單字不算新題（自動路徑不會出）
    E.meta.forEach(m => { if (m.type === 'tb-write' || E.old.has(m.id) || (m.module === 'words' && !KE.wordInPath(m))) return; n.e++; const k = KE.dailyKind(Object.assign({ oral: /:oral:/.test(m.id) }, m)); if (k === 'word') n.d++; else if (k === 'sentence') n.j++; else if (k === 'phrase') n.p++; });
    // 只有某一類已經沒有新題（0）才需要記；都還有就不建這個 key（沒練過的訪客不多出本機資料）
    const cur = load('kids_daily_left', null), need = !n.e || !n.d || !n.j || !n.p;
    try { if (!need) { if (cur) localStorage.removeItem('kids_daily_left'); } else if (!cur || cur.e !== n.e || cur.d !== n.d || cur.j !== n.j || cur.p !== n.p) localStorage.setItem('kids_daily_left', JSON.stringify(n)); } catch (e) { }
  }
  loadAll();

  // ---------- 語音 ----------
  const synth = window.speechSynthesis;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canSpeak = !!SR;
  let voices = [], unlocked = false;
  function loadVoices() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) { synth.onvoiceschanged = loadVoices; } }
  function pickVoice() {
    const acc = S.settings.accent.toLowerCase(), pref = /Samantha|Ava|Natural|Jenny|Aria|Google|Daniel|Serena|Kate|Libby|Sonia/i;
    let c = voices.filter(v => (v.lang || '').replace('_', '-').toLowerCase() === acc);
    if (!c.length) c = voices.filter(v => /^en/i.test(v.lang || ''));
    return c.find(v => pref.test(v.name)) || c[0] || null;
  }
  function speak(text) {
    if (!synth || !text) return;
    try {
      unlocked = true;
      const busy = synth.speaking || synth.pending;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text), v = pickVoice();
      if (v) u.voice = v;
      u.lang = v ? v.lang : S.settings.accent;
      u.rate = KE.clampRate(S.settings.rate);
      if (busy) setTimeout(() => synth.speak(u), 80); else synth.speak(u);
    } catch (e) { /* 不支援就安靜 */ }
  }
  // iOS 要使用者手勢才能出聲：第一次點擊時先唸一個空字串解鎖
  document.addEventListener('click', () => { if (unlocked || !synth) return; unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) { } });

  // ---------- 🎤 說說看（瀏覽器內建語音辨識；本站不錄音、不保存、不上傳，只比對轉好的文字）----------
  // 2026-10-09 起不需要家長同意（舊的 kids_speak_consent 旗標留著不用、不清除）；iPad 自己的麥克風權限詢問照常
  const NO_SPEAK_MSG = '這台裝置的瀏覽器不支援說說看，請用 iPad 的 Safari';
  const SPEAK_NOTE = '按麥克風後，聲音會交給裝置內建（例如 iPad 的 Apple）語音辨識轉成文字；本站不錄音、不保存、不接收聲音，只拿轉好的文字來比對答案。';
  const MIC_ALLOW = '第一次按 🎤 時，iPad 會問可不可以用麥克風，請按「允許」。';
  const SPEAK_TRIES = 3, SPEAK_SILENCE_MS = 8000;
  // 「練習這組」一律有口說題；裝置支援語音辨識 → 口說題算進「學會了」的解鎖條件，不支援 → 可以先跳過、不算（不會卡關）
  E.speakOn = canSpeak;
  const DEVICE_ERRS = ['network', 'audio-capture', 'not-allowed', 'service-not-allowed', 'language-not-supported'];
  let REC = null; // 正在聽的辨識器（換頁、跳過、作答時停掉）
  function stopRec() { const r = REC; REC = null; if (r) { try { r.onresult = r.onerror = r.onend = null; r.abort(); } catch (e) { } } }
  const SPEAK_ERR = {
    'not-allowed': '🎤 麥克風被關掉了。請爸爸媽媽幫忙：打開 iPad 的「設定」→「Safari」→「麥克風」→ 選「允許」，再回到這一頁重新整理。',
    'service-not-allowed': '🎤 iPad 的語音辨識沒有打開。請爸爸媽媽幫忙：「設定」→「一般」→「鍵盤」→ 打開「啟用聽寫」；也看看「設定」→「Safari」→「麥克風」是不是「允許」。',
    'no-speech': '👂 我沒有聽到聲音耶！靠近 iPad 一點，按 🎤 再大聲說一次。',
    network: '📶 網路好像不太順，說說看要連上網路才能用。看看 Wi-Fi 有沒有連上，再按 🎤 試一次。',
    'audio-capture': '🎤 找不到麥克風。看看是不是有別的 App 正在用麥克風，關掉後再按 🎤 試一次。',
    aborted: '剛剛停掉了，再按一次 🎤 就好。',
    'language-not-supported': '這台裝置不能辨識英文，可以按「跳過」繼續。'
  };
  const speakErr = code => SPEAK_ERR[code] || '出了一點小狀況，再按一次 🎤 試試看；不行的話可以按「跳過」。';

  // ---------- 紀錄與錯題 ----------
  // 學會／取消學會的時間：比這個項目上一次的事件（學會 at／取消 removedAt）晚（SM.stamp；別台時鐘快時，這台後來按的才會勝）
  const learnIso = id => { const r = S.learned[id] || {}; return new Date(SM.stamp(Math.max(Date.parse(r.at) || 0, Date.parse(r.removedAt) || 0), Date.now())).toISOString(); };
  function record(q, ok, input) {
    const e = { t: Date.now(), id: q.id, m: q.module, k: q.tkey, y: q.type, ok: ok ? 1 : 0, a: String(input == null ? '' : input).slice(0, 120) };
    e.r = SM.rid(e);
    S.log.push(e);
    // 紀錄太大（> 500 KB）就把最舊的壓成每題一筆（保留第一次答對的時間），不直接丟掉
    if (S.log.length % 200 === 0 && SM.bytes(S.log) > SM.MAX_BYTES) {
      const d = SM.compact({ log: S.log, cut: S.agg.cut || 0, agg: S.agg.agg || {} });
      S.log = d.log; S.agg = { cut: d.cut, agg: d.agg }; save('ke_agg', S.agg);
    }
    save('ke_log', S.log);
    if (ok) { const c = (S.okN.get(q.id) || 0) + 1; S.okN.set(q.id, c); if (c === 2) { E.old.add(q.id); autoLearn(E.itemOfQ(q.id)); saveLeft(); } }
    if (ok && !S.correct.has(q.id)) { S.correct.add(q.id); save('ke_correct', [...S.correct]); }
    if (q.lx) return;   // 🎧 考卷題型聽力不進錯題本：約 1,600 個新題號，全進去主同步文件會超過上限、擠掉舊的錯題紀錄（demo\kids-listen-exam\規格.md）
    // u（同步比新舊用）比這題上一次的 u 晚（SM.stamp：別台時鐘快也不會蓋掉這台後來的作答／畢業）；t（最近一次答錯）照舊用真的時間
    const m = S.mistakes, t0 = Date.now(), now = SM.stamp(m[q.id] && (m[q.id].u || m[q.id].t), t0), prev = m[q.id] && !m[q.id].d ? m[q.id] : null;
    if (!ok) { const o = m[q.id] || {}, b = +(o.d ? o.w : o.b) || 0; m[q.id] = { c: 0, w: (o.w || 0) + 1, t: t0, u: now }; if (b > 0) m[q.id].b = b; }   // 12-11a b＝畢業後又回錯題本那一刻的 w（家長頁「錯 3 次」只算 w − b）
    else if (prev) {
      prev.c++; prev.u = now;
      if (prev.c >= 3) { m[q.id] = { d: 1, w: prev.w, t: prev.t, u: now }; Q.graduated++; } // 畢業＝墓碑，同步到別台才不會復活
    }
    save('ke_mistakes', m);
  }
  const kgOk = id => !window.KidsGrades || KidsGrades.allowed('english', id);   // 帳號鎖定年級：看不看得到（沒鎖定＝都看得到）
  const mistakeIds = () => Object.keys(S.mistakes).filter(id => !S.mistakes[id].d && E.byId[id] && (canSpeak || E.byId[id].type !== 'speak') && kgOk(id));
  // 🏝️ 孩子看到的題數、練習加錯題：只留目前這座島＋不分年級的（同 #mistakes）；家長頁的總數照舊用 mistakeIds
  const islIds = () => { const KM = window.KidsMistakes; return mistakeIds().filter(id => !KM || KM._core.inIsl(window.KidsGrades, 'english', id)); };

  // ---------- 路由 ----------
  let rendered = '', cameFrom = '', Q = null, redraw = null;
  function go(h) { if (location.hash !== h) location.hash = h; render(); }
  window.addEventListener('hashchange', () => { if (location.hash !== rendered) render(); });
  function render() {
    const h = location.hash || '#home'; if (h !== rendered) cameFrom = rendered; rendered = h; redraw = null; stopRec(); hearStop();
    if (!/^#parent(\/|$)/.test(h)) parentOk = false;   // 離開家長區就鎖回去
    // 自動同步（sync.js）：英文作答中先不重畫別台合併進來的紀錄，這一輪結束（離開作答頁）才重畫
    try { const K = window.KESync; if (K && K.hold) { if (/^#quiz/.test(h) && Q && !Q.result) K.hold('english'); else setTimeout(() => K.release('english'), 0); } } catch (e) { }
    if (/^#s\//.test(h) || (window.KidsRedirect && KidsRedirect(h))) return; // 科目頁、舊網址轉址（#en、#learn、#tb）由 subjects.js 負責
    const [p, sub, sub2] = h.slice(1).split('/');
    const pages = { home: pHome, all: pHome, learn: pLearn, practice: pPractice, quiz: pQuiz, result: pResult, mistakes: pMistakes, parent: pParent, tb: pTb, listen: pListen, theme: pTheme, day: pDay };
    (pages[p] || pHome)(sub, sub2);
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); go(g.dataset.go); return; }
    const dr = e.target.closest('[data-drill]');
    if (dr) { e.preventDefault(); startDrill(dr.dataset.drill, rendered); return; }
    const lb = e.target.closest('[data-unlearn]');
    if (lb) {
      e.preventDefault();
      if (!authOK('unlearn')) return; // 改學習紀錄一律要登入
      if (!confirm('確定要取消「已學會」嗎？')) return;
      S.learned = KE.unsetLearned(S.learned, lb.dataset.unlearn, learnIso(lb.dataset.unlearn));
      save('ke_learned', S.learned); markOld();
      if (window.KESync) KESync.now();
      if (redraw) redraw();
      return;
    }
    if (e.target.closest('[data-share]')) { share(e.target.closest('[data-share]')); return; }
    const s = e.target.closest('.say');
    if (s) speak(s.dataset.say || s.textContent);
  });

  // ---------- 共用 UI ----------
  // 語速控制：學習頁、作答、結果、錯題庫的標題列都有一顆膠囊，點開調整
  const fmtRate = r => KE.clampRate(r).toFixed(1) + '×';
  const speedCtl = () => `<div class="speed-ctl"><label class="speed-row">🐢<input type="range" class="speed-range" min="0.5" max="1.3" step="0.1" value="${KE.clampRate(S.settings.rate)}" aria-label="語音速度">🐇<b class="speed-val">${fmtRate(S.settings.rate)}</b></label><div class="speed-quick">${[['慢', 0.6], ['中', 0.8], ['正常', 1]].map(([t, v]) => `<button type="button" class="btn sm" data-rate="${v}">${t} ${v.toFixed(1)}</button>`).join('')}</div></div>`;
  const speedPill = () => /^#(learn|quiz|result|mistakes|tb\/)/.test(rendered) ? `<div class="speed"><button type="button" class="btn sm speed-pill" data-speed-toggle aria-label="調整語音速度">🐢 <b class="speed-val">${fmtRate(S.settings.rate)}</b></button><div class="speed-pop" hidden>${speedCtl()}</div></div>` : '';
  function setRate(r, preview) {
    S.settings.rate = KE.clampRate(r); saveSettings();
    $$('.speed-val').forEach(x => { x.textContent = fmtRate(S.settings.rate); });
    $$('.speed-range').forEach(x => { x.value = S.settings.rate; });
    if (preview) speak('Hello');
  }
  document.addEventListener('input', e => { if (e.target.classList.contains('speed-range')) $$('.speed-val').forEach(x => { x.textContent = fmtRate(e.target.value); }); });
  document.addEventListener('change', e => { if (e.target.classList.contains('speed-range')) setRate(e.target.value, true); });
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-rate]'), t = e.target.closest('[data-speed-toggle]');
    if (q) setRate(q.dataset.rate, true);
    if (t) { const p = t.parentNode.querySelector('.speed-pop'); p.hidden = !p.hidden; }
    if (!e.target.closest('.speed')) $$('.speed-pop').forEach(p => { p.hidden = true; });
  });
  const KI = (k, e) => window.KidsTheme && KidsTheme.icon ? KidsTheme.icon(k, e) : e;   // 🖼️ 介面小圖示（nocopy.js）：emoji 包在 <span class="ki">，主題 CSS 換成圖；沒載到＝原 emoji
  const top = (title, back) => `<header class="top">${back === false ? '' : `<button class="btn icon" data-go="${back || '#s/english/learn'}" aria-label="回上一頁">${back !== '#home' ? '⬅️' : KI('home', '🏠')}</button>`}<h1>${title}</h1>${window.KESync && KESync.code() ? '<span class="cloud" title="裝置同步已開啟" aria-label="裝置同步已開啟">☁️</span>' : ''}${speedPill()}</header>`;
  const radios = (name, opts, cur) => `<div class="seg">${opts.map(([v, t]) => `<label class="pill"><input type="radio" name="${name}" value="${esc(v)}" ${String(v) === String(cur) ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>`;
  const val = name => { const el = $(`input[name="${name}"]:checked`); return el ? el.value : ''; };
  const vals = name => $$(`input[name="${name}"]`).filter(x => x.checked).map(x => x.value);
  const voiceCard = () => `<section class="card"><h2>🔊 語音設定</h2>${speedCtl()}${radios('accent', [['en-US', '🇺🇸 美式'], ['en-GB', '🇬🇧 英式']], S.settings.accent)}<button class="btn" id="tryv">試聽：<span class="en">Hello! How are you?</span></button>${synth ? '' : '<p class="muted">這個瀏覽器不支援唸英文。</p>'}</section>`;
  function bindVoice() {
    $$('input[name="accent"]').forEach(el => el.onchange = () => { S.settings.accent = val('accent') || 'en-US'; saveSettings(); });
    const t = $('#tryv'); if (t) t.onclick = () => speak('Hello! How are you?');
  }
  // 🎨 畫面風格（2026-12-17）：家長區小設定＋首頁角落「🎨 換風格」（#theme，小朋友自己換、不用密碼）共用同一張卡；點一下當場換、存 ke_settings.theme（nocopy.js 的 KidsTheme 寫，只在這台）。還沒開放的主題灰色「即將推出」
  // 色塊＝[底, 卡片, 主色, 答對]，寫死成那個主題的顏色（不跟著目前主題變）
  const KT = [['clay', 'A 黏土立體（預設）', '粉彩、圓圓胖胖，按下去會陷進去', ['linear-gradient(160deg,#E4DBFF,#FFE2D2)', '#fff', '#6C4CF1', '#2FA36B']],
    ['paper', 'B 手作文具', '暖白紙張、筆記本和紙膠帶的感覺', ['#F4EEE2', '#FFFCF5', '#B4472B', '#3B7346']],
    ['bold', 'C 粗線條鮮明', '粗黑框線、顏色鮮明，按鈕會壓下去', ['#FFF6E6', '#fff', '#FF8A3D', '#4FD08A']],
    ['night', 'D 星空夜讀', '深藍夜空、暖黃燈光，晚上看不刺眼', ['#10162F', '#182042', '#F4C26B', '#7DDBA8']],
    ['clean', 'E 清爽極簡', '大量留白、細線條，只用一個藍色', ['#F6F7F9', '#fff', '#1F6FE5', '#0F7550']],
    ['pixel', 'F 像素冒險', '像素遊戲風，羊皮紙視窗、階梯角框', ['#27305C', '#FFF4D6', '#FFC83D', '#3E9E4F']]];
  function themeCard(kid) {   // kid：小朋友的 #theme 頁（標題已經寫「換風格」，不再重複小標）
    const T = window.KidsTheme, cur = T ? T.get() : 'clay', ready = T ? T.ready : ['clay'];
    return `<section class="card" id="ktCard">${kid ? '' : '<h2>🎨 畫面風格</h2>'}<p class="muted">換整個學習站的顏色、字和按鈕樣子；點一下馬上換，只存在這台裝置。</p><div class="kt-grid">${KT.map(([id, name, desc, c]) => {
      const on = id === cur, ok = ready.includes(id);
      return `<button type="button" class="kt-tile${on ? ' on' : ''}" data-kt-pick="${id}" aria-pressed="${on}"${ok ? '' : ' disabled'}><span class="kt-sw" style="background:${c[0]}" aria-hidden="true"><i style="background:${c[1]}"></i><i style="background:${c[2]}"></i><i style="background:${c[3]}"></i></span><b>${name}</b><small>${desc}</small>${on ? '<em class="kt-st">✓ 使用中</em>' : ok ? '' : '<em class="kt-st">即將推出</em>'}</button>`;
    }).join('')}</div></section>`;
  }
  function pTheme() { app.innerHTML = top(KI('palette', '🎨') + ' 換風格', '#home') + themeCard(true); bindTheme(); }
  function bindTheme() { $$('[data-kt-pick]').forEach(b => { b.onclick = () => { if (window.KidsTheme && KidsTheme.set(b.dataset.ktPick)) KEApp.render(); }; }); }
  // ---------- ⭐ 學會了（2026-12-03 第 5 階段全站統一：同一題答對 2 次就學會，不用自己按）----------
  // 一個項目（字、片語、字根、文法、句型）＝「練習這組」的每一題都學會了 → ⭐ 學會了；答題時自動寫進 ke_learned（不帶分數），家長頁學會紀錄、週報、課本單元完成照舊讀它。
  // 以前按「👍 學會了」（過小測驗）標記的 ke_learned 照樣算學會、紀錄不動；家長按「取消」過的（removedAt）不再自動補回
  const LS = { words: '', phrases: '', roots: '', grammar: '', patterns: '' };
  const isL = id => { const r = S.learned[id]; return !!(r && r.at) || (!(r && r.removedAt) && E.progress(id, E.old).complete); };
  function autoLearn(id) { const r = S.learned[id]; if (!id || (r && (r.at || r.removedAt)) || !E.progress(id, E.old).complete) return; S.learned = KE.setLearned(S.learned, id, learnIso(id)); save('ke_learned', S.learned); }
  const lfPass = (page, id) => !LS[page] || (LS[page] === 'yes') === isL(id);
  // 卡片：學會了 → ⭐＋時間（有 ke_learned 紀錄的才有時間、分數、取消）；還沒 → 學會幾題、練習這組（只出還沒學會的題）
  function learnUI(id) {
    const r = S.learned[id];
    if (isL(id)) return `<div class="learned"><span class="done">⭐ 學會了${r && r.at ? ' ' + esc(KE.fmtTaipei(r.at)) : ''}${r && r.at && r.score ? `（${esc(r.score)}）` : ''}</span>${r && r.at ? `<button class="btn sm" data-unlearn="${esc(id)}">取消</button>` : ''}</div>`;
    const p = E.progress(id, E.old);
    return `<div class="iprog"><div class="iprog-t">⭐ 學會 ${p.done}/${p.total} 題</div><div class="iprog-bar"><i style="width:${p.total ? p.done / p.total * 100 : 0}%"></i></div></div>
      <div class="learned"><button class="btn sm primary" data-drill="${esc(id)}">🎯 練習這組</button></div>`;
  }
  const lfBar = page => `<div class="lfbar">${radios('lf-' + page, [['', '全部'], ['yes', '⭐ 學會了'], ['no', '還沒學會']], LS[page])}<p class="prog" id="prog"></p></div>`;
  function bindLf(page, label, ids, draw) {
    const full = () => { $('#prog').textContent = `${label} ⭐ 學會了 ${ids.filter(isL).length}/${ids.length}`; draw(); };
    $$(`input[name="lf-${page}"]`).forEach(el => el.onchange = () => { LS[page] = el.value; full(); });
    redraw = full; full();
  }

  // ---------- 分享（網址＝目前所在網站的根目錄：舊站 /Kids-Station/、新站 kids.yodaresearch.com/ 都對）----------
  const SHARE = { title: '小朋友學習站', text: '單字、字根、文法、句型：聽、選、拼、排句子一起練英文', url: new URL('./', location.href).href };
  const shareRow = () => `<div class="share-row"><button class="btn share" data-share>🔗 分享這個網站</button><span class="share-msg muted" role="status" aria-live="polite"></span></div>`;
  function share(b) {
    const msg = b.parentNode.querySelector('.share-msg'), say = t => { if (msg) msg.textContent = t; };
    const copy = () => {
      const done = () => say('已複製連結 ✓ 可以貼給朋友了');
      const legacy = () => {
        const ta = document.createElement('textarea'); let ok = false;
        ta.value = SHARE.url; ta.setAttribute('readonly', ''); ta.setAttribute('data-copy-ok', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        ta.remove();
        if (ok) done(); else say('沒辦法自動複製，請長按複製這個網址：' + SHARE.url);
      };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(SHARE.url).then(done, legacy); return; } } catch (e) { }
      legacy();
    };
    say('');
    if (!navigator.share) return copy();
    try { Promise.resolve(navigator.share({ title: SHARE.title, text: SHARE.text, url: SHARE.url })).catch(err => { if (!err || err.name !== 'AbortError') copy(); }); } catch (e) { copy(); }
  }

  // 2026-12-03 拿掉「👍 學會了」按鈕和它的小測驗（E.gate 留在 engine.js，smoke 還在測題型與門檻）：學會改成自動（上面 autoLearn）
  // 練習這組：只出還沒學會（答對不到 2 次）的題（打字題最後）；答錯會排回後面直到答對；中途離開進度照樣保留
  function startDrill(itemId, back) {
    if (!authOK('practice')) return;
    const list = E.drill(itemId, E.old);
    if (!list.length) return;
    if (!quotaOK('english', () => startDrill(itemId, back))) return;
    Q = { list, i: 0, answers: [], answered: false, cfg: null, graduated: 0, result: null, drill: { itemId, back: back || '#learn' } };
    go('#quiz');
  }
  // 做過幾次（kids-lock.js）：句型／片語「隨機練 10 題」各等級做滿 2 回（≥80%）就鎖，帶去下一個等級（進階不鎖）
  const lvMark = k => { try { const t = window.KidsLock ? KidsLock.badgeText(KidsLock.state(k)) : ''; return t ? ' ' + t : ''; } catch (e) { return ''; } };
  function tierLocked(cfg) {
    const KL = window.KidsLock; if (!cfg || !cfg.lk || !KL) return false;
    const st = KL.state(cfg.lk); if (!st.locked) return false;
    const pat = /^pat:/.test(cfg.lk), back = pat ? '#learn/patterns' : '#learn/phrases';
    app.innerHTML = top(pat ? '句型' : '片語', '#s/english/learn') + `<div class="kl-inline">${KL.cardHtml(st, { go: 1, noBack: 1, local: 1 })}</div>`;
    KL.bindGo(app, st, { go: nx => { const lv = nx.key.split(':')[1]; if (pat) PLV.lv = lv; else PHF.lv = lv; go(back); }, retry: () => startQuiz(cfg) });
    window.scrollTo(0, 0);
    return true;
  }
  function startQuiz(cfg) {
    if (cfg && GO.from) cfg.from = GO.from;
    if (cfg && cfg.tb) return startTb(cfg.tb, cfg.mode, cfg.back, cfg.oral, cfg.kind); // 課本專屬題／考試「再一次」：重新隨機組題（kind：國一會考小考／段考模擬）
    if (cfg && cfg.listen) return startListen(true, cfg.ids);   // 🎧 聽力「再練一次」＝今天這 20 題再聽一次；ids＝只練答錯的
    if (tierLocked(cfg)) return;
    if (!authOK('practice')) return;
    const list = E.round(cfg); // 抽題＋打字保底（每回最後至少 3 題打字、含 2 題中翻英；2026-10-25）
    if (!list.length) { alert('沒有符合條件的題目，換個選擇試試看！'); return; }
    if (!quotaOK('english', () => startQuiz(cfg))) return;
    Q = { list, i: 0, answers: [], answered: false, cfg, graduated: 0, result: null };
    go('#quiz');
  }

  // ---------- 首頁（2026-12-02 新地圖）----------
  // 第一層只有 5 個大按鈕：🎯 今天要做的（#assist，assistant-ui.js；沒登入＝#hs-guest）、📸 拍照批改、⭐ 我今天完成了哪些（#day）、📕 我的錯題本、📚 全部科目（#all 學習島）；角落 🎮 遊樂園、👪 家長區
  const PHOTO_ON = false;   // 📸 拍照批改：上線時改成 true，首頁就會出現（入口 grading/index.html）
  const big = (id, cls, href, ic, t, d, tag) => `<a class="big-tile ${cls}" id="${id}" href="${href}"><span class="ti">${ic}</span><span><b>${t}</b><small>${d}</small>${tag ? `<span class="tag">${tag}</span>` : ''}</span></a>`;
  // ⭐ 我今天完成了哪些學習和練習（12-26）：首頁 → #day、家長區 → #parent/day，同一個畫面（kids-daily.js dayHtml），網址後面可帶日子 /YYMMDD
  const dayTile = (id, href, st) => big(id, 'c1', href, KI('star', '⭐'), '我今天完成了哪些學習和練習', (st || '') + '也可以選以前的日子來看', '');
  function pDay(day) { app.innerHTML = top(KI('star', '⭐') + ' 完成了哪些學習和練習', '#home') + (window.KidsDaily ? KidsDaily.dayHtml(day) : ''); if (window.KidsDaily) KidsDaily.bindDay(app, '#day'); }
  function pHome() {
    const side = $('#home-side'), guest = $('#hs-guest'), corner = $('#home-corner'); if (!side) return;
    const A = window.KidsAuth, inn = !!(A && A.configured() && A.isLoggedIn()), KM = window.KidsMistakes;
    guest.hidden = inn || !A || !A.configured();
    guest.innerHTML = guest.hidden ? '' : `<h2>🎯 今天要做什麼？</h2><p>登入後，這裡會有今天的清單：英文、數學、閱讀、歷史、地理，做完自動打勾。</p><a class="btn primary big" href="${esc(A.loginUrl(location.href))}">🔑 去登入</a>`;
    let due = 0, mk = islIds().length;   // 🏝️ 首頁＝主年級的島：題數照島算（同錯題本）
    try { if (KM) { due = KM.due('social', '', true).length + KM.due('science', '', true).length; mk += KM.SUBJ.reduce((n, k) => n + KM.count(k, '', true), 0); } } catch (e) { }
    side.innerHTML = big('ht-photo', 'c2', 'grading/index.html', KI('camera', '📸'), '拍照批改', '拍考卷，馬上知道錯在哪', '').replace('<a ', PHOTO_ON ? '<a ' : '<a hidden ')
      + dayTile('ht-day', '#day')
      + big('ht-mistakes', 'c3', 'mistakes.html', KI('mistakes', '📕'), '我的錯題本', '同一題連續答對 3 次就消失', due ? `今天要複習 ${due} 題` : mk ? `現在有 ${mk} 題` : '目前沒有錯題 🎉')
      + big('ht-all', 'c4', window.KidsGrades ? '#island/' + KidsGrades.mainIsland() : '#island', KI('books', '📚'), '全部科目', window.KidsGrades ? KidsGrades.tileText() : '國語・數學・英文<br>社會・自然・探索', '🏝️ 學習島');
    side.classList.toggle('n2', PHOTO_ON);   // 直向 iPad：三顆排一排三個，四顆排兩排
    if (window.KidsGrades && !inn) KidsGrades.pick();   // 🎓 沒登入、第一次打開：「你讀幾年級？」（GRADE_SWITCH_SPEC §2-4）
    const KG = window.KidsGrades, isl5 = !KG || KG.mainIsland() === 'g5';
    const games = ((window.KidsActs || {}).game || []).filter(g => isl5 || g.id !== 'scratch-td').map(g => `<a class="btn" href="${esc(g.href || '#s/game/' + g.id)}">${/^</.test(g.icon || '') ? '🎮' : g.icon} ${esc(g.title)}</a>`).join('');
    const park = isl5 || KG.lock();   // 12-04 Yoda：遊樂園只放五六年級島 → 主年級國一、國二的首頁不放入口；12-27 鎖定年級的國中帳號換不了島 → 首頁給遊樂園（不含 Scratch 塔防）
    corner.innerHTML = (park ? `<details class="park" id="hc-park"><summary class="btn">${KI('game', '🎮')} 遊樂園</summary><div class="park-in">${games}</div></details>` : '') + `<a class="btn" id="hs-theme" href="#theme">${KI('palette', '🎨')} 換風格</a><a class="btn" id="hs-parent" href="#parent">${KI('parent', '👪')} 家長區 ${KI('lock', '🔒')}</a>`;
    if (window.KidsInstall) KidsInstall.mount(corner);   // 📲 安裝到主畫面（install-app.js；已安裝或用 App 打開就不出現）
  }

  // ---------- 學習 ----------
  const LF = { tag: '', src: '', q: '', page: 0 };
  const PAGE = 40; // 單字卡一頁 40 張（1200 字一次全畫，iPad 會卡）
  // 2026-11-23 單字卡（家長定）：孩子不選等級、來源。路徑＝等級 2 → 3 → 進階（國中，含 words-8 新字），沒學會的在前；等級 1 下架（紀錄都留著）
  // 家長頁可以指定範圍（S.settings.wordScope：''＝自動、'tb'＝課本、'lv:1|2|3|4'＝單一等級、'src:<來源>'）；#learn/words/<來源>（全民英檢準備區連結）這一次只看那個來源
  // 2026-11-24 自動＝等級 2、3、國中三級交錯（3:2:1），不再整個 lv2 背完才到 lv3；最高到國中（lv4）
  // 2026-12-04 年級島：實際範圍＝島 ∩ 家長範圍（wordScope 全站一個值，不新增 key）；'*'＝不分年級（不看島）。z＝島（KE.island()），加 r／x＝複習／延伸（不進自動出題）
  // 家長範圍在這座島是 0 字 → 先照島出（islandScope），家長的設定不改
  const wordScope = () => S.settings.wordScope || '';
  const pathWords = (scope, z) => D.words.filter(w => KE.wordScopeOk(scope == null ? wordScope() : scope, w, z == null ? KE.island() : z));
  const islandScope = () => { const s = wordScope(); return s && s !== '*' && !pathWords(s).length ? '' : s; };
  // 'lv:1' 只有五六年級島有字（國一、國二主區沒有等級 1 → scopeCard 藏 0 字選項；存著這個值時 islandScope 先照島出）
  const SCOPE_LV = { 'lv:1': '只背等級 1', 'lv:2': '只背等級 2', 'lv:3': '只背等級 3', 'lv:4': '只背國中（lv4）' };
  const scopeName = sc => !sc ? '自動（照目前的島，由易到難）' : sc === '*' ? '不分年級（全部的字）' : sc === 'tb' ? '課本單元的字' : SCOPE_LV[sc] || srcLabel(sc.slice(4));
  const ZONE_NAME = { '': '新字', r: '複習', x: '延伸' };
  let GO = {};   // /go 按下練習鍵的那一刻：from＝作答頁左上箭頭回哪裡、tag＝只練這個主題
  const DAY_BTN = { words: '#pw', patterns: '#pgo', phrases: '#phgo' };
  // #learn/words/go（patterns、phrases 同）：首頁「接著做」「去練」直接出題＝清掉上次的篩選、按這頁自己的練習鍵；網址先換回這頁，按上一頁不會又開始（同 #mistakes/go）
  // #learn/words/go/food：只練這個主題（kids_daily_range 單元 id words:food 的後半）；沒有這個主題＝照原本的挑法
  function pLearn(sub, sub2) {
    if (sub2 === 'go' && DAY_BTN[sub]) {
      const tag = rendered.split('/')[3] || '';
      Object.assign(LF, { tag: '', src: '', q: '', page: 0, z: '' }); Object.assign(PHF, { lv: '', tag: '', z: '' }); PLV.lv = ''; LS[sub] = '';
      rendered = '#learn/' + sub; history.replaceState(null, '', rendered); pLearn(sub);
      const b = $(DAY_BTN[sub]); GO = { from: /^#(island|s\/)/.test(cameFrom) ? cameFrom : '#home', tag }; if (b) b.click(); GO = {};
      return;
    }
    if (sub === 'words') return pWords(sub2);   // #learn/words/<來源>：從全民英檢準備區直接開某個來源（moe1200、moe800、gept1）
    if (sub === 'roots') return pRoots();
    if (sub === 'grammar') return pGrammar();
    if (sub === 'patterns') return pPatterns();
    if (sub === 'phrases') return pPhrases();
    go('#s/english/learn');   // 學習選單改在英文科頁「📖 學」
  }
  function pWords(src) {
    const srcs = E.sources();
    if (src && srcs.includes(src) && LF.src !== src) Object.assign(LF, { tag: '', q: '', page: 0 });
    LF.src = src && srcs.includes(src) ? src : '';
    // 年級島：新字／複習／延伸分頁（這座島有的才列）；英檢準備區連進來（LF.src）、不分年級（'*'）不看島
    const isl = LF.src ? '' : KE.island(), zs = LF.src || wordScope() === '*' ? [''] : ['', 'r', 'x'].filter(s => !s || D.words.some(w => KE.wordInPath(w, isl + s)));
    if (!zs.includes(LF.z)) LF.z = '';
    const z = isl + (LF.z || ''), sc0 = LF.src ? 'src:' + LF.src : wordScope();
    let scope = sc0, all = pathWords(scope, z);
    if (!LF.src && scope && !all.length) { scope = ''; all = pathWords('', z); }   // 家長範圍在這一區是 0 字：先照島出
    const tags = [...new Set(all.flatMap(w => w.tags || []))];
    const note = LF.src ? `📚 只看「${esc(srcLabel(LF.src))}」<a href="#learn/words">看全部單字</a>` : scope !== sc0 ? `📚 這座島沒有「${esc(scopeName(sc0))}」的字，先照島出` : scope ? `📚 爸爸媽媽設定的範圍：${esc(scopeName(scope))}` : '';
    app.innerHTML = top('單字卡', '#s/english/learn') + (zs.length > 1 ? radios('wz', zs.map(s => [s, ZONE_NAME[s]]), LF.z || '') : '') + `<div class="filters">
      <input id="fq" class="search" type="search" placeholder="🔍 搜尋英文或中文" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="搜尋單字">
      <select id="ftag" aria-label="主題"><option value="">全部主題</option>${tags.map(t => `<option value="${esc(t)}">${esc(KE.TAGS[t] || t)}</option>`).join('')}</select>
      <button class="btn primary" id="pw">🎯 練這些字</button><button class="btn" id="ps" ${canSpeak ? '' : 'disabled'} title="${canSpeak ? '用說的練這些字' : NO_SPEAK_MSG}">🎤 說說看</button></div>${canSpeak ? '' : `<p class="muted" id="psno">🎤 ${NO_SPEAK_MSG}</p>`}${note ? `<p class="muted" id="wscope-note">${note}</p>` : ''}${lfBar('words')}<p class="muted" id="wn"></p><div class="cards" id="wl"></div><div class="pager" id="wp"></div>`;
    const qOk = w => { const q = LF.q.trim().toLowerCase(); return !q || w.w.toLowerCase().includes(q) || w.zh.includes(LF.q.trim()); };
    // 卡片照 lv2:lv3:lv4 = 3:2:1 交錯排（KE.lvWeave）；按了「學會了」的卡留在原位（不會一按就跳到最後一頁），要只看沒學會的用上面的「未學會」
    const pick = () => KE.lvWeave(all.filter(w => (!LF.tag || (w.tags || []).includes(LF.tag)) && qOk(w) && lfPass('words', KE.wordItemId(w))), 0, KE.zoneCycle(z));
    // 🎯／🎤：照順序取前 10 個還有新題（學過不到 2 次）的字，由易到難；都學過了就用前 10 個；一回一個字最多一題（oneWord）
    const fresh = () => { let L = pick(); const t = L.filter(w => ((w.tags || [])[0] || 'other') === GO.tag); if (t.length) L = t; const f = L.filter(w => !isL(KE.wordItemId(w)) && ['listen', 'zh2en', 'en2zh', 'spell', 'type'].some(t => !E.old.has(`w:${KE.wordKey(w)}:${t}`))); return (f.length ? f : L).slice(0, 10); };
    const draw = () => {
      const L = pick(), pages = Math.max(1, Math.ceil(L.length / PAGE));
      LF.page = Math.min(LF.page, pages - 1);
      const show = L.slice(LF.page * PAGE, LF.page * PAGE + PAGE);
      $('#wn').textContent = `這裡有 ${L.length} 個字${pages > 1 ? `（第 ${LF.page + 1}／${pages} 頁）` : ''}，點英文就會唸`;
      $('#wl').innerHTML = show.map(w => `<div class="card word ${isL(KE.wordItemId(w)) ? 'is-learned' : ''}"><div class="w en say syl">${esc(w.w)}</div><div class="ipa">${esc(w.ipa)} <span class="pos">${esc(KE.POS[w.pos] || w.pos)}</span></div><div class="zh">${esc(w.zh)}</div>${w.ex ? `<div class="ex en say">${esc(w.ex)}</div><div class="exzh">${esc(w.exZh || '')}</div>` : ''}${learnUI(KE.wordItemId(w))}</div>`).join('');
      $('#wp').innerHTML = pages > 1 ? `<button class="btn" data-pg="-1" ${LF.page ? '' : 'disabled'}>⬅️ 上一頁</button><span>${LF.page + 1} / ${pages}</span><button class="btn" data-pg="1" ${LF.page < pages - 1 ? '' : 'disabled'}>下一頁 ➡️</button>` : '';
      $$('#wp [data-pg]').forEach(b => b.onclick = () => { LF.page += +b.dataset.pg; draw(); window.scrollTo(0, 0); });
    };
    $$('input[name="wz"]').forEach(el => el.onchange = () => { LF.z = el.value; LF.page = 0; pWords(LF.src); });
    const ft = $('#ftag'); if (!tags.includes(LF.tag)) LF.tag = ''; ft.value = LF.tag; ft.onchange = () => { LF.tag = ft.value; LF.page = 0; draw(); };
    const fq = $('#fq'); let qt = null; fq.value = LF.q; fq.oninput = () => { clearTimeout(qt); qt = setTimeout(() => { if (!fq.isConnected) return; /* 0.2 秒內已切頁：舊搜尋框不在畫面上，略過 */ LF.q = fq.value; LF.page = 0; draw(); }, 200); };
    $('#pw').onclick = () => { const ids = fresh().flatMap(w => ['listen', 'zh2en', 'en2zh', 'spell', 'type'].map(t => `w:${KE.wordKey(w)}:${t}`)); startQuiz({ ids, count: 10, mode: 'words', oneWord: true }); };
    $('#ps').onclick = () => { if (!canSpeak) return; startQuiz({ ids: fresh().map(w => `w:${KE.wordKey(w)}:speak`), count: 10, mode: 'speak', allowSpeak: true, oneWord: true }); };
    bindLf('words', '單字', all.map(KE.wordItemId), draw);   // 分母＝目前島這一區的字數
  }
  // 2026-12-04 年級島：字根、文法只列目前這座島的（KE.grIsland，表在 data/en-grade-map-gr.js）；文法另列前面年級學過的「🔁 複習」。四區不上章節鎖
  const enIsl = () => KE.island() || 'g5';
  function pRoots() {
    const isl = enIsl(), RS = D.roots.filter(r => KE.grIsland('roots', KE.rootKey(r)) === isl);
    app.innerHTML = top('字根字首', '#s/english/learn') + `<p class="muted">把長長的單字拆開，就像拼樂高一樣！</p><button class="btn primary" data-act="pr">🎯 練字根字首</button>${lfBar('roots')}<div class="cards" id="rl"></div>`;
    const draw = () => {
      $('#rl').innerHTML = RS.filter(r => lfPass('roots', KE.rootItemId(r))).map(r => `<div class="card root ${isL(KE.rootItemId(r)) ? 'is-learned' : ''}"><div class="rh"><b class="en">${esc(r.p)}</b><span class="tag">${KE.ROOT_T[r.t]}</span></div><div class="rm">＝ ${esc(r.m)}</div><ul>${r.words.map(w => `<li><span class="en say" data-say="${esc(w.w)}">${w.parts.map(esc).join(' <i>+</i> ')} ＝ <b class="syl">${esc(w.w)}</b></span> <span class="zh">${esc(w.zh)}</span></li>`).join('')}</ul>${learnUI(KE.rootItemId(r))}</div>`).join('');
    };
    $('[data-act="pr"]').onclick = () => startQuiz({ ids: RS.flatMap(r => E.sets[KE.rootItemId(r)] || []).filter(id => E.byId[id] && !E.byId[id].setOnly), count: 10, mode: 'roots' });
    bindLf('roots', '字根', RS.map(KE.rootItemId), draw);
  }
  function pGrammar() {
    const isl = enIsl(), M = (window.EN_GRADE_MAP || {}).grammar || {}, dp = M.deeper || {}, gOf = id => D.grammar.find(g => g.id === id);
    const GS = D.grammar.filter(g => KE.grIsland('grammar', g.id) === isl), rev = ((M.review || {})[isl] || []).map(gOf).filter(Boolean);
    app.innerHTML = top('文法', '#s/english/learn') + `${lfBar('grammar')}<div id="gl"></div><div id="grv"></div>`;
    const draw = () => {
      const open = new Set($$('#gl details[open]').map(d => d.dataset.id));
      $('#gl').innerHTML = GS.filter(g => lfPass('grammar', KE.grammarItemId(g))).map(g => `<details class="card gram ${isL(KE.grammarItemId(g)) ? 'is-learned' : ''}" data-id="${esc(g.id)}" ${open.has(g.id) ? 'open' : ''}><summary><b>${isL(KE.grammarItemId(g)) ? '⭐ ' : ''}${gOf(dp[g.id]) ? '<span class="tag">加深</span> ' : ''}${esc(g.title)}</b></summary>${gOf(dp[g.id]) ? `<p class="muted">接續「${esc(gOf(dp[g.id]).title)}」，再往下學一層</p>` : ''}<ul class="rules">${g.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul><div class="exs">${g.ex.map(e => `<div><span class="en say">${esc(e.en)}</span><small>${esc(e.zh)}</small></div>`).join('')}</div><div class="row wrap"><button class="btn primary" data-g="${esc(g.id)}">🎯 練這個文法</button>${learnUI(KE.grammarItemId(g))}</div></details>`).join('');
      $('#grv').innerHTML = rev.length ? `<section class="card" id="grev"><h2>🔁 複習（前面年級學過的）</h2><div class="row wrap">${rev.map(g => `<button class="btn" data-g="${esc(g.id)}">${isL(KE.grammarItemId(g)) ? '⭐ ' : ''}🎯 ${esc(g.title)}</button>`).join('')}</div></section>` : '';
      $$('[data-g]').forEach(b => b.onclick = () => startQuiz({ modules: ['grammar'], topics: ['grammar:' + b.dataset.g], count: 10, allowSpeak: canSpeak, mode: 'grammar' }));
    };
    bindLf('grammar', '文法', GS.map(KE.grammarItemId), draw);
  }
  // ---------- 片語 ----------
  // 2026-12-04 年級島：只列這座島的片語（KE.phraseIn）；國一、國二多一個「課本複習」分頁（不進自動出題）；等級單選變成島內再篩
  const PHF = { lv: '', tag: '', z: '' };
  function pPhrases() {
    const isl = KE.island(), zs = ['', 'r'].filter(s => !s || D.phrases.some(p => KE.phraseIn(p, isl + s)));
    if (!zs.includes(PHF.z)) PHF.z = '';
    const phz = isl + PHF.z, mine = D.phrases.filter(p => KE.phraseIn(p, phz)), lvs = [1, 2, 3].filter(l => mine.some(p => p.lv === l));
    if (PHF.lv && !lvs.includes(+PHF.lv)) PHF.lv = '';
    const tags = [...new Set(mine.map(p => p.tag))];
    app.innerHTML = top('片語', '#s/english/learn') + (zs.length > 1 ? radios('phz', [['', '新片語'], ['r', '課本複習']], PHF.z) : '') + `${radios('phlv', [['', '全部等級']].concat(lvs.map(l => [String(l), KE.PHRASE_LV[l]])), PHF.lv)}
      <div class="filters"><select id="phtag" aria-label="類別"><option value="">全部類別</option>${tags.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select></div>
      <button class="btn primary big" id="phgo">🎯 隨機練 10 題片語</button><p class="muted">今日清單的片語題：照上面選的等級、類別出題</p>
      ${lfBar('phrases')}<p class="muted" id="phn"></p><div class="cards" id="phl"></div>`;
    // 今日清單「片語」的入口：一回 10 題（mode practice＝學習幣白名單裡的一般練習；不出 🎤，iPad 上比較順）
    // 12-04 年級島：英文四區（單字、片語、文法、字根字首）不上章節鎖、不數練習輪數＝不帶 lk（句型照舊帶 pat:）
    $('#phgo').onclick = () => startQuiz({ modules: ['phrases'], topics: [...new Set(mine.filter(p => (!PHF.lv || String(p.lv) === PHF.lv) && (!PHF.tag || p.tag === PHF.tag)).map(p => 'phrases:' + p.lv + '|' + p.tag))], phz, count: 10, allowSpeak: false, mode: 'practice' });
    const draw = () => {
      const L = mine.filter(p => (!PHF.lv || String(p.lv) === PHF.lv) && (!PHF.tag || p.tag === PHF.tag) && lfPass('phrases', KE.phraseItemId(p)));
      $('#phn').textContent = `這裡有 ${L.length} 個片語，點英文就會唸`;
      $('#phl').innerHTML = L.map(p => `<div class="card word phrase ${isL(KE.phraseItemId(p)) ? 'is-learned' : ''}"><span class="lvb lv${p.lv}">${KE.PHRASE_LV[p.lv]}</span> <span class="tag">${esc(p.tag)}</span><div class="w en say syl">${esc(p.p)}</div><div class="zh">${esc(p.zh)}</div><div class="ex en say">${esc(p.ex)}</div><div class="exzh">${esc(p.exZh)}</div>${learnUI(KE.phraseItemId(p))}</div>`).join('');
    };
    $$('input[name="phlv"]').forEach(el => el.onchange = () => { PHF.lv = el.value; draw(); });
    $$('input[name="phz"]').forEach(el => el.onchange = () => { PHF.z = el.value; pPhrases(); });
    const t = $('#phtag'); if (!tags.includes(PHF.tag)) PHF.tag = ''; t.value = PHF.tag; t.onchange = () => { PHF.tag = t.value; draw(); };
    bindLf('phrases', '片語', mine.map(KE.phraseItemId), draw);
  }
  // 練習設定的主題勾選：有分組（句型的簡單／基本／進階）就分組顯示
  function topicChecks(m, L) {
    const ck = t => `<label class="ck sm"><input type="checkbox" name="top" value="${esc(t.key)}" ${L.offT.includes(t.key) ? '' : 'checked'}> ${esc(t.label)}</label>`;
    const ts = E.topics(m), groups = [...new Set(ts.map(t => t.group).filter(Boolean))];
    if (!groups.length) return `<div class="wrap">${ts.map(ck).join('')}</div>`;
    return groups.map(g => `<div class="tgroup"><b>${esc(g)}</b><div class="wrap">${ts.filter(t => t.group === g).map(ck).join('')}</div></div>`).join('');
  }
  const PLV = { lv: '' };
  function pPatterns() {
    app.innerHTML = top('句型', '#s/english/learn') + `${radios('plv', [['', '全部等級'], ['1', '簡單' + lvMark('pat:1')], ['2', '基本' + lvMark('pat:2')], ['3', '進階' + lvMark('pat:3')]], PLV.lv)}<button class="btn primary big" id="pgo">🎯 隨機練 10 題句型</button><p class="muted">今日清單的句型題：照上面選的等級出題</p>${lfBar('patterns')}<div class="cards" id="pl"></div>`;
    const lvOf = p => p.lv || 2;
    // 今日清單「句型」的入口：一回 10 題（不出 🎤）
    $('#pgo').onclick = () => startQuiz({ modules: ['patterns'], topics: D.patterns.filter(p => !PLV.lv || String(lvOf(p)) === PLV.lv).map(p => 'patterns:' + p.id), count: 10, allowSpeak: false, mode: 'patterns', lk: PLV.lv ? 'pat:' + PLV.lv : '' });
    const draw = () => {
      $('#pl').innerHTML = D.patterns.slice().sort((a, b) => lvOf(a) - lvOf(b)).filter(p => (!PLV.lv || String(lvOf(p)) === PLV.lv) && lfPass('patterns', KE.patternItemId(p))).map(p => `<div class="card pat ${isL(KE.patternItemId(p)) ? 'is-learned' : ''}"><span class="lvb lv${lvOf(p)}">${KE.PATTERN_LV[lvOf(p)]}</span><div class="ph en say">${esc(p.pattern)}</div><div class="zh">${esc(p.zh)}</div><div class="exs">${p.ex.map(e => `<div><span class="en say">${esc(e.en)}</span><small>${esc(e.zh)}</small></div>`).join('')}</div><div class="row wrap"><button class="btn primary" data-p="${esc(p.id)}">🎯 練這個句型</button>${learnUI(KE.patternItemId(p))}</div></div>`).join('');
      $$('[data-p]').forEach(b => b.onclick = () => startQuiz({ modules: ['patterns'], topics: ['patterns:' + b.dataset.p], count: 10, allowSpeak: canSpeak, mode: 'patterns' }));
    };
    $$('input[name="plv"]').forEach(el => el.onchange = () => { PLV.lv = el.value; draw(); });
    bindLf('patterns', '句型', D.patterns.map(KE.patternItemId), draw); // 進度一律算全部句型
  }

  // ---------- 📘 課本進度（2026-10-18）：#tb → 單元卡；#tb/<單元>/<learn|practice|test> ----------
  // 單字、句型、文法沿用原本資料（tb 標記）；教學免登入，練習／考試要登入
  const TB_TABS = [['learn', '📖 教學'], ['practice', '✏️ 練習'], ['test', '📝 考試']];
  const sayBtn = (t, label) => `<button type="button" class="btn icon tbsnd say" data-say="${esc(t)}" aria-label="${esc(label || '唸：' + t)}">🔊</button>`;
  // 整段對話照順序唸（不打斷彼此）
  function speakAll(texts) {
    if (!synth || !texts.length) return;
    try {
      unlocked = true; synth.cancel();
      const v = pickVoice();
      texts.forEach(t => { const u = new SpeechSynthesisUtterance(t); if (v) u.voice = v; u.lang = v ? v.lang : S.settings.accent; u.rate = KE.clampRate(S.settings.rate); synth.speak(u); });
    } catch (e) { }
  }
  // 🎧 國一聽力（G7_ENGLISH_SPEC §7）：q.parts 照說話的人用 gept/gept-tts.js 男女聲；times 次、中間停 2 秒。換題時 hearStop() 讓還沒念的都不念
  let hearTok = 0;
  function hearStop() { hearTok++; if (window.GeptTTS) GeptTTS.stop(); }
  function hear(q, times, rate) {   // rate：🐢 慢慢念（聽力每日 20 題）；不給＝設定的語速
    const G = window.GeptTTS, parts = q.parts || [{ t: q.speakText, spk: 'N' }], my = ++hearTok;
    if (!G) return speakAll([].concat(...Array(times).fill(parts.map(p => p.t))));
    G.stop(); G.setRate(KE.clampRate(rate || S.settings.rate)); unlocked = true;
    let p = G.play(parts, 1);
    for (let i = 1; i < times; i++) p = p.then(ok => ok && my === hearTok && G.wait(2000).then(() => my === hearTok && G.play(parts, 1)));
  }
  // 國一課本（登記檔 grades/j1-english.js）：ready:false 前不對使用者顯示（直接打網址也擋）；段考模擬範圍讀 data/textbook-g7.js 的 G7.MOCKS
  const tbTrack = id => (window.KidsGrades ? KidsGrades.trackOf('english', 'tb:' + id) : 'G5');
  const tbHidden = id => { const t = tbTrack(id); return !!t && t !== 'G5' && !KidsGrades.ready('english', t); };
  const tbBlock = id => { if (kgOk('tb:' + id)) return false; app.innerHTML = KidsGrades.blockHtml(); return true; };   // 網址指到別的年級的課：說明＋回首頁
  const MOCKS = () => (window.G7 && G7.MOCKS) || [];
  // 國一英文 done.tb（單元測驗＋段考模擬的最高分，15＋6 筆、最壞約 1.2 KB）：2026-12-03 起接國中分區 jen（原本待接國中分區、只存本機）。
  // 有 window.KidsJH（sync.js）→ KidsJH.put 寫進 kids_done.tb（走 KidsDone.record：做過幾次、單元完成橫幅、排同步照舊；同步時搬到分區、不佔主文件），
  // completion.js／kids-lock.js 直接讀得到。沒有 KidsJH（舊版 sync.js）→ 退回原本只存本機 ke_settings.j1done（格式＝kids_done 的 tb 節）。
  function j1DoneRecord(key, pct) {
    try { const JH = window.KidsJH; if (JH && JH.put && JH.put('en', 'tb', key, pct)) return; } catch (e) { }
    try { const KC = window.KidsCompletion; if (!KC) return; const cur = load('ke_settings', {}) || {}; cur.j1done = { tb: KC.record(cur.j1done || {}, 'tb', key, pct, Date.now()).tb }; save('ke_settings', cur); S.settings.j1done = cur.j1done; } catch (e) { /* 私密模式／空間不足：記不住而已 */ }
  }
  const j1DoneLocal = () => (((load('ke_settings', {}) || {}).j1done || {}).tb || {});
  const j1Note = () => (window.KidsJH ? '最高分記在學習紀錄（有開同步會跟著到別台）。' : '最高分記在這台裝置。');
  const j1Done = () => { try { if (window.KidsJH && KidsJH.get) return KidsJH.get('en', 'tb'); } catch (e) { } return j1DoneLocal(); };
  // 搬家（每次載入跑一次）：EN0 先前只存本機的 ke_settings.j1done 併進 kids_done。KidsJH.adopt 只吃頂層 localStorage key、這裡是 ke_settings 裡的巢狀欄位 → 逐筆 put；
  // 只補「還沒有或分數較低」的，重整不會一直重記（put 會加做過幾次）；舊資料不刪。shortcut: put 只帶 best，該筆的 last／at 變成這次搬家，只影響「最近一次」
  (function j1Adopt() {
    try { const JH = window.KidsJH; if (!JH || !JH.put || !JH.get) return; const old = j1DoneLocal(), cur = JH.get('en', 'tb');
      Object.keys(old).forEach(k => { const o = old[k]; if (o && o.best != null && !(cur[k] && cur[k].best >= o.best)) JH.put('en', 'tb', k, o.best); }); } catch (e) { }
  })();
  const mockName = M => `段考模擬 ${M.id.slice(-1)}（${M.units.map(x => (x === '*' ? '全冊複習' : 'U' + ((E.tbUnit(x) || {}).no != null ? E.tbUnit(x).no : x.slice(-1)))).join('、')}）`;
  const tbName = c => { const M = c.kind === 'mock' && MOCKS().find(m => m.id === c.tb); return M ? `${M.book} ${mockName(M)}` : ((E.tbUnit(c.tb) || {}).title || '') + (c.kind === 'kaokao' ? '・🏁 會考風格小考' : ''); };
  function pTb(sub, tab) {
    const M = MOCKS().find(m => m.id === sub);
    if (sub && tbBlock(M ? M.units[0] : sub)) return;
    if (M) return tbMockPage(M);
    const u = sub && E.tbUnit(sub);
    if (!u || tbHidden(u.id)) return go('#s/english/learn');   // 課本單元卡改在英文科頁（學／練／考三個分頁都依冊列出）
    if (!TB_TABS.some(t => t[0] === tab)) tab = 'learn';
    // 做過幾次（kids-lock.js，12-03 新規則）：這一課這一輪練滿 2 次就鎖（教學、單字卡、練習都不進；📝 考試照樣能考），帶去同一冊還沒滿的課；直接打網址（#tb/<單元>/…）也一樣
    const lk = window.KidsLock && KidsLock.state('tb:' + u.id);
    if (lk && lk.locked && tab !== 'test') { const lo = { local: 1, noBack: 1, alt: [{ label: '📝 去做單元測驗', fn: () => go('#tb/' + u.id + '/test') }].concat(u.write ? [{ label: '✍️ 完整句子書寫', fn: () => startTb(u.id, 'write', rendered) }] : []), retry: render }; app.innerHTML = top(esc(u.title), '#s/english/learn') + `<div class="kl-inline">${KidsLock.cardHtml(lk, lo)}</div>`; KidsLock.bindGo(app, lk, lo); return; }
    app.innerHTML = top(esc(u.title), '#s/english/' + tab) + `<div id="kdb" hidden></div><p class="tb-theme"><span class="en say">${esc(u.theme)}</span> <small>${esc(u.themeZh || '')}</small>${u.draft ? '<br><small class="tb-draft">依學校課程計畫整理，以學校課本為準</small>' : ''}</p>
      <nav class="tb-tabs" role="tablist">${TB_TABS.map(([k, t]) => `<button type="button" role="tab" class="tb-tab${k === tab ? ' on' : ''}" aria-selected="${k === tab}" data-go="#tb/${esc(u.id)}/${k}">${t}</button>`).join('')}</nav><div id="tbbody"></div>`;
    if (window.KidsDone) KidsDone.mount($('#kdb'), 'tb:' + u.id, { title: '' });   // 頁首：這個單元學完了沒（completion.js 判定）
    const body = $('#tbbody');
    if (tab === 'learn') return tbLearn(u, body);
    if (tab === 'practice') return tbPractice(u, body);
    return tbTest(u, body);
  }
  // 📝 國一段考模擬開考頁（英文科頁「考」分頁的入口 #tb/<G7.MOCKS 的 id>/test）
  function tbMockPage(M) {
    if (tbHidden(M.units[0])) return go('#s/english/test');
    const r = j1Done()[M.id], best = r ? r.best : null;
    app.innerHTML = top(`📝 ${esc(M.book)} ${esc(mockName(M))}`, '#s/english/test') + `<section class="card" id="tbmock1"><h2>📝 ${esc(M.book)}段考模擬</h2><ul class="rules">${tbTrack(M.units[0]) === 'J2' ? `<li>範圍＝翰林第${'一二三'.charAt(+M.id.slice(-1) - 1)}次段考範圍。</li>` : ''}<li>共 30 題：聽力 10、閱讀 18、中翻英 2，題目從範圍單元抽，每次重抽。</li><li>聽力每題自動播 2 次、不能重播；考試中不給提示，全部答完才看分數。</li><li>${j1Note()}</li></ul>${best != null ? `<p>目前最高分：<b>${best}</b> 分</p>` : ''}<button class="btn primary big" id="tbmockgo">📝 開始段考模擬</button></section>`;
    $('#tbmockgo').onclick = () => startTb(M.id, 'test', rendered, false, 'mock');
  }
  function tbLearn(u, body) {
    const it = E.tbItems(u.id), wBy = new Map(it.words.map(w => [KE.wordKey(w), w])), phBy = new Map(it.phrases.map(p => [p.id, p]));
    const card = (en, ipa, zh, pl) => `<div class="card tbw"><div class="tbw-h"><span class="w en say syl">${esc(en)}</span>${sayBtn(en)}</div><div class="ipa">${esc(ipa || '')}</div><div class="zh">${esc(zh)}</div>${pl ? `<div class="tbw-pl">複數：<span class="en say">${esc(pl)}</span></div>` : ''}</div>`;
    const words = u.groups.map(g => `<h3 class="tb-h3">${g.icon} ${esc(g.title)}</h3><div class="tb-words">${(g.words || []).map(k => { const w = wBy.get(k); return w ? card(w.w, w.ipa, (u.tz || {})[k] || w.zh, (u.pl || {})[k]) : ''; }).join('')}${(g.phrases || []).map(k => { const p = phBy.get(k); return p ? card(p.p, (u.ipa || {})[k], (u.tz || {})[k] || p.zh) : ''; }).join('')}</div>`).join('');
    // 文法圖解（資料在 textbook.js 的 visual）：[字]＝標色、~字~＝刪掉的錯字；全英文的格子可以點來唸
    const mark = t => esc(t).replace(/\[(.+?)\]/g, '<b class="hl">$1</b>').replace(/~(.+?)~/g, '<s>$1</s>');
    const cell = t => { const plain = String(t).replace(/~(.+?)~/g, '').replace(/[[\]]/g, '').replace(/\s+/g, ' ').trim(); return /[A-Za-z]/.test(plain) && !/[㐀-鿿]/.test(plain) ? `<span class="en say" data-say="${esc(plain)}">${mark(t)}</span>` : mark(t); };
    const V = u.visual || {}, g0 = it.grammar[0];
    const grammar = `${V.chips ? `<div class="tb-on"><div class="tb-on-row">${V.chips.items.map(d => `<span class="tb-pair say" data-say="${esc((V.chips.a ? V.chips.a + ' ' : '') + d)}">${V.chips.a ? `<b class="tb-chip on">${esc(V.chips.a)}</b>` : ''}<b class="tb-chip day en">${esc(d)}</b></span>`).join('')}</div></div>` : ''}
      ${V.xs ? `<p class="tb-x">${V.xs.map(x => `<span class="${x.ok ? 'good' : 'bad'}">${x.ok ? `<b class="en">${esc(x.t)}</b>` : `<s class="en">${esc(x.t)}</s>`} ${x.ok ? '✓' : '✗'}${x.note ? `（${esc(x.note)}）` : ''}</span>`).join('')}</p>` : ''}
      ${V.table ? `<div class="tblwrap"><table class="tbl tb-dd"><thead><tr>${V.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${V.table.rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${V.tip ? `<p class="tb-has">${cell(V.tip.en)}<br><small>${esc(V.tip.note || '')}</small></p>` : ''}
      ${it.grammar.map(g => `<details class="card gram"><summary><b>文法重點（${esc(g.title)}）</b></summary><ul class="rules">${g.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></details>`).join('')}`;
    const pats = it.patterns.map(p => `<span class="tb-pat en say">${esc(p.pattern)}</span>`).join('');
    const qa = (u.qa || []).map(x => `<div class="tb-qa"><div class="tb-q">${sayBtn(x.q)}<div><div class="en say">${esc(x.q)}</div><small>${esc(x.qz)}</small></div></div><div class="tb-arrow">➜</div><div class="tb-a">${sayBtn(x.a)}<div><div class="en say">${esc(x.a)}</div><small>${esc(x.az)}</small></div></div></div>`).join('');
    const dl = u.dialog, side = (l, i) => l.side || (i % 2 ? 'r' : 'l');   // 國一的對話行沒有 side／who：一左一右輪流
    // 國二單元的情境對話（12-04i）：字表裡等級 2 以上的字詞直接標在句子裡（找字 en-notes.js、小卡 note-tip.js；點標註只開小卡、點句子其他地方照樣念）
    const j2n = tbTrack(u.id) === 'J2' && window.EnNotes && window.NoteTip; if (j2n) { NoteTip.hide(); NoteTip.reset(); }
    const enN = t => j2n ? NoteTip.wrap(t, EnNotes.marks(t), { say: speak }) : esc(t);   // 12-04j：點一下／Enter 開小卡時念小卡上的字（原形）
    const dialog = dl ? `<div class="tb-dialog">${dl.lines.map((l, i) => `<div class="tb-line ${side(l, i)}"><span class="tb-who">${side(l, i) === 'r' ? '👦' : '👧'} ${esc(l.who)}</span><div class="tb-bubble"><span class="en say">${enN(l.en)}</span>${sayBtn(l.en)}<small>${esc(l.zh)}</small></div></div>`).join('')}</div><button type="button" class="btn" id="tbplay">▶ 播放整段對話</button>` : '';
    // 國一（G7_ENGLISH_SPEC §6-1、§4、§5-2）：三家版本對照＋已會字診斷（現算不存）、觀念卡 gram、常見錯誤 errs、國小複習組（tb7r，不算本課新字）
    const VS = u.versions, VN = { kh: '康軒', hl: '翰林', ny: '南一' }, known = it.words.filter(w => isL(KE.wordItemId(w))).length;
    const rev = (u.review || []).length ? E.D.words.filter(w => (w.tb7r || []).includes(u.id)) : [];
    const g7 = (VS ? `<section class="card tb-ver"><h2>📚 我的課本是哪一家？</h2><p>${Object.keys(VN).filter(k => VS[k]).map(k => `${VN[k]} <b>${esc(VS[k])}</b>`).join('｜')} ＝ 本站這一單元</p><p class="muted"><small>本站照 108 課綱排、不綁哪一家；單元不鎖順序，學校先教哪一課就先點哪一課。</small></p>${it.words.length ? `<p>🔤 本單元新字你已經會 <b>${known}</b> / ${it.words.length} 個</p>` : ''}</section>` : '')
      + ((u.gram || []).length ? `<section class="card"><h2>💡 觀念卡</h2>${u.gram.map(g => `<div class="tb-gram"><h3 class="tb-h3">${esc(g.h)}</h3><ul class="rules">${(g.rules || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>${(g.ex || []).map(e => `<div class="tb-gex">${sayBtn(e.en)} <span class="en say">${esc(e.en)}</span> <small>${esc(e.zh)}</small></div>`).join('')}${g.tip ? `<p class="tb-has">👉 ${esc(g.tip)}</p>` : ''}</div>`).join('')}</section>` : '')
      + ((u.errs || []).length ? `<section class="card"><h2>⚠️ 常見錯誤</h2><ul class="rules tb-errs">${u.errs.map(x => `<li><s class="en">${esc(x.wrong)}</s> ✗ ➜ <b class="en say">${esc(x.right)}</b> ✓<br><small>${esc(x.why)}</small></li>`).join('')}</ul></section>` : '');
    const revH = rev.length ? `<h3 class="tb-h3">🔁 國小複習（不算本課新字）</h3><div class="tb-words">${rev.map(w => card(w.w, w.ipa, w.zh)).join('')}</div>` : '';
    body.innerHTML = `${g7}${words || revH ? `<section class="card"><h2>🔤 單字卡（點英文或 🔊 會唸）</h2>${words}${revH}</section>` : ''}
      ${grammar.trim() ? `<section class="card"><h2>📐 文法圖解</h2>${grammar}</section>` : ''}
      ${pats || qa ? `<section class="card"><h2>💬 句型：問句 ➜ 回答</h2><div class="tb-pats">${pats}</div>${qa}</section>` : ''}
      ${dl ? `<section class="card"><h2>🎭 情境對話${dl.title ? '：' + esc(dl.title) : ''}</h2>${dialog}</section>` : ''}
      <div class="row wrap"><button class="btn primary big" data-go="#tb/${esc(u.id)}/practice">去練習 ✏️</button><button class="btn big" data-go="#tb/${esc(u.id)}/test">去考試 📝</button></div>`;
    const pb = $('#tbplay'); if (pb) pb.onclick = () => speakAll(dl.lines.map(l => l.en));
  }
  // ✏️ 練習：本課單字／片語／句型／文法沿用原本的「練習這組」（含口說、填空、打字，學會紀錄照舊）＋課本專屬題一輪（送 english:textbook）
  function tbPractice(u, body) {
    const it = E.tbItems(u.id), back = rendered;
    const wcard = (id, en, zh, cls) => `<div class="card word ${cls || ''} ${isL(id) ? 'is-learned' : ''}"><div class="w en say syl">${esc(en)}</div><div class="zh">${esc(zh)}</div>${learnUI(id)}</div>`;
    const n = E.tbPractice(u.id, { speak: canSpeak }).length;
    // 🔁 國一／國二單字複習（G7_ENGLISH_SPEC §5-6；G8 §3-3 #2）：這個單元那個年級（國一／國二）全部新字裡、學會後第 1／3／7／14／30 天到期的字（現算不存）；一輪 10 字、每字 1 題（聽音選字／看中文打字輪流）
    const wTr = tbTrack(u.id), wNm = (window.KidsGrades && KidsGrades.NAMES[wTr]) || '國一', g7w = wTr === 'G5' ? [] : E.D.words.filter(w => (w.tb || []).some(t => /-g[78][ab]-/.test(t) && tbTrack(t) === wTr)).map(KE.wordKey);
    const due = g7w.length ? KE.reviewDue(g7w, S.learned, S.log) : [];
    const revIds = due.slice(0, 10).map((k, i) => `w:${k}:${i % 2 ? 'type' : 'listen'}`).filter(id => E.byId[id]);
    const revCard = g7w.length ? `<section class="card" id="g7rev"><h2>🔁 ${wNm}單字複習</h2><p>${wNm}新字你已經會 <b>${g7w.filter(k => isL('word:' + k)).length}</b> / ${g7w.length} 個；今天到期要複習 <b>${due.length}</b> 個（學會後第 1、3、7、14、30 天）。</p>${revIds.length ? `<button class="btn primary" id="g7revgo">🔁 複習 ${revIds.length} 個字</button>` : '<p class="muted">今天沒有要複習的字 👍</p>'}</section>` : '';
    const draw = () => {
      body.innerHTML = `<section class="card"><h2>🎯 課本專屬題</h2><p>選 Do／Does、填 on、看提示造問句、選或打簡答、重組${canSpeak ? '、🎤 說說看' : ''}，一輪 ${n} 題，每次都不一樣。</p><button class="btn primary big" id="tbgo">✏️ 開始專屬題</button></section>${u.write ? `<section class="card" id="tbwr"><h2>✍️ 完整句子書寫</h2><p>改錯重寫、看問題寫答句、看中文寫整句，一輪 ${E.tbWrite(u.id).length} 題。大小寫、標點、the 都要寫對；寫錯會告訴你錯在哪裡，可以馬上改。</p><p class="muted">這個練習另外算：不算今天的英文題數，也不算練習次數。前 2 回過關有學習幣，之後照樣可以練。</p><button class="btn primary big" id="tbwrgo">✍️ 開始寫句子</button></section>` : ''}${revCard}
        <section class="card"${it.patterns.length || it.grammar.length ? '' : ' hidden'}><h2>💬 本課句型・文法（🎯 練習這組）</h2><div class="cards">${it.patterns.map(p => `<div class="card pat ${isL(KE.patternItemId(p)) ? 'is-learned' : ''}"><div class="ph en say">${esc(p.pattern)}</div><div class="zh">${esc(p.zh)}</div>${learnUI(KE.patternItemId(p))}</div>`).join('')}${it.grammar.map(g => `<div class="card gram ${isL(KE.grammarItemId(g)) ? 'is-learned' : ''}"><b>📐 ${esc(g.title)}</b>${learnUI(KE.grammarItemId(g))}</div>`).join('')}</div></section>
        ${u.groups.map(g => `<section class="card"><h2>${g.icon} 本課單字：${esc(g.title)}（🎯 練習這組）</h2><div class="cards">${(g.words || []).map(k => { const w = it.words.find(x => KE.wordKey(x) === k); return w ? wcard(KE.wordItemId(w), w.w, (u.tz || {})[k] || w.zh) : ''; }).join('')}${(g.phrases || []).map(k => { const p = it.phrases.find(x => x.id === k); return p ? wcard(KE.phraseItemId(p), p.p, (u.tz || {})[k] || p.zh, 'phrase') : ''; }).join('')}</div></section>`).join('')}`;
      $('#tbgo').onclick = () => startTb(u.id, 'textbook', back);
      const wb = $('#tbwrgo'); if (wb) wb.onclick = () => startTb(u.id, 'write', back);
      const rb = $('#g7revgo'); if (rb) rb.onclick = () => startQuiz({ ids: revIds, count: revIds.length, mode: 'practice' });
    };
    redraw = draw; draw();
  }
  // 課本專屬題一輪（mode textbook）／考試（mode test）：要登入；練習問 english 額度、考試問 test 額度
  // oral＝🎤 口語對話考試（mode 也是 test：問 test 額度、送 english:test；不記單元完成，見 finish）
  // kind（國一，mode 都是 test）：'kaokao'＝🏁 會考風格小考（不記完成）、'mock'＝📝 段考模擬（unitId＝G7.MOCKS 的 id，最高分記 kids_done.tb）
  function startTb(unitId, mode, back, oral, kind) {
    if (!authOK(mode === 'test' ? '開始考試' : 'practice')) return;
    const list = oral ? E.tbOral(unitId) : kind === 'kaokao' ? E.tbKaokao(unitId) : kind === 'mock' ? E.tbMock(MOCKS().find(m => m.id === unitId)) : mode === 'test' ? E.tbExam(unitId) : mode === 'write' ? E.tbWrite(unitId) : E.tbPractice(unitId, { speak: canSpeak });
    if (!list.length) return;
    if (mode === 'textbook' && window.KidsLock && KidsLock.gate('tb:' + unitId, { local: 1, retry: () => startTb(unitId, mode, back) })) return;   // 「再一次」也擋（kids-lock：第 3 輪不開）
    if (!quotaOK(mode === 'test' ? 'test' : 'english', () => startTb(unitId, mode, back, oral, kind))) return;
    Q = { list, i: 0, answers: [], answered: false, cfg: { mode, tb: unitId, back: back || '#tb/' + unitId + '/learn', oral: !!oral, kind: kind || '' }, graduated: 0, result: null, exam: mode === 'test' };
    go('#quiz');
  }
  // ---------- 🎧 英文聽力每天 20 題（12-06c，listen.js 出題；題型照五上 U3 考卷聽力）：#listen 開始卡 → 作答頁 pQuiz ----------
  // 取材＝這座島：課本單元（KidsGrades.only＋登記好的，tbHidden）＋主區的字（家長單字範圍 islandScope）；學到哪＝答對過那一課任何一題（S.okN）
  // 題號用題庫既有的（不新增 → 同步、錯題本照舊）；ke_log 那一筆 y＝'hear'，今天做了幾題＝今天 y＝'hear' 的不同題號（每日清單同一條）
  // 念：GeptTTS（hear()，國一聽力同一套：念 2 次中間停 2 秒、換題就停）；按「開始」才出聲（iPad 要先點一下才准播）
  let wby = null;
  const LN = () => window.KidsListen, lnDay = () => SM.ddDay(Date.now()), heardToday = () => LN().heard(S.log, lnDay(), SM.ddDay);
  const lnT = () => (window.KidsDaily && KidsDaily.lnGoal ? KidsDaily.lnGoal() : LN().TOTAL);   // 12-07a 家長設定每天幾題（10／20／30，跟每日清單同一個目標）
  // 五六年級島考卷題型：題庫一個單元一檔，只載今天用到的（index.html #lnBank 的清單）。LNS＝今天這組題 { key（日期|島|題數）, set, on＝開始做了 }：開始做了就不換，舊題型做到一半題庫才載到也一樣
  let LNS = null; const lnP = {};
  const lnSrcs = () => new Map($$('#lnBank [data-src]').map(e => [e.dataset.src.match(/([^/]+)\.js/)[1], e.dataset.src]));
  // 載完、載失敗、等 10 秒都會叫 done 一次；失敗的下次進來再載
  function lnLoad(us, done) {
    const src = lnSrcs(), one = u => lnP[u] || (lnP[u] = new Promise(ok => { const s = document.createElement('script'); s.src = src.get(u); s.onload = ok; s.onerror = () => { delete lnP[u]; ok(); }; document.head.appendChild(s); }));
    Promise.race([Promise.all(us.map(one)), new Promise(ok => setTimeout(ok, 10000))]).then(done);
  }
  // 今天的題；{ set }；五六年級島題庫還沒載＝{ need }（要載哪幾個單元）。giveUp＝載不到，用舊題型
  function listenSet(giveUp) {
    const KG = window.KidsGrades, isl = KE.island(), units = (KG ? KG.only(D.textbook, u => 'tb:' + u.id, { subject: 'english' }) : D.textbook).filter(u => !tbHidden(u.id)), got = new Set();
    // 學到哪只算今天以前答對的（今天答對的扣掉）：不然今天聽力答對後面單元的題，再聽一次／繼續就換一組（亂數種子同一個，單元變了）
    const day = lnDay(), okToday = new Map(); (S.log || []).forEach(e => { if (e && e.ok && e.id && SM.ddDay(+e.t) === day) okToday.set(e.id, (okToday.get(e.id) || 0) + 1); });
    S.okN.forEach((n, id) => { const m = /^tb:([^:]+):(?!h[dti]:)/.exec(id); if (m && n - (okToday.get(id) || 0) > 0) got.add(m[1]); });
    const key = [day, isl, lnT()].join('|'), keep = set => (isl === 'g5' ? LNS = { key, set } : { set });
    if (LNS && LNS.key === key) return LNS;
    const picks = isl === 'g5' && !giveUp && LN().pickExam({ seed: day + '|' + isl, units, learned: id => got.has(id), have: [...lnSrcs().keys()], total: lnT() });
    if (picks) { const need = [...new Set(picks.map(p => p[0]))].filter(u => !(window.LISTEN_EXAM || {})[u]); if (need.length) return { need }; const ex = LN().examSet(picks, window.LISTEN_EXAM); if (ex) return keep(ex); }
    wby = wby || new Map(D.words.map(w => [KE.wordKey(w), w]));
    return keep(LN().build({ seed: lnDay() + '|' + isl, units, learned: id => got.has(id), words: pathWords(islandScope(), isl), byKey: k => wby.get(k), wordKey: KE.wordKey, has: id => !!E.byId[id], total: lnT() }));
  }
  const LN_KIND = { w: '👂 聽單字：選出中文意思', s: '🗣️ 聽句子：選出對的中文', q: '❓ 聽問句：看提示，選出對的回答' };
  const listenQ = x => Object.assign(E.get(x.id), { type: LN().Y, listen: x.k, prompt: LN_KIND[x.k], sub: x.cue ? '提示：' + x.cue : '', subEn: false, en: false, options: x.opts, answer: x.ans, speakText: x.say, parts: [{ t: x.say, spk: 'N' }], play: true, hear: true, auto: false, input: undefined, script: undefined, passage: undefined, big: false, why: '聽到的是：' + x.rev });
  // 考卷題型：題目不在 E.byId，整題在這裡組；lx＝d 選圖／t 對錯／i 選資料
  const LX_KIND = { d: '👂 聽對話，選正確的圖', t: '📄 聽短文，判斷對錯', i: '📋 聽對話，選正確的資料' }, WHO_ZH = { Mom: '媽媽', Dad: '爸爸', Grandma: '奶奶', Grandpa: '爺爺', Teacher: '老師', Man: '先生', Woman: '小姐' };
  const who = w => WHO_ZH[w] || w;
  const examQ = x => { const v = LN().voices(x.s), all = [...new Set(x.s.map(l => who(l[0])))].join('、'); return { id: x.id, module: 'textbook', topic: x.u, tkey: 'textbook:' + x.u, type: LN().Y, listen: x.k, lx: x.k, grp: x.k === 't' ? x.id.slice(0, -1) : x.id, title: x.q, prompt: x.q, kind: LX_KIND[x.k], sub: x.k === 't' ? `短文：${x.title}（第 ${x.no} / ${x.of} 句）` : '說話的人：' + all,
    options: x.opts, answer: x.ans, speakText: x.s.map(l => l[1]).join(' '), parts: x.s.map((l, i) => ({ t: l[1], spk: v[i] })), script: x.s.map((l, i) => [v[i], l[1], who(l[0]), l[2]]), play: true, hear: true, why: x.why }; };
  let LNR = null;   // 正在做的這組題：「練答錯的題目」從這裡找
  function startListen(again, ids) {
    if (!LN() || !authOK('practice')) return;
    const S0 = ids && LNR ? LNR : listenSet(), set = S0.set; if (!set) return go('#listen');   // 還沒載（例：開著過了半夜）→ 回開始頁載
    const lx = !!(set[0] && set[0].s), g5 = S0 === LNS, done = heardToday(), pick = ids ? set.filter(x => ids.includes(x.id)) : again ? set : g5 ? LN().todo(set, done, set.length) : set.filter(x => !done.has(x.id)), list = (pick.length ? pick : set).map(lx ? examQ : listenQ);
    if (!list.length) { alert('這座島還沒有聽力題目喔！'); return; }
    if (!quotaOK('english', () => startListen(again, ids))) return;
    S0.on = true; LNR = S0;
    Q = { list, i: 0, answers: [], answered: false, cfg: { listen: true, back: '#listen' }, graduated: 0, result: null, off: ids || again ? 0 : set.length - list.length };
    go('#quiz');
  }
  function pListen() {
    if (!LN()) return go('#s/english/practice');
    if (LNS && !LNS.on) LNS = null;   // 還沒開始做：重新挑（剛同步到新紀錄、上次載不到）
    const r = listenSet(); drawListen(r);
    if (!r.need) return;
    const w = $('#lnWait'), slow = setTimeout(() => { w.textContent = '網路比較慢，再等一下。等不到的話，會先出別的聽力題。'; }, 3000);
    lnLoad(r.need, () => { clearTimeout(slow); if (!w.isConnected) return;   // 離開了、或又進來一次（那一次自己等）
      const s = listenSet(); drawListen(s.need ? listenSet(true) : s, !!s.need); });
  }
  function drawListen({ set, need }, failed) {
    const T = lnT(), n = Math.min(heardToday().size, T), C = LN().counts(T), lx = need || (set[0] || {}).s;
    app.innerHTML = top('🎧 英文聽力', '#s/english/practice') + `<section class="card"><h2>🎧 每天 ${T} 題英文聽力</h2><ul class="rules">${lx ? `<li>${LX_KIND.d}：${C.w} 題</li><li>${LX_KIND.t}：${C.s} 題（${C.s / 3} 篇短文，每篇 3 句）</li><li>${LX_KIND.i}：${C.q} 題</li><li>要聽完整段再選，不要聽到一個字就按</li>` : `<li>👂 聽單字 ${C.w} 題：聽英文，選出中文意思</li><li>🗣️ 聽句子 ${C.s} 題：聽一句話，選出對的中文</li><li>❓ 聽問句 ${C.q} 題：聽問題、看提示，選出對的英文回答</li>`}<li>每一題會自動念 2 次；按 🔊 可以一直重聽，按 🐢 會念慢一點</li><li>先不看字、用耳朵聽；答完才會看到念了什麼</li></ul>
      <p class="count" id="lnN">今天做了 ${n} / ${T} 題${n >= T ? ' ✅ 完成了！' : ''}</p>${need ? '<p class="count" id="lnWait" role="status">⏳ 題目載入中…</p>' : failed ? '<p class="count" id="lnFail" role="status">新題目沒有載到，這次先聽別的題型。題數照算。</p>' : ''}<button class="btn primary big wide" id="lnGo"${need ? ' disabled' : ''}>${n >= T ? '🔁 再聽一次' : n ? '▶️ 繼續（還有 ' + (T - n) + ' 題）' : '▶️ 開始'}</button></section>`;
    $('#lnGo').onclick = () => startListen(n >= T);
  }
  // 📝 考試：模擬段考 20 題（每題 5 分），每次隨機組合；不給提示、答完才看結果；錯題進英文錯題庫；送 english:test
  function tbTest(u, body) {
    const back = rendered;
    body.innerHTML = `<section class="card"><h2>📝 模擬段考：${esc(u.title)}</h2><ul class="rules"><li>共 20 題，每題 5 分，滿分 100 分。</li><li>一、聽力 4 題　二、選擇 5 題　三、填空 3 題　四、重組 3 題　五、中翻英 3 題　六、回答問句 2 題</li><li>考試中不給提示、不說對錯，全部答完才看分數和每一題的正確答案。</li><li>答錯的題目會收進 🩹 錯題本，可以再練。</li></ul><button class="btn primary big" id="tbtest">📝 開始考試</button></section>`;
    $('#tbtest').onclick = () => startTb(u.id, 'test', back);
    // 國一：🏁 會考風格小考（本單元）＋本冊 📝 段考模擬（範圍讀 G7.MOCKS）
    if (tbTrack(u.id) !== 'G5') {
      const ms = MOCKS().filter(M => M.book === u.book), g = document.createElement('div');
      g.innerHTML = `<section class="card" id="tbkk"><h2>🏁 會考風格小考</h2><ul class="rules"><li>共 25 題、全部選擇題、每題 4 分：聽力 9 題（看圖、基本問答、言談理解）＋閱讀 16 題。</li><li>聽力每題自動播 2 次、不能重播；基本問答只播聲音、不給題目文字（跟會考一樣）。</li><li>只看分數，不算單元完成。</li></ul><button class="btn primary big" id="tbkkgo">🏁 開始會考小考</button></section>`
        + (ms.length ? `<section class="card" id="tbmock"><h2>📝 ${esc(u.book)}段考模擬</h2><ul class="rules"><li>每份 30 題：聽力 10、閱讀 18、中翻英 2，題目從範圍單元抽，每次重抽。</li><li>${j1Note()}</li></ul><div class="row wrap">${ms.map(M => `<button class="btn big" data-mock="${esc(M.id)}">${esc(mockName(M))}</button>`).join('')}</div></section>` : '');
      while (g.firstChild) body.appendChild(g.firstChild);
      $('#tbkkgo').onclick = () => startTb(u.id, 'test', back, false, 'kaokao');
      $$('[data-mock]').forEach(b => b.onclick = () => startTb(b.dataset.mock, 'test', back, false, 'mock'));
    }
    if (!u.oral) return;
    const sec = document.createElement('section'); sec.className = 'card'; sec.id = 'tboralcard';
    sec.innerHTML = `<h2>🎤 口語對話考試（${esc(u.oral.title.replace(/口語對話考試$/, '').trim())}）</h2><ul class="rules"><li>電腦當考官，會唸一句英文；你按 🎤，用英文回答。</li><li>共 20 題，由易到難：難度 1（簡短問答）8 題 → 難度 2（照提示回答）8 題 → 難度 3（小對話）4 題，每題 5 分。</li><li>說到關鍵句型就算對，___ 的地方可以自由說；沒說對可以重講，每題最多 3 次。</li><li>答錯的題目會收進 🩹 錯題本。</li></ul>${canSpeak ? '<button class="btn primary big" id="tboral">🎤 開始口語考試</button>' : `<p class="muted">🎤 ${esc(NO_SPEAK_MSG)}</p>`}`;
    body.appendChild(sec);
    const ob = $('#tboral'); if (ob) ob.onclick = () => startTb(u.id, 'test', back, true);
  }
  // 純英文（含標點）才畫音節底線；中文答案不畫
  const enText = s => /[A-Za-z]/.test(s || '') && !/[^\x20-\x7E’‘]/.test(s);
  function pExamResult() {
    const r = Q.result, score = r.tot ? Math.round(r.ok / r.tot * 100) : 0, msg = score >= 90 ? '超級厲害！🏆' : score >= 70 ? '做得很好！👍' : '多練幾次會更棒！💪';
    let sec = '';
    const rows = Q.answers.map((a, i) => {
      const q = a.q, head = q.sec !== sec ? (sec = q.sec, `<li class="tb-sec"><b>${esc(q.sec)}</b></li>`) : '';
      if (q.oral) return head + `<li class="${a.ok ? 'ok' : 'no'}"><b>${i + 1}. ${a.ok ? '✓' : '✗'}</b> 考官：<b class="say en" data-say="${esc(q.speakText)}">${esc(q.speakText)}</b> 🔊${q.sub ? `<div><small>${esc(q.prompt)}</small></div>` : ''}${a.ok ? '' : `<div>我聽到的是：<span class="en">${esc(a.skip ? '（沒有作答）' : a.input || '（沒有聲音）')}</span></div>`}<div>參考答案：<b class="en">${esc([q.answer].concat(q.alts || []).join(' ／ '))}</b></div><div class="muted">${esc(q.why)}</div></li>`;
      const mine = a.skip ? '（沒有作答）' : String(a.input == null ? '' : a.input) || '（空白）';
      return head + `<li class="${a.ok ? 'ok' : 'no'}"><b>${i + 1}. ${a.ok ? '✓' : '✗'}</b> <span class="badge">${KE.TYPES[q.type]}</span> <span class="${q.en ? 'en' : ''}">${esc(q.prompt)}</span>${a.ok ? '' : `<div>你的答案：<span class="en">${esc(mine)}</span></div>`}<div>正確答案：<b class="say en${enText(q.answer) ? ' syl' : ''}" data-say="${esc(q.speakText || q.answer)}">${esc(q.answer)}</b> 🔊</div></li>`;
    }).join('');
    app.innerHTML = top('📝 考試結果', Q.cfg.back) + `<div class="card center result"><div class="party">${score >= 90 ? '🎉🏅🎉' : '📝'}</div><div class="score">${score} 分</div><p>答對 ${r.ok} / ${r.tot} 題・${msg}</p>${r.wrong.length ? `<p class="muted">答錯的 ${r.wrong.length} 題已經收進 🩹 錯題本</p>` : ''}${oldLine()}</div>
      <section class="card"><h2>每一題的對錯</h2><ul class="tb-res">${rows}</ul></section>
      <div class="row wrap"><button class="btn primary big" id="again">再考一次（換新題目）</button>${r.wrong.length ? '<button class="btn big" id="redo">練答錯的題目</button>' : ''}<button class="btn big" data-go="${esc(Q.cfg.back)}">回課本</button></div>`;
    $('#again').onclick = () => startQuiz(Q.cfg);
    const rd = $('#redo'); if (rd) rd.onclick = () => startQuiz({ ids: r.wrong.map(q => q.id), mode: 'redo' });
  }

  // ---------- 練習設定 ----------
  function pPractice() {
    const mods = Object.keys(KE.MODULES);
    // 🎤 說說看要自己勾（預設不勾：要用麥克風、第一次要家長同意）；不支援的裝置顯示停用
    const types = Object.keys(KE.TYPES).filter(y => y !== 'speak' && !KE.SET_ONLY_TYPES.includes(y)); // 只在「練習這組」出的題型不列
    const L = Object.assign({ mods: mods.slice(), offT: [], offY: [], count: 10, ratio: 0, speak: false }, S.settings.last || {});
    app.innerHTML = top('練習設定', '#s/english/practice') + `
      <section class="card"><h2>1. 選單元</h2>${mods.map(m => `<div class="mod"><label class="ck"><input type="checkbox" name="mod" value="${m}" ${L.mods.includes(m) ? 'checked' : ''}> ${KE.MODULES[m]}</label><details><summary>選主題</summary>${topicChecks(m, L)}</details></div>`).join('')}</section>
      <section class="card"><h2>2. 選題型</h2><div class="wrap">${types.map(y => `<label class="ck"><input type="checkbox" name="typ" value="${y}" ${L.offY.includes(y) ? '' : 'checked'}> ${KE.TYPES[y]}</label>`).join('')}<label class="ck${canSpeak ? '' : ' off'}"><input type="checkbox" name="typ" value="speak" ${canSpeak && L.speak ? 'checked' : ''} ${canSpeak ? '' : 'disabled'}> ${KE.TYPES.speak}</label></div><p class="muted" id="spnote">${canSpeak ? '🎤 說說看：可以只選它，也可以跟其他題型一起練（單字、片語、文法、句型都有）。要用麥克風，第一次會請爸爸媽媽同意。' : '🎤 ' + NO_SPEAK_MSG}</p></section>
      <section class="card" id="wauto"><h2>3. 單字</h2><p class="muted">不用選：單字會自動由易到難，先出還沒學會的字${wordScope() ? `（爸爸媽媽設定的範圍：${esc(scopeName(wordScope()))}）` : ''}</p></section>
      <section class="card"><h2>4. 題數和錯題</h2>${radios('count', [['10', '10 題'], ['20', '20 題'], ['30', '30 題']], L.count)}${radios('ratio', [['0', '不加錯題'], ['0.3', '加 30% 錯題'], ['1', '只練錯題']], L.ratio)}<p class="muted">錯題本目前有 ${islIds().length} 題</p><p class="muted" id="typednote">每回最後至少 3 題打字（含 2 題中翻英）</p></section>
      ${voiceCard()}<button class="btn primary big wide" id="start">開始 🚀</button>`;
    bindVoice();
    $('#start').onclick = () => {
      const allT = $$('input[name="top"]').map(x => x.value), onT = vals('top'), onY = vals('typ');
      const spk = canSpeak && onY.includes('speak');
      // 舊版存的 last.lv／last.src（單字等級、來源）不再用：單字改走自動路徑＋家長範圍（2026-11-23）
      const last = { mods: vals('mod'), offT: allT.filter(t => !onT.includes(t)), offY: types.filter(y => !onY.includes(y)), count: +val('count') || 10, ratio: +val('ratio') || 0, speak: spk };
      S.settings.last = last; saveSettings();
      if (!last.mods.length || !onY.length) { alert('請至少選一個單元和一個題型喔！'); return; }
      startQuiz({ modules: last.mods, topics: onT, types: onY, count: last.count, mistakeRatio: last.ratio, mistakes: islIds(), scope: islandScope(), zone: wordScope() === '*' ? '' : KE.island(), phz: KE.island(), allowSpeak: spk, mode: spk && onY.length === 1 ? 'speak' : 'practice' });
    };
  }

  // ---------- 🎤 說說看：作答畫面 ----------
  // 每題最多試 3 次（只有聽到東西才算一次；沒聲音、網路等錯誤不算）；說對 → answer() 記答對；第 3 次還沒對 → 記答錯；隨時可以跳過
  function spkState(q) { if (!Q.spk || Q.spk.i !== Q.i || Q.spk.id !== q.id) Q.spk = { i: Q.i, id: q.id, tries: [] }; return Q.spk; }
  function micBody(q) {
    // 裝置不支援：提示＋「先跳過」（不算對錯、不算進解鎖、這回合不重出）
    if (!canSpeak) return `<div class="card center" id="spno"><p>🎤 ${NO_SPEAK_MSG}</p></div><div class="row"><button class="btn big" id="spwaive">先跳過 ➜</button></div>`;
    const st = spkState(q), n = st.tries.length, last = n ? st.tries[n - 1].heard : null;
    // 練習這組：跳過＝算答錯、等一下重排再出；裝置問題（連續 2 次網路／麥克風錯誤）→ 多一顆「麥克風壞了，這題不算」（這次不算進解鎖）
    return `<div class="row wrap"><button class="btn primary big" id="mic">🎤 ${n ? '再試一次' : '按我說說看'}</button><button class="btn" id="skip">🙈 我不會說，跳過${Q.drill ? '（算答錯，等一下再來）' : Q.exam ? '（算答錯）' : ''}</button><button class="btn" id="spwaive" ${st.dev >= 2 ? '' : 'hidden'}>🔧 麥克風壞了，這題不算</button></div>
      <p class="center" id="heard" role="status" aria-live="polite">${n ? `我聽到的是：「<b class="en">${esc(last || '（聽不清楚）')}</b>」，再試一次！` : (q.oral ? '按 🎤 之後，用英文回答考官' : '按 🎤 之後，大聲說出上面的英文')}</p><p class="muted center" id="tries">${n ? `還可以試 ${SPEAK_TRIES - n} 次` : `每題可以試 ${SPEAK_TRIES} 次`}</p>${n ? '' : `<p class="muted center" id="micallow">${MIC_ALLOW}</p>`}`;
  }
  function bindMic(q) {
    // 考試（口語考試）跳過＝答錯，不能靠跳過拉高分數
    const sk = $('#skip'); if (sk) sk.onclick = () => { stopRec(); if (Q.drill || Q.exam) answer(q, ''); else answer(q, '', true); };
    const wv = $('#spwaive'); if (wv) wv.onclick = () => { stopRec(); E.speakWaive.add(q.id); answer(q, '', true); };
    const mic = $('#mic'); if (!mic) return;
    const heard = $('#heard'), say = h => { heard.innerHTML = h; };
    const idle = () => { mic.disabled = false; mic.textContent = '🎤 ' + (spkState(q).tries.length ? '再試一次' : '按我說說看'); };
    mic.onclick = () => {
      if (Q.answered || REC) return;
      const R = window.SpeechRecognition || window.webkitSpeechRecognition;
      let r, got = false, err = '', timer = null;
      const done = () => { clearTimeout(timer); if (REC === r) REC = null; if (mic.isConnected) idle(); };
      try { r = new R(); } catch (e) { say(esc(speakErr(''))); return; }
      r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
      // 8 秒沒聲音就自己停；有聲音就再給 8 秒（說完辨識會自己結束）
      const arm = () => { clearTimeout(timer); timer = setTimeout(() => { if (REC === r) { try { r.stop(); } catch (e) { } } }, SPEAK_SILENCE_MS); };
      r.onsoundstart = arm; r.onspeechstart = arm;
      r.onresult = e => {
        if (REC !== r) return;
        got = true; done();
        const res = e.results && e.results[0], alts = res ? Array.from(res).map(a => ({ t: String((a && a.transcript) || '').trim(), c: a && typeof a.confidence === 'number' ? a.confidence : null })) : [];
        heardIt(q, alts, say);
      };
      r.onerror = e => { err = (e && e.error) || 'unknown'; };
      r.onend = () => {
        if (REC !== r) return; done();
        if (got) return;
        const st = spkState(q), code = err || 'no-speech';
        st.dev = DEVICE_ERRS.includes(code) ? (st.dev || 0) + 1 : 0;
        say(esc(speakErr(code)) + (st.dev >= 2 ? '<br>一直不行的話，可以按「🔧 麥克風壞了，這題不算」。' : ''));
        const w = $('#spwaive'); if (w && st.dev >= 2) w.hidden = false;
      };
      try {
        if (synth) synth.cancel();
        REC = r; mic.disabled = true; mic.textContent = '👂 聽你說…'; say('聽你說… 說完會自己停');
        if (window.KidsCoins) KidsCoins.activity('english'); // 按麥克風算互動（不是作答）
        r.start(); arm();
      } catch (e) { done(); say(esc(speakErr(e && e.name === 'NotAllowedError' ? 'not-allowed' : ''))); }
    };
  }
  function heardIt(q, alts, say) {
    const st = spkState(q), res = E.check(q, alts.map(a => a.t));
    st.dev = 0; // 有聽到東西＝裝置正常
    st.tries.push({ heard: res.heard, alts });
    if (res.ok) return answer(q, res.heard);
    if (st.tries.length >= SPEAK_TRIES) return answer(q, res.heard); // 第 3 次還沒說對 → 記答錯
    say(`我聽到的是：「<b class="en">${esc(res.heard || '（聽不清楚）')}</b>」，再試一次！`);
    const t = $('#tries'); if (t) t.textContent = `還可以試 ${SPEAK_TRIES - st.tries.length} 次`;
    const m = $('#mic'); if (m) m.textContent = '🎤 再試一次';
  }

  // ---------- 作答 ----------
  function pQuiz() {
    stopRec(); hearStop(); if (Q) Q.wlast = null;   // 重畫後輸入框是空的：再打同一句也要有反應
    if (!Q) { app.innerHTML = top('練習') + `<div class="card center"><p>還沒有開始練習喔！</p><button class="btn primary big" data-go="#practice">去選題目</button></div>`; return; }
    const q = Q.list[Q.i], n = Q.list.length;
    let body;
    if (q.type === 'tb-write') body = `<div class="spell long"><textarea id="ans" rows="1" inputmode="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="send" placeholder="打出整句英文" aria-label="英文答案"></textarea><button class="btn primary" id="ok">送出</button></div>`;
    else if (q.input === 'type') body = `<div class="spell ${/\s/.test(q.answer) ? 'long' : ''}"><input id="ans" type="text" inputmode="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="send" placeholder="${/\s/.test(q.answer) ? '打出整句英文' : '在這裡打字'}" aria-label="英文答案"><button class="btn primary" id="ok">送出</button></div>`;
    else if (q.input === 'chips') body = `<div class="placed" id="placed"></div><div class="pool">${q.options.map((c, i) => `<button class="chip" data-i="${i}">${esc(c)}</button>`).join('')}</div><div class="row"><button class="btn" id="clr">清除</button><button class="btn primary" id="ok">確定</button></div>`;
    else if (q.input === 'mic') body = micBody(q);
    // 填空拼字：每個空格一個字母框（打一個字自動跳下一格、空格按退格回上一格）
    else if (q.input === 'gap') body = `<div class="gapw en" id="gapw">${q.answer.split('').map((c, i) => (q.gaps.includes(i)
      ? `<input class="gap-in" data-p="${i}" type="text" maxlength="1" inputmode="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="next" aria-label="第 ${q.gaps.indexOf(i) + 1} 個空格">`
      : c === ' ' ? '<span class="gap-sp"></span>' : `<span class="gap-ch">${esc(c)}</span>`)).join('')}</div><div class="row"><button class="btn primary big" id="ok">送出</button></div>`;
    else if (q.lx) { const pic = q.lx === 'd' && LN().isPic(q.options); body = `<div class="opts ${pic ? 'pic' : q.lx === 'd' ? 'one duo' : ''}">${q.options.map(o => `<button class="opt" data-v="${esc(o)}">${pic ? `<span class="lxi" aria-hidden="true">${LN().picHtml(esc(o))}</span>${esc(o.split(' ')[1])}` : esc(o.replace('　', '    '))}</button>`).join('')}</div>`; }
    else body = `<div class="opts ${!q.big && q.options.some(o => o.length > 14) ? 'one' : ''}">${q.options.map(o => `<button class="opt" data-v="${esc(o)}"${q.big ? ' style="font-size:2.2rem;line-height:1.2"' : ''}>${esc(o)}</button>`).join('')}</div>`;
    // 國一短文題組（rd）：題目上面放短文；照英文閱讀的版面，一句一個 span，練習時點一句念一句（考試不念），答完標出答案依據那一句
    if (q.passage) body = `<div class="card tb-rd"><b class="en">${esc(q.passage.title)}</b><p class="en" style="line-height:1.8">${q.passage.body.map((s, i) => `<span class="${Q.exam ? '' : 'say'}" data-s="${i}">${esc(s)}</span>`).join(' ')}</p>${Q.exam ? '' : '<small class="muted">👆 點一句英文，就會念那一句</small>'}</div>` + body;
    const off = Q.off || 0;   // 🎧 聽力接著做：前面今天已經做過的題數（顯示「第 13 / 20 題」）
    app.innerHTML = (Q.drill ? top('練習這組', Q.drill.back) + `<p class="drill-note">「${esc(E.itemInfo(Q.drill.itemId).item)}」<small class="muted">${drillLine()}</small></p>`
      : Q.cfg && Q.cfg.listen ? top('🎧 英文聽力', Q.cfg.back)
      : Q.cfg && Q.cfg.tb ? top(Q.cfg.oral ? '🎤 口語對話考試' : Q.exam ? '📝 考試' : Q.cfg.mode === 'write' ? '✍️ 完整句子書寫' : '✏️ 課本專屬題', Q.cfg.back) + `<p class="drill-note">${esc(Q.cfg.oral ? ((E.tbUnit(Q.cfg.tb) || {}).oral || {}).title || '' : tbName(Q.cfg))}${Q.exam ? `・${esc(q.sec || '')}（每題 ${+(q.pts || 5).toFixed(1)} 分，答完才看結果）` : ''}</p>` : top('練習中', (Q.cfg && Q.cfg.from) || '#practice')) + `<div class="bar"><i style="width:${(off + Q.i) / (off + n) * 100}%"></i></div><p class="count">第 ${off + Q.i + 1} / ${off + n} 題</p>
      <div class="card qcard" data-qid="${esc(q.id)}"><div class="qtype">${q.kind || KE.TYPES[q.type]}</div><div class="prompt ${q.en ? 'en say' : q.lx === 't' ? 'en' : ''}">${esc(q.prompt)}</div>${q.sub ? `<div class="sub ${q.subEn ? 'en' : ''}">${esc(q.sub)}</div>` : ''}${Q.exam && q.hear ? '<p class="muted" id="hear2">🎧 自動播 2 次，不能重播，仔細聽</p>' : q.play ? `<button class="btn sound" id="play">🔊 ${q.type === 'speak' && !q.oral ? '聽示範' : '再聽一次'}</button>` : ''}${q.listen ? '<button class="btn sound" id="slow">🐢 慢慢念</button>' : ''}${q.oral ? `<button class="btn sm" id="oralen">👀 看英文題目</button><div class="sub en" id="oraltext" hidden>${esc(q.speakText)}</div>` : ''}</div>
      ${body}<div id="fb"></div>`;
    const p = $('#play'); if (p) p.onclick = () => (q.parts ? hear(q, 1) : speak(q.speakText));
    const sl = $('#slow'); if (sl) sl.onclick = () => hear(q, 1, Math.min(0.6, KE.clampRate(S.settings.rate) - 0.2));
    const oe = $('#oralen'); if (oe) oe.onclick = () => { $('#oraltext').hidden = false; oe.hidden = true; };
    $$('.opt').forEach(b => b.onclick = () => answer(q, b.dataset.v));
    if (q.input === 'type') {
      const inp = $('#ans'), send = () => { if (inp.value.trim()) answer(q, inp.value); else inp.focus(); };
      $('#ok').onclick = send;
      inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (!e.repeat) send(); } };   // 按住 Enter、選字中的 Enter（Safari 是 keyCode 229）都不送出
      if (q.type === 'tb-write') inp.oninput = () => { inp.style.height = 'auto'; inp.style.height = inp.scrollHeight + 6 + 'px'; };   // 6＝上下框線
    }
    if (q.input === 'chips') {
      let placed = [];
      const pool = $$('.chip');
      const draw = () => {
        $('#placed').innerHTML = placed.map(i => `<button class="chip on" data-p="${i}">${esc(q.options[i])}</button>`).join('') || '<span class="muted">點下面的字卡，排成句子；點上面的字卡可以拿掉</span>';
        pool.forEach(b => b.classList.toggle('used', placed.includes(+b.dataset.i)));
        $$('#placed .chip').forEach(b => b.onclick = () => { if (Q.answered) return; placed = placed.filter(x => x !== +b.dataset.p); draw(); });
      };
      pool.forEach(b => b.onclick = () => { const i = +b.dataset.i; if (Q.answered || placed.includes(i)) return; placed.push(i); draw(); });
      $('#clr').onclick = () => { if (!Q.answered) { placed = []; draw(); } };
      $('#ok').onclick = () => { if (placed.length) answer(q, placed.map(i => q.options[i]).join(' ')); };
      draw();
    }
    if (q.input === 'mic') bindMic(q);
    if (q.input === 'gap') {
      const boxes = $$('.gap-in');
      const filled = () => q.answer.split('').map((c, i) => { const b = boxes.find(x => +x.dataset.p === i); return b ? (b.value.trim().slice(-1) || '_') : c; }).join('');
      const send = () => { const empty = boxes.find(b => !b.value.trim()); if (empty) { empty.focus(); return; } answer(q, filled()); };
      boxes.forEach((b, k) => {
        b.oninput = () => { b.value = b.value.replace(/[^A-Za-z]/g, '').slice(-1); if (b.value && boxes[k + 1]) boxes[k + 1].focus(); };
        b.onkeydown = e => {
          if (e.key === 'Backspace' && !b.value && boxes[k - 1]) { e.preventDefault(); boxes[k - 1].value = ''; boxes[k - 1].focus(); }
          else if (e.key === 'Enter' && e.keyCode !== 229) { e.preventDefault(); send(); }
          else if (e.key === 'ArrowLeft' && boxes[k - 1]) { e.preventDefault(); boxes[k - 1].focus(); }
          else if (e.key === 'ArrowRight' && boxes[k + 1]) { e.preventDefault(); boxes[k + 1].focus(); }
        };
        b.onfocus = () => { try { b.select(); } catch (e) { } };
      });
      $('#ok').onclick = send;
      try { if (boxes[0]) boxes[0].focus({ preventScroll: true }); } catch (e) { }
    }
    if (q.lx === 't' && Q.i && Q.list[Q.i - 1].grp === q.grp) { $('#fb').innerHTML = '<p class="muted center">同一篇短文，想再聽就按 🔊</p>'; return; }   // 同一篇的第 2、3 句不自動重念
    if ((Q.exam || q.listen) && q.hear) hear(q, 2); else if (q.auto) (q.parts ? hear(q, 1) : speak(q.speakText));
  }
  // 家長頁「📖 各科練習範圍」的單元（KidsDaily.rec 第 6 參數）：課本題＝那一課（kids-lock 的 tb:）、句型隨機 10 題＝那一級、其他＝題庫的主題（module:topic）
  const enUnit = q => { try { if (Q.cfg && Q.cfg.tb) return { id: 'tb:' + Q.cfg.tb, name: tbName(Q.cfg) }; if (Q.cfg && Q.cfg.lk) return { id: Q.cfg.lk }; return q && q.tkey ? { id: q.tkey, name: E.topicLabel(q.tkey) } : null; } catch (e) { return null; } };   // lk 不帶 name：家長頁用 kids-lock 的課名（例「句型隨機 10 題：簡單」），不顯示 pat:1
  // ✍️ 完整句子書寫（2026-12-13）：第一次寫的才記（ke_log／錯題庫，格式照舊）；寫錯先說是哪一種錯、當場改，第二次還錯才給答案，改到對或按下一題。
  // 不呼叫 KidsDaily.rec＝不算每日英文題數（從錯題庫重做也一樣）；也不算練習次數、單元完成（finish 只認 mode textbook／test）
  const WR_G = [['w', '✍️ 寫法'], ['s', '🔤 拼字'], ['x', '🧩 用字']];
  function answerWrite(q, input) {
    const t = String(input).replace(/\s+/g, ' ').trim(); if (t === Q.wlast) return seeWrite(); Q.wlast = t;   // 沒改就再按一次（連點、按住 Enter）不算第二次
    const r = E.check(q, input), n = Q.wtry = (Q.wtry || 0) + 1, last = Q.i === Q.list.length - 1, show = r.ok || n > 1;
    if (n === 1) { record(q, r.ok, input); Q.answers.push({ q, ok: r.ok, input }); if (window.KidsCoins) KidsCoins.answer(r.ok, 'english'); }
    else if (window.KidsCoins) KidsCoins.activity('english');
    if (r.ok) $$('#ok,#ans').forEach(x => { x.disabled = true; });
    $('#fb').innerHTML = `<div class="fb wr ${r.ok ? 'ok' : 'no'}"><div class="fbh">${r.ok ? (n === 1 ? '✓ 整句都寫對了！太棒了' : '✓ 改對了！') : `✗ 有 ${r.errs.length} 個地方要改`}</div>
      ${WR_G.map(([g, t]) => { const a = r.errs.filter(e => e.g === g); return a.length ? `<div class="wr-g" data-g="${g}"><b>${t}</b><ul class="rules">${a.map(e => `<li>${esc(e.msg)}</li>`).join('')}</ul></div>` : ''; }).join('')}
      ${show ? `<div>${r.ok ? '' : '正確答案：'}<b class="say" data-say="${esc(q.answer)}">${esc(q.answer)}</b> 🔊</div>` : ''}
      ${r.fw ? '<p class="muted wr-fw">小提醒：你打的是中文標點，這裡不算錯；考卷上要寫英文的標點，句點是一小點「.」</p>' : ''}
      ${r.ok ? '' : `<div class="again">${show ? '照著正確答案，在上面再改一次' : '在上面直接改，改好再按「送出」'}</div>`}
      ${show ? `<button class="btn primary big wide" id="next">${last ? '看結果 🎉' : '下一題 ➜'}</button>` : ''}</div>`;
    if (r.ok) speak(q.answer);
    const nx = $('#next'); if (nx) nx.onclick = () => { Q.i++; Q.wtry = 0; Q.wlast = null; if (Q.i >= Q.list.length) finish(); else { pQuiz(); window.scrollTo(0, 0); } };
    seeWrite();
  }
  // iPad 鍵盤會蓋住下半頁：把輸入框＋回饋捲到「固定頁首」和「鍵盤上緣」中間；放不下就從輸入框開始露出來（寫對了從回饋開始）。鍵盤開合再對一次
  function seeWrite() {
    const f = $('#fb .wr'), vv = window.visualViewport; if (!f) return;
    const low = vv ? vv.offsetTop + vv.height : innerHeight;
    $('#fb').style.paddingBottom = (vv ? Math.max(0, innerHeight - vv.height * vv.scale) : 0) + 'px';   // 墊高頁尾，最後一段才捲得上來
    for (let k = 0; k < 2; k++) {   // 捲了以後固定頁首會貼上去，位置跟著變：再量一次
      const a = (f.classList.contains('ok') ? f : $('.spell')).getBoundingClientRect().top - $('.top').getBoundingClientRect().bottom - 8, b = f.getBoundingClientRect().bottom - low + 12;
      if (a < 0 || b > 0) window.scrollBy(0, a < 0 ? a : Math.min(a, b));
    }
  }
  if (window.visualViewport) visualViewport.addEventListener('resize', seeWrite);
  // 學習幣：跟課本專屬題同一個上限——每個單元每一輪解鎖只給 2 回（kids-lock；整冊練滿重來才再 2 回）。寫過幾回從作答紀錄數，不另外存：
  // 一回＝連著 fix 3、ans 3、zh 3（同 tbWrite）；錯題庫重寫、沒寫完的回合不算。壓縮過的舊紀錄沒有順序，9 題當一回
  function writePaid(unitId) {
    const pre = 'tb:' + unitId + ':wr:', agg = S.agg.agg || {}, seq = S.log.map(e => (e && String(e.id).startsWith(pre) ? e.id[pre.length] : '')).join('');
    const n = (seq.match(/f{3}a{3}z{3}/g) || []).length + Math.floor(Object.keys(agg).reduce((k, id) => k + (id.startsWith(pre) ? agg[id].n || 1 : 0), 0) / 9);
    const KL = window.KidsLock, round = KL ? Math.floor(KL.getV(load('kids_done', null), 'tb:' + unitId) / 3) : 0;
    return n <= 2 * (round + 1);   // n 含剛寫完的這一回
  }
  function answer(q, input, skipped) {
    if (Q.answered) return;
    if (q.type === 'tb-write') return answerWrite(q, input);
    Q.answered = true; stopRec(); if (q.listen) hearStop();   // 🎧 聽力：第 2 遍還沒念完就答 → 先停，答完照樣再念一次給他對
    const res = skipped ? { ok: false } : E.check(q, input);
    const lq = learnedQ(q.id), prev = lq ? 2 : S.okN.get(q.id) || 0;   // 這次之前答對過幾次（≥ 2＝舊題：照樣判對錯，不算每日清單）；作答前已學會的項目＝當 2 次（2026-11-26）
    // 說說看：紀錄（會跟著裝置同步）不留辨識出來的原文，只記題目答案（答對）或空白（答錯）
    if (!skipped) record(q, res.ok, q.input === 'mic' ? (res.ok ? q.answer : '') : q.lx ? 'ABCD'[q.options.indexOf(input)] : input);   // 聽力考卷題型只記選第幾個（ke_log 省空間）
    // 學習幣（kids-coins.js）：每答一題記進「這一分鐘」；跳過不算作答
    if (window.KidsCoins) skipped ? KidsCoins.activity('english') : KidsCoins.answer(res.ok, 'english');
    // 第 5 參數＝年級（GRADE_SWITCH §1-7）：國一課本題 J1；在國一單元裡出的單字題也算 J1；其他不傳＝G5
    const trk = window.KidsGrades ? KidsGrades.trackOf('english', q.id) || (Q.cfg && Q.cfg.tb ? tbTrack(Q.cfg.tb) : '') : '';
    const counted = !skipped && window.KidsDaily ? KidsDaily.rec('english', res.ok, KE.dailyKind(q), prev, trk && trk !== 'G5' ? trk : undefined, enUnit(q), E.byId[q.id] || q) : null;   // 家長頁每日學習紀錄；單字、句型、片語另記子目標；學過 2 次的不算。第 7 參數傳題庫 meta（有 lv／tb／src，E.get 出來的題目沒有）：國二主年級才判得出單字、片語在不在國二島
    if (counted === false && !q.lx) Q.oldN = (Q.oldN || 0) + 1;
    Q.answers.push({ q, ok: res.ok, skip: !!skipped, input });
    // 📝 考試：不給回饋、不唸答案，直接下一題；全部答完才看結果
    if (Q.exam) { Q.i++; Q.answered = false; if (Q.i >= Q.list.length) finish(); else { pQuiz(); window.scrollTo(0, 0); } return; }
    $$('.opt').forEach(b => { b.disabled = true; if (b.dataset.v === q.answer) b.classList.add('right'); else if (b.dataset.v === input) b.classList.add('wrong'); });
    $$('#ok,#clr,#mic,#skip,.pool .chip,#ans,.gap-in').forEach(x => { x.disabled = true; });
    if (q.input === 'gap' && !skipped) $$('.gap-in').forEach((b, j) => b.classList.add(res.wrong && res.wrong.includes(j) ? 'bad' : 'good'));
    // 練習這組：答錯的題目排回後面（打字題永遠最後），直到答對
    const again = Q.drill && !res.ok && !skipped;
    if (again) Q.list = KE.requeue(Q.list, Q.i, E.get(q.id));
    const last = Q.i === Q.list.length - 1, more = q.lx === 't' && !last && Q.list[Q.i + 1].grp === q.grp;   // more＝同一篇短文後面還有題：先不給念稿，不然變成看字作答
    // 打字題答錯：正確答案標出第一個不一樣的字
    // 2026-11-24 答案揭曉了才畫音節底線（syl.js）：正確答案、選擇題的正確選項、單字／片語題的英文題目、拼字聽寫答對時也秀那個字（.okw）；有 <mark> 時每個字各自畫（syl.js 不畫有子元素的）
    const en = enText(q.answer), sy = en ? ' class="syl"' : '';
    const shown = res.diffAt >= 0 ? q.answer.split(/\s+/).map((w, k) => (k === res.diffAt ? `<mark${sy}>${esc(w)}</mark>` : en ? `<span${sy}>${esc(w)}</span>` : esc(w))).join(' ') : esc(q.answer);
    $$('.opt.right').forEach(b => { if (enText(b.dataset.v)) b.classList.add('syl'); });
    const pr = $('.qcard .prompt.en'); if (pr && /^(w|ph):/.test(q.id)) pr.classList.add('syl');
    $('#fb').innerHTML = `<div class="fb ${skipped ? 'skip' : res.ok ? 'ok' : 'no'}"><div class="fbh">${skipped ? '⏭️ 先跳過' : res.ok ? (q.input === 'mic' ? '✓ 說對了！太棒了' : '✓ 答對了！太棒了') : '✗ 差一點，再加油！'}</div>
      ${again ? '<div class="again">🔁 再一次！這題等一下會再出現</div>' : ''}
      ${!res.ok && q.lx ? `<div>正確答案：<b>${esc(q.answer)}</b></div>` : !res.ok ? `<div>正確答案：<b class="say${en ? ' syl' : ''}" data-say="${esc(q.speakText || q.answer)}">${shown}</b> 🔊</div>` : ''}
      ${res.ok && en && /^(type|gap)$/.test(q.input) && /^(w|ph|r):/.test(q.id) ? `<div class="okw"><b class="say syl" data-say="${esc(q.speakText || q.answer)}">${esc(q.answer)}</b></div>` : ''}
      ${q.input === 'type' && res.ok ? `<button class="btn sm" data-say-btn>🔊 聽英文</button>` : ''}
      ${!res.ok && !skipped && q.input && input ? `<div class="muted">${q.input === 'mic' ? '我聽到的是' : '你的答案'}：${esc(input)}</div>` : ''}
      ${q.input === 'mic' && !skipped && !res.ok ? `<div class="muted">${Q.spk && Q.spk.id === q.id && Q.spk.tries.length >= SPEAK_TRIES ? `試了 ${SPEAK_TRIES} 次，下次再挑戰！` : '跳過算答錯，下次再挑戰！'}</div>` : ''}
      ${res.score != null ? `<div class="muted">唸對了 ${Math.round(res.score * 100)}% 的字（70% 就過關）</div>` : ''}
      ${q.why ? `<div class="why">💡 ${esc(q.why)}</div>` : ''}
      ${more ? '<div class="muted">📄 念稿等這篇短文 3 句都答完再看</div>' : q.script ? `<div class="tb-script"><small class="muted">📄 聽力文字稿</small>${q.script.map(([s, t, w, zh]) => `<div>${w ? `<b>${esc(w)}：</b>` : s === 'M' ? '👨' : s === 'F' ? '👩' : '🗣️'} <span class="en say" data-say="${esc(t)}">${esc(t)}</span>${zh ? `<div class="muted">${esc(zh)}</div>` : ''}</div>`).join('')}</div>` : ''}
      ${q.passage && q.passage.body[q.passage.ev] ? `<div class="muted">📌 答案依據：<span class="en">${esc(q.passage.body[q.passage.ev])}</span></div>` : ''}
      ${counted === false && !q.lx ? KidsDaily.oldNote({ word: '#learn/words', sentence: '#learn/patterns', phrase: '#learn/phrases' }[KE.dailyKind(q)] || '#practice', '') : ''}
      <button class="btn primary big wide" id="next">${last ? '看結果 🎉' : '下一題 ➜'}</button></div>`;
    const evS = q.passage && $(`.tb-rd [data-s="${q.passage.ev}"]`); if (evS) evS.classList.add('hl');
    if (q.speakText && q.type !== 'speak' && !q.script) speak(q.speakText);   // 國一聽力（有文字稿）答完不再自動念，想聽點文字稿
    const sb = $('[data-say-btn]'); if (sb) sb.onclick = () => speak(q.speakText);
    $('#next').onclick = () => { Q.i++; Q.answered = false; if (Q.i >= Q.list.length) finish(); else { pQuiz(); window.scrollTo(0, 0); } };
    try { $('#next').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { }
  }
  function finish() {
    const graded = Q.answers.filter(a => !a.skip), ok = graded.filter(a => a.ok).length, tot = graded.length, pct = tot ? ok / tot : 0;
    const stars = tot ? (pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1) : 0;
    S.progress.stars += stars; S.progress.quizzes++; save('ke_progress', S.progress);
    Q.result = { ok, tot, stars, wrong: Q.answers.filter(a => !a.ok && !a.skip).map(a => a.q) };
    if (Q.exam && Q.cfg && Q.cfg.tb && !Q.cfg.oral && Q.cfg.kind !== 'kaokao' && tot) (tbTrack(Q.cfg.tb) === 'G5' ? (window.KidsDone && KidsDone.record('tb', Q.cfg.tb, Math.round(ok / tot * 100))) : j1DoneRecord(Q.cfg.tb, Math.round(ok / tot * 100))); // 單元完成：考試最高分＋最近一次（國一單元測驗、段考模擬 en-g7a-m1 走 j1DoneRecord；會考小考不記）
    if (Q.cfg && Q.cfg.lk && tot && window.KidsDone) KidsDone.record('n', Q.cfg.lk, 1); // 做過幾次：句型／片語隨機 10 題某一等級做完一回（12-03 起不看分數，kids-lock.js）
    if (Q.cfg && Q.cfg.tb && Q.cfg.mode === 'textbook' && tot && window.KidsLock) KidsLock.bump('tb:' + Q.cfg.tb); // 做過幾次：課本專屬題練習一輪做完（不看分數）
    if (window.KESync) KESync.now(); // 一回合結束 → 馬上同步
    // 學習幣：一回練習結束就回報（給幾枚、門檻、少於 5 題不給，都由後端決定）
    if (window.KidsCoins && !(Q.cfg && Q.cfg.mode === 'write' && !writePaid(Q.cfg.tb))) KidsCoins.report({ type: 'practice_round', item: 'english:' + (Q.drill ? 'drill' : Q.cfg && Q.cfg.mode === 'write' ? 'textbook' : (Q.cfg && Q.cfg.mode) || 'practice'), correct: ok, total: tot });
    go('#result');
  }
  const drillLine = () => { const p = E.progress(Q.drill.itemId, E.old); return `⭐ 已學會 ${p.done}/${p.total}`; };
  const wrongList = r => r.wrong.length ? `<section class="card"><h2>答錯過的題目（點一下聽聽看）</h2><ul class="list">${[...new Map(r.wrong.map(q => [q.id, q])).values()].map(q => `<li><span class="badge">${KE.TYPES[q.type]}</span> <span class="say" data-say="${esc(q.speakText || q.answer)}">${esc(q.title)} 🔊</span></li>`).join('')}</ul></section>` : '';
  function pDrillResult() {
    const d = Q.drill, p = E.progress(d.itemId, E.old), info = E.itemInfo(d.itemId);
    app.innerHTML = top('這組練完了', d.back) + `<div class="card center result ${p.complete ? 'gate-pass' : ''}"><div class="party">${p.complete ? '⭐🎉⭐' : '💪'}</div><p>「<b>${esc(info.item)}</b>」</p><div class="score">答對 ${Q.result.ok} / ${Q.result.tot} 題</div>
      <p class="muted">⭐ 學會 ${p.done}/${p.total}${p.complete ? '，每一題都學會了！' : '（同一題答對 2 次才算學會，再練一次看看）'}</p></div>${wrongList(Q.result)}
      <div class="row wrap"><button class="btn primary big" data-go="${esc(d.back)}">回去學習頁</button>${p.complete ? '' : `<button class="btn big" data-drill="${esc(d.itemId)}">繼續練習這組</button>`}</div>`;
  }
  // 這一回有幾題是 ⭐ 學會了的題（不算今天的題數）：結果頁一行小字＋去學新的
  const oldLine = () => (Q && Q.oldN && window.KidsDaily ? KidsDaily.oldNote('#practice', '這一回有 ' + Q.oldN + ' 題是 ⭐ 學會了的題（同一題答對 2 次），不算今天的題數，去學新的吧') : '');
  // 只練錯題：做過、還在錯題本的題還要再答對幾次
  const mkLeft = () => { if (!Q.cfg || Q.cfg.mode !== 'mistakes' || !window.KidsMistakes) return ''; const ids = [...new Set(Q.answers.filter(a => !a.skip).map(a => a.q.id))], t = KidsMistakes._core.leftText(mistakeIds().filter(id => ids.includes(id)).map(id => S.mistakes[id].c)); return t ? `<p>${t}</p>` : ''; };
  // 今天的清單還差英文哪一項 → 主按鈕接著做；沒有就回首頁看清單
  function dayNext() {
    let n = null, s = null; try { n = KidsDaily.today().next; s = n && (n.subs || []).find(x => !x.done); } catch (e) { }
    return s && n.key === 'e' ? `<button class="btn primary big" id="daynext" data-go="${esc(s.href.replace('index.html', ''))}">接著做：英文${esc(s.name)}（還差 ${s.left} 題）</button>` : '<button class="btn primary big" id="daynext" data-go="#home">回首頁看今天的清單</button>';
  }
  function pResult() {
    if (!Q || !Q.result) return go('#home');
    if (Q.exam) return pExamResult();
    if (Q.drill) return pDrillResult();
    const r = Q.result, msg = r.stars === 3 ? '超級厲害！🏆' : r.stars === 2 ? '做得很好！👍' : '多練幾次會更棒！💪';
    const ln = Q.cfg && Q.cfg.listen, lnG = ln ? lnT() : 0, lnN = ln ? Math.min(heardToday().size, lnG) : 0, plain = !ln && !(Q.cfg && Q.cfg.back);   // 🎧 聽力：結果頁寫今天做了幾題、回聽力頁
    app.innerHTML = top(ln ? '🎧 聽力結果' : '練習結果', ln ? '#listen' : '#s/english/practice') + `<div class="card center result"><div class="stars" aria-label="成績 ${r.stars} / 3 座獎盃">${'🏆'.repeat(r.stars)}<span style="opacity:.25;filter:grayscale(1)">${'🏆'.repeat(3 - r.stars)}</span></div><div class="score">${r.ok} / ${r.tot}</div><p>${msg}</p>${ln ? `<p id="lnDone">🎧 今天的聽力：${lnN} / ${lnG} 題${lnN >= lnG ? ' ✅ 完成了！' : ''}</p>` : ''}${Q.graduated ? `<p>🎓 有 ${Q.graduated} 題錯題畢業了！</p>` : ''}${mkLeft()}${oldLine()}</div>
      ${plain ? '' : wrongList(r)}
      <div class="row wrap">${plain ? dayNext() : ln && lnN >= lnG ? '<button class="btn primary big" data-go="#home">🏠 回首頁看清單</button>' : ''}<button class="btn ${plain || (ln && lnN >= lnG) ? '' : 'primary '}big" id="again">再練一次</button>${r.wrong.length ? '<button class="btn big" id="redo">練答錯的題目</button>' : ''}${ln ? (lnN >= lnG ? '' : '<button class="btn big" data-go="#home">🏠 回首頁看清單</button>') + '<button class="btn big" data-go="#s/english/practice">回英文</button>' : Q.cfg && Q.cfg.back ? `<button class="btn big" data-go="${esc(Q.cfg.back)}">回課本</button>` : ''}</div>${plain ? wrongList(r) : ''}`;
    $('#again').onclick = () => startQuiz(ln ? { listen: true } : Q.cfg);
    const rd = $('#redo'); if (rd) rd.onclick = () => startQuiz(ln ? { listen: true, ids: r.wrong.map(q => q.id) } : { ids: r.wrong.map(q => q.id), mode: 'redo' });
  }

  // ---------- 錯題庫 ----------
  // #mistakes/go（2026-12-02）：一鍵直達＝打開清單直接按「只練錯題」（登入、額度照舊）；網址先換回 #mistakes，練完按上一頁回清單、不會又開始
  // 🏝️ 三座島（12-04）：只出目前這座島＋不分年級的（KidsMistakes._core.inIsl → KidsGrades.only）；網址帶 &t=J1（錯題本「國一英文課本」組，例 #mistakes/go&t=J1）＝只出該年級
  //   &k=g／&k=r（12-04）＝錯題本國中島的「英文文法」「字根字首」組，只出 g:／r: 的題；&t=J1／J2 沒帶 &k＝「英文課本」組，不含 g:／r:（看到幾題＝出幾題）
  function pMistakes(sub, t, k) {
    const KG = window.KidsGrades, KM = window.KidsMistakes, tr = id => (KG ? KG.trackOf('english', id) : ''), m = /^go(?:&t=(\w+))?(?:&k=([gr]))?$/.exec(sub || '');
    if (m) { history.replaceState(null, '', '#mistakes'); rendered = '#mistakes'; pMistakes('', m[1], m[2]); const b = $('#onlym'); if (b && !b.disabled) b.click(); return; }
    const kindOk = id => (k ? id.indexOf(k + ':') === 0 : !t || t === 'any' || !/^[gr]:/.test(id));
    const ids = mistakeIds().filter(id => (t ? tr(id) === (t === 'any' ? '' : t) : !KM || KM._core.inIsl(KG, 'english', id)) && kindOk(id)).sort((a, b) => S.mistakes[b].t - S.mistakes[a].t);   // &t=any＝只出不分年級的（錯題本國中島的英文主組）
    app.innerHTML = top('錯題本', '#s/english/mistakes') + `<div class="card"><p>答錯的題目會來這裡。同一題<b>連續答對 3 次</b>就會畢業離開 🎓</p><button class="btn primary big" id="onlym" ${ids.length ? '' : 'disabled'}>只練錯題（${ids.length} 題）</button></div>
      ${ids.length ? `<ul class="list card">${ids.map(id => { const m = E.byId[id], s = S.mistakes[id]; return `<li><span class="badge">${KE.TYPES[m.type]}</span> <span>${esc(m.title)}</span> <span class="dots">${'●'.repeat(s.c)}${'○'.repeat(3 - s.c)}</span> <small class="muted">錯 ${s.w} 次</small></li>`; }).join('')}</ul>` : '<p class="center muted">太棒了，目前沒有錯題！🎉</p>'}`;
    $('#onlym').onclick = () => startQuiz({ ids, count: 30, mode: 'mistakes' });
  }

  // ---------- 家長 ----------
  const PS = { k: 'acc', d: 1 }, PL = { k: 'at', d: -1 };
  // 可排序表格：cols=[{k,t,f}]，st={k,d} 記住目前排序
  function sortTable(el, cols, rows, st) {
    const draw = () => {
      const s = rows.slice().sort((a, b) => { const x = a[st.k], y = b[st.k]; return (typeof x === 'string' ? x.localeCompare(y, 'zh-Hant') : x - y) * st.d; });
      el.innerHTML = `<thead><tr>${cols.map(c => `<th data-k="${c.k}">${c.t}${c.k === st.k ? (st.d > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>${s.length ? s.map(r => `<tr>${cols.map(c => `<td>${esc(c.f ? c.f(r[c.k]) : r[c.k])}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${cols.length}" class="muted">還沒有紀錄</td></tr>`}</tbody>`;
      $$('th', el).forEach(th => th.onclick = () => { st.d = st.k === th.dataset.k ? -st.d : 1; st.k = th.dataset.k; draw(); });
    };
    draw();
  }
  // ---------- 裝置同步（家長頁）----------
  // 12-08c：同步大小（上傳的樣子；伺服器上限 1 MB）＋錯題太多時有幾題只在這台（每科同步最新 300 題、900 KB 保險；不刪）
  function syncSize(P) {
    const i = (P.info && P.info()) || {};
    if (!i.on || !i.bytes) return '';
    return `<p class="muted sync-size" style="font-size:.85em">同步大小 ${Math.max(1, Math.round(i.bytes / 1024))} KB／上限 1 MB</p>` + (i.held > 0 ? `<p class="muted sync-held" style="font-size:.85em">⚠️ 錯題太多，部分舊錯題只存在這台裝置（${i.held} 題沒有同步到別台；這台照樣看得到、練得到）</p>` : '');
  }
  function syncCard() {
    const P = window.KESync; if (!P) return '';
    // 已登入：同步碼跟著帳號走（不顯示碼、不用手動配對）；手動同步碼只給沒登入時用
    const A = window.KidsAuth;
    if (A && A.isLoggedIn && A.isLoggedIn()) return `<section class="card sync-card"><h2>☁️ 裝置同步（iPad ↔ 電腦）</h2><p><b>已改用帳號自動同步</b>：同一個帳號登入的 iPad、電腦，紀錄會自動合併。</p><div class="row wrap"><button class="btn primary" id="snow">🔄 立即同步</button><a class="btn" href="account.html">帳號頁</a></div>
      <p class="sync-status">${esc(P.statusText())}</p>${syncSize(P)}
      <p class="muted">會同步：作答紀錄、學會紀錄、錯題本；語音速度等設定每台各自保存。登出後這台就不再同步（紀錄會留在這台）。</p></section>`;
    const code = P.code();
    return `<section class="card sync-card"><h2>☁️ 裝置同步（iPad ↔ 電腦）</h2>${code
      ? `<p>這台已開啟同步，同步碼：<b class="sync-code">${esc(code)}</b></p><div class="row wrap"><button class="btn" id="scopy">📋 複製同步碼</button><button class="btn" id="sshare">🔗 傳送同步連結</button><button class="btn primary" id="snow">🔄 立即同步</button><button class="btn danger" id="soff">取消同步</button></div>`
      : `<p>在第一台按「產生同步碼」，再到另一台輸入同一組同步碼（或打開同步連結），兩台的紀錄就會自動合在一起。</p><div class="row wrap"><button class="btn primary" id="sgen">產生同步碼</button></div>
        <div class="row wrap"><input id="scode" class="code-in" data-paste-ok placeholder="輸入同步碼 ABCD-EFGH" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="輸入同步碼"><button class="btn" id="spair">連線</button></div>`}
      <p class="sync-status">${esc(P.statusText())}</p>${syncSize(P)}
      <p class="muted">會同步：作答紀錄、學會紀錄、錯題本；語音速度等設定每台各自保存。⚠️ 拿到同步碼的人都看得到練習紀錄（只有練習資料，沒有姓名等個人資料），請不要公開分享。</p></section>`;
  }
  function bindSync() {
    const P = window.KESync; if (!P) return;
    const b = id => $('#' + id), fail = e => alert((e && e.message && !/^HTTP|fetch/i.test(e.message) ? e.message : '連不上同步伺服器，請確認網路後再試一次'));
    if (b('sgen')) b('sgen').onclick = () => { b('sgen').disabled = true; P.generate().then(() => render(), e => { b('sgen').disabled = false; fail(e); }); };
    if (b('spair')) b('spair').onclick = async () => {
      const v = b('scode').value;
      try {
        const c = await P.check(v);
        if (!confirm(`要把這台裝置跟同步碼 ${c} 連在一起嗎？\n兩台的作答紀錄、學會紀錄和錯題會合併在一起（不會刪掉這台的紀錄）。`)) return;
        await P.pair(c); render();
      } catch (e) { fail(e); }
    };
    if (b('scode')) b('scode').onkeydown = e => { if (e.key === 'Enter') b('spair').click(); };
    const copy = text => { try { navigator.clipboard.writeText(text).then(() => alert('已複製：' + text), () => prompt('請長按複製：', text)); } catch (e) { prompt('請長按複製：', text); } };
    if (b('scopy')) b('scopy').onclick = () => copy(P.code());
    if (b('sshare')) b('sshare').onclick = () => {
      const url = P.link(P.code());
      if (navigator.share) navigator.share({ title: '小朋友學習站 · 同步連結', text: `在另一台裝置打開這個連結，就會跟這台同步（同步碼 ${P.code()}）`, url }).catch(err => { if (!err || err.name !== 'AbortError') copy(url); });
      else copy(url);
    };
    if (b('snow')) b('snow').onclick = () => (P.uploadNow ? P.uploadNow() : P.syncNow());
    if (b('soff')) b('soff').onclick = () => { if (confirm('要取消這台的同步嗎？這台的紀錄會留著，只是不再跟別台同步。')) { P.unpair(); render(); } };
  }
  // 同步把別台的紀錄合進來後：重新讀取，畫面停在原位（作答中不重畫）
  // 2026-10-19 自動同步：sync.js 合併到新資料先呼叫 reloadData（只重讀、不重畫），畫面等 'kids-sync-updated'（作答中 sync.js 會先扣著）
  window.KEApp = {
    reload() { loadAll(); if (/^#quiz/.test(location.hash)) return; const y = window.scrollY; render(); window.scrollTo(0, y); },
    reloadData() { loadAll(); },
    mistakeN: () => islIds().length,   // 英文科頁「📕 這科錯題」的題數（subjects.js）＝#mistakes/go 會出的題（照島）
    enTwo: () => E.old.size,   // ⭐ 學會了：英文答對 2 次的題＋以前按過「學會了」的項目的每一題（E.old；subjects.js 頂列「我」、英文科目頁）
    render() { const y = window.scrollY; render(); window.scrollTo(0, y); }
  };
  // 別台的紀錄合進來（英文清單、學會徽章、錯題數、家長頁）：重畫目前這頁、停在原位；作答中不動；正在打字（輸入框有焦點）就等打完離開輸入框再畫
  let syncRedraw = false;
  function syncRender() {
    if (/^#s\//.test(location.hash || '')) return;                // 其他科目：subjects.js 自己處理
    if (/^#quiz/.test(location.hash || '')) return;               // 作答中：結束時 go('#result') 會畫新的
    const a = document.activeElement;
    if (a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { syncRedraw = true; return; }
    syncRedraw = false; const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  window.addEventListener('kids-sync-updated', syncRender);
  window.addEventListener('kids-grade-changed', () => pHome());   // 🎓 切換年級：首頁「全部科目」小字跟著換（grades.js）
  window.addEventListener('kids:island', () => { if (location.hash === '#mistakes') pMistakes(''); else if (location.hash === '#listen') pListen(); });   // 🏝️ 換島：英文錯題庫只列新島的；聽力開始頁換成新島的題型
  document.addEventListener('focusout', () => { if (syncRedraw) setTimeout(() => { if (syncRedraw) syncRender(); }, 0); });
  // 🎤 說說看：說明（不需要同意；要關麥克風請用 iPad 設定）
  function speakCard() {
    return `<section class="card" id="spcard"><h2>🎤 說說看（麥克風）</h2><p>${SPEAK_NOTE}</p><p class="muted">單字、片語、文法、句型的「練習這組」都有說說看題。${MIC_ALLOW}不想用麥克風，可以到 iPad「設定」→「Safari」→「麥克風」關掉。</p>${canSpeak ? '' : `<p class="muted">${NO_SPEAK_MSG}；練習這組的說說看題可以先跳過，不算進「學會了」。</p>`}</section>`;
  }
  // 家長指定單字卡範圍（2026-11-23：孩子的畫面不放等級、來源選單）
  // 12-04e：這座島裡實際字集合一樣的選項（例：國二島 自動＝課本＝lv4＝教育部 800 字，同一份 331 字）只留第一個；存的值被藏 → 選單顯示同一組字的那個，設定不改（出題照舊走 islandScope）
  function scopeCard() {
    const cur = wordScope(), ix = new Map(D.words.map((w, i) => [w, i])), seen = new Map(); let sel = cur;
    const opts = [['', scopeName('')], ['tb', '課本單元的字']].concat(Object.entries(SCOPE_LV), E.sources().map(s => ['src:' + s, '只背：' + srcLabel(s)])).map(([v, t]) => [v, t, pathWords(v)]).filter(([v, , ws]) => {
      if (!ws.length) return v === cur;   // 0 字照舊藏（存的值除外）
      const key = ws.map(w => ix.get(w)).join(','), first = seen.get(key);
      if (first == null) { seen.set(key, v); return true; }
      if (v === cur) sel = first;
      return false;
    }).map(([v, t, ws]) => [v, t, ws.length]).concat([['*', scopeName('*'), D.words.length]]);
    return `<section class="card" id="wscope"><h2>🔤 單字卡範圍</h2><select id="wsc" aria-label="單字卡範圍">${opts.map(([v, t, n]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(t)}（${n} 字）</option>`).join('')}</select>
      <p class="muted">不用改也可以：「自動」會照孩子的年級，從簡單的新字開始出。想只背課本、某一級或某個來源的字，再來這裡選，只會出這個年級裡符合的字（括號是有幾個字）。「不分年級」＝全部的字都出。改了，學會的字和錯題都還在。</p></section>`;
  }
  // ---------- 家長區（2026-12-02 新地圖第 4 階段）----------
  // 先驗家長密碼（parent-pin.js 的 ks_parent_pin，跟勇者島同一組）；沒設過＝先設定。打開後只在這一頁有效：離開 #parent、重新整理、按「鎖上」就鎖回去
  let parentOk = false;
  // 從別頁按上一頁回來（bfcache 還原整頁，parentOk 還留著 true）＝當成重新整理：鎖回去
  window.addEventListener('pageshow', e => { if (e.persisted && parentOk) { parentOk = false; if (/^#parent(\/|$)/.test(location.hash)) render(); } });
  // 放著過了半夜再回來看：沒指定日子的「完成了哪些」要換成新的今天
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && /^#(parent\/)?day$/.test(location.hash) && $('#dayCard')) KEApp.render(); });
  // 12-16：#parent＝8 個圖示；#parent/<id>＝只畫那一類的卡（卡片內容不變，只重新分組）
  const PG = [['report', '📊', '學習狀況', 'chart'], ['goals', '🎯', '每日目標', 'target'], ['gametime', '🎮', '遊戲時間', 'game'], ['paper', '📝', '我要出考卷', 'memo'], ['scope', '🔧', '年級與範圍', 'wrench'], ['account', '⚙️', '帳號與裝置', 'gear'], ['settings', '🔊', '小設定', 'speaker'], ['photo', '📸', '拍照批改', 'camera']];   // [id, emoji, 名稱, 圖示（nocopy.js KidsTheme.icon）]
  const pinIn = (id, ph) => `<input type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" class="code-in" id="${id}" placeholder="${ph}" aria-label="${ph}">`;
  const jwtSub = t => { try { let p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); while (p.length % 4) p += '='; return String(JSON.parse(atob(p)).sub || ''); } catch (e) { return ''; } };
  function pGate() {
    const P = window.KSParentPin, on = P.isSet(), A = window.KidsAuth, inA = !!(A && A.isLoggedIn()), m = (inA && A.member()) || {};
    app.innerHTML = top('家長專區', '#home') + `<section class="card pg-gate" id="pgGate">${on
      ? `<h2>🔒 請輸入家長密碼</h2><p class="muted">家長的報告、設定、帳號都在這裡。離開家長區會自動鎖上，回來要再輸入一次。</p><div class="row wrap">${pinIn('pgPin', '家長密碼')}<button class="btn primary" id="pgGo">打開</button></div><p class="muted" id="pgMsg" role="status" aria-live="polite"></p>
        <details id="pgForgot"><summary>忘記家長密碼？</summary>${inA
          ? `<p>輸入登入學習站用的帳號 email 和密碼，確認是家長，就可以重新設定家長密碼。學習紀錄不會動。</p><div class="row wrap"><input type="email" class="code-in pg-mail" id="pgEmail" autocomplete="username" placeholder="帳號 email" aria-label="帳號 email" value="${esc(m.email || '')}"><input type="password" class="code-in pg-mail" id="pgAcct" autocomplete="current-password" placeholder="帳號密碼" aria-label="帳號密碼"><button class="btn" id="pgReset">確認並重設</button></div><p class="muted" id="pgMsg2" role="status" aria-live="polite"></p>`
          : `<p>請先 <a href="${esc(A ? A.loginUrl() : 'login.html')}">登入學習站帳號</a>，再回到這裡用帳號密碼重設家長密碼。</p>`}
          <p class="muted">家長密碼只鎖家長區（包括遊戲時間設定），小朋友練習、看錯題、做每日任務都不受影響。</p></details>`
      : `<h2>🔒 先設定家長密碼</h2><p>第一次進家長區，請設定一組 4～6 位數字的家長密碼，之後進家長區都要輸入。</p><div class="row wrap">${pinIn('pgPin1', '新密碼')}${pinIn('pgPin2', '再輸入一次')}<button class="btn primary" id="pgSet">設定並打開</button></div><p class="muted" id="pgMsg" role="status" aria-live="polite"></p>
        <p class="muted">改遊戲時間也用這組密碼。忘記了，可以用學習站的帳號密碼重設。</p>`}
      <a id="pgAlso" href="https://yodaresearch.com/?from=kids" target="_blank" rel="noopener" style="display:flex;align-items:center;min-height:44px;color:var(--link);font-size:.9rem">也做了：財經研究・吉他指法庫 →</a></section>`;
    const msg = t => { $('#pgMsg').textContent = t; }, open = () => { parentOk = true; render(); };
    if (on) {
      $('#pgGo').onclick = () => { if (P.verify($('#pgPin').value.trim())) open(); else { msg('密碼不對，再試一次'); $('#pgPin').value = ''; } };
      $('#pgPin').onkeydown = e => { if (e.key === 'Enter') $('#pgGo').click(); };
      const rb = $('#pgReset');
      if (rb) rb.onclick = () => {
        const em = $('#pgEmail').value.trim(), pw = $('#pgAcct').value, say = t => { $('#pgMsg2').textContent = t; };
        if (!em || !pw) return say('請輸入帳號 email 和密碼');
        rb.disabled = true; say('確認中…');
        // 用 email＋密碼重新驗一次（不帶 token，打錯不會被登出；後端有試太多次的限制）；只接受「現在登入的這個帳號」，換別的帳號不能拿來重設
        A.api('memberLogin', { email: em, password: pw }).then(r => {
          if (!jwtSub(r.token) || jwtSub(r.token) !== jwtSub(A.token())) { rb.disabled = false; return say('這不是這台登入的帳號，請用這台登入的帳號'); }
          try { localStorage.removeItem(P.KEY); } catch (e) { }
          alert('已確認是家長，請設定新的家長密碼'); render();
        }, x => { rb.disabled = false; say(A.errorText(x && x.code)); });
      };
    } else {
      $('#pgSet').onclick = () => { const r = P.set($('#pgPin1').value.trim(), $('#pgPin2').value.trim()); if (r.ok) open(); else msg(r.reason); };
    }
  }
  // 📄 已貼上的課文（JH_CHINESE_SPEC §3-5）：只經 chinese/jh/paste.js 的 JCPaste 讀、刪（那個 key 只准 paste.js 碰）；index.html 沒載它就在這裡補載，課名查 catalog
  let jcLoading = false, jcFail = false;
  function jcLoad() {
    if (window.JCPaste || jcLoading) return;
    jcLoading = true;   // 只試一次：載不到（離線）就一直顯示「讀不到」，不重試
    const add = src => new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); });
    Promise.all(['chinese/jh/paste.js'].concat(window.JC_CATALOG ? [] : ['chinese/jh/data/catalog.js']).map(add)).then(() => { jcFail = !window.JCPaste; if (parentOk && /^#parent(\/|$)/.test(location.hash)) render(); });
  }
  function jcCard() {
    const P = window.JCPaste, head = `<section class="card" id="jcText"><h2>📄 已貼上的課文</h2><p class="muted" id="jcNote">課文只存在這台裝置，不上傳；著作權屬原作者與出版社。</p>`;
    if (!P) return head + `<p class="muted">${jcFail ? '讀不到課文清單（請重新整理）' : '讀取中…'}</p></section>`;
    const C = window.JC_CATALOG, units = C ? [].concat(...C.books.map(b => b.units)) : [];
    const name = tid => { const n = [...new Set(units.filter(u => u[2] === tid).map(u => u[4]))]; return n.length ? n.map(x => `〈${x}〉`).join('、') : tid; };   // 共用課一篇對兩個單元
    const L = P.list().sort((a, b) => b.at - a.at);
    if (!L.length) return head + '<p class="muted" id="jcNone">這台還沒有貼上任何課文（在國文單元頁按「👪 家長貼上課文」）。</p></section>';
    return head + `<p>刪除、全部刪除都要先輸入家長密碼：</p><div class="row wrap">${pinIn('jcPin', '家長密碼')}<button class="btn danger" id="jcAll">🗑️ 全部刪除</button></div><p class="muted" id="jcMsg" role="status" aria-live="polite"></p>
      <div class="tblwrap"><table class="tbl" id="jcList"><thead><tr><th>單元</th><th>字數</th><th>貼上日期</th><th></th></tr></thead><tbody>${L.map(r => `<tr><td>${esc(name(r.tid))}</td><td>${r.n.toLocaleString()}</td><td>${r.at ? ymd(new Date(r.at)) : '—'}</td><td><button class="btn" data-jcdel="${esc(r.tid)}">刪除</button></td></tr>`).join('')}</tbody></table></div></section>`;
  }
  function jcBind() {
    const P = window.JCPaste; if (!P || !$('#jcPin')) return;
    const go = f => {
      const v = $('#jcPin'), PP = window.KSParentPin;
      if (!PP || !PP.verify(v.value.trim())) { $('#jcMsg').textContent = PP && PP.lockLeft() ? '家長密碼錯太多次，15 分鐘後再試' : '家長密碼不對，沒有刪除'; v.value = ''; return; }
      f(); render();
    };
    $$('#jcList [data-jcdel]').forEach(b => { b.onclick = () => go(() => P.del(b.dataset.jcdel)); });
    $('#jcAll').onclick = () => go(() => P.delAll());
  }
  function pParent(sub, sub2) {
    if (!parentOk) return pGate();
    const g = PG.concat([['day', '⭐', '完成了哪些學習和練習', 'star']]).find(x => x[0] === sub), bar = `<div class="row wrap pg-top"><button class="btn" id="pgLock">🔒 鎖上家長區</button></div>`;
    if (!g) {
      app.innerHTML = top('家長專區', '#home') + bar + dayTile('pgDay', '#parent/day', todayDone()) + `<nav class="pgi-grid" id="pgIcons" aria-label="家長區">${PG.map(([id, ic, name, k]) => {
        const st = pgStatus(id);
        return `<a class="pgi${id === 'photo' ? ' pgi-soon' : ''}" id="pgi-${id}" href="#parent/${id}"><span class="pgi-ic" aria-hidden="true">${KI(k, ic)}</span><b>${name}</b><small class="pgi-st">${esc(st.t)}</small>${st.dot ? '<i class="pgi-dot" role="img" aria-label="可能卡住了" title="可能卡住了"></i>' : ''}</a>`;
      }).join('')}</nav>`;
    } else {
      const [html, bind] = PG_CAT[g[0]](sub2);
      // 「← 回家長區」放進黏在上面的標題列：往下滑也找得到
      app.innerHTML = top(`${KI(g[3], g[1])} ${g[2]}`, false).replace('<header class="top">', '<header class="top"><a class="btn" id="pgBack" href="#parent">← 回家長區</a>') + bar + `<div class="pg-cat" id="pg-${g[0]}">${html}</div>`;
      bind();
    }
    $('#pgLock').onclick = () => { parentOk = false; render(); };
  }
  const todayDone = () => { try { const c = window.KidsDaily.today(); return `今天完成 ${c.doneN} / ${c.total} 項，`; } catch (e) { return ''; } };
  // 圖示下面那一行狀態
  function pgStatus(id) {
    const KD = window.KidsDaily, KM = window.KidsMistakes, GT = window.KidsGameTime;
    try {
      if (id === 'report') {
        const n = mistakeIds().length + (KM ? KM.SUBJ.reduce((s, k) => s + KM.list(k).filter(e => !window.KidsGrades || KidsGrades.allowed(k, e.id)).length, 0) : 0);
        // 「⚠️ 可能卡住了」有列出項目＝報告裡有 <ul id="wkStuck">（kids-daily.js weekBoardHtml）
        return { t: `錯題本 ${n} 題`, dot: !!KD && /<ul class="wk-st" id="wkStuck">/.test(KD.reportHtml()) };
      }
      if (id === 'goals') { const c = KD.today(), r = c.rows[0]; return { t: `${r.name} ${r.goal} ${r.unit}，一共 ${c.total} 項` }; }
      if (id === 'gametime') return { t: (GT && GT.entryText().replace(/^🎮\s*/u, '')) || '看設定' };
      if (id === 'paper') { const p = load('kids_papers', []); return { t: Array.isArray(p) && p.length ? `已出 ${p.length} 份` : '還沒出過' }; }
      if (id === 'scope') { const n = window.KidsLock.lockedList().length; return { t: n ? `${n} 個單元上鎖` : '沒有上鎖' }; }
      if (id === 'account') return { t: window.KESync ? KESync.statusText() : '' };
      if (id === 'settings') return { t: `語速 ${fmtRate(S.settings.rate)}` };
      if (id === 'photo') return { t: '即將推出' };
    } catch (e) { }
    return { t: '' };
  }
  // 每一類：[畫面, 畫出來之後才綁的事件]
  const PG_CAT = {
    report: pgReport,
    goals: () => [`<p class="muted">小朋友首頁「今天要做的」照這裡排。</p>${window.KidsDaily ? KidsDaily.goalHtml() : ''}`, () => { if (window.KidsDaily) KidsDaily.bind(app, render); }],
    gametime: () => [window.KidsGameTime ? KidsGameTime.parentHtml() : '', () => { if (window.KidsGameTime) KidsGameTime.bindParent(app); }],
    paper: () => [`<section class="card" id="pgPaper"><h2>📝 我要出考卷</h2><p>選科目、單元和題型，題數自動配好、總分 100 分。可以印出考卷和答案卷，也可以讓孩子在網站上作答。</p><p><a class="btn primary big" id="pgMake" href="paper/make.html">📝 開始出考卷</a></p>
      <p class="muted">段考複習：孩子自己選範圍，在網站上練習。</p><p><a class="btn" id="pgExam" href="exam.html">📝 段考複習</a></p></section>`, () => {
      $('#pgMake').onclick = () => { try { sessionStorage.setItem('kids_parent_pass', String(Date.now())); } catch (e) { } };   // 解鎖中才有這顆：給 paper/make.html 一張 1 分鐘、用一次的票（不同步），出卷頁不用再輸入密碼
    }],
    scope: () => [`${window.KidsGrades ? KidsGrades.parentHtml() : ''}${window.KidsVersions ? KidsVersions.parentHtml() : ''}${scopeCard()}${window.KidsLock ? KidsLock.parentHtml() : ''}`, () => {
      $('#wsc').onchange = e => { S.settings.wordScope = e.target.value; saveSettings(); };
      if (window.KidsLock) KidsLock.bindParent(app, render); if (window.KidsGrades) KidsGrades.bindParent(app, render); if (window.KidsVersions) KidsVersions.bindParent(app, render);
    }],
    account: pgAccount,
    day: d => [window.KidsDaily ? KidsDaily.dayHtml(d) : '', () => { if (window.KidsDaily) KidsDaily.bindDay(app, '#parent/day'); }],
    settings: () => [voiceCard() + speakCard() + themeCard(), () => { bindVoice(); bindTheme(); }],
    photo: () => ['<section class="card" id="pgSoon"><p>拍照批改考卷、批改紀錄和點數，<b>即將推出</b>。</p></section>', () => { }]
  };
  function pgReport() {
    const per = {};
    S.log.forEach(l => {
      const p = per[l.k] || (per[l.k] = { k: l.k, n: 0, ok: 0 }); p.n++; p.ok += l.ok;
    });
    // 壓縮過的舊紀錄（每題一筆）也算進各主題
    const agg = S.agg.agg || {};
    Object.keys(agg).forEach(id => { const m = E.byId[id]; if (!m) return; const p = per[m.tkey] || (per[m.tkey] = { k: m.tkey, n: 0, ok: 0 }); p.n += agg[id].n || 0; p.ok += agg[id].k || 0; });
    const learned = E.learnedRows(S.learned).filter(x => kgOk(x.itemId));
    const rows = Object.values(per).filter(p => kgOk(p.k)).map(p => ({ label: E.topicLabel(p.k), mod: KE.MODULES[p.k.split(':')[0]] || (p.k.split(':')[0] === 'textbook' ? '課本' : ''), n: p.n, ok: p.ok, acc: p.ok / p.n }));
    const pct = x => Math.round(x * 100) + '%';
    const KD = window.KidsDaily;
    return [`${KD ? KidsDaily.reportHtml() : ''}
      <details class="pg-more" id="pgMore"><summary>看更多：跟前 7 天比、每一章練多少、每天的紀錄</summary>
      <p id="pgMk"><a class="btn" href="mistakes.html?all=1">📕 錯題本${window.KidsGrades && KidsGrades.TRACKS.length < 2 ? '' : '（全部的島）'}</a></p>
      ${KD ? KidsDaily.moreHtml() + KidsDaily.rangeHtml() : ''}
      ${KD ? KidsDaily.html(true) : ''}
      <section class="card"><h2>英文各主題正確率（從最低的排起）</h2><p class="muted">從開始到現在，點標題可以換排法。累計 ${S.log.length} 題・完成 ${S.progress.quizzes} 回練習・🏆 ${S.progress.stars}・英文錯題本 ${mistakeIds().length} 題</p><div class="tblwrap"><table class="tbl" id="tt"></table></div></section>
      <section class="card"><h2>學會紀錄（${learned.length} 項，點標題排序）</h2><div class="tblwrap"><table class="tbl" id="lt"></table></div></section>
      ${window.KidsAssistantUI ? KidsAssistantUI.parentHtml() : ''}</details>`, () => {
      $('#pgMk a').onclick = () => { try { sessionStorage.setItem('ks_parent_all', String(Date.now())); } catch (e) { } };   // 錯題本全部：解鎖中才有這顆，給 mistakes.html 一張 1 分鐘、用一次的票（不同步）
      if (KD) KidsDaily.bind(app, render); if (window.KidsLock) KidsLock.bindParent(app, render);   // 練習範圍熱度圖（rgCard）也有解鎖、這冊重來鈕
      sortTable($('#tt'), [{ k: 'label', t: '主題' }, { k: 'mod', t: '單元', f: x => x || '—' }, { k: 'n', t: '題數' }, { k: 'ok', t: '答對' }, { k: 'acc', t: '正確率', f: pct }], rows, PS);
      sortTable($('#lt'), [{ k: 'item', t: '項目' }, { k: 'type', t: '類型' }, { k: 'at', t: '學會時間（台北）', f: x => KE.fmtTaipei(x, true) }, { k: 'score', t: '分數' }], learned, PL);
    }];
  }
  function pgAccount() {
    return [`<section class="card" id="pgLinks"><h2>👤 帳號與訂閱</h2><div class="row wrap"><a class="btn" href="account.html">👤 帳號資料、改登入密碼、登出</a><a class="btn" href="subscribe.html">⭐ 訂閱（年繳會員）</a><a class="btn" href="terms.html">📜 使用條款與隱私權</a><a class="btn" href="support.html">💬 有問題問我們</a></div>${shareRow()}</section>
      ${syncCard()}
      ${window.KSParentPin ? KSParentPin.cardHtml() : ''}
      <section class="card"><h2>備份與重設</h2><div class="row wrap"><button class="btn" id="exp">📤 匯出備份</button><label class="btn">📥 匯入備份<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn danger" id="rst">🗑️ 清除全部紀錄</button></div><p class="muted">紀錄只存在這台裝置的瀏覽器裡；換裝置前先匯出備份。</p></section>
      ${jcCard()}`, pgAccountBind];
  }
  function pgAccountBind() {
    bindSync(); jcBind(); jcLoad(); if (window.KSParentPin) KSParentPin.bindCard(render);
    $('#exp').onclick = () => {
      const data = { app: 'kids-english', at: new Date().toISOString() };
      KEYS.forEach(k => { data[k] = load(k, null); });
      try {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
        a.download = `kids-english-backup-${ymd(new Date()).replace(/-/g, '')}.json`;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      } catch (e) { alert('匯出失敗：' + e.message); }
    };
    $('#imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(rd.result);
          if (!KEYS.some(k => k in data)) throw new Error('不是這個網站的備份檔');
          if (!confirm('匯入會覆蓋目前的紀錄，確定嗎？')) return;
          KEYS.forEach(k => { if (data[k] != null) save(k, data[k]); });
          loadAll(); alert('匯入完成！'); render();
        } catch (err) { alert('匯入失敗：' + err.message); }
      };
      rd.readAsText(f);
    };
    $('#rst').onclick = () => {
      if (!confirm('確定要清除全部紀錄（獎盃、錯題、做題紀錄、學會紀錄、設定）嗎？這個動作不能復原。' + (window.KESync && KESync.code() ? '\n\n⚠️ 這台還開著裝置同步，別台的紀錄會再同步回來；要全部清掉，請先按「取消同步」。' : ''))) return;
      KEYS.forEach(k => { try { localStorage.removeItem(k); } catch (e) { } });
      loadAll(); render();
    };
  }

  render();
})();
