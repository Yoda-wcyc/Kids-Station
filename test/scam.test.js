// test/scam.test.js — 🕵️ 防詐小偵探（finance/scam.*）題庫與出題檢查。node test/scam.test.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const F = path.join(__dirname, '..', 'finance');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const S = require(path.join(F, 'scam.js'));
const raw = readN(path.join(F, 'scam-data.js'));
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(raw, ctx);
const all = ctx.window.SCAM_CASES;

// 題庫格式、d 排序、每題有正解與說明、紅旗 2～3 個、安全約三成
const e = S.check(all);
ok(!e.length, 'data check: ' + e.join('；'));
ok(all.length >= 30, '≥30 cases (' + all.length + ')');
ok(all.every((c, i) => !i || c.d >= all[i - 1].d), 'sorted by d');
ok(all.every(c => typeof c.scam === 'boolean' && c.why.length >= 15), 'every case has answer + explanation');
// 畫面需要的五種情境都有
['sms', 'chat', 'popup', 'game', 'call'].forEach(k => ok(all.some(c => c.k === k), 'has kind ' + k));
// 沒有真的電話號碼、網址、品牌、遊戲名
const text = JSON.stringify(all.map(c => [c.from, c.m, c.why]));
ok(!/https?:|www\.|\.(com|net|org|tw|io)\b|@\w/i.test(text), 'no url-like strings');
// 唯一例外：結算畫面那句「打 165 反詐騙專線」裡獨立的 165；其他號碼、別處的 165 照擋
const hasPhone = t => /\d{5,}|\d{2,4}[-－ ]\d{3,4}|09\d\d|165|110|119/.test(t.replace(/(^|\D)打 165 反詐騙專線(?!\d)/g, '$1打反詐騙專線'));
ok(!hasPhone(text), 'no phone-number-like digits or hotline numbers in cases');
ok(S.HOTLINE.includes('不確定就先問家長，或打 165 反詐騙專線') && !hasPhone(S.HOTLINE), 'end-screen 165 line exists and passes the phone check');
ok(['0912345678', '02-1234-5678', '請打165', '打 165 反詐騙專線，或打 0912345678', '打 1650 反詐騙專線', '打 165 反詐騙專線 110'].every(hasPhone), 'phone check still blocks other numbers / 165 out of context');
ok(!/LINE|Facebook|臉書|IG|Instagram|YouTube|Google|Apple|蘋果|Roblox|Minecraft|麥塊|寶可夢|Pokemon|Fortnite|Steam|任天堂|Nintendo|Switch|PlayStation|蝦皮|露天|momo|7-?11|全家|萊爾富|抖音|TikTok|街口|中華電信|台灣大哥大|遠傳|傳說對決|楓之谷|天堂/i.test(text), 'no real brands or games');
// 一回合：10 則、3 安全 7 詐騙、由易到難、不重複；多抽幾次都成立
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let t = 0; t < 200; t++) {
  const r = S.pickRound(all, rnd);
  const good = r.length === 10 && r.filter(c => !c.scam).length === 3 && r.every((c, i) => !i || c.d >= r[i - 1].d) && new Set(r.map(c => c.id)).size === 10;
  if (!good) { ok(false, 'pickRound round ' + t); break; }
  if (t === 199) ok(true, 'pickRound 200 rounds: 10, 3 safe, easy→hard, unique');
}
// 每個紅旗代碼都有用到、都有說明
Object.keys(S.FLAGS).forEach(k => ok(all.some(c => S.flagsOf(c).includes(k)), 'flag used: ' + k));
// 回饋一律帶到「先問家長」；學習幣送 finance:detective
const js = readN(path.join(F, 'scam.js'));
ok(/先問家長/.test(S.ASK) && /'<p>' \+ esc\(c\.why\) \+ '<\/p><p class="fs-ask">' \+ ASK/.test(js), 'feedback shows ASK');
ok(/越來越好認。'\) \+ '<\/p><p class="fs-ask">' \+ HOTLINE/.test(js), 'end screen shows HOTLINE (先問家長＋165)');
ok(/type: 'practice_round', item: 'finance:detective'/.test(js) && /try \{ if \(root\.KidsCoins\)/.test(js), 'coins: one practice_round finance:detective, wrapped in try');
// check 抓得到壞資料
const bad = JSON.parse(JSON.stringify(all)); bad[0].d = 3; bad[3].why = ''; bad[4].m = [['沒事', ['怪怪的', 'pay']]];
const be = S.check(bad);
ok(be.some(m => /由易到難/.test(m)) && be.some(m => /why/.test(m)) && be.some(m => /不能有紅旗/.test(m)), 'check catches bad order / missing why / flag in safe');
// 頁面：<head> 載 ../nocopy.js；不碰 finance/index.html 的入口
const h = readN(path.join(F, 'scam.html'));
ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(h.slice(0, h.indexOf('</head>'))), 'scam.html loads ../nocopy.js in <head>');
ok(/kids-coins\.js/.test(h) && /scam-data\.js/.test(h) && /scam\.js/.test(h), 'scam.html loads coins, data, engine');
console.log('scam: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
