/* finance/boss.js — 🍋 小小老闆（飲料攤 7 天，真的學習幣；後端還沒支援時自動「練習模式」）。規格：kids-member/docs/FINANCE_SPEC.md §3-3、§4-3（家長 12-02 改 7 天）。
   上半部＝純函式引擎（seed＋每天的決定 → 結果；Node 測試 test/boss.test.js、以後 GAS simEnd 重跑同一份規則）。
   下半部＝畫面＋可替換的後端介面層 BossBackend（info／start／end；頁面先設 window.BossBackend 就會用它）。
   數字全部整數；五年級還沒學過的比例寫法一律不用。 */
(function (root) {
  'use strict';
  const DAYS = 7, START = 2000, STAKE_MIN = 10, STAKE_MAX = 100, BUY_MAX = 50;
  const PRICES = [10, 15, 20, 25, 30];
  // 材料：一份＝做一杯。檸檬 1 顆 10 元做 2 杯（放兩天會壞）、糖 1 包 10 元做 10 杯、杯子 1 包 10 個 20 元
  const ITEMS = { l: { cost: 10, per: 2, name: '檸檬', unit: '顆', icon: '🍋' }, s: { cost: 10, per: 10, name: '糖', unit: '包', icon: '🧂' }, c: { cost: 20, per: 10, name: '杯子', unit: '包', icon: '🥤' } };
  const CUP_COST = 8;   // 一杯的材料：檸檬 5＋糖 1＋杯子 2
  const WX = { sun: { name: '晴天', icon: '☀️', base: 30, rank: 0 }, cloud: { name: '陰天', icon: '⛅', base: 18, rank: 1 }, rain: { name: '雨天', icon: '🌧️', base: 8, rank: 2 } };
  const WX_KEYS = ['sun', 'cloud', 'rain'];

  // 固定種子的亂數（mulberry32）：同一個 seed 永遠同一串
  function rng(seed) { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // 7 天的天氣：真的天氣（晴 40、陰 35、雨 25 次／100）、預報（10 次對 8 次）、客人多幾個少幾個（−2～＋2）。只看 seed，跟玩家怎麼玩無關
  function forecast(seed) {
    const r = rng(seed), out = [];
    for (let d = 0; d < DAYS; d++) {
      const x = Math.floor(r() * 100), real = x < 40 ? 'sun' : x < 75 ? 'cloud' : 'rain';
      const right = Math.floor(r() * 10) < 8, others = WX_KEYS.filter(k => k !== real), fc = right ? real : others[Math.floor(r() * 2)];
      out.push({ fc, real, jitter: Math.floor(r() * 5) - 2 });
    }
    return out;
  }
  // 想買的客人：價格 10 元全部買，每貴 5 元少 2 成（30 元剩 2 成）
  const demand = (real, price, jitter) => Math.max(0, Math.floor((WX[real].base + (jitter || 0)) * (100 - 4 * (price - 10)) / 100));
  const buyCost = b => b.l * ITEMS.l.cost + b.s * ITEMS.s.cost + b.c * ITEMS.c.cost;
  const int = (v, lo, hi) => { v = Math.floor(Number(v)); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; };
  // 一天的決定整理成合法的樣子；錢不夠＝這天沒進貨（後端重跑時同一條：不合規則＝當那一步沒做）
  function clean(m, cash) {
    m = m || {};
    const b = { l: int(m.l, 0, BUY_MAX), s: int(m.s, 0, BUY_MAX), c: int(m.c, 0, BUY_MAX) }, p = PRICES.includes(+m.p) ? +m.p : 20;
    const bad = buyCost(b) > cash;
    return bad ? { l: 0, s: 0, c: 0, p, bad: true } : Object.assign(b, { p, bad: false });
  }
  const stock = st => ({ l: st.lemon.reduce((a, x) => a + x.n, 0), s: st.sugar, c: st.cups });
  const canMake = k => Math.min(k.l, k.s, k.c);

  // 跑一局：moves[d]＝{l 檸檬顆, s 糖包, c 杯子包, p 價格}；moves 比 7 天短＝只跑到那一天
  function run(seed, moves) {
    const wx = forecast(seed), days = [], st = { cash: START, lemon: [], sugar: 0, cups: 0 };
    const n = Math.min(DAYS, (moves || []).length);
    for (let d = 0; d < n; d++) {
      const m = clean(moves[d], st.cash), cost = buyCost(m), w = wx[d];
      const before = stock(st);
      st.cash -= cost;
      if (m.l) st.lemon.push({ day: d, n: m.l * ITEMS.l.per });
      st.sugar += m.s * ITEMS.s.per; st.cups += m.c * ITEMS.c.per;
      const ready = canMake(stock(st)), want = demand(w.real, m.p, w.jitter), sold = Math.min(want, ready);
      st.sugar -= sold; st.cups -= sold;
      let use = sold; for (const b of st.lemon) { const k = Math.min(b.n, use); b.n -= k; use -= k; }   // 先用舊的檸檬
      const revenue = sold * m.p; st.cash += revenue;
      // 收攤：買了兩天的檸檬壞掉丟掉；最後一天收攤，剩下的檸檬也都用不到了
      const last = d === DAYS - 1;
      const waste = st.lemon.filter(b => last || b.day <= d - 1).reduce((a, b) => a + b.n, 0);
      st.lemon = last ? [] : st.lemon.filter(b => b.day > d - 1 && b.n > 0);
      days.push({ day: d + 1, fc: w.fc, real: w.real, price: m.p, buy: { l: m.l, s: m.s, c: m.c }, bad: m.bad, before, ready, want, sold, revenue, cost, profit: revenue - cost, waste, cash: st.cash, left: stock(st) });
    }
    const sum = k => days.reduce((a, x) => a + x[k], 0);
    const boughtLemon = days.reduce((a, x) => a + x.buy.l * ITEMS.l.per, 0);
    return { days, done: days.length === DAYS, cash: st.cash, revenue: sum('revenue'), cost: sum('cost'), profit: st.cash - START, sold: sum('sold'), waste: sum('waste'), boughtLemon, left: stock(st), stars: stars(days, boughtLemon) };
  }
  // 三顆星：有賺／壞掉的檸檬不超過買的十分之一／至少一天看天氣調整進貨（預報比較好的那天買的檸檬比較多；每天買一樣多不算）
  function stars(days, boughtLemon) {
    const profit = days.reduce((a, x) => a + x.profit, 0), waste = days.reduce((a, x) => a + x.waste, 0);
    const adjust = days.some(a => days.some(b => WX[a.fc].rank < WX[b.fc].rank && a.buy.l > b.buy.l));
    return { profit: profit > 0, waste: boughtLemon > 0 && waste * 10 <= boughtLemon, adjust };
  }
  // 結算：最後的錢是開店錢的幾倍，投入的幣就變幾倍（無條件捨去）；最少 0、最多投入的 2 倍
  const payout = (stake, cash) => Math.max(0, Math.min(stake * 2, Math.floor(stake * Math.max(0, cash) / START)));
  const stakeOk = s => Number.isInteger(s) && s >= STAKE_MIN && s <= STAKE_MAX && s % 10 === 0;

  // 每天收攤的白話回饋
  function feedback(x) {
    const f = [], wx = WX[x.real], unit = x.price - CUP_COST;
    if (x.bad) f.push('進貨的錢比錢箱裡的錢多，今天沒有進到貨。');
    if (x.fc !== x.real) f.push('預報說' + WX[x.fc].name + '，結果是' + wx.name + '——天氣預報不一定準。');
    if (x.ready === 0) f.push('今天沒有材料可以做飲料，' + x.want + ' 個想買的客人都買不到。');
    else if (x.sold < x.ready) f.push('今天' + wx.name + '，你準備了 ' + x.ready + ' 杯，只賣出 ' + x.sold + ' 杯。');
    else if (x.want > x.ready) f.push('你準備的 ' + x.ready + ' 杯全部賣光！還有 ' + (x.want - x.ready) + ' 個客人買不到，可以多準備一點。');
    else f.push('你準備的 ' + x.ready + ' 杯剛好全部賣完，準備得剛剛好！');
    if (x.price >= 25 && x.sold) f.push('一杯 ' + x.price + ' 元有點貴，想買的客人變少了。');
    if (x.price <= 10 && x.sold) f.push('一杯 ' + x.price + ' 元很便宜，客人很多，可是材料就要 ' + CUP_COST + ' 元，每杯只賺 ' + unit + ' 元。');
    if (x.waste) f.push('有可以做 ' + x.waste + ' 杯的檸檬' + (x.day === DAYS ? '收攤後用不到了' : '放太久壞掉了') + '，等於丟掉 ' + x.waste * (ITEMS.l.cost / ITEMS.l.per) + ' 元。');
    if (x.profit < 0) f.push('今天買材料的錢比賣到的錢多，所以今天少了 ' + (-x.profit) + ' 元。' + (x.left.l + x.left.s + x.left.c ? '沒用完的材料明天還能用（檸檬除外，要快點用掉）。' : ''));
    return f;
  }

  const core = { DAYS, START, STAKE_MIN, STAKE_MAX, BUY_MAX, PRICES, ITEMS, CUP_COST, WX, rng, forecast, demand, buyCost, clean, run, stars, payout, stakeOk, feedback };
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  // ---------- 後端介面層（可替換）----------
  // 需要的後端動作（kids GAS，規格見 FINANCE_SPEC §4-3）：
  //   getCoins → sims.lemon = { on, stake_max, open: {round_id, seed, stake} | null }（跟股票小鎮的 sims.stock 同一種；GAS kids-2026-12-02-g）   沒有 sims.lemon＝後端還沒支援 → 練習模式
  //   simStart {token, event_id, sim:'lemon', stake} → {round_id, seed, balance}      從花用罐扣 stake
  //   simEnd   {token, event_id, sim:'lemon', round_id, moves} → {payout, given, balance}  後端用 seed＋moves 重跑 run()，結算回花用罐
  const KA = () => root.KidsAuth;
  const logged = () => { try { return !!(KA() && KA().configured() && KA().isLoggedIn()); } catch (e) { return false; } };
  const DefaultBackend = {
    info() {
      if (!logged()) return Promise.resolve({ real: false, why: 'login' });
      return KA().api('getCoins', { token: KA().token(), limit: 1 }).then(r => {
        const s = r.sims && r.sims.lemon;
        if (!s) return { real: false, why: 'backend' };
        if (s.on === false) return { real: false, why: 'off' };
        return { real: true, spend: +r.balance || 0, stakeMax: Math.min(STAKE_MAX, +s.stake_max || STAKE_MAX), open: s.open || null };
      }, () => ({ real: false, why: 'error' }));
    },
    start: (stake, event_id) => KA().api('simStart', { token: KA().token(), event_id, sim: 'lemon', stake }),
    end: (round_id, moves, event_id) => KA().api('simEnd', { token: KA().token(), event_id, sim: 'lemon', round_id, moves })
  };
  const BE = () => root.BossBackend || DefaultBackend;

  // ---------- 畫面 ----------
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const newId = k => 'lemon-' + k + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  const who = () => { try { const m = KA() && KA().member(); return m ? String(m.pub_id || m.email || '') : ''; } catch (e) { return ''; } };
  const KEY = () => 'fin_boss_v1:' + who();   // 這台機器上、這個帳號的一局（關掉再開可以接著玩）
  const save = () => { try { localStorage.setItem(KEY(), JSON.stringify(G)); } catch (e) { } };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY()) || 'null'); } catch (e) { return null; } };
  const drop = () => { try { localStorage.removeItem(KEY()); } catch (e) { } };
  const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const top = () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
  const MSG = { not_enough: '花用罐裡的幣不夠喔。', sim_daily: '今天已經開過 3 家店了，明天再來。', jar_off: '家長關掉了「用學習幣做生意」。', network: '連不上網路，等一下再按一次（不會重複扣幣）。', rate_limited: '按太快了，休息一下再試。' };
  const WHY = { login: '還沒登入，所以這一局是練習。', backend: '用學習幣做生意的功能還在準備中，先用練習模式玩。', off: '家長關掉了「用學習幣做生意」，可以用練習模式玩。', error: '讀不到你的學習幣，先用練習模式玩。' };

  let G = null;          // 這一局：{mode, stake, seed, round_id, moves, cur(今天的決定), view, endEv, result}
  let INFO = { real: false, why: 'login' }, stake = 50, busy = false, startEv = null;

  function show(id) { ['intro', 'day', 'res', 'end'].forEach(k => { $(k).hidden = k !== id; }); top(); }
  function badge() {
    const real = G ? G.mode === 'real' : INFO.real;
    $('mode').textContent = real ? '🪙 真的學習幣' : '🧪 練習模式（不扣真幣）';
    $('mode').className = 'bs-mode' + (real ? ' real' : '');
  }

  // 開場
  function drawIntro() {
    const max = INFO.real ? Math.min(INFO.stakeMax, Math.floor(INFO.spend / 10) * 10) : STAKE_MAX;
    stake = Math.max(STAKE_MIN, Math.min(stake, max || STAKE_MIN));
    $('in-why').textContent = INFO.real ? '' : (WHY[INFO.why] || WHY.login);
    $('in-why').hidden = INFO.real;
    $('in-bal').textContent = INFO.real ? '你的花用罐有 ' + INFO.spend + ' 幣。' : '練習模式：假裝投入，不會扣你的學習幣。';
    $('st-n').textContent = stake;
    $('st-minus').disabled = stake <= STAKE_MIN; $('st-plus').disabled = stake >= max;
    const poor = INFO.real && max < STAKE_MIN;
    $('in-go').disabled = busy || poor;
    $('in-go').textContent = busy ? '開店中…' : '我知道了，開店 🍋';
    if (poor) setMsg('in-msg', '花用罐至少要有 10 幣才能開店；也可以先玩練習模式。');
    $('in-practice').hidden = !INFO.real;
    badge(); show('intro');
  }
  function setMsg(id, t, good) { $(id).textContent = t || ''; $(id).className = 'msg' + (good ? ' ok' : ''); }

  function begin(mode, seed, round_id) {
    G = { mode, stake, seed, round_id: round_id || '', moves: [], cur: { l: 0, s: 0, c: 0, p: 20 }, view: 'day' };
    save(); drawDay();
  }
  function startReal() {
    if (busy) return;
    if (!startEv) startEv = newId('s');   // 重試用同一個 event_id：後端不會扣兩次
    busy = true; setMsg('in-msg', ''); drawIntro();
    BE().start(stake, startEv).then(r => {
      busy = false; startEv = null; begin('real', r.seed >>> 0, r.round_id);
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => {
      busy = false; const c = e && e.code;
      if (c !== 'network' && c !== 'server_error') startEv = null;
      const open = e && e.body && e.body.open;
      if (c === 'sim_open' && open) { stake = open.stake; begin('real', open.seed >>> 0, open.round_id); return; }   // 別台開過還沒玩完：接著玩
      if (MSG[c]) { drawIntro(); setMsg('in-msg', MSG[c]); return; }
      INFO = { real: false, why: 'backend' }; drawIntro(); setMsg('in-msg', '學習幣版現在開不了店，已經換成練習模式，可以直接玩。');
    });
  }
  function startPractice() { begin('practice', (Math.random() * 4294967296) >>> 0); }

  // 一天：① 進貨 ② 定價 ③ 開店
  function drawDay() {
    const r = run(G.seed, G.moves), d = G.moves.length, wx = forecast(G.seed)[d], cash = r.cash, left = r.left, m = G.cur;
    const cost = buyCost(m), k = { l: left.l + m.l * ITEMS.l.per, s: left.s + m.s * ITEMS.s.per, c: left.c + m.c * ITEMS.c.per };
    $('d-n').textContent = d + 1; $('d-cash').textContent = cash;
    $('d-fc').innerHTML = '<div class="bs-wx" aria-hidden="true">' + WX[wx.fc].icon + '</div><div><b>今天的天氣預報：' + WX[wx.fc].name + '</b><br><small>預報 10 次大約對 8 次，不一定準。晴天客人多、雨天客人少。</small></div>';
    $('d-buy').innerHTML = Object.keys(ITEMS).map(id => {
      const it = ITEMS[id], has = left[id];
      return '<div class="bs-it"><div class="bs-it-h"><span aria-hidden="true">' + it.icon + '</span> <b>' + it.name + '</b> <small>1 ' + it.unit + ' ' + it.cost + ' 元，做 ' + it.per + ' 杯' + (id === 'l' ? '，放兩天會壞' : '') + '</small><br><small class="muted">現在還有：可做 ' + has + ' 杯</small></div>' +
        '<div class="bs-step"><button type="button" class="btn icon" data-b="' + id + ':-5" aria-label="' + it.name + '少 5">−5</button><button type="button" class="btn icon" data-b="' + id + ':-1" aria-label="' + it.name + '少 1">－</button><b aria-live="polite">' + m[id] + '</b><button type="button" class="btn icon" data-b="' + id + ':1" aria-label="' + it.name + '多 1">＋</button><button type="button" class="btn icon" data-b="' + id + ':5" aria-label="' + it.name + '多 5">+5</button></div></div>';
    }).join('');
    const can = canMake(k), short = Object.keys(ITEMS).filter(id => k[id] === can && can < Math.max(k.l, k.s, k.c)).map(id => ITEMS[id].name);
    $('d-sum').innerHTML = '這些材料最多可以做 <b class="bs-big">' + can + '</b> 杯' + (short.length && can < Math.max(k.l, k.s, k.c) ? '（' + short.join('、') + '最少，做到 ' + can + ' 杯就沒了）' : '') +
      '<br>進貨要花 <b>' + cost + '</b> 元，錢箱會剩 <b class="' + (cost > cash ? 'neg' : '') + '">' + (cash - cost) + '</b> 元' + (cost > cash ? '<br><b class="neg">錢不夠！錢箱只有 ' + cash + ' 元，買不了這麼多。</b>' : '');
    $('d-price').innerHTML = PRICES.map(p => '<button type="button" class="btn' + (p === m.p ? ' primary' : '') + '" data-p="' + p + '" aria-pressed="' + (p === m.p) + '">' + p + ' 元</button>').join('');
    $('d-unit').innerHTML = '一杯的材料大約 ' + CUP_COST + ' 元，賣 ' + m.p + ' 元，每賣一杯賺 <b>' + (m.p - CUP_COST) + '</b> 元。太貴客人少，太便宜賺不多。';
    $('d-go').disabled = cost > cash;
    G.view = 'day'; badge(); show('day');
  }
  function openShop() {
    const r0 = run(G.seed, G.moves); if (buyCost(G.cur) > r0.cash) return;
    G.moves.push({ l: G.cur.l, s: G.cur.s, c: G.cur.c, p: G.cur.p });
    G.cur = { l: 0, s: 0, c: 0, p: G.cur.p };
    G.view = 'res'; save(); drawRes();
  }
  function drawRes() {
    const r = run(G.seed, G.moves), x = r.days[r.days.length - 1];
    $('r-n').textContent = x.day;
    $('r-wx').innerHTML = '預報 ' + WX[x.fc].icon + ' ' + WX[x.fc].name + ' → 今天其實是 <b>' + WX[x.real].icon + ' ' + WX[x.real].name + '</b>；來了 ' + x.want + ' 個想買的客人，賣出 <b>' + x.sold + '</b> 杯（一杯 ' + x.price + ' 元）';
    $('r-eq').innerHTML = eq(x.revenue, x.cost, x.profit, '今天的收入', '今天的成本（進貨）', '今天的利潤');
    $('r-fb').innerHTML = feedback(x).map(t => '<li>' + esc(t) + '</li>').join('');
    $('r-cash').textContent = '錢箱現在有 ' + x.cash + ' 元（開店時 ' + START + ' 元）';
    $('r-next').textContent = r.done ? '收攤，看總結 🧾' : '第 ' + (x.day + 1) + ' 天 ▶';
    badge(); show('res');
  }
  const eq = (a, b, c, la, lb, lc) => '<div class="bs-eq"><div><small>' + la + '</small><b>' + a + '</b></div><span>−</span><div><small>' + lb + '</small><b>' + b + '</b></div><span>＝</span><div class="' + (c < 0 ? 'neg' : 'pos') + '"><small>' + lc + '</small><b>' + c + '</b></div></div>';

  // 總結卡（真幣：先送 simEnd 結算，結果以後端為準）
  function finish() {
    const r = run(G.seed, G.moves);
    if (!r.done) { drawDay(); return; }
    G.view = 'end'; save();
    if (G.mode === 'real' && !G.result) { settle(); return; }
    drawEnd();
  }
  function settle() {
    if (busy) return;
    if (!G.endEv) { G.endEv = newId('e'); save(); }
    busy = true; drawEnd();
    BE().end(G.round_id, G.moves, G.endEv).then(res => {
      busy = false; G.result = { payout: +res.payout || 0, given: res.given == null ? null : +res.given }; save(); drawEnd();
      try { root.KidsCoins && KidsCoins.refresh(1); } catch (e) { }
    }, e => { busy = false; drawEnd(e && e.code === 'rate_limited' ? MSG.rate_limited : '結算沒有成功，等一下再按「結算回錢包」（不會重複結算）。'); });
  }
  function drawEnd(err) {
    const r = run(G.seed, G.moves), s = r.stars, pay = payout(G.stake, r.cash), max = Math.max(1, ...r.days.map(x => Math.abs(x.profit)));
    const st = [[s.profit, '7 天合計有賺錢'], [s.waste, '壞掉的檸檬不超過買的十分之一'], [s.adjust, '有看天氣預報調整進貨']];
    $('e-stars').innerHTML = st.map(([on, t]) => '<li class="' + (on ? 'on' : '') + '"><span aria-hidden="true">' + (on ? '🏆' : '<span style="opacity:.25;filter:grayscale(1)">🏆</span>') + '</span> ' + t + (on ? '' : '<span class="sr">（還沒做到）</span>') + '</li>').join('');
    $('e-eq').innerHTML = eq(r.revenue, r.cost, r.profit, '7 天的收入', '7 天的成本', '7 天的利潤');
    $('e-more').innerHTML = '一共賣出 ' + r.sold + ' 杯；壞掉、用不到的檸檬可以做 ' + r.waste + ' 杯（' + r.waste * (ITEMS.l.cost / ITEMS.l.per) + ' 元）。錢箱從 ' + START + ' 元變成 <b>' + r.cash + '</b> 元。';
    $('e-bars').innerHTML = r.days.map(x => '<div class="bs-bar"><div class="bs-bar-up">' + (x.profit > 0 ? '<i style="height:' + Math.round(x.profit / max * 100) + '%"></i>' : '') + '</div><div class="bs-bar-dn">' + (x.profit < 0 ? '<i style="height:' + Math.round(-x.profit / max * 100) + '%"></i>' : '') + '</div><b class="' + (x.profit < 0 ? 'neg' : '') + '">' + x.profit + '</b><small>' + WX[x.real].icon + ' 第' + x.day + '天</small></div>').join('');
    let coin;
    if (G.mode === 'practice') coin = '🧪 練習模式：如果是真的學習幣，投入 ' + G.stake + ' 幣會拿回 <b>' + pay + '</b> 幣。';
    else if (G.result) coin = '🪙 投入 ' + G.stake + ' 幣，拿回 <b>' + G.result.payout + '</b> 幣，已經放回你的花用罐。' + (G.result.given != null && G.result.given < G.result.payout ? '<br><small>今天賺學習幣已經到上限，多的 ' + (G.result.payout - G.result.given) + ' 幣沒有給。</small>' : '');
    else coin = '🪙 投入 ' + G.stake + ' 幣，照規則會拿回 ' + pay + ' 幣。' + (busy ? '結算中…' : '<br><button type="button" class="btn primary" id="e-settle">結算回錢包</button>');
    $('e-coin').innerHTML = coin + '<br><small>拿回的幣＝投入的幣 × 最後的錢 ÷ 開店的錢（' + START + ' 元），最多拿回投入的 2 倍、最少 0 幣，不會欠錢。</small>' + (err ? '<p class="msg">' + esc(err) + '</p>' : '');
    const b = $('e-settle'); if (b) b.onclick = settle;
    $('e-again').hidden = G.mode === 'real' && !G.result;
    $('e-yoda').textContent = r.profit > 0 ? (s.waste ? '你有賺錢，材料也沒浪費，很會當老闆！' : '你有賺錢！下次檸檬買少一點、快點用完，可以賺更多。') : '這次少了一些錢沒關係，做生意本來就可能賺也可能賠。想想：哪一天準備太多？價格是不是太高或太低？';
    badge(); show('end');
  }

  function bind() {
    $('st-minus').onclick = () => { stake = Math.max(STAKE_MIN, stake - 10); drawIntro(); };
    $('st-plus').onclick = () => { stake = Math.min(STAKE_MAX, stake + 10); drawIntro(); };
    $('in-go').onclick = () => { INFO.real ? startReal() : startPractice(); };
    $('in-practice').onclick = startPractice;
    $('d-buy').onclick = ev => { const b = ev.target.closest('[data-b]'); if (!b) return; const [id, n] = b.dataset.b.split(':'); G.cur[id] = Math.max(0, Math.min(BUY_MAX, G.cur[id] + +n)); save(); drawDay(); };
    $('d-price').onclick = ev => { const b = ev.target.closest('[data-p]'); if (!b) return; G.cur.p = +b.dataset.p; save(); drawDay(); };
    $('d-go').onclick = openShop;
    $('r-next').onclick = () => { if (G.moves.length >= DAYS) finish(); else { G.view = 'day'; save(); drawDay(); } };
    $('e-again').onclick = () => { drop(); G = null; boot(); };
  }
  function boot() {
    setMsg('in-msg', '');
    BE().info().then(inf => {
      INFO = inf || { real: false, why: 'error' };
      const s = load();
      if (s && s.moves && s.mode) { G = s;   // 沒玩完的一局（真幣局離線也能接著玩，結算時才要連線）
 stake = s.stake; return G.view === 'end' || G.moves.length >= DAYS ? finish() : G.view === 'res' ? drawRes() : drawDay(); }
      if (INFO.real && INFO.open) { stake = INFO.open.stake; G = null; begin('real', INFO.open.seed >>> 0, INFO.open.round_id); return; }   // 這台沒有紀錄（換了裝置）：從第 1 天接著玩同一局
      G = null; drawIntro();
    });
  }
  function init() { bind(); boot(); }
  root.FinBoss = Object.assign({ init }, core);
})(typeof window !== 'undefined' ? window : globalThis);
