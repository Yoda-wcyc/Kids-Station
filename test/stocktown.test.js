// test/stocktown.test.js — 🏙️ 股票小鎮（finance/sim-stock.js 引擎＋頁面）檢查。node test/stocktown.test.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), F = path.join(root, 'finance');
const S = require(path.join(F, 'sim-stock.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const ids = S.CO.map(c => c.id);

// 資料：≥4 家虛構公司、產業不同；新聞只指到存在的公司；雜訊只動心情、不動賺錢力
ok(S.CO.length >= 4 && new Set(S.CO.map(c => c.kind)).size === S.CO.length, '≥4 companies, all different industries');
ok(S.EV.every(e => Object.keys(e.pw || {}).concat(Object.keys(e.md || {})).every(k => k === '*' || ids.includes(k))), 'events only touch known companies');
ok(S.EV.filter(e => !e.real).every(e => !e.pw && e.md) && S.EV.filter(e => e.real).every(e => e.pw && !e.md), 'noise = mood only, real = earning power only');
ok(S.EV.filter(e => !e.real).length >= 3 && S.EV.filter(e => e.real).length >= 7 && new Set(S.EV.map(e => e.id)).size === S.EV.length, 'enough unique real/noise events');

// 固定種子可重現；不同種子不同
const a = S.replay(12345, 100, []), b = S.replay(12345, 100, []), c = S.replay(54321, 100, []);
ok(JSON.stringify(a.st.hist) === JSON.stringify(b.st.hist) && a.st.deck.join() === b.st.deck.join(), 'same seed → same game');
ok(JSON.stringify(a.st.hist) !== JSON.stringify(c.st.hist), 'different seed → different game');
const r1 = S.rng(7), r2 = S.rng(7); ok([1, 2, 3, 4, 5].every(() => r1() === r2()), 'rng reproducible');

// 每局：10 週、10 則新聞（7 真＋3 雜訊、不重複）；價格永遠是 ≥1 的整數
let minPx = Infinity, decksOk = true, lenOk = true;
for (let s = 1; s <= 3000; s++) {
  const { st } = S.replay(s * 2654435761 >>> 0, 50, []);
  if (st.deck.length !== S.WEEKS || new Set(st.deck).size !== S.WEEKS || st.deck.filter(id => !S.EVENT[id].real).length !== 3) decksOk = false;
  ids.forEach(k => { if (st.hist[k].length !== S.WEEKS + 1) lenOk = false; st.hist[k].forEach(p => { if (!Number.isInteger(p)) minPx = -1; minPx = Math.min(minPx, p); }); });
}
ok(decksOk, 'every game: 10 unique events, exactly 3 noise');
ok(lenOk, 'price history = 11 points (start + 10 weeks)');
ok(minPx >= 1, 'prices are integers ≥ 1 (never 0 or negative), min=' + minPx);
// 極端：心情、賺錢力一直被打也不會負
{ const st = S.init(1, 10); st.pw.ice = 0.0001; st.md.ice = 0.5; S.next(st); ok(st.px.ice >= 1, 'price floor 1 even when earning power ~0'); }

// 不能透支、不能放空、每週最多 3 次
{
  const st = S.init(99, 10);   // 100 小鎮幣
  const p = st.px.toy;
  ok(!S.trade(st, 'toy', Math.floor(100 / p) + 1).ok, 'buy more than cash → rejected');
  ok(!S.trade(st, 'ice', -1).ok, 'sell shares you do not have → rejected (no short)');
  ok(!S.trade(st, 'nope', 1).ok && !S.trade(st, 'ice', 1.5).ok && !S.trade(st, 'ice', 0).ok, 'bad company / non-integer / zero → rejected');
  const n = Math.floor((100 - 1) / st.px.pen);
  ok(S.trade(st, 'pen', n).ok && st.cash === 100 - n * st.px.pen - 1 && st.cash >= 0, 'buy exactly what you can afford incl. fee');
  ok(S.trade(st, 'pen', -1).ok && S.trade(st, 'pen', -1).ok && !S.trade(st, 'pen', -1).ok, 'max 3 trades per week');
}
// 亂玩的機器人 2000 局：現金、持股永遠 ≥0，總值 ≥0
{
  let bad = 0;
  for (let s = 1; s <= 2000; s++) {
    const R = S.rng(s ^ 0xabc), st = S.init(s, 10 * (1 + (s % 10)));
    while (!st.done) {
      for (let k = 0; k < 5; k++) S.trade(st, ids[Math.floor(R() * 4)], (R() < .5 ? -1 : 1) * (1 + Math.floor(R() * 40)));
      if (st.cash < 0 || ids.some(c => st.sh[c] < 0)) bad++;
      S.next(st);
    }
    if (st.cash < 0 || S.value(st) < 0) bad++;
  }
  ok(bad === 0, 'random trader: cash/shares/value never negative (' + bad + ')');
}

// 結算：floor(總值÷10)＋徽章×5，最少 0、最多投入×2；replay＝邊玩邊算；不合規則的步驟當作沒做
{
  const none = S.replay(42, 60, []);
  ok(none.res.payout === 60 && none.res.badges.length === 0 && none.res.value === 600, 'do nothing → get stake back exactly, no badges');
  let maxOk = true, formulaOk = true;
  for (let s = 1; s <= 500; s++) {
    const stake = 10 * (1 + s % 10), st = S.init(s, stake);
    const moves = []; ids.forEach(c => moves.push({ w: 1, c, q: Math.floor(stake * 10 / 4 / st.px[c] * 0.9) || 1 }));
    const { res } = S.replay(s, stake, moves.slice(0, 3));
    const expect = Math.max(0, Math.min(stake * 2, Math.floor(res.value / 10) + 5 * res.badges.length));
    if (res.payout !== expect) formulaOk = false;
    if (res.payout < 0 || res.payout > stake * 2) maxOk = false;
  }
  ok(formulaOk, 'payout = clamp(floor(value/10) + 5×badges, 0, 2×stake)');
  ok(maxOk, 'payout within [0, 2×stake]');
  // 邊玩邊算 vs replay
  const st = S.init(777, 100);
  S.trade(st, 'ice', 5); S.trade(st, 'pen', 10); S.next(st); S.trade(st, 'toy', 3); S.trade(st, 'ice', -2); while (!st.done) S.next(st);
  const rp = S.replay(777, 100, st.moves.concat([{ w: 3, c: 'ice', q: 999 }, { w: 1, c: 'xx', q: 1 }, null, { w: 2, c: 'pen', q: -500 }]));
  ok(JSON.stringify(rp.res) === JSON.stringify(S.settle(st)), 'replay(seed, moves) = live play; invalid moves ignored');
  ok(!S.trade(st, 'ice', 1).ok, 'no trading after week 10');
  let thrown = 0; [5, 0, 110, 15, -10, 10.5, '50'].forEach(x => { try { S.init(1, x); } catch (e) { thrown++; } });
  ok(thrown === 7 && S.okStake(10) && S.okStake(100), 'stake must be 10～100 in steps of 10');
}
// 徽章：分散＋抱得住；追雜訊拿不到「不追消息」
{
  let spreadHold = 0, calmChase = 0, N = 300, sumHold = 0, sumChase = 0, sumStake = 0;
  for (let s = 1; s <= N; s++) {
    const st0 = S.init(s, 100), buy = ids.map(c => ({ w: 1, c, q: Math.floor(1000 / 4 / st0.px[c]) - 1 }));
    const hold = S.replay(s, 100, buy.slice(0, 3).concat([{ w: 2, c: 'pen', q: Math.floor(200 / st0.px.pen) }]));
    if (hold.res.badges.includes('spread') && hold.res.badges.includes('hold')) spreadHold++;
    sumHold += hold.res.payout; sumStake += 100;
    // 追消息：每週看到雜訊就跟著買賣被點名的公司
    const ch = S.init(s, 100);
    while (!ch.done) { const e = S.newsAt(ch, ch.week); if (e && !e.real) { const c = Object.keys(e.md)[0] === '*' ? 'toy' : Object.keys(e.md)[0], up = (e.md[c] || e.md['*']) > 0; if (up) S.trade(ch, c, Math.max(1, Math.floor(ch.cash / ch.px[c]) - 1)); else S.trade(ch, c, -ch.sh[c] || 0); } else if (ch.week === 1) S.trade(ch, 'ice', 10); S.next(ch); }
    const cr = S.settle(ch); if (cr.badges.includes('calm')) calmChase++; sumChase += cr.payout;
  }
  ok(spreadHold === N, 'buy 3-4 companies week 1 and hold → spread + hold badges every time (' + spreadHold + '/' + N + ')');
  ok(calmChase === 0, 'chasing noise news never gets the calm badge');
  ok(sumHold / N > sumStake / N, 'diversify & hold: average payout > stake (' + (sumHold / N).toFixed(1) + ')');
  ok(sumHold > sumChase, 'diversify & hold beats chasing rumours on average (' + (sumHold / N).toFixed(1) + ' vs ' + (sumChase / N).toFixed(1) + ')');
}

// 頁面
const html = fs.readFileSync(path.join(F, 'stocktown.html'), 'utf8'), js = fs.readFileSync(path.join(F, 'stocktown.js'), 'utf8'), eng = fs.readFileSync(path.join(F, 'sim-stock.js'), 'utf8');
ok(/<script src="\.\.\/nocopy\.js(\?v=\w+)?"><\/script>/.test(html.slice(0, html.indexOf('</head>'))), 'stocktown.html loads ../nocopy.js in <head>');
ok(/prefers-reduced-motion:reduce/.test(html), 'reduced-motion turns animations off');
ok(/可能賺也可能賠/.test(html) && /練習模式/.test(js + html) && /不是真的錢/.test(html), 'page says 可能賺也可能賠 / 練習模式 / 不是真的錢');
ok(!/排行|排名|名次|leaderboard|rank/i.test(html + js + eng), 'no leaderboard / ranking');
ok(!/台積電|鴻海|聯發科|蘋果|特斯拉|輝達|麥當勞|樂高|大盤|加權指數|道瓊|那斯達克|S&P|Apple|Tesla|Nvidia|LEGO/i.test(html + js + eng), 'no real companies, brands or indices');
ok(!/捐/.test(html + js + eng), 'no 捐 wording');
ok(/simStart/.test(js) && /simEnd/.test(js) && /event_id/.test(js), 'bank layer: simStart / simEnd with event_id');
console.log('stocktown: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
