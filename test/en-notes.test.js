// test/en-notes.test.js — 英文文章行內注釋（12-04i）：en-notes.js 找字規則、note-tip.js 先 esc 再插標記、頁面接線、國文改用共用元件。
// 用法：node test/en-notes.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };

// 跟頁面一樣的載入順序（字表、片語表、人名地名、gept-core、en-notes、閱讀文章）
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx;
const evs = []; ctx.document = { addEventListener: (t) => evs.push(t), createElement: () => ({ setAttribute() { }, style: {} }), body: { appendChild() { } }, documentElement: { clientWidth: 375 } };
ctx.addEventListener = () => { };
vm.createContext(ctx);
const load = f => vm.runInContext(read(f), ctx, { filename: f });
['data/words.js', 'data/words-2.js', 'data/words-3.js', 'data/words-4.js', 'data/words-5.js', 'data/words-6.js', 'data/words-7.js', 'data/words-8.js', 'data/phrases.js', 'data/phrases-2.js',
  'gept/vocab/names.js', 'gept/gept-core.js', 'en-notes.js', 'note-tip.js', 'english-reading/reading-core.js'].forEach(load);
['s0', 'a1', 'a2', 'a3', 'a4', 'a5', 'j0', 'j1', 'j2', 'j3', 'j4', 'j5', 'j6'].forEach(k => load('english-reading/data/' + k + '.js'));
const EN = ctx.EnNotes, NT = ctx.NoteTip, ARTS = ctx.DATA_ER;
const txt = (t, o) => EN.marks(t, o).map(m => t.slice(m.s, m.e) + '=' + m.n.w);

