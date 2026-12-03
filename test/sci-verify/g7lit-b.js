/* test/sci-verify/g7lit-b.js — 七下素養題組（mindmap/data/science/g7/g7lit-b.js，S-L2）的自我檢查。
   素養題組沒有 gens，所以給 _harness.js 的是空物件；直接跑這個檔才做檢查：
     node test/sci-verify/g7lit-b.js
   ① 計算題（帶 v）用另一種算法重算：配子／交配一律「列出所有組合再數」，捉放法用比例式、樣區用總和÷樣區數、能量塔逐層 ÷10；
   ② 格式：g7b1～g7b20 每節 2 組、組 id、3 題 q1～q3、d 由小到大且有 d3、QuizKit.validate、資料區塊 ZhReading.blockErr、資料 150～400 字、
      每組有表或圖、圖表說明寫「示意／整理／出處」、mc 的 oe／sk 合法、選項不用 SVG、正解不出現在題目裡、不出八年級理化名詞、SVG id 不撞；
   ③ 跟已經存在的章節檔（練習題、單元測驗、題組）比二元組相似度 < 0.6（同 mindmap-exam 規則），還沒有章節檔的節列出來。 */
'use strict';
module.exports = {};
if (require.main !== module) return;

const path = require('path');
const HV = require('./_harness.js');
const SITE = HV.SITE, SGen = HV.SGen;
const QK = require(path.join(SITE, 'quizkit.js'));
const ZR = require(path.join(SITE, 'chinese', 'reading-core.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL g7lit-b:', m); } };

