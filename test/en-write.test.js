// node test/en-write.test.js — ✍️ 完整句子書寫（2026-12-13，五上課本單元）：批改函式 KE.writeGrade（每一種錯誤、每一種可接受寫法）＋題庫（題數、用字範圍、改錯題真的有錯、答案自己判對）
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), ctx = {}; ctx.window = ctx; vm.createContext(ctx);
['words', 'words-2', 'words-3', 'words-4', 'words-5', 'words-6', 'words-7', 'words-8', 'phrases', 'phrases-2', 'textbook'].concat(...['g7', 'g8'].map(g => ['', '-words-a', '-words-b', '-a1', '-a2', '-a3', '-b1', '-b2', '-b3', '-listen'].map(x => 'textbook-' + g + x))).forEach(n => vm.runInContext(fs.readFileSync(path.join(root, 'data', n + '.js'), 'utf8'), ctx, { filename: n + '.js' }));
const KE = require(path.join(root, 'engine.js')), D = ctx.window, E = new KE.Engine({ words: D.DATA_WORDS, phrases: D.DATA_PHRASES, textbook: D.DATA_TEXTBOOK });
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL ' + m); } };
const G = (a, i, alts) => E.check({ type: 'tb-write', answer: a, alts: alts || [] }, i), J = JSON.stringify;

// ---- 可接受的寫法：全部要判對 ----
const NO = "No, it isn't. It's on Green Street.", GO = "He's going to the bookstore.";
const good = [[NO, NO], [NO, "No, it is not. It is on Green Street."], [NO, "No, it's not. It's on Green Street."], [NO, "No, it isn't. It is on Green Street."], [NO, 'No, it isn’t. It’s on Green Street.'], [NO, 'No, it isn‘t. It´s on Green Street.'],
  [NO, NO + ' '], [NO, '  ' + NO + '   '], [NO, "No,  it isn't.  It's on Green Street."], [NO, "No, it isn't. It's on Green Street!"], [NO, "No,it isn't.It's on Green Street."],
  [GO, GO], [GO, 'He is going to the bookstore.'], ['He is going to the bookstore.', "He's going to the bookstore."], ["I'm going to the park.", 'I am going to the park.'], ["They're going to the museum.", 'They are going to the museum.'], ["We're going to the post office.", 'We are going to the post office.'],
  ["Where's the library?", 'Where is the library?'], ['What day is today?', 'What day is today?'], ["There's one koala.", 'There is one koala.'], ['There are ten turtles.', 'There are 10 turtles.'], ["No, he doesn't. He likes tigers.", 'No, he does not. He likes tigers.'], ["No, I don't.", 'No, I do not.'],
  ['Do you have PE class on Monday?', 'Do you have P.E. class on Monday?'], ['Take care!', 'Take care.'], ['Today is Monday.', "Today's Monday."]];
good.forEach(([a, i]) => { const r = G(a, i); ok(r.ok, '應該判對：' + J(i) + ' ← ' + J(r.errs)); });
ok(G("It's Wednesday.", 'Today is Wednesday.', ['Today is Wednesday.']).ok && G("It's Wednesday.", 'It is Wednesday today.', ["It's Wednesday today."]).ok, 'alts 換句話說也收（含展開）');

