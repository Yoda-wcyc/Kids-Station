// node test/en-write.test.js — ✍️ 完整句子書寫（2026-12-13，五上～六下課本單元）：批改函式 KE.writeGrade（每一種錯誤、每一種可接受寫法）＋題庫（題數、用字範圍、改錯題真的有錯、答案自己判對）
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
  ['Do you have PE class on Monday?', 'Do you have P.E. class on Monday?'], ['Take care!', 'Take care.'], ['Today is Monday.', "Today's Monday."],
  // 所有格照原樣算對
  ["That is my sister's book.", 'That is my sister’s book.'],
  // 中文鍵盤的全形標點、全形字都不算錯
  ['Yes, it is.', 'Yes，it is。'], [NO, 'No，it isn＇t。　It＇s on Green Street．'], ['What day is today?', 'What day is today？'], ['Take care!', 'Take care！'], ['Yes, it is.', 'Ｙｅｓ, it is｡']];
good.forEach(([a, i]) => { const r = G(a, i); ok(r.ok, '應該判對：' + J(i) + ' ← ' + J(r.errs)); });
ok(!G("That is my sister's book.", 'That is my sister is book.').ok && !G('That is my sister.', "That is my sister's.").ok, '所有格不當成 is');
['a1', 'a2', 'a4', 'a6'].forEach(k => { const q = E.get('tb:hanlin-5-u3:wr:' + k), m = /the ([a-z ]+?)(?: on (\w+) Street)?\?$/i.exec(q.prompt), st = /on (\w+) Street/.exec(q.answer), P = { a1: "No, it isn't. ", a2: 'Yes, it is. ', a4: '', a6: "No, it isn't. " }[k], s = `${P}The ${m[1]}'s on ${st ? st[1] : m[2]} Street.`; ok(E.check(q, s).ok, `${q.id} 名詞's＝is 要判對：${s}`); ok(!E.check(q, s.replace(/'s on/, 's on')).ok, `${q.id} 漏撇號仍判錯`); });
ok(G('Yes, it is.', 'Yes，it is。').fw && !G('Yes, it is.', 'Yes, it is.').fw && !G('Yes, it is.', 'yes，it is').ok, '全形標點：判對、另外回 fw 給灰字提醒；其他錯照樣抓');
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
  // 拼字 s（跟寫法分開講）
  ['She likes elephants.', 'She likes elefants.', 's:「elefants」拼錯了'],
  ['She likes elephants.', 'she likes elefants', 'w:句首要大寫|w:句尾少了句點「.」|s:「elefants」拼錯了'],
  ["We're going to the post office.", "We're going to the postoffice.", 's:「postoffice」要分開寫成兩個字'],
  [GO, "He's going to the book store.", 's:「book store」要連在一起，是一個字'],
  ["It's Wednesday.", "It's wensday.", 'w:「wensday」第一個字母要大寫|s:「wensday」拼錯了'],
  ["No, she doesn't.", "No, she dosen't.", "s:「dosen't」拼錯了"],
  ["No, she doesn't.", 'No, she dosent.', "s:「dosent」拼錯了|w:「dosent」的撇號（'）漏了或位置不對"],
  ["We're going to the post office.", 'Were going to the post office.', "w:「Were」的撇號（'）漏了或位置不對"],
  // 用字 x
  [NO, "It's on Green Street.", null, 'x', /少了/],
  ['There are five elephants.', 'There are five elephant.', 'x:「elephant」後面要加 s', ['There are five.']],
  ['There are ten turtles.', 'There are ten turtle.', 'x:「turtle」後面要加 s', ['There are ten.']],
  ["There's one koala.", "There's one koalas.", 'x:「koalas」這裡不用加 s', ['There is one.']],
  ["There's one koala.", 'There is one koalas.', 'x:「koalas」這裡不用加 s', ['There is one.']],
  ['There are five elephants.', 'There are five lions.', 'x:「lions」用錯字了', ['There are five.']],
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
  // 五下～六下：過去式、誰的、字尾變化、the、T-shirt、縮寫字母；提示不能誤導
  ['I played basketball last night.', 'I play basketball last night.', 'x:講過去的事，「play」後面要加 ed'],
  ['He listened to music last night.', 'He listens to music last night.', 'x:講過去的事，「listens」要換成過去式'],
  ['Did you watch videos last night?', 'Did you watched videos last night?', 'x:前面有 did，「watched」要用原形，不用加 ed'],
  ['What did he do last night?', 'What does he do last night?', 'x:講過去的事，「does」要換成過去式'],
  ['He was at the zoo yesterday.', 'He is at the zoo yesterday.', 'x:講過去的事，「is」要換成過去式'],
  ['He was at the zoo yesterday.', 'He were at the zoo yesterday.', 'x:「were」用錯字了'],
  ['He was at the zoo yesterday.', 'He at the zoo yesterday.', 'x:少了 be 動詞（was／were）'],
  ['Were you at home yesterday?', 'were you at home yesterday?', 'w:句首要大寫'],
  ['Were you at home yesterday?', 'Was you at home yesterday?', 'x:「Was」用錯字了'],
  ["No, I wasn't.", 'No, I wasnt.', "w:「wasnt」的撇號（'）漏了或位置不對"],
  ["No, I didn't.", 'No, I didnt.', "w:「didnt」的撇號（'）漏了或位置不對"],
  ["It's Tony's cap.", "It's Tony cap.", "x:「Tony」後面要加 's，才是「Tony 的」"],
  ["It's Tony's cap.", "It's Tonys cap.", "w:「Tonys」的撇號（'）漏了或位置不對"],
  ['Whose cap is this?', "Who's cap is this?", 'x:「Who\'s」是 who is；問「誰的」是另一個字'],
  ['Whose cap is this?', 'Whos cap is this?', 'x:「Whos」是 who is；問「誰的」是另一個字'],
  ['His nose hurts.', 'He nose hurts.', 'x:「He」要換成表示「誰的」的字'],
  ['His nose hurts.', 'Her nose hurts.', 'x:「Her」用錯字了'],
  ['He goes to school by bus.', 'He go to school by bus.', 'x:「go」後面要加 es'],
  ['Does he go to school by bus?', 'Does he goes to school by bus?', 'x:「goes」這裡不用加 es'],
  ['She watches TV.', 'She watch TV.', 'x:「watch」後面要加 es'],
  ['He studies English.', 'He study English.', 'x:「study」的字尾要變化：y 改成 i，再加 es'],
  ['He studies English.', 'He studys English.', 's:「studys」拼錯了'],
  ['He walked the dog last night.', 'He walked dog last night.', 'w:「dog」前面少了 the'],
  ["She's from the UK.", "She's from UK.", 'w:「UK」前面少了 the'],
  ["She's from the UK.", "She's from the uk.", 'w:UK 兩個字母都要大寫'],
  ['I go to school by MRT.', 'I go to school by Mrt.', 'w:MRT 三個字母都要大寫'],
  ['How much is the T-shirt?', 'How much is the T shirt?', 'w:「T shirt」的 T 和 shirt 中間要有短線「-」'],
  ['How much is the T-shirt?', 'How much is the t-shirt?', null, 'w', /大寫/],
  ["I'd like some soup.", 'Id like some soup.', "w:「Id」的撇號（'）漏了或位置不對"],
  ["I'd like some soup.", 'I like some soup.', null, 'x', /少了/],
  ["You're welcome.", 'Your welcome.', 'x:「Your」是「你的」；這裡要寫「你是」（you are）'],
  ['Yes, please.', 'Yes.', 'x:只寫 Yes 不夠：後面還要加一個有禮貌的字'],
  ["No, thank you. I'd like some soup.", "No. I'd like some soup.", 'x:No 後面要先寫有禮貌的回答，再寫下一句'],
  ['Her feet hurt.', 'Her foots hurt.', null, 'x', /foots/],
  ['He rides a bike in his free time.', "He rides a bike in he's free time.", "x:「he's」要換成表示「誰的」的字"],
  ["It's her water bottle.", "It's hers water bottle.", 'x:「hers」用錯字了'],
  ['My eyes hurt.', 'My eyes are hurt.', 'x:「hurt」要換成字尾有 ing 的樣子', ['My eyes are hurting.']],
  ["No, I don't. I have a runny nose.", 'No. I have a runny nose.', "x:No 後面要先寫完整的回答（主詞＋有 n't 的字），再寫下一句", ["I don't. I have a runny nose."]],
  ['Where is he from?', 'Were is he from?', 'x:「Were」用錯字了'],
  ['Did you visit a friend last night?', 'Were you visit a friend last night?', 'x:「Were」用錯字了'],
  ['What did he do last night?', 'What did he did last night?', 'x:前面有 did，後面要用原形 do'],
  ['What does she do in her free time?', 'What does she does in her free time?', 'x:前面有 does，後面要用原形 do'],
  ['What do you do on weekends?', 'What do you does on weekends?', 'x:「does」用錯字了'],
  ['My eyes hurt.', 'Both my eyes hurt.', 'x:多了「Both」'],
  ['My eyes hurt.', 'both my eyes hurt.', 'w:句首要大寫|x:多了「both」'],
  // 孩子手寫四句的寫法（三種錯一起）
  ['He is going to the bookstore.', 'he is going to bookstore', 'w:地點前面少了 the|w:句首要大寫|w:句尾少了句點「.」'],
  ['They are going to the library.', 'they are going to the library', 'w:句首要大寫|w:句尾少了句點「.」'],
  ["It's on Green Street.", 'it is on green street', 'w:句首要大寫|w:Green Street 兩個字都要大寫|w:句尾少了句點「.」']];
cases.forEach(([a, i, want, g, re]) => { const r = G(a, i, Array.isArray(g) ? g : []), got = r.errs.map(e => e.g + ':' + e.msg); ok(!r.ok && (want ? got.slice().sort().join('|') === want.split('|').sort().join('|') : r.errs.some(e => e.g === g && re.test(e.msg))), `${J(i)} 要說：${want || re}；實際：${got.join('|')}`); });
ok(['w', 's', 'x'].every(g => cases.some(c => c[2] && c[2].startsWith(g + ':'))), '三類錯誤都有例子');

// ---- 題庫 ----
const UN1 = ['hanlin-5-u1', 'hanlin-5-u2', 'hanlin-5-u3', 'hanlin-5-u4'], UN2 = [6, 7, 8].flatMap(b => [1, 2, 3, 4].map(u => `hanlin-${b}-u${u}`)), UN = UN1.concat(UN2), wr = id => (E.tbq[id].wr || []).map(x => E.get(x));
ok(D.DATA_TEXTBOOK.filter(u => u.write).map(u => u.id).join() === UN.join() && D.DATA_TEXTBOOK.some(u => /^en-g7/.test(u.id)) && D.DATA_TEXTBOOK.some(u => /^en-g8/.test(u.id)), '五上～六下 16 個單元有書寫題（國一、國二沒有）');
const seen = new Set('he she they we i you it is are am the a an not no yes do does can one five ten three seven today'.split(' ')), tok = s => s.toLowerCase().match(/[a-z']+/g).flatMap(w => KE.expandContr(w).split(' '));
UN.forEach(id => {
  const u = E.tbUnit(id), Q = wr(id), by = t => Q.filter(q => q.kind === t);
  // 用字範圍：這一課和前面幾課的單字、片語、句子、對話
  u.groups.forEach(g => (g.words || []).forEach(k => tok(k.replace(/-/g, ' ')).forEach(w => { seen.add(w); seen.add(w + 's'); }))); E.tbItems(id).phrases.forEach(p => tok(p.p).forEach(w => seen.add(w)));
  u.sents.map(x => x.en).concat(u.replies.flatMap(r => [r.q, r.en]), ((u.dialog || {}).lines || []).map(l => l.en)).forEach(s => tok(s).forEach(w => seen.add(w)));
  ok(Q.length >= 12 && by('fix').length >= 4 && by('ans').length >= 4 && by('zh').length >= 4, `${id} 至少 12 題、三種題型都有（${Q.length}）`);
  Q.forEach(q => {
    ok(/^[A-Z]/.test(q.answer) && /[.?!]$/.test(q.answer) && q.type === 'tb-write' && E.byId[q.id].setOnly, q.id + ' 答案句首大寫、有句尾標點、不進一般練習');
    [q.answer].concat(q.alts).forEach((a, i) => (i > 40 ? [a] : [a, a.replace(/'/g, '’') + ' ', a.replace(/\b(is|are|does|do)n't/g, '$1 not').replace(/\b(It|it|He|She|he|she|They|We|There|Where|That)'s\b/g, '$1 is').replace(/\bI'm\b/g, 'I am').replace(/'re\b/g, ' are')]).forEach(x => ok(E.check(q, x).ok, `${q.id} 該判對：${x} ${J(E.check(q, x).errs)}`)));
    ok(!E.check(q, q.answer.charAt(0).toLowerCase() + q.answer.slice(1)).ok && !E.check(q, q.answer.slice(0, -1)).ok, q.id + ' 句首小寫、沒句尾標點都判錯');
    // 標點一個都不能少（一般打字題的 typeNorm 會省略句中標點；這裡要看原字串）；打成全形的算對
    [...q.answer].forEach((c, i) => { if (!/[,.?!]/.test(c)) return; const put = x => q.answer.slice(0, i) + x + q.answer.slice(i + 1), fw = { ',': '，', '.': '。', '?': '？', '!': '！' }[c];
      ok(!E.check(q, put('')).ok && E.check(q, put('')).errs.every(e => e.g === 'w') && E.check(q, put(fw)).ok && E.check(q, put(fw)).fw, `${q.id} 少了「${c}」要抓出來、全形的算對：${put('')}`); });
    const out = tok(q.answer + ' ' + (q.kind === 'zh' || (q.kind === 'fix' && UN2.includes(id)) ? '' : q.prompt)).filter(w => !seen.has(w)); ok(!out.length, `${q.id} 超出範圍的字：${out}`);
    if (q.kind === 'fix') { const r = E.check(q, q.prompt); ok(!r.ok && (r.errs.every(e => e.g === 'w') || UN2.includes(id)) && q.sub.includes(`有 ${r.errs.length} 個地方`), q.id + ' 改錯題題目寫對有幾個地方（五上只有寫法錯）'); }
    if (q.kind === 'ans') ok(!q.speakText.includes(q.answer), q.id + ' 念題目不會念出答案');
  });
  const R = E.tbWrite(id); ok(R.length === 9 && R.map(q => q.kind).join() === 'fix,fix,fix,ans,ans,ans,zh,zh,zh', id + ' 一輪 9 題、三種各 3');
  E.old = new Set(E.tbq[id].wr.slice(0, 3)); ok(!E.tbWrite(id).some(q => E.old.has(q.id)), id + ' 寫對 2 次的排後面'); E.old = new Set();
  for (let k = 0; k < 10; k++) ok(!E.tbPractice(id, {}).concat(E.tbExam(id)).some(q => q.type === 'tb-write'), id + ' 不進專屬題、單元測驗');
});
ok(E.get('tb:hanlin-5-u3:wr:a1').prompt === 'Is the bookstore on Yellow Street?' && E.tbWrite('en-g7a-u1').length === 0, 'U3 a1＝書店在哪條街；國一沒有書寫題');
ok(KE.dailyKind(E.get('tb:hanlin-5-u1:wr:z1')) === '', '不算句型子目標');
// 同一輪不出答案一樣的題（題目夠換時）；題數、題型比例照舊
UN.forEach(id => { for (let k = 0; k < 60; k++) { const R = E.tbWrite(id), a = R.map(q => q.answer); ok(new Set(a).size === 9 && new Set(R.map(q => q.id)).size === 9 && R.map(q => q.kind[0]).join('') === 'fffaaazzz', `${id} 一輪 9 題答案都不同：${a.filter((x, i) => a.indexOf(x) !== i)}`); } });
// 問對方（you）的問句不能寫 my（12-13：What time do you do my homework?）
{ const qs = D.DATA_TEXTBOOK.filter(u => /^hanlin/.test(u.id)).flatMap(u => u.sents.map(x => x.en).concat(u.replies.map(r => r.q))).filter(s => /\b(do|did|are|were|would) you\b.*\?$/i.test(s)); ok(qs.length > 50 && !qs.some(s => /\bmy\b/.test(s)), '問 you 的問句沒有 my：' + qs.filter(s => /\bmy\b/.test(s)).slice(0, 3)); }

// ---- 每題合理的完整／簡短說法照規則產生（不看題庫的 alts），全部要判對；每題至少 5 種錯法都要判錯 ----
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], STS = ['Red', 'Blue', 'Green', 'Yellow'], ANI = ['lions', 'tigers', 'zebras', 'monkeys', 'horses', 'koalas', 'elephants', 'turtles'];
const low1 = s => (/^I\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1)), x2 = (a, b) => a.flatMap(x => b.map(y => x + y));
// 回傳 {good, bad}；bad＝文法對但答非所問、或動詞用錯
function gen(q) {
  const yes = /^Yes/.test(q.answer), fix = (/\. .*?(\w+)(?: Street)?\.$/.exec(q.answer) || [])[1]; let m;
  const yn = (short, full, right, wrongFacts) => {
    const P = yes ? 'Yes, ' : 'No, ', N = yes ? 'No, ' : 'Yes, ', tail = right.length ? right.map(r => ' ' + r) : [''], heads = [P + low1(short)].concat(full.map(f => P + low1(f)), full, right.length ? [short] : []);
    return { good: x2(heads, tail).concat(right.length ? [] : full.map(f => P + low1(short) + ' ' + f)), bad: [N + low1(short), P.slice(0, -2) + '.', ...(right.length ? [P + low1(short), right[0], P.slice(0, -2) + '. ' + right[0]] : []), ...wrongFacts] };
  };
  if ((m = /^Is it (\w+) today\?$/.exec(q.prompt)) && q.kind === 'ans') { const is = d => [`It's ${d}.`, `It is ${d} today.`, `Today is ${d}.`], d2 = DAYS.find(d => d !== m[1] && d !== fix);
    return yes ? yn('It is.', is(m[1]), [], [`Yes, it's ${d2}.`, "Yes, it isn't.", `Today is ${d2}.`]) : yn("It isn't.", [`It isn't ${m[1]}.`, `It's not ${m[1]} today.`, `Today is not ${m[1]}.`], is(fix), [`No, it isn't. It's ${m[1]}.`, `No, it isn't. It's ${d2}.`, `No, it is. It's ${fix}.`]); }
  if ((m = /^What day is today\?$/.exec(q.prompt)) && q.kind === 'ans') { const d = /It's (\w+)/.exec(q.answer)[1], d2 = DAYS.find(x => x !== d); return { good: [`It's ${d}.`, `It is ${d}.`, `It's ${d} today.`, `Today is ${d}.`, `Today's ${d}.`], bad: [`${d}.`, `It's ${d2}.`, `It ${d}.`, 'Yes, it is.', `Today ${d}.`] }; }
  if ((m = /^Do(?:es)? (you|he|she) have (.+) class on (\w+)\?$/.exec(q.prompt)) && q.kind === 'ans') {
    const S = { you: ['I', 'We'], he: ['He'], she: ['She'] }[m[1]], d = m[1] === 'you' ? 'do' : 'does', h = m[1] === 'you' ? 'have' : 'has', C = m[2], D = m[3], o = x2([C + ' class', C], [` on ${D}`, '', ` on ${D}s`]), D2 = DAYS.find(x => x !== D);
    const out = S.map(s => yes ? yn(`${s} ${d}.`, o.map(x => `${s} ${h} ${x}.`), [], [`Yes, ${low1(s)} ${d}n't.`, `${s} ${d}n't have ${o[0]}.`, `Yes, ${low1(s)} ${h === 'has' ? 'have' : 'has'} ${o[0]}.`, `Yes, ${low1(s)} ${h} ${C} class on ${D2}.`])
      : yn(`${s} ${d}n't.`, x2([`${s} ${d}n't have `, `${s} ${d} not have `], o.map(x => x + '.')), [], [`No, ${low1(s)} ${d}.`, `${s} ${h} ${o[0]}.`, `No, ${low1(s)} ${d}n't has ${o[0]}.`, `No, ${low1(s)} ${d === 'do' ? 'does' : 'do'}n't.`]));
    return { good: out.flatMap(x => x.good), bad: out.flatMap(x => x.bad) };
  }
  if ((m = /^Is the (\w+) on (\w+) Street\?$/.exec(q.prompt)) && q.kind === 'ans') { const st = yes ? m[2] : /on (\w+) Street/.exec(q.answer)[1], is = s => [`It's on ${s} Street.`, `It is on ${s} Street.`, `The ${m[1]} is on ${s} Street.`], s2 = STS.find(s => s !== m[2] && s !== st);
    return yes ? yn('It is.', is(st), [], ["Yes, it isn't.", `Yes, it's on ${s2} Street.`, `Yes, it's in ${st} Street.`]) : yn("It isn't.", [`It isn't on ${m[2]} Street.`, `It's not on ${m[2]} Street.`, `The ${m[1]} isn't on ${m[2]} Street.`], is(st), [`No, it isn't. It's on ${m[2]} Street.`, `No, it isn't. It's on ${s2} Street.`, `No, it isn't. It's in ${st} Street.`]); }
  if ((m = /^Does (he|she) like (\w+)\?$/.exec(q.prompt)) && q.kind === 'ans') { const S = m[1] === 'he' ? 'He' : 'She', a2 = ANI.find(a => a !== m[2] && a !== fix);
    return yes ? yn(S + ' does.', [`${S} likes ${m[2]}.`], [], [`Yes, ${m[1]} doesn't.`, `Yes, ${m[1]} like ${m[2]}.`, `Yes, ${m[1]} likes ${a2}.`]) : yn(S + " doesn't.", [`${S} doesn't like ${m[2]}.`, `${S} does not like ${m[2]}.`], [`${S} likes ${fix}.`], [`No, ${m[1]} doesn't. ${S} likes ${m[2]}.`, `No, ${m[1]} doesn't. ${S} like ${fix}.`, `No, ${m[1]} doesn't likes ${m[2]}. ${S} likes ${fix}.`]); }
  return { good: MORE[q.id.slice(12)] || [], bad: [] };
}
// 規則套不上的題（Where、How many、中文題）：人工列
const MORE = { 'u1:wr:z1': ["It's Thursday today.", 'It is Thursday today.', 'Today is Thursday.', "Today's Thursday."], 'u1:wr:z2': ['What day is it today?', 'What day is it?', "What's today?"], 'u1:wr:z3': ['Is today Saturday?', 'Is it Saturday?'], 'u1:wr:z4': ["No, it's not. It is Wednesday.", "No, it isn't. Today is Wednesday.", "No, it is not. It's Wednesday today."],
  'u1:wr:z5': ['Have a great time!', 'Have a nice time.', 'Have a good time.'], 'u1:wr:z6': ['Good idea.', "That's a good idea!", 'That is a good idea.', "It's a good idea.", 'What a good idea!'],
  'u2:wr:z1': ['Do you have art on Tuesday?', 'Do you have an art class on Tuesday?', 'Do you have art class on Tuesdays?'], 'u2:wr:z2': ['Does he have math on Thursday?', 'Does he have a math class on Thursday?', 'Does he have math class on Thursdays?'], 'u2:wr:z3': ['Does she have PE on Monday?', 'Does she have a PE class on Monday?', 'Does she have P.E. class on Monday?'],
  'u2:wr:z4': ['Could we go to the park?', 'May we go to the park?'], 'u2:wr:z5': ['Sure. Follow me.', 'Sure! Follow me.', 'Of course. Follow me.', 'Sure, come with me.'], 'u2:wr:z6': ['I am in a hurry.', "I'm in a rush."],
  'u3:wr:a3': ['He is going to the hospital.'], 'u3:wr:a4': ['It is on Yellow Street.', 'The post office is on Yellow Street.'], 'u3:wr:a5': ['I am going to the supermarket.'], 'u3:wr:z1': ['She is going to the bank.', "She's going to go to the bank."], 'u3:wr:z2': ['They are going to the museum.'], 'u3:wr:z3': ['Where are you going to go?'], 'u3:wr:z4': ['Where is the library?'], 'u3:wr:z5': ['It is on Red Street.'], 'u3:wr:z6': ['We are going to the post office.'],
  'u4:wr:a1': ['There are 5 elephants.', 'There are five.', "There're five elephants."], 'u4:wr:a2': ['There is one koala.', 'There is a koala.', "There's a koala.", "There's one.", "There's only one koala."], 'u4:wr:a6': ['There are 10 turtles.', 'There are ten.'], 'u4:wr:z2': ['There are 3 lions.'], 'u4:wr:z5': ['There is one elephant.', "There's an elephant.", 'There is 1 elephant.'], 'u4:wr:z6': ['Take care of yourself!', 'Take care.'] };
ok(Object.keys(MORE).every(k => E.byId['tb:hanlin-5-' + k]), '人工列的題號都存在');
// 五下～六下：每題人工列合理說法（{a|b}＝擇一；縮寫＋完整都測）和答非所問／文法錯的說法，跟題庫的 alts 各寫各的
const NEW = {
  '6-u1': { a1: [['My eyes {hurt|are hurting}.'], ['My eyes hurts.', 'My eye hurts.', 'His eyes hurt.']], a2: [['His arm {hurts|is hurting}.'], ['His arm hurt.', 'He arm hurts.', 'Her arm hurts.', 'His arms hurt.']], a3: [['Her feet {hurt|are hurting}.'], ['Her foot hurts.', 'Her feet hurts.', 'Her foots hurt.', 'She feet hurt.']], a4: [['My nose {hurts|is hurting}.'], ['My nose hurt.', 'I nose hurts.']], a5: [['His ear {hurts|is hurting}.'], ['His ears hurt.', 'His ear hurt.']], a6: [['Her hands {hurt|are hurting}.'], ['Her hand hurts.', 'Her hands hurts.']],
    z1: [['My mouth {hurts|is hurting}.'], ['My mouth hurt.', 'My month hurts.']], z2: [['{His legs|Both his legs|Both of his legs} hurt.'], ['His leg hurts.', 'His legs hurts.', 'He legs hurt.']], z3: [['Her eye hurts.'], ['Her eyes hurt.', 'Her eye hurt.']], z4: [["{What's|What is} wrong{| with you}?"], ['What wrong?', 'Whats wrong?', "What's wrong."]], z5: [['Give me a hand{.|!}', 'Give me a hand, please.'], ['Give me hand.', 'Give my a hand.']], z6: [['Be careful{!|.}'], ['Careful!', 'Be carefull!']] },
  '6-u2': { a1: [['Yes, I do.', '{Yes, |}I have a headache.', 'Yes, I do. I have a headache.'], ["Yes, I don't.", 'Yes, I have headache.', 'No, I do.', 'Yes, I has a headache.', 'Yes.']], a2: [["{No, I don't.|No, I do not.|No, I don't have a fever.|I don't have a fever.} I have a runny nose."], ["No, I don't.", 'I have a runny nose.', "No, I don't. I have runny nose.", "No, I don't. I have a fever.", 'No. I have a runny nose.']], a3: [["{No, she doesn't.|No, she doesn't have a cold.|She does not have a cold.} She has a stomachache."], ["No, she doesn't. She have a stomachache.", "No, she don't. She has a stomachache.", "No, she doesn't. She has a cold."]], a4: [['Yes, he does.', '{Yes, he|He} has a sore throat.'], ['Yes, he do.', 'Yes, he have a sore throat.', 'Yes, he is.']], a5: [["{No, he doesn't.|No, he doesn't have a toothache.} He has a headache."], ["No, he doesn't. He has a toothache.", "No, he doesn't has a toothache. He has a headache."]], a6: [["{No, I don't.|I don't have a cold.} I have a sore throat."], ["No, I don't. I has a sore throat.", "No, I don't. I have sore throat."]],
    z1: [['Do you have a cold?'], ['Do you have cold?', 'Are you have a cold?', 'You have a cold?', 'Does you have a cold?']], z2: [['Does she have a fever?'], ['Does she has a fever?', 'Do she have a fever?', 'Does she have fever?']], z3: [['I have a toothache.'], ['I have toothache.', 'I has a toothache.']], z4: [['He has a headache.'], ['He have a headache.', 'He has headache.']], z5: [['May I help you?'], ['May I help your?', 'May help you?']], z6: [["{You're|You are} welcome{.|!}"], ['Your welcome.', 'You welcome.', 'Youre welcome.']] },
  '6-u3': { a1: [["{I'd|I would} like {some |}chicken{| for dinner}{|, please}."], ['I like some chicken.', "I'd like some soup.", "I'd some chicken.", 'Yes, please.']], a2: [['Yes, please{.|!}', 'Yes, please. {Thank you|Thanks}.', 'Yes, {thank you|thanks}.', "Yes, I'd like some salad{| for lunch}.", "Yes, please. I'd like some salad.", 'Yes, I would.'], ['Yes.', 'No, thank you.', 'Yes, I like.', 'Please.']], a3: [["No, {thank you|thanks}. I'd like {some |}soup{| for breakfast}{|, please}."], ['No, thank you.', "I'd like some soup.", "No, thank you. I'd like some bread.", 'No. ' + "I'd like some soup.", 'No, thank you. I like some soup.']], a4: [["I'd like {some |}bread{| for breakfast}."], ["I'd like some breads.", "I'd like some bread for lunch."]], a5: [["No, {thank you|thanks}. I'd like {some |}noodles{| for dinner}."], ["No, thank you. I'd like some noodle.", "No, thank you. I'd like some chicken."]], a6: [["I'd like {some |}salad{| for lunch}."], ["I'd like some salads.", "I'm like some salad."]],
    z1: [['What would you like{| to eat| to have} for lunch?'], ['What do you like for lunch?', 'What would you like for dinner?', 'What you would like for lunch?']], z2: [['Would you like some soup for dinner?'], ['Do you like some soup for dinner?', 'Would you like some soup for lunch?']], z3: [["I'd like some noodles{|, please}."], ["I'd like some noodle.", 'I like some noodles.']], z4: [["No, {thank you|thanks}. I'd like some bread{|, please}."], ["No, thank you. I'd like some breads.", 'No, thank you.']], z5: [['I see{.|!}'], ['I seen.', 'I saw.']], z6: [['Too bad{!|.}'], ['To bad!', 'Two bad!', 'Bad!']] },
  '6-u4': { a1: [["{It's|This is} my backpack.", "{It's|This is} mine."], ["It's me backpack.", "It's his backpack.", "It's I backpack.", "They're my backpack."]], a2: [["{It's|That's|That is} Tony's{| umbrella}."], ["It's Tony umbrella.", "It's Tonys umbrella.", "It's Amy's umbrella."]], a3: [["{They're|Those are} Amy's{| glasses}."], ["It's Amy's glasses.", "They're Amy glasses.", "They is Amy's glasses."]], a4: [["{They're|These are} his{| shoes}."], ["They're he shoes.", "They're her shoes.", "They're his shoe."]], a5: [["{It's|That's} {her water bottle|hers}."], ["It's she water bottle.", "It's his water bottle."]], a6: [["{It's|This is} {your workbook|yours}."], ["It's you workbook.", "It's my workbook."]],
    z1: [['Whose cap is this?', 'Whose is this cap?'], ["Who's cap is this?", 'Whose cap is that?', 'Who cap is this?', 'Whose cap this is?']], z2: [['Whose glasses are those?', 'Whose are those glasses?'], ['Whose glasses is that?', 'Whose glasses are these?', "Who's glasses are those?"]], z3: [["They{'re| are} my shoes."], ["They're my shoe.", "They're me shoes.", 'They my shoes.']], z4: [["It{'s| is} Tony's {lunchbox|lunch box}."], ["It's Tony lunchbox.", "It's Tonys lunchbox.", "Its Tony's lunchbox."]], z5: [["{Amazing|That's amazing|It's amazing|So amazing|It's so amazing}{!|.}"], ['Amazeing!', 'Amaze!']], z6: [["What{'s| is} the matter{| with you}?"], ["What's matter?", 'What the matter?', "What's the mater?"]] },
  '7-u1': { a1: [["{I'm|I am|I come} from Taiwan."], ["I from Taiwan.", "I'm from Japan.", "I'm Taiwan.", "I'm from taiwan."]], a2: [["{Yes, he is.|Yes, he's from Japan.|He's from Japan.|Yes, he comes from Japan.}"], ["Yes, he isn't.", 'Yes, he does.', "Yes, he's from Taiwan.", 'Yes.']], a3: [["{No, she isn't.|No, she's not.|No, she isn't from India.|She's not from India.} {She's|She comes} from {the UK|the U.K.|the United Kingdom}."], ["No, she isn't. She's from UK.", "No, she isn't. She's from India.", "No, she isn't. She's from the uk.", "No, she doesn't. She's from the UK."]], a4: [["{He's|He comes} from Australia."], ["He from Australia.", "She's from Australia.", "He's from Austria."]], a5: [["{No, he isn't.|No, he's not from Spain.} {He's|He comes} from {the USA|the U.S.A.|the US|the United States|America}."], ["No, he isn't. He's from USA.", "No, he isn't. He's from Spain."]], a6: [["{She's|She comes} from India."], ["She's from india.", "He's from India."]],
    z1: [['Where is he from?', "Where's he from?", 'Where does he come from?'], ['Where he is from?', 'Where is she from?', 'Where are he from?', 'Where is he?']], z2: [["{I'm|I come} from Australia."], ["I'm from australia.", "I'm Australia."]], z3: [['Is she from Taiwan?', 'Does she come from Taiwan?'], ['Does she from Taiwan?', 'She is from Taiwan?', 'Is he from Taiwan?']], z4: [["{He's|He comes} from Japan."], ["He's from japan.", 'He is Japan.']], z5: [["No, {she isn't|she's not}. {She's|She comes} from Spain."], ["No, she isn't. He's from Spain.", "She's from Spain."]], z6: [["{I'm|I come} from {the USA|the U.S.A.|the US|America}."], ["I'm from USA.", "I'm from the Usa."]] },
  '7-u2': { a1: [['I {go to school|get to school|go|go there} by {bike|bicycle}.'], ['I go to school by a bike.', 'I goes to school by bike.', 'I go school by bike.', 'I go to school on bike.']], a2: [['Yes, he does.', '{Yes, he|He} goes {to school |}by taxi.'], ['Yes, he do.', 'Yes, he go to school by taxi.', 'Yes, he is.', 'Yes, he goes to school by bus.']], a3: [["{No, she doesn't.|No, she doesn't go to school by bus.} She {goes to school|gets to school|goes} by {MRT|M.R.T.}."], ["No, she doesn't. She go to school by MRT.", "No, she doesn't. She goes to school by mrt.", "No, she doesn't. She goes to school by bus."]], a4: [['He {goes to school|goes|gets to school} on foot.'], ['He goes to school by foot.', 'He goes to school on feet.', 'He go to school on foot.']], a5: [["No, he {doesn't|does not}. He goes {to school |}by car."], ["No, he doesn't. He goes to school by train.", "No, he don't. He goes to school by car."]], a6: [['She goes {to school |}by scooter.'], ['She goes to school by scoter.', 'She goes to the school by scooter.']],
    z1: [['How does she {go|get} to school?'], ['How do she go to school?', 'How does she goes to school?', 'How she goes to school?', 'How does he go to school?']], z2: [['Does he {go|get} to school by train?'], ['Does he goes to school by train?', 'Is he go to school by train?']], z3: [['I {go|get} to school by bus.'], ['I go to school in bus.', 'I go to school by buses.']], z4: [['She {goes|gets} to school on foot.'], ['She goes to school by foot.', 'He goes to school on foot.']], z5: [['Does he go to school by {bike|bicycle}?'], ['Does he go to school by a bike?', 'Do he go to school by bike?']], z6: [['He goes to school by taxi.'], ['He go to school by taxi.', 'He goes to school by taxy.']] },
  '7-u3': { a1: [['I play baseball{| on weekends| on the weekend}.', 'On weekends, I play baseball.'], ['I plays baseball on weekends.', 'I play baseball on weekend.', 'I play basketball on weekends.', 'I play the baseball on weekends.']], a2: [['She listens to music{| in her free time}.', 'In her free time{,|} she listens to music.'], ['She listen to music in her free time.', 'She listens music in her free time.', 'She listens to music in his free time.']], a3: [['He rides {a|his} {bike|bicycle}{| in his free time}.'], ['He ride a bike in his free time.', 'He rides bike in his free time.', 'He rides a bike in he free time.']], a4: [['I watch TV{| on weekends}.', 'On weekends I watch TV.', 'I watch T.V. on weekends.'], ['I watch tv on weekends.', 'I watches TV on weekends.', 'I watch TV in weekends.']], a5: [['She {goes jogging|jogs}{| in her free time}.'], ['She go jogging in her free time.', 'She goes jog in her free time.', 'She goes to jogging in her free time.']], a6: [['He plays basketball{| in his free time}.'], ['He play basketball in his free time.', 'He plays baseball in his free time.']],
    z1: [['What do you do {on weekends|on the weekend}?', 'On weekends, what do you do?'], ['What you do on weekends?', 'What do you on weekends?', 'What does you do on weekends?']], z2: [['What does she do in her free time?'], ['What does she does in her free time?', 'What do she do in her free time?', 'What does she do in his free time?']], z3: [['I surf the {Internet|internet} on weekends.', 'On weekends, I surf the Internet.'], ['I surf Internet on weekends.', 'I surfs the Internet on weekends.']], z4: [['He studies English in his free time.', 'In his free time, he studies English.'], ['He studys English in his free time.', 'He study English in his free time.', 'He studies english in his free time.']], z5: [['She plays basketball in her free time.'], ['She play basketball in her free time.', 'She plays basketball in she free time.']], z6: [['I listen to music on weekends.', 'On weekends, I listen to music.'], ['I listen music on weekends.', 'I listens to music on weekends.']] },
  '7-u4': { a1: [["I go to school at {seven thirty|seven-thirty|7:30|half past seven}."], ['I go to school at seven thirteen.', 'I go to school on seven thirty.', 'I go to school at seven.', 'Seven thirty.', 'I goes to school at 7:30.']], a2: [['He gets up at {six thirty|6:30|half past six}.'], ['He get up at six thirty.', 'He gets up at six.', 'I get up at six thirty.']], a3: [["She {has|eats} lunch at {twelve|12|12:00|twelve o'clock|noon}."], ['She have lunch at twelve.', 'She has lunch at twenty.', 'She has a lunch at twelve thirty.']], a4: [["I take a shower at {eight|8:00|8 o'clock}."], ['I take shower at eight.', 'I takes a shower at eight.', 'I take a shower in eight.']], a5: [['He does {his |}homework at {five|5:00}.'], ['He do his homework at five.', 'He does my homework at five.', 'He does he homework at five.']], a6: [['She goes home at {four|4:00}.'], ['She go home at four.', 'She goes to home at four.', 'She goes home at five.']],
    z1: [['What time do you go to bed?'], ['What time you go to bed?', 'What time does you go to bed?', 'What time do you go to the bed?']], z2: [['What time does she get up?'], ['What time does she gets up?', 'What time do she get up?', 'What time she gets up?']], z3: [["I go home at {four|4:00|four o'clock}."], ['I go to home at four.', 'I go home on four.']], z4: [['He goes to bed at {nine thirty|9:30|half past nine}.'], ['He go to bed at nine thirty.', 'He goes to bed at nine.', 'He gos to bed at nine thirty.']], z5: [['She {takes|has} a shower at {eight|8:00}.'], ['She take a shower at eight.', 'She takes shower at eight.']], z6: [['I do {my |}homework at {five|5:00}.'], ['I do homework at five thirty.', 'I do my homeworks at five.', 'I does my homework at five.']] },
  '8-u1': { a1: [['I was at {the|a} mall{| yesterday}.', 'Yesterday{,|} I was at the mall.'], ['I were at the mall yesterday.', 'I am at the mall yesterday.', 'I was at mall yesterday.', 'I at the mall yesterday.']], a2: [['Yes, I was.', '{Yes, |}I was at home{| yesterday}.'], ['Yes, I were.', 'Yes, I am.', "Yes, I wasn't.", 'Yes, I did.']], a3: [["{No, I wasn't.|No, I was not.|No, I wasn't at school yesterday.} I was at the zoo{| yesterday}."], ["No, I weren't. I was at the zoo.", "No, I wasn't. I am at the zoo.", "No, I wasn't. I was at school.", "No, I wasn't."]], a4: [['He was at {the|a} {movie theater|theater}{| yesterday}.'], ['He were at the movie theater yesterday.', 'He is at the movie theater yesterday.', 'He was at movie theater yesterday.']], a5: [["{No, she wasn't.|She wasn't at the restaurant yesterday.} She was at home{| yesterday}."], ["No, she wasn't. She was at the home.", "No, she wasn't. She were at home."]], a6: [['Yes, he was.', 'Yes, he was at school{| yesterday}.'], ['Yes, he is.', 'Yes, he were.', "Yes, he wasn't."]],
    z1: [['Where was she yesterday?', 'Yesterday, where was she?'], ['Where were she yesterday?', 'Where is she yesterday?', 'Where she was yesterday?']], z2: [['Were you at {the|a} zoo yesterday?'], ['Was you at the zoo yesterday?', 'Are you at the zoo yesterday?', 'Were you at zoo yesterday?', 'You were at the zoo yesterday?']], z3: [['I was at school yesterday.', 'Yesterday, I was at school.'], ['I were at school yesterday.', 'I was at the zoo yesterday.']], z4: [['He was at {the|a} restaurant yesterday.'], ['He was at the restaurent yesterday.', 'He were at the restaurant yesterday.']], z5: [['Was he at home yesterday?'], ['Were he at home yesterday?', 'Was he at the home yesterday?']], z6: [['Where were you yesterday?'], ['Where was you yesterday?', 'Where are you yesterday?', 'Where you were yesterday?']] },
  '8-u2': { a1: [['I cleaned {my|the} room{| last night}.', 'Last night{,|} I cleaned my room.'], ['I clean my room last night.', 'I cleaned room last night.', 'I was cleaned my room last night.', 'I cleaned my room in last night.']], a2: [['Yes, I did.', '{Yes, |}I played basketball{| last night}.'], ['Yes, I do.', "Yes, I didn't.", 'Yes, I play basketball last night.', 'Yes, I was.']], a3: [["{No, I didn't.|No, I did not.|No, I didn't watch videos last night.} I walked {the|my} dog{| last night}."], ["No, I didn't. I walk the dog last night.", "No, I didn't watched videos last night. I walked the dog.", "No, I don't. I walked the dog last night."]], a4: [['He listened to music{| last night}.'], ['He listens to music last night.', 'He listened music last night.', 'He listen to music last night.']], a5: [["{No, I didn't.|No, I didn't listen to music last night.} I visited {a friend|my friend|friends|my friends}{| last night}."], ["No, I didn't. I visit a friend last night.", "No, I didn't. I visited friend last night."]], a6: [['She watched {videos|a video|some videos}{| last night}.'], ['She watches videos last night.', 'She watched video last night.', 'She watch videos last night.']],
    z1: [['What did he do last night?', 'Last night, what did he do?'], ['What did he did last night?', 'What does he do last night?', 'What he did last night?', 'What did he last night?']], z2: [['Did you visit a friend last night?'], ['Did you visited a friend last night?', 'Do you visit a friend last night?', 'Did you visit friend last night?']], z3: [['I played basketball last night.', 'Last night, I played basketball.'], ['I play basketball last night.', 'I plaied basketball last night.', 'I played the basketball last night.']], z4: [['She cleaned {her|the} room last night.'], ['She clean her room last night.', 'She cleans her room last night.', 'She cleaned she room last night.']], z5: [['Did you watch videos last night?'], ['Did you watched videos last night?', 'Did you watch video last night?', 'Were you watch videos last night?']], z6: [['I walked {the|my} dog last night.', 'I took {the|my} dog for a walk last night.'], ['I walk the dog last night.', 'I walked dog last night.', 'I walked the dogs last night.']] },
  '8-u3': { a1: [["{It's|It is|It costs|The jacket is} {two hundred|200} dollars.", "It's {|NT}${200}."], ["It's two hundred dollar.", "It's two hundreds dollars.", "They're two hundred dollars.", "It's three hundred dollars.", 'Two hundred dollars.']], a2: [["{They're|They are|The shorts are|They cost} {one hundred|a hundred|100} dollars."], ["It's one hundred dollars.", "They're one hundred dollar.", "They're hundred dollars."]], a3: [["{It's|The hat is} {ten|10} dollars.", "It's ${10}."], ["It's ten dollar.", "Its ten dollars.", "It's a ten dollars."]], a4: [["{They're|The jeans are} {five|5} hundred dollars.", "They're 500 dollars."], ["They're five hundred dollar.", "It's five hundred dollars."]], a5: [["{It's|The dress is} three hundred dollars."], ["It's three hundred dollar.", "They're three hundred dollars."]], a6: [["{They're|The pants are} {fifty|50} dollars."], ["They're fifteen dollars.", "They're fifty dollar.", "The pants is fifty dollars."]],
    z1: [['How much is {the|this} coat?', 'How much does {the|this} coat cost?'], ['How many is the coat?', 'How much are the coat?', 'How much is coat?', 'How much the coat is?']], z2: [['How much are {the|these} pants?', 'How much do {the|these} pants cost?'], ['How much is the pants?', 'How much are the pant?', 'How much are pants?']], z3: [['The skirt is {three hundred|300} dollars.'], ['The skirt are three hundred dollars.', 'The skirt is three hundred dollar.', 'The shirt is three hundred dollars.']], z4: [['How much is {the|this} {T-shirt|T–shirt}?', 'How much does {the|this} T-shirt cost?'], ['How much is the Tshirt?', 'How much is the T shirt?', 'How much are the T-shirt?', 'How much is T-shirt?']], z5: [["{It's|It is} {ten|10} dollars."], ["It's ten dollar.", "Its ten dollars."]], z6: [['The jeans are {two hundred|200} dollars.'], ['The jeans is two hundred dollars.', 'The jean are two hundred dollars.', 'The jeans are two hundred dollar.']] },
  '8-u4': { a1: [['My favorite season is {fall|autumn}.', "It's fall.", 'Fall is my favorite season.'], ['My favorite season is Fall.', 'My favorite season are fall.', 'My favorite season is spring.', 'I favorite season is fall.', 'My favorite season fall.']], a2: [["{Yes, it is.|Yes, it's snowy in winter.|It's snowy in winter.}"], ["Yes, it isn't.", 'Yes, it does.', "Yes, it's snow in winter."]], a3: [["{No, it isn't.|No, it's not.|No, it isn't dry in summer.} {It's hot and wet|It's wet and hot}{| in summer}."], ["No, it isn't. It's dry in summer.", "No, it isn't. It's hot and wet on summer.", "No, it isn't. It hot and wet in summer."]], a4: [["{His favorite season is|It's} summer."], ['He favorite season is summer.', 'Her favorite season is summer.', 'His favorite season is winter.']], a5: [["{No, it isn't.|No, it isn't hot in fall.} It's {cool and dry|dry and cool}{| in fall| in autumn| in the fall}."], ["No, it isn't. It's cool and hot in fall.", "No, it doesn't. It's cool and dry in fall."]], a6: [['{Her favorite season is|It is} spring.'], ['She favorite season is spring.', 'Hers favorite season is spring.']],
    z1: [["What{'s| is} her favorite season?"], ["What's she favorite season?", 'What her favorite season?', "What's her favorite seasons?", "Whats her favorite season?"]], z2: [['My favo{r|ur}ite season is winter.', 'Winter is my favorite season.'], ['I favorite season is winter.', 'My favorite season is Winter.', 'My favorite season is summer.']], z3: [["It's {warm and wet|wet and warm} in spring.", 'Spring is warm and wet.', "In spring, it's warm and wet."], ["It's warm and wet on spring.", "It's warm and dry in spring.", 'It warm and wet in spring.']], z4: [['Is it snowy in winter?', 'Is winter snowy?'], ['Does it snowy in winter?', 'It is snowy in winter?', 'Is it snow in winter?']], z5: [['His favorite season is spring.', 'Spring is his favorite season.'], ['He favorite season is spring.', 'His favorite season is the spring.']], z6: [["It's {cold and snowy|snowy and cold} in winter."], ["It's cold and snow in winter.", "Its cold and snowy in winter.", "It's cool and snowy in winter."]] }
};
const exp = s => { const m = /\{([^{}]*\|[^{}]*)\}/.exec(s); return m ? m[1].split('|').flatMap(x => exp(s.slice(0, m.index) + x + s.slice(m.index + m[0].length))) : [s.replace(/\$\{(\d+)\}/g, '$$$1')]; };
const full = s => s.replace(/\b(is|are|does|do|did|was|were)n't/g, '$1 not').replace(/\b(It|it|He|She|he|she|They|We|There|Where|What|That)'s\b/g, '$1 is').replace(/\bI'm\b/g, 'I am').replace(/'re\b/g, ' are').replace(/'d\b/g, ' would');
const gen2 = q => { const [, u, k] = /^tb:hanlin-(\d-u\d):wr:(\w+)$/.exec(q.id), r = (NEW[u] || {})[k]; return r ? { good: r[0].flatMap(exp).flatMap(x => [x, full(x)]), bad: r[1] } : { good: [], bad: [] }; };
UN2.forEach(id => wr(id).forEach(q => ok(q.kind === 'fix' || gen2(q).good.length && gen2(q).bad.length >= 2, q.id + ' 有人工列的說法')));
let gn = 0, wn = 0;
UN.forEach(id => wr(id).forEach(q => {
  const { good: gs, bad: bs } = (UN1.includes(id) ? gen : gen2)(q), all = [...new Set([q.answer].concat(gs))];
  all.forEach(a => { gn++; const z = a.replace(/'/g, '’').replace(/,/g, '，').replace(/\./g, '。').replace(/\?/g, '？').replace(/!/g, '！'); ok(E.check(q, a).ok && E.check(q, z).ok, `${q.id}「${q.prompt}」合理的說法要判對：${a} ← ${J(E.check(q, a).errs.map(e => e.msg))}`); });
  const A = q.answer, W = A.match(/[A-Za-z']+/g), big = W.slice().sort((a, b) => b.length - a.length)[0], put = (a, b) => A.replace(a, b), end = A.slice(-1);
  const wrong = [low1(A) === A ? A.replace(/^I/, 'i') : low1(A), A.slice(0, -1), A.slice(0, -1) + (end === '?' ? '.' : '?'), put(big, big.slice(0, 1) + big.slice(1) + 'zq'), A.slice(0, -1) + ' very' + end, W[0] + end, A.toUpperCase(), W.slice().reverse().join(' ') + end, put(' ', ' the the ')].concat(bs);
  const set = [...new Set(wrong)].filter(x => x !== A); ok(set.length >= 5, q.id + ' 至少 5 種錯法');
  set.forEach(x => { wn++; const r = E.check(q, x); ok(!r.ok && r.errs.length > 0, `${q.id}「${q.prompt}」要判錯：${x}`); });
}));
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), fn = app.slice(app.indexOf('function answerWrite'), app.indexOf('function seeWrite'));
ok((app.match(/e\.key === 'Enter'[^{]*keyCode !== 229\)/g) || []).length === 2, 'app.js：打字題、拼字填空格的 Enter 都略過選字（keyCode 229）');
ok(fn.length > 500 && !/KidsDaily\.rec|KidsDone|KidsLock/.test(fn) && /if \(n === 1\) \{ record\(/.test(fn) && /m\.type === 'tb-write' \|\| E\.old/.test(app), 'app.js：只記第一次、不算每日題數／單元完成／練習次數，「還有幾題新題」不含書寫題');
console.log(bad ? `en-write: ${bad} / ${n} FAILED` : `en-write: ${n} checks pass（批改 ${good.length + 2} 種可接受寫法＋${cases.length} 種錯誤；${UN.length * 18} 題產生 ${gn} 種合理說法、${wn} 種錯法）`);
process.exit(bad ? 1 : 0);