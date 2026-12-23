// node test/math-grade.test.js — 五下／六上／六下數學（math/grade.js＋math/grade/<單元>.js）；國一 g7a／g7b 同一套（2026-12-03，國一專屬的檢查在 test/j1-math.test.js）
// 每一題的答案都用 test/mg-verify/<單元>.js 的另一種算法（暴力數、換單位、逐步迴圈…）重算比對；題庫結構、抽題、判分、錯題 id 也在這裡檢查。
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const MG = require(path.join(root, 'math', 'grade.js')), H = MG.H;
let fails = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.error('FAIL ' + m); } };

const dir = path.join(root, 'math', 'grade');
// MG_ONLY=g5b2,g5b3：只檢查這幾個單元（寫題庫時用；不檢查整冊上線）
const ONLY = (process.env.MG_ONLY || '').split(',').filter(Boolean);
// 單元檔 g5a7、g5b1…、g7a1…；國一應用題作者檔 g7w-*.js（MG.more 掛題）也載入；g7-err.js、g7-ui*.js 不是單元檔
const have = (fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^g[5-7][ab]\d+\.js$/.test(f)).map(f => f.replace(/\.js$/, '')) : []).filter(u => !ONLY.length || ONLY.includes(u));
have.forEach(u => require(path.join(dir, u + '.js')));
const authors = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^g7w-[\w-]+\.js$/.test(f)) : [];
authors.forEach(f => require(path.join(dir, f)));
// 作者題的驗算：test/mg-verify/g7w-*.js，鍵＝'<單元>-<k>'（素養題組小題可選：鍵＝小題 id）
const AV = Object.assign({}, ...authors.map(f => path.join(__dirname, 'mg-verify', f)).filter(f => fs.existsSync(f)).map(f => require(f)));
const all = MG.BOOKS.concat(MG.EXTRA).flatMap(b => b.units.map(x => x[0]));   // EXTRA＝不算一冊的單元（2026-11-24 放五上單元七；12-07 五上整冊進 BOOKS 後是空的）
ok(have.every(u => all.includes(u)), 'data files are known units: ' + have);
// 上線的冊：整冊每個單元都要有（grade.html 只載入上線的冊）；國二、國三一個單元一個單元開，歸 test/j23-math.test.js
const html = fs.readFileSync(path.join(root, 'math', 'grade.html'), 'utf8');
const live = ONLY.length ? [] : MG.BOOKS.filter(b => !/^g[89]/.test(b.id) && b.units.some(x => html.includes('grade/' + x[0] + '.js')));
live.forEach(b => {
  ok(MG.ready(b.id), b.name + ' all units have data');
  b.units.forEach(x => ok(new RegExp('<script src="grade/' + x[0] + '\\.js(\\?v=[0-9a-f]+)?"></script>').test(html), 'grade.html loads ' + x[0]));
});

