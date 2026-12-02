// test/ailab.test.js — 🤖 AI・機器人實驗室：核心規則（AI_LAB_SPEC §3）、直譯器、判定、關卡資料（每關正解）、進度、程式庫、同步（pg Bs1～3）。
// 用法：node test/ailab.test.js（smoke 也會跑）。關卡檔 ailab/levels/chNN.json 有幾章就驗幾章。
'use strict';
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.resolve(__dirname, '..'), A = require(path.join(root, 'ailab', 'ailab-core.js')), SM = require(path.join(root, 'syncmerge.js'));
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

// ---- 小地圖工具：用規格的 layers 蓋一張圖 ----
const mk = (layers, bot, extra) => Object.assign({ n: 99, size: [layers[0][0].length, 5, layers[0].length], layers, bot: Object.assign({ at: [0, 1, 0], dir: 'E', bag: {} }, bot), marks: { flag: null, crystals: [], ghost: [] }, check: [], stars: { by: 'blocks', s3: 1, s2: 3 }, maxActions: 50 }, extra || {});
const go = (lv, ast) => { const m = A.levelWorld(lv); return Object.assign(A.run(ast, m.robot, m.W), { W: m.W }); };

// ---- §3-2 移動 ----
{ const lv = mk([['ggggg'], ['.c#..'], ['..#..'], ['..#..']], { at: [0, 1, 0] });
  let r = go(lv, [['fwd']]); ok(!r.err && r.robot.x === 1 && r.robot.y === 2, 'walk up 1 block (cobble 1 high)');
  r = go(lv, [['fwd'], ['fwd']]); ok(r.err === 'wall' && r.robot.x === 1, '2 high → wall');
  const lv2 = mk([['gggg', 'gggg'], ['.c..', '....']], { at: [1, 2, 0] });
  r = go(lv2, [['fwd']]); ok(!r.err && r.robot.x === 2 && r.robot.y === 1, 'walk down 1 block');
  const lv3 = mk([['g.gg'], ['....']], { at: [0, 1, 0] }); lv3.layers = [['g.gg'], ['c...']]; lv3.bot.at = [0, 2, 0];
  r = go(lv3, [['fwd']]); ok(r.err === 'drop', 'down 2 → drop: ' + r.err);
  r = go(mk([['gwg']]), [['fwd']]); ok(r.err === 'water' && r.robot.x === 0, 'water under the next cell → water');
  r = go(mk([['gg'], ['.w']]), [['fwd']]); ok(r.err === 'water', 'water in front → water');
  r = go(mk([['gg']]), [['fwd'], ['fwd']]); ok(r.err === 'edge' && r.robot.x === 1, 'map edge → edge');
  r = go(mk([['gg'], ['.f']]), [['fwd']]); ok(!r.err && r.robot.x === 1 && r.robot.y === 1, 'flower is not solid → walk through');
}
// ---- §3-3 動作 ----
{ let r = go(mk([['ggg']]), [['dig', 'F']]); ok(!r.err && r.actions === 1, 'dig air → nothing, counts 1 step');
  r = go(mk([['ggg'], ['.X.']]), [['dig', 'F']]); ok(r.err === 'hard', 'bedrock → hard');
  const lv = mk([['ggg'], ['.#.']]), m = A.levelWorld(lv), rr = A.run([['dig', 'F'], ['fwd']], m.robot, m.W); ok(!rr.err && m.W.has('stone') === 1 && rr.robot.x === 1, 'dig puts the block in the bag');
  r = go(mk([['gw']], { bag: { planks: 1 } }), [['pave', 'planks'], ['fwd']]); ok(!r.err && r.W.get(1, 0, 0) === 'planks' && r.robot.x === 1, 'pave replaces water under the next cell');
  r = go(mk([['gg']], { bag: { planks: 1 } }), [['pave', 'planks']]); ok(r.err === 'taken', 'pave onto solid ground → taken');
  r = go(mk([['gg'], ['.w']], { bag: { planks: 1 } }), [['place', 'planks', 'F']]); ok(!r.err && r.W.get(1, 1, 0) === 'planks', 'place into water replaces water');
  r = go(mk([['gg'], ['.#']], { bag: { planks: 1 } }), [['place', 'planks', 'F']]); ok(r.err === 'taken', 'place onto a block → taken');
  r = go(mk([['gg']], { bag: { planks: 1 } }), [['place', 'stone', 'F']]); ok(r.err === 'empty' && /石頭/.test(r.msg), 'place without that block → empty「背包裡沒有 石頭 了」: ' + r.msg);
  r = go(mk([['ggg', 'ggg']]), [['dig', 'D']]); ok(r.err === 'digdrop', 'dig down with nothing below → not allowed');
  const deep = mk([['ggg'], ['ggg'], ['...']], { at: [0, 2, 0] }); r = go(deep, [['dig', 'D']]); ok(!r.err && r.robot.y === 1 && r.W.has('grass') === 1, 'dig down → fall one block');
  r = go(mk([['gg'], ['..']], { bag: { wool_red: 1 } }), [['floor', 'wool_red']]); ok(!r.err && r.W.get(0, 0, 0) === 'wool_red' && r.W.has('grass') === 1, 'floor: dig up into the bag, then place');
  r = go(mk([['gg']], { bag: {} }), [['floor', 'wool_red']]); ok(r.err === 'empty', 'floor without the block → empty');
  // 遊戲用：背包滿、保護格
  const lv2 = mk([['ggg'], ['.#.']]), m2 = A.levelWorld(lv2); m2.W.room = () => false; ok(A.run([['dig', 'F']], m2.robot, m2.W).err === 'full' && m2.W.get(1, 1, 0) === 'stone', 'bag full → full, block stays');
  const m3 = A.levelWorld(mk([['ggg'], ['.#.']])); m3.W.canDig = () => 'safe'; ok(A.run([['dig', 'F']], m3.robot, m3.W).err === 'safe', 'protected → safe');
  const m4 = A.levelWorld(mk([['ggg']], { bag: { planks: 1 } })); m4.W.canPlace = () => 'safe'; ok(A.run([['place', 'planks', 'F']], m4.robot, m4.W).err === 'safe' && m4.W.has('planks') === 1, 'canPlace safe → nothing used');
  const m5 = A.levelWorld(mk([['gggg']])); m5.W.inBounds = (x) => x < 2 || 'far'; ok(A.run([['fwd'], ['fwd']], m5.robot, m5.W).err === 'far', 'inBounds string → that stop code');
}
// ---- 感測（AI_LAB_SPEC §3-6）----
{ const S = (lv, c) => { const m = A.levelWorld(lv); return A.sense(c, m.robot, m.W); };
  ok(S(mk([['gw']]), ['blocked']) && S(mk([['g']]), ['blocked']) && S(mk([['gg'], ['.c'], ['.c']]), ['blocked']) && !S(mk([['gg'], ['.c']]), ['blocked']), 'blocked = moving now would stop (water, edge, 2 high; 1 high is fine)');
  const cross = mk([['.g.', 'ggg', '.g.']], { at: [1, 1, 1], dir: 'N' }); ok(S(cross, ['cango', 'L']) && S(cross, ['cango', 'R']), 'cango L/R = turn then move would work');
  const tee = mk([['...', 'ggg', 'www']], { at: [1, 1, 1], dir: 'E' }); ok(!S(tee, ['cango', 'R']) && !S(tee, ['cango', 'L']), 'cango: water / edge → false');
  ok(S(mk([['gw']]), ['front', 'water']) && S(mk([['gg'], ['.w']]), ['front', 'water']), 'front water = water in front OR empty with water right below');
  ok(S(mk([['gg'], ['.i']]), ['front', 'ore']) && S(mk([['gg'], ['.c']]), ['front', 'stone']) && S(mk([['gg'], ['.p']]), ['front', 'wood']) && S(mk([['gg'], ['.R']]), ['front', 'wool']) && S(mk([['gg']]), ['front', 'empty']) && S(mk([['gg'], ['.D']]), ['front', 'diamond_ore']), 'kinds: ore / stone / wood / wool / empty / exact id');
  ok(S(mk([['bb']]), ['below', 'stone']) && !S(mk([['gg']]), ['below', 'stone']) && S(mk([['gg']], { bag: { planks: 1 } }), ['has', 'planks']) && S(mk([['gg']]), ['not', ['has', 'planks']]), 'below / has / not');
}
// ---- 直譯器 ----
{ let r = go(mk([['gggggg']]), [['rep', 3, [['fwd']]]]); ok(!r.err && r.robot.x === 3 && r.actions === 3, 'repeat');
  r = go(mk([['gggggg']]), [['until', ['blocked'], [['fwd']]]]); ok(!r.err && r.robot.x === 5, 'until blocked');
  r = go(mk([['gggggg']]), [['while', ['not', ['blocked']], [['fwd']]]]); ok(!r.err && r.robot.x === 5, 'while not blocked');
  r = go(mk([['gggggg']]), [['until', ['goal'], [['turn', 'L']]]]); ok(r.err === 'steps', 'loop that never ends → steps (action limit)');
  r = go(mk([['gggggg']]), [['until', ['goal'], []]]); ok(r.err === 'steps' && r.actions === 0, 'loop without actions → steps (think limit 20,000)');
  r = go(mk([['gggggg']]), [['rep', 9, [['fwd'], ['if', ['blocked'], [['break']], null]]], ['turn', 'L']]); ok(!r.err && r.robot.x === 5 && r.robot.d === 0, 'break leaves only the loop');
  const lv = mk([['gggggg']]), m = A.levelWorld(lv), vm = A.vm([['fwd'], ['fwd'], ['fwd']], m.robot, m.W), e1 = vm.step(); vm.stop();
  ok(e1.ok && e1.op === 'fwd' && e1.to.x === 1 && vm.step() === null && vm.state.err === 'stop', 'vm.step one action at a time; stop');
  const bad = A.clean([['fwd'], ['jump'], ['rep', 3, [['turn', 'X'], ['dig', 'F']]], 'x', ['place', '../hack', 'F'], ['if', ['eval', 1], [['fwd']], null]]);
  ok(JSON.stringify(bad) === '[["fwd"],["rep",3,[["dig","F"]]]]', 'clean drops unknown nodes: ' + JSON.stringify(bad));
  ok(A.countBlocks([['rep', 9, [['if', ['front', 'ore'], [['dig', 'F']], [['fwd']]]]]]) === 5 && A.used([['turn', 'L'], ['rep', 2, [['fwd']]]]).sort().join() === 'bot_forward,bot_turn_left,controls_repeat', 'countBlocks / used');
}
// ---- 判定 ----
{ const base = mk([['ggg'], ['.#.']], { bag: {} }, { check: [{ t: 'keep', cells: [[1, 1, 0]] }] });
  ok(A.playLevel(base, [['turn', 'L']]).win && !A.playLevel(base, [['dig', 'F']]).win && A.playLevel(base, [['dig', 'F']]).maps[0].miss[0] === 'keep', 'keep cells');
  const kb = Object.assign({}, base, { check: [{ t: 'keep', block: 'stone' }] }); ok(!A.playLevel(kb, [['dig', 'F']]).win && A.playLevel(kb, [['turn', 'R']]).win, 'keep block');
  const var2 = mk([['gggg']], {}, { marks: { flag: [2, 1, 0] }, check: [{ t: 'reach' }], variants: [{ marks: { flag: [3, 1, 0] } }] });
  ok(!A.playLevel(var2, [['fwd'], ['fwd']]).win && A.playLevel(var2, [['fwd'], ['fwd']]).failMap === 1 && A.playLevel(var2, [['until', ['goal'], [['fwd']]]]).win, 'variants: every map must pass');
  ok(!A.playLevel(var2, []).win && A.playLevel(var2, []).stars === 0, 'empty program never passes');
}
// ---- 第 6～10 章引擎（FORMAT.md §5～§8）----
{ const P = (lv, ast, o) => A.playLevel(lv, ast, o);
  // 自訂指令＋參數、會回答的指令、積木數（數字不算）
  const line = mk([['gggggggggg']], {}, { marks: { flag: [7, 1, 0] }, check: [{ t: 'reach' }] });
  const walkN = [['def', '走', ['N'], [['rep', ['var', 'N'], [['fwd']]]]], ['call', '走', [3]], ['call', '走', [4]]];
  ok(P(line, walkN).win && A.countBlocks(walkN) === 6 && A.used(walkN).includes('controls_repeat_ext'), 'def/call with a parameter; numbers are not blocks');
  ok(P(line, [['defr', '幾步', [], [], 7], ['rep', ['callr', '幾步', []], [['fwd']]]]).win, 'defr answer used as a value');
  ok(P(line, [['defr', '遠嗎', ['n'], [['if', ['cmp', '>', ['var', 'n'], 5], [['ret', true]], null]], false], ['until', ['callr', '遠嗎', [['pos', 'x']]], [['fwd']]], ['fwd']]).win, 'ret inside if ends the function early');
  ok(A.run([['def', 'f', [], [['call', 'f', []]]], ['call', 'f', []]], { x: 0, y: 1, z: 0, d: 1 }, A.levelWorld(line).W).err === 'steps', 'endless recursion stops (steps)');
  // 變數、說、say 判定、每張地圖各自的答案
  const cnt = mk([['ggggggg']], {}, { marks: { flag: [4, 1, 0], answer: 4 }, check: [{ t: 'say' }], variants: [{ marks: { flag: [6, 1, 0], answer: 6 } }] });
  const sayN = [['set', '步數', 0], ['until', ['goal'], [['fwd'], ['chg', '步數', 1]]], ['say', ['var', '步數']]];
  const rs = P(cnt, sayN); ok(rs.win && rs.maps[1].says[0] === 6 && rs.actions === 6 && rs.maps[0].trace.some(e => e.op === 'say' && e.text === '4'), 'variables + say (not an action) + answer per map');
  ok(!P(cnt, [['until', ['goal'], [['fwd']]], ['say', 4]]).win, 'fixed answer fails on the other map');
  ok(A.sameAnswer('鐵礦', 'iron_ore') && A.sameAnswer('5', 5) && A.sameAnswer('紅色', { any: ['紅', '紅色'] }) && A.sameAnswer([3, '2'], [3, 2]) && !A.sameAnswer(4, 5), 'answers: names, numbers as text, any, lists');
  const seq = mk([['ggg']], {}, { marks: { answer: [1, 2, 3] }, check: [{ t: 'say', seq: true }] }); ok(P(seq, [['for', 'i', 1, 3, 1, [['say', ['var', 'i']]]]]).win && !P(seq, [['say', 3]]).win, 'say seq + count with for');
  // 運算、比大小、亂數固定種子、除以 0
  const calc = mk([['ggg']], {}, { marks: { answer: 7 }, check: [{ t: 'say' }] });
  ok(P(calc, [['say', ['+', ['*', 2, 3], ['/', 4, 4]]]]).win && P(calc, [['if', ['cmp', '<=', 3, 3], [['say', 7]], [['say', 0]]]]).win, 'math and compare');
  ok(P(calc, [['say', ['/', 1, 0]]]).maps[0].err === 'math', 'divide by 0 → math');
  const r1 = P(calc, [['say', ['rand', 1, 100]], ['say', ['rand', 1, 100]]]).maps[0].says, r2 = P(calc, [['say', ['rand', 1, 100]], ['say', ['rand', 1, 100]]]).maps[0].says;
  ok(r1.join() === r2.join() && r1.every(v => v >= 1 && v <= 100), 'rand: fixed seed, in range');
  // 清單
  const lst = mk([['ggg']], {}, { marks: { answer: [1, 2, 3, 9] }, check: [{ t: 'say' }] });
  ok(P(lst, [['set', 'L', ['list', 3, 1, 2]], ['push', ['var', 'L'], 9], ['set', 'S', ['sort', ['list', ['item', ['var', 'L'], 1], ['item', ['var', 'L'], 2], ['item', ['var', 'L'], 3]], 'asc']], ['push', ['var', 'S'], ['len', ['var', 'S']]], ['set', 'S', ['list', 1, 2, 3, ['*', ['len', ['var', 'L']], 2]]], ['chg', 'x', 1], ['say', ['list', 1, 2, 3, ['+', ['find', ['var', 'L'], 2], 6]]]]).win, 'lists: create, item, push, len, find, sort');
  ok(P(lst, [['say', ['item', ['list', 1], 5]]]).maps[0].err === 'index' && P(lst, [['push', 5, 1]]).maps[0].err === 'list', 'list errors: index / list');
  ok(P(lst, [['set', 'L', ['list', 1, 2, 3, 9]], ['set', 'o', ['list']], ['each', 'v', ['var', 'L'], [['push', ['var', 'o'], ['var', 'v']]]], ['say', ['var', 'o']]]).win, 'for each');
  // 看名字、柱子、交換、sorted
  const cols = mk([['gggg', 'gggg'], ['#.##', '....'], ['#..#', '....'], ['#...', '....']], { at: [0, 1, 1], dir: 'N' }, { maxActions: 300, check: [{ t: 'sorted', cells: [[0, 0], [1, 0], [2, 0], [3, 0]] }] });
  { const m = A.levelWorld(cols); ok(A.columnH(m.W, 0, 1, 0) === 3 && A.columnH(m.W, 1, 1, 0) === 0, 'column height'); }
  const bubble = [['rep', 3, [['rep', 3, [['set', 'a', ['height']], ['turn', 'R'], ['fwd'], ['turn', 'L'], ['set', 'b', ['height']], ['turn', 'L'], ['fwd'], ['turn', 'R'], ['if', ['cmp', '>', ['var', 'a'], ['var', 'b']], [['swap']], null], ['turn', 'R'], ['fwd'], ['turn', 'L']]], ['turn', 'L'], ['fwd'], ['fwd'], ['fwd'], ['turn', 'R']]]];
  const bs = P(cols, bubble); ok(bs.win && bs.looks > 0, 'bubble sort with height + swap → sorted: ' + JSON.stringify(bs.maps.map(m => [m.err, m.miss])));
  ok(!P(cols, [['dig', 'F']]).win, 'sorted: digging columns flat does not count');
  ok(P(mk([['gg'], ['.i']], {}, { marks: { answer: 'iron_ore' }, check: [{ t: 'say' }] }), [['say', ['scan']]]).win, 'scan → block id');
  // 記號、at、visit、bag、secret
  const path5 = mk([['gggggg']], {}, { marks: { flag: [4, 1, 0] }, check: [{ t: 'reach' }, { t: 'marks' }] });
  ok(P(path5, [['rep', 4, [['mark'], ['fwd']]]]).win && !P(path5, [['rep', 3, [['mark'], ['fwd']]], ['fwd']]).win, 'marks: every visited cell but the last');
  ok(P(path5, [['mark'], ['if', ['marked', 'H'], [['rep', 4, [['mark'], ['fwd']]]], null]]).win && A.run([['mark'], ['turn', 'L'], ['turn', 'L']], { x: 1, y: 1, z: 0, d: 1 }, A.levelWorld(path5).W).err === null, 'marked here');
  const atv = mk([['gggggg']], {}, { marks: {}, check: [{ t: 'visit', cells: [[4, 1, 0]] }, { t: 'at', cells: [[0, 1, 0]] }] });
  ok(P(atv, [['rep', 4, [['fwd']]], ['turn', 'L'], ['turn', 'L'], ['rep', 4, [['fwd']]]]).win && !P(atv, [['turn', 'L']]).win, 'visit + at');
  ok(P(mk([['gw']], { bag: { planks: 1 } }, { check: [{ t: 'bag', id: 'planks', n: 0 }] }), [['pave', 'planks']]).win, 'bag n');
  const sec = mk([['ggg']], {}, { marks: { flag: [1, 1, 0] }, check: [{ t: 'secret', words: ['王小明'] }, { t: 'reach' }] });
  ok(!P(sec, [['say', '我叫王小明'], ['fwd']]).win && P(sec, [['say', '我叫小方'], ['fwd']]).win, 'secret words');
  ok(P(mk([['ggg']], {}, { marks: { ghost: [[1, 1, 0, '*']] }, check: [{ t: 'build' }] }), [['place', 'planks', 'F']].concat([]), {}).maps[0].err === 'empty', 'ghost * (needs a block in the bag)');
  // 看例子學分類（最近鄰）：全是紅色的例子 → 紅羊毛被當成礦
  ok(A.classify('wool_red', [['ruby_ore', '礦'], ['stone', '不是礦'], ['dirt', '不是礦']]).cls === '礦' && A.classify('wool_red', [['ruby_ore', '礦'], ['coal_ore', '礦'], ['wool_red', '不是礦'], ['stone', '不是礦']]).cls === '不是礦', 'kNN: red examples misclassify red wool; more examples fix it');
  ok(A.classify('stone', []).cls === '' && A.classify('stone', [['stone', 'A']]).conf === 100 && A.classify('coal_ore', [['coal_ore', 'A'], ['coal_ore', 'B']]).conf === 50, 'kNN: no examples / one class / tie');
  const belt = mk([['gggggg', 'gggggg'], ['......', '.aRi#.']], { at: [0, 1, 0], dir: 'E' }, { check: [{ t: 'classify', n: 4 }], ai: { truth: { coal_ore: '礦', iron_ore: '礦', wool_red: '不是礦', stone: '不是礦' }, examples: [] } });
  const look = [['rep', 4, [['fwd'], ['turn', 'R'], ['say', ['clf']], ['turn', 'L']]]];
  ok(!P(belt, look).win && P(belt, look, { examples: [['coal_ore', '礦'], ['iron_ore', '礦'], ['wool_red', '不是礦'], ['stone', '不是礦']] }).win, 'classify judge counts the robot guesses; examples come from opt');
  // 一圈一圈擴散＋離旗子幾步
  const maze = mk([['ggggg', 'gwwwg', 'ggggg']], { at: [0, 1, 0], dir: 'E' }, { marks: { flag: [0, 1, 2] }, check: [{ t: 'reach' }] });
  const fl = P(maze, [['flood'], ['until', ['goal'], [['while', ['not', ['cmp', '<', ['dist', 'F'], ['dist', 'H']]], [['turn', 'R']]], ['fwd']]]]);
  ok(fl.win && fl.maps[0].trace[0].op === 'flood' && fl.maps[0].trace[0].rings[0][0].join() === '0,1,2,0' && fl.maps[0].trace[0].rings[1].some(c => c.join() === '0,1,1,1') && fl.actions === 3, 'flood rings from the flag, then walk downhill: ' + JSON.stringify(fl.maps[0].trace[0].rings));
  ok(P(maze, [['say', ['dist', 'H']]]).maps[0].says[0] === 999, 'dist before flood = 999');
  // 試錯學習：學了照著走到旗子；獎勵給錯（水晶一直冒、走路不扣）→ 在水晶旁繞圈
  const grid = mk([['ggggg', 'gwwgg', 'ggggg', 'ggwwg', 'ggggg']], { at: [0, 1, 0], dir: 'E' }, { marks: { flag: [4, 1, 4] }, check: [{ t: 'reach' }], maxActions: 15, ai: { reward: { crystal: 1, step: 0 }, bonus: [[1, 1, 0]] } });
  const ql = [['learn', 100], ['until', ['goal'], [['best']]]];
  const bad = P(grid, ql), good = P(grid, ql, { reward: { crystal: 0, step: -1 } });
  ok(!bad.win && good.win && good.maps[0].trace[0].op === 'learn' && good.maps[0].trace[0].frames.length === 10, 'Q-learning: wrong reward loops at the crystal, fixed reward reaches the flag: ' + [bad.maps[0].err, good.maps[0].err]);
  ok(JSON.stringify(P(grid, ql, { reward: { crystal: 0, step: -1 } }).maps[0].trace.map(e => e.to)) === JSON.stringify(good.maps[0].trace.map(e => e.to)), 'Q-learning is reproducible (fixed seed)');
  // 把話說清楚
  const piles = mk([['ggggggg', 'ggggggg', 'ggggggg'], ['.......', '.......', '.i.a.#.']], { at: [3, 1, 0], dir: 'S' }, { check: [{ t: 'dug', block: 'iron_ore', n: 1 }, { t: 'keep', block: 'coal_ore' }], ai: { spots: [{ id: 'L', cells: [[1, 1, 2]] }, { id: 'M', cells: [[3, 1, 2]] }, { id: 'R', cells: [[5, 1, 2]] }], guess: { act: 'dig', where: 'M' } } });
  ok(P(piles, [['tell', 'dig', 'iron_ore', 'L', 1]]).win && !P(piles, [['tell', 'dig', '?', '?', 1]]).win && P(piles, [['tell', 'dig', '?', '?', 1]]).maps[0].miss.includes('keep'), 'tell: clear sentence works, vague one makes the robot guess wrong');
  ok(P(piles, [['tell', 'go', '?', 'R', 1]]).maps[0].robot.x === 5 || P(piles, [['tell', 'go', '?', 'R', 1]]).maps[0].err === 'nopath', 'tell go');
  // 看程式碼
  const js = A.toJS([['def', '走', ['N'], [['rep', ['var', 'N'], [['fwd']]]]], ['call', '走', [3]], ['if', ['front', 'water'], [['pave', 'planks']], [['turn', 'L']]]]).map(l => l.t).join('\n');
  ok(js.includes('function 走(N) {') && js.includes('for (let i = 0; i < N; i++) {') && js.includes("走(3);") && js.includes("if (bot.frontIs('water')) {") && js.includes('} else {'), 'toJS:\n' + js);
  // 解鎖表：每個 FORMAT 積木都知道在第幾關學
  ok(['procedures_defnoreturn', 'variables_set', 'math_change', 'lists_sort', 'bot_mark', 'bot_swap', 'ai_tell', 'ai_classify', 'ai_flood', 'ai_practice'].map(A.unlockAt).join() === '51,61,61,79,83,87,92,93,95,97', 'unlock levels: ' + ['procedures_defnoreturn', 'variables_set', 'math_change', 'lists_sort', 'bot_mark', 'bot_swap', 'ai_tell', 'ai_classify', 'ai_flood', 'ai_practice'].map(A.unlockAt));
}
// ---- 關卡資料（每一章）----
const DIR = path.join(root, 'ailab', 'levels'), chs = fs.readdirSync(DIR).filter(f => /^ch\d\d\.json$/.test(f)).sort();
ok(chs[0] === 'ch01.json', 'ch01.json exists');
const KNOWN = [...new Set(['bot_start', 'bot_turn_left', 'bot_turn_right', 'controls_repeat_ext', 'bot_floor_ext', 'math_number', 'text'].concat(Object.values(A.BID)))];
const blocksJson = require(path.join(root, 'game', 'hero-world', 'data', 'blocks.json')), ids = new Set(blocksJson.blocks.map(b => b.id));
const seenBlocks = new Set(), all = [];
chs.forEach(f => {
  const C = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  ok(C.v === 1 && C.ch === +f.slice(2, 4) && C.title && C.title.zh && Array.isArray(C.levels) && C.levels.length === 10, f + ': v/ch/title/10 levels');
  C.levels.forEach((lv, i) => {
    const tag = f + ' L' + lv.n; all.push(lv);
    ok(lv.n === (C.ch - 1) * 10 + i + 1, tag + ': level number in order');
    ['name', 'learn', 'say', 'goal'].forEach(k => ok(lv[k] && lv[k].zh && lv[k].en, tag + ': ' + k + ' zh/en'));
    const [w, h, d] = lv.size; ok(w <= 24 && d <= 24 && h <= 12 && lv.layers.length <= h && lv.layers.every(L => L.length === d && L.every(s => s.length === w && [...s].every(ch => ch in Object.assign({}, A.PALETTE, lv.palette || {})))), tag + ': size matches layers, every char in LAB_PALETTE');
    Object.values(Object.assign({}, A.PALETTE, lv.palette || {})).forEach(id => { if (id) ok(ids.has(id), tag + ': palette block exists in blocks.json: ' + id); });
    [null].concat(lv.variants || []).forEach((v, vi) => {
      const m = A.levelWorld(lv, v), r = m.robot, inMap = p => p[0] >= 0 && p[2] >= 0 && p[0] < w && p[2] < d && p[1] >= 0 && p[1] < h;
      ok(m.W.solid(m.W.get(r.x, r.y - 1, r.z)) && !m.W.solid(m.W.get(r.x, r.y, r.z)), tag + ' map ' + vi + ': bot stands on solid ground');
      const mk2 = m.W.marks; ok((!mk2.flag || inMap(mk2.flag)) && (mk2.crystals || []).every(inMap) && (mk2.ghost || []).every(g => inMap(g) && (g[3] === '*' || ids.has(g[3]))), tag + ' map ' + vi + ': flag / crystals / ghost inside the map');
    });
    ok(lv.toolbox.every(b => KNOWN.includes(b)) && lv.toolbox[0] === 'bot_start', tag + ': toolbox ids known');
    lv.toolbox.forEach(b => { const at = A.unlockAt(b); if (at) ok(at <= lv.n, tag + ': ' + b + ' unlock level ' + at + ' ≤ this level'); });
    // 積木第一次出現才介紹；例外：第 17 關挖多了上面／下面、第 26 關放多了前面上方、第 33 關如果多了否則、第 44 關重複多了「當」（同一塊積木多新選項）
    const SAME = { 17: 'bot_dig', 26: 'bot_place', 33: 'controls_if', 44: 'controls_whileUntil' };
    (lv.intro || []).forEach(b => ok((!seenBlocks.has(b) || SAME[lv.n] === b) && lv.toolbox.includes(b), tag + ': intro block is new here: ' + b));
    lv.toolbox.forEach(b => seenBlocks.add(b));
    const res = A.playLevel(lv, lv.solution, A.solveOpt(lv));
    if (lv.ai && lv.ai.solve) ok(!A.playLevel(lv, lv.solution).win, tag + ': with the starting AI settings the solution must fail (ai.solve is what the child has to find)');
    ok(res.win && res.stars === 3, tag + ': solution passes on every map with 3 stars ' + JSON.stringify(res.maps.map(m => [m.err, m.miss])));
    ok(lv.stars.by === 'actions' || lv.stars.by === 'looks' || A.countBlocks(lv.solution) === lv.stars.s3, tag + ': solution blocks = s3');
    ok(A.used(lv.solution).every(b => A.allowedIn(lv.toolbox, b)), tag + ': solution uses only toolbox blocks: ' + A.used(lv.solution).filter(b => !A.allowedIn(lv.toolbox, b)));
    ok(!A.playLevel(lv, []).win, tag + ': empty program fails');
    // 常見錯誤（FORMAT.md「mistakes」）：一定不過；有寫 err／miss 的要真的是那個原因
    (lv.mistakes || []).forEach((m, i) => {
      const prog = m.prog || m.ast, r = A.playLevel(lv, prog, m.solve && A.solveOpt ? A.solveOpt(lv) : {});
      ok(Array.isArray(prog) && !r.win && (!m.err || r.maps.some(x => x.err === m.err)) && (!m.miss || r.maps.some(x => x.miss.includes(m.miss))), tag + ': mistake ' + i + ' fails as written ' + JSON.stringify(r.maps.map(x => [x.err, x.miss])));
    });
    ok(Array.isArray(lv.hints) && lv.hints.length === 3 && lv.hints.every(x => x.zh && x.en), tag + ': 3 hints');
    ok(lv.cam === undefined || /^(top|cut|lid|front)(\+(top|cut|lid|front))*$/.test(lv.cam), tag + ': cam is top/cut/lid/front (joined with +) or not set');
    if ([40, 43, 50, 81, 82, 83, 84, 89, 90, 95, 96].includes(lv.n)) ok(/(^|\+)top($|\+)/.test(lv.cam), tag + ': maze level uses the top-down camera (cam "top")');
    // 礦／旗子埋在地底或牆裡的關：剖面（cut）或掀蓋（lid）；換柱子的關從小方背後看（front）
    const CAM = { 17: 'cut', 20: 'cut', 39: 'cut', 42: 'cut', 58: 'lid', 62: 'cut', 65: 'cut', 70: 'lid', 90: 'lid', 87: 'front', 88: 'front' };
    if (CAM[lv.n]) ok(String(lv.cam).split('+').includes(CAM[lv.n]), tag + ': buried/side level camera (' + lv.cam + ')');
    if (C.ch === 1) ok(lv.stars.s2 === lv.stars.s3 + 2 && lv.maxActions === res.actions * 3 + 10 && lv.stars.by === 'blocks', tag + ': s2 = s3 + 2, maxActions = actions × 3 + 10');
  });
});
// ---- 第 1 章常見錯（§6-1）----
{ const L = n => all.find(x => x.n === n), P = (n, a) => A.playLevel(L(n), a);
  ok(P(1, [['fwd'], ['fwd'], ['fwd'], ['fwd']]).maps[0].err === 'water' && /游泳/.test(P(1, [['fwd'], ['fwd'], ['fwd'], ['fwd']]).reason), 'L1: 4 forwards → water「小方不會游泳」');
  ok(P(1, [['fwd'], ['fwd'], ['fwd'], ['fwd'], ['fwd']]).stars === 0 && P(1, [['fwd'], ['fwd'], ['turn', 'R'], ['turn', 'L'], ['fwd']]).stars === 2 && P(1, [['turn', 'R'], ['turn', 'L'], ['turn', 'R'], ['turn', 'L'], ['fwd'], ['fwd'], ['fwd']]).stars === 1, 'L1 stars: 3 → ★★★, 5 → ★★, 7 → ★');
  ok(P(5, [['fwd'], ['fwd']]).maps[0].err === 'wall', 'L5: no dig → wall');
  ok(P(7, L(7).solution.concat([['place', 'planks', 'F']])).maps[0].err === 'taken', 'L7: one more place → taken');
  ok(P(7, [['turn', 'L'], ['place', 'planks', 'F'], ['place', 'planks', 'F']]).maps[0].err === 'taken' && P(7, [['place', 'planks', 'F'], ['turn', 'L'], ['place', 'planks', 'F'], ['turn', 'L'], ['place', 'planks', 'F'], ['turn', 'L'], ['place', 'planks', 'F']]).maps[0].err === 'empty', 'L7: bag runs out → empty');
  ok(P(8, [['fwd'], ['place', 'planks', 'F'], ['fwd'], ['fwd']]).maps[0].err === 'drop', 'L8: place instead of pave → drop');
  const b = P(9, [['fwd'], ['dig', 'F'], ['fwd'], ['dig', 'F'], ['fwd'], ['fwd']]); ok(b.win && b.stars === 2, 'L9: dig-through solution B passes with 2 stars');
  ok(P(9, [['fwd'], ['fwd']]).maps[0].err === 'wall', 'L9: only forward → wall');
  const coal = [['place', 'wool_red', 'F'], ['turn', 'L'], ['fwd'], ['fwd'], ['fwd'], ['turn', 'R'], ['fwd'], ['fwd'], ['fwd'], ['pave', 'planks'], ['fwd'], ['fwd'], ['fwd']], cr = P(10, coal);
  ok(!cr.win && cr.maps[0].miss.includes('dug') && !cr.maps[0].err, 'L10: walking over the coal → not cleared (dug)');
}
// ---- 進度、解鎖、程式庫、草稿 ----
{ let r = A.record({}, 3, 2, 8, 8, 1000); ok(r.first && r.after === 2 && r.data.t[3] === 1000, 'record: first clear');
  r = A.record(r.data, 3, 1, 5, 5, 2000); ok(!r.first && r.after === 2 && r.data.best[3][0] === 5 && r.data.t[3] === 1000, 'record: stars never go down, best keeps the smallest, t stays first');
  r = A.record(r.data, 3, 3, 7, 7, 3000); ok(r.better && r.after === 3 && !r.first, 'record: better');
  ok(A.isOpen({}, 1) && !A.isOpen({}, 2) && A.isOpen({ s: { 1: 1 } }, 2), 'levels open in order');
  ok(JSON.stringify(A.normLab({ s: { 1: 9, 0: 3, 101: 1, x: 2, 5: -1 }, best: { 1: [3, 3], 7: [1, 1] }, t: { 1: 5 } })) === '{"v":1,"s":{"1":3},"best":{"1":[3,3]},"t":{"1":5}}', 'normLab cleans junk');
  const s10 = {}; for (let i = 1; i <= 10; i++) s10[i] = 1;
  ok(!A.robotUnlocked({ s: Object.assign({}, s10, { 10: 0 }) }) && A.robotUnlocked({ s: s10 }), 'robot unlocks after all of chapter 1');
  const u = A.unlocks({ s: s10 }); ok(u.blocks.join() === 'bot_forward,bot_turn_right,bot_turn_left,bot_dig,bot_place,bot_pave' && u.caps.steps === 300 && u.caps.bag === 18 && u.caps.name && u.caps.pick && u.caps.libGame, 'unlocks after chapter 1: ' + JSON.stringify(u));
  ok(A.unlocks({ s: { 1: 1 } }).caps.steps === 100 && A.unlocks({ s: { 1: 1 } }).caps.bag === 9 && A.unlocks({}).blocks.length === 0, 'unlocks: defaults');
  let lib = { v: 1, progs: [] }; for (let i = 0; i < 20; i++) lib = A.libSave(lib, { name: 'p' + i, ws: { a: i }, blocks: 1, used: [], from: 'lab:1' }, 20, 1e12 + i).lib;
  ok(lib.progs.length === 20 && A.libSave(lib, { name: 'more', ws: {} }).err === 'full' && !A.libSave(lib, { name: 'p3', ws: { b: 1 } }).err, 'library: 20 max, same name replaces');
  ok(A.libSave({}, { name: 'big', ws: { x: 'x'.repeat(17000) } }).err === 'big' && A.libSave({}, { name: '一二三四五六七八九十一二三四', ws: {} }).lib.progs[0].name.length === 12, 'library: 16 KB, name ≤ 12');
  ok(A.libNorm({ v: 1, progs: [null, { id: 1 }, { id: 'a', name: 'n', ws: { x: 1 }, from: 'javascript:', used: [1, 'bot_forward'] }, 'junk'] }).progs.length === 1 && A.libNorm({ progs: [{ id: 'a', name: 'n', ws: {}, from: 'x' }] }).progs[0].from === 'lab', 'library: bad entries dropped, from sanitised');
  let ws = {}; for (let i = 1; i <= 35; i++) ws = A.wsPut(ws, i, { i }); ok(Object.keys(ws).length === 30 && ws[35] && !ws[1], 'drafts keep the latest 30 levels');
}
// ---- 驗收修正（2026-12-02）：積木盒精簡、類別中英、沒過的格子／積木 ----
{ const all = []; for (let c = 1; c <= 10; c++) JSON.parse(fs.readFileSync(path.join(root, 'ailab', 'levels', 'ch' + String(c).padStart(2, '0') + '.json'), 'utf8')).levels.forEach(l => all.push(l));
  all.forEach(lv => { const tb = A.toolboxFor(lv); ok(tb[0] === 'bot_start' && tb.length <= 24 && A.used(lv.solution).every(b => A.allowedIn(tb, b)) && tb.every(b => lv.toolbox.includes(b)) && (lv.intro || []).every(b => tb.includes(b)), 'L' + lv.n + ': shown toolbox ' + tb.length + '/' + lv.toolbox.length + ' has the solution + new blocks'); });
  ok(Math.max(...all.map(l => A.toolboxFor(l).length)) <= 24, 'no toolbox longer than 24');
  const l93 = all.find(l => l.n === 93), so = A.solveOpt(l93), en = JSON.parse(JSON.stringify(l93.solution).split('["cls","礦"]').join('"ORE "'));
  ok(l93.ai.classesEn.length === l93.ai.classes.length && A.playLevel(l93, en, so).win && A.playLevel(l93, l93.solution, so).blocks === l93.stars.s3, 'L93: class dropdown not counted; typing the English class name also works');
  ok(A.countBlocks([['say', ['cls', '礦']]]) === 1 && JSON.stringify(A.clean([['say', ['cls', '礦']]])) === '[["say",["cls","礦"]]]', 'cls node: kept by clean, not a block');
  const l51 = all.find(l => l.n === 51), m51 = A.playLevel(l51, l51.mistakes[0].prog || l51.mistakes[0].ast).maps.find(m => !m.win);
  ok(m51 && m51.need.length && m51.need.every(b => /^procedures_/.test(b)), 'L51 missing custom command → need names the block: ' + JSON.stringify(m51 && m51.need));
  const lb = all.find(l => (l.check || []).some(c => c.t === 'build') && l.marks && (l.marks.ghost || []).length), mb = A.playLevel(lb, [['turn', 'L']]).maps[0];
  ok(mb.cells.length > 0 && mb.cells.every(c => c.length === 3), 'L' + lb.n + ' build not done → the unbuilt cells come back to mark in 3D');
  ok(A.NAMES.bricks === '紅磚' && A.NAMES.wool_orange && A.NAMES.wool_purple, 'block names: bricks / orange / purple wool');
}
// ---- 同步（pg Bs1～3）----
{ const a = SM.pgFromLocal({ lab: { s: { 1: 3, 2: 1, 10: 2 }, best: { 1: [3, 3] }, t: { 1: 9 } } }), b = SM.pgFromLocal({ lab: { s: { 2: 3, 3: 1 } } });
  ok(/Bs1=/.test(a.f) && /Bs3=/.test(a.f) && !/best|t:/.test(JSON.stringify(a)), 'pg: lab stars as Bs1～Bs3 flags only: ' + a.f);
  const m = SM.mergePg(a, b), back = SM.pgApply(m, { lab: { v: 1, s: { 1: 3, 2: 1, 10: 2 }, best: { 1: [3, 3] }, t: { 1: 9 } } }).lab;
  ok(back && JSON.stringify(back.s) === '{"1":3,"2":3,"3":1,"10":2}' && back.best[1][0] === 3 && back.t[1] === 9, 'pg merge: every level takes the max; best/t untouched: ' + JSON.stringify(back));
  ok(!('lab' in SM.pgApply(a, { lab: { s: { 1: 3, 2: 1, 10: 2 } } })) && !('lab' in SM.pgApply({}, {})), 'pg: nothing new → kids_lab not rewritten');
  const old = require(path.join(root, 'test', 'fixtures', 'syncmerge-old-1126.js')), viaOld = old.mergePg(old.normPg(a), old.pgFromLocal({ geoQ: { 'm1-p01': 2 } }));
  ok(/Bs3=/.test(viaOld.f) && SM.pgApply(viaOld, {}).lab.s[1] === 3, 'old device keeps the Bs groups (generic f) → new device gets the stars back');
}
console.log('ailab.test.js OK ' + n + ' checks');
