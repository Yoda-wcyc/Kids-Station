// node test/j23-math.test.js — 國二、國三數學（g8、g9）：登記檔、單元檔、算式格（ex）、畫圖函式、出題引擎的嚴格規則，還有自檢工具自己抓不抓得到錯
//   每個單元的內容（題數、驗算、錯法、用語、圖）由 test/mg-check.js 檢查，這裡對每個單元檔跑一次（不開瀏覽器）。只查一個：MG_ONLY=g8a5 node test/j23-math.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), dir = path.join(root, 'math', 'grade'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const MG = require(path.join(root, 'math', 'grade.js')), H = MG.H, CK = require('./mg-check.js');
const ONLY = (process.env.MG_ONLY || '').split(',').filter(Boolean);
let n = 0, fails = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.error('FAIL ' + m); } };
const EM = ['j2', 'j3'].map(j => require(path.join(root, 'grades', j + '-math.js'))), regs = EM.flatMap(e => e.books), units = regs.flatMap(b => b.units), html = read('math/grade.html');
const files = fs.readdirSync(dir).filter(f => /^g[89][ab]\d+\.js$/.test(f)).map(f => f.replace('.js', ''));

// ---------- 登記檔＝動畫登記表＝引擎的冊；上線（沒有 wip）的單元三個檔都要在 ----------
{
  const c = { window: {} }; c.window = c; vm.createContext(c); ['g8', 'g9'].forEach(g => vm.runInContext(read('math/anim/reg-' + g + '.js'), c));
  const anim = {}; c.ANIM_REG.forEach(R => Object.keys(R.units).forEach(b => { anim[b] = R.units[b].map(u => u[1]); }));
  ok(units.length === 37 && regs.map(b => b.units.length).join() === '12,12,8,5', '37 單元（12、12、8、5）');
  regs.forEach(b => {
    const B = MG.BOOKS.find(x => x.id === b.id);
    ok(b.units.every((u, i) => u[0] === b.id + (i + 1)) && B && B.name === b.name && JSON.stringify(B.units.map(u => u.slice(0, 2))) === JSON.stringify(b.units.map(u => u.slice(0, 2))), b.id + '：登記檔和 math/grade.js BOOKS 的單元、順序、名稱一樣');
    ok(JSON.stringify(anim[b.id]) === JSON.stringify(b.units.map(u => u[1])), b.id + '：單元名、順序和動畫登記表一樣');
  });
  units.filter(u => !u[2]).forEach(u => ok(files.includes(u[0]) && html.includes('<script src="grade/' + u[0] + '.js"></script>') && fs.existsSync(path.join(__dirname, 'mg-verify', u[0] + '.js')), u[0] + ' 標成做好了：要有單元檔、驗算檔，grade.html 要載入'));
  ok(html.indexOf('grade/g8-ui.js') > 0 && html.indexOf('grade/g8-ui.js') < html.indexOf('grade/g8a5.js'), 'grade.html 先載算式格 g8-ui.js');
  const wip = files.filter(f => units.some(u => u[0] === f && u[2])); if (wip.length) console.log('有單元檔但登記檔還標沒做好（不會列出）：' + wip.join('、'));
}

// ---------- 全站：沒做好的不列、整冊做完才有總複習；國三不能當主年級 ----------
{
  const W = () => { const c = { console, Event, setTimeout, localStorage: { getItem: () => null, setItem() { } } }; c.window = c; vm.createContext(c); ['grades.js', 'grades/j1-math.js', 'grades/j2-math.js', 'grades/j3-math.js', 'completion.js'].forEach(f => vm.runInContext(read(f), c)); return c; };
  const c = W(), KG = c.KidsGrades, cat = () => c.KidsCompletion.catalog({}).find(s => s.k === 'math').units.map(u => u.key).filter(k => /^mg:g[89]/.test(k)), live = units.filter(u => !u[2]).map(u => 'mg:' + u[0]);
  ok(cat().filter(k => !/R$/.test(k)).join() === live.join(), '課程地圖只列做好的單元 ' + cat());
  regs.forEach(b => ok(cat().includes('mg:' + b.id + 'R') === b.units.every(u => !u[2]), b.name + '：整冊做完才有總複習'));
  const e = KG.entries('math', 'J3')[0]; e.books.forEach(b => b.units.forEach(u => { u.length = 2; })); ok(cat().filter(k => /^mg:g9/.test(k)).length === 13 + 2, '國三全部做好 → 13 單元＋2 份總複習');
  ok(KG.full('J3') && !KG.mainOk('J3') && KG.mainOk('J2') && KG.setMain('J3') === false && KG.setView('J3') && KG.view() === 'G5', '國三有題目（full）但不能當主年級（mainOk）');
}