// ---- 每一種錯誤：要判錯、要講對是哪一種（errs 剛好等於期望的，不多不少） ----
const cases = [
  // 寫法 w
  [GO, "he's going to the bookstore.", 'w:句首要大寫'],
  [GO, "He's going to the bookstore", 'w:句尾少了句點「.」'],
  [GO, "He's going to bookstore.", 'w:地點前面少了 the'],
  [GO, "He's going to the bookstore?", 'w:這不是問句，句尾要用句點「.」'],
  ["It's on Green Street.", "It's on green street.", 'w:Green Street 兩個字都要大寫'],
  ["It's on Green Street.", "It's on Green street.", 'w:Green Street 兩個字都要大寫'],
  ["It's on Green Street.", "It's on green Street.", 'w:Green Street 兩個字都要大寫'],
  ["It's Monday.", "It's monday.", 'w:「monday」第一個字母要大寫'],
  ["It's Monday.", "It's MONDAY.", 'w:「MONDAY」只要第一個字母大寫'],
  ['Does he have Chinese class on Tuesday?', 'Does he have chinese class on Tuesday?', 'w:「chinese」第一個字母要大寫'],
  ['Do you have PE class on Monday?', 'Do you have pe class on Monday?', 'w:PE 兩個字母都要大寫'],
  ['Do you have PE class on Monday?', 'Do you have Pe class on Monday?', 'w:PE 兩個字母都要大寫'],
  ['Yes, I do.', 'Yes, i do.', 'w:「I」（我）不管在哪裡都要大寫'],
  ["I'm in a hurry.", "i'm in a hurry.", 'w:句首要大寫，而且「I」（我）不管在哪裡都要大寫'],
  ['He likes tigers.', 'He likes Tigers.', 'w:「Tigers」不用大寫'],
  [NO, "NO, IT ISN'T. IT'S ON GREEN STREET.", 'w:不要整句都大寫，只有句首、I 和名字（星期、街名…）的第一個字母要大寫'],
  ['Yes, it is.', 'Yes it is.', 'w:「Yes」後面少了逗號'],
  ['Yes, it is.', 'Yes. it is.', 'w:「Yes」後面要用逗號「,」'],
  ['What day is today?', 'What day is today', 'w:句尾少了問號「?」'],
  ['What day is today?', 'What day is today.', 'w:這是問句，句尾要用問號「?」'],
  [NO, "No, it isn't. it's on Green Street.", 'w:第二句的開頭也要大寫'],
  [NO, "No, it isn't It's on Green Street.", 'w:兩句中間少了句點「.」'],
  [NO, "No, it isn't, It's on Green Street.", 'w:兩句中間要用句點「.」'],
  ['He likes tigers.', 'He likes, tigers.', 'w:多了逗號「,」'],
  ['He likes tigers.', 'He likes tigers..', 'w:多了標點「.」'],
  ["No, she doesn't.", 'No, she doesnt.', "w:「doesnt」的撇號（'）漏了或位置不對"],
  ["No, it isn't.", "No, it is'nt.", "w:「is'nt」的撇號（'）漏了或位置不對"],
  [GO, 'Hes going to the bookstore.', "w:「Hes」的撇號（'）漏了或位置不對"],
  ["It's Monday.", 'Its Monday.', "w:「Its」的撇號（'）漏了或位置不對"],
  ['Yes, it is.', "Yes, it's.", "w:「it's」在句尾不能縮寫，要分開寫成兩個字"],
  ['Yes, it is.', 'Yes， it is。', 'w:標點「，」是中文的，要換成英文的「,」|w:標點「。」是中文的，要換成英文的「.」'],
  // 拼字 s（跟寫法分開講）
  ['She likes elephants.', 'She likes elefants.', 's:「elefants」拼錯了'],
  ['She likes elephants.', 'she likes elefants', 'w:句首要大寫|w:句尾少了句點「.」|s:「elefants」拼錯了'],
  ["We're going to the post office.", "We're going to the postoffice.", 's:「postoffice」要分開寫成兩個字'],
  [GO, "He's going to the book store.", 's:「book store」要連在一起，是一個字'],
  ["It's Wednesday.", "It's wensday.", 'w:「wensday」第一個字母要大寫|s:「wensday」拼錯了'],
  // 用字 x
  [NO, 'No.', "x:只寫 No 不夠：No 後面要寫完整（主詞＋有 n't 的字）|x:還少一句：後面要再寫一句，說出正確的答案"],
  ["No, I don't.", 'No', "x:只寫 No 不夠：No 後面要寫完整（主詞＋有 n't 的字）"],
  [NO, "No. It's on Green Street.", null, 'x', /^No 後面/],
  [NO, "No, it isn't.", 'x:還少一句：後面要再寫一句，說出正確的答案'],
  [NO, "No, it is. It's on Green Street.", "x:No 後面的回答要有 not（n't）"],
  ['Yes, it is.', 'Yes.', 'x:只寫 Yes 不夠：Yes 後面要寫完整（主詞＋動詞）'],
  [NO, 'Yes, it is.', 'x:看清楚提示：這題要用 No 回答'],
  [GO, 'He going to the bookstore.', 'x:少了 be 動詞（am／is／are）'],
  ["I'm in a hurry.", "I'm in hurry.", 'x:「in」後面少了 1 個字'],
  [GO, "He's going to a bookstore.", 'x:地點前面要用 the，不是「a」'],
  [GO, "She's going to the bookstore.", 'x:「She\'s」用錯字了'],
  ["It's on Red Street.", "It's in Red Street.", 'x:「in」用錯字了'],
  ["It's on Red Street.", "It's on the Red Street.", 'x:多了「the」'],
  ['There are seven koalas.', 'There are seven koala.', 'x:「koala」後面要加 s'],
  ['Does she like elephants?', 'Does she likes elephants?', 'x:「likes」這裡不用加 s'],
  ['Yes, he does.', 'Yes, he do.', 'x:「do」用錯字了'],
  ['What day is today?', 'What day today is?', 'x:「is」的位置不對，字的順序再想想'],
  [GO, 'I like dogs.', 'x:跟題目要寫的句子差很多，看清楚題目再寫一次'],
  // 孩子手寫四句的寫法（三種錯一起）
  ['He is going to the bookstore.', 'he is going to bookstore', 'w:地點前面少了 the|w:句首要大寫|w:句尾少了句點「.」'],
  ['They are going to the library.', 'they are going to the library', 'w:句首要大寫|w:句尾少了句點「.」'],
  ["It's on Green Street.", 'it is on green street', 'w:句首要大寫|w:Green Street 兩個字都要大寫|w:句尾少了句點「.」']];