const plainLen = s => MG.plain(s).length;
const isRv = x => H.isR(x);
const same = (a, b) => H.same(a, b);
const bad = s => /undefined|NaN|Infinity|\[object/.test(s);
const stats = {};
have.forEach(uid => {
  const U = MG.UNITS[uid], V0 = require(path.join(__dirname, 'mg-verify', uid + '.js')), qs = MG.bank(uid), tag = MG.label(uid) + ' ' + uid, g7 = MG.track(uid) !== 'G5';
  const V = new Proxy(V0, { get: (o, k) => o[k] || o[uid + '-' + k] || AV[uid + '-' + k] || AV[k] });   // 本節 k → mg-verify/<單元>.js；作者題 w… → mg-verify/g7w-*.js；題組小題（鍵＝小題 id，已含節名）→ AV[k]
  ok(U.pending === '待課本核對', tag + ': 標「待課本核對」');
  ok(U.cards.length >= 3 && U.cards.length <= 6 && U.cards.every(c => c.t && c.ex && c.why && !bad(c.t + c.ex + c.why)), tag + ': 3～6 張重點卡（重點、例題、為什麼）');
  if (!g7) ok(qs.length >= 40, tag + ': 至少 40 題 (' + qs.length + ')');   // 國一照 §8-5 題數表（j1-math.test.js）
  const d = [1, 2, 3].map(k => qs.filter(q => q.d === k).length);
  ok(d[0] / qs.length >= 0.3 && d[1] > 0 && d[2] > 0, tag + ': d1 ≥ 30%、三種難度都有 ' + d);
  const types = new Set(qs.map(q => q.t));
  ok(types.size >= 2, tag + ': 至少 2 種題型 ' + [...types]);
  // 一輪照難度由小到大抽（第一輪幾乎都是 d1）→ 每一種難度都要混排：有數字填答，也有選擇或列舉
  [1, 2, 3].forEach(k => { const t = new Set(qs.filter(q => q.d === k).map(q => q.t)); ok((t.has('num') || t.has('nums')) && (t.has('mc') || t.has('set')), tag + ': d' + k + ' 混排（填答＋選擇／列舉）' + [...t]); });
  stats[uid] = { n: qs.length, d, types: [...types] };
  ok(new Set(qs.map(q => q.id)).size === qs.length, tag + ': id 唯一');
  const ks = [...new Set(qs.map(q => q.k))];   // 含作者題（MG.more）
  ok(ks.every(k => typeof V[k] === 'function'), tag + ': 每個題型都有驗算 ' + ks.filter(k => typeof V[k] !== 'function'));
  // 國一：素養題組小題、理解關卡也照驗（有驗算才比答案；題組小題驗算鍵＝小題 id）
  const extra = g7 ? MG.lits(uid).flatMap(L => L.qs).concat(MG.checks(uid)) : [];
  qs.concat(extra).forEach(q => {
    const t = tag + ' ' + q.id + ' ' + MG.plain(q.q).slice(0, 40);
    const vf = typeof V[q.k] === 'function' && !q.lit && q.k !== 'x' ? V[q.k] : typeof V[q.id] === 'function' ? V[q.id] : null;
    if (g7 && (q.t === 'num' || q.t === 'nums')) (q.t === 'num' ? [q.a] : q.a).forEach((x, i) => ok(H.nice(x, Array.isArray(q.nice) ? q.nice[i] : q.nice), t + ': 答案是漂亮數 nice(' + JSON.stringify(x) + ')'));
    ok(q.q && q.why && !bad(q.q) && !bad(q.why) && !bad(JSON.stringify(q.opts || [])), t + ': 題目、解說完整');
    ok(![q.q, q.why, MG.ansText(q)].concat(q.opts || []).some(s => /\[\[|\]\]/.test(MG.html(s))), t + ': 分數記號都畫得出來');
    if (/π|圓周率/.test(MG.plain(q.q))) ok(/3\.14/.test(MG.plain(q.q)), t + ': 用到圓周率要寫明 3.14');
    if (!vf) return;
    let exp; try { exp = vf(q.v, q); } catch (e) { ok(false, t + ': verifier threw ' + e.message); return; }
    if (q.t === 'num') ok(exp != null && isRv(exp) && H.eq(exp, q.a), t + ': 答案 ' + JSON.stringify(q.a) + ' 驗算 ' + JSON.stringify(exp));
    else if (q.t === 'nums') ok(Array.isArray(exp) && exp.length === q.a.length && exp.every((x, i) => H.eq(x, q.a[i])), t + ': 答案 ' + JSON.stringify(q.a) + ' 驗算 ' + JSON.stringify(exp));
    else if (q.t === 'mc' || q.t === 'set') {
      ok(q.opts.length >= 3 && new Set(q.opts.map(MG.plain)).size === q.opts.length && q.ov && q.ov.length === q.opts.length, t + ': 選項 ≥3、不重複');
      if (q.t === 'mc') {
        const hit = q.ov.map((x, i) => (same(x, exp) ? i : -1)).filter(i => i >= 0);
        ok(hit.length === 1 && hit[0] === q.a, t + ': 只有一個正解而且是它 ' + JSON.stringify(hit) + ' a=' + q.a);
        const L = q.opts.map(plainLen), al = L[q.a];
        ok(L.some((x, i) => i !== q.a && x >= al), t + ': 正解不是唯一最長的選項');
      } else {
        const want = q.ov.map((x, i) => (exp.some(e => same(e, x)) ? i : -1)).filter(i => i >= 0);
        ok(want.join() === q.a.slice().sort((a, b) => a - b).join() && q.a.length >= 2 && q.a.length < q.opts.length, t + ': 列舉的正解 ' + q.a + ' 驗算 ' + want);
      }
    } else if (q.t === 'grid') ok(Array.isArray(exp) && JSON.stringify(exp.map(String).sort()) === JSON.stringify(q.a.map(String).sort()), t + ': 點 ' + JSON.stringify(q.a) + ' 驗算 ' + JSON.stringify(exp));
    else ok(false, t + ': 不認得的題型 ' + q.t);
    // 照畫面的輸入方式填正解，判分要是對的
    let input;
    if (q.t === 'num') input = q.form === 'f' ? (r => { const R = H.R(r); if (q.mixed && R[0] > R[1]) { const w = Math.floor(R[0] / R[1]); return { w: String(w), n: String(R[0] - w * R[1]), d: String(R[1]) }; } return R[1] === 1 ? { w: String(R[0]) } : { n: String(R[0]), d: String(R[1]) }; })(q.a) : (H.toDec(q.a) || q.a[0] + '/' + q.a[1]);
    else if (q.t === 'nums') input = q.a.map(x => H.toDec(x) || x[0] + '/' + x[1]);
    else input = q.a;   // mc：正解索引；set：正解索引陣列；grid：點陣列
    ok(MG.check(q, input).ok, t + ': 照正解作答會判對 ' + JSON.stringify(input) + ' ' + JSON.stringify(MG.check(q, input)));
    ok(MG.fromMistake(MG.mkEntry(q).p) === q && MG.mkEntry(q).id.length <= 200, t + ': 錯題 id 找得回原題');
  });
  // 抽題：一輪 15 題、測驗 20 題不重複
  const r = MG.rng(1), round = MG.pickRound(qs, MG.ROUND, {}, {}, r), ex = MG.exam(qs, MG.TEST_N, r);
  ok(round.length === 15 && new Set(round.map(q => q.id)).size === 15 && round.every((q, i) => !i || round[i - 1].d <= q.d), tag + ': 練習一輪 15 題由易到難');
  ok(ex.length === 20 && new Set(ex.map(q => q.id)).size === 20 && ex.every((q, i) => !i || ex[i - 1].d <= q.d), tag + ': 單元測驗 20 題不重複');
  // 抽題順序：答對過的排最後、錯題庫的排在答對過的前面
  const okSet = Object.fromEntries(qs.slice(0, qs.length - 5).map(q => [q.id, 1])), mkSet = { [qs[0].id]: 1 };
  const r2 = MG.pickRound(qs, 15, okSet, mkSet, MG.rng(2)).map(q => q.id);
  ok(qs.slice(qs.length - 5).every(q => r2.includes(q.id)) && r2.includes(qs[0].id), tag + ': 沒答對過 → 錯題 → 其他');
});
live.forEach(b => {
  const rv = MG.review(b.id, MG.REVIEW_N, MG.rng(3)), us = new Set(rv.map(q => q.u));
  ok(rv.length === 30 && new Set(rv.map(q => q.id)).size === 30 && us.size === b.units.length, b.name + ' 總複習 30 題、不重複、每個單元都有 (' + us.size + ')');
  const tot = b.units.reduce((s, x) => s + MG.bank(x[0]).length, 0), d1 = b.units.reduce((s, x) => s + MG.bank(x[0]).filter(q => q.d === 1).length, 0);
  console.log(b.name + '：' + b.units.length + ' 單元、練習題庫 ' + tot + ' 題（d1 ' + Math.round(d1 / tot * 100) + '%）');
  b.units.forEach(x => console.log('  ' + x[0] + ' ' + x[1] + '：' + JSON.stringify(stats[x[0]])));
});

// 12-13 查錯回歸：圖上的字不能超出圖框（box() 的「高 10 公分」、田地圖的「150 公尺」曾被裁掉左邊）。題庫、重點卡全驗，每個出題器再抽 12 題亂數
{
  const E = { '&lt;': '<', '&gt;': '>', '&amp;': '&' };
  const out = svg => {   // 照 H.tw 估字寬；容差 2px
    const vb = /viewBox="([-\d. ]+)"/.exec(svg)[1].split(' ').map(Number), bad = [];
    svg.replace(/<text([^>]*)>([^<]*)<\/text>/g, (_, at, s) => {
      const g = (k, d) => { const m = new RegExp('\\b' + k + '="([^"]*)"').exec(at); return m ? m[1] : d; };
      s = s.replace(/&(lt|gt|amp);/g, c => E[c]);
      const fs = +g('font-size', 16), w = H.tw(s, fs), an = g('text-anchor', 'start'), x = +g('x', 0) - (an === 'middle' ? w / 2 : an === 'end' ? w : 0), y = +g('y', 0);
      const zh = /[⺀-鿿]/.test(s);   // y＝底線：字身往上約 .75em，中文往下再 .1em
      if (x < vb[0] - 2 || x + w > vb[0] + vb[2] + 2 || y - fs * 0.75 < vb[1] - 2 || y + (zh ? fs * 0.1 : 0) > vb[1] + vb[3] + 2) bad.push(s + '@' + Math.round(x) + ',' + Math.round(y));
    });
    return bad;
  };
  have.forEach(u => {
    const U = MG.UNITS[u], lost = [], see = (id, svg) => { const b = svg ? out(svg) : []; if (b.length) lost.push(id + ' ' + b); };
    U.cards.forEach((c, i) => see(u + ' 重點卡' + (i + 1), c.svg));
    MG.bank(u).concat(MG.lits(u).flatMap(L => L.qs), MG.checks(u)).forEach(q => see(q.id, q.svg));
    U.gens.forEach(g => { for (let t = 0; t < 12; t++) { const q = g.f(MG.rng('svg|' + u + g.k + t), H, t % g.n); if (q) see(u + '-' + g.k + ' 亂數' + t, q.svg); } });
    ok(!lost.length, u + ' 圖上的字超出圖框：' + lost.slice(0, 6).join('；'));
  });
}
// 12-13 查錯回歸：angmc 只有一句「一定對」＝題目給的角的對稱角；錯的選項不能是題目自己給的那句，也不能是對稱角
if (have.includes('g5a7')) {
  const gen = MG.UNITS.g5a7.gens.find(g => g.k === 'angmc'), qs = MG.bank('g5a7').filter(q => q.k === 'angmc');
  for (let t = 0; t < 300; t++) { const q = gen.f(MG.rng('angmc|' + t), H, t % gen.n); if (q) qs.push(q); }
  const two = qs.filter(q => { const given = /∠[A-H]＝\d+°/.exec(MG.plain(q.q))[0]; return q.opts.some(o => MG.plain(o) === given) || new Set(q.opts).size !== 4 || !/一定是對的/.test(q.q); });
  ok(qs.length > 200 && !two.length, 'angmc 要問「一定是對的」、4 個不同選項、題目給的角不能也在選項裡：' + two.length + ' 題 ' + two.slice(0, 2).map(q => MG.plain(q.q) + q.opts));
}
// 12-13 審查：線對稱圖上，甲線穿過的「整條邊」長度要有括線（數字放在半邊旁，沒括線會被當成半條）；標半條的（題目寫 AM＝3、DN＝7）不能有
if (have.includes('g5a7')) {
  const bad = [], cnt = { whole: 0, half: 0 }, near = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y))); return Math.hypot(p[0] - a[0] - t * x, p[1] - a[1] - t * y); };
  const see = (id, svg, text) => {
    const pg = /<polygon points="([^"]+)"/.exec(svg), ax = /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-dasharray/.exec(svg); if (!pg || !ax) return;
    const P = pg[1].split(' ').map(p => p.split(',').map(Number)), v = ax[1] === ax[3] ? 0 : 1, side = p => p[v] - +ax[v + 1];   // v：甲線直的比 x、橫的比 y
    const spans = [...svg.matchAll(/class="span" d="M([-\d.]+) ([-\d.]+) L[^"]* L([-\d.]+) ([-\d.]+)"/g)].map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
    let need = 0;
    for (const m of svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" font-size="16"[^>]*>(\d+|\?)<\/text>/g)) {
      const e = P.map((a, i) => [a, P[(i + 1) % P.length]]).sort((a, b) => near([+m[1], +m[2]], ...a) - near([+m[1], +m[2]], ...b))[0];
      if (side(e[0]) * side(e[1]) >= 0) continue;
      if (new RegExp('([A-H][MN]|[MN][A-H])＝' + m[3] + ' 公分').test(text)) { cnt.half++; continue; }
      need++; cnt.whole++;
      if (!spans.some(s => s.every((p, i) => Math.hypot(p[0] - e[i][0], p[1] - e[i][1]) < 8))) bad.push(id + ' ' + m[3] + ' 沒有括線');
    }
    if (spans.length !== need) bad.push(id + ' 括線 ' + spans.length + ' 條，該有 ' + need);
  };
  const U = MG.UNITS.g5a7; U.cards.forEach((c, i) => see('重點卡' + (i + 1), c.svg || '', ''));
  MG.bank('g5a7').concat(U.fixed || []).filter(q => q.k !== 'saxq' && q.svg).forEach(q => see(q.id, q.svg, MG.plain(q.q)));
  U.gens.filter(g => g.k !== 'saxq').forEach(g => { for (let t = 0; t < 60; t++) { const q = g.f(MG.rng('span|' + g.k + t), H, t % g.n); if (q && q.svg) see(g.k + ' 亂數' + t, q.svg, MG.plain(q.q)); } });
  ok(!bad.length && cnt.whole > 100 && cnt.half > 20, '線對稱圖整條邊的括線：' + JSON.stringify(cnt) + ' ' + bad.length + ' 處 ' + bad.slice(0, 5).join('；'));
}
// 12-13 查錯回歸：375 寬的手機（圖最寬約 303px）上，定位板、線段圖的字至少 11px
['g5a1-board', 'g5a6-more'].filter(x => have.includes(x.slice(0, 4))).forEach(x => MG.bank(x.slice(0, 4)).filter(q => q.svg && q.id.startsWith(x)).forEach(q => {
  const w = +/viewBox="0 0 ([\d.]+)/.exec(q.svg)[1], fs = Math.min(...[...q.svg.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]));
  ok(fs * Math.min(1, 303 / w) >= 11, q.id + ' 手機上圖裡的字太小：' + (fs * 303 / w).toFixed(1) + 'px');
}));

