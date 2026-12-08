// 每日清單「財商做完了還說沒做」（12-08b）：node test/fin-need.test.js
//   財商 1 單元＝同一單元看完漫畫（最後一格按「看完了 ✓」）＋測驗 5 題對 4 題（標準不變）。實測孩子會「做完了」卻沒算的情況：
//   沒按漫畫最後一格、測驗沒及格、只做練習、重做做過 2 次的舊單元。清單財商那一列要寫出還差哪一步（need），入口要連到該做的單元。
'use strict';
const path = require('path');
global.KESyncMerge = require(path.join(__dirname, '..', 'syncmerge.js'));   // finTimes／finAdd 用（瀏覽器是 window.KESyncMerge）
const KD = require(path.join(__dirname, '..', 'kids-daily.js'))._core, Fin = require(path.join(__dirname, '..', 'finance', 'finance.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL fin-need:', m); } };
const has = typeof KD.finNeed === 'function';
const need = (done, step) => (has ? KD.finNeed(done, step) : null);
const U = id => 'finance/unit.html?u=' + id;
// ① 及格了、沒按漫畫最後一格 → 還要看完漫畫；入口＝那個單元（📖 學）
ok(need({}, { f1u1: 'p' }) === '看完漫畫（最後一格按「看完了 ✓」）' && KD.nextFin({}, { f1u1: 'p' }) === U('f1u1'), '只差漫畫：' + need({}, { f1u1: 'p' }) + ' ' + KD.nextFin({}, { f1u1: 'p' }));
// ② 看完漫畫、測驗沒及格 → 還要測驗對 4 題；入口直接開 📝 考
ok(need({}, { f2u3: 'c' }) === '測驗 5 題對 4 題才算' && KD.nextFin({}, { f2u3: 'c' }) === U('f2u3') + '&tab=exam', '只差測驗：' + need({}, { f2u3: 'c' }) + ' ' + KD.nextFin({}, { f2u3: 'c' }));
// ③ 什麼都還沒（或只做練習：練習不記一半）→ 整個說一次
ok(need({}, {}) === '看完漫畫＋測驗 5 題對 4 題，才算 1 單元' && need({}, { ok: { 'f1u1-p01': 2 } }) === need({}, {}), '沒開始／只做練習：' + need({}, {}));
// ④ 做過 2 次的舊單元做到一半不算（它本來就不會記），入口不連回去
const d2 = KD.finAdd(KD.finAdd({}, 'f1u1'), 'f1u1');
ok(need(d2, { f1u1: 'p' }) === need({}, {}) && KD.nextFin(d2, { f1u1: 'p' }) === U('f1u2'), '舊單元的一半不算：' + KD.nextFin(d2, { f1u1: 'p' }));
// ⑤ 清單連結不連回已經做完過的單元：f1u1 做過 1 次 → 下一個 f1u2（12-08b 前連回 f1u1）；全部做過 1 次 → 第一個做不到 2 次的；全部 2 次 → 財商首頁
const d1 = KD.finAdd({}, 'f1u1');
ok(KD.nextFin(d1) === U('f1u2'), '做過 1 次 → 下一個沒做過的：' + KD.nextFin(d1));
let all1 = {}; KD.FIN_UNITS.forEach(id => { all1 = KD.finAdd(all1, id); });
ok(KD.nextFin(all1) === U('f1u1'), '全部做過 1 次 → 從 f1u1 再做一次：' + KD.nextFin(all1));
let all2 = all1; KD.FIN_UNITS.forEach(id => { all2 = KD.finAdd(all2, id); });
ok(KD.nextFin(all2) === 'finance/index.html' && KD.nextFin(all2, { f1u1: 'c' }) === 'finance/index.html', '全部 2 次 → 財商首頁');
// ⑥ need(row)：財商那一列沒打勾 → r.fin；打勾了、壞資料 → ''；英文子目標照舊
const row = (D, fin) => Object.assign(KD.checkDay(D, 0, KD.GOAL_DEF, null, '261208', 'G5').rows.find(r => r.key === 'k'), { fin });
ok(KD.need(row({}, '看完漫畫（最後一格按「看完了 ✓」）')) === '看完漫畫（最後一格按「看完了 ✓」）' && KD.need(row({ k: [1, 1] }, 'x')) === '' && KD.need({ key: 'k' }) === '', 'need(財商列)：沒做完寫還差哪一步、做完了空字串');
ok(KD.need(KD.checkDay({ e: [30, 30], d: [8, 8] }, 0, KD.GOAL_DEF, null, '261208', 'G5').rows.find(r => r.key === 'e')) === '單字 12 題、句型 5 題、片語 5 題', '英文子目標照舊（12-07b）');
// ⑦ 及格題數跟 finance.js 同一個數（清單寫的「對 4 題」不能跟單元頁對不起來）
ok(KD.FIN_PASS === Fin.PASS && Fin.PASS === 4, 'FIN_PASS＝finance.js PASS＝4');
// ⑧ 標準不變：還是要 dd k 那一筆才打勾
ok(!row({}).done && row({ k: [1, 1] }).done, '標準不變：沒有 k 就不打勾');
console.log(`fin-need: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
