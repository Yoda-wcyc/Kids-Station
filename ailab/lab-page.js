/* lab-page.js — 🤖 AI・機器人實驗室的頁面（首頁章節地圖／關卡頁）。規格 kids-member/docs/AI_LAB_SPEC.md §2、§6、§11。
   - 規則、判定、進度、程式庫：ailab-core.js（AILab）；積木面板：panel.js（AILabPanel，方塊世界共用）；3D：assets/lab.js（LabView）。
   - 進度 kids_lab（只同步 s，syncmerge.js pg Bs1～3）；草稿 kids_lab_ws、程式庫 kids_bot_lib、語言 kids_bot_lang 只在本機。
   - 學習幣：每次 ▶ 執行 KidsCoins.answer(過關與否, 'ai')（算有效學習）；第一次過關 KidsCoins.report({type:'lab_level', item:'lab:L005', correct:星星, total:3})
     （後端還沒上線時被拒絕也不顯示錯誤）。不進每日清單、課程地圖／完成紀錄；每日學習紀錄（家長週報）有記（KidsDaily.rec）。
   - 第 31 關起 </> 看程式碼；第 49 關起 ⏭ 一步一步；第 10 章：例子盒（ai.pool）、改獎勵（ai.editReward）、觀念課連結（concept）。
   - 登入：前 3 關免登入試玩；第 4 關起按 ▶ 要登入、吃 AI 的練習額度（跟 AI 小課一樣）。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var Q = new URLSearchParams(location.search), LV = parseInt(Q.get('lv'), 10) || 0;
  var TEST = window.__HW_TEST__ === true || Q.get('test') === '1';
  var FREE = 3, SPEED = { 1: 0.5, 2: 0.25, 4: 0.12 }, LONG = 80;
  function ldJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function svJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  var lang = lsGet(AILab.LANG_KEY, 'zh') === 'en' ? 'en' : 'zh';
  var CH = [['順序', 'Sequence'], ['重複', 'Repeat'], ['巢狀重複與圖案', 'Nested loops'], ['判斷與感測', 'Sensing'], ['直到…為止', 'Until'], ['自訂指令與參數', 'Functions'], ['變數與計數', 'Variables'], ['清單與資料', 'Lists'], ['演算法', 'Algorithms'], ['AI 觀念', 'AI ideas']];
  var T = {
    zh: { title: '🤖 AI・機器人實驗室', back: '← 回學習島', intro: '用積木寫程式，指揮機器人小方在方塊地圖裡走路、挖、放、蓋。在這裡學會的，回到方塊世界真的能用！', ch: '第 {n} 章', soon: '即將推出', lv: '第 {n} 關', locked: '先過前一關', lib: '📚 我的程式庫', libNone: '還沒有存程式。過關時按「📚 存到程式庫」，在方塊世界也能用。', rename: '改名', del: '刪掉', concept: '📖 觀念課', conceptTip: '隨時都能看，跟第 10 章的 AI 關卡有關', game: '🎮 方塊世界的小方', gameOn: '小方已經在方塊世界的背包裡了！拿著它點地面放出來，就能用積木指揮它。', gameGo: '去方塊世界 ▶', gameOff: '第 1 章 10 關全部過關，方塊世界的背包裡就會出現小方（還差 {n} 關）。', goal: '🎯', starRule: '⭐⭐⭐ ≤ {n} 塊', hint: '💡 提示', steps: '步數 {n}', bag: '背包', bagEmpty: '空空的', ok3: '太厲害了！', ok: '過關了！', used: '用了 {b} 塊積木（3 顆星要 ≤ {s} 塊）', shorter: '還有一種更短的方法喔，再挑戰 3 顆星？', next: '下一關 ▶', again: '再挑戰 3 顆星', saveLib: '📚 存到程式庫', home: '回章節', fail: '小方停下來了', retry: '↺ 重來', sol: '看正解', solTip: '正解（看完自己排一次，照樣可以拿 3 顆星）：', ch1done: '🎉 第 1 章完成！方塊世界的背包裡出現機器人小方了！', gameLearn: '第 1 章全部過關後，方塊世界的小方也會這一招。', learnt: '學到：', stopped: '停下來了', closedLv: '這一關還沒打開，先過前一關喔', demo: '把「前進」拖到「▶ 開始」底下，接起來！', demoOk: '知道了', bubble: '小方說', concepts: [['ask-well', '怎麼問得好', '第 92 關前看'], ['hallucinate', 'AI 會唬爛', '第 94 關前看'], ['secrets', '秘密不能說', '第 99 關前看']], seen: '✓ 看過', gameLearnOn: '方塊世界的小方也學會了！', starRuleA: '⭐⭐⭐ ≤ {n} 步', starRuleL: '⭐⭐⭐ 看 ≤ {n} 次', usedA: '用了 {b} 步（3 顆星要 ≤ {s} 步）', usedL: '看了 {b} 次（3 顆星要 ≤ {s} 次）', step: '⏭ 一步一步', stepTip: '按 ⏭ 做下一步', said: '🤖 小方說：', flood: '🌊 從旗子一圈一圈算距離…', learn: '🧠 練習中…第 {n} 回', learned: '🧠 練好了：數字越大＝從那格出發越好', examples: '🧺 例子盒：點一下放進籃子（再點換籃子／拿出來）', reward: '🎁 獎勵（可以改）', rw: { flag: '走到旗子', water: '走進水裡', crystal: '撿到水晶', step: '每走一步', wall: '撞牆' }, conceptLv: '📖 觀念課', grad: '🎓 小方畢業了！實驗室和方塊世界的小方都戴上畢業帽了！', skip: '⏩ 跳到結果', mustUse: '這一關一定要用到{b}', noUse: '這一關不能用{b}' },
    en: { title: '🤖 AI Robot Lab', back: '← Island', intro: 'Program Cubo the robot with blocks: walk, dig, place and build. What you learn here works in Block World too!', ch: 'Chapter {n}', soon: 'Coming soon', lv: 'Level {n}', locked: 'Clear the previous level first', lib: '📚 My programs', libNone: 'No saved programs yet. Tap "📚 Save" after clearing a level — you can use it in Block World.', rename: 'Rename', del: 'Delete', concept: '📖 Idea lessons', conceptTip: 'Open any time; they go with the AI levels in chapter 10', game: '🎮 Cubo in Block World', gameOn: 'Cubo is in your Block World bag! Place it on the ground and program it with blocks.', gameGo: 'Go to Block World ▶', gameOff: 'Clear all 10 levels of chapter 1 and Cubo appears in your Block World bag ({n} to go).', goal: '🎯', starRule: '⭐⭐⭐ ≤ {n} blocks', hint: '💡 Hint', steps: 'Steps {n}', bag: 'Bag', bagEmpty: 'empty', ok3: 'Amazing!', ok: 'Level clear!', used: 'You used {b} blocks (3 stars needs ≤ {s})', shorter: 'There is a shorter way. Try for 3 stars?', next: 'Next ▶', again: 'Try for 3 stars', saveLib: '📚 Save', home: 'Chapters', fail: 'Cubo stopped', retry: '↺ Reset', sol: 'Show answer', solTip: 'Answer (build it yourself — you can still get 3 stars):', ch1done: '🎉 Chapter 1 done! Cubo is now in your Block World bag!', gameLearn: 'After chapter 1, Cubo in Block World can do this too.', learnt: 'Learned: ', stopped: 'Stopped', closedLv: 'This level is locked. Clear the previous one first.', demo: 'Drag "move forward" under "▶ when run"!', demoOk: 'Got it', bubble: 'Cubo says', concepts: [['ask-well', 'Asking well', 'Before level 92'], ['hallucinate', 'AI can make things up', 'Before level 94'], ['secrets', 'Keep secrets safe', 'Before level 99']], seen: '✓ Seen', gameLearnOn: 'Cubo in Block World learned it too!', starRuleA: '⭐⭐⭐ ≤ {n} steps', starRuleL: '⭐⭐⭐ ≤ {n} looks', usedA: 'You used {b} steps (3 stars needs ≤ {s})', usedL: 'You looked {b} times (3 stars needs ≤ {s})', step: '⏭ Step', stepTip: 'Tap ⏭ for the next step', said: '🤖 Cubo says: ', flood: '🌊 Spreading distance from the flag…', learn: '🧠 Practising… round {n}', learned: '🧠 Done: bigger number = better place to start from', examples: '🧺 Examples: tap to put in a basket (tap again to switch / take out)', reward: '🎁 Rewards (you can change them)', rw: { flag: 'reach the flag', water: 'step into water', crystal: 'get a crystal', step: 'each step', wall: 'bump a wall' }, conceptLv: '📖 Idea lesson', grad: '🎓 Cubo graduated! Now Cubo wears a graduation cap here and in Block World!', skip: '⏩ Skip to end', mustUse: 'You must use {b} in this level', noUse: "You can't use {b} in this level" }
  };
  function t(k) { return T[lang][k]; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function tx(o) { return !o ? '' : typeof o === 'string' ? o : o[lang] || o.zh || ''; }
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { var v = attrs[k]; if (v == null || v === false) return; if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var pad = function (n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; };
  function lab() { return AILab.normLab(ldJ(AILab.KEY, {})); }
  function starStr(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  function touchSync() { try { if (window.KESync && KESync.touch) KESync.touch(); } catch (e) { } }
  function loadCh(n) { return fetch('levels/ch' + pad(n, 2) + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }); }

  // ================= 首頁 =================
  function home() {
    document.body.className = 'al-home';
    var main = $('#al'); main.innerHTML = '';
    Promise.all(CH.map(function (c, i) { return loadCh(i + 1)['catch'](function () { return null; }); })).then(function (ALLC) {
      if (!ALLC[0]) throw new Error('levels');
      var L = lab(), total = 0, ready = ALLC.map(function (c) { return !!c; });
      // 預設顯示：網址 ?ch=、不然是「已經打開、還沒過」的第一關所在的章
      var pick = parseInt(Q.get('ch'), 10) || 0;
      if (!(pick >= 1 && pick <= 10 && ready[pick - 1])) { pick = 1; for (var n0 = 1; n0 <= 100; n0++) { if (!ready[Math.ceil(n0 / 10) - 1]) break; if (AILab.isOpen(L, n0) && !(L.s[n0] >= 1)) { pick = Math.ceil(n0 / 10); break; } pick = Math.ceil(n0 / 10); } }
      var C = ALLC[pick - 1]; Object.keys(L.s).forEach(function (k) { total += L.s[k]; });
      var wrap = h('div', { class: 'al-wrap' });
      var langBtn = h('button', { class: 'btn al-lang', type: 'button', 'aria-label': lang === 'zh' ? 'English' : '中文', text: lang === 'zh' ? 'EN' : '中', onclick: function () { lang = lang === 'zh' ? 'en' : 'zh'; lsSet(AILab.LANG_KEY, lang); home(); } });
      wrap.appendChild(h('header', { class: 'al-top' }, [h('a', { class: 'btn', href: '../#s/ai', text: t('back') }), h('h1', { text: t('title') }), h('span', { class: 'al-total', text: '⭐ ' + total + '/300' }), langBtn]));
      wrap.appendChild(h('p', { class: 'al-intro', text: t('intro') }));
      // 10 章站牌
      var road = h('nav', { class: 'al-road' });
      CH.forEach(function (c, i) {
        var n = i + 1, ok = ready[i], st = 0; for (var k = n * 10 - 9; k <= n * 10; k++) st += L.s[k] || 0;
        road.appendChild(h(ok ? 'a' : 'div', { class: 'al-stop' + (ok ? '' : ' off') + (n === pick ? ' cur' : ''), href: ok ? 'index.html?ch=' + n : null, 'data-ch': n }, [h('b', { text: n + '. ' + c[lang === 'en' ? 1 : 0] }), h('small', { text: ok ? '⭐ ' + st + '/30' : '🔒 ' + t('soon') })]));
      });
      wrap.appendChild(road);
      // 第 1 章關卡鈕
      var grid = h('div', { class: 'al-levels' });
      C.levels.forEach(function (lv) {
        var s = L.s[lv.n] || 0, open = AILab.isOpen(L, lv.n), crown = lv.n % 10 === 0;
        grid.appendChild(h(open ? 'a' : 'span', { class: 'al-lvbtn' + (open ? '' : ' locked') + (s ? ' done' : '') + (crown ? ' crown' : ''), href: open ? 'index.html?lv=' + lv.n : null, title: open ? tx(lv.name) : t('locked'), 'data-lv': lv.n },
          [h('b', { text: (crown ? '👑 ' : '') + lv.n }), h('span', { class: 'al-lvname', text: tx(lv.name) }), h('span', { class: 'al-lvstar', text: open ? starStr(s) : '🔒' })]));
      });
      wrap.appendChild(h('section', { class: 'al-card', id: 'al-ch' }, [h('h2', { text: fill(t('ch'), { n: pick }) + '　' + tx(C.title) }), grid]));
      // 方塊世界的小方
      var left = AILab.ROBOT_UNLOCK.filter(function (n) { return !(L.s[n] >= 1); }).length;
      wrap.appendChild(h('section', { class: 'al-card al-game' }, [h('h2', { text: t('game') }), h('p', { text: left ? fill(t('gameOff'), { n: left }) : t('gameOn') }), left ? null : h('a', { class: 'btn primary', href: '../game/hero-world/', text: t('gameGo') })]));
      // 程式庫
      var lib = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000), list = h('div', { class: 'al-lib' });
      if (!lib.progs.length) list.appendChild(h('p', { class: 'muted', text: t('libNone') }));
      lib.progs.forEach(function (p) {
        var m = /^lab:(\d+)$/.exec(p.from);
        list.appendChild(h('div', { class: 'al-libitem' }, [h('div', { class: 'al-libname' }, [h('b', { text: p.name }), h('small', { class: 'muted', text: (m ? fill(t('lv'), { n: m[1] }) : '🎮') + '・' + p.blocks + (lang === 'en' ? ' blocks' : ' 塊積木') })]),
          h('button', { class: 'btn', type: 'button', text: t('rename'), onclick: function () { var nm = prompt(t('rename'), p.name); if (nm == null) return; var L2 = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000); nm = String(nm).trim().slice(0, AILab.NAME_MAX); L2.progs.forEach(function (x) { if (x.id === p.id && nm) x.name = nm; }); svJ(AILab.LIB_KEY, L2); home(); } }),
          h('button', { class: 'btn danger', type: 'button', text: t('del'), onclick: function () { var L2 = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000); L2.progs = L2.progs.filter(function (x) { return x.id !== p.id; }); svJ(AILab.LIB_KEY, L2); home(); } })]));
      });
      wrap.appendChild(h('section', { class: 'al-card' }, [h('h2', { text: t('lib') + '（' + lib.progs.length + '/' + AILab.LIB_MAX + '）' }), list]));
      // 觀念課（原本 AI 小課堂 3 課，頁面不動；看過打 ✓＝kids_done.ai）
      var done = (ldJ('kids_done', {}) || {}).ai || {}, cc = h('div', { class: 'al-concepts' });
      t('concepts').forEach(function (c) { cc.appendChild(h('a', { class: 'al-concept', href: '../ai/' + c[0] + '.html' }, [h('b', { text: c[1] }), h('small', { class: 'muted', text: c[2] }), done[c[0]] ? h('span', { class: 'al-seen', text: t('seen') }) : null])); });
      wrap.appendChild(h('section', { class: 'al-card' }, [h('h2', { text: t('concept') }), h('p', { class: 'muted', text: t('conceptTip') }), cc]));
      main.appendChild(wrap);
      window.LabPage = { mode: 'home', ch: pick, ready: ready };
    })['catch'](function (e) { main.textContent = String(e && e.message || e); });
  }

  // ================= 關卡頁 =================
  function level(C) {
    var lv = C.levels.filter(function (x) { return x.n === LV; })[0];
    if (!lv) { location.replace('index.html'); return; }
    var main = $('#al');
    if (!AILab.isOpen(lab(), LV) && !Q.get('preview')) { main.innerHTML = ''; main.appendChild(h('div', { class: 'al-wrap' }, [h('p', { class: 'center', text: t('closedLv') }), h('p', { class: 'center' }, [h('a', { class: 'btn primary', href: 'index.html', text: t('home') })])])); return; }
    document.body.className = 'al-level';
    main.innerHTML = '';
    var S = { busy: false, stop: false, fails: 0, hintI: 0, speed: +lsGet('kids_lab_speed', '1') || 1, bag: {}, steps: 0, view: null, panel: null, last: null };
    if (!SPEED[S.speed]) S.speed = 1;
    var canvas = h('canvas', { id: 'lv-3d', 'aria-label': '3D' });
    var sayEl = h('div', { class: 'lv-say', id: 'lv-say' }), bagEl = h('div', { class: 'lv-bag', id: 'lv-bag' }), stepsEl = h('span', { class: 'lv-steps', id: 'lv-steps' });
    var spBtn = h('button', { class: 'btn lv-speed', type: 'button', 'data-act': 'speed', onclick: function () { S.speed = S.speed === 1 ? 2 : S.speed === 2 ? 4 : 1; lsSet('kids_lab_speed', S.speed); spBtn.textContent = S.speed + 'x'; } }, [String(S.speed) + 'x']);
    var hintBtn = h('button', { class: 'btn lv-hint', type: 'button', 'data-act': 'hint', onclick: showHint });
    var stepBtn = lv.n >= 49 ? h('button', { class: 'btn lv-step', type: 'button', 'data-act': 'step', onclick: function () { if (S.waitStep) { var w = S.waitStep; S.waitStep = null; w(); } else if (!S.busy) run(S.panel.program(), true); } }) : null;
    var conceptA = lv.concept && /^(ask-well|hallucinate|secrets)$/.test(lv.concept) ? h('a', { class: 'btn lv-concept', href: '../ai/' + lv.concept + '.html', 'data-act': 'concept' }) : null;
    var titleEl = h('b', { class: 'lv-title' }), goalEl = h('span', { class: 'lv-goal' }), starEl = h('span', { class: 'lv-rule' });
    var top = h('header', { class: 'lv-top' }, [h('a', { class: 'btn lv-back', href: 'index.html?ch=' + Math.ceil(lv.n / 10), 'aria-label': t('home'), text: '←' }), titleEl, goalEl, starEl, hintBtn, conceptA]);
    var aiBox = lv.ai && (lv.ai.pool || (lv.ai.editReward || []).length) ? h('div', { class: 'lv-ai', id: 'lv-ai' }) : null;
    // ⏩ 跳到結果：跑的時候才出現，剩下的動作一次做完
    var skipBtn = h('button', { class: 'btn lv-skip', type: 'button', 'data-act': 'skip', hidden: true, onclick: function () { if (!S.busy) return; S.skip = true; if (S.view && S.view.skip) S.view.skip(); if (S.waitStep) { var w = S.waitStep; S.waitStep = null; w(); } } });
    var view = h('section', { class: 'lv-view' }, [canvas, sayEl, bagEl, aiBox, h('div', { class: 'lv-ctl' }, [spBtn, stepBtn, skipBtn, stepsEl])]);
    var pHost = h('section', { class: 'lv-panel', id: 'lv-panel' }), card = h('div', { class: 'lv-card', id: 'lv-card', hidden: true });
    main.appendChild(h('div', { class: 'lv' }, [top, h('div', { class: 'lv-main' }, [view, pHost]), card]));
    function paint() {
      titleEl.textContent = fill(t('lv'), { n: lv.n }) + '　' + tx(lv.name); goalEl.textContent = t('goal') + ' ' + tx(lv.goal); starEl.textContent = fill(t(lv.stars.by === 'actions' ? 'starRuleA' : lv.stars.by === 'looks' ? 'starRuleL' : 'starRule'), { n: lv.stars.s3 });
      if (stepBtn) stepBtn.textContent = t('step'); skipBtn.textContent = t('skip'); if (conceptA) conceptA.textContent = t('conceptLv'); renderAi();
      hintBtn.textContent = t('hint'); stepsEl.textContent = fill(t('steps'), { n: S.steps }); renderBag(); document.title = tx(lv.name) + '｜' + t('title').replace(/^🤖 /, '');
    }
    function say(s) { sayEl.textContent = s || ''; sayEl.hidden = !s; }
    function renderBag() {
      var ids = Object.keys(S.bag).filter(function (k) { return S.bag[k] > 0; });
      bagEl.textContent = t('bag') + (lang === 'en' ? ': ' : '：') + (ids.length ? ids.map(function (id) { return bname(id) + ' ×' + S.bag[id]; }).join(lang === 'en' ? ', ' : '、') : t('bagEmpty'));
    }
    function mapFor(i) { var m = AILab.levelWorld(lv, i ? (lv.variants || [])[i - 1] : null); return { cells: m.W.cells, size: lv.size, robot: m.robot, marks: Object.assign({}, m.W.marks, { bonus: (lv.ai && lv.ai.bonus) || [] }), bag: m.W.bag, cam: lv.cam }; }
    // 第 10 章：例子盒（點一下放進第 1 個籃子 → 第 2 個 → 拿出來）、可以改的獎勵
    S.examples = ((lv.ai && lv.ai.examples) || []).map(function (e) { return [e[0], e[1]]; }); S.reward = Object.assign({}, (lv.ai && lv.ai.reward) || {});
    function bname(id) { return lang === 'en' ? (AILabPanel.EN_NAMES[id] || id.replace(/_/g, ' ')) : AILab.NAMES[id] || id; }
    function renderAi() {
      if (!aiBox) return; aiBox.innerHTML = ''; var ai = lv.ai, cls = ai.classes || ['A', 'B'];
      if (ai.pool) {
        aiBox.appendChild(h('b', { text: t('examples') }));
        var pool = h('div', { class: 'lv-pool' });
        ai.pool.forEach(function (id) {
          var e = S.examples.filter(function (x) { return x[0] === id; })[0], k = e ? cls.indexOf(e[1]) : -1;
          pool.appendChild(h('button', { class: 'lv-ex' + (k >= 0 ? ' c' + k : ''), type: 'button', 'data-ex': id, onclick: function () { if (S.busy) return; S.examples = S.examples.filter(function (x) { return x[0] !== id; }); if (k + 1 < cls.length) S.examples.push([id, cls[k + 1]]); renderAi(); } }, [bname(id)]));
        });
        aiBox.appendChild(pool);
        aiBox.appendChild(h('div', { class: 'lv-bk' }, cls.map(function (c, i) { var en = lang === 'en'; return h('div', { class: 'k' + i }, [h('small', { text: '🧺 ' + ((en && (ai.classesEn || [])[i]) || c) + (en ? ': ' : '：') + (S.examples.filter(function (x) { return x[1] === c; }).map(function (x) { return bname(x[0]); }).join(en ? ', ' : '、') || '—') })]); })));
      }
      (ai.editReward || []).length && aiBox.appendChild(h('b', { text: t('reward') }));
      (ai.editReward || []).forEach(function (k) {
        var v = +S.reward[k] || 0, out = h('output', { text: (v > 0 ? '+' : '') + v }), bump = function (d) { return function () { if (S.busy) return; S.reward[k] = Math.max(-20, Math.min(20, (+S.reward[k] || 0) + d)); renderAi(); }; };
        aiBox.appendChild(h('div', { class: 'lv-rw', 'data-rw': k }, [h('span', { text: (t('rw')[k] || k) }), h('button', { type: 'button', 'aria-label': '-1', onclick: bump(-1) }, ['−']), out, h('button', { type: 'button', 'aria-label': '+1', onclick: bump(1) }, ['＋'])]));
      });
    }
    function resetMap(i) { var m = mapFor(i || 0); S.bag = Object.assign({}, m.bag); S.steps = 0; paint(); return S.view ? S.view.load(m) : Promise.resolve(); }
    // 3D
    LabView.create(canvas, { blocksUrl: '../game/hero-world/data/blocks.json', hat: !!AILab.unlocks(lab()).caps.hat }).then(function (v) { S.view = v; return resetMap(0); }).then(function () { say('💬 ' + tx(lv.say)); })['catch'](function (e) { say('3D: ' + (e && e.message || e)); });
    // 積木面板
    var drafts = ldJ(AILab.WS_KEY, {}), draft = drafts && drafts[lv.n], saveT = 0;
    var bagIds = Object.keys(lv.bot.bag || {}).concat((lv.marks && lv.marks.crystals || []).length ? ['crystal'] : []);
    // 方塊選單也要有：地圖上的礦（挖了會進背包：「背包裡有幾個」第 65、70、80、90 關）、「跟小方說」地點裡的方塊（第 92 關：金礦）；每張地圖都算
    [null].concat(lv.variants || []).forEach(function (v) {
      var W = AILab.levelWorld(lv, v).W, add = function (id) { if (id && bagIds.indexOf(id) < 0) bagIds.push(id); };
      Object.keys(W.cells).sort().forEach(function (k) { if (/_ore$/.test(W.cells[k])) add(W.cells[k]); });
      ((lv.ai && lv.ai.spots) || []).forEach(function (sp) { (sp.cells || []).forEach(function (c) { add(W.get(c[0], c[1], c[2])); }); });
    });
    S.panel = AILabPanel.create(pHost, {
      toolbox: AILab.toolboxFor(lv), allowed: lv.toolbox, workspace: draft || null, ast: draft ? null : lv.start || null, lang: lang, from: 'lab:' + lv.n, digUD: lv.n >= 17, placeUp: lv.n >= 26, showCode: lv.n >= 31, spots: (lv.ai && lv.ai.spots) || [],
      classes: ((lv.ai && lv.ai.classes) || []).map(function (c, i) { return [c, ((lv.ai.classesEn || [])[i]) || c]; }),
      choices: function () { return bagIds.map(function (id) { return [AILab.NAMES[id] || id, id]; }); },
      onRun: run, onStop: function () { S.stop = true; if (S.view && S.view.skip) S.view.skip(); }, onReset: function () { if (S.busy && !S.waitStep) return; endStep(); hideCard(); S.panel.clearMarks(); resetMap(0); },
      onChange: function (p) { clearTimeout(saveT); saveT = setTimeout(function () { svJ(AILab.WS_KEY, AILab.wsPut(ldJ(AILab.WS_KEY, {}), lv.n, p.ws)); }, 400); }
    });
    document.addEventListener('ailab-lang', function (e) { lang = e.detail === 'en' ? 'en' : 'zh'; paint(); if (!S.busy) say('💬 ' + tx(lv.say)); });
    paint(); say('💬 ' + tx(lv.say));
    // 第 1 關：第一次進來的拖曳示範
    if (lv.n === 1 && !lsGet('kids_bot_demo', '') && !TEST) {
      var demo = h('div', { class: 'lv-demo', 'data-act': 'demo' }, [h('div', { class: 'lv-hand', text: '👆' }), h('p', { text: t('demo') }), h('button', { class: 'btn primary', type: 'button', text: t('demoOk') })]);
      demo.addEventListener('click', function () { lsSet('kids_bot_demo', '1'); demo.remove(); });
      pHost.appendChild(demo);
    }
    function showHint() { var hs = lv.hints || []; if (!hs.length) return; say('💡 ' + tx(hs[S.hintI % hs.length])); S.hintI++; hintBtn.classList.remove('bounce'); }
    function hideCard() { card.hidden = true; card.innerHTML = ''; }

    function endStep() { if (S.waitStep) { S.stop = true; var w = S.waitStep; S.waitStep = null; w(); } }
    function wait(sec) { return new Promise(function (r) { setTimeout(r, TEST || S.skip ? 0 : sec * 1000); }); }
    function sp() { return SPEED[S.spd || S.speed]; }
    // 不動的事件：說（泡泡）、一圈一圈擴散（數字一圈一圈亮）、練習（10 張快照）
    function show(ev) {
      if (ev.op === 'say') { say(t('said') + ev.text); return wait(0.8 * sp() / 0.5); }
      if (ev.op === 'flood') { var acc = [], k = 0; say(t('flood')); return (function ring() { var push = function () { ev.rings[k++].forEach(function (c) { acc.push([c[0], c[1], c[2], c[3], '#1F6FB2']); }); }; if (S.skip) while (k < ev.rings.length) push(); if (k >= ev.rings.length || S.stop) { S.view.labels(acc); return Promise.resolve(); } push(); S.view.labels(acc); return wait(0.25 * sp() / 0.5).then(ring); })(); }
      if (ev.op === 'learn') { var j = 0; return (function frame() { if (S.skip && j < ev.frames.length - 1) j = ev.frames.length - 1; if (j >= ev.frames.length || S.stop) { say(t('learned')); return Promise.resolve(); } var fr = ev.frames[j++]; say(fill(t('learn'), { n: Math.round(j * ev.node[1] / ev.frames.length) })); S.view.labels(fr.map(function (c) { return [c[0], c[1], c[2], c[3], c[3] > 0 ? '#1F7A45' : c[3] < 0 ? '#B3261E' : '#6B7785']; })); return wait(0.3 * sp() / 0.5).then(frame); })(); }
      return null;
    }
    function run(prog, stepMode) {
      if (S.busy || !S.view) return;
      if (LV > FREE && window.KidsAuth) {   // 第 4 關起要登入、吃 AI 練習額度（跟 AI 小課一樣）
        if (KidsAuth.requireLogin && !KidsAuth.requireLogin('quiz')) return;
        if (KidsAuth.startActivity && !KidsAuth.startActivity('ai', function () { run(S.panel.program()); })) return;
      }
      var res = AILab.playLevel(lv, prog.ast, { lang: lang, examples: S.examples, reward: S.reward }), mi = res.win ? 0 : Math.max(0, res.failMap), m = res.maps[mi];
      S.last = res;
      try { if (window.KidsCoins && KidsCoins.answer) KidsCoins.answer(!!res.win, 'ai'); } catch (e) { }
      // 每日學習紀錄（家長週報）：一次 ▶ 算一題；這一關過關過 2 次以上＝舊題（prev 2，照全站規則不算）；本機 kids_lab_ok 記過關次數，不同步
      var okN = ldJ('kids_lab_ok', {}) || {}, prev = +okN[lv.n] || 0;
      if (window.KidsDaily) KidsDaily.rec('ai', !!res.win, null, prev, null, { id: 'lab:' + Math.ceil(lv.n / 10), name: '機器人實驗室第 ' + Math.ceil(lv.n / 10) + ' 章' });
      if (res.win) { okN[lv.n] = prev + 1; svJ('kids_lab_ok', okN); }
      S.busy = true; S.stop = false; S.skip = false; S.panel.running(true); hideCard(); say('');
      S.spd = m.trace.length > LONG ? 4 : S.speed; spBtn.textContent = S.spd + 'x';   // 超過約 80 步：自動 4 倍速
      skipBtn.hidden = false;
      resetMap(mi).then(function () {
        var i = 0;
        function next() {
          if (S.stop || i >= m.trace.length) return done();
          var ev = m.trace[i++];
          if (!S.skip) S.panel.highlight(ev.bid, 'run');
          (show(ev) || S.view.play(ev, TEST || S.skip ? 0 : sp())).then(function () {
            if (ev.bag) S.bag = Object.assign({}, ev.bag);
            S.steps = ev.n; if (!S.skip || i >= m.trace.length) paint();
            if (!ev.ok) S.panel.highlight(ev.bid, 'error');
            if (stepMode && ev.ok && i < m.trace.length && !S.stop && !S.skip) { say(t('stepTip')); S.waitStep = next; } else next();
          });
        }
        function done() {
          S.busy = false; S.waitStep = null; S.panel.running(false); S.skip = false; S.spd = 0; skipBtn.hidden = true; spBtn.textContent = S.speed + 'x'; paint();
          if (m.trace.length && !m.trace[m.trace.length - 1].ok) S.panel.highlight(m.trace[m.trace.length - 1].bid, 'error');
          if (S.stop) { say('■ ' + t('stopped')); return; }
          if (res.win) win(res, prog); else lose(res, m);
        }
        next();
      });
    }
    function win(res, prog) {
      var r = AILab.record(ldJ(AILab.KEY, {}), lv.n, res.stars, res.blocks, res.actions);
      svJ(AILab.KEY, r.data); touchSync();
      if (AILab.unlocks(r.data).caps.hat && S.view.setHat) S.view.setHat(true);   // 第 100 關過了：小方戴上畢業帽
      if (r.first) try { if (window.KidsCoins && KidsCoins.report) KidsCoins.report({ type: 'lab_level', item: 'lab:L' + pad(lv.n, 3), correct: res.stars, total: 3 })['catch'](function () { }); } catch (e) { }
      S.fails = 0; card.innerHTML = ''; card.hidden = false; card.className = 'lv-card win';
      var ch1 = lv.n === 10 && r.first && AILab.robotUnlocked(r.data), nextLv = C.levels.filter(function (x) { return x.n === lv.n + 1; })[0];
      var unlock = (AILab.UNLOCK[lv.n] || {}).blocks || [];
      card.appendChild(h('div', { class: 'lv-stars', 'aria-label': res.stars + ' stars', text: starStr(res.stars) }));
      card.appendChild(h('h2', { text: res.stars === 3 ? t('ok3') : t('ok') }));
      card.appendChild(h('p', { text: fill(t(lv.stars.by === 'actions' ? 'usedA' : lv.stars.by === 'looks' ? 'usedL' : 'used'), { b: lv.stars.by === 'actions' ? res.actions : lv.stars.by === 'looks' ? res.looks : res.blocks, s: lv.stars.s3 }) }));
      if (res.stars < 3) card.appendChild(h('p', { class: 'muted', text: t('shorter') }));
      card.appendChild(h('p', { text: t('learnt') + tx(lv.learn) }));
      if (unlock.length && !ch1) card.appendChild(h('p', { class: 'muted', text: '🎮 ' + unlock.map(function (b) { return String(AILabPanel.T[lang][b] || b).replace(/%\d/g, '').replace(/\s+/g, ' ').trim(); }).join('、') + '：' + (AILab.robotUnlocked(r.data) ? t('gameLearnOn') : t('gameLearn')) }));
      if (ch1) { card.appendChild(h('p', { class: 'lv-big', text: t('ch1done') })); card.classList.add('party'); }
      if (lv.n === 100 && r.first) { card.appendChild(h('p', { class: 'lv-big', text: t('grad') })); card.classList.add('party'); }
      card.appendChild(h('div', { class: 'row wrap lv-btns' }, [
        nextLv || lv.n % 10 === 0 && lv.n < 100 ? h('a', { class: 'btn primary', href: 'index.html?lv=' + (lv.n + 1), 'data-act': 'next', text: t('next') }) : h('a', { class: 'btn primary', href: 'index.html?ch=' + Math.ceil(lv.n / 10), 'data-act': 'home', text: t('home') }),
        res.stars < 3 ? h('button', { class: 'btn', type: 'button', 'data-act': 'again', text: t('again'), onclick: function () { hideCard(); S.panel.clearMarks(); resetMap(0); } }) : null,
        h('button', { class: 'btn', type: 'button', 'data-act': 'savelib', text: t('saveLib'), onclick: function () { hideCard(); var b = S.panel.el.querySelector('[data-act=save]'); if (b) b.click(); } })
      ]));
      say('');
    }
    function lose(res, m) {
      S.fails++; card.innerHTML = ''; card.hidden = false; card.className = 'lv-card lose';
      card.appendChild(h('div', { class: 'lv-bot', text: '🤖' }));
      card.appendChild(h('h2', { text: t('fail') }));
      // 沒過的格子在 3D 標紅叉；少用／不能用的積木寫出名字（例：一定要用到「自訂指令」）
      var bn = function (b) { b = b.replace('procedures_call', 'procedures_def'); var s = String(AILabPanel.T[lang][b] || b), a = s.split('%')[0].trim(); return a || s.replace(/%\d/g, '').replace(/\s+/g, ' ').trim() || b; };
      var need = (m.need || []).map(function (b) { return lang === 'en' ? '"' + bn(b) + '"' : '「' + bn(b) + '」'; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(lang === 'en' ? ', ' : '、');
      var why = !res.blocks ? res.reason : need &&(m.miss || [])[0] === 'must' ? fill(t('mustUse'), { b: need }) : need && (m.miss || [])[0] === 'noUse' ? fill(t('noUse'), { b: need }) : res.reason || m.msg;
      if ((m.cells || []).length && S.view) S.view.labels(m.cells.map(function (c) { return [c[0], c[1], c[2], '✗', '#B3261E']; }));
      card.appendChild(h('p', { class: 'lv-why', text: why }));
      var btns = h('div', { class: 'row wrap lv-btns' }, [
        h('button', { class: 'btn primary', type: 'button', 'data-act': 'redo', text: t('retry'), onclick: function () { hideCard(); S.panel.clearMarks(); resetMap(0); } }),
        h('button', { class: 'btn' + (S.fails >= 3 ? ' bounce' : ''), type: 'button', 'data-act': 'hint2', text: t('hint'), onclick: function () { hideCard(); showHint(); } }),
        S.fails >= 5 ? h('button', { class: 'btn', type: 'button', 'data-act': 'sol', text: t('sol'), onclick: function () { showSol(); } }) : null
      ]);
      card.appendChild(btns);
      if (S.fails >= 3) hintBtn.classList.add('bounce');
    }
    // 看正解：用小積木圖排出來（不會自動放進工作區）
    function showSol() {
      var box = h('div', { class: 'lv-sol' }, [h('p', { text: t('solTip') })]);
      var name = function (n) { var b = AILab.used([n])[0], tt = AILabPanel.T[lang], s = tt[b] || b; s = s.replace('%1', n[0] === 'dig' ? tt[n[1]] : n[1] ? (lang === 'en' ? n[1].replace(/_/g, ' ') : AILab.NAMES[n[1]] || n[1]) : '').replace('%2', n[2] ? tt[n[2]] : ''); return s; };
      var list = function (arr, depth) { (arr || []).forEach(function (n) { box.appendChild(h('span', { class: 'lv-chip c-' + (n[0] === 'fwd' || n[0] === 'turn' ? 'move' : n[0] === 'rep' || n[0] === 'if' ? 'ctrl' : 'build'), style: 'margin-left:' + depth * 18 + 'px', text: n[0] === 'rep' ? fill(AILabPanel.T[lang].controls_repeat.replace('%1', '{n}'), { n: n[1] }) : name(n) })); if (n[0] === 'rep') list(n[2], depth + 1); }); };
      if (lv.n >= 31) box.appendChild(h('div', { class: 'lv-solcode', text: AILab.toJS(lv.solution).map(function (l) { return l.t; }).join('\n') })); else list(lv.solution, 0);
      card.appendChild(box);
    }
    window.LabPage = { mode: 'level', lv: lv, S: S, step: function () { if (stepBtn) stepBtn.click(); }, panel: function () { return S.panel; }, view: function () { return S.view; }, run: function () { run(S.panel.program()); }, reset: function () { return resetMap(0); } };
  }

  // ================= 開始 =================
  if (LV) loadCh(Math.ceil(LV / 10)).then(level, function () { location.replace('index.html'); });
  else home();
})();
