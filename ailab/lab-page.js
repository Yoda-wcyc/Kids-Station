/* lab-page.js — 🤖 AI・機器人實驗室的頁面（首頁章節地圖／關卡頁）。規格 kids-member/docs/AI_LAB_SPEC.md §2、§6、§11。
   - 規則、判定、進度、程式庫：ailab-core.js（AILab）；積木面板：panel.js（AILabPanel，方塊世界共用）；3D：assets/lab.js（LabView）。
   - 進度 kids_lab（只同步 s，syncmerge.js pg Bs1～3）；草稿 kids_lab_ws、程式庫 kids_bot_lib、語言 kids_bot_lang 只在本機。
   - 學習幣：每次 ▶ 執行 KidsCoins.answer(過關與否, 'ai')（算有效學習）；第一次過關 KidsCoins.report({type:'lab_level', item:'lab:L005', correct:星星, total:3})
     （後端還沒上線時被拒絕也不顯示錯誤）。不呼叫 KidsDaily（不進每日清單）、不進課程地圖／完成紀錄。
   - 登入：前 3 關免登入試玩；第 4 關起按 ▶ 要登入、吃 AI 的練習額度（跟 AI 小課一樣）。 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var Q = new URLSearchParams(location.search), LV = parseInt(Q.get('lv'), 10) || 0;
  var TEST = window.__HW_TEST__ === true || Q.get('test') === '1';
  var FREE = 3, CHAPTERS_READY = [1], SPEED = { 1: 0.5, 2: 0.25, 4: 0.12 };
  function ldJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function svJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  var lang = lsGet(AILab.LANG_KEY, 'zh') === 'en' ? 'en' : 'zh';
  var CH = [['順序', 'Sequence'], ['重複', 'Repeat'], ['巢狀重複與圖案', 'Nested loops'], ['判斷與感測', 'Sensing'], ['直到…為止', 'Until'], ['自訂指令與參數', 'Functions'], ['變數與計數', 'Variables'], ['清單與資料', 'Lists'], ['演算法', 'Algorithms'], ['AI 觀念', 'AI ideas']];
  var T = {
    zh: { title: '🤖 AI・機器人實驗室', back: '← 回學習島', intro: '用積木寫程式，指揮機器人小方在方塊地圖裡走路、挖、放、蓋。在這裡學會的，回到方塊世界真的能用！', ch: '第 {n} 章', soon: '即將推出', lv: '第 {n} 關', locked: '先過前一關', lib: '📚 我的程式庫', libNone: '還沒有存程式。過關時按「📚 存到程式庫」，在方塊世界也能用。', rename: '改名', del: '刪掉', concept: '📖 觀念課', conceptTip: '隨時都能看，跟第 10 章的 AI 關卡有關', game: '🎮 方塊世界的小方', gameOn: '小方已經在方塊世界的背包裡了！拿著它點地面放出來，就能用積木指揮它。', gameGo: '去方塊世界 ▶', gameOff: '第 1 章 10 關全部過關，方塊世界的背包裡就會出現小方（還差 {n} 關）。', goal: '🎯', starRule: '⭐⭐⭐ ≤ {n} 塊', hint: '💡 提示', steps: '步數 {n}', bag: '背包', bagEmpty: '背包空空的', ok3: '太厲害了！', ok: '過關了！', used: '用了 {b} 塊積木（3 顆星要 ≤ {s} 塊）', shorter: '還有一種更短的方法喔，再挑戰 3 顆星？', next: '下一關 ▶', again: '再挑戰 3 顆星', saveLib: '📚 存到程式庫', home: '回章節', fail: '小方停下來了', retry: '↺ 重來', sol: '看正解', solTip: '正解（看完自己排一次，照樣可以拿 3 顆星）：', ch1done: '🎉 第 1 章完成！方塊世界的背包裡出現機器人小方了！', gameLearn: '第 1 章全部過關後，方塊世界的小方也會這一招。', learnt: '學到：', stopped: '停下來了', closedLv: '這一關還沒打開，先過前一關喔', demo: '把「前進」拖到「▶ 開始」底下，接起來！', demoOk: '知道了', bubble: '小方說', concepts: [['ask-well', '怎麼問得好', '第 96 關前看'], ['hallucinate', 'AI 會唬爛', '第 97 關前看'], ['secrets', '秘密不能說', '第 98 關前看']], seen: '✓ 看過', blocks: { bot_forward: '前進', bot_turn_right: '右轉', bot_turn_left: '左轉', bot_dig: '挖', bot_place: '放', bot_pave: '鋪路' } },
    en: { title: '🤖 AI Robot Lab', back: '← Island', intro: 'Program Cubo the robot with blocks: walk, dig, place and build. What you learn here works in Block World too!', ch: 'Chapter {n}', soon: 'Coming soon', lv: 'Level {n}', locked: 'Clear the previous level first', lib: '📚 My programs', libNone: 'No saved programs yet. Tap "📚 Save" after clearing a level — you can use it in Block World.', rename: 'Rename', del: 'Delete', concept: '📖 Idea lessons', conceptTip: 'Open any time; they go with the AI levels in chapter 10', game: '🎮 Cubo in Block World', gameOn: 'Cubo is in your Block World bag! Place it on the ground and program it with blocks.', gameGo: 'Go to Block World ▶', gameOff: 'Clear all 10 levels of chapter 1 and Cubo appears in your Block World bag ({n} to go).', goal: '🎯', starRule: '⭐⭐⭐ ≤ {n} blocks', hint: '💡 Hint', steps: 'Steps {n}', bag: 'Bag', bagEmpty: 'Bag is empty', ok3: 'Amazing!', ok: 'Level clear!', used: 'You used {b} blocks (3 stars needs ≤ {s})', shorter: 'There is a shorter way. Try for 3 stars?', next: 'Next ▶', again: 'Try for 3 stars', saveLib: '📚 Save', home: 'Chapters', fail: 'Cubo stopped', retry: '↺ Reset', sol: 'Show answer', solTip: 'Answer (build it yourself — you can still get 3 stars):', ch1done: '🎉 Chapter 1 done! Cubo is now in your Block World bag!', gameLearn: 'After chapter 1, Cubo in Block World can do this too.', learnt: 'Learned: ', stopped: 'Stopped', closedLv: 'This level is locked. Clear the previous one first.', demo: 'Drag "move forward" under "▶ when run"!', demoOk: 'Got it', bubble: 'Cubo says', concepts: [['ask-well', 'Asking well', 'Before level 96'], ['hallucinate', 'AI can make things up', 'Before level 97'], ['secrets', 'Keep secrets safe', 'Before level 98']], seen: '✓ Seen', blocks: { bot_forward: 'move forward', bot_turn_right: 'turn right', bot_turn_left: 'turn left', bot_dig: 'dig', bot_place: 'place', bot_pave: 'pave' } }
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
    loadCh(1).then(function (C) {
      var L = lab(), total = 0; Object.keys(L.s).forEach(function (k) { total += L.s[k]; });
      var wrap = h('div', { class: 'al-wrap' });
      var langBtn = h('button', { class: 'btn al-lang', type: 'button', 'aria-label': lang === 'zh' ? 'English' : '中文', text: lang === 'zh' ? 'EN' : '中', onclick: function () { lang = lang === 'zh' ? 'en' : 'zh'; lsSet(AILab.LANG_KEY, lang); home(); } });
      wrap.appendChild(h('header', { class: 'al-top' }, [h('a', { class: 'btn', href: '../#s/ai', text: t('back') }), h('h1', { text: t('title') }), h('span', { class: 'al-total', text: '⭐ ' + total + '/300' }), langBtn]));
      wrap.appendChild(h('p', { class: 'al-intro', text: t('intro') }));
      // 10 章站牌
      var road = h('nav', { class: 'al-road' });
      CH.forEach(function (c, i) {
        var n = i + 1, ready = CHAPTERS_READY.indexOf(n) >= 0, st = 0; for (var k = n * 10 - 9; k <= n * 10; k++) st += L.s[k] || 0;
        road.appendChild(h('div', { class: 'al-stop' + (ready ? '' : ' off') }, [h('b', { text: n + '. ' + c[lang === 'en' ? 1 : 0] }), h('small', { text: ready ? '⭐ ' + st + '/30' : '🔒 ' + t('soon') })]));
      });
      wrap.appendChild(road);
      // 第 1 章關卡鈕
      var grid = h('div', { class: 'al-levels' });
      C.levels.forEach(function (lv) {
        var s = L.s[lv.n] || 0, open = AILab.isOpen(L, lv.n), crown = lv.n % 10 === 0;
        grid.appendChild(h(open ? 'a' : 'span', { class: 'al-lvbtn' + (open ? '' : ' locked') + (s ? ' done' : '') + (crown ? ' crown' : ''), href: open ? 'index.html?lv=' + lv.n : null, title: open ? tx(lv.name) : t('locked'), 'data-lv': lv.n },
          [h('b', { text: (crown ? '👑 ' : '') + lv.n }), h('span', { class: 'al-lvname', text: tx(lv.name) }), h('span', { class: 'al-lvstar', text: open ? starStr(s) : '🔒' })]));
      });
      wrap.appendChild(h('section', { class: 'al-card' }, [h('h2', { text: fill(t('ch'), { n: 1 }) + '　' + tx(C.title) }), grid]));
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
      window.LabPage = { mode: 'home' };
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
    var titleEl = h('b', { class: 'lv-title' }), goalEl = h('span', { class: 'lv-goal' }), starEl = h('span', { class: 'lv-rule' });
    var top = h('header', { class: 'lv-top' }, [h('a', { class: 'btn lv-back', href: 'index.html', 'aria-label': t('home'), text: '←' }), titleEl, goalEl, starEl, hintBtn]);
    var view = h('section', { class: 'lv-view' }, [canvas, sayEl, bagEl, h('div', { class: 'lv-ctl' }, [spBtn, stepsEl])]);
    var pHost = h('section', { class: 'lv-panel', id: 'lv-panel' }), card = h('div', { class: 'lv-card', id: 'lv-card', hidden: true });
    main.appendChild(h('div', { class: 'lv' }, [top, h('div', { class: 'lv-main' }, [view, pHost]), card]));
    function paint() {
      titleEl.textContent = fill(t('lv'), { n: lv.n }) + '　' + tx(lv.name); goalEl.textContent = t('goal') + ' ' + tx(lv.goal); starEl.textContent = fill(t('starRule'), { n: lv.stars.s3 });
      hintBtn.textContent = t('hint'); stepsEl.textContent = fill(t('steps'), { n: S.steps }); renderBag(); document.title = tx(lv.name) + '｜' + t('title').replace(/^🤖 /, '');
    }
    function say(s) { sayEl.textContent = s || ''; sayEl.hidden = !s; }
    function renderBag() {
      var ids = Object.keys(S.bag).filter(function (k) { return S.bag[k] > 0; });
      bagEl.textContent = t('bag') + '：' + (ids.length ? ids.map(function (id) { return (lang === 'en' ? id.replace(/_/g, ' ') : AILab.NAMES[id] || id) + ' ×' + S.bag[id]; }).join('、') : t('bagEmpty'));
    }
    function mapFor(i) { var m = AILab.levelWorld(lv, i ? (lv.variants || [])[i - 1] : null); return { cells: m.W.cells, size: lv.size, robot: m.robot, marks: m.W.marks, bag: m.W.bag }; }
    function resetMap(i) { var m = mapFor(i || 0); S.bag = Object.assign({}, m.bag); S.steps = 0; paint(); return S.view ? S.view.load(m) : Promise.resolve(); }
    // 3D
    LabView.create(canvas, { blocksUrl: '../game/hero-world/data/blocks.json' }).then(function (v) { S.view = v; return resetMap(0); }).then(function () { say('💬 ' + tx(lv.say)); })['catch'](function (e) { say('3D: ' + (e && e.message || e)); });
    // 積木面板
    var drafts = ldJ(AILab.WS_KEY, {}), draft = drafts && drafts[lv.n], saveT = 0;
    var bagIds = Object.keys(lv.bot.bag || {});
    S.panel = AILabPanel.create(pHost, {
      toolbox: lv.toolbox, workspace: draft || null, ast: draft ? null : lv.start || null, lang: lang, from: 'lab:' + lv.n, digUD: lv.n >= 17, placeUp: lv.n >= 26,
      choices: function () { return bagIds.map(function (id) { return [AILab.NAMES[id] || id, id]; }); },
      onRun: run, onStop: function () { S.stop = true; if (S.view && S.view.skip) S.view.skip(); }, onReset: function () { if (S.busy) return; hideCard(); S.panel.clearMarks(); resetMap(0); },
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

    function run(prog) {
      if (S.busy || !S.view) return;
      if (LV > FREE && window.KidsAuth) {   // 第 4 關起要登入、吃 AI 練習額度（跟 AI 小課一樣）
        if (KidsAuth.requireLogin && !KidsAuth.requireLogin('quiz')) return;
        if (KidsAuth.startActivity && !KidsAuth.startActivity('ai', function () { run(S.panel.program()); })) return;
      }
      var res = AILab.playLevel(lv, prog.ast, { lang: lang }), mi = res.win ? 0 : Math.max(0, res.failMap), m = res.maps[mi];
      S.last = res;
      try { if (window.KidsCoins && KidsCoins.answer) KidsCoins.answer(!!res.win, 'ai'); } catch (e) { }
      S.busy = true; S.stop = false; S.panel.running(true); hideCard(); say('');
      resetMap(mi).then(function () {
        var i = 0;
        function next() {
          if (S.stop || i >= m.trace.length) return done();
          var ev = m.trace[i++];
          S.panel.highlight(ev.bid, 'run');
          S.view.play(ev, TEST ? 0 : SPEED[S.speed]).then(function () {
            if (ev.ok) { if (ev.got) S.bag[ev.got] = (S.bag[ev.got] || 0) + 1; if (/^(place|pave|floor)$/.test(ev.op)) S.bag[ev.node[1]] = (S.bag[ev.node[1]] || 0) - 1; }
            S.steps = ev.n; paint();
            if (!ev.ok) S.panel.highlight(ev.bid, 'error');
            next();
          });
        }
        function done() {
          S.busy = false; S.panel.running(false);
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
      if (r.first) try { if (window.KidsCoins && KidsCoins.report) KidsCoins.report({ type: 'lab_level', item: 'lab:L' + pad(lv.n, 3), correct: res.stars, total: 3 })['catch'](function () { }); } catch (e) { }
      S.fails = 0; card.innerHTML = ''; card.hidden = false; card.className = 'lv-card win';
      var ch1 = lv.n === 10 && r.first && AILab.robotUnlocked(r.data), nextLv = C.levels.filter(function (x) { return x.n === lv.n + 1; })[0];
      var unlock = (AILab.UNLOCK[lv.n] || {}).blocks || [];
      card.appendChild(h('div', { class: 'lv-stars', 'aria-label': res.stars + ' stars', text: starStr(res.stars) }));
      card.appendChild(h('h2', { text: res.stars === 3 ? t('ok3') : t('ok') }));
      card.appendChild(h('p', { text: fill(t('used'), { b: res.blocks, s: lv.stars.s3 }) }));
      if (res.stars < 3) card.appendChild(h('p', { class: 'muted', text: t('shorter') }));
      card.appendChild(h('p', { text: t('learnt') + tx(lv.learn) }));
      if (unlock.length && !ch1) card.appendChild(h('p', { class: 'muted', text: '🎮 ' + unlock.map(function (b) { return t('blocks')[b] || b; }).join('、') + '：' + t('gameLearn') }));
      if (ch1) { card.appendChild(h('p', { class: 'lv-big', text: t('ch1done') })); card.classList.add('party'); }
      card.appendChild(h('div', { class: 'row wrap lv-btns' }, [
        nextLv ? h('a', { class: 'btn primary', href: 'index.html?lv=' + nextLv.n, 'data-act': 'next', text: t('next') }) : h('a', { class: 'btn primary', href: 'index.html', 'data-act': 'home', text: t('home') }),
        res.stars < 3 ? h('button', { class: 'btn', type: 'button', 'data-act': 'again', text: t('again'), onclick: function () { hideCard(); S.panel.clearMarks(); resetMap(0); } }) : null,
        h('button', { class: 'btn', type: 'button', 'data-act': 'savelib', text: t('saveLib'), onclick: function () { hideCard(); var b = S.panel.el.querySelector('[data-act=save]'); if (b) b.click(); } })
      ]));
      say('');
    }
    function lose(res, m) {
      S.fails++; card.innerHTML = ''; card.hidden = false; card.className = 'lv-card lose';
      card.appendChild(h('div', { class: 'lv-bot', text: '🤖' }));
      card.appendChild(h('h2', { text: t('fail') }));
      card.appendChild(h('p', { class: 'lv-why', text: res.reason || m.msg }));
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
      list(lv.solution, 0);
      card.appendChild(box);
    }
    window.LabPage = { mode: 'level', lv: lv, S: S, panel: function () { return S.panel; }, view: function () { return S.view; }, run: function () { run(S.panel.program()); }, reset: function () { return resetMap(0); } };
  }

  // ================= 開始 =================
  if (LV) loadCh(Math.ceil(LV / 10)).then(level, function () { location.replace('index.html'); });
  else home();
})();
