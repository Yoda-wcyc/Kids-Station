/* ailab-core.js — 🤖 AI・機器人實驗室的核心（純函式，不碰 DOM；規格 kids-member/docs/AI_LAB_SPEC.md §3、§4、§8、§10；關卡作者看 levels/FORMAT.md）。
   瀏覽器：window.AILab；Node：require（學習站測試、方塊世界單元測試／打包都用這一份）。實驗室和方塊世界的小方用同一套規則。

   程式＝AST（陣列，FORMAT.md §2、§5～§8）：動作 fwd／turn／dig／place／pave／floor／mark／swap／best；控制 rep／if／until／while／break／for／each；
     自訂指令 def／defr／call／ret（def、defr 放最外層）；變數 set／chg；說 say；清單 push；AI learn／flood／tell。
     值：數字、文字（JSON 字串）、['var',v]、['+'|'-'|'*'|'/',a,b]、['cmp',op,a,b]、條件（front／below／blocked／cango／goal／has／not／and／or）、
     count／pos／rand／callr／list／item／len／find／sort／scan／height／marked／clf／conf／dist。
     積木面板轉出來的節點另外帶 .bid（Blockly 積木 id，執行時標亮；JSON 存檔會丟掉，沒關係）。
   跑：vm(ast, robot, W, opt).step() 每次回一筆事件（做一個動作，或 say／flood／learn 這種不算步數的事件）；run() 一次跑完（實驗室先算好軌跡再播）。
     直譯器是 generator：自訂指令、會回答的指令（裡面有動作也行）、跳出重複都照遞迴寫，step() 拉下一筆。
   世界 W（介面，實驗室＝levelWorld()，遊戲＝方塊世界 src/core/robot.js）：
     get(x,y,z)→方塊 id｜null、set(x,y,z,id|null)、solid(id)、liquid(id)、
     inBounds(x,y,z)→true｜false（＝edge）｜停止代碼字串（例 'far'）、
     canDig(x,y,z,id)→true｜'hard'｜'tool'｜'safe'（選填，預設基岩挖不動）、canPlace(x,y,z)→true｜'safe'｜'taken'（選填）、
     has(id)→數量、take(id)→bool、give(id)→bool（false＝背包滿）、room(id)→bool（選填）、dropOf(id)→挖到後進背包的 id（選填）、
     moved(r)（選填：走到新的一格，實驗室撿水晶、遊戲撿掉落物）、name(id)（選填：中文名，用在「背包裡沒有 X 了」）、flag→[x,y,z]（選填，「到旗子了」）、
     size→[w,h,d]（選填，交換柱子用的高度）、markers（選填，記號；沒有就由直譯器建一個）。
   方向 d：0 北(-z) 1 東(+x) 2 南(+z) 3 西(-x)（同方塊世界樓梯 facing）。小方佔 1 格，站在 (x,y,z)＝腳下是 (x,y−1,z)。 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AILab = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], ORD = 'NESW';
  var MAX_THINK = 20000, NO_DIST = 999;
  // §3-4 停下來的原因
  var ERR = {
    edge: ['前面是地圖的邊邊', "That's the edge of the map"], water: ['小方不會游泳', "I can't swim"], wall: ['前面擋住了，太高爬不上去', 'Too high to climb'],
    drop: ['太高了，小方不敢跳', 'Too high to jump down'], digdrop: ['挖了會掉下去', 'I would fall down'], hard: ['挖不動', "I can't dig that"], tool: ['要更好的工具才挖得動', 'I need a better tool'],
    empty: ['背包裡沒有 {x} 了', "I'm out of {x}"], taken: ['前面已經有方塊了', 'Something is already there'], full: ['背包滿了', 'My bag is full'],
    safe: ['這裡不能動', 'That spot is protected'], steps: ['跑太久了，是不是一直在轉圈圈？', 'Too many steps — stuck in a loop?'],
    far: ['離你太遠了，小方先停下來', 'Too far from you'], stop: ['你按了停止', 'Stopped'],
    math: ['不能除以 0', "Can't divide by 0"], index: ['清單裡沒有第 {x} 個', 'The list has no item #{x}'], list: ['這不是清單', "That's not a list"], nopath: ['找不到路過去', "I can't find a way there"]
  };
  var ERR_ZH = {}; Object.keys(ERR).forEach(function (k) { ERR_ZH[k] = ERR[k][0].replace('{x} ', '方塊'); });
  function errMsg(code, lang, x) { var e = ERR[code]; return e ? e[lang === 'en' ? 1 : 0].replace('{x}', x != null && x !== '' ? x : (lang === 'en' ? 'blocks' : '方塊')) : String(code || ''); }

  // ---- 字元表（§4-4）與方塊種類 ----
  var PALETTE = { '.': null, g: 'grass', d: 'dirt', '#': 'stone', c: 'cobblestone', p: 'planks', w: 'water', s: 'sand', l: 'log', a: 'coal_ore', i: 'iron_ore', o: 'gold_ore', D: 'diamond_ore', G: 'glass', b: 'stone_bricks', x: 'cracked_stone_bricks', W: 'wool', R: 'wool_red', Y: 'wool_yellow', B: 'wool_blue', N: 'wool_green', K: 'checker_black', k: 'checker_white', f: 'flower_rose', t: 'torch', X: 'bedrock' };
  var NAMES = { grass: '草地', dirt: '泥土', stone: '石頭', cobblestone: '碎石', planks: '木板', water: '水', sand: '沙子', log: '木頭', coal_ore: '煤礦', iron_ore: '鐵礦', gold_ore: '金礦', diamond_ore: '鑽石礦', glass: '玻璃', stone_bricks: '石磚', cracked_stone_bricks: '裂開的石磚', wool: '白羊毛', wool_red: '紅羊毛', wool_yellow: '黃羊毛', wool_blue: '藍羊毛', wool_green: '綠羊毛', wool_orange: '橙羊毛', wool_purple: '紫羊毛', wool_pink: '粉紅羊毛', wool_cyan: '青羊毛', bricks: '紅磚', checker_black: '黑地磚', checker_white: '白地磚', flower_rose: '玫瑰', torch: '火把', bedrock: '基岩', coal: '煤炭', crystal: '水晶', leaves: '樹葉', ruby_ore: '紅晶礦' };
  var labSolid = function (id) { return !!id && id !== 'water' && !/^flower|^torch|^tall_grass/.test(id); };
  var labLiquid = function (id) { return id === 'water'; };
  // 方塊種類（「前面是」「腳下是」）：empty／water／stone／ore／wood／wool，或直接寫方塊 id
  function isKind(W, id, k) {
    switch (k) {
      case 'empty': return !W.solid(id) && !W.liquid(id);
      case 'water': return !!id && W.liquid(id);
      case 'stone': return /^(stone|cobblestone|stone_bricks|cracked_stone_bricks|bedrock)$/.test(id || '');
      case 'ore': return /_ore$/.test(id || '');
      case 'wood': return /^(planks|log|spruce_log|spruce_planks)$/.test(id || '');
      case 'wool': return /^wool/.test(id || '');
      default: return id === k;
    }
  }
  // §8-1 看例子學分類的特徵（從 blocks.json 算：看起來的顏色 r g b（礦＝底色三成＋礦斑七成）、硬度÷16、有沒有礦斑）
  var FEAT = {}, FEAT_SRC = { grass: '0.24 0.42 0.23 0.04 0', dirt: '0.54 0.42 0.28 0.03 0', stone: '0.55 0.54 0.52 0.09 0', sand: '0.89 0.83 0.66 0.03 0', log: '0.72 0.56 0.38 0.1 0', leaves: '0.18 0.35 0.2 0.01 0', planks: '0.77 0.6 0.39 0.09 0', cobblestone: '0.48 0.47 0.45 0.1 0', coal_ore: '0.27 0.29 0.27 0.15 1', iron_ore: '0.72 0.61 0.49 0.17 1', ruby_ore: '0.78 0.31 0.27 0.2 1', bedrock: '0.23 0.24 0.23 -0.06 0', glass: '0.81 0.89 0.87 0.02 0', gold_block: '0.85 0.65 0.23 0.13 0', gold_ore: '0.76 0.62 0.31 0.19 1', diamond_ore: '0.47 0.71 0.68 0.21 1', torch: '0.95 0.77 0.42 0 0', wool: '0.93 0.9 0.82 0.05 0', sandstone: '0.85 0.78 0.61 0.07 0', cactus: '0.43 0.55 0.33 0.03 0', snow: '0.95 0.93 0.9 0.02 0', ice: '0.75 0.84 0.84 0.03 0', spruce_log: '0.61 0.48 0.33 0.1 0', spruce_leaves: '0.17 0.27 0.2 0.01 0', path: '0.71 0.6 0.43 0.03 0', flower_rose: '0.37 0.55 0.31 0 0', wool_red: '0.76 0.27 0.23 0.05 0', glass_red: '0.76 0.27 0.23 0.02 0', wool_orange: '0.85 0.54 0.24 0.05 0', glass_orange: '0.85 0.54 0.24 0.02 0', wool_yellow: '0.88 0.75 0.31 0.05 0', glass_yellow: '0.88 0.75 0.31 0.02 0', wool_green: '0.37 0.55 0.31 0.05 0', glass_green: '0.37 0.55 0.31 0.02 0', wool_cyan: '0.31 0.55 0.54 0.05 0', glass_cyan: '0.31 0.55 0.54 0.02 0', wool_blue: '0.3 0.42 0.6 0.05 0', glass_blue: '0.3 0.42 0.6 0.02 0', wool_purple: '0.48 0.36 0.56 0.05 0', glass_purple: '0.48 0.36 0.56 0.02 0', wool_pink: '0.85 0.6 0.65 0.05 0', glass_pink: '0.85 0.6 0.65 0.02 0', stone_bricks: '0.55 0.54 0.52 0.09 0', mossy_stone_bricks: '0.55 0.54 0.52 0.09 0', cracked_stone_bricks: '0.53 0.52 0.49 0.09 0', chiseled_stone: '0.55 0.54 0.52 0.09 0', smooth_stone: '0.6 0.6 0.57 0.09 0', polished_stone: '0.64 0.63 0.6 0.09 0', mossy_cobblestone: '0.48 0.47 0.45 0.09 0', bricks: '0.65 0.35 0.27 0.09 0', smooth_sandstone: '0.85 0.78 0.61 0.09 0', cut_sandstone: '0.83 0.75 0.56 0.09 0', checker_white: '0.91 0.89 0.84 0.09 0', checker_black: '0.23 0.24 0.23 0.09 0', spruce_planks: '0.55 0.42 0.28 0.09 0', bookshelf: '0.77 0.6 0.39 0.09 0', hay_bale: '0.85 0.72 0.38 0.03 0', barrel: '0.61 0.48 0.33 0.09 0', crate: '0.77 0.6 0.39 0.09 0', shadow_stone: '0.17 0.23 0.19 0.09 0', shadow_moss: '0.12 0.29 0.18 0.05 0', shadow_vein: '0.67 0.21 0.17 0.09 1', dark_crystal_ore: '0.5 0.41 0.64 0.19 1', dark_crystal: '0.16 0.13 0.22 0.25 0', shadow_bricks: '0.17 0.23 0.19 0.09 0', bamboo: '0.62 0.75 0.43 0.02 0', scaffold: '0.79 0.7 0.42 0.01 0', snow_block: '0.96 0.95 0.93 0.02 0' };
  Object.keys(FEAT_SRC).forEach(function (k) { FEAT[k] = FEAT_SRC[k].split(' ').map(Number); });
  var SPOT_W = 0.1;    // 礦斑的權重小：顏色最重要（例子全是紅的時候紅羊毛會被當成礦）
  function featDist(a, b) { var A = FEAT[a] || [0.5, 0.5, 0.5, 0, 0], B = FEAT[b] || [0.5, 0.5, 0.5, 0, 0], s = 0; for (var i = 0; i < 4; i++) s += (A[i] - B[i]) * (A[i] - B[i]); var p = (A[4] - B[4]) * SPOT_W; return Math.sqrt(s + p * p); }
  // 最近鄰：examples＝[[id, 類別]…] → {cls, conf}
  function classify(id, examples) {
    var best = null, bd = Infinity; (examples || []).forEach(function (e) { var d = featDist(id, e[0]); if (d < bd) { bd = d; best = e; } });
    if (!best) return { cls: '', conf: 0 };
    var od = Infinity; examples.forEach(function (e) { if (e[1] !== best[1]) od = Math.min(od, featDist(id, e[0])); });
    return { cls: best[1], conf: od === Infinity ? 100 : bd + od === 0 ? 50 : Math.round(100 * od / (bd + od)) };
  }

  // ---- AST ----
  var ACT = { fwd: 1, turn: 1, dig: 1, place: 1, pave: 1, floor: 1, mark: 1, swap: 1 };
  var COND = { front: 1, below: 1, blocked: 1, cango: 1, goal: 1, has: 1, not: 1, and: 1, or: 1 };
  var BID = {
    fwd: 'bot_forward', dig: 'bot_dig', place: 'bot_place', pave: 'bot_pave', floor: 'bot_floor', rep: 'controls_repeat', 'if': 'controls_if', until: 'controls_whileUntil', 'while': 'controls_whileUntil', 'break': 'controls_flow_statements',
    front: 'bot_front_is', blocked: 'bot_blocked', below: 'bot_below_is', cango: 'bot_can_go', not: 'logic_negate', and: 'logic_operation', or: 'logic_operation', goal: 'bot_at_goal', has: 'bot_bag_has',
    def: 'procedures_defnoreturn', call: 'procedures_callnoreturn', defr: 'procedures_defreturn', ret: 'procedures_ifreturn', callr: 'procedures_callreturn',
    set: 'variables_set', 'var': 'variables_get', chg: 'math_change', say: 'bot_say', cmp: 'logic_compare', '+': 'math_arithmetic', '-': 'math_arithmetic', '*': 'math_arithmetic', '/': 'math_arithmetic',
    count: 'bot_bag_count', 'for': 'controls_for', pos: 'bot_pos', rand: 'math_random_int', list: 'lists_create_with', item: 'lists_getIndex', len: 'lists_length', each: 'controls_forEach', push: 'lists_setIndex',
    scan: 'bot_scan', find: 'lists_indexOf', height: 'bot_height', sort: 'lists_sort', mark: 'bot_mark', marked: 'bot_marked', swap: 'bot_swap',
    clf: 'ai_classify', conf: 'ai_confidence', cls: 'ai_class', learn: 'ai_practice', best: 'ai_best_move', flood: 'ai_flood', dist: 'ai_dist', tell: 'ai_tell'
  };
  var ID_RE = /^[a-z][a-z0-9_]{0,30}$/, NAME_RE = /^[A-Za-z_㐀-鿿][A-Za-z0-9_㐀-鿿]{0,7}$/, SPOT_RE = /^[A-Za-z0-9_]{1,12}$/;
  var CMP = { '=': 1, '!=': 1, '<': 1, '>': 1, '<=': 1, '>=': 1 }, MATH = { '+': 1, '-': 1, '*': 1, '/': 1 };
  function keepBid(src, dst) { if (src && typeof src.bid === 'string' && src.bid.length < 60) dst.bid = src.bid; return dst; }
  var isName = function (v) { return typeof v === 'string' && NAME_RE.test(v); };
  // 外來的程式（程式庫、網址、草稿）一律當不可信：只留認得的節點，深度有限
  function cleanExpr(e, d) {
    if (typeof e === 'number') return isFinite(e) ? Math.max(-1e6, Math.min(1e6, e)) : null;
    if (typeof e === 'string') return e.length <= 40 ? e : e.slice(0, 40);
    if (typeof e === 'boolean') return e;
    if (!Array.isArray(e) || d > 14) return null;
    var op = e[0], o = null, x, y, sub = function (v) { return cleanExpr(v, d + 1); }, ok = function (v) { return v !== null && v !== undefined; };
    if (op === 'not') { x = sub(e[1]); o = ok(x) && ['not', x]; }
    else if (op === 'and' || op === 'or' || MATH[op] || op === 'rand') { x = sub(e[1]); y = sub(e[2]); o = ok(x) && ok(y) && [op, x, y]; }
    else if (op === 'cmp') { x = sub(e[2]); y = sub(e[3]); o = CMP[e[1]] && ok(x) && ok(y) && ['cmp', e[1], x, y]; }
    else if (op === 'front' || op === 'below' || op === 'has' || op === 'count') o = typeof e[1] === 'string' && ID_RE.test(e[1]) && [op, e[1]];
    else if (op === 'cango') o = (e[1] === 'L' || e[1] === 'R') && ['cango', e[1]];
    else if (op === 'blocked' || op === 'goal' || op === 'scan' || op === 'height' || op === 'clf' || op === 'conf') o = [op];
    else if (op === 'cls') o = typeof e[1] === 'string' && ['cls', e[1].slice(0, 40)];
    else if (op === 'dist' || op === 'marked') o = [op, e[1] === 'F' ? 'F' : 'H'];
    else if (op === 'pos') o = ['pos', e[1] === 'z' ? 'z' : e[1] === 'y' ? 'y' : 'x'];
    else if (op === 'var') o = isName(e[1]) && ['var', e[1]];
    else if (op === 'callr') o = isName(e[1]) && ['callr', e[1], args(e[2], d)];
    else if (op === 'list') { o = ['list']; e.slice(1, 11).forEach(function (v) { v = sub(v); o.push(ok(v) ? v : 0); }); }
    else if (op === 'item' || op === 'find') { x = sub(e[1]); y = sub(e[2]); o = ok(x) && ok(y) && [op, x, y]; }
    else if (op === 'len') { x = sub(e[1]); o = ok(x) && ['len', x]; }
    else if (op === 'sort') { x = sub(e[1]); o = ok(x) && ['sort', x, e[2] === 'desc' ? 'desc' : 'asc']; }
    return o ? keepBid(e, o) : null;
  }
  function args(a, d) { return (Array.isArray(a) ? a.slice(0, 3) : []).map(function (v) { v = cleanExpr(v, d + 1); return v === null || v === undefined ? 0 : v; }); }
  function params(p) { var out = []; (Array.isArray(p) ? p : []).forEach(function (n) { if (isName(n) && out.indexOf(n) < 0 && out.length < 3) out.push(n); }); return out; }
  var cleanCond = function (c, d) { var x = cleanExpr(c, d || 0); return x === null || x === undefined ? null : x; };
  function clean(list, d) {
    d = d || 0; if (!Array.isArray(list) || d > 14) return [];
    var out = [];
    list.forEach(function (s) {
      if (!Array.isArray(s)) return;
      var op = s[0], o = null, c, v, sub = function (b) { return clean(b, d + 1); }, ex = function (x) { var r = cleanExpr(x, d + 1); return r === undefined ? null : r; };
      if (op === 'fwd' || op === 'break' || op === 'mark' || op === 'swap' || op === 'best' || op === 'flood') o = [op];
      else if (op === 'turn') o = s[1] === 'L' || s[1] === 'R' ? ['turn', s[1]] : null;
      else if (op === 'dig') o = ['dig', s[1] === 'U' || s[1] === 'D' ? s[1] : 'F'];
      else if (op === 'place') o = typeof s[1] === 'string' && ID_RE.test(s[1]) ? ['place', s[1], s[2] === 'FU' ? 'FU' : 'F'] : null;
      else if (op === 'pave') o = typeof s[1] === 'string' && ID_RE.test(s[1]) ? [op, s[1]] : null;
      else if (op === 'floor') { v = typeof s[1] === 'string' && ID_RE.test(s[1]) ? s[1] : ex(s[1]); o = v !== null ? ['floor', v] : null; }   // 第 71 關起可以接值（變數、清單的第幾個）
      else if (op === 'rep') { v = typeof s[1] === 'number' ? Math.max(0, Math.min(99, Math.floor(+s[1] || 0))) : ex(s[1]); o = v !== null ? ['rep', v, sub(s[2])] : null; }
      else if (op === 'if') { c = cleanCond(s[1], d + 1); o = c !== null && ['if', c, sub(s[2]), Array.isArray(s[3]) ? sub(s[3]) : null]; }
      else if (op === 'until' || op === 'while') { c = cleanCond(s[1], d + 1); o = c !== null && [op, c, sub(s[2])]; }
      else if (op === 'def' && d === 0) o = isName(s[1]) ? ['def', s[1], params(s[2]), sub(s[3])] : null;
      else if (op === 'defr' && d === 0) { v = s[4] == null ? null : ex(s[4]); o = isName(s[1]) ? ['defr', s[1], params(s[2]), sub(s[3]), v] : null; }
      else if (op === 'call') o = isName(s[1]) ? ['call', s[1], args(s[2], d)] : null;
      else if (op === 'ret') o = ['ret', s[1] == null ? null : ex(s[1])];
      else if (op === 'set' || op === 'chg') { v = ex(s[2]); o = isName(s[1]) && v !== null ? [op, s[1], v] : null; }
      else if (op === 'say') { v = ex(s[1]); o = v !== null ? ['say', v] : null; }
      else if (op === 'for') { var a = ex(s[2]), b = ex(s[3]), st = s[4] == null ? 1 : ex(s[4]); o = isName(s[1]) && a !== null && b !== null && st !== null ? ['for', s[1], a, b, st, sub(s[5])] : null; }
      else if (op === 'each') { v = ex(s[2]); o = isName(s[1]) && v !== null ? ['each', s[1], v, sub(s[3])] : null; }
      else if (op === 'push') { v = ex(s[1]); c = ex(s[2]); o = v !== null && c !== null ? ['push', v, c] : null; }
      else if (op === 'learn') o = ['learn', Math.max(1, Math.min(100, Math.floor(+s[1] || 1)))];
      else if (op === 'tell') o = ['tell', /^(dig|place|go)$/.test(s[1]) ? s[1] : '?', typeof s[2] === 'string' && ID_RE.test(s[2]) ? s[2] : '?', typeof s[3] === 'string' && SPOT_RE.test(s[3]) ? s[3] : '?', s[4] >= 1 && s[4] <= 9 ? Math.floor(s[4]) : '?'];
      if (o) out.push(keepBid(s, o));
    });
    return out;
  }
  // 子節點（積木）：陣列節點才算；數字、文字、參數名不是積木
  function kids(n) {
    switch (n[0]) {
      case 'rep': return [n[1]].concat(n[2] || []);
      case 'if': return [n[1]].concat(n[2] || [], n[3] || []);
      case 'until': case 'while': return [n[1]].concat(n[2] || []);
      case 'def': return n[3] || [];
      case 'defr': return (n[3] || []).concat([n[4]]);
      case 'call': case 'callr': return n[2] || [];
      case 'ret': case 'say': case 'len': case 'floor': return [n[1]];
      case 'set': case 'chg': return [n[2]];
      case 'for': return [n[2], n[3], n[4]].concat(n[5] || []);
      case 'each': return [n[2]].concat(n[3] || []);
      case 'push': case 'item': case 'find': case 'and': case 'or': case '+': case '-': case '*': case '/': case 'rand': return [n[1], n[2]];
      case 'cmp': return [n[2], n[3]];
      case 'not': case 'sort': return [n[1]];
      case 'list': return n.slice(1);
    }
    return [];
  }
  function walk(ast, f) { var go = function (n) { if (!Array.isArray(n) || typeof n[0] !== 'string') return; f(n); kids(n).forEach(go); }; (ast || []).forEach(go); }
  // 積木數（§4-1、FORMAT.md §6）：開始底下＋自訂指令裡的所有積木（含條件、變數），不含「開始」、數字、文字
  function countBlocks(ast) { var n = 0; walk(ast, function (x) { if (x[0] !== 'cls') n++; }); return n; }   // 類別下拉（["cls",…]）跟文字一樣不算
  // 用到哪些積木（Blockly 積木 id）；「重複 N 次」次數是數字＝controls_repeat，是值＝controls_repeat_ext
  function bidOf(n) { return n[0] === 'turn' ? (n[1] === 'L' ? 'bot_turn_left' : 'bot_turn_right') : n[0] === 'rep' && typeof n[1] !== 'number' ? 'controls_repeat_ext' : n[0] === 'floor' && !(typeof n[1] === 'string' && ID_RE.test(n[1])) ? 'bot_floor_ext' : BID[n[0]]; }
  function used(ast) { var u = {}; walk(ast, function (n) { var b = bidOf(n); if (b) u[b] = 1; }); return Object.keys(u); }
  // 工具箱有 controls_repeat_ext 就等於也可以用 controls_repeat
  function allowedIn(toolbox, b) { return toolbox.indexOf(b) >= 0 || (b === 'controls_repeat' && toolbox.indexOf('controls_repeat_ext') >= 0) || (b === 'bot_floor' && toolbox.indexOf('bot_floor_ext') >= 0); }
  // 「把腳下換成」接值：方塊 id、中文名、顏色字（紅→紅羊毛…）都認
  var COLOR = { '紅': 'wool_red', '黃': 'wool_yellow', '藍': 'wool_blue', '綠': 'wool_green', '橙': 'wool_orange', '紫': 'wool_purple', '粉紅': 'wool_pink', '青': 'wool_cyan', '白': 'wool', '黑': 'checker_black', red: 'wool_red', yellow: 'wool_yellow', blue: 'wool_blue', green: 'wool_green', orange: 'wool_orange', purple: 'wool_purple', pink: 'wool_pink', cyan: 'wool_cyan', white: 'wool', black: 'checker_black' };
  function toId(v) { if (typeof v !== 'string') return null; v = v.trim(); if (ID_RE.test(v) && !COLOR[v]) return v; if (COLOR[v.replace(/色$/, '')]) return COLOR[v.replace(/色$/, '')]; var hit = null; Object.keys(NAMES).forEach(function (k) { if (NAMES[k] === v) hit = k; }); return hit; }

  // ---- 規則（§3）----
  function front(r) { var v = DIRS[r.d & 3]; return [r.x + v[0], r.y, r.z + v[1]]; }
  function bounds(W, x, y, z) { var b = W.inBounds ? W.inBounds(x, y, z) : true; return b === true ? null : typeof b === 'string' ? b : 'edge'; }
  var solidAt = function (W, x, y, z) { return W.solid(W.get(x, y, z)); }, liquidAt = function (W, x, y, z) { var id = W.get(x, y, z); return !!id && W.liquid(id); };
  // 往 d 方向前進會怎樣（§3-2）：{to:[x,y,z]} 或 {err}
  function tryMove(W, r, d) {
    var v = DIRS[d & 3], fx = r.x + v[0], fz = r.z + v[1], y = r.y, e = bounds(W, fx, y, fz);
    if (e) return { err: e };
    if (liquidAt(W, fx, y, fz)) return { err: 'water' };
    if (solidAt(W, fx, y, fz)) {
      if (!bounds(W, fx, y + 1, fz) && !solidAt(W, fx, y + 1, fz) && !liquidAt(W, fx, y + 1, fz) && !solidAt(W, r.x, y + 1, r.z)) return { to: [fx, y + 1, fz] };
      return { err: 'wall' };
    }
    if (solidAt(W, fx, y - 1, fz)) return { to: [fx, y, fz] };
    if (liquidAt(W, fx, y - 1, fz)) return { err: 'water' };
    if (y - 2 >= 0 && solidAt(W, fx, y - 2, fz)) return { to: [fx, y - 1, fz] };
    return { err: 'drop' };
  }
  // 條件（§4-2；定義見 AI_LAB_SPEC §3-6）
  function sense(c, r, W) {
    var op = c[0], f;
    if (op === 'not') return !sense(c[1], r, W);
    if (op === 'and') return sense(c[1], r, W) && sense(c[2], r, W);
    if (op === 'or') return sense(c[1], r, W) || sense(c[2], r, W);
    if (op === 'goal') { var g = W.flag; return !!g && r.x === g[0] && r.y === g[1] && r.z === g[2]; }
    if (op === 'has') return (W.has ? W.has(c[1]) : 0) > 0;
    if (op === 'blocked') return !!tryMove(W, r, r.d).err;   // 擋住了＝此刻前進會停下來（邊邊、水、牆、太高都算）
    if (op === 'cango') return !tryMove(W, r, (r.d + (c[1] === 'R' ? 1 : 3)) & 3).err;   // 轉過去再前進會成功
    if (op === 'front') {
      f = front(r); if (bounds(W, f[0], f[1], f[2])) return false;
      var id = W.get(f[0], f[1], f[2]);
      if (c[1] === 'water' && !W.solid(id) && liquidAt(W, f[0], f[1] - 1, f[2])) return true;   // 前面空、正下方是水，也算「前面是水」
      return isKind(W, id, c[1]);
    }
    if (op === 'below') return isKind(W, W.get(r.x, r.y - 1, r.z), c[1]);
    return false;
  }
  function Stop(code, x) { this.code = code; this.x = x; }
  var key = function (x, y, z) { return x + ',' + y + ',' + z; };
  function topY(W, y) { return W.size ? W.size[1] : y + 16; }
  // 柱子（FORMAT.md §6）：(x, y, z) 往上連續幾格實心
  function columnH(W, x, y, z) { var n = 0, top = topY(W, y); while (y + n < top && !bounds(W, x, y + n, z) && solidAt(W, x, y + n, z)) n++; return n; }
  // 做一個動作（會改 r 和 W）；停下來丟 Stop。回 {changed:[[x,y,z,id]…], got, mark}
  function act(r, a, W) {
    var op = a[0], out = { changed: [] }, set = function (x, y, z, id) { W.set(x, y, z, id); out.changed.push([x, y, z, id]); };
    var take = function (id) { if (!(W.has(id) > 0) || !W.take(id)) throw new Stop('empty', id); };
    if (op === 'fwd') { var m = tryMove(W, r, r.d); if (m.err) throw new Stop(m.err); r.x = m.to[0]; r.y = m.to[1]; r.z = m.to[2]; if (W.moved) W.moved(r); }
    else if (op === 'turn') r.d = (r.d + (a[1] === 'R' ? 1 : 3)) & 3;
    else if (op === 'dig') {
      var t = a[1] === 'F' ? front(r) : [r.x, r.y + (a[1] === 'U' ? 1 : -1), r.z], e = bounds(W, t[0], t[1], t[2]);
      if (e || t[1] < 0) throw new Stop(e || 'edge');
      var id = W.get(t[0], t[1], t[2]);
      if (!W.solid(id)) return out;   // 空氣、水、花草：什麼都不做（算一步、不算錯）
      var ok = W.canDig ? W.canDig(t[0], t[1], t[2], id) : (id === 'bedrock' ? 'hard' : true);
      if (ok !== true) throw new Stop(typeof ok === 'string' ? ok : 'hard');
      if (a[1] === 'D' && !solidAt(W, r.x, r.y - 2, r.z)) throw new Stop('digdrop');
      var dr = W.dropOf ? W.dropOf(id) : id;
      if (dr && W.room && !W.room(dr)) throw new Stop('full');
      set(t[0], t[1], t[2], null); if (dr) { W.give(dr); out.got = dr; }
      if (a[1] === 'D') { r.y--; if (W.moved) W.moved(r); }
    } else if (op === 'place' || op === 'pave') {
      var f = front(r), ty = op === 'pave' ? f[1] - 1 : a[2] === 'FU' ? f[1] + 1 : f[1], e2 = bounds(W, f[0], ty, f[2]);
      if (e2 || ty < 0) throw new Stop(e2 || 'edge');
      var cur = W.get(f[0], ty, f[2]);
      if (op === 'pave' ? cur && !W.liquid(cur) : W.solid(cur)) throw new Stop('taken');
      var cp = W.canPlace ? W.canPlace(f[0], ty, f[2]) : true; if (cp !== true) throw new Stop(typeof cp === 'string' ? cp : 'safe');
      take(a[1]); set(f[0], ty, f[2], a[1]);
    } else if (op === 'floor') {   // 把腳下換成：先挖起來放進背包，再從背包拿指定的方塊放回去
      var b = W.get(r.x, r.y - 1, r.z);
      if (W.solid(b)) {
        var ok2 = W.canDig ? W.canDig(r.x, r.y - 1, r.z, b) : (b === 'bedrock' ? 'hard' : true);
        if (ok2 !== true) throw new Stop(typeof ok2 === 'string' ? ok2 : 'hard');
        var d2 = W.dropOf ? W.dropOf(b) : b;
        if (d2 && W.room && !W.room(d2)) throw new Stop('full');
        if (d2) { W.give(d2); out.got = d2; }
      }
      take(a[1]); set(r.x, r.y - 1, r.z, a[1]);
    } else if (op === 'mark') { if (!W.markers) W.markers = {}; W.markers[key(r.x, r.y, r.z)] = 1; out.mark = [r.x, r.y, r.z]; }
    else if (op === 'swap') {   // 交換前面那根柱子和它右邊那根（從小方的高度到地圖頂）
      var p = front(r), rv = DIRS[(r.d + 1) & 3], q = [p[0] + rv[0], p[1], p[2] + rv[1]], e3 = bounds(W, p[0], p[1], p[2]) || bounds(W, q[0], q[1], q[2]);
      if (e3) throw new Stop(e3);
      for (var y = r.y, top = topY(W, r.y); y < top; y++) {
        if (bounds(W, p[0], y, p[2]) || bounds(W, q[0], y, q[2])) break;
        var u = W.get(p[0], y, p[2]), w = W.get(q[0], y, q[2]);
        if (u !== w) { set(p[0], y, p[2], w); set(q[0], y, q[2], u); }
      }
    }
    return out;
  }
  // 從 start 往外走得到的每一個站立位置（尋路、擴散共用）：{pos:{k:[x,y,z]}, adj:{k:[[d,k2]…]}}
  function explore(W, start, limit) {
    var pos = {}, adj = {}, q = [[start.x, start.y, start.z]], k0 = key(start.x, start.y, start.z), n = 0; pos[k0] = q[0];
    while (q.length && n++ < (limit || 4000)) {
      var p = q.shift(), k = key(p[0], p[1], p[2]); adj[k] = [];
      for (var d = 0; d < 4; d++) { var m = tryMove(W, { x: p[0], y: p[1], z: p[2], d: d }, d); if (m.err) continue; var k2 = key(m.to[0], m.to[1], m.to[2]); adj[k].push([d, k2]); if (!pos[k2]) { pos[k2] = m.to; q.push(m.to); } }
    }
    return { pos: pos, adj: adj, start: k0 };
  }
  // 最短路：從 start 走到 goal(k, p) 成立的位置 → 方向陣列（找不到＝null）
  function pathTo(W, start, goal) {
    var G = explore(W, start), prev = {}, q = [G.start], seen = {}; seen[G.start] = 1;
    while (q.length) {
      var k = q.shift(); if (goal(k, G.pos[k])) { var path = []; while (prev[k]) { path.unshift(prev[k][0]); k = prev[k][1]; } return path; }
      (G.adj[k] || []).forEach(function (e) { if (!seen[e[1]]) { seen[e[1]] = 1; prev[e[1]] = [e[0], k]; q.push(e[1]); } });
    }
    return null;
  }
  // 值的小工具
  var num = function (v) { return typeof v === 'number' ? v : typeof v === 'boolean' ? (v ? 1 : 0) : typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v) ? +v : 0; };
  var numOrNull = function (v) { return typeof v === 'number' ? v : typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v) ? +v : null; };
  var truthy = function (v) { return Array.isArray(v) ? v.length > 0 : !!v; };
  function same(a, b) {
    if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every(function (x, i) { return same(x, b[i]); });
    var na = numOrNull(a), nb = numOrNull(b); if (na !== null && nb !== null) return Math.abs(na - nb) < 1e-9;
    if (typeof a === 'boolean' || typeof b === 'boolean') return a === b;
    return String(a == null ? '' : a).trim().toLowerCase() === String(b == null ? '' : b).trim().toLowerCase();
  }
  // 判定 say 的答案：{any:[…]}、方塊 id（說中文名、英文名也對）
  function sameAnswer(v, ans) {
    if (ans && typeof ans === 'object' && !Array.isArray(ans) && Array.isArray(ans.any)) return ans.any.some(function (a) { return sameAnswer(v, a); });
    if (Array.isArray(ans)) return Array.isArray(v) && v.length === ans.length && ans.every(function (a, i) { return sameAnswer(v[i], a); });
    if (same(v, ans)) return true;
    if (typeof ans === 'string' && ID_RE.test(ans) && typeof v === 'string') return same(v, NAMES[ans] || '') || same(v, ans.replace(/_/g, ' '));
    return false;
  }
  function show(v, lang) {
    if (Array.isArray(v)) return '[' + v.map(function (x) { return show(x, lang); }).join(', ') + ']';
    if (typeof v === 'boolean') return lang === 'en' ? (v ? 'yes' : 'no') : (v ? '是' : '否');
    if (typeof v === 'number') return String(Math.round(v * 100) / 100);
    if (typeof v === 'string' && ID_RE.test(v) && NAMES[v]) return lang === 'en' ? v.replace(/_/g, ' ') : NAMES[v];
    return v == null ? '' : String(v);
  }
  // 固定種子的亂數（同一關同一張地圖每次一樣）
  function rng(seed) { var a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var REWARD = { flag: 10, water: -5, crystal: 0, step: 0, wall: -1 }, ALPHA = 0.5, GAMMA = 0.95, EPS = 0.2, EP_MAX = 40;
  function Ret(v) { this.v = v; }
  var BRK = { brk: 1 };

  // ---- 直譯器（§3-5）：generator；step() 每次回一筆事件；思考上限抓「迴圈裡沒有動作」----
  // opt：maxActions、maxThink、lang、trusted、seed、ai＝{examples, reward, bonus, spots, guess}
  function vm(ast, robot, W, opt) {
    opt = opt || {};
    var r = { x: robot.x, y: robot.y, z: robot.z, d: robot.d & 3 }, maxA = opt.maxActions || 300, maxT = opt.maxThink || MAX_THINK, lang = opt.lang, ai = opt.ai || {};
    var S = { actions: 0, think: 0, looks: 0, done: false, err: null }, prog = opt.trusted ? ast : clean(ast);
    var defs = {}, G = {}, says = [], guesses = {}, visited = {}, rand = rng(opt.seed || 1), Q = null, D = null, depth = 0, cur = null;
    if (!W.markers) W.markers = {};
    (prog || []).forEach(function (n) { if (n[0] === 'def' || n[0] === 'defr') defs[n[1]] = n; });
    var here = function () { return { x: r.x, y: r.y, z: r.z, d: r.d }; };
    var canon = function (v) { var k = typeof v === 'string' && ai.alias ? ai.alias[v.trim().toLowerCase()] : null; return k != null ? k : v; };   // 籃子類別：中文、英文都算同一類
    visited[key(r.x, r.y, r.z)] = 1;
    function think() { if (++S.think > maxT) throw new Stop('steps'); }
    function getVar(env, n) { return env && Object.prototype.hasOwnProperty.call(env, n) ? env[n] : Object.prototype.hasOwnProperty.call(G, n) ? G[n] : 0; }
    function setVar(env, n, v) { if (env && Object.prototype.hasOwnProperty.call(env, n)) env[n] = v; else G[n] = v; }
    function* doAct(a, src) {
      cur = src || a; if (++S.actions > maxA) throw new Stop('steps');
      var from = here(), res = act(r, a, W); visited[key(r.x, r.y, r.z)] = 1;
      yield { ok: true, op: src && src[0] === 'best' ? 'best' : a[0], node: cur, bid: cur.bid || null, from: from, to: here(), changed: res.changed, got: res.got || null, mark: res.mark || null, bag: W.bag ? Object.assign({}, W.bag) : null, n: S.actions };
    }
    function info(op, extra) { var e = { ok: true, op: op, node: cur, bid: cur && cur.bid || null, from: here(), to: here(), changed: [], got: null, n: S.actions }; Object.keys(extra || {}).forEach(function (k) { e[k] = extra[k]; }); return e; }
    function* exec(list, env) { for (var i = 0; i < (list || []).length; i++) { think(); yield* stmt(list[i], env); } }
    function* loopBody(body, env) { try { yield* exec(body, env); } catch (e) { if (e === BRK) return true; throw e; } return false; }
    function* stmt(s, env) {
      var op = s[0], v, i, n, L;
      if (op === 'floor' && !(typeof s[1] === 'string' && ID_RE.test(s[1]))) { v = yield* val(s[1], env); n = toId(v); cur = s; if (!n) throw new Stop('empty', show(v, lang)); var fl = ['floor', n]; fl.bid = s.bid; yield* doAct(fl, s); return; }
      if (ACT[op]) { yield* doAct(s); return; }
      switch (op) {
        case 'rep': n = typeof s[1] === 'number' ? s[1] : Math.max(0, Math.min(999, Math.floor(num(yield* val(s[1], env)))));
          for (i = 0; i < n; i++) { think(); if (yield* loopBody(s[2], env)) break; } return;
        case 'if': v = truthy(yield* val(s[1], env)); if (v ? s[2] : s[3]) yield* exec(v ? s[2] : s[3], env); return;
        case 'until': case 'while':
          for (;;) { think(); v = truthy(yield* val(s[1], env)); if (op === 'until' ? v : !v) break; if (yield* loopBody(s[2], env)) break; } return;
        case 'break': throw BRK;
        case 'def': case 'defr': return;
        case 'call': cur = s; yield* callProc(s, env); return;
        case 'ret': throw new Ret(s[1] == null ? 0 : yield* val(s[1], env));
        case 'set': setVar(env, s[1], yield* val(s[2], env)); return;
        case 'chg': v = yield* val(s[2], env); setVar(env, s[1], num(getVar(env, s[1])) + num(v)); return;
        case 'say': v = yield* val(s[1], env); cur = s; says.push(v); yield info('say', { value: v, text: show(v, lang) }); return;
        case 'for': {
          var a = num(yield* val(s[2], env)), b = num(yield* val(s[3], env)), st = Math.abs(num(yield* val(s[4], env))) || 1;
          for (var x = a; a <= b ? x <= b : x >= b; x += a <= b ? st : -st) { think(); setVar(env, s[1], x); if (yield* loopBody(s[5], env)) break; }
          return;
        }
        case 'each': L = yield* val(s[2], env); if (!Array.isArray(L)) { cur = s; throw new Stop('list'); }
          L = L.slice(); for (i = 0; i < L.length; i++) { think(); setVar(env, s[1], L[i]); if (yield* loopBody(s[3], env)) break; } return;
        case 'push': L = yield* val(s[1], env); v = yield* val(s[2], env); if (!Array.isArray(L)) { cur = s; throw new Stop('list'); } if (L.length < 200) L.push(v); return;
        case 'learn': cur = s; yield info('learn', { frames: learn(s[1]) }); return;
        case 'best': {   // 往學到分數最高的方向轉過去＋前進（算 1 步）；還沒練習＝直接前進
          var q = Q && Q[key(r.x, r.y, r.z)];
          if (q) { var mq = Math.max.apply(null, q); if (q[r.d] !== mq) r.d = q.indexOf(mq); }
          yield* doAct(['fwd'], s); return;
        }
        case 'flood': cur = s; yield info('flood', { rings: flood() }); return;
        case 'tell': yield* tell(s); return;
      }
    }
    function* callProc(s, env) {
      var p = defs[s[1]]; if (!p) return 0;
      if (++depth > 40) throw new Stop('steps');
      var local = {}, res = 0;
      for (var i = 0; i < p[2].length; i++) local[p[2][i]] = s[2] && s[2][i] != null ? yield* val(s[2][i], env) : 0;
      try { yield* exec(p[3], local); if (p[0] === 'defr' && p[4] != null) res = yield* val(p[4], local); }
      catch (e) { if (e instanceof Ret) res = e.v; else if (e !== BRK) throw e; }
      finally { depth--; }
      return res;
    }
    function list(v) { if (!Array.isArray(v)) throw new Stop('list'); return v; }
    function* val(e, env) {
      if (!Array.isArray(e)) return e == null ? 0 : e;
      think();
      var op = e[0], a, b, f, id;
      switch (op) {
        case 'var': return getVar(env, e[1]);
        case '+': case '-': case '*': case '/':
          a = num(yield* val(e[1], env)); b = num(yield* val(e[2], env));
          if (op === '/' && b === 0) { cur = e; throw new Stop('math'); }
          return op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : a / b;
        case 'cls': return e[1];
        case 'cmp': a = canon(yield* val(e[2], env)); b = canon(yield* val(e[3], env));
          switch (e[1]) { case '=': return same(a, b); case '!=': return !same(a, b); case '<': return num(a) < num(b); case '>': return num(a) > num(b); case '<=': return num(a) <= num(b); default: return num(a) >= num(b); }
        case 'not': return !truthy(yield* val(e[1], env));
        case 'and': return truthy(yield* val(e[1], env)) && truthy(yield* val(e[2], env));
        case 'or': return truthy(yield* val(e[1], env)) || truthy(yield* val(e[2], env));
        case 'count': return W.has ? W.has(e[1]) : 0;
        case 'pos': return r[e[1]];
        case 'rand': a = Math.round(num(yield* val(e[1], env))); b = Math.round(num(yield* val(e[2], env))); if (a > b) { f = a; a = b; b = f; } return a + Math.floor(rand() * (b - a + 1));
        case 'callr': return yield* callProc(e, env);
        case 'list': f = []; for (a = 1; a < e.length; a++) f.push(yield* val(e[a], env)); return f;
        case 'item': f = list(yield* val(e[1], env)); a = Math.floor(num(yield* val(e[2], env))); if (a < 1 || a > f.length) { cur = e; throw new Stop('index', a); } return f[a - 1];
        case 'len': return list(yield* val(e[1], env)).length;
        case 'find': f = list(yield* val(e[1], env)); a = yield* val(e[2], env); for (b = 0; b < f.length; b++) if (same(f[b], a)) return b + 1; return 0;
        case 'sort': f = list(yield* val(e[1], env)).slice(); f.sort(function (x, y) { var nx = numOrNull(x), ny = numOrNull(y); return nx !== null && ny !== null ? nx - ny : String(x).localeCompare(String(y)); }); if (e[2] === 'desc') f.reverse(); return f;
        case 'scan': S.looks++; f = front(r); return bounds(W, f[0], f[1], f[2]) ? '' : W.get(f[0], f[1], f[2]) || '';
        case 'height': S.looks++; f = front(r); return columnH(W, f[0], f[1], f[2]);
        case 'marked': if (e[1] === 'H') return !!W.markers[key(r.x, r.y, r.z)]; f = tryMove(W, r, r.d); f = f.err ? front(r) : f.to; return !!W.markers[key(f[0], f[1], f[2])];
        case 'clf': case 'conf':
          f = front(r); id = bounds(W, f[0], f[1], f[2]) ? null : W.get(f[0], f[1], f[2]);
          if (!id || !W.solid(id)) return op === 'clf' ? '' : 0;
          a = classify(id, ai.examples);
          if (op === 'clf') { guesses[key(f[0], f[1], f[2])] = { id: id, g: a.cls }; return a.cls; }
          return a.conf;
        case 'dist':
          if (!D) return NO_DIST;
          if (e[1] === 'H') return D[key(r.x, r.y, r.z)] != null ? D[key(r.x, r.y, r.z)] : NO_DIST;
          f = tryMove(W, r, r.d); return f.err || D[key(f.to[0], f.to[1], f.to[2])] == null ? NO_DIST : D[key(f.to[0], f.to[1], f.to[2])];
      }
      return sense(e, r, W);
    }
    // §8-3 從旗子一圈一圈算距離 → rings：[[ [x,y,z,距離]… ]…]
    function flood() {
      var g = W.flag; D = {}; if (!g) return [];
      var Gr = explore(W, r), back = {};
      Object.keys(Gr.adj).forEach(function (k) { Gr.adj[k].forEach(function (e) { (back[e[1]] = back[e[1]] || []).push(k); }); });
      var gk = key(g[0], g[1], g[2]); if (!Gr.pos[gk]) return [];
      var rings = [], ring = [gk]; D[gk] = 0;
      while (ring.length) {
        rings.push(ring.map(function (k) { return Gr.pos[k].concat([D[k]]); }));
        var nx = []; ring.forEach(function (k) { (back[k] || []).forEach(function (k2) { if (D[k2] == null) { D[k2] = D[k] + 1; nx.push(k2); } }); }); ring = nx;
      }
      return rings;
    }
    // §8-2 表格式 Q-learning（固定種子）：回 frames＝[[ [x,y,z,分數]… ]…]（練習過程的 10 張快照）
    function learn(n) {
      var R = Object.assign({}, REWARD, ai.reward || {}), flag = W.flag, bonus = {}; Q = Q || {};
      (ai.bonus || []).forEach(function (b) { bonus[key(b[0], b[1], b[2])] = 1; });
      var qOf = function (k) { return Q[k] || (Q[k] = [0, 0, 0, 0]); }, frames = [], every = Math.max(1, Math.round(n / 10));
      for (var ep = 1; ep <= n; ep++) {
        var s = { x: r.x, y: r.y, z: r.z, d: 0 };
        for (var t = 0; t < EP_MAX; t++) {
          var k = key(s.x, s.y, s.z), q = qOf(k), a, mx = Math.max.apply(null, q);
          if (rand() < EPS) a = Math.floor(rand() * 4); else { var ties = [0, 1, 2, 3].filter(function (i) { return q[i] === mx; }); a = ties[Math.floor(rand() * ties.length)]; }
          var m = tryMove(W, s, a), rew = R.step, end = false, ns = s;
          if (m.err === 'water') { rew += R.water; end = true; }
          else if (m.err) rew += R.wall;
          else { ns = { x: m.to[0], y: m.to[1], z: m.to[2], d: a }; var nk = key(ns.x, ns.y, ns.z); if (flag && ns.x === flag[0] && ns.y === flag[1] && ns.z === flag[2]) { rew += R.flag; end = true; } else if (bonus[nk]) rew += R.crystal; }
          var nq = qOf(key(ns.x, ns.y, ns.z)); q[a] += ALPHA * (rew + (end ? 0 : GAMMA * Math.max.apply(null, nq)) - q[a]);
          s = ns; if (end) break;
        }
        if (ep % every === 0 || ep === n) frames.push(Object.keys(Q).map(function (k2) { var p = k2.split(',').map(Number); return p.concat([Math.round(Math.max.apply(null, Q[k2]) * 10) / 10]); }));
      }
      return frames;
    }
    // §8-4 跟小方說一句話：照字面做（自己找路、轉向、挖／放／走到）
    function* tell(s) {
      var g = ai.guess || {}, spots = ai.spots || [], vague = function (v) { return v === '?'; };
      var where = vague(s[3]) ? (g.where || (spots[0] && spots[0].id)) : s[3], spot = spots.filter(function (p) { return p.id === where; })[0];
      cur = s; if (!spot || !(spot.cells || []).length) throw new Stop('nopath');
      var act0 = vague(s[1]) ? g.act || 'go' : s[1], n = vague(s[4]) ? g.n || 1 : s[4];
      var firstId = null; spot.cells.forEach(function (c) { var id = W.get(c[0], c[1], c[2]); if (!firstId && W.solid(id)) firstId = id; });
      var what = vague(s[2]) ? g.what || firstId : s[2];
      function* turnTo(d) { var t = (d - r.d + 4) & 3; if (t === 1) yield* doAct(['turn', 'R'], s); else if (t === 3) yield* doAct(['turn', 'L'], s); else if (t === 2) { yield* doAct(['turn', 'R'], s); yield* doAct(['turn', 'R'], s); } }
      function* walkPath(path) { cur = s; if (!path) throw new Stop('nopath'); for (var i = 0; i < path.length; i++) { yield* turnTo(path[i]); yield* doAct(['fwd'], s); } }
      // 走到能面向 c 的位置（同一層、緊鄰），再轉過去
      function* face(c) {
        var dOf = function (p) { for (var d = 0; d < 4; d++) if (p[1] === c[1] && p[0] + DIRS[d][0] === c[0] && p[2] + DIRS[d][1] === c[2]) return d; return -1; };
        yield* walkPath(pathTo(W, r, function (k, p) { return dOf(p) >= 0; })); yield* turnTo(dOf([r.x, r.y, r.z]));
      }
      if (act0 === 'go') { var c0 = spot.cells[0]; yield* walkPath(pathTo(W, r, function (k, p) { return p[0] === c0[0] && p[1] === c0[1] && p[2] === c0[2]; })); return; }
      for (var i = 0; i < n; i++) {
        var tgt = spot.cells.filter(function (c) { var id = W.get(c[0], c[1], c[2]); return act0 === 'dig' ? W.solid(id) && (!what || isKind(W, id, what)) : !W.solid(id); })[0];
        if (!tgt) return;
        yield* face(tgt);
        yield* doAct(act0 === 'dig' ? ['dig', 'F'] : ['place', what || 'planks', 'F'], s);
      }
    }
    var gen = (function* () { try { yield* exec(prog, null); } catch (e) { if (e === BRK || e instanceof Ret) return; throw e; } })();
    function step() {
      if (S.done) return null;
      try {
        var x = gen.next(); if (x.done) { S.done = true; return null; }
        return x.value;
      } catch (e) {
        if (!(e instanceof Stop)) throw e;
        S.done = true; S.err = e.code; var a = cur;
        return { ok: false, op: a ? a[0] : null, node: a || null, bid: a && a.bid || null, from: here(), to: here(), changed: [], err: e.code, x: e.x != null ? e.x : null, msg: errMsg(e.code, lang, e.code === 'empty' && e.x ? (W.name ? W.name(e.x) : NAMES[e.x] || e.x) : e.x), n: S.actions };
      }
    }
    return { step: step, robot: r, state: S, says: says, guesses: guesses, visited: visited, stop: function () { if (!S.done) { S.done = true; S.err = 'stop'; } } };
  }
  // 一次跑完：{trace, robot, actions, think, looks, err, msg, says, guesses, visited}
  function run(ast, robot, W, opt) {
    var m = vm(ast, robot, W, opt), trace = [], ev;
    while ((ev = m.step())) trace.push(ev);
    var last = trace[trace.length - 1], bad = last && !last.ok ? last : null;
    return { trace: trace, robot: m.robot, actions: m.state.actions, think: m.state.think, looks: m.state.looks, err: m.state.err, msg: bad ? bad.msg : m.state.err ? errMsg(m.state.err, opt && opt.lang) : '', says: m.says, guesses: m.guesses, visited: m.visited };
  }

  // ---- 關卡地圖（§4-3）----
  // 一張地圖（主地圖或變化 v）→ 世界 W＋小方起點。地圖外全是空氣；小方背包 {id: 數量}；撿到水晶＝背包多一個 crystal（不能拿來放）
  function levelWorld(lv, v) {
    var size = lv.size || [5, 4, 5], w = size[0], H = size[1], D = size[2], L = (v && v.layers) || lv.layers || [], bot = (v && v.bot) || lv.bot || {};
    var marks = Object.assign({}, lv.marks || {}, v && v.marks || {}), pal = Object.assign({}, PALETTE, lv.palette || {}), cells = {}, k = function (x, y, z) { return x + ',' + y + ',' + z; };
    L.forEach(function (rows, y) { (rows || []).forEach(function (row, z) { String(row).split('').forEach(function (ch, x) { var id = pal[ch]; if (id) cells[k(x, y, z)] = id; }); }); });
    var bag = {}; Object.keys(bot.bag || {}).forEach(function (id) { var n = Math.floor(+bot.bag[id] || 0); if (n > 0) bag[id] = n; });
    var crystals = (marks.crystals || []).map(function (c) { return { at: c, got: false }; });
    var W = {
      size: size, cells: cells, bag: bag, marks: marks, crystals: crystals, flag: marks.flag || null, start: Object.assign({}, cells), markers: {},
      get: function (x, y, z) { return cells[k(x, y, z)] || null; },
      set: function (x, y, z, id) { if (id) cells[k(x, y, z)] = id; else delete cells[k(x, y, z)]; },
      solid: labSolid, liquid: labLiquid,
      inBounds: function (x, y, z) { return x >= 0 && z >= 0 && x < w && z < D && y < H; },
      canDig: function (x, y, z, id) { return id === 'bedrock' ? 'hard' : true; },
      has: function (id) { return bag[id] || 0; }, take: function (id) { if (id === 'crystal' || !(bag[id] > 0)) return false; if (!--bag[id]) delete bag[id]; return true; },
      give: function (id) { bag[id] = (bag[id] || 0) + 1; return true; },
      moved: function (r) { crystals.forEach(function (c) { if (!c.got && c.at[0] === r.x && c.at[1] === r.y && c.at[2] === r.z) { c.got = true; bag.crystal = (bag.crystal || 0) + 1; } }); },
      name: function (id) { return NAMES[id] || id; },
      count: function (id) { var n = 0; Object.keys(cells).forEach(function (q) { if (cells[q] === id) n++; }); return n; }
    };
    var at = bot.at || [0, 1, 0], r0 = { x: at[0] | 0, y: at[1] | 0, z: at[2] | 0, d: typeof bot.dir === 'string' ? Math.max(0, ORD.indexOf(bot.dir)) : bot.dir & 3 };
    W.moved(r0);
    return { W: W, robot: r0 };
  }
  // 判定（§4-5、FORMAT.md §7）：全部成立才過關。ctx＝run() 的結果（says、guesses、visited）、ai。回 {win, miss:[…]}
  function judge(lv, W, r, ast, ctx) {
    ctx = ctx || {};
    var miss = [], cells = [], need = [], u = null, usedSet = function () { if (!u) { u = {}; used(ast).forEach(function (b) { u[b] = 1; }); } return u; };
    var at = function (q) { return r.x === q[0] && r.y === q[1] && r.z === q[2]; }, visited = ctx.visited || {}, says = ctx.says || [];
    var heights = function (c, cells) { return (c.cells || []).map(function (q) { var y = c.y == null ? 1 : c.y, h = 0; while (y + h < W.size[1] && labSolid(cells[q[0] + ',' + (y + h) + ',' + q[1]])) h++; return h; }); };
    (lv.check || []).forEach(function (c) {
      var t = c.t;
      if (t === 'reach') { var f = W.flag; if (!f || !at(f)) miss.push('reach'); }
      else if (t === 'crystals') { W.crystals.forEach(function (q) { if (!q.got) { miss.push('crystals'); cells.push(q.at); } }); }
      else if (t === 'dug') { var before = 0; Object.keys(W.start).forEach(function (q) { if (W.start[q] === c.block) before++; }); if (before - W.count(c.block) < (c.n | 0)) miss.push('dug'); }
      else if (t === 'build') { (W.marks.ghost || []).forEach(function (g) { var id = W.get(g[0], g[1], g[2]); if (g[3] === '*' ? !W.solid(id) : id !== g[3]) { miss.push('build'); cells.push(g.slice(0, 3)); } }); }
      else if (t === 'floor') { (c.cells || []).forEach(function (q) { if (W.get(q[0], 0, q[1]) !== q[2]) { miss.push('floor'); cells.push([q[0], 0, q[1]]); } }); }
      else if (t === 'keep') {   // 這些格子要維持原樣（cells），或某種方塊一個都不能動（block）
        (c.cells || []).forEach(function (q) { if (W.get(q[0], q[1], q[2]) !== (W.start[q[0] + ',' + q[1] + ',' + q[2]] || null)) { miss.push('keep'); cells.push(q); } });
        if (c.block) Object.keys(W.start).forEach(function (q) { if (W.start[q] === c.block && W.cells[q] !== c.block) { miss.push('keep'); cells.push(q.split(',').map(Number)); } });
      }
      else if (t === 'noUse') { (c.blocks || []).forEach(function (b) { if (usedSet()[b]) { miss.push('noUse'); need.push(b); } }); }
      else if (t === 'must') { (c.blocks || []).forEach(function (b) { if (!(usedSet()[b] || (b === 'controls_repeat' && usedSet().controls_repeat_ext))) { miss.push('must'); need.push(b); } }); }
      else if (t === 'say') { var ans = W.marks.answer; if (ans === undefined || !says.length || !(c.seq ? sameAnswer(says, ans) : sameAnswer(says[says.length - 1], ans))) miss.push('say'); }
      else if (t === 'marks') {
        var want = c.cells ? c.cells.map(function (q) { return q.join(','); }) : Object.keys(visited).filter(function (q) { return q !== key(r.x, r.y, r.z); });
        want.forEach(function (q) { if (!W.markers[q]) { miss.push('marks'); cells.push(q.split(',').map(Number)); } });
      }
      else if (t === 'sorted') {
        var h = heights(c, W.cells), h0 = heights(c, W.start), ord = h.every(function (x, i) { return !i || (c.dir === 'desc' ? h[i - 1] >= x : h[i - 1] <= x); });
        var num2 = function (a, b) { return a - b; };
        if (!ord || (c.same !== false && h.slice().sort(num2).join() !== h0.slice().sort(num2).join())) miss.push('sorted');
      }
      else if (t === 'classify') { var truth = (ctx.ai && ctx.ai.truth) || (lv.ai && lv.ai.truth) || {}, good = 0; Object.keys(ctx.guesses || {}).forEach(function (q) { var g = ctx.guesses[q]; if (truth[g.id] != null && truth[g.id] === g.g) good++; }); if (good < (c.n | 0)) miss.push('classify'); }
      else if (t === 'at') { if (!(c.cells || []).some(at) || (c.dir && ORD[r.d] !== c.dir)) { miss.push('at'); cells = cells.concat(c.cells || []); } }
      else if (t === 'visit') { (c.cells || []).forEach(function (q) { if (!visited[q.join(',')]) { miss.push('visit'); cells.push(q); } }); }
      else if (t === 'bag') { if ((W.has(c.id) | 0) !== (c.n | 0)) miss.push('bag'); }
      else if (t === 'secret') { var txt = JSON.stringify(ast || []); if ((c.words || []).some(function (w) { return w && txt.indexOf(w) >= 0; })) miss.push('secret'); }
      else miss.push('unknown:' + t);
    });
    return { win: !miss.length, miss: miss.filter(function (m, i) { return miss.indexOf(m) === i; }), cells: cells.slice(0, 40), need: need.filter(function (b, i) { return need.indexOf(b) === i; }) };   // cells／need：沒過的格子、少用（或不能用）的積木，畫面標出來
  }
  var MISS_ZH = { reach: '小方還沒走到旗子', crystals: '還有水晶沒撿到', dug: '要挖的方塊還沒挖完', build: '半透明的地方還沒蓋好', floor: '地板的顏色還不對', keep: '有不能動的方塊被動到了', noUse: '這一關不能用某些積木', must: '這一關一定要用到指定的積木', blocks: '還沒有放任何積木喔', say: '小方說的答案不對', marks: '有走過的格子沒做記號', sorted: '柱子還沒排好', classify: '小方分類分錯太多了', at: '小方沒有停在對的地方', visit: '有要去的地方還沒去', bag: '背包裡剩的數量不對', secret: '程式裡還有找得到本人的字' };
  var MISS_EN = { reach: "I'm not at the flag yet", crystals: 'Some crystals are left', dug: 'Not everything is dug yet', build: 'The see-through spots are not built yet', floor: 'The floor colors are not right yet', keep: 'Something that must stay was changed', noUse: "Some blocks can't be used here", must: 'You must use the required block', blocks: 'Add some blocks first', say: 'The answer I said is wrong', marks: 'Some cells I walked on have no marker', sorted: 'The columns are not sorted yet', classify: 'Too many wrong guesses', at: "I didn't stop at the right spot", visit: "I haven't been everywhere I need to go", bag: 'The number left in my bag is wrong', secret: 'The program still has personal words' };
  function starsOf(lv, ast, actions, looks) {
    var st = lv.stars || {}, v = st.by === 'actions' ? actions : st.by === 'looks' ? looks : countBlocks(ast), s3 = st.s3 == null ? v : st.s3, s2 = st.s2 == null ? s3 + 2 : st.s2;
    return v <= s3 ? 3 : v <= s2 ? 2 : 1;
  }
  // 第 10 章：畫面上給的例子／獎勵（opt.examples／opt.reward），沒給用關卡一開始的設定
  function aiOf(lv, opt) {
    var ai = lv.ai || {};
    return { examples: opt.examples || ai.examples || [], reward: Object.assign({}, ai.reward || {}, opt.reward || {}), bonus: ai.bonus || [], spots: ai.spots || [], guess: ai.guess || {}, truth: ai.truth || {}, alias: classAlias(lv) };
  }
  // 籃子類別的另一種寫法（classesEn）→ 中文類別；比對「＝」時兩種都算對
  function classAlias(lv) { var ai = lv.ai || {}, out = null; (ai.classes || []).forEach(function (c, i) { out = out || {}; out[String(c).toLowerCase()] = c; var en = (ai.classesEn || [])[i]; if (en) out[String(en).trim().toLowerCase()] = c; }); return out; }
  // 積木盒：toolbox 太長（> 14）時只放這關會用到的（正解、一開始的程式、新積木、常見錯誤）＋最近 5 關學的（合理的干擾）＋走路三塊＋數字／文字／變數；能執行的照舊是整個 toolbox
  function toolboxFor(lv) {
    var tb = lv.toolbox || ['bot_start'];
    if (tb.length <= 14) return tb.slice();
    var need = ['bot_start', 'bot_forward', 'bot_turn_left', 'bot_turn_right', 'math_number', 'text', 'variables_get'].concat(lv.intro || [], used(lv.solution || []), used(lv.start || []));
    (lv.mistakes || []).forEach(function (m) { need = need.concat(used(m.prog || m.ast || [])); });
    return tb.filter(function (b) { return unlockAt(b) >= (lv.n | 0) - 5 || need.some(function (u) { return u === b || allowedIn([b], u); }); });   // 最近 5 關學的也留著（合理的干擾）
  }
  // 測試正解用的設定（ai.solve）
  function solveOpt(lv) { var ai = lv.ai || {}, s = ai.solve || {}; return { examples: s.examples || ai.examples, reward: Object.assign({}, ai.reward || {}, s.reward || {}) }; }
  // 主地圖＋每個變化都跑；全部過關才算。回 {win, stars, blocks, actions, looks, maps:[{trace, err, msg, miss, robot, W, says}]}
  function playLevel(lv, ast, opt) {
    opt = opt || {}; ast = opt.trusted ? ast : clean(ast);
    var ai = aiOf(lv, opt), blocks = countBlocks(ast), maps = [null].concat(lv.variants || []).map(function (v, i) {
      var m = levelWorld(lv, v), res = run(ast, m.robot, m.W, { maxActions: lv.maxActions || 300, lang: opt.lang, trusted: true, ai: ai, seed: (lv.n | 0) * 7919 + i * 101 + 1 });
      var j = res.err ? { win: false, miss: [] } : judge(lv, m.W, res.robot, ast, { says: res.says, guesses: res.guesses, visited: res.visited, ai: ai });
      var why = res.err ? res.msg : j.miss.length ? (opt.lang === 'en' ? MISS_EN : MISS_ZH)[j.miss[0]] || j.miss[0] : '';
      return { i: i, start: m.robot, trace: res.trace, robot: res.robot, W: m.W, err: res.err, msg: why, miss: j.miss, cells: j.cells, need: j.need, win: !res.err && j.win, actions: res.actions, looks: res.looks, says: res.says };
    });
    var win = blocks > 0 && maps.every(function (m) { return m.win; }), mx = function (k) { return Math.max.apply(null, maps.map(function (m) { return m[k]; })); }, actions = mx('actions'), looks = mx('looks');
    var bad = maps.filter(function (m) { return !m.win; })[0];
    return { win: win, stars: win ? starsOf(lv, ast, actions, looks) : 0, blocks: blocks, actions: actions, looks: looks, maps: maps, used: used(ast), reason: !blocks ? (opt.lang === 'en' ? MISS_EN : MISS_ZH).blocks : bad ? bad.msg : '', failMap: bad ? bad.i : -1 };
  }

  // ---- 看程式碼（§2-4）：AST → 唯讀 JavaScript；回 [{t: 一行, bid, depth}]（只給人看，不執行）----
  var JSDIR = { F: 'forward', U: 'up', D: 'down', L: 'left', R: 'right', H: 'here' }, JSCMP = { '=': '===', '!=': '!==', '<': '<', '>': '>', '<=': '<=', '>=': '>=' };
  function jsVal(e) {
    if (!Array.isArray(e)) return typeof e === 'string' ? JSON.stringify(e) : String(e == null ? 0 : e);
    var q = function (s) { return "'" + s + "'"; }, a = function (i) { return jsVal(e[i]); };
    switch (e[0]) {
      case 'var': return e[1];
      case '+': case '-': case '*': case '/': return '(' + a(1) + ' ' + e[0] + ' ' + a(2) + ')';
      case 'cmp': return '(' + a(2) + ' ' + JSCMP[e[1]] + ' ' + a(3) + ')';
      case 'not': return '!' + a(1);
      case 'and': return '(' + a(1) + ' && ' + a(2) + ')';
      case 'or': return '(' + a(1) + ' || ' + a(2) + ')';
      case 'front': return 'bot.frontIs(' + q(e[1]) + ')';
      case 'below': return 'bot.belowIs(' + q(e[1]) + ')';
      case 'blocked': return 'bot.blocked()';
      case 'cango': return 'bot.canGo(' + q(JSDIR[e[1]]) + ')';
      case 'goal': return 'bot.atFlag()';
      case 'has': return 'bot.bagHas(' + q(e[1]) + ')';
      case 'count': return 'bot.bagCount(' + q(e[1]) + ')';
      case 'pos': return 'bot.position(' + q(e[1]) + ')';
      case 'rand': return 'random(' + a(1) + ', ' + a(2) + ')';
      case 'callr': return e[1] + '(' + (e[2] || []).map(jsVal).join(', ') + ')';
      case 'list': return '[' + e.slice(1).map(jsVal).join(', ') + ']';
      case 'item': return a(1) + '[' + a(2) + ' - 1]';
      case 'len': return a(1) + '.length';
      case 'find': return '(' + a(1) + '.indexOf(' + a(2) + ') + 1)';
      case 'sort': return 'sorted(' + a(1) + ", '" + e[2] + "')";
      case 'scan': return 'bot.scan()';
      case 'height': return 'bot.height()';
      case 'marked': return 'bot.marked(' + q(JSDIR[e[1]]) + ')';
      case 'clf': return 'ai.classify()';
      case 'cls': return JSON.stringify(e[1]);
      case 'conf': return 'ai.confidence()';
      case 'dist': return 'ai.dist(' + q(JSDIR[e[1]]) + ')';
    }
    return '?';
  }
  function toJS(ast) {
    var out = [], loopVar = 'ijkmn', q = function (s) { return "'" + s + "'"; };
    function line(t, n, d) { out.push({ t: new Array(d + 1).join('  ') + t, bid: n && n.bid || null, depth: d }); }
    function block(list, d, lv) {
      (list || []).forEach(function (s) {
        var op = s[0], v;
        switch (op) {
          case 'fwd': line('bot.forward();', s, d); break;
          case 'turn': line(s[1] === 'L' ? 'bot.turnLeft();' : 'bot.turnRight();', s, d); break;
          case 'dig': line('bot.dig(' + q(JSDIR[s[1]]) + ');', s, d); break;
          case 'place': line('bot.place(' + q(s[1]) + (s[2] === 'FU' ? ", 'forwardUp'" : '') + ');', s, d); break;
          case 'pave': line('bot.pave(' + q(s[1]) + ');', s, d); break;
          case 'floor': line('bot.setFloor(' + (typeof s[1] === 'string' && ID_RE.test(s[1]) ? q(s[1]) : jsVal(s[1])) + ');', s, d); break;
          case 'mark': line('bot.mark();', s, d); break;
          case 'swap': line('bot.swap();', s, d); break;
          case 'break': line('break;', s, d); break;
          case 'rep': v = loopVar[lv % loopVar.length]; line('for (let ' + v + ' = 0; ' + v + ' < ' + jsVal(s[1]) + '; ' + v + '++) {', s, d); block(s[2], d + 1, lv + 1); line('}', null, d); break;
          case 'if': line('if (' + jsVal(s[1]) + ') {', s, d); block(s[2], d + 1, lv); if (s[3] && s[3].length) { line('} else {', null, d); block(s[3], d + 1, lv); } line('}', null, d); break;
          case 'until': line('while (!' + jsVal(s[1]) + ') {', s, d); block(s[2], d + 1, lv); line('}', null, d); break;
          case 'while': line('while (' + jsVal(s[1]) + ') {', s, d); block(s[2], d + 1, lv); line('}', null, d); break;
          case 'def': case 'defr': line('function ' + s[1] + '(' + s[2].join(', ') + ') {', s, d); block(s[3], d + 1, 0); if (op === 'defr' && s[4] != null) line('return ' + jsVal(s[4]) + ';', null, d + 1); line('}', null, d); break;
          case 'call': line(s[1] + '(' + (s[2] || []).map(jsVal).join(', ') + ');', s, d); break;
          case 'ret': line(s[1] == null ? 'return;' : 'return ' + jsVal(s[1]) + ';', s, d); break;
          case 'set': line(s[1] + ' = ' + jsVal(s[2]) + ';', s, d); break;
          case 'chg': line(s[1] + ' += ' + jsVal(s[2]) + ';', s, d); break;
          case 'say': line('bot.say(' + jsVal(s[1]) + ');', s, d); break;
          case 'for': line('for (let ' + s[1] + ' = ' + jsVal(s[2]) + '; ' + s[1] + ' <= ' + jsVal(s[3]) + '; ' + s[1] + ' += ' + jsVal(s[4]) + ') {', s, d); block(s[5], d + 1, lv); line('}', null, d); break;
          case 'each': line('for (const ' + s[1] + ' of ' + jsVal(s[2]) + ') {', s, d); block(s[3], d + 1, lv); line('}', null, d); break;
          case 'push': line(jsVal(s[1]) + '.push(' + jsVal(s[2]) + ');', s, d); break;
          case 'learn': line('ai.practise(' + s[1] + ');', s, d); break;
          case 'best': line('ai.bestMove();', s, d); break;
          case 'flood': line('ai.flood();', s, d); break;
          case 'tell': line('ai.tell(' + [s[1], s[2], s[3]].map(function (x) { return x === '?' ? '???' : q(x); }).join(', ') + ', ' + (s[4] === '?' ? '???' : s[4]) + ');', s, d); break;
        }
      });
    }
    var defs = (ast || []).filter(function (n) { return n[0] === 'def' || n[0] === 'defr'; }), main = (ast || []).filter(function (n) { return n[0] !== 'def' && n[0] !== 'defr'; });
    block(defs, 0, 0); if (defs.length && main.length) out.push({ t: '', bid: null, depth: 0 });
    block(main, 0, 0);
    return out;
  }

  // ---- 進度 kids_lab（§10）：{v:1, s:{關:星星}, best:{關:[積木數, 步數]}, t:{關:第一次過關毫秒}}；只同步 s ----
  var KEY = 'kids_lab', WS_KEY = 'kids_lab_ws', LIB_KEY = 'kids_bot_lib', LANG_KEY = 'kids_bot_lang', WS_MAX = 30, LIB_MAX = 20, LIB_BYTES = 16384, NAME_MAX = 12;
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; }
  function normLab(o) {
    o = obj(o); var s = {}, best = {}, t = {};
    Object.keys(obj(o.s)).forEach(function (k) { var n = Math.floor(+o.s[k] || 0); if (/^\d{1,3}$/.test(k) && +k >= 1 && +k <= 100 && n > 0) s[+k] = Math.min(3, n); });
    Object.keys(obj(o.best)).forEach(function (k) { var b = o.best[k]; if (s[k] && Array.isArray(b)) best[k] = [Math.max(0, b[0] | 0), Math.max(0, b[1] | 0)]; });
    Object.keys(obj(o.t)).forEach(function (k) { if (s[k] && +o.t[k] > 0) t[k] = +o.t[k]; });
    return { v: 1, s: s, best: best, t: t };
  }
  // 記一次過關：星星只往上、最佳紀錄取小；first＝這一關第一次過關（給學習幣）
  function record(o, n, stars, blocks, actions, now) {
    o = normLab(o); var k = String(n), before = o.s[k] || 0, first = !o.t[k];
    if (stars > 0) {
      o.s[k] = Math.max(before, Math.min(3, stars | 0));
      var b = o.best[k]; o.best[k] = b ? [Math.min(b[0], blocks | 0), Math.min(b[1], actions | 0)] : [blocks | 0, actions | 0];
      if (first) o.t[k] = +now || Date.now();
    }
    return { data: o, before: before, after: o.s[k] || 0, first: stars > 0 && first, better: (o.s[k] || 0) > before };
  }
  function stars(o, n) { return normLab(o).s[n] || 0; }
  // 第 N 關要第 N−1 關過關才開（第 1 關一開始就開）
  function isOpen(o, n) { return n <= 1 || stars(o, n - 1) >= 1; }

  // §8-2 解鎖表：某一關 ⭐≥1 ＝ 那一關的解鎖生效。回 {blocks:[積木 id], caps:{steps, bag, speed, lib, name, pick, mine, libGame, digUD, placeUp}}
  // 遊戲裡也會用的積木才列在 blocks；只在實驗室有意義的（交換柱子、看例子學、試錯學習、跟小方說）不列（LAB_ONLY）
  var UNLOCK = {
    1: { blocks: ['bot_forward'] }, 2: { blocks: ['bot_turn_right'] }, 3: { blocks: ['bot_turn_left'] }, 4: { caps: { pick: true } }, 5: { blocks: ['bot_dig'] }, 6: { caps: { mine: true } },
    7: { blocks: ['bot_place'] }, 8: { blocks: ['bot_pave'] }, 9: { caps: { libGame: true } }, 10: { caps: { bag: 18, steps: 300, name: true } },
    11: { blocks: ['controls_repeat'] }, 17: { caps: { digUD: true } }, 20: { caps: { speed: 2, steps: 600 } }, 21: { blocks: ['bot_floor'] }, 26: { caps: { placeUp: true } }, 30: { caps: { bag: 27, steps: 1000 } },
    31: { blocks: ['controls_if', 'bot_front_is'] }, 32: { blocks: ['bot_blocked'] }, 34: { blocks: ['bot_below_is'] }, 36: { blocks: ['bot_can_go'] }, 38: { blocks: ['logic_negate'] }, 39: { blocks: ['logic_operation'] },
    40: { caps: { speed: 4 } }, 41: { blocks: ['controls_whileUntil', 'bot_at_goal'] }, 46: { blocks: ['bot_bag_has'] }, 48: { blocks: ['controls_flow_statements'] }, 49: { caps: { stepBtn: true } }, 50: { caps: { steps: 2000 } },
    51: { blocks: ['procedures_defnoreturn', 'procedures_callnoreturn'] }, 54: { blocks: ['controls_repeat_ext', 'variables_get'] }, 58: { blocks: ['procedures_defreturn', 'procedures_ifreturn', 'procedures_callreturn'] }, 60: { caps: { lib: 30 } },
    61: { blocks: ['math_number', 'variables_set', 'bot_say', 'math_change'] }, 63: { blocks: ['logic_compare'] }, 64: { blocks: ['math_arithmetic'] }, 65: { blocks: ['bot_bag_count'] }, 66: { blocks: ['controls_for'] },
    67: { blocks: ['bot_pos'] }, 68: { blocks: ['math_random_int'] }, 69: { blocks: ['text'] }, 70: { blocks: ['bot_floor_ext'], caps: { sayBubble: true } },
    71: { blocks: ['lists_create_with', 'lists_getIndex'] }, 72: { blocks: ['lists_length'] }, 73: { blocks: ['controls_forEach'] }, 74: { blocks: ['lists_setIndex', 'bot_scan'] }, 77: { blocks: ['lists_indexOf'] }, 78: { blocks: ['bot_height'] }, 79: { blocks: ['lists_sort'] },
    83: { blocks: ['bot_mark', 'bot_marked'] }, 95: { blocks: ['ai_flood', 'ai_dist'] }, 100: { caps: { steps: 5000, hat: true } }
  };
  // 只在實驗室用、不解鎖到遊戲的積木（面板提示「第 N 關」用）
  var LAB_ONLY = { bot_swap: 87, ai_tell: 92, ai_classify: 93, ai_class: 93, ai_confidence: 94, ai_practice: 97, ai_best_move: 97 };
  function unlocks(o) {
    var s = normLab(o).s, blocks = [], caps = { steps: 100, bag: 9, speed: 1, lib: LIB_MAX, name: false, pick: false, mine: false, libGame: false, digUD: false, placeUp: false };
    Object.keys(UNLOCK).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      if (!(s[n] >= 1)) return; var u = UNLOCK[n];
      (u.blocks || []).forEach(function (b) { if (blocks.indexOf(b) < 0) blocks.push(b); });
      Object.keys(u.caps || {}).forEach(function (c) { caps[c] = u.caps[c]; });
    });
    return { blocks: blocks, caps: caps };
  }
  // 積木 id → 第幾關學會（0＝不知道）
  function unlockAt(b) { var n = LAB_ONLY[b] || 0; Object.keys(UNLOCK).forEach(function (k) { if (!n && (UNLOCK[k].blocks || []).indexOf(b) >= 0) n = +k; }); return n; }
  // 方塊世界：第 1 章（1～10 關）全部過關，背包出現小方（家長定案，見回報）
  var ROBOT_UNLOCK = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  function robotUnlocked(o) { var s = normLab(o).s; return ROBOT_UNLOCK.every(function (n) { return s[n] >= 1; }); }

  // ---- 程式庫 kids_bot_lib（§7，只存本機）：{v:1, progs:[{id, name, ws, blocks, used, from:'lab:5'|'game', t}]} ----
  function bytes(x) { try { return unescape(encodeURIComponent(JSON.stringify(x))).length; } catch (e) { return Infinity; } }
  function libNorm(o, max) {
    o = obj(o); var list = Array.isArray(o.progs) ? o.progs : [], out = [];
    list.forEach(function (p) {
      if (!p || typeof p.id !== 'string' || typeof p.name !== 'string' || !p.ws || typeof p.ws !== 'object' || bytes(p) > LIB_BYTES) return;
      out.push({ id: p.id.slice(0, 40), name: p.name.slice(0, NAME_MAX), ws: p.ws, blocks: Math.max(0, p.blocks | 0), used: Array.isArray(p.used) ? p.used.filter(function (b) { return typeof b === 'string'; }).slice(0, 60) : [], from: typeof p.from === 'string' && /^(lab:\d{1,3}|game)$/.test(p.from) ? p.from : 'lab', t: +p.t || 0 });
    });
    return { v: 1, progs: out.slice(0, max || LIB_MAX) };
  }
  // 存一個程式（同名就換掉）；回 {lib, err}；err：'full'（滿了要先刪）、'big'（超過 16 KB）
  function libSave(o, p, max, now) {
    var lib = libNorm(o, 1000), name = String(p.name || '').trim().slice(0, NAME_MAX) || '我的程式';
    var item = { id: 'p' + (+now || Date.now()).toString(36) + Math.floor(Math.random() * 1296).toString(36), name: name, ws: p.ws, blocks: p.blocks | 0, used: p.used || [], from: p.from || 'lab', t: +now || Date.now() };
    if (bytes(item) > LIB_BYTES) return { lib: lib, err: 'big' };
    var i = -1; lib.progs.forEach(function (x, j) { if (x.name === name) i = j; });
    if (i >= 0) { item.id = lib.progs[i].id; lib.progs.splice(i, 1); }
    else if (lib.progs.length >= (max || LIB_MAX)) return { lib: lib, err: 'full' };
    lib.progs.unshift(item); return { lib: lib, err: null };
  }
  // 草稿 kids_lab_ws：{關: Blockly 存檔}，最多 30 關（舊的先丟）
  function wsPut(o, n, ws) { o = obj(o); var out = {}, keys = Object.keys(o).filter(function (k) { return /^\d{1,3}$/.test(k) && String(k) !== String(n); }); keys.slice(-(WS_MAX - 1)).forEach(function (k) { out[k] = o[k]; }); if (ws) out[n] = ws; return out; }

  return {
    DIRS: DIRS, ORD: ORD, ERR: ERR, ERR_ZH: ERR_ZH, errMsg: errMsg, PALETTE: PALETTE, NAMES: NAMES, BID: BID, MAX_THINK: MAX_THINK, MISS_ZH: MISS_ZH, MISS_EN: MISS_EN, FEAT: FEAT, REWARD: REWARD, NO_DIST: NO_DIST,
    KEY: KEY, WS_KEY: WS_KEY, LIB_KEY: LIB_KEY, LANG_KEY: LANG_KEY, LIB_MAX: LIB_MAX, LIB_BYTES: LIB_BYTES, NAME_MAX: NAME_MAX, UNLOCK: UNLOCK, LAB_ONLY: LAB_ONLY, ROBOT_UNLOCK: ROBOT_UNLOCK,
    toId: toId, COLOR: COLOR, clean: clean, cleanExpr: cleanExpr, walk: walk, countBlocks: countBlocks, used: used, bidOf: bidOf, allowedIn: allowedIn, isKind: isKind, front: front, tryMove: tryMove, sense: sense, act: act, Stop: Stop, vm: vm, run: run,
    explore: explore, pathTo: pathTo, classify: classify, same: same, sameAnswer: sameAnswer, show: show, columnH: columnH, toJS: toJS, jsVal: jsVal,
    levelWorld: levelWorld, judge: judge, starsOf: starsOf, playLevel: playLevel, solveOpt: solveOpt, aiOf: aiOf, toolboxFor: toolboxFor, classAlias: classAlias,
    normLab: normLab, record: record, stars: stars, isOpen: isOpen, unlocks: unlocks, unlockAt: unlockAt, robotUnlocked: robotUnlocked, libNorm: libNorm, libSave: libSave, wsPut: wsPut, bytes: bytes
  };
});