// 12-13 段考回報：g5b7-cubeS1 的提示值寫成 73.5（不是整數、也不是 [分子, 分母]），答錯時判分會丟錯。
// 每一題（題庫、理解關卡、素養題組、每個出題器再抽 12 題亂數）都驗提示 err 的格式，再真的判分：正解、錯答、每個提示的錯答、空白、怪字元都不能丟錯
{
  const val = x => H.isR(x) && (Array.isArray(x) || Number.isInteger(x)), str = x => { x = H.R(x); return x[1] === 1 ? '' + x[0] : x[0] + '/' + x[1]; };
  const ODD = ['', ' ', null, undefined, 'abc', '-', '--3', '.', '1..2', '1/0', '1/2/3', '3又', '3又1/0', '😀', '99999999999999999999999', '0.12345678901234567890'];
  const bad = [], see = q => {
    const id = q.u + '-' + q.k + '（' + q.id + '）', errs = q.err || [], frac = x => { x = H.R(x); const w = q.mixed ? Math.floor(x[0] / x[1]) : 0; return x[1] === 1 ? { w: '' + x[0], n: '', d: '' } : { w: w ? '' + w : '', n: '' + (x[0] - w * x[1]), d: '' + x[1] }; };
    const tup = x => q.t === 'nums' && Array.isArray(x) && x.length === q.a.length && x.every(val), pts = x => Array.isArray(x) && x.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite));
    errs.forEach(e => { if (!(q.t === 'grid' ? pts(e[0]) : val(e[0]) || tup(e[0])) || typeof e[1] !== 'string' || !e[1] || (e[2] !== undefined && typeof e[2] !== 'string')) bad.push(id + ' 提示格式 ' + JSON.stringify(e)); });
    if (bad.length > 20) return;
    if (q.oe && q.oe.length !== q.opts.length) bad.push(id + ' oe 和選項數不同');
    let right, wrong;   // 各題型的作答格式同 grade.html readIn()
    const ok0 = errs.map(e => e[0]).filter(x => q.t === 'grid' || (val(x) || tup(x)) && !H.same(x, q.a));   // 提示值剛好等於正解的不當錯答（正解先判對，那條提示不會出現）
    if (q.t === 'num') { const w = q.form === 'f' ? frac : str; right = w(q.a); wrong = [H.add(q.a, 1), H.add(q.a, H.R(1, 7))].concat(ok0).map(w).concat(q.form === 'f' ? ODD.flatMap(o => [{ w: o, n: o, d: o }, { w: '', n: o, d: '3' }]).concat({}, null) : ODD); }
    else if (q.t === 'nums') { right = q.a.map(str); wrong = [q.a.map(x => str(H.add(x, 1))), q.a.map((x, i) => str(i ? H.add(x, H.R(1, 7)) : x)), [], null].concat(ok0.map(x => tup(x) ? x.map(str) : q.a.map(() => str(x))), ODD.map(o => q.a.map(() => o))); if (q.a.length < 2) wrong.splice(1, 1); }
    else if (q.t === 'mc') { right = q.a; wrong = q.opts.map((_, i) => i).filter(i => i !== q.a).concat('', null, undefined, 'abc', 99); }
    else if (q.t === 'set') { right = q.a; wrong = q.opts.map((_, i) => i).filter(i => !q.a.includes(i)).map(i => [i]).concat([[], null, [99], ['abc']]); }
    else if (q.t === 'grid') { right = q.a; wrong = [[[q.a[0][0] + 1, q.a[0][1]]], [], null, [null], [['a', 'b']]].concat(ok0); }
    else return bad.push(id + ' 沒見過的題型 ' + q.t);
    const run = (v, want) => { let r; try { r = MG.grade(q, v); MG.check(q, v); } catch (e) { return bad.push(id + ' 判分丟錯 ' + JSON.stringify(v) + ' ' + e.message); } if (r.ok !== want || typeof (want ? '' : r.msg) !== 'string') bad.push(id + (want ? ' 正解被判錯 ' : ' 錯的被判對 ') + JSON.stringify(v)); };
    run(right, true); wrong.forEach(v => run(v, false));
  };
  let cnt = 0; const go = q => { cnt++; see(q); };
  have.forEach(u => {
    MG.bank(u).concat(MG.UNITS[u].fixed || [], MG.lits(u).flatMap(L => L.qs), MG.checks(u)).forEach(go);
    MG.UNITS[u].gens.forEach(g => { for (let t = 0; t < 12; t++) { const q = g.f(MG.rng('grade|' + u + g.k + t), H, t % g.n); if (q) go(Object.assign(q, { u, k: g.k, id: '亂數' + t })); } });
  });
  ok(cnt > 40 * have.length && !bad.length, '每一題都能判分（' + cnt + ' 題）：' + bad.length + ' 處 ' + bad.slice(0, 6).join('；'));
}

