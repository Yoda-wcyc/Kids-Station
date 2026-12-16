// test/boss.test.js — 🍋 小小老闆（finance/boss.js 純函式引擎）：固定種子重現、利潤計算、不能透支、檸檬過期、結算範圍、畫面規則。node test/boss.test.js
'use strict';
const fs = require('fs'), path = require('path');
const readN = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/\?v=[0-9a-f]+/g, '');   // 部署夾的檔案有 CRLF、子頁引用加了 ?v=：比對前先正規化（原始夾沒有這兩樣，結果一樣）
const root = path.join(__dirname, '..'), F = path.join(root, 'finance');
const B = require(path.join(F, 'boss.js'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };

// 1. 固定種子重現：同 seed 同天氣、同決定同結果；不同 seed 天氣不同
const mv = [{ l: 10, s: 2, c: 2, p: 20 }, { l: 5, s: 0, c: 0, p: 25 }, { l: 0, s: 0, c: 0, p: 15 }, { l: 12, s: 1, c: 1, p: 20 }, { l: 8, s: 1, c: 1, p: 30 }, { l: 10, s: 1, c: 1, p: 10 }, { l: 3, s: 0, c: 0, p: 20 }];
ok(JSON.stringify(B.forecast(42)) === JSON.stringify(B.forecast(42)) && JSON.stringify(B.run(42, mv)) === JSON.stringify(B.run(42, mv)), 'same seed → same weather and same result');
ok(new Set([1, 2, 3, 4, 5, 6, 7, 8].map(s => JSON.stringify(B.forecast(s)))).size === 8, 'different seeds → different weather');
ok(B.forecast(123).length === 7 && B.forecast(123).every(w => B.WX[w.fc] && B.WX[w.real] && w.jitter >= -2 && w.jitter <= 2), 'forecast: 7 days, valid weather, jitter −2..2');
{ let right = 0, n = 0; for (let s = 1; s <= 2000; s++) B.forecast(s).forEach(w => { n++; if (w.fc === w.real) right++; }); ok(right * 10 > n * 7.6 && right * 10 < n * 8.4, 'forecast right about 8 in 10 (' + right + '/' + n + ')'); }
{ const r1 = B.rng(7), r2 = B.rng(7); ok([1, 2, 3, 4, 5].every(() => r1() === r2()), 'rng reproducible'); }

// 2. 利潤計算：每天 利潤＝收入−成本、收入＝賣出×價格、錢箱＝開店錢＋每天利潤加總；賣出＝min(客人, 做得出來)
for (let s = 1; s <= 300; s++) {
  const r = B.run(s, mv); let cash = B.START, good = true;
  r.days.forEach((x, i) => {
    cash += x.profit;
    good = good && x.profit === x.revenue - x.cost && x.revenue === x.sold * x.price && x.cost === B.buyCost(x.buy) && x.cash === cash && x.sold === Math.min(x.want, x.ready) && x.want === B.demand(x.real, x.price, B.forecast(s)[i].jitter);
  });
  if (!good || r.cash !== cash || r.profit !== r.revenue - r.cost) { ok(false, 'profit math seed ' + s); break; }
  if (s === 300) ok(true, 'profit math 300 seeds');
}
// 手算一天：晴天、價格 20、jitter 0 → 30×60÷100＝18 人；準備 10 杯（5 顆檸檬、1 包糖、1 包杯子＝50+10+20＝80 元）→ 賣 10 杯＝200，利潤 120
{ const s = (() => { for (let k = 1; ; k++) { const w = B.forecast(k)[0]; if (w.real === 'sun' && w.jitter === 0) return k; } })();
  const x = B.run(s, [{ l: 5, s: 1, c: 1, p: 20 }]).days[0];
  ok(x.want === 18 && x.ready === 10 && x.sold === 10 && x.cost === 80 && x.revenue === 200 && x.profit === 120 && x.cash === B.START + 120, 'hand-checked sunny day: 18 want, 10 sold, profit 120'); }
ok(B.demand('sun', 10, 0) === 30 && B.demand('sun', 30, 0) === 6 && B.demand('rain', 20, 0) === 4 && B.demand('cloud', 25, 0) === 7 && B.demand('rain', 30, -2) === 1, 'demand: price 10 all, 30 → 2 in 10, integers');
// 賣得多不一定賺得多：晴天 10 元賣最多、賺最少
{ const prof = p => B.demand('sun', p, 0) * (p - B.CUP_COST); ok(B.demand('sun', 10, 0) > B.demand('sun', 20, 0) && prof(10) < prof(20) && prof(30) < prof(20), 'sell more ≠ earn more (price 10 vs 20 vs 30)'); }

// 3. 不能透支：亂按 2000 局，錢箱永遠 ≥ 0；錢不夠的那天當作沒進貨；結算 0～投入 2 倍
{ let bad = 0, sawBad = false; const r = B.rng(99);
  for (let g = 0; g < 2000; g++) {
    const moves = Array.from({ length: 7 }, () => ({ l: Math.floor(r() * 80) - 10, s: Math.floor(r() * 60), c: Math.floor(r() * 60), p: [5, 10, 15, 20, 25, 30, 35, 'x'][Math.floor(r() * 8)] }));
    const res = B.run(g, moves);
    res.days.forEach(x => { if (x.cash < 0 || x.cash - x.revenue < 0) bad++; if (x.bad) { sawBad = true; if (x.cost !== 0 || x.buy.l + x.buy.s + x.buy.c !== 0) bad++; } if (!B.PRICES.includes(x.price)) bad++; });
    const st = 10 * (1 + (g % 10)), p = B.payout(st, res.cash); if (p < 0 || p > st * 2 || !Number.isInteger(p)) bad++;
  }
  ok(bad === 0 && sawBad, 'no overdraft over 2000 random games; over-budget day buys nothing; prices clamped; payout in [0, 2×stake]'); }
ok(B.clean({ l: 200, s: 0, c: 0, p: 20 }, 2000).l === B.BUY_MAX && B.clean({ l: 50, s: 50, c: 50, p: 20 }, 1000).bad && !B.clean({ l: 10, s: 1, c: 1, p: 20 }, 130).bad && B.clean({ l: 10, s: 1, c: 1, p: 20 }, 129).bad, 'clean: buy ≤ cash exactly (130 ok, 129 not), BUY_MAX cap');
ok(B.payout(100, 2000) === 100 && B.payout(100, 2860) === 143 && B.payout(100, 9999) === 200 && B.payout(100, 0) === 0 && B.payout(50, 1000) === 25 && B.payout(10, 2199) === 10, 'payout = floor(stake × cash ÷ 2000), 0..2×stake');
ok(B.stakeOk(10) && B.stakeOk(100) && !B.stakeOk(110) && !B.stakeOk(0) && !B.stakeOk(15) && !B.stakeOk(50.5), 'stake 10..100 step 10');

// 4. 材料過期：檸檬第 d 天買、第 d+1 天收攤還沒用完就丟；先用舊的；糖和杯子不會壞；最後一天剩的檸檬算用不到
{ // 第 1 天買 10 顆檸檬（20 杯）但沒有杯子 → 賣 0；第 2 天還能用（不丟）；第 2 天收攤丟掉 20 杯份
  const r = B.run(5, [{ l: 10, s: 0, c: 0, p: 20 }, { l: 0, s: 0, c: 0, p: 20 }, { l: 0, s: 0, c: 0, p: 20 }]);
  ok(r.days[0].sold === 0 && r.days[0].waste === 0 && r.days[0].left.l === 20 && r.days[1].waste === 20 && r.days[1].left.l === 0 && r.days[2].waste === 0, 'lemon bought day 1 thrown away end of day 2'); }
{ // 第 1 天 5 顆＋第 2 天 5 顆：第 2 天賣的先用第 1 天的 → 第 2 天收攤沒有丟；第 3 天收攤丟第 2 天剩的
  const s = (() => { for (let k = 1; ; k++) { const w = B.forecast(k); if (w[0].real === 'rain' && w[1].real !== 'rain') return k; } })();
  const r = B.run(s, [{ l: 5, s: 2, c: 2, p: 20 }, { l: 5, s: 0, c: 0, p: 20 }, { l: 0, s: 0, c: 0, p: 20 }]);
  const d1 = r.days[0], d2 = r.days[1], d3 = r.days[2], old = 10 - d1.sold, useOld = Math.min(old, d2.sold);
  ok(d1.waste === 0 && d2.waste === old - useOld && d3.waste === (10 - (d2.sold - useOld)) - d3.sold, 'FIFO: older lemons used first, each batch spoils after 2 days');
  ok(d3.left.s === 20 - d1.sold - d2.sold - d3.sold && d3.left.c === d3.left.s, 'sugar and cups never spoil'); }
{ const r = B.run(1, [{}, {}, {}, {}, {}, {}, { l: 3, s: 0, c: 0, p: 20 }]); ok(r.days[6].waste === 6 && r.waste === 6 && r.left.l === 0, 'last day: leftover lemons count as unused'); }
{ const r = B.run(1, [{ l: 20, s: 4, c: 4, p: 20 }]); ok(r.days[0].ready === 40 && B.run(1, [{ l: 20, s: 1, c: 4, p: 20 }]).days[0].ready === 10, 'ready = smallest of lemon / sugar / cups'); }

// 5. 星星、回饋白話（沒有 %）
{ const s = (() => { for (let k = 1; ; k++) { const w = B.forecast(k)[0]; if (w.real === 'rain') return k; } })();
  const x = B.run(s, [{ l: 25, s: 5, c: 5, p: 20 }]).days[0], f = B.feedback(x).join('');
  ok(/今天雨天，你準備了 50 杯，只賣出 \d+ 杯/.test(f), 'feedback: rainy day "準備了 50 杯只賣出 N 杯": ' + f); }
{ let allTxt = ''; for (let s = 1; s <= 200; s++) B.run(s, mv).days.forEach(x => { const f = B.feedback(x); if (!f.length) ok(false, 'empty feedback'); allTxt += f.join(''); }); ok(!/%|％|百分/.test(allTxt) && !/NaN|undefined/.test(allTxt), 'feedback has no percent / NaN'); }
{ const st = B.stars([{ fc: 'sun', buy: { l: 10 }, profit: 100, waste: 0 }, { fc: 'rain', buy: { l: 3 }, profit: 10, waste: 1 }], 30); ok(st.profit && st.waste && st.adjust, 'stars all on');
  const st2 = B.stars([{ fc: 'sun', buy: { l: 8 }, profit: -10, waste: 4 }, { fc: 'rain', buy: { l: 8 }, profit: -5, waste: 0 }], 30); ok(!st2.profit && !st2.waste && !st2.adjust, 'stars all off'); }

// 6. 經濟：好好玩小賺、亂囤貨小賠（500 局平均，投入 100 幣）
{ const need = (cups, left) => ({ l: Math.max(0, Math.ceil((cups - left.l) / 2)), s: Math.max(0, Math.ceil((cups - left.s) / 10)), c: Math.max(0, Math.ceil((cups - left.c) / 10)) });
  const play = (seed, f) => { const w = B.forecast(seed), mv2 = []; for (let d = 0; d < 7; d++) mv2.push(f(w[d].fc, B.run(seed, mv2).left)); return B.run(seed, mv2); };
  const avg = f => { let t = 0; for (let s = 1; s <= 500; s++) t += B.payout(100, play(s * 7919, f).cash); return Math.round(t / 500); };
  const smart = avg((fc, left) => Object.assign(need(B.demand(fc, 20, 0), left), { p: 20 })), hoard = avg(() => ({ l: 25, s: 5, c: 5, p: 10 }));
  console.log('  economy (stake 100, avg of 500): smart → ' + smart + ' coins, hoard at 10 元 → ' + hoard + ' coins');
  ok(smart > 110 && smart < 180 && hoard < 90, 'economy: smart play small gain, hoarding loses'); }

// 7. 頁面：載 nocopy、載 boss.js／boss.css、練習模式標示、「可能賺也可能賠」、不做排行榜、沒有百分率
{ const h = readN(path.join(F, 'boss.html')), js = readN(path.join(F, 'boss.js')), css = readN(path.join(F, 'boss.css'));
  ok(/<script src="\.\.\/nocopy\.js"><\/script>/.test(h.slice(0, h.indexOf('</head>'))) && /src="boss\.js"/.test(h) && /href="boss\.css"/.test(h), 'boss.html loads nocopy in head, boss.js, boss.css');
  ok(/練習模式（不扣真幣）/.test(h + js) && /做生意可能賺，也可能賠/.test(h), 'practice mode label and win-or-lose warning shown');
  ok(!/排行|排名|leaderboard/i.test(h + js), 'no leaderboard');
  ok(!/\d\s*%|％|百分/.test(h + js.replace(/'%"/g, '')), 'no percent shown to kids');
  ok(/prefers-reduced-motion:no-preference/.test(css) && !/animation/.test(css.replace(/@media \(prefers-reduced-motion:no-preference\)\{[\s\S]*?\n\}/, '')), 'animations only when reduced motion is off');
  ok(/simStart/.test(js) && /simEnd/.test(js) && /event_id/.test(js) && /root\.BossBackend \|\| DefaultBackend/.test(js), 'replaceable backend with simStart / simEnd + event_id'); }

console.log('boss: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
