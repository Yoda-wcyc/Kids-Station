// 財商「還要」逐日紀錄（12-11c）：node test/fin-log.test.js
//   12-10a 的卡關偵測 ②（「還要」連 2 天一樣）過去幾天的財商「還要」是拿「現在」的 kids_fin_step 往回推 → 會誤判（兩個方向都會）。
//   改成每天記下當下的「還要」（kids_daily_range.f＝{YYMMDD: 文字}，只在這台、不同步、留 14 天），卡關偵測讀紀錄；沒紀錄的舊日子照舊用推的。
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), KD = require(path.join(ROOT, 'kids-daily.js'))._core, SM = require(path.join(ROOT, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL fin-log:', m); } };
const TODAY = '261210', at = (d, h) => Date.UTC(2000 + +d.slice(0, 2), +d.slice(2, 4) - 1, +d.slice(4, 6), (h || 12) - 8);
const add = (dd, d, code, n) => { for (let i = 0; i < n; i++) dd = SM.ddAdd(dd, 'iPad', at(d) + i * 1000, code, true); return dd; };
const N = KD.finNeed, COMIC = N({}, { f1u2: 'p' }), EXAM = N({}, { f1u2: 'c' }), BOTH = N({}, {});
// ---------- A finLogAdd：記、蓋、只留 14 天、壞的刪掉、不動練習範圍 ----------
{
  const R0 = { d: { '261209': { finance: { 'fin:f1u2': [5, 5, 5, []] } } }, u: { 'fin:f1u2': 'f1u2' }, c: ['fin:f1u2', 1] };
  let R = KD.finLogAdd(JSON.parse(JSON.stringify(R0)), TODAY, EXAM);
  ok(R.f[TODAY] === EXAM && JSON.stringify({ d: R.d, u: R.u, c: R.c }) === JSON.stringify(R0), '記今天的「還要」；d／u／c 一個字都不動');
  R = KD.finLogAdd(R, TODAY, COMIC); ok(R.f[TODAY] === COMIC && Object.keys(R.f).length === 1, '同一天後面的蓋前面的');
  R.f = { '261126': 'a', '261127': 'b', '261128': 'c', x: 'd', '261201': 5, '261205': 'e' };
  R = KD.finLogAdd(R, TODAY, '');
  ok(JSON.stringify(Object.keys(R.f).sort()) === JSON.stringify(['261127', '261128', '261205', TODAY]) && R.f[TODAY] === '', '只留今天往回 14 天（11/27 起）；壞的 key、不是字串的刪掉；空字串照記 ' + JSON.stringify(R.f));
  ok(KD.shift(TODAY, -13) === '261127', '14 天＝今天＋往回 13 天');
  [null, 'x', [1], 5].forEach(b => ok(JSON.stringify(KD.finLogAdd(b, TODAY, 'q')) === JSON.stringify({ f: { [TODAY]: 'q' } }), '壞掉的 kids_daily_range（' + JSON.stringify(b) + '）當 {}'));
  ok(JSON.stringify(KD.finLogAdd({ f: { '261209': 'a' } }, 'bad', 'q')) === '{"f":{"261209":"a"}}', '日期不對＝不記');
  // rangeAdd（練習範圍記一題）不會把 f 弄掉
  const R2 = KD.rangeAdd(KD.finLogAdd({}, TODAY, EXAM), TODAY, at(TODAY), 'finance', { id: 'fin:f1u2', name: 'f1u2' }, true);
  ok(R2.f[TODAY] === EXAM && R2.d[TODAY].finance['fin:f1u2'][0] === 1, 'rangeAdd 之後 f 還在');
}
// ---------- B 卡關偵測讀紀錄 ----------
// 12/08、12/09 都做了財商題（i）、那一列沒打勾（沒有 k）
let dd = {}; ['261208', '261209'].forEach(d => { dd = add(dd, d, 'i', 5); });
const base = { dd, today: TODAY, dg: {}, done: {}, main: 'G5' };
const finSt = (f, finNeed) => KD.weekBoard(Object.assign({}, base, { range: f ? { f } : {}, finNeed })).stuck.filter(s => s.key === 'k');
{
  // ① 舊的會誤報：現在只差漫畫（step p），可是 12/08 其實是「只差測驗」、12/09 才是「只差漫畫」→ 不是連 2 天一樣
  ok(finSt(null, COMIC).length === 1, '（對照）沒紀錄＝用現在的推：兩天都當「看完漫畫」→ 報');
  ok(finSt({ '261208': EXAM, '261209': COMIC }, COMIC).length === 0, '有紀錄：12/08 只差測驗、12/09 只差漫畫 → 不報（舊的會誤報）');
  // ② 舊的會漏報：兩天都卡在「看完漫畫」，今天已經把那個單元做完了（現在沒有做到一半的 → finNeed ''）
  ok(finSt(null, '').length === 0, '（對照）沒紀錄、現在沒有做到一半的 → 推不出來、不報');
  const s2 = finSt({ '261208': COMIC, '261209': COMIC }, '');
  ok(s2.length === 1 && s2[0].n === 2 && s2[0].need === COMIC && s2[0].from === '261208' && s2[0].to === '261209' && /^財商連續 2 天（12\/08～12\/09）有作答/.test(s2[0].text), '有紀錄：兩天都「看完漫畫」→ 報（舊的會漏報） ' + JSON.stringify(s2));
  // ③ 只做練習、沒碰漫畫和測驗：兩天都是「看完漫畫＋測驗…」
  ok(finSt({ '261208': BOTH, '261209': BOTH }, '').length === 1, '兩天都只做練習（還要：看完漫畫＋測驗）→ 報');
  // ④ 有的日子有紀錄、有的沒有：沒紀錄的照舊用推的
  ok(finSt({ '261209': COMIC }, COMIC).length === 1 && finSt({ '261209': COMIC }, EXAM).length === 0 && finSt({ '261208': COMIC }, COMIC).length === 1 && finSt({ '261208': EXAM }, COMIC).length === 0, '只有一天有紀錄：另一天用現在的推');
  // ⑤ 記了空字串＝那天沒有「還要」
  ok(finSt({ '261208': '', '261209': COMIC }, COMIC).length === 0, '記了空字串的那天不算「還要」');
  // ⑥ 今天的紀錄不影響（今天還沒過完不算）；那一列打勾的日子不算
  ok(finSt({ '261208': EXAM, '261209': COMIC, [TODAY]: COMIC }, '').length === 0, '今天的紀錄不算進連續天數');
  const dk = add(dd, '261209', 'k', 1);
  ok(KD.weekBoard(Object.assign({}, base, { dd: dk, range: { f: { '261208': COMIC, '261209': COMIC } }, finNeed: '' })).stuck.filter(s => s.key === 'k').length === 0, '那一列打勾的那天不算（紀錄還在也一樣）');
  // dayChecks：紀錄只換財商那一列的 fin，其他列不動
  const dc = KD.dayChecks(Object.assign({}, base, { range: { f: { '261209': EXAM } }, finNeed: COMIC }), 3), r = i => dc[i].c.rows.find(y => y.key === 'k');
  ok(r(1).fin === EXAM && r(2).fin === COMIC && r(0).fin === COMIC && dc.every(x => x.c.rows.filter(y => y.key !== 'k').every(y => y.fin === undefined)), 'dayChecks：有紀錄用紀錄、沒紀錄用現在的；其他列沒有 fin');
}
// ---------- C 只存本機、不新增 key、不加同步欄位 ----------
{
  const src = fs.readFileSync(path.join(ROOT, 'kids-daily.js'), 'utf8');
  // 12-11a 起 kids_daily_range 的 s（＝同步欄位 du，最近 14 天練了哪些單元／組）有同步；f（財商「還要」逐日紀錄）照舊只在本機
  { const sy = fs.readFileSync(path.join(ROOT, 'sync.js'), 'utf8'), sm = fs.readFileSync(path.join(ROOT, 'syncmerge.js'), 'utf8'), rgl = sy.split('\n').filter(l => /K_RG\b/.test(l));
    ok(!/finLog/.test(sy + sm) && !/kids_daily_range'?\)?\.f\b|R\.f\b/.test(sy + sm) && rgl.length >= 2 && rgl.every(l => !/\.f\b/.test(l)) && /R\.s = SM\.mergeDu\(R\.s, d\.du\)/.test(sy), 'sync.js／syncmerge.js 不碰 kids_daily_range 的 f（不同步；12-11a 起只同步 s＝du）'); }
  const keys = [...src.matchAll(/localStorage\.(?:getItem|setItem)\(\s*(['"`])([^'"`\\$]+)\1/g)].map(m => m[2]), kconst = [...src.matchAll(/\bK_[A-Z]+ = '([a-z_]+)'/g)].map(m => m[1]);
  const fl = /function finLog\(day, text\) \{[^\n]*\}/.exec(src);
  ok(!!fl && /localStorage\.setItem\(K_RANGE,/.test(fl[0]) && (fl[0].match(/localStorage\.setItem/g) || []).length === 1 && /loggedIn\(\)/.test(fl[0]), 'finLog 只寫 kids_daily_range、沒登入不寫');
  ok(kconst.indexOf('kids_daily_range') >= 0 && keys.every(k => /^(kids_|ke_)/.test(k)), 'kids-daily.js 的 key 都是既有的 ' + JSON.stringify([...new Set(keys.concat(kconst))]));
}
console.log(`fin-log: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
