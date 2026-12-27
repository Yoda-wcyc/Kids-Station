// 每日目標存不進去的說明（kids-daily.js goalErr）：跟 validGoal 同一套規則——擋下來一定講得出是哪一格，過了就沒有說明
const KD = require('../kids-daily.js')._core || require('../kids-daily.js'), assert = require('assert');
const IDS = KD.GOAL_IDS, at = (o, main) => { const b = main ? KD.GOAL_J1 : KD.GOAL_DEF, a = IDS.map((id, i) => String(id in o ? o[id] : b[i] == null ? { dgK: 1, dgL: 20 }[id] : b[i])); return { err: KD.goalErr(a, main), ok: !!KD.validGoal(a, main) }; };
const e = at({ dgE: 15 }); assert(!e.ok && e.err.id === 'dgW' && e.err.text.startsWith('其中單字 20＋句型 5＋片語 5＝30，比英文 15 多'), JSON.stringify(e));
let n = 0;
['', 'J1', 'J2'].forEach(m => IDS.forEach(id => ['', '-1', '0', '1', '9', '10', '20', '21', '99', '100', '999', '1000', 'x', '2.5'].forEach(v => {
  if (id === 'dgL') return;   // 聽力是下拉選單，選不到不合規的值
  const r = at({ [id]: v }, m || undefined); n++; assert(r.ok === !r.err, m + ' ' + id + '=' + v + ' ' + JSON.stringify(r)); assert(!r.err || IDS.includes(r.err.id));
})));
console.log('parent-goal-err: ' + n + ' ok');
