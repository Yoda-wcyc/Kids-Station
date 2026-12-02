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
// ---- 關卡資料（每一章）----
const DIR = path.join(root, 'ailab', 'levels'), chs = fs.readdirSync(DIR).filter(f => /^ch\d\d\.json$/.test(f)).sort();
ok(chs[0] === 'ch01.json', 'ch01.json exists');
const KNOWN = ['bot_start', 'bot_forward', 'bot_turn_left', 'bot_turn_right', 'bot_dig', 'bot_place', 'bot_pave', 'bot_floor', 'controls_repeat', 'controls_if', 'bot_front_is', 'bot_blocked', 'bot_below_is', 'bot_can_go', 'logic_negate', 'logic_operation', 'controls_whileUntil', 'bot_at_goal', 'bot_bag_has', 'controls_flow_statements'];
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
      const mk2 = m.W.marks; ok((!mk2.flag || inMap(mk2.flag)) && (mk2.crystals || []).every(inMap) && (mk2.ghost || []).every(g => inMap(g) && ids.has(g[3])), tag + ' map ' + vi + ': flag / crystals / ghost inside the map');
    });
    ok(lv.toolbox.every(b => KNOWN.includes(b)) && lv.toolbox[0] === 'bot_start', tag + ': toolbox ids known');
    lv.toolbox.forEach(b => { const u = require(path.join(root, 'ailab', 'ailab-core.js')).UNLOCK; const at = Object.keys(u).find(k => (u[k].blocks || []).includes(b)); if (at && C.ch === 1) ok(+at <= lv.n, tag + ': ' + b + ' unlock level ≤ this level'); });
    // 積木第一次出現才介紹；例外：第 17 關挖多了上面／下面、第 26 關放多了前面上方（同一塊積木多新選項）
    (lv.intro || []).forEach(b => ok((!seenBlocks.has(b) || (lv.n === 17 && b === 'bot_dig') || (lv.n === 26 && b === 'bot_place')) && lv.toolbox.includes(b), tag + ': intro block is new here: ' + b));
    lv.toolbox.forEach(b => seenBlocks.add(b));
    const res = A.playLevel(lv, lv.solution);
    ok(res.win && res.stars === 3, tag + ': solution passes on every map with 3 stars ' + JSON.stringify(res.maps.map(m => [m.err, m.miss])));
    ok(lv.stars.by === 'actions' || A.countBlocks(lv.solution) === lv.stars.s3, tag + ': solution blocks = s3');
    ok(A.used(lv.solution).every(b => lv.toolbox.includes(b)), tag + ': solution uses only toolbox blocks');
    ok(!A.playLevel(lv, []).win, tag + ': empty program fails');
    ok(Array.isArray(lv.hints) && lv.hints.length === 3 && lv.hints.every(x => x.zh && x.en), tag + ': 3 hints');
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
