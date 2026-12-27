/* gametime.js 控制器測試（假後端，不碰 DOM）：node test/gametime.test.js
   可見才計時、fail-open、斷網佇列、連點只買一次、三種鎖（empty／cap／login）、1 分鐘提醒、gt_disabled、不收費照記秒數（free）、快取換日。 */
'use strict';
const assert = require('assert');
const GT = require('../gametime.js');
let n = 0;
const settle = async (k = 6) => { for (let i = 0; i < k; i++) await new Promise(r => setTimeout(r, 0)); };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
const TOKEN = 'h.' + b64({ sub: 'M1', exp: 9e9 }) + '.s', TOKEN2 = 'h.' + b64({ sub: 'M2', exp: 9e9 }) + '.s';
const ST = o => Object.assign({ ok: true, enabled: true, balanceSec: 600, todayUsedSec: 0, dailyCapSec: 3600, bonusGrantedToday: false, secPerCoin: 20, blockSec: 300, blockCoins: 15, coinBalance: 100 }, o);
const err = (code, body) => Object.assign(new Error(code), { code, body });

// 假後端：handlers[action](body) 回物件＝成功、丟錯＝失敗；calls 記每一次呼叫
function rig(opt = {}) {
  const mem = {}, calls = [], R = { visible: true, logged: true, configured: true, t: Date.parse('2026-12-03T04:00:00Z'), saves: 0, pauses: 0, resumes: 0, warns: 0, tok: TOKEN };
  R.h = Object.assign({ gameTimeStatus: () => ST(), gameTimeUse: b => ST({ lock: 'none', countedSec: b.sec }), gameTimeBuy: b => ST({ balanceSec: 300 * b.blocks, reason: 'bought' }) }, opt.h || {});
  R.store = { get: k => (k in mem ? mem[k] : null), set: (k, v) => { mem[k] = String(v); }, del: k => { delete mem[k]; } };
  R.mem = mem; R.calls = calls;
  let ids = 0;
  R.ctl = GT.make({
    game: 'hero-world', token: () => R.tok, loggedIn: () => R.logged, configured: () => R.configured, now: () => R.t, visible: () => R.visible, store: R.store,
    api: (a, b) => { calls.push({ a, b: JSON.parse(JSON.stringify(b)) }); try { const f = R.h[a]; if (!f) throw err('bad_request'); return Promise.resolve(f(b)); } catch (e) { return Promise.reject(e); } },
    save: () => { R.saves++; return Promise.resolve(); }, pause: () => { R.pauses++; }, resume: () => { R.resumes++; }, onWarn: () => { R.warns++; }, id: p => p + 'id' + String(++ids).padStart(6, '0')
  });
  R.uses = () => calls.filter(c => c.a === 'gameTimeUse');
  R.buys = () => calls.filter(c => c.a === 'gameTimeBuy');
  R.tick = async (sec, dt = 1) => { for (let i = 0; i < sec; i++) { R.ctl.tick(dt); R.t += dt * 1000; } await settle(); };
  return R;
}
async function t(name, fn) { await fn(); n++; }