// ---------- 算式格 ex：等值都收、沒化簡只提醒、錯法有說明 ----------
{
  const T = (m, a, o, ...cs) => { const Q = H.ex(a, o); Q.u = 'g8a5'; cs.forEach(([v, want]) => { const r = MG.check(Q, v), got = r.ok ? 'ok' : r.soft ? 'soft' : 'no'; ok(got === want, `ex ${m}：${JSON.stringify(v)} 要 ${want}，得到 ${got}（${r.msg || ''}）`); }); return Q; };
  T('根式', '2√3', { err: [['3√2', '搬錯了', 'radout']] }, ['2√3', 'ok'], ['＋2√3', 'ok'], ['2×√3', 'ok'], ['２√３', 'ok'], ['√12', 'soft'], ['6/√3', 'soft'], ['√3＋√3', 'soft'], ['3√2', 'no'], ['√18', 'no'], ['2√', 'soft'], ['', 'soft']);
  ok(MG.check(Object.assign(H.ex('2√3', { err: [['3√2', '搬錯了', 'radout']] }), { u: 'g8a5' }), '√18').e === 'radout', 'ex：等值的錯答也認得是哪一種錯');
  T('有理化', '(3＋√5)/4', {}, ['(3+√5)/4', 'ok'], ['3/4+√5/4', 'ok'], ['1/(3−√5)', 'soft'], ['(6+2√5)/8', 'soft'], ['(3−√5)/4', 'no']);
  T('兩個解', ['3', '−5'], { sol: true }, [['3', '−5'], 'ok'], [['-5', '3'], 'ok'], [['3', ''], 'soft'], [['3', '5'], 'no'], [['無解', ''], 'no'], [['3', '重根'], 'no']);
  T('公式解', ['(−3＋√5)/2', '(−3−√5)/2'], { sol: true }, [['(-3±√5)/2', ''], 'ok'], [['(−3−√5)/2', '(−3＋√5)/2'], 'ok'], [['(-3±√5)/4', ''], 'no']);
  T('重根', ['3'], { sol: true }, [['3', '重根'], 'ok'], [['3', '3'], 'ok'], [['3', '-3'], 'no'], [['3', ''], 'soft']); T('無解', [], { sol: true }, [['無解', ''], 'ok'], [['0', '重根'], 'no']);
  { const e = (a, err, v) => MG.check(Object.assign(H.ex(a, { sol: true, err }), { u: 'g8a5' }), v), miss = [[['3', '3'], '漏了一個解', 'rootmis']], neg = [[['−5', '−5'], '正負號反了', 'rootsgn']];
    ok(e(['0', '3'], miss, ['3', '重根']).e === 'rootmis' && e(['0', '3'], miss, ['3', '3']).msg === '漏了一個解', '漏一個解：作者寫的說明和錯誤類型要出現');
    ok(e(['5'], neg, ['−5', '重根']).e === 'rootsgn', '重根正負號弄反：說明要出現'); ok(e(['0', '3'], miss, ['3', '0']).ok && e(['5'], neg, ['5', '重根']).ok && e(['0', '3'], miss, ['4', '重根']).e !== 'rootmis', '答對照樣對；別的錯不會套到這條'); }
  { const UI = require('../math/grade/g8-ui.js'), Q = j => Object.assign(H.ex(['4', '6'], Object.assign({ any: true }, j)), { u: 'g8a5' }), A = Q({ join: '和' }), B = Q({});
    ok(UI.html(A).includes('>和<') && MG.ansText(A) === '4 和 6' && UI.html(B).includes('>或<') && MG.ansText(B) === '4 或 6' && MG.check(A, ['6', '4']).ok, 'join：格子中間和公布的答案都換字，沒寫是「或」，判分不變');
    const N = (o) => Object.assign(H.num([9, 4], o || {}), { u: 'g9a3' }); ok(MG.check(N(), '9/4').ok && MG.check(N(), '2.25').ok && MG.check(N(), '18/8').ok && MG.check(N({ simp: true }), '18/8').soft && MG.check(Object.assign(H.num([-9, 4], { neg: true }), { u: 'g9a3' }), '−9/4').ok, '普通數字格收 9/4、2.25、−9/4；18/8 照原規則：算對，寫了 simp 才提醒約分');
    ok(/data-sl/.test(UI.slash({ u: 'g8b4' })) && !UI.slash({ u: 'g7a1' }) && !UI.slash({ u: 'g5b1' }), '「/」鍵：國二、國三每一格都有，國小、國一沒有'); }
  T('因式分解', '2(x＋1)(x−3)', { need: 'factor' }, ['2(x-3)(x+1)', 'ok'], ['(2x+2)(x-3)', 'soft'], ['2x²-4x-6', 'soft'], ['2(x²−2x−3)', 'soft'], ['(x+1)(x-3)', 'no']);
  T('展開', '2x＋2', {}, ['2(x+1)', 'soft'], ['2x+2', 'ok'], ['−(−2x−2)', 'soft']); T('負號提出來', '(−3−√5)/4', {}, ['-(3+√5)/4', 'ok']);
  T('多項式', 'x²−5x＋6', {}, ['6-5x+x²', 'ok'], ['x^2-5x+6', 'ok'], ['(x-2)(x-3)', 'soft'], ['x²-2x-3x+6', 'soft'], ['x²-5x-6', 'no']);
  T('比', ['2', '3', '4'], { form: 'ratio' }, [['2', '3', '4'], 'ok'], [['4', '6', '8'], 'soft'], [['2', '3', '5'], 'no']);
  T('π', '6π−9√3', { suf: '平方公分' }, ['6π-9√3', 'ok'], ['-9√3+6π', 'ok'], ['3(2π−3√3)', 'soft'], ['6π−9', 'no'], ['18.84', 'no']);
  let threw = 0; [['√12'], ['4/8'], ['x＋x'], ['2＋3'], ['abc)']].forEach(([a]) => { try { H.ex(a, {}); } catch (e) { threw++; } }); ok(threw === 5, 'ex：答案不是最簡、看不懂，出題就丟錯');
  ok(MG.html('2√{3}') === '<span class="rt">2<span class="rr"><i>√</i><span>3</span></span></span>', '係數跟根號包在一起，不會斷成兩行');
}

