// test/jh-sync.test.js — 國中國文頁的進度接國中分區 jzh（JH_CHINESE_SPEC §4-2、§4-5、§4-6、§3-5、§6；JC-W 第一段）
// 用法：node test/jh-sync.test.js
// - 實際跑 chinese/jh/jh.js 的「進度＋全站機制」那段（loadZh／JH／saveZh／coinRound／record）：
//   有 KidsJH → 進度走 KidsJH.put('zh', 'u'|'m', id, 那一筆)、頁面自己不寫 kids_jh_zh；iframe 裡用 top 的 KidsJH
//   沒有 KidsJH／put 回 false／put 丟錯 → 只存本機 kids_jh_zh、不報錯
// - 家長貼上的課文（哨兵亂數文字）：KidsJH.put 收到的東西、錯題、jzh 分區文件都找不到任何 8 字片段，也沒有那個 key
// - 學習幣事件名＝規格 §6（chinese:jc／chinese:jc-test／chinese:mistakes），前端白名單、GAS COIN_PRACTICE_RE 都收
// - 大小：catalog 全部單元塞滿的 kids_jh_zh 用正式國文 codec（SM.JH_PARTS.jzh.codec）壓成 d ＋ 最長的 60 筆錯題＋150 墓碑（SM.normPart 'jzh'）≤ 38,000 B
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const JC = require(path.join(root, 'chinese', 'jh', 'jh-core.js')), CK = require(path.join(root, 'chinese', 'jh', 'check.js'));
const CAT = require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js')), PT = require(path.join(root, 'chinese', 'jh', 'paste.js'));
const SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL jh-sync:', m); } };
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const JS = read('chinese/jh/jh.js');
const SRC = (/  \/\/ ---------- 進度[\s\S]*?(?=  \/\/ ---------- 載資料)/.exec(JS) || [''])[0];
ok(SRC.length > 0 && /function saveZh\(s, sec, id\)/.test(SRC) && /function record\(it, ok\)/.test(SRC), '找到 jh.js 的進度＋全站機制那段');
ok(/\bK = 'kids_jh_zh'/.test(JS), 'jh.js 本機 key＝kids_jh_zh');
ok(!/kids_jh_zh_text/.test(JS), 'jh.js 沒有出現 kids_jh_zh_text（只准 paste.js 讀寫）');
{ const calls = JS.match(/saveZh\(JC\.[^;]*/g) || [], good = calls.filter(c => /\), '(u', (it\.u\.id|U\.id)|m', MID)\)$/.test(c));
  ok(calls.length === 4 && good.length === 4, '每個 saveZh 呼叫都帶 sec（u／m）與 id：' + calls.length + '／' + good.length); }

function store(onSet) {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { if (onSet) onSet(k); m[k] = String(v); }, removeItem: k => { delete m[k]; }, key: i => Object.keys(m)[i], get length() { return Object.keys(m).length; }, _m: m };
}
// 開一個假頁面：跑 jh.js 那段，回傳 { record, saveZh, loadZh, coinRound }
function boot(st, opt) {
  opt = opt || {};
  const W = { localStorage: st, console, JSON, Date, Math, JC, coins: [] };
  W.window = W; W.top = opt.top || W; W.window.top = W.top;
  W.KidsCoins = { answer() { }, report(e) { W.coins.push(e.item); } };
  if (opt.JH) W.KidsJH = opt.JH;
  vm.createContext(W);
  vm.runInContext(read('kids-mistakes.js'), W);
  vm.runInContext("var K = 'kids_jh_zh';\n" + SRC + '\nthis.api = { record, saveZh, loadZh, coinRound, JH };', W);
  return Object.assign(W.api, { W });
}
// 假 KidsJH：照「之後 sync.js 開 jzh」的樣子——收 'zh' 的 u／m，寫進 kids_jh_zh（記下自己寫的次數，證明頁面沒有另外直接寫）
function fakeJH(st, mode) {
  const J = { puts: [], inside: false, put(sub, sec, id, val) {
    if (mode === 'throw') throw new Error('boom');
    if (mode === 'reject' || sub !== 'zh' || !/^[um]$/.test(sec)) return false;
    J.puts.push([sub, sec, id, JSON.parse(JSON.stringify(val))]);
    const s = JC.norm(JSON.parse(st.getItem('kids_jh_zh') || 'null')); s[sec][id] = val;
    J.inside = true; st.setItem('kids_jh_zh', JSON.stringify(s)); J.inside = false; return true;
  } };
  return J;
}
const U = JC.unit(CAT, 'hl-g7a-u4'), T7 = CK.loadText('lunyu7'), bank7 = JC.bank(T7);
const itOf = (u, t, q) => ({ u, t, q, id: JC.qid(u.id, q.id) });
function play(A) {   // 3 題答對、1 題答錯；練習一輪 90%、測驗 85、段考模擬 70
  bank7.slice(0, 3).forEach(q => A.record(itOf(U, T7, q), true));
  A.record(itOf(U, T7, bank7[3]), false);
  A.saveZh(JC.roundDone(A.loadZh(), U.id, 90, 1000), 'u', U.id);
  A.saveZh(JC.testDone(A.loadZh(), U.id, 85, 2000), 'u', U.id);
  A.saveZh(JC.mockDone(A.loadZh(), 'hl-g7a-m1', 70), 'm', 'hl-g7a-m1');
}
const expectZh = s => { const r = s.u[U.id]; return r && r.best === 90 && r.test === 85 && r.n === 1 && r.at === 2000 && Object.keys(r.ok).length === 3 && s.m['hl-g7a-m1'] === 70; };