// 判分規則
{
  const q = { t: 'num', a: H.R(1, 2), form: 'f', simp: true };
  ok(MG.check(q, { n: '1', d: '2' }).ok && MG.check(q, { n: '2', d: '4' }).soft && !MG.check(q, { n: '2', d: '3' }).ok && !MG.check(q, { n: '2', d: '3' }).soft, '分數格：最簡對、沒約分只提醒、錯的算錯');
  const q2 = { t: 'num', a: H.R(1, 2) };
  ok(['0.5', '1/2', '2/4', '０.５', ' 0.50 '].every(s => MG.check(q2, s).ok) && !MG.check(q2, '0.25').ok && MG.check(q2, '').soft, '一格：0.5＝1/2＝2/4 都對');
  const q3 = { t: 'num', a: H.R(7, 4), form: 'f', mixed: true };
  ok(MG.check(q3, { w: '1', n: '3', d: '4' }).ok && MG.check(q3, { n: '7', d: '4' }).soft, '要帶分數時：假分數只提醒');
  ok(H.eq(MG.parseNum('1又3/4'), H.R(7, 4)) && H.eq(MG.parseNum('2 1/2'), H.R(5, 2)) && H.eq(MG.parseNum('1,200'), 1200) && MG.parseNum('abc') === null, 'parseNum');
  const s = { t: 'set', opts: ['a', 'b', 'c', 'd'], a: [0, 2] };
  ok(MG.check(s, [0, 2]).ok && MG.check(s, [0]).soft && !MG.check(s, [0, 1]).ok && !MG.check(s, [0, 1]).soft, '列舉：漏選提醒、選錯算錯');
  ok(H.toDec(H.R(1, 8)) === '0.125' && H.toDec(H.R(1, 3)) === null && H.eq(H.fromDec('3.14'), H.R(157, 50)), '小數換算');
}
// 上線清單一致：grade.html 載入的冊＝subjects.js、completion.js 的 MG_BOOKS（標題照 MG.BOOKS）
if (!ONLY.length) {
  const KC = require(path.join(root, 'completion.js')), SM = require(path.join(root, 'syncmerge.js'));
  // 國一起的冊從登記檔 grades/<年級>-math.js 接（subjects.js MG_ALL），不在寫死的 MG_BOOKS → 比對時排除
  const REGB = new Set(fs.readdirSync(path.join(root, 'grades')).filter(f => /-math\.js$/.test(f)).flatMap(f => require(path.join(root, 'grades', f)).books.map(b => b.id)));
  const want = JSON.stringify(live.filter(b => !REGB.has(b.id)).map(b => [b.id, b.name, b.units.map(x => x[1])]));
  ok(JSON.stringify(KC.MG_BOOKS) === want, 'completion.js MG_BOOKS = 上線的冊 ' + JSON.stringify(KC.MG_BOOKS));
  const sj = fs.readFileSync(path.join(root, 'subjects.js'), 'utf8'), m = /const MG_BOOKS = (\[.*\]);/.exec(sj);
  ok(m && JSON.stringify(JSON.parse(m[1].replace(/'/g, '"'))) === want, 'subjects.js MG_BOOKS = 上線的冊');
  ok(live.length >= 1 && live[0].id === 'g5a' && live.every((b, i) => b.id === MG.BOOKS[i].id), '照冊別順序上線（五上 → 五下 → 六上 → 六下）');
  // 完成判定、補存紀錄、同步合併（g4a1q＝永遠不合格的 key；國一 g7 由 WP3 放寬 MG_RE 後會保留，不在這裡斷言）
  let d = {}; d = KC.record(d, 'mg', 'g5b1q', 87, 1); d = KC.record(d, 'mg', 'g5b1q', 60, 2); d = KC.record(d, 'mg', 'g5b1t', 75, 3);
  ok(d.mg.g5b1q === 87 && KC.evaluate('mg:g5b1', {}, { done: d }).status === 'doing', 'mg 單元：練習取最佳、測驗沒到 80 → 進行中');
  d = KC.record(d, 'mg', 'g5b1t', 90, 4);
  ok(KC.evaluate('mg:g5b1', {}, { done: d }).status === 'done' && KC.evaluate('mg:g5b2', {}, { done: d }).status === 'todo', 'mg 單元：練習 ≥80%＋測驗 ≥80 → 完成');
  ok(KC.evaluate('mg:g5bR', {}, { done: KC.record({}, 'mg', 'g5bR', 80, 1) }).status === 'done' && KC.evaluate('mg:g5bR', {}, { done: {} }).status === 'todo', 'mg 總複習 ≥80 → 完成');
  const a = { mg: { g5b1q: 70, g5bR: 50, 'bad!': 1, g4a1q: 9 } }, b = { mg: { g5b1q: 90, g5b2t: 40 } }, mm = SM.mergeDone(a, b).mg;
  ok(JSON.stringify(mm) === JSON.stringify({ g5b1q: 90, g5b2t: 40, g5bR: 50 }) && JSON.stringify(SM.mergeDone(b, a).mg) === JSON.stringify(mm), 'done.mg 同步：取大、丟不合格 key、可交換');
  const cat = KC.catalog({}).find(s => s.k === 'math');
  ok(live.filter(bk => !REGB.has(bk.id)).every(bk => bk.units.every(x => cat.units.some(u => u.key === 'mg:' + x[0] && u.group === bk.name))) && cat.units.filter(u => u.group === '五上').length === 17 && cat.units.filter(u => u.key === 'mg:g5a7').length === 1 && cat.units.some(u => u.key === 'mg:g5aR' && u.group === '五上'), '課程地圖：五上 17 格（舊頁面 6 格＋引擎 10 單元＋總複習；mg:g5a7 只有一格）＋上線的冊');
  // 頁面：每題記每日題數、學習幣、錯題；完成紀錄
  ok(html.includes("KidsDaily.rec('math', ok, null, okN(Q.id), null, { id: 'mg:' + Q.u, name: M.label(Q.u) })") && html.includes("KidsCoins.answer(!!ok, 'math')") && html.includes("KidsDone.record('mg', key, v)") && html.includes("KidsAuth.startActivity('math'"), 'grade.html：每日紀錄、學習幣、完成、登入');
  const KM = fs.readFileSync(path.join(root, 'kids-mistakes.js'), 'utf8');
  ok(KM.includes("t === 'grade' ? t : 'eq'") && KM.includes("['grade', '五上～六下', 'grade.html?mistakes=1']") && sj.includes("'math/grade.html?mistakes=1'"), '錯題庫：grade 類型路由');
  ok(html.includes('📕 數學錯題練習（五上～六下）') && html.includes('📕 數學錯題練習（五上～國一）') && !/線對稱・五下/.test(html + KM), '12-07c 錯題頁標題、接著練按鈕看得出五上（五上～六下／五上～國一）');
}
// 12-13 延伸題（ext:true）：五上三個數的最大公因數／最小公倍數、五邊形以上的內角和；練習和錯題重做有、單元測驗／總複習沒有；用短除法解說的題都先教不用短除法的做法
if (!ONLY.length) {
  const EXT = 'g5a2-gcd30,g5a2-gcd31,g5a2-gcd32,g5a2-gcd33,g5a3-lcm30,g5a3-lcm31,g5a3-lcm32,g5a3-lcm33,g5a5-polyang0,g5a5-polyang1,g5a5-polyang2';
  ok(have.flatMap(u => MG.bank(u)).filter(q => q.ext).map(q => q.id).join() === EXT, '延伸題名單 ' + have.flatMap(u => MG.bank(u)).filter(q => q.ext).map(q => q.id));
  MG.bookUnits('g5a').forEach(u => MG.bank(u).forEach(q => {
    const t = MG.plain(q.q);
    if (/三個數的最大公因數|\d+、\d+、\d+ 的最小公倍數|[五七八九十]邊形.*內角/.test(t)) ok(q.ext === true, q.id + '：該標延伸 ' + t);
    if (/短除法/.test(q.why)) ok(/的因數：/.test(q.why) && q.why.indexOf('的因數：') < q.why.indexOf('短除法'), q.id + '：先教列因數，再說短除法');
  }));
  ['g5a2', 'g5a3', 'g5a5'].forEach(u => {
    for (let r = 0; r < 200; r++) ok(!MG.exam(MG.bank(u), MG.TEST_N, MG.rng('ext|' + u + r)).some(q => q.ext), u + ' 單元測驗 #' + r + ' 不出延伸題');
    const easy = {}; MG.bank(u).forEach(q => { if (q.d < 3) easy[q.id] = 1; });   // 練習先出沒答對過的簡單題，簡單的都對過才輪到難題
    const seen = new Set(); for (let r = 0; r < 60; r++) MG.pickRound(MG.bank(u), MG.ROUND, easy, {}, MG.rng('p|' + u + r)).forEach(q => { if (q.ext) seen.add(q.id); });
    ok(seen.size > 0, u + ' 練習抽得到延伸題');
  });
  for (let r = 0; r < 200; r++) ok(!MG.review('g5a', MG.REVIEW_N, MG.rng('rv|' + r)).some(q => q.ext), '五上總複習 #' + r + ' 不出延伸題');
  EXT.split(',').forEach(id => ok(MG.fromMistake(MG.mkEntry(MG.byId(id)).p) === MG.byId(id), id + '：舊錯題找得回原題'));
  ok(html.includes('Q.ext ?') && html.includes('>延伸</span>'), 'grade.html 練習標「延伸」');
}
if (ONLY.length) console.log(JSON.stringify(stats));
console.log(fails ? fails + ' / ' + n + ' FAILED' : 'math-grade OK (' + n + ' checks)');
process.exitCode = fails ? 1 : 0;
