// 🎧 聽力每天幾題家長可改（12-07a）：node test/listen-goal.test.js
//   ①listen.js counts／build total：10＝4:3:3、20＝8:6:6（跟以前一模一樣）、30＝12:9:9，三座島都湊得滿、題號不重複、同一天固定
//   ②kids-daily dg 第 14 欄（goal[12]）：20 不寫（13 欄）、10／30 才寫；讀回、換年級預設照留、過去的日子不變；表單 select#dgL；validGoal
//   ③每日清單「🎧 英文聽力」的題數、完成條件照設定　④同步：DG_VAL 收 14 欄、3 筆最壞 ≤ DG_MAX_BYTES（不放寬）、舊版裝置只丟那一筆、新版補回
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL listen-goal:', m); } };

const KE = require(path.join(root, 'engine.js')), KG = require(path.join(root, 'grades.js')), L = require(path.join(root, 'listen.js'));
const SM = require(path.join(root, 'syncmerge.js')), KD = require(path.join(root, 'kids-daily.js'))._core;
['j1-english', 'j2-english'].forEach(f => KG.add(require(path.join(root, 'grades', f + '.js'))));
// 取材跟 test/listen.test.js（＝app.js listenSet）同一套
const FILES = ['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'textbook-g7',
  'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen',
  'textbook-g8', 'textbook-g8-words-a', 'textbook-g8-words-b', 'textbook-g8-a1', 'textbook-g8-a2', 'textbook-g8-a3', 'textbook-g8-b1', 'textbook-g8-b2', 'textbook-g8-b3', 'textbook-g8-listen', 'oral'];
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
FILES.forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n }));
const D = ctx.window, E = new KE.Engine({ words: D.DATA_WORDS, phrases: D.DATA_PHRASES, roots: D.DATA_ROOTS, grammar: D.DATA_GRAMMAR, patterns: D.DATA_PATTERNS, textbook: D.DATA_TEXTBOOK });
const BYKEY = new Map(D.DATA_WORDS.map(w => [KE.wordKey(w), w])), TR = { g5: 'G5', g7: 'J1', g8: 'J2' };
function input(isl, day, total) {
  const units = KG.only(D.DATA_TEXTBOOK, u => 'tb:' + u.id, { subject: 'english', island: isl }).filter(u => TR[isl] === 'G5' || KG.ready('english', TR[isl]));
  const o = { seed: `${day}|${isl}`, units, learned: () => false, words: D.DATA_WORDS.filter(w => KE.wordScopeOk('', w, isl)), byKey: k => BYKEY.get(k), wordKey: KE.wordKey, has: id => !!E.byId[id] };
  if (total !== undefined) o.total = total;
  return o;
}

// ---------- ① 出題照比例 ----------
const C = t => { const c = L.counts(t); return [c.w, c.s, c.q].join(':'); };
ok(C(10) === '4:3:3' && C(20) === '8:6:6' && C(30) === '12:9:9' && C(15) === '8:6:6' && C(undefined) === '8:6:6' && C('30') === '12:9:9', 'counts: 10＝4:3:3、20＝8:6:6、30＝12:9:9，其他＝20');
for (const isl of ['g5', 'g7', 'g8']) for (const day of ['261207', '261215']) {
  const same = JSON.stringify(L.build(input(isl, day, 20))) === JSON.stringify(L.build(input(isl, day)));
  ok(same, `${isl} ${day}：total 20 跟不給一樣（預設的 20 題沒變）`);
  for (const t of [10, 20, 30]) {
    const set = L.build(input(isl, day, t)), n = k => set.filter(x => x.k === k).length, c = L.counts(t), tag = `${isl} ${day} ${t} 題`;
    ok(set.length === t && n('w') === c.w && n('s') === c.s && n('q') === c.q, `${tag}：${c.w}＋${c.s}＋${c.q}（實際 ${n('w')}＋${n('s')}＋${n('q')}）`);
    ok(new Set(set.map(x => x.id)).size === t && set.every(x => E.byId[x.id] && x.opts.length === 3 && x.opts.filter(o => o === x.ans).length === 1), `${tag}：題號不重複、都是題庫既有的、3 選 1`);
    ok(JSON.stringify(L.build(input(isl, day, t))) === JSON.stringify(set), `${tag}：同一天同一組`);
  }
}