// ---------- 1. 有 KidsJH：寫入走 put('zh', …)，頁面自己不碰 kids_jh_zh ----------
{
  let direct = 0; const J = { }; const st = store(k => { if (k === 'kids_jh_zh' && !J.ref.inside) direct++; });
  J.ref = fakeJH(st); const A = boot(st, { JH: J.ref });
  play(A);
  const P = J.ref.puts;
  ok(P.length === 6 && P.every(p => p[0] === 'zh'), 'KidsJH.put 收到 6 次、科碼一律 zh：' + P.length);
  ok(P.filter(p => p[1] === 'u').every(p => p[2] === U.id) && P.filter(p => p[1] === 'm').map(p => p[2]).join() === 'hl-g7a-m1', 'sec u 帶單元 id、sec m 帶段考模擬 id');
  ok(P[5][3] === 70 && P[4][3].test === 85 && P[3][3].best === 90, 'put 的值＝那一筆（單元紀錄物件／段考分數）');
  ok(direct === 0, '有 KidsJH 時頁面沒有自己寫 kids_jh_zh（全部由 KidsJH 寫）');
  ok(expectZh(A.loadZh()), 'loadZh 讀回來的進度正確（答對次數、best、test、n、at、段考模擬）');
  ok(!/[㐀-鿿]/.test(JSON.stringify(P)), 'put 只交 id 與數字（沒有任何中文字）');
}
// iframe：自己沒有 KidsJH → 用 top 的
{
  const st = store(), J = fakeJH(st), A = boot(st, { top: { KidsJH: J } });
  play(A);
  ok(J.puts.length === 6 && expectZh(A.loadZh()), 'iframe 裡用 window.top.KidsJH');
}

// ---------- 2. 降級：沒有 KidsJH／put 回 false（這版 sync.js 還沒開 jzh）／put 丟錯 → 只存本機，不報錯 ----------
[['沒有 KidsJH', null], ['KidsJH.put 回 false', 'reject'], ['KidsJH.put 丟錯', 'throw']].forEach(([name, mode]) => {
  const st = store(); let A, err = null;
  try { A = boot(st, mode ? { JH: fakeJH(st, mode) } : {}); play(A); } catch (e) { err = e; }
  ok(!err, name + '：不報錯' + (err ? '：' + err.message : ''));
  ok(A && expectZh(JC.norm(JSON.parse(st.getItem('kids_jh_zh')))), name + '：進度只存本機 kids_jh_zh、內容正確');
});
// iframe 跨網域（讀 top 會丟錯）→ 當沒有
{
  const st = store(), top = {}; Object.defineProperty(top, 'KidsJH', { get() { throw new Error('cross-origin'); } });
  let err = null; try { play(boot(st, { top })); } catch (e) { err = e; }
  ok(!err && expectZh(JC.norm(JSON.parse(st.getItem('kids_jh_zh')))), 'top 讀不到（跨網域）→ 只存本機、不報錯');
}
// sync.js 的 KidsJH 收 put('zh', 'u'|'m', …)：jzh 開著、key＝kids_jh_zh、有國文 codec（真的 KidsJH 怎麼寫、怎麼同步在 test/sync-jh.test.js）
const ZC = SM.JH_PARTS.jzh.codec;
ok(SM.JH_PARTS.jzh.on && SM.jhOn().indexOf('jzh') >= 0 && SM.JH_PARTS.jzh.key === 'kids_jh_zh' && ZC && ['pack', 'unpack', 'merge', 'worst'].every(f => typeof ZC[f] === 'function'), 'syncmerge JH_PARTS.jzh：on、key＝kids_jh_zh、有 codec（pack／unpack／merge／worst）→ KidsJH.put(zh, …) 收');

