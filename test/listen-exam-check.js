// 🎧 聽力考卷題型題庫檢查（data/listen/*.js）：node test/listen-exam-check.js [單元]（給單元＝只查那一個）；規則說明在 demo\kids-listen-exam\規格.md
// 看不出「題目跟念稿的意思對不對」：每題仍要人（或另一個代理）遮住答案、只看念稿重做一次
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const L = require(path.join(root, 'listen.js'));
const WHO = ['Amy', 'Ben', 'Tim', 'Kate', 'Mom', 'Dad', 'Grandma', 'Grandpa', 'Teacher', 'Man', 'Woman'];
// 課本資料裡沒有、但考卷一直在用的字（五上 U3 考卷的允許字表同一份）
const BASIC = 'hi hello teacher good morning man woman mom dad grandma grandpa amy ben tim kate a an the and or not yes no in on it he she we they you i is are am its do does have can to sure follow hurry idea time go going class me'.split(' ');
const words = s => String(s).toLowerCase().replace(/[’‘]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
const flat = s => words(s).join(' ');

function load(only) {
  const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
  const run = f => vm.runInContext(fs.readFileSync(path.join(root, 'data', f), 'utf8'), ctx, { filename: f });
  run('words.js'); fs.readdirSync(path.join(root, 'data')).filter(f => /^words-\d+\.js$/.test(f)).forEach(run); run('textbook.js');
  fs.readdirSync(path.join(root, 'data', 'listen')).filter(f => f.endsWith('.js') && (!only || f === only + '.js')).forEach(f => run('listen/' + f));
  return ctx;
}
// 這個單元和之前單元用過的字（單字表＋句子＋問答）；縮寫拆開也算（she's → she、is）
function allowed(tb, id) {
  const ok = new Set(BASIC), us = tb.filter(u => /^hanlin-/.test(u.id));
  us.slice(0, us.findIndex(u => u.id === id) + 1).forEach(u => {
    const t = [(u.groups || []).map(g => g.words.concat(g.phrases || []).join(' ').replace(/-/g, ' ')), (u.sents || []).map(x => x.en), (u.qa || []).map(x => [x.q, x.a]), (u.replies || []).map(x => [x.q, x.en])].flat(9).join(' ');
    words(t).forEach(w => ok.add(w));
  });
  return w => ok.has(w) || /^(?:it|he|she|we|they|you|i|where|what|that|who)'(?:s|re|m)$/.test(w) && ok.has(w.split("'")[0]) || /^(?:is|are|do|does|ca)n't$/.test(w) || (w.endsWith("'s") && WHO.map(x => x.toLowerCase()).includes(w.slice(0, -2)));
}

function check(id, b, D, want) {
  const err = [], info = [], N = Object.assign({ d: 40, t: 10, i: 30 }, want), bad = (n, m) => err.push(`${id} ${n}：${m}`);
  const can = allowed(D.DATA_TEXTBOOK, id), unit = D.DATA_TEXTBOOK.find(u => u.id === id);
  if (!unit) { bad('', '課本沒有這個單元'); return { err, info }; }
  const spread = (k, pos, n) => {   // 答案位置：各位置最多差 1、同一位置不連 3 題
    const c = Array.from({ length: n }, (_, i) => pos.filter(p => p === i).length);
    if (Math.max(...c) - Math.min(...c) > 1) bad(k, '答案位置不平均 ' + c.join('/'));
    pos.forEach((p, i) => { if (i > 1 && p === pos[i - 1] && p === pos[i - 2]) bad(k + (i + 1), '答案連 3 題同一個位置'); });
  };
  const zh = z => /[一-鿿]/.test(z || '');
  // 解說裡引用的英文（兩個字以上）要真的念過
  const quoted = (tag, y, said) => { if (!zh(y)) bad(tag, '沒有解說'); (String(y).match(/[A-Za-z][A-Za-z' ,]*[A-Za-z]/g) || []).filter(q => words(q).length > 1).forEach(q => { if (!(' ' + said + ' ').includes(' ' + flat(q) + ' ')) bad(tag, `解說引用「${q}」念稿沒有`); }); };
  const range = (tag, en) => words(en).forEach(w => { if (!can(w)) bad(tag, `「${w}」還沒教過`); });
  const lines = (tag, s) => { s.forEach(l => { if (!WHO.includes(l[0])) bad(tag, '不認得說話的人 ' + l[0]); if (!zh(l[2])) bad(tag, '念稿缺中文'); range(tag, l[1]); }); return flat(s.map(l => l[1]).join(' ')); };
  // 這個單元的字：中文 → 英文（看選項有沒有都念到）
  const en = {}; D.DATA_TEXTBOOK.forEach(u => (u.groups || []).forEach(g => g.words.forEach(k => { const w = D.DATA_WORDS.find(x => (x.id || x.w.toLowerCase().replace(/[^a-z0-9]+/g, '-')) === k); if (w) en[((u.tz || {})[k] || w.zh).split(/[；;，,（(]/)[0]] = w.w.toLowerCase(); })));
  Object.assign(en, { 媽媽: 'mom', 爸爸: 'dad', 奶奶: 'grandma', 爺爺: 'grandpa', 老師: 'teacher' });
  const heard = (o, said) => { const z = o.replace(/^\S+ /, ''), e = en[z] || (/^[A-Za-z]+$/.test(z) ? z.toLowerCase() : ''); return !e ? null : (' ' + said).includes(' ' + e); };
  if (b.d.length !== N.d || b.t.length !== N.t || b.i.length !== N.i) bad('', `題數要 ${N.d}/${N.t} 篇/${N.i}，實際 ${b.d.length}/${b.t.length}/${b.i.length}`);
  ['d', 't', 'i'].forEach(k => b[k].forEach((x, i) => { if (x.n !== i + 1) bad(k + x.n, '題號要從 1 連續'); }));
  const seen = new Map(), dup = (tag, s) => {   // 名字、代名詞換掉以後不能跟別題一樣（換名字的同一套對話）
    const f = s.replace(/\b(amy|ben|tim|kate|mom|dad|grandma|grandpa|teacher)\b/g, 'x').replace(/\b(he|she)\b/g, 'x').replace(/\b(he|she)'s\b/g, "x's");
    if (seen.has(f)) bad(tag, `跟 ${seen.get(f)} 只有名字不同`); else seen.set(f, tag);
  };
  const book = new Set([].concat(unit.qa || [], unit.replies || []).map(x => flat(x.q) + '|' + flat(x.a || x.en)));
  for (const k of ['d', 'i']) b[k].forEach(x => {
    const tag = k + x.n, o = x.o || b.io, said = lines(tag, x.s), v = L.voices(x.s), ppl = [...new Set(x.s.map(l => l[0]))];
    if (o.length !== (k === 'd' ? 3 : 4) || new Set(o).size !== o.length || !o[x.a]) bad(tag, '選項數目、重複或答案不對');
    if (!zh(x.q) && k === 'd') bad(tag, '沒有題目');
    if (ppl.length !== 2 || new Set(v).size !== 2) bad(tag, '要兩個人、一男聲一女聲');
    if (x.s.length < 2 || x.s.length > 4) bad(tag, '對話 2～4 句');
    quoted(tag, x.y, said); dup(tag, said);
    for (let j = 1; j < x.s.length; j++) if (x.s.length === 2 && book.has(flat(x.s[j - 1][1]) + '|' + flat(x.s[j][1]))) bad(tag, '整段照抄課本問答');
    const h = o.map(z => heard(z, said)).filter(z => z !== null);
    if (h.length && h.filter(Boolean).length < 2) bad(tag, '只念到一個選項（聽到一個字就能選）');
    if (k === 'i' && !x.s.map(l => l[1]).join(' ').toLowerCase().replace(/[’‘]/g, "'").includes(o[x.a].toLowerCase())) bad(tag, '答案沒有念到');   // 用原文比：$150、6:30 也查得到
    if (k === 'i' && !x.y.includes(o[x.a])) bad(tag, '解說沒寫到答案');
    if (h.length === 3 && h.some(z => !z)) info.push(tag);
  });
  spread('d', b.d.map(x => x.a), 3); spread('i', b.i.map(x => x.a), (b.io || (b.i[0] || {}).o || []).length);
  let yes = 0;
  b.t.forEach(x => {
    const tag = 't' + x.n, said = lines(tag, x.s.map(l => [x.by, l[0], l[1]])), T = x.k.filter(y => y[2]).length; yes += T; dup(tag, said);
    if (x.s.length < 4 || x.s.length > 7) bad(tag, '短文 4～7 句');
    if (x.k.length !== 3 || T === 0 || T === 3 || new Set(x.k.map(y => flat(y[0]))).size !== 3) bad(tag, '一篇 3 句、有對有錯、句子不重複');
    x.k.forEach((y, j) => { const g = tag + 'abc'[j]; range(g, y[0]); if (!zh(y[1])) bad(g, '敘述缺中文'); quoted(g, y[3], said + ' | ' + flat(y[0])); if (x.s.some(l => flat(l[0]) === flat(y[0]))) bad(g, '敘述跟念稿一字不差'); });
  });
  const tot = b.t.length * 3; if (Math.abs(yes * 2 - tot) > 2) bad('t', `對錯句數不平衡 對 ${yes}／錯 ${tot - yes}`);
  return { err, info: [`${id}：對話 ${b.d.length}、短文 ${b.t.length} 篇（對 ${yes}／錯 ${tot - yes}）、選資料 ${b.i.length}；有一個選項沒念到的對話：${info.join('、') || '無'}`] };
}
module.exports = { load, check };
if (require.main === module) {
  const D = load(process.argv.slice(2).find(a => a[0] !== '-')), R = Object.keys(D.LISTEN_EXAM).map(id => check(id, D.LISTEN_EXAM[id], D));
  R.forEach(r => { r.info.forEach(m => console.log(m)); r.err.forEach(m => console.log('FAIL ' + m)); });
  const n = R.reduce((a, r) => a + r.err.length, 0); console.log(`listen-exam-check: ${R.length} 個單元，${n} 個問題`); process.exit(n ? 1 : 0);
}
