/* panel.js — 🤖 積木面板元件（AI・機器人實驗室、方塊世界的小方共用同一個；規格 AI_LAB_SPEC §2-3、§4、§7）。
   window.AILabPanel.create(host, opt) → P。要先載 ailab-core.js（window.AILab）。Blockly 第一次用到才從 unpkg 載（固定 11.2.1＋SRI）。
   opt：toolbox（規格積木 id；'bot_start' 一定有）、allowed（能執行的積木，預設＝toolbox）、choices()→[[名字, 方塊 id]…]（放／鋪路／換腳下的方塊選單）、
        workspace（Blockly 存檔）或 ast（規格 AST）、lang（預設 kids_bot_lang）、from（'lab:5'｜'game'）、libMax、digUD（挖可以選上面／下面）、placeUp（放可以選前面上方）、
        onRun(prog)、onStop()、onReset()（沒給就不顯示）、onChange(prog)、extra（工具列後面多放的 DOM）、scale。
   prog＝{ast, blocks, used, ws}。P：ready（Promise）、program()、load(ws)、loadAst(ast)、highlight(bid, 'run'|'error')、clearMarks()、running(on)、
        setLang(l)、lang()、setToolbox(list)、resize()、dispose()、el、say(text)（面板上方的小提示）。
   只用自己定義的積木型別（名字照規格，不載 Blockly 內建積木），積木樹直接轉成 AST（不產生、不執行 JS）。 */
