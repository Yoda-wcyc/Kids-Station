/* test/sci-verify/g7lit-a.js — 七上素養題組（S-L1）的檢查（G7_SCIENCE_SPEC §8 S-L1 驗收）。
   素養題組沒有程式題，所以 module.exports 是空物件（_harness.js 載入時不加任何 verify 函式）。
   直接跑：node test/sci-verify/g7lit-a.js
     ① 計算題（sk:'calc'）用題組表格裡的數字另外重算，正解選項要等於它、錯選項都不等於它（每個 calc 題都要有一條 CALC）
     ② 格式：每節 2 組、id '<單元>-L1／L2'、3 題（q1～q3）、d 由小到大、≥1 題 d3、body 區塊合法、資料 150～400 字、有表或圖、
        圖表說明寫「示意」或「出處」、QuizKit.validate、mc 選項不用 SVG、oe 每格合法（正解 null）、sk 合法、正解不在題目裡、不出八年級理化名詞、SVG id 不重複
     ③ 跟同一節的練習題、單元測驗新題（含 exam.grp）二元組相似度 < 0.6（同 mindmap/test/g7-science.test.js 的 dice）；還沒交件的節列出來 */
'use strict';
module.exports = {};
if (require.main !== module) return;

const path = require('path');
const HV = require('./_harness.js'), SGen = HV.SGen, SITE = HV.SITE;
const QK = require(path.join(SITE, 'quizkit.js'));
const ZR = require(path.join(SITE, 'chinese', 'reading-core.js'));
const UNITS = Array.from({ length: 21 }, (_, i) => 'g7a' + (i + 1));
const BANNED = ['莫耳', '加速度', '歐姆', '電阻', '氧化還原', '原子序', '比熱', '化學反應式', '牛頓第'];
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL g7lit-a:', m); } };

// 題組裡第 n 個表格的列（rows）
const tab = (L, n) => L.body.filter(b => b.table)[n || 0].table.rows;
const num = s => +String(s).match(/-?\d+(?:\.\d+)?/)[0];
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
// ① 計算題：用表格數字正著算（出題時是先定答案再寫表）
const CALC = {
  'g7a1-L2:q1': L => avg(tab(L).map(r => num(r[1]))),
  'g7a2-L1:q1': L => 10 * num(tab(L).find(r => r[0] === '丙')[1]),                     // 目鏡 10× × 物鏡
  'g7a6-L1:q1': L => num(tab(L)[1][1]) / num(tab(L)[2][1]),                               // 紅血球 ÷ 細菌（都是微米）
  'g7a6-L1:q2': L => num(tab(L)[3][1]) / 1000,                                            // 奈米 → 微米
  'g7a6-L1:q3': L => { const m = num(tab(L)[4][1]) * 1e-9, e = Math.round(Math.log10(m)); return '1×10' + String(e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(c)]).join('') + '公尺'; },
  'g7a6-L2:q2': L => num(tab(L)[0][1]) / num(tab(L)[0][2]),
  'g7a6-L2:q3': L => tab(L).map(r => [r[0].replace('人的', ''), num(r[1]) / num(r[2])]).sort((a, b) => b[1] - a[1]).map(x => x[0]).join('＞'),
  'g7a13-L1:q1': L => num(tab(L)[0][1]) * 60 / 15,
  'g7a13-L1:q2': L => (num(tab(L)[1][1]) - num(tab(L)[0][1])) * 60 / 15,
  'g7a15-L1:q2': L => { const t = {}; tab(L, 0)[0].slice(1).forEach((x, i) => { t[num(L.body.filter(b => b.table)[0].table.head[i + 1])] = num(x); }); return Math.round(avg(tab(L, 1)[0].slice(1).map(d => t[num(d)])) * 100) / 100; },
  'g7a19-L2:q1': L => num(tab(L)[0][1]) * 60 / 30
};
const same = (exp, text) => typeof exp === 'number' ? Math.abs(num(text) - exp) < 1e-9 : String(exp).replace(/\s/g, '') === String(text).replace(/\s/g, '');

