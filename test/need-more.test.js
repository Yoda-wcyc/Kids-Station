// 12-11b：node test/need-more.test.js
//   地理、閱讀、歷史、聽力四列也有 need()（以前家長頁、首頁清單、學習島卡片都只寫「0/1」）：只描述現有的完成標準，標準不變
//   地理＝照 nextGeo 那一組（第一個還沒過關、沒做過 2 次的組）；歷史＝照 nextComic 那一話；閱讀＝答對 7 成（＝reading-core PASS）；聽力＝再聽幾題
'use strict';
const path = require('path'), root = path.join(__dirname, '..');
const SM = require(path.join(root, 'syncmerge.js')), KC = require(path.join(root, 'completion.js')), ZR = require(path.join(root, 'chinese', 'reading-core.js'));
global.window = global.window || {}; window.KESyncMerge = SM; window.KidsCompletion = KC;   // 單元名稱：瀏覽器裡 completion.js 掛在 window
const KD = require(path.join(root, 'kids-daily.js'))._core;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL need-more:', m); } };
const GU = KC.GEO_UNITS, day = '261211', dayOf = SM.ddDay, G = KD.goalOn({}, day);
const rows = (D, g, ln, full) => KD.checkDay(D || {}, 0, g || G, full || null, day, 'G5', ln == null ? 0 : ln).rows;
const row = (key, o) => { o = o || {}; const r = rows(o.D, o.g, o.ln, o.full).find(x => x.key === key); if (r && o.href) r.href = o.href; return r; };
const geoRow = (geo, o) => row('g', Object.assign({ href: KD.nextGeo(geo, GU, {}, day, dayOf) }, o));

// 地理：寫出 nextGeo 那一組（＝清單連過去的那一組）
ok(KD.need(geoRow({})) === '做完〈方位〉練習第 1 組（10 題）', '沒做過：' + KD.need(geoRow({})));
ok(KD.need(geoRow({ m1p1: 90 })) === '做完〈方位〉練習第 2 組（10 題）', 'm1 第 1 組過關 → 第 2 組：' + KD.need(geoRow({ m1p1: 90 })));
ok(KD.need(geoRow({ m1p1: 90, m1p2: 80, m1p3: 85 })) === '做完〈方位〉單元測驗（10 題）', '練習都過關 → 單元測驗');
const ord = {}; GU.slice(0, 4).forEach(([u]) => ['p1', 'p2', 'p3', 't'].forEach(s => { ord[u + s] = 90; }));
ok(KD.need(geoRow(ord)) === '做完〈比例尺〉練習第 1 組（10 題）', '前 4 單元都過關 → 比例尺（12-08a 排最後）：' + KD.need(geoRow(ord)));
const today = KD.nextGeo({ m1p1: 70 }, GU, { 'm1-p03': { c: 0, w: 1, t: Date.now(), u: Date.now() } }, SM.ddDay(Date.now()), dayOf);
ok(KD.need(row('g', { href: today })) === '做完〈方位〉練習第 2 組（10 題）', '今天做過沒過關的第 1 組 → 寫第 2 組（同 nextGeo）');
ok(GU.every(([u, nm]) => ['p1', 'p2', 'p3', 't'].every(s => { const g = Object.assign({}, (() => { const a = {}; GU.forEach(([x]) => ['p1', 'p2', 'p3', 't'].forEach(y => { a[x + y] = 90; })); return a; })()); delete g[u + s];
  return KD.need(geoRow(g)) === `做完〈${nm}〉${s === 't' ? '單元測驗' : '練習第 ' + s.charAt(1) + ' 組'}（10 題）`; })), '72 組每一組：need 寫的＝連結那一組');
ok(KD.need(row('g')) === '做完 1 組地理練習或單元測驗（10 題，分數不限；挑還沒考到 80 分、也還沒做過 2 次的組）', '沒有入口（過去的日子、預設連結）：通用句子＝實際打勾條件（12-11e：開始時還沒做完的組，分數不限）');
ok(KD.need(geoRow({}, { g: Object.assign(G.slice(), { 8: 2 }) })) === '再做完 2 組地理（每組 10 題），下一組：〈方位〉練習第 1 組', '目標 2 組');
ok(KD.need(geoRow({}, { D: { w: [1, 1] } })) === '', '做了 1 組＝打勾、沒有還要');
const full = row('g', { full: { g: true } });
ok(full.done && KD.need(full) === '', '全部學會了：沒有還要');

