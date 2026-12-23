// 📚 教科書版本 data/textbook-versions.js 單元測試：node test/textbook-versions.test.js
// 資料完整性（每個國一數學、英文單元三家都有標籤或明確標成沒列；跟 math/grade.js ver、data/textbook-g7.js versions 一致）、設定存讀、預設不指定、頁面接線
'use strict';
const path = require('path'), fs = require('fs');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('✗ ' + m); } };

const store = {}, events = [];
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
global.dispatchEvent = e => { events.push(e.type); };
global.Event = function (t) { this.type = t; };
const KV = require(path.join(root, 'data', 'textbook-versions.js'));
const reset = () => { Object.keys(store).forEach(k => delete store[k]); events.length = 0; };

// ---- 資料完整性 ----
const em = { books: ['j1', 'j2', 'j3'].flatMap(j => require(path.join(root, 'grades', j + '-math.js')).books) };
const mathIds = em.books.flatMap(b => b.units.map(u => u[0]));
const G7 = require(path.join(root, 'data', 'textbook-g7.js'));
const enIds = G7.UNITS.map(u => u.id);
ok(mathIds.length === 62 && enIds.length === 15, '國中數學 62 節（國一 25、國二 24、國三 13）、英文 15 單元 ' + mathIds.length + '/' + enIds.length);
const full = (subj, ids) => {
  const d = KV.get(subj);
  ok(Object.keys(d).sort().join() === ids.slice().sort().join(), subj + '：對照表的單元＝登記檔／UNITS 的單元，不多不少');
  ids.forEach(id => ['k', 'h', 'n'].forEach(v => {
    ok(d[id] && typeof d[id][v] === 'string', `${subj} ${id} ${v} 有標籤或明確標成沒列（''）`);
    const l = KV.label(subj, id, v);
    ok(l.indexOf(KV.PUB[v]) === 0 && (d[id][v] ? l.indexOf(d[id][v]) > 0 : l === KV.PUB[v] + '沒列（延伸）'), `${subj} ${id} ${v} 標籤 ${l}`);
  }));
};
full('math', mathIds); full('english', enIds);
// 自然（G7_SCIENCE_SPEC §3-3，照登記檔 41 節）、社會（G7_SOCIAL_SPEC §3-2，照登記檔 37 單元）
const units = f => require(path.join(root, 'grades', f)).books.flatMap(b => b.units.map(u => u[0]));
const sciIds = units('j1-science.js'), socIds = units('j1-social.js');
ok(sciIds.length === 41 && socIds.length === 37, '國一自然 41 節、社會 37 單元 ' + sciIds.length + '/' + socIds.length);
full('science', sciIds); full('social', socIds);
ok(KV.label('science', 'g7a3', 'h') === '翰林 2-1、2-2' && KV.label('science', 'g7a12', 'n') === '南一 3-1（推定）' && KV.label('science', 'g7a18', 'n') === '南一沒列（延伸）' && KV.label('science', 'g7b20', 'k') === '康軒 跨科', '自然：V(康軒, 翰林, 南一) 順序、推定放括號、沒列＝延伸');
ok(KV.label('social', 'g7ag1', 'k') === '康軒 第1課' && KV.label('social', 'g7ah1', 'n') === '南一 第1章（待核對）' && KV.label('social', 'g7ah0', 'h') === '翰林 導言', '社會：康軒課、翰林章、南一（只有七上地理核對過）');
ok(!(KV.EXT.science), '自然 EXT 先留空');
// 國文（JH_CHINESE_SPEC §1-3 三版重疊表，每列都要在；冊是版本專屬 → 標「別版也有這課」）
const ZH = KV.get('chinese'), zhIds = ['hl-g7a-u1', 'hl-g7a-u4', 'hl-g7a-u5', 'hl-g7a-u7', 'hl-g7b-u3', 'hl-g7b-u9', 'hl-g7b-u1', 'hl-g7a-u9', 'hl-g7b-u5', 'hl-g7b-u4', 'kh-g8a-u1', 'hl-g7b-u7', 'kh-g8a-u4', 'kh-g8a-u3', 'kh-g8a-u7', 'kh-g8a-u8', 'kh-g8a-u5', 'kh-g8b-u1', 'kh-g8b-u2', 'kh-g8b-u4', 'kh-g8b-u5', 'kh-g8b-u7', 'kh-g8b-z1', 'kh-g8b-z3'];
ok(Object.keys(ZH).sort().join() === zhIds.slice().sort().join(), '國文：§1-3 每一列都在（共用課兩個單元各一列）');
const ZC = require(path.join(root, 'chinese', 'jh', 'data', 'catalog.js'));
const zcIds = JSON.stringify(ZC);
zhIds.forEach(id => { ok(zcIds.indexOf('"' + id + '"') >= 0, '國文 ' + id + ' 在 catalog.js 裡'); ok(['k', 'h', 'n'].every(v => typeof ZH[id][v] === 'string') && ZH[id][KV.OWN.chinese(id)], '國文 ' + id + ' 三版都有值、自己那一版不是空的'); });
ok(ZH['hl-g7a-u4'].h === '1上 L4' && ZH['hl-g7a-u4'].k === '1上 L5' && ZH['hl-g7a-u4'].n === '1上 L8' && ZH['kh-g8a-u3'].h === '' && ZH['kh-g8b-z1'].k === '4下 自學一', '國文：V(康軒, 翰林, 南一) 順序沒放錯（論語、土芭樂、運動家）');
ok(KV.OWN.chinese('hl-g7a-u1') === 'h' && KV.OWN.chinese('kh-g8a-u1') === 'k' && KV.OWN.chinese('ny-g7a-u1') === 'n' && KV.OWN.chinese('x') === '', '國文單元屬於哪一版看 id 開頭');
ok(KV.label('chinese', 'hl-g7a-u5', 'h') === '康軒 1下 L4、南一 1下 L2 也有這課', '國文：選的就是這一版 → 列別版課次 ' + KV.label('chinese', 'hl-g7a-u5', 'h'));
ok(KV.label('chinese', 'hl-g7a-u5', 'k') === '康軒 1下 L4 也有這課' && KV.label('chinese', 'hl-g7a-u9', 'n') === '', '國文：選別版 → 標那一版課次；那一版沒有＝不標');
ok(KV.label('chinese', 'hl-g7a-u2', 'h') === '' && KV.label('chinese', 'hl-g7a-u1') === '' && KV.label('chinese', 'x', 'k') === '', '國文：不在重疊表、不指定、認不得＝不標');
ok(KV.label('math', 'g7a2', 'k') === '康軒 1-2' && KV.label('math', 'g7b12', 'h') === '翰林 第6章' && KV.label('math', 'g7b11', 'n') === '南一 5-1', '數學標籤長相（康軒 1-2）');
ok(KV.label('english', 'en-g7a-u3', 'k') === '康軒 L3（前半）' && KV.label('english', 'en-g7a-u4', 'k') === "康軒 L3（後半）｜Let's、受格代名詞：康軒沒列（延伸）" && /康軒沒列（延伸）$/.test(KV.label('english', 'en-g7b-u2', 'k')) && /康軒沒列（延伸）$/.test(KV.label('english', 'en-g7b-u3', 'k')), '英文：康軒 L3＝u3＋u4；康軒沒列的延伸部分標「康軒沒列（延伸）」');
ok(KV.label('english', 'en-g7b-u1', 'k') === '康軒 L1' && KV.label('english', 'en-g7b-u2', 'k').indexOf('康軒 L1（三單）') === 0, '英文：七下康軒 L1＝b-u1＋b-u2');
ok(KV.label('math', 'g5b1', 'k') === '' && KV.label('english', 'hanlin-5-u1', 'k') === '' && KV.label('nope', 'g7a1', 'k') === '', '國小單元、認不得的科＝不標');
// 跟引擎裡已有的對照一致（數學 BOOKS 第 4 欄 ver；英文 UNITS.versions kh/hl/ny）
const MG = require(path.join(root, 'math', 'grade.js'));
mathIds.forEach(id => { const v = MG.bookOf(id).ver, d = KV.get('math')[id]; ok(v && v.k === d.k && v.h === d.h && v.n === d.n, 'math ' + id + ' 跟 math/grade.js ver 一致 ' + JSON.stringify(v) + JSON.stringify(d)); });
G7.UNITS.forEach(u => { const d = KV.get('english')[u.id]; ok(u.versions.kh === d.k && u.versions.hl === d.h && u.versions.ny === d.n, 'english ' + u.id + ' 跟 textbook-g7.js versions 一致'); });