// ---------- 段考複習、考卷：國三單元也出得了題，算式格判得到 ----------
{
  const EX = require(path.join(root, 'exam.js')), KP = ['g8a5', 'g9a6'];
  KP.forEach(u => require(path.join(dir, u + '.js')));
  const pool = (u, o) => EX.pool({ MG, console }, { key: 'mg:' + u, kind: 'math', uid: u }, o), W = { MG, console };
  KP.forEach(u => { const p = pool(u), pp = pool(u, { forPaper: true }); ok(p.length >= 40 && pp.length >= p.length && pp.some(q => q.cat === 'calc') && pp.every(q => /^(mc|fill|calc|multi)$/.test(q.cat)), u + '：段考 ' + p.length + ' 題、考卷 ' + pp.length + ' 題，有應用題大題'); });
  const q = pool('g8a5').find(x => x.type === 'ex' && x.raw.a.length === 1), a = q.raw.a[0];
  ok(EX.judge(W, q, [a]).ok && !EX.judge(W, q, null).ok && !EX.judge(W, q, ['']).ok && EX.judge(W, q, ['']).e === 'blank' && !EX.judge(W, q, ['997']).ok, '段考判算式格：對、沒寫、空格、錯');
  ok(['math/grade.js', 'math/grade/g8-ui.js', 'math/grade/g8a5.js'].every(f => EX.SRC.math.re.test(f) && EX.SRC.math.keep(f, ['g8a5'])) && !EX.SRC.math.keep('math/grade/g8-ui.js', ['g7a1']) && !EX.SRC.math.keep('math/grade/g7w-a1.js', ['g8a5']), '段考只載選到的單元要的檔');
}

