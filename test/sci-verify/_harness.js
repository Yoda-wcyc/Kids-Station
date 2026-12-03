/* test/sci-verify/_harness.js — 國一自然程式題「另一種算法重算」的共用架子（G7_SCIENCE_SPEC §8 S-C 驗收、§9-3）。
   S-C 作者每節寫一個 test/sci-verify/<單元>.js：
     module.exports = { g7a2: { mag: function (v, q) { return v.eye * v.obj + ' 倍'; }, … } };
     v＝程式題出題時放的數（f 回傳 H.Q(…, {v:{…}})），q＝整題；回傳正解：數字（跟正解選項裡的第一個數比）或文字（去空白後要一字不差）。
     寫法要跟 gens 的 f 不一樣（例：f 先選族群數倒推標記數，這裡就照公式正著算），才算「另一種算法」。
   這個檔：載入 mindmap/data/science/g7/ 的每節檔（不含 g7lit-*）、展開 gens（sgen.js）、逐題比對：
     ① 每個 k 都要有對應的 verify 函式；② 每題都有 v；③ 正解選項＝verify 算出來的；④ 錯選項沒有一個也等於它。
   互動題（S.ia）沒有 v 可重算，另走 ia 掛勾：同一個檔再寫
     module.exports.ia = { g7a13: { 'g7a13-s01': function (item) { return true 或 '錯在哪' } } };
     函式只能用 item 和自己檔裡獨立寫的答案重算（不讀資料檔別的欄位當答案）。check() 會：⑤ 每個列出的 id 資料檔都要有；
     ⑥ 函式回 true 才算過；⑦ 有掛勾的節，同 sim 種類的互動題每題都要有掛勾（資料檔多一題也抓得到）。
   用法：node test/sci-verify/_harness.js（MM_ONLY=g7a1,g7a2 只跑那幾節）；mindmap/test/g7-science.test.js 也會呼叫 check()。 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.resolve(__dirname, '..', '..');
const G7 = path.join(SITE, 'mindmap', 'data', 'science', 'g7');
const SGen = require(path.join(SITE, 'mindmap', 'sgen.js'));

const unitNo = f => { const m = /^g7([ab])(\d+)\.js$/.exec(f); return m ? (m[1] === 'a' ? 0 : 100) + +m[2] : -1; };
// 每節檔（g7a1.js…g7b20.js），照冊別、節號排；素養題組 g7lit-*.js 另外載
function files() { return fs.existsSync(G7) ? fs.readdirSync(G7).filter(f => unitNo(f) >= 0).sort((a, b) => unitNo(a) - unitNo(b)) : []; }
function litFiles() { return fs.existsSync(G7) ? fs.readdirSync(G7).filter(f => /^g7lit-[\w-]+\.js$/.test(f)).sort() : []; }
// 在乾淨的沙箱跑資料檔，回 window.DATA_SCIENCE
function load(list) { const ctx = { window: {} }; vm.createContext(ctx); (list || files()).forEach(f => vm.runInContext(fs.readFileSync(path.join(G7, f), 'utf8'), ctx, { filename: f })); return ctx.window.DATA_SCIENCE || { units: [], alts: {} }; }

// 樣本節 g7a1 的 avg（介面凍結版 fixture）：S-C1 交 test/sci-verify/g7a1.js 後以它為準
const FIXTURE = { g7a1: { avg: v => v.xs.reduce((s, x) => s + x, 0) / v.xs.length } };
const mods = () => fs.readdirSync(__dirname).filter(f => /\.js$/.test(f) && f !== '_harness.js').map(f => require(path.join(__dirname, f)));
function verifiers() {
  const V = {};
  mods().forEach(m => Object.keys(m).forEach(uid => { if (uid !== 'ia' && m[uid] && typeof m[uid] === 'object') V[uid] = Object.assign(V[uid] || {}, m[uid]); }));
  Object.keys(FIXTURE).forEach(uid => Object.keys(FIXTURE[uid]).forEach(k => { V[uid] = V[uid] || {}; if (!V[uid][k]) V[uid][k] = FIXTURE[uid][k]; }));
  return V;
}
// 互動題掛勾 { uid: { iaId: fn(item) → true｜訊息 } }
function iaChecks() { const I = {}; mods().forEach(m => Object.keys(m.ia || {}).forEach(uid => { I[uid] = Object.assign(I[uid] || {}, m.ia[uid]); })); return I; }

const num = s => { const m = /-?\d+(?:\.\d+)?/.exec(String(s).replace(/−/g, '-').replace(/,/g, '')); return m ? +m[0] : NaN; };
const same = (exp, text) => typeof exp === 'number' ? Math.abs(num(text) - exp) < 1e-9 : String(exp).replace(/\s/g, '') === String(text).replace(/\s/g, '');
// 逐節逐題比對；only＝要跑的單元 id 陣列（空＝全部）；IA 省略＝iaChecks()。回 { n:比了幾題, nIa:互動題幾題, fail:[訊息] }
function check(S, V, only, IA) {
  const out = { n: 0, nIa: 0, fail: [] }, G = S.gens || {};
  IA = IA || iaChecks();
  Object.keys(IA).filter(uid => !only || !only.length || only.indexOf(uid) >= 0).forEach(uid => {
    const items = (S.ia || {})[uid] || [], C = IA[uid], sims = new Set();
    Object.keys(C).forEach(id => {
      const q = items.find(x => x.id === id);
      if (!q) { out.fail.push(id + '：sci-verify 有互動題掛勾，資料檔沒有這題'); return; }
      sims.add(q.sim); out.nIa++;
      let r; try { r = C[id](q); } catch (e) { r = 'sci-verify 出錯 ' + e.message; }
      if (r !== true) out.fail.push(id + '：' + (r || '互動題掛勾沒回 true'));
    });
    items.forEach(q => { if (sims.has(q.sim) && !C[q.id]) out.fail.push(q.id + '：' + q.sim + ' 互動題沒有 sci-verify 掛勾（test/sci-verify/' + uid + '.js 的 ia）'); });
  });
  Object.keys(G).filter(uid => !only || !only.length || only.indexOf(uid) >= 0).forEach(uid => {
    let qs; try { qs = SGen.build(uid, G[uid]); } catch (e) { out.fail.push(uid + '：' + e.message); return; }
    qs.forEach(q => {
      const k = q.gid.replace(/\d+$/, ''), fn = V[uid] && V[uid][k];
      if (!fn) { out.fail.push(q.id + '：沒有 sci-verify（test/sci-verify/' + uid + '.js 的 ' + uid + '.' + k + '）'); return; }
      if (!q.v) { out.fail.push(q.id + '：沒有 v（出題用的數），sci-verify 沒辦法重算'); return; }
      let exp; try { exp = fn(q.v, q); } catch (e) { out.fail.push(q.id + '：sci-verify 出錯 ' + e.message); return; }
      out.n++;
      const txt = q.opts.map(SGen.optText);
      if (!same(exp, txt[q.a])) out.fail.push(q.id + '：正解選項「' + txt[q.a] + '」，sci-verify 算出 ' + exp + '｜' + q.q);
      txt.forEach((t, i) => { if (i !== q.a && same(exp, t)) out.fail.push(q.id + '：錯選項「' + t + '」也等於正解'); });
    });
  });
  return out;
}

function run(only) {
  const r = check(load(), verifiers(), only);
  r.fail.forEach(m => console.log('✗ ' + m));
  console.log('sci-verify：比對 ' + r.n + ' 題程式題、' + r.nIa + ' 題互動題，' + (r.fail.length ? r.fail.length + ' 個問題' : '全部一致'));
  process.exit(r.fail.length ? 1 : 0);
}

module.exports = { SITE, G7, SGen, files, litFiles, load, verifiers, iaChecks, check, run, FIXTURE };

if (require.main === module) run((process.env.MM_ONLY || '').split(',').map(s => s.trim()).filter(Boolean));
