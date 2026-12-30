// node test/paper-core.test.js [網站資料夾] — 📝 我要出考卷的出卷核心（paper-core.js，12-16）
// （test/paper.test.js 是 math/paper.js 紙本錯題的測試，名字已經被用掉了）
// - 實際題庫：g5 五科、g7 五科、g8 國文英文，每一種都出卷；印出各科各年級每種題型（cat）取得到的題數
// - 同一個 seed＝同一份卷（另一個新載入的島也一樣）；配分整數、總分 100；題數照預設、題庫不夠減題寫 warn
// - 延伸題預設不出、勾了才出；家長鎖住的單元預設不勾（scope）；弱點卷一半錯題原題、一半同單元新題，錯題不夠全用新題
// - encode／decode 來回一樣、壞字串回 null、長度 ≤ 約 2 KB；resolve 在別台（新載入的島）題目、選項、答案都一樣；store 最多 10 份
// - score：照答案卷（right／raw）作答＝滿分、不作答＝0、只能印的題不算分；聽力念稿 ROUNDS 格式
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; if (fail < 60) console.error('FAIL paper-core:', m); } };
const read = f => fs.readFileSync(path.join(SITE, f), 'utf8');
function mkLS() { const s = {}; return { s, getItem: k => (k in s ? s[k] : null), setItem: (k, v) => { s[k] = String(v); }, removeItem: k => { delete s[k]; }, key: i => Object.keys(s)[i] || null, get length() { return Object.keys(s).length; } }; }
// 載一座島（同 exam.test.js：review/index.html 的 script＋各科 host 頁的題庫）＋paper-core.js
function island(isl) {
  const ctx = { console, Date, Math, JSON, setTimeout, clearTimeout, localStorage: mkLS() }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
  const done = new Set(), run = f => { f = f.split('?')[0]; if (done.has(f)) return; done.add(f); vm.runInContext(read(f), ctx, { filename: f }); };
  [...read('review/index.html').matchAll(/<script\b[^>]*\bsrc="\.\.\/([^"?]+)/g)].map(m => m[1]).filter(f => !/^(nocopy|kids-auth|syncauto|sync|kids-done|kids-parent-pin|yoda-own|migrate\/banner|paper-core|exam)\.js$/.test(f)).forEach(run);
  run('exam.js'); run('paper-core.js');
  const W = ctx, EX = W.KidsExam, R = EX.ranges(W.KidsCompletion.catalog({ textbook: W.DATA_TEXTBOOK }), W.KidsGrades.only, isl, k => k === LOCK[isl]);
  const by = {}; EX.allUnits(R).forEach(u => (by[u.kind] = by[u.kind] || []).push(u.uid));
  Object.keys(by).forEach(k => {   // 同 EX.loadFor（瀏覽器）：host 頁的 script＋單元資料檔
    const S = EX.SRC[k]; if (!S) return;
    if (S.host) EX.hostScripts(read(S.host), S.host, S.re).filter(p => !S.keep || S.keep(p.split('?')[0], by[k])).forEach(run);
    if (S.unitFile) by[k].forEach(u => { const f = S.unitFile(u, ctx); if (f) run(f); });
  });
  return { W, EX, KP: W.KidsPaper, R };
}
const LOCK = { g5: 'mg:g5a2', g7: 'mg:g7a2', g8: 'tb:en-g8a-u2' };
const SUBJ = { g5: ['english', 'math', 'chinese', 'science', 'social'], g7: ['english', 'math', 'chinese', 'science', 'social'], g8: ['chinese', 'english'] };
const KP0 = require(path.join(SITE, 'paper-core.js'));
ok(KP0 && typeof KP0.make === 'function' && typeof KP0.decode === 'function', 'Node require 得到 KidsPaper');

