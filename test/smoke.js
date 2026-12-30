/* 煙霧測試：node test/smoke.js */
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path'), assert = require('assert');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'roots', 'grammar', 'patterns', 'patterns-2', 'textbook', 'oral'].forEach(n => vm.runInContext(readN(path.join(root, 'data', n + '.js')), ctx, { filename: n + '.js' }));
const W = ctx.window.DATA_WORDS, PH = ctx.window.DATA_PHRASES, R = ctx.window.DATA_ROOTS, G = ctx.window.DATA_GRAMMAR, P = ctx.window.DATA_PATTERNS, TBK = ctx.window.DATA_TEXTBOOK;
// 2026-12-04 年級島：國一、國二文法新主題（push 進 DATA_GRAMMAR）另外載入一份只做格式檢查；G 照舊是原本 19 個（題組、同步預算的斷言以它為準）。檔案還沒到就略過
const GJ = (() => { const c = { window: { DATA_GRAMMAR: [] } }; vm.createContext(c); ['grammar-g7', 'grammar-g8-1', 'grammar-g8-2', 'grammar-g8-3', 'grammar-g8-4'].filter(n => fs.existsSync(path.join(root, 'data', n + '.js'))).forEach(n => vm.runInContext(readN(path.join(root, 'data', n + '.js')), c, { filename: n + '.js' })); return c.window.DATA_GRAMMAR; })();
const KE = require(path.join(root, 'engine.js'));
let checks = 0; const ok = (c, m) => { checks++; assert.ok(c, m); };
const mmUnitFiles = k => [...readN(path.join(root, 'mindmap', k + '.html')).matchAll(/src="data\/(\w+\/unit[\w-]*\.js)/g)].map(m => m[1]);   // 心智圖單元資料檔＝頁面實際載入的，加單元不用改測試

// ---- 資料格式 ----
// 2026-10-18：words-5.js 加入教育部表二「其他常用 800 字」（lv 4，src moe800）
// 2026-10-25：words-6.js 加入全民英檢字表的補充字（src geptkids 小學英檢 16 字、gept1 初級 115 字，lv 1–3）
// 2026-10-25：words-7.js 第 4 批（節日／地名 12 字 lv2–3；初級「國一以上」抽象字 102 字 lv4、src gept1）
const GEPT = W.filter(w => /^gept/.test(w.src)), W1200 = W.filter(w => w.lv <= 3 && !GEPT.includes(w)), W800 = W.filter(w => w.lv === 4);
ok(W1200.length >= 1200 && W1200.length <= 1230, 'words lv1-3 (教育部) ≈ 1200: ' + W1200.length);
ok(W.filter(w => w.lv <= 3).length === 1371, 'words lv1-3 total (含英檢補充字) = 1364＋10-26 補 4 名詞詞條（fall 秋天、watch 手錶、kind 種類、second 秒）＋11-01 六上課本 India、Spain、USA = 1371: ' + W.filter(w => w.lv <= 3).length);
ok(W800.length === 1412 && W800.filter(w => w.src === 'moe800').length === 791 && W800.filter(w => w.src === 'gept1').length === 102 && W800.filter(w => w.src === 'cefrj-a2').length === 519, 'words lv4 = 1412 (moe800 791 + gept1 102 + 11-23 words-8 cefrj-a2 519): ' + W800.length);
ok(GEPT.length === 245 && GEPT.filter(w => w.src === 'geptkids').length === 19 && GEPT.filter(w => w.lv === 4).length === 102, 'GEPT words: 245 (geptkids 19; lv4 102): ' + GEPT.length);
ok(W800.every(w => w.src === 'moe800' || w.src === 'gept1' || w.src === 'cefrj-a2'), 'lv4 → src moe800, gept1 or cefrj-a2');
// 10-18 校對：dumpling、kangaroo、panda 在官方表二（800 字），來源改 moe800，但等級維持 2（不動孩子既有進度）
ok(W1200.filter(w => w.src === 'moe800').map(w => w.w + ':' + w.lv).sort().join() === 'dumpling:2,kangaroo:2,panda:2', 'lv1-3 裡標 moe800 的只有 dumpling/kangaroo/panda（lv 2）');
const seenW = new Set();
W.forEach(w => {
  ['w', 'ipa', 'pos', 'zh', 'ex', 'exZh', 'src'].forEach(k => ok(typeof w[k] === 'string' && w[k].length, `${w.w}.${k}`));
  ok(/^\/.+\/$/.test(w.ipa), 'ipa ' + w.w);
  ok([1, 2, 3, 4].includes(w.lv), 'lv ' + w.w);
  ok(KE.POS[w.pos], 'pos ' + w.w + ' ' + w.pos);
  ok(['moe1200', 'moe800', 'extra', 'textbook', 'geptkids', 'gept1', 'cefrj-a2'].includes(w.src), 'src ' + w.w + ' ' + w.src); // textbook＝課本補充字（2026-10-18 social studies）
  ok(Array.isArray(w.tags) && w.tags.length && w.tags.every(t => KE.TAGS[t]), 'tags ' + w.w);
  ok(w.ex.toLowerCase().includes((w.form || w.w).toLowerCase()), `example contains word/form: ${w.w} → ${w.ex}`);
  const key = KE.wordKey(w); ok(!seenW.has(key), 'duplicate word key ' + key); seenW.add(key);
});
ok(W.filter(w => w.src === 'extra').map(w => w.w).sort().join() === 'giraffe', 'only giraffe is outside the official 2000 list (marked extra)');
// 10-18 校對：lv4 單字的中文不可跟同詞性的其他字一樣（看中文打字題會分不出來）
// 10-18 舊資料同類修正：擴大到全部單字（lv1-3 原有 16 對，如 store／shop、big／large）——同詞性同中文不得無區辨
W.forEach(w => ok(!W.some(x => x !== w && x.pos === w.pos && x.zh === w.zh), 'zh unique within pos (all levels): ' + w.w + ' ' + w.zh));
// 同義字 alts：指到存在、同詞性的字；看中文打字兩個都收（見下方引擎檢查）
// 同拼字可能有好幾個詞條（fall v／n、kind adj／n），找同詞性那個（2026-10-26）
W.filter(w => w.alts).forEach(w => w.alts.forEach(a => ok(a === 'PE class' || W.some(y => y.w === a && y !== w && y.pos === w.pos), 'word alt is a same-pos word: ' + w.w + ' → ' + a)));
// 10-25 第 4 批校對：新抽象字與既有字近義的 15 對互收（stress／pressure、occur／happen、rapid／quick、rapid／fast…），
// 4 個單向（brief→short、simply→just、fries→French fries、R.O.C.→Republic of China）
ok(W.filter(w => w.alts).length === 207, 'words with alts: 14 對互收＋soccer→football＋第 4 批 33 字＋第 5 批全庫近義字 123 字＋10-25 舊字校對 10 字＋10-26 autumn／fall、kind／sort 互收 4 字＋11-23 words-8 7 字＋12-13 PE（PE class）= 207: ' + W.filter(w => w.alts).length);
// 10-25 第 5 批校對 B：全庫近義字互收（anybody／anyone、bike／bicycle、mom／mother、TV／television…67 對互收＋11 個單向）；中文不再寫「（＝anyone）」
const altBoth = (a, b) => [[a, b], [b, a]].every(([x, y]) => (W.find(w => w.w === x).alts || []).includes(y));
ok([['anybody', 'anyone'], ['bike', 'bicycle'], ['mom', 'mother'], ['dad', 'father'], ['TV', 'television'], ['plane', 'airplane'], ['phone', 'telephone'], ['fast', 'quick']].every(([a, b]) => altBoth(a, b)), '10-25 第 5 批：近義字互收');
ok(!W.some(w => /（＝[A-Za-z]/.test(w.zh) && w.w !== "let's"), '中文不寫（＝英文同義字）（會洩答案）');
ok(W.find(w => w.w === 'stress').alts.includes('pressure') && W.find(w => w.w === 'pressure').alts.includes('stress') && W.find(w => w.w === 'happen').alts.includes('occur'), '10-25 校對：stress／pressure、occur／happen 互收');
ok(W.find(w => w.w === 'football').zh === '美式足球；（英國）足球', 'football zh');
const lvCount = [1, 2, 3].map(l => W.filter(w => w.lv === l).length);
ok(lvCount.join() === '401,482,488', 'levels (含英檢補充字) 401/482/488（10-26 +fall 秋天 lv1、watch／kind／second 名詞 lv2；11-01 六上課本 India、Spain、USA lv2）: ' + lvCount);
['cat', 'apple', 'happy', 'Monday', 'noodles'].forEach(w => ok(W.find(x => x.w === w && x.src === 'moe1200'), 'original word kept: ' + w));
const seenM = new Set();
R.forEach(r => {
  ok(r.p && r.m && ['prefix', 'suffix', 'root'].includes(r.t), 'root ' + r.p);
  ok(!seenM.has(r.m), 'duplicate root meaning ' + r.m); seenM.add(r.m);
  ok(r.words.length >= 2 && r.words.length <= 4, 'root words ' + r.p);
  r.words.forEach(w => ok(w.zh && w.parts.join('') === w.w, 'parts ' + w.w));
});
ok(G.length === 19, 'grammar topics'); // 2026-10-18 +do-does-on（翰林五 Unit 2）；2026-10-25 第 2 批 +place、suggest
ok(new Set(G.concat(GJ).map(g => g.id)).size === 19 + GJ.length && GJ.every(g => /^g[78][ab]-/.test(g.id)), 'grammar: 19 + ' + GJ.length + ' 國中新主題, ids unique, 冊別前綴'); // 2026-12-04 年級島
G.concat(GJ).forEach(g => {
  ok(g.id && g.title && g.rules.length && g.ex.length >= 2, 'grammar ' + g.id);
  ok(g.q.length === 30, 'grammar q count ' + g.id); // 原 12 個主題 13 題、10-18 起新增主題 15 題；11-01 第 6 批每個主題補到 30 題
  // 11-01 第 6 批：追加的只能是改錯題（題組固定拿「最後 3 題填空」轉打字，尾端加填空會換掉題組）；打錯句原樣不能判對
  const i0 = G.indexOf(g), n0 = i0 >= 0 && i0 < 12 ? 13 : 15;   // 國中新主題（不在 G）照 15
  // 附加問句（g8b-tag）一定有逗號：只豁免這一個主題（題目已收不打逗號的寫法）
  // 國中新主題沒有舊題組要保：16～30 題可以有填空，只檢查其中的改錯題
  g.q.slice(n0).filter(q => i0 >= 0 || q.type === 'fix').forEach(q => ok(q.type === 'fix' && KE.typeNorm(KE.expandContr(q.wrong)) !== KE.typeNorm(KE.expandContr(q.right)) && (g.id === 'g8b-tag' || !/,/.test(q.right)), 'batch6 fix only, wrong ≠ right when typed, no comma: ' + g.id + ' ' + q.right));
  g.q.forEach((q, i) => { if (q.alts) ok(q.type === 'fill' ? q.alts.every(a => !q.opts.includes(a) && a !== q.a) : q.alts.every(a => a !== q.right), 'grammar alts not in opts: ' + g.id + ':' + i); });
  ok(Array.isArray(g.typed) && g.typed.length === 2 && g.typed.every(t => t.zh && t.en), 'grammar typed ' + g.id);
  g.q.forEach(q => {
    ok(q.why, 'why ' + g.id);
    if (q.type === 'fill') { ok(q.s.includes('___'), 'blank ' + q.s); ok(q.opts.length === 4 && new Set(q.opts).size === 4, 'opts ' + q.s); ok(q.opts.includes(q.a), 'answer in opts: ' + q.s); }
    else { ok(q.type === 'fix' && q.wrong && q.right && q.wrong !== q.right, 'fix ' + q.right); }
  });
});
ok(P.length === 201 && P.every(p => p.id && p.pattern && p.zh && p.ex.length === 5 && p.ex.every(e => e.en && e.zh)), 'patterns: 185 with 5 examples each'); // 2026-10-25 第 5 批 +40（patterns-2.js） // 2026-10-25 第 2 批 +40 // 2026-10-18 +2（翰林五上 Unit 2）＋13（翰林五上 U1/U3/U4、五下 U1–U4）
ok(new Set(P.map(p => p.id)).size === 201, 'pattern ids unique'); // 11-01 六上、六下課本句型各 +8 → 201
ok(P.filter(p => p.lv === 1).length === 86 && P.filter(p => p.lv === 2).length === 68 && P.filter(p => p.lv === 3).length === 47, 'pattern levels 86/68/47'); // 11-01 六上、六下課本句型各 lv1 +6、lv2 +2
// 課本句型：同一個句型裡的中文不重複（看中文選句子才不會兩個都對）
P.filter(p => p.tb).forEach(p => { const z = p.ex.concat(p.extra).map(e => e.zh); ok(new Set(z).size === z.length, 'textbook pattern zh unique: ' + p.id); });
['there-is', 'want-to', 'like-ing', 'time-to', 'how-many', 'can-you', 'lets', 'have-to', 'it-is-to', 'what-do', 'i-think', 'dont'].forEach(id => ok(P.find(p => p.id === id && p.lv === 2), 'original pattern kept as 基本: ' + id));
P.forEach(p => { const all = p.ex.concat(p.extra).map(e => e.en); ok(new Set(all).size === all.length, 'no duplicate sentences in ' + p.id); });
P.forEach(p => p.typed.concat(p.extra).forEach(t => (t.alts || []).forEach(a => ok(a !== t.en && /^[A-Z]/.test(a), 'alt ok ' + a))));
G.concat(GJ).forEach(g => (g.typed || []).forEach(t => (t.alts || []).forEach(a => ok(a !== t.en && /^[A-Z]/.test(a), 'grammar alt ok ' + a))));
// 10-18 校對：新句型的打字題（typed＋extra）有縮寫就要收展開版（反之亦然）
const EXPAND = [[/\bI'm\b/g, 'I am'], [/\bIt's\b/g, 'It is'], [/\bWhat's\b/g, 'What is'], [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bdidn't\b/g, 'did not'], [/\bshouldn't\b/g, 'should not'], [/\bI'll\b/g, 'I will'], [/\b(I|We)'d like\b/g, '$1 would like']];
// 2026-10-25 豁免白名單：Why don't we …? 展開成「Why do not we」不合文法，不要求收（只限這 4 句，其他句照舊檢查）
const NO_EXPAND = ["Why don't we eat out tonight?", "Why don't we play a game?", "Why don't we go to the movies?", "Why don't we take the bus?"];
NO_EXPAND.forEach(en => ok(P.some(p => p.typed.concat(p.extra).some(t => t.en === en)), 'NO_EXPAND sentence exists: ' + en));
P.slice(48).forEach(p => p.typed.concat(p.extra).forEach(t => { if (NO_EXPAND.includes(t.en)) return; const full = EXPAND.reduce((s, [r, v]) => s.replace(r, v), t.en); if (full !== t.en) ok((t.alts || []).includes(full), 'contraction alts: ' + t.en + ' → ' + full); }));
// 10-18 校對：新文法主題的題組會把最後 3 題填空改成打字（沒有選項、alts 為空）→ 答案不可是縮寫
G.slice(12).forEach(g => g.q.filter(q => q.type === 'fill').slice(-3).forEach(q => ok(!/'/.test(q.a), 'typed fill answer not a contraction: ' + g.id + ' ' + q.s)));
P.forEach(p => ok(p.extra.length === 3 && p.extra.every(e => e.en && e.zh) && p.typed.length === 2 && p.typed.every(t => t.zh && t.en), 'pattern extra/typed ' + p.id));

// ---- 引擎 ----
// ---- 片語資料 ----
const PH_TAGS = ['動詞片語', '介系詞片語', '時間', '地點', '日常用語', '形容詞片語', '名詞片語'];
ok(PH.length === 651, 'phrases 651（10-25 擴充第 1 批 +148、第 4 批名詞片語 +7、第 5 批 phrases-2.js +134）: ' + PH.length);
ok(PH.filter(p => p.tag === '名詞片語').map(p => p.id).join() === 'bus-stop,police-station,fire-station,movie-theater,police-officer,mail-carrier,roller-blade', '名詞片語 7 個');
ok(new Set(PH.map(p => p.id)).size === PH.length, 'phrase ids unique');
ok(new Set(PH.map(p => p.p.toLowerCase())).size === PH.length, 'phrases unique');
ok(new Set(PH.map(p => p.zh)).size === PH.length, 'phrase zh unique (en2zh options never ambiguous)');
PH.forEach(p => {
  ok(p.p && p.zh && p.ex && p.exZh && [1, 2, 3].includes(p.lv) && PH_TAGS.includes(p.tag), 'phrase fields ' + p.id);
  ok(p.ex.toLowerCase().includes((p.form || p.p).toLowerCase()), `example contains phrase/form: ${p.id} → ${p.ex}`);
  if (p.form) ok(p.form !== p.p, 'form differs from base ' + p.id);
});
const tBuild0 = process.hrtime.bigint();
const E = new KE.Engine({ words: W, phrases: PH, roots: R, grammar: G, patterns: P, textbook: TBK });
const tBuild1 = process.hrtime.bigint();
const allQs = E.meta.map(m => m.make()); // 整個例題庫每一題都產生一次（含干擾選項）
const tBuild2 = process.hrtime.bigint();
const msEngine = Number(tBuild1 - tBuild0) / 1e6, msBank = Number(tBuild2 - tBuild1) / 1e6;
ok(msEngine < 1000 && msBank < 15000, `bank build time engine ${msEngine.toFixed(0)} ms, all questions ${msBank.toFixed(0)} ms`);
// 單字選擇題：選項不重複、看中文選英文的干擾字中文意思不能一樣
allQs.filter(q => q.module === 'words' && q.options).forEach(q => {
  ok(new Set(q.options).size === q.options.length && q.options.includes(q.answer), 'word options ' + q.id);
  if (q.type === 'zh2en') { const zhOf = new Map(W.map(w => [w.w, w.zh])); ok(q.options.filter(o => o !== q.answer).every(o => zhOf.get(o) !== q.prompt), 'zh2en distractor has same zh: ' + q.id); }
});
ok(new Set(E.meta.map(m => m.id)).size === E.meta.length, 'unique ids');
const counts = {};
Object.keys(KE.TYPES).forEach(type => {
  // withSetOnly：只在題組出的題型（填空拼字、文法打字版）一般練習不出，這裡要一起檢查
  const pool = E.list({ types: [type], allowSpeak: true, withSetOnly: true }).length;
  ok(pool > 0, 'pool ' + type);
  const qs = E.buildQuiz({ types: [type], count: 30, allowSpeak: true, withSetOnly: true });
  ok(qs.length === Math.min(30, pool), `build ${type}: ${qs.length}/${pool}`);
  counts[type] = pool;
  qs.forEach(q => {
    ok(q.id && q.module && q.topic && q.type === type && q.prompt && q.answer, 'shape ' + q.id);
    ok(E.get(q.id).id === q.id, 'get ' + q.id);
    if (q.input === 'chips') ok(q.options.slice().sort().join('|') === q.answer.trim().split(/\s+/).sort().join('|'), 'chips ' + q.id);
    else if (q.options) {
      ok(q.options.includes(q.answer), 'answer in options ' + q.id);
      ok(new Set(q.options).size === q.options.length, 'dup options ' + q.id + ' ' + q.options);
      ok(q.options.length >= 2, 'option count ' + q.id);
    }
    ok(q.oral || E.check(q, q.answer).ok, 'check self ' + q.id); // 🎤 口語考試的參考答案有開放欄 ___，填字後的自我檢查在 test/oral.test.js
  });
});
// 判分細節
const sp = E.get('w:apple:spell'); ok(E.check(sp, '  APPLE ').ok && !E.check(sp, 'aple').ok, 'spell case/trim');
const sk = E.list({ types: ['speak'], allowSpeak: true })[0].make();
ok(!E.check(sk, 'hello').ok, 'speak mismatch');
// 🎤 說說看：單字題＝任一 alternative 等於目標或含有目標（獨立的字）；片語／句子＝整句一樣（忽略大小寫、標點）
const swd = E.get('w:apple:speak'), sph = E.get('ph:get-up:speak'), sst = E.list({ modules: ['patterns'], types: ['speak'], allowSpeak: true })[0].make();
ok(swd && swd.input === 'mic' && swd.speakMode === 'word' && sph.speakMode === 'sentence' && sst.speakMode === 'sentence', 'speak questions for words/phrases/patterns');
ok(E.check(swd, ['Apple.']).ok && E.check(swd, ['and', 'an apple please']).ok && E.check(swd, ['pineapple', 'apples', 'Apple']).at === 2, 'speak word: equal / contains as a word / any alternative');
ok(!E.check(swd, ['pineapple', 'apples', 'happy all']).ok && E.check(swd, ['pineapple']).heard === 'pineapple', 'speak word: not part of another word; heard = first alternative');
ok(E.check(sst, [sst.answer.toUpperCase().replace(/[.!?]$/, '') + '!']).ok && !E.check(sst, ['Well ' + sst.answer]).ok && !E.check(sst, [sst.answer.split(' ').slice(0, -1).join(' ')]).ok, 'speak sentence: whole sentence only, case/punct ignored');
ok(KE.speakNorm("I'm  2 cats, OK?") === 'im two cats ok' && KE.speakNorm('Let’s go!') === KE.speakNorm("let's go"), 'speak normalize: apostrophes, digits → words');
ok(E.check(sph, ['Get up']).ok && !E.check(sph, ['get']).ok && !E.check(swd, []).ok && !E.check(swd, ['']).ok, 'speak phrase / empty');
// How many … are there …?（照國小課本）：主答案有 there；打字／口說也收沒 there 的版本；重組題字卡含 there、只認新句
{
  const hm = P.find(p => p.id === 'how-many'), all = hm.ex.concat(hm.extra, hm.typed).map(e => e.en);
  ok(!all.some(s => /^How many \w+ (are|is) (in|on|at|under)\b/.test(s)), 'how-many: no existence sentence without there');
  const ty = E.get('p:how-many:t1'), sx = E.get('p:how-many:1:speak'), ro = E.get('p:how-many:1:reorder'), xt = E.get('p:how-many:x1:type'), sk0 = E.get('p:how-many:0:speak');
  ok(ty.answer === 'How many people are there in your family?' && E.check(ty, 'how many people are there in your family').ok && E.check(ty, 'How many people are in your family?').ok && !E.check(ty, 'How many people in your family?').ok, 'how-many typed: with / without there');
  ok(E.check(xt, 'How many students are there in your class?').ok && E.check(xt, 'How many students are in your class').ok, 'how-many extra typed: with / without there');
  ok(E.check(sx, ['how many people are there in your family']).ok && E.check(sx, ['how many people are in your family']).ok && !E.check(sx, ['how many people']).ok, 'how-many speak: alts accepted');
  ok(sk0.alts.length === 0 && E.get('g:be:ex0:speak').alts.length === 0, 'speak without alts unchanged');
  ok(ro.answer === 'How many people are there in your family?' && ro.options.some(c => /^there$/i.test(c)) && E.check(ro, ro.answer).ok && !E.check(ro, 'How many people are in your family?').ok, 'how-many reorder: chips include there');
}
ok(E.list({ types: ['speak'], allowSpeak: true }).filter(m => m.module === 'words').length === W.length && E.list({ types: ['speak'], allowSpeak: true }).filter(m => m.module === 'phrases').length === PH.length, 'every word and phrase has a speak question');
ok(E.list({ types: ['speak'] }).length === 0, 'speak hidden without allowSpeak');
// 錯題混入
const mids = E.list({ modules: ['words'] }).slice(0, 5).map(m => m.id);
const only = E.buildQuiz({ count: 10, mistakeRatio: 1, mistakes: mids });
ok(only.length === 5 && only.every(q => mids.includes(q.id)), 'only mistakes');
const mixed = E.buildQuiz({ modules: ['words'], count: 10, mistakeRatio: 0.3, mistakes: mids });
ok(mixed.length === 10 && mixed.filter(q => mids.includes(q.id)).length >= 3, 'mix 30% (at least 3 mistakes; random fill may add more)');
ok(E.buildQuiz({ modules: ['words'], src: 'textbook-x', count: 10 }).length === 0, 'src filter');
// ---- 2026-10-18 舊資料同類修正 ----
// (a) 2026-11-23（家長定）單字自動路徑：等級 1 下架、孩子不選等級／來源，lv2 → lv3 → lv4（含 words-8 新字）由易到難、先出新題；
//     家長範圍 scope（'tb'＝課本、'src:x'＝某個來源）也不含等級 1；錯題一律可以練（等級 1 的錯題照樣出）；例題庫（list）照舊全部列
{
  const byKey = new Map(W.map(w => [KE.wordKey(w), w])), wOf = q => byKey.get(q.id.split(':')[1]) || {}, lvOf = q => wOf(q).lv, srcOf = q => wOf(q).src;
  const E2 = new KE.Engine({ words: W, phrases: PH, roots: R, grammar: G, patterns: P, textbook: TBK }), wq = lv => E2.meta.filter(m => m.module === 'words' && m.lv === lv).map(m => m.id);
  // 2026-11-24（家長定）自動路徑改三級交錯 lv2:lv3:lv4 = 3:2:1（位置輪替、可重現）；某級出完權重分給剩下的；最高 lv4
  const lvN = qs => [2, 3, 4].map(l => qs.filter(q => lvOf(q) === l).length), near321 = ([a, b, c]) => { const t = a + b + c; return t > 0 && Math.abs(a / t - 1 / 2) <= 0.04 && Math.abs(b / t - 1 / 3) <= 0.04 && Math.abs(c / t - 1 / 6) <= 0.04; };
  for (let k = 0; k < 3; k++) { const qs = E2.buildQuiz({ modules: ['words'], count: 300 }); ok(qs.length === 300 && qs.every(q => [2, 3, 4].includes(lvOf(q))) && near321(lvN(qs)), 'auto path interleaves lv2:lv3:lv4 ≈ 3:2:1 in one round: ' + lvN(qs)); }
  { const qs = E2.buildQuiz({ modules: ['words'], count: 30 }), n = lvN(qs); ok(n[0] > n[1] && n[1] > n[2] && n[2] > 0, 'a 30-question round already has all three levels, lv2 > lv3 > lv4: ' + n); }
  { const qs = E2.buildQuiz({ count: 300, allowSpeak: true }).filter(q => q.module === 'words'); ok(qs.every(q => [2, 3, 4].includes(lvOf(q))) && near321(lvN(qs)), 'all modules: words part interleaves ≈ 3:2:1: ' + lvN(qs)); }
  E2.old = new Set(wq(2));
  { const qs = E2.buildQuiz({ modules: ['words'], count: 300 }), [a, b, c] = lvN(qs); ok(a === 0 && Math.abs(b / (b + c) - 2 / 3) <= 0.05, 'lv2 all learned twice → its weight goes to lv3:lv4 ≈ 2:1: ' + [a, b, c]); }
  E2.old = new Set(wq(2).concat(wq(3)));
  const q4 = E2.buildQuiz({ modules: ['words'], count: 300 }); ok(q4.every(q => lvOf(q) === 4), 'lv2+lv3 done → lv4');
  ok(E2.buildQuiz({ modules: ['words'], count: 2000 }).some(q => srcOf(q) === 'cefrj-a2'), 'lv4 includes the new words-8 (cefrj-a2)');
  E2.old = new Set(wq(2).concat(wq(3), wq(4)));
  { const qs = E2.buildQuiz({ modules: ['words'], count: 300 }); ok(qs.every(q => lvOf(q) !== 1) && near321(lvN(qs)), 'everything old → old pass again, interleaved, still never lv1: ' + lvN(qs)); }
  E2.old = new Set(); E2.isLearned = id => (byKey.get(id.slice(5)) || {}).lv === 2;
  { const [a, b, c] = lvN(E2.buildQuiz({ modules: ['words'], count: 300 })); ok(a === 0 && b > c && c > 0, '「學會了」的字當舊題：lv2 全部學會 → lv3、lv4 交錯: ' + [a, b, c]); }
  E2.isLearned = null;
  for (let k = 0; k < 3; k++) ok(E2.buildQuiz({ modules: ['words'], count: 3000 }).every(q => [2, 3, 4].includes(lvOf(q))), 'lv1 never in the auto path, nothing above lv4');
  ok(E2.buildQuiz({ modules: ['words'], lv: '', src: '', count: 200 }).every(q => lvOf(q) !== 1), 'old saved settings (lv "") → auto path');
  const qg = E2.buildQuiz({ modules: ['words'], scope: 'src:gept1', count: 300 });
  ok(qg.length === 300 && qg.every(q => srcOf(q) === 'gept1' && lvOf(q) !== 1) && lvN(qg).every(n => n > 0), 'parent scope src:gept1 → only gept1, no lv1, levels interleaved: ' + lvN(qg));
  // 2026-11-24 第二輪：新題每級裡照資料順序（不洗牌）、一回一個字只出一題；答對 2 次／按了學會的跳過 → 下一回往後取，不會卡在同一批
  { E2.old = new Set(); E2.isLearned = null;
    const eqJ = (a, b) => JSON.stringify(a) === JSON.stringify(b), L2 = W.filter(w => w.lv === 2).map(KE.wordKey), keyOf = q => q.id.split(':')[1], wkeys = qs => qs.map(keyOf);
    const r1 = E2.buildQuiz({ modules: ['words'], count: 30 }), k1 = wkeys(r1), n2 = r1.filter(q => lvOf(q) === 2).length;
    ok(new Set(k1).size === 30 && eqJ(r1.filter(q => lvOf(q) === 2).map(keyOf).sort(), L2.slice(0, n2).sort()), 'quiz: lv2 words come in data order (first ' + n2 + ' lv2 words), 30 distinct words in one round');
    ok(eqJ(wkeys(E2.buildQuiz({ modules: ['words'], count: 30 })).sort(), k1.slice().sort()), 'quiz: deterministic word choice (same words when nothing changed)');
    E2.old = new Set(E2.meta.filter(m => m.module === 'words' && k1.includes(m.id.split(':')[1])).map(m => m.id));
    const r2 = E2.buildQuiz({ modules: ['words'], count: 30 }), k2 = wkeys(r2), m2 = r2.filter(q => lvOf(q) === 2).map(keyOf);
    ok(!k2.some(k => k1.includes(k)) && eqJ(m2.slice().sort(), L2.slice(n2, n2 + m2.length).sort()), 'quiz: words answered right twice are skipped → next round takes the next words in order (not stuck)');
    E2.old = new Set(); E2.isLearned = id => L2.slice(0, 5).includes(id.slice(5));
    ok(!wkeys(E2.buildQuiz({ modules: ['words'], count: 30 })).some(k => L2.slice(0, 5).includes(k)), 'quiz: 「學會了」的字跳過');
    E2.isLearned = null;
    const few = E2.buildQuiz({ modules: ['words'], scope: 'src:geptkids', count: 20 });
    ok(few.length === 20 && new Set(wkeys(few)).size === W.filter(w => w.src === 'geptkids' && w.lv !== 1).length, 'quiz: small scope still fills the round (same word, other question types) ' + few.length); }
  // 2026-11-24 家長範圍「只背等級 2／3／國中（lv4）」：只出那一級；等級 1 不能選
  [2, 3, 4].forEach(l => { const qs = E2.buildQuiz({ modules: ['words'], scope: 'lv:' + l, count: 300 }); ok(qs.length === 300 && qs.every(q => lvOf(q) === l), 'parent scope lv:' + l + ' → only level ' + l); });
  ok(KE.wordScopeOk('lv:3', { lv: 3 }) && !KE.wordScopeOk('lv:3', { lv: 2 }) && !KE.wordScopeOk('lv:4', { lv: 3 }) && !KE.wordScopeOk('lv:1', { lv: 1 }) && W.filter(w => KE.wordScopeOk('lv:2', w)).length === 482 && [2, 3, 4].reduce((n, l) => n + W.filter(w => KE.wordScopeOk('lv:' + l, w)).length, 0) === W.filter(w => KE.wordScopeOk('', w)).length, 'wordScopeOk lv:<n>: lv2 = 482 words, lv2+lv3+lv4 = the whole path, lv1 never');
  const qt = E2.buildQuiz({ modules: ['words'], scope: 'tb', count: 300 });
  ok(qt.length && qt.every(q => (wOf(q).tb || []).length && lvOf(q) !== 1), 'parent scope tb → textbook words only, no lv1');
  ok(KE.wordScopeOk('', { lv: 2 }) && !KE.wordScopeOk('', { lv: 1 }) && !KE.wordScopeOk('tb', { lv: 1, tb: ['x'] }) && KE.wordScopeOk('src:moe800', { lv: 4, src: 'moe800' }) && !KE.wordScopeOk('src:moe800', { lv: 4, src: 'gept1' }), 'wordScopeOk');
  ok(KE.lvWeave([{ w: 'a', lv: 4 }, { w: 'b', lv: 2 }, { w: 'c', lv: 3 }, { w: 'd', lv: 2 }]).map(w => w.w).join('') === 'bcda' && !('pathSort' in KE), 'word cards: lvWeave order (learned cards stay in place; pathSort removed)');
  // lvWeave：每 6 張 3 張 lv2、2 張 lv3、1 張 lv4（2,3,2,4,2,3），每級照原順序；lv3 用完後剩 lv2:lv4；lv1 等不在輪替裡的放最後
  { const mk = (l, n) => Array.from({ length: n }, (_, i) => ({ w: 'L' + l + '_' + i, lv: l })), ws = mk(4, 4).concat(mk(2, 9), mk(3, 2), [{ w: 'x', lv: 1 }]), out = KE.lvWeave(ws);
    ok(out.map(w => w.lv).join('') === '232423' + '2242' + '2242' + '41' && out.filter(w => w.lv === 2).map(w => w.w).join() === mk(2, 9).map(w => w.w).join(), 'lvWeave: 3:2:1 by position, in-level order kept, exhausted level skipped: ' + out.map(w => w.lv).join(''));
    ok(KE.lvWeave(ws, 3).map(w => w.lv).slice(0, 6).join('') === '423232', 'lvWeave start offset'); }
  // 錯題一律可以練：等級 1、範圍外的錯題都出
  const m1 = wq(1).slice(0, 3), m4 = E2.list({ modules: ['words'], lv: 4, src: 'gept1' }).slice(0, 3).map(m => m.id);
  ok(E2.buildQuiz({ count: 10, mistakeRatio: 1, mistakes: m1 }).length === 3, 'only-mistakes: lv1 mistakes still practiced');
  ok(E2.buildQuiz({ modules: ['words'], scope: 'src:moe800', count: 10, mistakeRatio: 1, mistakes: m4 }).length === 3 && E2.buildQuiz({ count: 10, mistakeRatio: 1, mistakes: m4 }).length === 3, 'only-mistakes: out-of-scope mistakes still practiced');
  ok(E2.buildQuiz({ modules: ['words'], count: 10, mistakeRatio: 0.3, mistakes: m1 }).filter(q => m1.includes(q.id)).length === 3, 'mix 30%: lv1 mistakes mixed in');
  ok(E2.round({ ids: m1, mode: 'mistakes', count: 30 }).filter(q => m1.includes(q.id)).length === 3, '錯題庫「只練錯題」(ids): lv1 mistakes');
  ok(E.list({ modules: ['words'] }).some(m => m.lv === 4) && E.list({ modules: ['words'] }).some(m => m.lv === 1), 'bank list still has lv1 and lv4');
}
// (b) 同義字：看中文打字兩個都收；看中文選英文、看英文選中文不拿同義字當干擾
W.filter(w => w.alts).forEach(w => {
  const k = KE.wordKey(w), ty = E.get(`w:${k}:type`);
  ok(w.alts.every(a => E.check(ty, a).ok) && E.check(ty, w.w).ok && !E.check(E.get(`w:${k}:spell`), w.alts[0]).ok, 'synonym typed: ' + w.w + ' / ' + w.alts);
  for (let i = 0; i < 6; i++) {
    ok(!E.get(`w:${k}:zh2en`).options.some(o => w.alts.includes(o)), 'synonym not a zh2en distractor: ' + w.w);
    const zhs = W.filter(x => w.alts.includes(x.w)).map(x => x.zh); ok(!E.get(`w:${k}:en2zh`).options.some(o => zhs.includes(o)), 'synonym zh not an en2zh distractor: ' + w.w);
  }
});
ok(E.check(E.get('w:shop:type'), 'store').ok && E.check(E.get('w:store:type'), 'shop').ok && E.check(E.get('w:soccer:type'), 'football').ok && !E.check(E.get('w:football:type'), 'soccer').ok, 'store/shop both ways; soccer accepts football (not the reverse)');
// (c) 縮寫／展開互收：所有句子打字題（文法、句型 typed／加練句／例句、片語）答案或 alts 的「全部展開」「全部縮寫」版都要收
{
  const CONTRACT = [
    [/\bI am (?=\w)/g, "I'm "], [/\b(You|you|We|we|They|they) are (?=\w)/g, "$1're "], [/\b(He|he|She|she|It|it|That|that|What|what|Where|where|Who|who|There|there) is (?=\w)/g, "$1's "],
    [/\bdo not\b/g, "don't"], [/\bDo not\b/g, "Don't"], [/\bdoes not\b/g, "doesn't"], [/\bdid not\b/g, "didn't"], [/\bis not\b/g, "isn't"], [/\bare not\b/g, "aren't"],
    [/\bwas not\b/g, "wasn't"], [/\bwere not\b/g, "weren't"], [/\bcannot\b/g, "can't"], [/\bwill not\b/g, "won't"], [/\bshould not\b/g, "shouldn't"],
    [/\b(I|You|We|They|He|She|It) will (?=\w)/g, "$1'll "], [/\b(I|We|They|You) would like\b/g, "$1'd like"]
  ];
  const contract = x => CONTRACT.reduce((t, [r, v]) => t.replace(r, v), x);
  let n = 0;
  E.meta.filter(m => KE.isTyped(m) && ['zh2en-type', 'grammar-fill-type', 'grammar-fix-type'].includes(m.type) && m.module !== 'words').forEach(m => {
    const q = m.make();
    [q.answer].concat(q.alts || []).forEach(f => [KE.expandContr(f), contract(f)].forEach(v => { if (v.toLowerCase() !== f.toLowerCase()) { n++; ok(E.check(q, v).ok, 'contraction both ways: ' + q.id + ' ' + f + ' → ' + v); } }));
  });
  ok(n > 150, 'contraction variants checked: ' + n);
  const ty = id => E.get(id);
  ok(E.check(ty('p:i-dont-like:x0:type'), 'I do not like bugs.').ok && E.check(ty('p:time-to:x1:type'), 'It is time to go home').ok && E.check(ty('p:i-am:x0:type'), "I'm tired").ok, 'old pattern extras: don\'t / It\'s / I\'m both ways');
  ok(E.check(ty('p:because:t0'), "I'm hungry because I did not eat breakfast.").ok, 'mixed contraction + expansion accepted');
  // 10-25 第 5 批：'d better ＝ had better 由 engine 縮寫表處理（句型資料不再手寫展開版 alts）
  ok(KE.expandContr("You'd better hurry") === 'you had better hurry' && E.check(ty('p:had-better:x0:type'), 'You had better wear a coat.').ok && E.check(ty('p:had-better:t1'), 'You had better not eat too much').ok && E.check(E.get('p:had-better:0:speak'), ['you had better hurry']).ok && !P.find(p => p.id === 'had-better').ex.concat(P.find(p => p.id === 'had-better').extra, P.find(p => p.id === 'had-better').typed).some(e => (e.alts || []).some(a => /had better/.test(a))), "had better: 'd better 展開互收（engine）");
  ok(!E.check(ty('p:time-to:x1:type'), 'Its time to go home').ok && !E.check(ty('p:lets:t1'), 'Let us sing').ok, "its ≠ it's; Let's not expanded");
  const sp = E.get('p:i-am:0:speak'); ok(E.check(sp, ["I'm a student"]).ok && E.check(sp, ['I am a student']).ok && E.check(E.get('p:i-dont-like:0:speak'), ['I do not like ' + E.get('p:i-dont-like:0:speak').answer.replace(/^I don't like /, '')]).ok, 'speak: contraction both ways');
}
// (d) 文法填空改打字（看不到選項）：答案不唯一的題要有 hint（原形字或中文）或 alts；alts 不可在選項裡
{
  const UNIQUE = ['be:11', 'present:10', 'progressive:11', 'past:11', 'future:10', 'article:8', 'pronoun:10', 'pronoun:11', 'prep:8', 'prep:11', 'wh:9', 'wh:10', 'wh:11',
    'there-be:7', 'there-be:8', 'there-be:9', 'past-be:7', 'past-be:8', 'past-be:9', 'countable:7', 'countable:8', 'countable:9', 'frequency:7', 'frequency:8', 'frequency:9']; // 看句子就只有一個答案
  let nTyped = 0;
  G.forEach(g => {
    g.q.forEach((q, i) => { if (q.alts) ok(q.type === 'fill' ? q.alts.every(a => !q.opts.includes(a) && a !== q.a) : q.alts.every(a => a !== q.right), 'grammar alts not in opts: ' + g.id + ':' + i); });
    E.sets[KE.grammarItemId(g)].filter(id => /:type$/.test(id) && !/:t\d+$/.test(id)).forEach(id => {
      const i = +id.split(':')[2], q = g.q[i]; nTyped++;
      ok(UNIQUE.includes(g.id + ':' + i) || q.hint || (q.alts && q.alts.length), 'typed fill needs hint/alts (answer not unique without options): ' + g.id + ':' + i + ' ' + (q.s || q.right));
      if (q.hint) ok(E.get(id).sub.includes(q.hint), 'hint shown in typed sub: ' + id);
    });
  });
  ok(nTyped === 57, 'typed fills in grammar sets: ' + nTyped);
  const cm = E.get('g:modal:11:type'); ok(cm.prompt === '___ I use your pen?' && E.check(cm, 'Can').ok && E.check(cm, 'May').ok && E.check(cm, 'could').ok && !E.check(cm, 'Do').ok, 'Can / May / Could all correct (typed)');
  ok(E.check(E.get('g:modal:11:speak'), ['May I use your pen']).ok && E.get('g:modal:11').options.filter(o => ['Can', 'May', 'Could'].includes(o)).length === 1, 'Can/May: speak accepts May; choice version has one correct option');
  ok(E.get('g:plural:11:type').sub === '打出空格裡的字（提示：toy）' && E.get('g:pronoun:8:type').sub.includes('我們') && E.get('g:modal:10:type').sub.includes('必須'), 'hints: Many ___ are in the box (toy) / ___ are playing (我們) / ___ be quiet (必須)');
  ok(E.get('g:plural:11:speak').answer === 'Many toys are in the box.' && E.get('g:plural:11').title === 'Many toys are in the box.', 'hint does not leak into sentence / speak');
}

// ---- 📘 課本單元（2026-10-18 翰林 Here We Go! 五上／五下）----
{
  const IDS = ['hanlin-5-u1', 'hanlin-5-u2', 'hanlin-5-u3', 'hanlin-5-u4', 'hanlin-6-u1', 'hanlin-6-u2', 'hanlin-6-u3', 'hanlin-6-u4', 'hanlin-7-u1', 'hanlin-7-u2', 'hanlin-7-u3', 'hanlin-7-u4', 'hanlin-8-u1', 'hanlin-8-u2', 'hanlin-8-u3', 'hanlin-8-u4'];
  ok(TBK.map(x => x.id).join() === IDS.join() && new Set(TBK.map(x => x.id)).size === TBK.length, 'textbook units in book/unit order: ' + TBK.map(x => x.id));
  ok(TBK.every(u => u.id === 'hanlin-5-u2' ? !u.draft : u.draft === true), 'draft flag: all units except U2 (Yoda textbook) are 待課本核對');
  const SECS = ['一、聽力', '二、選擇', '三、填空', '四、重組', '五、中翻英', '六、回答問句'];
  TBK.forEach(u => {
    const U = u.id, it = E.tbItems(U), tag = ' [' + U + ']';
    ok(E.tbUnit(U) === u && /^[五六][上下] Unit \d /.test(u.title) && u.groups.length >= 2, 'unit title / groups' + tag);
    // 分組裡的每個字都有 tb 標記，有 tb 標記的字都在分組裡（不重複新增：一個字只有一筆）
    const wk = it.words.map(KE.wordKey).sort().join(), gw = u.groups.flatMap(g => g.words || []), gp = u.groups.flatMap(g => g.phrases || []);
    ok(gw.slice().sort().join() === wk && gp.slice().sort().join() === it.phrases.map(x => x.id).sort().join() && new Set(gw).size === gw.length, 'unit groups == tb-tagged words/phrases' + tag + ' ' + wk);
    ok(gw.concat(gp).every(k => (u.tz || {})[k]), 'every unit word has textbook zh (tz)' + tag);
    ok(u.patterns.join() === it.patterns.map(x => x.id).join() && u.patterns.length >= 1 && u.grammar.slice().sort().join() === it.grammar.map(g => g.id).sort().join(), 'unit def patterns/grammar match tb tags' + tag);
    it.patterns.forEach(pt => ok(E.sets[KE.patternItemId(pt)].length === 15, 'pattern set 15 ' + pt.id));
    // 句子與問答的資料品質
    const sk = u.sents.map(x => x.key), rk = u.replies.map(x => x.key);
    ok(new Set(sk).size === sk.length && new Set(rk).size === rk.length && u.sents.length >= 8 && u.replies.length >= 8, 'sents / replies keys unique' + tag);
    u.sents.forEach(x => { ok(x.en && x.zh && /^[A-Z]/.test(x.en) && /[.?!]$/.test(x.en), 'sent shape ' + x.key + tag); (x.blanks || []).forEach(bl => ok(bl.opts.length === 4 && new Set(bl.opts).size === 4 && bl.opts.includes(bl.w), 'blank opts ' + x.key + ' ' + bl.fam + tag)); });
    u.replies.forEach(r => ok(r.q && r.cue && r.kind && r.wrong.length === 3 && new Set(r.wrong.concat(r.en)).size === 4, 'reply wrong options distinct ' + r.key + tag));
    E.meta.filter(m => m.module === 'textbook' && m.topic === U).forEach(m => {
      const q = m.make();
      if (q.options && q.input !== 'chips') ok(q.options.length === 4 && new Set(q.options).size === 4 && q.options.includes(q.answer), 'tb options ' + q.id);
      if (m.type === 'tb-fill' || m.type === 'tb-fill-type') ok((q.prompt.match(/___/g) || []).length === 1, 'one blank ' + q.id + ' ' + q.prompt);
      // 🎤 口語考試的參考答案含開放欄 ___（類別關鍵字要填了才判對），自我檢查改在 test/oral.test.js 填字後做
      if (!q.oral) ok(E.check(q, q.answer).ok && (q.alts || []).every(x => E.check(q, x).ok), 'tb self/alts ' + q.id);
      if (KE.isTyped(q) && q.type !== 'tb-write') { const full = KE.expandContr(q.answer); if (full !== q.answer.toLowerCase()) ok(E.check(q, full).ok && E.check(q, full.toUpperCase()).ok, 'tb typed accepts expansion: ' + q.id + ' → ' + full); }
      if (/^tb:[^:]+:anst?:/.test(q.id)) ok(!q.speakText.includes(q.answer), 'short-answer audio does not read the answer ' + q.id);
    });
    // 專屬題（練習）：一輪 12 題＋🎤 1 題（裝置支援才出）；選擇類在前、🎤、打字最後；同一輪同一句（card）不重複
    for (let k = 0; k < 10; k++) {
      const a = E.tbPractice(U, { speak: true }), b = E.tbPractice(U, { speak: false }), rank = a.map(KE.typedRank);
      const cards = a.map(q => E.byId[q.id].card).filter(c => c != null);
      ok(a.length === 13 && b.length === 12 && !b.some(q => q.type === 'speak') && rank.every((r, i) => !i || r >= rank[i - 1]) && new Set(cards).size === cards.length && a.every(q => q.module === 'textbook'), 'tbPractice 13/12, typed last, cards unique' + tag); // 2026-11-01 起句子少的單元也不准重複（engine tbBlanks 先換家族再放寬）
      ok(['tb-fill', 'tb-fill-type', 'tb-answer', 'tb-answer-type', 'reorder', 'speak', 'tb-listen'].every(t => a.some(q => q.type === t)), 'tbPractice covers blanks, answers, reorder, speak, listening' + tag);
    }
    // 考試：20 題、每題 5 分、六大題照順序、不出 🎤、每次隨機；回答問句兩題的 kind 不同
    const ex1 = E.tbExam(U), ex2 = E.tbExam(U);
    for (let k = 0; k < 15; k++) {
      const ex = E.tbExam(U), secs = [...new Set(ex.map(q => q.sec))], cnt = SECS.map(s => ex.filter(q => q.sec === s).length);
      ok(ex.length === 20 && ex.reduce((s, q) => s + q.pts, 0) === 100 && secs.join() === SECS.join() && cnt.join() === '4,5,3,3,3,2' && !ex.some(q => q.type === 'speak') && new Set(ex.map(q => q.id)).size === 20, 'tbExam 20 / 100 pts / sections ' + cnt + tag);
      ok(ex.filter(q => q.sec === '一、聽力').every(q => q.auto && q.play && q.options) && ex.filter(q => q.sec !== '一、聽力').every(q => !q.play && !q.auto) && ex.filter(q => q.module === 'words').every(q => it.words.some(w => q.id.split(':')[1] === KE.wordKey(w))), 'tbExam listening auto-plays only; word questions are unit words' + tag);
      const kinds = ex.filter(q => q.sec === '六、回答問句').map(q => E.byId[q.id].kind);
      ok(kinds.length === 2 && kinds[0] !== kinds[1] && ex.every(q => E.check(q, q.answer).ok), 'tbExam answer section: 2 different kinds; self-check' + tag);
    }
    ok(ex1.map(q => q.id).join() !== ex2.map(q => q.id).join(), 'tbExam random each time' + tag);
    ok(E.topicLabel('textbook:' + U) === u.title, 'textbook topic label' + tag);
  });
  // ---- 五上 Unit 2（Yoda 提供課本內容）細項 ----
  const U = 'hanlin-5-u2', u = E.tbUnit(U), it = E.tbItems(U);
  ok(u.title === '五上 Unit 2 Do You Have PE Class on Monday?', 'U2 renamed');
  ok(it.words.map(KE.wordKey).sort().join() === 'art,chinese,class,english,follow,math,monday,music,park,pe,science,social-studies,thursday,tuesday,wednesday', 'U2 unit words (tb tags)');
  ok(it.phrases.map(p => p.id).join() === 'in-a-hurry' && it.patterns.map(p => p.id).join() === 'do-you-have-class,does-he-have-class' && it.grammar.map(g => g.id).join() === 'do-does-on', 'U2 phrase / patterns / grammar');
  ['art', 'Chinese', 'English', 'math', 'music', 'PE', 'science', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'class', 'park', 'follow'].forEach(w => ok(W.filter(x => x.w === w).length === 1 && W.find(x => x.w === w).src === 'moe1200', 'textbook word not duplicated, kept moe1200: ' + w));
  const ss = W.find(x => x.w === 'social studies'); ok(ss && ss.src === 'textbook' && ss.lv === 2 && E.itemSet('word:social-studies').length === 6, 'social studies added as textbook word');
  it.patterns.forEach(p => ok(p.ex.concat(p.extra, p.typed).every(e => !/\b(an?|the) (art|Chinese|English|math|music|PE|science|social studies) class\b/.test(e.en)) && p.ex.concat(p.extra, p.typed).every(e => !/\b(monday|tuesday|wednesday|thursday)\b/.test(e.en)), 'no article before class + days capitalised: ' + p.id));
  ok(E.sets['grammar:do-does-on'].length === 15 && E.get('g:do-does-on:13:type').sub.includes('Do 或 Does') && E.check(E.get('g:do-does-on:13:type'), 'does').ok, 'grammar do-does-on set 15 + hints');
  (u.dialog.choose || []).forEach(c => ok(c.options.includes(c.answer) && new Set(c.options).size === 4, 'dialog choose ' + c.id));
  for (let k = 0; k < 15; k++) ok(E.tbExam(U).filter(q => q.sec === '六、回答問句').map(q => q.id.slice(-1)).sort().join() === 'n,y', 'U2 exam: one ⭕ one ❌');
  const tbT = E.meta.filter(m => m.module === 'textbook' && m.topic === U && KE.isTyped(m) && m.type !== 'tb-write');   // ✍️ 完整句子書寫另外算（test/en-write.test.js）
  ok(tbT.length === 96 * 4 + 192 + 3, 'U2 typed questions (same ids as first release): ' + tbT.length);
  const C = id => E.get(id);
  ok(E.check(C('tb:hanlin-5-u2:anst:you:art:tuesday:n'), 'No, I do not.').ok && E.check(C('tb:hanlin-5-u2:anst:you:art:tuesday:n'), "no I don't").ok && !E.check(C('tb:hanlin-5-u2:anst:you:art:tuesday:n'), "No, I doesn't.").ok && E.check(C('tb:hanlin-5-u2:anst:she:art:tuesday:y'), 'yes she does').ok && !E.check(C('tb:hanlin-5-u2:anst:she:art:tuesday:y'), 'Yes, she do.').ok, 'short answers: contraction / comma / wrong aux');
  ok(E.check(C('tb:hanlin-5-u2:ask:he:pe:monday'), 'Does he have P.E. class on Monday?').ok && E.check(C('tb:hanlin-5-u2:zh:you:social-studies:thursday'), 'Do you have social studies on Thursday').ok && !E.check(C('tb:hanlin-5-u2:zh:you:math:monday'), 'Do you have a math class on Monday?').ok && !E.check(C('tb:hanlin-5-u2:zh:he:math:monday'), 'Does he has math class on Monday?').ok && !E.check(C('tb:hanlin-5-u2:zh:he:math:monday'), 'Do he have math class on Monday?').ok, 'ask/zh typed: P.E., drop class ok; article / has / Do he wrong');
  ok(E.check(C('tb:hanlin-5-u2:dl:2:type'), 'I am in a hurry').ok && E.check(C('tb:hanlin-5-u2:dd:she:art:monday:type'), 'does').ok && !E.check(C('tb:hanlin-5-u2:dd:she:art:monday:type'), 'do').ok && E.check(C('tb:hanlin-5-u2:on:he:art:monday:type'), 'ON').ok, "dialog I'm ↔ I am; Do/Does & on typed");
  ok(C('tb:hanlin-5-u2:dd:you:math:monday').prompt === '___ you have math class on Monday?' && C('tb:hanlin-5-u2:on:she:pe:thursday').prompt === 'Does she have PE class ___ Thursday?' && C('tb:hanlin-5-u2:ans:he:music:wednesday:y').options.slice().sort().join('|') === "No, he doesn't.|Yes, he do.|Yes, he does.|Yes, she does." && C('tb:hanlin-5-u2:ans:you:art:tuesday:n').options.slice().sort().join('|') === "No, I doesn't.|No, I don't.|No, you don't.|Yes, I do.", 'U2 question shapes (textbook style, ids unchanged)');
  // ---- 其他單元的寫法抽查 ----
  ok(E.check(C('tb:hanlin-5-u1:anst:n:monday:tuesday'), "No, it is not. It is Tuesday.").ok && !E.check(C('tb:hanlin-5-u1:anst:y:monday'), 'Yes, it does.').ok && C('tb:hanlin-5-u1:isit:q:friday').prompt === '___ it Friday today?', 'U1: Is it … today? / Yes, it is.');
  ok(C('tb:hanlin-5-u3:pl:go:she:post-office').prompt === "She's going to the ___." && E.check(C('tb:hanlin-5-u3:zh:go:i:park'), 'I am going to the park').ok && !E.check(C('tb:hanlin-5-u3:zh:go:i:park'), "I'm going to park.").ok, 'U3: going to the + place');
  ok(E.check(C('tb:hanlin-5-u4:anst:hm:3:lion'), 'There are 3 lions.').ok && E.check(C('tb:hanlin-5-u4:anst:hm:1:koala'), 'There is one koala').ok && !E.check(C('tb:hanlin-5-u4:anst:hm:3:lion'), 'There are three lion.').ok && C('tb:hanlin-5-u4:like:dl:she:zebra').prompt === 'Does she ___ zebras?', 'U4: How many … are there? / plural / like');
  ok(E.check(C('tb:hanlin-6-u1:zh:my:feet'), 'My foot hurts.').ok && !E.check(C('tb:hanlin-6-u1:anst:my:feet'), 'My feet hurts.').ok && C('tb:hanlin-6-u1:hurt:his:eyes').answer === 'hurt' && C('tb:hanlin-6-u1:hurt:my:foot').answer === 'hurts', 'U5-1 hurts / hurt');
  ok(C('tb:hanlin-6-u2:has:s:she:fever').answer === 'has' && C('tb:hanlin-6-u2:has:s:you:fever').answer === 'have' && C('tb:hanlin-6-u2:a:q:he:headache').prompt === 'Does he have ___ headache?' && W.filter(x => x.w === 'cold').map(x => KE.wordKey(x)).sort().join() === 'cold,cold-sick', 'U6-2 have/has, a, cold (sick) separate id');
  ok(E.check(C('tb:hanlin-6-u3:anst:n:bread:lunch'), 'No, thank you. I would like some chicken.').ok && E.check(C('tb:hanlin-6-u3:zh:id:soup'), 'I would like some soup').ok, "U6-3 I'd like ↔ I would like");
  ok(C("tb:hanlin-6-u4:own:it:tony-s:umbrella").answer === "Tony's" && E.check(C('tb:hanlin-6-u4:anst:pl:glasses:those:amy-s'), "They're Amy's glasses.").ok && !E.check(C('tb:hanlin-6-u4:anst:sg:cap:this:my'), 'It is me cap.').ok, "U6-4 possessives / They're");
  ok(E.list({ modules: ['textbook'] }).length === 0 && E.buildQuiz({ count: 300, allowSpeak: true }).every(q => q.module !== 'textbook') && E.list({ ids: ['tb:hanlin-5-u2:zh:you:math:monday'] }).length === 1, 'textbook questions only in textbook pages (but redo by id works)');
  { const CK = require(path.join(root, 'kids-coins.js'))._core, ev = it => ({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 });
    ok(CK.validEvent(ev('english:textbook')) && CK.validEvent(ev('english:test')) && !CK.validEvent(ev('english:textbooks')) && !CK.validEvent(ev('math:test')), 'kids-coins: english:textbook / english:test valid'); }
  ok(['learn', 'practice', 'test'].every(k => readN(path.join(root, 'app.js')).includes(`['${k}',`)) && /<script src="data\/textbook\.js(\?v=[0-9a-f]+)?"><\/script>(\s*<script src="data\/textbook-g[78][a-z0-9-]*\.js(\?v=[0-9a-f]+)?"><\/script>)*\s*<script src="data\/oral\.js(\?v=[0-9a-f]+)?"><\/script>/.test(readN(path.join(root, 'index.html'))), 'app tabs + index loads textbook.js (＋國一、國二英文 textbook-g7*／g8*.js) then oral.js');
}

// ---- 學會紀錄 ----
ok(KE.fmtTaipei('2026-10-05T12:31:09Z') === '10/05 20:31' && KE.fmtTaipei('2026-10-05T16:05:00Z', true) === '2026-10-06 00:05:00', 'taipei time');
ok(KE.fmtTaipei('') === '' && KE.fmtTaipei('bad') === '', 'taipei time empty/bad');
const allItems = W.map(KE.wordItemId).concat(PH.map(KE.phraseItemId), R.map(KE.rootItemId), G.map(KE.grammarItemId), P.map(KE.patternItemId));
// 片語：題組 7 題（2026-10-23 起選 4＋打字 3）、打字最後；填空題干擾選項不等於答案、空格只有一個；小測驗＝看中文選＋填空＋打字，3/3
const PH_ADV = ['時間', '地點', '介系詞片語'], PH_VERB = ['動詞片語', '日常用語'], PH_BY_OPT = {}; // 10-25 第 5 批：動詞片語／日常用語（多是祈使句）也互不當填空干擾
PH.forEach(x => [...new Set([x.p, x.form].filter(Boolean))].forEach(s => (PH_BY_OPT[s] = PH_BY_OPT[s] || []).push(x)));
// 10-25 舊片語校對：a little／too much 也算副詞性（放句尾當程度副詞也通）、one more time 也算動詞性（能單獨當一句話）；兩邊的家有交集就不當填空干擾
const PH_FAM2 = { 'a-little': 'ADV', 'too-much': 'ADV', 'one-more-time': 'VERB', 'good-idea': 'ADV', 'excuse-me': 'ADV', 'a-few': 'ADV' };
const PH_FAMS = x => [PH_ADV.includes(x.tag) ? 'ADV' : PH_VERB.includes(x.tag) ? 'VERB' : x.tag].concat(PH_FAM2[x.id] || []);
{ const opts = id => { const o = new Set(); for (let k = 0; k < 300; k++) E.get(`ph:${id}:fill`).options.forEach(v => o.add(v)); return o; };
  const ed = opts('every-day'), ob = opts('on-the-bus'), gm = opts('good-morning'), al = opts('a-little'), om = opts('one-more-time');
  ok(!ed.has('a little') && !ed.has('too much') && !ob.has('too much'), '10-25 校對：a little／too much 不當時間、地點片語的填空干擾（I study English ___.／Don\'t eat ___.）');
  ok(!gm.has('one more time'), '10-25 校對：one more time 不當日常用語的填空干擾（___, Ms. Lin!）');
  ok([...al].every(o => o === 'a little' || (PH_BY_OPT[o] || []).every(x => !PH_ADV.includes(x.tag) && x.tag !== '形容詞片語')) && [...om].every(o => o === 'one more time' || (PH_BY_OPT[o] || []).every(x => !PH_ADV.includes(x.tag) && !PH_VERB.includes(x.tag))), '10-25 校對：兩家都算的片語，自己的填空干擾也避開兩家');
  ok([...ed].some(o => (PH_BY_OPT[o] || []).some(x => x.tag === '形容詞片語')), '10-25 校對：其他形容詞片語照舊可當時間片語的干擾'); }
const phAlt = (a, b) =>[[a, b], [b, a]].some(([u, v]) => (u.fillAlts || []).some(s => [v.p, v.form].some(t => t && t.toLowerCase() === s.toLowerCase())));
{ const hs = t => E.get('ph:play-hide-and-seek:' + t); ok(['type', 'dict', 'filltype'].every(t => E.check(hs(t), 'play hide and seek').ok && E.check(hs(t), 'play hide-and-seek').ok) && E.check(hs('extype'), "Let's play hide and seek in the park.").ok && E.check(hs('extype'), "Let's play hide-and-seek in the park.").ok && !E.check(hs('type'), 'play hide').ok, '10-25 校對：hide-and-seek 不打連字號也算對（打字、聽寫、例句填空、例句中翻英）'); }
ok(!(PH.find(p => p.id === 'take-your-time').fillAlts || []).length && !(PH.find(p => p.id === 'day-and-night').fillAlts || []).length, '10-25 校對：take your time≠take it easy、day and night≠all the time，不互收');
// 2026-10-26：近義片語看中文打字互收（p.syn；11 對互收＋after you→go ahead 單向）；聽寫不收
{
  const SY = PH.filter(p => p.syn);
  ok(SY.length === 23 && SY.every(p => p.syn.every(a => PH.some(x => x !== p && x.p === a))), 'phrase syn: 23 phrases, each points to another phrase: ' + SY.length);
  ok(SY.every(p => p.syn.every(a => p.id === 'after-you' || PH.find(x => x.p === a).syn.includes(p.p))) && !PH.find(p => p.id === 'go-ahead').syn, 'phrase syn mutual except after you → go ahead');
  SY.forEach(p => p.syn.forEach(a => ok(E.check(E.get('ph:' + p.id + ':type'), a).ok && !E.check(E.get('ph:' + p.id + ':dict'), a).ok, 'phrase syn: zh typing accepts, dictation rejects ' + p.id + ' → ' + a)));
  ok(E.check(E.get('ph:a-lot-of:type'), 'Lots of').ok && E.check(E.get('ph:lots-of:type'), 'a lot of').ok && !E.check(E.get('ph:a-lot-of:type'), 'a few').ok, 'a lot of ↔ lots of');
}
ok(!E.list({ modules: ['phrases'], types: ['phrase-fill-type', 'phrase-dictation'] }).length && E.list({ modules: ['phrases'], types: ['phrase-fill-type', 'phrase-dictation'], withSetOnly: true }).length === PH.length * 2, 'new phrase typed types are set-only (one each per phrase)');
PH.forEach(p => {
  const id = KE.phraseItemId(p), ids = E.itemSet(id), t = ids.map(q => E.byId[q].type);
  ok(ids.length === 8 && t.join() === 'listen-choose,zh2en,en2zh,phrase-fill,zh2en-type,phrase-fill-type,phrase-dictation,zh2en-type', 'phrase set ' + p.id);
  ok(t.slice(-4).every(x => KE.TYPED_TYPES.includes(x)) && t.slice(0, -4).every(x => !KE.TYPED_TYPES.includes(x)), 'phrase set: ≥3 typed, typed last ' + p.id);
  // 例句填空打字：答案在例句裡只出現一次（整個字比對）、挖空後只剩一個空格且例句不再含答案；填回去＝原例句；答案（不分大小寫）和縮寫展開都收
  const hit = KE.phraseInEx(p), ft = E.get(`ph:${p.id}:filltype`);
  ok(hit && ft && ft.answer === hit.answer && ft.input === 'type' && !ft.options && !ft.play, 'phrase fill-type exists ' + p.id);
  ok((ft.prompt.match(/___/g) || []).length === 1 && ft.prompt.replace('___', ft.answer) === p.ex && !ft.prompt.toLowerCase().includes(ft.answer.toLowerCase()), 'phrase fill-type blank unique ' + p.id + ' → ' + ft.prompt);
  ok(ft.answer.toLowerCase() === (p.form || p.p).toLowerCase() && E.check(ft, ft.answer.toUpperCase() + '.').ok && E.check(ft, KE.expandContr(ft.answer)).ok, 'phrase fill-type grade (case, contractions) ' + p.id);
  ok(ft.sub.includes(p.zh) && (!p.fillHint || ft.sub.includes(p.fillHint)) && (!p.form || ft.sub.includes('改形式')), 'phrase fill-type hint ' + p.id);
  // 例句裡的動詞變了形（form 的第一個字跟原形不同，且不是只把 be 拿掉）→ 一定要有時態提示，答案才唯一
  if (p.form && p.form.split(' ')[0].toLowerCase() !== p.p.split(' ')[0].toLowerCase() && !p.p.toLowerCase().endsWith(' ' + p.form.toLowerCase())) ok(!!p.fillHint, 'inflected fill-type needs tense hint ' + p.id + ' ' + p.form);
  // 原形不收（例句要的是變化形時）；別的片語不收（除非列在 fillAlts）
  if (p.form && p.form.toLowerCase() !== p.p.toLowerCase()) ok(!E.check(ft, p.p).ok || (p.fillAlts || []).includes(p.p), 'fill-type rejects base form when ex is inflected ' + p.id);
  (p.fillAlts || []).forEach(a => ok(E.check(ft, a).ok && PH.some(x => x !== p && ((x.form || x.p).toLowerCase() === a.toLowerCase() || x.p.toLowerCase() === a.toLowerCase() || /^(had|have) /.test(a)) ), 'fill-type alt accepted & is a phrase ' + p.id + ' ' + a));
  // 聽寫片語：播放片語、打出原形；不分大小寫、縮寫互收
  const dt = E.get(`ph:${p.id}:dict`);
  ok(dt && dt.input === 'type' && dt.auto && dt.play && dt.speakText === p.p && dt.answer === p.p && E.check(dt, p.p.toUpperCase()).ok && E.check(dt, KE.expandContr(p.p)).ok && !E.check(dt, p.p.split(' ')[0] + ' x').ok, 'phrase dictation ' + p.id);
  ok(dt.sub.includes(p.zh) && dt.sub.includes(`${p.p.split(/\s+/).length} 個字`), 'phrase dictation hint ' + p.id);
  for (let k = 0; k < 3; k++) {
    const f = E.get(`ph:${p.id}:fill`);
    ok((f.prompt.match(/___/g) || []).length === 1 && f.options.length === 4 && f.options.includes(f.answer) && new Set(f.options).size === 4 && f.options.filter(o => o === f.answer).length === 1, 'phrase fill options ' + p.id + ' ' + f.options);
    // 2026-10-25：填空干擾不可也通順——時間／地點／介系詞片語互不當干擾；互收（fillAlts）的片語不當干擾（填空、看中文選都是）
    f.options.filter(o => o !== f.answer).forEach(o => (PH_BY_OPT[o] || []).forEach(x => ok(!PH_FAMS(p).some(k => PH_FAMS(x).includes(k)) && !phAlt(p, x), `phrase fill distractor plausible: ${p.id} ← ${o}`)));
    const z = E.get(`ph:${p.id}:zh2en`); z.options.filter(o => o !== z.answer).forEach(o => (PH_BY_OPT[o] || []).forEach(x => ok(!phAlt(p, x), `phrase zh2en distractor is an alt: ${p.id} ← ${o}`)));
  }
  const ty = E.get(`ph:${p.id}:type`);
  ok(E.check(ty, p.p).ok && (!p.form || E.check(ty, p.form).ok) && E.check(ty, p.p.toUpperCase() + '.').ok, 'phrase typed accepts base/form ' + p.id);
  const g = E.gate(id, new Set(ids));
  ok(g && g.need === 3 && g.qs.map(q => q.type).join() === 'phrase-dictation,zh2en-type,zh2en-type', 'phrase mini quiz (3 typed, 2 zh→en) ' + p.id);
  ok(E.gate(id, new Set()) === null, 'locked phrase cannot open mini quiz ' + p.id);
});
{ // 片語也走同一套同步：作答與學會紀錄合併後，題組解鎖狀態一致
  const SMp = require(path.join(root, 'syncmerge.js')), ids = E.itemSet('phrase:get-up');
  const a = { log: ids.slice(0, 3).map((id, i) => ({ t: 1e12 + i, id, ok: 1, a: 'x' })) }, b = { log: ids.slice(3).map((id, i) => ({ t: 1e12 + 9 + i, id, ok: 1, a: 'y' })), learned: { 'phrase:get-up': { at: '2026-10-06T00:00:00Z', score: '3/3' } } };
  const m = SMp.merge(a, b);
  ok(E.progress('phrase:get-up', SMp.correctIds(m)).complete && m.learned['phrase:get-up'].score === '3/3' && SMp.canon(m) === SMp.canon(SMp.merge(b, a)), 'phrases sync like every other module');
}
ok(E.itemInfo('phrase:get-up').type === '片語' && E.topicLabel('phrases:1|動詞片語') === '必會・動詞片語', 'phrase itemInfo/topicLabel');
ok(E.topics('phrases').every(t => t.group) && E.topics('phrases')[0].group === '必會', 'phrase topics grouped by level');
ok(new Set(allItems).size === allItems.length, 'unique learned item ids');
ok(allItems.every(id => E.itemInfo(id).type), 'itemInfo for every item');
ok(E.itemInfo('word:apple').item === 'apple' && E.itemInfo('word:apple').type === '單字', 'itemInfo word');
ok(E.itemInfo('root:un').type === '字根' && E.itemInfo('grammar:be').type === '文法' && E.itemInfo('pattern:lets').type === '句型', 'itemInfo types');
const L0 = {};
const L1 = KE.setLearned(L0, 'word:apple', '2026-10-05T01:00:00Z');
const L2 = KE.setLearned(L1, 'grammar:be', '2026-10-05T03:00:00Z');
const L3 = KE.setLearned(L2, 'root:un', '2026-10-05T02:00:00Z');
ok(Object.keys(L0).length === 0 && Object.keys(L1).length === 1, 'setLearned does not mutate');
ok(L3['word:apple'].at === '2026-10-05T01:00:00Z', 'setLearned stores at');
ok(E.learnedRows(L3).map(r => r.itemId).join() === 'grammar:be,root:un,word:apple', 'learnedRows newest first');
const L4 = KE.unsetLearned(L3, 'root:un');
ok(!L4['root:un'] && L3['root:un'] && Object.keys(L4).length === 2, 'unsetLearned removes without mutating');
ok(KE.unsetLearned(L4, 'nope') !== L4 && Object.keys(KE.unsetLearned(L4, 'nope')).length === 2, 'unset missing id is harmless');
const L5 = KE.unsetLearned(L3, 'root:un', '2026-10-06T00:00:00Z');
ok(L5['root:un'].removedAt && !L5['root:un'].at && E.learnedRows(L5).length === 2, 'cancel with time leaves tombstone, not counted as learned');
ok(E.learnedRows({ 'word:apple': {} }).length === 0, 'rows skip records without time');

// ---- 每個項目的固定題組 ----
const typesOfIds = ids => ids.map(id => E.byId[id].type);
const unique = a => new Set(a).size === a.length;
// 單字題組（2026-10-09 起）：選、選、填空拼字（約 1/3）、填空拼字（約 1/2）、看中文打字；只有 1 個字母的字（a、I）沒有填空 → 3 題
W.forEach(w => {
  const ids = E.itemSet(KE.wordItemId(w)), t = typesOfIds(ids), one = w.w.replace(/[^A-Za-z]/g, '').length < 2;
  ok(unique(ids) && t.join() === (one ? 'listen-choose,zh2en,spell,zh2en-type,zh2en-type' : 'listen-choose,zh2en,word-gap,word-gap,zh2en-type,zh2en-type'), 'word set ' + w.w + ' ' + t);
  ok(E.get(ids[ids.length - 2]).answer === w.w && E.get(ids[ids.length - 2]).input === 'type', 'word typed answer ' + w.w);
  ok(ids.filter(id => /:gap[12]$/.test(id)).every(id => { const q = E.get(id); return q.input === 'gap' && q.answer === w.w && q.play && E.check(q, w.w).ok && E.check(q, w.w.toUpperCase()).ok; }), 'word gap self-check ' + w.w);
});
ok(W.filter(w => w.w.replace(/[^A-Za-z]/g, '').length < 2).map(w => w.w).sort().join() === 'I,a', 'only a / I have no gap questions');
ok(E.list({ types: ['word-gap', 'grammar-fill-type', 'grammar-fix-type'] }).length === 0 && E.list({ modules: ['patterns'] }).every(m => !/:x\d+:type$/.test(m.id)), 'set-only questions stay out of normal practice / bank');
ok(E.buildQuiz({ modules: ['words'], count: 30 }).every(q => ['listen-choose', 'zh2en', 'en2zh', 'spell', 'zh2en-type'].includes(q.type)), 'normal word rounds keep old types');
// ---- 填空拼字：決定性、邊界、判分 ----
const G1 = KE.wordGaps('apple'), G1b = KE.wordGaps('apple');
ok(JSON.stringify(G1) === JSON.stringify(G1b) && JSON.stringify(E.get('w:apple:gap1').gaps) === JSON.stringify(G1.g1), 'gaps deterministic (seeded by the word)');
ok(G1.g1.length === 2 && G1.g2.length === 3 && !G1.g1.includes(0) && G1.g1.join() !== G1.g2.join(), 'apple: 1/3 → 2, 1/2 → 3, first letter kept: ' + JSON.stringify(G1));
const gapsOk = w => {
  const g = KE.wordGaps(w), L = w.split('').map((c, i) => (/[A-Za-z]/.test(c) ? i : -1)).filter(i => i >= 0), n = L.length;
  if (n < 2) return g === null;
  const inL = a => a.every(p => L.includes(p)), k1 = n <= 3 ? 1 : Math.max(1, Math.round(n / 3)), k2 = n === 2 ? 1 : n <= 3 ? 2 : Math.max(2, Math.round(n / 2));
  return inL(g.g1) && inL(g.g2) && !g.g1.includes(L[0]) && g.g1.length === k1 && g.g2.length === Math.min(k2, n - 1) && g.g2.length < n && g.g1.join() !== g.g2.join() && new Set(g.g1).size === g.g1.length && new Set(g.g2).size === g.g2.length;
};
ok(W.every(w => gapsOk(w.w)), 'gap rules hold for every word: ' + W.filter(w => !gapsOk(w.w)).map(w => w.w).join());
ok(JSON.stringify(KE.wordGaps('go')) === '{"g1":[1],"g2":[0]}' && KE.wordGaps('cat').g1.length === 1 && KE.wordGaps('cat').g2.join() === '1,2' && KE.wordGaps('a') === null, '2–3 letter edges');
const lg = KE.wordGaps('senior high school'); ok(lg.g1.length === 5 && lg.g2.length === 8 && ![6, 11].some(p => lg.g1.includes(p) || lg.g2.includes(p)), 'long phrase: spaces never hidden');
const qg = E.get('w:apple:gap1'), fill = (q, f) => q.answer.split('').map((c, i) => (q.gaps.includes(i) ? f(c, i) : c)).join('');
ok(E.check(qg, fill(qg, c => c.toUpperCase())).ok && !E.check(qg, fill(qg, (c, i) => (i === qg.gaps[0] ? 'z' : c))).ok && !E.check(qg, fill(qg, () => '_')).ok && !E.check(qg, 'appl').ok, 'gap grade: case-insensitive, every box must be right');
ok(E.check(qg, qg.gaps.map(p => qg.answer[p])).ok && E.check(qg, fill(qg, (c, i) => (i === qg.gaps[0] ? 'z' : c))).wrong.join() === '0', 'gap grade: array input / wrong boxes');
R.forEach(r => {
  const ids = E.itemSet(KE.rootItemId(r)), n = r.words.length, k = Math.max(n, 3), t = typesOfIds(ids);
  ok(ids.length === 1 + n + k + 2 && unique(ids) && t[0] === 'root-meaning' && t.slice(1, 1 + n).every(x => x === 'root-word') && t.slice(-k - 2, -2).every(x => x === 'root-type') && t.slice(-2).join() === 'zh2en-type,zh2en-type', 'root set ' + r.p);
  const t1 = ids.slice(ids.length - 2 - k, ids.length - 2 - k + n);
  ok(t1.map(id => E.get(id).answer).join() === r.words.map(x => x.w).join(), 'root typed answers ' + r.p);
  t1.forEach((id, i) => { const q = E.get(id); ok(q.prompt.includes('___') && q.prompt.includes(r.words[i].zh), 'root-type hint ' + id); });
  // 2026-10-23：練習這組至少 3 題打字、全部排最後；補的 :type2 是例字換一種藏法（跟原本那題提示不同），只在題組出
  const typedIdx = ids.map((id, i) => (KE.isTyped(E.byId[id]) ? i : -1)).filter(i => i >= 0);
  ok(typedIdx.length >= 3 && typedIdx.every((v, j) => v === ids.length - typedIdx.length + j), 'root set ≥3 typed, typed last ' + r.p);
  ok(E.drill(KE.rootItemId(r), new Set()).slice(-typedIdx.length).every(q => KE.isTyped(q)), 'root drill typed last ' + r.p);
  ids.filter(id => /:type2$/.test(id)).forEach(id => { const q = E.get(id), q1 = E.get(id.replace(/2$/, '')); ok(E.byId[id].setOnly && q.answer === q1.answer && q.prompt.includes('___') && q.prompt !== q1.prompt && E.check(q, q.answer).ok, 'root type2 other hide ' + id); });
});
ok(R.filter(r => r.words.length < 3).map(r => r.p).join() === 'over-,bi-,tri-,super-,sub-,inter-,scope' && E.get('r:overeat:type2').prompt === '吃太多 ＝ ___ + eat' && E.get('r:periscope:type2').prompt === '潛望鏡 ＝ peri + ___', 'root type2: 7 roots padded, root part hidden');
ok(!E.list({ modules: ['roots'] }).some(m => /:type2$/.test(m.id)), 'root type2 not in general practice');
// 文法／句型題組（2026-10-09 起）：10 題非打字＋5 題打字，打字題排最後（E.sets＝基本組成；練習這組再從裡面換 2 題成口說）
G.forEach(gr => {
  const ids = E.sets[KE.grammarItemId(gr)], t = typesOfIds(ids);
  ok(ids.length === 15 && unique(ids) && t.slice(0, 10).every(x => ['grammar-fill', 'grammar-fix'].includes(x)) && t.slice(-5).every(x => ['zh2en-type', 'grammar-fill-type', 'grammar-fix-type'].includes(x)), 'grammar set ' + gr.id + ' ' + t);
  ok(t.slice(-5).filter(x => x === 'zh2en-type').length === Math.min(5, gr.typed.length) && t.filter(x => x === 'grammar-fill-type').length === Math.min(5 - gr.typed.length, gr.q.filter(q => q.type === 'fill').length), 'grammar typed mix: existing typed first, then fill→type ' + gr.id);
  ids.slice(-5).forEach(id => { const q = E.get(id); ok(q.prompt && q.answer && q.input === 'type' && !q.play && KE.isTyped(q), 'grammar typed ' + id); });
  // 舊題號不改意思：選擇題仍是 g:<id>:<i>，打字版另起 :type；換成打字的那幾題，選擇版仍在題庫、只是不在題組
  ids.slice(0, 10).forEach(id => ok(/^g:[^:]+:\d+$/.test(id), 'grammar choice id kept ' + id));
  ids.filter(id => /:type$/.test(id)).forEach(id => { const base = id.replace(/:type$/, ''); ok(E.byId[base] && !ids.includes(base) && E.get(id).answer === (gr.q[+base.split(':')[2]].a || gr.q[+base.split(':')[2]].right), 'grammar fill→type answer ' + id); });
});
P.forEach(p => {
  const ids = E.sets[KE.patternItemId(p)], t = typesOfIds(ids);
  ok(ids.length === 15 && unique(ids) && t.slice(0, 5).every(x => x === 'reorder') && t.slice(5, 10).every(x => x === 'pattern-choose') && t.slice(-5).every(x => x === 'zh2en-type'), 'pattern set ' + p.id + ' ' + t);
  ok(ids.slice(-5).map(id => E.get(id).answer).join('|') === p.typed.map(x => x.en).concat(p.extra.map(x => x.en)).slice(0, 5).join('|'), 'pattern typed = typed then extra ' + p.id);
});
// 不足 15 題的項目：照 2:1、打字題排最後
ok(KE.composeSet(['a', 'b', 'c', 'd'], ['x', 'y']).join() === 'a,b,c,d,x,y' && KE.composeSet('abcdefghijkl'.split(''), ['x']).join('') === 'abcdefghijklx', 'composeSet short');
ok(KE.composeSet('abcdefghijkl'.split(''), ['x', 'y', 'z', 'u', 'v', 'w']).join('') === 'abcdefghijxyzuv', 'composeSet 10+5');
ok(KE.composeSet(['a', 'b', 'c', 'd', 'e', 'f'], ['x', 'y', 'z']).join() === 'a,b,c,d,e,f,x,y,z', 'composeSet keeps typed last');
ok(allItems.every(id => E.itemSet(id).every(q => E.byId[q] && E.byId[q].type !== 'speak')), 'unlock sets have no speak when speak is off (device has no speech recognition)');
// ---- 🎤 練習這組一律有口說題（2026-10-09 起不看家長同意、不看裝置支援）；解鎖只在裝置支援時算口說 ----
ok(allItems.filter(id => !/^root:/.test(id)).every(id => E.drill(id, new Set()).some(q => q.type === 'speak')) && allItems.filter(id => /^root:/.test(id)).every(id => E.drill(id, new Set()).every(q => q.type !== 'speak')), 'drill always has speak (speak off too); roots never');
ok(allItems.every(id => E.drillIds(id).join() === E.drillIds(id, { speak: true }).join() && E.itemSet(id).join() === E.drillIds(id).filter(q => E.byId[q].type !== 'speak').join() && E.itemSet(id, { speak: true }).join() === E.drillIds(id).join()), 'unlock set = drill set (speak on) / drill set minus speak (speak off)');
const wOff = E.drill('word:apple', new Set()).map(q => q.type).join(); ok(wOff === 'listen-choose,zh2en,speak,word-gap,word-gap,zh2en-type,zh2en-type', 'word drill speak off: 7 with speak 3rd ' + wOff);
const wOk5 = new Set(E.drillIds('word:apple').filter(q => !/:speak$/.test(q))); ok(E.progress('word:apple', wOk5).complete && E.drill('word:apple', wOk5).map(q => q.id).join() === 'w:apple:speak' && !E.progress('word:apple', wOk5, { speak: true }).complete, 'speak off: other 5 right → unlocked; drill still offers speak');
const wv1 = { waive: new Set(['w:apple:speak']) }; ok(E.drill('word:apple', new Set(), wv1).length === 6 && E.progress('word:apple', wOk5, Object.assign({ speak: true }, wv1)).complete, 'waived speak: not re-offered this round, not counted');
const gOff = E.drill('grammar:be', new Set()).map(q => q.type); ok(gOff.length === 15 && gOff.slice(0, 10).filter(x => x === 'speak').length === 2 && E.itemSet('grammar:be').length === 13, 'grammar drill speak off: 15 with 2 speak; unlock 13');
const SON = { speak: true }, tOf = (id, o) => E.itemSet(id, o).map(q => E.byId[q].type);
W.forEach(w => { const one = w.w.replace(/[^A-Za-z]/g, '').length < 2, id = KE.wordItemId(w);
  ok(tOf(id, SON).join() === (one ? 'listen-choose,zh2en,speak,spell,zh2en-type,zh2en-type' : 'listen-choose,zh2en,speak,word-gap,word-gap,zh2en-type,zh2en-type'), 'word speak set ' + w.w);
  ok(E.drill(id, new Set(), SON).map(q => q.type).join() === tOf(id, SON).join(), 'word speak drill fixed order ' + w.w); });
PH.forEach(p => { const id = KE.phraseItemId(p);
  ok(tOf(id, SON).join() === 'listen-choose,zh2en,en2zh,phrase-fill,speak,zh2en-type,phrase-fill-type,phrase-dictation,zh2en-type', 'phrase speak set ' + p.id);
  const d = E.drill(id, new Set(), SON).map(q => q.type); ok(d.length === 9 && d[4] === 'speak' && d.slice(5).join() === 'zh2en-type,phrase-fill-type,phrase-dictation,zh2en-type', 'phrase drill: speak last of non-typed, 4 typed last ' + p.id); });
// 舊進度：以前答對過舊 5 題（＋🎤）的片語，新 2 題還沒答 → 練習這組只出新的 2 題（打字介面）；學會紀錄不受影響
{ const old = new Set(['listen', 'zh2en', 'en2zh', 'fill', 'speak', 'type'].map(t => 'ph:get-up:' + t)), d = E.drill('phrase:get-up', old, SON);
  ok(d.map(q => q.id).join() === 'ph:get-up:filltype,ph:get-up:dict,ph:get-up:extype' && d.every(q => q.input === 'type') && !E.progress('phrase:get-up', old, SON).complete, 'old phrase progress kept: only 3 new typed left');
  const L = KE.setLearned({}, 'phrase:get-up', '2026-10-06T00:00:00Z', '3/3'); ok(L['phrase:get-up'].at && E.learnedRows(L)[0].type === '片語', 'learned phrase record untouched by new set');
  const ft = E.get('ph:get-up:filltype'), ra = E.get('ph:run-away:filltype'), bg = E.get('ph:be-good-at:filltype');
  ok(ft.prompt === 'I ___ at six thirty every day.' && E.check(ft, 'Get up').ok && !E.check(ft, 'got up').ok, 'get up fill-type');
  ok(ra.answer === 'ran away' && E.check(ra, 'ran away').ok && !E.check(ra, 'run away').ok && ra.sub.includes('過去式'), 'ran away fill-type (past hint)');
  ok(bg.answer === 'is good at' && !E.check(bg, 'be good at').ok && E.check(bg, "is good at").ok && bg.sub.includes('現在式'), 'is good at fill-type');
  ok(E.check(E.get("ph:what-s-the-matter:filltype"), 'what is the matter').ok && E.check(E.get("ph:what-s-the-matter:filltype"), "What's wrong").ok, 'contractions + alts in fill-type');
  ok(E.check(E.get("ph:i-m-sorry:dict"), 'i am sorry').ok && E.check(E.get('ph:watch-tv:dict'), 'watch tv').ok, 'dictation: contractions, case'); }
G.forEach(gr => { const id = KE.grammarItemId(gr), s = E.itemSet(id, SON), t = tOf(id, SON);
  ok(s.length === 15 && t.slice(0, 10).filter(x => x === 'speak').length === 2 && t.slice(0, 10).every(x => !KE.TYPED_TYPES.includes(x)) && t.slice(-5).join() === tOf(id).slice(-5).join(), 'grammar speak set 10(+2 speak)+5 ' + gr.id);
  s.filter(q => E.byId[q].type === 'speak').forEach(q => { const k = +q.split(':')[2], gq = gr.q[k], sen = gq.type === 'fill' ? KE.fillBlank(gq.s, gq.a) : gq.right, x = E.get(q);
    ok(x.prompt === sen && !x.prompt.includes('___') && x.input === 'mic' && x.play && E.check(x, [sen.toLowerCase().replace(/[.!?,]/g, '')]).ok && !E.check(x, ['well ' + sen]).ok, 'grammar speak says the full correct sentence ' + q); });
  const d = E.drill(id, new Set(), SON).map(q => q.type); ok(d.slice(8, 10).join() === 'speak,speak' && d.slice(10).every(x => KE.TYPED_TYPES.includes(x)), 'grammar drill: speak after choices, typed last ' + gr.id); });
P.forEach(p => { const id = KE.patternItemId(p), s = E.itemSet(id, SON), t = tOf(id, SON), sp2 = s.filter(q => E.byId[q].type === 'speak');
  ok(s.length === 15 && sp2.length === 2 && new Set(sp2.map(q => E.get(q).answer)).size === 2 && t.slice(0, 10).every(x => !KE.TYPED_TYPES.includes(x)) && t.slice(-5).every(x => x === 'zh2en-type'), 'pattern speak set (2 different sentences) ' + p.id); });
R.forEach(r => ok(E.itemSet(KE.rootItemId(r), SON).join() === E.itemSet(KE.rootItemId(r)).join(), 'roots unchanged with speak ' + r.p));
// 解鎖：口說沒開 → 不算口說題；開了 → 口說要答對過；舊進度（沒口說時全對）只差口說題；裝置問題先跳過（waive）→ 這次不算
const baseAll = new Set(E.itemSet('word:apple'));
ok(E.progress('word:apple', baseAll).complete && !E.progress('word:apple', baseAll, SON).complete && E.progress('word:apple', baseAll, SON).missing.join() === 'w:apple:speak', 'unlock: speak required only when on');
ok(E.progress('word:apple', baseAll, { speak: true, waive: new Set(['w:apple:speak']) }).complete && E.gate('word:apple', baseAll, { speak: true, waive: new Set(['w:apple:speak']) }), 'unlock: waived speak (device trouble) not counted this time');
const gAll = new Set(E.itemSet('grammar:be')); ok(E.progress('grammar:be', gAll, SON).missing.every(q => /:speak$/.test(q)) && E.progress('grammar:be', gAll, SON).missing.length === 2, 'unlock: grammar old progress → only the 2 speak missing');
E.speakOn = true; ok(E.itemSet('word:apple').length === 7 && E.gate('word:apple', baseAll) === null, 'speakOn default applies to itemSet / gate'); E.speakOn = false;
ok(E.itemSet('word:apple').length === 6 && E.gate('word:apple', baseAll) !== null, 'speakOn off again');
ok(E.list({ modules: ['grammar'], types: ['speak'], allowSpeak: true }).every(m => /:ex\d+:speak$/.test(m.id)), 'grammar set-only speak stays out of normal practice');
ok(KE.typedRank({ type: 'reorder' }) === 0 && KE.typedRank({ type: 'speak' }) === 1 && KE.typedRank({ type: 'word-gap' }) === 2 && KE.typedRank({ type: 'zh2en-type' }) === 3, 'rank: choice < speak < gap < typing');
P.forEach(p => E.itemSet(KE.patternItemId(p)).map(id => E.get(id)).filter(q => q.type === 'reorder').forEach(q => ok(q.options.slice().sort().join('|') === q.answer.split(/\s+/).sort().join('|') && E.check(q, q.answer).ok, 'chips rebuild ' + q.id)));
ok(E.itemSet('word:nope').length === 0 && !E.progress('word:nope', new Set()).complete, 'unknown item');
// 解鎖：9/10 鎖住、全部答對過才解鎖；先錯後對算數；從作答紀錄追溯
const gset = E.itemSet('grammar:be', SON);
const C14 = new Set(gset.slice(0, 14)); ok(E.progress('grammar:be', C14, SON).done === 14 && !E.progress('grammar:be', C14, SON).complete, 'grammar 14/15 locked');
ok(E.progress('grammar:be', new Set(gset), SON).complete, 'grammar 15/15 unlocked');
const wset = E.itemSet('word:apple'), now = Date.now();
const log1 = wset.map((id, i) => ({ t: now + i, id, ok: i === 4 ? 0 : 1 }));
ok(E.progress('word:apple', KE.correctIds(log1)).done === wset.length - 1 && !E.progress('word:apple', KE.correctIds(log1)).complete, 'word 5/6 locked');
const log2 = log1.concat([{ t: now + 9, id: wset[4], ok: 1 }]);
ok(E.progress('word:apple', KE.correctIds(log2)).complete, 'wrong-then-right counts');
ok(E.progress('word:apple', KE.correctIds([{ id: wset[0], ok: 0 }])).done === 0, 'wrong only does not count');
const oldPractice = E.buildQuiz({ modules: ['patterns'], topics: ['patterns:lets'], count: 50 }).map((q, i) => ({ t: i, id: q.id, ok: 1 }));
ok(E.progress('pattern:lets', KE.correctIds(oldPractice)).done === E.itemSet('pattern:lets').filter(id => oldPractice.some(l => l.id === id)).length, 'retroactive: earlier practice answers count');
// 打字題排序：練一組時打字題排最後；答錯重排不會插到打字題後面
const drill = E.drill('grammar:be', new Set());
ok(drill.length === 15 && drill.slice(-5).every(KE.isTyped) && drill.slice(0, 10).every(q => !KE.isTyped(q)), 'drill: 10 non-typed then 5 typed (grammar)');
const pdr = E.drill('pattern:lets', new Set()); ok(pdr.length === 15 && pdr.slice(-5).every(q => q.type === 'zh2en-type') && pdr.slice(0, 10).every(q => !KE.isTyped(q)), 'drill: 10 non-typed then 5 typed (pattern)');
ok(E.drill('word:apple', new Set()).map(q => q.id.split(':')[2]).join() === 'listen,zh2en,speak,gap1,gap2,type,extype', 'drill: word set in fixed order (word, with speak)');
const WV = { waive: new Set(['w:apple:speak']) }; // 以下重排測試用不含口說的 5 題
const wd = E.drill('word:apple', new Set(), WV); ok(wd.map(q => q.type).join() === 'listen-choose,zh2en,word-gap,word-gap,zh2en-type,zh2en-type' && wd.map(q => q.id.split(':')[2]).join() === 'listen,zh2en,gap1,gap2,type,extype', 'drill: word set in fixed order (speak waived)');
ok(E.drill('word:apple', new Set(['w:apple:zh2en'])).map(q => q.id.split(':')[2]).join() === 'listen,speak,gap1,gap2,type,extype', 'drill: word fixed order keeps order when some answered');
// 答錯重排：選擇題插在填空拼字前、填空拼字插在完整打字前、打字放最後
const wq = KE.requeue(wd, 0, wd[0]); ok(wq.map(q => q.id.split(':')[2]).join() === 'listen,zh2en,listen,gap1,gap2,type,extype', 'word requeue choice before gaps');
const wg = KE.requeue(wd, 2, wd[2]); ok(wg.map(q => q.id.split(':')[2]).join() === 'listen,zh2en,gap1,gap2,gap1,type,extype', 'word requeue gap before final typing');
const wt = KE.requeue(wd, 4, wd[4]); ok(wt.map(q => q.id.split(':')[2]).join() === 'listen,zh2en,gap1,gap2,type,extype,type', 'word requeue typing at end');
// 舊進度：以前的 5 題（listen、zh2en、en2zh、spell、type）→ 新組合裡仍算 3 題；學會標記不受影響
const oldW = new Set(['listen', 'zh2en', 'en2zh', 'spell', 'type'].map(s => 'w:apple:' + s));
ok(E.progress('word:apple', oldW).done === 3 && E.progress('word:apple', oldW).missing.join() === 'w:apple:gap1,w:apple:gap2,w:apple:extype', 'old word progress kept 3/6, gaps + new extype to redo');
const rq = KE.requeue(drill, 0, drill[0]);
ok(rq.length === 16 && rq.slice(-5).every(KE.isTyped) && rq[drill.findIndex(q => KE.typedRank(q) > 0)].id === drill[0].id, 'requeue choice before speak/typed');
// 舊進度：以前答對過的 15 題（13 題選擇＋2 題中翻英打字）換新題組後，仍算的有 12 題（不歸零）；換進來的 3 題打字題要再答對
const oldGrammar = new Set(gr0Old('be'));
function gr0Old(id) { const g = G.find(x => x.id === id); return g.q.map((q, i) => `g:${id}:${i}`).concat(g.typed.map((t, k) => `g:${id}:t${k}`)); }
ok(E.sets['grammar:be'].filter(id => oldGrammar.has(id)).length === 12 && E.progress('grammar:be', oldGrammar).done === 10 && E.progress('grammar:be', oldGrammar).total === 13 && !E.progress('grammar:be', oldGrammar).complete, 'old grammar progress kept 12/15 of base set (10/13 with 2 swapped for speak, speak off)');
const oldPat = new Set(P.find(p => p.id === 'lets').ex.flatMap((e, j) => [`p:lets:${j}:reorder`, `p:lets:${j}:choose`]).concat([0, 1, 2].map(k => `p:lets:x${k}:reorder`), [0, 1].map(k => `p:lets:t${k}`)));
ok(E.sets['pattern:lets'].filter(id => oldPat.has(id)).length === 12 && E.progress('pattern:lets', oldPat).done === 10, 'old pattern progress kept 12/15 of base set (10/13 speak off)');
const rq2 = KE.requeue(rq, 14, rq[14]); ok(rq2[rq2.length - 1].id === rq[14].id, 'requeue typed at end');
// 打字判分
const tg = (a, alts, s) => KE.typeGrade(a, alts, s).ok;
ok(tg('I am a student.', [], 'i am a student') && tg('I am a student.', [], '  I  AM a student!  ') && !tg('I am a student.', [], 'I am student'), 'type grader: case/space/punct');
ok(tg('I am a student.', ["I'm a student."], 'I’m a student') && tg("Let's go!", [], 'Let’s go') && !tg("Let's go!", [], 'Lets go'), 'type grader: alts/curly apostrophe');
ok(!tg('Hello.', [], '') && KE.typeGrade('I am a student.', [], 'I is a student').diffAt === 1 && KE.typeGrade('I am a student.', [], 'I am a').diffAt === 3, 'type grader: empty/diff word');
// ---- 「學會了」小測驗（981d094 的門檻與題型，題組完成後才開得了）----
const typesOf = g => g.qs.map(q => q.type).sort().join(',');
const fullSet = id => new Set(E.itemSet(id));
// 2026-10-25：單字、片語、字根、句型 3 題全打字（≥2 中翻英）、全對；文法 5 題（打字 3、其中中翻英 2）、對 4 題；打字排最後
const gateRule = (g, nT, nZ) => { const t = g.qs.map(q => KE.isTyped(q)), z = g.qs.filter(q => q.type === 'zh2en-type').length; return t.filter(Boolean).length >= nT && z >= nZ && t.every((x, i) => !i || x || !t[i - 1]); };
W.forEach(w => { const g = E.gate(KE.wordItemId(w), fullSet(KE.wordItemId(w))); ok(g && g.total === 3 && g.need === 3 && typesOf(g) === 'spell,zh2en-type,zh2en-type' && gateRule(g, 3, 2), 'gate word ' + w.w); });
PH.forEach(p => { const g = E.gate(KE.phraseItemId(p), fullSet(KE.phraseItemId(p))); ok(g && g.total === 3 && g.need === 3 && gateRule(g, 3, 2), 'gate phrase ' + p.id); });
R.forEach(r => {
  const g = E.gate(KE.rootItemId(r), fullSet(KE.rootItemId(r)));
  ok(g && g.total === 3 && g.need === 3 && typesOf(g) === 'root-type,zh2en-type,zh2en-type' && gateRule(g, 3, 2), 'gate root ' + r.p);
  ok(g.qs.every(q => r.words.some(x => x.w === q.answer)) && new Set(g.ids).size === 3, 'gate root answers are its example words ' + r.p);
});
G.forEach(gr => { const g = E.gate(KE.grammarItemId(gr), fullSet(KE.grammarItemId(gr))); ok(g && g.total === 5 && g.need === 4 && new Set(g.ids).size === 5 && g.qs.every(q => q.topic === gr.id) && gateRule(g, 3, 2) && g.qs.filter(q => ['grammar-fill', 'grammar-fix'].includes(q.type)).length === 2, 'gate grammar ' + gr.id); });
P.forEach(p => { const g = E.gate(KE.patternItemId(p), fullSet(KE.patternItemId(p))); ok(g && g.total === 3 && g.need === 3 && new Set(g.ids).size === 3 && typesOf(g) === 'zh2en-type,zh2en-type,zh2en-type' && g.qs.every(q => q.topic === p.id), 'gate pattern ' + p.id); });
ok(allItems.every(id => E.gate(id, fullSet(id)).qs.every(q => q.type !== 'speak')), 'gate never uses speak');
ok(E.gate('word:nope') === null, 'gate unknown item');
// 鎖住的項目（題組沒全部答對過）開不了小測驗
ok(E.gate('word:apple', new Set()) === null && E.gate('grammar:be', new Set(gset.slice(0, 14))) === null, 'locked item cannot open gate');
ok(E.gate('grammar:be', new Set(gset)) !== null, 'complete item opens gate');
const gw = E.gate('word:apple', fullSet('word:apple')), gg = E.gate('grammar:be', fullSet('grammar:be'));
ok(!KE.gatePassed(gw, 2) && KE.gatePassed(gw, 3), 'gate 2/3 fail, 3/3 pass');
ok(KE.gatePassed(gg, 4) && KE.gatePassed(gg, 5) && !KE.gatePassed(gg, 3), 'gate 4/5 pass, 5/5 pass, 3/5 fail');
ok(!KE.gatePassed(null, 3), 'gatePassed null');
// 小測驗答錯不會讓題組重新上鎖（進度只增不減）
const logG = E.itemSet('word:apple').map(id => ({ id, ok: 1 })).concat([{ id: 'w:apple:listen', ok: 0 }]);
ok(E.progress('word:apple', KE.correctIds(logG)).complete, 'wrong gate answer does not re-lock');
// ---- 裝置同步：合併規則（syncmerge.js）----
const SM = require(path.join(root, 'syncmerge.js'));
const T0 = Date.parse('2026-10-06T00:00:00Z');
const ent = (i, id, ok, a) => ({ t: T0 + i * 1000, id, m: 'words', k: 'words:food', y: 'zh2en', ok, a: a || '' });
const devA = { log: [ent(1, 'w:apple:zh2en', 1, 'apple'), ent(2, 'w:cat:spell', 0, 'cta'), ent(3, 'w:cat:spell', 1, 'cat')],
  learned: { 'word:apple': { at: '2026-10-06T01:00:00Z', score: '3/3' }, 'word:dog': { at: '2026-10-06T01:00:00Z', score: '3/3' } },
  mistakes: { 'w:cat:spell': { c: 1, w: 1, t: T0, u: T0 + 3000 } } };
const devB = { log: [ent(1, 'w:apple:zh2en', 1, 'apple'), ent(5, 'g:be:0', 1, 'am')],
  learned: { 'word:dog': { removedAt: '2026-10-06T02:00:00Z' }, 'grammar:be': { at: '2026-10-06T03:00:00Z', score: '4/5' } },
  mistakes: { 'w:cat:spell': { d: 1, w: 1, t: T0, u: T0 + 9000 }, 'g:be:3': { c: 0, w: 2, t: T0, u: T0 + 1 } } };
const AB = SM.merge(devA, devB), BA = SM.merge(devB, devA);
ok(SM.canon(AB) === SM.canon(BA), 'merge is commutative');
ok(SM.canon(SM.merge(devA, AB)) === SM.canon(AB) && SM.canon(SM.merge(AB, AB)) === SM.canon(AB) && SM.canon(SM.merge(AB, devB)) === SM.canon(AB), 'merge is idempotent');
ok(AB.log.length === 4, 'log union by id (shared entry not duplicated): ' + AB.log.length);
ok(SM.rid(ent(1, 'w:apple:zh2en', 1, 'apple')) === SM.rid({ t: T0 + 1000, id: 'w:apple:zh2en', a: 'apple' }) && /^r[0-9a-z]+$/.test(AB.log[0].r), 'backfilled id is deterministic');
ok(SM.rid(ent(1, 'w:apple:zh2en', 1, 'apple')) !== SM.rid(ent(1, 'w:apple:zh2en', 1, 'aple')), 'different answer → different id');
ok(!AB.learned['word:dog'].at && AB.learned['word:dog'].removedAt, 'cancel tombstone propagates');
ok(SM.merge(AB, devA).learned['word:dog'].removedAt, 'tombstone is not resurrected by the old device');
const relearn = SM.merge(AB, { learned: { 'word:dog': { at: '2026-10-06T05:00:00Z', score: '3/3' } } });
ok(relearn.learned['word:dog'].at, 'learning again after cancel wins (newer event)');
ok(AB.learned['grammar:be'].score === '4/5' && AB.learned['word:apple'].at, 'learned union');
ok(AB.mistakes['w:cat:spell'].d === 1 && AB.mistakes['g:be:3'].w === 2, 'mistakes newest updatedAt wins (graduation tombstone)');
ok(SM.merge({ mistakes: { x: { c: 0, w: 1, u: 10 } } }, { mistakes: { x: { c: 2, w: 1, u: 5 } } }).mistakes.x.u === 10, 'mistakes newest wins');
const engineAB = new Set(SM.correctIds(AB));
ok(['w:apple:zh2en', 'w:cat:spell', 'g:be:0'].every(id => engineAB.has(id)), 'merged correct set (drives set unlock)');
ok(SM.normCode(' abcd efgh ') === 'ABCD-EFGH' && SM.normCode('ABCD-EFG0') === null && SM.normCode('ABCDEFG') === null, 'sync code normalize/validate');
// 壓縮：變小、解鎖狀態（答對過）不變、再合併仍冪等
const big = { log: [] };
for (let i = 0; i < 9000; i++) big.log.push({ t: T0 + i, id: E.meta[i % 600].id, m: 'x', k: 'words:food', y: 'zh2en', ok: i % 3 ? 1 : 0, a: 'answer-' + (i % 50) });
const before = SM.correctIds(big), small = SM.compact(big, 120 * 1024);
ok(SM.bytes(SM.packDoc(small, null, 0)) <= 120 * 1024 && small.cut > 0 && Object.keys(small.agg).length > 0, 'compaction shrinks the doc (2026-11-23 起量上傳的樣子，agg 壓在 ke): ' + SM.bytes(SM.packDoc(small, null, 0)));
const after = SM.correctIds(small);
ok(before.size === after.size && [...before].every(id => after.has(id)), 'compaction preserves "answered correctly at least once"');
ok(SM.canon(SM.merge(small, big)) === SM.canon(SM.merge(small, small)), 'merge after compaction is idempotent (old entries fold into agg)');
ok(E.progress('word:apple', SM.correctIds(SM.merge({ log: E.itemSet('word:apple').map((id, i) => ({ t: T0 + i, id, ok: 1 })) }, {}))).complete, 'unlock state derived from merged log');
const LS1 = KE.setLearned({}, 'word:apple', '2026-10-05T01:00:00Z', '3/3');
ok(LS1['word:apple'].score === '3/3' && E.learnedRows(LS1)[0].score === '3/3', 'learned score stored');
ok(E.learnedRows({ 'word:cat': { at: '2026-10-05T01:00:00Z' } })[0].score === '—', 'old entry score shows —');
// 裝置時鐘不一致（2026-11-21）：寫入端用 SM.stamp（比同一筆上一次晚 1 毫秒）→ 時鐘快的那台不再蓋掉慢的那台後來的操作；盤點、T6／T6b、新舊雙向、快 1 年防爆、每日日期、三台收斂 → test/sync-clock.test.js
{ const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'sync-clock.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/sync-clock.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }

// ---- 裝置同步 v3：各科練習紀錄（社會／自然心智圖、數學天平題目、Scratch、英文星星）----
{
  const C = SM.canon, same = (a, b) => C(a) === C(b);
  const props = (a, b, c, name) => {   // 交換律、冪等、結合律
    ok(same(SM.merge(a, b), SM.merge(b, a)), name + ': commutative');
    const ab = SM.merge(a, b); ok(same(SM.merge(ab, a), ab) && same(SM.merge(ab, b), ab) && same(SM.merge(ab, ab), ab), name + ': idempotent');
    if (c) ok(same(SM.merge(SM.merge(a, b), c), SM.merge(a, SM.merge(b, c))), name + ': associative');
  };
  // 相容：舊文件（v1 伺服器新建、v2 只有英文）讀進來不會壞，新欄位都是空的
  const v1 = SM.normalize({ v: 1, created: '2026-10-09T00:00:00Z', log: [], learned: {}, mistakes: {} }), v2 = SM.normalize(devA);
  ok(v1.v === 9 && SM.VERSION === 9 &&   /* 2026-11-02 文件 v8（mmBlanks 只同步答過的、計數封頂、熟練只留旗標）*/ same(v1.mk, {}) && same(v1.mm, {}) && same(v1.mmBlanks, {}) && same(v1.scratch, {}) && same(v1.ctr, {}) && v1.eq.items.length === 0 && same(v1.eq.del, {}), 'v1 doc → v3 with empty sections');
  ok(v2.log.length === 3 && same(SM.normalize(undefined).mm, {}) && same(SM.normalize({ mm: 5, mmBlanks: [1], eq: 'x', scratch: null, ctr: 7 }).eq, SM.normEq(null)), 'v2 / garbage sections do not throw');
  ok(same(SM.merge(v2, v1).log, SM.merge(devA, {}).log), 'v2 English fields unchanged by v3');
  // 社會／自然過關（kids_mm_progress）：過關聯集＋最佳成績＋最新過關時間；複習跟著最新那次
  const mA = { mm: { 'social:u1': { unlocked: 3, best: { 1: 100, 2: 85 }, passedAt: { 1: 1000, 2: 2000 }, lastPassAt: 2000, reviewStep: 0 }, _clockDays: 3 } };
  const mB = { mm: { 'social:u1': { unlocked: 2, best: { 1: 90 }, passedAt: { 1: 5000 }, lastPassAt: 5000, reviewStep: 1 }, 'science:n2': { unlocked: 2, best: { 1: 100 }, passedAt: { 1: 300 }, lastPassAt: 300, reviewStep: 0 } } };
  const mC = { mm: { 'social:u1': { unlocked: 1, best: { 1: 60 }, passedAt: {}, lastPassAt: 0, reviewStep: 0 } } };
  const mAB = SM.merge(mA, mB).mm;
  ok(same(mAB['social:u1'], { unlocked: 3, best: { 1: 100, 2: 85 }, passedAt: { 1: 5000, 2: 2000 }, lastPassAt: 5000, reviewStep: 1 }), 'mm: union of passed levels, best score, newest pass time, review follows newest: ' + C(mAB['social:u1']));
  ok(mAB['science:n2'] && !('_clockDays' in mAB), 'mm: other units kept, _ keys (demo clock) not synced');
  ok(SM.merge({ mm: { x: { unlocked: 2, lastPassAt: 7, reviewStep: 1 } } }, { mm: { x: { unlocked: 2, lastPassAt: 7, reviewStep: 2 } } }).mm.x.reviewStep === 2, 'mm: same pass time → larger reviewStep');
  props(mA, mB, mC, 'mm');
  // 挖空加權（kids_mm_blanks）：同一個詞取答題次數多的那份（不加總）
  const bA = { mmBlanks: { 'social:u1': { sess: 5, w: { '臺南': { ok: 4, wrong: 1, streak: 2, last: 'ok', lastShown: 5 }, '1624': { ok: 0, wrong: 1, streak: 0, last: 'wrong', lastShown: 2 } }, a: { 'l1': { ok: 1, wrong: 0, streak: 1, last: 'ok' } } } } };
  const bB = { mmBlanks: { 'social:u1': { sess: 2, w: { '臺南': { ok: 1, wrong: 0, streak: 1, last: 'ok', lastShown: 2 }, '荷蘭': { ok: 2, wrong: 0, streak: 2, last: 'ok', lastShown: 2 } }, a: { 'l1': { ok: 0, wrong: 3, streak: 0, last: 'wrong' } } } } };
  const bC = { mmBlanks: { 'social:u1': { sess: 9, w: { '荷蘭': { ok: 1, wrong: 1, streak: 0, last: 'wrong', lastShown: 9 } }, a: {} } } };
  const X = d => SM.expandBl(d.mmBlanks), bAB = X(SM.merge(bA, bB))['social:u1'];
  ok(bAB.sess === 5 && bAB.w['臺南'].ok === 4 && bAB.w['1624'].wrong === 1 && bAB.w['荷蘭'].ok === 2 && bAB.a.l1.wrong === 3, 'mmBlanks: per word the record with more answers wins, sess max');
  ok(X(SM.merge(SM.merge(bA, bB), bB))['social:u1'].w['臺南'].ok === 4, 'mmBlanks: syncing again does not add up counts');
  // 2026-11-26 lastShown 不同步：文件裡沒有；寫回本機時照本機的（本機那筆輸了、換成別台的也一樣）
  const tieHL = SM.merge(bB, bC).mmBlanks;
  ok(tieHL['social:u1'].w['荷蘭'] === '2,0,2,' && !('lastShown' in X({ mmBlanks: tieHL })['social:u1'].w['荷蘭']) && same(SM.expandBl(tieHL, bC.mmBlanks)['social:u1'].w['荷蘭'], { ok: 2, wrong: 0, streak: 2, last: 'ok', lastShown: 9 }) && SM.expandBl(tieHL, bB.mmBlanks)['social:u1'].w['荷蘭'] === bB.mmBlanks['social:u1'].w['荷蘭'],
    'mmBlanks: lastShown not synced; tie on answers → larger string; expandBl keeps the local lastShown even when the other device\'s record wins');
  props(bA, bB, bC, 'mmBlanks');
  // v7（2026-11-02）：紀錄壓成 "ok,wrong,streak,last,lastShown"。舊格式（物件）升級、還原回本機一模一樣、新舊混著合併結果相同
  const nA = SM.normalize(bA);
  ok(nA.mmBlanks['social:u1'].w['臺南'] === '4,1,2,' && nA.mmBlanks['social:u1'].a.l1 === '1,0,1,' && same(SM.normalize(nA), nA), 'mmBlanks v7: old object records upgrade to compact strings (no lastShown since 11-26), normalize idempotent');
  ok(same(SM.expandBl(nA.mmBlanks, bA.mmBlanks), bA.mmBlanks) && same(SM.expandBl(SM.normalize(bC).mmBlanks, bC.mmBlanks), bC.mmBlanks) && same(X(nA)['social:u1'].w['臺南'], { ok: 4, wrong: 1, streak: 2, last: 'ok' }), 'mmBlanks v7: expandBl restores the exact local (object) shape (with local lastShown)');
  ok(same(SM.merge(bA, SM.normalize(bB)), SM.merge(bA, bB)) && same(SM.merge(SM.normalize(bA), bB), SM.merge(bA, bB)), 'mmBlanks v7: old + new format mixed merge = same result');
  props(bA, SM.normalize(bB), bC, 'mmBlanks old/new mixed');
  ok(SM.normalize({ mmBlanks: { 'social:u1': { sess: 1, w: { x: '1,2', y: 5, z: null }, a: {} } } }).mmBlanks['social:u1'].w.x === undefined, 'mmBlanks v7: broken records dropped, do not throw');
  // 兩台：A 還是舊版本機紀錄（物件）、B 是 v7 文件 → 合併後兩邊的詞都在、A 本機還原後還是物件
  const mixAB = X(SM.merge(bA, SM.normalize(bB)))['social:u1'];
  ok(mixAB.w['臺南'].ok === 4 && mixAB.w['1624'].wrong === 1 && mixAB.w['荷蘭'].ok === 2 && mixAB.w['荷蘭'].last === 'ok' && typeof mixAB.a.l1 === 'object', 'mmBlanks v7: mixed devices keep every word, local stays objects');
  // 練習題答對過（kids_mm_blanks[單元].q，2026-10-29）：2026-11-26 起不同步——文件裡沒有 q（舊版寫的 q 字串收到就丟），本機的 q 寫回時留著
  const qA = { mmBlanks: { 'science:n4': { sess: 1, w: {}, a: {}, q: { h1: 1, h2: 1 } } } }, qB = { mmBlanks: { 'science:n4': { sess: 2, w: {}, a: {}, q: { h3: 1, _x: 1 } } } }, qC = { mmBlanks: { 'science:n4': { sess: 0, w: {}, a: {} } } };
  const qOld = { mmBlanks: { 'science:n4': { sess: 3, w: {}, a: {}, q: 'h3 h4' } } };   // 舊版裝置上傳的樣子
  ok(!('q' in SM.merge(qA, qB).mmBlanks['science:n4']) && !('q' in SM.merge(qA, qOld).mmBlanks['science:n4']) && !('q' in SM.normalize(qA).mmBlanks['science:n4']), 'mmBlanks.q not synced: not in normalized / merged doc, old device\'s q string dropped');
  ok(same(SM.expandBl(SM.merge(qA, qOld).mmBlanks, qA.mmBlanks)['science:n4'].q, { h1: 1, h2: 1 }) && same(SM.expandBl(SM.merge(qA, qB).mmBlanks, qA.mmBlanks)['science:n4'], { sess: 2, w: {}, a: {}, q: { h1: 1, h2: 1 } }) && !('q' in X(SM.merge(qA, qB))['science:n4']),
    'mmBlanks.q: expandBl keeps the local q (doc has none; other device\'s q never overwrites or clears it)');
  props(qA, qB, qC, 'mmBlanks');
  // v8（2026-11-02）：只同步答過的、計數封頂、已熟練只留旗標 "m<次數>,<lastShown>"、rel: 不同步
  {
    const U = w => ({ mmBlanks: { 'science:n9': { sess: 50, w, a: {} } } }), R = (d, k) => SM.normalize(d).mmBlanks['science:n9'].w[k];
    ok(R(U({ x: { ok: 500, wrong: 3, streak: 0, last: 'wrong', lastShown: 7 } }), 'x') === '99,3,0,', 'mmBlanks v8: counts capped at ' + 99 + ' (lastShown not synced: trailing comma kept for old devices)');
    ok(R(U({ x: { ok: 12, wrong: 2, streak: 5, last: 'ok', lastShown: 40 } }), 'x') === 'm14,' && R(U({ x: '12,2,5,o,40' }), 'x') === 'm14,', 'mmBlanks v8: mastered (last ok, streak ≥3) → flag only; v7 string upgrades too');
    ok(R(U({ x: { ok: 0, wrong: 0, streak: 0, lastShown: 9 } }), 'x') === undefined && R(U({ x: '0,0,0,,9' }), 'x') === undefined, 'mmBlanks v8: shown but never answered → not synced');
    const nR = SM.normalize({ mmBlanks: { 'science:n9': { sess: 1, w: {}, a: { 'n9-a': { ok: 2, wrong: 0, streak: 2, last: 'ok' }, 'rel:n9-a': { ok: 5, wrong: 0, streak: 5, last: 'ok' } } } } }).mmBlanks['science:n9'].a;
    ok(same(nR, { '-a': '2,0,2,' }), 'mmBlanks v8: rel: records (not quizzed since 10-11) not synced (2026-11-17：節點 id 省掉單元名 n9-a → -a): ' + C(nR));
    ok(SM.normalize({ mmBlanks: { 'science:n9': { sess: 1, w: { a: 'm3', b: 'mx,1', c: 'm,2' }, a: {} } } }).mmBlanks['science:n9'].w.a === undefined, 'mmBlanks v8: broken flags dropped, do not throw');
    const big = U({ x: { ok: 400, wrong: 300, streak: 9, last: 'ok', lastShown: 70 }, y: { ok: 150, wrong: 2, streak: 0, last: 'wrong', lastShown: 3 } }), nB = SM.normalize(big);
    ok(nB.mmBlanks['science:n9'].w.x === 'm198,' && same(SM.normalize(nB), nB) && same(SM.normalize({ mmBlanks: SM.expandBl(nB.mmBlanks) }), nB), 'mmBlanks v8: capped / flag records stable through normalize → expand → normalize');
    const fl = SM.expandBl(nB.mmBlanks)['science:n9'].w.x;
    ok(same(fl, { ok: 99, wrong: 99, streak: 3, last: 'ok' }) && same(SM.expandBl(nB.mmBlanks, big.mmBlanks)['science:n9'].w.x, big.mmBlanks['science:n9'].w.x), 'mmBlanks v8: flag expands to a mastered record (keeps answer count; lastShown only from local, local full record kept): ' + C(fl));
    // 熟練後在另一台答錯：那台的紀錄答題次數比較多 → 合併時它贏（不會被旗標蓋回「熟練」）
    const devB = SM.expandBl(SM.normalize(U({ x: { ok: 12, wrong: 2, streak: 5, last: 'ok', lastShown: 40 } })).mmBlanks); require(path.join(root, 'mindmap', 'blanks.js')).recordAnswer(devB['science:n9'], 'x', false);
    const after = SM.expandBl(SM.merge(U({ x: { ok: 12, wrong: 2, streak: 5, last: 'ok', lastShown: 40 } }), { mmBlanks: devB }).mmBlanks)['science:n9'].w.x;
    ok(after.last === 'wrong' && after.streak === 0, 'mmBlanks v8: wrong after mastery on another device wins the merge: ' + C(after));
    // 新舊格式混著合併（v6 物件／v7 字串／v8）結果一樣，三種性質照樣成立
    const o6 = U({ x: { ok: 120, wrong: 1, streak: 4, last: 'ok', lastShown: 30 }, y: { ok: 1, wrong: 2, streak: 0, last: 'wrong', lastShown: 31 } });
    const o7 = U({ x: '3,0,3,o,45', z: '0,0,0,,46', y: '1,3,0,w,29' }), o8 = SM.normalize(U({ y: { ok: 200, wrong: 200, streak: 0, last: 'wrong', lastShown: 2 } }));
    ok(same(SM.merge(o6, o7), SM.merge(SM.normalize(o6), SM.normalize(o7))) && same(SM.merge(o7, o8), SM.merge(SM.normalize(o7), o8)), 'mmBlanks v8: v6 objects / v7 strings / v8 mixed merge = same result');
    props(o6, o7, o8, 'mmBlanks v6/v7/v8 mixed');
    const m678 = SM.merge(SM.merge(o6, o7), o8).mmBlanks['science:n9'].w;
    ok(m678.x === 'm100,' && m678.y === '99,99,0,' && !('z' in m678), 'mmBlanks v8: merged words — more answers wins, unanswered not synced: ' + C(m678));
    // 本機還原：文件那筆＝本機那筆壓縮後 → 留本機原本的（不封頂、不變旗標）；本機有、文件沒有的（沒作答）也留；別台贏的才換
    const loc = { 'science:n9': { sess: 50, w: { x: { ok: 120, wrong: 1, streak: 4, last: 'ok', lastShown: 30 }, s: { ok: 0, wrong: 0, streak: 0, lastShown: 50 }, y: { ok: 1, wrong: 2, streak: 0, last: 'wrong', lastShown: 31 } }, a: {}, q: { h9: 1 } } };
    const doc = SM.merge({ mmBlanks: loc }, o8), back = SM.expandBl(doc.mmBlanks, loc)['science:n9'];
    ok(same(back.w.x, loc['science:n9'].w.x) && same(back.w.s, loc['science:n9'].w.s) && back.w.y.ok === 99 && back.w.y.wrong === 99 && back.w.y.lastShown === 31 && same(back.q, { h9: 1 }), 'expandBl(doc, local): local full record kept when it is what was synced; unanswered local kept; other device\'s winner restored: ' + C(back.w));
    ok(same(SM.normalize({ mmBlanks: Object.assign({}, loc, SM.expandBl(doc.mmBlanks, loc)) }).mmBlanks, doc.mmBlanks), 'expandBl(doc, local): writing back then reading is stable (no re-upload loop)');
    // 舊版（v7）裝置：丟掉旗標、q 字串，PUT 回去 → 新版裝置下次同步從本機補回
    const v7strip = d => { const n = SM.normalize(d), o = {}; Object.keys(n.mmBlanks).forEach(k => { const u = n.mmBlanks[k], f = r => { const x = {}; Object.keys(r).forEach(w => { if (r[w].split(',').length === 5) x[w] = r[w]; }); return x; }; o[k] = { sess: u.sess, w: f(u.w), a: f(u.a) }; }); return Object.assign({}, n, { v: 7, mmBlanks: o }); };
    const full8 = SM.merge(o6, SM.merge(o8, qA));
    ok(same(SM.merge(full8, v7strip(full8)), full8) && Object.keys(v7strip(full8).mmBlanks['science:n9'].w).length < Object.keys(full8.mmBlanks['science:n9'].w).length, 'old v7 device drops v8 records / flags / q string → newer device merge restores them from local');
  }
  // 數學天平題目清單（tianping-eq-list-v2）：依題目聯集、刪除墓碑、順序跟較新的那台、最多 30 題
  const B8 = ['x+5=12', 'x−3=9', '12+x=20', 'x+8−2=15', '(x+3)−2=10', '(x−5)+4=12', 'x−(6−2)=7', 'x+(10−4)=15'].map(q => ({ q, own: false }));
  const eA = SM.eqFromLocal(B8.concat([{ q: 'x+7=20', own: true }]), null, 100);
  ok(eA.at === 100 && eA.items.length === 9 && eA.items.every(it => it.t === 100), 'eqFromLocal: first time → all items t=now');
  ok(same(SM.eqFromLocal(eA.items, eA, 999), eA), 'eqFromLocal: unchanged list → unchanged (stable within a sync)');
  const eB = SM.eqFromLocal(B8.concat([{ q: 'x+9=30', own: true }]), null, 200);
  const eAB = SM.merge({ eq: eA }, { eq: eB }).eq;
  ok(eAB.items.map(it => it.q).join(';') === B8.map(it => it.q).concat(['x+9=30', 'x+7=20']).join(';') && eAB.at === 200, 'eq: union by question, newer device order first: ' + eAB.items.map(it => it.q).join(';'));
  // A 刪掉 x+9=30（A 先同步拿到合併結果）→ 墓碑傳到 B；B 舊的那份不會把它救回來
  const eA2 = SM.eqFromLocal(eAB.items.filter(it => it.q !== 'x+9=30'), eAB, 300);
  ok(eA2.del['x+9=30'] === 300 && eA2.at === 300, 'eqFromLocal: removed item → tombstone, at=now');
  const eDel = SM.merge({ eq: eA2 }, { eq: eB }).eq;
  ok(!eDel.items.some(it => it.q === 'x+9=30') && eDel.del['x+9=30'] === 300 && eDel.items.some(it => it.q === 'x+7=20'), 'eq: delete propagates, not resurrected by the old copy');
  const eRe = SM.eqFromLocal(eB.items.filter(it => it.q !== 'x+9=30').concat([{ q: 'x+9=30', own: true }]), SM.normEq({ at: 250, items: eB.items.filter(it => it.q !== 'x+9=30'), del: { 'x+9=30': 300 } }), 400);
  ok(SM.merge({ eq: eDel }, { eq: eRe }).eq.items.some(it => it.q === 'x+9=30'), 'eq: adding it again later wins over the tombstone');
  const many = n => Array.from({ length: n }, (_, i) => ({ q: 'x+' + (i + 1) + '=' + (i + 50), own: true }));
  const eBig = SM.merge({ eq: SM.eqFromLocal(many(25), null, 10) }, { eq: SM.eqFromLocal(many(40).slice(20), null, 20) }).eq;
  ok(eBig.items.length === SM.MAX_EQ && eBig.items[0].q === 'x+21=70', 'eq: capped at 30, newer order first');
  const eC = SM.eqFromLocal(B8.slice(2), null, 150);
  props({ eq: eA }, { eq: eB }, { eq: eC }, 'eq');
  props({ eq: eA2 }, { eq: eB }, { eq: eRe }, 'eq with tombstones');
  // Scratch「我完成了」：聯集，留最早的
  const sA = { scratch: { 'K1|lesson1': '2026-10-05T01:00:00.000Z', 'K1|lesson2': '2026-10-07T01:00:00.000Z' } }, sB = { scratch: { 'K1|lesson1': '2026-10-08T01:00:00.000Z', 'K1|lesson3': '2026-10-09T01:00:00.000Z' } }, sC = { scratch: { 'K2|lesson1': 'x' } };
  const sAB = SM.merge(sA, sB).scratch;
  ok(Object.keys(sAB).length === 3 && sAB['K1|lesson1'] === '2026-10-05T01:00:00.000Z', 'scratch: union, earliest done time');
  props(sA, sB, sC, 'scratch');
  // 英文星星／回數：每台各記自己的，總數＝加總，同步幾次都不會重複算
  const cA = { ctr: { dA: { stars: 30, quizzes: 3 } } }, cB = { ctr: { dB: { stars: 12, quizzes: 1 }, dA: { stars: 20, quizzes: 2 } } }, cC = { ctr: { dC: { stars: 1, quizzes: 1 } } };
  let cAB = SM.merge(cA, cB); for (let i = 0; i < 3; i++) cAB = SM.merge(SM.merge(cAB, cB), cA);
  ok(same(SM.ctrSum(cAB.ctr), { stars: 42, quizzes: 4 }), 'ctr: sum over devices, no double count after repeated syncs: ' + C(SM.ctrSum(cAB.ctr)));
  props(cA, cB, cC, 'ctr');
  // 舊版裝置（只認 v2 欄位）PUT 回去的文件少了新欄位 → 新版裝置下次同步從本機補回來
  const full = SM.merge(SM.merge(SM.merge(mA, bA), SM.merge({ eq: eA }, sA)), SM.merge(cA, devA));
  const strip = d => { const n = SM.normalize(d); return { v: 2, cut: n.cut, log: n.log, agg: n.agg, learned: n.learned, mistakes: n.mistakes }; };
  ok(same(SM.merge(full, strip(full)), full), 'old v2 device strips new sections → newer device merge restores them from local');
  // 兩台輪流 syncOnce：會收斂、不會互相蓋掉、不會一直 PUT（順序不會打架）
  (async () => {
    const remote = { doc: { v: 1, log: [], learned: {}, mistakes: {} }, etag: 0 };
    const io = dev => ({ get: async () => ({ doc: JSON.parse(JSON.stringify(remote.doc)), etag: remote.etag }), put: async (c, d, e) => { if (e !== remote.etag) return { conflict: true }; remote.doc = JSON.parse(JSON.stringify(d)); remote.etag++; return {}; },
      readLocal: () => dev.local, writeLocal: d => { dev.local = d; } });
    const A = { local: SM.merge(SM.merge(mA, bA), SM.merge({ eq: eA }, SM.merge(sA, cA))) }, B = { local: SM.merge(SM.merge(mB, bB), SM.merge({ eq: eB }, SM.merge(sB, cB))) };
    let puts = 0; for (let i = 0; i < 4; i++) { puts += (await SM.syncOnce(io(A), 'X')).puts; puts += (await SM.syncOnce(io(B), 'X')).puts; }
    const last = (await SM.syncOnce(io(A), 'X')).puts + (await SM.syncOnce(io(B), 'X')).puts;
    ok(same(A.local, B.local) && same(A.local, SM.normalize(remote.doc)) && last === 0 && puts <= 2, 'syncOnce: two devices converge, no ping-pong (puts ' + puts + ')');
    ok(A.local.mm['social:u1'].passedAt[2] === 2000 && A.local.mm['science:n2'] && A.local.eq.items.length === 10 && Object.keys(A.local.scratch).length === 3, 'syncOnce: B sees A\'s social level 2 pass, union of everything');
  })().catch(e => { console.error(e); process.exit(1); });
  // ---- 自動即時同步（2026-10-19）：syncauto.js 計時零件＋syncOnce 的 lazy（伺服器沒變不合併）／cached（先 PUT、412 再 GET）----
  {
    const SA = require(path.join(root, 'syncauto.js'));
    // 假時鐘：set/clear/advance
    const clock = () => { let t = 0, id = 0; const q = new Map(); return { now: () => t, set: (f, ms) => { q.set(++id, { f, at: t + ms }); return id; }, clear: i => q.delete(i),
      go(ms) { const end = t + ms; for (;;) { let nx = null; q.forEach((v, k) => { if (v.at <= end && (!nx || v.at < nx[1].at)) nx = [k, v]; }); if (!nx) break; q.delete(nx[0]); t = nx[1].at; nx[1].f(); } t = end; } }; };
    let c = clock(), fired = [];
    let d = SA.debouncer(() => fired.push(c.now()), { wait: 1500, maxWait: 3000, timer: c });
    d.trigger(); c.go(1400); ok(!fired.length && d.pending(), 'debounce: not yet at 1.4s');
    c.go(200); ok(fired.join() === '1500', 'debounce: single change → push at 1.5s: ' + fired.join());
    fired = []; c.go(10000); const t0 = c.now(); [0, 1000, 2000, 2900].forEach(dt => { c.go(dt - (c.now() - t0)); d.trigger(); }); c.go(5000);
    ok(fired.length === 1 && fired[0] - t0 === 3000, 'debounce: 4 changes in 2.9s merge into ONE push, at most 3s after the first: +' + (fired[0] - t0));
    fired = []; d.trigger(); d.cancel(); c.go(5000); ok(!fired.length && !d.pending(), 'debounce: cancel');
    d.trigger(); ok(d.flush() === true && fired.length === 1 && !d.pending() && d.flush() === false, 'debounce: flush sends now (page hidden)');
    ok([0, 1, 2, 3, 4, 9].map(n => SA.backoff(n, SA.POLL_MS, SA.BACKOFF_MAX)).join() === '20000,40000,80000,120000,120000,120000', 'backoff: 20s → 40s → 80s → cap 2 min');
    ok(SA.POLL_MS === 20000 && SA.PUSH_MAX === 3000, 'poll every 20s, push within 3s');
    // 作答中延後套用：hold 期間 offer 不送，release 才送（只送一次）；忘了 release 的 hold 過期後 tick 補送
    let n = 0, now = 0; const g = SA.gate({ now: () => now, ttl: 60000, deliver: () => n++ });
    ok(g.offer() === true && n === 1, 'gate: not answering → deliver right away');
    g.hold('english'); ok(g.offer() === false && n === 1 && g.queued(), 'gate: answering → hold the update');
    g.offer(); g.hold('mindmap'); ok(g.release('english') === false && n === 1, 'gate: still held by another tag');
    ok(g.release('mindmap') === true && n === 2 && !g.queued(), 'gate: round over → deliver once');
    ok(g.release('mindmap') === false && n === 2, 'gate: release again → nothing');
    g.hold('x'); g.offer(); now = 59999; ok(!g.tick() && n === 2, 'gate: hold still valid'); now = 60000; ok(g.tick() === true && n === 3, 'gate: stale hold expires → tick delivers');
    ok(SA.ago(1000, 50000) === '剛剛' && SA.ago(1000, 1000 + 3 * 60000 + 5) === '3 分鐘前' && SA.ago(1, 1 + 2 * 3600000) === '2 小時前', 'ago text');
  }
  (async () => {
    const doc0 = SM.normalize({ log: [{ t: 1, id: 'a', ok: 1 }], learned: {}, mistakes: {} });
    const mk = (server, local) => { const calls = []; return { calls, io: {
      get: async () => { calls.push('GET'); return server.next ? server.next() : { doc: JSON.parse(JSON.stringify(server.doc)), etag: server.etag, notModified: !!server.nm }; },
      put: async (cd, dd, e) => { calls.push('PUT ' + e); if (e !== server.etag) return { conflict: true }; server.doc = JSON.parse(JSON.stringify(dd)); server.etag = server.etag + 1; return { etag: server.etag }; },
      readLocal: () => local.d, writeLocal: x => { calls.push('WRITE'); local.d = x; } } }; };
    // lazy＋伺服器沒變（204）→ 不合併、不寫本機、不 PUT
    let S = { doc: doc0, etag: 5, nm: true }, L = { d: SM.merge(doc0, { log: [{ t: 9, id: 'b', ok: 1 }] }) }, x = mk(S, L);
    let r = await SM.syncOnce(x.io, 'C', { lazy: true });
    ok(r.ok && r.notModified && x.calls.join() === 'GET', 'syncOnce lazy + 204/304: one GET, no merge, no PUT: ' + x.calls.join());
    // 不是 lazy（有待上傳）：304 拿手上的版本照樣合併、PUT
    x = mk(S, L); r = await SM.syncOnce(x.io, 'C', {}); ok(r.ok && r.puts === 1 && x.calls.join() === 'GET,PUT 5', 'full + 304: merge with cached doc, PUT: ' + x.calls.join());
    // cached：不先 GET，直接 PUT（If-Match 手上的 ETag）
    L.d = SM.merge(L.d, { log: [{ t: 10, id: 'c', ok: 0 }] }); S.nm = false; x = mk(S, L);
    r = await SM.syncOnce(x.io, 'C', { cached: { doc: S.doc, etag: S.etag } });
    ok(r.ok && r.puts === 1 && x.calls.join() === 'PUT 6' && S.doc.log.length === 3, 'push with cached version: PUT only, no GET: ' + x.calls.join());
    // cached 但別台先改過（412）→ GET → 合併 → PUT，別台的紀錄不會被蓋掉
    const other = SM.merge(S.doc, { log: [{ t: 11, id: 'z', ok: 1 }] }); S.doc = other; S.etag = 9; L.d = SM.merge(L.d, { log: [{ t: 12, id: 'd', ok: 1 }] }); x = mk(S, L);
    r = await SM.syncOnce(x.io, 'C', { cached: { doc: doc0, etag: 7 } });
    ok(r.ok && x.calls.join() === 'PUT 7,GET,WRITE,PUT 9' && S.doc.log.some(e => e.id === 'z') && S.doc.log.some(e => e.id === 'd') && L.d.log.some(e => e.id === 'z'), 'push conflict (412) → GET, merge, PUT; other device kept: ' + x.calls.join());
    // 一直衝突：第一次＋重試 3 次＝4 次就放棄（ok:false，等下次再試）
    let k = 0; const busy = { doc: S.doc, etag: 100, next: () => ({ doc: JSON.parse(JSON.stringify(S.doc)), etag: 'stale' + (k++) }) }; L.d = SM.merge(L.d, { log: [{ t: 13, id: 'e', ok: 1 }] }); x = mk(busy, L);
    r = await SM.syncOnce(x.io, 'C', { cached: { doc: S.doc, etag: 'old' } });
    ok(!r.ok && r.conflict && x.calls.filter(s => /^PUT/.test(s)).length === 4, 'always 412 → 1 try + 3 retries then give up: ' + x.calls.filter(s => /^PUT/.test(s)).length);
    // 沒有新東西：cached 合併後跟伺服器一樣 → 完全不連線
    x = mk(S, { d: SM.normalize(S.doc) }); r = await SM.syncOnce(x.io, 'C', { cached: { doc: S.doc, etag: S.etag } });
    ok(r.ok && !x.calls.length, 'push with nothing new → no request at all');
  })().catch(e => { console.error(e); process.exit(1); });
  // 文件大小：英文作答壓縮到 500KB 以內時，新欄位照留；新欄位全部塞滿也只有幾十 KB
  // 真正的上限（2026-10-28 查證）：kids-sync PUT 1MB（超過回 413）；前端 compact 壓到 SM.MAX_BYTES＝500KB，但只能壓英文 log，
  // 心智圖／天平等欄位壓不掉 → 這些欄位塞滿時要留大部分空間給英文 log（預算＝MAX_BYTES 的 1/4）。
  // 以前這裡用 64KB：那不是伺服器限制，是 fetch keepalive（只在關頁面時用）的上限；整份文件連英文 log 本來就常超過，
  // 超過時 sync.js 改用一般 PUT、沒送到就留「待上傳」下次開網站補送，紀錄不會掉。mmBlanks 是每個挖空詞的作答統計（不是題目內容），
  // 2026-11-02 v8：最壞情況＝每個單元、每個詞、每個背架構節點都答過（計數封頂、全部答錯過、還沒熟練＝用完整紀錄，比旗標長），練習題全部答對過。
  // 只同步答過的、計數有上限 → 每個詞的紀錄有固定上限，文件只跟「詞數」成正比，不會因為答很多次而變大。
  const mmData = { window: {} }; vm.createContext(mmData);
  mmUnitFiles('social').concat(mmUnitFiles('science')).forEach(f => vm.runInContext(readN(path.join(root, 'mindmap', 'data', f)), mmData));
  const SBk = require(path.join(root, 'mindmap', 'blanks.js')), kidsOf = d => d.lessons || d.topics || d.children || [], qHash = require(path.join(root, 'kids-mistakes.js'))._core.hash;
  const REC = { ok: 999, wrong: 999, streak: 999, last: 'wrong', lastShown: 9999 };
  const fillUnit = (doc, key, u) => {
    const st = { sess: 9999, w: {}, a: {} };
    (function walk(d) {
      (d.points || []).map(SBk.normPoint).concat(d.cands ? [SBk.normPoint({ t: d.title, cands: d.cands })] : []).forEach(np => np.cands.forEach(c => { st.w[c.w] = REC; }));
      if (d !== u) { st.a[d.id] = REC; if (d.rel) st.a['rel:' + d.id] = REC; }   // rel: 是舊紀錄，v8 不同步（放進來確認會被丟掉）
      kidsOf(d).forEach(walk);
    })(u);
    st.q = Object.fromEntries((u.quiz || []).map(q => [qHash(q.q), 1]));   // 練習題全部答對過
    doc.mmBlanks[key] = st;
    doc.mm[key] = { unlocked: 5, best: { 1: 100, 2: 100, 3: 100, 4: 100 }, passedAt: { 1: 1.8e12, 2: 1.8e12, 3: 1.8e12, 4: 1.8e12 }, lastPassAt: 1.8e12, reviewStep: 3 };
  };
  const maxDoc = { mm: {}, mmBlanks: {}, scratch: {}, ctr: {} }, allUnits = [];
  [['social', 'DATA_SOCIAL'], ['science', 'DATA_SCIENCE']].forEach(([s, g]) => mmData.window[g].units.forEach(u => { allUnits.push([s, u]); fillUnit(maxDoc, s + ':' + u.id, u); }));
  // 2026-12-07c 帳算對：12-06a 起上傳前 scrOut 只留目前帳號、拿掉帳號前綴（sync.js scrStrip＋opts.fix，syncOnce 唯一的呼叫）→ 文件裡最多講義的 7 堂 'scratch-td:L<n>'
  //   （以前照「一台 3 個帳號、'K10x|scratch-td:lessonN'」21 筆算，1,124 B；現在 312 B）；堂名直接讀講義的 data-item
  { const items = [...new Set(fs.readdirSync(path.join(root, 'game/scratch-td/web')).filter(f => f.endsWith('.html')).flatMap(f => (readN(path.join(root, 'game/scratch-td/web', f)).match(/data-item="[^"]+"/g) || []).map(s => s.slice(11, -1))))], loc = {};
    for (let m = 0; m < 3; m++) items.forEach(it => { loc['K10' + m + '|' + it] = '2026-10-09T01:00:00.000Z'; });
    maxDoc.scratch = SM.scrOut(loc, ['K100']).scratch;
    ok(items.length === 7 && items.every(it => /^scratch-td:L[1-7]$/.test(it)) && Object.keys(maxDoc.scratch).length === 7, 'scratch worst case: 講義 7 堂、上傳只留目前帳號沒有前綴: ' + Object.keys(maxDoc.scratch).join()); }
  for (let d = 0; d < 5; d++) maxDoc.ctr['d' + d + 'mgk2x9abc'] = { stars: 99999, quizzes: 9999 };
  maxDoc.eq = { at: 1.8e12, items: many(30).map(it => Object.assign({ t: 1.8e12 }, it)), del: Object.fromEntries(Array.from({ length: 150 }, (_, i) => ['(x+' + i + ')−(' + i + '−2)=' + (i + 100), 1.7e12])) };
  // 2026-11-02 v9：每日學習統計 dd 也算進最壞情況：90 天、5 台裝置、每天 8 個代碼全部封頂（整理後被 SM.DD_MAX 限住，超過從最舊的一天丟；正常使用 90 天放得下，見 test/daily-stats.test.js）
  maxDoc.dd = {}; for (let d = 0; d < 5; d++) { const days = []; for (let i = 0; i < 90; i++) days.push(SM.ddDay(Date.now() - i * 864e5) + 'emcsnhaox'.split('').map(c => c + '9999,9999').join('')); maxDoc.dd['d' + d + 'mgk2x9abc123'] = days.reverse().join(';'); }
  // 2026-11-26 帳算對：六下已全部上線（社會 u15～u17〔第四單元是探究實作、不做〕、自然 n13～n15），不再補 3 個照六上抄的虛構單元；
  //   心智圖單元一律照 social.html／science.html 真的載入的單元檔算（課本補詞、加單元時自動重算，不寫死數量）
  const projDoc = JSON.parse(JSON.stringify(maxDoc));
  // 目標 dg 也算最壞（2026-11-09 起 10 欄、11-24 起 11 欄〔＋單字〕、只留最新 3 筆）；dd 用上限算，不靠上面這份資料剛好沒塞滿
  const dg6 = {}; for (let i = 0; i < 9; i++) dg6['2611' + String(i + 10)] = '999,999,20,99,99,99,99,99,9,9,99,9,9,30'; maxDoc.dg = projDoc.dg = dg6;   // 2026-11-26 12 欄（多英文閱讀 0～9）；2026-12-02 13 欄（多財商 0～9）；2026-12-07 14 欄（多聽力 10／30，3 筆 +9 B）
  ok(Object.keys(SM.normDg(dg6)).length === 3, 'dg worst case: 14-field goals kept (newest 3): ' + SM.bytes(SM.normDg(dg6)) + ' B');
  // 2026-11-06 數學五下～六下 done.mg：三冊全部單元的練習％、測驗分＋三冊總複習，全部 100（最壞情況）
  // 2026-11-24 五上單元七〈線對稱圖形〉（grade.js EXTRA，沒有總複習）多 2 個 key
  // 2026-12-03 grade.js BOOKS 多了國一 g7a／g7b：這裡只算五年級的冊（國一、國二、國三另外在下面照登記檔算增量）
  // 2026-12-07 五上整冊進 BOOKS（EXTRA 清空）：g5a 10 單元×2＋g5aR → 55 → 74 keys
  { const MGm = require(path.join(root, 'math', 'grade.js')), mg = {}, J1b = require(path.join(root, 'grades', 'j1-math.js')).books.map(b => b.id), G5B = MGm.BOOKS.filter(b => !J1b.includes(b.id) && !/^g[89]/.test(b.id));
    G5B.forEach(b => { mg[b.id + 'R'] = 100; }); G5B.concat(MGm.EXTRA).forEach(b => b.units.forEach(x => { mg[x[0] + 'q'] = 100; mg[x[0] + 't'] = 100; }));
    projDoc.done = Object.assign({}, projDoc.done, { mg }); ok(Object.keys(SM.normDone({ mg }).mg).length === 74, 'done.mg worst case: 35 單元×2＋4 冊 = 74 keys kept'); }
  // 2026-11-08 🌍 地理 done.geo：18 單元 × 練習 3 組＋測驗，全部 100（最壞情況）
  { const geo = {}; require(path.join(root, 'completion.js')).GEO_UNITS.forEach(([id]) => ['p1', 'p2', 'p3', 't'].forEach(k => { geo[id + k] = 100; }));
    projDoc.done = Object.assign({}, projDoc.done, { geo }); ok(Object.keys(SM.normDone({ geo }).geo).length === 72, 'done.geo worst case: 18 單元×4 = 72 keys kept'); }
  // 2026-11-16 單元做過幾次 done.n（kids-lock.js）：全部單元（課本、社會自然、數學、地理、AI、國語 100 篇、成語、漫畫、英檢每一組、乘法題型、句型片語等級）每格都是最大值
  //   （＝每個單元都做滿 2 次、而且解鎖過 20 輪）；一格一個字，所以整個 n 只有 1KB 多
  { const KLk = require(path.join(root, 'kids-lock.js')), Wn = { window: {} }; vm.createContext(Wn);
    ['data/textbook.js', 'comics/catalog.js', 'gept/data/catalog.js'].forEach(f => vm.runInContext(readN(path.join(root, f)), Wn));
    const Dn = { textbook: Wn.window.DATA_TEXTBOOK, zhCatalog: require(path.join(root, 'chinese', 'data', 'catalog.js')).ALL /* 2026-12-03 國語閱讀照全部 300 篇（含還沒上線的第二批）算最壞 */, cyCatalog: require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')), comics: Wn.window.COMIC_CATALOG, gept: Wn.window.GEPT_CATALOG };
    const nk = [...new Set(KLk.paths(Dn).flatMap(p => p.items.map(u => u.key)).concat(['mx:d22t']))].filter(k => KLk.slot(k));
    let nd = {}; nk.forEach(k => { nd = KLk.setV(nd, k, 61); });
    // 2026-12-02 財商 20 單元做過幾次（kids-daily.js finAdd：done.n f1～f4，一格一字封頂 2）
    const KDf = require(path.join(root, 'kids-daily.js'))._core; KDf.FIN_UNITS.forEach(id => { nd = KDf.finAdd(KDf.finAdd(nd, id), id); });
    ok(KDf.finFull(nd) && Object.keys(SM.normDone(nd).n).length < 100, 'done.n worst case keeps 財商 f1～f4 and every other group (< N_MAXG 100, nothing cut): ' + Object.keys(SM.normDone(nd).n).length + ' groups');
    projDoc.done = Object.assign({}, projDoc.done, { n: SM.normDone(nd).n });
    // 2026-12-03 成語第二批上線：文件裡的 n（docDone：第二批成語的格子只留本機）照樣 < 1,500 B，上限不放寬；本機的完整 n 另外列出來
    ok(nk.length > 550 && SM.bytes(SM.docDone(nd).n) < 1500, 'done.n worst case: ' + nk.length + ' 個單元每格最大值 = 文件 ' + SM.bytes(SM.docDone(nd).n) + ' B（本機 ' + SM.bytes(SM.normDone(nd).n) + ' B）');
    ok(SM.normalize({ done: nd }).done.n.cy.length === 101 && !SM.normalize({ done: nd }).done.n.cy1 && !SM.normalize({ done: nd }).done.n.cy2 && SM.normalize({ done: nd }).done.n.cr.length === 10 && JSON.stringify(SM.zhDoneBack(SM.normalize({ done: nd }).done, nd, {}, {}).n) === JSON.stringify(SM.normDone(nd).n), 'done.n：成語第二批的格子不進文件（cy 第 101 格起、cy1、cy2、cr／cu 第 10 格起），writeLocal（zhDoneBack）把本機的併回'); }
  // 2026-11-26 done 其他 11 節也照真目錄塞滿（以前最壞情況是空的）：課本 tb、心智圖 mm、天平 bal、短除法 sd、應用題 gw、AI ai、倍數 mp、乘法快算 mx、分數 fr、國語閱讀 zh、成語 cy
  { const KC = require(path.join(root, 'completion.js')), Wt = { window: {} }, t = 1.8e12, all = (ks, v) => Object.fromEntries(ks.map(k => [k, v]));
    vm.createContext(Wt); vm.runInContext(readN(path.join(root, 'data', 'textbook.js')), Wt);
    const CYd = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')), first = a => a.map(x => x[0]);
    const full = { tb: all(Wt.window.DATA_TEXTBOOK.map(u => u.id), { best: 100, last: 100, at: t }), mm: all(Object.keys(projDoc.mm), { cz: 100, czFirst: 100, qz: 100 }),
      bal: all(KC.BAL.map((q, i) => 'b' + (i + 1)), t), sd: all(first(KC.SD_LV), 100), gw: all(first(KC.GW_LV), 100), ai: all(first(KC.AI), t),
      mp: all(SM.MP_K, 100), mx: all(SM.MX_K, { acc: 100, sp: 36000, ok: t }), fr: all(SM.FR_K, 100), zh: all(require(path.join(root, 'chinese', 'data', 'catalog.js')).ALL.map(c => c.id), t),
      cy: all(CYd.idioms.map(c => c.id).concat((CYd.readings || []).map(r => r.id), (CYd.readings || []).map(r => 'cyu' + String(r.unit).padStart(2, '0')), ['cyall']), t) };   // 2026-12-03 成語 300 則／30 單元（第二批還沒寫的也算）
    projDoc.done = Object.assign({}, projDoc.done, full); const nd2 = SM.normDone(projDoc.done);
    ok(Object.keys(full).every(k => Object.keys(nd2[k]).length === Object.keys(full[k]).length && Object.keys(full[k]).length > 0), 'done 11 sections at real catalog size, every key kept: ' + Object.keys(full).map(k => k + ' ' + Object.keys(full[k]).length).join('、')); }
  // 2026-12-03 🎓 國一數學（GRADE_SWITCH_SPEC §1-10、WP3）：照登記檔 grades/j1-math.js（ready:false 也算）兩冊每單元練習 q／測驗 t＋每冊總複習 R（done.mg）全部 100、
  //   做過幾次每冊一組（done.n g7a／g7b，kids-lock 一冊一組）每格最大值；增量（上傳的樣子、原寫法兩種都量）≤ 1,500 B（硬上限，不放寬）
  let j1Wire = 0, j1Plain = 0;
  { const J1 = require(path.join(root, 'grades', 'j1-math.js')), KLj = require(path.join(root, 'kids-lock.js')), mg = {}; let nd = {};
    J1.books.forEach(b => { mg[b.id + 'R'] = 100; nd = KLj.setV(nd, 'mg:' + b.id + 'R', 61); b.units.forEach(([u]) => { mg[u + 'q'] = 100; mg[u + 't'] = 100; nd = KLj.setV(nd, 'mg:' + u, 61); }); });
    const n = nd.n, units = J1.books.reduce((s, b) => s + b.units.length, 0), before = SM.normalize(projDoc);
    projDoc.done = Object.assign({}, projDoc.done, { mg: Object.assign({}, projDoc.done.mg, mg), n: Object.assign({}, projDoc.done.n, n) });
    const after = SM.normalize(projDoc);
    j1Wire = SM.bytes(SM.packDoc(after, null, 0)) - SM.bytes(SM.packDoc(before, null, 0)); j1Plain = SM.bytes(after) - SM.bytes(before);
    ok(units === 25 && Object.keys(mg).length === units * 2 + J1.books.length && Object.keys(mg).every(k => after.done.mg[k] === 100) && Object.keys(n).length === J1.books.length && Object.keys(n).every(g => after.done.n[g] === n[g]) && Object.keys(after.done.n).length < 100,
      'J1 math worst case (' + units + ' 單元 × 2＋' + J1.books.length + ' 冊 = ' + Object.keys(mg).length + ' 格 done.mg、done.n ' + Object.keys(n).join('／') + ') every key kept (MG_RE g[5-9])');
    ok(j1Plain <= 1500 && j1Wire <= 1500, 'J1 math sync budget (1-10, ≤ 1,500 B): 上傳的樣子 +' + j1Wire + ' B、原寫法 +' + j1Plain + ' B'); }
  // 2026-12-23 國二、國三數學（同一個算法；段考模擬不存分數＝0 B）：紀錄在自己的分區 jma（syncmerge.js JH_PARTS.jma），主文件只剩國一；三個年級合計一樣 ≤ 1,500 B，不放寬。
  //   硬斷言量 37 單元全開、搬走以後的主文件；搬走以後跟沒有國二、國三時一樣大（+0 B），所以 projDoc（下面整份文件的上限）不用再加。
  //   過渡期（分區還沒寫成功、或舊裝置寫回來）主文件暫時全帶：原寫法合計 1,702 B、整份 128,041 B，數字印出來；整份原寫法放不下時照 12-08c 不替舊裝置多寫那份，上傳的樣子遠低於上限
  let jhmWire = 0, jhmPlain = 0, jmaDone = {};
  { const KLj = require(path.join(root, 'kids-lock.js')), Es = ['j2', 'j3'].map(j => [j, require(path.join(root, 'grades', j + '-math.js'))]);
    const put = (doc, E) => { const mg = {}; let nd = {}; E.books.forEach(b => { mg[b.id + 'R'] = 100; nd = KLj.setV(nd, 'mg:' + b.id + 'R', 61); b.units.forEach(([u]) => { mg[u + 'q'] = 100; mg[u + 't'] = 100; nd = KLj.setV(nd, 'mg:' + u, 61); }); });
      return { mg, n: nd.n || {}, doc: Object.assign({}, doc, { done: Object.assign({}, doc.done, { mg: Object.assign({}, doc.done.mg, mg), n: Object.assign({}, doc.done.n, nd.n) }) }) }; };
    const cost = (a, b) => { const x = SM.normalize(a), y = SM.normalize(b); return [SM.bytes(SM.packDoc(y, null, 0)) - SM.bytes(SM.packDoc(x, null, 0)), SM.bytes(y) - SM.bytes(x)]; };
    let full = Object.assign({}, projDoc);
    jhmWire = j1Wire; jhmPlain = j1Plain;
    Es.forEach(([j, E]) => { const r = put(full, E), c = cost(full, r.doc), a = SM.joinJH(SM.stripJH(SM.normalize(r.doc), ['jma']), { jma: SM.normPart(r.doc, 'jma') }); jhmWire += c[0]; jhmPlain += c[1]; full = r.doc;
      ok(Object.keys(r.mg).every(k => a.done.mg[k] === 100) && Object.keys(r.n).length === 2 && Object.keys(r.n).every(g => a.done.n[g] === r.n[g]) && Object.keys(a.done.n).length < 100, j + ' math worst case：' + Object.keys(r.mg).length + ' 格 done.mg、done.n ' + Object.keys(r.n).join('／') + ' 主文件＋jma 合起來一個都沒掉'); });
    jmaDone = SM.normPart(full, 'jma').done;
    const main = SM.stripJH(SM.normalize(full), ['jma']), L = cost(projDoc, main);
    ok(SM.jhOn().includes('jma') && L[0] === 0 && L[1] === 0 && j1Wire + L[0] <= 1500 && j1Plain + L[1] <= 1500, '國中三年數學 done.mg＋done.n 合計 ≤ 1,500 B（37 單元全開，國二、國三在 jma、主文件 +' + L[1] + ' B）：上傳的樣子 ' + (j1Wire + L[0]) + ' B、原寫法 ' + (j1Plain + L[1]) + ' B');
    ok(jhmWire <= 1500, '過渡期（還沒搬走）國中三年數學：上傳的樣子 ' + jhmWire + ' B ≤ 1,500 B');
    console.log('國中三年數學 done.mg＋done.n：搬走以後 ' + (j1Wire + L[0]) + '／' + (j1Plain + L[1]) + ' B、過渡期 ' + jhmWire + '／' + jhmPlain + ' B（上傳的樣子／原寫法，上限 1,500 B）'); }
  // 2026-11-19 pg（只在各頁本機存的進度，syncmerge.js pgFromLocal）最壞情況：照真的目錄全部做過、分數 100、次數封頂、模擬考 8 筆三位數，
  //   段考模擬照 mockPairs() 真的配對（2026-11-26 起；以前每個單元都當成一份三單元卷的開頭、約 28 份）；上限一個都沒放寬，要擠進 2026-11-17 瘦身空出的 3,984 B
  let pgBytes = 0;
  { const Wp = { window: {} }; vm.createContext(Wp);
    ['comics/catalog.js', 'gept/data/catalog.js', 'chinese/writing/data/catalog.js'].forEach(f => vm.runInContext(readN(path.join(root, f)), Wp));
    ['social', 'science'].forEach(k => { const dir = path.join(root, 'mindmap', 'data', k); fs.readdirSync(dir).filter(f => /^(unit|cards|lit|exam)[\w-]*\.js$/.test(f)).sort((a, b) => (a.startsWith('unit') ? -1 : 0) - (b.startsWith('unit') ? -1 : 0)).forEach(f => vm.runInContext(readN(path.join(dir, f)), Wp)); });
    const t = 1.8e12, L = { comic: { seen: {} }, anim: { seen: {} }, writing: { t: {}, l: {} }, gept: { best: {}, task: {}, mock: [] }, exam: {}, lit: {}, cards: {}, wordLv: {}, zhRead: {}, zhIdiom: {}, geoQ: {}, mg: { c: {} }, er: { p: 0 }, lab: { v: 1, s: {}, best: {}, t: {} } };
    // 2026-12-02 🤖 機器人實驗室 kids_lab.s：100 關全部 3 星（pg f 旗標 Bs1～Bs3，AI_LAB_SPEC §10）；best、t 只留本機
    for (let i = 1; i <= 100; i++) { L.lab.s[i] = 3; L.lab.best[i] = [9, 30]; L.lab.t[i] = t; }
    Wp.window.COMIC_CATALOG.vols.forEach(v => v.eps.forEach(e => { L.comic.seen[e.id] = t; }));
    require(path.join(root, 'math', 'anim.js')).ORDER.forEach(c => { L.anim.seen[c] = t; });
    Wp.window.WR_CAT.topics.forEach(c => { L.writing.t[c.id] = { done: t }; }); Wp.window.WR_CAT.lessons.forEach(c => { L.writing.l[c.id] = { best: 100, n: 99, done: t }; });
    // shortcut: 中高級（u，2026-11-21）的進度不進同步（pg、done.n 最壞約多 200 B，同步預算只剩 799 B、要留 700 B）；syncmerge.js／kids-lock.js 只認 e|i|a，等同步瘦身有空間再加
    const G = Wp.window.GEPT_CATALOG; Object.keys(G).filter(lv => lv !== 'u').forEach(lv => Object.keys(G[lv]).forEach(pt => G[lv][pt].forEach(s => { if (/^[LR]/.test(pt)) L.gept.best[s.id] = { p: 100 }; else if (/^[SW]/.test(pt)) L.gept.task[s.id] = { t }; else for (let i = 0; i < 2; i++) L.gept.mock.push({ id: s.id, t: t + i * 1e6 + s.id.length, lc: 999, ln: 999, rc: 999, rn: 999, L: 120, R: 120, pass: true }); })));
    const MMD = { social: Wp.window.DATA_SOCIAL, science: Wp.window.DATA_SCIENCE };
    // 段考模擬照 mindmap.js mockPairs() 真的配對（直接拿原始碼那個函式來跑，配對規則改了這裡跟著變）
    const mockSrc = /function mockPairs\(\)\{[\s\S]*?return out\.filter\([^\n]*\}/.exec(readN(path.join(root, 'mindmap', 'mindmap.js')))[0];
    let mockN = 0;
    Object.keys(MMD).forEach(k => { const D = MMD[k], us = D.units.map(u => u.id);
      us.forEach(u => { L.exam[k + ':' + u] = { best: 100, last: 100, n: 9, at: t }; });
      new Function('D', 'ALL_UNITS', mockSrc + '\nreturn mockPairs();')(D, D.units.slice()).forEach(g => { mockN++; L.exam[k + ':mock-' + g.map(x => x.id).join('-')] = { best: 100, last: 100, n: 9, at: t }; });
      Object.keys(D.lit || {}).forEach(u => (Array.isArray(D.lit[u]) ? D.lit[u] : []).forEach(s => { L.lit[k + ':' + s.id] = { best: 100, n: 9 }; }));
      Object.keys(D.cards || {}).forEach(u => D.cards[u].forEach(c => { L.cards[k + ':' + c.id] = t; })); });
    ['gw', 'mul', 'frc', 'mx', 'bal'].forEach(u => { L.wordLv[u] = { 1: 999, 2: 999, 3: 999 }; });
    const ZCAT = require(path.join(root, 'chinese', 'data', 'catalog.js')).ALL, ZCAT_READY = require(path.join(root, 'chinese', 'data', 'catalog.js')).READY;   // 2026-12-03 國語閱讀 300 篇（第二批 200 篇還沒寫的也算進最壞）
    ZCAT.forEach(c => { L.zhRead[c.id] = { best: 100, n: 99 }; });
    const CY = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js'));
    CY.idioms.map(c => c.id).concat((CY.readings || []).map(r => r.id), (CY.readings || []).map(r => 'cyu' + String(r.unit).padStart(2, '0')), ['cyall']).forEach(id => { L.zhIdiom[id] = { best: 100, n: 99 }; });   // 2026-12-03 成語 300 則＋30 篇＋30 單元測驗（第二批還沒寫的也算進最壞）
    // 2026-12-03 ⭐ 學會了（第 5 階段）：國語每一題都答對 2 次（<篇>.ok → f 旗標 Nz／Nc／Nr 兩層）＋AI 小課堂 3 課每一題都答對 2 次（kids_lab_ok '<課>|<題>' → Ya1／Ya2）；實驗室關卡次數（數字 key）只留本機
    let zokN = 0, aiN = 0;
    { const Wz = { window: {} }; vm.createContext(Wz);
      // 國語閱讀只載已上線（READY）的檔：第二批作者寫到一半的檔不會弄壞 smoke；沒上線的篇下面當成 8 題算
      [['chinese', 'data'], ['chinese', 'idioms', 'data']].forEach(d => fs.readdirSync(path.join(root, ...d)).filter(f => /^set\d+\.js$/.test(f) && (d.length > 2 ? CY.ready.includes(+f.slice(3, -3)) : ZCAT_READY.includes(+f.slice(3, -3)))).forEach(f => vm.runInContext(readN(path.join(root, ...d, f)), Wz)));
      // 成語 cy161～300、cyr21～30 的每題次數只留本機（syncmerge.js zokSlot 格子外），不算進「回得來」的題數
      const cyLocal = id => (/^cy\d{3}$/.test(id) && +id.slice(2) > 160) || (/^cyr\d\d$/.test(id) && +id.slice(3) > 20);
      const okAll = (o, id, qs) => { const r = o[id] = o[id] || {}; r.ok = {}; qs.forEach(q => { r.ok[q.id] = 2; if (!cyLocal(id)) zokN++; }); };
      Wz.window.DATA_ZH.forEach(a => okAll(L.zhRead, a.id, a.qs));
      ZCAT.filter(c => !L.zhRead[c.id].ok).forEach(c => okAll(L.zhRead, c.id, Array.from({ length: 8 }, (_, i) => ({ id: 'q' + (i + 1) }))));   // 還沒寫的篇：當成 8 題全部答對 2 次（每篇最多 8 題）
      Wz.window.DATA_CY.forEach(c => okAll(L.zhIdiom, c.id, [].concat(c.rq || [], c.pq || [], c.xq || [])));
      Wz.window.DATA_CY_READ.forEach(r => okAll(L.zhIdiom, r.id, r.qs));
      // 2026-12-03 成語第二批還沒上線的（作者寫到一半的檔不載）：每則當成題數上限 r1～5／p1～6／x1～2 全部答對 2 次、每篇素養閱讀 8 題
      const qn = (p, n) => Array.from({ length: n }, (_, i) => ({ id: p + (i + 1) }));
      CY.idioms.filter(c => !(L.zhIdiom[c.id] || {}).ok).forEach(c => okAll(L.zhIdiom, c.id, [].concat(qn('r', 5), qn('p', 6), qn('x', 2))));
      CY.readings.filter(r => !(L.zhIdiom[r.id] || {}).ok).forEach(r => okAll(L.zhIdiom, r.id, qn('q', 8)));
      L.labOk = {}; for (let i = 1; i <= 100; i++) L.labOk[i] = 9;
      ['hallucinate', 'ask-well', 'secrets'].forEach(p => { const G = JSON.parse(/const GAME = (\{.*\});/.exec(readN(path.join(root, 'ai', p + '.html')))[1]); G.rounds.forEach((r, i) => { L.labOk[p + '|' + (r.id || i)] = 2; aiN++; }); G.practice.forEach(r => { L.labOk[p + '|' + r.id] = 2; aiN++; }); }); }
    // 2026-11-21 地理每題答對次數 geoQ（學過 2 次就不算）：18 單元 × 40 題全部答對 2 次（720 題，f 旗標兩層）
    require(path.join(root, 'completion.js')).GEO_UNITS.forEach(([u]) => { for (let i = 1; i <= 30; i++) L.geoQ[u + '-p' + String(i).padStart(2, '0')] = 2; for (let i = 1; i <= 10; i++) L.geoQ[u + '-t' + String(i).padStart(2, '0')] = 2; });
    // 2026-11-24 線對稱 g5a7 每題答對次數（kids_mg.c，學過 2 次就不算）：46 題全部答對 2 次（f 旗標 Ms2；11-26 拿掉 Ms1）；別的單元的 kids_mg 不同步
    { const MGm = require(path.join(root, 'math', 'grade.js')); require(path.join(root, 'math', 'grade', 'g5a7.js')); MGm.bank('g5a7').forEach(q => { L.mg.c[q.id] = 2; }); L.mg.c['g6b6-x0'] = 2; }
    // 2026-11-24 英文閱讀：只同步 p（照順序完成到第幾篇）＝全部 200 篇讀完（pg v 群組 R 一格）
    { const Wr = { window: {} }; vm.createContext(Wr); ['s0', 'a1', 'a2', 'a3', 'a4', 'a5'].forEach(k => vm.runInContext(readN(path.join(root, 'english-reading', 'data', k + '.js')), Wr)); L.er = { p: Wr.window.DATA_ER.length, a: { e001: { n: 2, done: t } }, ok: { 'e001:q1': 2 } }; }
    // 2026-12-03 ⭐ 財商 300 題每一題都答對 2 次（kids_fin_step.ok → f 旗標 Yf<級>1／Yf<級>2）；c／p 半完成狀態只留本機
    let finN = 0;
    { const Fd = { window: {} }; vm.createContext(Fd); fs.readdirSync(path.join(root, 'finance', 'data')).filter(f => /^f[1-4]u[1-6]\.js$/.test(f)).forEach(f => vm.runInContext(readN(path.join(root, 'finance', 'data', f)), Fd));
      L.fin = { f1u1: 'c', f4u5: 'p', ok: {} }; Object.values(Fd.window.FIN_DATA).forEach(u => u.prac.concat(u.exam).forEach(q => { L.fin.ok[q.id] = 9; finN++; })); }
    // 2026-12-04 📚 教科書版本（ke_settings.tbv＋tbn → v 群組 Xb）：5 科都南一、每科改到上限 322 次（',Xb=' 最壞 14 B）
    L.tbv = { rate: 1, tbv: 'nnnnn', tbn: [322, 322, 322, 322, 322] };
    const pg = SM.pgFromLocal(L), back = SM.pgApply(pg, {});
    ok(back.tbv && back.tbv.tbv === 'nnnnn' && back.tbv.tbn.join() === '322,322,322,322,322' && !('rate' in back.tbv) && /(^|,)Xb=/.test(pg.v), 'pg 📚 教科書版本 worst case 回得來、只帶 tbv／tbn: ' + (/(?:^|,)(Xb=[^,]*)/.exec(pg.v) || [])[1]);
    { const fb = (back.fin || {}).ok || {}, fG = (pg.f.match(/(^|,)Yf[1-4][12]=/g) || []).length, one = SM.pgFromLocal({ fin: { ok: { 'f1u1-p01': 1, 'f4u5-t5': 2, 'f1u1-p11': 2, 'f5u1-p01': 2 } } });
      ok(finN === 300 && Object.keys(fb).length === 300 && Object.values(fb).every(v => v === 2) && !('f1u1' in (back.fin || {})) && fG === 8 && !('fin' in SM.pgApply(pg, { fin: L.fin })) && !('fin' in SM.pgApply(pg, { fin: { ok: Object.assign({}, L.fin.ok) } })),
        'pg ⭐ 財商 ' + finN + ' 題全部答對 2 次 → 一題不少回來（' + fG + ' 組；c／p 不進 pg；本機已經有的不重寫）');
      ok(SM.pgApply(one, {}).fin.ok['f1u1-p01'] === 1 && SM.pgApply(one, {}).fin.ok['f4u5-t5'] === 2 && Object.keys(SM.pgApply(one, {}).fin.ok).length === 2, 'pg ⭐ 財商：1 次、2 次各自回來；格子外的題（p11、f5）不進 pg'); }
    pgBytes = SM.bytes({ pg }) - 2;   // ,"pg":{…} 在整份文件裡的大小
    const cnt = { comic: Object.keys(back.comic.seen).length, writing: Object.keys(back.writing.t).length + Object.keys(back.writing.l).length, best: Object.keys(back.gept.best).length, task: Object.keys(back.gept.task).length, mock: back.gept.mock.length,
      exam: Object.keys(back.exam).length, lit: Object.keys(back.lit).length, cards: Object.keys(back.cards).length, zh: Object.keys(back.zhRead).length, cy: Object.keys(back.zhIdiom).length, geoQ: Object.values(back.geoQ).filter(v => v === 2).length, mg: Object.values(back.mg.c).filter(v => v === 2).length, er: back.er && back.er.p, lab: back.lab && Object.values(back.lab.s).filter(v => v === 3).length };
    const labGroups = (pg.f.match(/(^|,)Bs[123]=/g) || []).length, nGroups = (pg.f + ',' + pg.v).split(',').filter(Boolean).length;
    ok(cnt.lab === 100 && labGroups === 3 && !back.lab.best && !back.lab.t && nGroups <= 120 && !('lab' in SM.pgApply(pg, { lab: L.lab })), 'pg lab (機器人實驗室) worst case: 100 levels × 3 stars → Bs1～Bs3 (' + labGroups + ' groups, ' + nGroups + '/120 total), best/t stay local, own pg applied to own local → nothing rewritten');
    ok(cnt.comic === 42 && cnt.writing === 172 && cnt.best === Object.keys(L.gept.best).length && cnt.best >= 120 && cnt.task === Object.keys(L.gept.task).length && cnt.task >= 75 && cnt.mock === SM.PG_MOCK && cnt.exam === Object.keys(L.exam).length && mockN >= 10 && cnt.exam === allUnits.length + mockN && cnt.lit === Object.keys(L.lit).length && cnt.lit >= 160 && cnt.cards === Object.keys(L.cards).length && cnt.cards >= 1000 && cnt.zh === ZCAT.length && ZCAT.length === 300 && cnt.cy === CY.idioms.length + 2 * CY.readings.length + 1 && cnt.cy === 361 && cnt.geoQ === 720 && cnt.mg === 46 && cnt.er === 200,
      'pg worst case keeps every item (only the newest ' + SM.PG_MOCK + ' mock exams): ' + JSON.stringify(cnt));
    ok(same(SM.pgFromLocal(back), pg), 'pg worst case: local → doc → local → doc is stable');
    { const okc = o => Object.values(o || {}).reduce((n, r) => n + Object.values((r && r.ok) || {}).filter(v => v === 2).length, 0), zG = (pg.f.match(/(^|,)N[zcr]\d*=/g) || []).length;   // 2026-12-03 成語第二批 cy101～160 用到 Nc7～Nc9 → 最多 30 組
      const aiBack = Object.keys(back.labOk || {}).filter(k => back.labOk[k] === 2);
      ok(zokN > 1700 && okc(back.zhRead) + okc(back.zhIdiom) === zokN && aiN >= 108 && aiBack.length === aiN && aiBack.every(k => /\|/.test(k)) && zG <= 30 && (pg.f.match(/(^|,)Ya[12]=/g) || []).length === 2,
        'pg ⭐ 國語每題 ' + zokN + ' 題、AI 小課堂 ' + aiN + ' 題全部答對 2 次 → 一題不少回來（國語 ' + zG + ' 組、AI 2 組；實驗室關卡次數不進 pg）');
      // 舊版裝置（11-26 凍結版）不認得 Nz／Nc／Nr／Ya：合併照樣留著（旗標聯集），新版再收到時一題不少；格子外的題（第 81 篇、q9、x5）不進 pg；2026-12-03 第 41～80 篇走新群組 Ny（Nz 不動）
      const OLD = require(path.join(root, 'test', 'fixtures', 'syncmerge-old-1126.js')), viaOld = OLD.mergePg({ f: 'C=1' }, pg), b2 = SM.pgApply(viaOld, {});
      ok(okc(b2.zhRead) + okc(b2.zhIdiom) === zokN && Object.keys(b2.labOk || {}).length === aiN && !SM.pgFromLocal({ zhRead: { 'zh1-81': { ok: { q1: 2 } }, 'zh1-41': { ok: { q9: 2 } } }, zhIdiom: { cy001: { ok: { x5: 2 } } } }).f && /(^|,)Ny12=/.test(pg.f),
        'pg ⭐ 舊版裝置合併過一輪：國語、AI 每題次數都還在；格子外的題只留本機'); }
    projDoc.pg = pg; }
  // 2026-12-02 財商錯題（mk.finance，FINANCE_SPEC §5-1）：題目固定 300 題（20 單元 × 15）→ 最壞＝未畢業 60 題（MAX_FIN，挑題目最長的、w 999）＋其餘 240 題墓碑，算進這份最壞情況
  { const Fd = { window: {} }; vm.createContext(Fd); fs.readdirSync(path.join(root, 'finance', 'data')).filter(f => /^f[1-4]u[1-6]\.js$/.test(f)).forEach(f => vm.runInContext(readN(path.join(root, 'finance', 'data', f)), Fd));
    const FinC = require(path.join(root, 'finance', 'finance.js')), KMf = require(path.join(root, 'kids-mistakes.js'))._core;
    const qs = Object.values(Fd.window.FIN_DATA).reduce((a, u) => a.concat(u.prac, u.exam), []).sort((a, b) => Buffer.byteLength(FinC.mkP(b).s) - Buffer.byteLength(FinC.mkP(a).s));
    const fin = {}; qs.forEach((q, i) => { fin[q.id] = i < KMf.MAX_FIN ? { c: 2, w: 999, t: 1.8e12 + i, u: 1.8e12 + i, p: FinC.mkP(q) } : { d: 1, w: 999, t: 1.8e12 + i, u: 1.8e12 + i }; });
    projDoc.mk = { finance: fin };
    ok(qs.length === 300 && KMf.MAX_FIN === 60 && Object.keys(SM.normalize(projDoc).mk.finance).length === 300, 'mk.finance worst case in the doc: 60 live + 240 tombstones = ' + SM.bytes({ mk: SM.normalize(projDoc).mk }) + ' B'); }
  ok(SM.bytes(SM.normDg(dg6)) <= SM.DG_MAX_BYTES && SM.bytes(SM.normalize(Object.assign({}, projDoc, { dd: {} }))) + SM.DD_MAX <= SM.MAX_BYTES / 4, 'daily stats + goals at their caps fit the budget: ' + (SM.bytes(SM.normalize(Object.assign({}, projDoc, { dd: {} }))) + SM.DD_MAX));
  // 2026-12-03 國語閱讀第二批 200 篇（zhL-26～75）：最佳 %／次數（pg Z）、每題答對次數（pg Nz／Ny）照全部 300 篇算進最壞；
  //   第二批的完成時間 done.zh 只留本機（200 筆約 4.6KB，原寫法最壞會到 130,421 B > 128,000 B），別台靠 pg 最佳 % ≥ 70 補回（zhDoneBack）
  //   → 上傳的樣子 88,963 → 90,251 B（餘裕 37,749 B ≥ 700 B）、原寫法 124,533 → 125,821 B（≤ 128,000 B），上限都沒動
  { const nd = SM.normalize(projDoc).done.zh, Z3 = require(path.join(root, 'chinese', 'data', 'catalog.js')).ALL;
    const back = SM.zhDoneBack(SM.normalize(projDoc).done, projDoc.done, SM.pgApply(projDoc.pg, {}).zhRead).zh;
    ok(Object.keys(nd).length === 100 && Object.keys(nd).every(k => +k.slice(4) <= 25) && Object.keys(SM.normDone(projDoc.done).zh).length === 300 && Z3.every(c => back[c.id]) && Z3.every(c => back[c.id] === projDoc.done.zh[c.id]),
      'zh second batch: done.zh times stay local (doc keeps 100 first-batch ids), writeLocal keeps local times');
    const other = SM.zhDoneBack(SM.normalize(projDoc).done, {}, SM.pgApply(projDoc.pg, {}).zhRead).zh, low = SM.zhDoneBack({}, {}, { 'zh1-30': { best: 69, n: 3 }, 'zh1-31': { best: 70, n: 1 }, 'zh1-05': { best: 100, n: 1 } }).zh;
    ok(Z3.every(c => other[c.id]) && Z3.filter(c => +c.id.slice(4) >= 26).every(c => other[c.id] === 1) && !low['zh1-30'] && low['zh1-31'] === 1 && !low['zh1-05'],
      'zh second batch on another device: pg best ≥ 70 → done (time 1 = unknown); best 69 not done; first batch only from done.zh');
    ok(readN(path.join(root, 'sync.js')).includes('SM.zhDoneBack(d.done || {}, ld(K_DONE, {})'), 'sync.js writeLocal restores second-batch done (zhDoneBack)'); }
  // 2026-12-03 成語第二批 200 則（cy101～cy300、cyr11～cyr30、cyu11～cyu30）：同上，done.cy 只帶第一批＋cyall，第二批時間只留本機、別台靠 pg 最佳 % ≥ 70 補回；
  //   pg 只多一個新群組 Ib（cy201～300 最佳 %／次數）；每題次數 cy101～160／cyr11～20 走原本的 Nc／Nr，cy161～300／cyr21～30 只留本機（群組數不夠，見 syncmerge.js zokSlot）；Nc／Nr／I 格式不動
  { const nc = SM.normalize(projDoc).done.cy, C3 = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')), ids = C3.idioms.map(c => c.id).concat(C3.readings.map(r => r.id), C3.readings.map(r => 'cyu' + String(r.unit).padStart(2, '0')));
    const pgI = SM.pgApply(projDoc.pg, {}).zhIdiom, back = SM.zhDoneBack(SM.normalize(projDoc).done, projDoc.done, {}, pgI).cy, other = SM.zhDoneBack(SM.normalize(projDoc).done, {}, {}, pgI).cy;
    ok(Object.keys(nc).length === 121 && nc.cyall && !nc.cy101 && !nc.cyr11 && !nc.cyu11 && nc.cy100 && nc.cyr10 && nc.cyu10 && ids.every(k => back[k] === projDoc.done.cy[k]) && ids.every(k => other[k]) && ids.filter(k => !/^(cy(0\d\d|100)|cy[ru](0[1-9]|10))$/.test(k)).every(k => other[k] === 1),
      'idioms second batch: done.cy times stay local (doc keeps 121 first-batch ids), writeLocal keeps local times, another device gets them back from pg best ≥ 70');
    const low = SM.zhDoneBack({}, {}, {}, { cy150: { best: 69, n: 3 }, cy250: { best: 70, n: 1 }, cyu12: { best: 90, n: 1 }, cy005: { best: 100, n: 1 } }).cy;
    ok(!low.cy150 && low.cy250 === 1 && low.cyu12 === 1 && !low.cy005, 'idioms second batch: best 69 not done; first batch only from done.cy');
    const one = SM.pgFromLocal({ zhIdiom: { cy101: { ok: { r1: 2, p6: 1 } }, cy160: { ok: { x2: 2 } }, cy161: { ok: { r1: 2 } }, cy300: { best: 88, n: 2, ok: { x2: 2 } }, cyr20: { ok: { q6: 2 } }, cyr21: { best: 90, n: 1, ok: { q1: 2 } }, cyu30: { best: 80, n: 1 }, cy201: { best: 75, n: 1 }, cy200: { best: 60, n: 1 }, cy301: { best: 99, n: 1 } } }), b1 = SM.pgApply(one, {}).zhIdiom;
    ok(/(^|,)Ib=/.test(one.v) && /(^|,)I=/.test(one.v) && !/(^|,)N[ds]/.test(one.f) && b1.cy101.ok.r1 === 2 && b1.cy101.ok.p6 === 1 && b1.cy160.ok.x2 === 2 && b1.cyr20.ok.q6 === 2 && !b1.cy161 && !b1.cy300.ok && b1.cy300.best === 88 && b1.cy300.n === 2 && b1.cyr21.best === 90 && !b1.cyr21.ok && b1.cyu30.best === 80 && b1.cy201.best === 75 && b1.cy200.best === 60 && !b1.cy301,
      'pg 成語第二批：cy201～300 最佳 %（Ib）、cyr／cyu 11～30（Ir／Iu）來回不少；每題次數 cy101～160／cyr～20 照 Nc／Nr，cy161～、cyr21～ 只留本機');
    const OLD = require(path.join(root, 'test', 'fixtures', 'syncmerge-old-1126.js')), b2 = SM.pgApply(OLD.mergePg({ f: 'C=1' }, one), {}).zhIdiom;
    ok(b2.cy101.ok.r1 === 2 && b2.cy300.best === 88 && b2.cy201.best === 75 && b2.cyu30.best === 80, 'pg 成語第二批：舊版裝置（11-26 凍結版）合併過一輪，Ib 照樣留著');
    ok(readN(path.join(root, 'sync.js')).includes('pgB.zhIdiom'), 'sync.js writeLocal restores idiom second-batch done (zhDoneBack 第 4 個參數)'); }
  const projBytes = SM.bytes(SM.normalize(projDoc));
  ok(projBytes <= SM.MAX_BYTES / 4, 'v9 worst case (with daily stats, ' + allUnits.length + ' 個心智圖單元照真目錄) ≤ 1/4 of the 500KB doc: ' + projBytes + ' bytes');
  // 2026-11-17 瘦身（背架構節點 id 省掉單元名、天平刪除墓碑 100 → 50；上限一個都沒放寬）：dd 用上限 DD_MAX 算，最壞情況 127,544 → 124,016 B，空出約 4KB 給以後的新功能
  // 2026-11-26 起量「上傳的樣子」（packDoc，跟英文那邊一致）：mm、mmBlanks、eq、scratch、done.mg／geo 上傳時壓進 pk；預算規則（MAX_BYTES/4、餘裕 ≥700 B）不變
  const worstDoc = SM.normalize(Object.assign({}, projDoc, { dd: {} })), worstPlain = SM.bytes(worstDoc) + SM.DD_MAX, worstWire = SM.packDoc(worstDoc, null, 0);
  const worstCap = SM.bytes(worstWire) + SM.DD_MAX;
  // 2026-11-19 加 pg 之後：124,016 B ＋ pg 最壞（約 2.7KB）；仍 ≤ MAX_BYTES/4（上限沒放寬）
  // 2026-11-21 pg 多了地理每題答對次數（geoQ，720 題兩層旗標）：用掉剩下 1,117 B 裡的約 330 B（家長同意可以用這 1,117 B），留至少 700 B 給以後
  // 2026-11-24 pg 多了線對稱 g5a7 每題答對次數（kids_mg，46 題兩層旗標 Ms1／Ms2）：127,251 → 127,285 B（+34 B），餘裕 749 → 715 B，仍 ≥ 700 B
  // 2026-11-24 pg 多了英文閱讀進度 p（v 群組 R 一格，200 篇＝',R=5l' 5 B）：餘裕 715 → 710 B，仍 ≥ 700 B（不用 40 B 的位元圖）
  // 2026-11-26 線對稱拿掉 Ms1（答對 1 次只影響抽題順序，用本機的）：127,290 → 127,273 B，餘裕 710 → 727 B
  // 2026-11-26 dg 多第 12 欄「英文閱讀」（3 筆最長 133 → 139 B）：餘裕 727 → 721 B，仍 ≥ 700 B
  // 2026-11-26 帳算對（上限、規則都沒動）：拿掉 3 個虛構六下單元（−11,597 B）、done 11 節照真目錄塞滿（+8,056 B）、段考模擬照 mockPairs() 14 份（−244 B）
  //   → 127,279 → 123,494 B，餘裕 721 → 4,506 B
  // 2026-11-26 mmBlanks.q、lastShown 不同步（只留本機；上面 fillUnit 照樣塞，確認 normalize 會丟掉）：123,494 → 95,807 B，餘裕 4,506 → 32,193 B
  ok(worstCap - pgBytes <= 124100 && worstCap <= SM.MAX_BYTES / 4 - 700, 'worst case at caps (2026-11-17 trim + 2026-11-19 pg + 2026-11-21 geoQ + 2026-11-24 g5a7 mg + english-reading p, pg ' + pgBytes + ' B): ' + worstCap + ' B, headroom ' + (SM.MAX_BYTES / 4 - worstCap) + ' B (126,883 B / 1,117 B before geoQ)');
  // 2026-12-03 pg 多了 ⭐ 財商每題答對次數（kids_fin_step.ok → Yf<級>1／2，300 題兩層全滿）：88,795 → 88,963 B（+168 B），餘裕 39,205 → 39,037 B，仍 ≥ 700 B
  // 2026-12-03 成語第二批 200 則（cy101～300、cyr／cyu 11～30，全部 300 則照最壞算、還沒寫的也算）：done.cy 第二批時間只留本機（docDone，文件 done.cy 仍 121 筆 2,663 B）、
  //   pg 多 Ib 一組＋I／Ir／Iu 多的格子＋cy101～160 每題次數（Nc6～Nc9）；cy161～300／cyr21～30 每題次數只留本機（pg f＋v 群組 116／120）
  //   → 上傳的樣子（含國語第二批）90,251 → 91,315 B（餘裕 36,685 B ≥ 700 B）、原寫法 125,821 → 126,624 B（≤ 128,000 B），上限都沒動
  // 2026-12-03 🎓 國一數學 done.mg 52 格＋done.n g7a／g7b（上面 J1 math 那段）：上傳的樣子 91,313 → 91,698 B（+385 B，餘裕 36,302 B ≥ 700 B）、
  //   原寫法 126,883 → 127,564 B（+681 B，≤ 128,000 B，只剩 436 B → 國一英文 done.tb 進非英文這份前要先處理）；上限都沒動
  // 2026-12-04 pg 多了 📚 教科書版本（v 群組 Xb，5 格最壞 14 B）：上傳的樣子 91,698 → 91,712 B（餘裕 36,288 B）、原寫法 127,564 → 127,578 B（剩 422 B）；上限都沒動
  // 2026-12-02 pg 多了機器人實驗室 kids_lab.s（Bs1～Bs3，100 關全 3 星）：60,237 → 60,312 B（+75 B），餘裕 67,763 → 67,688 B，仍 ≥ 700 B
  // 2026-11-26 pk（上傳壓縮）：95,807 → 60,237 B，餘裕 32,193 → 67,763 B。最壞情況整份 packDoc → JSON → normalize 逐值相同；
  //   過渡期（14 天內看到舊版寫過）原寫法也寫一份＝兩種加起來（只在整份 ≤ MAX_BYTES 時才寫，放不下就只寫壓縮的）
  const dualCap = SM.bytes(SM.packDoc(worstDoc, { mm: { x: {} } }, 1.8e12)) + SM.DD_MAX;
  // 2026-12-08c 財商錯題上傳只帶 id＋單元（題目字 p.s 照 id 從題庫補回，mistakes-hub finP）：逐值比對時財商未畢業那幾筆不比 p.s
  const finBare = d => { const o = JSON.parse(JSON.stringify(d)), f = (o.mk || {}).finance || {}; Object.keys(f).forEach(k => { if (!f[k].d && f[k].p) delete f[k].p.s; }); return o; };
  ok(same(finBare(SM.normalize(JSON.parse(JSON.stringify(worstWire)))), finBare(worstDoc)) && Object.values(worstWire.mk.finance || {}).every(r => r.d || (r.p && r.p.u && !('s' in r.p))) && !Object.keys(worstWire.mmBlanks).length && !Object.keys(worstWire.mm).length && !('eq' in worstWire) && !Object.keys(worstWire.scratch).length && dualCap > worstPlain && dualCap <= SM.MAX_BYTES,
    'worst case wire (pk) round trip: every value back; nothing left in the old fields; transition (both forms) ' + dualCap + ' B ≤ MAX_BYTES');
  console.log('sync worst case (non-English): ' + worstCap + ' B, headroom ' + (SM.MAX_BYTES / 4 - worstCap) + ' B (must stay ≥ 700 B)；原寫法 ' + worstPlain + ' B（剩 ' + (SM.MAX_BYTES / 4 - worstPlain) + ' B）；過渡期兩種都寫 ' + dualCap + ' B；其中國一數學 +' + j1Wire + ' B（原寫法 +' + j1Plain + ' B，上限 1,500 B）');
  // 2026-12-03 國中分區（JH_CHINESE_SPEC §4-6、§7-5；JH-S）：原寫法上限 MAX_BYTES/4 硬斷言（不放寬）；主文件 +0 B（國中項目進分區時一筆都不留在主文件）；
  //   每份分區最壞 ≤ 38,000 B（餘裕 ≥ 10,000 B）且 ≤ JH_PART_MAX 48,000 B。jen 用國一真單元＋段考模擬、國二 tb 照國一 id 換 g8 估；
  //   錯題用真的上限（normPart 擠到 mkLive／mkDel）量；d 一律用正式 codec 實算：jzh＝JC.worst(catalog)、jso＝SO.worst()（1,719 題全 2＋154 完成）、jsc＝SC.worst()（41 節全滿）、
  //   jen＝國二題目 ke（EN，主對話 12-03 定）：國一真題 id（載 textbook-g7*）照 j2-english.test.js 的投影換成國二 12 單元 × 421 題，亂數狀態（比全 2 難壓＝更大）
  //   過渡期：各分區的 d 舊版看不到、絕不進主文件；舊版寫回主文件的＝它本機的國中錯題、tb（下面 zhMk／soMk／scMk、tb）＋國二 ke（照壓縮的 ke 算，所有舊版都壓 ke）
  // 2026-12-08c 預算照 wire 算（有保險）：14 天內看過舊裝置 → 照原寫法 128,000 B 算，放不下就不替舊裝置寫原寫法那份；都沒看過 → 照上傳的樣子算
  const bOld = SM.budget(worstDoc, { mm: { x: {} } }, 1.8e12), bNew = SM.budget(worstDoc, null, 0);
  ok(SM.BUDGET === SM.MAX_BYTES / 4 && (worstPlain <= SM.BUDGET || !Object.keys(SM.packDoc(worstDoc, { mm: { x: {} } }, 1.8e12).mm).length) && bOld.form === 'plain' && bNew.form === 'wire' && bNew.ok && bNew.bytes + SM.DD_MAX <= SM.BUDGET - 700,
    'non-English 預算（128,000 B 不放寬）：有舊裝置照原寫法 ' + (bOld.bytes + SM.DD_MAX) + ' B、放不下就不寫原寫法那份；沒有舊裝置照 wire ' + (bNew.bytes + SM.DD_MAX) + ' B');
  // 2026-12-08c A：全部科目錯題塞滿（test/mk-worst.js；12-07c 只算財商）＝原寫法 4,047,827 B／wire 4,012,451 B（超過 kids-sync 1,048,576 B）
  //   → 錯題同步上限（Yoda 12-08）：每科只傳最新 300 題沒畢業的、墓碑 ≤ 300、上傳 ≥ 900 KB 再少傳最舊的；本機一筆不少（整份同步 3 輪 → test/sync-mkcap.test.js ⑥）
  { const mkAll = require(path.join(root, 'test', 'mk-worst.js'))(root, { capWorst: true }).mk, docA = SM.normalize(Object.assign({}, worstDoc, { mk: mkAll })), outA = SM.packDoc(docA, null, 0);
    const liveOf = m => Object.keys(m).map(s => Object.keys(m[s]).filter(k => !m[s][k].d).length), wireA = SM.bytes(outA) + SM.DD_MAX, plainA = SM.bytes(Object.assign({}, docA, { mk: outA.mk })) + SM.DD_MAX;
    ok(wireA < SM.UP_MAX && liveOf(outA.mk).every(n => n <= SM.MK_UP) && Object.values(outA.mk).every(b => Object.keys(b).filter(k => b[k].d).length <= 300) && SM.canon(docA.mk) === SM.canon(SM.normalize({ mk: mkAll }).mk),
      'A 全部科目錯題塞滿：上傳的樣子 ' + wireA + ' B < 900 KB、每科 ≤ 300 題、本機那份一筆不少');
    console.log('sync worst case A（全部科目錯題）：原寫法 ' + plainA + ' B、wire ' + wireA + ' B（12-08c 前 4,047,827／4,012,451 B）'); }
  // 2026-12-11a 卡關跨裝置：du（最近 14 天練了哪些單元／組，最壞 15 天 × 134 格全滿）＋錯題 b（每題都帶 3 位數的 b）；上限都沒動
  //   審查 A2：非英文那份的財商未畢業錯題也帶 b（同下面 A 的 998）一起量；原寫法超過 BUDGET 時照實記，runtime 由 12-08c 保險接住（有舊裝置也不替它寫原寫法那份），上限不動
  { const now = Date.now(), all = {}; for (let k = -1; k < 14; k++) all[SM.ddDay(now - k * 864e5)] = 'v'.repeat(27);
    const finB = JSON.parse(JSON.stringify(worstDoc.mk.finance)); Object.values(finB).forEach(e => { if (!e.d) e.b = 998; });
    const du = SM.normDu(all, now), duB = SM.bytes({ du }) - 2, docN = SM.normalize(Object.assign({}, worstDoc, { du, mk: Object.assign({}, worstDoc.mk, { finance: finB }) })), wireN = SM.bytes(SM.packDoc(docN, null, 0)) + SM.DD_MAX, plainN = SM.bytes(docN) + SM.DD_MAX;
    //   runtime 的 budget／packDoc 量的是帶著 dd 的真文件 → 這裡也放封頂的 dd（maxDoc.dd，整理後 ≤ DD_MAX）再問
    const docNd = SM.normalize(Object.assign({}, docN, { dd: maxDoc.dd })), oldN = SM.packDoc(docNd, { mm: { x: {} } }, 1.8e12), bOldN = SM.budget(docNd, { mm: { x: {} } }, 1.8e12);
    //   plainN 的 dd 照 DD_MAX 上限算（保守的上界）→ ≥ runtime 真量的；超過 BUDGET 不是錯：runtime 照 budget().ok 決定寫不寫原寫法那份（超過就不寫，sync-mkcap ⑤ 驗過）
    ok(Object.values(docN.mk.finance).filter(e => !e.d).every(e => e.b === 998) && bOldN.form === 'plain' && plainN >= bOldN.bytes && (plainN <= SM.BUDGET || bOldN.bytes <= SM.BUDGET || !Object.keys(oldN.mm).length) && (Object.keys(oldN.mm).length > 0) === bOldN.ok,
      '12-11a 財商錯題帶 b：非英文原寫法（dd 照上限 ' + SM.DD_MAX + ' B 算）' + plainN + ' B' + (plainN > SM.BUDGET ? ' > BUDGET 128,000' : ' ≤ BUDGET') + '；帶封頂 dd 的真文件 runtime 量 ' + bOldN.bytes + ' B → ' + (bOldN.ok ? '有舊裝置照樣寫原寫法那份' : '有舊裝置也不寫原寫法那份（12-08c 保險）') + '；packDoc＝budget().ok');
    const mkB = require(path.join(root, 'test', 'mk-worst.js'))(root, { capWorst: true, b: true }).mk, docB = SM.normalize(Object.assign({}, worstDoc, { mk: mkB, du })), outB = SM.packDoc(docB, null, 0), wireB = SM.bytes(outB) + SM.DD_MAX, plainB = SM.bytes(Object.assign({}, docB, { mk: outB.mk })) + SM.DD_MAX;
    ok(Object.keys(du).length === 15 && duB <= 700 && wireN <= SM.BUDGET - 700 && wireB < SM.UP_MAX && Object.values(outB.mk).every(bk => Object.values(bk).every(e => e.d || e.b === 998)) && outB.du && SM.canon(outB.du) === SM.canon(du),
      '12-11a du ' + duB + ' B ＋ 錯題 b：非英文 wire ' + wireN + ' B ≤ BUDGET − 700；全部科目錯題（都帶 b）＋du wire ' + wireB + ' B < 900 KB（upFit 照樣保護）');
    console.log('sync worst case 12-11a：du ' + duB + ' B；非英文 wire ' + wireN + ' B、原寫法 ' + plainN + ' B（BUDGET 128,000；超過時不替 11-26 以前的舊版多寫原寫法，12-08c 保險）；A＋b＋du 原寫法 ' + plainB + ' B、wire ' + wireB + ' B'); }
  { const G7 = require(path.join(root, 'data', 'textbook-g7.js')), REC = { best: 100, last: 100, at: 1.8e12 }, tb = {};
    G7.UNITS.map(u => u.id).concat(G7.MOCKS.map(m => m.id)).forEach(id => { tb[id] = REC; tb[id.replace('-g7', '-g8')] = REC; });
    const zh30 = '題'.repeat(30), ans10 = '答'.repeat(10), mkW = (n, pre, d0, p) => { const o = {}; for (let i = 0; i < n; i++) o[pre + String(i).padStart(3, '0')] = d0 ? { d: 1, w: 99, t: 1.8e12 + i, u: 1.8e12 + i } : { c: 2, w: 99, t: 1.8e12 + i, u: 1.8e12 + i, p }; return o; };
    const zhMk = Object.assign(mkW(100, 'jc:hl-g7a-u10:c', 0, { s: zh30, a: ans10, ty: 'mc' }), mkW(300, 'jc:kh-g8b-z3:d', 1));
    const soMk = Object.assign(mkW(260, 's9:u12-q', 0, { s: '社'.repeat(12), a: '答'.repeat(4) }), mkW(300, 's8:u12-d', 1));
    const scMk = Object.assign(mkW(SM.JH_PARTS.jsc.mkLive, 'g7a21|q|g7a21-q', 0, { u: 'g7a21', k: 'q', s: '自'.repeat(40), a: '答'.repeat(10), e: 'read', b: '七上' }), mkW(SM.JH_PARTS.jsc.mkDel, 'g7b20|w|n', 1));   // G7_SCIENCE_SPEC §7-3：題幹 40 字、正解 10 字；筆數直接讀 JH_PARTS.jsc（規格 60＋150），模擬與程式不會分家
    const all = SM.normalize(Object.assign({}, worstDoc, { done: Object.assign({}, worstDoc.done, { tb: Object.assign({}, worstDoc.done.tb, tb) }), mk: Object.assign({}, worstDoc.mk, { chinese: Object.assign({}, worstDoc.mk.chinese, zhMk), social: Object.assign({}, worstDoc.mk.social, soMk), science: Object.assign({}, worstDoc.mk.science, scMk) }) }));
    // 國二題目 ke：國一真題 id → 國二單元（同 j2-english.test.js ④ 的投影）
    const g7w = { DATA_WORDS: W, DATA_TEXTBOOK: [] }; g7w.window = g7w; vm.createContext(g7w);
    ['textbook-g7', 'textbook-g7-words-a', 'textbook-g7-words-b', 'textbook-g7-a1', 'textbook-g7-a2', 'textbook-g7-a3', 'textbook-g7-b1', 'textbook-g7-b2', 'textbook-g7-b3', 'textbook-g7-listen'].forEach(n => vm.runInContext(readN(path.join(root, 'data', n + '.js')), g7w, { filename: n + '.js' }));
    const g7ids = new KE.Engine({ words: [], phrases: [], roots: [], grammar: [], patterns: [], textbook: g7w.DATA_TEXTBOOK }).meta.map(m => m.id).filter(q => /^tb:en-g7[ab]-/.test(q)), g7u = g7w.G7.UNITS.filter(u => /^en-g7[ab]-u\d$/.test(u.id));
    const g8u = ['a', 'b'].flatMap(b => [1, 2, 3, 4, 5, 6].map(n => 'en-g8' + b + '-u' + n)), proj = g8u.flatMap((u, j) => { const src = g7ids.filter(q => q.startsWith('tb:' + g7u[j + 1].id + ':')), st = src.length / 421; return Array.from({ length: 421 }, (_, i) => src[Math.floor(i * st)].replace(g7u[j + 1].id, u)); });
    let sd = 20261203; const rnd = () => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return sd / 0x7fffffff; }, g8agg = {}, g8l = {};
    proj.forEach(q => { const c = Math.floor(rnd() * 3); g8agg[q] = c === 2 ? { n: 99, k: 99, fc: 1.8e12 } : c === 1 ? { n: 9, k: 1, fc: 1.8e12 } : { n: 5, k: 0 }; });
    g8u.forEach(u => { g8l['tb:' + u] = { at: new Date(1.77e12 + Math.floor(rnd() * 6e10)).toISOString(), score: (1 + Math.floor(rnd() * 15)) + '/15' }; });
    // 2026-12-04 jen rev 2（三座年級島）：國一、國二新文法主題、字根（g7a-…g8b-）的 ke 進 jen d.xa／xl。題庫裡已經有的真項目照算，不夠的照 grammar-roots §3-3 補到 21 主題＋12 字根：
    //   文法照 past 的題號換 id（g:past:… → g:g8b-x<i>:…）、字根照 un- 換（r:un:… → r:g8a-x<i>:…、例字 r:unhappy:… → r:g8a-unhappy<i>:…）；亂數另一條（上面國二 tb 的數字不變）
    const GX = SM.JH_PARTS.jen.codec.gx, xIds = E.meta.map(m => m.id).filter(GX), xItems = new Set(xIds.map(q => E.itemOfQ(q)).filter(Boolean));
    const xTop = [...xItems].filter(k => /^grammar:/.test(k)).length, xRoot = [...xItems].filter(k => /^root:/.test(k)).length, tplG = E.meta.map(m => m.id).filter(q => /^g:past:/.test(q)), tplR = E.meta.map(m => m.id).filter(q => E.itemOfQ(q) === 'root:un');
    for (let i = 0; i < Math.max(0, 21 - xTop); i++) { const t = 'g' + (i < 2 ? 7 : 8) + (i % 2 ? 'b' : 'a') + '-x' + i; tplG.forEach(q => xIds.push(q.replace(/^g:past:/, 'g:' + t + ':'))); xItems.add('grammar:' + t); }
    for (let i = 0; i < Math.max(0, 12 - xRoot); i++) { const t = (i < 4 ? 'g7b' : 'g8b') + '-x' + i; tplR.forEach(q => xIds.push(/^r:un:/.test(q) ? q.replace(/^r:un:/, 'r:' + t + ':') : q.replace(/^r:([-a-z0-9]+):/, 'r:' + t.slice(0, 4) + '$1' + i + ':'))); xItems.add('root:' + t); }
    let sx = 20261204; const rx = () => { sx = (sx * 1103515245 + 12345) & 0x7fffffff; return sx / 0x7fffffff; };
    xIds.forEach(q => { const c = Math.floor(rx() * 3); g8agg[q] = c === 2 ? { n: 99, k: 99, fc: 1.8e12 } : c === 1 ? { n: 9, k: 1, fc: 1.8e12 } : { n: 5, k: 0 }; });
    xItems.forEach(k => { g8l[k] = { at: new Date(1.77e12 + Math.floor(rx() * 6e10)).toISOString(), score: (1 + Math.floor(rx() * 15)) + '/15' }; });
    ok(tplG.length >= 90 && tplR.length >= 9 && xIds.every(GX) && [...xItems].every(GX) && xItems.size >= 33, 'jen rev 2 worst inputs: ' + xIds.length + ' 題、' + xItems.size + ' 項（真項目 ' + xTop + ' 主題＋' + xRoot + ' 字根，其餘照 past ' + tplG.length + ' 題／un- ' + tplR.length + ' 題模擬）');
    const ZC = SM.JH_PARTS.jzh.codec, ZCAT = require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js')), zhD = ZC.worst(ZCAT), soD = SM.JH_PARTS.jso.codec.worst(), scD = SM.JH_PARTS.jsc.codec.worst();
    const sp = SM.splitJH(SM.normalize(Object.assign({}, all, { agg: g8agg, learned: g8l })), ['jzh', 'jen', 'jso', 'jsc']), sz = {};
    sp.parts.jzh = SM.normPart({ mk: all.mk, d: zhD }, 'jzh');   // 跟 sync.js readJH 一樣：錯題照 id 切＋kids_jh_<科碼> 經 codec（d 只在分區）
    sp.parts.jso = SM.normPart({ mk: all.mk, d: soD }, 'jso'); sp.parts.jsc = SM.normPart({ mk: all.mk, d: scD }, 'jsc');
    // jma（2026-12-23 國二起數學）：37 單元＋4 冊總複習全滿、題庫裡最長的 60 題錯題＋150 墓碑；另外驗：150 個滿了以後，分區裡那 60 題就地畢業、同一次又有 60 題新的 → 總筆數還是 210、比較小
    { const MGj = require(path.join(root, 'math', 'grade.js')), ids = ['j2', 'j3'].flatMap(j => require(path.join(root, 'grades', j + '-math.js')).books.flatMap(b => b.units.map(u => u[0])));
      ids.forEach(u => require(path.join(root, 'math', 'grade', u + '.js')));
      const es = ids.flatMap(u => MGj.bank(u)).map((q, i) => { const m = MGj.mkEntry(q, 'e'.repeat(8)); return [m.id, { c: 2, w: 99, b: 98, t: 1.8e12, u: 1.8e12, p: m.p }]; }).sort((a, b) => SM.bytes(b) - SM.bytes(a)), mk = {};
      es.slice(0, SM.JH_PARTS.jma.mkLive).forEach(([k, e]) => { mk[k] = e; }); es.slice(-SM.JH_PARTS.jma.mkDel).forEach(([k]) => { mk[k] = { d: 1, w: 99, t: 1.8e12, u: 1.8e12 }; });
      const R0 = {}, L0 = {};
      Object.keys(mk).forEach(k => { if (mk[k].d) R0[k] = mk[k]; else L0[k] = mk[k]; }); es.slice(60, 120).forEach(([k, e]) => { R0[k] = Object.assign({}, e, { t: 1.7e12, u: 1.7e12 }); L0[k] = { d: 1, w: 99, t: 1.8e12, u: 1.8e12 }; });
      const grad = SM.mergePart(SM.normPart({ done: jmaDone, mk: { math: R0 } }, 'jma'), { mk: { math: L0 } }, 'jma', { math: R0 }); sp.parts.jma = SM.normPart({ done: jmaDone, mk: { math: mk } }, 'jma');
      ok(Object.keys(grad.mk.math).length === 210 && SM.bytes(grad) <= SM.bytes(sp.parts.jma) && Object.keys(sp.parts.jma.mk.math).length === 210 && Object.values(sp.parts.jma.mk.math).filter(e => e.d).length === 150 && Object.keys(sp.parts.jma.done.mg).length === 37 * 2 + 4 && Object.keys(sp.parts.jma.done.n).length === 4, 'jma worst inputs: 78 格完成＋4 冊次數＋mk 60＋150'); }
    ['jzh', 'jen', 'jso', 'jsc', 'jma'].forEach(P => { sz[P] = SM.bytes(sp.parts[P]); });
    const g8B = SM.bytes(sp.parts.jen.d), g8back = SM.JH_PARTS.jen.codec.unpack(sp.parts.jen.d).agg;
    ok(SM.JH_PARTS.jzh.on && SM.canon(sp.parts.jzh.d) === SM.canon(zhD) && Object.keys(zhD).length === ZCAT.books.length && !('d' in SM.normalize(Object.assign({}, all, { d: zhD }))) && sz.jzh <= 38000 && sz.jzh <= SM.JH_PART_MAX,
      'jzh (on) worst with the real codec: d ' + SM.bytes(zhD) + ' B（' + Object.keys(zhD).length + ' 冊，規格估 2,300）＋mk 60＋150 ＝ ' + sz.jzh + ' B ≤ 38,000 B；d never in main');
    ok(SM.JH_PARTS.jso.on && SM.canon(sp.parts.jso.d) === SM.canon(soD) && Object.keys(soD.done).length === 154 + 74 && sz.jso <= 38000 && sz.jso <= SM.JH_PART_MAX, 'jso (on) worst with the real codec SO: d ' + SM.bytes(soD) + ' B（154 完成＋37 單元 kids-lock n／b 各 99＋1,719 題全 2；規格估 3,000）＋mk 150＋150 ＝ ' + sz.jso + ' B ≤ 38,000 B（S0 估 32,738）');
    ok(SM.JH_PARTS.jsc.on && SM.canon(sp.parts.jsc.d) === SM.canon(scD) && scD.s7a.split('|').length === 21 && scD.s7b.split('|').length === 20 && sz.jsc <= 38000 && sz.jsc <= SM.JH_PART_MAX, 'jsc (on) worst with the real codec SC: d ' + SM.bytes(scD) + ' B（41 節全滿；規格估 2,285）＋mk 60＋150 ＝ ' + sz.jsc + ' B ≤ 38,000 B（規格估 29,295）');
    const xB = SM.bytes({ xa: sp.parts.jen.d.xa, xl: sp.parts.jen.d.xl }), g8L = SM.JH_PARTS.jen.codec.unpack(sp.parts.jen.d).learned;
    ok(proj.length === 5052 && Object.keys(g8back).length === 5052 + xIds.length && Object.keys(g8back).every(q => Math.min(2, g8agg[q].k) === g8back[q].k) && SM.canon(g8L) === SM.canon(g8l) && sp.parts.jen.d.xa && sp.parts.jen.d.xl && sz.jen <= 38000 && sz.jen <= SM.JH_PART_MAX,
      'jen worst (rev 2): tb ' + Object.keys(sp.parts.jen.done.tb).length + ' 筆＋國二目標 ' + proj.length + ' 題 ke＋新文法字根 ' + xIds.length + ' 題／' + xItems.size + ' 項（d ' + g8B + ' B，其中 xa／xl ' + xB + ' B；每題狀態、每個學會一個不少）＝ ' + sz.jen + ' B ≤ 38,000 B（rev 1 21,264 B；grammar-roots §3-3 估 ≈27,442）');
    //   2026-12-23 放不下分區的錯題留在主文件（以前只留本機）：沒超過分區上限時主文件 +0 B；超過時多的照每科 300 題上限留著
    const fitMk = {}; [['jzh', 'chinese'], ['jso', 'social'], ['jsc', 'science']].forEach(([P, sub]) => { fitMk[sub] = Object.assign({}, worstDoc.mk[sub], sp.parts[P].mk[sub]); });
    const fit = SM.splitJH(SM.normalize(Object.assign({}, all, { agg: g8agg, learned: g8l, mk: Object.assign({}, all.mk, fitMk) })), ['jzh', 'jen', 'jso', 'jsc']).main, liveN = b => Object.values(b || {}).filter(e => !e.d).length;
    ok(SM.bytes(fit) === SM.bytes(worstDoc) && SM.bytes(SM.packDoc(fit, null, 0)) === SM.bytes(worstWire) && !Object.keys(fit.agg).length && !Object.keys(fit.learned).length, 'main doc +0 B once 國中 items move to their parts, G8 ke main +0 B (原寫法 ' + SM.bytes(fit) + ' B、上傳的樣子 ' + SM.bytes(SM.packDoc(fit, null, 0)) + ' B, same as before)');
    ok(liveN(sp.main.mk.chinese) === liveN(all.mk.chinese) - 60 && liveN(sp.main.mk.social) === liveN(all.mk.social) - 150 && ['chinese', 'social', 'science'].every(x => liveN(sp.main.mk[x]) <= SM.MK_UP), '國中錯題超過分區上限：多的留在主文件（國文 ' + liveN(sp.main.mk.chinese) + '、社會 ' + liveN(sp.main.mk.social) + ' 題，每科 ≤ 300），雲端一題不少');
    const cnt = (P, s) => [Object.values(sp.parts[P].mk[s]).filter(e => !e.d).length, Object.values(sp.parts[P].mk[s]).filter(e => e.d).length].join('+');
    ok(Object.keys(sp.parts.jen.done.tb).length === 2 * (G7.UNITS.length + G7.MOCKS.length) && cnt('jzh', 'chinese') === '60+150' && cnt('jso', 'social') === SM.JH_PARTS.jso.mkLive + '+150' && cnt('jsc', 'science') === '60+150',
      'part worst cases at caps: jen ' + Object.keys(sp.parts.jen.done.tb).length + ' tb；jzh 60＋150；jso ' + SM.JH_PARTS.jso.mkLive + '＋150（mkLive 200 → 150：200 筆實算 39,388 B 超過 38,000）；jsc 60＋150');
    ok(Object.keys(sz).every(P => sz[P] <= 38000 && sz[P] <= SM.JH_PART_MAX), 'each JH part worst ≤ 38,000 B (and ≤ JH_PART_MAX ' + SM.JH_PART_MAX + '): ' + Object.keys(sz).map(P => P + ' ' + sz[P] + ' B').join('、'));
    // 過渡期（舊版裝置把全部國中項目寫回主文件）：主文件原寫法含全部分區的錯題與 tb＋國二 ke（壓縮的）；英文最壞在下一段加上去後硬斷言 ≤ MAX_BYTES
    var JH_TRANS_MAIN = SM.bytes(all) + SM.DD_MAX + g8B + (jhmPlain - j1Plain);   // var：下一段（英文最壞）要用
    console.log('JH parts worst: ' + Object.keys(sz).map(P => P + ' ' + sz[P] + ' B').join('、') + '（d 全部用正式 codec 實算）；過渡期主文件原寫法 ' + JH_TRANS_MAIN + ' B（含國二 ke ' + g8B + ' B）'); }
  const sec = SM.normalize(maxDoc), secBytes = SM.bytes(sec);
  // 2026-11-02 五下上線塞滿約 156KB 超過 1/4 → v7 壓成字串（114,868 B，六下必超）→ v8 只同步答過的、封頂、熟練旗標
  ok(secBytes <= SM.MAX_BYTES / 4 && Object.keys(sec.eq.del).length === SM.MAX_EQ_DEL && SM.MAX_EQ_DEL === 50 && Object.values(sec.mmBlanks).every(u => !Object.keys(u.a).some(k => /^rel:/.test(k)) && Object.values(u.w).every(r => r === '99,99,0,')), 'v3 sections at maximum leave ≥3/4 of the 500KB doc for English answers: ' + secBytes + ' bytes');
  const bigAll = SM.compact(Object.assign({}, maxDoc, { log: big.log.concat(big.log.map(e => Object.assign({}, e, { t: e.t + 1e7, a: e.a + '-again' }))) }));
  ok(SM.bytes(SM.packDoc(bigAll, null, 0)) <= SM.MAX_BYTES && same(bigAll.mm, sec.mm) && same(bigAll.mmBlanks, sec.mmBlanks) && same(bigAll.eq, sec.eq) && same(bigAll.dd, sec.dd) && SM.bytes(sec.dd) <= SM.DD_MAX, 'compact keeps doc ≤ 500KB (≪ 1MB server limit) by folding old English answers, v3 sections untouched: ' + SM.bytes(SM.packDoc(bigAll, null, 0)));
  console.log('sync v9 doc size: sections max ' + secBytes + ' B (真目錄全部塞滿 ' + projBytes + ' B；dd 用上限算 ' + worstCap + ' B，其中 pg ' + pgBytes + ' B，剩 ' + (SM.MAX_BYTES / 4 - worstCap) + ' B); 18000 answers + sections after compact ' + SM.bytes(SM.packDoc(bigAll, null, 0)) + ' B（上傳的樣子）');
}

// ---- 2026-11-23 英文全部學會的最壞情況（agg／learned 上傳時壓進 ke；上限一個都沒放寬）----
// 題數用真的題庫算：單字＝實際字數（11-23 接上 words-8 後不再用 2,900 估；要估更多字時把 WORDS 調大，不夠的用亂數字母當新字），片語、字根、文法、句型、課本＝現在全部。
//   每一題都答過、狀態亂數（答過沒對／1 次／2 次以上，亂數比全部 2 次更難壓＝更大）；每一項都學會（時間亂數到毫秒、分數 n/15）；
//   英文錯題 300 題沒畢業＋300 筆墓碑（墓碑上限）；作答紀錄 log 剩 50 筆（compact 的下限，每筆答案 120 字）。
// 算式：非英文欄位上限 MAX_BYTES/4（128,000 B）＋英文最壞（ke＋錯題＋log）≤ MAX_BYTES × 80%（409,600 B，留 20% 餘裕）
{
  const SMk = require(path.join(root, 'syncmerge.js'));
  let seed = 20261123; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const ids = E.meta.map(m => m.id), items = new Set(ids.map(q => E.itemOfQ(q))), key0 = E.itemOfQ(ids.find(q => q.indexOf('w:') === 0)).slice(5);
  const wq = ids.filter(q => q.indexOf('w:' + key0 + ':') === 0).map(q => q.slice(3 + key0.length)), WORDS = W.length, addW = Math.max(0, WORDS - W.length);
  for (let i = 0; i < addW; i++) { let k = ''; for (let j = 3 + Math.floor(rnd() * 8); j > 0; j--) k += String.fromCharCode(97 + Math.floor(rnd() * 26)); k += i.toString(36); wq.forEach(s => ids.push('w:' + k + ':' + s)); items.add('word:' + k); }
  const T0 = Date.UTC(2026, 0, 1), agg = {}, learned = {}, mistakes = {};
  ids.forEach(q => { const c = Math.floor(rnd() * 3); agg[q] = c === 2 ? { n: 99, k: 99, fc: T0 } : c === 1 ? { n: 9, k: 1, fc: T0 } : { n: 5, k: 0 }; });
  [...items].forEach(k => { learned[k] = { at: new Date(T0 + Math.floor(rnd() * 6e10)).toISOString(), score: (1 + Math.floor(rnd() * 15)) + '/15' }; });
  const longQ = ids.slice().sort((a, b) => b.length - a.length);
  longQ.slice(0, 300).forEach((q, i) => { mistakes[q] = { c: 2, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
  longQ.slice(300, 600).forEach((q, i) => { mistakes[q] = { d: 1, w: 99, t: 1.8e12 + i, u: 1.8e12 + i }; });
  for (let i = 0; i < 50; i++) mistakes[longQ[600 + i] + ':old'] = { d: 1, w: 9, t: 1e12 + i, u: 1e12 + i };   // 超過 300 筆的舊墓碑：會被砍掉
  const log = Array.from({ length: 50 }, (_, i) => ({ t: T0 + 7e10 + i, id: longQ[i], m: 'textbook', k: 'textbook:x', y: 'reorder', ok: 1, a: 'x'.repeat(120) }));
  const en = SMk.normalize({ cut: T0 + 6.9e10, log, agg, learned, mistakes }), wire = SMk.packDoc(en, null, 0), enB = SMk.bytes(wire), legacyB = SMk.bytes(en);
  const total = SMk.MAX_BYTES / 4 + enB, LIM = SMk.MAX_BYTES * 0.8;
  ok(Object.keys(en.mistakes).filter(k => en.mistakes[k].d).length === 300 && !en.mistakes[longQ[600] + ':old'], 'english mistakes: tombstones capped at the 300 newest (like the other subjects)');
  const back = SMk.normalize(JSON.parse(JSON.stringify(wire)));
  ok(Object.keys(back.agg).length === ids.length && ids.every(q => SMk.canon(Math.min(2, agg[q].k)) === SMk.canon(back.agg[q].k)) && SMk.canon(back.learned) === SMk.canon(learned), 'english worst case: every question state and every learned item survive packDoc → normalize');
  // 2026-12-03 國中分區過渡期（JH_CHINESE_SPEC §4-9）：舊版裝置把國中錯題與 tb 寫回主文件＋英文最壞 ≤ MAX_BYTES（硬斷言），印出跟 80% 線的距離
  ok(typeof JH_TRANS_MAIN === 'number' && JH_TRANS_MAIN + enB <= SMk.MAX_BYTES, 'JH transition (old devices put 國中 items back in main) + english worst: ' + JH_TRANS_MAIN + ' + ' + enB + ' = ' + (JH_TRANS_MAIN + enB) + ' B ≤ MAX_BYTES ' + SMk.MAX_BYTES + '（距 80% 線 ' + (LIM - JH_TRANS_MAIN - enB) + ' B）');
  ok(total <= LIM, 'english worst case (' + WORDS + ' words, ' + ids.length + ' questions, ' + items.size + ' items): ' + (SMk.MAX_BYTES / 4) + ' + ' + enB + ' = ' + total + ' B ≤ 80% of ' + SMk.MAX_BYTES + ' (' + LIM + ' B); old format would be ' + legacyB + ' B');
  // 塞滿英文＋一大堆新作答：compact 只壓 log，整份（上傳的樣子）≤ MAX_BYTES，每一題的狀態都還在
  const flood = Array.from({ length: 6000 }, (_, i) => ({ t: T0 + 8e10 + i, id: ids[i * 7 % ids.length], m: 'words', k: 'words:x', y: 'listen-choose', ok: i % 3 ? 1 : 0, a: 'y'.repeat(100) }));
  const cp = SMk.compact(Object.assign({}, en, { log: en.log.concat(flood) })), cpB = SMk.bytes(SMk.packDoc(cp, null, 0));
  ok(cpB <= SMk.MAX_BYTES && cp.log.length < 6050 && ids.every(q => cp.agg[q] && Math.min(2, cp.agg[q].k) >= Math.min(2, agg[q].k)), 'compact with full English + 6000 new answers: wire doc ' + cpB + ' B ≤ MAX_BYTES, log ' + cp.log.length + ' kept, no question lost');
  // 壓縮與還原、合併語意、學過 2 次、新舊版雙向（凍結的 2026-11-21 線上版）、三台輪流同步 → test/sync-ke.test.js
  { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'sync-ke.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/sync-ke.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
  // 心智圖 mmBlanks 的 q、lastShown 不同步（2026-11-26）：新舊雙向（凍結的 11-21、11-26 線上版）、本機 q／lastShown 不被清掉 → test/sync-blanks.test.js
  { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'sync-blanks.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/sync-blanks.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
  // 心智圖、天平、Scratch、數學年級、地理上傳壓縮 pk（2026-11-26）：每種資料來回逐值相同、分隔字元退回原寫法、新舊版 14 天兩種都寫 → test/sync-pk.test.js
  { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'sync-pk.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/sync-pk.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
  // 國中分區（2026-12-03）：切分、上限、墓碑、ok 規則、新舊雙向（凍結 1203／1126）、舊後端、家長貼上課文不外流 → test/sync-jh.test.js
  { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'sync-jh.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/sync-jh.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
  console.log('english worst case: ' + WORDS + ' 字（現有 ' + W.length + ' ＋ 補 ' + addW + '）、' + ids.length + ' 題、' + items.size + ' 項；ke.a ' + (wire.ke.a || '').length + ' B、ke.l ' + (wire.ke.l || '').length + ' B、英文合計 ' + enB + ' B；128,000 + ' + enB + ' = ' + total + ' B ≤ ' + LIM + ' B（舊寫法 ' + legacyB + ' B）');
}

// ---- 📕 錯題庫（kids-mistakes.js；社會／自然／數學／AI）＋ 同步 v4 的 mk 欄位 ----
{
  const KMc = require(path.join(root, 'kids-mistakes.js'))._core, C = SM.canon, same = (a, b) => C(a) === C(b);
  const props = (a, b, c, name) => {   // 交換律、冪等、結合律
    ok(same(SM.merge(a, b), SM.merge(b, a)), name + ': commutative');
    const ab = SM.merge(a, b); ok(same(SM.merge(ab, a), ab) && same(SM.merge(ab, b), ab) && same(SM.merge(ab, ab), ab), name + ': idempotent');
    ok(same(SM.merge(SM.merge(a, b), c), SM.merge(a, SM.merge(b, c))), name + ': associative');
  };
  // 收錄與移出規則（比照英文 app.js record()）：答錯收進、c 歸零、w+1；在錯題庫裡連對 3 次畢業留墓碑；畢業後再錯重新收進、w 接著加
  const b = {};
  ok(KMc.mark(b, 'u1|w|u1-l1-c-p0|臺南', true, null, 100) === null && !b['u1|w|u1-l1-c-p0|臺南'], 'mk: correct answer not in the book → nothing recorded');
  ok(KMc.mark(b, 'u1|w|x|臺南', false, { u: 'u1', k: 'w', s: '荷蘭人在臺南建城', a: '臺南' }, 1000) === 'added' && same(b['u1|w|x|臺南'], { c: 0, w: 1, t: 1000, u: 1000, p: { u: 'u1', k: 'w', s: '荷蘭人在臺南建城', a: '臺南' } }), 'mk: wrong → added c=0 w=1');
  ok(KMc.mark(b, 'u1|w|x|臺南', true, null, 1100) === 'counted' && KMc.mark(b, 'u1|w|x|臺南', false, null, 1200) === 'added' && b['u1|w|x|臺南'].c === 0 && b['u1|w|x|臺南'].w === 2 && b['u1|w|x|臺南'].p.a === '臺南', 'mk: wrong again resets the streak (c=0), w=2, keeps p');
  ok(['counted', 'counted', 'graduated'].every((r, i) => KMc.mark(b, 'u1|w|x|臺南', true, null, 1300 + i) === r) && same(b['u1|w|x|臺南'], { d: 1, w: 2, t: 1200, u: 1302 }), 'mk: 3 correct in a row → graduated tombstone {d:1}: ' + C(b['u1|w|x|臺南']));
  ok(KMc.mark(b, 'u1|w|x|臺南', true, null, 1400) === null && KMc.liveList(b).length === 0, 'mk: graduated item no longer listed; correct answers ignored');
  ok(KMc.mark(b, 'u1|w|x|臺南', false, { u: 'u1', k: 'w', s: 's', a: '臺南' }, 1500) === 'added' && b['u1|w|x|臺南'].w === 3 && !b['u1|w|x|臺南'].d, 'mk: wrong after graduating → back in the book, w keeps counting');
  KMc.mark(b, 'n2|a|n2-a1', false, { u: 'n2', k: 'a', s: '單元二 › 第一個大分支 › ___', a: '花' }, 1600);
  ok(KMc.liveList(b).map(e => e.id).join(';') === 'n2|a|n2-a1;u1|w|x|臺南' && KMc.liveList(b, 'u1').length === 1 && KMc.liveList(b, 'n2')[0].p.a === '花', 'mk: liveList newest first, unit filter by p.u');
  ok(KMc.mark(b, 'n2|a|n2-a1', true, null, 10) === 'counted' && b['n2|a|n2-a1'].u === 1601, 'mk: clock behind → u still moves forward (later event wins locally)');
  // 同步合併：聯集；畢業墓碑不被別台舊的救回；同一題答錯次數取較大
  const live = (w, t, c) => ({ c: c || 0, w, t, u: t, p: { u: 'u1', k: 'q', s: 'Q', a: 'A' } });
  const A = { mk: { social: { q1: live(2, 100), q2: { d: 1, w: 3, t: 50, u: 300 } }, math: { 'eq:x+5=12': { c: 1, w: 1, t: 10, u: 20, p: { q: 'x+5=12' } } } } };
  const B = { mk: { social: { q1: live(5, 90), q2: live(1, 200), q3: live(1, 400) }, ai: { 'ask-well|1': live(1, 5) } } };
  const Cc = { mk: { social: { q3: { d: 1, w: 1, t: 400, u: 500 } }, science: { 'n1|w|p|太陽': live(1, 7) } } };
  const AB = SM.merge(A, B).mk;
  ok(Object.keys(AB).join() === 'social,science,math,ai'.split(',').filter(s => AB[s]).join() && AB.social.q1.w === 5 && AB.social.q1.t === 100 && AB.social.q3 && AB.math['eq:x+5=12'] && AB.ai['ask-well|1'], 'mk merge: union across subjects, newer entry wins, w = max: ' + C(AB.social.q1));
  ok(AB.social.q2.d === 1 && AB.social.q2.w === 3, 'mk merge: graduated tombstone (newer) beats the old live copy → not resurrected');
  ok(SM.merge(SM.merge(A, B), Cc).mk.social.q3.d === 1, 'mk merge: graduated on another device propagates');
  ok(same(SM.merge({ mk: { social: { q: live(1, 900) } } }, { mk: { social: { q: { d: 1, w: 4, t: 1, u: 800 } } } }).mk.social.q, Object.assign(live(1, 900), { w: 4, b: 3 })), 'mk merge: wrong again after graduating (newer) wins, w = max(1,4); 12-11a b = tombstone w capped at w − 1 (wrongs since it came back = 1)');
  props(A, B, Cc, 'mk');
  // 跟 kids-mistakes.js 的整理規則一致（本機存的 = 同步文件裡的）
  const garbage = { social: { ok: live(1, 5), _x: live(1, 5), '': live(1, 5), bad: 7, neg: { c: -3, w: 0, t: 'x' } }, music: { a: live(1, 1) }, math: [] };   // music＝不是錯題庫的科（chinese 2026-11-01 起是）
  ok(same(SM.normMk(garbage), KMc.normAll(garbage)) && same(SM.mergeMk(A.mk, B.mk), KMc.mergeAll(A.mk, B.mk)) && !SM.normMk(garbage).music && SM.normMk(garbage).social.neg.w === 1, 'mk: syncmerge normMk/mergeMk === kids-mistakes _core: ' + C(SM.normMk(garbage)));
  // 墓碑每科最多 300 筆（留最新的）；新舊版相容：v3 文件沒有 mk → 空；舊版裝置 PUT 回去少了 mk → 新版從本機補回
  const tomb = {}; for (let i = 0; i < 400; i++) tomb['q' + i] = { d: 1, w: 1, t: i, u: i };
  const tn = SM.normMk({ ai: tomb }).ai;
  ok(Object.keys(tn).length === SM.MK_DEL && tn.q399 && !tn.q99 && tn.q100, 'mk: tombstones capped at 300 newest');
  ok(same(SM.normalize({ v: 3, log: [], mm: {} }).mk, {}), 'mk: v3 doc → empty mk');
  const full4 = SM.merge(A, devA), strip3 = d => { const n = SM.normalize(d), o = Object.assign({}, n, { v: 3 }); delete o.mk; return o; };
  ok(same(SM.merge(full4, strip3(full4)), full4), 'mk: old v3 device strips mk → newer device restores from local');
  // 兩台輪流 syncOnce：錯題一致（含墓碑）
  (async () => {
    const remote = { doc: { v: 1, log: [], learned: {}, mistakes: {} }, etag: 0 };
    const io = dev => ({ get: async () => ({ doc: JSON.parse(JSON.stringify(remote.doc)), etag: remote.etag }), put: async (c, d, e) => { if (e !== remote.etag) return { conflict: true }; remote.doc = JSON.parse(JSON.stringify(d)); remote.etag++; return {}; },
      readLocal: () => dev.local, writeLocal: d => { dev.local = d; } });
    const X = { local: SM.normalize(A) }, Y = { local: SM.normalize(B) };
    for (let i = 0; i < 3; i++) { await SM.syncOnce(io(X), 'K'); await SM.syncOnce(io(Y), 'K'); }
    ok(same(X.local.mk, Y.local.mk) && X.local.mk.social.q2.d === 1 && X.local.mk.social.q1.w === 5 && Object.keys(X.local.mk).length === 3, 'mk syncOnce: two devices converge, tombstone kept, w max');
  })().catch(e => { console.error(e); process.exit(1); });
  // 文件大小：五科都塞滿（每科 300 題＋300 墓碑、p 是長句）也遠小於 1MB
  // 2026-11-01 加國語（chinese）成第五科：塞滿從約 378KB 變約 473KB，預算由 450KB 調成 500KB（伺服器上限 1MB 的一半），
  // 另外加一條「錯題庫塞滿＋英文作答壓縮後」整份文件仍 < 1MB（真正的上限）。
  // 地理（geo，2026-11-09）p 只有 {ty, s}、題目數固定 720：最壞情況另外在 test/geo.test.js 用真的題目算（≤ MAX_BYTES/4），這裡的五科塞滿不含它
  // 全民英檢（gept，2026-11-15）p 只有 {u, pt, s}、未畢業最多 100 題：最壞情況另外在 test/gept.test.js 算（≤ MAX_BYTES/4），這裡也不含它
  // 財商（finance，2026-12-02）p 只有 {u, s}、題目固定 300 題、未畢業最多 60：最壞情況算在上面「worst case at caps」那份（≥700 B 餘裕那條），這裡也不含它
  const big4 = {}; KMc.SUBJ.filter(s => s !== 'geo' && s !== 'gept' && s !== 'finance').forEach(s => { const bk = {}; for (let i = 0; i < 300; i++) { bk[s + 'L' + i] = { c: 2, w: 9, t: 1.8e12, u: 1.8e12, p: { u: 'u1', k: 'w', pid: 'u1-l1-t1-p3', ci: 2, a: '荷蘭東印度公司', s: '十七世紀荷蘭東印度公司為了和中國、日本貿易，在臺灣南部建立據點並修築熱蘭遮城' } }; bk[s + 'D' + i] = { d: 1, w: 9, t: 1.8e12, u: 1.8e12 }; } big4[s] = bk; });
  const mkBytes = SM.bytes(SM.normMk(big4));
  ok(mkBytes < 500 * 1024, 'mk at maximum stays well under the 1MB server limit: ' + mkBytes + ' B');
  // 2026-11-01 🔁 隔天複習：社會、自然每筆多一個 due（下次到期的日子）→ 塞滿時仍在 500KB 預算內
  const big4d = JSON.parse(JSON.stringify(big4)); KMc.SPACED.forEach(s => Object.keys(big4d[s]).forEach(id => { if (!big4d[s][id].d) big4d[s][id].due = 20500; }));
  const mkBytesD = SM.bytes(SM.normMk(big4d));
  ok(mkBytesD < 500 * 1024 && SM.normMk(big4d).social[Object.keys(big4d.social)[0]].due === 20500 && SM.bytes(SM.compact({ log: big.log, mk: big4d })) < 1000 * 1000, 'mk at maximum with due (social/science) still < 500KB and whole doc < 1MB: ' + mkBytesD + ' B');
  const fullMk = SM.bytes(SM.compact({ log: big.log, mk: big4 }));
  ok(fullMk < 1000 * 1000, 'mk at maximum + English answers compacted: whole doc < 1MB server limit: ' + fullMk + ' B');
  // 頁面：每科頁有 📕 錯題庫卡、各頁載入 kids-mistakes.js、練錯題送 practice_round <科>:mistakes
  const sjm = readN(path.join(root, 'subjects.js'));
  ok(/MK_SUBJ = \['chinese', 'social', 'science', 'math', 'ai', 'geo'\]/.test(sjm) && sjm.includes("'geo/unit.html?mistakes=1'") && sjm.includes("'chinese/reading.html?mistakes=1'") && sjm.includes("icon: '📕'") && sjm.includes('mistakes-go') && sjm.includes('math/balance.html?mistakes=1') && sjm.includes('?mistakes=1'), 'subjects.js: 錯題庫 tiles + routes');
  [['index.html', 'kids-mistakes.js'], ['chinese/reading.html', '../kids-mistakes.js'], ['mindmap/social.html', '../kids-mistakes.js'], ['mindmap/science.html', '../kids-mistakes.js'], ['math/balance.html', '../kids-mistakes.js'], ['math/short-division.html', '../kids-mistakes.js'], ['math/multiples.html', '../kids-mistakes.js'], ['math/multiply.html', '../kids-mistakes.js'], ['math/fraction.html', '../kids-mistakes.js'], ['ai/ask-well.html', '../kids-mistakes.js'], ['ai/hallucinate.html', '../kids-mistakes.js'], ['ai/secrets.html', '../kids-mistakes.js'], ['geo/unit.html', '../kids-mistakes.js']]
    .forEach(([f, s]) => ok(new RegExp('<script src="' + s.replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?"></script>').test(readN(path.join(root, f))), f + ' loads kids-mistakes.js'));   // 部署夾有 ?v=<雜湊>（deploy_copy 防快取）
  const idxh = readN(path.join(root, 'index.html'));
  ok(idxh.indexOf('kids-mistakes.js') < idxh.indexOf('subjects.js'), 'index: kids-mistakes.js before subjects.js');
  const balh = readN(path.join(root, 'math', 'balance.html'));
  ok(balh.indexOf('kids-mistakes.js') < balh.indexOf('var MK = '), 'balance: kids-mistakes.js loads before the page script');
  ok(balh.includes("item:'math:mistakes'") && readN(path.join(root, 'kids-mistakes.js')).includes("item: 'ai:mistakes'") && readN(path.join(root, 'mindmap', 'mindmap.js')).includes("coinRound(QZ.mk ? 'mistakes' : 'quiz'"), 'practice_round <科>:mistakes sent by each practice');
  // 短除法（2026-10-14）：換你算送 practice_round math:gcd、錯題 type 'gcd'、只練錯題路由；前端白名單收 math:gcd
  const sdh = readN(path.join(root, 'math', 'short-division.html'));
  ok(sdh.includes("item: T.mk ? 'math:mistakes' : 'math:gcd'") && sdh.includes("type: 'gcd'") && sdh.includes("KidsAuth.startActivity('math'") && sdh.includes('requireLogin') && sdh.includes("KidsCoins.answer(!!ok, 'math')") && /<script src="short-division\.js(\?v=[0-9a-f]+)?"><\/script>/.test(sdh), 'short-division: coins / auth / mistakes wiring');
  // 白名單用行為驗（不比對 MM_RE 原文，後面再加項目才不會誤紅）；math:grade／grade-test＝國一數學（2026-12-03）
  ok(sjm.includes('math/short-division.html?mistakes=1') && ['math:gcd', 'math:gcdword', 'math:grade', 'math:grade-test'].every(it => require(path.join(root, 'kids-coins.js'))._core.validEvent({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 })), 'short-division mistakes route + math:gcd／math:gcdword（＋國一 math:grade／grade-test）whitelisted in kids-coins');
  // 短除法應用題（2026-10-14）：分頁、送 practice_round math:gcdword、錯題 type 'gcdword'、錯題庫路由 ?mistakes=word、前端白名單；模板正確性見 test/gcd-word.test.js
  ok(sdh.includes('id="tab-word"') && sdh.includes("item: W.mk ? 'math:mistakes' : 'math:gcdword'") && sdh.includes("type: 'gcdword'") && sdh.includes('我會了，直接填答案') && /<script src="gcd-word\.js(\?v=[0-9a-f]+)?"><\/script>/.test(sdh) && sdh.indexOf('short-division.js') < sdh.indexOf('gcd-word.js'), 'short-division: 應用題 tab wiring (gcd-word.js after short-division.js)');
  ok(sjm.includes('math/short-division.html?mistakes=word') && readN(path.join(root, 'kids-mistakes.js')).includes("p.type === 'gcdword' ? '應用題'") && balh.includes("e.p.type === 'gcdword'"), '應用題 mistakes: route + badge + balance「接著練」counts gcdword');
  {
    const CK = require(path.join(root, 'kids-coins.js'))._core, ev = it => ({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 });
    ok(CK.validEvent(ev('math:gcdword')) && CK.validEvent(ev('math:gcd')) && !CK.validEvent(ev('math:gcdword:x')) && !CK.validEvent(ev('math:word')), 'kids-coins: math:gcdword valid, look-alikes not');
    const GWm = require(path.join(root, 'math', 'gcd-word.js'));
    ok(GWm.T.length === 22 && GWm.T.every(t => { const p = GWm.make(t.id, 'basic'); return p && p.keys.length >= 2 && GWm.build(p.tid, p.v).id === p.id; }), 'gcd-word: 22 templates build + rebuild（2026-11-01 由 13 加到 22）');
  }
  // 倍數與公倍數＋乘法快算（2026-10-21）：送 practice_round math:multiples／math:multiples-test／math:multiply、錯題 type 'multiples'／'multiply'、錯題庫路由、前端白名單；
  // 出題正確性見 test/multiples.test.js、test/multiply.test.js
  {
    const muh = readN(path.join(root, 'math', 'multiples.html')), mxh = readN(path.join(root, 'math', 'multiply.html')), kmj = readN(path.join(root, 'kids-mistakes.js'));
    ok(muh.includes("coinReport(P.mk ? 'math:mistakes' : 'math:multiples'") && muh.includes("coinReport('math:multiples-test'") && muh.includes("KidsCoins.answer(!!ok, 'math')") && muh.includes("KidsAuth.startActivity('math'") && muh.includes('requireLogin') &&
      muh.includes("doneRec('mp', P.group") && muh.includes("doneRec('mp', 'test'") && muh.includes("KidsDone.mount(el, 'math:mul'"), 'multiples.html: coins / auth / done wiring');
    ok(/<script src="multiply\.js(\?v=[0-9a-f]+)?"><\/script>\s*<script src="multiples\.js(\?v=[0-9a-f]+)?"><\/script>/.test(muh) && /<script src="short-division\.js(\?v=[0-9a-f]+)?"><\/script>/.test(muh), 'multiples.html loads short-division.js, multiply.js → multiples.js');
    ok(mxh.includes("coinReport(R.mk ? 'math:mistakes' : 'math:multiply'") && mxh.includes("KidsCoins.answer(!!ok, 'math')") && mxh.includes("KidsAuth.startActivity('math'") && mxh.includes('requireLogin') && mxh.includes("KidsDone.record('mx', R.lv") && mxh.includes("KidsDone.mount(el, 'math:mx'") && mxh.includes("type: 'multiply'") && /<script src="multiply\.js(\?v=[0-9a-f]+)?"><\/script>/.test(mxh), 'multiply.html: coins / auth / done / mistakes wiring');
    ok(sjm.includes('math/multiples.html?mistakes=1') && sjm.includes('math/multiply.html?mistakes=1') && kmj.includes("p.type === 'multiples' ? '倍數'") && kmj.includes("p.type === 'multiply' ? '乘法'") && kmj.includes('function mathMore(') && balh.includes("KidsMistakes.mathMore(['multiples', 'multiply', 'fraction'])") && sdh.includes("t !== 'multiples' && t !== 'multiply'"), 'multiples／multiply mistakes: routes + badges + 接著練 links; 天平 count excludes them');
    const CK = require(path.join(root, 'kids-coins.js'))._core, ev = it => ({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 });
    ok(['math:multiples', 'math:multiples-test', 'math:multiply'].every(it => CK.validEvent(ev(it))) && ['math:multiple', 'math:multiples-tests', 'math:multiply:x', 'math:test', 'english:multiply'].every(it => !CK.validEvent(ev(it))), 'kids-coins: math:multiples／multiples-test／multiply valid, look-alikes not');
    // 練習卷第一回、第二回線上考試（2026-10-21）：multiples-papers.js 接在 multiples.js 後面；考試選單三選一；練習卷分數記 mp.p1／p2；錯題先用原卷題目重做
    ok(/<script src="multiples\.js(\?v=[0-9a-f]+)?"><\/script>\s*<script src="multiples-papers\.js(\?v=[0-9a-f]+)?"><\/script>/.test(muh) && muh.includes("pick('e-go', '🎲', '隨機考卷（每次不同）'") &&
      muh.includes("doneRec('mp', E.mode, R.total)") && muh.includes('MULP.fromMistake(e.p)) || M.fromMistake(e.p)') && muh.includes('常見錯誤提醒'), 'multiples.html: 考試三選一（隨機／第一回／第二回）＋練習卷分數＋錯題原卷重做');
    ok(SM.MP_K.includes('p1') && SM.MP_K.includes('p2'), 'syncmerge: done.mp 收 p1、p2（練習卷各回最高分）');
    require('./multiples.test.js'); require('./multiply.test.js'); require('./multiples-papers.test.js');
  }
  // 分數比較大小（2026-10-27）：送 practice_round math:fraction／math:fraction-test、錯題 type 'fraction'（清單畫上下排）、錯題庫路由、各數學頁「接著練分數錯題」、前端白名單、完成判定 math:frc；
  // 出題正確性（每種題型 3000 題對獨立的交叉相乘、答案唯一）見 test/fraction.test.js
  {
    const frh = readN(path.join(root, 'math', 'fraction.html')), kmj = readN(path.join(root, 'kids-mistakes.js')), muh = readN(path.join(root, 'math', 'multiples.html')), mxh = readN(path.join(root, 'math', 'multiply.html'));
    ok(frh.includes("coinReport(P.mk ? 'math:mistakes' : 'math:fraction'") && frh.includes("coinReport('math:fraction-test'") && frh.includes("KidsCoins.answer(!!ok, 'math')") && frh.includes("KidsAuth.startActivity('math'") && frh.includes('requireLogin') &&
      frh.includes("doneRec('fr', P.group") && frh.includes("doneRec('fr', 'test'") && frh.includes("KidsDone.mount(el, 'math:frc'") && /<script src="fraction\.js(\?v=[0-9a-f]+)?"><\/script>/.test(frh), 'fraction.html: coins / auth / done wiring');
    ok(frh.includes('inputmode="numeric"') && frh.includes('class="signs') && !/\d\/\d/.test(frh.replace(/<script[\s\S]*?<\/script>/g, '')), 'fraction.html: 數字鍵盤＋＞＜＝大按鈕；頁面沒有寫死的斜線分數');
    ok(sjm.includes('math/fraction.html?mistakes=1') && kmj.includes("p.type === 'fraction' ? '分數'") && kmj.includes("['fraction', '分數', 'fraction.html?mistakes=1']") && kmj.includes("t === 'multiply' || t === 'fraction' || t === 'fracadd' || t === 'grade' ? t : 'eq'") && kmj.includes('function frItem(') &&
      sdh.includes("t !== 'multiply' && t !== 'fraction'") && muh.includes("'multiply', 'fraction'])") && mxh.includes("'multiples', 'fraction'])"), 'fraction mistakes: route + badge + stacked list + 接著練 links; 天平／短除法 count excludes them');
    const CK = require(path.join(root, 'kids-coins.js'))._core, ev = it => ({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 });
    ok(['math:fraction', 'math:fraction-test'].every(it => CK.validEvent(ev(it))) && ['math:fractions', 'math:fraction-tests', 'math:fraction:x', 'english:fraction'].every(it => !CK.validEvent(ev(it))), 'kids-coins: math:fraction／fraction-test valid, look-alikes not');
    require('./fraction.test.js');
    require('./paper.test.js');
    require('./anim.test.js');   // 🎬 動畫教學（2026-11-06）：共用檢查＋每段 test/anim-<段>.test.js
    ok(sjm.includes("filter(e => !e.p || e.p.type !== 'paper')") && kmj.includes("t === 'paper' || t === 'gcd'") && kmj.includes('function paperBox(') && sdh.includes("t !== 'paper'"), '紙本錯題：只在紙本區出現，不混進其他數學錯題頁');
  }
  // 數學應用題補題（2026-11-01）：分數 ⑥ 應用題、乘法「應用題」、天平「📝 應用題」；都不列入單元完成、沿用既有學習幣事件；每個模板 3000 次獨立驗證在 test/word-bank.test.js
  {
    const frh = readN(path.join(root, 'math', 'fraction.html')), mxh = readN(path.join(root, 'math', 'multiply.html')), b2 = readN(path.join(root, 'math', 'balance.html'));
    const KC2 = require(path.join(root, 'completion.js')), FRw = require(path.join(root, 'math', 'fraction.js')), MXw = require(path.join(root, 'math', 'multiply.js'));
    ok(frh.includes('F.GROUPS.concat([F.WORD])') && frh.includes("S.group === 'word' ? F.wordRound(ROUND, null, wlLevel())") && frh.includes("P.group !== 'word') doneRec('fr', P.group") && KC2.FR_G.length === 5 && FRw.GROUPS.length === 5 && SM.FR_K.indexOf('word') < 0,
      'fraction.html: ⑥ 應用題只在練習、不送 KidsDone；完成條件仍是 5 組＋考試');
    ok(mxh.includes("X.LV.concat(['word'])") && mxh.includes("X.wordRound(n, null, wlLevel())") && mxh.includes("R.mode === 'chal' && R.lv !== 'word'") && mxh.includes("'mxw:' + q.c") && MXw.LV.indexOf('word') < 0 && KC2.MX_REQ.map(x => x[0]).join() === 'd21,d22',
      'multiply.html: 應用題（不在 LV、挑戰不記達標、錯題 id mxw:）；完成條件仍是 d21＋d22 挑戰');
    ok(/<script src="\.\.\/kids-mistakes\.js(\?v=[0-9a-f]+)?"><\/script>\s*<script src="balance-word\.js(\?v=[0-9a-f]+)?"><\/script>/.test(b2) && b2.includes('id="word-sec"') && b2.includes('#bw-box button') && b2.includes('S.mkWord[q]') && b2.includes("$('word-sec').hidden = true") && KC2.BAL.length === 8,
      'balance.html: 📝 應用題區（balance-word.js）、登入閘門、錯題練習顯示故事＋記回應用題那筆；完成條件仍是 8 題內建題');
    ok(!/math:(balance-word|fraction-word|multiply-word)/.test(frh + mxh + b2), '應用題沒有用新的學習幣事件名');
    // 循序漸進（2026-11-01）：五個應用題頁都載 word-level.js、出題帶目前難度、第一次就答對才累積（錯題練習不算）；新手第一回合沒有難度 3 的斷言在 word-bank.test.js
    const sdh2 = readN(path.join(root, 'math', 'short-division.html')), muh2 = readN(path.join(root, 'math', 'multiples.html'));
    ok([frh, mxh, b2, sdh2, muh2].every(h => /<script src="word-level\.js(\?v=[0-9a-f]+)?"><\/script>/.test(h)) &&
      sdh2.includes("GW.roundTids(WS.cat, ROUND, null, wlLevel())") && sdh2.includes("WL.add('gw', Q.p.d, true)") && muh2.includes("wlUnit(S.group) ? wlLevel() : 3") && muh2.includes("WL.add('mul', Q.diff, true)") &&
      frh.includes("F.wordRound(ROUND, null, wlLevel())") && frh.includes("WL.add('frc', Q.d, true)") && mxh.includes("X.wordRound(n, null, wlLevel())") && mxh.includes("WL.add('mx', Q.d, true)") && b2.includes("WL.add('bal', BWS.Q.d, true)") && b2.includes("WL.level('bal')"),
      '應用題循序漸進：五頁都接上 word-level.js（出題帶難度、答對才累積）');
    { const WLm = require(path.join(root, 'math', 'word-level.js')); ok(WLm.KEY === 'kids_word_lv' && !SM.MP_K.includes('kids_word_lv'), 'word-level: 進度只存這台（kids_word_lv），不進同步、不影響完成'); }
    require('./word-bank.test.js');
  }
  ok(!/['"]ke_mistakes['"]/.test(readN(path.join(root, 'kids-mistakes.js'))) && readN(path.join(root, 'kids-mistakes.js')).includes("KEY = 'kids_mistakes'"), 'kids_ prefix key; English ke_mistakes untouched');
}

// ---- 語速 ----
ok(KE.clampRate(0.7) === 0.7 && KE.clampRate('1') === 1 && KE.clampRate(0.84) === 0.8, 'rate keep/round');
ok(KE.clampRate(0.1) === 0.5 && KE.clampRate(2) === 1.3 && KE.clampRate(undefined) === 1 && KE.clampRate('x') === 1, 'rate clamp/default');
ok(!/name="rate"|'0\.7', '🐢 慢慢唸'/.test(readN(path.join(root, 'app.js'))), 'old 0.7/1.0 radios removed');
// 2026-11-26 Yoda 下令刪掉英文「🗂️ 例題庫」：英文入口方塊、#bank 路由、頁面、首頁島清單都不再有（舊網址 #bank 落到首頁）
{ const ap = readN(path.join(root, 'app.js')), sj = readN(path.join(root, 'subjects.js'));
  ok(!/例題庫|pBank|'#bank'|bank:/.test(ap) && !/例題庫|#bank/.test(sj) && ap.includes('(pages[p] || pHome)'), '例題庫 removed (tile, route, page, island list); unknown hash → home'); }

// ---- 多科目：math/balance.html 是天平的正本；科目列只在網站版 ----
const balancePath = path.join(root, 'math', 'balance.html');
ok(fs.existsSync(balancePath) && fs.statSync(balancePath).size > 0, 'math/balance.html exists and is non-empty');
const bal = readN(balancePath);
ok(/<title>[^<]*天平解方程式<\/title>/.test(bal), 'balance.html is the 天平 page');
ok(!fs.existsSync(path.join(root, 'sync_math.py')) && !fs.existsSync(path.join(root, 'build_single.py')), 'sync_math.py / build_single.py removed');
ok(bal.includes("url:new URL('../#s/math', location.href).href"), 'balance share url -> site root #s/math (follows location: old /Kids-Station/ and new kids.yodaresearch.com)');
ok(readN(path.join(root, 'app.js')).includes("url: new URL('./', location.href).href"), 'english share url -> site root (follows location)');
// 搬家（GitHub Pages → kids.yodaresearch.com）：站內不寫死舊網址，同一份檔兩個網址都能跑（migrate/redirect-shell.html 是舊站轉址殼，本來就要寫兩個網址）
['app.js', 'sync.js', 'kids-auth.js', 'math/balance.html', ...fs.readdirSync(path.join(root, 'game/scratch-td/web')).filter(f => f.endsWith('.html')).map(f => 'game/scratch-td/web/' + f)]
  .forEach(f => ok(!/yoda-wcyc\.github\.io/.test(readN(path.join(root, f))), f + ' has no hard-coded yoda-wcyc.github.io URL'));
['app.js', 'subjects.js', 'math/balance.html', 'README.md'].forEach(f => ok(!readN(path.join(root, f)).includes('github.io/game'), f + ' has no game-repo link'));
ok(!/['"]ke_/.test(bal), 'balance.html does not use ke_* storage keys');
const idx = readN(path.join(root, 'index.html'));
ok(/<title>小朋友學習站<\/title>/.test(idx), 'site title');
ok(idx.indexOf('subjects.js') < idx.indexOf('src="app.js'), 'subjects.js loads before app.js');   // src="…"：install-app.js 也含 app.js 字樣
ok(idx.indexOf('syncmerge.js') < idx.indexOf('syncauto.js') && idx.indexOf('syncauto.js') < idx.indexOf('sync.js') && idx.indexOf('sync.js') < idx.indexOf('src="app.js'), 'syncmerge.js → syncauto.js → sync.js → app.js (sync card renders on first paint)');
['account.html', 'mindmap/social.html', 'mindmap/science.html', 'math/balance.html', 'math/short-division.html', 'math/multiples.html', 'math/multiply.html', 'math/fraction.html', 'math/grade.html'].forEach(f => { const h = readN(path.join(root, f)), a = h.search(/src="(\.\.\/)?syncauto\.js(\?v=[0-9a-f]+)?"/), s = h.search(/src="(\.\.\/)?sync\.js(\?v=[0-9a-f]+)?"/); ok(h.search(/src="(\.\.\/)?syncmerge\.js(\?v=[0-9a-f]+)?"/) < a && a >= 0 && a < s, f + ' loads syncmerge.js → syncauto.js → sync.js'); });
const sj = readN(path.join(root, 'subjects.js'));
['國語', '數學', '社會', '歷史', '自然', '英文', "n: 'AI 機器人實驗室'", '遊樂園', '#s/', 'math/balance.html', '← 回'].forEach(t => ok(sj.includes(t), 'subjects.js has ' + t));
ok((sj.match(/const SUBJ = \[(.*)\];/)[1].match(/\{ k: '[a-z]+', n: /g) || []).length === 9, '9 subject tabs（2026-11-08 加 🌍 地理；2026-12-02 💰 小小巴菲特只在學習島 KidsIslandsExtra，不是分頁）');
ok(!/\.stabs\{/.test(readN(path.join(root, 'subjects.css'))) && sj.includes("href: 'comics/index.html'") && fs.existsSync(path.join(root, 'comics/index.html')) && fs.existsSync(path.join(root, 'comics/catalog.js')), '歷史科：9 格分頁列已拿掉（2026-12-02 新地圖）、漫畫卡指到目錄頁 comics/index.html（各話檢查在 test/comics.test.js）');

// ---- AI 與 遊戲（Scratch 塔防）：檔案存在、非空；活動卡片的 src 都找得到 ----
const nonEmpty = rel => { const p = path.join(root, rel); return fs.existsSync(p) && fs.statSync(p).size > 0; };
['ai/hallucinate.html', 'ai/ask-well.html', 'ai/secrets.html', 'game/scratch-td/web/index.html', 'game/scratch-td/web/start.sb3']
  .concat([1, 2, 3, 4, 5, 6, 7].flatMap(i => [`game/scratch-td/web/lesson${i}.html`, `game/scratch-td/web/lesson${i}-done.sb3`]))
  .forEach(rel => ok(nonEmpty(rel), rel + ' exists and is non-empty'));
// 寫死 src 的活動卡（數學 4〔天平、短除法 2026-10-14、倍數與公倍數＋乘法快算 2026-10-21〕、AI 3、Scratch 1）共 8 張；社會、自然的單元卡由 MM_UNITS 產生（src 是樣板字串，不算在這 5 張裡），下面另外檢查
const srcs = [...sj.matchAll(/src: '([^']+)'/g)].map(m => m[1]);
// ＋1 張不列卡片的 hidden 入口（2026-10-20 課程地圖「短除法：應用題」→ math/short-division.html?tab=word）
// 2026-10-21：數學多 2 張卡（倍數與公倍數 math/multiples.html、乘法快算 math/multiply.html）→ 8 張卡＋1 個 hidden 入口＝9 個 src
// 2026-10-27：數學多 1 張卡（分數比較大小 math/fraction.html）→ 10 個 src
// 2026-11-01：國語 1 張卡（閱讀素養 100 篇 chinese/reading.html）→ 11 個 src
// 2026-11-01：國語第 2 張卡（成語故事 100 chinese/idioms/idioms.html）→ 12 個 src
// 2026-11-01：社會、自然各 1 個 hidden 入口（🔁 今天要複習 mindmap/<科>.html?review=1，樣板字串、不算在 srcs；入口按鈕在科目首頁上方）→ hidden 2 個
// 2026-11-03：數學 2 個 hidden 入口（紙本錯題 math/paper.html?mistakes=1、類題 30 題 ?set=30；入口在錯題庫的紙本區）→ 14 個 src、hidden 4 個
// 2026-11-05：再 1 個 hidden 入口（約分通分 15 題 ?set=15）→ 15 個 src、hidden 5 個
// 2026-11-06：再 1 個 hidden 入口（期中類題 20 題 ?set=20）→ 16 個 src、hidden 6 個
// 2026-11-06：🎬 動畫教學 1 張卡（math/anim.html）＋anim-a～g（12-22 起 a～ao）hidden 入口（樣板字串，1 處 hidden: true）→ 17 個 src、hidden 7 個
// 2026-11-06：再 1 個 hidden 入口（期中第 15、17 題類題 5 題 ?set=1517）→ 18 個 src、hidden 8 個
// 2026-11-08：國語第 3 張卡（作文 chinese/writing/writing.html）→ 19 個 src
// 2026-11-08：地理「世界篇」🗺️ 歷史地圖 1 張卡（geo/history.html）→ 20 個 src
// 2026-11-09：數學「異分母分數加減」1 張卡（math/fracadd.html，每日清單數學子目標）→ 21 個 src
// 2026-11-24：數學五上單元七「線對稱圖形」1 張卡（math/grade.html?u=g5a7）→ 22 個 src
// 2026-12-02：🗺️ 歷史地圖搬到歷史漫畫（history map 卡）；地理的舊入口留著當 hidden（舊網址 #s/geo/history）→ 23 個 src、hidden 9 個
// 2026-12-03：數學段考模擬 hidden 入口（math/grade.html?mock=…，樣板字串、1 處 hidden: true）→ hidden 10 個
// 2026-12-03：國中國文入口 chinese/jh/jh.html（有冊 ready 才推）→ 24 個 src；國文各課 jc-、國一自然段考模擬、國一社會段考模擬 3 個 hidden（樣板字串）→ hidden 13 個
// 2026-12-07：五上整冊進 MG_BOOKS，線對稱 g5a7 的寫死卡片改由 MG_ALL 樣板產生 → 23 個 src；🧮 每日四則運算 hidden 入口（math/grade.html?daily=ops）→ 24 個 src、hidden 14 個
// 2026-12-31：總複習、段考模擬併進複習區 review/ → 24 個 src、hidden 11 個
ok(srcs.length === 24 && (sj.match(/hidden: true/g) || []).length === 11 && sj.includes('src: `mindmap/${k}.html?review=1`, hidden: true'), 'activity cards: ' + srcs.length);
srcs.forEach(s => ok(nonEmpty(s.split('?')[0]), 'activity src exists: ' + s));

// ---- 社會、自然：心智圖（mindmap/），每單元一張卡，src＝mindmap/<科>.html?u=<單元id> ----
ok(sj.includes('src: `mindmap/${k}.html?u=${x[0]}`'), 'mindmap unit card src template');
['mindmap/social.html', 'mindmap/science.html', 'mindmap/mindmap.js', 'mindmap/mindmap.css', 'mindmap/blanks.js'].concat(['social', 'science'].flatMap(k => mmUnitFiles(k).map(f => 'mindmap/data/' + f)))
  .forEach(rel => ok(nonEmpty(rel), rel + ' exists and is non-empty'));
const mmUnits = {};
['social', 'science'].forEach(k => { const m = new RegExp(k + ': \\[(.*?)\\]\\]', 's').exec(sj); mmUnits[k] = m ? [...m[1].matchAll(/\['([a-z0-9-]+)', '[^']+'/g)].map(x => x[1]) : []; });
// 單元卡＝頁面載入的資料裡的單元（照順序：五上在前、五下在後）
{ const mmD0 = { window: {} }; vm.createContext(mmD0); ['social', 'science'].forEach(k => mmUnitFiles(k).forEach(f => vm.runInContext(readN(path.join(root, 'mindmap', 'data', f)), mmD0)));
  ok(mmUnits.social.join() === mmD0.window.DATA_SOCIAL.units.map(u => u.id).join() && mmUnits.science.join() === mmD0.window.DATA_SCIENCE.units.map(u => u.id).join() && mmUnits.social.length >= 4 && mmUnits.science.length >= 4, 'mindmap unit cards: ' + JSON.stringify(mmUnits)); }
['social', 'science'].forEach(k => {
  const h = readN(path.join(root, 'mindmap', k + '.html'));
  ok(h.includes(`data-subj="${k}"`) && h.includes('../kids-auth.js') && h.includes('../kids-coins.js') && h.includes('mindmap.js'), `mindmap/${k}.html loads auth/coins/engine`);
  [...h.matchAll(/src="([^"]+)"/g)].map(m => m[1].replace(/\?v=[0-9a-f]+$/, '')).forEach(s => ok(nonEmpty(path.join('mindmap', s)), `mindmap/${k}.html script exists: ${s}`));
  const dataSrc = [...h.matchAll(/src="(data\/[^"?]+)(\?v=[0-9a-f]+)?"/g)].map(m => readN(path.join(root, 'mindmap', m[1]))).join('\n');
  mmUnits[k].forEach(id => ok(dataSrc.includes(`id: "${id}", no:`), `mindmap/${k}.html has unit ${id}`));
});
const mmJs = readN(path.join(root, 'mindmap', 'mindmap.js'));
['requireLogin', 'startActivity(SUBJ', "KidsCoins.answer(!!ok, SUBJ)", "type:'practice_round', item:SUBJ + ':' + mode", 'kids_mm_progress', 'kids_social_progress'].forEach(t => ok(mmJs.includes(t), 'mindmap.js has ' + t));
// 練習題一輪抽 15 題（SB.pickQuiz，2026-10-29）：沒答對過 → 錯題庫 → 其他；不重複；不到 15 題全出
{
  const SBq = require(path.join(root, 'mindmap', 'blanks.js')), hq = s => s, qs = Array.from({ length: 40 }, (_, i) => ({ q: 'q' + i }));
  // 2026-12-03 ⭐ 學會了：q 記每題答對幾次（封頂 2），抽題時只有答對 2 次的當「答對過」（排最後）
  ok(mmJs.includes('QN = 15') && mmJs.includes('SB.pickQuiz(u.quiz || [], QN, qHash, learned, mk, R)') && mmJs.includes('if(+q0[h] >= 2) learned[h] = 1') && mmJs.includes('if(right && qk) qBump(uid, qk)'), 'mindmap.js startQuiz draws 15 via pickQuiz (⭐ learned last), counts answered-right per question');
  for (let seed = 1; seed <= 30; seed++) {
    const R = SBq.rng(seed), okS = {}, mkS = {};
    qs.forEach((q, i) => { if (i >= 8) okS[q.q] = 1; if (i >= 8 && i < 20) mkS[q.q] = 1; });   // q0–q7 沒答對過、q8–q19 答對過但在錯題庫、q20–q39 其他
    const p = SBq.pickQuiz(qs, 15, hq, okS, mkS, R), ids = p.map(q => +q.q.slice(1));
    ok(p.length === 15 && new Set(ids).size === 15, 'pickQuiz: 15 questions, no repeats (seed ' + seed + ')');
    ok(ids.filter(i => i < 8).length === 8 && ids.filter(i => i >= 8 && i < 20).length === 7 && !ids.some(i => i >= 20), 'pickQuiz: not-yet-right first, then mistakes, then others (seed ' + seed + ')');
    const p2 = SBq.pickQuiz(qs, 15, hq, Object.fromEntries(qs.map(q => [q.q, 1])), { q30: 1, q31: 1 }, R).map(q => q.q);
    ok(p2.includes('q30') && p2.includes('q31') && new Set(p2).size === 15, 'pickQuiz: all answered right → mistakes first, rest random');
  }
  const small = qs.slice(0, 9).concat([{ q: 'q0' }]);
  ok(SBq.pickQuiz(small, 15, hq, {}, {}, SBq.rng(3)).map(q => q.q).sort().join() === qs.slice(0, 9).map(q => q.q).sort().join(), 'pickQuiz: unit with < 15 questions → all of them once');
  // 抽題會打散順序（練習題一輪、段考、錯題庫、隔天複習）→ 題幹不能靠上一題（2026-11-02）：不得以「承上」「上題」開頭（練習題＋素養題組＋單元測驗＋互動題）
  {
    const all = { window: {} }; vm.createContext(all);
    ['social', 'science'].forEach(k => [...readN(path.join(root, 'mindmap', k + '.html')).matchAll(/src="(data\/[^"?]+\.js)[^"]*"/g)].forEach(m => vm.runInContext(readN(path.join(root, 'mindmap', m[1])), all)));
    const bad = [], seen = { n: 0 }, chk = (u, q) => { seen.n++; if (q && /^\s*(承上|上題)/.test(q.q || '')) bad.push(u + '：' + q.q); };
    [all.window.DATA_SOCIAL, all.window.DATA_SCIENCE].forEach(D => {
      D.units.forEach(u => (u.quiz || []).forEach(q => chk(u.id, q)));
      Object.keys(D.lit || {}).forEach(u => D.lit[u].forEach(g => g.qs.forEach(q => chk(u, q))));
      Object.keys(D.exam || {}).forEach(u => { D.exam[u].qs.forEach(q => chk(u, q)); (D.exam[u].grp ? D.exam[u].grp.qs : []).forEach(q => chk(u, q)); });
      Object.keys(D.ia || {}).forEach(u => D.ia[u].forEach(q => chk(u, q)));
    });
    ok(seen.n > 2500 && !bad.length, 'mindmap: no question stem starts with 承上／上題 (questions are shuffled; ' + seen.n + ' checked): ' + bad.join('｜'));
  }
  const mmQ = { window: {} }; vm.createContext(mmQ);
  mmUnitFiles('social').concat(mmUnitFiles('science')).forEach(f => vm.runInContext(readN(path.join(root, 'mindmap', 'data', f)), mmQ));
  const KMh = require(path.join(root, 'kids-mistakes.js'))._core.hash;
  mmQ.window.DATA_SOCIAL.units.concat(mmQ.window.DATA_SCIENCE.units).forEach(u => {
    ok(new Set(u.quiz.map(q => KMh(q.q))).size === u.quiz.length, u.id + ': quiz texts hash-unique (' + u.quiz.length + ')');
    ok(SBq.pickQuiz(u.quiz, 15, KMh, {}, {}, SBq.rng(7)).length === Math.min(15, u.quiz.length), u.id + ': one round = ' + Math.min(15, u.quiz.length) + ' questions');
    // 循序漸進（2026-11-01）：新手第一輪先把 d:1 出完才出 d:2；一輪內 d 不遞減；答錯的題下一輪一定回來
    const dOf = q => +q.d || 1, n1 = u.quiz.filter(q => dOf(q) === 1).length;
    for (let seed = 1; seed <= 5; seed++) {
      const R = SBq.rng(seed * 11), r1 = SBq.pickQuiz(u.quiz, 15, KMh, {}, {}, R), ds = r1.map(dOf);
      ok(ds.slice(0, n1).every(d => d === 1) && !ds.slice(n1).includes(1), u.id + ': newbie round 1 is d:1 first (seed ' + seed + ')');
      ok(ds.every((d, i) => !i || ds[i - 1] <= d), u.id + ': round order d non-decreasing (seed ' + seed + ')');
      const okS = {}, mkS = {}; r1.forEach((q, i) => { if (i < 13) okS[KMh(q.q)] = 1; else mkS[KMh(q.q)] = 1; });   // 前 13 題答對、最後 2 題答錯
      const r2 = SBq.pickQuiz(u.quiz, 15, KMh, okS, mkS, R).map(q => KMh(q.q));
      ok(Object.keys(mkS).every(h => r2.includes(h)) && !Object.keys(okS).some(h => r2.includes(h)), u.id + ': round 2 brings back the 2 wrong ones, no answered-right (seed ' + seed + ')');
    }
  });
  // 混合難度：各層內照 d 小到大；錯題庫（答對過但還在錯題庫）仍排在「其他」前面
  {
    const mq = Array.from({ length: 30 }, (_, i) => ({ q: 'm' + i, d: 3 - (i % 3) })), okA = Object.fromEntries(mq.map(q => [q.q, 1]));
    for (let seed = 1; seed <= 10; seed++) {
      const p = SBq.pickQuiz(mq, 15, hq, okA, { m0: 1, m3: 1 }, SBq.rng(seed)).map(q => q.q);   // m0、m3 是 d:3 的錯題
      ok(p.includes('m0') && p.includes('m3'), 'pickQuiz: mistakes (d:3) still picked before others (seed ' + seed + ')');
      ok(p.map(s => mq[+s.slice(1)].d).every((d, i, a) => !i || a[i - 1] <= d), 'pickQuiz: mixed round order d non-decreasing (seed ' + seed + ')');
    }
    ok(SBq.pickQuiz(mq, 15, hq, {}, {}, SBq.rng(5)).map(q => q.d).join('') === '111111111122222' &&SBq.pickQuiz(mq.slice(0, 12), 15, hq, {}, {}, SBq.rng(5)).map(q => q.d).join('') === '111122223333', 'pickQuiz: tier 0 by d ascending; < 15 → all, d sorted');
  }
}
ok(!fs.existsSync(path.join(root, 'social')) || fs.readdirSync(path.join(root, 'social'), { recursive: true }).every(f => fs.statSync(path.join(root, 'social', f)).isDirectory()), 'old social/ folder has no files (moved to mindmap/)');
// 部署排除：demo、測試、.md 不上線
{
  const dc = readN(path.join(root, 'deploy_copy.py'));
  ok(/parts\[0\] == "mindmap"/.test(dc) && dc.includes('"_demo"') && dc.includes('"test"'), 'deploy_copy skips mindmap/test, mindmap/_demo, .md');
}
// 講義互連與下載鈕：連到的檔案都在 web/，不再指向退場的 kids-ai
const WEB = 'https://yoda-wcyc.github.io/Kids-Station/game/scratch-td/web/';
fs.readdirSync(path.join(root, 'game/scratch-td/web')).filter(f => f.endsWith('.html')).forEach(f => {
  const h = readN(path.join(root, 'game/scratch-td/web', f));
  ok(!h.includes('kids-ai') && !h.includes('小朋友學 AI'), f + ' has no kids-ai link/brand');
  [...h.matchAll(/href="([^"#]+)(#[^"]*)?"/g)].map(m => m[1]).filter(u => !/^https:\/\/cdn\./.test(u)).forEach(u => {
    const local = u.startsWith(WEB) ? u.slice(WEB.length) : u;
    ok(!/^https?:/.test(local) && nonEmpty('game/scratch-td/web/' + local), `${f} link ok: ${u}`);
  });
});
['ai/hallucinate.html', 'ai/ask-well.html', 'ai/secrets.html'].forEach(f => ok(!readN(path.join(root, f)).includes('kids-ai'), f + ' has no kids-ai link'));

// ---- 已取消的功能不可殘留（手寫、上傳）----
['engine.js', 'app.js', 'README.md'].forEach(f => {
  const s = readN(path.join(root, f));
  ['inputtools', 'handwrit', '上傳網址', 'Code.gs', 'ke_upload'].forEach(bad => ok(!s.includes(bad), `${f} still contains ${bad}`));
});
ok(!fs.existsSync(path.join(root, 'gas')), 'gas folder removed');

// ---- 單元完成＋課程地圖（2026-10-20）：completion.js 判定、kids-done.js 補存＋頁首橫幅、map.html；規則細節在 test/completion.test.js ----
{
  ['completion.js', 'kids-done.js', 'map.html'].forEach(f => ok(nonEmpty(f), f + ' exists'));
  const loads = (f, pre) => { const h = readN(path.join(root, f)), at = s => h.search(new RegExp('<script src="' + (pre + s).replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?"></script>'));
    return at('syncmerge.js') >= 0 && at('syncmerge.js') < at('completion.js') && at('completion.js') < at('kids-done.js'); };
  [['index.html', ''], ['map.html', ''], ['mindmap/social.html', '../'], ['mindmap/science.html', '../'], ['math/balance.html', '../'], ['math/short-division.html', '../'], ['math/multiples.html', '../'], ['math/multiply.html', '../'], ['math/fraction.html', '../'], ['math/grade.html', '../'], ['ai/hallucinate.html', '../'], ['ai/ask-well.html', '../'], ['ai/secrets.html', '../']]
    .forEach(([f, pre]) => ok(loads(f, pre), f + ' loads syncmerge.js → completion.js → kids-done.js'));
  ['ai/hallucinate.html', 'ai/ask-well.html', 'ai/secrets.html'].forEach(f => { const h = readN(path.join(root, f)); ok(h.includes("KidsDone.record('ai'") && h.includes('KidsDone.mount(') && h.includes('id="kdone"'), f + ': records 玩完 + banner'); });
  // AI 三頁練習題（2026-11-01）：GAME.practice 每頁 ≥30 題；每輪 draw() 抽 PN 題（10～15）、不重複、不改題庫順序；練習題錯題用固定 id
  ['ai/hallucinate.html', 'ai/ask-well.html', 'ai/secrets.html'].forEach(f => {
    const h = readN(path.join(root, f)), P = JSON.parse(h.match(/^const GAME = (.*);$/m)[1]).practice;
    ok(Array.isArray(P) && P.length >= 30 && new Set(P.map(p => p.id)).size === P.length && new Set(P.map(p => p.q)).size === P.length, f + ': practice ≥30, unique id/q');
    ok(P.every(p => /^p\d\d$/.test(p.id) && p.q && p.peek && p.opts.length === 3 && new Set(p.opts).size === 3 && [0, 1, 2].includes(p.correct)), f + ': practice items well-formed (3 opts, 1 correct)');
    ok([0, 1, 2].every(c => P.filter(p => p.correct === c).length >= P.length / 5), f + ': correct position spread over A/B/C');
    ok(P.filter(p => { const L = p.opts.map(o => [...o].length), m = Math.max(...L); return L[p.correct] === m && L.filter(x => x === m).length === 1; }).length <= P.length / 2, f + ': correct is not usually the longest option');
    const PN = +h.match(/PN = (\d+)/)[1], draw = new Function('return ' + h.match(/function draw\(a,n\)\{.*\}/)[0])(), ids = P.map(p => p.id).join(), seen = new Set();
    let good = PN >= 10 && PN <= 15;
    for (let t = 0; t < 300 && good; t++) { const d = draw(P, PN); d.forEach(p => seen.add(p.id)); good = d.length === PN && new Set(d.map(p => p.id)).size === PN && d.every(p => P.includes(p)); }
    ok(good && seen.size === P.length && P.map(p => p.id).join() === ids, f + ': draw ' + PN + ' distinct per round, covers whole pool, pool untouched');
    ok(h.includes('ROUNDS=GAME.rounds.concat(practiceRounds())') && h.includes("pg+'|'+(r.id||idx)") && h.includes('onclick="practice()"') && h.includes("startActivity('ai',practice)"), f + ': practice wired (4 關＋抽題、錯題 id、再練 PN 題走登入＋額度)');
  });
  const appJs = readN(path.join(root, 'app.js')), mmJs2 = readN(path.join(root, 'mindmap', 'mindmap.js')), sdH = readN(path.join(root, 'math', 'short-division.html')), balH = readN(path.join(root, 'math', 'balance.html'));
  ok(appJs.includes("KidsDone.record('tb', Q.cfg.tb") && appJs.includes("KidsDone.mount($('#kdb'), 'tb:'") && sj.includes('href="map.html"'), 'app.js: exam score saved, textbook banner；課程地圖連結在科目頁底（subjects.js，2026-12-02）');
  ok(mmJs2.includes("doneRec('czFirst', Math.round(first / s.n * 100))") && !mmJs2.includes("doneRec('cz',") && mmJs2.includes("doneRec('qz'") && mmJs2.includes("'mm:' + pk(u.id)"), 'mindmap.js: 考考自己存第一次答對率（czFirst）／練習題 best saved, banner');
  ok(/function blankRetry\(\)\{ var k = popKey; czMiss\(k\);/.test(mmJs2) && /function blankShow\(\)\{[^}]*czMiss\(popKey\)/.test(mmJs2) && mmJs2.includes('b.tries = (b.tries || 0) + 1; czMiss(popKey);'), 'mindmap.js: 再答一次／看答案／答錯 → 那格不算第一次答對');
  ok(sdH.includes("KidsDone.record('sd', T.lv") && sdH.includes("KidsDone.record('gw', W.lv") && sdH.includes("'math:gw' : 'math:sd'") && balH.includes("KidsDone.record('bal'") && balH.includes("'math:balance'"), 'math pages: records + banners');
  ok(readN(path.join(root, 'account.html')).includes('href="map.html"'), 'account.html: 課程地圖 entry');
  const syncJs = readN(path.join(root, 'sync.js'));
  ok(syncJs.includes("K_DONE = 'kids_done'") && syncJs.includes('done: ld(K_DONE, {})') && /WATCH = \[[^\]]*K_DONE\]/.test(syncJs), 'sync.js: kids_done synced (read, write, watch)');
  require('./completion.test.js');
  // 三座年級島 WP-I（12-04）：課程地圖分島、catalog() 不篩、國二英文算國二島四區、熱度圖分島、同步 +0 B → test/islands-map.test.js
  require('./islands-map.test.js');
  // 四座年級島（12-22 國三島）：四島不混、只有動畫的國二／國三數學、舊裝置和國三舊使用者的年級設定 → test/four-islands.test.js
  { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'four-islands.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/four-islands.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '')); }
  // 單元做過幾次＋做滿 2 次上鎖（2026-11-16，kids-lock.js）：計數、鎖、安全閥、找下一個、合併、解鎖、回推、網址、頁面接線 → test/kids-lock.test.js
  require('./kids-lock.test.js');
  // 每日清單「學過 2 次就不算」（2026-11-21）：計入／不計入、答錯不算、錯題重練、優先出新題、全部學會、跨裝置、舊日期不重算 → test/norepeat.test.js
  require('./norepeat.test.js');
}

// ---- 國語〈閱讀素養 100 篇〉（2026-11-01）：資料格式、四層次、題數、d 遞增、單選唯一正解、開放題要點、id 唯一 → test/chinese-reading.test.js；
//      這裡對接線：完成紀錄 done.zh 同步（聯集、最早時間）、課程地圖 zh:L1～L4、頁面載入全站機制、科目卡＋錯題庫路由 ----
{
  const KC2 = require(path.join(root, 'completion.js')), C = SM.canon;
  const a = { zh: { 'zh1-01': 300, 'zh2-01': 500 } }, b = { zh: { 'zh1-01': 200, 'zh3-01': 400, 'bad key!': 1 } }, m = SM.mergeDone(a, b);
  ok(C(m.zh) === C({ 'zh1-01': 200, 'zh2-01': 500, 'zh3-01': 400 }) && C(SM.mergeDone(m, a)) === C(m) && C(SM.mergeDone(b, a)) === C(m), 'done.zh: union, earliest time, commutative, idempotent');
  ok(C(KC2.record({}, 'zh', 'zh1-01', 83, 1000).zh) === C({ 'zh1-01': 1000 }) && KC2.record({ zh: { 'zh1-01': 5 } }, 'zh', 'zh1-01', 90, 9000).zh['zh1-01'] === 5, 'record zh: first completion time kept');
  const zcat = require(path.join(root, 'chinese', 'data', 'catalog.js')), D2 = { zhCatalog: zcat };
  const r1 = KC2.evaluate('zh:L1', D2, { done: {} }), r2 = KC2.evaluate('zh:L1', D2, { done: { zh: { 'zh1-01': 1 } } });
  const r3 = KC2.evaluate('zh:L1', D2, { done: { zh: Object.fromEntries(zcat.filter(c => c.lv === 1).map(c => [c.id, 1])) } });
  const nL1 = zcat.filter(c => c.lv === 1).length;   // 2026-12-03 第二批上線：L1 75 篇
  ok(nL1 === 75 && r1.status === 'todo' && r2.status === 'doing' && r2.pct === Math.round(100 / nL1) && r3.status === 'done', 'completion zh:L1 todo → doing 1/' + nL1 + ' → done ' + nL1 + '/' + nL1);
  const cat2 = KC2.catalog(D2), zs = cat2.find(s => s.k === 'chinese');
  ok(zs && zs.units.map(u => u.key).join() === 'zh:L1,zh:L2,zh:L3,zh:L4' && !KC2.catalog({}).some(s => s.k === 'chinese'), 'map: 國語閱讀 L1–L4 units (only when the catalog is loaded)');
  const rh = readN(path.join(root, 'chinese', 'reading.html')), rj = readN(path.join(root, 'chinese', 'reading.js'));
  ['../kids-auth.js', '../kids-coins.js', '../kids-mistakes.js', '../syncmerge.js', '../completion.js', '../kids-done.js', '../sync.js', '../quizkit.js', 'reading-core.js', 'data/catalog.js', 'reading.js']
    .forEach(s => ok(new RegExp('<script src="' + s.replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?"></script>').test(rh), 'chinese/reading.html loads ' + s));
  // 2026-12-03 按需載入：頁面不直接載任何文章檔（進某篇才由 reading.js 載 data/setN.js）
  ok(!/<script src="data\/set\d+\.js/.test(rh) && !/<script src="idioms\/data\/set\d+\.js/.test(rh) && rj.includes("'data/set' + c.set + '.js'") && rj.includes('function artOpen(id)') && rj.includes('loadJs(setSrc(id)).then') && /Promise\.all\(\[loadAll\(Object\.keys\(src\)\), [^\n]*ZhIdiom\.need\(cyIds, [^\n]*\]\)\s*\.then\(function \(\) \{ mkPaint\(/.test(rj), 'chinese/reading.html loads only the catalog; reading.js loads data/setN.js on demand; mistakes mode waits for both reading sets and idiom sets');   // 錯題模式：閱讀檔＋成語檔一起等完才畫
  ok(rj.includes("KidsCoins.answer(!!ok, 'chinese')") && rj.includes("coinRound('chinese:reading'") && rj.includes("coinRound('chinese:mistakes'") && rj.includes("KidsMistakes.record('chinese'") && rj.includes("KidsDone.record('zh'") && rj.includes("A.startActivity('chinese'"), 'reading.js: coins, mistakes, done, activity wired');
  const sj = readN(path.join(root, 'subjects.js')), mh = readN(path.join(root, 'map.html')), kc = require(path.join(root, 'kids-coins.js'))._core;
  ok(sj.includes("src: 'chinese/reading.html'") && !sj.includes('國語準備中') && mh.indexOf('chinese/data/catalog.js') > 0 && mh.indexOf('chinese/data/catalog.js') < mh.indexOf('kids-done.js'), 'subjects.js 國語卡、map.html 載入目錄');
  ok(kc.validEvent({ event_id: 'e-1', type: 'practice_round', item: 'chinese:reading', correct: 5, total: 6 }) && kc.validEvent({ event_id: 'e-2', type: 'practice_round', item: 'chinese:mistakes', correct: 5, total: 5 }) && !kc.validEvent({ event_id: 'e-3', type: 'practice_round', item: 'chinese:quiz', correct: 5, total: 5 }), 'kids-coins: chinese:reading／chinese:mistakes whitelisted');
  require('./chinese-reading.test.js');
}
// ---- 國語〈成語故事 100〉（2026-11-01）：資料格式、題數、單選、出處、組卷、解鎖 → test/chinese-idiom.test.js；
//      這裡對接線：done.cy 同步、課程地圖 cy:L1～L4／cy:U1～U10、頁面載入、學習幣 item、錯題 id 與大小、只練錯題（reading.js）、科目卡 ----
{
  const KC2 = require(path.join(root, 'completion.js')), C = SM.canon, CYc = require(path.join(root, 'chinese', 'idioms', 'idiom-core.js'));
  const a = { cy: { cy001: 300, cyu01: 500 } }, b = { cy: { cy001: 200, cyr01: 250, cyall: 400, 'bad key!': 1 } }, m = SM.mergeDone(a, b);
  ok(C(m.cy) === C({ cy001: 200, cyall: 400, cyr01: 250, cyu01: 500 }) && C(SM.mergeDone(m, a)) === C(m) && C(SM.mergeDone(b, a)) === C(m), 'done.cy: union, earliest time, commutative, idempotent');
  ok(C(KC2.record({}, 'cy', 'cy001', 83, 1000).cy) === C({ cy001: 1000 }) && KC2.record({ cy: { cy001: 5 } }, 'cy', 'cy001', 90, 9000).cy.cy001 === 5, 'record cy: first completion time kept');
  const ccat = require(path.join(root, 'chinese', 'idioms', 'data', 'catalog.js')), D3 = { cyCatalog: ccat }, L1 = ccat.idioms.filter(c => c.lv === 1 && c.ready).map(c => c.id);   // 2026-12-03 只算已上線的（第二批還沒上線的不擋 L1 完成）
  const all = { cy: Object.fromEntries(ccat.idioms.map(c => c.id).concat(ccat.readings.map(r => r.id), ccat.readings.map(r => 'cyu' + String(r.unit).padStart(2, '0')), ['cyall']).map(id => [id, 1.8e12])) };
  ok(SM.bytes(SM.normDone(all)) < 12 * 1024 && Object.keys(SM.normDone(all).cy).length === 361 && Object.keys(SM.docDone(all).cy).length === 121, 'done.cy at maximum (361 ids local, 121 first-batch ids in the doc): ' + SM.bytes(SM.normDone(all)) + ' B local, ' + SM.bytes(SM.docDone(all)) + ' B in the doc');
  const e1 = KC2.evaluate('cy:L1', D3, { done: {} }), e2 = KC2.evaluate('cy:L1', D3, { done: { cy: { cy001: 1 } } }), e3 = KC2.evaluate('cy:L1', D3, { done: { cy: Object.fromEntries(L1.map(id => [id, 1])) } });
  ok(L1.length === 75 && e1.status === 'todo' && e2.status === 'doing' && e2.pct === Math.round(100 / 75) && e3.status === 'done', 'completion cy:L1 todo → doing 1/75 → done 75/75（第二批上線：L1 25＋50）');
  ok(KC2.evaluate('cy:U1', D3, { done: {} }).status === 'todo' && KC2.evaluate('cy:U1', D3, { done: { cy: { cyu01: 1 } } }).status === 'done' && KC2.evaluate('cy:U10', D3, { done: { cy: { cyu10: 1 } } }).status === 'done' && KC2.evaluate('cy:U30', D3, { done: { cy: { cyu30: 1 } } }).status === 'done' && !KC2.evaluate('cy:U31', D3, { done: { cy: { cyu31: 1 } } }), 'completion cy:U1～U30 = 單元測驗通過（done.cy.cyu01…；2026-12-03 第二批到 30 單元）');
  const cys = KC2.catalog(D3).find(s => s.k === 'idioms');
  ok(cys && cys.name === '成語故事' && cys.icon === '📜' && cys.units.map(u => u.key).join() === 'cy:L1,cy:L2,cy:L3,cy:L4,' + [...new Set(ccat.idioms.filter(c => c.ready).map(c => c.unit))].map(k => 'cy:U' + k).join() && cys.units.length === 4 + ccat.idioms.filter(c => c.ready).length / 10 && !KC2.catalog({}).some(s => s.k === 'idioms'), 'map: 📜 成語故事 L1–L4 + 已上線單元的單元測驗 (only when the catalog is loaded)');
  const ih = readN(path.join(root, 'chinese', 'idioms', 'idioms.html')), ij = readN(path.join(root, 'chinese', 'idioms', 'idioms.js'));
  ['../../kids-auth.js', '../../kids-coins.js', '../../kids-mistakes.js', '../../syncmerge.js', '../../completion.js', '../../kids-done.js', '../../sync.js', '../../quizkit.js', '../reading-core.js', 'idiom-core.js', 'data/catalog.js', 'idioms.js']
    .forEach(s => ok(new RegExp('<script src="' + s.replace(/[.]/g, '\\.') + '(\\?v=[0-9a-f]+)?"></script>').test(ih), 'chinese/idioms/idioms.html loads ' + s));
  // 2026-12-03 按需載入：頁面不直接載 set 檔（列表只用目錄），idioms.js 用 ZhIdiom.need 載用到的那幾檔
  ok(!/<script src="data\/set\d+\.js/.test(ih) && ij.includes('CY.need(want') && ij.indexOf('CY.need(want') < ij.lastIndexOf('listView()'), 'chinese/idioms/idioms.html: set files loaded on demand (ZhIdiom.need), not by <script>');
  ok(/var WIRE = true;/.test(ij) && ij.includes("KidsCoins.answer(!!ok, 'chinese')") && ij.includes("'chinese:idioms-test' : 'chinese:idioms'") && ij.includes("KidsMistakes.record('chinese'") && ij.includes("KidsDone.record('cy'") && ij.includes("A.startActivity('chinese'"), 'idioms.js: WIRE on — coins, mistakes, done, activity wired');
  const rh2 = readN(path.join(root, 'chinese', 'reading.html')), rj2 = readN(path.join(root, 'chinese', 'reading.js'));
  ['idioms/idiom-core.js'].forEach(s => ok(rh2.indexOf(s) > rh2.indexOf('../quizkit.js') && rh2.indexOf(s) < rh2.search(/src="reading[.]js/) && rh2.includes('<script src="' + s), 'chinese/reading.html loads ' + s + ' (只練錯題也出成語題)'));
  ok(rj2.includes("loadJs('idioms/data/catalog.js')") && rj2.includes('ZhIdiom.need(cyIds'), 'reading.js: 有成語錯題才載成語目錄，再用 ZhIdiom.need 載那幾題所在的檔（2026-12-03 按需載入）');
  ok(rj2.includes('function cyArt(id)') && rj2.includes("/^cy/.test(e.p.a) ? cyArt(e.p.a)"), 'reading.js: 只練錯題 finds idiom questions (cy…／cyr…)');
  const sj3 = readN(path.join(root, 'subjects.js')), mh3 = readN(path.join(root, 'map.html')), kc3 = require(path.join(root, 'kids-coins.js'))._core;
  ok(sj3.includes("src: 'chinese/idioms/idioms.html'") && sj3.includes("icon: '📜'") && mh3.indexOf('chinese/idioms/data/catalog.js') > 0 && mh3.indexOf('chinese/idioms/data/catalog.js') < mh3.indexOf('kids-done.js'), 'subjects.js 成語卡、map.html 載入成語目錄');
  ok(kc3.validEvent({ event_id: 'e-1', type: 'practice_round', item: 'chinese:idioms', correct: 7, total: 8 }) && kc3.validEvent({ event_id: 'e-2', type: 'practice_round', item: 'chinese:idioms-test', correct: 18, total: 20 }) && !kc3.validEvent({ event_id: 'e-3', type: 'practice_round', item: 'chinese:idiom', correct: 5, total: 5 }), 'kids-coins: chinese:idioms／chinese:idioms-test whitelisted');
  // 錯題：id＝成語:題、分類「成語」；p 截到 120 字（遠小於 MK_P），normMk 全收（活的錯題不設上限；成語全錯約 310KB）
  const vmc = { window: {} }; vm.createContext(vmc); [0, 1, 2, 3].forEach(n => vm.runInContext(readN(path.join(root, 'chinese', 'idioms', 'data', 'set' + n + '.js')), vmc));
  const owners = vmc.window.DATA_CY.map(it => [it, it.rq.concat(it.pq, it.xq)]).concat(vmc.window.DATA_CY_READ.map(r => [r, r.qs]));
  const ps = owners.flatMap(([o, qs]) => qs.filter(q => !CYc.isOpen(q)).map(q => [CYc.mkId(o, q), CYc.mkP(o, q)]));
  const mkDoc = SM.normMk({ chinese: Object.fromEntries(ps.map(([id, p]) => [id, { c: 0, w: 1, t: 1.8e12, u: 1.8e12, p }])) });
  ok(ps.length > 1000 && ps.every(([id, p]) => /^cyr?\d+:[rpxq]\d$/.test(id) && p.t === '成語' && JSON.stringify(p).length < 1000) && Object.keys(mkDoc.chinese).length === ps.length && SM.bytes(mkDoc) < 400 * 1024 && Object.values(mkDoc.chinese).every(e => e.p && e.p.t === '成語'), 'idiom mistakes: id 成語:題, t 成語, p small, kept by normMk (' + ps.length + ' auto-graded questions, all wrong = ' + SM.bytes(mkDoc) + ' B)');
  require('./chinese-idiom.test.js');
}
// 國語〈作文〉（2026-11-08）：目錄 50 題 22 課、每題每課一支檔、資料格式、審題正解在題目裡、四段、課程練習單一正解、心智圖、頁面載入 → test/chinese-writing.test.js
require('./chinese-writing.test.js');
// 社會、自然〈🧩 素養題組〉40 組 160 題（2026-11-01）：資料格式、題數、d 遞增、單選唯一正解、開放題要點、錯題 id、頁面接線 → test/mindmap-literacy.test.js
require('./mindmap-literacy.test.js');
// 社會〈🗺️ 互動圖題〉60 題、自然〈🧪 實驗模擬〉40 題（2026-11-02）：資料、熱區不重疊、時間軸順序、模擬數學關係 → test/interactive.test.js
require('./interactive.test.js');
// 社會、自然〈🃏 名詞閃卡〉＋〈🔁 隔天複習〉（2026-11-01）：卡片 ref 指得到、沒有籠統詞、id 唯一 → test/flashcards.test.js；1 → 3 → 7 天、答錯回 1 天、畢業、舊錯題當今天到期、台北時間 → test/spaced-review.test.js
require('./flashcards.test.js');
require('./syllables.test.js');   // 音節底線（2026-11-23）
require('./spaced-review.test.js');
// 首頁學習島（2026-11-16，island.js／island.css）：時段、任務對應島、成長階段、連續天數、首頁接線 → test/island.test.js；
// 首頁結構（2026-12-02 新地圖）：#assist 在 #home 裡、學習島在 #island/g5|g7|g8（12-04 三座年級島；舊 #all 自動導向目前的島）；island.js 在 app.js 後面
require('./island.test.js');
// 🤖 AI・機器人實驗室（2026-12-02，ailab/）：規則、直譯器、判定、每關正解、進度、程式庫、pg Bs1～3 → test/ailab.test.js
require('./ailab.test.js');
{ const ap = readN(path.join(root, 'app.js')); ok(!ap.includes('class="tile hs-c"') && /const PHOTO_ON = (true|false);/.test(ap) && ['ht-photo', 'ht-review', 'ht-all'].every(id => ap.includes(`'${id}'`)) && ap.includes('id="hs-parent" href="#parent"') && ap.includes('${shareRow()}'), '新首頁（2026-12-02）：9 張科目卡拿掉；大按鈕 📸（PHOTO_ON 開關）📕 📚＋角落家長區；分享移到家長區・帳號');
  ok(ap.includes('function pLearn(sub, sub2)'), 'app.js pLearn 收 sub2（#learn/words/<來源>；2026-11-15 少了這個參數，單字卡頁 ReferenceError）'); }
['social', 'science'].forEach(k => { const h = readN(path.join(root, 'mindmap', k + '.html')); ok(h.includes(`<script src="data/${k}/cards.js`) && h.indexOf('kids-mistakes.js') < h.indexOf('<script src="mindmap.js'), `mindmap/${k}.html loads cards.js (flashcards) and kids-mistakes.js before mindmap.js`); });

ok(E.itemSet('word:may-month').length === 6 && E.itemSet('word:may').length === 6 && E.get('w:may-month:zh2en').answer === 'May' && E.get('w:may:zh2en').answer === 'may', 'May / may keep separate ids');
// 2026-10-26：補 4 個名詞詞條（同拼字、不同 id）——中文跟同字其他詞條分得開；fall／autumn、kind／sort 互收；同拼字不互當干擾
{
  const NN = { 'fall-season': ['fall', '秋天（美式說法）'], 'watch-wrist': ['watch', '手錶'], 'kind-type': ['kind', '種類'], 'second-time': ['second', '秒（時間單位）'] };
  Object.entries(NN).forEach(([id, [sp, zh]]) => { const w = W.find(x => x.id === id), sib = W.filter(x => x.w === sp && x !== w);
    ok(w && w.pos === 'n' && w.zh === zh && w.src === 'moe1200' && sib.length === 1 && sib[0].pos !== 'n' && sib[0].zh !== zh && E.get('w:' + id + ':zh2en').answer === sp && E.get('w:' + KE.wordKey(sib[0]) + ':zh2en').answer === sp, 'noun entry beside same-spelling word: ' + id); });
  const ty = id => E.get('w:' + id + ':type'), xt = id => E.get('w:' + id + ':extype');
  ok(E.check(ty('fall-season'), 'autumn').ok && E.check(ty('autumn'), 'fall').ok && E.check(ty('kind-type'), 'sort').ok && E.check(ty('sort'), 'kind').ok && !E.check(ty('fall'), 'autumn').ok && !E.check(ty('kind'), 'sort').ok, 'fall↔autumn, kind(n)↔sort typed both ways; verb fall / adj kind do not take them');
  ok(xt('fall-season').answer === 'fall' && E.check(xt('fall-season'), 'autumn').ok && xt('second-time').answer === 'seconds' && xt('watch-wrist').prompt === '爸爸送我一支新手錶當生日禮物。' && xt('kind-type').sub.startsWith('What ___ of fruit'), 'new noun ex-typing blanks');
  const same = W.filter(w => W.some(x => x !== w && x.w.toLowerCase() === w.w.toLowerCase()));
  for (let i = 0; i < 40; i++) same.forEach(w => { const k = KE.wordKey(w), o = same.filter(x => x !== w && x.w.toLowerCase() === w.w.toLowerCase());
    const e2z = E.get('w:' + k + ':en2zh'), li = E.get('w:' + k + ':listen'), z2e = E.get('w:' + k + ':zh2en');
    ok(!e2z.options.some(z => o.some(x => x.zh === z)) && li.options.filter(x => x.toLowerCase() === w.w.toLowerCase()).length === 1 && z2e.options.filter(x => x.toLowerCase() === w.w.toLowerCase()).length === 1, 'same-spelling entries never distract each other: ' + k); });
}

// ---- 2026-10-25 打字保底：每一組／小測驗／課本專屬練習與考試／一般練習回合都要「打字 ≥ 3、中翻英打字 ≥ 2、打字排最後」（全部逐一跑）----
{
  const isZ = q => q.type === 'zh2en-type', TL = qs => { const t = qs.map(q => KE.isTyped(q)); return t.every((x, i) => !i || x || !t[i - 1]); };
  const rule = (qs, nT, nZ) => qs.filter(q => KE.isTyped(q)).length >= nT && qs.filter(isZ).length >= nZ && TL(qs);
  const stat = { set: 0, tb: 0, round: 0 };
  // 1) 練習這組：單字、片語、字根、句型、文法（含口說的完整組＋口說關掉時的解鎖組）
  allItems.forEach(id => {
    const full = E.drill(id, new Set()), un = E.itemSet(id).map(q => E.get(q));
    ok(rule(full, 3, 2) && rule(un, 3, 2), 'set typed≥3 zh≥2 typed last: ' + id + ' ' + full.map(q => q.type));
    stat.set++;
  });
  // 新題：答案自己判對、alts 都收；舊進度、學會紀錄不受影響（新 id 都是 setOnly，一般練習不出）
  const NEW = E.meta.filter(m => /:(extype|zh[12])$/.test(m.id) && /^(w|ph|r):/.test(m.id));
  ok(NEW.length === W.length + PH.length + R.length * 2 && NEW.every(m => m.setOnly && m.type === 'zh2en-type'), 'new zh→en typed: one per word / phrase, two per root, set-only: ' + NEW.length);
  NEW.forEach(m => { const q = m.make(); ok(q.prompt && q.input === 'type' && !q.options && E.check(q, q.answer).ok && E.check(q, q.answer.toUpperCase() + '.').ok && (q.alts || []).every(a => E.check(q, a).ok) && /[一-鿿]/.test(q.prompt), 'new typed self-check (Chinese prompt) ' + m.id); });
  W.forEach(w => { const q = E.get(`w:${KE.wordKey(w)}:extype`);
    if (q.prompt === w.exZh) ok((q.sub.match(/___/g) || []).length === 1 && q.sub.split('（打出空格')[0].replace('___', q.answer) === w.ex && q.sub.includes(w.zh), 'word ex-typing: blank once, refills the example ' + w.w);
    else ok(q.prompt === w.zh && q.answer === w.w && q.sub.includes(`第一個字母是 ${w.w[0]}`) && q.sub.includes(KE.POS[w.pos]), 'word typing fallback: zh + pos + first letter ' + w.w); });
  const wFall = W.filter(w => E.get(`w:${KE.wordKey(w)}:extype`).prompt !== w.exZh).map(w => w.w);
  ok(wFall.join() === 'as,do,hide,bless', 'words without a usable example blank (twice in the sentence; bless is inside quotes): ' + wFall);
  ok(E.get('w:banana:extype').answer === 'bananas' && E.get('w:banana:extype').sub.includes('改形式') && E.get('w:apple:extype').sub.startsWith(W.find(w => w.w === 'apple').ex.replace(/apple/i, '___').slice(0, 3)), 'word ex-typing: inflected form + hint');
  PH.forEach(p => { const q = E.get(`ph:${p.id}:extype`), long = p.ex.trim().split(/\s+/).length > 10;
    ok(q.prompt === p.exZh && (long ? q.sub.includes('那半句') && q.sub.includes('___') && q.sub.split('：').pop().replace('___', q.answer) === p.ex && q.answer.toLowerCase().includes((p.form || p.p).toLowerCase()) && q.answer.split(/\s+/).length <= 10 : q.answer === p.ex), 'phrase ex-typing (half when > 10 words) ' + p.id);
    ok(!/,/.test(q.answer) || E.check(q, q.answer.replace(/,/g, '')).ok, 'phrase ex-typing: commas optional ' + p.id); });
  ok(E.get('ph:on-the-other-hand:extype').answer === 'On the other hand, it is not very good.' && E.check(E.get('ph:on-the-other-hand:extype'), 'on the other hand it is not very good').ok, 'long phrase example → half sentence');
  R.forEach(r => [1, 2].forEach(i => { const q = E.get(`r:${KE.slug(r.p)}:zh${i}`); ok(r.words.some(x => x.w === q.answer) && q.sub.includes(r.p) && (q.alts || []).every(a => r.words.some(x => x.w === a)), 'root zh→en: answer is its example word ' + r.p + i); }));
  ok(R.every(r => E.get(`r:${KE.slug(r.p)}:zh1`).answer !== E.get(`r:${KE.slug(r.p)}:zh2`).answer), 'root zh1 / zh2 are different words (every root has ≥ 2)');
  // 2) 「學會了」小測驗：每一類、每個項目、隨機抽 5 次
  for (let k = 0; k < 5; k++) allItems.forEach(id => { const g = E.gate(id, new Set(E.itemSet(id))), gr = /^grammar:/.test(id);
    ok(g && g.total === (gr ? 5 : 3) && g.need === (gr ? 4 : 3) && rule(g.qs, 3, 2) && (gr || g.qs.every(q => KE.isTyped(q))) && new Set(g.ids).size === g.ids.length, 'gate typed rule ' + id); });
  // 3) 課本單元：專屬練習（含／不含 🎤）與考試，每個單元各跑 30 次
  TBK.forEach(u => { for (let k = 0; k < 30; k++) {
    const a = E.tbPractice(u.id, { speak: true }), b = E.tbPractice(u.id, { speak: false }), ex = E.tbExam(u.id);
    ok(a.length === 13 && b.length === 12 && rule(a, 3, 2) && rule(b, 3, 2), 'tb practice typed≥3 zh≥2 typed last ' + u.id);
    ok(ex.length === 20 && ex.reduce((s, q) => s + q.pts, 0) === 100 && ex.filter(q => KE.isTyped(q)).length >= 3 && ex.filter(isZ).length >= 2, 'tb exam typed≥3 zh≥2, 100 pts ' + u.id);
  } stat.tb++; });
  // 🎤 口語對話考試（E.tbOral，五上 U1–U2，2026-11-01）明確排除在打字保底之外：這是純口語考試，打字保底（打字 ≥ 3、中翻英 ≥ 2）的本意是書寫練習，
  // 口語考試不適用。這裡反過來斷言它一題打字都沒有、20 題全是 🎤；題庫、用字範圍、判分的細項在 test/oral.test.js
  TBK.filter(u => u.oral).forEach(u => { for (let k = 0; k < 30; k++) { const o = E.tbOral(u.id);
    ok(o.length === 20 && o.every(q => q.type === 'speak' && q.oral && !KE.isTyped(q)) && o.reduce((s, q) => s + q.pts, 0) === 100, 'oral exam: 20 🎤, no typing (excluded from typed rule on purpose) ' + u.id); } });
  ok(TBK.filter(u => u.oral).map(u => u.id).join() === ctx.window.DATA_ORALS.flatMap(b => b.units).join(), 'oral exam on exactly the units of data/oral.js banks');
  // 4) 一般練習回合：各種勾選組合各 50 回
  const NT = t => !KE.TYPED_TYPES.includes(t) && t !== 'speak' && !KE.SET_ONLY_TYPES.includes(t);
  const choiceT = m => KE.MOD_TYPES[m].filter(NT), mids1 = E.list({ modules: ['words'], types: ['listen-choose'] }).slice(0, 1).map(m => m.id);
  const cfgs = [];
  Object.keys(KE.MODULES).forEach(m => [10, 20, 30].forEach(count => cfgs.push({ modules: [m], types: choiceT(m), count })));
  cfgs.push({ modules: Object.keys(KE.MODULES), types: [...new Set(Object.values(KE.MOD_TYPES).flat().filter(NT))], count: 10 });
  cfgs.push({ modules: Object.keys(KE.MODULES), types: ['speak'], allowSpeak: true, count: 10, mode: 'speak' });
  cfgs.push({ modules: ['grammar'], topics: ['grammar:be'], count: 10, allowSpeak: true, mode: 'grammar' });
  cfgs.push({ modules: ['patterns'], topics: ['patterns:lets'], count: 10, allowSpeak: true, mode: 'patterns' });
  cfgs.push({ modules: ['roots'], count: 10, mode: 'roots' });
  cfgs.push({ modules: ['words', 'phrases'], types: ['zh2en'], count: 10, mistakeRatio: 0.3, mistakes: E.list({ modules: ['words'], types: ['en2zh'] }).slice(0, 20).map(m => m.id) });
  [1, 2, 3, 5].forEach(n => cfgs.push({ count: 10, mistakeRatio: 1, mistakes: E.list({ modules: ['patterns'], types: ['reorder'] }).slice(0, n).map(m => m.id) }));
  [1, 2, 3, 12].forEach(n => cfgs.push({ ids: E.list({ modules: ['grammar'], types: ['grammar-fill'] }).slice(0, n).map(m => m.id), count: 30, mode: 'mistakes' }));
  [1, 2, 3].forEach(n => cfgs.push({ ids: E.list({ modules: ['words'], types: ['listen-choose'] }).slice(0, n).map(m => m.id), count: 30, mode: 'redo' }));
  cfgs.push({ ids: W.slice(0, 12).map(w => `w:${KE.wordKey(w)}:speak`), count: 10, mode: 'speak', allowSpeak: true });
  cfgs.push({ ids: W.slice(0, 5).flatMap(w => ['listen', 'zh2en', 'en2zh', 'spell', 'type'].map(t => `w:${KE.wordKey(w)}:${t}`)), count: 10, mode: 'words' });
  cfgs.push({ ids: W.slice(0, 5).flatMap(w => ['listen', 'zh2en', 'en2zh', 'spell', 'type'].map(t => `w:${KE.wordKey(w)}:${t}`)), count: 10, mode: 'words', oneWord: true });
  cfgs.push({ ids: E.tbExam('hanlin-5-u2').filter(q => !KE.isTyped(q)).map(q => q.id), mode: 'redo' });
  cfgs.push({ ids: mids1, mode: 'redo' });
  // 錯題庫（mistakes）、練答錯的題目（redo）、只練錯題（mistakeRatio 1）：原題全部都在、打字只追加；說說看：口說題全在、打字追加在後；其他回合題數不變
  cfgs.forEach(cfg => { for (let k = 0; k < 50; k++) {
    const qs = E.round(cfg), n = qs.length, want = cfg.ids ? Math.min(cfg.count || 30, cfg.oneWord ? new Set(cfg.ids.map(id => id.split(':')[1])).size : cfg.ids.length) : E.buildQuiz(cfg).length, got = new Set(qs.map(q => q.id));
    const orig = cfg.ids && /^(mistakes|redo)$/.test(cfg.mode) ? cfg.ids : cfg.mistakeRatio >= 1 ? cfg.mistakes : null, sp = cfg.mode === 'speak';
    const kept = orig ? orig.every(id => got.has(id)) && n >= want : sp ? qs.filter(q => q.type === 'speak').length === want && n >= want : n === want;
    ok(kept && n > 0 && rule(qs, 3, 2) && got.size === n, 'round typed≥3 zh≥2 typed last, originals kept: ' + JSON.stringify(cfg).slice(0, 120) + ' → ' + qs.map(q => q.type));
  } stat.round++; });
  // 錯題只有 1 題：那題還在＋追加 3 題打字（2 題中翻英）
  const r1 = E.round({ ids: mids1, mode: 'mistakes' }), r1b = E.round({ ids: mids1, mode: 'redo' });
  ok([r1, r1b].every(r => r.some(q => q.id === mids1[0]) && r.length === 4 && r.slice(1).every(q => KE.isTyped(q)) && r.filter(isZ).length >= 2), 'one mistake → kept + 3 typed appended: ' + r1.map(q => q.id));
  // 單字頁「🎤 說說看」：10 題口說都在，最後補 3 題打字
  const rs = E.round({ ids: W.slice(0, 12).map(w => `w:${KE.wordKey(w)}:speak`), count: 10, mode: 'speak', allowSpeak: true });
  ok(rs.length === 13 && rs.slice(0, 10).every(q => q.type === 'speak') && rs.slice(10).every(q => KE.isTyped(q)) && rs.filter(isZ).length >= 2, 'word-page speak round: 10 speak + 3 typed last: ' + rs.map(q => q.type));
  // 2026-11-26 單字卡 🎯／🎤（oneWord）：一回一個字最多一題、新題優先；字不到 10 個就少於 10 題（不補重複的字）
  { const W5 = k => W.slice(0, k).flatMap(w => ['listen', 'zh2en', 'en2zh', 'spell', 'type'].map(t => `w:${KE.wordKey(w)}:${t}`)), wk = q => q.id.split(':')[1];
    let good = true, msg = '';
    for (let k = 0; k < 50 && good; k++) {
      const r10 = E.round({ ids: W5(10), count: 10, mode: 'words', oneWord: true }), r3 = E.round({ ids: W5(3), count: 10, mode: 'words', oneWord: true });
      const sp = E.round({ ids: W.slice(0, 12).map(w => `w:${KE.wordKey(w)}:speak`), count: 10, mode: 'speak', allowSpeak: true, oneWord: true }).filter(q => q.type === 'speak');
      good = r10.length === 10 && new Set(r10.map(wk)).size === 10 && r3.length === 3 && new Set(r3.map(wk)).size === 3 && sp.length === 10 && new Set(sp.map(wk)).size === 10;
      msg = [r10, r3].map(r => r.map(q => q.id).join(' ')).join(' ／ ');
    }
    ok(good, 'word cards 🎯/🎤: one question per word per round (10 words → 10, 3 words → 3, speak 10 distinct): ' + msg);
    const sav = E.old; E.old = new Set(W5(4).filter(id => !/:type$/.test(id)));
    { const r = E.round({ ids: W5(4), count: 10, mode: 'words', oneWord: true }); ok(r.length === 4 && r.every(q => /:type$/.test(q.id)), 'word cards 🎯: each word takes its new question first: ' + r.map(q => q.id)); }
    E.old = sav;
    const a = readN(path.join(root, 'app.js'));
    ok(a.includes("mode: 'words', oneWord: true") && a.includes("mode: 'speak', allowSpeak: true, oneWord: true"), 'app.js: 🎯／🎤 pass oneWord'); }
  // 2026-11-26 遊戲錯題怪備援不指定 lv（等級 1 從 11/23 下架，lv:1 回空 → 錯題怪沒題目）
  // 2026-12-04f 備援也帶島：buildQuiz(Object.assign({modules:['words'],types:[...],count}, islandCfg(E)))，count 變成參數（石碑、委託、錯題怪共用）
  ['game/hero-world/assets/hw.js', 'game/kids-town/assets/kt.js', 'game/hero-world/src/ui/quiz.js'].filter(f => fs.existsSync(path.join(root, f))).forEach(f => { const s = readN(path.join(root, f)).replace(/\s/g, ''); ok(!/buildQuiz\(\{modules:\[["']words["']\],types:\[["']zh2en["'],["']en2zh["']\],lv:1/.test(s) && /buildQuiz\(Object\.assign\(\{modules:\[["']words["']\],types:\[["']zh2en["'],["']en2zh["']\],count(?::[\w$]+)?\},[\w$]+\([\w$]+\)\)\)/.test(s), f + ': 錯題怪備援 buildQuiz 不指定 lv、帶島（12-04f：Object.assign 島設定，同 adaptiveQuiz）');
    // 2026-11-26 練習石碑、錯題怪第一順位（adaptiveQuiz）也不帶 lv；pool 先篩掉等級 1 單字，挑到的 id 才不會被 buildQuiz 丟掉
    // 2026-11-26 改成 wordScopeOk（等級 1 一樣篩掉，再加家長範圍 ke_settings.wordScope）＋ lvWeave 3:2:1；載入 lv4 字檔 words-5～8
    // 2026-12-04 年級島：第三個參數 cfg.zone（島）；方塊世界、小朋友鎮都要帶、要載 grades.js（家長選「只背等級 1」才抽得到字）
    ok(/wordScopeOk\((\w+)\.scope,\w+,\1\.zone\)/.test(s) && s.includes('grades.js') && s.includes('textbook-g7-words-a.js'), f + ': adaptiveQuiz 帶島（cfg.zone）、載 grades.js＋國一國二單字標記');
    ok(!/lv:["']?1\b/.test(s) && /\.filter\(\(?(\w+)\)?=>\1\.type!==["']speak["']&&\(\1\.module!==["']words["']\|\|[\w$]+\.wordScopeOk\((\w+)\.scope,\1(?:,\2\.zone)?\)\)\)/.test(s) && /\.lvWeave\(/.test(s) && /ke_settings/.test(s), f + ': 沒有 lv:1、adaptiveQuiz pool 篩 wordScopeOk（家長範圍）＋ lvWeave');
    ok(['words-5', 'words-6', 'words-7', 'words-8'].every(n => s.includes(`"data/${n}.js"`) || s.includes(`'data/${n}.js'`)), f + ': 載入 lv4 字檔 words-5～words-8');
    ok(!/lv:\w+\.lv\}/.test(s), f + ': 英文委託不帶 quest.lv（trades.json 寫等級 1，會回空）'); });
  // 遊戲照家長範圍：wordScopeOk 擋範圍外、lvWeave 3:2:1（遊戲端 200 回實測在 game/hero-world/src/test/m9e.test.js）
  { const ws = E.list({ modules: ['words'], types: ['zh2en'] }).filter(m => KE.wordScopeOk('', m));
    ok(ws.some(m => m.lv === 4) && ws.every(m => m.lv !== 1) && E.list({ modules: ['words'], types: ['zh2en'] }).filter(m => KE.wordScopeOk('lv:3', m)).every(m => m.lv === 3), 'game pool: wordScopeOk on meta (auto has lv4, no lv1; lv:3 only lv3)');
    const c = {}; KE.lvWeave(ws, 0).slice(0, 600).forEach(m => { c[m.lv] = (c[m.lv] || 0) + 1; }); ok(c[2] === 300 && c[3] === 200 && c[4] === 100, 'lvWeave on game pool meta: first 600 = 300:200:100 ' + JSON.stringify(c)); }
  { const ids = E.list({ modules: ['words'], types: ['zh2en', 'en2zh'] }).filter(m => KE.wordInPath(m)).slice(0, 5).map(m => m.id);
    ok(ids.length === 5 && E.buildQuiz({ modules: ['words'], types: ['zh2en', 'en2zh'], ids, count: 5 }).length === 5, 'game adaptiveQuiz: wordInPath-filtered ids → buildQuiz keeps all 5'); }
  ok(E.buildQuiz({ modules: ['words'], types: ['zh2en', 'en2zh'], count: 1 }).length === 1 && !E.buildQuiz({ modules: ['words'], types: ['zh2en', 'en2zh'], lv: 1, count: 1 }).length, 'game fallback: no lv → 1 question (lv:1 → none)');
  const appSrc = readN(path.join(root, 'app.js'));
  ok(appSrc.includes('const list = E.round(cfg);') && appSrc.includes('每回最後至少 3 題打字（含 2 題中翻英）'), 'app.js: every round goes through E.round + settings note');
  console.log(`typed rule: ${stat.set} item sets, ${stat.tb} textbook units (practice+exam ×30), ${stat.round} round configs ×50 — all pass`);
}
// 五下、六上、六下社會／自然資料檢查（2026-11-02）：作者的檢查也跑一遍
{ const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'math-grade.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/math-grade.test.js passes (數學五下～六下：每題答案驗算): ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
// 部署 repo（有 .git）不帶 mindmap/test（deploy_copy 略過）→ 那裡沒有就跳過；原始夾少了照樣失敗
['g5b-social.test.js', 'g5b-science.test.js', 'g6a-social.test.js', 'g6a-science.test.js', 'g6b-social.test.js', 'g6b-science.test.js'].filter(f => !fs.existsSync(path.join(root, '.git')) || fs.existsSync(path.join(root, 'mindmap', 'test', f))).forEach(f => { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'mindmap', 'test', f)], { encoding: 'utf8' }); ok(r.status === 0, 'mindmap/test/' + f + ' passes: ' + (r.stdout || '').slice(-1500) + (r.stderr || '').slice(-1500)); });
// 2026-11-24 英文閱讀測驗 200 篇：交稿總檢查（配額、文體、撞文）＋純函式測試
// 2026-11-26 線對稱 g5a7：紙本原題、錯題補題、鎖、Ms2 同步新舊互收（答案驗算在 math-grade.test.js、同步大小在上面）
[[path.join(root, 'english-reading', 'check.js'), '--final'], [path.join(root, 'test', 'english-reading.test.js')], [path.join(root, 'test', 'symmetry.test.js')]].forEach(a => { const r = require('child_process').spawnSync(process.execPath, a, { encoding: 'utf8' }); ok(r.status === 0, path.basename(a[0]) + ' ' + (a[1] || '') + ' passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); });
// 2026-12-02 財商區：20 單元資料／頁面（finance.test.js）＋四支模擬
['finance.test.js', 'boss.test.js', 'stocktown.test.js', 'scam.test.js', 'timemachine.test.js'].forEach(f => { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', f)], { encoding: 'utf8' }); ok(r.status === 0, 'test/' + f + ' passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); });
// 2026-12-02 網站搬家（migrate/）：KEYS.md 清單、打包／解包、捨棄順序（小孩寫的字最後丟）、後端合約 migratePut／Get／Ack、離線學習幣、IndexedDB 世界 → test/migrate.test.js
{ const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'migrate.test.js')], { encoding: 'utf8' }); ok(r.status === 0, 'test/migrate.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
// 2026-12-16 📝 我要出考卷（paper-core.js）：出卷、配分湊 100、同 seed 同卷、resolve／score、encode／decode、弱點卷、最近 10 份 → test/paper-core.test.js（瀏覽器測試 paper-*-browser.js 不放這裡）
{ const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', 'paper-core.test.js')], { encoding: 'utf8', cwd: root }); ok(r.status === 0, 'test/paper-core.test.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); }
// 2026-12-03 🎮 用學習幣買遊戲時間（gametime.js）：控制器測試（假後端）＋勇者島純邏輯；三個遊戲頁先載 kids-auth.js 再載 gametime.js（data-game），首頁載 gametime.js
// 🎓 年級切換（GRADE_SWITCH_SPEC：WP0 grade-switch、之後 j1-math／j1-english 有檔才跑）
// 國一數學學頁元件 headless Chrome 實測（g7-ui.js，2026-12-03 E 包接上；Chrome port 19300–19399）；沒有 Chrome 的機器略過
{ const CH = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', f = path.join(root, 'test', 'g7-ui-browser.js');
  if (fs.existsSync(f) && fs.existsSync(CH)) { const r = require('child_process').spawnSync(process.execPath, [f], { encoding: 'utf8', cwd: root, timeout: 600000 }); ok(r.status === 0, 'test/g7-ui-browser.js passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); } }
['grade-switch.test.js', 'j1-math.test.js', 'j23-math.test.js', 'math-lazy.test.js', 'j1-english.test.js', 'textbook-versions.test.js', 'en-judge.test.js', 'en-write.test.js'].map(f => path.join(root, 'test', f)).filter(f => fs.existsSync(f)).forEach(f => { const r = require('child_process').spawnSync(process.execPath, [f], { encoding: 'utf8', cwd: root }); ok(r.status === 0, path.relative(root, f) + ' passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); });
// 2026-12-03 國中國文／社會／自然接平台（平台 B）：內容測試、首頁載入順序（登記檔在 grades.js 之後、subjects.js 之前）、完成判定讀 KidsDone.ctx
['j1-social.test.js', 'j1-science.test.js', 'jh-chinese.test.js', 'jh-copyright.test.js'].forEach(f => { const r = require('child_process').spawnSync(process.execPath, [path.join(root, 'test', f)], { encoding: 'utf8', cwd: root }); ok(r.status === 0, 'test/' + f + ' passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); });
{ const h = readN(path.join(root, 'index.html')), at = f => h.indexOf('<script src="' + f + '"'), g = at('grades.js'), s = at('subjects.js');
  const regs = ['grades/j1-chinese.js', 'grades/j2-chinese.js', 'grades/j1-social.js', 'grades/j1-science.js', 'social7/catalog.js'];
  ok(g > 0 && s > g && regs.every(f => at(f) > g && at(f) < s), '首頁：國文／社會／自然登記檔與 social7/catalog.js 在 grades.js 之後、subjects.js 之前: ' + regs.map(f => f + '@' + at(f)).join(' '));
  ['map.html', 'mistakes.html'].forEach(p => { const x = readN(path.join(root, p)); ok(regs.slice(0, 4).every(f => x.includes('<script src="' + f + '"></script>')), p + ' 載入國文／社會／自然登記檔（課程地圖、錯題中心才認得國中單元）'); });
  ok(/<script src="\.\.\/\.\.\/kids-lock\.js"><\/script>/.test(readN(path.join(root, 'chinese', 'jh', 'jh.html'))), 'chinese/jh/jh.html 載 kids-lock.js');
  const kd = readN(path.join(root, 'kids-done.js')), cp = readN(path.join(root, 'completion.js'));
  ok(['kids_jh_zh', 'kids_jh_so', 'kids_jh_sc'].every(k => kd.includes("'" + k + "'") && new RegExp('jh(zh|so|sc): ld\\(\'' + k + "'").test(kd)) && !/localStorage\./.test(cp), 'kids-done ctx 帶 jhzh／jhso／jhsc、WATCH 看三個國中 key；completion.js 不自己讀 localStorage');
  ok(/'jc'/.test(readN(path.join(root, 'island.js'))) || /jc:\s*'chinese'/.test(readN(path.join(root, 'island.js'))), 'island.js CAT 認得國文 jc 代碼'); }
// G7_SCIENCE_SPEC §7-3 三條（自然分區 jsc）：①主文件 +0 B ②jsc 最壞（SC.worst＋最長 60 題錯題＋150 墓碑）≤ 38,000 且 ≤ JH_PART_MAX ③過渡期：kids_jh_sc 絕不進主文件、舊版寫回的 g7 錯題照原本自然的上限 → 主文件不變
{ const P = SM.JH_PARTS.jsc;
  if (!P || !P.codec || !P.codec.worst) console.log('§7-3 jsc：等 codec SC（syncmerge JH 區）');
  else {
    const p = { s: '題'.repeat(40), a: '答'.repeat(10), b: '選'.repeat(4), e: '解'.repeat(20) }, mk = {};
    for (let i = 0; i < 260; i++) mk['g7' + 'ab'[i % 2] + (1 + i % 20) + '|Q|q' + String(i).padStart(3, '0')] = { c: 2, w: 99, t: 1.8e12 + i, u: 1.8e12 + i, p };
    for (let i = 0; i < 300; i++) mk['g7a' + (1 + i % 21) + '|X|d' + String(i).padStart(3, '0')] = { d: 1, w: 99, t: 1.8e12 + i, u: 1.8e12 + i };
    const n56 = { 'n3|X|q1': { c: 1, w: 1, t: 1.8e12, u: 1.8e12, p: { s: '五年級', a: 'A' } } }, base = SM.normalize({ mk: { science: n56 } });
    const doc = SM.normalize({ mk: { science: Object.assign({}, n56, mk) } }), sp = SM.splitJH(SM.normalize({ mk: { science: Object.assign({}, n56, SM.normPart(doc, 'jsc').mk.science) } }), ['jsc']), w = P.codec.worst();
    ok(SM.canon(sp.main.mk) === SM.canon(base.mk) && !('d' in SM.normalize(Object.assign({}, doc, { d: w }))), '§7-3①：g7 自然錯題切進 jsc、五六年級 n3|… 留主文件；kids_jh_sc（d）絕不進主文件 → 主文件 +0 B');
    const part = SM.normPart({ mk: doc.mk, d: w }, 'jsc'), B = SM.bytes(part), live = Object.values(part.mk.science).filter(e => !e.d).length, del = Object.values(part.mk.science).filter(e => e.d).length;
    ok(P.on && live === P.mkLive && del === P.mkDel && SM.canon(part.d) === SM.canon(w) && B <= 38000 && B <= SM.JH_PART_MAX, '§7-3②：jsc 最壞 d ' + SM.bytes(w) + ' B＋mk ' + live + '＋' + del + ' ＝ ' + B + ' B ≤ 38,000 B（規格估 29,295）');
    const mkN = {}; Object.keys(mk).forEach((k, i) => { mkN['n' + (1 + i % 15) + k.slice(k.indexOf('|'))] = mk[k]; });
    const cntG7 = Object.keys(SM.normalize({ mk: { science: mk } }).mk.science || {}).length, cntN = Object.keys(SM.normalize({ mk: { science: mkN } }).mk.science || {}).length;
    ok(cntG7 === cntN, '§7-3③：舊版把 g7 自然錯題寫回主文件時跟五六年級同一個上限（' + cntG7 + ' 筆），過渡期主文件最壞不變（JH 過渡期硬斷言在上面的分區預算段）'); } }
[path.join(root, 'test', 'gametime.test.js'), path.join(root, 'game', 'hero-island', 'test.js')].forEach(f => { const r = require('child_process').spawnSync(process.execPath, [f], { encoding: 'utf8', cwd: root }); ok(r.status === 0, path.relative(root, f) + ' passes: ' + (r.stdout || '').slice(-600) + (r.stderr || '').slice(-1500)); });
[['hero-island', 'game.js'], ['hero-world', 'assets/hw.js'], ['kids-town', 'assets/kt.js']].forEach(([g, js]) => {
  const h = readN(path.join(root, 'game', g, 'index.html')), ia = h.indexOf('../../kids-auth.js'), ij = h.indexOf(js), ig = h.indexOf('<script src="../../gametime.js" data-game="' + g + '"></script>');
  ok(ia > 0 && ij > ia && ig > ij && /data-kids-widget="off"/.test(h), 'game/' + g + '/index.html：kids-auth.js → 遊戲 → gametime.js（data-game），不顯示登入小圓牌');
});
{ const h = readN(path.join(root, 'index.html')); ok(h.indexOf('<script src="gametime.js"></script>') > h.indexOf('kids-auth.js') && h.indexOf('gametime.js') < h.indexOf('kids-daily.js'), '首頁載 gametime.js（kids-auth 之後、kids-daily 之前）'); }
// 2026-11-13 全站禁止複製貼上：每一頁（跟 deploy_copy 部署的同一批）都在 <head> 載入根目錄的 nocopy.js
{ const pages = [], walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name), rel = path.relative(root, f).split(path.sep);
    if (rel[0] === 'game' && rel[1] === 'scratch-td' && rel.length >= 3 && rel[2] !== 'web') return;   // 只部署 web\（講義正本離線用）
    if (e.isDirectory()) { if (!/^(\.git|node_modules|__pycache__|考卷|scratchpad|test|_demo)$/.test(e.name) && rel.join('/') !== 'game/hero-world/src') walk(f); }
    else if (/\.html$/i.test(e.name)) pages.push(f);
  }); walk(root);
  const bad = pages.filter(f => { const h = readN(f), m = h.slice(0, h.indexOf('</head>')).match(/<script src="((?:\.\.\/)*)nocopy\.js(?:\?v=\w+)?"><\/script>/); return !m || path.resolve(path.dirname(f), m[1] + 'nocopy.js') !== path.join(root, 'nocopy.js'); });
  ok(pages.length >= 80 && !bad.length, `nocopy.js loaded in <head> of every page (${pages.length}): missing/wrong path ` + bad.map(f => path.relative(root, f)).join(', '));
  const nc = readN(path.join(root, 'nocopy.js'));
  ok(['copy', 'cut', 'paste', 'drop', 'beforeinput', 'contextmenu', 'keydown'].every(t => nc.includes(`'${t}'`)) && /input,textarea,\[contenteditable\]/.test(nc), 'nocopy.js blocks copy/cut/paste/drop/beforeinput/contextmenu/keys, inputs stay typable');
}
console.log(`bank build: engine ${msEngine.toFixed(0)} ms, all ${allQs.length} questions ${msBank.toFixed(0)} ms`);
console.log(`OK  ${checks} checks | words ${W.length} (lv ${lvCount.join('/')}/${W800.length}) | phrases ${PH.length} (${[1, 2, 3].map(l => PH.filter(p => p.lv === l).length).join('/')}) | roots ${R.length} | grammar ${G.length} (${G.reduce((s, g) => s + g.q.length, 0)} q) | patterns ${P.length} | questions ${E.meta.length}`);
console.log('pool per type:', JSON.stringify(counts));
