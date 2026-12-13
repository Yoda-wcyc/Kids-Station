/* 英文打字題判分（2026-12-13，五上查錯清單）：node test/en-judge.test.js（smoke 會跑）
   - 每一種當時被判錯的對的寫法都要判對；錯的寫法（大小寫改錯題的 on monday、句尾 it's、錯的選項）都要判錯
   - 國一、國二、段考複習、錯題本、聽力都用同一支 E.check；段考複習的題目也要看得到提示
   - 音節底線：加 s 的字照原字切 */
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..')), read = f => fs.readFileSync(path.join(root, f), 'utf8');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; if (bad < 40) console.error('FAIL', m); } };
const W = { console }; W.window = W; vm.createContext(W);
[...read('index.html').matchAll(/src="(data\/[\w-]+\.js)/g)].forEach(m => vm.runInContext(read(m[1]), W));
const KE = W.KE = require(path.join(root, 'engine.js')), EX = require(path.join(root, 'exam.js')), Y = require(path.join(root, 'syl.js'));
const E = new KE.Engine({ words: W.DATA_WORDS, phrases: W.DATA_PHRASES, roots: W.DATA_ROOTS, grammar: W.DATA_GRAMMAR, patterns: W.DATA_PATTERNS, textbook: W.DATA_TEXTBOOK });
const good = (id, ...xs) => xs.forEach(x => ok(E.get(id) && E.check(E.get(id), x).ok, `要對：${id} ← ${x}`));
const wrong = (id, ...xs) => xs.forEach(x => ok(E.get(id) && !E.check(E.get(id), x).ok, `要錯：${id} ← ${x}`));
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], lo = s => s.toLowerCase();

// 1. 大小寫改錯題：原句、小寫星期都錯；大寫對了才對（P.E. 也收）
wrong('g:do-does-on:9:type', 'I have PE class on monday.', 'i have pe class on monday', 'I have P.E. class on monday.');
good('g:do-does-on:9:type', 'I have PE class on Monday.', 'I have PE class on Monday', 'I have P.E. class on Monday.');
ok(E.check(E.get('g:do-does-on:9:type'), 'I have PE class on monday.').diffAt === 5 && /大小寫/.test(E.get('g:do-does-on:9:type').sub), '大小寫改錯題：標出 Monday、說明寫大小寫');
// 大小寫題（國一星期、月份、整句回答也算）：縮寫、完整寫法都收，全部小寫照樣錯
const full = s => s.replace(/\b(It|He|She|That|What|Where|Who|How|There|Here)'s\b/gi, '$1 is').replace(/\b(\w+)'re\b/g, '$1 are').replace(/\bI'm\b/g, 'I am').replace(/\bcan't\b/gi, 'cannot').replace(/(\w)n't\b/g, '$1 not');
const short = s => s.replace(/\b(It|He|She|That|What|Where|Who|How|There|Here) is (?=\S)/gi, "$1's ").replace(/\b(You|We|They) are (?=\S)/gi, "$1're ").replace(/\bI am (?=\S)/g, "I'm ").replace(/\b(is|are|do|does|did) not\b/gi, "$1n't");
const CS = E.meta.filter(m => KE.isTyped(m) && m.type !== 'word-gap' && m.type !== 'tb-write').map(m => m.make()).filter(q => q.cs); ok(CS.length >= 14, '大小寫題 ' + CS.length);
CS.forEach(q => { [q.answer].concat(q.alts || []).forEach(a => good(q.id, a, full(a), short(a))); wrong(q.id, lo(q.answer), lo(full(q.answer))); });
good('tb:en-g7a-u6:anst:r6', "It's Wednesday.", 'It is Wednesday.', 'It is Wednesday'); wrong('tb:en-g7a-u6:anst:r6', "It's wednesday.", 'It is wednesday.', 'It is Saturday.');
good('tb:en-g7a-u6:anst:r7', "It's Saturday.", 'It is Saturday.'); wrong('tb:en-g7a-u6:anst:r7', "It's saturday.", 'It is saturday.', 'It is Saturdays.');
// 2、3. PE
good('w:pe:spell', 'PE', 'P.E.', 'P.E', 'p.e.'); good('w:pe:type', 'PE', 'P.E.', 'PE class', 'P.E. class'); good('w:pe:extype', 'P.E.', 'PE class', 'P.E. class'); wrong('w:pe:type', 'P', 'EP', 'class');
good('g:do-does-on:29:type', 'Do Amy and Ben have P.E. class on Thursday?', 'Did Amy and Ben have P.E. class on Thursday?');
// 4、19、27. 句中標點、少逗號、全形標點
good('ph:good-idea:extype', "Good idea. Let's go.", "Good idea, let's go.", "Good idea! Let's go."); good('ph:take-care:extype', 'Bye. Take care.', 'Bye, take care.');
good('ph:excuse-me:extype', 'Excuse me. Where is the bathroom?', 'Excuse me, where is the bathroom？'); good('ph:say-cheese:extype', 'Say cheese. One, two, three.', 'Say cheese! One two three!');
good('tb:hanlin-5-u2:dl:1:type', 'Sure! Follow me.', 'Sure. Follow me.', 'Sure，follow me。', 'Of course, follow me.', 'Of course! Follow me.');
['p:is-it-today:t1', 'p:is-it-today:1:speak'].forEach(id => good(id, 'Yes it is.', "Yes, that's right."));
good('p:is-it-today:x1:type', "No it isn't. It's Thursday.", "No, it isn't. Today is Thursday."); good('p:does-she-like:x1:type', 'Yes she does.', 'Yes,she does.'); good('p:does-she-like:x2:type', "No he doesn't. He likes lions.");
good('tb:hanlin-5-u1:zh:it:sunday', 'It＇s Sunday.', 'It＇s Sunday。', 'Ｉｔ’ｓ　Ｓｕｎｄａｙ．'); good('tb:hanlin-5-u2:dl:1:type', 'Sure follow me.'); wrong('tb:hanlin-5-u2:dl:1:type', 'Follow me.', 'Sure follows me.');
good('tb:hanlin-5-u1:zh:what-day', 'What day is today？', 'What day is it today?');
// 5、6、28. 星期
DAYS.forEach((d, i) => {
  good(`tb:hanlin-5-u1:zh:q:${lo(d)}`, `Is today ${d}?`, `Is it ${d} today?`); wrong(`tb:hanlin-5-u1:zh:q:${lo(d)}`, `Is today ${DAYS[(i + 1) % 7]}?`, `It is ${d} today.`);
  good(`tb:hanlin-5-u1:zh:it:${lo(d)}`, `Today's ${d}.`, `Today is ${d}.`);
  [1, 6].forEach(k => { const x = DAYS[(i + k) % 7], id = `tb:hanlin-5-u1:anst:n:${lo(d)}:${lo(x)}`;
    good(id, `No, it isn't. Today is ${x}.`, `No, it isn't. It's ${x} today.`, `No it is not. It is ${x}.`, `No, it isn't, it's ${x}.`); wrong(id, "No, it isn't.", `No, it isn't. It's ${d}.`, `No, it's not.`, `No, it doesn't. It's ${x}.`); });
  wrong(`tb:hanlin-5-u1:anst:y:${lo(d)}`, "Yes, it's.", "Yes it's", "Yes, it's。"); good(`tb:hanlin-5-u1:anst:y:${lo(d)}`, 'Yes, it is.', 'Yes it is', 'Yes,it is.');
});
good('p:is-it-today:x0:type', 'Is today Tuesday?'); good('p:is-it-today:x2:type', 'Is today Wednesday?'); good('p:is-it-today:t0', 'Is today Sunday?');
// 7. There's a …
['elephant', 'horse', 'lion', 'monkey', 'tiger', 'turtle', 'zebra', 'koala'].forEach(a => { const an = a === 'elephant' ? 'an' : 'a'; good(`tb:hanlin-5-u4:zh:one:${a}`, `There's ${an} ${a}.`, `There is ${an} ${a}.`, `There is one ${a}.`); wrong(`tb:hanlin-5-u4:zh:one:${a}`, `There are one ${a}.`, `There's ${an === 'a' ? 'an' : 'a'} ${a}.`, `There's one ${a}s.`); });
good('p:how-many-are-there:x2:type', "There's an elephant.", "There's 1 elephant.", 'There is 1 elephant.');
// 20、21、22、28
good('ph:excuse-me:extype', "Excuse me, where's the restroom?", 'Excuse me, where is the toilet?'); good('ph:take-care:extype', 'Bye-bye! Take care.', 'Goodbye! Take care.');
good('ph:have-a-good-time:filltype', 'had a great time', 'had fun'); good('ph:have-a-good-time:type', 'have a great time'); wrong('ph:have-a-good-time:filltype', 'have a great time'); wrong('ph:have-a-good-time:dict', 'have a great time');
good('tb:hanlin-5-u2:dl:0:type', 'Could we go to the park?', 'May we go to the park?');
good('tb:hanlin-5-u2:zh:you:math:monday', 'Do you have math on Monday?', 'Do you have math class on Monday？'); wrong('tb:hanlin-5-u2:zh:you:math:monday', 'Do you have a math class on Monday?');   // 課本教 class 前不加冠詞，照舊不收
wrong('tb:hanlin-5-u2:zh:he:art:tuesday', 'Does he have a art class on Tuesday?', 'Do he have art class on Tuesday?');
// 26. 🎤 PE
['P.E.', 'P E', 'PE'].forEach(h => good('w:pe:speak', h)); good('g:do-does-on:9:speak', 'I have P.E. class on Monday'); good('p:does-he-have-class:4:speak', 'does he have P E class on Monday');

// 9、11–14、17、25. 提示：一般練習、段考複習都看得到；提示裡不夾過去式的答案
const hint = (id, re) => ok(E.get(id) && re.test(E.get(id).sub), `要有提示 ${re}：${id}「${(E.get(id) || {}).sub}」`);
Object.entries({ 'present:0': 'go', 'present:1': 'drink', 'present:3': 'study', 'present:4': 'play', 'there-be:6': '任何', 'wh:8': '哪一個', 'do-does-on:0': 'Do 或 Does', 'do-does-on:1': 'Do 或 Does', 'do-does-on:2': '介系詞' }).forEach(([k, h]) => hint(`g:${k}:type`, new RegExp('提示：.*' + h)));
'be:0 be:1 be:2 be:3 be:6 be:7 be:12 do-does-on:6 do-does-on:10 present:5 present:6 present:9 present:12 present:15 present:16 present:17 present:20 present:21 present:22 present:23 present:24 present:25 present:26 present:27 present:28 present:29 there-be:0 there-be:1 there-be:2 there-be:4 there-be:5 there-be:7 there-be:10 there-be:11 there-be:12 there-be:14 wh:26 wh:28'.split(' ').forEach(k => hint(`g:${k}:type`, /提示：現在式/));
const typedHint = { dd: /Do 或 Does/, does: /Do 或 Does/, on: /介系詞/, are: /現在式/, be: /現在式/, wh: /什麼/ };
['hanlin-5-u1', 'hanlin-5-u2', 'hanlin-5-u3', 'hanlin-5-u4'].forEach(u => {
  const pool = EX.pool(W, { key: 'tb:' + u, uid: u, kind: 'english' }).filter(q => q.type === 'text'); ok(pool.length > 20, '段考複習題庫 ' + u + ' ' + pool.length);
  // 段考複習的判分（EX.judge）：全形字、漏逗號也算對，亂寫照樣錯
  pool.forEach(q => { const a = q.raw.answer, full = a.replace(/[!-~]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xFEE0)).replace(/ /g, '　').replace(/．$/, '。'); ok(EX.judge(W, q, full).ok && EX.judge(W, q, a.replace(/,/g, '')).ok && !EX.judge(W, q, full + '　ｘ').ok && !EX.judge(W, q, '').ok, '段考複習判分 ' + q.id + ' ' + full); });
  let k = 0; pool.forEach(q => { const f = q.id.split(':')[2], re = /:type$/.test(q.id) && typedHint[f]; if (re) { k++; ok(re.test(q.stem), '段考複習看得到提示 ' + q.id + ' ' + q.stem); } }); ok(k > 0, '段考複習有抽到要提示的題 ' + u);
});
E.meta.filter(m => /^tb:hanlin-5-u3:zh:(go|wq):/.test(m.id)).forEach(m => hint(m.id, /提示：.*going/));
// 16. 回答要寫什麼，說明講清楚
hint('tb:hanlin-5-u1:anst:w:monday', /完整的句子/); hint('tb:hanlin-5-u1:anst:n:monday:tuesday', /寫兩句/); hint('tb:hanlin-5-u2:anst:you:art:monday:y', /打出回答/);
// 10、18、23. 選擇題：錯的選項要真的錯
ok(!E.get('g:present:3').options.includes('studied'), 'Amy ___ English every day. 沒有 studied');
for (let i = 0; i < 30; i++) {
  ok(!E.get('ph:good-idea:fill').options.some(o => /right now|at school/i.test(o)) && !E.get('ph:excuse-me:fill').options.some(o => /^(at|in|on) /i.test(o)) && !E.get('ph:in-a-hurry:fill').options.includes('a few'), '片語填空的錯選項放進去不能也通');
}
W.DATA_TEXTBOOK.find(u => u.id === 'hanlin-5-u3').replies.forEach(r => ok(!r.wrong.some(x => /going to hospital|in \w+ Street/.test(x)) && new Set(r.wrong.concat(r.en)).size === 4, '英式也對的說法不當錯選項 ' + r.key));
E.meta.filter(m => /^tb:hanlin-5-u3:on:st:\w+$/.test(m.id)).forEach(m => ok(!E.get(m.id).options.includes('in'), '街名題沒有 in'));

// 全部年級：畫面上當「錯」的寫法，打字打出來不能變成對；正解（含句中標點全拿掉）一定對
W.DATA_GRAMMAR.forEach(g => g.q.forEach((q, i) => wrong(`g:${g.id}:${i}:type`, ...(q.type === 'fill' ? q.opts.filter(o => o !== q.a) : [q.wrong]))));
W.DATA_TEXTBOOK.forEach(u => {
  (u.replies || []).forEach(r => wrong(`tb:${u.id}:anst:${r.key}`, ...r.wrong));
  (u.sents || []).forEach(x => (x.blanks || []).forEach(b => wrong(`tb:${u.id}:${b.fam}:${x.key}:type`, ...b.opts.filter(o => o !== b.w))));
});
E.meta.filter(m => KE.isTyped(m) && m.type !== 'word-gap' && m.type !== 'tb-write').forEach(m => { const q = m.make(); [q.answer].concat(q.alts || []).forEach(a => ok(E.check(q, a).ok && E.check(q, a.replace(/,/g, '')).ok && E.check(q, a.replace(/\?$/, '？').replace(/\.$/, '。')).ok, '正解一定對 ' + m.id + ' ' + a)); });

// 15. 音節：加 s 照原字切
const S = W.DATA_SYLLABLES, seg = w => Y.split(S, w).filter(x => x.k >= 0).map(x => x.t).join('-');
'e-le-phants hor-ses li-ons mon-keys ti-gers tur-tles ze-bras ko-a-las pa-rents grand-pa-rents tea-chers ap-ples pen-cils stu-dents watch-es brush-es wash-es Sun-days Mon-days Sa-tur-days stu-dies ba-bies to-ma-toes glas-ses fa-ces boys cats'.split(' ').forEach(s => ok(seg(s.replace(/-/g, '')) === s, '音節 ' + s + ' → ' + seg(s.replace(/-/g, ''))));
'ko-a-la bus class al-ways ten-nis news zzqxvs ss es'.split(' ').forEach(s => ok(seg(s.replace(/-/g, '')) === s, '音節（不是加 s 的字不變）' + s + ' → ' + seg(s.replace(/-/g, ''))));

console.log(`en-judge: ${n - bad} passed, ${bad} failed`);
process.exit(bad ? 1 : 0);
