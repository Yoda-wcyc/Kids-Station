// node test/exam.test.js [網站資料夾] — 📝 段考複習（12-10b，exam.js／exam.html）
// - 範圍：三座島各列哪些科、冊（五六年級島＝五上～六下、國一島＝七上七下、國二島＝八上八下）、每個單元都在這座島（KidsGrades.only）；五六年級國語＝語文能力 7 單元（chinese/g5/data，2026-12-13），國一國二島沒有
// - 題庫：每個列出來的單元都出得了題（≥ 5 題、id 唯一、題目 id 的島＝這座島）；只用現有題庫（各科 host 頁真的有載那些 script）
// - 數學：每一題用 test/mg-verify/<單元>.js 的另一種算法驗算答案（同 math-grade.test.js），照畫面的輸入方式填正解會判對
// - 判分：正解對、錯的選項錯、沒作答錯（每一題）
// - 選項洗牌（12-10e）：題庫正解多半放第 0 個 → 抽 200 題（三個以上選項），正解在畫面第 0 個的 < 40%；畫面上正解那格的字＝題庫的正解（答案跟著選項走）
// - 抽題 100 次／島：只出勾選單元的題、題數正確、各單元差最多 1 題、不連續出同一個單元、不重複
// - 錯題本：各科照現有格式寫（數學 mg:、英文 ke_mistakes、社會自然 mk、國一社會 s7:、地理、國文 jc:）；不記每日清單、學習幣、單元完成；只寫 kids_exam_pick＋錯題
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; if (fail < 60) console.error('FAIL exam:', m); } };
const read = f => fs.readFileSync(path.join(SITE, f), 'utf8');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MCOF = { english: 1, s7: 1, geo: 1, social: 1, science: 1, science7: 1, c5: 1 };   // 用 mcOf 的題庫（數學 MG.optOrder、國文 JC.shuffle 本來就洗）
const EX0 = require(path.join(SITE, 'exam.js'));

// ---------- 載一座島（跟 exam.html 一樣：英文資料＋engine、年級登記檔、錯題本、課程目錄；再照各科 host 頁載題庫） ----------
function mkLS() { const s = {}; return { s, getItem: k => (k in s ? s[k] : null), setItem: (k, v) => { s[k] = String(v); }, removeItem: k => { delete s[k]; }, key: i => Object.keys(s)[i] || null, get length() { return Object.keys(s).length; } }; }
function island(isl) {
  const ctx = { console, Date, Math, JSON, setTimeout, clearTimeout, localStorage: mkLS() }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const done = new Set(), run = f => { f = f.split('?')[0]; if (done.has(f)) return; done.add(f); vm.runInContext(read(f), ctx, { filename: f }); };
  const html = read('exam.html'), list = [...html.matchAll(/<script\b[^>]*\bsrc="([^"?]+)/g)].map(m => m[1]);
  list.filter(f => !/^(nocopy|kids-auth|syncauto|sync|kids-done|migrate\/banner|exam)\.js$/.test(f)).forEach(run);   // 瀏覽器專用的不載；exam.js 最後
  run('exam.js');
  return { ctx, run };
}
function loadKinds(I, units) {
  const EX = I.ctx.KidsExam, by = {};
  units.forEach(u => (by[u.kind] = by[u.kind] || []).push(u.uid));
  Object.keys(by).forEach(k => {
    const S = EX.SRC[k]; if (!S) return;
    const ls = !S.host ? null : EX.hostScripts(read(S.host), S.host, S.re).filter(p => !S.keep || S.keep(p.split('?')[0], by[k]));
    if (ls) { ok(ls.length > 0, k + '：' + S.host + ' 有載題庫 script ' + ls.length); ls.forEach(I.run); }
    if (S.unitFile) by[k].forEach(u => { const f = S.unitFile(u, I.ctx); ok(f && fs.existsSync(path.join(SITE, f)), k + ' ' + u + ' 單元資料檔 ' + f); if (f) I.run(f); });
  });
}