(function (G) {
  'use strict';
  var VER = '11.2.1', CDN = 'https://unpkg.com/blockly@' + VER + '/';
  var SRI = {
    'blockly_compressed.js': 'sha384-XUHBNjMPAtrIE6CLgbmj7dgkwR+ypOe+b/r3dB6x5jYQvh7zy4ZwTuMgKx52NOsJ',
    'msg/en.js': 'sha384-kUfPbP7ebuYZdCFklIrra7CcTQCDpy5bjGotEORIqQp1EaDrFiH0pDaG+t85D2q8',
    'msg/zh-hant.js': 'sha384-twFT3xLPtDqeUSFQD3168SgqJg7lIOyJvKGxaYzQK9DMgypdjACvgCkZb0/IXgBw'
  };
  var BASE = (function () { try { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/[^/]*$/, '') : ''; } catch (e) { return ''; } })();
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function ldJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }

  // ---- 文字 ----
  var T = {
    zh: {
      bot_start: '▶ 開始', bot_forward: '前進', bot_turn_right: '右轉 ↻', bot_turn_left: '左轉 ↺', bot_dig: '挖 %1', bot_place: '放 %1 到 %2', bot_pave: '鋪路：放 %1 到前面腳下', bot_floor: '把腳下換成 %1',
      controls_repeat: '重複 %1 次', controls_if: '如果 %1', ifElse: '否則', controls_whileUntil: '重複 %1 %2', controls_flow_statements: '跳出重複',
      bot_front_is: '前面是 %1', bot_below_is: '腳下是 %1', bot_blocked: '前面擋住了', bot_can_go: '%1 可以走', bot_at_goal: '到旗子了', bot_bag_has: '背包裡有 %1', logic_negate: '不是 %1', logic_operation: '%1 %2 %3',
      F: '前面', U: '上面', D: '下面', FU: '前面上方', L: '左邊', R: '右邊', UNTIL: '直到', WHILE: '當', AND: '而且', OR: '或者',
      empty: '空的', water: '水', stone: '石頭類', ore: '礦', wood: '木頭類', wool: '羊毛',
      run: '▶ 執行', stop: '■ 停止', reset: '↺ 重來', save: '📚 存', lib: '📚 程式庫', lang: 'EN', blocks: '積木', name: '幫程式取個名字（12 個字以內）', privacy: '不要寫自己的名字、學校、住址',
      saveOk: '存好了', none: '還沒有存任何程式', load: '拿出來用', del: '刪掉', rename: '改名', close: '關閉', full: '程式庫滿了（{n} 個），先刪掉一個再存', big: '這個程式太大了，存不下',
      fromLab: '實驗室第 {n} 關', fromGame: '方塊世界', loading: '積木載入中…', loadFail: '積木面板載入失敗，請確認網路後再按一次', retry: '重試', locked: '「{b}」要在實驗室第 {n} 關學會才能用', lockedAny: '有積木還沒學會，不能執行'
    },
    en: {
      bot_start: '▶ when run', bot_forward: 'move forward', bot_turn_right: 'turn right ↻', bot_turn_left: 'turn left ↺', bot_dig: 'dig %1', bot_place: 'place %1 %2', bot_pave: 'pave with %1', bot_floor: 'set floor to %1',
      controls_repeat: 'repeat %1 times', controls_if: 'if %1', ifElse: 'else', controls_whileUntil: 'repeat %1 %2', controls_flow_statements: 'break out of loop',
      bot_front_is: 'block ahead is %1', bot_below_is: 'block below is %1', bot_blocked: 'path blocked', bot_can_go: 'can go %1', bot_at_goal: 'at the flag', bot_bag_has: 'bag has %1', logic_negate: 'not %1', logic_operation: '%1 %2 %3',
      F: 'forward', U: 'up', D: 'down', FU: 'forward-up', L: 'left', R: 'right', UNTIL: 'until', WHILE: 'while', AND: 'and', OR: 'or',
      empty: 'empty', water: 'water', stone: 'stone', ore: 'ore', wood: 'wood', wool: 'wool',
      run: '▶ Run', stop: '■ Stop', reset: '↺ Reset', save: '📚 Save', lib: '📚 Library', lang: '中', blocks: 'blocks', name: 'Name your program (≤ 12)', privacy: "Don't write your own name, school or address",
      saveOk: 'Saved', none: 'No saved programs yet', load: 'Use', del: 'Delete', rename: 'Rename', close: 'Close', full: 'The library is full ({n}). Delete one first.', big: 'This program is too big to save',
      fromLab: 'Lab level {n}', fromGame: 'Block World', loading: 'Loading blocks…', loadFail: 'Could not load the blocks. Check the internet and try again.', retry: 'Try again', locked: '"{b}" unlocks at lab level {n}', lockedAny: 'Some blocks are not unlocked yet'
    }
  };
  var EN_NAMES = { grass: 'grass', dirt: 'dirt', stone: 'stone', cobblestone: 'cobblestone', planks: 'planks', water: 'water', sand: 'sand', log: 'log', coal_ore: 'coal ore', iron_ore: 'iron ore', gold_ore: 'gold ore', diamond_ore: 'diamond ore', glass: 'glass', stone_bricks: 'stone bricks', cracked_stone_bricks: 'cracked bricks', wool: 'white wool', wool_red: 'red wool', wool_yellow: 'yellow wool', wool_blue: 'blue wool', wool_green: 'green wool', checker_black: 'black tile', checker_white: 'white tile', flower_rose: 'rose', torch: 'torch', bedrock: 'bedrock', coal: 'coal' };
  var KINDS = ['empty', 'water', 'stone', 'ore', 'wood', 'wool'];
  var COL = { start: '#E0352B', move: '#3B7DD8', build: '#D9822B', ctrl: '#C9A227', sense: '#2FA37A', logic: '#7A5CC9' };
  var STMT = { bot_forward: 'move', bot_turn_right: 'move', bot_turn_left: 'move', bot_dig: 'build', bot_place: 'build', bot_pave: 'build', bot_floor: 'build', controls_flow_statements: 'ctrl' };
  var COND = { bot_front_is: 1, bot_below_is: 1, bot_blocked: 1, bot_can_go: 1, bot_at_goal: 1, bot_bag_has: 1, logic_negate: 1, logic_operation: 1 };
  var CTRL = { controls_repeat: 1, controls_if: 1, controls_whileUntil: 1 };
  var ALL = ['bot_start'].concat(Object.keys(STMT), Object.keys(CTRL), Object.keys(COND));

  // 方塊選單：選單項目（本面板給的 choices）＋載入的程式裡用到的（不然 Blockly 會把值換掉）
  function blockName(id, L) { return (L === 'en' ? EN_NAMES[id] : G.AILab && AILab.NAMES[id]) || id; }
  function defs(L, ctx) {
    var t = T[L] || T.zh, dd = function (keys) { return keys.map(function (k) { return [t[k], k]; }); };
    var blockMenu = function () { var seen = {}, out = []; (ctx.choices() || []).concat(ctx.extra.map(function (id) { return [blockName(id, L), id]; })).forEach(function (o) { if (o && o[1] && !seen[o[1]]) { seen[o[1]] = 1; out.push([L === 'en' ? blockName(o[1], L) : o[0] || blockName(o[1], L), o[1]]); } }); return out.length ? out : [[blockName('planks', L), 'planks']]; };
    var kindMenu = function () { var seen = {}, out = dd(KINDS); KINDS.forEach(function (k) { seen[k] = 1; }); Object.keys(G.AILab ? AILab.NAMES : {}).concat(ctx.extra).forEach(function (id) { if (!seen[id] && id !== 'water') { seen[id] = 1; out.push([blockName(id, L), id]); } }); return out; };
    var st = function (type, msg, args, col) { return { type: type, message0: msg, args0: args || [], previousStatement: null, nextStatement: null, colour: col, tooltip: '' }; };
    var cond = function (type, msg, args) { return { type: type, message0: msg, args0: args || [], output: 'Boolean', colour: COL.sense, tooltip: '' }; };
    var nums = []; for (var i = 1; i <= 20; i++) nums.push([String(i), String(i)]);
    return [
      { type: 'bot_start', message0: t.bot_start, nextStatement: null, colour: COL.start, tooltip: '' },
      st('bot_forward', t.bot_forward, [], COL.move), st('bot_turn_right', t.bot_turn_right, [], COL.move), st('bot_turn_left', t.bot_turn_left, [], COL.move),
      st('bot_dig', t.bot_dig, [{ type: 'field_dropdown', name: 'DIR', options: dd(ctx.digUD ? ['F', 'U', 'D'] : ['F']) }], COL.build),
      st('bot_place', t.bot_place, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }, { type: 'field_dropdown', name: 'POS', options: dd(ctx.placeUp ? ['F', 'FU'] : ['F']) }], COL.build),
      st('bot_pave', t.bot_pave, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }], COL.build),
      st('bot_floor', t.bot_floor, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }], COL.build),
      { type: 'controls_repeat', message0: t.controls_repeat, args0: [{ type: 'field_dropdown', name: 'TIMES', options: nums }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      { type: 'controls_if', message0: t.controls_if, args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], message2: t.ifElse + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      { type: 'controls_whileUntil', message0: t.controls_whileUntil, args0: [{ type: 'field_dropdown', name: 'MODE', options: dd(['UNTIL', 'WHILE']) }, { type: 'input_value', name: 'COND', check: 'Boolean' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      st('controls_flow_statements', t.controls_flow_statements, [], COL.ctrl),
      cond('bot_front_is', t.bot_front_is, [{ type: 'field_dropdown', name: 'KIND', options: kindMenu }]), cond('bot_below_is', t.bot_below_is, [{ type: 'field_dropdown', name: 'KIND', options: kindMenu }]),
      cond('bot_blocked', t.bot_blocked), cond('bot_can_go', t.bot_can_go, [{ type: 'field_dropdown', name: 'DIR', options: dd(['L', 'R']) }]), cond('bot_at_goal', t.bot_at_goal),
      cond('bot_bag_has', t.bot_bag_has, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }]),
      { type: 'logic_negate', message0: t.logic_negate, args0: [{ type: 'input_value', name: 'BOOL', check: 'Boolean' }], output: 'Boolean', colour: COL.logic, tooltip: '' },
      { type: 'logic_operation', message0: t.logic_operation, args0: [{ type: 'input_value', name: 'A', check: 'Boolean' }, { type: 'field_dropdown', name: 'OP', options: dd(['AND', 'OR']) }, { type: 'input_value', name: 'B', check: 'Boolean' }], inputsInline: true, output: 'Boolean', colour: COL.logic, tooltip: '' }
    ];
  }

  // ---- 載入 Blockly（一次；失敗可以再試）----
  var loading = null, MSG = {};
  function script(f) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = CDN + f; s.async = false; if (SRI[f]) { s.integrity = SRI[f]; s.crossOrigin = 'anonymous'; } s.onload = res; s.onerror = function () { s.remove(); rej(new Error('load ' + f)); }; document.head.appendChild(s); }); }
  function css() { if (document.getElementById('alp-css') || !BASE) return; var l = document.createElement('link'); l.id = 'alp-css'; l.rel = 'stylesheet'; l.href = BASE + 'panel.css?v=' + (G.AILAB_V || '2'); document.head.appendChild(l); }
  function load() {
    css();
    if (loading) return loading;
    loading = (G.Blockly && G.Blockly.inject ? Promise.resolve() : script('blockly_compressed.js'))
      .then(function () { return script('msg/en.js'); }).then(function () { MSG.en = Object.assign({}, G.Blockly.Msg); return script('msg/zh-hant.js'); })
      .then(function () { MSG.zh = Object.assign({}, G.Blockly.Msg); return G.Blockly; })
      ['catch'](function (e) { loading = null; throw e; });
    return loading;
  }

  // ---- 積木 ↔ AST ----
  var keep = function (b, n) { n.bid = b.id; return n; };
  function condOf(b) {
    if (!b || (b.isEnabled && !b.isEnabled())) return null;
    switch (b.type) {
      case 'bot_front_is': return keep(b, ['front', b.getFieldValue('KIND')]);
      case 'bot_below_is': return keep(b, ['below', b.getFieldValue('KIND')]);
      case 'bot_blocked': return keep(b, ['blocked']);
      case 'bot_can_go': return keep(b, ['cango', b.getFieldValue('DIR')]);
      case 'bot_at_goal': return keep(b, ['goal']);
      case 'bot_bag_has': return keep(b, ['has', b.getFieldValue('BLOCK')]);
      case 'logic_negate': { var c = condOf(b.getInputTargetBlock('BOOL')); return c ? keep(b, ['not', c]) : null; }
      case 'logic_operation': { var x = condOf(b.getInputTargetBlock('A')), y = condOf(b.getInputTargetBlock('B')); return x && y ? keep(b, [b.getFieldValue('OP') === 'OR' ? 'or' : 'and', x, y]) : null; }
    }
    return null;
  }
  function chain(b) {
    var out = [];
    for (; b; b = b.getNextBlock()) {
      if (b.isEnabled && !b.isEnabled()) continue;
      var n = null, c;
      switch (b.type) {
        case 'bot_forward': n = ['fwd']; break;
        case 'bot_turn_right': n = ['turn', 'R']; break;
        case 'bot_turn_left': n = ['turn', 'L']; break;
        case 'bot_dig': n = ['dig', b.getFieldValue('DIR') || 'F']; break;
        case 'bot_place': n = ['place', b.getFieldValue('BLOCK'), b.getFieldValue('POS') || 'F']; break;
        case 'bot_pave': n = ['pave', b.getFieldValue('BLOCK')]; break;
        case 'bot_floor': n = ['floor', b.getFieldValue('BLOCK')]; break;
        case 'controls_flow_statements': n = ['break']; break;
        case 'controls_repeat': n = ['rep', +b.getFieldValue('TIMES') || 1, chain(b.getInputTargetBlock('DO'))]; break;
        // shortcut: 沒接條件的「如果／重複直到」整塊不執行（也不算積木數）；要提示小朋友時再加
        case 'controls_if': c = condOf(b.getInputTargetBlock('COND')); if (c) n = ['if', c, chain(b.getInputTargetBlock('DO')), b.getInputTargetBlock('ELSE') ? chain(b.getInputTargetBlock('ELSE')) : null]; break;
        case 'controls_whileUntil': c = condOf(b.getInputTargetBlock('COND')); if (c) n = [b.getFieldValue('MODE') === 'WHILE' ? 'while' : 'until', c, chain(b.getInputTargetBlock('DO'))]; break;
      }
      if (n) out.push(keep(b, n));
    }
    return out;
  }
  // AST → Blockly 存檔（程式庫只有 AST、測試、關卡的 start）
  function astState(ast) {
    var cnd = function (c) {
      if (!c) return null;
      switch (c[0]) {
        case 'front': return { type: 'bot_front_is', fields: { KIND: c[1] } };
        case 'below': return { type: 'bot_below_is', fields: { KIND: c[1] } };
        case 'blocked': return { type: 'bot_blocked' };
        case 'cango': return { type: 'bot_can_go', fields: { DIR: c[1] } };
        case 'goal': return { type: 'bot_at_goal' };
        case 'has': return { type: 'bot_bag_has', fields: { BLOCK: c[1] } };
        case 'not': return { type: 'logic_negate', inputs: c[1] ? { BOOL: { block: cnd(c[1]) } } : {} };
        case 'and': case 'or': return { type: 'logic_operation', fields: { OP: c[0].toUpperCase() }, inputs: { A: { block: cnd(c[1]) }, B: { block: cnd(c[2]) } } };
      }
      return null;
    };
    var mk = function (list) {
      var first = null, cur = null;
      (list || []).forEach(function (s) {
        var b = null;
        switch (s[0]) {
          case 'fwd': b = { type: 'bot_forward' }; break;
          case 'turn': b = { type: s[1] === 'L' ? 'bot_turn_left' : 'bot_turn_right' }; break;
          case 'dig': b = { type: 'bot_dig', fields: { DIR: s[1] || 'F' } }; break;
          case 'place': b = { type: 'bot_place', fields: { BLOCK: s[1], POS: s[2] || 'F' } }; break;
          case 'pave': b = { type: 'bot_pave', fields: { BLOCK: s[1] } }; break;
          case 'floor': b = { type: 'bot_floor', fields: { BLOCK: s[1] } }; break;
          case 'break': b = { type: 'controls_flow_statements' }; break;
          case 'rep': b = { type: 'controls_repeat', fields: { TIMES: String(Math.max(1, Math.min(20, s[1] | 0))) }, inputs: {} }; if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; break;
          case 'if': b = { type: 'controls_if', inputs: {} }; if (s[1]) b.inputs.COND = { block: cnd(s[1]) }; if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; if (s[3] && s[3].length) b.inputs.ELSE = { block: mk(s[3]) }; break;
          case 'until': case 'while': b = { type: 'controls_whileUntil', fields: { MODE: s[0] === 'while' ? 'WHILE' : 'UNTIL' }, inputs: {} }; if (s[1]) b.inputs.COND = { block: cnd(s[1]) }; if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; break;
        }
        if (!b) return;
        if (!first) first = b; else cur.next = { block: b };
        cur = b;
      });
      return first;
    };
    var start = { type: 'bot_start', x: 20, y: 20, deletable: false }, body = mk(ast);
    if (body) start.next = { block: body };
    return { blocks: { languageVersion: 0, blocks: [start] } };
  }
  // 存檔裡用到的方塊 id（BLOCK／KIND 欄位），讓選單認得
  function idsIn(state) { var out = []; try { JSON.stringify(state, function (k, v) { if ((k === 'BLOCK' || k === 'KIND') && typeof v === 'string' && /^[a-z][a-z0-9_]{0,30}$/.test(v)) out.push(v); return v; }); } catch (e) { } return out; }
  // 積木 id → 在實驗室第幾關解鎖
  function unlockLevel(b) { var U = G.AILab ? AILab.UNLOCK : {}, n = 0; Object.keys(U).forEach(function (k) { if (!n && (U[k].blocks || []).indexOf(b) >= 0) n = +k; }); return n; }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }

  function create(host, opt) {
    opt = opt || {};
    var lang = opt.lang || lsGet(AILab.LANG_KEY, 'zh'); if (!T[lang]) lang = 'zh';
    var toolbox = (opt.toolbox || ['bot_start', 'bot_forward']).filter(function (b) { return ALL.indexOf(b) >= 0 && b !== 'bot_start'; });
    var ctx = { choices: opt.choices || function () { return []; }, extra: [], digUD: !!opt.digUD, placeUp: !!opt.placeUp };
    var root = el('div', 'alp'), bar = el('div', 'alp-bar'), note = el('div', 'alp-note'), wsBox = el('div', 'alp-ws'), cover = el('div', 'alp-cover'), dlg = el('div', 'alp-dlg');
    var bRun = el('button', 'alp-btn run'), bStop = el('button', 'alp-btn stop'), bReset = el('button', 'alp-btn'), cnt = el('span', 'alp-cnt'), bSave = el('button', 'alp-btn'), bLib = el('button', 'alp-btn'), bLang = el('button', 'alp-btn lang');
    [bRun, bStop, bReset, bSave, bLib, bLang].forEach(function (b) { b.type = 'button'; });
    bRun.setAttribute('data-act', 'run'); bStop.setAttribute('data-act', 'stop'); bReset.setAttribute('data-act', 'reset'); bSave.setAttribute('data-act', 'save'); bLib.setAttribute('data-act', 'lib'); bLang.setAttribute('data-act', 'lang');
    bar.appendChild(bRun); bar.appendChild(bStop); if (opt.onReset) bar.appendChild(bReset); bar.appendChild(cnt);
    bar.appendChild(el('span', 'alp-sp')); bar.appendChild(bSave); bar.appendChild(bLib); bar.appendChild(bLang);
    if (opt.extra) bar.appendChild(opt.extra);
    dlg.hidden = true; cover.hidden = true; note.hidden = true; wsBox.appendChild(el('p', 'alp-msg', T[lang].loading));
    root.appendChild(bar); root.appendChild(note); root.appendChild(wsBox); wsBox.appendChild(cover); root.appendChild(dlg); host.appendChild(root);
    var ws = null, isRunning = false, P, marks = [], pending = opt.workspace || (opt.ast ? astState(AILab.clean(opt.ast)) : null), noteT = 0;

    function t(k) { return T[lang][k]; }
    function labels() { bRun.textContent = t('run'); bStop.textContent = t('stop'); bReset.textContent = t('reset'); bSave.textContent = t('save'); bLib.textContent = t('lib'); bLang.textContent = t('lang'); bLang.setAttribute('aria-label', lang === 'zh' ? 'English' : '中文'); renderCount(); }
    function say(s, ms) { note.textContent = s || ''; note.hidden = !s; clearTimeout(noteT); if (s && ms !== 0) noteT = setTimeout(function () { note.hidden = true; }, ms || 3500); }
    function tbJson() { var c = []; toolbox.forEach(function (b, i) { if (i) c.push({ kind: 'sep', gap: '20' }); c.push({ kind: 'block', type: b }); }); return { kind: 'flyoutToolbox', contents: c }; }
    function startBlock() { return ws && ws.getTopBlocks(true).filter(function (b) { return b.type === 'bot_start'; })[0]; }
    function program() {
      var ast = ws ? (startBlock() ? chain(startBlock().getNextBlock()) : []) : AILab.clean(opt.ast || []), w = ws ? G.Blockly.serialization.workspaces.save(ws) : pending;
      return { ast: ast, blocks: AILab.countBlocks(ast), used: AILab.used(ast), ws: w };
    }
    function renderCount() { if (!ws) { cnt.textContent = ''; return; } cnt.textContent = t('blocks') + ' ' + program().blocks; }
    function fixStart() { var ss = ws.getTopBlocks(true).filter(function (b) { return b.type === 'bot_start'; }); ss.slice(1).forEach(function (b) { b.dispose(true); }); if (!ss.length) G.Blockly.serialization.workspaces.load(astState([]), ws); ws.getTopBlocks(false).forEach(function (b) { if (b.type === 'bot_start') b.setDeletable(false); }); }
    function inject() {
      var B = G.Blockly; Object.assign(B.Msg, MSG[lang] || {}); B.defineBlocksWithJsonArray(defs(lang, ctx));
      var old = wsBox.querySelector('.alp-msg'); if (old) old.remove();
      ws = B.inject(wsBox, {
        toolbox: tbJson(), renderer: 'zelos', trashcan: true, sounds: false, media: CDN + 'media/',
        zoom: { controls: true, wheel: false, startScale: opt.scale || (innerWidth >= 700 ? 1 : 0.8), maxScale: 1.6, minScale: 0.45, scaleSpeed: 1.15 }, move: { scrollbars: true, drag: true, wheel: true }
      });
      var st = pending; pending = null;
      if (st) { ctx.extra = idsIn(st); try { B.serialization.workspaces.load(st, ws); } catch (e) { ws.clear(); } }
      fixStart();
      ws.addChangeListener(B.Events.disableOrphans);
      ws.addChangeListener(function (e) { if (e.isUiEvent) return; renderCount(); if (opt.onChange) opt.onChange(program()); });
      renderCount(); setTimeout(function () { if (ws) B.svgResize(ws); }, 0);
    }
    function boot() {
      var m = wsBox.querySelector('.alp-msg'); if (m) { m.textContent = t('loading'); m.innerHTML = ''; m.textContent = t('loading'); }
      return load().then(function () { inject(); return P; }, function (e) {
        var mm = wsBox.querySelector('.alp-msg') || wsBox.insertBefore(el('p', 'alp-msg'), wsBox.firstChild); mm.textContent = t('loadFail') + ' ';
        var b = el('button', 'alp-btn run', t('retry')); b.type = 'button'; b.setAttribute('data-act', 'retry'); b.onclick = function () { P.ready = boot(); P.ready['catch'](function () { }); }; mm.appendChild(b);
        throw e;
      });
    }
    function setLang(l) {
      if (!T[l] || l === lang) return; var st = ws ? G.Blockly.serialization.workspaces.save(ws) : pending; lang = l; lsSet(AILab.LANG_KEY, l); labels();
      try { document.dispatchEvent(new CustomEvent('ailab-lang', { detail: l })); } catch (e) { }
      if (ws) { ws.dispose(); ws = null; pending = st; inject(); }
    }
    function clearMarks() { marks.forEach(function (b) { try { var r = b.getSvgRoot && b.getSvgRoot(); if (r) r.classList.remove('alp-err'); } catch (e) { } }); marks = []; if (ws) ws.highlightBlock(null); }
    function highlight(bid, kind) {
      if (!ws) return;
      try {
        if (kind === 'error') { var b = ws.getBlockById(bid); if (b) { var r = b.getSvgRoot(); if (r) r.classList.add('alp-err'); marks.push(b); } }
        ws.highlightBlock(bid || null);
      } catch (e) { }
    }
    function running(on) { isRunning = !!on; cover.hidden = !on; bRun.disabled = !!on; root.classList.toggle('is-running', !!on); if (!on && ws) ws.highlightBlock(null); }
    function loadState(st) {
      if (!ws) { pending = st; return; }
      ctx.extra = idsIn(st); ws.clear(); clearMarks();
      try { G.Blockly.serialization.workspaces.load(st, ws); } catch (e) { ws.clear(); }
      fixStart(); renderCount();
    }
    bRun.onclick = function () {
      if (isRunning) return; var p = program(), allowed = opt.allowed || toolbox, lock = p.used.filter(function (b) { return b !== 'bot_start' && allowed.indexOf(b) < 0; });
      if (lock.length) { var n = unlockLevel(lock[0]); say(n ? fill(t('locked'), { b: lock[0], n: n }) : t('lockedAny'), 5000); return; }
      clearMarks(); if (opt.onRun) opt.onRun(p);
    };
    bStop.onclick = function () { if (opt.onStop) opt.onStop(); };
    bReset.onclick = function () { clearMarks(); if (opt.onReset) opt.onReset(); };
    bLang.onclick = function () { setLang(lang === 'zh' ? 'en' : 'zh'); };

    // ---- 程式庫（kids_bot_lib，只存本機）----
    function closeDlg() { dlg.hidden = true; dlg.innerHTML = ''; }
    function writeLib(lib) { try { localStorage.setItem(AILab.LIB_KEY, JSON.stringify(lib)); return true; } catch (e) { return false; } }
    function nameBox(title, init, onOk) {
      dlg.innerHTML = ''; dlg.hidden = false;
      var box = el('div', 'alp-box'), inp = el('input', 'alp-in'), ok = el('button', 'alp-btn run', t('save')), no = el('button', 'alp-btn', t('close')), msg = el('small', 'alp-muted', t('privacy'));
      inp.maxLength = AILab.NAME_MAX; inp.placeholder = t('name'); inp.value = init || ''; ok.type = no.type = 'button'; ok.setAttribute('data-act', 'save-ok');
      box.appendChild(el('b', '', title)); box.appendChild(inp); box.appendChild(msg); var r = el('div', 'alp-row'); r.appendChild(ok); r.appendChild(no); box.appendChild(r); dlg.appendChild(box);
      no.onclick = closeDlg; ok.onclick = function () { onOk(inp.value, box); };
      inp.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') ok.onclick(); });
      setTimeout(function () { try { inp.focus(); } catch (e) { } }, 50);
    }
    bSave.onclick = function () {
      nameBox(t('save'), opt.saveName || '', function (name, box) {
        var p = program(), r = AILab.libSave(ldJ(AILab.LIB_KEY, {}), { name: name, ws: p.ws, blocks: p.blocks, used: p.used, from: opt.from || 'lab' }, opt.libMax);
        if (r.err) { box.querySelector('small').textContent = r.err === 'full' ? fill(t('full'), { n: opt.libMax || AILab.LIB_MAX }) : t('big'); return; }
        writeLib(r.lib); opt.saveName = r.lib.progs[0].name; box.innerHTML = ''; box.appendChild(el('b', '', t('saveOk') + '：' + r.lib.progs[0].name)); setTimeout(closeDlg, 900);
      });
    };
    function showLib() {
      dlg.innerHTML = ''; dlg.hidden = false;
      var box = el('div', 'alp-box'), lib = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000), list = el('div', 'alp-list'), no = el('button', 'alp-btn', t('close'));
      no.type = 'button'; no.onclick = closeDlg; box.appendChild(el('b', '', t('lib') + '（' + lib.progs.length + '/' + (opt.libMax || AILab.LIB_MAX) + '）'));
      if (!lib.progs.length) list.appendChild(el('p', 'alp-muted', t('none')));
      lib.progs.forEach(function (it) {
        var row = el('div', 'alp-item'), from = /^lab:(\d+)$/.exec(it.from), tag = el('small', 'alp-muted', (from ? fill(t('fromLab'), { n: from[1] }) : t('fromGame')) + '・' + it.blocks + ' ' + t('blocks'));
        var u = el('button', 'alp-btn run', t('load')), rn = el('button', 'alp-btn', t('rename')), d = el('button', 'alp-btn', t('del')); u.type = rn.type = d.type = 'button'; u.setAttribute('data-act', 'lib-load');
        u.onclick = function () { loadState(it.ws); opt.saveName = it.name; closeDlg(); };
        d.onclick = function () { var L = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000); L.progs = L.progs.filter(function (x) { return x.id !== it.id; }); writeLib(L); showLib(); };
        rn.onclick = function () { nameBox(t('rename'), it.name, function (nm) { var L = AILab.libNorm(ldJ(AILab.LIB_KEY, {}), 1000); nm = String(nm || '').trim().slice(0, AILab.NAME_MAX); L.progs.forEach(function (x) { if (x.id === it.id && nm) x.name = nm; }); writeLib(L); showLib(); }); };
        var nm = el('div', 'alp-nm'); nm.appendChild(el('span', 'alp-name', it.name)); nm.appendChild(tag); row.appendChild(nm); row.appendChild(u); row.appendChild(rn); row.appendChild(d); list.appendChild(row);
      });
      box.appendChild(list); var r = el('div', 'alp-row'); r.appendChild(no); box.appendChild(r); dlg.appendChild(box);
    }
    bLib.onclick = showLib;
    labels();
    P = {
      el: root, program: program, load: loadState, loadAst: function (a) { loadState(astState(AILab.clean(a))); }, highlight: highlight, clearMarks: clearMarks, running: running, say: say,
      setLang: setLang, lang: function () { return lang; }, workspace: function () { return ws; },
      setToolbox: function (list) { toolbox = (list || []).filter(function (b) { return ALL.indexOf(b) >= 0 && b !== 'bot_start'; }); if (ws) ws.updateToolbox(tbJson()); },
      resize: function () { if (ws) G.Blockly.svgResize(ws); },
      dispose: function () { clearTimeout(noteT); if (ws) ws.dispose(); ws = null; if (root.parentNode) root.parentNode.removeChild(root); }
    };
    P.ready = boot(); P.ready['catch'](function () { });
    return P;
  }

  G.AILabPanel = { create: create, load: load, astState: astState, chain: chain, defs: defs, T: T, VER: VER, SRI: SRI, ALL: ALL, unlockLevel: unlockLevel };
})(window);