// ---------- 3. 家長貼上的課文絕不上傳：KidsJH.put、錯題、jzh 分區文件都找不到 ----------
const rnd = (n, seed) => { const r = JC.rng(seed); let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(0x4e00 + Math.floor(r() * 0x5000)); return s; };
const VOC = [{ w: '甲乙', d: '一', bad: '丙' }, { w: '丁戊', d: '二', bad: '己', badAt: 2 }, { w: '庚辛', d: '三' }, { w: '壬癸', d: '四', bad: '子' }, { w: '丑寅', d: '五' }];
{
  const seed = 'jh-sync-' + Date.now(), S = [0, 1, 2, 3, 4, 5].map(i => rnd(12, seed + i) + (i < 4 ? VOC[i].w : '') + rnd(20, seed + 'b' + i) + '。').join('\n');
  const st = store(), J = fakeJH(st), A = boot(st, { JH: J });
  ok(PT.save('wuxin', S, st).ok, '哨兵文字（亂數 200 多字）存進家長貼上的 key');
  const u = JC.unit(CAT, 'hl-g7a-u2'), t = { id: 'wuxin', title: '無心的錯誤', vocab: VOC }, qs = JC.genPaste(PT.get('wuxin', st).s, t.vocab);
  ok(qs.length >= 6, '產生了對照課文題：' + qs.length);
  qs.forEach(q => A.record(itOf(u, t, q), false));   // 全部答錯一次（進錯題）
  qs.forEach(q => A.record(itOf(u, t, q), true));    // 全部答對（進度）
  A.saveZh(JC.roundDone(A.loadZh(), u.id, 100, 5000), 'u', u.id);
  const sent = JSON.stringify(J.puts), mk = st.getItem('kids_mistakes') || '';
  const doc = { mk: JSON.parse(mk || '{}'), d: ZC.pack(JSON.parse(st.getItem('kids_jh_zh'))) }, part = SM.normPart(doc, 'jzh'), partS = JSON.stringify(part);   // 跟 sync.js readJH 一樣：錯題＋kids_jh_zh 經 codec
  const frag = blob => { const c = S.replace(/\n/g, ''), o = []; for (let i = 0; i + 8 <= c.length; i++) if (blob.indexOf(c.substr(i, 8)) >= 0) o.push(c.substr(i, 8)); return o; };
  ok(J.puts.length === qs.length + 1, 'KidsJH.put 有收到這些作答（' + J.puts.length + ' 次）');
  ok(!frag(sent).length && sent.indexOf(PT.KEY) < 0, 'KidsJH.put 收到的東西：找不到哨兵任何 8 字片段、沒有那個 key');
  ok(!frag(mk).length && !frag(partS).length && partS.indexOf(PT.KEY) < 0, '錯題 kids_mistakes、jzh 分區文件：找不到哨兵任何 8 字片段');
  ok(part.d && part.d.hl7a && part.mk && Object.keys(part.mk.chinese).length === qs.length && Object.values(part.mk.chinese).every(e => /^〈無心的錯誤〉對照課文第 \d+ 題$/.test(e.p.s) && !('ans' in e.p)), 'jzh 分區帶到國文進度 d 與國文錯題，對照課文題的 p 只有固定字樣');
  ok(PT.get('wuxin', st) && PT.get('wuxin', st).s === S, '貼上的課文還在本機（只是不上傳）');
}