// ---- 設定：預設不指定、存讀、格式省位元組 ----
reset();
ok(KV.SUBJ.every(s => KV.chosen(s) === '') && KV.label('math', 'g7a1') === '', '預設一律不指定（沒有 ke_settings）→ 不顯示');
store.ke_settings = JSON.stringify({ rate: 1, subject: 'math', gview: 'J1' });
ok(KV.SUBJ.every(s => KV.chosen(s) === ''), '有 ke_settings 但沒 tbv＝不指定');
ok(KV.choose('math', 'k') && JSON.parse(store.ke_settings).tbv === '00k00' && events.join() === 'kids-versions-changed', '選數學康軒 → tbv "00k00"（5 字元）＋發事件');
const s1 = JSON.parse(store.ke_settings);
ok(s1.rate === 1 && s1.subject === 'math' && s1.gview === 'J1' && Object.keys(store).join() === 'ke_settings', '只改 ke_settings.tbv，其他設定照舊、不新增 key');
ok(KV.chosen('math') === 'k' && KV.label('math', 'g7a2') === '康軒 1-2' && KV.label('english', 'en-g7a-u1') === '', '讀回：數學康軒、英文仍不指定');
KV.choose('english', 'h'); KV.choose('chinese', 'n');
ok(JSON.parse(store.ke_settings).tbv === 'nhk00' && KV.chosen('english') === 'h' && KV.label('english', 'en-g7a-u1') === '翰林 U1', '多科：tbv "nhk00"');
KV.choose('math', 'zz');
ok(KV.chosen('math') === '' && JSON.parse(store.ke_settings).tbv === 'nh000', '亂給的版本＝不指定');
KV.choose('english', ''); KV.choose('chinese', '');
ok(!('tbv' in JSON.parse(store.ke_settings)), '全部改回不指定 → 不存 tbv（0 位元組）');
ok(KV.choose('nope', 'k') === false, '認不得的科不寫');
store.ke_settings = JSON.stringify({ tbv: 'x?k' }); ok(KV.chosen('chinese') === '' && KV.chosen('english') === '' && KV.chosen('math') === 'k' && KV.chosen('social') === '', '壞掉／太短的 tbv 不報錯，認不得的字當不指定');
store.ke_settings = 'not json'; ok(KV.chosen('math') === '' && KV.choose('math', 'n') && KV.chosen('math') === 'n', 'ke_settings 壞掉不報錯、照樣能存');

