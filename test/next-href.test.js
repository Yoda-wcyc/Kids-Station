// node test/next-href.test.js — 首頁「接著做」：主按鈕連去的頁，做一題（一篇、一組…）那一列就要往前（2026-12-26）
// 真的跑 grades、kids-daily、assistant-core、assistant-ui（只假造 DOM 和登入）；三個主年級 × 清單每一列 × 小助理可能挑的每一種英文、數學任務。
// 起因：五年級數學列 12-08 起只數四則運算，主按鈕卻還換成小助理挑的數學任務（天平解方程式），做了不算。
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };

function site(main) {
  const st = {}, box = { hidden: true, dataset: {}, innerHTML: '', querySelector: () => null };
  const el = () => ({ style: {}, appendChild() { } });
  const sb = { console, URL, setTimeout: () => 0, clearTimeout() { }, addEventListener() { }, dispatchEvent() { }, Event: function () { }, CustomEvent: function () { }, location: { hash: '#home', href: 'http://x/' },
    localStorage: { getItem: k => (k in st ? st[k] : null), setItem: (k, v) => { st[k] = String(v); }, removeItem: k => { delete st[k]; } },
    document: { getElementById: id => (id === 'assist' ? box : id === 'subjects' ? {} : null), createElement: el, head: el(), documentElement: el(), addEventListener() { }, readyState: 'complete', querySelectorAll: () => [], querySelector: () => null } };
  sb.window = sb.globalThis = sb; vm.createContext(sb);
  sb.KidsAuth = { configured: () => true, isLoggedIn: () => true, member: () => ({ tracks: [main], grade: main }) };
  const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sb, { filename: f });
  ['data/textbook.js', 'grades.js', ...fs.readdirSync(path.join(root, 'grades')).filter(f => /^j\d-.*\.js$/.test(f)).map(f => 'grades/' + f), 'syncmerge.js', 'completion.js', 'kids-lock.js', 'kids-daily.js', 'assistant-core.js'].forEach(load);
  let ctx = {}; const data = { textbook: sb.DATA_TEXTBOOK.concat([['g7a', '七上'], ['g8a', '八上']].map(([b, n]) => ({ id: `en-${b}-u1`, book: n, title: n }))) };   // 國中課本的資料檔很大，只要單元名
  sb.KidsDone = { data: () => data, ctx: () => ctx };
  load('assistant-ui.js');
  return { sb, st, box, KD: sb.KidsDaily, KG: sb.KidsGrades, data, setCtx: c => { ctx = c; },
    next() { sb.KidsAssistantUI.renderHome(); const m = /id="td-next" href="([^"]+)"/.exec(box.innerHTML); return m ? m[1].replace(/&amp;/g, '&') : ''; },
    more: () => [...box.innerHTML.slice(box.innerHTML.indexOf('id="td-more"')).matchAll(/kas-go" href="([^"]+)"/g)].map(m => m[1]) };
}