// ---------- ② dg 第 14 欄 ----------
const DAY = '261207', G = KD.GOAL_DEF.slice(), with12 = (g, v) => { const a = g.slice(); a[11] = a[11] == null ? 1 : a[11]; a[12] = v; return a; };
const d20 = KD.setGoal({}, DAY, with12(G, 20)), d10 = KD.setGoal({}, DAY, with12(G, 10)), d30 = KD.setGoal({}, DAY, Object.assign(G.slice(), { 12: 30 }));
ok(d20[DAY].split(',').length === 13 && d10[DAY].split(',').length === 14 && d10[DAY].endsWith(',10') && d30[DAY].endsWith(',1,30'), 'setGoal：20 不寫第 14 欄（13 欄，舊版照收）；10／30 才寫（財商沒給補 1）' + JSON.stringify([d20[DAY], d10[DAY], d30[DAY]]));
ok(KD.goalOn(d10, DAY, 'G5')[12] === 10 && KD.goalOn(d30, DAY, 'G5')[12] === 30 && KD.lnOf(KD.goalOn(d20, DAY, 'G5')) === 20 && KD.lnOf(KD.goalOn({}, DAY, 'G5')) === 20, 'goalOn 讀回 10／30；13 欄、沒存＝20');
ok(KD.goalOn(d30, DAY, 'J1')[12] === 30 && KD.goalOn(d30, DAY, 'J1')[0] === 20 && KD.goalOn(d30, DAY, 'J2')[12] === 30, '主年級國一／國二：其他欄是五年級預設→換國中預設，聽力 30 照留');
const hist = Object.assign({}, KD.setGoal({}, '261206', with12(G, 10)), KD.setGoal({}, DAY, with12(G, 20)));
ok(KD.lnOf(KD.goalOn(hist, '261206', 'G5')) === 10 && KD.lnOf(KD.goalOn(hist, DAY, 'G5')) === 20 && KD.lnOf(KD.goalOn(hist, '261210', 'G5')) === 20, '從今天起生效：昨天 10 題那天照 10，今天改回 20');
ok(SM.normDg(d10)[DAY] === d10[DAY] && SM.normDg(d30)[DAY] === d30[DAY] && !SM.normDg({ [DAY]: d20[DAY] + ',25' })[DAY] && !SM.normDg({ [DAY]: d20[DAY] + ',5' })[DAY], 'DG_VAL：第 14 欄只收 10／20／30');
const vg = a => KD.validGoal(a.map(String), 'G5');
ok(vg(with12(G, 10)) && vg(with12(G, 30)) && vg(with12(G, 20)) && !vg(with12(G, 15)) && !vg(with12(G, 0)) && vg(with12(G, 20).slice(0, 12)) && vg(G), 'validGoal：13 欄的聽力只收 10／20／30；12、11 欄照收');
const hf = KD.goalForm(KD.goalOn(d10, DAY, 'G5'), true, 'G5'), hj = KD.goalForm(KD.goalOn(d30, DAY, 'J1'), true, 'J1');
const opts = (hf.match(/<select id="dgL">(.*?)<\/select>/) || [])[1] || '';
ok(/<option value="10" selected>10<\/option><option value="20">20<\/option><option value="30">30<\/option>/.test(opts) && hf.includes('🎧 英文聽力 10 題') && /<option value="30" selected>/.test(hj) && hj.includes('🎧 英文聽力 30 題'), '表單：🎯 改每日目標裡 select#dgL 10／20／30、選好的那個、摘要寫聽力題數（國一也有）');

// ---------- ③ 每日清單照設定 ----------
const LR = (goal, ln) => KD.checkDay({}, 0, goal, {}, DAY, 'G5', ln).rows.find(r => r.key === 'L');
const g10 = KD.goalOn(d10, DAY, 'G5'), g30 = KD.goalOn(d30, DAY, 'G5'), g20 = KD.goalOn(d20, DAY, 'G5');
ok(LR(g10, 10).goal === 10 && LR(g10, 10).done && LR(g10, 9).left === 1 && !LR(g10, 9).done && LR(g10, 14).n === 10, '設 10：10 題就完成、9 題還差 1、超過顯示 10/10');
ok(LR(g30, 20).goal === 30 && !LR(g30, 20).done && LR(g30, 20).left === 10 && LR(g30, 30).done, '設 30：20 題還沒完成（差 10）、30 題完成');
ok(LR(g20, 20).goal === 20 && LR(g20, 20).done && !LR(g20, 19).done, '預設 20 照舊');
ok(KD.checkText(KD.checkDay({}, 0, g10, {}, DAY, 'G5', 3)).includes('🎧 英文聽力 3/10'), '家長頁那一行：🎧 英文聽力 3/10');
const j = KD.checkDay({}, 0, KD.goalOn(d30, DAY, 'J1'), {}, DAY, 'J1', 30);
ok(j.rows.find(r => r.key === 'L').goal === 30 && j.rows.find(r => r.key === 'L').done, '國一主年級也照設定（30 題）');

// ---------- ④ 同步預算、舊版相容 ----------
const W = '999,999,20,99,99,99,99,99,9,9,99,9,9,30', worst = { 261205: W, 261206: W, 261207: W };
ok(SM.bytes(SM.normDg(worst)) <= SM.DG_MAX_BYTES && SM.DG_MAX_BYTES === 160 && SM.bytes(SM.normDg(worst)) === 154, 'dg 最壞 3 筆 14 欄＝' + SM.bytes(SM.normDg(worst)) + ' B ≤ 160 B（上限沒放寬）');
const OLD = require(path.join(__dirname, 'fixtures', 'syncmerge-old-1203b.js'));
const doc = { 261205: '30,20,2,0,5,5,10,10,1,1,20,1,1', [DAY]: d10[DAY] }, afterOld = OLD.mergeDg(doc, {});
ok(afterOld[261205] === doc[261205] && !afterOld[DAY], '舊版裝置（12-03 凍結版）收到 14 欄：只丟那一筆，別筆照留');
ok(SM.mergeDg(afterOld, d10)[DAY] === d10[DAY] && SM.mergeDg(afterOld, d10)[261205] === doc[261205], '新版合併時從本機補回 14 欄那一筆');

console.log(`listen-goal.test: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