// ---------- 4. 學習幣事件名＝規格 §6 ----------
{
  const items = [...new Set((JS.match(/coinRound\('([^']+)'/g) || []).map(s => s.slice(11, -1)))].sort();
  ok(items.join() === 'chinese:jc,chinese:jc-test,chinese:mistakes', 'jh.js 送的學習幣事件只有 chinese:jc／chinese:jc-test／chinese:mistakes：' + items);
  ok(/R\.mode === 'prac'\) \{[^}]*coinRound\('chinese:jc'/.test(JS) && /R\.mode === 'test'\) \{[^}]*coinRound\('chinese:jc-test'/.test(JS) && /R\.mode === 'mock'\) \{[^}]*coinRound\('chinese:jc-test'/.test(JS), '練習一輪 chinese:jc；單元測驗、段考模擬 chinese:jc-test（§6）');
  const KC = require(path.join(root, 'kids-coins.js'))._core;
  ok(items.every(it => KC.validEvent({ event_id: 'e-1', type: 'practice_round', item: it, correct: 4, total: 5 })), '前端 kids-coins 白名單都收');
  const gas = path.join(root, '..', '_deploy', 'kids-member', 'gas', 'Code.gs');
  if (fs.existsSync(gas)) {
    const m = /var COIN_PRACTICE_RE = (\/.*?\/);/.exec(fs.readFileSync(gas, 'utf8')), re = m && vm.runInNewContext(m[1]);
    ok(re && items.every(it => re.test(it)) && !re.test('chinese:jcx'), 'GAS COIN_PRACTICE_RE 都收（' + gas + '）');
  } else console.log('提醒 jh-sync: 找不到 GAS Code.gs，跳過後端白名單比對');
  const st = store(), A = boot(st); A.coinRound('chinese:jc', 4, 5); A.coinRound('chinese:jc', 0, 0);
  ok(A.W.coins.join() === 'chinese:jc', 'coinRound：有題才送 practice_round');
}

// ---------- 5. 大小：jzh 最壞 ≤ 38,000 B（§4-6 估 26,910 B） ----------
// 用正式的國文 codec（syncmerge.js JH_PARTS.jzh.codec，JH_CHINESE_SPEC §4-5）量
const DAY0 = ZC.DAY0;   // 台北 2026-01-01 00:00
{
  const US = JC.units(CAT), texts = {};
  US.forEach(u => { if (!(u.tid in texts)) texts[u.tid] = CK.loadText(u.tid) || null; });
  // 最壞的 kids_jh_zh：每單元每格答對 2 次（題庫的題＋有版權的課另有對照課文 p1～p10／t1～t6／o1～o2）、best／test 100、n 99、day 3 位
  const s = JC.norm(null), at = DAY0 + 2000 * 864e5, live = [];
  US.forEach(u => {
    const t = texts[u.tid], codes = JC.bank(t).map(q => q.id);
    if (u.kind !== 'y' && u.cfg !== 'S' && !(t && t.pd === true)) for (let i = 1; i <= 10; i++) codes.push('p' + i), i <= 6 && codes.push('t' + i), i <= 2 && codes.push('o' + i);
    s.u[u.id] = { ok: Object.fromEntries(codes.map(c => [c, 2])), best: 100, test: 100, n: 99, at };
    JC.bank(t).forEach(q => live.push([JC.qid(u.id, q.id), JC.mkP(u, t, q)]));
  });
  CAT.books.forEach(b => b.mocks.forEach(m => { s.m[m[0]] = 100; }));
  ok(!/[㐀-鿿]/.test(JSON.stringify(s)), '最壞的 kids_jh_zh 也只有 id 與數字');
  const d = ZC.pack(s), dB = Buffer.byteLength(JSON.stringify(d)), wB = Buffer.byteLength(JSON.stringify(ZC.worst(CAT)));
  ok(Object.keys(d).join() === 'hl7a,hl7b,kh8a,kh8b' && Object.values(d).every(v => v.split('|').length === 16), 'd：一冊一個 key、16 欄');
  ok(dB <= wB && SM.canon(ZC.pack(ZC.unpack(d))) === SM.canon(d), 'd（真題庫塞滿）' + dB + ' B ≤ codec.worst(catalog) ' + wB + ' B；unpack 再 pack 一樣');
  // 錯題：題幹最長的 60 筆未畢業＋150 筆墓碑（id 最長的），交給 SM.normPart 照 JH_PARTS.jzh 的 mkLive／mkDel 切
  const ts = 1796000000000, ent = ([id, p]) => Buffer.byteLength(JSON.stringify({ [id]: { c: 2, w: 9, t: ts, u: ts, p } }));
  live.sort((a, b) => ent(b) - ent(a));
  const chinese = {};
  live.slice(0, 80).forEach(([id, p], i) => { chinese[id] = { c: 2, w: 9, t: ts + i, u: ts + i, p }; });   // 80 筆 → 文件只帶最新 60
  live.slice(80).sort((a, b) => b[0].length - a[0].length).slice(0, 200).forEach(([id], i) => { chinese[id] = { d: 1, w: 9, t: ts + i, u: ts + i }; });   // 200 筆 → 只帶 150
  const part = SM.normPart({ mk: { chinese } }, 'jzh'), mkN = Object.values(part.mk.chinese);
  ok(mkN.filter(e => !e.d).length === 60 && mkN.filter(e => e.d).length === 150, 'jzh 分區只帶最新 60 筆未畢業＋150 筆墓碑（JH_PARTS.jzh mkLive／mkDel）');
  const doc = Object.assign({ v: part.v, part: part.part, d }, { mk: part.mk }), all = Buffer.byteLength(JSON.stringify(doc)), mkB = Buffer.byteLength(JSON.stringify(part.mk));
  console.log('jh-sync 大小（正式 codec）：d ' + dB + ' B（worst ' + wB + ' B；規格估 2,300）、mk ' + mkB + ' B（估 24,310）、整份 ' + all + ' B（估 26,910；上限 38,000／' + SM.JH_PART_MAX + '）');
  ok(dB <= 2600, 'd 最壞 ' + dB + ' B，跟規格估的 2,300 B 同一級（≤ 2,600）');
  ok(all <= 38000 && all <= SM.JH_PART_MAX, 'jzh 整份最壞 ' + all + ' B ≤ 38,000 B 且 ≤ JH_PART_MAX');
}

console.log(`jh-sync: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
