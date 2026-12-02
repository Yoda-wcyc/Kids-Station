/* ailab-core.js — 🤖 AI・機器人實驗室的核心（純函式，不碰 DOM；規格 kids-member/docs/AI_LAB_SPEC.md §3、§4、§8、§10）。
   瀏覽器：window.AILab；Node：require（學習站測試、方塊世界單元測試／打包都用這一份）。實驗室和方塊世界的小方用同一套規則。

   程式＝規格 §4-2 的 AST（陣列）：['fwd']、['turn','L'|'R']、['dig','F'|'U'|'D']、['place',id,'F'|'FU']、['pave',id]、['floor',id]、
     ['rep',n,[…]]、['if',c,[…],[…]|null]、['until',c,[…]]、['while',c,[…]]、['break']；
     條件 c：['front',k]、['below',k]、['blocked']、['cango','L'|'R']、['goal']、['has',id]、['not',c]、['and',a,b]、['or',a,b]。
     積木面板轉出來的節點另外帶 .bid（Blockly 積木 id，執行時標亮；JSON 存檔會丟掉，沒關係）。
   跑：vm(ast, robot, W, opt).step() 每次做一個動作、回一筆事件；run() 一次跑完（實驗室先算好軌跡再播）。
   世界 W（介面，實驗室＝levelWorld()，遊戲＝方塊世界 src/core/robot.js）：
     get(x,y,z)→方塊 id｜null、set(x,y,z,id|null)、solid(id)、liquid(id)、
     inBounds(x,y,z)→true｜false（＝edge）｜停止代碼字串（例 'far'）、
     canDig(x,y,z,id)→true｜'hard'｜'tool'｜'safe'（選填，預設基岩挖不動）、canPlace(x,y,z)→true｜'safe'｜'taken'（選填）、
     has(id)→數量、take(id)→bool、give(id)→bool（false＝背包滿）、room(id)→bool（選填）、dropOf(id)→挖到後進背包的 id（選填）、
     moved(r)（選填：走到新的一格，實驗室撿水晶、遊戲撿掉落物）、name(id)（選填：中文名，用在「背包裡沒有 X 了」）、flag→[x,y,z]（選填，「到旗子了」）。
   方向 d：0 北(-z) 1 東(+x) 2 南(+z) 3 西(-x)（同方塊世界樓梯 facing）。小方佔 1 格，站在 (x,y,z)＝腳下是 (x,y−1,z)。 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AILab = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], ORD = 'NESW';
  var MAX_THINK = 20000;
  // §3-4 停下來的原因
  var ERR = {
    edge: ['前面是地圖的邊邊', "That's the edge of the map"], water: ['小方不會游泳', "I can't swim"], wall: ['前面擋住了，太高爬不上去', 'Too high to climb'],
    drop: ['太高了，小方不敢跳', 'Too high to jump down'], digdrop: ['挖了會掉下去', 'I would fall down'], hard: ['挖不動', "I can't dig that"], tool: ['要更好的工具才挖得動', 'I need a better tool'],
    empty: ['背包裡沒有 {x} 了', "I'm out of {x}"], taken: ['前面已經有方塊了', 'Something is already there'], full: ['背包滿了', 'My bag is full'],
    safe: ['這裡不能動', 'That spot is protected'], steps: ['跑太久了，是不是一直在轉圈圈？', 'Too many steps — stuck in a loop?'],
    far: ['離你太遠了，小方先停下來', 'Too far from you'], stop: ['你按了停止', 'Stopped']
  };
  var ERR_ZH = {}; Object.keys(ERR).forEach(function (k) { ERR_ZH[k] = ERR[k][0].replace('{x} ', '方塊'); });
  function errMsg(code, lang, x) { var e = ERR[code]; return e ? e[lang === 'en' ? 1 : 0].replace('{x}', x || (lang === 'en' ? 'blocks' : '方塊')) : String(code || ''); }

  // ---- 字元表（§4-4）與方塊種類 ----
  var PALETTE = { '.': null, g: 'grass', d: 'dirt', '#': 'stone', c: 'cobblestone', p: 'planks', w: 'water', s: 'sand', l: 'log', a: 'coal_ore', i: 'iron_ore', o: 'gold_ore', D: 'diamond_ore', G: 'glass', b: 'stone_bricks', x: 'cracked_stone_bricks', W: 'wool', R: 'wool_red', Y: 'wool_yellow', B: 'wool_blue', N: 'wool_green', K: 'checker_black', k: 'checker_white', f: 'flower_rose', t: 'torch', X: 'bedrock' };
  var NAMES = { grass: '草地', dirt: '泥土', stone: '石頭', cobblestone: '碎石', planks: '木板', water: '水', sand: '沙子', log: '木頭', coal_ore: '煤礦', iron_ore: '鐵礦', gold_ore: '金礦', diamond_ore: '鑽石礦', glass: '玻璃', stone_bricks: '石磚', cracked_stone_bricks: '裂開的石磚', wool: '白羊毛', wool_red: '紅羊毛', wool_yellow: '黃羊毛', wool_blue: '藍羊毛', wool_green: '綠羊毛', checker_black: '黑地磚', checker_white: '白地磚', flower_rose: '玫瑰', torch: '火把', bedrock: '基岩', coal: '煤炭' };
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

  // ---- AST ----
  var ACT = { fwd: 1, turn: 1, dig: 1, place: 1, pave: 1, floor: 1 };
  var COND = { front: 1, below: 1, blocked: 1, cango: 1, goal: 1, has: 1, not: 1, and: 1, or: 1 };
  var BID = { fwd: 'bot_forward', dig: 'bot_dig', place: 'bot_place', pave: 'bot_pave', floor: 'bot_floor', rep: 'controls_repeat', 'if': 'controls_if', until: 'controls_whileUntil', 'while': 'controls_whileUntil', 'break': 'controls_flow_statements', front: 'bot_front_is', blocked: 'bot_blocked', below: 'bot_below_is', cango: 'bot_can_go', not: 'logic_negate', and: 'logic_operation', or: 'logic_operation', goal: 'bot_at_goal', has: 'bot_bag_has' };
  var ID_RE = /^[a-z][a-z0-9_]{0,30}$/;
  function keepBid(src, dst) { if (src && typeof src.bid === 'string' && src.bid.length < 60) dst.bid = src.bid; return dst; }
  // 外來的程式（程式庫、網址、草稿）一律當不可信：只留認得的節點，深度有限
  function cleanCond(c, d) {
    if (!Array.isArray(c) || d > 12 || !COND[c[0]]) return null;
    var o;
    if (c[0] === 'not') { var a = cleanCond(c[1], d + 1); o = a && ['not', a]; }
    else if (c[0] === 'and' || c[0] === 'or') { var x = cleanCond(c[1], d + 1), y = cleanCond(c[2], d + 1); o = x && y && [c[0], x, y]; }
    else if (c[0] === 'front' || c[0] === 'below' || c[0] === 'has') o = typeof c[1] === 'string' && ID_RE.test(c[1]) ? [c[0], c[1]] : null;
    else if (c[0] === 'cango') o = c[1] === 'L' || c[1] === 'R' ? ['cango', c[1]] : null;
    else o = [c[0]];
    return o ? keepBid(c, o) : null;
  }
  function clean(list, d) {
    d = d || 0; if (!Array.isArray(list) || d > 12) return [];
    var out = [];
    list.forEach(function (s) {
      if (!Array.isArray(s)) return;
      var op = s[0], o = null, c;
      if (op === 'fwd' || op === 'break') o = [op];
      else if (op === 'turn') o = s[1] === 'L' || s[1] === 'R' ? ['turn', s[1]] : null;
      else if (op === 'dig') o = ['dig', s[1] === 'U' || s[1] === 'D' ? s[1] : 'F'];
      else if (op === 'place') o = typeof s[1] === 'string' && ID_RE.test(s[1]) ? ['place', s[1], s[2] === 'FU' ? 'FU' : 'F'] : null;
      else if (op === 'pave' || op === 'floor') o = typeof s[1] === 'string' && ID_RE.test(s[1]) ? [op, s[1]] : null;
      else if (op === 'rep') o = ['rep', Math.max(0, Math.min(99, Math.floor(+s[1] || 0))), clean(s[2], d + 1)];
      else if (op === 'if') { c = cleanCond(s[1], d + 1); o = c && ['if', c, clean(s[2], d + 1), Array.isArray(s[3]) ? clean(s[3], d + 1) : null]; }
      else if (op === 'until' || op === 'while') { c = cleanCond(s[1], d + 1); o = c && [op, c, clean(s[2], d + 1)]; }
      if (o) out.push(keepBid(s, o));
    });
    return out;
  }
  function walk(ast, f) {
    var c = function (n) { if (!n) return; f(n); if (n[0] === 'not') c(n[1]); if (n[0] === 'and' || n[0] === 'or') { c(n[1]); c(n[2]); } };
    var s = function (list) { (list || []).forEach(function (n) { f(n); if (n[0] === 'rep') s(n[2]); else if (n[0] === 'until' || n[0] === 'while') { c(n[1]); s(n[2]); } else if (n[0] === 'if') { c(n[1]); s(n[2]); s(n[3]); } }); };
    s(ast);
  }
  // 積木數（§4-1）：開始底下所有積木（含條件），不含「開始」
  function countBlocks(ast) { var n = 0; walk(ast, function () { n++; }); return n; }
  // 用到哪些積木（Blockly 積木 id）
  function used(ast) { var u = {}; walk(ast, function (n) { u[n[0] === 'turn' ? (n[1] === 'L' ? 'bot_turn_left' : 'bot_turn_right') : BID[n[0]]] = 1; }); return Object.keys(u); }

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
  // 做一個動作（會改 r 和 W）；停下來丟 Stop。回 {changed:[[x,y,z,id]…], got}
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
    }
    return out;
  }

  // ---- 直譯器（§3-5）：step() 每次做一個動作；思考上限抓「迴圈裡沒有動作」----
  function vm(ast, robot, W, opt) {
    opt = opt || {};
    var r = { x: robot.x, y: robot.y, z: robot.z, d: robot.d & 3 }, maxA = opt.maxActions || 300, maxT = opt.maxThink || MAX_THINK;
    var S = { actions: 0, think: 0, done: false, err: null }, prog = opt.trusted ? ast : clean(ast);
    var stack = [{ list: prog, i: 0 }];
    function think() { if (++S.think > maxT) throw new Stop('steps'); }
    function cond(c) { think(); return sense(c, r, W); }
    // 找下一個動作節點（控制流程在這裡走完）
    function nextAction() {
      while (stack.length) {
        var f = stack[stack.length - 1];
        if (f.loop) {
          var L = f.loop, again;
          if (L[0] === 'rep') { think(); again = f.left-- > 0; }
          else again = L[0] === 'until' ? !cond(L[1]) : cond(L[1]);
          if (again) { stack.push({ list: L[2], i: 0, body: true }); continue; }
          stack.pop(); continue;
        }
        if (f.i >= f.list.length) { stack.pop(); continue; }
        var s = f.list[f.i++]; think();
        if (ACT[s[0]]) return s;
        if (s[0] === 'rep') stack.push({ loop: s, left: s[1] });
        else if (s[0] === 'until' || s[0] === 'while') stack.push({ loop: s });
        else if (s[0] === 'if') { var b = cond(s[1]) ? s[2] : s[3]; if (b && b.length) stack.push({ list: b, i: 0 }); }
        else if (s[0] === 'break') { while (stack.length && !stack[stack.length - 1].loop) stack.pop(); if (stack.length) stack.pop(); }   // 跳出最近的一個重複
      }
      return null;
    }
    function step() {
      if (S.done) return null;
      var from = { x: r.x, y: r.y, z: r.z, d: r.d }, a;
      try {
        a = nextAction();
        if (!a) { S.done = true; return null; }
        if (++S.actions > maxA) throw new Stop('steps');
        var res = act(r, a, W);
        return { ok: true, op: a[0], node: a, bid: a.bid || null, from: from, to: { x: r.x, y: r.y, z: r.z, d: r.d }, changed: res.changed, got: res.got || null, n: S.actions };
      } catch (e) {
        if (!(e instanceof Stop)) throw e;
        S.done = true; S.err = e.code;
        return { ok: false, op: a ? a[0] : null, node: a || null, bid: a && a.bid || null, from: from, to: { x: r.x, y: r.y, z: r.z, d: r.d }, changed: [], err: e.code, x: e.x || null, msg: errMsg(e.code, opt.lang, e.x && (W.name ? W.name(e.x) : NAMES[e.x] || e.x)), n: S.actions };
      }
    }
    return { step: step, robot: r, state: S, stop: function () { if (!S.done) { S.done = true; S.err = 'stop'; } } };
  }
  // 一次跑完：{trace, robot, actions, think, err, msg}
  function run(ast, robot, W, opt) {
    var m = vm(ast, robot, W, opt), trace = [], ev;
    while ((ev = m.step())) trace.push(ev);
    var last = trace[trace.length - 1], bad = last && !last.ok ? last : null;
    return { trace: trace, robot: m.robot, actions: m.state.actions, think: m.state.think, err: m.state.err, msg: bad ? bad.msg : m.state.err ? errMsg(m.state.err, opt && opt.lang) : '' };
  }

  // ---- 關卡地圖（§4-3）----
  // 一張地圖（主地圖或變化 v）→ 世界 W＋小方起點。地圖外全是空氣；小方背包 {id: 數量}
  function levelWorld(lv, v) {
    var size = lv.size || [5, 4, 5], w = size[0], H = size[1], D = size[2], L = (v && v.layers) || lv.layers || [], bot = (v && v.bot) || lv.bot || {};
    var marks = Object.assign({}, lv.marks || {}, v && v.marks || {}), pal = Object.assign({}, PALETTE, lv.palette || {}), cells = {}, k = function (x, y, z) { return x + ',' + y + ',' + z; };
    L.forEach(function (rows, y) { (rows || []).forEach(function (row, z) { String(row).split('').forEach(function (ch, x) { var id = pal[ch]; if (id) cells[k(x, y, z)] = id; }); }); });
    var bag = {}; Object.keys(bot.bag || {}).forEach(function (id) { var n = Math.floor(+bot.bag[id] || 0); if (n > 0) bag[id] = n; });
    var crystals = (marks.crystals || []).map(function (c) { return { at: c, got: false }; });
    var W = {
      size: size, cells: cells, bag: bag, marks: marks, crystals: crystals, flag: marks.flag || null, start: Object.assign({}, cells),
      get: function (x, y, z) { return cells[k(x, y, z)] || null; },
      set: function (x, y, z, id) { if (id) cells[k(x, y, z)] = id; else delete cells[k(x, y, z)]; },
      solid: labSolid, liquid: labLiquid,
      inBounds: function (x, y, z) { return x >= 0 && z >= 0 && x < w && z < D && y < H; },
      canDig: function (x, y, z, id) { return id === 'bedrock' ? 'hard' : true; },
      has: function (id) { return bag[id] || 0; }, take: function (id) { if (!(bag[id] > 0)) return false; if (!--bag[id]) delete bag[id]; return true; },
      give: function (id) { bag[id] = (bag[id] || 0) + 1; return true; },
      moved: function (r) { crystals.forEach(function (c) { if (c.at[0] === r.x && c.at[1] === r.y && c.at[2] === r.z) c.got = true; }); },
      name: function (id) { return NAMES[id] || id; },
      count: function (id) { var n = 0; Object.keys(cells).forEach(function (q) { if (cells[q] === id) n++; }); return n; }
    };
    var at = bot.at || [0, 1, 0], r0 = { x: at[0] | 0, y: at[1] | 0, z: at[2] | 0, d: typeof bot.dir === 'string' ? Math.max(0, ORD.indexOf(bot.dir)) : bot.dir & 3 };
    W.moved(r0);
    return { W: W, robot: r0 };
  }
  // 判定（§4-5）：全部成立才過關。回 {win, miss:[…]}
  function judge(lv, W, r, ast) {
    var miss = [], u = null, usedSet = function () { if (!u) { u = {}; used(ast).forEach(function (b) { u[b] = 1; }); } return u; };
    (lv.check || []).forEach(function (c) {
      var t = c.t;
      if (t === 'reach') { var f = W.flag; if (!f || r.x !== f[0] || r.y !== f[1] || r.z !== f[2]) miss.push('reach'); }
      else if (t === 'crystals') { if (W.crystals.some(function (q) { return !q.got; })) miss.push('crystals'); }
      else if (t === 'dug') { var before = 0; Object.keys(W.start).forEach(function (q) { if (W.start[q] === c.block) before++; }); if (before - W.count(c.block) < (c.n | 0)) miss.push('dug'); }
      else if (t === 'build') { (W.marks.ghost || []).forEach(function (g) { if (W.get(g[0], g[1], g[2]) !== g[3]) miss.push('build'); }); }
      else if (t === 'floor') { (c.cells || []).forEach(function (q) { if (W.get(q[0], 0, q[1]) !== q[2]) miss.push('floor'); }); }
      else if (t === 'keep') {   // 這些格子要維持原樣（cells），或某種方塊一個都不能動（block）
        (c.cells || []).forEach(function (q) { if (W.get(q[0], q[1], q[2]) !== (W.start[q[0] + ',' + q[1] + ',' + q[2]] || null)) miss.push('keep'); });
        if (c.block) Object.keys(W.start).forEach(function (q) { if (W.start[q] === c.block && W.cells[q] !== c.block) miss.push('keep'); });
      }
      else if (t === 'noUse') { if ((c.blocks || []).some(function (b) { return usedSet()[b]; })) miss.push('noUse'); }
      else if (t === 'must') { if (!(c.blocks || []).every(function (b) { return usedSet()[b]; })) miss.push('must'); }
      else miss.push('unknown:' + t);
    });
    return { win: !miss.length, miss: miss.filter(function (m, i) { return miss.indexOf(m) === i; }) };
  }
  var MISS_ZH = { reach: '小方還沒走到旗子', crystals: '還有水晶沒撿到', dug: '要挖的方塊還沒挖完', build: '半透明的地方還沒蓋好', floor: '地板的顏色還不對', keep: '有不能動的方塊被動到了', noUse: '這一關不能用某些積木', must: '這一關一定要用到指定的積木', blocks: '還沒有放任何積木喔' };
  var MISS_EN = { reach: "I'm not at the flag yet", crystals: 'Some crystals are left', dug: 'Not everything is dug yet', build: 'The see-through spots are not built yet', floor: 'The floor colors are not right yet', keep: 'Something that must stay was changed', noUse: "Some blocks can't be used here", must: 'You must use the required block', blocks: 'Add some blocks first' };
  function starsOf(lv, ast, actions) {
    var st = lv.stars || {}, v = st.by === 'actions' ? actions : countBlocks(ast), s3 = st.s3 == null ? v : st.s3, s2 = st.s2 == null ? s3 + 2 : st.s2;
    return v <= s3 ? 3 : v <= s2 ? 2 : 1;
  }
  // 主地圖＋每個變化都跑；全部過關才算。回 {win, stars, blocks, actions, maps:[{trace, err, msg, miss, robot, W}]}
  function playLevel(lv, ast, opt) {
    opt = opt || {}; ast = opt.trusted ? ast : clean(ast);
    var blocks = countBlocks(ast), maps = [null].concat(lv.variants || []).map(function (v, i) {
      var m = levelWorld(lv, v), res = run(ast, m.robot, m.W, { maxActions: lv.maxActions || 300, lang: opt.lang, trusted: true });
      var j = res.err ? { win: false, miss: [] } : judge(lv, m.W, res.robot, ast);
      var why = res.err ? res.msg : j.miss.length ? (opt.lang === 'en' ? MISS_EN : MISS_ZH)[j.miss[0]] || j.miss[0] : '';
      return { i: i, start: m.robot, trace: res.trace, robot: res.robot, W: m.W, err: res.err, msg: why, miss: j.miss, win: !res.err && j.win, actions: res.actions };
    });
    var win = blocks > 0 && maps.every(function (m) { return m.win; }), actions = Math.max.apply(null, maps.map(function (m) { return m.actions; }));
    var bad = maps.filter(function (m) { return !m.win; })[0];
    return { win: win, stars: win ? starsOf(lv, ast, actions) : 0, blocks: blocks, actions: actions, maps: maps, used: used(ast), reason: !blocks ? (opt.lang === 'en' ? MISS_EN : MISS_ZH).blocks : bad ? bad.msg : '', failMap: bad ? bad.i : -1 };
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

  // §8-2 解鎖表：某一關 ⭐≥1 ＝ 那一關的解鎖生效。回 {blocks:[積木 id], caps:{steps, bag, speed, lib, name, pick, mine, libGame}}
  var UNLOCK = {
    1: { blocks: ['bot_forward'] }, 2: { blocks: ['bot_turn_right'] }, 3: { blocks: ['bot_turn_left'] }, 4: { caps: { pick: true } }, 5: { blocks: ['bot_dig'] }, 6: { caps: { mine: true } },
    7: { blocks: ['bot_place'] }, 8: { blocks: ['bot_pave'] }, 9: { caps: { libGame: true } }, 10: { caps: { bag: 18, steps: 300, name: true } },
    11: { blocks: ['controls_repeat'] }, 17: { caps: { digUD: true } }, 20: { caps: { speed: 2, steps: 600 } }, 21: { blocks: ['bot_floor'] }, 26: { caps: { placeUp: true } }, 30: { caps: { bag: 27, steps: 1000 } },
    31: { blocks: ['controls_if', 'bot_front_is'] }, 32: { blocks: ['bot_blocked'] }, 34: { blocks: ['bot_below_is'] }, 36: { blocks: ['bot_can_go'] }, 38: { blocks: ['logic_negate'] }, 39: { blocks: ['logic_operation'] },
    40: { caps: { speed: 4 } }, 41: { blocks: ['controls_whileUntil', 'bot_at_goal'] }, 46: { blocks: ['bot_bag_has'] }, 48: { blocks: ['controls_flow_statements'] }, 50: { caps: { steps: 2000 } }, 60: { caps: { lib: 30 } }, 100: { caps: { steps: 5000 } }
  };
  function unlocks(o) {
    var s = normLab(o).s, blocks = [], caps = { steps: 100, bag: 9, speed: 1, lib: LIB_MAX, name: false, pick: false, mine: false, libGame: false, digUD: false, placeUp: false };
    Object.keys(UNLOCK).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      if (!(s[n] >= 1)) return; var u = UNLOCK[n];
      (u.blocks || []).forEach(function (b) { if (blocks.indexOf(b) < 0) blocks.push(b); });
      Object.keys(u.caps || {}).forEach(function (c) { caps[c] = u.caps[c]; });
    });
    return { blocks: blocks, caps: caps };
  }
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
    DIRS: DIRS, ORD: ORD, ERR: ERR, ERR_ZH: ERR_ZH, errMsg: errMsg, PALETTE: PALETTE, NAMES: NAMES, BID: BID, MAX_THINK: MAX_THINK, MISS_ZH: MISS_ZH, MISS_EN: MISS_EN,
    KEY: KEY, WS_KEY: WS_KEY, LIB_KEY: LIB_KEY, LANG_KEY: LANG_KEY, LIB_MAX: LIB_MAX, LIB_BYTES: LIB_BYTES, NAME_MAX: NAME_MAX, UNLOCK: UNLOCK, ROBOT_UNLOCK: ROBOT_UNLOCK,
    clean: clean, walk: walk, countBlocks: countBlocks, used: used, isKind: isKind, front: front, tryMove: tryMove, sense: sense, act: act, Stop: Stop, vm: vm, run: run,
    levelWorld: levelWorld, judge: judge, starsOf: starsOf, playLevel: playLevel,
    normLab: normLab, record: record, stars: stars, isOpen: isOpen, unlocks: unlocks, robotUnlocked: robotUnlocked, libNorm: libNorm, libSave: libSave, wsPut: wsPut, bytes: bytes
  };
});
