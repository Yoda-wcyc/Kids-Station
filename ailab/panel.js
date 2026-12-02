/* panel.js — 🤖 積木面板元件（AI・機器人實驗室、方塊世界的小方共用同一個；規格 AI_LAB_SPEC §2-3、§2-4、§4、§7；積木↔AST 照 levels/FORMAT.md）。
   window.AILabPanel.create(host, opt) → P。要先載 ailab-core.js（window.AILab）。Blockly 第一次用到才從 unpkg 載（固定 11.2.1＋SRI）。
   opt：toolbox（規格積木 id；'bot_start' 一定有）、allowed（能執行的積木，預設＝toolbox）、choices()→[[名字, 方塊 id]…]（放／鋪路／換腳下的方塊選單）、
        workspace（Blockly 存檔）或 ast（規格 AST）、lang（預設 kids_bot_lang）、from（'lab:5'｜'game'）、libMax、digUD（挖可以選上面／下面）、placeUp（放可以選前面上方）、
        showCode（工具列多「</> 程式碼」：唯讀 JavaScript，點一行標亮積木）、spots（[{id, name:{zh,en}}]「跟小方說」的地點）、
        onRun(prog)、onStop()、onReset()（沒給就不顯示）、onChange(prog)、extra（工具列後面多放的 DOM）、scale。
   prog＝{ast, blocks, used, ws}。P：ready（Promise）、program()、load(ws)、loadAst(ast)、highlight(bid, 'run'|'error')、clearMarks()、running(on)、
        setLang(l)、lang()、setToolbox(list)、resize()、dispose()、el、say(text)（面板上方的小提示）、code(on)（打開／關掉看程式碼）。
   只用自己定義的積木型別（名字照規格，不載 Blockly 內建積木），積木樹直接轉成 AST（不產生、不執行 JS；看程式碼的 JS 只給人看）。 */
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
      bot_start: '▶ 開始', bot_forward: '前進', bot_turn_right: '右轉 ↻', bot_turn_left: '左轉 ↺', bot_dig: '挖 %1', bot_place: '放 %1 到 %2', bot_pave: '鋪路：放 %1 到前面腳下', bot_floor: '把腳下換成 %1', bot_floor_ext: '把腳下換成 %1',
      controls_repeat: '重複 %1 次', controls_if: '如果 %1', ifElse: '否則', controls_whileUntil: '重複 %1 %2', controls_flow_statements: '跳出重複',
      bot_front_is: '前面是 %1', bot_below_is: '腳下是 %1', bot_blocked: '前面擋住了', bot_can_go: '%1 可以走', bot_at_goal: '到旗子了', bot_bag_has: '背包裡有 %1', logic_negate: '不是 %1', logic_operation: '%1 %2 %3',
      procedures_defnoreturn: '自訂指令 %1 參數 %2 %3 %4', procedures_defreturn: '會回答的指令 %1 參數 %2 %3 %4', answer: '回答 %1', procedures_ifreturn: '回答 %1（結束指令）', procedures_callnoreturn: '%1', procedures_callreturn: '%1',
      controls_repeat_ext: '重複 %1 次', math_number: '%1', text: '「%1」', variables_set: '設定 %1 為 %2', variables_get: '%1', math_change: '把 %1 加上 %2', bot_say: '小方說 %1',
      logic_compare: '%1 %2 %3', math_arithmetic: '%1 %2 %3', bot_bag_count: '背包裡 %1 有幾個', controls_for: '數數：%1 從 %2 數到 %3 每次 %4', bot_pos: '小方的位置 %1', math_random_int: '隨機數字 從 %1 到 %2',
      lists_create_with: '做一個清單 %1 項', lists_getIndex: '%1 的第 %2 個', lists_length: '%1 有幾個', controls_forEach: '對 %1 裡的每一個 %2', lists_setIndex: '在 %1 最後加上 %2', bot_scan: '前面那格的名字',
      lists_indexOf: '%1 裡的 %2 在第幾個', bot_height: '前面那根柱子有幾格高', lists_sort: '把 %1 排好 %2', bot_mark: '在腳下做記號', bot_marked: '%1 有記號', bot_swap: '交換前面兩根柱子',
      ai_classify: '小方猜：前面是哪一類', ai_class: '🧺 %1',ai_confidence: '小方有多確定（0～100）', ai_practice: '讓小方自己練習 %1 回', ai_best_move: '照學到的走一步', ai_flood: '從旗子開始一圈一圈算距離', ai_dist: '%1 離旗子幾步', ai_tell: '跟小方說：%1 %2', ai_tell2: '在 %1 %2 個',
      F: '前面', U: '上面', D: '下面', FU: '前面上方', L: '左邊', R: '右邊', H: '這裡', UNTIL: '直到', WHILE: '當', AND: '而且', OR: '或者', asc: '由小到大', desc: '由大到小', x: 'x', z: 'z',
      dig: '挖', place: '放', go: '走到', actQ: '做一下', whatQ: '那個', whereQ: '那邊', nQ: '一些', noProc: '（先做一個自訂指令）', newVar: '變數',
      empty: '空的', water: '水', stone: '石頭類', ore: '礦', wood: '木頭類', wool: '羊毛',
      run: '▶ 執行', stop: '■ 停止', reset: '↺ 重來', undo: '↶ 復原', save: '📚 存', lib: '📚 程式庫', lang: 'EN', code: '</> 程式碼', codeTip: '這是積木變成的 JavaScript（只給你看，小方照積木做）。點一行會標出對應的積木。', blocks: '積木', name: '幫程式取個名字（12 個字以內）', privacy: '不要寫自己的名字、學校、住址',
      saveOk: '存好了', none: '還沒有存任何程式', load: '拿出來用', del: '刪掉', rename: '改名', close: '關閉', full: '程式庫滿了（{n} 個），先刪掉一個再存', big: '這個程式太大了，存不下',
      fromLab: '實驗室第 {n} 關', fromGame: '方塊世界', loading: '積木載入中…', loadFail: '積木面板載入失敗，請確認網路後再按一次', retry: '重試', locked: '「{b}」要在實驗室第 {n} 關學會才能用', lockedAny: '有積木還沒學會，不能執行', badName: '名字只能用中文、英文、數字（8 個字以內）'
    },
    en: {
      bot_start: '▶ when run', bot_forward: 'move forward', bot_turn_right: 'turn right ↻', bot_turn_left: 'turn left ↺', bot_dig: 'dig %1', bot_place: 'place %1 %2', bot_pave: 'pave with %1', bot_floor: 'set floor to %1', bot_floor_ext: 'set floor to %1',
      controls_repeat: 'repeat %1 times', controls_if: 'if %1', ifElse: 'else', controls_whileUntil: 'repeat %1 %2', controls_flow_statements: 'break out of loop',
      bot_front_is: 'block ahead is %1', bot_below_is: 'block below is %1', bot_blocked: 'path blocked', bot_can_go: 'can go %1', bot_at_goal: 'at the flag', bot_bag_has: 'bag has %1', logic_negate: 'not %1', logic_operation: '%1 %2 %3',
      procedures_defnoreturn: 'define %1 inputs %2 %3 %4', procedures_defreturn: 'define with answer %1 inputs %2 %3 %4', answer: 'answer %1', procedures_ifreturn: 'answer %1 (end)', procedures_callnoreturn: '%1', procedures_callreturn: '%1',
      controls_repeat_ext: 'repeat %1 times', math_number: '%1', text: '"%1"', variables_set: 'set %1 to %2', variables_get: '%1', math_change: 'change %1 by %2', bot_say: 'say %1',
      logic_compare: '%1 %2 %3', math_arithmetic: '%1 %2 %3', bot_bag_count: 'count of %1 in bag', controls_for: 'count with %1 from %2 to %3 by %4', bot_pos: 'my position %1', math_random_int: 'random integer from %1 to %2',
      lists_create_with: 'create list with %1 items', lists_getIndex: 'item # %2 of %1', lists_length: 'length of %1', controls_forEach: 'for each %2 in list %1', lists_setIndex: 'add to end of %1 : %2', bot_scan: 'name of block ahead',
      lists_indexOf: 'find %2 in %1', bot_height: 'height of column ahead', lists_sort: 'sort %1 %2', bot_mark: 'drop a marker', bot_marked: 'marker %1', bot_swap: 'swap the two columns ahead',
      ai_classify: 'robot guesses the class', ai_class: '🧺 %1',ai_confidence: 'how sure (0–100)', ai_practice: 'let it practise %1 times', ai_best_move: 'take the best learned step', ai_flood: 'spread distance from flag', ai_dist: 'steps to flag %1', ai_tell: 'tell the robot: %1 %2', ai_tell2: 'at %1 × %2',
      F: 'forward', U: 'up', D: 'down', FU: 'forward-up', L: 'left', R: 'right', H: 'here', UNTIL: 'until', WHILE: 'while', AND: 'and', OR: 'or', asc: 'small → big', desc: 'big → small', x: 'x', z: 'z',
      dig: 'dig', place: 'place', go: 'go to', actQ: 'do it', whatQ: 'that', whereQ: 'over there', nQ: 'some', noProc: '(define one first)', newVar: 'var',
      empty: 'empty', water: 'water', stone: 'stone', ore: 'ore', wood: 'wood', wool: 'wool',
      run: '▶ Run', stop: '■ Stop', reset: '↺ Reset', undo: '↶ Undo', save: '📚 Save', lib: '📚 Library', lang: '中', code: '</> Code', codeTip: 'This is the JavaScript your blocks make (just to look at — the robot follows the blocks). Tap a line to see its block.', blocks: 'blocks', name: 'Name your program (≤ 12)', privacy: "Don't write your own name, school or address",
      saveOk: 'Saved', none: 'No saved programs yet', load: 'Use', del: 'Delete', rename: 'Rename', close: 'Close', full: 'The library is full ({n}). Delete one first.', big: 'This program is too big to save',
      fromLab: 'Lab level {n}', fromGame: 'Block World', loading: 'Loading blocks…', loadFail: 'Could not load the blocks. Check the internet and try again.', retry: 'Try again', locked: '"{b}" unlocks at lab level {n}', lockedAny: 'Some blocks are not unlocked yet', badName: 'Letters, Chinese or digits only (≤ 8)'
    }
  };
  var EN_NAMES = { grass: 'grass', dirt: 'dirt', stone: 'stone', cobblestone: 'cobblestone', planks: 'planks', water: 'water', sand: 'sand', log: 'log', coal_ore: 'coal ore', iron_ore: 'iron ore', gold_ore: 'gold ore', diamond_ore: 'diamond ore', glass: 'glass', stone_bricks: 'stone bricks', cracked_stone_bricks: 'cracked bricks', wool: 'white wool', wool_red: 'red wool', wool_yellow: 'yellow wool', wool_blue: 'blue wool', wool_green: 'green wool', wool_orange: 'orange wool', wool_purple: 'purple wool', wool_pink: 'pink wool', wool_cyan: 'cyan wool', bricks: 'bricks', checker_black: 'black tile', checker_white: 'white tile', flower_rose: 'rose', torch: 'torch', bedrock: 'bedrock', coal: 'coal', crystal: 'crystal', leaves: 'leaves', ruby_ore: 'ruby ore' };
  var KINDS = ['empty', 'water', 'stone', 'ore', 'wood', 'wool'];
  var COL = { start: '#E0352B', move: '#3B7DD8', build: '#D9822B', ctrl: '#C9A227', sense: '#2FA37A', logic: '#7A5CC9', proc: '#B5527C', vars: '#D9603B', math: '#4C6EB0', list: '#7E57A8', text: '#3F9A7E', ai: '#139BAE' };
  var STMT = { bot_forward: 'move', bot_turn_right: 'move', bot_turn_left: 'move', bot_dig: 'build', bot_place: 'build', bot_pave: 'build', bot_floor: 'build', bot_floor_ext: 'build', controls_flow_statements: 'ctrl', bot_mark: 'build', bot_swap: 'build', bot_say: 'text', variables_set: 'vars', math_change: 'vars', lists_setIndex: 'list', procedures_ifreturn: 'proc', ai_practice: 'ai', ai_best_move: 'ai', ai_flood: 'ai', ai_tell: 'ai', procedures_callnoreturn: 'proc' };
  var COND = { bot_front_is: 1, bot_below_is: 1, bot_blocked: 1, bot_can_go: 1, bot_at_goal: 1, bot_bag_has: 1, logic_negate: 1, logic_operation: 1 };
  var VALS = { math_number: 1, text: 1, variables_get: 1, logic_compare: 1, math_arithmetic: 1, bot_bag_count: 1, bot_pos: 1, math_random_int: 1, lists_create_with: 1, lists_getIndex: 1, lists_length: 1, bot_scan: 1, lists_indexOf: 1, bot_height: 1, lists_sort: 1, bot_marked: 1, ai_classify: 1, ai_confidence: 1, ai_dist: 1, ai_class: 1, procedures_callreturn: 1 };
  var CTRL = { controls_repeat: 1, controls_if: 1, controls_whileUntil: 1, controls_repeat_ext: 1, controls_for: 1, controls_forEach: 1, procedures_defnoreturn: 1, procedures_defreturn: 1 };
  var ALL = ['bot_start'].concat(Object.keys(STMT), Object.keys(CTRL), Object.keys(COND), Object.keys(VALS));
  var NAME_RE = /^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/;
  // 工具箱裡積木預設接好的小數字格（shadow，不算積木數）
  var num = function (n) { return { shadow: { type: 'math_number', fields: { NUM: n } } }; }, txt = function (s) { return { shadow: { type: 'text', fields: { TEXT: s } } }; };
  var L0 = lsGet('kids_bot_lang', 'zh');
  var SHADOW = { controls_repeat_ext: { TIMES: num(4) }, bot_floor_ext: { BLOCK: txt(L0 === 'en' ? 'red' : '紅') }, variables_set: { VALUE: num(0) }, math_change: { DELTA: num(1) }, bot_say: { TEXT: txt('') }, logic_compare: { A: num(0), B: num(0) }, math_arithmetic: { A: num(1), B: num(1) },
    controls_for: { FROM: num(1), TO: num(5), BY: num(1) }, math_random_int: { FROM: num(1), TO: num(6) }, lists_getIndex: { AT: num(1) }, lists_setIndex: { VALUE: num(0) }, lists_indexOf: { FIND: num(0) }, procedures_defreturn: { RETURN: num(0) }, procedures_ifreturn: { VALUE: num(0) } };

  // 方塊選單：選單項目（本面板給的 choices）＋載入的程式裡用到的（不然 Blockly 會把值換掉）
  function blockName(id, L) { return (L === 'en' ? EN_NAMES[id] : G.AILab && AILab.NAMES[id]) || id; }
  // 工作區裡的名字（變數、自訂指令）：選單用
  function namesIn(ws, ctx, procs) {
    var out = [], add = function (n) { if (n && NAME_RE.test(n) && out.indexOf(n) < 0) out.push(n); };
    (procs ? ctx.procs : ctx.vars).forEach(add);
    if (ws) ws.getAllBlocks(false).forEach(function (b) {
      if (procs) { if (/^procedures_def/.test(b.type)) add(b.getFieldValue('NAME')); return; }
      if (b.type === 'variables_set' || b.type === 'controls_for' || b.type === 'controls_forEach') add(b.getFieldValue(b.type === 'variables_set' ? 'NAME' : 'VAR'));
      if (/^procedures_def/.test(b.type)) ['P1', 'P2', 'P3'].forEach(function (p) { add(b.getFieldValue(p)); });
    });
    return out;
  }
  function defs(L, ctx) {
    var t = T[L] || T.zh, dd = function (keys) { return keys.map(function (k) { return [t[k], k]; }); };
    var blockMenu = function () { var seen = {}, out = []; (ctx.choices() || []).concat(ctx.extra.map(function (id) { return [blockName(id, L), id]; })).forEach(function (o) { if (o && o[1] && !seen[o[1]]) { seen[o[1]] = 1; out.push([L === 'en' ? blockName(o[1], L) : o[0] || blockName(o[1], L), o[1]]); } }); return out.length ? out : [[blockName('planks', L), 'planks']]; };
    var kindMenu = function () { var seen = {}, out = dd(KINDS); KINDS.forEach(function (k) { seen[k] = 1; }); Object.keys(G.AILab ? AILab.NAMES : {}).concat(ctx.extra).forEach(function (id) { if (!seen[id] && id !== 'water' && id !== 'crystal') { seen[id] = 1; out.push([blockName(id, L), id]); } }); return out; };
    var varMenu = function () { var n = namesIn(ctx.ws, ctx, false); return n.length ? n.map(function (v) { return [v, v]; }) : [[t.newVar, 'n']]; };
    var st = function (type, msg, args, col) { return { type: type, message0: msg, args0: args || [], previousStatement: null, nextStatement: null, colour: col, tooltip: '', inputsInline: true }; };
    var cond = function (type, msg, args) { return { type: type, message0: msg, args0: args || [], output: 'Boolean', colour: COL.sense, tooltip: '' }; };
    var value = function (type, msg, args, col, out) { return { type: type, message0: msg, args0: args || [], output: out === undefined ? null : out, colour: col, tooltip: '', inputsInline: true }; };
    var vin = function (name) { return { type: 'input_value', name: name }; };
    var nameField = function (name, def) { return { type: 'field_input', name: name, text: def }; };
    var nums = []; for (var i = 1; i <= 20; i++) nums.push([String(i), String(i)]);
    var spotMenu = function () { var o = (ctx.spots || []).map(function (s) { return [(s.name && (s.name[L] || s.name.zh)) || s.id, s.id]; }); return o.concat([[t.whereQ, '?']]); };
    var tellN = []; for (var k = 1; k <= 9; k++) tellN.push([String(k), String(k)]); tellN.push([t.nQ, '?']);
    var defBlock = function (type, msg, ret) {
      var b = { type: type, message0: msg, args0: [nameField('NAME', L === 'en' ? 'myCommand' : '新指令'), nameField('P1', ''), nameField('P2', ''), nameField('P3', '')], message1: '%1', args1: [{ type: 'input_statement', name: 'STACK' }], colour: COL.proc, tooltip: '' };
      if (ret) { b.message2 = t.answer; b.args2 = [vin('RETURN')]; }
      return b;
    };
    return [
      { type: 'bot_start', message0: t.bot_start, nextStatement: null, colour: COL.start, tooltip: '' },
      st('bot_forward', t.bot_forward, [], COL.move), st('bot_turn_right', t.bot_turn_right, [], COL.move), st('bot_turn_left', t.bot_turn_left, [], COL.move),
      st('bot_dig', t.bot_dig, [{ type: 'field_dropdown', name: 'DIR', options: dd(ctx.digUD ? ['F', 'U', 'D'] : ['F']) }], COL.build),
      st('bot_place', t.bot_place, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }, { type: 'field_dropdown', name: 'POS', options: dd(ctx.placeUp ? ['F', 'FU'] : ['F']) }], COL.build),
      st('bot_pave', t.bot_pave, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }], COL.build),
      st('bot_floor', t.bot_floor, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }], COL.build),
      st('bot_floor_ext', t.bot_floor_ext, [vin('BLOCK')], COL.build),
      { type: 'controls_repeat', message0: t.controls_repeat, args0: [{ type: 'field_dropdown', name: 'TIMES', options: nums }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      { type: 'controls_repeat_ext', message0: t.controls_repeat_ext, args0: [vin('TIMES')], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '', inputsInline: true },
      { type: 'controls_if', message0: t.controls_if, args0: [{ type: 'input_value', name: 'COND' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], message2: t.ifElse + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      { type: 'controls_whileUntil', message0: t.controls_whileUntil, args0: [{ type: 'field_dropdown', name: 'MODE', options: dd(['UNTIL', 'WHILE']) }, { type: 'input_value', name: 'COND' }], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '' },
      { type: 'controls_for', message0: t.controls_for, args0: [nameField('VAR', 'i'), vin('FROM'), vin('TO'), vin('BY')], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.ctrl, tooltip: '', inputsInline: true },
      { type: 'controls_forEach', message0: t.controls_forEach, args0: [vin('LIST'), nameField('VAR', L === 'en' ? 'item' : '這個')], message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, colour: COL.list, tooltip: '', inputsInline: true },
      st('controls_flow_statements', t.controls_flow_statements, [], COL.ctrl),
      cond('bot_front_is', t.bot_front_is, [{ type: 'field_dropdown', name: 'KIND', options: kindMenu }]), cond('bot_below_is', t.bot_below_is, [{ type: 'field_dropdown', name: 'KIND', options: kindMenu }]),
      cond('bot_blocked', t.bot_blocked), cond('bot_can_go', t.bot_can_go, [{ type: 'field_dropdown', name: 'DIR', options: dd(['L', 'R']) }]), cond('bot_at_goal', t.bot_at_goal),
      cond('bot_bag_has', t.bot_bag_has, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }]),
      { type: 'logic_negate', message0: t.logic_negate, args0: [{ type: 'input_value', name: 'BOOL' }], output: 'Boolean', colour: COL.logic, tooltip: '' },
      { type: 'logic_operation', message0: t.logic_operation, args0: [{ type: 'input_value', name: 'A' }, { type: 'field_dropdown', name: 'OP', options: dd(['AND', 'OR']) }, { type: 'input_value', name: 'B' }], inputsInline: true, output: 'Boolean', colour: COL.logic, tooltip: '' },
      // 第 6 章起
      defBlock('procedures_defnoreturn', t.procedures_defnoreturn, false), defBlock('procedures_defreturn', t.procedures_defreturn, true),
      st('procedures_ifreturn', t.procedures_ifreturn, [vin('VALUE')], COL.proc),
      value('math_number', t.math_number, [{ type: 'field_number', name: 'NUM', value: 0, min: -9999, max: 9999 }], COL.math, 'Number'),
      value('text', t.text, [{ type: 'field_input', name: 'TEXT', text: '' }], COL.text, 'String'),
      st('variables_set', t.variables_set, [nameField('NAME', 'n'), vin('VALUE')], COL.vars),
      value('variables_get', t.variables_get, [{ type: 'field_dropdown', name: 'VAR', options: varMenu }], COL.vars),
      st('math_change', t.math_change, [{ type: 'field_dropdown', name: 'VAR', options: varMenu }, vin('DELTA')], COL.vars),
      st('bot_say', t.bot_say, [vin('TEXT')], COL.text),
      value('logic_compare', t.logic_compare, [vin('A'), { type: 'field_dropdown', name: 'OP', options: [['=', '='], ['≠', '!='], ['<', '<'], ['>', '>'], ['≤', '<='], ['≥', '>=']] }, vin('B')], COL.logic, 'Boolean'),
      value('math_arithmetic', t.math_arithmetic, [vin('A'), { type: 'field_dropdown', name: 'OP', options: [['+', '+'], ['−', '-'], ['×', '*'], ['÷', '/']] }, vin('B')], COL.math, 'Number'),
      value('bot_bag_count', t.bot_bag_count, [{ type: 'field_dropdown', name: 'BLOCK', options: blockMenu }], COL.sense, 'Number'),
      value('bot_pos', t.bot_pos, [{ type: 'field_dropdown', name: 'AXIS', options: dd(['x', 'z']) }], COL.sense, 'Number'),
      value('math_random_int', t.math_random_int, [vin('FROM'), vin('TO')], COL.math, 'Number'),
      value('lists_getIndex', t.lists_getIndex, [vin('LIST'), vin('AT')], COL.list),
      value('lists_length', t.lists_length, [vin('LIST')], COL.list, 'Number'),
      st('lists_setIndex', t.lists_setIndex, [vin('LIST'), vin('VALUE')], COL.list),
      value('bot_scan', t.bot_scan, [], COL.sense),
      value('lists_indexOf', t.lists_indexOf, [vin('LIST'), vin('FIND')], COL.list, 'Number'),
      value('bot_height', t.bot_height, [], COL.sense, 'Number'),
      value('lists_sort', t.lists_sort, [vin('LIST'), { type: 'field_dropdown', name: 'DIR', options: dd(['asc', 'desc']) }], COL.list),
      st('bot_mark', t.bot_mark, [], COL.build), value('bot_marked', t.bot_marked, [{ type: 'field_dropdown', name: 'WHERE', options: dd(['F', 'H']) }], COL.sense, 'Boolean'), st('bot_swap', t.bot_swap, [], COL.build),
      value('ai_classify', t.ai_classify, [], COL.ai), value('ai_class', t.ai_class, [{ type: 'field_dropdown', name: 'CLS', options: function () { var o = (ctx.classes || []).map(function (c) { return [(L === 'en' && c[1]) || c[0], c[0]]; }); return o.length ? o : [['—', '-']]; } }], COL.ai, 'String'), value('ai_confidence', t.ai_confidence, [], COL.ai, 'Number'),
      st('ai_practice', t.ai_practice, [{ type: 'field_number', name: 'TIMES', value: 100, min: 1, max: 100, precision: 1 }], COL.ai), st('ai_best_move', t.ai_best_move, [], COL.ai), st('ai_flood', t.ai_flood, [], COL.ai),
      value('ai_dist', t.ai_dist, [{ type: 'field_dropdown', name: 'WHERE', options: dd(['H', 'F']) }], COL.ai, 'Number'),
      // 兩行（第 92 關直向時積木盒才不會太寬）
      Object.assign(st('ai_tell', t.ai_tell, [{ type: 'field_dropdown', name: 'ACT', options: [[t.dig, 'dig'], [t.place, 'place'], [t.go, 'go'], [t.actQ, '?']] }, { type: 'field_dropdown', name: 'WHAT', options: function () { return blockMenu().concat([[t.whatQ, '?']]); } }], COL.ai), { message1: t.ai_tell2, args1: [{ type: 'field_dropdown', name: 'WHERE', options: spotMenu }, { type: 'field_dropdown', name: 'N', options: tellN }], inputsInline: false })
    ];
  }
  // 名字欄位：只收規則內的名字（FORMAT.md：中文、英文、數字、底線，≤ 8 字）；參數格可以空著
  function nameValidator(allowEmpty) { return function (v) { v = String(v || '').trim(); if (!v && allowEmpty) return ''; return NAME_RE.test(v) ? v : null; }; }

  // 會變形的積木（照 JS 定義）：呼叫自訂指令（引數格跟著指令的參數個數）、做一個清單（項數）
  function defineDynamic(B, L, ctx) {
    var t = T[L] || T.zh;
    var procMenu = function () { var n = namesIn(ctx.ws, ctx, true); return n.length ? n.map(function (v) { return [v, v]; }) : [[t.noProc, '_']]; };
    var setArgs = function (b, n) {
      n = Math.max(0, Math.min(3, n | 0));
      for (var i = 0; i < 3; i++) { var has = !!b.getInput('ARG' + i); if (i < n && !has) b.appendValueInput('ARG' + i); else if (i >= n && has) b.removeInput('ARG' + i); }
      b.argN = n;
    };
    var paramsOf = function (b) { var ws = b.workspace, name = b.getFieldValue('NAME'), d = ws && ws.getAllBlocks(false).filter(function (x) { return /^procedures_def/.test(x.type) && x.getFieldValue('NAME') === name; })[0]; return d ? ['P1', 'P2', 'P3'].map(function (p) { return d.getFieldValue(p); }).filter(Boolean).length : null; };
    ['procedures_callnoreturn', 'procedures_callreturn'].forEach(function (type) {
      B.Blocks[type] = {
        init: function () {
          this.appendDummyInput('NAMEIN').appendField(new B.FieldDropdown(procMenu), 'NAME');
          if (type === 'procedures_callnoreturn') { this.setPreviousStatement(true); this.setNextStatement(true); } else this.setOutput(true);
          this.setInputsInline(true); this.setColour(COL.proc); this.argN = 0;
        },
        saveExtraState: function () { return { n: this.argN || 0 }; },
        loadExtraState: function (s) { setArgs(this, s && s.n); },
        onchange: function (e) { if (!this.workspace || this.isInFlyout || (e && e.isUiEvent)) return; var n = paramsOf(this); if (n !== null && n !== this.argN) setArgs(this, n); }
      };
    });
    B.Blocks.lists_create_with = {
      init: function () { var self = this; var opts = []; for (var i = 0; i <= 10; i++) opts.push([String(i), String(i)]); this.appendDummyInput('HEAD').appendField(t.lists_create_with.split('%1')[0]).appendField(new B.FieldDropdown(opts, function (v) { self.setItems(+v); return v; }), 'N').appendField(t.lists_create_with.split('%1')[1] || ''); this.setOutput(true); this.setInputsInline(true); this.setColour(COL.list); this.itemN = 0; },
      setItems: function (n) { for (var i = 0; i < 10; i++) { var has = !!this.getInput('ADD' + i); if (i < n && !has) this.appendValueInput('ADD' + i); else if (i >= n && has) this.removeInput('ADD' + i); } this.itemN = n; },
      saveExtraState: function () { return { n: this.itemN || 0 }; },
      loadExtraState: function (s) { this.setItems(s && s.n | 0); }
    };
  }

  // ---- 載入 Blockly（一次；失敗可以再試）----
  var loading = null, MSG = {};
  function script(f) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = CDN + f; s.async = false; if (SRI[f]) { s.integrity = SRI[f]; s.crossOrigin = 'anonymous'; } s.onload = res; s.onerror = function () { s.remove(); rej(new Error('load ' + f)); }; document.head.appendChild(s); }); }
  function css() { if (document.getElementById('alp-css') || !BASE) return; var l = document.createElement('link'); l.id = 'alp-css'; l.rel = 'stylesheet'; l.href = BASE + 'panel.css?v=' + (G.AILAB_V || '3'); document.head.appendChild(l); }
  // 從一串中間拿起積木＝只拿那一塊，下面的接回上面（Blockly 預設要按 Ctrl 才這樣；iPad 沒有 Ctrl，拖回積木盒會整串刪掉）
  function healDrag(B) {
    var S = B.dragging && B.dragging.BlockDragStrategy, p = S && S.prototype;
    if (!p || p.alpHeal || !p.disconnectBlock) return;
    var dis = p.disconnectBlock; p.disconnectBlock = function () { return dis.call(this, true); }; p.alpHeal = true;
  }
  function load() {
    css();
    if (loading) return loading;
    loading = (G.Blockly && G.Blockly.inject ? Promise.resolve() : script('blockly_compressed.js'))
      .then(function () { return script('msg/en.js'); }).then(function () { MSG.en = Object.assign({}, G.Blockly.Msg); return script('msg/zh-hant.js'); })
      .then(function () { MSG.zh = Object.assign({}, G.Blockly.Msg); healDrag(G.Blockly); return G.Blockly; })
      ['catch'](function (e) { loading = null; throw e; });
    return loading;
  }

  // ---- 積木 → AST ----
  var keep = function (b, n) { n.bid = b.id; return n; };
  var on = function (b) { return b && !(b.isEnabled && !b.isEnabled()); };
  var params = function (b) { return ['P1', 'P2', 'P3'].map(function (p) { return String(b.getFieldValue(p) || '').trim(); }).filter(function (p) { return NAME_RE.test(p); }); };
  // 值（條件也是值）；沒接東西＝null
  function exprOf(b) {
    if (!on(b)) return null;
    var e = function (name) { return exprOf(b.getInputTargetBlock(name)); }, z = function (v) { return v === null ? 0 : v; };
    switch (b.type) {
      case 'math_number': return +b.getFieldValue('NUM') || 0;
      case 'text': return String(b.getFieldValue('TEXT') || '');
      case 'bot_front_is': return keep(b, ['front', b.getFieldValue('KIND')]);
      case 'bot_below_is': return keep(b, ['below', b.getFieldValue('KIND')]);
      case 'bot_blocked': return keep(b, ['blocked']);
      case 'bot_can_go': return keep(b, ['cango', b.getFieldValue('DIR')]);
      case 'bot_at_goal': return keep(b, ['goal']);
      case 'bot_bag_has': return keep(b, ['has', b.getFieldValue('BLOCK')]);
      case 'logic_negate': { var c = e('BOOL'); return c !== null ? keep(b, ['not', c]) : null; }
      case 'logic_operation': { var x = e('A'), y = e('B'); return x !== null && y !== null ? keep(b, [b.getFieldValue('OP') === 'OR' ? 'or' : 'and', x, y]) : null; }
      case 'variables_get': return keep(b, ['var', b.getFieldValue('VAR')]);
      case 'logic_compare': return keep(b, ['cmp', b.getFieldValue('OP'), z(e('A')), z(e('B'))]);
      case 'math_arithmetic': return keep(b, [b.getFieldValue('OP'), z(e('A')), z(e('B'))]);
      case 'bot_bag_count': return keep(b, ['count', b.getFieldValue('BLOCK')]);
      case 'bot_pos': return keep(b, ['pos', b.getFieldValue('AXIS')]);
      case 'math_random_int': return keep(b, ['rand', z(e('FROM')), z(e('TO'))]);
      case 'procedures_callreturn': return keep(b, ['callr', b.getFieldValue('NAME'), argsOf(b)]);
      case 'lists_create_with': { var l = ['list']; for (var i = 0; i < (b.itemN || 0); i++) l.push(z(e('ADD' + i))); return keep(b, l); }
      case 'lists_getIndex': return keep(b, ['item', z(e('LIST')), z(e('AT'))]);
      case 'lists_length': return keep(b, ['len', z(e('LIST'))]);
      case 'lists_indexOf': return keep(b, ['find', z(e('LIST')), z(e('FIND'))]);
      case 'lists_sort': return keep(b, ['sort', z(e('LIST')), b.getFieldValue('DIR')]);
      case 'bot_scan': return keep(b, ['scan']);
      case 'bot_height': return keep(b, ['height']);
      case 'bot_marked': return keep(b, ['marked', b.getFieldValue('WHERE')]);
      case 'ai_classify': return keep(b, ['clf']);
      case 'ai_class': return keep(b, ['cls', String(b.getFieldValue('CLS') || '')]);
      case 'ai_confidence': return keep(b, ['conf']);
      case 'ai_dist': return keep(b, ['dist', b.getFieldValue('WHERE')]);
    }
    return null;
  }
  function argsOf(b) { var a = []; for (var i = 0; i < (b.argN || 0); i++) { var v = exprOf(b.getInputTargetBlock('ARG' + i)); a.push(v === null ? 0 : v); } return a; }
  function chain(b) {
    var out = [];
    for (; b; b = b.getNextBlock()) {
      if (!on(b)) continue;
      var n = null, c, e = function (name) { var v = exprOf(b.getInputTargetBlock(name)); return v === null ? 0 : v; };
      switch (b.type) {
        case 'bot_forward': n = ['fwd']; break;
        case 'bot_turn_right': n = ['turn', 'R']; break;
        case 'bot_turn_left': n = ['turn', 'L']; break;
        case 'bot_dig': n = ['dig', b.getFieldValue('DIR') || 'F']; break;
        case 'bot_place': n = ['place', b.getFieldValue('BLOCK'), b.getFieldValue('POS') || 'F']; break;
        case 'bot_pave': n = ['pave', b.getFieldValue('BLOCK')]; break;
        case 'bot_floor': n = ['floor', b.getFieldValue('BLOCK')]; break;
        case 'bot_floor_ext': n = ['floor', e('BLOCK')]; break;
        case 'controls_flow_statements': n = ['break']; break;
        case 'controls_repeat': n = ['rep', +b.getFieldValue('TIMES') || 1, chain(b.getInputTargetBlock('DO'))]; break;
        case 'controls_repeat_ext': c = exprOf(b.getInputTargetBlock('TIMES')); n = ['rep', c === null ? 0 : typeof c === 'number' ? Math.max(0, Math.min(99, Math.floor(c))) : c, chain(b.getInputTargetBlock('DO'))]; break;
        // shortcut: 沒接條件的「如果／重複直到」整塊不執行（也不算積木數）；要提示小朋友時再加
        case 'controls_if': c = exprOf(b.getInputTargetBlock('COND')); if (c !== null) n = ['if', c, chain(b.getInputTargetBlock('DO')), b.getInputTargetBlock('ELSE') ? chain(b.getInputTargetBlock('ELSE')) : null]; break;
        case 'controls_whileUntil': c = exprOf(b.getInputTargetBlock('COND')); if (c !== null) n = [b.getFieldValue('MODE') === 'WHILE' ? 'while' : 'until', c, chain(b.getInputTargetBlock('DO'))]; break;
        case 'controls_for': n = ['for', b.getFieldValue('VAR'), e('FROM'), e('TO'), e('BY'), chain(b.getInputTargetBlock('DO'))]; break;
        case 'controls_forEach': n = ['each', b.getFieldValue('VAR'), e('LIST'), chain(b.getInputTargetBlock('DO'))]; break;
        case 'procedures_callnoreturn': n = ['call', b.getFieldValue('NAME'), argsOf(b)]; break;
        case 'procedures_ifreturn': n = ['ret', e('VALUE')]; break;
        case 'variables_set': n = ['set', b.getFieldValue('NAME'), e('VALUE')]; break;
        case 'math_change': n = ['chg', b.getFieldValue('VAR'), e('DELTA')]; break;
        case 'bot_say': n = ['say', e('TEXT')]; break;
        case 'lists_setIndex': n = ['push', e('LIST'), e('VALUE')]; break;
        case 'bot_mark': n = ['mark']; break;
        case 'bot_swap': n = ['swap']; break;
        case 'ai_practice': n = ['learn', Math.max(1, Math.min(100, Math.round(+b.getFieldValue('TIMES') || 1)))]; break;
        case 'ai_best_move': n = ['best']; break;
        case 'ai_flood': n = ['flood']; break;
        case 'ai_tell': n = ['tell', b.getFieldValue('ACT'), b.getFieldValue('WHAT'), b.getFieldValue('WHERE'), b.getFieldValue('N') === '?' ? '?' : +b.getFieldValue('N')]; break;
      }
      if (n) out.push(keep(b, n));
    }
    return out;
  }
  // 工作區 → AST：自訂指令（最外層）＋「開始」底下
  function wsAst(ws) {
    var tops = ws.getTopBlocks(true), out = [];
    tops.forEach(function (b) {
      if (!on(b) || !/^procedures_def/.test(b.type)) return;
      var nm = String(b.getFieldValue('NAME') || '').trim(); if (!NAME_RE.test(nm)) return;
      var body = chain(b.getInputTargetBlock('STACK'));
      if (b.type === 'procedures_defreturn') { var r = exprOf(b.getInputTargetBlock('RETURN')); out.push(keep(b, ['defr', nm, params(b), body, r])); }
      else out.push(keep(b, ['def', nm, params(b), body]));
    });
    var s = tops.filter(function (b) { return b.type === 'bot_start'; })[0];
    return out.concat(s ? chain(s.getNextBlock()) : []);
  }

  // ---- AST → Blockly 存檔（程式庫只有 AST、測試、關卡的 start）----
  var OPF = { '+': '+', '-': '-', '*': '*', '/': '/' };
  function exprState(e) {
    if (e === null || e === undefined) return null;
    if (typeof e === 'number') return { type: 'math_number', fields: { NUM: e } };
    if (typeof e === 'string') return { type: 'text', fields: { TEXT: e } };
    if (typeof e === 'boolean') return { type: 'logic_compare', fields: { OP: e ? '=' : '!=' }, inputs: { A: { block: exprState(0) }, B: { block: exprState(0) } } };
    var I = function (o) { var r = {}; Object.keys(o).forEach(function (k) { var s = exprState(o[k]); if (s) r[k] = { block: s }; }); return r; };
    switch (e[0]) {
      case 'front': return { type: 'bot_front_is', fields: { KIND: e[1] } };
      case 'below': return { type: 'bot_below_is', fields: { KIND: e[1] } };
      case 'blocked': return { type: 'bot_blocked' };
      case 'cango': return { type: 'bot_can_go', fields: { DIR: e[1] } };
      case 'goal': return { type: 'bot_at_goal' };
      case 'has': return { type: 'bot_bag_has', fields: { BLOCK: e[1] } };
      case 'not': return { type: 'logic_negate', inputs: I({ BOOL: e[1] }) };
      case 'and': case 'or': return { type: 'logic_operation', fields: { OP: e[0].toUpperCase() }, inputs: I({ A: e[1], B: e[2] }) };
      case 'var': return { type: 'variables_get', fields: { VAR: e[1] } };
      case 'cmp': return { type: 'logic_compare', fields: { OP: e[1] }, inputs: I({ A: e[2], B: e[3] }) };
      case 'count': return { type: 'bot_bag_count', fields: { BLOCK: e[1] } };
      case 'pos': return { type: 'bot_pos', fields: { AXIS: e[1] === 'z' ? 'z' : 'x' } };
      case 'rand': return { type: 'math_random_int', inputs: I({ FROM: e[1], TO: e[2] }) };
      case 'callr': { var cr = { type: 'procedures_callreturn', fields: { NAME: e[1] }, extraState: { n: (e[2] || []).length }, inputs: {} }; (e[2] || []).forEach(function (a, i) { cr.inputs['ARG' + i] = { block: exprState(a) }; }); return cr; }
      case 'list': { var ls = { type: 'lists_create_with', fields: { N: String(e.length - 1) }, extraState: { n: e.length - 1 }, inputs: {} }; e.slice(1).forEach(function (a, i) { ls.inputs['ADD' + i] = { block: exprState(a) }; }); return ls; }
      case 'item': return { type: 'lists_getIndex', inputs: I({ LIST: e[1], AT: e[2] }) };
      case 'len': return { type: 'lists_length', inputs: I({ LIST: e[1] }) };
      case 'find': return { type: 'lists_indexOf', inputs: I({ LIST: e[1], FIND: e[2] }) };
      case 'sort': return { type: 'lists_sort', fields: { DIR: e[2] }, inputs: I({ LIST: e[1] }) };
      case 'scan': return { type: 'bot_scan' };
      case 'height': return { type: 'bot_height' };
      case 'marked': return { type: 'bot_marked', fields: { WHERE: e[1] } };
      case 'clf': return { type: 'ai_classify' };
      case 'cls': return { type: 'ai_class', fields: { CLS: e[1] } };
      case 'conf': return { type: 'ai_confidence' };
      case 'dist': return { type: 'ai_dist', fields: { WHERE: e[1] } };
    }
    if (OPF[e[0]]) return { type: 'math_arithmetic', fields: { OP: e[0] }, inputs: I({ A: e[1], B: e[2] }) };
    return null;
  }
  function astState(ast) {
    var inp = function (b, name, e) { var s = exprState(e); if (s) { b.inputs = b.inputs || {}; b.inputs[name] = { block: s }; } };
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
          case 'floor': if (typeof s[1] === 'string' && /^[a-z][a-z0-9_]{0,30}$/.test(s[1])) b = { type: 'bot_floor', fields: { BLOCK: s[1] } }; else { b = { type: 'bot_floor_ext' }; inp(b, 'BLOCK', s[1]); } break;
          case 'break': b = { type: 'controls_flow_statements' }; break;
          case 'rep':
            if (typeof s[1] === 'number' && s[1] >= 1 && s[1] <= 20) b = { type: 'controls_repeat', fields: { TIMES: String(s[1] | 0) }, inputs: {} };
            else { b = { type: 'controls_repeat_ext', inputs: {} }; inp(b, 'TIMES', s[1]); }
            if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; break;
          case 'if': b = { type: 'controls_if', inputs: {} }; inp(b, 'COND', s[1]); if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; if (s[3] && s[3].length) b.inputs.ELSE = { block: mk(s[3]) }; break;
          case 'until': case 'while': b = { type: 'controls_whileUntil', fields: { MODE: s[0] === 'while' ? 'WHILE' : 'UNTIL' }, inputs: {} }; inp(b, 'COND', s[1]); if (s[2] && s[2].length) b.inputs.DO = { block: mk(s[2]) }; break;
          case 'for': b = { type: 'controls_for', fields: { VAR: s[1] }, inputs: {} }; inp(b, 'FROM', s[2]); inp(b, 'TO', s[3]); inp(b, 'BY', s[4]); if (s[5] && s[5].length) b.inputs.DO = { block: mk(s[5]) }; break;
          case 'each': b = { type: 'controls_forEach', fields: { VAR: s[1] }, inputs: {} }; inp(b, 'LIST', s[2]); if (s[3] && s[3].length) b.inputs.DO = { block: mk(s[3]) }; break;
          case 'call': b = { type: 'procedures_callnoreturn', fields: { NAME: s[1] }, extraState: { n: (s[2] || []).length } }; (s[2] || []).forEach(function (a, i) { inp(b, 'ARG' + i, a); }); break;
          case 'ret': b = { type: 'procedures_ifreturn' }; inp(b, 'VALUE', s[1] == null ? 0 : s[1]); break;
          case 'set': b = { type: 'variables_set', fields: { NAME: s[1] } }; inp(b, 'VALUE', s[2]); break;
          case 'chg': b = { type: 'math_change', fields: { VAR: s[1] } }; inp(b, 'DELTA', s[2]); break;
          case 'say': b = { type: 'bot_say' }; inp(b, 'TEXT', s[1]); break;
          case 'push': b = { type: 'lists_setIndex' }; inp(b, 'LIST', s[1]); inp(b, 'VALUE', s[2]); break;
          case 'mark': b = { type: 'bot_mark' }; break;
          case 'swap': b = { type: 'bot_swap' }; break;
          case 'learn': b = { type: 'ai_practice', fields: { TIMES: s[1] } }; break;
          case 'best': b = { type: 'ai_best_move' }; break;
          case 'flood': b = { type: 'ai_flood' }; break;
          case 'tell': b = { type: 'ai_tell', fields: { ACT: s[1], WHAT: s[2], WHERE: s[3], N: String(s[4]) } }; break;
        }
        if (!b) return;
        if (!first) first = b; else cur.next = { block: b };
        cur = b;
      });
      return first;
    };
    var defsA = (ast || []).filter(function (n) { return n[0] === 'def' || n[0] === 'defr'; }), main = (ast || []).filter(function (n) { return n[0] !== 'def' && n[0] !== 'defr'; });
    var start = { type: 'bot_start', x: 20, y: 20, deletable: false }, body = mk(main), blocks = [start];
    if (body) start.next = { block: body };
    defsA.forEach(function (d, i) {
      var b = { type: d[0] === 'defr' ? 'procedures_defreturn' : 'procedures_defnoreturn', x: 20, y: 260 + i * 200, fields: { NAME: d[1], P1: d[2][0] || '', P2: d[2][1] || '', P3: d[2][2] || '' }, inputs: {} };
      var st2 = mk(d[3]); if (st2) b.inputs.STACK = { block: st2 };
      if (d[0] === 'defr') inp(b, 'RETURN', d[4] == null ? 0 : d[4]);
      blocks.push(b);
    });
    return { blocks: { languageVersion: 0, blocks: blocks }, fromAst: blocks.length > 1 };   // fromAst：載入後自動排好，自訂指令不會疊在主程式上
  }
  // 存檔裡用到的方塊 id（BLOCK／KIND／WHAT 欄位）、名字（變數、自訂指令），讓選單認得
  function idsIn(state) { var out = []; try { JSON.stringify(state, function (k, v) { if ((k === 'BLOCK' || k === 'KIND' || k === 'WHAT') && typeof v === 'string' && /^[a-z][a-z0-9_]{0,30}$/.test(v)) out.push(v); return v; }); } catch (e) { } return out; }
  function namesState(state, procs) {
    var out = [];
    (function walk(o, type) {
      if (!o || typeof o !== 'object') return;
      if (Array.isArray(o)) { o.forEach(function (x) { walk(x); }); return; }
      if (o.type && o.fields) { var f = o.fields; if (procs) { if (/^procedures_(def|call)/.test(o.type) && f.NAME) out.push(f.NAME); } else { ['VAR', 'P1', 'P2', 'P3'].forEach(function (k) { if (f[k]) out.push(f[k]); }); if (o.type === 'variables_set' && f.NAME) out.push(f.NAME); } }
      Object.keys(o).forEach(function (k) { if (k !== 'fields') walk(o[k]); });
    })(state);
    return out.filter(function (n) { return typeof n === 'string' && NAME_RE.test(n); });
  }
  // 積木 id → 在實驗室第幾關解鎖
  function unlockLevel(b) { return G.AILab && AILab.unlockAt ? AILab.unlockAt(b) : 0; }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function fill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }

  function create(host, opt) {
    opt = opt || {};
    var lang = opt.lang || lsGet(AILab.LANG_KEY, 'zh'); if (!T[lang]) lang = 'zh';
    var toolbox = (opt.toolbox || ['bot_start', 'bot_forward']).filter(function (b) { return ALL.indexOf(b) >= 0 && b !== 'bot_start'; });
    var ctx = { choices: opt.choices || function () { return []; }, extra: [], vars: [], procs: [], digUD: !!opt.digUD, placeUp: !!opt.placeUp, spots: opt.spots || [], classes: opt.classes || [], ws: null };
    var root = el('div', 'alp'), bar = el('div', 'alp-bar'), note = el('div', 'alp-note'), wsBox = el('div', 'alp-ws'), cover = el('div', 'alp-cover'), dlg = el('div', 'alp-dlg'), codeBox = el('div', 'alp-code');
    var bRun = el('button', 'alp-btn run'), bStop = el('button', 'alp-btn stop'), bReset = el('button', 'alp-btn'), bUndo = el('button', 'alp-btn'), cnt = el('span', 'alp-cnt'), bSave = el('button', 'alp-btn'), bLib = el('button', 'alp-btn'), bLang = el('button', 'alp-btn lang'), bCode = el('button', 'alp-btn code');
    [bRun, bStop, bReset, bUndo, bSave, bLib, bLang, bCode].forEach(function (b) { b.type = 'button'; });
    bRun.setAttribute('data-act', 'run'); bStop.setAttribute('data-act', 'stop'); bReset.setAttribute('data-act', 'reset'); bUndo.setAttribute('data-act', 'undo'); bSave.setAttribute('data-act', 'save'); bLib.setAttribute('data-act', 'lib'); bLang.setAttribute('data-act', 'lang'); bCode.setAttribute('data-act', 'code');
    bar.appendChild(bRun); bar.appendChild(bStop); if (opt.onReset) bar.appendChild(bReset); bar.appendChild(bUndo); bar.appendChild(cnt);
    bar.appendChild(el('span', 'alp-sp')); if (opt.showCode) bar.appendChild(bCode); bar.appendChild(bSave); bar.appendChild(bLib); bar.appendChild(bLang);
    if (opt.extra) bar.appendChild(opt.extra);
    dlg.hidden = true; cover.hidden = true; note.hidden = true; codeBox.hidden = true; wsBox.appendChild(el('p', 'alp-msg', T[lang].loading));
    root.appendChild(bar); root.appendChild(note); root.appendChild(wsBox); wsBox.appendChild(cover); root.appendChild(codeBox); root.appendChild(dlg); host.appendChild(root);
    var ws = null, isRunning = false, P, marks = [], pending = opt.workspace || (opt.ast ? astState(AILab.clean(opt.ast)) : null), noteT = 0, codeOn = false;

    function t(k) { return T[lang][k]; }
    function labels() { bRun.textContent = t('run'); bStop.textContent = t('stop'); bReset.textContent = t('reset'); bUndo.textContent = t('undo'); bSave.textContent = t('save'); bLib.textContent = t('lib'); bLang.textContent = t('lang'); bCode.textContent = t('code'); bLang.setAttribute('aria-label', lang === 'zh' ? 'English' : '中文'); renderCount(); }
    function say(s, ms) { note.textContent = s || ''; note.hidden = !s; clearTimeout(noteT); if (s && ms !== 0) noteT = setTimeout(function () { note.hidden = true; }, ms || 3500); }
    function tbJson() { var c = []; toolbox.forEach(function (b, i) { if (i) c.push({ kind: 'sep', gap: '20' }); var it = { kind: 'block', type: b }; if (SHADOW[b]) it.inputs = SHADOW[b]; if (b === 'lists_create_with') { it.extraState = { n: 3 }; it.fields = { N: '3' }; } c.push(it); }); return { kind: 'flyoutToolbox', contents: c }; }
    function program() {
      var ast = ws ? wsAst(ws) : AILab.clean(opt.ast || []), w = ws ? G.Blockly.serialization.workspaces.save(ws) : pending;
      return { ast: ast, blocks: AILab.countBlocks(ast), used: AILab.used(ast), ws: w };
    }
    function renderCount() { if (!ws) { cnt.textContent = ''; return; } cnt.textContent = t('blocks') + ' ' + program().blocks; }
    // 看程式碼：唯讀 JS，跟積木同步；點一行標亮積木
    function renderCode() {
      if (!codeOn || !ws) return; codeBox.innerHTML = '';
      codeBox.appendChild(el('p', 'alp-muted', t('codeTip')));
      var pre = el('pre', 'alp-pre');
      AILab.toJS(program().ast).forEach(function (l) { var ln = el('span', 'alp-ln' + (l.bid ? ' link' : ''), l.t || ' '); if (l.bid) ln.onclick = function () { try { ws.highlightBlock(l.bid); var b = ws.getBlockById(l.bid); if (b) b.select(); } catch (e) { } }; pre.appendChild(ln); });
      codeBox.appendChild(pre);
    }
    function code(onOff) { codeOn = onOff == null ? !codeOn : !!onOff; codeBox.hidden = !codeOn; root.classList.toggle('with-code', codeOn); renderCode(); setTimeout(function () { if (ws) G.Blockly.svgResize(ws); }, 0); }
    function fixStart() { var ss = ws.getTopBlocks(true).filter(function (b) { return b.type === 'bot_start'; }); ss.slice(1).forEach(function (b) { b.dispose(true); }); if (!ss.length) G.Blockly.serialization.workspaces.load(astState([]), ws); ws.getTopBlocks(false).forEach(function (b) { if (b.type === 'bot_start') b.setDeletable(false); }); }
    function learnNames(st) { ctx.extra = idsIn(st); ctx.vars = namesState(st, false); ctx.procs = namesState(st, true); }
    function inject() {
      var B = G.Blockly; Object.assign(B.Msg, MSG[lang] || {}); B.defineBlocksWithJsonArray(defs(lang, ctx)); defineDynamic(B, lang, ctx);
      ['procedures_defnoreturn', 'procedures_defreturn'].forEach(function (ty) { var init = B.Blocks[ty].init; B.Blocks[ty].init = function () { init.call(this); this.getField('NAME').setValidator(nameValidator(false)); ['P1', 'P2', 'P3'].forEach(function (p) { this.getField(p).setValidator(nameValidator(true)); }, this); }; });
      ['variables_set', 'controls_for', 'controls_forEach'].forEach(function (ty) { var init = B.Blocks[ty].init, f = ty === 'variables_set' ? 'NAME' : 'VAR'; B.Blocks[ty].init = function () { init.call(this); this.getField(f).setValidator(nameValidator(false)); }; });
      var old = wsBox.querySelector('.alp-msg'); if (old) old.remove();
      ws = B.inject(wsBox, {
        toolbox: tbJson(), renderer: 'zelos', trashcan: true, sounds: false, media: CDN + 'media/',
        zoom: { controls: true, wheel: false, startScale: opt.scale || (innerWidth >= 700 ? 1 : 0.8), maxScale: 1.6, minScale: 0.45, scaleSpeed: 1.15 }, move: { scrollbars: true, drag: true, wheel: true }
      });
      ctx.ws = ws;
      var st = pending; pending = null;
      if (st) { learnNames(st); try { B.serialization.workspaces.load(st, ws); if (st.fromAst) ws.cleanUp(); } catch (e) { ws.clear(); } }
      fixStart();
      ws.addChangeListener(B.Events.disableOrphans);
      ws.addChangeListener(function (e) { if (e.isUiEvent) return; renderCount(); renderCode(); if (opt.onChange) opt.onChange(program()); });
      renderCount(); renderCode(); setTimeout(function () { if (ws) B.svgResize(ws); }, 0);
    }
    function boot() {
      var m = wsBox.querySelector('.alp-msg'); if (m) { m.innerHTML = ''; m.textContent = t('loading'); }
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
    function running(on2) { isRunning = !!on2; cover.hidden = !on2; bRun.disabled = !!on2; root.classList.toggle('is-running', !!on2); if (!on2 && ws) ws.highlightBlock(null); }
    function loadState(st) {
      if (!ws) { pending = st; return; }
      learnNames(st); ws.clear(); clearMarks();
      try { G.Blockly.serialization.workspaces.load(st, ws); if (st.fromAst) ws.cleanUp(); } catch (e) { ws.clear(); }
      fixStart(); renderCount(); renderCode();
    }
    bRun.onclick = function () {
      if (isRunning) return; var p = program(), allowed = opt.allowed || toolbox, lock = p.used.filter(function (b) { return b !== 'bot_start' && !AILab.allowedIn(allowed, b); });
      if (lock.length) { var n = unlockLevel(lock[0]); say(n ? fill(t('locked'), { b: (t(lock[0]) || lock[0]).replace(/%\d/g, '…').trim(), n: n }) : t('lockedAny'), 5000); return; }
      clearMarks(); if (opt.onRun) opt.onRun(p);
    };
    bStop.onclick = function () { if (opt.onStop) opt.onStop(); };
    bReset.onclick = function () { clearMarks(); if (opt.onReset) opt.onReset(); };
    bUndo.onclick = function () { if (ws && !isRunning) ws.undo(false); };
    bLang.onclick = function () { setLang(lang === 'zh' ? 'en' : 'zh'); };
    bCode.onclick = function () { code(); };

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
      el: root, program: program, load: loadState, loadAst: function (a) { loadState(astState(AILab.clean(a))); }, highlight: highlight, clearMarks: clearMarks, running: running, say: say, code: code,
      setLang: setLang, lang: function () { return lang; }, workspace: function () { return ws; },
      setToolbox: function (list) { toolbox = (list || []).filter(function (b) { return ALL.indexOf(b) >= 0 && b !== 'bot_start'; }); if (ws) ws.updateToolbox(tbJson()); },
      resize: function () { if (ws) G.Blockly.svgResize(ws); },
      dispose: function () { clearTimeout(noteT); if (ws) ws.dispose(); ws = null; if (root.parentNode) root.parentNode.removeChild(root); }
    };
    P.ready = boot(); P.ready['catch'](function () { });
    return P;
  }

  G.AILabPanel = { create: create, load: load, astState: astState, exprState: exprState, chain: chain, wsAst: wsAst, exprOf: exprOf, defs: defs, T: T, VER: VER, SRI: SRI, ALL: ALL, unlockLevel: unlockLevel, EN_NAMES: EN_NAMES };
})(window);
