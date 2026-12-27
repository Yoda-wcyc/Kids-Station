/* finance/finance.js — 💰 小小巴菲特 單元頁（2026-12-02 上架 20 單元）。規格：kids-member/docs/FINANCE_SPEC.md §2、§5、§6。
   四個分頁：📖 學（漫畫 iframe comic.html＋重點卡）→ ✏️ 練（10 題，答一題看一題）→ 📝 考（5 題，交卷才看對錯）→ 📕 錯題。
   題型：QuizKit（mc／tf／order／match）＋這支自己的 calc（填整數，結尾帶「元」也收）。
   每題：KidsCoins.answer（有效分鐘）＋KidsDaily.rec('finance')＋KidsMistakes.record('finance', 題目id)（全站錯題本，連對 3 次畢業）；一輪送 practice_round；
   看完漫畫＋測驗及格＝KidsDaily.finUnit（每日清單「財商 1 單元」）＋學習幣 finance_unit（finance:unit:<單元>，後端終身一次 +10）。
   錯題重練：unit.html?mistakes=1［&u=<單元>］→ mistakes(D, unit)，一輪最多 30 題、送 practice_round finance:mistakes。
   上半部純函式（Node 測試 test/finance.test.js 共用）。 */
(function (root) {
  'use strict';
  const PASS = 4;   // 測驗 5 題對 4 題＝及格（規格 §5）
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // calc：填整數，前後空白、全形數字、結尾的「元」都收
  const calcOk = (q, v) => { const s = String(v == null ? '' : v).trim().replace(/\s*元$/, '').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); return /^-?\d+$/.test(s) && +s === q.a; };
  // 資料檢查（測試用）：回錯誤字串陣列
  function check(u) {
    const e = [], QK = root.QuizKit || (typeof require === 'function' ? require('../quizkit.js') : null);
    if (!u || !/^f[1-4]u[1-6]$/.test(u.id)) return ['id 要是 f{級}u{單元}'];
    if (!u.comic || !Array.isArray(u.comic.pages) || !u.comic.pages.length) e.push('沒有漫畫');
    else { const n = u.comic.pages.reduce((a, p) => a + p.panels.length, 0); if (n < 4 || n > 8) e.push('漫畫要 4～8 格（' + n + '）'); }
    if (!Array.isArray(u.recap) || u.recap.length < 3 || u.recap.length > 5) e.push('重點卡要 3～5 點');
    if (typeof u.passMsg !== 'string' || !u.passMsg.trim()) e.push('沒有 passMsg（測驗及格的鼓勵句）');
    [['prac', 10, 'p'], ['exam', 5, 't']].forEach(([k, n, c]) => {
      const qs = u[k] || [];
      if (qs.length !== n) e.push(k + ' 要 ' + n + ' 題');
      qs.forEach((q, i) => {
        const want = u.id + '-' + c + (c === 'p' ? String(i + 1).padStart(2, '0') : i + 1);
        if (q.id !== want) e.push(k + '[' + i + '] id 要是 ' + want);
        if (![1, 2, 3].includes(q.d)) e.push(q.id + ' d 要 1～3');
        if (i && q.d < qs[i - 1].d) e.push(q.id + ' 難度要由易到難');
        if (q.type === 'calc') { if (!q.q || !Number.isInteger(q.a) || !q.why) e.push(q.id + ' calc 要 q、整數 a、why'); }
        else if (QK) QK.validate(q).forEach(m => e.push(q.id + ' ' + m));
        if (/%|％|百分/.test(q.q + (q.opts || []).join(''))) e.push(q.id + ' 不能出現百分率（五年級還沒學）');
      });
      if (qs.length && !qs.some(q => q.type !== 'mc')) e.push(k + ' 至少 1 題不是選擇題');
      const mcs = qs.filter(q => q.type === 'mc'), longest = mcs.filter(q => { const L = q.opts.map(o => o.replace(/\s/g, '').length), m = Math.max(...L); return L[q.a] === m && L.filter(x => x === m).length === 1; });
      if (mcs.length && longest.length / mcs.length > .25 && longest.length > 1) e.push(k + '「正解是唯一最長的選項」太多（' + longest.length + '/' + mcs.length + '）');
    });
    return e;
  }
  // 錯題本：題目 id（'f1u1-p03'）→ 單元；p 只存單元＋題目短句（全站錯題本顯示用），重練時用 id 從資料檔找回原題
  const unitOfQ = id => (/^(f[1-4]u[1-6])-[pt]\d+$/.exec(String(id)) || [])[1] || '';
  const mkP = q => ({ u: unitOfQ(q.id), s: String(q.q || '').slice(0, 60) });
  // 錯題重練要出的題：live＝錯題本（新的在前）、D＝FIN_DATA；找不到原題的跳過；最多 max 題
  function mkQs(live, D, max) {
    const out = [];
    (live || []).forEach(e => { const u = D && D[unitOfQ(e.id)], q = u && u.prac.concat(u.exam).find(x => x.id === e.id); if (q && out.length < max) out.push(q); });
    return out;
  }
  // ⭐ 學會了（2026-12-03 全站統一＝同一題答對 2 次）：練習出題時學會的排最後（穩定，其餘照原本由易到難）；okN(id)＝這題答對過幾次
  const learnedLast = (qs, okN) => qs.filter(q => !(okN(q.id) >= 2)).concat(qs.filter(q => okN(q.id) >= 2));
  const core = { PASS, calcOk, check, esc, unitOfQ, mkP, mkQs, learnedLast };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 瀏覽器 ----------
  const $ = id => document.getElementById(id);
  // 每日清單「財商 1 單元」（規格 §5）：同一單元 c＝看完漫畫、p＝測驗及格，兩個都有＝完成一次 → KidsDaily.finUnit，清掉重來（這台 localStorage，不同步）
  // 同時送學習幣 finance_unit（後端 award_key finance:unit:<單元> 終身一次 +10；之後再完成回 already_awarded，不會多給）
  // ⭐ 每題答對過幾次也記在這個 key 的 ok＝{題目 id: 1|2}（封頂 2；不另開 key：migrate/KEYS.md 清單不能動）；ok 跟著同步 pg（syncmerge.js finSlot），c／p 半完成狀態仍只在這台
  const FK = 'kids_fin_step';
  const finLd = () => { try { const o = JSON.parse(localStorage.getItem(FK) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
  const okN = id => Math.min(2, +((finLd().ok || {})[id]) || 0);
  function okBump(id) { const o = finLd(), m = o.ok = o.ok && typeof o.ok === 'object' ? o.ok : {}; if ((+m[id] || 0) >= 2) return; m[id] = (+m[id] || 0) + 1; try { localStorage.setItem(FK, JSON.stringify(o)); } catch (e) { } }
  // 回 'done'＝算進今天的財商、'old'＝做過 2 次的舊單元（不算）、'keep'＝沒記到（沒登入、統計壞掉：一半的進度留著，下次再算）、''＝還差另一步
  function finStep(id, k) {
    let o = finLd(), r = '';
    const s = String(o[id] || ''); o[id] = s.indexOf(k) < 0 ? s + k : s;
    if (/c/.test(o[id]) && /p/.test(o[id])) {
      let f = null; try { if (root.KidsDaily && root.KidsDaily.finUnit) f = root.KidsDaily.finUnit(id); } catch (e) { }
      if (f === null) r = 'keep'; else { delete o[id]; r = f ? 'done' : 'old'; }   // 12-08b 前：沒記到也清掉，漫畫要重看
      try { if (root.KidsCoins) root.KidsCoins.report({ type: 'finance_unit', item: 'finance:unit:' + id, correct: 1, total: 1 }); } catch (e) { }
    }
    try { localStorage.setItem(FK, JSON.stringify(o)); } catch (e) { }
    try { if (root.KidsDaily && root.KidsDaily.finLogNow) root.KidsDaily.finLogNow(); } catch (e) { }   // 12-11e 狀態變了＝記今天的「還要」（家長頁「這一週」讀；只存本機）
    return r;
  }
  // 12-08b：單元頁講清楚算不算（清單只寫還差什麼，做的當下要知道）
  const nextHref = () => { try { return root.KidsDaily.finNext().replace(/^finance\//, ''); } catch (e) { return 'index.html'; } };
  const OLD = id => '<div class="fb no"' + (id ? ' id="' + id + '"' : '') + '>⭐ 這個單元你做過 2 次了，再做是複習，<b>不算今天的財商單元</b>。<a href="' + esc(nextHref()) + '">去做下一個單元 →</a></div>';
  const homeBtn = () => (root.KidsDaily && root.KidsDaily.after ? root.KidsDaily.after('k', '../').btn : '');
  const stHtml = r => r === 'done' ? '<div class="fb ok">✅ 這個單元完成了！今天的「財商」算 1 單元。</div>' : r === 'old' ? OLD() : '';
  // 每題：學習幣有效分鐘＋每日紀錄（daily-stats.test 規定兩個一起；帶 prev＝這題答對過幾次，⭐ 學會了〔≥ 2〕不算今天的題數）＋錯題本（答錯收進、在錯題本裡的連對 3 次畢業）；回錯題本的結果（'graduated'…）
  const tick = (ok, q) => {
    try { if (root.KidsCoins) root.KidsCoins.answer(!!ok, 'finance'); } catch (e) { }
    if (root.KidsDaily) KidsDaily.rec('finance', !!ok, null, q ? okN(q.id) : 0, null, q && unitOfQ(q.id) ? { id: 'fin:' + unitOfQ(q.id), name: unitOfQ(q.id) } : null);
    if (ok && q) okBump(q.id);
    try { return root.KidsMistakes && q ? root.KidsMistakes.record('finance', q.id, !!ok, ok ? null : mkP(q)) : null; } catch (e) { return null; }
  };

  // mk＝錯題重練（unit.html?mistakes=1）：u 是湊出來的 {id:篩選的單元或 '', prac:錯題}，只有「練」一個分頁
  function page(u, mk) {
    if (!u) { $('title').textContent = '💰 小小巴菲特'; $('lede').textContent = '這個單元準備中。'; return null; }
    root.QuizKit.css();
    document.title = '小小巴菲特：' + u.title;
    $('title').textContent = (mk ? '📕 ' : '💰 ') + u.title;
    $('lede').textContent = mk ? u.goal : '第 ' + u.lv + ' 級〈' + u.lvName + '〉第 ' + u.no + ' 單元 · ' + u.goal;
    const TABS = ['learn', 'prac', 'exam', 'mk'];
    let frame = null;
    function setTab(t) {
      TABS.forEach(k => { $('tab-' + k).setAttribute('aria-selected', String(k === t)); $(k).hidden = k !== t; });
      if (t === 'learn' && !frame) { frame = document.createElement('iframe'); frame.className = 'fi-frame'; frame.title = '漫畫：' + u.title; frame.src = 'comic.html?u=' + u.id; $('fi-comic').appendChild(frame); }
      if (t === 'prac') prac.start();
      if (t === 'exam') exam.start();
      if (t === 'mk') drawMk();
      try { history.replaceState(null, '', '?u=' + u.id + (t === 'learn' ? '' : '&tab=' + t)); } catch (e) { }
    }
    if (!mk) {
      TABS.forEach(k => { $('tab-' + k).onclick = () => setTab(k); });
      $('recap').innerHTML = '<div id="fi-st"></div><h2>📌 重點卡</h2><ol class="fi-recap">' + u.recap.map(r => '<li><b>' + esc(r.h) + '</b>' + esc(r.t) + '</li>').join('') + '</ol>' +
        '<div class="row"><button type="button" class="btn primary big" id="go-exam">看完了，去考 📝（5 題對 ' + PASS + ' 題就完成）</button><button type="button" class="btn" id="go-prac">先練習 ✏️</button></div>';
      $('go-prac').onclick = () => { setTab('prac'); scrollTo(0, 0); };
      $('go-exam').onclick = () => { setTab('exam'); scrollTo(0, 0); };
      window.addEventListener('message', ev => {
        const d = ev.data; if (!(ev.origin === location.origin && d && d.finComic === u.id && d.k === 'end' && frame && ev.source === frame.contentWindow)) return;
        const r = finStep(u.id, 'c');
        $('fi-st').innerHTML = stHtml(r) || (r ? '' : '<div class="fb ok">看完漫畫了 ✓ 接著去 📝 考：5 題對 ' + PASS + ' 題，這個單元就完成。</div>') + (r ? '<div class="row">' + homeBtn() + '</div>' : '');
        $('recap').scrollIntoView({ behavior: 'smooth' });
      });
      // 做過 2 次的舊單元：一進來就說（kids-daily.js 在這支後面才載，等 load）
      window.addEventListener('load', () => { try { if (root.KidsDaily._core.finTimes(JSON.parse(localStorage.getItem('kids_done') || '{}'), u.id) >= 2) $('lede').insertAdjacentHTML('afterend', OLD('fi-old')); } catch (e) { } });
    }
    let hold = 0;   // 換題後 350ms 內不收點擊：連點兩下不會一次答掉兩題（QA #2）
    const holdNext = () => { hold = Date.now() + 350; };

    // 一題的畫面：QuizKit 題或 calc
    function qHtml(st, n, total) {
      const q = st.q;
      const body = q.type === 'calc'
        ? '<div class="fi-calc"><input id="fi-in" type="text" inputmode="numeric" autocomplete="off" aria-label="答案"' + (st.done ? ' disabled value="' + esc(st.val) + '"' : '') + '><span>' + esc(q.unit || '') + '</span>' + (st.done ? '' : '<button type="button" class="btn primary" data-fc="1">✅ 確定</button>') + '</div>'
        : root.QuizKit.body(st);
      return '<div class="prog"><span>第 ' + n + ' / ' + total + ' 題</span><span class="fi-d">' + '★'.repeat(q.d) + '☆'.repeat(3 - q.d) + '</span></div><p class="q-text">' + esc(q.q) + '</p>' + body + '<p class="msg" id="fi-msg"></p>';
    }
    function bindQ(box, st, onDone) {
      box.onclick = ev => {
        const b = ev.target.closest('[data-qk],[data-fc]'); if (!b || st.done || Date.now() < hold) return;
        if (b.dataset.fc) { const v = $('fi-in').value; if (!String(v).trim()) { $('fi-msg').textContent = '先填答案'; return; } st.val = v.trim(); st.done = true; st.right = calcOk(st.q, v); onDone(); return; }
        const r = root.QuizKit.act(st, b.dataset.qk, b.dataset.v);
        if (r.msg) $('fi-msg').textContent = r.msg;
        if (r.result != null) onDone(); else if (r.render) onDone(true);
      };
      const inp = box.querySelector('#fi-in'); if (inp) inp.onkeydown = e => { if (e.key === 'Enter') { const b = box.querySelector('[data-fc]'); if (b) b.click(); } };
    }
    const prep = q => q.type === 'calc' ? { q, done: false, right: false } : root.QuizKit.prep(q);
    const answer = q => q.type === 'calc' ? q.a + (q.unit || '') : root.QuizKit.answerText(q);
    // 學習幣（後端 kids-2026-12-02-d 認 finance）：一輪做完送 practice_round；頁面沒載 kids-coins.js 時什麼都不做
    const coinRound = (item, ok, total) => { try { root.KidsCoins && root.KidsCoins.report({ type: 'practice_round', item, correct: ok, total }); } catch (e) { } };

    // ✏️ 練：一題一題，答完馬上看對錯＋解析
    const prac = (() => {
      let i = 0, sts = [], started = false, grad = 0;
      function draw() {
        const box = $('prac');
        if (i >= u.prac.length && mk) {   // 錯題重練一輪結束（同全站：送 practice_round finance:mistakes）
          const ok = sts.filter(s => s.right).length;
          coinRound('finance:mistakes', ok, u.prac.length);
          box.innerHTML = '<div class="card center"><p class="res-tot">' + ok + ' / ' + u.prac.length + '</p><p>' + (grad ? '🎓 有 ' + grad + ' 題錯題畢業了！' : '') + root.KidsMistakes.leftLine('finance') + '</p>' +
            '<div class="row"><a class="btn" href="../mistakes.html#explore">📕 回錯題本</a><a class="btn primary" href="' + esc(location.search) + '">🔁 再練錯題</a></div></div>' +
            '<div class="card">' + sts.map((s, k) => '<div class="ri ' + (s.right ? 'ok' : 'no') + '"><span class="mk">' + (s.right ? '✓' : '✗') + '</span>' + (k + 1) + '. ' + esc(s.q.q) + (s.right ? '' : '<br><span class="right">答案：' + esc(answer(s.q)) + '</span>') + '</div>').join('') + '</div>';
          return;
        }
        if (i >= u.prac.length) {
          const ok = sts.filter(s => s.right).length;
          coinRound('finance:practice', ok, u.prac.length);
          box.innerHTML = '<div class="card center"><p class="res-tot">' + ok + ' / ' + u.prac.length + '</p><p>' + (ok >= 8 ? '好厲害！可以去考考看了 📝' : '錯的題目在 📕 錯題，再練一次就會了。') + '</p><div class="row"><button type="button" class="btn" id="p-again">🔁 再練一次</button><button type="button" class="btn primary" id="p-exam">去考試 📝</button></div></div>' +
            '<div class="card">' + sts.map((s, k) => '<div class="ri ' + (s.right ? 'ok' : 'no') + '"><span class="mk">' + (s.right ? '✓' : '✗') + '</span>' + (k + 1) + '. ' + esc(s.q.q) + (s.right ? '' : '<br><span class="right">答案：' + esc(answer(s.q)) + '</span>') + '</div>').join('') + '</div>';
          $('p-again').onclick = () => { started = false; start(); };
          $('p-exam').onclick = () => { setTab('exam'); scrollTo(0, 0); };
          return;
        }
        const st = sts[i];
        box.innerHTML = '<div class="card">' + qHtml(st, i + 1, u.prac.length) + (st.done ? '<div class="fb ' + (st.right ? 'ok' : 'no') + '"><b>' + (st.right ? '✓ 答對了！' : '✗ 再想想：答案是「' + esc(answer(st.q)) + '」') + '</b><br>' + esc(st.q.why) + '</div>' + (root.QuizKit.extra && st.q.type !== 'calc' ? root.QuizKit.extra(st) : '') + '<div class="row"><button type="button" class="btn primary big" id="p-next">' + (i + 1 < u.prac.length ? '下一題 ▶' : '看成績') + '</button></div>' : '') + '</div>';
        bindQ(box, st, rerender => { if (!rerender) { holdNext(); if (tick(st.right, st.q) === 'graduated') grad++; } draw(); });
        if (st.done) $('p-next').onclick = () => { if (Date.now() < hold) return; i++; holdNext(); draw(); scrollTo(0, 0); };
      }
      function start() { if (started) return; started = true; i = 0; grad = 0; sts = (mk ? u.prac : learnedLast(u.prac, okN)).map(prep); draw(); }   // 錯題重練照錯題本順序
      return { start };
    })();

    // 📝 考：5 題連續作答，交卷才看對錯
    const exam = (() => {
      let i = 0, sts = [], started = false;
      function draw() {
        const box = $('exam');
        if (i >= u.exam.length) {
          const ok = sts.filter(s => s.right).length, pass = ok >= PASS;
          coinRound('finance:quiz', ok, u.exam.length);
          const fs = pass ? finStep(u.id, 'p') : '';
          box.innerHTML = '<div class="card center"><p class="res-tot">' + ok + ' / ' + u.exam.length + '</p><p>' + (pass ? (ok === u.exam.length ? '全對！你是小小巴菲特 🏅<br>' + esc((u.passMsg || '').replace(/^及格了！/, '')) : esc(u.passMsg || '及格了！🎉')) : '差一點！去 📕 錯題看看，再考一次。') + '</p>' +
            // 12-08b：算不算要講清楚（以前沒看漫畫只有灰色小字、不及格和舊單元什麼都沒說）
            (!pass ? '<div class="fb no" id="fi-need">測驗 5 題要對 ' + PASS + ' 題，這個單元才算完成（這次對 ' + ok + ' 題）。</div>' : fs ? stHtml(fs) : '<div class="fb no" id="fi-need">還差一步：看完 📖 學 的漫畫（最後一格按「看完了 ✓」），這個單元才算完成。</div>') +
            '<div class="row">' + (pass && fs ? homeBtn() : '') + (pass && !fs ? '<button type="button" class="btn primary" id="x-learn">📖 去看漫畫</button>' : '') + '<button type="button" class="btn" id="x-again">🔁 再考一次</button></div></div>' +
            '<div class="card">' + sts.map((s, k) => '<div class="ri ' + (s.right ? 'ok' : 'no') + '"><span class="mk">' + (s.right ? '✓' : '✗') + '</span>' + (k + 1) + '. ' + esc(s.q.q) + '<br>' + (s.right ? '' : '<span class="right">答案：' + esc(answer(s.q)) + '</span><br>') + '<small>' + esc(s.q.why) + '</small></div>').join('') + '</div>';
          $('x-again').onclick = () => { started = false; start(); };
          if ($('x-learn')) $('x-learn').onclick = () => { setTab('learn'); scrollTo(0, 0); };
          return;
        }
        const st = sts[i];
        box.innerHTML = '<div class="card">' + qHtml(st, i + 1, u.exam.length) + '</div>';
        // 考試不給即時對錯：答完（選了／確定了）就換下一題
        bindQ(box, st, rerender => { if (rerender) { draw(); return; } tick(st.right, st.q); i++; holdNext(); draw(); scrollTo(0, 0); });
      }
      function start() { if (started) return; started = true; i = 0; sts = u.exam.map(prep); draw(); }
      return { start };
    })();

    // 📕 錯題：全站錯題本裡這個單元還沒畢業的題（●＝已經連續答對幾次）；「練這個單元的錯題」→ ?mistakes=1&u=<單元>
    function drawMk() {
      const live = root.KidsMistakes ? root.KidsMistakes.list('finance', u.id) : [], qs = mkQs(live, { [u.id]: u }, 99), c = {};
      live.forEach(e => { c[e.id] = e.c; });
      $('mk').innerHTML = '<div class="card"><h2>📕 這個單元的錯題</h2>' + (qs.length
        ? qs.map(q => '<div class="ri no"><span class="mk">✗</span>' + esc(q.q) + ' <span aria-label="連續答對 ' + c[q.id] + ' 次">' + '●'.repeat(c[q.id]) + '○'.repeat(3 - c[q.id]) + '</span><br><span class="right">答案：' + esc(answer(q)) + '</span><br><small>' + esc(q.why) + '</small></div>').join('') +
          '<div class="row"><a class="btn primary big" href="unit.html?mistakes=1&amp;u=' + u.id + '">▶ 練這個單元的錯題（' + qs.length + ' 題）</a></div>'
        : '<p>目前沒有錯題 👍</p>') + '<p class="muted">答錯的題會收進全站的 <a href="../mistakes.html#explore">📕 錯題本</a>，同一題連續答對 3 次就畢業 🎓</p></div>';
    }

    if (mk) { $('prac').hidden = false; prac.start(); return {}; }
    const t0 = (/[?&]tab=(prac|exam|mk)\b/.exec(location.search) || [])[1] || 'learn';
    $('tabs').hidden = false; setTab(t0);
    return { setTab };
  }
  // 錯題重練（unit.html?mistakes=1［&u=<單元>］；資料檔由 unit.html 照錯題本載好）：一輪最多 ROUND 題，最近答錯的先
  function mistakes(D, unit) {
    const KM = root.KidsMistakes, qs = mkQs(KM ? KM.list('finance', unit) : [], D, KM ? KM.ROUND : 30);
    if (!qs.length) {
      $('title').textContent = '📕 小小巴菲特錯題重練'; $('lede').textContent = '';
      $('prac').hidden = false;
      $('prac').innerHTML = '<div class="card center"><p>目前沒有' + (unit ? '這個單元的' : '') + '財商錯題 🎉</p><div class="row"><a class="btn" href="../mistakes.html#explore">📕 回錯題本</a><a class="btn primary" href="index.html">💰 回小小巴菲特</a></div></div>';
      return null;
    }
    return page({ id: unit || '', title: '小小巴菲特錯題重練', goal: (unit && D[unit] ? D[unit].title + ' · ' : '') + qs.length + ' 題，答完馬上看對錯；同一題連續答對 3 次就畢業 🎓', prac: qs }, true);
  }
  root.FinPage = Object.assign({ page, mistakes }, core);
})(typeof window !== 'undefined' ? window : globalThis);