// 1. 等級 1 不標（字表裡 lv 1 的寫法），其他字表字詞要標；長片語優先、不重疊
const basic = new Set(ctx.DATA_WORDS.filter(w => w.lv === 1).map(w => w.w.toLowerCase()).concat(ctx.DATA_PHRASES.filter(p => p.lv === 1).map(p => p.p.toLowerCase())));
const s1 = 'It rains almost every day, and the sky stays gray for a long time.';
const m1 = txt(s1);
ok(m1.includes('almost=almost') && m1.includes('stays=stay') && m1.includes('for a long time=for a long time'), '標字表字詞、stays → stay、長片語整串 ' + m1);
ok(!m1.some(x => /^(it|the|and|day|sky|every)=/i.test(x)) && !m1.some(x => x === 'a long time=a long time'), '基礎字（lv 1）不標、短片語不拆開重標 ' + m1);
ok(['the', 'be', 'go', 'a'].every(w => basic.has(w)) && !txt('The dog is going to go home.').length, 'the／be(is)／go 是等級 1，不標');
// 2. 字形變化對回原字（規則＋不規則表 IRR），文章生字優先、同段同詞只標一次
ok(txt('The farmers taught us and built a fence.').join() === 'farmers=farmer,taught=teach,built=build,fence=fence', '複數、不規則過去式對回原形 ' + txt('The farmers taught us and built a fence.'));
ok(txt('Two spoonbills flew by.', { gloss: { spoonbill: '黑面琵鷺' } })[0] === 'spoonbills=spoonbill', '文章生字（gloss）複數也標');
const seen = {}; EN.marks('The air is fresh.', { seen }); ok(!txt('Fresh air is good.', { seen }).length, '同一段同一個詞只標第一次');
// 3. 專有名詞、字義題考的字不標
ok(!txt('Mark and Rose visited Tainan.').some(x => /^(Mark|Rose)=/.test(x)) && txt('Mark and Rose visited Tainan.').includes('visited=visit'), '人名（names.js）不標、visited 照標');
ok(!txt('Clothes do not dry easily.', { skip: ['dry'] }).some(x => /^dry=/.test(x)), '字義題考的字（skip）不標');
// 4. 全部閱讀文章：每篇字義題考的字不出現在標註裡、標的字都不是等級 1
let bad = [], nMarks = 0;
ARTS.forEach(a => {
  const skip = a.qs.filter(q => q.k === 'vocab').map(q => (/["“]([^"”]+)["”]/.exec(q.q) || [])[1]).filter(Boolean).map(s => s.toLowerCase());
  const seen = {};   // 整篇共用：比頁面（每段一個）更嚴
  ctx.EnReading.units(a).forEach(u => (u.cells ? u.cells.map(String) : [u.t]).forEach(t => EN.marks(t, { gloss: a.gloss, names: a.names, skip, seen }).forEach(m => {
    nMarks++; const w = t.slice(m.s, m.e).toLowerCase();
    if (a.gloss && a.gloss[m.n.w]) return;   // 文章生字：下面「📌 生字」本來就列出中文，照舊標
    if (skip.includes(w) || skip.includes(m.n.w.toLowerCase())) bad.push(a.id + ' 字義題的字 ' + w);
    if (basic.has(m.n.w.toLowerCase())) bad.push(a.id + ' 等級 1 ' + w);
  })));
});
ok(nMarks > 3000 && !bad.length, `全部 ${ARTS.length} 篇：${nMarks} 個標註、沒有字義題的字、沒有等級 1 ` + bad.slice(0, 5).join('／'));
const j061 = ARTS.find(a => a.id === 'j061');
ok(j061 && EN.marks(j061.body[1][0], { gloss: j061.gloss }).length >= 2, '國二 j061 第二段第一句有行內標註');

// 5. note-tip.js：先 esc 再插標記；data-nt 指到小卡內容；可 Tab
const t5 = '<img src=x onerror="x()"> & visit';
const h5 = NT.wrap(t5, [{ s: 0, e: 4, n: { w: '<img', zy: '', d: '<b>' } }, { s: t5.length - 5, e: t5.length, n: { w: 'visit', zy: '動詞', d: '拜訪' } }]);
ok(!/<img/.test(h5) && h5.indexOf('&lt;img</span> src=x onerror=&quot;x()&quot;&gt; &amp; <span') > 0 && (h5.match(/<span class="jc-nt" tabindex="0" role="button" aria-expanded="false" data-nt="\d+">/g) || []).length === 2, 'wrap 先 esc 再插標記 ' + h5);
ok(NT.wrap('plain <b>', []) === 'plain &lt;b&gt;', '沒有標註＝整段 esc');
ok(['pointerover', 'pointerout', 'focusin', 'focusout', 'keydown', 'click'].every(t => evs.includes(t)), 'note-tip.js 掛 hover／點一下／Tab／Esc 事件');

// 6. 接線：英文閱讀、國二課本對話、國文改用共用元件
const er = read('english-reading/index.html'), rj = read('english-reading/reading.js'), ix = read('index.html'), app = read('app.js');
const P = (h, s) => h.search(new RegExp('(src|href)="' + s.replace(/[.]/g, '\\.')));
ok(['../data/words-8.js', '../data/phrases-2.js', '../gept/vocab/names.js', '../gept/gept-core.js', '../en-notes.js', '../note-tip.js'].every(s => P(er, s) > 0 && P(er, s) < P(er, 'reading.js"')) && P(er, '../note-tip.css') > 0, 'english-reading/index.html：字表、gept-core、en-notes、note-tip 在 reading.js 前');
ok(/noteHTML\(x\[0\]\.t, a, seen\)/.test(rj) && /EnNotes\.marks\(text, \{ gloss: a\.gloss, names: a\.names, skip: vocabSkip\(a\), seen: seen \}\)/.test(rj) && !/class="er-gl"|\.er-gl \{/.test(rj + read('english-reading/reading.css')), 'reading.js：生字＋字表行內標註、字義題的字 skip、舊 er-gl 拿掉');
ok(/function glossBox\(a\)/.test(rj), 'reading.js：📌 生字列表保留');
ok(P(ix, 'en-notes.js') > P(ix, 'gept/gept-core.js') && P(ix, 'note-tip.js') > 0 && P(ix, 'note-tip.js') < P(ix, 'island.js') && P(ix, 'note-tip.css') > 0, 'index.html：gept-core → en-notes、note-tip');
ok(/const j2n = tbTrack\(u\.id\) === 'J2' && window\.EnNotes && window\.NoteTip;/.test(app) && /<span class="en say">\$\{enN\(l\.en\)\}<\/span>/.test(app), 'app.js：國二單元情境對話行內標註（國一、五六年級照舊 esc）');
const jj = read('chinese/jh/jh.js'), jh = read('chinese/jh/jh.html'), jc = read('chinese/jh/jh.css'), nc = read('note-tip.css');
ok(/NoteTip\.wrap\(p, JC\.marks\(t, i\)\)/.test(jj) && !/function tipShow|function inl\(/.test(jj) && jh.indexOf('note-tip.js') > 0 && jh.indexOf('note-tip.js') < jh.indexOf('jh.js"') && jh.indexOf('note-tip.css') > jh.indexOf('jh.css'), '國文 jh.js／jh.html 改用 note-tip.js（同一份元件）');
ok(!/\.jc-nt[{:[]|\.jc-tip[{[ ]/.test(jc) && /\.jc-nt\{border-bottom:2px dotted #c08a00/.test(nc) && /\.jc-tip\{position:fixed/.test(nc), '小卡樣式搬到 note-tip.css（國文樣式不變）');
// 8. 12-04j 發音：NoteTip.wrap(文字, marks, {say})：點一下／Enter／空白鍵開小卡才念（念小卡上的 n.w）、小卡有 🔊；滑鼠移上去、Tab 聚焦不念；沒給 say（國文）沒 🔊、不念
{
  const H = {}, tip = { style: {}, innerHTML: '', setAttribute() { }, insertAdjacentHTML(p, h) { this.innerHTML += h; }, offsetWidth: 100, offsetHeight: 30 };
  const c2 = { console, innerHeight: 800, addEventListener() { }, document: { addEventListener: (t, f) => { H[t] = f; }, createElement: () => tip, body: { appendChild() { } }, documentElement: { clientWidth: 375 } } };
  c2.window = c2; vm.createContext(c2); vm.runInContext(read('note-tip.js'), c2, { filename: 'note-tip.js' });
  const N = c2.NoteTip, said = [], M = [{ s: 7, e: 12, n: { w: 'plum', zy: '名詞', d: '李子' } }];
  const h1 = N.wrap('I like plums.', M, { say: w => said.push(w) }), h2 = N.wrap('學而', [{ s: 0, e: 2, n: { w: '學而', d: 'x' } }]);
  const el = k => { const o = { getAttribute: a => (a === 'data-nt' ? String(k) : null), setAttribute() { }, removeAttribute() { }, contains: () => false, getBoundingClientRect: () => ({ left: 0, right: 10, top: 0, bottom: 10, width: 10, height: 10 }) }; o.closest = () => o; return o; };
  const E0 = el(0), E1 = el(1), fire = (t, target, o) => H[t](Object.assign({ target, stopPropagation() { }, preventDefault() { } }, o || {}));
  const shown = () => !tip.hidden, icon = () => /class="jc-say"[^>]*>🔊/.test(tip.innerHTML);
  ok(h1.replace(/data-nt="\d+"/, '') === N.wrap('I like plums.', M).replace(/data-nt="\d+"/, '') &&!/🔊/.test(h1 + h2), 'wrap 的 HTML 跟沒給 say 一樣（🔊 只在小卡上）');
  fire('pointerover', E0, { pointerType: 'mouse' });
  ok(shown() && icon() && /<b>plum<\/b>/.test(tip.innerHTML) && !said.length, '英文：滑鼠移上去 → 小卡有 🔊、不念');
  fire('click', E0); ok(said.join() === 'plum', '英文：點一下 → 念小卡上的字（原形 plum，不是文中的 plums）');
  fire('click', E0); ok(!shown() && said.length === 1, '再點一下 → 關、不念');
  fire('focusin', E0); ok(shown() && said.length === 1, 'Tab 聚焦 → 開、不念');
  fire('keydown', E0, { key: 'Enter' }); ok(said.length === 2, '聚焦後按 Enter → 念');
  fire('keydown', E0, { key: 'Escape' }); fire('keydown', E0, { key: ' ' }); ok(shown() && said.length === 3, '空白鍵開 → 也念');
  fire('click', E1); ok(shown() && !icon() && /<b>學而<\/b>/.test(tip.innerHTML) && said.length === 3, '國文（沒給 say）：點一下開小卡、沒有 🔊、不念');
  N.reset(); N.wrap('plums', [{ s: 0, e: 5, n: M[0].n }]); fire('click', { closest: () => null }); fire('click', E0); ok(!icon() && said.length === 3, 'reset 後重包沒給 say → 不念、沒 🔊');
}
const rj2 = read('english-reading/reading.js'), app2 = read('app.js'), jj2 = read('chinese/jh/jh.js');
ok(/\{ say: TTS \? sayWord : null \}/.test(rj2) && /function sayWord\(w\) \{ sayStop\(\); TTS\.speak\(w, 'N'\); \}/.test(rj2), 'reading.js：小卡發音用站上的 GeptTTS（先停句子朗讀）');
ok(/NoteTip\.wrap\(t, EnNotes\.marks\(t\), \{ say: speak \}\)/.test(app2) && /function speak\(text\)/.test(app2), 'app.js：國二對話小卡發音用首頁的 speak()（口音、語速設定照舊）');
ok(!/say:/.test(jj2) && /NoteTip\.wrap\(p, JC\.marks\(t, i\)\)/.test(jj2), '國文 jh.js 不給 say（沒有 🔊、不念）');
// 7. 不碰出題、計分、每日清單、同步：兩支新檔不讀寫 localStorage、不呼叫 KidsDaily／KidsCoins／KESync
const nf = read('en-notes.js') + read('note-tip.js');
ok(!/localStorage|sessionStorage|KidsDaily|KidsCoins|KESync|KidsMistakes/.test(nf), 'en-notes.js、note-tip.js 不碰存檔、每日清單、學習幣、同步');

console.log(`en-notes: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
