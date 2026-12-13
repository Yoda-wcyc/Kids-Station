// 12-08c A：全部科目錯題的最壞情況（主文件 mk；國中 jc:／s7:／g7 自然進分區，另算）
// live＝題庫每一題都答錯沒畢業（真 id、真 p 寫法）；有上限的科照上限（gept 100、finance 60、math fa: 50）；墓碑每科 ≤ 300（id 不能重複：live＋墓碑 ≤ 題庫）
// 數學的隨機題型（mx／mxw／mul／frc／gcd／gcdword／eq／eqw）題庫幾乎無限 → 只算 fa: 50 題，其他沒算 ＝ 下界
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
module.exports = function (root, opt) {
  opt = opt || {};   // opt.capWorst（12-08c 上傳上限之後的最壞）：沒上限的科留 300 個 id 最長的當墓碑（題庫夠大才有），其他照樣都是沒畢業的
  const KMc = require(path.join(root, 'kids-mistakes.js'))._core, P = KMc.plain, T = 1.8e12;
  const live = (i, p, due) => Object.assign({ c: 2, w: 999, t: T + i, u: T + i, p }, due ? { due: 20500 } : {}, opt.b ? { b: 998 } : {});   // opt.b（12-11a）：每題都帶 b（回錯題本那一刻的 w，最長 3 位數）
  const dead = i => ({ d: 1, w: 999, t: T + i, u: T + i });
  const out = {}, note = {};
  // 一科：items＝[[id, p]]；cap＝未畢業上限；due＝隔天複習（社會、自然）；extraDead＝題庫以外還能產生的墓碑 id（隨機題）
  function book(s, items, cap, due, extraDead) {
    const seen = new Set(), it = items.filter(([id]) => id && id.length <= 200 && id[0] !== '_' && !seen.has(id) && seen.add(id));
    it.sort((a, b) => Buffer.byteLength(JSON.stringify(b)) - Buffer.byteLength(JSON.stringify(a)));
    const L = cap == null ? it.length : Math.min(cap, it.length), b = {};
    let liveIt = it.slice(0, L), pool = it.slice(L).map(x => x[0]);
    if (opt.capWorst && cap == null && it.length > 300) { const ds = new Set(it.slice(300).map(x => x[0]).sort((a, b) => b.length - a.length).slice(0, 300)); liveIt = it.filter(x => !ds.has(x[0])); pool = [...ds]; }
    liveIt.forEach(([id, p], i) => { b[id] = live(i, p, due); });
    const dIds = pool.concat(extraDead || []).sort((a, b) => b.length - a.length).slice(0, 300);
    dIds.forEach((id, i) => { b[id] = dead(i); });
    out[s] = b; note[s] = { pool: it.length, live: liveIt.length, dead: dIds.length };
  }
  const ld = (files, ctx) => { const c = ctx || { window: {} }; if (!c.window) c.window = c; vm.createContext(c); files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), c, { filename: f })); return c; };
  const ans = q => String(q.type === 'mc' ? P((q.opts || [])[q.a]) : q.type === 'tf' ? (q.a ? '對' : '錯') : Array.isArray(q.a) ? q.a.map(P).join('、') : P(q.a == null ? (q.ans || '') : q.a)).slice(0, 120);

  // ---- 社會、自然（五六年級，主文件）：考考自己 w、背架構 a、練習題 q／G、素養題組 L、互動圖題 I、閃卡 F、單元測驗新題 X ----
  const SBk = require(path.join(root, 'mindmap', 'blanks.js')), kidsOf = d => d.lessons || d.topics || d.children || [];
  [['social', 'DATA_SOCIAL'], ['science', 'DATA_SCIENCE']].forEach(([k, g]) => {
    const dir = 'mindmap/data/' + k, files = fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.js')).sort((a, b) => (a.startsWith('unit') ? -1 : 0) - (b.startsWith('unit') ? -1 : 0)).map(f => dir + '/' + f);
    const D = ld(files).window[g], items = [];
    D.units.forEach(u => {
      (function walk(d, trail) {
        const pts = (d.points || []).map(SBk.normPoint);
        pts.forEach((np, pi) => np.cands.forEach((c, ci) => items.push([u.id + '|w|' + d.id + '-p' + pi + '|' + c.w, { u: u.id, k: 'w', pid: d.id + '-p' + pi, ci, a: c.w, s: np.text }])));
        if (d.cands) { const np = SBk.normPoint({ t: d.title, cands: d.cands }); np.cands.forEach((c, ci) => items.push([u.id + '|w|' + d.id + '-s|' + c.w, { u: u.id, k: 'w', pid: d.id + '-s', ci, a: c.w, s: np.text }])); }
        const tr = trail.concat(d.title || '');
        if (d !== u) items.push([u.id + '|a|' + d.id, { u: u.id, k: 'a', s: tr.slice(0, -1).join(' › ') + ' › ___', a: d.title }]);
        kidsOf(d).forEach(x => walk(x, tr));
      })(u, []);
      (u.quiz || []).forEach(q => items.push([u.id + (q.gid ? '|G|' + q.gid : '|q|' + KMc.hash(q.q)), { u: u.id, k: q.gid ? 'G' : 'q', s: String(P(q.q)).slice(0, 120), a: ans(q) }]));
      ((D.lit || {})[u.id] || []).forEach(st => (st.qs || []).filter(q => q.type !== 'open').forEach(q => items.push([u.id + '|L|' + st.id + ':' + q.id, { u: u.id, k: 'L', s: String(P(q.q)).slice(0, 120), a: ans(q) }])));
      [].concat((D.ia || {})[u.id] || []).forEach(q => items.push([u.id + '|I|' + q.id, { u: u.id, k: 'I', s: String(q.q).slice(0, 120), a: String(q.a == null ? '' : q.a).slice(0, 120) }]));
      ((D.cards || {})[u.id] || []).forEach(c => items.push([u.id + '|F|' + c.id, { u: u.id, k: 'F', s: c.b, a: c.f }]));
      const E = (D.exam || {})[u.id]; if (E) (E.qs || []).concat(...Object.values(E.grp || {}).map(g => g.qs || [])).forEach(q => items.push([u.id + '|X|' + q.id, { u: u.id, k: 'X', s: String(P(q.q)).slice(0, 120), a: ans(q) }]));
    });
    book(k, items, null, true);
  });

  // ---- 國語（五六年級，主文件）：閱讀（已上線篇）＋成語（已上線）；國一國文 jc: 進 jzh 分區 ----
  { const ZR = require(path.join(root, 'chinese', 'reading-core.js')), CY = require(path.join(root, 'chinese', 'idioms', 'idiom-core.js'));
    const ZC = require(path.join(root, 'chinese', 'data', 'catalog.js')), CC = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')), items = [];
    const cz = ld(ZC.READY.map(n => 'chinese/data/set' + n + '.js'));
    (cz.window.DATA_ZH || []).forEach(a => a.qs.filter(q => !ZR.isOpen(q)).forEach(q => items.push([ZR.mkId(a, q), ZR.mkP(a, q)])));
    const cc = ld(CC.ready.map(n => 'chinese/idioms/data/set' + n + '.js'));
    (cc.window.DATA_CY || []).forEach(o => [].concat(o.rq || [], o.pq || [], o.xq || []).filter(q => !CY.isOpen(q)).forEach(q => items.push([CY.mkId(o, q), CY.mkP(o, q)])));
    (cc.window.DATA_CY_READ || []).forEach(o => (o.qs || []).filter(q => !CY.isOpen(q)).forEach(q => items.push([CY.mkId(o, q), CY.mkP(o, q)])));
    ['c5zy', 'c5zx', 'c5cy', 'c5ch', 'c5jx', 'c5xc', 'c5yd'].forEach(u => { const c5 = ld(['chinese/g5/data/' + u + '.js']); c5.window.DATA_C5[u].questions.forEach(q => items.push([q.id, {}])); });   // 📝 五年級國語（段考複習）：只存 id
    book('chinese', items, null, false); }

  // ---- 數學：五上～國一題庫 mg:（真 mkEntry）＋紙本＋異分母 50＋墓碑 300 ----
  { const MG = require(path.join(root, 'math', 'grade.js')), dir = path.join(root, 'math', 'grade'), items = [];
    fs.readdirSync(dir).filter(f => /^g\d[ab]\d+\.js$/.test(f)).forEach(f => require(path.join(dir, f)));
    Object.keys(MG.UNITS).forEach(u => { let qs = []; try { qs = MG.bank(u) || []; } catch (e) { } qs.forEach(Q => { const m = MG.mkEntry ? MG.mkEntry(Q) : null; if (m) items.push([m.id, m.p]); }); });
    note.mathUnits = Object.keys(MG.UNITS).length;
    const FA = require(path.join(root, 'math', 'fracadd.js')), fa = [], faDead = [];
    for (let i = 0; i < 50; i++) { const e = FA.mkEntry(FA.fromId('fa:9.' + (49 + i) + '_99+9.98_99')); fa.push([e.id, e.p]); }   // 同 fracadd.test.js 寬格式最長
    for (let i = 0; i < 300; i++) faDead.push('fa:9.' + (10 + i % 89) + '_99-' + (1 + (i >> 4)) + '_' + (60 + (i % 16)));
    book('math', items, null, false, faDead);   // 題庫 live 全部、墓碑先用題庫外的 fa（題庫題全部 live 時沒有題庫墓碑）
    fa.forEach(([id, p], i) => { out.math[id] = live(9000 + i, p, false); }); note.math.live += fa.length; note.mathFa = fa.length; }

  // ---- AI：三頁每一題（真 p 寫法）----
  { const items = [];
    ['hallucinate', 'ask-well', 'secrets'].forEach(pg => { const G = JSON.parse(/const GAME = (\{.*\});/.exec(fs.readFileSync(path.join(root, 'ai', pg + '.html'), 'utf8'))[1]);
      [].concat(G.rounds || [], G.practice || []).forEach((r, i) => items.push([pg + '|' + (r.id || i), { pg, tag: P(r.tag), q: P((r.say || '') + (r.q ? ' ' + r.q : '')), opts: (r.opts || []).map(P), c: r.correct, why: P(r.peek || (r.fb || [])[r.correct] || '') }])); });
    book('ai', items, null, false); }

  // ---- 地理：720 題（真 mkP）----
  { const had = { GeoPlaces: globalThis.GeoPlaces, Geo: globalThis.Geo };   // geo.js 要這兩個全域：用完放回去（smoke 同一個行程）
    globalThis.GeoPlaces = require(path.join(root, 'geo/places.js')); const Geo = globalThis.Geo = require(path.join(root, 'geo/geo.js')), rd = f => fs.readFileSync(path.join(root, f), 'utf8');
    fs.readdirSync(path.join(root, 'geo/data')).filter(f => /^[a-z]\d\.js$/.test(f)).sort().forEach(f => new Function(rd('geo/data/' + f))());
    const all = Object.values(Geo.units()).flatMap(u => (u.practice || []).concat(u.test || []));
    book('geo', all.map(q => [q.id, Geo.mkP(q)]), null, false);
    Object.keys(had).forEach(k => { if (had[k] === undefined) delete globalThis[k]; else globalThis[k] = had[k]; }); }

  // ---- 全民英檢＋英文閱讀（同一本 gept）：未畢業 100、墓碑 300（照 gept.test.js 的最長 id／短句）----
  { const items = [], extra = [];   // 同 gept.test.js：100 題最長 id＋59 字短句、300 墓碑
    for (let i = 0; i < 100; i++) items.push(['a-M-99-L3-' + String(i).padStart(2, '0'), { u: 'a', pt: 'L3', s: '中'.repeat(59) + '…' }]);
    for (let i = 0; i < 300; i++) extra.push('i-R3-' + String(i).padStart(3, '0') + '-15');
    book('gept', items, KMc.MAX_GEPT, false, extra); }

  // ---- 財商：60＋240（同 smoke）----
  { const Fd = ld(fs.readdirSync(path.join(root, 'finance', 'data')).filter(f => /^f[1-4]u[1-6]\.js$/.test(f)).map(f => 'finance/data/' + f)), FinC = require(path.join(root, 'finance', 'finance.js'));
    book('finance', Object.values(Fd.window.FIN_DATA).reduce((a, u) => a.concat(u.prac, u.exam), []).map(q => [q.id, FinC.mkP(q)]), KMc.MAX_FIN, false); }
  // 最壞＝越大的越新（t 大）：每科同步只帶最新 300 題時，帶到的剛好是最大的那 300 題
  Object.keys(out).forEach(s => { const b = out[s], ks = Object.keys(b).filter(k => !b[k].d).sort((x, y) => Buffer.byteLength(JSON.stringify({ [y]: b[y] })) - Buffer.byteLength(JSON.stringify({ [x]: b[x] })) || (x < y ? -1 : 1));
    ks.forEach((k, i) => { b[k] = Object.assign({}, b[k], { t: T + 1e6 - i, u: T + 1e6 - i }); }); });
  return { mk: out, note };
};