// 相似度（同 g7-science.test.js）
const norm = s => String(s || '').replace(/[\s　、，,。．.·・\-－—~～（）()「」『』:：;；!！?？"'“”‘’\/【】\[\]→]/g, '').replace(/臺/g, '台').toLowerCase();
const bigr = s => { s = norm(s); const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; };
const dice = (a, b) => { const A = bigr(a), B = bigr(b); if (!A.size || !B.size) return 0; let n = 0; A.forEach(x => { if (B.has(x)) n++; }); return 2 * n / (A.size + B.size); };
const optT = q => q.type === 'mc' ? q.opts.map(SGen.optText) : [];
const ansT = q => q.type === 'mc' ? SGen.optText(q.opts[q.a]) : q.type === 'tf' ? String(q.a) : q.type === 'order' ? q.items.join('') : (q.pairs || []).map(p => p.join('')).join('');

const S = HV.load(HV.files().concat(['g7lit-a.js']));
const LIT = S.lit || {}, svgIds = {}, pos = [0, 0, 0, 0], calcSeen = {}, notYet = [];
let maxSim = 0, nCmp = 0;
ok(Object.keys(LIT).filter(k => /^g7a/.test(k)).sort().join() === UNITS.slice().sort().join(), '七上 21 節都有題組：' + Object.keys(LIT).join());
UNITS.forEach(uid => {
  const sets = LIT[uid] || [];
  ok(sets.length === 2, uid + ' 要 2 組：' + sets.length);
  const u = S.units.find(x => x.id === uid);
  const others = u ? (u.quiz || []).concat(((S.exam || {})[uid] || {}).qs || [], ((((S.exam || {})[uid] || {}).grp || {}).qs) || []) : [];
  if (!u || u.sample) notYet.push(uid + (u ? '（樣本）' : ''));
  sets.forEach((L, i) => {
    const w = L.id + ' ';
    ok(L.id === uid + '-L' + (i + 1), w + 'id 要 ' + uid + '-L' + (i + 1));
    ok(typeof L.title === 'string' && L.title.trim(), w + '沒有標題');
    L.body.forEach((b, k) => { const m = ZR.blockErr(b); ok(!m, w + 'body[' + k + '] ' + m); });
    const wc = ZR.wordCount(L); ok(wc >= 150 && wc <= 400, w + '資料字數 ' + wc + '，要 150～400');
    const figs = L.body.filter(b => b.table || b.svg);
    ok(figs.length >= 1, w + '情境要有圖或表');
    figs.forEach(b => { const cap = b.table ? b.table.cap : b.cap; ok(/示意|出處|依.*規律計算/.test(cap), w + '圖表說明要寫「示意」或出處：' + cap); });
    figs.filter(b => b.svg).forEach(b => [...b.svg.matchAll(/\sid="([^"]+)"/g)].forEach(m => { ok(!svgIds[m[1]], w + 'SVG id 重複 ' + m[1]); svgIds[m[1]] = 1; }));
    ok(L.qs.length === 3 && L.qs.every(q => q.type !== 'open'), w + '3 題自動判分');
    ok(L.qs.some(q => q.d === 3), w + '至少 1 題 d3');
    L.qs.forEach((q, k) => {
      const qw = w + q.id + ' ';
      ok(q.id === 'q' + (k + 1), qw + 'id 要 q' + (k + 1));
      ok([1, 2, 3].includes(q.d) && (!k || q.d >= L.qs[k - 1].d), qw + 'd 1～3、由小到大');
      ok(q.sk == null || SGen.SK.includes(q.sk), qw + 'sk 不合法');
      QK.validate(q).forEach(m => ok(false, qw + m));
      const txt = [q.q, q.why].concat(optT(q), q.items || [], (q.pairs || []).flat()).join('｜');
      BANNED.forEach(b => ok(txt.indexOf(b) < 0, qw + '八年級理化名詞「' + b + '」'));
      if (q.type === 'mc') {
        pos[q.a]++;
        ok(!q.opts.some(SGen.isSvg), qw + '選項不能用 SVG');
        ok(Array.isArray(q.oe) && q.oe.length === q.opts.length && q.oe.every((e, j) => j === q.a ? e == null : !!SGen.E[e]), qw + 'oe 每格合法、正解 null');
        const a = q.opts[q.a]; ok(/\d/.test(a) || !(norm(a).length >= 2 && norm(q.q).indexOf(norm(a)) >= 0), qw + '正解出現在題目裡');
      }
      if (q.type === 'tf') ok(Array.isArray(q.oe) && q.oe.length === 2 && q.oe[q.a ? 0 : 1] == null && SGen.E[q.oe[q.a ? 1 : 0]], qw + 'tf oe');
      const key = L.id + ':' + q.id;
      if (q.sk === 'calc') {
        calcSeen[key] = 1;
        ok(!!CALC[key], qw + '計算題要有 CALC 重算');
        if (CALC[key] && q.type === 'mc') {
          const exp = CALC[key](L), t = q.opts;
          ok(same(exp, t[q.a]), qw + '正解「' + t[q.a] + '」，重算得 ' + exp);
          t.forEach((x, j) => ok(j === q.a || !same(exp, x), qw + '錯選項「' + x + '」也等於正解'));
        }
      }
      others.forEach(o => { const s = dice(q.q + ansT(q), o.q + ansT(o)); nCmp++; if (s > maxSim) maxSim = s; ok(s < 0.6, qw + '和 ' + (o.id || o.q.slice(0, 12)) + ' 太像（' + s.toFixed(2) + '）'); });
    });
  });
});
Object.keys(CALC).forEach(k => ok(calcSeen[k], 'CALC ' + k + ' 指到的不是計算題'));
console.log('正解位置分布 a=0..3：' + pos.join('／') + '；相似度比對 ' + nCmp + ' 對、最高 ' + maxSim.toFixed(2));
console.log('還沒有正式節可比對相似度：' + (notYet.join('、') || '無'));
console.log('g7lit-a: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