// ---- 家長卡 ----
reset(); KV.choose('math', 'k');
const h = KV.parentHtml();
ok(/id="pg-tbv"/.test(h) && (h.match(/data-tbv="/g) || []).length === 20 && /data-tbv="math:k" aria-pressed="true"/.test(h) && /data-tbv="english:" aria-pressed="true"/.test(h), '家長卡：5 科 × 4 鈕（不指定／康軒／翰林／南一），目前選的打勾');

// ---- 接線（只讀原始碼） ----
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const idx = rd('index.html'), app = rd('app.js'), sj = rd('subjects.js');
ok(idx.indexOf('src="data/textbook-versions.js"') > 0 && idx.indexOf('src="data/textbook-versions.js"') < idx.indexOf('src="subjects.js"'), 'index.html 在 subjects.js 前載入 textbook-versions.js');
ok(/\['subject', 'gview', 'gtrack', 'tbn', 'tbv'\]/.test(app), 'app.js saveSettings 不蓋掉 tbv／tbn');
ok(/KidsVersions\.parentHtml\(\)/.test(app) && /KidsVersions\.bindParent\(app, render\)/.test(app), 'app.js 家長區「範圍與上鎖」放版本卡');
ok(/V\.label\(k,/.test(sj) && /kids-versions-changed/.test(sj), 'subjects.js 單元標題掛版本標籤、聽 kids-versions-changed 重畫');
const syncJs = rd('sync.js');
ok(/tbv: 'ke_settings'/.test(syncJs) && /filter\(k => k !== PG_KEYS\.tbv\)/.test(syncJs), 'sync.js：ke_settings 經 pg 讀寫（只認 tbv／tbn），但不進 WATCH（語速、科目改了不觸發同步）');

// ---- 同步（2026-12-04）：tbv＋tbn ⇄ pg v 群組 'Xb'，次數多的那台勝 ----
const SM = require(path.join(root, 'syncmerge.js'));
reset(); store.ke_settings = JSON.stringify({ rate: 1 });
KV.choose('chinese', 'h'); KV.choose('chinese', 'k'); KV.choose('english', 'k');   // 國文改兩次（翰林→康軒）
const son = JSON.parse(store.ke_settings);
ok(son.tbv === 'kk000' && son.tbn.join() === '2,1,0,0,0', '每科記改過幾次：國文 2、英語 1 ' + JSON.stringify(son));
const pgA = SM.pgFromLocal({ tbv: son });
ok(/^Xb=/.test(pgA.v) && SM.bytes(pgA.v) <= 14, 'pg v 群組 Xb ' + pgA.v + '（' + SM.bytes(pgA.v) + ' B）');
ok(SM.pgFromLocal({ tbv: { rate: 1 } }).v === undefined && !('tbv' in SM.pgApply(SM.pgFromLocal({}), { tbv: { rate: 1 } })), '沒選過版本＝文件 0 B、不寫本機');
// 另一台（新 iPad）：沒選過 → 收到後一樣、其他設定不動
const b1 = SM.pgApply(SM.mergePg(SM.pgFromLocal({ tbv: { rate: 2 } }), pgA), { tbv: { rate: 2 } }).tbv;
ok(b1 && b1.tbv === 'kk000' && b1.tbn.join() === '2,1,0,0,0' && b1.rate === 2, '新裝置同步後拿到國文康軒、英語康軒，語速照自己的 ' + JSON.stringify(b1));
// 舊的那台國文只改過 1 次（翰林）→ 合併後次數多的（康軒）勝；不指定（改回 0）也會傳過去
const old = SM.pgFromLocal({ tbv: { tbv: 'h0000', tbn: [1, 0, 0, 0, 0] } }), m = SM.mergePg(old, pgA);
ok(SM.pgApply(m, { tbv: { tbv: 'h0000', tbn: [1, 0, 0, 0, 0] } }).tbv.tbv === 'kk000' && !('tbv' in SM.pgApply(m, { tbv: son })), '次數多的勝（翰林 1 次 vs 康軒 2 次 → 康軒）；本機已是最新不重寫');
const off = SM.pgFromLocal({ tbv: { tbn: [3, 1, 0, 0, 0] } });
const offB = SM.pgApply(SM.mergePg(off, pgA), { tbv: son }).tbv;
ok(offB.tbv === '0k000' && offB.tbn.join() === '3,1,0,0,0', '國文改回不指定（次數 3）蓋過康軒（次數 2），英語照舊 ' + JSON.stringify(offB));
ok(!('tbv' in SM.pgApply(SM.pgFromLocal({ tbv: { tbn: [3, 2, 0, 0, 0] } }), { tbv: son }).tbv), '全部改回不指定 → 不存 tbv');
ok(SM.pgApply(SM.pgFromLocal({ tbv: { tbv: 'nnnnn', tbn: [322, 322, 322, 322, 322] } }), {}).tbv.tbv === 'nnnnn', '格子上限 322 次×4＋南一仍放得下');
const OLD = require(path.join(root, 'test', 'fixtures', 'syncmerge-old-1203b.js'));
ok(SM.pgApply(OLD.mergePg({ f: 'C=1' }, pgA), {}).tbv.tbv === 'kk000', '舊版裝置合併過一輪 Xb 還在');

console.log(`textbook-versions: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
