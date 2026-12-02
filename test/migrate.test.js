// migrate.test.js — 網站搬家（GitHub Pages → kids.yodaresearch.com）：migrate/migrate.js（收集、壓縮、分段、解包、合併）＋migrate/api.js 模擬後端＋migrate/redirect-shell.html 的 mapUrl。
//   測：KEYS.md 四張清單＝程式裡的 B／AB／C／A、全站 localStorage 字面 key 都有分類、collect、pack／unpack、分段與大小上限、最壞情況（印數字）、
//       merge（WHOLE、補缺、依 id 聯集、pg 取大、冪等、C 不寫）、模擬後端完整流程、轉址殼 mapUrl。
// 用法：node test/migrate.test.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const KM = require(path.join(root, 'migrate', 'migrate.js')), API = require(path.join(root, 'migrate', 'api.js')), SM = require(path.join(root, 'syncmerge.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('FAIL migrate:', m); } };
const J = x => JSON.stringify(x), eqArr = (a, b) => J(a) === J(b);
const anyOf = k => ['A', 'AB', 'B', 'C'].filter(n => KM.has(KM[n], k));

(async () => {
// ---------- 1. 清單一致（KEYS.md ↔ migrate.js） ----------
{
  const md = fs.readFileSync(path.join(root, 'migrate', 'KEYS.md'), 'utf8');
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
  files.forEach(f => { const s = fs.readFileSync(f, 'utf8'); for (const m of s.matchAll(re)) if (!found[m[2]]) found[m[2]] = path.relative(root, f); });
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
  // total 小 → 從最大的開始丟
  const z = {}; for (const k of Object.keys(items)) z[k] = await KM.gz(items[k]);
  const lim = 1000 + z.kids_mm_ia.length + z.kids_lab_ws.length;   // 放得下 mm_ia＋lab_ws，放不下 bot_lib
  const q = await KM.pack(items, { mid: 'P1' }, { total: lim, part: 5000 });
  ok(eqArr(q.skipped.map(x => x.key), ['kids_bot_lib']), '放不下 → 只丟最大的: ' + J(q.skipped.map(x => x.key)));
  ok(q.skipped[0].size === z.kids_bot_lib.length, 'skipped 帶壓縮後大小');
  ok(['ke_settings', 'kids_bot_lang', 'kids_gept_ui', 'kids_mm_ia', 'kids_lab_ws'].every(k => q.packed.includes(k)), '小的都還在');
  ok(q.size <= lim && q.parts.every(s => s.length <= 5000), '整包 size ≤ total、每段 ≤ part: ' + q.size + ' ≤ ' + lim);
  const q2 = await KM.pack(items, {}, { total: z.kids_mm_ia.length + 1000 });
  ok(eqArr(q2.skipped.map(x => x.key).sort(), ['kids_bot_lib', 'kids_lab_ws']) && q2.size <= z.kids_mm_ia.length + 1000, '更小 → 丟兩個最大的: ' + J(q2.skipped.map(x => x.key)));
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
  ok(await code(be.get('sub-1')) === 'migrate_none', '再 get 一次 → migrate_none（取完即刪）');
  await be.put('sub-1', p.parts); t += 31 * 60e3;
  ok(await code(be.get('sub-1')) === 'migrate_none', 'put 後 +31 分鐘 → migrate_none');
  ok(await code(be.put('sub-1', Array(12).fill('x'.repeat(API.PART_MAX)))) === 'too_large', '總量超過 1,000,000 → too_large');
  ok(await code(be.put('sub-1', ['x'.repeat(API.PART_MAX + 1)])) === 'bad_request', '段太長 → bad_request');
  ok(await code(be.put('sub-1', [])) === 'bad_request' && await code(be.put('sub-1', Array(API.PARTS_MAX + 1).fill('x'))) === 'bad_request' && await code(be.put('sub-1', [1])) === 'bad_request', '空的、超過 20 段、不是字串 → bad_request');
  ok(await code(be.put('', p.parts)) === 'expired', '沒有 sub → expired');
  await be.put('sub-A', p.parts);
  ok(await code(be.get('sub-B')) === 'migrate_none', '帳號 B 拿不到帳號 A 的');
  ok(await code(be.get('sub-A')) === 'ok', '帳號 B 試過之後帳號 A 還拿得到');
  await be.put('sub-A', ['{"v":1,"items":{}}']); await be.put('sub-A', p.parts);
  ok((await be.get('sub-A')).parts.join('') === p.parts.join(''), '同帳號再放一次＝覆蓋');
}

// ---------- 9. 轉址殼 mapUrl ----------
{
  const html = fs.readFileSync(path.join(root, 'migrate', 'redirect-shell.html'), 'utf8');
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