cases.forEach(([a, i, want, g, re]) => { const r = G(a, i), got = r.errs.map(e => e.g + ':' + e.msg); ok(!r.ok && (want ? got.slice().sort().join('|') === want.split('|').sort().join('|') : r.errs.some(e => e.g === g && re.test(e.msg))), `${J(i)} 要說：${want || re}；實際：${got.join('|')}`); });
ok(['w', 's', 'x'].every(g => cases.some(c => c[2] && c[2].startsWith(g + ':'))), '三類錯誤都有例子');

// ---- 題庫 ----
const UN = ['hanlin-5-u1', 'hanlin-5-u2', 'hanlin-5-u3', 'hanlin-5-u4'], wr = id => (E.tbq[id].wr || []).map(x => E.get(x));
ok(D.DATA_TEXTBOOK.filter(u => u.write).map(u => u.id).join() === UN.join() && D.DATA_TEXTBOOK.some(u => /^en-g7/.test(u.id)) && D.DATA_TEXTBOOK.some(u => /^en-g8/.test(u.id)), '只有五上四個單元有書寫題（國一、國二、其他冊沒有）');
const seen = new Set('he she they we i you it is are am the a an not no yes do does can one five ten three seven today'.split(' ')), tok = s => s.toLowerCase().match(/[a-z']+/g).flatMap(w => KE.expandContr(w).split(' '));
UN.forEach(id => {
  const u = E.tbUnit(id), Q = wr(id), by = t => Q.filter(q => q.kind === t);
  // 用字範圍：這一課和前面幾課的單字、片語、句子、對話
  u.groups.forEach(g => (g.words || []).forEach(k => tok(k.replace(/-/g, ' ')).forEach(w => { seen.add(w); seen.add(w + 's'); }))); E.tbItems(id).phrases.forEach(p => tok(p.p).forEach(w => seen.add(w)));
  u.sents.map(x => x.en).concat(u.replies.flatMap(r => [r.q, r.en]), ((u.dialog || {}).lines || []).map(l => l.en)).forEach(s => tok(s).forEach(w => seen.add(w)));
  ok(Q.length >= 12 && by('fix').length >= 4 && by('ans').length >= 4 && by('zh').length >= 4, `${id} 至少 12 題、三種題型都有（${Q.length}）`);
  Q.forEach(q => {
    ok(/^[A-Z]/.test(q.answer) && /[.?!]$/.test(q.answer) && q.type === 'tb-write' && E.byId[q.id].setOnly, q.id + ' 答案句首大寫、有句尾標點、不進一般練習');
    [q.answer].concat(q.alts).forEach(a => [a, a.replace(/'/g, '’') + ' ', a.replace(/\b(is|are|does|do)n't/g, '$1 not').replace(/\b(It|it|He|She|he|she|They|We|There|Where|That)'s\b/g, '$1 is').replace(/\bI'm\b/g, 'I am').replace(/'re\b/g, ' are')].forEach(x => ok(E.check(q, x).ok, `${q.id} 該判對：${x} ${J(E.check(q, x).errs)}`)));
    ok(!E.check(q, q.answer.charAt(0).toLowerCase() + q.answer.slice(1)).ok && !E.check(q, q.answer.slice(0, -1)).ok, q.id + ' 句首小寫、沒句尾標點都判錯');
    // 標點一個都不能放過（一般打字題的 typeNorm 會省略句中標點、全形轉半形；這裡要看原字串）
    [...q.answer].forEach((c, i) => { if (!/[,.?!]/.test(c)) return; const put = x => q.answer.slice(0, i) + x + q.answer.slice(i + 1), fw = { ',': '，', '.': '。', '?': '？', '!': '！' }[c];
      ok(!E.check(q, put('')).ok && !E.check(q, put(fw)).ok && E.check(q, put(fw)).errs.every(e => e.g === 'w'), `${q.id} 少了或用全形的「${c}」要抓出來：${put('')}`); });
    const out = tok(q.answer + ' ' + (q.kind === 'zh' ? '' : q.prompt)).filter(w => !seen.has(w)); ok(!out.length, `${q.id} 超出範圍的字：${out}`);
    if (q.kind === 'fix') { const r = E.check(q, q.prompt); ok(!r.ok && r.errs.every(e => e.g === 'w') && q.sub.includes(`有 ${r.errs.length} 個地方`), q.id + ' 改錯題只有寫法錯、題目寫對有幾個地方'); }
    if (q.kind === 'ans') ok(!q.speakText.includes(q.answer), q.id + ' 念題目不會念出答案');
  });
  const R = E.tbWrite(id); ok(R.length === 9 && R.map(q => q.kind).join() === 'fix,fix,fix,ans,ans,ans,zh,zh,zh', id + ' 一輪 9 題、三種各 3');
  E.old = new Set(E.tbq[id].wr.slice(0, 3)); ok(!E.tbWrite(id).some(q => E.old.has(q.id)), id + ' 寫對 2 次的排後面'); E.old = new Set();
  for (let k = 0; k < 10; k++) ok(!E.tbPractice(id, {}).concat(E.tbExam(id)).some(q => q.type === 'tb-write'), id + ' 不進專屬題、單元測驗');
});
ok(E.get('tb:hanlin-5-u3:wr:a1').prompt === 'Is the bookstore on Yellow Street?' && E.tbWrite('hanlin-6-u1').length === 0, 'U3 a1＝書店在哪條街；其他冊沒有書寫題');
ok(KE.dailyKind(E.get('tb:hanlin-5-u1:wr:z1')) === '', '不算句型子目標');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), fn = app.slice(app.indexOf('function answerWrite'), app.indexOf('function answer(q, input, skipped)'));
ok(fn.length > 500 && !/KidsDaily\.rec|KidsDone|KidsLock/.test(fn) && /if \(n === 1\) \{ record\(/.test(fn) && /m\.type === 'tb-write' \|\| E\.old/.test(app), 'app.js：只記第一次、不算每日題數／單元完成／練習次數，「還有幾題新題」不含書寫題');
console.log(bad ? `en-write: ${bad} / ${n} FAILED` : `en-write: ${n} checks pass（批改 ${good.length + 2} 種可接受寫法＋${cases.length} 種錯誤）`);
process.exit(bad ? 1 : 0);