// 照答案卷作答（線上能批的題）：mc＝right、text＝raw.answer、num／frac 由題庫正解換成畫面輸入
function rightAns(W, q) {
  const H = W.MG && W.MG.H, a = q.raw && q.raw.a;
  if (q.type === 'mc') return q.right;
  if (q.type === 'text') return q.raw.answer;
  if (q.type === 'num') return H.toDec(a) || a[0] + '/' + a[1];
  if (q.type === 'frac') { const r = H.R(a); if (q.raw.mixed && r[0] > r[1]) { const w = Math.floor(r[0] / r[1]); return { w: String(w), n: String(r[0] - w * r[1]), d: String(r[1]) }; } return r[1] === 1 ? { w: String(r[0]) } : { n: String(r[0]), d: String(r[1]) }; }
  return null;
}
const table = {}, sizes = [];
for (const isl of ['g5', 'g7', 'g8']) {
  const A = island(isl), B = island(isl), { W, EX, KP, R } = A;
  table[isl] = {};
  for (const subj of SUBJ[isl]) {
    const sc = KP.scope(R, subj), keys = sc.flatMap(b => b.units.filter(u => u.on).map(u => u.key)), allK = sc.flatMap(b => b.units.map(u => u.key));
    const av = KP.avail(W, keys, {}), cats = KP.CATS.filter(c => av[c] > 0), t = isl + ' ' + subj;
    table[isl][subj] = av;
    ok(keys.length > 0 && cats.length >= 2 && av.mc > 0, t + '：有單元、至少兩種題型 ' + JSON.stringify(av));
    ok(allK.every(k => KP.unitOf(k) && KP.unitOf(k).subj === subj), t + '：scope 只列這一科（地理算社會）');
    if (subj === 'social' && isl === 'g5') ok(allK.some(k => /^geo:/.test(k)) && allK.some(k => /^mm:social:/.test(k)), 'g5 社會含地理');
    // 每一種組合出 6 份（不同 seed）
    for (let s = 0; s < 6; s++) {
      const seed = isl + subj + s, cs = s === 5 ? cats.slice(0, 1) : cats;   // 最後一份只勾一種題型
      const p = KP.make(W, { isl, subj, units: keys, cats: cs, seed, created: 1700000000000 + s }), tt = t + ' #' + s;
      const N = KP.N_DEF[subj], n = p.sections.reduce((a, x) => a + x.count, 0);
      ok(p.v === 1 && p.total === 100 && p.subj === subj && p.isl === isl && p.seed === seed && /^p[0-9a-z]+$/.test(p.id) && p.title, tt + '：Paper 欄位');
      ok(p.sections.length && p.sections.every(x => Number.isInteger(x.pts) && x.pts > 0 && x.count === x.qs.length && x.max === x.pts * x.count + x.extra) && p.sections.reduce((a, x) => a + x.max, 0) === 100, tt + '：配分整數、總分 100 ' + p.sections.map(x => x.cat + x.count + 'x' + x.pts + '+' + x.extra));
      ok(p.sections.every((x, i) => !x.extra || i === p.sections.length - 1) && p.sections.every((x, i) => x.title === '一二三四五六七八九'[i] + '、' + KP.CAT_NAME[x.cat]), tt + '：餘數只在最後一大題、大題名');
      const capN = cs.reduce((a, c) => a + av[c], 0), wantN = Math.min(N, subj === 'english' && cs.includes('listen') ? Math.min(10, av.listen) + Math.min(N - 10, capN - av.listen) : capN);
      ok(n === wantN && (n === N) === !p.warn.some(w => /題庫不夠/.test(w)), tt + `：題數 ${n}（預設 ${N}，題庫 ${capN}）` + p.warn);
      if (subj === 'english' && cs.includes('listen')) ok(p.listen && p.sections[0].cat === 'listen' && p.sections[0].count === 10, tt + '：英文聽力 10 題、放第一大題');
      const ids = p.sections.flatMap(x => x.qs.map(q => q[0] + '|' + q[1])); ok(new Set(ids).size === ids.length && p.sections.every(x => x.qs.every(q => keys.includes(q[0]))), tt + '：不重複、只出勾的單元');
      ok(JSON.stringify(p.onlineSkip) === JSON.stringify(p.sections.filter(x => KP.OFFLINE[x.cat]).map(x => x.cat)), tt + '：onlineSkip＝只能印的大題 ' + p.onlineSkip);
      // 同一個 seed：同一島再出一次、另一個新載入的島出一次，都一樣
      const p2 = KP.make(W, { isl, subj, units: keys, cats: cs, seed, created: 1700000000000 + s }), p3 = B.KP.make(B.W, { isl, subj, units: keys, cats: cs, seed, created: 1700000000000 + s });
      ok(JSON.stringify(p2) === JSON.stringify(p) && JSON.stringify(p3) === JSON.stringify(p), tt + '：同一個 seed 同一份卷（換一台也一樣）');
      if (s === 1) { const q = KP.make(W, { isl, subj, units: keys, cats: cs, seed: seed + 'x' }); ok(JSON.stringify(q.sections) !== JSON.stringify(p.sections), tt + '：換 seed 換一份'); }
      // encode／decode
      const e = KP.encode(p), d = KP.decode(e); sizes.push(e.length);
      ok(/^[A-Za-z0-9_-]+$/.test(e) && e.length <= 2048, tt + '：encode base64url、≤ 2 KB（' + e.length + '）');
      ok(d && JSON.stringify(Object.assign({}, d, { warn: [] })) === JSON.stringify(Object.assign({}, p, { warn: [] })), tt + '：decode(encode) 來回一樣');
      ok(JSON.stringify(KP.decode('#p=' + e + '&answer=1')) === JSON.stringify(d), tt + '：decode 收 #p=…&answer=1');
      // resolve：這台、別台（decode 後）都一樣；考卷＝答案卷＝線上（同一份題目、順序、選項）
      const r1 = KP.resolve(W, p), r2 = B.KP.resolve(B.W, d), sig = r => JSON.stringify(r.sections.map(x => x.items.map(q => [q.no, q.id, q.type, q.cat, q.pts, q.stem, q.opts, q.left, q.right, q.ans, q.ctx, q.say])));
      ok(r1.missing === 0 && r2.missing === 0 && sig(r1) === sig(r2), tt + '：resolve 在別台一樣（missing ' + r1.missing + '/' + r2.missing + '）');
      const items = r1.sections.flatMap(x => x.items);
      ok(items.map(q => q.no).join() === items.map((_, i) => i + 1).join() && items.reduce((a, q) => a + q.pts, 0) === 100, tt + '：題號 1～n、每題分數加起來 100');
      items.forEach(q => {
        const qt = tt + ' ' + q.id;
        ok(q.cat && cs.includes(q.cat) && q.stem && !/undefined|NaN|\[object/.test(q.stem.replace(/<svg[\s\S]*?<\/svg>/g, '') + (q.opts || []).join() + (q.ctx || '')), qt + '：題目格式');
        ok(q.ans && !/undefined|NaN|\[object/.test(String(q.ans)), qt + '：答案卷有答案 ' + q.ans);
        if (q.type === 'mc' || q.type === 'set') ok([].concat(q.right).every(k => k >= 0 && k < q.opts.length), qt + '：right 在選項範圍內');
        if (q.type === 'match' || q.type === 'order') ok(q.right.slice().sort((a, b) => a - b).join() === q.opts.map((_, i) => i).join() && q.right.some((k, i) => k !== i), qt + '：配合／排序 right 是打亂過的排列');
        if (q.cat === 'listen') ok(q.say && Array.isArray(q.parts) && q.parts.every(x => x.t), qt + '：聽力有 say、parts');
        if (q.cat === 'group') ok(q.grp && q.ctx, qt + '：題組有 grp、材料 ctx');
        if (!p.ext) ok(!q.ext, qt + '：沒勾延伸題就不出延伸題');
      });
      // 線上批改：照答案作答＝線上滿分；不作答＝0；只能印的題 skip
      const ans = r1.sections.map(x => { const a = []; x.items.forEach(q => { a[q.qi] = rightAns(W, q); }); return a; });
      const S = KP.score(W, p, ans), S0 = KP.score(W, p, []), skipPts = items.filter(q => p.onlineSkip.includes(q.cat) || q.off).reduce((a, q) => a + q.pts, 0);
      ok(S.total === 100 && S.max === 100 - skipPts && S.got === S.max && S.res.every(x => x.skip ? x.ok === null : x.ok), tt + `：照答案卷作答＝${S.got}／${S.max}` + JSON.stringify(S.res.filter(x => !x.skip && !x.ok).map(x => [x.q.id, x.v])).slice(0, 200));
      ok(S0.got === 0 && S0.max === S.max && S.bySec.length === p.sections.length && S.bySec.every((b, i) => b.skip ? p.onlineSkip.includes(p.sections[i].cat) : b.got === b.max), tt + '：不作答 0 分、bySec');
      const half = ans.map(a => a.map((v, i) => (i % 2 ? v : null))), S2 = KP.score(W, p, half);
      ok(S2.got === S2.res.filter(x => !x.skip && x.q.qi % 2).reduce((a, x) => a + x.pts, 0), tt + '：寫一半＝那一半的分數 ' + S2.got);
      // 聽力念稿
      if (p.listen) {
        const RD = KP.listenScript(r1), its = RD[0].items, lis = r1.sections[0].items;
        ok(RD.length === 1 && RD[0].title === p.title && its.reduce((a, x) => a + x.count, 0) === lis.length && its[0].n === 1 && its.every(x => x.label === (x.count > 1 ? x.n + '～' + (x.n + x.count - 1) : String(x.n)) && x.text && x.parts.length && x.parts.every(y => y.say && /^[MF]?$/.test(y.who))), tt + '：聽力念稿 ROUNDS 格式');
      }
    }
    // 延伸題：數學預設不出、勾了才出（只勾有延伸題的單元）
    if (subj === 'math') {
      const ek = keys.filter(k => EX.pool(W, KP.unitOf(k), { forPaper: true }).some(q => q.ext));
      if (isl === 'g5') ok(ek.length >= 2, 'g5 數學有延伸題的單元（g5a2 被鎖、不在預設範圍）' + ek);
      if (ek.length) {
        const off = KP.make(W, { isl, subj, units: ek, cats: ['fill', 'multi'], seed: 'e' }), on = [0, 1, 2, 3, 4].map(i => KP.make(W, { isl, subj, units: ek, cats: ['fill', 'multi'], ext: true, seed: 'e' + i }));
        const hasExt = p => KP.resolve(W, p).sections.some(x => x.items.some(q => q.ext));
        ok(!hasExt(off) && !off.ext, t + '：延伸題預設不出');
        ok(on.some(hasExt) && on.every(p => p.ext) && KP.avail(W, ek, { ext: true }).fill + KP.avail(W, ek, { ext: true }).multi > KP.avail(W, ek, {}).fill + KP.avail(W, ek, {}).multi, t + '：勾「含延伸題」才出、avail 也多算');
      }
    }
    // 鎖住的單元：scope 照列、標 locked、預設不勾；還是可以選來出卷
    const lk = sc.flatMap(b => b.units).filter(u => u.locked);
    if (lk.length) {
      ok(lk.length === 1 && lk[0].key === LOCK[isl] && !lk[0].on && !keys.includes(lk[0].key), t + '：家長鎖住的單元照列、預設不勾');
      const p = KP.make(W, { isl, subj, units: [lk[0].key], cats, seed: 'lk' }); ok(p.sections.length && p.sections.every(x => x.qs.every(q => q[0] === lk[0].key)), t + '：鎖住的單元勾了可以出');
    }
  }
}

// ---------- 弱點卷 ----------
{
  const { W, EX, KP, R } = island('g5'), K = W.KidsMistakes;
  const mk = ['mg:g5a1', 'mg:g5a4'], others = KP.scope(R, 'math').flatMap(b => b.units.map(u => u.key)).filter(k => !mk.includes(k)).slice(0, 6), units = mk.concat(others);
  const cats = ['mc', 'fill', 'multi'], P = k => EX.pool(W, KP.unitOf(k), { forPaper: true }).filter(q => cats.includes(q.cat) && !q.ext);
  const none = KP.make(W, { isl: 'g5', subj: 'math', units, cats, weak: { on: true }, seed: 'w0' });
  ok(none.weakInfo && none.weakInfo.fromMistakes === 0 && none.weakInfo.fresh === 25 && none.warn.some(w => /沒有還沒畢業的錯題/.test(w)), '弱點卷：沒有錯題＝全部新題 ' + JSON.stringify(none.weakInfo));
  // 錯 3 題：全部出、其他新題補
  const few = P('mg:g5a1').slice(0, 3); few.forEach(q => EX.mistake(W, q, false, EX.judge(W, q, null)));
  const p3 = KP.make(W, { isl: 'g5', subj: 'math', units, cats, weak: { on: true }, seed: 'w3' }), ids3 = p3.sections.flatMap(x => x.qs.map(q => q[1]));
  ok(p3.weakInfo.fromMistakes === 3 && p3.weakInfo.fresh === 22 && few.every(q => ids3.includes(q.id)) && p3.warn.some(w => /錯題不夠一半/.test(w)), '弱點卷：錯題不夠一半＝錯題全出、其他用新題補 ' + JSON.stringify(p3.weakInfo));
  // 錯很多：一半原題、一半新題；新題出在有錯題的單元
  const many = P('mg:g5a1').concat(P('mg:g5a4')).filter((q, i) => i % 2 === 0); many.forEach(q => EX.mistake(W, q, false, EX.judge(W, q, null)));
  // 畢業的（墓碑）不算
  const grad = many[0]; [1, 2, 3].forEach(() => EX.mistake(W, grad, true, {}));
  ok(K.loadAll().math[grad.id].d === 1 && !KP.liveIds(W)[grad.id] && KP.liveIds(W)[many[1].id], '弱點卷：畢業的錯題（墓碑）不算');
  for (let s = 0; s < 10; s++) {
    const p = KP.make(W, { isl: 'g5', subj: 'math', units, cats, weak: { on: true }, seed: 'wm' + s }), live = KP.liveIds(W), qs = p.sections.flatMap(x => x.qs), n = qs.length;
    const orig = qs.filter(q => live[q[1]]), fresh = qs.filter(q => !live[q[1]]);
    ok(n === 25 && p.weakInfo.fromMistakes === orig.length && orig.length === Math.floor(n / 2) && p.weakInfo.fresh === fresh.length, `弱點卷 #${s}：一半原題 ${orig.length}／${n}`);
    const used = new Set(qs.map(q => q[1])), out = p.sections.filter(x => x.qs.some(q => !live[q[1]] && !mk.includes(q[0])));   // 同單元的新題用完了，才從別的單元出
    ok(out.every(x => mk.every(k => P(k).filter(q => q.cat === x.cat && !live[q.id]).every(q => used.has(q.id)))) && fresh.filter(q => mk.includes(q[0])).length >= fresh.length / 2, `弱點卷 #${s}：新題先出有錯題的同單元 ` + out.map(x => x.cat));
    ok(!orig.some(q => q[1] === grad.id), `弱點卷 #${s}：畢業的錯題不當原題（可以當新題）`);
    ok(KP.decode(KP.encode(p)).weakInfo.fromMistakes === orig.length && /弱點卷/.test(p.title), `弱點卷 #${s}：weakInfo 編得進連結、標題`);
  }
  // 英文：ke_mistakes 的錯題也算
  const tbk = KP.scope(R, 'english')[0].units.slice(0, 2).map(u => u.key), eq = EX.pool(W, KP.unitOf(tbk[0]), { forPaper: true }).filter(q => q.cat === 'mc').slice(0, 30);
  eq.forEach(q => EX.enMistake(W, q.id, false));
  const pe = KP.make(W, { isl: 'g5', subj: 'english', units: tbk, cats: ['mc', 'fill'], weak: { on: true }, seed: 'we' });
  ok(pe.weakInfo.fromMistakes === Math.floor(pe.sections.reduce((a, x) => a + x.count, 0) / 2) && pe.sections.flatMap(x => x.qs).filter(q => eq.some(e => e.id === q[1])).length === pe.weakInfo.fromMistakes, '弱點卷：英文 ke_mistakes 的錯題也算 ' + JSON.stringify(pe.weakInfo));
}

// ---------- decode 壞字串 → null（不丟錯）；store 最多 10 份 ----------
{
  const { W, KP } = island('g8');
  const keys = KP.scope(W.KidsExam.ranges(W.KidsCompletion.catalog({ textbook: W.DATA_TEXTBOOK }), W.KidsGrades.only, 'g8'), 'english').flatMap(b => b.units.map(u => u.key));
  const p = KP.make(W, { isl: 'g8', subj: 'english', units: keys, cats: KP.CATS, seed: 'st', created: 1 }), e = KP.encode(p);
  const enc = o => { const b = Buffer.from(JSON.stringify(o)).toString('base64'); return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const good = JSON.parse(Buffer.from(e.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
  const bads = [null, undefined, '', 'x', '!!!!', e.slice(0, -7), e.slice(0, 1) + '@' + e.slice(2), e + 'A', '%%%', 12, {}, [], 'p=', '#p=', enc('hi'), enc(null), enc([]), enc({}),
    enc(Object.assign({}, good, { v: 2 })), enc(Object.assign({}, good, { j: 'art' })), enc(Object.assign({}, good, { x: 'no' })), enc(Object.assign({}, good, { u: [3] })), enc(Object.assign({}, good, { u: ['mg:nope'] })),
    enc(Object.assign({}, good, { x: [['zzz', 2, 0, []]] })), enc(Object.assign({}, good, { x: [['mc', 2.5, 0, []]] })), enc(Object.assign({}, good, { x: [['mc', 2, 0, ['z.0123^x']]] })), enc(Object.assign({}, good, { x: [['mc', 2, 0, ['0.0123']]] })),
    enc(Object.assign({}, good, { x: [['mc', 2, 0, [null]]] })), enc(Object.assign({}, good, { u: ['tb:en-g8a-u1', 'z'] })), Buffer.from([0xff, 0xfe, 0x80]).toString('base64')];
  bads.forEach((b, i) => { let r = 'threw'; try { r = KP.decode(b); } catch (x) { } ok(r === null, 'decode 壞字串 #' + i + ' → null'); });
  // decode 內容檢查（每一條一個「剛好不合格」＋一個「剛好合格」對照）
  {
    const q = n => Array.from({ length: n }, (_, i) => '0.^:x' + i), C = (x, u) => KP.decode(enc(Object.assign({}, good, { u: u || ['tb:en-g8a-u1'], x })));
    ok(C([['mc', 50, 0, q(1)], ['tf', 50, 0, q(1)]]) && !C([['mc', 50, 0, q(1)], ['mc', 50, 0, q(1)]]), 'decode：大題 cat 重複＝null');
    ok(!C([['mc', 50, 0, q(1)], ['art', 50, 0, q(1)]]), 'decode：cat 不在 CATS＝null');
    ok(C([['mc', 33, 1, q(3)]]) && !C([['mc', 49, 2, q(1)], ['tf', 49, 0, q(1)]]), 'decode：extra ≤ count');
    ok(!C([['mc', 0, 0, q(1)], ['tf', 100, 0, q(1)]]) && !C([['mc', -5, 0, q(1)], ['tf', 105, 0, q(1)]]) && !C([['mc', 101, 0, q(1)]]) && C([['mc', 100, 0, q(1)]]), 'decode：每題分數是 1～100 的整數');
    ok(!C([['mc', 49, 0, q(2)]]) && !C([['mc', 51, 0, q(2)]]) && C([['mc', 50, 0, q(2)]]), 'decode：大題 max 加起來要剛好 100');
    ok(!C([['mc', 1, 0, q(201)]]) && C([['mc', 1, 0, q(100)]]), 'decode：總題數 ≤ 200');
    const U = n => ['tb:z0'].concat(Array.from({ length: n - 1 }, (_, i) => '4' + (i + 1)));
    ok(C([['mc', 100, 0, q(1)]], U(80)) && C([['mc', 100, 0, q(1)]], U(80)).sections[0].qs[0][0] === 'tb:z0' && !C([['mc', 100, 0, q(1)]], U(81)), 'decode：單元數 ≤ 80');
  }
  // resolve：選項順序對不上現在的題庫＝當作找不到（missing），考卷、線上都不出、score 不算分（不退回亂數）
  {
    const r0 = KP.resolve(W, p), n0 = r0.sections.reduce((a, s) => a + s.items.length, 0), mi = r0.sections.findIndex(s => s.items.some(x => x.type === 'mc'));
    const tp = JSON.parse(JSON.stringify(p)), qq = tp.sections[mi].qs[0], t2 = tp.sections.find(s => s.cat === 'fill').qs[0];
    qq[2] = qq[2].slice(0, -1); t2[2] = [0, 1];   // mc 少一個選項、打字題變成有順序
    const r1 = KP.resolve(W, tp), S = KP.score(W, tp, []);
    ok(r0.missing === 0 && r1.missing === 2 && r1.sections.reduce((a, s) => a + s.items.length, 0) === n0 - 2 && !r1.sections[mi].items.some(x => x.qi === 0), 'resolve：選項順序長度不對、多出順序＝missing，題目不出 ' + r1.missing);
    ok(S.missing === 2 && S.res.length === n0 - 2 && !S.res.some(x => x.q.id === qq[1] && x.q.key === qq[0]), 'score：missing 的題不批改、不計分');
    const t3 = JSON.parse(JSON.stringify(p)); t3.sections[mi].qs[0][2] = 0; ok(KP.resolve(W, t3).missing === 1, 'resolve：選擇題沒存順序＝missing');
    const t4 = JSON.parse(JSON.stringify(p)), o4 = t4.sections[mi].qs[0][2]; o4[0] = o4[1]; ok(KP.resolve(W, t4).missing === 1, 'resolve：順序不是排列（重複）＝missing');
  }
  for (let i = 0; i < 2000; i++) { const s = e.split(''), k = (i * 7919) % s.length; s[k] = 'ABab09-_'[i % 8]; let r; try { r = KP.decode(s.join('')); } catch (x) { r = 'threw'; } ok(r !== 'threw', '亂改一個字不丟錯 #' + i); }
  const S = KP.store, LS = W.localStorage;
  ok(S.KEY === 'kids_papers' && S.list().length === 0, 'store：key kids_papers、一開始是空的');
  const ps = Array.from({ length: 12 }, (_, i) => KP.make(W, { isl: 'g8', subj: 'english', units: keys.slice(0, 3), cats: ['mc', 'fill'], seed: 'st' + i, created: 100 + i }));
  ps.forEach(x => S.save(x));
  ok(S.list().length === 10 && S.list()[0].id === ps[11].id && S.list()[9].id === ps[2].id && !S.get(ps[1].id), 'store：最多 10 份、新的在前、超過丟最舊');
  S.save(ps[5]); ok(S.list().length === 10 && S.list()[0].id === ps[5].id && S.list().filter(x => x.id === ps[5].id).length === 1, 'store：同一份再存＝移到最前面、不重複');
  ok(JSON.stringify(S.get(ps[7].id).sections) === JSON.stringify(ps[7].sections), 'store：get 拿回同一份');
  S.remove(ps[7].id); ok(S.list().length === 9 && !S.get(ps[7].id), 'store：remove');
  ok(Object.keys(LS.s).join() === 'kids_papers' && JSON.parse(LS.s.kids_papers).every(x => typeof x === 'string'), 'store：只寫 kids_papers（存編碼後的字串）');
  LS.s.kids_papers = '{bad'; ok(S.list().length === 0 && S.get('x') === null, 'store：存檔壞掉不丟錯');
  LS.s.kids_papers = JSON.stringify(['junk', 5, KP.encode(ps[0])]); ok(S.list().length === 1, 'store：壞的那份略過');
  // 編碼的邊角：沒有題目的卷、超過 36 個選項
  const empty = KP.make(W, { isl: 'g8', subj: 'english', units: [], cats: [], seed: 'e' });
  ok(!empty.sections.length && empty.warn.length && KP.decode(KP.encode(empty)) === null, '沒單元、沒題型＝空卷＋warn；空卷沒有 100 分，decode 不收');
  const big = Object.assign({}, ps[0], { sections: [Object.assign({}, ps[0].sections[0], { pts: 100, extra: 0, count: 1, max: 100, qs: [[keys[0], 'tb:' + keys[0].slice(3) + ':x', Array.from({ length: 40 }, (_, i) => 39 - i)]] })] });
  ok(JSON.stringify(KP.decode(KP.encode(big)).sections[0].qs) === JSON.stringify(big.sections[0].qs), '選項超過 36 個也編得回來');
  ok(KP.points([10, 10, 10]).pts.join() === '3,3,4' && KP.points([7, 7, 8, 8]).extra === 2 && KP.points([25]).pts[0] === 4, 'points：餘數先從後面的大題 +1，剩的補最後一大題');
}

// ---------- 靜態 ----------
const js = read('paper-core.js');
ok([...js.matchAll(/setItem\(([^,]+),/g)].map(m => m[1]).join() === 'KEY' && /KEY = 'kids_papers'/.test(js) && !/sessionStorage/.test(js), 'paper-core.js 只寫 localStorage kids_papers');
ok(!/kids_papers/.test(read('syncmerge.js') + read('sync.js')), 'kids_papers 不在同步範圍');
ok(!/KidsDaily|KidsCoins|KidsDone\.record|fetch\(/.test(js.replace(/\/\*[\s\S]*?\*\//g, '')), 'paper-core.js 不記每日清單、學習幣、不連網');
ok(!/^﻿/.test(js) && !/\r\n/.test(js), 'paper-core.js LF、無 BOM');

console.log('各科各年級每種題型取得到的題數（不含延伸題）：');
Object.keys(table).forEach(isl => Object.keys(table[isl]).forEach(s => console.log('  ' + isl + ' ' + s.padEnd(8) + KP0.CATS.map(c => c + ' ' + table[isl][s][c]).join('、'))));
console.log('encode 長度：最長 ' + Math.max(...sizes) + '、平均 ' + Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length));
console.log(`paper-core: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
