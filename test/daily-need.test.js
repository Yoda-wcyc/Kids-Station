// 每日清單「做完了還說沒做完」（12-07b）：node test/daily-need.test.js
//   英文（數學同一套）有「其中」子目標：總題數到了、子目標還沒到 → 那一列照舊不打勾（標準不放寬），但 KidsDaily need() 要寫出還差哪幾項，畫面才講得清楚。
//   12-06c 起聽力 20 題也算英文題數（只有聽單字算單字）→ 「英文 30 / 30 還沒打勾」變得很常見。
//   12-07d 聽力不算英文：今天的 🎧 聽力題（ke_log y＝hear）當時記進英文的，從英文那一列（含單字子目標）扣掉（hearX）；英文仍要 30 題、而且都是非聽力的題（⑥～⑩）。
'use strict';
const path = require('path');
const KD = require(path.join(__dirname, '..', 'kids-daily.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL daily-need:', m); } };
const day = '261207', G = KD.GOAL_DEF.slice();   // 英文 30（單字 20、句型 5、片語 5）、數學 20（乘法 10、異分母 10）
const rowOf = (D, key, hx) => KD.checkDay(D, 0, G, null, day, 'G5', 20, hx).rows.find(r => r.key === key);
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
// ---------- 12-07d 聽力不算英文 ----------
const dayOf = t => new Date(+t + 8 * 3600e3).toISOString().slice(2, 10).replace(/-/g, '');   // 台北日期（同 KESyncMerge.ddDay）
const T0 = Date.UTC(2026, 11, 7, 6), hearLog = n => Array.from({ length: n }, (_, i) => ({ t: T0 + i * 1000, id: i < 8 ? 'w:w' + i + ':en2zh' : 'tb:hanlin-5-u1:li:s' + i, m: i < 8 ? 'words' : 'textbook', y: 'hear', ok: 1 }));
const hx = (log, agg) => (typeof KD.hearX === 'function' ? KD.hearX(log, agg, day, dayOf) : {});
// ⑥ 今天聽了 20 題（8 題聽單字）、都是新題 → 英文扣 20、單字扣 8；昨天的、學過 2 次的（agg k＝2）、今天第 3 次答的都不扣
const H20 = hx(hearLog(20));
ok(H20.e === 20 && H20.d === 8 && !H20.j && !H20.p, 'hearX：今天 20 題聽力（8 題聽單字）→ 扣英文 20、單字 8 ' + JSON.stringify(H20));
const more = hearLog(3).concat([{ t: T0 - 864e5, id: 'w:x:en2zh', m: 'words', y: 'hear', ok: 1 }, { t: T0 + 5e3, id: 'w:w0:en2zh', m: 'words', y: 'hear', ok: 1 }, { t: T0 + 6e3, id: 'w:w0:en2zh', m: 'words', y: 'hear', ok: 1 }, { t: T0 + 7e3, id: 'w:old:en2zh', m: 'words', y: 'hear', ok: 1 }, { t: T0 + 8e3, id: 'w:w9:en2zh', m: 'words', y: 'word', ok: 1 }]);
const Hm = hx(more, { 'w:old:en2zh': { k: 2 } });
ok(Hm.e === 4 && Hm.d === 4, '3 題新＋w0 第 2 次（還算）＝4；昨天的、學過 2 次的、今天第 3 次答的、不是聽力的都不扣：' + JSON.stringify(Hm));
// ⑦ 只做完聽力 20 題（當時記進 dd：e 20、d 8）→ 英文那一列 0/30、不打勾；聽力那一列打勾（舊版：英文 20/30）
const e7 = rowOf({ e: [20, 20], d: [8, 8] }, 'e', H20), L7 = rowOf({ e: [20, 20], d: [8, 8] }, 'L', H20);
ok(e7.n === 0 && e7.goal === 30 && !e7.done && e7.left === 30 && L7.done, '做完聽力 20 題：英文 0/30 不打勾、聽力打勾 ' + JSON.stringify({ n: e7.n, left: e7.left, L: L7.done }));
ok(e7.subs.find(x => x.key === 'word').n === 0, '單字子目標也不含聽單字：' + e7.subs.find(x => x.key === 'word').n);
// ⑧ 聽力 20＋英文 30（其中單字 8）→ dd e 50、d 16 → 英文 30/30 還沒打勾、還差單字 12、句型 5、片語 5（12-07b 提示照新規則）
const e8 = rowOf({ e: [50, 50], d: [16, 16] }, 'e', H20);
ok(e8.n === 30 && !e8.done && need(e8) === '單字 12 題、句型 5 題、片語 5 題', '聽力 20＋英文 30：英文 30/30、' + need(e8));
// ⑨ 聽力 20＋英文 29（單字 20、句型 5、片語 4）→ 不打勾（總數要 30 題非聽力）；再 1 題片語 → 打勾
ok(!rowOf({ e: [49, 49], d: [28, 28], j: [5, 5], p: [4, 4] }, 'e', H20).done && rowOf({ e: [50, 50], d: [28, 28], j: [5, 5], p: [5, 5] }, 'e', H20).done, '30 題非聽力、子目標都到才打勾');
// ⑩ 沒給 hx（過去的日子、舊呼叫）：照舊不扣
ok(rowOf({ e: [20, 20], d: [8, 8] }, 'e').n === 20, '沒給 hx：照舊');
// ---------- 12-08c 按過「學會了」的聽力題不再多扣 ----------
// ⑪ 聽力 20 題裡 5 題（2 個單字＋3 句課本）作答前那個項目已經按過「學會了」→ 當時沒記進英文（app.js answer() prev＝2）→ 只扣 15、單字只扣 6（舊版扣 20／8）
const iso = t => new Date(t).toISOString(), L5 = { 'word:w0': { at: iso(T0 - 6e4), score: '15/15' }, 'word:w1': { at: iso(T0 - 1), score: '9/15' }, 'tb:hanlin-5-u1': { at: iso(T0 - 864e5) } };
const tb3 = hearLog(20).map((e, i) => (i >= 8 && i < 11 ? e : i >= 8 ? Object.assign({}, e, { id: e.id.replace('hanlin-5-u1', 'hanlin-5-u2') }) : e));   // 只有 3 句屬於學會了的那一課
const hxL = (log, agg, learned) => (typeof KD.hearX === 'function' ? KD.hearX(log, agg, day, dayOf, learned) : {});
const H15 = hxL(tb3, null, L5);
ok(H15.e === 15 && H15.d === 6, '聽力 20 題裡 5 題已學會：英文只扣 15、單字只扣 6 ' + JSON.stringify(H15));
const e11 = rowOf({ e: [35, 35], d: [6 + 14, 20], j: [5, 5], p: [5, 5] }, 'e', H15);
ok(e11.n === 20 && !e11.done, '聽力 15 題記進英文＋英文 20 題 → 英文 20/30（舊版扣 20 → 15/30）：' + e11.n);
// ⑫ 學會時間在作答之後（答完才按學會了）＝當時有記 → 照扣；沒有 at、看不懂的時間＝沒學會 → 照扣；不給 learned＝跟 12-07d 一樣
const late = { 'word:w0': { at: iso(T0 + 3600e3) }, 'word:w1': { removedAt: iso(T0 - 1) }, 'word:w2': { at: 'x' } };
ok(hxL(hearLog(20), null, late).e === 20 && hxL(hearLog(20), null, late).d === 8 && hxL(hearLog(20)).e === 20, '學會在作答之後／沒有 at／壞時間：照扣 20、單字 8');
// ⑬ 家長頁「今天」那一行（view）也照學會了扣：⑪ 的情境（聽力 15 題記進英文＋英文 20 題，dd e 35、d 20）→ 英文 20/30、單字 14/20（舊版 15/30、12/20）
{ const SM = require(path.join(__dirname, '..', 'syncmerge.js')); let dd = {}; for (let i = 0; i < 35; i++) { dd = SM.ddAdd(dd, 'dPc', T0 + i * 1000, 'e', true); if (i < 20) dd = SM.ddAdd(dd, 'dPc', T0 + i * 1000, 'd', true); }
  const chk = learned => (KD.view({ dd, log: tb3, learned, today: day, ev: {} }).rows.find(r => r.day === day) || {}).check || '';
  ok(/英文 20\/30（單字 14\/20/.test(chk(L5)) && /英文 15\/30（單字 12\/20/.test(chk()), '家長頁今天那一行：學會了的聽力題不多扣 ' + chk(L5).split('、')[0]); }
console.log(`daily-need: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