// ---------- 每個單元檔 ----------
(ONLY.length ? ONLY : files).forEach(u => {
  try { require(path.join(dir, u + '.js')); } catch (e) { return ok(false, u + ' 單元檔載不進來：' + e.message); }
  const r = CK.checkUnit(MG, u); ok(!r.bad.length, u + '：' + r.bad.slice(0, 8).join('\n     ') + (r.bad.length > 8 ? `\n     …還有 ${r.bad.length - 8} 個` : ''));
});

// ---------- 自檢工具真的抓得到：故意寫壞，一定要報 ----------
if (!ONLY.length) {
  const V8 = require('./mg-verify/g8a5.js'), U = MG.UNITS.g8a5, bad = (m, re, hurt) => {   // hurt 改題庫裡的東西 → 回復原狀的函式
    const back = hurt(), r = CK.checkUnit(MG, 'g8a5'); back(); ok(r.bad.some(x => re.test(x)), '自檢抓得到「' + m + '」：' + r.bad.slice(0, 2).join('｜'));
  };
  const B = MG.bank('g8a5'), num = B.find(q => q.t === 'ex' && q.a.length === 1 && (q.err || []).length), mc = B.find(q => q.t === 'mc'), swap = (o, k, v) => () => { const old = o[k]; o[k] = v; return () => { o[k] = old; }; };
  bad('答案算錯', /和驗算不合/, swap(V8, num.k, () => '997'));
  bad('用錯的方法剛好對', /剛好算出正確答案/, swap(num, 'err', [[num.a[0], '忘記開根號', 'radout']]));
  bad('錯法換個寫法還是對', /剛好算出正確答案|沒有被判錯/, swap(num, 'err', [['0＋' + num.a[0], '忘記開根號', 'radout']]));
  bad('沒寫錯法', /至少要 1 個常見錯法/, swap(num, 'err', []));
  bad('錯誤類型打錯', /類型在 g7-err\.js/, swap(num, 'err', [['997', '說明', 'nope']]));
  bad('兩個選項一樣大', /選項一樣大/, () => { const i = mc.a ? 0 : 1, old = mc.ov[i]; mc.ov[i] = mc.ov[mc.a]; return () => { mc.ov[i] = old; }; });
  bad('用語', /用語/, swap(num, 'q', num.q + '質量信息'));
  bad('題目重複', /題目一樣/, () => { const a = B.filter(q => q.t === 'ex'), old = [a[1].q, a[1].svg]; a[1].q = a[0].q; return () => { a[1].q = old[0]; }; });
  bad('圖有字超出', /超出圖框/, swap(num, 'svg', '<svg viewBox="0 0 100 60"><text x="98" y="30" font-size="16" text-anchor="start">12 公分</text></svg>'));
  bad('圖裡的字疊在一起', /疊在一起/, swap(num, 'svg', '<svg viewBox="0 0 100 60"><text x="40" y="30" font-size="16">甲乙</text><text x="44" y="32" font-size="16">丙</text></svg>'));
  bad('題數不夠', /程式題 \d+ 題，要/, () => { const cut = B.splice(20, 30); return () => { B.splice(20, 0, ...cut); }; });
  bad('重點卡太少', /重點卡 4～6 張/, swap(U, 'cards', U.cards.slice(0, 2)));
  const so = { t: 'num', a: [12, 1], setupOpts: ['20×[[60/100]]'.replace(/\[\[|\]\]/g, ''), ['20×(60/100)', 'x']] }; ok(/也一樣/.test(CK.setupBad(so, MG)), '自檢抓得到「錯的列式算出來也對」');
  // 引擎自己擋：錯法撞答案、選項等值的抽到就重抽（只有 g8、g9）
  const hit = Object.assign(H.num([5, 1], { err: [[[10, 2], '用直徑當半徑', 'calc']] }), {}); ok(MG.errHit(hit) && MG.valSame('√12', '2√3') && !MG.valSame('√12', '3√2'), '引擎認得「值一樣」：10/2＝5、√12＝2√3');
}
console.log(fails ? `${fails} / ${n} FAILED` : `j23-math: OK ${n} checks（單元檔 ${files.length} 個）`); process.exitCode = fails ? 1 : 0;