// 歷史：寫出 nextComic 那一話
const hc = c => row('h', { href: KD.nextComic(c, {}) });
ok(KD.need(hc({})) === '看完第 1 冊第 1 話漫畫，做完後面的測驗', '沒看過：' + KD.need(hc({})));
ok(KD.need(hc({ next: 'v2e3', seen: { v1e1: 1 } })) === '看完第 2 冊第 3 話漫畫，做完後面的測驗', 'kids_comic.next＝v2e3');
ok(KD.need(row('h')) === '看完 1 話漫畫，做完後面的測驗', '沒有入口：通用句子');
ok(KD.need(row('h', { g: Object.assign(G.slice(), { 7: 3 }), D: { v: [1, 1] }, href: 'comics/v1e2.html' })) === '再看完 2 話漫畫，每話都做完後面的測驗（下一話：第 1 冊第 2 話）', '目標 3 話、做了 1 話');
ok(KD.need(row('h', { D: { v: [1, 1] } })) === '', '做了 1 話＝打勾');

// 閱讀：答對 7 成＝reading-core PASS
const r1 = row('r');
ok(ZR.PASS === 70 && KD.need(r1) === `讀完 ${r1.left} 篇沒完成過的閱讀文章或成語故事（題目對 7 成以上、問答題都要寫才算）`, '閱讀：' + KD.need(r1) + '（PASS ' + ZR.PASS + '）');
ok(KD.need(KD.checkDay({}, 5, G, null, day, 'G5', 0).rows.find(x => x.key === 'r')) === '', '讀夠了＝打勾');

// 聽力：再聽幾題
const L = row('L', { ln: 5 });
ok(L.goal === 20 && KD.need(L) === '再聽 15 題（答錯也算，同一題今天只算 1 次）', '聽力 5/20：' + KD.need(L));
ok(KD.need(row('L', { ln: 20 })) === '', '聽力 20/20＝打勾');

// 標準不變：need 只是字，打勾與否、left 照 checkDay
ok(rows({}).filter(r => /^[ghrL]$/.test(r.key)).every(r => !r.done && KD.need(r)), '四列沒做：都有還要');
ok(['e', 'm', 'b'].every(k => { const r = rows({}).find(x => x.key === k); return !r || !r.subs || KD.need(r) === r.subs.filter(s => !s.done).map(s => s.name + ' ' + s.left + ' 題').join('、'); }), '英文、數學照舊（子目標）');
ok(KD.need(rows({}, null, 0).find(x => x.key === 'b')) === '', '英文閱讀不在這次範圍：空字串');

// 家長頁「今天」那一行（view 給 nx＝今天的地理、歷史入口）；昨天那一行照舊
let dd = {}; const T0 = Date.UTC(2026, 11, 11, 4), T1 = T0 - 864e5;
[T0, T1].forEach(t => { dd = SM.ddAdd(dd, 'x', t, 'e', true); });
const V = KD.view({ dd, ev: {}, today: day, dg: {}, done: {}, step: {}, main: 'G5', dayOf, nx: { g: 'geo/unit.html?u=m2&tab=prac&set=p3', h: 'comics/v3e4.html' } });
const vt = V.rows.find(r => r.day === day), vy = V.rows.find(r => r.day === '261210');
ok(vt && /地理 0\/1（還要：做完〈比例尺〉練習第 3 組（10 題））/.test(vt.check) && /歷史 0\/1（還要：看完第 3 冊第 4 話漫畫，做完後面的測驗）/.test(vt.check)
  && /閱讀 未完成（還要：讀完 \d 篇沒完成過的/.test(vt.check), '今天那一行：' + (vt && vt.check));
ok(vy && !/還要/.test(vy.check) && /地理 0\/1(、|$)/.test(vy.check), '昨天照舊：' + (vy && vy.check));
const V0 = KD.view({ dd, ev: {}, today: day, dg: {}, done: {}, step: {}, main: 'G5', dayOf });
ok(/地理 0\/1（還要：做完 1 組地理練習或單元測驗（10 題，分數不限；挑還沒考到 80 分、也還沒做過 2 次的組））/.test(V0.rows.find(r => r.day === day).check), '沒給 nx：通用句子');

console.log(`need-more: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