const WANT = { g5: { subj: 'chinese,math,english,social,science,geo', books: /^(語文能力（五年級，不分版本）|五上|五下|六上|六下|地圖技能|臺灣篇|世界篇)$/ }, g7: { subj: 'jc,math,english,social,science', books: /^七[上下]/ }, g8: { subj: 'jc,math,english', books: /^八[上下]/ } };
const STORE = { math: 'math', english: 'english', social: 'social', science: 'science', science7: 'science', s7: 'social', geo: 'geo', jc: 'chinese', c5: 'chinese' };
const C5 = 'c5zy,c5zx,c5cy,c5ch,c5jx,c5xc,c5yd';
const MG_ROOT = path.join(SITE, 'test', 'mg-verify');
const summary = {};
Object.keys(WANT).forEach(isl => {
  const I = island(isl), W = I.ctx, EX = W.KidsExam, KG = W.KidsGrades, KC = W.KidsCompletion;
  ok(KG && KC && EX && W.KE && W.DATA_TEXTBOOK.length > 40, isl + '：載得起來');
  const R = EX.ranges(KC.catalog({ textbook: W.DATA_TEXTBOOK }), KG.only, isl, k => k === (isl === 'g5' ? 'mg:g5a2' : isl === 'g7' ? 'mg:g7a2' : 'tb:en-g8a-u2'));
  // 範圍
  ok(R.subjects.map(s => s.k).join() === WANT[isl].subj, isl + '：科目 ' + R.subjects.map(s => s.k));
  ok(R.subjects.every(s => s.books.length && s.books.every(b => WANT[isl].books.test(b.name) && b.units.length)), isl + '：冊別 ' + R.subjects.map(s => s.k + ':' + s.books.map(b => b.name).join('/')).join(' '));
  const all = EX.allUnits(R);
  ok(all.every(u => KG.only([u.key], x => x, { subject: R.subjects.find(s => s.books.some(b => b.units.includes(u))).k, island: isl }).length === 1), isl + '：每個單元都在這座島');
  ok(new Set(all.map(u => u.key)).size === all.length, isl + '：單元不重複');
  ok(all.filter(u => u.kind === 'c5').map(u => u.key).join() === (isl === 'g5' ? C5 : ''), isl + '：國語語文能力 7 單元只在五六年級島');
  const lk = all.filter(u => u.locked);
  ok(lk.length === 1 && EX.defaults(R, []).length === 0 && EX.defaults(R, [lk[0].key]).length === 0, isl + '：第一次打開都不勾；家長鎖住的照列、不會自己勾');
  ok(EX.defaults(R, [all[3].key, 'mg:nope', lk[0].key]).join() === all[3].key, isl + '：上次選的（還在、沒鎖）優先');
  if (isl === 'g5') { const m = R.subjects.find(s => s.k === 'math'); ok(m.books.map(b => b.name).join() === '五上,五下,六上,六下' && m.books[0].units.length === 10, 'g5 數學五上～六下、五上 10 單元'); }
  if (isl === 'g7') ok(R.subjects.find(s => s.k === 'math').books.map(b => b.name).join() === '七上,七下', 'g7 數學七上、七下');
  // 題庫
  loadKinds(I, all);
  const pools = {}; let tot = 0;
  all.forEach(u => {
    const p = EX.pool(W, u); pools[u.key] = p; tot += p.length;
    ok(p.length >= 5, isl + ' ' + u.key + '：題庫 ' + p.length + ' 題（≥5）');
    ok(new Set(p.map(q => q.id)).size === p.length, isl + ' ' + u.key + '：題目 id 不重複');
    ok(p.every(q => KG.only([q.id], null, { subject: STORE[q.kind], island: isl }).length === 1), isl + ' ' + u.key + '：錯題 id 帶得出這座島');
    ok(p.every(q => q.key === u.key && /^(mc|num|frac|text|ex)$/.test(q.type) && q.stem && !/undefined|NaN|\[object/.test(q.stem.replace(/<svg[\s\S]*?<\/svg>/g, '') + (q.opts || []).join())), isl + ' ' + u.key + '：題目格式');
  });
  summary[isl] = { units: all.length, questions: tot, by: R.subjects.map(s => s.k + ' ' + s.books.reduce((n, b) => n + b.units.length, 0)).join('、') };
  // 出卷模式（12-16，paper-core.js）：pool(W, u, {forPaper:true}) 是段考的超集——段考出的每一題出卷模式都有，拿掉 cat、ext，選項換回題庫順序後一模一樣；段考的題沒有 cat
  //   同一個 rand＝同樣的選項順序（考卷、答案卷、線上作答三邊一樣）。段考模式逐字沒變另外用改之前的 exam.js 比過（12-16 U1，301 個單元 18235 題 0 差異）
  {
    const ser = q => JSON.stringify(q, (k, v) => (k === 'unit' || k === 'text') && v && typeof v === 'object' ? '[obj]' : v);
    const norm = (q, keys) => { const o = {}; keys.forEach(k => { o[k] = q[k]; }); if (Array.isArray(q.ord)) { o.opts = q.ord.map((_, i) => q.opts[q.ord.indexOf(i)]); delete o.ord; } return ser(o); };   // 只比段考那題有的欄位（出卷另外加的 cat、grp、ext… 不比）
    let nP = 0, nE = 0; const cats = {};
    all.forEach(u => {
      const pp = EX.pool(W, u, { forPaper: true, rand: EX.seeded('pp|' + u.key) }), by = new Map(pp.map(q => [q.id, q]));
      nP += pp.length; nE += pools[u.key].length; pp.forEach(q => { cats[q.cat] = (cats[q.cat] || 0) + 1; });
      ok(pools[u.key].every(q => !('cat' in q) && by.has(q.id) && norm(by.get(q.id), Object.keys(q)) === norm(q, Object.keys(q))), isl + ' ' + u.key + '：出卷模式包含段考的每一題、內容一樣；段考的題沒有 cat');
      ok(pp.every(q => /^(listen|mc|tf|fill|calc|multi|write|group|match)$/.test(q.cat) && (q.cat !== 'listen' || (q.say && q.parts)) && (q.cat !== 'group' || (q.grp && q.ctx))) && new Set(pp.map(q => q.id)).size === pp.length, isl + ' ' + u.key + '：出卷模式每題有 cat、聽力有 say／parts、題組有 grp／ctx、id 不重複');
      if (/^(english|math|s7|social|science7)$/.test(u.kind) && u.key.length % 3 === 0) ok(ser(EX.pool(W, u, { forPaper: true, rand: EX.seeded('pp|' + u.key) })) === ser(pp), isl + ' ' + u.key + '：同一個 rand＝同樣的題目和選項順序');
    });
    ok(nP > nE, `${isl}：出卷模式 ${nP} 題 > 段考 ${nE} 題 ` + JSON.stringify(cats));
    ok(typeof EX.loadFor === 'function' && EX.loadBad() === false, 'EX.loadFor 匯出（paper/ 各頁共用）');
  }
  // 判分＋數學驗算
  const H = W.MG && W.MG.H, VC = {};
  all.forEach(u => pools[u.key].forEach(q => {
    const t = isl + ' ' + q.id;
    let right;
    if (q.type === 'mc') right = q.ord.indexOf(q.kind === 'math' ? q.raw.a : q.kind === 'english' ? q.raw.options.indexOf(q.raw.answer) : q.a);
    else if (q.type === 'text') right = q.raw.answer;
    else if (q.type === 'ex') right = q.raw.sol && !q.raw.a.length ? ['無解'] : q.raw.sol && q.raw.a.length === 1 ? [q.raw.a[0], '重根'] : q.raw.a.map(String);   // 國二、國三的算式格（國三的段考檢查在 test/j23-math.test.js）
    else if (q.type === 'num') right = H.toDec(q.raw.a) || q.raw.a[0] + '/' + q.raw.a[1];
    else { const r = H.R(q.raw.a); if (q.raw.mixed && r[0] > r[1]) { const w = Math.floor(r[0] / r[1]); right = { w: String(w), n: String(r[0] - w * r[1]), d: String(r[1]) }; } else right = r[1] === 1 ? { w: String(r[0]) } : { n: String(r[0]), d: String(r[1]) }; }
    ok(EX.judge(W, q, right).ok, t + '：照正解作答判對 ' + JSON.stringify(right));
    ok(!EX.judge(W, q, null).ok, t + '：沒作答判錯');
    if (q.type === 'mc') ok(!EX.judge(W, q, (right + 1) % q.opts.length).ok, t + '：別的選項判錯');
    ok(EX.judge(W, q, right).ans, t + '：有正解文字');
    if (q.kind !== 'math' || /^g[89]/.test(q.raw.u)) return;   // 國二、國三的驗算在 test/mg-check.js（test/j23-math.test.js 會跑）
    const uid = q.raw.u, V0 = VC[uid] || (VC[uid] = require(path.join(MG_ROOT, uid + '.js')));
    const AV = Object.assign({}, ...fs.readdirSync(MG_ROOT).filter(f => /^g7w-/.test(f)).map(f => require(path.join(MG_ROOT, f))));
    const vf = V0[q.raw.k] || V0[uid + '-' + q.raw.k] || AV[uid + '-' + q.raw.k] || AV[q.raw.k] || V0[q.raw.id] || AV[q.raw.id];
    ok(typeof vf === 'function', t + '：有 mg-verify 驗算');
    if (typeof vf !== 'function') return;
    const exp = vf(q.raw.v, q.raw);
    if (q.raw.t === 'num') ok(exp != null && H.isR(exp) && H.eq(exp, q.raw.a), t + '：mg-verify 驗算答案 ' + JSON.stringify(q.raw.a) + ' vs ' + JSON.stringify(exp));
    else { const hit = q.raw.ov.map((x, i) => (H.same(x, exp) ? i : -1)).filter(i => i >= 0); ok(hit.length === 1 && hit[0] === q.raw.a, t + '：mg-verify 只有一個正解而且是它'); }
  }));
  // 選項洗牌：抽 200 題（三個以上選項）看正解在畫面第幾個；答案跟著選項走
  const mcs = [].concat(...all.map(u => pools[u.key])).filter(q => q.type === 'mc' && MCOF[q.kind]);
  mcs.forEach(q => {
    const raw = q.raw, want = q.kind === 'english' ? raw.answer : raw.type === 'tf' ? (raw.a ? '⭕ 對' : '❌ 錯') : raw.opts[raw.a], src = q.kind === 'english' ? raw.options : raw.type === 'tf' ? ['⭕ 對', '❌ 錯'] : raw.opts;
    ok(q.opts[q.ord.indexOf(q.kind === 'english' ? raw.options.indexOf(raw.answer) : q.a)] === esc(want) && q.opts.slice().sort().join('') === src.map(esc).sort().join(''), isl + ' ' + q.id + '：洗牌後畫面上正解那格＝題庫正解、選項沒少');
  });
  summary[isl].at0 = {};
  Object.keys(MCOF).forEach(kind => {   // 每一種題庫各抽 200 題（不到 200 就全部；少於 30 題不算）
    const many = mcs.filter(q => q.kind === kind && q.opts.length > 2); if (many.length < 30) return;
    const smp = EX.shuffle(many, EX.seeded('ord|' + isl + kind)).slice(0, 200);
    const at0 = smp.filter(q => q.ord.indexOf(q.kind === 'english' ? q.raw.options.indexOf(q.raw.answer) : q.a) === 0).length;
    ok(at0 / smp.length < 0.4, `${isl} ${kind}：選項有洗牌（抽 ${smp.length} 題，正解在第 0 個 ${at0} 題 < 40%）`);
    summary[isl].at0[kind] = at0 + '/' + smp.length;
  });
  // 接著寫（12-13）：存檔只有 id、選項順序、作答；重新載入（另一份題庫）組得回同一份卷子，選項字一樣、判分一樣；壞檔不會壞
  {
    const I2 = island(isl); loadKinds(I2, all); const W2 = I2.ctx, EX2 = W2.KidsExam, pool2 = {}; all.forEach(u => { pool2[u.key] = EX2.pool(W2, u); });
    const qs = [].concat(...all.map(u => EX.shuffle(pools[u.key], EX.seeded(u.key)).slice(0, 20))), ans = qs.map((q, i) => (i % 5 === 4 ? null : q.type === 'mc' ? i % q.opts.length : q.type === 'frac' ? { n: '1', d: '2' } : q.type === 'ex' ? ['12'] : '12'));
    const s = JSON.parse(JSON.stringify(EX.pack(isl, { qs, ans, i: 7, n: 40, end: 123, names: Object.fromEntries(all.map(u => [u.key, u])) })));
    const P = EX2.unpack(s, isl, pool2);
    ok(P && P.qs.length === qs.length && P.i === 7 && P.end === 123 && P.n === 40 && !P.done, isl + '：接回整份卷子 ' + (P && P.qs.length) + '/' + qs.length);
    if (P) qs.forEach((q, i) => ok(P.qs[i].id === q.id && P.qs[i].stem === q.stem && JSON.stringify(P.qs[i].opts) === JSON.stringify(q.opts) && JSON.stringify(P.ans[i]) === JSON.stringify(ans[i]) && EX2.judge(W2, P.qs[i], P.ans[i]).ok === EX.judge(W, q, ans[i]).ok, isl + ' ' + q.id + '：接回來題目、選項、作答、對錯都一樣'));
    ok(JSON.stringify(s).indexOf(qs[0].stem) < 0, isl + '：存檔不含題目字');
    const cut = EX2.unpack(Object.assign({}, s, { qs: [['mg:nope', 'x', 0], [s.qs[0][0], 'no-such-id', 0]].concat(s.qs.slice(0, 3)), ans: [1, 1].concat(s.ans.slice(0, 3)), i: 3 }), isl, pool2);
    ok(cut && cut.qs.length === 3 && cut.i === 1 && cut.n === 0, isl + '：找不到的題丟掉、其他留著');
    [null, 5, 'x', [], {}, { isl }, { isl, qs: [null, 3], ans: [] }, { isl: 'zz', qs: s.qs, ans: s.ans }].forEach(b => ok(EX2.unpack(b, isl, pool2) === null, isl + '：壞掉的存檔＝null ' + JSON.stringify(b).slice(0, 30)));
    const mi = qs.findIndex(q => q.type === 'mc'); ok(EX2.unpack({ isl, qs: [[qs[mi].key, qs[mi].id, [0, 0, 9]]], ans: [1] }, isl, pool2).ans[0] === null, isl + '：選項順序對不上＝這題當沒寫');
  }
  // 延伸題（12-13，math/grade 的 ext:true）不進段考複習：題庫沒有、只勾有延伸題的三個單元抽 300 次也沒有
  if (isl === 'g5') {
    const ek = ['mg:g5a2', 'mg:g5a3', 'mg:g5a5'], ep = {}, er = EX.seeded('ext'); ek.forEach(k => { ep[k] = pools[k]; });
    const isExt = q => q.raw.ext || /^g5a(2-gcd3\d|3-lcm3\d|5-polyang)/.test(q.raw.id);
    ok(ek.every(k => W.MG.bank(k.slice(3)).some(q => q.ext)), '五上三個單元的練習題庫有延伸題');
    for (let r = 0; r < 300; r++) ok(!EX.build(ep, EX.NS[r % 3], er).some(isExt), '段考複習 #' + r + ' 不出延伸題');
  }
  // 抽題 100 次
  const rand = EX.seeded('t|' + isl);
  for (let r = 0; r < 100; r++) {
    const k = 1 + Math.floor(rand() * Math.min(8, all.length)), sel = EX.shuffle(all.filter(u => !pools[u.key].some(q => q.grp)), rand).slice(0, k), n = EX.NS[r % 3];
    const ps = {}; sel.forEach(u => { ps[u.key] = pools[u.key]; });
    const paper = EX.build(ps, n, rand), keys = new Set(sel.map(u => u.key)), cnt = {};
    const cap = sel.reduce((s, u) => s + pools[u.key].length, 0);
    paper.forEach(q => { cnt[q.key] = (cnt[q.key] || 0) + 1; });
    const cs = Object.values(cnt), full = sel.filter(u => (cnt[u.key] || 0) < pools[u.key].length).map(u => cnt[u.key] || 0);
    ok(paper.length === Math.min(n, cap), `${isl} #${r}：題數 ${paper.length}／${n}`);
    ok(paper.every(q => keys.has(q.key)), `${isl} #${r}：只出勾選單元的題`);
    ok(new Set(paper.map(q => q.id)).size === paper.length, `${isl} #${r}：不重複`);
    ok(!full.length || Math.max(...full) - Math.min(...full) <= 1, `${isl} #${r}：各單元平均（差 ≤1）` + JSON.stringify(cnt));
    ok(k < 2 || Math.max(...cs) > Math.ceil(paper.length / 2) || paper.every((q, i) => !i || paper[i - 1].key !== q.key), `${isl} #${r}：不連續出同一個單元`);
    ok(k > n || sel.every(u => cnt[u.key] >= 1), `${isl} #${r}：每個勾的單元都有出到`);
  }
  // 錯題本：每一種題庫各寫一題錯、一題對
  const kinds = {};
  all.forEach(u => pools[u.key].forEach(q => { if (!kinds[q.kind]) kinds[q.kind] = q; }));
  W.localStorage.s.kids_daily = 'X'; W.localStorage.s.kids_done = '{}';
  Object.values(kinds).forEach(q => {
    const wrong = q.type === 'mc' ? (q.ord.indexOf(q.kind === 'math' ? q.raw.a : q.kind === 'english' ? q.raw.options.indexOf(q.raw.answer) : q.a) + 1) % q.opts.length : q.type === 'frac' ? { n: '1', d: '997' } : 'zzz999';
    const res = EX.judge(W, q, wrong); ok(!res.ok, q.kind + '：錯的答案判錯');
    const r = EX.mistake(W, q, false, res);
    ok(r === 'added', q.kind + '：答錯寫進錯題本 ' + r);
    if (q.kind === 'english') { const m = JSON.parse(W.localStorage.getItem('ke_mistakes'))[q.id]; ok(m && m.c === 0 && m.w === 1 && m.t && m.u, 'english：ke_mistakes 同 app.js 格式'); }
    else {
      const b = W.KidsMistakes.loadAll()[STORE[q.kind]] || {}, e = b[q.id];
      ok(e && e.c === 0 && e.w === 1, q.kind + '：kids_mistakes.' + STORE[q.kind] + ' 有 ' + q.id);
      const p = (e && e.p) || {};
      ok(q.kind === 'math' ? p.type === 'grade' && p.qid === q.raw.id && W.MG.fromMistake(p) === q.raw
        : q.kind === 's7' ? p.ty === 's7' && /^七[上下]$/.test(p.b)
        : q.kind === 'geo' ? p.ty === 'mc' && p.s
        : q.kind === 'c5' ? JSON.stringify(p) === '{}'
        : q.kind === 'jc' ? p.a === q.unit.id && p.q === q.raw.id
        : !!(p.u && p.s && p.a && (q.kind !== 'science7' || (/^七[上下]$/.test(p.b) && p.e))), q.kind + '：p 照那一科的格式 ' + JSON.stringify(p));
    }
    ok(EX.mistake(W, q, true, EX.judge(W, q, null)) === (/^(social|science)$/.test(STORE[q.kind]) ? null : 'counted'), q.kind + '：在錯題本裡答對會往畢業走（社會自然隔天複習：今天答對不算）');
  });
  const keys = Object.keys(W.localStorage.s).sort();
  ok(keys.every(k => /^(kids_mistakes|ke_mistakes|kids_daily|kids_done)$/.test(k)) && W.localStorage.s.kids_daily === 'X' && W.localStorage.s.kids_done === '{}', isl + '：只寫錯題本（每日清單、單元完成沒動）' + keys);
});

// ---------- 12-13 修正：單位、提醒、英文同一句 ----------
{
  const I = island('g5'), W = I.ctx, EX = W.KidsExam, us = EX.allUnits(EX.ranges(W.KidsCompletion.catalog({ textbook: W.DATA_TEXTBOOK }), W.KidsGrades.only, 'g5')).filter(u => /^(mg:g5a|tb:hanlin-5-u)/.test(u.key)); loadKinds(I, us);
  const math = [].concat(...us.filter(u => u.kind === 'math').map(u => EX.pool(W, u))), H = W.MG.H; let n = 0;
  math.filter(q => q.type === 'num').forEach(q => {
    const v = H.toDec(q.raw.a) || q.raw.a[0] + '/' + q.raw.a[1], s = q.raw.suf || '';
    ok([v + s, v + ' ' + s, '=' + v, '＝ ' + v + s + '。', v + '。'].every(x => EX.judge(W, q, x).ok), q.id + '：單位、=、句尾。一起打也算對 ' + v + s);
    const wide = x => x.replace(/[!-~]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xfee0)); ok([v + wide(s), wide(v + s), v + '.', v + s + '.'].every(x => EX.judge(W, q, x).ok), q.id + '：全形單位、句尾半形句點也算對 ' + wide(v + s));
    if (s) { n++; ok(!EX.judge(W, q, v + (s === '公尺' ? '公分' : '公尺')).ok && !EX.judge(W, q, '997' + s).ok && !EX.judge(W, q, s).ok, q.id + '：單位不同、數字不對、只有單位照舊判錯'); }
    ok(!W.MG.grade(q.raw, v + '公里x').ok, q.id + '：MG.grade 沒改');
  });
  ok(n > 100, '五上有單位的填答題 ' + n + ' 題都驗過');
  ok(EX.numIn('４３％', '%') === '43' && EX.numIn('43％', '%') === '43' && EX.numIn('5.', '') === '5' && EX.numIn('5.2', '') === '5.2' && EX.numIn('5.2公分.', '公分') === '5.2' && EX.numIn('43％', '公分') === '43%', 'numIn：全形、句點；小數不受影響；單位不同不去掉');
  const fr = math.find(q => q.type === 'frac' && q.raw.simp && !q.raw.mixed), r = H.R(fr.raw.a);
  const half = EX.judge(W, fr, { n: String(r[0] * 2), d: String(r[1] * 2) }); ok(!half.ok && /約分/.test(half.msg || ''), '沒約分：帶出「還可以再約分」 ' + half.msg);
  ok(!EX.judge(W, fr, { n: '1', d: '997' }).msg, '一般答錯不加空話');
  { const M2 = Object.assign({}, W, { console: { error() { } }, MG: Object.assign({}, W.MG, { grade() { throw new Error('bad'); } }) }); ok(EX.judge(M2, fr, { n: '1', d: '997' }).ok === false, '題庫提醒寫壞（MG.grade 丟例外）＝算答錯，不會整份交不出去'); }
  const rd = EX.seeded('en');
  us.filter(u => u.kind === 'english').forEach(u => {
    const p = EX.pool(W, u), sent = new Set(p.map(q => q.raw.speakText)).size;
    for (let i = 0; i < 30; i++) [20, 30, 40].forEach(k => { const x = EX.build({ [u.key]: p }, k, rd), d = new Set(x.map(q => q.raw.speakText)).size; ok(d === Math.min(sent, x.length), `${u.key} ${k} 題：同一句先只出一題 ${d}／${sent} 句`); });
  });
}