// ---------- ① 另一種算法 ----------
const gametes = g => g.split('');                         // 'AO' → ['A','O']（每個配子機率相同）
const cross = (p1, p2) => { const out = []; gametes(p1).forEach(x => gametes(p2).forEach(y => out.push(x + y))); return out; };
const aboType = g => { const s = new Set(g.split('')); return s.has('A') && s.has('B') ? 'AB' : s.has('A') ? 'A' : s.has('B') ? 'B' : 'O'; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const frac = (n, d) => { if (n === 0) return '0'; if (n === d) return '1'; const g = gcd(n, d); return (n / g) + '/' + (d / g); };
const CALC = {
  gamete: v => v.body / 2,
  pairs: v => (v.gamete * 2) / 2,
  expect: v => { const all = cross(v.p1, v.p2); const n = all.filter(g => g.split('').sort().join('') === v.want.split('').sort().join('')).length; return v.total * n / all.length; },
  abo: v => { const all = cross(v.p1, v.p2); return frac(all.filter(g => aboType(g) === v.want).length, all.length); },
  capture: v => v.C / (v.R / v.M),                       // 第二次中有記號的比例＝M/N → N＝C ÷ (R/M)
  quad: v => v.xs.reduce((s, x) => s + x, 0) / v.xs.length * v.area,
  pyr: v => { let e = v.base; for (let i = 1; i < v.level; i++) e /= 10; return e; }
};
const num = s => { const m = /-?\d+(?:\.\d+)?/.exec(String(s)); return m ? +m[0] : NaN; };
const same = (exp, t) => typeof exp === 'number' ? Math.abs(num(t) - exp) < 1e-9 : String(exp) === String(t).replace(/\s/g, '');

// ---------- ② 格式 ----------
const norm = s => String(s || '').replace(/[\s　、，,。．.·・\-－—~～（）()「」『』:：;；!！?？"'“”‘’\/【】\[\]→]/g, '').replace(/臺/g, '台').toLowerCase();
const bigr = s => { s = norm(s); const o = new Set(); for (let i = 0; i < s.length - 1; i++) o.add(s.slice(i, i + 2)); return o; };
const dice = (a, b) => { const A = bigr(a), B = bigr(b); if (!A.size || !B.size) return 0; let n = 0; A.forEach(x => { if (B.has(x)) n++; }); return 2 * n / (A.size + B.size); };
const ansT = q => q.type === 'mc' ? SGen.optText(q.opts[q.a]) : q.type === 'tf' ? String(q.a) : q.type === 'order' ? q.items.join('') : (q.pairs || []).map(p => p.join('')).join('');
const BANNED = ['莫耳', '加速度', '歐姆', '電阻', '氧化還原', '原子序', '比熱', '化學反應式', '牛頓第'];

const L = HV.load(['g7lit-b.js']).lit || {};
const UIDS = Array.from({ length: 20 }, (_, i) => 'g7b' + (i + 1));
ok(JSON.stringify(Object.keys(L)) === JSON.stringify(UIDS), '只放 g7b1～g7b20：' + Object.keys(L));
const svgIds = {}, pos = [0, 0, 0, 0], dcnt = [0, 0, 0, 0];
let nCalc = 0;
UIDS.forEach(uid => {
  const sets = L[uid] || [];
  ok(sets.length === 2, uid + ' 2 組：' + sets.length);
  sets.forEach((st, i) => {
    const w = st.id + '：';
    ok(st.id === uid + '-L' + (i + 1), w + 'id 要 ' + uid + '-L' + (i + 1));
    ok(typeof st.title === 'string' && st.title.trim(), w + '沒有標題');
    st.body.forEach((b, j) => { const m = ZR.blockErr(b); ok(!m, w + 'body[' + j + '] ' + m); });
    const wc = ZR.wordCount(st); ok(wc >= 150 && wc <= 400, w + '資料字數 ' + wc + '，要 150～400');
    const figs = st.body.filter(b => b && (b.table || b.svg));
    ok(figs.length >= 1, w + '情境要有表或圖');
    figs.forEach(b => ok(/示意|整理|出處/.test(b.table ? b.table.cap : b.cap), w + '圖表說明要寫「數據為示意」或出處：' + (b.table ? b.table.cap : b.cap)));
    figs.filter(b => b.svg).forEach(b => {
      ok(/role="img"/.test(b.svg) && /aria-label="[^"]+"/.test(b.svg), w + 'SVG 要 role="img"＋aria-label');
      [...b.svg.matchAll(/\sid="([^"]+)"/g)].forEach(m => { ok(!svgIds[m[1]], w + 'SVG id 撞了 ' + m[1]); svgIds[m[1]] = 1; });
    });
    ok(st.qs.length === 3 && st.qs.some(q => q.d === 3), w + '3 題、至少 1 題 d3');
    st.qs.forEach((q, k) => {
      const t = w + q.id + ' ';
      ok(q.id === 'q' + (k + 1), t + 'id 要 q' + (k + 1));
      ok([1, 2, 3].includes(q.d) && (!k || q.d >= st.qs[k - 1].d), t + 'd 1～3 且由小到大');
      dcnt[q.d]++;
      QK.validate(q).forEach(m => ok(false, t + m));
      ok(q.sk == null || SGen.SK.includes(q.sk), t + 'sk 不合法 ' + q.sk);
      ok(q.exp == null || q.exp === 1, t + 'exp 只能 1');
      if (q.type === 'mc') {
        pos[q.a]++;
        ok(!q.opts.some(SGen.isSvg), t + '素養題組選項不能用 SVG');
        ok(Array.isArray(q.oe) && q.oe.length === q.opts.length && q.oe.every((e, x) => x === q.a ? e == null : !!SGen.E[e]), t + 'oe 每個錯選項一個合法代碼、正解 null');
        const a = q.opts[q.a];
        ok(/\d/.test(a) || !(norm(a).length >= 2 && norm(q.q).indexOf(norm(a)) >= 0), t + '正解「' + a + '」出現在題目裡');
      }
      if (q.type === 'tf') ok(Array.isArray(q.oe) && q.oe.length === 2 && q.oe[q.a ? 0 : 1] == null && SGen.E[q.oe[q.a ? 1 : 0]], t + 'tf 的 oe＝[選對, 選錯]');
      const txt = [q.q, q.why].concat(q.opts || [], q.items || [], (q.pairs || []).flat()).join('｜');
      BANNED.forEach(b => ok(txt.indexOf(b) < 0, t + '出現八年級理化名詞 ' + b));
      if (q.v) {
        const fn = CALC[q.v.k]; ok(!!fn, t + '沒有重算方法 ' + q.v.k);
        if (fn) {
          nCalc++; const exp = fn(q.v);
          ok(same(exp, q.opts[q.a]), t + '正解「' + q.opts[q.a] + '」，重算得 ' + exp);
          q.opts.forEach((o, x) => ok(x === q.a || !same(exp, o), t + '錯選項「' + o + '」也等於正解'));
        }
      }
    });
  });
});

// ---------- ③ 跟章節檔比相似度 ----------
const have = HV.files().map(f => f.replace(/\.js$/, ''));
const D = HV.load(HV.files());
const missing = [];
let nCmp = 0, maxS = 0;
UIDS.forEach(uid => {
  const u = D.units.find(x => x.id === uid);
  if (!u) { missing.push(uid); return; }
  const E = (D.exam || {})[uid] || {};
  const others = (u.quiz || []).concat(E.qs || [], E.grp ? E.grp.qs : []);
  (L[uid] || []).forEach(st => st.qs.forEach(q => others.forEach(o => {
    nCmp++; const s = dice(q.q + ansT(q), o.q + ansT(o)); maxS = Math.max(maxS, s);
    ok(norm(q.q) !== norm(o.q) && s < 0.6, st.id + ':' + q.id + ' 和 ' + (o.id || o.q.slice(0, 12)) + ' 太像（' + s.toFixed(2) + '）');
  })));
});

console.log('正解位置（mc）A/B/C/D：' + pos.join('/') + '｜難度 d1/d2/d3：' + dcnt.slice(1).join('/') + '｜計算題重算 ' + nCalc + ' 題');
console.log('相似度：比了 ' + nCmp + ' 對，最高 ' + maxS.toFixed(2) + '｜還沒有章節檔、沒比到：' + (missing.length ? missing.join(',') : '無') + '（資料夾現有 ' + have.join(',') + '）');
console.log('g7lit-b: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
