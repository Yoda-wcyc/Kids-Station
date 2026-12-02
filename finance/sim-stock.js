/* finance/sim-stock.js — 🏙️ 股票小鎮 遊戲引擎（純函式，2026-12-02）。
   前端（stocktown.js）、Node 測試（test/stocktown.test.js）、以後 GAS simEnd 用同一份規則「用 seed＋moves 重跑」（FINANCE_SPEC §4-3）：
   後端不信前端報的結果，只收「每週做了哪些買賣」moves=[{w,c,q}]，用 replay() 算出 payout。
   規則（家長 12-02 定案）：一局 10 週、4 家虛構公司；每週一則新聞（真的影響公司賺錢的、跟賺錢無關的雜訊）；
   價格＝賺錢力 × 大家的心情，心情會慢慢回到正常 → 長期價格跟著賺錢力走；每 5 週賺錢的公司發股息；
   每週最多交易 3 次、每次手續費 1 小鎮幣；不能借錢、不能放空 → 總值最少 0；不跟別人比報酬，只發好習慣徽章。 */
(function (root) {
  'use strict';
  const WEEKS = 10, RATE = 10, FEE = 1, MAX_TRADES = 3, STAKE_MIN = 10, STAKE_MAX = 100, DIV_EVERY = 5, BADGE_BONUS = 5;
  // 全部虛構（不准真實公司、品牌、指數）；p＝開局的賺錢力（≈開局股價，小鎮幣）
  const CO = [
    { id: 'ice', icon: '🍦', name: '涼涼冰淇淋', kind: '冰淇淋店', biz: '在公園旁邊賣冰淇淋。天氣越熱，買冰的人越多；牛奶變貴，成本就變高。', p: 30 },
    { id: 'rain', icon: '☂️', name: '晴雨傘工廠', kind: '雨傘工廠', biz: '做雨傘和雨衣，賣給小鎮的商店。下雨、颱風的時候賣得最好。', p: 24 },
    { id: 'toy', icon: '🧸', name: '跳跳玩具', kind: '玩具公司', biz: '設計和製造玩具。做出大家喜歡的新玩具就會大賣；工廠停工就做不出來。', p: 40 },
    { id: 'pen', icon: '✏️', name: '小鉛筆文具', kind: '文具店', biz: '賣鉛筆、筆記本、書包。每天上學都要用，生意不大但很穩。', p: 20 }
  ];
  const IDS = CO.map(c => c.id);
  // 新聞：real＝真的會讓公司多賺／少賺（pw 改賺錢力）；noise＝跟公司賺錢無關，只讓大家的心情（md）亂跳，幾週就回來
  const EV = [
    { id: 'heat', real: 1, icon: '🔥', t: '熱浪來了！一整週都超過 35 度', pw: { ice: .12, rain: -.03 }, why: '天氣熱，冰淇淋真的賣比較多，公司真的多賺錢。' },
    { id: 'rainy', real: 1, icon: '🌧️', t: '連續下雨一整週', pw: { rain: .12, ice: -.06, toy: .03 }, why: '下雨天雨傘大賣；大家待在家，玩具也多賣一點；冰淇淋就冷清了。' },
    { id: 'hit', real: 1, icon: '🌀', t: '跳跳玩具的新玩具「旋轉小陀螺」爆紅', pw: { toy: .15 }, why: '新玩具大家搶著買，玩具公司真的多賺錢。' },
    { id: 'outage', real: 1, icon: '⚡', t: '玩具工廠停電三天，玩具做不出來', pw: { toy: -.1 }, why: '做不出玩具就賣不出去，這週真的少賺了。' },
    { id: 'school', real: 1, icon: '🏫', t: '開學季到了，大家都在買新文具', pw: { pen: .1 }, why: '開學要買筆和簿子，文具店真的多賺錢。' },
    { id: 'tablet', real: 1, icon: '📱', t: '小鎮學校改用平板寫作業，紙本簿子少用了', pw: { pen: -.08 }, why: '簿子用得少，文具店以後的生意會變小。' },
    { id: 'typhoon', real: 1, icon: '🌪️', t: '颱風來了，商店關門兩天', pw: { rain: .06, ice: -.06, toy: -.03, pen: -.03 }, why: '颱風天雨傘好賣，其他店關門少賺了兩天。' },
    { id: 'milk', real: 1, icon: '🥛', t: '牛奶變貴了，做冰淇淋的成本變高', pw: { ice: -.07 }, why: '成本變高，每賣一支冰淇淋賺得比較少。' },
    { id: 'holiday', real: 1, icon: '🎁', t: '兒童節快到了，大家準備禮物', pw: { toy: .08, pen: .03 }, why: '送禮的人多，玩具和文具都多賣一些。' },
    { id: 'autumn', real: 1, icon: '🍂', t: '天氣變涼，秋天來了', pw: { ice: -.05, rain: .03 }, why: '天氣涼，吃冰的人變少；秋雨多，雨傘多賣一點。' },
    { id: 'machine', real: 1, icon: '🏭', t: '晴雨傘工廠換了新機器，做雨傘更快更便宜', pw: { rain: .08 }, why: '成本變低、做得更多，工廠真的變得更會賺錢。' },
    { id: 'contest', real: 1, icon: '🖊️', t: '小鎮辦寫字比賽，大家買筆來練習', pw: { pen: .06 }, why: '買筆的人變多，文具店多賺一點。' },
    { id: 'rumor-ice', real: 0, icon: '📣', t: '網路傳言「冰淇淋店要關門了」，可是沒有人說得出是誰講的', md: { ice: -.18 }, why: '只是謠言，冰淇淋照樣在賣。價格跌是因為大家緊張，過幾週就回來了。' },
    { id: 'rumor-rain', real: 0, icon: '🗣️', t: '有人說「晴雨傘工廠要發大財了」，但是沒有任何證據', md: { rain: .18 }, why: '沒有證據的好消息，工廠賺錢的本事沒有變。追高買的人，後來價格掉回來就虧了。' },
    { id: 'panic', real: 0, icon: '😱', t: '大家都在賣！小鎮的股票一起跌', md: { '*': -.15 }, why: '公司賺錢的本事都沒變，只是大家一起緊張。跟著賣的人，就把便宜的股票賣掉了。' },
    { id: 'sing', real: 0, icon: '🎤', t: '跳跳玩具的老闆上電視唱歌，大家都在聊', md: { toy: .15 }, why: '老闆唱歌跟玩具賣多少沒有關係，熱鬧過去價格就回來了。' },
    { id: 'rainbow', real: 0, icon: '🌈', t: '天空出現雙彩虹，大家心情很好，股票一起漲', md: { '*': .1 }, why: '彩虹不會讓公司多賺錢，大家心情好而已。' },
    { id: 'cat', real: 0, icon: '🐱', t: '小鉛筆文具老闆家的貓生了五隻小貓', md: { pen: .12 }, why: '小貓很可愛，可是跟文具賣多少完全沒關係。' }
  ];
  const NOISE_PER_GAME = 3;

  // 可重現的亂數（mulberry32）：同一個 seed 永遠同一局
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  const priceOf = (pw, md) => Math.max(1, Math.round(pw * md));   // 價格最少 1，不會是 0 或負數

  function okStake(s) { return Number.isInteger(s) && s >= STAKE_MIN && s <= STAKE_MAX && s % 10 === 0; }

  // 開一局：seed 決定這局的 10 則新聞（7 則真的＋3 則雜訊）和每週公司本事的小變化
  function init(seed, stake) {
    if (!okStake(stake)) throw new Error('bad stake');
    const r = rng(seed);
    const real = shuffle(EV.filter(e => e.real), r).slice(0, WEEKS - NOISE_PER_GAME), noise = shuffle(EV.filter(e => !e.real), r).slice(0, NOISE_PER_GAME);
    const deck = shuffle(real.concat(noise), r).map(e => e.id);
    // 每週每家的本事小變化：-2%～+3.5%（平均 +0.75%，多數時候往上一點點）
    const drift = []; for (let w = 0; w < WEEKS; w++) { const d = {}; IDS.forEach(c => { d[c] = -0.02 + r() * 0.055; }); drift.push(d); }
    const st = { seed: seed >>> 0, stake, week: 1, cash: stake * RATE, sh: {}, pw: {}, md: {}, px: {}, hist: {}, pwDiv: {}, deck, drift, trades: 0, moves: [], held: [], divs: [], fees: 0, done: false };
    CO.forEach(c => { st.sh[c.id] = 0; st.pw[c.id] = c.p; st.md[c.id] = 1; st.px[c.id] = c.p; st.hist[c.id] = [c.p]; st.pwDiv[c.id] = c.p; });
    return st;
  }
  const value = st => st.cash + IDS.reduce((s, c) => s + st.sh[c] * st.px[c], 0);

  // 買（q>0）或賣（q<0）q 股；不合規則回 {ok:false, err}，什麼都不改
  function trade(st, c, q) {
    if (st.done || st.week > WEEKS) return { ok: false, err: 'over' };
    if (IDS.indexOf(c) < 0 || !Number.isInteger(q) || q === 0 || Math.abs(q) > 999) return { ok: false, err: 'bad' };
    if (st.trades >= MAX_TRADES) return { ok: false, err: 'max_trades' };
    if (q > 0 && q * st.px[c] + FEE > st.cash) return { ok: false, err: 'no_cash' };   // 不能借錢
    if (q < 0 && -q > st.sh[c]) return { ok: false, err: 'no_shares' };               // 不能放空
    st.cash += -q * st.px[c] - FEE; st.sh[c] += q; st.trades++; st.fees += FEE;
    st.moves.push({ w: st.week, c, q });
    return { ok: true };
  }

  // 這週結束 → 下一週：記持股、心情回正常一點、抽新聞、公司本事變化、算新價格、每 5 週發股息
  function next(st) {
    if (st.done) return st;
    const w = st.week, ev = EVENT[st.deck[w - 1]], d = st.drift[w - 1];
    st.held.push(IDS.filter(c => st.sh[c] > 0));
    IDS.forEach(c => {
      st.md[c] = 1 + (st.md[c] - 1) * 0.35;
      const m = ev.md ? (ev.md[c] || 0) + (ev.md['*'] || 0) : 0;
      st.md[c] = Math.max(0.5, st.md[c] + m);
      st.pw[c] = st.pw[c] * (1 + d[c] + (ev.pw && ev.pw[c] || 0));
      st.px[c] = priceOf(st.pw[c], st.md[c]);
      st.hist[c].push(st.px[c]);
    });
    if (w % DIV_EVERY === 0) IDS.forEach(c => {   // 這 5 週賺錢力變大＝有賺錢 → 每股分一點
      if (st.pw[c] > st.pwDiv[c]) { const per = Math.max(1, Math.round(st.pw[c] * 0.03)), got = per * st.sh[c]; st.cash += got; st.divs.push({ w, c, per, got }); }
      st.pwDiv[c] = st.pw[c];
    });
    st.week = w + 1; st.trades = 0;
    if (st.week > WEEKS) st.done = true;
    return st;
  }
  // 第 w 週畫面上看到的新聞（第 1 週是開張；第 w 週看到的是第 w-1 週結束時抽的那張）
  const newsAt = (st, w) => w <= 1 ? null : EVENT[st.deck[w - 2]];

  // 好習慣徽章（不看賺多少）
  function badges(st) {
    const b = [], everHeld = st.held.some(h => h.length);
    if (st.held.filter(h => h.length >= 3).length >= 5) b.push('spread');
    const longest = IDS.reduce((m, c) => { let run = 0, best = 0; st.held.forEach(h => { run = h.indexOf(c) >= 0 ? run + 1 : 0; best = Math.max(best, run); }); return Math.max(m, best); }, 0);
    if (longest >= 7) b.push('hold');
    // 不追消息：雜訊新聞出來的那幾週（還能交易的），沒有去買賣被傳言影響的公司
    const noiseWeeks = []; for (let w = 2; w <= WEEKS; w++) { const e = newsAt(st, w); if (!e.real) noiseWeeks.push({ w, cs: e.md['*'] ? IDS : Object.keys(e.md) }); }
    if (everHeld && noiseWeeks.length && noiseWeeks.every(n => !st.moves.some(m => m.w === n.w && n.cs.indexOf(m.c) >= 0))) b.push('calm');
    return b;
  }
  // 結算：拿回 floor(最後總值 ÷ 10) 學習幣 ＋ 每個徽章 +5；最少 0、最多投入 × 2（FINANCE_SPEC §3-4）
  function settle(st) {
    const v = value(st), bs = badges(st), coins = Math.floor(v / RATE), bonus = bs.length * BADGE_BONUS;
    return { value: v, coins, badges: bs, bonus, payout: Math.max(0, Math.min(st.stake * 2, coins + bonus)), stake: st.stake };
  }
  // 後端用：seed＋moves 從頭重跑（不合規則的那一步當作沒做），回結算
  function replay(seed, stake, moves) {
    const st = init(seed, stake), ms = Array.isArray(moves) ? moves.slice(0, WEEKS * MAX_TRADES * 2) : [];
    for (let w = 1; w <= WEEKS; w++) { ms.forEach(m => { if (m && m.w === w) trade(st, m.c, m.q); }); next(st); }
    return { st, res: settle(st) };
  }

  const EVENT = {}; EV.forEach(e => { EVENT[e.id] = e; });
  const core = { WEEKS, RATE, FEE, MAX_TRADES, STAKE_MIN, STAKE_MAX, DIV_EVERY, BADGE_BONUS, CO, EV, EVENT, rng, okStake, init, trade, next, newsAt, value, badges, settle, replay };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  root.SimStock = core;
})(typeof window !== 'undefined' ? window : globalThis);