// 在這一頁做一題／一篇／一組，各頁記的東西（同各頁呼叫 KidsDaily.rec／finish 的方式；入口有沒有接在 daily-stats.test.js 查）
let seq = 0;
function doOne(S, href, main) {
  const { KD, KG, st } = S, h = href.replace(/^index\.html/, ''), J = (k, f) => { const v = JSON.parse(st[k] || '{}'); f(v); st[k] = JSON.stringify(v); }; let m;
  const tk = t => (t && t !== 'G5' ? t : undefined);
  if (h === '#s/math/ops-daily') return KD.rec('math', true, 'ops', 0);
  if (h === '#s/math' || h === '#s/math/mistakes') return KD.rec('math', true, null, 0, tk(main));   // 錯題本只列主年級這座島的
  if ((m = /^#s\/math\/([\w-]+)$/.exec(h))) return KD.rec('math', true, null, 0, tk(KG.trackOf('math', 'mg:' + m[1])));
  if (h === '#en') return KD.rec('english', true, null, 0, tk(main));
  if (h === '#mistakes') return KD.rec('english', true, null, 0);   // 最少的情況：共用單字（不分年級）
  if ((m = /^#tb\/([^/]+)\/learn$/.exec(h))) return KD.rec('english', true, null, 0, tk(KG.trackOf('english', 'tb:' + m[1])));
  if ((m = /^#learn\/(words|patterns|phrases)\/go$/.exec(h))) return KD.rec('english', true, { words: 'word', patterns: 'sentence', phrases: 'phrase' }[m[1]], 0);
  if (h === '#listen') { const L = JSON.parse(st.ke_log || '[]'); L.push({ id: 'w:x' + ++seq + ':hear', m: 'words', y: 'hear', ok: 1, t: Date.now() }); st.ke_log = JSON.stringify(L); return KD.rec('english', true, 'word', 0, tk(main)); }   // 聽力題照舊也記英文，清單再扣掉
  if (h === '#s/chinese/reading') return J('kids_done', v => { v.zh = Object.assign({}, v.zh, { ['zh1-' + String(++seq).padStart(2, '0')]: Date.now() }); });
  if (/^comics\/v\d+e\d+\.html$/.test(h)) return KD.finish('comic', true);
  if (/^geo\/unit\.html\?u=\w+&tab=\w+&set=\w+$/.test(h)) return KD.finish('geo', true);
  if (h === 'english-reading/index.html?daily=1') return KD.finish('er', true);
  if ((m = /^finance\/unit\.html\?u=(\w+)$/.exec(h))) return KD.finUnit(m[1]);
  throw new Error('主按鈕連去沒看過的頁：' + href);
}

const wrong = new Set();
for (const main of ['G5', 'J1', 'J2']) {
  const S = site(main), KA = S.sb.KidsAssistant, real = KA.analyze;
  // 小助理可能挑的每一種：每個年級挑一個單元、數學沒分年級的舊頁（天平）、只練錯題
  const U = S.sb.KidsCompletion.build(S.data, {}).subjects, T = [];
  ['math', 'english'].forEach(k => {
    const kind = u => S.KG.trackOf(k, u.key) + u.key.split(':')[0];
    (U.find(s => s.k === k) || { units: [] }).units.filter((u, i, a) => a.findIndex(x => kind(x) === kind(u)) === i).forEach(u => T.push({ k, kind: 'finish', key: u.key, href: u.href }));
    T.push({ k, kind: 'mistakes', href: k === 'math' ? 'index.html#s/math/mistakes' : 'index.html#mistakes' });
  });
  const tr = k => new Set(T.filter(t => t.k === k && t.key).map(t => S.KG.trackOf(k, t.key)));
  ok(tr('math').size >= 3 && tr('english').size >= 3, main + '：小助理的任務涵蓋三個年級 ' + [...tr('math')] + ' / ' + [...tr('english')]);
  const seen = []; let used = 0, guard = 0;
  for (let L = S.KD.today(); L.next; L = S.KD.today()) {
    if (++guard > 300) { ok(false, main + '：照清單的入口做不完'); break; }
    const key = L.next.key, amt = () => { const r = S.KD.today().rows.find(x => x.key === key); return r.n + (r.subs || []).reduce((n, s) => n + s.n, 0) + (r.done ? 1e3 : 0); }, was = amt();
    const sub = (L.next.subs || []).find(s => !s.done), tag = key + (sub ? ':' + sub.key : '');
    if (seen[seen.length - 1] !== tag) {
      seen.push(tag);
      for (const t of T) {
        KA.analyze = s => Object.assign(real(s), { tasks: [Object.assign({ icon: '', title: '', why: '', min: 1 }, t)] });
        const href = S.next(), more = S.more(), bak = Object.assign({}, S.st);
        doOne(S, href, main); const good = amt() > was; Object.keys(S.st).forEach(k => delete S.st[k]); Object.assign(S.st, bak);
        if (!good) wrong.add(`${main} ${L.next.name}：小助理挑 ${t.href} 時，主按鈕連到 ${href}，做了不算`);
        else pass++;
        const big = /id="td-next"[^>]*>[^<]*還差 (\d+)/.exec(S.box.innerHTML), note = /td-note">還差 (\d+)/.exec(S.box.innerHTML);
        ok(big && (!note || note[1] === big[1]) && !!note === !sub, `${main} ${L.next.name}：大按鈕和那一列的「還差」不能是兩個數字 ${big && big[0].slice(-20)} | ${note && note[0]}`);
        const took = href === t.href.replace('index.html', ''); if (took) used++;
        ok(took ? !more.length : more.length === 1, `${main} ${L.next.name}：小助理那一項沒被主按鈕用掉就要在「其他任務」 ${href} ${more}`);
      }
      KA.analyze = real;
    }
    // 清單那一列自己的入口：做一次一定往前
    doOne(S, sub ? sub.href : L.next.href, main);
    ok(amt() > was, `${main} ${L.next.name}：清單的入口 ${sub ? sub.href : L.next.href} 做了要往前`);
    if (!(amt() > was)) break;
  }
  ok(S.KD.today().allDone, main + '：照主按鈕一路做，清單會全部完成');
  ok(seen.join() === { G5: 'e:word,e:sentence,e:phrase,m,r,h,g,L,b,k', J1: 'e,m,L,b', J2: 'e,m,L,b' }[main], main + ' 清單每一列都走過：' + seen);
  if (main !== 'G5') ok(used > 0, main + '：一般英文、數學列照舊先做小助理挑的（用了 ' + used + ' 次）');
}
wrong.forEach(w => ok(false, w));

// 五年級真的跑小助理：天平做到一半 → 主按鈕是每日四則運算，天平那一項在「其他任務」
{
  const S = site('G5'), now = Date.now();
  [['word', 20], ['sentence', 5], ['phrase', 5]].forEach(([k, n]) => { for (let i = 0; i < n; i++) S.KD.rec('english', true, k, 0); });
  S.setCtx({ done: { bal: { b1: now - 864e5, b2: now - 864e5 } } });
  ok(S.next() === '#s/math/ops-daily' && S.more().includes('#s/math/balance'), '五年級：主按鈕＝每日四則運算、天平在其他任務：' + S.next() + ' | ' + S.more());
}
// 國一：數學錯題夠多 → 照舊先練錯題（行為不變）；五年級換主年級過來、只有五上課本做到一半也照舊
{
  const S = site('J1'), now = Date.now(), b = {};
  for (let i = 1; i <= 6; i++) b['mg:g7a1-00' + i] = { c: 0, w: 1, t: now - 864e5, u: now - 864e5, p: { type: 'mg' } };
  S.st.kids_mistakes = JSON.stringify({ math: b }); for (let i = 0; i < 20; i++) S.KD.rec('english', true, null, 0, 'J1');
  ok(S.next() === '#s/math/mistakes', '國一數學列：照舊先練數學錯題 ' + S.next());
}

fails.slice(0, 40).forEach(m => console.error('FAIL next-href:', m));
console.log('next-href: ' + pass + ' passed, ' + fails.length + ' failed');
process.exit(fails.length ? 1 : 0);