// ---------- 12-13 社會、自然改過字的題目（S.qid）：id 跟 mindmap.js qHash 一樣，錯題重練才接得上 ----------
{
  const I = island('g5'), W = I.ctx, EX = W.KidsExam, us = EX.allUnits(EX.ranges(W.KidsCompletion.catalog({ textbook: W.DATA_TEXTBOOK }), W.KidsGrades.only, 'g5')).filter(u => /^(social|science)$/.test(u.kind)); loadKinds(I, us);
  ok(/function qHash\(s\)\{ var K = KMx\(\); return \(D\.qid \|\| \{\}\)\[s\] \|\| \(K \? K\.hash\(s\)/.test(read('mindmap/mindmap.js')), 'mindmap.js qHash 的算法沒變（變了這裡和 exam.js mmPool 要一起改）');
  let n = 0;
  us.forEach(u => {
    const qid = (u.kind === 'social' ? W.DATA_SOCIAL : W.DATA_SCIENCE).qid, p = EX.pool(W, u);
    p.filter(q => q.it.src === 'q').forEach(q => ok(q.id === u.uid + '|q|' + (qid[q.raw.q] || W.KidsMistakes.hash(q.raw.q)), u.key + '：id 跟錯題重練算的一樣 ' + q.raw.q));
    p.filter(q => qid[q.raw.q]).forEach(q => {
      n++; EX.mistake(W, q, false, {}); const e = W.KidsMistakes.list(u.subj).filter(x => x.id === q.id);
      ok(e.length === 1 && e[0].id.endsWith('|q|' + qid[q.raw.q]), '答錯存成原本的 id ' + q.raw.q);
      const all = W.KidsMistakes.loadAll(); all[u.subj][q.id].due = 0; W.localStorage.setItem('kids_mistakes', JSON.stringify(all));
      ok(EX.mistake(W, q, true, {}) === 'counted', '到期在段考答對＝同一筆往畢業走 ' + q.raw.q);
      const k = EX.unpack(JSON.parse(JSON.stringify(EX.pack('g5', { n: 20, i: 0, end: 0, names: { [u.key]: u }, qs: [q], ans: [0] }))), 'g5', { [u.key]: EX.pool(W, u) });
      ok(k && k.qs[0].id === q.id, '接著寫還原回同一個 id');
    });
  });
  ok(n === 9, '改過字的 10 題裡，段考出得了的 9 題（另 1 題是排順序）都驗過 ' + n);
}

// ---------- 五年級國語「語文能力」（2026-12-13）：資料格式、同一篇排在一起、錯題只存 id 由題庫補字、只在五六年級島 ----------
{
  const I = island('g5'), W = I.ctx, EX = W.KidsExam, C = W.KidsMistakes._core, H = require(path.join(SITE, 'mistakes-hub.js')), KG = W.KidsGrades;
  const us = EX.allUnits(EX.ranges([], null, 'g5')).filter(u => u.kind === 'c5');
  ok(us.every(u => u.href === 'exam.html?u=' + u.key), 'c5：去練連結＝段考複習只勾那個單元');
  const live0 = C.liveList({ 'c5yd-01': { c: 0, w: 1, t: 1, u: 1, p: {} } }); ok(live0.length === 1 && live0[0].p.t === '語文能力・短文閱讀' && live0[0].p.s === '', 'c5：題庫還沒載＝只有單元名，不壞');
  loadKinds(I, us);
  const pools = {};
  us.forEach(u => {
    const D = W.DATA_C5[u.uid]; pools[u.key] = EX.pool(W, u);
    ok(D.id === u.uid && pools[u.key].length === D.questions.length, 'c5 ' + u.uid + '：每一題都出得了');
    ok(!/"src"|https?:/.test(read('chinese/g5/data/' + u.uid + '.js')), 'c5 ' + u.uid + '：查證網址沒帶進網站');
    D.questions.forEach(q => ok(q.id.indexOf(u.uid + '-') === 0 && C.c5Unit(q.id) === u.uid && q.q && q.why && (q.type === 'tf' ? typeof q.a === 'boolean' : q.type === 'mc' && q.opts.length === 4 && new Set(q.opts).size === 4 && q.opts[q.a]) && (!q.pid || D.passages.some(p => p.pid === q.pid && p.title && p.text)), 'c5 ' + q.id + '：題目格式'));
    ok(D.passages.every(p => D.questions.some(q => q.pid === p.pid)), 'c5 ' + u.uid + '：每篇短文都有題目');
  });
  const yd = pools.c5yd.filter(q => q.grp); ok(yd.length > 0 && yd.every(q => /<details class="ex-ctx" open>/.test(q.ctx)), 'c5：短文題帶短文');
  const rand = EX.seeded('c5');
  for (let r = 0; r < 100; r++) {
    const sel = r % 2 ? pools : { c5yd: pools.c5yd, c5zy: pools.c5zy }, paper = EX.build(sel, EX.NS[r % 3], rand), seen = new Set(); let bad = 0;
    paper.forEach((q, i) => { if (!q.grp || (i && paper[i - 1].grp === q.grp)) return; if (seen.has(q.grp)) bad++; seen.add(q.grp); });
    ok(!bad && new Set(paper.map(q => q.id)).size === paper.length && paper.length === Math.min(EX.NS[r % 3], Object.values(sel).reduce((n, p) => n + p.length, 0)), `c5 #${r}：同一篇短文的題排在一起、題數對、不重複`);
  }
  // 錯題：存檔只有 id；清單由題庫補題目、正解、解說、短文；連對 3 次畢業；只在五六年級島；上傳不帶題目字
  const q = yd[0]; EX.mistake(W, q, false, {}); const raw = JSON.parse(W.localStorage.getItem('kids_mistakes')).chinese[q.id];
  ok(!raw.p || !Object.keys(raw.p).length, 'c5：存檔只有 id ' + JSON.stringify(raw));
  const e = W.KidsMistakes.list('chinese')[0]; ok(e.id === q.id && e.p.s === q.raw.q && e.p.ans && e.p.why === q.raw.why && e.p.art && e.p.art.text, 'c5：錯題庫補得出題目、正解、解說、短文');
  const up = JSON.stringify(W.KESyncMerge.mkUp ? W.KESyncMerge.mkUp(JSON.parse(W.localStorage.getItem('kids_mistakes'))) : raw); ok(up.indexOf(q.raw.q) < 0, 'c5：上傳不帶題目字');
  global.DATA_C5 = W.DATA_C5;
  const hub = isl => JSON.stringify(H.build({ kids: JSON.parse(W.localStorage.getItem('kids_mistakes')) }, { grades: KG, island: isl }).tabs);
  ok(hub('g5').indexOf(JSON.stringify(q.raw.q)) >= 0 && hub('g5').indexOf('語文能力') >= 0 && ['g7', 'g8'].every(i => hub(i).indexOf(q.id) < 0), 'c5：錯題本分頁只有五六年級島看得到、有題目字');
  ok(KG.trackOf('chinese', q.id) === 'G5' && C.inIsl(KG, 'chinese', q.id, 'g5') && !C.inIsl(KG, 'chinese', q.id, 'g7') && !C.inIsl(KG, 'chinese', q.id, 'g8'), 'c5：錯題只在五六年級島');
  ok([1, 2, 3].map(() => EX.mistake(W, q, true, {})).join() === 'counted,counted,graduated', 'c5：連對 3 次畢業');
  const g = require(path.join(SITE, 'assistant-core.js')).analyze({ now: Date.now(), mk: { chinese: { [q.id]: { c: 0, w: 1, t: 1, u: 1, p: {} } } } }); ok(/語文能力/.test(JSON.stringify(g)) && !/閱讀理解/.test(JSON.stringify(g)), 'c5：小助理算在「語文能力」、不是閱讀理解');
}

// ---------- 純函式 ----------
const EX = EX0, rnd = EX.seeded('pure');
{
  const p = EX.plan({ a: 100, b: 100, c: 2 }, 20, rnd); ok(p.a + p.b + p.c === 20 && p.c === 2 && Math.abs(p.a - p.b) <= 1, 'plan：題庫不夠的少出、差額給別的 ' + JSON.stringify(p));
  const q = EX.plan(Object.fromEntries(Array.from({ length: 30 }, (_, i) => ['u' + i, 50])), 20, rnd); ok(Object.keys(q).length === 20 && Object.values(q).every(x => x === 1), 'plan：單元比題數多＝隨機挑 20 個單元各 1 題');
  const s = EX.plan({ a: 3, b: 4 }, 40, rnd); ok(s.a === 3 && s.b === 4, 'plan：全部題庫加起來不夠＝全出');
  const arr = EX.arrange({ a: [1, 2, 3, 4, 5], b: [6, 7, 8, 9], c: [10] }, rnd), src = x => (x <= 5 ? 'a' : x <= 9 ? 'b' : 'c');
  ok(arr.length === 10 && arr.every((x, i) => !i || src(arr[i - 1]) !== src(x)), 'arrange：不連續 ' + arr);
  const S = EX.summary([{ q: { key: 'a' }, ok: 1 }, { q: { key: 'a' }, ok: 0 }, { q: { key: 'b' }, ok: 0 }, { q: { key: 'c' }, ok: 1 }, { q: { key: 'd' }, ok: 0 }, { q: { key: 'd' }, ok: 0 }, { q: { key: 'e' }, ok: 0 }]);
  ok(S.score === 29 && S.right === 2 && S.total === 7 && S.weak.map(u => u.key).join() === 'd,b,e' && S.units.length === 5, 'summary：總分、最弱 3 個（答對率低、錯得多的先）' + JSON.stringify(S.weak));
  const hs = EX.hostScripts('<script src="../grade.js?v=abc"></script><script src="grade/g5a1.js"></script><script src="x.js"></script>', 'math/grade.html', /^(grade\.js|math\/grade\/)/).join();
  ok(hs === 'grade.js?v=abc,math/grade/g5a1.js', 'hostScripts：路徑換成網站根目錄、保留 ?v=、照 re 篩 ' + hs);
}

// ---------- 接線／靜態 ----------
const js = read('exam.js'), html = read('exam.html');
ok(!/KidsDaily|KidsCoins|KidsDone\.record|KidsLock\.bump|kids_mg/.test(js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')), 'exam.js 不記每日清單、學習幣、單元完成、做過幾次、kids_mg');
ok([...js.matchAll(/setItem\('([^']+)'/g)].map(m => m[1]).sort().join() === 'ke_mistakes' && /sv\(PICK_KEY/.test(js) && /PICK_KEY = 'kids_exam_pick'/.test(js), 'localStorage 只寫 ke_mistakes（英文錯題）＋kids_exam_pick（上次的範圍，只在這台）');
ok(/sv\(SENT_KEY, L\.concat\(id\)\.slice\(-50\)\)/.test(js) && !/kids_exam_sent/.test(read('syncmerge.js') + read('sync.js')), '交過的卷子 id：最多 50 份、不同步');
ok(!/kids_exam_pick/.test(read('syncmerge.js') + read('sync.js')), 'kids_exam_pick 不在同步範圍');
ok(/<head>[\s\S]*<script src="nocopy\.js[^"]*"><\/script>[\s\S]*<\/head>/.test(html), 'exam.html <head> 載 nocopy.js');
[...html.matchAll(/<script\b[^>]*\bsrc="([^"?]+)/g)].forEach(m => ok(fs.existsSync(path.join(SITE, m[1])), 'exam.html 的 script 都在：' + m[1]));
ok(/data-kids-auth-slot/.test(html) && /id="ex-app"/.test(html), 'exam.html 頂列、#ex-app');
ok(/href="exam\.html"/.test(read('island.js')), '學習島頁首有 📝 段考複習');
ok(/exam\.html/.test(read('app.js')) && /段考複習/.test(read('app.js')), '家長區有 📝 段考複習');
ok((js.match(/sessionStorage\.setItem/g) || []).length === 1 && !/kids_exam_paper/.test(read('syncmerge.js') + read('sync.js')), '作答只存 sessionStorage、不同步');
ok(/沒有<\/b>算進今天的每日清單/.test(js), '交卷畫面寫清楚沒算進每日清單');
{ // 12-10e：額度先判斷（startActivity 回 false 就不出題）、作答中不重出題；負數題有 ± 鈕；kids_exam_pick 壞掉當 {}
  const st = js.slice(js.indexOf('function start()'), js.indexOf('function unitName'));
  ok(/!A\.startActivity\([^)]*, start\)\) return;/.test(st) && st.indexOf('startActivity') < st.indexOf('loadFor(') && (st.match(/startActivity\(/g) || []).length === 1, 'start()：額度在出題前判斷、回 false 就停（retry＝start）');
  ok(/PAPER && !PAPER\.done\) return;/.test(st), 'start()：作答中不重出題');
  ok(/q\.raw\.neg \?[^:]*data-pm/.test(js) && /hasAttribute\('data-pm'\)/.test(js), '負數題（raw.neg）有 ± 鈕');
  ok(/function picks\(\)/.test(js) && !/ld\(PICK_KEY, \{\}\)\[/.test(js), 'kids_exam_pick 讀取有型別保護');
  ok(/confirm\(/.test(js) && /\.mbar/.test(js), '作答中按頂列離開先 confirm');
}

console.log(JSON.stringify(summary));
console.log(`exam: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