(async () => {
  // ---- 純函式 ----
  await t('core: valid / left / lockOf / packs 照 status 的匯率', () => {
    const C = GT;
    assert(C.valid(ST()) && C.valid(ST({ ok: false })), '買失敗帶的 status（ok:false）也算');
    assert(!C.valid(ST({ blockSec: 0 })) && !C.valid({ ok: true }) && !C.valid(null) && !C.valid(ST({ enabled: 'yes' })));
    assert.strictEqual(C.left(ST({ balanceSec: 600, todayUsedSec: 3300 }), 0), 300);
    assert.strictEqual(C.left(ST({ balanceSec: 100 }), 30), 70);
    assert.strictEqual(C.lockOf(ST({ balanceSec: 0 })), 'empty');
    assert.strictEqual(C.lockOf(ST({ balanceSec: 900, todayUsedSec: 3600 })), 'cap', 'cap 優先');
    assert.strictEqual(C.lockOf(ST({ enabled: false, balanceSec: 0 })), 'none');
    assert.deepStrictEqual(C.packs(ST({ secPerCoin: 30, blockSec: 600, blockCoins: 20 })).map(p => [p.n, p.coins, p.sec]), [[1, 20, 600], [2, 40, 1200], [3, 60, 1800], [4, 80, 2400]]);
    assert.strictEqual(C.fmt(330), '5 分 30 秒'); assert.strictEqual(C.fmt(45), '45 秒'); assert.strictEqual(C.clock(61), '1:01');
  });
  await t('core: entryText / rollDay / bonusDue / grantText', () => {
    const C = GT;
    assert.strictEqual(C.entryText(ST({ balanceSec: 700 })), '🎮 剩 12 分');
    assert.strictEqual(C.entryText(ST({ balanceSec: 0 })), '🎮 用學習幣換');
    assert.strictEqual(C.entryText(ST({ todayUsedSec: 3600 })), '🎮 明天再玩');
    assert.strictEqual(C.cardText(ST({ balanceSec: 900 })), '還可以玩 15 分鐘。用完了進遊戲裡可以用 15 枚學習幣換 5 分鐘；做完今天的清單，再送 10 分鐘。');
    assert.strictEqual(C.cardText(ST({ balanceSec: 0, bonusGrantedToday: true })), '遊戲時間用完了，進遊戲裡可以用 15 枚學習幣換 5 分鐘。');
    assert.strictEqual(C.cardText(ST({ todayUsedSec: 3600 })), '今天已經玩滿 60 分鐘，明天再來玩。'); assert.strictEqual(C.cardText(ST({ enabled: false })), ''); assert.strictEqual(C.cardText(null), '');
    assert.strictEqual(C.entryText(ST({ enabled: false })), ''); assert.strictEqual(C.entryText(null), '');
    const day = C.tpeDay(Date.parse('2026-12-02T10:00:00Z')), c = { day, s: ST({ todayUsedSec: 3600, bonusGrantedToday: true }) };
    assert.strictEqual(C.rollDay(c, Date.parse('2026-12-02T15:00:00Z')).todayUsedSec, 3600, '同一天（台北 23:00）不歸零');
    const r = C.rollDay(c, Date.parse('2026-12-02T16:30:00Z')); assert.strictEqual(r.todayUsedSec, 0); assert.strictEqual(r.bonusGrantedToday, false);
    assert(C.bonusDue(null, 'M1', '2026-12-03', null)); assert(!C.bonusDue('M1|2026-12-03', 'M1', '2026-12-03', null));
    assert(C.bonusDue('M2|2026-12-03', 'M1', '2026-12-03', null), '換帳號要再問'); assert(!C.bonusDue(null, '', 'd', null)); assert(!C.bonusDue(null, 'M1', 'd', ST({ bonusGrantedToday: true })));
    assert.strictEqual(C.grantText(ST({ granted: true, dailyBonusSec: 900 })), '🎮 送你 15 分鐘遊戲時間', '照後端 dailyBonusSec');
    assert.strictEqual(C.grantText({ granted: true }), '🎮 送你 10 分鐘遊戲時間', '舊後端沒給 → 預設 600 秒'); assert.strictEqual(C.bonusSec(ST({ dailyBonusSec: 0 })), 600); assert.strictEqual(C.bonusSec(ST({ dailyBonusSec: 300 })), 300);
    assert.strictEqual(C.jwtSub(TOKEN), 'M1'); assert.strictEqual(C.jwtSub('x'), '');
  });

  // ---- 可見才計時 ----
  await t('只在畫面看得到時計時；每 30 秒回報一次、新 playId', async () => {
    const R = rig(); await R.ctl.start(); await settle();
    assert.strictEqual(R.ctl.state().mode, 'play'); assert(R.resumes >= 1);
    R.visible = false; await R.tick(120);
    assert.strictEqual(R.ctl.state().pending, 0); assert.strictEqual(R.uses().length, 0, '看不到不算、不回報');
    R.visible = true; await R.tick(29); assert.strictEqual(R.uses().length, 0);
    await R.tick(1); assert.strictEqual(R.uses().length, 1);
    const u = R.uses()[0].b; assert.strictEqual(u.sec, 30); assert.strictEqual(u.game, 'hero-world'); assert(/^p-/.test(u.playId)); assert.strictEqual(u.token, TOKEN);
    await R.tick(30); assert.strictEqual(R.uses().length, 2); assert.strictEqual(R.uses()[1].b.playId, u.playId, '同一次進遊戲同一個 playId');
    assert.strictEqual(R.ctl.state().queue, 0);
    await R.ctl.start(); await settle(); await R.tick(30);
    assert.notStrictEqual(R.uses()[2].b.playId, u.playId, '重新進遊戲換 playId');
    // 藏起來時把不滿 30 秒的先排進去送
    await R.tick(12); R.ctl.hide(); await settle(); assert.strictEqual(R.uses()[3].b.sec, 12);
  });

  // ---- fail-open ----
  await t('fail-open：後端沒部署（bad_request／not_configured）、回應缺欄位 → 不擋、不計時', async () => {
    for (const h of [{ gameTimeStatus: () => { throw err('bad_request'); } }, { gameTimeStatus: () => { throw err('not_configured'); } }, { gameTimeStatus: () => ({ ok: true }) }]) {
      const R = rig({ h }); await R.ctl.start(); await settle();
      assert.strictEqual(R.ctl.state().mode, 'open'); await R.tick(90);
      assert.strictEqual(R.uses().length, 0); assert.strictEqual(R.saves, 0); assert.strictEqual(R.mem.kids_gt_status, undefined, '不留快取');
    }
    const R = rig(); R.configured = false; await R.ctl.start(); assert.strictEqual(R.ctl.state().mode, 'open'); assert.strictEqual(R.calls.length, 0);
    // 玩到一半後端回滾（use 回 bad_request）→ 放行、丟掉佇列
    const R2 = rig(); await R2.ctl.start(); await settle(); R2.h.gameTimeUse = () => { throw err('bad_request'); };
    await R2.tick(30); assert.strictEqual(R2.ctl.state().mode, 'open'); assert.strictEqual(R2.mem.kids_gt_queue, undefined);
  });

  // ---- 家長關掉收費：不擋、照樣記秒數 ----
  await t('enabled=false：mode free，不擋不存檔，照樣每 30 秒回報；玩到一半開／關收費會切換', async () => {
    const R = rig({ h: { gameTimeStatus: () => ST({ enabled: false, balanceSec: 0 }), gameTimeUse: b => ST({ enabled: false, balanceSec: 0, lock: 'none', countedSec: b.sec }) } });
    await R.ctl.start(); await settle();
    assert.strictEqual(R.ctl.state().mode, 'free'); await R.tick(90);
    assert.deepStrictEqual(R.uses().map(u => u.b.sec), [30, 30, 30], '不收費也回報'); assert.strictEqual(R.ctl.state().mode, 'free'); assert.strictEqual(R.saves + R.pauses, 0);
    R.visible = false; await R.tick(60); assert.strictEqual(R.uses().length, 3, '看不到不算');
    R.visible = true; await R.tick(12); R.ctl.hide(); await settle(); assert.strictEqual(R.uses()[3].b.sec, 12, '藏起來先送');
    // 玩到一半家長打開收費（有時間）→ play；沒時間 → 存檔再擋
    R.h.gameTimeUse = () => ST({ balanceSec: 300, lock: 'none' }); await R.tick(30); await settle(10); assert.strictEqual(R.ctl.state().mode, 'play');
    const E = rig({ h: { gameTimeStatus: () => ST({ enabled: false }), gameTimeUse: () => ST({ balanceSec: 0, lock: 'empty' }) } }); await E.ctl.start(); await settle();
    await E.tick(30); await settle(10); assert.strictEqual(E.ctl.state().mode, 'empty'); assert(E.saves >= 1);
    // 玩到一半家長關掉收費 → free，繼續回報
    const P = rig(); await P.ctl.start(); await settle(); P.h.gameTimeUse = b => ST({ enabled: false, lock: 'none', countedSec: b.sec });
    await P.tick(30); await settle(10); assert.strictEqual(P.ctl.state().mode, 'free'); await P.tick(30); assert.strictEqual(P.uses().length, 2);
  });

  // ---- 斷網 ----
  await t('斷網：回報排進 kids_gt_queue、本機照樣倒數，連上再補送', async () => {
    const R = rig(); await R.ctl.start(); await settle();
    R.h.gameTimeUse = () => { throw err('network'); };
    await R.tick(90);
    let s = R.ctl.state(); assert(s.offline); assert.strictEqual(s.queue, 3, '三筆 30 秒'); assert.strictEqual(s.left, 600 - 90, '本機扣掉沒送出的秒數');
    const q = JSON.parse(R.mem.kids_gt_queue); assert(q.every(e => e.mid === 'M1' && e.sec <= 60 && e.game === 'hero-world'));
    const failed = R.uses().length; assert(failed >= 1);
    R.h.gameTimeUse = b => ST({ balanceSec: 600 - 30 * (R.uses().length - failed), lock: 'none' });
    await R.ctl.online(); await settle(10);
    s = R.ctl.state(); assert.strictEqual(s.queue, 0); assert(!s.offline); assert.strictEqual(R.mem.kids_gt_queue, undefined);
    assert.strictEqual(R.uses().length - failed, 3, '連上後三筆都補送'); assert(R.uses().slice(failed).every(c => c.b.sec === 30));
    // 一開始就斷網：有快取 → 用快取倒數；沒快取 → 放行
    const R2 = rig(); R2.store.set('kids_gt_status', JSON.stringify({ mid: 'M1', at: R2.t, day: GT.tpeDay(R2.t), s: ST({ balanceSec: 100 }) }));
    R2.h.gameTimeStatus = () => { throw err('network'); };
    await R2.ctl.start(); await settle(); assert.strictEqual(R2.ctl.state().mode, 'play'); assert.strictEqual(R2.ctl.state().left, 100);
    const R3 = rig({ h: { gameTimeStatus: () => { throw err('network'); } } }); await R3.ctl.start(); await settle(); assert.strictEqual(R3.ctl.state().mode, 'open');
    // 別的帳號的快取不拿來用
    const R4 = rig({ h: { gameTimeStatus: () => { throw err('network'); } } }); R4.tok = TOKEN2;
    R4.store.set('kids_gt_status', JSON.stringify({ mid: 'M1', at: R4.t, day: GT.tpeDay(R4.t), s: ST({ balanceSec: 0 }) }));
    await R4.ctl.start(); await settle(); assert.strictEqual(R4.ctl.state().mode, 'open');
    // 斷網時本機倒數到 0 也會擋
    R2.h.gameTimeUse = () => { throw err('network'); };
    await R2.tick(100); assert.strictEqual(R2.ctl.state().mode, 'empty'); assert(R2.saves >= 1);
  });

  // ---- 三種鎖 ----
  await t('三種鎖：empty（可以買）、cap（明天再來）、login（先登入）', async () => {
    const E = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 0 }) } }); await E.ctl.start(); await settle();
    assert.strictEqual(E.ctl.state().mode, 'empty'); assert.strictEqual(E.ctl.state().packs.length, 4);
    const C = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 900, todayUsedSec: 3600 }) } }); await C.ctl.start(); await settle();
    assert.strictEqual(C.ctl.state().mode, 'cap'); C.ctl.ask(1); assert.strictEqual(C.ctl.state().confirm, 0, 'cap 不能買');
    const L = rig(); L.logged = false; await L.ctl.start(); assert.strictEqual(L.ctl.state().mode, 'login'); assert.strictEqual(L.calls.length, 0);
    const D = rig({ h: { gameTimeStatus: () => { throw err('expired'); } } }); await D.ctl.start(); await settle(); assert.strictEqual(D.ctl.state().mode, 'login');
    // 玩到 0：先存檔、暫停，再擋
    const P = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 40 }) } }); await P.ctl.start(); await settle();
    P.h.gameTimeUse = b => ST({ balanceSec: Math.max(0, 40 - b.sec), lock: 40 - b.sec <= 0 ? 'empty' : 'none' });
    await P.tick(41); await settle(10);
    assert.strictEqual(P.ctl.state().mode, 'empty'); assert(P.saves >= 1 && P.pauses >= 1, '存檔＋暫停');
    const before = P.uses().length; await P.tick(60); assert.strictEqual(P.uses().length, before, '擋住後不再計時');
    // 後端回 lock:'cap' → cap
    const Q = rig(); await Q.ctl.start(); await settle(); Q.h.gameTimeUse = () => ST({ todayUsedSec: 3600, lock: 'cap' });
    await Q.tick(30); await settle(10); assert.strictEqual(Q.ctl.state().mode, 'cap'); assert(Q.saves >= 1);
  });

  await t('剩 1 分鐘提醒只一次', async () => {
    const R = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 70 }) } }); await R.ctl.start(); await settle();
    R.h.gameTimeUse = () => { throw err('network'); };
    await R.tick(9); assert.strictEqual(R.warns, 0); await R.tick(1); assert.strictEqual(R.warns, 1); await R.tick(30); assert.strictEqual(R.warns, 1);
  });

  // ---- 購買 ----
  await t('購買：要先確認、連點只送一次、斷網重試沿用同一個 reqId', async () => {
    const R = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 0 }) } }); await R.ctl.start(); await settle();
    R.ctl.yes(); assert.strictEqual(R.buys().length, 0, '沒確認不買');
    R.ctl.ask(2); assert.strictEqual(R.ctl.state().confirm, 2); R.ctl.no(); assert.strictEqual(R.ctl.state().confirm, 0);
    R.ctl.ask(2);
    let hold; R.h.gameTimeBuy = () => new Promise((_, no) => { hold = no; });
    R.ctl.yes(); R.ctl.yes(); R.ctl.yes(); R.ctl.ask(3);
    assert.strictEqual(R.buys().length, 1, '連點只送一次'); assert(R.ctl.state().busy); assert.strictEqual(R.ctl.state().confirm, 2, '送出中不能改包數');
    const id1 = R.buys()[0].b.reqId; assert(/^gt-/.test(id1) && id1.length >= 6); assert.strictEqual(R.buys()[0].b.blocks, 2);
    hold(err('network')); await settle();
    assert.strictEqual(R.ctl.state().confirm, 2, '斷網留在確認'); assert(/連不上/.test(R.ctl.state().msg));
    R.h.gameTimeBuy = b => ST({ balanceSec: 600, coinBalance: 70, reason: 'bought' });
    await R.ctl.yes(); await settle();
    assert.strictEqual(R.buys()[1].b.reqId, id1, '重試同一個 reqId');
    assert.strictEqual(R.ctl.state().mode, 'play'); assert(/買好了/.test(R.ctl.state().msg));
    // 下一次買換新 reqId
    const R2 = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 0 }) } }); await R2.ctl.start(); await settle();
    R2.h.gameTimeBuy = () => { throw err('coins_insufficient', ST({ ok: false, balanceSec: 0, coinBalance: 3 })); };
    R2.ctl.ask(1); await R2.ctl.yes(); await settle();
    assert.strictEqual(R2.ctl.state().mode, 'empty'); assert(/學習幣不夠/.test(R2.ctl.state().msg)); assert.strictEqual(R2.ctl.state().st.coinBalance, 3, '用失敗帶回的 status 更新');
    R2.ctl.ask(1); await R2.ctl.yes(); await settle();
    assert.notStrictEqual(R2.buys()[1].b.reqId, R2.buys()[0].b.reqId, '業務失敗後重買換新 reqId');
  });
  await t('購買：gt_disabled → 直接放行；後端沒部署 → 放行', async () => {
    for (const code of ['gt_disabled', 'bad_request']) {
      const R = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 0 }), gameTimeBuy: () => { throw err(code); } } }); await R.ctl.start(); await settle();
      R.ctl.ask(1); await R.ctl.yes(); await settle(); assert.strictEqual(R.ctl.state().mode, 'open', code);
    }
    const F = rig({ h: { gameTimeStatus: () => ST({ balanceSec: 0 }), gameTimeBuy: () => { throw err('gt_disabled', ST({ ok: false, enabled: false, balanceSec: 0 })); } } }); await F.ctl.start(); await settle();
    F.ctl.ask(1); await F.ctl.yes(); await settle(); assert.strictEqual(F.ctl.state().mode, 'free', 'gt_disabled 帶 status → free（照樣記秒數）');
  });

  console.log('gametime test: ' + n + ' groups passed');
})().catch(e => { console.error(e); process.exit(1); });
