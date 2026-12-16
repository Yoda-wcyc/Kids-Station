// migrate.test.js — 網站搬家（GitHub Pages → kids.yodaresearch.com）：migrate/migrate.js（收集、壓縮、分段、解包、合併）＋migrate/api.js 模擬後端＋migrate/redirect-shell.html 的 mapUrl。
//   測：KEYS.md 四張清單＝程式裡的 B／AB／C／A、全站 localStorage 字面 key 都有分類、collect、pack／unpack、分段與大小上限、最壞情況（印數字）、
//       merge（WHOLE、補缺、依 id 聯集、pg 取大、冪等、C 不寫）、模擬後端完整流程、轉址殼 mapUrl。
// 用法：node test/migrate.test.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const KM = require(path.join(root, 'migrate', 'migrate.js')), API = require(path.join(root, 'migrate', 'api.js')), SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL migrate:', m); } };
const J = x => JSON.stringify(x), eqArr = (a, b) => J(a) === J(b);
const anyOf = k => ['A', 'AB', 'B', 'C'].filter(n => KM.has(KM[n], k));

(async () => {
// ---------- 1. 清單一致（KEYS.md ↔ migrate.js） ----------
{
  const md = readN(path.join(root, 'migrate', 'KEYS.md'));
  const blocks = [...md.matchAll(/```json\s*\n([\s\S]*?)\n```/g)].map(m => JSON.parse(m[1]));
  ok(blocks.length === 4, 'KEYS.md 有四段 json 陣列: ' + blocks.length);
  const [mB, mAB, mC, mA] = blocks;
  ok(eqArr(mB, KM.B), 'KEYS.md B 白名單 ＝ migrate.js B');
  ok(eqArr(mAB, KM.AB), 'KEYS.md A＋B ＝ migrate.js AB');
  ok(eqArr(mC, KM.C), 'KEYS.md C 黑名單 ＝ migrate.js C');
  ok(eqArr(mA, KM.A), 'KEYS.md A ＝ migrate.js A');
  const all = [].concat(KM.B, KM.AB, KM.C, KM.A), dup = all.filter((k, i) => all.indexOf(k) !== i);
  ok(!dup.length, '四組互斥（沒有重複的項目）: ' + dup);
  // 每個精確 key 只落在一組（前綴也算）
  const multi = all.filter(k => !k.endsWith('*') && anyOf(k).length !== 1);
  ok(!multi.length, '每個精確 key 只屬於一組: ' + multi.map(k => k + '→' + anyOf(k)).join(', '));
  const eaten = [];
  KM.B.concat(KM.AB).filter(p => p.endsWith('*')).forEach(p => KM.A.concat(KM.C).forEach(k => { if (k.startsWith(p.slice(0, -1))) eaten.push(p + '⊃' + k); }));
  ok(!eaten.length, 'B／AB 的前綴不會吃到 A、C: ' + eaten);
  ok(!KM.A.concat(KM.C).some(k => k.endsWith('*')), 'A、C 全是精確 key');
}

// ---------- 2. 全站 localStorage 字面 key 都有分類 ----------
{
  const SKIP_DIR = /^(\.git|vendor|test|考卷|scratchpad|node_modules|_build|migrate)$/, SKIP_REL = ['game/hero-world/src/tools', 'mindmap/_demo'];
  const files = [], walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name), rel = path.relative(root, f).split(path.sep).join('/');
    if (e.isDirectory()) { if (!SKIP_DIR.test(e.name) && !SKIP_REL.includes(rel)) walk(f); }
    else if (/\.(js|mjs|html)$/i.test(e.name)) files.push(f);
  });
  walk(root);
  const found = {};   // key → 第一個出現的檔
  const re = /localStorage\.(?:getItem|setItem)\(\s*(['"`])([^'"`\\$]+)\1\s*[,)]/g;
  files.forEach(f => { const s = readN(f); for (const m of s.matchAll(re)) if (!found[m[2]]) found[m[2]] = path.relative(root, f); });
  const keys = Object.keys(found).sort(), miss = keys.filter(k => !anyOf(k).length);
  ok(keys.length >= 15,'有抓到字面 key（' + keys.length + ' 個，' + files.length + ' 檔）');
  if (miss.length) console.log('KEYS.md 沒列的 key：\n' + miss.map(k => '  ' + k + '  ← ' + found[k]).join('\n'));
  ok(!miss.length, '全站字面 key 都在 A／AB／B／C: ' + miss.join(', '));
}

// ---------- 3. collect ----------
{
  const ls = {
    ke_settings: '{"rate":1}', kids_writing: '{"t":{}}', hi_save: '{"lv":3}', hw_dim: 'over',
    kids_jwt: 'x.y.z', ks_parent_pin: 'salt:hash', hw_mode: 'creative', kids_member: '{}', kids_coin_queue: '[]',
    ke_log: '[]', kids_done: '{}', ke_sync: '{}',
    'fin_boss_v1:P123': '{"d":1}', 'fin_boss_v1:kid@example.com': '{"d":2}', 'fin_boss_v1:OTHER': '{"d":3}', 'fin_boss_v1:': '{"d":4}',
    random_key: 'x', kids_lab_ws: 42, kids_bot_lib: null
  };
  const c = KM.collect(ls, ['P123', 'kid@example.com']);
  ok(eqArr(Object.keys(c).sort(), ['fin_boss_v1:P123', 'fin_boss_v1:kid@example.com', 'hi_save', 'hw_dim', 'ke_settings', 'kids_writing']), 'collect 只收 B＋AB、自己的小小老闆: ' + Object.keys(c));
  ok(['kids_jwt', 'ks_parent_pin', 'hw_mode', 'kids_member', 'kids_coin_queue', 'ke_log', 'kids_done', 'ke_sync'].every(k => !(k in c)), 'collect 不收 C、A');
  ok(!('fin_boss_v1:OTHER' in c) && !('fin_boss_v1:' in c), 'collect 不收別人的 fin_boss_v1');
  ok(!('kids_lab_ws' in c) && !('kids_bot_lib' in c), 'collect 不收非字串值');
  ok(!('fin_boss_v1:P123' in KM.collect(ls, [])) && !('fin_boss_v1:' in KM.collect(ls, ['', null])), '沒給 owners → 小小老闆一筆都不收（空 owner 不算）');
  ok(c.ke_settings === ls.ke_settings && c.hi_save === ls.hi_save, 'collect 值原樣');
}

// ---------- 4. 打包／解包 ----------
const longZh = '今天我和媽媽去公園，看到好多花🌸。'.repeat(5000);
const sample = { ke_settings: '{"rate":0.8,"acc":"us"}', kids_writing: J({ t: { t01: { ideas: ['小狗', '公園🐶'], main: ['我最喜歡的動物'] } } }), hi_save: '"emoji 👩‍👩‍👧 \\ " \' \n tab\t"', kids_zh_reading: J({ 'zh1-01': { open: { q1: longZh } } }), kids_bot_lang: 'zh', kids_lab_speed: '' };
{
  const p = await KM.pack(sample, { mid: 'P1' });
  ok(p.parts.length >= 1 && p.skipped.length === 0 && p.packed.length === Object.keys(sample).length, 'pack 全部放得下: ' + J(p.skipped));
  const u = await KM.unpack(p.parts);
  ok(Object.keys(sample).every(k => u.items[k] === sample[k]) && Object.keys(u.items).length === Object.keys(sample).length && !u.bad.length, 'pack → unpack 每個值逐字相同（中文、emoji、長字串、空字串）');
  ok(u.v === KM.V && u.mid === 'P1' && typeof u.at === 'number', 'unpack 帶回 v／at／meta');
  const big = '重複的內容一直重複。'.repeat(20000), z = await KM.gz(big);
  ok(z.startsWith('g:') && z.length < big.length / 20, 'gzip 有真的壓（' + big.length + ' 字 → ' + z.length + ' 字）');
  ok(await KM.ungz(z) === big, 'ungz 還原');
  // 沒有 CompressionStream → 'b:' 不壓縮
  const CS = globalThis.CompressionStream; globalThis.CompressionStream = undefined;
  let pr; try { pr = await KM.pack(sample); } finally { globalThis.CompressionStream = CS; }
  const dr = JSON.parse(pr.parts.join(''));
  ok(Object.values(dr.items).every(v => v.startsWith('b:') && /^[ -~]*$/.test(v)), '沒有 CompressionStream 時走 b: 不壓縮');
  const ur = await KM.unpack(pr.parts);
  ok(Object.keys(sample).every(k => ur.items[k] === sample[k]), 'b: 不壓縮也能解');
  // 解包擋 C、A、不認得的 key、壞掉的值
  const evil = [J({ v: 1, at: 1, items: { kids_jwt: 'r:x.y.z', ke_log: 'r:[]', ks_parent_pin: 'r:1', hw_mode: 'r:creative', nope: 'r:1', ke_settings: 'b:' + Buffer.from('{"a":1}').toString('base64'), kids_mx_ui: 'g:@@@', kids_bot_lang: 7 } })];
  const ue = await KM.unpack(evil);
  ok(eqArr(Object.keys(ue.items), ['ke_settings']) && ue.items.ke_settings === '{"a":1}', 'unpack 只留 movable 的: ' + Object.keys(ue.items));
  ok(['kids_jwt', 'ke_log', 'ks_parent_pin', 'hw_mode', 'nope', 'kids_mx_ui', 'kids_bot_lang'].every(k => ue.bad.includes(k)), 'unpack 擋下的列在 bad: ' + ue.bad);
  const badB = async parts => { try { await KM.unpack(parts); return false; } catch (e) { return e.message === 'bad_bundle'; } };
  ok(await badB(['{not json']), '壞 JSON → bad_bundle');
  ok(await badB([J({ v: 2, items: {} })]), 'v 不對 → bad_bundle');
  ok(await badB([J({ v: 1 })]) && await badB([J({ v: 1, items: [] })]) && await badB([J([1])]), '沒有 items／items 不是物件 → bad_bundle');
  ok(await badB('x') && await badB([1]), 'parts 不是字串陣列 → bad_bundle');
}

// ---------- 5. 分段與大小上限 ----------
{
  // 亂數字串（壓不下來）做出大小不同的 key
  const rnd = prng(7);
  const noise = n => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(0x4e00 + Math.floor(rnd() * 20902)); return s; };
  const items = { kids_bot_lib: noise(60000), kids_lab_ws: noise(40000), kids_mm_ia: noise(20000), ke_settings: '{"rate":1}', kids_bot_lang: 'zh', kids_gept_ui: 'e' };
  const p = await KM.pack(items);
  ok(p.parts.every(s => s.length <= KM.PART_MAX) && p.parts.length === Math.ceil(p.size / KM.PART_MAX), '每段 ≤ PART_MAX、段數＝ceil(size/PART_MAX): ' + p.parts.map(s => s.length));
  ok(p.parts.join('').length === p.size && (await KM.unpack(p.parts)).items.kids_bot_lib === items.kids_bot_lib, 'join 後可還原');
  const s1 = KM.split('ab😀cd', 3);
  ok(s1.join('') === 'ab😀cd' && eqArr(KM.split('', 5), ['']), 'split：join 回原字串（含 emoji 被切在中間）、空字串＝[""]');
  // total 小 → 小孩寫的字（kids_bot_lib＝程式庫，雖然最大）最後才丟；其他從最大的開始丟
  const z = {}; for (const k of Object.keys(items)) z[k] = await KM.gz(items[k]);
  ok(z.kids_bot_lib.length > z.kids_lab_ws.length && z.kids_lab_ws.length > z.kids_mm_ia.length, '前提：程式庫壓縮後最大');
  const lim = 1000 + z.kids_bot_lib.length + z.kids_mm_ia.length;   // 放得下 bot_lib＋mm_ia，放不下 lab_ws
  const q = await KM.pack(items, { mid: 'P1' }, { total: lim, part: 5000 });
  ok(eqArr(q.skipped.map(x => x.key), ['kids_lab_ws']), '放不下 → 程式庫（小孩寫的）留著、丟最大的非小孩寫的: ' + J(q.skipped.map(x => x.key)));
  ok(q.skipped[0].size === z.kids_lab_ws.length, 'skipped 帶壓縮後大小');
  ok(['ke_settings', 'kids_bot_lang', 'kids_gept_ui', 'kids_mm_ia', 'kids_bot_lib'].every(k => q.packed.includes(k)), '小的、小孩寫的都還在');
  ok(q.size <= lim && q.parts.every(s => s.length <= 5000), '整包 size ≤ total、每段 ≤ part: ' + q.size + ' ≤ ' + lim);
  const q2 = await KM.pack(items, {}, { total: z.kids_bot_lib.length + 1000 });
  ok(eqArr(q2.skipped.map(x => x.key).sort(), ['kids_lab_ws', 'kids_mm_ia']) && q2.packed.includes('kids_bot_lib') && q2.size <= z.kids_bot_lib.length + 1000, '只放得下程式庫 → 其他大的全丟、程式庫留著: ' + J(q2.skipped.map(x => x.key)));
  const q4 = await KM.pack(items, {}, { total: z.kids_mm_ia.length + 1000 });
  ok(eqArr(q4.skipped.map(x => x.key).sort(), ['kids_bot_lib', 'kids_lab_ws']) && q4.packed.includes('kids_mm_ia'), '程式庫自己就放不下 → 才丟它（其他照樣放）: ' + J(q4.skipped.map(x => x.key)));
  // 四種小孩寫的字（作文、國語閱讀、成語、程式庫）都比遊戲世界、草稿晚丟
  const kidTxt = { kids_writing: noise(9000), kids_zh_reading: noise(9000), kids_zh_idioms: noise(9000), kids_bot_lib: noise(9000), 'idb:hw_world': noise(30000), kids_lab_ws: noise(20000), kids_mm_ia: noise(12000) };
  const zk = {}; for (const k of Object.keys(kidTxt)) zk[k] = await KM.gz(kidTxt[k]);
  const four = ['kids_writing', 'kids_zh_reading', 'kids_zh_idioms', 'kids_bot_lib'], fourSize = four.reduce((s, k) => s + zk[k].length, 0);
  const q5 = await KM.pack(kidTxt, {}, { total: fourSize + zk.kids_mm_ia.length + 1000 });
  ok(four.every(k => q5.packed.includes(k)) && eqArr(q5.skipped.map(x => x.key).sort(), ['idb:hw_world', 'kids_lab_ws']), '作文／國語閱讀／成語／程式庫都留著，先丟世界、草稿: ' + J(q5.skipped.map(x => x.key)));
  const q3 = await KM.pack(items, {}, { total: Infinity, part: Infinity });
  ok(q3.skipped.length === 0 && q3.packed.length === 6 && q3.parts.length === 1, '{total: Infinity, part: Infinity} → 全部都在、一段');
  ok(q.packed.length + q.skipped.length === Object.keys(items).length, 'packed＋skipped＝全部');
}

// ---------- 6. 最壞情況（KEYS.md 的最壞估計） ----------
async function worst(mode) {
  const rnd = prng(12345);
  const PH = '今天放學後我和同學一起去圖書館寫功課，然後在操場上跑步，覺得很開心。';
  const zh = n => { if (mode === 'repeat') return PH.repeat(Math.ceil(n / PH.length)).slice(0, n); let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(0x4e00 + Math.floor(rnd() * 20902)); return s; };
  // 程式（積木 JSON）是 ASCII：隨機＝亂碼、重複＝同一塊積木一直重複
  const BLK = '{"type":"move_forward","id":"a1b2c3","next":{"block":{"type":"turn_left","fields":{"DIR":"L"}}}},';
  const code = n => { if (mode === 'repeat') return BLK.repeat(Math.ceil(n / BLK.length)).slice(0, n); let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(33 + Math.floor(rnd() * 94)).replace(/["\\]/, 'x'); return s; };
  const d2 = n => String(n).padStart(2, '0'), it = {};
  it.kids_bot_lib = J({ v: 1, progs: Array.from({ length: 30 }, (_, i) => ({ id: 'p' + i, name: zh(12), ws: code(16384) })) });
  it.kids_lab_ws = J(Object.fromEntries(Array.from({ length: 30 }, (_, i) => [String(i + 1), code(10000)])));
  it.kids_writing = J({ t: Object.fromEntries(Array.from({ length: 150 }, (_, i) => ['t' + d2(i + 1), { ideas: Array.from({ length: 30 }, () => zh(12)), main: Array.from({ length: 4 }, () => zh(40)), para: Array.from({ length: 4 }, () => zh(200)), st: 5, done: 1 }])), l: Object.fromEntries(Array.from({ length: 22 }, (_, i) => ['L' + d2(i + 1), { best: 90, n: 3, done: 1 }])) });
  const openKey = (n, id) => J(Object.fromEntries(Array.from({ length: n }, (_, i) => [id(i), { best: 80, n: 2, at: 1764000000000, done: 1764000000000, open: { ['q' + i]: zh(2000) } }])));
  it.kids_zh_reading = openKey(150, i => 'zh' + (1 + (i % 4)) + '-' + d2(1 + Math.floor(i / 4)));
  it.kids_zh_idioms = openKey(210, i => 'cy' + String(i + 1).padStart(3, '0'));
  it.kids_mm_lit = openKey(82, i => 'social:u' + (1 + Math.floor(i / 9)) + '-L' + (1 + (i % 9)));
  it.hi_save = J({ v: 1, log: zh(20000) });
  KM.B.concat(KM.AB).filter(k => !(k in it) && !k.endsWith('*')).forEach(k => { it[k] = J({ v: 1, x: k }); });
  it.hi_timer = '12'; it['fin_boss_v1:P1'] = J({ day: 3, cash: 120 });
  const raw = Object.values(it).reduce((s, v) => s + v.length, 0), u8 = Object.values(it).reduce((s, v) => s + Buffer.byteLength(v), 0);
  const zs = {}; for (const k of Object.keys(it)) zs[k] = (await KM.gz(it[k])).length;
  const gzAll = Object.values(zs).reduce((a, b) => a + b, 0);
  const p = await KM.pack(it, { mid: 'P1' });
  console.log(`最壞情況（${mode === 'repeat' ? '重複中文字' : '隨機中文字'}）：${Object.keys(it).length} 個 key、原始 ${raw.toLocaleString()} 字（UTF-8 ${(u8 / 1e6).toFixed(2)} MB）→ gzip+base64 全部 ${gzAll.toLocaleString()} 字；` +
    `整包 ${p.size.toLocaleString()} 字（≤ ${KM.TOTAL_MAX.toLocaleString()}：${p.size <= KM.TOTAL_MAX}）、${p.parts.length} 段；skip ${p.skipped.length} 個：` + (p.skipped.map(s => s.key + '(' + s.size.toLocaleString() + ')').join('、') || '無'));
  console.log('  各大 key 壓縮後：' + ['kids_bot_lib', 'kids_lab_ws', 'kids_writing', 'kids_zh_reading', 'kids_zh_idioms', 'kids_mm_lit', 'hi_save'].map(k => k + ' ' + it[k].length.toLocaleString() + '→' + zs[k].toLocaleString()).join('、'));
  ok(p.size <= KM.TOTAL_MAX && p.parts.join('').length <= KM.TOTAL_MAX, mode + ': 整包不超過 TOTAL_MAX');
  ok(p.parts.every(s => s.length <= KM.PART_MAX) && p.parts.length <= API.PARTS_MAX, mode + ': 每段 ≤ PART_MAX、段數 ≤ 後端上限 ' + API.PARTS_MAX);
  ok(p.packed.length + p.skipped.length === Object.keys(it).length && p.skipped.every(s => !p.packed.includes(s.key)), mode + ': skipped＋packed＝全部');
  const be = API.mockBackend(mapStore(), () => 0);
  ok(!!(await be.put('u', p.parts)).ok, mode + ': 後端收得下這包');
}
await worst('random');
await worst('repeat');

// ---------- 7. 合併 ----------
{
  const cur = {
    ke_settings: J({ rate: 1, acc: 'us' }),
    kids_bot_lang: 'zh',
    hi_save: J({ lv: 9 }), stocktown_cur: J({ day: 2 }), 'fin_boss_v1:P1': J({ day: 5 }),
    kids_bot_lib: J({ v: 1, progs: [{ id: 'a', name: '新的A' }, { id: 'c', name: 'C' }] }),
    kids_writing: J({ t: { t01: { ideas: ['新'], done: 1 } }, l: { L01: { best: 50, n: 1 } } }),
    kids_gept_ui: 'i'
  };
  const items = {
    ke_settings: J({ rate: 0.8, subj: 'math' }),
    kids_bot_lang: 'zh',
    kids_mx_ui: J({ lv: 2 }),
    hi_save: J({ lv: 3 }), stocktown_cur: J({ day: 7 }), 'fin_boss_v1:P1': J({ day: 1 }),
    kids_bot_lib: J({ v: 1, progs: [{ id: 'a', name: '舊的A' }, { id: 'b', name: 'B' }] }),
    kids_writing: J({ t: { t01: { ideas: ['舊'] }, t02: { ideas: ['第二題'] } }, l: { L01: { best: 90, n: 3 } } }),
    kids_gept_ui: 'e',
    kids_jwt: 'x.y.z', ke_log: '[]'
  };
  const r = KM.merge(cur, items, SM);
  ok(r.added.includes('kids_mx_ui') && r.write.kids_mx_ui === items.kids_mx_ui, '新網址沒有 → added 原樣');
  ok(r.same.includes('kids_bot_lang') && !('kids_bot_lang' in r.write), '一樣 → same、不寫');
  ok(['hi_save', 'stocktown_cur', 'fin_boss_v1:P1'].every(k => r.kept.includes(k) && !(k in r.write)), 'WHOLE 新網址有 → kept 不動');
  ok(J(JSON.parse(r.write.ke_settings)) === J({ rate: 1, acc: 'us', subj: 'math' }), 'ke_settings：新網址為準、補舊的缺欄位: ' + r.write.ke_settings);
  const lib = JSON.parse(r.write.kids_bot_lib);
  ok(J(lib.progs) === J([{ id: 'a', name: '新的A' }, { id: 'c', name: 'C' }, { id: 'b', name: 'B' }]), 'kids_bot_lib 依 id 聯集、同 id 留新網址的: ' + J(lib.progs));
  const w = JSON.parse(r.write.kids_writing);
  ok(J(w.t.t01) === J({ ideas: ['新'], done: 1 }) && J(w.t.t02) === J({ ideas: ['第二題'] }), 'kids_writing：兩題都在、同題留新網址的: ' + J(w.t));
  ok(w.l.L01.best === 90 && w.l.L01.n === 3, 'kids_writing.l.L01 pg 取大 best 90、n 3: ' + J(w.l.L01));
  ok(r.kept.includes('kids_gept_ui') && !('kids_gept_ui' in r.write), '不是 JSON 的字串兩邊不同 → kept');
  ok(!('kids_jwt' in r.write) && !('ke_log' in r.write) && ![].concat(r.added, r.merged, r.kept, r.same).some(k => k === 'kids_jwt' || k === 'ke_log'), 'C、A 就算在 items 也不寫、不列');
  ok(eqArr(r.merged.sort(), ['ke_settings', 'kids_bot_lib', 'kids_writing']), 'merged 清單: ' + r.merged);
  // pg 規則也套到其他 AB（kids_zh_reading：舊 best 高 → 取大）
  const rz = KM.merge({ kids_zh_reading: J({ 'zh1-01': { best: 40, n: 1, open: { q1: '新' } } }) }, { kids_zh_reading: J({ 'zh1-01': { best: 95, n: 4, open: { q1: '舊' } }, 'zh1-02': { best: 70, n: 1 } }) }, SM);
  const zr = JSON.parse(rz.write.kids_zh_reading);
  ok(zr['zh1-01'].best === 95 && zr['zh1-01'].n === 4 && zr['zh1-01'].open.q1 === '新' && zr['zh1-02'].best === 70, 'kids_zh_reading：best／n 取大、開放題留新網址的、舊的篇補上: ' + J(zr));
  // 冪等
  const cur2 = Object.assign({}, cur, r.write), r2 = KM.merge(cur2, items, SM);
  ok(!Object.keys(r2.write).length, '合併兩次：第二次不再寫任何東西: ' + Object.keys(r2.write));
  const cur3 = Object.assign({}, cur2, r2.write);
  ok(J(cur3) === J(cur2), '合併兩次結果一樣（冪等）');
  // 沒傳 SM → 不做 pg（只補缺）
  const r0 = KM.merge(cur, { kids_writing: items.kids_writing });
  ok(JSON.parse(r0.write.kids_writing).l.L01.best === 50, '沒傳 SM → 只補缺、pg 不合（新網址的 50 留著）');
}

// ---------- 8. 模擬後端完整流程 ----------
// mulberry32：固定種子的亂數（每次跑數字一樣）
function prng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function mapStore() { const m = new Map(); return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), m }; }
{
  let t = Date.parse('2026-12-02T03:00:00Z'); const now = () => t, be = API.mockBackend(mapStore(), now);
  const oldLS = {
    ke_settings: J({ rate: 0.8, subj: 'math' }), kids_writing: J({ t: { t02: { ideas: ['舊的作文'] } }, l: { L01: { best: 90, n: 3 } } }),
    hi_save: J({ lv: 3 }), kids_bot_lib: J({ v: 1, progs: [{ id: 'b', name: '我的程式🤖' }] }), kids_mx_ok: J({ '12x3': 2 }),
    kids_jwt: 'old.jwt', ks_parent_pin: 'pin', ke_log: '[1,2]', 'fin_boss_v1:P1': J({ day: 4 }), 'fin_boss_v1:P2': J({ day: 1 })
  };
  const items = KM.collect(oldLS, ['P1']);
  const p = await KM.pack(items, { mid: 'P1', from: 'old' });
  const put = await be.put('sub-1', p.parts);
  ok(put.ok && put.expiresAt === t + API.TTL_MS, 'put ok、30 分鐘後過期');
  const newLS = { ke_settings: J({ rate: 1 }), kids_writing: J({ t: { t01: { ideas: ['新的'] } }, l: { L01: { best: 50, n: 1 } } }), hi_save: J({ lv: 9 }), kids_jwt: 'new.jwt' };
  t += 10 * 60e3;
  const g = await be.get('sub-1'), u = await KM.unpack(g.parts), m = KM.merge(newLS, u.items, SM);
  Object.assign(newLS, m.write);
  ok(u.mid === 'P1' && !u.bad.length && !('fin_boss_v1:P2' in u.items), 'get → unpack：只有自己的資料');
  ok(newLS.kids_jwt === 'new.jwt' && !('ks_parent_pin' in newLS) && !('ke_log' in newLS), '寫回後 C／A 沒被帶過來');
  ok(newLS.hi_save === J({ lv: 9 }) && JSON.parse(newLS.ke_settings).subj === 'math' && JSON.parse(newLS.ke_settings).rate === 1, '寫回：WHOLE 留新、設定補缺');
  const w = JSON.parse(newLS.kids_writing);
  ok(w.t.t01 && w.t.t02 && w.l.L01.best === 90 && w.l.L01.n === 3, '寫回：作文兩題都在、課進度取大');
  ok(newLS.kids_bot_lib === oldLS.kids_bot_lib && newLS.kids_mx_ok === oldLS.kids_mx_ok && newLS['fin_boss_v1:P1'] === oldLS['fin_boss_v1:P1'], '寫回：新網址沒有的原樣搬過來');
  const code = async pr => { try { await pr; return 'ok'; } catch (e) { return e.code; } };
  ok(typeof g.at === 'number' && g.at === t - 10 * 60e3 && g.expiresAt === put.expiresAt, 'get 帶 at、expiresAt（毫秒數字）');
  const g2 = await be.get('sub-1');
  ok(g2.parts.join('') === p.parts.join(''), '再 get 一次還拿得到（取回不刪，MIGRATION.md）');
  ok(await code(be.ack('sub-1')) === 'ok', 'ack → 刪');
  ok(await code(be.get('sub-1')) === 'migrate_none' && await code(be.ack('sub-1')) === 'migrate_none', 'ack 之後 get／再 ack → migrate_none');
  await be.put('sub-1', p.parts); t += 31 * 60e3;
  ok(await code(be.get('sub-1')) === 'migrate_none' && await code(be.ack('sub-1')) === 'migrate_none', 'put 後 +31 分鐘 → get／ack 都 migrate_none');
  ok(await code(be.put('sub-1', Array(12).fill('x'.repeat(API.PART_MAX)))) === 'too_large', '總量超過 1,000,000 → too_large');
  ok(await code(be.put('sub-1', ['x'.repeat(API.PART_MAX + 1)])) === 'too_large', '段太長 → too_large');
  ok(await code(be.put('sub-1', Array(API.PARTS_MAX + 1).fill('x'))) === 'too_large', '超過 20 段 → too_large');
  ok(await code(be.put('sub-1', [])) === 'bad_request' && await code(be.put('sub-1', [1])) === 'bad_request' && await code(be.put('sub-1', 'x')) === 'bad_request', '空的、不是字串陣列 → bad_request');
  ok(await code(be.put('', p.parts)) === 'expired', '沒有 sub → expired');
  await be.put('sub-A', p.parts);
  ok(await code(be.get('sub-B')) === 'migrate_none' && await code(be.ack('sub-B')) === 'migrate_none', '帳號 B 拿不到、刪不掉帳號 A 的');
  ok(await code(be.get('sub-A')) === 'ok', '帳號 B 試過之後帳號 A 還拿得到');
  await be.put('sub-A', ['{"v":1,"items":{}}']); await be.put('sub-A', p.parts);
  ok((await be.get('sub-A')).parts.join('') === p.parts.join(''), '同帳號再放一次＝覆蓋');
  // 每帳號每小時 20 次（上面 sub-A 已 put 3 次）
  const rl = []; for (let i = 0; i < 18; i++) rl.push(await code(be.put('sub-A', ['x'])));
  ok(rl.slice(0, 17).every(c => c === 'ok') && rl[17] === 'rate_limited', '一小時第 21 次 → rate_limited: ' + rl.slice(-2));
  ok(await code(be.put('sub-C', ['x'])) === 'ok', '別的帳號不受影響');
  t += 3600e3 + 1;
  ok(await code(be.put('sub-A', ['x'])) === 'ok', '過了一小時又可以放');
}

// ---------- 8b. 前端 api.js 的接線（假 KidsAuth：正式後端走 KidsAuth.api） ----------
{
  const calls = [], fakeKA = { configured: () => true, isLoggedIn: () => true, token: () => 'h.' + Buffer.from(J({ sub: 'M9' })).toString('base64url') + '.s', member: () => null,
    api: (a, d) => { calls.push([a, d]); return Promise.resolve(a === 'migratePut' ? { ok: true, expiresAt: 5 } : a === 'migrateGet' ? { ok: true, parts: ['p'], at: 1, expiresAt: 5 } : { ok: true }); } };
  const saved = globalThis.KidsAuth, loc = globalThis.location; globalThis.KidsAuth = fakeKA; globalThis.location = { search: '' };
  try {
    ok(!API.isMock() && API.sub() === 'M9', '設定好的會員後端 → 不走模擬、sub 取自票');
    await API.put(['a']); await API.get(); await API.ack();
    ok(eqArr(calls.map(c => c[0]), ['migratePut', 'migrateGet', 'migrateAck']) && calls.every(c => c[1].token === fakeKA.token()) && eqArr(calls[0][1].parts, ['a']) && !('parts' in calls[1][1]) && !('parts' in calls[2][1]), 'put／get／ack → migratePut {token, parts}／migrateGet {token}／migrateAck {token}');
    ok(API.errorText('rate_limited') !== API.errorText('xx') && API.errorText('too_large').includes('下載搬家檔'), 'rate_limited、too_large 有自己的說明');
  } finally { globalThis.KidsAuth = saved; globalThis.location = loc; }
}

// ---------- 8c. 離線學習幣 kids_coin_queue：搬家頁先送出，送不出去要提醒 ----------
{
  const st = mapStore(), ev = (id, mid) => ({ event_id: id, mid, ts: 1 });
  st.setItem('kids_coin_queue', J([...Array.from({ length: 120 }, (_, i) => ev('e' + i, 'M1')), ev('x1', 'M2'), ev('x2', 'M2')]));
  ok(API.coinsPending(st, 'M1') === 120 && API.coinsPending(st, 'M2') === 2 && API.coinsPending(st, 'M3') === 0, 'coinsPending 只算這個帳號的');
  ok(API.coinsPending(mapStore(), 'M1') === 0 && API.coinsPending({ getItem: () => '{bad' }, 'M1') === 0 && API.coinsPending({ getItem: () => '{"a":1}' }, 'M1') === 0, '沒有佇列、壞掉、不是陣列 → 0');
  // 線上：KidsCoins.flush 每次送 50 筆（同 kids-coins.js BATCH_MAX）
  let n = 0; const online = { flush: async () => { n++; const q = JSON.parse(st.getItem('kids_coin_queue')), mine = q.filter(e => e.mid === 'M1').slice(0, 50).map(e => e.event_id); st.setItem('kids_coin_queue', J(q.filter(e => !mine.includes(e.event_id)))); return true; } };
  ok(await API.flushCoins(online, st, 'M1') === 0 && n === 3, '線上：送 3 批送完、剩 0（flush ' + n + ' 次）');
  ok(API.coinsPending(st, 'M2') === 2, '別的帳號的佇列不動');
  // 離線：flush 回 false（kids-coins.js network 錯誤）→ 停、回剩幾筆
  st.setItem('kids_coin_queue', J([ev('a', 'M1'), ev('b', 'M1')])); n = 0;
  ok(await API.flushCoins({ flush: async () => { n++; return false; } }, st, 'M1') === 2 && n === 1, '離線：flush 失敗一次就停、還剩 2 筆');
  ok(await API.flushCoins({ flush: () => Promise.reject(new Error('x')) }, st, 'M1') === 2 && await API.flushCoins(null, st, 'M1') === 2, 'flush 丟錯／沒有 KidsCoins → 剩 2 筆（不會壞）');
  ok(await API.flushCoins({ flush: async () => true }, st, 'M1', 4) === 2, 'flush 說成功但佇列沒變 → 最多試 tries 次就停');
  // out.html 接線：打開就送、送不出去提醒「連上網路再搬」
  const out = readN(path.join(root, 'migrate', 'out.html'));
  ok(/API\.flushCoins\(C, localStorage, mid\)/.test(out) && out.includes('請先連上網路再搬') && /coinsFirst\(\);/.test(out) && out.includes('id="coin-retry"'), 'out.html：打開先送學習幣、送不出去提醒連上網路再搬、有再送一次');
  ok(KM.has(KM.C, 'kids_coin_queue'), 'kids_coin_queue 本身不搬（C）');
}

// ---------- 8d. IndexedDB 世界（方塊世界 hw_world／hw_creative、小朋友鎮 kids_town） ----------
{
  const idb = fakeIDB();
  ok(await KM.idbDump('hw_world', idb) === null && !idb.dbs.has('hw_world'), '沒有這個庫 → null，而且不會建出空庫（遊戲之後 open(name,1) 才會建 kv）');
  idb.dbs.set('hw_creative', { stores: new Map() });
  ok(await KM.idbDump('hw_creative', idb) === null, '有庫沒有 kv → null');
  const world = { hw_meta: { v: 1, seed: 7, time: 0.3 }, hw_player: { x: 1.5, y: 22, z: -3, pets: [] }, hw_coins: { c: 120 }, 'hw_chunk:0,0': [1, 5, 300, 7], 'hw_chunk:-1,2': [16383, 170], hw_map: { tops: { '0,0': 'AAEC' }, portals: [] } };
  const town = { kt_player: { x: 0.5, y: 22, z: 8.5 }, kt_home: { id: 'h3', locked: true }, 'kt_chunk:1,1': [2, 3] };
  await KM.idbWrite('hw_world', world, idb); await KM.idbWrite('kids_town', town, idb);
  ok(J(await KM.idbDump('hw_world', idb)) === J(Object.fromEntries(Object.keys(world).sort().map(k => [k, world[k]]))), 'idbWrite → idbDump 逐鍵相同');
  const col = await KM.idbCollect(idb);
  ok(eqArr(Object.keys(col).sort(), ['idb:hw_world', 'idb:kids_town']) && J(JSON.parse(col['idb:kids_town']).kt_home) === J(town.kt_home), 'idbCollect：有資料的庫才收，key＝idb:<庫名>');
  ok(KM.movable('idb:hw_world') && KM.movable('idb:kids_town') && KM.movable('idb:hw_creative') && !KM.movable('idb:evil') && !KM.movable('idb:') && !KM.movable('idb:__proto__'), 'movable：只認三個世界');
  ok(KM.label('idb:kids_town') === '小朋友鎮的世界' && KM.label('idb:hw_world').includes('方塊世界'), '畫面名稱');
  // 舊網址 → 打包 → 新網址（還沒有世界）→ 寫回
  const ls = KM.collect({ ke_settings: '{"rate":1}', kids_writing: J({ t: { t01: { ideas: ['作文'] } } }) }, []);
  const p = await KM.pack(Object.assign(ls, col), { mid: 'P1' });
  const u = await KM.unpack(p.parts.concat([]));
  ok(u.items['idb:hw_world'] === col['idb:hw_world'] && !u.bad.length, '世界跟著搬家包來回逐字相同');
  const evil = await KM.unpack([J({ v: 1, items: { 'idb:evil': 'b:' + Buffer.from('{}').toString('base64') } })]);
  ok(!('idb:evil' in evil.items) && evil.bad.includes('idb:evil'), 'unpack 擋不認得的 idb:');
  const idb2 = fakeIDB(), m = KM.merge({}, u.items, SM);
  ok(m.added.includes('idb:hw_world') && m.added.includes('idb:kids_town'), '新網址沒有世界 → added');
  for (const k of Object.keys(m.write).filter(KM.isIdb)) await KM.idbWrite(k.slice(4), JSON.parse(m.write[k]), idb2);
  ok(J(await KM.idbDump('hw_world', idb2)) === J(await KM.idbDump('hw_world', idb)) && J(await KM.idbDump('kids_town', idb2)) === J(await KM.idbDump('kids_town', idb)), '新網址寫進 IndexedDB 後跟舊網址一樣');
  // 新網址已經玩過的世界 → 保留新網址的（不蓋）；一樣 → same
  const played = J({ hw_meta: { v: 1, seed: 9 }, hw_ach: { stats: { placed: 40, mined: 12 } }, hw_coins: { coins: 3, earned: 3 }, 'hw_chunk:0,0': Array.from({ length: 80 }, (_, i) => i) });
  const m2 = KM.merge({ 'idb:hw_world': played, 'idb:kids_town': u.items['idb:kids_town'] }, u.items, SM);
  ok(m2.kept.includes('idb:hw_world') && !('idb:hw_world' in m2.write) && !m2.replaced.length && !Object.keys(m2.backup).length && m2.same.includes('idb:kids_town'), '玩過的保留：新網址的世界玩過 → kept 不蓋、不備份；一樣 → same');
  // 「幾乎是空的」門檻（KEYS.md）：各指標剛好在門檻上算空、多 1 就算玩過
  const E = KM.EMPTY, w0 = { hw_meta: { v: 1, seed: 9, time: 0.9 }, hw_player: { x: 0, y: 30, z: 0 }, hw_inventory: [{ id: 'dirt', count: 64 }], hw_coins: { coins: 0, earned: 0, spent: 0, owned: [] }, hw_ach: { stats: {}, done: {} } };
  const wx = o => Object.assign({}, w0, o), ch = n => Array.from({ length: n * 2 }, (_, i) => i);
  ok(KM.nearlyEmpty('hw_world', w0) && KM.nearlyEmpty('hw_creative', wx({ 'hw_chunk:0,0': ch(E.blocks) })), '剛自動建的方塊世界、改 ' + E.blocks + ' 格 → 幾乎是空的');
  ok(!KM.nearlyEmpty('hw_world', wx({ 'hw_chunk:0,0': ch(E.blocks - 5), 'hw_chunk_s:1,1': ch(6) })), '改過的方塊（含暗影界）> ' + E.blocks + ' → 玩過');
  ok(!KM.nearlyEmpty('hw_world', wx({ hw_ach: { stats: { placed: 20, mined: E.blocks - 19 } } })) && KM.nearlyEmpty('hw_world', wx({ hw_ach: { stats: { placed: 20, mined: E.blocks - 20 } } })), '放＋挖次數門檻 ' + E.blocks);
  ok(!KM.nearlyEmpty('hw_world', wx({ hw_ach: { stats: { answers: E.answers + 1 } } })) && !KM.nearlyEmpty('hw_world', wx({ hw_coins: { earned: E.earned + 1 } })), '答題 > ' + E.answers + '、賺金幣 > ' + E.earned + ' → 玩過');
  ok(!KM.nearlyEmpty('hw_world', null) && !KM.nearlyEmpty('hw_world', [1]) && !KM.nearlyEmpty('hw_world', 'x'), '看不懂的世界當玩過（不蓋）');
  const t0 = { kt_player: { x: 0, y: 22, z: 8 }, kt_home: { id: null, locked: false }, kt_avatar: { hair: 1 }, kt_jobs: { lic: {}, wear: null, done: {} }, kt_owned: ['note:park:0'], kt_pets: { active: null, names: {} }, kt_life: { stats: { shop: 1 }, daily: null } };
  const tx = o => Object.assign({}, t0, o);
  ok(KM.nearlyEmpty('kids_town', t0), '剛自動建的小朋友鎮（讀過紙條、逛過一次商店）→ 幾乎是空的');
  ok([{ kt_home: { id: 'h3' } }, { kt_owned: ['sofa'] }, { kt_jobs: { lic: { chef: 1 }, done: {} } }, { kt_pets: { names: { dog: '小白' } } }, { kt_life: { stats: { shop: 2, cook: 2 } } }, { 'kt_chunk:1,1': ch(E.blocks + 1) }].every(o => !KM.nearlyEmpty('kids_town', tx(o))), '小朋友鎮：有家／買過／有執照／寵物有名字／任務 > ' + E.town + '／改方塊 > ' + E.blocks + ' → 玩過');
  // 幾乎空的蓋掉＋備份：write 是舊的、backup 是新網址原本的；寫的時候先清掉整個 kv（新世界的區塊不會混進來）
  const fresh = J(Object.assign({}, w0, { 'hw_chunk:9,9': [5, 1] })), m3 = KM.merge({ 'idb:hw_world': fresh }, u.items, SM);
  ok(m3.replaced.includes('idb:hw_world') && m3.write['idb:hw_world'] === u.items['idb:hw_world'] && !m3.kept.includes('idb:hw_world') && !m3.added.includes('idb:hw_world'), '幾乎空的蓋掉：replaced、write＝舊世界');
  ok(m3.backup['idb:hw_world'] === fresh && eqArr(Object.keys(m3.backup), ['idb:hw_world']), '備份：backup 只有被蓋掉的世界、內容＝新網址原本的');
  const idb3 = fakeIDB(); await KM.idbWrite('hw_world', JSON.parse(fresh), idb3);
  await KM.idbWrite('hw_world', JSON.parse(m3.write['idb:hw_world']), idb3, true);
  const after = await KM.idbDump('hw_world', idb3);
  ok(!('hw_chunk:9,9' in after) && after.hw_meta.seed === 7 && J(after) === J(await KM.idbDump('hw_world', idb)), '蓋掉＝先清 kv 再寫：新網址的區塊沒混進來、跟舊網址一模一樣');
  // 備份檔＝下載搬家檔同格式 → 讀入搬家檔解得回來，逐字相同
  const bp = await KM.pack(m3.backup, { mid: 'P1', backup: 1 }, { total: Infinity, part: Infinity }), bu = await KM.unpack(bp.parts);
  ok(bu.items['idb:hw_world'] === fresh && !bu.bad.length, '備份檔用「讀入搬家檔」解回來跟新網址原本的逐字相同');
  // 這台的備份（kids_migrate_backup，30 天）：存取、過期清理、救回、寫入失敗
  const D = 864e5, T0 = Date.UTC(2026, 11, 2), ib = fakeIDB();
  await KM.bakPut(m3.backup, ib, T0);
  const bl = await KM.bakList(ib, T0 + D);
  ok(KM.BAK_DB === 'kids_migrate_backup' && KM.BAK_DAYS === 30 && eqArr(Object.keys(bl), ['idb:hw_world']) && bl['idb:hw_world'].v === fresh && bl['idb:hw_world'].at === T0, '備份存取：bakPut → bakList 逐字相同、帶存的時間');
  await KM.bakPut({ 'idb:kids_town': '{"kt_home":{}}' }, ib, T0 + 20 * D);
  ib.dbs.get('kids_migrate_backup').stores.get('bak').set('junk', { v: 1 });
  const b30 = await KM.bakList(ib, T0 + 30 * D);
  ok(eqArr(Object.keys(b30).sort(), ['idb:hw_world', 'idb:kids_town']) && !ib.dbs.get('kids_migrate_backup').stores.get('bak').has('junk'), '30 天內都在；看不懂的順便刪掉');
  const b31 = await KM.bakList(ib, T0 + 30 * D + 1);
  ok(eqArr(Object.keys(b31), ['idb:kids_town']) && !ib.dbs.get('kids_migrate_backup').stores.get('bak').has('idb:hw_world'), '30 天過期：清單不列、而且從這台刪掉（過期清理）');
  await KM.bakPut({ 'idb:hw_world': fresh }, ib, T0 + 40 * D); await KM.bakPut({ 'idb:hw_world': played }, ib, T0 + 41 * D);
  ok((await KM.bakList(ib, T0 + 41 * D))['idb:hw_world'].v === played, '同一個世界只留最新一份');
  // 救回：用備份整份蓋掉現在的（先清 kv），回到蓋掉前的樣子
  const idb5 = fakeIDB();
  await KM.bakPut(m3.backup, ib, T0);
  await KM.idbWrite('hw_world', JSON.parse(m3.write['idb:hw_world']), idb5, true);   // 搬家把舊世界蓋上去之後
  await KM.idbWrite('hw_world', JSON.parse((await KM.bakList(ib, T0 + D))['idb:hw_world'].v), idb5, true);   // ↩️ 救回
  const fo = JSON.parse(fresh);
  ok(J(await KM.idbDump('hw_world', idb5)) === J(Object.fromEntries(Object.keys(fo).sort().map(k => [k, fo[k]]))), '救回：世界回到搬家前新網址原本的樣子（舊世界的區塊沒混進來）');
  // 寫入失敗（私密瀏覽、空間不夠）→ bakPut reject、bakList 回 {}；in.html 收到 reject 就不自動蓋（上面接線測試）
  const broken = { open() { const r = {}; setTimeout(() => { r.error = new Error('QuotaExceededError'); if (r.onerror) r.onerror({ preventDefault() { } }); }, 0); return r; } };
  const thrower = { open() { throw new Error('SecurityError'); } };
  let rej1 = false, rej2 = false; await KM.bakPut(m3.backup, broken).catch(() => { rej1 = true; }); await KM.bakPut(m3.backup, thrower).catch(() => { rej2 = true; });
  ok(rej1 && rej2 && J(await KM.bakList(broken)) === '{}' && J(await KM.bakList(thrower)) === '{}', '備份寫不進去 → bakPut reject（不自動蓋）、bakList 回空的');
  const quota = fakeIDB(); quota.failWrite = 'bak';
  let rej3 = false; await KM.bakPut(m3.backup, quota).catch(() => { rej3 = true; });
  ok(rej3, '備份 transaction 失敗（空間不夠）→ reject');
  // 模擬 in.html 的自動流程：備份失敗 → replaced 改成 kept、write 拿掉，新網址的世界不動
  const m4 = KM.merge({ 'idb:hw_world': fresh }, u.items, SM), nb = [];
  await KM.bakPut(m4.backup, broken).catch(() => { nb.push(...m4.replaced.splice(0)); nb.forEach(k => { delete m4.write[k]; m4.kept.push(k); }); });
  ok(eqArr(nb, ['idb:hw_world']) && !('idb:hw_world' in m4.write) && m4.kept.includes('idb:hw_world') && !m4.replaced.length, '寫入失敗時不自動蓋：改走「保留」，讓家長按按鈕');
  // 沒有 replace：維持舊行為（只 put，不清）
  const idb4 = fakeIDB(); await KM.idbWrite('kids_town', { a: 1 }, idb4); await KM.idbWrite('kids_town', { b: 2 }, idb4);
  ok(J(await KM.idbDump('kids_town', idb4)) === J({ a: 1, b: 2 }), '沒有 replace → 只寫不清');
  // in.html 接線：IndexedDB 寫回、全部寫進去才 ack
  const inh = readN(path.join(root, 'migrate', 'in.html'));
  ok(/KM\.idbWrite\(/.test(inh) && /KM\.idbDump\(/.test(inh) && /if \(fromServer\) API\.ack\(\)/.test(inh) && inh.indexOf('API.ack()') > inh.indexOf('if (bad.length)') && inh.includes('請再按一次'), 'in.html：寫 IDB、寫回失敗不 ack 並請孩子再按一次、全部成功才 ack');
  ok(/localStorage\.getItem\(k\) !== w\[k\]/.test(inh), 'in.html：localStorage 寫完讀回比對');
  const runSrc = inh.slice(inh.indexOf('function run('));
  ok(runSrc.indexOf('KM.bakPut(r.backup)') > 0 && runSrc.indexOf('KM.bakPut(r.backup)') < runSrc.indexOf('writeAll(r.write, r.replaced)') && /nobak = r\.replaced\.splice\(0\); nobak\.forEach[^\n]*r\.kept\.push/.test(runSrc), 'in.html：蓋掉前先 bakPut 進這台、存不進去就不自動蓋（改成保留）');
  ok(!/saveFile\(/.test(runSrc.slice(0, runSrc.indexOf('gb.addEventListener'))), 'in.html：自動蓋掉時不自動下載（下載檔是選用的）');
  ok(/KM\.idbWrite\(k\.slice\(4\), JSON\.parse\(w\[k\]\), undefined, rep\.indexOf\(k\) >= 0\)/.test(inh), 'in.html：replaced 的世界寫的時候先清 kv');
  const dw = inh.slice(inh.indexOf('function drawWorlds('), inh.indexOf('function writeAll('));
  ok(dw.includes('匯出世界') && dw.includes('匯入世界') && /if \(!confirm\(/.test(dw) && dw.indexOf('KM.bakPut(o)') > dw.indexOf('if (!confirm(') && dw.indexOf('KM.bakPut(o)') < dw.indexOf('KM.idbWrite(n,') && /return dlDone/.test(dw) && /KM\.idbWrite\(n, JSON\.parse\(items\[k\]\), undefined, true\)/.test(dw), 'in.html：玩過的世界提示匯出／匯入、家長 confirm 才蓋、先 bakPut（存不了就要先下載過）再寫');
  const sb = inh.slice(inh.indexOf('function showBaks('), inh.indexOf('function drawWorlds('));
  ok(sb.includes('KM.bakList()') && sb.includes('已在這台 iPad 保留備份 30 天') && sb.includes('💾 下載備份檔') && sb.includes('↩️ 救回原本的世界') && /if \(!confirm\([^\n]*CLOSE\)\) return/.test(sb) && sb.indexOf('if (!confirm(') < sb.indexOf('KM.idbWrite(') && /var CLOSE = '請先關掉正在玩的方塊世界/.test(inh), 'in.html：備份卡寫「保留 30 天」、下載＋救回兩顆按鈕、救回前家長 confirm 並提醒關遊戲');
  ok(/drawWorlds\(r\.kept\.filter\(KM\.isIdb\), u\.items, nobak\)/.test(inh) && /\n  showBaks\(\);\n[\s\S]*gb\.click\(\);/.test(inh) && inh.includes("'kids-backup-'"), 'in.html：一打開就列備份（清過期）、保留的世界畫按鈕');
  ok(/KM\.idbCollect\(\)/.test(readN(path.join(root, 'migrate', 'out.html'))), 'out.html：打包前收 IndexedDB 世界');
}

// ---------- 8e. 世界大小估計（印數字；超過上限的走下載搬家檔） ----------
{
  const rnd = prng(99), PAL = 24;
  // hw_map：每個走過的區塊一份 16×16 地表顏色（mapcols.js encodeTops＝base64）；顏色成片出現
  const tops = () => { const a = new Uint8Array(256); let c = 0; for (let i = 0; i < 256; i++) { if (rnd() < 0.3) c = Math.floor(rnd() * PAL); a[i] = c; } return Buffer.from(a).toString('base64'); };
  // hw_chunk：改過的方塊 [索引, 方塊代碼, …]（savediff.js encodeChunk；VOL＝16×16×64）
  const chunk = n => { const a = []; let b = 1 + Math.floor(rnd() * 170); for (let i = 0; i < n; i++) { if (rnd() < 0.2) b = 1 + Math.floor(rnd() * 170); a.push(Math.floor(rnd() * 16384), b); } return a; };
  const mk = (explored, edited, perChunk) => {
    const o = { hw_meta: { v: 1, seed: 1, time: 0.4 }, hw_player: { x: 1, y: 2, z: 3 }, hw_inventory: Array.from({ length: 36 }, (_, i) => ({ id: 'b' + i, count: 64 })), hw_coins: { c: 999 }, hw_ach: { stats: {} }, hw_map: { tops: {}, portals: [] } };
    for (let i = 0; i < explored; i++) o.hw_map.tops[(i % 97) + ',' + Math.floor(i / 97)] = tops();
    for (let i = 0; i < edited / perChunk; i++) o['hw_chunk:' + i + ',' + (i * 7 % 31)] = chunk(perChunk);
    return J(o);
  };
  const res = [];
  for (const [nm, ex, ed, pc] of [['剛開始玩', 60, 500, 25], ['玩一陣子', 400, 8000, 80], ['蓋很多', 2000, 60000, 150], ['超大', 6000, 200000, 250]]) {
    const raw = mk(ex, ed, pc), zz = await KM.gz(raw);
    res.push({ nm, ex, ed, raw: raw.length, z: zz.length, fits: zz.length + 2000 <= KM.TOTAL_MAX });
  }
  console.log('方塊世界大小估計（走過區塊／改過方塊 → JSON 字 → gzip+base64 字，上傳上限 ' + KM.TOTAL_MAX.toLocaleString() + '）：\n' + res.map(r => `  ${r.nm}：${r.ex}／${r.ed.toLocaleString()} → ${r.raw.toLocaleString()} → ${r.z.toLocaleString()}（${r.fits ? '上傳放得下' : '放不下 → 下載搬家檔'}）`).join('\n'));
  ok(res[0].fits && !res[res.length - 1].fits, '小世界上傳放得下、超大世界放不下（走下載搬家檔）');
  // 超大世界＋小孩寫的字：世界被丟、字留著；下載搬家檔（不設上限）全部都在
  const big = { 'idb:hw_world': mk(6000, 200000, 250), kids_writing: J({ t: { t01: { main: ['我的作文'.repeat(500)] } } }), ke_settings: '{"rate":1}' };
  const pb = await KM.pack(big, { mid: 'P1' });
  ok(eqArr(pb.skipped.map(s => s.key), ['idb:hw_world']) && pb.packed.includes('kids_writing') && pb.parts.length <= API.PARTS_MAX, '超大世界 → 上傳時列「搬不了」、作文照樣上傳');
  const pf = await KM.pack(big, { mid: 'P1' }, { total: Infinity, part: Infinity });
  ok(!pf.skipped.length && (await KM.unpack(pf.parts)).items['idb:hw_world'] === big['idb:hw_world'], '下載搬家檔（不設上限）→ 世界也在、逐字相同');
}

// 最小的假 IndexedDB：open(name[, ver])／onupgradeneeded（可 abort）／objectStoreNames／createObjectStore／transaction→put、openCursor／oncomplete。值照 structured clone 複製一份
// failWrite＝store 名：那個 store 的 readwrite transaction 一律失敗（模擬空間不夠）；有開 cursor 的 transaction 等 cursor 走完才 complete
function fakeIDB() {
  const dbs = new Map(), later = f => setTimeout(f, 0), self = { dbs };
  const conn = d => ({
    objectStoreNames: { contains: n => d.stores.has(n) }, createObjectStore: n => d.stores.set(n, new Map()), close() { },
    transaction(n, mode) {
      const m = d.stores.get(n); if (!m) throw new Error('NotFoundError');
      if (mode === 'readwrite' && self.failWrite === n) { const t = { objectStore: () => ({ put() { }, clear() { } }) }; later(() => { t.error = new Error('QuotaExceededError'); (t.onabort || t.onerror || (() => { }))(); }); return t; }
      let cur = false;
      const t = { objectStore: () => ({
        put: (v, k) => { if (mode !== 'readwrite') throw new Error('ReadOnlyError'); m.set(String(k), structuredClone(v)); },
        clear: () => { if (mode !== 'readwrite') throw new Error('ReadOnlyError'); m.clear(); },
        openCursor() { cur = true; const ks = [...m.keys()].sort(); let i = 0; const c = {}; const step = () => later(() => { const key = ks[i]; c.result = i < ks.length ? { key, value: structuredClone(m.get(key)), continue() { i++; step(); }, delete() { if (mode !== 'readwrite') throw new Error('ReadOnlyError'); m.delete(key); } } : null; if (c.onsuccess) c.onsuccess(); if (!c.result) later(() => t.oncomplete && t.oncomplete()); }); step(); return c; }
      }) };
      if (mode === 'readwrite') later(() => !cur && t.oncomplete && t.oncomplete());
      return t;
    }
  });
  return Object.assign(self, { open(name) {
    const r = {}; later(() => {
      let d = dbs.get(name);
      if (!d) {
        d = { stores: new Map() }; let aborted = false;
        r.transaction = { abort: () => { aborted = true; } }; r.result = conn(d);
        if (r.onupgradeneeded) r.onupgradeneeded();
        if (aborted) { r.error = new Error('AbortError'); if (r.onerror) r.onerror({ preventDefault() { } }); return; }
        dbs.set(name, d);
      }
      r.result = conn(d); if (r.onsuccess) r.onsuccess();
    }); return r;
  } });
}

// ---------- 9. 轉址殼 mapUrl ----------
{
  const html = readN(path.join(root, 'migrate', 'redirect-shell.html'));
  const fsrc = (/function mapUrl\(oldHref\) \{[\s\S]*?\n\}/.exec(html) || [''])[0];
  ok(fsrc, 'redirect-shell.html 有 mapUrl');
  const mapUrl = new Function(fsrc + '; return mapUrl;')(), O = 'https://yoda-wcyc.github.io', N = 'https://kids.yodaresearch.com/';
  [[O + '/Kids-Station/', N], [O + '/Kids-Station/index.html', N + 'index.html'],
    [O + '/Kids-Station/math/balance.html?x=1#a', N + 'math/balance.html?x=1#a'],
    [O + '/Kids-Station/index.html#s/math/balance', N + 'index.html#s/math/balance'],
    [O + '/Kids-Station/#sync=ABCD-EFGH', N + '#sync=ABCD-EFGH'],
    [O + '/Kids-Station/account.html?stay=1', N + 'account.html?stay=1'],
    [O + '/Kids-Station', N], [O + '/kids-station/', N], [O + '/KIDS-STATION/math/grade.html', N + 'math/grade.html'], [O + '/kids-station?a=1#h', N + '?a=1#h'],
    [O + '/', N], [O + '/other/page.html?a=1#x', N], [O + '/Kids-StationX/a.html', N], [O + '/game/Kids-Station/a.html', N], ['not a url', N],
    [O + '/Kids-Station/chinese/%E5%AD%97.html', N + 'chinese/%E5%AD%97.html']
  ].forEach(([a, b]) => { const g = mapUrl(a); ok(g === b, 'mapUrl ' + a + ' → ' + g + '（應為 ' + b + '）'); });
  ok(/location\.replace\(/.test(html) && /stay=1/.test(html) && /migrate\\\/out\\\.html/.test(html), '殼：location.replace、?stay=1 不轉、migrate/out.html 不轉');
  const head = html.slice(0, html.indexOf('</head>'));
  ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(head) && /viewport-fit=cover/.test(head) && /name="robots" content="noindex"/.test(head) && /name="color-scheme" content="light"/.test(head) && !/<link[^>]*style\.css/.test(html),'殼：head 有 nocopy、viewport-fit、noindex、color-scheme，不載 style.css');
  ok(html.includes('🏠 我們搬家了！') && /<noscript>[\s\S]*href="https:\/\/kids\.yodaresearch\.com\/"[\s\S]*<\/noscript>/.test(html) && html.includes('https://yoda-wcyc.github.io/Kids-Station/migrate/out.html') && /min-height:5\dpx/.test(html), '殼：標題、noscript 連新網址、一鍵搬家連舊網址搬家頁、大按鈕 ≥44px');
}

console.log(`migrate: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;
})().catch(e => { console.error(e); process.exit(1); });
