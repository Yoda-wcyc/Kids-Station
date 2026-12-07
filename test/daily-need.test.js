// 每日清單「做完了還說沒做完」（12-07b）：node test/daily-need.test.js
//   英文（數學同一套）有「其中」子目標：總題數到了、子目標還沒到 → 那一列照舊不打勾（標準不放寬），但 KidsDaily need() 要寫出還差哪幾項，畫面才講得清楚。
//   12-06c 起聽力 20 題也算英文題數（只有聽單字算單字）→ 「英文 30 / 30 還沒打勾」變得很常見。
'use strict';
const path = require('path');
const KD = require(path.join(__dirname, '..', 'kids-daily.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL daily-need:', m); } };
const day = '261207', G = KD.GOAL_DEF.slice();   // 英文 30（單字 20、句型 5、片語 5）、數學 20（乘法 10、異分母 10）
const rowOf = (D, key) => KD.checkDay(D, 0, G, null, day, 'G5', 20).rows.find(r => r.key === key);
ok(typeof KD.need === 'function', 'kids-daily 有 need()');
const need = r => (typeof KD.need === 'function' ? KD.need(r) : null);
// ① 聽力 20（其中單字 8）＋文法 10 → 英文 30/30、還沒打勾、寫出單字 12、句型 5、片語 5
const e1 = rowOf({ e: [30, 30], d: [8, 8] }, 'e');
ok(e1.n === 30 && !e1.done, '英文 30/30 但子目標沒到：還沒打勾（標準不變）');
ok(need(e1) === '單字 12 題、句型 5 題、片語 5 題', '寫出還差哪幾項：' + need(e1));
// ② 子目標都到 → 打勾、need 空
const e2 = rowOf({ e: [30, 30], d: [20, 20], j: [5, 5], p: [5, 5] }, 'e');
ok(e2.done && need(e2) === '', '子目標都到：打勾、沒有還差');
// ③ 總數沒到、子目標也沒到：一樣列出子目標（畫面上「還差 22 題」要對得起來）
const e3 = rowOf({ e: [28, 28], d: [8, 8] }, 'e');
ok(!e3.done && need(e3) === '單字 12 題、句型 5 題、片語 5 題' && e3.left === 22, '28/30：還差 22 題＝單字 12＋句型 5＋片語 5 ' + need(e3) + ' left=' + e3.left);
// ④ 數學（乘法 15、異分母 5）→ 20/20 沒打勾、還差異分母加減 5 題
const m1 = rowOf({ m: [20, 20], u: [15, 15], f: [5, 5] }, 'm');
ok(m1.n === 20 && !m1.done && need(m1) === '異分母加減 5 題', '數學 20/20 還差異分母加減 5 題：' + need(m1));
// ⑤ 沒有子目標的列（聽力、閱讀）：空字串；壞資料不丟例外
const L = rowOf({}, 'L');
ok(need(L) === '' && need(null) === '' && need({}) === '', '沒有子目標的列、壞資料：空字串');
console.log(`daily-need: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
